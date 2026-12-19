import { useRef } from 'react';

// Cards tilt in proportion to how fast the pointer is moving across them
// (not just static position), and settle back with a slower spring-out.
export default function useTilt(max = 5) {
  const ref = useRef(null);
  const last = useRef({ x: 0, y: 0, t: 0 });

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const now = performance.now();
    const dt = Math.max(1, now - last.current.t);
    const vx = (e.clientX - last.current.x) / dt;
    const vy = (e.clientY - last.current.y) / dt;
    last.current = { x: e.clientX, y: e.clientY, t: now };

    const rotY = Math.max(-max, Math.min(max, vx * 40));
    const rotX = Math.max(-max, Math.min(max, -vy * 40));

    el.style.transition = 'transform 0.1s linear';
    el.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.5s cubic-bezier(.22,1,.36,1)';
    el.style.transform = 'perspective(600px) rotateX(0) rotateY(0)';
  };

  return { ref, onMouseMove, onMouseLeave };
}
