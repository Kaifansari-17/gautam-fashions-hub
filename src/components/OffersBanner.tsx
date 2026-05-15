import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, Flame, Gift, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const getTarget = () => {
  // Countdown to end of current month (festive sale)
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
  return target;
};

const OffersBanner: React.FC = () => {
  const [target] = useState(getTarget());
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const offers = [
    { icon: Flame, title: 'Wedding Special', desc: 'Up to 30% OFF on Sherwanis', tag: 'WEDDING30' },
    { icon: Gift, title: 'Festive Combo', desc: 'Buy 2 Kurtas Get 1 Free', tag: 'FESTIVE3' },
    { icon: Sparkles, title: 'Free Stitching', desc: 'On orders above ₹5,000', tag: 'FREESTITCH' },
  ];

  const Box = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center bg-background/10 backdrop-blur-sm border border-accent/30 rounded-lg px-3 py-2 md:px-5 md:py-3 min-w-[64px] md:min-w-[80px]">
      <span className="text-2xl md:text-4xl font-bold text-accent tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[10px] md:text-xs uppercase tracking-wider text-primary-foreground/80">
        {label}
      </span>
    </div>
  );

  return (
    <section className="relative py-16 md:py-20 overflow-hidden bg-gradient-to-br from-primary via-burgundy-light to-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-accent blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 px-4 py-1.5 rounded-full text-sm text-accent font-medium mb-4">
            <Tag className="w-4 h-4" /> Limited Time Offer
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-3">
            Festive Season Sale
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            Royal looks at unbeatable prices. Hurry — sale ends soon!
          </p>
        </motion.div>

        {/* Countdown */}
        <div className="flex justify-center gap-2 md:gap-4 mb-12">
          <Box value={time.days} label="Days" />
          <Box value={time.hours} label="Hours" />
          <Box value={time.minutes} label="Mins" />
          <Box value={time.seconds} label="Secs" />
        </div>

        {/* Offers grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-10">
          {offers.map((o, i) => (
            <motion.div
              key={o.tag}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background/10 backdrop-blur-sm border border-accent/30 rounded-xl p-6 hover:border-accent transition-all"
            >
              <o.icon className="w-8 h-8 text-accent mb-3" />
              <h3 className="text-xl font-serif font-semibold mb-1">{o.title}</h3>
              <p className="text-primary-foreground/80 text-sm mb-3">{o.desc}</p>
              <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-md tracking-wider">
                CODE: {o.tag}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild variant="gold" size="xl">
            <Link to="/products">Shop the Sale</Link>
          </Button>
          <Button asChild variant="outlineGold" size="xl">
            <Link to="/customize">Custom Tailoring</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OffersBanner;
