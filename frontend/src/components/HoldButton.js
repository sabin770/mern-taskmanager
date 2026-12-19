import { useRef, useState } from 'react';

const HOLD_MS = 600;

// Destructive actions (delete, clear) require a deliberate hold rather than
// a single click — the fill sweeps to completion only if the press lasts.
export default function HoldButton({ onConfirm, children, className, style }) {
  const [progress, setProgress] = useState(0); // 0..1
  const [armed, setArmed] = useState(false);
  const frame = useRef(null);
  const start = useRef(0);

  const step = (t) => {
    if (!start.current) start.current = t;
    const pct = Math.min(1, (t - start.current) / HOLD_MS);
    setProgress(pct);
    if (pct >= 1) {
      cancel(false);
      onConfirm();
      return;
    }
    frame.current = requestAnimationFrame(step);
  };

  const begin = () => {
    start.current = 0;
    setArmed(true);
    frame.current = requestAnimationFrame(step);
  };

  const cancel = (reset = true) => {
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = null;
    setArmed(false);
    if (reset) setProgress(0);
  };

  return (
    <button
      type="button"
      className={className}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
      onMouseDown={begin}
      onMouseUp={() => cancel(true)}
      onMouseLeave={() => cancel(true)}
      onTouchStart={begin}
      onTouchEnd={() => cancel(true)}
    >
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(255,255,255,0.18)',
          transform: `scaleX(${progress})`,
          transformOrigin: 'left',
          transition: armed ? 'none' : 'transform 0.25s ease',
        }}
      />
      <span style={{ position: 'relative' }}>{children}</span>
    </button>
  );
}
