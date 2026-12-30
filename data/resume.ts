// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Kishan Virani",
  role: "Senior Backend Developer",
  location: "Ahmedabad, Gujarat, India",
  email: "viranikishan0683@gmail.com",
  phone: "+91 95127 41454",
  phoneRaw: "+919512741454",
  linkedin: "https://www.linkedin.com/in/kishan-virani-73a122220",
  linkedinHandle: "kishan-virani-73a122220",
  // Put your resume PDF at public/Kishan-Virani-Resume.pdf
  resume: "/Kishan-Virani-Resume.pdf",
};

export const stats = [
  { value: 5, label: "Years Experience" },
  { value: 10, label: "Major Platforms" },
  { value: 10, label: "Third-Party Integrations" },
];

export const about = [
  "I'm a <strong>Senior Backend Developer</strong> with <strong>nearly 5 years of experience</strong> building scalable backend applications and RESTful APIs using Node.js, Express.js, PHP, Laravel and CodeIgniter.",
  "I'm strong in <strong>MySQL</strong>, <strong>Redis caching</strong>, query optimization and MVC architecture, and I also work with <strong>PostgreSQL</strong> and <strong>MongoDB</strong>. I've integrated payment gateways (Stripe, Razorpay, MTN), Socket.IO real-time features, Agora live streaming, Google Maps, Firebase Cloud Messaging and SMS services.",
  "I've built backends for <strong>food delivery</strong>, <strong>smart parking</strong>, <strong>medicine ordering</strong> and <strong>live auction</strong> platforms, and a full-stack <strong>e-commerce marketplace</strong> with React.js, Node.js and MongoDB. I like clean architecture, fast APIs and code that's easy to maintain.",
];

export const highlights = [
  { icon: "⚡", title: "Performance", text: "Query optimization and Redis caching for fast, scalable APIs." },
  { icon: "🔐", title: "Security", text: "Authentication and role-based access control (RBAC)." },
  { icon: "📡", title: "Real-Time", text: "Socket.IO events and Agora live streaming." },
  { icon: "💳", title: "Payments", text: "Stripe, Razorpay and MTN Payment integrations." },
];

export const skills = [
  { icon: "</>", title: "Languages & Frameworks", items: ["JavaScript", "PHP", "SQL", "Node.js", "Express.js", "Laravel", "CodeIgniter"] },
  { icon: "db", title: "Databases & Caching", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Query Optimization"] },
  { icon: "{}", title: "APIs & Security", items: ["RESTful APIs", "Third-Party API Integration", "Authentication", "RBAC"] },
  { icon: "~", title: "Real-Time & Cloud", items: ["Socket.IO", "Agora Live Streaming", "AWS S3", "Google Maps API", "Firebase"] },
  { icon: "$", title: "Payments & Messaging", items: ["Stripe", "Razorpay", "MTN Payment", "FCM Push", "Twilio SMS", "Orange SMS"] },
  { icon: "#", title: "Architecture & Practices", items: ["MVC Architecture", "Localization", "Debugging", "Refactoring", "Code Review", "Legacy Code Maintenance", "AI-Assisted Development"] },
  { icon: ">_", title: "Tools & Frontend", items: ["React.js", "Next.js", "HTML / CSS", "jQuery", "Git", "Postman", "VS Code"], wide: true },
];

export const experience = [
  {
    title: "Senior Developer",
    company: "Hyperlink InfoSystem · Ahmedabad",
    period: "Jul 2024 – Present",
    current: true,
    points: [
      "Develop, maintain and integrate scalable backend services and RESTful APIs using Node.js, Express.js, PHP, Laravel, CodeIgniter and MySQL for client applications and third-party services.",
      "Integrate Socket.IO real-time communication, Agora live streaming, payment gateways (Stripe, Razorpay, MTN Payment), Google Maps and FCM push notifications.",
      "Improve API performance through MySQL query optimization and Redis caching.",
      "Use AI tools for code review, debugging, refactoring and code optimization to improve development speed.",
    ],
  },
  {
    title: "Junior Developer",
    company: "Hyperlink InfoSystem · Ahmedabad",
    period: "Jul 2022 – Jul 2024",
    current: false,
    points: [
      "Implemented business logic, database operations, authentication and role-based access control (RBAC).",
      "Built new features, resolved bugs and maintained existing and legacy codebases across multiple client projects.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Hyperlink InfoSystem · Ahmedabad",
    period: "Jan 2022 – Jul 2022",
    current: false,
    points: ["Worked on Node.js and CodeIgniter development, feature implementation, API integration and bug fixing."],
  },
];

export const projects = [
  {
    icon: "🔨",
    tag: "real-time",
    name: "BidOut",
    subtitle: "Real-Time Live Auction Platform",
    points: [
      "Integrated Agora Live Streaming and built APIs for stream scheduling, product details and auction timelines.",
      "Implemented real-time bid tracking with Socket.IO, bid validation, winning-bid logic and payment triggers.",
    ],
    stack: ["Node.js", "MySQL", "Socket.IO", "Agora"],
  },
  {
    icon: "🅿️",
    tag: "smart-city",
    name: "Parky",
    subtitle: "Smart Parking Management Platform",
    points: [
      "Developed APIs for ticket creation, vehicle requests and parking sessions for valet and non-valet parking, with time-based pricing and availability logic.",
      "Built an admin panel for users, bookings, parking lots and valet operations with secure role-based access.",
    ],
    stack: ["Node.js", "MySQL", "Google Maps API", "REST APIs"],
  },
  {
    icon: "💊",
    tag: "healthcare",
    name: "Zydus",
    subtitle: "Medicine Order Management System",
    points: [
      "Developed APIs and admin features for medicine orders, order tracking, inventory, production status and reports.",
      "Implemented user roles and permissions, and optimized database queries and API performance.",
    ],
    stack: ["Node.js", "MySQL", "REST APIs", "RBAC"],
  },
  {
    icon: "🍔",
    tag: "food-tech",
    name: "Food Ordering & Delivery",
    subtitle: "Restaurant & Delivery Platform",
    points: ["Contributed to the Laravel backend and REST APIs for restaurant, menu, order and order-status management."],
    stack: ["Laravel", "PHP", "MySQL", "Redis", "REST APIs"],
  },
  {
    icon: "🛒",
    tag: "e-commerce",
    name: "E-Commerce Marketplace",
    subtitle: "Full-Stack Online Shopping Platform",
    points: [
      "Developed a full-stack e-commerce marketplace using React.js for the frontend, Node.js for backend development and MongoDB for database management.",
      "Built reusable UI components for a seamless online shopping experience.",
    ],
    stack: ["React.js", "Node.js", "MongoDB"],
  },
];

export const education = [
  { icon: "🎓", title: "Master of Computer Applications (MCA)", place: "L.J. Institute", date: "Jan 2022" },
  { icon: "📘", title: "Bachelor of Computer Applications (BCA)", place: "Kamani Science and Prataprai Arts College", date: "Mar 2020" },
];

export const languages = ["English", "Hindi", "Gujarati"];
