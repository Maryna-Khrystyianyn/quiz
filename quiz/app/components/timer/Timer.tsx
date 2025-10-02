"use client";
import { useQuizContext } from "@/app/context/Conetxt";
import { useEffect } from "react";

const Timer = () => {
  const { tick, secondsLeft, timerActiv, review } = useQuizContext();

  useEffect(() => {
    if (!timerActiv) return;
    const interval = setInterval(() => tick(), 1000);
    return () => clearInterval(interval);
  }, [tick, timerActiv]);
  console.log("timerActiv", timerActiv, "secondsLeft", secondsLeft);
  return <div>Timer: {secondsLeft}</div>;
};

export default Timer;
