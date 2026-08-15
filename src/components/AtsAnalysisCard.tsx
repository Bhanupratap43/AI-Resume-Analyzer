import React from "react";
import { AtsAnalysis } from "../types";
import { ShieldAlert, CheckCircle2, AlertTriangle, Info, FileSearch } from "lucide-react";

interface AtsAnalysisCardProps {
  atsAnalysis: AtsAnalysis;
}

export const AtsAnalysisCard: React.FC<AtsAnalysisCardProps> = ({ atsAnalysis }) => {
  if (!atsAnalysis) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">
            <FileSearch className="w-3.5 h-3.5" />
            Applicant Tracking System Screening
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
            ATS Compatibility & Keyword Coverage
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Assessing machine readability, keyword matching density, and common resume parser risks.
          </p>
        </div>

        {/* Coverage Gauge Badge */}
        <div className="flex items-center gap-3 bg-slate-800/80 border border-slate-700 p-3 rounded-2xl">
          <div className="text-right">
            <div className="text-[11px] text-slate-400">Keyword Coverage</div>
            <div className="text-lg font-bold text-slate-100">
              {atsAnalysis.keywordCoverage}%
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">
            {atsAnalysis.keywordCoverage}%
          </div>
        </div>
      </div>

      {/* Issues vs Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Formatting / Parsing Concerns */}
        <div className="bg-slate-800/30 border border-amber-500/20 rounded-2xl p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-400 mb-3">
            <AlertTriangle className="w-4 h-4" />
            <span>Potential ATS Formatting Concerns</span>
          </div>
          <ul className="space-y-2.5">
            {atsAnalysis.issues.map((issue, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                <span className="leading-relaxed">{issue}</span>
              </li>
            ))}
            {atsAnalysis.issues.length === 0 && (
              <li className="text-xs text-slate-400 italic">No major formatting concerns detected.</li>
            )}
          </ul>
        </div>

        {/* Recommendations */}
        <div className="bg-slate-800/30 border border-emerald-500/20 rounded-2xl p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400 mb-3">
            <CheckCircle2 className="w-4 h-4" />
            <span>ATS Optimization Recommendations</span>
          </div>
          <ul className="space-y-2.5">
            {atsAnalysis.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                <span className="leading-relaxed">{rec}</span>
              </li>
            ))}
            {atsAnalysis.recommendations.length === 0 && (
              <li className="text-xs text-slate-400 italic">Resume adheres to standard ATS best practices.</li>
            )}
          </ul>
        </div>
      </div>

      {/* Disclaimer Banner */}
      <div className="bg-blue-950/20 border border-blue-500/20 rounded-xl p-3.5 flex items-start gap-3 text-xs text-blue-300">
        <Info className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-blue-200">Disclaimer:</strong>{" "}
          {atsAnalysis.disclaimer ||
            "This ATS analysis is an AI-based estimation based on industry resume parsing heuristics and semantic keyword density. It does not guarantee scoring by specific enterprise proprietary ATS screening platforms."}
        </p>
      </div>
    </div>
  );
};
