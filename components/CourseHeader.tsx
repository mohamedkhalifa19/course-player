"use client";

interface CourseHeaderProps {
  title: string;
}

export default function CourseHeader({ title }: CourseHeaderProps) {
  return (
    <div className="mb-4 space-y-3">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        Home &gt; Courses &gt; Course &gt; Details
      </p>

      <h1 className="font-display text-2xl font-medium md:text-3xl">{title}</h1>
    </div>
  );
}
