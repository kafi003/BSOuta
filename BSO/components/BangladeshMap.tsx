'use client'

import { useRef, useState } from 'react'

export default function BangladeshMap() {
  const [tooltip, setTooltip] = useState({ show: false, text: '', x: 0, y: 0 })
  const frameRef = useRef<HTMLDivElement>(null)

  const cities = [
    { id: 'dhaka', x: 256, y: 246, name: 'Dhaka', bengali: 'ঢাকা' },
    { id: 'chittagong', x: 340, y: 310, name: 'Chittagong', bengali: 'চট্টগ্রাম' },
    { id: 'sylhet', x: 310, y: 180, name: 'Sylhet', bengali: 'সিলেট' },
    { id: 'khulna', x: 180, y: 300, name: 'Khulna', bengali: 'খুলনা' },
    { id: 'rajshahi', x: 170, y: 190, name: 'Rajshahi', bengali: 'রাজশাহী' },
    { id: 'rangpur', x: 170, y: 100, name: 'Rangpur', bengali: 'রংপুর' },
    { id: 'mymensingh', x: 270, y: 170, name: 'Mymensingh', bengali: 'ময়মনসিংহ' },
    { id: 'barisal', x: 255, y: 340, name: 'Barisal', bengali: 'বরিশাল' }
  ]

  const showTooltip = (e: React.MouseEvent, city: any) => {
    const rect = frameRef.current?.getBoundingClientRect()
    if (rect) {
      const left = Math.max(80, Math.min(rect.width - 80, e.clientX - rect.left))
      const top = Math.max(50, Math.min(rect.height - 30, e.clientY - rect.top))
      setTooltip({
        show: true,
        text: `${city.name}\n${city.bengali}`,
        x: left,
        y: top
      })
    }
  }

  const moveTooltip = (e: React.MouseEvent) => {
    const rect = frameRef.current?.getBoundingClientRect()
    if (rect && tooltip.show) {
      const left = Math.max(80, Math.min(rect.width - 80, e.clientX - rect.left))
      const top = Math.max(50, Math.min(rect.height - 30, e.clientY - rect.top))
      setTooltip(prev => ({ ...prev, x: left, y: top }))
    }
  }

  const hideTooltip = () => {
    setTooltip({ show: false, text: '', x: 0, y: 0 })
  }

  return (
    <div 
      ref={frameRef}
      className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-br from-white to-slate-50 shadow-2xl border-4 border-[#006a4e]"
    >
      <svg 
        viewBox="0 0 512 512"
        className="w-full h-auto block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="512" height="512" fill="#e8f5f0" />
        
        {/* Rivers */}
        <g opacity="0.3">
          <path d="M256 100 Q280 150, 270 200 Q260 250, 250 300" stroke="#0066cc" strokeWidth="2" fill="none" />
          <path d="M200 200 Q230 220, 256 246" stroke="#0066cc" strokeWidth="1.5" fill="none" />
          <path d="M300 200 Q280 230, 270 260" stroke="#0066cc" strokeWidth="1.5" fill="none" />
        </g>

        {/* Bangladesh boundary */}
        <path 
          d="M 150 80 L 180 75 L 200 85 L 210 100 L 220 110 L 230 105 L 250 95 L 270 100 L 290 90 L 310 95 L 330 85 L 350 90 L 370 80 L 385 95 L 395 115 L 400 140 L 405 165 L 410 190 L 415 220 L 420 250 L 425 280 L 428 310 L 430 340 L 428 360 L 425 375 L 420 385 L 410 390 L 390 392 L 370 395 L 350 398 L 330 400 L 310 402 L 290 403 L 270 405 L 250 406 L 230 405 L 210 404 L 190 406 L 170 408 L 150 407 L 130 405 L 110 403 L 90 400 L 85 380 L 82 360 L 80 340 L 78 320 L 76 300 L 75 280 L 74 260 L 73 240 L 72 220 L 71 200 L 70 180 L 69 160 L 68 140 L 67 120 L 66 100 L 100 85 Z"
          fill="#006a4e"
          stroke="#034a34"
          strokeWidth="1.5"
        />

        {/* District boundaries */}
        <g opacity="0.15" stroke="#034a34" strokeWidth="0.5" fill="none">
          <line x1="170" y1="100" x2="170" y2="400" />
          <line x1="220" y1="100" x2="220" y2="400" />
          <line x1="280" y1="100" x2="280" y2="400" />
          <line x1="330" y1="100" x2="330" y2="400" />
          <line x1="90" y1="150" x2="420" y2="150" />
          <line x1="90" y1="250" x2="420" y2="250" />
          <line x1="90" y1="350" x2="420" y2="350" />
        </g>

        {/* City markers */}
        {cities.map((city) => (
          <g 
            key={city.id}
            transform={`translate(${city.x},${city.y})`}
            onMouseEnter={(e) => showTooltip(e, city)}
            onMouseMove={moveTooltip}
            onMouseLeave={hideTooltip}
            className="cursor-pointer"
          >
            <circle cx="0" cy="0" r="24" fill="none" stroke="rgba(244,42,65,0.2)" strokeWidth="2" style={{ animation: 'pulseRing 3s ease-in-out infinite' }} />
            <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(244,42,65,0.4)" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="6" fill="#f42a41" stroke="#fff" strokeWidth="2" style={{ filter: 'drop-shadow(0 2px 8px rgba(244,42,65,0.6))' }} />
          </g>
        ))}
      </svg>

      {/* Tooltip */}
      {tooltip.show && (
        <div
          className="absolute bg-gradient-to-r from-[#006a4e] to-[#f42a41] text-white px-4 py-3 rounded-xl font-bold text-sm pointer-events-none z-30 shadow-xl"
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
            transform: 'translate(-50%, -140%)',
            whiteSpace: 'pre-wrap',
            lineHeight: '1.4'
          }}
        >
          {tooltip.text}
        </div>
      )}

      <style jsx>{`
        @keyframes pulseRing {
          0% { transform: scale(0.8); opacity: 0.8; }
          50% { transform: scale(1.6); opacity: 0.2; }
          100% { transform: scale(0.8); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
