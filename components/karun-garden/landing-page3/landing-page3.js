"use client"
import Header from '@/components/karun-garden/header.js'

import Image from 'next/image'
import Link from 'next/link';

import fold1image1 from '@/images/karun-garden/landing-page3/fold1image1.png'
import fold3icon1 from '@/images/karun-garden/landing-page3/fold3icon1.svg'
import fold3icon2 from '@/images/karun-garden/landing-page3/fold3icon2.svg'
import fold3icon3 from '@/images/karun-garden/landing-page3/fold3icon3.svg'
import fold3icon4 from '@/images/karun-garden/landing-page3/fold3icon4.svg'
import fold3icon5 from '@/images/karun-garden/landing-page3/fold3icon5.svg'
import fold3icon6 from '@/images/karun-garden/landing-page3/fold3icon6.svg'
import fold4icon1 from '@/images/karun-garden/landing-page3/fold4icon1.svg'
import fold4image1 from '@/images/karun-garden/landing-page3/fold4image1.png'
import fold5icon1 from '@/images/karun-garden/landing-page3/fold5icon1.svg'
import fold7icon1 from '@/images/karun-garden/landing-page3/fold7icon1.svg'
import fold7icon2 from '@/images/karun-garden/landing-page3/fold7icon2.svg'
import fold7icon3 from '@/images/karun-garden/landing-page3/fold7icon3.svg'

import { MagneticButton } from "@/components/ui/magnetic-button.tsx"

