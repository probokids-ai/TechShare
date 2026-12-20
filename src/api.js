const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

export async function requestArticles(id, options) {
  if (!apiUrl) throw new Error('APIの接続先が設定されていません。');
  const path = id == null ? '/articles' : `/articles/${encodeURIComponent(id)}`;
  const response = await fetch(`${apiUrl}${path}`, options);
  if (!response.ok) {
    throw new Error(response.status === 404 ? '記事が見つかりません。' : '記事の取得または保存に失敗しました。');
  }
  return response;
}
