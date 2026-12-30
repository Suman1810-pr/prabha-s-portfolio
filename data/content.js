// =====================================================================
// ALL SITE CONTENT LIVES HERE. Updated from Prabha Parmar's latest CV.
// =====================================================================

export const site = {
  name: "Prabha Parmar",
  jobTitle: "Full Stack Developer | IT Team Leader",
  title: "Prabha Parmar | Web, App, CRM, LMS & Social Media Marketing Services",
  description:
    "Full Stack Developer and IT Team Leader offering Web Development, Mobile App Development, Custom CRM & Odoo ERP, LMS Platforms, and Social Media Marketing services for growing businesses. Contributed to 40+ live websites and 10+ custom Odoo modules.",
  keywords: [
    "Prabha Parmar",
    "Web Development Services",
    "App Development Services",
    "CRM Development",
    "LMS Platform Development",
    "Social Media Marketing",
    "Full Stack Developer",
    "IT Team Leader",
    "Python Developer",
    "Django Developer",
    "React Native Developer",
    "Next.js Developer",
    "Odoo Developer",
    "Odoo CRM",
    "Odoo ERP",
    "Ahmedabad Developer",
    "Freelance Web & App Developer",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com",
  resumeUrl: "/resume.pdf",
  location: "Ahmedabad, Gujarat, India",
  email: "prabhaparmar1810@gmail.com",
  phone: "+91 92651 26436",
};

export const socials = {
  linkedin: "https://www.linkedin.com/in/prabha-parmar",
  github: "",
  instagram: "",
  facebook: "",
};

export const nav = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "work", label: "Projects", href: "#work" },
  { id: "services", label: "Services", href: "#services" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const sections = nav;

export const hero = {
  eyebrow: "HELLO, I'M",
  name: "PRABHA PARMAR",
  headline: ["Building Scalable Web Apps.", "Leading Engineering Teams.", "Delivering Business Impact."],
  roles: [
    "Full Stack Developer",
    "IT Team Leader",
    "Python & Django Specialist",
    "Odoo ERP & CRM Developer",
    "Technical Architecture Consultant",
  ],
  text: "Results-driven Full Stack Developer and IT Team Leader with experience delivering responsive websites, web applications, LMS & CRM platforms, and custom Odoo solutions. Contributed to 40+ live websites and developed/customized 10+ Odoo apps and modules.",
  badges: [
    "Full Stack Development",
    "IT Team Leadership",
    "Python / Django / DRF",
    "Odoo ERP & CRM",
    "React / Next.js",
    "40+ Live Websites",
  ],
  primaryCta: "Explore My Work ↗",
  secondaryCta: "Download Resume ↓",
  footerLine: "Ahmedabad, Gujarat, India · Open to leadership & full-stack opportunities",
};

export const about = {
  title: "Results-Driven Full Stack Developer & IT Team Leader",
  paragraphs: [
    "I am a results-driven Full Stack Developer and IT Team Leader with experience building and delivering responsive websites, web applications, LMS and CRM platforms, and custom Odoo solutions. Skilled across frontend and backend development, REST API design and integration, database management, application deployment, and team coordination.",
    "Over my career, I have contributed to 40+ live websites and developed/customized 10+ Odoo apps and modules. I work closely with clients and stakeholders to clarify requirements, design clean technical architectures, and guide engineering teams to deliver high-quality digital solutions on time.",
    "With a Master of Computer Applications (MCA, 9.15 CGPA) from Gujarat Technological University and a background spanning full-stack frameworks, ERP customization, legacy migration (PHP to Python/Django), and technical documentation, I focus on practical, scalable solutions that meet business and client requirements.",
  ],
  stats: [
    { label: "Live Websites Contributed", value: 40, decimals: 0, suffix: "+" },
    { label: "Odoo Apps & Modules", value: 10, decimals: 0, suffix: "+" },
    { label: "MCA Academic CGPA", value: 9.15, decimals: 2, suffix: "" },
    { label: "Years in the Field", value: new Date().getFullYear() - 2020, decimals: 0, suffix: "+" },
  ],
};

export const services = {
  eyebrow: "What I Can Build For You",
  title: "Client Services & Digital Solutions",
  intro: "Web, Mobile Apps, CRM, LMS & Social Media Marketing built to grow your business.",
  ticker: [
    "Web Development",
    "App Development",
    "CRM & Odoo Solutions",
    "LMS Platforms",
    "Social Media Marketing",
    "APIs & Cloud Hosting",
  ],
  cards: [
    {
      num: "01",
      icon: "globe",
      title: "Web Development",
      shortTitle: "Web Development",
      summary: "Custom websites, SaaS portals & e-commerce engineered for speed and conversions.",
      highlights: ["Business & Corporate Sites", "E-Commerce & Payments", "Next.js, React & Django", "SEO & Cloud Launch"],
    },
    {
      num: "02",
      icon: "smartphone",
      title: "App Development",
      shortTitle: "App Development",
      summary: "Cross-platform iOS & Android mobile apps with smooth UX and real-time APIs.",
      highlights: ["iOS & Android (React Native)", "Push Notifications & Sync", "REST API Integration", "App Store Launch"],
    },
    {
      num: "03",
      icon: "workflow",
      title: "CRM Solutions",
      shortTitle: "CRM Solutions",
      summary: "Custom CRM pipelines, lead automation & Odoo ERP modules tailored to your team.",
      highlights: ["Sales & Lead Pipelines", "Odoo ERP Customization", "Automated PDF Invoicing", "Workflow Automation"],
    },
    {
      num: "04",
      icon: "graduation",
      title: "LMS Platforms",
      shortTitle: "LMS Platforms",
      summary: "Complete learning portals with course builders, dashboards & auto-certificates.",
      highlights: ["Courses, Quizzes & Video", "Student & Trainer Portals", "Progress & Certificates", "Online Enrollment"],
    },
    {
      num: "05",
      icon: "megaphone",
      title: "Social Media Marketing",
      shortTitle: "Social Media Marketing",
      summary: "Growth-driven social campaigns, branded creatives & content strategies that convert.",
      highlights: ["Instagram, FB & LinkedIn", "Branded Post Creatives", "Ad Banners & Campaigns", "Content Calendars"],
    },
    {
      num: "06",
      icon: "server",
      title: "Backend & Cloud",
      shortTitle: "Backend & Cloud",
      summary: "Scalable REST APIs, database tuning, legacy migrations & secure cloud hosting.",
      highlights: ["Django, FastAPI & Node", "PostgreSQL Optimization", "PHP to Python Migration", "Docker, AWS & Vercel"],
    },
  ],
  process: {
    steps: [
      { num: "01", title: "Discover" },
      { num: "02", title: "Design" },
      { num: "03", title: "Build" },
      { num: "04", title: "Launch" },
    ],
  },
};

export const expertise = {
  title: "What I Bring to the Table",
  intro: "Development depth, team leadership, and communication skills that connect technology with practical business outcomes.",
  items: [
    {
      icon: "code",
      title: "Full Stack Development",
      text: "Build responsive, scalable web applications across Python, Django, FastAPI, React, Next.js, and Node.js with secure REST APIs and modern databases.",
    },
    {
      icon: "users",
      title: "IT Team Leadership",
      text: "Lead development activities, allocate tasks, guide team members, resolve technical roadblocks, and support timely multi-project deliveries.",
    },
    {
      icon: "workflow",
      title: "Odoo & Business Systems",
      text: "Develop and customize Odoo apps, CRM, ERP modules, and LMS platforms to automate business workflows and lead management.",
    },
    {
      icon: "message",
      title: "Client Handling & Communication",
      text: "Understand client needs, clarify feedback, communicate technical concepts clearly, and align project execution with business goals.",
    },
    {
      icon: "database",
      title: "Database & Architecture",
      text: "Design robust schemas with PostgreSQL, MySQL, and ORMs, manage data migrations, and optimize database queries for high performance.",
    },
    {
      icon: "server",
      title: "DevOps & Deployment",
      text: "Deploy applications with Docker, Nginx, Linux CLI, AWS EC2, Cloudflare, and Vercel with reliable backup and monitoring routines.",
    },
    {
      icon: "file",
      title: "Technical Documentation & Content",
      text: "Author developer guides, API workflows, structured learning documentation, and technical blog posts covering modern software practices.",
    },
  ],
};

// Technology stack mapped to real brand and lucide icons
export const skills = {
  title: "My Technology Stack",
  intro: "Comprehensive skills and core competencies across development, databases, ERP systems, and cloud tools.",
  groups: [
    {
      title: "Programming & Frameworks",
      icon: "code",
      items: [
        { name: "Python", icon: "python" },
        { name: "Django", icon: "django" },
        { name: "Django REST Framework", icon: "django" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "JavaScript (ES6+)", icon: "js" },
        { name: "TypeScript", icon: "ts" },
        { name: "React.js", icon: "react" },
        { name: "Next.js", icon: "next" },
        { name: "Node.js", icon: "node" },
        { name: "Express.js", icon: "express" },
        { name: "React Native", icon: "react" },
        { name: "PHP", icon: "php" },
        { name: "HTML5", icon: "html" },
        { name: "CSS3", icon: "css" },
        { name: "Tailwind CSS", icon: "tailwind" },
        { name: "Bootstrap", icon: "bootstrap" },
      ],
    },
    {
      title: "Databases & ORM",
      icon: "database",
      items: [
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "MySQL", icon: "mysql" },
        { name: "Prisma", icon: "prisma" },
        { name: "Django ORM", icon: "django" },
        { name: "Odoo ORM", icon: "odoo" },
        { name: "SQL Queries", icon: "database" },
        { name: "Database Design", icon: "layers" },
        { name: "Data Migration", icon: "workflow" },
        { name: "Database Optimization", icon: "cpu" },
      ],
    },
    {
      title: "APIs & Architecture",
      icon: "api",
      items: [
        { name: "REST APIs", icon: "api" },
        { name: "RESTful API Development", icon: "api" },
        { name: "Third-Party API Integration", icon: "workflow" },
        { name: "JWT Authentication", icon: "shield" },
        { name: "MVC Architecture", icon: "layers" },
        { name: "PHP to Python/Django Migration", icon: "branch" },
      ],
    },
    {
      title: "Odoo & Business Systems",
      icon: "workflow",
      items: [
        { name: "Odoo Apps Development", icon: "odoo" },
        { name: "Odoo Module Customization", icon: "odoo" },
        { name: "Odoo CRM", icon: "odoo" },
        { name: "Odoo ERP", icon: "odoo" },
        { name: "CRM Customization", icon: "workflow" },
        { name: "LMS Platforms", icon: "layout" },
        { name: "Workflow Automation", icon: "workflow" },
        { name: "Lead Management", icon: "target" },
      ],
    },
    {
      title: "DevOps, Cloud & Tools",
      icon: "server",
      items: [
        { name: "Docker", icon: "docker" },
        { name: "Redis", icon: "redis" },
        { name: "Celery", icon: "celery" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "GitLab", icon: "gitlab" },
        { name: "AWS (EC2)", icon: "aws" },
        { name: "Linux CLI", icon: "linux" },
        { name: "Nginx", icon: "nginx" },
        { name: "Cloudflare", icon: "cloudflare" },
        { name: "Vercel", icon: "vercel" },
        { name: "Server Setup & Backups", icon: "server" },
      ],
    },
    {
      title: "Testing, Leadership & Practices",
      icon: "shield",
      detailed: true,
      items: [
        {
          name: "Testing & Quality Assurance",
          icon: "pytest",
          description: "Pytest, Jest, and comprehensive API Testing ensuring reliable performance across services.",
        },
        {
          name: "Architecture & Security",
          icon: "shield",
          description: "OOP Concepts, Web Security standards, Debugging & Troubleshooting across multi-tier applications.",
        },
        {
          name: "Team Leadership & Documentation",
          icon: "users",
          description: "Team Leadership, task coordination, sprint tracking, and clear Technical Documentation.",
        },
      ],
    },
  ],
};

