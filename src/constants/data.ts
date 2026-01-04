export const projects = [
  {
    id: "hiken",
    title: "Hiken",
    description: "A visually stunning hiking adventure website built with pure HTML and CSS.",
    thumbnail: "/images/hiken-thumb.png",
    techStack: ["HTML", "CSS"],
    liveDemo: "/demos/hiken/index.html",
    localDemoPath: "/demos/hiken/index.html",
    github: "#",
    fullDescription: "A fully responsive landing page for a hiking travel agency. Focuses on immersive imagery and clean typography to inspire adventure.",
    problem: "Needed a lightweight, fast-loading landing page without complex frameworks.",
    solution: "Utilized semantic HTML5 and modern CSS3 flexbox/grid layouts."
  },
  {
    id: "finance-saas",
    title: "FinanceFlow SaaS",
    description: "A comprehensive financial dashboard for SMEs to track expenses and revenue.",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    techStack: ["React", "Next.js", "Tailwind", "PostgreSQL"],
    liveDemo: "https://example.com/demo",
    localDemoPath: "/demos/my-website/index.html", // Updated: Points to local file in public/demos
    github: "https://github.com/example/finance-flow",
    fullDescription: "Built a scalable SaaS platform handling over $1M in transactions monthly. Features include real-time analytics, automated reporting, and multi-user role management. Optimized for speed and SEO.",
    problem: "Small businesses lacked an affordable, intuitive way to visualize cash flow.",
    solution: "Developed a react-based dashboard with Recharts for visualization and a robust Node.js backend."
  },
  {
    id: "ecommerce-fashion",
    title: "Luxe Fashion",
    description: "Modern e-commerce platform with a focus on visual storytelling and conversion.",
    thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2670&auto=format&fit=crop",
    techStack: ["Next.js", "Shopify", "Tailwind", "Framer Motion"],
    liveDemo: "https://example.com/demo",
    github: "https://github.com/example/luxe-fashion",
    fullDescription: "A headless Shopify implementation providing a bespoke shopping experience. Implemented advanced filtering, search, and a seamless checkout process.",
    problem: "The client's previous template-based site was slow and uncustomizable.",
    solution: "Migrated to a headless architecture using Next.js, improving load times by 40%."
  },
  {
    id: "real-estate-app",
    title: "Urban Living",
    description: "Real estate listing platform with map integration and virtual tours.",
    thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2573&auto=format&fit=crop",
    techStack: ["React", "Node.js", "MongoDB", "Google Maps API"],
    liveDemo: "https://example.com/demo",
    github: "https://github.com/example/urban-living",
    fullDescription: "Full-stack application for browsing and booking property viewings. Includes interactive map search, agent chat, and mortgage calculator.",
    problem: "Users struggled to find properties in specific neighborhoods.",
    solution: "Integrated Google Maps API with custom markers and boundary overlays."
  }
];

export const services = [
  {
    id: "web-dev",
    title: "Website Development",
    description: "High-performance marketing websites that convert visitors into customers.",
    icon: "Layout"
  },
  {
    id: "web-app",
    title: "Web App Development",
    description: "Complex, scalable web applications built with modern frameworks.",
    icon: "Code"
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "Optimized landing pages designed for marketing campaigns and high conversion.",
    icon: "Monitor"
  },
  {
    id: "maintenance",
    title: "Maintenance & Optimization",
    description: "Ongoing support to keep your site secure, fast, and up-to-date.",
    icon: "Wrench"
  }
];

export const about = {
  story: "I am a passionate Full Stack Developer with over 5 years of experience building digital products. I specialize in the JavaScript ecosystem, focusing on React and Node.js. My goal is to bridge the gap between design and engineering, delivering software that looks great and performs perfectly.",
  skills: [
    "JavaScript/TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS",
    "PostgreSQL", "GraphQL", "AWS", "Docker", "Figma"
  ],
  metrics: [
    // { label: "Years Experience", value: "5+" },
    { label: "Projects Completed", value: "30+" },
    { label: "Happy Clients", value: "25+" }
  ]
};
