# 🛠️ Tooling & Quality Assurance — Hacking Gear

## 1. 🔍 Autocrítica Obligatoria (Skill)

### Instalación
```bash
# Ya instalada en ~/.config/opencode/skills/autocritica/
# Cargar en sesión:
opencode skill load autocritica
```

### Uso
```bash
# Antes de cerrar cualquier tarea/PR, ejecuta mentalmente:
# 1. npm run build && npx tsc --noEmit
# 2. Checklist manual (5 min)
# 3. Rellena plantilla en MEMORY.md → Session Log
```

### Plantilla rápida (copia/pega en MEMORY.md)
```markdown
## 🧪 AUTO-CRITIQUE — [FECHA] — [TASK]
### ✅ Crítico: Build/TS/Funcionalidad/Console/A11y/Reduced-motion/Dark-mode
### 📊 Lighthouse: Perf XX | A11y XX | BP XX | SEO XX
### ⚠️ Issues: [lista]
### ✅ VEREDICTO: APROBADO/RECHAZADO
```

---

## 2. 📸 Screenshots Automatizados

### Opción A: Playwright (Local/CI) — Recomendada
```bash
# Instalar
npm install -D playwright
npx playwright install chromium

# Usar
node scripts/screenshot.mjs https://julz-hacking-store.vercel.app --full --mobile --output=mobile-full.png
node scripts/screenshot.mjs https://julz-hacking-store.vercel.app --full --output=desktop-full.png
```

**Parámetros:**
| Flag | Descripción |
|------|-------------|
| `--full` | Scroll completo + fullPage screenshot |
| `--mobile` | Viewport 390x844 (iPhone 12/13/14) |
| `--output=path` | Archivo de salida |

### Opción B: Vercel Toolbar (Visual, en producción)
1. Ve a tu deployment en Vercel Dashboard
2. Click **Toolbar** (icono de burbuja lateral)
3. Click en cualquier elemento → deja comentario anclado
4. Comparte URL del thread con equipo

### Opción C: Sandbox Vercel (Serverless)
```bash
# Requiere Vercel CLI autenticado
vercel sandbox create
# Luego usa la API MCP: tools.vercel.sandbox_desktop_screenshot
```

---

## 3. 🏎️ Lighthouse CI (GitHub Actions)

### Ya configurado en `.github/workflows/lighthouse-ci.yml`

**Ejecuta en cada push/PR:**
- 3 runs promedio (desktop)
- URLs: home + 3 productos
- Budgets: JS < 100KB gzipped, CSS < 50KB, Images < 200KB
- Assertions: Perf ≥ 90, A11y ≥ 95, BP ≥ 90, SEO ≥ 90

### Ver resultados:
- **GitHub Actions** → workflow run → Artifacts → `lighthouse-report`
- **PR Comments** → Bot poste resumen automático
- **Lighthouse UI** → Descarga JSON → `npx lighthouse-ci view`

### Configuración clave:
```json
// lighthouserc.json
{
  "ci": {
    "collect": { "numberOfRuns": 3, "url": [...] },
    "assert": { "categories:performance": ["error", { "minScore": 0.9 }] }
  }
}
```

---

## 4. 💬 Vercel Toolbar (Feedback Visual)

### Activar:
1. **Dashboard Vercel** → tu proyecto → **Deployments**
2. Click deployment → **Open in Toolbar** (o agrega `?toolbar=1` a la URL)
3. Sidebar derecha → **Comments** → Click cualquier elemento

### Features:
- 📍 Comentarios anclados a coordenadas exactas
- 🧵 Threads con respuestas, resolver/cerrar
- 👥 Menciones @usuario, notificaciones email
- 🔗 Comparte URL directa al thread
- 📱 Funciona en mobile/desktop/responsive

### Integración con GitHub:
- Toolbar detecta PR → muestra badge "Preview Deployment"
- Comentarios en Toolbar ↔ GitHub PR comments (bidireccional si configuras)

---

## 📋 Comandos Rápidos (package.json scripts)

```json
{
  "scripts": {
    "qa:build": "npm run build && npx tsc --noEmit",
    "qa:lighthouse": "npx lighthouse-ci autorun",
    "qa:screenshot": "node scripts/screenshot.mjs",
    "qa:screenshot:mobile": "node scripts/screenshot.mjs --mobile --full",
    "qa:screenshot:all": "npm run qa:screenshot && npm run qa:screenshot:mobile"
  }
}
```

---

## 🔄 Flujo de Trabajo Recomendado

```mermaid
graph LR
    A[Code] --> B[qa:build]
    B --> C[PR Open]
    C --> D[Lighthouse CI Auto]
    D --> E{Pass?}
    E -->|No| F[Fix + Push]
    E -->|Sí| G[Screenshot Auto]
    G --> H[Toolbar Review]
    H --> I[Merge → Deploy]
    I --> J[Production Lighthouse]
```

---

## 📁 Archivos Creados

| Archivo | Propósito |
|---------|-----------|
| `.config/opencode/skills/autocritica/` | Skill autocrítica obligatoria |
| `scripts/screenshot.mjs` | Playwright screenshots (desktop/mobile/full) |
| `.github/workflows/lighthouse-ci.yml` | CI/CD Lighthouse en cada PR |
| `lighthouserc.json` | Config Lighthouse CI |
| `lighthouse-budget.json` | Performance budgets |
| `TOOLING.md` | Este archivo |

---

## 🚀 Próximos Pasos

1. **Instala Playwright**: `npm install -D playwright && npx playwright install chromium`
2. **Testea screenshot**: `npm run qa:screenshot:all`
3. **Push a GitHub** → Lighthouse CI corre automático
4. **Abre Vercel Toolbar** en deployment de producción
5. **Añade autocrítica** a tu workflow diario