# 新美さんの宅建コーチ Webアプリ試作版

## 公開手順（GitHub Pages）
1. GitHubで新しいリポジトリ（例 `takken-coach`）を作成します。GitHub Freeの場合、Pages公開には通常Publicリポジトリを利用します。学習データやAPIキーはリポジトリに登録しないでください。
2. ZIPを展開し、`index.html`、`manifest.webmanifest`、`sw.js`、`icon-192.png`、`icon-512.png` をリポジトリ直下にアップロードしてコミットします。
3. リポジトリの Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save を選択します。
4. 表示された公開URLにPCとiPhoneからアクセスします。iPhoneはSafariの共有メニューから「ホーム画面に追加」を選べます。

## 現在の実装
- 初回診断16/50、分野別得点の表示
- 12問のオリジナル練習問題、4択採点・解説
- 回答時間・履歴のブラウザ内保存、JSON書き出し
- 分野別成績、誤答再演習、JSON問題集の読み込み
- PWA用マニフェスト、アイコン、基本オフラインキャッシュ

## 未実装（今後の開発対象）
- 過去問全問の取り込みと法改正検証
- AI APIによる対話型家庭教師、YouTube講義推薦
- ログイン・サーバー側データ保存・iPhone/PC間同期

**重要:** GitHub Pagesは静的配信です。現状の学習履歴は各ブラウザのlocalStorageに保存され、端末間同期しません。APIキーをブラウザー内のJavaScriptに直接書き込まないでください。AI連携には認証付きバックエンドが必要です。公開サイトはURLを知る人が閲覧できる構成です。
