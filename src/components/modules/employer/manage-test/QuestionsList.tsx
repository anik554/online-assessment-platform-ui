import { motion } from "framer-motion";
import { QuestionCard } from "./QuestionCard";

interface Question {
  _id: string;
  title: string;
  type: string;
  options?: { text: string; isCorrect: boolean }[];
}

interface QuestionsListProps {
  questions: Question[];
}

export function QuestionsList({ questions }: QuestionsListProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 },
    },
  };

  const mapType = (type: string) => {
    switch (type) {
      case "RADIO":
        return "MCQ";
      case "CHECKBOX":
        return "Checkbox";
      case "TEXT":
        return "Text";
      default:
        return type;
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full"
    >
      {questions.map((q, idx) => (
        <motion.div key={q._id} variants={item}>
          <QuestionCard
            number={idx + 1}
            type={mapType(q.type)}
            points={1}
            question={q.title}
            options={q.options?.map((opt, optIdx) => ({
              id: String(optIdx),
              text: opt.text,
              isCorrect: opt.isCorrect,
            }))}
            textAnswer={q.type === "TEXT" ? q.options?.[0]?.text : undefined}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
