"use client";

import { useState } from "react";
import { MoveRight } from "lucide-react"; // Import an arrow icon (e.g., from lucide-react)

import { Comment } from "@/data/course";

// Ensure your components/ui/avatar includes AvatarImage
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface CommentsProps {
  comments: Comment[];
  onSubmit: (body: string) => void;
}

export default function Comments({ comments, onSubmit }: CommentsProps) {
  const [draft, setDraft] = useState("");

  const handleSubmit = () => {
    const value = draft.trim();

    if (!value) return;

    onSubmit(value);
    setDraft("");
  };

  return (
    <section
      id="comments"
      className="max-w-2xl scroll-mt-24 font-sans text-[#1a1a1a]"
    >
      {/* Section Title */}
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">Comments</h2>

      {/* Comments List */}
      <div className="divide-y divide-zinc-100">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4 py-6 first:pt-0">
            {/* Avatar container */}
            <Avatar className="h-14 w-14 shrink-0 rounded-full border border-zinc-100">
              {/* Assuming comment object might include an avatar URL, e.g., comment.avatar */}
              <AvatarImage
                src={"/images/joseph.jpg"}
                alt={comment.name}
                className="object-cover object-center"
              />
              <AvatarFallback className="bg-zinc-100 text-sm font-medium text-zinc-600">
                {comment.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            {/* Comment Metadata & Content */}
            <div className="space-y-1.5 pt-1">
              <div className="space-y-0.5">
                <h3 className="text-sm font-medium text-zinc-700 leading-none">
                  {comment.name}
                </h3>
                <p className="text-xs text-zinc-400">{comment.date}</p>
              </div>

              <p className="text-sm leading-relaxed text-zinc-500 font-light">
                {comment.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* New Comment Form */}
      <div className="mt-8 space-y-4">
        <Textarea
          rows={5}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a comment"
          className="w-full resize-none rounded-md border border-zinc-200 p-4 text-sm shadow-sm placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-300"
        />

        <Button
          onClick={handleSubmit}
          className="inline-flex items-center gap-2 rounded-md bg-[#3cb49b] px-5 py-5 text-sm font-medium text-white transition-colors hover:bg-[#329983]"
        >
          Submit Review
          <MoveRight className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}
