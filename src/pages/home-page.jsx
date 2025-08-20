import React, { useMemo } from 'react';
import { PlusCircleIcon, LightBulbIcon } from '../components/common/icons';
import { formatDate } from '../utils/helpers';

const HomePage = ({ onNavigate, quizHistory }) => {
  const performanceSummary = useMemo(() => {
    if (!quizHistory || quizHistory.length === 0) { return { averageScore: 0, quizzesTaken: 0, totalQuestions: 0, correctAnswers: 0 }; }
    const totalQuizzes = quizHistory.length;
    const totalQuestions = quizHistory.reduce((sum, q) => sum + q.questions.length, 0);
    const correctAnswers = quizHistory.reduce((sum, q) => sum + q.score, 0);
    const averageScore = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    return { averageScore, quizzesTaken: totalQuizzes, totalQuestions, correctAnswers };
  }, [quizHistory]);

  const recentActivities = quizHistory ? quizHistory.slice(-3).reverse() : [];

  return (
    <div className="animate-fade-in space-y-8">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Seu Dashboard de Estudos</h1>
        <p className="mt-2 text-lg text-gray-600">Acompanhe seu progresso e descubra novos desafios.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center justify-center text-center">
          <h3 className="text-lg font-semibold text-gray-500">Média de Acertos</h3>
          <p className="text-4xl font-bold text-blue-500 mt-2">{performanceSummary.averageScore}%</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center justify-center text-center">
          <h3 className="text-lg font-semibold text-gray-500">Quizzes Realizados</h3>
          <p className="text-4xl font-bold text-blue-500 mt-2">{performanceSummary.quizzesTaken}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center justify-center text-center">
          <h3 className="text-lg font-semibold text-gray-500">Questões Respondidas</h3>
          <p className="text-4xl font-bold text-blue-500 mt-2">{performanceSummary.totalQuestions}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center justify-center text-center">
          <h3 className="text-lg font-semibold text-gray-500">Respostas Corretas</h3>
          <p className="text-4xl font-bold text-green-500 mt-2">{performanceSummary.correctAnswers}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Atividades Recentes</h2>
          {recentActivities.length > 0 ? (
            <ul className="space-y-4">
              {recentActivities.map((activity) => (
                <li key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-700">{activity.topic}</p>
                    <p className="text-sm text-gray-500">{formatDate(activity.date)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-blue-500">{Math.round((activity.score / activity.questions.length) * 100)}%</p>
                    <p className="text-sm text-gray-500">{activity.score}/{activity.questions.length} corretas</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">Nenhuma atividade recente. Que tal começar um novo quizz?</p>
              <button onClick={() => onNavigate('quizSetup')} className="mt-4 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-transform transform hover:scale-105 flex items-center justify-center mx-auto space-x-2">
                <PlusCircleIcon />
                <span>Criar Quizz</span>
              </button>
            </div>
          )}
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col justify-center items-center text-center">
          <LightBulbIcon className="w-16 h-16 text-yellow-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Recomendação do Dia</h2>
          <p className="text-gray-600 mb-4">Com base no seu histórico, sugerimos revisar os tópicos com menor percentual de acerto.</p>
          <button onClick={() => onNavigate('quizSetup')} className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-transform transform hover:scale-105">Iniciar Estudo Focado</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;