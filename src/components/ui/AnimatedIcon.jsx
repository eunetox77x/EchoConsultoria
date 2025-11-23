import React from 'react'

const AnimatedIcon = ({ 
  icon, 
  animation = 'float',
  size = 'md',
  color = 'primary',
  className = '',
  ...props 
}) => {
  const animations = {
    float: 'animate-float',
    bounce: 'animate-bounce-slow',
    pulse: 'animate-pulse',
    spin: 'animate-spin',
    glow: 'animate-glow'
  }
  
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }
  
  const colors = {
    primary: 'text-primary-500',
    secondary: 'text-primary-300',
    accent: 'text-accent',
    white: 'text-white',
    gray: 'text-gray-500'
  }
  
  const classes = `${sizes[size]} ${colors[color]} ${animations[animation]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {icon}
    </div>
  )
}

// Ícones SVG customizados para uso no projeto
export const RocketIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
    <path d="M9.19 6.35c-2.04 2.29-3.44 5.58-3.44 5.58L2 18.28l3.72-3.75s3.29-1.4 5.58-3.44c0 0 3.27-3.27 3.27-3.27L9.19 6.35zM21.7 2.29c-1.17-1.17-3.07-1.17-4.24 0L12 7.76l4.24 4.24 5.46-5.46c1.17-1.18 1.17-3.08 0-4.25z"/>
  </svg>
)

export const ChatIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
  </svg>
)

export const PlayIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
    <path d="M8 5v14l11-7z"/>
  </svg>
)

export const ArrowRightIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
  </svg>
)

export default AnimatedIcon