export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: "productivity" | "product-management" | "job-search" | "mental-wellbeing" | "fun-games" | "japanese-study" | "ecommerce";
  tags: string[];
  link?: string;
  linkLabel?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  grade: string;
}

export const aboutText = [
  "Hi, my name is Johannes. I'm originally from Germany and have lived in London for the last twenty years. I'm a product manager by craft and curiosity. I've worked at Microsoft, Yahoo, and several smaller fast-moving companies. Over the years I've launched and localised products used by millions of people in more than fifty markets, and I've collaborated with hundreds of colleagues and partners across a wide mix of cultures. I've driven growth for established products, taken new ones from 0 to 1, and led a team of ten PMs.",
  "My background in psychology shapes how I lead, how I collaborate, and how I think about users and product decisions. I'm at my best when I bring clarity to messy situations, help teams regroup, and move work forward with a sense of purpose and momentum.",
  "I also have a real enthusiasm for vibe-coding and creative tinkering. This portfolio page is full of the small tools and experiments I've built while exploring what modern AI models can do. I enjoy using these tools to solve everyday pain points, spark new ideas, and bring a bit of delight into the product process.",
  "Lately, my focus has been on how AI can force-multiply every part of the product management lifecycle, improve business processes, and open up new possibilities for user experience. It's a space where curiosity pays off, and I love being right in the middle of it.",
];

export const experiences: Experience[] = [
  {
    id: "msft-ai",
    company: "Microsoft AI",
    role: "Principal Product Manager",
    period: "Aug 2019 - Sep 2025",
    highlights: [
      "Increased CTR by 10% and DAU by 5% by proposing and delivering a scalable AI-driven content pipeline, supported by a structured evaluation framework to maintain editorial quality.",
      "Improved partner satisfaction by 2.5x by transforming a critical internal CRM and operations platform\u2014boosting reliability to 99.9% uptime and cutting support issues by 50%.",
      "Reduced reporting timelines by 67% by delivering a rev-share automation system that unified fragmented ad data.",
      "Led a complex subscription pilot for top-tier publishers; when results fell short, pivoted to launch a high-performing lead-gen module that scaled globally.",
      "Scaled a tipping feature to 170+ publishers and creators. Led UX improvements that drove a 45x increase in free tips and 10x growth in points-based tips.",
      "Led a high-priority initiative to bring local journalism, creator content and new monetization vehicles to MSN\u2014launching tipping and subscriptions in 5 months by aligning 10+ teams.",
    ],
  },
  {
    id: "msft-biz",
    company: "Microsoft",
    role: "Senior Product Manager, Business Operations",
    period: "Nov 2015 - Aug 2019",
    highlights: [
      "Built a centralized initiative planning system from 0 to 1 and designed, aligned, and led the end-to-end planning process across MSN regions\u2014enabling cross-regional alignment and leadership visibility into 100+ initiatives.",
      "Brought clarity and direction to a derailed advertising revenue data project, fixing foundational quality issues and launching a trusted monetization source that combined advertising revenue data from dozens of global advertising partners.",
    ],
  },
  {
    id: "msft-lead",
    company: "Microsoft",
    role: "Senior Lead Product Manager",
    period: "Feb 2013 - Nov 2015",
    highlights: [
      "Led international recovery post-MSN relaunch across 50+ markets and 28 languages, driving a 25% YoY engagement uplift and similar gains in volume and revenue within 6 months.",
      "Scaled and refocused an international team of 10 PMs across six countries, driving product relevance through market insights, stakeholder alignment, and strategic partnerships.",
    ],
  },
  {
    id: "msft-sr",
    company: "Microsoft",
    role: "Senior Product Manager",
    period: "Oct 2008 - Jan 2013",
    highlights: [
      "Led complex, high-impact initiatives across MSN International\u2014delivering a next-gen CMS relaunch, migrating global content feeds, launching a new mobile web experience.",
      "Integrated MSN into Windows 8 apps while mentoring junior PMs, fostering a KPI-focused culture, and running market experiments through an innovation pipeline.",
    ],
  },
  {
    id: "yahoo",
    company: "Yahoo!",
    role: "Product Manager, Mobile",
    period: "2006 - 2008",
    highlights: [
      "Led mobile product initiatives in a rapidly evolving mobile landscape.",
      "Developed and launched mobile web experiences and applications.",
    ],
  },
  {
    id: "jamba",
    company: "Jamba!/Jamster",
    role: "Key Account Manager",
    period: "2005 - 2006",
    highlights: [
      "Managed key partnerships and client relationships in the mobile entertainment space.",
      "Drove revenue growth through strategic account management.",
    ],
  },
  {
    id: "reflact",
    company: "Reflact AG",
    role: "Project Manager",
    period: "2004 - 2005",
    highlights: [
      "Managed cross-functional projects and client deliverables.",
      "Coordinated teams to deliver successful project outcomes.",
    ],
  },
  {
    id: "hermes",
    company: "Hermes Credit Insurance",
    role: "Project Manager",
    period: "2003 - 2004",
    highlights: [
      "Led project initiatives in the financial services sector.",
      "Managed stakeholder relationships and project delivery.",
    ],
  },
  {
    id: "sinner",
    company: "Sinner Schrader",
    role: "Frontend Producer",
    period: "2002 - 2003",
    highlights: [
      "Produced frontend experiences for digital projects.",
      "Coordinated with design and development teams to deliver high-quality web solutions.",
    ],
  },
];

