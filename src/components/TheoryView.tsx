import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSelector, { type ProgrammingLanguage } from "@/components/LanguageSelector";
import type { TopicTheory } from "@/data/theory";

interface TheoryViewProps {
  topicName: string;
  topicIcon: string;
  theory: TopicTheory;
  language: ProgrammingLanguage;
  onLanguageChange: (lang: ProgrammingLanguage) => void;
  onBack: () => void;
  onStartQuiz: () => void;
}

export default function TheoryView({
  topicName,
  topicIcon,
  theory,
  language,
  onLanguageChange,
  onBack,
  onStartQuiz,
}: TheoryViewProps) {
  const [currentSection, setCurrentSection] = useState(0);
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0]));

  const section = theory.sections[currentSection];

  const toggleSection = (idx: number) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Back</span>
        </button>
        <div className="flex items-center gap-2">
          <span>{topicIcon}</span>
          <span className="font-semibold text-foreground">{topicName}</span>
          <BookOpen className="h-4 w-4 text-accent" />
        </div>
        <span className="font-mono text-sm text-muted-foreground">
          {currentSection + 1}/{theory.sections.length}
        </span>
      </div>

      {/* Language Selector */}
      <div className="mb-6 flex justify-center">
        <LanguageSelector selected={language} onChange={onLanguageChange} />
      </div>

      {/* Progress bar */}
      <div className="h-2 rounded-full bg-secondary overflow-hidden mb-6">
        <motion.div
          className="h-full rounded-full bg-accent"
          animate={{
            width: `${((currentSection + 1) / theory.sections.length) * 100}%`,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content — scrollable sections */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSection}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">{section.title}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {section.content}
            </p>

            {section.code && section.code[language] && (
              <div className="mt-5 rounded-lg bg-secondary/50 border border-border overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-secondary/30">
                  <span className="text-xs font-mono text-muted-foreground">
                    {language === "cpp" ? "C++" : language.charAt(0).toUpperCase() + language.slice(1)}
                  </span>
                  <button
                    onClick={() => navigator.clipboard.writeText(section.code![language])}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Copy
                  </button>
                </div>
                <pre className="p-4 text-sm font-mono text-foreground overflow-x-auto whitespace-pre">
                  {section.code[language]}
                </pre>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Section outline (accordion) */}
      <div className="mt-6 rounded-xl border border-border bg-card/50 overflow-hidden">
        <p className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-border">
          Sections
        </p>
        {theory.sections.map((s, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentSection(idx);
            }}
            className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors border-b border-border last:border-0 ${
              idx === currentSection
                ? "bg-accent/10 text-accent"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/30"
            }`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border font-mono text-xs">
              {idx + 1}
            </span>
            <span className="truncate">{s.title}</span>
            {idx === currentSection && (
              <ArrowRight className="ml-auto h-3 w-3 shrink-0" />
            )}
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentSection((i) => Math.max(0, i - 1))}
          disabled={currentSection === 0}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </Button>

        {currentSection + 1 >= theory.sections.length ? (
          <Button onClick={onStartQuiz} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
            Start Quiz
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentSection((i) => i + 1)}
            className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
