import { useState, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/portfolio";

const mailtoHref = `mailto:${profile.email}`;

const contacts = [
  { label: "Email", value: profile.email, href: mailtoHref, external: false },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, external: false },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, external: true },
  { label: "GitHub", value: profile.githubLabel, href: profile.github, external: true },
];

export function SiteFooter() {
  const [emailCopied, setEmailCopied] = useState(false);

  // The link opens the visitor's mail app. A computer with no mail app set up does nothing on
  // such a link, so the address is also copied and the card says so.
  function handleEmailClick(event: MouseEvent<HTMLAnchorElement>) {
    navigator.clipboard?.writeText(profile.email).then(
      () => {
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2500);
      },
      () => undefined,
    );
    // Inside another page (such as an editor preview) the mail app can only be reached from a new window.
    if (window.self !== window.top) {
      event.preventDefault();
      window.open(mailtoHref, "_blank", "noopener");
    }
  }

  return (
    <footer id="contact" className="scroll-mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-primary-foreground/60">
          Contact
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-2xl leading-[1.2] sm:text-4xl">
          {profile.quote}
        </h2>
        <ul className="mt-8 flex flex-wrap gap-px overflow-hidden rounded-2xl bg-primary-foreground/15">
          {contacts.map((c) => (
            <li key={c.label} className="flex-auto bg-primary">
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                {...(c.href === mailtoHref ? { onClick: handleEmailClick } : {})}
                className="group flex h-full items-start justify-between gap-4 p-4 transition-colors hover:bg-primary-foreground/5 sm:p-5"
              >
                <span>
                  <span className="block text-sm text-primary-foreground/60" aria-live="polite">
                    {c.href === mailtoHref && emailCopied ? "Email address copied" : c.label}
                  </span>
                  <span className="mt-1 block whitespace-nowrap text-sm font-medium sm:text-[15px]">
                    {c.value}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground"
                />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm text-primary-foreground/60">
          <span>{profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
