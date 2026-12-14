type Props = {
  front: string;
  back: string;
  /** Whether the Card has been turned over to show its Back. */
  revealed: boolean;
};

/**
 * One study Card, drawn as a card that turns over to show its Back.
 * The Back text is only rendered once revealed, so it can't be read early.
 * Give it a `key` per Card so the next Card starts face up, not mid-turn.
 */
export function Flashcard({ front, back, revealed }: Props) {
  return (
    <div className="flashcard-scene">
      <div className={revealed ? "flashcard is-flipped" : "flashcard"}>
        <div className="flashcard-face flashcard-front">
          <span className="flashcard-side">Question</span>
          <p className="flashcard-text">{front}</p>
        </div>
        <div className="flashcard-face flashcard-back" aria-hidden={revealed ? undefined : true}>
          {revealed && (
            <>
              <span className="flashcard-side">Answer</span>
              <p className="flashcard-text">{back}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
