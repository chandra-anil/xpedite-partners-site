import Link from "next/link";
import { hubPhases } from "@/data/tool-phases";
import { programme } from "@/data/worked-example";
import Mark from "./Mark";
import ToolsShell from "./ToolsShell";
import { ToolFigure } from "./drawings";

export default function ToolsHub() {
  return (
    <ToolsShell>
      <section className="px-6 pb-16 pt-32 md:pb-24 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <h1 className="tool-heading max-w-4xl text-4xl sm:text-5xl md:text-6xl">
            Know what your delivery system needs, and what to do first
          </h1>
          <div className="mt-8 grid gap-6 text-lg leading-relaxed text-quiet md:mt-12 md:grid-cols-2 md:gap-16">
            <p>
              Something big is starting, or something big is slipping. Either way, we sit down with your people and
              use these tools to turn what they already know into a clear result.
            </p>
            <p>
              To show what comes out, each drawing here follows the same made-up programme: {programme.summary}.
            </p>
          </div>
        </div>
      </section>

      {hubPhases.map((phase, i) => (
        <section key={phase.id} id={phase.id} className="px-6 pb-20 md:pb-32">
          <div className="mx-auto max-w-6xl border-t-2 border-ink pt-6">
            <div className="grid gap-x-16 gap-y-2 md:grid-cols-[1fr_2fr]">
              <h2 className="tool-heading text-3xl md:text-4xl">{phase.label}</h2>
              <p className="self-end text-lg text-quiet">{phase.description}</p>
            </div>

            <div className="mt-12 grid gap-x-16 gap-y-10 md:mt-16 lg:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="tool-heading text-2xl">{phase.lead.question}</h3>
                <Link
                  href={`/frameworks/${phase.lead.slug}`}
                  className="tool-link mt-4 inline-block font-semibold"
                >
                  {phase.lead.title}
                </Link>
              </div>
              <ToolFigure slug={phase.lead.slug} animate={i === 0} />
            </div>

            <ul className="mt-16 md:mt-24">
              {phase.others.map((tool) => (
                <li key={tool.slug} className="border-t border-stone last:border-b">
                  <Link
                    href={tool.slug === "path-to-value" ? "/path-to-value" : `/frameworks/${tool.slug}`}
                    className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-6 py-6 sm:grid-cols-[6rem_1fr] lg:grid-cols-[1fr_2fr] lg:gap-x-16"
                  >
                    <Mark rows={tool.mark} className="w-[4.5rem] sm:w-24" />
                    <span>
                      <span className="tool-heading block text-lg sm:text-xl">{tool.question}</span>
                      <span className="mt-1 block text-quiet underline-offset-4 group-hover:text-ink group-hover:underline">
                        {tool.title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="bg-ink px-6 py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-16">
          <h2 className="tool-heading text-3xl md:text-4xl">Not sure which one you need?</h2>
          <div>
            <p className="text-lg leading-relaxed text-white/75">
              Tell us what is starting or what is slipping. We will suggest where to begin, and an experienced
              delivery consultant will run the session with you.
            </p>
            <a
              href="mailto:info@xpeditepartners.com.au?subject=Delivery%20system%20tools%20enquiry"
              className="mt-8 inline-block bg-white px-7 py-3.5 font-semibold text-ink hover:bg-orange focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Email us about a session
            </a>
          </div>
        </div>
      </section>
    </ToolsShell>
  );
}
