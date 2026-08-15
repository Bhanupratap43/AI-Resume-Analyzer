/**
 * AI Resume Analyzer • Main Application Orchestrator (Vanilla JavaScript)
 */

import { SAMPLE_PROFILES, PRESET_JOB_ROLES } from "./samples.js";
import { analyzeResumeWithGemini } from "./gemini.js";
import {
  renderScoreOverview,
  renderSkillsAnalysis,
  renderProjectAnalysis,
  renderAtsAnalysis,
  renderResumeSuggestions,
  renderBulletPoints,
  renderLearningRoadmap,
  renderFinalRecommendation,
} from "./render.js";

// Application State
const state = {
  pdfFile: null,
  pdfBase64: null,
  resumeText: SAMPLE_PROFILES[0].resumeText,
  jobDescription: SAMPLE_PROFILES[0].jobDescription,
  inputMode: "pdf", // 'pdf' | 'text'
  isLoading: false,
  analysisResult: null,
  currentStage: 1,
  stageTimer: null,
};

// DOM Elements Cache
const elements = {
  // Tabs
  tabPdf: document.getElementById("tab-pdf"),
  tabText: document.getElementById("tab-text"),
  pdfInputContainer: document.getElementById("pdf-input-container"),
  textInputContainer: document.getElementById("text-input-container"),

  // Dropzone & File
  dropzone: document.getElementById("resume-dropzone"),
  fileInput: document.getElementById("resume-file-input"),
  fileSelectedBox: document.getElementById("file-selected-box"),
  selectedFileName: document.getElementById("selected-file-name"),
  selectedFileSize: document.getElementById("selected-file-size"),
  btnRemovePdf: document.getElementById("btn-remove-pdf"),
  btnReplacePdf: document.getElementById("btn-replace-pdf"),

  // Text inputs
  resumeTextarea: document.getElementById("resume-textarea"),
  jdTextarea: document.getElementById("jd-textarea"),
  resumeCount: document.getElementById("resume-char-count"),
  jdCount: document.getElementById("jd-char-count"),
  btnClearJd: document.getElementById("btn-clear-jd"),

  // Sample shelves
  resumeSampleList: document.getElementById("resume-sample-list"),
  jdPresetList: document.getElementById("jd-preset-list"),

  // Analyze Action
  btnAnalyze: document.getElementById("btn-analyze-resume"),
  errorBanner: document.getElementById("error-banner"),
  errorMessage: document.getElementById("error-message"),

  // Loading Screen
  loadingContainer: document.getElementById("loading-container"),
  loadingTitle: document.getElementById("loading-stage-title"),
  loadingDesc: document.getElementById("loading-stage-desc"),
  stage1: document.getElementById("stage-step-1"),
  stage2: document.getElementById("stage-step-2"),
  stage3: document.getElementById("stage-step-3"),
  stage4: document.getElementById("stage-step-4"),

  // Results
  resultsContainer: document.getElementById("results-container"),

  // Documentation Modal
  docsModal: document.getElementById("docs-modal"),
  btnOpenDocs: document.getElementById("btn-open-docs"),
  btnCloseDocs: document.getElementById("btn-close-docs"),
  btnModalFooterClose: document.getElementById("btn-modal-footer-close"),
  footerDocsLink: document.getElementById("footer-docs-link"),
  btnNavReset: document.getElementById("btn-nav-reset"),
};

/**
 * Initializes DOM listeners and UI state on load
 */
function init() {
  renderSampleButtons();
  updateTextCounters();
  setupEventListeners();
  updateUIForInputMode();
}

/**
 * Renders sample resume buttons & preset JD pills
 */
function renderSampleButtons() {
  if (elements.resumeSampleList) {
    elements.resumeSampleList.innerHTML = SAMPLE_PROFILES.map(
      (s) => `
      <button type="button" class="sample-chip" data-sample-id="${s.id}">
        ${s.badge}
      </button>
    `
    ).join("");
  }

  if (elements.jdPresetList) {
    elements.jdPresetList.innerHTML = PRESET_JOB_ROLES.map(
      (role, idx) => `
      <button type="button" class="sample-chip" data-role-idx="${idx}">
        ${role.label}
      </button>
    `
    ).join("");
  }
}

/**
 * Sets up all interactive DOM event listeners
 */
