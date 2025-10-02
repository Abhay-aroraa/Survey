import { useState, useEffect } from "react";
import questions from "./data/question";
import WelcomeScreen from "./components/Welcome";
import QuestionScreen from "./components/Question";
import ThankYouScreen from "./components/Thankyou";


function App() {
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [answers, setAnswers] = useState({});
  const [sessionId, setSessionId] = useState("");

  // Generate unique session ID per customer
  useEffect(() => {
    const id = "session-" + new Date().getTime();
    setSessionId(id);
  }, []);

  const handleStart = () => {
    setCurrentIndex(0);
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers((prev) => {
      const updated = { ...prev, [questionId]: answer };
      localStorage.setItem(sessionId, JSON.stringify(updated));
      return updated;
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(questions.length); // go to Thank You screen
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleSkip = () => {
    handleAnswer(questions[currentIndex].id, null); // save skip as null
    handleNext();
  };

  // Full-screen layout
  return (
    <div className="w-screen h-screen">
      {currentIndex === -1 && <WelcomeScreen onStart={handleStart} />}
      {currentIndex >= 0 && currentIndex < questions.length && (
        <QuestionScreen          question={questions[currentIndex]}
          totalQuestions={questions.length}
          currentIndex={currentIndex}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onPrev={handlePrev}
          onSkip={handleSkip}
          savedAnswers={answers}
        />
      )}
      {currentIndex === questions.length && <ThankYouScreen />}
    </div>
  );
}

export default App;

