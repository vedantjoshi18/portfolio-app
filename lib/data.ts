/**
 * Single source of truth for all portfolio content.
 * Every section component reads from here — edit copy, projects,
 * and metrics in this file only, never inside components.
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
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "https://vedantjoshi.dev"),
} as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */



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

export type HighlightIcon =
    | "shield" | "brain" | "cpu" | "layers" | "git-branch"
    | "sparkles" | "activity" | "map-pin" | "clock" | "code"
    | "database" | "radio" | "wrench";

export interface HighlightItem {
    title: string;
    desc: string;
    icon: HighlightIcon;
}

export interface ArchitectureLayer {
    layer: string;
    tech: string;
}

export interface Project {
    id: string;
    index: string;
    title: string;
    tagline: string;
    category: string;
    year: string;
    image?: string;
    screenshots?: { src: string; label: string }[];
    summary: string;
    longDescription: string;
    keyFeatures: string[];
    highlights: HighlightItem[];
    pipeline: string[];
    pipelineLabel?: string;
    architecture: ArchitectureLayer[];
    architectureLabel?: string;
    problem: string;
    solution: string;
    impact: string;
    stack: string[];
    tags: string[];
    lessons: string;
    links: { github?: string; live?: string };
    featured: boolean;
    flagship?: boolean;
    className: string;
}

