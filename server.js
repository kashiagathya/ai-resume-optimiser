require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const connectDB = require("./config/db");
const Resume = require("./models/Resume");

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/stream-summarize", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        error: "Resume text is required",
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are an ATS Resume Analyzer.

Analyze the resume and return ONLY valid JSON.

{
  "summary": "",
  "overall_score": 0,
  "ats_score": 0,
  "experience_level": "",
  "technical_skills": [],
  "soft_skills": [],
  "missing_skills": [],
  "strengths": [],
  "improvements": [],
  "recommended_roles": []
}

Rules:
- Return ONLY JSON.
- Do NOT wrap the response inside \`\`\`json.
- overall_score must be between 0 and 100.
- ats_score must be between 0 and 100.

Resume:
${text}
`;

    // Generate response
    const result = await model.generateContent(prompt);

    let response = result.response.text();

    // Remove markdown if Gemini adds it
    response = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    console.log("Gemini Response:");
    console.log(response);

    let parsed;

    try {
      parsed = JSON.parse(response);
    } catch (err) {
      console.error("Invalid JSON returned by Gemini");
      console.log(response);

      return res.status(500).json({
        error: "Gemini returned invalid JSON",
      });
    }

    // Save into MongoDB
    await Resume.create({
      resume: text,
      summary: parsed.summary,
      overall_score: parsed.overall_score,
      ats_score: parsed.ats_score,
      experience_level: parsed.experience_level,
      technical_skills: parsed.technical_skills,
      soft_skills: parsed.soft_skills,
      missing_skills: parsed.missing_skills,
      strengths: parsed.strengths,
      improvements: parsed.improvements,
      recommended_roles: parsed.recommended_roles,
    });

    // Return JSON to React
    res.json(parsed);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});