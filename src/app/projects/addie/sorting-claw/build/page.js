import Link from 'next/link';
import { Back, Section } from '../../mosquito-turret/ui';
import { BASE, ORDER, LOCAL } from '../data';
import D from './detail.json';

export const metadata = {
  title: 'Sorting Claw build sheet: every part, bolt and wire | NAW Games',
  description: 'The Lift Tower in detail: 13 printed parts, every bought part with its size, every bolt, the wiring, the build order, and 44 fit checks.',
};

const CAD = '/projects/addie/sortclaw-cad';

const PINS = [
  ['Servo channel 0', 'MG996R (turns the tower)', 'Servo plug on the driver board'],
  ['Servo channel 1', 'MG90S (claw)', 'Servo plug, through two 50 cm extensions'],
  ['P13, P14, P15, P16', 'ULN2003 IN1 to IN4 (stepper)', 'Header; ULN2003 board rides on the top cap'],
  ['5V and GND', 'ULN2003 power, HuskyLens power, level shifter HV, 1000 uF capacitor', 'Header'],
  ['3V3', 'Level shifter LV', 'Header'],
  ['SDA (P20), SCL (P19)', 'Level shifter LV side; HV side to HuskyLens T (SDA) and R (SCL)', 'Header; HuskyLens set to I2C mode'],
  ['P1', 'Bottom limit switch (other leg to GND)', 'Set pull up in MakeCode'],
  ['P2', 'Top limit switch (other leg to GND)', 'Set pull up in MakeCode'],
  ['Buttons A and B', 'A = sort one item, B = go home', 'On the micro:bit'],
];

const STEPS = [
  ['Fit check', 'Print fit check plates A, B and C from the Build Guide first, try the real hardware, and put the winning sizes in with change order MOC-001 before any real part prints.'],
  ['Cut and drill the tube', 'Cut to 438 mm. Drill a 4.2 mm hole straight through, 20 mm from the bottom and 11 mm from the top, on the same faces as the socket and cap holes.'],
  ['Base', 'Screw the MG996R onto the two posts with its own screws, wire out the back slot. Bolt the lazy susan bottom plate to the deck with 4 M3 bolts into the captured nuts. Screw the base to the board.'],
  ['Turret', 'Bolt the turret plate to the lazy susan top plate (M3 from below, nuts in the pockets). Center the servo, set the horn in the plate pocket, push it onto the spline, and drive the horn screw through the center hole.'],
  ['Tube and bottom switch', 'Stand the tube in the socket and bolt it with an M4 x 45. Screw the bottom switch to the pad on the socket side with M2 bolts.'],
  ['Sleeve', 'Put the 4 bearings in the forks on M8 x 30 bolts with a washer and lock nut. Slide the sleeve down over the top of the tube. Slide each axle in its slot until the bearing just touches the tube, then tighten.'],
  ['Top cap', 'Slide the cap on and bolt it with the second M4 x 45. Bolt the stepper to the bracket (M3 with washers), push the spool on, screw the top switch to its pad, stick the ULN2003 board on the bracket back.'],
  ['Arm and claw', 'Bolt the arm rails to the sleeve sides with 4 M3. Glue the claw plate to the arm tip. Screw the MG90S behind the plate, horn onto finger A, finger B on its M3 pivot with a lock nut. Center the servo first so the fingers are even. Glue rubber into both V notches.'],
  ['String', 'Tie the string through the sleeve eye, up through the slot in the cap, and through the spool hole. Wind 3 turns with the sleeve at the bottom.'],
  ['Body, funnels, camera', 'Glue the pickup nest on the X. Cut foam board boxes (5 in square, 6 in tall) with a 96 mm hole on top and a front window. Drop in the funnels and the bins. Screw the eye stalk foot to the board, push in the dowel and the head, bolt on the camera, tape on the LED.'],
  ['Wire it', 'Follow the pin map. Leave a loose loop of wire at the base so the tower can turn 50 degrees each way.'],
];

