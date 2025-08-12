// Page 4 Content (Young Professionals)

import page4hero from "@/images/karun-garden/landing-page4/page4hero.jpg"
// '@/images/page4/page4hero.jpg'

import feature1 from "@/images/karun-garden/landing-page4/Group 283.svg"
import feature2 from "@/images/karun-garden/landing-page4/Group 284.svg"
import feature3 from "@/images/karun-garden/landing-page4/Group 285.svg"
import feature4 from "@/images/karun-garden/landing-page4/Group 286.svg"
import feature5 from "@/images/karun-garden/landing-page4/Group 287.svg"
import feature6 from "@/images/karun-garden/landing-page4/Group 288.svg"

import benefitsImage from "@/images/karun-garden/landing-page4/Rectangle 9.png" 
// '@/images/page4/Rectangle 9.png'
import checkW from "@/images/karun-garden/landing-page4/check.svg" 
// "@/images/page4/check.svg"
export const page4Content = {
  header: {
    logoUrl: "https://in-cdn1.blr1.cdn.digitaloceanspaces.com/figma-assets/images/51d4c1a12f30536f9d0d7c23139f14e49e4be9c2.png",
    logoAlt: "VKV Realty Logo",
    phoneNumber: "+91-8778899100",
    ctaText: "Call Us Now"
  },

  hero: {
    mainHeading: {
      highlight: "Still Paying ₹15,000 Rent?",
      normal: "Own Land for Same EMI!"
    },
    subheading: "Young achiever, it's time your salary worked smarter. While you excel in your career, build wealth through strategic land investment in Coimbatore's growth corridor.",
    heroImage:page4hero,
    ctaButtonText: "Book Your Visit Today"
  },

  features: {
    sectionTitle: {
      highlight: "Perfect for",
      normal: "Young Professionals"
    },
    features: [
      {
        icon: feature1,
        title: "Just ₹14L Total",
        description: "Cheaper than a car loan!"
      },
      {
        icon: feature2,
        title: "Easy EMIs",
        description: "₹12,000/month (less than rent)"
      },
      {
        icon: feature3,
        title: "Work-From-Home Ready",
        description: "Peaceful location, good connectivity"
      },
      {
        icon: feature4,
        title: "Professional Community",
        description: "Like-minded neighbors"
      },
      {
        icon: feature5,
        title: "Highway Access",
        description: "35 mins to Coimbatore IT corridor"
      },
      {
        icon: feature6,
        title: "Investment + Utility",
        description: "Live or lease for income"
      }
    ]
  },

  benefits: {
    sectionTitle: {
      highlight: "Young Achiever",
      normal: "Benefits"
    },
    icon:checkW,
    layoutImage: benefitsImage,
    benefits: [
      {
        text: "Start with just ₹1.4L down payment",
        icon: "fas fa-check-circle"
      },
      {
        text: "Parents can be co-applicants",
        icon: "fas fa-check-circle"
      },
      {
        text: "Transparent documentation process",
        icon: "fas fa-check-circle"
      },
      {
        text: "Build customized modern home",
        icon: "fas fa-check-circle"
      },
      {
        text: "No maintenance fees forever",
        icon: "fas fa-check-circle"
      },
      {
        text: "Status symbol achievement",
        icon: "fas fa-check-circle"
      }
    ]
  },

  testimonials: {
    sectionTitle: {
      highlight: "Peer",
      normal: "Success Stories"
    },
    testimonials: [
      {
        quote: "At 28, I own land! Colleagues still paying rent while I'm building wealth.",
        name: "Karthik",
        role: "Software Engineer"
      },
      {
        quote: "Best investment decision. My Bangalore friends are jealous of the price!",
        name: "Divya",
        role: "Marketing Professional"
      }
    ]
  },

  footer: {
    finalCta: {
      highlight: "Graduate from Tenant",
      normal: "to Land Owner!"
    },
    subtitle: "Join 30+ young professionals who chose smart!",
    ctaButtonText: "BOOK WEEKEND VISIT",
    contactInfo: {
      whatsapp: "+91 8778899100",
      email: "info@vkvrealty.com",
      address: "E1, Vijayasurya Residency, Appanaicken Palayam Road, Thudiyalur, Coimbatore – 641034"
    }
  }
}

// Page 5 Content (Business Owners/Investors)
import growth from "@/images/karun-garden/landing-page5/growth.svg" 
import plots from "@/images/karun-garden/landing-page5/plots.svg"
// '@/images/page5/plots.svg'
import industrialgrowth from "@/images/karun-garden/landing-page5/industrial growth.svg"
// '@/images/karun-garden/landing-page5/industrial growth.svg'
import resale from '@/images/karun-garden/landing-page5/resale.svg'
import upside from '@/images/karun-garden/landing-page5/upside.svg'
import creation from '@/images/karun-garden/landing-page5/creation.svg'

import Rectangle from '@/images/karun-garden/landing-page5/Rectangle 9.png'
import check from "@/images/karun-garden/landing-page5/check.svg"

