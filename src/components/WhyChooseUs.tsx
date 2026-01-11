import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Truck, Scissors, Clock, Award, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: Scissors,
    title: 'Master Craftsmanship',
    description: 'Experienced tailors with 15+ years of expertise in traditional menswear'
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'Premium fabrics and flawless stitching with 100% satisfaction guarantee'
  },
  {
    icon: Truck,
    title: 'Free Pickup & Delivery',
    description: 'Convenient pickup and delivery service across Mumbai'
  },
  {
    icon: Clock,
    title: 'Quick Turnaround',
    description: 'Standard orders ready in 7-10 days, express in 3-5 days'
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in traditional menswear design'
  },
  {
    icon: HeartHandshake,
    title: 'Personalized Service',
    description: 'One-on-one consultation for your perfect fit and style'
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Why Mens Fashion
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4">
            Tradition Meets Excellence
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Discover why thousands of customers trust us for their most important occasions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all border border-border/50 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-burgundy-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
