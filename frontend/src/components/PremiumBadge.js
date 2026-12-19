import { useNavigate } from 'react-router-dom';
import { CrownIcon, SparkIcon } from './icons';

export default function PremiumBadge({ isPremium }) {
  const navigate = useNavigate();

  if (isPremium) {
    return (
      <div style={styles.activeBadge}>
        <CrownIcon />
        <span>Premium</span>
      </div>
    );
  }

  return (
    <button onClick={() => navigate('/premium')} style={styles.upgradeBtn}>
      <SparkIcon /> Upgrade to Premium
    </button>
  );
}

const styles = {
  activeBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    background: 'var(--surface2)',
    border: '1px solid var(--border)',
    color: 'var(--gold)',
    padding: '5px 12px',
    borderRadius: 20,
    fontSize: '0.8rem',
    fontWeight: '700',
  },
  upgradeBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    background: 'var(--accent-wash)',
    border: '1px solid var(--border)',
    color: 'var(--accent-light)',
    padding: '7px 14px',
    borderRadius: 20,
    fontSize: '0.82rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s, border-color 0.2s',
    whiteSpace: 'nowrap',
  },
};
