// Faint, static background poem.
// Wide screens: starts exactly where the carousel ends and runs down the
//   left side, start to finish, as one column.
// Phones / narrow screens: the whole poem sits between the carousel
//   section and the letter.
// ✏️ Edit the lines here. An empty "" adds a small pause between verses.

const LEFT = [
  "sometimes i look at people in love",
  "and wonder what it feels like",
  "to be someone's certainty.",
  "",
  "to be chosen",
  "not because you asked them to stay,",
  "but because they simply wanted to.",
];

const RIGHT = [
  "i've always known how to love people deeply,",
  "how to give more than i should,",
  "how to stay even when it hurts.",
  "",
  "but somehow,",
  "i've never known what it feels like",
  "to be loved with the same depth.",
  "",
  "maybe that's why",
  "seeing someone choose each other",
  "still makes a quiet part of me wonder —",
  "will i ever be someone's first choice too?",
];

function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) =>
        line === "" ? (
          <span key={i} className="poemGap" />
        ) : (
          <span key={i} className="poemLine">
            {line}
          </span>
        )
      )}
    </>
  );
}

// Change to "right" to put the whole poem on the right side instead.
const SIDE: "left" | "right" = "left";

// Place inside a `position: relative` wrapper around the carousel:
// the column starts at the wrapper's bottom edge.
export function PoemSides() {
  return (
    <div
      className={`poemSide ${SIDE === "left" ? "poemLeft" : "poemRight"}`}
      aria-hidden="true"
    >
      <Lines lines={[...LEFT, "", ...RIGHT]} />
    </div>
  );
}

export function PoemBelow() {
  return (
    <div className="poemBelow">
      <Lines lines={[...LEFT, "", ...RIGHT]} />
    </div>
  );
}
