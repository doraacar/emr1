import { ShoppingCart } from 'lucide-react';
import { Product } from '../data';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="group bg-[#FFF8E7] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#D4AF37]/20">
      <div className="relative overflow-hidden aspect-square">
        <div className="absolute top-3 right-3 z-10">
          <span className="bg-[#D4AF37] text-black px-3 py-1 text-xs font-semibold rounded-full shadow-lg">
            Toptan Satış
          </span>
        </div>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-5">
        <div className="mb-2">
          <span className="text-xs text-gray-600 uppercase tracking-wider">{product.category}</span>
        </div>
        <h3 className="font-serif text-xl font-bold text-black mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-[#D4AF37]">₺{product.price}</span>
            <span className="text-sm text-gray-500 ml-1">/ adet</span>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-black text-[#D4AF37] px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors duration-300 flex items-center gap-2 font-semibold shadow-md hover:shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" />
            Ekle
          </button>
        </div>
      </div>
    </div>
  );
}
