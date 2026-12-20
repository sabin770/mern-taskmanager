import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { usePremium } from '../hooks/usePremium';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';
import { BackIcon, CrownIcon, CheckIcon, MailIcon, ReceiptIcon } from '../components/icons';
import Toggle from '../components/Toggle';
import Footer from '../components/Footer';
import useMagnetic from '../hooks/useMagnetic';

export default function PremiumPage() {
  const { user } = useAuth();
  const { status, plans, loading, history, fetchHistory, initiatePurchase, updateNotifications } = usePremium();
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [purchasing, setPurchasing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState({ emailReminders: true, reminderHoursBefore: 24 });
  const navigate = useNavigate();
  const payMagnet = useMagnetic(5);

  const handlePurchase = async () => {
    setPurchasing(true);
    try {
      await initiatePurchase(selectedPlan);
    } finally {
      setPurchasing(false);
    }
  };

  const handleShowHistory = async () => {
    await fetchHistory();
    setShowHistory(true);
  };

  if (loading) return (
    <div style={styles.page}>
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 80 }}>
        <div className="spinner" />
      </div>
    </div>
  );

  const selected = plans.find((p) => p.id === selectedPlan);

  return (
    <div style={styles.page}>
      {/* Header */}
      <div className="premium-header" style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.backBtn}><BackIcon /> Back to dashboard</button>
        <div style={styles.headerContent}>
          <div style={styles.crownBadge}><CrownIcon /></div>
          <h1 className="premium-title" style={styles.title}>TaskFlow Premium</h1>
          <p style={styles.subtitle}>Get email reminders and never miss a deadline again</p>
        </div>
      </div>

      <div style={styles.content}>

        {/* Already Premium */}
        {status?.isPremium ? (
          <div style={styles.activeBanner}>
            <div style={styles.activeBannerLeft}>
              <span style={styles.activeCrown}><CrownIcon /></span>
              <div>
                <div style={styles.activeBannerTitle}>Premium active</div>
                <div style={styles.activeBannerSub}>
                  {status.premiumExpiry
                    ? `Expires ${format(new Date(status.premiumExpiry), 'MMMM d, yyyy')} (${status.daysLeft} days left)`
                    : 'Lifetime access'}
                </div>
              </div>
            </div>
            <button className="btn btn-ghost" onClick={handleShowHistory} style={{ fontSize: '0.85rem' }}>
              View receipts
            </button>
          </div>
        ) : null}

        {/* Plans */}
        {!status?.isPremium && (
          <>
            <h2 style={styles.sectionTitle}>Choose your plan</h2>
            <div className="plans-grid" style={styles.plans}>
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  style={{
                    ...styles.planCard,
                    ...(selectedPlan === plan.id ? styles.planCardSelected : {}),
                  }}
                >
                  {plan.id === 'yearly' && <div style={styles.popularBadge}>Most popular</div>}
                  <div style={styles.planHeader}>
                    <div style={styles.planName}>{plan.name}</div>
                    <div style={styles.planPrice}>
                      <span style={styles.planAmount}>{plan.priceFormatted}</span>
                      <span style={styles.planPeriod}>/{plan.period}</span>
                    </div>
                    {plan.savings && <div style={styles.savings}>{plan.savings}</div>}
                  </div>
                  <ul style={styles.featureList}>
                    {plan.features.map((f) => (
                      <li key={f} style={styles.featureItem}>
                        <CheckIcon style={{ color: 'var(--green)', flexShrink: 0 }} /> {f}
                      </li>
                    ))}
                  </ul>
                  <div style={{
                    ...styles.radioCircle,
                    ...(selectedPlan === plan.id ? styles.radioCircleSelected : {}),
                  }} />
                </div>
              ))}
            </div>

            <button
              ref={payMagnet.ref}
              onMouseMove={payMagnet.onMouseMove}
              onMouseLeave={payMagnet.onMouseLeave}
              className={`btn btn-primary${purchasing ? ' btn-progress' : ''}`}
              style={styles.buyBtn}
              onClick={handlePurchase}
              disabled={purchasing}
            >
              {purchasing ? 'Redirecting to Khalti' : `Pay ${selected?.priceFormatted} with Khalti`}
            </button>

            <div style={styles.khaltiNote}>
              <img
                src="https://khalti.com/static/khalti-logo.png"
                alt="Khalti"
                style={{ height: 20, opacity: 0.7 }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <span>Secure payment via Khalti, Nepal's trusted payment gateway.</span>
            </div>
            <p style={styles.legalNote}>
              By paying you agree to the <Link to="/terms" style={styles.legalLink}>Terms of Service</Link> and{' '}
              <Link to="/privacy" style={styles.legalLink}>Privacy Policy</Link>, including the refund terms for Premium.
            </p>
          </>
        )}

        {/* Notification Settings (premium only) */}
        {status?.isPremium && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}><MailIcon /> Email reminder settings</h2>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={styles.toggleRow}>
                <div>
                  <div style={styles.toggleLabel}>Email reminders</div>
                  <div style={styles.toggleSub}>Receive daily emails about upcoming and overdue tasks</div>
                </div>
                <Toggle
                  checked={notifPrefs.emailReminders}
                  onChange={(v) => setNotifPrefs({ ...notifPrefs, emailReminders: v })}
                />
              </div>

              <div className="form-group">
                <label>Remind me this many hours before due date</label>
                <select
                  className="form-control"
                  value={notifPrefs.reminderHoursBefore}
                  onChange={(e) => setNotifPrefs({ ...notifPrefs, reminderHoursBefore: Number(e.target.value) })}
                >
                  <option value={6}>6 hours before</option>
                  <option value={12}>12 hours before</option>
                  <option value={24}>24 hours before (1 day)</option>
                  <option value={48}>48 hours before (2 days)</option>
                  <option value={72}>72 hours before (3 days)</option>
                </select>
              </div>

              <button
                className="btn btn-primary"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => updateNotifications(notifPrefs)}
              >
                Save preferences
              </button>
            </div>
          </div>
        )}

        {/* Payment History Modal */}
        {showHistory && (
          <div style={styles.section}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={styles.sectionTitle}><ReceiptIcon /> Payment history</h2>
              <button className="btn btn-ghost" onClick={() => setShowHistory(false)} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Close</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {history.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No payments found.</p>
              ) : history.map((p) => (
                <div key={p._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>
                      {p.plan === 'yearly' ? 'Yearly' : 'Monthly'} Premium
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {format(new Date(p.createdAt), 'MMM d, yyyy')} (ID: {p.transactionId || p.pidx})
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: 'var(--green)' }}>NPR {p.amountNPR}</div>
                    <span className="badge badge-completed">Paid</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' },
  header: {
    background: 'var(--surface)',
    borderBottom: '1px solid var(--border)',
    padding: '24px 32px 40px',
  },
  backBtn: {
    background: 'none',
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
    marginBottom: 24,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    cursor: 'pointer',
    padding: 0,
  },
  headerContent: { textAlign: 'center', maxWidth: 600, margin: '0 auto' },
  crownBadge: {
    fontSize: '2.2rem',
    marginBottom: 12,
    display: 'flex',
    justifyContent: 'center',
    color: 'var(--gold)',
  },
  title: { fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: 8 },
  subtitle: { color: 'var(--text-muted)', fontSize: '1rem' },
  content: { maxWidth: 800, margin: '0 auto', padding: '40px 24px', display: 'flex', flexDirection: 'column', gap: 32, flex: 1, width: '100%' },
  activeBanner: {
    background: 'var(--accent-wash)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '20px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  activeBannerLeft: { display: 'flex', alignItems: 'center', gap: 16 },
  activeCrown: { fontSize: '1.6rem', color: 'var(--gold)', display: 'flex' },
  activeBannerTitle: { fontWeight: 700, fontSize: '1.1rem', marginBottom: 4 },
  activeBannerSub: { color: 'var(--text-muted)', fontSize: '0.875rem' },
  sectionTitle: { fontSize: '1.3rem', fontWeight: '700', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 },
  section: {},
  plans: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  planCard: {
    background: 'var(--surface)',
    border: '2px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '24px',
    cursor: 'pointer',
    transition: 'border-color 0.2s, background 0.2s',
    position: 'relative',
    overflow: 'hidden',
  },
  planCardSelected: { borderColor: 'var(--accent)', background: 'var(--accent-wash)' },
  popularBadge: {
    position: 'absolute',
    top: 12, right: 12,
    background: 'var(--accent)',
    color: '#fff',
    fontSize: '0.7rem',
    fontWeight: 700,
    padding: '3px 10px',
    borderRadius: 20,
  },
  planHeader: { marginBottom: 16 },
  planName: { fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 8 },
  planPrice: { display: 'flex', alignItems: 'baseline', gap: 4 },
  planAmount: { fontSize: '2rem', fontWeight: '800', fontFamily: 'Syne, sans-serif' },
  planPeriod: { color: 'var(--text-muted)', fontSize: '0.9rem' },
  savings: { marginTop: 6, fontSize: '0.8rem', color: 'var(--green)', fontWeight: 600 },
  featureList: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 },
  featureItem: { fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', gap: 8, alignItems: 'flex-start' },
  radioCircle: { width: 18, height: 18, borderRadius: '50%', border: '2px solid var(--border)', marginTop: 8 },
  radioCircleSelected: { border: '5px solid var(--accent)', background: 'var(--accent-wash)' },
  buyBtn: { width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1rem', fontWeight: 700 },
  khaltiNote: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
    color: 'var(--text-muted)',
    fontSize: '0.8rem',
  },
  legalNote: {
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: '0.75rem',
    lineHeight: 1.6,
    marginTop: -16,
  },
  legalLink: { color: 'var(--accent-light)', textDecoration: 'underline' },
  toggleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleLabel: { fontWeight: 600, marginBottom: 4 },
  toggleSub: { fontSize: '0.82rem', color: 'var(--text-muted)' },
};
