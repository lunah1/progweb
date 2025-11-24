// frontend/src/pages/AddQuestionsPage.js

import React, { useState } from "react";
// 1. Importar useParams e useNavigate
import { useParams, useNavigate } from 'react-router-dom';
import "./AddQuestionsPage.css";
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";
import QuestionForm from "../components/creation/QuestionForm";

function AddQuestionsPage() {
  // 2. Obter o quizId da URL (em vez de usar "temp-123")
  const { quizId } = useParams(); 
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [newFormCount, setNewFormCount] = useState(1);
  // O 'quizId' agora vem do useParams acima

  const handleSaveQuestion = (questionData) => {
    setQuestions((prevQuestions) => [...prevQuestions, questionData]);
    setNewFormCount((prevCount) => prevCount + 1);
    console.log("Pergunta Salva (localmente):", questionData);
  };

  // 3. Implementar a lógica de finalização (async/await)
  const handleFinalizeQuiz = async () => {
    if (questions.length === 0) {
      alert("Seu quiz deve ter pelo menos uma pergunta antes de finalizar.");
      return;
    }

    // Enviar a lista de perguntas para o backend
    // ATENÇÃO: Você precisará de uma nova rota no seu backend (ex: PUT /api/quizzes/:id)
    try {
      const response = await fetch(`/api/quizzes/${quizId}/questions`, {
        method: 'POST', // Ou PUT, dependendo de como você configurar o backend
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions: questions }) // Envia o array de perguntas
      });

      if (response.ok) {
        alert("Perguntas salvas com sucesso! Quiz publicado.");
        navigate('/'); // Volta para a Home
      } else {
        alert("Falha ao salvar as perguntas. Tente novamente.");
      }
    } catch (error) {
      console.error("Erro de rede ao salvar perguntas:", error);
      alert("Erro de conexão. Não foi possível salvar as perguntas.");
    }
  };

  return (
    <div className="home-page-wrapper">
      <Header />
      <div className="main-area-layout">
        <Sidebar />
        <div className="add-questions-page-container">
          <h2>Adicionar Perguntas ao Novo Quiz</h2>
          <p className="quiz-summary">
            {/* Agora usa o ID real */}
            **Quiz ID:** {quizId} | **Perguntas Atuais:** {questions.length}
          </p>

          <div className="questions-list">
            {/* 1. Exibir a lista de perguntas já salvas */}
            {questions.map((q, index) => (
              <div key={index} className="saved-question-summary">
                <h4>
                  {index + 1}. {q.texto}
                </h4>
                <p>Opção Correta: {q.opcoes[q.respostaCorretaIndex]}</p>
                {/* TO-DO: Botão de Edição ou Remoção */}
              </div>
            ))}

            {/* 2. Exibir o formulário(s) para adicionar novas perguntas */}
            {[...Array(newFormCount)].map((_, index) => (
              // Só renderizamos formulários vazios (os já salvos estão na lista acima)
              <QuestionForm
                key={questions.length + index}
                index={questions.length + index}
                onSave={handleSaveQuestion}
                // onDelete={handleDeleteQuestion} // Implementar remoção se necessário
              />
            ))}
          </div>

          <div className="page-actions">
            <button
              className="finalize-quiz-button"
              onClick={handleFinalizeQuiz}
            >
              <i className="bi bi-box-arrow-in-right"></i> Finalizar e Publicar
              Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddQuestionsPage;
