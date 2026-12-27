import theme from "@/config/theme";

export function Footer() {
  const f = theme.footer;
  return (
    <footer className="foot wrap grid gap-8">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-medium text-[color:var(--ink)]">
        <nav className="flex flex-wrap gap-x-7" aria-label="Footer">
          {[...f.links, ...theme.brand.social].map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href={`mailto:${f.email}`}>{f.email}</a>
      </div>
      <div className="grid gap-1 text-[0.88rem]">
        <p className="max-w-[80ch]">{f.disclaimer}</p>
        <p>
          <a href={f.credit.href} rel="noopener noreferrer">
            {f.credit.text}
          </a>
        </p>
        <p>{f.copyright}</p>
      </div>
    </footer>
  );
}
