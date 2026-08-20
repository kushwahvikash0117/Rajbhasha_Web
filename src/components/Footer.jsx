import { siteData } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-[#4A1119] text-[#FFFDF8] py-16 border-t border-[#7A1F2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        
        {/* बायां भाग: ब्रांडिंग */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center space-x-3">
            <img src="/rajbhasha-logo.png" alt="राजभाषा लोगो" className="h-10 w-auto object-contain brightness-0 invert" />
            <span className="font-serif font-bold text-lg text-[#FFFDF8]">
              {siteData.committee}
            </span>
          </div>
          <p className="text-xs text-[#FFFDF8]/70">
            {siteData.institute}
          </p>
        </div>

        {/* मध्य भाग: लिंक्स */}
        <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-wider text-[#FFFDF8]/80">
          <a href="#overview" className="hover:text-[#D89B2B] transition">परिचय</a>
          <a href="#timeline" className="hover:text-[#D89B2B] transition">कार्यक्रम</a>
          <a href="#prizes" className="hover:text-[#D89B2B] transition">पुरस्कार</a>
          <a href="#participation" className="hover:text-[#D89B2B] transition">सहभागिता</a>
          <a href={siteData.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-[#D89B2B] transition">इंस्टाग्राम</a>
        </div>

        {/* दायां भाग: कॉपीराइट */}
        <div className="text-xs text-[#FFFDF8]/60 font-mono">
          © {siteData.year} {siteData.committee}. सर्वाधिकार सुरक्षित।
        </div>

      </div>
    </footer>
  );
}