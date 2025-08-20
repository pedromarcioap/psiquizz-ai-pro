import React, { useState } from 'react';

const StudyPage = ({ quiz, onFinishQuiz }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  
  const currentQuestion = quiz.questions[currentQuestionIndex];

  const handleAnswer = (answer) => {
    if (showFeedback) return;
    setSelectedAnswer(answer);
    setShowFeedback(true);
  };

  const handleNext = () => {
    const newAnswer = { question: currentQuestion.question, selectedAnswer, correctAnswer: currentQuestion.correctAnswer, isCorrect: selectedAnswer === currentQuestion.correctAnswer, explanation: currentQuestion.explanation };
    setAnswers([...answers, newAnswer]);
    setSelectedAnswer(null);
    setShowFeedback(false);
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onFinishQuiz([...answers, newAnswer], quiz.topic);
    }
  };
  
  const progressPercentage = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="animate-fade-in max-w-3xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-xl font-bold text-blue-600 mb-4">{quiz.topic}</h2>
        <div className="mb-6">
          <div className="flex justify-between mb-1"><span className="text-base font-medium text-blue-700">Progresso</span><span className="text-sm font-medium text-blue-700">{currentQuestionIndex + 1} de {quiz.questions.length}</span></div>
          <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div></div>
        </div>
        <div className="mb-6"><p className="text-2xl font-semibold text-gray-800">{currentQuestion.question}</p></div>
        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => {
            let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 text-lg font-medium ";
            if (showFeedback) {
              if (option === currentQuestion.correctAnswer) buttonClass += "bg-green-100 border-green-500 text-green-800";
              else if (selectedAnswer === option) buttonClass += "bg-red-100 border-red-500 text-red-800";
              else buttonClass += "bg-gray-100 border-gray-300 text-gray-600";
            } else {
              if (selectedAnswer === option) buttonClass += "bg-blue-100 border-blue-500 ring-2 ring-blue-300";
              else buttonClass += "bg-white border-gray-300 hover:bg-blue-50 hover:border-blue-400";
            }
            return (<button key={index} onClick={() => handleAnswer(option)} disabled={showFeedback} className={buttonClass}>{option}</button>);
          })}
        </div>
        <div className="mt-8">
          {showFeedback && (
            <div className="p-4 rounded-lg mb-4 text-left animate-fade-in bg-blue-50 border border-blue-200">
              <h4 className="font-bold text-lg text-blue-800 mb-2">Comentário do Tutor IA</h4>
              <p className="text-gray-700 whitespace-pre-wrap">{currentQuestion.explanation}</p>
            </div>
          )}
          {showFeedback && <button onClick={handleNext} className="w-full bg-blue-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600">{currentQuestionIndex < quiz.questions.length - 1 ? 'Próxima Pergunta' : 'Finalizar Quizz'}</button>}
        </div>
      </div>
    </div>
  );
};

export default StudyPage;