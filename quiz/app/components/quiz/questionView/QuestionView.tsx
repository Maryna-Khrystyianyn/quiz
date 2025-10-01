import { useQuizContext } from "@/app/context/Conetxt";
import StartNewQuiz from "../../startNewQuiz/StartNewQuiz";
import ShowQuestion from "./ShowQuestion";

const QuestionView = () => {
  const { currentQuestionId, chooseQuestion, pickAnswer, clickReview } =
    useQuizContext();
  if (currentQuestionId == -1)
    return (
      <div className="w-ful h-100 flex justify-center items-center">
        <p className="text-2xl font-bold text-gray-700"> Select a question to start the quiz</p>
      </div>
    );

  return <div> <ShowQuestion/> </div>;
};

export default QuestionView;
