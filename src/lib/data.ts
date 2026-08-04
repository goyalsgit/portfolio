// ============================================
// DEVANSH GOYAL - PORTFOLIO DATA
// ============================================

export const siteConfig = {
  name: "Devansh Goyal",
  title: "CS Student & Aspiring Developer",
  description: "B.Tech CSE student at LNMIIT passionate about building web applications and learning new technologies.",
  email: "devanshgoyal7344@gmail.com",
  phone: "+91-6377647344",
  location: "Ajmer, Rajasthan, India",
  university: "LNM Institute of Information Technology (LNMIIT)",
  resumeUrl: "/resume.pdf", // Put your resume in the public folder
  social: {
    github: "https://github.com/devanshgoyal",
    linkedin: "https://linkedin.com/in/devanshgoyal",
    leetcode: "https://leetcode.com/devanshgoyal",
    codeforces: "https://codeforces.com/profile/devanshgoyal",
  },
}

export const stats = {
  problems: "500+",
  projects: "4+",
  experience: "Learning",
}

export const codingProfiles = [
  {
    platform: "LeetCode",
    handle: "devanshgoyal",
    stats: "500+ Problems",
    url: "https://leetcode.com/devanshgoyal",
    color: "#FFA116",
  },
  {
    platform: "Codeforces",
    handle: "devanshgoyal",
    stats: "Pupil",
    url: "https://codeforces.com/profile/devanshgoyal",
    color: "#1F8ACB",
  },
]

export const manifesto = [
  {
    number: "01",
    title: "Learning by Building",
    description: "I believe the best way to learn is by building real projects. Every project teaches me something new, even when things don't work the first time.",
  },
  {
    number: "02",
    title: "Strong Foundations",
    description: "DSA and core CS fundamentals are my priority. 500+ problems solved and counting - because good software starts with good problem-solving skills.",
  },
  {
    number: "03",
    title: "Curious & Persistent",
    description: "I love exploring new technologies - from web development to machine learning. I may not know everything, but I'm always eager to learn.",
  },
  {
    number: "04",
    title: "Open to Opportunities",
    description: "Looking for internships where I can contribute, learn from experienced developers, and grow as a software engineer.",
  },
]

export type ProjectCategory = 'all' | 'web' | 'ml' | 'fullstack' | 'nlp'

export interface Project {
  id: string
  title: string
  excerpt: string
  description: string
  category: ProjectCategory
  tags: string[]
  date: string
  year: string
  type: string
  accentColor: string
  image?: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  role?: string
  problem: string
  solution: string
  features: string[]
  techDetails: {
    name: string
    icon: string
    description: string
  }[]
  learnings?: string[] // What I learned from this project
  timeline?: {
    phase: string
    description: string
  }[]
  metrics?: {
    label: string
    value: string
  }[]
}

