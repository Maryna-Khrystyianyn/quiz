import { Action, Answer, Question, State } from "./type";
import data from "../data.json";

export const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "CHOOSE_QUESTION": {
      const id = action.questionId;
      const timerActiv = state.review ? false : true;
      return { ...state, currentQuestionId: id, timerActiv: timerActiv };
    }
    case "PICK_ANSWER": {
      const answer = action.answer;
      const question: Question | undefined = data.quiz.find(
        (item) => item.id === state.currentQuestionId
      );
      if (question) {
        const answerItem: Answer = {
          questionId: state.currentQuestionId,
          answer: answer,
          status: answer === question.answer ? true : false,
        };
        return { ...state, answers: [...state.answers, answerItem] };
      }
      return state;
    }
    case "REVIEW": {
      return { ...state, review: true, timerActiv: false };
    }
    case "RESTART": {
      return {
        ...state,
        answers: [],
        review: false,
        currentQuestionId: -1,
        secondsLeft: 120,
        timerActiv: false,
      };
    }
    case "TICK": {
      console.log("TICK fired", state.secondsLeft);
      if (state.secondsLeft <= 0) {
        return {
          ...state,
          secondsLeft: 0,
          review: true,
          timerActiv: false,
        };
      }
      return {
        ...state,
        secondsLeft: state.secondsLeft - 1,
      };
    }

    default:
      return state;
  }
};

export const initialState: State = {
  answers: [],
  currentQuestionId: -1,
  secondsLeft: 120,
  timerActiv: false,
  review: false,
};
