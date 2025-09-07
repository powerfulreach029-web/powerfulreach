import React, { useState, useEffect } from "react";
import "./parametres.css";

export default function Parametres() {
  const [user, setUser] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Champs du formulaire
  const [author, setAuthor] = useState("");
  const [type, setType] = useState("citation");
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleCreate = (e) => {
    e.preventDefault();

    // Stocker le nouveau contenu dans localStorage
    const newContent = {
      id: Date.now(),
      author,
      type,
      text,
      category,
      img: image ? URL.createObjectURL(image) : null,
    };

    // Charger le tableau existant ou vide
    const existing = JSON.parse(localStorage.getItem("contents") || "[]");
    existing.push(newContent);

    localStorage.setItem("contents", JSON.stringify(existing));

    setSuccessMsg("Créé avec succès ✅");
    setTimeout(() => {
      setShowPopup(false);
      setSuccessMsg("");
      setAuthor("");
      setType("citation");
      setText("");
      setCategory("");
      setImage(null);
    }, 1500);
  };

  return (
    <div className="parametres-container">
      <h1>Paramètres</h1>
      {user ? (
        <div className="user-info">
          <p><strong>Nom :</strong> {user.firstName}</p>
          <p><strong>Email :</strong> {user.email || "non défini"}</p>
        </div>
      ) : (
        <p>Vous devez être connecté pour accéder aux paramètres.</p>
      )}

      <button className="btn add-btn" onClick={() => setShowPopup(true)}>
        ➕ Ajouter
      </button>

      {/* Pop-up */}
      {showPopup && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Ajouter un contenu</h2>
            <form onSubmit={handleCreate}>
              <input
                type="text"
                placeholder="Nom de l'auteur"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="citation">Citation</option>
                <option value="proverbe">Proverbe</option>
              </select>
              <textarea
                placeholder="Texte (citation ou proverbe)"
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Catégorie"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />

              <button type="submit" className="btn create-btn">
                Créer
              </button>
            </form>

            {successMsg && <p className="success">{successMsg}</p>}

            <button className="close-btn" onClick={() => setShowPopup(false)}>
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
