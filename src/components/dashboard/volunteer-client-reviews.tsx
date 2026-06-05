import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { clientReviews, volunteerReviews } from "@/lib/mock-data";

function riskVariant(level: string) {
  if (level === "Low") return "success" as const;
  if (level === "Medium") return "warning" as const;
  return "danger" as const;
}

export function VolunteerClientReviews() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* Future: pull from Airtable Volunteers + Google Forms client ratings */}
      <Card>
        <CardHeader>
          <CardTitle>Volunteer Review Snapshot</CardTitle>
          <p className="text-sm text-gray-500">Top performers this quarter</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="pb-3 pr-4 font-medium text-gray-500">Volunteer Name</th>
                  <th className="pb-3 pr-4 font-medium text-gray-500">Projects Completed</th>
                  <th className="pb-3 pr-4 font-medium text-gray-500">Avg Client Rating</th>
                  <th className="pb-3 font-medium text-gray-500">Strengths</th>
                </tr>
              </thead>
              <tbody>
                {volunteerReviews.map((v) => (
                  <tr key={v.name} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4 font-medium text-gray-900">{v.name}</td>
                    <td className="py-3 pr-4 text-gray-600">{v.projectsCompleted}</td>
                    <td className="py-3 pr-4 text-gray-600">{v.avgClientRating}</td>
                    <td className="py-3 text-gray-600">{v.strengths}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Future: pull from Airtable Clients + outreach relationship scores in Supabase */}
      <Card>
        <CardHeader>
          <CardTitle>Client Review Snapshot</CardTitle>
          <p className="text-sm text-gray-500">Client relationship health</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="pb-3 pr-4 font-medium text-gray-500">Client Organization</th>
                  <th className="pb-3 pr-4 font-medium text-gray-500">Projects</th>
                  <th className="pb-3 pr-4 font-medium text-gray-500">Avg Volunteer Rating</th>
                  <th className="pb-3 font-medium text-gray-500">Risk Level</th>
                </tr>
              </thead>
              <tbody>
                {clientReviews.map((c) => (
                  <tr key={c.organization} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4 font-medium text-gray-900">{c.organization}</td>
                    <td className="py-3 pr-4 text-gray-600">{c.projects}</td>
                    <td className="py-3 pr-4 text-gray-600">{c.avgVolunteerRating}</td>
                    <td className="py-3">
                      <Badge variant={riskVariant(c.riskLevel)}>{c.riskLevel}</Badge>
                    </td>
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
