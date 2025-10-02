export type Question = {
  id: number;
  question: string;
  options: string[];
  answer: string;
};

export type Answer = { 
  questionId: number;
  answer:string;
  status:boolean;
};

export type State = {
  currentQuestionId:number;  
  answers: Answer[];
  secondsLeft:number;
  timerActiv:boolean;
  review:boolean;

};

export type Action=
|{
    type:"CHOOSE_QUESTION";
    questionId:number
}
|{
    type:"PICK_ANSWER"
    answer:string;
}
|{
    type:"REVIEW"
   
}
|{
    type:"RESTART"
}
|{
    type:"TICK"
}