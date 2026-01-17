# 📡 Wilson Hair - API Reference V4

Documentação completa de todos os endpoints da API REST.

**Base URL:** `http://localhost:8000/api`

**Autenticação:** Bearer Token (JWT)

---

## 📑 Índice

- [Autenticação](#autenticação)
- [Agendamentos](#agendamentos)
- [Produtos](#produtos)
- [Serviços](#serviços)
- [Pedidos](#pedidos)
- [Admin](#admin)
- [Profissionais](#profissionais)

---

## 🔐 Autenticação

### POST /auth/register

Registrar novo usuário.

**Request:**
```json
{
  "name": "Maria Santos",
  "email": "maria@exemplo.com",
  "password": "senha123",
  "phone": "(11) 99999-9999",
  "role": "client"
}
```

**Response:** `201 Created`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "name": "Maria Santos",
    "email": "maria@exemplo.com",
    "role": "client"
  }
}
```

**Errors:**
- `400` - Email já cadastrado

---

### POST /auth/login

Fazer login e obter token JWT.

**Request:**
```json
{
  "email": "maria@exemplo.com",
  "password": "senha123"
}
```

**Response:** `200 OK`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "name": "Maria Santos",
    "email": "maria@exemplo.com",
    "role": "client"
  }
}
```

**Errors:**
- `401` - Credenciais inválidas
- `400` - Usuário inativo

---

### GET /auth/me

Obter perfil do usuário autenticado.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Maria Santos",
  "email": "maria@exemplo.com",
  "phone": "(11) 99999-9999",
  "role": "client",
  "is_active": true,
  "created_at": "2024-01-15T10:30:00"
}
```

**Errors:**
- `401` - Token inválido ou expirado

---

### PUT /auth/me

Atualizar perfil do usuário.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "name": "Maria Santos Silva",
  "phone": "(11) 98888-8888"
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Maria Santos Silva",
  "email": "maria@exemplo.com",
  "phone": "(11) 98888-8888",
  "role": "client"
}
```

---

## 📅 Agendamentos

### GET /appointments

Listar agendamentos.

**Filtros por role:**
- **Client**: Apenas seus agendamentos
- **Professional**: Agendamentos onde é o profissional
- **Admin**: Todos os agendamentos

**Headers:**
```
Authorization: Bearer {token}
```

**Query Params:**
- `skip` (int): Pagination offset (default: 0)
- `limit` (int): Max results (default: 100)

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "client_id": 3,
    "client_name": "Maria Santos",
    "professional_id": 2,
    "professional_name": "Ana Silva",
    "service_id": 1,
    "service_name": "Corte Premium",
    "date": "2024-01-20",
    "time": "14:00:00",
    "status": "confirmed",
    "notes": "Preferência por horário da tarde",
    "created_at": "2024-01-15T10:30:00"
  }
]
```

---

### GET /appointments/{id}

Buscar agendamento específico.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "client_id": 3,
  "client_name": "Maria Santos",
  "professional_id": 2,
  "professional_name": "Ana Silva",
  "service_id": 1,
  "service_name": "Corte Premium",
  "date": "2024-01-20",
  "time": "14:00:00",
  "status": "confirmed",
  "notes": "Preferência por horário da tarde",
  "created_at": "2024-01-15T10:30:00"
}
```

**Errors:**
- `404` - Agendamento não encontrado
- `403` - Sem permissão para ver este agendamento

---

### POST /appointments

Criar novo agendamento.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "professional_id": 2,
  "service_id": 1,
  "date": "2024-01-20",
  "time": "14:00",
  "notes": "Preferência por horário da tarde"
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "client_id": 3,
  "client_name": "Maria Santos",
  "professional_id": 2,
  "professional_name": "Ana Silva",
  "service_id": 1,
  "service_name": "Corte Premium",
  "date": "2024-01-20",
  "time": "14:00:00",
  "status": "pending",
  "notes": "Preferência por horário da tarde",
  "created_at": "2024-01-15T10:30:00"
}
```

**Errors:**
- `404` - Serviço ou profissional não encontrado

---

### PUT /appointments/{id}

Atualizar agendamento.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "date": "2024-01-21",
  "time": "15:00",
  "status": "confirmed",
  "notes": "Horário alterado"
}
```

**Response:** `200 OK`

**Errors:**
- `403` - Sem permissão para atualizar
- `404` - Agendamento não encontrado

---

### PATCH /appointments/{id}/cancel

Cancelar agendamento.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "status": "cancelled",
  ...
}
```

**Errors:**
- `403` - Apenas o cliente pode cancelar
- `404` - Agendamento não encontrado

---

### GET /appointments/client/{client_id}

Buscar agendamentos de um cliente específico.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "client_name": "Maria Santos",
    "professional_name": "Ana Silva",
    "service_name": "Corte Premium",
    "date": "2024-01-20",
    "time": "14:00:00",
    "status": "confirmed"
  }
]
```

**Errors:**
- `403` - Cliente só pode ver seus próprios agendamentos

---

### GET /appointments/professional/{professional_id}

Buscar agendamentos de um profissional específico.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`

**Errors:**
- `403` - Profissional só pode ver sua própria agenda

---

## 📦 Produtos

### GET /products

Listar todos os produtos.

**Query Params:**
- `skip` (int): Offset
- `limit` (int): Limit
- `category` (string): Filtrar por categoria
- `active_only` (bool): Apenas produtos ativos

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "Shampoo Premium Gold",
    "description": "Shampoo premium com partículas de ouro 24k",
    "category": "Shampoo",
    "price": 89.90,
    "cost": 45.00,
    "stock": 15,
    "min_stock": 10,
    "image_url": "https://exemplo.com/img.jpg",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00"
  }
]
```

