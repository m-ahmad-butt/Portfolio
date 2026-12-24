# Free Deployment Guide: Modal + Cloudflare Pages + Cloudflare Worker

## 1. Deploy Modal AI Backend (`backend/`)
```bash
pip install modal
modal setup

modal secret create portfolio-secrets \
  GROQ_API_KEY="your-groq-api-key" \
  MODAL_API_KEY="your-modal-api-key" \
  WORKER_PROXY_SECRET="generate-a-random-32-char-secret"

# Optional: run teacher-student distillation + QLoRA fine-tuning
modal run backend/distill_and_finetune.py

# Deploy the FastAPI + Groq + vLLM LoRA inference endpoint
modal deploy backend/app.py
```

## 2. Deploy Cloudflare Worker Rate Limiter (`cloudflare/`)
```bash
cd cloudflare
npx wrangler login
npx wrangler secret put MODAL_AGENT_URL
npx wrangler secret put WORKER_PROXY_SECRET
npx wrangler deploy
```
Copy the Worker URL (e.g., `https://ahmad-portfolio-rate-limiter.<your-subdomain>.workers.dev`).

## 3. Deploy Frontend on Cloudflare Pages + Custom Domain
1. Push this repository to GitHub.
2. In **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git** (or via CLI `npx wrangler pages deploy dist --project-name ahmad-portfolio`):
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `VITE_AGENT_API_URL=https://ahmad-portfolio-rate-limiter.<your-subdomain>.workers.dev`
3. **Custom Domain:**
   - Open your Cloudflare Pages project -> **Custom domains -> Set up a custom domain** and enter your domain (e.g., `m-ahmad-butt.me`).
   - Cloudflare provisions free SSL/TLS and global CDN automatically.