export const projects: Project[] = [
  {
    id: "dsa-tracker",
    title: "DSA Tracker",
    excerpt: "A spaced-repetition platform for DSA interview prep that syncs with LeetCode and schedules revision reminders.",
    description: `Built to solve my own problem of forgetting DSA solutions after a few weeks.`,
    category: "fullstack",
    tags: ["Next.js", "React", "MongoDB", "Google Calendar API", "LeetCode API"],
    date: "2024",
    year: "2024",
    type: "PERSONAL PROJECT",
    accentColor: "#D4652F",
    featured: true,
    liveUrl: "#",
    githubUrl: "https://github.com/devanshgoyal/dsa-tracker",
    
    problem: "I was solving lots of DSA problems but forgetting them within weeks. I'd re-solve the same problem 3 times without remembering I'd done it before. Existing trackers were just spreadsheets - no smart revision scheduling.",
    
    solution: "Built a tracker that uses spaced repetition (review at 3, 7, 21 days) to help retention. It syncs with my LeetCode profile automatically, so I don't have to manually log every problem. Google Calendar integration reminds me what to revise each day.",
    
    features: [
      "Automatic sync with LeetCode solved problems",
      "Spaced repetition scheduling (3/7/21 day intervals)",
      "Google Calendar integration for revision reminders",
      "Progress dashboard showing topics covered",
      "Google OAuth for user authentication",
      "Dark/Light mode toggle",
      "Mobile-responsive design"
    ],
    
    techDetails: [
      { name: "Next.js", icon: "⚛️", description: "React framework - learned App Router and API routes" },
      { name: "MongoDB", icon: "🍃", description: "First time using NoSQL - learned schema design" },
      { name: "OAuth 2.0", icon: "🔐", description: "Implemented Google sign-in from scratch" },
      { name: "REST APIs", icon: "📊", description: "Integrated external APIs (LeetCode, Google Calendar)" },
      { name: "Tailwind CSS", icon: "🎨", description: "Rapid UI development with utility classes" },
    ],
    
    learnings: [
      "How OAuth 2.0 flow works (was confusing at first!)",
      "MongoDB schema design for user-specific data",
      "Working with external APIs and handling rate limits",
      "Deploying a full-stack app with environment variables"
    ],
    
    timeline: [
      { phase: "Idea", description: "Frustrated with forgetting problems - decided to build a solution" },
      { phase: "Research", description: "Studied spaced repetition algorithms and existing tools" },
      { phase: "Backend", description: "Set up MongoDB, API routes, OAuth (lots of debugging!)" },
      { phase: "Frontend", description: "Built the dashboard and tracking UI" },
      { phase: "Integration", description: "Connected LeetCode API and Google Calendar" },
      { phase: "Polish", description: "Added dark mode, fixed bugs, deployed" },
    ],
  },
  {
    id: "gesture-canvas",
    title: "Air Gesture Drawing Canvas",
    excerpt: "A gesture-controlled drawing app using webcam and MediaPipe for hand tracking. Built as Bachelor's Thesis Project.",
    description: `Team project for our BTP - exploring computer vision for accessibility.`,
    category: "ml",
    tags: ["React", "FastAPI", "Python", "MediaPipe", "WebSockets"],
    date: "2024",
    year: "2024",
    type: "COLLEGE PROJECT (BTP)",
    accentColor: "#8B2FD4",
    featured: true,
    githubUrl: "https://github.com/devanshgoyal/gesture-canvas",
    role: "Team Lead",
    
    problem: "For our Bachelor's Thesis, we wanted to explore how computer vision could help accessibility. Traditional input devices can be difficult for people with motor impairments. We asked: can we control a computer with just hand gestures?",
    
    solution: "We used Google's MediaPipe to detect hand landmarks from a webcam feed. Different gestures (pinch, swipe, point) map to actions like drawing, scrolling, and erasing. The app runs in browser with a Python backend processing the video frames.",
    
    features: [
      "Real-time hand tracking using webcam",
      "6 gesture commands: draw, erase, scroll, zoom, etc.",
      "Drawing canvas for sketching in mid-air",
      "PDF viewer with gesture-based navigation",
      "Low latency with WebSocket communication"
    ],
    
    techDetails: [
      { name: "MediaPipe", icon: "🖐️", description: "Google's ML library for hand landmark detection" },
      { name: "React", icon: "⚛️", description: "Frontend for canvas and PDF rendering" },
      { name: "FastAPI", icon: "🚀", description: "Python backend for video processing" },
      { name: "WebSockets", icon: "🔌", description: "Real-time communication between frontend and backend" },
      { name: "OpenCV", icon: "📷", description: "Video frame processing" },
    ],
    
    learnings: [
      "How computer vision ML models work (landmark detection)",
      "WebSocket protocol for real-time data streaming",
      "Coordinating a team project with multiple components",
      "Writing a thesis and presenting technical work"
    ],
    
    timeline: [
      { phase: "Literature Review", description: "Read papers on gesture recognition and accessibility" },
      { phase: "Prototype", description: "Got basic hand tracking working with MediaPipe" },
      { phase: "Gesture Design", description: "Defined which gestures map to which actions" },
      { phase: "Integration", description: "Connected frontend canvas with backend processing" },
      { phase: "Testing", description: "User testing and accuracy improvements" },
      { phase: "Thesis", description: "Documented everything and presented to faculty" },
    ],
    
    metrics: [
      { label: "Team Size", value: "4" },
      { label: "Gestures", value: "6" },
      { label: "Months", value: "5" },
    ]
  },
  {
    id: "insurance-predictor",
    title: "Insurance Price Predictor",
    excerpt: "A machine learning project that predicts health insurance costs based on user inputs. My first ML deployment.",
    description: `Learning project to understand the ML pipeline from data to deployment.`,
    category: "ml",
    tags: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
    date: "2023",
    year: "2023",
    type: "LEARNING PROJECT",
    accentColor: "#2FD4A8",
    featured: true,
    liveUrl: "#",
    githubUrl: "https://github.com/devanshgoyal/insurance-predictor",
    
    problem: "I wanted to learn machine learning beyond just theory. Watching tutorials wasn't enough - I needed to build something end-to-end. Insurance prediction seemed like a good beginner project with a clear dataset available.",
    
    solution: "Used a public Kaggle dataset to train regression models. Compared different algorithms (Linear Regression, Random Forest) and deployed the best one using Streamlit. Users can input their details and see predicted insurance cost.",
    
    features: [
      "Trained multiple ML models and compared accuracy",
      "Interactive web interface with Streamlit",
      "Real-time predictions based on user input",
      "Visualizations showing feature importance"
    ],
    
    techDetails: [
      { name: "Python", icon: "🐍", description: "Main programming language for ML" },
      { name: "Scikit-learn", icon: "🤖", description: "ML library for training models" },
      { name: "Pandas", icon: "🐼", description: "Data manipulation and analysis" },
      { name: "Streamlit", icon: "🎈", description: "Quick web app for ML demos" },
      { name: "Matplotlib", icon: "📊", description: "Data visualization" },
    ],
    
    learnings: [
      "Complete ML pipeline: data → preprocessing → training → evaluation → deployment",
      "How to handle categorical variables (encoding)",
      "Model evaluation metrics (R², MSE, etc.)",
      "Deploying ML models as web apps"
    ],
    
    metrics: [
      { label: "R² Score", value: "0.87" },
      { label: "Dataset", value: "1,338 rows" },
      { label: "Features", value: "6" },
    ]
  },
  {
    id: "code-autocomplete",
    title: "Code Autocomplete (NLP)",
    excerpt: "An experimental transformer model for Python code completion. Deep dive into how LLMs work internally.",
    description: `Research project to understand transformer architecture by building one.`,
    category: "nlp",
    tags: ["Python", "PyTorch", "Transformers", "NLP"],
    date: "2023",
    year: "2023",
    type: "EXPERIMENTAL",
    accentColor: "#2F6B8B",
    featured: false,
    githubUrl: "https://github.com/devanshgoyal/code-autocomplete",
    
    problem: "I was fascinated by how GitHub Copilot and ChatGPT work. Reading papers about transformers was confusing. I decided the best way to understand was to build a simple version myself, even if it's not production-quality.",
    
    solution: "Built a small transformer model from scratch using PyTorch. Trained it on Python code to predict the next token. Added a 'copy mechanism' to handle variable names. It's not as good as Copilot, but I understand transformers much better now!",
    
    features: [
      "Custom transformer architecture (simplified GPT)",
      "Tokenizer that understands Python syntax",
      "Attention visualization to see what model focuses on",
      "Copy mechanism for variable names"
    ],
    
    techDetails: [
      { name: "PyTorch", icon: "🔥", description: "Built transformer from scratch" },
      { name: "Attention", icon: "👁️", description: "Implemented multi-head self-attention" },
      { name: "Tokenization", icon: "✂️", description: "Custom tokenizer for Python code" },
    ],
    
    learnings: [
      "How self-attention actually works (matrix multiplications!)",
      "Positional encodings and why they matter",
      "The training loop for language models",
      "Why debugging neural networks is hard",
      "Transformers are computationally expensive!"
    ],
    
    metrics: [
      { label: "Parameters", value: "~12M" },
      { label: "Attention Heads", value: "8" },
      { label: "Status", value: "Experimental" },
    ]
  },
]

