# LogicA! 未踏現象監査官

第1話「物体消失 ― Vanishing ―」のブラウザ体験版です。開発中のため、内容や操作は変更されることがあります。

[ゲーム紹介・プレイ](https://gonzares-tanaka.github.io/Logica1/)

- `index.html` は作品紹介、操作ガイド、ゲームの起動ページです。
- `game.html` はゲーム単体のページです。起動時にPyxelのWebランタイムを読み込みます。
- スマートフォンは横向き推奨。セーブは同じブラウザ・配信元でご利用ください。

## 公開と確認

GitHub Pages の公開元は `gh-pages` ブランチのルートです。更新時は `main` で内容を確認し、`git push origin main main:gh-pages` で両方のブランチに反映します。

ローカルではこのフォルダで `python -m http.server 8000 --bind 127.0.0.1` を実行し、ブラウザで `http://127.0.0.1:8000/` を開いてください。

ゲーム本体は Pyxel 製です。フォントのライセンスはゲーム内の同梱ファイルに収録しています。

