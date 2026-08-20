import { useState, useEffect } from 'react';
import { siteData } from '../data/siteData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#FFFDF8]/90 backdrop-blur-md shadow-sm border-b border-[#DCCFBC] py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* बायां भाग: लोगो और शीर्षक */}
        <a href="#" className="flex items-center space-x-3 group">
          <img 
            src="/rajbhasha-logo.png" 
            alt="राजभाषा लोगो" 
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105" 
          />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-base sm:text-lg text-[#7A1F2B] tracking-wide">
              {siteData.committee}
            </span>
            <span className="text-[10px] tracking-wider text-[#756B63]">
              एनआईटी जालंधर
            </span>
          </div>
        </a>

        {/* मध्य/दायां भाग: नेविगेशन लिंक्स (डेस्कटॉप) */}
        <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-[#211C1A]">
          <a href="#overview" className="hover:text-[#7A1F2B] transition-colors">परिचय</a>
          <a href="#timeline" className="hover:text-[#7A1F2B] transition-colors">कार्यक्रम</a>
          <a href="#prizes" className="hover:text-[#7A1F2B] transition-colors">पुरस्कार</a>
          <a href="#about" className="hover:text-[#7A1F2B] transition-colors">समिति</a>
          <a href="#participation" className="hover:text-[#7A1F2B] transition-colors">सहभागिता</a>
        </div>

        {/* दायां भाग: कॉल टू एक्शन (CTA) */}
        <div className="hidden md:block">
          <a 
            href={siteData.whatsappUrl} 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center px-4 py-2 rounded-md bg-[#7A1F2B] text-[#FFFDF8] text-xs font-medium tracking-wider hover:bg-[#4A1119] transition-all shadow-sm"
          >
            व्हाट्सएप समूह
          </a>
        </div>

        {/* मोबाइल हैमबर्गर बटन */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#7A1F2B] p-2 focus:outline-none"
          aria-label="मेनू टॉगल करें"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* मोबाइल मेनू ड्रॉपडाउन */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#FFFDF8] border-b border-[#DCCFBC] shadow-lg py-4 px-6 flex flex-col space-y-4">
          <a 
            href="#overview" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-[#211C1A] hover:text-[#7A1F2B]"
          >
            परिचय
          </a>
          <a 
            href="#events" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-[#211C1A] hover:text-[#7A1F2B]"
          >
            मुख्य कार्यक्रम
          </a>
          <a 
            href="#timeline" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-[#211C1A] hover:text-[#7A1F2B]"
          >
            समय सारणी
          </a>
          <a 
            href="#prizes" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-[#211C1A] hover:text-[#7A1F2B]"
          >
            पुरस्कार
          </a>
          <a 
            href="#about" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-[#211C1A] hover:text-[#7A1F2B]"
          >
            समिति
          </a>
          <a 
            href="#participation" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-[#211C1A] hover:text-[#7A1F2B]"
          >
            सहभागिता
          </a>
          <div className="pt-2 border-t border-[#DCCFBC]">
            <a 
              href={siteData.whatsappUrl} 
              target="_blank" 
              rel="noreferrer"
              className="block text-center w-full py-2.5 rounded bg-[#7A1F2B] text-white text-xs font-medium tracking-wider"
            >
              व्हाट्सएप समूह से जुड़ें
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}