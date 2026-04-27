from fastapi import HTTPException
from typing import List, Optional, Dict, Any
from query import get_answer

# Import models from main app
from pydantic import BaseModel

class ChatMessage(BaseModel):
    question: str
    answer: str

class QueryRequest(BaseModel):
    question: str
    chat_history: Optional[List[ChatMessage]] = None

class LegalController:
    def __init__(self, qa_chain):
        self.qa_chain = qa_chain
    
    async def query_legal_assistant(self, request: QueryRequest):
        """Handle legal query requests"""
        if self.qa_chain is None:
            raise HTTPException(status_code=503, detail="Legal assistant not initialized")
        
        chat_history = [
            {"question": msg.question, "answer": msg.answer}
            for msg in (request.chat_history or [])
        ]

        try:
            answer = get_answer(request.question, chat_history, qa_chain=self.qa_chain)
            return {"answer": answer}

        except Exception as e:
            error_msg = str(e)
            if "high demand" in error_msg.lower() or "unavailable" in error_msg.lower():
                return {
                    "answer": "I apologize, but the AI service is currently experiencing high demand. Please try again in a few moments. This is a temporary issue with the service provider.",
                    "error": "service_unavailable"
                }
            else:
                raise HTTPException(status_code=500, detail=str(e))
