"use client";

import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Building2,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/mock-data";

const iconMap = {
  "layout-dashboard": LayoutDashboard,
  "folder-kanban": FolderKanban,
  users: Users,
  "building-2": Building2,
  "message-square": MessageSquare,
  sparkles: Sparkles,
  "trending-up": TrendingUp,
  settings: Settings,
};

function NavLinks({ compact = false }: { compact?: boolean }) {
  return (
    <>
      {navItems.map((item) => {
        const Icon = iconMap[item.icon as keyof typeof iconMap];
        return (
          <button
            key={item.label}
            type="button"
            className={cn(
              "flex items-center gap-2 rounded-lg text-sm font-medium transition-colors shrink-0",
              compact ? "px-3 py-2" : "w-full gap-3 px-3 py-2.5",
              item.active
                ? "bg-uw-lavender-light text-uw-purple"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {item.label}
          </button>
        );
      })}
    </>
  );
}

export function MobileNav() {
  return (
    <div className="flex items-center gap-2 overflow-x-auto border-b border-gray-200/80 bg-white px-4 py-2 lg:hidden">
      <NavLinks compact />
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-gray-200/80 bg-white shrink-0">
      {/* Brand header — future: pull org name from Supabase settings */}
      <div className="flex items-center gap-3 border-b border-gray-200/80 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-uw-purple text-sm font-bold text-white">
          UW
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 leading-tight">
            UW Consultancy
          </p>
          <p className="text-xs text-gray-500">Intelligence Hub</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        <NavLinks />
      </nav>

      <div className="border-t border-gray-200/80 p-4">
        <div className="rounded-lg bg-uw-lavender-light/60 p-3">
          <p className="text-xs font-medium text-uw-purple">Spring 2026</p>
          <p className="mt-0.5 text-xs text-gray-600">Program cycle active</p>
        </div>
      </div>
    </aside>
  );
}
