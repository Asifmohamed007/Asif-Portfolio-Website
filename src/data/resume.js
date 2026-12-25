// Everything shown in the Resume section. Edit text here - the layout updates itself.
// Line breaks inside a description become <br>, **text** becomes bold.

export const tabs = [
  { id: "education", label: "Experience & Education", icon: "fas fa-user-tie" },
  { id: "professional", label: "Skills", icon: "fas fa-cogs" },
  { id: "certifications", label: "Certifications", icon: "fas fa-trophy" },
  { id: "interests", label: "Interests", icon: "fas fa-book" },
];

export const education = [
  {
    className: "col-lg-6 col-md-12 col-12",
    subtitle: "2023 - Present",
    title: "Experience",
    items: [
      {
        icon: "fas fa-user-tie",
        title: "Web Developer & Data Analyst",
        meta: "Freshqa, Doha, Qatar (Mar 2026 - Present)",
        description: `• Designed and built Route Manager, a web app that digitizes printed route sheets for delivery drivers, with an admin dashboard and a mobile driver app.
• Developed a live stock dashboard that shows shelf availability by branch and product across 3 delivery platforms.
• Moved the English and Arabic e-commerce website freshqa.qa to new hosting, including DNS, SSL, email and online payments.
• Built Python tools that turn sales, returns and stock data into Excel supply plans and reports.`,
      },
      {
        icon: "fas fa-laptop-code",
        title: "Web Developer",
        meta: "Aravind Ceramics Private Limited, Tamil Nadu, India (Sep 2024 - Sep 2025)",
        description: `• Designed, developed and maintained the group's websites, including anujtiles.com.
• Managed SEO, domains, DNS, SSL and hosting.`,
      },
      {
        icon: "fas fa-code",
        title: "Python Internship",
        meta: "Login 360, India (2023)",
        description: "Practical training in Python and back-end logic.",
      },
    ],
  },
  {
    className: "col-lg-6 col-md-12 col-12 mt_md--60 mt_sm--60",
    subtitle: "2020 - 2024",
    title: "Education and Training",
    items: [
      {
        icon: "fas fa-graduation-cap",
        title: "B.Tech in Information Technology",
        meta: "Jerusalem College of Engineering, Chennai (2020 - 2024)",
        description: "Bachelor of Technology in Information Technology, completed with a CGPA of 8.4.",
      },
      {
        icon: "fas fa-chalkboard-teacher",
        title: "Java Full Stack Development Course",
        meta: "QSpiders, Velachery, Chennai (2024)",
        description: "Completed training in Core Java, object-oriented programming, SQL and front-end development, with certificates in Front-End and SQL.",
      },
      {
        icon: "fas fa-book-open",
        title: "Schooling",
        meta: "Sri Sankara Vidyalaya Matric Hr Sec School (2007 - 2020)",
        description: "Completed my schooling from kindergarten to 12th grade at Sri Sankara Vidyalaya Matric Hr Sec School, Pammal, Sankar Nagar.",
      },
    ],
  },
];

// Skills, grouped by area. Shown as cards in the "Skills" tab.
export const skills = [
  {
    className: "col-lg-6 col-md-12 col-12",
    subtitle: "Development",
    title: "Technical Skills",
    items: [
      {
        icon: "fas fa-code",
        title: "Front-end",
        meta: "",
        description: "React.js, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, PWA",
      },
      {
        icon: "fas fa-database",
        title: "Back-end and databases",
        meta: "",
        description: "Core Java, OOP, SQL, PostgreSQL, Supabase, MySQL, MongoDB, REST APIs",
      },
      {
        icon: "fas fa-chart-line",
        title: "Data",
        meta: "",
        description: "Python, Pandas, Excel, Google Sheets, Apps Script, dashboards, KPI reporting",
      },
    ],
  },
  {
    className: "col-lg-6 col-md-12 col-12 mt_md--60 mt_sm--60",
    subtitle: "Web, design and languages",
    title: "Other Skills",
    items: [
      {
        icon: "fas fa-globe",
        title: "CMS and SEO",
        meta: "",
        description: "WordPress, Elementor Pro, WooCommerce, technical SEO, schema markup, Search Console, Cloudflare",
      },
      {
        icon: "fas fa-paint-brush",
        title: "Design",
        meta: "",
        description: "Figma, UI/UX design, wireframing, Adobe Photoshop, Canva",
      },
      {
        icon: "fas fa-language",
        title: "Languages",
        meta: "",
        description: "Tamil (native), English (professional), Malayalam (limited working), Hindi (elementary)",
      },
    ],
  },
];

