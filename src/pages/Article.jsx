import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';
import { requestArticles } from '../api';

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);

  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setArticle(null);
    setError('');
    requestArticles(id, { signal: controller.signal })
      .then((res) => res.json())
      .then(setArticle)
      .catch(() => {
        if (!controller.signal.aborted) setError('記事を読み込めませんでした。');
      });
    return () => controller.abort();
  }, [id]);

  const handleDelete = async () => {
    if (deleting || !user || user.name !== article.author) return;
    if (!window.confirm('この記事を削除しますか？')) return;
    setDeleting(true);
    try {
      await requestArticles(id, { method: 'DELETE' });
      navigate('/');
    } catch {
      setError('削除できませんでした。時間をおいてもう一度お試しください。');
      setDeleting(false);
    }
  };

  if (error && !article) return <p role="alert">{error}</p>;
  if (!article) return <div className="text-center py-10">読み込み中...</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
      <div className="flex justify-between items-center mb-8 pb-4 border-b">
        <div className="text-gray-500">
          <span>{article.author}</span><span className="mx-2">/</span><span>{article.createdAt}</span>
        </div>
        {user && user.name === article.author && (
          <div className="flex gap-2">
            <Link to={`/edit/${id}`} className="px-4 py-2 border border-blue-500 text-blue-500 rounded hover:bg-blue-50">編集</Link>
            <button onClick={handleDelete} disabled={deleting} className="px-4 py-2 border border-red-500 text-red-500 rounded hover:bg-red-50">削除</button>
          </div>
        )}
      </div>

      {error && <p role="alert" className="text-red-700">{error}</p>}
      <div className="prose max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap">
        <ReactMarkdown>{article.content}</ReactMarkdown>
      </div>
    </div>
  );
}
