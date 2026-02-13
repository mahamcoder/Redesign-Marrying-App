import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from 'lucide-react';

const Profilecards = () => {
  return (
    <div className="px-6 md:px-12 py-32 bg-white relative font-sans mesh-gradient">
      {/* Section Header */}
      <div className="text-center mb-24">
        <h2 className="font-heading text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter">
          Meet Our <span className="text-gradient">Members</span>
        </h2>
        <p className="text-slate-500 font-bold text-lg uppercase tracking-widest">Serious individuals looking for a lifelong commitment.</p>
      </div>

      {/* Profile Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto mb-24">
        {[
          { name: "Ahmed Khan", age: 28, gender: "Male", img: "./images/man.jpg", about: "Practicing Sunni Muslim who values faith, honesty, and family life. Seeking a pious partner for a halal marriage." },
          { name: "Fatima Zahra", age: 25, gender: "Female", img: "./images/woman.png", about: "Modest and respectful sister committed to Islamic values. Looking for a righteous Sunni Muslim husband." },
          { name: "Usman Farooq", age: 30, gender: "Male", img: "./images/man.jpg", about: "Sunni Muslim who follows the Sunnah and values sincerity. Wants to build a faith-centered home with a practicing wife." }
        ].map((profile, i) => (
          <div key={i} className="group glass-card rounded-[3rem] p-10 transition-all duration-500 hover-lift border border-rose-100/30">
            <div className="relative w-48 h-48 mx-auto mb-10">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-orange-400 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
              <div className="relative w-48 h-48 rounded-full p-2 border-4 border-white overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-105">
                <img
                  className="w-full h-full rounded-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={profile.img}
                  alt={profile.name}
                />
              </div>
            </div>

            <div className="text-center">
              <h3 className="font-heading text-3xl font-black text-slate-900 mb-2 group-hover:text-rose-600 transition-colors">
                {profile.name}
              </h3>
              <p className="text-rose-600 font-black text-sm mb-8 uppercase tracking-[0.2em]">{profile.age} years • {profile.gender}</p>

              <div className="text-left bg-rose-50/40 p-6 rounded-[2rem] border border-rose-100/30 mb-10 min-h-[140px] transition-colors group-hover:bg-white/50">
                <h4 className="font-black text-slate-900 text-[10px] mb-3 uppercase tracking-widest opacity-40">Candidate Intro</h4>
                <p className="text-slate-700 text-sm leading-relaxed font-bold italic">
                  "{profile.about}"
                </p>
              </div>

              {/* Skeleton placeholders */}
              <div className="space-y-4 opacity-20">
                <div className="h-2 bg-slate-300 rounded-full w-full"></div>
                <div className="h-2 bg-slate-300 rounded-full w-2/3 mx-auto"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action Button */}
      <div className="text-center">
        <Link to="/signup" className="group inline-flex items-center gap-4 bg-rose-600 hover:bg-rose-700 text-white font-black py-6 px-14 rounded-3xl transition-all duration-500 shadow-2xl hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(225,29,72,0.3)] text-xl">
          Sign Up To See Full Profiles
          <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default Profilecards;
