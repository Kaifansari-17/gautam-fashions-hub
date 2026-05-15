import React from 'react';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import ProductsSection from '@/components/ProductsSection';
import OffersBanner from '@/components/OffersBanner';
import WhyChooseUs from '@/components/WhyChooseUs';
import GalleryPreview from '@/components/GalleryPreview';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import SizeGuide from '@/components/SizeGuide';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const Index: React.FC = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <CategoriesSection />
          <OffersBanner />
          <ProductsSection />
          <WhyChooseUs />
          <GalleryPreview />
          <ServicesSection />
          <TestimonialsSection />
          <SizeGuide />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </CartProvider>
  );
};

export default Index;
