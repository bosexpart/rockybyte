# RockyByte Portfolio — Build & Netlify Deployment Guide

## 1. Local Development & Full-Stack Server
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in optional delivery variables:
   - `RESEND_API_KEY`: Your Resend API key for forwarding contact enquiries to `ajokexpart0@gmail.com`.
   - `ENQUIRY_TO_EMAIL`: Destination email (defaults to `ajokexpart0@gmail.com`).
   - `ENQUIRY_FROM_EMAIL`: Verified sender address in Resend (e.g., `RockyByte <noreply@yourdomain.com>`).
   - `DISCORD_WEBHOOK_URL`: Optional private Discord webhook URL for instant enquiry alerts.
   - `VITE_DISCORD_INVITE_URL`: Optional public Discord server/profile URL when ready.
   - `VITE_X_URL`: Optional public X/Twitter profile URL when ready.
   - `VITE_FACEBOOK_URL`: Optional public Facebook page URL when ready.
3. Start the Express + Vite server:
   ```bash
   npm run dev
   ```
   When running via Express (`npm run dev` or `npm start`), validated enquiries are persisted to `data/enquiries.json` and forwarded via Resend / Discord if configured.

## 2. Production Build
```bash
npm run build
```
The production static bundle is output to `dist/`.

## 3. Deploying to Netlify
This repository includes `netlify.toml` and `netlify/functions/enquiry.ts` pre-configured for Netlify:
1. Push the repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, choose **Add new site -> Import an existing project**.
3. Verify build settings (automatically detected from `netlify.toml`):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: `netlify/functions`
4. Under **Site configuration -> Environment variables**, add **at least one** delivery channel so serverless form submissions are delivered:
   - `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL=ajokexpart0@gmail.com` + `ENQUIRY_FROM_EMAIL`
   - and/or `DISCORD_WEBHOOK_URL`
   *(Because Netlify Functions are stateless, at least one of Resend or Discord Webhook must be configured for `/api/enquiries` to accept and deliver submissions on Netlify.)*
5. Trigger a deploy and verify `https://your-site.netlify.app/contact` submits cleanly.

## 4. Custom Domain Setup (Netlify)
1. Go to **Domain management -> Add a domain** in Netlify.
2. Point your DNS `A` record (apex) or `CNAME` record (`www`) to Netlify's load balancer as shown in the Netlify dashboard.
3. Enable **Automatic HTTPS (Let's Encrypt)** once DNS propagates.

## 5. Pre-Launch Verification Checklist
- [ ] All 6 main pages (`/`, `/about`, `/services`, `/portfolio`, `/faq-reviews`, `/contact`) load with unique `<title>` and meta descriptions.
- [ ] Mobile drawer navigation opens, navigates cleanly, and closes on route change.
- [ ] Portfolio category filters filter projects accurately and case study pages open cleanly.
- [ ] FAQ accordions expand and collapse with keyboard accessibility.
- [ ] Contact form validates required fields, email format, and Steam URLs without clearing input on error.
- [ ] Contact submission delivers to email / Discord webhook (or local `data/enquiries.json` on Express) and shows confirmation only on HTTP 201.
- [ ] Zero horizontal scrolling on mobile (`375px`) and desktop (`1440px`).
