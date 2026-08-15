import React from "react";
import { Briefcase, Trash2, Sparkles, FileSpreadsheet } from "lucide-react";
import { SAMPLE_PROFILES } from "../data/samples";

interface JobDescriptionInputProps {
  jobDescription: string;
  onJobDescriptionChanged: (text: string) => void;
  onSelectSampleRole: (jdText: string) => void;
}

export const JobDescriptionInput: React.FC<JobDescriptionInputProps> = ({
  jobDescription,
  onJobDescriptionChanged,
  onSelectSampleRole,
}) => {
  const charCount = jobDescription.length;
  const wordCount = jobDescription.trim() ? jobDescription.trim().split(/\s+/).length : 0;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
              2
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                Paste Job Description
              </h2>
              <p className="text-xs text-slate-400">
                Skills, requirements, responsibilities, and target qualifications
              </p>
            </div>
          </div>

          {/* Quick Clear Action */}
          {charCount > 0 && (
            <button
              id="clear-jd-button"
              type="button"
              onClick={() => onJobDescriptionChanged("")}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-400 px-2 py-1 rounded-md hover:bg-slate-800 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {/* Quick Role Fillers */}
        <div className="mb-4 bg-slate-800/40 border border-slate-800 p-2.5 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              Quick Fill Sample Job Descriptions:
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PROFILES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                id={`sample-jd-btn-${sample.id}`}
                onClick={() => onSelectSampleRole(sample.jobDescription)}
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 hover:border-emerald-500/50 border border-slate-700 text-slate-300 transition-colors flex items-center gap-1.5"
              >
                <Briefcase className="w-3 h-3 text-emerald-400" />
                <span>{sample.role}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Text Area */}
        <div className="relative">
          <textarea
            id="job-description-textarea"
            value={jobDescription}
            onChange={(e) => onJobDescriptionChanged(e.target.value)}
            placeholder={`Paste the complete job posting or job requirements here...\n\nExample:\n- Bachelor's degree in Computer Science or related field\n- Strong proficiency in JavaScript, React, Node.js\n- Experience with REST APIs, SQL/NoSQL databases\n- Familiarity with Git, Agile, and CI/CD pipelines`}
            rows={9}
            className="w-full bg-slate-800/80 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-3.5 text-slate-200 placeholder-slate-500 text-xs font-mono resize-none transition-all leading-relaxed"
          />
        </div>
      </div>

      {/* Footer Info & Counters */}
      <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span>{charCount} characters</span>
          <span>•</span>
          <span>{wordCount} words</span>
        </div>
        <div>
          {charCount > 50 ? (
            <span className="text-emerald-400 font-medium">✓ Ready for comparison</span>
          ) : (
            <span className="text-slate-500">Provide job details for scoring</span>
          )}
        </div>
      </div>
    </div>
  );
};
