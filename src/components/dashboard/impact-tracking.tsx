import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { deliverableImpact, impactMetrics } from "@/lib/mock-data";

export function ImpactTracking() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Deliverable Impact Tracking
        </h2>
        <p className="text-sm text-gray-500">
          Brand performance metrics across channels
        </p>
      </div>

      {/* Future: aggregate from Airtable Deliverables + social API metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {impactMetrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                {metric.label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-uw-purple">
                {metric.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Deliverable Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="pb-3 pr-4 font-medium text-gray-500">Project</th>
                  <th className="pb-3 pr-4 font-medium text-gray-500">Deliverable</th>
                  <th className="pb-3 pr-4 font-medium text-gray-500">Channel</th>
                  <th className="pb-3 font-medium text-gray-500">Engagement</th>
                </tr>
              </thead>
              <tbody>
                {deliverableImpact.map((row) => (
                  <tr
                    key={`${row.project}-${row.deliverable}`}
                    className="border-b border-gray-50 last:border-0"
                  >
                    <td className="py-3 pr-4 font-medium text-gray-900">
                      {row.project}
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{row.deliverable}</td>
                    <td className="py-3 pr-4 text-gray-600">{row.channel}</td>
                    <td className="py-3 text-gray-600">{row.engagement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
