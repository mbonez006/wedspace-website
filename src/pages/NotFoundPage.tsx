import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";

export function NotFoundPage() {
  return (
    <section className="document-page shell">
      <PageMeta title="Page not found — Wedspace" description="This Wedspace page could not be found." />
      <div className="document-intro">
        <p className="eyebrow">A small detour</p>
        <h1>We couldn’t find that page.</h1>
        <p>The link may have changed. Head back to the Wedspace home page.</p>
        <Link className="button button-primary" to="/">
          Go to Wedspace home
        </Link>
      </div>
    </section>
  );
}
