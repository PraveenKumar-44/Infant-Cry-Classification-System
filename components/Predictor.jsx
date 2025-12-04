import React, { useState } from "react";
import "./Predictor.css";
import { Link } from "react-router-dom"; // ✅ Added for home navigation

export default function Predictor() {
  const [file, setFile] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Please upload an audio file first.");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setPrediction(data);
    } catch (error) {
      alert("Prediction failed. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const getImageForPrediction = (label) => {
    if (!label) return null;
    try {
      return require(`../assets/${label.toLowerCase()}.png`);
    } catch {
      return null;
    }
  };

  return (
    <div className="predictor-page">
      <div className="header-section">
        {/* ✅ Added Home button on top right */}
        <Link to="/" className="home-button">🏠 Home</Link>

        <h1>Infant Cry Predictor 🎧</h1>
        <p>
          Upload a short audio clip (≤5 seconds) of your baby’s cry to analyze
          their emotional state using our AI-powered DeepInfant model.
        </p>
      </div>

      <div className="predictor-card fade-in">
        <div className="upload-section">
          <input type="file" accept=".wav" onChange={handleFileChange} />
          {file && (
            <p className="filename">
              {file.name.length > 60 ? file.name.slice(0, 60) + "..." : file.name}
            </p>
          )}
          <button onClick={handleUpload} disabled={loading}>
            {loading ? "Analyzing..." : "Predict"}
          </button>
        </div>

        {prediction && (
          <div className="result-card slide-up">
            <h2>Prediction Result</h2>
            <p>
              <strong>Emotion:</strong>{" "}
              <span className="highlight">{prediction.predicted_label}</span>
            </p>
            <p>
              <strong>Confidence:</strong>{" "}
              {(prediction.confidence * 100).toFixed(2)}%
            </p>

            {getImageForPrediction(prediction.predicted_label) && (
              <img
                src={getImageForPrediction(prediction.predicted_label)}
                alt={prediction.predicted_label}
                className="emotion-image"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
