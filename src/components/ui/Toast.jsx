import React, { useEffect } from 'react'
import { CheckCircle, XCircle, X } from 'lucide-react'

const Toast = ({ 
  type = 'success', 
  title, 
  message, 
  isVisible, 
  onClose, 
  duration = 5000 
}) => {
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  if (!isVisible) return null

  const config = {
    success: {
      icon: CheckCircle,
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800',
      iconColor: 'text-green-600 dark:text-green-400',
      titleColor: 'text-green-900 dark:text-green-100',
      messageColor: 'text-green-700 dark:text-green-200'
    },
    error: {
      icon: XCircle,
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800',
      iconColor: 'text-red-600 dark:text-red-400',
      titleColor: 'text-red-900 dark:text-red-100',
      messageColor: 'text-red-700 dark:text-red-200'
    }
  }

  const { icon: Icon, bgColor, borderColor, iconColor, titleColor, messageColor } = config[type]

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[10000]" onClick={onClose} />
      
      {/* Toast */}
      <div className="fixed top-4 right-4 z-[10001] max-w-md w-full mx-4 sm:mx-0">
        <div className={`
          ${bgColor} ${borderColor} border rounded-2xl shadow-2xl p-4 
          transform transition-all duration-500 ease-out
          ${isVisible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-full opacity-0 scale-95'}
        `}>
          <div className="flex items-start gap-3">
            <Icon className={`w-6 h-6 ${iconColor} flex-shrink-0 mt-0.5`} />
            
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold text-sm ${titleColor} mb-1`}>
                {title}
              </h3>
              <p className={`text-sm ${messageColor} leading-relaxed`}>
                {message}
              </p>
            </div>
            
            <button
              onClick={onClose}
              className={`${iconColor} hover:bg-black/10 rounded-full p-1 transition-colors flex-shrink-0`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {/* Progress bar */}
          <div className="mt-3 w-full bg-black/10 rounded-full h-1">
            <div 
              className={`h-1 rounded-full ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}
              style={{
                animation: `shrink ${duration}ms linear`,
                transformOrigin: 'left'
              }}
            />
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes shrink {
          from {
            transform: scaleX(1);
          }
          to {
            transform: scaleX(0);
          }
        }
      `}</style>
    </>
  )
}

export default Toast