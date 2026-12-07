import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { metadataTitle, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: metadataTitle("Agency Collapse"),
  description: "A proposed civilizational risk and research agenda for measuring whether rising collective capability expands people's agency.",
  alternates: { canonical: siteUrl("/agency-collapse") }
};

const trajectories = [
  {
    title: "Constructive trajectory",
    steps: ["Interaction", "Collective Value Creation", "Recognition", "Legitimate Attribution", "Contributor Ownership", "Expanded Agency", "Belonging"]
  },
  {
    title: "Destructive trajectory",
    steps: ["Interaction", "Collective Value Creation", "Appropriation", "Concentrated Ownership", "Structural Dependency", "Diminished Agency", "Agency Collapse"]
  }
];

const indicators = [
  ["Collective capability", "Track output per hour and task capabilities across time in the same sector or institution."],
  ["Ownership and authority", "Track who controls models, infrastructure, voting rights, and the terms of access."],
  ["Contributor participation", "Estimate the share of income and governing rights held by workers, data contributors, and their representatives."],
  ["Dependency and exit", "Measure viable alternatives, switching costs, portability, and the ability to refuse automated systems without losing essential services."],
  ["Voice and recourse", "Track access to human review, successful appeals, and participation in decisions that affect work or public services."],
  ["Experienced agency", "Survey whether participants report more control over their time, choices, and working conditions. Compare responses across affected groups."]
];

export default function AgencyCollapsePage() {
  return (
    <main className="brain-grid mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-4xl">
        <p className="brand-kicker">Civilizational risk</p>
        <h1 className="brand-title mt-3 break-words text-4xl leading-none sm:text-7xl">Agency Collapse</h1>
        <p className="mt-6 border-l-4 border-signal pl-5 text-lg leading-8 text-white/80">
          A civilization can grow more productive and more intelligent while its people lose the power to determine their own lives.
        </p>
        <p className="mt-4 leading-7 text-white/70">
          Inclusionism proposes Agency Collapse as a theoretical risk that can coexist with prosperity and human survival. Frontier AI can accelerate either trajectory below, depending on who owns and governs the intelligence people help produce.
        </p>
        <Link href="/notes/agency-collapse" className="outline-button mt-5 inline-flex items-center gap-2 px-4 py-3 text-xs">
          Read the canon entry <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </header>

      <section aria-label="Two civilizational trajectories" className="mt-10 grid gap-6 border-y border-white/15 py-7 md:grid-cols-2">
        {trajectories.map(({ title, steps }) => (
          <div key={title} className="min-w-0">
            <h2 className="brand-title text-2xl">{title}</h2>
            <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm leading-6 text-white/80">
              {steps.map((step, index) => (
                <li key={step} className="inline-flex items-baseline gap-2">
                  {index > 0 && <span aria-hidden="true" className="text-signal">→</span>}
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section id="research" className="mt-10 max-w-4xl scroll-mt-24">
        <h2 className="brand-title text-3xl">Research Agenda</h2>
        <p className="mt-4 leading-7 text-white/75">
          Test whether rising capability coincides with a sustained decline in meaningful agency. Compare participants and institutions over time, disaggregate by affected group, and investigate competing explanations. The indicators below are candidates for evaluation. They are neither findings nor a validated index.
        </p>
        <dl className="mt-5 divide-y divide-white/15 border-y border-white/15">
          {indicators.map(([indicator, measure]) => (
            <div key={indicator} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr] sm:gap-4">
              <dt className="font-semibold text-white">{indicator}</dt>
              <dd className="text-sm leading-6 text-white/70">{measure}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 leading-7 text-white/75">
          For related economic research on the value of human inputs to the AI economy, see{" "}
          <a className="text-signal underline" href="https://data.jamesfeltonkeith.com">Your Data, Their Wealth</a>.
        </p>
      </section>
    </main>
  );
}
