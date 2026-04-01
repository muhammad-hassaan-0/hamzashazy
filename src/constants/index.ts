import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  carrent,
  jobit,
  tripguide,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "tech",
    title: "Skills",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "MERN Stack Developer",
    icon: web,
  },
  {
    title: "Backend APIs & Integrations",
    icon: backend,
  },
  {
    title: "Frontend Interfaces",
    icon: mobile,
  },
  {
    title: "Automation & Workflows",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "React.js",
    icon: reactjs,
  },
  {
    name: "Next.js",
    icon: reactjs,
  },
  {
    name: "Node.js",
    icon: nodejs,
  },
  {
    name: "Express.js",
    icon: nodejs,
  },
  {
    name: "MongoDB & Atlas",
    icon: mongodb,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "HTML & CSS",
    icon: html,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Git & GitHub",
    icon: git,
  },
  {
    name: "Firebase",
    icon: figma,
  },
  {
    name: "Docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
  {
    title: "MERN Stack Development Intern",
    companyName: "ODL",
    icon: "",
    iconBg: "#383E56",
    date: "June 2025 – September 2025",
    points: [
      "Developed and maintained server-side applications using Node.js and Express.js.",
      "Designed and implemented RESTful APIs for client-server communication.",
      "Worked with MongoDB for database design and management.",
      "Collaborated with the frontend team to integrate user-facing elements.",
    ],
  },
  {
    title: "Project Management Intern",
    companyName: "Mark Mates",
    icon: "",
    iconBg: "#E6DEDD",
    date: "Jan 2025 – May 2025",
    points: [
      "Assisted in planning and executing project timelines.",
      "Coordinated with cross-functional teams to ensure project milestones were met.",
      "Prepared project status reports and documentation.",
      "Utilized project management tools to track progress and resource allocation.",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial: "BS Computer Science",
    name: "National Skills University",
    designation: "Sep 2022 – June 2026 (Expected)",
    company: "Islamabad, PK",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    testimonial: "FSC Pre Engineering",
    name: "IMCB G-10/4",
    designation: "Aug 2020 – May 2022",
    company: "Islamabad, PK",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "Campus Management System — Super Admin & Campus Admin Panel",
    description:
      "A unified admin panel where Super Admins manage multiple campuses, administrators, and global settings, while Campus Admins handle students, faculty, courses, and daily campus operations.",
    tags: [
      {
        name: "MERN",
        color: "blue-text-gradient",
      },
      {
        name: "RBAC",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    sourceCodeLink: "https://github.com/hamza-shahzad/campus-management-system",
  },
  {
    name: "ZaraiSense — Smart AgriTech Platform (In Progress)",
    description:
      "An AI-powered AgriTech platform built with Firebase, helping farmers monitor crop health, optimize irrigation, and receive localized advisory through field agents and intelligent workflows.",
    tags: [
      {
        name: "Firebase",
        color: "blue-text-gradient",
      },
      {
        name: "Next.js",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/hamza-shahzad/zaraisense",
  },
  {
    name: "Anonymous Messaging Platform",
    description:
      "A web application that allows users to send and receive anonymous messages, fostering open and honest communication.",
    tags: [
      {
        name: "MERN Stack",
        color: "blue-text-gradient",
      },
      {
        name: "JWT",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/hamza-shahzad/anonymous-messaging",
  },
];

export { services, technologies, experiences, testimonials, projects };
