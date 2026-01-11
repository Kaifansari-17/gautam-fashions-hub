import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Images } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { galleryImages } from '@/data/products';

const GalleryPreview: React.FC = () => {
  const previewImages = galleryImages.slice(0, 4);

  return (
    <section className="py-20 bg-muted/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12"
        >
          <div>
            <span className="text-accent font-medium tracking-widest uppercase text-sm">
              Our Work
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4">
              Design Gallery
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl">
              Explore our collection of stunning designs worn by our happy customers
            </p>
          </div>
          <Button variant="royal" size="lg" asChild>
            <Link to="/gallery">
              <Images className="w-5 h-5" />
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {previewImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
