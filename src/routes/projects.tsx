import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { NextPage, PageHeading } from "@/components/page-heading";
import { Tag } from "@/components/tag";
import { projects } from "@/lib/portfolio";

const title = "Projects | Sri Harshitha Vadapalli";
const description =
  "Software and AI projects by Sri Harshitha Vadapalli, including JanConnect AI, a hallucination detection system, a Python quiz website and a smart unit converter.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageHeading
        index="01"
        title="Projects"
        intro="Practical software — from AI platforms built with React, FastAPI and Generative AI to simple, clean web tools that solve everyday problems."
      />
      <ol className="mt-12 space-y-6">
        {projects.map((p, i) => (
          <li
            key={p.title}
            className="grid gap-8 rounded-3xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">Project {String(i + 1).padStart(2, "0")}</span>
                <span
                  className={
                    p.status === "Completed"
                      ? "rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                      : "rounded-full bg-signal/12 px-3 py-1 text-xs font-medium text-signal"
                  }
                >
                  {p.status}
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{p.title}</h2>
              <p className="mt-2 font-medium text-primary">{p.subtitle}</p>
              <p className="mt-5 leading-relaxed text-muted-foreground">{p.description}</p>
              {p.repo ? (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  View code on GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              ) : null}
            </div>
            <div className="lg:border-l lg:border-border lg:pl-8">
              <h3 className="eyebrow">Highlights</h3>
              <ul className="mt-4 space-y-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
                    {h}
                  </li>
                ))}
              </ul>
              <h3 className="eyebrow mt-8">Built with</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <NextPage to="/internships" label="Internships" />
    </main>
  );
}
