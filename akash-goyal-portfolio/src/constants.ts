import {
  Code2,
  Database,
  Globe,
  Cpu,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  GraduationCap,
  Trophy,
  Users,
  Briefcase,
  Phone,
  MapPin,
  ChevronRight,
  Download
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Akash Goyal",
  title: "Computer Science Engineering Student | Full Stack Developer | AI Enthusiast",
  location: "Punjab, India",
  email: "akashgoyal5020@gmail.com",
  phone: "+91 9914939871",
  linkedin: "https://www.linkedin.com/in/akash-goyal-443b82286",
  github: "https://github.com/akash-goyal-20",
  about: "I am a Computer Science Engineering student at Thapar Institute of Engineering and Technology with strong skills in programming, data structures, and full-stack web development. I enjoy building scalable applications, AI-powered tools, and solving real-world problems through technology. I am actively looking for software engineering internships where I can apply my skills, work on impactful projects, and grow as a developer."
};

export const EDUCATION = [
  {
    institution: "Thapar Institute of Engineering and Technology",
    degree: "Bachelor of Engineering in Computer Science",
    duration: "2023 - 2027",
    score: "CGPA: 9.10/10",
    icon: GraduationCap
  },
  {
    institution: "Raikot Public School",
    degree: "CBSE Class XII",
    duration: "2022",
    score: "Score: 95.8% (School Rank 1)",
    icon: GraduationCap
  }
];

export const SKILLS = [
  {
    category: "Programming Languages",
    icon: Code2,
    items: [
      { name: "C++", level: 90 },
      { name: "C", level: 85 },
      { name: "Python", level: 80 },
      { name: "JavaScript", level: 85 }
    ]
  },
  {
    category: "Web Development",
    icon: Globe,
    items: [
      { name: "React.js", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 80 },
      { name: "Tailwind CSS", level: 95 }
    ]
  },
  {
    category: "Databases",
    icon: Database,
    items: [
      { name: "MongoDB", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "SQL", level: 85 }
    ]
  },
  {
    category: "Other",
    icon: Cpu,
    items: [
      { name: "Git", level: 90 },
      { name: "REST APIs", level: 85 },
      { name: "AI APIs", level: 80 }
    ]
  }
];

export const PROJECTS = [
  {
    title: "Grocefy",
    subtitle: "Online Grocery Shopping Platform",
    description: "A full-stack grocery delivery platform where users can browse products, place orders, and make online payments.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Stripe"],
    live: "https://grocefy-beta.vercel.app",
    github: "https://github.com/akash-goyal-20",
    image: "/projects/grocefy.png"
  },
  {
    title: "CraftAI",
    subtitle: "AI SaaS Platform",
    description: "A subscription-based AI SaaS platform with authentication and premium features like content generation and image processing.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Clerk", "AI APIs"],
    live: "https://craft-ai-beryl.vercel.app/",
    github: "https://github.com/akash-goyal-20",
    image: "/projects/craftai.png"
  },
  {
    title: "Quoridor",
    subtitle: "AI Strategy Game",
    description: "A strategic board game with an AI opponent using Minimax algorithm and Alpha-Beta pruning.",
    tech: ["Python", "Pygame"],
    github: "https://github.com/akash-goyal-20",
    image: "/projects/quoridor.png"
  }
];

export const EXPERIENCE = [
  {
    role: "Training and Placement Representative",
    company: "Thapar Institute of Engineering and Technology",
    description: "Coordinate between 200+ students and placement cell. Assist in internship and placement activities and communicate with recruiters.",
    icon: Briefcase
  },
  {
    role: "Vice President – Student Council",
    company: "Raikot Public School",
    description: "Led initiatives for 500+ students. Coordinated events and student activities.",
    icon: Users
  }
];

export const ACHIEVEMENTS = [
  {
    title: "JEE Merit Scholarship",
    description: "₹4.55 Lakh merit scholarship for strong performance in JEE Main.",
    icon: Trophy
  },
  {
    title: "School Rank 1",
    description: "Ranked 1st in CBSE Class XII at Raikot Public School with 95.8%.",
    icon: Trophy
  }
];
