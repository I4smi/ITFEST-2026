import { Flame, Zap, Trophy } from "lucide-react";
import { motion } from "framer-motion";

interface StatsBarProps {
  xp: number;
  streak: number;
  level: number;
  dailyQuestsDone: number;
}

const DAILY_GOAL = 5;

export default function StatsBar({ xp, streak, level, dailyQuestsDone }: StatsBarProps) {
  const xpInLevel = xp % 100;
  const dailyProgress = Math.min(dailyQuestsDone / DAILY_GOAL, 1);

  return (
    <div className="flex items-center gap-6 rounded-lg bg-card px-6 py-4 border border-border">
      {/* Level */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0 }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 font-mono text-sm font-bold text-primary">
          {level}
        </div>
        <div className="hidden sm:block">
          <p className="text-xs text-muted-foreground">Level</p>
          <div className="h-1.5 w-20 rounded-full bg-secondary overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${xpInLevel}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>

      {/* XP */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Zap className="h-5 w-5 text-xp" />
        <div>
          <p className="font-mono text-sm font-bold text-xp">{xp}</p>
          <p className="text-xs text-muted-foreground">XP</p>
        </div>
      </motion.div>

      {/* Streak */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Flame className="h-5 w-5 text-streak" />
        <div>
          <p className="font-mono text-sm font-bold text-streak">{streak}</p>
          <p className="text-xs text-muted-foreground">Streak</p>
        </div>
      </motion.div>

      {/* Daily Goal */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Trophy className="h-5 w-5 text-primary" />
        <div>
          <p className="font-mono text-sm font-bold text-foreground">
            {dailyQuestsDone}/{DAILY_GOAL}
          </p>
          <p className="text-xs text-muted-foreground">Daily</p>
          <div className="h-1.5 w-16 rounded-full bg-secondary overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${dailyProgress * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
