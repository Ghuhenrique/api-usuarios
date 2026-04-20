# API de Usuários com Middleware de Autenticação

## Descrição

Projeto simples em Node.js com Express para cadastro de usuários, utilizando middleware de autenticação nas rotas protegidas.

O sistema verifica se a requisição possui o header `x-api-key` com o valor `senha123`.

Se a chave estiver incorreta ou ausente, a API retorna erro 401.

---

## Tecnologias Utilizadas

* Node.js
* Express
* Jest
* Supertest

---

## Estrutura do Projeto

```text
api/
├── middleware/
│   └── autenticar.mjs
├── tests/
│   └── usuarios.test.mjs
├── server.mjs
├── package.json
└── README.md
```

---

## Instalação

Clone ou baixe o projeto e execute:

```bash
npm install
```

---

## Executar o Servidor

```bash
node server.mjs
```

Servidor disponível em:

```text
http://localhost:3000
```

---

## Rotas da API

### Rotas Públicas

#### GET /usuarios

Retorna lista de usuários.

---

### Rotas Protegidas

Necessário enviar o header:

```text
x-api-key: senha123
```

#### POST /usuarios

Cria usuário.

#### PUT /usuarios/:id

Atualiza usuário.

#### DELETE /usuarios/:id

Remove usuário.

---

## Resposta de Erro

Se não enviar a chave correta:

```json
{
  "erros": ["Acesso nao autorizado"]
}
```

Status HTTP:

```text
401 Unauthorized
```

---

## Executar Testes Automatizados

```bash
npm test
```

---

## Objetivo do Projeto

Exercício acadêmico para prática de:

* Middleware
* Rotas HTTP
* Autenticação simples
* Testes automatizados
* Organização de projeto Node.js

---

## Autor

Gustavo Henrique Costa Pinto
