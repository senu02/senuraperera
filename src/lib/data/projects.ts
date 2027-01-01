export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  type: "Group Project" | "Individual Project";
  githubUrl?: string;
  liveUrl?: string;
  /** Show the whole image instead of cropping it; use for phone screenshots. */
  imageFit?: "contain";
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "toolnest",
    title: "ToolNest: Free Online Tools",
    description:
      "A website with 42 free online tools, including a QR code generator, CV builder, invoice generator, PDF merger, and currency converter. Anyone can use it without an account.",
    image: "/images/toolnest-home.png",
    tags: ["Next.js", "React", "Tailwind CSS"],
    type: "Individual Project",
    liveUrl: "https://senuraperera-tool-nest.vercel.app/",
    featured: true,
  },
  {
    slug: "finance-app",
    title: "My Finance App",
    description:
      "A user-friendly finance management application for tracking expenses and income.",
    image: "/images/finance-app.png",
    tags: ["Next.js", "CSS", "JavaScript"],
    type: "Individual Project",
    featured: true,
  },
  {
    slug: "online-pharmacy",
    title: "Online Pharmacy",
    description:
      "A user-friendly online pharmacy platform enabling seamless prescription uploads, secure medication ordering, convenient payment options, direct customer support, and detailed user reviews.",
    image: "/images/onlinepharmacy.png",
    tags: ["HTML", "CSS", "PHP"],
    type: "Group Project",
    featured: true,
  },
  {
    slug: "micro-service-center",
    title: "Micro Service Center",
    description:
      "A vehicle service management system built as a website for a vehicle service center, covering bookings and service tracking.",
    image: "/images/micro-service-center.png",
    tags: ["React", "HTML", "CSS", "JavaScript", "Figma"],
    type: "Group Project",
    githubUrl: "https://github.com/senu02/MicroService",
    featured: true,
  },
  {
    slug: "ecobin",
    title: "EcoBin: Smart Waste Management",
    description:
      "A smart waste management website that promotes efficient waste disposal and recycling for communities.",
    image: "/images/ecobin.png",
    tags: ["React", "Node.js", "Spring Boot", "JavaScript", "Tailwind CSS"],
    type: "Group Project",
    githubUrl: "https://github.com/senu02/EcoBin",
    featured: true,
  },
  {
    slug: "learn-lab",
    title: "Learn Lab: SkillShare Platform",
    description:
      "A collaborative web-based platform designed for users to share and track skills with peers.",
    image: "/images/learnlab1.png",
    tags: ["React", "Spring Boot", "JavaScript", "Java"],
    type: "Group Project",
    githubUrl: "https://github.com/RavinduThilinaka/Learn-lab",
  },
  {
    slug: "festivo",
    title: "Festivo: Event Planning Website",
    description:
      "A website built for seamless event planning and management, from scheduling to guest coordination.",
    image: "/images/festivo.png",
    tags: ["React", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
    type: "Group Project",
    githubUrl: "https://github.com/senu02/EventPlan",
  },
  {
    slug: "mindful-moments",
    title: "Mindful Moments: UI/UX Design",
    description:
      "A mobile application concept designed to enhance mental well-being through guided mindfulness and meditation practices.",
    image: "/images/mindful1.png",
    imageFit: "contain",
    tags: ["Figma"],
    type: "Individual Project",
  },
  {
    slug: "task-master",
    title: "Task Master",
    description:
      "A user-friendly task management mobile application designed to help users efficiently organize and track their daily tasks.",
    image: "/images/Task.png",
    imageFit: "contain",
    tags: ["Android Studio"],
    type: "Individual Project",
  },
  {
    slug: "note-master",
    title: "Note Master",
    description:
      "A mobile application that enables users to create, view, update, and delete personal notes.",
    image: "/images/taskmaster1.png",
    imageFit: "contain",
    tags: ["Android Studio", "SQLite"],
    type: "Individual Project",
  },
];
