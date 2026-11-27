# 邦楽アーティストシステム

## ページ遷移図

```mermaid
flowchart TD
    A["アーティスト一覧<br>/artist"]
    B["アーティスト詳細<br>/artist/:number"]
    C["新規登録画面<br>/artist/create"]
    D["編集画面<br>/artist/edit/:number"]

    A -->|アーティスト名| B
    A -->|新規登録| C
    B -->|編集| D
    B -->|削除| A
    B -->|一覧に戻る| A
    C -->|登録| A
    C -->|一覧に戻る| A
    D -->|更新| A
    D -->|一覧に戻る| A
```
