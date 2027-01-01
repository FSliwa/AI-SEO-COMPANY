'use client';

// Formularz kontaktowy nowej strony. Logika, walidacja, wysyłka, atrybucja, zgody i konwersje przeniesione
// słowo w słowo z components/Contact.jsx. Nowe jest tylko to, że potwierdzenie zastępuje pola w arkuszu.
import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { zachowaniePrzewijania } from '@/lib/ruch';
import { useTranslations, useLocale } from 'next-intl';
import { tr } from '@/lib/shellDe';
import { Link } from './Lacze';
import { SIEDZIBA, adresLinia } from '@/lib/firma';
import { track, pageType, PRESELECT_PLAN_EVENT } from '@/lib/track';
import { readAttribution, consentMarketing, SKAD_O_NAS_WIESZ } from '@/lib/attribution';
import { ENTRY_OFFER, ENTRY_OFFER_PRICE_PLN } from '@/lib/nowa/ofertaWejsciowa';
import { bezLamania } from '@/lib/nowa/bezLamania';
import Guzik from './Guzik';
import Ikona from './Ikony';

// Wartość zdarzenia generate_lead w GA4: miesięczna wartość pakietu netto
// w PLN, tak jak w cenniku PL. Wcześniej szły tu kwoty w USD przeliczone
// z cen EN, więc raporty GA4 mieszały waluty z resztą konta (PLN).
// Konwersja Google Ads ma stałą wartość ustawioną po stronie Ads.
const LEAD_VALUE_PLN = {
  standard: 1900,
  premium: 2500,
  booster: 2500,
  custom: 2500,
  // Oferta wejsciowa (components/EntryOffer.jsx): wartosc = cena audytu,
  // nie pierwsza faktura abonamentu.
  audyt: ENTRY_OFFER_PRICE_PLN,
  // Audyt widocznosci w AI (decyzja D6, 29.10.2026).
  'audyt-ai': 990,
  // Audyt SEO jako osobna usługa, cena od (lib/narzedziaLiczby.js).
  'audyt-seo': 1490,
};
const DEFAULT_LEAD_VALUE_PLN = 1900;

// Kliknięcia w telefon i e-mail mierzy components/AnalyticsEvents.jsx (jeden
// nasłuch dla całej strony), tu zostają tylko zdarzenia samego formularza.

// false w SSR i podczas hydratacji, true po niej - bez setState w efekcie.
const noopSubscribe = () => () => {};

// Narzędzia podają pakiet nazwą, a lista niżej ma identyfikatory (z nazwą lista zostawała pusta).
const PAKIET_Z_NAZWY = { 'Booster Pack': 'booster', Standard: 'standard', 'Audyt widocznosci w AI': 'audyt-ai', 'Audyt SEO': 'audyt-seo' };

// Dopisek przy etykiecie pola nieobowiązkowego: placeholder znika po wpisaniu pierwszego znaku, etykieta zostaje.
const OPCJONALNIE = { pl: '(opcjonalnie)', en: '(optional)', de: '(optional)' };

