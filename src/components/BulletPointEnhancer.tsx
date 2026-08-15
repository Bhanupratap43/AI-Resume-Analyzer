import React, { useState } from "react";
import { ImprovedBulletPoint } from "../types";
import { Sparkles, Copy, Check, ArrowRight, Wand2 } from "lucide-react";

interface BulletPointEnhancerProps {
  bulletPoints: ImprovedBulletPoint[];
}

export const BulletPointEnhancer: React.FC<BulletPointEnhancerProps> = ({ bulletPoints }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!bulletPoints || bulletPoints.length === 0) return null;

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">
            <Wand2 className="w-3.5 h-3.5" />
            Resume Phrasing Optimization
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
            AI-Enhanced Resume Bullet Points
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Strengthening passive, vague descriptions into action-oriented engineering bullet points without fabricating achievements.
          </p>
        </div>
      </div>

      {/* Bullet Cards */}
      <div className="space-y-4">
        {bulletPoints.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-800/40 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 transition-all"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Original Weak Bullet */}
              <div className="lg:col-span-5 bg-rose-950/20 border border-rose-500/20 rounded-xl p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-rose-400 mb-1.5">
                  <span>Weak / Original Phrasing</span>
                </div>
                <p className="text-xs text-slate-300 font-mono leading-relaxed line-through decoration-rose-500/50">
                  "{item.original}"
                </p>
              </div>

              {/* Arrow Indicator */}
              <div className="lg:col-span-1 flex justify-center text-slate-500">
                <ArrowRight className="w-5 h-5 hidden lg:block" />
                <span className="lg:hidden text-xs text-slate-500 font-medium">Replaced with:</span>
              </div>

              {/* Improved Action Bullet */}
              <div className="lg:col-span-6 bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-3.5 relative group">
                <div className="flex items-center justify-between text-xs font-semibold text-emerald-400 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    High-Impact Enhanced Version
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.improved, idx)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-medium transition-colors"
                    title="Copy to clipboard"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-100 font-mono font-medium leading-relaxed">
                  "{item.improved}"
                </p>
              </div>
            </div>

            {/* Improvement Explanation */}
            <div className="mt-3 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-start gap-1.5">
              <span className="text-blue-400 font-semibold flex-shrink-0">Engineering Context:</span>
              <span>{item.explanation}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
