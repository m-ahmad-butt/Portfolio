# Free Deployment Guide: Modal + Cloudflare Pages + Cloudflare Worker

## 1. Deploy Modal AI Backend & QLoRA Fine-Tune ($30/mo Free Credits)
```bash
pip install modal
modal setup

modal secret create portfolio-secrets \
  MODAL_API_KEY="your-modal-api-key" \
  WORKER_PROXY_SECRET="generate-a-random-32-char-secret"

# Run teacher-student distillation + QLoRA fine-tuning on Modal L4 (< $0.50)
modal run modal_backend/distill_and_finetune.py

# Deploy the FastAPI + vLLM LoRA inference endpoint
modal deploy modal_backend/app.py
```
Copy the printed `fastapi_app` URL (e.g., `https://m-ahmad-butt--ahmad-portfolio-agent-fastapi-app.modal.run`).

## 2. Deploy Cloudflare Worker Rate Limiter (Free: 100k req/day)
```bash
cd cloudflare-worker
npx wrangler login
npx wrangler secret put MODAL_AGENT_URL
npx wrangler secret put WORKER_PROXY_SECRET
npx wrangler deploy
```
Copy the Worker URL (e.g., `https://ahmad-portfolio-rate-limiter.<your-subdomain>.workers.dev`).

## 3. Deploy Frontend on Cloudflare Pages (Free Unlimited Bandwidth)
1. Push this repository to GitHub.
2. In **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `VITE_AGENT_API_URL=https://ahmad-portfolio-rate-limiter.<your-subdomain>.workers.dev`
3. Free Domain Options:
   - Use the free `*.pages.dev` subdomain provided automatically, **or**
   - Connect your existing `m-ahmad-butt.me` domain in **Custom domains** for **$0** (Cloudflare DNS & SSL are free).
