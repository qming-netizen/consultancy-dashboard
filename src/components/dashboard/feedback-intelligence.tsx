import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { aiFeedbackSummary, feedbackThemes } from "@/lib/mock-data";

export function FeedbackIntelligence() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-uw-lavender-light">
            <Sparkles className="h-4 w-4 text-uw-purple" />
          </div>
          <div>
            <CardTitle>AI Feedback Summary</CardTitle>
            <p className="text-sm text-gray-500">Quarterly theme analysis</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Future: generate via AI API from Google Forms + Airtable feedback records */}
        <p className="text-sm leading-relaxed text-gray-700">
          {aiFeedbackSummary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {feedbackThemes.map((theme) => (
            <Badge key={theme}>{theme}</Badge>
          ))}
        </div>
        <Button variant="outline" className="mt-5" size="sm">
          View Detailed AI Analysis
        </Button>
      </CardContent>
    </Card>
  );
}
