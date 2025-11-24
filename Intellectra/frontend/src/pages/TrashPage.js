// frontend/src/pages/TrashPage.js

import React, { useState, useEffect } from 'react';
import './TrashPage.css'; // Vamos criar um CSS específico para a lixeira, se necessário

import Sidebar from '../components/common/Sidebar';
import QuizCard from '../components/common/Quizcard';
import Header from '../components/common/Header';

// As cores (COLORS) podem ser movidas para um arquivo de constantes global no futuro,
// mas por enquanto, mantemos aqui para evitar erros de escopo.
const COLORS = {
    Math: '#427DFF', 
    Geographics: '#F05454', 
    Computing: '#FFB84C', 
    Physics: '#3C975A',
    Purple: '#8E44AD',
    DarkBlue: '#2C3E50',
    DefaultUser: '#3498DB'
};

function TrashPage() {
    // 1. Simulação dos Quizzes que estão na Lixeira
    // Em um sistema real, essa lista viria do backend, filtrada como 'status: trashed'
    const [trashedQuizzes, setTrashedQuizzes] = useState([
        { 
            id: 'old1', 
            title: 'Quiz Antigo #1', 
            iconClass: 'bi bi-archive-fill', 
            category: 'História', 
            color: COLORS.DarkBlue, 
            deletedDate: new Date().toLocaleDateString() 
        },
        { 
            id: 'old2', 
            title: 'Rascunho de Geografia', 
            iconClass: 'bi bi-x-octagon', 
            category: 'Geographics', 
            color: COLORS.Geographics, 
            deletedDate: '01/11/2025' 
        },
    ]);

    // Função para RESTAURAR um quiz (mover de volta para a HomePage)
    const handleRestore = (id) => {
        // Lógica de backend: Mudar o status do quiz de 'trashed' para 'active'
        const restoredQuiz = trashedQuizzes.find(quiz => quiz.id === id);
        if (window.confirm(`Tem certeza que deseja restaurar o quiz: "${restoredQuiz.title}"?`)) {
            setTrashedQuizzes(trashedQuizzes.filter(quiz => quiz.id !== id));
            // TO-DO: Chamar a API para restaurar no backend
            alert(`"${restoredQuiz.title}" restaurado com sucesso!`);
        }
    };

    // Função para REMOVER PERMANENTEMENTE um quiz
    const handlePermanentDelete = (id) => {
        const quizToDelete = trashedQuizzes.find(quiz => quiz.id === id);
        if (window.confirm(`ATENÇÃO: Este quiz será DELETADO PERMANENTEMENTE: "${quizToDelete.title}". Deseja continuar?`)) {
            setTrashedQuizzes(trashedQuizzes.filter(quiz => quiz.id !== id));
            // TO-DO: Chamar a API para deletar permanentemente no backend
            alert(`"${quizToDelete.title}" foi deletado permanentemente.`);
        }
    };

    // O useEffect aqui pode ser usado para buscar a lista real da API da lixeira
    useEffect(() => {
        // Exemplo: fetch('/api/quizzes/trashed').then(...)
    }, []);


    // Modificamos a renderização do QuizCard para incluir botões de ação na lixeira
    const TrashQuizCard = ({ quiz }) => {
        return (
            <div className="trash-quiz-wrapper">
                <QuizCard 
                    key={quiz.id}
                    title={quiz.title}
                    backgroundColor={quiz.color}
                    iconClass={quiz.iconClass}
                    // Na lixeira, o clique não leva ao quiz, mas sim às ações.
                    onClick={() => {}} 
                />
                <div className="trash-actions">
                    <p className="deleted-date">Deletado em: {quiz.deletedDate}</p>
                    <button 
                        className="restore-button" 
                        onClick={() => handleRestore(quiz.id)}
                        title="Restaurar Quiz"
                    >
                        <i className="bi bi-arrow-counterclockwise"></i> Restaurar
                    </button>
                    <button 
                        className="delete-button-perm" 
                        onClick={() => handlePermanentDelete(quiz.id)}
                        title="Deletar Permanentemente"
                    >
                        <i className="bi bi-x-circle"></i> Excluir
                    </button>
                </div>
            </div>
        );
    };


    return (
        <div className="home-page-wrapper">
            <Header />
            <div className="main-area-layout">
                <Sidebar />
                <main className="dashboard-content">
                    {/* Alteramos o título para TRASH */}
                    <h2 className="dashboard-title">TRASH</h2> 
                    
                    {trashedQuizzes.length > 0 ? (
                        <div className="quiz-cards-grid">
                            {/* Mapeia a lista de quizzes na lixeira */}
                            {trashedQuizzes.map((quiz) => (
                                <TrashQuizCard key={quiz.id} quiz={quiz} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-trash-message">
                            <i className="bi bi-trash-fill"></i>
                            <p>Sua lixeira está vazia!</p>
                            <p>Quizzes excluídos aparecerão aqui por 30 dias (ou pelo tempo que você definir).</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default TrashPage;