export default function LandingPage3() {
	const features = [
	    {
	      id: 1,
	      icon: fold3icon1,
	      title: 'Clear land titles just like agricultural documents'
	    },
	    {
	      id: 2,
	      icon: fold3icon2,
	      title: 'Simple purchase process you understand'
	    },
	    {
	      id: 3,
	      icon: fold3icon3,
	      title: 'Better appreciation than farmland'
	    },
	    {
	      id: 4,
	      icon: fold3icon4,
	      title: 'Children can build modern homes'
	    },
	    {
	      id: 5,
	      icon: fold3icon5,
	      title: 'Location suitable for rental income'
	    },
	    {
	      id: 6,
	      icon: fold3icon6,
	      title: 'Permanent asset for family security'
	    }
	];

	const successItems = [
		'25+ farmers already invested',
		'Average 7-8% annual appreciation',
		'₹3.5L/cent - affordable for agri-income',
		'Near markets and transportation',
		'Peaceful semi-urban environment',
	]

	const testimonialsData = [
	    {
	      id: 1,
	      name: "Murugan",
	      role: "Coconut Farmer",
	      quote: "Sold 2 acres farmland, bought 6 plots here. Best decision for my family's future."
	    },
	    {
	      id: 2,
	      name: "Lakshmi",
	      role: "Vegetable Trader",
	      quote: "My children work in city. This investment secures their housing needs."
	    }
	];

	const benefits = [
		'Higher returns than farming',
		'No weather dependency',
		'Clear ownership transfer',
		'Future-ready investment',
		'Next generation approved',
	]

	return(
		<>
			<Header />
			<div className="bg-[#F2E3D5]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					<div className="grid lg:grid-cols-2 gap-8 items-center">
			          {/* Left Content */}
			          <div className="space-y-8">
			            <div className="space-y-6">
			            	{/* Main Heading */}
							<div className="font-['Montserrat'] font-bold text-[36px] sm:text-[48px] leading-tight mb-10">
								<span className="text-[#F15B26]">From Fertile Fields </span>
								<span className="text-[#37405E]">to Profitable Plots</span>
							</div>
			              
			              <p className="text-[#5C727D] leading-relaxed">
			                Imagine converting your agricultural success into urban wealth. Picture your children inheriting valuable residential land instead of farming burdens. See your seasonal income transformed into permanent appreciating assets.
			              </p>
			            </div>
			            {/* Submit Button */}
						<Link href="tel:+91 8778899100">
							<div id="bookVisitNowButton" className="book-visit-button">
								<button
									className="w-fit bg-[#FF5A3C] hover:bg-orange-500 disabled:bg-ornage-600 text-white py-3 px-20 rounded-sm"
									onClick={() => window.centilio_connector_init.submit_call()}
								>
									Book Your Visit Today
								</button>
							</div>
						</Link>
			          </div>

			          {/* Right Image */}
			          <div className="relative">
			              <Image
			                src={fold1image1}
			                alt="Happy school children in yellow uniforms walking together with backpacks"
			                className="shadow-lg rounded-md"
			              />
			          </div>
			        </div>
				</div>
			</div>
			<div className="bg-white">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					{/* Main Heading */}
					<div className="font-['Montserrat'] font-bold text-[24px] sm:text-[36px] leading-tight mb-10 text-center max-w-[550px] mx-auto">
						<span className="text-[#F15B26]">Agricultural Wisdom </span>
						<span className="text-[#37405E]">Meets Urban Investment</span>
					</div>
					<p className="text-[#000000] leading-tight text-center max-w-[660px] mx-auto font-medium text-[18px]">
		                Karun Garden brings you the opportunity to diversify from agricultural to residential land - a smart transition chosen by progressive farmers.
		            </p>
				</div>
			</div>
			<div className="bg-[#F2F4F5]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					{/* Main Heading */}
					<div className="font-['Montserrat'] font-bold text-[24px] sm:text-[36px] leading-tight mb-20 text-center max-w-[330px] mx-auto">
						<span className="text-[#F15B26]">Why Farmers Trust </span>
						<span className="text-[#37405E]">Our Project</span>
					</div>
					{/* Features Grid */}
			        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
			          {features.map((feature) => (
			            <div
			              key={feature.id}
			              className="flex items-start gap-4 md:gap-6"
			            >
			              {/* Icon Container */}
		                  <Image
		                    src={feature.icon}
		                    alt={feature.title}
		                  />

			              {/* Text Content */}
			              <div className="flex-1 pt-2">
			                <p 
			                  className="text-base leading-relaxed"
			                  style={{ color: '#071C1F' }}
			                >
			                  {feature.title}
			                </p>
			              </div>
			            </div>
			          ))}
			        </div>
				</div>
			</div>
			<div className="bg-white">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
						{/* Left Image */}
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
			            {/* Right Content */}
			            <div className="space-y-8">
			            	{/* Main Heading */}
			            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight ">
								<span className="text-[#F15B26]">Agricultural Community </span>
								<span className="text-[#37405E]">Success</span>
							</div>

			              {/* Features List */}
			              <div className="space-y-4">
			                {successItems.map((item, index) => (
			                  <div key={index} className="flex items-center gap-4">
			                    {/* Check Icon */}
			                    <Image src={fold4icon1} alt="check" />
			                    
			                    {/* Feature Text */}
			                    <span style={{ color: '#000' }}>
			                      {item}
			                    </span>
			                  </div>
			                ))}
			              </div>
			            </div>
			        </div>
				</div>
			</div>
			<div className="bg-[#37405E]">
				<div className="relative max-w-[700px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					<div className="font-['Montserrat'] font-bold text-[36px] leading-tight text-center">
						<span className="text-white">Farmer Testimonials </span>
					</div>
					<div className="grid md:grid-cols-2 gap-6 lg:gap-8 text-center w-fit mx-auto mt-15">
		              {testimonialsData.map((testimonial, index) => (
		                <div 
		                  key={index}
		                  className="max-w-[282px] bg-white rounded-sm p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
		                >
		                  {/* Quote Icon */}
		                  <div className="mx-auto">
		                      <span className="text-[100px] font-['Alata'] text-[#D3AC4A] font-semibold">“</span>
		                  </div>

		                  {/* Content */}
		                  <div className="-mt-15">
		                    {/* Name and Profession */}
		                    <div className="mb-6">
		                      <h3 className="text-xl md:text-[20px] font-['Futura-Medium'] mb-1" style={{ color: '#37405E' }}>
		                        {testimonial.name}
		                      </h3>
		                      <p className="text-base text-xl font-['Roboto'] font-light" style={{ color: '#7B7B7B' }}>
		                        {testimonial.role}
		                      </p>
		                    </div>

		                    {/* Testimonial Text */}
		                    <blockquote className="font-['Roboto'] leading-relaxed text-center font-medium" style={{ color: '#7B7B7B' }}>
		                      &quot;{testimonial.quote}&quot;
		                    </blockquote>
		                  </div>
		                </div>
		              ))}
		            </div>
		            <Image src={fold5icon1} alt="star" className="absolute top-10 left-0" />
		            <Image src={fold5icon1} alt="star" className="absolute bottom-5 right-0" />
		        </div>
		    </div>
		    <div className="bg-white">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
			            {/* Right Content */}
			            <div className="space-y-8">
			            	{/* Main Heading */}
			            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight ">
								<span className="text-[#F15B26]">Agricultural to </span>
								<span className="text-[#37405E]">Urban Transition Benefits</span>
							</div>

			              {/* Features List */}
			              <div className="space-y-4">
			                {benefits.map((item, index) => (
			                  <div key={index} className="flex items-center gap-4">
			                    {/* Check Icon */}
			                    <Image src={fold4icon1} alt="check" />
			                    
			                    {/* Feature Text */}
			                    <span style={{ color: '#000' }}>
			                      {item}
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
			<div className="bg-linear-to-r from-[#FF5A3C05] to-[#37405E05]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					{/* Main Heading */}
	            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight text-center">
						<span className="text-[#F15B26]">Plant Seeds of </span>
						<span className="text-[#37405E]">Urban Prosperity Today</span>
					</div>
					<div className="text-[#071C1F] font-semibold text-[20px] my-10 text-center">
						Limited plots at agricultural investor friendly prices!
					</div>
					<Link href="tel:+91 8778899100">
						<div className="mx-auto w-fit">
							<MagneticButton className="">
								<button className="cursor-pointer bg-[#f35c25] hover:bg-[#e45420] transition-colors px-10 text-lg text-white py-3 rounded-[5px]"
								onClick={() => window.centilio_connector_init.submit_call()}
								>
									<span className="text-[18px] font-semibold text-center">Book Your Visit Today</span>
								</button>
							</MagneticButton>
						</div>
					</Link>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-2 justify-content-between text-[#071C1F] font-medium mt-10">
			          {/* Phone/WhatsApp */}
			          <div className="flex items-start gap-4 p-4 lg:p-6 rounded-xl cursor-pointer">
			            <Image
			                src={fold7icon1}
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
			                src={fold7icon2}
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
			                src={fold7icon3}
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
		</>
	)
}