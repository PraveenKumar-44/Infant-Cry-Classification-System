import React from "react";
import "./Home.css";
import babyImage from "../assets/baby.png";

export default function Home() {
  return (
    <div className="home-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-logo">👶 DeepInfant</div>
        <ul className="navbar-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#importance">Importance</a></li>
          <li><a href="#howitworks">How It Works</a></li>
          <li><a href="/predict">Predict</a></li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero-section fade-in">
        <div className="hero-content">
          <h1>Understanding Infant Cries with AI 🍼</h1>
          <p>
            DeepInfant uses <strong>Audio Transformers</strong> to decode
            the subtle cues in baby cries — helping parents understand their
            baby’s needs more accurately and compassionately.
          </p>
        </div>
        <img src={babyImage} alt="Baby" className="hero-img" />
      </section>

      {/* IMPORTANCE SECTION */}
      <section id="importance" className="importance-section">
        <h2>Why Baby Crying is Important 💡</h2>
        <p>
          Crying is a baby’s <strong>first form of communication</strong>.
          Before they can speak, it’s how they express hunger, tiredness,
          discomfort, or pain. Recognizing these cues helps ensure
          well-being and strengthen parent–child bonds.
        </p>
        <ul>
          <li>🍼 <strong>Feeding cues:</strong> Identify hunger before distress escalates.</li>
          <li>💤 <strong>Sleep needs:</strong> Detect tiredness and maintain healthy sleep cycles.</li>
          <li>🤒 <strong>Discomfort or pain:</strong> Early recognition helps prevent issues like colic.</li>
          <li>🤱 <strong>Bonding:</strong> Understanding cries builds stronger emotional connections.</li>
        </ul>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="howitworks" className="how-section">
        <h2>How DeepInfant Works 🔍</h2>
        <p>
          Our AI model is based on the <strong>Audio Spectrogram Transformer (AST)</strong>,
          which listens to the acoustic and temporal patterns of infant cries to decode emotions.
        </p>
        <div className="steps">
          <div className="step-card">
            <h3>Step 1</h3>
            <p>Upload or record a short baby cry clip.</p>
          </div>
          <div className="step-card">
            <h3>Step 2</h3>
            <p>We convert the audio into a spectrogram representation.</p>
          </div>
          <div className="step-card">
            <h3>Step 3</h3>
            <p>The AST model extracts deep features — pitch, tone, and intensity.</p>
          </div>
          <div className="step-card">
            <h3>Step 4</h3>
            <p>The model predicts the emotional state like hunger or discomfort.</p>
          </div>
        </div>
      </section>

      {/* CREATOR FOOTER */}
      <footer className="creator-footer">
        <p>
          👨‍💻 Created by <strong>Praveen Kumar S</strong>  
          <br />
          📧 <a href="mailto:praveenkumar@example.com">praveenkumar@example.com</a>
        </p>
        <p>© 2025 DeepInfant — Empowering Parents with AI 💙</p>
      </footer>
    </div>
  );
}
