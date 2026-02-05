-- Unified Payment System Database Schema
-- Supports Stripe, PayPal, and Solana payments with automatic fee collection

-- Main transactions table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id VARCHAR(255) UNIQUE NOT NULL,
    merchant_id VARCHAR(255) NOT NULL,
    customer_id VARCHAR(255),
    gross_amount DECIMAL(10,2) NOT NULL CHECK (gross_amount > 0),
    platform_fee DECIMAL(10,2) NOT NULL CHECK (platform_fee >= 0),
    net_amount DECIMAL(10,2) NOT NULL CHECK (net_amount >= 0),
    payment_method VARCHAR(20) NOT NULL CHECK (payment_method IN ('stripe', 'paypal', 'solana')),
    transaction_id VARCHAR(255) NOT NULL,
    processor_transaction_id VARCHAR(255),
    merchant_tier VARCHAR(50) NOT NULL CHECK (merchant_tier IN ('basic', 'bronze', 'silver', 'gold', 'platinum', 'enterprise')),
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    webhook_processed BOOLEAN DEFAULT FALSE,
    webhook_processed_at TIMESTAMP WITH TIME ZONE,
    reconciliation_status VARCHAR(20) DEFAULT 'pending' CHECK (reconciliation_status IN ('pending', 'matched', 'discrepancy')),
    reconciled_at TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Merchant accounts table
CREATE TABLE merchant_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    merchant_id VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) NOT NULL,
    stripe_account_id VARCHAR(255),
    paypal_merchant_id VARCHAR(255),
    solana_wallet_address VARCHAR(255),
    tier VARCHAR(50) NOT NULL DEFAULT 'basic' CHECK (tier IN ('basic', 'bronze', 'silver', 'gold', 'platinum', 'enterprise')),
    is_active BOOLEAN DEFAULT TRUE,
    stripe_onboarding_completed BOOLEAN DEFAULT FALSE,
    paypal_onboarding_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Webhook events table for idempotency and audit
CREATE TABLE webhook_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    webhook_id VARCHAR(255) UNIQUE NOT NULL,
    processor VARCHAR(20) NOT NULL CHECK (processor IN ('stripe', 'paypal', 'solana')),
    event_type VARCHAR(255) NOT NULL,
    processed BOOLEAN DEFAULT FALSE,
    processed_at TIMESTAMP WITH TIME ZONE,
    transaction_id UUID REFERENCES transactions(id),
    raw_payload JSONB NOT NULL,
    signature VARCHAR(255),
    received_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Payment attempts table for retry logic
CREATE TABLE payment_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id VARCHAR(255) NOT NULL,
    merchant_id VARCHAR(255) NOT NULL,
    payment_method VARCHAR(20) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    attempt_number INTEGER NOT NULL DEFAULT 1,
    processor_response JSONB,
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Daily settlement summary
CREATE TABLE daily_settlements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    merchant_id VARCHAR(255) NOT NULL,
    settlement_date DATE NOT NULL,
    total_transactions INTEGER NOT NULL DEFAULT 0,
    gross_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
    platform_fees DECIMAL(12,2) NOT NULL DEFAULT 0,
    net_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
    stripe_count INTEGER DEFAULT 0,
    stripe_amount DECIMAL(12,2) DEFAULT 0,
    paypal_count INTEGER DEFAULT 0,
    paypal_amount DECIMAL(12,2) DEFAULT 0,
    solana_count INTEGER DEFAULT 0,
    solana_amount DECIMAL(12,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(merchant_id, settlement_date)
);

-- Fee rate configuration
CREATE TABLE fee_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tier VARCHAR(50) UNIQUE NOT NULL,
    rate DECIMAL(5,4) NOT NULL CHECK (rate > 0 AND rate <= 1),
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_transactions_merchant_id ON transactions(merchant_id);
CREATE INDEX idx_transactions_order_id ON transactions(order_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_payment_method ON transactions(payment_method);
CREATE INDEX idx_transactions_timestamp ON transactions(timestamp DESC);
CREATE INDEX idx_transactions_webhook_processed ON transactions(webhook_processed, status);
CREATE INDEX idx_transactions_reconciliation ON transactions(reconciliation_status, status);
CREATE INDEX idx_transactions_processor_transaction_id ON transactions(processor_transaction_id, payment_method);

CREATE INDEX idx_merchant_accounts_merchant_id ON merchant_accounts(merchant_id);
CREATE INDEX idx_merchant_accounts_email ON merchant_accounts(email);
CREATE INDEX idx_merchant_accounts_tier ON merchant_accounts(tier);

CREATE INDEX idx_webhook_events_processor ON webhook_events(processor);
CREATE INDEX idx_webhook_events_processed ON webhook_events(processed);
CREATE INDEX idx_webhook_events_transaction_id ON webhook_events(transaction_id);
CREATE INDEX idx_webhook_events_webhook_id ON webhook_events(webhook_id);

CREATE INDEX idx_payment_attempts_order_id ON payment_attempts(order_id);
CREATE INDEX idx_payment_attempts_merchant_id ON payment_attempts(merchant_id);
CREATE INDEX idx_payment_attempts_status ON payment_attempts(status);

CREATE INDEX idx_daily_settlements_merchant_date ON daily_settlements(merchant_id, settlement_date DESC);

-- Triggers for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON transactions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_merchant_accounts_updated_at BEFORE UPDATE ON merchant_accounts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payment_attempts_updated_at BEFORE UPDATE ON payment_attempts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_daily_settlements_updated_at BEFORE UPDATE ON daily_settlements
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fee_rates_updated_at BEFORE UPDATE ON fee_rates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default fee rates
INSERT INTO fee_rates (tier, rate, description) VALUES
('basic', 0.0300, 'Basic tier - 3% platform fee'),
('bronze', 0.0500, 'Bronze tier - 5% platform fee'),
('silver', 0.0700, 'Silver tier - 7% platform fee'),
('gold', 0.0900, 'Gold tier - 9% platform fee'),
('platinum', 0.1200, 'Platinum tier - 12% platform fee'),
('enterprise', 0.1500, 'Enterprise tier - 15% platform fee');

-- Views for common queries
CREATE VIEW merchant_transaction_summary AS
SELECT 
    m.merchant_id,
    m.email,
    m.tier,
    COUNT(t.id) as total_transactions,
    COALESCE(SUM(t.gross_amount), 0) as total_gross_amount,
    COALESCE(SUM(t.platform_fee), 0) as total_platform_fees,
    COALESCE(SUM(t.net_amount), 0) as total_net_amount,
    MAX(t.timestamp) as last_transaction_date
FROM merchant_accounts m
LEFT JOIN transactions t ON m.merchant_id = t.merchant_id AND t.status = 'completed'
GROUP BY m.merchant_id, m.email, m.tier;

CREATE VIEW daily_payment_overview AS
SELECT 
    DATE(t.timestamp) as transaction_date,
    t.payment_method,
    COUNT(*) as transaction_count,
    SUM(t.gross_amount) as gross_amount,
    SUM(t.platform_fee) as platform_fees,
    SUM(t.net_amount) as net_amount
FROM transactions t
WHERE t.status = 'completed'
GROUP BY DATE(t.timestamp), t.payment_method
ORDER BY transaction_date DESC, t.payment_method;
