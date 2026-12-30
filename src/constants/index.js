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
  { id: "settings",   name: "Settings",   customIcon: true,     canOpen: true },
  { id: "calculator", name: "Calculator", customIcon: true,     canOpen: true },
  { id: "notes",      name: "Notes",      customIcon: true,     canOpen: true },
  { id: "phone",      name: "Phone",      customIcon: true,     canOpen: true },
  { id: "messages",   name: "Messages",   customIcon: true,     canOpen: true },
  { id: "tv",         name: "Apple TV",   customIcon: true,     canOpen: true },
  { id: "appstore",   name: "App Store",  customIcon: true,     canOpen: true },
  { id: "calendar",   name: "Calendar",   customIcon: true,     canOpen: true },
  { id: "weather",    name: "Weather",    customIcon: true,     canOpen: true },
  { id: "vscode",     name: "VS Code",    customIcon: true,     canOpen: true },
  { id: "postman",    name: "Postman",    customIcon: true,     canOpen: true },
  { id: "maps",       name: "Maps",       customIcon: true,     canOpen: true },
  { id: "dictionary", name: "Dictionary", customIcon: true,     canOpen: true },
  { id: "telegram",   name: "Telegram",   customIcon: true,     canOpen: true },
  { id: "music",      name: "Music",      customIcon: true,     canOpen: true },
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
            "Local fitness brands often struggle with cluttered, slow websites that fail to clearly present membership plans, trainer credentials, and mobile navigation—leading to lower visitor-to-member conversions.",
            "2. THE SOLUTION",
            "Built RoyalKingGym, a modern Next.js gym landing platform bootstrapped with v0 featuring a responsive navbar, bold hero showcase, membership tiers, and trainer profiles.",
            "3. TECH STACK & APPROACH",
            "Stack: Next.js (App Router), React, TypeScript, Tailwind CSS, Vercel.",
            "Approach: Structured clean modular components (`app/page.tsx`) with Tailwind CSS utility styling for fast page loads, responsive breakpoints, and automatic CI/CD deployment on Vercel.",
          ],
        },
        {
          id: 2,
          name: "RoyalKingGym.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://v0-gym-navbar-component.vercel.app/",
          position: "top-30 left-30",
        },
        {
          id: 3,
          name: "royalkinggym.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/royal-king-gym.png",
          position: "top-5 left-55",
        },
        {
          id: 4,
          name: "github.com",
          icon: "/images/github-icon.svg",
          kind: "file",
          fileType: "github",
          href: "https://github.com/princeteli/v0-gym-navbar-component",
          position: "top-5 left-80",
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
            "Sorting, Searching, Trees, and Graph algorithms are hard to grasp from static textbook diagrams—learners cannot test custom inputs, rewind steps, or inspect pointer/swap states in slow motion.",
            "2. THE SOLUTION",
            "Built an interactive 2D & 3D DSA Visualizer supporting Bubble/Selection/Insertion Sort, Linear & Binary Search, BFS/DFS Graph Traversals, and BST Insert with Play/Pause, Next/Prev step, timeline scrubbing, and 0.5x–4x speed controls.",
            "3. TECH STACK & APPROACH",
            "Stack: React 19, Vite 8, Tailwind CSS v4, Three.js, React Three Fiber, Drei.",
            "Approach: Pre-computed deterministic step snapshots in `src/algorithms/` driven by a custom `useStepper` hook, rendering both `ArrayView2D` and interactive 3D bars (`ArrayView3D` with rotate/zoom) alongside live `StepInfo` explanations.",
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
        {
          id: 3,
          name: "dsa-visualizer.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/dsa-visualizer.png",
          position: "top-5 left-55",
        },
        {
          id: 4,
          name: "github.com",
          icon: "/images/github-icon.svg",
          kind: "file",
          fileType: "github",
          href: "https://github.com/princeteli/DSA-Visualizer",
          position: "top-5 left-80",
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
            "Static product landing pages fail to communicate brand personality, flavor variety, and nutritional USP—resulting in low engagement and inconsistent desktop vs. mobile experiences.",
            "2. THE SOLUTION",
            "Built an Awwwards-style animated SPYLT protein drink showcase featuring a desktop video hero, scroll-highlighted brand story, 6-flavor horizontal slider, nutrition breakdown, pinned circular video reveal, and 7 hover-to-play video testimonials.",
            "3. TECH STACK & APPROACH",
            "Stack: React 19, Vite 8, Tailwind CSS 4, GSAP 3 (ScrollTrigger, ScrollSmoother, SplitText), @gsap/react, react-responsive.",
            "Approach: Orchestrated 60fps scroll choreography with `ScrollSmoother` & `SplitText` character/word reveals, while using `react-responsive` to swap heavy desktop videos for lightweight mobile-optimized assets.",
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
        {
          id: 3,
          name: "awwwards-website.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/awwwards-website.png",
          position: "top-5 left-55",
        },
        {
          id: 4,
          name: "github.com",
          icon: "/images/github-icon.svg",
          kind: "file",
          fileType: "github",
          href: "https://github.com/princeteli/Awwwards-winning-website-port",
          position: "top-5 left-80",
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
            "Traders and beginners often switch between fragmented tools for live market prices, candlestick charts, order books, and risk-free paper trading—with limited responsive support on smaller screens.",
            "2. THE SOLUTION",
            "Built a Bloomberg-style Crypto & Stock Market Terminal featuring live market discovery, interactive candlestick charts, real-time order book & trade tape, `$100,000` paper-trading simulation, P&L tracking, and CSV order export.",
            "3. TECH STACK & APPROACH",
            "Stack: React 19, Vite 7, React Router 8, Tailwind CSS 4, Context API + `useReducer`, CoinGecko API, Binance REST & WebSocket, LocalStorage.",
            "Approach: Adopted feature-based architecture (`features/terminal`, `market`, `book`, `order`, `portfolio`, `auth`) combining Binance live mini-ticker WebSockets + CoinGecko REST data with a synthetic candle fallback when feeds are offline.",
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
        {
          id: 3,
          name: "crypto-terminal.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/crypto-market-terminal.png",
          position: "top-5 left-55",
        },
        {
          id: 4,
          name: "github.com",
          icon: "/images/github-icon.svg",
          kind: "file",
          fileType: "github",
          href: "https://github.com/princeteli/Crypto_Stock_Market_Terminal",
          position: "top-5 left-80",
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
            "Heavy project management tools introduce unnecessary setup and slow interactions when organizing multi-stage workflows, while naive drag-and-drop implementations lack smooth visual feedback.",
            "2. THE SOLUTION",
            "Built a lightweight, type-safe Kanban Board supporting column creation/deletion, inline column & task editing, horizontal column reordering, and smooth cross-column task drag-and-drop (including into empty columns).",
            "3. TECH STACK & APPROACH",
            "Stack: React 19, TypeScript, Vite 8, Tailwind CSS 4, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities.",
            "Approach: Configured `@dnd-kit` pointer sensors with a 3px activation distance, `DragOverlay` portal previews, and strongly-typed `Column`/`Task` state (`types.ts`) across `KanbanBoard`, `ColumnContainer`, and `TaskCard`.",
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
        {
          id: 3,
          name: "task-board.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/task-board.png",
          position: "top-5 left-55",
        },
        {
          id: 4,
          name: "github.com",
          icon: "/images/github-icon.svg",
          kind: "file",
          fileType: "github",
          href: "https://github.com/princeteli/drag-and-drop-Kanban-Board",
          position: "top-5 left-80",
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
            "Basic messaging apps struggle with delayed message sync, complex user/profile synchronization, secure media storage, real-time online presence, and sorting active conversations cleanly.",
            "2. THE SOLUTION",
            "Built a full-stack MERN iMessage-style Chat App with Clerk authentication, instant private messaging, live online user indicators, text/image/video sharing, theme/wallpaper customization, and keyboard typing sounds.",
            "3. TECH STACK & APPROACH",
            "Stack: React 19, Vite 8, React Router 8, Zustand, Axios, Socket.IO, Clerk (Auth + Webhooks), Node.js, Express 5, MongoDB + Mongoose 9, Multer (25MB), ImageKit, Cron.",
            "Approach: Synced Clerk users to MongoDB via webhooks, sorted conversations using MongoDB aggregation pipelines, streamed live `newMessage` events over Socket.IO, and stored media in ImageKit.",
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
        {
          id: 3,
          name: "real-time-chat-app.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/real-time-chat-app.png",
          position: "top-5 left-55",
        },
        {
          id: 4,
          name: "github.com",
          icon: "/images/github-icon.svg",
          kind: "file",
          fileType: "github",
          href: "https://github.com/princeteli/real-time-chat-app",
          position: "top-5 left-80",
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
  trash:      { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  dockapp:    { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  settings:   { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  calculator: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  notes:      { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  phone:      { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  messages:   { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  tv:         { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  appstore:   { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  calendar:   { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  weather:    { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  vscode:     { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  postman:    { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  maps:       { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  dictionary: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  telegram:   { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  music:      { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
