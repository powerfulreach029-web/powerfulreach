import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import des composants/pages
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/home";
import Auteurs from "./pages/Auteurs";
import Citations from "./pages/Citations";
import Proverbes from "./pages/Proverbes";
import Parametres from "./pages/parametres"; // ✅ nouvelle page

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Header toujours en haut */}
        <Header />

        {/* Contenu central avec les routes */}
        <main style={{ minHeight: "80vh" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auteurs" element={<Auteurs />} />
            <Route path="/citations" element={<Citations />} />
            <Route path="/proverbes" element={<Proverbes />} />
            <Route path="/parametres" element={<Parametres />} /> {/* ✅ ajout */}
          </Routes>
        </main>

        {/* Footer toujours en bas */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
