import React, { useEffect, useState } from "react";
import { Sparkles, FileSearch, GitCompare, Lightbulb, CheckCircle2 } from "lucide-react";

interface LoadingAnalysisProps {
  isLoading: boolean;
}

const STAGES = [
  {
    title: "Analyzing your resume...",
    subtitle: "Parsing document structure, layout, and multimodal tokens with Gemini 3.7",
    icon: FileSearch,
  },
  {
    title: "Extracting resume information...",
    subtitle: "Identifying technical skills, degree credentials, project implementations, and experience",
    icon: Sparkles,
  },
  {
    title: "Comparing skills with job requirements...",
    subtitle: "Calculating matching skills, gap disparities, project relevance, and keyword density",
    icon: GitCompare,
  },
  {
    title: "Generating recommendations...",
    subtitle: "Formulating ATS enhancements, high-impact bullet points, and personalized roadmap",
    icon: Lightbulb,
  },
];

export const LoadingAnalysis: React.FC<LoadingAnalysisProps> = ({ isLoading }) => {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    if (!isLoading) {
      setCurrentStage(0);
      setProgress(15);
      return;
    }

    // Step 1: 0 to 1.8s
    const t1 = setTimeout(() => {
      setCurrentStage(1);
      setProgress(40);
    }, 1800);

    // Step 2: 1.8s to 3.8s
    const t2 = setTimeout(() => {
      setCurrentStage(2);
      setProgress(70);
    }, 3800);

    // Step 3: 3.8s to 6.0s
    const t3 = setTimeout(() => {
      setCurrentStage(3);
      setProgress(90);
    }, 5800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isLoading]);

  if (!isLoading) return null;

  const ActiveIcon = STAGES[currentStage].icon;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 shadow-xl my-8 text-center max-w-2xl mx-auto relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Icon Ring */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 animate-bounce">
            <ActiveIcon className="w-9 h-9 animate-pulse" />
          </div>
          <div className="absolute -inset-2 rounded-3xl border-2 border-blue-500/30 animate-spin" style={{ animationDuration: "6s" }} />
        </div>

        {/* Dynamic Titles */}
        <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-2 transition-all duration-300">
          {STAGES[currentStage].title}
        </h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-6 transition-all duration-300">
          {STAGES[currentStage].subtitle}
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-md bg-slate-800 h-2.5 rounded-full overflow-hidden mb-6 p-0.5 border border-slate-700">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 rounded-full transition-all duration-700 ease-out shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full max-w-lg text-left">
          {STAGES.map((stage, idx) => {
            const isDone = currentStage > idx;
            const isActive = currentStage === idx;
            return (
              <div
                key={idx}
                className={`p-2.5 rounded-xl border text-xs transition-all ${
                  isActive
                    ? "bg-blue-950/40 border-blue-500/50 text-blue-300 font-semibold shadow-sm"
                    : isDone
                    ? "bg-slate-800/40 border-slate-700/50 text-slate-400"
                    : "bg-slate-900/40 border-slate-800/50 text-slate-600"
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  {isDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : isActive ? (
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-700" />
                  )}
                  <span className="truncate">Step {idx + 1}</span>
                </div>
                <div className="text-[11px] font-normal truncate opacity-80">
                  {stage.title.split(" ")[0]}...
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-[11px] text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Processing with Google Gemini 3.7 Flash Multimodal API</span>
        </div>
      </div>
    </div>
  );
};
