#!/bin/bash

# ==========================================
# Wilson Hair - Quick Start Script
# ==========================================

echo "🚀 Starting Wilson Hair Development Environment..."
echo ""

# Check if running in correct directory
if [ ! -d "frontend" ] || [ ! -d "backend" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check Node.js
echo -e "${BLUE}Checking Node.js...${NC}"
if command_exists node; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js $NODE_VERSION${NC}"
else
    echo -e "${YELLOW}⚠ Node.js not found. Please install Node.js 18+${NC}"
    exit 1
fi

# Check Python
echo -e "${BLUE}Checking Python...${NC}"
if command_exists python3; then
    PYTHON_VERSION=$(python3 --version)
    echo -e "${GREEN}✓ $PYTHON_VERSION${NC}"
else
    echo -e "${YELLOW}⚠ Python not found. Please install Python 3.10+${NC}"
    exit 1
fi

# Check MySQL
echo -e "${BLUE}Checking MySQL...${NC}"
if command_exists mysql; then
    MYSQL_VERSION=$(mysql --version)
    echo -e "${GREEN}✓ $MYSQL_VERSION${NC}"
else
    echo -e "${YELLOW}⚠ MySQL not found. Please install MySQL 8.0+${NC}"
fi

echo ""
echo -e "${BLUE}================================================${NC}"
echo -e "${BLUE}Setup Instructions:${NC}"
echo -e "${BLUE}================================================${NC}"
echo ""

# Backend Setup
echo -e "${YELLOW}1. Setup Backend:${NC}"
echo "   cd backend"
echo "   python3 -m venv venv"
echo "   source venv/bin/activate  # Windows: venv\\Scripts\\activate"
echo "   pip install -r requirements.txt"
echo "   cp .env.example .env"
echo "   # Edit .env with your database credentials"
echo "   mysql -u root -p < schema.sql"
echo "   python main.py"
echo ""

# Frontend Setup
echo -e "${YELLOW}2. Setup Frontend (in new terminal):${NC}"
echo "   cd frontend"
echo "   npm install"
echo "   cp .env.example .env"
echo "   npm run dev"
echo ""

echo -e "${GREEN}After setup:${NC}"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/api/docs"
echo ""

echo -e "${BLUE}================================================${NC}"
echo -e "${GREEN}Ready to code! 💻✨${NC}"
echo -e "${BLUE}================================================${NC}"
