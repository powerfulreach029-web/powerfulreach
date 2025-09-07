import React, { useState, useEffect } from "react";
import "./proverbes.css";

// Image par défaut
import defaultProvImg from "../images/default.png";

// Charger les proverbes créés par l’utilisateur depuis localStorage
const storedContents = JSON.parse(localStorage.getItem("contents") || "[]");
const userProverbs = storedContents
  .filter((item) => item.type === "proverbe")
  .map((item) => ({
    id: item.id,
    text: item.text,
    author: item.author,
    category: item.category,
    img: item.img || defaultProvImg,
  }));

// === EXEMPLES DE PROVERBES ===
const defaultProverbs = [
  { id: 1, text: "L'arbre tombe, on l'entend ; la forêt pousse, pas un bruit.", author: "Proverbe africain", category: "Sagesse", img: require("../images/prov1.jpg") },
  { id: 2, text: "Qui veut voyager loin ménage sa monture.", author: "Proverbe français", category: "Patience", img: require("../images/prov2.jpg") },
  { id: 3, text: "Une main seule ne peut applaudir.", author: "Proverbe arabe", category: "Solidarité", img: require("../images/prov3.jpg") },
  { id: 4, text: "Quand on ne peut revenir en arrière, on ne doit se préoccuper que de la meilleure façon d’aller de l’avant.", author: "Proverbe chinois", category: "Vie", img: require("../images/prov4.jpg") },
  { id: 5, text: "Un homme sans culture, c’est comme un zèbre sans rayures.", author: "Proverbe africain", category: "Culture", img: require("../images/prov5.jpg") },
  { id: 6, text: "La patience est un arbre dont la racine est amère, mais dont les fruits sont très doux.", author: "Proverbe persan", category: "Patience", img: require("../images/prov6.jpg") },
];

// Fusionner par défaut + ajout utilisateur
const allProverbs = [...defaultProverbs, ...userProverbs];

// === MEILLEURS AUTEURS ===
const topAuthors = [
  { name: "Confucius", job: "Philosophe", img: require("../images/php 1.webp") },
  { name: "Platon", job: "Philosophe", img: require("../images/php 2.webp") },
  { name: "Victor Hugo", job: "Écrivain", img: require("../images/sctf 2.jpeg") },
  { name: "Sun Tzu", job: "Stratège", img: require("../images/sctf 3.webp") },
  { name: "Albert Einstein", job: "Physicien", img: require("../images/sctf 1.jpeg") },
];

