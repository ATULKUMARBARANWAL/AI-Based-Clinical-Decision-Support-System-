import type { ReactNode } from "react";
interface SectionLayoutProps {
  children: ReactNode;
  className?: string;
}
export default function SectionLayout({ children, className = "" }: SectionLayoutProps) {
  return <div className={`w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-7xl 2xl:max-w-[1440px] 2xl:px-10 ${className}`}>
    {children}
  </div>;
}
