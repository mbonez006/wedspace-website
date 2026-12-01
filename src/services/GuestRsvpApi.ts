export type GuestRsvpChoice = "attending" | "declined";
export type GuestRsvpStatus = "pending" | GuestRsvpChoice;

export interface GuestRsvpMember {
  id: string;
  firstName: string;
  lastName: string;
  householdName: string;
  rsvp: GuestRsvpStatus;
  dietaryRequirements: string[];
}

export interface GuestRsvpDetails {
  wedding: {
    title: string;
    partnerNames: [string, string];
    date: string;
    venueName?: string;
  };
  guest: GuestRsvpMember;
  rsvpGuests: GuestRsvpMember[];
  rsvpBy?: string;
}

export class GuestRsvpApi {
  private readonly baseUrl: string;

  private constructor(baseUrl: string, private readonly guestToken: string) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }

  static async open(baseUrl: string, invitationCode: string) {
    const api = new GuestRsvpApi(baseUrl, "");
    const result = await api.request<{ guestToken: string }>("/guest/sessions", {
      method: "POST",
      body: { code: invitationCode.trim() },
    }, false);
    return new GuestRsvpApi(baseUrl, result.guestToken);
  }

  getRsvpDetails() {
    return this.request<GuestRsvpDetails>("/guest/rsvp");
  }

  updateRsvp(guestId: string, rsvp: GuestRsvpChoice, dietaryRequirements: string[]) {
    return this.request<{ guestId: string; rsvp: GuestRsvpChoice }>("/guest/rsvp", {
      method: "PUT",
      body: { guestId, rsvp, dietaryRequirements },
    });
  }

  private async request<T>(
    path: string,
    options: { method?: string; body?: unknown } = {},
    authenticated = true,
  ): Promise<T> {
    const headers = new Headers({ Accept: "application/json" });
    if (options.body !== undefined) headers.set("Content-Type", "application/json");
    if (authenticated && this.guestToken) headers.set("x-guest-token", this.guestToken);

    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        method: options.method ?? "GET",
        headers,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer",
      });
    } catch {
      throw new Error("Could not reach the wedding service. Check your connection and try again.");
    }

    const payload: unknown = await response.json().catch(() => undefined);
    if (!response.ok) {
      const errorBody = typeof payload === "object" && payload !== null
        ? payload as { error?: unknown }
        : undefined;
      throw new Error(typeof errorBody?.error === "string" ? errorBody.error : `Request failed (${response.status})`);
    }
    return payload as T;
  }
}
