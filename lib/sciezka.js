// Adres własnej strony z pełną domeną zamienia na zwykłą ścieżkę (linki w listach źródeł). Dane strukturalne
// i cytaty do skopiowania zostają przy pełnym adresie, więc nie używają tej funkcji.
export const sciezkaWlasna = (url) => String(url).replace(/^https?:\/\/(?:www\.)?ai-seo-company\.pl(?=[/?#]|$)/, '') || '/';
