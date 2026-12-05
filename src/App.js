import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import NotFound from './NotFound';
import ArticleDetail from './ArticleDetail';

function Home() {
  return <h1>Bienvenue sur le Blog</h1>;
}

function About() {
  const navigate = useNavigate();

  function retournerAccueil() {
    navigate('/');
  }

  return (
    <div>
      <h1>À propos du Blog</h1>

      <button onClick={retournerAccueil}>
        Retour à l'accueil
      </button>
    </div>
  );
}

function Articles() {
  return (
    <div>
      <h1>Liste des Articles</h1>

      <h2>Article 1</h2>

      <Link to="/articles/1">
  Voir l'article 1
</Link>

<br />

<Link to="/articles/2">
  Voir l'article 2
</Link>
    </div>
  );
}

function App() {
  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/articles" element={<Articles />} />
       <Route
       path="/articles/:id"
       element={<ArticleDetail />}
       />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;