import React from 'react'

interface ProductGraphicProps {
  category: string
  color?: string
  className?: string
}

export const ProductGraphic: React.FC<ProductGraphicProps> = ({ category, color = '#FDB813', className = 'w-32 h-32' }) => {
  if (category === 'solar-panel') {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_10px_25px_rgba(253,184,19,0.25)]">
          <defs>
            <linearGradient id="panelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="50%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="gridGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDB813" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF8C42" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Aluminum Frame */}
          <rect x="20" y="20" width="160" height="160" rx="12" fill="url(#panelGrad)" stroke="#64748B" strokeWidth="4" />
          <rect x="26" y="26" width="148" height="148" rx="8" fill="none" stroke="#FDB813" strokeWidth="1.5" strokeOpacity="0.4" />

          {/* Solar Cells Grid */}
          {[0, 1, 2].map(row => (
            [0, 1, 2].map(col => (
              <rect
                key={`${row}-${col}`}
                x={34 + col * 44}
                y={34 + row * 44}
                width="40"
                height="40"
                rx="4"
                fill="#0F172A"
                stroke="url(#gridGlow)"
                strokeWidth="1.5"
              />
            ))
          ))}

          {/* Busbars */}
          <line x1="20" y1="100" x2="180" y2="100" stroke="#FDB813" strokeWidth="2" strokeDasharray="4 2" />
          <line x1="100" y1="20" x2="100" y2="180" stroke="#FDB813" strokeWidth="2" strokeDasharray="4 2" />

          {/* Corner highlights */}
          <circle cx="34" cy="34" r="3" fill="#FDB813" />
          <circle cx="166" cy="34" r="3" fill="#FDB813" />
          <circle cx="34" cy="166" r="3" fill="#FDB813" />
          <circle cx="166" cy="166" r="3" fill="#FDB813" />
        </svg>
      </div>
    )
  }

  if (category === 'inverter') {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_10px_25px_rgba(37,99,235,0.25)]">
          <defs>
            <linearGradient id="invGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          {/* Main Body */}
          <rect x="35" y="25" width="130" height="150" rx="16" fill="url(#invGrad)" stroke="#2563EB" strokeWidth="3" />
          {/* Top Cooling Fins */}
          <line x1="50" y1="20" x2="150" y2="20" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <line x1="60" y1="15" x2="140" y2="15" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
          {/* Screen */}
          <rect x="55" y="45" width="90" height="50" rx="8" fill="#020617" stroke="#3B82F6" strokeWidth="1.5" />
          <text x="100" y="68" textAnchor="middle" fill="#60A5FA" fontSize="12" fontWeight="bold" fontFamily="monospace">99.8% EFF</text>
          <text x="100" y="84" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">5.00 kW</text>
          {/* Status LEDs */}
          <circle cx="65" cy="115" r="4" fill="#10B981" />
          <circle cx="85" cy="115" r="4" fill="#FDB813" />
          <circle cx="105" cy="115" r="4" fill="#3B82F6" />
          {/* Dial */}
          <circle cx="140" cy="120" r="14" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
          <line x1="140" y1="120" x2="148" y2="114" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  if (category === 'battery') {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_10px_25px_rgba(16,185,129,0.25)]">
          <defs>
            <linearGradient id="batGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="chargeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          {/* Terminals */}
          <rect x="70" y="20" width="20" height="12" rx="3" fill="#EF4444" />
          <rect x="110" y="20" width="20" height="12" rx="3" fill="#3B82F6" />
          {/* Battery Body */}
          <rect x="40" y="32" width="120" height="145" rx="16" fill="url(#batGrad)" stroke="#10B981" strokeWidth="3" />
          {/* Charge Indicator Bars */}
          <rect x="55" y="50" width="90" height="20" rx="4" fill="url(#chargeGrad)" />
          <rect x="55" y="76" width="90" height="20" rx="4" fill="url(#chargeGrad)" />
          <rect x="55" y="102" width="90" height="20" rx="4" fill="url(#chargeGrad)" />
          <rect x="55" y="128" width="90" height="20" rx="4" fill="url(#chargeGrad)" opacity="0.4" />
          {/* Lightning Bolt */}
          <path d="M104 65 L94 85 L102 85 L96 105 L110 82 L100 82 Z" fill="#FDB813" />
        </svg>
      </div>
    )
  }

  // Complete system default
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_10px_25px_rgba(253,184,19,0.3)]">
        <circle cx="100" cy="100" r="70" fill="#0F172A" stroke="#FDB813" strokeWidth="3" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="6 4" />
        <path d="M100 45 L100 155 M45 100 L155 100" stroke="#10B981" strokeWidth="2" />
        <circle cx="100" cy="100" r="16" fill="#FDB813" />
      </svg>
    </div>
  )
}
