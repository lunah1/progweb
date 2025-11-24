// frontend/src/components/common/QuizCard.js

import React from 'react';
import './Quizcard.css';

// O componente recebe props para ser reutilizável
function QuizCard({ title, iconClass, backgroundColor, onClick }) {
  // Estilo dinâmico para mudar a cor de fundo
  const cardStyle = {
    backgroundColor: backgroundColor || '#ccc', // Cor padrão se não for passada
  };

  return (
    <div 
      className="quiz-card" 
      style={cardStyle}
      onClick={onClick} // Propriedade para lidar com o clique
      role="button" // Define como clicável para acessibilidade
    >
      <div className="quiz-card-content">
        <h3 className="quiz-card-title">{title}</h3>
        {/* Renderiza o ícone (Bootstrap Icon) */}
        {iconClass && <i className={iconClass}></i>}
      </div>
    </div>
  );
}

export default QuizCard;