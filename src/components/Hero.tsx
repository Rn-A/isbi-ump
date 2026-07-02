import React from 'react';
import { motion } from 'motion/react';
import { Rocket, ArrowRight, Sparkles, Trophy } from 'lucide-react';

interface HeroProps {
  onCtaClick: (tabId: string) => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative w-full bg-white py-12 md:py-16 px-6 md:px-12 overflow-hidden border-b border-slate-100 text-left font-sans" id="hero-banner">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Column: Text & CTA */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          id="hero-left-column"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#032050] leading-tight tracking-tight font-sans" id="hero-main-title">
            Mencetak Mahasiswa<br />
            Pengusaha<br />
            Berkemajuan
          </h1>

          <p className="text-slate-500 mt-6 max-w-xl text-xs sm:text-[13px] md:text-sm leading-relaxed text-justify md:text-left" id="hero-description">
            Inkubator Sentra Bisnis dan Inovasi Universitas Muhammadiyah Purwokerto. Kembangkan ide bisnismu menjadi nyata bersama kami.
          </p>

          <div className="flex flex-row items-center gap-4 w-full mt-8 flex-wrap" id="hero-button-group">
            <button
              onClick={() => onCtaClick('kontak')}
              className="bg-[#fcd34d] hover:bg-[#fbbf24] text-[#032050] px-6 py-3.5 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer flex items-center justify-center border border-transparent"
              id="hero-cta-register"
            >
              Daftar Sekarang
            </button>
            
            <button
              onClick={() => onCtaClick('program')}
              className="bg-transparent border border-[#032050] text-[#032050] px-6 py-3.5 rounded-lg font-bold text-xs sm:text-sm hover:bg-[#032050]/5 transition-all cursor-pointer flex items-center justify-center"
              id="hero-cta-learn"
            >
              Pelajari Lebih Lanjut
            </button>
          </div>
        </motion.div>

        {/* Right Column: Illustration/Image */}
        <motion.div 
          className="lg:col-span-5 relative flex items-center justify-center w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          id="hero-right-column"
        >
          <div className="w-full aspect-[1.45/1] rounded-3xl overflow-hidden shadow-md border border-slate-200/40" id="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200"
              alt="Mencetak Mahasiswa Pengusaha Berkemajuan" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              id="hero-image"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
