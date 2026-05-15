import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ScrollReveal,
  ParallaxSection,
  AnimatedCarousel,
  AnimatedButton,
} from '@/components'
import { useReviews } from '@/hooks/useReviews'

// Simple SVG Icons
const ClockIcon = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/><path strokeWidth="2" d="M12 6v6l4 2"/></svg>
const PhoneIcon = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
const MapIcon = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
const StarIcon = ({ filled }: { filled: boolean }) => <svg className={`w-6 h-6 ${filled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
const ChevronDownIcon = () => <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
const ChevronLeftIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
const ChevronRightIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
const ShareIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8m-4-6l-4-4m0 0L8 2m0 0v12"/></svg>

// Animated Nature Background Component
const AnimatedNatureBackground = ({ children, backgroundColor = 'white', variant = 'light' }: { children: React.ReactNode; backgroundColor?: string; variant?: 'light' | 'gradient' | 'dark' }) => {
  const bgStyles = {
    light: 'linear-gradient(180deg, #f9fafb 0%, #f0f9f7 50%, #f9fafb 100%)',
    gradient: 'linear-gradient(135deg, rgba(168, 213, 192, 0.05) 0%, rgba(74, 157, 127, 0.05) 100%)',
    dark: 'linear-gradient(180deg, #f0f9f7 0%, #e8f5f2 50%, #f9fafb 100%)'
  }

  const getLeafPositions = () => {
    const positions = [
      { emoji: '🍃', top: '10%', left: '5%', size: '3rem', duration: 6, delay: 0, yRange: 20, rotate: 10 },
      { emoji: '🌿', top: '30%', right: '8%', size: '2.5rem', duration: 8, delay: 0.2, yRange: 25, rotate: 15 },
      { emoji: '🌱', bottom: '15%', left: '12%', size: '2rem', duration: 7, delay: 0.4, yRange: 15, rotate: 12 },
      { emoji: '🍂', top: '50%', right: '5%', size: '2.5rem', duration: 9, delay: 0.6, yRange: 20, rotate: 10 },
      { emoji: '🌿', bottom: '25%', right: '15%', size: '2rem', duration: 6.5, delay: 0.3, yRange: 18, rotate: 8 },
      { emoji: '🍃', top: '40%', left: '3%', size: '2.5rem', duration: 8.5, delay: 0.5, yRange: 22, rotate: 12 }
    ]
    return positions
  }

  return (
    <section style={{
      padding: '5rem 1rem',
      background: bgStyles[variant],
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Floating nature elements */}
      {getLeafPositions().map((leaf, index) => (
        <motion.div
          key={index}
          style={{
            position: 'absolute',
            top: leaf.top,
            ...(leaf.left ? { left: leaf.left } : { right: leaf.right }),
            fontSize: leaf.size,
            opacity: 0.35,
            pointerEvents: 'none'
          }}
          animate={{
            y: [0, leaf.yRange, 0],
            rotate: [0, leaf.rotate, 0]
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: leaf.delay
          }}
        >
          {leaf.emoji}
        </motion.div>
      ))}

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </div>
    </section>
  )
}

const MangroveForestPark = () => {
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: '',
  })

  const { reviews, averageRating, totalReviews, addReview } = useReviews(
    'Mangrove Forest Park'
  )

  const mangroveImages = [
    '/img/Mangrove-first.png',
    '/img/Mangrove-second.png',
    '/img/Mangrove-third.png',
    '/img/Mangrove-fourth.png',
    '/img/Mangrove-fifth.png',
  ]

  const nearbyAttractions = [
    {
      name: 'Panabo City Center',
      description: 'Shopping and dining hub',
      distance: '5 km away',
    },
    {
      name: 'Island Garden City',
      description: 'Downtown area',
      distance: '10 km away',
    },
    {
      name: 'Banana Plantations',
      description: 'Local agricultural tours',
      distance: '3 km away',
      image: '/img/banana.png',
    },
  ]

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newReview.name.trim() && newReview.comment.trim()) {
      await addReview({
        name: newReview.name,
        rating: newReview.rating,
        comment: newReview.comment,
        location: 'Mangrove Forest Park',
      })
      setNewReview({ name: '', rating: 5, comment: '' })
      setShowReviewForm(false)
    }
  }

  const shareToWhatsApp = () => {
    const text = 'Check out Mangrove Forest Park! https://mangrove-tourist-guide.netlify.app'
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  const shareToFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=https://mangrove-tourist-guide.netlify.app`,
      '_blank'
    )
  }

  const shareToInstagram = () => {
    alert('Share this link on Instagram: https://mangrove-tourist-guide.netlify.app')
  }

  return (
    <div style={{ backgroundColor: 'white' }}>
      {/* Hero Section with Parallax */}
      <ParallaxSection
        backgroundImage={mangroveImages[0]}
        height="h-screen"
        overlay
        overlayOpacity={0.3}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', padding: '1rem', textAlign: 'center', position: 'relative' }}>
          
          {/* Decorative floating elements */}
          <motion.div
            style={{
              position: 'absolute',
              top: '15%',
              left: '10%',
              fontSize: '2.5rem',
              opacity: 0.3
            }}
            animate={{ y: [0, 30, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            🍃
          </motion.div>

          <motion.div
            style={{
              position: 'absolute',
              bottom: '20%',
              right: '8%',
              fontSize: '2rem',
              opacity: 0.25
            }}
            animate={{ y: [0, -30, 0], rotate: [0, -12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          >
            🌿
          </motion.div>

          {/* Subtitle badge */}
          <ScrollReveal direction="up" delay={0.1}>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              style={{
                display: 'inline-block',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                padding: '0.75rem 1.5rem',
                borderRadius: '2rem',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                marginBottom: '2rem'
              }}
            >
              <span style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.875rem', fontWeight: '600', fontFamily: 'var(--font-accent)', letterSpacing: '1px' }}>
                ✨ Welcome to Mangrove Forest Park
              </span>
            </motion.div>
          </ScrollReveal>

          {/* Main title with staggered animation */}
          <ScrollReveal direction="up" delay={0.2}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 style={{
                fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '1rem',
                textShadow: '0 10px 30px rgba(0,0,0,0.4), 2px 2px 4px rgba(0,0,0,0.5)',
                fontFamily: 'var(--font-display)',
                lineHeight: '1.1',
                letterSpacing: '-1px'
              }}>
                Mangrove Forest Park
              </h1>
            </motion.div>
          </ScrollReveal>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{
              height: '3px',
              width: '4rem',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)',
              marginBottom: '2rem'
            }}
          />

          {/* Subtitle with better styling */}
          <ScrollReveal direction="up" delay={0.35}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                color: 'rgba(255, 255, 255, 0.95)',
                marginBottom: '3rem',
                textShadow: '0 4px 15px rgba(0,0,0,0.3)',
                maxWidth: '40rem',
                lineHeight: '1.6',
                fontFamily: 'var(--font-body)',
                fontWeight: '500'
              }}
            >
              Discover the pristine beauty of nature's masterpiece where mangroves thrive and wildlife flourishes
            </motion.p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal direction="up" delay={0.5}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                justifyContent: 'center',
                marginBottom: '3rem'
              }}
            >
            </motion.div>
          </ScrollReveal>

          {/* Enhanced scroll indicator */}
          <ScrollReveal delay={0.7}>
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <span style={{
                fontSize: '0.875rem',
                color: 'rgba(255, 255, 255, 0.7)',
                fontFamily: 'var(--font-accent)',
                letterSpacing: '1px',
                textTransform: 'uppercase'
              }}>
                Scroll to Explore
              </span>
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  color: 'white',
                  fontSize: '1.5rem'
                }}
              >
                <ChevronDownIcon />
              </motion.div>
            </motion.div>
          </ScrollReveal>
        </div>
      </ParallaxSection>

      {/* Animated Nature Transition Section */}
      <section style={{ 
        padding: '4rem 1rem', 
        background: 'linear-gradient(180deg, #f0f9f7 0%, #e8f5f2 50%, #f9fafb 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated floating leaves/nature elements */}
        <motion.div
          style={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            fontSize: '3rem',
            opacity: 0.4
          }}
          animate={{ y: [0, 20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          🍃
        </motion.div>
        
        <motion.div
          style={{
            position: 'absolute',
            top: '30%',
            right: '8%',
            fontSize: '2.5rem',
            opacity: 0.35
          }}
          animate={{ y: [0, -25, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          🌿
        </motion.div>

        <motion.div
          style={{
            position: 'absolute',
            bottom: '15%',
            left: '12%',
            fontSize: '2rem',
            opacity: 0.3
          }}
          animate={{ y: [0, 15, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          🌱
        </motion.div>

        <motion.div
          style={{
            position: 'absolute',
            top: '50%',
            right: '5%',
            fontSize: '2.5rem',
            opacity: 0.35
          }}
          animate={{ y: [0, -20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        >
          🍂
        </motion.div>

        {/* Main animated content */}
        <div style={{ maxWidth: '56rem', margin: '0 auto', position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
              Welcome to Paradise
            </h3>
            <p style={{ fontSize: '1.125rem', color: '#4b5563', fontFamily: 'var(--font-body)', lineHeight: '1.8', marginBottom: '0' }}>
              Step into a world of pristine natural beauty where mangroves thrive and wildlife flourishes
            </p>
          </motion.div>

          {/* Animated wave separator */}
          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
            <motion.div
              animate={{ scaleY: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: '4px',
                height: '20px',
                backgroundColor: '#4a9d7f',
                borderRadius: '2px'
              }}
            />
            <motion.div
              animate={{ scaleY: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
              style={{
                width: '4px',
                height: '20px',
                backgroundColor: '#2d6a3f',
                borderRadius: '2px'
              }}
            />
            <motion.div
              animate={{ scaleY: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
              style={{
                width: '4px',
                height: '20px',
                backgroundColor: '#4a9d7f',
                borderRadius: '2px'
              }}
            />
          </div>
        </div>
      </section>

      {/* EXPLORE MANGROVE Section */}
      <AnimatedNatureBackground variant="gradient">
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <ScrollReveal direction="up">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#4a9d7f', textTransform: 'uppercase', letterSpacing: '2px', fontFamily: 'var(--font-accent)' }}>✨ Explore</span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a472a', marginTop: '0.5rem', fontFamily: 'var(--font-display)' }}>Panabo Mangrove Forest</h2>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: '2rem', borderLeft: '4px solid #4a9d7f' }}>
              <p style={{ fontSize: '1.125rem', color: '#374151', marginBottom: '1rem', lineHeight: '1.8', fontFamily: 'var(--font-body)' }}>
                Panabo Mangrove Forest is a coastal sanctuary in Davao del Norte that serves as both a protected ecological area and a serene public park. It is characterized by its dense vegetation and structured walkways designed for eco-tourism.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>🌿</span>
                  <div>
                    <h4 style={{ fontWeight: 'bold', color: '#1a472a', fontFamily: 'var(--font-accent)', marginBottom: '0.25rem' }}>Peaceful</h4>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Quiet & serene atmosphere</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>📸</span>
                  <div>
                    <h4 style={{ fontWeight: 'bold', color: '#1a472a', fontFamily: 'var(--font-accent)', marginBottom: '0.25rem' }}>Picturesque</h4>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Perfect for photography</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>🚴</span>
                  <div>
                    <h4 style={{ fontWeight: 'bold', color: '#1a472a', fontFamily: 'var(--font-accent)', marginBottom: '0.25rem' }}>Accessible</h4>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Well-maintained walkways</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </AnimatedNatureBackground>

      {/* Info Section */}
      <AnimatedNatureBackground variant="light">
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <ScrollReveal direction="up">
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '2rem', textAlign: 'center', fontFamily: 'var(--font-display)' }}>Park Information</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p style={{ fontSize: '1.125rem', color: '#374151', marginBottom: '2rem', lineHeight: '1.625', fontFamily: 'var(--font-body)' }}>
              Mangrove Forest Park is one of Davao del Norte's hidden gems, offering a
              unique blend of natural beauty and recreational activities. Nestled in
              Panabo, this stunning park features vibrant mangrove ecosystems, cycling
              lanes, and spacious picnic areas perfect for families and nature enthusiasts.
            </p>
          </ScrollReveal>

          {/* Info Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
            {/* Hours */}
            <ScrollReveal direction="left" delay={0.3} stagger staggerIndex={0}>
              <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', padding: '1.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
                <div style={{ color: '#4a9d7f', marginBottom: '1rem' }}>
                  <ClockIcon />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '0.5rem' }}>Hours</h3>
                <p style={{ color: '#374151' }}>Open | Closes 5 PM</p>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>Open daily for visitors</p>
              </div>
            </ScrollReveal>

            {/* Contact */}
            <ScrollReveal direction="left" delay={0.4} stagger staggerIndex={1}>
              <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', padding: '1.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
                <div style={{ color: '#4a9d7f', marginBottom: '1rem' }}>
                  <PhoneIcon />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '0.5rem' }}>Contact</h3>
                <p style={{ color: '#374151' }}>0945 857 6346</p>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>Call for inquiries</p>
              </div>
            </ScrollReveal>

            {/* Address */}
            <ScrollReveal direction="left" delay={0.5} stagger staggerIndex={2}>
              <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', padding: '1.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', gridColumn: 'span 1' }}>
                <div style={{ color: '#4a9d7f', marginBottom: '1rem' }}>
                  <MapIcon />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '0.5rem' }}>Location</h3>
                <p style={{ color: '#374151' }}>7MCJ+W88, Unnamed Road, Panabo,</p>
                <p style={{ color: '#374151' }}>Davao del Norte</p>
              </div>
            </ScrollReveal>
          </div>

          {/* Services */}
          <ScrollReveal direction="up" delay={0.6} className="mt-12">
            <div style={{ backgroundColor: 'rgba(168, 213, 192, 0.1)', border: '2px solid #a8d5c0', borderRadius: '0.5rem', padding: '1.5rem', marginTop: '3rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '1rem' }}>Services</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '1rem', height: '1rem', borderRadius: '50%', backgroundColor: '#4a9d7f' }} />
                  <span style={{ color: '#374151' }}>Picnic Tables</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '1rem', height: '1rem', borderRadius: '50%', backgroundColor: '#4a9d7f' }} />
                  <span style={{ color: '#374151' }}>Cycling Lanes</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </AnimatedNatureBackground>

      {/* Image Carousel Section */}
      <AnimatedNatureBackground variant="light">
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <ScrollReveal direction="up">
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '2rem', textAlign: 'center' }}>Gallery</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2} className="mt-8">
            <AnimatedCarousel images={mangroveImages} autoPlay />
          </ScrollReveal>
        </div>
      </AnimatedNatureBackground>

      {/* Nearby Attractions Section */}
      <AnimatedNatureBackground variant="light">
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <ScrollReveal direction="up">
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '2rem', textAlign: 'center' }}>Nearby Attractions</h2>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
            {nearbyAttractions.map((attraction, index) => (
              <ScrollReveal
                key={index}
                direction="up"
                delay={0.2 + index * 0.1}
                stagger
                staggerIndex={index}
              >
                <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', padding: '1.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', cursor: 'pointer' }}>
                  {attraction.image && (
                    <div style={{ marginBottom: '1rem', height: '10rem', overflow: 'hidden', borderRadius: '0.5rem' }}>
                      <img
                        src={attraction.image}
                        alt={attraction.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  )}
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '0.5rem' }}>
                    {attraction.name}
                  </h3>
                  <p style={{ color: '#4b5563', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                    {attraction.description}
                  </p>
                  <p style={{ color: '#4a9d7f', fontWeight: '600', fontSize: '0.875rem' }}>
                    {attraction.distance}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </AnimatedNatureBackground>

      {/* ABOUT MANGROVE Section - Educational */}
      <AnimatedNatureBackground variant="dark">
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>       <ScrollReveal direction="up">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#4a9d7f', textTransform: 'uppercase', letterSpacing: '2px', fontFamily: 'var(--font-accent)' }}>🌍 Learn</span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a472a', marginTop: '0.5rem', fontFamily: 'var(--font-display)' }}>About Mangroves</h2>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <ScrollReveal direction="left" delay={0.2} stagger staggerIndex={0}>
              <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>What Are Mangroves?</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.8', fontFamily: 'var(--font-body)' }}>
                  Mangroves are trees that grow near the sea and coastal areas. They are uniquely adapted to survive in saltwater environments with their distinctive root systems.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.3} stagger staggerIndex={1}>
              <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>Coastal Protection</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.8', fontFamily: 'var(--font-body)' }}>
                  They protect shorelines from strong waves and storms, acting as natural barriers against erosion and typhoons. These guardians of the coast safeguard entire communities.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.4} stagger staggerIndex={2}>
              <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>Marine Habitat</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.8', fontFamily: 'var(--font-body)' }}>
                  Mangroves serve as a critical habitat for many marine animals such as fish and crabs. They are nurseries for countless species, supporting entire ecosystems.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.5} stagger staggerIndex={3}>
              <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>Economic Support</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.8', fontFamily: 'var(--font-body)' }}>
                  They support people's livelihoods, especially fishermen. Healthy mangrove ecosystems provide sustainable resources for local communities and future generations.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.6}>
            <div style={{ backgroundColor: 'rgba(74, 157, 127, 0.1)', border: '2px solid #4a9d7f', borderRadius: '0.75rem', padding: '2rem', marginTop: '2rem', textAlign: 'center' }}>
              <p style={{ fontSize: '1.125rem', color: '#1a472a', fontFamily: 'var(--font-body)', fontWeight: '500' }}>
                🌿 <strong>We should protect and preserve mangroves</strong> because they are valuable to both humans and the environment.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </AnimatedNatureBackground>

      {/* MAP MANGROVE Section - Enhanced */}
      <AnimatedNatureBackground variant="light">
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <ScrollReveal direction="up">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#4a9d7f', textTransform: 'uppercase', letterSpacing: '2px', fontFamily: 'var(--font-accent)' }}>📍 Location</span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a472a', marginTop: '0.5rem', fontFamily: 'var(--font-display)' }}>Find Us on the Map</h2>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p style={{ textAlign: 'center', fontSize: '1.125rem', color: '#4b5563', marginBottom: '2rem', fontFamily: 'var(--font-body)' }}>
              Located in Panabo, Davao del Norte, our sanctuary is easily accessible and waiting for your visit.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3} className="mt-8">
            <div style={{ borderRadius: '0.75rem', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)', height: '28rem', border: '2px solid #a8d5c0' }}>
              <iframe
                title="Panabo Mangrove Forest Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.723628763644!2d125.68082869999999!3d7.272257214937088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f9453136d0fad1%3A0x9d8d4a7304ece70b!2sPanabo%20Mangrove%20Forest!5e0!3m2!1sen!2sph!4v1778820143538!5m2!1sen!2sph"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.4}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
              <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', fontFamily: 'var(--font-accent)' }}>ADDRESS</p>
                <p style={{ fontSize: '1rem', fontWeight: 'bold', color: '#1a472a', marginTop: '0.5rem', fontFamily: 'var(--font-body)' }}>7MCJ+W88, Panabo, Davao del Norte</p>
              </div>
              <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', fontFamily: 'var(--font-accent)' }}>COORDINATES</p>
                <p style={{ fontSize: '1rem', fontWeight: 'bold', color: '#1a472a', marginTop: '0.5rem', fontFamily: 'var(--font-body)' }}>7.187°N, 125.633°E</p>
              </div>
              <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', fontFamily: 'var(--font-accent)' }}>PHONE</p>
                <p style={{ fontSize: '1rem', fontWeight: 'bold', color: '#1a472a', marginTop: '0.5rem', fontFamily: 'var(--font-body)' }}>0945 857 6346</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </AnimatedNatureBackground>

      {/* Reviews Section */}
      <AnimatedNatureBackground variant="light">
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <ScrollReveal direction="up">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#4a9d7f', textTransform: 'uppercase', letterSpacing: '2px', fontFamily: 'var(--font-accent)' }}>⭐ Reviews</span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a472a', marginTop: '0.5rem', fontFamily: 'var(--font-display)' }}>What Visitors Say</h2>
            </div>
          </ScrollReveal>

          {/* Rating Summary */}
          <ScrollReveal direction="up" delay={0.2}>
            <div style={{ textAlign: 'center', backgroundColor: 'rgba(168, 213, 192, 0.1)', border: '2px solid #a8d5c0', borderRadius: '0.75rem', padding: '2rem', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} filled={i < 4} />
                  ))}
                  <span style={{ marginLeft: '0.5rem', color: '#6b7280', fontSize: '0.875rem' }}>
                    <span style={{ color: '#1a472a', fontWeight: 'bold', fontSize: '1rem' }}>4.4</span> out of 5
                  </span>
                </div>
              </div>
              <p style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '0.5rem' }}>
                4.4
              </p>
              <p style={{ color: '#4b5563', fontSize: '1.125rem' }}>Based on 104 verified reviews from Google</p>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '0.75rem' }}>
                Real reviews from visitors who loved this place
              </p>
            </div>
          </ScrollReveal>

          {/* Add Review Button */}
          <ScrollReveal direction="up" delay={0.3} className="text-center mb-12">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <AnimatedButton
                onClick={() => setShowReviewForm(!showReviewForm)}
                variant="primary"
                size="lg"
              >
                {showReviewForm ? 'Cancel' : 'Share Your Experience'}
              </AnimatedButton>
            </div>
          </ScrollReveal>

          {/* Review Form */}
          {showReviewForm && (
            <ScrollReveal direction="up" delay={0.4}>
              <form onSubmit={handleSubmitReview} style={{ backgroundColor: '#f3f4f6', borderRadius: '0.5rem', padding: '1.5rem', marginBottom: '3rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1a472a', marginBottom: '1.5rem' }}>
                  Write a Review
                </h3>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', color: '#374151', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={newReview.name}
                    onChange={(e) =>
                      setNewReview({ ...newReview, name: e.target.value })
                    }
                    style={{ width: '100%', padding: '0.5rem 1rem', border: '2px solid #d1d5db', borderRadius: '0.5rem', outline: 'none' }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', color: '#374151', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Rating
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() =>
                          setNewReview({ ...newReview, rating: star })
                        }
                        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <StarIcon filled={star <= newReview.rating} />
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', color: '#374151', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Your Review
                  </label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) =>
                      setNewReview({ ...newReview, comment: e.target.value })
                    }
                    style={{ width: '100%', padding: '0.5rem 1rem', border: '2px solid #d1d5db', borderRadius: '0.5rem', outline: 'none', fontFamily: 'inherit' }}
                    rows={4}
                    required
                  />
                </div>

                <AnimatedButton type="submit" variant="primary" size="md">
                  Submit Review
                </AnimatedButton>
              </form>
            </ScrollReveal>
          )}

          {/* Reviews List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {reviews.map((review, index) => (
              <ScrollReveal
                key={review.id}
                direction="up"
                delay={0.3 + index * 0.1}
                stagger
                staggerIndex={index}
              >
                <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', padding: '1.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', borderLeft: '4px solid #4a9d7f' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1a472a' }}>
                      {review.name}
                    </h4>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} filled={i < review.rating} />
                      ))}
                    </div>
                  </div>
                  <p style={{ color: '#374151', marginBottom: '0.5rem' }}>{review.comment}</p>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    {review.timestamp
                      ? new Date(review.timestamp).toLocaleDateString()
                      : ''}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </AnimatedNatureBackground>

      {/* Social Share Section */}
      <section style={{ padding: '5rem 1rem', background: 'linear-gradient(to right, #1a472a, #2d6a3f)', color: 'white', position: 'relative', overflow: 'hidden' }}>
        {/* Animated floating leaves for dark background */}
        <motion.div
          style={{
            position: 'absolute',
            top: '15%',
            left: '5%',
            fontSize: '2.5rem',
            opacity: 0.2
          }}
          animate={{ y: [0, 20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          🍃
        </motion.div>
        
        <motion.div
          style={{
            position: 'absolute',
            bottom: '20%',
            right: '8%',
            fontSize: '2rem',
            opacity: 0.2
          }}
          animate={{ y: [0, -25, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          🌿
        </motion.div>

        <div style={{ maxWidth: '56rem', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <ScrollReveal direction="up">
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>Share Your Visit</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.8)', marginBottom: '3rem' }}>
              Tell your friends and family about this amazing destination!
            </p>
          </ScrollReveal>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <ScrollReveal direction="left" delay={0.3} stagger staggerIndex={0}>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={shareToWhatsApp}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'white', color: '#22c55e', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: '600', border: 'none', cursor: 'pointer' }}
              >
                💬 WhatsApp
              </motion.button>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.4} stagger staggerIndex={1}>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={shareToFacebook}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'white', color: '#2563eb', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: '600', border: 'none', cursor: 'pointer' }}
              >
                f Facebook
              </motion.button>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.5} stagger staggerIndex={2}>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={shareToInstagram}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'white', color: '#ec4899', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: '600', border: 'none', cursor: 'pointer' }}
              >
                📷 Instagram
              </motion.button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#1a472a', color: 'white', padding: '2rem 1rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <p style={{ marginBottom: '0.5rem' }}>&copy; 2024 Mangrove Forest Park Tourist Guide</p>
          <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)' }}>
            Exploring the beauty of Davao del Norte, one visit at a time
          </p>
        </div>
      </footer>
    </div>
  )
}

export default MangroveForestPark