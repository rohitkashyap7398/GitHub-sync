export interface GithubSvgFile {
  filename: string;
  path: string;
  label: string;
  content: string;
}

export function generateHeroSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 460" width="100%" fill="none">
  <defs>
    <radialGradient id="spot" cx="50%" cy="48%" r="48%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.07"/>
      <stop offset="55%" stop-color="#a1a1aa" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#060607" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="visorRing" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="22%" stop-color="#eab308"/>
      <stop offset="45%" stop-color="#22c55e"/>
      <stop offset="68%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <linearGradient id="ceramic" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#d4d4d8"/>
      <stop offset="50%" stop-color="#71717a"/>
      <stop offset="100%" stop-color="#27272a"/>
    </linearGradient>
    <linearGradient id="prismaticLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="30%" stop-color="#eab308"/>
      <stop offset="65%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <style>
      .sans { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
      .mono { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; }
      @keyframes floatBot {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-7px); }
      }
      @keyframes armLeft {
        0%, 100% { transform: rotate(8deg); }
        50% { transform: rotate(18deg); }
      }
      @keyframes armWave {
        0%, 100% { transform: rotate(-18deg); }
        25% { transform: rotate(-135deg); }
        45% { transform: rotate(-155deg); }
        65% { transform: rotate(-125deg); }
        85% { transform: rotate(-145deg); }
      }
      @keyframes blink {
        0%, 44%, 48%, 100% { transform: scaleY(1); }
        46% { transform: scaleY(0.12); }
      }
      .bot-body { animation: floatBot 4s ease-in-out infinite; }
      .arm-l { transform-origin: 512px 232px; animation: armLeft 3.4s ease-in-out infinite; }
      .arm-r { transform-origin: 608px 232px; animation: armWave 5.2s ease-in-out infinite; }
      .eyes { transform-origin: 560px 168px; animation: blink 4.4s ease-in-out infinite; }
    </style>
  </defs>

  <!-- Background -->
  <rect width="1120" height="460" fill="#060607"/>
  <rect width="1120" height="460" fill="url(#spot)"/>

  <!-- Outer Architectural Frame -->
  <rect x="24" y="20" width="1072" height="420" fill="#08080a" fill-opacity="0.88" stroke="#ffffff" stroke-opacity="0.12"/>
  <line x1="430" y1="20" x2="430" y2="440" stroke="#ffffff" stroke-opacity="0.1"/>
  <line x1="710" y1="20" x2="710" y2="440" stroke="#ffffff" stroke-opacity="0.1"/>

  <!-- Corner + ticks -->
  <text x="19" y="25" fill="#71717a" font-size="13" class="mono">+</text>
  <text x="1091" y="25" fill="#71717a" font-size="13" class="mono">+</text>
  <text x="19" y="445" fill="#71717a" font-size="13" class="mono">+</text>
  <text x="1091" y="445" fill="#71717a" font-size="13" class="mono">+</text>

  <!-- Left Column: Bio & Name Lockup -->
  <text x="54" y="64" fill="#71717a" font-size="11" letter-spacing="1.5" class="mono">@rohitkashyap7398</text>
  <text x="54" y="96" fill="#d4d4d8" font-size="12" class="mono">B.TECH CSE GRADUATE BUILDING SCALABLE,</text>
  <text x="54" y="116" fill="#d4d4d8" font-size="12" class="mono">PRODUCTION-READY MERN APPS WITH POLISHED UX.</text>
  <text x="54" y="146" fill="#71717a" font-size="11" class="mono">Lucknow, IN · Sheryians Pvt. Ltd. (Remote)</text>

  <text x="54" y="236" fill="#a1a1aa" font-size="11" letter-spacing="2.4" class="mono">HELLO, WORLD. I AM</text>
  <text x="54" y="290" fill="#ffffff" font-size="44" font-weight="800" letter-spacing="-1" class="sans">Rohit Kashyap</text>

  <rect x="54" y="314" width="234" height="32" fill="#ffffff" fill-opacity="0.04" stroke="#ffffff" stroke-opacity="0.25"/>
  <text x="68" y="334" fill="#ffffff" font-size="11" font-weight="600" letter-spacing="1.2" class="mono">FULL STACK · UI/UX · GEN AI</text>
  <text x="302" y="334" fill="#a1a1aa" font-size="11" class="mono">Available</text>

  <rect x="54" y="372" width="174" height="36" rx="4" fill="#ffffff"/>
  <text x="141" y="394" text-anchor="middle" fill="#060607" font-size="11" font-weight="700" class="mono">56 REPOS · 43 TOOLS</text>

  <rect x="240" y="372" width="152" height="36" rx="4" fill="none" stroke="#ffffff" stroke-opacity="0.22"/>
  <text x="316" y="394" text-anchor="middle" fill="#e4e4e7" font-size="11" class="mono">SINCE JAN 2024</text>

  <!-- Center Column: Animated 3D-Style Prismatic Bot -->
  <text x="454" y="54" fill="#71717a" font-size="10" letter-spacing="2" class="mono">STUDIO VIEWPORT</text>
  <text x="686" y="54" text-anchor="end" fill="#a1a1aa" font-size="10" class="mono">NODE 01</text>

  <ellipse cx="560" cy="378" rx="76" ry="12" fill="#000000" fill-opacity="0.75"/>

  <g class="bot-body">
    <!-- Left Arm -->
    <g class="arm-l">
      <circle cx="512" cy="232" r="6" fill="#52525b" stroke="#ffffff" stroke-opacity="0.25"/>
      <rect x="504" y="236" width="15" height="34" rx="7.5" fill="url(#ceramic)" stroke="#ffffff" stroke-opacity="0.18"/>
      <rect x="505" y="271" width="13" height="22" rx="6" fill="#52525b" stroke="#ffffff" stroke-opacity="0.18"/>
      <rect x="506" y="292" width="4" height="10" rx="2" fill="#d4d4d8"/>
      <rect x="513" y="292" width="4" height="10" rx="2" fill="#d4d4d8"/>
    </g>

    <!-- Right Waving Arm -->
    <g class="arm-r">
      <circle cx="608" cy="232" r="6" fill="#52525b" stroke="#ffffff" stroke-opacity="0.25"/>
      <rect x="601" y="236" width="15" height="34" rx="7.5" fill="url(#ceramic)" stroke="#ffffff" stroke-opacity="0.18"/>
      <rect x="602" y="271" width="13" height="22" rx="6" fill="#52525b" stroke="#ffffff" stroke-opacity="0.18"/>
      <rect x="603" y="292" width="4" height="10" rx="2" fill="#d4d4d8"/>
      <rect x="610" y="292" width="4" height="10" rx="2" fill="#d4d4d8"/>
    </g>

    <!-- Legs -->
    <rect x="536" y="302" width="18" height="24" rx="4" fill="#3f3f46" stroke="#ffffff" stroke-opacity="0.16"/>
    <rect x="531" y="324" width="28" height="10" rx="3" fill="#27272a" stroke="#ffffff" stroke-opacity="0.2"/>
    <rect x="566" y="302" width="18" height="24" rx="4" fill="#3f3f46" stroke="#ffffff" stroke-opacity="0.16"/>
    <rect x="561" y="324" width="28" height="10" rx="3" fill="#27272a" stroke="#ffffff" stroke-opacity="0.2"/>

    <!-- Neck & Torso -->
    <rect x="546" y="218" width="28" height="10" fill="#18181b"/>
    <rect x="522" y="226" width="76" height="78" rx="14" fill="url(#ceramic)" stroke="#ffffff" stroke-opacity="0.25"/>
    <text x="534" y="244" fill="#18181b" font-size="9" font-weight="800" class="mono">RK·AI</text>
    <rect x="572" y="238" width="14" height="5" rx="2.5" fill="#18181b" fill-opacity="0.7"/>
    <rect x="534" y="258" width="52" height="4" rx="2" fill="url(#prismaticLine)"/>
    <rect x="532" y="274" width="56" height="20" rx="5" fill="#18181b"/>
    <text x="560" y="287" text-anchor="middle" fill="#e4e4e7" font-size="8.5" class="mono">GITHUB</text>

    <!-- Ear Cups & Antenna -->
    <rect x="542" y="108" width="36" height="8" rx="3" fill="#52525b" stroke="#ffffff" stroke-opacity="0.2"/>
    <rect x="492" y="140" width="12" height="54" rx="5" fill="#3f3f46" stroke="#ffffff" stroke-opacity="0.2"/>
    <rect x="616" y="140" width="12" height="54" rx="5" fill="#3f3f46" stroke="#ffffff" stroke-opacity="0.2"/>

    <!-- Head Outer Ceramic + Prismatic Visor -->
    <rect x="500" y="116" width="120" height="104" rx="24" fill="url(#ceramic)" stroke="#ffffff" stroke-opacity="0.25"/>
    <rect x="510" y="126" width="100" height="84" rx="18" fill="url(#visorRing)"/>
    <rect x="514" y="130" width="92" height="76" rx="14" fill="#070709"/>

    <!-- Blinking Eyes -->
    <g class="eyes">
      <rect x="536" y="158" width="14" height="20" rx="4" fill="#ffffff"/>
      <rect x="570" y="158" width="14" height="20" rx="4" fill="#ffffff"/>
    </g>
  </g>

  <text x="454" y="418" fill="#71717a" font-size="10" class="mono">MERN · GEN AI · 3D WEB</text>
  <text x="686" y="418" text-anchor="end" fill="#71717a" font-size="10" class="mono">PORTFOLIO 2026</text>

  <!-- Right Column: Disciplines -->
  <text x="740" y="64" fill="#71717a" font-size="10" letter-spacing="2" class="mono">CORE DISCIPLINES</text>
  <line x1="740" y1="80" x2="1066" y2="80" stroke="#ffffff" stroke-opacity="0.08"/>

  <text x="740" y="112" fill="#e4e4e7" font-size="12" class="mono">Full Stack (MERN)</text>
  <text x="1066" y="112" text-anchor="end" fill="#71717a" font-size="12" class="mono">01</text>

  <text x="740" y="146" fill="#e4e4e7" font-size="12" class="mono">UI/UX &amp; Prototyping</text>
  <text x="1066" y="146" text-anchor="end" fill="#71717a" font-size="12" class="mono">02</text>

  <text x="740" y="180" fill="#e4e4e7" font-size="12" class="mono">Generative AI</text>
  <text x="1066" y="180" text-anchor="end" fill="#71717a" font-size="12" class="mono">03</text>

  <text x="740" y="214" fill="#e4e4e7" font-size="12" class="mono">Real-Time &amp; Payments</text>
  <text x="1066" y="214" text-anchor="end" fill="#71717a" font-size="12" class="mono">04</text>

  <text x="740" y="248" fill="#e4e4e7" font-size="12" class="mono">Creative 3D Web</text>
  <text x="1066" y="248" text-anchor="end" fill="#71717a" font-size="12" class="mono">05</text>

  <line x1="740" y1="306" x2="1066" y2="306" stroke="#ffffff" stroke-opacity="0.08"/>
  <text x="740" y="340" fill="#a1a1aa" font-size="12" class="sans">Engineering partner for scalable web</text>
  <text x="740" y="358" fill="#a1a1aa" font-size="12" class="sans">apps, UI systems, and applied AI.</text>
  <text x="740" y="400" fill="#ffffff" font-size="12" class="mono">github.com/rohitkashyap7398 ↗</text>
