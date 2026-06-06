# LocalLift

LocalLift provides an "autopilot" administrative and reputation suite for small businesses. We solve two major pain points: losing customers to missed calls and low visibility on Google. By automating missed-call text-backs and streamlining the Google review process via QR codes, we help local businesses capture every lead and dominate local search results.

## Features

- **Automated Missed-Call Text-Back**: Instantly engage with customers who call when you're busy.
- **Review Capture Flow**: Seamless QR-code-based feedback system that gates negative feedback and directs positive experiences to Google.
- **Client Dashboard**: Unified view of missed calls, reviews, and reputation metrics.
- **Subscription Management**: Automated billing and tier management via Stripe.
- **Google Review Monitoring**: Automatic syncing and AI-powered/template-based auto-replies.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons.
- **Backend**: Next.js (API Routes), Turso (SQLite/libSQL), Stripe SDK, Twilio SDK.
- **Database**: SQLite (via Turso).

## Project Structure

- `backend/`: Next.js backend with API routes and core services.
- `frontend/`: React/Vite frontend for the marketing site and client dashboard.
- `architecture.md`: Detailed system architecture.
- `schema.sql`: Database schema definition.
- `frontend_plan.md`: UI/UX and frontend implementation strategy.

## Getting Started

Refer to the individual `README.md` files (if available) in `backend/` and `frontend/` or explore the codebase to understand the integration points.
