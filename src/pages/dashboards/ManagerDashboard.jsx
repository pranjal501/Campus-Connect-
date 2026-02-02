import React, { useState } from 'react';
import { useEvents } from '../../context/EventContext';
import { Plus, Clock, CheckCircle } from 'lucide-react';

const ManagerDashboard = () => {
  const { events, addEvent } = useEvents();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', date: '', description: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add event with status 'pending' (Handled in context)
    addEvent({ ...formData, club: 'My Club' });
    setShowForm(false);
    setFormData({ title: '', date: '', description: '' });
    alert("Event created! Sent for Faculty Approval.");
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900">Club Manager</h1>
            <p className="text-slate-500">Create events and manage your club.</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20 flex items-center gap-2 hover:bg-blue-700">
            <Plus size={20} /> Create Event
          </button>
        </div>

        {/* Create Event Form Modal */}
        {showForm && (
          <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-xl mb-8 animate-fade-in-down">
            <h3 className="text-xl font-bold mb-4">New Event Details</h3>
            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <input required placeholder="Event Title" className="p-3 border rounded-lg" onChange={e => setFormData({...formData, title: e.target.value})} />
              <input required type="date" className="p-3 border rounded-lg" onChange={e => setFormData({...formData, date: e.target.value})} />
              <textarea required placeholder="Description" className="p-3 border rounded-lg md:col-span-2" onChange={e => setFormData({...formData, description: e.target.value})} />
              <button className="bg-slate-900 text-white py-3 rounded-lg md:col-span-2 font-bold hover:bg-black">Submit for Approval</button>
            </form>
          </div>
        )}

        <h2 className="text-xl font-bold mb-4">Your Event Status</h2>
        <div className="space-y-4">
          {events.map((ev) => (
            <div key={ev.id} className="bg-white p-5 rounded-xl border border-slate-100 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-lg">{ev.title}</h4>
                <p className="text-sm text-slate-500">{ev.date}</p>
              </div>
              <div className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 ${ev.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                {ev.status === 'approved' ? <CheckCircle size={14} /> : <Clock size={14} />}
                {ev.status.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;