'use client'

import { motion } from 'framer-motion'

export default function Fold5({ expertData }) {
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

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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

  const iconVariants = {
    hidden: { 
      scale: 0,
      rotate: -180,
      opacity: 0,
    },
    visible: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const iconHoverVariants = {
    hover: {
      scale: 1.1,
      rotate: [0, -5, 5, 0],
      transition: {
        duration: 0.4,
        ease: "easeInOut",
      },
    },
  }

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  return (
    <section className="bg-white section-centered overflow-hidden relative">
      <div className="container-centered text-center">
        {/* Animated Title */}
        <motion.h2 
          className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-12 sm:mb-16"
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.span 
            className="text-[#F15B26]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {expertData.sectionTitle.highlight}
          </motion.span>
          {' '}
          <motion.span 
            className="text-[#2F2E75]"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {expertData.sectionTitle.normal}
          </motion.span>
        </motion.h2>
        
        {/* Animated Cards Grid */}
        <motion.div 
          className="grid-centered-3 max-w-7xl"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {expertData.reasons.map((reason, index) => (
            <motion.div 
              key={index} 
              className="card-centered group cursor-pointer"
              variants={cardVariants}
              whileHover="hover"
              whileTap="tap"
              custom={index}
            >
              <motion.div
                variants={cardHoverVariants}
                className="h-full bg-white rounded-xl transition-colors duration-300 hover:bg-gray-50"
              >
                {/* Animated Icon Container */}
                <motion.div 
                  className="bg-[#2F2E75] text-white rounded-full w-28 h-28 flex m-auto mb-4 overflow-hidden"
                  variants={iconVariants}
                  initial="hidden"
                  whileInView="visible"
                  transition={{ delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    variants={iconHoverVariants}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <motion.img 
                      src={reason.icon.src} 
                      alt="" 
                      className="w-16 h-16 object-contain"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: index * 0.1 + 0.5,
                        ease: "easeOut",
                      }}
                      viewport={{ once: true }}
                    />
                  </motion.div>
                </motion.div>
                
                {/* Animated Title */}
                <motion.h3 
                  className="font-bold text-lg text-[#2F2E75] mb-3"
                  variants={textVariants}
                  initial="hidden"
                  whileInView="visible"
                  transition={{ delay: index * 0.1 + 0.4 }}
                  viewport={{ once: true }}
                >
                  {reason.title}
                </motion.h3>
                
                {/* Animated Description */}
                <motion.p 
                  className="text-sm text-gray-600"
                  variants={textVariants}
                  initial="hidden"
                  whileInView="visible"
                  transition={{ delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                >
                  {reason.description}
                </motion.p>

                {/* Hover indicator line */}
                <motion.div
                  className="w-0 h-1 bg-[#F15B26] mx-auto mt-4 rounded-full"
                  whileHover={{ width: 60 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Background decorative elements */}
        <motion.div
          className="absolute top-20 left-16 w-24 h-24 bg-[#F15B26]/5 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-16 w-20 h-20 bg-[#2F2E75]/5 rounded-full blur-xl"
          animate={{
            scale: [1, 0.8, 1],
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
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
          className="absolute top-1/3 right-1/4 w-3 h-3 bg-[#F15B26]/30 rounded-full"
          animate={{
            y: [0, -15, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        <motion.div
          className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-[#2F2E75]/30 rounded-full"
          animate={{
            x: [0, 20, 0],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>
    </section>
  )
}