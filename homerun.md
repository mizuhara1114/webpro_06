# NPB本塁打ランキングシステム

## ページ遷移図

```mermaid
flowchart TD
    A["本塁打ランキング一覧<br>/npb"]
    B["選手詳細<br>/npb/:number"]
    C["新規登録<br>/npb/create"]
    D["編集画面<br>/npb/edit/:number"]

    A -->|選手名| B
    A -->|新規登録| C
    B -->|編集| D
    B -->|削除| A
    B -->|一覧に戻る| A
    C -->|登録| A
    C -->|一覧に戻る| A
    D -->|更新| A
    D -->|一覧に戻る| A
```
