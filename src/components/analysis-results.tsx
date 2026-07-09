import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Analysis } from "@/lib/ai/schemas";

function ScoreRing({ score }: { score: number }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 75 ? "#16a34a" : score >= 50 ? "#d97706" : "#dc2626";

  return (
    <div className="relative h-32 w-32 shrink-0">
      <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="currentColor"
          strokeWidth="10" className="text-muted/20" />
        <circle cx="60" cy="60" r={radius} fill="none" stroke={color}
          strokeWidth="10" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold">{score}</span>
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}

const importanceColor = {
  high: "bg-red-100 text-red-700 border-red-200",
  medium: "bg-amber-100 text-amber-700 border-amber-200",
  low: "bg-green-100 text-green-700 border-green-200",
} as const;

export function AnalysisResults({ result }: { result: Analysis }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="flex items-center gap-6 pt-6">
          <ScoreRing score={result.matchScore} />
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">Match Score</h2>
            <p className="text-sm text-muted-foreground">{result.summary}</p>
          </div>
        </CardContent>
      </Card>

      {result.strengths.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Strengths</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {result.strengths.map((s, i) => (
              <div key={i}>
                <p className="font-medium">{s.area}</p>
                <p className="text-sm text-muted-foreground">{s.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Skill Gaps</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {result.gaps.map((g, i) => (
            <div key={i} className="rounded-lg border p-4">
              <div className="mb-1 flex items-center gap-2">
                <span className="font-medium">{g.skill}</span>
                <Badge variant="outline" className={importanceColor[g.importance]}>
                  {g.importance}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{g.howToAddress}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {result.suggestions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Resume Suggestions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.suggestions.map((s, i) => (
              <div key={i} className="rounded-lg border p-4">
                <p className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
                  {s.section}
                </p>
                <p className="text-sm">{s.improved}</p>
                <p className="mt-2 text-xs text-muted-foreground">{s.rationale}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Missing ATS Keywords</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {result.missingKeywords.map((k, i) => (
            <Badge key={i} variant="secondary">{k}</Badge>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}