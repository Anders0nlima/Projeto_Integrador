# 💇 Wilson Hair - Frontend (Vite + React + TypeScript)

Frontend do sistema de gestão de beleza Wilson Hair, desenvolvido com Vite, React 18, TypeScript e Tailwind CSS v4.

## 🚀 Tecnologias

- **Vite** - Build tool ultra-rápido
- **React 18** - Biblioteca UI com hooks modernos
- **TypeScript** - Type safety
- **React Router v7** - Navegação SPA
- **Tailwind CSS v4** - Estilização utility-first
- **Axios** - Cliente HTTP para comunicação com backend
- **Radix UI** - Componentes acessíveis headless
- **Lucide React** - Ícones modernos
- **Recharts** - Gráficos e visualizações
- **Sonner** - Toast notifications elegantes

## 📁 Estrutura de Pastas

```
frontend/
├── src/
│   ├── components/          # Componentes React
│   │   ├── admin/          # Dashboard administrativo
│   │   ├── auth/           # Login, Signup
│   │   ├── booking/        # Fluxo de agendamento
│   │   ├── cart/           # Carrinho de compras
│   │   ├── client/         # Painel do cliente
│   │   ├── home/           # Landing page
│   │   ├── products/       # Catálogo de produtos
│   │   ├── professional/   # Painel do profissional
│   │   ├── assistant/      # Assistente WhatsApp (FAB)
│   │   └── ui/             # Componentes reutilizáveis
│   ├── services/           # Serviços API (Axios)
│   ├── hooks/              # Custom React hooks
│   ├── types/              # TypeScript types
│   ├── utils/              # Funções utilitárias
│   ├── styles/             # CSS global e modules
│   ├── App.tsx             # Componente raiz
│   └── main.tsx            # Entry point
├── public/                 # Assets estáticos
├── index.html             # HTML template
├── vite.config.ts         # Configuração Vite
├── tsconfig.json          # Configuração TypeScript
└── package.json           # Dependências

```

## 🔧 Instalação e Execução

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn

### Instalar dependências

```bash
cd frontend
npm install
```

### Executar em desenvolvimento

```bash
npm run dev
```

O app estará disponível em `http://localhost:3000`

### Build para produção

```bash
npm run build
```

### Preview do build

```bash
npm run preview
```

## 🎨 Identidade Visual

- **Preto Profundo:** `#000000` (Fundo principal)
- **Amarelo Vibrante:** `#FFD700` (Botões e destaques)
- **Dourado:** `#D4AF37` (Detalhes de luxo)
- **Tipografia:** Playfair Display (títulos) + Inter (corpo)

## 🔌 Integração com Backend

O frontend se comunica com o backend FastAPI através do Axios configurado em `/src/services/api.ts`.

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do frontend:

```env
VITE_API_URL=http://localhost:8000/api
```

### Proxy de Desenvolvimento

O Vite está configurado para fazer proxy das requisições `/api/*` para o backend em `http://localhost:8000`.

## 📦 Serviços Disponíveis

- `authService` - Autenticação (login, register, logout)
- `appointmentsService` - Gestão de agendamentos
- `productsService` - Catálogo e estoque
- `servicesService` - Serviços do salão
- `ordersService` - Pedidos e checkout
- `adminService` - Dashboard e estatísticas
- `professionalsService` - Profissionais e agendas

## 🎯 Principais Funcionalidades

### Área Pública
- Landing page premium
- Catálogo de produtos (e-commerce)
- Fluxo de agendamento em 4 etapas
- Assistente virtual WhatsApp (FAB)

### Área do Cliente
- Meus agendamentos
- Meus pedidos
- Perfil

### Painel do Profissional
- Agenda diária
- Registro de vendas
- Comissões

### Painel Administrativo
- Dashboard com gráficos
- Gestão de estoque
- Cálculo de comissões
- Módulo de marketing

## 🔐 Autenticação

O sistema usa JWT (JSON Web Tokens) para autenticação. O token é armazenado no `localStorage` e enviado automaticamente em todas as requisições via interceptor do Axios.

## 📱 Responsividade

O sistema é **mobile-first** e totalmente responsivo para:
- Mobile (< 768px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

---

**Wilson Hair V4** - Excelência em Gestão de Beleza 💇✨
