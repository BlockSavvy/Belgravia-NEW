import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";
import logoImg from "@assets/generated_images/belgravia_hartford_cyberpunk_logo.png";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function Landing() {
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCards(true);
    }, 1500); // Trigger cards slightly earlier for better UX than 5s
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden relative selection:bg-bitcoin selection:text-black flex flex-col">
      <ParticleBackground />

      {/* Hero Section */}
      <div className={`relative z-10 flex flex-col items-center justify-center transition-all duration-1000 w-full ${showCards ? 'py-20 min-h-[40vh] justify-end' : 'h-screen'}`}>
        
        {/* Animated Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative mb-6 group"
        >
          <div className="absolute inset-0 bg-bitcoin/20 blur-[50px] rounded-full opacity-50 animate-pulse-glow" />
          <img 
            src={logoImg} 
            alt="Belgravia Hartford Logo" 
            className="w-32 h-32 md:w-48 md:h-48 object-contain relative z-10 drop-shadow-[0_0_15px_rgba(255,145,0,0.5)]"
          />
        </motion.div>

        {/* Brand Text */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-4xl md:text-7xl font-black tracking-tighter text-center uppercase font-sans mb-2 px-4"
        >
          Belgravia Hartford
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-lg md:text-2xl text-muted-foreground uppercase tracking-[0.2em] font-display text-center px-4"
        >
          A Bitcoin Treasury Company
        </motion.p>
      </div>

      {/* Cards Section */}
      <AnimatePresence>
        {showCards && (
          <div className="relative z-20 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 px-4 md:px-20 w-full pb-20 flex-grow">
            
            {/* Card 1: Corporate */}
            <Link href="/corporate">
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="cursor-pointer w-full md:w-[600px] min-h-[300px] md:h-[400px] bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-xl p-8 md:p-12 flex flex-col justify-between group hover:border-white/50 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold font-display text-white mb-4 group-hover:text-glow transition-all">
                    CORPORATE & INVESTOR RELATIONS
                  </h2>
                  <p className="text-zinc-400 text-sm md:text-base font-tech leading-relaxed max-w-sm">
                    SEC filings, governance, shareholder information, traditional markets data and historical archives.
                  </p>
                </div>

                <div className="flex items-center text-white font-bold tracking-widest text-sm md:text-lg mt-8 md:mt-auto group-hover:translate-x-2 transition-transform duration-300">
                  ENTER CORPORATE SITE <ArrowRight className="ml-3 w-5 h-5" />
                </div>
              </motion.div>
            </Link>

            {/* Card 2: Bitcoin Treasury */}
            <motion.a
              href="https://blgvbtc.com" 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="w-full md:w-[600px] min-h-[320px] md:h-[420px] bg-black border-2 border-bitcoin/50 rounded-xl p-8 md:p-12 flex flex-col justify-between group hover:border-bitcoin hover:shadow-[0_0_50px_rgba(255,140,0,0.3)] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-bitcoin/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-3xl md:text-4xl font-black font-display text-bitcoin mb-2 drop-shadow-[0_0_10px_rgba(255,140,0,0.5)]">
                    BITCOIN TREASURY
                  </h2>
                  <span className="text-bitcoin border border-bitcoin px-2 py-1 text-xs font-mono rounded">BLGVBTC</span>
                </div>
                <p className="text-zinc-300 text-sm md:text-lg font-tech leading-relaxed max-w-md">
                  Live treasury dashboard, Taproot Assets, Lightning Network, mining ops, on-chain DEX.
                </p>
              </div>

              <div className="relative z-10 bg-bitcoin text-black px-6 py-4 md:px-8 md:py-5 font-black uppercase tracking-widest text-sm md:text-xl flex items-center justify-center hover:bg-white transition-colors duration-300 clip-path-slant mt-8 md:mt-auto">
                ENTER BITCOIN SITE <ArrowRight className="ml-3 w-6 h-6 animate-pulse" />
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
          className="relative z-10 py-8 text-center text-zinc-600 text-xs font-mono tracking-widest uppercase border-t border-white/5 bg-black"
        >
          <div className="flex flex-col md:flex-row justify-center gap-6 mb-4">
             <span>CSE: BLGV</span>
             <span>OTCQB: BLGVF</span>
             <span>FRA: ECA</span>
          </div>
          <p>&copy; 2025 Belgravia Hartford Capital Inc.</p>
        </motion.footer>
      )}
    </div>
  );
}
