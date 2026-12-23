import React from 'react';

export default function SkeletonLoader() {
  return (
    <section className="panel skeleton-wrap" aria-busy="true" aria-label="กำลังโหลดเนื้อหา">
      <div className="skeleton skeleton--hero" />
      <div className="skeleton-grid">
        <div className="skeleton skeleton--card" />
        <div className="skeleton skeleton--card" />
        <div className="skeleton skeleton--card" />
      </div>
      <div className="skeleton skeleton--line" />
      <div className="skeleton skeleton--line is-short" />
    </section>
  );
}
