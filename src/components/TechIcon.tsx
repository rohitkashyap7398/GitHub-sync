import React from 'react';

interface TechIconProps {
  name: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'h-8 w-8' }) => {
  switch (name) {
    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.5" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="3.9" />
          <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.7" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8l7.5 9.5M15.5 8v4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#F7DF1E" />
          <path
            d="M10.8 11.5v4.8c0 1.2-.7 1.8-1.8 1.8-.9 0-1.5-.4-1.8-1.1l1.2-.7c.2.4.4.6.7.6.4 0 .6-.2.6-.7v-4.7h1.1zm2.4 5.2c.4.8 1.2 1.3 2.5 1.3 1.4 0 2.3-.7 2.3-1.8 0-1-.6-1.5-2-2l-.6-.2c-.6-.2-.9-.4-.9-.8 0-.3.3-.6.8-.6.4 0 .7.2 1 .6l1.1-.7c-.5-.8-1.2-1.1-2.1-1.1-1.3 0-2.1.8-2.1 1.8 0 1 .6 1.5 1.9 2l.6.2c.7.2 1 .5 1 .9 0 .4-.4.7-1 .7-.7 0-1.2-.3-1.5-.9l-1.1.6z"
            fill="#111111"
          />
        </svg>
      );

    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#E34F26" />
          <path d="M12 4.5v15l5.2-1.9L18.4 4.5H12z" fill="#EF652A" />
          <path d="M16.4 7.5H7.6l.5 4.2h6.2l-.3 2.9-2 .7-2-.7-.1-1.5H7.9l.3 3.2 3.8 1.3 3.8-1.3.6-6H9.8l-.2-1.8h6.6l.2-1z" fill="#FFFFFF" />
        </svg>
      );

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#1572B6" />
          <path d="M12 4.5v15l5.2-1.9L18.4 4.5H12z" fill="#33A9DC" />
          <path d="M7.6 7.5h8.8l-.3 2h-6l.2 1.8h5.5l-.6 5-3.2 1.1-3.2-1.1-.2-2.2h2l.1 1 1.3.4 1.3-.4.2-2H8.1l-.5-5.6z" fill="#FFFFFF" />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="#38BDF8" className={className} aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.5 12 7 12z" />
        </svg>
      );

    case 'Bootstrap':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#7952B3" />
          <path d="M9 16.5v-9h3.6c1.5 0 2.5.8 2.5 2.1 0 .9-.5 1.6-1.3 1.9 1 .3 1.6 1 1.6 2.1 0 1.5-1.1 2.4-2.8 2.4H9zm1.7-5.2h1.6c.8 0 1.2-.4 1.2-1s-.4-1-1.2-1h-1.6v2zm0 3.7h1.8c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1h-1.8v2.2z" fill="#FFFFFF" />
        </svg>
      );

    case 'Material UI':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#007FFF" strokeWidth="1.9" className={className} aria-hidden="true">
          <path d="M3 16V6l6 3.5L15 6v6.5l-6 3.5M15 12.5l6-3.5V16l-6 3.5-3-1.7M21 6v1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.2L20.5 7v10L12 21.8 3.5 17V7L12 2.2z" fill="#339933" fillOpacity="0.2" stroke="#539E43" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.5 14.5v-5l5 5v-5" fill="none" stroke="#68A063" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Express.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#E4E4E7" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M3.5 12h6.5a3 3 0 1 0-3-3 3 3 0 0 0 3 3H10m-6.5 0a3.5 3.5 0 0 0 3.5 3.5c1.3 0 2.3-.5 2.9-1.4M14 9l6 6M20 9l-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5C8.5 7 7 10.5 7 13.5c0 3 2.2 5.3 5 6 2.8-.7 5-3 5-6 0-3-1.5-6.5-5-11z" fill="#47A248" />
          <path d="M12 10.5v11" stroke="#A6E3A1" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5h-2.4A2.6 2.6 0 0 0 7 5.1v2.6h5v.9H5.6A2.6 2.6 0 0 0 3 11.2v2.6a2.6 2.6 0 0 0 2.6 2.6H8v-2.4a2.6 2.6 0 0 1 2.6-2.6h4.2a2.1 2.1 0 0 0 2.1-2.1V5.1a2.6 2.6 0 0 0-2.6-2.6H12z" fill="#3776AB" />
          <path d="M12 21.5h2.4a2.6 2.6 0 0 0 2.6-2.6v-2.6h-5v-.9h6.4a2.6 2.6 0 0 0 2.6-2.6v-2.6a2.6 2.6 0 0 0-2.6-2.6H16v2.4a2.6 2.6 0 0 1-2.6 2.6H9.2a2.1 2.1 0 0 0-2.1 2.1v4.2a2.6 2.6 0 0 0 2.6 2.6H12z" fill="#FFD43B" />
          <circle cx="9.6" cy="5.2" r="0.9" fill="#FFFFFF" />
          <circle cx="14.4" cy="18.8" r="0.9" fill="#FFFFFF" />
        </svg>
      );

    case 'Django':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#44B78B" strokeWidth="2" className={className} aria-hidden="true">
          <path d="M10 4v12.5a3 3 0 0 1-3 3 2.5 2.5 0 0 1-2.5-2.5v-.5A2.5 2.5 0 0 1 7 14h3M15 8v8.5c0 2-1.1 3.3-3 4M15 4v1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'FastAPI':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M13 6L8.2 13h3.6l-1 5 5-7h-3.6L13 6z" fill="#FFFFFF" />
        </svg>
      );

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M18.5 14.5c-1.8-3.8-4.8-6.4-8.7-7.2 1.2 1.4 2.1 3.2 2.4 5.2-1.7-.7-3.4-.9-5.2-.5 1.8.8 3.2 2.2 4 4-1.7 0-3.2.5-4.5 1.4 2.1-.1 4.1.6 5.6 1.8.7-1.1 1.6-2 2.8-2.6 1.3.4 2.4 1.1 3.6 2-.2-1.5-.1-2.8 0-4.1z" fill="#00758F" />
          <text x="12" y="13.5" textAnchor="middle" fill="#67E8F9" fontSize="5.2" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            MySQL
          </text>
        </svg>
      );

    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="1.5" className={className} aria-hidden="true">
          <path d="M7.5 14.5c-2.2 0-3.5-1.7-3.5-4.2C4 7 6.5 4.5 10 4.5c1.5 0 2.6.5 3.4 1.2.8-.7 1.9-1.2 3.1-1.2 2.4 0 4 1.8 4 4.5 0 2.5-1.2 4.3-3 5v3.8c0 1.1-.8 1.7-1.7 1.7s-1.5-.7-1.5-1.8v-2.2h-4.6v2.2c0 1.1-.7 1.8-1.6 1.8-.9 0-1.6-.6-1.6-1.7v-3.3z" strokeLinejoin="round" />
          <circle cx="9.8" cy="9.2" r="0.8" fill="#818CF8" stroke="none" />
          <circle cx="14.4" cy="9.2" r="0.8" fill="#818CF8" stroke="none" />
        </svg>
      );

    case 'C':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z" fill="#5C8DBC" fillOpacity="0.2" stroke="#5C8DBC" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M15.4 9.3A4.2 4.2 0 1 0 15.4 14.7" fill="none" stroke="#93C5FD" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="1.7" className={className} aria-hidden="true">
          <path d="M6 12h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v-4zm9 1h1.5a2 2 0 0 1 0 4H15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 8.5c0-1.5 1.5-2 1.5-3.5M12 8.5c0-1.5 1.5-2 1.5-3.5M5 20.5h11" stroke="#60A5FA" strokeLinecap="round" />
        </svg>
      );

    case 'REST API':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M8 7l-4 5 4 5M16 7l4 5-4 5M13.5 5l-3 14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 1 1 0-6z" fill="#F24E1E" />
          <path d="M12 3h3a3 3 0 1 1 0 6h-3V3z" fill="#FF7262" />
          <path d="M9 9h3v6H9a3 3 0 1 1 0-6z" fill="#A259FF" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3z" fill="#0ACF83" />
        </svg>
      );

    case 'GSAP':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#88CE02" strokeWidth="1.9" className={className} aria-hidden="true">
          <path d="M4 17C7 17 8 7 12 7s5 10 8 10" strokeLinecap="round" />
          <circle cx="12" cy="7" r="2.1" fill="#88CE02" stroke="none" />
          <circle cx="4" cy="17" r="1.6" fill="#88CE02" stroke="none" />
          <circle cx="20" cy="17" r="1.6" fill="#88CE02" stroke="none" />
        </svg>
      );

    case 'Framer Motion':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M5 4h14l-7 7h7l-7 9v-7H5l7-9H5z" fill="#BB4B96" />
        </svg>
      );

    case 'Three.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#F4F4F5" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M4 5l16 4.5-11.5 11L4 5z" strokeLinejoin="round" />
          <path d="M7 11l7-3.5-2 7-5-3.5z" strokeLinejoin="round" />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.3 2.3a1.6 1.6 0 0 1 2 2l2.2 2.2a1.6 1.6 0 1 1-1 1l-2.1-2.1v5.5a1.6 1.6 0 1 1-1.3-.1V9.6a1.6 1.6 0 0 1-.9-2.1L8.2 5.2 2.6 10.8a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.5z" fill="#F05032" />
        </svg>
      );

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="#FFFFFF" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.96c.85 0 1.71.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );

    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M17.2 2.8L21 4.6v14.8l-3.8 1.8L7.4 13l-3.5 2.7L2.5 14.5 5.4 12 2.5 9.5 3.9 8.3 7.4 11l9.8-8.2z" fill="#007ACC" />
          <path d="M17.2 7.2L11 12l6.2 4.8V7.2z" fill="#1F9CF0" />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3 13.5h15.5c1 0 2-.5 2.6-1.4-.7-.5-1.6-.6-2.3-.2-.2-1-.9-1.7-1.7-2.2-.6.7-.9 1.7-.7 2.7H3v1.1zm0 1c.5 3.8 3.3 5.8 8 5.8 5 0 8.5-2.3 9.5-6.8H3v1z" fill="#2496ED" />
          <path d="M5.5 10.5h2.5V13H5.5zm3 0H11V13H8.5zm3 0H14V13h-2.5zm-3-3H11V10H8.5zm3 0H14V10h-2.5zm3 3H17V13h-2.5z" fill="#38BDF8" />
        </svg>
      );

    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <text x="12" y="12.5" textAnchor="middle" fill="#F4F4F5" fontSize="6.5" fontWeight="700" fontFamily="Outfit, sans-serif">
            aws
          </text>
          <path d="M4.5 15.2c4.5 2.8 10.5 2.8 14.8-.2" fill="none" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.8 14.3l1.7.6-.4 1.8" fill="none" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'NumPy':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" fill="#4DABCF" fillOpacity="0.2" stroke="#4DABCF" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9 15V9l6 6V9" fill="none" stroke="#7DD3FC" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="4" width="2.5" height="6" rx="0.5" fill="#A78BFA" />
          <rect x="6" y="12" width="2.5" height="8" rx="0.5" fill="#A78BFA" />
          <rect x="10.7" y="8" width="2.5" height="8" rx="0.5" fill="#FACC15" />
          <rect x="15.5" y="4" width="2.5" height="8" rx="0.5" fill="#A78BFA" />
          <rect x="15.5" y="14" width="2.5" height="6" rx="0.5" fill="#F472B6" />
        </svg>
      );

    case 'OpenCV':
      return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" className={className} aria-hidden="true">
          <path d="M12 4.2a3.3 3.3 0 1 0 2.7 5.2" stroke="#EF4444" strokeLinecap="round" />
          <path d="M6.2 13.8a3.3 3.3 0 1 0 4.6 3.5" stroke="#22C55E" strokeLinecap="round" />
          <path d="M17.8 13.8a3.3 3.3 0 1 1-4.6 3.5" stroke="#6366F1" strokeLinecap="round" />
        </svg>
      );

    case 'TensorFlow':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 3l8 4.6v3.6l-4.8-2.7v3l3.2 1.8v3.3l-3.2-1.8v6.2L12 22V3z" fill="#FF6F00" />
          <path d="M12 3L4 7.6v3.6l4.8-2.7v12.5L12 22V3z" fill="#FFA000" />
        </svg>
      );

    case 'PyTorch':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M16.5 7.5a6.5 6.5 0 1 1-9 0l2-2 1.5 1.5-2 2a4.3 4.3 0 1 0 6 0l1.5-1.5z" fill="#EE4C2C" />
          <circle cx="15" cy="5.5" r="1.4" fill="#EE4C2C" />
        </svg>
      );

    case 'scikit-learn':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="10" cy="13" r="4.5" fill="#F89939" />
          <circle cx="15.5" cy="10.5" r="3" fill="#3499CD" />
          <text x="12" y="14.2" textAnchor="middle" fill="#FFFFFF" fontSize="4.6" fontWeight="700" fontFamily="Outfit, sans-serif">
            learn
          </text>
        </svg>
      );

    case 'Google Cloud':
      return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className={className} aria-hidden="true">
          <path d="M15.8 9.2A5 5 0 0 0 6.5 10.5" stroke="#EA4335" strokeLinecap="round" />
          <path d="M15.8 9.2a4.2 4.2 0 0 1 2.7 7.4" stroke="#4285F4" strokeLinecap="round" />
          <path d="M7 17.5h11.2" stroke="#34A853" strokeLinecap="round" />
          <path d="M6.5 10.5A3.6 3.6 0 0 0 7 17.5" stroke="#FBBC05" strokeLinecap="round" />
        </svg>
      );

    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" fill="#FFFFFF" className={className} aria-hidden="true">
          <path d="M12 4l9 16H3l9-16z" />
        </svg>
      );

    case 'Netlify':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5L21.5 12 12 21.5 2.5 12 12 2.5z" fill="#00C7B7" fillOpacity="0.2" stroke="#00C7B7" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 12h7M12 8.5v7" stroke="#00C7B7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#FF6C37" />
          <path d="M15.5 8.5l-5 2.8-1.5 4.2 4.5-1.5 2-5.5z" fill="#FFFFFF" />
        </svg>
      );

    case 'Google AI Studio':
    case 'Generative AI API':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5l2.3 7.2L21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3L12 2.5z" fill="#60A5FA" />
        </svg>
      );

    case 'Razorpay':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#3395FF" strokeWidth="2.1" className={className} aria-hidden="true">
          <path d="M14.5 4L8 19.5M18 4l-6 11h5.5L11 20" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Socket.IO':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="#E4E4E7" strokeWidth="1.8" />
          <path d="M13.5 6.5L9 12.5h4l-2.5 5 5-6h-4l2-5z" fill="#E4E4E7" />
        </svg>
      );

    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#0A66C2" />
          <path d="M7.5 10v7M7.5 7.2v.2M11 17v-4.2c0-1.6 1-2.5 2.3-2.5s2 .9 2 2.5V17" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'Gmail':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3.5 6.5v11a1 1 0 0 0 1 1h2.5V11l5 3.8 5-3.8v7.5h2.5a1 1 0 0 0 1-1v-11L12 12.5 3.5 6.5z" fill="#EA4335" />
        </svg>
      );

    case 'JWT Auth':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#FB7185" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#38BDF8" stroke="none" />
        </svg>
      );
  }
};
