<div align="center">

#  Prince Teli — Interactive macOS, iPadOS & iOS Portfolio

**A full-featured, multi-OS desktop & mobile operating system built in the browser with React 19, Tailwind CSS v4, GSAP, Zustand, and PWA support.**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)
[![Zustand](https://img.shields.io/badge/Zustand-v5_+_Immer-443E38?style=for-the-badge)](https://zustand-demo.pmnd.rs/)
[![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://vite-plugin-pwa.netlify.app/)

*Not just a static portfolio — a responsive, installable web OS with a custom window manager, 25+ interactive applications, live API integrations, and persistent local state.*

</div>

---

## ✨ Engineering Highlights (Built for Scale & UX)

| Capability | Technical Implementation |
| :--- | :--- |
| **Adaptive Multi-OS Shell** | `useDeviceType` dynamically renders **macOS** (Desktop), **iPadOS** (Tablet), or **iOS** (Mobile) — each with native navigation, dock, and touch/pointer ergonomics. |
| **Custom Window Manager** | `WindowWrapper` HOC + `useWindowStore` (Zustand + Immer) with **GSAP Draggable**, **8-direction pointer-capture resizing** (corners & edges with anchor-preserving flip math), z-index stacking, minimize-to-dock indicators, and edge-to-edge fullscreen maximize. |
| **Code-Split Lazy Architecture** | Every OS layout and desktop/mobile app is lazily loaded via `React.lazy` + `Suspense` with an iOS/macOS loading screen, keeping the initial bundle lean. |
| **Dynamic Island & Audio Sync** | Interactive **Dynamic Island** across macOS, iPadOS, and iOS paired with a real-time **Dock Audio Visualizer** (`useMusicStore`) and global ambient sound state (`useSoundStore`). |
| **Dual Light / Dark Themes** | System-wide Light & Dark appearance persisted via `useThemeStore` and CSS variables (`[data-theme="light"]`), controllable from **Settings** and **Control Center**. |
| **Installable Offline PWA** | Powered by `vite-plugin-pwa` with auto-updating Service Worker, custom `InstallAppButton` across Desktop/iPad/iPhone, and precached assets. |

---

## 📱 Interactive App Ecosystem (25+ Built-in Apps)

### 💻 Developer & Productivity Suite
| App | Highlights |
| :--- | :--- |
| **VS Code** | Working file explorer with **CRUD operations**, syntax-highlighted code viewer, live **Real-Time Chat App** preview, integrated terminal, and **Commit to Main** workflow with toast notifications. |
| **Postman** | Full HTTP API client supporting `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, headers, JSON body, response status/timing metrics, saved request history in `localStorage`, and responsive layout. |
| **Finder (Portfolio)** | Browse projects, case studies, `About Me`, `Resume`, and `Trash` with sidebar navigation, project GitHub/live links, and in-app Safari preview. |
| **Safari** | Multi-tab in-OS browser with live URL/project previews, bookmarks, and technical articles reader. |
| **Terminal** | Interactive CLI (`help`, `about`, `skills`, `projects`, `contact`, `love`, `clear`) with command history navigation and quick-command pills. |
| **Calendar** | Month/day views, personal/work/birthday/holiday filters, custom event creation persisted in `localStorage`, and live desktop widget. |
| **Notes & Calculator** | Rich local-persisted Notes editor and functional macOS Calculator. |
| **Font Book (Dictionary)** | Interactive dictionary & typography explorer with local storage history. |

### 🌐 Communication, Media & Utilities
| App | Highlights |
| :--- | :--- |
| **Telegram & Messages** | Multi-chat messaging interfaces with sidebar toggles, search, and interactive replies. |
| **FaceCall (Phone)** | Responsive dialer, contacts, and call UI across Desktop and Mobile. |
| **Music** | Custom audio player with **on-demand lazy track loading** (`/public/music`), playback controls, and live Dock waveform animation. |
| **Apple TV** | **100+ curated YouTube videos** with **IntersectionObserver scroll-based lazy loading** and in-app player modal. |
| **Weather** | Real-time location weather & forecasts powered by the **Open-Meteo API** + interactive live home widget. |
| **Maps** | Interactive map with `Ctrl + Scroll` zoom, **live geolocation**, and map mode switching. |
| **App Store** | Discover, install, and launch portfolio apps with categories and search. |
| **Settings** | macOS/iOS-style Settings with Appearance (Light/Dark), General/About, Display, and system controls. |
| **Photos, Camera & Resume** | Masonry gallery with lightbox (`ImageShow`), live Camera app (iOS/iPadOS), and interactive PDF Resume viewer (`react-pdf`). |

---

## 🏗 System Architecture

```mermaid
flowchart LR
    A["App.jsx (BootLoader + Audio + Device Router)"] --> B{"useDeviceType"}
    B -->|Desktop| C["macOS Shell (Navbar + DynamicIsland + Dock + Home)"]
    B -->|Tablet| D["iPadOS Shell (IPadLayout + DynamicIsland)"]
    B -->|Mobile| E["iOS Shell (3-Screen Swipe + Drag Reorder + Widgets)"]

    C --> F["WindowWrapper HOC (GSAP Draggable + 8-Way Resize + Maximize)"]
    F --> G["Lazy-Loaded Windows (25+ Apps)"]

    H["Zustand + Immer Stores"] --> C
    H --> D
    H --> E
    H --> F
```

### 📂 Project Structure

```text
macos_portfolio/
├── public/                 # Static icons, wallpapers, music tracks, resume PDF
├── src/
│   ├── components/         # Navbar, NavbarMenus, Dock, DynamicIsland, Launchpad, BootLoader
│   ├── constants/          # Projects, skills, blog posts, dock/nav configs
│   ├── hoc/                # WindowWrapper.jsx (drag, 8-handle resize, minimize, maximize)
│   ├── hooks/              # useDeviceType.js, usePWAInstall.js
│   ├── mobile/             # IPhoneLayout.jsx (3-screen swipe + reorder), IosAppIcons, MobileExtraApps
│   ├── tablet/             # IPadLayout.jsx
│   ├── store/              # Zustand stores: window, theme, location, music, sound
│   └── windows/            # 25+ lazy-loaded applications (VSCode, Postman, Finder, Safari, etc.)
├── index.html
├── package.json
└── vite.config.js          # Vite 8 + Tailwind CSS v4 + VitePWA manifest & SW config
```

---

## 🛠 Tech Stack

- **Core:** React 19 (`react`, `react-dom`), Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), CSS custom properties for Light/Dark theming
- **State Management:** Zustand v5 + Immer v11
- **Animations & Interactions:** GSAP 3 (`@gsap/react`, `gsap/Draggable`)
- **UI & Utilities:** `lucide-react`, `react-pdf`, `react-tooltip`, `dayjs`, `clsx`
- **PWA & Tooling:** `vite-plugin-pwa`, ESLint 10

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/princeteli/macos_portfolio.git
cd macos_portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production (with PWA service worker)
npm run build

# 5. Preview production build locally
npm run preview
```

---

## 🤝 Connect with Me

**Prince Teli** — *Full-Stack Web Developer*

- **GitHub:** [github.com/princeteli](https://github.com/princeteli)
- **LinkedIn:** [linkedin.com/in/prince-teli-9054b5345](https://www.linkedin.com/in/prince-teli-9054b5345)
- **Instagram:** [@codezen.ai](https://www.instagram.com/codezen.ai)
- **Email:** [princeteli240@gmail.com](mailto:princeteli240@gmail.com)
