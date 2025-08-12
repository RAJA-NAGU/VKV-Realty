'use client'

import { motion } from 'framer-motion'

export default function Fold4({ testimonialsData }) {
  // Animation variants for cards only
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

  return (
    <section className="section-centered bg-white">
      <div className="container-centered text-center">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Header Section - No Animation */}
          <div className="flex flex-col items-start w-3/5 text-left">
            <i className="fas fa-quote-left text-[64px] text-[#37405E]"></i>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-12 sm:mb-16">
              <span className="text-primary">{testimonialsData.sectionTitle.highlight}</span>
              {' '}
              <span className="text-secondary">{testimonialsData.sectionTitle.normal}</span>
            </h2>
          </div>

          {/* Animated Testimonial Cards */}
          {testimonialsData.testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              className="card-centered w-4/5 text-left cursor-pointer"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              whileTap="tap"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2 }} // Stagger each card
            >
              <motion.div
                variants={cardHoverVariants}
                className="h-full p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                {/* Quote Text - Static */}
                <p className="text-gray-700 mb-6 sm:text-lg leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Author Info - Static */}
                <div className="border-t border-gray-100 pt-6">
                  <h4 className="font-bold text-lg text-secondary mb-1">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}