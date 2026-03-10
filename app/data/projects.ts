export interface ProjectMedia {
  label: string;
  type: "image" | "video";
  src?: string;        // e.g., "/projects/ndemin/demo.mp4" or "/projects/ndemin/screenshot.png"
  poster?: string;     // video thumbnail for loading state
  gradient: string;    // fallback when no src
}

export interface Project {
  id: string;
  year: string;
  role: string;
  category: string;
  title: string;
  tagline: string;
  challenge: string;
  approach: string;
  results: string;
  stack: string[];
  tags: string[];
  gradient: string;
  media: ProjectMedia[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  bentoSize?: "large" | "wide" | "tall" | "small";
}

// Backward compatibility alias
export type ProjectImage = ProjectMedia;

// export const projects: Project[] = [
//   // ── FEATURED ──────────────────────────────────────────────────────────────
//   {
//     id: "ndemin",
//     year: "2023",
//     role: "Fullstack developer",
//     category: "Event Hub",
//     title: "Ndemin",
//     tagline: "Next-gen real estate platform handling 50k+ monthly property searches.",
//     challenge:
//       "A legacy monolith with 8-second page loads was bleeding users. Property search was unbearably slow, the codebase couldn't scale, and engineers feared every deploy.",
//     approach:
//       "Rebuilt the core data layer with an event-driven architecture. Introduced Redis caching for property queries, decomposed the monolith into focused services, and optimized 40+ slow database queries. Maintained feature parity throughout — zero downtime migration.",
//     results:
//       "Page load times dropped from 8s to 0.9s. Platform now handles 5× its previous peak traffic without breaking a sweat. Conversion rate improved 40% and engineering team confidence is at an all-time high.",
//     stack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "AWS", "TypeScript"],
//     tags: ["Full-Stack", "Architecture", "Performance"],
//     gradient: "linear-gradient(135deg, #0a0a1a 0%, #0d1a2e 40%, #081825 100%)",
//     featured: true,
//     media: [
//       {
//         type: "image",
//         label: "Property Search Dashboard",
//         gradient: "linear-gradient(135deg, #0d1a35 0%, #1a2744 60%, #0d1a35 100%)",
//       },
//       {
//         type: "image",
//         label: "Property Listing Detail",
//         gradient: "linear-gradient(160deg, #0a1520 0%, #122030 55%, #0a1520 100%)",
//       },
//       {
//         type: "image",
//         label: "Analytics & Reporting Panel",
//         gradient: "linear-gradient(120deg, #080f1a 0%, #101d2e 50%, #080f1a 100%)",
//       },
//     ],
//   },
//   {
//     id: "saas-dashboard",
//     year: "2023",
//     role: "Full-Stack Developer",
//     category: "SaaS / Analytics",
//     title: "DataPulse Analytics",
//     tagline: "Real-time analytics dashboard serving 200k+ monthly active users.",
//     challenge:
//       "A startup needed a production-ready analytics SaaS in 8 weeks — from nothing. No engineering team, just a Figma file and a vision.",
//     approach:
//       "Built the complete stack end-to-end: OAuth authentication, Stripe billing with subscription tiers, real-time dashboards with WebSocket updates, and a documented REST API. Used Supabase for rapid iteration without sacrificing production quality.",
//     results:
//       "Launched on day 56 of an 8-week sprint. Acquired 300 users in the first week. Product was acquired by a Series A company 4 months later. Client called it 'the best engineering decision we made.'",
//     stack: ["React", "Node.js", "Stripe", "Supabase", "WebSocket", "TypeScript"],
//     tags: ["Full-Stack", "SaaS", "Real-time"],
//     gradient: "linear-gradient(135deg, #0f0a1a 0%, #1a1030 40%, #120a22 100%)",
//     featured: true,
//     media: [
//       {
//         type: "image",
//         label: "Main Analytics Dashboard",
//         gradient: "linear-gradient(135deg, #150d28 0%, #1e1238 55%, #150d28 100%)",
//       },
//       {
//         type: "image",
//         label: "User Segmentation View",
//         gradient: "linear-gradient(160deg, #100820 0%, #1a1030 55%, #100820 100%)",
//       },
//       {
//         type: "image",
//         label: "Billing & Subscription Management",
//         gradient: "linear-gradient(120deg, #0d0818 0%, #180f2a 50%, #0d0818 100%)",
//       },
//     ],
//   },
//   {
//     id: "devdocs",
//     year: "2023",
//     role: "Frontend Engineer",
//     category: "Developer Tools",
//     title: "DevDocs Platform",
//     tagline: "Documentation platform that cut developer onboarding from 3 weeks to 2 days.",
//     challenge:
//       "An API product with no documentation, no tests, and inconsistent behavior. New developers took 3 weeks to become productive. Support tickets were overwhelming the team.",
//     approach:
//       "Rewrote the API layer with TypeScript contracts, auto-generated OpenAPI documentation, and added comprehensive test coverage. Built a searchable docs platform with MDX-powered content and Algolia instant search.",
//     results:
//       "Developer onboarding reduced by 85% — from 3 weeks to 2 days. Support tickets dropped 60%. API now has 99.2% consistency score across all endpoints. Team morale and developer adoption skyrocketed.",
//     stack: ["TypeScript", "GraphQL", "MDX", "Algolia", "Next.js", "Jest"],
//     tags: ["Frontend", "Developer Tools", "Documentation"],
//     gradient: "linear-gradient(135deg, #0a1a0f 0%, #0f2218 40%, #0a1a0f 100%)",
//     featured: true,
//     media: [
//       {
//         type: "image",
//         label: "Documentation Home & Search",
//         gradient: "linear-gradient(135deg, #0c1e12 0%, #142a1a 55%, #0c1e12 100%)",
//       },
//       {
//         type: "image",
//         label: "API Reference Explorer",
//         gradient: "linear-gradient(160deg, #091510 0%, #112018 55%, #091510 100%)",
//       },
//       {
//         type: "image",
//         label: "Interactive Code Playground",
//         gradient: "linear-gradient(120deg, #081208 0%, #0f1e10 50%, #081208 100%)",
//       },
//     ],
//   },

//   // ── GRID PROJECTS ──────────────────────────────────────────────────────────
//   {
//     id: "ecommerce",
//     year: "2023",
//     role: "Full-Stack Developer",
//     category: "E-commerce",
//     title: "Maison Storefront",
//     tagline: "Luxury e-commerce experience with sub-second product load times.",
//     challenge: "Client wanted a premium shopping experience that felt as luxurious as their products.",
//     approach: "Built on Next.js + Shopify Storefront API with aggressive image optimization and predictive prefetching.",
//     results: "90+ Lighthouse score. 22% lift in conversion rate. Average session duration up 35%.",
//     stack: ["Next.js", "Shopify", "TypeScript", "Framer Motion"],
//     tags: ["E-commerce", "Performance", "Frontend"],
//     gradient: "linear-gradient(135deg, #1a110a 0%, #2a1c0f 40%, #1a110a 100%)",
//     bentoSize: "wide",
//     media: [
//       {
//         type: "image",
//         label: "Product Catalogue",
//         gradient: "linear-gradient(135deg, #201408 0%, #301e0c 55%, #201408 100%)",
//       },
//     ],
//   },
//   {
//     id: "booking-app",
//     year: "2022",
//     role: "Full-Stack Developer",
//     category: "Mobile / Web",
//     title: "BookEasy",
//     tagline: "Mobile-first booking platform for independent service providers.",
//     challenge: "Freelancers and small businesses were managing bookings over WhatsApp.",
//     approach: "Built a progressive web app with offline support, push notifications, and calendar sync.",
//     results: "300+ businesses onboarded in 60 days. 4.8/5 App Store rating.",
//     stack: ["React Native", "Node.js", "PostgreSQL", "Expo"],
//     tags: ["Mobile", "PWA", "Full-Stack"],
//     gradient: "linear-gradient(135deg, #0a1a1a 0%, #0f2424 40%, #0a1a1a 100%)",
//     bentoSize: "tall",
//     media: [
//       {
//         type: "image",
//         label: "Mobile Booking Flow",
//         gradient: "linear-gradient(135deg, #0c2020 0%, #142e2e 55%, #0c2020 100%)",
//       },
//     ],
//   },
//   {
//     id: "admin-dashboard",
//     year: "2022",
//     role: "Frontend Engineer",
//     category: "Internal Tools",
//     title: "OpsCenter Dashboard",
//     tagline: "Internal operations dashboard for a 50-person logistics company.",
//     challenge: "Team was managing operations across 6 spreadsheets. Nothing talked to each other.",
//     approach: "Unified data into a single React dashboard with real-time updates and role-based access.",
//     results: "40% reduction in manual reporting time. Zero spreadsheet dependency at month 2.",
//     stack: ["React", "TypeScript", "Prisma", "PostgreSQL", "Recharts"],
//     tags: ["Internal Tools", "Dashboard", "Frontend"],
//     gradient: "linear-gradient(135deg, #0d0d1a 0%, #141428 40%, #0d0d1a 100%)",
//     bentoSize: "small",
//     media: [
//       {
//         type: "image",
//         label: "Operations Overview",
//         gradient: "linear-gradient(135deg, #100f22 0%, #1a1830 55%, #100f22 100%)",
//       },
//     ],
//   },
//   {
//     id: "landing-page",
//     year: "2022",
//     role: "Frontend Developer",
//     category: "Marketing",
//     title: "Helix Launch Site",
//     tagline: "Award-winning SaaS launch page with 38% email capture rate.",
//     challenge: "Fintech startup needed a launch page that would generate waitlist signups.",
//     approach: "Designed and built an interactive landing page with scroll-driven animations and a bold visual identity.",
//     results: "12,000 signups in 48 hours. Featured on Awwwards honorable mention.",
//     stack: ["Next.js", "Framer Motion", "TypeScript", "GSAP"],
//     tags: ["Marketing", "Animation", "Frontend"],
//     gradient: "linear-gradient(135deg, #1a0d0a 0%, #281510 40%, #1a0d0a 100%)",
//     bentoSize: "small",
//     media: [
//       {
//         type: "image",
//         label: "Hero & Waitlist Section",
//         gradient: "linear-gradient(135deg, #201008 0%, #301808 55%, #201008 100%)",
//       },
//     ],
//   },
//   {
//     id: "api-gateway",
//     year: "2022",
//     role: "Backend Engineer",
//     category: "Infrastructure",
//     title: "Nexus API Gateway",
//     tagline: "Unified API integration layer handling 2M+ daily requests.",
//     challenge: "Fintech needed to connect 12 third-party APIs with different auth schemes and rate limits.",
//     approach: "Built a typed GraphQL Federation gateway with automatic retry, circuit breaking, and request coalescing.",
//     results: "2M+ daily requests processed. 99.97% uptime. Integration time for new APIs: 2 hours vs 2 weeks.",
//     stack: ["Node.js", "GraphQL", "TypeScript", "Apollo Federation", "Redis"],
//     tags: ["Backend", "API", "Infrastructure"],
//     gradient: "linear-gradient(135deg, #0a0d1a 0%, #101528 40%, #0a0d1a 100%)",
//     bentoSize: "wide",
//     media: [
//       {
//         type: "image",
//         label: "API Gateway Architecture",
//         gradient: "linear-gradient(135deg, #0c1020 0%, #141a2e 55%, #0c1020 100%)",
//       },
//     ],
//   },
//   {
//     id: "cli-tool",
//     year: "2021",
//     role: "Open Source",
//     category: "Developer Tools",
//     title: "deploykit CLI",
//     tagline: "Open-source deployment CLI with 800+ GitHub stars.",
//     challenge: "Deploying to multiple cloud providers required memorizing 20+ commands per provider.",
//     approach: "Built a unified CLI with provider-agnostic syntax, interactive prompts, and rollback support.",
//     results: "800+ GitHub stars. 4,000+ npm weekly downloads. Adopted by 3 companies in their CI/CD pipelines.",
//     stack: ["TypeScript", "Commander.js", "Node.js", "GitHub Actions"],
//     tags: ["Open Source", "CLI", "DevOps"],
//     gradient: "linear-gradient(135deg, #0d1a0a 0%, #142210 40%, #0d1a0a 100%)",
//     bentoSize: "small",
//     media: [
//       {
//         type: "image",
//         label: "CLI in Action",
//         gradient: "linear-gradient(135deg, #0f1e0c 0%, #1a2e14 55%, #0f1e0c 100%)",
//       },
//     ],
//   },
// ];

export const projects: Project[] = [
  {
    id: "yeggah",
    year: "2026",
    role: "Frontend Developer",
    category: "Real Estate / SaaS",
    title: "Yeggah",
    tagline: "Real-estate management platform tailored for African markets.",
    challenge:
      "Many property management platforms are not adapted to African markets, lacking support for local payment methods and regional rental workflows.",
    approach:
      "Developed a modern frontend platform using Next.js and TanStack Query to manage listings, bookings, and tenant activity. Integrated maps and analytics dashboards to visualize rental data and property locations.",
    results:
      "Property managers can track rental performance, visualize listings on maps, and manage both short-term and long-term rentals from a single interface.",
    stack: [
      "Next.js",
      "TanStack Query",
      "Apache ECharts",
      "WebSockets",
      "Google Maps",
    ],
    tags: ["SaaS", "Real Estate", "Analytics", "Frontend"],
    gradient: "linear-gradient(135deg, #0a0a1a 0%, #1a1604 50%, #FFD702 100%)",
    media: [
      {
        label: "Dashboard",
        type: "image",
        src: "/projects/yeggah/dashboard.png",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #201b06 45%, #FFD702 100%)",
      },
      {
        label: "Analytics",
        type: "image",
        src: "/projects/yeggah/analytics.png",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #1c1805 50%, #facc15 100%)",
      },
    ],
    featured: false,
    bentoSize: "small",
  },
  {
    id: "ndemin",
    year: "2024",
    role: "Founder & Fullstack Developer",
    category: "Platform / Event Discovery",
    title: "Ndemin",
    tagline: "A centralized event discovery platform for Benin.",
    challenge:
      "Event information in Benin is fragmented across social media and messaging platforms, making it difficult for citizens to discover reliable and detailed event listings.",
    approach:
      "Designed a full-stack event aggregation platform using Next.js and NestJS. Implemented background job processing with BullMQ and Redis to manage event ingestion workflows. Automated messaging pipelines using n8n, Make, and WhatsApp integrations via Baileys.",
    results:
      "Built an automated pipeline capable of collecting, verifying, and distributing event data. Users can discover verified events through a centralized platform while automation handles ingestion and messaging.",
    stack: [
      "Next.js",
      "NestJS",
      "Redis",
      "BullMQ",
      "Docker",
      "Baileys",
      "n8n",
      "Make",
    ],
    tags: ["Automation", "Messaging", "Queues", "Full-Stack", "Platform"],
    gradient: "linear-gradient(135deg, #0a0a1a 0%, #1a1410 50%, #ee6921 100%)",
    media: [
      {
        label: "Platform Interface",
        type: "image",
        src: "/projects/ndemin/interface.png",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #18120d 40%, #ee6921 100%)",
      },
      {
        label: "Event Listings",
        type: "image",
        src: "/projects/ndemin/events.png",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #21150c 55%, #f97316 100%)",
      },
    ],
    liveUrl: "",
    githubUrl: "",
    featured: true,
    bentoSize: "large",
  },

  {
    id: "covoit",
    year: "2024",
    role: "Frontend Mobile Developer",
    category: "Mobility / Mobile App",
    title: "Covoit",
    tagline: "Accessible carpooling platform designed for inclusive mobility.",
    challenge:
      "Traditional carpooling platforms often overlook accessibility needs and lack mechanisms to verify that drivers and passengers follow planned journeys.",
    approach:
      "Developed a cross-platform mobile application with React Native and Expo. Integrated Google Maps for route visualization and WebSocket communication for real-time location checks throughout the journey.",
    results:
      "Users can easily discover available rides for specific dates and visualize routes on maps while the system verifies journey reliability through periodic location checks.",
    stack: [
      "React Native",
      "Expo",
      "Google Maps",
      "WebSockets",
      "Docker",
    ],
    tags: ["Mobile", "Realtime", "Maps", "Accessibility"],
    gradient: "linear-gradient(135deg, #0a0a1a 0%, #0b1a2a 45%, #1e40af 100%)",
    media: [
      {
        label: "Ride Discovery",
        type: "image",
        src: "/projects/covoit/rides.png",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #0c1b30 45%, #2563eb 100%)",
      },
      {
        label: "Route Visualization",
        type: "image",
        src: "/projects/covoit/maps.png",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #0b1c33 50%, #1d4ed8 100%)",
      },
    ],
    featured: true,
    bentoSize: "tall",
  },

  {
    id: "warehouse-visualization",
    year: "2022",
    role: "Fullstack Developer",
    category: "Logistics / Visualization",
    title: "Storage Visualization and Management",
    tagline: "3D visualization system for warehouse inventory.",
    challenge:
      "Warehouse operators struggled to quickly locate packages across large shelving systems, leading to slow retrieval and operational inefficiencies.",
    approach:
      "Built a real-time 3D visualization of the warehouse using Three.js and React Three Fiber. Connected the rendering engine to backend APIs built with Spring Boot and MongoDB to dynamically display package locations on shelves.",
    results:
      "Operators can instantly visualize the location of packages on a TV dashboard, significantly reducing the time needed to identify and retrieve items.",
    stack: [
      "React Native",
      "Expo",
      "Three.js",
      "React Three Fiber",
      "Spring Boot",
      "MongoDB",
    ],
    tags: ["3D Visualization", "Logistics", "Realtime", "Full-Stack"],
    gradient: "linear-gradient(135deg, #0a0a1a 0%, #0c1c16 50%, #22c55e 100%)",
    media: [
      {
        label: "Warehouse 3D Scene",
        type: "image",
        src: "/projects/warehouse/scene.png",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #0e2018 45%, #16a34a 100%)",
      },
      {
        label: "Package Positioning",
        type: "image",
        src: "/projects/warehouse/packages.png",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #0f231b 55%, #22c55e 100%)",
      },
    ],
    featured: true,
    bentoSize: "wide",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const gridProjects = projects.filter((p) => !p.featured);
