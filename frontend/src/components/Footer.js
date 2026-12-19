import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <span>© {new Date().getFullYear()} TaskFlow</span>
      <div style={styles.links}>
        <Link to="/terms" style={styles.link}>Terms of Service</Link>
        <Link to="/privacy" style={styles.link}>Privacy Policy</Link>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    borderTop: '1px solid var(--border)',
    padding: '20px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    color: 'var(--text-muted)',
    fontSize: '0.8rem',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  },
  links: {
    display: 'flex',
    gap: 20,
  },
  link: {
    color: 'var(--text-muted)',
    transition: 'color 0.15s',
  },
};
