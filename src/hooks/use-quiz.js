import { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../services/firebase';
import { generateQuizFromApi } from '../services/api';

export const useQuiz = (user, prompts) => {
  const [quizConfig, setQuizConfig] = useState(null);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [quizResults, setQuizResults] = useState(null);
  const [quizHistory, setQuizHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateQuiz = async (config) => {
    setIsLoading(true);
    setQuizConfig(config);
    let finalPrompt = prompts.quiz
        .replace('{topic}', config.topic)
        .replace('{difficulty}', config.difficulty)
        .replace('{numQuestions}', config.numQuestions)
        .replace('{numOptions}', (config.numDistractors || 3) + 1)
        .replace('{context}', config.context ? `- Use o seguinte texto como base: "${config.context}"` : '');

    try {
        const quizData = await generateQuizFromApi(finalPrompt);
        setCurrentQuiz({ ...quizData, topic: config.topic });
    } catch (err) {
        setError("Ocorreu um erro ao gerar o quizz.");
    } finally {
        setIsLoading(false);
    }
  };

  const finishQuiz = async (answers, topic) => {
    const score = answers.filter(a => a.isCorrect).length;
    const newHistoryItem = {
      date: new Date().toISOString(),
      topic,
      score,
      questions: currentQuiz.questions,
      answers,
    };
    if(user) {
        const docRef = await addDoc(collection(db, "users", user.uid, "quizHistory"), newHistoryItem);
        setQuizHistory([...quizHistory, {id: docRef.id, ...newHistoryItem}]);
    }
    setQuizResults(answers);
  };

  return { quizConfig, currentQuiz, quizResults, quizHistory, isLoading, error, generateQuiz, finishQuiz, setQuizHistory };
};