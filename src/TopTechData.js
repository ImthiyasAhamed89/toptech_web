import infraSlideImg from './assets/smartinfra1001.jpg';
import monitoringSlideImg from './assets/smartmonitoring1001.jpg';
import lightingSlideImg from './assets/smartlight1001.jpg';
import citySlideImg from './assets/smartcity1001.jpg';
import topTechLogo from './assets/topTechLogo.png';
import isoCertImg from './assets/iso_certificates.jpg';
import cscLicenseImg from './assets/iot_license.jpg';

import smartCityServiceImg from './assets/smart-city.jpeg';
import smartLightServiceImg from './assets/smart-light.jpg';
import smartInfraServiceImg from './assets/smart-infra.jpg';
import stadiumServiceImg from './assets/stadium.jpg';

export const BRAND = {
  name: 'TOP.TECH',
  logo: topTechLogo,
  city: 'Riyadh, Saudi Arabia',
  tel: '+966 11 278 3888',
  fax :'+966 11 248 8720',
  email: 'info@top.tech.sa',

  websiteUrl: 'https://top-tech.sa/',
};

export const SLIDESHOW_DATA = [
  {
    id: 'smart-infrastructure',
    tag: '01 • SMART INFRASTRUCTURE',
    title: 'Resilient Smart Infrastructure for KSA',
    subtitle:
      'High-availability enterprise networks, cloud-ready data layers, and scalable digital foundations across Riyadh and the Kingdom.',
    image: infraSlideImg,
    ctaText: 'Explore Infrastructure',
    ctaHref: '#services',
    highlights: [
      'Hybrid & KSA Cloud Ready',
      '99.99% Uptime Architecture',
      'Vision 2030 Aligned',
    ],
  },
  {
    id: 'smart-monitoring',
    tag: '02 • SMART MONITORING',
    title: 'Real-Time Command & Smart Monitoring',
    subtitle:
      'Continuous telemetry, proactive anomaly detection, and 24/7 operations oversight that keep mission-critical systems running smoothly.',
    image: monitoringSlideImg,
    ctaText: 'View Smart Solutions',
    ctaHref: '#why-us',
    highlights: [
      '24/7 Live Telemetry',
      'Proactive Alerting',
      'Zero-Trust Oversight',
    ],
  },
  {
    id: 'smart-lighting',
    tag: '03 • SMART LIGHTING',
    title: 'Intelligent Smart Street Lighting Systems',
    subtitle:
      'Automated dimming, fault diagnostics, and energy optimization engineered for modern avenues, districts, and urban corridors.',
    image: lightingSlideImg,
    ctaText: 'Discover Smart Lighting',
    ctaHref: '#services',
    highlights: [
      'Automated Status & Faults',
      'Energy Efficiency',
      'Centralized Control',
    ],
  },
  {
    id: 'smart-city',
    tag: '04 • SMART CITY',
    title: 'Connected Smart City Ecosystems',
    subtitle:
      'Silicon-to-software urban intelligence uniting connected mobility, public safety, and sustainable municipal operations.',
    image: citySlideImg,
    ctaText: 'Start Consultation',
    ctaHref: '#contact',
    highlights: [
      'Connected Urban Systems',
      'Data-Driven Operations',
      'Riyadh & KSA Scale',
    ],
  },
];
export {
  SMART_SOLUTION_PAGES,
  SMART_INFRASTRUCTURE_DETAIL,
  SMART_SOLUTION_FULL_PAGES,
} from './smartSolutionDetails';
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
  badge: 'RIYADH • KINGDOM OF SAUDI ARABIA',
  titleStart: 'Next-Gen IT &',
  titleHighlight: 'Cybersecurity',
  titleEnd: 'for Saudi Enterprises',
  subtitle:
    'We engineer resilient cloud infrastructure, 24/7 managed IT operations, and NCA-aligned security solutions built to power business growth across KSA.',
  primaryCta: 'Book Free Consultation',
  secondaryCta: 'Explore Solutions',
  highlights: [
    'NCA ECC & PDPL Ready',
    '24/7 Riyadh SOC & NOC',
    'Bilingual Arabic & English Team',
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
    id: 'managed-it',
    code: '01',
    title: 'SMART CITY',
    image: smartCityServiceImg,
    description:
      'TOP.TECH Smart City solutions Connected urban operations uniting real-time city telemetry, smart parking, smart poles, and waste management for Saudi Vision 2030 cities.',
    points: [
      'Unified Urban Command & Telemetry',
      'Smart Parking, Poles & Waste Systems',
      'Aligned with Saudi Vision 2030 Cities',
    ],
  },
  {
    id: 'cybersecurity',
    code: '02',
    title: 'SMART STREET LIGHTNING SYSTEM',
    image: smartLightServiceImg,
    description:
      'The largest benefit of TOP.TECH Smart Lighting is the increased insight into performance and automated status.',
    points: [
      'Automated Dimming & Scheduling',
'Instant Lamp & Outage Alerts',
'Centralized Energy Optimization'
    ],
  },
  {
    id: 'cloud',
    code: '03',
    title: 'SMART INFRASTRUCTURE',
    image: smartInfraServiceImg,
    description:
'Real-time structural health monitoring and turnkey DIGITEX sensor systems designed to track the safety and performance of bridges, buildings, dams, and critical infrastructure across Saudi Arabia',    points: [
     'Real-Time SHM & Sensor Telemetry',
'DIGITEX European Monitoring Systems',
'Bridges, Buildings, Dams & Mines'
    ],
  },
  {
    id: 'software',
    code: '04',
    title: 'SMART STADIUMS',
    image: stadiumServiceImg,
    description:
   'TOP.TECH Connected venue operations featuring perimeter LED sports displays, smart crowd flow, parking guidance, and centralized stadium telemetry across Saudi Arabia.',
    points: [
      'Broadcast-Grade LED Sports Displays',
      'Smart Crowd & Parking Guidance',
      'Centralized Venue Telemetry'
    ],
  },
];

