// ============================================================
// Site Data — CodingPoint
// ============================================================

export const courses = [
  {
    icon: '💻',
    title: 'Full Stack Development',
    tag: 'MERN Stack',
    duration: '6 months',
    level: 'Beginner → Pro',
    color: '#00ff88',
    enrolled: '2.4k',
    category: 'development',
    rating: 4.9,
    reviews: 1240,
    price: '₹29,999',
    originalPrice: '₹59,999',
    instructor: { name: 'Arjun Kapoor', role: 'Ex-Amazon SDE II', avatar: 'AK' },
    description:
      'Master the complete MERN stack — from HTML/CSS fundamentals to deploying production-grade full stack applications on AWS. Build 10+ real-world projects recruiters love.',
    highlights: [
      '10+ industry-grade projects',
      'Internship opportunity included',
      'Resume & LinkedIn review',
      'Mock interviews with engineers',
    ],
    syllabus: [
      {
        week: 'Module 1 — Foundations (Weeks 1–3)',
        topics: ['HTML5 & CSS3 deep dive', 'Flexbox & CSS Grid layouts', 'Responsive design & media queries', 'JavaScript ES6+ fundamentals', 'DOM manipulation & events'],
      },
      {
        week: 'Module 2 — React.js (Weeks 4–8)',
        topics: ['React components, props & state', 'Hooks — useState, useEffect, useContext', 'React Router & SPA navigation', 'Redux Toolkit & state management', 'React Query & API data fetching'],
      },
      {
        week: 'Module 3 — Node.js & Express (Weeks 9–13)',
        topics: ['Node.js runtime & npm ecosystem', 'RESTful API design with Express', 'Authentication — JWT & OAuth 2.0', 'Middleware, error handling & security', 'File uploads & email integration'],
      },
      {
        week: 'Module 4 — MongoDB & Databases (Weeks 14–17)',
        topics: ['MongoDB schema design & Mongoose', 'CRUD operations & aggregation pipeline', 'Indexing & query optimization', 'Redis caching basics', 'SQL fundamentals with PostgreSQL'],
      },
      {
        week: 'Module 5 — DevOps & Deployment (Weeks 18–21)',
        topics: ['Git & GitHub workflows', 'Docker containers & compose', 'CI/CD with GitHub Actions', 'AWS EC2, S3 & CloudFront', 'Nginx reverse proxy & SSL'],
      },
      {
        week: 'Module 6 — Capstone & Placement (Weeks 22–24)',
        topics: ['Full stack capstone project', 'System design basics', 'Data structures & algorithms crash course', 'Mock technical interviews', 'Portfolio & resume polish'],
      },
    ],
    prerequisites: ['Basic computer knowledge', 'No prior coding experience needed'],
    tools: ['VS Code', 'React', 'Node.js', 'MongoDB', 'Docker', 'AWS', 'Git'],
  },
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    tag: 'Python + TF',
    duration: '4 months',
    level: 'Intermediate',
    color: '#7c3aed',
    enrolled: '1.8k',
    category: 'data',
    rating: 4.8,
    reviews: 892,
    price: '₹34,999',
    originalPrice: '₹69,999',
    instructor: { name: 'Sneha Iyer', role: 'ML Engineer @ Google', avatar: 'SI' },
    description:
      'Go from Python basics to deploying ML models in production. Cover supervised/unsupervised learning, deep neural networks, NLP, and computer vision with TensorFlow & PyTorch.',
    highlights: [
      'Build & deploy 6 ML projects',
      'Kaggle competition guidance',
      'Access to GPU cloud credits',
      'Research paper walkthroughs',
    ],
    syllabus: [
      {
        week: 'Module 1 — Python for ML (Weeks 1–2)',
        topics: ['Python data types, loops & functions', 'NumPy arrays & vectorized operations', 'Pandas DataFrames & data wrangling', 'Matplotlib & Seaborn visualizations', 'Jupyter notebook workflows'],
      },
      {
        week: 'Module 2 — Classic ML (Weeks 3–6)',
        topics: ['Supervised learning: regression & classification', 'Decision trees, Random Forests, XGBoost', 'Unsupervised: K-Means & PCA', 'Model evaluation: precision, recall, AUC', 'Hyperparameter tuning & cross-validation'],
      },
      {
        week: 'Module 3 — Deep Learning (Weeks 7–10)',
        topics: ['Neural network architecture & backprop', 'TensorFlow & Keras fundamentals', 'CNNs for image classification', 'Transfer learning with ResNet/EfficientNet', 'RNNs & LSTMs for sequences'],
      },
      {
        week: 'Module 4 — NLP & Gen AI (Weeks 11–13)',
        topics: ['Text preprocessing & embeddings', 'Transformers & attention mechanism', 'Fine-tuning BERT & GPT models', 'Prompt engineering basics', 'Building a RAG chatbot'],
      },
      {
        week: 'Module 5 — MLOps & Deployment (Weeks 14–16)',
        topics: ['ML pipelines with MLflow', 'Model serving with FastAPI', 'Docker & containerised ML', 'Monitoring model drift', 'Deployment on GCP Vertex AI'],
      },
    ],
    prerequisites: ['Basic Python (variables, loops)', 'High school mathematics (matrices, probability)'],
    tools: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'MLflow', 'FastAPI'],
  },
  {
    icon: '☁️',
    title: 'Cloud Computing',
    tag: 'AWS / Azure',
    duration: '3 months',
    level: 'All Levels',
    color: '#0ea5e9',
    enrolled: '3.1k',
    category: 'cloud',
    rating: 4.7,
    reviews: 1560,
    price: '₹24,999',
    originalPrice: '₹49,999',
    instructor: { name: 'Vikram Nair', role: 'AWS Solutions Architect', avatar: 'VN' },
    description:
      'Earn AWS & Azure certifications while building real cloud infrastructure. Master compute, storage, networking, serverless, and cost optimisation from scratch.',
    highlights: [
      'AWS & Azure cert exam prep',
      '₹10,000 in cloud lab credits',
      'Hands-on architecture labs',
      '2 cloud projects for portfolio',
    ],
    syllabus: [
      {
        week: 'Module 1 — Cloud Fundamentals (Weeks 1–2)',
        topics: ['Cloud concepts: IaaS, PaaS, SaaS', 'AWS global infrastructure & regions', 'IAM — users, roles & policies', 'Billing, cost explorer & free tier', 'Shared responsibility model'],
      },
      {
        week: 'Module 2 — Compute & Networking (Weeks 3–5)',
        topics: ['EC2 instances, AMIs & auto-scaling', 'VPC, subnets, security groups & NACLs', 'Elastic Load Balancers & Route 53', 'Lambda serverless functions', 'API Gateway & event-driven architectures'],
      },
      {
        week: 'Module 3 — Storage & Databases (Weeks 6–7)',
        topics: ['S3 buckets, versioning & lifecycle policies', 'EBS, EFS & storage classes', 'RDS (MySQL/PostgreSQL) & Aurora', 'DynamoDB NoSQL at scale', 'ElastiCache & caching strategies'],
      },
      {
        week: 'Module 4 — Azure Essentials (Weeks 8–9)',
        topics: ['Azure portal & resource groups', 'Azure VMs, App Service & Functions', 'Azure Blob Storage & SQL Database', 'Azure Active Directory & RBAC', 'AZ-900 exam preparation'],
      },
      {
        week: 'Module 5 — DevOps & Architecture (Weeks 10–12)',
        topics: ['CloudFormation & Terraform IaC', 'CodePipeline & CodeDeploy CI/CD', 'CloudWatch monitoring & alerts', 'Well-Architected Framework', 'Cost optimisation strategies'],
      },
    ],
    prerequisites: ['Basic IT / networking knowledge', 'No cloud experience required'],
    tools: ['AWS', 'Azure', 'Terraform', 'Docker', 'CloudFormation', 'CloudWatch'],
  },
  {
    icon: '📊',
    title: 'Data Science',
    tag: 'Python + SQL',
    duration: '5 months',
    level: 'Beginner → Pro',
    color: '#f59e0b',
    enrolled: '2.9k',
    category: 'data',
    rating: 4.8,
    reviews: 1430,
    price: '₹27,999',
    originalPrice: '₹54,999',
    instructor: { name: 'Meera Pillai', role: 'Data Scientist @ Flipkart', avatar: 'MP' },
    description:
      'Transform raw data into actionable business insights. Master Python, SQL, statistics, machine learning, and data storytelling with tools used by top analysts and scientists.',
    highlights: [
      '5 end-to-end data projects',
      'SQL & Python proficiency',
      'Tableau & Power BI dashboards',
      'Business case study simulations',
    ],
    syllabus: [
      {
        week: 'Module 1 — Data Foundations (Weeks 1–3)',
        topics: ['Python for data: lists, dicts, comprehensions', 'Pandas: DataFrames, groupby & merge', 'Data cleaning: nulls, duplicates, outliers', 'SQL: SELECT, JOIN, subqueries & window functions', 'Database design & normalisation'],
      },
      {
        week: 'Module 2 — Statistics & Probability (Weeks 4–6)',
        topics: ['Descriptive statistics & distributions', 'Probability theory & Bayes theorem', 'Hypothesis testing: t-tests, chi-square', 'A/B testing design & analysis', 'Correlation vs causation'],
      },
      {
        week: 'Module 3 — Data Visualisation (Weeks 7–9)',
        topics: ['Matplotlib & Seaborn for EDA', 'Plotly interactive charts', 'Tableau dashboard building', 'Power BI reports & DAX basics', 'Storytelling with data principles'],
      },
      {
        week: 'Module 4 — Machine Learning for DS (Weeks 10–14)',
        topics: ['Feature engineering & selection', 'Regression & classification models', 'Time series forecasting', 'Clustering & segmentation', 'Model interpretation with SHAP'],
      },
      {
        week: 'Module 5 — Real-world Projects (Weeks 15–20)',
        topics: ['End-to-end EDA project', 'Predictive analytics case study', 'Customer churn modelling', 'Sales forecasting dashboard', 'Capstone: full DS pipeline'],
      },
    ],
    prerequisites: ['Basic math & Excel skills', 'No programming experience needed'],
    tools: ['Python', 'SQL', 'Pandas', 'Tableau', 'Power BI', 'Scikit-learn', 'Plotly'],
  },
  {
    icon: '🔒',
    title: 'Cybersecurity',
    tag: 'Ethical Hacking',
    duration: '4 months',
    level: 'Intermediate',
    color: '#ef4444',
    enrolled: '1.2k',
    category: 'development',
    rating: 4.9,
    reviews: 610,
    price: '₹31,999',
    originalPrice: '₹62,999',
    instructor: { name: 'Rahul Shetty', role: 'CEH, Ex-CERT-In Analyst', avatar: 'RS' },
    description:
      'Learn to think like a hacker to defend like a pro. Cover network security, penetration testing, web app vulnerabilities, SOC operations, and get CEH/CompTIA Security+ ready.',
    highlights: [
      'Legal hacking labs (TryHackMe, HackTheBox)',
      'CEH & Security+ exam prep',
      'CTF competition training',
      'Real incident response simulations',
    ],
    syllabus: [
      {
        week: 'Module 1 — Networking & OS Fundamentals (Weeks 1–2)',
        topics: ['OSI model & TCP/IP protocols', 'DNS, HTTP/S, FTP deep dive', 'Linux command line for security', 'Wireshark packet analysis', 'Firewalls, VPNs & proxies'],
      },
      {
        week: 'Module 2 — Ethical Hacking Methodology (Weeks 3–6)',
        topics: ['Recon: OSINT & footprinting', 'Scanning with Nmap & Nessus', 'Enumeration techniques', 'Exploitation with Metasploit', 'Post-exploitation & pivoting'],
      },
      {
        week: 'Module 3 — Web Application Security (Weeks 7–10)',
        topics: ['OWASP Top 10 vulnerabilities', 'SQL injection & XSS attacks', 'CSRF, SSRF & XXE exploits', 'Burp Suite for web pentesting', 'API security testing'],
      },
      {
        week: 'Module 4 — SOC & Defensive Security (Weeks 11–13)',
        topics: ['SIEM with Splunk & ELK Stack', 'Threat intelligence & IOCs', 'Incident response playbooks', 'Digital forensics basics', 'Malware analysis fundamentals'],
      },
      {
        week: 'Module 5 — Certifications & Career (Weeks 14–16)',
        topics: ['CEH exam mock tests', 'CompTIA Security+ prep', 'Bug bounty hunting guide', 'Building a security lab at home', 'Resume & interview prep'],
      },
    ],
    prerequisites: ['Basic networking concepts', 'Comfortable with command line'],
    tools: ['Kali Linux', 'Metasploit', 'Burp Suite', 'Wireshark', 'Nmap', 'Splunk', 'Nessus'],
  },
  {
    icon: '📱',
    title: 'React Native',
    tag: 'Mobile Dev',
    duration: '3 months',
    level: 'Intermediate',
    color: '#06b6d4',
    enrolled: '987',
    category: 'development',
    rating: 4.7,
    reviews: 490,
    price: '₹22,999',
    originalPrice: '₹44,999',
    instructor: { name: 'Divya Menon', role: 'Mobile Lead @ Zomato', avatar: 'DM' },
    description:
      'Build cross-platform iOS & Android apps with a single React Native codebase. From expo setup to publishing on App Store & Play Store — with real apps in your portfolio.',
    highlights: [
      '3 publishable mobile apps',
      'iOS & Android deployment',
      'Expo & bare React Native',
      'App Store submission walkthrough',
    ],
    syllabus: [
      {
        week: 'Module 1 — React Native Basics (Weeks 1–3)',
        topics: ['Expo setup & project structure', 'Core components: View, Text, Image', 'StyleSheet & Flexbox for mobile', 'Navigation with React Navigation', 'Handling touch events & gestures'],
      },
      {
        week: 'Module 2 — State & Data (Weeks 4–6)',
        topics: ['useState & useEffect in mobile', 'Context API & Zustand', 'AsyncStorage & MMKV', 'REST API calls with Axios', 'Real-time data with Firebase'],
      },
      {
        week: 'Module 3 — Native Features (Weeks 7–9)',
        topics: ['Camera, gallery & permissions', 'Push notifications with Expo', 'Maps & geolocation', 'Animations with Reanimated 3', 'In-app purchases basics'],
      },
      {
        week: 'Module 4 — Build & Publish (Weeks 10–12)',
        topics: ['EAS Build for iOS & Android', 'App signing & certificates', 'App Store Connect submission', 'Google Play Console setup', 'OTA updates with EAS Update'],
      },
    ],
    prerequisites: ['JavaScript ES6+ knowledge', 'Basic React.js concepts'],
    tools: ['React Native', 'Expo', 'Firebase', 'Redux', 'TypeScript', 'EAS Build'],
  },
  {
    icon: '⚙️',
    title: 'DevOps & CI/CD',
    tag: 'Docker + K8s',
    duration: '3 months',
    level: 'Advanced',
    color: '#84cc16',
    enrolled: '1.5k',
    category: 'cloud',
    rating: 4.8,
    reviews: 740,
    price: '₹26,999',
    originalPrice: '₹52,999',
    instructor: { name: 'Karan Mehta', role: 'DevOps Lead @ Microsoft', avatar: 'KM' },
    description:
      'Automate everything — from code commit to production deployment. Master Docker, Kubernetes, Terraform, Jenkins, and GitOps to build bulletproof CI/CD pipelines.',
    highlights: [
      'Build 3 full CI/CD pipelines',
      'CKA exam preparation',
      'Real production incident labs',
      'GitOps with ArgoCD',
    ],
    syllabus: [
      {
        week: 'Module 1 — Linux & Scripting (Weeks 1–2)',
        topics: ['Linux administration essentials', 'Bash scripting & automation', 'Cron jobs & process management', 'SSH, file permissions & networking', 'Python scripting for DevOps'],
      },
      {
        week: 'Module 2 — Docker & Containers (Weeks 3–5)',
        topics: ['Docker architecture & image layers', 'Writing production Dockerfiles', 'Docker Compose multi-service apps', 'Container registries (ECR, Docker Hub)', 'Container security best practices'],
      },
      {
        week: 'Module 3 — Kubernetes (Weeks 6–9)',
        topics: ['K8s architecture: pods, nodes, clusters', 'Deployments, ReplicaSets & Services', 'ConfigMaps, Secrets & Volumes', 'Helm charts & package management', 'Horizontal pod autoscaling'],
      },
      {
        week: 'Module 4 — CI/CD Pipelines (Weeks 10–11)',
        topics: ['Jenkins pipelines as code', 'GitHub Actions workflows', 'GitLab CI/CD', 'Artifact management with Nexus', 'Blue-green & canary deployments'],
      },
      {
        week: 'Module 5 — IaC & Monitoring (Weeks 12)',
        topics: ['Terraform for infrastructure', 'Ansible configuration management', 'Prometheus & Grafana monitoring', 'ELK Stack log management', 'PagerDuty alerting & on-call'],
      },
    ],
    prerequisites: ['Linux command line basics', 'Some development experience'],
    tools: ['Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions', 'Prometheus', 'Helm'],
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    tag: 'Figma + More',
    duration: '2 months',
    level: 'All Levels',
    color: '#f472b6',
    enrolled: '2.1k',
    category: 'design',
    rating: 4.9,
    reviews: 1050,
    price: '₹18,999',
    originalPrice: '₹37,999',
    instructor: { name: 'Priya Desai', role: 'Senior UX Designer @ PhonePe', avatar: 'PD' },
    description:
      'Design beautiful, user-centred digital products from wireframes to high-fidelity prototypes. Master Figma, user research, design systems, and hand-off to developers.',
    highlights: [
      'Build a full design system',
      '5 portfolio case studies',
      'Figma advanced & auto-layout',
      'UX research methods',
    ],
    syllabus: [
      {
        week: 'Module 1 — Design Foundations (Weeks 1–2)',
        topics: ['Design thinking & HCD process', 'Typography, colour theory & grids', 'UI principles: hierarchy, contrast, spacing', 'Gestalt laws in interface design', 'Accessibility (WCAG 2.1) basics'],
      },
      {
        week: 'Module 2 — Figma Mastery (Weeks 3–4)',
        topics: ['Figma workspace & components', 'Auto layout & responsive frames', 'Variants & interactive components', 'Prototyping flows & micro-animations', 'Developer inspect & handoff'],
      },
      {
        week: 'Module 3 — UX Research (Weeks 5–6)',
        topics: ['User interviews & affinity mapping', 'Personas, empathy maps & user journeys', 'Information architecture & card sorting', 'Usability testing & heuristic evaluation', 'Synthesising research into insights'],
      },
      {
        week: 'Module 4 — Design Systems & Portfolio (Weeks 7–8)',
        topics: ['Building a scalable design system', 'Documenting components in Figma', 'Motion design with Framer', 'Presenting case studies to stakeholders', 'Portfolio site with Framer / Webflow'],
      },
    ],
    prerequisites: ['No design experience needed', 'A laptop with Figma (free tier works)'],
    tools: ['Figma', 'FigJam', 'Framer', 'Webflow', 'Maze', 'Notion', 'Lottie'],
  },
]

