"""
Seed database with initial test data
Run this script to populate the database with sample data
"""
from database import SessionLocal, create_tables
from models import User, Service, Product
from auth import get_password_hash
from datetime import datetime

def seed_database():
    """Populate database with initial test data"""
    
    print("🌱 Starting database seeding...")
    
    # Create tables first
    print("📊 Creating tables...")
    create_tables()
    
    db = SessionLocal()
    
    try:
        # Check if data already exists
        existing_users = db.query(User).count()
        if existing_users > 0:
            print("⚠️  Database already contains data. Skipping seed.")
            return
        
        # ====================
        # USERS
        # ====================
        print("👥 Creating users...")
        
        # Password: "senha123" for all test users
        hashed_password = get_password_hash("senha123")
        
        users = [
            User(
                name="Wilson Gonçalves de Oliveira",
                email="admin@wilsonhair.com",
                phone="(11) 98765-4321",
                password_hash=hashed_password,
                role="admin",
                is_active=True
            ),
            User(
                name="Ana Silva",
                email="ana@wilsonhair.com",
                phone="(11) 91234-5678",
                password_hash=hashed_password,
                role="professional",
                is_active=True
            ),
            User(
                name="Carlos Mendes",
                email="carlos@wilsonhair.com",
                phone="(11) 92345-6789",
                password_hash=hashed_password,
                role="professional",
                is_active=True
            ),
            User(
                name="Maria Santos",
                email="maria@exemplo.com",
                phone="(11) 99876-5432",
                password_hash=hashed_password,
                role="client",
                is_active=True
            ),
            User(
                name="João Silva",
                email="joao@exemplo.com",
                phone="(11) 98765-1234",
                password_hash=hashed_password,
                role="client",
                is_active=True
            ),
            User(
                name="Ana Costa",
                email="ana.costa@exemplo.com",
                phone="(11) 97654-3210",
                password_hash=hashed_password,
                role="client",
                is_active=True
            ),
        ]
        
        db.add_all(users)
        db.commit()
        print(f"✓ Created {len(users)} users")
        
        # ====================
        # SERVICES
        # ====================
        print("💇 Creating services...")
        
        services = [
            Service(
                name="Corte Premium",
                description="Corte masculino premium com acabamento impecável",
                category="Corte",
                duration=60,
                price=120.00,
                is_active=True
            ),
            Service(
                name="Coloração Exclusiva",
                description="Coloração profissional com produtos de alta qualidade",
                category="Coloração",
                duration=120,
                price=280.00,
                is_active=True
            ),
            Service(
                name="Tratamento Capilar",
                description="Tratamento intensivo para recuperação dos fios",
                category="Tratamento",
                duration=90,
                price=180.00,
                is_active=True
            ),
            Service(
                name="Barba Premium",
                description="Barba feita com navalha e produtos premium",
                category="Barba",
                duration=45,
                price=80.00,
                is_active=True
            ),
            Service(
                name="Penteado Social",
                description="Penteado para eventos sociais",
                category="Penteado",
                duration=90,
                price=200.00,
                is_active=True
            ),
            Service(
                name="Hidratação Profunda",
                description="Hidratação capilar profunda com produtos premium",
                category="Tratamento",
                duration=60,
                price=150.00,
                is_active=True
            ),
            Service(
                name="Luzes e Mechas",
                description="Mechas californianas ou luzes naturais",
                category="Coloração",
                duration=180,
                price=350.00,
                is_active=True
            ),
        ]
        
        db.add_all(services)
        db.commit()
        print(f"✓ Created {len(services)} services")
        
        # ====================
        # PRODUCTS
        # ====================
        print("📦 Creating products...")
        
        products = [
            Product(
                name="Shampoo Premium Gold",
                description="Shampoo premium com partículas de ouro 24k para cabelos tratados",
                category="Shampoo",
                price=89.90,
                cost=45.00,
                stock=15,
                min_stock=10,
                is_active=True
            ),
            Product(
                name="Condicionador Luxury",
                description="Condicionador de alta performance para cabelos tratados",
                category="Condicionador",
                price=79.90,
                cost=40.00,
                stock=20,
                min_stock=10,
                is_active=True
            ),
            Product(
                name="Máscara Hidratação Profunda",
                description="Máscara de hidratação intensiva com óleo de argan",
                category="Tratamento",
                price=129.90,
                cost=65.00,
                stock=8,
                min_stock=10,
                is_active=True
            ),
            Product(
                name="Óleo Reparador",
                description="Óleo reparador para pontas duplas e fios danificados",
                category="Finalizador",
                price=99.90,
                cost=50.00,
                stock=12,
                min_stock=10,
                is_active=True
            ),
            Product(
                name="Spray Protetor Térmico",
                description="Proteção térmica até 230°C para chapinha e secador",
                category="Finalizador",
                price=69.90,
                cost=35.00,
                stock=25,
                min_stock=15,
                is_active=True
            ),
            Product(
                name="Kit Reconstrução Capilar",
                description="Kit completo para reconstrução capilar em 3 passos",
                category="Tratamento",
                price=249.90,
                cost=125.00,
                stock=5,
                min_stock=8,
                is_active=True
            ),
            Product(
                name="Tinta Profissional Loiro",
                description="Coloração profissional loiro com cobertura total",
                category="Coloração",
                price=85.00,
                cost=42.50,
                stock=3,
                min_stock=5,
                is_active=True
            ),
            Product(
                name="Tinta Profissional Castanho",
                description="Coloração profissional castanho com cobertura total",
                category="Coloração",
                price=85.00,
                cost=42.50,
                stock=6,
                min_stock=5,
                is_active=True
            ),
            Product(
                name="Leave-in Hidratante",
                description="Leave-in para hidratação diária sem enxágue",
                category="Finalizador",
                price=59.90,
                cost=30.00,
                stock=18,
                min_stock=12,
                is_active=True
            ),
            Product(
                name="Ampola de Tratamento",
                description="Ampola intensiva para tratamento semanal",
                category="Tratamento",
                price=39.90,
                cost=20.00,
                stock=30,
                min_stock=20,
                is_active=True
            ),
        ]
        
        db.add_all(products)
        db.commit()
        print(f"✓ Created {len(products)} products")
        
        # ====================
        # SUMMARY
        # ====================
        print("\n" + "="*50)
        print("✅ Database seeded successfully!")
        print("="*50)
        print("\n📊 Summary:")
        print(f"   Users: {len(users)}")
        print(f"   Services: {len(services)}")
        print(f"   Products: {len(products)}")
        print("\n🔑 Test Credentials:")
        print("   Admin: admin@wilsonhair.com / senha123")
        print("   Professional: ana@wilsonhair.com / senha123")
        print("   Client: maria@exemplo.com / senha123")
        print("\n🚀 You can now start the backend server!")
        print("   python main.py")
        print("="*50)
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
