import { useMotionValue, useTransform, useScroll, motion } from 'framer-motion'
import { useRef } from 'react'

interface ParallaxSectionProps {
  children: React.ReactNode
  backgroundImage?: string
  speed?: number
  height?: string
  className?: string
  overlay?: boolean
  overlayOpacity?: number
}

export const ParallaxSection = ({
  children,
  backgroundImage,
  speed = 0.5,
  height = 'h-screen',
  className = '',
  overlay = true,
  overlayOpacity = 0.4,
}: ParallaxSectionProps) => {
  const ref = useRef(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1000], [0, 1000 * speed])

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden ${height} ${className}`}
    >
      {backgroundImage && (
        <>
          <motion.div
            style={{ y }}
            className="absolute inset-0"
          >
            <img
              src={backgroundImage}
              alt="parallax background"
              className="w-full h-full object-cover"
            />
          </motion.div>
          {overlay && (
            <div
              className="absolute inset-0 bg-black"
              style={{ opacity: overlayOpacity }}
            />
          )}
        </>
      )}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  )
}