'use client'

import { motion } from 'framer-motion'

export default function Fold7({ testimonialsData }) {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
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
        staggerChildren: 0.3,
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
      boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    tap: {
      scale: 0.98,
    },
  }

  const quoteIconVariants = {
    hidden: { 
      scale: 0,
      rotate: -45,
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

  const quoteTextVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  }

  const authorVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        delay: 0.3,
      },
    },
  }

  return (
    <section className="p-6 sm:p-10 bg-white text-center overflow-hidden relative">
      {/* Animated Title */}
      <motion.h2 
        className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12"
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
          {testimonialsData.sectionTitle.highlight}
        </motion.span>
        {' '}
        <motion.span 
          className="text-[#2F2E75]"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {testimonialsData.sectionTitle.normal}
        </motion.span>
      </motion.h2>
      
      {/* Animated Testimonials Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8 max-w-4xl mx-auto"
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {testimonialsData.testimonials.map((testimonial, index) => (
          <motion.div 
            key={index} 
            className=" rounded-lg shadow-lg text-left cursor-pointer"
            variants={cardVariants}
            whileHover="hover"
            whileTap="tap"
            custom={index}
          >
            <motion.div
              variants={cardHoverVariants}
              className="h-full p-8 rounded-lg"
            >
              {/* Animated Quote Icon */}
              <motion.div 
                className="text-3xl sm:text-4xl text-[#F15B26] mb-4"
                variants={quoteIconVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
              >
                <motion.i 
                  className="fas fa-quote-left"
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 15,
                    color: "#2F2E75",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
              
              {/* Animated Quote Text */}
              <motion.p 
                className="text-gray-700 mb-6 italic leading-relaxed text-sm sm:text-base"
                variants={quoteTextVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ delay: index * 0.1 + 0.4 }}
                viewport={{ once: true }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                >
                  "{testimonial.quote}"
                </motion.span>
              </motion.p>
              
              {/* Animated Author Section */}
              <motion.div 
                className="border-t border-gray-200 pt-4"
                variants={authorVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ delay: index * 0.1 + 0.5 }}
                viewport={{ once: true }}
              >
                <motion.h3 
                  className="font-bold text-[#2F2E75] text-lg"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.1 + 0.6 
                  }}
                  viewport={{ once: true }}
                >
                  {testimonial.name}
                </motion.h3>
                
                <motion.p 
                  className="text-sm text-gray-600"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.1 + 0.7 
                  }}
                  viewport={{ once: true }}
                >
                  {testimonial.role}
                </motion.p>
              </motion.div>

              {/* Hover accent line */}
              <motion.div
                className="w-0 h-1 bg-[#F15B26] mt-4 rounded-full"
                whileHover={{ width: "100%" }}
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
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-16 w-20 h-20 bg-[#2F2E75]/5 rounded-full blur-xl"
        animate={{
          scale: [1, 0.8, 1.2, 1],
          x: [0, -15, 15, 0],
          y: [0, 10, -10, 0],
          opacity: [0.2, 0.5, 0.3, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
      />

      {/* Floating quote marks */}
      <motion.div
        className="absolute top-1/3 right-1/4 text-[#F15B26]/10 text-6xl font-serif"
        animate={{
          rotate: [0, 15, -15, 0],
          scale: [1, 1.1, 0.9, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        "
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 left-1/4 text-[#2F2E75]/10 text-5xl font-serif"
        animate={{
          rotate: [0, -10, 10, 0],
          scale: [1, 0.9, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      >
        "
      </motion.div>

      {/* Trust indicator dots */}
      <motion.div
        className="absolute top-1/2 left-10 w-2 h-2 bg-[#F15B26]/20 rounded-full"
        animate={{
          scale: [1, 2, 1],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/2 right-10 w-3 h-3 bg-[#2F2E75]/20 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />
    </section>
  )
}