// backend/server.js
const express = require('express');
const app = express();
const PORT = 3001;
// ... (outros códigos existentes)

let quizzes = [ /* ... seus quizzes ... */ ];
let proximoQuizId = 3;

app.use(express.json());

// ... (suas rotas GET /api/test e GET /api/quizzes) ...

// Rota POST para "Criação de Quizzes" (Shell)
app.post('/api/quizzes', (req, res) => {
  const novoQuiz = req.body;
  novoQuiz.id = proximoQuizId++; 
  novoQuiz.perguntas = []; // Garante que as perguntas comecem vazias
  quizzes.push(novoQuiz); 
  console.log('Novo quiz (shell) criado:', novoQuiz);
  res.status(201).json(novoQuiz); // Retorna o quiz criado (com o ID)
});

// --- NOVA ROTA AQUI ---
// Rota POST (ou PUT) para adicionar perguntas a um quiz existente
app.post('/api/quizzes/:id/questions', (req, res) => {
  const quizId = parseInt(req.params.id); // Pega o ID da URL
  const { questions } = req.body; // Pega o array de perguntas do corpo da requisição

  // Encontra o quiz no nosso "banco de dados" em memória
  const quizParaAtualizar = quizzes.find(q => q.id === quizId);

  if (!quizParaAtualizar) {
    return res.status(404).json({ message: 'Quiz não encontrado.' });
  }

  // Atualiza o quiz com as novas perguntas
  quizParaAtualizar.perguntas = questions;
  
  console.log(`Perguntas adicionadas ao Quiz ID ${quizId}:`, quizParaAtualizar);
  
  // Retorna o quiz completo e atualizado
  res.status(200).json(quizParaAtualizar);
});
// --- FIM DA NOVA ROTA ---


app.listen(PORT, () => { 
  console.log(`Servidor backend rodando na porta ${PORT}`);
});