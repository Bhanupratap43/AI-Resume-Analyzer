import React from "react";
import { LearningStep } from "../types";
import { Compass, BookOpen, Hammer, Target, CheckCircle } from "lucide-react";

interface LearningRoadmapCardProps {
  roadmap: LearningStep[];
}

export const LearningRoadmapCard: React.FC<LearningRoadmapCardProps> = ({ roadmap }) => {
  if (!roadmap || roadmap.length === 0) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            Targeted Skill Upskilling
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
            Personalized Engineering Roadmap
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Prioritized step-by-step milestones to bridge missing requirements and qualify for this role.
          </p>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {roadmap.map((step, idx) => (
          <div
            key={idx}
            className="bg-slate-800/40 border border-slate-800 hover:border-blue-500/40 rounded-2xl p-5 transition-all flex flex-col justify-between"
          >
            <div>
              {/* Header Badge */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold text-xs flex items-center justify-center">
                    {step.priority || idx + 1}
                  </span>
                  <h4 className="text-base font-bold text-slate-100">
                    {step.skill}
                  </h4>
                </div>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-medium border border-blue-500/20">
                  Priority {step.priority || idx + 1}
                </span>
              </div>

              {/* Why It Matters */}
              <div className="mb-3 text-xs text-slate-300">
                <span className="text-slate-400 font-medium block text-[11px] mb-1">
                  Why It Matters for This Role:
                </span>
                <p className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 text-slate-300">
                  {step.whyItMatters}
                </p>
              </div>

              {/* Beginner Learning Objective */}
              <div className="mb-3 text-xs text-slate-300">
                <div className="flex items-center gap-1.5 text-[11px] text-blue-400 font-semibold mb-1">
                  <Target className="w-3.5 h-3.5" />
                  <span>Learning Objective:</span>
                </div>
                <p className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 text-slate-300">
                  {step.beginnerObjective}
                </p>
              </div>

              {/* Suggested Project */}
              <div className="text-xs text-slate-300">
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold mb-1">
                  <Hammer className="w-3.5 h-3.5" />
                  <span>Recommended Hands-On Project:</span>
                </div>
                <p className="bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-500/20 text-emerald-200 font-medium">
                  {step.suggestedProject}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
