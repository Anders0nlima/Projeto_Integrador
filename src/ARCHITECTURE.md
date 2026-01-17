# 🏗️ Wilson Hair - Arquitetura do Sistema V4

## Visão Geral

O Wilson Hair V4 segue uma arquitetura **full-stack moderna** com separação clara entre frontend e backend, utilizando as melhores práticas de desenvolvimento web.

---

## 📊 Diagrama de Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                              │
│                    (Browser / Mobile)                       │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           │ HTTPS
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (Vite + React)                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Components  │  │   Services   │  │    Hooks     │      │
│  │   (React)    │  │   (Axios)    │  │  (Custom)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │             │
│         └──────────────────┴──────────────────┘             │
│                           │                                 │
│                    React Router                             │
│                           │                                 │
└───────────────────────────┼─────────────────────────────────┘
                            │
                            │ HTTP/REST
                            │ JWT Auth
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (FastAPI)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Routers    │  │    Auth      │  │   Schemas    │      │
│  │  (Endpoints) │  │    (JWT)     │  │  (Pydantic)  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │             │
│         └──────────────────┴──────────────────┘             │
│                           │                                 │
│                    SQLAlchemy ORM                           │
│                           │                                 │
└───────────────────────────┼─────────────────────────────────┘
                            │
                            │ SQL
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE (MySQL)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Users     │  │ Appointments │  │   Products   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Services   │  │    Orders    │  │    Sales     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Camadas da Aplicação

### 1. **Camada de Apresentação** (Frontend)

**Tecnologia:** React 18 + Vite + TypeScript

**Responsabilidades:**
- Renderização da interface do usuário
- Gestão de estado local (useState, useContext)
- Navegação entre páginas (React Router)
- Comunicação com API via Axios
- Validação de formulários no client-side

**Estrutura:**
```
frontend/src/
├── components/     # Componentes React organizados por feature
├── services/       # Cliente HTTP (Axios) - comunicação com backend
├── hooks/          # Custom hooks reutilizáveis
├── types/          # TypeScript interfaces e types
├── utils/          # Funções utilitárias
└── styles/         # CSS global e modules
```

**Fluxo de Dados:**
```
User Interaction → Component → Service (API Call) → Backend
                      ↓
                State Update → Re-render
```

---

### 2. **Camada de API** (Backend)

**Tecnologia:** FastAPI + Python 3.10+

**Responsabilidades:**
- Validação de requisições (Pydantic)
- Autenticação e autorização (JWT)
- Lógica de negócio
- Acesso ao banco de dados (SQLAlchemy)
- Serialização de dados

**Estrutura:**
```
backend/
├── routers/        # Endpoints REST organizados por recurso
├── models.py       # ORM models (estrutura do BD)
├── schemas.py      # Schemas Pydantic (validação)
├── auth.py         # Autenticação JWT
├── database.py     # Configuração SQLAlchemy
└── main.py         # App FastAPI principal
```

**Fluxo de Requisição:**
```
HTTP Request → Router → Auth Middleware → Business Logic
                                   ↓
                              Database Query
                                   ↓
                            Response Schema → JSON
```

---

### 3. **Camada de Dados** (Database)

**Tecnologia:** MySQL 8.0+

**Responsabilidades:**
- Armazenamento persistente
- Integridade referencial
- Indexação para performance
- Views para analytics

**Principais Tabelas:**
```
users               # Usuários (admin, professional, client)
services            # Serviços oferecidos pelo salão
appointments        # Agendamentos de clientes
products            # Produtos para venda
orders              # Pedidos do e-commerce
order_items         # Itens dos pedidos
sales               # Vendas dos profissionais
sale_items          # Produtos vendidos nas vendas
marketing_campaigns # Campanhas de marketing
```

---

## 🔐 Segurança

### Autenticação JWT

```
Login Request → Backend validates credentials
                     ↓
              Generate JWT Token (expires in 30min)
                     ↓
              Return token to Frontend
                     ↓
        Frontend stores token in localStorage
                     ↓
     All subsequent requests include token in header:
             Authorization: Bearer {token}
```

### Níveis de Acesso (RBAC)

| Role | Permissões |
|------|------------|
| **Client** | Ver seus próprios agendamentos e pedidos |
| **Professional** | Ver sua agenda, registrar vendas |
| **Admin** | Acesso total ao sistema |

**Implementação:**

```python
# Backend - Decorator para proteger endpoints
@router.get("/admin/dashboard")
async def get_dashboard(current_user: User = Depends(require_admin)):
    # Apenas admins podem acessar
    pass
```

---

## 🔄 Fluxo de Comunicação

### Exemplo: Criar Agendamento