function setupEventListeners() {
  // Tab Switching
  elements.tabPdf?.addEventListener("click", () => setInputMode("pdf"));
  elements.tabText?.addEventListener("click", () => setInputMode("text"));

  // Dropzone Events
  elements.dropzone?.addEventListener("click", () => elements.fileInput?.click());
  elements.dropzone?.addEventListener("dragover", (e) => {
    e.preventDefault();
    elements.dropzone.classList.add("drag-over");
  });
  elements.dropzone?.addEventListener("dragleave", () => {
    elements.dropzone.classList.remove("drag-over");
  });
  elements.dropzone?.addEventListener("drop", (e) => {
    e.preventDefault();
    elements.dropzone.classList.remove("drag-over");
    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      handleFileSelected(files[0]);
    }
  });

  elements.fileInput?.addEventListener("change", (e) => {
    const target = e.target;
    if (target.files && target.files.length > 0) {
      handleFileSelected(target.files[0]);
    }
  });

  elements.btnRemovePdf?.addEventListener("click", (e) => {
    e.stopPropagation();
    state.pdfFile = null;
    state.pdfBase64 = null;
    elements.fileInput.value = "";
    updateFileUI();
    validateInputs();
  });

  elements.btnReplacePdf?.addEventListener("click", (e) => {
    e.stopPropagation();
    elements.fileInput?.click();
  });

  // Textarea Listeners
  elements.resumeTextarea?.addEventListener("input", (e) => {
    state.resumeText = e.target.value;
    updateTextCounters();
    validateInputs();
  });

  elements.jdTextarea?.addEventListener("input", (e) => {
    state.jobDescription = e.target.value;
    updateTextCounters();
    validateInputs();
  });

  elements.btnClearJd?.addEventListener("click", () => {
    state.jobDescription = "";
    if (elements.jdTextarea) elements.jdTextarea.value = "";
    updateTextCounters();
    validateInputs();
  });

  // Sample Selection Handlers
  elements.resumeSampleList?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sample-id]");
    if (!btn) return;
    const sampleId = btn.getAttribute("data-sample-id");
    const sample = SAMPLE_PROFILES.find((s) => s.id === sampleId);
    if (sample) {
      state.resumeText = sample.resumeText;
      state.jobDescription = sample.jobDescription;
      if (elements.resumeTextarea) elements.resumeTextarea.value = sample.resumeText;
      if (elements.jdTextarea) elements.jdTextarea.value = sample.jobDescription;
      setInputMode("text");
      updateTextCounters();
      hideError();
    }
  });

  elements.jdPresetList?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-role-idx]");
    if (!btn) return;
    const idx = parseInt(btn.getAttribute("data-role-idx"), 10);
    const role = PRESET_JOB_ROLES[idx];
    if (role) {
      state.jobDescription = role.text;
      if (elements.jdTextarea) elements.jdTextarea.value = role.text;
      updateTextCounters();
      hideError();
    }
  });

  // Analyze Action
  elements.btnAnalyze?.addEventListener("click", handleAnalyze);

  // Docs Modal Handlers
  elements.btnOpenDocs?.addEventListener("click", () => toggleDocsModal(true));
  elements.footerDocsLink?.addEventListener("click", (e) => {
    e.preventDefault();
    toggleDocsModal(true);
  });
  elements.btnCloseDocs?.addEventListener("click", () => toggleDocsModal(false));
  elements.btnModalFooterClose?.addEventListener("click", () => toggleDocsModal(false));
  elements.docsModal?.addEventListener("click", (e) => {
    if (e.target === elements.docsModal) toggleDocsModal(false);
  });

  elements.btnNavReset?.addEventListener("click", handleReset);
}

/**
 * Handles PDF file parsing into base64 string
 * @param {File} file
 */
function handleFileSelected(file) {
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    showError("Please upload a valid PDF document (.pdf).");
    return;
  }

  if (file.size > 15 * 1024 * 1024) {
    showError("PDF size exceeds 15MB. Please upload a smaller file.");
    return;
  }

  hideError();
  state.pdfFile = file;

  const reader = new FileReader();
  reader.onload = () => {
    const result = reader.result;
    if (typeof result === "string") {
      const base64Data = result.split(",")[1];
      state.pdfBase64 = base64Data;
      updateFileUI();
      validateInputs();
    }
  };
  reader.onerror = () => {
    showError("Failed to read the PDF file. Please try again.");
  };
  reader.readAsDataURL(file);
}

