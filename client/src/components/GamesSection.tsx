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
import { Brain, Swords, MonitorPlay, Joystick, Grid3X3, Map } from "lucide-react";

const games = [
  { value: "quiz-game", label: "BEMORA Quiz", short: "Quiz", icon: Brain },
  { value: "battle-game", label: "Knowledge Battle", short: "Battle", icon: Swords },
  { value: "bmo-game", label: "BMO Adventure", short: "BMO", icon: MonitorPlay },
  { value: "rpg-game", label: "BMO RPG", short: "RPG", icon: Joystick },
  { value: "tictactoe-game", label: "BMO X.O", short: "X.O", icon: Grid3X3 },
  { value: "maze-game", label: "BMO Maze", short: "Maze", icon: Map },
];

export function GamesSection() {
  const [activeTab, setActiveTab] = useState("quiz-game");

  return (
    <section id="games" className="relative overflow-hidden py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/[0.07] blur-[110px]" />
      <div className="container relative mx-auto px-5 lg:px-8">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-primary">Play something</p>
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">The <span className="gradient-text">BMO arcade</span></h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">A small collection of games, challenges and adventures. Pick one and jump in.</p>
          </div>
          <div className="flex items-center gap-3">
            <DifficultySelector />
          </div>
        </div>

        <MobileGameMenu onGameSelect={setActiveTab} activeGame={activeTab} />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .5 }}
          viewport={{ once: true }}
          className="mx-auto max-w-5xl"
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="mb-7 grid h-auto w-full grid-cols-3 gap-1 rounded-2xl border border-white/[0.07] bg-[#0a2026] p-1.5 md:grid-cols-6">
              {games.map(({ value, label, short, icon: Icon }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="min-h-[58px] flex-col gap-1.5 rounded-xl px-2 py-2 text-xs text-muted-foreground transition-all data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-[0_5px_18px_rgba(69,211,190,.16)] sm:flex-row sm:text-sm"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{short}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="quiz-game" className="mt-0">
              <div className="rounded-3xl border border-white/[0.07] bg-[#0b2026]/80 p-5 text-center shadow-2xl backdrop-blur sm:p-8">
                <h3 className="mb-3 text-2xl font-semibold">BEMORA Quiz Challenge</h3>
                <p className="mx-auto mb-7 max-w-2xl text-sm leading-7 text-muted-foreground">Test your knowledge about BEMORA and Adventure Time. Answer correctly and prove how well you know the universe.</p>
                <QuizGame />
              </div>
            </TabsContent>
            <TabsContent value="battle-game" className="mt-0">
              <div className="rounded-3xl border border-white/[0.07] bg-[#0b2026]/80 p-5 text-center shadow-2xl backdrop-blur sm:p-8">
                <h3 className="mb-3 text-2xl font-semibold">Knowledge Battle</h3>
                <p className="mx-auto mb-7 max-w-2xl text-sm leading-7 text-muted-foreground">Challenge the AI in a battle of knowledge. Be faster and more accurate to win.</p>
                <BattleGame />
              </div>
            </TabsContent>
            <TabsContent value="bmo-game" className="mt-0">
              <div className="rounded-3xl border border-white/[0.07] bg-[#0b2026]/80 p-5 text-center shadow-2xl backdrop-blur sm:p-8">
                <h3 className="mb-3 text-2xl font-semibold">BMO Adventure</h3>
                <p className="mx-auto mb-7 max-w-2xl text-sm leading-7 text-muted-foreground">Explore an adventure inside BMO's system and take on the challenges waiting there.</p>
                <BmoAdventureGame />
              </div>
            </TabsContent>
            <TabsContent value="rpg-game" className="mt-0">
              <div className="rounded-3xl border border-white/[0.07] bg-[#0b2026]/80 p-5 text-center shadow-2xl backdrop-blur sm:p-8">
                <h3 className="mb-3 text-2xl font-semibold">BMO RPG Adventure</h3>
                <p className="mx-auto mb-7 max-w-2xl text-sm leading-7 text-muted-foreground">Enter BMO's memory banks, explore, battle enemies and collect items.</p>
                <BmoRpgGame />
              </div>
            </TabsContent>
            <TabsContent value="tictactoe-game" className="mt-0">
              <div className="rounded-3xl border border-white/[0.07] bg-[#0b2026]/80 p-5 text-center shadow-2xl backdrop-blur sm:p-8">
                <h3 className="mb-3 text-2xl font-semibold">BMO's X.O Game</h3>
                <p className="mx-auto mb-7 max-w-2xl text-sm leading-7 text-muted-foreground">Play classic Tic-Tac-Toe on BMO's screen. Challenge a friend or BMO's AI.</p>
                <BmoTicTacToeGame />
              </div>
            </TabsContent>
            <TabsContent value="maze-game" className="mt-0">
              <div className="rounded-3xl border border-white/[0.07] bg-[#0b2026]/80 p-5 text-center shadow-2xl backdrop-blur sm:p-8">
                <h3 className="mb-3 text-2xl font-semibold">BMO Maze Escape</h3>
                <p className="mx-auto mb-7 max-w-2xl text-sm leading-7 text-muted-foreground">Escape through ten mazes, manage the timer and find the exit.</p>
                <BmoMazeGameNew />
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
