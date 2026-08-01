import React, { forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { clsx } from 'clsx'
import { Loader2 } from 'lucide-react'

type ButtonVariant = 'solar' | 'glass' | 'outline' | 'ghost' | 'danger' | 'blue' | 'green'
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size'> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
  glow?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  solar: 'bg-gradient-to-r from-[#FDB813] to-[#FF8C42] text-[#0F172A] font-bold shadow-[0_4px_20px_rgba(253,184,19,0.4)] hover:shadow-[0_8px_30px_rgba(253,184,19,0.6)]',
  glass: 'bg-white/10 text-white border border-white/20 backdrop-blur-sm hover:bg-white/20 hover:border-[rgba(253,184,19,0.4)]',
  outline: 'bg-transparent border-2 border-[#FDB813] text-[#FDB813] hover:bg-[rgba(253,184,19,0.1)]',
  ghost: 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]',
  danger: 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20',
  blue: 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-bold shadow-[0_4px_20px_rgba(37,99,235,0.4)]',
  green: 'bg-gradient-to-r from-[#10B981] to-[#059669] text-white font-bold shadow-[0_4px_20px_rgba(16,185,129,0.4)]',
}

const sizeStyles: Record<ButtonSize, string> = {
  xs: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  sm: 'px-4 py-2 text-sm rounded-xl gap-2',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-base rounded-xl gap-2.5',
  xl: 'px-8 py-4 text-lg rounded-2xl gap-3',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'solar',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      glow = false,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        whileHover={!disabled && !isLoading ? { scale: 1.02, y: -1 } : {}}
        whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
        disabled={disabled || isLoading}
        className={clsx(
          'relative inline-flex items-center justify-center font-semibold tracking-wide',
          'transition-all duration-300 overflow-hidden',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          glow && variant === 'solar' && 'animate-pulse-glow',
          className
        )}
        {...props}
      >
        {/* Shimmer effect for solar variant */}
        {variant === 'solar' && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 pointer-events-none" />
        )}

        {isLoading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <>
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
export default Button
