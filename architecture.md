# LocalLift System Architecture

LocalLift is a SaaS platform designed to help small businesses capture missed leads and manage their online reputation.

## 1. High-Level Components

- **Web Application:** A React/Next.js frontend with a Node.js backend API.
- **Database:** SQLite (managed via Turso for team synchronization).
- **Worker Service:** Background process for handling asynchronous tasks like report generation and AI-generated review replies.
- **Integration Layer:**
    - **Stripe:** Subscription management and billing.
    - **Twilio:** SMS and call tracking.
    - **Google My Business API:** Fetching and replying to reviews.

## 2. Key Workflows

### 2.1 Missed Call Text-back
1.  **Twilio Webhook:** Triggered when a call to the business's Twilio number is missed.
2.  **Logic:** The system checks `business_settings` to see if text-back is enabled.
3.  **Action:** Sends an SMS using the `missed_call_text_template` to the caller.
4.  **Logging:** Interaction is recorded in the `interactions` table.

### 2.2 Review Management (QR Flow)
1.  **QR Code:** Each business gets a unique QR code pointing to a LocalLift-hosted landing page.
2.  **Feedback Capture:** The landing page asks for a rating.
    - **Positive (4-5 stars):** User is redirected to the business's Google Maps review page.
    - **Negative (1-3 stars):** User is shown a feedback form. The feedback is stored in `feedback_submissions` and the business owner is notified. This prevents public negative reviews and provides private insights.
3.  **Data Collection:** Customer contact info is saved to the `customers` table for future marketing/reporting.

### 2.3 Google Review Auto-reply
1.  **Monitoring:** A background job periodically polls the Google My Business API for new reviews (or uses Google Webhooks if available).
2.  **Reply Generation:** If `auto_review_reply_enabled` is set, the system generates a response using a template or LLM.
3.  **Execution:** The reply is posted back to Google via API.

### 2.4 Subscriptions & Billing
1.  **Stripe Checkout:** Handles new signups and plan upgrades.
2.  **Webhooks:** Listens for `invoice.paid`, `customer.subscription.deleted`, etc., to update `subscription_status` in the `businesses` table.

## 3. Technology Stack

- **Frontend:** Next.js (React)
- **Backend:** Node.js (API Routes)
- **Database:** SQLite (Turso)
- **Styling:** Tailwind CSS
- **Authentication:** NextAuth.js or similar
- **Deployment:** Vercel or similar containerized environment

## 4. Security
- **Multi-tenancy:** Every table includes a `business_id` to ensure data isolation.
- **API Security:** All external webhooks (Twilio, Stripe) must verify signatures.
- **Tokens:** Google OAuth refresh tokens are stored securely (consider encryption at rest).
