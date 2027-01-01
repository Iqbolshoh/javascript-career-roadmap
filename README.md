# 🧭 Career Roadmap

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

A dark, modern **career learning roadmap dashboard** built with **React, Vite and Tailwind CSS**. It shows six career paths, a five-level Frontend roadmap with skills and recommended projects, and a learner profile with XP, level, progress and achievements.

> ℹ️ This is a front-end UI project: all roadmap, profile and progress data is sample data defined in the page components. There is no backend, login or AI service behind it.

## 📑 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🏠 **Home page** — gradient hero, quick stats, six career path cards (Frontend, Backend, Full Stack, UI/UX, Mobile, Cyber Security) and a call to action
- 🗺 **Roadmap page** — a Frontend Developer path in five levels (Fundamentals → JavaScript → React → Advanced → Career Ready) with skill chips per level
- 🚀 **Recommended projects** — six practice projects to build along the path
- 👤 **Profile page** — level, XP, completed skills, weekly goals, an overall progress bar, achievements and recent activity
- 🏆 **Achievements** — badge cards on the roadmap and profile pages
- 🧭 **Multi-page navigation** with React Router and an active-link highlight
- 🌗 **Dark and light themes** — the navbar button switches the whole site, the choice is remembered in `localStorage` (dark by default)
- 🧱 **404 page** for unknown addresses, and every page opens at the top
- 📱 **Responsive layout** with a collapsible mobile menu
- 🎨 **Lucide icons** and Tailwind CSS v4 utility styling

## 📸 Screenshots

| 🏠 Home (desktop) | 🗺 Roadmap (desktop) |
|---|---|
| ![Home page](screenshots/home-desktop-top.webp) | ![Roadmap page](screenshots/roadmap-desktop.webp) |

| 👤 Profile (desktop) | 📣 Home call to action and footer |
|---|---|
| ![Profile page](screenshots/profile-desktop.webp) | ![Home page bottom](screenshots/home-desktop-bottom.webp) |

| ☀️ Home (light theme) | ☀️ Profile (light theme) |
|---|---|
| ![Home page in the light theme](screenshots/home-light-desktop.webp) | ![Profile page in the light theme](screenshots/profile-light-desktop.webp) |

| 🧱 404 page | ☀️ Home on mobile (light) |
|---|---|
| ![404 page](screenshots/not-found-desktop.webp) | ![Home on mobile in the light theme](screenshots/home-light-mobile.webp) |

| 📱 Home | 📱 Roadmap | 📱 Profile | 📱 Menu |
|---|---|---|---|
| ![Home on mobile](screenshots/home-mobile.webp) | ![Roadmap on mobile](screenshots/roadmap-mobile.webp) | ![Profile on mobile](screenshots/profile-mobile.webp) | ![Mobile menu](screenshots/menu-mobile.webp) |

## 🕹 How to Use

1. 🏠 Open the **Home** page and look through the career paths.
2. 🗺 Press **Explore Roadmaps** or **Start Learning** to open the Frontend roadmap and its five levels.
3. 👤 Open **Profile** to see the sample learner's level, XP, progress and achievements.
4. 🌗 Use the sun/moon button in the navbar to switch between the dark and light themes.

## 🚀 Getting Started

You need **Node.js 20.19+** (or 22.12+) and npm.

```bash
git clone https://github.com/Iqbolshoh/react-career-roadmap.git
cd react-career-roadmap
npm ci
npm run dev        # development server on http://localhost:5173
```

Production build:

```bash
npm run build      # outputs to dist/
npm run preview    # serves the build locally
npm run lint       # ESLint
```

## 🗂 Structure

```
react-career-roadmap/
├── index.html
├── package.json
├── vite.config.js          # React + React Compiler (Babel) + Tailwind CSS plugins
├── eslint.config.js
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── screenshots/            # README images
└── src/
    ├── main.jsx            # React entry
    ├── App.jsx             # router: /, /roadmap, /profile, 404 + scroll reset
    ├── index.css           # Tailwind import, class-based dark variant, base styles
    ├── components/
    │   ├── Navbar.jsx      # links, theme button, mobile menu
    │   └── Footer.jsx
    └── pages/
        ├── Home.jsx
        ├── Roadmap.jsx
        ├── Profile.jsx
        └── NotFound.jsx
```

## 🛠 Tech Stack

- ⚛️ [React 19](https://react.dev/) with the React Compiler
- ⚡ [Vite 8](https://vite.dev/)
- 🎨 [Tailwind CSS 4](https://tailwindcss.com/) via `@tailwindcss/vite`
- 🔀 [React Router 7](https://reactrouter.com/)
- 🧩 [Lucide React](https://lucide.dev/) icons
- 🧹 ESLint 10

## 🤝 Contributing

Contributions are welcome! 🎯

1. 🍴 Fork the repository
2. 🌿 Create a branch: `git checkout -b feature/my-idea`
3. 💾 Commit your changes: `git commit -m "feat: add my idea"`
4. 📤 Push the branch and open a pull request

Ideas: a roadmap page for every career path, progress saved per skill, a real achievements system, and charts on the profile page.

## 📄 License

This project is released under the [MIT License](LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. Let's connect!

<div align="center">
  <table>
    <tr>
      <td><a href="https://iqbolshoh.uz" target="_blank"><img src="https://img.icons8.com/color/48/domain.png" height="40" width="40" alt="Website" title="Website" /></a></td>
      <td><a href="mailto:iilhomjonov777@gmail.com" target="_blank"><img src="https://github.com/gayanvoice/github-active-users-monitor/blob/master/public/images/icons/gmail.svg" height="40" width="40" alt="Email" title="Email" /></a></td>
      <td><a href="https://github.com/iqbolshoh" target="_blank"><img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/github.svg" height="40" width="40" alt="GitHub" title="GitHub" /></a></td>
      <td><a href="https://linkedin.com/in/iqbolshoh" target="_blank"><img src="https://github.com/gayanvoice/github-active-users-monitor/blob/master/public/images/icons/linkedin.svg" height="40" width="40" alt="LinkedIn" title="LinkedIn" /></a></td>
      <td><a href="https://t.me/+998997799333" target="_blank"><img src="https://github.com/gayanvoice/github-active-users-monitor/blob/master/public/images/icons/telegram.svg" height="40" width="40" alt="Telegram" title="Telegram" /></a></td>
      <td><a href="https://wa.me/998997799333" target="_blank"><img src="https://github.com/gayanvoice/github-active-users-monitor/blob/master/public/images/icons/whatsapp.svg" height="40" width="40" alt="WhatsApp" title="WhatsApp" /></a></td>
      <td><a href="https://instagram.com/iqbolshoh.dev" target="_blank"><img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg" height="40" width="40" alt="Instagram" title="Instagram" /></a></td>
      <td><a href="https://x.com/iqbolshoh_dev" target="_blank"><img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white" height="40" width="40" alt="X" title="X (Twitter)" /></a></td>
      <td><a href="https://www.youtube.com/@iqbolshoh_dev" target="_blank"><img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/youtube.svg" height="40" width="40" alt="YouTube" title="YouTube" /></a></td>
    </tr>
  </table>
</div>
