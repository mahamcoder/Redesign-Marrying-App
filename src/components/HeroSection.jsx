import { CheckCircle, Crown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import FloatingLines from "./FloatingLines";
import Header from "./Header";

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden bg-white mesh-gradient font-sans">
      {/* 3D Visual Depth Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-200/30 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-orange-200/20 rounded-full blur-[100px]"></div>

      {/* Floating Lines Layer */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={15}
          lineDistance={10}
          bendRadius={12}
          bendStrength={-0.8}
          interactive={true}
          parallax={true}
          linesGradient={['#E11D48', '#F43F5E', '#FB7185']}
        />
      </div>
      <Header />

      {/* Hero Content */}
      <main className="relative mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-32">
        <div className="text-center max-w-6xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white glass-card text-rose-600 text-sm font-black mb-14 mt-8 shadow-2xl transition-all hover:scale-105 cursor-default">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600"></span>
            </span>
            <span className="tracking-wide uppercase">Trusted by 50,000+ Muslims Worldwide</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-heading text-4xl md:text-7xl font-black text-rose-600 mb-8 leading-[0.9] tracking-tighter">
            Find Your Ideal 
            <span className="text-gradient"> Life Partner</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-slate-600 mb-14 max-w-3xl mx-auto leading-relaxed font-medium">
            Experience the future of Islamic matchmaking.
            <span className="text-slate-900 font-bold block mt-2">Respectful, Secure & 100% Halal Essentials.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-24">
            <Link
              to="/signup"
              className="group bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-3xl font-black text-xl transition-all duration-300 shadow-[0_20px_50px_rgba(225,29,72,0.3)] hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(225,29,72,0.4)] flex items-center gap-4"
            >
              Start Free Journey
              <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link to="/login" className="px-6 py-3 rounded-3xl font-black text-xl text-slate-700 glass-card hover:bg-rose-50/50 transition-all border border-rose-100/50 shadow-xl">
              Browse Profiles
            </Link>
          </div>

          {/* Key Metrics/Trust */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="p-8 rounded-[2.5rem] glass-card hover-lift border border-rose-100/30">
              <span className="block text-3xl font-black text-slate-900 mb-1">100%</span>
              <span className="text-sm font-bold text-rose-500 uppercase tracking-widest">Halal Process</span>
            </div>
            <div className="p-8 rounded-[2.5rem] glass-card hover-lift border border-rose-100/30">
              <span className="block text-3xl font-black text-slate-900 mb-1">Verified</span>
              <span className="text-sm font-bold text-rose-500 uppercase tracking-widest">Photo ID</span>
            </div>
            <div className="p-8 rounded-[2.5rem] glass-card hover-lift border border-rose-100/30">
              <span className="block text-3xl font-black text-slate-900 mb-1">50K+</span>
              <span className="text-sm font-bold text-rose-500 uppercase tracking-widest">Active Members</span>
            </div>
            <div className="p-8 rounded-[2.5rem] glass-card hover-lift border border-rose-100/30">
              <span className="block text-3xl font-black text-slate-900 mb-1">Global</span>
              <span className="text-sm font-bold text-rose-500 uppercase tracking-widest">Presence</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HeroSection;