export const courseCategories = ['all', 'development', 'data', 'cloud', 'design']

export const stats = [
  { value: '50,000+', label: 'Students Trained' },
  { value: '94%', label: 'Placement Rate' },
  { value: '200+', label: 'Hiring Partners' },
  { value: '40+', label: 'Expert Instructors' },
]

export const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'SDE @ Google',
    course: 'Full Stack Dev',
    avatar: 'PS',
    quote:
      "CodingPoint's curriculum is world-class. The hands-on projects got me interview-ready faster than I imagined.",
    stars: 5,
  },
  {
    name: 'Rahul Mehta',
    role: 'Data Analyst @ Razorpay',
    course: 'Data Science',
    avatar: 'RM',
    quote:
      'From zero to landing a ₹12 LPA package — the placement team at CodingPoint truly delivers on their promise.',
    stars: 5,
  },
  {
    name: 'Anjali Verma',
    role: 'Cloud Engineer @ Infosys',
    course: 'Cloud Computing',
    avatar: 'AV',
    quote:
      'Real-world labs, industry mentors, and a community that never lets you feel stuck. Absolutely worth it.',
    stars: 5,
  },
]

export const companies = [
  'Google', 'Amazon', 'Microsoft', 'Razorpay', 'Flipkart',
  'Infosys', 'TCS', 'Wipro', 'Zomato', 'PhonePe',
]

