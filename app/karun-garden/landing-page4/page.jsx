"use client"
import Fold1 from '@/components/karun-garden/landing-page4/Fold1'
import Fold2 from '@/components/karun-garden/landing-page4/Fold2'
import Fold3 from '@/components/karun-garden/landing-page4/Fold3'
import Fold4 from '@/components/karun-garden/landing-page4/Fold4'
import { page4Content } from '@/utils/content'

import Header from '@/components/karun-garden/header.js'

import whatsapp from '@/images/karun-garden/footer/whatsapp icon.svg'
import mail from '@/images/karun-garden/footer/mail icon.svg'
import address from '@/images/karun-garden/footer/address icon.svg'


// import {} from '@/utils/content'


export default function Page4() {
  return (
  <>
      <Header />    
    <div className="min-h-screen">
      {/* Hero Section */}
      <Fold1 heroData={page4Content.hero} />
      
      {/* Features Section */}
      <Fold2 featuresData={page4Content.features} />
      
      {/* Benefits Section */}
      <Fold3 benefitsData={page4Content.benefits} />
      
      {/* Testimonials Section */}
      <Fold4 testimonialsData={page4Content.testimonials} />

      <footer className="section-centered text-center">
      <div className="container-narrow">
        {/* Final CTA Section */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-secondary">
            <span className="text-primary">{page4Content.footer.finalCta.highlight}</span>
            {' '}
            <span className="text-secondary">{page4Content.footer.finalCta.normal}</span>
          </h2>
          
          <p className="text-base sm:text-lg text-secondary mb-8 max-w-2xl mx-auto">
            {page4Content.footer.subtitle}
          </p>
          
          <button
            onClick={() => window.centilio_connector_init.submit_call()}
            className="bg-primary hover:opacity-90 text-white font-bold py-4 px-8 sm:px-12 rounded-xl shadow-lg transition-all duration-200 text-base sm:text-lg transform hover:scale-105"
          >
            {page4Content.footer.ctaButtonText}
          </button>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-200">
          {/* WhatsApp */}
          <div 
            className="flex items-center gap-3 p-4 rounded-lg hover:bg-white cursor-pointer transition-colors duration-200"
            
          >
            <img src={whatsapp.src} className='w-8' alt="" />
            <span className="text-secondary font-medium">{page4Content.footer.contactInfo.whatsapp}</span>
          </div>

          {/* Email */}
          <div 
            className="flex items-center gap-3 p-4 rounded-lg hover:bg-white cursor-pointer transition-colors duration-200"
            
          >
            <img src={mail.src} className='w-8' alt="" />            
            <span className="text-secondary font-medium">{page4Content.footer.contactInfo.email}</span>
          </div>

          {/* Address */}
          <div className="flex items-center gap-3 p-4 rounded-lg">
            <img src={address.src} className='w-8' alt="" />
            <span className="text-secondary font-medium text-center text-sm">
              {page4Content.footer.contactInfo.address}
            </span>
          </div>
        </div>
      </div>
      </footer>

    </div>

  </>
  )
}

// Metadata for SEO
// export const metadata = {
//   title: 'VKV Realty - Land Investment for Young Professionals | Coimbatore',
//   description: 'Stop paying ₹15,000 rent! Own land for the same EMI. Perfect investment opportunity for young professionals in Coimbatore. Just ₹14L total, ₹12,000/month EMI.',
//   keywords: 'land investment, Coimbatore real estate, young professionals, EMI, property investment, VKV Realty',
// }
