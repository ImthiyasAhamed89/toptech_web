import infraSlideImg from "../assets/smart-infra-images/smartinfra1001.png";
import monitoringSlideImg from "../assets/smart-monitor-images/smart-monitoring-hero.png";
import lightingSlideImg from "../assets/smart-light-images/smart-light-hero.png";
import citySlideImg from "../assets/smart-city-hero.png";
import topTechLogo from "../assets/logos/topTechLogo.png";
import isoCertImg from "../assets/iso_certificates.jpg";
import cscLicenseImg from "../assets/iot_license.jpg";

import smartCityServiceImg from "../assets/service-images/smart-city.jpeg";
import smartLightServiceImg from "../assets/smart-light-images/smart-light.jpg";
import smartInfraServiceImg from "../assets/smart-infra-images/smart-infra.jpg";
import stadiumServiceImg from "../assets/service-images/stadium.jpg";
import facilityServiceImg from "../assets/service-images/smart-fac-service.jpg";
import scadaSystemImg from "../assets/service-images/scada-service.webp";

import client1Img from "../assets/client-images/client-1.png";
import client2Img from "../assets/client-images/client-2.png";
import client3Img from "../assets/client-images/client-3.webp";
import client4Img from "../assets/client-images/client-4.jpg";
import client5Img from "../assets/client-images/client-5.jpg";
import client6Img from "../assets/client-images/client-6.png";
import client7Img from "../assets/client-images/client-7.png";

import partner1Img from "../assets/partner-images/partner-1.webp";
import partner2Img from "../assets/partner-images/partner-2.png";
import partner3Img from "../assets/partner-images/partner-3.jpg";
import partner4Img from "../assets/partner-images/partner-4.jpg";
import partner5Img from "../assets/partner-images/partner-5.webp";
import partner6Img from "../assets/partner-images/partner-6.png";

import indoorLedHero from "../assets/led-indoor-images/indoor-ref2.jpg";
import indoorLedRef1 from "../assets/led-indoor-images/indoor-ref.jpg";
import indoorLedRef2 from "../assets/led-indoor-images/led-in-ref2.jpg";
import indoorLedRef3 from "../assets/led-indoor-images/led-in-ref3.jpg";
import indoorLedRef4 from "../assets/led-indoor-images/indoor-ref3.jpeg";

import outdoorLedHero from "../assets/led-outdoor-images/outdoor-ref3.jpg";
import outdoorLedRef1 from "../assets/led-outdoor-images/led-out-ref1.webp";
import outdoorLedRef0 from "../assets/led-outdoor-images/outdoor-ref0.webp";
import outdoorLedRef3 from "../assets/led-outdoor-images/led-out-ref3.webp";
import outdoorLedRef4 from "../assets/led-outdoor-images/led-out-ref4.webp";
import outdoorLedRef5 from "../assets/led-outdoor-images/led-out-ref5.jpg";
import outdoorLedRef6 from "../assets/led-outdoor-images/outdoor-ref2.jpg";

import dmsLedHero from "../assets/dms-images/dms-hero1.jpg";
import dmsLedRef1 from "../assets/dms-images/led-dms-ref.jpg";
import dmsLedRef2 from "../assets/dms-images/led-dms-ref2.jpg";
import dmsLedRef3 from "../assets/dms-images/dms1.jpg";
import dmsLedRef4 from "../assets/dms-images/dms-ref8.jpg";
import dmsLedRef5 from "../assets/dms-images/dms-ref5.jpg";
import dmsLedRef6 from "../assets/dms-images/dms-ref6.jpg";

import sportsLedHero from "../assets/led-sports-images/sports-hero.jpg";
import sportsLedRef1 from "../assets/led-sports-images/led-sports-ref1.jpg";
import sportsLedRef2 from "../assets/led-sports-images/led-sports-ref2.webp";
import sportsLedRef3 from "../assets/led-sports-images/led-sports-ref3.jpg";
import sportsLedRef4 from "../assets/led-sports-images/led-sports-ref7.png";
import sportsLedRef5 from "../assets/led-sports-images/led-sports-ref8.png";
import sportsLedRef6 from "../assets/led-sports-images/led-sports-ref6.jpeg";

export const BRAND = {
  name: "TOP.TECH",
  logo: topTechLogo,
  mailingAddress: "P.O.Box 325334, Riyadh 13211, KSA",
  tel: "+966 11 278 3888",
  fax: "+966 11 248 8720",
  email: "info@top-tech.sa",
  websiteUrl: "https://top-tech.sa/",
};

