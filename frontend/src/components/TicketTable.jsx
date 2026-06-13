// src/components/TicketTable.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const statusBadges = {
  Open: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
  'In Progress': 'bg-amber-50 text-amber-700 border-amber-200/60',
  Closed: 'bg-slate-100 text-slate-600 border-slate-200/60'
};

export default function TicketTable({ tickets }) {
  if (tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
        <svg className="w-12 h-12 text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
        <h3 className="text-sm font-semibold text-slate-900">No tickets found</h3>
        <p className="text-xs text-slate-500 mt-1">Try adjusting your search or filters, or create a new ticket.</p>
        <Link to="/create" className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all">
          New Ticket
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden border border-slate-200 rounded-xl bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50/70">
            <tr>
              <th scope="col" className="py-3.5 pl-6 pr-3 text-left font-semibold text-slate-900">Ticket ID</th>
              <th scope="col" className="py-3.5 px-3 text-left font-semibold text-slate-900">Customer</th>
              <th scope="col" className="py-3.5 px-3 text-left font-semibold text-slate-900">Subject</th>
              <th scope="col" className="py-3.5 px-3 text-left font-semibold text-slate-900">Status</th>
              <th scope="col" className="py-3.5 px-3 text-left font-semibold text-slate-900">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {tickets.map((t) => (
              <tr key={t._id} className="hover:bg-slate-50/60 transition-colors duration-150">
                <td className="whitespace-nowrap py-4 pl-6 pr-3 font-medium text-slate-900">
                  <Link 
                    to={`/tickets/${t.ticketId}`} 
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-900 font-semibold group"
                  >
                    {t.ticketId}
                    <svg className="w-3.5 h-3.5 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </td>
                <td className="whitespace-nowrap py-4 px-3 text-slate-600">{t.name}</td>
                <td className="py-4 px-3 text-slate-600 max-w-xs truncate">{t.subject}</td>
                <td className="whitespace-nowrap py-4 px-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadges[t.status] || statusBadges.Open}`}>
                    {t.status}
                  </span>
                </td>
                <td className="whitespace-nowrap py-4 px-3 text-slate-500">
                  {new Date(t.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
