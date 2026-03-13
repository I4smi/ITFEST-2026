import { motion } from "framer-motion";

export type ProgrammingLanguage = "python" | "cpp" | "java" | "javascript";

interface LanguageSelectorProps {
  selected: ProgrammingLanguage;
  onChange: (lang: ProgrammingLanguage) => void;
}

const languages: { id: ProgrammingLanguage; label: string; icon: string }[] = [
  { id: "python", label: "Python", icon: "🐍" },
  { id: "cpp", label: "C++", icon: "⚡" },
  { id: "java", label: "Java", icon: "☕" },
  { id: "javascript", label: "JavaScript", icon: "🟨" },
];

export default function LanguageSelector({ selected, onChange }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-secondary/50 p-1 border border-border">
      {languages.map((lang) => (
        <button
          key={lang.id}
          onClick={() => onChange(lang.id)}
          className={`relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            selected === lang.id
              ? "text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {selected === lang.id && (
            <motion.div
              layoutId="lang-pill"
              className="absolute inset-0 rounded-md bg-primary"
              transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
            />
          )}
          <span className="relative z-10">{lang.icon}</span>
          <span className="relative z-10 hidden sm:inline">{lang.label}</span>
        </button>
      ))}
    </div>
  );
}
