export interface Product {
  id: string;
  name: string;
  category: 'Kolyeler' | 'Küpeler' | 'Bileklikler' | 'Yüzükler';
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Altın Kaplama Zincir Kolye',
    category: 'Kolyeler',
    price: 450,
    image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: '18K altın kaplama zarif zincir kolye'
  },
  {
    id: '2',
    name: 'İnci Detaylı Kolye',
    category: 'Kolyeler',
    price: 580,
    image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Beyaz inci detaylı şık kolye'
  },
  {
    id: '3',
    name: 'Taşlı Geometrik Kolye',
    category: 'Kolyeler',
    price: 620,
    image: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Kristal taşlı modern tasarım'
  },
  {
    id: '4',
    name: 'Halka Altın Küpe',
    category: 'Küpeler',
    price: 380,
    image: 'https://images.pexels.com/photos/3686769/pexels-photo-3686769.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Klasik halka model küpe'
  },
  {
    id: '5',
    name: 'Kristal Taşlı Küpe',
    category: 'Küpeler',
    price: 420,
    image: 'https://images.pexels.com/photos/1458657/pexels-photo-1458657.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Parlak kristal detaylı küpe'
  },
  {
    id: '6',
    name: 'İnci Sallantılı Küpe',
    category: 'Küpeler',
    price: 490,
    image: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Zarif inci detaylı sallantılı model'
  },
  {
    id: '7',
    name: 'Altın Zincir Bileklik',
    category: 'Bileklikler',
    price: 520,
    image: 'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Şık zincir tasarım bileklik'
  },
  {
    id: '8',
    name: 'Taşlı Kelepçe Bileklik',
    category: 'Bileklikler',
    price: 680,
    image: 'https://images.pexels.com/photos/1191536/pexels-photo-1191536.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Kristal taşlı kelepçe model'
  },
  {
    id: '9',
    name: 'Çift Sıra Bileklik',
    category: 'Bileklikler',
    price: 560,
    image: 'https://images.pexels.com/photos/1454178/pexels-photo-1454178.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Modern çift sıra tasarım'
  },
  {
    id: '10',
    name: 'Tek Taş Yüzük',
    category: 'Yüzükler',
    price: 440,
    image: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Zarif tek taş yüzük'
  },
  {
    id: '11',
    name: 'Çiçek Desenli Yüzük',
    category: 'Yüzükler',
    price: 390,
    image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Zarif çiçek motifli tasarım'
  },
  {
    id: '12',
    name: 'Altın İnce Yüzük',
    category: 'Yüzükler',
    price: 320,
    image: 'https://images.pexels.com/photos/1446774/pexels-photo-1446774.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Minimalist ince yüzük'
  }
];

export const categories = ['Tümü', 'Kolyeler', 'Küpeler', 'Bileklikler', 'Yüzükler'] as const;
