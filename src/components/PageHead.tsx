import React from 'react';

export const PageHead: React.FC<{ title: string; children?: React.ReactNode }> = ({ title, children }) => (
  <header className="page-head">
    <h1>{title}</h1>
    {children && <p>{children}</p>}
  </header>
);
