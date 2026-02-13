import logo from '../assets/logo.png';
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';


const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Home page: show nav if not logged in, else show logo + go to profile button
  if (location.pathname === '/') {
    let isLoggedIn = false;
    try {
      const user = JSON.parse(localStorage.getItem('loggedInUser'));
      if (user) isLoggedIn = true;
    } catch { }

    return (
      <header className={`fixed top-0 left-0 right-0 z-10 transition-all duration-300 bg-white/40 ${scrolled
          ? 'bg-white/40 backdrop-blur-xl  shadow-[0_8px_32px_0_rgba(225,29,72,0.03)]'
          : 'bg-transparent'
        }`}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center transition-all duration-300 ${scrolled ? 'h-16' : 'h-24'}`}>
            <Link to="/" className="flex items-center group">
              <div className="rounded-full p-1.5 mr-4 group-hover:scale-110 transition-transform duration-500">
                <img src={logo} alt="Heart MM Logo" className="w-12 h-12 md:w-14 md:h-14 rounded-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className={`font-heading lg:text-3xl text-xl font-black transition-colors ${scrolled ? 'text-gradient' : 'text-rose-600'} leading-none`}>Marrying Muslims</span>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-rose-500 font-black mt-1 ml-1 opacity-80">The Halal Way</span>
              </div>
            </Link>

            {isLoggedIn ? (
              <button
                className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 rounded-2xl font-black transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-rose-300 lg:text-sm text-[.7rem]"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </button>
            ) : (
              <>
                <nav className="hidden lg:flex items-center space-x-12">
                  <a href="#howitworks" className="text-slate-600 hover:text-rose-600 transition-colors font-bold text-sm uppercase tracking-widest relative group">
                    Process
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-600 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                  <Link to='/login' className="text-slate-900 hover:text-rose-600 transition-colors font-black text-sm uppercase tracking-widest">
                    Login
                  </Link>
                  <Link to='/signup' className="bg-rose-600 hover:bg-rose-700 text-white px-10 py-3.5 rounded-2xl font-black transition-all duration-300 shadow-[0_10px_30px_rgba(225,29,72,0.2)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(225,29,72,0.35)]">
                    Join Community
                  </Link>
                </nav>

                {/* Mobile menu button */}
                <div className="lg:hidden">
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="p-2 text-slate-900 hover:text-rose-600 transition-colors focus:outline-none"
                  >
                    {menuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                  </button>
                </div>

                {/* Mobile menu dropdown */}
                {menuOpen && (
                  <div className="absolute top-24 right-4 left-4 bg-white/50 backdrop-blur-2xl p-8 flex flex-col space-y-6 z-50 lg:hidden border border-rose-100/20 rounded-[2.5rem] shadow-2xl animate-in fade-in slide-in-from-top-4 duration-500">
                    <a href="#howitworks" onClick={() => setMenuOpen(false)} className="text-slate-900 hover:text-rose-600 transition-colors font-black text-xl px-4">
                      How It Works
                    </a>
                    <Link to='/login' onClick={() => setMenuOpen(false)} className="text-slate-900 hover:text-rose-600 transition-colors font-black text-xl px-4">
                      Account Login
                    </Link>
                    <Link to='/signup' onClick={() => setMenuOpen(false)} className="bg-rose-600 hover:bg-rose-700 text-white py-5 rounded-[1.5rem] font-black transition-all text-center text-xl shadow-xl">
                      Get Started Free
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </header>
    );
  }

  // Dashboard: logo click navigates home, rest of header as before
  if (location.pathname === '/dashboard') {
    return (
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-white'}`}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center cursor-pointer">
              <div className="rounded-full p-2 mr-3">
                <img src={logo} alt="Heart MM Logo" className="w-12 h-12 rounded-full object-contain" />
              </div>
              <span className="text-xl font-bold text-rose-600">Marrying Muslims</span>
            </Link>
          </div>
        </div>
      </header>
    );
  }

  // Other pages: default header
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-white'}`}>
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center cursor-pointer">
            <div className="rounded-full p-2 mr-3">
              <img src={logo} alt="Heart MM Logo" className="w-12 h-12 rounded-full object-contain" />
            </div>
            <span className="text-xl font-bold text-rose-600">Marrying Muslims</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;