# 🔄 Wilson Hair - Guia de Migração V3 → V4

Este guia ajuda desenvolvedores a entender as mudanças da **Versão 3** para a **Versão 4** e como migrar código existente.

---

## 📋 Principais Mudanças

### 1. **Estrutura de Pastas Reorganizada**

**Antes (V3):**
```
wilson-hair/
├── App.tsx
├── components/
├── styles/
└── index.tsx
```

**Depois (V4):**
```
wilson-hair/
├── frontend/          # Todo código React
│   └── src/
│       ├── components/
│       ├── services/  # NOVO: API clients
│       └── App.tsx
└── backend/           # NOVO: API Python
    ├── main.py
    ├── routers/
    └── models.py
```

---

## 🔧 Mudanças no Frontend

### Importações de Componentes

**Antes:**
```typescript
import { Button } from './components/ui/button';
import HomePage from './components/home/HomePage';
```

**Depois:**
```typescript
import { Button } from '@components/ui/button';
import HomePage from '@components/home/HomePage';
```

**Por quê?** Path aliases (`@components`, `@services`) facilitam imports e evitam `../../..`

---

### React Router

**Antes (react-router-dom):**
```typescript
import { BrowserRouter, Routes } from 'react-router-dom';
```

**Depois (react-router):**
```typescript
import { BrowserRouter, Routes } from 'react-router';
```

**Por quê?** React Router v7 consolidou packages

---

### CSS

**Antes (CSS Global):**
```tsx
// Component.tsx
<div className="container">
  <h1 className="title">Título</h1>
</div>
```

**Depois (CSS Modules - Opcional):**
```tsx
// Component.tsx
import styles from './Component.module.css';

<div className={styles.container}>
  <h1 className={styles.title}>Título</h1>
</div>
```

**Quando usar?**
- CSS Modules: componentes com estilos específicos
- Tailwind: componentes reutilizáveis com utility classes
- CSS Global: estilos base e variáveis

---

### Chamadas de API

**Antes (Mock Data):**
```typescript
// Dentro do componente
const [products, setProducts] = useState([
  { id: 1, name: 'Produto 1', price: 89.90 },
  { id: 2, name: 'Produto 2', price: 79.90 },
]);
```

**Depois (API Real):**
```typescript
import { productsService } from '@services/api';

const [products, setProducts] = useState([]);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const data = await productsService.getAll();
      setProducts(data);
    } catch (error) {
      console.error('Erro:', error);
    }
  };
  fetchProducts();
}, []);
```

---

## 🐍 Novo Backend (FastAPI)

### Estrutura de um Endpoint

**Anatomia de um endpoint:**

```python
# backend/routers/products.py

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Product
from schemas import ProductResponse
from auth import get_current_active_user

router = APIRouter(prefix="/products", tags=["Products"])

@router.get("/", response_model=List[ProductResponse])
def get_products(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)  # Protegido
):
    """
    Buscar todos os produtos.
    Requer autenticação.
    """
    products = db.query(Product).offset(skip).limit(limit).all()
    return products
```

**Componentes:**
1. **Router**: Organiza endpoints por recurso
2. **Dependencies**: Injeção de dependências (DB, Auth)
3. **Schemas**: Validação automática com Pydantic
4. **Response Model**: Serialização automática

---

## 🗄️ Banco de Dados

### De Mock para MySQL

**Antes (V3 - Dados no código):**
```typescript
const appointments = [
  { id: 1, client: 'Maria', service: 'Corte', date: '2024-01-20' },
  { id: 2, client: 'João', service: 'Barba', date: '2024-01-21' },
];
```

**Depois (V4 - MySQL):**

1. **Criar tabela:**
```sql
-- schema.sql
CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    service_id INT NOT NULL,
    date DATE NOT NULL,
    FOREIGN KEY (client_id) REFERENCES users(id)
);
```

2. **Definir Model:**
```python
# models.py
class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(Integer, primary_key=True)
    client_id = Column(Integer, ForeignKey("users.id"))
    service_id = Column(Integer, ForeignKey("services.id"))
    date = Column(Date)
```

3. **Buscar do backend:**
```typescript
// Frontend
const appointments = await appointmentsService.getAll();
```

---

## 🔐 Autenticação

### Token JWT

**Fluxo Completo:**

1. **Login (Frontend → Backend):**
```typescript
// Frontend
import { authService } from '@services/api';

const handleLogin = async (email: string, password: string) => {
  try {
    const response = await authService.login({ email, password });
    // Token salvo automaticamente no localStorage
    setUser(response.user);
    navigate('/client');
  } catch (error) {
    alert('Login falhou');
  }
};
```

2. **Backend valida e retorna token:**
```python
# backend/routers/auth.py
@router.post("/login")
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == credentials.email).first()
    
    if not user or not verify_password(credentials.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token(data={"sub": user.email, "role": user.role})
    return {"access_token": token, "user": {...}}
```

