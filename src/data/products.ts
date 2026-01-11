import { Product, Category } from '@/types/product';
import productSherwani from '@/assets/product-sherwani.jpg';
import productKurta from '@/assets/product-kurta.jpg';
import productPathani from '@/assets/product-pathani.jpg';

export const categories: Category[] = [
  {
    id: 'sherwani',
    name: 'Sherwanis',
    description: 'Royal wedding sherwanis with exquisite embroidery',
    image: productSherwani,
    productCount: 45
  },
  {
    id: 'kurta',
    name: 'Kurtas',
    description: 'Elegant kurtas for every occasion',
    image: productKurta,
    productCount: 120
  },
  {
    id: 'pathani',
    name: 'Pathani Suits',
    description: 'Classic Afghan-inspired traditional wear',
    image: productPathani,
    productCount: 35
  },
  {
    id: 'wedding',
    name: 'Wedding Collection',
    description: 'Complete groom & wedding party attire',
    image: productSherwani,
    productCount: 80
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Maroon Sherwani',
    category: 'sherwani',
    price: 24999,
    originalPrice: 32999,
    image: productSherwani,
    description: 'Exquisite maroon sherwani with intricate gold zari embroidery, perfect for wedding ceremonies',
    fabric: 'Silk Brocade',
    colors: ['Maroon', 'Navy Blue', 'Black', 'Ivory'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true,
    isBestseller: true
  },
  {
    id: '2',
    name: 'Classic Navy Kurta',
    category: 'kurta',
    price: 2499,
    originalPrice: 3499,
    image: productKurta,
    description: 'Elegant navy blue kurta with subtle gold piping, ideal for festive occasions',
    fabric: 'Cotton Silk',
    colors: ['Navy Blue', 'White', 'Black', 'Beige'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true,
    isNew: true
  },
  {
    id: '3',
    name: 'Olive Pathani Suit',
    category: 'pathani',
    price: 3999,
    originalPrice: 5499,
    image: productPathani,
    description: 'Stylish olive green Pathani suit with traditional collar design',
    fabric: 'Linen Blend',
    colors: ['Olive Green', 'Cream', 'Grey', 'Brown'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true
  },
  {
    id: '4',
    name: 'Golden Wedding Sherwani',
    category: 'wedding',
    price: 34999,
    image: productSherwani,
    description: 'Luxurious golden sherwani with heavy embroidery for the modern groom',
    fabric: 'Velvet',
    colors: ['Gold', 'Maroon', 'Royal Blue'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true,
    isBestseller: true
  },
  {
    id: '5',
    name: 'Straight Cut Designer Kurta',
    category: 'kurta',
    price: 1999,
    image: productKurta,
    description: 'Modern straight cut kurta with asymmetric hemline',
    fabric: 'Cotton',
    colors: ['White', 'Black', 'Grey', 'Maroon'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true,
    isNew: true
  },
  {
    id: '6',
    name: 'Premium Pathani Set',
    category: 'pathani',
    price: 4999,
    image: productPathani,
    description: 'Complete Pathani set with matching pants and dupatta',
    fabric: 'Silk Cotton',
    colors: ['Cream', 'Olive', 'Navy', 'Black'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true
  }
];

export const fabricOptions = [
  'Cotton',
  'Silk',
  'Linen',
  'Cotton Silk',
  'Silk Brocade',
  'Velvet',
  'Jacquard',
  'Chanderi',
  'Tussar Silk',
  'Art Silk'
];

export const colorOptions = [
  { name: 'Maroon', hex: '#800020' },
  { name: 'Navy Blue', hex: '#000080' },
  { name: 'Black', hex: '#000000' },
  { name: 'Ivory', hex: '#FFFFF0' },
  { name: 'Gold', hex: '#D4AF37' },
  { name: 'Olive Green', hex: '#556B2F' },
  { name: 'Royal Blue', hex: '#4169E1' },
  { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Grey', hex: '#808080' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Beige', hex: '#F5F5DC' }
];
