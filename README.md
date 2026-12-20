# TechShare

技術記事を共有するアプリです。
記事一覧・詳細（Markdown表示）、簡易ログイン、投稿、編集、削除、タイトルと本文の検索ができます。

[機能要件・記事のデータ項目・API](docs/requirements.md)

## 起動手順

Node.js 22.12以上が必要です。ZIPを展開して、`package.json`のある`TechShare`フォルダをターミナルで開きます。
同じフォルダの`.env.example`をコピーして、コピーの名前を`.env`に変更します。

1. `npm ci`で依存パッケージをインストールします。
2. `npm run server`でAPIを起動し、ターミナルを開いたままにします。
3. 同じフォルダを別のターミナルで開き、`npm run dev`を実行します。
4. `Local:`に表示されたURL（通常は`http://localhost:5173`）をブラウザーで開きます。

APIは`http://localhost:3000/articles`で確認できます。

## 使用技術

ReactとReact Routerで、共通のヘッダーを残したまま一覧・詳細・投稿画面を切り替えます。Tailwind CSSで見た目を整え、React Markdownで記事とプレビューを表示します。JSON Serverで記事の読み書きを行います。

## 確認する操作

「ログイン」を押すと`Tech Taro`として表示が切り替わります。「React Hooksの完全理解」の詳細では「編集」「削除」が表示されます。「Tailwind CSSで爆速コーディング」の詳細では表示されません。ログイン状態は再読み込みで解除されます。

記事の編集ではタイトルと本文だけを更新するため、投稿者と最初の作成日は変わりません。検索はタイトルと本文の両方が対象です。

「削除」を実行すると`db.json`の記事が消えます。初期状態に戻すにはAPIを止め、ZIP内の`db.json`を展開し直してください。

## 画面

![記事一覧](docs/images/home.png)

![記事詳細](docs/images/detail.png)

![記事の編集](docs/images/editor.png)

[公開設定](docs/deployment.md)
