import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Footer from '../components/Footer';
import { BackIcon, CameraIcon } from '../components/icons';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handlePick = () => fileInputRef.current?.click();

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow picking the same file again later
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

  return (
    <div style={styles.page}>
      <div style={styles.content}>
        <button onClick={() => navigate('/')} style={styles.backBtn}>
          <BackIcon /> Back to dashboard
        </button>

        <h1 style={styles.title}>Profile</h1>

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
