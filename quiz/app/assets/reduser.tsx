import { Action, Answer, Question, State } from "./type";
import data from "../data.json";

export const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "CHOOSE_QUESTION": {
      const id = action.questionId;
      return { ...state, currentQuestionId: id };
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
          status: answer === question.answer?true:false,
        };
        return { ...state, answers: [...state.answers, answerItem] };
      }
      return state;
    }
    case "REVIEW": {
      return { ...state, review: true };
    }
    case "RESTART": {
      return { ...state, answers: [], reviev: false, currentQuestionId: -1 };
    }

    default:
      return state;
  }
};

export const initialState: State = {
  answers: [],
  currentQuestionId: -1,
  review: false,
};
