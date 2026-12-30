import { CheckCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Text from '@/components/Text';
import { BaseCrudService } from '@/integrations';
import { ADDRESS, EMAIL, PHONE_LIST } from '@/lib/contact';
import { getService, SERVICES } from '@/lib/services';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', service: getService(searchParams.get('serviciu'))?.id ?? '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const location = useLocation();
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Butoanele „Consultație” duc la #formular: pune cursorul direct în primul câmp.
  useEffect(() => {
    if (location.hash === '#formular') firstFieldRef.current?.focus({ preventScroll: true });
  }, [location]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.email.trim() && !form.phone.trim()) {
      setError('Lasă-ne un telefon sau un email, ca să te putem contacta.');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      await BaseCrudService.create('consultationrequests', {
        _id: crypto.randomUUID(),
        fullName: `${form.firstName} ${form.lastName}`,
        email: form.email,
        phoneNumber: form.phone,
        propertyType: form.service,
        notes: form.message,
      });
      setSubmitted(true);
    } catch {
      setError('Mesajul nu a plecat. Mai încearcă o dată sau sună-ne.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        {/* Header */}
        <section className="page-top bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <h1 className="t-h1 mb-6" style={{ color: '#12372A' }}>Hai să vorbim</h1>
            <p className="t-lead text-muted-foreground">
              <Text>Lucrăm în Cluj-Napoca și împrejurimi. Spune-ne de ce ai nevoie și unde și revenim cu întrebări sau direct cu o ofertă.</Text>
            </p>
          </div>
        </section>

        <section className="py-10 lg:py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Contact info */}
            <div id="telefoane" className="scroll-mt-28">
              <h2 className="t-h3 text-primary mb-6">Date de contact</h2>
              <div className="space-y-5">
                {[
                  { icon: MapPin, label: 'Adresă', value: ADDRESS, href: null },
                  ...PHONE_LIST.map(({ label, display, href }) => ({ icon: Phone, label, value: display, href })),
                  { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E3ECDD' }}>
                      <Icon className="w-5 h-5" style={{ color: '#1E7A46' }} />
                    </div>
                    <div>
                      <p className="font-semibold text-primary leading-6">{label}</p>
                      {href ? (
                        <a href={href} className="block leading-6 text-muted-foreground hover:text-[#1E7A46] transition-colors">{value}</a>
                      ) : (
                        <p className="text-muted-foreground leading-6">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Form */}
            <div id="formular" className="scroll-mt-28 md:col-span-2 bg-background rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#E3ECDD' }}>
                    <CheckCircle className="w-10 h-10" style={{ color: '#1E7A46' }} />
                  </div>
                  <h3 className="t-h3 text-primary mb-3">Am primit mesajul tău</h3>
                  <p className="text-muted-foreground max-w-sm">Mulțumim! Te contactăm cât de repede putem.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="t-h3 text-primary mb-6">Trimite-ne un mesaj</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: '#12372A' }}>Prenume <span className="text-red-500">*</span></label>
                      <input ref={firstFieldRef} name="firstName" autoComplete="given-name" value={form.firstName} onChange={handleChange} required
                        className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white text-base focus:outline-none focus:ring-2 focus:ring-[#1E7A46] focus:border-transparent"
                        placeholder="Ion" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: '#12372A' }}>Nume <span className="text-red-500">*</span></label>
                      <input name="lastName" autoComplete="family-name" value={form.lastName} onChange={handleChange} required
                        className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white text-base focus:outline-none focus:ring-2 focus:ring-[#1E7A46] focus:border-transparent"
                        placeholder="Popescu" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: '#12372A' }}>Email</label>
                      <input type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white text-base focus:outline-none focus:ring-2 focus:ring-[#1E7A46] focus:border-transparent"
                        placeholder="ion@email.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: '#12372A' }}>Telefon</label>
                      <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white text-base focus:outline-none focus:ring-2 focus:ring-[#1E7A46] focus:border-transparent"
                        placeholder="0740 000 000" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: '#12372A' }}>Pentru ce serviciu?</label>
                    <select name="service" value={form.service} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white text-base focus:outline-none focus:ring-2 focus:ring-[#1E7A46] focus:border-transparent">
                      <option value="">Alege un serviciu</option>
                      {SERVICES.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
                      <option value="pachet">Mai multe servicii</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: '#12372A' }}>Mesaj</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white text-base focus:outline-none focus:ring-2 focus:ring-[#1E7A46] focus:border-transparent resize-none"
                      placeholder="De exemplu: curățenie după renovare, apartament cu 2 camere, în Mănăștur" />
                  </div>
                  {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-white transition-all hover:brightness-110 disabled:opacity-70"
                    style={{ backgroundColor: '#1E7A46' }}>
                    {loading
                      ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      : <><Send className="w-4 h-4" /> Trimite mesajul</>
                    }
                  </button>
                  {/* Filă nouă, ca să nu se piardă ce e deja scris în formular. */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Înainte să trimiți, citește{' '}
                    <a href="/termeni-si-conditii" target="_blank" rel="noopener" className="text-primary underline underline-offset-4 hover:text-accent">termenii și condițiile</a>
                    {' '}și{' '}
                    <a href="/politica-confidentialitate" target="_blank" rel="noopener" className="text-primary underline underline-offset-4 hover:text-accent">politica de confidențialitate</a>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
