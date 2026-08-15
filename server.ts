import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { RESUME_ANALYZER_SYSTEM_INSTRUCTION, buildAnalysisUserPrompt } from "./server/prompt.js";

dotenv.config();

const PORT = 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    candidate: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        education: { type: Type.STRING },
        degree: { type: Type.STRING },
        technicalSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        programmingLanguages: { type: Type.ARRAY, items: { type: Type.STRING } },
        frameworks: { type: Type.ARRAY, items: { type: Type.STRING } },
        databases: { type: Type.ARRAY, items: { type: Type.STRING } },
        tools: { type: Type.ARRAY, items: { type: Type.STRING } },
        projects: { type: Type.ARRAY, items: { type: Type.STRING } },
        certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
        experience: { type: Type.STRING },
        achievements: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["name", "education", "technicalSkills", "programmingLanguages", "frameworks", "tools", "projects"],
    },
    jobRequirements: {
      type: Type.OBJECT,
      properties: {
        requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        preferredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        programmingLanguages: { type: Type.ARRAY, items: { type: Type.STRING } },
        frameworks: { type: Type.ARRAY, items: { type: Type.STRING } },
        tools: { type: Type.ARRAY, items: { type: Type.STRING } },
        experienceRequirements: { type: Type.STRING },
        educationRequirements: { type: Type.STRING },
        keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["requiredSkills", "preferredSkills", "programmingLanguages", "tools", "keywords"],
    },
    matchScore: {
      type: Type.OBJECT,
      properties: {
        overall: { type: Type.INTEGER },
        technicalSkills: { type: Type.INTEGER },
        projects: { type: Type.INTEGER },
        education: { type: Type.INTEGER },
        experience: { type: Type.INTEGER },
        keywords: { type: Type.INTEGER },
      },
      required: ["overall", "technicalSkills", "projects", "education", "experience", "keywords"],
    },
    matchingSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          evidence: { type: Type.STRING },
        },
        required: ["name"],
      },
    },
    missingSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          importance: { type: Type.STRING },
          status: { type: Type.STRING },
        },
        required: ["name", "status"],
      },
    },
    weakSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          status: { type: Type.STRING },
          context: { type: Type.STRING },
        },
        required: ["name", "status"],
      },
    },
    projectAnalysis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          projectName: { type: Type.STRING },
          relevantTechnologies: { type: Type.ARRAY, items: { type: Type.STRING } },
          relevanceScore: { type: Type.INTEGER },
          whyRelevant: { type: Type.STRING },
          improvementSuggestions: { type: Type.STRING },
        },
        required: ["projectName", "relevanceScore", "whyRelevant", "improvementSuggestions"],
      },
    },
    resumeSuggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    improvedBulletPoints: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          original: { type: Type.STRING },
          improved: { type: Type.STRING },
          explanation: { type: Type.STRING },
        },
        required: ["original", "improved", "explanation"],
      },
    },
    learningRoadmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          priority: { type: Type.INTEGER },
          skill: { type: Type.STRING },
          whyItMatters: { type: Type.STRING },
          beginnerObjective: { type: Type.STRING },
          suggestedProject: { type: Type.STRING },
        },
        required: ["priority", "skill", "whyItMatters", "beginnerObjective", "suggestedProject"],
      },
    },
    atsAnalysis: {
      type: Type.OBJECT,
      properties: {
        keywordCoverage: { type: Type.INTEGER },
        issues: { type: Type.ARRAY, items: { type: Type.STRING } },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
        disclaimer: { type: Type.STRING },
      },
      required: ["keywordCoverage", "issues", "recommendations"],
    },
    finalRecommendation: {
      type: Type.OBJECT,
      properties: {
        category: { type: Type.STRING },
        reasons: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["category", "reasons"],
    },
  },
  required: [
    "candidate",
    "jobRequirements",
    "matchScore",
    "matchingSkills",
    "missingSkills",
    "weakSkills",
    "projectAnalysis",
    "resumeSuggestions",
    "improvedBulletPoints",
    "learningRoadmap",
    "atsAnalysis",
    "finalRecommendation",
  ],
};

async function startServer() {
  const app = express();

  // Configure JSON parser with generous payload size for base64 PDFs
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      model: "gemini-3.7-flash",
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post("/api/analyze", async (req, res) => {
    try {
      const { jobDescription, resumeFileBase64, resumeMimeType, resumeText } = req.body;

      if (!jobDescription || jobDescription.trim().length === 0) {
        return res.status(400).json({ error: "Job description is required for analysis." });
      }

      const hasPdf = Boolean(resumeFileBase64 && resumeFileBase64.trim().length > 0);
      const hasText = Boolean(resumeText && resumeText.trim().length > 0);

      if (!hasPdf && !hasText) {
        return res.status(400).json({ error: "Please upload a resume (PDF) or provide resume text." });
      }

      const ai = getGeminiClient();

      const parts: any[] = [];

      // If PDF attached, send as multimodal inlineData
      if (hasPdf) {
        let cleanBase64 = resumeFileBase64;
        if (cleanBase64.includes(",")) {
          cleanBase64 = cleanBase64.split(",")[1];
        }
        parts.push({
          inlineData: {
            mimeType: resumeMimeType || "application/pdf",
            data: cleanBase64,
          },
        });
      }

      // Add text prompt
      const userPrompt = buildAnalysisUserPrompt(jobDescription, hasPdf ? undefined : resumeText);
      parts.push({ text: userPrompt });

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: { parts },
        config: {
          systemInstruction: RESUME_ANALYZER_SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          temperature: 0.2,
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response text received from Gemini API.");
      }

      let parsedData;
      try {
        parsedData = JSON.parse(responseText);
      } catch (parseErr) {
        // Fallback cleanup if model wrapped in markdown
        const cleaned = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
        parsedData = JSON.parse(cleaned);
      }

      parsedData.rawAnalysisDate = new Date().toISOString();

      return res.json({
        success: true,
        data: parsedData,
      });
    } catch (err: any) {
      console.error("Resume analysis error:", err);
      const message = err?.message || "An unexpected error occurred during resume evaluation.";
      return res.status(500).json({
        error: message,
        details: err?.toString(),
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Resume Analyzer server running on http://localhost:${PORT}`);
  });
}

startServer();
