# Kaveri Balasaheb Valve – Portfolio

Premium, production-ready personal portfolio website built with **React.js + Vite + Tailwind CSS + Framer Motion**.

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm or pnpm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/       # React UI components
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── WebsitePortfolio.jsx
│   ├── Experience.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/             # Editable data files
│   ├── personalInfo.js
│   ├── skills.js
│   ├── projects.js
│   ├── websites.js
│   ├── experience.js
│   └── education.js
├── App.jsx
├── main.jsx
└── index.css
public/
├── resume/           # Place your PDF resume here
├── sitemap.xml
└── robots.txt
```

---

## ✏️ Customisation

All personal data is in `src/data/`. Edit the relevant file:

| File | Contents |
|---|---|
| `personalInfo.js` | Name, email, phone, GitHub, LinkedIn URLs |
| `skills.js` | Skill categories and items |
| `projects.js` | Project details, URLs, tech stack |
| `websites.js` | Website portfolio list |
| `experience.js` | Work experience timeline |
| `education.js` | Education records |

### Add your Resume PDF
Place your PDF at `public/resume/kaveri_valve_resume.pdf` and the Download Resume button will work automatically.

### Enable Contact Form
Uncomment and update the fetch call inside `src/components/Contact.jsx` with your real backend/email API endpoint (e.g., Resend, EmailJS, Nodemailer on Express).

---

## 🌐 Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project**.
3. Import your GitHub repository.
4. Set **Framework Preset** to **Vite**.
5. Click **Deploy**.

Your portfolio will be live at `https://your-project.vercel.app`.
