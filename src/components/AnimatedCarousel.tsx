import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface AnimatedCarouselProps {
  images: string[]
  autoPlay?: boolean
  autoPlayInterval?: number
  className?: string
}

export const AnimatedCarousel = ({
  images,
  autoPlay = true,
  autoPlayInterval = 4000,
  className = '',
}: AnimatedCarouselProps) => {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null)

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrent((prev) => (prev + newDirection + images.length) % images.length)
  }

  // Auto-play logic
  const startAutoPlay = () => {
    if (autoPlay && !isHovering) {
      autoPlayTimer.current = setTimeout(() => {
        paginate(1)
      }, autoPlayInterval)
    }
  }

  const stopAutoPlay = () => {
    if (autoPlayTimer.current) {
      clearTimeout(autoPlayTimer.current)
    }
  }

  // Reset auto-play on current change
  const resetAutoPlay = () => {
    stopAutoPlay()
    startAutoPlay()
  }

  const handlePrev = () => {
    paginate(-1)
    resetAutoPlay()
  }

  const handleNext = () => {
    paginate(1)
    resetAutoPlay()
  }

  const handleMouseEnter = () => {
    setIsHovering(true)
    stopAutoPlay()
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    resetAutoPlay()
  }

  return (
    <div
      className={`relative w-full bg-gradient-to-b from-gray-50 to-gray-100 rounded-lg overflow-hidden shadow-lg ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        aspectRatio: '16 / 10',
        maxHeight: '500px'
      }}
    >
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 },
          }}
          className="absolute w-full h-full object-contain"
          alt={`slide-${current}`}
        />
      </AnimatePresence>

      {/* Navigation buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {images.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              setDirection(index > current ? 1 : -1)
              setCurrent(index)
              resetAutoPlay()
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/75 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}