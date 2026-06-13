import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardCard from '../components/DashboardCard';
import TicketTable from '../components/TicketTable';
import SearchBar from '../components/SearchBar';
import StatusFilter from '../components/StatusFilter';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, open: 0, inProgress: 0, closed: 0 });
  const [tickets, setTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    // fetch all tickets
    api.get('/tickets')
      .then(res => {
        const data = res.data;
        setTickets(data);
        const total = data.length;
        const open = data.filter(t => t.status === 'Open').length;
        const inProgress = data.filter(t => t.status === 'In Progress').length;
        const closed = data.filter(t => t.status === 'Closed').length;
        setStats({ total, open, inProgress, closed });
      })
      .catch(err => console.error('Error loading tickets', err));
  }, []);

  // Filter tickets dynamically
  const filteredTickets = tickets.filter(ticket => {
    const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter;
    const matchesSearch = 
      ticket.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.ticketId?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 space-y-8 max-w-7xl mx-auto">
      {/* Welcome / Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Overview</h1>
          <p className="mt-1 text-sm text-slate-500">Monitor customer requests, resolve pending issues, and track performance.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashboardCard title="Total" value={stats.total} />
        <DashboardCard title="Open" value={stats.open} />
        <DashboardCard title="In Progress" value={stats.inProgress} />
        <DashboardCard title="Closed" value={stats.closed} />
      </div>

      {/* Filter and Search Bar Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 max-w-md">
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-slate-500 whitespace-nowrap">Filter Status:</span>
            <StatusFilter status={statusFilter} setStatus={setStatusFilter} />
          </div>
        </div>

        {/* Ticket List Section */}
        <div className="mt-6">
          <TicketTable tickets={filteredTickets} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