</svg>`;
}

export function generateCapabilitiesSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 350" width="100%" fill="none">
  <defs>
    <linearGradient id="railBar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="35%" stop-color="#eab308"/>
      <stop offset="70%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <style>
      .sans { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
      .mono { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect width="1120" height="350" fill="#060607"/>
  <text x="24" y="34" fill="#71717a" font-size="11" letter-spacing="2" class="mono">ABOUT &amp; CAPABILITIES</text>
  <text x="24" y="68" fill="#ffffff" font-size="30" font-weight="800" class="sans">What I build</text>

  <!-- 5-Column Horizontal Architectural Rail -->
  <rect x="24" y="92" width="1072" height="106" fill="#08080a" stroke="#ffffff" stroke-opacity="0.12"/>
  <line x1="238" y1="92" x2="238" y2="198" stroke="#ffffff" stroke-opacity="0.1"/>
  <line x1="452" y1="92" x2="452" y2="198" stroke="#ffffff" stroke-opacity="0.1"/>
  <line x1="666" y1="92" x2="666" y2="198" stroke="#ffffff" stroke-opacity="0.1"/>
  <line x1="880" y1="92" x2="880" y2="198" stroke="#ffffff" stroke-opacity="0.1"/>

  <!-- Highlight Cell 02 -->
  <rect x="238" y="92" width="214" height="106" fill="#ffffff" fill-opacity="0.06"/>
  <rect x="238" y="92" width="214" height="2.5" fill="url(#railBar)"/>

  <text x="42" y="118" fill="#71717a" font-size="11" class="mono">01</text>
  <text x="42" y="154" fill="#e4e4e7" font-size="13" font-weight="700" class="sans">FULL STACK (MERN)</text>
  <text x="42" y="174" fill="#71717a" font-size="11" class="sans">React, Node, Express, MongoDB</text>

  <text x="256" y="118" fill="#ffffff" font-size="11" font-weight="700" class="mono">02 · ACTIVE</text>
  <text x="256" y="154" fill="#ffffff" font-size="13" font-weight="700" class="sans">UI/UX PROTOTYPING</text>
  <text x="256" y="174" fill="#a1a1aa" font-size="11" class="sans">Figma to React &amp; Tailwind</text>

  <text x="470" y="118" fill="#71717a" font-size="11" class="mono">03</text>
  <text x="470" y="154" fill="#e4e4e7" font-size="13" font-weight="700" class="sans">GENERATIVE AI</text>
  <text x="470" y="174" fill="#71717a" font-size="11" class="sans">Google AI Studio &amp; Gen AI API</text>

  <text x="684" y="118" fill="#71717a" font-size="11" class="mono">04</text>
  <text x="684" y="154" fill="#e4e4e7" font-size="13" font-weight="700" class="sans">REAL-TIME &amp; PAY</text>
  <text x="684" y="174" fill="#71717a" font-size="11" class="sans">Socket.IO, JWT, Razorpay</text>

  <text x="898" y="118" fill="#71717a" font-size="11" class="mono">05</text>
  <text x="898" y="154" fill="#e4e4e7" font-size="13" font-weight="700" class="sans">CREATIVE 3D WEB</text>
  <text x="898" y="174" fill="#71717a" font-size="11" class="sans">Three.js, GSAP, Framer Motion</text>

  <!-- Split Focus Spotlight -->
  <rect x="24" y="198" width="1072" height="128" fill="#0a0a0d" stroke="#ffffff" stroke-opacity="0.12"/>
  <line x1="560" y1="198" x2="560" y2="326" stroke="#ffffff" stroke-opacity="0.1"/>

  <text x="48" y="230" fill="#ffffff" font-size="11" font-weight="700" class="mono">FOCUS 02 / 05 · PRODUCT UI/UX</text>
  <text x="48" y="262" fill="#e4e4e7" font-size="14" class="sans">Figma prototypes turned into pixel-accurate React interfaces.</text>
  <text x="48" y="284" fill="#a1a1aa" font-size="13" class="sans">Mobile-first layouts, dashboards, and dark/light mode systems.</text>
  <text x="48" y="308" fill="#71717a" font-size="11" class="mono">Figma · Tailwind CSS · React.js · Material UI · CSS3</text>

  <text x="588" y="230" fill="#71717a" font-size="11" letter-spacing="1.5" class="mono">PRODUCTION DELIVERABLES</text>
  <text x="588" y="260" fill="#e4e4e7" font-size="13" class="sans">✓  High-fidelity interactive Figma prototypes &amp; design tokens</text>
  <text x="588" y="284" fill="#e4e4e7" font-size="13" class="sans">✓  Pixel-accurate Tailwind CSS &amp; responsive grid systems</text>
  <text x="588" y="308" fill="#e4e4e7" font-size="13" class="sans">✓  Accessible keyboard navigation &amp; crisp typographic hierarchy</text>
</svg>`;
}