// helpers pour normaliser et filtrer
const normalize = (s) => (s || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const matchesAuthor = (qAuthor, selected) => {
  const qa = normalize(qAuthor);
  const sa = normalize(selected);
  return qa.includes(sa) || sa.includes(qa);
};

export default function Proverbes() {
  const [likes, setLikes] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [message, setMessage] = useState(null);

  const proverbsPerPage = 9;

  // init likes depuis localStorage
  useEffect(() => {
    const storedLikes = JSON.parse(localStorage.getItem("likesProverbsMap") || "{}");
    const initial = {};
    allProverbs.forEach((p) => {
      initial[p.id] = {
        liked: (JSON.parse(localStorage.getItem("likedProverbs") || "[]")).includes(p.id),
        count: storedLikes[p.id]?.count || 0,
      };
    });
    setLikes(initial);
  }, []);

  const persistLikes = (newLikes) => {
    const counts = {};
    Object.keys(newLikes).forEach((k) => {
      counts[k] = { count: newLikes[k].count };
    });
    localStorage.setItem("likesProverbsMap", JSON.stringify(counts));

    const likedIds = Object.keys(newLikes)
      .filter((k) => newLikes[k].liked)
      .map((k) => Number(k));
    localStorage.setItem("likedProverbs", JSON.stringify(likedIds));
  };

  const handleLike = (id) => {
    setLikes((prev) => {
      const already = prev[id]?.liked;
      if (already) {
        setMessage("Vous avez déjà liké ce proverbe.");
        setTimeout(() => setMessage(null), 1800);
        return prev;
      }
      const next = { ...prev, [id]: { liked: true, count: (prev[id]?.count || 0) + 1 } };
      persistLikes(next);
      setMessage("Merci pour votre like 👍");
      setTimeout(() => setMessage(null), 1600);
      return next;
    });
  };

  const handleCopy = async (prov) => {
    const text = `"${prov.text}" — ${prov.author}`;
    try { await navigator.clipboard.writeText(text); setMessage("Proverbe copié !"); }
    catch { setMessage("Impossible de copier."); }
    setTimeout(() => setMessage(null), 1600);
  };

  const handleShare = async (prov) => {
    const shareData = { title: `${prov.author} — Proverbe`, text: `"${prov.text}" — ${prov.author}`, url: window.location.href };
    if (navigator.share) { try { await navigator.share(shareData); setMessage("Partage effectué !"); } catch { setMessage("Partage annulé."); } }
    else { try { await navigator.clipboard.writeText(shareData.text + " " + shareData.url); setMessage("Partage natif non disponible — texte copié."); } catch { setMessage("Partage impossible."); } }
    setTimeout(() => setMessage(null), 1600);
  };

  const startIndex = (currentPage - 1) * proverbsPerPage;
  const paginatedProverbs = allProverbs.slice(startIndex, startIndex + proverbsPerPage);

  // Filtrage par auteur et catégorie
  const displayedProverbs = allProverbs.filter((p) => {
    const authorMatch = selectedAuthor ? matchesAuthor(p.author, selectedAuthor) : true;
    const categoryMatch = selectedCategory ? p.category === selectedCategory : true;
    return authorMatch && categoryMatch;
  }).slice(startIndex, startIndex + proverbsPerPage);

  // Extraire toutes les catégories uniques
  const allCategories = Array.from(new Set(allProverbs.map((p) => p.category)));

  const handleSelectAuthor = (name) => { setSelectedAuthor(prev => prev === name ? null : name); setCurrentPage(1); };
  const handleSelectCategory = (cat) => { setSelectedCategory(prev => prev === cat ? null : cat); setCurrentPage(1); };

  const visibleAuthors = topAuthors.slice(0, 5);

  return (
    <div className="proverbes-container">
      <div className="filter-bar">
        <span>Filtrer par catégorie: </span>
        {allCategories.map((cat, i) => (
          <button
            key={i}
            className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => handleSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="proverbs-section">
        {selectedAuthor && <div className="author-title-block">
          <h2 className="author-title">Proverbes de {selectedAuthor}</h2>
          <button className="reset-filter" onClick={() => setSelectedAuthor(null)}>Afficher tous les proverbes</button>
        </div>}

        {displayedProverbs.length === 0 ? (
          <p>Aucun proverbe trouvé pour <strong>{selectedAuthor || selectedCategory}</strong>.</p>
        ) : (
          displayedProverbs.map((prov) => {
            const pLike = likes[prov.id] || { liked: false, count: 0 };
            return (
              <div key={prov.id} className="proverb-card">
                <img src={prov.img || defaultProvImg} alt={prov.author} className="proverb-author-img" />
                <p className="proverb-text">“{prov.text}”</p>
                <p className="proverb-author">{prov.author}</p>
                <p className="proverb-category">{prov.category}</p>
                <div className="proverb-actions">
                  <button className={`like-btn ${pLike.liked ? "liked" : ""}`} onClick={() => handleLike(prov.id)} disabled={!!pLike.liked}>
                    <svg className={`heart ${pLike.liked ? "filled" : ""}`} viewBox="0 0 24 24" width="20" height="20">
                      <path d="M12 21s-7.5-4.87-10.2-7.2C-0.4 10.3 3 6 6 6c1.9 0 3 1.2 3 1.2S11.1 6 13 6c3 0 6.4 4.3 4.2 7.8C19.5 16.13 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                    <span className="like-count">{pLike.count}</span>
                  </button>
                  <button className="copy-btn" onClick={() => handleCopy(prov)}>📋 Copier</button>
                  <button className="share-btn" onClick={() => handleShare(prov)}>🔗 Partager</button>
                </div>
              </div>
            );
          })
        )}

        {!selectedAuthor && !selectedCategory && (
          <div className="pagination">
            {currentPage > 1 && <button onClick={() => setCurrentPage(p => p - 1)}>⬅️ Retour</button>}
            {startIndex + proverbsPerPage < allProverbs.length && <button onClick={() => setCurrentPage(p => p + 1)}>Suivant ➡️</button>}
          </div>
        )}

        {message && <div className="small-msg">{message}</div>}
      </div>

      <div className="authors-section">
        <h3>Meilleurs auteurs</h3>
        {visibleAuthors.map((author, i) => (
          <div key={i} className={`author-card ${selectedAuthor === author.name ? "active" : ""}`} onClick={() => handleSelectAuthor(author.name)}>
            <img src={author.img} alt={author.name} className="author-img" />
            <div>
              <p className="author-name">{author.name}</p>
              <p className="author-job">{author.job}</p>
            </div>
          </div>
        ))}
        <p className="show-all"><a href="/auteurs">Afficher tout</a></p>
      </div>
    </div>
  );
}
