"""
Wilson Hair - FastAPI Backend Application
Main entry point for the API server
"""
from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
import os

from database import create_tables
from routers import auth, appointments

# Load environment variables
load_dotenv()

# Create FastAPI app
app = FastAPI(
    title=os.getenv("APP_NAME", "Wilson Hair API"),
    version=os.getenv("APP_VERSION", "4.0.0"),
    description="Sistema de Gestão de Beleza - API Backend",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json"
)

# CORS configuration
allowed_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:3000,http://localhost:5173"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api")
app.include_router(appointments.router, prefix="/api")

# Startup event
@app.on_event("startup")
def startup_event():
    """
    Create database tables on startup
    """
    print("🚀 Starting Wilson Hair API...")
    print("📊 Creating database tables...")
    create_tables()
    print("✅ Database tables created successfully!")

# Root endpoint
@app.get("/", tags=["Root"])
def root():
    """
    Root endpoint - API health check
    """
    return {
        "name": "Wilson Hair API",
        "version": "4.0.0",
        "status": "running",
        "docs": "/api/docs"
    }

# Health check endpoint
@app.get("/health", tags=["Health"])
def health_check():
    """
    Health check endpoint for monitoring
    """
    return {
        "status": "healthy",
        "version": "4.0.0"
    }

# 404 Handler
@app.exception_handler(404)
async def not_found_handler(request, exc):
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content={
            "detail": "Endpoint not found",
            "path": str(request.url)
        }
    )

# 500 Handler
@app.exception_handler(500)
async def internal_error_handler(request, exc):
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "detail": "Internal server error",
            "message": str(exc)
        }
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True if os.getenv("DEBUG", "False") == "True" else False
    )
