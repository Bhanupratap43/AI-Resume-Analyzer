# 🚀 AI Resume Analyzer & ATS Benchmark Engine

An AI-powered, full-stack web application designed for Computer Science & Engineering (CSE) freshers and software engineers to analyze resumes against target job postings using Google's **Gemini 3.7 Flash** multimodal API.

---

## 📌 1. Project Overview & Problem Statement

### The Problem
Entry-level developers and engineering freshers frequently struggle to pass automated Applicant Tracking Systems (ATS) and recruiter screenings. Key obstacles include:
- Unclear technical skill overlap with job descriptions.
- Passive, vague resume bullet points lacking quantifiable engineering scope.
- Sub-optimal ATS formatting and missing technical keywords.
- Lack of targeted feedback on how to bridge specific project or skill deficiencies.

### The Solution
The **AI Resume Analyzer** evaluates a candidate's resume (PDF or structured text) directly against any real-world Job Description:
- Extracts genuine skills, education, projects, and achievements using Gemini's native PDF document understanding.
- Computes weighted, evidence-based match scores across 6 dimensions.
- Identifies matching, missing, and weakly demonstrated skills.
- Performs project relevance scoring and delivers non-hallucinated bullet point rewrites.
- Generates a personalized upskilling roadmap with concrete beginner project ideas.
- Provides realistic ATS readability estimations and strategic recommendations.

---

## ✨ 2. Key Features

1. **Multimodal PDF Processing:** Ingests PDF documents directly through Gemini 3.7's multimodal pipeline.
2. **Detailed Match Scoring (0–100):**
   - Overall Match Score
   - Technical Skills Match
   - Practical Project Relevance
   - Education Alignment
   - Experience Match
   - Semantic Keyword Coverage
3. **Skill Matrix Categorization:**
   - *Skills You Have* (with resume evidence)
   - *Missing Skills* (required by JD but absent)
   - *Weak Skills* (listed but lacking demonstrable project depth)
4. **Project Relevance Evaluation:** Detailed breakdown of relevance score, matching tech stack, alignment explanation, and tactical improvement suggestions.
5. **AI-Generated Bullet Point Enhancements:** Upgrades weak phrasing into strong, active engineering verbs without fabricating false facts or artificial metrics.
6. **Actionable Learning Roadmap:** Prioritized upskilling steps with beginner learning objectives and hands-on portfolio project ideas.
7. **ATS Compatibility Analysis:** Keyword coverage percentage, formatting risks, and clear estimation disclaimers.
8. **Export & Sharing Options:** 1-Click JSON export, Markdown summary copying, and print-ready PDF styling.
9. **Instant Test Profiles:** Pre-loaded sample CSE fresher resumes (Full-Stack MERN, Java Spring Boot, Python AI/Data).

---

## 🛠️ 3. Technology Stack

- **Backend / Runtime:** Node.js, Express.js, TypeScript, TSX
- **AI Model & SDK:** `@google/genai` (v2.4.0), Model: `gemini-3.7-flash`
- **Frontend:** React 19, Tailwind CSS v4, Lucide Icons, Canvas Confetti
- **Build System:** Vite 6, esbuild

---

## 🏛️ 4. System Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                      Client Browser                         │
│  - Drag-and-Drop PDF Upload / Text Input                    │
│  - Job Description Workstation                              │
│  - Interactive Dashboard, Score Gauges, Roadmap             │
└──────────────────────────────┬──────────────────────────────┘
                               │ POST /api/analyze (JSON + Base64 PDF)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                   Express.js Backend Server                 │
│  - Reads process.env.GEMINI_API_KEY securely                │
│  - Constructs Multimodal Content Parts (application/pdf)    │
│  - Applies System Grounding Instructions                    │
│  - Enforces Strict responseSchema (Type.OBJECT)             │
└──────────────────────────────┬──────────────────────────────┘
                               │ @google/genai SDK
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    Google Gemini 3.7 Flash                  │
│  - Multimodal Document Understanding                        │
│  - Zero-Hallucination Evidence Extraction                   │
│  - Deterministic JSON Output                                │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 5. How Gemini AI is Used & Prompt Engineering

### Server-Side Initialization
```typescript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: { "User-Agent": "aistudio-build" },
  },
});
```

### Multimodal Payload Formation
```typescript
const parts = [
  {
    inlineData: {
      mimeType: "application/pdf",
      data: base64PdfString,
    },
  },
  {
    text: buildAnalysisUserPrompt(jobDescription),
  },
];

const response = await ai.models.generateContent({
  model: "gemini-3.7-flash",
  contents: { parts },
  config: {
    systemInstruction: RESUME_ANALYZER_SYSTEM_INSTRUCTION,
    responseMimeType: "application/json",
    responseSchema: responseSchema,
    temperature: 0.2,
  },
});
```

