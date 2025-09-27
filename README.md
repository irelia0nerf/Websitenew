# Foundlab - Landing Page

Esta é a landing page do projeto Foundlab, uma aplicação web moderna construída com React, TypeScript e Vite. O projeto demonstra uma arquitetura de componentes robusta, otimizações de performance e um design responsivo.

## ✨ Features

- **Componentes Modulares:** A arquitetura do projeto é baseada em componentes modulares e reutilizáveis, seguindo as melhores práticas do React.
- **Performance Otimizada:** Utiliza lazy loading para componentes e memoização para evitar re-renderizações desnecessárias, garantindo um carregamento rápido e uma experiência de usuário fluida.
- **Qualidade de Código:** O projeto é configurado com ESLint e Prettier para garantir um código limpo, consistente e livre de erros.
- **Acessibilidade (A11y):** Inclui melhorias de acessibilidade, como gerenciamento de foco em modais, para garantir que a aplicação seja utilizável por todos.
- **Internacionalização:** Suporte para múltiplos idiomas (Inglês e Português) com o uso de `i18next`.
- **Design Responsivo:** A interface é totalmente responsiva e se adapta a diferentes tamanhos de tela.

## 🚀 Tecnologias Utilizadas

- **Frontend:**
  - [React](https://reactjs.org/)
  - [TypeScript](https://www.typescriptlang.org/)
  - [Vite](https://vitejs.dev/)
  - [Tailwind CSS](https://tailwindcss.com/) (via CDN)
  - [Recharts](https://recharts.org/) para gráficos
  - [React Icons](https://react-icons.github.io/react-icons/) para ícones

- **Ferramentas de Desenvolvimento:**
  - [ESLint](https://eslint.org/) para linting
  - [Prettier](https://prettier.io/) para formatação de código

## 📦 Como Executar o Projeto Localmente

**Pré-requisitos:** [Node.js](https://nodejs.org/en/) (versão 18 ou superior)

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/seu-repositorio.git
    cd seu-repositorio
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    - Crie um arquivo `.env.local` na raiz do projeto.
    - Adicione a sua chave da API do Gemini, como mostrado no arquivo `.env.example`:
      ```
      GEMINI_API_KEY=SUA_CHAVE_API_VEM_AQUI
      ```

4.  **Execute a aplicação em modo de desenvolvimento:**
    ```bash
    npm run dev
    ```
    A aplicação estará disponível em `http://localhost:5173`.

## 📜 Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Compila o projeto para produção.
- `npm run preview`: Visualiza o build de produção localmente.
- `npm run lint`: Executa o ESLint para verificar a qualidade do código.
- `npm run format`: Formata todo o código do projeto com o Prettier.