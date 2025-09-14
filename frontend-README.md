# Resume Builder Frontend

A modern React + TypeScript resume builder with AI optimization capabilities.

## 🚀 Features

- Interactive resume builder interface
- Real-time preview
- AI-powered resume optimization
- Changes comparison view
- Print-ready output
- Responsive design

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## 🔧 Development Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your backend URL
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open browser:** http://localhost:5173

## 🌐 Environment Variables

Create a `.env.local` file:

```env
VITE_API_URL=http://localhost:8080  # Development
# VITE_API_URL=https://your-backend.onrender.com  # Production
```

## 📦 Deployment

This project is configured for deployment on **Vercel**.

### Deploy to Vercel:

1. **Connect your GitHub repository to Vercel**
2. **Set environment variables in Vercel dashboard:**
   - `VITE_API_URL=https://your-backend.onrender.com`
3. **Deploy** - Vercel will automatically build and deploy

### Build Commands:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## 🔗 Backend Repository

The backend API is deployed separately. See the backend repository for API documentation.

## 📱 Usage

1. **Fill in your resume information** in the form
2. **Preview your resume** in real-time
3. **Add a job description** for AI optimization
4. **Click "Optimize with AI"** to get tailored content
5. **Use "View Changes"** to see what was optimized
6. **Print or save** your optimized resume
