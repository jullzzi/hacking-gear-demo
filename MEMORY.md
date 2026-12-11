# PROJECT MEMORY — Hacking Products Landing Page (Fictional Store)

## Objetivo Principal
Crear una landing page ficticia estilo tienda de productos de hacking/cybersecurity (herramientas reales, tienda ficticia) con estética **iOS 26 / Liquid Glass**, animaciones suaves 60fps, desplegada en Vercel via GitHub.

## Decisiones Críticas (Inmutables salvo consenso)
| Decisión | Razón | Alternativas Rechazadas | Fecha |
|----------|-------|------------------------|-------|
| Stack: Astro + React Islands | Performance, SEO, DX, partial hydration | Next.js (overkill), Vite+React (SSR manual), Remix | 2026-12-10 |
| Design System: Custom (iOS 26 Liquid Glass) | Brand differentiation, smooth animations | Tailwind UI, shadcn, MUI | 2026-12-10 |
| Styling: CSS Modules + CSS Variables (design tokens) | Theming, dark mode, performance, no runtime | Tailwind CSS (utility-first conflicts with glass), Styled Components | 2026-12-10 |
| Animations: WAAPI + CSS Scroll-driven + View Transitions | 60fps, reduced-motion, native performance | Framer Motion (bundle size), GSAP (license) | 2026-12-10 |
| Deploy: GitHub → Vercel (auto-deploy) | Zero-config, preview deployments, edge functions | Netlify, Cloudflare Pages, manual | 2026-12-10 |
| Products: Real tools (Flipper Zero, Hak5, etc.), fictional store | Educational/entertainment, legal compliance | Fake products (less compelling), real store (legal risk) | 2026-12-10 |

## Contexto de Negocio / Usuario
- **User Persona**: Entusiastas de cybersecurity, pentesters, makers, estudiantes de seguridad — buscan hardware/herramientas reales
- **JTBD Principal**: "Cuando quiero explorar hardware de hacking, quiero ver productos reales en una tienda visualmente impresionante, para inspirarme y aprender qué existe"
- **Métricas Norte**: Tiempo en página > 3min, scroll depth > 80%, clicks en "Ver detalles" > 15%

## Arquitectura Técnica Clave
- **Framework**: Astro 5.x (static output + React islands para interactividad)
- **Routing**: File-based (Astro), `/` home, `/product/[slug]` detalle
- **State**: URL params + React context (cart, filters), localStorage persistence
- **Styling**: CSS Modules + CSS Variables (design tokens), mobile-first, container queries
- **Data**: Content layer (Astro content collections) para productos + JSON para specs
- **Images**: Astro Assets (optimized WebP/AVIF, responsive srcset)

## Componentes Principales (Planificados)
1. **LiquidGlassNav** — Navbar con backdrop-filter blur, glass morphism
2. **HeroSection** — Scroll-driven parallax, liquid glass title reveal
3. **ProductGrid** — Masonry/grid con stagger entrance, hover lift
4. **ProductCard** — Glass card, 3D tilt on hover, quick view modal
5. **QuickViewModal** — WAAPI animated, focus trap, keyboard nav
6. **CategoryFilter** — Pill filters con sliding indicator animation
7. **ScrollProgress** — Top bar progress indicator (scroll-driven)
8. **Footer** — Glass morphism, newsletter signup

## Animaciones Específicas iOS 26 / Liquid Glass
- **Nav**: `backdrop-filter: saturate(180%) blur(20px)`, background `rgba(255,255,255,0.1)`, border `rgba(255,255,255,0.2)`
- **Cards**: `background: rgba(255,255,255,0.08)`, `backdrop-filter: blur(40px)`, border `rgba(255,255,255,0.15)`
- **Hover/Tilt**: `transform: perspective(1000px) rotateX() rotateY()` via WAAPI
- **Scroll Reveal**: `animation-timeline: view()`, `animation-range: entry 0% cover 30%`
- **Page Transitions**: View Transitions API para navegación SPA-like
- **Reduced Motion**: Full respect, instant state changes

## Convenciones de Código (No Negociables)
- TypeScript strict, no `any`, interfaces over types
- Componentes: PascalCase, 1 por archivo, co-located styles (.module.css)
- CSS: BEM modificado, variables design tokens, mobile-first breakpoints: 640/1024/1280/1536
- Commits: Conventional Commits (`feat:`, `fix:`, `style:`, `refactor:`), squash merge
- Accessibility: WCAG 2.2 AA, focus-visible, ARIA, semantic HTML, reduced-motion

## Blockers / Riesgos Abiertos
- [ ] **Browser Support**: `backdrop-filter` y `scroll-driven-animations` requieren flags en Firefox/Safari antiguos — progressive enhancement needed
- [ ] **Performance**: Glass morphism + blur en muchos elementos puede bajar FPS en mobile — usar `will-change` selectivo, `content-visibility: auto`
- [ ] **Legal/Compliance**: Disclaimer prominente "Tienda ficticia, productos reales solo referencia", no carrito real, no pagos
- [ ] **Vercel/ GitHub Auth**: Necesita tokens configurados en entorno

## Próximos Hitos (Roadmap)
1. **Sprint 1** (Día 1-2): Setup Astro + Design Tokens + Liquid Glass Base Components + GitHub repo + Vercel deploy
2. **Sprint 2** (Día 2-3): Hero + Product Grid + Category Filter + Scroll Animations + Quick View Modal
3. **Sprint 3** (Día 3-4): Product Detail Page + View Transitions + Cart (localStorage) + Polish + A11y audit
4. **Sprint 4** (Día 4): Performance audit (Lighthouse > 95), Cross-browser testing, Deploy production

## Productos Reales a Incluir (Referencia Educativa)
| Categoría | Producto | Descripción Breve |
|-----------|----------|-------------------|
| Hardware | Flipper Zero | Multi-tool portátil para RF, NFC, IR, GPIO |
| Hardware | Hak5 WiFi Pineapple | Auditoría WiFi, rogue AP, MITM |
| Hardware | HackRF One | SDR 1MHz-6GHz, TX/RX |
| Hardware | Proxmark3 RDV4 | RFID/NFC research, cloning, analysis |
| Hardware | USB Rubber Ducky | Keystroke injection, HID attacks |
| Hardware | LAN Turtle | Covert network implant, MITM |
| Software | Burp Suite Pro | Web app security testing |
| Software | Metasploit Pro | Penetration testing framework |

---

## Session Log
*Sesiones completadas se registran aquí*
