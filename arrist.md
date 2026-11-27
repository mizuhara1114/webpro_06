# 邦楽アーティストシステム

## 1. 利用者向け仕様書

### 1.1 システム概要

邦楽アーティストの名前、活動形態、代表曲を
一覧表示するWebアプリケーションである。
アーティスト名をクリックすることで詳細情報を閲覧できる。

### 1.2 利用方法

ブラウザで以下のURLにアクセスする。

http://localhost:8080/artist

一覧からアーティスト名をクリックすると、
そのアーティストの詳細情報が表示される。

### 1.3 表示項目

| 項目 | 内容 |
|---|---|
| アーティスト名 | アーティストの名称 |
| 活動形態 | ソロ、バンドなど |
| 代表曲 | アーティストの代表的な楽曲 |

## 2. 管理者向け仕様書

### 2.1 データの追加

一覧ページの「新規登録」をクリックする。
アーティスト名、活動形態、代表曲を入力し、
登録ボタンを押すことでデータを追加できる。

### 2.2 データの変更

詳細ページの「編集」をクリックする。
変更したい項目を書き換え、更新ボタンを押す。

### 2.3 データの削除

詳細ページの「削除」ボタンを押すことで、
対象のアーティストを削除できる。

### 2.4 注意事項

データはJavaScriptの配列に保存しているため、
サーバーを再起動すると初期状態に戻る。

## 3. 開発者向け仕様書

### 3.1 開発環境

- Node.js
- Express
- EJS
- HTML
- JavaScript

### 3.2 ファイル構成

| ファイル名 | 内容 |
|---|---|
| app5.js | データ管理およびリクエスト処理 |
| views/artist.ejs | 一覧表示 |
| views/artist_detail.ejs | 詳細表示 |
| views/artist_edit.ejs | 編集画面 |
| public/artist_new.html | 新規登録画面 |

### 3.3 データ構造

アーティストの情報は配列artistsに格納する。
各データはname、type、songの3つの要素を持つ。

| 変数名 | 内容 | データ型 |
|---|---|---|
| name | アーティスト名 | 文字列 |
| type | 活動形態 | 文字列 |
| song | 代表曲 | 文字列 |

### 3.4 URLと処理内容

| メソッド | URL | 処理内容 |
|---|---|---|
| GET | /artist | 一覧表示 |
| GET | /artist/:number | 詳細表示 |
| GET | /artist/create | 新規登録画面 |
| POST | /artist | データの追加 |
| GET | /artist/edit/:number | 編集画面 |
| POST | /artist/update/:number | データの更新 |
| POST | /artist/delete/:number | データの削除 |

### 3.5 ページ遷移図

```mermaid
flowchart TD
    A["一覧表示 /artist"]
    B["詳細表示 /artist/:number"]
    C["新規登録 /artist/create"]
    D["追加処理 POST /artist"]
    E["編集 /artist/edit/:number"]
    F["更新処理 POST /artist/update/:number"]
    G["削除処理 POST /artist/delete/:number"]

    A --> B
    B --> A
    A --> C
    C --> A
    C --> D
    D --> A
    B --> E
    E --> A
    E --> F
    F --> A
    B --> G
    G --> A
```

### 3.6 実装方法

一覧表示と詳細表示にはEJSを使用する。
データの追加にはpush()、削除にはsplice()を使用する。
データの更新は配列内の各要素を書き換えることで行う。

処理終了後はres.redirect()を使用して一覧ページに戻る。

### 3.7 起動方法

```bash
node app5.js
```

### 3.8 ソースコード

https://github.com/mizuhara1114/webpro_06
