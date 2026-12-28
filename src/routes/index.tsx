import { createFileRoute, Link } from "@tanstack/react-router";
import type { MouseEvent } from "react";
import { ArrowUpRight, Brain, Clapperboard, Download, Mail, MessagesSquare, Music, Zap } from "lucide-react";

import portrait from "@/assets/sri-harshitha-portrait.jpg.asset.json";
import resume from "@/assets/Sri-Harshitha-Vadapalli-Resume.pdf.asset.json";
import { Tag } from "@/components/tag";
import {
  certifications,
  education,
  hobbies,
  internships,
  projects,
  skills,
  strengths,
} from "@/lib/portfolio";

const title = "Sri Harshitha Vadapalli | Computer Science Engineering Portfolio";
const description =
  "Explore the professional portfolio of Sri Harshitha Vadapalli, a Computer Science Engineering graduate showcasing technical skills, software development projects, internships, certifications, achievements, key strengths and Hobbies.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: portrait.url, fetchPriority: "high" }],
  }),
  component: Index,
});

const unique = (values: string[]) => Array.from(new Set(values));

const sections = [
  {
    to: "/projects",
    index: "01",
    label: "Projects",
    count: projects.length,
    summary: projects.map((p) => p.title).join(" · "),
  },
  {
    to: "/internships",
    index: "02",
    label: "Internships",
    count: internships.length,
    summary: unique(internships.map((i) => i.organisation.split(" · ")[0] ?? i.organisation)).join(" · "),
  },
  {
    to: "/certifications",
    index: "03",
    label: "Certifications",
    count: certifications.length,
    summary: unique(certifications.map((c) => c.issuer)).join(" · "),
  },
] as const;

const strengthIcons = [Brain, Zap, MessagesSquare];
const hobbyIcons = [Music, Clapperboard];

/**
 * A page shown inside another page (such as an editor preview) may not be allowed to save
 * files, and the click then does nothing. There, open the resume in a new tab instead.
 */
function openResumeWhenEmbedded(event: MouseEvent<HTMLAnchorElement>) {
  if (window.self === window.top) return;
  event.preventDefault();
  window.open(resume.url, "_blank", "noopener");
}

function Index() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="rise-in">
          <h1 className="font-display text-primary text-5xl leading-[1.02] sm:text-6xl md:text-5xl lg:text-7xl">
            Sri Harshitha
            <br />
            Vadapalli
          </h1>
          <p className="mt-7 flex flex-col gap-x-4 gap-y-1 text-xl font-medium sm:flex-row sm:items-center sm:text-2xl md:flex-col md:items-start lg:flex-row lg:items-center">
            <span>Software Engineer</span>
            <span aria-hidden="true" className="hidden h-px w-8 bg-signal sm:block md:hidden lg:block" />
            <span>Data Analyst</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Results-driven Computer Science undergraduate with knowledge of software development, web
            technologies, Artificial Intelligence and Generative AI. Hands-on experience building responsive web
            applications and modern user interfaces, backed by strong problem-solving and collaboration skills.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={resume.url}
              download="Sri-Harshitha-Vadapalli-Resume.pdf"
              target="_blank"
              rel="noopener"
              onClick={openResumeWhenEmbedded}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Download aria-hidden="true" className="size-4" /> Download resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:hidden"
            >
              <Mail aria-hidden="true" className="size-4" /> Contact
            </a>
            <div className="rounded-2xl border border-border bg-card px-5 py-2.5">
              <p className="eyebrow">B.Tech CSE</p>
              <p className="mt-1 font-display text-lg leading-none">Class of 2027</p>
            </div>
          </div>
        </div>
        <div className="rise-in relative mx-auto w-full max-w-xs sm:max-w-sm md:max-w-none" style={{ animationDelay: "120ms" }}>
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border border-primary/25 sm:-right-5 sm:-top-5"
          />
          <img
            src={portrait.url}
            alt="Portrait of Sri Harshitha Vadapalli in a navy blazer"
            width={960}
            height={1106}
            fetchPriority="high"
            className="relative aspect-[960/1106] w-full rounded-[2rem] object-cover shadow-portrait"
          />
        </div>
      </section>

      <section aria-label="Sections" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl divide-y divide-border px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {sections.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="group flex flex-col justify-between gap-10 py-8 transition-colors hover:bg-accent/60 md:px-6 md:py-10 md:first:pl-0 md:last:pr-0 lg:px-8"
            >
              <div className="flex items-start justify-between">
                <span className="eyebrow">
                  <span className="text-signal">{s.index}</span> / {s.count} listed
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                />
              </div>
              <div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-2xl lg:text-4xl">{s.label}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{s.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <p className="eyebrow">Technical skills</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">What I work with</h2>
          <dl className="mt-8 divide-y divide-border border-y border-border">
            {skills.map((group) => (
              <div key={group.label} className="grid gap-3 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="pt-1 text-sm font-medium text-muted-foreground">{group.label}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="eyebrow">Education</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Where I studied</h2>
          <ol className="mt-8 space-y-4">
            {education.map((e) => (
              <li key={e.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="eyebrow">{e.when}</span>
                  <span className="font-mono text-sm font-medium text-signal">{e.score}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug">{e.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.place}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <p className="eyebrow">Key strengths</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">What I bring</h2>
            <ul className="mt-8 space-y-3">
              {strengths.map((s, i) => {
                const Icon = strengthIcons[i] ?? Brain;
                return (
                  <li key={s} className="flex items-center gap-4 rounded-2xl border border-border bg-background p-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-signal">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="font-medium">{s}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Hobbies</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Beyond the code</h2>
            <ul className="mt-8 space-y-3">
              {hobbies.map((h, i) => {
                const Icon = hobbyIcons[i] ?? Music;
                return (
                  <li key={h} className="flex items-center gap-4 rounded-2xl border border-border bg-background p-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-signal">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="font-medium">{h}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
