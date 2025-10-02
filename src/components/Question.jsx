import { useState, useEffect } from "react";

export default function QuestionScreen({
  question,
  totalQuestions,
  currentIndex,
  onAnswer,
  onNext,
  onPrev,
  onSkip,
  savedAnswers
}) {
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    if (savedAnswers && savedAnswers[question.id] !== undefined) {
      setAnswer(savedAnswers[question.id]);
    } else {
      setAnswer(""); 
    }
  }, [question, savedAnswers]);

  const handleSubmit = () => {
    onAnswer(question.id, answer);
    onNext();
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen p-6 bg-gradient-to-b from-blue-50 to-white">
      
      {/* Progress Bar */}
      <div className="w-full max-w-md h-4 bg-gray-200 rounded-full mb-6">
        <div
          className="h-4 bg-blue-600 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
        ></div>
      </div>

      {/* Question Number */}
      <div className="mb-4 text-gray-600 font-medium">
        Question {currentIndex + 1} of {totalQuestions}
      </div>

      {/* Question Text */}
      <h2 className="text-2xl font-semibold mb-8 text-center text-gray-800">
        {question.text}
      </h2>

      {/* Rating Buttons */}
      {question.type === "rating" ? (
        <div className="flex gap-4 mb-8 flex-wrap justify-center">
          {Array.from({ length: question.scale }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              className={`w-16 h-16 flex items-center justify-center rounded-full border-2 text-xl font-semibold transition-colors duration-200 ${
                answer == num
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-blue-100"
              }`}
              onClick={() => setAnswer(num)}
            >
              {num}
            </button>
          ))}
        </div>
      ) : (
        <textarea
          className="border-2 border-gray-300 p-4 rounded-lg w-full max-w-md text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-8"
          placeholder="Type your answer here..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-6 flex-wrap justify-center">
        <button
          className="px-8 py-4 bg-gray-300 text-lg rounded-lg shadow hover:bg-gray-400 disabled:opacity-50"
          onClick={onPrev}
          disabled={currentIndex === 0}
        >
          Previous
        </button>

        <button
          className="px-8 py-4 bg-gray-300 text-lg rounded-lg shadow hover:bg-gray-400"
          onClick={onSkip}
        >
          Skip
        </button>

        {currentIndex === totalQuestions - 1 ? (
          <button
            className="px-8 py-4 bg-green-600 text-white text-lg rounded-lg shadow hover:bg-green-700"
            onClick={handleSubmit}
          >
            Submit
          </button>
        ) : (
          <button
            className="px-8 py-4 bg-blue-600 text-white text-lg rounded-lg shadow hover:bg-blue-700"
            onClick={handleSubmit}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
