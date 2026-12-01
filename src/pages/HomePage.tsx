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
        title="Wedspace — Plan your wedding. Keep the joy."
        description="Plan your wedding with Wedspace: a calm shared space for checklists, budgets, guests, invitations and the details that make your day yours."
      />
      <section className="home-hero shell" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Made for the moments that matter</p>
          <h1 id="home-title">
            Plan your wedding.
            <br />
            <em>Keep the joy.</em>
          </h1>
          <p className="hero-lede">
            Every detail, together in one calm, beautifully organised space. Make room for the
            people and moments that make your day yours.
          </p>
          <StoreBadges />
          <p className="hero-note">
            Available for iPhone and Android. Store availability may vary by region.
          </p>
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

      <section className="section features-section" id="the-app" aria-labelledby="features-title">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">A little more room for what matters</p>
            <h2 id="features-title">One thoughtful space for it all.</h2>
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

      <section className="guest-section" aria-labelledby="guest-title">
        <div className="shell guest-grid">
          <div className="guest-copy">
            <p className="eyebrow eyebrow-light">Here for the invitation?</p>
            <h2 id="guest-title">Your invitation is waiting in Wedspace.</h2>
            <p>
              If a couple has shared a Wedspace invite with you, you can RSVP here with your private
              code—no app download or account is needed. Prefer the app? Open your invitation there
              to see the full design and guest features.
            </p>
            <p><Link className="text-link-light" to="/guest-rsvp/">RSVP online with your invitation code <span aria-hidden="true">→</span></Link></p>
            <Link className="text-link-light" to="/wedspace-support/">
              Need a hand? Visit support <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ol className="guest-steps">
            <li>
              <span>1</span>
              <div>
                <strong>Get Wedspace</strong>
                <small>Choose the store for your phone.</small>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <strong>Open your invitation</strong>
                <small>Select the guest invitation option.</small>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <strong>Enter your private code</strong>
                <small>Use the code the couple shared with you.</small>
              </div>
            </li>
          </ol>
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
