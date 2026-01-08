import { platform } from "os";
import projectsData from "@/data/projects.json";

export const projects = projectsData;

export const services = [
  {
    id: "web-dev",
    title: "Website Development",
    description:
      "High-performance marketing websites that convert visitors into customers.",
    icon: "Layout",
  },
  {
    id: "web-app",
    title: "Web App Development",
    description:
      "Complex, scalable web applications built with modern frameworks.",
    icon: "Code",
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description:
      "Optimized landing pages designed for marketing campaigns and high conversion.",
    icon: "Monitor",
  },
  {
    id: "maintenance",
    title: "Maintenance & Optimization",
    description:
      "Ongoing support to keep your site secure, fast, and up-to-date.",
    icon: "Wrench",
  },
];

export const about = {
  story:
    "I am a passionate Full Stack Developer with over 5 years of experience building digital products. I specialize in the JavaScript ecosystem, focusing on React and Node.js. My goal is to bridge the gap between design and engineering, delivering software that looks great and performs perfectly.",
  skills: [
    "JavaScript/TypeScript",
    "HTML",
    "CSS",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
    "SQL",
    "MongoDB",
    "Docker",
    "Figma",
    "Canva",
    "C++",
    "Java",
    "Springboot",
  ],
  metrics: [
    // { label: "Years Experience", value: "5+" },
    { label: "Projects Completed", value: "30+" },
    // { label: "Happy Clients", value: "25+" }
  ],
};

export const contactInfo = {
  email: null,
  // email: "harsitagarwalla187@gmail.com",
  location: "Remote / Available Worldwide",
  description: "Fill up the form and I will get back to you within 24 hours.",
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/harsitagarwalla187",
      label: "GitHub",
    },
    // { platform: "LinkedIn", url: "https://linkedin.com", label: "LinkedIn" },
    {
      platform: "Twitter",
      url: "https://x.com/indhackerharsit",
      label: "Twitter",
    },
    {
      platform: "Upwork",
      url: "https://www.upwork.com/freelancers/~01a8b26a8c2dde17fc",
      label: "Upwork",
    },
  ],
};

export const footerData = {
  brand: "DevPortfolio",
  tagline:
    "Building high-quality digital experiences for forward-thinking businesses. Let's turn your vision into reality.",
  copyright: "DevPortfolio. All rights reserved.",
  links: [
    { name: "Work", href: "/work" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
};

export const upworkId =
  "https://www.upwork.com/freelancers/~01a8b26a8c2dde17fc";
