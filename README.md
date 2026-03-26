# Investor Ops Dashboard Prototype

Premium local prototype for an investor-facing operating system demo.

## Run locally

```bash
cd /Users/ryancobb/.openclaw/workspace/projects/investor-ops-dashboard
npm install
npm run dev
```

Open <http://localhost:3000>.

## What this demo now includes

- Executive investor overview with scenario switching
- Interactive lead & deal pipeline with live stage movement
- Deal workspace with transcript-backed memory, underwriting snapshot, and checklist state changes
- Direct mail / marketing attribution screen with refreshable campaign actions
- Accounting intake review queue with approval actions
- Guided demo flow / walkthrough for presentations

## Product framing

This prototype is intentionally investor-facing, not an internal rep dashboard.

The story it tells:
- less manual re-entry across calls, notes, and offers
- less follow-up getting lost
- better visibility into active deals and next actions
- transcript/call memory turned into usable context
- direct mail performance tracked cleanly
- accounting intake routed through a lightweight approval workflow

## Verification

Verified locally with:

```bash
npm run build
curl -I http://127.0.0.1:3000
```

The app builds successfully and serves locally on port 3000 via `npm run dev`.
