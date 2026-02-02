import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Building2, User } from 'lucide-react';
import { COLLEGES } from '../../data/mockData';

const Signup = () => {
  const { collegeId, roleType } = useParams();
  const navigate = useNavigate();
  
  const college = COLLEGES.find(c => c.id === collegeId) || { name: 'Unknown' };
  const displayRole = roleType ? roleType.replace('_', ' ').toUpperCase() : 'USER';

  const handleSignup = (e) => {
    e.preventDefault();
    // Logic to save user to backend would go here
    alert(`Welcome to ${college.name}! Please login.`);
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        
        {/* Header Info */}
        <div className="text-center mb-8">
           <div className="inline-flex p-4 bg-blue-50 rounded-full text-blue-600 mb-4 shadow-sm">
             <ShieldCheck size={32}/>
           </div>
           <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
        </div>

        {/* Context Badges */}
        <div className="flex gap-3 mb-6 text-xs font-bold text-slate-500 justify-center">
            <span className="bg-slate-100 px-3 py-1 rounded-full flex items-center gap-1">
                <Building2 size={12}/> {college.name}
            </span>
            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full flex items-center gap-1 uppercase">
                <User size={12}/> {displayRole}
            </span>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
            <input required type="text" placeholder="Jane Doe" className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">University Email</label>
            <input required type="email" placeholder={`name@${collegeId}.edu`} className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
            <input required type="password" placeholder="••••••••" className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" />
          </div>

          <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-black transition flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20">
            Complete Registration <ArrowRight size={18}/>
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:underline">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;