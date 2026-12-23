import React from 'react';
import { twMerge } from 'tailwind-merge';

export interface AppShellProps {
  header?: React.ReactNode;
  bottomNav?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  mainClassName?: string;
}

export const AppShell: React.FC<AppShellProps> = ({
  header,
  bottomNav,
  children,
  className = '',
  mainClassName,
}) => {
  return (
    <div className={`min-h-screen bg-background text-foreground flex flex-col justify-between w-full selection:bg-accent selection:text-accent-fg ${className}`}>
      {header}

      {/* Main Content Area with mobile safe padding clearance above bottom nav */}
      <main className={twMerge('max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 pb-24 lg:pb-8 flex-1', mainClassName)}>
        {children}
      </main>

      {bottomNav}
    </div>
  );
};
