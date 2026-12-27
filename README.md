# bookmarklets

自分用のブックマークレット置き場。1ファイル = 1ブックマークレット。

## 追加する

**<https://reishinakajima.github.io/bookmarklets/>**

開いたページの青いボタンを、ブックマークバーへドラッグする（バーは Ctrl+Shift+B で表示）。
ドラッグできない環境では「コピー」を押し、ブックマークの URL 欄に貼る。
☆ を押したものは「お気に入り」タブに集まる（そのブラウザに保存）。
手元のファイルから登録するときは [install.html](install.html) を開く。

## 収録

| ファイル | 名前 | 内容 |
|---|---|---|
| [copy-html-link](copy-html-link.bookmarklet.js) | HTMLリンクをコピー | 表示中のページを「タイトル付き HTML リンク」としてコピー |
| [send-to-memo](src/send-to-memo.js) | X風メモへ送る | 選択文・タイトル・URL を X風メモの入力欄に入れる（投稿は自分で押す。280 字に収まるように切る） |
| [copy-quote](src/copy-quote.js) | 引用コピー | 選択文に出典（タイトル・URL・閲覧日）を付けてコピー |
| [count-chars](src/count-chars.js) | 文字数と読む時間 | 選択範囲（なければ本文）の文字数と、500字/分で読む時間 |
| [highlight-words](src/highlight-words.js) | ページ内マーカー | 空白区切りの複数の語を色分けして件数を表示。もう一度押すと解除 |
| [remove-overlays](src/remove-overlays.js) | じゃま者消し | 追従ヘッダーや全面バナーをクリックで消す。スクロール禁止も解除。Z で戻す、Esc で終了 |
| [blackout](src/blackout.js) | 墨塗り | クリックした部分や、選んでから押した文字を黒く塗る。Z で戻す、Esc で終了。見た目だけの加工で、ページ内の文字は残る |
| [pip](src/pip.js) | 小窓再生（PiP） | 一番大きい動画を小窓に出す。もう一度押すと戻す |
| [open-map](src/open-map.js) | Googleマップで開く | 選択した住所・店名を検索 |
| [to-calendar](src/to-calendar.js) | Googleカレンダーへ | 選択文の日付・時刻を読み取って予定の作成画面を開く（保存は自分で押す） |
| [page-qr](src/page-qr.js) | ページのQRコード | URL（選択文があればその文）の QR を画面に表示。外部に送らない |
| [password-gen](src/password-gen.js) | パスワード生成 | 8〜64字のパスワードを作り、コピーや新規登録欄への入力ができる。保存も送信もしない |
| [readable](src/readable.js) | 読みやすくする | 本文の文字を大きく、行間と幅を整える。もう一度押すと戻る |
| [shiori](src/shiori.js) | しおり | 読んだ位置を覚え、同じページでもう一度押すと戻る（保存はそのサイトの localStorage） |
| [multi-search](src/multi-search.js) | まとめて検索 | 選んだ語を Google・Wikipedia・Amazon・ヨドバシなどで調べるリンクを並べる |
| [secret-doc](src/secret-doc.js) | 黒塗り公文書 | ジョーク。文章をランダムに墨塗りして判子を押す。もう一度押すと戻る |
| [vacuum](src/vacuum.js) | 大掃除 | ジョーク。掃除機がマウスを追って吸い込む。Esc で元に戻る |
| [breakout](src/breakout.js) | ブロック崩し | 今の画面の文章や画像を崩す。クリックで発射、Esc で元に戻る |
| [speak](src/speak.js) | 読み上げ | 選択文か本文を声で読む。速さを変えられる |
| [sticky](src/sticky.js) | 付箋 | ページにメモを貼る。同じページで押すとまた出る（保存はそのサイトの localStorage） |
| [page-diff](src/page-diff.js) | 前回との違い | 前に押したときから増えた・変わった部分に色を付ける |
| [rpg](src/rpg.js) | RPG会話 | ジョーク。本文を会話ウィンドウで1文ずつ出す |
| [kakizome](src/kakizome.js) | 書き初め | ジョーク。筆で書いて画像で保存できる |
| [typing](src/typing.js) | タイピング練習 | ページの文章を最大5問打って速さを測る |
| [radio-add](src/radio-add.js) | 聴取ログに追加 | 表示中の URL を聴取ログ（radio-mng）に追加する画面を開く |
| [auto-redact](src/auto-redact.js) | スクショ前の自動墨塗り | メール・電話・郵便番号・カード番号らしい文字と指定語をまとめて黒くする。もう一度押すと戻る |
| [convert](src/convert.js) | 単位換算 | 和暦・西暦、面積、長さ、重さ、温度を換算。クリックでコピー |
| [boss](src/boss.js) | 上司が来た | ジョーク。表計算らしい画面にして動画も止める。Esc で戻る |
| [countdown](src/countdown.js) | 年越しカウントダウン | ジョーク。新年までの時間を出し、0 で花火 |
| [cat](src/cat.js) | 猫が来る | ジョーク。猫が歩き回る。もう一度押すと帰る |
| [phrases](src/phrases.js) | 定型文 | よく使う文を入力欄に入れる。文は src/phrases.js を書き換える |
| [sum-numbers](src/sum-numbers.js) | 数字の合計 | 選んだ範囲の合計・平均・件数・最大・最小 |
| [date-calc](src/date-calc.js) | 日付計算 | 日付まで何日（営業日は土日だけ除く）、「30日後」がいつか |
| [minutes](src/minutes.js) | 議事録ひな形 | 日付とページ名入りの枠をコピー |
| [field-count](src/field-count.js) | 入力欄の文字数 | 書いている欄の字数を出し続ける |
| [tidy-text](src/tidy-text.js) | 表記そろえ | 全角英数字・半角カナ・余分な空白を直してコピー |
| [bubble-wrap](src/bubble-wrap.js) | プチプチ | 息抜き。緩衝材をつぶす |
| [breathe](src/breathe.js) | 1分深呼吸 | 息抜き。丸に合わせて呼吸する |
| [eye-exercise](src/eye-exercise.js) | 目の体操 | 息抜き。動く点を40秒追う |
| [find-odd](src/find-odd.js) | 文字探し | 息抜き。すり替わった1字を探す |
| [mole](src/mole.js) | モグラたたき | 息抜き。30秒 |
| [cat-walk](src/cat-walk.js) | 猫の散歩 | 猫が下端を散歩し、座る・毛づくろい・昼寝もする |
| [cat-toy](src/cat-toy.js) | 猫じゃらし | マウスの先のおもちゃを猫が追って飛びつく |
| [cat-food](src/cat-food.js) | エサと毛糸玉 | 置いたエサを食べ、毛糸玉を転がす |
| [clock-out](src/clock-out.js) | 退勤カウントダウン | 定時までの残り時間を出す（時刻はそのサイトに覚える） |
| [table-sort](src/table-sort.js) | 表の並べ替え | 見出しクリックで並べ替え。結合セルのある表は対象外 |
| [aquarium](src/aquarium.js) | 水槽 | 息抜き。下に水槽を出し、クリックでエサ |
| [commute-read](src/commute-read.js) | 通勤で言うと | 記事の長さを「どの駅まで読めるか」に直す（公開版は山手線） |
| [third-party](src/third-party.js) | 通信先の見える化 | 読み込んだ外部ドメイン、フォームの送り先、保存データの件数 |
| [red-sheet](src/red-sheet.js) | 赤シート | 選んだ語を隠し、クリックで開く |
| [number-quiz](src/number-quiz.js) | 数字当てクイズ | 本文の数字を伏せる |
| [read-later](src/read-later.js) | 未来の自分へ | 何日後かに読み直す予定をカレンダーに作る |
| [link-check](src/link-check.js) | リンクの正体チェック | 表示と行き先が違うリンクや、短縮URLなどに印を付ける |
| [send-check](src/send-check.js) | 送信前チェック | 入力欄のカード番号・マイナンバー・APIキーらしい文字を知らせる（何も送らない） |
| [hidden-text](src/hidden-text.js) | 隠し文字あぶり出し | 非表示・極小・薄い文字を一覧にする |

