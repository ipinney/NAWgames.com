import Link from 'next/link';
import { Back, Section } from '../../mosquito-turret/ui';
import { BASE } from '../data';
import CHECKS from './checks.json';

export const metadata = {
  title: 'Sorting Claw: three designs, built in CAD | NAW Games',
  description: 'Three ways to build the Sorting Claw, each built in 3D from real part sizes and checked to make sure it all fits and works.',
};

const CAD = '/projects/addie/sortclaw-cad';

// What each design is, what it costs, and the call on it. Checks come from the CAD run (checks.json).
const INFO = {
  a: {
    name: 'A: Kit Arm',
    how: 'A metal robot arm kit with 4 motors. Addie builds it with a screwdriver. We print wider fingers so it can hold a soda can, and a short pad for the pickup X.',
    moves: 'Turn, reach down with the shoulder and elbow, squeeze, lift, turn, let go.',
    buy: [['Waveshare 4-DOF metal arm kit for micro:bit (4 motors, motor board, power plug)', 49.99], ['HuskyLens AI camera', 34.9], ['micro:bit V2', 22.9]],
    print: 'About 60 g: two wide fingers, the pickup pad, the camera holder',
    good: ['Least printing; a real kit Addie builds herself', 'Looks like a real factory robot arm'],
    bad: ['The elbow motor is small: it may sag or buzz with a can held far out', 'Tummy boxes can only be about 6 inches tall', 'Arm sizes are estimated from photos until it arrives'],
  },
  b: {
    name: 'B: Claw Crane',
    how: 'Like an arcade claw machine. A printed tower turns on a big motor; a string winch lowers a 3-finger claw that grabs the can near the top.',
    moves: 'Turn, let the string down, squeeze, wind up, turn, let go.',
    buy: [['Servo driver board for micro:bit', 14.99], ['MG996R big motor (turns the tower)', 4.99], ['FS90R spinning motor (the winch)', 7.5], ['MG90S small motor (the claw)', 5], ['5 V 3 A power plug', 8], ['HuskyLens AI camera', 34.9], ['micro:bit V2', 22.9]],
    print: 'About 400 g: base, tower, boom, spool, claw',
    good: ['Most fun to watch, like a claw machine', 'Tall tummy boxes'],
    bad: ['The claw swings on its string, so it must turn slowly and wait before letting go', 'The winch has no position sense; a top switch resets it every time', 'Most printing and the most for us to design'],
  },
  c: {
    name: 'C: Lift Tower',
    how: 'An aluminum tube turns on a turntable. A sleeve rolls up and down it on skate bearings, lifted by a stepper motor on a string, carrying a stiff arm with long claw fingers.',
    moves: 'Turn, slide down, squeeze, slide up, turn, let go. Every move is straight and simple.',
    buy: [['Servo driver board for micro:bit', 14.99], ['MG996R big servo (turns the tower)', 4.99], ['28BYJ-48 stepper and driver (the lift)', 10], ['MG90S small servo (the claw)', 4.95], ['5 V 2.5 A power plug', 8.25], ['HuskyLens AI camera', 34.9], ['micro:bit V2', 22.9]],
    print: 'About 300 g: base, tube socket, top cap, sleeve, arm, claw, spool, funnels. The tower is a store-bought aluminum tube',
    good: ['Passes every check after the red team rework', 'Stepper stops at exact heights and holds; nothing swings', 'Every printed part fits the Ender'],
    bad: ['The tallest robot, about 22 inches', 'A full lift takes about 20 seconds', 'Tummy bins are short: take each item out after it is sorted'],
  },
};

const REC = 'c';

function money(n) {
  return `$${n.toFixed(0)}`;
}

