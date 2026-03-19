# Skeleton

認証付きCRUDスケルトン。Cloudflare Pages + Supabase + Cloudflare Access。

## テーブルを差し替えるとき

1. Supabaseでテーブル作成
2. `src/lib/supabase.js` はそのまま
3. `src/App.jsx` のCRUDロジックを新テーブルに合わせて書き換え

## ローカル開発

```bash
cp .env.example .env
# .env に VITE_SUPABASE_URL と VITE_SUPABASE_ANON_KEY を設定
npm install
npm run dev
```

## Cloudflare Pagesデプロイ

1. GitHubにpush
2. Cloudflare Pages → Create project → Connect repo
3. Build settings:
   - Build command: `npm run build`
   - Build output: `dist`
4. Environment variables に `VITE_SUPABASE_URL` と `VITE_SUPABASE_ANON_KEY` を設定
5. Deploy

## Cloudflare Access（認証）

1. Cloudflare Zero Trust → Access → Applications
2. Add application → Self-hosted
3. Application domain: `*.pages.dev`（または独自ドメイン）
4. Policy: Email で許可するアドレスを指定
