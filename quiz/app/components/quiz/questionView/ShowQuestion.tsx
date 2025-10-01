"use client";
import { Question } from "@/app/assets/type";
import data from "../../../data.json";
import { useQuizContext } from "@/app/context/Conetxt";
import { useEffect, useState } from "react";

const ShowQuestion = () => {
  const { answers, pickAnswer, currentQuestionId,chooseQuestion, clickReview } = useQuizContext();
  const [selected, setSelected] = useState<string>("");

  const question: Question | undefined = data.quiz.find(
    (item) => item.id === currentQuestionId
  );
  if (question) {
    const handleChange = (value: string) => {
      setSelected(value);
      pickAnswer(value);
    };

    const currentAnswer = answers.find(
      (item) => item.questionId === currentQuestionId
    );
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setSelected(currentAnswer?.answer ?? "");
    }, [currentAnswer]);

    return (
      <div className="ml-5 bg-white p-3 flex flex-col gap-3">
        <h2 className="text-center text-xl text-violet-900"> Question {currentQuestionId}</h2>
        <p>{question.question}</p>

        {/* show optionen */}
        <div className="flex flex-col">
          {question.options.map((item) => (
            <label key={item}>
              <input
                type="radio"
                name="answer"
                value={item}
                checked={selected === item}
                onChange={() => handleChange(item)}
                className="accent-violet-900"
              />
              {item}
            </label>
          ))}
        </div>
{/* buttons previous next */}
<div className="flex gap-5 justify-end">

    <button onClick={()=>chooseQuestion(currentQuestionId-1)} className={`${currentQuestionId===1?"hidden":""} bg-violet-900 text-white p-1 w-25`}> {"\u2190"}Previous</button>
    <button onClick={()=>chooseQuestion(currentQuestionId+1)} className={`${currentQuestionId===60?"hidden":""} bg-violet-900 text-white p-1 w-25`}> Next {"\u2192"} </button>

</div>
{/* button finish */}
<div className="flex justify-center">

 <button onClick={()=>clickReview()} className="mt-5 bg-green-900 p-3 text-2xl w-40 text-white  rounded-2xl"> FINISH </button>   
</div>

      </div>
    );
  }

  return <div className=" text-2xl text-red-600"> No Question ! </div>;
};

export default ShowQuestion;
