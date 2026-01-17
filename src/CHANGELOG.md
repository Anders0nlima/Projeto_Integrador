# 📝 Changelog - Wilson Hair

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

---

## [4.0.0] - 2024-01-16

### 🎉 MAJOR RELEASE - Reestruturação Full-Stack

Esta versão marca uma transformação completa do sistema de um monolito frontend para uma arquitetura full-stack profissional.

### ✨ Adicionado

#### Frontend
- Vite como build tool para performance ultra-rápida
- CSS Modules para escopo isolado de estilos
- Path aliases (@components, @services, @types, @hooks)
- Serviço API centralizado com Axios (`/frontend/src/services/api.ts`)
- TypeScript interfaces e types em `/frontend/src/types/`
- Arquivo de configuração `vite.config.ts` com proxy para backend
- Configuração de ambiente `.env.example`
- Scripts npm otimizados (dev, build, preview)

#### Backend
- API RESTful completa em FastAPI
- SQLAlchemy ORM com models para todas as entidades
- Pydantic schemas para validação de dados
- Autenticação JWT com python-jose
- Hash de senhas com bcrypt
- Sistema de roles (admin, professional, client)
- Routers organizados por feature:
  - `/routers/auth.py` - Autenticação
  - `/routers/appointments.py` - Agendamentos
  - `/routers/products.py` - (planejado)
  - `/routers/orders.py` - (planejado)
  - `/routers/admin.py` - (planejado)
- Connection pooling para MySQL (10 conexões, max 20)
- Middleware CORS configurado
- Documentação automática Swagger e ReDoc

#### Database
- Schema MySQL completo (`schema.sql`)
- 9 tabelas principais:
  - users
  - services
  - appointments
  - products
  - orders
  - order_items
  - sales
  - sale_items
  - marketing_campaigns
- Indexes compostos para performance
- Views materializadas para analytics
- Seed data com usuários de teste
- Foreign keys com integridade referencial
- Timestamps automáticos (created_at, updated_at)

#### Documentação
- `/README.md` - Documentação principal completa
- `/DEVELOPMENT.md` - Guia de desenvolvimento
- `/MIGRATION_GUIDE.md` - Guia de migração V3→V4
- `/ARCHITECTURE.md` - Arquitetura do sistema
- `/API_REFERENCE.md` - Referência completa da API
- `/frontend/README.md` - Documentação do frontend
- `/backend/README.md` - Documentação do backend
- `.gitignore` - Regras Git para frontend e backend
- `start.sh` - Script de inicialização rápida

### 🔄 Modificado

- Estrutura de pastas completamente reorganizada
- Importações React usando path aliases
- React Router atualizado para v7 (package `react-router`)
- Separação completa de frontend e backend
- Dados mockados substituídos por API real
- Autenticação migrada para JWT
- Estado global otimizado (Context API)

### 🗑️ Removido

- Dados mockados inline nos componentes
- Simulação de autenticação com localStorage simples
- Dependência `react-router-dom` (substituído por `react-router`)

### 🔐 Segurança

- JWT com SECRET_KEY configurável
- Senhas hasheadas com bcrypt (12 rounds)
- CORS restrito a origens específicas
- Validação de entrada com Pydantic
- Rate limiting (planejado)
- HTTPS ready para produção

### 📊 Performance

- Vite HMR (Hot Module Replacement)
- Tree shaking automático
- Code splitting por rotas
- Connection pooling MySQL
- Indexes otimizados
- Lazy loading de componentes (futuro)

---

## [3.0.0] - 2024-01-14

### 🎯 Navegação Fluida

### ✨ Adicionado

- Componente `UserProfileMenu` com dropdown elegante
- Botão "Voltar para Home" em todos os painéis (Admin, Professional, Client)
- Menu de perfil no header da Home Page
- Avatar com iniciais do usuário
- Opção "Acessar meu Painel" no dropdown
- Separação clara entre "Voltar" e "Sair da Conta"

### 🔄 Modificado

- Header da Home Page agora é dinâmico (Login vs Perfil)
- Botão "Sair/Logout" substituído por "Voltar para Home" nos painéis
- Navegação mantém sessão ativa ao voltar para Home
- UX melhorada com feedback visual do estado de autenticação

### 🐛 Corrigido

- Warnings do React sobre refs em componentes Dialog
- Implementado `React.forwardRef` em DialogOverlay e DialogContent
- Adicionado `DialogDescription` em todos os modais
- Configurado `displayName` para componentes Radix UI

---

## [2.0.0] - 2024-01-12

### 🛒 E-commerce e Área do Cliente

### ✨ Adicionado