/**
 * Updates UI between PDF upload view and text editor view
 */
function setInputMode(mode) {
  state.inputMode = mode;
  updateUIForInputMode();
}

function updateUIForInputMode() {
  if (state.inputMode === "pdf") {
    elements.tabPdf?.classList.add("active");
    elements.tabText?.classList.remove("active");
    elements.pdfInputContainer.style.display = "block";
    elements.textInputContainer.style.display = "none";
  } else {
    elements.tabText?.classList.add("active");
    elements.tabPdf?.classList.remove("active");
    elements.pdfInputContainer.style.display = "none";
    elements.textInputContainer.style.display = "block";
    if (elements.resumeTextarea && !elements.resumeTextarea.value) {
      elements.resumeTextarea.value = state.resumeText;
    }
  }
  validateInputs();
}

function updateFileUI() {
  if (state.pdfFile) {
    elements.dropzone.style.display = "none";
    elements.fileSelectedBox.style.display = "flex";
    elements.selectedFileName.textContent = state.pdfFile.name;
    elements.selectedFileSize.textContent = `${(state.pdfFile.size / 1024).toFixed(1)} KB • PDF Document`;
  } else {
    elements.dropzone.style.display = "block";
    elements.fileSelectedBox.style.display = "none";
  }
}

function updateTextCounters() {
  if (elements.resumeCount) {
    elements.resumeCount.textContent = `${state.resumeText?.length || 0} chars`;
  }
  if (elements.jdCount) {
    elements.jdCount.textContent = `${state.jobDescription?.length || 0} chars`;
  }
}

function validateInputs() {
  const hasResume = state.inputMode === "pdf" ? Boolean(state.pdfBase64) : Boolean(state.resumeText?.trim());
  const hasJd = Boolean(state.jobDescription?.trim());

  if (elements.btnAnalyze) {
    elements.btnAnalyze.disabled = state.isLoading || !hasResume || !hasJd;
  }
}

function showError(msg) {
  if (elements.errorBanner && elements.errorMessage) {
    elements.errorMessage.textContent = msg;
    elements.errorBanner.style.display = "flex";
  }
}

function hideError() {
  if (elements.errorBanner) {
    elements.errorBanner.style.display = "none";
  }
}

function toggleDocsModal(isOpen) {
  if (elements.docsModal) {
    if (isOpen) {
      elements.docsModal.classList.add("open");
    } else {
      elements.docsModal.classList.remove("open");
    }
  }
}

/**
 * Animated Loading Stage Manager
 */
function startLoadingStages() {
  state.currentStage = 1;
  updateStageUI(1);

  const stages = [
    { num: 1, title: "Ingesting Resume...", desc: "Reading PDF document structure and text tokens." },
    { num: 2, title: "Extracting Entities...", desc: "Extracting skills, projects, degrees, and technologies." },
    { num: 3, title: "Comparing with Job Criteria...", desc: "Analyzing skill gap matrix, project depth, and ATS compatibility." },
    { num: 4, title: "Generating Recommendations...", desc: "Synthesizing bullet rewrites and upskilling roadmap." },
  ];

  let current = 1;
  state.stageTimer = setInterval(() => {
    current = current < 4 ? current + 1 : 4;
    updateStageUI(current, stages[current - 1]);
  }, 2200);
}

function updateStageUI(stageNum, stageInfo) {
  [elements.stage1, elements.stage2, elements.stage3, elements.stage4].forEach((el, idx) => {
    if (!el) return;
    const num = idx + 1;
    el.classList.remove("active", "completed");
    if (num < stageNum) {
      el.classList.add("completed");
    } else if (num === stageNum) {
      el.classList.add("active");
    }
  });

  if (stageInfo && elements.loadingTitle && elements.loadingDesc) {
    elements.loadingTitle.textContent = stageInfo.title;
    elements.loadingDesc.textContent = stageInfo.desc;
  }
}

function stopLoadingStages() {
  if (state.stageTimer) {
    clearInterval(state.stageTimer);
    state.stageTimer = null;
  }
}

/**
 * Main Analysis Handler
 */
