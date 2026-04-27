# ⚖️ Legal Assistant

<div align="center">

![Legal Assistant Banner](https://img.shields.io/badge/Legal-Assistant-AI--Powered-blue?style=for-the-badge&logo=scale&logoColor=white)

**AI-Powered Legal Guidance for Pakistani Law**

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.9+-blue.svg)](https://python.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104-red.svg)](https://fastapi.tiangolo.com)
[![Deploy](https://img.shields.io/badge/deploy-Vercel%20%7C%20Render-blue.svg)](DEPLOYMENT.md)

[Live Demo](https://your-legal-assistant.vercel.app) • [API Docs](https://your-api.onrender.com/docs) • [Report Bug](issues) • [Request Feature](issues)

</div>

---

## 📋 Table of Contents

- [🌟 Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [🚀 Quick Start](#-quick-start)
- [📦 Installation](#-installation)
- [⚙️ Configuration](#️-configuration)
- [🔧 Development](#-development)
- [🌐 Deployment](#-deployment)
- [📚 API Documentation](#-api-documentation)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🌟 Features

### 🎯 Core Functionality
- **🤖 AI-Powered Legal Assistant** - Get answers to legal questions in plain English
- **📚 Pakistani Law Database** - Based on Constitution of Pakistan 1973 and Pakistan Penal Code 1860
- **💬 Chat Interface** - Interactive conversation with legal context
- **🔍 Smart Search** - RAG-based retrieval from legal documents

### 🎨 User Experience
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **🌙 Professional Theme** - Elegant legal office aesthetic
- **⚡ Real-time Responses** - Fast AI-powered answers
- **🔒 Privacy First** - No personal data storage

### 🛠️ Technical Features
- **🔗 RESTful API** - Clean FastAPI backend
- **⚡ High Performance** - Optimized vector search with ChromaDB
- **🔄 Auto-deployment** - CI/CD ready with GitHub integration
- **📊 Monitoring** - Built-in health checks and error handling

---

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   AI Services   │
│                 │    │                 │    │                 │
│  • Next.js 16   │◄──►│  • FastAPI      │◄──►│  • Gemini API   │
│  • TypeScript   │    │  • Python 3.9   │    │  • LangChain    │
│  • Tailwind CSS │    │  • ChromaDB     │    │  • HuggingFace  │
│  • Axios        │    │  • Uvicorn      │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Interface│    │   API Endpoints │    │   Legal Data    │
│                 │    │                 │    │                 │
│  • Chat UI      │    │  • /health      │    │  • Constitution │
│  • Question Form│    │  • /query/      │    │  • Penal Code   │
│  • Error Handling│   │  • /docs        │    │  • Vector Store │
│  • Loading States│   │  • /            │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

---

## 🚀 Quick Start

### 🌐 Live Demo
Visit [Legal Assistant Live](https://your-legal-assistant.vercel.app) to try it immediately!

### ⚡ One-Click Deployment

#### Frontend (Vercel)
```bash
# Clone and deploy frontend
git clone https://github.com/TalhaaIqbal/Legal-Assistant.git
cd frontend
npm install
vercel --prod
```

#### Backend (Render)
1. Fork the repository
2. Connect to [Render.com](https://render.com)
3. Use `render.yaml` configuration
4. Set `GEMINI_API_KEY` environment variable

---

## 📦 Installation

### 📋 Prerequisites
- **Node.js** 16+ and npm
- **Python** 3.9+
- **Gemini API Key** from [Google AI Studio](https://makersuite.google.com/app/apikey)

### 🔧 Local Development Setup

#### 1. Clone Repository
```bash
git clone https://github.com/TalhaaIqbal/Legal-Assistant.git
cd Legal-Assistant
```

#### 2. Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp env.example .env
# Edit .env with your GEMINI_API_KEY

# Start backend server
uvicorn app:app --reload
```

#### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Set up environment variables
cp env.example .env.local
# Edit .env.local with your backend URL

# Start development server
npm run dev
```

#### 4. Access Applications
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

---

## ⚙️ Configuration

### 🔑 Environment Variables

#### Backend (.env)
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 📚 Legal Documents
The system uses these Pakistani legal documents:
- **Constitution of Pakistan 1973** (`backend/assets/pakistan_law.pdf`)
- **Pakistan Penal Code 1860** (`backend/assets/Pakistan Penal Code.pdf`)

### 🎛️ Customization
- **Model**: Change Gemini model in `backend/initialize.py`
- **Prompt**: Modify legal assistant prompt in `backend/initialize.py`
- **UI**: Customize theme in `frontend/app/globals.css`

---

## 🔧 Development

### 🛠️ Tech Stack

#### Frontend
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Deployment**: Vercel

#### Backend
- **Framework**: FastAPI
- **Language**: Python 3.9+
- **AI/ML**: LangChain, Google Gemini
- **Vector DB**: ChromaDB
- **Embeddings**: HuggingFace Sentence Transformers
- **Deployment**: Render

### 🔄 Development Workflow

#### 1. Make Changes
```bash
# Frontend changes
cd frontend
npm run dev

# Backend changes  
cd backend
uvicorn app:app --reload
```

#### 2. Test Changes
```bash
# Test API
cd frontend
node test-api.js

# Test frontend
# Open http://localhost:3000
```

#### 3. Commit Changes
```bash
git add .
git commit -m "Your commit message"
git push origin master
```

### 🧪 Testing

#### API Testing
```bash
# Run API tests
cd frontend
node test-api.js

# Test specific endpoints
curl http://localhost:8000/health
curl -X POST http://localhost:8000/query/ -H "Content-Type: application/json" -d '{"question": "What are basic rights?"}'
```

#### Frontend Testing
- Open browser to http://localhost:3000
- Test chat interface
- Verify responsive design

---

## 🌐 Deployment

### 📱 Production Deployment

#### Option 1: Automated (Recommended)
```bash
# Run deployment script
./deploy.sh
```

#### Option 2: Manual

##### Frontend (Vercel)
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `cd frontend && vercel --prod`

##### Backend (Render)
1. Connect GitHub to [Render.com](https://render.com)
2. Select repository
3. Use `render.yaml` configuration
4. Set environment variables

### 🌍 Custom Domains
- **Vercel**: Add custom domain in dashboard
- **Render**: Add custom domain in dashboard
- **DNS**: Update A records to point to deployment URLs

### 📊 Monitoring
- **Vercel Analytics**: Built-in performance metrics
- **Render Logs**: Application logs and health monitoring
- **GitHub Actions**: CI/CD pipeline monitoring

---

## 📚 API Documentation

### 🔗 Base URL
```
Production: https://your-api.onrender.com
Development: http://localhost:8000
```

### 🛠️ Endpoints

#### Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "qa_chain_ready": true,
  "service": "legal-assistant-api"
}
```

#### Legal Query
```http
POST /query/
Content-Type: application/json

{
  "question": "What are the basic rights of citizens?",
  "chat_history": []
}
```

**Response:**
```json
{
  "answer": "According to THE CONSTITUTION OF ISLAMIC REPUBLIC OF PAKISTAN, 1973, citizens are granted several basic rights...",
  "error": "service_unavailable" // Only if service is down
}
```

### 📖 Interactive Docs
Visit `/docs` for interactive API documentation (Swagger UI).

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

### 🎯 How to Contribute

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'Add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### 📝 Contribution Guidelines

- **Code Style**: Follow existing code patterns
- **Documentation**: Update README and API docs
- **Testing**: Add tests for new features
- **Commits**: Use clear, descriptive commit messages

### 🐛 Bug Reports

Please report bugs through [GitHub Issues](https://github.com/TalhaaIqbal/Legal-Assistant/issues) with:
- **Description**: Clear bug description
- **Steps to Reproduce**: How to reproduce the issue
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Environment**: OS, browser, version info

### 💡 Feature Requests

Request features through [GitHub Issues](https://github.com/TalhaaIqbal/Legal-Assistant/issues) with:
- **Feature Description**: Clear feature description
- **Use Case**: Why this feature is needed
- **Implementation Ideas**: How it could be implemented

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### 📜 Legal Notice

**⚖️ Important Disclaimer**: This Legal Assistant provides information for educational purposes only and does not constitute legal advice. Always consult with a qualified legal professional for specific legal matters.

---

## 🙏 Acknowledgments

- **Google AI** for Gemini API
- **LangChain** for AI framework
- **HuggingFace** for embeddings
- **Vercel** for frontend hosting
- **Render** for backend hosting
- **Pakistani Government** for legal documents

---

## 📞 Support & Contact

- **📧 Email**: [your-email@example.com](mailto:your-email@example.com)
- **🐛 Issues**: [GitHub Issues](https://github.com/TalhaaIqbal/Legal-Assistant/issues)
- **💬 Discussions**: [GitHub Discussions](https://github.com/TalhaaIqbal/Legal-Assistant/discussions)
- **📱 Twitter**: [@your-twitter](https://twitter.com/your-twitter)

---

<div align="center">

**⭐ Star this repository if it helped you!**

Made with ❤️ for legal accessibility in Pakistan

[![Built with Love](https://img.shields.io/badge/Built%20with%20❤️%20by-Pakistan-red.svg)](https://github.com/TalhaaIqbal)

</div>
