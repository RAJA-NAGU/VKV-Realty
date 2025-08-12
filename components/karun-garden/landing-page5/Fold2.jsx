'use client'

import { motion } from 'framer-motion'

export default function Fold2({ problemData }) {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  }

  const titleVariants = {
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

  const listVariants = {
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
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      x: -20,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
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
    <section className="bg-[#F8E9DA] section-centered overflow-hidden">
      <div className="container-centered">
        <motion.div 
          className="grid-centered-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Title Side */}
          <motion.div 
            className="text-center lg:text-left"
            variants={titleVariants}
          >
            <motion.h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2E75]">
              <motion.span 
                className="text-[#F15B26]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {problemData.sectionTitle.highlight}
              </motion.span>
              {' '}
              <motion.span 
                className="text-[#2F2E75]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                {problemData.sectionTitle.normal}
              </motion.span>
            </motion.h2>
          </motion.div>

          {/* Problems List */}
          <motion.ul 
            className="space-y-6 max-w-2xl mx-auto lg:mx-0"
            variants={listVariants}
          >
            {problemData.problems.map((problem, index) => (
              <motion.li 
                key={index} 
                className="flex items-start gap-4 cursor-pointer"
                variants={itemVariants}
                whileHover="hover"
                custom={index}
              >
                <motion.div
                  variants={hoverVariants}
                  className="flex items-start gap-4 w-full"
                >
                  {/* Animated Bullet Point */}
                  <motion.div 
                    className="w-3 h-3 bg-[#F15B26] rounded-full mt-2 flex-shrink-0"
                    variants={bulletVariants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ delay: index * 0.1 + 0.4 }}
                    viewport={{ once: true }}
                    whileHover={{ 
                      scale: 1.2,
                      boxShadow: "0 0 20px rgba(241, 91, 38, 0.4)",
                    }}
                  />
                  
                  {/* Animated Text Content */}
                  <motion.div
                    variants={textVariants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ delay: index * 0.1 + 0.5 }}
                    viewport={{ once: true }}
                  >
                    <motion.strong 
                      className="text-[#2F2E75] font-bold text-lg"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: index * 0.1 + 0.6 
                      }}
                      viewport={{ once: true }}
                    >
                      {problem.title} – 
                    </motion.strong>
                    <motion.span 
                      className="text-gray-700 text-base"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: index * 0.1 + 0.7 
                      }}
                      viewport={{ once: true }}
                    >
                      {problem.description}
                    </motion.span>
                  </motion.div>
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

        {/* Background decorative elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-[#F15B26]/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 bg-[#2F2E75]/10 rounded-full blur-xl"
          animate={{
            scale: [1, 0.8, 1],
            y: [0, -15, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />
      </div>
    </section>
  )
}