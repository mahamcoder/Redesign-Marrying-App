import React from "react";
import { ArrowUp } from "lucide-react";
import logo from "../assets/logo.png";

import { Link } from "react-router-dom";
import QuickLinks from "./QuickLinks";

const Footer = () => {
  return (
    <div className="relative font-sans">
      {/* Back to Top Arrow Button - left corner, only in footer */}
      <button
        onClick={(e) => {
          if (!e.currentTarget) return;
          e.currentTarget.classList.add("scale-90");
          // Instantly scroll to top
          window.scrollTo({ top: 0, behavior: 'auto' });
          setTimeout(() => {
            if (e.currentTarget) e.currentTarget.classList.remove("scale-90");
          }, 150);
        }}
        className="absolute left-6 bottom-8 bg-rose-600 hover:bg-rose-700 text-white rounded-full shadow-2xl shadow-rose-900/20 p-4 flex items-center justify-center transition-all duration-300 z-20 active:scale-90 hover-lift"
        title="Back to Top"
        aria-label="Back to Top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
      {/* Footer */}
      <footer className="bg-slate-950 text-white py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-16">

            {/* Logo/Brand Section */}
            <div className="lg:col-span-5">
              <Link to="/" className="flex items-center group mb-8">
                <div className="rounded-full p-2 mr-4 bg-white/5 group-hover:bg-white/10 transition-colors">
                  <img src={logo} alt="Heart MM Logo" className="w-14 h-14 rounded-full object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading text-3xl font-black text-white">Marrying Muslims</span>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-rose-500 font-bold -mt-0.5 ml-1">The Halal Way</span>
                </div>
              </Link>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md mb-10 font-medium">
                The world's most trusted matrimonial platform for serious Muslims. Founded in Saudi Arabia, serving the globe with dignity.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-rose-600 hover:border-rose-600 transition-all cursor-pointer group">
                  <span className="text-sm font-black group-hover:scale-110 transition-transform">In</span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-rose-600 hover:border-rose-600 transition-all cursor-pointer group">
                  <span className="text-sm font-black group-hover:scale-110 transition-transform">Fb</span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-rose-600 hover:border-rose-600 transition-all cursor-pointer group">
                  <span className="text-sm font-black group-hover:scale-110 transition-transform">X</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <QuickLinks />
            </div>

            {/* Legal Links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-white font-black text-sm uppercase tracking-widest mb-8 opacity-50">Legal</h3>
              <ul className="space-y-5 font-bold">
                <li><Link to="/privacy-policy" className="text-slate-400 hover:text-rose-500 transition-all hover:translate-x-1 inline-block">Privacy Policy</Link></li>
                <li><Link to="/termsandconditions" className="text-slate-400 hover:text-rose-500 transition-all hover:translate-x-1 inline-block">Terms & Conditions</Link></li>
                <li><Link to="/cookie-policy" className="text-slate-400 hover:text-rose-500 transition-all hover:translate-x-1 inline-block">Cookie Policy</Link></li>
                <li><Link to="/payment" className="text-slate-400 hover:text-rose-500 transition-all hover:translate-x-1 inline-block">Payment FAQ</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-white font-black text-sm uppercase tracking-widest mb-8 opacity-50">Support</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-rose-500 group-hover:bg-rose-600 group-hover:text-white transition-all">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                  </div>
                  <a href="mailto:help@marryingmuslims.com" className="text-slate-400 hover:text-white transition-colors font-bold mt-2">help@marryingmuslims.com</a>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-rose-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                  </div>
                  <p className="text-slate-400 font-bold leading-relaxed mt-1">
                    JPJ7+7GM, At-Thamiri Street<br />
                    Ad-Dirah, Riyadh, KSA
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/5 mt-24 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 font-bold text-sm">
              © 2025 Marrying Muslims. Dedicated to building blessed homes.
            </p>
            <div className="flex gap-10">
              <span className="text-slate-600 text-xs font-black uppercase tracking-widest">Bismillah</span>
              <span className="text-slate-600 text-xs font-black uppercase tracking-widest">Alhamdulillah</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
