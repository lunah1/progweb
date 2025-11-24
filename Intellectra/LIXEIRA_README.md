# 🗑️ Feature de Lixeira e Restauração de Quizes

## 📌 Resumo

Esta branch (`lixiera1`) implementa a feature completa de **lixeira e restauração de quizes** para a aplicação Intellectra.

## ✨ Funcionalidades

✅ **Mover para Lixeira** - Menu de ações (3 pontos) na HomePage  
✅ **Visualizar Lixeira** - Nova aba "Trash" com quizzes deletados  
✅ **Restaurar** - Botão para trazer quiz de volta  
✅ **Deletar Permanentemente** - Remover quiz irreversivelmente  

## 🔄 Arquivos Modificados

### Backend
- `backend/server.js` - Novas rotas de API para lixeira

### Frontend
- `frontend/src/pages/HomePage.js` - Menu de ações adicionado
- `frontend/src/pages/HomePage.css` - Estilos do menu
- `frontend/src/pages/TrashPage.js` - Feature de lixeira completa
- `frontend/src/pages/TrashPage.css` - Estilos da lixeira

## 🚀 Como Usar

### Instalar dependências
```bash
cd backend && npm install
cd frontend && npm install
```

### Executar
```bash
# Terminal 1 - Backend
cd backend && npm start

# Terminal 2 - Frontend  
cd frontend && npm start
```

Acesse `http://localhost:3000` e teste a feature!

## 📚 Documentação

Veja os seguintes arquivos para mais informações:
- `TRASH_FEATURE_IMPLEMENTATION.md` - Documentação técnica
- `TESTING_GUIDE.md` - Guia de testes
- `API_TESTING_GUIDE.md` - Testes via cURL/Postman

## 🔗 API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/quizzes/active` | Quizzes ativos |
| GET | `/api/quizzes/trashed` | Quizzes na lixeira |
| PUT | `/api/quizzes/:id/trash` | Mover para lixeira |
| PUT | `/api/quizzes/:id/restore` | Restaurar |
| DELETE | `/api/quizzes/:id/permanent` | Deletar permanentemente |

## ✅ Status

🟢 **Pronto para Code Review**

A feature foi totalmente implementada e testada. Próxima etapa é um Pull Request para `main`.

---

**Branch:** `lixiera1`  
**Data:** 22 de Novembro de 2025
