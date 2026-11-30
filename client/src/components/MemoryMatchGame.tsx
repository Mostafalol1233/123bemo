import { useEffect, useMemo, useState } from "react";

const symbols = ["🎮", "🪩", "👾", "🚀", "🍓", "⭐"];

function makeDeck() {
  return [...symbols, ...symbols]
    .map((symbol, index) => ({ id: index, symbol }))
    .sort(() => Math.random() - 0.5);
}

export function MemoryMatchGame() {
  const [deck, setDeck] = useState(makeDeck);
  const [opened, setOpened] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const complete = matched.length === deck.length;

  useEffect(() => {
    if (opened.length !== 2) return;
    setLocked(true);
    const [first, second] = opened;
    const isMatch = deck[first].symbol === deck[second].symbol;
    const timer = window.setTimeout(() => {
      if (isMatch) setMatched((current) => [...current, first, second]);
      setOpened([]);
      setLocked(false);
    }, isMatch ? 420 : 850);
    return () => window.clearTimeout(timer);
  }, [opened, deck]);

  const restart = () => {
    setDeck(makeDeck());
    setOpened([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  };

  const flip = (index: number) => {
    if (locked || opened.includes(index) || matched.includes(index) || complete) return;
    setMoves((count) => count + (opened.length === 1 ? 1 : 0));
    setOpened((current) => [...current, index]);
  };

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-border bg-background/70 px-4 py-3">
        <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Moves</p><p className="text-2xl font-black text-primary tabular-nums">{moves}</p></div>
        <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Pairs</p><p className="text-2xl font-black text-primary tabular-nums">{matched.length / 2}/6</p></div>
        <button type="button" onClick={restart} className="rounded-md border border-border px-4 py-2 text-sm font-bold hover:border-primary hover:text-primary">Restart</button>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Memory matching cards">
        {deck.map((card, index) => {
          const visible = opened.includes(index) || matched.includes(index);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => flip(index)}
              aria-label={visible ? `Card ${index + 1}: ${card.symbol}` : `Reveal card ${index + 1}`}
              aria-pressed={visible}
              className={`aspect-square rounded-xl border text-3xl transition-all duration-200 sm:text-4xl ${visible ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/70 hover:bg-muted"} ${matched.includes(index) ? "opacity-50" : ""}`}
            >
              {visible ? card.symbol : <span className="font-heading text-xl text-muted-foreground">?</span>}
            </button>
          );
        })}
      </div>
      {complete && <div className="mt-5 rounded-lg border border-primary/40 bg-primary/10 p-4 text-center"><p className="font-heading text-lg text-primary">Perfect match!</p><p className="mt-1 text-sm text-muted-foreground">You cleared the board in {moves} moves.</p><button type="button" onClick={restart} className="mt-3 text-sm font-bold underline underline-offset-4">Play again</button></div>}
    </div>
  );
}
