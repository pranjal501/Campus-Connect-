import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Briefcase, Shield, Settings, ArrowLeft, Building2 } from 'lucide-react';
import { COLLEGES } from '../../data/mockData';

const RoleSelection = () => {
  const { collegeId } = useParams(); 
  const navigate = useNavigate();
  
  const college = COLLEGES.find(c => c.id === collegeId) || { name: 'Unknown College' };

  const roles = [
    { id: 'student', title: 'Student', icon: User, desc: 'Join clubs & events', color: 'bg-emerald-100 text-emerald-600' },
    { id: 'club_manager', title: 'Club Manager', icon: Briefcase, desc: 'Create & manage events', color: 'bg-blue-100 text-blue-600' },
    { id: 'faculty', title: 'Faculty', icon: Shield, desc: 'Approve requests', color: 'bg-violet-100 text-violet-600' },
    { id: 'admin', title: 'Admin', icon: Settings, desc: 'System settings', color: 'bg-orange-100 text-orange-600' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center pt-12 px-6">
      <div className="w-full max-w-5xl">
        <button onClick={() => navigate('/signup-college')} className="flex items-center text-slate-500 hover:text-slate-900 mb-8 transition">
          <ArrowLeft size={20} className="mr-2" /> Change College
        </button>

        <div className="text-center mb-12">
           <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm text-slate-600 mb-4">
              <Building2 size={16} className="text-blue-600"/> 
              <span className="font-bold">{college.name}</span>
           </div>
           <h1 className="text-4xl font-black text-slate-900 mb-2">Choose your Role</h1>
           <p className="text-slate-500">How will you be using CampusConnect?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, i) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => navigate(`/signup/${collegeId}/${role.id}`)}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm cursor-pointer hover:shadow-xl hover:-translate-y-2 transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${role.color}`}>
                <role.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{role.title}</h3>
              <p className="text-sm text-slate-500">{role.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;