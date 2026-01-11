import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, Info } from 'lucide-react';

const sizeChart = [
  { size: 'S', chest: '36-38', waist: '30-32', shoulder: '16', length: '38' },
  { size: 'M', chest: '38-40', waist: '32-34', shoulder: '17', length: '40' },
  { size: 'L', chest: '40-42', waist: '34-36', shoulder: '18', length: '42' },
  { size: 'XL', chest: '42-44', waist: '36-38', shoulder: '19', length: '44' },
  { size: 'XXL', chest: '44-46', waist: '38-40', shoulder: '20', length: '46' }
];

const measurementGuide = [
  { name: 'Chest', description: 'Measure around the fullest part of your chest, keeping the tape horizontal' },
  { name: 'Waist', description: 'Measure around your natural waistline, keeping one finger between tape and body' },
  { name: 'Shoulder', description: 'Measure from one shoulder point to another across the back' },
  { name: 'Length', description: 'Measure from the highest point of your shoulder to the desired length' }
];

const SizeGuide: React.FC = () => {
  return (
    <section id="size-guide" className="py-20 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Perfect Fit
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4">
            Size Guide
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Find your perfect size or share your measurements for custom tailoring
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Size Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-6 shadow-soft"
          >
            <div className="flex items-center gap-3 mb-6">
              <Ruler className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-serif font-bold text-foreground">Size Chart (in inches)</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Size</th>
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Chest</th>
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Waist</th>
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Shoulder</th>
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Length</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((row, index) => (
                    <tr 
                      key={row.size}
                      className={`border-b border-border last:border-0 ${index % 2 === 0 ? 'bg-muted/30' : ''}`}
                    >
                      <td className="py-3 px-4 font-semibold text-primary">{row.size}</td>
                      <td className="py-3 px-4 text-muted-foreground">{row.chest}</td>
                      <td className="py-3 px-4 text-muted-foreground">{row.waist}</td>
                      <td className="py-3 px-4 text-muted-foreground">{row.shoulder}</td>
                      <td className="py-3 px-4 text-muted-foreground">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm text-muted-foreground mt-4 flex items-start gap-2">
              <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
              For custom sizing, share your exact measurements via WhatsApp and our tailor will ensure a perfect fit.
            </p>
          </motion.div>

          {/* Measurement Guide */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-6 shadow-soft"
          >
            <h3 className="text-xl font-serif font-bold text-foreground mb-6">
              How to Measure
            </h3>
            
            <div className="space-y-6">
              {measurementGuide.map((item, index) => (
                <div key={item.name} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{item.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-accent/10 rounded-xl border border-accent/20">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <Ruler className="w-5 h-5 text-accent" />
                Need Help with Measurements?
              </h4>
              <p className="text-sm text-muted-foreground mt-2">
                Our tailor can visit for measurements or guide you via video call. Just message us on WhatsApp!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SizeGuide;
