import React from 'react';
import { motion } from 'framer-motion';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';
import { useState } from 'react';

const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<'all' | 'low' | 'mid' | 'high'>('all');

  let filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  // Price filter
  if (priceRange === 'low') {
    filteredProducts = filteredProducts.filter(p => p.price < 5000);
  } else if (priceRange === 'mid') {
    filteredProducts = filteredProducts.filter(p => p.price >= 5000 && p.price < 20000);
  } else if (priceRange === 'high') {
    filteredProducts = filteredProducts.filter(p => p.price >= 20000);
  }

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="py-12">
          {/* Hero */}
          <section className="container mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground">
                Our Collection
              </h1>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
                Discover our complete range of traditional menswear, all customizable to your perfect fit
              </p>
            </motion.div>
          </section>

          {/* Filters */}
          <section className="container mb-8">
            <div className="flex flex-col gap-6">
              {/* Category Filter */}
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === 'all'
                      ? 'bg-primary text-primary-foreground shadow-elegant'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  All Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === cat.id
                        ? 'bg-primary text-primary-foreground shadow-elegant'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Price Filter */}
              <div className="flex flex-wrap justify-center gap-4">
                <span className="text-muted-foreground self-center">Price:</span>
                {[
                  { key: 'all', label: 'All Prices' },
                  { key: 'low', label: 'Under ₹5,000' },
                  { key: 'mid', label: '₹5,000 - ₹20,000' },
                  { key: 'high', label: 'Above ₹20,000' }
                ].map((range) => (
                  <button
                    key={range.key}
                    onClick={() => setPriceRange(range.key as any)}
                    className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                      priceRange === range.key
                        ? 'bg-accent text-accent-foreground'
                        : 'border border-border hover:border-accent text-muted-foreground'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Products Grid */}
          <section className="container">
            {filteredProducts.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No products found matching your filters</p>
              </div>
            )}
          </section>

          {/* CTA */}
          <section className="container mt-16">
            <div className="bg-muted rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                Can't Find What You're Looking For?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                We offer custom designs! Share your ideas on WhatsApp and we'll create something unique for you.
              </p>
              <a
                href="https://wa.me/919920359107?text=Hi! I'm looking for a custom design. Can you help?"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#128C7E] transition-colors"
              >
                Request Custom Design
              </a>
            </div>
          </section>
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </CartProvider>
  );
};

export default Products;
