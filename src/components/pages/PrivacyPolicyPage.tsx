import { ChevronRight, Shield, Lock, FileText, AlertCircle, Cookie, Database, Users, Zap, Clock, Phone } from 'lucide-react';
import { Link } from 'react-router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ADDRESS, COMPANY, EMAIL } from '@/lib/contact';

export default function PrivacyPolicyPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>('intro');

  const sections = [
    {
      id: 'intro',
      title: '1. Cine răspunde de datele tale',
      icon: FileText,
      content: `PWSG Group este numele sub care lucrează ${COMPANY.legalName}, CUI ${COMPANY.cui}, Nr. Reg. Com. ${COMPANY.regCom}, cu sediul în ${COMPANY.registeredOffice}. Firma este operatorul datelor tale personale.

Pentru orice întrebare despre date ne poți scrie la ${EMAIL} sau la adresa ${ADDRESS}.`
    },
    {
      id: 'data-collection',
      title: '2. Ce date primim',
      icon: Database,
      content: `Prin formular:
• Numele și prenumele
• Telefonul sau adresa de email
• Serviciul care te interesează și ce ne scrii în mesaj

Când ne suni sau ne scrii pe WhatsApp:
• Numărul tău, ce ne spui și pozele pe care ni le trimiți

Dacă lucrăm împreună:
• Adresa la care venim și datele necesare pentru contract și factură

Când intri pe site:
• Date tehnice, cum sunt adresa IP și tipul browserului, prelucrate de platforma Wix pentru siguranță și funcționare`
    },
    {
      id: 'data-usage',
      title: '3. La ce le folosim',
      icon: Zap,
      content: `• Ca să îți răspundem și să îți facem o ofertă
• Ca să stabilim și să facem lucrarea
• Ca să emitem facturi și să respectăm obligațiile legale
• Ca să ținem site-ul în siguranță

Nu îți trimitem newsletter, nu facem reclame pe baza datelor tale și nu luăm decizii automate despre tine.`
    },
    {
      id: 'legal-basis',
      title: '4. De ce avem dreptul să le folosim',
      icon: Lock,
      content: `• Pentru ofertă și lucrare: sunt pași ceruți de tine înainte de contract și executarea contractului (art. 6 alin. 1 lit. b din GDPR)
• Pentru facturi și acte: obligație legală (lit. c)
• Pentru siguranța site-ului și apărarea drepturilor noastre: interes legitim (lit. f)`
    },
    {
      id: 'cookies',
      title: '5. Cookie-uri',
      icon: Cookie,
      content: `Site-ul folosește doar cookie-uri tehnice, puse de platforma Wix. Nu avem cookie-uri de statistică, de publicitate sau de rețele sociale.

Lista completă și cum le ștergi sunt în pagina „Politica de cookies”, din josul site-ului.`
    },
    {
      id: 'data-sharing',
      title: '6. Cine mai are acces la ele',
      icon: Users,
      content: `• Wix, platforma care găzduiește site-ul și păstrează cererile din formular
• WhatsApp, dacă alegi să ne scrii acolo
• Contabilitatea și furnizorii de care avem nevoie pentru lucrare, doar cu datele necesare
• Autoritățile, când legea ne obligă

Nu vindem datele tale. Wix și WhatsApp pot prelucra date și în afara Uniunii Europene, cu garanțiile descrise în politicile lor:
• https://www.wix.com/about/privacy
• https://www.whatsapp.com/legal/privacy-policy-eea`
    },
    {
      id: 'retention',
      title: '7. Cât timp le păstrăm',
      icon: Clock,
      content: `• Cererile care nu ajung la o lucrare: cât e nevoie ca să îți răspundem și să lămurim oferta, apoi le ștergem
• Datele din contracte și facturi: cât cere legea contabilă
• Oricând ne poți cere să ștergem ce nu suntem obligați să păstrăm`
    },
    {
      id: 'rights',
      title: '8. Ce drepturi ai',
      icon: Shield,
      content: `Poți să ne ceri:
• Să vezi ce date avem despre tine
• Să le corectăm sau să le ștergem
• Să limităm folosirea lor sau să te opui
• Să ți le dăm într-un format pe care îl poți folosi în altă parte

Scrie-ne la ${EMAIL}. Îți răspundem în cel mult o lună.`
    },
    {
      id: 'complaint',
      title: '9. Unde poți face plângere',
      icon: AlertCircle,
      content: `Dacă nu ești mulțumit de răspuns, te poți adresa Autorității Naționale de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP):
• Site: www.dataprotection.ro
• Telefon: +40 318 059 211 sau +40 318 059 212`
    },
    {
      id: 'changes',
      title: '10. Modificări',
      icon: FileText,
      content: `Dacă schimbăm ceva important, actualizăm pagina și data de mai sus. Dacă vom adăuga vreodată statistici sau reclame, îți cerem acordul înainte.`
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="page-top bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 ">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              
            >
              <nav aria-label="Unde ești" className="text-sm text-muted-foreground mb-5">
                <Link to="/" className="hover:text-accent">Acasă</Link> / <span className="text-primary">Politica de confidențialitate</span>
              </nav>
              <h1 className="t-h1 text-primary mb-5">
                Politica de confidențialitate
              </h1>
              <p className="t-lead text-muted-foreground max-w-3xl mb-6">
                Aici găsești ce date colectăm, de ce și cum folosim cookie-urile.
              </p>
              <p className="text-sm text-foreground/50 font-paragraph">
                Ultima actualizare: 30 decembrie 2026
              </p>
            </motion.div>
          </div>
        </section>

        {/* Table of Contents */}
        <section className="py-12 bg-white border-b border-primary/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 ">
            <h2 className="t-h2 text-primary mb-8">Cuprins</h2>
            <motion.div
              variants={containerVariants}
              initial={false}
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <motion.button
                    key={section.id}
                    onClick={() => {
                      setExpandedSection(section.id);
                      // După ce secțiunea deschisă anterior s-a închis și pagina are înălțimea finală.
                      setTimeout(() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' }), 100);
                    }}
                    variants={itemVariants}
                    className="group flex items-center gap-3 p-4 rounded-lg hover:bg-accent/10 transition-all duration-300 border border-primary/15 hover:border-accent/30 text-left"
                  >
                    <Icon className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="font-paragraph text-sm text-foreground/70 group-hover:text-primary transition-colors">
                      {section.title}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 ">
            <motion.div
              variants={containerVariants}
              initial={false}
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              {sections.map((section) => {
                const Icon = section.icon;
                const isExpanded = expandedSection === section.id;
                return (
                  <motion.div
                    key={section.id}
                    id={section.id}
                    variants={itemVariants}
                    className="scroll-mt-24"
                  >
                    <button
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedSection(
                          expandedSection === section.id ? null : section.id
                        )
                      }
                      className="w-full group flex items-center justify-between gap-4 p-6 rounded-xl border border-primary/15 hover:border-accent/50 bg-white hover:bg-accent/5 transition-all duration-300 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-all duration-300 flex-shrink-0">
                          <Icon className="w-5 h-5 text-accent" />
                        </div>
                        <h3 className="t-h3 text-primary group-hover:text-accent transition-colors">
                          {section.title}
                        </h3>
                      </div>
                      <div
                        className={`flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      >
                        <ChevronRight className="w-5 h-5 text-accent" />
                      </div>
                    </button>

                    {/* Rămâne în pagină și când e închis, ca textul să poată fi găsit de motoarele de căutare. */}
                    <div hidden={!isExpanded} className="mt-3 p-6 bg-secondary/50 rounded-xl border border-primary/15">
                        <p className="font-paragraph text-foreground/80 leading-relaxed whitespace-pre-line max-w-3xl">
                          {section.content}
                        </p>
                      </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Important Notice */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 ">
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 md:p-12 border-l-4 border-accent shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10 flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="t-h3 text-primary mb-3">
                    Notă importantă
                  </h3>
                  <p className="font-paragraph text-foreground/80 leading-relaxed mb-4">
                    Politica se aplică site-ului și cererilor pe care ni le trimiți prin formular, telefon sau WhatsApp. Dacă ceva nu e clar, întreabă-ne înainte să ne trimiți date.
                  </p>
                  <p className="font-paragraph text-sm text-foreground/60 p-4 bg-secondary/50 rounded-lg">
                    ✓ Versiunea curentă a acestei politici a intrat în vigoare pe 30 decembrie 2026 și va rămâne valabilă până la o nouă actualizare. Modificările importante vor fi comunicate prin email.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 ">
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="t-h2 text-primary mb-5">
                Ai întrebări privind confidențialitatea?
              </h2>
              <p className="t-lead text-muted-foreground mb-8 max-w-2xl">
                Contactează-ne și vom clarifica orice nelămuriri privind protecția datelor și utilizarea cookie-urilor.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 items-start">
                <a
                  href="mailto:contact@pwsg-group.ro"
                  className="btn-primary"
                >
                  contact@pwsg-group.ro <ChevronRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:0747075974"
                  className="btn-outline"
                >
                  <Phone className="w-4 h-4" /> 0747 075 974
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
