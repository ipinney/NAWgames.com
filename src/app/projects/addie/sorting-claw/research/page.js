import { Back, Section } from '../../mosquito-turret/ui';
import { BASE, PRINT, RESEARCH, SOURCES, CATHOLIC } from '../data';

export const metadata = {
  title: 'Part 2: Research, sources, and Catholic connection | The Sorting Claw | NAW Games',
  description: "Addie's research notes, bibliography, and Catholic connection for the Sorting Claw. Due Dec 2.",
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 pt-8 pb-20">
        <Back href={BASE}>The Sorting Claw</Back>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="bg-naw-orange/20 text-naw-orange text-xs font-semibold px-2 py-0.5 rounded-full">Part 2 · Due Wed Dec 2</span>
        </div>
        <h1 className="text-white text-2xl sm:text-3xl font-bold mt-3">Research notes, bibliography, and Catholic connection</h1>
        <a
          href={PRINT}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan hover:bg-naw-cyan/25 px-3.5 py-2 rounded-lg text-sm font-semibold"
        >
          Printable page
        </a>

        <Section title="Research notes">
          <ul className="space-y-3">
            {RESEARCH.map((r, i) => (
              <li key={i} className="bg-naw-card rounded-2xl border border-white/10 p-4 text-white/85">
                {r.note} <span className="text-white/40 text-sm">(Source {r.src})</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Bibliography">
          <ol className="space-y-2 list-decimal ml-5 text-white/80">
            {SOURCES.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </Section>

        <Section title="Catholic connection">
          <div className="bg-naw-card rounded-2xl border border-white/10 p-4 space-y-3 text-white/85">
            {CATHOLIC.map((c) => <p key={c}>{c}</p>)}
          </div>
        </Section>
      </div>
    </div>
  );
}
