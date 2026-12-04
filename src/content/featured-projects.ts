import type { FeaturedProject } from "./types";

export const featuredProjects = [
  {
    id: "scrabble-ai-assistant",
    displayOrder: 1,
    title: "Scrabble AI Assistant",
    subtitle: "React Interaction and State-Management Deep Dive",
    status: "Live MVP",
    coverImage: { src: "/images/projects/scrabble-analyzer-hero.png", alt: "Scrabble AI Assistant interface preview" },
    description:
      "Scrabble AI Assistant is a React-heavy interactive analyzer for physical Scrabble games. It manages board, rack, tile, fixture, and analysis state while supporting manual placement, drag-and-drop, keyboard shortcuts, JSON loading, Quick Place, undo, wildcard handling, and board validation. Its Express and serverless API layer connects the interactive frontend to dictionary-aware move generation, score ranking, suggestion filtering, and gameplay review workflows.",
    technologies: ["React 18", "TypeScript", "Vite", "React Router", "Tailwind CSS", "Radix UI", "Lucide React", "TanStack React Query", "React Hook Form", "Framer Motion", "Express 5", "Supabase", "Zod", "CORS", "dotenv", "Netlify Functions", "Vercel Functions", "serverless-http", "Vitest", "Prettier", "pnpm", "SWC", "Netlify", "Vercel"],
    engineeringHighlights: ["Complex React state management", "Interactive board and rack management", "Manual tile placement", "Drag-and-drop interactions", "Keyboard-driven workflows", "JSON fixture loading", "Quick Place functionality", "Undo functionality", "Wildcard handling", "Board validation", "Dictionary-aware move generation", "Score-based ranking", "Suggestion filtering", "Serverless API integration", "Gameplay review workflows"],
    liveDemoUrl: "https://scrabble-ai-assistant.vercel.app/analyzer",
    repositoryUrl: "https://github.com/shawwnn/scrabble-ai-assistant",
  },
  {
    id: "song-key-finder",
    displayOrder: 2,
    title: "SongKeyFinder",
    subtitle: "Asynchronous YouTube Music Analysis",
    status: "Implemented MVP",
    coverImage: { src: "/images/projects/song-key-finder-hero.png", alt: "SongKeyFinder interface preview" },
    description:
      "SongKeyFinder is a React and Express application that submits YouTube URLs to Magic Chords as asynchronous analysis jobs. The interface manages pending, processing, completed, timeout, and failure states through adaptive polling and staged progress messages. It presents estimated key, mode, confidence, and alternative candidates, while Supabase provides Google authentication, Postgres persistence, and Row Level Security for each user’s private saved-song library.",
    technologies: ["React 18", "TypeScript", "Vite", "React Router", "Tailwind CSS 4", "Radix UI", "Lucide React", "TanStack React Query", "React Hook Form", "Express 5", "Zod", "Supabase Auth", "Supabase Postgres", "Row Level Security", "Magic Chords API", "Vitest", "Testing Library", "Prettier", "pnpm", "Render", "PWA service worker"],
    engineeringHighlights: ["Asynchronous job lifecycle management", "Adaptive API polling", "Staged processing feedback", "Timeout and failure handling", "Third-party API integration", "Musical-key estimation", "Google authentication", "PostgreSQL data persistence", "Row Level Security", "Private user-specific song libraries", "Progressive Web App capabilities"],
    liveDemoUrl: "https://song-key-finder-portfolio.onrender.com/",
    repositoryUrl: "https://github.com/shawwnn/song-key-finder",
  },
  {
    id: "silence-cutter",
    displayOrder: 3,
    title: "Silence Cutter",
    subtitle: "Python/FFmpeg Engine with React/Vite Interface",
    status: "Completed MVP",
    coverImage: { src: "/images/projects/silence-cutter-hero.png", alt: "Silence Cutter interface preview" },
    description:
      "Silence Cutter is a local-first video-processing application built around a shared Python `process_video()` service. FFmpeg detects silent intervals, builds accurate keep segments, exports a separate H.264/AAC MP4, and FFprobe verifies the final output. A React/Vite interface communicates with the Python engine through Flask, while pywebview provides a desktop shell and Render provides a temporary portfolio demo with background jobs, validation, limits, and cleanup.",
    technologies: ["Python", "Flask", "Gunicorn", "React 18", "Vite", "pywebview", "CustomTkinter legacy desktop UI", "FFmpeg", "FFprobe", "Docker", "Render", "pytest", "GitHub Actions", "PyInstaller legacy packaging"],
    engineeringHighlights: ["Shared Python processing service", "Separation of processing logic from presentation", "FFmpeg silence detection", "Accurate video segment processing", "H.264/AAC MP4 export", "FFprobe output verification", "Python and React integration through Flask", "Local-first application architecture", "Desktop integration using pywebview", "Background processing jobs", "Input validation and processing limits", "Temporary file lifecycle management", "Containerized deployment", "Automated testing and CI workflows"],
    liveDemoUrl: "https://silence-cutter-portfolio.onrender.com/",
    repositoryUrl: "https://github.com/shawwnn/silence-cutter",
  },
] satisfies readonly FeaturedProject[];
