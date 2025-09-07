import React, { useState, useEffect } from "react";
import "./citations.css";

// === EXEMPLES DE CITATIONS (par défaut) ===
const defaultQuotes = [
  { id: 1, text: "La vie est un mystère qu'il faut vivre, et non un problème à résoudre.", author: "Gandhi", category: "Vie", img: require("../images/cit 1.png") },
  { id: 2, text: "Le succès, c'est tomber sept fois, se relever huit.", author: "Proverbe japonais", category: "Motivation", img: require("../images/cit 2.webp") },
  { id: 3, text: "Il n'y a qu'une façon d'échouer, c'est d'abandonner avant d'avoir réussi.", author: "Georges Clémenceau", category: "Persévérance", img: require("../images/cit 3.jpg") },
  { id: 4, text: "Connais-toi toi-même.", author: "Socrate", category: "Philosophie", img: require("../images/cit 6.jpg") },
  { id: 5, text: "Le bonheur n'est pas une destination, mais une façon de voyager.", author: "Bouddha", category: "Bonheur", img: require("../images/cit 5.png") },
  { id: 6, text: "La liberté est le droit de faire tout ce que les lois permettent.", author: "Montesquieu", category: "Liberté", img: require("../images/cit 4.webp") },
];

// === MEILLEURS AUTEURS ===
const topAuthors = [
  { name: "Albert Einstein", job: "Physicien", img: require("../images/sctf 1.jpeg") },
  { name: "Victor Hugo", job: "Écrivain", img: require("../images/sctf 2.jpeg") },
  { name: "Isaac Newton", job: "Scientifique", img: require("../images/sctf 3.webp") },
  { name: "Platon", job: "Philosophe", img: require("../images/php 1.webp") },
  { name: "Aristote", job: "Philosophe", img: require("../images/php 2.webp") },
  { name: "Nietzsche", job: "Philosophe", img: require("../images/php 3.jpg") },
  { name: "Confucius", job: "Philosophe", img: require("../images/cit 1.png") },
  { name: "Mandela", job: "Homme politique", img: require("../images/cit 2.webp") },
  { name: "Shakespeare", job: "Dramaturge", img: require("../images/cit 3.jpg") },
  { name: "Descartes", job: "Philosophe", img: require("../images/cit 4.webp") },
];

