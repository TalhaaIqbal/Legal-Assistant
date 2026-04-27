# 🚀 Legal Assistant Deployment Guide

## Free Hosting Options

### Recommended Stack:
- **Frontend**: Vercel (Next.js) - Free tier
- **Backend**: Render (Python FastAPI) - Free tier
- **Database**: Built-in vector store (ChromaDB) - No external DB needed

---

## 📋 Prerequisites

1. **GitHub Account** - Required for both platforms
2. **Gemini API Key** - Already configured in `.env`
3. **Domain Names** (Optional) - Custom domains for professional look

---

## 🌐 Frontend Deployment (Vercel)

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Create vercel.json
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "env": {
    "NEXT_PUBLIC_API_URL": "@backend_url"
  }
}
```

### Step 3: Deploy
```bash
cd frontend
vercel --prod
```

---

## 🔧 Backend Deployment (Render)

### Step 1: Create render.yaml
```yaml
services:
  - type: web
    name: legal-assistant-api
    env: python
    plan: free
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn app:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: GEMINI_API_KEY
        sync: false
      - key: PYTHON_VERSION
        value: 3.9
```

### Step 2: Create requirements.txt
```txt
fastapi==0.104.1
uvicorn==0.24.0
langchain-google-genai==1.0.5
langchain-community==0.0.13
langchain-huggingface==0.0.1
langchain-text-splitters==0.0.1
langchain-classic==0.2.2
chromadb==0.4.18
sentence-transformers==2.2.2
python-dotenv==1.0.0
pypdf==3.17.0
pydantic==2.5.0
python-multipart==0.0.6
```

### Step 3: Deploy to Render
1. Push code to GitHub
2. Connect GitHub to Render
3. Select repository and deploy

---

## 🔐 Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
```

### Backend (.env)
```env
GEMINI_API_KEY=your_gemini_api_key
```

---

## 📱 Alternative Free Options

### Option 1: Railway (Backend)
- Similar to Render
- Free tier: $5/month credit
- Good for Python APIs

### Option 2: Fly.io (Backend)
- Free tier: 160 shared CPU-hours/month
- More complex setup
- Better performance

### Option 3: Netlify (Frontend)
- Alternative to Vercel
- Similar features
- Free tier available

---

## ⚡ Quick Deploy Commands

### Frontend (Vercel)
```bash
cd frontend
vercel --prod
```

### Backend (Render)
```bash
# Via GitHub integration
git add .
git commit -m "Deploy to production"
git push origin main
```

---

## 🔄 CI/CD Setup

### GitHub Actions (Optional)
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 📊 Monitoring & Analytics

### Vercel Analytics
- Built-in performance metrics
- User analytics
- Error tracking

### Render Logs
- Application logs
- Performance metrics
- Error monitoring

---

## 🛠️ Troubleshooting

### Common Issues:
1. **CORS Errors**: Update backend CORS settings
2. **API Key Issues**: Check environment variables
3. **Build Failures**: Verify requirements.txt
4. **Timeout Issues**: Adjust API timeouts

### Solutions:
```python
# Backend CORS fix
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 💰 Cost Breakdown

### Free Tier Limits:
- **Vercel**: 100GB bandwidth/month
- **Render**: 750 hours/month
- **Gemini API**: Free tier available

### Estimated Monthly Cost: $0

---

## 🚀 Production Checklist

- [ ] Update API URLs in frontend
- [ ] Set environment variables
- [ ] Test all endpoints
- [ ] Configure custom domain (optional)
- [ ] Set up monitoring
- [ ] Test error handling
- [ ] Validate CORS settings

---

## 📞 Support

### Documentation:
- [Vercel Docs](https://vercel.com/docs)
- [Render Docs](https://render.com/docs)

### Community:
- Discord servers
- GitHub issues
- Stack Overflow

---

**🎉 Your Legal Assistant will be live and accessible to users worldwide!**
