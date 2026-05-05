

# Teste Técnico - Recomendador de Produtos RD Station

Este projeto é parte do teste técnico para a vaga de desenvolvedor front-end na RD Station. A aplicação consiste em um front-end React e um backend simulado com `json-server`, e foi adaptada para suportar recomendação de produtos com base nas preferências do usuário.

https://github.com/user-attachments/assets/573b8152-eb03-431e-a06f-23182386cc95

## O que foi implementado

- Formulário de preferência do usuário com campos para:
  - Preferências
  - Funcionalidades
  - Tipo de recomendação (`SingleProduct` ou `MultipleProducts`)
- Validação do formulário antes do envio:
  - erro exibido quando nenhuma preferência/funcionalidade é selecionada
  - erro exibido quando o tipo de recomendação não é selecionado
- Lista de recomendações exibida abaixo do formulário
- Modo dark com suporte via hook `useDarkMode` e classes Tailwind `dark:`
- Serviço de recomendação modular e extensível em `frontend/src/services/recommendation.service.js`
  - `validateInput`
  - `scoreProducts`
  - `filterByScore`
  - `sortByRelevance`
  - `applyRecommendationType`
- Testes unitários consolidados para o serviço de recomendação
  - `frontend/src/services/recommendation.service.test.js`

## Tecnologias Utilizadas

- React.js
- Tailwind CSS
- json-server
- Jest / React Testing Library

## Estrutura do Projeto

- `/frontend`: aplicação React
- `/backend`: servidor REST simulado com `json-server`
- `/install.sh`: script de instalação para frontend e backend
- `/README.md`: documentação do projeto

## Como Executar

### Instalação

No diretório raiz do projeto:

```bash
yarn install
./install.sh
```

Isso instalará as dependências em `frontend` e `backend`.

### Backend

Inicie o backend com:

```bash
cd backend
npm start
```

O backend roda em `http://localhost:3001` e expõe a API de produtos.

### Frontend

Inicie o frontend com:

```bash
cd frontend
npm start
```

O frontend roda em `http://localhost:3000`.

### Rodando os testes

No diretório `frontend` execute:

Se quiser rodar todos os testes do frontend:

```bash
cd frontend
yarn test
```

## Scripts Disponíveis

Os scripts principais estão no `frontend/package.json` e no `backend/package.json`.

### Frontend

- `npm start`: inicia o front-end em modo de desenvolvimento
- `npm test`: executa os testes
- `npm run lint`: executa o ESLint
- `npm run lint:fix`: tenta corrigir problemas de lint automaticamente

### Backend

- `npm start`: inicia o `json-server` usando `backend/db.json`

## Observações

- O modo dark é controlado por um hook dedicado (`frontend/src/hooks/useDarkMode.js`).
- A lista de recomendações agora aparece abaixo do formulário e respeita o tema escuro.
- O serviço de recomendação foi organizado em funções individuais para facilitar manutenção e extensões futuras.

## Autor

Patricia do Amaral

## Licença

Este projeto está licenciado sob a [Licença MIT](LICENSE).
