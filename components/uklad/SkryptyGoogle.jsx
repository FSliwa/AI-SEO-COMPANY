import Script from 'next/script';
import { GA4_ADS_ID, GOOGLE_ADS_ID, localizedJsonLd } from '@/lib/uklad';

// Dane strukturalne firmy, zgoda (Consent Mode v2) i znacznik Google. Wspólne dla obu głównych układów.
export default function SkryptyGoogle({ locale }) {
  return (
    <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localizedJsonLd(locale)) }}
        />
        {/* Consent Mode v2 defaults. This must execute before the gtag library
            loads, otherwise Analytics writes _ga cookies on first paint -
            before the banner has been answered, which art. 173 of the Polish
            electronic communications law does not allow. The banner calls
            gtag('consent','update',…) once the user decides. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            /* RODO obowiązuje terytorialnie, więc blankietowe „denied" kosztowało
               pomiar konwersji wszędzie tam, gdzie nie jest wymagane. EOG + UK +
               Szwajcaria zachowują restrykcyjny domyślny stan i czekają na baner;
               pozostałe regiony startują z granted. */
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              functionality_storage: 'granted',
              security_storage: 'granted',
              wait_for_update: 500,
              region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','IS','GB','CH']
            });
            gtag('consent', 'default', {
              ad_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
              analytics_storage: 'granted',
              functionality_storage: 'granted',
              security_storage: 'granted'
            });
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WVVRW8FP30"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            /* Tylko domena produkcyjna. Podglądy *.vercel.app wysyłały dane do
               produkcyjnego Ads i GA4 (Tag diagnostics, 24.09.2026), a localhost
               mógłby dopisać konwersję testową do konta. Bez config zdarzenia
               nie mają celu; konwersję Ads osobno blokuje flaga w Contact.jsx. */
            window.__aiscTracking = /^(www\\.)?ai-seo-company\\.pl$/.test(location.hostname);
            try {
              var _q = new URLSearchParams(location.search);
              if (_q.get('internal') === '1') localStorage.setItem('aisc_internal', '1');
              else if (_q.get('internal') === '0') localStorage.removeItem('aisc_internal');
            } catch (e) {}
            var __aiscInternal = false;
            try { __aiscInternal = localStorage.getItem('aisc_internal') === '1'; } catch (e) {}
            window.__aiscInternal = __aiscInternal;
            if (window.__aiscTracking) {
              var __gaCfg = __aiscInternal ? { traffic_type: 'internal' } : {};
              var __adsCfg = { allow_enhanced_conversions: true };
              /* Osobisty link z follow-upu prospektingu (/r/<kod> -> audyt z ?url=<domena firmy>&r=<kod>):
                 do Google nie idzie ani kod, ani domena firmy. Znacznik ustawia lib/narzedzia/linkOsobisty.js. */
              try {
                var __loc = new URL(location.href);
                if (window.__aiscLinkOsobisty || __loc.searchParams.has('r')) {
                  __loc.searchParams.delete('r');
                  __loc.searchParams.delete('url');
                  __gaCfg.page_location = __adsCfg.page_location = __loc.toString();
                }
              } catch (e) {}
              /* Pierwsze page_view wysyłamy sami, z typem strony (gtag('set') nie przekazuje własnych
                 parametrów do automatycznego page_view; sprawdzone na żądaniach /g/collect 23.12.2026). */
              __gaCfg.send_page_view = false;
              gtag('config', 'G-WVVRW8FP30', __gaCfg);
              gtag('config', '${GA4_ADS_ID}', __gaCfg);
              var __pv = { send_to: ['G-WVVRW8FP30', '${GA4_ADS_ID}'] };
              if (window.__aiscPageType) __pv.page_type = window.__aiscPageType;
              if (__aiscInternal) __pv.traffic_type = 'internal';
              gtag('event', 'page_view', __pv);
              if (!__aiscInternal) {
                gtag('config', '${GOOGLE_ADS_ID}', __adsCfg);
              }
            }
          `}
        </Script>
    </>
  );
}
