
import Header from "./components/header/Header";
import QuizBoard from "./components/quiz/QuizBoard";

export default function Home() {
  return (
    <div className="bg-gray-100 h-screen">
  <Header/>
  <QuizBoard/>
    </div>
  );
}
