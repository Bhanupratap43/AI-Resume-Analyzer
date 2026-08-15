import React from "react";
import { MatchScores, CandidateInfo, FinalRecommendation } from "../types";
import { Award, Code2, FolderGit2, GraduationCap, Briefcase, KeyRound, Sparkles } from "lucide-react";

interface ScoreOverviewProps {
  matchScore: MatchScores;
  candidate: CandidateInfo;
  finalRecommendation: FinalRecommendation;
}

export const ScoreOverview: React.FC<ScoreOverviewProps> = ({
  matchScore,
  candidate,
  finalRecommendation,
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/30 progress-emerald";
    if (score >= 65) return "text-blue-400 bg-blue-500/10 border-blue-500/30 progress-blue";
    if (score >= 50) return "text-amber-400 bg-amber-500/10 border-amber-500/30 progress-amber";
    return "text-rose-400 bg-rose-500/10 border-rose-500/30 progress-rose";
  };

  const getProgressGradient = (score: number) => {
    if (score >= 80) return "from-emerald-500 to-teal-400";
    if (score >= 65) return "from-blue-500 to-cyan-400";
    if (score >= 50) return "from-amber-500 to-yellow-400";
    return "from-rose-500 to-orange-400";
  };

  const getRecommendationBadgeStyle = (category: string) => {
    switch (category) {
      case "Strong Match":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-emerald-500/10";
      case "Good Match":
        return "bg-blue-500/20 text-blue-300 border-blue-500/40 shadow-blue-500/10";
      case "Moderate Match":
        return "bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-amber-500/10";
      default:
        return "bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-rose-500/10";
    }
  };

  const scoreItems = [
    {
      label: "Technical Skills",
      score: matchScore.technicalSkills,
      icon: Code2,
      description: "Match with core programming languages & required tech stack",
    },
    {
      label: "Project Relevance",
      score: matchScore.projects,
      icon: FolderGit2,
      description: "Alignment and complexity of practical candidate projects",
    },
    {
      label: "Education Match",
      score: matchScore.education,
      icon: GraduationCap,
      description: "Degree level, relevant major, and academic background",
    },
    {
      label: "Experience Score",
      score: matchScore.experience,
      icon: Briefcase,
      description: "Internships, practical contributions & entry-level readiness",
    },
    {
      label: "Keyword Match",
      score: matchScore.keywords,
      icon: KeyRound,
      description: "Semantic overlap with key job requirements and responsibilities",
    },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden mb-8">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner: Candidate Name & Final Verdict Badge */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1 tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Resume Analysis Report
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">
            {candidate.name || "Candidate"}
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            {candidate.education} {candidate.degree ? `• ${candidate.degree}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-400">Match Assessment</div>
            <div className="text-sm font-semibold text-slate-200">
              {finalRecommendation.category}
            </div>
          </div>
          <span
            className={`px-4 py-2 rounded-2xl border text-sm font-bold shadow-lg flex items-center gap-2 ${getRecommendationBadgeStyle(
              finalRecommendation.category
            )}`}
          >
            <Award className="w-4 h-4" />
            {finalRecommendation.category}
          </span>
        </div>
      </div>

      {/* Overall Score + Sub-Score Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Hero Overall Score Card */}
        <div className="lg:col-span-4 bg-gradient-to-b from-slate-800/80 to-slate-800/40 border border-slate-700/80 rounded-2xl p-6 text-center flex flex-col items-center justify-center relative shadow-inner">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Overall Match Score
          </span>
          
          {/* Radial visual representation */}
          <div className="relative w-36 h-36 flex items-center justify-center my-2">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-800"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * matchScore.overall) / 100}
                strokeLinecap="round"
                className={`${
                  matchScore.overall >= 80
                    ? "text-emerald-400"
                    : matchScore.overall >= 65
                    ? "text-blue-400"
                    : matchScore.overall >= 50
                    ? "text-amber-400"
                    : "text-rose-400"
                } transition-all duration-1000 ease-out`}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {matchScore.overall}
              </span>
              <span className="text-xs font-medium text-slate-400">/ 100</span>
            </div>
          </div>

          <p className="text-xs text-slate-300 mt-2 max-w-[220px]">
            Synthesized evaluation based on actual resume evidence vs. role specifications.
          </p>
        </div>

        {/* Right Sub-Scores Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {scoreItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800/40 hover:bg-slate-800/70 border border-slate-800 hover:border-slate-700/80 rounded-xl p-4 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300">
                      <Icon className="w-4 h-4 text-blue-400" />
                    </div>
                    <span className="text-xs font-semibold text-slate-200">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-slate-100">
                    {item.score}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-1.5 border border-slate-700/50">
                  <div
                    className={`h-full bg-gradient-to-r ${getProgressGradient(item.score)} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
