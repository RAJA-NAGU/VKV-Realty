'use client'
import { useState } from 'react';
import Header from '@/components/karun-garden/header.js'
import Image from 'next/image'
import Link from 'next/link'

import fold1image1 from '@/images/karun-garden/landing-page2/fold1image1.png'
import fold1icon1 from '@/images/karun-garden/landing-page2/fold1icon1.svg'
import fold3image1 from '@/images/karun-garden/landing-page2/fold3image1.svg'
import fold4icon1 from '@/images/karun-garden/landing-page2/fold4icon1.svg'
import fold4image1 from '@/images/karun-garden/landing-page2/fold4image1.png'
import fold5icon1 from '@/images/karun-garden/landing-page2/fold5icon1.svg'
import fold5icon2 from '@/images/karun-garden/landing-page2/fold5icon2.svg'
import fold5icon3 from '@/images/karun-garden/landing-page2/fold5icon3.svg'
import fold5icon4 from '@/images/karun-garden/landing-page2/fold5icon4.svg'
import fold5icon5 from '@/images/karun-garden/landing-page2/fold5icon5.svg'
import fold5icon6 from '@/images/karun-garden/landing-page2/fold5icon6.svg'
import fold6icon1 from '@/images/karun-garden/landing-page2/fold6icon1.svg'
import fold6icon2 from '@/images/karun-garden/landing-page2/fold6icon2.svg'
import fold7icon1 from '@/images/karun-garden/landing-page2/fold7icon1.svg'
import fold7icon2 from '@/images/karun-garden/landing-page2/fold7icon2.svg'
import fold7icon3 from '@/images/karun-garden/landing-page2/fold7icon3.svg'

import { MagneticButton } from "@/components/ui/magnetic-button.tsx"

