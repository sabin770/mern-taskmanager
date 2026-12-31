import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Footer from '../components/Footer';
import { BackIcon, CameraIcon } from '../components/icons';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Avatar state
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Profile details state
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [savingProfile, setSavingProfile] = useState(false);

  // Password state
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [savingPassword, setSavingPassword] = useState(false);

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  // ── Avatar upload ────────────────────────────────────────────────
  const handlePick = () => fileInputRef.current?.click();

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please choose an image file');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error('Image must be under 5MB');
      return;
    }

    const localUrl = URL.createObjectURL(file);
    setPreview(localUrl);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const { data } = await api.post('/auth/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      updateUser({ avatarUrl: data.user.avatarUrl });
      toast.success('Profile picture updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploading(false);
      URL.revokeObjectURL(localUrl);
      setPreview(null);
    }
  };

  const displayImage = preview || user?.avatarUrl;

  // ── Profile details (name/email) ────────────────────────────────
  const handleProfileChange = (e) => setProfileForm({ ...profileForm, [e.target.name]: e.target.value });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    if (!profileForm.name.trim()) {
      toast.error('Name cannot be empty');
      return;
    }
    if (!EMAIL_RE.test(profileForm.email)) {
      toast.error('Please enter a valid email');
      return;
    }

    setSavingProfile(true);
    try {
      const { data } = await api.put('/auth/profile', profileForm);
      updateUser({ name: data.user.name, email: data.user.email });
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  // ── Password change ─────────────────────────────────────────────
  const handlePasswordChange = (e) => setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value });

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (passwordForm.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setSavingPassword(true);
    try {
      await api.put('/auth/password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success('Password updated');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.content}>
        <button onClick={() => navigate('/')} style={styles.backBtn}>
          <BackIcon /> Back to dashboard
        </button>

        <h1 style={styles.title}>Profile</h1>

        {/* Avatar card */}
        <div className="card" style={styles.card}>
          <div style={styles.avatarRow}>
            <div style={styles.avatarWrapper}>
              {displayImage ? (
                <img
                  src={displayImage}
                  alt="Profile"
                  style={{ ...styles.avatarImg, opacity: uploading ? 0.5 : 1 }}
                />
              ) : (
                <div style={{ ...styles.avatarFallback, opacity: uploading ? 0.5 : 1 }}>
                  {initials}
                </div>
              )}
              {uploading && <div className="spinner" style={styles.avatarSpinner} />}

              <button
                type="button"
                onClick={handlePick}
                style={styles.cameraBtn}
                aria-label="Change profile picture"
                title="Change profile picture"
                disabled={uploading}
              >
                <CameraIcon />
              </button>
            </div>

            <div>
              <div style={styles.name}>{user?.name}</div>
              <div style={styles.email}>{user?.email}</div>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handlePick}
                disabled={uploading}
                style={{ marginTop: 10, fontSize: '0.82rem', padding: '7px 14px' }}
              >
                {uploading ? 'Uploading…' : 'Change photo'}
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        {/* Profile details card */}
        <div className="card" style={{ ...styles.card, marginTop: 20 }}>
          <h2 style={styles.sectionTitle}>Account details</h2>
          <form onSubmit={handleProfileSubmit} style={styles.form}>
            <div className="form-group">
              <label>Full name</label>
              <input
                className="form-control"
                name="name"
                value={profileForm.name}
                onChange={handleProfileChange}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                className="form-control"
                name="email"
                type="email"
                value={profileForm.email}
                onChange={handleProfileChange}
              />
            </div>
            <button
              type="submit"
              className={`btn btn-primary${savingProfile ? ' btn-progress' : ''}`}
              disabled={savingProfile}
              style={{ alignSelf: 'flex-start' }}
            >
              {savingProfile ? 'Saving' : 'Save changes'}
            </button>
          </form>
        </div>

        {/* Change password card */}
        <div className="card" style={{ ...styles.card, marginTop: 20 }}>
          <h2 style={styles.sectionTitle}>Change password</h2>
          <form onSubmit={handlePasswordSubmit} style={styles.form}>
            <div className="form-group">
              <label>Current password</label>
              <input
                className="form-control"
                name="currentPassword"
                type="password"
                value={passwordForm.currentPassword}
                onChange={handlePasswordChange}
                required
              />
            </div>
            <div className="form-group">
              <label>New password</label>
              <input
                className="form-control"
                name="newPassword"
                type="password"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                minLength={6}
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm new password</label>
              <input
                className="form-control"
                name="confirmPassword"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={handlePasswordChange}
                minLength={6}
                required
              />
            </div>
            <button
              type="submit"
              className={`btn btn-primary${savingPassword ? ' btn-progress' : ''}`}
              disabled={savingPassword}
              style={{ alignSelf: 'flex-start' }}
            >
              {savingPassword ? 'Updating' : 'Update password'}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' },
  content: { maxWidth: 640, margin: '0 auto', padding: '32px 24px', flex: 1, width: '100%' },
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
  title: { fontSize: '1.7rem', fontWeight: 800, marginBottom: 20 },
  card: { display: 'flex', flexDirection: 'column', gap: 0 },
  sectionTitle: { fontSize: '1.05rem', fontWeight: 700, marginBottom: 16 },
  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  avatarRow: { display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' },
  avatarWrapper: { position: 'relative', width: 88, height: 88, flexShrink: 0 },
  avatarImg: {
    width: 88,
    height: 88,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1px solid var(--border)',
    transition: 'opacity 0.2s',
  },
  avatarFallback: {
    width: 88,
    height: 88,
    borderRadius: '50%',
    background: 'var(--accent)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '1.6rem',
    color: '#fff',
    transition: 'opacity 0.2s',
  },
  avatarSpinner: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 28,
    height: 28,
  },
  cameraBtn: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: 'var(--accent)',
    color: '#fff',
    border: '2px solid var(--surface)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.95rem',
    transition: 'background 0.15s',
  },
  name: { fontSize: '1.1rem', fontWeight: 700 },
  email: { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 2 },
};
