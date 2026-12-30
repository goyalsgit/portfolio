// ============================================
// DEVANSH GOYAL - PORTFOLIO DATA
// Source of truth: public/resume.pdf
// ============================================

export const siteConfig = {
  name: "Devansh Goyal",
  title: "Software Engineer · Full-Stack & AI",
  description:
    "B.Tech CSE student at LNMIIT building conflict-safe backends, AI copilots and computer-vision apps. 700+ LeetCode problems, rating 1820 (top 8%).",
  email: "devanshgoyal7344@gmail.com",
  phone: "+91 63776 47344",
  location: "Ajmer, Rajasthan, India",
  university: "LNM Institute of Information Technology (LNMIIT)",
  resumeUrl: "/resume.pdf",
  // Animated connected-dots background in the hero. Set to false to remove it
  // (and its on/off switch) for everyone.
  dotsBackground: true,
  social: {
    github: "https://github.com/goyalsgit",
    linkedin: "https://www.linkedin.com/in/devansh-goyal-2b1367326/",
    leetcode: "https://leetcode.com/u/Dev_code_01/",
    codeforces: "https://codeforces.com/profile/MRDevansh_1",
  },
}

export const stats = [
  { value: "900+", label: "DSA PROBLEMS" },
  { value: "1820", label: "LEETCODE RATING" },
  { value: "3", label: "SHIPPED PROJECTS" },
]

export const codingProfiles = [
  {
    platform: "LeetCode",
    handle: "Dev_code_01",
    stats: "1820 · Top 8%",
    detail: "700+ problems · 122-day streak",
    url: "https://leetcode.com/u/Dev_code_01/",
    color: "#FFA116",
  },
  {
    platform: "Codeforces",
    handle: "MRDevansh_1",
    stats: "Pupil · 1256",
    detail: "200+ problems · max rating 1256",
    url: "https://codeforces.com/profile/MRDevansh_1",
    color: "#1F8ACB",
  },
]

export const manifesto = [
  {
    number: "01",
    title: "Correct Under Pressure",
    description:
      "I care about what happens when 100 people click at once. In BookFlow, PostgreSQL locks and constraints make double-booking impossible, and I load-tested it to prove that.",
  },
  {
    number: "02",
    title: "Measure, Then Claim",
    description:
      "Every number on this site comes from a test I ran: Recall@6 from 84.2% to 95.8%, character error rate from 0.765 to 0.195, 2,200+ req/s at 12 ms p95.",
  },
  {
    number: "03",
    title: "Strong Foundations",
    description:
      "900+ problems across LeetCode and Codeforces. Data structures, algorithms and core CS are what let me reason about systems instead of guessing.",
  },
  {
    number: "04",
    title: "Open to Opportunities",
    description:
      "Looking for software engineering internships where I can ship real features, learn from experienced engineers and own problems end to end.",
  },
]

export type ProjectCategory = 'all' | 'fullstack' | 'ai' | 'cv'

export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface ProjectPreview {
  /** embed: live iframe allowed. screenshots: site blocks iframes. animation: no live demo. */
  kind: 'embed' | 'screenshots' | 'animation'
  embedUrl?: string
  screenshots?: ProjectScreenshot[]
  note?: string
}

export interface ProjectMetric {
  label: string
  value: string
  before?: string
}

export interface Project {
  id: string
  title: string
  subtitle: string
  excerpt: string
  category: Exclude<ProjectCategory, 'all'>
  tags: string[]
  period: string
  year: string
  type: string
  status: 'Live' | 'In progress' | 'Completed'
  accentColor: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  preview: ProjectPreview
  highlights: { label: string; text: string }[]
  problem: string
  solution: string
  features: string[]
  techDetails: {
    name: string
    icon: string
    description: string
  }[]
  timelineTitle?: string
  timelineSubtitle?: string
  timeline?: {
    phase: string
    description: string
  }[]
  metrics: ProjectMetric[]
}