export default function LandingPage2() {
	const _fold1 = [
		'Land from ₹3.5L/Cent',
		'Safe Asset',
		'Passive Appreciation',
		'Bulk Deals Available',
	]

	const _fold2 = [
		'Market changes can wipe out months of hard work',
		'Fixed deposits barely keep up with inflation',
		'Gold doesn’t generate cash flow',
		'Your competitors are already investing in land',
	]

	const _fold3 = [
		'Customers drop off',
		'Loan approvals tighten',
		'Your savings lose value every day',
	]

	const _fold4 = [
		'Recession-Proof Asset - Land value remains stable during economic downturns',
		'Passive Appreciation - 7-8% annual growth without daily management',
		'Loan Collateral - Use plot for business expansion loans',
		'Family Security - Permanent asset for generations',
		'Tax Benefits - Optimize your investment portfolio',
	]

	const _fold5 = [
	    {
	      icon: fold5icon1,
	      title: 'Bulk Booking Options',
	      description: 'Buy multiple plots for better returns'
	    },
	    {
	      icon: fold5icon2,
	      title: 'Flexible Payment Plans',
	      description: 'Align with your business cash flow'
	    },
	    {
	      icon: fold5icon3,
	      title: 'Rental Income Potential',
	      description: 'Near industrial area ensures demand'
	    },
	    {
	      icon: fold5icon4,
	      title: 'Clear Documentation',
	      description: 'Perfect for loan collateral '
	    },
	    {
	      icon: fold5icon5,
	      title: 'Strategic Location',
	      description: 'Highway proximity aids value'
	    },
	    {
	      icon: fold5icon6,
	      title: 'Lowest Pricing',
	      description: '₹3.5L/cent maximizes ROI'
	    }
	]

	const _fold6 = [
	    {
	      id: 1,
	      name: "Kumar",
	      role: "Shop Owner",
	      quote: "Diversified my textile business profits into 3 plots. Already seeing 15% appreciation!",
	    },
	    {
	      id: 2,
	      name: "Selvam",
	      role: "Trader",
	      quote: "Best investment outside my business. Clear titles helped get expansion loan too.",
	    }
	]

	return(
		<>
			<Header />
			<div className="bg-linear-to-r from-[#FF5A3C05] to-[#37405E05]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] pt-20 font-['Roboto']">
					<div className="grid lg:grid-cols-2 gap-8 items-center">
			          {/* Left Content */}
			          <div className="space-y-8">
			            <div className="space-y-6">
			            	{/* Main Heading */}
							<div className="font-['Montserrat'] font-bold text-[36px] sm:text-[48px] tracking-tighter mb-10">
								<span className="text-[#F15B26]">Is All Your Money Tied Up in </span>
								<span className="text-[#37405E]">Your Business?</span>
							</div>
							<p className="font-bold">
								As a business owner, you're used to taking risks.
							</p>
							<p className="text-[#071C1F] leading-relaxed">
								But what happens if the market slows down? Where’s your backup plan? While you’re focused on daily operations, inflation is silently eating your savings
							</p>
			            </div>
			            {/* Submit Button */}
						<Link href="tel:+91 8778899100">
		                <div id="bookVisitNowButton" className="book-visit-button">
			                <button
			                  className="w-fit bg-[#FF5A3C] text-white hover:bg-orange-500 disabled:bg-orange-600 py-3 px-20 rounded-sm font-semibold"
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
			                className="shadow-lg rounded-md -z-1 relative"
			              />
			          </div>
			        </div>

			        <div className="bg-[#37405E] rounded-sm max-w-[950px] mx-auto -mt-10">
			        	<div className="grid lg:grid-cols-4 grid-cols-2 justify-items-center">
			        		{_fold1.map((item, index) => (
			        			<div className="w-[170px] p-7" key={index}>
			        				<Image src={fold1icon1} alt="check" className="mx-auto mb-5" />
			        				<div className="text-center text-[20px] leading-[24px] text-white font-['News_Cycle'] font-semibold">
			        					{item}
			        				</div>
			        			</div>
			        		))}
			        	</div>
			        </div>
				</div>
			</div>
			<div className="bg-[#F2E3D5]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					<div className="grid lg:grid-cols-2 gap-8 items-center lg:justify-items-end">
			          {/* Left Content */}
			          <div className="space-y-8">
			            <div className="space-y-6">
			            	{/* Main Heading */}
							<div className="font-['Montserrat'] font-bold text-[36px] tracking-tighter mb-10">
								<span className="text-[#F15B26]">The Real Problem: </span>
								<span className="text-[#37405E]">Everything Depends on One Income Source</span>
							</div>
			            </div>
			          </div>

			          {/* Features List */}
		              <ul className="space-y-4 text-left w-fit">
		                {_fold2.map((item, itemIndex) => (
		                  <li key={itemIndex} className="flex items-start gap-2">
		                    <span 
		                      className="w-1 h-1 rounded-full mt-3 flex-shrink-0"
		                      style={{ backgroundColor: '#071C1F' }}
		                    ></span>
		                    <span className="text-[#071C1F] font-['News_Cycle'] font-semibold">
		                      {item}
		                    </span>
		                  </li>
		                ))}
		              </ul>
			        </div>
				</div>
			</div>
			<div className="bg-white">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
						{/* Left Image */}
			            <div className="">
			              <div 
			                className="relative rounded-md overflow-hidden group"
			              >
			                <Image
			                  src={fold3image1}
			                  alt=""
			                  className="w-full"
			                />
			              </div>
			            </div>

			            {/* Right Content */}
			            <div className="space-y-8 lg:ml-auto">
			              <div>
			                {/* Main Heading */}
							<div className="font-['Montserrat'] font-bold text-[36px] tracking-tighter mb-5">
								<span className="text-[#F15B26]">When Business Slows, </span>
								<span className="text-[#37405E]">What Do You Rely On?</span>
							</div>
			              </div>

			              {/* Features List */}
			              <ul className="space-y-4 text-left w-fit pl-10">
			                {_fold3.map((item, itemIndex) => (
			                  <li key={itemIndex} className="flex items-start gap-2">
			                    <span 
			                      className="w-1 h-1 rounded-full mt-3 flex-shrink-0"
			                      style={{ backgroundColor: '#071C1F' }}
			                    ></span>
			                    <span className="text-[#071C1F] font-['News_Cycle'] font-semibold">
			                      {item}
			                    </span>
			                  </li>
			                ))}
			              </ul>

			              <p className="text-2xl md:text-[20px] font-['Alata'] font-medium" style={{ color: '#000' }}>
			                  Without alternate assets, you're vulnerable. Diversifying isn't a luxuryit's a survival strategy.
			              </p>
			            </div>
			        </div>
				</div>
			</div>
			<div className="bg-[#37405E]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
			            {/* Right Content */}
			            <div className="space-y-8">
			            	{/* Main Heading */}
			            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight ">
								<span className="text-[#F15B26]">Karun Garden - </span>
								<span className="text-white">Smart Diversification for Business Minds</span>
							</div>

							<p className="text-2xl md:text-[20px] font-['Alata'] font-medium" style={{ color: '#ffffff' }}>
			                  Why Successful Business Owners Choose Land Investment
			                </p>

			              {/* Features List */}
			              <div className="space-y-4 pl-10">
			                {_fold4.map((item, index) => (
			                  <div key={index} className="flex items-center gap-4">
			                    {/* Check Icon */}
			                    <Image src={fold4icon1} alt="check" />
			                    
			                    {/* Feature Text */}
			                    <span style={{ color: '#ffffff' }}>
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
			<div className="bg-[#F2F4F5]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					{/* Main Heading */}
	            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight text-center mb-15">
						<span className="text-[#F15B26]">Exclusive </span>
						<span className="text-[#37405E]">Business Owner Advantages</span>
					</div>
					{/* Benefits Grid */}
			        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
			          {_fold5.map((benefit, index) => (
			          	<div className="group">
				            <div key={index} className="flex flex-col bg-white p-7 rounded-sm group-hover:scale-105 transition-transform duration-300 h-[285px]">
				              {/* Icon */}
				              <Image src={benefit.icon}  alt={benefit.title} />
				              
				              {/* Title */}
				              <h3 className="font-semibold mb-4 leading-tight my-5 text-[20px] font-[]">
				                {benefit.title}
				              </h3>
				              
				              {/* Description */}
				              <p className="text-[#7B7B7B] font-medium text-sm md:text-base leading-relaxed max-w-xs">
				                {benefit.description}
				              </p>
				            </div>
				        </div>
			          ))}
			        </div>
				</div>
			</div>
			<div className="bg-white">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto'] relative">
					{/* Main Heading */}
	            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight text-center">
						<span className="text-[#F15B26]">Business Community </span>
						<span className="text-[#37405E]">Testimonials</span>
					</div>

					<div className="">
						<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 mt-20">
				            {_fold6.map((testimonial) => (
					            <div
					              key={testimonial.id}
					              className="relative rounded-tl-[80px] rounded-br-[80px] p-8 md:p-10 lg:p-12 border border-[#37405E33]"
					              style={{ backgroundColor: '#ffffff' }}
					            >
					              {/* Quote Icon */}
					              <div className="absolute top-6 right-6 md:top-8 md:right-8">
					                <Image src={fold6icon2} alt="quote" />
					              </div>

					              {/* Content */}
					              <div className="text-white">
					                {/* Name and Role */}
					                <div className="mb-6">
					                  <h3 className="text-xl md:text-2xl font-bold mb-1 text-[#37405E]">
					                    {testimonial.name}
					                  </h3>
					                  <p className="text-[#202524] text-sm md:text-base opacity-80 font-thin">
					                    {testimonial.role}
					                  </p>
					                </div>

					                {/* Quote */}
					                <blockquote className="text-base md:text-lg leading-relaxed text-[#7B7B7B]">
					                  &quot;{testimonial.quote}&quot;
					                </blockquote>
					              </div>
					            </div>
					        ))}
				        </div>
				        <Image src={fold6icon1} alt="star" className="absolute top-10 left-0" />
					    <Image src={fold6icon1} alt="star" className="absolute bottom-5 right-0" />
				    </div>
				</div>
			</div>
			<div className="bg-linear-to-r from-[#FF5A3C05] to-[#37405E05]">
				<div className="max-w-[1300px] mx-auto sm:px-[50px] px-[20px] py-20 font-['Roboto']">
					{/* Main Heading */}
	            	<div className="font-['Montserrat'] font-bold text-[36px] leading-tight text-center">
						<span className="text-[#F15B26]">Secure Beyond Business - </span>
						<span className="text-[#37405E]">Invest in Land</span>
					</div>
					<div className="text-[#071C1F] font-semibold text-[20px] my-10 text-center">
						Smart businessmen don't put all eggs in one basket
					</div>
					<Link href="tel:+91 8778899100">
						<div className="mx-auto w-fit">
							<MagneticButton className="">
								<button className="cursor-pointer bg-[#f35c25] hover:bg-[#e45420] transition-colors px-10 text-lg text-white py-3 rounded-[5px]"
								onClick={() => window.centilio_connector_init.submit_call()}
								>
									<span className="text-[18px] font-semibold text-center">BOOK INVESTMENT CONSULTATION</span>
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