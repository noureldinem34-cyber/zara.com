export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  colors: string[];
  sizes: string[];
  description: string;
  isNewArrival?: boolean;
}

export interface CartItem extends Product {
  cartItemId: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}