export const projects: Project[] = [
  {
    id: "bookflow",
    title: "BookFlow",
    subtitle: "Multi-Tenant Booking Website for Multiple Resources",
    excerpt:
      "A multi-tenant booking platform where two customers can never confirm the same slot. A Gemini assistant reads plain-English requests and extracts the booking details.",
    category: "fullstack",
    tags: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "JWT", "Zod", "Docker", "Gemini API"],
    period: "Aug 2026 – Sep 2026",
    year: "2026",
    type: "FULL-STACK PLATFORM",
    status: "Live",
    accentColor: "#2F7D5B",
    featured: true,
    liveUrl: "https://bookflow-j137.onrender.com/",
    githubUrl: "https://github.com/goyalsgit/BookFlow-Platform--AI-assisted-conflct-free-booking-platform",
    preview: {
      kind: "screenshots",
      note: "The live site blocks embedding in other pages, so these are real screenshots. Open the live demo to try it.",
      screenshots: [
        { src: "/projects/bookflow/home.png", alt: "BookFlow customer overview", caption: "Customer overview with live availability", width: 2880, height: 1800 },
        { src: "/projects/bookflow/space.png", alt: "BookFlow resource catalog", caption: "Resource catalog for a salon workspace", width: 2940, height: 1550 },
        { src: "/projects/bookflow/operations.png", alt: "BookFlow operations dashboard", caption: "Owner operations dashboard", width: 2930, height: 1512 },
      ],
    },
    highlights: [
      { label: "Scheduling Features", text: "Multi-tenant platform showing available slots, with five-minute temporary holds for confirmation, cancellations, rescheduling and waitlists." },
      { label: "AI Booking Assistant", text: "Gemini API understands natural-language booking requests and extracts the dates, times and other details the system needs." },
      { label: "Authentication & Validation", text: "REST APIs secured with JWT authentication; Zod validates every booking request before it is processed." },
      { label: "Booking Conflicts", text: "PostgreSQL transactions, advisory locks and GiST exclusion constraints stop overlapping reservations, so two customers cannot confirm the same slot." },
      { label: "Load Testing", text: "100 concurrent attempts at one slot on the live deployment: exactly 1 succeeded, 99 got HTTP 409, zero double-bookings. Availability endpoint hit 2,200+ req/s at 12 ms p95." },
    ],
    problem:
      "Booking systems break under concurrency. When two people confirm the same slot at the same moment, check-then-insert logic lets both through and the business is double-booked. Salons, clinics and sports turfs also want customers to book without back-and-forth messages.",
    solution:
      "Customers browse resources, see live availability, place a five-minute hold, then confirm, reschedule, cancel or join a waitlist. Safety lives inside PostgreSQL: an advisory lock serialises attempts per resource, availability is recomputed inside the transaction, and a GiST exclusion constraint rejects any overlapping time range as the final guard. The Gemini assistant turns messages like “a court tomorrow at 6 PM for an hour” into structured preferences that Zod validates and the server checks against the real catalog.",
    features: [
      "Five-minute holds with confirm, cancel and version-checked rescheduling",
      "Waitlist that promotes requests when capacity is released",
      "Multi-tenant workspaces with isolated data per business",
      "Timezone-aware availability with breaks, buffers and time off",
      "Gemini assistant that extracts date, time and duration from plain English",
      "Owner operations dashboard with utilisation data and CSV export",
    ],
    techDetails: [
      { name: "React + TypeScript", icon: "⚛️", description: "Vite client with React Router for customer and owner flows" },
      { name: "Node.js + Express", icon: "🟢", description: "Typed REST API with raw parameterised SQL through pg" },
      { name: "PostgreSQL", icon: "🐘", description: "Transactions, advisory locks and GiST exclusion constraints" },
      { name: "JWT + Zod", icon: "🔐", description: "Token auth, bcrypt passwords and schema validation at the boundary" },
      { name: "Gemini API", icon: "✨", description: "Natural-language request parsing that cannot bypass booking rules" },
      { name: "Docker", icon: "🐳", description: "Compose setup for the database and local development" },
    ],
    timelineTitle: "How a Booking Stays Safe",
    timelineSubtitle: "What happens between “confirm” and a confirmed slot",
    timeline: [
      { phase: "Request", description: "Customer picks a slot, or asks the Gemini assistant in plain English. Zod validates the request." },
      { phase: "Hold", description: "A five-minute hold reserves the slot while the customer decides." },
      { phase: "Lock", description: "A PostgreSQL advisory lock serialises every attempt for that one resource." },
      { phase: "Recheck", description: "Availability is recomputed inside the same transaction, including buffers." },
      { phase: "Constraint", description: "A GiST exclusion constraint rejects any overlapping time range as the last line of defence." },
      { phase: "Result", description: "One request is confirmed. Every competing request gets HTTP 409 and can join the waitlist." },
    ],
    metrics: [
      { label: "Double-bookings in a 100-way race", value: "0" },
      { label: "Requests rejected with HTTP 409", value: "99/100" },
      { label: "Availability throughput", value: "2,200+ req/s" },
      { label: "p95 latency", value: "12 ms" },
    ],
  },
  {
    id: "drishtiq",
    title: "DrishtiQ",
    subtitle: "AI-Powered Product Issue Detection & Decision Copilot",
    excerpt:
      "A review-intelligence copilot that finds recurring product problems, tracks complaint spikes and answers business questions with cited customer reviews as evidence.",
    category: "ai",
    tags: ["Python", "SQL", "SQLite", "LangChain", "LangGraph", "Gemini API", "ChromaDB", "MiniLM", "Pydantic", "Streamlit"],
    period: "Oct 2026 – Present",
    year: "2026",
    type: "AI COPILOT",
    status: "In progress",
    accentColor: "#1D4E89",
    featured: true,
    liveUrl: "https://drishtiq.streamlit.app/",
    githubUrl: "https://github.com/goyalsgit/DrishtiQ-AI-Powered-Product-Issue-Detection-Decision-Copilot-",
    preview: {
      kind: "embed",
      // The inner app route renders fully in an iframe; the ?embed=true wrapper collapses.
      embedUrl: "https://drishtiq.streamlit.app/~/+/?embed=true",
      note: "This is the real app running on Streamlit Cloud. If it has been idle it can take about 30 seconds to wake up.",
      screenshots: [
        { src: "/projects/drishtiq/overview.png", alt: "DrishtiQ overview dashboard", caption: "Overview: review counts, ratings and low-rating trends", width: 2880, height: 1800 },
        { src: "/projects/drishtiq/ask.png", alt: "DrishtiQ ask reviews tab", caption: "Ask a question, scoped to a product and month", width: 2880, height: 1800 },
        { src: "/projects/drishtiq/architecture.png", alt: "DrishtiQ project and quality tab", caption: "Architecture: SQL, MiniLM + Chroma, LangGraph, Gemini, Pydantic", width: 2880, height: 1800 },
      ],
    },
    highlights: [
      { label: "Review Analysis", text: "Consumer intelligence system that analyses customer reviews to find recurring problems, categorise product issues and track unusual increases in complaints over time." },
      { label: "AI Investigation & Retrieval", text: "LangChain, LangGraph, SQL analytics, Gemini API and ChromaDB investigate issues, answer business queries and surface supporting reviews as evidence. Semantic retrieval improved Recall@6 from 84.2% to 95.8%." },
      { label: "Performance Testing", text: "Backend benchmarked against 50,000 synthetic reviews with 20 concurrent workers: 960 requests completed without errors, plus unit and integration tests." },
      { label: "Ongoing Work", text: "Automated issue alerts and structured investigation reports so managers can review suggested actions and approve follow-up decisions." },
    ],
    problem:
      "Product teams sit on thousands of reviews but can't easily tell which problems keep recurring, which are getting worse, and what evidence supports a decision. Keyword search misses paraphrased complaints, and a plain LLM summary can invent claims no customer made.",
    solution:
      "Reviews live in SQLite and exact statistics come from parameterised SQL. Review passages are embedded with MiniLM into a ChromaDB index scoped by product and month. A bounded LangGraph agent lets Gemini call two tools, SQL metrics and semantic search, then draft an explanation. The final report follows a Pydantic schema, and every cited review ID and quote is checked against the database before it is shown.",
    features: [
      "Issue categorisation and complaint-spike tracking over time",
      "Plain-English questions answered with cited customer reviews",
      "Exact SQL statistics: ratings, low-rating share, month comparisons",
      "Semantic search with MiniLM + ChromaDB, scoped by product and month",
      "Pydantic-validated reports; mismatched quotes are withheld",
      "Streamlit dashboard with trends, reviews and quality reports",
    ],
    techDetails: [
      { name: "LangGraph + LangChain", icon: "🕸️", description: "Bounded agent loop with scoped tools for metrics and search" },
      { name: "Gemini API", icon: "✨", description: "Tool calling and structured JSON output for reports" },
      { name: "ChromaDB + MiniLM", icon: "🧭", description: "Local embeddings and a persistent vector index for retrieval" },
      { name: "SQL + SQLite", icon: "🗄️", description: "Exact, parameterised statistics; counts never come from the LLM" },
      { name: "Pydantic", icon: "🧱", description: "Typed schemas and citation checks on every generated report" },
      { name: "Streamlit", icon: "🎈", description: "Interactive dashboard deployed on Streamlit Cloud" },
    ],
    timelineTitle: "How an Investigation Runs",
    timelineSubtitle: "From a raw review export to an evidence-backed answer",
    timeline: [
      { phase: "Import", description: "Reviews are validated, de-duplicated and stored as an immutable SQLite snapshot." },
      { phase: "Index", description: "Passages are embedded with MiniLM into a ChromaDB collection per dataset." },
      { phase: "Ask", description: "A manager asks a question for a product and month, e.g. “why did complaints spike?”" },
      { phase: "Investigate", description: "The LangGraph agent calls SQL metrics and semantic search tools in a bounded loop." },
      { phase: "Verify", description: "Gemini drafts a Pydantic-typed report; review IDs and quotes are checked against the database." },
      { phase: "Decide", description: "Ongoing: alerts and structured reports so managers can approve follow-up actions." },
    ],
    metrics: [
      { label: "Recall@6 with semantic retrieval", value: "95.8%", before: "84.2%" },
      { label: "Synthetic reviews benchmarked", value: "50,000" },
      { label: "Requests completed, zero errors", value: "960" },
      { label: "Concurrent workers", value: "20" },
    ],
  },
  {
    id: "virtual-paint",
    title: "Virtual Paint",
    subtitle: "Air Drawing & Handwritten Text Recognizer",
    excerpt:
      "Draw in the air in front of a regular webcam and turn the strokes into text with a fine-tuned TrOCR model. Includes a gesture-controlled PDF viewer.",
    category: "cv",
    tags: ["Python", "JavaScript", "FastAPI", "WebSockets", "MediaPipe", "TrOCR", "Docker"],
    period: "Aug 2025 – May 2026",
    year: "2026",
    type: "COMPUTER VISION + ML",
    status: "Completed",
    accentColor: "#8B2FD4",
    featured: true,
    githubUrl: "https://github.com/goyalsgit/Virtual_paint_and_handwritten-text-recognizer",
    preview: {
      kind: "animation",
      note: "Animated illustration of the drawing and recognition flow. The app runs locally with a webcam; see the GitHub repo to run it.",
    },
    highlights: [
      { label: "Gesture-Based Drawing", text: "Browser drawing app that tracks 21 hand landmarks with MediaPipe so users draw and erase in the air through a regular webcam. A One Euro Filter removes hand jitter for smoother strokes." },
      { label: "Handwriting Recognition", text: "Drawing app connected to a FastAPI backend over WebSockets; a fine-tuned TrOCR model turns air-written strokes into text." },
      { label: "Training Pipeline", text: "End-to-end pipeline covering dataset preparation, labelling, train/validation/test splitting and fine-tuning; the app is containerised with Docker." },
      { label: "Model Results", text: "Fine-tuning on collected air-drawn samples cut character error rate from 0.7650 to 0.1950, word error rate from 1.2963 to 0.3519, and raised exact-match accuracy from 45.45% to 69.36%." },
      { label: "Virtual PDF Viewer", text: "Gesture-controlled PDF viewer for scrolling through pages and annotating documents with hand gestures." },
    ],
    problem:
      "Writing in the air with a webcam sounds simple, but raw hand landmarks jitter, strokes come out shaky, and off-the-shelf handwriting OCR is trained on pen-on-paper text, so it misreads air-drawn letters badly.",
    solution:
      "The browser tracks 21 hand landmarks with MediaPipe and maps gestures to draw and erase. A One Euro Filter smooths the fingertip path. The cleaned canvas goes over WebSockets to a FastAPI backend running TrOCR, which I fine-tuned on air-drawn samples collected through the app itself.",
    features: [
      "Draw and erase in mid-air with hand gestures",
      "21-landmark hand tracking in the browser with MediaPipe",
      "One Euro Filter for smooth, jitter-free strokes",
      "Real-time OCR over WebSockets with fine-tuned TrOCR",
      "Save labelled samples from the app to grow the dataset",
      "Gesture-controlled PDF viewer with annotation",
    ],
    techDetails: [
      { name: "MediaPipe", icon: "🖐️", description: "21-point hand landmark tracking from a normal webcam" },
      { name: "TrOCR", icon: "🔤", description: "Transformer OCR fine-tuned on my own air-drawn dataset" },
      { name: "FastAPI", icon: "🚀", description: "Python backend serving the app and running inference" },
      { name: "WebSockets", icon: "🔌", description: "Low-latency link between the canvas and the OCR model" },
      { name: "JavaScript", icon: "🎨", description: "Canvas drawing, gesture mapping and One Euro smoothing" },
      { name: "Docker", icon: "🐳", description: "Containerised app for one-command setup" },
    ],
    timelineTitle: "Training Pipeline",
    timelineSubtitle: "How the model learned to read air-drawn handwriting",
    timeline: [
      { phase: "Collect", description: "Saved air-drawn handwriting samples straight from the app with their labels." },
      { phase: "Label", description: "Built a master dataset of cropped images and a labels.csv file." },
      { phase: "Split", description: "Generated train, validation and test manifests." },
      { phase: "Fine-tune", description: "Fine-tuned TrOCR on the air-drawn samples." },
      { phase: "Evaluate", description: "Measured CER, WER and exact-match accuracy before and after fine-tuning." },
      { phase: "Ship", description: "Wired the best checkpoint into the backend and containerised with Docker." },
    ],
    metrics: [
      { label: "Character error rate", value: "0.195", before: "0.765" },
      { label: "Word error rate", value: "0.352", before: "1.296" },
      { label: "Exact-match accuracy", value: "69.36%", before: "45.45%" },
      { label: "Hand landmarks tracked", value: "21" },
    ],
  },
]

