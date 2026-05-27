// HireHub Branding Logo (Matches all mockup headers)
export const HireHubLogo = ({ className = "h-16" }) => (
  <div className={`flex flex-col items-center justify-center text-center ${className}`} style={{ marginBottom: '1.5rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center' }}>
      {/* Orange Briefcase Icon */}
      <svg width="46" height="38" viewBox="0 0 46 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="10" width="42" height="26" rx="6" fill="#F26B21" />
        <path d="M15 10V6C15 4.34315 16.3431 3 18 3H28C29.6569 3 31 4.34315 31 6V10" stroke="#F26B21" strokeWidth="4" strokeLinecap="round" />
        <rect x="18" y="18" width="10" height="4" rx="2" fill="white" />
        <path d="M6 10L20 20M40 10L26 20" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {/* Brand Text */}
      <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1E3A60', fontFamily: "'Outfit', sans-serif", tracking: '-0.05em' }}>
        HireHub
      </span>
    </div>
    <div style={{ 
      fontSize: '0.9rem', 
      color: '#6384A6', 
      fontStyle: 'italic', 
      fontWeight: 500, 
      marginTop: '0.2rem',
      borderTop: '1px solid rgba(99, 132, 166, 0.25)',
      paddingTop: '0.2rem',
      width: '190px'
    }}>
      Connecting Owners and Skilled Workers
    </div>
  </div>
);

// Skyline Footer sketch (Matches bottom of mockup screens)
export const SkylineFooter = () => (
  <div className="skyline-footer" style={{ width: '100%', marginTop: 'auto', pointerEvents: 'none' }}>
    <svg width="100%" height="160" viewBox="0 0 1200 160" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      {/* Left building group */}
      <path d="M20 160V130H50V100H90V80H120V120H150V160" fill="rgba(198, 212, 230, 0.25)" />
      <path d="M80 160V110H110V50H150V90H180V120H210V160" fill="rgba(198, 212, 230, 0.15)" />
      <path d="M140 160V120H170V70H210V100H240V160" fill="rgba(198, 212, 230, 0.3)" />
      <path d="M200 160V135H230V110H270V140H300V160" fill="rgba(198, 212, 230, 0.2)" />
      
      {/* Right building group */}
      <path d="M900 160V120H930V100H970V130H1000V160" fill="rgba(198, 212, 230, 0.25)" />
      <path d="M960 160V110H995V60H1040V100H1070V160" fill="rgba(198, 212, 230, 0.15)" />
      <path d="M1020 160V130H1050V90H1090V70H1120V110H1150V160" fill="rgba(198, 212, 230, 0.3)" />
      <path d="M1100 160V140H1130V115H1170V160" fill="rgba(198, 212, 230, 0.2)" />
      
      {/* Ground lines and soft trees */}
      <path d="M0 150C300 145 600 145 1200 150V160H0V150Z" fill="rgba(198, 212, 230, 0.4)" />
      <path d="M0 155C400 153 800 153 1200 155V160H0V155Z" fill="rgba(198, 212, 230, 0.6)" />
      
      {/* Left bushes */}
      <path d="M0 160C20 145 50 142 80 148C100 140 130 142 150 148C170 143 200 145 220 160H0Z" fill="rgba(198, 212, 230, 0.45)" />
      {/* Right bushes */}
      <path d="M980 160C1000 143 1030 145 1050 150C1070 142 1100 142 1120 148C1140 145 1170 148 1200 160H980Z" fill="rgba(198, 212, 230, 0.45)" />
    </svg>
  </div>
);

// Premium Owner Registration Illustration (Suit, Clipboard, Glasses - Matches Mockup 2 left side)
export const OwnerIllustration = ({ width = 160, height = 160 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <svg width={width} height={height} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Soft circular background */}
      <circle cx="100" cy="100" r="85" fill="#FFEFE6" />
      <circle cx="100" cy="100" r="75" fill="none" stroke="#FFEFE6" strokeWidth="2" strokeDasharray="6 6" />
      
      {/* Businessman body (Suit) */}
      <path d="M50 180C50 150 70 130 100 130C130 130 150 150 150 180" fill="#2E4A7D" />
      {/* V-neck of suit */}
      <path d="M85 130L100 160L115 130" fill="#FFEFE6" />
      {/* Shirt */}
      <path d="M92 130L100 150L108 130" fill="white" />
      {/* Orange Tie */}
      <path d="M98 145L102 145L104 175L100 180L96 175L98 145" fill="#F26B21" />
      
      {/* Head */}
      <circle cx="100" cy="85" r="30" fill="#FFCDB2" />
      {/* Hair (Sleek side part) */}
      <path d="M70 80C70 60 85 55 100 55C115 55 130 60 130 80C130 82 125 70 115 65C105 60 95 65 85 70C75 75 70 82 70 82Z" fill="#3D261C" />
      
      {/* Glasses */}
      <rect x="82" y="80" width="14" height="10" rx="2" stroke="#3D261C" strokeWidth="2" fill="none" />
      <rect x="104" y="80" width="14" height="10" rx="2" stroke="#3D261C" strokeWidth="2" fill="none" />
      <path d="M96 85H104" stroke="#3D261C" strokeWidth="2" />
      
      {/* Face details */}
      <path d="M95 98C95 102 105 102 105 98" stroke="#3D261C" strokeWidth="2" strokeLinecap="round" />
      
      {/* Clipboard */}
      <rect x="125" y="120" width="35" height="50" rx="4" fill="#8E9AA8" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="130" y="128" width="25" height="36" fill="white" />
      <rect x="135" y="134" width="15" height="3" fill="#D0D6DD" />
      <rect x="135" y="142" width="15" height="3" fill="#D0D6DD" />
      <rect x="135" y="150" width="10" height="3" fill="#D0D6DD" />
      <rect x="137" y="114" width="11" height="6" rx="2" fill="#5F6D7E" />
    </svg>
  </div>
);