// ============================================
// SKILLS - Honest self-assessment
// ============================================
// Levels are relative and honest:
// 90+ = Very comfortable, use regularly
// 80-89 = Good understanding, can build projects
// 70-79 = Familiar, still learning
// 60-69 = Basic knowledge, need to look up things
// <60 = Just started learning

export const skills = {
  languages: {
    title: "Languages",
    items: [
      { name: "C++", level: 85, note: "Primary language for DSA" },
      { name: "Python", level: 80, note: "ML projects & scripting" },
      { name: "JavaScript", level: 75, note: "Web development" },
      { name: "Java", level: 70, note: "OOP concepts, some projects" },
      { name: "SQL", level: 65, note: "Basic queries, learning" },
    ],
  },
  webDev: {
    title: "Web Development",
    items: [
      { name: "React.js", level: 78, note: "Built several projects" },
      { name: "Next.js", level: 72, note: "Learning App Router" },
      { name: "Node.js / Express", level: 70, note: "REST APIs" },
      { name: "MongoDB", level: 68, note: "NoSQL basics" },
      { name: "HTML / CSS / Tailwind", level: 80, note: "Comfortable" },
    ],
  },
  mlData: {
    title: "ML & Data (Learning)",
    items: [
      { name: "Pandas / NumPy", level: 75, note: "Data manipulation" },
      { name: "Scikit-learn", level: 70, note: "Basic ML models" },
      { name: "PyTorch", level: 55, note: "Still learning" },
      { name: "MediaPipe", level: 65, note: "Used in BTP project" },
    ],
  },
  tools: {
    title: "Tools",
    items: [
      { name: "Git / GitHub", level: 82, note: "Daily use" },
      { name: "Linux / Bash", level: 70, note: "Comfortable with CLI" },
      { name: "VS Code", level: 85, note: "Primary editor" },
      { name: "Docker", level: 50, note: "Basics, still learning" },
    ],
  },
}

