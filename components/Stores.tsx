import theme from "@/config/theme";

export function Stores({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <div className={`stores ${dark ? "dark" : ""} ${className}`}>
      <a className="store" href={theme.brand.stores.apple} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M17.05 12.54c-.03-2.9 2.37-4.29 2.48-4.36-1.35-1.97-3.45-2.24-4.2-2.27-1.79-.18-3.49 1.05-4.4 1.05-.9 0-2.3-1.03-3.79-1-1.95.03-3.74 1.13-4.75 2.88-2.02 3.5-.52 8.7 1.46 11.55.97 1.4 2.12 2.96 3.63 2.9 1.46-.05 2.01-.94 3.78-.94 1.76 0 2.26.94 3.8.91 1.57-.02 2.57-1.42 3.53-2.82 1.11-1.62 1.57-3.19 1.6-3.27-.04-.02-3.1-1.19-3.14-4.63zM14.16 4c.8-.98 1.35-2.33 1.2-3.68-1.16.05-2.57.77-3.4 1.74-.75.87-1.4 2.25-1.23 3.57 1.3.1 2.62-.66 3.43-1.63z" />
        </svg>
        <span>
          <small>Download on the</small>
          <b>App Store</b>
        </span>
      </a>
      <a className="store" href={theme.brand.stores.google} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path fill="#00C3FF" d="M3.3 1.4c-.3.3-.4.7-.4 1.2v18.8c0 .5.1.9.4 1.2L13.4 12z" />
          <path fill="#00E07A" d="M3.3 1.4 13.4 12l3.3-3.4L5 1.5c-.7-.4-1.3-.4-1.7-.1z" />
          <path fill="#FF3B47" d="M3.3 22.6c.4.3 1 .3 1.7-.1l11.7-7.1-3.3-3.4z" />
          <path fill="#FFC400" d="m16.7 8.6-3.3 3.4 3.3 3.4 4-2.4c1.1-.7 1.1-1.4 0-2z" />
        </svg>
        <span>
          <small>Get it on</small>
          <b>Google Play</b>
        </span>
      </a>
    </div>
  );
}
