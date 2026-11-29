import Link from 'next/link';
import { Back, Section } from '../mosquito-turret/ui';
import { BASE, PRINT, DUE, PHASES, REQUIREMENTS } from './data';

export const metadata = {
  title: "The Sorting Claw: Addie's science fair project | NAW Games",
  description: 'A robot claw that tells trash from recycling, picks up each item, and drops it in the right bin.',
};

const DOT = {
  done: 'bg-naw-green border-naw-green',
  now: 'bg-naw-pink border-naw-pink',
  next: 'bg-naw-dark border-white/30',
};

function Card({ href, className, children }) {
  return href ? (
    <Link href={href} className={`block hover:border-white/30 ${className}`}>{children}</Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

export default function SortingClawPage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-naw-green/15 via-transparent to-transparent" />
        <div className="relative max-w-5xl mx-auto px-4 pt-8">
          <Back href="/projects/addie">Addie&apos;s Projects</Back>
          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              <span className="bg-naw-pink/20 text-naw-pink text-xs font-semibold px-2 py-0.5 rounded-full">Science Fair</span>
              <span className="bg-naw-orange/20 text-naw-orange text-xs font-semibold px-2 py-0.5 rounded-full">3rd grade</span>
              <span className="bg-naw-cyan/20 text-naw-cyan text-xs font-semibold px-2 py-0.5 rounded-full">Due Feb 1, 2027</span>
            </div>
            <h1 className="font-game text-3xl sm:text-4xl glow mt-4">
              <span className="bg-gradient-to-r from-naw-green to-naw-cyan bg-clip-text text-transparent">THE SORTING CLAW</span>
            </h1>
            <p className="text-white text-lg sm:text-xl font-semibold mt-4 leading-snug max-w-3xl">
              My invention: a robot claw that looks at each item, decides if it is trash or recycling, picks it up, and drops
              it in the right bin. It has googly eyes and its bins are built into its tummy.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              <Link href={`${BASE}/research`} className="bg-naw-pink text-naw-dark hover:bg-naw-pink/90 px-3.5 py-2 rounded-lg text-sm font-semibold">
                Part 2: Research
              </Link>
              <a href={PRINT} target="_blank" rel="noopener noreferrer" className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan hover:bg-naw-cyan/25 px-3.5 py-2 rounded-lg text-sm font-semibold">
                Print Part 2
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <div className="rounded-2xl border border-naw-cyan/30 bg-naw-cyan/10 p-4">
              <div className="text-naw-cyan text-xs font-semibold">The big question</div>
              <div className="text-white font-semibold mt-1">Which kind of item does my claw sort into the right bin most often?</div>
              <div className="text-white/55 text-sm mt-1">Use the exact words Addie turned in on Nov 18 on the board.</div>
            </div>
            <div className="rounded-2xl border border-naw-green/30 bg-naw-green/10 p-4">
              <div className="text-naw-green text-xs font-semibold">The big idea</div>
              <div className="text-white/85 text-sm mt-1">
                Real recycling centers use robot arms with cameras and sensors. A person sorts about 50 to 80 things an hour; a
                robot can sort up to 1,000. But robots get tricked, and that is what this experiment measures.
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 pb-20">
        <Section title="School due dates" sub="St. Rose 3rd grade. Six parts, each graded on its own.">
          <div className="grid sm:grid-cols-2 gap-3">
            {DUE.map((d, i) => (
              <Card
                key={d.id}
                href={d.href}
                className={`rounded-2xl border p-4 ${d.id === 'research' ? 'bg-naw-orange/10 border-naw-orange/50' : 'bg-naw-card border-white/10'} ${
                  d.id === 'question' ? 'opacity-60' : ''
                }`}
              >
                <div className="text-white/50 text-xs font-semibold">Part {i + 1} · {d.label}</div>
                <div className="text-white font-bold mt-0.5">{d.title}</div>
                <div className="text-white/55 text-sm mt-1">{d.text}</div>
              </Card>
            ))}
          </div>
        </Section>

        <Section title="Where we are" sub="Green is done, pink is now.">
          <ol className="relative border-l-2 border-white/10 ml-3 space-y-3">
            {PHASES.map((p, i) => (
              <li key={p.title} className="pl-6 relative">
                <span className={`absolute -left-[9px] top-4 w-4 h-4 rounded-full border-2 ${DOT[p.status]}`} />
                <Card
                  href={p.href}
                  className={`rounded-2xl border px-4 py-3 ${p.status === 'now' ? 'bg-naw-pink/10 border-naw-pink/50' : 'bg-naw-card border-white/10'} ${
                    p.status === 'done' ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-white/50 text-xs font-semibold">Step {i + 1} · {p.when}</span>
                    {p.status === 'now' && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-naw-pink text-naw-dark">Now</span>}
                    {p.status === 'done' && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-naw-green/20 text-naw-green">Done</span>}
                  </div>
                  <div className="text-white font-bold mt-0.5">{p.title}</div>
                  <div className="text-white/55 text-sm">{p.text}</div>
                </Card>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Requirements (draft)" sub="What the claw must do, not which parts it uses. Lock this list first; the design and parts list come after.">
          <div className="grid sm:grid-cols-2 gap-3">
            {REQUIREMENTS.map(([t, d], i) => (
              <div key={t} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="text-white font-bold">{i + 1}. {t}</div>
                <div className="text-white/55 text-sm mt-1">{d}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Decision needed before lock">
          <div className="rounded-2xl border-2 border-dashed border-naw-orange/50 bg-naw-orange/5 p-5 text-sm text-white/75 space-y-2">
            <div className="text-white font-bold">What goes in the trash bin?</div>
            <p>
              Cardboard and aluminum cans are both recycling in Houston, so with only those two items the trash bin never gets
              used. Pick the test items:
            </p>
            <p><span className="text-white font-semibold">A.</span> Recycling: cans and cardboard. Trash: chip bags. Chip bags are shiny like cans, so they are a good trick item, just like the MIT robot getting fooled.</p>
            <p><span className="text-white font-semibold">B.</span> Recycling: cans and cardboard. Trash: used paper napkins or paper plates. Brown and white like cardboard, so they test the other side.</p>
            <p><span className="text-white font-semibold">C.</span> Both trick items: chip bags and napkins. More to test, more rounds.</p>
          </div>
        </Section>

        <Section title="Rules to remember">
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              ['Addie writes it', 'The research, question, hypothesis, and conclusion are in her own words.'],
              ['The journal is by hand', 'Write in it every day you work on the project. It gets its own grade.'],
              ['Clean items only', 'Rinse and dry the cans. No liquids at the display.'],
              ['Every round counts', 'Same items, same spot, same light. Only redo a round if something broke, and write down why.'],
            ].map(([t, d]) => (
              <div key={t} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="text-white font-bold">{t}</div>
                <div className="text-white/55 text-sm mt-1">{d}</div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
