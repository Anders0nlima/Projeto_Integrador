-- ==========================================
-- Wilson Hair - MySQL Database Schema
-- Version: 4.0.0
-- Description: Sistema de Gestão de Beleza
-- ==========================================

-- Create database
CREATE DATABASE IF NOT EXISTS wilson_hair CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE wilson_hair;

-- ==========================================
-- USERS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'professional', 'client') NOT NULL DEFAULT 'client',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- SERVICES TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    duration INT NOT NULL COMMENT 'Duration in minutes',
    price DECIMAL(10, 2) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- APPOINTMENTS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    professional_id INT NOT NULL,
    service_id INT NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (professional_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
    INDEX idx_client (client_id),
    INDEX idx_professional (professional_id),
    INDEX idx_date (date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- PRODUCTS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    cost DECIMAL(10, 2) NOT NULL COMMENT 'Cost price',
    stock INT NOT NULL DEFAULT 0,
    min_stock INT NOT NULL DEFAULT 10,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_is_active (is_active),
    INDEX idx_stock (stock)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- ORDERS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    payment_method ENUM('credit_card', 'debit_card', 'pix', 'cash') NOT NULL,
    status ENUM('pending', 'paid', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    shipping_address TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_client (client_id),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- ORDER_ITEMS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL COMMENT 'Price at time of sale',
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_order (order_id),
    INDEX idx_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- SALES TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    professional_id INT NOT NULL,
    client_name VARCHAR(255) NOT NULL,
    service_id INT,
    total DECIMAL(10, 2) NOT NULL,
    commission_rate DECIMAL(5, 2) NOT NULL DEFAULT 45.00 COMMENT 'Percentage',
    commission_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (professional_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL,
    INDEX idx_professional (professional_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- SALE_ITEMS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS sale_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sale_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_sale (sale_id),
    INDEX idx_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- MARKETING_CAMPAIGNS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS marketing_campaigns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    type VARCHAR(50) NOT NULL COMMENT 'email, sms, whatsapp',
    target_audience VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    scheduled_date TIMESTAMP,
    status VARCHAR(50) DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sent_at TIMESTAMP NULL,
    INDEX idx_type (type),
    INDEX idx_status (status),
    INDEX idx_scheduled_date (scheduled_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- SEED DATA - Initial Users
-- ==========================================
-- Password for all users: "senha123"
-- Hash generated with bcrypt

INSERT INTO users (name, email, phone, password_hash, role) VALUES
('Wilson Gonçalves de Oliveira', 'admin@wilsonhair.com', '(11) 98765-4321', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5PJ6PAeAQ.Ee6', 'admin'),
('Ana Silva', 'ana@wilsonhair.com', '(11) 91234-5678', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5PJ6PAeAQ.Ee6', 'professional'),
('Maria Santos', 'maria@exemplo.com', '(11) 99876-5432', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5PJ6PAeAQ.Ee6', 'client');

-- ==========================================
-- SEED DATA - Services
-- ==========================================
INSERT INTO services (name, description, category, duration, price) VALUES
('Corte Premium', 'Corte masculino premium com acabamento impecável', 'Corte', 60, 120.00),
('Coloração Exclusiva', 'Coloração profissional com produtos de alta qualidade', 'Coloração', 120, 280.00),
('Tratamento Capilar', 'Tratamento intensivo para recuperação dos fios', 'Tratamento', 90, 180.00),
('Barba Premium', 'Barba feita com navalha e produtos premium', 'Barba', 45, 80.00),
('Penteado Social', 'Penteado para eventos sociais', 'Penteado', 90, 200.00),
('Hidratação Profunda', 'Hidratação capilar profunda', 'Tratamento', 60, 150.00),
('Luzes e Mechas', 'Mechas californianas ou luzes', 'Coloração', 180, 350.00);

-- ==========================================
-- SEED DATA - Products
-- ==========================================
INSERT INTO products (name, description, category, price, cost, stock, min_stock, image_url) VALUES
('Shampoo Premium Gold', 'Shampoo premium com partículas de ouro 24k', 'Shampoo', 89.90, 45.00, 15, 10, NULL),
('Condicionador Luxury', 'Condicionador para cabelos tratados', 'Condicionador', 79.90, 40.00, 20, 10, NULL),
('Máscara Hidratação Profunda', 'Máscara de hidratação intensiva', 'Tratamento', 129.90, 65.00, 8, 10, NULL),
('Óleo Reparador', 'Óleo reparador para pontas duplas', 'Finalizador', 99.90, 50.00, 12, 10, NULL),
('Spray Protetor Térmico', 'Proteção térmica até 230°C', 'Finalizador', 69.90, 35.00, 25, 15, NULL),
('Kit Reconstrução Capilar', 'Kit completo para reconstrução capilar', 'Tratamento', 249.90, 125.00, 5, 8, NULL),
('Tinta Profissional Loiro', 'Coloração profissional loiro', 'Coloração', 85.00, 42.50, 3, 5, NULL),
('Tinta Profissional Castanho', 'Coloração profissional castanho', 'Coloração', 85.00, 42.50, 6, 5, NULL);

-- ==========================================
-- VIEWS - Dashboard Analytics
-- ==========================================

-- View: Daily Revenue
CREATE OR REPLACE VIEW v_daily_revenue AS
SELECT 
    DATE(created_at) as date,
    SUM(total) as revenue,
    COUNT(*) as order_count
FROM orders
WHERE status IN ('paid', 'delivered')
GROUP BY DATE(created_at);

-- View: Low Stock Products
CREATE OR REPLACE VIEW v_low_stock_products AS
SELECT 
    id,
    name,
    category,
    stock,
    min_stock,
    (min_stock - stock) as units_needed
FROM products
WHERE stock <= min_stock AND is_active = TRUE;

-- View: Monthly Appointments
CREATE OR REPLACE VIEW v_monthly_appointments AS
SELECT 
    DATE_FORMAT(date, '%Y-%m') as month,
    status,
    COUNT(*) as appointment_count
FROM appointments
GROUP BY DATE_FORMAT(date, '%Y-%m'), status;

-- ==========================================
-- INDEXES - Performance Optimization
-- ==========================================

-- Composite indexes for common queries
CREATE INDEX idx_appointments_date_status ON appointments(date, status);
CREATE INDEX idx_orders_client_status ON orders(client_id, status);
CREATE INDEX idx_products_category_stock ON products(category, stock);

-- ==========================================
-- END OF SCHEMA
-- ==========================================

-- Show tables created
SHOW TABLES;
