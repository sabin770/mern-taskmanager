import { Link } from 'react-router-dom';
import { BackIcon } from '../components/icons';

export default function TermsPage() {
  return (
    <div style={styles.page}>
      <div style={styles.content}>
        <Link to="/" style={styles.back}><BackIcon /> Back to Dashboard</Link>
        <h1 style={styles.title}>Terms of Service</h1>
        <p style={styles.updated}>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <Section heading="1. Using TaskFlow">
          TaskFlow lets you create an account to track, organize, and manage personal tasks. By creating
          an account you agree to provide accurate information and to keep your login credentials
          confidential. You are responsible for all activity under your account.
        </Section>

        <Section heading="2. Premium subscriptions and payments">
          TaskFlow offers an optional paid Premium tier (email reminders for upcoming and overdue tasks).
          Premium payments are processed by Khalti, a third-party payment gateway operating in Nepal.
          TaskFlow does not store your card or wallet credentials; Khalti's own terms govern the
          payment transaction itself. Premium access activates once a payment is verified, and the
          chosen plan period (monthly or yearly) is shown before you pay.
        </Section>

        <Section heading="3. Refunds">
          Because Premium grants immediate digital access, payments are generally non-refundable once
          the subscription period has started, except where required by applicable law or at our
          discretion for a billing error.
        </Section>

        <Section heading="4. Acceptable use">
          You agree not to use TaskFlow to store unlawful content, attempt to disrupt the service, or
          access accounts that are not your own.
        </Section>

        <Section heading="5. Termination">
          You may stop using TaskFlow and delete your account at any time. We may suspend accounts that
          violate these terms.
        </Section>

        <Section heading="6. Changes">
          We may update these terms as the product changes. Continued use of TaskFlow after an update
          means you accept the revised terms.
        </Section>

        <Section heading="7. Contact">
          Questions about these terms can be sent to the contact address listed in your account settings.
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
