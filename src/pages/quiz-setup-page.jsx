import React, { useState } from 'react';
import { BrainIcon } from '../components/common/icons';

const QuizSetupPage = ({ onStartQuiz, libraryItems }) => {
  const [topic, setTopic] = useState('');
  const [subtopics, setSubtopics] = useState('');
  const [difficulty, setDifficulty] = useState('Médio');
  const [numQuestions, setNumQuestions] = useState(5);
  const [numDistractors, setNumDistractors] = useState(3);
  const [material, setMaterial] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic && !material) {
      setError('Por favor, defina um tópico ou selecione um material da sua biblioteca.');
      return;
    }
    setError('');
    const config = {
      topic: material ? `Baseado no material: ${libraryItems.find(item => item.id === material)?.name}` : topic,
      subtopics,
      difficulty,
      numQuestions,
      numDistractors,
      context: material ? libraryItems.find(item => item.id === material)?.content : null
    };
    onStartQuiz(config);
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Crie seu Quizz Personalizado</h1>
        <p className="mt-2 text-lg text-gray-600">Defina os parâmetros e deixe a IA fazer o resto.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 space-y-6">
        {error && <p className="text-red-500 bg-red-100 p-3 rounded-lg">{error}</p>}
        
        <div>
          <label htmlFor="topic" className="block text-lg font-semibold text-gray-700">Tópico Principal</label>
          <input
            type="text"
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={!!material}
            placeholder="Ex: História do Brasil"
            className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-200"
          />
        </div>

        <div className="text-center text-gray-500 font-semibold">OU</div>

        <div>
            <label htmlFor="material" className="block text-lg font-semibold text-gray-700">Usar Material da Biblioteca</label>
            <select
                id="material"
                value={material}
                onChange={(e) => {
                    setMaterial(e.target.value);
                    if (e.target.value) setTopic('');
                }}
                className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
                <option value="">Selecione um material...</option>
                {libraryItems.map(item => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                ))}
            </select>
        </div>

        <div>
          <label htmlFor="subtopics" className="block text-lg font-semibold text-gray-700">Subtópicos (opcional)</label>
          <input
            type="text"
            id="subtopics"
            value={subtopics}
            onChange={(e) => setSubtopics(e.target.value)}
            placeholder="Ex: Período Colonial, Independência"
            className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="difficulty" className="block text-lg font-semibold text-gray-700">Dificuldade</label>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option>Fácil</option>
              <option>Médio</option>
              <option>Difícil</option>
            </select>
          </div>
          <div>
            <label htmlFor="numQuestions" className="block text-lg font-semibold text-gray-700">Nº de Questões</label>
            <input
              type="number"
              id="numQuestions"
              value={numQuestions}
              onChange={(e) => setNumQuestions(Math.max(1, parseInt(e.target.value, 10)))}
              min="1"
              max="20"
              className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        <div>
          <label htmlFor="numDistractors" className="block text-lg font-semibold text-gray-700">Nº de Alternativas (incluindo a correta)</label>
          <input
            type="range"
            id="numDistractors"
            min="2"
            max="5"
            value={numDistractors + 1}
            onChange={(e) => setNumDistractors(parseInt(e.target.value, 10) - 1)}
            className="mt-2 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="text-center text-gray-600 font-medium mt-1">{numDistractors + 1} alternativas</div>
        </div>

        <button type="submit" className="w-full bg-blue-500 text-white font-bold py-4 px-4 rounded-lg hover:bg-blue-600 transition-transform transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
          <BrainIcon />
          <span>Gerar Quizz com IA</span>
        </button>
      </form>
    </div>
  );
};

export default QuizSetupPage;