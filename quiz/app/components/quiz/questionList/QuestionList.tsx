import { useQuizContext } from "@/app/context/Conetxt";
import data from "../../../data.json";
import QuestionItem from "./QuestionItem";

const QuestionList = () => {
  const { answers} = useQuizContext();
  return (
    <div className=" flex flex-col gap-2 px-3">
      {data.quiz.map((question) => {
        const isInAnswer = answers.some(
          (item) => item.questionId === question.id
        ); 
        return <QuestionItem key={question.id} isInAnswer={isInAnswer} question={question} />;
      })}
    </div>
  );
};

export default QuestionList;
