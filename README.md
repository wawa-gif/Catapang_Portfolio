# Nathan Catapang — Portfolio

An interactive creative developer portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**, inspired by the visual language and menu architecture of *Persona 3 Reload*.

> **Asset & Attribution Notice:** All visual components, procedural underwater Canvas effects, SVG artwork, and Web Audio sound effects in this repository are original implementations inspired by the design concepts of *Persona 3 Reload* and [Ultipuk/persona_3_reload_pause_menu](https://github.com/Ultipuk/persona_3_reload_pause_menu). No copyrighted game models, textures, logos, or audio files are included or redistributed.

---

## Architecture

### Core Shell & Navigation
- [PortfolioShell.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/PortfolioShell.tsx): Orchestrates section state, URL hash routing (`#home`, `#projects`, `#about`, `#experience`, `#contact`), browser history (`hashchange` / `popstate`), keyboard controls (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`), and the initial entrance sweep.
- [PauseMenu.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/PauseMenu.tsx), [MenuItem.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/MenuItem.tsx), [SelectionCursor.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/SelectionCursor.tsx): Persistent left tilted command menu on desktop with a shared two-layer animated cursor (`layoutId`), adapting into a compact top command bar + collapsible drawer on smaller screens.
- [SectionTransition.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/SectionTransition.tsx): Directional diagonal clip-path transition between active sections.
- [UnderwaterBackground.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/UnderwaterBackground.tsx): Layered underwater backdrop combining deep navy/electric-blue gradients, a procedural HTML5 `<canvas>` water/caustic/bubble pass (with simplified CSS fallback on mobile and `prefers-reduced-motion`), diagonal overlays, and subtle SVG grain.
- [ControlBar.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/ControlBar.tsx) & [SoundToggle.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/SoundToggle.tsx): Persistent bottom status/control bar with an original procedural Web Audio UI SFX toggle (**muted by default**).

### Portfolio Sections
- [HomeSection.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/HomeSection.tsx) & [FloatingPortrait.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/FloatingPortrait.tsx): Character introduction screen with layered typography, availability chips, and a floating portrait slot (defaults to an original geometric silhouette emblem).
- [ProjectsSection.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/ProjectsSection.tsx) & [ProjectDetail.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/ProjectDetail.tsx): Master-detail mission selection screen on desktop and expandable touch list on mobile/tablet.
- [AboutSection.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/AboutSection.tsx): Biography panel paired with categorized technical skills.
- [ExperienceSection.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/ExperienceSection.tsx): Interactive angular progression timeline for internships.
- [ContactSection.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/ContactSection.tsx): Direct email action, clipboard copy toast, and LinkedIn link.

### Design System & Data
- [design-tokens.ts](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/lib/design-tokens.ts): Centralized colors, motion timings, easings, and breakpoints.
- [portfolio-data.ts](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/lib/portfolio-data.ts): All portfolio text, project entries, skill categories, internship logs, and contact links.
- [sound.ts](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/lib/sound.ts): Zero-dependency procedural Web Audio synthesizer.

---

## Customization

1. **Content**: Edit [portfolio-data.ts](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/lib/portfolio-data.ts) to update projects (including optional `repoUrl` / `demoUrl`), biography, skill categories, internships, or contact details.
2. **Personal Portrait**: Place an image under `public/` (e.g., `public/portrait.png`) and pass `imageSrc="/Catapang_Portfolio/portrait.png"` to `<FloatingPortrait />` in [HomeSection.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/HomeSection.tsx) and [AboutSection.tsx](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/components/AboutSection.tsx).
3. **Palette & Motion**: Adjust tokens in [design-tokens.ts](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/lib/design-tokens.ts) and [globals.css](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/app/globals.css).

---

## Local Development & Deployment

```powershell
# Install dependencies
npm install

# Run development server
npm run dev

# Typecheck
npx tsc --noEmit

# Build static export (outputs to ./out for GitHub Pages with basePath /Catapang_Portfolio)
npm run build
```

Pushing to `main` triggers [deploy.yml](file:///c:/Users/natha/OneDrive/Documents/GitHub/Catapang_Portfolio/.github/workflows/deploy.yml) to build and deploy `./out` to GitHub Pages.
