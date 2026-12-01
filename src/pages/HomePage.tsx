import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { StoreBadges } from "../components/StoreBadges";

const features = [
  {
    number: "01",
    title: "Your plans, gently organised",
    description:
      "Keep the checklist, budget, suppliers and all the little decisions together as your day takes shape.",
    icon: "✳",
  },
  {
    number: "02",
    title: "Your people, in the picture",
    description:
      "Share a wedding workspace with your partner or planner, and keep guest details and replies close at hand.",
    icon: "♡",
  },
  {
    number: "03",
    title: "Your day, remembered",
    description:
      "Create invitations, coordinate the day and bring your favourite wedding photos into one shared space.",
    icon: "✧",
  },
];

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Wedspace — Your wedding invitation, all in one place"
        description="Open your Wedspace wedding invitation, see the details shared by the couple, RSVP, and share photos. Download the app or reply online without an account."
      />
      <section className="home-hero shell" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Welcome to Wedspace</p>
          <h1 id="home-title">
            Your wedding invite,
            <br />
            <em>all in one place.</em>
          </h1>
          <p className="hero-lede">
            Wedspace is the app for your wedding invitation. Open the invite from the couple to see
            the details they have shared and be part of the celebration.
          </p>
          <StoreBadges />
          <p className="hero-note">
            Choose the app store for your phone. Available for iPhone and Android.
          </p>
          <div className="hero-rsvp">
            <div className="hero-rsvp-copy">
              <strong>Only here to RSVP?</strong>
              <p>Confirm your reply online using the invitation code from the couple.</p>
              <span className="hero-rsvp-note">No app download or account needed.</span>
            </div>
            <Link className="hero-rsvp-action" to="/guest-rsvp/">
              RSVP online <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="hero-art-frame">
          <picture>
            <img
              className="hero-art"
              src="/assets/wedspace-product-preview.jpg"
              alt="Wedspace wedding planner preview, showing a countdown and a shared wedding checklist."
              fetchPriority="high"
            />
          </picture>
          <div className="hero-art-caption" aria-hidden="true">
            <span className="caption-dot" />
            <span>Made for your day, and everyone in it.</span>
          </div>
        </div>
      </section>

      <section className="guest-section" aria-labelledby="guest-title">
        <div className="shell guest-grid">
          <div className="guest-copy">
            <p className="eyebrow eyebrow-light">For wedding guests</p>
            <h2 id="guest-title">More than an invitation.</h2>
            <p>
              With the Wedspace app, your invitation can keep the useful details and ways to join in
              together:
            </p>
            <ul className="guest-capabilities">
              <li>View the invitation design and wedding details shared by the couple.</li>
              <li>RSVP for yourself and other guests linked to your invitation.</li>
              <li>Share dietary requirements or allergies with your reply.</li>
              <li>Add photos to the wedding collection when a shared album is available.</li>
            </ul>
            <p className="guest-web-rsvp">
              Not interested in downloading the app? <Link to="/guest-rsvp/">Confirm your RSVP on
              the web</Link> with your invitation code—no app or account required.
            </p>
            <Link className="text-link-light guest-support-link" to="/wedspace-support/">
              Need a hand? Visit support <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="guest-download">
            <p className="eyebrow eyebrow-light">Get started in three steps</p>
            <ol className="guest-steps">
              <li>
                <span>1</span>
                <div>
                  <strong>Download Wedspace</strong>
                  <small>Choose the app store for your phone.</small>
                  <StoreBadges compact />
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Choose guest invitation</strong>
                  <small>Open the invitation the couple shared with you.</small>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Enter your invitation code</strong>
                  <small>Use the private code from the couple.</small>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section features-section" id="the-app" aria-labelledby="features-title">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">For the couple and their team</p>
            <h2 id="features-title">One thoughtful space for the whole celebration.</h2>
            <p>
              From the first checklist to the last dance, Wedspace helps keep the planning connected
              and the joy in view.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <span className="feature-icon" aria-hidden="true">
                    {feature.icon}
                  </span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
          <p className="free-note">
            Start with the essentials for free. An optional one-time Wedding Pass unlocks more tools
            when you need them.
          </p>
        </div>
      </section>

      <section className="download-section" id="download" aria-labelledby="download-title">
        <div className="shell download-inner">
          <img
            className="download-mark"
            src="/assets/wedspace-logo.svg"
            alt=""
            width="58"
            height="58"
            loading="lazy"
          />
          <p className="eyebrow">Begin with the details you know</p>
          <h2 id="download-title">Bring your plans together.</h2>
          <p>Find Wedspace on the app store for your device.</p>
          <StoreBadges />
        </div>
      </section>

      <section className="home-links shell" aria-label="More Wedspace information">
        <p>Questions about Wedspace?</p>
        <Link to="/wedspace-support/">Visit support</Link>
        <Link to="/wedspace-privacy-policy/">Read our privacy policy</Link>
        <Link to="/wedspace-delete-account/">Account deletion</Link>
      </section>
    </>
  );
}
