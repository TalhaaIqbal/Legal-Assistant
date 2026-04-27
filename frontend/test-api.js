// Simple API test - run with: node test-api.js
const axios = require('axios');

async function testAPI() {
  try {
    console.log('Testing backend API...');
    
    // Test health endpoint
    const healthResponse = await axios.get('http://localhost:8000/health');
    console.log('✅ Health check:', healthResponse.data);
    
    // Test legal query
    const queryResponse = await axios.post('http://localhost:8000/query/', {
      question: "What are the pension benefits for High Court judges?",
      chat_history: []
    });
    console.log('✅ Legal query response:', queryResponse.data.answer.substring(0, 100) + '...');
    
  } catch (error) {
    console.error('❌ API test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    } else if (error.request) {
      console.error('No response received:', error.request);
    }
  }
}

testAPI();
