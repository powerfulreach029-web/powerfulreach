import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./auteurs.css";

// Images exemple
import sctf1 from "../images/sctf 1.jpeg";
import sctf2 from "../images/sctf 2.jpeg";
import sctf3 from "../images/sctf 3.webp";
import php1 from "../images/php 1.webp";
import php2 from "../images/php 2.webp";
import defaultImg from "../images/default.png";

export default function Auteurs() {
  const navigate = useNavigate();
  const [authorsList, setAuthorsList] = useState([]);
  const [bestAuthors, setBestAuthors] = useState([]);
  const [selectedTheme, setSelectedTheme] = useState(""); // thème sélectionné

  useEffect(() => {
    const staticAuthors = [
      "Albert Camus",
      "Albert Einstein",
      "Aristote",
      "Bouddha",
      "Confucius",
      "Descartes",
      "Gandhi",
      "Molière",
      "Nietzsche",
      "Platon",
      "Socrate",
      "Victor Hugo",
    ];

    const staticBestAuthors = [
      { name: "Albert Einstein", category: "Science", img: sctf1 },
      { name: "Victor Hugo", category: "Littérature", img: sctf2 },
      { name: "Isaac Newton", category: "Science", img: sctf3 },
      { name: "Platon", category: "Philosophie", img: php1 },
      { name: "Aristote", category: "Philosophie", img: php2 },
    ];

    const userContents = JSON.parse(localStorage.getItem("contents") || "[]");
    const userAuthors = Array.from(new Set(userContents.map(c => c.author).filter(Boolean)));

    setAuthorsList(Array.from(new Set([...staticAuthors, ...userAuthors])).sort((a, b) => a.localeCompare(b)));

    const mergedBestAuthors = [
      ...staticBestAuthors,
      ...userAuthors
        .filter(a => !staticBestAuthors.some(sa => sa.name === a))
        .map(a => ({ name: a, category: "Utilisateur", img: defaultImg }))
    ];
    setBestAuthors(mergedBestAuthors);
  }, []);

  const handleAuthorClick = (authorName) => {
    navigate(`/citations?author=${encodeURIComponent(authorName)}&theme=${encodeURIComponent(selectedTheme)}`);
  };

  const handleThemeClick = (theme) => {
    setSelectedTheme(prev => prev === theme ? "" : theme);
    // Naviguer vers la page avec thème sélectionné
    navigate(`/citations?theme=${encodeURIComponent(theme)}`);
  };

  return (
    <div className="auteurs-container">
      <div className="auteurs-left">
        <h2 className="section-title">Liste des Auteurs</h2>
        <div className="auteurs-list">
          <div className="auteurs-column">
            {authorsList.slice(0, Math.ceil(authorsList.length / 2)).map((author, index) => (
              <p 
                key={index} 
                className="author-name clickable"
                onClick={() => handleAuthorClick(author)}
              >
                {author}
              </p>
            ))}
          </div>
          <div className="auteurs-column">
            {authorsList.slice(Math.ceil(authorsList.length / 2)).map((author, index) => (
              <p 
                key={index} 
                className="author-name clickable"
                onClick={() => handleAuthorClick(author)}
              >
                {author}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="auteurs-right">
        <h2>Suivez-nous sur nos réseaux</h2>
        <p>
          Chaque jour nous vous présentons les meilleures citations !  
          Développez-vous, trouvez vos inspirations et partagez avec vos amis.  
          Suivez-nous sur WhatsApp, Facebook et LinkedIn.
        </p>
        <div className="social-buttons">
          <button className="social-btn whatsapp">📱 WhatsApp</button>
          <button className="social-btn facebook">📘 Facebook</button>
          <button className="social-btn linkedin">💼 LinkedIn</button>
        </div>

        <h2 className="section-title">Thèmes</h2>
        <div className="themes">
          {["Inspiration", "Amour", "Amitié", "Liberté"].map((theme, idx) => (
            <button 
              key={idx} 
              className={`theme-btn ${selectedTheme === theme ? "active" : ""}`}
              onClick={() => handleThemeClick(theme)}
            >
              {theme}
            </button>
          ))}
        </div>

        <h2 className="section-title">Meilleurs auteurs</h2>
        <div className="best-authors">
          {bestAuthors.map((author, index) => (
            <div 
              key={index} 
              className="best-author-card clickable"
              onClick={() => handleAuthorClick(author.name)}
            >
              <img src={author.img} alt={author.name} className="best-author-img" />
              <div>
                <p className="best-author-name">{author.name}</p>
                <p className="best-author-category">{author.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
