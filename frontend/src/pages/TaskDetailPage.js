import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import api from '../utils/api';
import Footer from '../components/Footer';
import TaskModal from '../components/TaskModal';
import HoldButton from '../components/HoldButton';
import {
  BackIcon, EditIcon, CycleIcon, TrashIcon, CalendarIcon, AlertIcon, PlusIcon,
} from '../components/icons';

const statusLabel = { todo: 'To Do', 'in-progress': 'In Progress', completed: 'Completed' };
const statusCycle = { todo: 'in-progress', 'in-progress': 'completed', completed: 'todo' };

const ACTIVITY_ICON = {
  created: PlusIcon,
  'status-changed': CycleIcon,
  updated: EditIcon,
};

const activityLabel = (entry) => {
  if (entry.action === 'created') return 'Task created';
  if (entry.action === 'status-changed') return `Status changed to ${statusLabel[entry.detail] || entry.detail}`;
  if (entry.action === 'updated') return 'Details updated';
  return entry.action;
};

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchTask = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/tasks/${id}`);
      setTask(data.task);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load task');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchTask(); }, [fetchTask]);

  const handleSave = async (updates) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, updates);
      setTask(data.task);
      toast.success('Task updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update task');
      throw err;
    }
  };

  const handleStatusCycle = async () => {
    try {
      const nextStatus = statusCycle[task.status];
      const { data } = await api.patch(`/tasks/${id}/status`, { status: nextStatus });
      setTask(data.task);
      toast.success(`Moved to ${statusLabel[nextStatus]}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Task deleted');
      navigate('/');
    } catch {
      toast.error('Failed to delete task');
    }
  };

  if (loading) {
    return (
      <div style={styles.page}>
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 80 }}>
          <div className="spinner" />
        </div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div style={styles.page}>
        <div style={styles.content}>
          <button onClick={() => navigate('/')} style={styles.backBtn}><BackIcon /> Back to dashboard</button>
          <p style={{ color: 'var(--red)' }}>{error || 'Task not found'}</p>
        </div>
      </div>
    );
  }

  const isOverdue = task.dueDate && task.status !== 'completed' && new Date(task.dueDate) < new Date();
  const sortedLog = [...(task.activityLog || [])].reverse();

  return (
    <div style={styles.page}>
      <div style={styles.content}>
        <button onClick={() => navigate('/')} style={styles.backBtn}><BackIcon /> Back to dashboard</button>

        <div className="card" style={styles.mainCard}>
          <div style={styles.badges}>
            <span className={`badge badge-${task.status}`}>{statusLabel[task.status]}</span>
            <span className={`badge badge-${task.priority}`}>{task.priority}</span>
          </div>

          <h1 style={{
            ...styles.title,
            textDecoration: task.status === 'completed' ? 'line-through' : 'none',
            opacity: task.status === 'completed' ? 0.6 : 1,
          }}>
            {task.title}
          </h1>

          {task.description && <p style={styles.description}>{task.description}</p>}

          {task.tags?.length > 0 && (
            <div style={styles.tags}>
              {task.tags.map((tag) => <span key={tag} style={styles.tag}>#{tag}</span>)}
            </div>
          )}

          {task.dueDate && (
            <div style={{ ...styles.dueDate, color: isOverdue ? 'var(--red)' : 'var(--text-muted)' }}>
              {isOverdue ? <AlertIcon /> : <CalendarIcon />}
              {isOverdue ? 'Overdue — ' : 'Due '}{format(new Date(task.dueDate), 'MMMM d, yyyy')}
            </div>
          )}

          <div style={styles.actions}>
            <button className="btn btn-ghost" onClick={() => setModalOpen(true)}>
              <EditIcon /> Edit
            </button>
            <button className="btn btn-ghost" onClick={handleStatusCycle}>
              <CycleIcon /> Move to {statusLabel[statusCycle[task.status]]}
            </button>
            <HoldButton onConfirm={handleDelete} className="btn btn-danger">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <TrashIcon /> Hold to delete
              </span>
            </HoldButton>
          </div>
        </div>

        {/* Activity log */}
        <div className="card" style={{ marginTop: 20 }}>
          <h2 style={styles.sectionTitle}>Activity</h2>
          <div style={styles.timeline}>
            {sortedLog.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No activity recorded yet.</p>
            ) : sortedLog.map((entry, i) => {
              const Icon = ACTIVITY_ICON[entry.action] || EditIcon;
              return (
                <div key={i} style={styles.timelineItem}>
                  <div style={styles.timelineIcon}><Icon /></div>
                  <div>
                    <div style={styles.timelineLabel}>{activityLabel(entry)}</div>
                    <div style={styles.timelineDate}>
                      {format(new Date(entry.at), "MMM d, yyyy 'at' h:mm a")}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />

      {modalOpen && (
        <TaskModal
          task={task}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' },
  content: { maxWidth: 680, margin: '0 auto', padding: '32px 24px', flex: 1, width: '100%' },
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
  mainCard: { display: 'flex', flexDirection: 'column', gap: 14 },
  badges: { display: 'flex', gap: 6 },
  title: { fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Syne, sans-serif', lineHeight: 1.3 },
  description: { color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem', whiteSpace: 'pre-wrap' },
  tags: { display: 'flex', gap: 6, flexWrap: 'wrap' },
  tag: {
    fontSize: '0.75rem',
    color: 'var(--accent-light)',
    background: 'var(--accent-wash)',
    padding: '2px 10px',
    borderRadius: 20,
  },
  dueDate: {
    fontSize: '0.85rem',
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
  },
  actions: { display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6 },
  sectionTitle: { fontSize: '1.05rem', fontWeight: 700, marginBottom: 16 },
  timeline: { display: 'flex', flexDirection: 'column', gap: 16 },
  timelineItem: { display: 'flex', gap: 12, alignItems: 'flex-start' },
  timelineIcon: {
    width: 30,
    height: 30,
    borderRadius: '50%',
    background: 'var(--surface2)',
    border: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--accent-light)',
    fontSize: '0.85rem',
    flexShrink: 0,
  },
  timelineLabel: { fontSize: '0.9rem', fontWeight: 600 },
  timelineDate: { fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 },
};
