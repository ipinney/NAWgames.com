// Sorting Claw Build Guide: fit check first, one change order, then print batches in build order.
// Lessons carried over from Dusty (nawgames.com/projects/nolan/dusty/changes).
export const CAD = '/projects/addie/sortclaw-cad';
export const T = `${CAD}/c-tests`;
export const P = `${CAD}/c-parts`;
export const SHEET = '/projects/addie/sorting-claw-fitcheck.html';

export const PROCESS = [
  ['1. The design is locked', 'Requirements and Design C were locked Nov 29. From here on, any change gets a change order (MOC), the same five steps Dusty used.'],
  ['2. Fit check first', 'Three small plates of test pieces, cut from the real parts, each in a ladder of sizes. Try them with the real hardware and circle the winner. A few hours of printing instead of a ruined 94 g base.'],
  ['3. One change order for the results', 'MOC-001 puts the winning sizes into every part at once, re-slices every print file, and updates this guide and the log in the same sitting.'],
  ['4. Print in batches, build in order', 'Each batch unlocks the build steps that use it. Check each step before the next one.'],
  ['5. Test as you go', 'Every step ends with a check that has a pass mark written down before you try it.'],
];

export const SETTINGS = [
  ['Printer', 'Flashforge Adventurer 5M, 0.4 mm nozzle, textured PEI plate'],
  ['Files', 'The .gcode is already sliced for the 5M: USB stick or send from FlashPrint. The .3mf opens in Flash Studio or OrcaSlicer if you want to change settings.'],
  ['Material', 'Flashforge Generic PLA: nozzle 220°C, bed 60°C'],
  ['Layers', '0.2 mm, 3 walls, 5 top and 4 bottom layers'],
  ['Infill', 'Fit check plates 20% gyroid. Real parts 40% gyroid (they carry the tower and the arm).'],
  ['Brim and supports', '3 mm brim, no supports'],
  ['Hole size', 'X-Y hole compensation 0. We measure instead: the fit check winners get drawn into the parts (MOC-001).'],
];

