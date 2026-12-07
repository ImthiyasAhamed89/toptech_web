import infraSlideImg from './assets/infra_page_main.jpg';
import monitoringSlideImg from './assets/smartmonitoring1001.jpg';
import lightingSlideImg from './assets/smartlight1001.jpg';
import citySlideImg from './assets/digi-infra.jpg';
import smartCityServiceImg from './assets/smart-city.jpeg';
import smartLightServiceImg from './assets/smart-light.jpg';
import smartInfraServiceImg from './assets/healthmonitoring_pic.jpg';
import stadiumServiceImg from './assets/stadium.jpg';

export const SMART_SOLUTION_PAGES = [
  {
    slug: 'smart-city',
    title: 'Smart City',
    
    children: [
      {
        slug: 'smart-parking',
        title: 'Smart Parking',
       
      },
      {
        slug: 'smart-monitoring',
        title: 'Smart Monitoring',
       
      },
      {
        slug: 'smart-pole',
        title: 'Smart Pole',
       
      },
      {
        slug: 'smart-waste-management',
        title: 'Smart Waste Management',
        
      },
    ],
  },
  {
    slug: 'smart-infrastructure',
    title: 'Smart Infrastructure',
   
  },
  {
    slug: 'smart-lighting',
    title: 'Smart Street Lighting',
    
  },
  {
    slug: 'smart-security',
    title: 'Smart Monitoring',
   
  },
];

// Dedicated SHM Full Page Data (Exact structure requested)
export const SMART_INFRASTRUCTURE_DETAIL = {
  heading: 'Smart Infrastructure',
  heroImage: infraSlideImg,
  heroCaption: 'infrastructure',

  introEyebrow: 'SMART INFRASTRUCTURE',
  introTitle: 'Structural Health Monitoring',
  introLead:
    'We specialized in the design and development of a Real-Time Structural Health Monitoring (SHM) System for a variety of industries and applications including :',
  introIndustries: [
    'Buildings',
    'Campuses',
    'Bridges',
    'Mines',
    'Dams',
    'Oil Rigs',
  ],
  introImage: smartInfraServiceImg,

  benefitsHeading: 'POWERFUL BENEFITS OF REAL TIME SHM',
  benefits: [
    {
      title: 'BUILDINGS',
      points: [
        'Enhances understanding of a building’s health through continuous monitoring and analysis.',
        'Provides a basis for rapid decision-making regarding building safety and the possible need for evacuation following an extreme event.',
        'Improves emergency response by identifying potential failure locations.',
        'Allows more rapid identification of hidden structural damage.',
        'Supplies building performance information needed to more rapidly return a facility to operation.',
      ],
    },
    {
      title: 'BRIDGES',
      points: [
        'Delivers important data to key users permitting informed decision-making and effective emergency response.',
        'Compares daily/weekly/monthly snapshots of a structure’s evolution.',
        'Analyzes cumulative effects of structural performance due to extreme events.',
        'Supplies critical bridge performance information needed by structural engineers to return the bridge to operation.',
        'Creates a knowledge base that can serve the foundation for bridge engineering construction in the future.',
      ],
    },
    {
      title: 'DAMS',
      points: [
        "Enhances understanding of a dam's health through continuous monitoring and analysis.",
        'Provides the basis for rapid decision-making regarding dam safety and the possible need for evacuation following an extreme event.',
        'Improves emergency response by identifying potential failure locations.',
        'Allows rapid identification of hidden structural damage.',
        "Provides dam's performance information needed for a quick return to operation",
      ],
    },
  ],

  digitexParagraphs: [
    'TOP.TECH is offering the design, supply, and implementation of a complete monitoring system for all applications we provide and their related requirements.',
    'TOP.TECH provides cutting-edge, turnkey solutions for your modern infrastructure needs. We manage our system designs with the latest Project Management methodologies that are handled by well-experienced engineers.',
    'We are introducing a well-known European company DIGITEX products and solutions to the kingdom for Structural Health Monitoring Systems and implementation by TOP.TECH team.',
  ],
  digitexImage: monitoringSlideImg,

  applicationsHeading: 'APPLICATIONS',
  applications: [
    { title: 'Bridge Monitoring Systems', image: smartInfraServiceImg },
    { title: 'Building Monitoring System', image: smartCityServiceImg },
    { title: 'Dam Monitoring System', image: monitoringSlideImg },
    { title: 'Mines Monitoring System', image: infraSlideImg },
    { title: 'Campus Monitoring System', image: smartLightServiceImg },
    { title: 'SHM for any application', image: stadiumServiceImg },
  ],

  cityMonitoringHeading: 'Smart Sensors',
  cityMonitoringImage: citySlideImg,
  sensorsLabel: 'Sensors:',
  sensorsText:
    'DIGITEX’s robust system can work with virtually all types and brands of new and existing sensors including sensors for: acceleration, displacement, strain, wind, and temperature.',
};

