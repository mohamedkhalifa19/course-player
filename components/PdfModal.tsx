import Modal from "./Modal";
import { Lesson } from "@/data/course";

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: Lesson | null;
}

export default function PdfModal({ isOpen, onClose, lesson }: PdfModalProps) {
  if (!lesson) return null;
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={lesson.title}
      widthClass="max-w-4xl"
    >
      <div className="flex h-[75vh] items-center justify-center rounded-lg border border-dashed border-line bg-white/60">
        {lesson.fileUrl ? (
          <iframe
            src={lesson.fileUrl}
            title={lesson.title}
            className="h-full w-full rounded-lg"
          />
        ) : (
          <p className="font-mono text-xs text-ink/40">No file attached.</p>
        )}
      </div>
    </Modal>
  );
}
