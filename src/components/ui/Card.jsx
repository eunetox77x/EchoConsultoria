import React from 'react'
import { useInView } from '../../hooks'

const Card = ({ 
  children, 
  className = '', 
  variant = 'default',
  hover = true,
  animate = true,
  delay = 0,
  ...props 
}) => {
  const { elementRef, hasBeenInView } = useInView()
  
  const baseClasses = 'rounded-xl transition-all duration-300'
  
  const variants = {
    default: 'bg-white dark:bg-dark-800 shadow-lg border border-gray-100 dark:border-gray-700',
    glass: 'backdrop-blur-md bg-white/10 dark:bg-dark-800/20 border border-white/20 dark:border-gray-600/30 shadow-xl',
    gradient: 'bg-gradient-to-br from-white to-gray-50 dark:from-dark-800 dark:to-dark-900 shadow-lg border border-gray-100 dark:border-gray-700',
    elevated: 'bg-white dark:bg-dark-800 shadow-2xl border border-gray-100 dark:border-gray-700'
  }
  
  const hoverEffects = hover ? 'hover:shadow-2xl hover:-translate-y-2 hover:scale-105' : ''
  const animationClasses = animate ? `transform transition-all duration-700 ${hasBeenInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}` : ''
  
  const classes = `${baseClasses} ${variants[variant]} ${hoverEffects} ${animationClasses} ${className}`
  
  const style = delay > 0 ? { transitionDelay: `${delay}ms` } : {}
  
  return (
    <div 
      ref={elementRef}
      className={classes} 
      style={style}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card