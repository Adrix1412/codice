import { useRef } from "react";

export default function Carousel({ children }) {
  const ref = useRef(null);
  const scrollBy = (dx) => ref.current?.scrollBy({ left: dx, behavior: "smooth" });

  return (
    <div>
      <div ref={ref} className="flex gap-4 overflow-x-auto scrollbar-thin pb-3">
        {children}
      </div>
      <div className="flex gap-2 mt-2">
        <button onClick={() => scrollBy(-300)}
          className="w-8 h-8 rounded-full border border-ink/15 bg-paper hover:bg-paper-2
                     flex items-center justify-center text-ink-soft hover:text-ink transition">
          ‹
        </button>
        <button onClick={() => scrollBy(300)}
          className="w-8 h-8 rounded-full border border-ink/15 bg-paper hover:bg-paper-2
                     flex items-center justify-center text-ink-soft hover:text-ink transition">
          ›
        </button>
      </div>
    </div>
  );
}
