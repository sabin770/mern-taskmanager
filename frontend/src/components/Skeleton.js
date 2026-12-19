// Shape-matched skeletons so loading states hand off into real content
// instead of a generic spinner covering the whole page.

function Block({ w, h, r = 6, style }) {
  return <div className="skeleton" style={{ width: w, height: h, borderRadius: r, ...style }} />;
}

export function StatsBarSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 16, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
            <Block w={36} h={24} />
            <Block w={60} h={10} />
          </div>
        ))}
      </div>
      <Block w="100%" h={56} r={10} />
    </div>
  );
}

export function TaskGridSkeleton() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <Block w={64} h={18} r={20} />
            <Block w={48} h={18} r={20} />
          </div>
          <Block w="80%" h={16} />
          <Block w="100%" h={12} />
          <Block w="60%" h={12} />
        </div>
      ))}
    </div>
  );
}