// Full Rich Page Content for ALL Other Smart Solution Dropdown Items
export const SMART_SOLUTION_FULL_PAGES = {
  'smart-city': {
    heading: 'Smart City',
    heroImage: citySlideImg,
    heroCaption: 'smart city ecosystem',
    introEyebrow: 'SMART CITY PLATFORM',
    introTitle: 'Connected Urban Operations & Command',
    introLead:
      'TOP.TECH delivers integrated Smart City architectures for municipalities, economic zones, and enterprise developments across Saudi Arabia.',
    introBullets: [
      'Centralized command dashboards with real-time IoT sensor telemetry',
      'Cross-system automation across mobility, lighting, parking, and utilities',
      'Scalable cloud and on-premise deployment aligned with Saudi Vision 2030',
    ],
    introImage: smartCityServiceImg,
    pillarsHeading: 'KEY SMART CITY PILLARS',
    pillars: [
      {
        title: 'URBAN TELEMETRY',
        points: [
          'Aggregates live field data from distributed municipal and commercial sensors.',
          'Standardizes event streams for instant operational visibility.',
          'Supports high-density deployments across districts and corridors.',
        ],
      },
      {
        title: 'COMMAND & AUTOMATION',
        points: [
          'Rule-based alerts detect anomalies before service bottlenecks escalate.',
          'Coordinates field teams with clear incident logs and SLA tracking.',
          'Reduces manual dispatch delays across city operations.',
        ],
      },
      {
        title: 'SUSTAINABILITY & SCALE',
        points: [
          'Tracks energy, environmental, and asset utilization metrics over time.',
          'Integrates seamlessly with Smart Pole, Smart Parking, and Waste systems.',
          'Built for long-term expansion across KSA smart developments.',
        ],
      },
    ],
    turnkeyParagraphs: [
      'TOP.TECH designs, supplies, and integrates end-to-end Smart City platforms tailored to municipal and enterprise requirements in Riyadh and across the Kingdom.',
      'From edge sensor hardware and resilient connectivity to centralized command software, our engineering team handles full lifecycle delivery.',
    ],
    turnkeyImage: monitoringSlideImg,
    modulesHeading: 'CONNECTED SMART CITY MODULES',
    modules: [
      { title: 'Smart Parking', image: smartCityServiceImg },
      { title: 'Smart Monitoring', image: monitoringSlideImg },
      { title: 'Smart Pole', image: lightingSlideImg },
      { title: 'Smart Waste Management', image: infraSlideImg },
      { title: 'Smart Street Lighting', image: smartLightServiceImg },
      { title: 'Smart Infrastructure', image: smartInfraServiceImg },
    ],
    centerHeading: 'Unified Urban Command Center',
    centerImage: citySlideImg,
    centerNoteLabel: 'Architecture:',
    centerNoteText:
      'Connects field gateways, wireless/fiber backhaul, and centralized analytics into a single operational view for real-time city decision-making.',
  },

  'smart-parking': {
    heading: 'Smart Parking',
    heroImage: smartCityServiceImg,
    heroCaption: 'smart parking management',
    introEyebrow: 'SMART CITY • MOBILITY',
    introTitle: 'Intelligent Bay Occupancy & Guidance Systems',
    introLead:
      'Real-time parking bay detection and dynamic guidance designed for commercial complexes, hospitals, public venues, and city districts.',
    introBullets: [
      'Live available vs. occupied bay status across zones and levels',
      'Dynamic LED guidance signage to cut cruising and congestion',
      'Occupancy analytics, peak-hour reporting, and permit/zone insights',
    ],
    introImage: citySlideImg,
    pillarsHeading: 'WHY SMART PARKING MATTERS',
    pillars: [
      {
        title: 'DRIVER EXPERIENCE',
        points: [
          'Guides drivers directly to open spaces without aimless circling.',
          'Reduces entry-gate queues and peak-hour frustration.',
          'Improves visitor flow for malls, campuses, and events.',
        ],
      },
      {
        title: 'TRAFFIC & EMISSIONS',
        points: [
          'Cuts unnecessary local vehicle circulation inside busy zones.',
          'Supports smoother internal road safety and pedestrian flow.',
          'Aligns with sustainable urban mobility goals.',
        ],
      },
      {
        title: 'OPERATOR INSIGHTS',
        points: [
          'Monitors turnover rates, dwell duration, and zone utilization.',
          'Provides automated sensor health and battery/power alerts.',
          'Helps operators plan capacity and staffing accurately.',
        ],
      },
    ],
    turnkeyParagraphs: [
      'TOP.TECH provides turnkey Smart Parking deployments including bay sensors, wireless gateways, guidance displays, and central management dashboards.',
      'Our team tailors detection zones and reporting workflows for both high-turnover commercial facilities and multi-zone municipal parking.',
    ],
    turnkeyImage: monitoringSlideImg,
    modulesHeading: 'PARKING & MOBILITY APPLICATIONS',
    modules: [
      { title: 'Commercial & Mall Parking', image: smartCityServiceImg },
      { title: 'Municipal Street Bays', image: citySlideImg },
      { title: 'Corporate & Campus Lots', image: smartLightServiceImg },
      { title: 'Live Bay Telemetry', image: monitoringSlideImg },
      { title: 'Guidance & Signage Sync', image: infraSlideImg },
      { title: 'Stadium & Venue Parking', image: stadiumServiceImg },
    ],
    centerHeading: 'Real-Time Occupancy & Zone Analytics',
    centerImage: citySlideImg,
    centerNoteLabel: 'System Scope:',
    centerNoteText:
      'Supports ground/overhead bay sensing, real-time occupancy dashboards, automated threshold alerts, and multi-site reporting.',
  },

  'smart-monitoring': {
    heading: 'Smart Monitoring',
    heroImage: monitoringSlideImg,
    heroCaption: 'real-time smart monitoring',
    introEyebrow: 'TELEMETRY & COMMAND',
    introTitle: '24/7 Centralized Telemetry & Proactive Alerts',
    introLead:
      'Continuous real-time monitoring for distributed equipment, environmental sensors, utilities, and critical enterprise assets.',
    introBullets: [
      'Live status dashboards with instant threshold and fault alerts',
      'Historical trend analysis for root-cause diagnostics',
      'Proactive maintenance scheduling before costly downtime',
    ],
    introImage: smartInfraServiceImg,
    pillarsHeading: 'CORE MONITORING CAPABILITIES',
    pillars: [
      {
        title: 'LIVE VISIBILITY',
        points: [
          'Tracks asset health, environmental parameters, and operational states continuously.',
          'Unifies remote sites into a single clear command interface.',
          'Eliminates blind spots between scheduled manual inspections.',
        ],
      },
      {
        title: 'INSTANT ALERTING',
        points: [
          'Triggers immediate notifications when values cross safe thresholds.',
          'Prioritizes critical faults so response teams act on what matters first.',
          'Maintains complete audit trails of alarms and resolutions.',
        ],
      },
      {
        title: 'PREDICTIVE UPTIME',
        points: [
          'Spots gradual performance drift early before full component failure.',
          'Extends equipment lifespan and lowers emergency repair costs.',
          'Supports high-availability operations across KSA.',
        ],
      },
    ],
    turnkeyParagraphs: [
      'TOP.TECH engineers complete Smart Monitoring solutions combining industrial sensors, secure telemetry links, and intuitive operator dashboards.',
      'We configure custom alert rules, role-based access, and reporting templates matched to your operational SLA.',
    ],
    turnkeyImage: monitoringSlideImg,
    modulesHeading: 'MONITORING USE CASES',
    modules: [
      { title: 'Infrastructure & Structural Telemetry', image: smartInfraServiceImg },
      { title: 'Environmental & Weather Sensors', image: citySlideImg },
      { title: 'Lighting & Power Status', image: smartLightServiceImg },
      { title: 'Command Center Dashboards', image: monitoringSlideImg },
      { title: 'Industrial & Facility Assets', image: infraSlideImg },
      { title: 'Venue & Event Operations', image: stadiumServiceImg },
    ],
    centerHeading: 'Centralized Telemetry & Alert Engine',
    centerImage: monitoringSlideImg,
    centerNoteLabel: 'Telemetry:',
    centerNoteText:
      'Ingests multi-sensor data streams, evaluates real-time thresholds, and delivers actionable alerts to operations teams.',
  },

  'smart-pole': {
    heading: 'Smart Pole',
    heroImage: lightingSlideImg,
    heroCaption: 'smart pole infrastructure',
    introEyebrow: 'SMART CITY • STREET ASSETS',
    introTitle: 'Multi-Function Smart Poles for Modern Streets',
    introLead:
      'Consolidates street lighting, environmental/traffic sensors, connectivity nodes, and auxiliary power into sleek, modular Smart Poles.',
    introBullets: [
      'Reduces street clutter by combining multiple functions in one pole',
      'Modular bays ready for sensors, cameras, Wi-Fi/5G, and smart controllers',
      'Remote diagnostics, power metering, and streamlined maintenance',
    ],
    introImage: smartLightServiceImg,
    pillarsHeading: 'ADVANTAGES OF SMART POLES',
    pillars: [
      {
        title: 'MODULAR DESIGN',
        points: [
          'Adapts easily to current needs while staying ready for future add-ons.',
          'Avoids repeated civil trenching when adding new city sensors.',
          'Keeps urban streetscapes clean and well-organized.',
        ],
      },
      {
        title: 'CONNECTED EDGE',
        points: [
          'Hosts edge devices along roads, plazas, campuses, and boulevards.',
          'Supports continuous data backhaul and local control logic.',
          'Enables smarter neighborhood and corridor services.',
        ],
      },
      {
        title: 'LIFECYCLE EFFICIENCY',
        points: [
          'Remote health checks pinpoint issues without guesswork.',
          'Simplifies spare parts and scheduled field servicing.',
          'Built for durable outdoor operation in KSA climates.',
        ],
      },
    ],
    turnkeyParagraphs: [
      'TOP.TECH delivers Smart Pole solutions from concept and hardware selection to installation, commissioning, and central management integration.',
      'Each deployment is engineered for safety, weather resistance, and seamless expansion across smart districts.',
    ],
    turnkeyImage: lightingSlideImg,
    modulesHeading: 'SMART POLE INTEGRATIONS',
    modules: [
      { title: 'Adaptive Street Lighting', image: smartLightServiceImg },
      { title: 'Urban Sensor Nodes', image: citySlideImg },
      { title: 'Remote Diagnostics', image: monitoringSlideImg },
      { title: 'Corridor & Boulevard Rollouts', image: infraSlideImg },
      { title: 'Campus & District Poles', image: lightingSlideImg },
      { title: 'Public Plaza & Stadium Zones', image: stadiumServiceImg },
    ],
    centerHeading: 'Modular Smart Pole Architecture',
    centerImage: lightingSlideImg,
    centerNoteLabel: 'Integration:',
    centerNoteText:
      'Combines lighting control, sensor interfaces, and remote management in a unified street-level infrastructure node.',
  },

  'smart-waste-management': {
    heading: 'Smart Waste Management',
    heroImage: infraSlideImg,
    heroCaption: 'smart waste management',
    introEyebrow: 'SMART CITY • SUSTAINABILITY',
    introTitle: 'Fill-Level Monitoring & Dynamic Collection Routing',
    introLead:
      'Replaces fixed, inefficient collection schedules with real-time bin fill-level telemetry and smart route optimization.',
    introBullets: [
      'Continuous fill-level and status alerts to prevent bin overflows',
      'Dynamic collection routes that cut fuel use and fleet mileage',
      'Zone-level waste generation analytics and operational reporting',
    ],
    introImage: smartCityServiceImg,
    pillarsHeading: 'SMART WASTE BENEFITS',
    pillars: [
      {
        title: 'NO OVERFLOWS',
        points: [
          'Alerts teams automatically when high-use bins approach capacity.',
          'Keeps streets, parks, and commercial zones cleaner.',
          'Improves public hygiene and citizen satisfaction.',
        ],
      },
      {
        title: 'ROUTE OPTIMIZATION',
        points: [
          'Dispatches trucks primarily to bins that actually need service.',
          'Reduces empty-bin stops, fuel spend, and vehicle wear.',
          'Adapts quickly to seasonal or event-driven waste spikes.',
        ],
      },
      {
        title: 'DATA-DRIVEN PLANNING',
        points: [
          'Reveals peak generation hotspots across districts and facilities.',
          'Helps adjust bin placement and collection frequencies.',
          'Supports measurable sustainability and efficiency KPIs.',
        ],
      },
    ],
    turnkeyParagraphs: [
      'TOP.TECH implements Smart Waste Management systems with rugged fill-level sensors, wireless connectivity, and centralized route dashboards.',
      'Designed for municipalities, commercial hubs, campuses, and large facilities across Saudi Arabia.',
    ],
    turnkeyImage: monitoringSlideImg,
    modulesHeading: 'WASTE & COLLECTION SCENARIOS',
    modules: [
      { title: 'Municipal & District Bins', image: smartCityServiceImg },
      { title: 'Commercial & Retail Zones', image: citySlideImg },
      { title: 'Fill-Level Telemetry', image: monitoringSlideImg },
      { title: 'Smart Fleet & Routing', image: infraSlideImg },
      { title: 'Campus & Facility Waste', image: smartLightServiceImg },
      { title: 'High-Footfall Venues', image: stadiumServiceImg },
    ],
    centerHeading: 'Smart Fill-Level & Route Control',
    centerImage: smartCityServiceImg,
    centerNoteLabel: 'Operations:',
    centerNoteText:
      'Monitors container fill levels in real time, flags overflow risks early, and optimizes collection schedules across service zones.',
  },

  'smart-lighting': {
    heading: 'Smart Street Lighting',
    heroImage: smartLightServiceImg,
    heroCaption: 'smart street lighting',
    introEyebrow: 'LIGHTING CONTROL & ENERGY',
    introTitle: 'Automated Dimming, Fault Alerts & Smart Control',
    introLead:
      'Intelligent street lighting control systems that automate schedules, detect lamp/driver faults instantly, and reduce energy consumption.',
    introBullets: [
      'Automated dimming profiles and astronomical/time-based schedules',
      'Instant outage, lamp fault, and power anomaly notifications',
      'Centralized monitoring and measurable energy savings across corridors',
    ],
    introImage: lightingSlideImg,
    pillarsHeading: 'SMART LIGHTING ADVANTAGES',
    pillars: [
      {
        title: 'ENERGY SAVINGS',
        points: [
          'Dims lighting during low-traffic hours without compromising safety.',
          'Eliminates lights staying stuck on during daytime hours.',
          'Delivers clear, trackable reductions in electricity usage.',
        ],
      },
      {
        title: 'AUTOMATED FAULT STATUS',
        points: [
          'Reports outages and hardware faults automatically to control rooms.',
          'Removes the need for slow night-time manual patrol checks.',
          'Speeds up repair dispatch and restores full illumination faster.',
        ],
      },
      {
        title: 'CENTRALIZED CONTROL',
        points: [
          'Manages streets, avenues, and zones from a single platform.',
          'Supports group commands, overrides, and status reporting.',
          'Scales smoothly across city roads, highways, and campuses.',
        ],
      },
    ],
    turnkeyParagraphs: [
      'TOP.TECH provides complete Smart Street Lighting solutions including controllers, gateways, central management software, and field commissioning.',
      'Engineered for reliable operation across Saudi Arabia’s demanding outdoor environments.',
    ],
    turnkeyImage: lightingSlideImg,
    modulesHeading: 'STREET LIGHTING DEPLOYMENTS',
    modules: [
      { title: 'Highways & Expressways', image: smartLightServiceImg },
      { title: 'City Avenues & Boulevards', image: lightingSlideImg },
      { title: 'Automated Fault Diagnostics', image: monitoringSlideImg },
      { title: 'Smart Pole Lighting', image: citySlideImg },
      { title: 'Industrial & Logistics Yards', image: infraSlideImg },
      { title: 'Stadium & Precinct Lighting', image: stadiumServiceImg },
    ],
    centerHeading: 'Centralized Lighting Control & Telemetry',
    centerImage: smartLightServiceImg,
    centerNoteLabel: 'Control:',
    centerNoteText:
      'Provides remote switching, dimming schedules, energy metering, and automated fault reporting across connected lighting nodes.',
  },

  'smart-security': {
    heading: 'Smart Monitoring',
    heroImage: monitoringSlideImg,
    heroCaption: 'security & continuous monitoring',
    introEyebrow: 'GOVERNANCE & RESILIENCE',
    introTitle: 'Continuous Oversight, Segmentation & Compliance Alignment',
    introLead:
      'Structured monitoring and security controls designed to protect connected infrastructure, telemetry networks, and enterprise operations.',
    introBullets: [
      'Alignment with NCA ECC and data protection principles',
      'Network segmentation between OT/IoT field devices and core systems',
      'Continuous monitoring, audit readiness, and hardening practices',
    ],
    introImage: smartInfraServiceImg,
    pillarsHeading: 'SECURITY & OVERSIGHT PILLARS',
    pillars: [
      {
        title: 'ISOLATION & SEGMENTATION',
        points: [
          'Separates field sensor/IoT traffic from sensitive enterprise networks.',
          'Limits lateral movement and reduces exposure surface.',
          'Enforces controlled access paths across connected assets.',
        ],
      },
      {
        title: 'CONTINUOUS MONITORING',
        points: [
          'Tracks system availability, configuration drift, and alert events.',
          'Supports rapid incident investigation and response workflows.',
          'Keeps operational logs structured for audits.',
        ],
      },
      {
        title: 'REGULATORY ALIGNMENT',
        points: [
          'Built around Saudi cybersecurity and governance expectations.',
          'Documents architecture and controls for enterprise reviews.',
          'Supports long-term resilience as infrastructure scales.',
        ],
      },
    ],
    turnkeyParagraphs: [
      'TOP.TECH integrates security and continuous monitoring directly into Smart Infrastructure and IoT deployments across Saudi Arabia.',
      'Our engineering team helps organizations maintain reliable uptime alongside strong governance and visibility.',
    ],
    turnkeyImage: smartInfraServiceImg,
    modulesHeading: 'PROTECTED DOMAINS',
    modules: [
      { title: 'Critical Infrastructure', image: smartInfraServiceImg },
      { title: 'Smart City Command', image: citySlideImg },
      { title: '24/7 Telemetry & Alerts', image: monitoringSlideImg },
      { title: 'Lighting & Field Networks', image: smartLightServiceImg },
      { title: 'Enterprise & Campus Sites', image: infraSlideImg },
      { title: 'Large-Scale Venues', image: stadiumServiceImg },
    ],
    centerHeading: 'End-to-End Operational & Security Visibility',
    centerImage: monitoringSlideImg,
    centerNoteLabel: 'Governance:',
    centerNoteText:
      'Combines real-time telemetry, controlled network boundaries, and structured alerting to safeguard connected systems.',
  },
};