// what each fit check needs, so nobody waits on a part that has not come
export const PLATES = [
  {
    k: 'a', title: 'Fit check A: bolts and screws', when: 'Print tonight', time: '1 h 4 min', g: 30,
    needs: 'Tube (Home Depot, tomorrow). M3 and M2 kits, servos and switches (Amazon, Wed Dec 2).',
    pieces: [
      { name: 'Tube rings 1, 2, 3', dots: '1 to 3 dots on top', ladder: ['0.20', '0.30', '0.45'], unit: 'mm play per side', now: 2,
        try: 'Slide each ring onto the cut end of the tube. Then push an M4 bolt through the side hole (no tube in it).',
        pass: 'Slides on by hand with no wobble you can feel. The M4 drops through without twisting.',
        sets: 'Turret socket, top cap (tube pocket and M4 hole). The M4 hole goes 4.4, 4.6, 4.8 mm on the same three rings.' },
      { name: 'M3 plate, top row', dots: '1 to 5 dots', ladder: ['3.2', '3.4', '3.6', '3.8', '4.0'], unit: 'mm hole', now: 3,
        try: 'Drop an M3 x 10 bolt into each hole.',
        pass: 'The smallest hole the bolt drops through without twisting.',
        sets: 'Every M3 hole: lazy susan, arm, stepper, claw pivot, camera.' },
      { name: 'M3 plate, bottom row', dots: '1 to 5 dots', ladder: ['5.6', '5.8', '6.0', '6.2', '6.4'], unit: 'mm nut pocket', now: 2,
        try: 'Press an M3 nut into each hex pocket with your thumb, then turn the plate over.',
        pass: 'The smallest pocket the nut goes into flat and does not fall out of.',
        sets: 'The 8 captured nuts under the base deck and the turret plate.' },
      { name: 'Pilot bar', dots: 'holes 1 to 4: dots on the front edge. Holes 5 to 7: 1 to 3 dots on the back edge', ladder: ['1.6', '1.8', '2.0', '2.2', '2.4', '2.6', '2.8'], unit: 'mm pilot', now: null,
        try: 'Twist each kind of screw into the holes, three turns: an M2 x 10, an MG996R case screw, an MG90S case screw, an MG996R horn screw.',
        pass: 'Bites and holds when you let go. Not spinning loose, not cracking the plastic. Write down the winner for each screw.',
        sets: 'Switch pads (now 1.8), MG996R tab posts (now 2.4), MG90S tabs (now 1.8), servo horn screws (now 1.6). Dusty needed 2.2 for an M2 on this printer.' },
      { name: 'Switch pad', dots: '', ladder: null, unit: '', now: null,
        try: 'Hold a D2F-L switch on the pad and drive two M2 x 10 through it.',
        pass: 'Both switch holes sit right over the pad holes (6.5 mm apart).',
        sets: 'Top and bottom switch pads.' },
      { name: 'MG90S plate', dots: '', ladder: null, unit: '', now: null,
        try: 'Set the MG90S on the plate with its shaft in the big hole.',
        pass: 'The shaft goes through and both tab holes line up with the small holes.',
        sets: 'Claw plate.' },
    ],
  },
  {
    k: 'c', title: 'Fit check C: things that turn', when: 'Print after A', time: '1 h 8 min', g: 24,
    needs: 'M8 bolts, 608 bearings, stepper, dowel, M3 bolts (Amazon, Wed Dec 2).',
    pieces: [
      { name: 'Bearing forks 1, 2, 3', dots: '1 to 3 bumps on top', ladder: ['8.4', '8.6', '8.9'], unit: 'mm axle hole', now: 2,
        try: 'Slide an M8 x 30 through both cheeks with a 608 bearing between them. Add the washer and lock nut.',
        pass: 'The smallest hole the bolt slides through by hand. The bearing spins freely between the cheeks.',
        sets: 'The 4 axle slots in the sliding sleeve.' },
      { name: 'Spools 1, 2, 3', dots: '1 to 3 bumps on top', ladder: ['+0.1', '+0.2', '+0.3'], unit: 'mm on the D shaft', now: 2,
        try: 'Push each spool onto the stepper shaft.',
        pass: 'Goes on with a firm thumb push and does not slip when you hold the spool and turn the motor body.',
        sets: 'The string spool.' },
      { name: 'Dowel rings 1, 2, 3', dots: '1 to 3 bumps on top', ladder: ['0.3', '0.6', '1.0'], unit: 'mm play', now: 2,
        try: 'Push the 3/4 in dowel into each ring.',
        pass: 'Goes in firmly by hand and does not wobble. Dowels vary, so this one matters.',
        sets: 'Eye stalk foot and head.' },
      { name: 'Claw gears', dots: '', ladder: null, unit: '', now: null,
        try: 'Bolt both gears to the strip with M3 x 10 bolts and nuts, snug but not tight. Turn one gear all the way around.',
        pass: 'The other gear turns smoothly the whole way, no catching, only a little wiggle.',
        sets: 'Finger A and finger B gears (20 teeth, 30 mm apart).' },
    ],
  },
  {
    k: 'b', title: 'Fit check B: hole patterns', when: 'Print anytime; test when the lazy susan comes (Dec 7)', time: '26 min', g: 16,
    needs: 'Lazy susan (Amazon, Dec 7). MG996R (Wed Dec 2).',
    pieces: [
      { name: 'Lazy susan template', dots: '', ladder: null, unit: '', now: null,
        try: 'Lay the thin square on the lazy susan and put an M3 bolt through each corner.',
        pass: 'All 4 holes line up and the edges match. If not, stop: the base and turret need new hole spacing (a change order) before they print.',
        sets: 'Base deck and turret plate hole pattern (80.8 mm).' },
      { name: 'MG996R frame', dots: '', ladder: null, unit: '', now: null,
        try: 'Drop the MG996R into the window, tabs resting on the frame.',
        pass: 'The case goes through, the tabs sit flat, and all 4 holes line up (49.5 mm apart).',
        sets: 'The two tab posts and the deck opening in the base.' },
    ],
  },
];

export const ARRIVAL = [
  'Check every box against the parts list. Put small parts in labeled cups: M2, M3 x 10, M3 x 20, M3 nuts, M4, M8.',
  'Measure the MG996R, MG90S, stepper, switches and HuskyLens with calipers and compare with the build sheet. Two sources that disagree: design for the bigger one.',
  'Lazy susan: 4.0 in (101.6 mm) square, corner holes 3.18 in (80.8 mm) apart. Most "4 inch" ones online are 95 mm.',
  'Switches: two 2 mm holes 6.5 mm apart. If not, order the Omron D2F-L from DigiKey.',
  'Read the wire colors on the stepper, servos and battery holder against the pin map. Do not go by habit: on Dusty, black was not ground.',
];

