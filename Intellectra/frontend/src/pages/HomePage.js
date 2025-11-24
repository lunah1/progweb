// frontend/src/pages/HomePage.js

import React, { useState, useEffect } from 'react';
import './HomePage.css';
import { useNavigate } from 'react-router-dom';

import Sidebar from '../components/common/Sidebar';
import QuizCard from '../components/common/Quizcard';
import Header from '../components/common/Header';

const COLORS = {
  Math: '#427DFF',
  Geographics: '#F05454',
  Computing: '#FFB84C',
  Physics: '#3C975A',
  Purple: '#8E44AD',
  DarkBlue: '#2C3E50',
  DefaultUser: '#3498DB' // Cor padrão para quizzes criados por usuários (se não tiverem uma definida)
};


function HomePage() {
  const navigate = useNavigate();
  
  // 1. O estado inicial dos quizzes agora é um array vazio.
  // Ele será preenchido pelos dados do backend.
  const [quizzes, setQuizzes] = useState([]);

  // 2. useEffect para buscar os quizzes do backend quando o componente for montado
  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const response = await fetch('/api/quizzes'); // Faz a requisição GET para o backend
        if (response.ok) {
          const data = await response.json();
          // 3. Atualiza o estado 'quizzes' com os dados recebidos do backend
          setQuizzes(data); 
        } else {
          console.error('Falha ao buscar quizzes do backend:', response.statusText);
          // Opcional: mostrar uma mensagem de erro para o usuário
        }
      } catch (error) {
        console.error('Erro de rede ao buscar quizzes:', error);
        // Opcional: mostrar uma mensagem de erro de conexão
      }
    };

    fetchQuizzes(); // Chama a função de busca
  }, []); // O array de dependências vazio [] garante que esta função só rode UMA VEZ ao montar o componente.


  // Navega para a página de "Quiz Selecionado"
  const handleCardClick = (id) => {
    // Não precisamos mais do 'clickedQuiz' aqui, apenas do 'id'
    console.log(`Navegando para o quiz com ID: ${id}`);
    navigate(`/quiz/selected/${id}`);
  };

  // Navega para a página de "Criação de Quiz"
  const handleCreateQuizClick = () => {
    navigate('/create');
  };

  return (
    <div className="home-page-wrapper">
      <Header />
      <div className="main-area-layout">
        <Sidebar />
        <main className="dashboard-content">
          <h2 className="dashboard-title">DASHBOARD</h2>
          <div className="quiz-cards-grid">
            {/* 4. O .map agora renderiza os quizzes que foram buscados do backend */}
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                title={quiz.title}
                // Usa a cor vinda do backend. Se por algum motivo não houver, usa uma padrão.
                backgroundColor={quiz.color || COLORS.DefaultUser} 
                // Usa o ícone vindo do backend. Se não houver, usa um padrão.
                iconClass={quiz.icon || 'bi bi-question-circle'} 
                onClick={() => handleCardClick(quiz.id)}
              />
            ))}
          </div>
          
          <button
            style={{
              marginTop: '30px', padding: '20px 20px',
              backgroundColor: COLORS.Purple,
              color: 'white',
              border: 'none', borderRadius: '5px', cursor: 'pointer',
              fontWeight: 'bold', fontSize: '16px'
            }}
            onClick={handleCreateQuizClick}
          >
            ADICIONAR NOVO QUIZ
          </button>
        </main>
      </div>
    </div>
  );
}

export default HomePage;