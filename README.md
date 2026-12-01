# Hemanth Gowda S B — Developer Portfolio

> Interactive developer portfolio built with **React 18**, **Tailwind CSS**, and **Vite**.

🔗 **Live:** [hemanth-portfolio](https://github.com/codewithhemu/hemanth-portfolio)

---

## ✨ Features

| Feature | Detail |
|---|---|
| **Midnight Sapphire theme** | `#090D16` background, `#6366F1` indigo + `#38BDF8` cyan accents |
| **Hero Bento Grid** | Asymmetric 12-col layout — big name, circular photo frame, animated CGPA ring |
| **Ctrl+K Terminal** | CLI with `help`, `about`, `projects`, `skills`, `contact`, `resume` commands |
| **Resume Viewer** | Inline HTML resume modal + Open PDF / Download PDF actions |
| **Live Project Simulators** | NGO donation tracker, Smart Blind Stick sonar, Library issue/return demo |
| **Skill Matrix** | Animated bars, DSA radar badge, certifications strip |
| **Contact Section** | One-click copy cards + message form with toast |
| **Light / Dark mode** | Instant toggle, persists through session |

---

## 🗂 Project Structure

```
portfolio/
├── public/
│   └── resume.pdf          ← Place your actual PDF here
├── src/
│   ├── components/
│   │   ├── BentoCard.jsx   — 3D tilt + cursor spotlight card
│   │   ├── Navbar.jsx      — Glass nav with Resume + Terminal buttons
│   │   ├── Terminal.jsx    — Ctrl+K CLI modal
│   │   ├── ResumeModal.jsx — Inline resume viewer
│   │   ├── RadialProgress.jsx
│   │   └── Toast.jsx
│   └── sections/
│       ├── Hero.jsx        — Identity card + photo + CGPA
│       ├── Projects.jsx    — 3 projects with live simulators
│       ├── Stack.jsx       — Skills + DSA radar + certifications
│       ├── Contact.jsx     — Copy cards + message form
│       └── Footer.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
```

---

## 📌 Customise

| What | Where |
|---|---|
| Profile photo | Click the circular frame in the browser to upload, or place `profile.jpg` in `public/` |
| Resume PDF | Place your PDF at `public/resume.pdf` |
| GitHub / LinkedIn URLs | `src/sections/Hero.jsx`, `src/components/Navbar.jsx`, `src/sections/Footer.jsx` |
| PythonAnywhere live URL | `src/sections/Hero.jsx` Card C + `src/sections/Projects.jsx` project 01 |

---

## 🛠 Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Lucide React** icons
- **JetBrains Mono** · **Space Grotesk** · **Inter** fonts (Google Fonts)

---

*Designed & Engineered by Hemanth Gowda S B · 2026*
