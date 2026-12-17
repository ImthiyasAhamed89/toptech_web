import infraSlideImg from "../assets/smart-infra-images/infra_page_main.jpg";
import infraHeroImg from "../assets/smart-infra-images/infra-hero.jpg";
import smartInfraRef1 from "../assets/smart-infra-images/smart-infra-ref1.jpg";
import smartInfraRef2 from "../assets/smart-infra-images/smart-infra-ref2.jpg";
import smartInfraRef3 from "../assets/smart-infra-images/smart-infra-ref3.jpg";
import smartInfraRef4 from "../assets/smart-infra-images/smart-infra-ref4.webp";
import smartInfraRef5 from "../assets/smart-infra-images/smart-infra-ref5.jpg";
import smartInfraRef6 from "../assets/smart-infra-images/smart-infra-ref6.jpg";

import monitoringSlideImg from "../assets/smart-monitor-images/smartmonitoring1001.jpg";
import citySlideImg from "../assets/smart-infra-images/digi-infra.jpg";
import smartCityServiceImg from "../assets/service-images/smart-city.jpeg";
import smartLightServiceImg from "../assets/smart-light-images/smart-light.jpg";
import smartMonitorImg from "../assets/smart-monitor-images/smart-monitor-intro.jpg";
import secondSecurityImg from "../assets/second-security.jpg";
import smartStadiumImg from "../assets/led-sports-images/smart-stadium-intro.webp";
import lightingDimImg from "../assets/smart-light-images/lighting-dim.jpeg";
import lightingControlImg from "../assets/smart-light-images/lighting-control.png";
import lightingMapImg from "../assets/smart-light-images/lighting-map.png";
import lightingDashboardImg from "../assets/smart-light-images/lighting-dash.png";
import lightingTimeImg from "../assets/smart-light-images/lighting-time.jpg";
import smartLightImg from "../assets/smart-light-images/smart-light-intro.jpg";
import sportsLedHero from "../assets/led-sports-images/led-sports-hero.JPG";
import sportsLedRef1 from "../assets/led-sports-images/led-sports-ref1.jpg";
import sportsLedRef2 from "../assets/led-sports-images/stadium-ref2.jpg";
import sportsLedRef3 from "../assets/led-sports-images/led-sports-ref3.jpg";
import sportsLedRef4 from "../assets/led-sports-images/stadium-ref3.jpg";
import sportsLedRef5 from "../assets/led-sports-images/stadium-ref1.jpg";
import sportsLedRef6 from "../assets/led-sports-images/led-sports-ref6.jpeg";
import smartPoleImg from "../assets/smart-poles-images/smart-poles-1.jpg";
import smartPolesImg from "../assets/smart-poles-images/smart-poles-intro.png";
import smartPoleRefImg from "../assets/smart-poles-images/pole-ref.jpg";
import smartPoleRefImg1 from "../assets/smart-poles-images/pole-ref1.jpg";
import smartPoleRefImg2 from "../assets/smart-poles-images/pole-ref2.png";
import smartParkingImg from "../assets/smartParking-images/smart-parking.jpg";
import smartParkingIntro from "../assets/smartParking-images/smart-parking-intro.webp";
import smartParkingImg1 from "../assets/smartParking-images/parking-intro1.jpeg";
import smartParkingHero from "../assets/smartParking-images/parking-hero.jpg";
import smartParkingRef1 from "../assets/smartParking-images/smart-parking-ref.webp";
import smartParkingRef2 from "../assets/smartParking-images/smart-parking-ref2.jpg";
import smartParkingRef3 from "../assets/smartParking-images/smart-parking-ref3.jpg";
import smartParkingRef4 from "../assets/smartParking-images/smart-parking-ref4.webp";
import smartParkingRef5 from "../assets/smartParking-images/smart-parking-ref5.jpg";
import smartParkingRef6 from "../assets/smartParking-images/smart-parking-ref6.jpg";
import smartWasteHeroImg from "../assets/smart-waste-images/smart-waste-hero.jpg";
import smartWasteIntroImg from "../assets/smart-waste-images/smart-waste-intro.png";
import smartWasteRef1Img from "../assets/smart-waste-images/smart-waste-ref1.jpg";
import smartWasteRef2Img from "../assets/smart-waste-images/smart-waste-ref2.jpg";
import smartWasteRef3Img from "../assets/smart-waste-images/smart-waste-ref3.webp";
import smartWasteRef4Img from "../assets/smart-waste-images/smart-waste-ref4.jpg";
import smartWasteRef5Img from "../assets/smart-waste-images/smart-waste-ref5.jpg";
import smartWasteRef6Img from "../assets/smart-waste-images/smart-waste-ref6.jpg";
import smartWasteIntro2Img from "../assets/smart-waste-images/smart-waste-intro2.webp";

