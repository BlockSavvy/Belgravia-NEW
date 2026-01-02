import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Download, ChevronDown, Menu, X, Globe, User, TrendingUp, ShieldCheck, Landmark } from "lucide-react";
import cityBg from "@assets/generated_images/b&w_minimalist_city_architecture.png";

// Placeholder data from the scrape
const newsItems = [
  { date: "May 28, 2025", title: "Belgravia Hartford Secures USD $5 Million Credit Facility from Round13 Digital Asset Fund LP to Expand BTC Holdings", category: "Press Release" },
  { date: "May 15, 2025", title: "Belgravia Hartford Corporate Update: Parallel Logic partners with Protofire and Diadata", category: "Corporate Update" },
  { date: "Dec 04, 2025", title: "Q3 2025 Financial Statements & MD&A Released", category: "Financials" },
  { date: "Nov 24, 2025", title: "Annual General Meeting Results - Patrick Wood Elected as Director", category: "Corporate" },
  { date: "Oct 31, 2025", title: "Debenture Repricing & Bitcoin Treasury Framework: 83.14 BTC Holdings", category: "Corporate Update" },
];

const teamMembers = [
  { name: "Mehdi Azodi", role: "President & CEO", bio: "25+ years in capital markets. Former CEO of IC Potash. Leading the company's strategic pivot to a Bitcoin Treasury Standard.", image: "/images/team/Mehdi-Azodi-300x300.png" },
  { name: "Matthew Aiyash", role: "Technical Advisor", bio: "Leading infrastructure and Bitcoin strategy. Treasury Committee member focusing on BTC strategy and fintech innovation.", image: null },
  { name: "Tim Kotzman", role: "Strategic Advisor", bio: "Bitcoin thought-leader, creator of Bitcoin Treasuries Podcast, and co-host of Bitcoin Treasuries NYC Unconference.", image: null },
  { name: "Andy Le", role: "Chief Financial Officer", bio: "CPA with the Company since 2017. Expert in digital asset treasury accounting and reporting. Mentors at UBC.", image: "/images/team/Andy-Le-300x300.png" },
  { name: "Hang Tran", role: "Comptroller", bio: "CPA, CGA with 19+ years at Belgravia. Oversees all accounting operations and compliance.", image: "/images/team/Hang-Tran-300x300.png" },
  { name: "Patrick Wood", role: "Independent Director", bio: "25-year capital markets veteran (BMO, CIBC). CEO of DelphX Capital Markets. Expert in fixed-income solutions.", image: null },
  { name: "Hon. Pierre Pettigrew", role: "Independent Director", bio: "Former Canadian Minister of International Trade and Minister of Foreign Affairs. Executive Advisor at Deloitte.", image: "/images/team/Pierre-Pettigrew-300x300.png" },
  { name: "Ernest Angelo Jr.", role: "Independent Director", bio: "Former Mayor of Midland, Texas. Co-Manager of Reagan Presidential campaign. Managing Partner at Discovery Exploration.", image: "/images/team/Ernest-Angelo-Jr-300x300.png" },
  { name: "Ava Tahmasebi", role: "Independent Director", bio: "CEO of Startup Station. Mentored 50+ startups. 10+ years experience in fostering innovation ecosystems.", image: "/images/team/Ava-Tahmasebi-300x300-1.png" },
];

const documents = [
  { title: "Q3 2025 Financial Statements", date: "Dec 3, 2025", type: "Financials" },
  { title: "Q3 2025 MD&A", date: "Dec 3, 2025", type: "MDA" },
  { title: "2025 Q2 Management Discussion & Analysis", date: "Aug 28, 2025", type: "MDA" },
  { title: "2025 Q2 Interim Financial Statements", date: "Aug 28, 2025", type: "Financials" },
  { title: "Corporate Governance Practices", date: "Jan 2020", type: "Governance" },
  { title: "Code of Business Conduct & Ethics", date: "Dec 2021", type: "Governance" },
];

const stats = [
  { label: "Treasury Holdings", value: "83.15 BTC", sub: "+103.9% YTD" },
  { label: "Bitcoin Allocation", value: "98.4%", sub: "of Treasury" },
  { label: "Share Price", value: "$0.040", sub: "CAD" },
];

