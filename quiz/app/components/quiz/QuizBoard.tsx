"use client";
import { useQuizContext } from "@/app/context/Conetxt";
import QuestionList from "./questionList/QuestionList";
import QuestionView from "./questionView/QuestionView";
import Result from "./result/Result";

const QuizBoard = () => {
  const { review } = useQuizContext();
  return (
    <div className="grid grid-cols-[300px_auto] mt-5 mx-7">
      <div className="h-[calc(100vh-150px)] overflow-auto flex flex-col gap-2  bg-white  p-2">
        <h2 className="text-center text-xl text-violet-900"> Question List</h2>
        <QuestionList />
      </div>
      {/* show questions */}
      {!review && (
        <div>
          <QuestionView />
        </div>
      )}
      {/* show result */}

      {review && (
        <div>
          <Result />
        </div>
      )}


    </div>
  );
};

export default QuizBoard;
