# webpro_06のページ遷移図

### じゃんけん関係
#### ページ遷移図
```mermaid
stateDiagram-v2
[*] --> /public/janken.html
/public/janken.html --> /janken:手を選択(1)
/janken --> /janken:手を選択(2)
```

#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | 0
total | hidden | 対戦数 | 0

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | これまでの勝利数
total | hidden | 対戦数 | これまでの対戦数

## 京葉線データベース

### ページ遷移図

```mermaid
flowchart TD
    A["一覧表示 /keiyo2"]
    B["詳細表示 /keiyo2/:number"]
    C["新規登録 /keiyo2/create"]
    D["新規登録処理 POST /keiyo2"]
    E["編集 /keiyo2/edit/:number"]
    F["更新処理 /keiyo2/update/:number"]
    G["削除処理 /keiyo2/delete/:number"]

    A --> B
    B --> A
    A --> C
    C --> D
    D --> A
    B --> E
    E --> F
    F --> A
    B --> G
    G --> A
```
