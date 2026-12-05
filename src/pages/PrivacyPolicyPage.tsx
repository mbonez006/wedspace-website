import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Wedspace Privacy Policy"
        description="Privacy Policy for the Wedspace wedding-planning app and account-free guest RSVP service, operated by OLUASHIRU LTD."
      />
      <section className="document-page shell">
        <div className="document-intro">
          <p className="eyebrow">A little more clarity</p>
          <h1>Privacy Policy</h1>
          <p>
            This notice explains how Wedspace handles personal information when you plan a wedding,
            collaborate with a wedding team, or use a guest invitation.
          </p>
          <p className="updated"><time dateTime="2026-12-01">Effective 1 December 2026</time></p>
        </div>

        <div className="policy-layout">
          <nav className="contents-card" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              <li><a href="#who-we-are">Who we are</a></li>
              <li><a href="#information">Information we handle</a></li>
              <li><a href="#how-we-use">How and why we use it</a></li>
              <li><a href="#sharing">When information is shared</a></li>
              <li><a href="#international">International processing</a></li>
              <li><a href="#retention">How long we keep it</a></li>
              <li><a href="#security">Security</a></li>
              <li><a href="#your-choices">Your choices and rights</a></li>
              <li><a href="#children">Children and guest invitations</a></li>
              <li><a href="#changes-contact">Changes and contact</a></li>
            </ol>
          </nav>

          <article className="document-card policy-card">
            <section id="who-we-are">
              <h2>1. Who we are and what this notice covers</h2>
              <p>
                Wedspace is a wedding-planning app operated by <strong>OLUASHIRU LTD</strong>, a
                company established in the United Kingdom. OLUASHIRU LTD is the data controller for
                personal information described in this notice.
              </p>
              <p>
                This notice applies to the Wedspace mobile app, account-free guest invitations and
                RSVP pages on the Wedspace website, and the personal information handled through
                those services. Separate third-party websites or services linked from Wedspace have
                their own privacy notices.
              </p>
              <p>
                Wedspace is offered worldwide, with a focus on the United Kingdom and Europe. Where
                local privacy laws give you additional rights, those rights continue to apply.
              </p>
            </section>

            <section id="information">
              <h2>2. Information we handle</h2>
              <p>The information we process depends on the features you and the wedding organiser choose to use.</p>
              <ul>
                <li>
                  <strong>Account and membership information:</strong> email address, account and
                  authentication identifiers, profile or display name, optional phone number, and
                  wedding-team membership, roles and permissions.
                </li>
                <li>
                  <strong>Wedding workspace information:</strong> wedding date and time zone;
                  planning notes, checklists, budgets, supplier details, schedules, design ideas
                  and other information entered into the workspace.
                </li>
                <li>
                  <strong>Guest and invitation information:</strong> names, household details,
                  contact details supplied by the organiser, RSVP answers, invitation status and
                  guest-provided responses. This can include dietary needs or allergies. Some
                  allergy information may reveal health information, so organisers should only add
                  what is needed and ensure they are allowed to share it.
                </li>
                <li>
                  <strong>Photos and other media:</strong> images added to an invitation or wedding
                  photo collection, and images or voice recordings sent in wedding chats. Voice
                  notes are recorded only when you choose the voice-note feature.
                </li>
                <li>
                  <strong>Messages and collaboration:</strong> chat text and media, group
                  membership, and the information needed to show, deliver and manage conversations.
                </li>
                <li>
                  <strong>Notifications and purchases:</strong> a push-notification token for a
                  device where you enable notifications, notification delivery preferences
                  available to us, and limited purchase and transaction references used to verify
                  a Wedding Pass.
                </li>
              </ul>
              <p>
                Authentication tokens are stored securely on your device. Depending on the app
                configuration, some app data may also be stored locally on the device before or
                instead of being synchronised to a cloud wedding workspace.
              </p>
              <div className="notice">
                A wedding organiser may enter information about other people, including guests who
                do not have a Wedspace account. The organiser should make sure they have a lawful
                reason to provide that information and share this notice with the people concerned.
              </div>
            </section>

            <section id="how-we-use">
              <h2>3. How and why we use information</h2>
              <p>We use information to provide the features you request and operate Wedspace, including to:</p>
              <ul>
                <li>create and secure accounts, authenticate members and manage access to wedding workspaces;</li>
                <li>save, organise and share wedding plans, guest lists, RSVP information and other workspace content with authorised members;</li>
                <li>provide guest invitations, RSVP features and wedding photo collections;</li>
                <li>deliver chats, voice notes and notifications, and keep messages available only for the published retention window;</li>
                <li>verify purchases and provide the Wedding Pass features associated with them;</li>
                <li>protect the service, prevent misuse, resolve support requests and meet legal obligations.</li>
              </ul>
              <p>
                For users protected by UK or European data-protection law, the applicable legal
                basis will generally be performance of our contract with you, our legitimate
                interests in operating and securing the service, your consent where a feature or
                law requires it, or compliance with a legal obligation. You can turn off optional
                push notifications in your device settings. Where dietary or allergy notes reveal
                health information, we use them only to provide the wedding-planning functionality
                and where an applicable legal condition permits that processing.
              </p>
              <p>We do not include third-party in-app analytics or crash-reporting services in the released Wedspace app.</p>
            </section>

            <section id="sharing">
              <h2>4. When information is shared</h2>
              <p>
                Wedspace is designed for collaboration. Workspace information is available to
                members according to the roles and permissions set for that wedding. Guest
                invitation information is available to the organiser and authorised wedding
                members; guest-facing details and photo visibility depend on the invitation and
                album features in use.
              </p>
              <p>We use service providers to operate the app:</p>
              <ul>
                <li>
                  <strong>Amazon Web Services (AWS):</strong> account authentication and cloud
                  hosting, APIs, workspace storage, private media storage and real-time chat
                  infrastructure. The live backend is hosted in the AWS Europe (Ireland) region,
                  eu-west-1.
                </li>
                <li>
                  <strong>Expo:</strong> push-notification delivery. Expo forwards notifications
                  to Apple Push Notification service (APNs) for iOS and Firebase Cloud Messaging
                  (FCM) for Android. Push notifications do not include message text or media
                  previews.
                </li>
                <li>
                  <strong>Apple and Google:</strong> in-app purchase processing and verification
                  for the Wedding Pass on their respective platforms. Payment card and billing
                  details are handled by the relevant store, not by Wedspace.
                </li>
              </ul>
              <p>
                If you choose to prepare an invitation for sharing by SMS or a messaging app, that
                action is completed through the app you choose on your device. That provider's own
                privacy terms apply to information you send through it.
              </p>
              <p>
                We do not sell personal information. We may also disclose information if required
                by law, to protect users or the service, or as part of a business transfer, subject
                to applicable law.
              </p>
            </section>

            <section id="international">
              <h2>5. International processing</h2>
              <p>
                The Wedspace backend is hosted in Ireland. Some service providers, including
                push-notification and app-store providers, may process limited information in
                other countries to deliver their services. When personal information is transferred
                internationally, OLUASHIRU LTD will apply transfer safeguards required by
                applicable data-protection law.
              </p>
            </section>

            <section id="retention">
              <h2>6. How long we keep information</h2>
              <ul>
                <li>
                  <strong>Wedding workspaces:</strong> ordinary planning records do not have an
                  automatic expiry date. They remain until the workspace owner deletes the wedding
                  workspace. An account holder deleting their account can transfer an owned
                  workspace to an existing member or choose to delete it.
                </li>
                <li>
                  <strong>Guest photos:</strong> uploads are open from 90 days before a wedding
                  through 7 days after it. Photos become unavailable and are scheduled for deletion
                  97 days after the wedding. The app and API stop serving expired photos at that
                  time; removal of stored objects by cloud lifecycle processes may happen
                  asynchronously.
                </li>
                <li>
                  <strong>Wedding chats and media:</strong> chat content becomes unavailable three
                  calendar months after the wedding date captured when the first chat group is
                  created. Stored message and media deletion is performed asynchronously after the
                  service stops serving the content.
                </li>
                <li>
                  <strong>Account deletion:</strong> deleting an account removes the account and
                  its access. If you are a member of a workspace owned by someone else, your
                  membership is removed but the workspace remains for its owner and other members.
                  If you own a workspace, you must transfer it or choose to delete it for everyone
                  before account removal can complete. See the{" "}
                  <Link to="/wedspace-delete-account/">account deletion instructions</Link> for the
                  options and request process.
                </li>
                <li>
                  <strong>Purchase verification:</strong> limited store and transaction references,
                  the associated Wedding Pass and wedding, and purchase timing are retained after
                  account or workspace deletion with no fixed automatic expiry. These references
                  do not include payment-card details and are used for purchase verification and
                  store refund or revocation handling.
                </li>
              </ul>
              <p>
                Copies that other members have downloaded, exported or shared outside Wedspace,
                and records held independently by Apple or Google, are not deleted by deleting your
                Wedspace account or workspace.
              </p>
            </section>

            <section id="security">
              <h2>7. Security</h2>
              <p>
                We use access controls and cloud security features to protect information. The AWS
                services used for workspace and media storage provide encryption at rest, and
                app-to-service connections use encrypted network connections. Access to shared
                information is limited by wedding membership and feature permissions.
              </p>
              <p>
                Wedding chat content is <strong>not end-to-end encrypted</strong>. Authorised
                backend systems and privileged Wedspace administrators may be able to access
                stored chat content to operate and support the service. No method of electronic
                storage or transmission is completely secure.
              </p>
            </section>

            <section id="your-choices">
              <h2>8. Your choices and privacy rights</h2>
              <p>
                You can manage workspace information through the app, change notification
                permissions in your device settings, and request account deletion from the app.
                Depending on where you live and the law that applies, you may also have the right
                to request access to, correction or deletion of your personal information, to
                restrict or object to some processing, to receive certain information in a
                portable format, or to withdraw consent where processing relies on consent.
              </p>
              <p>
                To make a privacy request, contact{" "}
                <a href="mailto:oluashiru@outlook.com">oluashiru@outlook.com</a>. We may need to
                verify your identity and may ask an organiser to handle a request about information
                they provided for their wedding workspace.
              </p>
              <p>
                If you are in the United Kingdom, you can complain to the{" "}
                <a href="https://ico.org.uk/make-a-complaint/" rel="noreferrer">
                  Information Commissioner's Office (ICO)
                </a>
                . If you are in another country or region, you may contact your local data-protection
                authority.
              </p>
            </section>

            <section id="children">
              <h2>9. Children and guest invitations</h2>
              <p>
                Wedspace accounts are for people aged 18 or older. Under-18 guests may use an
                account-free wedding invitation. An adult should provide and manage information
                about younger children, and should only submit information they are authorised to
                provide.
              </p>
              <p>
                If you believe information about a child has been submitted improperly, contact us
                using the details below and we will review the request.
              </p>
            </section>

            <section id="changes-contact">
              <h2>10. Changes and contact</h2>
              <p>
                We may update this notice as Wedspace changes or when legal requirements change.
                The effective date at the top of this page shows when it was last updated. If a
                change materially affects how information is used, we will provide an appropriate
                notice in the app or by another suitable means.
              </p>
              <p>
                The terms for using Wedspace are set out in our{" "}
                <Link to="/wedspace-terms-of-service/">Terms of Service</Link>.
              </p>
              <p>
                <strong>Data controller:</strong> OLUASHIRU LTD
                <br />
                <strong>Privacy requests:</strong>{" "}
                <a href="mailto:oluashiru@outlook.com">oluashiru@outlook.com</a>
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
