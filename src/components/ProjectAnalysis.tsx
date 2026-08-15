import React from "react";
import { FolderGit2, CheckCircle2, AlertCircle, ArrowUpRight, Cpu } from "lucide-react";
import { ProjectFeedback } from "../types";

interface ProjectAnalysisProps {
  projectAnalysis: ProjectFeedback[];
}

export const ProjectAnalysis: React.FC<ProjectAnalysisProps> = ({ projectAnalysis }) => {
  if (!projectAnalysis || projectAnalysis.length === 0) {
    return null;
  }

  const getScoreBadge = (score: number) => {
    if (score >= 80) return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
    if (score >= 65) return "bg-blue-500/20 text-blue-300 border-blue-500/40";
    if (score >= 50) return "bg-amber-500/20 text-amber-300 border-amber-500/40";
    return "bg-rose-500/20 text-rose-300 border-rose-500/40";
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
      {/* Section Title */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" />
            Practical Portfolio Evaluation
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
            Project Relevance & Technical Depth
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Analyzing candidate projects against job responsibilities, architectural domain, and tech stack requirements.
          </p>
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projectAnalysis.map((proj, idx) => (
          <div
            key={idx}
            className="bg-slate-800/40 hover:bg-slate-800/70 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              {/* Project Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0">
                    <FolderGit2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-100">
                      {proj.projectName}
                    </h4>
                    <span className="text-[11px] text-slate-400">
                      Project #{idx + 1}
                    </span>
                  </div>
                </div>

                {/* Relevance Score */}
                <span
                  className={`px-3 py-1 rounded-xl border text-xs font-bold shadow-sm ${getScoreBadge(
                    proj.relevanceScore
                  )}`}
                >
                  {proj.relevanceScore}% Match
                </span>
              </div>

              {/* Technologies */}
              {proj.relevantTechnologies && proj.relevantTechnologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.relevantTechnologies.map((tech, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium"
                    >
                      <Cpu className="w-3 h-3 text-blue-400" />
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Why Relevant */}
              <div className="mb-4 bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Why It Is Relevant
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {proj.whyRelevant}
                </p>
              </div>

              {/* Improvement Suggestions */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 mb-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  What Could Be Improved
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {proj.improvementSuggestions}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
