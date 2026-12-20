import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSearch } from '../hooks/useSearch';
import { requestArticles } from '../api';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { searchQuery, setSearchQuery, filteredArticles } = useSearch(articles);

  useEffect(() => {
    const controller = new AbortController();
    requestArticles(null, { signal: controller.signal })
      .then((res) => res.json())
      .then(setArticles)
      .catch(() => {
        if (!controller.signal.aborted) setError('記事一覧を読み込めませんでした。APIの接続先を確認してください。');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <input
          type="search" aria-label="記事を検索" placeholder="記事を検索..."
          value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-md px-4 py-2 border border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      {loading ? <p className="text-gray-500">読み込み中...</p> : error ? <p role="alert">{error}</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <Link key={article.id} to={`/articles/${article.id}`}
              className="block bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <h2 className="text-xl font-bold mb-2 text-gray-800">{article.title}</h2>
              <p className="text-gray-500 text-sm mb-4">{article.author} · {article.createdAt}</p>
              <p className="text-gray-600 line-clamp-3">{article.content}</p>
            </Link>
          ))}
          {filteredArticles.length === 0 && <p className="text-gray-500">記事が見つかりません。</p>}
        </div>
      )}
    </div>
  );
}
