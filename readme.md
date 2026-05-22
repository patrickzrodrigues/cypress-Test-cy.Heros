# Suíte de Testes E2E — Cypress Heroes

[![Cypress](https://img.shields.io/badge/Cypress-15.15.0-04C38E?logo=cypress&logoColor=white)](https://cypress.io)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

Suíte de testes E2E desenvolvida como exercício prático de automação, aplicando o padrão **Page Object Model** com Cypress sobre a aplicação Cypress Heroes.

---

## Sobre o Projeto

Este repositório contém **8 casos de teste automatizados** organizados em 4 suítes, cobrindo os fluxos principais da aplicação: autenticação, listagem de heróis, criação/edição/exclusão de cards e controle de permissões por perfil de usuário.

Os testes foram estruturados com Page Object Model para separar a lógica de interação com a UI da lógica de teste, tornando o código mais legível e fácil de manter.

## Aplicação Testada

O **Cypress Heroes** é uma aplicação full-stack de demonstração criada para praticar automação de testes com Cypress. Ela inclui:

- Front-end em **React + Vite**
- Back-end em **NestJS + Prisma**
- Banco de dados relacional via **Prisma ORM**
- Autenticação com controle de perfis (admin e usuário comum)

---

## Cobertura de Testes

| Suíte | Cenários Cobertos | Casos |
|---|---|:---:|
| `login.spec.cy.js` | Login com sucesso, falha por e-mail inválido, falha por usuário inexistente | 3 |
| `CreateNewHero.cy.js` | Criar novo card de herói, dar like, deletar card | 3 |
| `HomePage.spec.cy.js` | Exibir lista de heróis após login autenticado | 1 |
| `Permission.spec.cy.js` | Usuário comum não visualiza botões de criar, editar e deletar | 1 |

**Total: 8 casos de teste · 4 suítes · JavaScript**

---

## Arquitetura — Page Object Model

A suíte usa o padrão POM para desacoplar as interações com a UI da lógica de asserção:

```
cypress/
├── e2e/                          # Suítes de teste
│   ├── login.spec.cy.js
│   ├── CreateNewHero.cy.js
│   ├── HomePage.spec.cy.js
│   └── Permission.spec.cy.js
├── Pages/                        # Page Objects
│   ├── HomePage.js               # Ações e asserções da página principal
│   ├── CreateHeroPage.js         # Ações de criação, like e exclusão de heróis
│   └── modalLoginPage.js         # Ações do modal de login
└── fixtures/
    ├── userData.json             # Dados de usuários (válido, inválido, restrito)
    └── HeroData.json             # Dados para criação de heróis
```

---

## Como Executar

### Pré-requisitos

- Node.js 18+
- npm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/patrickzrodrigues/cypress-Test-cy.Heros.git
cd cypress-Test-cy.Heros

# Instale as dependências
npm install

# Configure o banco de dados
npm run setup
```

### Iniciando a Aplicação

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

### Rodando os Testes

```bash
# Modo interativo — abre o Cypress Test Runner
npx cypress open

# Modo headless — executa todos os testes no terminal
npx cypress run

# Executar uma suíte específica
npx cypress run --spec 'cypress/e2e/login.spec.cy.js'
```

---

## Habilidades Demonstradas

- Automação E2E com Cypress em aplicação full-stack real
- Implementação do padrão Page Object Model (POM)
- Separação de dados de teste via fixtures JSON
- Testes de controle de acesso por perfil de usuário
- Organização de suítes por módulo de negócio

---

Desenvolvido por **Patrick Zachett Rodrigues** · [GitHub](https://github.com/patrickzrodrigues)