export const projects = {
  title: "Selected Projects & Development Portfolio",
  intro: "A selection of enterprise platforms, client websites, and custom business systems I have built and delivered.",
  items: [
    {
      initials: "40+",
      title: "Corporate & Client Website Portfolio",
      category: "Full Stack Web Development · 40+ Live Websites",
      description:
        "Built and launched 40+ live websites including corporate, consultancy, service, and client platforms. Handled responsive layouts, frontend and backend functionality, third-party integrations, testing, and cloud deployment.",
      techStack: ["Next.js", "React.js", "Tailwind CSS", "JavaScript", "REST APIs", "Vercel"],
      clients: ["Celestial Rift LLP", "HTC18 Enterprises Private Limited", "Royal Sand Corporation", "Nexera Consultancy"],
      liveUrl: "",
      githubUrl: "",
      image: "/images/projects/corporate-web.jpg",
    },
    {
      initials: "LMS",
      title: "LMS & CRM Platforms",
      category: "Business Application · LMS & CRM Solutions",
      description:
        "Developed business-oriented LMS and CRM platforms, contributing to application architecture, user-facing interfaces, backend functionality, data handling, and automated business workflows.",
      techStack: ["Python", "Django", "Django REST Framework", "React.js", "PostgreSQL", "JWT"],
      clients: [],
      liveUrl: "",
      githubUrl: "",
      image: "/images/projects/lms-crm.jpg",
    },
    {
      initials: "10+",
      title: "Odoo Apps & ERP Customization",
      category: "ERP & Business Systems · 10+ Apps/Modules",
      description:
        "Developed and customized 10+ Odoo apps and modules using Python, Odoo ORM, and PostgreSQL. Created data models, custom XML views, business workflows, automated reports, and feature enhancements.",
      techStack: ["Python", "Odoo ORM", "PostgreSQL", "XML Views", "Workflow Automation", "Reports"],
      clients: [],
      liveUrl: "",
      githubUrl: "",
      image: "/images/projects/odoo-erp.jpg",
    },
    {
      initials: "MIG",
      title: "Application Migration & API Modernization",
      category: "System Modernization · PHP to Python/Django",
      description:
        "Engineered legacy application modernization by migrating systems from PHP to Python/Django, designing RESTful API workflows, implementing secure JWT authentication, and optimizing database performance.",
      techStack: ["Python", "Django", "FastAPI", "PHP", "PostgreSQL", "Docker", "Redis"],
      clients: [],
      liveUrl: "",
      githubUrl: "",
      image: "/images/projects/api-migration.jpg",
    },
  ],
};

