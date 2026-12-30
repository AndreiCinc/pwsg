import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 lg:pt-8 pb-24">
          <h1 className="t-h1 text-primary max-w-3xl">Aici am făcut curat prea bine.</h1>
          <p className="t-lead text-muted-foreground mt-6 mb-10 max-w-xl">Pagina pe care o cauți nu există sau a fost mutată.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/" className="btn-primary">Mergi la prima pagină</Link>
            <Link to="/servicii" className="btn-outline">Vezi serviciile</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
