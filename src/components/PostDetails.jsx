import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deletePost, getPostById } from "../services/api";

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    try {
      setError("");
      await deletePost(id);
      navigate("/");
    } catch (err) {
      setError("Impossible de supprimer le post.");
    }
  };

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) {
        setPost(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        const data = await getPostById(id);
        setPost(data || null);
      } catch (err) {
        if (err?.status === 404) {
          setPost(null);
          return;
        }
        setError("Impossible de charger le post.");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return <p className="status-msg">Chargement du post...</p>;
  }

  if (error) {
    return <p className="status-msg error">{error}</p>;
  }

  if (!post) {
    return <p className="status-msg">Ce post n'existe pas</p>;
  }

  return (
    <article className="panel">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <div className="actions-row">
        <Link className="btn ghost" to={`/posts/${post.id}/edit`}>
          Modifier
        </Link>
        <button className="btn danger" type="button" onClick={handleDelete}>
          Supprimer
        </button>
        <Link className="btn ghost" to="/">
          Retour a la liste
        </Link>
      </div>
    </article>
  );
}

export default PostDetails;
