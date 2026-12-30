import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Bar from "@/components/Bar";
import Logo from "@/components/Logo";
import Screen, { SHAPES } from "@/components/Screen";
import { isLang } from "@/content/types";
import { UI } from "@/content/ui";
import { WORK } from "@/content/work";
import { pageMetadata } from "@/lib/routes";

type Props = PageProps<"/[lang]/[work]">;

export const dynamicParams = false;
export const generateStaticParams = () => WORK.map((w) => ({ work: w.id }));

async function find(params: Props["params"]) {
  const { lang, work: id } = await params;
  const index = WORK.findIndex((w) => w.id === id);
  if (!isLang(lang) || index < 0) notFound();
  return { lang, work: WORK[index], next: WORK[(index + 1) % WORK.length] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, work } = await find(params);
  return pageMetadata(lang, work);
}

export default async function Case({ params }: Props) {
  const { lang, work, next } = await find(params);
  return (
    <>
      <Bar lang={lang} path={`/${work.id}`} />
      <main id="main" tabIndex={-1}>
        <section className="case__top">
          <h1><Logo work={work} color /></h1>
          <p className="site__what">{work.what[lang]}</p>
          <p className="site__role">{work.role[lang]}<span>{work.when[lang]}</span></p>
        </section>
        <section className="case__show" aria-hidden style={work.brand && { "--hot": work.brand.color, "--on-hot": work.brand.on, "--tick": work.brand.color } as React.CSSProperties}>
          <div className="device" data-shape={SHAPES[work.id]}><Screen id={work.id} lang={lang} /></div>
        </section>
        <section className="site__path">
          <h2>{UI.project[lang]}</h2>
          <div className="site__prose">{work.project.map((p) => <p key={p.en}>{p[lang]}</p>)}</div>
        </section>
        <section className="site__path">
          <h2>{UI.contribution[lang]}</h2>
          <div className="site__prose">{work.contribution.map((p) => <p key={p.en}>{p[lang]}</p>)}</div>
        </section>
        <section className="site__path">
          <h2>{UI.tech[lang]}</h2>
          <ul className="case__tags">{work.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </section>
        <section className="site__path">
          <h2>{UI.links[lang]}</h2>
          <p className="case__links">
            {work.links.map((l) => <a key={l.url} className="site__link" href={l.url} data-umami-event="project-link" data-umami-event-project={work.name} target="_blank" rel="noopener">{l.label[lang]}</a>)}
          </p>
        </section>
        <Link className="case__next" href={`/${lang}/${next.id}`}><span>{UI.next[lang]}</span><b>{next.name}</b></Link>
      </main>
    </>
  );
}
