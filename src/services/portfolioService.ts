import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { ProfileData, ProjectData, SkillData, ContactMessage } from '../types';
import { DEFAULT_PROFILE, DEFAULT_PROJECTS, DEFAULT_SKILLS } from '../data/defaultData';

const PROFILE_DOC = 'main';
const LOCAL_STORAGE_KEY = 'anuj_portfolio_local_data_v1';

function migrateProjects(items: ProjectData[]): ProjectData[] {
  const upPortal = DEFAULT_PROJECTS.find((p) => p.id === 'proj-up-digital-seva-portal');
  if (!upPortal) return items;
  return items.map((p) =>
    p.id === 'proj-coming-soon-1' || (p.title === 'More Projects Coming Soon' && !p.liveUrl)
      ? upPortal
      : p
  );
}

// Local storage backup helper
function getLocalFallback() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      let changed = false;
      if (parsed.profile && parsed.profile.avatarUrl !== DEFAULT_PROFILE.avatarUrl) {
        parsed.profile.avatarUrl = DEFAULT_PROFILE.avatarUrl;
        changed = true;
      }
      if (Array.isArray(parsed.projects)) {
        const migrated = migrateProjects(parsed.projects);
        if (migrated.some((p, i) => p !== parsed.projects[i])) {
          parsed.projects = migrated;
          changed = true;
        }
      }
      if (changed) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch {
    // ignore
  }
  return {
    profile: DEFAULT_PROFILE,
    projects: DEFAULT_PROJECTS,
    skills: DEFAULT_SKILLS,
    messages: [] as ContactMessage[],
  };
}

function saveLocalFallback(data: Partial<ReturnType<typeof getLocalFallback>>) {
  try {
    const existing = getLocalFallback();
    const updated = { ...existing, ...data };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

/**
 * Real-time listener for profile
 */
export function subscribeProfile(onData: (data: ProfileData) => void): () => void {
  const docRef = doc(db, 'profiles', PROFILE_DOC);
  
  const unsubscribe = onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as ProfileData;
        const merged = {
          ...DEFAULT_PROFILE,
          ...data,
          avatarUrl: DEFAULT_PROFILE.avatarUrl,
          id: snapshot.id,
        };
        saveLocalFallback({ profile: merged });
        onData(merged);
      } else {
        const local = getLocalFallback();
        onData(local.profile || DEFAULT_PROFILE);
      }
    },
    (error) => {
      console.warn('Profile sync fallback:', error.message);
      const local = getLocalFallback();
      onData(local.profile || DEFAULT_PROFILE);
      handleFirestoreError(error, OperationType.GET, 'profiles/main');
    }
  );

  return unsubscribe;
}

/**
 * Real-time listener for projects
 */
export function subscribeProjects(onData: (data: ProjectData[]) => void): () => void {
  const collRef = collection(db, 'projects');
  const q = query(collRef, orderBy('order', 'asc'));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      if (!snapshot.empty) {
        const items = migrateProjects(
          snapshot.docs.map((d) => ({
            ...d.data(),
            id: d.id,
          })) as ProjectData[]
        );
        saveLocalFallback({ projects: items });
        onData(items);
      } else {
        const local = getLocalFallback();
        onData(local.projects || DEFAULT_PROJECTS);
      }
    },
    (error) => {
      console.warn('Projects sync fallback:', error.message);
      const local = getLocalFallback();
      onData(local.projects || DEFAULT_PROJECTS);
      handleFirestoreError(error, OperationType.LIST, 'projects');
    }
  );

  return unsubscribe;
}

/**
 * Real-time listener for skills
 */
export function subscribeSkills(onData: (data: SkillData[]) => void): () => void {
  const collRef = collection(db, 'skills');
  const q = query(collRef, orderBy('order', 'asc'));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map((d) => ({
          ...d.data(),
          id: d.id,
        })) as SkillData[];
        saveLocalFallback({ skills: items });
        onData(items);
      } else {
        const local = getLocalFallback();
        onData(local.skills || DEFAULT_SKILLS);
      }
    },
    (error) => {
      console.warn('Skills sync fallback:', error.message);
      const local = getLocalFallback();
      onData(local.skills || DEFAULT_SKILLS);
      handleFirestoreError(error, OperationType.LIST, 'skills');
    }
  );

  return unsubscribe;
}

/**
 * Real-time listener for contact messages (admin only)
 */
export function subscribeMessages(onData: (data: ContactMessage[]) => void): () => void {
  const collRef = collection(db, 'messages');
  const q = query(collRef, orderBy('createdAt', 'desc'));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({
        ...d.data(),
        id: d.id,
      })) as ContactMessage[];
      saveLocalFallback({ messages: items });
      onData(items);
    },
    (error) => {
      console.warn('Messages sync fallback:', error.message);
      const local = getLocalFallback();
      onData(local.messages || []);
      handleFirestoreError(error, OperationType.LIST, 'messages');
    }
  );

  return unsubscribe;
}

/**
 * Update Profile in Firestore & Local
 */
export async function updateProfile(profile: Partial<ProfileData>): Promise<void> {
  const docRef = doc(db, 'profiles', PROFILE_DOC);
  const dataToSave = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };

  try {
    await setDoc(docRef, dataToSave, { merge: true });
    saveLocalFallback({ profile: { ...DEFAULT_PROFILE, ...dataToSave } as ProfileData });
  } catch (error) {
    saveLocalFallback({ profile: { ...DEFAULT_PROFILE, ...dataToSave } as ProfileData });
    handleFirestoreError(error, OperationType.UPDATE, 'profiles/main');
  }
}

/**
 * Add or Update Project
 */
