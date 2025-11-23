import { useState, useEffect } from 'react'

export const useCarousel = (totalItems, itemsPerView = { mobile: 1, tablet: 2, desktop: 3 }) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024)

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getCurrentItemsPerView = () => {
    if (windowWidth < 768) return itemsPerView.mobile
    if (windowWidth < 1024) return itemsPerView.tablet
    return itemsPerView.desktop
  }

  const maxSlide = Math.max(0, totalItems - getCurrentItemsPerView())

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0))
  }

  const goToSlide = (index) => {
    setCurrentSlide(Math.min(Math.max(index, 0), maxSlide))
  }

  const getTranslateX = () => {
    const cardWidth = windowWidth < 768 ? 384 : windowWidth < 1024 ? 320 : 320
    const gap = 24 // 6 * 4px (gap-6)
    return currentSlide * (cardWidth + gap)
  }

  return {
    currentSlide,
    maxSlide,
    nextSlide,
    prevSlide,
    goToSlide,
    getTranslateX,
    itemsPerView: getCurrentItemsPerView()
  }
}