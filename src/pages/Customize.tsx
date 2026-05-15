import React, { useState } from 'react';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { MessageCircle, Ruler, Scissors, Truck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { toast } from '@/hooks/use-toast';

const dressTypes = ['Sherwani', 'Kurta', 'Pathani Suit', 'Formal Shirt', 'Pant / Trouser', 'Nehru Jacket'] as const;

const measurementFields: Record<string, { key: string; label: string; placeholder?: string }[]> = {
  'Sherwani': [
    { key: 'chest', label: 'Chest (in)' },
    { key: 'shoulder', label: 'Shoulder (in)' },
    { key: 'sleeve', label: 'Sleeve Length (in)' },
    { key: 'length', label: 'Sherwani Length (in)' },
    { key: 'waist', label: 'Waist (in)' },
    { key: 'hip', label: 'Hip (in)' },
    { key: 'neck', label: 'Neck (in)' },
    { key: 'bicep', label: 'Bicep (in)' },
  ],
  'Kurta': [
    { key: 'chest', label: 'Chest (in)' },
    { key: 'shoulder', label: 'Shoulder (in)' },
    { key: 'sleeve', label: 'Sleeve Length (in)' },
    { key: 'length', label: 'Kurta Length (in)' },
    { key: 'waist', label: 'Waist (in)' },
    { key: 'neck', label: 'Neck (in)' },
  ],
  'Pathani Suit': [
    { key: 'chest', label: 'Chest (in)' },
    { key: 'shoulder', label: 'Shoulder (in)' },
    { key: 'sleeve', label: 'Sleeve Length (in)' },
    { key: 'length', label: 'Top Length (in)' },
    { key: 'waist', label: 'Waist (in)' },
    { key: 'pantLength', label: 'Pant Length (in)' },
    { key: 'pantBottom', label: 'Pant Bottom (in)' },
  ],
  'Formal Shirt': [
    { key: 'collar', label: 'Collar / Neck (in)' },
    { key: 'chest', label: 'Chest (in)' },
    { key: 'shoulder', label: 'Shoulder (in)' },
    { key: 'sleeve', label: 'Sleeve Length (in)' },
    { key: 'length', label: 'Shirt Length (in)' },
    { key: 'waist', label: 'Waist (in)' },
    { key: 'cuff', label: 'Cuff (in)' },
  ],
  'Pant / Trouser': [
    { key: 'waist', label: 'Waist (in)' },
    { key: 'hip', label: 'Hip (in)' },
    { key: 'thigh', label: 'Thigh (in)' },
    { key: 'knee', label: 'Knee (in)' },
    { key: 'bottom', label: 'Bottom (in)' },
    { key: 'length', label: 'Outseam Length (in)' },
    { key: 'inseam', label: 'Inseam (in)' },
  ],
  'Nehru Jacket': [
    { key: 'chest', label: 'Chest (in)' },
    { key: 'shoulder', label: 'Shoulder (in)' },
    { key: 'length', label: 'Jacket Length (in)' },
    { key: 'waist', label: 'Waist (in)' },
    { key: 'neck', label: 'Neck (in)' },
  ],
};

const schema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/, 'Enter a valid phone number'),
  email: z.string().trim().email('Invalid email').max(160).optional().or(z.literal('')),
  address: z.string().trim().min(5, 'Address required').max(300),
  dressType: z.string(),
  fabric: z.string().trim().max(60).optional().or(z.literal('')),
  color: z.string().trim().max(40).optional().or(z.literal('')),
  designNotes: z.string().trim().max(500).optional().or(z.literal('')),
  delivery: z.enum(['pickup', 'courier']),
  preferredDate: z.string().optional().or(z.literal('')),
});

const Customize: React.FC = () => {
  const [dressType, setDressType] = useState<string>('Kurta');
  const [delivery, setDelivery] = useState<'pickup' | 'courier'>('pickup');
  const [measurements, setMeasurements] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '',
    fabric: '', color: '', designNotes: '', preferredDate: '',
  });

  const fields = measurementFields[dressType] || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = schema.safeParse({ ...form, dressType, delivery });
    if (!parsed.success) {
      toast({
        title: 'Please fix the form',
        description: parsed.error.errors[0].message,
        variant: 'destructive',
      });
      return;
    }

    const measureLines = fields
      .map(f => `   - ${f.label}: ${measurements[f.key] || '—'}`)
      .join('\n');

    const msg =
