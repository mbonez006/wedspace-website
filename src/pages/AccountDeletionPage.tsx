import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";

export function AccountDeletionPage() {
  return (
    <>
      <PageMeta
        title="Delete Your Wedspace Account"
        description="How to request deletion of a Wedspace account and what happens to associated wedding data."
      />
      <section className="document-page shell">
        <div className="document-intro">
          <p className="eyebrow">Your account, your choice</p>
          <h1>Delete your Wedspace account</h1>
          <p>
            You can request deletion in the app or by email. Read what happens to your account,
            wedding workspaces, and purchase records before you choose.
          </p>
          <p className="updated"><time dateTime="2026-11-19">Updated 19 November 2026</time></p>
        </div>

        <div className="deletion-layout">
          <article className="document-card deletion-card">
            <section id="in-app">
              <h2>Request deletion in the app</h2>
              <ol>
                <li>Sign in to the Wedspace account you want to delete.</li>
                <li>Open the <strong>More</strong> tab and select <strong>Delete my account</strong>.</li>
                <li>
                  Choose what should happen to each wedding workspace you own: transfer it to
                  another existing member, or delete the owned wedding data for everyone.
                </li>
                <li>
                  Confirm the deletion. If you choose to delete your owned wedding data, type{" "}
                  <strong>DELETE</strong> when prompted.
                </li>
              </ol>
              <div className="warning">
                Deleting an owned wedding removes it for all members. It cannot be restored. Before
                confirming, download or save anything you want to keep.
              </div>
            </section>

            <section id="email-request">
              <h2>Request deletion without signing in</h2>
              <p>
                Email{" "}
                <a href="mailto:oluashiru@outlook.com?subject=Wedspace%20account%20deletion%20request">
                  oluashiru@outlook.com
                </a>{" "}
                from the email address registered to your Wedspace account. Use the subject{" "}
                <strong>Wedspace account deletion request</strong>.
              </p>
              <p>In your message, include the Wedspace account email and choose one of these options:</p>
              <ul>
                <li>
                  <strong>Keep my wedding plans:</strong> name an email address or international
                  phone number for an existing member who should receive ownership of every wedding
                  workspace you own. The recipient must already belong to each workspace.
                </li>
                <li>
                  <strong>Delete my owned wedding data:</strong> ask us to permanently delete every
                  wedding workspace you own for all members.
                </li>
                <li>
                  <strong>I do not own a wedding workspace:</strong> ask us to delete the account
                  and remove your access from shared workspaces.
                </li>
              </ul>
              <p>
                We will verify that the request is yours before deleting the account. Do not send
                your password, sign-in code, payment-card details, or store receipt. If you cannot
                use the registered email address, contact us and we will explain what information
                is needed to verify your identity.
              </p>
              <p>
                After identity is verified, we will complete the request within <strong>30 days</strong>.
                We will contact you if information is missing or we need clarification about
                transferring or deleting an owned workspace.
              </p>
              <a
                className="button button-primary contact-button"
                href="mailto:oluashiru@outlook.com?subject=Wedspace%20account%20deletion%20request"
              >
                Email a deletion request <span aria-hidden="true">→</span>
              </a>
            </section>

            <section id="what-is-deleted">
              <h2>What is deleted</h2>
              <p>
                When the account deletion request is completed, Wedspace deletes the sign-in
                account and removes the account's push-notification tokens and access to wedding
                workspaces and chats.
              </p>
              <h3>If you transfer an owned wedding</h3>
              <p>
                Your account and membership are removed, and ownership is transferred to the
                existing member you identified. The workspace is <strong>not deleted</strong>: its
                plans, guest details, RSVPs, invitations and uploaded design images, photos, chats
                and chat media remain available to the new owner and other authorised members.
                Messages you sent may remain visible to them until the chat retention cutoff
                described below.
              </p>
              <h3>If you delete an owned wedding</h3>
              <p>
                The wedding workspace is deleted for everyone. This removes its planning records,
                guest list and contact details, RSVP and dietary notes, invitations and uploaded
                invitation-design images, membership and access records, guest-photo records and
                files, and chat records and media.
              </p>
              <h3>If you are only a member of someone else's wedding</h3>
              <p>
                Your membership and chat access are removed. The owner's workspace and information
                you contributed to it remain for the owner and other authorised members. Chat
                messages may remain available until the wedding's chat retention cutoff; deleting
                your account does not delete another person's workspace.
              </p>
            </section>

            <section id="retained">
              <h2>Information that may remain</h2>
              <ul>
                <li>
                  <strong>Purchase verification references:</strong> a limited record identifying
                  the store, purchase/transaction reference, product, associated wedding and
                  purchase timing is retained after account or workspace deletion with <strong>no
                  fixed automatic expiry</strong>. It does not contain payment-card details. It is
                  kept for purchase verification and to handle store refund or revocation events.
                </li>
                <li>
                  <strong>Transferred or shared wedding information:</strong> information in a
                  workspace that is transferred or owned by someone else remains until that
                  workspace's owner deletes it. This can include content you added and messages
                  you sent.
                </li>
                <li>
                  <strong>Chat data in a workspace that is not deleted:</strong> chat content
                  becomes unavailable three calendar months after the wedding date captured when
                  the first chat group was created. The service stops providing it at that cutoff;
                  deletion of stored chat records and media then happens asynchronously, so
                  physical removal may take longer.
                </li>
                <li>
                  <strong>Guest photos in a workspace that is not deleted:</strong> photos remain
                  until their normal expiry, 97 days after the wedding. Uploads are accepted from
                  90 days before the wedding through 7 days after. Expired photos stop being served
                  at the cutoff, and cloud object deletion may happen asynchronously.
                </li>
                <li>
                  <strong>Copies outside Wedspace:</strong> information another member downloaded,
                  exported, copied, or sent through another app is outside our control. Apple and
                  Google may also retain purchase records under their own terms and retention
                  practices.
                </li>
              </ul>
              <div className="notice">
                The 3-month chat and 97-day photo periods apply only where the wedding workspace is
                kept. If you choose to delete an owned wedding, its associated chat, photo, and
                invitation-design files are removed as part of that workspace deletion.
              </div>
            </section>

            <section id="contact">
              <h2>Questions or privacy requests</h2>
              <p>
                For help with a deletion request or to make another privacy request, contact{" "}
                <strong>OLUASHIRU LTD</strong> at{" "}
                <a href="mailto:oluashiru@outlook.com">oluashiru@outlook.com</a>. See the{" "}
                <Link to="/wedspace-privacy-policy/">Wedspace Privacy Policy</Link> for more
                information about personal information and your privacy rights.
              </p>
            </section>
          </article>

          <aside className="deletion-summary" aria-label="Deletion request summary">
            <p className="eyebrow">Quick summary</p>
            <h2>Make your request</h2>
            <p>In the app: <strong>More → Delete my account</strong>.</p>
            <p>
              Without the app: email{" "}
              <a href="mailto:oluashiru@outlook.com?subject=Wedspace%20account%20deletion%20request">
                oluashiru@outlook.com
              </a>{" "}
              from your registered account email.
            </p>
            <p>
              We complete verified email requests within 30 days. If you own a workspace, choose
              transfer or deletion before the account can be removed.
            </p>
            <Link to="/wedspace-privacy-policy/">Read the Privacy Policy</Link>
          </aside>
        </div>

        <nav className="related-links" aria-label="Wedspace information">
          <Link to="/wedspace-support/">Contact support</Link>
          <Link to="/wedspace-privacy-policy/">Privacy Policy</Link>
          <Link to="/wedspace-terms-of-service/">Terms of Service</Link>
          <Link to="/">Back to Wedspace home</Link>
        </nav>
      </section>
    </>
  );
}