**1. Frontend (React)**
```typescript
// Component
const handleBooking = async (data: AppointmentData) => {
  try {
    const appointment = await appointmentsService.create(data);
    toast.success('Agendamento criado!');
  } catch (error) {
    toast.error('Erro ao criar agendamento');
  }
};

// Service (api.ts)
export const appointmentsService = {
  create: async (data: Appointment) => {
    const response = await api.post('/appointments', data);
    return response.data;
  }
};
```

**2. Backend (FastAPI)**
```python
# Router
@router.post("/appointments", response_model=AppointmentResponse)
def create_appointment(
    data: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Validação automática via Pydantic
    new_appointment = Appointment(
        client_id=current_user.id,
        **data.model_dump()
    )
    db.add(new_appointment)
    db.commit()
    db.refresh(new_appointment)
    return new_appointment
```

**3. Database (MySQL)**
```sql
INSERT INTO appointments (
    client_id, professional_id, service_id,
    date, time, status, created_at
) VALUES (1, 2, 3, '2024-01-20', '14:00', 'pending', NOW());
```

---

## 📦 Gerenciamento de Estado

### Frontend State Management

**Local State (useState)**
- Estado de componentes individuais
- Formulários

**Global State (Context API)**
- Autenticação (userRole, isAuthenticated)
- Carrinho de compras
- Dados do usuário

```typescript
// App.tsx
const AppContext = createContext<AppContextType>();

function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  return (
    <AppContext.Provider value={{ userRole, cart, ... }}>
      <BrowserRouter>
        <Routes>...</Routes>
      </BrowserRouter>
    </AppContext.Provider>
  );
}
```

---

## 🚀 Performance e Otimizações

### Frontend

- **Code Splitting**: React.lazy() para rotas
- **Vite HMR**: Hot Module Replacement ultra-rápido
- **CSS Modules**: Escopo isolado, sem conflitos
- **Tree Shaking**: Eliminação de código não usado
- **Lazy Loading**: Imagens e componentes sob demanda

### Backend

- **Connection Pooling**: Pool de 10 conexões (max 20)
- **Indexes**: Indexes otimizados em queries frequentes
- **Async/Await**: Operações assíncronas onde possível
- **Pydantic**: Validação rápida com C bindings
- **Caching**: (futuro) Redis para cache de queries

### Database

- **Indexes Compostos**: Para queries comuns
- **Views Materializadas**: Analytics pré-calculados
- **Foreign Keys**: Integridade referencial
- **InnoDB Engine**: Transações ACID

---

## 🔌 APIs e Integrações

### RESTful API Endpoints

**Padrão de URL:**
```
/api/{resource}/{action}
```

**Métodos HTTP:**
- `GET` - Buscar dados
- `POST` - Criar novo recurso
- `PUT` - Atualizar completamente
- `PATCH` - Atualizar parcialmente
- `DELETE` - Remover recurso

**Exemplo:**
```
GET    /api/products          # Listar todos
GET    /api/products/123      # Buscar por ID
POST   /api/products          # Criar novo
PUT    /api/products/123      # Atualizar
DELETE /api/products/123      # Deletar
```

### Documentação Automática

FastAPI gera documentação automática em:
- **Swagger UI**: `/api/docs`
- **ReDoc**: `/api/redoc`
- **OpenAPI JSON**: `/api/openapi.json`

---

## 🧪 Testabilidade

### Frontend Tests

```typescript
// Component.test.tsx
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

test('renders button', () => {
  render(<MyComponent />);
  const button = screen.getByRole('button');
  expect(button).toBeInTheDocument();
});
```

### Backend Tests

```python
# test_api.py
from fastapi.testclient import TestClient

def test_create_appointment():
    response = client.post("/api/appointments", json={
        "service_id": 1,
        "date": "2024-01-20",
        "time": "14:00"
    })
    assert response.status_code == 201
```

---

## 📈 Escalabilidade

### Horizontal Scaling

**Frontend:**
- CDN para assets estáticos
- Multiple servers atrás de load balancer

**Backend:**
- Stateless API (JWT)
- Múltiplas instâncias do FastAPI
- Load balancer (Nginx, AWS ALB)

**Database:**
- Read replicas para queries de leitura
- Master-slave replication
- Sharding por tenant (futuro)

### Vertical Scaling

- Aumentar recursos do servidor
- Otimizar queries SQL
- Adicionar Redis cache

---

## 🔮 Futuras Melhorias

### Curto Prazo
- [ ] Testes automatizados (Jest, Pytest)
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Logs estruturados (Pino, Loguru)
- [ ] Monitoramento (Sentry, DataDog)

### Médio Prazo
- [ ] Cache com Redis
- [ ] WebSockets para notificações real-time
- [ ] PWA (Progressive Web App)
- [ ] Internacionalização (i18n)

### Longo Prazo
- [ ] Microserviços
- [ ] Event-driven architecture
- [ ] GraphQL API
- [ ] Mobile apps (React Native)

---

**Wilson Hair V4** - Arquitetura de Excelência 🏗️✨
