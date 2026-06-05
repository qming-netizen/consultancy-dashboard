import { TrendingDown, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { kpiCards } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {kpiCards.map((kpi) => (
        <Card key={kpi.label} className="hover:shadow-md transition-shadow">
          <CardContent className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              {kpi.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              {kpi.value}
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              {kpi.trendUp ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-emerald-600" />
              )}
              <span
                className={cn(
                  "text-xs font-medium",
                  kpi.trendUp ? "text-emerald-600" : "text-emerald-600"
                )}
              >
                {kpi.trend}
              </span>
              <span className="text-xs text-gray-400">{kpi.trendLabel}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
