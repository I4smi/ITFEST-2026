import { motion } from "framer-motion";
import { Lock, BookOpen, Brain } from "lucide-react";

interface TopicCardProps {
  name: string;
  icon: string;
  description: string;
  progress: number;
  total: number;
  unlocked: boolean;
  onLearn: () => void;
  onPractice: () => void;
  index: number;
}

export default function TopicCard({ name, icon, description, progress, total, unlocked, onLearn, onPractice, index }: TopicCardProps) {
  const pct = total > 0 ? (progress / total) * 100 : 0;
  const completed = pct >= 100;

  return (
    <motion.div
      className={`relative w-full text-left rounded-xl border p-5 transition-all ${
        unlocked
          ? "border-border bg-card"
          : "border-border/50 bg-card/50 opacity-60"
      } ${completed ? "border-primary/30 glow-primary" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
    >
      <div className="flex items-start gap-4">
        <span className="text-3xl">{icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{name}</h3>
            {!unlocked && <Lock className="h-4 w-4 text-muted-foreground" />}
            {completed && (
              <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-mono text-primary">
                ✓ Complete
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          {unlocked && (
            <>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>{progress}/{total} questions</span>
                  <span>{Math.round(pct)}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, delay: index * 0.08 + 0.3 }}
                  />
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={onLearn}
                  className="flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent hover:bg-accent/20 transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Learn
                </button>
                <button
                  onClick={onPractice}
                  className="flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                >
                  <Brain className="h-3.5 w-3.5" />
                  Practice
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
