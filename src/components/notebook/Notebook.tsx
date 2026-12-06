import type { ReactNode } from "react";
import { certs, education, experiments, profile, sideProjects, toolbox, wins } from "@/lib/profile";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "./Reveal";

const contents = [
  ["01", "About", "#about"],
  ["02", "Toolbox", "#toolbox"],
  ["03", "Experiments", "#experiments"],
  ["04", "Wins", "#wins"],
  ["05", "Contact", "#contact"],
] as const;

function Entry({ id, no, title, aside, children }: { id: string; no: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <Reveal id={id} className="relative mt-16 scroll-mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h2>
          <span className="label mr-3 align-[3px] !text-rust">{no}</span>
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </Reveal>
  );
}

function Hero() {
  return (
    <header className="relative">
      <p data-tex className="label">
        Research notebook · No. 001
      </p>

      <h1 className="relative mt-8 font-display text-[56px] leading-[64px] font-semibold tracking-[-0.02em] min-[720px]:text-[92px] min-[720px]:leading-[96px]">
        <span data-tex className="block">
          Zubair
        </span>
        <span data-tex className="block w-fit italic text-rust">
          Ahmed
        </span>
        <svg
          className="scribble pointer-events-none absolute -bottom-2 left-0 h-4 w-[min(300px,70%)] text-rust/70"
          viewBox="0 0 300 16"
          fill="none"
          aria-hidden="true"
        >
          <path pathLength={1} d="M3 11c40-6 90-9 140-6s100 3 154-4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </h1>

      <p className="mt-8 max-w-[33em] text-ink-2">
        I build <mark>complete things, not demos</mark>: an ML tool that catches fake payment screenshots, a laptop that
        senses motion through WiFi, systems code that runs on real machines, and algorithms fast enough to win contests.
      </p>
      <p className="label mt-4">CS @ FAST NUCES · class of &apos;27 · {profile.location}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#experiments"
          className="rounded-[4px_8px_5px_9px] bg-ink px-5 py-2 font-mono text-[13px] leading-6 tracking-wide text-paper no-underline transition hover:-rotate-1 hover:bg-rust"
        >
          Read the experiments ↓
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="rounded-[4px_8px_5px_9px] border-[1.5px] border-ink px-5 py-[7px] font-mono text-[13px] leading-6 tracking-wide text-ink no-underline transition hover:rotate-1"
        >
          Say hello
        </a>
      </div>

      <aside className="sticky-note tape relative mt-10 w-fit max-w-[260px] -rotate-2 px-5 pt-5 pb-4 min-[960px]:absolute min-[960px]:top-24 min-[960px]:right-0 min-[960px]:mt-0 min-[960px]:rotate-3">
        status: open to internships &amp; full-time roles in <u>ML</u>, backend &amp; systems ✓
      </aside>

      <nav aria-label="Contents" className="mt-12">
        <p className="label">Contents</p>
        <ol className="mt-0 flex flex-wrap gap-x-6">
          {contents.map(([no, name, href]) => (
            <li key={no}>
              <a href={href} className="group no-underline">
                <span className="font-mono text-[12px] text-muted">{no}</span>{" "}
                <span className="font-hand text-[24px] font-semibold text-pen group-hover:underline">{name}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}

function About() {
  return (
    <Entry id="about" no="01" title="About">
      <div className="grid gap-x-10 min-[960px]:grid-cols-[1fr_250px]">
        <div className="text-ink-2">
          <p>
            I&apos;m a final-year computer science student at FAST NUCES who started with competitive programming and
            never stopped wanting things to be <em>fast</em> and <em>correct</em>. These days I point that energy at
            machine learning and systems: training the model, wrapping it in an API, and getting it onto a machine
            where someone actually uses it.
          </p>
          <p>
            Every entry in this notebook is something I built, broke and rebuilt{" "}
            <span className="hand">until someone could actually use it.</span>
          </p>
        </div>
        <dl className="tape relative mt-10 -rotate-1 bg-white px-5 pt-5 pb-3 shadow-[0_14px_24px_-14px_rgba(0,0,0,.45)] min-[960px]:mt-0">
          {[
            ["based in", profile.location],
            ["studying", "BS CS · FAST NUCES"],
            ["graduating", "2027"],
            ["ranked", "1st · FPSC 2025"],
            ["competed", "ICPC Asia Regional"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-3 border-b border-dashed border-ink/15 last:border-0">
              <dt className="label !text-[11px]">{k}</dt>
              <dd className="text-right text-[15px]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Entry>
  );
}

function Toolbox() {
  return (
    <Entry id="toolbox" no="02" title="Toolbox">
      <dl>
        {toolbox.map((row) => (
          <div key={row.label} className="grid min-[720px]:grid-cols-[150px_1fr]">
            <dt className="hand">{row.label}</dt>
            <dd className="flex min-w-0 flex-wrap text-ink-2">
              {row.items.map((item, i) => (
                <span key={item} className="whitespace-nowrap">
                  {(row.mark as readonly string[]).includes(item) ? <mark>{item}</mark> : item}
                  {i < row.items.length - 1 && <span className="mx-2 text-muted">·</span>}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Entry>
  );
}

function Experiments() {
  return (
    <Entry
      id="experiments"
      no="03"
      title="Experiments"
      aside={<p className="hand -rotate-2 text-[22px]">real problems, real code ↓</p>}
    >
      <div>
        {experiments.map((x) => (
          <article key={x.no} className="relative border-t border-dashed border-ink/20 pt-8 pb-8 first:border-0 first:pt-4">
            <p className="label">
              Exp. {x.no} · {x.year} · {x.field}
            </p>
            <h3 className="mt-1">
              {x.live || x.repo ? (
                <a href={x.live ?? x.repo} target="_blank" rel="noopener" className="no-underline hover:underline">
                  {x.title}
                </a>
              ) : (
                x.title
              )}
            </h3>
            <p className="italic text-muted">{x.tagline}</p>
            <dl className="mt-4 grid gap-x-4 min-[720px]:grid-cols-[88px_1fr]">
              <dt className="hand !text-rust">question</dt>
              <dd className="text-ink-2">{x.question}</dd>
              <dt className="hand !text-rust">method</dt>
              <dd className="text-ink-2">{x.method}</dd>
              <dt className="hand !text-rust">result</dt>
              <dd className="text-ink-2">{x.result}</dd>
            </dl>
            <div className="mt-4 flex flex-wrap items-center">
              {x.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
              {x.live && (
                <a href={x.live} target="_blank" rel="noopener" className="ink-link mb-1.5 ml-1 font-mono text-[13px]">
                  try it live ↗
                </a>
              )}
              {x.repo && (
                <a href={x.repo} target="_blank" rel="noopener" className="ink-link mb-1.5 ml-1 font-mono text-[13px]">
                  read the code ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-8">Smaller experiments</h3>
      <ul className="mt-2">
        {sideProjects.map((p) => (
          <li key={p.title} className="flex flex-wrap items-baseline gap-x-3">
            <span className="text-muted">✎</span>
            {p.repo ? (
              <a href={p.repo} target="_blank" rel="noopener" className="ink-link font-semibold">
                {p.title}
              </a>
            ) : (
              <span className="font-semibold">{p.title}</span>
            )}
            <span className="text-ink-2">{p.note}</span>
            <span className="font-mono text-[12px] text-muted">{p.stack}</span>
          </li>
        ))}
      </ul>
    </Entry>
  );
}

function Wins() {
  return (
    <Entry id="wins" no="04" title="Wins">
      <ul>
        {wins.map((w, i) => (
          <li key={w.title + w.year} className="grid grid-cols-[72px_1fr] gap-x-4 py-4">
            <div className="relative grid h-16 place-items-center font-display text-[26px] font-bold text-rust">
              {w.place}
              {i === 0 && (
                <svg className="scribble pointer-events-none absolute inset-0 h-full w-full text-rust" viewBox="0 0 72 64" fill="none" aria-hidden="true">
                  <path
                    pathLength={1}
                    d="M50 9C34 2 9 9 6 29c-3 19 16 31 34 29 19-2 30-15 27-31-2-11-12-18-25-18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
            <div>
              <h3 className="!text-[20px]">
                {w.title} <span className="font-mono text-[13px] font-normal text-muted">{w.year}</span>
              </h3>
              <p className="text-ink-2">{w.note}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="hand mt-2 rotate-[-1deg] text-right">← two years on the FPSC podium</p>
    </Entry>
  );
}

function Credentials() {
  return (
    <Reveal className="mt-16 grid gap-x-12 gap-y-8 min-[720px]:grid-cols-2">
      <div>
        <h2>Certificates</h2>
        <ul>
          {certs.map((c) => (
            <li key={c.title} className="flex items-baseline justify-between gap-3 border-b border-dashed border-ink/15">
              <span>{c.title}</span>
              <span className="label shrink-0 !text-[11px]">{c.by}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Education</h2>
        <ul>
          {education.map((e) => (
            <li key={e.what} className="border-b border-dashed border-ink/15">
              <span className="label !text-[11px]">{e.years}</span>
              <p className="!mt-0">
                {e.what} <span className="text-muted">· {e.where}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

function Contact() {
  return (
    <Entry id="contact" no="05" title="Say hello">
      <p className="max-w-[32em] text-ink-2">
        Hiring for an internship or a full-time role, want a research collaborator, or have a problem that needs a real
        tool? Email is the fastest way to reach me.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="font-display text-[26px] leading-[32px] font-semibold break-all text-ink underline decoration-rust/40 decoration-2 underline-offset-[6px] hover:decoration-rust min-[720px]:text-[34px] min-[720px]:leading-[64px]"
        >
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />
      </div>
      <ul className="mt-8 grid gap-x-10 min-[560px]:grid-cols-2">
        {profile.links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener"
              className="group flex items-baseline justify-between border-b border-dashed border-ink/20 no-underline"
            >
              <span className="label">{l.label}</span>
              <span className="text-ink group-hover:text-rust">
                {l.handle} <span aria-hidden="true">↗</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Entry>
  );
}

export function Notebook() {
  return (
    <main id="sheet" className="sheet">
      <Hero />
      <About />
      <Toolbox />
      <Experiments />
      <Wins />
      <Credentials />
      <Contact />
      <footer className="mt-24 text-center">
        <p className="hand text-muted">— end of entry —</p>
      </footer>
    </main>
  );
}
