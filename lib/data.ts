/**
 * Single source of truth for all portfolio content.
 * Every section component reads from here — edit copy, projects,
 * and metrics in this file only, never inside components.
 *
 * NOTE: numbers marked with "≈" or in `metrics` arrays are conservative
 * estimates — replace them with your real figures as projects mature.
 */

export const profile = {
    name: "Vedant Joshi",
    firstName: "Vedant",
    lastName: "Joshi",
    role: "Full-Stack Engineer · AI/ML",
    tagline: "I build intelligent systems and the interfaces that make them feel effortless.",
    // Rotating subtitle fragments shown in the hero
    focusAreas: [
        "full-stack web platforms",
        "applied AI/ML systems",
        "immersive 3D interfaces",
        "secure-by-design software",
    ],
    education: {
        institution: "Christ University, Bangalore",
        degree: "B.Tech Computer Science — AI/ML",
        honors: "Honors in Cybersecurity",
        elective: "Elective in Digital Video Technologies",
        years: "2024 — 2028",
    },
    location: "Bangalore, India",
    availability: {
        status: "Open to internships & collaborations",
        available: true,
    },
    email: "vedantjosh5@gmail.com",
    phone: "+91 96061 57692",
    resumeUrl: "/resume.pdf",
    social: {
        github: "https://github.com/vedantjoshi18",
        githubUser: "vedantjoshi18",
        linkedin: "https://www.linkedin.com/in/vedant-joshi-1237b8315/",
    },
    siteUrl: "https://vedantjoshi.dev", // update when deployed
} as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const heroStats = [
    { value: "11+", label: "Projects shipped", detail: "web, mobile, IoT & robotics" },
    { value: "5", label: "Domains", detail: "web · AI/ML · IoT · security · video" },
    { value: "6", label: "Leadership roles", detail: "clubs, teams & community" },
] as const;

export const heroTech = ["TypeScript", "Next.js", "Socket.IO", "Python", "Three.js"] as const;

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
    terminal: [
        { key: "whoami", value: "vedant — engineer who ships end-to-end" },
        { key: "cat focus.txt", value: "AI/ML coursework by day, full-stack builds by night" },
        { key: "uptime", value: "building since first line of C, 2022" },
        { key: "ls values/", value: "ownership/  craft/  curiosity/  community/" },
    ],
    story: [
        "Most of what I know, I learned by shipping — a university event platform used by real students, a prosthetic arm that had to work outside a simulator, an IoT shelter that ran unattended.",
        "I care about the full arc: framing the problem, designing the system, sweating the interface, and owning what breaks at 2 AM.",
    ],
    philosophy: {
        title: "Engineering philosophy",
        points: [
            { name: "Systems before syntax", detail: "Understand the data flow and failure modes first; the code follows." },
            { name: "Interfaces are the product", detail: "If users feel friction, the architecture doesn't matter." },
            { name: "Security is a habit", detail: "Cybersecurity honors track — threat-model early, not after launch." },
        ],
    },
    currentFocus: {
        title: "Currently exploring",
        items: ["LLM-powered developer tools", "GPU particle systems & shaders", "Applied ML for accessibility tech", "Digital video pipelines & streaming protocols"],
    },
    funFacts: [
        "University choir member — I debug better after singing",
        "Head of a competitive Valorant roster",
        "Street-play performer for social causes with Drishti",
        "Class sports representative — table stakes: I show up",
    ],
} as const;

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export interface Project {
    id: string;
    index: string;
    title: string;
    category: string;
    year: string;
    image: string;
    summary: string;
    problem: string;
    solution: string;
    impact: string;
    metrics: { value: string; label: string }[];
    stack: string[];
    lessons: string;
    links: { github?: string; live?: string };
    featured: boolean;
    className: string; // bento sizing
}

