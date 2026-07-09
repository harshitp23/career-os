"use server";

import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { analysisSchema } from "./schemas";

export async function analyzeResume(resumeText: string, jobDescription: string) {
  const { object } = await generateObject({
    model: google("gemini-2.5-flash"),
    schema: analysisSchema,
    prompt: `You are an expert technical recruiter. Compare the candidate's resume against the job description. Identify their match score, strengths, skill gaps, concrete resume improvement suggestions, and missing keywords an ATS would look for.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}`,
  });

  return object;
}