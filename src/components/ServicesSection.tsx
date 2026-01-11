import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Truck, Ruler, Palette, Phone, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import tailoringImage from '@/assets/tailoring-service.jpg';

const services = [
  {
    icon: Scissors,
    title: 'Custom Tailoring',
    description: 'Get clothes stitched to your exact measurements by master craftsmen'
  },
  {
    icon: Palette,
    title: 'Fabric Selection',
    description: 'Choose from 100+ premium fabrics, colors, and designs'
  },
  {
    icon: Ruler,
    title: 'Perfect Fit Guarantee',
    description: 'Free alterations until you\'re 100% satisfied'
  },
  {
    icon: Truck,
    title: 'Pickup & Delivery',
    description: 'We pick up and deliver your tailored clothes'
  },
  {
    icon: Phone,
    title: 'WhatsApp Orders',
    description: 'Easy ordering via WhatsApp with size details'
  },
  {
    icon: Clock,
    title: 'Quick Turnaround',
    description: 'Ready in 7-10 days for regular, 3-5 days for express'
  }
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-muted/50 overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={tailoringImage}
                alt="Master Tailor at work"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-serif font-bold text-primary-foreground">
                  15+ Years of Craftsmanship
                </h3>
                <p className="text-primary-foreground/80 mt-2">
                  Traditional techniques with modern precision
                </p>
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-medium tracking-widest uppercase text-sm">
              Our Services
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4">
              Custom Tailoring Excellence
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              From fabric selection to final fitting, we handle every step of your custom tailoring journey with expertise and care.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{service.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button variant="royal" size="lg" asChild>
                <a href="https://wa.me/919920359107?text=Hi! I'd like to inquire about custom tailoring services." target="_blank" rel="noopener noreferrer">
                  Start Your Custom Order
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
