'use client'
import { useState } from 'react';
import Header from '@/components/karun-garden/header.js'
import Image from 'next/image'
import Link from 'next/link'

import fold2icon1 from '@/images/karun-garden/landing-page1/fold2icon1.svg'
import fold2icon2 from '@/images/karun-garden/landing-page1/fold2icon2.svg'
import fold2icon3 from '@/images/karun-garden/landing-page1/fold2icon3.svg'
import fold2icon4 from '@/images/karun-garden/landing-page1/fold2icon4.svg'
import fold2icon5 from '@/images/karun-garden/landing-page1/fold2icon5.svg'
import fold2icon6 from '@/images/karun-garden/landing-page1/fold2icon6.svg'
import fold3icon1 from '@/images/karun-garden/landing-page1/fold3icon1.svg'
import fold4icon1 from '@/images/karun-garden/landing-page1/fold4icon1.svg'
import fold4image1 from '@/images/karun-garden/landing-page1/fold4image1.png'
import fold6icon1 from '@/images/karun-garden/landing-page1/fold6icon1.svg'
import fold6icon2 from '@/images/karun-garden/landing-page1/fold6icon2.svg'
import fold6icon3 from '@/images/karun-garden/landing-page1/fold6icon3.svg'

import { MagneticButton } from "@/components/ui/magnetic-button.tsx"