export default function DesignsPage() {
  const designs = CHECKS.designs;
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 pt-8 pb-20">
        <Back href={BASE}>The Sorting Claw</Back>
        <h1 className="text-white text-2xl sm:text-3xl font-bold mt-4">Three designs, built in 3D</h1>
        <p className="text-white/70 mt-2 max-w-3xl">
          Each design is built in CAD on the same 24 x 18 inch board, with the same camera, the same tummy bins, and real
          part sizes from the makers&apos; drawings. The computer then checks each one: does the claw open wide enough,
          can it reach the X and both funnels, does the can clear the tummy box, does anything bump, are the motors strong
          enough, does the camera see the whole can, and does it fit the fair table.
        </p>

        <div className="mt-5 rounded-2xl border border-naw-cyan/30 bg-naw-cyan/10 p-4 text-sm text-white/80 space-y-1">
          <div className="text-naw-cyan text-xs font-semibold">What the CAD found</div>
          <p>The arm kit&apos;s stock claw opens only about 45 mm and a soda can is 66 mm wide, so every design gets printed wide fingers.</p>
          <p>A top-down claw cannot reach halfway down a standing can without its body hitting the can top, so B and C grab the can near the top, like an arcade claw, and go lower for a napkin. The camera decides what it is first, so the claw knows how low to go.</p>
          <p>The MG996R motor that turns the tower only goes about 60 degrees each way, so the funnels sit 50 degrees left and right of the X, not straight out to the sides.</p>
          <p>Red team fixes for C (Nov 29): the tower is a 1 inch aluminum tube (the Ender cannot print 20 inches tall), a stepper motor on a string does the lifting so heights are exact, the sleeve is 120 mm long on skate bearings so it cannot jam, and there is a battery backup.</p>
        </div>

        <Section title="Compare">
          <div className="grid lg:grid-cols-3 gap-4">
            {designs.map((d) => {
              const info = INFO[d.key];
              const total = info.buy.reduce((a, [, p]) => a + p, 0);
              const pass = d.checks.filter((c) => c.ok).length;
              return (
                <div key={d.key} className={`rounded-2xl border p-4 flex flex-col ${d.key === REC ? 'border-naw-green/60 bg-naw-green/5' : 'border-white/10 bg-naw-card'}`}>
                  <a href={`${CAD}/sortclaw-${d.key}-3d.html`} target="_blank" rel="noopener noreferrer" className="block rounded-xl overflow-hidden bg-[#0d1b2e]">
                    <img src={`${CAD}/shots/sortclaw-${d.key}.jpg`} alt={`${info.name} in 3D`} width={640} height={560} className="w-full h-auto" />
                  </a>
                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <h3 className="text-white font-bold text-lg">{info.name}</h3>
                    {d.key === REC && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-naw-green text-naw-dark">Picked Nov 29</span>}
                  </div>
                  <p className="text-white/70 text-sm mt-1">{info.how}</p>
                  <p className="text-white/50 text-xs mt-1">{info.moves}</p>
                  <dl className="grid grid-cols-3 gap-2 mt-3 text-center">
                    <div className="bg-white/5 rounded-lg py-2"><dt className="text-white/45 text-[11px]">Checks</dt><dd className="text-white font-bold">{pass} of {d.checks.length}</dd></div>
                    <div className="bg-white/5 rounded-lg py-2"><dt className="text-white/45 text-[11px]">To buy</dt><dd className="text-white font-bold">about {money(total)}</dd></div>
                    <div className="bg-white/5 rounded-lg py-2"><dt className="text-white/45 text-[11px]">Tummy box</dt><dd className="text-white font-bold">{Math.round(d.Hb / 25.4)} in tall</dd></div>
                  </dl>
                  <div className="mt-3 text-sm">
                    {info.good.map((g) => <div key={g} className="text-naw-green">+ <span className="text-white/75">{g}</span></div>)}
                    {info.bad.map((b) => <div key={b} className="text-naw-orange">- <span className="text-white/75">{b}</span></div>)}
                  </div>
                  <details className="mt-3 text-sm">
                    <summary className="text-naw-cyan font-semibold cursor-pointer">All {d.checks.length} checks</summary>
                    <ul className="mt-2 space-y-2">
                      {d.checks.map((c) => (
                        <li key={c.name}>
                          <span className={`font-bold ${c.ok ? 'text-naw-green' : 'text-naw-orange'}`}>{c.ok ? 'Pass' : 'Flag'}</span>{' '}
                          <span className="text-white">{c.name}</span>
                          <span className="text-white/50">: {c.value} (needs {c.need})</span>
                          {c.note && <span className="block text-white/40 text-xs">{c.note}</span>}
                        </li>
                      ))}
                    </ul>
                  </details>
                  <details className="mt-2 text-sm">
                    <summary className="text-naw-cyan font-semibold cursor-pointer">Parts to buy</summary>
                    <ul className="mt-2 space-y-1 text-white/70">
                      {info.buy.map(([n, p]) => <li key={n} className="flex justify-between gap-2"><span>{n}</span><span className="whitespace-nowrap">{money(p)}</span></li>)}
                    </ul>
                    <p className="text-white/45 text-xs mt-2">Printed: {info.print}. Plus the shared store items (board, box, bins, cans, napkins). Prices before shipping; I confirm stock before ordering.</p>
                  </details>
                  <div className="flex gap-2 mt-auto pt-4">
                    <a href={`${CAD}/sortclaw-${d.key}-3d.html`} target="_blank" rel="noopener noreferrer" className="bg-naw-pink text-naw-dark hover:bg-naw-pink/90 px-3 py-1.5 rounded-lg text-sm font-semibold">Open in 3D</a>
                    <a href={`${CAD}/shots/sortclaw-${d.key}-claw.jpg`} target="_blank" rel="noopener noreferrer" className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan px-3 py-1.5 rounded-lg text-sm font-semibold">Claw close-up</a>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        <Section title="How to read the 3D models">
          <ul className="text-white/70 text-sm space-y-1 list-disc ml-5">
            <li>Solid parts: the claw grabbing the can at the X.</li>
            <li>See-through parts (Moves button): the claw over the recycling funnel on the left and the trash funnel on the right, holding the can.</li>
            <li>Blue lines: what the camera sees from its eye stalk in front.</li>
            <li>Sizes marked est. are measured from photos; I check them with calipers when the parts arrive and re-run the checks.</li>
          </ul>
          <p className="text-white/40 text-xs mt-3">Every size and where it came from: <a className="text-naw-cyan" href={`${CAD}/sortclaw-checks.json`}>sortclaw-checks.json</a></p>
        </Section>

        <div className="mt-10">
          <Link href={BASE} className="text-naw-cyan text-sm font-semibold">Back to the Sorting Claw</Link>
        </div>
      </div>
    </div>
  );
}
