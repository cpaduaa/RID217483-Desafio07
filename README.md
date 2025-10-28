**Desafio 07 - API REST com NestJS, TypeORM e JWT**

API RESTful desenvolvida com NestJS para gerenciamento de usuários com autenticação JWT.

### Funcionalidades Implementadas

✅ **Etapa 01:** Configuração do projeto e banco de dados MySQL
✅ **Etapa 02:** Entidade User com TypeORM
✅ **Etapa 03:** CRUD completo de usuários com bcrypt
✅ **Etapa 04:** Autenticação JWT com Passport

### Tecnologias Utilizadas

- **NestJS** 11.0.1
- **TypeORM** 0.3.27 com MySQL
- **JWT** para autenticação
- **Bcrypt** para criptografia de senhas
- **Passport** para estratégia de autenticação

## Project setup

```bash
$ npm install
```

### Configuração do Banco de Dados

Crie o banco de dados MySQL:
```sql
CREATE DATABASE rid217483_desafio07;
```

Verifique as credenciais em `src/app.module.ts` e ajuste conforme necessário.

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

### Endpoints Disponíveis

- `POST /auth/login` - Login e obtenção de token JWT
- `POST /user` - Criar novo usuário (público)
- `GET /user` - Listar todos os usuários (🔒 protegida)
- `GET /user/:id` - Buscar usuário por ID (🔒 protegida)
- `PUT /user/:id` - Atualizar usuário (🔒 protegida)
- `DELETE /user/:id` - Remover usuário (🔒 protegida)

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## 📖 Documentação da API
Veja abaixo os principais endpoints:

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado
- MySQL instalado e rodando
- Banco de dados `rid217483_desafio07` criado

### Instalação
```bash
npm install
```

### Configuração do Banco de Dados
Verifique as credenciais do MySQL em `src/app.module.ts`:
```typescript
username: 'root',
password: '',
database: 'rid217483_desafio07'
```

### Executar a Aplicação
```bash
# Desenvolvimento (recomendado)
npm run start:dev

# Produção
npm run start:prod
```

A aplicação estará rodando em: `http://localhost:3000`

---

## 🔐 Endpoints da API

### **Autenticação**

#### POST /auth/login
Realiza login e retorna token JWT.

**Body:**
```json
{
  "username": "johndoe",
  "password": "senha123"
}
```

**Resposta:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

---

### **Usuários**

#### POST /user
Criar novo usuário (não requer autenticação).

**Body:**
```json
{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "senha123"
}
```

**Resposta:** `201 Created`
```json
{
  "id": 1,
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "$2b$10$..."
}
```

---

#### GET /user
Listar todos os usuários (🔒 **requer autenticação**).

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "password": "$2b$10$..."
  }
]
```

---

#### GET /user/:id
Buscar usuário por ID (🔒 **requer autenticação**).

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta:**
```json
{
  "id": 1,
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "$2b$10$..."
}
```

---

#### PUT /user/:id
Atualizar usuário (🔒 **requer autenticação**).

**Headers:**
```
Authorization: Bearer {token}
```

**Body (todos os campos são opcionais):**
```json
{
  "name": "John Updated",
  "email": "john.updated@example.com"
}
```

**Resposta:**
```json
{
  "id": 1,
  "name": "John Updated",
  "username": "johndoe",
  "email": "john.updated@example.com",
  "password": "$2b$10$..."
}
```

---

#### DELETE /user/:id
Remover usuário (🔒 **requer autenticação**).

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta:** `204 No Content`

---

## 🧪 Como Testar com cURL

### 1. Criar um usuário
```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "password": "senha123"
  }'
```

### 2. Fazer login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "senha123"
  }'
```

**Copie o `access_token` da resposta!**

### 3. Listar usuários (com token)
```bash
curl -X GET http://localhost:3000/user \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

### 4. Buscar usuário específico
```bash
curl -X GET http://localhost:3000/user/1 \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

### 5. Atualizar usuário
```bash
curl -X PUT http://localhost:3000/user/1 \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated"
  }'
```

### 6. Deletar usuário
```bash
curl -X DELETE http://localhost:3000/user/1 \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

---

## 🔍 Testar com Postman/Insomnia

1. **Criar usuário:** POST `http://localhost:3000/user` com body JSON
2. **Login:** POST `http://localhost:3000/auth/login` com body JSON
3. **Copiar o token** da resposta
4. **Nas requisições protegidas:** Adicionar header `Authorization: Bearer {token}`

---

## ✅ Funcionalidades Implementadas

- ✅ **Etapa 01:** Configuração do projeto e banco de dados
- ✅ **Etapa 02:** Entidade User e repositório TypeORM
- ✅ **Etapa 03:** CRUD completo de usuários com bcrypt
- ✅ **Etapa 04:** Autenticação JWT com Passport
- ✅ **Proteção de rotas** com JWT Guard
- ✅ **Validação de credenciais** com bcrypt
- ✅ **Token com expiração** (24 horas)

---

## 🔒 Segurança

- Senhas são **criptografadas** com bcrypt (salt rounds: 10)
- Tokens JWT expiram em **24 horas**
- Rotas de leitura, atualização e deleção são **protegidas** por JWT
- Validação de username e email **únicos** no banco de dados

---

## 📝 Estrutura do Projeto

```
src/
├── auth/
│   ├── dto/
│   │   └── login.dto.ts
│   ├── strategies/
│   │   └── jwt.strategy.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── user/
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   └── update-user.dto.ts
│   ├── entities/
│   │   └── user.entity.ts
│   ├── user.controller.ts
│   ├── user.service.ts
│   └── user.module.ts
├── app.module.ts
└── main.ts
```