const CHANGES_NOTE = '';
const CHANGES = [
  'Claw pads have a 120 degree V notch and stand straight up when closed. Each pad touches the can at 2 lines (4 in all), so it cannot spin or squirt out, and the V slides an off-center can to the middle. Same idea as factory bottle grippers.',
  'The claw grabs the can 90 mm up, so the pads stay on the straight body below the neck.',
  'Rubber on the pads (1/16 in neoprene, silicone, or bike inner tube): grips aluminum about a third better than foam, and squeezes so the servo does not strain for the whole lift.',
  'Pickup nest: a printed ring glued on the X. Items always sit within 3 mm of center, so the open pads can never land on a can and tip it.',
  'Camera goes through a $4 level shifter: DFRobot says the HuskyLens needs 5 V I2C, the micro:bit is 3.3 V.',
  'Limit switches are Omron D2F-L with published hole sizes, so the printed pads match.',
  'Spool radius cut from 7 to 5 mm: the real sleeve, bearings, bolts and claw weigh 272 g, and 5 mm keeps the stepper at 2.2x.',
  'Tube bolts are M4 x 45, not M4 x 35: the socket is 37 mm across.',
  'The sleeve walls have windows so the bearings reach the tube.',
  'Base posts moved under the servo tabs at the standard 49.5 mm spacing so they clear the case.',
  'The string lane moved 2 mm out so it clears the sleeve, and runs through a slot in the cap.',
  'Finger B is turned half a tooth so the gears mesh.',
  'The claw servo hangs behind the plate below the arm; the arm has a notch for its tab.',
  'Tummy boxes shrank to 5 in square and the board moved 22 mm so the lazy susan corners clear them when the tower turns.',
  'Printer corrected to the Flashforge Adventurer 5M (220 mm cube). The biggest part is the arm at 175 mm.',
];

function money(n) {
  return `$${n.toFixed(2)}`;
}

