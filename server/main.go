package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
)

// OpenAI API structures
type OpenAIMessage struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type OpenAIRequest struct {
	Model       string          `json:"model"`
	Messages    []OpenAIMessage `json:"messages"`
	Temperature float64         `json:"temperature"`
}

type OpenAIChoice struct {
	Message OpenAIMessage `json:"message"`
}

type OpenAIResponse struct {
	Choices []OpenAIChoice `json:"choices"`
}

// Request/Response structures
type WorkExperience struct {
	ID               string   `json:"id"`
	Position         string   `json:"position"`
	Company          string   `json:"company"`
	Duration         string   `json:"duration"`
	Location         string   `json:"location"`
	Responsibilities []string `json:"responsibilities"`
}

type PersonalInfo struct {
	Name      string `json:"name"`
	Title     string `json:"title"`
	Phone     string `json:"phone"`
	Email     string `json:"email"`
	Location  string `json:"location"`
	LinkedIn  string `json:"linkedin"`
	Portfolio string `json:"portfolio"`
}

type ResumeData struct {
	PersonalInfo   PersonalInfo     `json:"personalInfo"`
	Summary        string           `json:"summary"`
	WorkExperience []WorkExperience `json:"workExperience"`
}

type OptimizeRequest struct {
	ResumeData     ResumeData `json:"resume_data"`
	JobDescription string     `json:"job_description"`
}

type OptimizedResponse struct {
	Summary        string           `json:"summary"`
	WorkExperience []WorkExperience `json:"workExperience"`
}

func getOpenAIKey() string {
	key := os.Getenv("OPENAI_API_KEY")
	if key == "" {
		log.Fatal("OPENAI_API_KEY environment variable is required")
	}
	return key
}

func enableCORS(w http.ResponseWriter) {
	// Get frontend URL from environment variable or use default for development
	frontendURL := os.Getenv("FRONTEND_URL")
	if frontendURL == "" {
		frontendURL = "*" // Allow all origins for development
	}

	w.Header().Set("Access-Control-Allow-Origin", frontendURL)
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
}

func callOpenAI(prompt string) (string, error) {
	url := "https://api.openai.com/v1/chat/completions"

	messages := []OpenAIMessage{
		{
			Role: "system",
			Content: `You are a professional resume optimization assistant. Given a job description and resume data, optimize the summary and work experience descriptions to better match the job requirements. 

Return your response as a valid JSON object with this exact structure:
{
  "summary": "optimized summary text",
  "workExperience": [
    {
      "id": "keep original id",
      "position": "keep original position",
      "company": "keep original company", 
      "duration": "keep original duration",
      "responsibilities": ["optimized responsibility 1", "optimized responsibility 2", ...]
    }
  ]
}

Focus on:
1. Using keywords from the job description
2. Quantifying achievements where possible
3. Highlighting relevant skills and experiences
4. Maintaining professional tone
5. Keeping the same structure but improving content relevance`,
		},
		{
			Role:    "user",
			Content: prompt,
		},
	}

	requestBody := OpenAIRequest{
		Model:       "gpt-4o-mini",
		Messages:    messages,
		Temperature: 0.7,
	}

	jsonData, err := json.Marshal(requestBody)
	if err != nil {
		return "", fmt.Errorf("error marshaling request: %v", err)
	}

	req, err := http.NewRequest("POST", url, bytes.NewBuffer(jsonData))
	if err != nil {
		return "", fmt.Errorf("error creating request: %v", err)
	}

	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+getOpenAIKey())

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return "", fmt.Errorf("error making request: %v", err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return "", fmt.Errorf("error reading response: %v", err)
	}

	if resp.StatusCode != http.StatusOK {
		return "", fmt.Errorf("OpenAI API error: %s", string(body))
	}

	var openAIResp OpenAIResponse
	err = json.Unmarshal(body, &openAIResp)
	if err != nil {
		return "", fmt.Errorf("error unmarshaling response: %v", err)
	}

	if len(openAIResp.Choices) == 0 {
		return "", fmt.Errorf("no choices in OpenAI response")
	}

	return openAIResp.Choices[0].Message.Content, nil
}

func optimizeResumeHandler(w http.ResponseWriter, r *http.Request) {
	enableCORS(w)

	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	if r.Method != "POST" {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req OptimizeRequest
	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Create prompt for OpenAI
	resumeJSON, _ := json.MarshalIndent(req.ResumeData, "", "  ")
	prompt := fmt.Sprintf(`Job Description:
%s

Current Resume Data:
%s

Please optimize the summary and work experience descriptions to better match this job description. Return the response as valid JSON.`, req.JobDescription, string(resumeJSON))

	// Call OpenAI
	response, err := callOpenAI(prompt)
	if err != nil {
		log.Printf("OpenAI API error: %v", err)
		http.Error(w, "Failed to optimize resume", http.StatusInternalServerError)
		return
	}

	// Clean the response (remove markdown code blocks if present)
	response = strings.TrimSpace(response)
	if strings.HasPrefix(response, "```json") {
		response = strings.TrimPrefix(response, "```json")
		response = strings.TrimSuffix(response, "```")
		response = strings.TrimSpace(response)
	}

	// Parse the OpenAI response
	var optimizedData OptimizedResponse
	err = json.Unmarshal([]byte(response), &optimizedData)
	if err != nil {
		log.Printf("Error parsing OpenAI response: %v", err)
		log.Printf("Raw response: %s", response)
		http.Error(w, "Failed to parse optimization results", http.StatusInternalServerError)
		return
	}

	for i, orig := range req.ResumeData.WorkExperience {
		if i < len(optimizedData.WorkExperience) {
			optimizedData.WorkExperience[i].Location = orig.Location
		}
	}

	// Return the optimized data
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(optimizedData)
}

func main() {
	http.HandleFunc("/api/optimize-resume", optimizeResumeHandler)

	// Health check endpoint for Render
	http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		enableCORS(w)
		w.WriteHeader(http.StatusOK)
		w.Write([]byte("OK"))
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	log.Printf("Frontend URL: %s", os.Getenv("FRONTEND_URL"))
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
