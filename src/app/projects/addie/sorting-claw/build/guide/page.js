import Link from 'next/link';
import { Back, Section } from '../../../mosquito-turret/ui';
import { BASE } from '../../data';
import D from '../detail.json';
import { CAD, T, P, SHEET, PROCESS, SETTINGS, PLATES, ARRIVAL, BATCHES, STEPS, DUSTY, LOG, MOC1 } from './data';

export const metadata = {
  title: 'Sorting Claw Build Guide: fit check first, then build in order | NAW Games',
  description: 'Three fit check plates of test pieces in size ladders, one change order for the results, then print batches and build steps in order, each with a check.',
};

function Pill({ children, tone = 'cyan' }) {
  const c = { cyan: 'bg-naw-cyan/15 text-naw-cyan border-naw-cyan/30', pink: 'bg-naw-pink/15 text-naw-pink border-naw-pink/30', green: 'bg-naw-green/15 text-naw-green border-naw-green/30', orange: 'bg-naw-orange/15 text-naw-orange border-naw-orange/30' }[tone];
  return <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full border ${c}`}>{children}</span>;
}

function Files({ stem }) {
  return (
    <div className="flex flex-wrap gap-2 text-xs font-semibold">
      <a className="bg-naw-pink text-naw-dark px-3 py-1.5 rounded-lg" href={`${T}/${stem}.gcode`} download>G-code (5M)</a>
      <a className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan px-3 py-1.5 rounded-lg" href={`${T}/${stem}.3mf`} download>3MF</a>
      <a className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan px-3 py-1.5 rounded-lg" href={`${T}/${stem}.stl`} download>STL</a>
      <a className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan px-3 py-1.5 rounded-lg" href={`${T}/${stem}.html`} target="_blank" rel="noopener noreferrer">3D</a>
    </div>
  );
}

export default function GuidePage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 pt-8 pb-20">
        <Back href={`${BASE}/build`}>Build sheet</Back>
        <h1 className="text-white text-2xl sm:text-3xl font-bold mt-4">Build Guide: the Lift Tower</h1>
        <p className="text-white/70 mt-2 max-w-3xl">
          Test pieces first, then one change order, then print and build in order. Same process as Dusty, with what Dusty taught us
          already built in.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <a href={SHEET} target="_blank" rel="noopener noreferrer" className="bg-naw-pink text-naw-dark hover:bg-naw-pink/90 px-3.5 py-2 rounded-lg text-sm font-semibold">Fit check sheet to print</a>
          <a href="#fitcheck" className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan px-3.5 py-2 rounded-lg text-sm font-semibold">Fit check plates</a>
          <a href="#steps" className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan px-3.5 py-2 rounded-lg text-sm font-semibold">Build steps</a>
        </div>

        <Section title="How we build it">
          <div className="grid sm:grid-cols-2 gap-3">
            {PROCESS.map(([t, d]) => (
              <div key={t} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="text-white font-bold">{t}</div>
                <div className="text-white/60 text-sm mt-1">{d}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Printer settings">
          <div className="bg-naw-card rounded-2xl border border-white/10 divide-y divide-white/10">
            {SETTINGS.map(([k, v]) => (
              <div key={k} className="px-4 py-2 text-sm grid sm:grid-cols-[160px_1fr] gap-1">
                <div className="text-white/45">{k}</div>
                <div className="text-white/80">{v}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="fitcheck" title="Step 0: fit check plates" sub="Each piece is cut from a real part. Ladders have dots or bumps for their number. Try the real hardware, circle the winner on the sheet, then tell Claude the numbers.">
          <div className="space-y-6">
            {PLATES.map((p) => (
              <div key={p.k} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-white font-bold text-lg mr-2">{p.title}</h3>
                  <Pill tone="pink">{p.when}</Pill>
                  <Pill>{p.time}</Pill>
                  <Pill tone="green">about {p.g} g</Pill>
                </div>
                <div className="text-white/50 text-xs mt-1">Test needs: {p.needs}</div>
                <div className="grid sm:grid-cols-[300px_1fr] gap-4 mt-3">
                  <a href={`${T}/sortclaw-fitcheck-${p.k}.html`} target="_blank" rel="noopener noreferrer">
                    <img src={`${T}/fitcheck-${p.k}.jpg`} alt={p.title} width={880} height={660} className="w-full h-auto rounded-xl border border-white/10" />
                  </a>
                  <div>
                    <Files stem={`sortclaw-fitcheck-${p.k}`} />
                    <div className="mt-3 space-y-3">
                      {p.pieces.map((x) => (
                        <div key={x.name} className="border-t border-white/10 pt-2">
                          <div className="text-white font-semibold text-sm">{x.name}{x.dots ? <span className="text-white/40 font-normal"> · {x.dots}</span> : null}</div>
                          {x.ladder && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {x.ladder.map((v, i) => (
                                <span key={v} className={`text-xs px-1.5 py-0.5 rounded border ${x.now === i + 1 ? 'border-naw-orange/60 text-naw-orange' : 'border-white/15 text-white/60'}`}>#{i + 1} {v}</span>
                              ))}
                              <span className="text-white/35 text-xs self-center ml-1">{x.unit}{x.now ? ' (orange = drawn now)' : ''}</span>
                            </div>
                          )}
                          <div className="text-white/70 text-sm mt-1"><span className="text-white/40">Try: </span>{x.try}</div>
                          <div className="text-white/70 text-sm"><span className="text-naw-green">Pass: </span>{x.pass}</div>
                          <div className="text-white/45 text-xs mt-0.5">Sets: {x.sets}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-naw-orange/40 bg-naw-orange/10 p-4 text-sm text-white/80">
            <div className="text-naw-orange font-bold">Then: change order MOC-001</div>
            <div className="mt-1">{MOC1}</div>
            <div className="mt-1 text-white/55">Do not print a real part until MOC-001 is done. If a whole ladder fails (every ring loose, every hole tight), stop and say so: the ladder gets reprinted with new sizes first.</div>
          </div>
        </Section>

        <Section title="When the parts arrive" sub="Before any real part prints.">
          <ul className="space-y-1.5 text-white/75 text-sm list-disc ml-5">
            {ARRIVAL.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </Section>

        <Section title="Print batches" sub="After MOC-001. The printing order is not the build order: the base and turret print last so they can wait for the lazy susan check.">
          <div className="grid sm:grid-cols-2 gap-3">
            {BATCHES.map((b) => (
              <div key={b.n} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="text-white font-bold">Batch {b.n}: {b.title}</div>
                  <Pill tone="green">about {b.g} g</Pill>
                </div>
                <div className="text-naw-cyan text-xs mt-1">{b.prints}</div>
                <div className="text-white/60 text-sm mt-1">{b.why}</div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-xs">
                  {b.parts.map((k) => (
                    <a key={k} href={`${P}/sortclaw-c-${k}.html`} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-naw-cyan">{D.parts[k].title}{D.parts[k].qty > 1 ? ` x${D.parts[k].qty}` : ''}</a>
                  ))}
                </div>
                <div className="text-white/35 text-xs mt-2">Print files are re-sliced in MOC-001; the STLs on the build sheet are the pre-fit-check version.</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="steps" title="Build steps" sub="In order. Each step ends with a check. Do not start the next step until it passes.">
          <div className="space-y-3">
            {STEPS.map((s, i) => (
              <div key={s.t} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="text-white font-bold">{i + 1}. {s.t}</div>
                  {s.batch ? <Pill>Batch {s.batch}</Pill> : null}
                </div>
                <div className="text-white/45 text-xs mt-1">You need: {s.need}</div>
                <ol className="list-decimal ml-5 mt-2 space-y-1 text-white/75 text-sm">
                  {s.do.map((d) => <li key={d}>{d}</li>)}
                </ol>
                <div className="mt-2 text-sm"><span className="text-naw-green font-semibold">Check: </span><span className="text-white/80">{s.check}</span></div>
              </div>
            ))}
          </div>
          <div className="text-white/50 text-sm mt-3">
            Bolt sizes, the pin map and the 53 checks are on the <Link href={`${BASE}/build`} className="text-naw-cyan">build sheet</Link>. The whole robot in 3D: <a href={`${CAD}/sortclaw-c-detail-3d.html`} target="_blank" rel="noopener noreferrer" className="text-naw-cyan">open it</a>.
          </div>
        </Section>

        <Section title="What Dusty taught us" sub="From the Dusty change log, applied here.">
          <div className="grid sm:grid-cols-2 gap-3">
            {DUSTY.map(([t, d]) => (
              <div key={t} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="text-white font-bold text-sm">{t}</div>
                <div className="text-white/60 text-sm mt-1">{d}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Change log" sub="One line for every decision or change. Newest first.">
          <div className="bg-naw-card rounded-2xl border border-white/10 divide-y divide-white/10">
            {LOG.map(([d, k, t]) => (
              <div key={d + t} className="px-4 py-2 text-sm grid sm:grid-cols-[70px_80px_1fr] gap-1">
                <div className="text-white/45">{d}</div>
                <div className="text-naw-cyan">{k}</div>
                <div className="text-white/75">{t}</div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
