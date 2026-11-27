# 好きな料理システム

## ページ遷移図

```mermaid
flowchart TD
    A["料理一覧<br>/food"]
    B["料理詳細<br>/food/:number"]
    C["新規登録<br>/food/create"]
    D["編集画面<br>/food/edit/:number"]

    A -->|料理名| B
    A -->|新規登録| C
    B -->|編集| D
    B -->|削除| A
    B -->|一覧に戻る| A
    C -->|登録| A
    C -->|一覧に戻る| A
    D -->|更新| A
    D -->|一覧に戻る| A
```
