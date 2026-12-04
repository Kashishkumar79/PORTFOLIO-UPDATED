export const profile = {
  name: "Kashish Kumar",
  firstName: "Kashish",
  role: "Full Stack Developer",
  heroLine: "Full Stack Developer building scalable, responsive web apps with React, Node.js and MongoDB.",
  tagline: "Full Stack Developer · Creative Designer · Problem Solver",
  location: "New Delhi, India",
  age: 19,
  email: "kashishkumar01082007@gmail.com",
  phone: "+91 8287801496",
  github: "https://github.com/Kashishkumar79",
  linkedin: "https://www.linkedin.com/in/kashish008/",
  instagram: "https://www.instagram.com/minato.079/",
  whatsapp: "https://wa.me/918287801496",
  languages: ["English", "Hindi"],
  summary:
    "Full Stack Developer proficient in building scalable, responsive web applications using React.js, Node.js, MongoDB and Tailwind CSS. Experienced in JWT authentication, real-time communication with Socket.IO, API integrations and AI-powered features, with a record of delivering production-ready solutions in fast-paced environments.",
};

export const aboutParas = [
  "I'm Kashish, a developer who believes good software should feel as calm as it looks. Based in New Delhi, I build MERN stack applications that are fast, secure and quietly delightful to use, and I bring the same care to design as a Canva creator. I'm happiest when a messy idea becomes a clean product: a chat app that feels alive, an AI backend that just works, a travel platform people enjoy browsing.",
  "Behind every screen is a problem-solver. Data Structures & Algorithms, C, C++ and Java taught me to think before I type, and every line I write aims to be readable, optimized and easy to maintain. I'm currently pushing through my B.Tech in Computer Science at MAIT, building the kind of engineer I'd want on my own team.",
];

export const education = [
  { year: "2026 – 2029", title: "B.Tech, Computer Science Engineering", place: "Maharaja Agrasen Institute of Technology", note: "Currently pursuing" },
  { year: "2023 – 2026", title: "Diploma in Computer Science Engineering", place: "Guru Nanak Dev DSEU", note: "CGPA 8.02" },
  { year: "2022 – 2023", title: "Class X (CBSE)", place: "KV Shalimar Bagh", note: "PERC 73.4" },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", icon: "/icons/html.svg" },
      { name: "CSS3", icon: "/icons/css.svg" },
      { name: "JavaScript", icon: "/icons/js.svg" },
      { name: "React.js", icon: "/icons/reactjs.svg" },
      { name: "Tailwind CSS", icon: "/icons/tailwind.svg" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "/icons/nodejs.svg" },
      { name: "Express.js", icon: "/icons/expressjs.svg" },
      { name: "REST APIs" },
      { name: "Socket.IO" },
      { name: "JWT Auth" },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "MySQL", icon: "/icons/mySql.png" },
    ],
  },
  {
    title: "Languages",
    items: [
      { name: "C", icon: "/icons/c.svg" },
      { name: "C++", icon: "/icons/cpp.svg" },
      { name: "Java", icon: "/icons/java.svg" },
      { name: "DSA", icon: "/icons/dsa.svg" },
    ],
  },
  {
    title: "Tools & Deployment",
    items: [
      { name: "Git", icon: "/icons/git.svg" },
      { name: "GitHub", icon: "/icons/github.svg" },
      { name: "GitHub Actions" },
      { name: "Postman" },
      { name: "Netlify" },
      { name: "Render" },
      { name: "Canva" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    name: "ChatSphere",
    stack: ["React", "Node.js", "MongoDB", "Socket.IO"],
    para: "A real-time full-stack chat application built with the MERN stack and Socket.IO. Users can sign up and log in securely with JWT, chat live, and see who is online or offline. I designed the WebSocket event flow myself and deployed the app on Render and Netlify.",
    points: [
      "Designed the MERN architecture with a WebSocket event flow",
      "Built JWT-based authentication for secure login sessions",
      "Implemented live messaging with real-time online and offline status",
      "Tested the chat flows and deployed the app on Render and Netlify",
    ],
    live: "https://chatshpere.netlify.app/",
    code: "https://github.com/Kashishkumar79/chatsphere",
    image: "/images/chatSphere.jpeg",
  },
  {
    id: 2,
    name: "Gemini AI Chatbot API",
    stack: ["Node.js", "Express.js", "Google Gemini", "Postman"],
    para: "A secure REST API that turns user prompts into AI-generated responses using Google's Gemini model. The backend keeps API keys safe with environment variables, and every endpoint has been tested end to end with Postman.",
    points: [
      "Designed a clean REST API structure for prompt-based responses",
      "Integrated the Google Gemini API into an Express.js backend",
      "Secured API keys with dotenv-based environment configuration",
      "Validated every endpoint with Postman for complete backend coverage",
    ],
    code: "https://github.com/Kashishkumar79/AI-Assistant-Backend-API",
  },
  {
    id: 3,
    name: "Travel-List (Traveleon)",
    stack: ["Node.js", "MongoDB", "EJS", "Passport.js", "Cloudinary"],
    para: "A full-stack travel listing platform where users can browse, create, edit and delete listings with photos. It is built on an MVC architecture with MongoDB, session-based login and Cloudinary image uploads, and it is deployed on Render with MongoDB Atlas.",
    points: [
      "Designed an MVC architecture with a MongoDB schema for listings",
      "Built full CRUD features for travel listings",
      "Added session-based authentication with Passport.js",
      "Integrated Cloudinary for persistent image storage, deployed on Render with MongoDB Atlas",
    ],
    code: "https://github.com/Kashishkumar79/Traveleon",
    image: "/images/travellist.jpeg",
  },
  {
    id: 4,
    name: "Company Management System",
    stack: ["C", "File Handling"],
    para: "A terminal-based C application that records employee check-in and check-out times and calculates attendance and overtime according to company policy. All records, including dates, are stored in plain text files so the data persists between runs.",
    points: [
      "Records check-in and check-out times for each employee",
      "Calculates attendance and policy-based overtime automatically",
      "Stores all data, including dates, in persistent .txt files",
      "Uses C file handling to keep records organized across sessions",
    ],
    code: "https://github.com/Kashishkumar79/Company-Management-System",
  },
];

export const achievements = [
  {
    id: 1,
    title: "CodeFest @ SSCBS",
    org: "SSCBS",
    type: "Coding Competition",
    rank: "3rd Place",
    featured: true,
    proof: "https://drive.google.com/file/d/1gOmamOB-foDBnPbdcdX-FjsaT2yBOZcz/view?usp=drivesdk",
  },
  {
    id: 2,
    title: "JavaScript Certification",
    org: "Infosys Springboard",
    type: "Certification",
    rank: "Certified",
    proof: "https://drive.google.com/file/d/1gcK9oZZbHE23_3Fbpgs8X2THKitULz2F/view?usp=drivesdk",
  },
  {
    id: 3,
    title: "Advanced Software Engineering Job Simulation",
    org: "Walmart Global Tech via Forage",
    type: "Job Simulation",
    rank: "Completed",
    proof: "https://drive.google.com/file/d/1N317k3uFJoMX-ftqkIv9lahjdsXxUD6i/view?usp=drivesdk",
  },
  {
    id: 4,
    title: "Full Stack Course",
    org: "Apna College (Delta)",
    type: "Course",
    rank: "Completed",
    proof: "https://drive.google.com/file/d/1Bjlz0MBRp9bRlgPJ9rxZdz0BNHiJip73/view?usp=drivesdk",
  },
];
