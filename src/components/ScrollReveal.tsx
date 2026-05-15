import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  distance?: number
  className?: string
  stagger?: boolean
  staggerIndex?: number
}

export const ScrollReveal = ({
  children,
  delay = 0,
  duration = 0.8,
  direction = 'up',
  distance = 30,
  className = '',
  stagger = false,
  staggerIndex = 0,
}: ScrollRevealProps) => {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  const initialPos: Record<string, number> = {
    up: distance,
    down: -distance,
    left: distance,
    right: -distance,
  }

  const variants = {
    hidden: {
      opacity: 0,
      [direction === 'up' || direction === 'down' ? 'y' : 'x']:
        initialPos[direction],
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration,
        delay: stagger ? delay + staggerIndex * 0.1 : delay,
        ease: 'easeOut',
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  )
}