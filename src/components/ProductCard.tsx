import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';
import ProductModal from './ProductModal';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addItem } = useCart();
  const discountPercent = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, {
      selectedSize: 'M',
      selectedColor: product.colors?.[0],
      stitchingOption: 'ready-made'
    });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -5 }}
        className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-500"
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isBestseller && (
              <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                Bestseller
              </span>
            )}
            {product.isNew && (
              <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                New
              </span>
            )}
            {discountPercent > 0 && (
              <span className="bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full">
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
            <Button
              variant="secondary"
              size="icon"
              className="w-10 h-10 rounded-full shadow-soft"
            >
              <Heart className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="w-10 h-10 rounded-full shadow-soft"
              onClick={() => setIsModalOpen(true)}
            >
              <Eye className="w-4 h-4" />
            </Button>
          </div>

          {/* Add to Cart Button */}
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <Button
              variant="royal"
              className="w-full"
              onClick={handleQuickAdd}
            >
              <ShoppingBag className="w-4 h-4" />
              Quick Add
            </Button>
          </div>
        </div>

        {/* Content */}
        <div 
          className="p-5 cursor-pointer"
          onClick={() => setIsModalOpen(true)}
        >
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            {product.category}
          </span>
          <h3 className="text-lg font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {product.description}
          </p>
          
          {/* Price */}
          <div className="flex items-center gap-3 mt-4">
            <span className="text-xl font-bold text-primary">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Fabric */}
          {product.fabric && (
            <span className="inline-block mt-3 text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">
              {product.fabric}
            </span>
          )}
        </div>
      </motion.div>

      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default ProductCard;
