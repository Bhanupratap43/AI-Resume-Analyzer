import React, { useState, useRef } from "react";
import { UploadCloud, FileText, X, CheckCircle2, AlertCircle, Sparkles, RefreshCw } from "lucide-react";
import { SAMPLE_PROFILES } from "../data/samples";

interface ResumeUploaderProps {
  pdfFile: File | null;
  pdfBase64: string | null;
  resumeText: string;
  onPdfSelected: (file: File, base64: string) => void;
  onPdfRemoved: () => void;
  onResumeTextChanged: (text: string) => void;
  onSelectSample: (sampleId: string) => void;
  inputMode: "pdf" | "text";
  setInputMode: (mode: "pdf" | "text") => void;
}

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({
  pdfFile,
  pdfBase64,
  resumeText,
  onPdfSelected,
  onPdfRemoved,
  onResumeTextChanged,
  onSelectSample,
  inputMode,
  setInputMode,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const processFile = (file: File) => {
    setErrorMsg(null);

    // Accept PDF files
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setErrorMsg("Please upload a valid PDF document (.pdf).");
      return;
    }

    // Limit to 10MB
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg("PDF size is too large. Please select a file smaller than 10MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        onPdfSelected(file, result);
      }
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read the PDF file. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        {/* Header & Tabs */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                Upload Resume
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-normal">
                  PDF or Text
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Processed via Gemini Multimodal OCR & Semantic Parsing
              </p>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700 text-xs">
            <button
              id="upload-mode-pdf-tab"
              type="button"
              onClick={() => setInputMode("pdf")}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                inputMode === "pdf"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              PDF Document
            </button>
            <button
              id="upload-mode-text-tab"
              type="button"
              onClick={() => setInputMode("text")}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                inputMode === "text"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Paste Text
            </button>
          </div>
        </div>

        {/* Quick Sample Selector */}
        <div className="mb-4 bg-slate-800/40 border border-slate-800 p-2.5 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Quick Test with CSE Fresher Resumes:
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {SAMPLE_PROFILES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                id={`sample-profile-btn-${sample.id}`}
                onClick={() => onSelectSample(sample.id)}
                className="text-left text-xs p-2 rounded-lg bg-slate-800/90 hover:bg-slate-750 hover:border-blue-500/50 border border-slate-700/60 text-slate-200 transition-all group"
              >
                <div className="font-semibold text-slate-100 group-hover:text-blue-400 truncate">
                  {sample.title.replace("CSE Fresher - ", "")}
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  {sample.role}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* PDF Mode */}
        {inputMode === "pdf" ? (
          <div>
            {!pdfFile && !pdfBase64 ? (
              <div
                id="pdf-dropzone-area"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  isDragging
                    ? "border-blue-500 bg-blue-500/10 scale-[0.99]"
                    : "border-slate-700 hover:border-slate-600 bg-slate-800/30 hover:bg-slate-800/50"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  id="pdf-file-input"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-3.5 shadow-inner">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-semibold text-slate-200 mb-1">
                  Drag and drop your PDF Resume here
                </h3>
                <p className="text-xs text-slate-400 mb-3">
                  or <span className="text-blue-400 underline font-medium">browse files</span> from your device
                </p>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-800 text-[11px] text-slate-400 border border-slate-700">
                  <span>Supports: PDF (Max 10MB)</span>
                </div>
              </div>
            ) : (
              /* Selected PDF Card */
              <div className="bg-slate-800/60 border border-blue-500/30 rounded-xl p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-100 max-w-[200px] sm:max-w-xs truncate">
                          {pdfFile?.name || "Uploaded_Resume.pdf"}
                        </p>
                        <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                          <CheckCircle2 className="w-3 h-3" /> Ready
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {pdfFile ? formatFileSize(pdfFile.size) : "Standard Document"} • PDF format
                      </p>
                    </div>
                  </div>

                  <button
                    id="remove-pdf-button"
                    type="button"
                    onClick={onPdfRemoved}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-500/10 text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-500/30 transition-colors"
                    title="Remove file"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 text-blue-400 font-medium">
                    <Sparkles className="w-3.5 h-3.5" /> Multimodal PDF analysis enabled
                  </span>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-slate-300 hover:text-white underline text-[11px] flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" /> Replace PDF
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Plain Text Mode */
          <div>
            <textarea
              id="resume-text-input"
              value={resumeText}
              onChange={(e) => onResumeTextChanged(e.target.value)}
              placeholder="Paste raw resume text, education details, technical projects, and skills here..."
              rows={8}
              className="w-full bg-slate-800/80 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl p-3.5 text-slate-200 placeholder-slate-500 text-xs font-mono resize-none transition-all leading-relaxed"
            />
            <div className="flex justify-between items-center mt-2 text-[11px] text-slate-400">
              <span>{resumeText.length} characters</span>
              {resumeText.length > 0 && (
                <button
                  type="button"
                  onClick={() => onResumeTextChanged("")}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  Clear text
                </button>
              )}
            </div>
          </div>
        )}

        {/* Error Alert */}
        {errorMsg && (
          <div className="mt-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
        <span>Status: {pdfFile || resumeText ? "✓ Resume attached" : "Awaiting document"}</span>
        <span>Validates syntax & achievements</span>
      </div>
    </div>
  );
};
