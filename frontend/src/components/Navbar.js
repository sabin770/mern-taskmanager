import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MarkIcon, PlusIcon, CrownIcon, LogoutIcon } from './icons';
import useMagnetic from '../hooks/useMagnetic';

export default function Navbar({ onNewTask }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const newTaskMagnet = useMagnetic(6);

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <nav className="navbar" style={styles.nav}>
      <div style={styles.logo}>
        <div style={styles.logoIcon}><MarkIcon /></div>
        <span style={styles.logoText}>TaskFlow</span>
      </div>

      <div className="navbar-right" style={styles.right}>
        <button className="btn" onClick={() => navigate('/premium')} style={styles.premiumBtn}>
          <CrownIcon /> <span className="navbar-btn-label">Premium</span>
        </button>

        <button
          ref={newTaskMagnet.ref}
          onMouseMove={newTaskMagnet.onMouseMove}
          onMouseLeave={newTaskMagnet.onMouseLeave}
          className="btn btn-primary"
          onClick={onNewTask}
          style={styles.newBtn}
        >
          <PlusIcon />
          <span className="navbar-btn-label">New Task</span>
        </button>

        <div style={styles.userMenu}>
          <button
            onClick={() => navigate('/profile')}
            style={styles.avatarBtn}
            aria-label="Go to profile"
            title="Profile"
          >
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="" style={styles.avatarImg} />
            ) : (
              <div style={styles.avatar}>{initials}</div>
            )}
          </button>
          <div className="navbar-user-info" style={styles.userInfo}>
            <span style={styles.userName}>{user?.name}</span>
          </div>
          <button onClick={logout} style={styles.logoutIconBtn} aria-label="Sign out" title="Sign out">
            <LogoutIcon />
          </button>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    height: '64px',
    background: 'var(--surface)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcon: {
    width: '32px',
    height: '32px',
    background: 'var(--accent)',
    borderRadius: 'var(--radius)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    color: '#fff',
  },
  logoText: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '800',
    fontSize: '1.2rem',
    letterSpacing: '-0.01em',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  premiumBtn: {
    padding: '8px 16px',
    background: 'var(--surface2)',
    border: '1px solid var(--border)',
    color: 'var(--gold)',
    fontWeight: '600',
    fontSize: '0.875rem',
  },
  newBtn: {
    padding: '8px 16px',
  },
  userMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  avatarBtn: {
    background: 'none',
    padding: 0,
    borderRadius: '50%',
    flexShrink: 0,
    lineHeight: 0,
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    background: 'var(--accent)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.8rem',
    color: '#fff',
    flexShrink: 0,
  },
  avatarImg: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    objectFit: 'cover',
    display: 'block',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  userName: {
    fontSize: '0.875rem',
    fontWeight: '600',
    lineHeight: 1.2,
  },
  logoutIconBtn: {
    background: 'none',
    color: 'var(--text-muted)',
    fontSize: '1.05rem',
    padding: '6px',
    borderRadius: '6px',
    display: 'flex',
    transition: 'background 0.15s, color 0.15s',
    flexShrink: 0,
  },
};
