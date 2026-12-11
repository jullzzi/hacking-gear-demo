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

---

### SESSION SUMMARY — 2026-12-10 — Initial Build & Deploy Prep

## Objetivo de la Sesión
Crear una landing page ficticia de productos de hacking/cybersecurity con estética iOS 26 Liquid Glass, animaciones suaves 60fps, y prepararla para despliegue en Vercel via GitHub.

## Lo Completado
- [x] **Setup Astro 5 + React 18 + TypeScript strict** — Configuración completa con CSS Modules
- [x] **Design System iOS 26 Liquid Glass** — Tokens CSS (colores, spacing, tipografía, glass/blur, shadows, easing)
- [x] **Componentes React interactivos**:
  - `Hero` — Scroll-driven parallax, floating glass elements, stagger entrance
  - `ProductCard` — 3D tilt via WAAPI, glass overlay, quick view button
  - `ProductGrid` — Responsive grid (1/2/3/4 cols), stagger animations, scroll-driven entrance
  - `CategoryFilter` — Pill filters con sliding indicator animado
  - `QuickViewModal` — WAAPI scale/fade, focus trap, keyboard nav, ESC to close
  - `Nav` — Glass morphism, theme toggle, mobile menu, scroll progress indicator
- [x] **Páginas Astro**:
  - `index.astro` — Hero, filtros, grid de productos, sección "Acerca de"
  - `product/[slug].astro` — 8 páginas de detalle con specs, schema.org, related products
- [x] **Datos de 8 productos reales** — Flipper Zero, WiFi Pineapple, HackRF One, Proxmark3 RDV4, USB Rubber Ducky, LAN Turtle, Burp Suite Pro, Metasploit Pro
- [x] **Accesibilidad completa** — WCAG 2.2 AA, focus-visible, ARIA, reduced-motion, dark mode nativo, semántica HTML5
- [x] **Performance** — Static output, CSS Modules, zero-JS default, View Transitions API
- [x] **Build exitoso** — 9 páginas estáticas generadas (1 home + 8 productos)
- [x] **Git repo inicializado** — Commit convencional, listo para push

## Decisiones Tomadas
| Decisión | Contexto | Impacto |
|----------|----------|---------|
| Shared data file (`src/data/products.ts`) | DRY principle, type safety | Single source of truth, easy maintenance |
| WAAPI for 3D tilt | 60fps, no layout thrash | Smooth hover effect, GPU accelerated |
| Scroll-driven animations (CSS) | Progressive enhancement | Native performance, no JS main thread |
| View Transitions API | SPA-like navigation | Smooth page transitions, accessible |
| Schema.org markup | SEO, rich snippets | Better search visibility |

## Problemas / Blockers
- **GitHub Push**: Autenticación no configurada en entorno Termux — requiere credenciales manuales
- **Vercel Deploy**: Necesita conexión a repo GitHub y configuración de proyecto

## Próximos Pasos Inmediatos
1. **Push a GitHub**: Ejecutar comandos de autenticación y push (ver instrucciones abajo)
2. **Conectar Vercel**: Importar repo en Vercel, configurar build command `npm run build`, output `dist`
3. **Verificar deploy**: Confirmar que todas las rutas funcionan, animaciones suaves en producción
4. **Lighthouse audit**: Verificar Performance > 95, Accessibility > 95, Best Practices > 95

## Contexto para Próxima Sesión (Copy-Paste al inicio)
> "Estamos en hacking-products-page, proyecto Astro 5 + React iOS 26 Liquid Glass demo store. Build completado exitosamente (9 páginas estáticas). Git repo listo en local, pendiente push a github.com/jullzzi/hacking-gear-demo y deploy en Vercel. Productos: 8 herramientas reales de cybersecurity. Ver MEMORY.md para decisiones técnicas."

---

## Instrucciones para Push y Deploy

### 1. Push a GitHub (ejecutar en terminal local)
```bash
cd /data/data/com.termux/files/home/hacking-products-page

# Opción A: Si tienes GitHub CLI (gh) instalado y autenticado
gh auth login
git push -u origin master

# Opción B: SSH (requiere clave SSH configurada en GitHub)
git remote set-url origin git@github.com:jullzzi/hacking-gear-demo.git
git push -u origin master

# Opción C: HTTPS con token (crear token en GitHub Settings > Developer settings > Personal access tokens)
git remote set-url origin https://TU_TOKEN@github.com/jullzzi/hacking-gear-demo.git
git push -u origin master
```

### 2. Deploy en Vercel
1. Ir a https://vercel.com/new
2. Importar repositorio `jullzzi/hacking-gear-demo`
3. Configuración:
   - **Framework Preset**: Astro
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Deploy — Vercel detectará automáticamente la configuración
5. (Opcional) Configurar dominio personalizado

### 3. Verificar en Producción
- [ ] Home page carga con animaciones Hero
- [ ] Navegación View Transitions funciona
- [ ] Product cards: hover 3D tilt, quick view
- [ ] Category filter: sliding indicator
- [ ] Product detail pages: specs, schema.org, related
- [ ] Theme toggle persiste en localStorage
- [ ] Scroll progress indicator
- [ ] Reduced motion respetado
- [ ] Dark/Light mode correcto
- [ ] Lighthouse > 95 en todas las categorías

---

## Tooling & Quality Assurance (Añadido 2026-12-10)

### 1. Autocrítica Obligatoria (Skill `autocritica`)
- **Ubicación**: `~/.config/opencode/skills/autocritica/`
- **Uso**: Cargar skill → seguir checklist antes de cerrar tareas
- **Plantilla**: Ver `autocritica.md` → sección "Plantilla de Reporte"

### 2. Screenshots Automatizados
- **Script**: `scripts/screenshot.mjs` (Playwright)
- **CI**: GitHub Actions corre en cada PR
- **Local**: `npm run qa:screenshot:all` (requiere Playwright instalado)
- **Nota**: No funciona en Termux/Android — usar CI o máquina de desarrollo

### 3. Lighthouse CI
- **Workflow**: `.github/workflows/lighthouse-ci.yml`
- **Config**: `lighthouserc.json` + `lighthouse-budget.json`
- **Targets**: Perf ≥ 90, A11y ≥ 95, BP ≥ 90, SEO ≥ 90
- **Budgets**: JS < 100KB gz, CSS < 50KB, Images < 200KB
- **PR Comments**: Bot poste resumen automático

### 4. Vercel Toolbar
- **Activación**: Dashboard Vercel → Deployment → Toolbar
- **Features**: Comentarios anclados, threads, mentions, compartir URL
- **Integración**: Bidireccional con GitHub PR comments

### Scripts QA (package.json)
```json
{
  "qa:build": "npm run build && npx tsc --noEmit",
  "qa:lighthouse": "npx lighthouse-ci autorun",
  "qa:screenshot": "node scripts/screenshot.mjs",
  "qa:screenshot:mobile": "node scripts/screenshot.mjs --mobile --full",
  "qa:screenshot:all": "npm run qa:screenshot && npm run qa:screenshot:mobile"
}
```

### Documentación
- `TOOLING.md` — Guía completa de uso
- `autocritica.md` — Framework de autocrítica
