import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { GuestRsvpApi, type GuestRsvpChoice, type GuestRsvpDetails, type GuestRsvpMember } from "../services/GuestRsvpApi";

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").trim();

export function GuestRsvpPage() {
  const [code, setCode] = useState("");
  const [api, setApi] = useState<GuestRsvpApi | null>(null);
  const [details, setDetails] = useState<GuestRsvpDetails | null>(null);
  const [rsvpDrafts, setRsvpDrafts] = useState<Record<string, GuestRsvpChoice | null>>({});
  const [dietaryDrafts, setDietaryDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [savingGuestId, setSavingGuestId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const openInvitation = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!apiBaseUrl) {
      setError("Online RSVPs are not available right now. Please contact the couple.");
      return;
    }
    if (!code.trim()) {
      setError("Enter the invitation code shared with you.");
      return;
    }

    setLoading(true);
    setError(null);
    setNotice(null);
    setApi(null);
    setDetails(null);
    try {
      const guestApi = await GuestRsvpApi.open(apiBaseUrl, code);
      const rsvpDetails = await guestApi.getRsvpDetails();
      setApi(guestApi);
      setDetails(rsvpDetails);
      setRsvpDrafts(Object.fromEntries(rsvpDetails.rsvpGuests.map((guest) => [
        guest.id,
        guest.rsvp === "pending" ? null : guest.rsvp,
      ])));
      setDietaryDrafts(Object.fromEntries(rsvpDetails.rsvpGuests.map((guest) => [
        guest.id,
        guest.dietaryRequirements.join("; "),
      ])));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not open this invitation.");
    } finally {
      setLoading(false);
    }
  };

  const submitRsvp = async (event: FormEvent<HTMLFormElement>, guest: GuestRsvpMember) => {
    event.preventDefault();
    if (!api) return;
    const choice = rsvpDrafts[guest.id] ?? (guest.rsvp === "pending" ? null : guest.rsvp);
    if (!choice) {
      setError(`Choose whether ${guest.firstName} can attend before saving.`);
      return;
    }

    setSavingGuestId(guest.id);
    setError(null);
    setNotice(null);
    const dietaryRequirements = (dietaryDrafts[guest.id] ?? guest.dietaryRequirements.join("; "))
      .split(/[;,\n]/)
      .map((value) => value.trim())
      .filter(Boolean)
      .slice(0, 10)
      .map((value) => value.slice(0, 120));

    try {
      await api.updateRsvp(guest.id, choice, dietaryRequirements);
      setDetails((current) => current ? {
        ...current,
        guest: current.guest.id === guest.id
          ? { ...current.guest, rsvp: choice, dietaryRequirements }
          : current.guest,
        rsvpGuests: current.rsvpGuests.map((member) => member.id === guest.id
          ? { ...member, rsvp: choice, dietaryRequirements }
          : member),
      } : current);
      setRsvpDrafts((current) => ({ ...current, [guest.id]: choice }));
      setDietaryDrafts((current) => ({ ...current, [guest.id]: dietaryRequirements.join("; ") }));
      setNotice(`${guest.firstName}’s response has been saved.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : `Could not save ${guest.firstName}’s response.`);
    } finally {
      setSavingGuestId(null);
    }
  };

  const members = details?.rsvpGuests.length ? details.rsvpGuests : details ? [details.guest] : [];

  return (
    <>
      <PageMeta
        title="Wedding RSVP — Wedspace"
        description="Confirm your wedding attendance and dietary requirements using the private code on your invitation. No app download or account is needed."
      />
      <section className="rsvp-page shell" aria-labelledby="rsvp-title">
        <div className="rsvp-intro">
          <p className="eyebrow">A little note for the couple</p>
          <h1 id="rsvp-title">Your RSVP, your way.</h1>
          <p>Reply to your wedding invitation online. No app download or account is needed.</p>
        </div>

        {!details ? (
          <form className="rsvp-card rsvp-code-form" onSubmit={(event) => void openInvitation(event)}>
            <label className="rsvp-label" htmlFor="invitation-code">Your invitation code</label>
            <p className="rsvp-helper" id="invitation-code-help">Enter the private code the couple shared with you.</p>
            <input
              id="invitation-code"
              aria-describedby="invitation-code-help"
              value={code}
              onChange={(event) => setCode(event.target.value.slice(0, 128))}
              placeholder="Your 8-digit code"
              autoComplete="one-time-code"
              autoCapitalize="none"
              autoCorrect="off"
              inputMode="numeric"
              maxLength={128}
              required
              className="rsvp-input rsvp-code-input"
            />
            {error ? <p className="rsvp-error" role="alert">{error}</p> : null}
            <button className="button button-primary rsvp-submit" type="submit" disabled={loading}>
              {loading ? "Opening your invitation…" : "Continue to RSVP"}
            </button>
            <p className="rsvp-privacy">
              Your code only opens the guest invitation. If the couple linked guests, you can reply for each person in that group. It does not open the couple’s planning workspace.
            </p>
          </form>
        ) : (
          <div className="rsvp-content">
            <section className="rsvp-wedding-card" aria-label="Wedding details">
              <p className="eyebrow">You’re replying to</p>
              <h2>{details.wedding.title || details.wedding.partnerNames.join(" & ")}</h2>
              <p className="rsvp-wedding-meta">
                {formatDate(details.wedding.date)}
                {details.wedding.venueName ? ` · ${details.wedding.venueName}` : ""}
              </p>
              {details.rsvpBy ? <p className="rsvp-deadline">Please reply by {formatDate(details.rsvpBy)}.</p> : null}
            </section>

            <div className="rsvp-group-heading">
              <div>
                <p className="eyebrow">Your invitation</p>
                <h2>{members.length > 1 ? "Reply for each guest" : `Hello, ${details.guest.firstName}`}</h2>
              </div>
              {members.length > 1 ? <p>Each person has their own response and dietary requirements.</p> : null}
            </div>

            {members.map((guest) => {
              const selectedChoice = rsvpDrafts[guest.id] ?? (guest.rsvp === "pending" ? null : guest.rsvp);
              const dietaryValue = dietaryDrafts[guest.id] ?? guest.dietaryRequirements.join("; ");
              const attendingId = `rsvp-${guest.id}-attending`;
              const declinedId = `rsvp-${guest.id}-declined`;

              return (
                <form
                  className="rsvp-card rsvp-guest-card"
                  key={guest.id}
                  onSubmit={(event) => void submitRsvp(event, guest)}
                >
                  <div className="rsvp-guest-heading">
                    <div>
                      <p className="rsvp-guest-kicker">Guest</p>
                      <h3>{guest.firstName} {guest.lastName}</h3>
                    </div>
                    <span className={`rsvp-status rsvp-status-${guest.rsvp}`}>
                      {guest.rsvp === "pending" ? "Awaiting reply" : guest.rsvp === "attending" ? "Attending" : "Unable to attend"}
                    </span>
                  </div>

                  <fieldset className="rsvp-choice-group">
                    <legend className="rsvp-label">Will {guest.firstName} be joining?</legend>
                    <div className="rsvp-choice-options">
                      <label className={`rsvp-choice${selectedChoice === "attending" ? " is-selected" : ""}`} htmlFor={attendingId}>
                        <input
                          id={attendingId}
                          name={`rsvp-${guest.id}`}
                          type="radio"
                          value="attending"
                          checked={selectedChoice === "attending"}
                          onChange={() => setRsvpDrafts((current) => ({ ...current, [guest.id]: "attending" }))}
                        />
                        <span>Joyfully accept</span>
                      </label>
                      <label className={`rsvp-choice${selectedChoice === "declined" ? " is-selected" : ""}`} htmlFor={declinedId}>
                        <input
                          id={declinedId}
                          name={`rsvp-${guest.id}`}
                          type="radio"
                          value="declined"
                          checked={selectedChoice === "declined"}
                          onChange={() => setRsvpDrafts((current) => ({ ...current, [guest.id]: "declined" }))}
                        />
                        <span>Unable to attend</span>
                      </label>
                    </div>
                  </fieldset>

                  <label className="rsvp-label" htmlFor={`dietary-${guest.id}`}>
                    Dietary requirements or allergies <span>(optional)</span>
                  </label>
                  <textarea
                    id={`dietary-${guest.id}`}
                    className="rsvp-input rsvp-dietary-input"
                    value={dietaryValue}
                    onChange={(event) => setDietaryDrafts((current) => ({ ...current, [guest.id]: event.target.value }))}
                    placeholder="For example, vegetarian or a nut allergy"
                    rows={3}
                    maxLength={1200}
                  />
                  <p className="rsvp-helper">Separate multiple notes with a semicolon or a new line.</p>
                  <button className="button button-primary rsvp-submit" type="submit" disabled={savingGuestId !== null}>
                    {savingGuestId === guest.id ? "Saving response…" : `Save ${guest.firstName}’s response`}
                  </button>
                </form>
              );
            })}

            {error ? <p className="rsvp-error rsvp-feedback" role="alert">{error}</p> : null}
            {notice ? <p className="rsvp-notice rsvp-feedback" role="status">{notice}</p> : null}
            <button
              className="rsvp-change-code"
              type="button"
              onClick={() => {
                setDetails(null);
                setApi(null);
                setError(null);
                setNotice(null);
              }}
            >
              Use a different invitation code
            </button>
          </div>
        )}

        <p className="rsvp-back-link"><Link to="/">Back to Wedspace</Link></p>
      </section>
    </>
  );
}

function formatDate(value: string) {
  const dateValue = value.slice(0, 10);
  const date = new Date(`${dateValue}T12:00:00`);
  if (Number.isNaN(date.getTime())) return dateValue;
  return date.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
