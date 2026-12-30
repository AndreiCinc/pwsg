import { useEffect } from 'react';
import { useRouteError } from 'react-router';
import { PHONES } from '@/lib/contact';

/** Apare doar dacă o pagină se strică: omul trebuie să aibă în continuare cum să ne contacteze. */
export default function ErrorPage() {
  const error = useRouteError();
  useEffect(() => { console.error(error); }, [error]);

  return (
    <main className="min-h-screen bg-background grid place-items-center px-4">
      <div className="max-w-lg text-center">
        <h1 className="t-h1 text-primary">Pagina nu s-a încărcat</h1>
        <p className="t-lead text-muted-foreground mt-5 mb-8">Încearcă din nou. Dacă nu merge, sună-ne și rezolvăm la telefon.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/" className="btn-primary">Mergi la prima pagină</a>
          <a href={PHONES.cleaning.href} className="btn-outline">{PHONES.cleaning.display}</a>
        </div>
      </div>
    </main>
  );
}