export const features = [
  {
    icon: '🎯',
    title: 'Industry-Aligned Curriculum',
    desc: 'Built with CXOs from Google, Amazon & Razorpay. Updated every quarter.',
  },
  {
    icon: '🤝',
    title: '1-on-1 Mentorship',
    desc: 'Weekly sessions with engineers from top product companies — not just TAs.',
  },
  {
    icon: '🚀',
    title: 'Placement Guarantee',
    desc: 'Get placed or get 100% of your money back. 200+ hiring partners ready.',
  },
  {
    icon: '🏅',
    title: 'Industry Certifications',
    desc: 'Credentials recognized by Nasscom, AWS, Google Cloud & more.',
  },
]

export const featureCards = [
  { icon: '📹', label: 'Live Classes', sub: 'Twice weekly interactive sessions' },
  { icon: '🧑‍💻', label: 'Real Projects', sub: 'Portfolio-ready capstone work' },
  { icon: '💬', label: '24/7 Support', sub: 'Discord community + ticket system' },
  { icon: '📜', label: 'Certifications', sub: 'Industry-recognised credentials' },
  { icon: '🏢', label: 'Corporate Training', sub: 'Custom programs for teams' },
  { icon: '🌐', label: 'Internship Program', sub: 'Work on real client projects' },
]

