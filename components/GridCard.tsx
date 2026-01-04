
import React from 'react';

interface GridCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  span?: string;
  delay?: string;
}

const GridCard: React.FC<GridCardProps> = ({ children, className = "", title, subtitle, span = "col-span-12 md:col-span-6 lg:col-span-4", delay = "" }) => {
  return (
    <div className={`${span} reveal ${delay} group relative border border-slate-200 bg-white p-6 md:p-10 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100/50 transition-all duration-500 flex flex-col overflow-hidden ${className}`}>
      {/* Soft background glow effect on hover using baby colors */}
      <div className="absolute -inset-x-20 -top-20 h-40 w-40 bg-sky-100/0 blur-[100px] group-hover:bg-sky-200/40 transition-all duration-1000 pointer-events-none"></div>
      
      {title && (
        <div className="mb-6 md:mb-8 relative z-10">
          <h3 className="display-font text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-sky-500 font-bold mb-1">{title}</h3>
          {subtitle && <p className="text-xs md:text-sm text-slate-400 font-light">{subtitle}</p>}
        </div>
      )}
      <div className="flex-grow relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GridCard;
