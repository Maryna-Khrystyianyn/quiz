import { Question } from "@/app/assets/type";
import { useQuizContext } from "@/app/context/Conetxt";

type QestionItemProps = {
  question: Question;
};

const QuestionItem = ({ question }: QestionItemProps) => {
  const { answers } = useQuizContext();
  const currentAnswer = answers.find((item) => item.questionId === question.id);

  return (
    <div className="max-w-[500px]">
      <h2 className="text-center text-xl text-violet-900">
        Question {question.id}
      </h2>

      <p>{question.question}</p>

      {question.options.map((option: string) => (
        <div key={option} className="flex items-center">
          <div
            className={`${
              currentAnswer?.answer === option ? "bg-violet-900" : ""
            } w-4 h-4 rounded-full border border-violet-900`}
          ></div>
          <span
            className={`${
              option === question.answer ? "text-xl text-green-700" : ""
            }`}
          >
            {option}
          </span>
        </div>
      ))}
    </div>
  );
};

export default QuestionItem;
