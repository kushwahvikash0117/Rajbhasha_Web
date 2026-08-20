import { useEffect } from 'react';

export default function EventModal({ event, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!event) return null;

  const details = event.details || {};

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-[#FFFDF8] border border-[#DCCFBC] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* बंद करें बटन */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-xs font-mono uppercase px-3 py-1.5 border border-[#DCCFBC] text-[#756B63] hover:border-[#7A1F2B] hover:text-[#7A1F2B] transition rounded"
        >
          बंद करें [X]
        </button>

        {/* दिनांक और मोड */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {event.date && (
            <span className="text-xs font-bold uppercase tracking-wider text-[#7A1F2B] bg-[#F7F1E5] px-2.5 py-1 rounded border border-[#DCCFBC]">
              {event.date}
            </span>
          )}
          <span className="text-xs uppercase tracking-wider text-[#756B63]">
            {event.mode} {event.location && `• ${event.location}`}
          </span>
        </div>

        {/* शीर्षक */}
        <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#7A1F2B] mb-4">
          {event.title}
        </h2>

        {/* कार्यक्रम विवरण */}
        {details.description && (
          <div className="mb-6">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#7A1F2B] mb-2">
              कार्यक्रम विवरण
            </h4>
            <p className="text-sm sm:text-base text-[#211C1A] leading-relaxed">
              {details.description}
            </p>
          </div>
        )}

        {/* प्रतियोगिता की संरचना */}
        {details.structure && details.structure.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#7A1F2B] mb-3">
              प्रतियोगिता की संरचना
            </h4>
            <ul className="space-y-2 text-sm text-[#756B63]">
              {details.structure.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#D89B2B]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* नियम एवं निर्देश */}
        {details.rules && details.rules.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#7A1F2B] mb-3">
              प्रतियोगिता के दिशा-निर्देश
            </h4>
            <ul className="space-y-2 text-sm text-[#756B63]">
              {details.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#D89B2B]">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* मूल्यांकन मानदंड */}
        {details.criteria && details.criteria.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#7A1F2B] mb-3">
              मूल्यांकन के मापदंड
            </h4>
            <ul className="space-y-2 text-sm text-[#756B63]">
              {details.criteria.map((crit, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#D89B2B]">•</span>
                  <span>{crit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* विजेता सूची (यदि उपलब्ध हो तभी दिखेगी) */}
        {details.winners && details.winners.length > 0 && (
          <div className="mb-6 bg-[#F7F1E5] p-4 rounded-lg border border-[#DCCFBC]">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#7A1F2B] mb-3">
              विजेता सूची
            </h4>
            <ul className="space-y-2 text-sm text-[#211C1A] font-medium">
              {details.winners.map((win, idx) => (
                <li key={idx}>{win}</li>
              ))}
            </ul>
          </div>
        )}

        {/* फ़टर सीटीए (CTA) और समय-स्थान */}
        <div className="pt-6 border-t border-[#DCCFBC] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#756B63] space-y-1">
            {details.timeAndPlace?.date && (
              <div><strong>दिनांक:</strong> {details.timeAndPlace.date}</div>
            )}
            {details.timeAndPlace?.time && (
              <div><strong>समय:</strong> {details.timeAndPlace.time}</div>
            )}
            {details.timeAndPlace?.place && (
              <div><strong>स्थान:</strong> {details.timeAndPlace.place}</div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {event.whatsappLink && (
              <a 
                href={event.whatsappLink} 
                target="_blank" 
                rel="noreferrer"
                className="px-4 py-2.5 rounded border border-[#7A1F2B] text-[#7A1F2B] text-xs font-medium uppercase tracking-wider hover:bg-[#7A1F2B]/5 transition"
              >
                WhatsApp समूह
              </a>
            )}
            {event.formLink && (
              <a 
                href={event.formLink} 
                target="_blank" 
                rel="noreferrer"
                className="px-6 py-2.5 rounded bg-[#7A1F2B] text-[#FFFDF8] text-xs font-medium uppercase tracking-wider hover:bg-[#4A1119] transition shadow-sm"
              >
                {event.formText || 'पंजीकरण करें'}
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}