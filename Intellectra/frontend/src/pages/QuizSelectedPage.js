// frontend/src/pages/QuizSelectedPage.js

import React from 'react';
import './QuizSelectedPage.css';
import { useNavigate, useParams } from 'react-router-dom'; // Usamos useParams para simular a busca de dados
import { ReactComponent as IntellectraLogo } from "../assets/logo_intellectra.svg";
import QuizCard from '../components/common/Quizcard';
import Header from '../components/common/Header'; // Importa o Header
import Sidebar from '../components/common/Sidebar'; // Importa o Sidebar


// Simulação de busca de dados do quiz
const getQuizData = (id) => {
    // Em um cenário real, você buscaria do backend
    switch (id) {
        case 'geo1':
            return {
                id: 'geo1',
                title: 'Geographics',
                description: "This quiz contains questions about environmental geography and will test your understanding of landforms and countries.",
                color: '#F05454', // Vermelho
            };
        case 'math1':
            return {
                id: 'math1',
                title: 'Math Whiz',
                description: "Test your skills in algebra, calculus, and logic with these challenging problems.",
                color: '#427DFF', // Azul
            };
        default:
            return null;
    }
};

function QuizSelectedPage() {
    const navigate = useNavigate();
    const { quizId } = useParams(); // Pega o ID da URL (ex: /quiz/selected/geo1)
    const quiz = getQuizData(quizId); // Simula a busca dos dados

    if (!quiz) {
        return <div className="quiz-not-found">Quiz não encontrado!</div>;
    }

    const handleStartQuiz = () => {
        // Navega para a próxima tela (Modo Quiz)
        navigate(`/quiz/${quiz.id}/start`);
    };

    const handleReturnMenu = () => {
        // Volta para a página inicial
        navigate('/');
    };

    return (
        <div className="home-page-wrapper"> {/* Reutiliza a classe de layout principal */}
            <Header />
            <div className="main-area-layout">
                <Sidebar />
                
                {/* O conteúdo centralizado do Quiz Selected Page */}
                <main className="quiz-selected-content-main">
                    
                    {/* Botão de Retorno fora da área centralizada */}
                    <div className="return-button-container">
                        <button className="return-menu-button" onClick={handleReturnMenu}>
                            <i className="bi bi-arrow-left"></i> RETURN MENU
                        </button>
                    </div>

                    <div className="quiz-selected-central-card">
                        <p className="selection-label">YOU SELECTED:</p>

                        {/* Card do Quiz (Estilizado para ser grande) */}
                        <div className="selected-quiz-card-wrapper">
                            <QuizCard
                                title={quiz.title}
                                backgroundColor={quiz.color}
                                iconClass={null} 
                                onClick={() => {}} 
                            />
                        </div>

                        {/* Descrição */}
                        <p className="quiz-description">
                            **Description:** {quiz.description}
                        </p>

                        {/* Botão Start */}
                        <button className="start-quiz-button" onClick={handleStartQuiz}>
                            START
                        </button>
                    </div>

                </main>
            </div>
        </div>
    );
}

export default QuizSelectedPage;