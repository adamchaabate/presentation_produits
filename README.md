============================================================
1) README.md — GITHUB (THÈME BLACK & TERMINAL GREEN)
============================================================

<div align="center">

```text
╔══════════════════════════════════════════════════════════╗
║   SYNDICATE TERMINAL // CODE: PI-RATE-001                ║
║   MISSION 001 — THE GAME OF BUSINESS                     ║
╚══════════════════════════════════════════════════════════╝
```

# π-RATE — The Game of Business

### *Mission 001 — Choisis le produit qui réussira.*

**90 % des produits échouent. À toi de trouver LE bon.**

[![Live Demo](https://img.shields.io/badge/LIVE_TERMINAL-ONLINE-000000?style=for-the-badge&logo=vercel&logoColor=34d399)](https://presentation-produits.vercel.app)
[![Mission](https://img.shields.io/badge/MISSION-001%2F005-000000?style=for-the-badge&logoColor=34d399)](https://presentation-produits.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=34d399)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-000000?style=for-the-badge&logo=react&logoColor=34d399)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-000000?style=for-the-badge&logo=tailwindcss&logoColor=34d399)](https://tailwindcss.com/)

</div>

---

```text
> INITIALIZING PI-RATE SYSTEM...
> ACCESS: SYNDICATE TERMINAL
> STATUS: MISSION 001 READY
> COLOR THEME: #000000 / #34D399
```

## ✦ Overview

**π-RATE — The Game of Business** transforme une présentation produit classique en une expérience interactive et gamifiée, inspirée des terminaux industriels et des salles de contrôle.

L'utilisateur déverrouille les portes, entre dans le terminal `PI-RATE-001`, relève la **Mission 001**, choisit le produit gagnant parmi plusieurs options, puis découvre son score sur **5 critères clés**.

> *"Votre mission : choisir LE produit qui réussira…"*

---

## ✦ Mission Flow

```text
[01] MISSION DOOR SCREEN
     └─ Portes industrielles + SYNDICATE TERMINAL // PI-RATE-001
[02] HOOK SCREEN
     └─ "90 % échouent" + Commencer la mission
[03] GAME FLOW — HUD 1/5 → 5/5
     └─ Choix interactifs + Answer Cards
[04] SCORECARD SCREEN
     └─ Demand • Competition • Margin • Trend • Supply
[05] CONCLUSION SCREEN
     └─ Mission 001 — Statut : terminée / Mission accomplie
[06] CLOSING DOOR SCREEN
     └─ Recommencer la présentation
```

---

## ✦ Les 5 Critères du Produit Winner

| Critère | Rôle |
| :--- | :--- |
| 🟢 **Demand** | Le marché en a-t-il vraiment besoin ? |
| 🟢 **Competition** | Quelle est la pression concurrentielle ? |
| 🟢 **Margin** | Le modèle peut-il être rentable ? |
| 🟢 **Trend** | Le produit avance-t-il avec son époque ? |
| 🟢 **Supply** | Peut-on le produire et le livrer ? |

> *"Un produit winner score haut sur les 5 critères. Si un critère est faible, le produit n'est pas prêt."*

---

## ✦ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router) |
| **UI** | React 19, Tailwind CSS v4, shadcn/ui, Base UI, Lucide React |
| **Animations** | Framer Motion, tw-animate-css, CSS Transitions |
| **Analytics** | @vercel/analytics |
| **Deployment** | Vercel |

---

## ✦ Project Structure

```text
game-of-business-builder/
├── app/
│   ├── globals.css
│   ├── layout.tsx          # π-RATE — The Game of Business | Mission 001
│   └── page.tsx
├── components/
│   ├── game/
│   │   ├── game.tsx        # Mission state machine
│   │   ├── hook-screen.tsx
│   │   ├── answer-card.tsx
│   │   ├── scorecard-screen.tsx
│   │   ├── conclusion-screen.tsx
│   │   ├── hud.tsx         # Mission 1/5 → 5/5
│   │   └── illustrations.tsx
│   ├── mission-door-screen.tsx
│   ├── closing-door-screen.tsx
│   └── ui/                 # shadcn/ui
├── lib/utils.ts
├── public/                 # logo-pi-rate.png, icons, assets
├── next.config.mjs
└── package.json
```

---

## ✦ Getting Started

```bash
# 1. Install
pnpm install

# 2. Dev server
pnpm dev

# 3. Production build
pnpm build
pnpm start
```

Ouvrir : `http://localhost:3000`

> Aucune variable d'environnement requise — projet 100 % frontend.

---

## ✦ Deployment

- **Platform:** Vercel
- **Framework Preset:** Next.js
- **Build Command:** `pnpm build`
- **Output Directory:** `.next` (default)
- **Live:** https://presentation-produits.vercel.app
- **Repository:** https://github.com/adamchaabate/presentation_produits

---

<div align="center">

```text
╔══════════════════════════════════════════════════════════╗
║   MISSION 001 — STATUS: ACCOMPLIE                        ║
║   π-RATE // THE GAME OF BUSINESS                         ║
╚══════════════════════════════════════════════════════════╝
```

**π-RATE** — *The Game of Business*

Built by [Adam Chaabate](https://github.com/adamchaabate)

</div>

