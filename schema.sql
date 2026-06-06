-- LocalLift Database Schema

-- Businesses table: Core entity for multi-tenancy
CREATE TABLE businesses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    google_place_id TEXT,
    twilio_number TEXT,
    stripe_customer_id TEXT,
    stripe_subscription_id TEXT,
    subscription_status TEXT, -- 'active', 'trialing', 'canceled', 'past_due'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Users table: Platform access for business owners/staff
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    business_id TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'admin', -- 'admin', 'staff'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id)
);

-- Customers table: End-customers of the local businesses
CREATE TABLE customers (
    id TEXT PRIMARY KEY,
    business_id TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    first_name TEXT,
    last_name TEXT,
    last_interaction_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id)
);

-- Interactions table: Log of all touchpoints (SMS, missed calls, emails)
CREATE TABLE interactions (
    id TEXT PRIMARY KEY,
    business_id TEXT NOT NULL,
    customer_id TEXT,
    type TEXT NOT NULL, -- 'missed_call', 'sms_sent', 'sms_received', 'email_sent'
    direction TEXT NOT NULL, -- 'inbound', 'outbound'
    content TEXT,
    status TEXT, -- 'delivered', 'missed', 'failed', 'sent'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Reviews table: Synced Google Reviews
CREATE TABLE reviews (
    id TEXT PRIMARY KEY, -- Google Review ID
    business_id TEXT NOT NULL,
    customer_name TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    reply_text TEXT,
    replied_at DATETIME,
    review_date DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id)
);

-- Feedback submissions: Internal feedback from the QR capture flow
CREATE TABLE feedback_submissions (
    id TEXT PRIMARY KEY,
    business_id TEXT NOT NULL,
    customer_id TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    captured_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Business Settings: Logic and integration configurations
CREATE TABLE business_settings (
    business_id TEXT PRIMARY KEY,
    missed_call_text_back_enabled BOOLEAN DEFAULT FALSE,
    missed_call_text_template TEXT DEFAULT 'Hi! We missed your call. How can we help?',
    auto_review_reply_enabled BOOLEAN DEFAULT FALSE,
    review_reply_logic TEXT DEFAULT 'template', -- 'ai', 'template'
    google_api_refresh_token TEXT,
    FOREIGN KEY (business_id) REFERENCES businesses(id)
);