export default function LandingPage1() {

	const [formData, setFormData] = useState({
	    fullName: '',
	    email: '',
	    phoneNumber: ''
	});
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	const validateForm = () => {
	    const newErrors = {};

	    // Full name validation
	    if (!formData.fullName.trim()) {
	      newErrors.fullName = 'Full name is required';
	    } else if (formData.fullName.trim().length < 2) {
	      newErrors.fullName = 'Full name must be at least 2 characters';
	    }

	    // Email validation
	    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
	    if (!formData.email.trim()) {
	      newErrors.email = 'Email is required';
	    } else if (!emailRegex.test(formData.email)) {
	      newErrors.email = 'Please enter a valid email address';
	    }

	    // Phone number validation
	    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
	    if (!formData.phoneNumber.trim()) {
	      newErrors.phoneNumber = 'Phone number is required';
	    } else if (!phoneRegex.test(formData.phoneNumber.replace(/[\s\-\(\)]/g, ''))) {
	      newErrors.phoneNumber = 'Please enter a valid phone number';
	    }

	    setErrors(newErrors);
	    return Object.keys(newErrors).length === 0;
	};

	const handleInputChange = (e) => {
	    const { name, value } = e.target;
	    setFormData(prev => ({
	      ...prev,
	      [name]: value
	    }));

	    // Clear error when user starts typing
	    if (errors[name]) {
	      setErrors(prev => ({
	        ...prev,
	        [name]: ''
	      }));
	    }
	};

	const handleSubmit = async (e) => {
	    e.preventDefault();
	    
	    if (!validateForm()) {
	      return;
	    }

	    setIsSubmitting(true);
	    
	    try {
	      // Simulate API call
	    //   await new Promise(resolve => setTimeout(resolve, 1000));
		window.centilio_connector_init.submit();
	      
	      // Handle successful submission
		openThankYouModal();
		setTimeout(closeThankYouModal, 5000);
	      
	      // Reset form
	      setFormData({
	        fullName: '',
	        email: '',
	        phoneNumber: ''
	      });
	    } catch (error) {
	      console.error('Submission error:', error);
	      alert('There was an error booking your consultation. Please try again.');
	    } finally {
	      setIsSubmitting(false);
	    }
	};

	function closeThankYouModal() {
		document.getElementById("thankYouModal").classList.add("hidden");
		document.getElementById("modalOverlay").classList.add("hidden");
	}

	function openThankYouModal() {
		document.getElementById("thankYouModal").classList.remove("hidden");
		document.getElementById("modalOverlay").classList.remove("hidden");
	}	

	const benefitsData = [
	    {
	      icon: fold2icon1,
	      title: 'Lowest Market Price',
	      description: 'Save ₹5-6 lakhs compared to competition'
	    },
	    {
	      icon: fold2icon2,
	      title: 'Easy Bank Loans',
	      description: 'Just ₹1.4 lakh down payment needed'
	    },
	    {
	      icon: fold2icon3,
	      title: 'Ready to Build',
	      description: 'Start construction immediately'
	    },
	    {
	      icon: fold2icon4,
	      title: 'Clear Legal Title',
	      description: 'DTCP approved, hassle-free registration'
	    },
	    {
	      icon: fold2icon5,
	      title: 'Growing Location',
	      description: '7-8% annual appreciation expected'
	    },
	    {
	      icon: fold2icon6,
	      title: 'Complete Infrastructure',
	      description: 'Roads, water, electricity ready'
	    }
	];

	const testimonials = [
	    {
	      id: 1,
	      name: "Ramesh",
	      role: "First-time Buyer",
	      quote: "From tenant to owner in 90 days! Karun Garden made my dream possible with easy documentation and bank loan help."
	    },
	    {
	      id: 2,
	      name: "Priya",
	      role: "IT Professional",
	      quote: "Same EMI as my rent, but now I'm building wealth. Best decision ever!"
	    }
	];

	const features = [
	    "Transparent pricing - no hidden costs",
	    "Prime location - 3km from NH83 highway",
	    "Peaceful environment - just 123 plots total", 
	    "Growth corridor - near industries and colleges"
	];

	return(
		<>
			<Header />
			<div className="page1fold1background">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					<div className="max-w-[480px]">
						{/*Heading Multicolour*/}
						<div className="font-bold text-[36px] sm:text-[48px] leading-tight">
							<span className="text-[#F15B26]">Your First Plot at Just </span>
							<br />
							<span className="text-white">₹3.5 Lakhs Per Cent!</span>
						</div>

						<div className="text-white font-bold text-[20px] my-5">
							Stop paying rent. Start building wealth. Finally, land ownership within your reach!
						</div>

						<div className="text-white">
							At Karun Garden, we understand the dream of first-time buyers. That&apos;s why we offer Kinathukadavu&apos;s most affordable DTCP approved plots at just ₹14 lakhs for 4 cents - that&apos;s 60% less than nearby projects!
						</div>

						<div className="max-w-md mt-5">
			              <form onSubmit={handleSubmit} className="space-y-6">
			                {/* Full Name Field */}
			                <div>
			                  <input
			                    type="text"
			                    name="fullName"
			                    placeholder="Full name"
			                    value={formData.fullName}
			                    onChange={handleInputChange}
			                    className={`bg-white w-full px-4 py-3 border rounded-sm text-gray-900 placeholder-gray-500 centilio-input-last-name ${
			                      errors.fullName 
			                        ? 'border-red-500 focus:ring-red-200' 
			                        : 'border-gray-300 focus:ring-green-200 focus:border-green-500'
			                    }`}
			                  />
			                  {errors.fullName && (
			                    <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
			                  )}
			                </div>

			                {/* Email Field */}
			                <div>
			                  <input
			                    type="email"
			                    name="email"
			                    placeholder="Email"
			                    value={formData.email}
			                    onChange={handleInputChange}
			                    className={`bg-white w-full px-4 py-3 border rounded-sm text-gray-900 placeholder-gray-500 centilio-input-email ${
			                      errors.email 
			                        ? 'border-red-500 focus:ring-red-200' 
			                        : 'border-gray-300'
			                    }`}
			                  />
			                  {errors.email && (
			                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
			                  )}
			                </div>

			                {/* Phone Number Field */}
			                <div>
			                  <input
			                    type="tel"
			                    name="phoneNumber"
			                    placeholder="Phone Number"
			                    value={formData.phoneNumber}
			                    onChange={handleInputChange}
			                    className={`bg-white w-full px-4 py-3 border rounded-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 transition-colors centilio-input-mobile ${
			                      errors.phoneNumber 
			                        ? 'border-red-500 focus:ring-red-200' 
			                        : 'border-gray-300 focus:ring-green-200 focus:border-green-500'
			                    }`}
			                  />
			                  {errors.phoneNumber && (
			                    <p className="mt-1 text-sm text-red-600">{errors.phoneNumber}</p>
			                  )}
			                </div>

			                {/* Submit Button */}
			                <div id="bookVisitNowButton" className="book-visit-button">
				                <button
				                  type="submit"
				                  disabled={isSubmitting}
				                  className="w-full bg-[#FF5A3C] hover:bg-orange-500 disabled:bg-ornage-600 text-white py-3 px-6 rounded-sm"
				                >
				                  {isSubmitting ? 'Booking...' : 'Book a Consultation'}
				                </button>
				            </div>
			              </form>
			            </div>
					</div>
				</div>
			</div>
			<div className="bg-white">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20">
					{/* Main Heading */}
	            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight text-center mb-15">
						<span className="text-[#F15B26]">A Choice </span>
						<span className="text-[#37405E]">You Can Trust</span>
					</div>
					{/* Benefits Grid */}
			        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8 lg:gap-12">
			          {benefitsData.map((benefit, index) => (
			            <div key={index} className="flex flex-col items-center text-center">
			              {/* Icon */}
			              <Image src={benefit.icon}  alt={benefit.title} />
			              
			              {/* Title */}
			              <h3 className="font-semibold font-['Roboto'] mb-4 leading-tight mb-5">
			                {benefit.title}
			              </h3>
			              
			              {/* Description */}
			              <p className="text-gray-600 font-medium text-sm md:text-base leading-relaxed max-w-xs">
			                {benefit.description}
			              </p>
			            </div>
			          ))}
			        </div>
			    </div>
			</div>
			<div className="bg-[#F2E3D5]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20">
					{/*Heading Multicolour*/}
					<div className="font-['Montserrat'] font-bold text-[36px] sm:text-[48px] leading-tight text-center tracking-[0.5px]">
						<span className="text-[#F15B26]">Success </span>
						<span className="text-[#37405E]">Stories</span>
					</div>
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 mt-20">
			            {testimonials.map((testimonial) => (
				            <div
				              key={testimonial.id}
				              className="relative rounded-t-[80px] rounded-r-[80px] p-8 md:p-10 lg:p-12 shadow-lg"
				              style={{ backgroundColor: '#37405E' }}
				            >
				              {/* Quote Icon */}
				              <div className="absolute top-6 right-6 md:top-8 md:right-8">
				                <Image src={fold3icon1} alt="quote" />
				              </div>

				              {/* Content */}
				              <div className="text-white">
				                {/* Name and Role */}
				                <div className="mb-6">
				                  <h3 className="text-xl md:text-2xl font-bold mb-1">
				                    {testimonial.name}
				                  </h3>
				                  <p className="text-gray-300 text-sm md:text-base opacity-80">
				                    {testimonial.role}
				                  </p>
				                </div>

				                {/* Quote */}
				                <blockquote className="text-base md:text-lg leading-relaxed">
				                  &quot;{testimonial.quote}&quot;
				                </blockquote>
				              </div>
				            </div>
				        ))}
			        </div>
				</div>
			</div>
			<div className="bg-white">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20">
					<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
			            {/* Left Content */}
			            <div className="space-y-8">
			            	{/* Main Heading */}
			            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight ">
								<span className="text-[#F15B26]">Why </span>
								<span className="text-[#37405E]">81 Families Chose Us</span>
							</div>

			              {/* Features List */}
			              <div className="space-y-4">
			                {features.map((feature, index) => (
			                  <div key={index} className="flex items-center gap-4">
			                    {/* Check Icon */}
			                    <Image src={fold4icon1} alt="check" />
			                    
			                    {/* Feature Text */}
			                    <span style={{ color: '#000' }}>
			                      {feature}
			                    </span>
			                  </div>
			                ))}
			              </div>
			            </div>

			            {/* Right Image */}
			            <div className="">
			              <div 
			                className="relative rounded-md overflow-hidden shadow-xl cursor-pointer group"
			              >
			                <Image
			                  src={fold4image1}
			                  alt="Eswara Nagar residential complex entrance with modern gate and landscaping"
			                  className="w-full"
			                />
			              </div>
			            </div>
			        </div>
				</div>
			</div>
			<div className="bg-[#37405E]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20">
					{/* Main Heading */}
	            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight text-center">
						<span className="text-[#F15B26]">Stop Dreaming. </span>
						<span className="text-white">Start Owning!</span>
					</div>
					<div className="text-white font-semibold text-[20px] my-10 text-center">
						Only 42 plots remaining! Free pickup from Kinathukadavu bus stand.
					</div>
					<Link href="tel:+91 8778899100">
						<div className="mx-auto w-fit">
							<MagneticButton className="">
								<button className="cursor-pointer bg-[#f35c25] hover:bg-[#e45420] transition-colors px-10 text-lg text-white py-3 rounded-[5px]"
								onClick={() => window.centilio_connector_init.submit_call()}>
									<span className="text-[18px] font-semibold text-center">Book Your Visit Today</span>
								</button>
							</MagneticButton>
						</div>
					</Link>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-2 justify-content-between text-white font-medium mt-10">
			          {/* Phone/WhatsApp */}
			          <div className="flex items-start gap-4 p-4 lg:p-6 rounded-xl cursor-pointer">
			            <Image
			                src={fold6icon1}
			                alt="WhatsApp"
			                className="w-8 h-8"
			            />
			            <h3 className="text-[20px] w-fit">
			                +91 8778899100
			            </h3>
			          </div>

			          {/* Business Hours */}
			          <div className="flex items-start gap-4 p-4 lg:p-6 rounded-xl">
			            <Image
			                src={fold6icon2}
			                alt="Business Hours"
			                className="w-8 h-8"
			            />
			            <h3 className="text-[20px] w-fit underline underline-offset-2">
			                info@vkvrealty.com
			            </h3>
			          </div>

			          {/* Location */}
			          <div className="flex items-start gap-4 p-4 lg:p-6 rounded-xl md:col-span-2 lg:col-span-1">
			            <Image
			                src={fold6icon3}
			                alt="Location"
			                className="w-8 h-8"
			            />
			            <h3 className="text-[20px] w-fit">
			            	E1, Vijyasurya Residency, Appanaicken Palayam Road, Thudiyalur, Coimbatore – 641 034
			            </h3>
			          </div>
			        </div>
				</div>
			</div>
			{/* Modal */}
			<div id="modalOverlay" className="w-full bg-[#000000ab] fixed top-0 left-0 h-full z-[5] hidden">
				<div id="thankYouModal" className="w-full h-full bg-[#7f808080] fixed z-[6] text-center hidden">
					<div
						className="text-[#37405E] fixed bg-[#c2d9ff] top-1/2 left-1/2 py-[30px] px-[10px] sm:w-[400px] w-[90%] rounded-[10px] z-[5] leading-[35px] border border-[#37405E]"
						style={{ transform: "translate(-50%, -50%)" }}
					>
						<div className="bg-[#37405E] w-max px-[15px] py-[18px] rounded-full mx-auto">
							<svg width="30" height="24" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M8.01587 1.77777L3.65079 6.22222L1.66667 4.20201"
									stroke="#FFFFFF"
									strokeWidth="1"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						</div>
						<div className="text-[30px] font-semibold my-[20px]">Thank You!</div>
						<div>We&apos;ll reach you out soon!</div>
						<div
							className="bg-[#dc3737] text-white cursor-pointer rounded-[5px] my-[20px] w-max mx-auto px-[20px] font-medium"
							onClick={() => closeThankYouModal()}
						>
							Close
						</div>
					</div>
				</div>
			</div>			
		</>
	)
}