#### E-commerce
- Sistema completo de carrinho de compras (`CartDrawer`)
- Checkout em 4 etapas (Carrinho → Endereço → Pagamento → Confirmação)
- 4 formas de pagamento (Cartão Crédito/Débito, PIX, Dinheiro)
- Cálculo automático de totais e subtotais
- Badge com contador de itens no carrinho
- Validação de formulários de checkout

#### Área do Cliente
- Dashboard completo do cliente (`ClientDashboard`)
- Componente `MyAppointments` com:
  - Tabs de Próximos e Histórico
  - Funcionalidade de cancelamento
  - Status visuais com badges
- Componente `MyOrders` para pedidos
- Componente `MyProfile` para edição de dados

#### UX/UI
- Assistente Virtual WhatsApp como FAB (Floating Action Button)
- Tela de sucesso interna para agendamentos
- Modais de confirmação para ações críticas
- Loading states e feedback visual

### 🔄 Modificado

- Fluxo de agendamento agora exige autenticação obrigatória
- Bloqueio no BookingFlow para usuários não autenticados
- Cadastro simplificado (removido opção B2B)
- ProductCatalog integrado ao carrinho global
- Context API expandido para gerenciar carrinho

### 🗑️ Removido

- Opção "Quero cadastrar meu Salão" do signup
- Redirecionamento para WhatsApp após agendamento
- Fluxo B2B de cadastro

---

## [1.0.0] - 2024-01-10

### 🎉 Lançamento Inicial

### ✨ Adicionado

#### Core
- Sistema base de autenticação universal
- Context API para gestão de estado global
- Roteamento com React Router v7
- Identidade visual premium (Preto, Dourado, Amarelo)

#### Painéis
- **AdminDashboard** completo com:
  - Dashboard Overview (gráficos de lucro)
  - Inventory Management (gestão de estoque)
  - Commissions Calculator (cálculo de comissões)
  - Marketing Module (campanhas)
- **ProfessionalDashboard** com:
  - Agenda diária de atendimentos
  - Registro de vendas (serviços + produtos)
  - Cálculo de comissões (45% padrão)
- **ClientDashboard** básico

#### Funcionalidades Públicas
- Landing Page premium (`HomePage`)
- Fluxo de agendamento em 4 etapas com barra de progresso
- Catálogo de produtos estilo Amazon
- Sistema de login/signup

#### Componentes UI
- Biblioteca completa de componentes Radix UI:
  - Button, Card, Badge, Input, Select
  - Dialog, Tabs, Table
  - Toast notifications (Sonner)
- Componentes customizados com Tailwind CSS
- Design system coeso e escalável

#### Dados
- Mock data completo para:
  - Produtos (8 produtos premium)
  - Serviços (7 serviços)
  - Agendamentos (exemplos)
  - Vendas e comissões
- Usuários de teste para cada role

### 🎨 Design

- Tipografia: Playfair Display (títulos) + Inter (corpo)
- Paleta de cores premium:
  - Primary: #FFD700 (Amarelo vibrante)
  - Secondary: #D4AF37 (Dourado)
  - Background: #000000 (Preto profundo)
- Design minimalista e sofisticado
- Mobile-first e responsivo

---

## [Roadmap]

### Versão 4.1 (Planejado)

- [ ] Implementar todos os endpoints faltantes no backend
- [ ] Adicionar testes automatizados (Jest, Pytest)
- [ ] Implementar upload de imagens de produtos
- [ ] Adicionar filtros avançados no catálogo
- [ ] Implementar busca full-text

### Versão 4.2 (Planejado)

- [ ] Sistema de notificações em tempo real (WebSockets)
- [ ] Dashboard com gráficos interativos (Recharts)
- [ ] Exportação de relatórios (PDF, Excel)
- [ ] Módulo de fidelidade/cashback
- [ ] Integração com gateway de pagamento

### Versão 5.0 (Futuro)

- [ ] PWA (Progressive Web App)
- [ ] Mobile apps (React Native)
- [ ] Multi-tenancy (múltiplos salões)
- [ ] API GraphQL
- [ ] Microserviços

---

## Tipos de Mudanças

- **Adicionado** - para novas funcionalidades
- **Modificado** - para mudanças em funcionalidades existentes
- **Deprecated** - para funcionalidades que serão removidas
- **Removido** - para funcionalidades removidas
- **Corrigido** - para correção de bugs
- **Segurança** - para vulnerabilidades

---

[4.0.0]: https://github.com/seu-usuario/wilson-hair/compare/v3.0.0...v4.0.0
[3.0.0]: https://github.com/seu-usuario/wilson-hair/compare/v2.0.0...v3.0.0
[2.0.0]: https://github.com/seu-usuario/wilson-hair/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/seu-usuario/wilson-hair/releases/tag/v1.0.0
