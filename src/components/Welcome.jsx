// components/WelcomeScreen.jsx
export default function WelcomeScreen({ onStart }) {
  return (
  <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-100 to-white text-center p-6">
  <h1 className="text-4xl font-bold mb-6 text-blue-800">Welcome to Our Survey!</h1>
  <p className="text-lg text-gray-700 mb-6">We value your feedback. It only takes a few seconds.</p>
  <button
    className="px-10 py-5 bg-blue-600 text-white text-xl rounded-xl shadow hover:bg-blue-700"
    onClick={onStart}
  >
    Start Survey
  </button>
</div>

  );
}
