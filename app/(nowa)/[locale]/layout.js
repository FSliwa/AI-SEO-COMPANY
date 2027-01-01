import '../nowa.css';
import '@/app/wejscia.css';
import '@/components/nowa/zgody.css';
import '../../skala.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Montserrat } from 'next/font/google';
import { routing } from '@/i18n/routing';
import SkryptyGoogle from '@/components/uklad/SkryptyGoogle';
import CookiesBanner from '@/components/CookiesBanner';
import AnalyticsEvents from '@/components/AnalyticsEvents';
import AttributionCapture from '@/components/AttributionCapture';
import WebVitals from '@/components/WebVitals';
import NewsletterPopupLoader from '@/components/NewsletterPopupLoader';
import Typografia from '@/components/Typografia';
import Wejscia from '@/components/Wejscia';

// Nowa strona (30.12.2026): osobny główny układ, żeby stare arkusze (app/[locale]/layout.js) w ogóle tu nie trafiały.
// Zasady wyglądu: DESIGN-NOWA.md. Przejście między starym a nowym układem to pełne wczytanie strony.
const montserrat = Montserrat({ subsets: ['latin', 'latin-ext'], variable: '--font-montserrat', display: 'swap' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const revalidate = 3600;
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#111111' };
import { NowyUkladProvider } from '@/components/nowa/Lacze';
export { metadaneUkladu as generateMetadata } from '@/lib/uklad';

export default async function UkladNowy({ children, params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <html lang={locale} className={montserrat.variable}>
      <head>
        <SkryptyGoogle locale={locale} />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Typografia />
          <Wejscia />
          <CookiesBanner />
          <NowyUkladProvider>{children}</NowyUkladProvider>
          <AnalyticsEvents />
          <WebVitals />
          <AttributionCapture />
          <NewsletterPopupLoader />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
