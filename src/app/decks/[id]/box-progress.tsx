import type { CSSProperties } from "react";
import { BOXES, type Box } from "@/domain/leitner";

/**
 * How many Cards sit in each Leitner Box, as five bars.
 * Colour runs from pink (Box 1, still learning) to mint (Box 5, known).
 * Each bar is its share of the whole Deck, so the bars show where the Cards are.
 */
export function BoxProgress({ counts }: { counts: Record<Box, number> }) {
  const total = Math.max(1, BOXES.reduce((sum, box) => sum + counts[box], 0));

  return (
    <ul className="box-progress" aria-label="Cards per box">
      {BOXES.map((box) => (
        <li
          key={box}
          className={`box-progress-item box-${box}`}
          style={{ "--fill": counts[box] / total } as CSSProperties}
        >
          <span className="visually-hidden">
            Box {box}: {counts[box]}
          </span>
          <span className="box-progress-count" aria-hidden="true">
            {counts[box]}
          </span>
          <span className="box-progress-track" aria-hidden="true">
            <span className="box-progress-bar" />
          </span>
          <span className="box-progress-label" aria-hidden="true">
            Box {box}
          </span>
        </li>
      ))}
    </ul>
  );
}
