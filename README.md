# 💰 Bytebank - Tech Challenge #3

Bem-vindo ao **Bytebank Mobile**, o aplicativo desenvolvido em **React Native (Expo)** como parte do **Tech Challenge #3**.  
Essa versão traz uma experiência completa para gerenciamento de **transações financeiras pessoais**, com autenticação, gráficos dinâmicos, filtros inteligentes e integração direta com o **Firebase**.



## 🚀 Funcionalidades

O app foi desenvolvido para permitir ao usuário controlar suas finanças de forma prática e intuitiva.  
Atualmente, ele oferece:

- 🔐 **Autenticação de usuário** com Firebase Authentication  
- 💸 **Criação, edição e exclusão** de transações  
- 🧾 **Exibição detalhada** de cada transação (valor, categoria, tipo, comprovante, etc.)  
- 📊 **Dashboard interativo** com gráfico de resumo mensal  
- 🔍 **Filtros dinâmicos** por categoria e período  
- 📆 **Visualização de transações do mês atual**  
- ☁️ **Persistência de dados** em **Cloud Firestore**  
- 📷 Suporte a **comprovantes (receiptUrl)**  
- ⚙️ **Arquitetura modular e organizada**, com contexts, componentes reutilizáveis e rotas gerenciadas via `expo-router`

## 🧩 Estrutura do Projeto

A estrutura foi organizada para garantir **clareza e escalabilidade**:

```
TECH-CHALLENGE-3/
│
├── app/
│ ├── (app)/ → Telas de autenticação (login e cadastro)
│ │    ├── dashboard/ → Dashboard e componentes de widgets de gráficos
│ │    └── transactions/ → CRUD de transações (listagem, nova, edição, detalhes)
│ ├── auth/ → Telas de autenticação (login e cadastro)
│ └── _layout.tsx → Layouts globais de navegação
│
├── src/
│ ├── api/ → Conexão e configuração com Firebase
│ ├── components/ → Componentes reutilizáveis (Cards, Drawer, etc.)
│ ├── contexts/ → Contextos globais (AuthContext, TransactionsContext)
│ └── utils/ → Funções auxiliares e utilitárias
│
├── assets/ → Ícones e imagens
├── package.json
├── app.json
└── babel.config.js
```

## ⚙️ Tecnologias Utilizadas

- **React Native (Expo)**  
- **Firebase (Auth + Firestore)**  
- **React Context API**  
- **Expo Router**  
- **React Native Chart Kit** (visualização de dados)  
- **TypeScript**  
- **ESLint e Prettier** (padrões de código)

## 🛠️ Instalação e Configuração

### 1️⃣ Pré-requisitos

Certifique-se de ter instalado:
- [Node.js](https://nodejs.org/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)


### 2️⃣ Clonar o Repositório

```bash
git clone https://github.com/TechChallengeJourney/tech-challenge-3.git
cd tech-challenge-3
```


### 3️⃣ Instalar Dependências

```bash
npm install
# ou
yarn install
```

### 4️⃣ Configurar o Firebase

Crie um arquivo .env na raiz do projeto com suas variáveis do Firebase:

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=xxxxxx
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=xxxxxx
EXPO_PUBLIC_FIREBASE_PROJECT_ID=xxxxxx
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=xxxxxx
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxxxxx
EXPO_PUBLIC_FIREBASE_APP_ID=xxxxxx
```

### 5️⃣ Rodar o Projeto

Inicie o app com:

```bash
npx expo start
```

Depois, escolha se deseja rodar:
- no emulador Android/IOS
- no seu dispositivo físico via app Expo Go.

## 📊 Dashboard e Gráficos
A tela de Dashboard exibe um resumo mensal das transações, com indicadores visuais para receitas e despesas.
Os gráficos são atualizados automaticamente de acordo com o mês atual e respeitam os filtros aplicados.

## 🧾 Modelo de Dados (Transaction)

```bash
export type Transaction = {
  description: string;
  amount: number;
  category: string;
  receiptUrl?: string;
  createdAt: Date | Timestamp;
  type: string; // 'income' ou 'expense'
  userId: string;
};
```

## 🧠 Contextos
🔹 AuthContext

Gerencia autenticação do usuário com Firebase.

🔹 TransactionsContext

Controla a listagem, adição, atualização e exclusão de transações.

## Rotas
Gerenciadas pelo `expo-router`:

```bash
/auth         → login/cadastro
/dashboard     → resumo mensal e filtros
/transactions  → listagem, detalhes e formulário de edição
```

## 🎨 Design e Estilo

O layout do app foi projetado com foco em simplicidade, contraste e clareza visual, utilizando cores consistentes para distinguir receitas (verde) e despesas (vermelho).

## Links Úteis

- [React Native](https://reactnative.dev/docs/components-and-apis)
- [Expo](https://docs.expo.dev/)
- [Firebase](https://firebase.google.com/docs)
- [React Native Chart Kit](https://github.com/indiespirit/react-native-chart-kit)
- [Expo Router](https://expo.github.io/router/docs/)
