import React, { useState } from "react";
import { CheckCircle, AlertTriangle, XCircle, Sparkles, Filter } from "lucide-react";
import { MatchingSkill, SkillGapItem } from "../types";

interface SkillsAnalysisProps {
  matchingSkills: (string | MatchingSkill)[];
  missingSkills: (string | SkillGapItem)[];
  weakSkills: (string | SkillGapItem)[];
}

export const SkillsAnalysis: React.FC<SkillsAnalysisProps> = ({
  matchingSkills,
  missingSkills,
  weakSkills,
}) => {
  const [filterTab, setFilterTab] = useState<"all" | "matching" | "missing" | "weak">("all");

  const normalizeSkill = (item: string | MatchingSkill | SkillGapItem) => {
    if (typeof item === "string") {
      return { name: item, category: "General", context: "", evidence: "" };
    }
    return {
      name: item.name,
      category: (item as any).category || "Technical",
      context: (item as any).context || "",
      evidence: (item as any).evidence || "",
      importance: (item as any).importance || "",
      status: (item as any).status || "",
    };
  };

  const parsedMatching = matchingSkills.map(normalizeSkill);
  const parsedMissing = missingSkills.map(normalizeSkill);
  const parsedWeak = weakSkills.map(normalizeSkill);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Skill Gap Matrix
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
            Skills Alignment & Breakdown
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Comparative analysis between skills declared in the resume and mandatory/preferred job specifications.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700 text-xs">
          <button
            type="button"
            onClick={() => setFilterTab("all")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filterTab === "all" ? "bg-blue-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All ({parsedMatching.length + parsedMissing.length + parsedWeak.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterTab("matching")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filterTab === "matching" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Matching ({parsedMatching.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterTab("missing")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filterTab === "missing" ? "bg-rose-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Missing ({parsedMissing.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterTab("weak")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filterTab === "weak" ? "bg-amber-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Weak ({parsedWeak.length})
          </button>
        </div>
      </div>

      {/* Grid of Categorized Skills */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. MATCHING SKILLS */}
        {(filterTab === "all" || filterTab === "matching") && (
          <div className="bg-slate-800/30 border border-emerald-500/20 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <h4 className="font-semibold text-sm text-slate-100">
                    Skills You Have
                  </h4>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  {parsedMatching.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {parsedMatching.map((skill, i) => (
                  <div
                    key={i}
                    className="group relative bg-emerald-950/30 hover:bg-emerald-900/40 border border-emerald-500/30 rounded-xl px-3 py-1.5 text-xs text-emerald-300 font-medium transition-all"
                  >
                    <span>{skill.name}</span>
                    {skill.evidence && (
                      <div className="hidden group-hover:block absolute bottom-full left-0 mb-1 z-20 w-48 p-2 rounded-lg bg-slate-950 border border-slate-700 text-[11px] text-slate-300 shadow-xl pointer-events-none">
                        <span className="text-emerald-400 font-semibold block mb-0.5">Evidence in Resume:</span>
                        {skill.evidence}
                      </div>
                    )}
                  </div>
                ))}
                {parsedMatching.length === 0 && (
                  <p className="text-xs text-slate-500 italic py-2">No matching skills identified.</p>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-emerald-400/80">
              ✓ Demonstrated in resume or projects
            </div>
          </div>
        )}

        {/* 2. MISSING SKILLS */}
        {(filterTab === "all" || filterTab === "missing") && (
          <div className="bg-slate-800/30 border border-rose-500/20 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                    <XCircle className="w-4 h-4" />
                  </div>
                  <h4 className="font-semibold text-sm text-slate-100">
                    Missing Skills
                  </h4>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold">
                  {parsedMissing.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {parsedMissing.map((skill, i) => (
                  <div
                    key={i}
                    className="bg-rose-950/30 hover:bg-rose-900/40 border border-rose-500/30 rounded-xl px-3 py-1.5 text-xs text-rose-300 font-medium transition-all"
                  >
                    <span>{skill.name}</span>
                    {skill.importance && (
                      <span className="ml-1.5 text-[10px] opacity-75 uppercase">
                        ({skill.importance})
                      </span>
                    )}
                  </div>
                ))}
                {parsedMissing.length === 0 && (
                  <p className="text-xs text-slate-500 italic py-2">No critical missing skills found.</p>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-rose-400/80">
              ⚠ Required in job posting but absent in resume
            </div>
          </div>
        )}

        {/* 3. WEAK SKILLS */}
        {(filterTab === "all" || filterTab === "weak") && (
          <div className="bg-slate-800/30 border border-amber-500/20 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <h4 className="font-semibold text-sm text-slate-100">
                    Weakly Demonstrated
                  </h4>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                  {parsedWeak.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {parsedWeak.map((skill, i) => (
                  <div
                    key={i}
                    className="group relative bg-amber-950/30 hover:bg-amber-900/40 border border-amber-500/30 rounded-xl px-3 py-1.5 text-xs text-amber-300 font-medium transition-all"
                  >
                    <span>{skill.name}</span>
                    {skill.context && (
                      <div className="hidden group-hover:block absolute bottom-full right-0 mb-1 z-20 w-52 p-2 rounded-lg bg-slate-950 border border-slate-700 text-[11px] text-slate-300 shadow-xl pointer-events-none">
                        <span className="text-amber-400 font-semibold block mb-0.5">Context:</span>
                        {skill.context}
                      </div>
                    )}
                  </div>
                ))}
                {parsedWeak.length === 0 && (
                  <p className="text-xs text-slate-500 italic py-2">No weakly demonstrated skills flagged.</p>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-amber-400/80">
              ⚡ Listed in resume but lacks practical project proof
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