// ============================================
// SKILLS - grouped exactly as on the resume
// ============================================

// Levels are self-assessed (0-100). Edit them freely.
// 80+ = Comfortable · 70-79 = Good · 60-69 = Familiar · <60 = Learning
export interface Skill {
  name: string
  level: number
  note?: string
}

export const skills: { title: string; icon: 'code' | 'server' | 'brain' | 'database'; items: Skill[] }[] = [
  {
    title: "Languages",
    icon: "code",
    items: [
      { name: "C++", level: 85, note: "Primary language for DSA" },
      { name: "Python", level: 80, note: "DrishtiQ, Virtual Paint" },
      { name: "JavaScript", level: 75, note: "Canvas & gesture logic" },
      { name: "TypeScript", level: 70, note: "BookFlow client & server" },
      { name: "SQL", level: 65, note: "Transactions, analytics" },
    ],
  },
  {
    title: "Backend & Web",
    icon: "server",
    items: [
      { name: "Node.js", level: 70, note: "BookFlow API" },
      { name: "Express.js", level: 70, note: "REST routes" },
      { name: "React", level: 78, note: "BookFlow frontend" },
      { name: "FastAPI", level: 72, note: "OCR backend" },
      { name: "REST APIs", level: 78, note: "JWT + Zod" },
      { name: "WebSockets", level: 68, note: "Real-time OCR" },
    ],
  },
  {
    title: "AI / ML",
    icon: "brain",
    items: [
      { name: "Gemini API", level: 75, note: "BookFlow & DrishtiQ" },
      { name: "LangChain", level: 70, note: "Agent tools" },
      { name: "LangGraph", level: 65, note: "Bounded agent loop" },
      { name: "RAG", level: 70, note: "Recall@6 → 95.8%" },
      { name: "ChromaDB", level: 68, note: "Vector index" },
      { name: "MiniLM", level: 62, note: "Local embeddings" },
      { name: "MediaPipe", level: 65, note: "21-point hand tracking" },
      { name: "TrOCR", level: 62, note: "Fine-tuned OCR" },
    ],
  },
  {
    title: "Databases & Tools",
    icon: "database",
    items: [
      { name: "PostgreSQL", level: 75, note: "Advisory locks, GiST" },
      { name: "SQLite", level: 72, note: "DrishtiQ store" },
      { name: "MySQL", level: 65 },
      { name: "MongoDB", level: 68, note: "NoSQL basics" },
      { name: "Docker", level: 60, note: "BookFlow, Virtual Paint" },
      { name: "Git / GitHub", level: 82, note: "Daily use" },
      { name: "Linux", level: 70, note: "Comfortable with CLI" },
    ],
  },
]

