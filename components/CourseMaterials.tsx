"use client";

import { BookOpen, Clock, Globe, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CourseMaterialsProps {
  instructor: string;
  duration: string;
  lessons: number;
  enrolled: number;
  language: string;
}

interface StatRowProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

function StatRow({ icon, label, value }: StatRowProps) {
  return (
    <div className="flex items-center justify-between border-b py-3 last:border-b-0">
      <div className="flex items-center gap-2 text-sm font-medium text-teal-600">
        {icon}
        <span>{label}:</span>
      </div>
      <span className="text-sm font-semibold text-slate-900">{value}</span>
    </div>
  );
}

export default function CourseMaterials({
  instructor,
  duration,
  lessons,
  enrolled,
  language,
}: CourseMaterialsProps) {
  return (
    <div className="border-0 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Course Materials</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-x-8 sm:grid-cols-2">
          {/* Left column */}
          <div>
            <StatRow
              icon={<Clock className="h-4 w-4" />}
              label="Duration"
              value={duration}
            />
            <StatRow
              icon={<BookOpen className="h-4 w-4" />}
              label="Lessons"
              value={lessons}
            />
            <StatRow
              icon={<Users className="h-4 w-4" />}
              label="Enrolled"
              value={`${enrolled} students`}
            />
            <StatRow
              icon={<Globe className="h-4 w-4" />}
              label="Language"
              value={language}
            />
          </div>

          {/* Right column */}
          <div>
            <StatRow
              icon={<Clock className="h-4 w-4" />}
              label="Duration"
              value={duration}
            />
            <StatRow
              icon={<BookOpen className="h-4 w-4" />}
              label="Lessons"
              value={lessons}
            />
            <StatRow
              icon={<Users className="h-4 w-4" />}
              label="Enrolled"
              value={`${enrolled} students`}
            />
            <StatRow
              icon={<Globe className="h-4 w-4" />}
              label="Language"
              value={language}
            />
          </div>
        </div>
      </CardContent>
    </div>
  );
}
