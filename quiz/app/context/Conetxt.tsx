"use client";

import { createContext, type ReactNode, useContext, useReducer } from "react";
import { Answer } from "../assets/type";
import { initialState, reducer } from "../assets/reduser";

const QuizContext = createContext<{
  answers: Answer[];
  currentQuestionId: number;
  review: boolean;
  chooseQuestion: (questionId: number) => void;
  pickAnswer: (answer: string) => void;
  clickReview: () => void;
  restart: () => void;
}>({
  answers: [],
  currentQuestionId: -1,
  review: false,
  chooseQuestion: () => {},
  pickAnswer: () => {},
  clickReview: () => {},
  restart: () => {},
});

export const useQuizContext = () => useContext(QuizContext);

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = {
    answers: state.answers,
    currentQuestionId: state.currentQuestionId,
    review: state.review,
    chooseQuestion(questionId: number) {
      dispatch({
        type: "CHOOSE_QUESTION",
        questionId,
      });
    },
    pickAnswer(answer: string) {
      dispatch({
        type: "PICK_ANSWER",
        answer,
      });
    },
    clickReview() {
      dispatch({
        type: "REVIEW",
      });
    },
    restart() {
        dispatch({
          type: "RESTART",
        });
      },
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};
