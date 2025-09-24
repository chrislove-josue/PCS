// src/pages/new/NewsDetail.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import { articlesData, recentArticles } from "../../components/DataFront";
  import Layout from '../../layouts/LayoutComponent';

const NewsDetail = () => {
  const { id } = useParams();

  // Trouver l'article correspondant
  const article = articlesData.find((a) => a.id === parseInt(id));

  if (!article) {
    return (
      <div className="p-10 text-white">
        <Link
          to="/newsList"
          className="text-orange-500 underline mt-4 inline-block"
        >
          ← Retour aux actualités
        </Link>
      </div>
    );
  }

  return (
    <div>
              <Layout>     
      
    <div className="bg-black min-h-screen text-white">
      {/* Conteneur principal */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
        
        {/* Colonne principale */}
        <div className="lg:col-span-2">
          {/* Image et titre */}
          <div className="relative">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-96 object-cover rounded-md"
            />
          </div>
          <h1 className="text-2xl font-medium mt-6">{article.title}</h1>

          {/* Auteur & Date */}
          <div className="flex items-center space-x-3 text-sm text-gray-400 mt-3">
            <img
              src={article.authorImage}
              alt={article.author}
              className="w-8 h-8 rounded-full"
            />
            <span>{article.author}</span>
            <span>· {article.date}</span>
          </div>

          {/* Citation mise en avant */}
          {article.quote && (
            <blockquote className="border-l-4 border-orange-500 pl-4 italic my-6 text-lg text-gray-300">
              “{article.quote}”
              <br />
              <span className="text-sm text-gray-400">— {article.quoteAuthor}</span>
            </blockquote>
          )}

          {/* Corps de l’article */}
          <p className="text-lg leading-relaxed mt-4">
  {article.content || article.description}
</p>

          {/* Section commentaires statiques */}
          <div className="mt-10">
            <h2 className="text-xl font-bold mb-4">235 Commentaires</h2>
            
            {/* Champ de saisie */}
            <div className="flex items-center mb-6">
              <input
                type="text"
                placeholder="Entrez votre commentaire..."
                className="flex-1 p-3 rounded-l-lg bg-gray-800 text-white outline-none"
              />
              <button className="bg-orange-500 px-6 py-3 uppercase rounded-r-lg font-semibold">
                ENVOYER
              </button>
            </div>

            {/* Exemple de commentaires statiques */}
            <div className="mb-6">
              <p className="font-semibold">Alexandre <span className="text-xs text-gray-400">· il y a 12 heures</span></p>
              <p className="bg-black p-3 rounded-lg mt-1">
                Le PSG ne change pas tout, ils ont un effectif super réduit, normal qu'ils cherchent un banc surtout que Hakimi partira à la CAN.
              </p>
              <div className="flex space-x-4 text-sm text-gray-400 mt-2">
                <span>👍 13</span>
                <span>💬 7</span>
                <button className="text-orange-500">Répondre</button>
              </div>
            </div>

            <div className="mb-6 ml-6">
              <p className="font-semibold">Kasper <span className="text-xs text-gray-400">· il y a 5 heures</span></p>
              <p className="bg-black p-3 rounded-lg mt-1">
                Faut pas leur expliquer… c’est leur souffrance et ça les soulage 😂
              </p>
              <div className="flex space-x-4 text-sm text-gray-400 mt-2">
                <span>👍 13</span>
                <span>💬 7</span>
                <button className="text-orange-500">Répondre</button>
              </div>
            </div>

            <div className="mb-6">
              <p className="font-semibold">Kasper <span className="text-xs text-gray-400">· il y a 5 heures</span></p>
              <p className="bg-black p-3 rounded-lg mt-1">
                Ta souffrance, on en parle si tu veux. Nous sommes là, pour t’aider…
              </p>
              <div className="flex space-x-4 text-sm text-gray-400 mt-2">
                <span>👍 13</span>
                <span>💬 7</span>
                <button className="text-orange-500">Répondre</button>
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar */}

<div className="space-y-6">
  <h2 className="text-lg font-bold text-orange-500">Actualités</h2>
  {recentArticles.map((item) => (
    <div key={item.id} className="flex space-x-3 items-center">
      {/* Image cliquable */}
      <Link to={`/news/${item.id}`}>
        <img
          src={item.imageUrl}
          alt={item.title}
          className="w-20 h-16 object-cover rounded hover:opacity-80 transition"
        />
      </Link>

      <div>
        {/* Titre cliquable */}
        <Link to={`/news/${item.id}`}>
          <p className="text-sm font-semibold hover:text-orange-500 transition">
            {item.title}
          </p>
        </Link>
        <p className="text-xs text-gray-400">{item.date}</p>
      </div>
    </div>
  ))}
</div>

      </div>
    </div>
     </Layout>  
    </div>

  );
};

export default NewsDetail;
