export interface CandidateInfo {
  name: string;
  education: string;
  degree?: string;
  technicalSkills: string[];
  programmingLanguages: string[];
  frameworks: string[];
  databases: string[];
  tools: string[];
  projects: string[];
  certifications?: string[];
  experience?: string;
  achievements?: string[];
}

export interface JobRequirements {
  requiredSkills: string[];
  preferredSkills: string[];
  programmingLanguages: string[];
  frameworks: string[];
  tools: string[];
  experienceRequirements: string;
  educationRequirements: string;
  keywords: string[];
}

export interface MatchScores {
  overall: number;
  technicalSkills: number;
  projects: number;
  education: number;
  experience: number;
  keywords: number;
}

export interface MatchingSkill {
  name: string;
  category?: string;
  evidence?: string;
}

export interface SkillGapItem {
  name: string;
  category?: string;
  status: 'Completely missing' | 'Mentioned but weakly demonstrated' | 'Strongly demonstrated';
  importance?: 'High' | 'Medium' | 'Low' | string;
  context?: string;
}

export interface ProjectFeedback {
  projectName: string;
  relevantTechnologies: string[];
  relevanceScore: number;
  whyRelevant: string;
  improvementSuggestions: string;
}

export interface ImprovedBulletPoint {
  original: string;
  improved: string;
  explanation: string;
}

export interface LearningStep {
  priority: number;
  skill: string;
  whyItMatters: string;
  beginnerObjective: string;
  suggestedProject: string;
}

export interface AtsAnalysis {
  keywordCoverage: number;
  issues: string[];
  recommendations: string[];
  disclaimer?: string;
}

export interface FinalRecommendation {
  category: 'Strong Match' | 'Good Match' | 'Moderate Match' | 'Weak Match';
  reasons: string[];
}

export interface ResumeAnalysisResult {
  candidate: CandidateInfo;
  jobRequirements: JobRequirements;
  matchScore: MatchScores;
  matchingSkills: (string | MatchingSkill)[];
  missingSkills: (string | SkillGapItem)[];
  weakSkills: (string | SkillGapItem)[];
  projectAnalysis: ProjectFeedback[];
  resumeSuggestions: string[];
  improvedBulletPoints: ImprovedBulletPoint[];
  learningRoadmap: LearningStep[];
  atsAnalysis: AtsAnalysis;
  finalRecommendation: FinalRecommendation;
  rawAnalysisDate?: string;
}

export interface SampleData {
  id: string;
  title: string;
  role: string;
  resumeFileName: string;
  resumeText: string;
  jobDescription: string;
}
