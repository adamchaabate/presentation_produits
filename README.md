markdown
==================================================
1) README.md (GITHUB)
==================================================

<div align="center">

# π-RATE — The Game of Business

### *Mission 001 — Choisis le produit qui réussira.*

**Une présentation produit interactive et gamifiée : 90 % des produits échouent. À toi de trouver le bon.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://presentation-produits.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-000000?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-000000?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)

</div>

---

## ✦ Concept

**π-RATE — The Game of Business** transforme une présentation produit classique en une expérience interactive inspirée des jeux d'arcade / terminaux industriels.

> *"90 % échouent. Votre mission : choisir LE produit qui réussira sur les 5 critères."*

L'utilisateur déverrouille le terminal (`PI-RATE-001`), traverse une mission en 5 étapes, évalue des produits selon les critères **Demand, Competition, Margin, Trend, Supply**, puis découvre son scorecard et la conclusion de la mission.

---

## ✦ Expérience Utilisateur

1. **Mission Door Screen** — Portes industrielles, terminal `SYNDICATE TERMINAL // CODE: PI-RATE-001`, déverrouillage de la mission.
2. **Hook Screen** — *"Mission 001 : choisir LE produit qui réussira…"* avec le constat des 90 % d'échec.
3. **Game Flow (HUD Mission 1/5 → 5/5)** — Choix interactifs avec cartes de réponse et feedback visuel.
4. **Scorecard Screen** — Évaluation sur 5 critères : Demand, Competition, Margin, Trend, Supply.
5. **Conclusion Screen** — *"Mission 001 — Statut : terminée / Mission accomplie"*.
6. **Closing Door Screen** — Fin de mission et option *"Recommencer la présentation"*.

---

## ✦ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router) |
| **UI** | React 19, Tailwind CSS v4, shadcn/ui, Base UI, Lucide Icons |
| **Animations** | Framer Motion, CSS transitions, tw-animate-css |
| **Analytics** | Vercel Analytics |
| **Deployment** | Vercel |

---

## ✦ Project Structure

```text
game-of-business-builder/
├── app/
│   ├── globals.css
│   ├── layout.tsx          # Metadata: π-RATE — The Game of Business | Mission 001
│   └── page.tsx            # Entry page
├── components/
│   ├── game/
│   │   ├── game.tsx        # State machine of the mission
│   │   ├── hook-screen.tsx
│   │   ├── answer-card.tsx
│   │   ├── scorecard-screen.tsx
│   │   ├── conclusion-screen.tsx
│   │   ├── hud.tsx         # Mission 1/5 → 5/5
│   │   └── illustrations.tsx
│   ├── mission-door-screen.tsx
│   ├── closing-door-screen.tsx
│   └── ui/                 # shadcn/ui components
├── lib/utils.ts
├── public/                 # Logos & assets (logo-pi-rate.png, icons…)
├── next.config.mjs
└── package.json
✦ Getting Started
bash
# Install dependencies (pnpm)
pnpm install

# Run development server
pnpm dev

# Production build
pnpm build
pnpm start
Ouvrir http://localhost:3000.

Aucune variable d'environnement requise — projet 100 % frontend.

✦ Deployment
Déployé sur Vercel avec détection automatique Next.js :

Framework Preset: Next.js

Build Command: pnpm build

Output Directory: .next (défaut)

Live: https://presentation-produits.vercel.app

<div align="center">
π-RATE — The Game of Business — Mission 001

Built by Adam Chaabate

</div>
==================================================

LINKEDIN — FEATURED / PROJECT DESCRIPTION
==================================================

π-RATE — The Game of Business | Mission 001
Présentation produit interactive et gamifiée : déverrouillage d'un terminal industriel, mission en 5 étapes et évaluation de produits sur 5 critères (Demand, Competition, Margin, Trend, Supply).
Stack : Next.js 16, React 19, Tailwind CSS v4, Framer Motion.
🔗 https://presentation-produits.vercel.app

==================================================

LINKEDIN — POST (FR)
==================================================

🎮 π-RATE — The Game of Business | Mission 001 est en ligne.

90 % des produits échouent. Et si on transformait une présentation produit en véritable mission interactive ?

J'ai conçu une expérience gamifiée où l'utilisateur :
🔓 Déverrouille un terminal industriel (PI-RATE-001)
🎯 Relève la Mission 001 : choisir LE produit qui réussira
📊 L'évalue sur 5 critères : Demand, Competition, Margin, Trend, Supply
🏁 Découvre son scorecard et clôture la mission

⚙️ Stack : Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion, shadcn/ui, déployé sur Vercel.

🌍 Live : https://presentation-produits.vercel.app

#NextJS #React #TailwindCSS #FramerMotion #WebDesign #Gamification #ProductDesign #Vercel #BuildInPublic
