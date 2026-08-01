import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        solar: {
          yellow: '#FDB813',
          'yellow-light': '#FFD966',
          'yellow-dark': '#E6A000',
        },
        sky: {
          blue: '#2563EB',
          'blue-light': '#60A5FA',
          'blue-dark': '#1D4ED8',
        },
        accent: {
          green: '#10B981',
          'green-light': '#34D399',
          'green-dark': '#059669',
        },
        brand: {
          bg: '#F8FAFC',
          'dark-bg': '#0F172A',
          text: '#111827',
          'dark-text': '#FFFFFF',
          card: 'rgba(255,255,255,0.08)',
          'card-dark': 'rgba(15,23,42,0.7)',
        },
        glass: {
          white: 'rgba(255,255,255,0.1)',
          dark: 'rgba(15,23,42,0.8)',
          border: 'rgba(255,255,255,0.15)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'card': '24px',
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      backdropBlur: {
        xs: '2px',
        glass: '20px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(255,255,255,0.1)',
        'glass-dark': '0 8px 32px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.05)',
        solar: '0 0 40px rgba(253,184,19,0.3), 0 0 80px rgba(253,184,19,0.1)',
        'solar-lg': '0 0 60px rgba(253,184,19,0.5), 0 0 120px rgba(253,184,19,0.2)',
        blue: '0 0 40px rgba(37,99,235,0.3)',
        green: '0 0 40px rgba(16,185,129,0.3)',
        premium: '0 20px 60px rgba(0,0,0,0.15)',
        'premium-dark': '0 20px 60px rgba(0,0,0,0.5)',
        card: '0 4px 24px rgba(0,0,0,0.08)',
      },
      animation: {
        'gradient-shift': 'gradientShift 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'solar-glow': 'solarGlow 4s ease-in-out infinite',
        'particle': 'particle 20s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-slower': 'spin 40s linear infinite',
        'shimmer': 'shimmer 2s infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'typing': 'typing 2s steps(20) infinite',
        'rotate-y': 'rotateY 10s linear infinite',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(253,184,19,0.2)' },
          '50%': { boxShadow: '0 0 60px rgba(253,184,19,0.6)' },
        },
        solarGlow: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          from: { transform: 'translateY(-20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        scaleIn: {
          from: { transform: 'scale(0.9)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        rotateY: {
          from: { transform: 'rotateY(0deg)' },
          to: { transform: 'rotateY(360deg)' },
        },
        particle: {
          '0%': { transform: 'translate(0,0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translate(var(--tx,100px),var(--ty,-200px)) rotate(360deg)', opacity: '0' },
        },
      },
      backgroundImage: {
        'gradient-solar': 'linear-gradient(135deg, #FDB813, #FF6B35)',
        'gradient-sky': 'linear-gradient(135deg, #2563EB, #7C3AED)',
        'gradient-green': 'linear-gradient(135deg, #10B981, #059669)',
        'gradient-dark': 'linear-gradient(135deg, #0F172A, #1E293B)',
        'gradient-hero': 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
        'shimmer-bg': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [],
}

export default config
