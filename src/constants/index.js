const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
  {
    id: 5,
    name: "About Me",
    type: "about",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  { id: "finder",     name: "Portfolio",  icon: "finder.png",   canOpen: true },
  { id: "launchpad",  name: "Launchpad",  customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "safari",     name: "Articles",   icon: "safari.png",   canOpen: true },
  { id: "photos",     name: "Gallery",    icon: "photos.png",   canOpen: true },
  { id: "contact",    name: "Contact",    icon: "contact.png",  canOpen: true },
  { id: "terminal",   name: "Skills",     icon: "terminal.png", canOpen: true },
  { id: "settings",   name: "Settings",   customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "calculator", name: "Calculator", customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "notes",      name: "Notes",      customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "phone",      name: "Phone",      customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "messages",   name: "Messages",   customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "tv",         name: "Apple TV",   customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "appstore",   name: "App Store",  customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "calendar",   name: "Calendar",   customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "weather",    name: "Weather",    customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "vscode",     name: "VS Code",    customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "postman",    name: "Postman",    customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "maps",       name: "Maps",       customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "dictionary", name: "Dictionary", customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "telegram",   name: "Telegram",   customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "music",      name: "Music",      customIcon: true,     windowKey: "dockapp", canOpen: true },
  { id: "trash",      name: "Archive",    icon: "trash.png",    canOpen: true },
];

const blogPosts = [
  {
    id: 1,
    date: "Sep 2, 2025",
    title:
      "TypeScript Explained: What It Is, Why It Matters, and How to Master It",
    image: "/images/blog1.png",
    link: "https://jsmastery.com/blog/typescript-explained-what-it-is-why-it-matters-and-how-to-master-it",
  },
  {
    id: 2,
    date: "Aug 28, 2025",
    title: "The Ultimate Guide to Mastering Three.js for 3D Development",
    image: "/images/blog2.png",
    link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-three-js-for-3d-development",
  },
  {
    id: 3,
    date: "Aug 15, 2025",
    title: "The Ultimate Guide to Mastering GSAP Animations",
    image: "/images/blog3.png",
    link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-gsap-animations",
  },
];

const youtubeVideos = [
  {
    id: 1,
    title: "Building an Awwwards-Style Interactive Website with GSAP",
    channel: "Prince Teli",
    views: "1.2K views · 2 days ago",
    duration: "08:45",
    category: "GSAP Motion",
    link: "https://awwwards-winning-website-port.vercel.app/",
  },
  {
    id: 2,
    title: "Real-Time Chat App with Socket.IO & Node.js",
    channel: "Prince Teli",
    views: "940 views · 1 week ago",
    duration: "12:18",
    category: "Backend & APIs",
    link: "https://real-time-chat-app-a8xf.onrender.com",
  },
  {
    id: 3,
    title: "Drag-and-Drop Kanban Board in React 19 & TypeScript",
    channel: "Prince Teli",
    views: "1.8K views · 2 weeks ago",
    duration: "10:05",
    category: "React & Next.js",
    link: "https://drag-drop-task-board-ten.vercel.app/",
  },
  {
    id: 4,
    title: "DSA Visualizer — Sorting & Graph Algorithms in React",
    channel: "Prince Teli",
    views: "2.4K views · 3 weeks ago",
    duration: "14:30",
    category: "React & Next.js",
    link: "https://dsa-visualizer-five-mauve.vercel.app/",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "Gsap"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "Sass", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NestJS"],
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Docker"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/princeteli",
  },
  {
    id: 2,
    text: "Instagram",
    icon: "/icons/atom.svg",
    bg: "#4bcb63",
    link: "https://www.instagram.com/codezen.ai",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/prince-teli-9054b5345",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  // Add your gallery images here, e.g.:
  // { id: 1, img: "/images/my-photo-1.png" },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  youtubeVideos,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "Royal King Gym",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5", // icon position inside Finder
      windowPosition: "top-[5vh] left-5", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "RoyalKingGym.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "1. THE PROBLEM",
            "Local fitness businesses often rely on outdated, slow, or cluttered websites that fail to showcase membership plans, trainer expertise, and mobile responsiveness—causing potential clients to drop off before booking.",
            "2. THE SOLUTION",
            "Built RoyalKingGym, a bold, conversion-focused gym platform with a high-impact hero section, structured membership tiers, trainer profiles, and a seamless mobile-first layout.",
            "3. TECH STACK & APPROACH",
            "Stack: Next.js, React, Tailwind CSS, Vercel.",
            "Approach: Used Next.js App Router for fast page loads and SEO-friendly structure, paired with Tailwind CSS utility classes for a dark high-contrast theme, micro-interactions, and responsive breakpoints.",
          ],
        },
        {
          id: 1,
          name: "RoyalKingGym.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://v0-gym-navbar-component.vercel.app/",
          position: "top-30 left-30",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "DSA-Visualizer",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-15 left-5",
      windowPosition: "top-[17vh] left-4",
      children: [
        {
          id: 1,
          name: "Dsa-Visulizer.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "1. THE PROBLEM",
            "Data structures and algorithms are abstract to learn from static textbooks or code snippets alone—students struggle to visualize how comparisons, swaps, and graph traversals actually unfold step by step.",
            "2. THE SOLUTION",
            "Created an interactive DSA Visualizer where users can input custom data, adjust animation speed in real time, and watch algorithms like Bubble Sort, Merge Sort, Binary Search, BFS, and DFS execute visually.",
            "3. TECH STACK & APPROACH",
            "Stack: React, JavaScript (ES6+), CSS/Tailwind CSS, Vercel.",
            "Approach: Engineered a zero-backend, deterministic state-step generator using React hooks and timed animation frames so every comparison, pivot, and node visit is highlighted smoothly without UI lag.",
          ],
        },
        {
          id: 2,
          name: "dsa-visualizer.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://dsa-visualizer-five-mauve.vercel.app/",
          position: "top-20 left-20",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "Awwwards Website",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-30",
      windowPosition: "top-[30vh] left-5",
      children: [
        {
          id: 1,
          name: "AwwwardsWebsite.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "1. THE PROBLEM",
            "Standard portfolio and brand sites often feel static and forgettable, lacking the motion choreography, depth, and visual storytelling needed to stand out in creative web showcases.",
            "2. THE SOLUTION",
            "Built an Awwwards-inspired interactive experience featuring scroll-triggered transitions, 3D tilt/hover effects, bold typography, and seamless section-to-section visual flow.",
            "3. TECH STACK & APPROACH",
            "Stack: React, GSAP (ScrollTrigger), Tailwind CSS, Vercel.",
            "Approach: Used GSAP timelines and GPU-accelerated transforms (`transform`, `opacity`, `clip-path`) to keep 60fps scroll animations buttery-smooth across desktop and mobile viewports.",
          ],
        },
        {
          id: 2,
          name: "awwwards-website.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://awwwards-winning-website-port.vercel.app/",
          position: "top-20 left-20",
        },
      ],
    },

    // ▶ Project 4
    {
      id: 8,
      name: "Crypto Market Terminal",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-55",
      windowPosition: "top-[42vh] left-5",
      children: [
        {
          id: 1,
          name: "CryptoMarketTerminal.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "1. THE PROBLEM",
            "Retail traders and crypto enthusiasts often juggle multiple cluttered tabs to monitor stock prices, crypto trends, and watchlists, leading to slow decision-making.",
            "2. THE SOLUTION",
            "Developed a unified Crypto & Stock Market Terminal that brings live market prices, interactive charts, and asset watchlists into a fast, high-contrast trading-desk interface.",
            "3. TECH STACK & APPROACH",
            "Stack: React, TypeScript/JavaScript, Tailwind CSS, Market APIs, Vercel.",
            "Approach: Designed a dense, scannable dark-mode terminal layout with modular chart/watchlist components and optimized state updates for lag-free market scanning.",
          ],
        },
        {
          id: 2,
          name: "cryptostockmarketterminal.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://cryptostockmarketterminal.vercel.app",
          position: "top-20 left-20",
        },
      ],
    },

    // ▶ Project 5
    {
      id: 9,
      name: "Drag-&-Drop Task Board",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[54vh] left-5",
      children: [
        {
          id: 1,
          name: "TaskBoard.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "1. THE PROBLEM",
            "Many task management tools feel bloated with slow load times and rigid workflows, making quick task organization and cross-column drag-and-drop feel clunky.",
            "2. THE SOLUTION",
            "Built a lightweight, responsive Kanban Task Board supporting creating, inline-editing, and deleting columns/cards, plus smooth drag-and-drop reordering within, across, and into empty columns.",
            "3. TECH STACK & APPROACH",
            "Stack: React 19, TypeScript, Vite, Tailwind CSS v4, @dnd-kit/core & @dnd-kit/sortable.",
            "Approach: Leveraged `@dnd-kit`'s accessible pointer/keyboard sensors with `DragOverlay` for crisp visual drag previews and strongly-typed TypeScript state updates.",
          ],
        },
        {
          id: 2,
          name: "drag-drop-task-board.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://drag-drop-task-board-ten.vercel.app/",
          position: "top-20 left-20",
        },
      ],
    },

    // ▶ Project 6
    {
      id: 10,
      name: "Real-Time Chat App",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-35 left-5",
      windowPosition: "top-[5vh] left-44",
      children: [
        {
          id: 1,
          name: "RealTimeChatApp.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "1. THE PROBLEM",
            "Traditional HTTP polling-based chat interfaces suffer from delayed message delivery, missing online presence updates, and poor responsiveness on mobile devices.",
            "2. THE SOLUTION",
            "Built a full-stack Real-Time Chat Application supporting instant 1-on-1 and group messaging, live online/offline presence indicators, typing status, and persistent message history.",
            "3. TECH STACK & APPROACH",
            "Stack: React, Node.js, Express, Socket.IO / WebSockets, MongoDB, Render.",
            "Approach: Implemented bi-directional WebSocket event channels for sub-second message sync, paired with REST endpoints for authentication and chat history persistence.",
          ],
        },
        {
          id: 2,
          name: "real-time-chat-app.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://real-time-chat-app-a8xf.onrender.com",
          position: "top-20 left-20",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/myImg.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/myImg.png",
    },

    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-50 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/image2.jpg",
      description: [
        "Hey! I’m Prince 👋, a web developer who enjoys building sleek, interactive websites that actually work well.",
        "I specialize in JavaScript, React, and Next.js—and I love making things feel smooth, fast, and just a little bit delightful.",
        "I’m big on clean UI, good UX, and writing code that doesn’t need a search party to debug.",
        "Outside of dev work, you'll find me tweaking layouts at 2AM, sipping overpriced coffee, or impulse-buying gadgets I absolutely convinced myself I needed 😅",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  about: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  trash:   { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  dockapp: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
