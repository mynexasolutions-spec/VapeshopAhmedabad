'use client';

import { useRef } from 'react';
import Image from 'next/image';

export default function Hero3DVisual({ src, alt, width, height, sizes, className = '' }) {
  const stageRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${(-ny * 18).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(nx * 22).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(50 + nx * 35).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(50 + ny * 35).toFixed(1)}%`);
    el.classList.add('is-tilting');
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
    el.style.removeProperty('--gx');
    el.style.removeProperty('--gy');
  };

  return (
    <div
      ref={stageRef}
      className={`ab-hero-visual hero-3d-stage ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-3d-aura" aria-hidden="true"></div>
      <div className="hero-3d-card">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority />
      </div>
    </div>
  );
}