// After MOC-001. Printing order is not the build order: the base waits for the lazy susan template.
export const BATCHES = [
  {
    n: 2, title: 'Sleeve, top cap, spool', prints: 'Dec 3 to 6, after MOC-001', parts: ['sleeve', 'cap', 'spool'], g: 49,
    why: 'The tower parts that do not depend on the lazy susan. Print these while it ships.',
  },
  {
    n: 3, title: 'Arm and claw', prints: 'Dec 3 to 6', parts: ['boom', 'claw_plate', 'finger_a', 'finger_b'], g: 53,
    why: 'Glue the rubber in after the claw test passes.',
  },
  {
    n: 4, title: 'Tower base and turret plate', prints: 'After the lazy susan template passes (Dec 7)', parts: ['base', 'turret'], g: 163,
    why: 'The two biggest prints, and the ones that depend on the lazy susan hole pattern. Printing them last means a wrong lazy susan costs nothing.',
  },
  {
    n: 5, title: 'Funnels, nest, eye stalk', prints: 'Anytime', parts: ['funnel', 'nest', 'cam_foot', 'cam_head'], g: 93,
    why: 'Funnel prints twice. Nothing here carries load.',
  },
];

// Build order. batch = the print batch it needs. check = pass mark, written before you try it.
export const STEPS = [
  { t: 'Cut and drill the tube', batch: null, need: 'Tube, hacksaw, drill, 4.2 mm bit, file (grown-up)',
    do: ['Mark 438 mm (17 1/4 in) and cut square. File the burrs off.', 'Drill a 4.2 mm hole straight through 20 mm from the bottom, and another 11 mm from the top, on the same two faces.'],
    check: 'Both bolts go through both holes. The tube stands flat on the table without rocking.' },
  { t: 'Base on the board', batch: 4, need: 'Plywood, base, MG996R and its screws, 4 x #8 wood screws',
    do: ['Screw the MG996R onto the two tab posts with its own screws, wire out the back slot.', 'Mark the base spot on the board from the layout and screw the base down.'],
    check: 'The servo does not move when you push on its top. The base does not rock.' },
  { t: 'Lazy susan and turret', batch: 4, need: 'Lazy susan, turret plate, 8 x M3 x 10 and nuts, servo horn and screw',
    do: ['Bolt the lazy susan bottom plate to the deck: M3 from the top into the captured nuts.', 'Bolt the turret plate to the top plate the same way.', 'Center the servo by hand (halfway), set the horn in the turret pocket, push it onto the spline, drive the horn screw through the center hole.'],
    check: 'Turning the turret by hand moves the servo smoothly about 60 degrees each way, and the plate never scrapes.' },
  { t: 'Tube and bottom switch', batch: 2, need: 'Tube, M4 x 45 and lock nut, bottom switch, 2 x M2 x 10',
    do: ['Stand the tube in the socket and bolt it through with the M4 x 45.', 'Screw the bottom switch to the pad on the socket side.'],
    check: 'Push the top of the tube sideways: the tube and the turret move together, nothing slips in the socket.' },
  { t: 'Sleeve on its bearings', batch: 2, need: 'Sleeve, 4 x 608, 4 x M8 x 30, washers, lock nuts',
    do: ['Put a bearing in each fork on an M8 bolt with a washer and lock nut, loose.', 'Slide the sleeve down over the top of the tube.', 'Slide each axle in its slot until the bearing just touches the tube, then tighten.'],
    check: 'The sleeve rolls from bottom to top by hand without sticking, and does not rattle. It clicks the bottom switch at the bottom.' },
  { t: 'Top cap, stepper, spool, top switch', batch: 2, need: 'Cap, second M4 x 45, stepper, 2 x M3 x 10 with washers, spool, top switch',
    do: ['Slide the cap on and bolt it with the second M4.', 'Bolt the stepper to the bracket, push the spool on its shaft, screw the top switch to its pad.', 'Stick the ULN2003 board on the back of the bracket.'],
    check: 'The sleeve clicks the top switch before it touches the cap.' },
  { t: 'Arm and claw', batch: 3, need: 'Arm, claw plate, fingers, MG90S, M3 x 20, M3 lock nut, glue, rubber',
    do: ['Bolt the arm rails to both sides of the sleeve with 4 x M3 x 10.', 'Glue the claw plate to the arm tip. Screw the MG90S behind it.', 'Center the MG90S by hand, screw the horn to finger A, put finger B on its M3 x 20 pivot with a lock nut.'],
    check: 'Turning finger A by hand closes both fingers evenly on a can, and both pads touch at the same time. Then glue the rubber into both V notches.' },
  { t: 'String', batch: null, need: 'Mason line',
    do: ['Tie the string through the sleeve eye, up through the slot in the cap, and through the spool hole.', 'With the sleeve at the bottom, wind 3 turns on and tie off.'],
    check: 'Turning the spool by hand lifts the sleeve to the top switch and the string stays in the groove.' },
  { t: 'Body, funnels, camera', batch: 5, need: 'Foam board, funnels, bins, nest, eye stalk parts, dowel, camera, LED light',
    do: ['Glue the pickup nest on the X.', 'Cut two foam board boxes, 5 in square and 6 in tall, a 96 mm hole on top and a window in front. Drop in the funnels and bins.', 'Screw the eye stalk foot to the board, push in the dowel and the head, bolt on the camera, tape on the LED.'],
    check: 'With the tower turned by hand, the claw sits over the nest and over each funnel hole.' },
  { t: 'Wire it (driver board Dec 17)', batch: null, need: 'Driver board, micro:bit, level shifter, capacitor, jumpers, servo extensions',
    do: ['Plug the micro:bit into the driver board. Follow the pin map on the build sheet one wire at a time, checking colors against the chart.', 'Leave a loose loop at the base so the tower can turn 50 degrees each way.'],
    check: 'Power on with the wall plug: nothing gets warm, the micro:bit shows its startup picture.' },
  { t: 'Test programs, then teach the camera', batch: null, need: 'Laptop, micro-USB cable',
    do: ['Run one small test at a time: each servo, the stepper up and down to the switches, the camera reading. Write what you expect before each test.', 'Teach the HuskyLens cans and napkins under the LED light, on the nest.'],
    check: 'Each test passes on its own before the full sort program is put together.' },
];

