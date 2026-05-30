import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'OVERSIZED WOOL BLEND COAT',
    price: 189.00,
    category: 'Women',
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=1000',
    ],
    colors: ['#000000', '#F5F5DC', '#808080'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Coat made of a wool blend fabric. Featuring a lapel collar, long sleeves, front jetted pockets and front button fastening.',
    isNewArrival: true,
  },
  {
    id: 'p2',
    name: 'TEXTURED KNIT SWEATER',
    price: 59.90,
    category: 'Women',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=1000',
    ],
    colors: ['#FFFFFF', '#000000'],
    sizes: ['S', 'M', 'L'],
    description: 'Knit sweater with a round neck and long sleeves. Ribbed trims.',
  },
  {
    id: 'p3',
    name: 'WIDE-LEG TAILORED TROUSERS',
    price: 89.90,
    category: 'Women',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000',
    ],
    colors: ['#000000', '#555555', '#D2B48C'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'High-waist trousers featuring front pleat details, side pockets and false back welt pockets.',
    isNewArrival: true,
  },
  {
    id: 'p4',
    name: 'LEATHER HEELED ANKLE BOOTS',
    price: 129.00,
    category: 'Shoes',
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=1000',
    ],
    colors: ['#000000', '#4B3621'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description: 'Leather ankle boots. Pointed toe. Stiletto heel. Side zip fastening.',
  },
];
