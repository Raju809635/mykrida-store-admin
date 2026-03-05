import React from 'react';

export const KpiCard = ({ label, value }: { label: string; value: string | number }): JSX.Element => (
  <div style={{ border: '1px solid #ddd', borderRadius: 10, padding: 12, minWidth: 180 }}>
    <div style={{ color: '#4b5563', fontSize: 12 }}>{label}</div>
    <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
  </div>
);