export const socialMedia = {
  title: "Social Media & Creative Design",
  intro: "Branded post creatives, festival graphics, promotional banners, and engaging technical content writing.",
  tiles: [
    { id: "t1", title: "Instagram Post Creative", type: "Instagram", ratio: "aspect-square", image: "" },
    { id: "t2", title: "Festival Graphic Design", type: "Facebook", ratio: "aspect-[4/5]", image: "" },
    { id: "t3", title: "Promotional Banner", type: "Banner", ratio: "aspect-[16/9]", image: "" },
    {
      id: "t4",
      title: "Technical Content & Writing",
      type: "Content",
      ratio: "aspect-[4/3]",
      image: "",
      caption: "Structured developer guides, articles, and learning content.",
    },
    { id: "t5", title: "Branded Post Series", type: "Instagram", ratio: "aspect-[4/5]", image: "" },
    { id: "t6", title: "Visual Identity & Branding", type: "Branding", ratio: "aspect-square", image: "" },
  ],
};

export const experience = {
  title: "Professional Experience",
  intro: "Proven track record in full-stack development, IT team leadership, ERP customization, and technical content.",
  items: [
    {
      role: "Full Stack Developer | IT Team Leader",
      company: "Nextgen Business Consultancy Services",
      period: "Jan 2025 – Present",
      points: [
        "Lead and coordinate IT development activities, assign tasks, monitor progress, and support timely project delivery.",
        "Work with clients and internal stakeholders to understand requirements, clarify feedback, and plan technical solutions.",
        "Develop and deliver responsive websites, web applications, LMS/CRM solutions, and business-focused digital platforms.",
        "Handle frontend and backend development, REST API integration, database operations, testing, troubleshooting, and deployment.",
        "Guide team members, resolve technical issues, and coordinate multiple projects through development and release.",
      ],
    },
    {
      role: "Technical Content Developer & Consultant",
      company: "Quest Alliance",
      period: "Jun 2023 – Dec 2024",
      points: [
        "Created technical blogs, developer guides, and structured learning content covering web development, programming, and software practices.",
        "Researched modern frameworks, Python/Django architectures, and legacy-system modernization for clear technical documentation.",
        "Prepared API workflows, module guidelines, and training materials for digital literacy and technical upskilling programs.",
        "Collaborated with cross-functional teams and subject matter experts to review and maintain technical publications.",
      ],
    },
    {
      role: "Jr. Odoo & Python Developer",
      company: "Geminate Consultancy Services",
      period: "Jun 2022 – May 2023",
      points: [
        "Developed and customized Odoo apps/modules using Python to address business requirements.",
        "Worked with Odoo ORM, PostgreSQL, models, views, workflows, and reports; customized existing features and added new functionality.",
        "Performed debugging, testing, and troubleshooting of Odoo applications in coordination with the development team.",
      ],
    },
    {
      role: "Facilitator",
      company: "Navjeevan Trust",
      period: "Jan 2020 – Mar 2022",
      points: [
        "Conducted student sessions on self-awareness, gender, life skills, and career development for Grades 8–9.",
        "Organized activities and boot camps, coordinated with parents and teachers, and maintained student and program records.",
      ],
    },
  ],
};

