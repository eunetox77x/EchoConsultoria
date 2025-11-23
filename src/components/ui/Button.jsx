import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  icon,
  iconPosition = 'left',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
  
  const variants = {
    primary: 'text-white bg-gradient-to-r from-primary-500 to-primary-700 hover:from-primary-600 hover:to-primary-800 focus:ring-primary-500 dark:focus:ring-offset-dark-900 shadow-lg hover:shadow-xl',
    secondary: 'text-primary-600 dark:text-primary-400 bg-white dark:bg-dark-700 border-2 border-primary-500 dark:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950 focus:ring-primary-500 dark:focus:ring-offset-dark-900',
    outline: 'text-primary-600 dark:text-primary-400 bg-transparent border border-primary-500 dark:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950 focus:ring-primary-500 dark:focus:ring-offset-dark-900',
    ghost: 'text-primary-600 dark:text-primary-400 bg-transparent hover:bg-primary-50 dark:hover:bg-primary-950 focus:ring-primary-500 dark:focus:ring-offset-dark-900',
    accent: 'text-white bg-gradient-to-r from-accent to-emerald-600 hover:from-emerald-500 hover:to-emerald-700 focus:ring-accent dark:focus:ring-offset-dark-900 shadow-lg hover:shadow-xl'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-3'
  }
  
  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`
  
  return (
    <button className={classes} {...props}>
      {icon && iconPosition === 'left' && (
        <span className={`${iconSizes[size]} flex-shrink-0`}>
          {icon}
        </span>
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <span className={`${iconSizes[size]} flex-shrink-0`}>
          {icon}
        </span>
      )}
    </button>
  )
}

export default Button