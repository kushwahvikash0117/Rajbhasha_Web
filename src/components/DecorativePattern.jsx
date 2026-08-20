export default function DecorativePattern({ className = "" }) {
  return (
    <div className={`flex items-center justify-center space-x-3 text-[#D89B2B] opacity-70 my-6 ${className}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D89B2B]"></span>
      <span className="text-sm tracking-widest font-serif">❖ ❖ ❖</span>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#D89B2B]"></span>
    </div>
  );
}