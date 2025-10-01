import Progress from "../progress/Progress";
import StartNewQuiz from "../startNewQuiz/StartNewQuiz";

const Header = () => {
  return (
    <div className="h-20 shadow-xl px-5 flex justify-between items-center sm:px-20 lg:px-50">
      <h1 className="text-2xl font-bold text-violet-900"> Quiz </h1>
      <Progress/>
      <StartNewQuiz/>
    </div>
  );
};

export default Header;
