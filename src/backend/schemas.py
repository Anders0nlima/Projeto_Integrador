"""
Pydantic schemas for request/response validation
"""
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List
from datetime import datetime, date, time
from enum import Enum

# Enums
class UserRoleEnum(str, Enum):
    ADMIN = "admin"
    PROFESSIONAL = "professional"
    CLIENT = "client"

class AppointmentStatusEnum(str, Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

class OrderStatusEnum(str, Enum):
    PENDING = "pending"
    PAID = "paid"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"

class PaymentMethodEnum(str, Enum):
    CREDIT_CARD = "credit_card"
    DEBIT_CARD = "debit_card"
    PIX = "pix"
    CASH = "cash"

# User Schemas
class UserBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    email: EmailStr
    phone: Optional[str] = None

class UserCreate(UserBase):
    password: str = Field(..., min_length=6)
    role: UserRoleEnum = UserRoleEnum.CLIENT

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    role: UserRoleEnum
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None

# Service Schemas
class ServiceBase(BaseModel):
    name: str = Field(..., max_length=255)
    description: Optional[str] = None
    category: str = Field(..., max_length=100)
    duration: int = Field(..., gt=0, description="Duration in minutes")
    price: float = Field(..., gt=0)

class ServiceCreate(ServiceBase):
    pass

class ServiceResponse(ServiceBase):
    id: int
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# Appointment Schemas
class AppointmentBase(BaseModel):
    service_id: int
    date: date
    time: time
    notes: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    professional_id: int

class AppointmentUpdate(BaseModel):
    date: Optional[date] = None
    time: Optional[time] = None
    status: Optional[AppointmentStatusEnum] = None
    notes: Optional[str] = None

class AppointmentResponse(AppointmentBase):
    id: int
    client_id: int
    professional_id: int
    status: AppointmentStatusEnum
    created_at: datetime
    client_name: Optional[str] = None
    professional_name: Optional[str] = None
    service_name: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

# Product Schemas
class ProductBase(BaseModel):
    name: str = Field(..., max_length=255)
    description: Optional[str] = None
    category: str = Field(..., max_length=100)
    price: float = Field(..., gt=0)
    cost: float = Field(..., gt=0)
    stock: int = Field(..., ge=0)
    min_stock: int = Field(default=10, ge=0)
    image_url: Optional[str] = None

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    cost: Optional[float] = None
    stock: Optional[int] = None
    min_stock: Optional[int] = None
    image_url: Optional[str] = None
    is_active: Optional[bool] = None

class ProductResponse(ProductBase):
    id: int
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class StockUpdate(BaseModel):
    quantity: int

# Order Schemas
class OrderItemBase(BaseModel):
    product_id: int
    quantity: int = Field(..., gt=0)
    price: float = Field(..., gt=0)

class OrderItemResponse(OrderItemBase):
    id: int
    product_name: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

class OrderCreate(BaseModel):
    items: List[OrderItemBase]
    payment_method: PaymentMethodEnum
    shipping_address: Optional[str] = None
    notes: Optional[str] = None

class OrderResponse(BaseModel):
    id: int
    client_id: int
    total: float
    payment_method: PaymentMethodEnum
    status: OrderStatusEnum
    shipping_address: Optional[str] = None
    created_at: datetime
    items: List[OrderItemResponse]

    model_config = ConfigDict(from_attributes=True)

# Sale Schemas
class SaleItemCreate(BaseModel):
    product_id: int
    quantity: int = Field(..., gt=0)

class SaleCreate(BaseModel):
    client_name: str
    service_id: Optional[int] = None
    items: List[SaleItemCreate]

class SaleResponse(BaseModel):
    id: int
    professional_id: int
    client_name: str
    total: float
    commission_rate: float
    commission_amount: float
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# Dashboard Schemas
class DashboardStats(BaseModel):
    total_revenue: float
    total_appointments: int
    total_products_sold: int
    active_clients: int
    revenue_growth: float
    appointments_growth: float

class RevenueData(BaseModel):
    period: str
    revenue: float
    appointments: int
    products_sold: int

class InventoryAlert(BaseModel):
    product_id: int
    product_name: str
    current_stock: int
    min_stock: int
    status: str

# Marketing Schemas
class MarketingCampaignCreate(BaseModel):
    name: str
    description: Optional[str] = None
    type: str = Field(..., pattern="^(email|sms|whatsapp)$")
    target_audience: str
    message: str
    scheduled_date: Optional[datetime] = None

class MarketingCampaignResponse(BaseModel):
    id: int
    name: str
    type: str
    target_audience: str
    status: str
    created_at: datetime
    sent_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

# Professional Schemas
class ProfessionalSchedule(BaseModel):
    date: date
    available_slots: List[str]
    booked_slots: List[str]

class CommissionReport(BaseModel):
    professional_id: int
    professional_name: str
    period: str
    total_sales: float
    commission_rate: float
    commission_amount: float
    services_count: int
    products_sold: int
