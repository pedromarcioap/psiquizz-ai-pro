import React from 'react';
import { BrainIcon, CogIcon, LogoutIcon } from '../common/icons';

const Header = ({ onNavigate, user, onLogout }) => (
  <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
    <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center">
          <a href="/#" onClick={() => onNavigate('home')} className="flex items-center space-x-2 cursor-pointer">
            <BrainIcon className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-gray-800 tracking-tight">PsiQuizz AI</span>
          </a>
        </div>
        {user && (
          <div className="flex items-center space-x-4">
            <a href="/#" onClick={() => onNavigate('home')} className="hidden sm:block text-gray-600 hover:text-blue-500 font-medium transition-colors cursor-pointer">Dashboard</a>
            <a href="/#" onClick={() => onNavigate('quizSetup')} className="hidden sm:block text-gray-600 hover:text-blue-500 font-medium transition-colors cursor-pointer">Novo Quizz</a>
            <a href="/#" onClick={() => onNavigate('library')} className="hidden sm:block text-gray-600 hover:text-blue-500 font-medium transition-colors cursor-pointer">Biblioteca</a>
            <a href="/#" onClick={() => onNavigate('settings')} className="text-gray-600 hover:text-blue-500 font-medium transition-colors cursor-pointer flex items-center space-x-1"><CogIcon className="w-5 h-5" /> <span className="hidden sm:inline">Configurações</span></a>
            <button onClick={onLogout} className="text-red-500 hover:text-red-700 font-medium transition-colors cursor-pointer flex items-center space-x-1"><LogoutIcon className="w-5 h-5" /> <span className="hidden sm:inline">Sair</span></button>
          </div>
        )}
      </div>
    </nav>
  </header>
);

export default Header;