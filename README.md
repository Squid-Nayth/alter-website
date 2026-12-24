# ALTER — Site Vitrine (Standalone)

Site vitrine éditorial de **ALTER** (`alter-website/`), conçu comme un projet autonome prêt à être déplacé vers un dépôt Git dédié.

## Stack & Commandes

- React 19 + TypeScript + Vite
- `npm install`
- `npm run dev` (serveur local sur le port `5174`)
- `npm run typecheck` (`tsc --noEmit`)
- `npm run build` (`vite build` vers `dist/`)

## Structure

```text
alter-website/
├── index.html                        # Polices Manrope + Instrument Serif, favicons, thème
├── public/                           # Logo /alter-a-logo.png, favicons et manifest
└── src/
    ├── assets/                       # Mascotte orbe + 21 icônes officielles ALTER
    ├── hooks/useReveal.ts            # Révélation fluide au scroll (IntersectionObserver)
    ├── data/showcaseData.ts          # 17 modules détaillés, piliers sécurité, tarifs et FAQ
    ├── styles/                       # tokens.css, animations.css, app-icons.css, global.css
    └── components/
        ├── Navbar.tsx                # Barre flottante avec scroll-spy, thème et CTA démo
        ├── HeroSection.tsx           # Accroche, halo directionnel et métriques clés
        ├── MacbookVideoShowcase.tsx  # Mockup MacBook avec vidéo de présentation continue
        ├── ValueFlowSection.tsx      # Grille 2×2 concrète expliquant les usages ERP
        ├── ModulesExplorerSection.tsx# Orbite interactive des 17 modules autour du workspace
        ├── PricingSection.tsx        # Grille tarifaire mensuel / annuel
        ├── FaqSection.tsx            # Questions fréquentes
        ├── DemoModal.tsx / DemoForm.tsx
        └── Footer.tsx
```
