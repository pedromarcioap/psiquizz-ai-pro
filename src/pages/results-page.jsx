import React from 'react';
import { CheckCircleIcon, XCircleIcon } from '../components/common/icons';
import Loader from '../components/common/loader';

const ResultsPage = ({ results, topic, onAnalyze, analysis, onReset, isLoadingAnalysis }) => {
  const score = results.filter(r => r.isCorrect).length;
  const total = results.length;
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Resultados do Quizz</h1>
        <p className="text-xl text-gray-600 mt-2">{topic}</p>
        <div className="my-8">
          <div className={`relative w-48 h-48 mx-auto flex items-center justify-center rounded-full ${percentage >= 70 ? 'bg-green-100' : 'bg-red-100'}`}><p className={`text-5xl font-bold ${percentage >= 70 ? 'text-green-600' : 'text-red-600'}`}>{percentage}%</p></div>
          <p className="text-2xl font-semibold text-gray-700 mt-4">{score} de {total} respostas corretas</p>
        </div>
        <div className="text-left space-y-4 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 border-b pb-2">Resumo das Respostas</h3>
          {results.map((result, index) => (
            <div key={index} className={`p-4 rounded-lg ${result.isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className="font-semibold text-gray-800">{index + 1}. {result.question}</p>
              <p className={`mt-2 ${result.isCorrect ? 'text-green-700' : 'text-red-700'}`}>Sua resposta: {result.selectedAnswer} {result.isCorrect ? <CheckCircleIcon className="inline w-5 h-5 ml-1" /> : <XCircleIcon className="inline w-5 h-5 ml-1" />}</p>
              {!result.isCorrect && <p className="text-gray-600 mt-1">Resposta correta: <strong>{result.correctAnswer}</strong></p>}
               <div className="mt-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                  <p className="text-gray-700 whitespace-pre-wrap">{result.explanation}</p>
               </div>
            </div>
          ))}
        </div>
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Análise com IA</h3>
          {isLoadingAnalysis ? <Loader text="Analisando seu desempenho..." /> : analysis ? <div className="text-left space-y-2 text-gray-700 whitespace-pre-wrap">{analysis}</div> : (<><p className="text-gray-600 mb-4">Receba feedback personalizado da nossa IA.</p><button onClick={onAnalyze} className="bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600">Analisar meu Desempenho</button></>)}
        </div>
        <button onClick={onReset} className="mt-8 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-800">Voltar ao Dashboard</button>
      </div>
    </div>
  );
};

export default ResultsPage;