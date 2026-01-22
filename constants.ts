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

export const ORIGIN_STORY = {
  title: "The Origin Story",
  subtitle: "(Before the Algorithm)",
  content: `Long before the views or the subscriber counts, there was just curiosity. It wasn't about "content creation" or "building a personal brand." It was about capturing a moment, freezing time, and understanding the world through a lens.

  I remember the boredom of routine, the itch to make something that didn't exist yesterday. That first camera wasn't a tool for business; it was an escape. It was a way to see the beauty in the mundane—the way light hits a dusty textbook, the silence of a late-night study session, the chaos of a college canteen.

  The struggle wasn't the algorithm. The struggle was finding my voice in a noisy world. It was the doubt that whispers, "Who cares what you have to say?" But I kept creating, not for an audience, but for myself. Because if I didn't document it, did it even happen?`,
};

export const BEHIND_VIDEO = {
  title: "Behind One Video",
  subtitle: "From Idea to Upload",
  videoId: "example-video-id", // Placeholder
  description: "A deep dive into the creative chaos behind a single upload.",
  stats: [
    { label: "Script Revisions", value: "12" },
    { label: "Shooting Days", value: "3" },
    { label: "Editing Hours", value: "40+" },
    { label: "Coffees Consumed", value: "Too many" },
  ],
  content: `It starts with a spark in the shower or a scribble in a notebook at 2 AM. "The Reality of Burnout." Not a catchy title, just a feeling.

  Day 1: Scripting. It's not writing; it's rewriting. Trying to find the truth without sounding preachy.
  Day 2-4: Shooting. The sun is my lighting director, and it's notoriously unreliable. 30 takes for one intro.
  Day 5-7: The Edit. This is where the story is actually written. Cutting the fluff, pacing the emotion, adding the sound design that makes you *feel* the silence.

  The mistake? I forgot to turn on the mic for the main B-roll sequence. The fix? Voiceover that felt more intimate than the original audio ever could. Learned: Constraints breed creativity.`,
};

export const INFLUENCES = [
  {
    title: "Deep Work",
    author: "Cal Newport",
    type: "Book",
    insight: "The ability to focus without distraction is a superpower in our economy."
  },
  {
    title: "Casey Neistat",
    author: "Filmmaker",
    type: "Creator",
    insight: "Storytelling is king. Gear doesn't matter if the story is boring."
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    type: "Book",
    insight: "You do not rise to the level of your goals. You fall to the level of your systems."
  },
  {
    title: "Interstellar",
    author: "Christopher Nolan",
    type: "Film",
    insight: "Love is the one thing were capable of perceiving that transcends dimensions of time and space."
  },
  {
    title: "Show Your Work!",
    author: "Austin Kleon",
    type: "Book",
    insight: "You don't have to be a genius. You just have to be curious and share what you love."
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    type: "Book",
    insight: "And, when you want something, all the universe conspires in helping you to achieve it."
  }
];

export const LONG_GAME = {
  title: "The Long Game",
  subtitle: "5–10 Year Vision",
  content: `I'm not building a channel; I'm building a body of work. A library of lessons.

  In 5 years, I don't want to be just a "YouTuber." I want to be an educator who changed the way a generation thinks about learning and work. I want to tell stories that don't just entertain, but transform.

  I see a future where I'm documenting not just my life, but the lives of others who are building incredible things. A documentarian of human potential. This isn't about reaching a million subscribers. It's about reaching the *right* one person who needs to hear this message today to change their trajectory tomorrow.`,
};

export const HARD_LESSONS = [
  {
    title: "Burnout is Real",
    content: "I thought I could outwork sleep. I was wrong. Rest is not the opposite of work; it's a partner to it."
  },
  {
    title: "Perfectionism is Paralysis",
    content: "I spent weeks on a video that got 2,000 views. I spent 2 days on one that got 200,000. Quality matters, but shipping matters more."
  },
  {
    title: "Audience Capture",
    content: "It's easy to make what the algorithm wants. It's hard to make what *you* want. The moment you lose your curiosity, you lose your soul."
  },
  {
    title: "Comparison is the Thief of Joy",
    content: "Looking at someone else's Chapter 20 when you're on Chapter 1 is a recipe for misery. Run your own race."
  }
];

export const ADVICE = {
  title: "If You’re 5 Years Younger Than Me",
  content: `Stop worrying about the "right" path. There isn't one.

  You think everyone else has it figured out. They don't. We're all improvising. The only difference is some people are improvising with confidence.

  Start something. Anything. A blog, a channel, a project. It will be bad at first. That's the point. You have to be bad to get good.

  Cherish your friendships. Grades matter, but the people you meet in the dorm room at 3 AM matter more.

  And please, for the love of God, get enough sleep.`,
};

export const INVITATION = {
  title: "Open Invitation",
  content: `If you resonate with this—with the struggle, the curiosity, the desire to build something meaningful—then you're in the right place.

  I'm looking for collaborators, not just followers. If you're a builder, a dreamer, a storyteller, let's connect. Not for a transaction, but for a conversation.

  Let's build the future we want to live in.`,
  email: "connect@sankhokun.com" // Placeholder
};
