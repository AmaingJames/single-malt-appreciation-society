import type { Metadata } from "next";
import Link from "next/link";
import { Abertura, Fecho, JsonLd, Rotulo, Secao } from "@/components/site/ui";
import { SITE } from "@/lib/site/dados";
import { GUIAS } from "@/lib/site/guias";

export const metadata: Metadata = {
  title: "Scotch Whisky Distilleries to Visit: A to Z Guide",
  description:
    "An A to Z of Scotch whisky distilleries that welcome visitors, from Aberlour to Springbank, across Speyside, Islay, Campbeltown and the Lowlands, with a visiting guide for each.",
  alternates: { canonical: "/distilleries" },
};

/** In the order of James's 7-day whisky tours: Lowlands, Campbeltown, Islay, then Speyside. */
const REGIOES = ["Lowland", "Campbeltown", "Islay", "Speyside"].filter((r) =>
  GUIAS.some((d) => d.regiao === r),
);
const EM_ORDEM = REGIOES.flatMap((r) => GUIAS.filter((d) => d.regiao === r));
const nomeRegiao = (r: string) => (r === "Lowland" ? "Lowlands" : r);

const DADOS = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Scotch whisky distilleries to visit, A to Z",
  itemListElement: EM_ORDEM.map((d, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `${d.nome} Distillery`,
    url: `${SITE}/distilleries/${d.slug}`,
  })),
};

export default function Destilarias() {
  return (
    <>
      <Abertura
        rotulo="Free guide"
        titulo={
          <>
            Scotch whisky distilleries to visit,{" "}
            <span className="text-oak-light">A to Z.</span>
          </>
        }
        intro={
          <p>
            {GUIAS.length} Scottish distilleries that welcome visitors, region
            by region in the order of our founder James&apos;s 7-day whisky
            tours, each with its own visiting guide: the story, the whiskies to
            try and what to know before you go. Opening times and tours change,
            so check the distillery&apos;s own website before you travel. New to
            the regions? Read our{" "}
            <Link
              href="/blog/scotch-whisky-regions"
              className="text-oak-light underline underline-offset-4"
            >
              guide to the Scotch whisky regions
            </Link>
            .
          </p>
        }
      >
        <nav
          aria-label="Distilleries by region"
          className="flex flex-col gap-3"
        >
          {REGIOES.map((r) => (
            <div
              key={r}
              className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5"
            >
              <span className="w-[110px] shrink-0 text-[13px] font-semibold uppercase tracking-[0.18em] text-oak-light">
                {nomeRegiao(r)}
              </span>
              {GUIAS.filter((d) => d.regiao === r).map((d) => (
                <Link
                  key={d.slug}
                  href={`/distilleries/${d.slug}`}
                  className="text-[15.5px] text-parchment/85 underline-offset-4 hover:text-oak-light hover:underline"
                >
                  {d.nome}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </Abertura>

      <Secao fundo="liso">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-16">
          {REGIOES.map((r) => (
            <section
              key={r}
              id={nomeRegiao(r).toLowerCase()}
              className="scroll-mt-24"
            >
              <h2 className="mb-8 font-display text-[clamp(30px,4.8vw,42px)] font-medium leading-tight text-oak-light">
                {nomeRegiao(r)}
              </h2>
              <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                {GUIAS.filter((d) => d.regiao === r).map((d) => (
                  <li key={d.slug} id={d.slug} className="scroll-mt-24">
                    <Link
                      href={`/distilleries/${d.slug}`}
                      className="group flex flex-col gap-3"
                    >
                      <img
                        src={`/img/site/dist/${d.slug}.webp`}
                        alt={`${d.nome} Distillery`}
                        width={800}
                        height={500}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-[16px] border border-oak/25 object-cover transition group-hover:border-oak-light/60"
                      />
                      <Rotulo>{d.local}</Rotulo>
                      <h3 className="font-display text-[clamp(26px,3.6vw,32px)] font-medium leading-tight group-hover:text-oak-light">
                        {d.nome} Distillery
                      </h3>
                      <p className="text-[16.5px] leading-relaxed text-parchment/80">
                        {d.intro}
                      </p>
                      <span className="text-[15.5px] text-oak-light underline-offset-4 group-hover:underline">
                        Read the visiting guide
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Secao>

      <Fecho
        titulo={
          <>
            Want to visit the regions{" "}
            <span className="text-oak-light">with someone who knows them?</span>
          </>
        }
        texto="Members get the Whisky Maps and the only way onto the Society's members-only distillery tours of Scotland."
      />
      <JsonLd dados={DADOS} />
    </>
  );
}
