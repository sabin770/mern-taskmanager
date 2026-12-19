import { Link } from 'react-router-dom';
import { BackIcon } from '../components/icons';

export default function PrivacyPage() {
  return (
    <div style={styles.page}>
      <div style={styles.content}>
        <Link to="/" style={styles.back}><BackIcon /> Back to Dashboard</Link>
        <h1 style={styles.title}>Privacy Policy</h1>
        <p style={styles.updated}>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <Section heading="1. What we collect">
          Your name, email address, and password (stored as a hash, not in plain text) when you
          register. The tasks, descriptions, tags, and due dates you create. If you subscribe to
          Premium, your subscription status, plan, and payment history (amount, date, and transaction
          ID, not your card or wallet details).
        </Section>

        <Section heading="2. Payment data">
          Premium payments are handled by Khalti. TaskFlow receives a payment confirmation and
          transaction reference from Khalti after a successful payment; it does not receive or store
          your Khalti login, card number, or wallet PIN.
        </Section>

        <Section heading="3. How we use it">
          To run your account and task list, to send Premium email reminders you've opted into, and
          to verify and record Premium payments.
        </Section>

        <Section heading="4. Sharing">
          We don't sell your data. It's shared only with the service providers needed to run
          TaskFlow, such as Khalti for payment processing and our email provider for reminder
          emails.
        </Section>

        <Section heading="5. Your choices">
          You can edit or delete your tasks at any time, turn Premium email reminders off from the
          Premium page, and request deletion of your account and associated data.
        </Section>

        <Section heading="6. Security">
          Passwords are hashed, and traffic to TaskFlow is encrypted in transit. No method of storage
          or transmission is perfectly secure, but we take reasonable steps to protect your data.
        </Section>

        <Section heading="7. Contact">
          Questions about this policy can be sent to the contact address listed in your account
          settings.
        </Section>
      </div>
    </div>
  );
}

function Section({ heading, children }) {
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>{heading}</h2>
      <p style={styles.body}>{children}</p>
    </section>
  );
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' },
  content: { maxWidth: 720, margin: '0 auto', padding: '48px 24px 80px' },
  back: { display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 32 },
  title: { fontSize: '2rem', fontWeight: 800, marginBottom: 6 },
  updated: { color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 36 },
  section: { marginBottom: 28 },
  heading: { fontSize: '1.05rem', fontWeight: 700, marginBottom: 8 },
  body: { color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem' },
};
