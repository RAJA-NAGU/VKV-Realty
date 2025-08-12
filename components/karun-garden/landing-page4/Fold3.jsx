'use client'

import { motion } from 'framer-motion'

export default function Fold3({ benefitsData }) {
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

  const imageVariants = {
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
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const listItemVariants = {
    hidden: { 
      opacity: 0, 
      x: -30,
      scale: 0.95,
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

  const iconVariants = {
    hidden: { 
      scale: 0,
      rotate: -90,
    },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.5,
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
    <section className="bg-secondary text-white section-centered overflow-hidden">
      <div className="container-centered">
        <motion.div 
          className="grid-centered-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Image Side */}
          <motion.div 
            className="order-2 lg:order-1"
            variants={imageVariants}
          >
            <motion.img 
              src={benefitsData.layoutImage.src} 
              alt="Layout View" 
              className="w-full rounded-xl shadow-2xl object-cover"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
          
          {/* Benefits List */}
          <motion.div 
            className="order-1 lg:order-2 text-center lg:text-left"
            variants={contentVariants}
          >
            {/* Animated Title */}
            <motion.h2 
              className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8"
              variants={titleVariants}
            >
              <motion.span 
                className="text-primary"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {benefitsData.sectionTitle.highlight}
              </motion.span>
              {' '}
              <motion.span 
                className="text-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                {benefitsData.sectionTitle.normal}
              </motion.span>
            </motion.h2>
            
            {/* Animated Benefits List */}
            <motion.ul 
              className="space-y-4 sm:space-y-6 max-w-lg mx-auto lg:mx-0"
              variants={listVariants}
            >
              {benefitsData.benefits.map((benefit, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-start gap-4 text-sm sm:text-base cursor-pointer"
                  variants={listItemVariants}
                  whileHover="hover"
                >
                  <motion.div
                    variants={hoverVariants}
                    className="flex items-start gap-4 w-full"
                  >
                    {/* Animated Icon */}
                    <motion.div
                      variants={iconVariants}
                      className="flex-shrink-0 mt-1"
                    >
                      <motion.img 
                        src={benefitsData.icon.src} 
                        alt="" 
                        className="w-5 h-5"
                        whileHover={{ 
                          rotate: 360,
                          scale: 1.1,
                        }}
                        transition={{ duration: 0.4 }}
                      />
                    </motion.div>
                    
                    {/* Animated Text */}
                    <motion.span 
                      className="leading-relaxed"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: index * 0.1 + 0.5 
                      }}
                      viewport={{ once: true }}
                    >
                      {benefit.text}
                    </motion.span>
                  </motion.div>

                  {/* Hover indicator */}
                  <motion.div
                    className="w-0 h-0.5 bg-primary absolute right-0 top-1/2"
                    whileHover={{ width: 20 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.li>
              ))}
            </motion.ul>

            {/* Optional: Animated decorative element */}
            <motion.div
              className="mt-8 w-16 h-1 bg-primary mx-auto lg:mx-0"
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: 64, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            />
          </motion.div>
        </motion.div>

        {/* Background decorative elements */}
        <motion.div
          className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-20 left-10 w-24 h-24 bg-white/10 rounded-full blur-xl"
          animate={{
            x: [0, 20, 0],
            y: [0, -15, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>
    </section>
  )
}