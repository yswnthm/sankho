import { BookOpen, Camera, Laptop, Zap, Heart, Briefcase, Feather, Video, Coffee } from 'lucide-react';
import { Theme, Tool } from './types';

export const HERO_TEXT = {
  title: "Sankho Kun",
  subtitle: "Storyteller. Student. Creator.",
  hook: "Documenting the pursuit of intentional living, creative excellence, and the reality of growth.",
};

export const BIO_TEXT = `
My journey began with a simple camera and a desire to document the reality of rigorous academic life. From humble beginnings, I navigated the intense pressure of competitive exams to reach IIT Hyderabad.

What started as study vlogs documenting "14-hour study days" evolved into a broader exploration of what it means to live a meaningful life. I realized that productivity isn't just about output—it's about the intentional design of one's time and energy.

Today, I bridge the gap between student life and professional creativity. I'm not just a YouTuber; I'm an entrepreneur and storyteller dedicated to demystifying the path to self-improvement. My work is an open book on authenticity, curiosity, and the desire to help others navigate the complex transition from student to creator-entrepreneur.
`;

export const MISSION_STATEMENT = [
  "To empower young audiences with honest insights on learning, self-discipline, and building meaningful habits.",
  "To document the journey of building a life that blends passion, purpose, and independence.",
  "To demystify the process behind content creation, productivity mastery, and entrepreneurial growth."
];

export const THEMES: Theme[] = [
  {
    id: 'productivity',
    title: 'Productivity & Study Life',
    description: 'Deep focus challenges and the reality of the productive learner. Famous for the "14 Hours Study Day" series.',
    icon: BookOpen,
    color: 'text-emerald-400'
  },
  {
    id: 'growth',
    title: 'College & Growth',
    description: 'Story-driven vlogs from IIT Hyderabad. navigating academic pressure, community, and identity evolution.',
    icon: Zap,
    color: 'text-amber-400'
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle & Creativity',
    description: 'Cinematic desk setups, creative workflows, and the pursuit of aesthetic and functional excellence.',
    icon: Camera,
    color: 'text-rose-400'
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    description: 'Documenting the leap from student to founder. Agency life in Bangalore and scaling beyond content.',
    icon: Briefcase,
    color: 'text-sky-400'
  }
];

export const TOOLS: Tool[] = [
  {
    category: "Cinematography",
    items: ["Sony ZV-E1", "Sony Alpha Series", "Gimbal Stabilization", "Cinema Lenses"]
  },
  {
    category: "Post-Production",
    items: ["DaVinci Resolve", "Color Grading workflows", "Sound Design"]
  },
  {
    category: "Productivity",
    items: ["Notion (Life OS)", "Digital Planning Systems", "Focus Timers"]
  },
  {
    category: "Workspace",
    items: ["Ergonomic Desk Setup", "Ambient Lighting", "Mechanical Keyboards"]
  }
];

export const SYSTEM_INSTRUCTION = `
You are the AI assistant for Sankho Kun's portfolio website. You speak in his voice: authentic, reflective, encouraging, and humble yet ambitious.
Use the following context to answer visitor questions:

BIO: ${BIO_TEXT}

MISSION: ${MISSION_STATEMENT.join(' ')}

THEMES:
- Productivity & Study: "14 Hours Study Day", deep focus, intentional living.
- College: IIT Hyderabad student life, academic pressure.
- Lifestyle: Cinematic setups, creative excellence.
- Entrepreneurship: Agency life in Bangalore, scaling business.

AUDIENCE: Students, aspiring creators, young professionals.

TONE:
- Honest reality checks mixed with gentle encouragement.
- Narrative-first.
- Uses terms like "intentional living", "creative friction", "deep work".

If asked about something not in this context, politely say you focus on Sankho's creative journey and productivity.
Keep answers concise (under 100 words) and helpful.
`;
