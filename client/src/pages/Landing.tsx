import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";
import logoImg from "@assets/Untitled_design_1765351905265.png";
import { ArrowRight, Building2, Zap, Globe, FileText } from "lucide-react";

export default function Landing() {
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCards(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden relative selection:bg-bitcoin selection:text-black flex flex-col font-sans">
      <ParticleBackground />

      {/* Hero Section */}
      <div className={`relative z-10 flex flex-col items-center justify-center transition-all duration-1000 w-full ${showCards ? 'py-16 min-h-[35vh] justify-end' : 'h-screen'}`}>
        
        {/* Animated Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          whileHover={{ scale: 1.1, filter: "brightness(1.2)" }}
          className="relative mb-8 group cursor-pointer"
        >
          <div className="absolute inset-0 bg-bitcoin/20 blur-[60px] rounded-full opacity-40 animate-pulse-glow" />
          <motion.img 
            src={logoImg} 
            alt="Belgravia Hartford Logo" 
            className="w-40 h-40 md:w-56 md:h-56 object-contain relative z-10 drop-shadow-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Brand Text */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-5xl md:text-8xl font-black tracking-tighter text-center uppercase font-sans mb-3 px-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500"
        >
          Belgravia Hartford
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex items-center gap-3 text-sm md:text-xl text-zinc-400 uppercase tracking-[0.3em] font-display text-center px-4"
        >
          <span className="w-8 h-[1px] bg-bitcoin/50"></span>
          <span>A Bitcoin Treasury Company</span>
          <span className="w-8 h-[1px] bg-bitcoin/50"></span>
        </motion.div>
      </div>

      {/* Cards Section */}
      <AnimatePresence>
        {showCards && (
          <div className="relative z-20 flex flex-col lg:flex-row items-stretch justify-center gap-6 px-4 md:px-12 w-full max-w-7xl mx-auto pb-24 flex-grow perspective-1000">
            
            {/* Card 1: Corporate (The "Suit" Side) */}
            <Link href="/corporate">
              <motion.div
                initial={{ x: -50, opacity: 0, rotateY: 10 }}
                animate={{ x: 0, opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                whileHover={{ scale: 1.01, rotateY: 2 }}
                className="cursor-pointer flex-1 min-h-[350px] bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-sm p-8 md:p-12 flex flex-col justify-between group hover:bg-zinc-900 hover:border-zinc-600 transition-all duration-500 relative overflow-hidden shadow-2xl"
              >
                {/* Subtle Grid Background */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6 text-zinc-500 group-hover:text-white transition-colors">
                    <Building2 className="w-6 h-6" />
                    <span className="text-xs font-mono tracking-widest uppercase">BelgraviaHartford.com</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold font-sans text-white mb-4 tracking-tight group-hover:text-zinc-200 transition-colors">
                    Corporate & <br/>Investor Relations
                  </h2>
                  <p className="text-zinc-400 text-sm md:text-base font-sans leading-relaxed max-w-sm border-l-2 border-zinc-700 pl-4 mt-6">
                    Access SEC filings, governance structures, shareholder intelligence, and traditional market data.
                  </p>
                </div>

                <div className="relative z-10 mt-10">
                  <div className="inline-flex items-center gap-3 text-white font-bold tracking-widest text-xs md:text-sm uppercase border-b border-white/20 pb-1 group-hover:border-white transition-all group-hover:translate-x-2">
                    Access Corporate Portal <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Card 2: Bitcoin Treasury (The "Cyberpunk" Side) */}
            <motion.a
              href="https://blgvbtc.com" 
              initial={{ x: 50, opacity: 0, rotateY: -10 }}
              animate={{ x: 0, opacity: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.01, rotateY: -2 }}
              className="flex-1 min-h-[350px] bg-black border border-bitcoin/30 rounded-sm p-8 md:p-12 flex flex-col justify-between group hover:border-bitcoin hover:shadow-[0_0_80px_-20px_rgba(255,140,0,0.3)] transition-all duration-500 relative overflow-hidden shadow-2xl"
            >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-bitcoin/20 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3 text-bitcoin">
                    <Zap className="w-6 h-6 fill-bitcoin" />
                    <span className="text-xs font-mono tracking-widest uppercase">BLGVBTC.com</span>
                  </div>
                  <span className="bg-bitcoin/10 text-bitcoin border border-bitcoin/20 px-2 py-1 text-[10px] font-mono tracking-wider rounded-sm">ON-CHAIN / LIGHTNING</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-black font-display text-white mb-4 tracking-tight drop-shadow-lg">
                  BITCOIN <span className="text-bitcoin">TREASURY</span>
                </h2>
                <p className="text-zinc-300 text-sm md:text-base font-tech leading-relaxed max-w-sm border-l-2 border-bitcoin pl-4 mt-6">
                  Live treasury dashboard, Taproot Assets, Lightning Network, mining ops, and on-chain DEX.
                </p>
              </div>

              <div className="relative z-10 mt-10">
                 <button className="w-full bg-bitcoin text-black font-black uppercase tracking-widest text-sm md:text-base py-4 px-6 flex items-center justify-between hover:bg-white hover:text-black transition-all duration-300 clip-path-slant group-hover:shadow-[0_0_20px_rgba(255,140,0,0.5)]">
                    <span>Enter Ecosystem</span>
                    <ArrowRight className="w-5 h-5" />
                 </button>
              </div>
            </motion.a>

          </div>
        )}
      </AnimatePresence>
      
      {/* Footer */}
      {showCards && (
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="relative z-10 py-8 text-center text-zinc-600 text-[10px] font-mono tracking-[0.2em] uppercase border-t border-white/5 bg-black/50 backdrop-blur-sm"
        >
          <div className="flex flex-col md:flex-row justify-center gap-8 mb-4">
             <span className="hover:text-white transition-colors cursor-default">CSE: BLGV</span>
             <span className="hover:text-white transition-colors cursor-default">OTCQB: BLGVF</span>
             <span className="hover:text-white transition-colors cursor-default">FRA: ECA</span>
          </div>
          <p>&copy; 2025 Belgravia Hartford Capital Inc.</p>
        </motion.footer>
      )}
    </div>
  );
}
