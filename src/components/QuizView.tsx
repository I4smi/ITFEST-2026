import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Question } from "@/data/questions";

interface QuizViewProps {
  topicName: string;
  topicIcon: string;
  questions: Question[];
  onComplete: (questionId: string, correct: boolean) => void;
  onBack: () => void;
  completedQuestions: string[];
}

export default function QuizView({ topicName, topicIcon, questions, onComplete, onBack, completedQuestions }: QuizViewProps) {
  const unanswered = questions.filter((q) => !completedQuestions.includes(q.id));
  const startQuestions = unanswered.length > 0 ? unanswered : questions;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = startQuestions[currentIndex];

  if (!question) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16">
        <span className="text-4xl">{topicIcon}</span>
        <p className="text-muted-foreground">No questions available.</p>
        <Button onClick={onBack} className="bg-primary text-primary-foreground hover:bg-primary/90">
          Back to Topics
        </Button>
      </div>
    );
  }

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);
    const correct = index === question.correctIndex;
    if (correct) setSessionCorrect((c) => c + 1);
    setSessionTotal((t) => t + 1);
    onComplete(question.id, correct);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= startQuestions.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setShowResult(false);
    }
  };

  if (finished) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center gap-6 py-16"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <span className="text-6xl">{topicIcon}</span>
        <h2 className="text-2xl font-bold text-foreground">Session Complete!</h2>
        <div className="flex gap-8">
          <div className="text-center">
            <p className="font-mono text-3xl font-bold text-primary">{sessionCorrect}</p>
            <p className="text-sm text-muted-foreground">Correct</p>
          </div>
          <div className="text-center">
            <p className="font-mono text-3xl font-bold text-foreground">{sessionTotal}</p>
            <p className="text-sm text-muted-foreground">Total</p>
          </div>
          <div className="text-center">
            <p className="font-mono text-3xl font-bold text-xp">+{sessionCorrect * 20 + (sessionTotal - sessionCorrect) * 5}</p>
            <p className="text-sm text-muted-foreground">XP Earned</p>
          </div>
        </div>
        <Button onClick={onBack} className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
          Back to Topics
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Back</span>
        </button>
        <div className="flex items-center gap-2">
          <span>{topicIcon}</span>
          <span className="font-semibold text-foreground">{topicName}</span>
        </div>
        <span className="font-mono text-sm text-muted-foreground">
          {currentIndex + 1}/{startQuestions.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2 rounded-full bg-secondary overflow-hidden mb-8">
        <motion.div
          className="h-full rounded-full bg-primary"
          animate={{ width: `${((currentIndex + (showResult ? 1 : 0)) / startQuestions.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          {/* Question */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className={`rounded-full px-2 py-0.5 text-xs font-mono ${
                question.difficulty === "easy" ? "bg-primary/20 text-primary" :
                question.difficulty === "medium" ? "bg-xp/20 text-xp" :
                "bg-destructive/20 text-destructive"
              }`}>
                {question.difficulty}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-foreground leading-relaxed">
              {question.question}
            </h2>
            {question.code && (
              <div className="mt-3 rounded-lg bg-secondary/50 border border-border p-4 font-mono text-sm text-foreground overflow-x-auto">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Code2 className="h-4 w-4" />
                  <span className="text-xs">Code</span>
                </div>
                <pre className="whitespace-pre-wrap">{question.code}</pre>
              </div>
            )}
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {question.options.map((option, idx) => {
              let optionStyle = "border-border bg-card hover:border-primary/40";
              if (showResult) {
                if (idx === question.correctIndex) {
                  optionStyle = "border-correct bg-correct/10";
                } else if (idx === selectedOption && idx !== question.correctIndex) {
                  optionStyle = "border-wrong bg-wrong/10";
                } else {
                  optionStyle = "border-border/50 bg-card/50 opacity-50";
                }
              }

              return (
                <motion.button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${optionStyle}`}
                  whileHover={!showResult ? { scale: 1.01 } : {}}
                  whileTap={!showResult ? { scale: 0.99 } : {}}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-sm text-muted-foreground">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm text-foreground">{option}</span>
                  {showResult && idx === question.correctIndex && (
                    <CheckCircle2 className="ml-auto h-5 w-5 text-correct shrink-0" />
                  )}
                  {showResult && idx === selectedOption && idx !== question.correctIndex && (
                    <XCircle className="ml-auto h-5 w-5 text-wrong shrink-0" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 rounded-lg border border-border bg-secondary/30 p-4"
              >
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Explanation: </span>
                  {question.explanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Next button */}
          {showResult && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 flex justify-end"
            >
              <Button onClick={handleNext} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                {currentIndex + 1 >= startQuestions.length ? "Finish" : "Next"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
