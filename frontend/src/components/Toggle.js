import { useState } from 'react';

// A toggle that squashes on press and settles back — replaces the native
// checkbox + generic hover-lift treatment.
export default function Toggle({ checked, onChange }) {
  const [pressed, setPressed] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={() => onChange(!checked)}
      style={{
        width: 44,
        height: 26,
        borderRadius: 999,
        border: '1px solid var(--border)',
        background: checked ? 'var(--accent)' : 'var(--surface2)',
        position: 'relative',
        padding: 0,
        flexShrink: 0,
        transition: 'background 0.2s ease',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 2,
          left: checked ? 20 : 2,
          width: pressed ? 26 : 20,
          height: pressed ? 18 : 20,
          borderRadius: 999,
          background: '#fff',
          transition: pressed
            ? 'width 0.1s ease, height 0.1s ease, left 0.18s cubic-bezier(.4,0,.2,1)'
            : 'width 0.18s cubic-bezier(.4,0,.2,1), height 0.18s cubic-bezier(.4,0,.2,1), left 0.18s cubic-bezier(.4,0,.2,1)',
        }}
      />
    </button>
  );
}
