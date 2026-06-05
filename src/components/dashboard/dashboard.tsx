import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { AiRecommendation } from "@/components/dashboard/ai-recommendation";
import { DashboardHeader } from "@/components/dashboard/header";
import { FeedbackIntelligence } from "@/components/dashboard/feedback-intelligence";
import { ImpactTracking } from "@/components/dashboard/impact-tracking";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { OutreachUpload } from "@/components/dashboard/outreach-upload";
import { ProgramHealth } from "@/components/dashboard/program-health";
import { RoleBasedAccess } from "@/components/dashboard/role-based-access";
import { MobileNav, Sidebar } from "@/components/dashboard/sidebar";
import { VolunteerClientReviews } from "@/components/dashboard/volunteer-client-reviews";

export function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50/80">
      <Sidebar />

      <div className="flex flex-1 flex-col min-w-0">
        <DashboardHeader />
        <MobileNav />

        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-[1600px] space-y-6">
            {/* Section 1: KPI overview */}
            <KpiCards />

            {/* Section 2–3: Program health + activity sidebar */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
              <ProgramHealth />
              <ActivityFeed />
            </div>

            {/* Section 4–5: AI feedback + recommendation */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <FeedbackIntelligence />
              <AiRecommendation />
            </div>

            {/* Section 6–7: Volunteer & client reviews */}
            <VolunteerClientReviews />

            {/* Section 8: Outreach upload */}
            <OutreachUpload />

            {/* Section 9: Impact tracking */}
            <ImpactTracking />

            {/* Section 10: Role-based access */}
            <RoleBasedAccess />
          </div>
        </main>
      </div>
    </div>
  );
}
