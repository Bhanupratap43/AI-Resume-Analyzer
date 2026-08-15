/**
 * Dashboard UI Renderers
 * Pure JavaScript functions for generating responsive HTML component cards
 */

/**
 * Escapes HTML characters to prevent XSS
 * @param {string} str
 * @returns {string}
 */
export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Returns color classes and badges for match categories
 */
export function getCategoryStyle(category) {
  switch (category) {
    case "Strong Match":
      return {
        badgeClass: "badge-emerald",
        textClass: "text-emerald",
        borderClass: "border-emerald",
        bgLight: "bg-emerald-dim",
        stroke: "#10b981",
      };
    case "Good Match":
      return {
        badgeClass: "badge-blue",
        textClass: "text-blue",
        borderClass: "border-blue",
        bgLight: "bg-blue-dim",
        stroke: "#3b82f6",
      };
    case "Moderate Match":
      return {
        badgeClass: "badge-amber",
        textClass: "text-amber",
        borderClass: "border-amber",
        bgLight: "bg-amber-dim",
        stroke: "#f59e0b",
      };
    default:
      return {
        badgeClass: "badge-rose",
        textClass: "text-rose",
        borderClass: "border-rose",
        bgLight: "bg-rose-dim",
        stroke: "#f43f5e",
      };
  }
}

/**
 * Renders the candidate profile summary and overall match gauge
 */
