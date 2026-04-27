import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
});

// Types for our API
export interface ChatMessage {
  question: string;
  answer: string;
}

export interface QueryRequest {
  question: string;
  chat_history?: ChatMessage[];
}

export interface QueryResponse {
  answer: string;
}

// API functions
export const legalApi = {
  // Query the legal assistant
  async askQuestion(question: string, chatHistory?: ChatMessage[]): Promise<QueryResponse> {
    try {
      const response = await api.post<QueryResponse>('/query/', {
        question,
        chat_history: chatHistory || [],
      });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      throw new Error('Failed to get legal advice. Please try again.');
    }
  },

  // Health check
  async healthCheck(): Promise<{ status: string }> {
    try {
      const response = await api.get<{ status: string }>('/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw new Error('Backend service is unavailable');
    }
  }
};

export default api;