export const leadership = {
  title: "Connecting Technology, People & Business Operations",
  intro: "A cross-functional leadership approach combining engineering execution with clear communication and structured delivery.",
  items: [
    {
      icon: "users",
      title: "Engineering Team Leadership",
      text: "Assign tasks, monitor project velocity, guide developers through blockers, and foster collaborative team performance.",
    },
    {
      icon: "message",
      title: "Client & Stakeholder Communication",
      text: "Clarify project requirements, communicate technical decisions clearly, and align deliverables with client expectations.",
    },
    {
      icon: "file",
      title: "Technical Documentation & Architecture",
      text: "Produce clear developer guides, API workflows, module documentation, and maintain comprehensive system knowledge.",
    },
    {
      icon: "workflow",
      title: "Agile Delivery & Coordination",
      text: "Manage development sprints, milestones, and cross-functional handoffs to support smooth on-time releases.",
    },
    {
      icon: "shield",
      title: "Code Quality & Troubleshooting",
      text: "Conduct code reviews, enforce web security and OOP standards, and troubleshoot issues systematically.",
    },
  ],
  closing:
    "My approach is focused on practical, scalable solutions that meet business and client requirements through technology and leadership.",
};

export const education = {
  title: "Education & Recognition",
  items: [
    {
      degree: "Master of Computer Application (MCA)",
      school: "Gujarat Technological University",
      year: "2022",
      cgpa: 9.15,
    },
    {
      degree: "Bachelor of Computer Application (BCA)",
      school: "Bhakt Kavi Narsinh Mehta University",
      year: "2019",
      cgpa: 8.15,
    },
  ],
  certificate: {
    title: "Appreciation Certificate – Odoo Developer",
    text: "Awarded for dedicated contributions in developing and customizing Odoo apps, modules, and business workflows.",
  },
  interests: ["Drawing", "Music", "Web Design"],
};

