import { useState, useEffect } from 'react';
import { siteData } from '../data/siteData';
import DecorativePattern from '../components/DecorativePattern';

export default function Home({ events, onSelectEvent }) {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  // Note: Ensure these extensions (.jpg, .png, etc.) match your actual files in the public folder
  const pastEventsData = [
    { name: "वाद विवाद", images: ["/event1-1.jpg", "/event1-2.jpg"] },
    { name: "सूत्रधार", images: ["/event2-1.jpg", "/event2-2.jpg"] },
    { name: "दृश्यम", images: ["/event3-1.jpg", "/event3-2.jpg"] },
    { name: "महफ़िल", images: ["/event4-1.jpg", "/event4-2.jpg"] },
    { name: "परिक्रमा", images: ["/event5-1.jpg", "/event5-2.jpg"] },
    { name: "दंगल", images: ["/event6-1.jpg", "/event6-2.jpg"] }
  ];

  const flattenedSliderImages = pastEventsData.flatMap(event => 
    event.images.map(img => ({ img, eventName: event.name }))
  );

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % flattenedSliderImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [flattenedSliderImages.length]);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  const stats = [
    { number: "6+", label: "प्रमुख प्रतियोगिताएं" },
    { number: "₹20K+", label: "नकद पुरस्कार" },
    { number: "ऑनलाइन/ऑफ़लाइन", label: "सहभागिता के रूप" },
    { number: "वार्षिक", label: "सांस्कृतिक उत्सव" }
  ];

  const steps = [
    { number: "01", title: "कार्यक्रम चुनें", desc: "समय सारणी से अपनी रुचि की प्रतियोगिता का चयन करें।" },
    { number: "02", title: "विवरण पढ़ें", desc: "नियम, शर्तें एवं मूल्यांकन मानदंड की विस्तृत जानकारी प्राप्त करें।" },
    { number: "03", title: "पंजीकरण करें", desc: "दिए गए Google Form लिंक के माध्यम से समय पर पंजीकरण करें।" },
    { number: "04", title: "भाग लें", desc: "निर्धारित तिथि एवं समय पर उपस्थित होकर अपनी प्रतिभा दिखाएं।" }
  ];

  return (
    <div 
      className="flex flex-col min-h-screen selection:bg-[#7A1F2B] selection:text-[#FFFDF8] relative overflow-x-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={`fixed pointer-events-none z-50 w-4 h-4 rounded-full border border-[#7A1F2B] bg-[#7A1F2B]/15 backdrop-blur-[1px] transition-transform duration-75 ease-out hidden md:block ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
        style={{ transform: `translate3d(${mousePosition.x - 8}px, ${mousePosition.y - 8}px, 0)` }}
      />
      <div 
        className={`fixed pointer-events-none z-50 w-1.5 h-1.5 rounded-full bg-[#D89B2B] transition-transform duration-100 ease-out hidden md:block ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        style={{ transform: `translate3d(${mousePosition.x - 3}px, ${mousePosition.y - 3}px, 0)` }}
      />

      {/* मुख्य अनुभाग (Hero Section) */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center w-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-[#D89B2B]/15 to-[#7A1F2B]/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>

        <div className="inline-block mb-8 animate-fade-in font-poppins">
          <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.1em] text-[#756B63] px-5 py-2 rounded-full border border-[#DCCFBC] bg-[#FFFDF8]/85 backdrop-blur-md shadow-sm hover:border-[#7A1F2B] hover:shadow-md transition-all duration-300">
            {siteData.committee} • {siteData.instituteShort}
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold font-serif tracking-tight text-[#7A1F2B] mb-2 leading-none drop-shadow-sm">
          हिन्दी माह <span className="text-[#D89B2B] inline-block hover:scale-105 transition-transform duration-300 cursor-default">{siteData.year}</span>
        </h1>

        <p className="text-sm sm:text-lg font-serif italic text-[#756B63] mb-8">
          "{siteData.subtitle}"
        </p>

        <p className="max-w-2xl mx-auto text-xs sm:text-sm uppercase tracking-wider text-[#756B63] mb-8 font-medium">
          {siteData.institute}
        </p>

        <DecorativePattern className="max-w-xs mx-auto mb-8 opacity-80 hover:opacity-100 transition-opacity" />

        <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#211C1A] leading-relaxed mb-10 font-normal">
          हिन्दी माह एनआईटी जालंधर का वार्षिक सांस्कृतिक एवं साहित्यिक उत्सव है, जो छात्र-छात्राओं में राष्ट्रभाषा के प्रेम, रचनात्मकता और संवाद कौशल को प्रोत्साहित करता है।
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a 
            href="#events" 
            className="w-full sm:w-auto px-8 py-3.5 rounded bg-[#7A1F2B] text-[#FFFDF8] text-sm font-medium uppercase tracking-wider hover:bg-[#4A1119] hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all duration-300 shadow-md backdrop-blur-sm"
          >
            कार्यक्रम देखें
          </a>
          <a 
            href={siteData.whatsappUrl} 
            target="_blank" 
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded border border-[#7A1F2B] text-[#7A1F2B] text-sm font-medium uppercase tracking-wider hover:bg-[#7A1F2B] hover:text-[#FFFDF8] hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all duration-300 backdrop-blur-sm"
          >
            व्हाट्सएप समूह से जुड़ें
          </a>
        </div>
      </section>

      {/* उद्घाटन एवं समापन समारोह हाइलाइट्स (Hero के तुरंत नीचे) */}
      <section className="pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Opening Ceremony */}
          <div className="bg-[#FFFDF8]/90 backdrop-blur-md border border-[#DCCFBC] rounded-2xl p-6 shadow-sm hover:border-[#7A1F2B] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D89B2B] to-transparent"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D89B2B] bg-[#F7F1E5] px-3 py-1 rounded-full border border-[#DCCFBC]">
              शुभारंभ कार्यक्रम
            </span>
            <h3 className="text-2xl font-bold font-serif text-[#7A1F2B] mt-3 mb-2">
              उद्घाटन समारोह (Opening Ceremony)
            </h3>
            <p className="text-sm text-[#756B63] mb-4">
              हिन्दी माह के भव्य शुभारंभ के लिए सादर आमंत्रित हैं।
            </p>
            <div className="space-y-1.5 text-xs font-medium text-[#211C1A]">
              <div className="flex items-center gap-2">
                <span className="text-[#7A1F2B] font-bold">दिनांक:</span> 1 सितंबर (शाम 5:30 बजे से)
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#7A1F2B] font-bold">स्थान:</span> IT Conference Hall (VCH)
              </div>
            </div>
          </div>

          {/* Closing Ceremony */}
          <div className="bg-[#FFFDF8]/90 backdrop-blur-md border border-[#DCCFBC] rounded-2xl p-6 shadow-sm hover:border-[#7A1F2B] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#7A1F2B] to-transparent"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1F2B] bg-[#F7F1E5] px-3 py-1 rounded-full border border-[#DCCFBC]">
              समापन समारोह
            </span>
            <h3 className="text-2xl font-bold font-serif text-[#7A1F2B] mt-3 mb-2">
              समापन समारोह (Closing Ceremony)
            </h3>
            <p className="text-sm text-[#756B63] mb-4">
              विजेताओं की घोषणा और हिन्दी माह का भव्य समापन।
            </p>
            <div className="space-y-1.5 text-xs font-medium text-[#211C1A]">
              <div className="flex items-center gap-2">
                <span className="text-[#7A1F2B] font-bold">दिनांक:</span> 30 सितंबर (शाम 5:30 बजे से)
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#7A1F2B] font-bold">स्थान:</span> IT Conference Hall (VCH)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* उत्सव स्वरूप */}
      <section id="overview" className="py-20 bg-[#FFFDF8]/60 backdrop-blur-md border-y border-[#DCCFBC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#756B63] font-medium block mb-3">
              उत्सव का स्वरूप
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#7A1F2B] mb-6">
              शब्दों से उत्सव तक
            </h2>
            <DecorativePattern className="mx-auto max-w-xs mb-6 opacity-80" />
            <p className="text-base sm:text-lg text-[#211C1A] leading-relaxed">
              विभिन्न प्रतियोगिताओं के माध्यम से अपनी भाषा कौशल और सृजनात्मकता प्रदर्शित करने का प्रतिष्ठित मंच।
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="p-6 rounded-xl bg-[#FFFDF8]/80 backdrop-blur-sm border border-[#DCCFBC] text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#7A1F2B]/60 group cursor-default"
              >
                <div className="text-2xl sm:text-3xl font-bold font-serif text-[#7A1F2B] mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm uppercase tracking-wider text-[#756B63] font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* मुख्य आयोजन */}
      <section id="events" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#756B63] font-medium block mb-3">
            प्रतियोगिताएं एवं कार्यक्रम
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#7A1F2B] mb-4">
            मुख्य आयोजन
          </h2>
          <DecorativePattern className="mx-auto max-w-xs opacity-80" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div 
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="bg-[#FFFDF8]/90 backdrop-blur-md border border-[#DCCFBC] rounded-2xl p-6 flex flex-col justify-between h-full cursor-pointer transition-all duration-300 hover:border-[#7A1F2B] hover:-translate-y-2 hover:shadow-2xl group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#7A1F2B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#756B63] uppercase tracking-wider">
                    {event.date}
                  </span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#F7F1E5] text-[#7A1F2B] border border-[#DCCFBC] group-hover:bg-[#7A1F2B] group-hover:text-[#FFFDF8] group-hover:border-[#7A1F2B] transition-all duration-300 shadow-sm">
                    {event.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-serif text-[#7A1F2B] mb-2 group-hover:text-[#4A1119] transition-colors">
                  {event.title}
                </h3>

                <p className="text-sm text-[#756B63] leading-relaxed mb-6">
                  {event.shortDesc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DCCFBC] flex items-center justify-between text-xs font-medium uppercase tracking-wider text-[#7A1F2B]">
                <span>{event.mode}</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300 flex items-center gap-1 font-bold">
                  विवरण देखें &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* समय सारणी */}
      <section id="timeline" className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#756B63] font-medium block mb-3">
            समय सारणी एवं कार्यक्रम
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#7A1F2B] mb-4">
            पखवाड़ा अनुक्रम
          </h2>
          <DecorativePattern className="mx-auto max-w-xs opacity-80" />
        </div>

        <div className="relative border-l-2 border-[#DCCFBC] ml-4 md:ml-32 space-y-12">
          {events.map((event) => (
            <div key={event.id} className="relative pl-6 md:pl-10 group">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#FFFDF8] border-2 border-[#7A1F2B] group-hover:bg-[#7A1F2B] group-hover:scale-125 group-hover:shadow-[0_0_10px_#7A1F2B] transition-all duration-300"></div>

              <div className="hidden md:block absolute -left-36 top-1 text-right w-24">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7A1F2B] bg-[#FFFDF8]/80 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-[#DCCFBC] group-hover:border-[#7A1F2B] group-hover:shadow-sm transition-all">
                  {event.date}
                </span>
              </div>

              <div className="bg-[#FFFDF8]/90 backdrop-blur-md border border-[#DCCFBC] rounded-xl p-6 shadow-sm transition-all duration-300 hover:border-[#7A1F2B] hover:shadow-xl hover:-translate-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="md:hidden text-xs font-bold uppercase tracking-wider text-[#7A1F2B] bg-[#F7F1E5] px-2.5 py-0.5 rounded border border-[#DCCFBC]">
                    {event.date}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#756B63] font-medium">
                    {event.mode} • {event.location}
                  </span>
                  <span className="text-xs font-medium px-3 py-0.5 rounded-full bg-[#7A1F2B]/10 text-[#7A1F2B]">
                    {event.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-serif text-[#7A1F2B] mb-2">
                  {event.title}
                </h3>

                <p className="text-sm text-[#756B63] mb-6 leading-relaxed">
                  {event.shortDesc}
                </p>

                <button
                  onClick={() => onSelectEvent(event)}
                  className="inline-flex items-center text-xs font-medium uppercase tracking-wider text-[#7A1F2B] hover:text-[#4A1119] group-hover:underline cursor-pointer transition-colors"
                >
                  विवरण देखें &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* पुरस्कार राशि */}
      <section id="prizes" className="py-24 bg-[#7A1F2B] text-[#FFFDF8] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#D89B2B_1px,transparent_1px)] bg-[size:16px_16px]"></div>
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#D89B2B]/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D89B2B] font-medium block mb-3 animate-pulse">
            उत्कृष्टता का सम्मान
          </span>
          
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#FFFDF8] mb-4">
            पुरस्कार राशि
          </h2>

          <DecorativePattern className="mx-auto max-w-xs text-[#D89B2B] mb-8 opacity-80" />

          <div className="text-6xl sm:text-8xl font-bold font-serif text-[#D89B2B] mb-6 tracking-tight hover:scale-105 transition-transform duration-300 inline-block drop-shadow-lg cursor-default">
            {siteData.prizePool}
          </div>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#FFFDF8]/90 font-serif italic mb-10">
            "प्रतिभा को मंच, उत्कृष्टता को सम्मान।"
          </p>

          <p className="max-w-xl mx-auto text-sm text-[#FFFDF8]/85 leading-relaxed">
            विभिन्न प्रतियोगिताओं में विजयी प्रतिभागियों को आकर्षक नकद पुरस्कार एवं प्रमाण पत्र प्रदान किए जाएंगे।
          </p>
        </div>
      </section>

      {/* संस्थागत परिचय एवं पिछले आयोजनों की झलक */}
      <section id="about" className="py-24 bg-[#FFFDF8]/60 backdrop-blur-md border-b border-[#DCCFBC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-[#756B63] font-medium block mb-3">
            संस्थागत परिचय एवं झलकियाँ
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#7A1F2B] mb-6">
            {siteData.committee}
          </h2>

          <DecorativePattern className="mx-auto max-w-xs mb-8 opacity-80" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* विवरण बॉक्स */}
            <div className="bg-[#FFFDF8]/80 backdrop-blur-md border border-[#DCCFBC] rounded-2xl p-8 sm:p-10 shadow-lg text-left space-y-6 hover:shadow-xl transition-shadow">
              <p className="text-base sm:text-lg text-[#211C1A] leading-relaxed">
                {siteData.committee}, {siteData.institute} के अंतर्गत कार्यरत प्रमुख साहित्यिक निकाय है जो हिंदी भाषा और संस्कृति के संवर्धन के लिए समर्पित है।
              </p>
              <p className="text-sm text-[#756B63] leading-relaxed">
                विगत वर्षों में हमारे द्वारा आयोजित विभिन्न साहित्यिक आयोजनों ने विद्यार्थियों में पठन-पाठन और सृजनात्मक लेखन की एक नई संस्कृति को जन्म दिया है।
              </p>
            </div>

            {/* पिछले आयोजनों का लूपिंग फोटो स्लाइडर */}
            <div className="relative w-full h-72 sm:h-80 rounded-2xl overflow-hidden border border-[#DCCFBC] shadow-xl bg-[#F7F1E5]">
              {flattenedSliderImages.map((item, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                  }`}
                >
                  <img 
                    src={item.img} 
                    alt={item.eventName} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.warn(`Failed to load image: ${item.img}`);
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#7A1F2B]/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs sm:text-sm font-bold text-[#FFFDF8] bg-[#7A1F2B]/90 px-3.5 py-1.5 rounded-lg backdrop-blur-md border border-[#DCCFBC]/30 shadow-md">
                      {item.eventName}
                    </span>
                  </div>
                </div>
              ))}
              
              {/* स्लाइडर इंडिकेटर डॉट्स */}
              <div className="absolute bottom-3 right-3 z-10 flex space-x-1.5 bg-black/30 backdrop-blur-sm p-1.5 rounded-full">
                {flattenedSliderImages.path && flattenedSliderImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentImageIndex ? 'bg-[#D89B2B] w-4' : 'bg-[#FFFDF8]/60'
                    }`}
                    aria-label={`तस्वीर ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* सहभागिता प्रक्रिया */}
      <section id="participation" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#756B63] font-medium block mb-3">
            सहभागिता प्रक्रिया
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#7A1F2B] mb-4">
            कैसे भाग लें?
          </h2>
          <DecorativePattern className="mx-auto max-w-xs opacity-80" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="bg-[#FFFDF8]/90 backdrop-blur-md border border-[#DCCFBC] rounded-2xl p-6 relative flex flex-col justify-between shadow-sm hover:border-[#7A1F2B] hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
            >
              <div>
                <div className="text-3xl font-bold font-serif text-[#D89B2B] mb-4 group-hover:scale-110 origin-left transition-transform duration-300">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold font-serif text-[#7A1F2B] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#756B63] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* संपर्क अनुभाग */}
      <section className="py-20 bg-[#F7F1E5]/80 backdrop-blur-md border-t border-[#DCCFBC] text-center px-4 w-full">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#7A1F2B] mb-4">
            हर अपडेट से जुड़े रहें
          </h2>
          <p className="text-sm sm:text-base text-[#756B63] mb-8 leading-relaxed">
            आधिकारिक व्हाट्सएप समूह से जुड़कर सभी आयोजनों और समय-सारणी अपडेट्स की जानकारी सबसे पहले प्राप्त करें।
          </p>
          <a 
            href={siteData.whatsappUrl} 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center px-8 py-3.5 rounded bg-[#7A1F2B] text-[#FFFDF8] text-sm font-medium uppercase tracking-wider hover:bg-[#4A1119] hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all duration-300 shadow-md backdrop-blur-sm"
          >
            व्हाट्सएप समूह से जुड़ें
          </a>
        </div>
      </section>
    </div>
  );
}