// Premium Worker Registration Illustration (Hardhat, Wrench - Matches Mockup 3 left side)
export const WorkerIllustration = ({ width = 160, height = 160 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <svg width={width} height={height} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Soft circular background */}
      <circle cx="100" cy="100" r="85" fill="#E8F8EE" />
      <circle cx="100" cy="100" r="75" fill="none" stroke="#E8F8EE" strokeWidth="2" strokeDasharray="6 6" />
      
      {/* Worker body (Overalls) */}
      <path d="M50 180C50 150 70 130 100 130C130 130 150 150 150 180" fill="#2E5E8A" />
      {/* Blue shirt underneath */}
      <path d="M70 150C70 130 130 130 130 150" fill="#66B3FF" />
      {/* Orange details / straps */}
      <path d="M74 135V180" stroke="#F26B21" strokeWidth="6" />
      <path d="M126 135V180" stroke="#F26B21" strokeWidth="6" />
      
      {/* Head */}
      <circle cx="100" cy="88" r="28" fill="#FFD0B4" />
      
      {/* Hair */}
      <path d="M72 88C72 75 80 65 100 65C120 65 128 75 128 88C128 89 122 80 100 80C78 80 72 89 72 88Z" fill="#4E3629" />
      
      {/* Yellow Safety Hardhat */}
      <path d="M70 70C70 45 85 40 100 40C115 40 130 45 130 70H70Z" fill="#FFCC00" />
      <rect x="64" y="66" width="72" height="6" rx="3" fill="#E6B800" />
      <path d="M96 40V66" stroke="#FFE066" strokeWidth="4" />
      
      {/* Face details */}
      <circle cx="90" cy="88" r="2" fill="#3D261C" />
      <circle cx="110" cy="88" r="2" fill="#3D261C" />
      <path d="M93 98C93 102 107 102 107 98" stroke="#3D261C" strokeWidth="2" strokeLinecap="round" />
      
      {/* Wrench held by worker */}
      <g transform="translate(130, 110) rotate(35)">
        <rect x="4" y="20" width="8" height="40" rx="2" fill="#A8B4C2" />
        {/* Wrench head top */}
        <circle cx="8" cy="20" r="10" fill="#A8B4C2" />
        <rect x="4" y="10" width="8" height="12" fill="#E8F8EE" />
        {/* Wrench head bottom */}
        <circle cx="8" cy="60" r="7" fill="#A8B4C2" />
        <rect x="5" y="58" width="6" height="7" fill="#E8F8EE" />
      </g>
    </svg>
  </div>
);

// Large sky landscape greeting illustration (Matches Mockup 5 center background)
export const LandingIllustration = () => (
  <div style={{ width: '100%', maxWidth: '480px', margin: '1.5rem auto', filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.06))' }}>
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ borderRadius: '16px', overflow: 'hidden' }}>
      {/* Beautiful sky sunset gradient */}
      <defs>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9EC7F3" />
          <stop offset="40%" stopColor="#CDE1F8" />
          <stop offset="70%" stopColor="#F9DFCD" />
          <stop offset="100%" stopColor="#FFECE0" />
        </linearGradient>
        <linearGradient id="cityGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(99, 132, 166, 0.45)" />
          <stop offset="100%" stopColor="rgba(30, 58, 96, 0.8)" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill="url(#skyGrad)" />
      
      {/* Clouds */}
      <circle cx="40" cy="60" r="25" fill="white" opacity="0.4" />
      <circle cx="70" cy="55" r="35" fill="white" opacity="0.4" />
      <circle cx="110" cy="65" r="25" fill="white" opacity="0.4" />
      
      <circle cx="300" cy="80" r="20" fill="white" opacity="0.3" />
      <circle cx="330" cy="70" r="30" fill="white" opacity="0.3" />
      
      {/* Sun glow */}
      <circle cx="200" cy="140" r="60" fill="#FFF3E0" opacity="0.5" />
      <circle cx="200" cy="140" r="40" fill="#FFF9E6" opacity="0.8" />
      
      {/* Distant skyline floating in clouds */}
      <path d="M120 180V120H135V105H155V140H170V110H185V180" fill="url(#cityGrad)" opacity="0.5" />
      <path d="M170 180V130H190V90H215V145H230V120H255V180" fill="url(#cityGrad)" opacity="0.7" />
      <path d="M240 180V140H260V110H285V180" fill="url(#cityGrad)" opacity="0.4" />
      
      {/* Crane / Construction details */}
      <path d="M220 90H235M227 90V120M227 100L232 90M227 105L220 90" stroke="rgba(30, 58, 96, 0.6)" strokeWidth="1" />
      
      {/* Green landscape forest bottom */}
      <path d="M0 240C80 210 160 210 240 215C320 220 360 210 400 240V240H0Z" fill="#3D7B54" />
      <path d="M0 240C100 220 200 225 300 220C350 218 380 222 400 240V240H0Z" fill="#4B9465" />
      
      {/* Small silhouette of worker and owner waving hand */}
      {/* Worker */}
      <circle cx="160" cy="205" r="4" fill="#FFFFFF" />
      <path d="M154 216C154 209 166 209 166 216" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M152 216L158 207" stroke="#FFFFFF" strokeWidth="1.5" /> {/* wrench silhouette */}
      
      {/* Owner */}
      <circle cx="240" cy="205" r="4" fill="#FFFFFF" />
      <path d="M234 216C234 209 246 209 246 216" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M245 208C248 202 248 202 248 202" stroke="#FFFFFF" strokeWidth="1.5" /> {/* waved hand */}
    </svg>
  </div>
);
