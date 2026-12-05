import { Link, NavLink, Outlet } from "react-router-dom";

const informationLinks = [
  { to: "/wedspace-support/", label: "Support" },
  { to: "/wedspace-privacy-policy/", label: "Privacy" },
  { to: "/wedspace-terms-of-service/", label: "Terms of Service" },
  { to: "/wedspace-delete-account/", label: "Account deletion" },
];

export function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" to="/" aria-label="Wedspace home">
            <img src="/assets/wedspace-logo.svg" alt="" width="38" height="38" />
            <span>wedspace</span>
          </Link>
          <nav className="primary-nav" aria-label="Main navigation">
            <a href="/#the-app">The app</a>
            <NavLink to="/wedspace-support/">Support</NavLink>
            <a className="nav-download" href="/#download">
              Get the app <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="footer-brand-block">
            <Link className="brand footer-brand" to="/">
              <img src="/assets/wedspace-logo.svg" alt="" width="31" height="31" />
              <span>wedspace</span>
            </Link>
            <p>A little more room for what matters.</p>
          </div>
          <nav className="footer-links" aria-label="Wedspace information">
            {informationLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
            <a href="mailto:oluashiru@outlook.com">Contact</a>
          </nav>
          <p className="footer-legal">Wedspace is operated by OLUASHIRU LTD.</p>
        </div>
      </footer>
    </>
  );
}
