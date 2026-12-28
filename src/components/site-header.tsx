import { Link } from "@tanstack/react-router";
import { profile } from "@/lib/portfolio";

const navLink =
  "rounded-full px-2.5 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground sm:px-4 sm:text-sm";
const navActive = { className: "bg-secondary text-foreground" };

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label={`${profile.name} — home`} className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary font-display text-sm text-primary-foreground">
            SH
          </span>
          <span className="hidden truncate text-sm font-medium md:block">{profile.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-1">
          <Link to="/projects" className={navLink} activeProps={navActive}>
            Projects
          </Link>
          <Link to="/internships" className={navLink} activeProps={navActive}>
            Internships
          </Link>
          <Link to="/certifications" className={navLink} activeProps={navActive}>
            Certifications
          </Link>
          <a
            href="#contact"
            className="ml-2 hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:block"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