export async function saveProject(project: ProjectData): Promise<void> {
  const docRef = doc(db, 'projects', project.id);
  const payload = {
    ...project,
    updatedAt: new Date().toISOString(),
  };

  try {
    await setDoc(docRef, payload, { merge: true });
    const local = getLocalFallback();
    const existing = local.projects || DEFAULT_PROJECTS;
    const idx = existing.findIndex((p: ProjectData) => p.id === project.id);
    if (idx >= 0) existing[idx] = payload;
    else existing.push(payload);
    saveLocalFallback({ projects: existing });
  } catch (error) {
    const local = getLocalFallback();
    const existing = local.projects || DEFAULT_PROJECTS;
    const idx = existing.findIndex((p: ProjectData) => p.id === project.id);
    if (idx >= 0) existing[idx] = payload;
    else existing.push(payload);
    saveLocalFallback({ projects: existing });
    handleFirestoreError(error, OperationType.WRITE, `projects/${project.id}`);
  }
}

/**
 * Delete Project
 */
export async function deleteProject(projectId: string): Promise<void> {
  const docRef = doc(db, 'projects', projectId);
  try {
    await deleteDoc(docRef);
    const local = getLocalFallback();
    const existing = (local.projects || DEFAULT_PROJECTS).filter((p: ProjectData) => p.id !== projectId);
    saveLocalFallback({ projects: existing });
  } catch (error) {
    const local = getLocalFallback();
    const existing = (local.projects || DEFAULT_PROJECTS).filter((p: ProjectData) => p.id !== projectId);
    saveLocalFallback({ projects: existing });
    handleFirestoreError(error, OperationType.DELETE, `projects/${projectId}`);
  }
}

/**
 * Add or Update Skill
 */
export async function saveSkill(skill: SkillData): Promise<void> {
  const docRef = doc(db, 'skills', skill.id);
  const payload = {
    ...skill,
    createdAt: skill.createdAt || new Date().toISOString(),
  };

  try {
    await setDoc(docRef, payload, { merge: true });
    const local = getLocalFallback();
    const existing = local.skills || DEFAULT_SKILLS;
    const idx = existing.findIndex((s: SkillData) => s.id === skill.id);
    if (idx >= 0) existing[idx] = payload;
    else existing.push(payload);
    saveLocalFallback({ skills: existing });
  } catch (error) {
    const local = getLocalFallback();
    const existing = local.skills || DEFAULT_SKILLS;
    const idx = existing.findIndex((s: SkillData) => s.id === skill.id);
    if (idx >= 0) existing[idx] = payload;
    else existing.push(payload);
    saveLocalFallback({ skills: existing });
    handleFirestoreError(error, OperationType.WRITE, `skills/${skill.id}`);
  }
}

/**
 * Delete Skill
 */
export async function deleteSkill(skillId: string): Promise<void> {
  const docRef = doc(db, 'skills', skillId);
  try {
    await deleteDoc(docRef);
    const local = getLocalFallback();
    const existing = (local.skills || DEFAULT_SKILLS).filter((s: SkillData) => s.id !== skillId);
    saveLocalFallback({ skills: existing });
  } catch (error) {
    const local = getLocalFallback();
    const existing = (local.skills || DEFAULT_SKILLS).filter((s: SkillData) => s.id !== skillId);
    saveLocalFallback({ skills: existing });
    handleFirestoreError(error, OperationType.DELETE, `skills/${skillId}`);
  }
}

/**
 * Submit Contact Form Message
 */
export async function submitContactMessage(message: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>): Promise<string> {
  const id = `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const docRef = doc(db, 'messages', id);
  const payload: ContactMessage = {
    id,
    name: message.name.trim(),
    email: message.email.trim(),
    phone: message.phone?.trim() || '',
    subject: message.subject?.trim() || 'General Inquiry',
    message: message.message.trim(),
    read: false,
    createdAt: new Date().toISOString(),
  };

  try {
    await setDoc(docRef, payload);
    const local = getLocalFallback();
    const messages = [payload, ...(local.messages || [])];
    saveLocalFallback({ messages });
    return id;
  } catch (error) {
    const local = getLocalFallback();
    const messages = [payload, ...(local.messages || [])];
    saveLocalFallback({ messages });
    handleFirestoreError(error, OperationType.CREATE, `messages/${id}`);
    return id;
  }
}

/**
 * Mark Message Read/Unread
 */
export async function toggleMessageRead(messageId: string, read: boolean): Promise<void> {
  const docRef = doc(db, 'messages', messageId);
  try {
    await setDoc(docRef, { read }, { merge: true });
    const local = getLocalFallback();
    const msgs = (local.messages || []).map((m: ContactMessage) => (m.id === messageId ? { ...m, read } : m));
    saveLocalFallback({ messages: msgs });
  } catch (error) {
    const local = getLocalFallback();
    const msgs = (local.messages || []).map((m: ContactMessage) => (m.id === messageId ? { ...m, read } : m));
    saveLocalFallback({ messages: msgs });
    handleFirestoreError(error, OperationType.UPDATE, `messages/${messageId}`);
  }
}

/**
 * Delete Contact Message
 */
export async function deleteContactMessage(messageId: string): Promise<void> {
  const docRef = doc(db, 'messages', messageId);
  try {
    await deleteDoc(docRef);
    const local = getLocalFallback();
    const msgs = (local.messages || []).filter((m: ContactMessage) => m.id !== messageId);
    saveLocalFallback({ messages: msgs });
  } catch (error) {
    const local = getLocalFallback();
    const msgs = (local.messages || []).filter((m: ContactMessage) => m.id !== messageId);
    saveLocalFallback({ messages: msgs });
    handleFirestoreError(error, OperationType.DELETE, `messages/${messageId}`);
  }
}