export const DUSTY = [
  ['Print a small test first', 'Dusty’s first fit check failed, which was the point: it cost 10 minutes instead of a ruined base. Here: three fit check plates before any real part.'],
  ['Test several sizes at once', 'Dusty printed five posts in a row and picked the winner. Every Sorting Claw test piece is a ladder of 3 to 7 sizes.'],
  ['Same printer, holes came out small', 'Dusty needed 2.2 mm for an M2 to thread in, and the drawn pass-through holes 0.4 mm bigger. The claw parts are drawn with 0.3 mm per side, so the ladders go both ways from there.'],
  ['Screw lead-ins', 'A 45 degree funnel at the top of a hole started screws best on Dusty (MOC-004). The pilot bar has them; MOC-001 adds them to every screw hole.'],
  ['Test pieces cut from the real parts', 'The rings are the real socket, the forks are the real sleeve cheeks, the template is the real turret pattern.'],
  ['Measure parts when they arrive', 'A part can fit and still be wrong. The arrival check comes before any real print.'],
  ['A change is not done until every page matches', 'MOC-001 updates the model, every print file, the build sheet, this guide and the log in one sitting.'],
  ['Read the wire chart, not habit', 'On Dusty the black motor wire was not ground. Every wire gets checked against the pin map.'],
];

export const LOG = [
  ['Nov 29', 'Plan', 'Build Guide added: fit check plates A, B, C first, then MOC-001, then print batches 2 to 5 in an order that lets the base wait for the lazy susan.'],
  ['Nov 29', 'Plan', 'Fit check plates sliced for the Adventurer 5M: A 1 h 4 min (30 g), B 26 min (16 g), C 1 h 8 min (24 g).'],
  ['Nov 29', 'Plan', 'Parts list checked link by link: one Amazon cart plus the tube and plywood at Home Depot, a backup for every item. All 27 Amazon items in the cart.'],
  ['Nov 29', 'Decision', 'Design C (Lift Tower) locked after the red team and the deep dive: 14 printed parts, 53 fit checks pass in 3D.'],
];

export const MOC1 = 'MOC-001, after the fit checks: put the winning size for each feature into every part, add 45 degree lead-ins to every screw hole, re-run the 53 3D checks, re-slice every print file, and update the build sheet, this guide and the log together.';
