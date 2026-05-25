'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const RootLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div className="flex h-screen overflow-hidden bg-dark-950">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto bg-dark-950">
          {children}
        </main>
      </div>
    </div>
  );
};
