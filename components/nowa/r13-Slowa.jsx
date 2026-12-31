import './r13-slowa.css';

// Kilka słów z tekstu jako wielkie pasy. Ozdoba powtarzająca treść obok, dlatego ukryta przed czytnikami.
export default function Slowa({ slowa }) {
  return <ul className="slo" aria-hidden="true">{slowa.map((s) => <li key={s}>{s}</li>)}</ul>;
}
