import { createFileRoute } from "@tanstack/react-router";

import { NextPage, PageHeading } from "@/components/page-heading";
import { Tag } from "@/components/tag";
import { internships } from "@/lib/portfolio";

const title = "Internships | Sri Harshitha Vadapalli";
const description =
  "Internship experience of Sri Harshitha Vadapalli: Artificial Intelligence at Infosys Springboard, Google Cloud Generative AI at SmartBridge and Full Stack Development using Python at Datavalley.";

export const Route = createFileRoute("/internships")({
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
  component: InternshipsPage,
});

function InternshipsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageHeading
        index="02"
        title="Internships"
        intro="Hands-on industry training in artificial intelligence, machine learning, Generative AI and full-stack development, each ending in a working product."
      />
      <ol className="mt-4 divide-y divide-border">
        {internships.map((item) => (
          <li key={item.title} className="grid gap-6 py-12 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
            <div>
              <p className="font-mono text-sm font-medium text-primary">{item.period}</p>
              <p className="mt-2 font-medium">{item.organisation}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl leading-tight sm:text-3xl">{item.title}</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{item.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <NextPage to="/certifications" label="Certifications" />
    </main>
  );
}