export default function BuildPage() {
  const checks = D.checks;
  const groups = [...new Set(checks.map((c) => c.group))];
  const pass = checks.filter((c) => c.ok).length;
  const online = ORDER.reduce((a, p) => a + p.price * p.qty, 0);
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 pt-8 pb-20">
        <Back href={BASE}>The Sorting Claw</Back>
        <h1 className="text-white text-2xl sm:text-3xl font-bold mt-4">Build sheet: Lift Tower</h1>
        <p className="text-white/70 mt-2 max-w-3xl">
          Every printed part is drawn around the real hardware: hole sizes for each bolt, pockets for the nuts, the stepper&apos;s
          double-D shaft, the lazy susan&apos;s bolt pattern, the servo tab spacing. Then the whole robot is assembled in 3D and
          every mating pair is checked.
        </p>
        <div className="grid sm:grid-cols-4 gap-3 mt-5">
          {[
            ['Fit checks', `${pass} of ${checks.length} pass`],
            ['Printed parts', `14, about ${D.pla_g} g`],
            ['Online parts', `about ${money(online)}`],
            ['Tower', `${Math.round((D.stack.cap_top + 40) / 25.4)} in tall`],
          ].map(([a, b]) => (
            <div key={a} className="bg-naw-card rounded-2xl border border-white/10 p-3">
              <div className="text-white/45 text-xs">{a}</div>
              <div className="text-white font-bold">{b}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-5">
          <a href={`${CAD}/sortclaw-c-detail-3d.html`} target="_blank" rel="noopener noreferrer" className="bg-naw-pink text-naw-dark hover:bg-naw-pink/90 px-3.5 py-2 rounded-lg text-sm font-semibold">
            Every part in 3D
          </a>
          <Link href={`${BASE}/build/guide`} className="bg-naw-green/15 border border-naw-green/40 text-naw-green px-3.5 py-2 rounded-lg text-sm font-semibold">
            Build Guide: fit check first
          </Link>
          <Link href={`${BASE}/designs`} className="bg-naw-cyan/15 border border-naw-cyan/40 text-naw-cyan px-3.5 py-2 rounded-lg text-sm font-semibold">
            Why this design
          </Link>
        </div>
        <a href={`${CAD}/sortclaw-c-detail-3d.html`} target="_blank" rel="noopener noreferrer" className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">
          {['tower', 'top', 'claw', 'base'].map((k) => (
            <img key={k} src={`${CAD}/shots/sortclaw-c-${k}.jpg`} alt={`Lift Tower ${k}`} width={640} height={640} className="w-full h-auto rounded-xl border border-white/10 bg-[#0d1b2e]" />
          ))}
        </a>

        <Section title="What the deep dive changed">
          <ul className="space-y-1 text-white/75 text-sm list-disc ml-5">
            {CHANGES.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Section>

        <Section title="Printed parts" sub="PLA, 0.4 mm nozzle, about 40% infill. Tap a part to spin it in 3D or download the STL.">
          <div className="grid sm:grid-cols-2 gap-2">
            {Object.entries(D.parts).map(([k, p]) => (
              <div key={k} className="bg-naw-card rounded-xl border border-white/10 px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <div className="text-white font-semibold text-sm">{p.title}{p.qty > 1 ? ` x${p.qty}` : ''}</div>
                  <div className="text-white/45 text-xs">{p.size.join(' x ')} mm, about {p.g} g</div>
                </div>
                <div className="flex gap-2 text-xs font-semibold whitespace-nowrap">
                  <a className="text-naw-cyan" href={`${CAD}/c-parts/sortclaw-c-${k}.html`} target="_blank" rel="noopener noreferrer">3D</a>
                  <a className="text-naw-cyan" href={`${CAD}/c-parts/sortclaw-c-${k}.stl`} download>STL</a>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Buy online: one Amazon cart" sub={`${ORDER.length} items, about ${money(online)}. Links and stock checked Nov 29 for delivery to 77009. Most arrive Dec 2; the lazy susan Dec 7; the driver board Dec 17. Each item has a backup source.`}>
          <div className="text-white/55 text-sm mb-3">All 27 are in the Amazon cart (added Nov 29). Amazon&apos;s add-all link no longer works, so ask Claude to refill the cart if it gets emptied.</div>
          <div className="space-y-2">
            {ORDER.map((p) => (
              <div key={p.name} className="bg-naw-card rounded-xl border border-white/10 px-4 py-3">
                <div className="flex justify-between gap-3">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-white font-semibold text-sm hover:text-naw-cyan">{p.qty} x {p.name}</a>
                  <span className="text-naw-cyan font-semibold text-sm whitespace-nowrap">{money(p.price * p.qty)}</span>
                </div>
                <div className="text-white/40 text-xs">{p.store} · {p.pn} · arrives {p.arrives}</div>
                <div className="text-white/60 text-xs mt-0.5">{p.note}</div>
                {p.backup && (
                  <div className="text-xs mt-1">
                    <span className="text-white/40">Backup: </span>
                    <a href={p.backup.url} target="_blank" rel="noopener noreferrer" className="text-naw-cyan hover:underline">{p.backup.store}, {money(p.backup.price)}</a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Home Depot, then things on hand">
          <div className="grid sm:grid-cols-2 gap-2">
            {LOCAL.map(([n, q, w, u]) => (
              <div key={n} className="bg-naw-card rounded-xl border border-white/10 px-4 py-2 text-sm">
                {u ? <a href={u} target="_blank" rel="noopener noreferrer" className="text-white hover:text-naw-cyan">{n}</a> : <div className="text-white">{n}</div>}
                <div className="text-white/45 text-xs">{q} · {w}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Every bolt" sub="Servo screws and horns come in the servo boxes.">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-white/45 text-left"><th className="py-1 pr-3">Bolt</th><th className="py-1 pr-3">How many</th><th className="py-1">Where</th></tr></thead>
              <tbody>
                {D.fasteners.filter((f) => f[2] > 0).map((f) => (
                  <tr key={f[0]} className="border-t border-white/10"><td className="py-1.5 pr-3 text-white whitespace-nowrap">{f[1]}</td><td className="py-1.5 pr-3 text-white/70">{f[2]}</td><td className="py-1.5 text-white/60">{f[3]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Pin map" sub="Everything plugs into the Waveshare driver board with the micro:bit in its slot.">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {PINS.map(([a, b, c]) => (
                  <tr key={a} className="border-t border-white/10"><td className="py-1.5 pr-3 text-naw-cyan font-semibold whitespace-nowrap">{a}</td><td className="py-1.5 pr-3 text-white">{b}</td><td className="py-1.5 text-white/50">{c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-white/45 text-xs mt-2">Power: wall plug into the driver&apos;s POWER socket at home; the 6 AA pack goes on the VIN terminal at the fair. Use one or the other, never both.</p>
        </Section>

        <Section title="Build order">
          <ol className="space-y-2">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="flex-none w-6 h-6 rounded-md bg-white/10 text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                <span><span className="text-white font-semibold text-sm">{t}. </span><span className="text-white/65 text-sm">{d}</span></span>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="All fit checks" sub="Re-run with caliper measurements when the parts arrive.">
          {groups.map((g) => (
            <div key={g} className="mb-4">
              <div className="text-white font-bold text-sm mb-1">{g}</div>
              <ul className="space-y-1 text-sm">
                {checks.filter((c) => c.group === g).map((c) => (
                  <li key={c.name}>
                    <span className={`font-bold ${c.ok ? 'text-naw-green' : 'text-naw-orange'}`}>{c.ok ? 'Pass' : 'Flag'}</span>{' '}
                    <span className="text-white">{c.name}</span>
                    <span className="text-white/50">: {c.value} (needs {c.need})</span>
                    {c.note && <span className="block text-white/40 text-xs">{c.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}
