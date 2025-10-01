import { useQuizContext } from "@/app/context/Conetxt";
import { useMemo, useState } from "react";
import data from "../../../data.json";
import QuestionItem from "./QuestionItem";

const Result = () => {
  const { answers } = useQuizContext();
  const reightAnswers = useMemo(() => {
    let result: number;
    result = 0;
    answers.forEach((item) => {
      if (item.status) result++;
    });
    return result;
  }, [answers]);

  const [showAnswers, setShowAnswers] = useState<boolean>(false);

  return (
    <div className="ml-5 bg-white p-3 flex flex-col gap-3 py-10 h-[calc(100vh-150px)] overflow-auto">
      <h2 className="text-center text-2xl text-violet-900 font-bold">Quiz finished!</h2>
      {/* show result */}
      {!showAnswers && (
        <div className="flex flex-col items-center gap-3">
          <p className="text-xl text-green-700 ">Corect answers {reightAnswers}</p>
          <p className="text-xl text-red-700 ">Incorect answers {60 - reightAnswers}</p>
          <button onClick={() => setShowAnswers(true)} className="border border-violet-900 py-1 px-5 rounded-3xl hover:bg-violet-900 hover:text-white transition-all duration-500">
            {" "}
            Show correct answers{" "}
          </button>
        </div>
      )}
      {/* show corect answers */}
      {showAnswers && (
        <div>
          {data.quiz.map((question) => {
            return <QuestionItem key={question.id} question={question} />;
          })}
        </div>
      )}
    </div>
  );
};

export default Result;