パスワード生成は表示中のページの上で動くので、信用できないサイトでは使わない（ページ側のスクリプトに書き換えられる可能性がある）。

## 編集するとき

1. `src/<名前>.js` を直す（新規は先頭に `// @name 表示名`・`// @category 分類`・`// @desc 説明` を書く。分類は `build.mjs` の `CATEGORIES` のどれか）
2. `node build.mjs` で `.bookmarklet.js`・`install.html`・`list.json` を作り直し、上の表にも1行足す
3. push すると、数分で公開ページに反映される
4. 登録済みのブックマークは自動では変わらないので、入れ直す

`toast`（右下の通知）・`copy`・`overlay`・`el`・`picker`（クリックで要素を選ぶ）・`restyle`・`wrapText`（文字を区切る）・`session`（開閉と Esc）・`button`・`parseWhen`（日付の読み取り）などは `src/_shared.js` にあり、呼んでいるソースにだけ差し込まれる。
行頭の空白を削って変換するので、ソースに複数行の文字列は書かない。
`copy-html-link.bookmarklet.js` だけは手書きで、直接編集する。

`private/` は公開しないファイル置き場（.gitignore）。`private/route.json` があると、自分の経路の「通勤で言うと」が `private/install.html` に出る。

## 動かない場所

- Chrome の設定画面・新しいタブ・Chrome ウェブストア・PDF の表示中
- サイトのセキュリティ設定（CSP）が厳しいページでは動かないことがある
- 別サイトから埋め込まれた枠（iframe）の中の文字や動画には届かない
