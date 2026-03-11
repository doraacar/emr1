import { useState } from 'react';
import { X, Send } from 'lucide-react';
import { CartItem } from './CartDrawer';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
}

export function WhatsAppModal({ isOpen, onClose, items }: WhatsAppModalProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    let message = `*Yeni Toptan Sipariş*\n\n`;
    message += `👤 *Ad Soyad:* ${fullName}\n`;
    message += `🏢 *Firma Adı:* ${companyName}\n\n`;
    message += `📦 *Sipariş Detayları:*\n`;
    message += `${'─'.repeat(30)}\n`;

    items.forEach((item) => {
      message += `\n• ${item.name}\n`;
      message += `  Kategori: ${item.category}\n`;
      message += `  Adet: ${item.quantity}\n`;
      message += `  Birim Fiyat: ₺${item.price}\n`;
      message += `  Ara Toplam: ₺${item.price * item.quantity}\n`;
    });

    message += `\n${'─'.repeat(30)}\n`;
    message += `💰 *Toplam Tutar:* ₺${total}\n`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/905465768639?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative bg-[#FFF8E7] rounded-lg shadow-2xl max-w-md w-full p-8 border-2 border-[#D4AF37]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="font-serif text-3xl font-bold text-black mb-2">
          Sipariş Bilgileri
        </h2>
        <p className="text-gray-600 mb-6">
          Lütfen iletişim bilgilerinizi girin
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
              Ad Soyad *
            </label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#D4AF37] focus:outline-none bg-white text-black transition-colors"
              placeholder="Adınızı ve soyadınızı girin"
            />
          </div>

          <div>
            <label htmlFor="companyName" className="block text-sm font-semibold text-gray-700 mb-2">
              Firma Adı *
            </label>
            <input
              type="text"
              id="companyName"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#D4AF37] focus:outline-none bg-white text-black transition-colors"
              placeholder="Firma adınızı girin"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#25D366] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#20BA5A] transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            WhatsApp ile Gönder
          </button>
        </form>
      </div>
    </div>
  );
}