export const achievements = [
  {
    icon: "🏆",
    title: "500+ DSA Problems",
    description: "LeetCode - consistent daily practice",
  },
  {
    icon: "📊",
    title: "Codeforces Pupil",
    description: "Competitive programming",
  },
  {
    icon: "👨‍🏫",
    title: "Teaching Assistant",
    description: "ISL Lab course at LNMIIT",
  },
  {
    icon: "🥇",
    title: "Science Exhibition",
    description: "1st at district level",
  },
  {
    icon: "🤖",
    title: "Tech Clubs",
    description: "Robotics & Phoenix Tech Club",
  },
]

export const education = [
  {
    institution: "LNM Institute of Information Technology (LNMIIT)",
    degree: "B.Tech in Computer Science and Engineering",
    location: "Ajmer, Rajasthan",
    period: "2023 – 2027 (Expected)",
    grade: "CGPA: 7.76/10",
  },
  {
    institution: "Harilela Khubani Harjani Public School",
    degree: "Senior Secondary (RBSE)",
    location: "Ajmer, Rajasthan",
    period: "2020 – 2022",
    grade: "92.0% (12th) | 89.5% (10th)",
  },
]

export const navLinks = [
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#skills", label: "SKILLS" },
  { href: "#achievements", label: "ACHIEVEMENTS" },
  { href: "#contact", label: "CONTACT" },
]

// What I'm currently learning (shows growth mindset)
export const currentlyLearning = [
  "System Design fundamentals",
  "Docker & containerization",
  "Advanced React patterns",
  "More PyTorch & deep learning",
]
