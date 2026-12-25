
# 管理者向け仕様書

## 1. システム概要

本システムは，以下の3つのWebアプリケーションから構成される．

- 邦楽アーティストシステム
- NPB本塁打ランキングシステム
- 好きな料理システム

## 2. 実行環境

| 項目 | 内容 |
|---|---|
| 実行環境 | Node.js |
| パッケージ管理 | npm |
| Webサーバ | Express |
| テンプレートエンジン | EJS |
| 使用ポート番号 | 8080 |
| クライアント | Webブラウザ |

## 3. 導入方法

GitHubからソースコードを取得する．

```bash
git clone https://github.com/mizuhara1114/webpro_06.git
```

作業ディレクトリに移動する．

```bash
cd webpro_06
```

必要なパッケージをインストールする．

```bash
npm install
```

## 4. サーバの起動方法

以下のコマンドを実行する．

```bash
node app5.js
```

ターミナルに以下のメッセージが表示される．

```text
Example app listening on port 8080!
```

## 5. アクセス方法

Webブラウザを起動し，以下のURLにアクセスする．

| ページ | URL |
|---|---|
| トップページ | http://localhost:8080/ |
| 邦楽アーティスト一覧 | http://localhost:8080/artist |
| NPB本塁打ランキング | http://localhost:8080/npb |
| 好きな料理一覧 | http://localhost:8080/food |

## 6. サーバの停止方法

サーバを起動しているターミナルでControl+Cを入力する．

## 7. データの管理

各システムのデータはapp5.js内の配列に格納される．

| 配列名 | 管理するデータ |
|---|---|
| artists | 邦楽アーティスト |
| players | NPB選手の本塁打情報 |
| foods | 好きな料理 |

データは変数内に格納されるため，サーバを停止して再起動すると初期状態に戻る．

## 8. ソースコード

https://github.com/mizuhara1114/webpro_06