3. **Requisições subsequentes incluem token:**
```typescript
// Axios interceptor (já configurado em api.ts)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## 📦 Checklist de Migração

### Para Desenvolvedores Frontend

- [ ] Mover código para `/frontend/src/`
- [ ] Atualizar imports para usar path aliases (`@components`, etc)
- [ ] Trocar `react-router-dom` por `react-router`
- [ ] Substituir dados mockados por chamadas à API
- [ ] Adicionar tratamento de erros em chamadas assíncronas
- [ ] Configurar `.env` com `VITE_API_URL`
- [ ] Testar autenticação com JWT

### Para Desenvolvedores Backend

- [ ] Criar arquivo `.env` com credenciais do MySQL
- [ ] Executar `schema.sql` para criar banco de dados
- [ ] Instalar dependências: `pip install -r requirements.txt`
- [ ] Criar seed data (usuários de teste)
- [ ] Implementar endpoints faltantes
- [ ] Testar endpoints no Swagger UI (`/api/docs`)
- [ ] Configurar CORS para frontend

### Para DevOps/Deploy

- [ ] Configurar variáveis de ambiente em produção
- [ ] Setup MySQL em servidor/cloud
- [ ] Deploy backend (Railway, Render, AWS)
- [ ] Deploy frontend (Vercel, Netlify)
- [ ] Configurar HTTPS
- [ ] Testar comunicação frontend ↔ backend

---

## 🔍 Exemplos de Migração Completos

### Exemplo 1: Migrar Componente de Produtos

**Antes (V3):**
```tsx
// ProductCatalog.tsx
export default function ProductCatalog() {
  const products = [
    { id: 1, name: 'Shampoo', price: 89.90, image: '/img1.jpg' },
    { id: 2, name: 'Condicionador', price: 79.90, image: '/img2.jpg' },
  ];

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>R$ {product.price}</p>
        </div>
      ))}
    </div>
  );
}
```

**Depois (V4):**
```tsx
// frontend/src/components/products/ProductCatalog.tsx
import { useState, useEffect } from 'react';
import { productsService } from '@services/api';
import type { Product } from '@types';

export default function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productsService.getAll();
        setProducts(data);
      } catch (err) {
        setError('Erro ao carregar produtos');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>R$ {product.price.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}
```

---

### Exemplo 2: Criar Endpoint de Agendamento

**Backend:**
```python
# backend/routers/appointments.py

@router.post("/", response_model=AppointmentResponse, status_code=201)
def create_appointment(
    data: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Validar se serviço existe
    service = db.query(Service).filter(Service.id == data.service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    # Criar agendamento
    appointment = Appointment(
        client_id=current_user.id,
        professional_id=data.professional_id,
        service_id=data.service_id,
        date=data.date,
        time=data.time,
        notes=data.notes
    )
    
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    
    return appointment
```

**Frontend:**
```typescript
// frontend/src/components/booking/BookingForm.tsx

const handleSubmit = async (formData) => {
  try {
    const appointment = await appointmentsService.create({
      professional_id: formData.professionalId,
      service_id: formData.serviceId,
      date: formData.date,
      time: formData.time,
      notes: formData.notes
    });
    
    toast.success('Agendamento criado com sucesso!');
    navigate('/client/appointments');
  } catch (error) {
    toast.error('Erro ao criar agendamento');
  }
};
```

---

## 🐛 Problemas Comuns

### "Cannot find module '@components'"

**Solução:** Verificar `tsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@components/*": ["./src/components/*"],
      "@services/*": ["./src/services/*"]
    }
  }
}
```

### "CORS policy error"

**Solução:** Configurar CORS no backend:
```python
# main.py
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### "401 Unauthorized"

**Solução:** Verificar se token está sendo enviado:
```typescript
// Verificar localStorage
console.log(localStorage.getItem('access_token'));

// Forçar novo login
authService.logout();
navigate('/login');
```

---

## 📚 Recursos Adicionais

- **FastAPI Tutorial**: https://fastapi.tiangolo.com/tutorial/
- **Vite Guide**: https://vite.dev/guide/
- **React Router v7**: https://reactrouter.com/en/main
- **SQLAlchemy Docs**: https://docs.sqlalchemy.org/

---

## 💡 Dicas de Boas Práticas

1. **Sempre use TypeScript** para type safety
2. **Valide dados no backend** com Pydantic schemas
3. **Trate erros** em todas as chamadas assíncronas
4. **Use async/await** para código mais limpo
5. **Documente seus endpoints** com docstrings
6. **Teste suas APIs** no Swagger UI
7. **Commit frequentemente** com mensagens descritivas

---

**Wilson Hair V4** - Migração Bem-Sucedida! 🚀✨
