import Link from 'next/link';
import { Back, Section } from '../mosquito-turret/ui';
import { BASE, PRINT, DUE, PHASES, REQUIREMENTS, DESIGN, ORDER, LOCAL, CHECKS, AMAZON_CART } from './data';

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
              <Link href={`${BASE}/build`} className="bg-naw-pink text-naw-dark hover:bg-naw-pink/90 px-3.5 py-2 rounded-lg text-sm font-semibold">
                Build sheet
              </Link>
              <Link href={`${BASE}/designs`} className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan hover:bg-naw-cyan/25 px-3.5 py-2 rounded-lg text-sm font-semibold">
                3 designs in 3D
              </Link>
              <Link href={`${BASE}/research`} className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan hover:bg-naw-cyan/25 px-3.5 py-2 rounded-lg text-sm font-semibold">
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
              <div className="text-white font-semibold mt-1">Can a claw tell the difference between trash and recycling?</div>
              <div className="text-white/55 text-sm mt-1">Recycling: empty aluminum cans. Trash: used paper napkins. Count how many of each land in the right bin.</div>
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

        <Section title="Requirements (locked Nov 29)" sub="What the claw must do, not which parts it uses. The design and parts list are built to meet every one.">
          <div className="grid sm:grid-cols-2 gap-3">
            {REQUIREMENTS.map(([t, d], i) => (
              <div key={t} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="text-white font-bold">{i + 1}. {t}</div>
                <div className="text-white/55 text-sm mt-1">{d}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="The design" sub="Picked Nov 29: design C, the Lift Tower. Built and checked in 3D with real part sizes.">
          <div className="grid sm:grid-cols-2 gap-3">
            {DESIGN.map(([t, d]) => (
              <div key={t} className="bg-naw-card rounded-2xl border border-naw-cyan/20 p-4">
                <div className="text-white font-bold">{t}</div>
                <div className="text-white/55 text-sm mt-1">{d}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Parts to order" sub={`About $${ORDER.reduce((a, p) => a + p.price * p.qty, 0).toFixed(0)} on one Amazon cart, plus the tube and plywood at Home Depot and about 360 g of PLA. Order by Dec 12.`}>
          <Link href={`${BASE}/build`} className="block mb-3 rounded-2xl border border-naw-green/40 bg-naw-green/10 p-4 hover:border-naw-green/70">
            <div className="text-white font-bold">Build sheet</div>
            <div className="text-white/60 text-sm">Every printed part, bolt and wire, the build order, and 53 fit checks.</div>
          </Link>
          <a href={AMAZON_CART} target="_blank" rel="noopener noreferrer" className="inline-block mb-3 bg-naw-pink text-naw-dark hover:bg-naw-pink/90 px-3.5 py-2 rounded-lg text-sm font-semibold">
            Put all {ORDER.length} Amazon items in the cart
          </a>
          <div className="space-y-2">
            {ORDER.map((p) => (
              <div key={p.name} className="bg-naw-card rounded-2xl border border-white/10 p-4">
                <div className="flex justify-between gap-3">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-naw-cyan">{p.qty} x {p.name}</a>
                  <span className="text-naw-cyan font-semibold whitespace-nowrap">${(p.price * p.qty).toFixed(2)}</span>
                </div>
                <div className="text-white/40 text-xs mt-0.5">{p.store} · {p.pn} · arrives {p.arrives}</div>
                <div className="text-white/55 text-sm mt-1">{p.note}</div>
                {p.backup && <a href={p.backup.url} target="_blank" rel="noopener noreferrer" className="block text-naw-cyan text-xs mt-1 hover:underline">Backup: {p.backup.store}, ${p.backup.price.toFixed(2)}</a>}
              </div>
            ))}
          </div>
          <h3 className="text-white font-bold mt-6">Home Depot, then things on hand</h3>
          <div className="mt-2 grid sm:grid-cols-2 gap-2">
            {LOCAL.map(([n, q, w, u]) => (
              <div key={n} className="bg-naw-card rounded-xl border border-white/10 px-4 py-2 text-sm">
                {u ? <a href={u} target="_blank" rel="noopener noreferrer" className="text-white hover:text-naw-cyan">{n}</a> : <div className="text-white">{n}</div>}
                <div className="text-white/45">{q} · {w}</div>
              </div>
            ))}
          </div>
          <h3 className="text-white font-bold mt-6">Check when the parts arrive</h3>
          <ul className="mt-2 space-y-1 text-white/65 text-sm list-disc ml-5">
            {CHECKS.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Section>

        <Section title="Test items">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-naw-card rounded-2xl border border-naw-green/30 p-4">
              <div className="text-naw-green text-xs font-semibold">Recycling bin</div>
              <div className="text-white font-bold mt-0.5">Empty aluminum cans</div>
              <div className="text-white/55 text-sm mt-1">Rinsed and dry. Shiny metal.</div>
            </div>
            <div className="bg-naw-card rounded-2xl border border-naw-orange/30 p-4">
              <div className="text-naw-orange text-xs font-semibold">Trash bin</div>
              <div className="text-white font-bold mt-0.5">Used paper napkins</div>
              <div className="text-white/55 text-sm mt-1">Dirty paper napkins go in the trash, not recycling. Crumpled into a ball about the size of a can.</div>
            </div>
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
