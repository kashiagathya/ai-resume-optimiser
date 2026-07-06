# 🚀 AI Resume Analyzer

An AI-powered Resume Analyzer built using **React**, **Node.js**, **Express**, **Google Gemini AI**, and **MongoDB Atlas**.

The application analyzes resumes using Google's Gemini AI model and provides ATS scores, resume quality insights, missing skills, strengths, improvements, and recommended job roles.

---

# 📸 Demo

> *(Add screenshots here later)*

- Home Page
- Resume Analysis
- MongoDB Saved Results

---

# ✨ Features

- AI Resume Analysis using Gemini 2.5 Flash
- ATS Score (0-100)
- Overall Resume Score
- Resume Summary
- Experience Level Detection
- Technical Skills Identification
- Soft Skills Detection
- Missing Skills Suggestions
- Resume Strengths
- Improvement Suggestions
- Recommended Job Roles
- MongoDB Atlas Integration
- Responsive UI
- Professional Dashboard Layout

---

# 🛠 Tech Stack

## Frontend

- React
- CSS3
- Fetch API

## Backend

- Node.js
- Express.js
- Google Gemini API

## Database

- MongoDB Atlas
- Mongoose

---

# 📂 Project Structure

```
ai-resume-optimiser/

│
├── backend/
│   ├── config/
│   │      db.js
│   │
│   ├── models/
│   │      Resume.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   └── resume-ai/
│       ├── src/
│       │     App.js
│       │     App.css
│       │
│       ├── package.json
│       └── public/
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/<your-username>/ai-resume-analyzer.git
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env`

```env
PORT=5000

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Run

```bash
node server.js
```

Expected

```
Server running on 5000
MongoDB Connected
```

---

## Frontend Setup

```bash
cd frontend/resume-ai

npm install

npm start
```

Application runs on

```
http://localhost:3000
```

---

# 📡 API

## Analyze Resume

```
POST /stream-summarize
```

Request

```json
{
  "text": "Resume content..."
}
```

Response

```json
{
  "summary": "...",
  "overall_score": 88,
  "ats_score": 92,
  "experience_level": "Lead",
  "technical_skills": [],
  "soft_skills": [],
  "missing_skills": [],
  "strengths": [],
  "improvements": [],
  "recommended_roles": []
}
```

---

# 💾 MongoDB Schema

Each analysis is stored in MongoDB.

Example document

```json
{
  "resume": "...",
  "summary": "...",
  "overall_score": 88,
  "ats_score": 92,
  "experience_level": "Lead",
  "technical_skills": [],
  "soft_skills": [],
  "missing_skills": [],
  "strengths": [],
  "improvements": [],
  "recommended_roles": [],
  "createdAt": "2026-07-06"
}
```

---

# 📊 Current Progress

## ✅ Day 1

- Project setup
- Gemini API integration
- Resume analysis prompt
- Basic backend

---

## ✅ Day 2

- MongoDB Atlas integration
- Store AI analysis
- JSON parsing
- Backend improvements
- Error handling

---

## ✅ Day 3

- Professional React Dashboard
- Score Cards
- Progress Bars
- Technical Skills
- Soft Skills
- Missing Skills
- Strengths
- Improvements
- Recommended Roles
- Responsive Layout

---

# 🚧 Upcoming Features

- PDF Resume Upload
- DOCX Upload
- Resume Text Extraction
- Resume History
- User Authentication
- Download Analysis as PDF
- Dark Mode
- AI Cover Letter Generator
- Interview Question Generator
- Resume Comparison
- Job Description Matching
- Keyword Optimization

---

# 📷 Screenshots

## Dashboard

*(Add screenshot here)*

---

## MongoDB Atlas

*(Add screenshot here)*

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Push your branch
5. Create a Pull Request

---

# 👨‍💻 Author

**Kashinath Hiremath**

Frontend Developer | Angular | React | JavaScript | Node.js | AI Enthusiast

GitHub:
https://github.com/<your-username>

LinkedIn:
https://linkedin.com/in/<your-profile>

---

# ⭐ Support

If you found this project useful, please give it a ⭐ on GitHub.
