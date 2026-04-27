from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from initialize import initialize_system
from controllers.legal_controller import LegalController, QueryRequest, ChatMessage
from controllers.health_controller import HealthController

# Initialize QA system globally
print("Initializing QA system...")
qa_chain = initialize_system()
print("QA system initialized successfully!")

# Initialize controllers
legal_controller = LegalController(qa_chain)
health_controller = HealthController(qa_chain)

app = FastAPI(
    title="Legal Assistant API",
    description="API for legal assistance using Pakistani law documents",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health routes
@app.get("/health", tags=["Health"])
async def health_check():
    """Check API health status"""
    return await health_controller.health_check()

# Legal assistant routes
@app.post("/query/", tags=["Legal Assistant"])
async def query_legal_assistant(request: QueryRequest):
    """Query the legal assistant with a question"""
    return await legal_controller.query_legal_assistant(request)

# Root endpoint
@app.get("/", tags=["Root"])
async def root():
    """API root endpoint"""
    return {
        "message": "Legal Assistant API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health"
    }