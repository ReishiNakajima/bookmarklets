# bookmarklets

自分用のブックマークレット置き場。1ファイル = 1ブックマークレット。

## 追加する

**<https://reishinakajima.github.io/bookmarklets/>**

開いたページの青いボタンを、ブックマークバーへドラッグする。
ドラッグできない環境では「コピー」を押し、ブックマークの URL 欄に貼る。

## 収録

| ファイル | 内容 |
|---|---|
| [copy-html-link.bookmarklet.js](copy-html-link.bookmarklet.js) | 表示中のページを「タイトル付き HTML リンク」としてクリップボードにコピー（貼り付け先が対応していればリンク、無理なら HTML ソース）|

## 増やす・直すとき

- `<名前>.bookmarklet.js` を作り、`javascript:` で始まる 1 行だけを書く（改行すると動かない）。
- `list.json` に `file`・`name`（ブックマーク名になる）・`description` を足し、上の表にも 1 行足す。
- push すると、数分で追加用ページに反映される。
- 登録済みのブックマークは自動では変わらないので、直したものは入れ直す。
