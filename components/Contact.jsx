'use client';

import Image from 'next/image';
import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { zachowaniePrzewijania } from '@/lib/ruch';
import { useTranslations, useLocale } from 'next-intl';
import { tr } from '@/lib/shellDe';
import { Reveal, RevealStagger, RevealItem } from './ScrollReveal';
import Dwuton from './Dwuton';
import { Link } from '@/i18n/routing';
import { sectionId } from '@/lib/anchors';
import { GODZINY_TEKST } from '@/lib/godziny';
import { BIURO, SIEDZIBA, ETYKIETY, adresLinia } from '@/lib/firma';
import { track, pageType, PRESELECT_PLAN_EVENT } from '@/lib/track';
import { ENTRY_OFFER, ENTRY_OFFER_PRICE_PLN } from '@/components/EntryOffer';
import { readAttribution, consentMarketing, SKAD_O_NAS_WIESZ } from '@/lib/attribution';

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
};
const DEFAULT_LEAD_VALUE_PLN = 1900;

// Tekst bledu pod polem (05.10.2026; 25.12.2026 kolor z palety: #B3261E zamiast #B42318): kontrast 6,5:1 na
// bialym tle karty formularza i ok. 6:1 na tle pola #FDF3EE (prog 4,5:1). Ramka
// w tym samym kolorze jest inline, bo regula .form-input:focus (globals.css)
// ma te sama specyficznosc co selektor [aria-invalid] i zostawialaby skupione
// bledne pole w kolorze rgb(24, 95, 165) zamiast koloru bledu.
const KOLOR_BLEDU = '#B3261E';
const STYL_POLA_Z_BLEDEM = { borderColor: KOLOR_BLEDU };
const STYL_TEKSTU_BLEDU = { color: KOLOR_BLEDU, fontSize: '0.875rem', lineHeight: 1.4, margin: '0.375rem 0 0' };

// Kliknięcia w telefon i e-mail mierzy components/AnalyticsEvents.jsx (jeden
// nasłuch dla całej strony), tu zostają tylko zdarzenia samego formularza.

// false w SSR i podczas hydratacji, true po niej - bez setState w efekcie.
const noopSubscribe = () => () => {};

// Dopisek przy etykiecie pola nieobowiązkowego: placeholder znika po wpisaniu pierwszego znaku, etykieta zostaje.
const OPCJONALNIE = { pl: '(opcjonalnie)', en: '(optional)', de: '(optional)' };

// Kod pocztowy, numer lokalu i zakres godzin nie łamią się na łączniku („00-” / „132”). Tekst bez zmian, dochodzi tylko <span>.
const bezLamania = (tekst) => String(tekst).split(/(\S+-\S+)/).map((cz, i) => (i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{cz}</span> : cz));

