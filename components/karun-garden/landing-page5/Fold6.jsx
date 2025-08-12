'use client'

import { motion } from 'framer-motion'

export default function Fold6({ proofData }) {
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

  const iconVariants = {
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

  const textVariants = {
    hidden: { opacity: 0, x: 10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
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
    <section className="bg-[#F8E9DA] overflow-hidden relative">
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
                {proofData.sectionTitle.highlight}
              </motion.span>
              {' '}
              <motion.span 
                className="text-[#2F2E75]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                {proofData.sectionTitle.normal}
              </motion.span>
            </motion.h2>
            
            {/* Animated Proof Points List */}
            <motion.ul 
              className="space-y-3 sm:space-y-4"
              variants={listVariants}
            >
              {proofData.points.map((point, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-start gap-3 cursor-pointer"
                  variants={listItemVariants}
                  whileHover="hover"
                >
                  <motion.div
                    variants={hoverVariants}
                    className="flex items-start gap-3 w-full"
                  >
                    {/* Animated Check Icon */}
                    <motion.div
                      variants={iconVariants}
                      initial="hidden"
                      whileInView="visible"
                      transition={{ delay: index * 0.1 + 0.4 }}
                      viewport={{ once: true }}
                      className="flex-shrink-0 mt-1"
                    >
                      <motion.img 
                        src={proofData.icon.src} 
                        alt="" 
                        className="w-5 h-5"
                        whileHover={{ 
                          scale: 1.2,
                          rotate: 360,
                        }}
                        transition={{ duration: 0.4 }}
                      />
                    </motion.div>
                    
                    {/* Animated Text */}
                    <motion.span 
                      className="text-[#2F2E75] font-medium"
                      variants={textVariants}
                      initial="hidden"
                      whileInView="visible"
                      transition={{ delay: index * 0.1 + 0.5 }}
                      viewport={{ once: true }}
                    >
                      {point}
                    </motion.span>
                  </motion.div>

                  {/* Hover indicator */}
                  <motion.div
                    className="w-0 h-0.5 bg-[#F15B26] absolute right-0 top-1/2"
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
              src={proofData.proofImage.src} 
              alt="Investment Proof" 
              className="w-full h-auto rounded-lg shadow-lg"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                rotate: 1,
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </motion.div>

        {/* Background decorative elements */}
        <motion.div
          className="absolute top-20 right-16 w-28 h-28 bg-[#F15B26]/8 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-20 left-16 w-24 h-24 bg-[#2F2E75]/8 rounded-full blur-xl"
          animate={{
            scale: [1, 0.8, 1],
            x: [0, 20, 0],
            y: [0, -15, 0],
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
          className="absolute top-1/3 left-1/4 w-4 h-4 bg-[#F15B26]/15 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        <motion.div
          className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-[#2F2E75]/15 rounded-full"
          animate={{
            x: [0, -15, 0],
            opacity: [0.4, 0.8, 0.4],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Proof badge floating element */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#F15B26]/20 rounded-full"
          animate={{
            scale: [1, 2, 1],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />
      </div>
    </section>
  )
}