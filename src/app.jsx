import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from './hooks/use-auth';
import { useQuiz } from './hooks/use-quiz';
import { useLibrary } from './hooks/use-library';
import { usePrompts } from './hooks/use-prompts';
import { doc, getDoc, collection, getDocs, query, setDoc } from 'firebase/firestore';
import { db } from './services/firebase';
import { analyzeResultsFromApi } from './services/api';

import AuthPage from './pages/auth-page';
import HomePage from './pages/home-page';
import QuizSetupPage from './pages/quiz-setup-page';
import LibraryPage from './pages/library-page';
import StudyPage from './pages/study-page';
import ResultsPage from './pages/results-page';
import SettingsPage from './pages/settings-page';
import Header from './components/ui/header';
import Loader from './components/common/loader';
import Modal from './components/common/modal';

export default function App() {
  const { user, loading: loadingUser, logout } = useAuth();
  const { prompts, loadPrompts, savePrompts, setPrompts, defaultPrompts } = usePrompts(user);
  const { 
    currentQuiz, 
    quizResults, 
    quizHistory, 
    isLoading: isLoadingQuiz, 
    error: errorQuiz, 
    generateQuiz, 
    finishQuiz,
    setQuizHistory
  } = useQuiz(user, prompts);
  const { libraryItems, addLibraryItem, removeLibraryItem, setLibraryItems } = useLibrary(user);
  
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState('');

  const loadInitialData = useCallback(async () => {
    if (user) {
      setIsLoading(true);
      const uid = user.uid;
      try {
          const userDocRef = doc(db, "users", uid);
          const userDoc = await getDoc(userDocRef);
  
          if (!userDoc.exists()) {
              await setDoc(userDocRef, { 
                  createdAt: new Date().toISOString(), 
                  email: user.email 
              });
              const promptsDocRef = doc(db, "users", uid, "settings", "prompts");
              await setDoc(promptsDocRef, defaultPrompts);
              setPrompts(defaultPrompts);
              setQuizHistory([]);
              setLibraryItems([]);
          } else {
              const historyQuery = query(collection(db, "users", uid, "quizHistory"));
              const historySnapshot = await getDocs(historyQuery);
              setQuizHistory(historySnapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  
              const libraryQuery = query(collection(db, "users", uid, "library"));
              const librarySnapshot = await getDocs(libraryQuery);
              setLibraryItems(librarySnapshot.docs.map(d => ({ id: d.id, ...d.data() })));
              
              loadPrompts();
          }
      } catch (err) {
          console.error("Erro ao carregar dados do usuário:", err);
      } finally {
          setIsLoading(false);
      }
    }
  }, [user, setPrompts, setQuizHistory, setLibraryItems, defaultPrompts]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleStartQuiz = (config) => {
    generateQuiz(config);
    setCurrentPage('study');
  };

  const handleFinishQuiz = (answers, topic) => {
    finishQuiz(answers, topic);
    setCurrentPage('results');
  };

  const handleAnalyzeResults = async () => {
    setIsLoadingAnalysis(true);
    setAiAnalysis('');
    
    const resultsText = quizResults.map((r, i) => `Questão ${i+1}: ${r.question}\nSua Resposta: ${r.selectedAnswer} (${r.isCorrect ? 'Correta' : 'Incorreta'})`).join('\n\n');
    let finalPrompt = prompts.tutor
        .replace('{topic}', quizHistory[quizHistory.length-1].topic)
        .replace('{results}', resultsText);
    
    try {
        const analysis = await analyzeResultsFromApi(finalPrompt);
        setAiAnalysis(analysis);
    } catch (err) {
        setAiAnalysis("Desculpe, não foi possível gerar a análise.");
    } finally {
        setIsLoadingAnalysis(false);
    }
  };

  if (loadingUser) {
    return <Loader text="Carregando PsiQuizz AI..." />;
  }

  if (!user) {
    return <AuthPage />;
  }

  const renderPage = () => {
    if (isLoadingQuiz) return <Loader text="Gerando seu quizz com a IA..." />;
    if (errorQuiz) return ( <Modal title="Erro" onClose={() => handleNavigate('quizSetup')}><p>{errorQuiz}</p><button onClick={() => handleNavigate('quizSetup')}>Tentar Novamente</button></Modal> );

    switch (currentPage) {
      case 'home': return <HomePage onNavigate={handleNavigate} quizHistory={quizHistory} />;
      case 'quizSetup': return <QuizSetupPage onStartQuiz={handleStartQuiz} libraryItems={libraryItems} />;
      case 'library': return <LibraryPage libraryItems={libraryItems} onAddItem={addLibraryItem} onRemoveItem={removeLibraryItem} />;
      case 'study': return <StudyPage quiz={currentQuiz} onFinishQuiz={handleFinishQuiz} />;
      case 'results': return <ResultsPage results={quizResults} topic={quizHistory.length > 0 ? quizHistory[quizHistory.length-1].topic : ''} onAnalyze={handleAnalyzeResults} analysis={aiAnalysis} onReset={() => handleNavigate('home')} isLoadingAnalysis={isLoadingAnalysis} />;
      case 'settings': return <SettingsPage user={user} prompts={prompts} onSavePrompts={savePrompts} />;
      default: return <HomePage onNavigate={handleNavigate} quizHistory={quizHistory} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-900" style={{ backgroundColor: '#F0F8FF', fontFamily: "'PT Sans', sans-serif" }}>
      <Header onNavigate={handleNavigate} user={user} onLogout={logout} />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {isLoading ? <Loader text="Carregando dados..." /> : renderPage()}
      </main>
      <footer className="text-center py-4 mt-8"><p className="text-gray-500">Criado com ❤️ por PsiQuizz AI</p></footer>
    </div>
  );
}