export function generateStackSvg(): string {
  const tiles: { name: string; color: string; svg: string }[] = [
    {
      name: 'Python',
      color: '#3776AB',
      svg: `<path d="M55.6 21c-7.5 0-7 3.2-7 3.2v3.4h7.1v1H45.7S41 28 41 35.4c0 7.4 4.1 7.1 4.1 7.1h2.4v-3.4s-.1-4.1 4-4.1h7s3.9.1 3.9-3.8v-6.4S63 21 55.6 21zm-3.9 2.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z" fill="#3776AB"/><path d="M56.4 55c7.5 0 7-3.2 7-3.2v-3.4h-7.1v-1h10S71 48 71 40.6c0-7.4-4.1-7.1-4.1-7.1h-2.4v3.4s.1 4.1-4 4.1h-7s-3.9-.1-3.9 3.8v6.4S49 55 56.4 55zm3.9-2.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z" fill="#FFD43B"/>`,
    },
    {
      name: 'FastAPI',
      color: '#009688',
      svg: `<circle cx="56" cy="38" r="14" fill="#05998B"/><path d="M57 28l-7 11.5h5.2L54.2 48l7.8-12h-5.2L57 28z" fill="#FFFFFF"/>`,
    },
    {
      name: 'PostgreSQL',
      color: '#818CF8',
      svg: `<path d="M64 31c-2.2-3.3-6.5-3.4-8-2.4-1.5-1-5.8-.9-8 2.4-2.1 3.1-1.6 8.3.9 11.7 1.3 1.8 2.9 3.2 3.4 5.5.4 1.8 1.5 3.1 2.9 3.1 1.4 0 2-.9 2-2.4 0-1.9-.2-4.6.4-6.4.6-1.8 2.1-3.1 3.5-4.8 2.5-3 3.1-4.9 2.9-6.7z" stroke="#818CF8" stroke-width="2" fill="none"/><circle cx="52" cy="34.5" r="1.4" fill="#818CF8"/><circle cx="60" cy="34.5" r="1.4" fill="#818CF8"/>`,
    },
    {
      name: 'MySQL',
      color: '#00758F',
      svg: `<path d="M44 45c2.2-6 7.5-10.5 14-12.5 2-.6 4.2-.8 6-.3-1.4 1-2.5 2.4-3.1 4.1 2.2.8 4.4 2.5 5.6 5.2-2.2-.8-4.5-.8-6.4-.3-2.5.7-4.5 2.5-6.5 4.8" stroke="#00A6C4" stroke-width="2" stroke-linecap="round" fill="none"/><text x="56" y="48" text-anchor="middle" fill="#F29111" font-size="8.5" font-weight="700" class="mono">MySQL</text>`,
    },
    {
      name: 'Docker',
      color: '#2496ED',
      svg: `<rect x="46" y="34" width="4" height="4" rx="0.6" fill="#2496ED"/><rect x="51" y="34" width="4" height="4" rx="0.6" fill="#2496ED"/><rect x="56" y="34" width="4" height="4" rx="0.6" fill="#2496ED"/><rect x="51" y="29" width="4" height="4" rx="0.6" fill="#2496ED"/><rect x="56" y="29" width="4" height="4" rx="0.6" fill="#2496ED"/><path d="M42 40h22c2 0 4.5-1.5 5.5-3.5-1.2-.5-2.5-.5-3.5 0 .3-1.5-.3-2.8-1-3.5-1 1.2-1.2 2.5-1 3.5H42c0 6.5 4.5 11.5 12 11.5 7 0 12.5-4 14.5-10" fill="#2496ED"/>`,
    },
    {
      name: 'Git',
      color: '#F05032',
      svg: `<rect x="45" y="27" width="22" height="22" rx="3" transform="rotate(45 56 38)" fill="#F05032"/><circle cx="56" cy="31" r="2.2" fill="#FFFFFF"/><circle cx="56" cy="43" r="2.2" fill="#FFFFFF"/><circle cx="62" cy="37" r="2.2" fill="#FFFFFF"/><path d="M56 31v12M56 32l6 5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>`,
    },
    {
      name: 'GitHub',
      color: '#FFFFFF',
      svg: `<path fill-rule="evenodd" clip-rule="evenodd" d="M56 24c-7.7 0-14 6.3-14 14 0 6.2 4 11.4 9.6 13.3.7.1 1-.3 1-.7v-2.4c-3.9.8-4.7-1.9-4.7-1.9-.6-1.6-1.6-2-1.6-2-1.3-.9.1-.9.1-.9 1.4.1 2.1 1.4 2.1 1.4 1.2 2.1 3.3 1.5 4.1 1.2.1-.9.5-1.5.9-1.9-3.1-.4-6.4-1.6-6.4-6.9 0-1.5.5-2.8 1.4-3.7-.1-.4-.6-1.8.1-3.7 0 0 1.2-.4 3.9 1.4 1.1-.3 2.3-.5 3.5-.5 1.2 0 2.4.2 3.5.5 2.7-1.8 3.9-1.4 3.9-1.4.8 1.9.3 3.3.1 3.7.9 1 1.4 2.2 1.4 3.7 0 5.3-3.3 6.5-6.4 6.9.5.4.9 1.3.9 2.6v3.8c0 .4.3.8 1 .7 5.6-1.9 9.6-7.1 9.6-13.3 0-7.7-6.3-14-14-14z" fill="#FFFFFF"/>`,
    },
    {
      name: 'VS Code',
      color: '#007ACC',
      svg: `<path d="M62.5 24l4.5 2.2v23.6L62.5 52 46 39.8l-3.5 2.7-2.5-1.2 4.5-3.3-4.5-3.3 2.5-1.2 3.5 2.7L62.5 24zm-.5 6.8l-8.5 7.2 8.5 7.2V30.8z" fill="#2196F3"/>`,
    },
    {
      name: 'HTML5',
      color: '#E34F26',
      svg: `<path d="M44 25h24l-2.2 24.5L56 52l-9.8-2.5L44 25z" fill="#E34F26"/><path d="M56 27v23l7.9-2.1L65.7 27H56z" fill="#EF652A"/><path d="M49 32h14l-.4 4H52.5l.4 4h9.4l-1 9-5.3 1.5-5.3-1.5-.4-4h3.5l.2 1.8 2 .5 2-.5.3-3.8H49.8L49 32z" fill="#FFFFFF"/>`,
    },
    {
      name: 'CSS3',
      color: '#1572B6',
      svg: `<path d="M44 25h24l-2.2 24.5L56 52l-9.8-2.5L44 25z" fill="#1572B6"/><path d="M56 27v23l7.9-2.1L65.7 27H56z" fill="#33A9DC"/><path d="M49 32h14l-.5 4H52.5l.4 3.5h9.2l-.9 8.5-5.2 1.5-5.2-1.5-.3-3.5h3.5l.1 1.5 1.9.5 1.9-.5.3-3.5H50L49 32z" fill="#FFFFFF"/>`,
    },
    {
      name: 'C',
      color: '#5C8DBC',
      svg: `<path d="M56 24l12 7v14l-12 7-12-7V31l12-7z" fill="#3949AB"/><path d="M62 34.5a6.8 6.8 0 1 0 0 7l-3.3-1.9a3 3 0 1 1 0-3.2l3.3-1.9z" fill="#FFFFFF"/>`,
    },
    {
      name: 'AWS',
      color: '#FF9900',
      svg: `<text x="56" y="38" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800" class="sans">aws</text><path d="M43 44c6.5 4 17.5 4 25-1" stroke="#FF9900" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M65.5 41.5l3.2 1.2-1.2 3.2" stroke="#FF9900" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    },
    {
      name: 'NumPy',
      color: '#4DABCF',
      svg: `<path d="M56 24l11 6.2v15.6L56 52l-11-6.2V30.2L56 24z" fill="none" stroke="#4DABCF" stroke-width="2"/><path d="M45 30.2L56 36.4l11-6.2M56 36.4V52" stroke="#4DABCF" stroke-width="2"/><path d="M50 38l4 2.2v6l-4-2.2v-6z" fill="#4D77CF"/>`,
    },
    {
      name: 'Pandas',
      color: '#A78BFA',
      svg: `<rect x="46" y="25" width="3.5" height="10" rx="1" fill="#A78BFA"/><rect x="46" y="39" width="3.5" height="11" rx="1" fill="#A78BFA"/><rect x="52" y="29" width="3.5" height="18" rx="1" fill="#F43F5E"/><rect x="58" y="25" width="3.5" height="18" rx="1" fill="#A78BFA"/><rect x="64" y="29" width="3.5" height="10" rx="1" fill="#F59E0B"/><rect x="64" y="42" width="3.5" height="8" rx="1" fill="#A78BFA"/>`,
    },
    {
      name: 'OpenCV',
      color: '#7C3AED',
      svg: `<path d="M56 23a5.5 5.5 0 1 1-4.5 8.6" stroke="#FF2A2A" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M47 38a5.5 5.5 0 1 1 5.5 8.5" stroke="#22C55E" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M65 38a5.5 5.5 0 1 0-5.5 8.5" stroke="#3B82F6" stroke-width="3.6" stroke-linecap="round" fill="none"/>`,
    },
    {
      name: 'TensorFlow',
      color: '#FF6F00',
      svg: `<path d="M56 24l12 7v5.5l-6-3.5v4.5l4 2.3v5l-4-2.3V52l-6-3.5V24z" fill="#FF6F00"/><path d="M56 24l-12 7v5.5l6-3.5V52l6-3.5V24z" fill="#FFA800"/>`,
    },
    {
      name: 'PyTorch',
      color: '#EE4C2C',
      svg: `<path d="M62.5 31.5a9.5 9.5 0 1 1-13 0l2.8-2.8a1.2 1.2 0 0 1 1.7 1.7L51.2 33a6.5 6.5 0 1 0 9.1 0l2.2-1.5z" fill="#EE4C2C"/><circle cx="60.5" cy="27.5" r="2" fill="#EE4C2C"/>`,
    },
    {
      name: 'scikit-learn',
      color: '#F89939',
      svg: `<ellipse cx="52" cy="39" rx="8" ry="6.5" fill="#F89939"/><ellipse cx="62" cy="34" rx="5.5" ry="4.5" fill="#3499CD"/><text x="58" y="45" text-anchor="middle" fill="#FFFFFF" font-size="8" font-weight="700" class="sans">learn</text>`,
    },
    {
      name: 'Google Cloud',
      color: '#4285F4',
      svg: `<path d="M63.5 35a7.5 7.5 0 0 0-14.2-2.3A6 6 0 0 0 43 38.5a6 6 0 0 0 6 6h14a5 5 0 0 0 .5-9.5z" fill="none" stroke="#4285F4" stroke-width="3.2"/><path d="M49.3 32.7A7.5 7.5 0 0 1 63 34" stroke="#EA4335" stroke-width="3.2" fill="none"/><path d="M43 38.5a6 6 0 0 0 6 6h7" stroke="#34A853" stroke-width="3.2" fill="none"/>`,
    },
    {
      name: 'React.js',
      color: '#61DAFB',
      svg: `<circle cx="56" cy="38" r="2.6" fill="#61DAFB"/><ellipse cx="56" cy="38" rx="13" ry="5" stroke="#61DAFB" stroke-width="1.6" fill="none"/><ellipse cx="56" cy="38" rx="13" ry="5" transform="rotate(60 56 38)" stroke="#61DAFB" stroke-width="1.6" fill="none"/><ellipse cx="56" cy="38" rx="13" ry="5" transform="rotate(120 56 38)" stroke="#61DAFB" stroke-width="1.6" fill="none"/>`,
    },
    {
      name: 'Next.js',
      color: '#FFFFFF',
      svg: `<circle cx="56" cy="38" r="13" fill="#000000" stroke="#FFFFFF" stroke-width="1.6"/><path d="M51 44V32l12 15M61 32v8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>`,
    },
    {
      name: 'JavaScript',
      color: '#F7DF1E',
      svg: `<rect x="44" y="26" width="24" height="24" rx="3" fill="#F7DF1E"/><text x="64" y="46" text-anchor="end" fill="#000000" font-size="13" font-weight="900" class="sans">JS</text>`,
    },
    {
      name: 'Tailwind',
      color: '#38BDF8',
      svg: `<path d="M49 33c1.3-3.3 3.7-5 7-5 4.7 0 5.3 3.5 7.6 4.1 1.6.4 3-.2 4.1-1.7-1.3 3.3-3.7 5-7 5-4.7 0-5.3-3.5-7.6-4.1-1.6-.4-3 .2-4.1 1.7zm-7 8c1.3-3.3 3.7-5 7-5 4.7 0 5.3 3.5 7.6 4.1 1.6.4 3-.2 4.1-1.7-1.3 3.3-3.7 5-7 5-4.7 0-5.3-3.5-7.6-4.1-1.6-.4-3 .2-4.1 1.7z" fill="#38BDF8"/>`,
    },
    {
      name: 'Node.js',
      color: '#539E43',
      svg: `<path d="M56 24l12 7v14l-12 7-12-7V31l12-7z" fill="#539E43"/><text x="56" y="42" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="800" class="sans">JS</text>`,
    },
    {
      name: 'Express.js',
      color: '#E4E4E7',
      svg: `<text x="56" y="43" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="400" class="sans">ex</text>`,
    },
    {
      name: 'MongoDB',
      color: '#47A248',
      svg: `<path d="M56 24c3 5 6 9 6 15.5 0 4.5-2.5 8-5.5 10V53h-1v-3.5C52.5 47.5 50 44 50 39.5 50 33 53 29 56 24z" fill="#47A248"/>`,
    },
    {
      name: 'Figma',
      color: '#A259FF',
      svg: `<rect x="49" y="25" width="7" height="7" rx="3.5" fill="#F24E1E"/><rect x="56" y="25" width="7" height="7" rx="3.5" fill="#FF7262"/><rect x="49" y="32" width="7" height="7" rx="3.5" fill="#A259FF"/><circle cx="59.5" cy="35.5" r="3.5" fill="#1ABCFE"/><path d="M49 39h7v3.5a3.5 3.5 0 1 1-7 0V39z" fill="#0ACF83"/>`,
    },
    {
      name: 'Three.js',
      color: '#F4F4F5',
      svg: `<path d="M46 27l20 6-14 17-6-23zm3.5 4l3.5 13 8-9.5-11.5-3.5z" stroke="#FFFFFF" stroke-width="1.6" fill="none"/>`,
    },
  ];

  const cols = 7;
  const tileMarkup = tiles
    .map((t, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = 44 + col * 150;
      const y = 104 + row * 108;
      return `
  <g transform="translate(${x}, ${y})">
    <rect x="18" y="0" width="76" height="76" rx="16" fill="#0d0d12" stroke="${t.color}" stroke-opacity="0.35" stroke-width="1.2"/>
    <circle cx="56" cy="38" r="24" fill="${t.color}" fill-opacity="0.1"/>
    ${t.svg}
    <text x="56" y="94" text-anchor="middle" fill="#a1a1aa" font-size="11" class="mono">${t.name}</text>
  </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 560" width="100%" fill="none">
  <defs>
    <style>
      .sans { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
      .mono { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect width="1120" height="560" fill="#060607"/>
  <text x="24" y="34" fill="#71717a" font-size="11" letter-spacing="2" class="mono">ENGINEERING STACK · 43 TOOLS ACROSS 5 DOMAINS</text>
  <text x="24" y="68" fill="#ffffff" font-size="30" font-weight="800" class="sans">Tools I ship with</text>
  <text x="1096" y="68" text-anchor="end" fill="#71717a" font-size="12" class="mono">MERN · GEN AI · ML · CLOUD · 3D</text>

  <rect x="24" y="88" width="1072" height="452" fill="#08080a" stroke="#ffffff" stroke-opacity="0.1"/>
  ${tileMarkup}
</svg>`;
}

export function generateAiMarketSvg(): string {
  // 18x8 waffle dots for Tile 1 (66% = 95 lit)
  const waffleDots: string[] = [];
  for (let i = 0; i < 144; i++) {
    const r = Math.floor(i / 18);
    const c = i % 18;
    const x = 44 + c * 15;
    const y = 196 + r * 11;
    const lit = i < 95;
    const sky = lit && i % 19 === 0;
    waffleDots.push(
      `<circle cx="${x}" cy="${y}" r="2.6" fill="${
        sky ? '#38bdf8' : lit ? '#e4e4e7' : '#ffffff'
      }" fill-opacity="${sky ? '1' : lit ? '0.9' : '0.09'}"/>`
    );
  }

  // Tile 2: 5-column vertical LED equalizer
  const eqCols = [
    { label: 'NLP', dots: 5, x: 406 },
    { label: 'Auto', dots: 5, x: 468 },
    { label: 'Vis', dots: 5, x: 530 },
    { label: 'Bot', dots: 4, x: 592 },
    { label: 'ML', dots: 9, x: 654 },
  ];
  const eqMarkup = eqCols
    .map((col) => {
      const dots = Array.from({ length: 9 })
        .map((_, r) => {
          const lit = r < col.dots;
          const isTop = lit && r >= col.dots - 2;
          return `<circle cx="${col.x}" cy="${266 - r * 13}" r="3.4" fill="${
            isTop ? '#38bdf8' : lit ? '#e4e4e7' : '#ffffff'
          }" fill-opacity="${lit ? '1' : '0.08'}"/>`;
        })
        .join('');
      return `${dots}<text x="${col.x}" y="286" text-anchor="middle" fill="#a1a1aa" font-size="10" class="mono">${col.label}</text>`;
    })
    .join('');

  // Tile 3: NLP waveform dots
  const wave = [3, 4, 3, 5, 8, 2, 4, 4, 6, 9, 3, 4, 5, 4, 7, 3, 5, 4, 6, 8];
  const waveMarkup = wave
    .map((val, c) =>
      Array.from({ length: 9 })
        .map((_, r) => {
          const isPeak = r === val - 1;
          const isUnder = r < val - 1;
          return `<circle cx="${760 + c * 15}" cy="${270 - r * 9}" r="2.4" fill="${
            isPeak ? '#38bdf8' : '#ffffff'
          }" fill-opacity="${isPeak ? '1' : isUnder ? '0.22' : '0.05'}"/>`;
        })
        .join('')
    )
    .join('');

  // Tile 4: Focus blocks (12x2 = 24 blocks)
  const focusBlocks = Array.from({ length: 24 })
    .map((_, idx) => {
      const r = Math.floor(idx / 12);
      const c = idx % 12;
      const lit = idx < 22;
      return `<rect x="${46 + c * 23}" y="${436 + r * 16}" width="18" height="10" rx="2.5" fill="#ffffff" fill-opacity="${
        lit ? '0.92' : '0.08'
      }"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 530" width="100%" fill="none">
  <defs>
    <style>
      .sans { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
      .mono { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; }
      @keyframes ledPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.45; }
      }
      .pulse { animation: ledPulse 2.4s ease-in-out infinite; }
    </style>
  </defs>

  <rect width="1120" height="530" fill="#060607"/>
  <text x="24" y="34" fill="#71717a" font-size="11" letter-spacing="2" class="mono">AI MARKET &amp; TELEMETRY · 2024</text>
  <text x="24" y="68" fill="#ffffff" font-size="30" font-weight="800" class="sans">The AI market in 2024</text>
  <text x="1096" y="68" text-anchor="end" fill="#71717a" font-size="11" class="mono">STATISTA MARKET INSIGHTS</text>

  <!-- 6 Bento Cards -->
  <!-- Row 1 -->
  <rect x="24" y="92" width="346" height="216" rx="16" fill="#0e0e11" stroke="#ffffff" stroke-opacity="0.14"/>
  <rect x="386" y="92" width="346" height="216" rx="16" fill="#0e0e11" stroke="#ffffff" stroke-opacity="0.09"/>
  <rect x="748" y="92" width="348" height="216" rx="16" fill="#0e0e11" stroke="#ffffff" stroke-opacity="0.09"/>

  <!-- Tile 1: Machine Learning 66% -->
  <text x="44" y="122" fill="#ffffff" font-size="14" font-weight="700" class="sans">Machine Learning</text>
  <text x="44" y="138" fill="#71717a" font-size="11" class="sans">Dominant Market Share</text>
  <text x="350" y="122" text-anchor="end" fill="#38bdf8" font-size="11" class="mono">2024</text>
  <text x="44" y="178" fill="#ffffff" font-size="28" font-weight="800" letter-spacing="2" class="mono">66%</text>
  <g class="pulse">${waffleDots.join('')}</g>
  <text x="44" y="294" fill="#71717a" font-size="11" class="mono">of 100% AI market</text>
  <text x="350" y="294" text-anchor="end" fill="#ffffff" font-size="11" font-weight="700" class="mono">66%</text>

  <!-- Tile 2: Market Breakdown -->
  <text x="406" y="122" fill="#ffffff" font-size="14" font-weight="700" class="sans">Market Breakdown</text>
  <text x="406" y="138" fill="#71717a" font-size="11" class="sans">5 Global Categories</text>
  ${eqMarkup}
  <text x="406" y="296" fill="#71717a" font-size="10" class="mono">NLP 10% · Auto 9% · Vis 9% · Bot 6%</text>

  <!-- Tile 3: Language & LLM 10% -->
  <text x="768" y="122" fill="#ffffff" font-size="14" font-weight="700" class="sans">Language &amp; LLM</text>
  <text x="768" y="138" fill="#71717a" font-size="11" class="sans">NLP Market Share</text>
  <text x="1074" y="122" text-anchor="end" fill="#a1a1aa" font-size="11" class="mono">10% · GEN AI</text>
  <text x="768" y="174" fill="#ffffff" font-size="28" font-weight="800" class="mono">10%</text>
  <g class="pulse">${waveMarkup}</g>
  <text x="768" y="294" fill="#71717a" font-size="11" class="mono">Gemini · Prompting</text>
  <text x="1074" y="294" text-anchor="end" fill="#e4e4e7" font-size="11" class="mono">Active</text>

  <!-- Row 2 -->
  <rect x="24" y="324" width="346" height="176" rx="16" fill="#0e0e11" stroke="#ffffff" stroke-opacity="0.09"/>
  <rect x="386" y="324" width="346" height="176" rx="16" fill="#0e0e11" stroke="#ffffff" stroke-opacity="0.09"/>
  <rect x="748" y="324" width="348" height="176" rx="16" fill="#0e0e11" stroke="#ffffff" stroke-opacity="0.09"/>

  <!-- Tile 4: Focus Sprint -->
  <text x="44" y="354" fill="#ffffff" font-size="14" font-weight="700" class="sans">Focus Sprint</text>
  <text x="350" y="354" text-anchor="end" fill="#a1a1aa" font-size="11" class="mono">Deep Work</text>
  <text x="44" y="410" fill="#ffffff" font-size="34" font-weight="800" letter-spacing="4" class="mono">30:00</text>
  ${focusBlocks}
  <text x="44" y="486" fill="#71717a" font-size="11" class="mono">Session 2 of 4</text>
  <text x="350" y="486" text-anchor="end" fill="#e4e4e7" font-size="11" class="mono">30 min</text>

  <!-- Tile 5: Vision & Sensors -->
  <text x="406" y="354" fill="#ffffff" font-size="14" font-weight="700" class="sans">Vision &amp; Sensors</text>
  <text x="406" y="370" fill="#71717a" font-size="11" class="sans">OpenCV + Autonomous</text>
  <text x="710" y="354" text-anchor="end" fill="#a1a1aa" font-size="11" class="mono">9% + 9%</text>
  <text x="406" y="424" fill="#ffffff" font-size="32" font-weight="800" class="mono">18%</text>
  <circle cx="620" cy="400" r="3" fill="#e4e4e7"/><circle cx="634" cy="400" r="3" fill="#e4e4e7"/><circle cx="648" cy="400" r="3" fill="#e4e4e7"/>
  <circle cx="606" cy="412" r="3" fill="#e4e4e7"/><circle cx="620" cy="412" r="3" fill="#e4e4e7"/><circle cx="634" cy="412" r="3" fill="#e4e4e7"/><circle cx="648" cy="412" r="3" fill="#e4e4e7"/><circle cx="662" cy="412" r="3" fill="#e4e4e7"/>
  <circle cx="620" cy="426" r="3" fill="#38bdf8" class="pulse"/><circle cx="648" cy="426" r="3" fill="#38bdf8" class="pulse"/><circle cx="676" cy="426" r="3" fill="#38bdf8" class="pulse"/>
  <text x="406" y="486" fill="#71717a" font-size="11" class="mono">Vision 9% · Auto 9%</text>
  <text x="710" y="486" text-anchor="end" fill="#e4e4e7" font-size="11" class="mono">18% total</text>

  <!-- Tile 6: AI Robotics & ML -->
  <text x="768" y="354" fill="#ffffff" font-size="14" font-weight="700" class="sans">AI Robotics &amp; ML</text>
  <text x="768" y="370" fill="#71717a" font-size="11" class="sans">Core Frameworks</text>
  <text x="1074" y="354" text-anchor="end" fill="#a1a1aa" font-size="11" class="mono">06% Share</text>
  <text x="768" y="424" fill="#ffffff" font-size="32" font-weight="800" class="mono">06%</text>
  <text x="768" y="486" fill="#71717a" font-size="11" class="mono">TF · PT · CV · SK · NP · PD</text>
  <text x="1074" y="486" text-anchor="end" fill="#e4e4e7" font-size="11" class="mono">TensorFlow</text>

  <text x="24" y="520" fill="#a1a1aa" font-size="11" class="mono">DEV TAKEAWAY: Machine Learning is ~2/3 of the AI market — I build with TensorFlow, PyTorch, scikit-learn &amp; OpenCV.</text>
</svg>`;
}

export function generateExperienceAndIdSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 420" width="100%" fill="none">
  <defs>
    <linearGradient id="idRing" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="50%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <style>
      .sans { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
      .mono { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect width="1120" height="420" fill="#060607"/>
  <text x="24" y="34" fill="#71717a" font-size="11" letter-spacing="2" class="mono">EXPERIENCE &amp; DEVELOPER IDENTITY</text>
  <text x="24" y="68" fill="#ffffff" font-size="30" font-weight="800" class="sans">Where I've worked</text>

  <!-- Left Experience Ledger -->
  <rect x="24" y="92" width="660" height="304" fill="#08080a" stroke="#ffffff" stroke-opacity="0.1"/>
  <text x="48" y="128" fill="#ffffff" font-size="17" font-weight="700" class="sans">Sheryians Pvt. Ltd. (Remote)</text>
  <text x="660" y="128" text-anchor="end" fill="#a1a1aa" font-size="11" class="mono">Sep 2025 – Present</text>
  <text x="48" y="148" fill="#a1a1aa" font-size="12" class="sans">Full Stack Developer Intern · UI/UX Designer</text>
  <text x="48" y="176" fill="#d4d4d8" font-size="12" class="sans">• AI-powered MERN apps with Google Generative AI integration</text>
  <text x="48" y="196" fill="#d4d4d8" font-size="12" class="sans">• Responsive UIs in Figma, React.js &amp; Tailwind CSS with pixel accuracy</text>
  <text x="48" y="216" fill="#d4d4d8" font-size="12" class="sans">• Production-grade REST APIs &amp; agile UI/UX prototyping</text>

  <line x1="48" y1="240" x2="660" y2="240" stroke="#ffffff" stroke-opacity="0.08"/>

  <text x="48" y="274" fill="#ffffff" font-size="17" font-weight="700" class="sans">Digi(Coders) Technologies Pvt. Ltd. — Lucknow</text>
  <text x="660" y="274" text-anchor="end" fill="#71717a" font-size="11" class="mono">Jan 2024 – Dec 2024</text>
  <text x="48" y="294" fill="#a1a1aa" font-size="12" class="sans">Frontend Developer</text>
  <text x="48" y="322" fill="#d4d4d8" font-size="12" class="sans">• Client-facing web apps using React.js, HTML5, CSS3 &amp; JavaScript</text>
  <text x="48" y="342" fill="#d4d4d8" font-size="12" class="sans">• Improved UI performance, cross-browser compatibility &amp; UX layout</text>
  <text x="48" y="362" fill="#d4d4d8" font-size="12" class="sans">• Agile workflows, testing, debugging &amp; code review</text>

  <!-- Right Developer ID Pass -->
  <rect x="704" y="92" width="392" height="304" fill="#08080a" stroke="#ffffff" stroke-opacity="0.14"/>
  <circle cx="754" cy="144" r="28" fill="#08080a" stroke="url(#idRing)" stroke-width="2.5"/>
  <text x="754" y="151" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="700" class="sans">RK</text>
  <text x="1072" y="132" text-anchor="end" fill="#71717a" font-size="11" class="mono">ID · 7398 · OPEN TO WORK</text>

  <text x="730" y="212" fill="#ffffff" font-size="22" font-weight="800" class="sans">ROHIT KASHYAP</text>
  <text x="730" y="234" fill="#d4d4d8" font-size="11" class="mono">FULL STACK DEVELOPER · MERN</text>
  <text x="730" y="254" fill="#71717a" font-size="11" class="mono">@rohitkashyap7398 · Lucknow, IN</text>

  <line x1="730" y1="280" x2="1072" y2="280" stroke="#ffffff" stroke-opacity="0.08"/>
  <text x="730" y="308" fill="#71717a" font-size="10" class="mono">EDUCATION: B.Tech CSE (2025) · Diploma CS (2024) · B.Sc (2022)</text>
  <text x="730" y="330" fill="#71717a" font-size="10" class="mono">CERTS: Sheryians Full Stack · MERN · Figma UI/UX · Gen AI</text>
  <text x="730" y="368" fill="#ffffff" font-size="12" font-weight="700" class="mono">AVAILABLE · FULL-TIME · REMOTE READY</text>
</svg>`;
}

export function getAllGithubBundleFiles(): GithubSvgFile[] {
  return [
    {
      filename: 'hero.svg',
      path: 'hero.svg',
      label: '01 · Hero + Waving AI Bot',
      content: generateHeroSvg(),
    },
    {
      filename: 'capabilities.svg',
      path: 'capabilities.svg',
      label: '02 · Architectural Capabilities Rail',
      content: generateCapabilitiesSvg(),
    },
    {
      filename: 'stack.svg',
      path: 'stack.svg',
      label: '03 · 28-Tile Full-Color Tech Stack',
      content: generateStackSvg(),
    },
    {
      filename: 'experience.svg',
      path: 'experience.svg',
      label: '04 · Experience & Developer ID',
      content: generateExperienceAndIdSvg(),
    },
    {
      filename: 'ai-market.svg',
      path: 'ai-market.svg',
      label: '05 · 6-Tile Dot-Matrix AI Market',
      content: generateAiMarketSvg(),
    },
  ];
}

export function buildVisualGithubReadme(): string {
  return `<div align="center">

<img src="./hero.svg" width="100%" alt="Rohit Kashyap — Full Stack & UI/UX Engineer" />

<br/>

<img src="./capabilities.svg" width="100%" alt="What I Build — Capabilities" />

<br/>

<img src="./stack.svg" width="100%" alt="Tools I Ship With — Tech Stack" />

<br/>

<img src="./experience.svg" width="100%" alt="Experience & Developer ID" />

<br/>

<img src="./ai-market.svg" width="100%" alt="The AI Market in 2024 — Dot Matrix Telemetry" />

<br/>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-in/rohit--kashyap73-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/rohit-kashyap73)
[![GitHub](https://img.shields.io/badge/GitHub-@rohitkashyap7398-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rohitkashyap7398)
[![Portfolio](https://img.shields.io/badge/Live_Portfolio-Visit-111114?style=for-the-badge&logo=vercel&logoColor=white)](https://cool-dango-ca326e.netlify.app)
[![Gmail](https://img.shields.io/badge/Email-rohitkashyap7398@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:rohitkashyap7398@gmail.com)

</div>
`;
}
