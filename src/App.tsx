import React, { useState, useRef } from "react";
import { Navbar } from "./components/Navbar";
import { ResumeUploader } from "./components/ResumeUploader";
import { JobDescriptionInput } from "./components/JobDescriptionInput";
import { LoadingAnalysis } from "./components/LoadingAnalysis";
import { ScoreOverview } from "./components/ScoreOverview";
import { SkillsAnalysis } from "./components/SkillsAnalysis";
import { ProjectAnalysis } from "./components/ProjectAnalysis";
import { AtsAnalysisCard } from "./components/AtsAnalysisCard";
import { ResumeSuggestions } from "./components/ResumeSuggestions";
import { BulletPointEnhancer } from "./components/BulletPointEnhancer";
import { LearningRoadmapCard } from "./components/LearningRoadmapCard";
import { FinalRecommendationCard } from "./components/FinalRecommendationCard";
import { PortfolioReadmeModal } from "./components/PortfolioReadmeModal";
import { ResumeAnalysisResult } from "./types";
import { SAMPLE_PROFILES } from "./data/samples";
import { Sparkles, AlertCircle, ArrowRight, Play, CheckCircle2, ShieldCheck, BookOpen, Layers } from "lucide-react";

export default function App() {
  // Input State
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);
  const [resumeText, setResumeText] = useState<string>(SAMPLE_PROFILES[0].resumeText);
  const [jobDescription, setJobDescription] = useState<string>(SAMPLE_PROFILES[0].jobDescription);
  const [inputMode, setInputMode] = useState<"pdf" | "text">("pdf");

  // Flow State
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showDocsModal, setShowDocsModal] = useState<boolean>(false);

  const resultsRef = useRef<HTMLDivElement>(null);

  // Handlers
  const handlePdfSelected = (file: File, base64: string) => {
    setPdfFile(file);
    setPdfBase64(base64);
    setErrorMessage(null);
  };

  const handlePdfRemoved = () => {
    setPdfFile(null);
    setPdfBase64(null);
  };

  const handleSelectSample = (sampleId: string) => {
    const sample = SAMPLE_PROFILES.find((s) => s.id === sampleId);
    if (sample) {
      setResumeText(sample.resumeText);
      setJobDescription(sample.jobDescription);
      setInputMode("text"); // Switch to text mode for instant viewing of the sample content
      setErrorMessage(null);
    }
  };

  const handleSelectSampleRole = (jdText: string) => {
    setJobDescription(jdText);
    setErrorMessage(null);
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setErrorMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnalyze = async () => {
    setErrorMessage(null);

    const hasPdf = inputMode === "pdf" && Boolean(pdfBase64);
    const hasText = Boolean(resumeText && resumeText.trim().length > 0);

    if (!hasPdf && !hasText) {
      setErrorMessage("Please upload a PDF resume or enter resume text in step 1.");
      return;
    }

    if (!jobDescription || jobDescription.trim().length === 0) {
      setErrorMessage("Please paste a target Job Description in step 2.");
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobDescription: jobDescription.trim(),
          resumeFileBase64: hasPdf ? pdfBase64 : undefined,
          resumeMimeType: hasPdf ? "application/pdf" : undefined,
          resumeText: hasPdf ? undefined : resumeText.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to analyze resume. Please try again.");
      }

      setAnalysisResult(data.data);

      // Smooth scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    } catch (err: any) {
      console.error("Analysis request failed:", err);
      setErrorMessage(
        err.message || "An unexpected error occurred while connecting to the Gemini API service."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const canAnalyze =
    (Boolean(pdfBase64) || Boolean(resumeText.trim())) && Boolean(jobDescription.trim());

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white pb-16">
      {/* Navigation */}
      <Navbar
        onOpenDocs={() => setShowDocsModal(true)}
        onReset={handleReset}
        hasResult={Boolean(analysisResult)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Hero Section Banner */}
        <section className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-3 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Google Gemini 3.7 Multimodal Resume Match Engine</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3">
            AI-Powered <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300">Resume & ATS Analyzer</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Evaluate your PDF resume against real-world job descriptions. Extract exact skill alignments, benchmark ATS keyword coverage, and receive actionable bullet improvements.
          </p>
        </section>

        {/* Input Workstation (2-column layout) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Step 1: Resume Upload */}
          <div className="h-full">
            <ResumeUploader
              pdfFile={pdfFile}
              pdfBase64={pdfBase64}
              resumeText={resumeText}
              onPdfSelected={handlePdfSelected}
              onPdfRemoved={handlePdfRemoved}
              onResumeTextChanged={setResumeText}
              onSelectSample={handleSelectSample}
              inputMode={inputMode}
              setInputMode={setInputMode}
            />
          </div>

          {/* Step 2: Job Description */}
          <div className="h-full">
            <JobDescriptionInput
              jobDescription={jobDescription}
              onJobDescriptionChanged={setJobDescription}
              onSelectSampleRole={handleSelectSampleRole}
            />
          </div>
        </section>

        {/* Action Button & Error Alert */}
        <section className="max-w-xl mx-auto text-center mb-8">
          {errorMessage && (
            <div className="mb-4 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm flex items-center gap-3 text-left">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            id="analyze-resume-button"
            type="button"
            onClick={handleAnalyze}
            disabled={isLoading || !canAnalyze}
            className={`w-full sm:w-auto min-w-[280px] px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-3 shadow-xl ${
              isLoading
                ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                : canAnalyze
                ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98] border border-blue-400/30"
                : "bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-700"
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                <span>Analyzing Resume with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>Analyze Resume Now</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>

          {!canAnalyze && (
            <p className="text-xs text-slate-500 mt-2">
              Please provide both a Resume and Job Description to enable analysis.
            </p>
          )}
        </section>

        {/* Loading Indicator */}
        <LoadingAnalysis isLoading={isLoading} />

        {/* Dynamic Analysis Results Dashboard */}
        {analysisResult && (
          <div ref={resultsRef} className="pt-4 scroll-mt-20">
            {/* 1. Score Overview & Recommendation Banner */}
            <ScoreOverview
              matchScore={analysisResult.matchScore}
              candidate={analysisResult.candidate}
              finalRecommendation={analysisResult.finalRecommendation}
            />

            {/* 2. Skills Analysis Matrix */}
            <SkillsAnalysis
              matchingSkills={analysisResult.matchingSkills}
              missingSkills={analysisResult.missingSkills}
              weakSkills={analysisResult.weakSkills}
            />

            {/* 3. Project Relevance & Technical Depth */}
            <ProjectAnalysis projectAnalysis={analysisResult.projectAnalysis} />

            {/* 4. ATS Screening & Keyword Alignment */}
            <AtsAnalysisCard atsAnalysis={analysisResult.atsAnalysis} />

            {/* 5. Resume Improvement Suggestions */}
            <ResumeSuggestions suggestions={analysisResult.resumeSuggestions} />

            {/* 6. AI-Enhanced Bullet Points (Before vs After) */}
            <BulletPointEnhancer bulletPoints={analysisResult.improvedBulletPoints} />

            {/* 7. Personalized Learning Roadmap */}
            <LearningRoadmapCard roadmap={analysisResult.learningRoadmap} />

            {/* 8. Final Recommendation & Export Actions */}
            <FinalRecommendationCard
              recommendation={analysisResult.finalRecommendation}
              fullData={analysisResult}
              onReset={handleReset}
            />
          </div>
        )}
      </main>

      {/* Portfolio Readme Modal */}
      <PortfolioReadmeModal
        isOpen={showDocsModal}
        onClose={() => setShowDocsModal(false)}
      />

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-900 pt-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400">AI Resume Analyzer</span>
            <span>•</span>
            <span>Built with Google Gemini 3.7 API & TypeScript</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowDocsModal(true)}
              className="text-slate-400 hover:text-blue-400 transition-colors underline"
            >
              Project Documentation & Architecture
            </button>
            <span>•</span>
            <span className="text-emerald-500 font-medium">Server-Side Protected</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
