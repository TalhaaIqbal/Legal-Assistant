class HealthController:
    def __init__(self, qa_chain):
        self.qa_chain = qa_chain
    
    async def health_check(self):
        """Health check endpoint"""
        return {
            "status": "healthy", 
            "qa_chain_ready": self.qa_chain is not None,
            "service": "legal-assistant-api"
        }
