import React, { useEffect, useState } from "react";
import { FinalRecommendation, ResumeAnalysisResult } from "../types";
import { Award, CheckCircle2, Download, Copy, Printer, Check, Sparkles, RefreshCw } from "lucide-react";
import confetti from "canvas-confetti";

interface FinalRecommendationCardProps {
  recommendation: FinalRecommendation;
  fullData: ResumeAnalysisResult;
  onReset: () => void;
}

export const FinalRecommendationCard: React.FC<FinalRecommendationCardProps> = ({
  recommendation,
  fullData,
  onReset,
}) => {
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    if (recommendation.category === "Strong Match" || recommendation.category === "Good Match") {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
        });
      } catch (e) {
        // Safe fallback
      }
    }
  }, [recommendation.category]);

  const getStyle = (category: string) => {
    switch (category) {
      case "Strong Match":
        return {
          cardBg: "from-emerald-950/40 via-slate-900 to-slate-900",
          border: "border-emerald-500/30",
          badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
          accent: "text-emerald-400",
        };
      case "Good Match":
        return {
          cardBg: "from-blue-950/40 via-slate-900 to-slate-900",
          border: "border-blue-500/30",
          badge: "bg-blue-500/20 text-blue-300 border-blue-500/40",
          accent: "text-blue-400",
        };
      case "Moderate Match":
        return {
          cardBg: "from-amber-950/40 via-slate-900 to-slate-900",
          border: "border-amber-500/30",
          badge: "bg-amber-500/20 text-amber-300 border-amber-500/40",
          accent: "text-amber-400",
        };
      default:
        return {
          cardBg: "from-rose-950/40 via-slate-900 to-slate-900",
          border: "border-rose-500/30",
          badge: "bg-rose-500/20 text-rose-300 border-rose-500/40",
          accent: "text-rose-400",
        };
    }
  };

  const style = getStyle(recommendation.category);

  const downloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `resume-analysis-${fullData.candidate.name.replace(/\s+/g, "_") || "report"}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const copyMarkdownSummary = () => {
    let md = `# Resume Analysis Report: ${fullData.candidate.name}\n\n`;
    md += `**Overall Match Score:** ${fullData.matchScore.overall}/100 (${fullData.finalRecommendation.category})\n`;
    md += `**Technical Skills Score:** ${fullData.matchScore.technicalSkills}%\n`;
    md += `**Project Relevance Score:** ${fullData.matchScore.projects}%\n`;
    md += `**ATS Coverage:** ${fullData.atsAnalysis.keywordCoverage}%\n\n`;

    md += `## Match Verdict Reasons:\n`;
    fullData.finalRecommendation.reasons.forEach((r) => {
      md += `- ${r}\n`;
    });

    md += `\n## Strategic Recommendations:\n`;
    fullData.resumeSuggestions.forEach((s) => {
      md += `- ${s}\n`;
    });

    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`bg-gradient-to-b ${style.cardBg} border ${style.border} rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 relative overflow-hidden`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            Executive Recruiter Assessment
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 flex items-center gap-3">
            Final Recommendation:{" "}
            <span className={style.accent}>{recommendation.category}</span>
          </h3>
        </div>

        {/* Badge */}
        <span className={`px-4 py-2 rounded-2xl border text-sm font-bold shadow-lg flex items-center gap-2 self-start md:self-auto ${style.badge}`}>
          <Sparkles className="w-4 h-4" />
          {recommendation.category}
        </span>
      </div>

      {/* Reasons list */}
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
          Key Evaluation Factors (Grounding & Justification)
        </h4>
        <div className="space-y-2.5">
          {recommendation.reasons.map((reason, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5 flex items-start gap-3 text-xs text-slate-200"
            >
              <CheckCircle2 className={`w-4 h-4 ${style.accent} flex-shrink-0 mt-0.5`} />
              <span className="leading-relaxed">{reason}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            id="download-json-report-btn"
            onClick={downloadJson}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            <Download className="w-4 h-4 text-blue-400" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            id="copy-markdown-report-btn"
            onClick={copyMarkdownSummary}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            {copiedMd ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied Markdown!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-300" />
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            id="print-report-btn"
            onClick={handlePrint}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            <Printer className="w-4 h-4 text-slate-300" />
            <span>Print Report</span>
          </button>
        </div>

        <button
          type="button"
          id="analyze-another-resume-btn"
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/25"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Analyze Another Resume</span>
        </button>
      </div>
    </div>
  );
};
