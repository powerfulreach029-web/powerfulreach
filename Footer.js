import React from "react";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Gauche : logo */}
      <div className="footer-left">
        <h2 className="logo">AMD Quotes</h2>
      </div>

      {/* Milieu : navigation principale */}
      <div className="footer-center">
        <a href="/auteurs" className="footer-link">Auteurs</a>
        <a href="/citations" className="footer-link">Citations</a>
        <a href="/proverbes" className="footer-link">Proverbes</a>
      </div>

      {/* Droite : informations */}
      <div className="footer-right">
        <a href="/about" className="footer-link">À propos de nous</a>
        <a href="/contact" className="footer-link">Contactez-nous</a>
        <a href="/terms" className="footer-link">Termes</a>
        <a href="/privacy" className="footer-link">Politique de confidentialité</a>
      </div>
    </footer>
  );
}
