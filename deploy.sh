#!/bin/bash

echo "🚀 Legal Assistant Deployment Script"
echo "=================================="

# Check if we're in the right directory
if [ ! -d "frontend" ] || [ ! -d "backend" ]; then
    echo "❌ Error: frontend and backend directories not found"
    echo "Please run this script from the legal assistant root directory"
    exit 1
fi

echo "✅ Directory structure verified"

# Check for required files
if [ ! -f "frontend/vercel.json" ]; then
    echo "❌ Error: frontend/vercel.json not found"
    exit 1
fi

if [ ! -f "backend/render.yaml" ]; then
    echo "❌ Error: backend/render.yaml not found"
    exit 1
fi

echo "✅ Deployment files verified"

# Frontend deployment
echo ""
echo "📱 Deploying Frontend to Vercel..."
cd frontend

if command -v vercel &> /dev/null; then
    echo "🔧 Installing Vercel CLI if not present..."
    npm i -g vercel
fi

echo "🚀 Deploying to Vercel..."
vercel --prod
cd ..

echo ""
echo "🔧 Backend Deployment Instructions:"
echo "=================================="
echo "1. Push your code to GitHub:"
echo "   git add ."
echo "   git commit -m 'Ready for deployment'"
echo "   git push origin main"
echo ""
echo "2. Go to https://render.com and:"
echo "   - Connect your GitHub account"
echo "   - Select this repository"
echo "   - Use the render.yaml file"
echo "   - Set GEMINI_API_KEY environment variable"
echo ""
echo "3. After deployment, update frontend URL:"
echo "   - Get your backend URL from Render"
echo "   - Update NEXT_PUBLIC_API_URL in Vercel"
echo ""
echo "🎉 Deployment guide complete!"
echo "📖 See DEPLOYMENT.md for detailed instructions"
