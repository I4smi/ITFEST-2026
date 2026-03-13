import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import StatsBar from "@/components/StatsBar";
import TopicCard from "@/components/TopicCard";
import QuizView from "@/components/QuizView";
import TheoryView from "@/components/TheoryView";
import LanguageSelector from "@/components/LanguageSelector";
import { topics } from "@/data/questions";
import { theoryContent } from "@/data/theory";
import { useGameState } from "@/hooks/useGameState";

type ViewMode = "home" | "theory" | "quiz";

const Index = () => {
  const { state, completeQuestion, setLanguage } = useGameState();
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("home");

  const activeTopicData = topics.find((t) => t.id === activeTopic);
  const activeTheory = theoryContent.find((t) => t.topicId === activeTopic);

  const handleBack = () => {
    setActiveTopic(null);
    setViewMode("home");
  };

  if (activeTopicData && viewMode === "quiz") {
    return (
      <div className="min-h-screen bg-background px-4 py-6 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <StatsBar
            xp={state.xp}
            streak={state.streak}
            level={state.level}
            dailyQuestsDone={state.dailyQuestsDone}
          />
          <div className="mt-8">
            <QuizView
              topicName={activeTopicData.name}
              topicIcon={activeTopicData.icon}
              questions={activeTopicData.questions}
              completedQuestions={state.completedQuestions}
              onComplete={(qId, correct) => completeQuestion(qId, activeTopicData.id, correct)}
              onBack={handleBack}
            />
          </div>
        </div>
      </div>
    );
  }

  if (activeTopicData && activeTheory && viewMode === "theory") {
    return (
      <div className="min-h-screen bg-background px-4 py-6 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <StatsBar
            xp={state.xp}
            streak={state.streak}
            level={state.level}
            dailyQuestsDone={state.dailyQuestsDone}
          />
          <div className="mt-8">
            <TheoryView
              topicName={activeTopicData.name}
              topicIcon={activeTopicData.icon}
              theory={activeTheory}
              language={state.language}
              onLanguageChange={setLanguage}
              onBack={handleBack}
              onStartQuiz={() => setViewMode("quiz")}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <motion.div
          className="mb-6 flex items-center justify-between"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
              <Terminal className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Code<span className="text-primary">Quest</span>
              </h1>
              <p className="text-xs text-muted-foreground">Master algorithms, one question at a time</p>
            </div>
          </div>
          <LanguageSelector selected={state.language} onChange={setLanguage} />
        </motion.div>

        {/* Stats */}
        <StatsBar
          xp={state.xp}
          streak={state.streak}
          level={state.level}
          dailyQuestsDone={state.dailyQuestsDone}
        />

        {/* Topics */}
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Learning Path</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {topics.map((topic, i) => {
              const unlocked = topic.unlocked || (state.topicProgress[topics[Math.max(0, i - 1)]?.id] || 0) >= 3;
              return (
                <TopicCard
                  key={topic.id}
                  name={topic.name}
                  icon={topic.icon}
                  description={topic.description}
                  progress={state.topicProgress[topic.id] || 0}
                  total={topic.questions.length}
                  unlocked={unlocked}
                  onLearn={() => {
                    if (!unlocked) return;
                    setActiveTopic(topic.id);
                    setViewMode("theory");
                  }}
                  onPractice={() => {
                    if (!unlocked) return;
                    setActiveTopic(topic.id);
                    setViewMode("quiz");
                  }}
                  index={i}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
