import Link from "next/link";
import PtvFrameworkVisual from "./PtvFrameworkVisual";
import ToolsShell from "./tools/ToolsShell";
import ContextDrawing from "./tools/ContextDrawing";
import { ToolFigure } from "./tools/drawings";

const layers = [
  {
    name: "Direct the investment",
    elements: ["Strategic intent and funding logic", "Portfolio flow and shaping", "Demand management"],
  },
  {
    name: "Equip the teams",
    elements: ["Product and initiative clarity", "Team design and ownership", "Delivery rhythm and cadence"],
  },
  {
    name: "Enable the system",
    elements: [
      "Governance and decision rights",
      "Economic flow and lead time",
      "Dependency management",
      "Technical health",
    ],
  },
  {
    name: "Sustain and evolve",
    elements: ["Feedback loops and learning", "Adaptive system maturity", "Adoption and value realisation"],
  },
];

const row = "mx-auto grid max-w-6xl gap-x-16 gap-y-10 border-t-2 border-ink pt-6 lg:grid-cols-[2fr_3fr]";
const heading = "tool-heading text-2xl md:text-3xl";
const body = "mt-4 text-lg leading-relaxed text-quiet";

export default function PathToValueContent() {
  return (
    <ToolsShell>
      <section className="px-6 pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <Link href="/frameworks" className="tool-link text-sm text-quiet">
            All tools
          </Link>
          <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-[2fr_3fr]">
            <div>
              <h1 className="tool-heading text-4xl md:text-5xl">Path to Value</h1>
              <p className="mt-6 text-lg leading-relaxed text-quiet">
                Most assessments hand you a list of gaps and tell you to close them all. Path to Value works out which
                ones matter in your situation, so you know where to start and what can wait.
              </p>
              <a href="#contact" className="tool-link mt-8 inline-block font-semibold">
                Ask about a session
              </a>
            </div>
            <ToolFigure slug="path-to-value" animate />
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className={row}>
          <div>
            <h2 className={heading}>What it looks at</h2>
            <p className={body}>
              Thirteen elements in four layers. Every delivery system has them. What changes is which ones matter most
              right now.
            </p>
            <div className="mt-10 max-w-md">
              <PtvFrameworkVisual />
            </div>
          </div>
          <dl className="space-y-8">
            {layers.map((layer) => (
              <div key={layer.name}>
                <dt className="tool-heading text-lg">{layer.name}</dt>
                <dd>
                  <ul className="mt-2">
                    {layer.elements.map((element) => (
                      <li key={element} className="border-b border-stone py-2.5 text-quiet">
                        {element}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className={row}>
          <div>
            <h2 className={heading}>1. Describe your situation</h2>
            <p className={body}>
              A mining company and a software start-up need different things. We set the model up for how you deliver,
              your scale, sector and regulation, then rate where you are today, practice by practice.
            </p>
          </div>
          <figure>
            <ContextDrawing />
            <figcaption className="mt-4 text-sm text-quiet">Illustrative example</figcaption>
          </figure>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className={row}>
          <div>
            <h2 className={heading}>2. See what to prioritise</h2>
          </div>
          <p className="text-lg leading-relaxed text-quiet">
            The model weighs each gap by how much it affects value in your situation, giving the ranking at the top of
            this page. It draws on published research, including DORA, Prosci and Reinertsen, and on our own years of
            leading delivery. Change what matters most, such as cost or speed, and the order changes with it.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className={row}>
          <div>
            <h2 className={heading}>3. Get your plan</h2>
            <p className={body}>
              Nobody needs a perfect score on everything. You get realistic targets over three stages, with the work
              that helps most at the front.
            </p>
          </div>
          <ToolFigure slug="path-to-value-plan" />
        </div>
      </section>

      <section id="contact" className="bg-ink px-6 py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <h2 className="tool-heading text-3xl md:text-4xl">Find out where to start</h2>
          <div>
            <p className="max-w-prose text-lg leading-relaxed text-white/75">
              A session takes 90 to 120 minutes. It suits portfolio and programme directors, PMO leads and anyone
              setting up a new delivery function or working out what to fix in an existing one.
            </p>
            <a
              href="mailto:info@xpeditepartners.com.au?subject=Path%20to%20Value%20enquiry"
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