import smartMonitorRef1Img from "../assets/smart-monitor-images/smart-monitor-ref1.jpg";
import smartMonitorRef2Img from "../assets/smart-monitor-images/smart-monitor-ref2.avif";
import smartMonitorRef3Img from "../assets/smart-monitor-images/smart-monitor-ref3.webp";
import smartMonitorRef4Img from "../assets/smart-monitor-images/smart-monitor-ref4.jpg";
import smartMonitorRef5Img from "../assets/smart-monitor-images/smart-monitor-ref5.webp";
// import smartmonitorRef6Img from '../assets/smart-waste-images/smart-monitor-ref6.jpg';
import smartMonitorIntro1Img from "../assets/smart-monitor-images/smart-monitor-intro1.webp";

import smartInfraMainImg from "../assets/smart-infra-images/smart-infra-main.webp";

import smartInfraServiceImg from "../assets/smart-infra-images/smart-infra-intro1.webp";
import stadiumServiceImg from "../assets/service-images/stadium.jpg";

export const SMART_SOLUTION_PAGES = [
  {
    slug: "smart-city",
    title: "Smart City",

    children: [
      {
        slug: "smart-parking",
        title: "Smart Parking",
      },
      {
        slug: "smart-monitoring",
        title: "Smart Monitoring",
      },
      {
        slug: "smart-pole",
        title: "Smart Pole",
      },
      {
        slug: "smart-waste-management",
        title: "Smart Waste Management",
      },
    ],
  },
  {
    slug: "smart-infrastructure",
    title: "Smart Infrastructure",
  },
  {
    slug: "smart-lighting",
    title: "Smart Street Lighting",
  },
  {
    slug: "smart-stadium",
    title: "Smart Stadiums",
  },
];

