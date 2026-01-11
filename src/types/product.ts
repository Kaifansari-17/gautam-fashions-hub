export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  fabric?: string;
  colors?: string[];
  sizes?: string[];
  isCustomizable?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  customMeasurements?: string;
  stitchingOption?: 'ready-made' | 'semi-stitched' | 'custom-tailored';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}
