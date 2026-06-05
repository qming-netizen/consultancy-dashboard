import { Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { roleAccess } from "@/lib/mock-data";

export function RoleBasedAccess() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-uw-purple" />
          <CardTitle>Role-Based Access</CardTitle>
        </div>
        <p className="text-sm text-gray-500">
          Preview of permissions by team role
        </p>
      </CardHeader>
      <CardContent>
        {/* Future: Supabase Auth + RLS — enforce these scopes per logged-in user */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {roleAccess.map((role) => (
            <div
              key={role.role}
              className="rounded-lg border border-gray-100 bg-gray-50/50 p-4"
            >
              <p className="text-sm font-semibold text-uw-purple">{role.role}</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">
                {role.permissions}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
