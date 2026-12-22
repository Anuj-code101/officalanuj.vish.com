import { ProfileData, ProjectData, SkillData, ServiceData } from '../types';

export const DEFAULT_PROFILE: ProfileData = {
  fullName: 'Anuj Vishwakarma',
  headline: 'BCA Student | Web Developer | AI Enthusiast',
  bio: 'I am currently pursuing Bachelor of Computer Applications (BCA). I have an interest in website development, modern technologies and Artificial Intelligence. I enjoy learning new tools and creating useful digital solutions.',
  educationDegree: 'Bachelor of Computer Applications (BCA)',
  educationStatus: 'Currently Pursuing',
  experienceAi: '1 Year of Experience Using AI Tools',
  experienceComputer: '6 Year of Computer Experience',
  experienceWeb: 'Practical learning in website creation',
  experienceServices: 'Interest in digital services and technology',
  phone: '8429700101',
  email: 'anujgs2020@gmail.com',
  whatsapp: '8429700101',
  instagram: '@anuj.vish101',
  linkedin: 'https://www.linkedin.com/in/anuj-vishwakarma-28b415262?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  avatarUrl: '/assets/aistudio/1ea3b88d-5fd7-4f00-9a98-a8b4349c45fb_09c319ed.jpg',
  websiteTitle: 'Anuj Vishwakarma | Web Developer & AI Enthusiast',
  seoDescription: 'Personal portfolio of Anuj Vishwakarma, BCA student, aspiring web developer, and AI tools enthusiast. Showcasing projects, skills, and services.',
};

export const DEFAULT_PROJECTS: ProjectData[] = [
  {
    id: 'proj-digital-seva-hub',
    title: 'Digital Seva Hub',
    description: 'An online directory that helps users find useful digital service links in one place. Simplifies citizen access to government and public online portals.',
    liveUrl: 'https://anuj-code101.github.io/Digital-Seva-Hub/',
    githubUrl: 'https://github.com/anuj-code101/Digital-Seva-Hub',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    tags: 'Web Directory, HTML, CSS, JavaScript, Public Services',
    isUpcoming: false,
    order: 1,
  },
  {
    id: 'proj-up-digital-seva-portal',
    title: 'UP Digital Seva Portal',
    description: 'An online portal that provides quick and convenient access to essential Uttar Pradesh digital services and useful public portal links in one place.',
    liveUrl: 'https://anuj-code101.github.io/UP-Digital-Seva-Portal/',
    githubUrl: '',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
    tags: 'Web Portal, Uttar Pradesh, Digital Services, Responsive UI',
    isUpcoming: false,
    order: 2,
  },
];

export const DEFAULT_SKILLS: SkillData[] = [
  { id: 'skill-html', name: 'HTML', category: 'Frontend', icon: 'Code2', order: 1 },
  { id: 'skill-css', name: 'CSS', category: 'Frontend', icon: 'Palette', order: 2 },
  { id: 'skill-js', name: 'JavaScript', category: 'Languages', icon: 'Terminal', order: 3 },
  { id: 'skill-python', name: 'Python', category: 'Languages', icon: 'FileCode2', order: 4 },
  { id: 'skill-webdev', name: 'Website Development', category: 'Frontend', icon: 'Layout', order: 5 },
  { id: 'skill-ai', name: 'AI Tools', category: 'AI Tools', icon: 'Sparkles', order: 6 },
  { id: 'skill-comp', name: 'Computer Applications', category: 'Fundamentals', icon: 'Cpu', order: 7 },
];

export const DEFAULT_SERVICES: ServiceData[] = [
  {
    id: 'srv-webdev',
    title: 'Basic Website Development',
    description: 'Building clean, fast, and structured web pages utilizing modern semantic HTML, CSS, and interactive JavaScript.',
    icon: 'Globe',
  },
  {
    id: 'srv-responsive',
    title: 'Responsive Web Design',
    description: 'Ensuring your site looks stunning and functions flawlessly on every screen size from smartphones to large desktop monitors.',
    icon: 'Smartphone',
  },
  {
    id: 'srv-ai',
    title: 'AI-Assisted Digital Solutions',
    description: 'Applying intelligent AI workflows and prompt engineering to accelerate web development and build smart features.',
    icon: 'Bot',
  },
  {
    id: 'srv-directory',
    title: 'Digital Service Directory Creation',
    description: 'Designing intuitive, organized resource hubs that compile and categorize essential online services for everyday users.',
    icon: 'Compass',
  },
];
