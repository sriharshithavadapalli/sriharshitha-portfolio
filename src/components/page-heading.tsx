import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function PageHeading({ index, title, intro }: { index: string; title: string; intro: string }) {
  return (
    <div className="rise-in border-b border-border pb-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" /> Home
      </Link>
      <p className="eyebrow mt-10">
        <span className="text-signal">{index}</span> / Portfolio
      </p>
      <h1 className="mt-4 font-display text-5xl leading-none sm:text-7xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
    </div>
  );
}

export function NextPage({ to, label }: { to: "/projects" | "/internships" | "/certifications"; label: string }) {
  return (
    <Link
      to={to}
      className="group mt-16 flex items-center justify-between gap-6 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary sm:p-8"
    >
      <span>
        <span className="eyebrow block">Next</span>
        <span className="mt-2 block font-display text-2xl sm:text-3xl">{label}</span>
      </span>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1">
        <ArrowRight aria-hidden="true" className="size-5" />
      </span>
    </Link>
  );
}
