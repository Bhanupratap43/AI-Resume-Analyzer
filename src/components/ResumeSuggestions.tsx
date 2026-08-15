import React from "react";
import { Lightbulb, CheckCircle2 } from "lucide-react";

interface ResumeSuggestionsProps {
  suggestions: string[];
}

export const ResumeSuggestions: React.FC<ResumeSuggestionsProps> = ({ suggestions }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            Strategic Resume Tweaks
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
            Resume Improvement Suggestions
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Tactical modifications to boost recruiter readability, highlight engineering depth, and remove noise.
          </p>
        </div>
      </div>

      {/* Grid of suggestions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((suggestion, idx) => (
          <div
            key={idx}
            className="bg-slate-800/40 border border-slate-800 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-700 transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
              {idx + 1}
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {suggestion}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