`✂️ *Custom Tailoring Order — Mens Fashion*

👤 *Customer Details*
   - Name: ${form.name}
   - Phone: ${form.phone}
   - Email: ${form.email || '—'}
   - Address: ${form.address}

👔 *Dress Details*
   - Type: ${dressType}
   - Fabric: ${form.fabric || 'To be discussed'}
   - Color: ${form.color || 'To be discussed'}
   - Design Notes: ${form.designNotes || '—'}

📏 *Measurements (inches)*
${measureLines}

🚚 *Delivery*
   - Mode: ${delivery === 'pickup' ? 'Pickup at shop' : 'Courier (charges extra)'}
   - Preferred Date: ${form.preferredDate || 'Flexible'}

Please confirm pricing and timeline. Thank you!`;

    window.open(`https://wa.me/919920359107?text=${encodeURIComponent(msg)}`, '_blank');
    toast({ title: 'Opening WhatsApp', description: 'Your custom order details are ready to send.' });
  };

  const inputCls = 'mt-1';

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary to-burgundy-light text-primary-foreground py-16 md:py-20">
            <div className="container text-center">
              <Scissors className="w-12 h-12 mx-auto text-accent mb-4" />
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-3">Custom Tailoring</h1>
              <p className="max-w-2xl mx-auto text-primary-foreground/80">
                Share your measurements and design preferences. Our master tailors will craft a perfect fit, sent straight to WhatsApp for confirmation.
              </p>
            </div>
          </section>

          {/* Steps */}
          <section className="py-10 border-b border-border">
            <div className="container grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Ruler, label: 'Enter Measurements' },
                { icon: Scissors, label: 'Choose Fabric & Design' },
                { icon: MessageCircle, label: 'Send via WhatsApp' },
                { icon: Truck, label: 'Pickup or Courier' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="inline-flex w-12 h-12 rounded-full bg-primary/10 items-center justify-center mb-2">
                    <s.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Form */}
          <section className="py-12 md:py-16">
            <div className="container max-w-4xl">
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="bg-card border border-border rounded-2xl shadow-elegant p-6 md:p-10 space-y-8"
              >
                {/* Customer */}
                <div>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Your Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" className={inputCls} value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone / WhatsApp *</Label>
                      <Input id="phone" className={inputCls} value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })} required />
                    </div>
                    <div>
                      <Label htmlFor="email">Email (optional)</Label>
                      <Input id="email" type="email" className={inputCls} value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div>
                      <Label htmlFor="address">Address *</Label>
                      <Input id="address" className={inputCls} value={form.address}
                        onChange={e => setForm({ ...form, address: e.target.value })} required />
                    </div>
                  </div>
                </div>

                {/* Dress */}
                <div>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Dress Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Dress Type *</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {dressTypes.map(d => (
                          <button
                            type="button"
                            key={d}
                            onClick={() => { setDressType(d); setMeasurements({}); }}
                            className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                              dressType === d
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border hover:border-muted-foreground text-foreground'
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="fabric">Fabric Preference</Label>
                      <Input id="fabric" className={inputCls} placeholder="Silk, Cotton, Linen..."
                        value={form.fabric} onChange={e => setForm({ ...form, fabric: e.target.value })} />
                    </div>
                    <div>
                      <Label htmlFor="color">Color</Label>
                      <Input id="color" className={inputCls} placeholder="Maroon, Navy, Cream..."
                        value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} />
                    </div>
                    <div>
                      <Label htmlFor="notes">Design Notes</Label>
                      <Input id="notes" className={inputCls} placeholder="Embroidery, collar style, buttons..."
                        value={form.designNotes} onChange={e => setForm({ ...form, designNotes: e.target.value })} />
                    </div>
                  </div>
                </div>

                {/* Measurements */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-serif font-semibold text-foreground">
                      Measurements for {dressType}
                    </h2>
                    <span className="text-xs text-muted-foreground hidden md:inline">
                      Leave blank if unsure — tailor will measure
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {fields.map(f => (
                      <div key={f.key}>
                        <Label htmlFor={f.key}>{f.label}</Label>
                        <Input
                          id={f.key}
                          type="number"
                          step="0.5"
                          className={inputCls}
                          value={measurements[f.key] || ''}
                          onChange={e => setMeasurements({ ...measurements, [f.key]: e.target.value })}
                          placeholder="0"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery */}
                <div>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Delivery</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(['pickup', 'courier'] as const).map(opt => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setDelivery(opt)}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          delivery === opt
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">
                              {opt === 'pickup' ? 'Pickup at Shop' : 'Courier Delivery'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {opt === 'pickup' ? 'Free — visit our Govandi shop' : 'Charges added based on location'}
                            </p>
                          </div>
                          {delivery === opt && <CheckCircle2 className="w-5 h-5 text-primary" />}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-4">
                    <Label htmlFor="date">Preferred Date</Label>
                    <Input id="date" type="date" className={inputCls} value={form.preferredDate}
                      onChange={e => setForm({ ...form, preferredDate: e.target.value })} />
                  </div>
                </div>

                <Button type="submit" variant="whatsapp" size="xl" className="w-full">
                  <MessageCircle className="w-5 h-5" />
                  Send Order to WhatsApp
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Your details will be sent directly to our shop on WhatsApp at +91 9920359107.
                </p>
              </motion.form>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </CartProvider>
  );
};

export default Customize;
