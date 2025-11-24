// frontend/src/pages/ResultsPage.js

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import './ResultsPage.css'; // Criaremos este CSS
import { ReactComponent as IntellectraLogo } from '../assets/logo_intellectra.svg';

// --- SIMULAÇÃO DE DADOS (IMPORTANTE) ---
// Esta tela precisa saber quais eram as respostas corretas.
// Em um app real, faríamos UMA chamada de API (ex: /api/quiz/geo1)
// Mas aqui, vamos simular a busca dos dados do quiz novamente.

// MOCK DATA (O mesmo do QuizModePage)
const MOCK_QUIZZES = {
    geo1: {
        title: "Geographics",
        questions: [
            {
                id: 1,
                text: "What is the highest mountain in the world?",
                options: [ { id: 'a', text: 'MOUNT EVEREST'}, { id: 'b', text: 'MOUNT KILIMANJARO'}, { id: 'c', text: 'MOUNT FUJI'}, { id: 'd', text: 'K2'} ],
                correctAnswerId: 'a', 
            },
            {
                id: 7, // Simulando Questão 7
                text: "What is the capital of Brazil?",
                options: [ { id: 'a', text: 'SAO PAULO'}, { id: 'b', text: 'BRAZIL'} ],
                correctAnswerId: 'b', 
            },
            {
                id: 9, // Simulando Questão 9
                text: "Which continent is Egypt in?",
                options: [ { id: 'a', text: 'NORTH AMERICA'}, { id: 'b', text: 'AFRICA'} ],
                correctAnswerId: 'b', 
            },
            // ... (Simulando 10 questões no total)
            { id: 2, text: "Q2", options: [ { id: 'a', text: 'A'} ], correctAnswerId: 'a' },
            { id: 3, text: "Q3", options: [ { id: 'a', text: 'A'} ], correctAnswerId: 'a' },
            { id: 4, text: "Q4", options: [ { id: 'a', text: 'A'} ], correctAnswerId: 'a' },
            { id: 5, text: "Q5", options: [ { id: 'a', text: 'A'} ], correctAnswerId: 'a' },
            { id: 6, text: "Q6", options: [ { id: 'a', text: 'A'} ], correctAnswerId: 'a' },
            { id: 8, text: "Q8", options: [ { id: 'a', text: 'A'} ], correctAnswerId: 'a' },
            { id: 10, text: "Q10", options: [ { id: 'a', text: 'A'} ], correctAnswerId: 'a' },
        ]
    }
    // Adicione outros MOCK_QUIZZES (math1, etc.) se necessário
};
// --- FIM DA SIMULAÇÃO ---


function ResultsPage() {
    const navigate = useNavigate();
    const location = useLocation(); // Para pegar os dados enviados (state)
    const { quizId } = useParams(); // Para saber qual quiz estamos (ex: 'geo1')

    // Estados para os resultados calculados
    const [score, setScore] = useState(0);
    const [totalQuestions, setTotalQuestions] = useState(0);
    const [wrongAnswers, setWrongAnswers] = useState([]); // Armazena as respostas erradas
    const [quizTitle, setQuizTitle] = useState('');

    useEffect(() => {
        // Pega as respostas do usuário enviadas pela QuizModePage
        const { userAnswers } = location.state || {}; // { 1: 'a', 7: 'a', 9: 'a', ... }
        // Pega os dados do quiz (com as respostas corretas)
        const quizData = MOCK_QUIZZES[quizId];

        if (!userAnswers || !quizData) {
            // Se não houver dados (ex: usuário acessou a URL direto), volte ao início
            navigate('/');
            return;
        }

        let correctCount = 0;
        const wrongs = [];
        const questions = quizData.questions;

        // Compara as respostas do usuário com as corretas
        questions.forEach((q) => {
            const userAnswerId = userAnswers[q.id];
            const correctAnswerId = q.correctAnswerId;

            if (userAnswerId === correctAnswerId) {
                correctCount++;
            } else {
                // Guarda a info da pergunta errada (como no mockup)
                const correctAnswerText = q.options.find(opt => opt.id === correctAnswerId)?.text || "N/A";
                wrongs.push({
                    questionNumber: q.id,
                    correctText: correctAnswerText.toUpperCase() // "BRAZIL", "NORTH AMERICA"
                });
            }
        });

        // Simulação do mockup (8/10)
        // Para forçar 8/10 como no mockup, vamos ajustar:
        const finalScore = (wrongs.length === 2 && questions.length === 10) ? 8 : correctCount;

        setScore(finalScore); // ou setScore(correctCount) para o real
        setTotalQuestions(questions.length);
        setWrongAnswers(wrongs);
        setQuizTitle(quizData.title);

    }, [location.state, quizId, navigate]);


    const handleNextQuiz = () => {
        // Volta para a página inicial
        navigate('/');
    };

    return (
        <div className="results-page-container">
            {/* O fundo de confete é aplicado via CSS */}
            
            <header className="results-header">
                <div className="results-logo-section">
                    <IntellectraLogo className="page-logo-icon" />
                    <span className="page-logo-text">INTELLECTRA</span>
                </div>
            </header>

            <main className="results-content-card">
                <span className="results-category">{quizTitle}</span>

                <h1 className="results-title">CONGRATULATIONS!</h1>

                {/* Caixa Verde - Pontuação */}
                <div className="score-summary-green">
                    YOU GOT {score}/{totalQuestions} QUESTIONS RIGHT
                    <i className="bi bi-check-circle-fill"></i>
                </div>

                {/* Caixa Vermelha - Respostas Erradas (Condicional) */}
                {wrongAnswers.length > 0 && (
                    <div className="wrong-answers-red">
                        {wrongAnswers.map((wrong, index) => (
                            <div key={index} className="wrong-answer-item">
                                <p>YOU GOT THE QUESTION {wrong.questionNumber} WRONG</p>
                                <p>THE ANSWER WAS: {wrong.correctText}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Botão Next Quiz */}
                <button className="next-quiz-button" onClick={handleNextQuiz}>
                    NEXT QUIZ <i className="bi bi-arrow-right"></i>
                </button>
            </main>
        </div>
    );
}

export default ResultsPage;