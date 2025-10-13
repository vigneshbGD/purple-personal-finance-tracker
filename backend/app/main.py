from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
import uvicorn
from app.core.config import settings
from app.database import init_db, test_db_connection
from app.api.v1.api import api_router
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI instance
app = FastAPI(
    title=settings.app_name,
    version=settings.version,
    description="A comprehensive personal finance tracking system",
    openapi_url=f"{settings.api_v1_prefix}/openapi.json"
)

# CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.backend_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(api_router, prefix=settings.api_v1_prefix)

@app.on_event("startup")
async def startup_event():
    logger.info(f"Starting {settings.app_name}...")
    
    # Test database connection
    if test_db_connection():
        logger.info("✅ Database connection successful!")
        init_db()
    else:
        logger.error("❌ Database connection failed!")
        
@app.get("/")
def read_root():
    return {
        "message": f"{settings.app_name} is running!",
        "version": settings.version,
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy", 
        "timestamp": "2025-10-13",
        "version": settings.version
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug,
        log_level="info"
    )
