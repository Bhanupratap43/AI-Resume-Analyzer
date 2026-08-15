import React from "react";
import { X, BookOpen, Layers, ShieldCheck, Code, Sparkles, Terminal, CheckCircle2, Cpu } from "lucide-react";

interface PortfolioReadmeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PortfolioReadmeModal: React.FC<PortfolioReadmeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-100">
                AI Resume Analyzer • Portfolio & Architecture Documentation
              </h2>
              <p className="text-xs text-slate-400">
                CSE Fresher Portfolio Project • Multimodal Gemini 3.7 API
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-6 text-xs sm:text-sm leading-relaxed text-slate-300">
          {/* Overview */}
          <section className="bg-slate-800/40 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-base font-bold text-slate-100 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              1. Project Overview & Problem Statement
            </h3>
            <p className="mb-2">
              <strong>The Problem:</strong> Computer Science & Engineering (CSE) students and fresh graduates often struggle to understand why their resumes are filtered out by automated ATS scanners or fail to match job descriptions. Generic advice often misses specific technical discrepancies, project relevance gaps, and weak passive phrasing.
            </p>
            <p>
              <strong>The Solution:</strong> This <strong>AI Resume Analyzer</strong> allows candidates to upload their PDF resume alongside a target Job Description. Using Google's modern <strong>Gemini 3.7 Flash</strong> multimodal capabilities, the system accurately extracts candidate skills, benchmarks them against job criteria, calculates nuanced 0–100 match scores, identifies missing/weak competencies, suggests high-impact bullet point rewrites, and generates a personalized learning roadmap.
            </p>
          </section>

          {/* Architecture */}
          <section className="bg-slate-800/40 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              2. System Architecture & Multimodal Pipeline
            </h3>
            <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs text-emerald-300 border border-slate-800 mb-3 overflow-x-auto">
              [Client: Drag-and-Drop PDF + Job Description]
                      │ (Base64 PDF stream / JSON)
                      ▼
              [Express Backend: POST /api/analyze]
                      │ (Server-side key security: process.env.GEMINI_API_KEY)
                      ▼
              [@google/genai SDK: gemini-3.7-flash]
                      │ (Multimodal inlineData: mimeType='application/pdf')
                      │ (Structured responseSchema with strict JSON constraints)
                      ▼
              [Client Dashboard: Visual Match Scores, Skill Matrix, ATS Radar, Roadmap]
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-slate-300 text-xs">
              <li><strong>Secure Key Storage:</strong> All Gemini API calls execute server-side via Express routes (`/api/analyze`). The API key is never exposed to the client.</li>
              <li><strong>Multimodal Ingestion:</strong> The PDF binary is base64 encoded and directly ingested by Gemini's native PDF document reader, preserving formatting, table layouts, and section contexts.</li>
              <li><strong>Strict Structured JSON:</strong> Utilizes Gemini's `responseSchema` with typed objects for reliable, schema-validated responses without hallucinations.</li>
            </ul>
          </section>

          {/* What I Learned */}
          <section className="bg-slate-800/40 border border-blue-500/20 rounded-2xl p-5">
            <h3 className="text-base font-bold text-blue-400 mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              3. "What I Learned" (Portfolio Highlights for CSE Freshers)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">🤖 Generative AI & Gemini API</span>
                Mastered Google's latest `@google/genai` TypeScript SDK, multimodal content parts handling, and deterministic parameter tuning (`temperature: 0.2`).
              </div>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">🎯 Prompt Engineering & Grounding</span>
                Designed system prompts with strict grounding constraints to prevent hallucination of candidate experiences, degrees, or metrics.
              </div>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">📊 Structured JSON & Validation</span>
                Used `responseSchema` and `Type` enums to guarantee consistent machine-readable data structures for complex UI dashboards.
              </div>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">📄 Multimodal PDF Processing</span>
                Implemented client-side FileReader encoding with server-side inlineData transmission for direct document understanding.
              </div>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">🛡️ Full-Stack Security</span>
                Isolated API secrets in server-side environments and implemented robust payload limits and error recovery flows.
              </div>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <span className="font-bold text-slate-200 block mb-1">🎨 Modern UX & Accessibility</span>
                Designed high-contrast, responsive dashboards with progress indicators, ATS estimation disclaimers, and 1-click export tools.
              </div>
            </div>
          </section>

          {/* Prompt Engineering Approach */}
          <section className="bg-slate-800/40 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-base font-bold text-slate-100 mb-2 flex items-center gap-2">
              <Code className="w-4 h-4 text-purple-400" />
              4. Prompt Engineering Principles Applied
            </h3>
            <ul className="space-y-1.5 list-disc list-inside text-xs text-slate-300">
              <li><strong>Zero-Hallucination Mandate:</strong> Instructed the model to analyze strictly verifiable facts in the candidate resume and explicitly tag missing requirements.</li>
              <li><strong>Non-Fabricated Bullet Enhancement:</strong> AI rewrites focus on strong action verbs (e.g. *Architected, Engineered, Refactored*) and architectural specifics rather than inventing fake revenue or metric numbers.</li>
              <li><strong>Evidence Attribution:</strong> Each matched skill includes an evidence snippet pinpointing where in the resume it was verified.</li>
            </ul>
          </section>

          {/* Local Setup */}
          <section className="bg-slate-800/40 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-base font-bold text-slate-100 mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-amber-400" />
              5. Local Installation & Setup Instructions
            </h3>
            <pre className="bg-slate-950 p-3 rounded-xl font-mono text-xs text-slate-300 border border-slate-800 overflow-x-auto">
{`# 1. Clone repository
git clone https://github.com/yourusername/ai-resume-analyzer.git
cd ai-resume-analyzer

# 2. Install dependencies
npm install

# 3. Configure environment variable in .env
GEMINI_API_KEY=your_gemini_api_key_here

# 4. Run development server
npm run dev

# 5. Build for production
npm run build && npm start`}
            </pre>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors"
          >
            Close Documentation
          </button>
        </div>
      </div>
    </div>
  );
};
