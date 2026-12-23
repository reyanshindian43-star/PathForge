export const roadmaps = [
  {
    id: "frontend",
    title: "Frontend Developer",
    category: "Development",
    level: "Beginner friendly",
    duration: "6–9 months",
    description: "Build accessible, responsive interfaces and interactive web experiences.",
    icon: "panels-top-left",
    languages: ["HTML", "CSS", "JavaScript", "TypeScript"],
    stages: [
      { title: "Web foundations", description: "Understand how websites are structured and styled.", skills: ["How the web works", "HTML semantics", "CSS fundamentals", "Flexbox and Grid", "Responsive design"], resources: [{ name: "MDN Learn Web Development", url: "https://developer.mozilla.org/en-US/docs/Learn" }] },
      { title: "JavaScript", description: "Learn the language that makes web pages interactive.", skills: ["Variables and data types", "Functions and arrays", "DOM manipulation", "Events", "Promises and async/await"], resources: [{ name: "javascript.info", url: "https://javascript.info/" }, { name: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" }] },
      { title: "Modern frontend", description: "Build component-based applications.", skills: ["React fundamentals", "Props and state", "Hooks", "React Router", "API requests", "TypeScript basics"], resources: [{ name: "React documentation", url: "https://react.dev/learn" }, { name: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" }] },
      { title: "Tools and quality", description: "Work like a developer on a real team.", skills: ["Git and GitHub", "npm", "Browser DevTools", "Accessibility", "Testing fundamentals"], resources: [{ name: "GitHub Skills", url: "https://skills.github.com/" }] },
      { title: "Portfolio projects", description: "Apply the skills in complete projects.", skills: ["Personal portfolio", "Searchable catalogue using an API", "Dashboard with filters", "Deploy a project"], resources: [{ name: "Frontend Mentor", url: "https://www.frontendmentor.io/" }] }
    ],
    repos: [
      { name: "30 seconds of code", owner: "30-seconds", repo: "30-seconds-of-code", description: "Short JavaScript and other language examples.", url: "https://github.com/30-seconds/30-seconds-of-code", language: "JavaScript" },
      { name: "You Don't Know JS Yet", owner: "getify", repo: "You-Dont-Know-JS", description: "A deeper explanation of JavaScript.", url: "https://github.com/getify/You-Dont-Know-JS", language: "JavaScript" },
      { name: "Public APIs", owner: "public-apis", repo: "public-apis", description: "A curated list of public APIs for practice projects.", url: "https://github.com/public-apis/public-apis", language: "Markdown" }
    ]
  },
  {
    id: "backend",
    title: "Backend Developer",
    category: "Development",
    level: "Intermediate",
    duration: "6–10 months",
    description: "Design APIs, business logic, databases and reliable server-side systems.",
    icon: "server",
    languages: ["JavaScript", "TypeScript", "Python", "SQL"],
    stages: [
      { title: "Programming foundations", description: "Choose one backend language and learn it well.", skills: ["Variables and control flow", "Functions and modules", "Error handling", "Data structures", "Package management"], resources: [{ name: "Python tutorial", url: "https://docs.python.org/3/tutorial/" }, { name: "Node.js Learn", url: "https://nodejs.org/en/learn" }] },
      { title: "Web and APIs", description: "Understand how clients and servers communicate.", skills: ["HTTP and HTTPS", "REST APIs", "JSON", "Authentication basics", "API validation"], resources: [{ name: "MDN HTTP overview", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" }] },
      { title: "Databases", description: "Store and retrieve data safely.", skills: ["SQL", "Relational database design", "Indexes", "Joins", "Migrations"], resources: [{ name: "PostgreSQL tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html" }] },
      { title: "Frameworks and deployment", description: "Build and ship production-style services.", skills: ["Express or FastAPI", "Environment variables", "Testing", "Logging", "Deployment"], resources: [{ name: "Express guide", url: "https://expressjs.com/en/guide/routing.html" }, { name: "FastAPI tutorial", url: "https://fastapi.tiangolo.com/tutorial/" }] },
      { title: "Projects", description: "Demonstrate complete backend workflows.", skills: ["Task manager API", "Authentication service", "Database-backed catalogue", "API documentation"], resources: [{ name: "GitHub Skills", url: "https://skills.github.com/" }] }
    ],
    repos: [
      { name: "Node.js", owner: "nodejs", repo: "node", description: "The Node.js JavaScript runtime source.", url: "https://github.com/nodejs/node", language: "C++" },
      { name: "FastAPI", owner: "fastapi", repo: "fastapi", description: "Modern Python API framework.", url: "https://github.com/fastapi/fastapi", language: "Python" },
      { name: "Full Stack Open", owner: "fullstack-hy2020", repo: "fullstack-hy2020.github.io", description: "A practical full-stack web development course.", url: "https://github.com/fullstack-hy2020/fullstack-hy2020.github.io", language: "JavaScript" }
    ]
  },
  {
    id: "ai-ml",
    title: "AI / Machine Learning Engineer",
    category: "AI & Data",
    level: "Intermediate",
    duration: "9–15 months",
    description: "Use data, mathematics and machine learning to build intelligent applications.",
    icon: "brain-circuit",
    languages: ["Python", "SQL"],
    stages: [
      { title: "Python and math", description: "Build a foundation for working with data.", skills: ["Python fundamentals", "NumPy", "Linear algebra basics", "Probability and statistics", "Data cleaning"], resources: [{ name: "Python tutorial", url: "https://docs.python.org/3/tutorial/" }, { name: "Khan Academy statistics", url: "https://www.khanacademy.org/math/statistics-probability" }] },
      { title: "Data analysis", description: "Explore datasets and communicate findings.", skills: ["Pandas", "Data visualization", "Exploratory analysis", "SQL", "Jupyter notebooks"], resources: [{ name: "Pandas getting started", url: "https://pandas.pydata.org/docs/getting_started/index.html" }] },
      { title: "Machine learning", description: "Learn core supervised and unsupervised methods.", skills: ["Train/test split", "Regression", "Classification", "Clustering", "Model evaluation"], resources: [{ name: "Scikit-learn tutorials", url: "https://scikit-learn.org/stable/tutorial/index.html" }] },
      { title: "Deep learning and deployment", description: "Explore neural networks and practical model delivery.", skills: ["Neural network basics", "PyTorch", "Embeddings", "Model serving", "Responsible AI"], resources: [{ name: "PyTorch tutorials", url: "https://pytorch.org/tutorials/" }] },
      { title: "Portfolio projects", description: "Show your process, not just model scores.", skills: ["Exploratory data project", "Prediction project", "Model API", "Document limitations and bias"], resources: [{ name: "Kaggle Learn", url: "https://www.kaggle.com/learn" }] }
    ],
    repos: [
      { name: "Scikit-learn", owner: "scikit-learn", repo: "scikit-learn", description: "Machine learning tools for Python.", url: "https://github.com/scikit-learn/scikit-learn", language: "Python" },
      { name: "PyTorch", owner: "pytorch", repo: "pytorch", description: "Deep learning framework.", url: "https://github.com/pytorch/pytorch", language: "Python" },
      { name: "Transformers", owner: "huggingface", repo: "transformers", description: "Tools and models for modern machine learning.", url: "https://github.com/huggingface/transformers", language: "Python" }
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Analyst",
    category: "Security",
    level: "Beginner to intermediate",
    duration: "6–12 months",
    description: "Help protect systems by understanding networks, risks, monitoring and security practices.",
    icon: "shield-check",
    languages: ["Python", "Bash", "SQL"],
    stages: [
      { title: "IT foundations", description: "Understand the systems you are protecting.", skills: ["Operating systems", "Linux command line", "Networking basics", "DNS and HTTP", "Virtualization"], resources: [{ name: "Cisco Networking Basics", url: "https://www.netacad.com/" }] },
      { title: "Security fundamentals", description: "Learn core defensive security concepts.", skills: ["Confidentiality, integrity, availability", "Threats and vulnerabilities", "Access control", "Encryption concepts", "Security policies"], resources: [{ name: "CISA resources", url: "https://www.cisa.gov/resources-tools" }] },
      { title: "Monitoring and response", description: "Understand how teams identify and respond to incidents.", skills: ["Logs", "SIEM concepts", "Incident response lifecycle", "Risk assessment", "Security reporting"], resources: [{ name: "NIST Cybersecurity Framework", url: "https://www.nist.gov/cyberframework" }] },
      { title: "Safe practical labs", description: "Practise only in systems and labs you are authorized to use.", skills: ["Security awareness", "Basic scripting", "Lab documentation", "Vulnerability management", "Ethics and authorization"], resources: [{ name: "TryHackMe learning paths", url: "https://tryhackme.com/paths" }] },
      { title: "Portfolio", description: "Document defensive work and clear findings.", skills: ["Home lab overview", "Sample log analysis", "Security checklist", "Incident report write-up"], resources: [{ name: "OWASP projects", url: "https://owasp.org/projects/" }] }
    ],
    repos: [
      { name: "OWASP Cheat Sheet Series", owner: "OWASP", repo: "CheatSheetSeries", description: "Defensive application security guidance.", url: "https://github.com/OWASP/CheatSheetSeries", language: "Markdown" },
      { name: "Awesome Cybersecurity", owner: "sundowndev", repo: " hacking" , description: "Community-curated cybersecurity learning resources.", url: "https://github.com/sundowndev/hacking", language: "Various" },
      { name: "Security Onion", owner: "Security-Onion-Solutions", repo: "securityonion", description: "Open platform for defensive security monitoring.", url: "https://github.com/Security-Onion-Solutions/securityonion", language: "Python" }
    ]
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    category: "AI & Data",
    level: "Beginner friendly",
    duration: "4–8 months",
    description: "Turn raw data into clear insights that support better decisions.",
    icon: "chart-no-axes-combined",
    languages: ["SQL", "Python", "R"],
    stages: [
      { title: "Data foundations", description: "Learn how data is represented and measured.", skills: ["Spreadsheets", "Data types", "Basic statistics", "Data cleaning", "Analytical thinking"], resources: [{ name: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/training/" }] },
      { title: "SQL", description: "Query and combine structured data.", skills: ["SELECT and WHERE", "GROUP BY", "JOINs", "Subqueries", "Window functions"], resources: [{ name: "SQLBolt", url: "https://sqlbolt.com/" }] },
      { title: "Analysis with Python", description: "Use code to explore and prepare datasets.", skills: ["Python basics", "Pandas", "NumPy", "Charts", "Exploratory data analysis"], resources: [{ name: "Pandas documentation", url: "https://pandas.pydata.org/docs/" }] },
      { title: "Dashboards and communication", description: "Present useful insights clearly.", skills: ["Power BI or Tableau", "Dashboard design", "Data storytelling", "Business metrics"], resources: [{ name: "Tableau learning", url: "https://www.tableau.com/learn" }] },
      { title: "Portfolio projects", description: "Showcase real questions and reproducible analysis.", skills: ["Sales analysis", "Public dataset exploration", "Interactive dashboard", "Insight presentation"], resources: [{ name: "Kaggle datasets", url: "https://www.kaggle.com/datasets" }] }
    ],
    repos: [
      { name: "Pandas", owner: "pandas-dev", repo: "pandas", description: "Data analysis and manipulation toolkit.", url: "https://github.com/pandas-dev/pandas", language: "Python" },
      { name: "Data science notebooks", owner: "jupyter", repo: "notebook", description: "Notebook environment for data exploration.", url: "https://github.com/jupyter/notebook", language: "Python" },
      { name: "Awesome Public Datasets", owner: "awesomedata", repo: "awesome-public-datasets", description: "A collection of public datasets.", url: "https://github.com/awesomedata/awesome-public-datasets", language: "Markdown" }
    ]
  },
  {
    id: "mobile",
    title: "Mobile App Developer",
    category: "Development",
    level: "Beginner friendly",
    duration: "6–10 months",
    description: "Create useful mobile applications for Android and iOS devices.",
    icon: "smartphone",
    languages: ["JavaScript", "TypeScript", "Dart", "Kotlin", "Swift"],
    stages: [
      { title: "Programming basics", description: "Choose a platform and learn its language.", skills: ["Programming fundamentals", "Functions and collections", "Object-oriented concepts", "Debugging"], resources: [{ name: "Dart language tour", url: "https://dart.dev/language" }] },
      { title: "Choose your stack", description: "Pick native development or a cross-platform framework.", skills: ["React Native or Flutter", "UI components", "Navigation", "State management"], resources: [{ name: "React Native docs", url: "https://reactnative.dev/docs/getting-started" }, { name: "Flutter docs", url: "https://docs.flutter.dev/" }] },
      { title: "App capabilities", description: "Connect apps to real services and device features.", skills: ["REST APIs", "Local storage", "Forms", "Permissions", "Offline states"], resources: [{ name: "Expo documentation", url: "https://docs.expo.dev/" }] },
      { title: "Testing and release", description: "Make apps reliable and prepare releases.", skills: ["Device testing", "Accessibility", "Performance", "Build configuration", "Release basics"], resources: [{ name: "Android Developers", url: "https://developer.android.com/docs" }] },
      { title: "Projects", description: "Build and document complete mobile experiences.", skills: ["Habit tracker", "Notes app", "API-powered app", "App portfolio"], resources: [{ name: "GitHub Skills", url: "https://skills.github.com/" }] }
    ],
    repos: [
      { name: "React Native", owner: "facebook", repo: "react-native", description: "Framework for building native apps with React.", url: "https://github.com/facebook/react-native", language: "TypeScript" },
      { name: "Flutter", owner: "flutter", repo: "flutter", description: "UI toolkit for multi-platform applications.", url: "https://github.com/flutter/flutter", language: "Dart" },
      { name: "Expo", owner: "expo", repo: "expo", description: "Tools and services for React Native apps.", url: "https://github.com/expo/expo", language: "TypeScript" }
    ]
  }
];

export const categories = ["All", ...new Set(roadmaps.map((roadmap) => roadmap.category))];