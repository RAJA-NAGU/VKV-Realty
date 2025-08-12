"use client"
import Fold1 from '@/components/karun-garden/landing-page5/Fold1'
import Fold2 from '@/components/karun-garden/landing-page5/Fold2'
import Fold3 from '@/components/karun-garden/landing-page5/Fold3'
import Fold4 from '@/components/karun-garden/landing-page5/Fold4'
import Fold5 from '@/components/karun-garden/landing-page5/Fold5'
import Fold6 from '@/components/karun-garden/landing-page5/Fold6'
import Fold7 from '@/components/karun-garden/landing-page5/Fold7'
import { page5Content } from '@/utils/content'
import whatsapp from '@/images/karun-garden/footer/whatsapp icon.svg'
import mail from '@/images/karun-garden/footer/mail icon.svg'
import address from '@/images/karun-garden/footer/address icon.svg'

export default function Page5() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Fold1 heroData={page5Content.hero} />
      
      {/* Problem Section */}
      <Fold2 problemData={page5Content.problem} />
      
      {/* Agitation Section */}
      <Fold3 agitationData={page5Content.agitation} />
      
      {/* Solution Section */}
      <Fold4 solutionData={page5Content.solution} />
      
      {/* Expert Reasons Section */}
      <Fold5 expertData={page5Content.expertReasons} />
      
      {/* Proof Points Section */}
      <Fold6 proofData={page5Content.proofPoints} />
      
      {/* Testimonials Section */}
      <Fold7 testimonialsData={page5Content.testimonials} />

      <footer className="section-centered text-center">
      <div className="container-narrow">
        {/* Final CTA Section */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-secondary">
            <span className="text-primary">{page5Content.footer.finalCta.highlight}</span>
            {' '}
            <span className="text-secondary">{page5Content.footer.finalCta.normal}</span>
          </h2>
          
          <p className="text-base sm:text-lg text-secondary mb-8 max-w-2xl mx-auto">
            {page5Content.footer.subtitle}
          </p>
          
          <button
            onClick={() => window.centilio_connector_init.submit_call()}
            className="bg-primary hover:opacity-90 text-white font-bold py-4 px-8 sm:px-12 rounded-xl shadow-lg transition-all duration-200 text-base sm:text-lg transform hover:scale-105"
          >
            {page5Content.footer.ctaButtonText}
          </button>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-200">
          {/* WhatsApp */}
          <div 
            className="flex items-center gap-3 p-4 rounded-lg hover:bg-white cursor-pointer transition-colors duration-200"
            
          >
            <img src={whatsapp.src} className='w-8' alt="" />
            <span className="text-secondary font-medium">{page5Content.footer.contactInfo.whatsapp}</span>
          </div>

          {/* Email */}
          <div 
            className="flex items-center gap-3 p-4 rounded-lg hover:bg-white cursor-pointer transition-colors duration-200"
            
          >
            <img src={mail.src} className='w-8' alt="" />            
            <span className="text-secondary font-medium">{page5Content.footer.contactInfo.email}</span>
          </div>

          {/* Address */}
          <div className="flex items-center gap-3 p-4 rounded-lg">
            <img src={address.src} className='w-8' alt="" />
            <span className="text-secondary font-medium text-center text-sm">
              {page5Content.footer.contactInfo.address}
            </span>
          </div>
        </div>
      </div>
      </footer>

    </div>
  )
}

// Metadata for SEO
// export const metadata = {
//   title: 'Karun Garden - Smart Land Investment for Business Owners | VKV Realty',
//   description: 'Beat inflation with smart land investment in Coimbatore. 7-8% annual appreciation, ₹3.5L/cent starting price. Perfect for business owners and investors seeking high growth, low risk.',
//   keywords: 'land investment, business investment, beat inflation, Coimbatore real estate, investment returns, VKV Realty, Karun Garden',
// }
