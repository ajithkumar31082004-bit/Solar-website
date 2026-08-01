import React from 'react'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

const LoadingSpinner: React.FC<{ fullScreen?: boolean }> = ({ fullScreen = true }) => {
  return (
    <div className={`flex items-center justify-center ${fullScreen ? 'min-h-screen' : 'py-20'} bg-[var(--bg-primary)]`}>
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          {/* Outer ring */}
          <div className="w-16 h-16 rounded-full border-2 border-[#FDB813]/20 animate-spin border-t-[#FDB813]" />
          {/* Inner glow icon */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FDB813, #FF8C42)' }}>
              <Zap size={16} className="text-[#0F172A]" fill="#0F172A" />
            </div>
          </motion.div>
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-[var(--text-secondary)]">Loading SolarTech</p>
          <div className="flex items-center gap-1 justify-center mt-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                className="w-1.5 h-1.5 rounded-full bg-[#FDB813]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingSpinner
