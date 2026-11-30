import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "waiting" | "go" | "result" | "early";

export function ReactionRushGame() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [reaction, setReaction] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(() => {
    try {
      const value = Number(window.localStorage.getItem("bemora-reaction-best"));
      return Number.isFinite(value) && value > 0 ? value : null;
    } catch { return null; }
  });
  const startedAt = useRef(0);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const start = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    setReaction(null);
    setPhase("waiting");
    timer.current = window.setTimeout(() => {
      startedAt.current = performance.now();
      setPhase("go");
    }, 1400 + Math.random() * 2600);
  };

  const tap = () => {
    if (phase === "waiting") {
      if (timer.current !== null) window.clearTimeout(timer.current);
      setPhase("early");
      return;
    }
    if (phase === "go") {
      const elapsed = Math.round(performance.now() - startedAt.current);
      setReaction(elapsed);
      setPhase("result");
      if (best === null || elapsed < best) {
        setBest(elapsed);
        try { window.localStorage.setItem("bemora-reaction-best", String(elapsed)); } catch { /* storage is optional */ }
      }
    }
  };

  const label = phase === "waiting" ? "Wait for it…" : phase === "go" ? "TAP NOW!" : phase === "early" ? "Too early!" : phase === "result" ? `${reaction} ms` : "Ready?";
  const panelClass = phase === "go" ? "border-emerald-300 bg-emerald-500 text-slate-950" : phase === "early" ? "border-rose-400 bg-rose-500/15 text-rose-300" : "border-border bg-background text-foreground";

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="mb-5 flex items-center justify-between rounded-lg border border-border bg-background/70 px-4 py-3">
        <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Personal best</p><p className="text-2xl font-black tabular-nums text-primary">{best ? `${best} ms` : "—"}</p></div>
        <p className="max-w-[180px] text-right text-xs leading-relaxed text-muted-foreground">Tap the panel as soon as it turns green. Don't jump the signal.</p>
      </div>
      <button
        type="button"
        onClick={phase === "idle" || phase === "result" || phase === "early" ? start : tap}
        className={`flex min-h-[260px] w-full flex-col items-center justify-center rounded-2xl border-2 px-4 text-center transition-colors sm:min-h-[320px] ${panelClass}`}
      >
        <span className="font-heading text-3xl sm:text-5xl">{label}</span>
        <span className="mt-4 text-sm opacity-75">{phase === "idle" ? "Press to begin" : phase === "waiting" ? "Keep your finger ready" : phase === "go" ? "NOW! NOW! NOW!" : phase === "early" ? "You tapped before the green signal. Try again." : "Press to run it back"}</span>
      </button>
      {phase === "result" && reaction !== null && <p className="mt-4 text-center text-sm text-muted-foreground">{reaction < 220 ? "Lightning fast. Nice reflexes!" : reaction < 320 ? "Solid reaction time." : "Warm up and give it another go."}</p>}
    </div>
  );
}
