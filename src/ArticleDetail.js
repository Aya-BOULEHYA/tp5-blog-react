import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

function handleDeleteAndRedirect() {
  console.log('Article supprimé !');
  navigate('/articles');
}

  const [articleTitle, setArticleTitle] = useState('');

  useEffect(() => {
    if (id === '1') {
      setArticleTitle('Premier article');
    } else if (id === '2') {
      setArticleTitle('Deuxième article');
    }

    setTimeout(() => {
      console.log('Article chargé');
    }, 500);
  }, [id]);

  return (
    <div>
      <h1>Détails de l'article</h1>

      <p>ID de l'article : {id}</p>

      <p>Titre : {articleTitle}</p>
      <button onClick={handleDeleteAndRedirect}>
      Supprimer l'Article
      </button>
    </div>
  );
}

export default ArticleDetail;