export default function CorporateHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/">
             <a className="text-xl md:text-2xl font-black tracking-tight uppercase flex items-center gap-3 group">
               <span className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-sm font-display text-sm group-hover:bg-bitcoin transition-colors">BH</span>
               <div className="flex flex-col">
                 <span className="font-display text-gray-900 leading-none tracking-wider">Belgravia Hartford</span>
                 <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 mt-1">Capital Inc.</span>
               </div>
             </a>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-gray-600">
            <a href="#about" className="hover:text-black transition-colors">Strategy</a>
            <a href="#team" className="hover:text-black transition-colors">Leadership</a>
            <a href="#governance" className="hover:text-black transition-colors">Governance</a>
            <a href="#financials" className="hover:text-black transition-colors">Investors</a>
            <a href="https://blgvbtc.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-sm hover:bg-bitcoin hover:text-black transition-all duration-300 font-bold text-xs uppercase tracking-wider border border-transparent hover:border-black/10 shadow-sm">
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
        <div className="fixed inset-0 z-40 bg-white pt-32 px-6 md:hidden">
          <div className="flex flex-col gap-8 text-3xl font-light font-serif">
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>Strategy</a>
            <a href="#team" onClick={() => setMobileMenuOpen(false)}>Leadership</a>
            <a href="#governance" onClick={() => setMobileMenuOpen(false)}>Governance</a>
            <a href="#financials" onClick={() => setMobileMenuOpen(false)}>Investors</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            <a href="https://blgvbtc.com" className="text-bitcoin font-bold flex items-center gap-2 text-xl font-sans uppercase tracking-widest mt-8">
              Bitcoin Treasury <ArrowRight />
            </a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <header id="about" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img src={cityBg} alt="City Skyline" className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="text-left text-white">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8 }}
               className="inline-block border-b-2 border-bitcoin mb-6 pb-1 text-xs font-bold tracking-[0.2em] uppercase text-bitcoin"
            >
              Est. 2011 • Investment Holdings
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white mb-8 tracking-tight leading-[0.95]"
            >
              Prudent <br/><span className="text-gray-400 italic">Evolution</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-lg md:text-xl text-gray-300 font-light max-w-lg leading-relaxed mb-10"
            >
              Belgravia Hartford is a publicly traded investment holding company. We are transitioning our treasury to a Bitcoin Standard to preserve shareholder value in an era of monetary expansion.
            </motion.p>
            
            <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.4 }}
               className="flex flex-wrap gap-12"
            >
               {stats.map((stat, i) => (
                 <div key={i} className="border-l border-white/20 pl-4">
                   <div className="text-3xl font-bold font-display text-white">{stat.value}</div>
                   <div className="text-xs text-gray-400 uppercase tracking-wider font-mono mt-1">{stat.label}</div>
                 </div>
               ))}
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden md:block relative h-[500px] bg-white/5 backdrop-blur-sm border border-white/10 p-8 shadow-2xl rounded-sm"
          >
             {/* Abstract Financial Visualization */}
             <div className="absolute inset-0 border-[0.5px] border-white/10 m-4 pointer-events-none" />
             <div className="h-full flex flex-col justify-between relative z-10 text-white">
                <div className="flex justify-between items-start">
                   <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
                     <TrendingUp size={20} />
                   </div>
                   <div className="text-right">
                     <div className="text-4xl font-mono font-light text-bitcoin">2025</div>
                     <div className="text-xs uppercase tracking-widest text-gray-400">Strategic Pivot</div>
                   </div>
                </div>
                
                <div className="flex-grow flex items-center justify-center">
                   <div className="text-center space-y-2">
                      <div className="text-6xl font-serif text-white/10">BTC</div>
                      <div className="text-sm font-mono text-bitcoin uppercase tracking-widest">Reserve Asset</div>
                   </div>
                </div>
                
                <div className="space-y-6">
                   <h3 className="text-xl font-serif leading-snug text-gray-200 italic">
                     "The most pristine collateral in the global financial system."
                   </h3>
                   <div className="h-px bg-white/10 w-full" />
                   <div className="flex justify-between text-xs font-mono text-gray-400">
                      <span>CSE: BLGV</span>
                      <span>SYSTEMATIC ACCUMULATION</span>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </header>

      {/* Ticker Strip */}
      <div className="bg-black text-white py-5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-8 text-xs md:text-sm font-mono tracking-[0.2em] uppercase">
          <div className="flex gap-8">
            <span className="opacity-60">CSE:</span> <span className="font-bold">BLGV</span>
            <span className="opacity-60 text-gray-500">|</span>
            <span className="opacity-60">OTCQB:</span> <span className="font-bold">BLGVF</span>
            <span className="opacity-60 text-gray-500">|</span>
            <span className="opacity-60">FRA:</span> <span className="font-bold">ECA</span>
          </div>
          <div className="flex items-center gap-2 text-bitcoin animate-pulse">
            <div className="w-2 h-2 rounded-full bg-bitcoin" />
            BTC TREASURY ACTIVE
          </div>
        </div>
      </div>

      {/* Strategic Pillars */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                 <ShieldCheck className="w-8 h-8 text-gray-400 mb-4" />
                 <h3 className="text-xl font-bold uppercase tracking-widest">Treasury Integrity</h3>
                 <p className="text-gray-600 leading-relaxed text-sm">
                   We leverage the immutable nature of the Bitcoin ledger to provide auditable, transparent proof of reserves for our shareholders.
                 </p>
              </div>
              <div className="space-y-4">
                 <Landmark className="w-8 h-8 text-gray-400 mb-4" />
                 <h3 className="text-xl font-bold uppercase tracking-widest">Regulatory Compliance</h3>
                 <p className="text-gray-600 leading-relaxed text-sm">
                   Operating under strict Canadian securities laws, bridging the gap between traditional regulated markets and the digital asset ecosystem.
                 </p>
              </div>
              <div className="space-y-4">
                 <TrendingUp className="w-8 h-8 text-gray-400 mb-4" />
                 <h3 className="text-xl font-bold uppercase tracking-widest">Value Accretion</h3>
                 <p className="text-gray-600 leading-relaxed text-sm">
                   Systematic accumulation of Bitcoin funded through operational cash flows and non-dilutive financing strategies.
                 </p>
              </div>
           </div>
        </div>
      </section>

      {/* News & Press Section */}
      <section id="news" className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-serif text-gray-900 mb-2">News & Updates</h2>
              <p className="text-gray-500 max-w-md">Recent press releases and corporate announcements.</p>
            </div>
            <a href="#" className="hidden md:inline-flex items-center gap-2 text-sm font-bold border-b border-black pb-1 hover:text-bitcoin hover:border-bitcoin transition-colors">
              VIEW ARCHIVE <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.map((item, i) => (
              <div key={i} className="bg-white p-8 border border-gray-200 hover:border-black transition-all duration-300 group cursor-pointer flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400">{item.date}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 px-2 py-1 rounded-sm text-gray-500 group-hover:bg-black group-hover:text-white transition-colors">{item.category}</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 leading-snug group-hover:text-black mb-4">{item.title}</h3>
                </div>
                <div className="pt-6 border-t border-gray-100 mt-auto">
                   <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-gray-400 group-hover:text-black transition-colors">
                     Read Release <ArrowRight size={12} />
                   </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-32 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <h2 className="text-5xl font-serif text-gray-900 mb-4">Leadership</h2>
              <p className="text-gray-500 max-w-md font-light text-lg">Stewards of capital bridging traditional finance and the digital future.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {teamMembers.map((member, i) => (
              <div key={i} className="group border-b border-gray-200 pb-8 hover:border-black transition-colors duration-500">
                <div className="w-24 h-24 mb-6 rounded-full overflow-hidden bg-gray-100 relative grayscale group-hover:grayscale-0 transition-all duration-500">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <User size={32} />
                    </div>
                  )}
                </div>
                <h3 className="text-2xl font-medium text-gray-900 mb-2 font-serif group-hover:pl-4 transition-all duration-300">{member.name}</h3>
                <p className="text-xs font-bold tracking-[0.1em] uppercase text-gray-400 mb-4 group-hover:pl-4 transition-all duration-300 delay-75">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity group-hover:pl-4 transition-all duration-300 delay-100">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents & Financials */}
      <section id="financials" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Financials List */}
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between mb-12">
               <h2 className="text-4xl font-serif text-gray-900">Financial Reports</h2>
               <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Fiscal Year 2025</span>
            </div>
            
            <div className="border-t border-gray-100">
              {documents.filter(d => d.type === 'Financials' || d.type === 'MDA').map((doc, i) => (
                <div key={i} className="py-8 flex items-center justify-between group border-b border-gray-100 hover:bg-gray-50 px-6 -mx-6 transition-colors cursor-pointer">
                  <div>
                    <span className="block text-xs font-mono text-gray-400 mb-2">{doc.date}</span>
                    <h4 className="text-xl font-light text-gray-900 group-hover:text-black transition-colors">{doc.title}</h4>
                  </div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-200 text-gray-400 group-hover:border-black group-hover:text-black group-hover:rotate-90 transition-all duration-500">
                    <ArrowRight size={18} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Governance List */}
          <div id="governance" className="lg:col-span-5">
            <h2 className="text-4xl font-serif text-gray-900 mb-12">Governance</h2>
            <div className="space-y-4">
              {documents.filter(d => d.type === 'Governance').map((doc, i) => (
                <div key={i} className="p-6 border border-gray-200 hover:border-black transition-colors group cursor-pointer bg-gray-50 hover:bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <ShieldCheck className="text-gray-400 group-hover:text-black transition-colors" size={24} />
                    <Download className="text-gray-300 group-hover:text-black transition-colors" size={20} />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-1">{doc.title}</h4>
                  <span className="text-xs font-mono text-gray-400">{doc.date}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-black text-white p-10 text-center">
               <h3 className="text-xl font-serif mb-4">Investor Inquiries</h3>
               <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                 For detailed inquiries regarding shareholder information, treasury audits, or governance matters.
               </p>
               <a href="#contact" className="inline-block w-full py-4 border border-white/20 hover:bg-white hover:text-black transition-all uppercase tracking-widest text-xs font-bold">
                 Contact IR
               </a>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
           <h2 className="text-4xl font-serif text-gray-900 mb-4">Contact Us</h2>
           <p className="text-gray-600 mb-12">
             For general inquiries or investor relations, please reach out directly.
           </p>
           
           <div className="grid md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto">
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                 <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4">Head Office</h4>
                 <address className="not-italic text-gray-600 text-sm leading-loose">
                   Belgravia Hartford Capital Inc.<br/>
                   82 Richmond Street East<br/>
                   Toronto, Ontario M5C 1P1<br/>
                   Canada
                 </address>
              </div>
              
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                 <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4">Direct Contact</h4>
                 <div className="text-gray-600 text-sm leading-loose space-y-2">
                   <p><span className="font-bold text-black">Email:</span> info@belgraviahartford.com</p>
                   <p><span className="font-bold text-black">Phone:</span> +1 (416) 304-9935</p>
                   <p className="text-xs text-gray-400 mt-4">For media inquiries, please label subject line "MEDIA"</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-black py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link href="/">
                <a className="text-2xl font-black tracking-tight uppercase flex items-center gap-2 mb-6">
                  <span className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-sm font-display text-sm">BH</span>
                  <span className="font-display text-gray-900">Belgravia Hartford</span>
                </a>
              </Link>
              <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
                Investing in the future of finance through strict adherence to the rule of law and transparent corporate governance.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-6">Navigation</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-black transition-colors">Strategy</a></li>
                <li><a href="#team" className="hover:text-black transition-colors">Leadership</a></li>
                <li><a href="#financials" className="hover:text-black transition-colors">Financials</a></li>
                <li><a href="https://blgvbtc.com" className="hover:text-bitcoin transition-colors font-bold">Bitcoin Treasury</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-6">Legal</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-mono uppercase tracking-wider">
            <p>&copy; 2025 Belgravia Hartford Capital Inc.</p>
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