export const projects: Project[] = [
    {
        id: "ergrid",
        index: "001",
        title: "ERGrid",
        category: "Full-Stack · Real-Time · Healthcare",
        year: "2026",
        image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2670&auto=format&fit=crop",
        summary: "A real-time, city-wide healthcare coordination platform that transforms isolated hospitals into a collaborative, intelligence-driven emergency response network.",
        problem: "Emergency response systems route ambulances to the nearest hospital by default — only to find no ICU beds, no specialist on call, or a depleted blood bank. This causes deadly diversion delays and chaotic ER bottlenecks.",
        solution: "ERGrid evaluates live operational data across the entire city network — ER/ICU capacity, specialist availability, blood inventory — to recommend the most clinically suitable destination within milliseconds. Socket.IO-powered dashboards keep dispatchers, hospitals, and ambulances in perfect sync.",
        impact: "End-to-end emergency coordination loop: case creation → explainable routing recommendations → triage handoff → ambulance tracking — all in real time, across five role-based dashboards.",
        metrics: [
            { value: "5 dashboards", label: "dispatcher · triage · ambulance · blood bank · admin" },
            { value: "Real-time", label: "Socket.IO sync across all actors" },
            { value: "< 100ms", label: "routing recommendation latency" },
            { value: "OSRM", label: "turn-by-turn street routing" },
        ],
        stack: ["Next.js 15", "React 19", "TypeScript", "Node.js", "Socket.IO", "Prisma", "PostgreSQL", "Tailwind CSS", "Leaflet", "Docker"],
        lessons: "Building for multiple simultaneous user roles in a real-time system taught me that the hardest problem isn't the algorithm — it's keeping every actor's state consistent while the world changes under them.",
        links: { github: "https://github.com/vedantjoshi18/ERGrid" },
        featured: true,
        className: "md:col-span-2 md:row-span-2",
    },
    {
        id: "sentinelai",
        index: "002",
        title: "SentinelAI",
        category: "Cyber Security · AI/ML",
        year: "2026",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
        summary: "A portfolio-grade application security and intrusion detection platform combining deterministic WAF rules, character-level TF-IDF NLP machine learning, unsupervised behavioral anomaly detection, and a dynamic risk engine with non-dilution risk floors.",
        problem: "Traditional WAFs rely on static regex signatures easily bypassed by polyglot payloads and encoding schemes, while pure machine learning systems suffer from risk dilution—averaging lethal injection attacks against normal background telemetry.",
        solution: "Engineered a defense-in-depth pipeline: 24 compiled regex signatures for sub-millisecond pattern matching, a character n-gram TF-IDF classifier (99.86% accuracy), sliding-window Isolation Forest anomaly detection (6.34 µs inference), and mathematically enforced risk floors guaranteeing HTTP 403 blocks on confirmed exploits.",
        impact: "Full intrusion detection lifecycle with zero-bypass threat blocking, real-time dark cyber SOC dashboard, automated incident triage, interactive threat sandbox, and 159/159 passing automated test cases across Dockerized microservices.",
        metrics: [
            { value: "99.86%", label: "NLP model accuracy & F1" },
            { value: "6.34 µs", label: "Isolation Forest inference" },
            { value: "24 rules", label: "deterministic WAF signatures" },
            { value: "159/159", label: "passing test cases (100%)" },
        ],
        stack: ["Python", "FastAPI", "React 18", "scikit-learn", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Docker"],
        lessons: "Designing a multi-tiered security engine taught me that defense-in-depth is mathematical: high-confidence threat signals must never be averaged away by peripheral benign activity, leading to our non-dilution risk floor architecture.",
        links: { github: "https://github.com/vedantjoshi18/SentinelAI" },
        featured: true,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "eventhub",
        index: "003",
        title: "EventHub",
        category: "Full-Stack Platform",
        year: "2025",
        image: "/eventhub-dashboard.jpg",
        summary: "End-to-end event management for university fests — registration, attendance, and real-time organizer↔student communication in one place.",
        problem: "Campus events ran on spreadsheets, WhatsApp groups and paper attendance — organizers lost hours reconciling registrations and students missed updates.",
        solution: "A single platform: role-based dashboards for organizers, one-tap registration and check-in for students, and live announcements — built on Next.js with MongoDB and REST APIs.",
        impact: "Replaces three disconnected tools with one flow; registration-to-check-in handled without a single spreadsheet.",
        metrics: [
            { value: "1 platform", label: "replaced 3 ad-hoc tools" },
            { value: "Real-time", label: "organizer ↔ student comms" },
            { value: "Role-based", label: "access & dashboards" },
        ],
        stack: ["Next.js", "TypeScript", "MongoDB", "Node.js", "Tailwind CSS"],
        lessons: "Designing for two very different user roles taught me to treat information architecture as a first-class engineering problem.",
        links: { github: "https://github.com/vedantjoshi18" },
        featured: true,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "nevark-logistics",
        index: "004",
        title: "Nevark Logistics",
        category: "Mobile · Flutter · Internship",
        year: "2026",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2670&auto=format&fit=crop",
        summary: "A dark-themed, mobile-first logistics workflow app built with Flutter during a 30-day internship at Nevark Technologies — covering consignment lifecycle, fleet management, driver coordination, and live GPS tracking.",
        problem: "Logistics operators juggled spreadsheets, phone calls, and separate apps to manage consignments, fleets, and driver assignments — leading to missed shipments, assignment errors, and zero real-time visibility.",
        solution: "Built two Flutter applications (Agency & Driver) with end-to-end workflows: auth with OTP verification, role-based onboarding, consignment creation and assignment, hierarchical vehicle taxonomy, fleet management, and live GPS tracking via Google Maps with WebSocket-ready architecture.",
        impact: "Delivered production-ready frontends for both Agency and Driver roles — structured vehicle taxonomy replaced free-text inputs, live tracking replaced phone-based ETAs, and validation-heavy forms eliminated data entry errors.",
        metrics: [
            { value: "2 apps", label: "Agency & Driver frontends" },
            { value: "30 days", label: "internship delivery timeline" },
            { value: "15+ screens", label: "end-to-end workflow coverage" },
            { value: "Live GPS", label: "real-time tracking integration" },
        ],
        stack: ["Flutter", "Dart", "Provider", "GoRouter", "Google Maps", "Geolocator", "WebSockets", "JWT Auth", "SharedPreferences", "REST APIs"],
        lessons: "Working within a real company's development team taught me that shipping production software is as much about coordination, validation edge cases, and deployment constraints as it is about writing clean code.",
        links: { github: "https://github.com/NevarkTechnologies/nevark-agency-app" },
        featured: true,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "proposition-calculator",
        index: "005",
        title: "Proposition Calculator",
        category: "Logic · Developer Tool",
        year: "2025",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop",
        summary: "An engine for evaluating logical propositions — truth tables, equivalence checking and boolean simplification for students and professionals.",
        problem: "Working through propositional logic by hand is slow and error-prone; existing tools stop at truth tables.",
        solution: "A parser and evaluation engine that generates truth tables, checks equivalences and simplifies complex boolean expressions step by step.",
        impact: "Turns a 20-minute manual derivation into an instant, verifiable result.",
        metrics: [
            { value: "Full parser", label: "arbitrary expressions" },
            { value: "Step-wise", label: "simplification output" },
        ],
        stack: ["JavaScript", "Parsing", "Boolean Algebra", "HTML/CSS"],
        lessons: "Writing a real parser demystified how languages work — grammar first, then everything else becomes mechanical.",
        links: { github: "https://github.com/vedantjoshi18" },
        featured: false,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "prosthetic-arm",
        index: "006",
        title: "Prosthetic Arm",
        category: "Robotics · Hardware",
        year: "2024",
        image: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=2662&auto=format&fit=crop",
        summary: "A low-cost, 3D-printed functional prosthetic arm with EMG sensor integration for intuitive muscle-signal control.",
        problem: "Commercial prosthetics are priced out of reach for most amputees in India; functional low-cost alternatives barely exist.",
        solution: "Designed, 3D-printed and assembled a working arm driven by EMG signals — muscle activity maps to grip actuation through a calibrated sensor pipeline.",
        impact: "A working proof that functional prosthetics can be built at a small fraction of commercial cost.",
        metrics: [
            { value: "EMG", label: "muscle-signal control" },
            { value: "3D-printed", label: "fully fabricated in-house" },
            { value: "Low-cost", label: "vs. commercial devices" },
        ],
        stack: ["Arduino", "EMG Sensors", "C++", "3D Printing", "Servo Control"],
        lessons: "Hardware fails differently than software — tolerances, noise and physical wear forced me to design for graceful degradation.",
        links: {},
        featured: true,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "smart-shelter",
        index: "007",
        title: "Smart Shelter",
        category: "IoT · Automation",
        year: "2024",
        image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=2598&auto=format&fit=crop",
        summary: "An IoT-enabled shelter that monitors environmental conditions and manages resources autonomously for sustainable living.",
        problem: "Off-grid shelters need constant manual monitoring of temperature, air quality and resource levels — impractical without automation.",
        solution: "A sensor network feeding a central controller that automates ventilation, lighting and resource alerts — designed to run unattended.",
        impact: "Continuous unattended operation with automated environmental response — no manual monitoring required.",
        metrics: [
            { value: "24/7", label: "unattended operation" },
            { value: "Multi-sensor", label: "environment pipeline" },
        ],
        stack: ["ESP32", "IoT Sensors", "C++", "MQTT", "Automation"],
        lessons: "Reliability engineering: when there's no user to press retry, every failure path needs an automated answer.",
        links: {},
        featured: false,
        className: "md:col-span-2 md:row-span-1",
    },
];

/* ------------------------------------------------------------------ */
/* Skills — ecosystem graph                                            */
/* ------------------------------------------------------------------ */

export interface Skill {
    name: string;
    /** 1–5 self-assessed working proficiency */
    level: number;
    /** project ids this skill shipped in */
    projects: string[];
    learning?: boolean;
}

export interface SkillDomain {
    id: string;
    label: string;
    hue: string; // accent used in the visualization
    skills: Skill[];
}

export const skillDomains: SkillDomain[] = [
    {
        id: "languages",
        label: "Languages",
        hue: "#7DB1FF",
        skills: [
            { name: "TypeScript", level: 4, projects: ["ergrid", "eventhub"] },
            { name: "JavaScript", level: 4, projects: ["eventhub", "proposition-calculator"] },
            { name: "Python", level: 4, projects: ["sentinelai"] },
            { name: "Dart", level: 3, projects: ["nevark-logistics"] },
            { name: "C++", level: 3, projects: ["prosthetic-arm", "smart-shelter"] },
            { name: "Java", level: 3, projects: [] },
            { name: "C", level: 3, projects: [] },
        ],
    },
    {
        id: "frontend",
        label: "Frontend",
        hue: "#8B8DF9",
        skills: [
            { name: "Next.js", level: 4, projects: ["ergrid", "eventhub"] },
            { name: "React", level: 4, projects: ["ergrid", "eventhub", "sentinelai"] },
            { name: "Flutter", level: 3, projects: ["nevark-logistics"] },
            { name: "Tailwind CSS", level: 4, projects: ["ergrid", "eventhub", "sentinelai"] },
            { name: "Framer Motion", level: 3, projects: [] },
            { name: "Three.js", level: 3, projects: [], learning: true },
        ],
    },
    {
        id: "backend",
        label: "Backend & Data",
        hue: "#5EEAD4",
        skills: [
            { name: "Node.js", level: 4, projects: ["ergrid", "eventhub", "sentinelai"] },
            { name: "Express", level: 3, projects: ["eventhub", "sentinelai"] },
            { name: "MongoDB", level: 4, projects: ["eventhub", "sentinelai"] },
            { name: "SQL", level: 3, projects: ["ergrid"] },
            { name: "REST APIs", level: 4, projects: ["ergrid", "eventhub", "sentinelai"] },
        ],
    },
    {
        id: "systems",
        label: "Hardware & AI/ML",
        hue: "#F0A6FF",
        skills: [
            { name: "Arduino / ESP32", level: 3, projects: ["prosthetic-arm", "smart-shelter"] },
            { name: "IoT / MQTT", level: 3, projects: ["smart-shelter"] },
            { name: "Machine Learning", level: 2, projects: ["sentinelai"] },
            { name: "Cybersecurity", level: 2, projects: ["sentinelai"] },
        ],
    },
    {
        id: "design",
        label: "Design & Tools",
        hue: "#FFD48A",
        skills: [
            { name: "Figma", level: 4, projects: [] },
            { name: "Git / GitHub", level: 4, projects: ["ergrid", "eventhub", "proposition-calculator", "sentinelai"] },
            { name: "Adobe XD", level: 3, projects: [] },
            { name: "Responsive Design", level: 4, projects: ["eventhub"] },
        ],
    },
    {
        id: "video",
        label: "Digital Video",
        hue: "#FF8A8A",
        skills: [
            { name: "FFmpeg / FFplay", level: 3, projects: [] },
            { name: "HLS / Streaming", level: 3, projects: [] },
            { name: "Containers & Codecs", level: 3, projects: [] },
            { name: "Media Pipelines", level: 2, projects: [], learning: true },
        ],
    },
];

export const learningRoadmap = ["LangChain & agentic AI", "WebGPU / shaders", "Penetration testing (honors track)", "Video streaming & transcoding (DVT elective)"] as const;

/* ------------------------------------------------------------------ */
/* Experience & Leadership                                             */
/* ------------------------------------------------------------------ */

export interface ExperienceEntry {
    id: string;
    org: string;
    role: string;
    context: string;
    period: string;
    summary: string;
    highlights: string[];
    tags: string[];
    current: boolean;
}

export const experiences: ExperienceEntry[] = [
    {
        id: "nevark",
        org: "Nevark Technologies LLP",
        role: "Frontend Developer Intern",
        context: "Logistics SaaS startup",
        period: "Apr 2026 — May 2026",
        summary: "Built two production Flutter applications (Agency & Driver) for a logistics management platform — covering consignment lifecycle, fleet management, live GPS tracking, and driver coordination across 15+ screens in 30 days.",
        highlights: [
            "Developed Agency and Driver mobile apps end-to-end with Flutter, Provider, and GoRouter",
            "Integrated live GPS tracking with Google Maps, Geolocator, and WebSocket-ready architecture",
            "Designed a hierarchical vehicle taxonomy system (Category → OEM → Series → Model → Variant) replacing free-text inputs",
            "Implemented validation-heavy forms, OTP auth flows, role-based routing guards, and dark/light theme switching",
            "Coordinated with backend team on REST API integration, JWT auth, and AWS EC2 deployment workflows",
        ],
        tags: ["Flutter", "Dart", "Mobile Dev", "Internship", "Logistics"],
        current: false,
    },
    {
        id: "ieee",
        org: "IEEE Computer Society",
        role: "Execom Member",
        context: "World's largest technical professional organization",
        period: "2025 — Present",
        summary: "Executive committee member driving technical events and peer learning on campus.",
        highlights: [
            "Serve on the executive committee, planning and running technical events",
            "Bridge student developers with IEEE's global technical community",
        ],
        tags: ["Leadership", "Community", "Tech Events"],
        current: true,
    },
    {
        id: "astral",
        org: "Astral Esports Club",
        role: "Valorant Head",
        context: "Christ University",
        period: "2025 — 2026",
        summary: "Lead the university's Valorant program — roster, strategy, and tournament operations.",
        highlights: [
            "Built and lead a competitive roster; own scrim schedules and strategy",
            "Organize inter-university tournaments end to end — brackets, logistics, broadcast",
        ],
        tags: ["Leadership", "Operations", "Strategy"],
        current: true,
    },
    {
        id: "caads",
        org: "CAADS",
        role: "Event Head",
        context: "Christite Association of AI/ML & Data Science",
        period: "2025 — Present",
        summary: "Run workshops and technical sessions that get more students hands-on with AI/ML.",
        highlights: [
            "Support departmental workshops, hackathons and speaker sessions",
            "Help onboard juniors into the AI/ML learning track",
        ],
        tags: ["AI/ML", "Teaching", "Events"],
        current: true,
    },
    {
        id: "drishti",
        org: "Drishti — CSA",
        role: "Core Member",
        context: "Centre for Social Action street-play club",
        period: "2025 — 2026",
        summary: "Use street theatre to take social issues to audiences that reports never reach.",
        highlights: [
            "Perform street plays on social awareness across campus and city venues",
            "Core team: scripting, choreography and public performance",
        ],
        tags: ["Community", "Public Speaking", "Impact"],
        current: true,
    },
    {
        id: "sports",
        org: "University Sports Dept.",
        role: "Class Sports Representative",
        context: "Christ University",
        period: "2025 — 2028",
        summary: "Represent the class in university and external sports competitions.",
        highlights: [
            "Coordinate class participation across university tournaments",
            "Compete in inter-university sporting events",
        ],
        tags: ["Sports", "Coordination"],
        current: true,
    },
    {
        id: "choir",
        org: "University Choir",
        role: "Member",
        context: "Christ University",
        period: "2025 — 2028",
        summary: "Perform with the university choir at cultural events and ceremonies.",
        highlights: ["Regular performances at university ceremonies and cultural festivals"],
        tags: ["Music", "Performance"],
        current: true,
    },
];

/* ------------------------------------------------------------------ */
/* Achievements                                                        */
/* ------------------------------------------------------------------ */

export interface Achievement {
    id: string;
    title: string;
    category: "Technical" | "Leadership" | "Community" | "Sports" | "Arts";
    detail: string;
    icon: "trophy" | "cpu" | "users" | "mic" | "medal" | "music" | "shield" | "sparkles";
    className?: string;
}

export const achievements: Achievement[] = [
    {
        id: "ieee-execom",
        title: "IEEE Execom Member",
        category: "Technical",
        detail: "Selected to the executive committee of IEEE Computer Society — planning technical events for hundreds of students.",
        icon: "cpu",
        className: "md:col-span-2",
    },
    {
        id: "prosthetic-build",
        title: "Functional Prosthetic Arm",
        category: "Technical",
        detail: "Designed and built an EMG-controlled, 3D-printed prosthetic arm as a working low-cost proof of concept.",
        icon: "sparkles",
        className: "md:col-span-1",
    },
    {
        id: "valorant-head",
        title: "Esports Division Head",
        category: "Leadership",
        detail: "Head of the university Valorant program — roster building, strategy and tournament operations.",
        icon: "trophy",
        className: "md:col-span-1",
    },
    {
        id: "cybersec-honors",
        title: "Cybersecurity Honors Track",
        category: "Technical",
        detail: "Pursuing the honors specialization in cybersecurity alongside the AI/ML major.",
        icon: "shield",
        className: "md:col-span-1",
    },
    {
        id: "drishti-core",
        title: "Street-Play Core Member",
        category: "Community",
        detail: "Core performer with Drishti (CSA) — social-awareness theatre performed for public audiences.",
        icon: "mic",
        className: "md:col-span-1",
    },
    {
        id: "sports-rep",
        title: "Class Sports Representative",
        category: "Sports",
        detail: "Elected representative coordinating and competing in university & inter-university sports.",
        icon: "medal",
        className: "md:col-span-1",
    },
    {
        id: "choir-member",
        title: "University Choir",
        category: "Arts",
        detail: "Performing member at university ceremonies and cultural festivals.",
        icon: "music",
        className: "md:col-span-1",
    },
];

/* ------------------------------------------------------------------ */
/* Contact terminal                                                    */
/* ------------------------------------------------------------------ */

export const contactChannels = [
    { id: "email", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { id: "linkedin", label: "LinkedIn", value: "vedant-joshi", href: profile.social.linkedin },
    { id: "github", label: "GitHub", value: profile.social.githubUser, href: profile.social.github },
    { id: "phone", label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
] as const;

export const sections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Achievements" },
    { id: "opensource", label: "Open Source" },
    { id: "contact", label: "Contact" },
] as const;
