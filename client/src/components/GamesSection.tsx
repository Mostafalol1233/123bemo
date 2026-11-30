import { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MobileGameMenu } from "./MobileGameMenu";
import { DifficultySelector } from "./DifficultySelector";

const QuizGame = lazy(() => import("./QuizGame").then((module) => ({ default: module.QuizGame })));
const BattleGame = lazy(() => import("./BattleGame").then((module) => ({ default: module.BattleGame })));
const BmoAdventureGame = lazy(() => import("./BmoAdventureGame").then((module) => ({ default: module.BmoAdventureGame })));
const BmoRpgGame = lazy(() => import("./BmoRpgGame").then((module) => ({ default: module.BmoRpgGame })));
const BmoTicTacToeGame = lazy(() => import("./BmoTicTacToeGame").then((module) => ({ default: module.BmoTicTacToeGame })));
const BmoMazeGameNew = lazy(() => import("./BmoMazeGameNew"));
const MemoryMatchGame = lazy(() => import("./MemoryMatchGame").then((module) => ({ default: module.MemoryMatchGame })));
const ReactionRushGame = lazy(() => import("./ReactionRushGame").then((module) => ({ default: module.ReactionRushGame })));

const gameTabs = [
  { value: "quiz-game", full: "BEMORA Quiz", short: "Quiz" },
  { value: "battle-game", full: "Knowledge Battle", short: "Battle" },
  { value: "bmo-game", full: "BMO Adventure", short: "BMO" },
  { value: "rpg-game", full: "BMO RPG", short: "RPG" },
  { value: "tictactoe-game", full: "BMO X.O", short: "X.O" },
  { value: "maze-game", full: "BMO Maze", short: "Maze" },
  { value: "memory-game", full: "Memory Match", short: "Memory" },
  { value: "reaction-game", full: "Reaction Rush", short: "Reflex" },
];

function GameLoading() {
  return (
    <div className="flex min-h-48 items-center justify-center" role="status" aria-live="polite">
      <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
        Loading game…
      </span>
    </div>
  );
}

export function GamesSection() {
  const [activeTab, setActiveTab] = useState("quiz-game");

  const tabClass =
    "min-h-11 rounded-md px-2 text-xs font-bold text-muted-foreground transition-colors data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none sm:text-sm";

  return (
    <section id="games" className="relative overflow-hidden bg-muted/35 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Take a break
            </p>
            <h2 className="text-3xl font-heading sm:text-4xl">
              BMO <span className="text-primary">Arcade</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Six small games built around the BMO universe. Pick one and play.
            </p>
          </div>
          <DifficultySelector />
        </div>

        <MobileGameMenu onGameSelect={setActiveTab} activeGame={activeTab} />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="mx-auto max-w-5xl"
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="mb-6 grid h-auto w-full grid-cols-2 gap-1 rounded-xl border border-border bg-background/80 p-1.5 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8">
              {gameTabs.map((game) => (
                <TabsTrigger key={game.value} value={game.value} className={tabClass}>
                  <span className="hidden xl:inline">{game.full}</span>
                  <span className="xl:hidden">{game.short}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="quiz-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO Quiz Challenge</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Test your knowledge about BEMORA and Adventure Time. Answer correctly and show how big of a fan you are.
                </p>
                <Suspense fallback={<GameLoading />}><QuizGame /></Suspense>
              </div>
            </TabsContent>

            <TabsContent value="battle-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">Knowledge Battle</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Challenge the AI in a battle of knowledge. Answer faster and more accurately to win.
                </p>
                <Suspense fallback={<GameLoading />}><BattleGame /></Suspense>
              </div>
            </TabsContent>

            <TabsContent value="bmo-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO Adventure</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Help Fionna and Cake fight evil programs inside BMO's system.
                </p>
                <Suspense fallback={<GameLoading />}><BmoAdventureGame /></Suspense>
              </div>
            </TabsContent>

            <TabsContent value="rpg-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO RPG Adventure</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Enter BMO's memory banks, explore, battle enemies, and collect items.
                </p>
                <Suspense fallback={<GameLoading />}><BmoRpgGame /></Suspense>
              </div>
            </TabsContent>

            <TabsContent value="tictactoe-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO's X.O Game</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Play Tic-Tac-Toe on BMO's screen against a friend or BMO's AI.
                </p>
                <Suspense fallback={<GameLoading />}><BmoTicTacToeGame /></Suspense>
              </div>
            </TabsContent>

            <TabsContent value="maze-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO Maze Escape</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Escape through 10 mazes with time limits. Find the exit to earn points.
                </p>
                <Suspense fallback={<GameLoading />}><BmoMazeGameNew /></Suspense>
              </div>
            </TabsContent>

            <TabsContent value="memory-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">Memory Match</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Flip the cards, remember the symbols, and match all six pairs with as few moves as possible.
                </p>
                <Suspense fallback={<GameLoading />}><MemoryMatchGame /></Suspense>
              </div>
            </TabsContent>

            <TabsContent value="reaction-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">Reaction Rush</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Wait for the green signal, then tap as quickly as you can. Beat your personal best.
                </p>
                <Suspense fallback={<GameLoading />}><ReactionRushGame /></Suspense>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
