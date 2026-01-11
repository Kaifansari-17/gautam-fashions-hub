import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { galleryImages } from '@/data/products';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...new Set(galleryImages.map(img => img.category))];

  const filteredImages = filter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredImages.length) % filteredImages.length);
    }
  };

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
                Our Design Gallery
              </h1>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
                Explore our stunning collection of traditional menswear designs worn by our customers
              </p>
            </motion.div>
          </section>

          {/* Filter */}
          <section className="container mb-8">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                    filter === cat
                      ? 'bg-primary text-primary-foreground shadow-elegant'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </section>

          {/* Gallery Grid */}
          <section className="container">
            <motion.div 
              layout 
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.02 }}
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer shadow-soft hover:shadow-medium transition-shadow"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-accent text-xs font-medium uppercase tracking-wider">
                      {image.category}
                    </span>
                    <h3 className="text-primary-foreground font-semibold mt-1">
                      {image.title}
                    </h3>
                    <p className="text-primary-foreground/70 text-sm mt-1">
                      {image.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* CTA */}
          <section className="container mt-16">
            <div className="bg-primary rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
                Want to See Your Look Here?
              </h2>
              <p className="text-primary-foreground/70 mb-6 max-w-xl mx-auto">
                Order your custom traditional wear and we'll feature your photos in our gallery!
              </p>
              <Button variant="gold" size="xl" asChild>
                <a href="/#products">Shop Now</a>
              </Button>
            </div>
          </section>
        </main>

        <Footer />
        <WhatsAppFloat />

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/95 z-50 flex items-center justify-center"
              onClick={closeLightbox}
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={closeLightbox}
              >
                <X className="w-6 h-6" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="max-w-4xl max-h-[80vh] mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredImages[selectedImage].src}
                  alt={filteredImages[selectedImage].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-lg"
                />
                <div className="text-center mt-4">
                  <span className="text-accent text-sm font-medium uppercase tracking-wider">
                    {filteredImages[selectedImage].category}
                  </span>
                  <h3 className="text-primary-foreground text-2xl font-serif font-bold mt-2">
                    {filteredImages[selectedImage].title}
                  </h3>
                  <p className="text-primary-foreground/70 mt-1">
                    {filteredImages[selectedImage].description}
                  </p>
                </div>
              </motion.div>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
              >
                <ChevronRight className="w-8 h-8" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </CartProvider>
  );
};

export default Gallery;