export const ABOUT_US_DATA = {
  eyebrow: 'ABOUT US',
  heading: 'About Us',
  isoImage: isoCertImg,
  cscImage: cscLicenseImg,
  isoCaption: 'ISO 9001:2015 • ISO 14001:2015 • ISO 45001:2018',
  cscTitle: 'CSC / IoT License',
  cscCaption:
    'Certified and licensed smart infrastructure and IoT capability in Saudi Arabia.',
  paragraphs: [
    'Founded in 2010, TOP.TECH develops reliable hardware and software solutions, cost-optimized control units, electronic modules and devices in the Electricity sector, automation and manufacturing, and many other industries.',
    'Our customers provide the initial ideas that we develop into flexible solutions to support their innovation process. We apply a collaborative approach, working hand in hand with our customers as development partners.',
    'Our quality management system is certified to ISO9001:2015 – ISO14001:2015-ISO45001:2018. We are a single-source provider of development and integration services. We operate our own facilities to do all activities from the design stage to execution. The benefit of carrying out all decisive stages of each project in-house is that we can guarantee our customers a development process that is both time and cost-efficient.',
    'It also enables us to stay abreast of technological progress, thus substantiating the claim that TOP.TECH is a full-service provider offering top quality, expertise, experience, and an intimate understanding of industry requirements.',
    'TOP.TECH provides smart solutions suitable for Smart Cities, Infrastructure Monitoring, and Lighting Control.',
    'We are pleased if you contact us or view our website for details of our capabilities, which we put at your services as a national capability that has proven itself with technical solutions by projects with local customers.',
  ],
  pillars: [
    {
      title: 'MISSION',
      description:
        'To successfully uphold and implement infrastructure smart solution values and services for our clients and partners through effective planning, building, and market launch.',
    },
    {
      title: 'VISION',
      description:
        "To be KSA’s strategic partner in the development of infrastructure smart solutions all over the Kingdom in alignment with its 2030 vision.",
    },
    {
      title: 'VALUES',
      items: [
        'Transparency',
        'Innovation',
        'Partnerships',
        'Efficiency',
        'Effectiveness',
      ],
    },
  ],
  expertsTitle: 'The Experts in Smart Solutions and Management',
  metrics: [
    { value: '10+', label: 'Years of Experience' },
    { value: '100%', label: 'Customer Satisfaction' },
    { value: '100,000+', label: 'Sensors Automated' },
  ],
};

