'use client'

import { motion } from 'framer-motion'

export default function Fold2({ featuresData }) {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: -30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const iconVariants = {
    hover: {
      scale: 1.1,
      rotate: [0, -5, 5, 0],
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  }

  const cardHoverVariants = {
    hover: {
      y: -8,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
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
    <section className="bg-white section-centered overflow-hidden">
      <div className="container-centered text-center">
        {/* Animated Section Title */}
        <motion.h2 
          className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-12 sm:mb-16"
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.span 
            className="text-primary"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {featuresData.sectionTitle.highlight}
          </motion.span>
          {' '}
          <motion.span 
            className="text-secondary"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {featuresData.sectionTitle.normal}
          </motion.span>
        </motion.h2>
        
        {/* Animated Features Grid */}
        <motion.div 
          className="grid-centered-3 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {featuresData.features.map((feature, index) => (
            <motion.div 
              key={index}
              className="card-centered group cursor-pointer"
              variants={cardVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <motion.div
                variants={cardHoverVariants}
                className="h-full p-6 rounded-xl transition-colors duration-300 hover:bg-gray-50"
              >
                {/* Animated Icon */}
                <motion.div 
                  className="flex justify-center mb-4 group-hover:text-primary transition-colors duration-300"
                  variants={iconVariants}
                >
                  <motion.img 
                    src={feature.icon.src} 
                    alt="" 
                    className="w-12 h-12 object-contain"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.1 + 0.3,
                      ease: "easeOut",
                    }}
                    viewport={{ once: true }}
                  />
                </motion.div>
                
                {/* Animated Title */}
                <motion.h3 
                  className="font-bold text-lg sm:text-xl text-secondary mb-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1 + 0.4,
                  }}
                  viewport={{ once: true }}
                >
                  {feature.title}
                </motion.h3>
                
                {/* Animated Description */}
                <motion.p 
                  className="text-sm sm:text-base text-gray-600"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1 + 0.5,
                  }}
                  viewport={{ once: true }}
                >
                  {feature.description}
                </motion.p>

                {/* Hover indicator line */}
                <motion.div
                  className="w-0 h-0.5 bg-primary mx-auto mt-4 group-hover:w-12 transition-all duration-300"
                  initial={{ width: 0 }}
                  whileHover={{ width: 48 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Optional: Decorative floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-primary/5 rounded-full blur-xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 bg-secondary/5 rounded-full blur-xl"
          animate={{
            x: [0, -25, 0],
            y: [0, 15, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>
    </section>
  )
}