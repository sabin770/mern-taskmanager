const axios = require('axios');
const crypto = require('crypto');

const KHALTI_URL = process.env.KHALTI_URL || 'https://dev.khalti.com/api/v2/';
const SECRET_KEY = process.env.KHALTI_LIVE_SECRET_KEY;

// Mock mode: bypass Khalti entirely and simulate a successful payment.
// Use this only for local development/learning while Khalti's own sandbox is
// unreachable — never enable it where real users could reach it.
const MOCK_PAYMENTS = process.env.MOCK_PAYMENTS === 'true';

const PLANS = {
  monthly: { amount: 29900, label: 'Monthly Premium', amountNPR: 299 },  // NPR 299
  yearly:  { amount: 199900, label: 'Yearly Premium',  amountNPR: 1999 }, // NPR 1999
};

// Step 1: Initiate payment — get pidx + payment URL
const initiatePayment = async ({ plan, userId, userEmail, userName }) => {
  const { amount, label, amountNPR } = PLANS[plan];

  if (MOCK_PAYMENTS) {
    const mockPidx = `mock-${crypto.randomBytes(8).toString('hex')}`;
    const returnUrl = process.env.KHALTI_AFTER_PAYMENT_URL;
    // Skip Khalti's hosted checkout page entirely — redirect straight back to
    // your own callback route, exactly as if the user had paid successfully.
    return {
      pidx: mockPidx,
      payment_url: `${returnUrl}?pidx=${mockPidx}&status=Completed`,
      amount,
      amountNPR,
      plan,
    };
  }

  const payload = {
    return_url: process.env.KHALTI_AFTER_PAYMENT_URL,
    website_url: process.env.CLIENT_URL || 'http://localhost:3000',
    amount,          // in paisa
    purchase_order_id: `TF-${userId}-${Date.now()}`,
    purchase_order_name: `TaskFlow ${label}`,
    customer_info: {
      name: userName,
      email: userEmail,
    },
  };

  const { data } = await axios.post(`${KHALTI_URL}epayment/initiate/`, payload, {
    headers: { Authorization: `Key ${SECRET_KEY}` },
    timeout: 15000,
  });

  return { ...data, amount, amountNPR, plan };
};

// Step 2: Verify payment after redirect — confirm with Khalti
const verifyPayment = async (pidx) => {
  if (MOCK_PAYMENTS && pidx.startsWith('mock-')) {
    return {
      pidx,
      status: 'Completed',
      transaction_id: `mock-txn-${crypto.randomBytes(6).toString('hex')}`,
      fee: 0,
      refunded: false,
    };
  }

  const { data } = await axios.post(
    `${KHALTI_URL}epayment/lookup/`,
    { pidx },
    { headers: { Authorization: `Key ${SECRET_KEY}` }, timeout: 15000 }
  );
  return data;
};

module.exports = { initiatePayment, verifyPayment, PLANS };