export const SLIDESHOW_DATA = [
  {
    id: "smart-infrastructure",
    tag: "01 • SMART INFRASTRUCTURE",
    title: "Resilient Smart Infrastructure for KSA",
    subtitle:
      "Advanced smart city solutions, SHM, SCADA, facility management, smart street lighting, LED manufacturing, and IoT-powered infrastructure delivering intelligent, connected, and sustainable solutions across Saudi Arabia",
    image: infraSlideImg,
    ctaText: "Explore Infrastructure",
    ctaHref: "/solutions/smart-infrastructure",
    highlights: [
      "Smart City & IoT Solutions",
      "SHM, SCADA & Facility Management",
      "Smart Street Lighting & LED Manufacturing",
    ],
  },
  {
    id: "smart-monitoring",
    tag: "02 • SMART MONITORING",
    title: "Real-Time Command & Smart Monitoring",
    subtitle:
      "Real-time smart monitoring, continuous data tracking, intelligent fault detection, and 24/7 system oversight to ensure reliable and efficient operations.",
    image: monitoringSlideImg,
    ctaText: "View Smart Solutions",
    ctaHref: "/solutions/smart-monitoring",
    highlights: [
      "24/7 Smart Monitoring",
      "Real-Time Fault Detection",
      "Intelligent System Alerts",
    ],
  },
  {
    id: "smart-lighting",
    tag: "03 • SMART STREET LIGHTING",
    title: "Intelligent Smart Street Lighting Systems",
    subtitle:
      "Automated dimming, fault diagnostics, and energy optimization engineered for modern avenues, districts, and urban corridors.",
    image: lightingSlideImg,
    ctaText: "Discover Smart Street Lighting",
    ctaHref: "/solutions/smart-street-lighting",
    highlights: [
      "Automated Status & Faults",
      "Energy Efficiency",
      "Centralized Control",
    ],
  },
  {
    id: "smart-city",
    tag: "04 • SMART CITY",
    title: "Connected Smart City Ecosystems",
    subtitle:
      "Silicon-to-software urban intelligence uniting connected mobility, public safety, and sustainable municipal operations.",
    image: citySlideImg,
    ctaText: "Start Consultation",
    ctaHref: "#contact",
    highlights: [
      "Connected Urban Systems",
      "Data-Driven Operations",
      "Riyadh & KSA Scale",
    ],
  },
];
export {
  SMART_SOLUTION_PAGES,
  SMART_INFRASTRUCTURE_DETAIL,
  SMART_SOLUTION_FULL_PAGES,
} from "./smartSolutionDetails";
// export const SMART_SOLUTION_PAGES = [
//   {
//     slug: 'smart-city',
//     title: 'Smart City',
//     highlights: [
//       'Unified urban command & connected city operations',
//       'Real-time sensors, analytics & automated alerts',
//       'Aligned with Saudi Vision 2030 urban development',
//     ],
//     children: [
//       {
//         slug: 'smart-parking',
//         title: 'Smart Parking',
//         highlights: [
//           'Live bay occupancy detection & guidance signage',
//           'Reduced search traffic & smoother entry/exit flow',
//           'Usage analytics for commercial & municipal zones',
//         ],
//       },
//       {
//         slug: 'smart-monitoring',
//         title: 'Smart Monitoring',
//         highlights: [
//           'Centralized telemetry & real-time status dashboards',
//           'Automated threshold alerts & incident tracking',
//           'Proactive maintenance before service disruption',
//         ],
//       },
//       {
//         slug: 'smart-pole',
//         title: 'Smart Pole',
//         highlights: [
//           'Modular smart lighting + sensor & connectivity ready',
//           'Reduced street clutter with multi-service integration',
//           'Remote diagnostics & lower lifecycle maintenance',
//         ],
//       },
//       {
//         slug: 'smart-waste-management',
//         title: 'Smart Waste Management',
//         highlights: [
//           'Bin fill-level monitoring & overflow alerts',
//           'Dynamic route planning & fuel/fleet optimization',
//           'Cleaner public spaces & operational reporting',
//         ],
//       },
//     ],
//   },
//   {
//     slug: 'smart-infrastructure',
//     title: 'Smart Infrastructure',
//     highlights: [
//       'High-speed enterprise LAN/WAN & Wi-Fi architecture',
//       'Hybrid & KSA-hosted cloud readiness',
//       'Redundant power, failover & uptime monitoring',
//     ],
//   },
//   {
//     slug: 'smart-lighting',
//     title: 'Smart Street Lighting',
//     highlights: [
//       'Automated dimming schedules & remote control',
//       'Instant fault & outage notifications',
//       'Measurable energy & maintenance savings',
//     ],
//   },
//   {
//     slug: 'smart-security',
//     title: 'Smart Monitoring',
//     highlights: [
//       'NCA ECC & data protection alignment',
//       'Network segmentation & endpoint protection',
//       'Security audits & continuous hardening',
//     ],
//   },
// ];

