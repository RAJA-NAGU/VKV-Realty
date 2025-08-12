'use client'

import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import page5hero from "../../../images/karun-garden/landing-page5/page5hero.jpg"

export default function Fold1({ heroData }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleBookVisit = () => {
    window.centilio_connector_init.submit_call()
    window.open('tel:+91-8778899100', '_self')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section 
      ref={sectionRef}
      className="relative section-centered overflow-hidden p-0"
    >
      <div className="container-centered">
        <div className="grid-centered-2 min-h-[80vh]">
          {/* Content Side */}
          <motion.div 
            className="text-center lg:text-left space-y-6 lg:space-y-8 z-10"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                <span className="text-[#F15B26] block mb-2">
                  {heroData.mainHeading.highlight}
                </span>
                <span className="text-[#2F2E75] block">
                  {heroData.mainHeading.normal}
                </span>
              </h1>
            </motion.div>
            
            <motion.div variants={itemVariants} className="max-w-2xl mx-auto lg:mx-0 space-y-4">
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#2F2E75] leading-relaxed">
                {heroData.subheading}
              </p>
              
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {heroData.description}
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start">
              <motion.button
                onClick={handleBookVisit}
                className="bg-[#F15B26] text-white px-8 sm:px-12 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg shadow-2xl relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                // onClick={() => window.centilio_connector_init.submit_call()} 
              >
                <span className="relative z-10 flex items-center gap-3">
                  <i className="fas fa-calendar-check"></i>
                  {heroData.ctaButtonText}
                </span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Image Side with Key Points */}
          <motion.div 
            className="relative order-first lg:order-last"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {!imageLoaded && (
                <div className="w-full h-[300px] lg:h-[400px] bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <img src={page5hero.src} alt="" />
                </div>
              )}
            </div>
            
            {/* Key Points Cards */}
            <div className="absolute transform -translate-y-1/2 top-1/2 -left-6 space-y-3">
              {(heroData.keyPoints || [
                { label: "Start at ₹3.5L/Cent", icon: "fas fa-check-circle" },
                { label: "7-8% Annual Appreciation", icon: "fas fa-chart-line" },
                { label: "Limited Inventory", icon: "fas fa-clock" }
              ]).map((point, index) => (
                <motion.div
                  key={index}
                  className="bg-[#2F2E75] text-white px-4 py-3 rounded-xl text-sm font-medium shadow-lg backdrop-blur-sm border border-white/10"
                  initial={{ opacity: 0, x: 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                  transition={{ delay: 0.8 + (index * 0.2) }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-3">
                    <i className={`${point.icon} text-[#F15B26] text-lg`}></i>
                    <span className="font-bold">{point.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