// === helpers ===
const normalize = (s) => (s || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const matchesAuthor = (qAuthor, selected) => {
  const qa = normalize(qAuthor);
  const sa = normalize(selected);
  return qa.includes(sa) || sa.includes(qa);
};

export default function Citations() {
  const [likes, setLikes] = useState({});
  const [quotes, setQuotes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [message, setMessage] = useState(null);

  const quotesPerPage = 9;

  // === Charger toutes les citations (par défaut + utilisateur) ===
  const loadQuotes = () => {
    const storedUserQuotes = JSON.parse(localStorage.getItem("userQuotes") || "[]");
    setQuotes([...defaultQuotes, ...storedUserQuotes]);
  };

  useEffect(() => {
    loadQuotes();

    // Initialiser likes
    const storedLikes = JSON.parse(localStorage.getItem("likesMap") || "{}");
    const initialLikes = {};
    [...defaultQuotes, ...(JSON.parse(localStorage.getItem("userQuotes") || "[]"))].forEach(q => {
      initialLikes[q.id] = {
        liked: (JSON.parse(localStorage.getItem("likedQuotes") || "[]")).includes(q.id),
        count: storedLikes[q.id]?.count || 0,
      };
    });
    setLikes(initialLikes);
  }, []);

  const persistLikes = (newLikes) => {
    const counts = {};
    Object.keys(newLikes).forEach(k => counts[k] = { count: newLikes[k].count });
    localStorage.setItem("likesMap", JSON.stringify(counts));

    const likedIds = Object.keys(newLikes).filter(k => newLikes[k].liked).map(k => Number(k));
    localStorage.setItem("likedQuotes", JSON.stringify(likedIds));
  };

  const handleLike = (id) => {
    setLikes(prev => {
      if (prev[id]?.liked) {
        setMessage("Vous avez déjà liké cette citation.");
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

  const handleCopy = async (quote) => {
    try { await navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`); setMessage("Citation copiée !"); }
    catch { setMessage("Impossible de copier."); }
    setTimeout(() => setMessage(null), 1600);
  };

  const handleShare = async (quote) => {
    const shareData = { title: `${quote.author} — Citation`, text: `"${quote.text}" — ${quote.author}`, url: window.location.href };
    if (navigator.share) { try { await navigator.share(shareData); setMessage("Partage effectué !"); } catch { setMessage("Partage annulé."); } }
    else { try { await navigator.clipboard.writeText(shareData.text + " " + shareData.url); setMessage("Partage natif non disponible — texte copié."); } catch { setMessage("Partage impossible."); } }
    setTimeout(() => setMessage(null), 1600);
  };

  const handleSelectAuthor = (name) => { setSelectedAuthor(prev => prev === name ? null : name); setCurrentPage(1); };
  const handleSelectCategory = (cat) => { setSelectedCategory(prev => prev === cat ? null : cat); setCurrentPage(1); };

  const categories = Array.from(new Set(quotes.map(q => q.category))).filter(c => c);
  const visibleAuthors = topAuthors.slice(0, 5);

  const filteredQuotes = quotes
    .filter(q => selectedAuthor ? matchesAuthor(q.author, selectedAuthor) : true)
    .filter(q => selectedCategory ? q.category === selectedCategory : true);

  const startIndex = (currentPage - 1) * quotesPerPage;
  const paginatedQuotes = filteredQuotes.slice(startIndex, startIndex + quotesPerPage);

  return (
    <div className="citations-container">
      <div className="quotes-section">
        <div className="filter-bar">
          {categories.map((cat, i) => (
            <button key={i} className={`category-btn ${selectedCategory === cat ? "active" : ""}`} onClick={() => handleSelectCategory(cat)}>{cat}</button>
          ))}
        </div>

        {selectedAuthor && (
          <div className="author-title-block">
            <h2 className="author-title">Citations de {selectedAuthor}</h2>
            <button className="reset-filter" onClick={() => setSelectedAuthor(null)}>Afficher toutes les citations</button>
          </div>
        )}

        {paginatedQuotes.length === 0 ? (
          <p>
            Aucune citation trouvée {selectedAuthor && `pour ${selectedAuthor}`} {selectedCategory && `dans ${selectedCategory}`}.
            <button className="reset-filter" onClick={() => { setSelectedAuthor(null); setSelectedCategory(null); }}>Réinitialiser</button>
          </p>
        ) : (
          paginatedQuotes.map((quote, index) => {
            const qLike = likes[quote.id] || { liked: false, count: 0 };
            return (
              <div key={quote.id || `user-${index}`} className="quote-card">
                <img src={quote.img || require("../images/default.png")} alt={quote.author} className="quote-author-img" />
                <p className="quote-text">“{quote.text}”</p>
                <p className="quote-author">{quote.author}</p>
                <p className="quote-category">{quote.category}</p>
                <div className="quote-actions">
                  <button className={`like-btn ${qLike.liked ? "liked" : ""}`} onClick={() => handleLike(quote.id || `user-${index}`)} disabled={!!qLike.liked}>
                    <svg className={`heart ${qLike.liked ? "filled" : ""}`} viewBox="0 0 24 24" width="20" height="20">
                      <path d="M12 21s-7.5-4.87-10.2-7.2C-0.4 10.3 3 6 6 6c1.9 0 3 1.2 3 1.2S11.1 6 13 6c3 0 6.4 4.3 4.2 7.8C19.5 16.13 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                    <span className="like-count">{qLike.count}</span>
                  </button>
                  <button className="copy-btn" onClick={() => handleCopy(quote)}>📋 Copier</button>
                  <button className="share-btn" onClick={() => handleShare(quote)}>🔗 Partager</button>
                </div>
              </div>
            )
          })
        )}

        {!selectedAuthor && !selectedCategory && (
          <div className="pagination">
            {currentPage > 1 && <button onClick={() => setCurrentPage(p => p - 1)}>⬅️ Retour</button>}
            {startIndex + quotesPerPage < filteredQuotes.length && <button onClick={() => setCurrentPage(p => p + 1)}>Suivant ➡️</button>}
          </div>
        )}

        {message && <div className="small-msg">{message}</div>}
      </div>

      <div className="authors-section">
        <h3>Meilleurs auteurs</h3>
        {visibleAuthors.map((author, i) => (
          <div key={i} className={`author-card ${selectedAuthor === author.name ? "active" : ""}`} onClick={() => handleSelectAuthor(author.name)}>
            <img src={author.img} alt={author.name} className="author-img"/>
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