export const HERO_DATA = {
  badge: "RIYADH • KINGDOM OF SAUDI ARABIA",
  titleStart: "Next-Gen IT &",
  titleHighlight: "Cybersecurity",
  titleEnd: "for Saudi Enterprises",
  subtitle:
    "We engineer resilient cloud infrastructure, 24/7 managed IT operations, and NCA-aligned security solutions built to power business growth across KSA.",
  primaryCta: "Book Free Consultation",
  secondaryCta: "Explore Solutions",
  highlights: [
    "NCA ECC & PDPL Ready",
    "24/7 Riyadh SOC & NOC",
    "Bilingual Arabic & English Team",
  ],
};

export const STATS_DATA = [
  //   {
  //     value: 'Mission',
  //     label:
  //       'To successfully implement smart solutions and services for our clients and partners through effective planning, and execution.',
  //   },
  //   {
  //     value: 'Vision',
  //     label:
  //       'To be the technology leader in the Saudi market to develop smart solutions.',
  //   },
  //   {
  //     value: 'Values',
  //     items: [
  //       'Transparency',
  //       'Innovation',
  //       'Partnerships',
  //       'Efficiency',
  //       'Effectiveness',
  //     ],
  //   },
];

export const SERVICES_DATA = [
  {
    id: "managed-it",
    code: "01",
    title: "SMART CITY",
    image: smartCityServiceImg,
    description:
      "TOP.TECH  Smart City Platform is a high-reliability software suite providing centralized control, graphical data visualization, and decision-support reporting. Communicating with field sensors and measurement devices over wired and wireless networks, the platform unifies city infrastructure",
    points: [
      "smart Street lighting, environmental sensing, traffic, police, and municipal administration.",
      " one scalable cloud-connected ecosystem aligned",
      "with international sustainability standards (supporting 6 UN Sustainable Development Goals)",
    ],
  },
  {
    id: "cybersecurity",
    code: "02",
    title: "SMART STREET LIGHTING SYSTEM",
    image: smartLightServiceImg,
    description:
      "Public street lighting provides a city-wide, 24/7 powered network acting as an urban nervous system. Our City Lighting Management Platform enables remote dimming, scheduling, fault detection, and energy savings across indoor and outdoor lighting infrastructure, while turning street poles into multi-purpose hosts for cameras, environmental sensors, traffic counters, and EV chargers. ",
    points: [
      "System architecture connects Wireless Lamp Controllers ",
      "Gateways via Internet/GPRS to a central Monitoring Server",
      " Personal Computer and Mobile App",
    ],
  },
  {
    id: "cloud",
    code: "03",
    title: "SMART INFRASTRUCTURE MONITORING SYSTEM",
    image: smartInfraServiceImg,
    description:
      "Real-time structural health monitoring and turnkey DIGITEX sensor systems designed to track the safety and performance of bridges, buildings, dams, and critical infrastructure across Saudi Arabia",
    points: [
      "Real-Time SHM & Sensor Telemetry",
      "DIGITEX European Monitoring Systems",
      "Bridges, Buildings, Dams & Mines",
    ],
  },
  {
    id: "software",
    code: "04",
    title: "SMART STADIUMS",
    image: stadiumServiceImg,
    description:
      "TOP.TECH Connected venue operations featuring perimeter LED sports displays, smart crowd flow, parking guidance, and centralized stadium telemetry across Saudi Arabia.",
    points: [
      "Broadcast-Grade LED Sports Displays",
      "Smart Crowd & Parking Guidance",
      "Centralized Venue Telemetry",
    ],
  },
  {
    id: "software",
    code: "05",
    title: "SCADA SYSTEMS",
    image: scadaSystemImg,
    description:
      "Our wireless and wired SCADA systems provide centralized real-time monitoring and remote control across petrochemical plants, oil and gas pipelines, water and flood-drainage networks, reservoirs, food manufacturing, and electrical power grids",
    points: [
      " Core functions include remote equipment telemetry,",
      "real-time data processing &  graphical HMI displays",
      "emergency alarms, historical data archiving",
    ],
  },
  {
    id: "software",
    code: "06",
    title: "SMART FACILITY MANAGEMENT",
    image: facilityServiceImg,
    description:
      "The Smart Asset/Facility Health Management System (SAMS) integrates precision sensors, data acquisition units, and analytical software to monitor structural integrity in real time, predict failures, schedule preventive maintenance, and extend asset lifespan.",
    points: [
      "Custom interfaces support 3D models",
      "Animations, GIS maps",
      "Charts, and Automated alerts.",
    ],
  },
];
export const lifecycleSteps = [
  {
    step: "01",
    badge: "Scope & Integration",
    title: "Broad Range of Needs",
    description:
      "Design, supply, and integration of complete electronic systems—from standalone boards to turnkey Smart City Solutions, Smart & Energy-Saving Lighting, Smart Infrastructure, and Digital Display Systems—seamlessly integrated with existing client infrastructure.",
    highlights: [
      "Turnkey Smart Systems",
      "Seamless Integration",
      "Standalone to Enterprise",
    ],
  },
  {
    step: "02",
    badge: "End-to-End Delivery",
    title: "Tailor-Made One-Stop Solutions",
    description:
      "Acting as consultant, designer, manufacturer, software and systems integrator, project manager, and maintenance provider, allowing clients to test and verify full system functionality prior to on-site installation.",
    highlights: [
      "Pre-Installation Verification",
      "Single-Source Accountability",
      "Custom Architecture",
    ],
  },
  {
    step: "03",
    badge: "Innovation & Engineering",
    title: "Research & Development",
    description:
      "Custom hardware, circuit boards, software, interfaces, and communication protocols engineered for specialized requirements.",
    highlights: [
      "Custom PCB & Hardware",
      "Bespoke Protocols",
      "In-House Software R&D",
    ],
  },
  {
    step: "04",
    badge: "Build & Deployment",
    title: "Manufacturing, Delivery & Commissioning",
    description:
      "Sub-system manufacturing, factory acceptance and functional testing, on-site installation supervision, trial-period support, and multi-level operator training.",
    highlights: [
      "Factory Acceptance Testing",
      "On-Site Supervision",
      "Operator Training",
    ],
  },

  {
    step: "05",
    badge: "Long-Term Reliability",
    title: "Long-Term System Reliability & Support",
    description:
      "Reliable long-term system support with guaranteed spare parts availability for at least 10 years, software maintenance tools, 24/7 remote monitoring, plug-and-play modular hardware, standard warranties of up to 5 years (up to 10 years for franchise/concession contracts), complete documentation in software and local languages, and technical knowledge transfer.",
    highlights: [
      "24/7 Remote Monitoring",
      "10-Year Spare Parts Guarantee",
      "Up to 5-Year Standard Warranty",
    ],
  },
];

