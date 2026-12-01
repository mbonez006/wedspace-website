const appStoreUrl = "https://apps.apple.com/gb/search?term=Wedspace";
const googlePlayUrl = "https://play.google.com/store/apps/details?id=app.wedspace.weddingplanner";

export function StoreBadges({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`store-badges${compact ? " store-badges-compact" : ""}`}>
      <a
        className="store-badge app-store-badge"
        href={appStoreUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Find Wedspace on the Apple App Store"
      >
        <img src="/assets/app-store-badge.svg" alt="Download on the App Store" />
      </a>
      <a
        className="store-badge play-store-badge"
        href={googlePlayUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Get Wedspace on Google Play"
      >
        <img src="/assets/google-play-badge.png" alt="Get it on Google Play" />
      </a>
    </div>
  );
}
