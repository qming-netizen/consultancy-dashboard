"use client";

import { ChevronDown } from "lucide-react";

interface FilterSelectProps {
  label: string;
  options: string[];
  defaultValue: string;
}

function FilterSelect({ label, options, defaultValue }: FilterSelectProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <div className="relative">
        <select
          defaultValue={defaultValue}
          className="appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 shadow-sm hover:border-gray-300 focus:border-uw-purple focus:outline-none focus:ring-2 focus:ring-uw-purple/20 cursor-pointer min-w-[160px]"
          // Future: wire to Supabase query filters / Airtable views
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
      </div>
    </div>
  );
}

export function DashboardHeader() {
  return (
    <header className="border-b border-gray-200/80 bg-white px-6 py-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
            Consultancy Intelligence Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Volunteer, client, and project insights in one place
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <FilterSelect
            label="Program Type"
            options={["All", "Volunteer Projects", "Paid Projects"]}
            defaultValue="All"
          />
          <FilterSelect
            label="Quarter"
            options={["Spring 2026", "Summer 2026", "Fall 2026"]}
            defaultValue="Spring 2026"
          />
          <FilterSelect
            label="Project Status"
            options={["All", "Active", "Completed", "At Risk"]}
            defaultValue="All"
          />
        </div>
      </div>
    </header>
  );
}
