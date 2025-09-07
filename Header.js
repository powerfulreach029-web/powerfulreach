import React, { useState, useEffect } from "react";
import "./header.css";

export default function Header() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const fakeUser = { firstName: "Roger" };
    localStorage.setItem("user", JSON.stringify(fakeUser));
    setUser(fakeUser);
    setShowLogin(false);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const fakeUser = { firstName: "Roger" };
    localStorage.setItem("user", JSON.stringify(fakeUser));
    setUser(fakeUser);
    setShowSignup(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value.trim();
    if (!query) return;
    // Redirection vers la page de résultats ou filtre
    window.location.href = `/search?q=${encodeURIComponent(query)}`;
  };

  return (
    <>
      <header className="header">
        {/* Icône maison */}
        <a href="/" className="home-icon" title="Accueil">🏠</a>

        {/* Logo */}
        <div className="logo">
          <span>African Quotes</span>
        </div>

        {/* Navigation */}
        <nav className="nav-links">
          <a href="/auteurs">Auteurs</a>
          <a href="/citations">Citations</a>
          <a href="/proverbes">Proverbes</a>
        </nav>

        {/* Barre de recherche + boutons */}
        <div className="header-actions">
          <form className="search-form" onSubmit={handleSearch}>
            <input type="text" name="search" placeholder="Rechercher..." />
            <button type="submit" className="search-btn">🔍</button>
          </form>

          {!user ? (
            <>
              <button className="btn login" onClick={() => setShowLogin(true)}>
                Connexion
              </button>
              <button className="btn signup" onClick={() => setShowSignup(true)}>
                Inscription
              </button>
            </>
          ) : (
            <div className="user-info">
              <span className="user-name">{user.firstName}</span>
              <a href="/parametres" className="user-icon">👤</a>
              <button className="btn logout" onClick={handleLogout}>Déconnexion</button>
            </div>
          )}
        </div>
      </header>

      {/* POP-UP INSCRIPTION */}
      {showSignup && (
        <div className="modal-overlay">
          <div className="modal scale-modal">
            <h2>Inscription</h2>
            <form onSubmit={handleSignup}>
              <input type="text" placeholder="Nom complet" required />
              <input type="email" placeholder="Email" required />
              <input type="password" placeholder="Mot de passe" required />
              <button type="submit" className="btn signup">S’inscrire</button>
            </form>
            <p className="switch">
              Vous avez déjà un compte ?{" "}
              <span className="link" onClick={() => { setShowSignup(false); setShowLogin(true); }}>
                Connectez-vous
              </span>
            </p>
            <button className="close-btn" onClick={() => setShowSignup(false)}>✖</button>
          </div>
        </div>
      )}

      {/* POP-UP CONNEXION */}
      {showLogin && (
        <div className="modal-overlay">
          <div className="modal scale-modal">
            <h2>Connexion</h2>
            <form onSubmit={handleLogin}>
              <input type="email" placeholder="Email" required />
              <input type="password" placeholder="Mot de passe" required />
              <button type="submit" className="btn login">Se connecter</button>
            </form>
            <p className="switch">
              Vous n’avez pas de compte ?{" "}
              <span className="link" onClick={() => { setShowLogin(false); setShowSignup(true); }}>
                Inscrivez-vous
              </span>
            </p>
            <button className="close-btn" onClick={() => setShowLogin(false)}>✖</button>
          </div>
        </div>
      )}
    </>
  );
}