export function renderScoreOverview(data) {
  const { matchScore, candidate, finalRecommendation } = data;
  const style = getCategoryStyle(finalRecommendation.category);
  const overall = matchScore.overall || 0;

  // SVG Radial calculation (circumference for radius 58 = 364.4)
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overall / 100) * circumference;

  const techBadges = (candidate.technicalSkills || [])
    .slice(0, 8)
    .map((s) => `<span class="tag-pill tag-blue">${escapeHtml(s)}</span>`)
    .join("");

  return `
    <div class="result-card score-hero-card ${style.borderClass}">
      <div class="score-hero-grid">
        <!-- Candidate Profile -->
        <div class="candidate-info-col">
          <div class="card-eyebrow">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            Candidate Profile Extracted
          </div>
          <h2 class="candidate-name">${escapeHtml(candidate.name || "Candidate")}</h2>
          <div class="candidate-meta-line">
            <span class="meta-tag">
              <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              ${escapeHtml(candidate.degree || candidate.education || "CSE Graduate")}
            </span>
            <span class="meta-tag">
              <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              ${escapeHtml(candidate.experience || "Entry Level")}
            </span>
          </div>

          <div class="skill-cloud-preview">
            <div class="sub-heading-sm">Core Extracted Technologies:</div>
            <div class="tag-flex">${techBadges || '<span class="text-muted">Skills extracted from resume</span>'}</div>
          </div>
        </div>

        <!-- Radial Score Gauge -->
        <div class="score-gauge-col">
          <div class="radial-container">
            <svg class="radial-svg" viewBox="0 0 140 140">
              <circle class="radial-track" cx="70" cy="70" r="${radius}" />
              <circle
                class="radial-progress"
                cx="70"
                cy="70"
                r="${radius}"
                stroke="${style.stroke}"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${strokeDashoffset}"
              />
            </svg>
            <div class="radial-content">
              <span class="radial-number ${style.textClass}">${overall}</span>
              <span class="radial-max">/ 100</span>
              <span class="radial-label">Overall Match</span>
            </div>
          </div>

          <div class="match-badge-wrapper">
            <span class="badge ${style.badgeClass}">
              <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              ${escapeHtml(finalRecommendation.category)}
            </span>
          </div>
        </div>
      </div>

      <!-- 5-Metric Progress Bar Grid -->
      <div class="metric-bars-grid">
        <!-- 1. Technical Skills -->
        <div class="metric-bar-item">
          <div class="metric-bar-header">
            <span>Technical Skills</span>
            <span class="metric-bar-val">${matchScore.technicalSkills || 0}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill fill-blue" style="width: ${matchScore.technicalSkills || 0}%"></div>
          </div>
        </div>

        <!-- 2. Project Relevance -->
        <div class="metric-bar-item">
          <div class="metric-bar-header">
            <span>Project Relevance</span>
            <span class="metric-bar-val">${matchScore.projects || 0}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill fill-emerald" style="width: ${matchScore.projects || 0}%"></div>
          </div>
        </div>

        <!-- 3. Education Match -->
        <div class="metric-bar-item">
          <div class="metric-bar-header">
            <span>Education Alignment</span>
            <span class="metric-bar-val">${matchScore.education || 0}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill fill-purple" style="width: ${matchScore.education || 0}%"></div>
          </div>
        </div>

        <!-- 4. Experience Match -->
        <div class="metric-bar-item">
          <div class="metric-bar-header">
            <span>Experience Level</span>
            <span class="metric-bar-val">${matchScore.experience || 0}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill fill-amber" style="width: ${matchScore.experience || 0}%"></div>
          </div>
        </div>

        <!-- 5. Keyword Density -->
        <div class="metric-bar-item">
          <div class="metric-bar-header">
            <span>Keyword Coverage</span>
            <span class="metric-bar-val">${matchScore.keywordDensity || 0}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill fill-cyan" style="width: ${matchScore.keywordDensity || 0}%"></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders the 3-column skills analysis matrix
 */
export function renderSkillsAnalysis(data) {
  const { matchingSkills = [], missingSkills = [], weakSkills = [] } = data;

  const renderMatchedItem = (item) => `
    <div class="skill-item matched-skill">
      <div class="skill-item-header">
        <span class="skill-name">${escapeHtml(item.skill)}</span>
        <span class="badge badge-emerald">Verified</span>
      </div>
      <div class="skill-evidence">
        <svg class="icon-xs text-emerald" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        <span>"${escapeHtml(item.resumeEvidence || "Demonstrated in candidate projects")}"</span>
      </div>
    </div>
  `;

  const renderMissingItem = (item) => `
    <div class="skill-item missing-skill">
      <div class="skill-item-header">
        <span class="skill-name">${escapeHtml(item.skill)}</span>
        <span class="badge ${item.importance === "Required" ? "badge-rose" : "badge-slate"}">${escapeHtml(item.importance || "Required")}</span>
      </div>
      <div class="skill-reason">
        <span>Reason: ${escapeHtml(item.reason || "Mentioned in job description criteria")}</span>
      </div>
    </div>
  `;

  const renderWeakItem = (item) => `
    <div class="skill-item weak-skill">
      <div class="skill-item-header">
        <span class="skill-name">${escapeHtml(item.skill)}</span>
        <span class="badge badge-amber">Needs Depth</span>
      </div>
      <div class="skill-reason">
        <span>${escapeHtml(item.issue || "Listed as keyword but lacks project evidence")}</span>
      </div>
      <div class="skill-suggestion">
        <strong>Tip:</strong> ${escapeHtml(item.suggestion || "Add a dedicated project or bullet point")}
      </div>
    </div>
  `;

  return `
    <div class="result-card">
      <div class="card-header">
        <div>
          <div class="card-eyebrow text-blue">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            Skill Matrix & Gap Breakdown
          </div>
          <h3 class="card-title">Technical Skill Alignment</h3>
          <p class="card-subtitle">Comparing candidate skills with target job description requirements.</p>
        </div>
      </div>

      <div class="skills-grid-3">
        <!-- 1. Matching Skills -->
        <div class="skills-col col-matched">
          <div class="skills-col-header text-emerald">
            <div class="col-title-flex">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <span>Skills You Have</span>
            </div>
            <span class="badge badge-emerald">${matchingSkills.length}</span>
          </div>
          <div class="skills-list">
            ${matchingSkills.length > 0 ? matchingSkills.map(renderMatchedItem).join("") : '<p class="empty-state">No matching technical skills identified.</p>'}
          </div>
        </div>

        <!-- 2. Missing Skills -->
        <div class="skills-col col-missing">
          <div class="skills-col-header text-rose">
            <div class="col-title-flex">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
              <span>Missing Requirements</span>
            </div>
            <span class="badge badge-rose">${missingSkills.length}</span>
          </div>
          <div class="skills-list">
            ${missingSkills.length > 0 ? missingSkills.map(renderMissingItem).join("") : '<p class="empty-state">All requested requirements are present in resume!</p>'}
          </div>
        </div>

        <!-- 3. Weak / Under-Demonstrated Skills -->
        <div class="skills-col col-weak">
          <div class="skills-col-header text-amber">
            <div class="col-title-flex">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              <span>Weakly Demonstrated</span>
            </div>
            <span class="badge badge-amber">${weakSkills.length}</span>
          </div>
          <div class="skills-list">
            ${weakSkills.length > 0 ? weakSkills.map(renderWeakItem).join("") : '<p class="empty-state">No weak skill mentions detected.</p>'}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders the project relevance evaluation
 */
