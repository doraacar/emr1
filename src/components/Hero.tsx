import { Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative bg-black text-cream overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-90"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <Sparkles className="w-12 h-12 text-[#D4AF37]" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#FFF8E7] mb-6 tracking-wide">
            Emr Group Accessories
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-[#D4AF37] mb-4 font-serif italic">
            Toptan Takıda Kalitenin Adresi
          </p>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Premium kalitede toptan takı satışı. İşletmeniz için en özel koleksiyonlar.
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
    </div>
  );
}
