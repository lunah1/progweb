// frontend/src/pages/QuizModePage.js

import React, { useState } from 'react';
import './QuizModePage.css';
import { useNavigate, useParams } from 'react-router-dom';
import { ReactComponent as IntellectraLogo } from '../assets/logo_intellectra.svg'; 

// Simulação dos dados do quiz
const MOCK_QUIZ_DATA = {
    title: "Geographics",
    questions: [
        {
            id: 1,
            text: "What is the highest mountain in the world?",
            image: "https://via.placeholder.com/600x300?text=Mount+Everest+Image", // URL da imagem
            options: [
                { id: 'a', text: 'MOUNT EVEREST', color: '#F05454' }, // Vermelho
                { id: 'b', text: 'MOUNT KILIMANJARO', color: '#427DFF' }, // Azul
                { id: 'c', text: 'MOUNT FUJI', color: '#FFB84C' }, // Laranja
                { id: 'd', text: 'K2', color: '#3C975A' }, // Verde
            ],
            // Em um sistema real, a resposta correta não viria no frontend, mas sim um índice para validação
            correctAnswerId: 'a', 
        },
        // Adicionar outras questões aqui...
    ]
};


// Componente para a Opção de Resposta
const QuizOption = ({ option, isSelected, onClick }) => {
    const optionStyle = {
        backgroundColor: option.color,
    };

    // Adiciona uma classe para indicar se a opção está selecionada
    const className = `quiz-option-button ${isSelected ? 'selected' : ''}`;

    return (
        <button 
            className={className} 
            style={optionStyle} 
            onClick={() => onClick(option.id)}
        >
            {option.text}
        </button>
    );
};


function QuizModePage() {
    const { quizId } = useParams(); // Pega o ID do quiz da URL
    const navigate = useNavigate();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null); // ID da opção selecionada (a, b, c, ou d)
    // Estado para armazenar as respostas do usuário
    const [userAnswers, setUserAnswers] = useState({}); 

    // Pega a questão atual
    const currentQuestion = MOCK_QUIZ_DATA.questions[currentQuestionIndex];

    const handleAnswerSelect = (optionId) => {
        // Permite que o usuário mude a seleção
        setSelectedAnswer(optionId);
    };

    const handleNextQuestion = () => {
        if (!selectedAnswer) {
            alert('Por favor, selecione uma resposta antes de continuar.');
            return;
        }

        // 1. Registrar a resposta do usuário
        setUserAnswers(prevAnswers => ({
            ...prevAnswers,
            [currentQuestion.id]: selectedAnswer,
        }));

        // 2. Limpar a seleção para a próxima pergunta
        setSelectedAnswer(null);
// 3. Avançar ou Finalizar
    if (currentQuestionIndex < MOCK_QUIZ_DATA.questions.length - 1) {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
        // Se for a última pergunta, navega para a tela de resultados
        alert("Quiz finalizado! Navegando para a tela de resultados.");

        // **IMPORTANTE: Envie as respostas do usuário (userAnswers) via state**
        navigate(`/quiz/${quizId}/results`, { 
            state: { 
                userAnswers: userAnswers // O objeto que você já está montando
            } 
        });
        }
    };

    const handleReturnMenu = () => {
        if (window.confirm("Você tem certeza que deseja sair do quiz? Seu progresso será perdido.")) {
            navigate('/');
        }
    };

    return (
        <div className="quiz-mode-page-container">
            {/* Logo e Cabeçalho */}
            <header className="quiz-mode-header">
                <div className="quiz-mode-logo-section">
                    <IntellectraLogo className="page-logo-icon" />
                    <span className="page-logo-text">INTELLECTRA</span>
                </div>
            </header>

            {/* Conteúdo Principal do Quiz */}
            <main className="quiz-mode-content">
                <div className="quiz-info-bar">
                    <button className="return-menu-button" onClick={handleReturnMenu}>
                        <i className="bi bi-arrow-left"></i> RETURN MENU
                    </button>
                    <span className="quiz-category">{MOCK_QUIZ_DATA.title}</span>
                </div>

                <div className="question-area">
                    <h2 className="question-number">QUESTION {currentQuestion.id}</h2>
                    <p className="question-text">{currentQuestion.text}</p>
                    
                    {currentQuestion.image && (
                        <div className="question-image-wrapper">
                            <img src={currentQuestion.image} alt="Imagem relacionada à pergunta" className="question-image" />
                        </div>
                    )}
                </div>

                {/* Opções de Múltipla Escolha */}
                <div className="quiz-options-grid">
                    {currentQuestion.options.map((option) => (
                        <QuizOption 
                            key={option.id}
                            option={option}
                            isSelected={selectedAnswer === option.id}
                            onClick={handleAnswerSelect}
                        />
                    ))}
                </div>

                {/* Botão NEXT */}
                <div className="quiz-navigation">
                    <button 
                        className="next-button" 
                        onClick={handleNextQuestion}
                        disabled={!selectedAnswer} // Desabilita se nada for selecionado
                    >
                        {currentQuestionIndex === MOCK_QUIZ_DATA.questions.length - 1 ? 'FINISH' : 'NEXT'}
                    </button>
                </div>

            </main>
        </div>
    );
}

export default QuizModePage;