# SentinelAI Project Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add SentinelAI to the portfolio's project catalog as a top featured project (`002`), rebalance bento grid layout classes across all 7 projects to ensure a gapless 4×4 grid, and wire up `sentinelai` into the interactive Skills ecosystem graph.

**Architecture:** Single source of truth in `lib/data.ts` feeding `Projects.tsx`, `ProjectCard.tsx`, `ProjectCaseStudy.tsx`, and `Skills.tsx`. All project metadata, case-study narratives, metrics, and skill-to-project mappings are defined strictly in `lib/data.ts`.

**Tech Stack:** Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, Framer Motion.

## Global Constraints

- Preserve all existing project fields and typing adhering strictly to `Project` and `SkillDomain` interfaces in `lib/data.ts`.
- The category for SentinelAI must be verbatim `"Cyber Security · AI/ML"`.
- Grid must maintain 16 total column-row units in a 4-column layout (`md:grid-cols-4`) without layout shifts or gaps.
- Full type safety check (`npx tsc --noEmit` and `npm run build`) must pass with 0 errors.

---

### Task 1: Add SentinelAI & Rebalance Bento Grid in `lib/data.ts`

**Files:**
- Modify: `lib/data.ts:116-250`

**Interfaces:**
- Produces: `projects: Project[]` containing 7 projects, with `sentinelai` at index `002` and re-indexed `001`–`007`.

- [ ] **Step 1: Inspect existing project list in `lib/data.ts`**

Check exact structure and line numbers of `projects` array.

- [ ] **Step 2: Update `projects` array in `lib/data.ts`**

Insert `sentinelai` as `002`, re-index subsequent projects `003` through `007`, and adjust `className` for `prosthetic-arm` and `smart-shelter` to `"md:col-span-2 md:row-span-1"`.

```typescript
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
```

- [ ] **Step 3: Run TypeScript compiler check**

Run: `npx tsc --noEmit`
Expected: 0 errors

- [ ] **Step 4: Commit changes**

```bash
git add lib/data.ts
git commit -m "feat: add SentinelAI project entry and rebalance bento grid"
```

---

### Task 2: Link SentinelAI in `skillDomains`

**Files:**
- Modify: `lib/data.ts:271-344`

**Interfaces:**
- Consumes: `"sentinelai"` from Task 1.
- Produces: Updated `skillDomains: SkillDomain[]` mapping `"sentinelai"` to relevant skills.

- [ ] **Step 1: Update skills entries in `lib/data.ts`**

In `skillDomains`:
- `languages`: Add `"sentinelai"` to `Python` projects list (`projects: ["sentinelai"]`).
- `frontend`: Add `"sentinelai"` to `React` (`projects: ["ergrid", "eventhub", "sentinelai"]`) and `Tailwind CSS`.
- `backend`: Add `"sentinelai"` to `Node.js`, `Express`, `MongoDB`, and `REST APIs`.
- `systems`: Add `"sentinelai"` to `Machine Learning` (`projects: ["sentinelai"]`, remove `learning: true`) and `Cybersecurity` (`projects: ["sentinelai"]`, remove `learning: true`).
- `design`: Add `"sentinelai"` to `Git / GitHub` (`projects: ["ergrid", "eventhub", "proposition-calculator", "sentinelai"]`).

- [ ] **Step 2: Run TypeScript compiler check**

Run: `npx tsc --noEmit`
Expected: 0 errors

- [ ] **Step 3: Commit changes**

```bash
git add lib/data.ts
git commit -m "feat: link SentinelAI across Python, ML, Cybersecurity, and full-stack skills"
```

---

### Task 3: Build & Verification

**Files:**
- Test: Build output and lint check across entire Next.js application.

- [ ] **Step 1: Run linter**

Run: `npm run lint`
Expected: No lint errors

- [ ] **Step 2: Run Next.js production build**

Run: `npm run build`
Expected: Build successfully completes with 0 errors and generates all static pages.
