import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addPost } from "../services/api";

function AddPost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("Livrer une fonctionnalité avant minuit");
  const [body, setBody] = useState(
    "Après deux builds échoués et un bug tenace, la nouvelle version a enfin passé la CI. Voir les coches vertes apparaître valait mieux qu'un café.",
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("Le titre et le contenu sont obligatoires.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await addPost({
        title: title.trim(),
        body: body.trim(),
      });

      navigate("/");
    } catch (err) {
      setError("Impossible d'ajouter le post.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="panel">
      <h2>Ajouter un post</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Titre</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={submitting}
            placeholder="Livrer une fonctionnalité avant minuit"
          />
        </div>

        <div className="field">
          <label htmlFor="body">Contenu</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            disabled={submitting}
            rows={6}
            placeholder="Partagez une courte histoire tech, une note de version ou une mise à jour dev..."
          />
        </div>

        {error ? <p className="status-msg error">{error}</p> : null}

        <button className="btn primary" type="submit" disabled={submitting}>
          {submitting ? "Ajout en cours..." : "Ajouter"}
        </button>
      </form>
    </section>
  );
}

export default AddPost;
