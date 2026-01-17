# 🛠️ Wilson Hair - Guia de Desenvolvimento

Este documento contém todas as informações necessárias para desenvolver e manter o sistema Wilson Hair.

---

## 📋 Índice

1. [Configuração do Ambiente](#configuração-do-ambiente)
2. [Estrutura do Projeto](#estrutura-do-projeto)
3. [Desenvolvimento Frontend](#desenvolvimento-frontend)
4. [Desenvolvimento Backend](#desenvolvimento-backend)
5. [Banco de Dados](#banco-de-dados)
6. [Fluxo de Trabalho](#fluxo-de-trabalho)
7. [Testes](#testes)
8. [Deploy](#deploy)
9. [Troubleshooting](#troubleshooting)

---

## 🔧 Configuração do Ambiente

### Requisitos do Sistema

- **Node.js**: 18.0.0 ou superior
- **Python**: 3.10 ou superior
- **MySQL**: 8.0 ou superior
- **Git**: 2.30 ou superior

### Instalação Inicial

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/wilson-hair.git
cd wilson-hair

# 2. Configure o backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env

# 3. Configure o frontend
cd ../frontend
npm install

# 4. Configure o banco de dados
mysql -u root -p
CREATE DATABASE wilson_hair;
USE wilson_hair;
source ../backend/schema.sql;
```

---

## 📁 Estrutura do Projeto

### Frontend (`/frontend`)

```
frontend/
├── src/
│   ├── components/          # Componentes React organizados por feature
│   │   ├── admin/          # Dashboard administrativo
│   │   ├── auth/           # Login e Signup
│   │   ├── booking/        # Fluxo de agendamento
│   │   ├── cart/           # Carrinho de compras
│   │   ├── client/         # Painel do cliente
│   │   ├── home/           # Landing page
│   │   ├── products/       # Catálogo de produtos
│   │   ├── professional/   # Painel do profissional
│   │   ├── assistant/      # WhatsApp FAB
│   │   └── ui/             # Componentes reutilizáveis (Button, Card, etc)
│   ├── services/           # API clients com Axios
│   │   └── api.ts         # Centralizador de chamadas HTTP
│   ├── types/              # TypeScript type definitions
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Funções utilitárias
│   ├── styles/             # CSS global e modules
│   ├── App.tsx             # Componente raiz com rotas
│   └── main.tsx            # Entry point do React
```

### Backend (`/backend`)

```
backend/
├── routers/                # Endpoints organizados por feature
│   ├── auth.py            # Autenticação (login, register, profile)
│   ├── appointments.py    # CRUD de agendamentos
│   ├── products.py        # CRUD de produtos
│   ├── services.py        # CRUD de serviços
│   ├── orders.py          # CRUD de pedidos
│   └── admin.py           # Endpoints administrativos
├── main.py                # App FastAPI principal
├── database.py            # Configuração SQLAlchemy + MySQL
├── models.py              # ORM models (tabelas)
├── schemas.py             # Pydantic schemas (validação)
├── auth.py                # JWT e autenticação
└── schema.sql             # Schema MySQL inicial
```

---

## 💻 Desenvolvimento Frontend

### Executar em Desenvolvimento

```bash
cd frontend
npm run dev
```

Acesse: `http://localhost:3000`

### Comandos Úteis

```bash
# Build para produção
npm run build

# Preview do build de produção
npm run preview

# Lint
npm run lint
```

### Criar Novo Componente

```bash
# Estrutura recomendada
cd frontend/src/components
mkdir meu-componente
cd meu-componente
touch MeuComponente.tsx
touch MeuComponente.module.css  # Se usar CSS Modules
```

**Exemplo de Componente:**

```tsx
// MeuComponente.tsx
import { useState } from 'react';
import styles from './MeuComponente.module.css';

interface MeuComponenteProps {
  titulo: string;
}

export default function MeuComponente({ titulo }: MeuComponenteProps) {
  const [contador, setContador] = useState(0);

  return (
    <div className={styles.container}>
      <h2>{titulo}</h2>
      <button onClick={() => setContador(c => c + 1)}>
        Cliques: {contador}
      </button>
    </div>
  );
}
```

### Chamar API

```tsx
import { productsService } from '@services/api';

// Dentro do componente
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const products = await productsService.getAll();
      setProducts(products);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
    }
  };
  fetchProducts();
}, []);
```

---

## 🐍 Desenvolvimento Backend

### Executar em Desenvolvimento

```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python main.py
```

Acesse:
- **API**: `http://localhost:8000`
- **Docs**: `http://localhost:8000/api/docs`

### Criar Novo Endpoint

**1. Adicionar schema em `schemas.py`:**

```python
class MeuItemCreate(BaseModel):
    nome: str
    descricao: Optional[str] = None
    preco: float

class MeuItemResponse(MeuItemCreate):
    id: int
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)
```

**2. Adicionar model em `models.py`:**

```python
class MeuItem(Base):
    __tablename__ = "meus_itens"
    
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String(255), nullable=False)
    descricao = Column(Text, nullable=True)
    preco = Column(Float, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
```

**3. Criar router em `routers/meus_itens.py`:**

```python
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import MeuItem
from schemas import MeuItemCreate, MeuItemResponse
from auth import get_current_active_user

router = APIRouter(prefix="/meus-itens", tags=["Meus Itens"])

@router.get("/", response_model=List[MeuItemResponse])
def get_items(db: Session = Depends(get_db)):
    items = db.query(MeuItem).all()
    return items

@router.post("/", response_model=MeuItemResponse, status_code=201)
def create_item(
    item_data: MeuItemCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    new_item = MeuItem(**item_data.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item
```

**4. Incluir router em `main.py`:**

```python
from routers import meus_itens

app.include_router(meus_itens.router, prefix="/api")
```

---

## 🗄️ Banco de Dados

### Conectar ao MySQL

```bash
mysql -u root -p
USE wilson_hair;
```

### Comandos Úteis

```sql
-- Ver todas as tabelas
SHOW TABLES;

-- Descrever estrutura de uma tabela
DESCRIBE users;

-- Ver dados de teste
SELECT * FROM users;
SELECT * FROM products;
SELECT * FROM appointments;

-- Limpar dados (cuidado!)
TRUNCATE TABLE appointments;

-- Resetar auto_increment
ALTER TABLE appointments AUTO_INCREMENT = 1;
```

### Migrations

Quando modificar os models, você precisa:

```python
# 1. Dropar tabelas (CUIDADO: perde dados!)
from database import drop_tables, create_tables
drop_tables()
create_tables()

# 2. Ou usar ferramentas de migration
# Recomendado: Alembic
pip install alembic
alembic init migrations
```

---

## 🔄 Fluxo de Trabalho

### Desenvolvimento de Nova Feature

1. **Criar branch**
   ```bash
   git checkout -b feature/nome-da-feature
   ```

2. **Desenvolver**
   - Frontend: criar componentes em `/frontend/src/components`
   - Backend: criar endpoints em `/backend/routers`

3. **Testar**
   - Frontend: `npm run dev` e testar manualmente
   - Backend: `http://localhost:8000/api/docs` e testar endpoints

4. **Commit**
   ```bash
   git add .
   git commit -m "feat: adiciona nova feature X"
   ```

5. **Push e Pull Request**
   ```bash
   git push origin feature/nome-da-feature
   ```

### Convenções de Commit

Siga o padrão Conventional Commits:

- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Documentação
- `style:` - Formatação de código
- `refactor:` - Refatoração
- `test:` - Adicionar testes
- `chore:` - Tarefas gerais

---

## 🧪 Testes

### Frontend (Jest + React Testing Library)

```bash
cd frontend
npm install --save-dev @testing-library/react @testing-library/jest-dom
npm test
```

### Backend (Pytest)

```bash
cd backend
pip install pytest pytest-asyncio httpx
pytest
```

**Exemplo de teste:**

```python
# test_api.py
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["name"] == "Wilson Hair API"
```

---

## 🚀 Deploy

### Frontend (Vercel)

```bash
cd frontend
npm run build
# Deploy pasta dist/ na Vercel
```

### Backend (Railway/Render)

```bash
cd backend
# Criar Procfile
echo "web: uvicorn main:app --host 0.0.0.0 --port $PORT" > Procfile
# Fazer deploy via Git
```

### Docker (Opcional)

```dockerfile
# backend/Dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## 🐛 Troubleshooting

### Erro: "Module not found"

```bash
# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install

# Backend
cd backend
pip install -r requirements.txt --force-reinstall
```

### Erro: "Cannot connect to database"

1. Verifique se MySQL está rodando
2. Confirme credenciais no `.env`
3. Teste conexão: `mysql -u root -p`

### Erro: "CORS policy"

Adicione a URL do frontend no backend `.env`:

```env
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Build do Frontend falha

```bash
# Limpar cache
rm -rf .vite dist node_modules
npm install
npm run build
```

---

## 📚 Recursos Adicionais

- **FastAPI Docs**: https://fastapi.tiangolo.com
- **React Docs**: https://react.dev
- **Vite Docs**: https://vite.dev
- **Tailwind CSS**: https://tailwindcss.com
- **SQLAlchemy**: https://www.sqlalchemy.org

---

**Wilson Hair V4** - Happy Coding! 💻✨
