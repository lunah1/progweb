// frontend/src/components/creation/QuestionForm.js

import React, { useState } from 'react';
import './QuestionForm.css';

// Número fixo de opções que o quiz de múltipla escolha terá
const NUM_OPTIONS = 4;

function QuestionForm({ index, onSave, onDelete }) {
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(Array(NUM_OPTIONS).fill(''));
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(null); // Índice da resposta correta (0, 1, 2, ou 3)

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSave = () => {
    if (!questionText.trim() || correctAnswerIndex === null || options.some(opt => !opt.trim())) {
      alert('Por favor, preencha a pergunta, todas as opções e selecione a resposta correta.');
      return;
    }

    const questionData = {
      texto: questionText,
      opcoes: options,
      respostaCorretaIndex: correctAnswerIndex,
      // No backend, você usará o índice para encontrar o texto da resposta correta
    };

    onSave(questionData); // Chama a função de salvamento passada pela página pai
    
    // Opcional: Limpar o formulário após salvar
    setQuestionText('');
    setOptions(Array(NUM_OPTIONS).fill(''));
    setCorrectAnswerIndex(null);
  };

  return (
    <div className="question-form-card">
      <div className="question-form-header">
        <h3>Questão #{index + 1}</h3>
        {onDelete && (
            <button className="delete-button" onClick={onDelete} title="Remover Questão">
                <i className="bi bi-x-circle"></i>
            </button>
        )}
      </div>

      <div className="form-group">
        <label htmlFor={`qtext-${index}`}>Texto da Pergunta:</label>
        <textarea
          id={`qtext-${index}`}
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          placeholder="Digite o texto da sua pergunta aqui (Ex: Qual a capital do Brasil?)"
          required
        />
      </div>

      <div className="options-grid">
        <p className="options-label">Opções de Resposta (Selecione a Correta)</p>
        {options.map((option, idx) => (
          <div key={idx} className="option-group">
            <input
              type="radio"
              id={`correct-${index}-${idx}`}
              name={`correct-answer-${index}`}
              checked={correctAnswerIndex === idx}
              onChange={() => setCorrectAnswerIndex(idx)}
              className="correct-radio"
            />
            <label htmlFor={`correct-${index}-${idx}`} className="radio-label">Opção {idx + 1}:</label>
            <input
              type="text"
              value={option}
              onChange={(e) => handleOptionChange(idx, e.target.value)}
              placeholder={`Digite o texto da Opção ${idx + 1}`}
              className="option-input"
              required
            />
          </div>
        ))}
      </div>

      <button className="save-question-button" type="button" onClick={handleSave}>
        <i className="bi bi-check-circle"></i> Salvar Questão #{index + 1}
      </button>
    </div>
  );
}

export default QuestionForm;