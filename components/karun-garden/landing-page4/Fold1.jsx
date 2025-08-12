'use client'

import { motion } from 'framer-motion'
import { Link } from 'lucide-react'

export default function Fold1({ heroData }) {
  const handleBookVisit = () => {
    window.open('tel:+91-8778899100', '_blank')
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const slideUpVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1], // Custom easing
      },
    },
  }

  const headingVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const buttonVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    tap: {
      scale: 0.98,
    },
  }

  return (
    <section 
      className="relative text-white bg-cover bg-center section-centered overflow-hidden"
      style={{ backgroundImage: `url('${heroData.heroImage.src}')` }}
    >
      {/* Enhanced gradient overlay with animation */}
      <motion.div 
        className="absolute inset-0 bg-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      
      <div className="container-centered relative z-10">
        <div className="flex items-center justify-center min-h-[80vh]">
          {/* Content Side */}
          <motion.div 
            className="text-center lg:text-left space-y-6 lg:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Main Heading */}
            <motion.h1 
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
              variants={slideUpVariants}
            >
              <motion.span 
                className="block text-primary drop-shadow-lg mb-2 sm:mb-4"
                variants={headingVariants}
              >
                {heroData.mainHeading.highlight}
              </motion.span>
              <motion.span 
                className="block text-white drop-shadow-lg"
                variants={headingVariants}
              >
                {heroData.mainHeading.normal}
              </motion.span>
            </motion.h1>
            
            {/* Description Content */}
            <motion.div 
              className="max-w-2xl mx-auto lg:mx-0 space-y-4"
              variants={fadeInVariants}
            >
              <motion.p 
                className="text-base sm:text-lg lg:text-xl text-white leading-relaxed drop-shadow-md font-medium"
                variants={fadeInVariants}
              >
                {heroData.subheading}
              </motion.p>
              
              <motion.p 
                className="text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed drop-shadow-md"
                variants={fadeInVariants}
              >
                Karun Garden understands young professionals - that's why we offer the most affordable path to property ownership with complete support.
              </motion.p>
            </motion.div>

            {/* CTA Button */}
            <motion.div 
              className="flex justify-center lg:justify-start"
              variants={fadeInVariants}
            >
              <motion.button
                href="tel:+91-8778899100"
								onClick={() => window.centilio_connector_init.submit_call()}
                className="bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 sm:px-12 rounded-full shadow-2xl text-base sm:text-lg"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"

              >
                {heroData.ctaButtonText}
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Optional: Floating particles/elements for extra visual appeal */}
      <motion.div
        className="absolute top-20 left-10 w-2 h-2 bg-primary/30 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-32 right-16 w-3 h-3 bg-white/20 rounded-full"
        animate={{
          y: [0, 15, 0],
          x: [0, 10, 0],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </section>
  )
}