/**
 * Mock data for the Consultancy Intelligence Dashboard prototype.
 *
 * Future integration points:
 * - Airtable: projects, volunteers, clients, deliverables (replace arrays below)
 * - Google Forms API: client & volunteer feedback submissions
 * - Supabase: auth, role-based access, activity feed, outreach notes
 * - AI API (OpenAI/Anthropic): feedback summaries, theme extraction, recommendations
 */

export const kpiCards = [
  {
    label: "Total Projects",
    value: "52",
    trend: "+8%",
    trendLabel: "from last quarter",
    trendUp: true,
  },
  {
    label: "Active Projects",
    value: "18",
    trend: "+3",
    trendLabel: "from last quarter",
    trendUp: true,
  },
  {
    label: "Volunteer Satisfaction",
    value: "4.6 / 5",
    trend: "+0.2",
    trendLabel: "from last quarter",
    trendUp: true,
  },
  {
    label: "Client Satisfaction",
    value: "4.7 / 5",
    trend: "+0.1",
    trendLabel: "from last quarter",
    trendUp: true,
  },
  {
    label: "Completion Rate",
    value: "89%",
    trend: "+4%",
    trendLabel: "from last quarter",
    trendUp: true,
  },
  {
    label: "Projects At Risk",
    value: "4",
    trend: "-2",
    trendLabel: "from last quarter",
    trendUp: false,
  },
];

// Satisfaction trends over quarters — future: query Supabase analytics views
export const satisfactionTrendData = [
  { quarter: "Fall 2025", volunteer: 4.2, client: 4.3 },
  { quarter: "Winter 2026", volunteer: 4.4, client: 4.5 },
  { quarter: "Spring 2026", volunteer: 4.5, client: 4.6 },
  { quarter: "Summer 2026", volunteer: 4.6, client: 4.7 },
];

// Completed projects by type — future: aggregate from Airtable Projects table
export const projectsByTypeData = [
  { type: "Website & UX", count: 14 },
  { type: "Social Media", count: 11 },
  { type: "Content Strategy", count: 9 },
  { type: "Brand Design", count: 8 },
  { type: "Market Research", count: 6 },
  { type: "Paid Consulting", count: 4 },
];

export const aiFeedbackSummary =
  "Most volunteer feedback this quarter is positive, with recurring strengths in project ownership, communication, and client collaboration. The most common challenges are unclear project scope, delayed client responses, and inconsistent midpoint check-ins.";

export const feedbackThemes = [
  "Scope Clarity",
  "Client Responsiveness",
  "Volunteer Workload",
  "Communication Quality",
];

export const aiRecommendation = {
  feedback:
    "We should collaborate with Microsoft or Google to get bigger clients.",
  interpretation:
    "This suggestion is valuable but currently outside the program's primary partnership scope. UW Consultancy is designed to support nonprofits, small businesses, and startups in the Seattle area through 10–12 week projects with approximately 5–7 volunteer hours per week.",
  recommendation:
    "Consider creating a separate long-term strategic partnership pipeline while keeping the current community-based project model.",
};

// Future: sync from Airtable Volunteers + Google Forms ratings
export const volunteerReviews = [
  {
    name: "Mia Chen",
    projectsCompleted: 4,
    avgClientRating: 4.9,
    strengths: "UX Research, Communication",
  },
  {
    name: "Daniel Lee",
    projectsCompleted: 3,
    avgClientRating: 4.7,
    strengths: "Social Media, Strategy",
  },
  {
    name: "Aisha Khan",
    projectsCompleted: 2,
    avgClientRating: 4.8,
    strengths: "Design, Client Management",
  },
];

// Future: sync from Airtable Clients + outreach notes in Supabase
export const clientReviews = [
  {
    organization: "ReWA",
    projects: 2,
    avgVolunteerRating: 4.8,
    riskLevel: "Low" as const,
  },
  {
    organization: "North Star Writing",
    projects: 1,
    avgVolunteerRating: 4.5,
    riskLevel: "Low" as const,
  },
  {
    organization: "Honey Gold Naturals",
    projects: 1,
    avgVolunteerRating: 4.2,
    riskLevel: "Medium" as const,
  },
  {
    organization: "Yakima Eco Solutions",
    projects: 1,
    avgVolunteerRating: 3.8,
    riskLevel: "Medium" as const,
  },
];

export const impactMetrics = [
  { label: "Instagram Reach", value: "4,200" },
  { label: "LinkedIn Engagement", value: "8.1%" },
  { label: "Newsletter Click Rate", value: "12.4%" },
  { label: "Published Deliverables", value: "16" },
];

// Future: Brand Manager uploads → Airtable Deliverables + social metrics
export const deliverableImpact = [
  {
    project: "ReWA Website Redesign",
    deliverable: "Impact Post",
    channel: "Instagram",
    engagement: "1,240 reach",
  },
  {
    project: "BETTR Analytics",
    deliverable: "Strategy Highlight",
    channel: "LinkedIn",
    engagement: "8.1% engagement",
  },
  {
    project: "Honey Gold Naturals",
    deliverable: "Brand Visuals",
    channel: "Instagram",
    engagement: "930 reach",
  },
];

// Future: Supabase activity log with real-time subscriptions
export const recentActivity = [
  {
    id: 1,
    text: "Outreach Manager uploaded client feedback for ReWA",
    time: "2 hours ago",
    icon: "upload" as const,
  },
  {
    id: 2,
    text: "Brand Manager added Instagram metrics for BETTR Analytics",
    time: "5 hours ago",
    icon: "chart" as const,
  },
  {
    id: 3,
    text: 'AI flagged "scope clarity" as a recurring issue',
    time: "Yesterday",
    icon: "ai" as const,
  },
  {
    id: 4,
    text: "Community Manager reviewed volunteer satisfaction trends",
    time: "Yesterday",
    icon: "users" as const,
  },
  {
    id: 5,
    text: "Susan exported Spring 2026 program report",
    time: "2 days ago",
    icon: "export" as const,
  },
];

// Future: Supabase RLS policies per role
export const roleAccess = [
  {
    role: "Community Manager",
    permissions: "Volunteer feedback, project health, matching insights",
  },
  {
    role: "Outreach Manager",
    permissions: "Client feedback, client notes, relationship tracking",
  },
  {
    role: "Program Director",
    permissions: "Executive overview, reports, funding impact",
  },
  {
    role: "Brand Manager",
    permissions: "Deliverable performance, social media metrics, impact stories",
  },
];

export const navItems = [
  { label: "Overview", icon: "layout-dashboard", active: true },
  { label: "Projects", icon: "folder-kanban", active: false },
  { label: "Volunteers", icon: "users", active: false },
  { label: "Clients", icon: "building-2", active: false },
  { label: "Feedback", icon: "message-square", active: false },
  { label: "AI Insights", icon: "sparkles", active: false },
  { label: "Impact Tracking", icon: "trending-up", active: false },
  { label: "Settings", icon: "settings", active: false },
];
