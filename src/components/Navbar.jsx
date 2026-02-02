import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, ChevronRight, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- NEW SCROLL FUNCTION ---
  const handleNavigation = (path) => {
    setMobileMenuOpen(false); // Close mobile menu if open

    if (path.startsWith('/#')) {
      // It's a scroll link (e.g., /#features)
      const id = path.replace('/#', '');
      
      if (location.pathname === '/') {
        // We are already on Home, just scroll
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      } else {
        // We are on another page, go Home first then scroll
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      // It's a normal route (e.g., /events)
      navigate(path);
      window.scrollTo(0, 0);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'Features', path: '/#features' },
    { name: 'About Us', path: '/#about' },
    { name: 'Contact', path: '/#contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || location.pathname !== '/' 
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3 border-b border-gray-100' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" onClick={() => window.scrollTo(0,0)} className="text-2xl font-black tracking-tighter text-slate-900 flex items-center gap-2">
          Campus<span className="text-blue-600">Connect</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.path)}
              className="text-sm font-bold text-slate-600 hover:text-blue-600 transition bg-transparent border-none cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {user.role === 'guest' ? (
            <>
              <Link to="/login" className="text-slate-900 font-bold hover:text-blue-600 transition">
                Log In
              </Link>
              <Link 
                to="/signup-college" 
                className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                Get Started <ChevronRight size={16} />
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
              <div className="text-right hidden lg:block">
                <p className="text-sm font-bold text-slate-900">{user.name}</p>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">{user.role.replace('_', ' ')}</p>
              </div>
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                <User size={20} />
              </div>
              <button 
                onClick={handleLogout} 
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition" 
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>
        
        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 px-6 flex flex-col gap-4 animate-fade-in-down">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.path)}
              className="text-left text-lg font-medium text-slate-600 py-2 border-b border-gray-50 bg-transparent"
            >
              {link.name}
            </button>
          ))}
          
          <div className="mt-4 flex flex-col gap-3">
            {user.role === 'guest' ? (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-center py-3 font-bold text-slate-900 bg-slate-100 rounded-xl">
                  Log In
                </Link>
                <Link to="/signup-college" onClick={() => setMobileMenuOpen(false)} className="text-center py-3 font-bold text-white bg-blue-600 rounded-xl shadow-lg shadow-blue-500/30">
                  Get Started
                </Link>
              </>
            ) : (
              <button onClick={handleLogout} className="text-center py-3 font-bold text-red-600 bg-red-50 rounded-xl flex items-center justify-center gap-2">
                <LogOut size={20} /> Log Out
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;