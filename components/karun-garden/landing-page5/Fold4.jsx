'use client'

import { motion } from 'framer-motion'
import Rectangle from "@/images/karun-garden/landing-page5/Rectangle 9.png"
import check from "@/images/karun-garden/landing-page5/checkw.svg"

export default function Fold4({ solutionData }) {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.3,
        delayChildren: 0.1,
      },
    },
  }

  const contentVariants = {
    hidden: { 
      opacity: 0, 
      x: -60,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const imageVariants = {
    hidden: { 
      opacity: 0, 
      x: 60,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: -30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  }

  const subtitleVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const listItemVariants = {
    hidden: { 
      opacity: 0, 
      x: -30,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const checkIconVariants = {
    hidden: { 
      scale: 0,
      rotate: -90,
      opacity: 0,
    },
    visible: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const valueVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
        delay: 0.1,
      },
    },
  }

  const hoverVariants = {
    hover: {
      x: 5,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  }

  return (
    <section className="bg-[#2F2E75] text-white overflow-hidden relative">
      <div className="container-centered">
        <motion.div 
          className="grid md:grid-cols-2 gap-6 sm:gap-8 p-6 sm:p-10 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Content Side */}
          <motion.div 
            className="space-y-6"
            variants={contentVariants}
          >
            {/* Animated Title */}
            <motion.h2 
              className="text-2xl sm:text-3xl font-bold"
              variants={titleVariants}
            >
              <motion.span 
                className="text-[#F15B26]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {solutionData.sectionTitle.highlight}
              </motion.span>
              <motion.span 
                className="text-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                {solutionData.sectionTitle.normal}
              </motion.span>
            </motion.h2>
            
            {/* Animated Subtitle */}
            <motion.p 
              className="text-lg font-medium opacity-90"
              variants={subtitleVariants}
            >
              {solutionData.subtitle}
            </motion.p>
            
            {/* Animated Investment Data List */}
            <motion.ul 
              className="space-y-3"
              variants={listVariants}
            >
              {solutionData.investmentData.map((data, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-center gap-3 cursor-pointer"
                  variants={listItemVariants}
                  whileHover="hover"
                >
                  <motion.div
                    variants={hoverVariants}
                    className="flex items-center gap-3 w-full"
                  >
                    {/* Animated Check Icon */}
                    <motion.div
                      variants={checkIconVariants}
                      initial="hidden"
                      whileInView="visible"
                      transition={{ delay: index * 0.1 + 0.4 }}
                      viewport={{ once: true }}
                    >
                      <motion.img 
                        src={check.src} 
                        alt="" 
                        className="w-5 h-5"
                        whileHover={{ 
                          scale: 1.2,
                          rotate: 360,
                        }}
                        transition={{ duration: 0.4 }}
                      />
                    </motion.div>
                    
                    {/* Animated Text Content */}
                    <motion.span 
                      className="font-medium"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: index * 0.1 + 0.5 
                      }}
                      viewport={{ once: true }}
                    >
                      {data.label}: 
                    </motion.span>
                    
                    {/* Animated Value */}
                    <motion.span 
                      className="text-[#F15B26] font-bold"
                      variants={valueVariants}
                      initial="hidden"
                      whileInView="visible"
                      transition={{ delay: index * 0.1 + 0.6 }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.05,
                        textShadow: "0 0 10px rgba(241, 91, 38, 0.5)",
                      }}
                    >
                      {data.value}
                    </motion.span>
                  </motion.div>

                  {/* Hover indicator */}
                  <motion.div
                    className="w-0 h-0.5 bg-[#F15B26] absolute right-0"
                    whileHover={{ width: 20 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Image Side */}
          <motion.div
            variants={imageVariants}
          >
            <motion.img 
              src={Rectangle.src} 
              alt="Karun Garden Site" 
              className="w-full h-auto rounded-lg shadow-lg"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </motion.div>

        {/* Background decorative elements */}
        <motion.div
          className="absolute top-20 left-16 w-32 h-32 bg-[#F15B26]/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 120, 240, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-16 w-24 h-24 bg-white/5 rounded-full blur-xl"
          animate={{
            scale: [1, 0.7, 1],
            x: [0, -20, 0],
            y: [0, 15, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
        />

        {/* Floating accent elements */}
        <motion.div
          className="absolute top-1/3 right-1/4 w-4 h-4 bg-[#F15B26]/20 rounded-full"
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        <motion.div
          className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-white/20 rounded-full"
          animate={{
            x: [0, 20, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />
      </div>
    </section>
  )
}