-- Creating database schema for charity management system
-- Users table for charity administrators and donors
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  avatar_url TEXT,
  role VARCHAR(50) DEFAULT 'donor',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Donations table for tracking all donations
CREATE TABLE IF NOT EXISTS donations (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'IRR',
  status VARCHAR(20) DEFAULT 'pending',
  donation_type VARCHAR(50) DEFAULT 'one-time',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Transactions table for financial tracking
CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  donation_id INTEGER REFERENCES donations(id),
  transaction_type VARCHAR(20) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'completed',
  reference_number VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Campaigns table for charity campaigns
CREATE TABLE IF NOT EXISTS campaigns (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  goal_amount DECIMAL(10,2),
  raised_amount DECIMAL(10,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active',
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (name, email, phone, role) VALUES
('احمد محمدی', 'ahmad@example.com', '09123456789', 'admin'),
('فاطمه احمدی', 'fateme@example.com', '09123456788', 'donor'),
('علی رضایی', 'ali@example.com', '09123456787', 'donor');

INSERT INTO donations (user_id, amount, status, description) VALUES
(2, 500000, 'completed', 'کمک به خانواده نیازمند'),
(3, 1000000, 'completed', 'حمایت از پروژه آموزشی'),
(2, 250000, 'pending', 'کمک ماهانه');

INSERT INTO transactions (donation_id, transaction_type, amount, status, reference_number) VALUES
(1, 'donation', 500000, 'completed', 'TXN001'),
(2, 'donation', 1000000, 'completed', 'TXN002');
