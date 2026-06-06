# LocalLift Frontend UI/UX Plan

## 1. Branding & Visual Identity
- **Primary Color:** Trust Blue (#1A5AD7)
- **Secondary Color:** Accent Green (#2ECC71) for growth/success indicators.
- **Typography:** Modern Sans-serif (Inter or Roboto) for readability.
- **Voice:** Reliable, efficient, and "autopilot" - emphasizing that the business owner doesn't have to do extra work.

## 2. Marketing Landing Page
### Hero Section
- **Headline:** Never miss a lead again. Put your local reputation on autopilot.
- **Subheadline:** LocalLift automatically texts back missed calls and helps you collect 5-star Google reviews in seconds. Capture more business while you stay focused on the job.
- **CTA:** Start Free Trial / Get Started (No credit card required).
- **Visual:** A split mockup showing a missed call being instantly replied to with a text, and a happy customer scanning a QR code.

### Features / Benefits Sections
1. **Missed Call Text-Back:** "Your 24/7 Virtual Receptionist." Explain how it works: Call missed -> Auto SMS -> Conversation starts.
2. **Review Management:** "Dominate Local Search." QR codes for easy scanning. Automated follow-ups.
3. **Lead Dashboard:** "All your leads in one place." See stats on missed calls captured and review growth.

### Industry Focus
- Simple icon grid for target industries: Plumbers, HVAC, Salons, Dentists, Boutique Retailers.

### Pricing
- Three tiers as defined in the business plan (Starter, Growth, Scale).

## 3. Client Dashboard (Post-Login)
### Overview Tab
- **KPI Cards:**
    - Total Missed Calls Captured (Month/Week)
    - New Google Reviews Gained
    - Average Rating
    - Active Conversations
- **Chart:** Review growth over time.

### Review Management Tab
- **Recent Reviews:** List of latest Google reviews with "Reply" status.
- **QR Code Center:** Downloadable QR codes (PNG/SVG) and templates for print-outs (table tents, business cards).

### Settings Tab
- **Auto-Responder Config:** Custom text for the missed-call text-back.
- **Business Info:** Google Business Profile link integration.

## 4. Review Capture Flow (Customer Scan)
- **Direct & Simple:**
    - "Thanks for choosing [Business Name]!"
    - "How would you rate your experience today?"
    - **Star Rating (1-5):**
        - **4-5 Stars:** "Awesome! Would you mind sharing that on Google?" -> Large "Post to Google" button.
        - **1-3 Stars:** "We're sorry to hear that. How can we make it right?" -> Text area for private feedback sent directly to the owner.

## 5. Technical Stack
- **Framework:** Vite + React (Lightweight, fast dev).
- **Styling:** Tailwind CSS (Rapid UI development).
- **Components:** Headless UI / Shadcn UI for accessible, clean components.
- **Icons:** Lucide React.
- **Charts:** Recharts or Chart.js.

## 6. Next Steps
- [ ] Create high-fidelity mockups for the Hero section.
- [ ] Scaffold the Vite/React project.
- [ ] Implement the Review Capture Flow (highest impact for demo).
- [ ] Build the Dashboard shell.
