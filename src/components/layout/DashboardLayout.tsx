"use client";

import DashboardHeader from "./DashboardHeader";

interface DashboardLayoutProps {
  readonly children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-mintUltraLight">
      <DashboardHeader />
      <div className="max-w-container mx-auto px-[10px] xxs:px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[124px] py-[10px] xxs:py-[18px]">
        {children}
      </div>
    </div>
  );
}
