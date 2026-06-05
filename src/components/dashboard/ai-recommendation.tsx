import { Bot, Lightbulb, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { aiRecommendation } from "@/lib/mock-data";

export function AiRecommendation() {
  return (
    <Card className="border-uw-purple/20 bg-uw-lavender-light/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-uw-purple" />
          <CardTitle>AI Recommendation Review</CardTitle>
        </div>
        <p className="text-sm text-gray-500">
          Constraint-aware analysis of program feedback
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Future: AI API pipeline — ingest feedback → apply program constraints → surface recommendation */}
        <div className="rounded-lg bg-white/80 p-4 border border-uw-purple/10">
          <div className="flex items-start gap-2">
            <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Feedback received
              </p>
              <p className="mt-1 text-sm italic text-gray-700">
                &ldquo;{aiRecommendation.feedback}&rdquo;
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-white/80 p-4 border border-uw-purple/10">
          <div className="flex items-start gap-2">
            <Bot className="mt-0.5 h-4 w-4 shrink-0 text-uw-purple" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                AI interpretation
              </p>
              <p className="mt-1 text-sm text-gray-700">
                {aiRecommendation.interpretation}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-uw-purple/5 p-4 border border-uw-purple/15">
          <div className="flex items-start gap-2">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-uw-purple" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-uw-purple">
                Recommendation
              </p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {aiRecommendation.recommendation}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