// Dedicated SHM Full Page Data (Exact structure requested)
export const SMART_INFRASTRUCTURE_DETAIL = {
  heading: "Smart Infrastructure",
  heroImage: infraHeroImg,
  heroCaption: "infrastructure",

  introEyebrow: "SMART INFRASTRUCTURE",
  introTitle: "Structural Health Monitoring",
  introLead:
    "We specialize in the design and development of a Real-Time Structural Health Monitoring (SHM) System for a variety of industries and applications including :",
  introIndustries: [
    "Buildings",
    "Campuses",
    "Bridges",
    "Mines",
    "Dams",
    "Oil Rigs",
  ],
  introImage: smartInfraServiceImg,

  benefitsHeading: "POWERFUL BENEFITS OF REAL TIME SHM",
  benefits: [
    {
      title: "BUILDINGS",
      points: [
        "Enhances understanding of a building’s health through continuous monitoring and analysis.",
        "Provides a basis for rapid decision-making regarding building safety and the possible need for evacuation following an extreme event.",
        "Improves emergency response by identifying potential failure locations.",
        "Allows more rapid identification of hidden structural damage.",
        "Supplies building performance information needed to more rapidly return a facility to operation.",
      ],
    },
    {
      title: "BRIDGES",
      points: [
        "Delivers important data to key users permitting informed decision-making and effective emergency response.",
        "Compares daily/weekly/monthly snapshots of a structure’s evolution.",
        "Analyzes cumulative effects of structural performance due to extreme events.",
        "Supplies critical bridge performance information needed by structural engineers to return the bridge to operation.",
        "Creates a knowledge base that can serve as the foundation for bridge engineering construction in the future.",
      ],
    },
    {
      title: "DAMS",
      points: [
        "Enhances understanding of a dam's health through continuous monitoring and analysis.",
        "Provides the basis for rapid decision-making regarding dam safety and the possible need for evacuation following an extreme event.",
        "Improves emergency response by identifying potential failure locations.",
        "Allows rapid identification of hidden structural damage.",
        "Provides dam's performance information needed for a quick return to operation",
      ],
    },
  ],

  digitexParagraphs: [
    "TOP TECH is offers the design, supply, and implementation of a complete monitoring system for all applications we provide and their related requirements.",
    "TOP TECH provides cutting-edge, turnkey solutions for your modern infrastructure needs. We manage our system designs with the latest Project Management methodologies that are handled by well-experienced engineers.",
    "We are introducing a well-known European company DIGITEX products and solutions to the kingdom for Structural Health Monitoring Systems and implementation by TOP.TECH team.",
  ],
  digitexImage: smartInfraMainImg,

  applicationsHeading: "APPLICATIONS",
  applications: [
    { title: "Bridge Monitoring Systems", image: smartInfraRef1 },
    { title: "Building Monitoring System", image: smartInfraRef2 },
    { title: "Dam Monitoring System", image: smartInfraRef3 },
    { title: "Mines Monitoring System", image: smartInfraRef4 },
    { title: "Campus Monitoring System", image: smartInfraRef5 },
    { title: "SHM for any application", image: smartInfraRef6 },
  ],

  cityMonitoringHeading: "Smart Sensors",
  cityMonitoringImage: citySlideImg,
  sensorsLabel: "Sensors:",
  sensorsText:
    "DIGITEX’s robust system can work with virtually all types and brands of new and existing sensors including sensors for: acceleration, displacement, strain, wind, and temperature.",
};

