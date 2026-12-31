// Page title for screen readers and search engines only: the navbar already shows
// which page you are on, so nothing is drawn on screen.
export default function PageTitle({ title }) {
  return <h1 className="sr-only">{title}</h1>;
}