export const certifications = [
  {
    className: "col-lg-6 col-md-12 col-12",
    subtitle: "2020 - 2024",
    title: "Certifications",
    items: [
      {
        icon: "fas fa-code",
        title: "HTML and CSS: Basics to Advanced",
        meta: "OpenWeaver",
        description: "This certification introduced me to the fundamentals of HTML and CSS, providing a strong foundation for web development.",
      },
      {
        icon: "fas fa-bug",
        title: "Software Testing",
        meta: "NPTEL Online Certification",
        description: "This course covered various aspects of software testing, including testing methodologies, tools, and best practices.",
      },
      {
        icon: "fab fa-css3",
        title: "Advanced HTML and CSS",
        meta: "Udemy",
        description: "Completed a comprehensive course on HTML and CSS, covering both basic and advanced topics to enhance web design skills.",
      },
      {
        icon: "fas fa-laptop-code",
        title: "Building Responsive Landing Pages",
        meta: "Geekster",
        description: "Learned to create responsive landing pages using HTML and CSS, focusing on best practices for responsive design.",
      },
    ],
  },
  {
    className: "col-lg-6 col-md-12 col-12 mt_md--60 mt_sm--60",
    subtitle: "2023 - Present",
    title: "Additional Certifications",
    items: [
      {
        icon: "fab fa-js-square",
        title: "JavaScript Fundamentals",
        meta: "Geekster",
        description: "Covered advanced JavaScript concepts, including ES6 features and asynchronous programming, to build interactive web applications.",
      },
      {
        icon: "fas fa-server",
        title: "SQL",
        meta: "Geekster (2024)",
        description: "Completed a course on SQL, covering essential topics for database management and querying.",
      },
      {
        icon: "fas fa-database",
        title: "MongoDB: The Complete Developers Course",
        meta: "Udemy",
        description: "Learned to work with MongoDB, focusing on database design, querying, and integration with modern web applications.",
      },
      {
        icon: "fas fa-cogs",
        title: "ReactJS: The Complete Course",
        meta: "Udemy",
        description: "This course covered all aspects of ReactJS, from basics to advanced concepts, including building a calculator application.",
      },
    ],
  },
];

export const interests = [
  {
    className: "col-lg-6 col-md-12 col-12",
    subtitle: "2018 - Present",
    title: "Interests",
    items: [
      {
        icon: "fas fa-volleyball-ball",
        title: "Handball",
        meta: "State-level player and first place in college",
        description: "I have a deep passion for handball, having secured the runner-up position in my third year of college and first place in my final year. I am also proud to have been a State-level player during my school years.",
      },
      {
        icon: "fas fa-motorcycle",
        title: "Riding Bikes",
        meta: "Exploring the World on Two Wheels",
        description: "Riding bikes is more than just a hobby for me; it's a way to explore the world and experience the freedom of the open road. I love discovering new places and adventures on my bike.",
      },
    ],
  },
  {
    className: "col-lg-6 col-md-12 col-12 mt_md--60 mt_sm--60",
    items: [
      {
        icon: "fas fa-paint-brush",
        title: "Art and Design",
        meta: "Pencil Drawing and Design Enthusiast",
        description: "Art and design have always been my creative outlets. I have a strong interest in drawing and Designing, particularly with pencils, and spend my free time creating detailed and expressive artwork.",
      },
      {
        icon: "fas fa-gamepad",
        title: "Gaming",
        meta: "Passionate about Multiplayer Games",
        description: "Gaming is a favorite pastime of mine, especially multiplayer games that allow me to connect with friends. I enjoy the teamwork and strategy involved in achieving common goals and leveling up together.",
      },
    ],
  },
];
