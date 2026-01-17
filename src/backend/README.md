# 💇 Wilson Hair - Backend (FastAPI + MySQL)

Backend RESTful API do sistema de gestão de beleza Wilson Hair, desenvolvido com FastAPI, SQLAlchemy e MySQL.

## 🚀 Tecnologias

- **FastAPI** - Framework web moderno e rápido
- **SQLAlchemy** - ORM para Python
- **MySQL** - Banco de dados relacional
- **PyMySQL** - Driver MySQL para Python
- **Pydantic** - Validação de dados
- **python-jose** - JWT para autenticação
- **passlib** - Hash de senhas com bcrypt
- **Uvicorn** - Servidor ASGI

## 📁 Estrutura de Arquivos

```
backend/
├── routers/              # Endpoints da API
│   ├── auth.py          # Autenticação (login, register)
│   ├── appointments.py  # Agendamentos
│   ├── products.py      # Produtos e estoque
│   ├── services.py      # Serviços do salão
│   ├── orders.py        # Pedidos e e-commerce
│   └── admin.py         # Dashboard administrativo
├── main.py              # App FastAPI principal
├── database.py          # Configuração do banco
├── models.py            # Models SQLAlchemy (ORM)
├── schemas.py           # Schemas Pydantic (validação)
├── auth.py              # Utilitários de autenticação
├── schema.sql           # Schema MySQL inicial
├── requirements.txt     # Dependências Python
├── .env.example         # Exemplo de variáveis de ambiente
└── README.md
```

## 🔧 Instalação e Execução

### Pré-requisitos

- Python 3.10+
- MySQL 8.0+
- pip

### 1. Instalar dependências

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env` e configure:

```bash
cp .env.example .env
```

Edite o arquivo `.env`:

```env
DATABASE_URL=mysql+pymysql://seu_usuario:sua_senha@localhost:3306/wilson_hair
SECRET_KEY=sua-chave-secreta-aqui
DEBUG=True
```

### 3. Criar banco de dados

```bash
# Conectar ao MySQL
mysql -u root -p

# Executar o schema
mysql -u root -p < schema.sql
```

Ou execute manualmente no MySQL:

```sql
source schema.sql;
```

### 4. Executar servidor

```bash
# Desenvolvimento (com reload automático)
python main.py

# Ou com uvicorn diretamente
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

A API estará disponível em:
- **API**: `http://localhost:8000`
- **Documentação Swagger**: `http://localhost:8000/api/docs`
- **Documentação ReDoc**: `http://localhost:8000/api/redoc`

## 📚 Endpoints Disponíveis

### 🔐 Autenticação (`/api/auth`)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registrar novo usuário |
| POST | `/api/auth/login` | Login e obter JWT token |
| GET | `/api/auth/me` | Obter perfil do usuário autenticado |
| PUT | `/api/auth/me` | Atualizar perfil |

### 📅 Agendamentos (`/api/appointments`)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/appointments` | Listar agendamentos |
| GET | `/api/appointments/{id}` | Obter agendamento específico |
| POST | `/api/appointments` | Criar novo agendamento |
| PUT | `/api/appointments/{id}` | Atualizar agendamento |
| PATCH | `/api/appointments/{id}/cancel` | Cancelar agendamento |
| GET | `/api/appointments/client/{id}` | Agendamentos por cliente |
| GET | `/api/appointments/professional/{id}` | Agendamentos por profissional |

### 📦 Produtos (`/api/products`)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/products` | Listar produtos |
| GET | `/api/products/{id}` | Obter produto específico |
| POST | `/api/products` | Criar produto (admin) |
| PUT | `/api/products/{id}` | Atualizar produto (admin) |
| PATCH | `/api/products/{id}/stock` | Atualizar estoque |

### 🛒 Pedidos (`/api/orders`)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/orders` | Criar novo pedido |
| GET | `/api/orders/client/{id}` | Pedidos por cliente |
| GET | `/api/orders/{id}` | Obter pedido específico |

### 📊 Admin (`/api/admin`)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/admin/dashboard` | Estatísticas do dashboard |
| GET | `/api/admin/revenue` | Dados de receita |
| GET | `/api/admin/inventory/alerts` | Alertas de estoque baixo |
| GET | `/api/admin/commissions/{id}` | Cálculo de comissões |

## 🔐 Autenticação

A API usa **JWT (JSON Web Tokens)** para autenticação.

### Como usar:

1. **Registrar** ou fazer **login** para obter o token
2. Incluir o token no header de todas as requisições:

```
Authorization: Bearer {seu_token_jwt_aqui}
```

### Exemplo com cURL:

```bash
# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@wilsonhair.com", "password": "senha123"}'

# Usar o token retornado
curl http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer {token}"
```

## 🗄️ Modelo de Dados

### Tabelas Principais

- **users** - Usuários (admin, professional, client)
- **services** - Serviços oferecidos
- **appointments** - Agendamentos
- **products** - Produtos para venda
- **orders** - Pedidos do e-commerce
- **order_items** - Itens dos pedidos
- **sales** - Vendas dos profissionais
- **sale_items** - Itens das vendas
- **marketing_campaigns** - Campanhas de marketing

## 👥 Usuários de Teste

O `schema.sql` já cria usuários de teste:

| Email | Senha | Tipo |
|-------|-------|------|
| admin@wilsonhair.com | senha123 | Admin |
| ana@wilsonhair.com | senha123 | Professional |
| maria@exemplo.com | senha123 | Client |

## 🔒 Níveis de Permissão

- **Client**: Pode criar agendamentos e pedidos, ver seus próprios dados
- **Professional**: Pode ver sua agenda e registrar vendas
- **Admin**: Acesso completo ao sistema

## 📈 Performance

- Conexão pool configurada (10 conexões, max 20)
- Indexes otimizados para queries comuns
- Views materializadas para analytics
- Timestamps automáticos (created_at, updated_at)

## 🐛 Debug

Para debug detalhado, ative no `.env`:

```env
DEBUG=True
```

Isso habilitará:
- SQL queries no console
- Logs detalhados
- Auto-reload do servidor

## 🚀 Deploy em Produção

### 1. Desabilitar DEBUG

```env
DEBUG=False
```

### 2. Usar servidor de produção

```bash
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

### 3. Configurar HTTPS

Use um reverse proxy como Nginx ou Caddy.

---

**Wilson Hair V4** - Backend Profissional 🚀✨
