# Todo App - React

Um **gerenciador de tarefas** simples criado com React e Tailwind CSS, com funcionalidades básicas para adicionar, concluir, deletar e visualizar detalhes das tarefas em um modal.

---

## 🛠 Tecnologias

- React 18
- Tailwind CSS
- UUID (para gerar IDs únicos)
- React Router (para navegação, caso futuramente queira páginas)
- Lucide Icons (ícones para ações)

---

## ⚡ Funcionalidades

- Adicionar novas tarefas com **título e descrição**.
- Marcar tarefas como **concluídas**.
- Deletar tarefas.
- Visualizar detalhes da tarefa em um **modal popup**, incluindo título, descrição e data/hora de criação.
- Salvamento automático no **localStorage**, mantendo as tarefas após recarregar a página.
- Layout responsivo e cards estilizados.

---

## 📂 Estrutura do projeto

```bash
src/
├─ components/
│ ├─ AddTask.jsx
│ ├─ Button.jsx
│ ├─ Input.jsx
│ ├─ Tasks.jsx
│ ├─ TaskModal.jsx
│ └─ Title.jsx
├─ App.jsx
└─ main.jsx
```

---

## 🚀 Como usar

1. Clone o repositório:

```bash
git clone <repo-url>
```

2. Instale as dependências:

```bash
npm install
```

3. Rode o projeto:

```bash
npm run dev
```

4. Abra no navegador:

```
http://localhost:5173
```

---

## 📌 Observações

- Projeto desenvolvido para **aprendizado em React**
- Atualmente todas as tarefas são salvas **localmente** no navegador
- Pode ser facilmente expandido para backend com banco de dados
