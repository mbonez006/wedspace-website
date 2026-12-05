import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";

export function SupportPage() {
  return (
    <>
      <PageMeta
        title="Wedspace Support"
        description="Get help with Wedspace, the wedding-planning app. Contact support and find answers to common questions."
      />
      <section className="document-page shell">
        <div className="document-intro">
          <p className="eyebrow">We're here to help</p>
          <h1>Wedspace Support</h1>
          <p>
            Need a hand with planning, your wedding team, invitations, or something in the app? Find
            a quick answer below or get in touch with our support team.
          </p>
        </div>
        <div className="support-layout">
          <section className="document-card faq-card" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Frequently asked questions</h2>
            <details className="faq-item">
              <summary>How do I get help with my account or signing in?</summary>
              <p>
                Email us from the address associated with your Wedspace account if possible. Tell
                us what happens when you try to sign in and include any error message. Never send
                your password or a sign-in verification code.
              </p>
            </details>
            <details className="faq-item">
              <summary>How can I invite someone to my wedding workspace?</summary>
              <p>
                Workspace owners and members with the appropriate access can manage their wedding
                team from within the app. If an invitation is not arriving or someone cannot join,
                contact us with the wedding workspace name and the email address or phone number
                used for the invitation.
              </p>
            </details>
            <details className="faq-item">
              <summary>I'm having trouble with a guest invitation or RSVP.</summary>
              <p>
                Let us know whether you are organising the wedding or responding as a guest, what
                you were trying to do, and what happened instead. Please avoid sending guest
                personal information unless it is needed to identify the issue.
              </p>
            </details>
            <details className="faq-item">
              <summary>My plans or changes aren't appearing on another device.</summary>
              <p>
                Check that you are signed in to the correct account and connected to the internet,
                then reopen Wedspace. If the issue continues, email us with the affected device(s),
                approximate time, and the type of information that is not appearing. Do not include
                private wedding details in the subject line.
              </p>
            </details>
            <details className="faq-item">
              <summary>I need help with a Wedding Pass or purchase.</summary>
              <p>
                Contact us with the Wedspace account email, the Wedding Pass or product involved,
                and the approximate purchase date. Do not email payment-card details, passwords,
                or verification codes. For billing or refund decisions handled by Apple, use
                Apple's purchase support options.
              </p>
            </details>
            <details className="faq-item">
              <summary>How do I delete my account?</summary>
              <p>
                You can start an account deletion request in the app or by email. The deletion page
                explains the steps and what happens to wedding workspaces and shared information.
              </p>
              <p>
                <Link to="/wedspace-delete-account/">Read the Wedspace account deletion instructions</Link>.
              </p>
            </details>
          </section>

          <aside className="support-contact" aria-labelledby="contact-heading">
            <p className="eyebrow">A real person, when you need one</p>
            <h2 id="contact-heading">Contact support</h2>
            <p>Email us and we'll help you work through the issue.</p>
            <a
              className="button button-primary contact-button"
              href="mailto:oluashiru@outlook.com?subject=Wedspace%20support%20request"
            >
              Email Wedspace Support <span aria-hidden="true">→</span>
            </a>
            <p>
              Or write to <a href="mailto:oluashiru@outlook.com">oluashiru@outlook.com</a>.
            </p>
            <div className="notice">
              <strong>To help us investigate:</strong> include your device model, iOS version,
              Wedspace app version, what you were doing, and any error message. Screenshots can
              help; please hide passwords, verification codes, and sensitive guest information.
            </div>
          </aside>
        </div>
        <nav className="related-links" aria-label="Wedspace information">
          <Link to="/wedspace-privacy-policy/">Privacy Policy</Link>
          <Link to="/wedspace-terms-of-service/">Terms of Service</Link>
          <Link to="/wedspace-delete-account/">Delete your account</Link>
          <Link to="/">Back to Wedspace home</Link>
        </nav>
      </section>
    </>
  );
}
