import React from "react";
import { Link } from "react-router-dom";

function Post({ post, onDelete }) {
  return (
    <li className="post-card">
      <h3>{post.title}</h3>
      <div className="actions-row">
        <Link className="btn ghost" to={`/posts/${post.id}`}>
          Détails
        </Link>
        <Link className="btn ghost" to={`/posts/${post.id}/edit`}>
          Modifier
        </Link>
        <button
          className="btn danger"
          type="button"
          onClick={() => onDelete(post.id)}
        >
          Supprimer
        </button>
      </div>
    </li>
  );
}

export default Post;
