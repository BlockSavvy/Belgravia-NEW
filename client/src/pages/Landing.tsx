import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";
import logoImg from "@assets/Untitled_design_1765351905265.png";
import { ArrowRight, Building2, Zap, ShieldCheck, TrendingUp, BarChart3, Globe, Lock } from "lucide-react";

export default function Landing() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#121212] text-white font-sans selection:bg-[#FFD700] selection:text-black flex flex-col items-center">
      <ParticleBackground />
      
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-[#FFD700]/5 to-transparent" />
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#FFD700]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1024px] px-4 md:px-6 flex flex-col min-h-screen">
        
        {/* Hero Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pt-16 pb-12 text-center"
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-24 h-24 mx-auto mb-6 relative group cursor-pointer"
          >
             <div className="absolute inset-0 bg-[#FFD700]/20 blur-xl rounded-full opacity-50 animate-pulse" />
             <img src={logoImg} alt="Belgravia Hartford" className="w-full h-full object-contain relative z-10 drop-shadow-2xl" />
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-black font-display tracking-tight mb-3 text-white">
            BELGRAVIA HARTFORD
          </h1>
          <p className="text-xl md:text-2xl text-[#FFD700] font-medium tracking-widest uppercase mb-2">
            A Bitcoin Treasury Company
          </p>
          <p className="text-[#A9A9A9] font-mono text-sm tracking-widest">
            BELGRAVIAHARTFORD.COM
          </p>
        </motion.header>

        {/* Benefits / Social Proof */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 border-y border-white/10 py-8"
        >
          {[
            { icon: ShieldCheck, label: "SEC Compliant", sub: "Fully Regulated" },
            { icon: TrendingUp, label: "NAV Tracking", sub: "Real-time Data" },
            { icon: Lock, label: "Treasury", sub: "100% BTC Directed" },
            { icon: Globe, label: "Publicly Traded", sub: "CSE: BLGV" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <item.icon className="w-6 h-6 text-[#FFD700] mb-2" />
              <div className="text-sm font-bold text-white">{item.label}</div>
              <div className="text-[10px] text-[#A9A9A9] uppercase tracking-wider">{item.sub}</div>
            </div>
          ))}
        </motion.section>

        {/* Main Split Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20 flex-grow items-stretch">
          
          {/* Corporate Card */}
          <Link href="/corporate">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="h-full bg-[#1A1A1A] border border-white/10 rounded-lg p-8 md:p-12 flex flex-col justify-between group hover:border-[#FFD700]/50 hover:shadow-[0_10px_40px_-10px_rgba(255,215,0,0.1)] transition-all duration-300 cursor-pointer"
            >
              <div>
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#FFD700] group-hover:text-black transition-colors duration-300">
                  <Building2 className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold font-display text-white mb-4">
                  Corporate & <br/>Investor Relations
                </h2>
                <ul className="space-y-3 text-[#A9A9A9] text-sm mb-8">
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#FFD700] rounded-full" /> SEC Filings & Governance</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#FFD700] rounded-full" /> Shareholder Intelligence</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#FFD700] rounded-full" /> Traditional Markets Data</li>
                </ul>
              </div>
              
              <div className="w-full bg-white/5 hover:bg-[#FFD700] text-white hover:text-black font-bold uppercase tracking-widest text-xs py-4 px-6 rounded flex items-center justify-between transition-all duration-300">
                Access Corporate Portal
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          </Link>

          {/* Treasury Card */}
          <motion.a
            href="https://blgvbtc.com"
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="h-full bg-[#1A1A1A] border border-white/10 rounded-lg p-8 md:p-12 flex flex-col justify-between group hover:border-[#FFD700] hover:shadow-[0_10px_40px_-10px_rgba(255,215,0,0.2)] transition-all duration-300 cursor-pointer relative overflow-hidden"
          >
            {/* Subtle Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,215,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,215,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)] pointer-events-none" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-[#FFD700]/10 text-[#FFD700] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#FFD700] group-hover:text-black transition-colors duration-300">
                <Zap className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold font-display text-white mb-4">
                Bitcoin <br/>Treasury
              </h2>
              <ul className="space-y-3 text-[#A9A9A9] text-sm mb-8">
                <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#FFD700] rounded-full" /> Live Treasury Dashboard</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#FFD700] rounded-full" /> Lightning Network & Mining</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#FFD700] rounded-full" /> On-Chain DEX Operations</li>
              </ul>
            </div>
            
            <div className="relative z-10 w-full bg-[#FFD700] text-black font-bold uppercase tracking-widest text-xs py-4 px-6 rounded flex items-center justify-between hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.3)] group-hover:shadow-[0_0_30px_rgba(255,215,0,0.5)]">
              Enter Ecosystem
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.a>

        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-[#555] font-mono mt-auto"
        >
          <div className="flex gap-6 mb-4 md:mb-0">
             <a href="#" className="hover:text-[#FFD700] transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-[#FFD700] transition-colors">Terms of Service</a>
             <a href="#" className="hover:text-[#FFD700] transition-colors">Contact</a>
          </div>
          <div className="flex gap-6 uppercase tracking-widest">
             <span>© 2025 Belgravia Hartford</span>
             <span className="text-[#FFD700]">CSE: BLGV</span>
          </div>
        </motion.footer>

      </div>
    </div>
  );
}
