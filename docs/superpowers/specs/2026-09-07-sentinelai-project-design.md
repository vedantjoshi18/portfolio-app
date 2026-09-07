# SentinelAI Project Integration Design Spec

**Date:** 2026-09-07  
**Status:** Approved  
**Target:** `portfolio-app` (`lib/data.ts`)

---

## 1. Executive Summary
Integrate **SentinelAI**—an AI-powered Application Security & Intrusion Detection Platform—into the portfolio app from GitHub (`https://github.com/vedantjoshi18/SentinelAI`). 

SentinelAI represents a core portfolio showcase uniting Vedant's major in Computer Science (AI/ML) with an honors specialization in Cybersecurity. It is integrated as the 2nd featured project, followed by balanced re-indexing of subsequent projects and deep linkage into the interactive Skills ecosystem graph.

---

## 2. Project Data Specification

### Data Model Entry (`lib/data.ts`)
```typescript
{
    id: "sentinelai",
    index: "002",
    title: "SentinelAI",
    category: "Cyber Security · AI/ML · AppSec",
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
}
```

---

## 3. Bento Grid Re-indexing & Layout Architecture

The projects grid in `components/sections/Projects.tsx` operates on a 4-column layout (`grid-cols-1 md:grid-cols-4 auto-rows-[300px]`). To ensure a 100% gapless bento grid across 4 rows (16 total grid units):

1. **`001` ERGrid**: `md:col-span-2 md:row-span-2` (Rows 1–2, Left)
2. **`002` SentinelAI**: `md:col-span-2 md:row-span-1` (Row 1, Right)
3. **`003` EventHub**: `md:col-span-2 md:row-span-1` (Row 2, Right)
4. **`004` Nevark Logistics**: `md:col-span-2 md:row-span-1` (Row 3, Left)
5. **`005` Proposition Calculator**: `md:col-span-2 md:row-span-1` (Row 3, Right)
6. **`006` Prosthetic Arm**: `md:col-span-2 md:row-span-1` (Row 4, Left)
7. **`007` Smart Shelter**: `md:col-span-2 md:row-span-1` (Row 4, Right)

---

## 4. Skills Ecosystem Integration

Update `skillDomains` in `lib/data.ts` to link `"sentinelai"` across relevant technical skills:

- **Languages**:
  - `Python`: `projects: ["sentinelai"]`
- **Frontend**:
  - `React`: `projects: ["ergrid", "eventhub", "sentinelai"]`
  - `Tailwind CSS`: `projects: ["ergrid", "eventhub", "sentinelai"]`
- **Backend & Data**:
  - `Node.js`: `projects: ["ergrid", "eventhub", "sentinelai"]`
  - `Express`: `projects: ["eventhub", "sentinelai"]`
  - `MongoDB`: `projects: ["eventhub", "sentinelai"]`
  - `REST APIs`: `projects: ["ergrid", "eventhub", "sentinelai"]`
- **Hardware & AI/ML**:
  - `Cybersecurity`: `projects: ["sentinelai"]`, `learning: false`
  - `Machine Learning`: `projects: ["sentinelai"]`, `learning: false`
- **Design & Tools**:
  - `Git / GitHub`: `projects: ["ergrid", "eventhub", "proposition-calculator", "sentinelai"]`

---

## 5. Verification Plan

1. **Static Analysis & Type Check**:
   - Run `npx tsc --noEmit` or `npm run build` to ensure type safety and schema alignment.
2. **UI & Layout Verification**:
   - Ensure the bento grid renders 7 cards cleanly with zero grid gaps or overlapping elements.
   - Verify that clicking `SentinelAI` opens the full case-study modal with complete metrics, problem/solution/impact, and GitHub link.
   - Verify that clicking "Cybersecurity", "Machine Learning", or "Python" in the Skills section references `SentinelAI`.
