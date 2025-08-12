'use client'

import { motion } from 'framer-motion'
import illustration from '@/images/karun-garden/landing-page5/illustration.svg'

export default function Fold3({ agitationData }) {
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

  const imageVariants = {
    hidden: { 
      opacity: 0, 
      x: -60,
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

  const contentVariants = {
    hidden: { 
      opacity: 0, 
      x: 60,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.2,
        delayChildren: 0.2,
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

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const listItemVariants = {
    hidden: { 
      opacity: 0, 
      x: -20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const bulletVariants = {
    hidden: { 
      scale: 0,
      opacity: 0,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  }

  const descriptionVariants = {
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
    <section className="p-10 overflow-hidden relative">
      <div className="container-centered">
        <motion.div 
          className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Image Side */}
          <motion.div
            variants={imageVariants}
          >
            <motion.img 
              src={illustration.src} 
              alt="Investment Cartoon" 
              className="w-full h-auto"
              whileHover={{ 
                scale: 1.02,
                rotate: 1,
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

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
                {agitationData.sectionTitle.highlight}
              </motion.span>
              {' '}
              <motion.span 
                className="text-[#2F2E75]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                {agitationData.sectionTitle.normal}
              </motion.span>
            </motion.h2>
            
            {/* Animated Pain Points List */}
            <motion.ul 
              className="space-y-3 text-[#253344]"
              variants={listVariants}
            >
              {agitationData.painPoints.map((point, index) => (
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
                    {/* Animated Bullet */}
                    <motion.div 
                      className="w-2 h-2 bg-[#F15B26] rounded-full"
                      variants={bulletVariants}
                      initial="hidden"
                      whileInView="visible"
                      transition={{ delay: index * 0.1 + 0.4 }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.3,
                        boxShadow: "0 0 15px rgba(241, 91, 38, 0.5)",
                      }}
                    />
                    
                    {/* Animated Text */}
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
                      {point}
                    </motion.span>
                  </motion.div>

                  {/* Hover indicator */}
                  <motion.div
                    className="w-0 h-0.5 bg-[#F15B26] absolute right-0"
                    whileHover={{ width: 15 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.li>
              ))}
            </motion.ul>
            
            {/* Animated Description */}
            <motion.p 
              className="font-semibold text-[#2F2E75] leading-relaxed"
              variants={descriptionVariants}
            >
              {agitationData.description}
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Background decorative elements */}
        <motion.div
          className="absolute top-16 right-16 w-24 h-24 bg-[#F15B26]/5 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-16 left-16 w-20 h-20 bg-[#2F2E75]/5 rounded-full blur-xl"
          animate={{
            scale: [1, 0.7, 1],
            x: [0, 25, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
        />

        {/* Floating accent elements */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-3 h-3 bg-[#F15B26]/30 rounded-full"
          animate={{
            y: [0, -15, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </section>
  )
}