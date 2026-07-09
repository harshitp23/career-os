"use server";

import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { analysisSchema } from "./schemas";

export async function analyzeResume(resumeFile: string, jobDescription: string) {
  const { object } = await generateObject({
    model: google("gemini-2.5-flash"),
    schema: analysisSchema,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `You are an expert technical recruiter. The attached PDF is a candidate's resume. Compare it against the job description below. Identify their match score, strengths, skill gaps, concrete resume improvement suggestions, and missing keywords an ATS would look for.

JOB DESCRIPTION:
${jobDescription}`,
          },
          {
            type: "file",
            data: resumeFile,
            mediaType: "application/pdf",
          },
        ],
      },
    ],
  });

  return object;
}