export const projects: Project[] = [
    {
        id: "ergrid",
        image: "/ergrid.png",
        screenshots: [
            { src: "/ergrid-dispatch.webp", label: "Dispatch" },
            { src: "/ergrid-triage.webp", label: "Triage" },
            { src: "/ergrid-blood.webp", label: "Blood bank" },
            { src: "/ergrid-admin.webp", label: "Admin" },
            { src: "/ergrid-ambulance.webp", label: "Ambulance" },
            { src: "/ergrid-login.webp", label: "Sign in" },
        ],
        index: "001",
        title: "ERGrid",
        tagline: "A dispatch prototype that compares hospital resources and travel routes",
        category: "Full-Stack · Real-Time · Healthcare",
        year: "2026",
        summary: "Dispatchers can compare capacity and staffing before selecting a destination.",
        longDescription: "I built ERGrid to explore a dispatch problem. The nearest hospital may have no available beds. The prototype combines hospital updates with street routes and gives dispatchers, ambulance crews and hospital staff a shared view of each case.",
        keyFeatures: [
            "Live multi-actor synchronization across 5 role-based dashboards via Socket.IO WebSockets",
            "Dynamic clinical routing engine evaluating ER/ICU capacity, specialist presence, and blood inventory",
            "Turn-by-turn emergency vehicle navigation powered by OSRM street network engine with live ETA",
            "Structured hospital triage intake and digital handoff protocol",
            "Real-time blood product and oxygen inventory tracking across the city hospital network",
        ],
        highlights: [
            { icon: "activity", title: "Real-Time City Network", desc: "Bi-directional Socket.IO telemetry connecting dispatchers, ambulances, and hospitals." },
            { icon: "brain", title: "Intelligent Clinical Routing", desc: "Multi-factor algorithm scoring clinical suitability using available hospital resources." },
            { icon: "map-pin", title: "OSRM Street Routing", desc: "Turn-by-turn emergency navigation with real-world road network topologies and live re-routing." },
            { icon: "layers", title: "5 Role-Specific Dashboards", desc: "Purpose-built operational views for dispatchers, triage doctors, ambulance drivers, blood bank staff, and admins." },
            { icon: "database", title: "Live Resource Monitoring", desc: "Real-time tracking of blood products, oxygen tanks, and ICU bed availability city-wide." },
            { icon: "shield", title: "Resilient Failover", desc: "Offline-ready state caching for dashboard actors in intermittent network coverage zones." },
        ],
        pipeline: [
            "Emergency Call Intake",
            "Triage Assessment",
            "Network Telemetry Ingestion",
            "Clinical Suitability Algorithm",
            "OSRM Route Optimization",
            "Hospital Allocation",
            "Live In-Transit Telemetry",
            "ER Handoff Protocol",
        ],
        pipelineLabel: "Emergency Response Pipeline",
        architecture: [
            { layer: "Client Dashboards", tech: "Next.js 15 + React 19 + Tailwind CSS" },
            { layer: "Real-Time Gateway", tech: "Node.js + Socket.IO WebSockets" },
            { layer: "Routing Engine", tech: "OSRM (Open Source Routing Machine)" },
            { layer: "Business & Clinical Logic", tech: "TypeScript REST API" },
            { layer: "Data Layer", tech: "PostgreSQL + Prisma ORM" },
            { layer: "Infrastructure", tech: "Docker Containerization" },
        ],
        architectureLabel: "System Architecture",
        problem: "Distance alone leaves out staffing, available beds and blood inventory.",
        solution: "I separated hospital ranking from navigation. Socket.IO carries resource updates while OSRM calculates routes.",
        impact: "Dispatchers can compare destinations and share a selected route with the ambulance team.",
        stack: ["Next.js 15", "React 19", "TypeScript", "Node.js", "Socket.IO", "Prisma", "PostgreSQL", "Tailwind CSS", "Leaflet", "Docker"],
        tags: ["Full-Stack", "Real-Time", "Healthcare", "Socket.IO", "OSRM", "PostgreSQL", "Docker"],
        lessons: "Separating resource updates from route calculations makes it easier to tell when a change requires a new route.",
        links: { github: "https://github.com/vedantjoshi18/ERGrid" },
        featured: true,
        flagship: true,
        className: "md:col-span-2 md:row-span-2",
    },
    {
        id: "sentinelai",
        image: "/sentinelai.png",
        screenshots: [
            { src: "/sentinelai-threats.webp", label: "Threat feed" },
            { src: "/sentinelai-analytics.webp", label: "Analytics" },
            { src: "/sentinelai-system.webp", label: "System health" },
            { src: "/sentinelai-settings.webp", label: "Settings" },
        ],
        index: "002",
        title: "SentinelAI",
        tagline: "A security dashboard for reviewing flagged web requests",
        category: "Cyber Security · AI/ML",
        year: "2026",
        summary: "A web application firewall with a React dashboard for investigating alerts.",
        longDescription: "I built SentinelAI to make flagged requests easier to investigate. The dashboard brings request details, model scores and incident history together so an analyst can review the evidence behind an alert.",
        keyFeatures: [
            "Request classification with character-level TF-IDF features",
            "Traffic anomaly detection with Isolation Forest",
            "Incident history and request inspection in a React dashboard",
        ],
        highlights: [
            { icon: "brain", title: "Request classification", desc: "A scikit-learn model analyzes character patterns in request text." },
            { icon: "activity", title: "Traffic trends", desc: "Charts put individual alerts in the context of recent traffic." },
            { icon: "layers", title: "Incident review", desc: "Analysts can inspect flagged requests and review their status." },
        ],
        pipeline: [
            "HTTP Request Ingestion",
            "Deterministic Regex WAF",
            "Character n-gram Vectorizer",
            "TF-IDF NLP Classifier",
            "Behavioral Isolation Forest",
            "Non-Dilution Risk Scoring",
            "Policy Enforcement (Allow / 403 Block)",
            "SOC Incident Telemetry",
        ],
        pipelineLabel: "Detection & Mitigation Pipeline",
        architecture: [
            { layer: "SOC Dashboard & Sandbox", tech: "React 18 + Tailwind CSS + Vite" },
            { layer: "API Gateway", tech: "FastAPI + Pydantic" },
            { layer: "Deterministic Defense", tech: "Compiled Regex Engine" },
            { layer: "NLP Machine Learning", tech: "scikit-learn TF-IDF Classifier" },
            { layer: "Anomaly Detection", tech: "Isolation Forest" },
            { layer: "Telemetry & Storage", tech: "MongoDB + Express Microservice" },
            { layer: "Deployment", tech: "Dockerized Microservices" },
        ],
        architectureLabel: "Detection Architecture",
        problem: "An alert count alone gives an analyst little context for deciding which request to investigate.",
        solution: "I connected a React dashboard to Python and Node.js services that record request classifications and traffic patterns.",
        impact: "An analyst can move from a traffic overview to individual incidents and inspect the associated request.",
        stack: ["Python", "FastAPI", "React 18", "scikit-learn", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Docker"],
        tags: ["Cybersecurity", "AI/ML", "WAF", "FastAPI", "scikit-learn", "Docker", "NLP", "Intrusion Detection"],
        lessons: "Keeping model scores separate from incident status makes it easier to explain what the model observed and what the analyst decided.",
        links: { github: "https://github.com/vedantjoshi18/SentinelAI" },
        featured: true,
        flagship: true,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "eventhub",
        index: "003",
        title: "EventHub",
        tagline: "Campus event discovery and booking",
        category: "Full-Stack Platform",
        year: "2025",
        image: "/eventhub.png",
        summary: "Students browse events by club or department and keep track of bookings in one account.",
        longDescription: "I built the student and admin views around the same event records. Students can follow an organizer from a listing to its event feed. Administrators manage the groups and events that populate those feeds.",
        keyFeatures: [
            "Browse events by category, club or department",
            "Verify an email address and review booking history",
            "Manage events, organizer groups and users through an admin dashboard",
        ],
        highlights: [
            { icon: "layers", title: "Organizer pages", desc: "Each club or department has its own event feed." },
            { icon: "shield", title: "Account access", desc: "Email verification and role checks separate student and administrator actions." },
        ],
        pipeline: ["Discover an event", "View organizer", "Verify account", "Book a place", "Review booking history"],
        architecture: [
            { layer: "Client", tech: "Angular + TypeScript" },
            { layer: "API", tech: "Node.js + Express" },
            { layer: "Authentication", tech: "JWT + refresh tokens" },
            { layer: "Storage", tech: "MongoDB" },
        ],
        problem: "Students need to find events by organizer without searching separate club and department calendars.",
        solution: "I linked each event to an organizer group and used the group type to drive browsing and filtering.",
        impact: "An event can appear in the campus directory and its organizer’s feed from a single record.",
        stack: ["Angular", "TypeScript", "Express", "MongoDB", "Node.js"],
        tags: ["Full-Stack", "Education", "Angular", "MongoDB", "JWT"],
        lessons: "Modeling clubs and departments as two types of organizer let me reuse the same booking flow.",
        links: { github: "https://github.com/vedantjoshi18/event-management-app" },
        featured: true,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "nevark-logistics",
        index: "004",
        title: "Nevark Logistics",
        tagline: "Mobile-first fleet dispatch, consignment tracking & driver coordination platform",
        category: "Mobile · Flutter · Internship",
        year: "2026",
        summary: "A dark-themed, mobile-first logistics workflow app built with Flutter during a 30-day internship at Nevark Technologies — covering consignment lifecycle, fleet management, driver coordination, and live GPS tracking.",
        longDescription: "I built the Agency and Driver apps in Flutter during my internship. The Agency app handles consignment creation, fleet allocation, and driver assignment. The Driver app handles job acceptance, GPS-tracked delivery, and proof of delivery. A hierarchical vehicle taxonomy (Category → OEM → Series → Model → Variant) replaced error-prone free-text fields. OTP authentication, JWT sessions, and role-based route guards secured both apps. Real-time GPS tracking via Google Maps SDK replaced phone-call ETAs.",
        keyFeatures: [
            "Two complete Flutter mobile apps (Agency Admin & Driver)",
            "Real-time GPS vehicle tracking via Google Maps SDK with WebSocket-ready architecture",
            "Hierarchical vehicle taxonomy (Category → OEM → Series → Model → Variant) replacing free-text vehicle fields",
            "Strict form validation, OTP authentication flows, and JWT role-based route guards",
        ],
        highlights: [
            { icon: "map-pin", title: "Live GPS Telemetry", desc: "Google Maps SDK integration for real-time truck location tracking and ETA calculation." },
            { icon: "layers", title: "2 Dedicated Mobile Frontends", desc: "Separate full-workflow apps for Agency operators and on-road Drivers." },
            { icon: "database", title: "Hierarchical Fleet Taxonomy", desc: "Structured 5-level vehicle data models replacing error-prone free-text inputs." },
            { icon: "shield", title: "Secure Driver Auth", desc: "OTP verification, JWT session tokens, and route-level access guards on both apps." },
        ],
        pipeline: [
            "Consignment Ingestion",
            "Fleet Allocation",
            "Driver Assignment",
            "Live GPS Telemetry Stream",
            "Waypoint Verification",
            "Proof of Delivery",
        ],
        pipelineLabel: "Consignment Tracking Pipeline",
        architecture: [
            { layer: "Mobile Applications", tech: "Flutter + Dart (Provider & GoRouter)" },
            { layer: "Location Services", tech: "Google Maps SDK + Geolocator" },
            { layer: "Real-Time Telemetry", tech: "WebSocket-Ready Transport" },
            { layer: "Backend Integration", tech: "REST APIs + JWT Auth on AWS EC2" },
        ],
        architectureLabel: "Mobile & Cloud Architecture",
        problem: "Logistics operators juggled spreadsheets, phone calls, and separate apps to manage consignments, fleets, and driver assignments — leading to missed shipments, assignment errors, and zero real-time visibility.",
        solution: "Built two Flutter applications (Agency & Driver) with end-to-end workflows: auth with OTP verification, role-based onboarding, consignment creation and assignment, hierarchical vehicle taxonomy, fleet management, and live GPS tracking via Google Maps with WebSocket-ready architecture.",
        impact: "Agency staff can track an assigned vehicle on a map while drivers record proof of delivery in a separate app.",
        stack: ["Flutter", "Dart", "Provider", "GoRouter", "Google Maps", "Geolocator", "WebSockets", "JWT Auth", "SharedPreferences", "REST APIs"],
        tags: ["Mobile", "Flutter", "Dart", "GPS", "Logistics", "Internship", "AWS"],
        lessons: "Working within a real company's development team taught me that shipping production software is as much about coordination, validation edge cases, and deployment constraints as it is about writing clean code.",
        links: {},
        featured: true,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "proposition-calculator",
        index: "005",
        title: "Proposition Calculator",
        tagline: "Abstract syntax tree evaluation engine for discrete logic & boolean algebra",
        category: "Logic · Developer Tool",
        year: "2025",
        summary: "An engine for evaluating logical propositions — truth tables, equivalence checking and boolean simplification for students and professionals.",
        longDescription: "Rather than reach for a library, this project implements a complete propositional logic evaluation pipeline from scratch. A regex-based DFA tokenizer lexes arbitrary expression strings into tokens; a recursive descent parser builds an abstract syntax tree; the AST evaluator generates truth tables for all variable combinations; a separate simplification pass applies identity laws (De Morgan's, distributive, absorption) and outputs each step.",
        keyFeatures: [
            "Custom lexical tokenizer and recursive descent parser for complex propositional logic expressions",
            "Automated truth table generator for arbitrary variable combinations and logical connectives",
            "Logical equivalence verifier validating statements via identity rules and truth values",
            "Step-by-step boolean algebraic simplification showing applied identities (De Morgan's, Distributive, etc.)",
        ],
        highlights: [
            { icon: "code", title: "Recursive Descent Parser", desc: "Lexical analyzer translating arbitrary formula strings into typed abstract syntax trees." },
            { icon: "cpu", title: "AST Evaluation Engine", desc: "Fast recursive traversal resolving truth values for every variable assignment." },
            { icon: "sparkles", title: "Step-by-Step Proofs", desc: "Readable derivation output showing which identity law was applied at each simplification step." },
            { icon: "layers", title: "Interactive Playground", desc: "Immediate visual truth-table and simplification feedback as expressions are typed." },
        ],
        pipeline: [
            "Formula String Input",
            "Lexical Tokenization",
            "Recursive Descent AST Parsing",
            "Truth Table Generation",
            "Identity Law Simplification",
            "Step-by-Step Proof Output",
        ],
        pipelineLabel: "Logic Evaluation Pipeline",
        architecture: [
            { layer: "Interactive UI", tech: "JavaScript + Semantic HTML5 / CSS3" },
            { layer: "Lexical Analyzer", tech: "Regex DFA Tokenizer" },
            { layer: "Syntax Parser", tech: "Recursive Descent AST Generator" },
            { layer: "Evaluation Engine", tech: "Boolean Algebraic Transformation Rules" },
        ],
        architectureLabel: "Parser & Evaluation Architecture",
        problem: "Working through propositional logic by hand is slow and error-prone; existing tools stop at truth tables.",
        solution: "A parser and evaluation engine that generates truth tables, checks equivalences and simplifies complex boolean expressions step by step.",
        impact: "Students can inspect each simplification step and compare truth values across all variable assignments.",
        stack: ["JavaScript", "Parsing", "Boolean Algebra", "HTML/CSS"],
        tags: ["Developer Tool", "Logic", "Parser", "AST", "Boolean Algebra", "JavaScript"],
        lessons: "Writing a real parser demystified how languages work — grammar first, then everything else becomes mechanical.",
        links: {},
        featured: false,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "prosthetic-arm",
        index: "006",
        title: "Prosthetic Arm",
        tagline: "Affordable 3D-printed bionic arm powered by surface EMG bio-signal processing",
        category: "Robotics · Hardware",
        year: "2024",
        summary: "A low-cost, 3D-printed functional prosthetic arm with EMG sensor integration for intuitive muscle-signal control.",
        longDescription: "Surface EMG electrodes placed on the forearm pick up microvolt-level muscle action potentials. Analog bandpass filtering, full-wave rectification, and envelope detection condition the signal before the Arduino ADC samples it. A dynamic calibration threshold — set by the user's own muscle tension — triggers PWM outputs to high-torque servo motors. Synthetic tendons translate servo rotation into finger flexion. The entire chassis, forearm shell, and modular finger joints were parametrically designed in Fusion 360 and printed in PLA/PETG.",
        keyFeatures: [
            "Differential surface EMG bio-electrode sensing capturing forearm muscle action potentials",
            "Analog signal conditioning pipeline: bandpass filtering, full-wave rectification, and envelope detection",
            "Dynamic user-calibration thresholding adapting to muscle fatigue and skin impedance variations",
            "High-torque servo motor tendon actuation reproducing multi-finger flexion and grip poses",
            "Custom 3D CAD modeling (Fusion 360) and PLA/PETG additive manufacturing for the full mechanical chassis",
        ],
        highlights: [
            { icon: "activity", title: "Surface EMG Bio-Sensing", desc: "Non-invasive differential electrode array detecting intentional forearm muscle contraction." },
            { icon: "cpu", title: "Analog Envelope Filtration", desc: "Hardware rectification and smoothing stages converting microvolt impulses into clean digital-ready signals." },
            { icon: "wrench", title: "Tendon-Driven Mechanics", desc: "Servo-pulled synthetic tendons delivering reliable multi-finger grasp forces and extension." },
            { icon: "sparkles", title: "In-House Additive Prototyping", desc: "Ergonomic forearm chassis and modular finger joints fully fabricated via Fusion 360 and 3D printing." },
        ],
        pipeline: [
            "Surface EMG Bio-Signal",
            "Analog Envelope Filtration",
            "ADC Peak Sampling",
            "Dynamic Threshold Trigger",
            "PWM Pulse-Width Modulation",
            "Tendon-Driven Finger Flexion",
        ],
        pipelineLabel: "Signal & Actuation Flow",
        architecture: [
            { layer: "Bio-Sensing Subsystem", tech: "Differential Surface EMG Electrodes" },
            { layer: "Signal Conditioning", tech: "Hardware Bandpass & Rectification Circuitry" },
            { layer: "Embedded Controller", tech: "Arduino (Embedded C++ / Interrupt Timers)" },
            { layer: "Mechanical Actuation", tech: "High-Torque Metal-Gear Servos & Tendons" },
            { layer: "Physical Chassis", tech: "Parametric CAD (Fusion 360) & PLA 3D Printing" },
        ],
        architectureLabel: "Hardware Subsystems",
        problem: "The prototype needed to turn a noisy muscle signal into repeatable finger movement using accessible components.",
        solution: "Designed, 3D-printed and assembled a working arm driven by EMG signals — muscle activity maps to grip actuation through a calibrated analog signal conditioning and threshold detection pipeline.",
        impact: "The prototype translates a calibrated muscle signal into finger movement using servos and synthetic tendons.",
        stack: ["Arduino", "EMG Sensors", "C++", "3D Printing", "Servo Control", "Fusion 360"],
        tags: ["Robotics", "Hardware", "Embedded C++", "Arduino", "EMG", "Biomedical", "3D Printing"],
        lessons: "Hardware fails differently than software — tolerances, noise and physical wear forced me to design for graceful degradation at every stage of the signal chain.",
        links: {},
        featured: true,
        className: "md:col-span-2 md:row-span-1",
    },
    {
        id: "smart-shelter",
        index: "007",
        title: "Smart Shelter",
        tagline: "Autonomous IoT micro-environment monitoring & automated climate response system",
        category: "IoT · Automation",
        year: "2024",
        summary: "An IoT-enabled shelter that monitors environmental conditions and manages resources autonomously for sustainable living.",
        longDescription: "Off-grid shelters require constant manual oversight of temperature, humidity, air quality, and security — impractical without automation. This system uses an ESP32 running FreeRTOS tasks to continuously poll a multi-sensor bus (DHT22, MQ-135, PIR) and apply an edge setpoint rule engine. When thresholds are crossed, optocoupler-isolated relay modules switch ventilation fans, cooling units, or air filtration. Low-overhead MQTT packets stream live telemetry over Wi-Fi to a remote monitoring dashboard. A hardware watchdog timer automatically resets the controller after a timeout.",
        keyFeatures: [
            "Multi-sensor environmental telemetry bus: ambient temperature, relative humidity, air quality, and motion",
            "Autonomous closed-loop edge climate control without any cloud dependency",
            "Optocoupler-isolated relay module protecting embedded logic from high-current AC/DC appliance circuits",
            "Lightweight MQTT protocol streaming live sensor telemetry to a remote monitoring dashboard",
            "Hardware watchdog timer with automated exception recovery",
        ],
        highlights: [
            { icon: "radio", title: "Multi-Sensor Environment Array", desc: "Continuous sampling from DHT22 (temp/humidity), MQ-135 (air quality), and PIR presence sensors." },
            { icon: "cpu", title: "Edge Control Logic", desc: "Autonomous threshold-based climate regulation running directly on the microcontroller without cloud." },
            { icon: "wrench", title: "Isolated Relay Actuation", desc: "Galvanically isolated switching for ventilation fans, cooling units, and illumination control." },
            { icon: "activity", title: "Unattended Watchdog Resilience", desc: "Automatic hardware reset triggers upon controller fault or Wi-Fi connection timeout." },
        ],
        pipeline: [
            "Sensor Bus Polling",
            "ADC Calibration & Filter",
            "Embedded Setpoint Rule Engine",
            "Relay & PWM Actuation",
            "MQTT Telemetry Stream",
            "Watchdog Auto-Recovery",
        ],
        pipelineLabel: "Sensor & Control Loop",
        architecture: [
            { layer: "Sensor Array", tech: "DHT22 (Temp/Humidity), MQ-135 (Air Quality), PIR (Motion)" },
            { layer: "Embedded Controller", tech: "ESP32 Microcontroller (C++ / FreeRTOS)" },
            { layer: "Power & Actuation", tech: "Optocoupler Relays + PWM Fan & Light Drivers" },
            { layer: "Communication Protocol", tech: "Lightweight MQTT over 802.11 b/g/n Wi-Fi" },
        ],
        architectureLabel: "Hardware & Embedded Subsystems",
        problem: "Off-grid shelters need constant manual monitoring of temperature, air quality and resource levels — impractical without automation.",
        solution: "A sensor network feeding a central ESP32 controller that automates ventilation, lighting and resource alerts via an edge setpoint rule engine — designed to run completely unattended.",
        impact: "The controller can respond to environmental changes locally when the monitoring dashboard is offline.",
        stack: ["ESP32", "IoT Sensors", "C++", "MQTT", "FreeRTOS", "Automation"],
        tags: ["IoT", "Embedded Systems", "ESP32", "MQTT", "FreeRTOS", "Automation", "Hardware"],
        lessons: "Reliability engineering: when there's no user to press retry, every failure path needs an automated hardware-level answer.",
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
            { name: "Angular", level: 3, projects: ["eventhub"] },
            { name: "Next.js", level: 4, projects: ["ergrid"] },
            { name: "React", level: 4, projects: ["ergrid", "sentinelai"] },
            { name: "Flutter", level: 3, projects: ["nevark-logistics"] },
            { name: "Tailwind CSS", level: 4, projects: ["ergrid", "sentinelai"] },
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
        summary: "Built two production Flutter applications (Agency & Driver) for a logistics management platform — covering consignment lifecycle, fleet management, live GPS tracking, and driver coordination.",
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

export const heroStats = [
    { value: String(projects.length), label: "Case studies", detail: "web, mobile and hardware" },
    { value: "2", label: "Flutter apps", detail: "built at Nevark" },
] as const;

export const sections = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "about", label: "About" },
    { id: "achievements", label: "Achievements" },
    { id: "opensource", label: "Open Source" },
    { id: "contact", label: "Contact" },
] as const;