export const csFundamentals = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "DBMS",
  "Computer Networks",
  "Operating Systems",
]

export const achievements = [
  {
    icon: "🏆",
    title: "700+ LeetCode",
    description: "Rating 1820 · top 8% globally",
  },
  {
    icon: "🔥",
    title: "122-Day Streak",
    description: "Daily problem solving on LeetCode",
  },
  {
    icon: "📊",
    title: "Codeforces Pupil",
    description: "200+ problems · max rating 1256",
  },
  {
    icon: "👨‍🏫",
    title: "Teaching Assistant",
    description: "Scripting Languages Lab, LNMIIT",
  },
  {
    icon: "🤖",
    title: "Operations Head",
    description: "Robotics Club, LNMIIT",
  },
]

export const positions = [
  {
    icon: "👨‍🏫",
    title: "Teaching Assistant",
    org: "Introduction to Scripting Languages Lab, LNMIIT",
    description:
      "Assisted in lab sessions, mentored students on scripting concepts, evaluated assignments and resolved doubts.",
  },
  {
    icon: "🤖",
    title: "Operations Head",
    org: "Robotics Club, LNMIIT",
    description:
      "Managed technical events and coordinated cross-team operations during the institute's annual technical fest.",
  },
]

export const education = [
  {
    institution: "LNM Institute of Information Technology (LNMIIT)",
    degree: "B.Tech in Computer Science and Engineering",
    location: "Jaipur, India",
    period: "July 2023 – 2027",
    grade: "CGPA: 7.76/10",
  },
  {
    institution: "Harilela Khubani Harjani Public School",
    degree: "Class XII & Class X (RBSE)",
    location: "Ajmer, India",
    period: "2020 – 2022",
    grade: "92% (XII) | 90% (X)",
  },
]

export const navLinks = [
  { href: "#good-vibes", label: "GOOD VIBES" },
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#skills", label: "SKILLS" },
  { href: "#achievements", label: "ACHIEVEMENTS" },
  { href: "#contact", label: "CONTACT" },
]
