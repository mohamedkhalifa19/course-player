"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { List, MessageSquare, CircleHelp, Trophy } from "lucide-react";

interface VideoPlayerProps {
  title: string;
  isWide: boolean;
  onToggleWide: () => void;
  activeLessonTitle: string;
  onGoToCurriculum: () => void;
  onGoToComments: () => void;
  onOpenQuestion: () => void;
  onOpenLeaderboard: () => void;
}
interface IconButtonProps {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

function IconButton({ label, icon, onClick }: IconButtonProps) {
  return (
    <Button
      variant="outline"
      size="icon"
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      {icon}
    </Button>
  );
}
export default function VideoPlayer({
  title,
  isWide,
  onToggleWide,
  activeLessonTitle,
  onGoToComments,
  onGoToCurriculum,
  onOpenLeaderboard,
  onOpenQuestion,
}: VideoPlayerProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [wrapperHeight, setWrapperHeight] = useState(0);

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth < 768);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (wrapperRef.current) {
      setWrapperHeight(wrapperRef.current.getBoundingClientRect().height);
    }
  }, [isWide]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => {
        // Autoplay may be blocked by the browser — fail silently.
      });
    } else {
      video.pause();
    }
  }, [isPlaying]);

  const showSticky = isMobile && isStuck;

  const handleMaximize = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be unavailable (e.g. iOS Safari, or Auto-Rotate locked) — fail silently.
    }
  };

  return (
    <div className="space-y-4">
      {" "}
      <div>
        <div ref={sentinelRef} />

        {showSticky && <div style={{ height: wrapperHeight }} />}

        <div
          ref={wrapperRef}
          className={
            showSticky
              ? "fixed left-0 top-0 z-40 w-full shadow-xl"
              : "relative w-full"
          }
        >
          <div className="group relative aspect-video w-full overflow-hidden bg-black">
            {/* Video */}
            <video
              ref={videoRef}
              src="/preview.mp4"
              className="h-full w-full object-cover"
              muted
              loop
              playsInline
            />

            {/* Center Play/Pause Button */}
            <button
              onClick={() => setIsPlaying((prev) => !prev)}
              className="absolute inset-0 flex items-center justify-center"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400 text-black shadow-lg transition group-hover:scale-105">
                {isPlaying ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="currentColor"
                  >
                    <rect x="3" y="2" width="4" height="14" />
                    <rect x="11" y="2" width="4" height="14" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="currentColor"
                  >
                    <path d="M4 2l12 7-12 7V2z" />
                  </svg>
                )}
              </span>
            </button>

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent px-4 py-3">
              <div className="flex justify-end  w-full gap-2">
                {!isMobile && (
                  <button
                    onClick={onToggleWide}
                    className="rounded border border-white/30 px-3 py-1 text-xs text-white hover:bg-white/10"
                  >
                    {isWide ? "Standard" : "Wide"}
                  </button>
                )}

                <button
                  onClick={handleMaximize}
                  className="rounded border border-white/30 px-3 py-1 text-xs text-white hover:bg-white/10"
                >
                  Maximize
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <IconButton
          label="Jump to curriculum"
          icon={<List className="h-4 w-4" />}
          onClick={onGoToCurriculum}
        />

        <IconButton
          label="Jump to comments"
          icon={<MessageSquare className="h-4 w-4" />}
          onClick={onGoToComments}
        />

        <IconButton
          label="Ask a question"
          icon={<CircleHelp className="h-4 w-4" />}
          onClick={onOpenQuestion}
        />

        <IconButton
          label="Open leaderboard"
          icon={<Trophy className="h-4 w-4" />}
          onClick={onOpenLeaderboard}
        />
      </div>
    </div>
  );
}
