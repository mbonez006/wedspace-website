import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";

export function TermsOfServicePage() {
  return (
    <>
      <PageMeta
        title="Wedspace Terms of Service"
        description="Terms governing use of the Wedspace wedding-planning app, wedding workspaces, guest invitations and RSVP service."
      />
      <section className="document-page shell">
        <div className="document-intro">
          <p className="eyebrow">A little clarity before you begin</p>
          <h1>Terms of Service</h1>
          <p>
            These terms explain the rules for using Wedspace, including the wedding-planning app,
            shared workspaces and guest invitation and RSVP features.
          </p>
          <p className="updated"><time dateTime="2026-12-05">Effective 5 December 2026</time></p>
        </div>

        <div className="policy-layout">
          <nav className="contents-card" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              <li><a href="#about">About these terms</a></li>
              <li><a href="#eligibility">Who can use Wedspace</a></li>
              <li><a href="#accounts">Accounts and workspaces</a></li>
              <li><a href="#guest-access">Guest invitations</a></li>
              <li><a href="#your-content">Your content and responsibilities</a></li>
              <li><a href="#acceptable-use">Acceptable use</a></li>
              <li><a href="#features">Features and availability</a></li>
              <li><a href="#purchases">Wedding Pass and purchases</a></li>
              <li><a href="#deletion">Suspension, ending use and deletion</a></li>
              <li><a href="#privacy">Privacy and retention</a></li>
              <li><a href="#liability">Our responsibility to you</a></li>
              <li><a href="#changes-law-contact">Changes, law and contact</a></li>
            </ol>
          </nav>

          <article className="document-card policy-card">
            <section id="about">
              <h2>1. About these terms</h2>
              <p>
                Wedspace is operated by <strong>OLUASHIRU LTD</strong> ("Wedspace", "we", "us" or
                "our"), a company established in the United Kingdom. These terms are an agreement
                between OLUASHIRU LTD and you when you access or use the Wedspace mobile app,
                wedding-planning services, guest invitations or RSVP pages (together, the
                "Services" or "Wedspace").
              </p>
              <p>
                By creating an account, accepting an invitation or using Wedspace, you agree to
                these terms. If you do not agree, do not use the service. If you use Wedspace for an
                organisation, you confirm that you are authorised to accept these terms for it.
              </p>
              <p>
                These terms work alongside our <Link to="/wedspace-privacy-policy/">Privacy Policy</Link>,
                which explains how personal information is handled. If a feature has additional
                terms presented when you use it, those terms apply to that feature as well.
              </p>
            </section>

            <section id="eligibility">
              <h2>2. Who can use Wedspace</h2>
              <p>
                You must be at least 18 years old to create or use a Wedspace account. Guest
                invitations can be used without an account. An adult must manage an invitation and
                provide information on behalf of a child under 18.
              </p>
              <p>
                You must be legally able to enter into these terms. Wedspace is offered in locations
                where we make it available; you are responsible for complying with laws that apply
                to your use.
              </p>
            </section>

            <section id="accounts">
              <h2>3. Accounts and wedding workspaces</h2>
              <ul>
                <li>
                  Give us accurate account information, keep your sign-in details and verification
                  codes confidential, and tell us promptly if you suspect unauthorised access. You
                  are responsible for activity through your account unless applicable law says
                  otherwise.
                </li>
                <li>
                  Wedding workspaces can contain plans, budgets, supplier information, guest lists,
                  RSVPs, schedules, designs, photos and messages. A workspace owner or authorised
                  wedding member can invite others and assign access. Your visibility and ability to
                  change information depend on the access granted to you.
                </li>
                <li>
                  Only share a workspace with people you trust. Other authorised members may see,
                  change, download or share information available to their role. Information they
                  copy or share outside Wedspace may no longer be under our control.
                </li>
                <li>
                  You may use the account and workspace deletion options described on our{" "}
                  <Link to="/wedspace-delete-account/">account deletion page</Link>. Deleting an
                  account does not automatically delete a wedding owned by someone else. An owner
                  must transfer an owned workspace or choose to delete it for all members before
                  account deletion can complete.
                </li>
              </ul>
            </section>

            <section id="guest-access">
              <h2>4. Guest invitations and RSVP access</h2>
              <p>
                A wedding organiser may create an invitation code for a guest. Keep your code
                private and use it only for the invitation it was issued for. A code may allow you
                to view invitation details, submit an RSVP for yourself, or respond for other guests
                explicitly linked by the organiser. It does not give access to the couple's private
                planning workspace.
              </p>
              <p>
                If you are an organiser, you are responsible for choosing who receives codes,
                keeping guest details and invitation text appropriate, and having permission to
                provide the information you enter. Contact us if a code is exposed or an invitation
                needs to be replaced.
              </p>
            </section>

            <section id="your-content">
              <h2>5. Your content and responsibilities</h2>
              <p>
                You keep your rights in the information, photos, designs and other material you
                submit to Wedspace ("Your Content"). You give OLUASHIRU LTD a limited,
                non-exclusive, worldwide, royalty-free licence to host, store, reproduce, display,
                transmit and process Your Content only as needed to provide, maintain, protect and
                support Wedspace and the sharing features you choose to use. This licence ends when
                the relevant content is deleted from our service, except for copies retained where
                required by law or described in our Privacy Policy.
              </p>
              <p>You confirm that:</p>
              <ul>
                <li>you own Your Content or have permission to upload it and let us use it as described above;</li>
                <li>you have a lawful reason and any permissions needed to provide personal information about guests or other people;</li>
                <li>you will not submit content that is unlawful, misleading, abusive, infringing, or that violates another person's privacy or rights; and</li>
                <li>you will promptly correct or remove information that you are no longer entitled to share.</li>
              </ul>
              <p>
                You are responsible for the accuracy and suitability of Your Content. Wedspace is a
                planning and collaboration tool; it does not verify guest details, supplier
                information, budgets, schedules, invitations or advice entered by users.
              </p>
            </section>

            <section id="acceptable-use">
              <h2>6. Acceptable use</h2>
              <p>You agree not to:</p>
              <ul>
                <li>use Wedspace unlawfully, to harass or harm someone, or to send unsolicited or deceptive communications;</li>
                <li>access an account, workspace, invitation or data without permission, or share a guest code to enable unauthorised access;</li>
                <li>probe, disrupt, damage or interfere with the service, its security, or another person's use of it;</li>
                <li>introduce malware, automate abusive requests, scrape the service, or bypass access controls or feature restrictions; or</li>
                <li>copy, resell, modify or commercially exploit Wedspace except where the law or our written permission allows it.</li>
              </ul>
              <p>
                We may review reports of misuse and take proportionate steps to protect users and
                the service, including removing content or restricting access as described in
                section 9.
              </p>
            </section>

            <section id="features">
              <h2>7. Features and availability</h2>
              <p>
                Wedspace provides wedding-planning tools, including checklists, budgets, guest and
                RSVP management, invitations, planning guides, seating and room-design tools, shared
                photos, and wedding-team messaging. Feature availability may depend on your device,
                region, workspace role, connection, or whether the workspace has a Wedding Pass.
              </p>
              <p>
                Wedspace does not arrange or guarantee wedding services, verify or endorse suppliers,
                give legal, financial or professional advice, or make bookings on your behalf. You
                are responsible for independently checking supplier terms, availability, prices,
                contracts and important wedding arrangements.
              </p>
              <p>
                The service requires a compatible device and internet access for cloud features.
                We work to keep Wedspace available and reliable but cannot promise that it will
                always be uninterrupted, error-free, compatible with every device, or available
                without maintenance or changes. Keep your own copies of information that is
                important to you.
              </p>
            </section>

            <section id="purchases">
              <h2>8. Wedding Pass and purchases</h2>
              <p>
                Wedspace offers free planning features, including a checklist, budget, a guest list
                for up to 50 people and guest photo uploads during the available photo window. A
                one-time Wedding Pass purchase unlocks additional features for the wedding it is
                applied to, such as an expanded guest list, planning guides, seating and room design,
                invitations, messaging and the shared guest photo album. The features available may
                change as Wedspace develops.
              </p>
              <ul>
                <li>
                  The applicable app store displays the price and currency before you confirm. The
                  purchase is processed by Apple or Google, not by Wedspace, and is subject to the
                  store's payment terms and purchase flow.
                </li>
                <li>
                  The Wedding Pass is a one-time purchase, not a subscription. When verified, it is
                  attached to one wedding workspace and its eligible members can share the unlocked
                  features for that wedding. It cannot be moved to a different wedding through the
                  app.
                </li>
                <li>
                  You can use the store's restore-purchases option where available. Store receipts,
                  refunds, payment disputes and any cancellation rights are handled under the
                  relevant store rules and applicable law. Contact the store for a store-managed
                  refund; contact Wedspace if a verified purchase is not unlocking the correct
                  wedding.
                </li>
                <li>
                  Store refunds, chargebacks or other revocation events may remove Wedding Pass
                  access. Free features and existing wedding data remain subject to the service and
                  retention terms in effect.
                </li>
              </ul>
              <p>
                Nothing in these terms limits any refund, cancellation or other consumer right that
                cannot lawfully be limited.
              </p>
            </section>

            <section id="deletion">
              <h2>9. Suspension, ending use and deletion</h2>
              <p>
                You can stop using Wedspace at any time. You can request account deletion through
                the app or the process on our <Link to="/wedspace-delete-account/">account deletion
                page</Link>. The page explains what happens to workspaces you own, shared workspaces
                and purchase records.
              </p>
              <p>
                We may temporarily restrict access where reasonably needed to investigate suspected
                misuse, protect users or the service, comply with law, or address a security risk.
                Where practical, we will give you notice and an opportunity to resolve the issue. We
                may suspend or end access for a serious or repeated breach of these terms, or where
                we are legally required to do so.
              </p>
              <p>
                If we discontinue a material part of Wedspace, we will take reasonable steps to give
                affected users notice where practical and explain any available way to retrieve
                information. This does not affect information we must retain by law or under the
                retention practices described in our Privacy Policy.
              </p>
            </section>

            <section id="privacy">
              <h2>10. Privacy and retention</h2>
              <p>
                Our <Link to="/wedspace-privacy-policy/">Privacy Policy</Link> describes what
                information Wedspace handles, why it is used, who it may be shared with and how to
                exercise privacy rights. Please read it before using account, workspace or guest
                features.
              </p>
              <p>
                Some content has feature-specific availability periods. For example, wedding chat
                content becomes unavailable three calendar months after the wedding date captured
                when the first chat group is created. Guest photo uploads are available from 90 days
                before the wedding through 7 days after it, and photos are scheduled to expire 97
                days after the wedding. Workspace planning records do not automatically expire
                while the workspace remains active. See the Privacy Policy for details, including
                asynchronous deletion and content retained in shared workspaces.
              </p>
            </section>

            <section id="liability">
              <h2>11. Our responsibility to you</h2>
              <p>
                We provide Wedspace with reasonable care and skill. If you are a consumer, these
                terms do not take away rights that apply to digital content or digital services under
                the laws where you live. In the UK, this includes statutory rights that cannot be
                excluded or restricted by contract.
              </p>
              <p>
                Wedspace is a tool for organising information and collaboration; it is not a backup
                service or a substitute for confirming important details directly with guests,
                venues, suppliers or other professionals. You should keep copies of important
                information and independently verify time-sensitive arrangements.
              </p>
              <p>
                We are responsible for loss or damage that is a foreseeable result of our breach of
                these terms or failure to use reasonable care and skill. We are not responsible for
                loss or damage that was not reasonably foreseeable when you began using Wedspace,
                or for events outside our reasonable control. Nothing in these terms excludes or
                limits liability for fraud, death or personal injury caused by negligence, or any
                other liability that cannot legally be excluded or limited.
              </p>
            </section>

            <section id="changes-law-contact">
              <h2>12. Changes, law and contact</h2>
              <p>
                We may update these terms to reflect changes to Wedspace, our operations or legal
                requirements. We will change the effective date at the top of this page and, where a
                change materially affects your rights, provide notice in the app or by another
                suitable means. If you do not agree to updated terms, stop using the affected
                service. Changes do not apply retrospectively where the law does not allow it.
              </p>
              <p>
                These terms are governed by the laws of England and Wales, except that if you are a
                consumer, mandatory protections and the right to bring proceedings in the courts
                available under the laws of your country of residence continue to apply.
              </p>
              <p>
                <strong>Service provider:</strong> OLUASHIRU LTD
                <br />
                <strong>Terms and support enquiries:</strong>{" "}
                <a href="mailto:oluashiru@outlook.com">oluashiru@outlook.com</a>
              </p>
            </section>
          </article>
        </div>

        <nav className="related-links" aria-label="Wedspace information">
          <Link to="/wedspace-privacy-policy/">Privacy Policy</Link>
          <Link to="/wedspace-support/">Contact support</Link>
          <Link to="/wedspace-delete-account/">Account deletion</Link>
          <Link to="/">Back to Wedspace home</Link>
        </nav>
      </section>
    </>
  );
}
