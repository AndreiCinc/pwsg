import { useEffect, useState } from 'react';
import { MemberProvider } from '@/integrations';
import { createBrowserRouter, createMemoryRouter, Navigate, Outlet, RouterProvider, useLocation } from 'react-router';
import { ScrollToTop } from '@/lib/scroll-to-top';
import { NOT_FOUND_META, normalizePath, PAGE_META } from '@/lib/seo';
import ErrorPage from '@/components/pages/ErrorPage';
import MobileBar from '@/components/MobileBar';
import HomePage from '@/components/pages/Home';
import ServicesPage from '@/components/pages/ServicesPage';
import ServiceDetailPage from '@/components/pages/ServiceDetailPage';
import AboutPage from '@/components/pages/AboutPage';
import ContactPage from '@/components/pages/ContactPage';
import AdminAirbnbPage from '@/components/pages/AdminAirbnbPage';
import TermsAndConditionsPage from '@/components/pages/TermsAndConditionsPage';
import CookiesPage from '@/components/pages/CookiesPage';
import PrivacyPolicyPage from '@/components/pages/PrivacyPolicyPage';
import NotFoundPage from '@/components/pages/NotFoundPage';

function Layout() {
  const { pathname } = useLocation();

  // Serverul scrie titlul primei pagini; aici îl actualizăm la navigarea în site.
  useEffect(() => {
    document.title = (PAGE_META[normalizePath(pathname)] ?? NOT_FOUND_META).title;
  }, [pathname]);

  return (
    <>
      <ScrollToTop />
      <Outlet />
      <MobileBar />
    </>
  );
}

const routes = [
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage />, routeMetadata: { pageIdentifier: 'home' } },
      { path: "servicii", element: <ServicesPage />, routeMetadata: { pageIdentifier: 'services' } },
      { path: "servicii/:id", element: <ServiceDetailPage />, routeMetadata: { pageIdentifier: 'service-detail' } },
      { path: "despre", element: <AboutPage />, routeMetadata: { pageIdentifier: 'about' } },
      { path: "contact", element: <ContactPage />, routeMetadata: { pageIdentifier: 'contact' } },
      { path: "servicii/administrare-regim-hotelier", element: <AdminAirbnbPage />, routeMetadata: { pageIdentifier: 'admin-airbnb' } },
      // Serverul răspunde deja cu 301; ruta acoperă doar navigarea din interiorul site-ului.
      { path: "regim-hotelier", element: <Navigate to="/servicii/administrare-regim-hotelier" replace />, routeMetadata: { pageIdentifier: 'hotel-regim' } },
      { path: "admin-airbnb", element: <Navigate to="/servicii/administrare-regim-hotelier" replace />, routeMetadata: { pageIdentifier: 'admin-airbnb-old' } },
      { path: "termeni-si-conditii", element: <TermsAndConditionsPage />, routeMetadata: { pageIdentifier: 'terms-conditions' } },
      { path: "politica-confidentialitate", element: <PrivacyPolicyPage />, routeMetadata: { pageIdentifier: 'privacy-policy' } },
      { path: "politica-cookies", element: <CookiesPage />, routeMetadata: { pageIdentifier: 'cookies' } },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

const createRouter = (url: string) =>
  import.meta.env.SSR
    ? createMemoryRouter(routes, { basename: import.meta.env.BASE_NAME, initialEntries: [url] })
    : createBrowserRouter(routes, { basename: import.meta.env.BASE_NAME });

export default function AppRouter({ url }: { url: string }) {
  // Creat în componentă, nu la nivel de modul: pe server fiecare cerere are routerul ei.
  const [router] = useState(() => createRouter(url));

  return (
    <MemberProvider>
      <RouterProvider router={router} />
    </MemberProvider>
  );
}
