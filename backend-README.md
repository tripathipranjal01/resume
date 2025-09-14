# Resume Builder API Backend

Go-based REST API for AI-powered resume optimization using OpenAI GPT-4.

## 🚀 Features

- Resume optimization using OpenAI GPT-4
- RESTful API endpoints
- CORS enabled for frontend integration
- Environment-based configuration
- Health check endpoint

## 🛠️ Tech Stack

- **Language**: Go (Golang)
- **AI**: OpenAI GPT-4 API
- **Deployment**: Render.com

## 🔧 API Endpoints

### Resume Optimization
```http
POST /api/optimize-resume
Content-Type: application/json

{
  "resume_data": {
    "personalInfo": { ... },
    "summary": "...",
    "workExperience": [ ... ]
  },
  "job_description": "..."
}
```

### Health Check
```http
GET /health
```

## 🔧 Development Setup

1. **Install Go** (version 1.21+)

2. **Clone the repository:**
   ```bash
   git clone <your-backend-repo>
   cd resume-builder-api
   ```

3. **Install dependencies:**
   ```bash
   go mod tidy
   ```

4. **Set environment variables:**
   ```bash
   export OPENAI_API_KEY="your-openai-api-key"
   export FRONTEND_URL="http://localhost:5173"  # Development
   export PORT="8080"  # Optional, defaults to 8080
   ```

5. **Run the server:**
   ```bash
   go run main.go
   ```

6. **Server runs on:** http://localhost:8080

## 🌐 Environment Variables

Required environment variables:

```env
OPENAI_API_KEY=sk-...your-openai-api-key
FRONTEND_URL=https://your-frontend.vercel.app
PORT=8080  # Optional, Render sets this automatically
```

## 📦 Deployment on Render

### Automatic Deployment:

1. **Connect your GitHub repository to Render**
2. **Create a Web Service**
3. **Set the following:**
   - **Build Command**: `go build -o bin/main main.go`
   - **Start Command**: `./bin/main`
   - **Environment Variables**:
     - `OPENAI_API_KEY`: Your OpenAI API key
     - `FRONTEND_URL`: Your Vercel frontend URL

### Manual Deploy Commands:
```bash
# Build
go build -o bin/main main.go

# Run
./bin/main
```

## 🔐 Security

- OpenAI API key is stored as environment variable
- CORS is configured to only allow requests from your frontend domain
- No sensitive data is logged

## 🧪 Testing

Test the API endpoints:

```bash
# Health check
curl https://your-api.onrender.com/health

# Resume optimization (replace with your data)
curl -X POST https://your-api.onrender.com/api/optimize-resume \
  -H "Content-Type: application/json" \
  -d '{"resume_data": {...}, "job_description": "..."}'
```

## 📝 API Response Format

```json
{
  "summary": "Optimized professional summary...",
  "workExperience": [
    {
      "id": "1",
      "position": "Software Engineer",
      "company": "Company Name",
      "duration": "2020 - Present",
      "responsibilities": [
        "Optimized responsibility 1...",
        "Optimized responsibility 2..."
      ]
    }
  ]
}
```
