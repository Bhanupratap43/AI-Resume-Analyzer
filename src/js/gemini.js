/**
 * Gemini API Client Module
 * Communicates with the secure server-side Express backend endpoint
 */

/**
 * Sends resume (PDF base64 or text) and job description to server for Gemini 3.7 analysis
 * @param {Object} payload
 * @param {string} payload.jobDescription
 * @param {string} [payload.resumeFileBase64]
 * @param {string} [payload.resumeMimeType]
 * @param {string} [payload.resumeText]
 * @returns {Promise<Object>} The structured analysis result
 */
export async function analyzeResumeWithGemini(payload) {
  if (!payload.jobDescription || payload.jobDescription.trim().length === 0) {
    throw new Error("Job description is required to perform matching.");
  }

  if (!payload.resumeFileBase64 && (!payload.resumeText || payload.resumeText.trim().length === 0)) {
    throw new Error("Resume content (PDF or text) is required.");
  }

  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let data;
  try {
    data = await response.json();
  } catch (err) {
    throw new Error(`Server returned an invalid response (${response.status} ${response.statusText}).`);
  }

  if (!response.ok || !data.success) {
    const errorMsg = data?.error || `Analysis failed with status code ${response.status}.`;
    throw new Error(errorMsg);
  }

  return data.data;
}
