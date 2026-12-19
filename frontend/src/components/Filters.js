import { SearchIcon } from './icons';

export default function Filters({ filters, onChange, onClearCompleted }) {
  const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
  ];

  const priorityOptions = [
    { value: 'all', label: 'Any priority' },
    { value: 'high', label: 'High priority' },
    { value: 'medium', label: 'Medium priority' },
    { value: 'low', label: 'Low priority' },
  ];

  const sortOptions = [
    { value: '-createdAt', label: 'Newest first' },
    { value: 'createdAt', label: 'Oldest first' },
    { value: 'dueDate', label: 'Due date' },
    { value: '-priority', label: 'Priority' },
  ];

  const activeIndex = statusOptions.findIndex((o) => o.value === filters.status);

  return (
    <div style={styles.wrapper}>
      {/* Search — expands on focus instead of a static fixed-width box */}
      <div className="search-expand" style={styles.searchWrapper}>
        <span style={styles.searchIcon}><SearchIcon /></span>
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          style={styles.searchInput}
        />
      </div>

      <div style={styles.controls}>
        {/* Status tabs — pill glides between them instead of a hard swap */}
        <div
          className="tab-pill-track"
          style={{ gridTemplateColumns: `repeat(${statusOptions.length}, 1fr)` }}
        >
          <div
            className="tab-pill-indicator"
            style={{
              width: `calc(${100 / statusOptions.length}% - 4px)`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
          {statusOptions.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onChange({ status: value })}
              className={`tab-pill-btn${filters.status === value ? ' active' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={styles.selects}>
          <select
            value={filters.priority}
            onChange={(e) => onChange({ priority: e.target.value })}
            style={styles.select}
          >
            {priorityOptions.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>

          <select
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value })}
            style={styles.select}
          >
            {sortOptions.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>

          <button className="btn btn-danger" onClick={onClearCompleted} style={{ padding: '8px 14px', fontSize: '0.82rem' }}>
            Clear completed
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  searchWrapper: {
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '0.95rem',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
    display: 'flex',
  },
  searchInput: {
    width: '100%',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '11px 14px 11px 40px',
    color: 'var(--text)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    flexWrap: 'wrap',
  },
  selects: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  select: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '8px 12px',
    color: 'var(--text)',
    fontSize: '0.85rem',
    cursor: 'pointer',
    outline: 'none',
  },
};
