// /en/ai-visibility-tracking (24.12.2026): service page for components/StronaTresci.jsx, English only.
// Our facts: lib/narzedziaLiczby.js, components/GeoPageClient.jsx, components/PanelPageClient.jsx.
// Vendor facts: .audyt/fakty/ai-tools.json.

import { CENY, WIDOCZNOSC } from '../narzedziaLiczby.js';
import { panelDemoUrl } from '../panel.js';

const DEMO = panelDemoUrl('en').replace(/&/g, '&amp;');
const ADDON_EUR = 115;
const TOTAL_EUR = CENY.seoStandard.eur + ADDON_EUR;
const DATE = '2026-12-24';

export const AI_VISIBILITY_TRACKING = {
  sciezka: '/ai-visibility-tracking',
  okruszek: 'AI visibility tracking',
  tag: 'AI search monitoring as a service',
  title: 'AI Visibility Tracking: Weekly ChatGPT & Google AI Data',
  h1: 'AI visibility tracking: see every week whether AI assistants name your company',
  ujawnienie: 'We sell the tracking service described here. This page has no affiliate links. We checked other vendors’ data on December 24, 2026.',
  zrodlaDanych: 'Data: our published rates and client portal, and the official pages of Otterly.AI, Peec AI and SE Visible. Checked December 24, 2026.',
  answer: `<strong>AI visibility tracking</strong> shows how often AI answers name your company. Every Monday we ask ChatGPT with search, Perplexity, Gemini and Google AI Overviews 30 questions agreed with you. The client portal shows the results. It costs €${ADDON_EUR} net a month on top of SEO Standard, or comes included in SEO Premium.`,
  opis: `AI visibility tracking service: 30 agreed questions each Monday in 4 AI sources, with full answers and cited sites. From €${ADDON_EUR} net a month.`,
  description: `AI visibility tracking service: 30 agreed questions each Monday in 4 AI sources, with full answers and cited sites. From €${ADDON_EUR} net a month.`,
  published: DATE,
  updated: DATE,
  dataCta: 'ai_tracking',
  ctaHero: 'Get a quote for weekly tracking',
  rodzic: { href: '/pozycjonowanie-w-ai', pl: 'Pozycjonowanie w AI', en: 'AI search optimization' },
  usluga: {
    nazwa: 'AI visibility tracking',
    typ: 'AI visibility monitoring',
    opis: 'Weekly measurement of whether ChatGPT with search, Perplexity, Gemini and Google AI Overviews name a company for 30 agreed buyer questions, with results in a client portal.',
    cenaOd: { nazwa: 'Weekly AI visibility tracking (add-on to SEO Standard)', waluta: 'EUR', kwota: ADDON_EUR },
  },
  sections: [
    {
      id: 'what-we-measure',
      etykieta: 'Metrics',
      h2: 'What we measure in AI visibility tracking',
      html: '<p>We agree 30 questions that your buyers ask, for example who to hire or which supplier to choose. Each question goes to four sources. We count a mention when the answer text names your company, or the answer uses your domain as a source.</p>',
      tabela: {
        id: 'ai-tracking-metrics',
        caption: 'Metrics in the weekly AI visibility report',
        columns: [
          { key: 'metric', label: 'Metric' },
          { key: 'how', label: 'How we calculate it' },
          { key: 'decision', label: 'What decision it supports' },
        ],
        rows: [
          { id: 'share', metric: 'Share of answers naming you', how: 'Answers that name your company or cite your domain, divided by all answers we could count that week', decision: 'Whether your presence in AI answers grows, falls or stays flat' },
          { id: 'by-source', metric: 'Share by source', how: 'The same share, separately for ChatGPT, Perplexity, Gemini and Google AI Overviews', decision: 'Which source to work on first' },
          { id: 'by-question', metric: 'Result for each question', how: 'Named or not named in each source. A dash means Google showed no AI Overview, and we leave it out of the share', decision: 'Which topics need a better page or an outside mention' },
          { id: 'sites', metric: 'Cited sites', how: 'Other domains the answers cited in the last 4 weeks, ordered by how often', decision: 'Where a listing, profile or article about you could matter' },
          { id: 'answers', metric: 'Full answers', how: 'The text returned by each source in the latest check', decision: 'Which companies the model recommends instead of you, and what it says about you' },
        ],
        minWidth: 640,
      },
      htmlPo: '<p>People also call this LLM visibility. An LLM is the language model behind an assistant such as ChatGPT or Gemini.</p>',
    },
    {
      id: 'one-week',
      etykieta: 'Process',
      h2: 'One week of AI search monitoring, step by step',
      html: '<ol><li><strong>Monday, questions.</strong> The system sends your 30 questions to ChatGPT with search, Perplexity, Gemini and Google.</li><li><strong>Monday, counting.</strong> It checks each answer for your company name and your domain.</li><li><strong>Portal.</strong> The new week appears next to the earlier ones. You can open any question and read the full answers.</li><li><strong>Review.</strong> We look at the questions where you are missing and at the sites the answers cite.</li><li><strong>Work.</strong> With SEO Premium or the add-on, we plan 2 AI-focused actions a month. Examples are a page that answers a buyer question or a mention in a cited source.</li></ol>',
      uwaga: 'We run the check weekly, not daily. You get the first measurement in the week you start.',
    },
    {
      id: 'portal',
      etykieta: 'Reporting',
      h2: 'What you see in the client portal',
      html: `<p>The AI visibility tab shows the overall share week by week and the share for each source. Below it you find the questions, the full answers and the most cited sites. You can export your data as CSV or JSON. A read-only token connects it to a spreadsheet, your own script or an AI tool through MCP.</p><p><a href="${DEMO}">Open the portal demo without logging in</a> or read about the <a href="/en/client-portal">client portal</a>.</p>`,
      obraz: {
        src: '/images/panel/en/ai.webp',
        w: 1600,
        h: 1025,
        alt: 'Client portal, AI visibility tab for the demo company Stolarnia Demo: a weekly table with the share of answers naming the company, overall and for ChatGPT, Perplexity, Gemini and Google AI Overview',
        podpis: 'Demo data for a fictional company, not client results. In the week of 07.12.2026 the sample shows 56% overall. The sample questions are in Polish.',
      },
    },
    {
      id: 'limits',
      etykieta: 'Limits',
      h2: 'What the numbers do not prove',
      html: '<ul><li><strong>Answers change.</strong> A model can name you one week and skip you the next. Read the trend over several weeks.</li><li><strong>The API can differ from the app.</strong> We collect answers through an API. A person using the app may see something else.</li><li><strong>Country settings matter.</strong> By default, ChatGPT search runs with Poland as the search country, and Google AI Overviews are requested in Polish. If your buyers are outside Poland, tell us before you order.</li><li><strong>The questions are a sample.</strong> The share describes your 30 agreed questions, not every question buyers ask.</li><li><strong>A mention is not a recommendation.</strong> Read the full answer to see what the model says.</li><li><strong>A mention is not a visit or a sale.</strong> Check enquiries and analytics separately.</li></ul><p>We cannot control model answers, and we do not guarantee that any assistant will name your company.</p>',
    },
    {
      id: 'service-or-tool',
      etykieta: 'Comparison',
      h2: 'Tracking service or a self-serve AI visibility tracker',
      html: '<p>A self-serve tool is the better choice if you manage many brands, need daily refresh or have a team that will act on the data. Several tools also offer more AI engines or more prompts than our 30. Our service fits a company that wants one agreed question set and someone to do the follow-up work.</p>',
      tabela: {
        id: 'ai-tracking-service-vs-tools',
        caption: 'Our tracking service and three self-serve tools, checked December 24, 2026',
        columns: [
          { key: 'option', label: 'Option' },
          { key: 'price', label: 'Entry price' },
          { key: 'prompts', label: 'Prompts at that price' },
          { key: 'engines', label: 'AI engines' },
          { key: 'refresh', label: 'Refresh' },
        ],
        rows: [
          { id: 'ours', option: 'Our service', price: `€${ADDON_EUR} net per month, on top of SEO Standard (from €${CENY.seoStandard.eur} net)`, prompts: '30', engines: '4 sources', refresh: 'Weekly' },
          { id: 'otterly', option: 'Otterly.AI Lite', price: 'Listed at €29 per month; annual billing has a 15% discount', prompts: '16', engines: '4 of 12 available', refresh: 'Daily' },
          { id: 'peec', option: 'Peec AI Starter', price: 'USD 95 per month, billed monthly', prompts: '50', engines: '3 models of your choice', refresh: 'Daily' },
          { id: 'se-visible', option: 'SE Visible Basic', price: '€80 per month billed monthly, or €64 per month billed annually', prompts: '75', engines: 'ChatGPT, AI Overviews, AI Mode, Gemini, Copilot', refresh: 'Daily' },
        ],
        przypis: 'Tool prices are software only, as published by each vendor. Our price is an add-on to a service plan, so the totals are not like for like.',
        minWidth: 680,
      },
      htmlPo: '<p>On software price alone, these tools cost less than our plan with the add-on. For more products, see our <a href="/en/comparisons/ai-seo-tools">comparison of AI SEO tools</a>.</p>',
    },
    {
      id: 'price',
      etykieta: 'Pricing',
      h2: 'Price and contract',
      html: '<p>All prices are net, without VAT. Ongoing tracking is part of a monthly contract. The add-on has no extra commitment.</p>',
      tabela: {
        id: 'ai-tracking-prices',
        caption: 'Ways to measure AI visibility with us',
        columns: [
          { key: 'option', label: 'Option' },
          { key: 'price', label: 'Net price' },
          { key: 'includes', label: 'What you get' },
        ],
        rows: [
          { id: 'addon', option: 'Add-on to SEO Standard', price: `€${ADDON_EUR} a month, €${TOTAL_EUR} or more with SEO Standard`, includes: 'Weekly tracking of 30 questions in the portal and 2 AI-focused actions a month' },
          { id: 'premium', option: 'SEO Premium', price: `€${CENY.seoPremium.eur} a month`, includes: 'Weekly tracking and AI-focused work included in the full SEO plan' },
          { id: 'audit', option: 'One-off AI visibility audit', price: `€${CENY.audytAi.eur} once`, includes: '30 questions across 4 sources, 5 competitors, cited sites, 10 recommendations and a 45-minute review' },
        ],
      },
      htmlPo: `<p>The <a href="/en/ai-search-optimization/ai-visibility-audit">AI visibility audit</a> is ready in 5 business days. We credit its fee to your first monthly fee. Details are on the <a href="/en/ai-search-optimization/pricing">AI search optimization pricing</a> page and the <a href="/en/seo-pricing">SEO pricing</a> page.</p>`,
    },
    {
      id: 'how-to-start',
      etykieta: 'Onboarding',
      h2: 'How to start',
      html: `<ol><li>Run the <a href="/en/ai-visibility-check">free AI visibility check</a>. It asks ${WIDOCZNOSC.pytan} questions, so treat it as a first look.</li><li>Tell us your service, your market and the competitors you care about.</li><li>We agree the 30 questions with you.</li><li>You choose the add-on, SEO Premium or a one-off audit.</li><li>You get access to the portal and read the first results.</li></ol>`,
    },
  ],
  faqTytul: 'AI visibility tracking: questions and answers',
  faq: [
    { question: 'What is AI visibility tracking?', answer: 'It is a repeated check of whether AI assistants name your company when people ask about services like yours. We ask the same agreed questions every week and record the answers and cited sites.' },
    { question: 'How is it different from rank tracking?', answer: 'Rank tracking records the position of a page in search results. AI answers are text, so we record whether your company is named, in which source and for which question.' },
    { question: 'Why do I see a different answer in the ChatGPT app?', answer: 'We collect answers through an API, and the app can answer differently. Answers also change between sessions and weeks. Compare trends, not single answers.' },
    { question: 'Can you guarantee that ChatGPT will recommend us?', answer: 'No. Nobody controls model answers. We commit to weekly measurement, a visible method and work on the sources the answers use.' },
    { question: 'Should I buy a self-serve AI visibility tracker instead?', answer: 'Yes, if you need daily refresh, track many brands or have an in-house team to act on the results. See our <a href="/en/comparisons/ai-seo-tools">AI SEO tools comparison</a>. Choose the service if you want us to do the work.' },
    { question: 'Can I download the data?', answer: 'Yes. The client portal exports CSV and JSON. A read-only token connects your company data to a spreadsheet, your own script or an AI tool through MCP.' },
  ],
  sources: [
    { url: 'https://otterly.ai/pricing/', nazwa: 'Otterly.AI: pricing', data: DATE },
    { url: 'https://peec.ai/pricing', nazwa: 'Peec AI: pricing', data: DATE },
    { url: 'https://visible.seranking.com/pricing/', nazwa: 'SE Visible: pricing', data: DATE },
  ],
  cta: {
    tekst: 'Get a quote for weekly tracking',
    plan: 'standard',
    linki: [
      { tekst: 'Free AI visibility check', href: '/sprawdz-widocznosc-w-ai' },
      { tekst: 'Client portal', href: '/panel-klienta' },
      { tekst: 'SEO pricing', href: '/cennik-pozycjonowania' },
    ],
  },
};