export const ABOUT_US_DATA = {
  eyebrow: "ABOUT US",
  heading: "About Us",
  isoImage: isoCertImg,
  cscImage: cscLicenseImg,
  isoCaption: "ISO 9001:2015 • ISO 14001:2015 • ISO 45001:2018",
  cscTitle: "CSC / IoT License",
  cscCaption:
    "Certified and licensed smart infrastructure and IoT capability in Saudi Arabia.",

  paragraphs: [
    "TOP.TECH has been operating since 1999 in the field of technical engineering development, specializing in electronic circuits and software, and providing smart electronic solutions in the fields of energy, control, and communications.",

    "The company's philosophy is based on developing technological solutions that address actual customer needs, leveraging engineering expertise, research and development, and systems integration to deliver practical, implementable, and operational solutions.",

    "Our  management system are certified to ISO 9001:2015 – ISO 14001:2015-ISO 45001:2018.",

    "The company also supports the local development, manufacturing, and assembly of electronic solutions and systems according to the requirements and scope of each project, while working to utilize modern technologies to meet market and customer needs.",
  ],

  pillars: [
    {
      title: "VISION",
      description:
        "To be a technology leader in the Saudi market to develop smart solutions",
    },
    {
      title: "MISSION",
      description:
        "To successfully implement smart solutions and services for our clients and partners through effective planning and implementation",
    },
    {
      title: "VALUES",
      items: [
        "Transparency",
        "Innovation",
        "Partnerships",
        "Efficiency",
        "Effectiveness",
      ],
    },
  ],

  expertsTitle: "The Experts in Smart Solutions and Management",

  metrics: [
    { value: "25+", label: "Years of Field Experience" },
    { value: "100%", label: "Customer Satisfaction" },
    { value: "100,000+", label: "Sensors Automated" },
  ],
};

