// Te same przełączniki co w components/EntryOffer.jsx (NEXT_PUBLIC_*). Osobny plik, bo import tamtego komponentu
// wciągałby na nową stronę stary arkusz cennika. Po usunięciu starych stron zostaje jedno źródło: ten plik.
export const ENTRY_OFFER = process.env.NEXT_PUBLIC_ENTRY_OFFER || '';
export const ENTRY_OFFER_PRICE_PLN = Number(process.env.NEXT_PUBLIC_ENTRY_OFFER_PRICE || 690);
