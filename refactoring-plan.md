# Plano de Refatoração - PsiQuizz AI

## Estrutura Modular Proposta

```
src/
├── components/
│   ├── common/           # Componentes reutilizáveis
│   │   ├── icons/        # Ícones SVG
│   │   ├── modal.jsx
│   │   └── loader.jsx
│   ├── ui/               # Componentes de UI específicos
│   │   ├── header.jsx
│   │   └── button.jsx
│   └── layout/           # Componentes de layout
│       └── page-layout.jsx
├── pages/                # Páginas da aplicação
│   ├── auth-page.jsx
│   ├── home-page.jsx
│   ├── quiz-setup-page.jsx
│   ├── library-page.jsx
│   ├── study-page.jsx
│   ├── results-page.jsx
│   └── settings-page.jsx
├── services/             # Serviços e APIs
│   ├── firebase.js       # Serviço Firebase (já existe)
│   └── api.js            # API externa (Gemini)
├── hooks/                # Custom hooks
│   ├── use-auth.js
│   ├── use-quiz.js
│   ├── use-library.js
│   └── use-prompts.js
├── utils/                # Utilitários
│   ├── helpers.js
│   └── constants.js
├── styles/               # Estilos
│   └── main.css
└── app.jsx               # Componente principal App
```

## Passos de Refatoração

### 1. Atualizar package.json
- Adicionar dependências: react, react-dom, react-scripts, firebase
- Configurar scripts de build e desenvolvimento

### 2. Criar estrutura de pastas
- Criar todos os diretórios necessários
- Organizar os componentes por tipo e responsabilidade

### 3. Separar componentes
- Extrair ícones para pasta dedicada
- Separar componentes comuns (Modal, Loader)
- Criar componentes de UI específicos
- Separar páginas em arquivos individuais

### 4. Extrair lógica de negócio
- Criar custom hooks para gerenciar estado
- Separar lógica de Firebase para serviço existente
- Criar serviço para API externa (Gemini)

### 5. Criar utilitários
- Funções auxiliares para formatação e validação
- Constantes da aplicação

### 6. Organizar estilos
- CSS modularizado
- Variáveis e mixins

## Funcionalidades a Manter

✅ Autenticação com Firebase (email + Google)
✅ Sistema de quiz com IA (Gemini)
✅ Biblioteca de materiais (PDF, DOCX, TXT)
✅ Histórico de quizzes
✅ Análise de desempenho com IA
✅ Configurações personalizáveis
✅ Interface responsiva

## Integrações a Manter

✅ Firebase Authentication
✅ Firestore Database
✅ Gemini AI API
✅ PDF.js para leitura de PDFs
✅ Mammoth.js para leitura de DOCX

## Benefícios Esperados

- Melhor manutenibilidade do código
- Reutilização de componentes
- Separação de responsabilidades
- Testes mais fáceis
- Desenvolvimento mais ágil
- Código mais legível e organizado