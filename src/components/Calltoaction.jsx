import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const Calltoaction = () => {
  return (
    <div className="relative py-32 overflow-hidden mesh-gradient">
      {/* Background Gradient Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-600/95 via-rose-700/95 to-rose-900/95"></div>

      {/* 3D Visual Depth Blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-white/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-rose-400/20 rounded-full blur-[100px]"></div>

      <div className="max-w-5xl mx-auto text-center px-4 relative z-10">
        <h2 className="font-heading text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-[1.1]">
          Ready to Find Your <br />
          <span className="text-rose-200">Life Partner?</span>
        </h2>
        <p className="font-sans text-xl md:text-2xl mb-14 text-rose-100 font-bold max-w-3xl mx-auto leading-relaxed">
          Join a vibrant community of serious Muslims worldwide. Your journey to a blessed and halal marriage starts here. Bismillah.
        </p>
        <Link to="/signup" className="group inline-flex items-center gap-4 bg-white text-rose-600 font-black py-6 px-16 rounded-[2rem] hover:bg-rose-50 transition-all duration-500 shadow-[0_20px_60px_rgba(0,0,0,0.2)] hover:-translate-y-2 hover:shadow-[0_25px_70px_rgba(0,0,0,0.3)] text-2xl">
          Start Your Journey
          <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

export default Calltoaction
