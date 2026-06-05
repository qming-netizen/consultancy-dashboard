import { FileUp, FormInput, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function OutreachUpload() {
  return (
    <Card className="border-dashed border-uw-purple/25 bg-gradient-to-br from-white to-uw-lavender-light/20">
      <CardHeader>
        <CardTitle>Client Feedback Upload</CardTitle>
        <p className="text-sm text-gray-500">Outreach Manager tools</p>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          {/* Future: file upload → Supabase Storage + Airtable Client Feedback table */}
          <Button variant="default" size="sm">
            <FileUp className="h-4 w-4" />
            Upload Client Feedback
          </Button>
          {/* Future: Google Forms API sync for standardized review submissions */}
          <Button variant="secondary" size="sm">
            <FormInput className="h-4 w-4" />
            Import from Google Forms
          </Button>
          {/* Future: Supabase outreach_notes table with client relationship context */}
          <Button variant="outline" size="sm">
            <StickyNote className="h-4 w-4" />
            Add Outreach Notes
          </Button>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-gray-500">
          Outreach Managers can submit client reviews, update client relationship
          notes, and flag follow-up needs.
        </p>
      </CardContent>
    </Card>
  );
}