export const placementStats = [
  { label: 'Average Package', value: '₹8.5 LPA' },
  { label: 'Highest Package', value: '₹42 LPA' },
  { label: 'Companies Hiring', value: '200+' },
  { label: 'Interview Success Rate', value: '89%' },
]

export const corporateFeatures = [
  {
    icon: '🏢',
    title: 'Enterprise Plans',
    desc: 'Volume licensing, dedicated instructors, custom LMS integration, and quarterly progress reporting.',
  },
  {
    icon: '🎯',
    title: 'Custom Curriculum',
    desc: 'We work with your L&D team to design a program aligned to your tech stack and business goals.',
  },
  {
    icon: '📊',
    title: 'Analytics & Reporting',
    desc: 'Track learner progress, skill gaps, and ROI with a real-time admin dashboard.',
  },
]

export const footerColumns = [
  {
    title: 'Courses',
    links: ['Full Stack Dev', 'Data Science', 'Cloud Computing', 'AI & ML', 'DevOps'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Blog', 'Press', 'Contact'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Placement Cell', 'Corporate', 'Refund Policy', 'Privacy'],
  },
]

export const socialLinks = ['Twitter', 'LinkedIn', 'Instagram', 'YouTube']

export const heroDashboardProgress = [
  { name: 'React & Node.js', pct: 78, color: '#00ff88' },
  { name: 'Database Design', pct: 54, color: '#7c3aed' },
  { name: 'API Development', pct: 91, color: '#0ea5e9' },
  { name: 'System Design', pct: 32, color: '#f59e0b' },
]
