export interface PackageItem {
  id: string;
  name: string;
  badge?: string;
  badgeType?: "popular" | "new" | "standard";
  idealFor: string;
  summary: string;
  specs: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  businessName: "SafeEye Security",
  legalEntity: "SafeEye Security Systems & Automation",
  owner: "Mr Ikponmwosa Uhunmwangho",
  area: "Ikpoba Hill, Benin City",
  state: "Edo State",
  country: "Nigeria",
  
  // Single source of truth for the survey request link
  surveyFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-SURVEY-FORM/viewform",
  
  // WhatsApp direct contact link for Benin City enquiries
  whatsappUrl: "https://wa.me/2349059579977?text=Hello%20SafeEye%20Security%2C%20I%20would%20like%20to%20inquire%20about%20a%20security%20installation",

  headline: "Commercial & Residential CCTV and Gate Automation in Benin City",
  subheadline: "Engineered security systems designed for Nigerian power realities. Watch your compound live on your smartphone, day or night.",
  
  buttonText: "Request a Site Survey",
  whatsappButtonText: "Chat on WhatsApp",
  enquireNotice: "Enquire today to schedule your on-site engineering assessment",

  chatbaseBotId: process.env.NEXT_PUBLIC_CHATBASE_BOT_ID || "h2OqKpna8ww9rY-jub6zt",

  // Installation Packages (Clean corporate comparison)
  packages: [
    {
      id: "home-4-cam",
      name: "4-Camera Residential Kit",
      badge: "Most Popular for Homes",
      badgeType: "popular",
      idealFor: "Bungalows, Duplexes & Family Compounds",
      summary: "Complete perimeter surveillance engineered to keep your home safe with 24/7 mobile monitoring.",
      specs: [
        "4x Weatherproof HD Bullet/Dome Cameras",
        "Smart Infrared & Color Night Vision",
        "Mobile App Live View (iOS & Android)",
        "Dedicated DVR/NVR with Continuous Recording",
        "Neat Concealed Conduit & Weather-Resistant Wiring",
        "Solar & Inverter Backup Power Compatible",
      ],
    },
    {
      id: "commercial-8-cam",
      name: "8-Camera Business & Church Kit",
      badge: "High-Traffic Coverage",
      badgeType: "standard",
      idealFor: "Shops, Supermarkets, Offices & Churches",
      summary: "Comprehensive multi-point surveillance protecting entrances, cash points, congregation areas, and parking.",
      specs: [
        "8x High-Definition Wide-Angle Cameras",
        "High-Clarity Cash Counter & Entrance Focus",
        "Multi-User Smartphone Access for Owners & Managers",
        "High-Capacity DVR/NVR with Long Storage Backup",
        "Motion Detection Alerts & Instant Video Playback",
        "Heavy-Duty Cable Trunking for Public Spaces",
      ],
    },
    {
      id: "gate-automation",
      name: "Solar Gate & Perimeter Automation",
      badge: "New Service",
      badgeType: "new",
      idealFor: "Sliding & Swing Compound Gates",
      summary: "Motorized automatic gate systems with keyfob remote controls and backup battery systems.",
      specs: [
        "Heavy-Duty Electric Gate Motor with Steel Rack",
        "Long-Range Remote Keyfobs (Open from your car)",
        "Solar Panel & Dual Battery Backup for Power Outages",
        "Anti-Crush Infrared Obstacle Safety Sensors",
        "Manual Key Release Bypass for Emergencies",
        "Professional Heavy Welding & Mounting Alignment",
      ],
    },
  ] as PackageItem[],

  // 4-Step Process Timeline
  processTimeline: [
    {
      number: "01",
      title: "Free Benin City Site Inspection",
      tagline: "In-Person Physical Assessment",
      description: "Our security technician visits your compound in Ikpoba Hill, GRA, or greater Benin City to check fence lines, blind spots, gate mechanics, and night lighting.",
    },
    {
      number: "02",
      title: "Custom Wiring & Inverter Plan",
      tagline: "Tailored Engineering Specification",
      description: "We map out clean conduit pathways and design the power integration so your surveillance stays online through public power switchovers and inverter systems.",
    },
    {
      number: "03",
      title: "Neat 1-Day Professional Installation",
      tagline: "Concealed Cables & Zero Clutter",
      description: "Our certified technicians arrive with all necessary equipment, securely mount all cameras, terminate cables neatly in industrial boxes, and test every feed.",
    },
    {
      number: "04",
      title: "Phone App Training & Support",
      tagline: "Live Feed Handover & Direct Warranty",
      description: "We configure the secure mobile viewing app on your smartphone, teach you how to check playback, and provide local ongoing technical support.",
    },
  ] as ProcessStep[],

  faqs: [
    {
      question: "Can I watch my cameras on my phone?",
      answer: "Yes. Most of our customers do. We configure the mobile viewing app on your smartphone so you can watch live video feeds and view recorded footage from anywhere.",
    },
    {
      question: "Does it work without light?",
      answer: "Yes. All cameras are equipped with infrared and smart night vision to record clearly in total darkness. During the physical survey we inspect your property and configure the system with seamless inverter and solar backup compatibility so your cameras record continuously through power outages.",
    },
    {
      question: "How many cameras do I need?",
      answer: "It depends on your building layout, gate position, and compound perimeter. We determine the exact camera positions and coverage during the on-site survey to eliminate blind spots.",
    },
    {
      question: "Do you do gate automation?",
      answer: "Yes, gate automation is our newest service. We inspect your existing gate mechanism, align the motor track, and install solar/battery backup systems so it opens smoothly from your car remote.",
    },
    {
      question: "How do I get a price?",
      answer: "We provide itemized quotes only after an in-person site survey. Every property in Benin City has unique wiring runs and mounting requirements. Visit our Packages & Process page to request a site survey and schedule an assessment.",
    },
  ] as FaqItem[],

  disclaimers: {
    gallery: "Illustrative system layouts showing residential, commercial, and gate automation capabilities. Exact camera placement is planned during your physical site survey.",
    footer: "SafeEye Security delivers professional CCTV installation and gate automation across Benin City, Edo State.",
  },

  contactDetails: {
    base: "Ikpoba Hill, Benin City, Edo State, Nigeria",
    operatingHours: "Monday – Saturday: 8:00 AM – 6:00 PM",
    coverageZones: [
      "Ikpoba Hill & Aduwawa",
      "GRA & Airport Road",
      "Uselu & Ugbowo Corridor",
      "Sapele Road & Limit Area",
      "Upper Mission & Ekenwan",
      "Greater Benin City Metropolis",
    ],
    pricingPolicy: "Itemized quotes are provided strictly following an in-person site inspection. No unverified estimates.",
  },

  // Backward-compatibility aliases
  get steps() {
    return this.processTimeline.map((p) => ({
      number: parseInt(p.number, 10),
      title: p.title,
      description: p.description,
    }));
  },
  get services() {
    return this.packages.map((pkg) => ({
      id: pkg.id,
      title: pkg.name,
      badge: pkg.badge,
      description: pkg.summary,
      iconName: "ShieldCheck",
      image: pkg.id === "home-4-cam" ? "/images/home.jpg" : pkg.id === "commercial-8-cam" ? "/images/shop-church.jpg" : "/images/gate.jpg",
      alt: pkg.name,
    }));
  },
};
