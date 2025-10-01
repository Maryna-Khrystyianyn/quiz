"use client"

import { useQuizContext } from "@/app/context/Conetxt";


 const Progress = () => {
const { answers} = useQuizContext();
const progress = (answers.length/60)*100;
  return (
    <div className="w-[300px] bg-gray-300  rounded-full h-5">
      <div className="bg-violet-900 rounded-full h-5" style={{width:`${progress}%`}}></div>
    </div>
  )
}
export default Progress