---

### GET /products/{id}

Buscar produto específico.

**Response:** `200 OK`

**Errors:**
- `404` - Produto não encontrado

---

### POST /products

Criar novo produto. **Requer role: admin**

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "name": "Shampoo Premium Gold",
  "description": "Shampoo premium com partículas de ouro 24k",
  "category": "Shampoo",
  "price": 89.90,
  "cost": 45.00,
  "stock": 15,
  "min_stock": 10,
  "image_url": "https://exemplo.com/img.jpg"
}
```

**Response:** `201 Created`

**Errors:**
- `403` - Requer permissão de admin

---

### PUT /products/{id}

Atualizar produto. **Requer role: admin**

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "price": 99.90,
  "stock": 20
}
```

**Response:** `200 OK`

---

### PATCH /products/{id}/stock

Atualizar apenas o estoque.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "quantity": 25
}
```

**Response:** `200 OK`

---

## 🛒 Pedidos

### POST /orders

Criar novo pedido (checkout).

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "items": [
    {
      "product_id": 1,
      "quantity": 2,
      "price": 89.90
    },
    {
      "product_id": 2,
      "quantity": 1,
      "price": 79.90
    }
  ],
  "payment_method": "credit_card",
  "shipping_address": "Rua Exemplo, 123",
  "notes": "Entregar pela manhã"
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "client_id": 3,
  "total": 259.70,
  "payment_method": "credit_card",
  "status": "pending",
  "shipping_address": "Rua Exemplo, 123",
  "created_at": "2024-01-15T10:30:00",
  "items": [
    {
      "id": 1,
      "product_id": 1,
      "product_name": "Shampoo Premium Gold",
      "quantity": 2,
      "price": 89.90
    }
  ]
}
```

---

### GET /orders/client/{client_id}

Buscar pedidos de um cliente.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`

**Errors:**
- `403` - Cliente só pode ver seus próprios pedidos

---

### GET /orders/{id}

Buscar pedido específico.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`

**Errors:**
- `404` - Pedido não encontrado
- `403` - Sem permissão

---

## 📊 Admin

### GET /admin/dashboard

Estatísticas do dashboard. **Requer role: admin**

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "total_revenue": 15420.50,
  "total_appointments": 87,
  "total_products_sold": 142,
  "active_clients": 45,
  "revenue_growth": 12.5,
  "appointments_growth": 8.3
}
```

**Errors:**
- `403` - Requer permissão de admin

---

### GET /admin/revenue

Dados de receita por período. **Requer role: admin**

**Query Params:**
- `period` (string): "week" | "month" | "year"

**Response:** `200 OK`
```json
{
  "period": "month",
  "revenue": 15420.50,
  "appointments": 87,
  "products_sold": 142
}
```

---

### GET /admin/inventory/alerts

Alertas de produtos com estoque baixo. **Requer role: admin**

**Response:** `200 OK`
```json
[
  {
    "product_id": 3,
    "product_name": "Máscara Hidratação",
    "current_stock": 8,
    "min_stock": 10,
    "status": "low"
  }
]
```

---

### GET /admin/commissions/{professional_id}

Calcular comissões de um profissional. **Requer role: admin**

**Query Params:**
- `period` (string): "2024-01" (year-month)

**Response:** `200 OK`
```json
{
  "professional_id": 2,
  "professional_name": "Ana Silva",
  "period": "2024-01",
  "total_sales": 4500.00,
  "commission_rate": 45.0,
  "commission_amount": 2025.00,
  "services_count": 23,
  "products_sold": 15
}
```

---

## 💼 Profissionais

### GET /professionals

Listar todos os profissionais.

**Response:** `200 OK`
```json
[
  {
    "id": 2,
    "name": "Ana Silva",
    "email": "ana@wilsonhair.com",
    "phone": "(11) 91234-5678",
    "role": "professional"
  }
]
```

---

### GET /professionals/{id}

Buscar profissional específico.

**Response:** `200 OK`

---

### GET /professionals/{id}/schedule

Buscar agenda de um profissional.

**Query Params:**
- `date` (string): "2024-01-20" (YYYY-MM-DD)

**Response:** `200 OK`
```json
{
  "date": "2024-01-20",
  "available_slots": [
    "09:00", "10:00", "11:00", "14:00", "15:00", "16:00"
  ],
  "booked_slots": [
    "13:00", "17:00"
  ]
}
```

---

## 🔍 Códigos de Status HTTP

| Código | Significado |
|--------|-------------|
| 200 | OK - Sucesso |
| 201 | Created - Recurso criado |
| 400 | Bad Request - Requisição inválida |
| 401 | Unauthorized - Token inválido/expirado |
| 403 | Forbidden - Sem permissão |
| 404 | Not Found - Recurso não encontrado |
| 500 | Internal Server Error - Erro no servidor |

---

## 🔑 Autenticação

Todas as rotas protegidas requerem header:

```
Authorization: Bearer {seu_token_jwt_aqui}
```

**Exemplo com cURL:**
```bash
curl -X GET http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Exemplo com JavaScript/Axios:**
```javascript
const response = await axios.get('/api/auth/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

---

## 📝 Paginação

Endpoints de listagem suportam paginação:

```
GET /api/products?skip=0&limit=20
GET /api/appointments?skip=20&limit=20
```

---

## 🌐 CORS

CORS está configurado para aceitar requisições de:
- `http://localhost:3000` (desenvolvimento)
- `http://localhost:5173` (Vite)

---

## 📚 Documentação Interativa

Acesse a documentação interativa Swagger:

**URL:** `http://localhost:8000/api/docs`

Lá você pode testar todos os endpoints diretamente no navegador!

---

**Wilson Hair API V4** - Documentação Completa 📡✨
