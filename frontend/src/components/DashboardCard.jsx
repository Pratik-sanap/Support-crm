// src/components/DashboardCard.jsx
import React from 'react';

const cardStyles = {
  Total: {
    borderColor: 'border-indigo-100',
    gradient: 'from-indigo-50/40 via-white to-white',
    textColor: 'text-indigo-600',
    badgeBg: 'bg-indigo-50 text-indigo-700',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    )
  },
  Open: {
    borderColor: 'border-emerald-100',
    gradient: 'from-emerald-50/40 via-white to-white',
    textColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  },
  "In Progress": {
    borderColor: 'border-amber-100',
    gradient: 'from-amber-50/40 via-white to-white',
    textColor: 'text-amber-600',
    badgeBg: 'bg-amber-50 text-amber-700',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  Closed: {
    borderColor: 'border-slate-200',
    gradient: 'from-slate-50 via-white to-white',
    textColor: 'text-slate-500',
    badgeBg: 'bg-slate-100 text-slate-700',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
};

export default function DashboardCard({ title, value }) {
  const style = cardStyles[title] || cardStyles.Total;

  return (
    <div className={`p-6 rounded-2xl border ${style.borderColor} bg-gradient-to-br ${style.gradient} shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between`}>
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</h3>
        <p className="mt-2 text-3xl font-extrabold text-slate-950 tracking-tight">{value}</p>
      </div>
      <div className={`p-3 rounded-xl ${style.badgeBg} shadow-inner`}>
        {style.icon}
      </div>
    </div>
  );
}
