import Link from "next/link";
import type { XdsTool } from "@/data/xds-tools";
import ToolsShell from "./tools/ToolsShell";
import { ToolFigure } from "./tools/drawings";

export default function ToolDetailContent({ tool }: { tool: XdsTool }) {
  return (
    <ToolsShell>
      <section className="px-6 pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <Link href="/frameworks" className="tool-link text-sm text-quiet">
            All tools
          </Link>
          <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-[2fr_3fr]">
            <div>
              <h1 className="tool-heading text-4xl md:text-5xl">{tool.title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-quiet">{tool.heroDescription}</p>
              <a href="#contact" className="tool-link mt-8 inline-block font-semibold">
                Ask about a session
              </a>
            </div>
            <ToolFigure slug={tool.slug} animate />
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 border-t-2 border-ink pt-6 lg:grid-cols-[2fr_3fr]">
          <h2 className="tool-heading text-2xl md:text-3xl">{tool.problemTitle}</h2>
          <ul className="space-y-4 text-lg leading-relaxed">
            {tool.problemPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 border-t-2 border-ink pt-6 lg:grid-cols-[2fr_3fr]">
          <h2 className="tool-heading text-2xl md:text-3xl">How a session runs</h2>
          <ol className="space-y-8">
            {tool.howItWorks.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[2rem_1fr]">
                <span className="tool-heading text-lg">{i + 1}</span>
                <div>
                  <h3 className="tool-heading text-lg">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-quiet">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 border-t-2 border-ink pt-6 lg:grid-cols-[2fr_3fr]">
          <h2 className="tool-heading text-2xl md:text-3xl">What you leave with</h2>
          <div>
            <ul>
              {tool.outputs.map((output) => (
                <li key={output} className="border-b border-stone py-3 text-lg first:pt-0">
                  {output}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-quiet">Most useful to: {tool.audience.join(", ")}.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-ink px-6 py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <h2 className="tool-heading text-3xl md:text-4xl">See what it finds in your organisation</h2>
          <div>
            <p className="max-w-prose text-lg leading-relaxed text-white/75">
              An experienced delivery consultant sets the tool up for your situation, runs the session with you and
              talks through the result.
            </p>
            <a
              href={`mailto:info@xpeditepartners.com.au?subject=${encodeURIComponent(`${tool.title} enquiry`)}`}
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
