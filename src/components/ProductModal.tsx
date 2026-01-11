import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Ruler, MessageCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';
import { colorOptions } from '@/data/products';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors?.[0] || '');
  const [stitchingOption, setStitchingOption] = useState<'ready-made' | 'semi-stitched' | 'custom-tailored'>('ready-made');
  const [measurements, setMeasurements] = useState('');

  const handleAddToCart = () => {
    addItem(product, {
      selectedSize,
      selectedColor,
      stitchingOption,
      customMeasurements: stitchingOption === 'custom-tailored' ? measurements : undefined
    });
    onClose();
  };

  const getColorHex = (colorName: string) => {
    return colorOptions.find(c => c.name === colorName)?.hex || '#888';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/60 z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-8 lg:inset-16 bg-card rounded-2xl shadow-elegant z-50 overflow-hidden flex flex-col lg:flex-row"
          >
            {/* Image */}
            <div className="lg:w-1/2 h-64 lg:h-auto relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <Button
                variant="secondary"
                size="icon"
                className="absolute top-4 right-4 lg:hidden rounded-full"
                onClick={onClose}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="lg:w-1/2 p-6 lg:p-10 overflow-y-auto">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-sm text-accent uppercase tracking-wider font-medium">
                    {product.category}
                  </span>
                  <h2 className="text-3xl font-serif font-bold text-foreground mt-2">
                    {product.name}
                  </h2>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden lg:flex"
                  onClick={onClose}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <p className="text-muted-foreground mt-4">{product.description}</p>

              {/* Price */}
              <div className="flex items-center gap-4 mt-6">
                <span className="text-3xl font-bold text-primary">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {product.fabric && (
                <div className="mt-6">
                  <span className="text-sm font-medium text-foreground">Fabric:</span>
                  <span className="ml-2 text-muted-foreground">{product.fabric}</span>
                </div>
              )}

              {/* Color Selection */}
              {product.colors && (
                <div className="mt-6">
                  <span className="text-sm font-medium text-foreground mb-3 block">
                    Color: {selectedColor}
                  </span>
                  <div className="flex gap-3 flex-wrap">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selectedColor === color
                            ? 'border-primary scale-110'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                        style={{ backgroundColor: getColorHex(color) }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-foreground">Size</span>
                    <a href="#size-guide" className="text-sm text-accent flex items-center gap-1" onClick={onClose}>
                      <Ruler className="w-4 h-4" />
                      Size Guide
                    </a>
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                          selectedSize === size
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border hover:border-muted-foreground text-foreground'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Stitching Options */}
              {product.isCustomizable && (
                <div className="mt-6">
                  <span className="text-sm font-medium text-foreground mb-3 block">
                    Stitching Option
                  </span>
                  <div className="space-y-3">
                    {[
                      { value: 'ready-made', label: 'Ready Made', desc: 'Standard sizes' },
                      { value: 'semi-stitched', label: 'Semi Stitched', desc: 'Minor alterations needed' },
                      { value: 'custom-tailored', label: 'Custom Tailored', desc: 'Made to your measurements' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setStitchingOption(option.value as any)}
                        className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                          stitchingOption === option.value
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-medium text-foreground">{option.label}</span>
                            <p className="text-sm text-muted-foreground">{option.desc}</p>
                          </div>
                          {stitchingOption === option.value && (
                            <Check className="w-5 h-5 text-primary" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Measurements */}
              {stitchingOption === 'custom-tailored' && (
                <div className="mt-6">
                  <span className="text-sm font-medium text-foreground mb-3 block">
                    Your Measurements (Optional)
                  </span>
                  <textarea
                    value={measurements}
                    onChange={(e) => setMeasurements(e.target.value)}
                    placeholder="Enter chest, waist, length, shoulder width, etc. or we'll contact you for measurements"
                    className="w-full p-4 border border-border rounded-lg text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  />
                </div>
              )}

              {/* Actions */}
              <div className="mt-8 space-y-3">
                <Button
                  variant="royal"
                  size="xl"
                  className="w-full"
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                >
                  Add to Cart
                </Button>
                <Button
                  variant="whatsapp"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    const message = encodeURIComponent(
                      `Hi! I'm interested in:\n\n*${product.name}*\nPrice: ₹${product.price.toLocaleString('en-IN')}\nSize: ${selectedSize}\nColor: ${selectedColor}\nStitching: ${stitchingOption}\n\nPlease share more details.`
                    );
                    window.open(`https://wa.me/919920359107?text=${message}`, '_blank');
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Inquire on WhatsApp
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
