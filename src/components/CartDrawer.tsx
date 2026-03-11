import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { Product } from '../data';

export interface CartItem extends Product {
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartDrawerProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={onClose}
        ></div>
      )}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-[#FFF8E7] shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b-2 border-[#D4AF37]">
            <h2 className="font-serif text-2xl font-bold text-black">Sepetim</h2>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-black transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Sepetiniz boş</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg p-4 shadow-md border border-gray-200"
                  >
                    <div className="flex gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-black mb-1 line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                        <p className="text-[#D4AF37] font-bold">₺{item.price}</p>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 flex items-center justify-center bg-white rounded hover:bg-gray-200 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-semibold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-white rounded hover:bg-gray-200 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Toplam</p>
                        <p className="font-bold text-black">₺{item.price * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t-2 border-[#D4AF37] p-6 bg-white">
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Toplam Ürün:</span>
                  <span className="font-semibold">{totalItems} adet</span>
                </div>
                <div className="flex justify-between text-xl font-bold">
                  <span>Tahmini Toplam:</span>
                  <span className="text-[#D4AF37]">₺{total}</span>
                </div>
              </div>
              <button
                onClick={onCheckout}
                className="w-full bg-black text-[#D4AF37] py-4 rounded-lg font-bold text-lg hover:bg-gray-900 transition-colors shadow-lg hover:shadow-xl"
              >
                Siparişi WhatsApp ile Tamamla
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