export const education: Education = {
  institution: "University of Koblenz and Landau",
  degree: "Master's degree in Psychology",
  grade: "Excellent (Sehr gut)",
};

export const categoryLabels: Record<string, string> = {
  productivity: "Productivity",
  "product-management": "Product Management",
  "job-search": "Job Search Catalysts",
  "mental-wellbeing": "Mental Wellbeing",
  "fun-games": "Fun & Games",
  "japanese-study": "Japanese Study",
  ecommerce: "ECommerce",
};

export const projects: Project[] = [
  {
    id: "0job1",
    title: "0job1 - Value-First Job Applications",
    description: "0job1.com turns a job application into a full, value-first package, not just a CV. It automates company research and generates: briefing memo, fit score, future-focused case study ideas, tailored CV/cover letter, video pitch support, and outreach message. Core user outcome: faster, higher-quality, more differentiated applications with concrete artifacts recruiters can review. Key learnings: reliability beats one big model call\u2014splitting outputs into smaller model calls prevents malformed responses. Prompt scope matters: sending only essential context improves quality and reduces latency. UX must reflect async reality: clear loading states prevent trust erosion. Deterministic post-processing is essential for fit scoring. Model quality depends on input hygiene. Users need manual override to stay in control.",
    image: "/images/0job1-app.png",
    category: "job-search",
    tags: ["React", "Firebase", "Gemini", "Anthropic", "Perplexity", "Stripe", "TypeScript"],
    link: "https://0job1.com",
  },
  {
    id: "shuheit",
    title: "Shuheit - Habit Tracker iPhone App",
    description: "Native iOS application for tracking daily habits with intelligent insights and progress visualization.",
    image: "/images/shuheit-habit-tracker.png",
    category: "productivity",
    tags: ["iOS", "Swift", "AI"],
    link: "https://apps.apple.com/us/app/shuheit/id6751883878",
    linkLabel: "Visit Product",
  },
  {
    id: "newsletter-summarizer",
    title: "AI Newsletter Summarizer",
    description: "Built with Replit Agents and Automations using Gmail connector. Checks Gmail inbox for last 24 hours, summarizes all newsletters, and sends a summary email. Not publicly available.",
    image: "/images/newsletter-summarizer.png",
    category: "productivity",
    tags: ["Replit", "Gmail", "AI", "Automation"],
  },
  {
    id: "decision-compass",
    title: "Decision Compass GPT",
    description: "Decision Compass GPT is a calm, structured guide designed to help you make thoughtful life, career, and strategic decisions. It draws on the WRAP framework from Decisive by Chip Heath and Dan Heath, the mental-model and blind-spot tools from Clear Thinking by Shane Parrish, and principles of values-aligned, intentional decision-making.",
    image: "/images/decision-compass.png",
    category: "productivity",
    tags: ["GPT", "Decision Making", "AI"],
    link: "https://chatgpt.com/g/g-691602a6db50819192c56667497de0d4-decision-compass-gpt",
  },
  {
    id: "snipnook",
    title: "Snipnook - Smart Bookmark Manager",
    description: "Chrome extension for saving bookmarks and highlights instantly. Snipnook helps you save URLs, highlight text snippets, and capture images from any webpage. Built as part of a Replit community training, this extension provides a Readwise-like experience for the whole web.",
    image: "/images/snipnook-bookmarks.png",
    category: "productivity",
    tags: ["Chrome Extension", "Replit"],
    link: "https://chromewebstore.google.com/detail/snipnook-bookmark-manager/alfphgaboipomehlbkhcmimhlhjebmff?utm_source=item-share-cb",
  },
  {
    id: "pm-hub",
    title: "Product Management Hub",
    description: "PM Knowledge Hub is a comprehensive learning platform for product managers, featuring 99+ curated pages across strategy, psychology, metrics, decision-making, and AI for PMs. Each topic page combines articles, videos, podcasts, books, AI-generated audio debates, visual infographics, and interactive flashcards.",
    image: "/images/pm-knowledge-hub.png",
    category: "product-management",
    tags: ["Learning Platform", "PM", "AI"],
    link: "https://pmknowledgehubv2.web.app/product-mastery",
    linkLabel: "Visit Product",
  },
  {
    id: "claude-skills-pm",
    title: "Claude Skills for PMs",
    description: "A suite of structured SKILL.md files for Claude Code that give PMs consistent, high-quality AI outputs without writing exhaustive prompts every time. Each skill acts as a specialist briefing — defining the process, structure, and quality bar so Claude delivers complete, expert-level deliverables. The first skill, AI Evals, achieved a 100% pass rate on completeness criteria vs. 67% without the skill. More skills in development: PRD writing, user interview scripts, feature prioritisation, competitive teardowns, and retrospective facilitation.",
    image: "/images/claude-skills-pm.png",
    category: "product-management",
    tags: ["Claude Code", "AI", "Prompt Engineering", "PM Tooling"],
    link: "https://github.com/Jodedo3000/ClaudeSkillsPM",
    linkLabel: "View on GitHub",
  },
  {
    id: "apptrack",
    title: "AppTrack - Job Application CRM",
    description: "Custom CRM system for tracking job applications with key stats, status flows, notes, job metadata, timeline visualization, and data import/export capabilities.",
    image: "/images/apptrack-crm.png",
    category: "job-search",
    tags: ["CRM", "Replit", "Full-Stack"],
    link: "https://job-track-johannesdommnic.replit.app/",
  },
  {
    id: "product-sense",
    title: "Product Sense Interview Canvas",
    description: "Product Sense Interviews are common in the product manager interview process. This tool provides a structure to guide thinking and prioritization. Includes timers per section, a canvas for mockups, and mapping of user journey steps to a psych-graph to identify pain points and delighters.",
    image: "/images/product-sense-canvas.png",
    category: "job-search",
    tags: ["Interview Prep", "Canvas", "PM"],
    link: "https://snazzy-dragon-1a0e28.netlify.app/",
  },
  {
    id: "behavioral-gpt",
    title: "GPT for Behavioural Interview Questions",
    description: "Help me write stories using the STAR framework to answer behavioural job interview questions.",
    image: "/images/behavioral-interview-gpt.png",
    category: "job-search",
    tags: ["GPT", "STAR Framework", "Interview"],
    link: "https://chatgpt.com/g/g-6849a4bb237c81919253adb88f2550cf-answers-for-behavioural-interview-questions",
  },
  {
    id: "cv-customizer",
    title: "CV Customizer and Cover Letter Generator",
    description: "A CV-tailoring assistant that takes any job description and my full CV, then produces a focused, role-specific CV and a matching cover letter. It highlights the parts of my experience that genuinely match the role. Runs on Claude Code and a Claude API client, deployed in Google Cloud.",
    image: "/images/cv-customizer.png",
    category: "job-search",
    tags: ["Claude", "Google Cloud", "AI"],
    link: "https://cvtailor-328667633168.us-central1.run.app/",
  },
  {
    id: "act-chatbot",
    title: "ACT Chatbot with RAG",
    description: "An end-to-end RAG chatbot that lets users query a set of PDFs with accurate, source-grounded answers. Uses n8n for workflow automation, Pinecone for vector search, GPT-4.0-mini for cost-efficient reasoning, and a Lovable front end.",
    image: "/images/act-chatbot-rag.png",
    category: "mental-wellbeing",
    tags: ["RAG", "n8n", "Pinecone", "GPT-4"],
    link: "https://robottoka-talker.lovable.app/",
  },
  {
    id: "calmeno",
    title: "Calmeno - Deep Breathing App",
    description: "Self guided deep breathing application with personalized breathing exercises and mindfulness features. Not publicly available.",
    image: "/images/calmeno-breathing.jpeg",
    category: "mental-wellbeing",
    tags: ["Wellness", "Mobile"],
  },
  {
    id: "mindfulness-coach",
    title: "Mindfulness Coach",
    description: "A calm, focused space for short check-ins, guided breathing, and gentle reflection. Built around a single idea: five minutes can change your day. The coach uses an ElevenLabs voice agent with a custom-defined voice.",
    image: "/images/mindfulness-coach.png",
    category: "mental-wellbeing",
    tags: ["ElevenLabs", "Voice AI", "Wellness"],
    link: "https://cerulean-sunshine-3126f0.netlify.app/",
  },
  {
    id: "sakura-sensei",
    title: "Sakura Sensei — Japanese Voice Tutor",
    description: "A voice-first Japanese conversation tutor powered by AI. Pick a topic — your day, hobbies, food, weekend plans — and practice speaking Japanese out loud with an animated sensei character. Designed to reduce the friction of real conversation practice: no typing, no text-heavy drills, just speak and get instant feedback. Built on Google Cloud Run with a voice interface.",
    image: "/images/sakura-sensei.png",
    category: "japanese-study",
    tags: ["Voice AI", "Japanese", "Google Cloud", "Conversation"],
    link: "https://sakura-sensei-japanese-voice-tutor-169208607964.us-west1.run.app/",
  },
  {
    id: "japanese-vocab",
    title: "Japanese Vocabulary Trainer",
    description: "A flashcard-based vocabulary trainer for learning Japanese. Features spaced repetition, audio pronunciation, example sentences, and JLPT level tagging. Covers kanji, hiragana readings, and English translations with a clean study interface.",
    image: "/images/japanese-vocab-trainer.png",
    category: "japanese-study",
    tags: ["Japanese", "Education", "Flashcards"],
    link: "https://japanese-vocab-flash-3912.bolt.host/",
  },
  {
    id: "tokyo-flashcards",
    title: "Tokyo Subway Kanji Flashcards",
    description: "Flashcards memorization app for all Tokyo Metro Stations and lines names in their Kanji writing. Not publicly available.",
    image: "/images/tokyo-subway-flashcards.png",
    category: "japanese-study",
    tags: ["Japanese", "Education", "Flashcards"],
  },
  {
    id: "japan-blog",
    title: "Japan Travel Blog",
    description: "Personal travel blog documenting a recent journey to Japan with photo galleries, stories, and reflections.",
    image: "/images/japan-travel-blog.png",
    category: "fun-games",
    tags: ["Travel", "Blog", "Photography"],
    link: "https://traveljournal-b437d.web.app/#two-days-before-departure",
  },
  {
    id: "neon-pong",
    title: "Neon Pong",
    description: "A retro arcade-style Pong game with neon aesthetics and pixel-perfect gameplay. This classic arcade game revival was a fun one-shot prompt project built with Replit.",
    image: "/images/neon-pong.png",
    category: "fun-games",
    tags: ["Game", "Replit", "Arcade"],
    link: "https://retro-pong--johannesdommnic.replit.app/",
  },
  {
    id: "fluffy-chess",
    title: "Fluffy Chess for my daughter",
    description: "A custom chess game designed for my 8-year-old daughter who loves chess. Combining her passion for chess with her love of fluffy toys, this version features adorable fluffy characters as chess pieces on a soft pastel board.",
    image: "/images/fluffy-chess.png",
    category: "fun-games",
    tags: ["Game", "Replit", "Chess"],
    link: "https://fluffy-chess--johannesdommnic.replit.app/",
  },
  {
    id: "voice-cloning",
    title: "Automated Voice Cloning from YouTube",
    description: "An n8n workflow automation that performs bulk voice cloning by extracting audio from YouTube videos and creating AI voice profiles in ElevenLabs. Integrates with Google Sheets for batch processing. Not publicly available.",
    image: "/images/voice-cloning-youtube.png",
    category: "fun-games",
    tags: ["n8n", "ElevenLabs", "Automation"],
  },
  {
    id: "tokyo-stories",
    title: "Tokyo Story Generator",
    description: "Explore Tokyo by AI-generated interactive stories with links to real locations, restaurants, cafes etc. In the style of various authors. Not publicly available.",
    image: "/images/tokyo-story-generator.jpg",
    category: "fun-games",
    tags: ["AI", "Stories", "Tokyo"],
  },
  {
    id: "yuki-shop",
    title: "Japanese Patisserie Shop",
    description: "Online shop for a Japanese patissier selling pastries to the Japanese community in London. Built to replace WhatsApp/email ordering after a Mont Blanc order mix-up.",
    image: "/images/yuki-patisserie-shop.png",
    category: "ecommerce",
    tags: ["E-Commerce", "Replit", "Full-Stack"],
    link: "https://londonfrenchpastry.replit.app/",
  },
  {
    id: "pomodoro",
    title: "Pomodoro Timer",
    description: "A simple Pomodoro timer on my Mac desktop with native app functionality. Not publicly available.",
    image: "/images/pomodoro-timer.png",
    category: "productivity",
    tags: ["macOS", "Desktop App"],
  },
];
