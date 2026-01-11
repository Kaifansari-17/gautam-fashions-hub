import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const Contact: React.FC = () => {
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
                Contact Us
              </h1>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
                Visit our store or reach out via WhatsApp for inquiries and orders
              </p>
            </motion.div>
          </section>

          <section className="container">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <div className="bg-card rounded-2xl p-8 shadow-soft">
                  <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                    Store Location
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Address</h3>
                        <p className="text-muted-foreground mt-1">
                          Plot No. 2, Opposite Mehfil,<br />
                          Gautam Nagar, Warsi,<br />
                          Govandi, Mumbai - 400043
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Phone</h3>
                        <p className="text-muted-foreground mt-1">
                          <a href="tel:+919920359107" className="hover:text-primary transition-colors">
                            +91 99203 59107
                          </a>
                          <br />
                          <a href="tel:+919653430733" className="hover:text-primary transition-colors">
                            +91 96534 30733
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Working Hours</h3>
                        <p className="text-muted-foreground mt-1">
                          Monday - Sunday<br />
                          10:00 AM - 9:00 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Email</h3>
                        <p className="text-muted-foreground mt-1">
                          info@mensfashion.in
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="mt-8 pt-6 border-t border-border">
                    <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
                    <div className="flex gap-4">
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        <Facebook className="w-5 h-5" />
                      </a>
                      <a
                        href="https://wa.me/919920359107"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"
                      >
                        <MessageCircle className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-primary rounded-2xl p-8 text-center">
                  <h3 className="text-2xl font-serif font-bold text-primary-foreground mb-4">
                    Quick Order via WhatsApp
                  </h3>
                  <p className="text-primary-foreground/70 mb-6">
                    Send your order details, measurements, and queries directly on WhatsApp for instant response!
                  </p>
                  <Button variant="whatsapp" size="xl" asChild>
                    <a
                      href="https://wa.me/919920359107?text=Hi! I'd like to place an order. Please help me."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Start WhatsApp Chat
                    </a>
                  </Button>
                </div>
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <div className="bg-card rounded-2xl overflow-hidden shadow-soft h-[400px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.755!2d72.9206!3d19.0453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAyJzQzLjEiTiA3MsKwNTUnMTQuMiJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Store Location"
                  />
                </div>

                {/* FAQ */}
                <div className="bg-card rounded-2xl p-8 shadow-soft">
                  <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                    Quick FAQs
                  </h2>
                  <div className="space-y-4">
                    {[
                      {
                        q: 'How long does custom tailoring take?',
                        a: 'Standard orders: 7-10 days. Express orders: 3-5 days.'
                      },
                      {
                        q: 'Do you provide home delivery?',
                        a: 'Yes! Free pickup and delivery across Mumbai.'
                      },
                      {
                        q: 'Can I send measurements via WhatsApp?',
                        a: "Absolutely! Send your measurements and we'll ensure a perfect fit."
                      },
                      {
                        q: 'What payment methods do you accept?',
                        a: 'Cash, UPI, card payments, and bank transfers.'
                      }
                    ].map((faq, index) => (
                      <div key={index} className="border-b border-border last:border-0 pb-4 last:pb-0">
                        <h4 className="font-semibold text-foreground">{faq.q}</h4>
                        <p className="text-muted-foreground text-sm mt-1">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </CartProvider>
  );
};

export default Contact;
