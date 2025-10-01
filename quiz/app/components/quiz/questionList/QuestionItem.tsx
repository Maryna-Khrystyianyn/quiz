"use client";
import { Question } from "@/app/assets/type";
import { useQuizContext } from "@/app/context/Conetxt";

type questionItemProps = {
  question: Question;
  isInAnswer: boolean;
};

const QuestionItem = ({ question, isInAnswer }: questionItemProps) => {
  const { chooseQuestion } = useQuizContext();

  return (
    <button
      className={`${
        isInAnswer ? "bg-violet-900 text-gray-400" : "text-violet-900"
      } border border-violet-900 py-3 w-full`}
      onClick={() => {
        chooseQuestion(question.id);
      }}
    >
      {" "}
      Question {question.id}
    </button>
  );
};

export default QuestionItem;
