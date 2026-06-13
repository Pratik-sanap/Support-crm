import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const statusBadges = {
  Open: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
  'In Progress': 'bg-amber-50 text-amber-700 border-amber-200/60',
  Closed: 'bg-slate-100 text-slate-600 border-slate-200/60'
};

export default function TicketDetails() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get(`/tickets/${ticketId}`)
      .then((res) => {
        setTicket(res.data);
        setStatus(res.data.status);
        setNotes(res.data.notes);
      })
      .catch((err) => console.error('Load ticket error:', err));
  }, [ticketId]);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await api.put(`/tickets/${ticketId}`, { status, notes });
      navigate('/');
    } catch (err) {
      console.error('Update ticket error:', err);
    } finally {
      setSaving(false);
    }
  };

  if (!ticket) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <svg className="animate-spin h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <button 
            onClick={() => navigate('/')} 
            className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors mb-2"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </button>
          <div className="flex items-center space-x-3">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{ticket.ticketId}</h1>
            <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold border ${statusBadges[ticket.status] || statusBadges.Open}`}>
              {ticket.status}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">Submitted on {new Date(ticket.createdAt).toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details (Left/Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ticket Information */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Ticket Information</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-medium text-slate-500 uppercase tracking-wider">Customer Name</span>
                <span className="text-sm font-semibold text-slate-900 mt-0.5 block">{ticket.name}</span>
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-500 uppercase tracking-wider">Customer Email</span>
                <span className="text-sm font-semibold text-slate-950 mt-0.5 block">{ticket.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="block text-xs font-medium text-slate-500 uppercase tracking-wider">Subject</span>
              <span className="text-sm font-semibold text-slate-900 mt-0.5 block">{ticket.subject}</span>
            </div>

            <div className="pt-2">
              <span className="block text-xs font-medium text-slate-500 uppercase tracking-wider">Description</span>
              <div className="text-sm text-slate-700 bg-slate-50 rounded-xl p-4 mt-1 border border-slate-100 whitespace-pre-wrap leading-relaxed">
                {ticket.description}
              </div>
            </div>
          </div>
        </div>

        {/* Update & Internal Notes (Right/Span 1) */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Ticket Administration</h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="status" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Update Status
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="block w-full bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 focus:bg-white transition-all cursor-pointer"
                >
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Closed</option>
                </select>
              </div>

              <div>
                <label htmlFor="notes" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Internal Notes
                </label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add private staff notes here..."
                  className="block w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 focus:bg-white transition-all text-sm"
                  rows={4}
                />
              </div>
            </div>

            <button
              onClick={handleUpdate}
              disabled={saving}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-xl text-sm font-semibold shadow-sm transition-all flex items-center justify-center"
            >
              {saving ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Saving Changes...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
