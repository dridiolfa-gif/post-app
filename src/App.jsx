import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AddPost from "./components/AddPost";
import PostDetails from "./components/PostDetails";
import Posts from "./components/Posts";
import UpdatePost from "./components/UpdatePost";
import "./App.css";

function App() {
  const issueDate = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="edition-line">
          VOL. 74 · EDITION DE LA VILLE · {issueDate}
        </p>
        <h1 className="masthead">Le Quotidien</h1>
        <p className="kicker">
          Technologie, Produits et Histoires de Livraison
        </p>
      </header>

      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/posts/new" element={<AddPost />} />
        <Route path="/posts/:id" element={<PostDetails />} />
        <Route path="/posts/:id/edit" element={<UpdatePost />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

export default App;
