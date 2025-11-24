// frontend/src/pages/CreateQuizPage.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // O useNavigate já está aqui
import "./CreateQuizPage.css"; 
import Header from "../components/common/Header"; 
import Sidebar from "../components/common/Sidebar"; 

function CreateQuizPage() {
  const navigate = useNavigate();
  const [quizTitle, setQuizTitle] = useState("");
  const [quizDescription, setQuizDescription] = useState("");
  const [quizCategory, setQuizCategory] = useState("");
  const [selectedColor, setSelectedColor] = useState("#ff9800"); 
  const [quizIcon, setQuizIcon] = useState(""); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newQuizData = {
      title: quizTitle,
      description: quizDescription,
      category: quizCategory,
      color: selectedColor,
      icon: quizIcon,
      perguntas: [], // Começa sem perguntas
    };

    try {
      const response = await fetch("/api/quizzes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newQuizData),
      });

      if (response.ok) {
        // --- ALTERAÇÃO AQUI ---
        // 1. Capture a resposta do backend
        // (O seu server.js retorna o quiz recém-criado)
        const createdQuiz = await response.json(); 
        
        alert("Quiz criado! Agora, adicione as perguntas.");

        // 2. Redirecione para a AddQuestionsPage COM o ID do quiz
        navigate(`/quiz/${createdQuiz.id}/add-questions`);
        // --- FIM DA ALTERAÇÃO ---

      } else {
        alert("Falha ao criar o quiz. Tente novamente.");
      }
    } catch (error) {
      console.error("Erro de rede:", error);
      alert("Erro de conexão. Não foi possível criar o quiz.");
    }
  };

  return (
    <div className="home-page-wrapper">
      {" "}
      {/* Mantém o layout geral da Home para ter Header e Sidebar */}
      <Header />
      <div className="main-area-layout">
        <Sidebar />
        <div className="create-quiz-page-container">
          <h2>Criar Novo Quiz</h2>
          <div className="create-quiz-card">
            {" "}
            {/* Card para envolver o formulário */}
            <form className="create-quiz-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="quizTitle">Título do Quiz:</label>
                <input
                  type="text"
                  id="quizTitle"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  placeholder="Ex: História do Brasil"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="quizDescription">Descrição:</label>
                <textarea
                  id="quizDescription"
                  value={quizDescription}
                  onChange={(e) => setQuizDescription(e.target.value)}
                  placeholder="Uma breve descrição sobre o quiz."
                />
              </div>

              <div className="form-group">
                <label htmlFor="quizCategory">Categoria:</label>
                <select
                  id="quizCategory"
                  value={quizCategory}
                  onChange={(e) => setQuizCategory(e.target.value)}
                  required
                >
                  <option value="">Selecione uma categoria</option>
                  <option value="Math">Matemática</option>
                  <option value="Geographics">Geografia</option>
                  <option value="Computing">Computação</option>
                  <option value="Physics">Física</option>
                  <option value="History">História</option>
                  {/* Adicione mais categorias */}
                </select>
              </div>

              {/* Seção para escolher a cor do card */}
              <div className="form-group">
                <label htmlFor="cardColor">Cor do Card:</label>
                <input
                  type="color"
                  id="cardColor"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                />
                <div
                  className="color-preview"
                  style={{ backgroundColor: selectedColor }}
                ></div>
              </div>

              {/* Área para upload/seleção de ícone do quiz (futuro) */}
              <div className="form-group">
                <label>Ícone do Quiz (opcional):</label>
                <div className="upload-icon-area">
                  <i className="bi bi-upload"></i> {/* Ícone de upload */}
                  <span>Clique para carregar ou selecione um ícone</span>
                  {/* Input de arquivo real ou seleção de ícone pré-definido */}
                  <input type="file" style={{ display: "none" }} />
                </div>
              </div>

              {/* Botão para adicionar perguntas (seria um novo componente ou modal) */}
              {/* <button type="button" className="add-question-button">
                <i className="bi bi-plus-circle"></i> Adicionar Pergunta
              </button> */}

              <button type="submit" className="create-quiz-submit-button">
                Criar Quiz
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateQuizPage;
