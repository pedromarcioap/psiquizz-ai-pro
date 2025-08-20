# Especificação Técnica - Refatoração PsiQuizz AI

## 1. Arquitetura Proposta

### 1.1 Camadas de Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                    Camada de Apresentação                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Páginas   │  │  Componentes │  │   Layout    │         │
│  │   (Pages)   │  │  (UI/Comum)  │  │  (Layout)   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                    Camada de Lógica                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Custom    │  │   Serviços   │  │   Utilitários│         │
│  │    Hooks    │  │ (Firebase/API)│  │   (Utils)   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                   Camada de Dados                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  Firebase   │  │   API Externa│  │   Armazenam.│         │
│  │  (Firestore)│  │   (Gemini)  │  │   Local     │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 Fluxo de Dados

```
User Action → Component → Hook → Service → Database/API → Response
```

## 2. Componentes Específicos

### 2.1 Componentes de Páginas (Pages)

**AuthPage.jsx**
- Responsável pela autenticação de usuários
- Inclui login com email/ senha e Google
- Gerencia estado de formulário e erros

**HomePage.jsx**
- Dashboard principal com estatísticas
- Exibe histórico de quizzes recentes
- Recomendações de estudo

**QuizSetupPage.jsx**
- Formulário de configuração de quiz
- Seleção de materiais da biblioteca
- Parâmetros de dificuldade e quantidade

**LibraryPage.jsx**
- Gerenciamento de materiais de estudo
- Upload e processamento de arquivos
- Leitura de PDF, DOCX, TXT

**StudyPage.jsx**
- Interface de resposta de quiz
- Progresso em tempo real
- Feedback imediato

**ResultsPage.jsx**
- Exibição de resultados
- Análise de desempenho
- Sugestões de melhoria

**SettingsPage.jsx**
- Configurações de prompts da IA
- Personalização do comportamento do tutor

### 2.2 Componentes Comuns (Common)

**Modal.jsx**
- Componente reutilizável para diálogos
- Overlay com animação
- Título e conteúdo personalizáveis

**Loader.jsx**
- Indicador de carregamento
- Animação suave
- Mensagem customizável

### 2.3 Ícones (Icons)

- Extração de todos os SVGs para componentes individuais
- Organização por tipo (brain, book, upload, etc.)
- Props consistentes para tamanho e cor

## 3. Custom Hooks

### 3.1 useAuth.js
```javascript
const { user, loading, login, logout, register } = useAuth();
```
- Gerencia estado de autenticação
- Integração com Firebase Auth
- Tratamento de erros

### 3.2 useQuiz.js
```javascript
const { 
  generateQuiz, 
  finishQuiz, 
  results, 
  loading 
} = useQuiz();
```
- Lógica de geração de quizzes
- Gerenciamento de estado do quiz
- Integração com Gemini API

### 3.3 useLibrary.js
```javascript
const { 
  items, 
  addItem, 
  removeItem, 
  uploadFile 
} = useLibrary();
```
- Gerenciamento da biblioteca
- Upload e processamento de arquivos
- Armazenamento no Firestore

### 3.4 usePrompts.js
```javascript
const { 
  prompts, 
  savePrompts, 
  loading 
} = usePrompts();
```
- Gerenciamento de prompts personalizados
- Salvamento no Firestore
- Validação de formato

## 4. Serviços

### 4.1 Serviço Firebase (já existe)
- Manutenção do arquivo existente
- Adição de métodos específicos
- Tratamento de erros

### 4.2 Serviço API (api.js)
```javascript
class ApiService {
  async generateQuiz(config) { ... }
  async analyzeResults(results, topic) { ... }
  async uploadFile(file) { ... }
}
```
- Integração com Gemini API
- Tratamento de requisições HTTP
- Gerenciamento de chaves de API

## 5. Utilitários

### 5.1 helpers.js
- Funções de formatação de datas
- Validação de formulários
- Funções auxiliares de UI

### 5.2 constants.js
- Configurações da aplicação
- Constantes de API
- Valores padrão

## 6. Estilos

### 6.1 main.css
- Variáveis CSS (cores, fontes, espaçamentos)
- Classes utilitárias
- Reset e base styles

## 7. Ponto de Entrada

### 7.1 app.jsx
- Componente principal App
- Gerenciamento de rotas
- Contextos globais
- Provedores de serviços

## 8. Integrações a Manter

### 8.1 Firebase
- Autenticação (email/Google)
- Firestore Database
- Configuração existente

### 8.2 Gemini AI
- API Key (configurável)
- Modelos: gemini-2.5-flash-preview-05-20
- Formato de respostas JSON

### 8.3 Bibliotecas Externas
- PDF.js para leitura de PDFs
- Mammoth.js para leitura de DOCX
- React para UI

## 9. Estrutura de Arquivos Final

```
src/
├── app.jsx                    # Ponto de entrada
├── components/
│   ├── common/
│   │   ├── icons/
│   │   │   ├── brain-icon.jsx
│   │   │   ├── book-icon.jsx
│   │   │   └── ...
│   │   ├── modal.jsx
│   │   └── loader.jsx
│   ├── ui/
│   │   ├── header.jsx
│   │   └── button.jsx
│   └── layout/
│       └── page-layout.jsx
├── pages/
│   ├── auth-page.jsx
│   ├── home-page.jsx
│   ├── quiz-setup-page.jsx
│   ├── library-page.jsx
│   ├── study-page.jsx
│   ├── results-page.jsx
│   └── settings-page.jsx
├── services/
│   ├── firebase.js           # Manter existente
│   └── api.js
├── hooks/
│   ├── use-auth.js
│   ├── use-quiz.js
│   ├── use-library.js
│   └── use-prompts.js
├── utils/
│   ├── helpers.js
│   └── constants.js
└── styles/
    └── main.css
```

## 10. Próximos Passos

1. Criar estrutura de pastas
2. Implementar custom hooks
3. Separar componentes
4. Criar serviços
5. Organizar utilitários
6. Integrar tudo no app.jsx
7. Testar funcionalidades