async function handleAnalyze() {
  hideError();

  const isPdf = state.inputMode === "pdf" && Boolean(state.pdfBase64);
  const isText = Boolean(state.resumeText && state.resumeText.trim().length > 0);

  if (!isPdf && !isText) {
    showError("Please upload a PDF resume or enter resume text.");
    return;
  }

  if (!state.jobDescription || state.jobDescription.trim().length === 0) {
    showError("Please enter a target Job Description.");
    return;
  }

  state.isLoading = true;
  validateInputs();

  // Show loading indicator
  if (elements.loadingContainer) elements.loadingContainer.style.display = "block";
  if (elements.resultsContainer) elements.resultsContainer.innerHTML = "";
  startLoadingStages();

  try {
    const payload = {
      jobDescription: state.jobDescription.trim(),
      resumeFileBase64: isPdf ? state.pdfBase64 : undefined,
      resumeMimeType: isPdf ? "application/pdf" : undefined,
      resumeText: isPdf ? undefined : state.resumeText.trim(),
    };

    const result = await analyzeResumeWithGemini(payload);
    state.analysisResult = result;

    // Render Dashboard
    renderDashboard(result);

    // Smooth Scroll to Results
    setTimeout(() => {
      elements.resultsContainer?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  } catch (err) {
    console.error("Analysis Error:", err);
    showError(err.message || "Failed to analyze resume with Gemini. Please try again.");
  } finally {
    state.isLoading = false;
    stopLoadingStages();
    if (elements.loadingContainer) elements.loadingContainer.style.display = "none";
    validateInputs();
  }
}

/**
 * Renders the full structured results dashboard
 * @param {Object} data
 */
function renderDashboard(data) {
  if (!elements.resultsContainer) return;

  const html = [
    renderScoreOverview(data),
    renderSkillsAnalysis(data),
    renderProjectAnalysis(data),
    renderAtsAnalysis(data),
    renderResumeSuggestions(data),
    renderBulletPoints(data),
    renderLearningRoadmap(data),
    renderFinalRecommendation(data),
  ].join("");

  elements.resultsContainer.innerHTML = html;

  // Attach dynamic event listeners for rendered items
  attachDashboardListeners(data);
}

/**
 * Attaches event handlers to dynamically generated result elements
 * @param {Object} data
 */
function attachDashboardListeners(data) {
  // 1. Copy bullet buttons
  document.querySelectorAll(".btn-copy-bullet").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.getAttribute("data-copy-text");
      if (text) {
        navigator.clipboard.writeText(text);
        const originalHtml = btn.innerHTML;
        btn.innerHTML = `
          <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          <span>Copied!</span>
        `;
        setTimeout(() => {
          btn.innerHTML = originalHtml;
        }, 2000);
      }
    });
  });

  // 2. Export JSON
  document.getElementById("btn-export-json")?.addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute(
      "download",
      `resume-analysis-${data.candidate?.name?.replace(/\s+/g, "_") || "report"}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  // 3. Copy Markdown Summary
  document.getElementById("btn-copy-markdown")?.addEventListener("click", () => {
    let md = `# Resume Analysis Report: ${data.candidate?.name || "Candidate"}\n\n`;
    md += `**Overall Match Score:** ${data.matchScore?.overall}/100 (${data.finalRecommendation?.category})\n`;
    md += `**Technical Skills Match:** ${data.matchScore?.technicalSkills}%\n`;
    md += `**Project Relevance:** ${data.matchScore?.projects}%\n`;
    md += `**ATS Keyword Coverage:** ${data.atsAnalysis?.keywordCoverage}%\n\n`;

    md += `## Match Verdict Justification:\n`;
    (data.finalRecommendation?.reasons || []).forEach((r) => {
      md += `- ${r}\n`;
    });

    md += `\n## Top Strategic Recommendations:\n`;
    (data.resumeSuggestions || []).forEach((s) => {
      md += `- ${s}\n`;
    });

    navigator.clipboard.writeText(md);
    const label = document.getElementById("copy-md-label");
    if (label) {
      const orig = label.textContent;
      label.textContent = "Copied Markdown!";
      setTimeout(() => {
        label.textContent = orig;
      }, 2000);
    }
  });

  // 4. Print / PDF Export
  document.getElementById("btn-print-report")?.addEventListener("click", () => {
    window.print();
  });

  // 5. Re-analyze Button
  document.getElementById("btn-analyze-another")?.addEventListener("click", handleReset);
}

/**
 * Resets results and scrolls back to top
 */
function handleReset() {
  state.analysisResult = null;
  if (elements.resultsContainer) elements.resultsContainer.innerHTML = "";
  hideError();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Kick off when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