export const LED_SCREEN_PAGES = [
  {
    slug: 'indoor-led-video-displaying',
    title: 'Indoor LED Video Displaying',
    tag: 'LED SCREEN • INDOOR',
   
    highlights: [
      'Fine Pixel Pitch (P1.2 – P2.5)',
      'Seamless Modular Video Wall',
      'Flicker-Free 4K Video Playback',
      '24/7 Continuous Enterprise Duty',
    ],
    specs: [
      {
        label: 'Application',
        value: 'Corporate Lobbies, Retail, Auditoriums & Halls',
      },
      { label: 'Display Tech', value: 'Fine-Pitch Indoor SMD / GOB LED' },
      { label: 'Refresh Rate', value: 'High-frequency flicker-free broadcast grade' },
      { label: 'Control', value: 'Centralized CMS & Live Video Input' },
    ],
  },
  {
    slug: 'outdoor-led-video-displaying',
    title: 'Outdoor LED Video Displaying',
    tag: 'LED SCREEN • OUTDOOR',
   
    highlights: [
      'High Brightness for Direct Daylight',
      'IP65+ Dust & Weather Protection',
      'Automatic Ambient Light Dimming',
      'Remote Multi-Screen Scheduling',
    ],
    specs: [
      {
        label: 'Application',
        value: 'Building Facades, Commercial Plazas & Highways',
      },
      { label: 'Display Tech', value: 'High-Brightness Outdoor LED Modules' },
      {
        label: 'Climate Rating',
        value: 'Engineered for high KSA ambient temperatures',
      },
      {
        label: 'Management',
        value: 'Cloud / Local Network Content Controller',
      },
    ],
  },
  {
    slug: 'dms-display-for-its',
    title: 'DMS Display for ITS',
    tag: 'LED SCREEN • INTELLIGENT TRANSPORT',
   
    highlights: [
      'Real-Time Traffic & Incident Alerts',
      'High-Legibility Long-Distance Optics',
      'NTCIP / ITS Protocol Integration',
      '24/7 Automated Telemetry & Health Check',
    ],
    specs: [
      {
        label: 'Application',
        value: 'Highways, Tunnels, Urban Corridors & Toll Gates',
      },
      { label: 'Compliance', value: 'ITS & Municipal Traffic Safety Standards' },
      {
        label: 'Visibility',
        value: 'Wide viewing angle with anti-glare louvers',
      },
      {
        label: 'Integration',
        value: 'Traffic Management Center (TMC) & Sensors',
      },
    ],
  },
  {
    slug: 'led-sports-displays',
    title: 'LED Sports Displays',
    tag: 'LED SCREEN • STADIUM & ARENA',
  
    highlights: [
      'Perimeter & Giant Scoreboard Formats',
      'Impact-Resistant Protective Mask & Top Pad',
      'Ultra-High Refresh Rate for Live Broadcast',
      'Instant Score, Timer & Sponsor Sync',
    ],
    specs: [
      {
        label: 'Application',
        value: 'Stadiums, Indoor Arenas & Sports Complexes',
      },
      { label: 'Frame Rate', value: 'Broadcast-ready zero-scanline capture' },
      {
        label: 'Safety Design',
        value: 'Soft louver mask & impact-safe top cushion',
      },
      {
        label: 'Control System',
        value: 'Live Scoring, Replay & Sponsor Playlist',
      },
    ],
  },
];

export const SECTORS_DATA = [
  'Finance & FinTech',
  'Healthcare',
  'Retail & E-Commerce',
  'Logistics & Supply Chain',
  'Construction & Real Estate',
  'Enterprise & Public Sector',
];