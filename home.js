import React, { useState } from "react";
import "./home.css";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    if (searchTerm.trim() === "") {
      alert("Veuillez entrer un mot clé.");
      return;
    }
    alert(`Recherche lancée pour : ${searchTerm}`);
  };

  const citationDuJour = {
    text: "La vie est un mystère qu'il faut vivre, et non un problème à résoudre.",
    author: "Gandhi",
    img: require("../images/cit 1.png"),
  };

  const proverbeDuJour = {
    text: "Quand le sage montre la lune, l’idiot regarde le doigt.",
    author: "Proverbe chinois",
    img: require("../images/php 1.webp"),
  };

  const authors = [
    "Gandhi", "Victor Hugo", "Einstein", "Bouddha",
    "Nietzsche", "Socrate", "Mandela", "Shakespeare",
    "Descartes", "Confucius", "Montesquieu", "Platon",
    "Aristote", "Newton", "Clémenceau", "Proverbe Japonais"
  ];

  // === Gestion perspective images ===
  const handleMouseMove = (e, id) => {
    const card = document.getElementById(id);
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = ((y / height) - 0.5) * 30; // inclinaison haut-bas
    const rotateY = ((x / width) - 0.5) * -30; // inclinaison gauche-droite
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  };

  const handleMouseLeave = (id) => {
    const card = document.getElementById(id);
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div className="home-container">
      {/* === SECTION 1 === */}
      <section className="hero-section">
        <h1 className="hero-title">La sagesse à votre portée.</h1>
        <h3 className="hero-subtitle">
          Explorez les meilleures des citations inspirantes et proverbes de valeurs pour changer chaque moment de votre vie.
        </h3>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Recherchez une citation, un auteur ou un proverbe..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={handleSearch}>Rechercher</button>
        </div>
      </section>

      {/* Citation & Proverbe du jour */}
      <section className="daily-section">
        <div className="daily-card">
          <h2 className="daily-title">Citation du jour</h2>
          <p className="daily-text">“{citationDuJour.text}”</p>
          <div className="daily-author">
            <img src={citationDuJour.img} alt={citationDuJour.author} />
            <span>{citationDuJour.author}</span>
          </div>
        </div>

        <div className="daily-card">
          <h2 className="daily-title">Proverbe du jour</h2>
          <p className="daily-text">“{proverbeDuJour.text}”</p>
          <div className="daily-author">
            <img src={proverbeDuJour.img} alt={proverbeDuJour.author} />
            <span>{proverbeDuJour.author}</span>
          </div>
        </div>
      </section>

      {/* Thèmes */}
      <section className="themes-section">
        <div className="theme-card">
          <h3>Motivation</h3>
          <p>
            Boostez votre journée avec des mots de sagesse inspirants.
          </p>
          <button onClick={() => (window.location.href = "/citations")}>
            Découvrir
          </button>
        </div>
        <div className="theme-card">
          <h3 className="green-title">Amour</h3>
          <p>
            Plongez dans les plus belles citations et proverbes sur le thème de l’amour.
          </p>
          <button onClick={() => (window.location.href = "/proverbes")}>
            Découvrir
          </button>
        </div>
        <div className="theme-card">
          <h3 className="green-title">Auteurs</h3>
          <p>
            Découvrez les auteurs derrière les mots qui vous inspirent.
          </p>
          <button onClick={() => (window.location.href = "/auteurs")}>
            Découvrir
          </button>
        </div>
      </section>

      {/* === SECTION 2 === */}
      <section className="scrolling-authors">
        <div className="marquee marquee-left">
          {authors.map((name, i) => (
            <button key={`row1-${i}`} className="author-btn">
              {name}
            </button>
          ))}
        </div>
        <div className="marquee marquee-right">
          {authors.slice().reverse().map((name, i) => (
            <button key={`row2-${i}`} className="author-btn">
              {name}
            </button>
          ))}
        </div>
        <div className="marquee marquee-left">
          {authors.sort().map((name, i) => (
            <button key={`row3-${i}`} className="author-btn">
              {name}
            </button>
          ))}
        </div>
      </section>

      {/* Image acc1 */}
      <div
        id="acc1"
        className="perspective-image"
        onMouseMove={(e) => handleMouseMove(e, "acc1")}
        onMouseLeave={() => handleMouseLeave("acc1")}
      >
        <img src={require("../images/acc1.jpg")} alt="Inspiration" />
      </div>

      {/* Trois containers alternés */}
      <section className="info-section">
        <div className="info-card left">
          <img src={require("../images/cit 2.webp")} alt="citation" />
          <p>
            Les citations nous rappellent chaque jour que nos pensées façonnent
            notre destin. Elles sont des éclats de lumière qui illuminent notre
            chemin et nous encouragent à persévérer dans nos rêves, même quand
            tout semble impossible. Elles éveillent en nous la confiance et la
            détermination.
          </p>
        </div>
        <div className="info-card right">
          <img src={require("../images/php 2.webp")} alt="proverbe" />
          <p>
            Les proverbes traversent les générations et véhiculent l’expérience
            de la sagesse collective. Ils sont de courts messages qui, bien que
            simples, renferment une profondeur immense. Ils nous guident dans nos
            choix et nous rappellent l’importance de l’équilibre, de la patience
            et de l’amour dans nos vies.
          </p>
        </div>
        <div className="info-card left">
          <img src={require("../images/sctf 1.jpeg")} alt="auteur" />
          <p>
            Derrière chaque citation et proverbe se cache un auteur, une âme qui
            a vécu et qui partage son expérience à travers les mots. Ces auteurs
            nous tendent la main depuis le passé, et leurs écrits continuent de
            transformer notre quotidien et d’inspirer les générations futures.
          </p>
        </div>
      </section>

      {/* Boutons citations et proverbes */}
      <div className="dual-buttons">
        <button
          className="citations-btn"
          onClick={() => (window.location.href = "/citations")}
        >
          Citations
        </button>
        <button
          className="proverbes-btn"
          onClick={() => (window.location.href = "/proverbes")}
        >
          Proverbes
        </button>
      </div>

      {/* Image acc2 */}
      <div
        id="acc2"
        className="perspective-image"
        onMouseMove={(e) => handleMouseMove(e, "acc2")}
        onMouseLeave={() => handleMouseLeave("acc2")}
      >
        <img src={require("../images/acc2.jpg")} alt="Inspiration 2" />
      </div>

      {/* Section Témoignages */}
      <section className="testimonials-section">
        <h2>Ils nous font confiance</h2>
        <div className="testimonials">
          <div className="testimonial-card">
            <p>« Ce site a transformé ma manière de voir la vie au quotidien. »</p>
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <span>- Marie D.</span>
          </div>
          <div className="testimonial-card">
            <p>« Chaque citation est une source d’énergie et de motivation. »</p>
            <div className="stars">⭐⭐⭐⭐</div>
            <span>- Paul N.</span>
          </div>
          <div className="testimonial-card">
            <p>« Les proverbes me rappellent les enseignements de ma grand-mère. »</p>
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <span>- Aïcha K.</span>
          </div>
        </div>
      </section>
    </div>
  );
}
