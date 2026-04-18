import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Post from "./Post";
import { deletePost, getAllPosts } from "../services/api";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getAllPosts();
        setPosts(data || []);
      } catch (err) {
        setError("Impossible de charger les posts.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts((currentPosts) => currentPosts.filter((post) => post.id !== id));
    } catch (err) {
      setError("Impossible de supprimer le post.");
    }
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase().trim()),
  );

  if (loading) {
    return <p className="status-msg">Chargement des posts...</p>;
  }

  if (error) {
    return <p className="status-msg error">{error}</p>;
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Liste des posts</h2>
        <Link className="btn primary" to="/posts/new">
          Ajouter un post
        </Link>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="Rechercher un titre..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <ul className="posts-list">
        {filteredPosts.map((post) => (
          <Post key={post.id} post={post} onDelete={handleDelete} />
        ))}
      </ul>

      {!filteredPosts.length ? (
        <p className="status-msg">
          Aucun post ne correspond à votre recherche.
        </p>
      ) : null}
    </section>
  );
}

export default Posts;
