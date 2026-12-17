import {
  Code2,
  Lightbulb,
  Rocket,
  Users,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export const SKILLS = [
  "React",
  "Node.js",
  "Next.js",
  "Express.js",
  "TypeScript",
  "MongoDB",
  "Redis",
  "Docker",
  "Vercel",
  "Tailwind CSS",
  "Figma",
  "Git",
  "GitHub Actions",
  "Bootstrap",
  "jQuery Ajax",
  "Postman",
  "Canva",
  "Photoshop",
  "VS Code",
  "Core Java",
  "Python",
  "Basic Kubernetes",
  "MySQL",
  "CI/CD Pipeline",
  "Excel",
  "MS PowerPoint",
];

export const HIGHLIGHTS = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const PROJECTS = [
  {
    title: "GYM Website Clone",
    description:
      "Developed a full-stack Gym Website Clone using modern web technologies to deliver a responsive and interactive user experience.",
    image: "/projects/project1.png",
    tags: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Email Functionality",
      "Bootstrap CSS",
    ],
    link: "https://github.com/Pradeep-solanki744/GYM_Website_Using_MernFullStack_Project",
    github:
      "https://github.com/Pradeep-solanki744/GYM_Website_Using_MernFullStack_Project",
  },
  {
    title: "Weather Report",
    description:
      "Developed an interactive web application using the React.js framework. The developed application provides weather information to users for their city.",
    image: "/projects/project2.png",
    tags: [
      "React.js",
      "Tailwind CSS",
      "JavaScript",
      "Fetch API",
      "Material UI",
      "OpenWeatherAPI",
    ],
    link: "https://github.com/Pradeep-solanki744/Weather-application-using-react.js-",
    github:
      "https://github.com/Pradeep-solanki744/Weather-application-using-react.js-",
  },
  {
    title: "Digital Library",
    description:
      "The Digital Library is a web-based application designed to efficiently manage library operations such as book records and user data.",
    image: "/projects/project3.png",
    tags: [
      "React.Js",
      "JavaScript",
      "TailwindCSS",
      "Python",
      "MySQL",
      "FastAPI",
      "Database Design",
      "CRUD Operations",
      "MySQL Connector",
    ],
    link: "https://mng1.vercel.app/",
    github: "https://github.com/Pradeep-solanki744/Library-Managment-System",
  },
  {
    title: "KFC Food Order Website Clone",
    description:
      "Developed a responsive KFC Food Ordering Website Clone using HTML, Bootstrap, and JavaScript to provide a smooth and interactive online food ordering experience. ",
    image: "/projects/project4.png",
    tags: ["HTML", "Bootstrap CSS", "JavaScript"],
    link: "https://github.com/Pradeep-solanki744/KFC-Food-order-project",
    github: "https://github.com/Pradeep-solanki744/KFC-Food-order-project",
  },
  {
    title: "E-Commerce Shopping  Website",
    description:
      "Developed a responsive E-Commerce Shopping Website using HTML, TailWindCSS, JavaScript and React.js to provide a smooth and interactive online shopping experience. ",
    image: "/projects/project5.png",
    tags: ["HTML", "TailWindCSS", "JavaScript", "React.js"],
    link: "https://ecomjjkdf.vercel.app/",
    github: "https://github.com/Pradeep-solanki744/EcomeShoping",
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Sanskriti University",
    passingYear: "2025",
    description:
      "Focused on software development, data structures, algorithms, database management, and modern web technologies.",
  },
  {
    degree: "Computer Science & Engineering",
    institution: "P K Polytechnic",
    passingYear: "2022",
    description:
      "Focused on software development, data structures, algorithms, database management, and modern web technologies.",
  },
  {
    degree: "Intermediate (UP BOARD)",
    institution: "Ch Rajveer Singh MIC Anora, Mathura",
    passingYear: "2020",
    description:
      "Built a strong academic foundation in Mathematics, Physics, and Chemistry.",
  },
  {
    degree: "High School (UP BOARD)",
    institution: "Baba H Singh HSS Jareliya Raya, Mathura",
    passingYear: "2018",
    description:
      "Built a strong academic foundation in Mathematics and Science.",
  },
];

export const CERTIFICATIONS = [];

export const TESTIMONIALS = [];

export const EXPERIENCES = [
  {
    period: "18/Aug/2025 — 01/April/2026",
    role: "MERN Full Stack Training",
    company: "DUCAT School of IT",
    description:
      "Building responsive web applications using React.js, Redux, JavaScript (ES6+), HTML5, CSS, Tailwind CSS, Bootstrap, and jQuery Ajax.",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "HTML",
      "CSS",
      "Bootstrap",
      "Tailwind CSS",
      "Next.js",
      "MySQL",
      "jQuery Ajax",
      "Express.js",
    ],
    current: false,
  },
  {
    period: "2026 — Present",
    role: "Business Executive · Marketing Department",
    company: "ElyteSpark · Bengaluru, Karnataka",
    companyLinkedIn: "https://www.linkedin.com/company/elytespark",
    description:
      "Working in the Marketing Department at ElyteSpark, supporting marketing operations, lead generation, client communication, and business growth initiatives in Bengaluru.",
    technologies: [
      "Marketing Operations",
      "Lead Generation",
      "Client Relationship",
      "Sales Support",
      "Communication",
    ],
    current: true,
  },
  {
    period: "2026",
    role: "Self - Employed",
    company: "Freelancer",
    description:
      "Developed a responsive static corporate website for Nexera Infracast Private Limited using React.js, HTML, CSS, and JavaScript. ",
    technologies: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    current: false,
  },
];

export const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "pradeepsolanki7895@gmail.com",
    href: "mailto:pradeepsolanki7895@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7895490297",
    href: "tel:+917895490297",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bengaluru, Karnataka",
    href: "https://maps.app.goo.gl/wmiuXw2ekPjZdLAz5",
  },
];
