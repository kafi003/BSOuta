'use client'

export default function BangladeshFlag() {
  return (
    <div className="flex items-center justify-center w-full">
      <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl flag-wind-blow flag-glow-pulse flag-container flag-wind-flutter" style={{ transformStyle: 'preserve-3d' }}>
        {/* Advanced lighting effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/10 pointer-events-none z-20"></div>
        
        {/* Animated wave overlays */}
        <div className="absolute inset-0 pointer-events-none flag-ripple-top"></div>
        <div className="absolute inset-0 pointer-events-none flag-ripple-bottom"></div>
        
        {/* Flag container with realistic fabric effect */}
        <svg 
          viewBox="0 0 1200 800"
          className="w-full h-full flag-wind-curl"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Green background with gradient */}
          <defs>
            {/* Multi-layer gradient for depth */}
            <linearGradient id="flagGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00a066" stopOpacity="1" />
              <stop offset="50%" stopColor="#008066" stopOpacity="1" />
              <stop offset="100%" stopColor="#004d3d" stopOpacity="1" />
            </linearGradient>
            
            {/* Radial gradient for fabric lighting */}
            <radialGradient id="fabricLight" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.1" />
            </radialGradient>
            
            {/* Shadow for depth */}
            <filter id="flagShadow">
              <feDropShadow dx="3" dy="3" stdDeviation="4" floodOpacity="0.4" floodColor="#000000"/>
            </filter>
            
            {/* Advanced wind displacement - more turbulent */}
            <filter id="windDisplacement">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="5" result="noise" seed="3" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            
            {/* Fabric texture pattern */}
            <filter id="fabricTexture">
              <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            
            {/* Enhanced wave effect for realism */}
            <filter id="waveFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="5" result="noise" seed="2" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          
          {/* Main fabric layer 1 - Base */}
          <rect width="1200" height="800" fill="url(#flagGradient)" filter="url(#windDisplacement)" />
          
          {/* Fabric lighting layer */}
          <rect width="1200" height="800" fill="url(#fabricLight)" opacity="0.8" />
          
          {/* Fabric texture/noise layer */}
          <rect width="1200" height="800" fill="url(#flagGradient)" opacity="0.15" filter="url(#fabricTexture)" />
          
          {/* Shadow/depth layer for realism */}
          <rect width="1200" height="800" fill="url(#flagGradient)" opacity="0.1" filter="url(#waveFilter)" />
          
          {/* Red circle (sun) - realistic with 3D effect */}
          <circle 
            cx="420" 
            cy="400" 
            r="180" 
            fill="#f42a41"
            className="flag-sun"
            filter="url(#flagShadow)"
          />
          
          {/* Sun shine effect - top highlight */}
          <circle 
            cx="380" 
            cy="350" 
            r="60" 
            fill="#ff8a9b"
            opacity="0.6"
            className="flag-sun-glow"
          />
          
          {/* Glow effect for sun - outer ring */}
          <circle 
            cx="420" 
            cy="400" 
            r="210" 
            fill="none"
            stroke="#f42a41"
            strokeWidth="4"
            opacity="0.3"
            className="flag-sun-glow"
          />
          
          {/* Medium glow ring */}
          <circle 
            cx="420" 
            cy="400" 
            r="190" 
            fill="none"
            stroke="#ff6b6b"
            strokeWidth="2"
            opacity="0.25"
            className="flag-sun-glow-medium"
          />
          
          {/* Large subtle outer glow */}
          <circle 
            cx="420" 
            cy="400" 
            r="240" 
            fill="none"
            stroke="#ff8a9b"
            strokeWidth="1"
            opacity="0.2"
            className="flag-sun"
          />
          

        </svg>

        {/* Clean flag without text */}
      </div>
    </div>
  )
}
