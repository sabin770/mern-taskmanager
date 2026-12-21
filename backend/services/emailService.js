const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

const send = async ({ to, subject, html }) => {
  try {
    await resend.emails.send({
      from: 'TaskFlow <onboarding@resend.dev>',
      to,
      subject,
      html,
    });
    console.log(`Email sent to ${to}`);
  } catch (error) {
    console.error(`Email send failed to ${to}:`, error.message);
    throw error;
  }
};

// ── Base template wrapper ─────────────────────────────────────────────────────
const wrap = (content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width"/>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #121311; color: #ece9e2; }
    .container { max-width: 580px; margin: 40px auto; background: #1a1b18; border: 1px solid #35362f; border-radius: 12px; overflow: hidden; }
    .header { background: #2f8f7f; padding: 28px 32px; display: flex; align-items: center; }
    .mark { display: inline-block; width: 32px; height: 32px; background: rgba(255,255,255,0.18); border-radius: 7px; text-align: center; line-height: 32px; font-weight: 800; font-size: 13px; color: #fff; vertical-align: middle; margin-right: 10px; }
    .logo { font-size: 20px; font-weight: 800; color: #fff; letter-spacing: -0.3px; vertical-align: middle; }
    .body { padding: 32px; }
    h2 { font-size: 20px; font-weight: 700; margin-bottom: 12px; }
    h3 { font-size: 14px; font-weight: 700; margin: 20px 0 8px; letter-spacing: 0.01em; }
    p { color: #918d80; line-height: 1.6; margin-bottom: 16px; font-size: 15px; }
    .highlight { color: #ece9e2; }
    .btn { display: inline-block; background: #2f8f7f; color: #fff !important; padding: 13px 26px; border-radius: 7px; text-decoration: none; font-weight: 600; font-size: 15px; margin: 8px 0; }
    .card { background: #232420; border: 1px solid #35362f; border-radius: 10px; padding: 18px 20px; margin: 20px 0; }
    .row { display: flex; justify-content: space-between; padding: 9px 0; border-bottom: 1px solid #35362f; font-size: 14px; }
    .row:last-child { border-bottom: none; }
    .row .label { color: #918d80; }
    .row .value { color: #ece9e2; font-weight: 600; text-align: right; }
    .badge { display: inline-block; background: rgba(47,143,127,0.18); color: #49a797; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
    .status-active { color: #4c9a6a; font-weight: 600; }
    .task-item { background: #232420; border: 1px solid #35362f; border-left: 3px solid #35362f; border-radius: 8px; padding: 13px 16px; margin: 8px 0; }
    .task-item.urgent { border-left-color: #c5543f; }
    .task-item.warning { border-left-color: #c2962f; }
    .task-title { font-weight: 600; font-size: 15px; margin-bottom: 5px; }
    .task-meta { font-size: 12px; color: #918d80; }
    .priority-high { color: #c5543f; font-weight: 600; }
    .priority-medium { color: #c2962f; font-weight: 600; }
    .priority-low { color: #4c9a6a; font-weight: 600; }
    .footer { padding: 22px 32px; border-top: 1px solid #35362f; text-align: center; }
    .footer p { font-size: 12px; color: #918d80; margin: 0; line-height: 1.6; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <span class="mark">TF</span><span class="logo">TaskFlow</span>
    </div>
    <div class="body">${content}</div>
    <div class="footer">
      <p>© ${new Date().getFullYear()} TaskFlow. You're receiving this because you have an account with us.</p>
    </div>
  </div>
</body>
</html>`;

// ── Email: Purchase Receipt ───────────────────────────────────────────────────
const sendPurchaseReceipt = async ({ user, payment }) => {
  const planLabel = payment.plan === 'yearly' ? 'Yearly Plan' : 'Monthly Plan';
  const expiry = payment.plan === 'yearly'
    ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  const html = wrap(`
    <h2>Welcome to Premium, ${user.name}</h2>
    <p>Your payment was successful. Here's your receipt:</p>
    <div class="card">
      <div class="row"><span class="label">Plan</span><span class="value">${planLabel} <span class="badge">Premium</span></span></div>
      <div class="row"><span class="label">Amount Paid</span><span class="value">NPR ${payment.amountNPR}</span></div>
      <div class="row"><span class="label">Transaction ID</span><span class="value">${payment.transactionId || payment.pidx}</span></div>
      <div class="row"><span class="label">Payment Method</span><span class="value">Khalti</span></div>
      <div class="row"><span class="label">Date</span><span class="value">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
      <div class="row"><span class="label">Valid Until</span><span class="value">${expiry.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
    </div>
    <h2 style="margin-top:24px">What you unlocked</h2>
    <div class="card">
      <div class="row"><span class="label">Email Reminders</span><span class="value status-active">Active</span></div>
      <div class="row"><span class="label">Due Date Alerts</span><span class="value status-active">Active</span></div>
      <div class="row"><span class="label">Priority Notifications</span><span class="value status-active">Active</span></div>
    </div>
    <a href="${process.env.CLIENT_URL}" class="btn">Go to Dashboard</a>
  `);

  await send({ to: user.email, subject: 'TaskFlow Premium: Payment Receipt', html });
};

// ── Email: Task Due Reminder ──────────────────────────────────────────────────
const sendTaskReminder = async ({ user, tasks }) => {
  const overdueList = tasks.filter(t => new Date(t.dueDate) < new Date());
  const dueSoonList = tasks.filter(t => new Date(t.dueDate) >= new Date());

  const renderTask = (task) => {
    const isOverdue = new Date(task.dueDate) < new Date();
    const dueStr = new Date(task.dueDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    return `
      <div class="task-item ${isOverdue ? 'urgent' : 'warning'}">
        <div class="task-title">${task.title}</div>
        <div class="task-meta">Due ${dueStr} &nbsp; <span class="priority-${task.priority}">${task.priority} priority</span> &nbsp; ${task.status}</div>
      </div>`;
  };

  const html = wrap(`
    <h2>Task reminder</h2>
    <p>Hi <span class="highlight">${user.name}</span>, here's a heads-up on your pending tasks:</p>
    ${overdueList.length > 0 ? `
      <h3 style="color:#c5543f">Overdue (${overdueList.length})</h3>
      ${overdueList.map(renderTask).join('')}
    ` : ''}
    ${dueSoonList.length > 0 ? `
      <h3 style="color:#c2962f">Due soon (${dueSoonList.length})</h3>
      ${dueSoonList.map(renderTask).join('')}
    ` : ''}
    <a href="${process.env.CLIENT_URL}" class="btn" style="margin-top:24px">View all tasks</a>
    <p style="margin-top:16px;font-size:13px">You're receiving this because you have TaskFlow Premium.</p>
  `);

  await send({
    to: user.email,
    subject: `You have ${tasks.length} task${tasks.length > 1 ? 's' : ''} that need attention`,
    html,
  });
};

// ── Email: Welcome ────────────────────────────────────────────────────────────
const sendWelcomeEmail = async ({ user }) => {
  const html = wrap(`
    <h2>Welcome to TaskFlow, ${user.name}</h2>
    <p>Your account has been created. Start organizing your tasks and boost your productivity.</p>
    <div class="card">
      <div class="row"><span class="label">Account</span><span class="value">${user.email}</span></div>
      <div class="row"><span class="label">Plan</span><span class="value">Free</span></div>
    </div>
    <p>Upgrade to <strong style="color:#49a797">Premium</strong> to unlock email reminders and due-date notifications.</p>
    <a href="${process.env.CLIENT_URL}" class="btn">Get started</a>
  `);

  await send({ to: user.email, subject: 'Welcome to TaskFlow', html });
};

module.exports = { sendPurchaseReceipt, sendTaskReminder, sendWelcomeEmail };
