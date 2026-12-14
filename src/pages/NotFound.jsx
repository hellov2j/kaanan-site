import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="sec page-top notfound">
      <h1 className="h2">This path leads nowhere, yet.</h1>
      <p className="muted body-lg">The page you were looking for has moved or never existed.</p>
      <Link className="btn" to="/">Back to home</Link>
    </section>
  );
}
