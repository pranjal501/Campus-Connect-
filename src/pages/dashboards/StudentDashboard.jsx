import React from 'react';
import { useEvents } from '../../context/EventContext';
import { Calendar, MapPin, Search } from 'lucide-react';

const StudentDashboard = () => {
  const { events } = useEvents();
  // FILTER: Only show events that are APPROVED
  const approvedEvents = events.filter(e => e.status === 'approved');

  return (
    <div className="min-h-screen bg-slate-50 pt-24 px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-black text-slate-900 mb-2">Student Dashboard</h1>
        <p className="text-slate-500 mb-8">Browse upcoming events hosted by clubs and faculty.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {approvedEvents.length === 0 ? (
            <p className="text-slate-500">No upcoming events yet.</p>
          ) : (
            approvedEvents.map((event) => (
              <div key={event.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">{event.club}</span>
                  <span className="text-sm font-bold text-slate-400">{event.date}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{event.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{event.description}</p>
                <button className="w-full py-2 border border-slate-200 rounded-lg font-bold text-slate-600 hover:bg-slate-50">Register Now</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;