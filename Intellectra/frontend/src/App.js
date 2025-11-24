// src/App.js

import React from 'react';
// 1. Importar os componentes de roteamento
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 2. Importar a HomePage
import HomePage from './pages/HomePage';
import CreateQuizPage from './pages/CreateQuizPage';
import AddQuestionsPage from './pages/AddQuestionsPage';
import TrashPage from './pages/TrashPage';
import QuizSelectedPage from './pages/QuizSelectedPage';
import QuizModePage from './pages/QuizModePage';
import ResultsPage from './pages/ResultsPage';
// ... outras páginas

function App() {
  return (
    <Router>
      {/* ... outros layouts (BackgroundWrapper, etc.) */}
      <Routes>
        {/* 3. Definir a rota principal que aponta para HomePage */}
        <Route path="/" element={<HomePage />} />
        
        {/* Exemplo de outra rota */} 
        <Route path="/create" element={<CreateQuizPage />} /> 
        
        <Route path="/quiz/:quizId/add-questions" element={<AddQuestionsPage />} />        
        <Route path="/trash" element={<TrashPage />} />

        <Route path="/quizSelected" element={<QuizSelectedPage />} />

        <Route path="/quiz/:quizId/start" element={<QuizModePage />} />

        <Route path="/quiz/:quizId/results" element={<ResultsPage />} />

      </Routes>
    </Router>
  );
}

export default App;