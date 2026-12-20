import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';
import { requestArticles } from '../api';

export default function Editor() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(isEditMode);
  const [loadError, setLoadError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user || !isEditMode) return;
    const controller = new AbortController();
    requestArticles(id, { signal: controller.signal })
      .then((res) => res.json())
      .then((article) => {
        if (controller.signal.aborted) return;
        if (article.author !== user.name) {
          navigate('/', { replace: true });
          return;
        }
        setTitle(article.title);
        setContent(article.content);
        setLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
          setLoadError('編集する記事を読み込めませんでした。');
        }
      });
    return () => controller.abort();
  }, [id, isEditMode, user, navigate]);

  if (!user) return <Navigate to="/" replace />;
  if (loading) return <p>読み込み中...</p>;
  if (loadError) return <p role="alert">{loadError}</p>;

  async function handleSubmit(e) {
    e.preventDefault();
    if (saving) return;
    if (!title.trim() || !content.trim()) {
      setSaveError('タイトルと本文を入力してください。');
      return;
    }
    setSaveError('');
    setSaving(true);
    const articleData = isEditMode ? { title, content } : {
      title, content, author: user.name, createdAt: new Date().toISOString().split('T')[0],
    };
    try {
      await requestArticles(id, {
        method: isEditMode ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(articleData),
      });
      navigate('/');
    } catch {
      setSaveError('保存できませんでした。本文はこの画面に残っています。');
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{isEditMode ? '記事の編集' : '新規記事作成'}</h1>
        <button type="submit" disabled={saving}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-60 font-bold">
          {isEditMode ? '更新する' : '投稿する'}
        </button>
      </div>
      {saveError && <p role="alert" className="text-red-700">{saveError}</p>}
      <input type="text" aria-label="記事のタイトル" placeholder="記事のタイトル"
        value={title} onChange={(e) => setTitle(e.target.value)}
        className="w-full px-4 py-3 text-xl border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:h-[70vh]">
        <textarea aria-label="記事の本文" placeholder="マークダウンで本文を記述..."
          value={content} onChange={(e) => setContent(e.target.value)}
          className="w-full min-h-64 p-4 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono" />
        <div aria-label="プレビュー" className="p-4 min-h-48 border border-gray-200 rounded-lg bg-white overflow-auto prose max-w-none">
          {content ? <ReactMarkdown>{content}</ReactMarkdown> : <p className="text-gray-400">プレビュー領域</p>}
        </div>
      </div>
    </form>
  );
}