export const CLIENTS_DATA = [
  { id: "c1", name: "Client 01", image: client1Img },
  { id: "c2", name: "Client 02", image: client2Img },
  { id: "c3", name: "Client 03", image: client3Img },
  { id: "c4", name: "Client 04", image: client4Img },
  { id: "c5", name: "Client 04", image: client5Img },
  { id: "c6", name: "Client 04", image: client6Img },
  { id: "c7", name: "Client 04", image: client7Img },
];

export const PARTNERS_DATA = [
  { id: "p1", name: "Partner 01", image: partner1Img },
  { id: "p2", name: "Partner 02", image: partner2Img },
  { id: "p3", name: "Partner 03", image: partner3Img },
  { id: "p4", name: "Partner 04", image: partner4Img },
  { id: "p5", name: "Partner 05", image: partner5Img },
  { id: "p6", name: "Partner 06", image: partner6Img },
];
export const LED_SCREEN_PAGES = [
  {
    slug: "indoor-led-video-displaying",
    title: "Indoor LED Video Walls",
    tag: "LED SCREEN • INDOOR",
    heroImage: indoorLedHero,
    referenceImages: [
      { src: indoorLedRef1, caption: "Corporate Lobby & Reception Wall" },
      { src: indoorLedRef2, caption: "Auditorium & Command Center Display" },
      { src: indoorLedRef3, caption: "Auditorium & Command Center Display" },
      { src: indoorLedRef4, caption: "Auditorium & Command Center Display" },
    ],
    description:
      " Ultra-high-resolution indoor displays for conference halls, control rooms, dispatch centers, malls, hospitals, and stages. Incorporates PWM constant-current driver ICs, per-module calibration, advanced heat dissipation, front-access modular maintenance, and redundant bidirectional data transmission so screens stay active even if an inter-cabinet cable disconnects",

    highlights: [
      "Fine Pixel Pitch (P1.2 – P2.5)",
      "Seamless Modular Video Wall",
      "Flicker-Free 4K Video Playback",
      "24/7 Continuous Enterprise Duty",
    ],

    specs: [
      { label: "Pixel Pitch", value: "P1.2 – P2.5" },
      { label: "Brightness", value: "600–1,200 nits" },
      { label: "IP Rating", value: "IP20 – IP30" },
      { label: "Refresh Rate", value: "3,840 Hz" },
      { label: "Display Technology", value: "SMD / COB LED" },
    ],
  },
  {
    slug: "outdoor-led-video-displaying",
    title: "Outdoor LED Video Walls",
    tag: "LED SCREEN • OUTDOOR",
    heroImage: outdoorLedHero,
    referenceImages: [
      {
        src: outdoorLedRef6,
        caption: "Commercial Plaza & Public Square Screen",
      },
      { src: outdoorLedRef1, caption: "Building Facade & Digital Billboard" },
      {
        src: outdoorLedRef0,
        caption: "Commercial Plaza & Public Square Screen",
      },
      {
        src: outdoorLedRef3,
        caption: "Commercial Plaza & Public Square Screen",
      },
      {
        src: outdoorLedRef4,
        caption: "Commercial Plaza & Public Square Screen",
      },
      {
        src: outdoorLedRef5,
        caption: "Commercial Plaza & Public Square Screen",
      },
    ],
    highlights: [
      "High Brightness for Direct Daylight",
      "IP65+ Dust & Weather Protection",
      "Automatic Ambient Light Dimming",
      "Remote Multi-Screen Scheduling",
    ],
    description:
      "High-brightness, high-contrast, high-refresh-rate LED video walls for building facades, rooftops, highways, plazas, parks, and schools. Features low-color-shift LEDs, per-module brightness calibration for uniform maintenance replacement, low voltage energy-saving operation, modular sizing, and front/rear service access",

    specs: [
      {
        label: "Energy Efficiency",
        value: "Energy-Saving Common Cathode Technology",
      },
      {
        label: "Protection",
        value: "IP6X Protection",
      },
      {
        label: "Cabinet Design",
        value: "All-Aluminium Unit Design",
      },
      {
        label: "Temperature Resistance",
        value: "Withstands Temperatures up to 70°C",
      },
      {
        label: "Refresh Rate",
        value: "High Refresh Rate",
      },
      {
        label: "Brightness",
        value: "Up to 10,000 Nits",
      },
    ],
  },
  {
    slug: "dms-display-for-its",
    title: "DMS Display for ITS",
    tag: "LED SCREEN • INTELLIGENT TRANSPORT",
    heroImage: dmsLedHero,
    referenceImages: [
      { src: dmsLedRef1, caption: "Municipal Awareness Gantry DMS" },
      { src: dmsLedRef2, caption: "Nighttime Highway Message Sign" },
      { src: dmsLedRef3, caption: "Seatbelt & Speed Enforcement Gantry" },
      { src: dmsLedRef4, caption: "Roadside Cabinet & CCTV Pole" },
      { src: dmsLedRef5, caption: "Access Gate & Overhead Sensor Gantry" },
      { src: dmsLedRef6, caption: "Directional Arrow & Warning VMS" },
    ],
    highlights: [
      "Real-Time Traffic & Incident Alerts",
      "High-Legibility Long-Distance Optics",
      "NTCIP / ITS Protocol Integration",
      "24/7 Automated Telemetry & Health Check",
    ],
    description:
      "Certified LED dynamic message signs designed for highways, expressways, tunnels, bridges, urban roads, and transportation networks. Displays real-time traffic information, road conditions, speed limits, lane control instructions, incident alerts, safety warnings, diversion routes, and multilingual messages. Integrated with Intelligent Transportation Systems (ITS) platforms, traffic management centers, sensors, and control systems to support real-time traffic monitoring, improve road safety, optimize traffic flow, and enhance driver awareness.",

    specs: [
      {
        label: "Application",
        value: "Highways, Expressways, Tunnels & Urban Roads",
      },
      {
        label: "Display Technology",
        value: "LED-Based Dynamic Message Display System",
      },
      {
        label: "Information Display",
        value: "Real-Time Traffic Updates, Safety Alerts & Road Messages",
      },
      {
        label: "Visibility",
        value: "High-Brightness Display with Wide Viewing Angle",
      },
      {
        label: "Integration",
        value: "Traffic Management Center (TMC) & ITS Platforms",
      },
      {
        label: "Control System",
        value: "Remote Monitoring & Centralized Content Management",
      },
    ],
  },
  {
    slug: "led-sports-displays",
    title: "LED Sports Displays",
    tag: "LED SCREEN • STADIUM & ARENA",
    heroImage: sportsLedHero,
    referenceImages: [
      { src: sportsLedRef1, caption: "Stadium Perimeter LED Display System" },
      {
        src: sportsLedRef2,
        caption: "Stadium Giant Screen & Immersive Display",
      },
      { src: sportsLedRef3, caption: "Digital Stadium Scoreboard" },
      { src: sportsLedRef4, caption: "Main Stadium Scoreboard" },
      { src: sportsLedRef5, caption: "Stadium LED Display Installation" },
      { src: sportsLedRef6, caption: "Outdoor Stadium Information Display" },
    ],
    highlights: [
      "Perimeter & Giant Scoreboard Formats",
      "Impact-Resistant Protective Mask & Top Pad",
      "Ultra-High Refresh Rate for Live Broadcast",
      "Instant Score, Timer & Sponsor Sync",
    ],
    description:
      "Certified electronic scoreboards and giant screens for international/club stadiums, Olympic venues, motorsport/equestrian/cycling tracks, indoor arenas, and aquatic centers. Displays live scores, player names, lane numbers, multilingual text, and match clocks; swimming systems integrate starting horns, starting blocks, and touchpads certified by international sports federations",

    specs: [
      {
        label: "Application",
        value: "Stadiums, Sports Arenas & Outdoor Venues",
      },
      {
        label: "Display Technology",
        value: "High-Resolution LED Display Technology",
      },
      {
        label: "Visual Performance",
        value: "High Brightness, Clear Images & Smooth Motion",
      },
      {
        label: "Display Content",
        value: "Live Video, Graphics, Text & Digital Content",
      },
      {
        label: "Control System",
        value: "Centralized Content Management & Remote Control",
      },
    ],
  },
];

export const SECTORS_DATA = [
  "Finance & FinTech",
  "Healthcare",
  "Retail & E-Commerce",
  "Logistics & Supply Chain",
  "Construction & Real Estate",
  "Enterprise & Public Sector",
];
