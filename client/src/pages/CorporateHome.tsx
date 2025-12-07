import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Download, ChevronDown, Menu, X, Globe, User } from "lucide-react";
import cityBg from "@assets/generated_images/b&w_minimalist_city_architecture.png";

// Placeholder data from the scrape
const teamMembers = [
  { name: "Mehdi Azodi", role: "President & CEO", bio: "Over 25 years' experience in capital markets. Former CEO of IC Potash." },
  { name: "Andy Le", role: "Chief Financial Officer", bio: "CPA with the Company since 2017. Highly skilled in precise financial reporting." },
  { name: "Hang Tran", role: "Comptroller", bio: "CPA, CGA with the Company since 2006. Oversees all accounting operations." },
  { name: "Hon. Pierre Pettigrew", role: "Independent Director", bio: "Former Canadian Minister of International Trade and Minister of Foreign Affairs." },
  { name: "Ernest Angelo Jr.", role: "Independent Director", bio: "Former Mayor of Midland, Texas. Managing Partner at Discovery Exploration." },
  { name: "Ava Tahmasebi", role: "Independent Director", bio: "Seasoned executive, CEO of Startup Station. Mentored 50+ startups." },
];

const documents = [
  { title: "Q3 2025 Financial Statements", date: "Dec 3, 2025", type: "Financials" },
  { title: "Q3 2025 MD&A", date: "Dec 3, 2025", type: "MDA" },
  { title: "2025 Q2 Management Discussion & Analysis", date: "Aug 28, 2025", type: "MDA" },
  { title: "2025 Q2 Interim Financial Statements", date: "Aug 28, 2025", type: "Financials" },
  { title: "Corporate Governance Practices", date: "Jan 2020", type: "Governance" },
  { title: "Code of Business Conduct & Ethics", date: "Dec 2021", type: "Governance" },
];