export function renderProjectAnalysis(data) {
  const { projectAnalysis } = data;
  if (!projectAnalysis) return "";

  const techBadges = (projectAnalysis.identifiedTechStack || [])
    .map((t) => `<span class="tag-pill tag-slate">${escapeHtml(t)}</span>`)
    .join("");

  const suggestionsList = (projectAnalysis.suggestions || [])
    .map((s) => `
      <li class="bullet-list-item">
        <svg class="icon-xs text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        <span>${escapeHtml(s)}</span>
      </li>
    `)
    .join("");

  return `
    <div class="result-card">
      <div class="card-header flex-between">
        <div>
          <div class="card-eyebrow text-blue">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            Practical Experience Evaluation
          </div>
          <h3 class="card-title">Project Relevance & Technical Depth</h3>
        </div>
        <div class="badge-score-pill">
          <span>Project Match:</span>
          <strong class="text-blue">${projectAnalysis.score || 0}%</strong>
        </div>
      </div>

      <div class="project-details-grid">
        <div class="project-explanation-box">
          <div class="sub-heading-sm">Alignment Assessment:</div>
          <p class="text-body">${escapeHtml(projectAnalysis.explanation)}</p>

          <div class="sub-heading-sm mt-4">Demonstrated Stack in Projects:</div>
          <div class="tag-flex">${techBadges || '<span class="text-muted">None detected</span>'}</div>
        </div>

        <div class="project-suggestions-box">
          <div class="sub-heading-sm text-emerald">
            <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            How to Strengthen Projects for This Role:
          </div>
          <ul class="clean-list">${suggestionsList || '<li class="text-muted">Projects align well with requirements.</li>'}</ul>
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders ATS screening and keyword alignment
 */
export function renderAtsAnalysis(data) {
  const { atsAnalysis } = data;
  if (!atsAnalysis) return "";

  const issuesList = (atsAnalysis.issues || []).map((iss) => `
    <li class="bullet-list-item">
      <span class="bullet-dot dot-amber"></span>
      <span>${escapeHtml(iss)}</span>
    </li>
  `).join("");

  const recommendationsList = (atsAnalysis.recommendations || []).map((rec) => `
    <li class="bullet-list-item">
      <span class="bullet-dot dot-emerald"></span>
      <span>${escapeHtml(rec)}</span>
    </li>
  `).join("");

  return `
    <div class="result-card">
      <div class="card-header flex-between">
        <div>
          <div class="card-eyebrow text-cyan">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            Applicant Tracking System Screening
          </div>
          <h3 class="card-title">ATS Compatibility & Keyword Coverage</h3>
          <p class="card-subtitle">Estimating parser readability, semantic keyword density, and formatting risks.</p>
        </div>

        <div class="badge-score-pill">
          <span>Keyword Match:</span>
          <strong class="text-cyan">${atsAnalysis.keywordCoverage || 0}%</strong>
        </div>
      </div>

      <div class="grid-2-col">
        <!-- Formatting Concerns -->
        <div class="ats-box box-amber">
          <div class="ats-box-title text-amber">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <span>Potential ATS Formatting Concerns</span>
          </div>
          <ul class="clean-list">${issuesList || '<li class="text-muted">No major formatting risks detected.</li>'}</ul>
        </div>

        <!-- Recommendations -->
        <div class="ats-box box-emerald">
          <div class="ats-box-title text-emerald">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            <span>Optimization Recommendations</span>
          </div>
          <ul class="clean-list">${recommendationsList || '<li class="text-muted">Formatting adheres to industry standards.</li>'}</ul>
        </div>
      </div>

      <div class="disclaimer-banner">
        <svg class="icon-sm text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        <p><strong>Disclaimer:</strong> ${escapeHtml(atsAnalysis.disclaimer || "This ATS analysis is an AI-based estimation based on industry resume parsing heuristics and semantic keyword density. It does not guarantee scoring by specific enterprise proprietary ATS screening platforms.")}</p>
      </div>
    </div>
  `;
}

/**
 * Renders strategic resume suggestions
 */
export function renderResumeSuggestions(data) {
  const { resumeSuggestions = [] } = data;
  if (resumeSuggestions.length === 0) return "";

  const suggestionsCards = resumeSuggestions.map((s, idx) => `
    <div class="suggestion-item">
      <div class="suggestion-num">${idx + 1}</div>
      <p class="suggestion-text">${escapeHtml(s)}</p>
    </div>
  `).join("");

  return `
    <div class="result-card">
      <div class="card-header">
        <div>
          <div class="card-eyebrow text-amber">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Tactical Enhancements
          </div>
          <h3 class="card-title">Resume Improvement Suggestions</h3>
          <p class="card-subtitle">Strategic recommendations to boost recruiter readability and technical impact.</p>
        </div>
      </div>

      <div class="grid-2-col">${suggestionsCards}</div>
    </div>
  `;
}

/**
 * Renders AI-enhanced bullet points with interactive copy buttons
 */
export function renderBulletPoints(data) {
  const { improvedBulletPoints = [] } = data;
  if (improvedBulletPoints.length === 0) return "";

  const bulletCards = improvedBulletPoints.map((item, idx) => `
    <div class="bullet-card">
      <div class="bullet-compare-grid">
        <!-- Original -->
        <div class="bullet-box box-weak">
          <div class="bullet-box-label text-rose">Weak / Original Phrasing</div>
          <p class="bullet-text-weak font-mono">"${escapeHtml(item.original)}"</p>
        </div>

        <!-- Arrow indicator -->
        <div class="bullet-arrow">
          <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>

        <!-- Improved -->
        <div class="bullet-box box-strong">
          <div class="bullet-strong-header">
            <span class="bullet-box-label text-emerald">
              <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              High-Impact Enhanced Version
            </span>
            <button
              type="button"
              class="btn-copy-bullet"
              data-copy-text="${escapeHtml(item.improved)}"
              title="Copy to clipboard"
            >
              <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              <span>Copy</span>
            </button>
          </div>
          <p class="bullet-text-strong font-mono">"${escapeHtml(item.improved)}"</p>
        </div>
      </div>

      <div class="bullet-context">
        <strong class="text-blue">Engineering Context:</strong> ${escapeHtml(item.explanation)}
      </div>
    </div>
  `).join("");

  return `
    <div class="result-card">
      <div class="card-header">
        <div>
          <div class="card-eyebrow text-purple">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
            Resume Phrasing Optimization
          </div>
          <h3 class="card-title">AI-Enhanced Resume Bullet Points</h3>
          <p class="card-subtitle">Strengthening passive descriptions into active engineering statements without fabricating false achievements.</p>
        </div>
      </div>

      <div class="bullets-stack">${bulletCards}</div>
    </div>
  `;
}

/**
 * Renders the personalized upskilling roadmap
 */
export function renderLearningRoadmap(data) {
  const { learningRoadmap = [] } = data;
  if (learningRoadmap.length === 0) return "";

  const stepsHtml = learningRoadmap.map((step, idx) => `
    <div class="roadmap-card">
      <div class="roadmap-card-header">
        <div class="roadmap-title-group">
          <span class="roadmap-step-badge">${step.priority || idx + 1}</span>
          <h4 class="roadmap-skill-name">${escapeHtml(step.skill)}</h4>
        </div>
        <span class="badge badge-blue">Priority ${step.priority || idx + 1}</span>
      </div>

      <div class="roadmap-section">
        <div class="roadmap-section-label">Why It Matters for This Role:</div>
        <div class="roadmap-section-box">${escapeHtml(step.whyItMatters)}</div>
      </div>

      <div class="roadmap-section">
        <div class="roadmap-section-label text-blue">
          <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
          Learning Objective:
        </div>
        <div class="roadmap-section-box">${escapeHtml(step.beginnerObjective)}</div>
      </div>

      <div class="roadmap-section">
        <div class="roadmap-section-label text-emerald">
          <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 3.26-2.17-2.17a2.12 2.12 0 0 0-3 0L3.26 13.57a2.12 2.12 0 0 0 0 3l2.17 2.17a2.12 2.12 0 0 0 3 0L20.91 6.26a2.12 2.12 0 0 0 0-3Z"/></svg>
          Recommended Hands-On Project:
        </div>
        <div class="roadmap-section-box project-highlight">${escapeHtml(step.suggestedProject)}</div>
      </div>
    </div>
  `).join("");

  return `
    <div class="result-card">
      <div class="card-header">
        <div>
          <div class="card-eyebrow text-blue">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
            Targeted Skill Upskilling
          </div>
          <h3 class="card-title">Personalized Engineering Roadmap</h3>
          <p class="card-subtitle">Prioritized milestones to bridge missing requirements and qualify for this role.</p>
        </div>
      </div>

      <div class="grid-2-col">${stepsHtml}</div>
    </div>
  `;
}

/**
 * Renders final assessment verdict, justifications, and export toolbars
 */
export function renderFinalRecommendation(data) {
  const { finalRecommendation, candidate, matchScore } = data;
  const style = getCategoryStyle(finalRecommendation.category);

  const reasonsList = (finalRecommendation.reasons || []).map((r) => `
    <div class="verdict-reason-item">
      <svg class="icon-xs ${style.textClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      <span>${escapeHtml(r)}</span>
    </div>
  `).join("");

  return `
    <div class="result-card verdict-card ${style.borderClass}">
      <div class="verdict-header">
        <div>
          <div class="card-eyebrow text-blue">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
            Executive Recruiter Assessment
          </div>
          <h3 class="verdict-title">
            Final Recommendation: <span class="${style.textClass}">${escapeHtml(finalRecommendation.category)}</span>
          </h3>
        </div>

        <span class="badge ${style.badgeClass} text-base-badge">
          ${escapeHtml(finalRecommendation.category)}
        </span>
      </div>

      <div class="verdict-body">
        <div class="sub-heading-sm text-slate-300">Key Evaluation Factors & Justifications:</div>
        <div class="verdict-reasons-list">${reasonsList}</div>
      </div>

      <div class="export-actions-bar">
        <div class="export-btn-group">
          <button type="button" id="btn-export-json" class="btn btn-secondary">
            <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Export JSON</span>
          </button>

          <button type="button" id="btn-copy-markdown" class="btn btn-secondary">
            <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            <span id="copy-md-label">Copy Summary</span>
          </button>

          <button type="button" id="btn-print-report" class="btn btn-secondary">
            <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>
            <span>Print Report</span>
          </button>
        </div>

        <button type="button" id="btn-analyze-another" class="btn btn-primary">
          <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
          <span>Analyze Another Resume</span>
        </button>
      </div>
    </div>
  `;
}
