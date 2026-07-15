import React from 'react';

export default function ArtPlaceholder({ caption, index }) {
  // Coherent gradients based on index
  const gradients = [
    { a1: 'var(--teal)', a2: 'var(--ink-2)', a3: 'var(--brass)' },
    { a1: 'var(--brass)', a2: 'var(--teal)', a3: 'var(--ink)' },
    { a1: 'var(--ink-2)', a2: 'var(--brass-light)', a3: 'var(--teal)' },
    { a1: 'var(--mint)', a2: 'var(--teal)', a3: 'var(--ink-2)' },
    { a1: 'var(--teal)', a2: 'var(--mint)', a3: 'var(--brass)' },
  ];
  const colorSet = gradients[(index || 0) % gradients.length];
  
  const style = {
    background: `linear-gradient(155deg, ${colorSet.a1}, ${colorSet.a2} 60%, ${colorSet.a3})`,
  };

  return (
    <div className="art-placeholder-wrapper reveal-item">
      <div className="art-placeholder" style={style}>
        <div className="art-placeholder-pattern"></div>
        {caption && <div className="art-placeholder-caption">{caption}</div>}
      </div>
    </div>
  );
}
