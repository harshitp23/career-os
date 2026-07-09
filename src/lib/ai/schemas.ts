import { z } from "zod";

export const analysisSchema = z.object({
  matchScore: z.number().min(0).max(100).describe("Overall fit 0-100"),
  summary: z.string().describe("2-3 sentence overall assessment"),
  strengths: z.array(
    z.object({
      area: z.string(),
      detail: z.string(),
    })
  ),
  gaps: z.array(
    z.object({
      skill: z.string(),
      importance: z.enum(["high", "medium", "low"]),
      howToAddress: z.string(),
    })
  ),
  suggestions: z.array(
    z.object({
      section: z.string(),
      improved: z.string(),
      rationale: z.string(),
    })
  ),
  missingKeywords: z.array(z.string()),
});

export type Analysis = z.infer<typeof analysisSchema>;