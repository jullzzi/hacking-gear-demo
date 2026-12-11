/* ==========================================================================
   PRODUCT DATA — Real Tools, Fictional Store
   ========================================================================== */

import type { Product } from '../components/ProductCard.tsx';

export const allProducts: Product[] = [
  {
    slug: 'flipper-zero',
    name: 'Flipper Zero',
    category: 'Hardware',
    shortDescription: 'Multi-tool portátil para investigación de seguridad: RF, NFC, IR, GPIO, iButton, 1-Wire. El "delfín" del hacking hardware.',
    price: '169,00 €',
    originalPrice: '199,00 €',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop',
    imageAlt: 'Flipper Zero - Dispositivo multifunción naranja con pantalla y botones direccionales',
    badge: 'Bestseller',
    badgeColor: 'accent',
    rating: 4.9,
    reviewCount: 2847,
    features: ['Sub-GHz RF (300-928 MHz)', 'NFC/RFID 13.56 MHz', 'Infrarrojo TX/RX', 'GPIO 18 pines', 'BadUSB/HID', '1-Wire / iButton'],
    specs: {
      'Frecuencia RF': '300-928 MHz (Sub-GHz)',
      'NFC/RFID': '13.56 MHz (ISO 14443, 15693)',
      'Infrarrojo': 'TX 38 kHz / RX 38-56 kHz',
      'GPIO': '18 pines (3.3V)',
      'USB': 'USB 2.0 Device (Type-C)',
      'Pantalla': '1.4" LCD 128×64',
      'Batería': '2000 mAh LiPo',
      'Dimensiones': '100×40×15 mm',
      'Peso': '53 g',
      'Temperatura': '-20°C a +70°C',
    },
    description: `
      <p><strong>Flipper Zero</strong> es una herramienta multifunción de código abierto para investigación de seguridad y ingeniería inversa. Diseñado para ser portátil, versátil y extensible, combina múltiples capacidades de radiofrecuencia, infrarrojo, NFC/RFID y GPIO en un solo dispositivo del tamaño de un llavero.</p>

      <h3>Capacidades Principales</h3>
      <ul>
        <li><strong>Sub-GHz Radio:</strong> Transmisión y recepción en 300-928 MHz para protocolos como keyless entry, sensores meteorológicos, mandos de garaje, etc.</li>
        <li><strong>NFC/RFID:</strong> Lectura, escritura, emulación y clonación de tarjetas de 13.56 MHz (ISO 14443A/B, 15693, etc.).</li>
        <li><strong>Infrarrojo:</strong> Base de datos de códigos IR integrada, aprendizaje de mandos a distancia, transmisión personalizada.</li>
        <li><strong>BadUSB/HID:</strong> Emulación de teclado para inyección de keystrokes (DuckyScript compatible).</li>
        <li><strong>GPIO:</strong> 18 pines para conexión de sensores, módulos, debugging, SPI/I2C/UART.</li>
        <li><strong>1-Wire / iButton:</strong> Lectura de claves Dallas/Maxim iButton.</li>
      </ul>

      <h3>Ecosistema y Comunidad</h3>
      <p>Flipper Zero cuenta con una comunidad activa que desarrolla firmware personalizado (RogueMaster, Unleashed), aplicaciones, plugins y módulos de hardware (WiFi Devboard, GPIO Expander, etc.). El firmware oficial recibe actualizaciones regulares con nuevas características y soporte de protocolos.</p>

      <h3>Casos de Uso Legítimos</h3>
      <ul>
        <li>Auditoría de seguridad física (control de acceso, alarmas)</li>
        <li>Ingeniería inversa de protocolos propietarios</li>
        <li>Desarrollo y testing de dispositivos IoT</li>
        <li>Educación en radiofrecuencia y seguridad hardware</li>
        <li>Automatización de tareas repetitivas (BadUSB)</li>
      </ul>
    `,
  },
  {
    slug: 'wifi-pineapple',
    name: 'WiFi Pineapple Mark VII',
    category: 'Hardware',
    shortDescription: 'Plataforma de auditoría WiFi empresarial: rogue AP, MITM, captura de handshakes, portal cautivo, reporting automatizado.',
    price: '249,00 €',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=600&fit=crop',
    imageAlt: 'WiFi Pineapple Mark VII - Dispositivo negro con antenas y pantalla táctil',
    badge: 'Pro',
    badgeColor: 'warning',
    rating: 4.7,
    reviewCount: 1203,
    features: ['Dual-band 2.4/5 GHz', '4×4 MIMO', 'Pantalla táctil 2.4"', 'Almacenamiento 16 GB', 'OpenWrt based', 'API REST'],
    specs: {
      'Radio': 'Dual-band 2.4/5 GHz concurrent',
      'MIMO': '4×4 (4T4R)',
      'Throughput': 'Hasta 1.7 Gbps',
      'CPU': 'Quad-core ARM Cortex-A7',
      'RAM': '1 GB DDR3',
      'Storage': '16 GB eMMC + microSD',
      'Display': '2.4" Táctil 320×240',
      'Interfaces': '2× Ethernet 1Gbps, USB 3.0, USB-C',
      'Power': 'PoE+ (802.3at) / USB-C PD',
      'OS': 'PineAP (OpenWrt based)',
    },
    description: `
      <p>El <strong>WiFi Pineapple Mark VII</strong> es la plataforma de auditoría inalámbrica más avanzada de Hak5. Diseñado para profesionales de seguridad, permite desplegar puntos de acceso fraudulentos (rogue AP), realizar ataques Man-in-the-Middle, capturar handshakes WPA/WPA2, y generar reportes automatizados.</p>

      <h3>Módulos Principales</h3>
      <ul>
        <li><strong>PineAP:</strong> Suite de ataques WiFi (deauth, beacon flood, karma, etc.)</li>
        <li><strong>Recon:</strong> Escaneo y mapeo de redes inalámbricas</li>
        <li><strong>Reporting:</strong> Generación automática de reportes PDF/HTML</li>
        <li><strong>Captive Portal:</strong> Portal cautivo personalizable para phishing WiFi</li>
        <li><strong>API REST:</strong> Integración con herramientas automatizadas</li>
      </ul>

      <h3>Hardware Avanzado</h3>
      <p>El Mark VII incluye radio 4×4 MIMO dual-band concurrente, pantalla táctil para operación standalone, almacenamiento eMMC de 16 GB, y alimentación PoE+ para despliegues permanentes. Todo gestionado via interfaz web responsive o API.</p>
    `,
  },
  {
    slug: 'hackrf-one',
    name: 'HackRF One',
    category: 'Hardware',
    shortDescription: 'SDR de banda ancha 1 MHz - 6 GHz, half/full duplex, 20 MSPS, 8-bit. La navaja suiza del radio definido por software.',
    price: '299,00 €',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=600&fit=crop',
    imageAlt: 'HackRF One - Placa SDR verde con conectores SMA y puerto USB',
    badgeColor: 'info',
    rating: 4.8,
    reviewCount: 892,
    features: ['1 MHz - 6 GHz', '20 MSPS / 8-bit', 'Half/Full duplex', 'USB 2.0 High Speed', 'Open source firmware', 'PortaPack compatible'],
    specs: {
      'Rango de frecuencia': '1 MHz - 6 GHz',
      'Sample rate': '20 MSPS (máx)',
      'Resolución ADC/DAC': '8-bit',
      'Duplex': 'Half / Full duplex',
      'Interfaz': 'USB 2.0 High Speed (480 Mbps)',
      'Conectores RF': '2× SMA hembra (TX/RX)',
      'Clock': 'Referencia externa 10 MHz (opcional)',
      'Alimentación': 'USB (5V, ~500mA)',
      'Dimensiones': '115×60×12 mm',
      'Peso': '45 g',
    },
    description: `
      <p>El <strong>HackRF One</strong> es un transceiver SDR (Software Defined Radio) de banda ancha, abierto y asequible. Cubre desde 1 MHz hasta 6 GHz, permitiendo analizar y transmitir prácticamente cualquier señal de radio: FM, GSM, LTE, WiFi, Bluetooth, GPS, satélites, radioafición, y más.</p>

      <h3>Software Compatible</h3>
      <ul>
        <li><strong>GNU Radio:</strong> Procesamiento de señales visual</li>
        <li><strong>SDR# (SDRSharp):</strong> Windows, fácil de usar</li>
        <li><strong>Gqrx / CubicSDR:</strong> Multiplataforma</li>
        <li><strong>Universal Radio Hacker:</strong> Análisis de protocolos</li>
        <li><strong>PortaPack H2:</strong> Operación standalone (sin PC)</li>
      </ul>

      <h3>Aplicaciones</h3>
      <ul>
        <li>Análisis de protocolos inalámbricos propietarios</li>
        <li>Investigación de seguridad IoT/OT</li>
        <li>Radioastronomía amateur (Hydrogen line, satélites)</li>
        <li>Testing de sistemas de control remoto</li>
        <li>Educación en DSP y comunicaciones</li>
      </ul>
    `,
  },
  {
    slug: 'proxmark3-rdv4',
    name: 'Proxmark3 RDV4',
    category: 'Hardware',
    shortDescription: 'Herramienta definitiva de investigación RFID/NFC: lectura, escritura, clonación, sniffing, ataques de canal lateral.',
    price: '389,00 €',
    image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=800&h=600&fit=crop',
    imageAlt: 'Proxmark3 RDV4 - Dispositivo RFID/NFC con antenas intercambiables',
    badge: 'Avanzado',
    badgeColor: 'success',
    rating: 4.9,
    reviewCount: 567,
    features: ['LF/HF dual antenna', 'Bluetooth 5.0', 'Batería integrada', 'Tarjeta inteligente', 'FPGA Artix-7', 'Standalone mode'],
    specs: {
      'LF Antenna': '125/134 kHz (baja frecuencia)',
      'HF Antenna': '13.56 MHz (alta frecuencia)',
      'FPGA': 'Xilinx Artix-7 35T',
      'MCU': 'STM32F4 (ARM Cortex-M4)',
      'Bluetooth': '5.0 BLE + Classic',
      'Batería': 'LiPo 1000 mAh (integrada)',
      'Smartcard': 'ISO 7816 (slot SAM)',
      'Storage': 'microSD (firmware/logs)',
      'Interfaces': 'USB-C, JTAG, GPIO',
      'Dimensiones': '120×80×15 mm',
    },
    description: `
      <p>El <strong>Proxmark3 RDV4 (Research Development Version 4)</strong> es la herramienta de referencia mundial para investigación RFID y NFC. Soporta prácticamente todos los estándares de baja frecuencia (125/134 kHz) y alta frecuencia (13.56 MHz), incluyendo protocolos propietarios.</p>

      <h3>Protocolos Soportados</h3>
      <ul>
        <li><strong>LF:</strong> EM410x, HID Prox, Indala, AWID, IO Prox, T55x7, Hitag 1/2/S</li>
        <li><strong>HF (ISO 14443A):</strong> MIFARE Classic/Ultralight/DESFire/Plus, NTAG, SmartMX</li>
        <li><strong>HF (ISO 14443B):</strong> Calypso, ST SR, AT88RF020</li>
        <li><strong>HF (ISO 15693):</strong> ICODE SLI, Tag-it, my-d, SRF55Vxx</li>
        <li><strong>Otros:</strong> FeliCa, NFC Forum Tags, Peer-to-Peer, Card Emulation</li>
      </ul>

      <h3>Características Avanzadas</h3>
      <ul>
        <li><strong>Modo Standalone:</strong> Operación sin PC via Bluetooth + batería</li>
        <li><strong>Sniffing:</strong> Captura de comunicaciones Reader↔Tag</li>
        <li><strong>Ataques de canal lateral:</strong> Timing, power analysis</li>
        <li><strong>Clonación completa:</strong> Incluyendo claves y sectores</li>
        <li><strong>Firmware open source:</strong> RRG/Iceman, actualizaciones frecuentes</li>
      </ul>
    `,
  },
  {
    slug: 'usb-rubber-ducky',
    name: 'USB Rubber Ducky',
    category: 'Hardware',
    shortDescription: 'Keystroke injection tool disfrazado de USB HID. Ejecuta payloads DuckyScript a 1000+ palabras/minuto.',
    price: '59,00 €',
    originalPrice: '69,00 €',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=600&fit=crop',
    imageAlt: 'USB Rubber Ducky - Dispositivo USB negro con forma de pato de goma',
    badge: 'Clásico',
    badgeColor: 'accent',
    rating: 4.6,
    reviewCount: 2134,
    features: ['HID Keyboard emulation', 'DuckyScript 3.0', 'MicroSD storage', '60 MHz ARM', 'Payload encoding', 'Cross-platform'],
    specs: {
      'Interfaz': 'USB 2.0 HID Keyboard',
      'MCU': '60 MHz ARM Cortex-M0+',
      'Almacenamiento': 'MicroSD (hasta 32 GB)',
      'Scripting': 'DuckyScript 3.0',
      'Velocidad': '1000+ WPM (keystrokes/min)',
      'Codificación': 'Payload encoding/obfuscation',
      'Compatibilidad': 'Windows, macOS, Linux, Android, iOS',
      'Alimentación': 'USB (5V, <50mA)',
      'Dimensiones': '45×18×8 mm',
    },
    description: `
      <p>El <strong>USB Rubber Ducky</strong> es la herramienta de inyección de keystrokes original y más conocida. Se presenta como un teclado USB HID estándar, lo que le permite ejecutar scripts preprogramados (DuckyScript) en cualquier dispositivo que acepte teclados USB, sin drivers ni software adicional.</p>

      <h3>DuckyScript 3.0</h3>
      <p>El lenguaje de scripting incluye variables, funciones, condicionales, bucles, y codificación de payloads para evasión. Ejemplo simple:</p>
      <pre><code>GUI r
DELAY 500
STRING notepad.exe
ENTER
DELAY 1000
STRING "Hacking Gear Demo"
ENTER</code></pre>

      <h3>Casos de Uso</h3>
      <ul>
        <li>Testing de seguridad física (puertos USB expuestos)</li>
        <li>Automatización de tareas repetitivas en testing</li>
        <li>Demostración de riesgos de puertos USB sin supervisión</li>
        <li>Educación en ingeniería social y seguridad física</li>
      </ul>

      <p><strong>Nota:</strong> Requiere acceso físico al puerto USB del objetivo. No funciona remotamente.</p>
    `,
  },
  {
    slug: 'lan-turtle',
    name: 'LAN Turtle',
    category: 'Hardware',
    shortDescription: 'Implante de red encubierto: shell remoto, MITM, DNS spoofing, OpenVPN, recolección de credenciales, todo en un adaptador USB-Ethernet.',
    price: '149,00 €',
    image: 'https://images.unsplash.com/photo-1581091215373-9c8a9d6c8c8b?w=800&h=600&fit=crop',
    imageAlt: 'LAN Turtle - Adaptador USB-Ethernet negro compacto',
    badgeColor: 'warning',
    rating: 4.5,
    reviewCount: 445,
    features: ['USB Ethernet + Shell', 'OpenVPN client', 'MITM modules', 'DNS spoofing', 'Credential harvesting', 'Stealth design'],
    specs: {
      'Interfaces': 'USB 2.0 + Ethernet 10/100 Mbps',
      'CPU': 'Atheros AR9331 (400 MHz MIPS)',
      'RAM': '64 MB DDR2',
      'Flash': '16 MB SPI',
      'OS': 'OpenWrt (TurtleOS)',
      'Shell remoto': 'SSH / Serial / Web',
      'VPN': 'OpenVPN, WireGuard',
      'Módulos': 'MITM, DNS spoof, cred harvester, keylogger',
      'Alimentación': 'USB (5V, ~300mA)',
      'Dimensiones': '65×25×15 mm',
    },
    description: `
      <p>El <strong>LAN Turtle</strong> es un implante de red encubierto disfrazado de adaptador USB-Ethernet común. Una vez conectado, proporciona acceso remoto persistente a la red objetivo via shell SSH, VPN, o interfaz web, pasando desapercibido como hardware legítimo.</p>

      <h3>Módulos Incluidos</h3>
      <ul>
        <li><strong>Shell:</strong> Acceso SSH remoto persistente (auto-reverse shell)</li>
        <li><strong>OpenVPN:</strong> Cliente VPN para túnel cifrado a C2</li>
        <li><strong>MITM:</strong> Intercepción de tráfico (ettercap, bettercap)</li>
        <li><strong>DNS Spoofing:</strong> Redirección de dominios</li>
        <li><strong>Credential Harvester:</strong> Captura de credenciales HTTP/HTTPS</li>
        <li><strong>Keylogger:</strong> Registro de teclas (requiere módulo USB HID)</li>
        <li><strong>AutoSSH:</strong> Reconexión automática tras reinicios</li>
      </ul>

      <h3>Operación</h3>
      <p>Se configura vía interfaz web local o serial, luego se despliega físicamente. El dispositivo "llama a casa" (reverse shell) a un servidor C2 controlado por el operador. Todo el tráfico del túnel está cifrado.</p>
    `,
  },
  {
    slug: 'burp-suite-pro',
    name: 'Burp Suite Professional',
    category: 'Software',
    shortDescription: 'La herramienta estándar de la industria para testing de aplicaciones web: scanner, intruder, repeater, sequencer, extender.',
    price: '449,00 €/año',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
    imageAlt: 'Burp Suite Pro - Interfaz de testing de aplicaciones web',
    badge: 'Estándar',
    badgeColor: 'info',
    rating: 4.9,
    reviewCount: 3421,
    features: ['Web vulnerability scanner', 'Intruder/Repeater', 'Sequencer/Decoder', 'Extender API', 'CI/CD integration', 'Collaborator'],
    specs: {
      'Scanner': 'Crawler + Auditor (OWASP Top 10+)',
      'Intruder': 'Ataques de fuerza bruta, fuzzing, enumeración',
      'Repeater': 'Manipulación manual de requests',
      'Sequencer': 'Análisis de aleatoriedad de tokens',
      'Decoder': 'Codificación/decodificación múltiple',
      'Comparer': 'Diff visual de requests/responses',
      'Extender': 'API Java/Python para plugins',
      'Collaborator': 'Detección OOB (DNS/HTTP/SMTP)',
      'CI/CD': 'API REST, Docker, GitHub Actions',
      'Licencia': 'Por usuario/año (renovable)',
    },
    description: `
      <p><strong>Burp Suite Professional</strong> es la herramienta de facto para testing de seguridad de aplicaciones web. Utilizada por pentesters, bug bounty hunters, y equipos de AppSec en todo el mundo. Combina escaneo automático con herramientas manuales potentes.</p>

      <h3>Flujo de Trabajo Típico</h3>
      <ol>
        <li><strong>Proxy:</strong> Intercepta y modifica tráfico HTTP/HTTPS</li>
        <li><strong>Target:</strong> Mapa del sitio y análisis de superficie de ataque</li>
        <li><strong>Scanner:</strong> Escaneo automático con configuración granular</li>
        <li><strong>Intruder/Repeater:</strong> Testing manual de hallazgos</li>
        <li><strong>Collaborator:</strong> Detección de SSRF, XXE, OOB</li>
        <li><strong>Reporting:</strong> Exportación HTML/PDF/JSON</li>
      </ol>

      <h3>Extensibilidad</h3>
      <p>Más de 1000 extensiones en BApp Store: escáneres especializados (GraphQL, JWT, OAuth), integraciones (Slack, Jira), utilidades (Auto-Repeater, Logger++), y más. API para desarrollo propio en Java o Python (Jython).</p>
    `,
  },
  {
    slug: 'metasploit-pro',
    name: 'Metasploit Pro',
    category: 'Software',
    shortDescription: 'Framework de pentesting automatizado: explotación, post-explotación, evasión, reporting de cumplimiento, campañas de phishing.',
    price: '15.000,00 €/año',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    imageAlt: 'Metasploit Pro - Dashboard de gestión de vulnerabilidades',
    badge: 'Enterprise',
    badgeColor: 'success',
    rating: 4.7,
    reviewCount: 876,
    features: ['Automated exploitation', 'Post-exploitation', 'Anti-virus evasion', 'Phishing campaigns', 'Compliance reporting', 'REST API'],
    specs: {
      'Exploits': '2000+ módulos (actualizados semanalmente)',
      'Payloads': 'Meterpreter, shell, VNC, DLL injection',
      'Post-exploitation': 'Persistence, pivoting, credential dump',
      'Evasión': 'AV/EDR evasion, obfuscation, encoding',
      'Phishing': 'Campañas web/email, tracking, landing pages',
      'Reporting': 'PCI-DSS, HIPAA, NIST, custom templates',
      'API': 'REST + RPC (msgrpc) para automatización',
      'Integración': 'Nessus, OpenVAS, Qualys, ServiceNow',
      'Despliegue': 'Linux, Docker, AWS/Azure marketplace',
      'Licencia': 'Por IP/año (equipos ilimitados)',
    },
    description: `
      <p><strong>Metasploit Pro</strong> es la versión comercial del framework de pentesting más famoso del mundo. Añade automatización, GUI web, reporting de cumplimiento, y características enterprise sobre la versión Community (gratuita).</p>

      <h3>Diferencias clave vs Community</h3>
      <ul>
        <li><strong>Automatización:</strong> Campañas de explotación programadas</li>
        <li><strong>GUI Web:</strong> Interfaz de gestión de proyectos y tareas</li>
        <li><strong>Reporting:</strong> Plantillas PCI-DSS, HIPAA, NIST 800-53</li>
        <li><strong>Phishing:</strong> Campañas web/email con tracking de clicks</li>
        <li><strong>Evasión Pro:</strong> Dynamic payload generation anti-AV/EDR</li>
        <li><strong>API:</strong> Integración completa con SIEM/SOAR</li>
        <li><strong>Soporte:</strong> Soporte comercial Rapid7</li>
      </ul>

      <h3>Casos de Uso Enterprise</h3>
      <ul>
        <li>Penetration testing continuo (Continuous Pentesting)</li>
        <li>Validación de controles de seguridad (Breach & Attack Simulation)</li>
        <li>Red Teaming automatizado</li>
        <li>Cumplimiento normativo (evidencia de testing)</li>
        <li>Gestión de programas de vulnerabilidades</li>
      </ul>
    `,
  },
];

export const categories = ['Todos', 'Hardware', 'Software'];

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find(p => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'Todos') return allProducts;
  return allProducts.filter(p => p.category === category);
}

export function getRelatedProducts(slug: string, category: string, limit = 3): Product[] {
  return allProducts
    .filter(p => p.slug !== slug && p.category === category)
    .slice(0, limit);
}