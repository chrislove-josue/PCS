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
          className="inline-block mt-4 text-orange-500 underline"
        >
          ← Retour aux actualités
        </Link>
      </div>
    );
  }

  return (
    <div>
              <Layout>     
      
    <div className="min-h-screen px-2 text-white bg-black ">
      {/* Conteneur principal */}
      <div className="grid max-w-6xl grid-cols-1 gap-8 p-6 pb-24 mx-auto lg:pb-32 lg:grid-cols-3">
        
        {/* Colonne principale */}
        <div className="lg:col-span-2">
          {/* Image et titre */}
          <div className="relative">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="object-cover w-full rounded-md h-96"
            />
          </div>
          <h1 className="mt-6 text-3xl font-medium title">{article.title}</h1>

          {/* Auteur & Date */}
          <div className="flex items-center mt-3 space-x-3 text-sm text-gray-400">
            <img
              src={article.authorImage}
              alt={article.author}
              className="w-8 h-8 rounded-full"
            />
            <span>Chrislove & Prudencia</span>
            <span>· {article.date}</span>
          </div>

          {/* Citation mise en avant */}
          {article.quote && (
            <blockquote className="pl-4 my-6 text-lg italic text-gray-300 border-l-4 border-orange-500">
              “{article.quote}”
              <br />
              <span className="text-sm text-gray-400">— {article.quoteAuthor}</span>
            </blockquote>
          )}

          {/* Corps de l’article */}
          <p className="mt-4 subtitle">
  {article.content || article.description}
</p>

          {/* Section commentaires statiques */}
          <div className="mt-10">
            <h2 className="mb-4 text-xl font-bold subtitle">435 Commentaires</h2>
            
            {/* Champ de saisie */}
            <div className="flex items-center mb-6">
              <input
                type="text"
                placeholder="Entrez votre commentaire..."
                className="flex-1 p-3 text-white bg-gray-800 rounded-l-lg outline-none"
              />
              <button className="px-6 py-3 pr-0.5 font-medium uppercase bg-[#ff4500] rounded-r-lg">
                ENVOYER
              </button>
            </div>

            {/* Exemple de commentaires statiques */}
            <div className="mb-6">
              <p className="font-medium">Lionel <span className="text-xs text-gray-400">· il y a 12 heures</span></p>
              <p className="p-3 mt-1 text-sm bg-black rounded-lg">
                Le PSG ne change pas tout, ils ont un effectif super réduit, normal qu'ils cherchent un banc surtout que Hakimi partira à la CAN.
              </p>
              <div className="flex mt-2 space-x-4 text-xs text-gray-400">
                <span>👍 55</span>
                <span>💬 87</span>
                <button className="text-orange-500">Répondre</button>
              </div>
            </div>

            <div className="mb-6 ml-12">
              <p className="font-medium">Orphé <span className="text-xs text-gray-400">· il y a 5 heures</span></p>
              <p className="p-3 mt-1 text-sm bg-black rounded-lg">
                Faut pas leur expliquer… c’est leur souffrance et ça les soulage 😂
              </p>
              <div className="flex mt-2 space-x-4 text-xs text-gray-400">
                <span>👍 43</span>
                <span>💬 17</span>
                <button className="text-orange-500">Répondre</button>
              </div>
            </div>

            <div className="mb-6">
              <p className="font-medium">Éliphaz <span className="text-xs text-gray-400">· il y a 5 heures</span></p>
              <p className="p-3 mt-1 text-sm bg-black rounded-lg">
                Ta souffrance, on en parle si tu veux. Nous sommes là, pour t’aider…
              </p>
              <div className="flex mt-2 space-x-4 text-xs text-gray-400">
                <span>👍 125</span>
                <span>💬 74</span>
                <button className="text-orange-500">Répondre</button>
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar */}

<div className="space-y-6">
  <h2 className="text-lg font-bold text-orange-500">Actualités</h2>
  {recentArticles.map((item) => (
    <div key={item.id} className="flex items-center space-x-3">
      {/* Image cliquable */}
      <Link to={`/news/${item.id}`}>
        <img
          src={item.imageUrl}
          alt={item.title}
          className="object-cover w-20 h-16 transition rounded hover:opacity-80"
        />
      </Link>

      <div>
        {/* Titre cliquable */}
        <Link to={`/news/${item.id}`}>
          <p className="text-sm font-medium transition hover:text-orange-500">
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
