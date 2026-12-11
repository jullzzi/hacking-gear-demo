#!/usr/bin/env node
/* ==========================================================================
   SCREENSHOT AUTOMÁTICO — Playwright (Linux/macOS/Windows + CI)
   Uso: node scripts/screenshot.mjs [url] [--full] [--mobile] [--output=path]
   Requiere: npm install -D playwright && npx playwright install chromium
   NOTA: No funciona en Termux/Android — usar en CI o máquina de desarrollo
   ========================================================================== */

import { writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = resolve(fileURLToPath(import.meta.url), '..');

const args = process.argv.slice(2);
const URL = args.find(a => !a.startsWith('--')) || 'https://julz-hacking-store.vercel.app';
const FULL_PAGE = args.includes('--full');
const MOBILE = args.includes('--mobile');
const OUTPUT = args.find(a => a.startsWith('--output='))?.split('=')[1] || `screenshot-${Date.now()}.png`;

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
};

async function takeScreenshot() {
  // Check if Playwright is available
  let chromium;
  try {
    const playwright = await import('playwright');
    chromium = playwright.chromium;
  } catch (e) {
    console.error('❌ Playwright no instalado. Ejecuta: npm install -D playwright && npx playwright install chromium');
    process.exit(1);
  }

  // Check if running on unsupported platform (Android/Termux)
  if (process.platform === 'android') {
    console.error('❌ Playwright no soporta Android/Termux nativamente.');
    console.log('💡 Usa este script en:');
    console.log('   - GitHub Actions (CI) → ya configurado en .github/workflows/');
    console.log('   - Máquina de desarrollo (Linux/macOS/Windows)');
    console.log('   - Vercel Sandbox via MCP');
    process.exit(1);
  }

  console.log(`🚀 Lanzando Chromium (${MOBILE ? 'mobile' : 'desktop'})...`);
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    ...VIEWPORTS[MOBILE ? 'mobile' : 'desktop'],
    colorScheme: 'dark',
    reducedMotion: 'reduce'
  });
  
  const page = await context.newPage();
  
  try {
    console.log(`📸 Navegando a ${URL}...`);
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
    
    // Esperar a que las animaciones de entrada terminen
    await page.waitForTimeout(2000);
    
    // Scroll para activar scroll-driven animations
    if (FULL_PAGE) {
      await page.evaluate(async () => {
        await new Promise(resolve => {
          let totalHeight = 0;
          const distance = 100;
          const timer = setInterval(() => {
            window.scrollBy(0, distance);
            totalHeight += distance;
            if (totalHeight >= document.body.scrollHeight) {
              clearInterval(timer);
              window.scrollTo(0, 0);
              resolve();
            }
          }, 50);
        });
      });
      await page.waitForTimeout(1000);
    }
    
    console.log(`💾 Capturando screenshot...`);
    const screenshot = await page.screenshot({
      path: resolve(OUTPUT),
      fullPage: FULL_PAGE,
      type: 'png',
      animations: 'disabled'
    });
    
    const stats = screenshot.length;
    console.log(`✅ Guardado: ${OUTPUT} (${(stats / 1024).toFixed(1)} KB)`);
    
    return OUTPUT;
  } finally {
    await browser.close();
  }
}

takeScreenshot().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});