# 💇 Wilson Hair - Sistema de Gestão de Beleza (Full-Stack SaaS)

## Versão 4.0 - Arquitetura Profissional

Sistema completo de gestão para salões de beleza com identidade visual premium em preto e dourado. Arquitetura full-stack moderna com **Vite + React** no frontend e **FastAPI + MySQL** no backend.

---

## 🎨 Identidade Visual Premium

- **Fundo Principal:** Preto Profundo (#000000)
- **Botões e Destaques:** Amarelo Vibrante (#FFD700)
- **Detalhes de Luxo:** Dourado (#D4AF37)
- **Tipografia:** Playfair Display (títulos) + Inter (corpo)
- **Design:** Minimalista, sofisticado e alto contraste

---

## 📁 Estrutura do Projeto

```
wilson-hair/
├── frontend/                 # Aplicação React + Vite
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── services/        # API client (Axios)
│   │   ├── types/           # TypeScript types
│   │   ├── styles/          # CSS global e modules
│   │   ├── App.tsx          # Componente raiz
│   │   └── main.tsx         # Entry point
│   ├── index.html
│   ├── vite.config.ts
│   ├── package.json
│   └── README.md
│
├── backend/                  # API FastAPI + MySQL
│   ├── routers/             # Endpoints da API
│   ├── main.py              # App FastAPI
│   ├── database.py          # Configuração DB
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── auth.py              # Autenticação JWT
│   ├── schema.sql           # Schema MySQL
│   ├── requirements.txt
│   └── README.md
│
└── README.md                 # Este arquivo
```

---

## 🚀 Quick Start

### Pré-requisitos

- **Node.js** 18+
- **Python** 3.10+
- **MySQL** 8.0+

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/wilson-hair.git
cd wilson-hair
```

### 2. Configurar Backend

```bash
# Entrar na pasta do backend
cd backend

# Instalar dependências Python
pip install -r requirements.txt

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Criar banco de dados MySQL
mysql -u root -p < schema.sql

# Executar servidor FastAPI
python main.py
```

O backend estará rodando em `http://localhost:8000`

### 3. Configurar Frontend

```bash
# Entrar na pasta do frontend
cd frontend

# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev
```

O frontend estará rodando em `http://localhost:3000`

---

## 🌟 Funcionalidades Completas

### 🏠 Área Pública

- **Landing Page Premium** - Hero section com identidade visual sofisticada
- **Catálogo de Produtos** - E-commerce estilo Amazon
- **Fluxo de Agendamento** - 4 etapas com barra de progresso dourada
- **Carrinho de Compras** - Sistema completo com checkout
- **Assistente Virtual WhatsApp** - FAB (Floating Action Button)

### 👤 Área do Cliente

- **Meus Agendamentos** - Visualizar e gerenciar agendamentos
- **Meus Pedidos** - Histórico de compras e status
- **Perfil** - Editar dados pessoais
- **Dashboard Personalizado** - Visão geral das atividades

### 💼 Painel do Profissional

- **Agenda Diária** - Compromissos do dia
- **Registro de Vendas** - Registrar serviços e produtos vendidos
- **Cálculo de Comissões** - Visualizar comissões (45% padrão)
- **Estatísticas** - Receita e atendimentos

### 🔐 Painel Administrativo

- **Dashboard Gerencial** - Gráficos de lucro e performance
- **Gestão de Estoque** - Controle completo de produtos
- **Alertas de Reposição** - Produtos com estoque baixo
- **Cálculo de Comissões** - Comissões de todos os profissionais
- **Módulo de Marketing** - Campanhas e engajamento
- **Relatórios Financeiros** - Análise de receita

---

## 🔧 Tecnologias Utilizadas

### Frontend

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| React | 18.3.1 | Biblioteca UI |
| Vite | 6.0.5 | Build tool |
| TypeScript | 5.7.2 | Type safety |
| React Router | 7.11.0 | Navegação SPA |
| Tailwind CSS | 4.0.0 | Estilização |
| Axios | 1.7.9 | HTTP client |
| Radix UI | Latest | Componentes acessíveis |
| Recharts | 2.15.0 | Gráficos |
| Sonner | 2.0.3 | Notificações |

### Backend

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| FastAPI | 0.115.6 | Framework web |
| SQLAlchemy | 2.0.36 | ORM |
| MySQL | 8.0+ | Banco de dados |
| Pydantic | 2.10.5 | Validação |
| python-jose | 3.3.0 | JWT |
| passlib | 1.7.4 | Hash de senhas |
| Uvicorn | 0.34.0 | Servidor ASGI |

---

## 📊 Modelo de Dados

### Entidades Principais

```
Users (Usuários)
├── Admin
├── Professional
└── Client

Services (Serviços do Salão)
├── Corte Premium
├── Coloração
├── Tratamento
└── Barba Premium

Products (Produtos para Venda)
├── Shampoo Premium Gold
├── Condicionador Luxury
├── Máscara Hidratação
└── Óleo Reparador

Appointments (Agendamentos)
Orders (Pedidos E-commerce)
Sales (Vendas dos Profissionais)
Marketing Campaigns
```

---

## 🔐 Autenticação e Segurança

- **JWT (JSON Web Tokens)** para autenticação
- **Bcrypt** para hash de senhas
- **Role-based Access Control (RBAC)**
- **CORS** configurado
- **HTTPS** ready (produção)

### Usuários de Teste

| Email | Senha | Tipo |
|-------|-------|------|
| admin@wilsonhair.com | senha123 | Admin |
| ana@wilsonhair.com | senha123 | Professional |
| maria@exemplo.com | senha123 | Client |

---

## 📱 Mobile-First & Responsivo

O sistema foi desenvolvido com abordagem **mobile-first** e é totalmente responsivo:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

---

## 🆕 Changelog das Versões

### V4 - Reestruturação Full-Stack (Atual)

#### ✨ Adicionado
- 🏗️ Arquitetura profissional com separação frontend/backend
- ⚡ Vite como build tool para performance máxima
- 🐍 Backend completo em FastAPI com Python
- 🗄️ Banco de dados MySQL com schema otimizado
- 🔌 API RESTful completa com documentação Swagger
- 🎨 CSS Modules para escopo isolado de estilos
- 📦 Serviço API centralizado com Axios
- 🔐 Autenticação JWT robusta
- 📊 Models SQLAlchemy com relationships
- ✅ Validação Pydantic em todos endpoints
- 🚀 Proxy de desenvolvimento configurado

#### 🔄 Modificado
- Reorganização completa da estrutura de pastas
- Importações usando path aliases (@components, @services)
- Configuração de build para produção
- Separação de concerns (frontend/backend)

### V3 - Navegação Fluida

- 🏠 Botão "Voltar para Home" em painéis
- 👤 Menu de perfil dropdown na Home
- 🔄 Navegação sem perder autenticação
- ✨ Header dinâmico baseado no estado de login

### V2 - E-commerce e Área do Cliente

- 🛒 Sistema completo de carrinho e checkout
- 📦 Área do cliente com agendamentos e pedidos
- 💬 Assistente virtual WhatsApp (FAB)
- 🔒 Bloqueios de autenticação em fluxos críticos

### V1 - Base do Sistema

- ✨ Painéis completos (Admin, Professional, Client)
- 🔐 Sistema de autenticação
- 📦 Catálogo de produtos
- 📊 Dashboard administrativo
- 💰 Cálculo de comissões

---

## 🎯 Endpoints da API

### Documentação Interativa

Acesse a documentação interativa em:
- **Swagger UI**: `http://localhost:8000/api/docs`
- **ReDoc**: `http://localhost:8000/api/redoc`

### Principais Rotas

```
POST   /api/auth/login         # Login
POST   /api/auth/register      # Cadastro
GET    /api/auth/me            # Perfil

GET    /api/appointments       # Listar agendamentos
POST   /api/appointments       # Criar agendamento
PATCH  /api/appointments/{id}/cancel

GET    /api/products           # Catálogo
POST   /api/products           # Criar produto (admin)

POST   /api/orders             # Criar pedido
GET    /api/orders/client/{id} # Pedidos do cliente

GET    /api/admin/dashboard    # Stats do dashboard
GET    /api/admin/revenue      # Dados de receita
```

---

## 🚀 Deploy em Produção

### Frontend (Vercel/Netlify)

```bash
cd frontend
npm run build
# Deploy pasta dist/
```

### Backend (Railway/Render/AWS)

```bash
cd backend
# Configurar variáveis de ambiente
# Deploy com Dockerfile ou requirements.txt
```

---

## 📄 Licença

Este projeto é proprietário da **Wilson Hair**. Todos os direitos reservados.

---

## 👨‍💻 Desenvolvedor

**Wilson Gonçalves de Oliveira**  
Endereço: Generalíssimo Deodoro, 1332, Nazaré  
Email: admin@wilsonhair.com

---

## 📞 Suporte

Para dúvidas ou suporte:
- **Email**: admin@wilsonhair.com
- **WhatsApp**: Botão FAB no site

---

**Wilson Hair V4** - Excelência e Sofisticação em Gestão de Beleza 💇✨

*Sistema desenvolvido com ❤️ e tecnologias de ponta*
