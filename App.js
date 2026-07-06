import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  // const handleSubmit = async () => {
  //   if (!text.trim()) {
  //     alert("Please paste your resume.");
  //     return;
  //   }

  //   setLoading(true);
  //   setAnalysis(null);

  //   try {
  //     const res = await fetch("http://localhost:5000/stream-summarize", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ text }),
  //     });

  //     const reader = res.body.getReader();
  //     const decoder = new TextDecoder();

  //     let result = "";

  //     while (true) {
  //       const { value, done } = await reader.read();

  //       if (done) break;

  //       result += decoder.decode(value);
  //     }

  //     const parsed = JSON.parse(result);
  //     setAnalysis(parsed);
  //   } catch (err) {
  //     console.error(err);
  //     alert("Unable to analyze resume.");
  //   }

  //   setLoading(false);
  // };

  const handleSubmit = async () => {
  try {
    const res = await fetch("http://localhost:5000/stream-summarize", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await res.json();

    setAnalysis(data);

  } catch (err) {
    console.error(err);
    alert("Unable to analyze resume.");
  }
};

  const renderBadges = (items, className) => (
    <div>
      {items &&
        items.map((item, index) => (
          <span key={index} className={className}>
            {item}
          </span>
        ))}
    </div>
  );

  const renderList = (items) => (
    <ul>
      {items &&
        items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
  );

  return (
    <div className="container">

      <h1>🚀 AI Resume Analyzer</h1>

      <textarea
        placeholder="Paste your resume here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

      {loading && <div className="loader"></div>}

      {analysis && (
        <>

          <div className="score-container">

            <div className="score-card">
              <h3>Overall Score</h3>

              <h1>{analysis.overall_score}/100</h1>

              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${analysis.overall_score}%` }}
                ></div>
              </div>
            </div>

            <div className="score-card">
              <h3>ATS Score</h3>

              <h1>{analysis.ats_score}/100</h1>

              <div className="progress">
                <div
                  className="progress-fill blue"
                  style={{ width: `${analysis.ats_score}%` }}
                ></div>
              </div>
            </div>

          </div>

          <div className="cards-grid">

            <div className="card">
              <h2>📝 Summary</h2>
              <p>{analysis.summary}</p>
            </div>

            <div className="card">
              <h2>👨‍💼 Experience</h2>
              <p>{analysis.experience_level}</p>
            </div>

            <div className="card">
              <h2>💻 Technical Skills</h2>
              {renderBadges(analysis.technical_skills, "badge")}
            </div>

            <div className="card">
              <h2>🤝 Soft Skills</h2>
              {renderBadges(analysis.soft_skills, "badge-green")}
            </div>

            <div className="card">
              <h2>❌ Missing Skills</h2>
              {renderBadges(analysis.missing_skills, "badge-red")}
            </div>

            <div className="card">
              <h2>⭐ Strengths</h2>
              {renderList(analysis.strengths)}
            </div>

            <div className="card">
              <h2>📈 Improvements</h2>
              {renderList(analysis.improvements)}
            </div>

            <div className="card">
              <h2>🎯 Recommended Roles</h2>
              {renderList(analysis.recommended_roles)}
            </div>

          </div>

        </>
      )}
    </div>
  );
}

export default App;