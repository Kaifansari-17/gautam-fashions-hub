import { Product, Category } from '@/types/product';
import productSherwani from '@/assets/product-sherwani.jpg';
import productKurta from '@/assets/product-kurta.jpg';
import productPathani from '@/assets/product-pathani.jpg';
import productSherwaniBlue from '@/assets/product-sherwani-blue.jpg';
import productKurtaWhite from '@/assets/product-kurta-white.jpg';
import productNehruJacket from '@/assets/product-nehru-jacket.jpg';
import productPathaniBlack from '@/assets/product-pathani-black.jpg';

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
  },
  {
    id: 'nehru-jacket',
    name: 'Nehru Jackets',
    description: 'Formal waistcoats for sophisticated styling',
    image: productNehruJacket,
    productCount: 25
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
    name: 'Royal Blue Sherwani',
    category: 'sherwani',
    price: 28999,
    originalPrice: 38999,
    image: productSherwaniBlue,
    description: 'Stunning royal blue sherwani with silver embroidery, perfect for receptions',
    fabric: 'Velvet',
    colors: ['Royal Blue', 'Maroon', 'Black'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true,
    isBestseller: true
  },
  {
    id: '5',
    name: 'Pure White Kurta Pajama',
    category: 'kurta',
    price: 1999,
    image: productKurtaWhite,
    description: 'Classic white kurta pajama set with subtle embroidery, perfect for Eid and Puja',
    fabric: 'Cotton',
    colors: ['White', 'Cream', 'Light Blue'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true,
    isNew: true
  },
  {
    id: '6',
    name: 'Classic Black Nehru Jacket',
    category: 'nehru-jacket',
    price: 4999,
    originalPrice: 6999,
    image: productNehruJacket,
    description: 'Elegant black Nehru jacket with gold buttons, perfect for formal occasions',
    fabric: 'Wool Blend',
    colors: ['Black', 'Navy Blue', 'Grey', 'Maroon'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true
  },
  {
    id: '7',
    name: 'Black Pathani Suit',
    category: 'pathani',
    price: 4499,
    image: productPathaniBlack,
    description: 'Modern black Pathani suit for the contemporary gentleman',
    fabric: 'Cotton Silk',
    colors: ['Black', 'White', 'Grey', 'Navy Blue'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    isCustomizable: true,
    isNew: true
  },
  {
    id: '8',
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
    id: '9',
    name: 'Designer A-Line Kurta',
    category: 'kurta',
    price: 2999,
    image: productKurta,
    description: 'Contemporary A-line kurta with asymmetric hemline for modern styling',
    fabric: 'Chanderi Silk',
    colors: ['Navy Blue', 'Maroon', 'Teal', 'Black'],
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
  'Art Silk',
  'Wool Blend'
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
  { name: 'Beige', hex: '#F5F5DC' },
  { name: 'Teal', hex: '#008080' },
  { name: 'Light Blue', hex: '#ADD8E6' }
];

// Gallery images data
import galleryWedding1 from '@/assets/gallery-wedding-1.jpg';
import galleryWedding2 from '@/assets/gallery-wedding-2.jpg';
import galleryFestive from '@/assets/gallery-festive.jpg';
import galleryFormal from '@/assets/gallery-formal.jpg';

export interface GalleryImage {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    src: galleryWedding1,
    title: 'Royal Wedding Look',
    category: 'Wedding',
    description: 'Groom in stunning maroon sherwani with traditional safa'
  },
  {
    id: 'g2',
    src: galleryWedding2,
    title: 'Cream Elegance',
    category: 'Wedding',
    description: 'Elegant cream sherwani for the sophisticated groom'
  },
  {
    id: 'g3',
    src: galleryFestive,
    title: 'Festive Celebrations',
    category: 'Festive',
    description: 'Colorful kurtas perfect for Diwali and celebrations'
  },
  {
    id: 'g4',
    src: galleryFormal,
    title: 'Formal Elegance',
    category: 'Formal',
    description: 'Royal blue Jodhpuri for corporate events'
  },
  {
    id: 'g5',
    src: productSherwaniBlue,
    title: 'Blue Royal Sherwani',
    category: 'Wedding',
    description: 'Silver embroidered blue sherwani'
  },
  {
    id: 'g6',
    src: productPathaniBlack,
    title: 'Urban Pathani Style',
    category: 'Casual',
    description: 'Modern black Pathani for everyday elegance'
  }
];

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  product: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Rahul Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'Absolutely loved my wedding sherwani! The fitting was perfect and the embroidery work is exceptional. The tailor understood exactly what I wanted. Highly recommend!',
    product: 'Royal Maroon Sherwani'
  },
  {
    id: 't2',
    name: 'Ahmed Khan',
    location: 'Thane',
    rating: 5,
    text: 'Best pathani suit I have ever owned. The fabric quality is top-notch and the custom tailoring made it fit like a dream. Will definitely order more.',
    product: 'Olive Pathani Suit'
  },
  {
    id: 't3',
    name: 'Vikram Patel',
    location: 'Navi Mumbai',
    rating: 5,
    text: 'Ordered kurtas for my entire family for Diwali. Everyone was impressed with the quality and design. Great prices and excellent service!',
    product: 'Designer Kurta Set'
  },
  {
    id: 't4',
    name: 'Imran Shaikh',
    location: 'Govandi',
    rating: 5,
    text: 'The WhatsApp ordering was so convenient. Sent my measurements and the sherwani arrived perfectly fitted. Saved so much time!',
    product: 'Blue Royal Sherwani'
  },
  {
    id: 't5',
    name: 'Rohan Desai',
    location: 'Kurla',
    rating: 5,
    text: 'Got my Nehru jacket custom made for my engagement. The attention to detail and craftsmanship is remarkable. Worth every rupee!',
    product: 'Black Nehru Jacket'
  },
  {
    id: 't6',
    name: 'Anil Yadav',
    location: 'Chembur',
    rating: 5,
    text: 'I ordered a semi-stitched kurta and they helped with the alterations. Perfect fit and the pickup service was very convenient.',
    product: 'White Kurta Pajama'
  }
];