export default function CorporateHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/">
             <a className="text-xl md:text-2xl font-black tracking-tight uppercase flex items-center gap-2 group">
               <span className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-sm font-display text-sm group-hover:bg-bitcoin transition-colors">BH</span>
               <span className="hidden md:inline font-display text-gray-900">Belgravia Hartford</span>
             </a>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-gray-600">
            <a href="#about" className="hover:text-black transition-colors">About</a>
            <a href="#team" className="hover:text-black transition-colors">Team</a>
            <a href="#governance" className="hover:text-black transition-colors">Governance</a>
            <a href="#financials" className="hover:text-black transition-colors">Financials</a>
            <a href="https://blgvbtc.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-black text-white px-5 py-2 rounded-full hover:bg-bitcoin hover:text-black transition-all duration-300 font-bold text-xs uppercase tracking-wider">
              Bitcoin Treasury <ArrowRight size={14} />
            </a>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden">
          <div className="flex flex-col gap-6 text-2xl font-light">
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#team" onClick={() => setMobileMenuOpen(false)}>Team</a>
            <a href="#governance" onClick={() => setMobileMenuOpen(false)}>Governance</a>
            <a href="#financials" onClick={() => setMobileMenuOpen(false)}>Financials</a>
            <a href="https://blgvbtc.com" className="text-bitcoin font-bold flex items-center gap-2">
              Bitcoin Treasury <ArrowRight />
            </a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <header id="about" className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={cityBg} alt="City Skyline" className="w-full h-full object-cover filter grayscale contrast-125" />
          <div className="absolute inset-0 bg-white/10 mix-blend-overlay" /> {/* Subtle lighten */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white mix-blend-difference mb-6 tracking-tight"
          >
            Legacy & Innovation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-2xl text-white mix-blend-difference font-light max-w-2xl mx-auto leading-relaxed"
          >
            A publicly traded investment holding company investing in public and private companies under the rule of law.
          </motion.p>
        </div>
      </header>

      {/* Stats / Ticker Strip */}
      <div className="bg-black text-white py-4 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-4 text-xs md:text-sm font-mono tracking-widest uppercase opacity-80">
          <div>CSE: <span className="text-white font-bold">BLGV</span></div>
          <div>OTCQB: <span className="text-white font-bold">BLGVF</span></div>
          <div>FRA: <span className="text-white font-bold">ECA</span></div>
          <div className="text-bitcoin">BTC: $89,764</div>
        </div>
      </div>

      {/* About / Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-8">Our Mission</h2>
          <p className="text-2xl md:text-4xl font-serif text-gray-900 leading-tight">
            Belgravia Hartford aligns the interests of shareholders, directors, and officers by instilling a high level of corporate transparency and adhering to the highest standards of business conduct.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-serif text-gray-900 mb-2">Leadership</h2>
              <p className="text-gray-500 max-w-md">The Board of Directors and Management team guiding our strategic vision.</p>
            </div>
            <a href="#" className="hidden md:inline-flex items-center gap-2 text-sm font-bold border-b border-black pb-1 hover:text-bitcoin hover:border-bitcoin transition-colors">
              VIEW FULL BIOS <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {teamMembers.map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-[4/5] bg-gray-200 mb-6 relative overflow-hidden">
                  {/* Placeholder Avatar */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-300">
                    <User size={64} strokeWidth={1} />
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-1 font-serif">{member.name}</h3>
                <p className="text-xs font-bold tracking-wider uppercase text-gray-500 mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents & Financials */}
      <section id="financials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Financials List */}
          <div>
            <h2 className="text-3xl font-serif text-gray-900 mb-8">Financial Reports</h2>
            <div className="divide-y divide-gray-100">
              {documents.filter(d => d.type === 'Financials' || d.type === 'MDA').map((doc, i) => (
                <div key={i} className="py-6 flex items-start justify-between group hover:bg-gray-50 px-4 -mx-4 transition-colors rounded-lg cursor-pointer">
                  <div>
                    <span className="block text-xs font-mono text-gray-400 mb-1">{doc.date}</span>
                    <h4 className="text-lg font-medium text-gray-900 group-hover:text-bitcoin transition-colors">{doc.title}</h4>
                  </div>
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-400 group-hover:border-bitcoin group-hover:text-bitcoin transition-all">
                    <Download size={16} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Governance List */}
          <div id="governance">
            <h2 className="text-3xl font-serif text-gray-900 mb-8">Governance</h2>
            <div className="divide-y divide-gray-100">
              {documents.filter(d => d.type === 'Governance').map((doc, i) => (
                <div key={i} className="py-6 flex items-start justify-between group hover:bg-gray-50 px-4 -mx-4 transition-colors rounded-lg cursor-pointer">
                  <div>
                    <span className="block text-xs font-mono text-gray-400 mb-1">{doc.date}</span>
                    <h4 className="text-lg font-medium text-gray-900 group-hover:text-bitcoin transition-colors">{doc.title}</h4>
                  </div>
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-400 group-hover:border-bitcoin group-hover:text-bitcoin transition-all">
                    <Download size={16} />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-8 bg-gray-50 border border-gray-100 rounded-xl">
               <h3 className="text-lg font-bold mb-4">Investor Contact</h3>
               <p className="text-gray-600 mb-6">For detailed inquiries regarding shareholder information or governance matters.</p>
               <button className="text-sm font-bold border-b border-black pb-1 hover:text-bitcoin hover:border-bitcoin transition-colors">
                 CONTACT INVESTOR RELATIONS
               </button>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-2xl font-display uppercase tracking-wider mb-6">Belgravia Hartford</h2>
              <p className="text-gray-500 max-w-sm">
                Investing in the future of finance through strict adherence to the rule of law and transparent corporate governance.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-gray-600 mb-6">Navigation</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#team" className="hover:text-white transition-colors">Team</a></li>
                <li><a href="#financials" className="hover:text-white transition-colors">Financials</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-gray-600 mb-6">Legal</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
            <p>&copy; 2025 Belgravia Hartford Capital Inc. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
               <span>CSE: BLGV</span>
               <span>OTCQB: BLGVF</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
