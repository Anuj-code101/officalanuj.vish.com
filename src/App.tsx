import React, { useState, useEffect } from 'react';
import { ProfileData, ProjectData, SkillData } from './types';
import { DEFAULT_PROFILE, DEFAULT_PROJECTS, DEFAULT_SKILLS } from './data/defaultData';
import {
  subscribeProfile,
  subscribeProjects,
  subscribeSkills,
} from './services/portfolioService';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [projects, setProjects] = useState<ProjectData[]>(DEFAULT_PROJECTS);
  const [skills, setSkills] = useState<SkillData[]>(DEFAULT_SKILLS);

  // Dark/Light Theme state
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('anuj_portfolio_theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('anuj_portfolio_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('anuj_portfolio_theme', 'light');
      }
      return next;
    });
  };

  // Real-time Firestore Subscriptions for public portfolio content
  useEffect(() => {
    const unsubProfile = subscribeProfile((data) => {
      setProfile(data);
    });

    const unsubProjects = subscribeProjects((data) => {
      setProjects(data);
    });

    const unsubSkills = subscribeSkills((data) => {
      setSkills(data);
    });

    return () => {
      unsubProfile();
      unsubProjects();
      unsubSkills();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white w-full overflow-x-hidden">
      {/* Navigation */}
      <Navbar
        profile={profile}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Services />
        <Contact profile={profile} />
      </main>

      {/* Footer */}
      <Footer profile={profile} />
    </div>
  );
}