export const philosophy = {
  quote: "Focused on practical, scalable solutions that meet business and client requirements.",
  text: "I believe high-impact digital solutions emerge when robust engineering architecture meets disciplined team coordination, clear communication, and continuous learning.",
};

export const testimonials = {
  eyebrow: "06 / CLIENT & TEAM TESTIMONIALS",
  title: "What Clients & Engineering Teams Say",
  intro: "Feedback from consultancy partners, enterprise stakeholders, and cross-functional developers.",
  items: [
    {
      name: "Rohan Patel",
      role: "Managing Director",
      company: "Nextgen Business Consultancy Services",
      content:
        "Prabha is an exceptional IT Team Leader. He led our engineering unit through tight deadlines, delivering 40+ client websites and robust LMS platforms without compromising code quality. His ability to translate complex client requirements into scalable architecture is rare.",
      avatar: "",
      rating: 5,
      project: "Web Applications & LMS Platform",
    },
    {
      name: "Kunal Shah",
      role: "Operations Head",
      company: "Geminate Consultancy Services",
      content:
        "Prabha’s deep understanding of Odoo ORM, Python, and PostgreSQL enabled us to automate critical business workflows. He built customized modules that cut down manual data entry by 70%. Dependable, precise, and a great problem solver.",
      avatar: "",
      rating: 5,
      project: "Custom Odoo ERP & CRM Modules",
    },
    {
      name: "Ananya Mehta",
      role: "Senior Project Manager",
      company: "Quest Alliance",
      content:
        "Working with Prabha was a breeze. He structured comprehensive developer guides and technical workflows that elevated our digital literacy programs. He explains deep architectural patterns with immense clarity.",
      avatar: "",
      rating: 5,
      project: "API Workflows & Technical Guides",
    },
    {
      name: "Vikram Desai",
      role: "Founder",
      company: "Celestial Rift & Digital Ventures",
      content:
        "From database schema design to responsive Next.js frontend delivery, Prabha handled our corporate site with mastery. The performance and responsiveness exceeded our expectations. Highly recommended for full-stack and leadership roles.",
      avatar: "",
      rating: 5,
      project: "Corporate Web Platform",
    },
  ],
};

export const contact = {
  eyebrow: "Let's Build Something Great",
  title: "Ready to Launch Your Next Project?",
  text: "Available for freelance, consulting, and end-to-end project delivery across Web Development, Mobile App Development, CRM & Odoo Solutions, LMS Platforms, and Social Media Marketing. Let's turn your requirements into measurable business growth.",
  closing: "Let's connect and build scalable digital solutions together.",
};
