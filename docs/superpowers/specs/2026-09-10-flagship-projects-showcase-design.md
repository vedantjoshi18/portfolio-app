# Flagship Projects Showcase & Enriched Engineering Breakdown Design Spec

**Date:** 2026-09-10  
**Status:** In Review  
**Target:** `portfolio-app` (`lib/data.ts`, `components/sections/Projects.tsx`, `components/ui/FlagshipShowcase.tsx`, `components/ui/OtherProjectCard.tsx`, `components/ui/ProjectCaseStudy.tsx`)  
**Reference:** [https://portfolio-tamil-taupe.vercel.app/](https://portfolio-tamil-taupe.vercel.app/)

---

## 1. Executive Summary & Purpose

Transform the Projects section of the portfolio app to establish **ERGrid** and **SentinelAI** as primary flagship systems, while significantly upgrading the technical explanation for all other projects. 

Drawing reference from the reference portfolio:
1. **Flagship Showcase**: Feature ERGrid and SentinelAI through an interactive tabbed hero showcase containing taglines, deep technical overviews, 6 domain highlight cards with icons, an interactive collapsible pipeline flow, and an interactive collapsible architecture stack.
2. **Comprehensive Engineering Breakdown**: Upgrade all 5 secondary projects (EventHub, Nevark Logistics, Proposition Calculator, Prosthetic Arm, Smart Shelter) with structured technical data: key capabilities, pipeline/control loops, architecture/subsystems, and metrics.
3. **Hardware Re-framing**: Reframe the hardware projects (Prosthetic Arm and Smart Shelter) specifically around physical prototyping, bio-sensors, signal conditioning, mechanical actuation, and embedded control loops rather than generic software pipelines.
4. **Unified Deep-Dive Modal**: Enrich the case-study modal for all 7 projects with Problem-Solution-Impact chapters, Key Features checklists, Architecture & Pipeline panels, metrics, and engineering takeaways.

---

## 2. Data Model Specification (`lib/data.ts`)

### 2.1 Interface Definition

```typescript
export interface HighlightItem {
    title: string;
    desc: string;
    icon: "shield" | "brain" | "cpu" | "layers" | "git-branch" | "sparkles" | "activity" | "map-pin" | "clock" | "code" | "database" | "radio" | "wrench";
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
    image: string;
    summary: string;
    longDescription: string;
    keyFeatures: string[];
    highlights: HighlightItem[];
    pipeline: string[];
    pipelineLabel?: string; // e.g. "AI / ML Pipeline", "Data Pipeline", "Signal & Actuation Flow"
    architecture: ArchitectureLayer[];
    architectureLabel?: string; // e.g. "Architecture", "Hardware & Subsystems"
    problem: string;
    solution: string;
    impact: string;
    metrics: { value: string; label: string }[];
    stack: string[];
    tags: string[];
    lessons: string;
    links: { github?: string; live?: string };
    featured: boolean;
    flagship?: boolean; // true for ERGrid & SentinelAI
    className?: string;
}
```

### 2.2 Complete Project Content Definitions

#### 001 · ERGrid (Flagship)
- **Title**: ERGrid
- **Tagline**: "City-wide real-time healthcare & emergency dispatch intelligence network"
- **Category**: Full-Stack · Real-Time · Healthcare
- **Key Features**:
  - Live multi-actor synchronization across 5 role-based dashboards (Dispatcher, Triage, Ambulance, Blood Bank, Admin).
  - Dynamic clinical routing engine evaluating ER/ICU capacity, specialist on-call presence, and blood inventory.
  - Turn-by-turn emergency vehicle navigation and live ETA calculation powered by OSRM street network engine.
  - Low-latency bi-directional event streaming using Socket.IO WebSockets.
  - Structured hospital triage intake and digital handoff protocols eliminating diversion delays.
- **Highlights**:
  - `activity` · *Real-Time City Network*: Bi-directional Socket.IO telemetry connecting dispatchers, ambulances, and hospitals.
  - `brain` · *Intelligent Clinical Routing*: Multi-factor algorithm scoring clinical suitability within <100ms.
  - `map-pin` · *OSRM Street Routing*: Turn-by-turn emergency navigation with real-world road network topologies.
  - `layers` · *5 Role-Specific Dashboards*: Purpose-built operational views for doctors, dispatchers, drivers, and admins.
  - `database` · *Live Resource Monitoring*: Real-time tracking of blood products, oxygen, and ICU bed availability.
  - `shield` · *Resilient Failover*: Fallback offline-ready state caching for intermittent network zones.
- **Pipeline** (*"Emergency Response Pipeline"*):
  `["Emergency Call Intake", "Triage Assessment", "Network Telemetry Ingestion", "Clinical Suitability Algorithm", "OSRM Route Optimization", "Hospital Allocation", "Live In-Transit Telemetry", "ER Handoff Protocol"]`
- **Architecture** (*"System Architecture"*):
  - Client Dashboards: `Next.js 15 + React 19 + Tailwind CSS`
  - Real-Time Gateway: `Node.js + Socket.IO WebSockets`
  - Routing Engine: `OSRM (Open Source Routing Machine)`
  - Business & Clinical Logic: `TypeScript REST API`
  - Data Layer: `PostgreSQL + Prisma ORM`
  - Infrastructure: `Docker Containerization`

#### 002 · SentinelAI (Flagship)
- **Title**: SentinelAI
- **Tagline**: "Portfolio-grade hybrid WAF, NLP threat detection & behavioral anomaly engine"
- **Category**: Cyber Security · AI/ML
- **Key Features**:
  - Multi-tier defense-in-depth pipeline combining deterministic signatures with machine learning.
  - Character-level n-gram TF-IDF NLP classifier achieving 99.86% accuracy across SQLi, XSS, and path traversal.
  - Sliding-window Isolation Forest behavioral anomaly detection with ultra-low 6.34 µs inference latency.
  - Mathematically enforced non-dilution risk floor guaranteeing immediate HTTP 403 blocks on confirmed exploits.
  - Real-time dark cyber SOC dashboard with automated incident triage and metrics visualization.
  - Interactive Threat Sandbox allowing live adversarial payload evaluation and confidence inspection.
- **Highlights**:
  - `brain` · *Character-Level TF-IDF NLP*: 99.86% accuracy classifying complex and polyglot attack payloads.
  - `cpu` · *Ultra-Fast Anomaly Detection*: 6.34 µs Isolation Forest inference for behavioral anomaly scoring.
  - `shield` · *Non-Dilution Risk Floor*: High-confidence threat signals mathematically override benign background noise.
  - `code` · *24 Deterministic Signatures*: Compiled regex rules for sub-millisecond pattern matching.
  - `activity` · *Dark Cyber SOC Dashboard*: Real-time threat telemetry, automated incident triage, and forensic views.
  - `sparkles` · *159/159 Test Verification*: 100% passing automated test suite across all Dockerized microservices.
- **Pipeline** (*"Detection & Mitigation Pipeline"*):
  `["HTTP Request Ingestion", "Deterministic Regex WAF", "Character n-gram Vectorizer", "TF-IDF NLP Classifier", "Behavioral Isolation Forest", "Non-Dilution Risk Scoring", "Policy Enforcement (Allow/Block)", "SOC Incident Telemetry"]`
- **Architecture** (*"Detection Architecture"*):
  - SOC Dashboard & Sandbox: `React 18 + Tailwind CSS + Vite`
  - API Gateway: `FastAPI + Pydantic`
  - Deterministic Defense: `Compiled Regex Engine (24 Signatures)`
  - NLP Machine Learning: `scikit-learn TF-IDF Classifier`
  - Anomaly Detection: `Isolation Forest (6.34 µs inference)`
  - Telemetry & Storage: `MongoDB + Express Service`
  - Deployment: `Dockerized Microservices`

#### 003 · EventHub
- **Title**: EventHub
- **Tagline**: "Unified university event lifecycle, ticketing & live student communication platform"
- **Category**: Full-Stack Platform
- **Key Features**:
  - Consolidated event discovery, registration, and attendance tracking into a single platform.
  - QR-code dynamic ticket generation and gate-check scanner eliminating manual paper logs.
  - Real-time organizer-to-student announcements and emergency broadcast messaging.
  - Role-based authorization separating student attendees, club organizers, and faculty supervisors.
- **Highlights**:
  - `layers` · *Multi-Role Portals*: Dedicated interfaces for organizers, attendees, and administrators.
  - `activity` · *Live Announcements*: Instant push notifications and event broadcast alerts.
  - `shield` · *JWT Role-Based Access*: Granular permissions for event approvals and ticket validations.
  - `database` · *Relational Event Modeling*: Scalable schema for RSVP waitlists and capacity caps.
- **Pipeline** (*"Event Lifecycle Pipeline"*):
  `["Event Creation & Approval", "Student Discovery & RSVP", "QR Ticket Issuance", "Live Broadcasts", "Fast Gate Check-in", "Post-Event Analytics"]`
- **Architecture** (*"System Architecture"*):
  - Client Interface: `Next.js + React + Tailwind CSS`
  - Backend API: `Node.js + RESTful Endpoints`
  - Authentication: `Role-Based JWT & Sessions`
  - Database: `MongoDB + Mongoose ODM`

#### 004 · Nevark Logistics
- **Title**: Nevark Logistics
- **Tagline**: "Mobile-first fleet dispatch, consignment tracking & driver coordination platform"
- **Category**: Mobile · Flutter · Internship
- **Key Features**:
  - Shipped two complete mobile applications (Agency Admin & Driver) across 15+ screens in 30 days.
  - Real-time GPS vehicle tracking with Google Maps integration and WebSocket-ready state.
  - Hierarchical vehicle taxonomy (Category &rarr; OEM &rarr; Series &rarr; Model &rarr; Variant) eliminating manual input errors.
  - Strict form validation, OTP authentication flows, and role-based route guards.
- **Highlights**:
  - `map-pin` · *Live GPS Telemetry*: Google Maps SDK integration for live truck tracking and ETA calculation.
  - `layers` · *2 Dedicated Mobile Frontends*: Full workflows for Agency operators and on-road Drivers.
  - `database` · *Hierarchical Fleet Taxonomy*: Structured data models replacing error-prone free-text entry.
  - `shield` · *Secure Driver Auth*: OTP verification, JWT session tokens, and route protection.
- **Pipeline** (*"Consignment Tracking Pipeline"*):
  `["Consignment Ingestion", "Fleet Allocation", "Driver Assignment", "Live GPS Telemetry Stream", "Waypoint Verification", "Proof of Delivery"]`
- **Architecture** (*"Mobile & Cloud Architecture"*):
  - Mobile Applications: `Flutter + Dart (Provider & GoRouter)`
  - Location Services: `Google Maps SDK + Geolocator`
  - Real-Time Telemetry: `WebSocket-Ready Transport`
  - Backend Integration: `REST APIs + JWT Auth on AWS EC2`

#### 005 · Proposition Calculator
- **Title**: Proposition Calculator
- **Tagline**: "Abstract syntax tree evaluation engine for discrete logic & boolean algebra"
- **Category**: Logic · Developer Tool
- **Key Features**:
  - Custom lexical tokenizer and recursive descent parser for complex propositional logic expressions.
  - Automated truth table generator supporting arbitrary combinations of logical variables and connectives.
  - Logical equivalence verifier validating statements via identity rules and truth values.
  - Step-by-step boolean algebraic simplification showing applied identities (De Morgan's, Distributive, etc.).
- **Highlights**:
  - `code` · *Recursive Descent Parser*: Lexical analyzer translating string formulas into abstract syntax trees.
  - `cpu` · *AST Evaluation Engine*: Fast recursive traversal for truth-value resolution.
  - `sparkles` · *Step-by-Step Proofs*: Generates readable derivation steps for boolean simplification.
  - `layers` · *Interactive Playground*: Immediate visual feedback as expressions are typed.
- **Pipeline** (*"Logic Evaluation Pipeline"*):
  `["Formula String Input", "Lexical Tokenization", "Recursive Descent AST Parsing", "Truth Table Generation", "Identity Law Simplification", "Step-by-Step Proof Output"]`
- **Architecture** (*"Parser & Evaluation Architecture"*):
  - Interactive UI: `JavaScript + Semantic HTML5 / CSS3`
  - Lexical Analyzer: `Regex DFA Tokenizer`
  - Syntax Parser: `Recursive Descent AST Generator`
  - Evaluation Engine: `Boolean Algebraic Transformation Rules`

#### 006 · Prosthetic Arm (Hardware Reframed)
- **Title**: Prosthetic Arm
- **Tagline**: "Affordable 3D-printed bionic arm powered by surface EMG bio-signal processing"
- **Category**: Robotics · Hardware
- **Key Features**:
  - Differential surface EMG bio-electrode sensing capturing forearm muscle action potentials.
  - Analog signal conditioning pipeline: bandpass filtering, full-wave rectification, and envelope detection.
  - Dynamic user-calibration thresholding adapting to muscle fatigue and skin impedance variations.
  - High-torque servo motor tendon actuation reproducing anthropomorphic finger flexion and grip poses.
  - Custom 3D CAD modeling (Fusion 360) and PLA/PETG additive manufacturing optimized for strength-to-weight ratio.
- **Highlights**:
  - `activity` · *Surface EMG Bio-Sensing*: Non-invasive electrode array detecting intentional muscle contraction.
  - `cpu` · *Analog Envelope Filtration*: Rectification and smoothing stages converting microvolt impulses to clean signals.
  - `wrench` · *Tendon-Driven Mechanics*: Servo-pulled synthetic tendons delivering reliable multi-finger grasp forces.
  - `sparkles` · *In-House Additive Prototyping*: Ergonomic forearm chassis and modular finger joints fabricated via 3D printing.
- **Pipeline** (*"Signal & Actuation Flow"*):
  `["Surface EMG Bio-Signal", "Analog Envelope Filtration", "ADC Peak Sampling", "Dynamic Threshold Trigger", "PWM Pulse-Width Modulation", "Tendon-Driven Finger Flexion"]`
- **Architecture** (*"Hardware Subsystems"*):
  - Bio-Sensing Subsystem: `Differential Surface EMG Electrodes`
  - Signal Conditioning: `Hardware Bandpass & Rectification Circuitry`
  - Embedded Controller: `Arduino (Embedded C++ / Interrupt Timers)`
  - Mechanical Actuation: `High-Torque Metal-Gear Servos & Tendons`
  - Physical Chassis: `Parametric CAD (Fusion 360) & PLA 3D Printing`

#### 007 · Smart Shelter (Hardware Reframed)
- **Title**: Smart Shelter
- **Tagline**: "Autonomous IoT micro-environment monitoring & automated climate response system"
- **Category**: IoT · Automation
- **Key Features**:
  - Multi-sensor environmental telemetry bus monitoring ambient temperature, relative humidity, air quality, and motion.
  - Autonomous closed-loop edge climate control regulating exhaust ventilation, cooling, and air filtration without cloud dependency.
  - Optocoupler-isolated relay module protecting low-voltage embedded logic from high-current AC/DC appliance circuits.
  - Lightweight MQTT messaging protocol over Wi-Fi streaming live telemetry packets to remote dashboard.
  - Hardware watchdog timer and automated exception recovery guaranteeing 24/7 unattended reliability.
- **Highlights**:
  - `radio` · *Multi-Sensor Environment Array*: Continuous sampling from DHT22, MQ-135 gas sensor, and PIR presence sensors.
  - `cpu` · *Edge Control Logic*: Autonomous threshold-based regulation running directly on the microcontroller.
  - `wrench` · *Isolated Relay Actuation*: Galvanically isolated switching for ventilation fans, pumps, and illumination.
  - `activity` · *Unattended Watchdog Resilience*: Automatic hardware reset triggers upon fault or connection timeout.
- **Pipeline** (*"Sensor & Control Loop"*):
  `["Sensor Bus Polling", "ADC Calibration & Filter", "Embedded Setpoint Rule Engine", "Relay & PWM Actuation", "MQTT Telemetry Stream", "Watchdog Auto-Recovery"]`
- **Architecture** (*"Hardware & Embedded Subsystems"*):
  - Sensor Array: `DHT22 (Temp/Humidity), MQ-135 (Air Quality), PIR (Motion)`
  - Embedded Controller: `ESP32 Microcontroller (C++ / FreeRTOS)`
  - Power & Actuation: `Optocoupler Relays + PWM Fan & Light Drivers`
  - Communication Protocol: `Lightweight MQTT over 802.11 b/g/n Wi-Fi`

---

## 3. Component Architecture & UI Hierarchy

### 3.1 `components/ui/FlagshipShowcase.tsx`
- **State**: `activeTab: "ergrid" | "sentinelai"` (default `"ergrid"`).
- **Tab Bar**: Floating pill switcher:
  - `001 · ERGrid (Healthcare Intelligence)`
  - `002 · SentinelAI (AI & Cybersecurity)`
  - Animated indicator pill using Framer Motion `layoutId="activeFlagshipTab"`.
- **Hero Showcase Card**:
  - Top telemetry bar: Number (`001`), glowing `"FLAGSHIP PROJECT"` badge, Category badge, Year.
  - Display Title and Tagline.
  - Comprehensive Long Description.
  - **6 Technical Highlights**: Grid with domain icons, titles, and explanations.
  - **Collapsible Technical Deep-Dive Panels**:
    - **Pipeline Panel**: Sequential numbered steps with connecting arrows and hover effects.
    - **Architecture Panel**: Layer-by-layer stacked table/card with layer name and technologies.
  - **Footer Actions**:
    - `"View Case Study"` (triggers `onOpen(project)`).
    - `"View on GitHub"` (external link).
    - `"Live Demo"` (if available).

### 3.2 `components/ui/OtherProjectCard.tsx`
- **Layout**: 2 columns on desktop (`md:grid-cols-2`), 1 column on mobile.
- **Contents**:
  - Large monospace index (`003`, `004`...) with accent hover color.
  - Category badge and Year.
  - Title and Tagline.
  - Description.
  - Key capability bullet points (2–3 items).
  - Tech pills (first 5 + `+N more`).
  - Action buttons: `"Case Study"`, `"GitHub"`, `"Live Demo"`.

### 3.3 `components/sections/Projects.tsx`
- Section Heading: `02 · Selected work` | *"Featured Systems & Engineering Builds."*
- Renders `<FlagshipShowcase />` for ERGrid and SentinelAI.
- Sub-header: *"Other Engineering Builds · 05"*.
- Renders 2-column grid with `<OtherProjectCard />` for the remaining 5 projects.
- Shared `<ProjectCaseStudy />` modal controlled by `selectedProject`.

### 3.4 `components/ui/ProjectCaseStudy.tsx`
- Full overlay case study modal enriched with:
  - Header visual + category + title + tagline.
  - Long Description / Overview.
  - **Problem &rarr; Solution &rarr; Impact** (3 chapters).
  - **Key Features Checklist** (2-column grid with checkmark icons).
  - **Interactive Architecture & Pipeline Flow** (renders the project's exact pipeline and layer stack).
  - **Metrics Bar**.
  - **Engineering Lessons Learned**.
  - **Action Links** (GitHub and Live Demo).

---

## 4. Verification & Testing Plan

1. **TypeScript & Static Analysis**: Run `npm run build` or `npx tsc --noEmit` to verify all schema updates and component types.
2. **Interactive UI Verification**:
   - Flagship tab switching between ERGrid and SentinelAI with smooth layout animations.
   - Accordion collapse/expand for Pipeline and Architecture panels in both Flagship and Case Study modals.
   - Case Study modal opening and displaying full data for all 7 projects.
   - External links (GitHub, live demo) open in new tabs with `rel="noopener noreferrer"`.
3. **Responsive Testing**: Verify mobile (<768px), tablet (768px–1024px), and desktop (>1024px) viewport layouts.
