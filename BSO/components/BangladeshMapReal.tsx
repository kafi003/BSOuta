'use client'

import { useRef, useState } from 'react'

export default function BangladeshMapReal() {
  const [tooltip, setTooltip] = useState({ show: false, text: '', x: 0, y: 0 })
  const frameRef = useRef<HTMLDivElement>(null)

  // City coordinates matching the overlay SVG viewBox (0 0 1000 700)
  const cities = [
    { id: 'dhaka', x: 430, y: 310, name: 'Dhaka — ঢাকা' },
    { id: 'chattogram', x: 730, y: 430, name: 'Chattogram — চট্টগ্রাম' },
    { id: 'sylhet', x: 640, y: 200, name: 'Sylhet — সিলেট' },
    { id: 'khulna', x: 350, y: 440, name: 'Khulna — খুলনা' },
    { id: 'rajshahi', x: 210, y: 280, name: 'Rajshahi — রাজশাহী' }
  ]

  const showTooltip = (e: React.MouseEvent, cityName: string) => {
    const rect = frameRef.current?.getBoundingClientRect()
    if (rect) {
      const left = Math.max(60, Math.min(rect.width - 60, e.clientX - rect.left))
      const top = Math.max(40, Math.min(rect.height - 20, e.clientY - rect.top))
      setTooltip({
        show: true,
        text: cityName,
        x: left,
        y: top
      })
    }
  }

  const moveTooltip = (e: React.MouseEvent) => {
    const rect = frameRef.current?.getBoundingClientRect()
    if (rect && tooltip.show) {
      const left = Math.max(60, Math.min(rect.width - 60, e.clientX - rect.left))
      const top = Math.max(40, Math.min(rect.height - 20, e.clientY - rect.top))
      setTooltip(prev => ({ ...prev, x: left, y: top }))
    }
  }

  const hideTooltip = () => {
    setTooltip({ show: false, text: '', x: 0, y: 0 })
  }

  return (
    <div 
      ref={frameRef}
      className="relative rounded-xl overflow-hidden bg-white shadow-[0_18px_50px_rgba(0,90,60,0.08)] border-4 border-[#006a4e]"
    >
      {/* Accurate map from Wikimedia Commons */}
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Map_of_Bangladesh-en.svg"
        alt="Map of Bangladesh (accurate)"
        className="block w-full h-auto"
      />
      
      {/* Overlay SVG with rivers and city markers */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1000 700" 
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Animated rivers */}
        <path 
          className="river-path"
          d="M210 140 C260 170, 320 220, 370 245 C425 275 480 310 520 330 C580 360 650 380 690 420" 
          fill="none"
          stroke="#00d07a"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path 
          className="river-path"
          d="M360 110 C392 150 440 178 480 210" 
          fill="none"
          stroke="#00d07a"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path 
          className="river-path"
          d="M150 210 C198 240 246 261 300 280" 
          fill="none"
          stroke="#00d07a"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* City markers with pulsing rings */}
        {cities.map((city) => (
          <g 
            key={city.id}
            transform={`translate(${city.x},${city.y})`}
            className="city-marker pointer-events-auto cursor-pointer"
            onMouseEnter={(e) => showTooltip(e, city.name)}
            onMouseMove={moveTooltip}
            onMouseLeave={hideTooltip}
          >
            <circle 
              className="pulse-ring"
              cx="0" 
              cy="0" 
              r="16"
              fill="none"
              stroke="rgba(244,42,65,0.2)"
              strokeWidth="3"
            />
            <circle 
              className="city-dot hover:scale-125 transition-transform"
              cx="0" 
              cy="0" 
              r="9" 
              fill="#f42a41" 
              stroke="#fff" 
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>

      {/* Tooltip */}
      {tooltip.show && (
        <div
          className="absolute bg-gradient-to-r from-[#f42a41] to-[#006a4e] text-white px-3 py-2 rounded-lg font-bold text-sm pointer-events-none z-30 shadow-[0_12px_30px_rgba(0,0,0,0.25)] whitespace-nowrap -translate-x-1/2 -translate-y-full"
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
            marginTop: '-40px'
          }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  )
}