export default function Contact({ isMainContent = false }) {
  const [selectedBudget, setSelectedBudget] = useState('Booster Pack');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  // „Wysłane ✓” na przycisku znika, gdy ktoś zaczyna pisać od nowa; komunikat nad polami zostaje do następnej wysyłki.
  const [przyciskWyslane, setPrzyciskWyslane] = useState(false);
  const [service, setService] = useState('');
  // 19.11.2026 (analiza konwersji: 19 wejść do kontaktu -> 2 starty formularza): pola opcjonalne
  // (pakiet, „Skąd o nas wiesz?”) zwinięte w <details>. Zostają w DOM i w wysyłce; otwierają się same,
  // gdy pakiet przyszedł z cennika, żeby wybór był widoczny.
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
    const onPreselect = (e) => { if (e && e.detail) { setService(e.detail); setDodatkoweOtwarte(true); } };
    window.addEventListener(PRESELECT_PLAN_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_PLAN_EVENT, onPreselect);
  }, []);

  const Wrapper = isMainContent ? 'section' : 'aside';
  const wrapperProps = isMainContent ? {} : { 'data-nosnippet': 'true', 'aria-label': tr(lang, 'Kontakt', 'Contact') };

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

  return (
    <Wrapper className="contact" id={sectionId('kontakt', lang)} data-petla="" {...wrapperProps}>
      <div className="container">
        <RevealStagger className="contact-box">
          <RevealItem className="contact-info">
            <div className="section-tag" style={{ color: 'var(--color-primary)' }}>
              <span className="asterisk" style={{ color: 'var(--color-primary)' }}>✳</span> {t('tag')}
            </div>
            <h2><Dwuton tekst={t('title')} /></h2>
            <p>{t('subtitle')}</p>

            <div className="contact-dostajesz">
              <p className="contact-dostajesz-tytul">
                {t3('Co dostajesz po wysłaniu', 'What you get after sending', 'Was Sie nach dem Absenden erhalten')}
              </p>
              <ul className="contact-dostajesz-lista">
                <li>
                  {t3(
                    'Konkretną wycenę i plan priorytetów w ≤\u00A024\u00A0h w dni robocze',
                    'Clear quote and priority roadmap within ≤\u00A024\u00A0h on business days',
                    'Konkretes Angebot und Prioritätenplan in ≤\u00A024\u00A0Std. an Werktagen'
                  )}
                </li>
                <li>
                  {t3(
                    'Szybki przegląd błędów indeksacji, fraz i widoczności w AI Twojej domeny',
                    'Quick review of indexation issues, keywords and AI visibility for your domain',
                    'Schnellprüfung von Indexierungsfehlern, Keywords und KI-Sichtbarkeit Ihrer Domain'
                  )}
                </li>
                <li>
                  {t3(
                    'Odpowiedź bezpośrednio od specjalisty SEO prowadzącego projekt - bez handlowca',
                    'Direct reply from the SEO specialist running the work - no sales rep',
                    'Antwort direkt vom betreuenden SEO-Spezialisten - ohne Vertrieb'
                  )}
                </li>
              </ul>
            </div>
            
            <ul className="company-details">
              {/* 25.12.2026: wartość w osobnym <span>, żeby lista była siatką „etykieta | wartość” na każdej szerokości.
                  Wiersz „Telefon” usunięty: ten sam numer stoi w kaflu pod listą i w stopce. */}
              <li><span style={{ fontWeight: 500, color: 'var(--w-noc-tekst)' }}>{ETYKIETY.biuro[lang]}:</span> <span>{bezLamania(adresLinia(BIURO, lang))}</span></li>
              <li><span style={{ fontWeight: 500, color: 'var(--w-noc-tekst)' }}>E-mail:</span> <a href="mailto:kontakt@ai-seo-company.pl" data-cta="contact" style={{ color: 'inherit', textDecoration: 'underline' }}>kontakt@ai-seo-company.pl</a></li>
              <li><span style={{ fontWeight: 500, color: 'var(--w-noc-tekst)' }}>{tr(lang, 'Godziny otwarcia:', 'Opening hours:')}</span> <span>{bezLamania(GODZINY_TEKST[lang])}</span></li>
              <li><span style={{ fontWeight: 500, color: 'var(--w-noc-tekst)' }}>NIP:</span> <span>5253090237</span></li>
              <li><span style={{ fontWeight: 500, color: 'var(--w-noc-tekst)' }}>{tr(lang, 'Czas odpowiedzi:', 'Response Time:')}</span> <span>{tr(lang, 'Do 24 h w dni robocze, zwykle szybciej', 'Within 24 h on business days, usually sooner')}</span></li>
            </ul>

            {/* Duży przycisk telefonu: część osób woli zadzwonić niż wypełniać formularz (phone_click w GA4). */}
            <a href="tel:+48518815055" className="contact-tel-btn" data-cta="contact_phone_big">
              {/* Pod tym numerem odbiera Filip (telefon z jego podpisu, ten sam co na /o-nas). */}
              <Image unoptimized className="contact-tel-portret" src="/images/filip/filip-sliwa-male.webp" alt="" width={72} height={72} />
              <span className="contact-tel-tekst">
                <span className="contact-tel-etykieta">{t3('Wolisz porozmawiać? Zadzwoń', 'Prefer to talk? Call us', 'Lieber telefonieren? Rufen Sie an')}</span>
                <span className="contact-tel-numer">{lang === 'pl' ? '518 815 055' : '+48 518 815 055'}</span>
                <span className="contact-tel-osoba">Filip Śliwa</span>
              </span>
              <span className="contact-tel-ikona" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
              </span>
            </a>
          </RevealItem>

          <RevealItem>
            <form className="contact-form" method="post" onSubmit={handleSubmit} onInput={() => setPrzyciskWyslane(false)}>
            {/* Obietnica nad polami (ta sama, którą dają reklamy i zdanie pod przyciskiem). 25.12.2026: pasek statusu
                „ODPOWIEDŹ W 24H / SLA ≤ 24H” nad nią usunięty, bo powtarzał to samo trzeci raz i na telefonie
                zabierał ok. 60 px przed pierwszym polem. */}
            <p className="contact-obietnica">
              <span className="contact-obietnica-kropka" aria-hidden="true" />
              {t3(
                'Bez handlowca - odpowiada specjalista SEO w ≤\u00A024\u00A0h · bezpłatna wycena',
                'No sales rep - an SEO specialist replies in ≤\u00A024\u00A0h · free quote',
                'Ohne Vertrieb - ein SEO-Spezialist antwortet in ≤\u00A024\u00A0Std. · kostenloses Angebot'
              )}
            </p>
            {/* 05.10.2026: komunikaty wysylki byly zwyklymi divami bez role, wiec
                czytnik ekranu nie oglaszal ani sukcesu, ani bledu. Kontenery
                z role sa w DOM stale (puste nie zajmuja miejsca) - region live
                wstawiony razem z trescia bywa nieogloszony. */}
            <div ref={komunikatRef} style={{ scrollMarginTop: '110px' }}>
            <div role="status" aria-live="polite">
              {formSubmitted && (
                <div ref={sukcesRef} tabIndex={-1} style={{ background: '#FBE6DD', color: 'var(--w-pomarancz-tekst)', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', fontWeight: '600' }}>
                  {tr(lang, '✓ Dziękujemy! Twoje zapytanie zostało wysłane. Odpowiemy w ciągu 24 h w dni robocze, zwykle szybciej.', '✓ Thank you! Your request has been received. We reply within 24 h on business days, usually sooner.')}
                </div>
              )}
            </div>

            <div role="alert">
              {errorMessage && (
                <div style={{ background: '#FDF3EE', color: '#B3261E', border: '1px solid #B3261E', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', fontWeight: '600' }}>
                  {errorMessage}
                </div>
              )}
            </div>
            </div>

            {/* Pola wymagane (05.10.2026): autoComplete name/email, bo brakowalo go
                na 51 z 51 stron z formularzem (WCAG 1.3.5). Tekst bledu pod polem
                istnieje tylko po nieudanej probie wyslania i jest powiazany
                przez aria-describedby; bez role="alert" - dwa alerty naraz plus
                natywny dymek dublowalyby ogloszenie, opis czyta sie przy
                skupieniu pola. */}
            <div className="form-group">
              <label className="form-label" htmlFor="name">{t('nameLabel')}</label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                autoCapitalize="words"
                spellCheck={false}
                enterKeyHint="next"
                onKeyDown={(e) => enterDalej(e, 'email')}
                className="form-input"
                placeholder={tr(lang, 'Jan Kowalski', 'John Smith')}
                required
                aria-invalid={bledy.name ? 'true' : undefined}
                aria-describedby={bledy.name ? 'name-blad' : undefined}
                style={bledy.name ? STYL_POLA_Z_BLEDEM : undefined}
                onInvalid={handleInvalid}
                onInput={handleInput}
              />
              {bledy.name && (
                <p id="name-blad" className="form-error" style={STYL_TEKSTU_BLEDU}>{bledy.name}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">{t('emailLabel')}</label>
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
                onKeyDown={(e) => enterDalej(e, 'message')}
                className="form-input"
                placeholder={tr(lang, 'jan@firma.pl', 'john@company.com')}
                required
                aria-invalid={bledy.email ? 'true' : undefined}
                aria-describedby={bledy.email ? 'email-blad' : undefined}
                style={bledy.email ? STYL_POLA_Z_BLEDEM : undefined}
                onInvalid={handleInvalid}
                onInput={handleInput}
              />
              {bledy.email && (
                <p id="email-blad" className="form-error" style={STYL_TEKSTU_BLEDU}>{bledy.email}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="message">{t('msgLabel')} <span className="form-label-opcja">{OPCJONALNIE[lang] || OPCJONALNIE.en}</span></label>
              <textarea 
                id="message" 
                name="message" 
                className="form-textarea" 
                rows="3" 
                placeholder={tr(lang, 'Opcjonalnie: adres strony, cele i termin...', 'Optional: your website URL, goals and timeline...')}
                onInvalid={handleInvalid}
                onInput={handleInput}
              ></textarea>
            </div>

            <details
              className="form-dodatkowe"
              open={dodatkoweOtwarte}
              onToggle={(e) => setDodatkoweOtwarte(e.currentTarget.open)}
            >
              <summary className="form-dodatkowe-summary">
                {t3('Pakiet i źródło (opcjonalnie)', 'Plan and source (optional)', 'Paket und Quelle (optional)')}
              </summary>
              <div className="form-dodatkowe-pola">
                <div className="form-group">
                  <label className="form-label" htmlFor="service">{t('serviceLabel')}</label>
                  <select id="service" name="service" className="form-select" value={service} onInvalid={handleInvalid} onInput={handleInput} onChange={(e) => { setService(e.target.value); if (e.target.value) track('select_plan', { plan: e.target.value }); }}>
                    <option value="">{tr(lang, 'Wybierz pakiet (opcjonalnie)', 'Select plan (optional)')}</option>
                    <option value="standard">{tr(lang, 'SEO Standard (1 900 zł netto/mies.)', 'SEO Standard (€450 net/mo)')}</option>
                    <option value="premium">{tr(lang, 'SEO Premium (2 500 zł netto/mies.)', 'SEO Premium (€590 net/mo)')}</option>
                    <option value="booster">{tr(lang, 'Booster Pack (2 500 zł netto - Strona za 0 zł)', 'Booster Pack (€590 net - Free Website)')}</option>
                    <option value="custom">{tr(lang, 'Indywidualny zakres działania', 'Custom Project')}</option>
                    <option value="audyt-ai">{tr(lang, 'Audyt widoczności w AI (990 zł netto)', 'AI visibility audit (€235 net)')}</option>
                    <option value="przeglad-agencji">{tr(lang, 'Bezpłatny przegląd po poprzedniej agencji (30 min)', 'Free review after your previous agency (30 min)')}</option>
                    {ENTRY_OFFER === 'audyt' && lang !== 'de' && (
                      <option value="audyt">{lang === 'pl' ? `Audyt SEO (${ENTRY_OFFER_PRICE_PLN.toLocaleString('pl-PL')} zł netto, odliczany od abonamentu)` : `SEO audit (PLN ${ENTRY_OFFER_PRICE_PLN.toLocaleString('pl-PL')} net, deducted from subscription)`}</option>
                    )}
                  </select>
                </div>

                {/* 5.11.2026 (ATR v2.2, PLAN-v2 9.3): opcjonalna deklaracja źródła
                    obok kanału technicznego (ścieżka ChatGPT → Mapy → wizytówka
                    technicznie daje „Profil Firmy”). Bez danych osobowych; do
                    arkusza idzie kod z lib/attribution.js (kolumna skad_o_nas_wiesz). */}
                <div className="form-group">
                  <label className="form-label" htmlFor="skad_o_nas_wiesz">{tr(lang, 'Skąd o nas wiesz? (opcjonalnie)', 'How did you hear about us? (optional)')}</label>
                  <select id="skad_o_nas_wiesz" name="skad_o_nas_wiesz" className="form-select" defaultValue="">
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
            <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: '1px', height: '1px', overflow: 'hidden' }}>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            {/* Art. 13 GDPR information duty: the form collects personal data,
                so the notice has to appear where the data is entered, not only
                in a policy the user may never open. */}
            <p style={{ fontSize: '0.8125rem', lineHeight: 1.5, color: 'var(--w-tusz-2)', margin: '0 0 1rem 0' }}>
              {lang === 'pl' ? (
                <>
                  Administratorem Twoich danych jest AI SIGNALS COMPANY Prosta Spółka Akcyjna (marka AI SEO COMPANY), {bezLamania(adresLinia(SIEDZIBA, 'pl'))}.
                  Dane z formularza przetwarzamy, żeby odpowiedzieć na zapytanie i przygotować ofertę. Wysyłamy je e-mailem do naszego zespołu (dostawca poczty: Resend) i zapisujemy w arkuszu Google.
                  Po wysłaniu formularza przeglądarka przekazuje Google zdarzenie zapytania z zahaszowanym adresem e-mail, żeby mierzyć skuteczność reklam.
                  Przysługuje Ci dostęp do danych, ich sprostowanie, usunięcie oraz sprzeciw wobec przetwarzania.
                  Szczegóły znajdziesz w <Link href="/cookies" style={{ textDecoration: 'underline' }}>polityce prywatności</Link>.
                </>
              ) : lang === 'de' ? (
                <>
                  Verantwortlich für Ihre Daten ist AI SIGNALS COMPANY Prosta Spółka Akcyjna (Marke: AI SEO COMPANY), {bezLamania(adresLinia(SIEDZIBA, 'de'))}, Polen.
                  Wir verarbeiten die Formulardaten, um Ihre Anfrage zu beantworten und ein Angebot vorzubereiten. Wir senden sie per E-Mail an unser Team (E-Mail-Dienstleister: Resend) und speichern sie in einer Google-Tabelle.
                  Nur wenn Sie im Cookie-Banner der Marketing-Einwilligung zugestimmt haben, übermittelt Ihr Browser nach dem Absenden an Google ein Anfrage-Ereignis mit gehashter E-Mail-Adresse, um die Wirkung von Werbung zu messen.
                  Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten sowie auf Widerspruch gegen die Verarbeitung.
                  Einzelheiten finden Sie in der <Link href="/cookies" style={{ textDecoration: 'underline' }}>Datenschutzerklärung</Link>.
                </>
              ) : (
                <>
                  The controller of your data is AI SIGNALS COMPANY Prosta Spółka Akcyjna (brand: AI SEO COMPANY), {bezLamania(SIEDZIBA.ulica)}, {bezLamania(SIEDZIBA.kod)} Warsaw, Poland.
                  We process the form data to answer your enquiry and prepare an offer. We send it by e-mail to our team (e-mail provider: Resend) and store it in a Google spreadsheet.
                  After you submit the form, your browser passes Google an enquiry event with your hashed e-mail address, to measure ad performance.
                  You have the right to access, rectify and erase your data, and to object to processing.
                  Details are in our <Link href="/cookies" style={{ textDecoration: 'underline' }}>privacy policy</Link>.
                </>
              )}
            </p>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', opacity: (isSubmitting || !hydrated) ? 0.7 : 1, cursor: (isSubmitting || !hydrated) ? 'not-allowed' : 'pointer' }} disabled={isSubmitting || !hydrated}>
              {isSubmitting ? t3('Wysyłam…', 'Sending…', 'Wird gesendet…') : przyciskWyslane ? t3('Wysłane ✓', 'Sent ✓', 'Gesendet ✓') : t('btnSend')}
            </button>
            {/* „Co dalej” pod przyciskiem - to samo zdanie, które obiecują
                nagłówki reklam („Bezpłatna wycena w 24 h”, „bez handlowca”). */}
            <p style={{ fontSize: '0.8125rem', lineHeight: 1.5, color: 'var(--w-tusz-2)', margin: '0.75rem 0 0 0', textAlign: 'center' }}>
              {tr(lang, 'Odpowiadamy w 24 h w dni robocze. Bez handlowca - odpisuje osoba, która robi SEO.', 'We reply within 24 h on business days. No sales rep - you hear from the person doing the SEO.')}
            </p>
            </form>
          </RevealItem>
        </RevealStagger>
      </div>
    </Wrapper>
  );
}
