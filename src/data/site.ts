export interface ServiceItem {
  id: string;
  title: string;
  badge?: string;
  description: string;
  iconName: "Home" | "Building2" | "ShieldCheck";
  image: string;
  alt: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  businessName: "SafeEye Security",
  owner: "Mr Ikponmwosa Uhunmwangho",
  area: "Ikpoba Hill, Benin City",
  state: "Edo State",
  country: "Nigeria",
  
  // Single source of truth for the survey request link (Phase 5 requirement)
  // Can be an external Google Form, or set to "#survey-modal" for the built-in direct booking form
  surveyFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-SURVEY-FORM/viewform",
  
  headline: "CCTV and gate automation for homes, shops and churches in Benin City",
  subheadline: "Watch your property from your phone, day or night",
  
  buttonText: "Request a Site Survey",
  enquireNotice: "Enquire today to schedule your on-site assessment",
  
  // Optional Chatbase Agent ID (from Phase 7: Chatbot)
  // When set, Chatbase embed script will load. A built-in assistant is also available!
  chatbaseBotId: process.env.NEXT_PUBLIC_CHATBASE_BOT_ID || "",

  services: [
    {
      id: "home-cctv",
      title: "Home CCTV",
      description: "Keep your residence secure with clear video coverage configured so you can watch your property live on your phone, day or night.",
      iconName: "Home",
      image: "/images/home.jpg",
      alt: "Home security monitoring with mobile phone camera feed view",
    },
    {
      id: "shop-church-cctv",
      title: "Shop and Church CCTV",
      description: "Deter theft and monitor compound grounds, entrances, and congregation halls with reliable multi-camera coverage.",
      iconName: "Building2",
      image: "/images/shop-church.jpg",
      alt: "Security camera installation overlooking commercial shop and church compound",
    },
    {
      id: "gate-automation",
      title: "Gate Automation",
      badge: "New",
      description: "Modern automated gate motors for smooth, secure compound access without having to step out of your car.",
      iconName: "ShieldCheck",
      image: "/images/gate.jpg",
      alt: "Automated compound security gate system installation",
    },
  ] as ServiceItem[],

  steps: [
    {
      number: 1,
      title: "Request a Site Survey",
      description: "Tap the button to fill our quick request. Tell us whether you need security for a home, shop, or church compound.",
    },
    {
      number: 2,
      title: "We Visit & Recommend",
      description: "Our security technician visits your site in Ikpoba Hill or Benin City to evaluate blind spots, night lighting, and gate access.",
    },
    {
      number: 3,
      title: "We Install & You Watch on Your Phone",
      description: "We fit the equipment cleanly, train you on the mobile app, and ensure you can monitor your property anywhere you are.",
    },
  ] as StepItem[],

  faqs: [
    {
      question: "Can I watch my cameras on my phone?",
      answer: "Yes. Most of our customers do. We set it up so you can watch from your phone.",
    },
    {
      question: "Does it work without light?",
      answer: "Yes. Cameras are chosen to see at night. During the survey we check your property and recommend the right ones.",
    },
    {
      question: "How many cameras do I need?",
      answer: "It depends on your building, gate and compound. We decide this at the site survey.",
    },
    {
      question: "Do you do gate automation?",
      answer: "Yes, it is a new service. Request a site survey and we will look at your gate.",
    },
    {
      question: "How do I get a price?",
      answer: "We give quotes only after a site survey. Tap Request a Site Survey to start.",
    },
  ] as FaqItem[],

  disclaimers: {
    gallery: "Sample illustrations (AI-generated). Real project photos coming soon.",
    footer: "Images are AI-generated illustrations. SafeEye Security delivers professional installation in Benin City.",
  },

  // Facts strictly from Card 35 (Never invent unverified details)
  contactDetails: {
    area: "Ikpoba Hill, Benin City, Edo State",
    owner: "Mr Ikponmwosa Uhunmwangho",
    pricingPolicy: "Quotes and equipment recommendations are provided strictly after an in-person site survey.",
    // Placeholders for items to be confirmed by client actor:
    phonePlaceholder: "TODO: Confirmed phone number upon client handoff",
  },
};
