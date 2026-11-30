import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MobileGameMenu } from "./MobileGameMenu";
import { DifficultySelector } from "./DifficultySelector";
import { QuizGame } from "./QuizGame";
import { BattleGame } from "./BattleGame";
import { BmoAdventureGame } from "./BmoAdventureGame";
import { BmoRpgGame } from "./BmoRpgGame";
import { BmoTicTacToeGame } from "./BmoTicTacToeGame";
import BmoMazeGameNew from "./BmoMazeGameNew";

const gameTabs = [
  { value: "quiz-game", full: "BEMORA Quiz", short: "Quiz" },
  { value: "battle-game", full: "Knowledge Battle", short: "Battle" },
  { value: "bmo-game", full: "BMO Adventure", short: "BMO" },
  { value: "rpg-game", full: "BMO RPG", short: "RPG" },
  { value: "tictactoe-game", full: "BMO X.O", short: "X.O" },
  { value: "maze-game", full: "BMO Maze", short: "Maze" },
];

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
            <TabsList className="mb-6 grid h-auto w-full grid-cols-2 gap-1 rounded-xl border border-border bg-background/80 p-1.5 sm:grid-cols-3 lg:grid-cols-6">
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
                <QuizGame />
              </div>
            </TabsContent>

            <TabsContent value="battle-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">Knowledge Battle</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Challenge the AI in a battle of knowledge. Answer faster and more accurately to win.
                </p>
                <BattleGame />
              </div>
            </TabsContent>

            <TabsContent value="bmo-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO Adventure</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Help Fionna and Cake fight evil programs inside BMO's system.
                </p>
                <BmoAdventureGame />
              </div>
            </TabsContent>

            <TabsContent value="rpg-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO RPG Adventure</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Enter BMO's memory banks, explore, battle enemies, and collect items.
                </p>
                <BmoRpgGame />
              </div>
            </TabsContent>

            <TabsContent value="tictactoe-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO's X.O Game</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Play Tic-Tac-Toe on BMO's screen against a friend or BMO's AI.
                </p>
                <BmoTicTacToeGame />
              </div>
            </TabsContent>

            <TabsContent value="maze-game" className="mt-0">
              <div className="bmo-game-panel text-center">
                <h3 className="mb-3 text-xl font-heading">BMO Maze Escape</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  Escape through 10 mazes with time limits. Find the exit to earn points.
                </p>
                <BmoMazeGameNew />
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
