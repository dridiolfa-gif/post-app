import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPostById, updatePost } from "../services/api";

const NOT_FOUND_MESSAGE = "Ce post n'existe pas";

function UpdatePost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        const post = await getPostById(id);
        setTitle(post?.title || "");
        setBody(post?.body || "");
      } catch (err) {
        if (err?.status === 404) {
          setError(NOT_FOUND_MESSAGE);
        } else {
          setError("Impossible de charger le post.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("Le titre et le contenu sont obligatoires.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      await updatePost(id, {
        title: title.trim(),
        body: body.trim(),
      });
      navigate(`/posts/${id}`);
    } catch (err) {
      setError("Impossible de modifier le post.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p className="status-msg">Chargement du post...</p>;
  }

  if (error === NOT_FOUND_MESSAGE) {
    return <p className="status-msg">{NOT_FOUND_MESSAGE}</p>;
  }

  return (
    <section className="panel">
      <h2>Modifier un post</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Titre</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={submitting}
            placeholder="Livrer une fonctionnalité avant minuit"
          />
        </div>

        <div className="field">
          <label htmlFor="body">Contenu</label>
          <textarea
            id="body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            disabled={submitting}
            rows={6}
            placeholder="Après deux builds échoués et un bug tenace, la nouvelle version a enfin passé la CI..."
          />
        </div>

        {error ? <p className="status-msg error">{error}</p> : null}

        <button className="btn primary" type="submit" disabled={submitting}>
          {submitting ? "Modification..." : "Enregistrer"}
        </button>
      </form>
    </section>
  );
}

export default UpdatePost;
