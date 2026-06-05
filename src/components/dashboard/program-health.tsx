"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  projectsByTypeData,
  satisfactionTrendData,
} from "@/lib/mock-data";

export function ProgramHealth() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Program Health Overview</CardTitle>
        <p className="text-sm text-gray-500">
          Satisfaction trends and project completions by type
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Future: fetch time-series from Supabase / Airtable analytics */}
          <div>
            <p className="mb-4 text-sm font-medium text-gray-700">
              Satisfaction Over Time
            </p>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={satisfactionTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  dataKey="quarter"
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                  tickLine={false}
                  axisLine={{ stroke: "#E5E7EB" }}
                />
                <YAxis
                  domain={[3.8, 5]}
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                  tickLine={false}
                  axisLine={{ stroke: "#E5E7EB" }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #E5E7EB",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Line
                  type="monotone"
                  dataKey="volunteer"
                  name="Volunteer Satisfaction"
                  stroke="#4B2E83"
                  strokeWidth={2}
                  dot={{ fill: "#4B2E83", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="client"
                  name="Client Satisfaction"
                  stroke="#B7A9D6"
                  strokeWidth={2}
                  dot={{ fill: "#B7A9D6", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div>
            <p className="mb-4 text-sm font-medium text-gray-700">
              Completed Projects by Type
            </p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={projectsByTypeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                  tickLine={false}
                  axisLine={{ stroke: "#E5E7EB" }}
                />
                <YAxis
                  type="category"
                  dataKey="type"
                  width={110}
                  tick={{ fontSize: 10, fill: "#6B7280" }}
                  tickLine={false}
                  axisLine={{ stroke: "#E5E7EB" }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #E5E7EB",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="count"
                  name="Projects"
                  fill="#4B2E83"
                  radius={[0, 4, 4, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