### Prompt Engineering Guidelines
1. **Grounding & Zero-Hallucination:** The model is strictly instructed to extract only facts stated in the resume. It is explicitly prohibited from inventing companies, degrees, or achievements.
2. **Honest Bullet Optimization:** Bullet point rewrites emphasize architectural clarity and strong verbs rather than fabricating arbitrary business statistics.
3. **Structured JSON Output:** By enforcing a typed `responseSchema`, the model delivers consistent JSON without markdown artifacts.

---

## 💡 6. What I Learned (Portfolio Takeaways for CSE Freshers)

- **Generative AI & LLMs:** Understanding tokenization, multimodal embeddings, and temperature tuning for deterministic classification vs. creative tasks.
- **Gemini API Integration:** Hands-on experience with the latest `@google/genai` SDK, passing multimodal parts (PDF base64 streams) directly to Gemini 3.7 Flash.
- **Prompt Engineering:** Structuring system instructions with role-based personas, hard negative constraints, and schema enforcement.
- **Structured AI Output:** Utilizing `responseSchema` and `Type` enums for UI synchronization.
- **PDF & Document Parsing:** Managing client-side FileReader streams, base64 payload overhead, and server payload limits.
- **Full-Stack Security:** Protecting API credentials in backend environment variables and shielding client bundles from secret leaks.
- **Error Handling & Resilience:** Implementing defensive fallbacks for rate limits, malformed PDFs, and API timeouts.
- **Modern Web Development:** Building modular TypeScript components with Tailwind CSS and responsive design patterns.

---

## 💻 7. Installation & Local Setup

### Prerequisites
- Node.js (v18 or higher)
- npm
- Google Gemini API Key ([Get one here](https://aistudio.google.com/))

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/ai-resume-analyzer.git
   cd ai-resume-analyzer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for Production:**
   ```bash
   npm run build
   npm start
   ```

---

## 📂 8. Repository Structure

```text
ai-resume-analyzer/
├── server/
│   └── prompt.ts              # System prompts, integrity rules & prompt builders
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                 # Header navigation & controls
│   │   ├── ResumeUploader.tsx         # Drag & drop PDF uploader & sample selector
│   │   ├── JobDescriptionInput.tsx    # JD textarea & role presets
│   │   ├── LoadingAnalysis.tsx        # Multi-stage animated loading progress
│   │   ├── ScoreOverview.tsx          # Radial overall score & sub-score cards
│   │   ├── SkillsAnalysis.tsx         # Matching, missing & weak skills matrix
│   │   ├── ProjectAnalysis.tsx        # Project relevance & tech stack feedback
│   │   ├── AtsAnalysisCard.tsx        # ATS keyword coverage & formatting audit
│   │   ├── ResumeSuggestions.tsx      # Tactical resume tips
│   │   ├── BulletPointEnhancer.tsx    # Before/After bullet point rewrites
│   │   ├── LearningRoadmapCard.tsx    # Prioritized skill upskilling roadmap
│   │   ├── FinalRecommendationCard.tsx# Final verdict & export actions
│   │   └── PortfolioReadmeModal.tsx   # In-app architecture & portfolio viewer
│   ├── data/
│   │   └── samples.ts                 # Pre-configured fresher CSE resumes & JDs
│   ├── types.ts                       # Shared TypeScript interfaces & types
│   ├── App.tsx                        # Main state coordinator & view dashboard
│   ├── main.tsx                       # React application entrypoint
│   └── index.css                      # Tailwind styles & print stylesheet
├── server.ts                          # Express server & Gemini multimodal endpoint
├── package.json                       # Scripts and dependencies
├── tsconfig.json                      # TypeScript configuration
├── vite.config.ts                     # Vite build configuration
└── README.md                          # Full project documentation
```

---

## 🔮 9. Limitations & Future Roadmap

- **Multi-page PDF Chunking:** Implement token-aware streaming for 10+ page academic CVs.
- **LaTeX / Overleaf Template Exporter:** Generate downloadable `.tex` source files with applied bullet improvements.
- **Interview Question Generator:** Generate customized technical interview questions tailored to the candidate's specific weak skill areas.
- **Direct LinkedIn Job Import:** Pull real-time requirements directly from job posting URLs.

---

## 📜 10. License

MIT License. Designed with craftsmanship for Computer Science & Engineering students and job seekers.