export default function KontaktFormularz() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  // „Wysłane ✓” na przycisku znika, gdy ktoś zaczyna pisać od nowa; komunikat nad polami zostaje do następnej wysyłki.
  const [przyciskWyslane, setPrzyciskWyslane] = useState(false);
  const [service, setService] = useState('');
  // Pakiet przyszedł z przycisku (cennik, strona usługi): pokazujemy go nad polami, zamiast otwierać listę niżej.
  const [zPrzycisku, setZPrzycisku] = useState(false);
  // 19.11.2026 (analiza konwersji: 19 wejść do kontaktu -> 2 starty formularza): pola opcjonalne
  // (pakiet, „Skąd o nas wiesz?”) zwinięte w <details>. Zostają w DOM i w wysyłce; pakiet z cennika
  // widać nad polami (1.01.2027), a „Zmień” otwiera tę listę.
  const [dodatkoweOtwarte, setDodatkoweOtwarte] = useState(false);
  // Bledy walidacji per pole (klucz = id pola). 05.10.2026: jedyna informacja
  // o bledzie byl natywny dymek przegladarki - po zniknieciu dymka pola nie
  // mialy aria-invalid, aria-describedby, tekstu ani ramki bledu (audyt E5-13:
  // ariaInvalid null, ramka pustego #email bez zmian rgba(15, 23, 42, 0.08)).
  const [bledy, setBledy] = useState({});
  // Znacznik czasu montażu formularza - zapas, gdy przeglądarka nie ma
  // performance.now(). Zgłoszenie wysłane w mniej niż 3 s to bot.
  const [openedAt] = useState(() => Date.now());
  // Do hydratacji formularz nie ma handlera onSubmit: kliknięcie wysłałoby go
  // natywnie (imię i e-mail w adresie strony), a lead by przepadł. Przycisk
  // odblokowuje się dopiero, gdy React przejmie formularz.
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const lang = useLocale();
  const t = useTranslations('contact');
  // Nowe krótkie teksty w trzech językach (tr() dla DE bierze tłumaczenie z angielskiego słownika).
  const t3 = (pl, en, de) => (lang === 'de' ? de : lang === 'pl' ? pl : en);

  // Komunikat po wysłaniu stoi nad polami, a przycisk pod nimi: na telefonie 390×844 lądował
  // ok. 500 px nad ekranem i wyglądało to na brak reakcji. Przewijamy do niego.
  const komunikatRef = useRef(null);
  const sukcesRef = useRef(null);
  useEffect(() => {
    // Fokus na potwierdzeniu: przycisk był zablokowany na czas wysyłki, więc fokus zostałby na <body>.
    if (formSubmitted) sukcesRef.current?.focus({ preventScroll: true });
    if (formSubmitted || errorMessage) {
      komunikatRef.current?.scrollIntoView({ block: 'center', behavior: zachowaniePrzewijania() });
    }
  }, [formSubmitted, errorMessage]);

  // Przyciski „Wybierz" w cenniku prowadzą kotwicą do formularza; wcześniej
  // wybrany pakiet ginął po drodze i użytkownik musiał wskazać go drugi raz.
  // Zdarzenie pricing_plan_click wysyła AnalyticsEvents, tu tylko odbiór.
  useEffect(() => {
    const onPreselect = (e) => { if (e && e.detail) { setService(PAKIET_Z_NAZWY[e.detail] ?? e.detail); setZPrzycisku(true); } };
    window.addEventListener(PRESELECT_PLAN_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_PLAN_EVENT, onPreselect);
  }, []);

  // Native constraint-validation bubbles follow the browser UI language, not the
  // page, so a Polish browser showed "Wypełnij to pole" on the English form.
  // Supplying our own message per locale overrides that.
  const validationMessages = {
    required: tr(lang, 'Wypełnij to pole.', 'Please fill in this field.'),
    email: tr(lang, 'Podaj poprawny adres e-mail.', 'Please enter a valid email address.'),
    select: tr(lang, 'Wybierz jedną z opcji.', 'Please select one of the options.')
  };

  const handleInvalid = (e) => {
    const el = e.target;
    // Bez dymka przeglądarki: zasłaniał ten sam tekst pod polem (24.12.2026). Fokus na pierwsze błędne pole ustawiamy sami.
    e.preventDefault();
    if (el === el.form?.querySelector(':invalid')) {
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: 'center', behavior: zachowaniePrzewijania() });
    }
    if (el.validity.typeMismatch) el.setCustomValidity(validationMessages.email);
    else if (el.tagName === 'SELECT') el.setCustomValidity(validationMessages.select);
    else el.setCustomValidity(validationMessages.required);
    // Zdarzenie invalid odpala sie dla KAZDEGO blednego pola naraz (zmierzone:
    // name i email przy pustym formularzu), wiec tekst trafia pod kazde z nich.
    const idPola = el.id;
    if (idPola) {
      const komunikat = el.validationMessage;
      setBledy((b) => (b[idPola] === komunikat ? b : { ...b, [idPola]: komunikat }));
    }
    // Które pole zatrzymuje wysyłkę - diagnostyka tarcia na stronie docelowej.
    track('form_validation_error', {
      field: el.id || el.name || el.tagName.toLowerCase(),
      reason: el.validity.typeMismatch ? 'type_mismatch' : 'required',
    });
  };

  // Clear the override so the field can validate normally on the next attempt.
  // 05.10.2026: przy wpisywaniu znika tez tekst i ramka bledu pola; kolejna
  // nieudana proba wyslania pokaze je od nowa (handleInvalid).
  const handleInput = (e) => {
    e.target.setCustomValidity('');
    const idPola = e.target.id;
    setBledy((b) => {
      if (!b[idPola]) return b;
      const reszta = { ...b };
      delete reszta[idPola];
      return reszta;
    });
  };

  // Klawiatura telefonu: klawisz „Dalej” (Enter) przenosi do następnego pola, zamiast wysyłać niepełny formularz
  // i pokazywać błędy pól, do których użytkownik jeszcze nie doszedł. Na komputerze Enter wysyła formularz jak dotąd,
  // chyba że następne pole wymagane jest jeszcze puste albo błędne: wtedy kursor przechodzi do niego.
  const enterDalej = (e, nazwaNastepnego) => {
    if (e.key !== 'Enter' || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent?.isComposing) return;
    const nastepne = e.currentTarget.form?.elements?.namedItem(nazwaNastepnego);
    if (!nastepne || typeof nastepne.focus !== 'function') return;
    const dotyk = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    if (!dotyk && nastepne.validity?.valid) return;
    e.preventDefault();
    nastepne.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Submit odpala sie tylko dla poprawnego formularza - stare bledy pol nie
    // moga zostac na ekranie (05.10.2026).
    setBledy({});
    setIsSubmitting(true);
    setErrorMessage('');
    setFormSubmitted(false);
    setPrzyciskWyslane(false);

    try {
      const formData = new FormData(e.target);
      // lead_id spina trzy miejsca: mail Resend, konwersję w Google Ads
      // (transaction_id) i przyszły import konwersji offline po gclid.
      const leadId = (typeof crypto !== 'undefined' && crypto.randomUUID)
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      const attribution = readAttribution();
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        service: formData.get('service'),
        message: formData.get('message'),
        adres_strony: formData.get('adres_strony') || '',
        // Honeypot: pole niewidoczne dla ludzi; boty wypełniają wszystko.
        website: formData.get('website'),
        lead_id: leadId,
        submitted_at: new Date().toISOString(),
        // Czas od wejścia na stronę, nie od hydratacji: na wolnym telefonie
        // człowiek zdąży wypełnić formularz, zanim React go przejmie, i liczony
        // od montażu wynik „< 3 s” odrzucał go jako bota.
        ...(lang === 'de' ? { lang: 'de' } : {}),
        elapsed_ms: (typeof performance !== 'undefined' && typeof performance.now === 'function')
          ? Math.round(performance.now())
          : Date.now() - openedAt,
        page_path: window.location.pathname,
        gclid: attribution.gclid || '',
        gbraid: attribution.gbraid || '',
        wbraid: attribution.wbraid || '',
        utm_source: attribution.utm_source || '',
        utm_medium: attribution.utm_medium || '',
        utm_campaign: attribution.utm_campaign || '',
        utm_term: attribution.utm_term || '',
        utm_content: attribution.utm_content || '',
        landing_path: attribution.landing_path || '',
        first_seen: attribution.first_seen || '',
        consent_marketing: consentMarketing(),
        // 5.11.2026 (ATR v2.2, PLAN-v2 9.3): domena odsyłacza z pierwszej odsłony
        // sesji i deklaracja „Skąd o nas wiesz?”. landing_page_type, page_type
        // i kanal liczy route.js (jednakowo dla każdego nadawcy).
        first_referrer_host: attribution.first_referrer_host || '',
        skad_o_nas_wiesz: formData.get('skad_o_nas_wiesz') || '',
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || (lang === 'de' ? 'Beim Senden ist ein Fehler aufgetreten.' : 'Wystąpił błąd podczas wysyłania.'));
      }

      setFormSubmitted(true);
      setPrzyciskWyslane(true);

      // Zgłoszenie odrzucone po cichu (honeypot / za szybkie): bot widzi
      // „sukces”, ale konwersji w Google Ads nie ma - inaczej pierwszy bot
      // byłby pierwszą konwersją główną w koncie.
      if (result && result.rejected) {
        track('form_rejected', { reason: result.reason || 'spam' });
        e.target.reset();
        setService('');
        return;
      }

      // GA4 Event Tracking + Google Consent Mode v2:
      // Zahaszowany adres e-mail (user_data, konwersje rozszerzone) przekazujemy WYŁĄCZNIE
      // po wyrażeniu zgody marketingowej w każdym języku (Art. 6 ust. 1 lit. a RODO, Art. 399 PKE, § 25 TDDDG).
      if (typeof window !== 'undefined' && typeof window.gtag === 'function' && (lang !== 'de' || consentMarketing() === 'granted')) {
        if (consentMarketing() === 'granted') {
          window.gtag('set', 'user_data', { email: data.email });
        }

        // Zalecane parametry GA4 dla generate_lead (currency + value) - dzięki
        // nim import do Google Ads może licytować pod wartość, nie pod sztukę.
        window.gtag('event', 'generate_lead', {
          transaction_id: leadId,
          lead_source: 'contact_form',
          event_category: 'Contact',
          event_label: data.service || 'General Lead',
          plan: data.service || 'none',
          currency: 'PLN',
          value: LEAD_VALUE_PLN[data.service] ?? DEFAULT_LEAD_VALUE_PLN,
          page_type: pageType(window.location.pathname),
          ...(window.__aiscInternal ? { traffic_type: 'internal' } : {}),
        });

        // Tagowa konwersja Google Ads - główna akcja „Formularz kontaktowy (tag)”
        // (utworzona 21.09.2026, stała wartość 1 000 zł ustawiona po stronie Ads,
        // więc nie wysyłamy value/currency). Tag liczy się także przy odmowie
        // zgody w Consent Mode (modelowanie) i korzysta z user_data powyżej,
        // czego import generate_lead z GA4 nie gwarantuje. Etykieta nie jest
        // sekretem (siedzi w HTML każdej strony), stąd wartość domyślna w kodzie.
        const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || 'AW-18426058950';
        const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || 'iNguCJLcr4AdEMaxndJE';
        // window.__aiscTracking === false poza domeną produkcyjną (layout.js),
        // a window.__aiscInternal === true na przeglądarkach właściciela (?internal=1):
        // podglądy Vercel, localhost i testy własne nie mogą dopisywać konwersji do konta Ads.
        if (adsId && adsLabel && window.__aiscTracking !== false && !window.__aiscInternal) {
          window.gtag('event', 'conversion', {
            send_to: `${adsId}/${adsLabel}`,
            // Deduplikacja i klucz do późniejszej korekty/kwalifikacji leada.
            transaction_id: leadId,
          });
        }
      }

      e.target.reset(); // Clear the form
      setService('');
    } catch (err) {
      // Zerwane połączenie: przeglądarka daje komunikat po angielsku („Failed to fetch”), a klient ma wiedzieć, co dalej.
      const brakPolaczenia = err instanceof TypeError || err instanceof SyntaxError;
      setErrorMessage(brakPolaczenia
        ? tr(lang, 'Nie udało się połączyć z serwerem. Spróbuj ponownie albo zadzwoń: 518 815 055.', 'Could not reach the server. Try again or call +48 518 815 055.')
        : `${tr(lang, 'Wystąpił błąd: ', 'An error occurred: ')} ${err.message}`);
      // Pomiar rozszerzony GA4 liczy form_submit przed odpowiedzią API, więc bez
      // tego zdarzenia awaria wysyłki wygląda w raportach jak porzucenie formularza.
      track('form_error', {
        error_message: String((err && err.message) || err).slice(0, 100),
        plan: service || 'none',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const PAKIETY = [
    ['standard', tr(lang, 'SEO Standard (1 900 zł netto/mies.)', 'SEO Standard (€450 net/mo)')],
    ['premium', tr(lang, 'SEO Premium (2 500 zł netto/mies.)', 'SEO Premium (€590 net/mo)')],
    ['booster', tr(lang, 'Booster Pack (2 500 zł netto - Strona za 0 zł)', 'Booster Pack (€590 net - Free Website)')],
    ['custom', tr(lang, 'Indywidualny zakres działania', 'Custom Project')],
    ['audyt-seo', t3('Audyt SEO (od 1 490 zł netto)', 'SEO audit (from €350 net)', 'SEO Audit (ab 350 € netto)')],
    ['audyt-ai', tr(lang, 'Audyt widoczności w AI (990 zł netto)', 'AI visibility audit (€235 net)')],
    ['przeglad-agencji', tr(lang, 'Bezpłatny przegląd po poprzedniej agencji (30 min)', 'Free review after your previous agency (30 min)')],
    ...(ENTRY_OFFER === 'audyt' && lang !== 'de' ? [['audyt', lang === 'pl' ? `Audyt SEO (${ENTRY_OFFER_PRICE_PLN.toLocaleString('pl-PL')} zł netto, odliczany od abonamentu)` : `SEO audit (PLN ${ENTRY_OFFER_PRICE_PLN.toLocaleString('pl-PL')} net, deducted from subscription)`]] : []),
  ];
  const wybranyPakiet = zPrzycisku ? PAKIETY.find(([id]) => id === service)?.[1] : undefined;
  const zmienPakiet = () => {
    flushSync(() => setDodatkoweOtwarte(true));
    document.getElementById('service')?.focus();
  };

  // Po potwierdzeniu można napisać jeszcze raz (w starej sekcji pola były cały czas pod komunikatem).
  const formularzRef = useRef(null);
  const jeszczeRaz = () => {
    flushSync(() => { setFormSubmitted(false); setPrzyciskWyslane(false); });
    formularzRef.current?.elements.namedItem('name')?.focus();
  };

  return (
            <form ref={formularzRef} className="nk-formularz" method="post" onSubmit={handleSubmit} onInput={() => setPrzyciskWyslane(false)}>
            {/* Obietnica nad polami (ta sama, którą dają reklamy i zdanie pod przyciskiem). */}
            {!formSubmitted && (
              <p className="nk-obietnica">
                {t3(
                  'Bez handlowca - odpowiada specjalista SEO w\u00A024\u00A0h, 7 dni w tygodniu\u00A0· bezpłatna wycena',
                  'No sales rep - an SEO specialist replies within 24\u00A0h, 7 days a week\u00A0· free quote',
                  'Ohne Vertrieb - ein SEO-Spezialist antwortet in 24\u00A0Std. an 7 Tagen die Woche\u00A0· kostenloses Angebot'
                )}
              </p>
            )}
            {/* Kontenery z role są w DOM stale: region live wstawiony razem z treścią bywa nieogłoszony. */}
            <div ref={komunikatRef} className="nk-komunikaty">
              <div role="status" aria-live="polite">
                {formSubmitted && (
                  <div ref={sukcesRef} tabIndex={-1} className="nk-sukces">
                    <span className="nk-sukces-znak" aria-hidden="true"><Ikona nazwa="ptaszek" /></span>
                    <p>{tr(lang, 'Dziękujemy! Twoje zapytanie zostało wysłane. Odpowiemy w ciągu 24 h, 7 dni w tygodniu, zwykle szybciej.', 'Thank you! Your request has been received. We reply within 24 h, 7 days a week, usually sooner.')}</p>
                  </div>
                )}
              </div>
              {formSubmitted && (
                <button type="button" className="odnosnik nk-jeszcze" onClick={jeszczeRaz}>
                  {t3('Wyślij kolejne zapytanie', 'Send another enquiry', 'Weitere Anfrage senden')}
                </button>
              )}
              <div role="alert">
                {errorMessage && <p className="nk-awaria">{errorMessage}</p>}
              </div>
            </div>

            {/* Pola zostają w DOM także po wysłaniu (tylko ukryte). */}
            <div className="nk-pola" hidden={formSubmitted}>
            {/* Region live stoi w DOM stale, żeby czytnik ogłosił pakiet wybrany w cenniku. */}
            <div className="nk-pakiet" role="status" aria-live="polite">
              {wybranyPakiet && (
                <>
                  <p><span>{t3('W zapytaniu', 'In your enquiry', 'In Ihrer Anfrage')}</span> <b>{wybranyPakiet}</b></p>
                  <button type="button" className="odnosnik" onClick={zmienPakiet}>{t3('Zmień', 'Change', 'Ändern')}</button>
                </>
              )}
            </div>
            {/* Pola wymagane (05.10.2026): autoComplete name/email, bo brakowalo go
                na 51 z 51 stron z formularzem (WCAG 1.3.5). Tekst bledu pod polem
                istnieje tylko po nieudanej probie wyslania i jest powiazany
                przez aria-describedby; bez role="alert" - dwa alerty naraz plus
                natywny dymek dublowalyby ogloszenie, opis czyta sie przy
                skupieniu pola. */}
            <div className="nk-pole">
              <label className="nk-etykieta" htmlFor="name">{t('nameLabel')}</label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                autoCapitalize="words"
                spellCheck={false}
                enterKeyHint="next"
                onKeyDown={(e) => enterDalej(e, 'email')}
                className="nk-wpis"
                placeholder={tr(lang, 'Jan Kowalski', 'John Smith')}
                required
                aria-invalid={bledy.name ? 'true' : undefined}
                aria-describedby={bledy.name ? 'name-blad' : undefined}
                onInvalid={handleInvalid}
                onInput={handleInput}
              />
              {bledy.name && (
                <p id="name-blad" className="nk-blad">{bledy.name}</p>
              )}
            </div>

            <div className="nk-pole">
              <label className="nk-etykieta" htmlFor="email">{t('emailLabel')}</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="next"
                onKeyDown={(e) => enterDalej(e, 'adres_strony')}
                className="nk-wpis"
                placeholder={tr(lang, 'jan@firma.pl', 'john@company.com')}
                required
                aria-invalid={bledy.email ? 'true' : undefined}
                aria-describedby={bledy.email ? 'email-blad' : undefined}
                onInvalid={handleInvalid}
                onInput={handleInput}
              />
              {bledy.email && (
                <p id="email-blad" className="nk-blad">{bledy.email}</p>
              )}
            </div>

            {/* Bez adresu nie da się przygotować wyceny, którą obiecuje formularz. Pole nieobowiązkowe i bez sprawdzania zapisu. */}
            <div className="nk-pole">
              <label className="nk-etykieta" htmlFor="adres_strony">{t3('Adres Twojej strony', 'Your website address', 'Adresse Ihrer Website')} <span className="nk-opcja">{OPCJONALNIE[lang] || OPCJONALNIE.en}</span></label>
              <input
                type="text"
                id="adres_strony"
                name="adres_strony"
                autoComplete="url"
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                maxLength={200}
                enterKeyHint="next"
                onKeyDown={(e) => enterDalej(e, 'message')}
                className="nk-wpis"
                placeholder={t3('np. twojafirma.pl', 'e.g. yourcompany.com', 'z. B. ihrefirma.de')}
              />
            </div>

            <div className="nk-pole">
              <label className="nk-etykieta" htmlFor="message">{t('msgLabel')} <span className="nk-opcja">{OPCJONALNIE[lang] || OPCJONALNIE.en}</span></label>
              <textarea 
                id="message" 
                name="message" 
                className="nk-wpis" 
                rows="3" 
                placeholder={t3('Np. cele, miasto i termin...', 'E.g. goals, city and timeline...', 'Z. B. Ziele, Stadt und Zeitrahmen...')}
                onInvalid={handleInvalid}
                onInput={handleInput}
              ></textarea>
            </div>

            <details
              className="nk-wiecej"
              open={dodatkoweOtwarte}
              onToggle={(e) => setDodatkoweOtwarte(e.currentTarget.open)}
            >
              <summary>
                <span>{t3('Pakiet i źródło (opcjonalnie)', 'Plan and source (optional)', 'Paket und Quelle (optional)')}</span>
                <span className="nk-plus"><Ikona nazwa="plus" /></span>
              </summary>
              <div className="nk-wiecej-pola">
                <div className="nk-pole">
                  <label className="nk-etykieta" htmlFor="service">{t('serviceLabel')}</label>
                  <select id="service" name="service" className="nk-wpis nk-wybor" value={service} onInvalid={handleInvalid} onInput={handleInput} onChange={(e) => { setService(e.target.value); if (e.target.value) track('select_plan', { plan: e.target.value }); }}>
                    <option value="">{tr(lang, 'Wybierz pakiet (opcjonalnie)', 'Select plan (optional)')}</option>
                    {PAKIETY.map(([id, nazwa]) => <option key={id} value={id}>{nazwa}</option>)}
                  </select>
                </div>

                {/* 5.11.2026 (ATR v2.2, PLAN-v2 9.3): opcjonalna deklaracja źródła
                    obok kanału technicznego (ścieżka ChatGPT → Mapy → wizytówka
                    technicznie daje „Profil Firmy”). Bez danych osobowych; do
                    arkusza idzie kod z lib/attribution.js (kolumna skad_o_nas_wiesz). */}
                <div className="nk-pole">
                  <label className="nk-etykieta" htmlFor="skad_o_nas_wiesz">{tr(lang, 'Skąd o nas wiesz? (opcjonalnie)', 'How did you hear about us? (optional)')}</label>
                  <select id="skad_o_nas_wiesz" name="skad_o_nas_wiesz" className="nk-wpis nk-wybor" defaultValue="">
                    <option value="">{tr(lang, 'Wybierz (opcjonalnie)', 'Select (optional)')}</option>
                    {SKAD_O_NAS_WIESZ.map((o) => (
                      <option key={o.kod} value={o.kod}>{tr(lang, o.pl, o.en)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </details>

            {/* Honeypot antyspamowy: pole poza ekranem, bez etykiety, ukryte
                przed czytnikami; route.js odrzuca zgłoszenia z wypełnionym
                „website”. Autouzupełnianie wyłączone, żeby przeglądarka nie
                wpisała tu niczego prawdziwemu użytkownikowi. */}
            <div aria-hidden="true" className="nk-pulapka">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            {/* Art. 13 GDPR information duty: the form collects personal data,
                so the notice has to appear where the data is entered, not only
                in a policy the user may never open. */}
            {/* Najważniejsze zdania stoją od razu, pełna informacja (art. 13 RODO) bez zmian w rozwinięciu. Cały tekst jest w HTML. */}
            <div className="nk-rodo">
              <p>
                {t3(
                  'Administratorem Twoich danych jest AI SIGNALS COMPANY Prosta Spółka Akcyjna. Używamy ich, żeby odpowiedzieć na zapytanie, przygotować ofertę i mierzyć skuteczność reklam. Masz prawo dostępu do danych, ich usunięcia i sprzeciwu.',
                  'The controller of your data is AI SIGNALS COMPANY Prosta Spółka Akcyjna. We use it to answer your enquiry, prepare an offer and measure ad performance. You have the right to access and erase your data, and to object.',
                  'Verantwortlich für Ihre Daten ist AI SIGNALS COMPANY Prosta Spółka Akcyjna. Wir nutzen sie, um Ihre Anfrage zu beantworten, ein Angebot vorzubereiten und, mit Ihrer Einwilligung, die Wirkung von Werbung zu messen. Sie haben das Recht auf Auskunft, Löschung und Widerspruch.'
                )}
              </p>
              <details>
                <summary>{t3('Pełna informacja o danych', 'Full data notice', 'Vollständiger Datenschutzhinweis')}</summary>
                <p>
                  {lang === 'pl' ? (
                    <>
                      Administratorem Twoich danych jest AI SIGNALS COMPANY Prosta Spółka Akcyjna (marka AI SEO COMPANY), {bezLamania(adresLinia(SIEDZIBA, 'pl'))}.
                      Dane z formularza przetwarzamy, żeby odpowiedzieć na zapytanie i przygotować ofertę. Wysyłamy je e-mailem do naszego zespołu (dostawca poczty: Resend) i zapisujemy w arkuszu Google.
                      Po wysłaniu formularza przeglądarka przekazuje Google zdarzenie zapytania z zahaszowanym adresem e-mail, żeby mierzyć skuteczność reklam.
                      Przysługuje Ci dostęp do danych, ich sprostowanie, usunięcie oraz sprzeciw wobec przetwarzania.
                      Szczegóły znajdziesz w <Link href="/cookies">polityce prywatności</Link>.
                    </>
                  ) : lang === 'de' ? (
                    <>
                      Verantwortlich für Ihre Daten ist AI SIGNALS COMPANY Prosta Spółka Akcyjna (Marke: AI SEO COMPANY), {bezLamania(adresLinia(SIEDZIBA, 'de'))}, Polen.
                      Wir verarbeiten die Formulardaten, um Ihre Anfrage zu beantworten und ein Angebot vorzubereiten. Wir senden sie per E-Mail an unser Team (E-Mail-Dienstleister: Resend) und speichern sie in einer Google-Tabelle.
                      Nur wenn Sie im Cookie-Banner der Marketing-Einwilligung zugestimmt haben, übermittelt Ihr Browser nach dem Absenden an Google ein Anfrage-Ereignis mit gehashter E-Mail-Adresse, um die Wirkung von Werbung zu messen.
                      Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten sowie auf Widerspruch gegen die Verarbeitung.
                      Einzelheiten finden Sie in der <Link href="/cookies">Datenschutzerklärung</Link>.
                    </>
                  ) : (
                    <>
                      The controller of your data is AI SIGNALS COMPANY Prosta Spółka Akcyjna (brand: AI SEO COMPANY), {bezLamania(SIEDZIBA.ulica)}, {bezLamania(SIEDZIBA.kod)} Warsaw, Poland.
                      We process the form data to answer your enquiry and prepare an offer. We send it by e-mail to our team (e-mail provider: Resend) and store it in a Google spreadsheet.
                      After you submit the form, your browser passes Google an enquiry event with your hashed e-mail address, to measure ad performance.
                      You have the right to access, rectify and erase your data, and to object to processing.
                      Details are in our <Link href="/cookies">privacy policy</Link>.
                    </>
                  )}
                </p>
              </details>
            </div>

            <Guzik as="button" type="submit" className="nk-wyslij" ikona={isSubmitting ? 'pierscien' : przyciskWyslane ? 'ptaszek' : 'sluchawka'} aria-busy={isSubmitting || undefined} disabled={isSubmitting || !hydrated}>
              {isSubmitting ? t3('Wysyłam…', 'Sending…', 'Wird gesendet…') : przyciskWyslane ? t3('Wysłane ✓', 'Sent ✓', 'Gesendet ✓') : t('btnSend').replace(/\s*→$/, '')}
            </Guzik>
            {/* „Co dalej” pod przyciskiem - to samo zdanie, które obiecują
                nagłówki reklam („Bezpłatna wycena w 24 h”, „bez handlowca”). */}
            <p className="nk-potem">
              {tr(lang, 'Odpowiadamy w 24 h, 7 dni w tygodniu. Bez handlowca - odpisuje osoba, która robi SEO.', 'We reply within 24 h, 7 days a week. No sales rep - you hear from the person doing the SEO.')}
            </p>
            </div>
            </form>
  );
}