// Full Rich Page Content for ALL Other Smart Solution Dropdown Items
export const SMART_SOLUTION_FULL_PAGES = {
  "smart-city": {
    heading: "Smart City",
    heroImage: smartCityServiceImg,
    heroCaption: "Unified Smart City Command & Urban IoT Platform",
    introEyebrow: "SMART CITY • CONNECTED ECOSYSTEM",
    introTitle: "Centralized Urban Control & Decision-Support Platform",
    introLead:
      "TOP.TECH Smart City Platform is a high-reliability software suite providing centralized control, graphical data visualization, and decision-support reporting. Communicating with field sensors and measurement devices over wired and wireless networks, the platform unifies city infrastructure—including smart street lighting, environmental sensing, traffic, police, and municipal administration—into one scalable cloud-connected ecosystem aligned with international sustainability standards (supporting 6 UN Sustainable Development Goals).",
    introBullets: [
      "Centralized command, graphical visualization, and real-time decision-support reporting",
      "Seamless wired and wireless communication across field sensors and city measurement devices",
      "Unified integration for lighting, environmental sensing, traffic, public safety, and municipal operations",
    ],
    introImage: citySlideImg,
    pillarsHeading: "WHY TOP.TECH SMART CITY PLATFORM MATTERS",
    pillars: [
      {
        title: "UNIFIED CITY OPERATIONS",
        points: [
          "Connects lighting, traffic, environmental sensors, and municipal services on one dashboard.",
          "Eliminates siloed systems with real-time cross-department visibility.",
          "Supports rapid incident response across police and municipal administration.",
        ],
      },
      {
        title: "SUSTAINABILITY & SDG ALIGNMENT",
        points: [
          "Aligned with international sustainability standards supporting 6 UN Sustainable Development Goals.",
          "Optimizes municipal energy, water, and fleet resource consumption.",
          "Provides measurable environmental and carbon-reduction reporting.",
        ],
      },
      {
        title: "SCALABLE CLOUD & TELEMETRY",
        points: [
          "Supports both wired and wireless field sensor networks reliably.",
          "Delivers graphical analytics and automated threshold alerts.",
          "Scales effortlessly from single districts to city-wide deployments.",
        ],
      },
    ],
    turnkeyParagraphs: [
      "TOP.TECH delivers end-to-end Smart City deployments combining field sensors, multi-protocol gateways, cloud integration, and central command dashboards.",
      "Our architecture adapts to municipal authorities, smart districts, and public-private urban developments across Saudi Arabia.",
    ],
    turnkeyImage: monitoringSlideImg,
    modulesHeading: "SMART CITY CORE MODULES",
    modules: [
      { title: "Smart Parking", image: smartParkingHero },
      { title: "Smart Monitoring", image: smartMonitorImg },
      { title: "Smart Pole", image: smartLightServiceImg },
      { title: "Smart Waste Management", image: secondSecurityImg },
      { title: "Traffic & Mobility Control", image: citySlideImg },
      { title: "Municipal Command Center", image: smartCityServiceImg },
    ],
    centerHeading: "Unified Smart City Ecosystem Overview",
    centerImage: smartCityServiceImg,
    centerNoteLabel: "Platform Scope:",
    centerNoteText:
      "Unifies smart street lighting, environmental sensing, parking, waste, traffic, public safety, and municipal administration in a single cloud-connected platform.",
  },
  "smart-parking": {
    heading: "Smart Parking",
    heroImage: smartParkingHero,
    heroCaption: "smart parking management",
    introEyebrow: "SMART CITY • MOBILITY",
    introTitle: "Intelligent Bay Occupancy & Guidance Systems",
    introLead:
      "IoT bay-by-bay occupancy detection with LED directional signs and bay indicators for airports, malls, office towers, hotels, and rail stations. Delivers near-100% counting accuracy, faster driver guidance across floors/zones, higher space utilization, and real-time operator analytics.",
    introBullets: [
      "Live available vs. occupied bay status across zones and levels",
      "Dynamic LED guidance signage to cut cruising and congestion",
      "Occupancy analytics, peak-hour reporting, and permit/zone insights",
    ],
    introImage: smartParkingIntro,
    pillarsHeading: "WHY SMART PARKING MATTERS",
    pillars: [
      {
        title: "DRIVER EXPERIENCE",
        points: [
          "Guides drivers directly to open spaces without aimless circling.",
          "Reduces entry-gate queues and peak-hour frustration.",
          "Improves visitor flow for malls, campuses, and events.",
        ],
      },
      {
        title: "TRAFFIC & EMISSIONS",
        points: [
          "Cuts unnecessary local vehicle circulation inside busy zones.",
          "Supports smoother internal road safety and pedestrian flow.",
          "Aligns with sustainable urban mobility goals.",
        ],
      },
      {
        title: "OPERATOR INSIGHTS",
        points: [
          "Monitors turnover rates, dwell duration, and zone utilization.",
          "Provides automated sensor health and battery/power alerts.",
          "Helps operators plan capacity and staffing accurately.",
        ],
      },
    ],
    turnkeyParagraphs: [
      "TOP.TECH provides turnkey Smart Parking deployments including bay sensors, wireless gateways, guidance displays, and central management dashboards.",
      "Our team tailors detection zones and reporting workflows for both high-turnover commercial facilities and multi-zone municipal parking.",
    ],
    turnkeyImage: monitoringSlideImg,
    modulesHeading: "PARKING & MOBILITY APPLICATIONS",
    modules: [
      { title: "Commercial & Mall Parking", image: smartParkingRef1 },
      { title: "Municipal Street Bays", image: smartParkingRef2 },
      { title: "Corporate & Campus Lots", image: smartParkingRef3 },
      { title: "Live Bay Telemetry", image: smartParkingRef4 },
      { title: "Guidance & Signage Sync", image: smartParkingRef5 },
      { title: "Stadium & Venue Parking", image: smartParkingRef6 },
    ],
    centerHeading: "Real-Time Occupancy & Zone Analytics",
    centerImage: smartParkingImg1,
    centerNoteLabel: "System Scope:",
    centerNoteText:
      "Supports ground/overhead bay sensing, real-time occupancy dashboards, automated threshold alerts, and multi-site reporting.",
  },

  "smart-monitoring": {
    heading: "Smart Monitoring System",
    heroImage: smartMonitorImg,
    heroCaption: "security & continuous monitoring",
    introEyebrow: "GOVERNANCE & RESILIENCE",
    introTitle: "Continuous Oversight, Segmentation & Compliance Alignment",
    introLead:
      "We provide complete solutions for CCTV Surveillance Systems, Addressable (IP) Cameras, Video Door Phones, Access Control Systems, and Vehicle Plate Recognition Solutions. The main success of our products is the technology based on the Internet Protocol (IP) and we will continue to meet the technology requirements in the future as well",
    introBullets: [
      "Alignment with NCA ECC and data protection principles",
      "Network segmentation between OT/IoT field devices and core systems",
      "Continuous monitoring, audit readiness, and hardening practices",
    ],
    introImage: smartMonitorIntro1Img,
    introImages: [smartParkingImg, secondSecurityImg],
    pillarsHeading: "SECURITY & OVERSIGHT PILLARS",
    pillars: [
      {
        title: "SMART ANALYSIS",
        points: [
          "Our analytics software provides powerful and feature-rich video analysis functions",
          "such as line crossing, zone entry, missing objects, unattended objects",
          "tampering, object counting, and people counting",
        ],
      },
      {
        title: "PARKING SOLUTIONS",
        points: [
          "We implement and operate automatic license plate recognition video analytics",
          "software designed to detect and recognize vehicle license plates.",
          "Provides efficiency in parking, traffic control, and law enforcement.",
        ],
      },
      {
        title: "CAMERAS",
        points: [
          "With the addition of CCTV solutions to track, you will have a complete security",
          "solution that allows you to view the inside and outside of your vehicle and compare that view to the data generated",
          "from the GPS tracker to say with confidence that you have achieved the maximum possible security level.",
        ],
      },
    ],
    turnkeyParagraphs: [
      "Safety First Because we take such good care of our devices and customers, video surveillance has become essential. Cameras are placed and connected to monitors in the control room, securing the area, taking pictures, and protecting property.",
      "Intelligent video surveillance is one of the most important means of monitoring, as it uses smart technologies such as artificial intelligence, machine learning, and others, and its devices allow you to monitor parts of the process from the central control room. Therefore, these solutions ensure that your facility is operating safely and soundly, with security cameras, high-definition monitors, and useful tools",
    ],
    turnkeyImage: smartInfraServiceImg,
    modulesHeading: "PROTECTED DOMAINS",
    modules: [
      { title: "Critical Infrastructure", image: smartInfraServiceImg },
      { title: "Smart City Command", image: smartMonitorRef1Img },
      { title: "24/7 Telemetry & Alerts", image: smartMonitorRef2Img },
      { title: "Lighting & Field Networks", image: smartMonitorRef3Img },
      { title: "Enterprise & Campus Sites", image: smartMonitorRef4Img },
      { title: "Large-Scale Venues", image: smartMonitorRef5Img },
    ],
    centerHeading: "End-to-End Operational & Security Visibility",
    centerImage: smartMonitorIntro1Img,
    centerNoteLabel: "Governance:",
    centerNoteText:
      "Combines real-time telemetry, controlled network boundaries, and structured alerting to safeguard connected systems.",
  },
  "smart-pole": {
    heading: "Smart Pole",
    heroImage: smartPolesImg,
    heroCaption: "smart pole infrastructure",
    introEyebrow: "SMART CITY • STREET ASSETS",
    introTitle:
      "It has a major role as a basic infrastructure for Smart Cities",
    introLead:
      "The smart pole has a major role as the basic infrastructure of the smart city and is also an important part of the (5G) network construction. As a new generation of information infrastructure, it has integrated multiple functions such as cameras, advertising screens,electric charging, small base stations, etc., which can collect, transmit and issue data onlighting, security, municipal management, meteorology, environmental protection,communications, and so on.",
    introBullets: [
      " LED street lights and controllers.",
      "  Surveillance Cameras.",
      " IoT sensors, charging stations, and billboards.",
      " Central controller / controller distributors.",
      // 'Modular bays ready for sensors, cameras, Wi-Fi/5G, and smart controllers',
      // 'Remote diagnostics, power metering, and streamlined maintenance',
    ],
    introImage: smartPoleImg,
    pillarsHeading: "HIGHLY SECURE SCALABLE AND AVAILABLE",
    pillars: [
      {
        title: "SECURE",
        points: [
          "Secure - Deploy data management systems with major service/utility providers.",
        ],
      },
      {
        title: "SCALABLE",
        points: ["Scalable - Manage millions of endpoints"],
      },
      {
        title: "AVAILABLE",
        points: [
          "Available – Hybrid cloud platform support, clustering, and high availability support and assurance.",
        ],
      },
    ],
    turnkeyParagraphs: [
      "Multi-functional IoT street pole integrating smart dimmable LED lighting, public Wi-Fi hotspot, CCTV surveillance camera, temporary EV charging point, emergency call intercom linked to dispatch, digital advertising screen, and environmental sensors (PM2.5, PM10, temperature, humidity, barometric pressure, wind speed, and noise).",
      "Each deployment is engineered for safety, weather resistance, and seamless expansion across smart districts.",
    ],
    turnkeyImage: smartPolesImg,
    modulesHeading: "SMART POLE INTEGRATIONS",
    modules: [
      { title: "Adaptive Street Lighting", image: smartLightServiceImg },
      { title: "Urban Sensor Nodes", image: smartPoleRefImg1 },
      { title: "Remote Diagnostics", image: smartPoleRefImg },
      { title: "Corridor & Boulevard Rollouts", image: infraSlideImg },
      { title: "Campus & District Poles", image: smartPolesImg },
      { title: "Public Plaza & Stadium Zones", image: smartPoleRefImg2 },
    ],
    centerHeading: "Modular Smart Pole Architecture",
    centerImage: smartPolesImg,
    centerNoteLabel: "Integration:",
    centerNoteText:
      "Combines lighting control, sensor interfaces, and remote management in a unified street-level infrastructure node.",
  },

  "smart-waste-management": {
    heading: "Smart Waste Management",
    heroImage: smartWasteHeroImg,
    heroCaption: "smart waste management",
    introEyebrow: "SMART CITY • SUSTAINABILITY",
    introTitle: "Fill-Level Monitoring & Dynamic Collection Routing",
    introLead:
      "Replaces fixed, inefficient collection schedules with real-time bin fill-level telemetry and smart route optimization.",
    introBullets: [
      "Continuous fill-level and status alerts to prevent bin overflows",
      "Dynamic collection routes that cut fuel use and fleet mileage",
      "Zone-level waste generation analytics and operational reporting",
    ],
    introImage: smartWasteIntroImg,
    pillarsHeading: "SMART WASTE BENEFITS",
    pillars: [
      {
        title: "NO OVERFLOWS",
        points: [
          "Alerts teams automatically when high-use bins approach capacity.",
          "Keeps streets, parks, and commercial zones cleaner.",
          "Improves public hygiene and citizen satisfaction.",
        ],
      },
      {
        title: "ROUTE OPTIMIZATION",
        points: [
          "Dispatches trucks primarily to bins that actually need service.",
          "Reduces empty-bin stops, fuel spend, and vehicle wear.",
          "Adapts quickly to seasonal or event-driven waste spikes.",
        ],
      },
      {
        title: "DATA-DRIVEN PLANNING",
        points: [
          "Reveals peak generation hotspots across districts and facilities.",
          "Helps adjust bin placement and collection frequencies.",
          "Supports measurable sustainability and efficiency KPIs.",
        ],
      },
    ],
    turnkeyParagraphs: [
      "TOP.TECH implements Smart Waste Management systems with rugged fill-level sensors, wireless connectivity, and centralized route dashboards.",
      "Designed for municipalities, commercial hubs, campuses, and large facilities across Saudi Arabia.",
    ],
    turnkeyImage: monitoringSlideImg,
    modulesHeading: "WASTE & COLLECTION SCENARIOS",
    modules: [
      { title: "Municipal & District Bins", image: smartWasteRef1Img },
      { title: "Commercial & Retail Zones", image: smartWasteRef2Img },
      { title: "Fill-Level Telemetry", image: smartWasteRef3Img },
      { title: "Smart Fleet & Routing", image: smartWasteRef4Img },
      { title: "Campus & Facility Waste", image: smartWasteRef5Img },
      { title: "High-Footfall Venues", image: smartWasteRef6Img },
    ],
    centerHeading: "Smart Fill-Level & Route Control",
    centerImage: smartWasteIntro2Img,
    centerNoteLabel: "Operations:",
    centerNoteText:
      "Monitors container fill levels in real time, flags overflow risks early, and optimizes collection schedules across service zones.",
  },

  "smart-lighting": {
    heading: "Smart Street Lighting",
    heroImage: smartLightImg,
    heroCaption: "smart street lighting",
    introEyebrow: "LIGHTING CONTROL & ENERGY",
    introTitle: "Automated Dimming, Fault Alerts & Smart Control",
    introLead:
      "Intelligent street lighting control systems that automate schedules, detect lamp/driver faults instantly, and reduce energy consumption.",
    introBullets: [
      "Automated dimming profiles and astronomical/time-based schedules",
      "Instant outage, lamp fault, and power anomaly notifications",
      "Centralized monitoring and measurable energy savings across corridors",
    ],
    introImage: smartPolesImg,
    pillarsHeading: "SMART STREET LIGHTING ADVANTAGES",
    pillars: [
      {
        title: "ENERGY SAVINGS",
        points: [
          "Dims lighting during low-traffic hours without compromising safety.",
          "Eliminates lights staying stuck on during daytime hours.",
          "Delivers clear, trackable reductions in electricity usage.",
        ],
      },
      {
        title: "AUTOMATED FAULT STATUS",
        points: [
          "Reports outages and hardware faults automatically to control rooms.",
          "Removes the need for slow night-time manual patrol checks.",
          "Speeds up repair dispatch and restores full illumination faster.",
        ],
      },
      {
        title: "CENTRALIZED CONTROL",
        points: [
          "Manages streets, avenues, and zones from a single platform.",
          "Supports group commands, overrides, and status reporting.",
          "Scales smoothly across city roads, highways, and campuses.",
        ],
      },
    ],
    turnkeyParagraphs: [
      "TOP.TECH provides complete Smart Street Lighting solutions including controllers, gateways, central management software, and field commissioning.",
      "Engineered for reliable operation across Saudi Arabia’s demanding outdoor environments.",
    ],
    turnkeyImage: smartPolesImg,
    modulesHeading: "Platform Interface Reference – Dhyan StreetMan",
    modules: [
      { title: "Highways & Expressways", image: smartLightServiceImg },
      { title: "Streetlight Lifetime Predictor", image: lightingControlImg },
      { title: "Easy to Use Map Views", image: lightingMapImg },
      { title: "Intuitive Dashboards", image: lightingDashboardImg },
      {
        title: " Real-Time Control for Quick Troubleshooting",
        image: lightingTimeImg,
      },
      {
        title: "Intelligent LED Dimming Controller",
        image: lightingDimImg,
      },
    ],
    centerHeading: "Centralized Lighting Control & Telemetry",
    centerImage: smartLightServiceImg,
    centerNoteLabel: "Control:",
    centerNoteText:
      "Provides remote switching, dimming schedules, energy metering, and automated fault reporting across connected lighting nodes.",
  },

  "smart-stadium": {
    heading: "Smart Stadiums",
    heroImage: smartStadiumImg,
    heroCaption: "smart stadiums",
    introEyebrow: "SMART VENUE & ARENA SYSTEMS",
    introTitle: "Intelligent Stadium Operations & Fan Experience",
    introLead:
      "We specialize in designing and integrating connected digital systems for modern stadiums and sports arenas across Saudi Arabia including :",
    introBullets: [
      "Sports Arenas",
      "Match-Day Concourses",
      "Fan Zones & Plazas",
      "VIP & Media Suites",
      "Event Parking Hubs",
      "Multi-Use Venues",
    ],
    introImage: stadiumServiceImg,
    pillarsHeading: "POWERFUL BENEFITS OF SMART STADIUM SYSTEMS",
    pillars: [
      {
        title: "FAN EXPERIENCE",
        points: [
          "Accelerates stadium entry with smart gates, ticket validation, and clear crowd guidance.",
          "Improves spectator movement across concourses, seating blocks, and service areas.",
          "Delivers real-time digital wayfinding and event updates throughout match day.",
          "Reduces queue congestion before kick-off and after final whistle.",
          "Creates a safer, smoother, and more memorable venue journey for every visitor.",
        ],
      },
      {
        title: "VENUE OPERATIONS",
        points: [
          "Centralizes lighting, security, parking, and facility telemetry into a single control view.",
          "Enables rapid coordination across operations and security teams during live events.",
          "Monitors structural health, power loads, and environmental comfort continuously.",
          "Automates scene transitions between normal days, training, and major fixtures.",
          "Builds historical performance records for future stadium expansion and maintenance.",
        ],
      },
      {
        title: "SAFETY & MOBILITY",
        points: [
          "Combines IP surveillance, access control, and crowd flow monitoring for high-density safety.",
          "Guides incoming vehicles with smart parking availability and license plate recognition.",
          "Detects bottlenecks or anomalies early to support fast emergency response.",
          "Supports compliance with national safety and cybersecurity frameworks.",
          "Scales smoothly for high-attendance tournaments and live entertainment events.",
        ],
      },
    ],
    turnkeyParagraphs: [
      "TOP TECH offers the design, supply, and implementation of complete smart stadiums monitoring and control systems tailored to venue requirements.",
      "TOP TECH provides cutting-edge, turnkey solutions for modern sports and entertainment infrastructure with experienced engineering and project management.",
      "We combine intelligent surveillance, smart parking, lighting control, and real-time telemetry into a cohesive solution implemented by the TOP.TECH team.",
    ],
    turnkeyImage: monitoringSlideImg,
    modulesHeading: "STADIUM APPLICATIONS",
    modules: [
      { title: "Arena & Pitch Lighting", image: sportsLedRef1 },
      { title: "Stadium Canopy & Truss Rigging", image: sportsLedRef2 },
      { title: "LED Scoreboard & Sponsor Board", image: sportsLedRef3 },
      { title: "Pitchside LED Screen & Stands", image: sportsLedRef4 },
      { title: "Grandstand Giant LED Display", image: sportsLedRef5 },
      {
        title: "Outdoor LED Display & Venue Surroundings",
        image: sportsLedRef6,
      },
    ],
    centerHeading: "Smart Venue Telemetry",
    centerImage: sportsLedHero,
    centerNoteLabel: "Systems:",
    centerNoteText:
      "TOP.TECH’s integrated stadium architecture connects cameras, access points, parking sensors, lighting controllers, and environmental/structural monitors into a unified command platform.",
  },
};
