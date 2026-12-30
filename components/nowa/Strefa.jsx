// Strefa nowego wyglądu na podstronie ze starym układem (style: app/nowa-most.css, generowane skryptem scripts/nowa-most.mjs).
// display: contents, więc strefa nie zmienia układu strony.
export default function Strefa({ children }) {
  return <div className="strefa-nowa">{children}</div>;
}
