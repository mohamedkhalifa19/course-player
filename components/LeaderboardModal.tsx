import Modal from "./Modal";
import { LeaderboardEntry } from "@/data/course";

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseTitle: string;
  entries: LeaderboardEntry[];
}

export default function LeaderboardModal({
  isOpen,
  onClose,
  courseTitle,
  entries,
}: LeaderboardModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={courseTitle}
      widthClass="max-w-md"
    >
      <h3 className="text-center font-display text-lg font-bold text-ink">
        Leaderboard
      </h3>

      <div className="mt-4 flex items-center gap-3 rounded-xl bg-teal/10 px-4 py-3">
        <span className="text-2xl" aria-hidden="true">
          💪
        </span>
        <p className="text-sm leading-snug text-ink/80">
          عظيم يا صديقي..اداءك في الكورس ده
        </p>
      </div>

      <ol className="mt-5 space-y-3">
        {entries.map((e) => (
          <li
            key={e.rank}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
              e.rank <= 3
                ? "border-gold/60 bg-gold/10"
                : "border-line bg-white/60"
            }`}
          >
            <span className="w-5 text-center font-mono text-xs text-ink/40">
              {e.rank}
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal/15 font-mono text-xs text-teal">
              {e.name.charAt(0)}
            </span>
            <span className="flex-1 text-sm font-medium text-ink">
              {e.name}
            </span>
            <span className="font-mono text-xs text-teal">{e.points} pts</span>
          </li>
        ))}
      </ol>
    </Modal>
  );
}
