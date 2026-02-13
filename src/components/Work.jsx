import React from 'react'

const Work = () => {
  return (
    <section id="howitworks" className="py-32 bg-rose-50/20 mesh-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="font-heading text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight tracking-tighter">
            Your Journey to <span className="text-gradient">Nikah</span>
          </h2>
          <p className="font-sans text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed">
            A simple, dignified, and transparent process designed carefully for the global Muslim community to find their soulmate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {/* Step 1: Create */}
          <div className="relative group p-12 glass-card rounded-[3rem] transition-all duration-500 hover-lift">
            <div className="absolute -top-8 left-12 w-20 h-20 bg-rose-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-rose-200 group-hover:rotate-12 transition-all duration-500">
              <span className="text-white text-3xl font-black">01</span>
            </div>
            <div className="mt-8 transition-transform duration-500 group-hover:translate-y-[-4px]">
              <h3 className="font-heading text-3xl font-black text-slate-900 mb-6 group-hover:text-rose-600 transition-colors">Build Profile</h3>
              <p className="font-sans text-slate-600 leading-relaxed font-medium text-lg">
                Sign up and build a comprehensive profile that reflects your values, deen, and personality with total dignity.
              </p>
            </div>
          </div>

          {/* Step 2: Consider */}
          <div className="relative group p-12 glass-card rounded-[3rem] transition-all duration-500 hover-lift">
            <div className="absolute -top-8 left-12 w-20 h-20 bg-rose-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-rose-200 group-hover:rotate-12 transition-all duration-500">
              <span className="text-white text-3xl font-black">02</span>
            </div>
            <div className="mt-8 transition-transform duration-500 group-hover:translate-y-[-4px]">
              <h3 className="font-heading text-3xl font-black text-slate-900 mb-6 group-hover:text-rose-600 transition-colors">Find Matches</h3>
              <p className="font-sans text-slate-600 leading-relaxed font-medium text-lg">
                Browse hand-picked verified profiles. Use precise filters to find someone who shares your life goals and deen.
              </p>
            </div>
          </div>

          {/* Step 3: Connect */}
          <div className="relative group p-12 glass-card rounded-[3rem] transition-all duration-500 hover-lift">
            <div className="absolute -top-8 left-12 w-20 h-20 bg-rose-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-rose-200 group-hover:rotate-12 transition-all duration-500">
              <span className="text-white text-3xl font-black">03</span>
            </div>
            <div className="mt-8 transition-transform duration-500 group-hover:translate-y-[-4px]">
              <h3 className="font-heading text-3xl font-black text-slate-900 mb-6 group-hover:text-rose-600 transition-colors">Start Nikah</h3>
              <p className="font-sans text-slate-600 leading-relaxed font-medium text-lg">
                Connect via secure, respectfully monitored channels. Facilitate guardians and complete your journey to Nikah.
              </p>
            </div>
          </div>
        </div>

        {/* Video Section Title */}
        <div className="text-center mb-16">
          <h3 className="font-heading text-4xl font-black text-slate-900 mb-4 tracking-tight">Watch Success Stories</h3>
          <p className="font-sans text-slate-500 text-lg font-medium">Real people, real matches, real blessings.</p>
        </div>

        {/* Video Thumbnails */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[1, 2, 3].map((num) => (
            <div key={num} className="group relative bg-slate-900 rounded-[3rem] overflow-hidden aspect-video shadow-2xl hover:shadow-rose-100/50 transition-all duration-700 border-8 border-white">
              <video
                src={`./images/${num}.mp4`}
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                controls
              ></video>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none group-hover:opacity-0 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
