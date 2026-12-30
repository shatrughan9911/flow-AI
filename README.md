<div align="center">

# FLOW AI

### Make your business work smarter. Not harder.

**Business Automation & Digital Solutions**

![Next.js](https://img.shields.io/badge/Next.js-15-101713?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-159B68?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-101713?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-159B68?logo=tailwindcss&logoColor=white)

</div>

---

FLOW AI helps organisations simplify operations, automate repetitive work and build intelligent digital systems. This repository holds its website.

```mermaid
flowchart LR
    A[📥 Manual task] --> B[⚙️ FLOW AI] --> C[✅ Automated result]
```

## ✨ Highlights

| | Feature |
|---|---|
| 🧊 | **3D hero** with an isometric automation hub and Three.js scene |
| 🔌 | **Animated circuit paths** with moving data particles |
| 🗂️ | **Five interactive panels** showing core capabilities |
| 🧭 | **Adaptive glass navbar** that switches between light and dark |
| 📱 | **Responsive** layouts for desktop, tablet and mobile |
| ♿ | **Reduced motion** support for the 3D scene |
| 📨 | **Contact form** with Zod validation |

## 🛠️ Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | Framer Motion, GSAP |
| 3D | Three.js |
| Icons and validation | Lucide React, Zod |

## 🚀 Getting started

You need Node.js 18.18 or newer.

```bash
git clone https://github.com/shatrughan9911/flow-AI.git
cd flow-AI
npm install
npm run dev
```

Open the address shown in your terminal.

For a production build:

```bash
npm run build
npm start
```

## 🎨 Design system

| Role | Color |
|---|---|
| Primary emerald | `#159B68` |
| Hover emerald | `#118257` |
| Soft mint | `#B9E8D1` |
| Dark graphite | `#101713` |
| Text | `#17221C` |

Headings use **Sora**, and body text uses **Inter**.

## 📨 Contact form

Submissions go to `/api/contact`. Without an external webhook, they are saved locally in `data/enquiries.json`.

> Keep that file out of Git, as it contains visitors' details. Serverless hosting will not keep it, so connect a webhook or database before going live.

## 🗺️ Roadmap

- [x] Design system
- [x] Adaptive navbar and 3D hero
- [ ] Smooth scrolling
- [ ] Interactive service workflows
- [ ] Animated industry and process diagrams
- [ ] Dark footer and abstract section backgrounds

---

<div align="center">

**FLOW AI**: less manual work, more momentum.

</div>
