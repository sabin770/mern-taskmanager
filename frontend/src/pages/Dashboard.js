import { useState, useCallback } from 'react';
import Navbar from '../components/Navbar';
import StatsBar from '../components/StatsBar';
import Filters from '../components/Filters';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import Footer from '../components/Footer';
import { StatsBarSkeleton, TaskGridSkeleton } from '../components/Skeleton';
import { AlertIcon, EmptyIcon, PlusIcon } from '../components/icons';
import { useTasks } from '../hooks/useTasks';

const DEFAULT_FILTERS = {
  status: 'all',
  priority: 'all',
  search: '',
  sort: '-createdAt',
};

export default function Dashboard() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const { tasks, stats, loading, error, createTask, updateTask, updateStatus, deleteTask, clearCompleted } =
    useTasks(filters);

  const handleFilterChange = useCallback((updates) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleNewTask = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleSave = async (data) => {
    if (editingTask) {
      await updateTask(editingTask._id, data);
    } else {
      await createTask(data);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div style={styles.page}>
      <Navbar onNewTask={handleNewTask} />

      <main className="dashboard-main" style={styles.main}>
        {/* Page header */}
        <div style={styles.pageHeader}>
          <div>
            <h1 className="page-title" style={styles.pageTitle}>My tasks</h1>
            <p style={styles.pageSubtitle}>Track, manage, and conquer your work</p>
          </div>
        </div>

        {loading ? (
          <>
            <StatsBarSkeleton />
            <TaskGridSkeleton />
          </>
        ) : (
          <>
            <StatsBar stats={stats} />

            <Filters
              filters={filters}
              onChange={handleFilterChange}
              onClearCompleted={clearCompleted}
            />

            {error ? (
              <div style={styles.error}><AlertIcon /> {error}</div>
            ) : tasks.length === 0 ? (
              <div style={styles.empty}>
                <div style={styles.emptyIcon}><EmptyIcon /></div>
                <h3 style={styles.emptyTitle}>No tasks found</h3>
                <p style={styles.emptyText}>
                  {filters.search || filters.status !== 'all' || filters.priority !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Create your first task to get started'}
                </p>
                {!filters.search && filters.status === 'all' && (
                  <button className="btn btn-primary" onClick={handleNewTask} style={{ marginTop: '16px' }}>
                    <PlusIcon /> Create task
                  </button>
                )}
              </div>
            ) : (
              <div style={styles.grid}>
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={handleEdit}
                    onDelete={deleteTask}
                    onStatusChange={updateStatus}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <Footer />

      {/* Modal */}
      {modalOpen && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'var(--bg)',
    display: 'flex',
    flexDirection: 'column',
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    flex: 1,
    width: '100%',
  },
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  pageTitle: {
    fontSize: '2rem',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    color: 'var(--text)',
  },
  pageSubtitle: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
    marginTop: '4px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '16px',
  },
  error: {
    background: 'rgba(197,84,63,0.1)',
    border: '1px solid rgba(197,84,63,0.2)',
    color: 'var(--red)',
    borderRadius: 'var(--radius)',
    padding: '16px 20px',
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  empty: {
    textAlign: 'center',
    padding: '80px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  emptyIcon: {
    fontSize: '2.5rem',
    marginBottom: '8px',
    color: 'var(--text-muted)',
  },
  emptyTitle: {
    fontSize: '1.2rem',
    fontWeight: '700',
  },
  emptyText: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
  },
};
