import {
  Bot,
  Download,
  TrendingUp,
  Upload,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { recentActivity } from "@/lib/mock-data";

const activityIcons = {
  upload: Upload,
  chart: TrendingUp,
  ai: Bot,
  users: Users,
  export: Download,
};

export function ActivityFeed() {
  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <p className="text-sm text-gray-500">Latest program updates</p>
      </CardHeader>
      <CardContent>
        {/* Future: Supabase realtime activity feed with role-filtered events */}
        <ul className="space-y-4">
          {recentActivity.map((item) => {
            const Icon = activityIcons[item.icon];
            return (
              <li key={item.id} className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-uw-lavender-light">
                  <Icon className="h-3.5 w-3.5 text-uw-purple" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-700 leading-snug">{item.text}</p>
                  <p className="mt-0.5 text-xs text-gray-400">{item.time}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
