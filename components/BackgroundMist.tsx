function NextMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a19.9 19.9 0 0 0-1.996 3.218 18.758 18.758 0 0 0-.79 1.965 16.56 16.56 0 0 0-.364 1.005l-.033.11-.015.047-.006.021-.002.007v.003l-.001.004.004.002.018.008.094.039a16.366 16.366 0 0 0 1.195.439 18.582 18.582 0 0 0 2.06.53 20.069 20.069 0 0 0 2.895.37c.481.006.922.008 1.266.008h.101c.913-.001 2.717-.05 4.503-.37a20.08 20.08 0 0 0 2.06-.53 16.383 16.383 0 0 0 1.195-.439l.094-.039.018-.008.004-.002-.001-.004v-.003l-.002-.007-.006-.021-.015-.047-.033-.11a16.56 16.56 0 0 0-.364-1.005 18.758 18.758 0 0 0-.79-1.965 19.9 19.9 0 0 0-1.996-3.218C19.75 2.185 16.557.346 13.18.04a19.76 19.76 0 0 0-.364-.033C12.768.001 12.634 0 11.572 0zm-1.018 4.59v15.225l12.09-7.59-12.09-7.635z" />
    </svg>
  );
}

function TailwindMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.333 6.182 14.972 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.333 13.382 8.972 12 6.001 12z" />
    </svg>
  );
}

const spots = [
  { Icon: NextMark, top: "10%", left: "8%", w: "w-6 h-6" },
  { Icon: TailwindMark, top: "22%", left: "82%", w: "w-7 h-7" },
  { Icon: NextMark, top: "48%", left: "15%", w: "w-5 h-5" },
  { Icon: TailwindMark, top: "38%", left: "90%", w: "w-5 h-5" },
  { Icon: NextMark, top: "72%", left: "70%", w: "w-6 h-6" },
  { Icon: TailwindMark, top: "58%", left: "28%", w: "w-6 h-6" },
  { Icon: NextMark, top: "85%", left: "48%", w: "w-5 h-5" },
  { Icon: TailwindMark, top: "92%", left: "12%", w: "w-7 h-7" },
] as const;

export function BackgroundMist() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {spots.map(({ Icon, top, left, w }, i) => (
        <div
          key={i}
          className={`absolute text-white opacity-[0.03] ${w}`}
          style={{ top, left }}
        >
          <Icon className="h-full w-full" />
        </div>
      ))}
    </div>
  );
}
