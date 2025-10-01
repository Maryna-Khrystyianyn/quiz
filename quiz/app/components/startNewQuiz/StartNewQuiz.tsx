"use client"
import { useQuizContext } from "@/app/context/Conetxt";


const StartNewQuiz = () => {
    const { restart} = useQuizContext();
  return (
    <button onClick={()=>restart()} className="border border-violet-900 py-1 px-5 rounded-3xl hover:bg-violet-900 hover:text-white transition-all duration-500">Start New Quiz</button>
  )
}

export default StartNewQuiz