export const page5Content = {
  header: {
    logoUrl: "https://in-cdn1.blr1.cdn.digitaloceanspaces.com/figma-assets/images/51d4c1a12f30536f9d0d7c23139f14e49e4be9c2.png",
    logoAlt: "VKV Realty Logo",
    phoneNumber: "+91-8778899100",
    ctaText: "Call Us Now"
  },

  hero: {
    mainHeading: {
      highlight: "Your Investments",
      normal: "Barely Beat Inflation?"
    },
    subheading: "As a business owner, you're used to taking risks.",
    description: "But what happens if the market slows down? Where's your backup plan? While you're focused on daily operations, inflation is silently eating your savings.",
    heroImage: "https://in-cdn1.blr1.cdn.digitaloceanspaces.com/figma-assets/images/31ef63c2487d1d3319b7ebc8c3a9f13135353191.png",
    ctaButtonText: "Book Your Visit Today",
    keyPoints: [
      { label: "Start at ₹3.5L/Cent", icon: "fas fa-check-circle" },
      { label: "7-8% Annual Appreciation", icon: "fas fa-chart-line" },
      { label: "Limited Inventory", icon: "fas fa-clock" }
    ]
  },

  problem: {
    sectionTitle: {
      highlight: "The Problem:",
      normal: "Your Money Isn't Growing"
    },
    problems: [
      {
        title: "FDs don't beat inflation",
        description: "Your savings lose value over time."
      },
      {
        title: "Mutual funds are unpredictable", 
        description: "Returns fluctuate with market volatility often."
      },
      {
        title: "Stocks bring stress",
        description: "Constant tracking and risk make them exhausting."
      },
      {
        title: "Gold just stays still",
        description: "No active growth, only holds basic value."
      }
    ]
  },

  agitation: {
    sectionTitle: {
      highlight: "The Agitation:",
      normal: "Every Delay Is Costly"
    },
    agitationImage: "/images/page5-agitation.png",
    painPoints: [
      "Land prices go up",
      "Plots disappear", 
      "Wealth creation gets harder"
    ],
    description: "Others are investing in land and winning. Safe investments = slow growth. Risky investments = sleepless nights. You need the sweet spot: High growth, low risk."
  },

  solution: {
    sectionTitle: {
      highlight: "Karun Garden",
      normal: "- Where Smart Money Multiplies"
    },
    subtitle: "Investment Intelligence Dashboard",
    solutionImage: "/images/page5-solution.png",
    investmentData: [
      { label: "Current Price", value: "₹3.5L/cent" },
      { label: "3-Year Projection", value: "₹5L/cent" },
      { label: "5-Year Potential", value: "₹6.5L/cent" },
      { label: "Annual Appreciation", value: "7-8%" },
      { label: "Beats Inflation By", value: "2-3%" }
    ]
  },

  expertReasons: {
    sectionTitle: {
      highlight: "Why Investment Experts",
      normal: "Choose Karun Garden"
    },
    reasons: [
      {
        icon: growth,
        title: "Infrastructure Catalyst",
        description: "NH83 expansion driving growth"
      },
      {
        icon: plots,
        title: "Supply Constraint", 
        description: "Only 123 plots ever"
      },
      {
        icon: industrialgrowth,
        title: "Industrial Growth",
        description: "Major companies expanding nearby"
      },
      {
        icon: resale,
        title: "Clear Title",
        description: "Easy resale when needed"
      },
      {
        icon: upside,
        title: "Lowest Entry",
        description: "Maximum upside potential"
      },
      {
        icon: creation,
        title: "Physical Asset",
        description: "Tangible wealth creation"
      }
    ]
  },

  proofPoints: {
    sectionTitle: {
      highlight: "Investment",
      normal: "Proof Points"
    },
    proofImage: Rectangle,
    icon:check,
    points: [
      "45% area appreciation (2018-2020)",
      "DTCP approval ensures legality", 
      "Bank loans for leverage",
      "No maintenance costs",
      "Rental income option",
      "Currency hedge for NRIs"
    ]
  },

  testimonials: {
    sectionTitle: {
      highlight: "Early Investor",
      normal: "Results"
    },
    testimonials: [
      {
        quote: "Bought at launch, already up 15%. Better than my equity portfolio!",
        name: "Rajesh",
        role: "Private Investor"
      },
      {
        quote: "Strategic location analysis proved right. Expecting 2x in 5 years.",
        name: "Sharma", 
        role: "Investment Advisor"
      }
    ]
  },

  footer: {
    finalCta: {
      highlight: "Intelligent",
      normal: "Investment Starts Here"
    },
    subtitle: "Smart money acts fast - only 42 plots remain!",
    ctaButtonText: "BOOK INVESTMENT CONSULTATION", 
    contactInfo: {
      whatsapp: "+91 8778899100",
      email: "info@vkvrealty.com",
      address: "E1, Vijayasurya Residency, Appanaicken Palayam Road, Thudiyalur, Coimbatore – 641034"
    }
  }
}
