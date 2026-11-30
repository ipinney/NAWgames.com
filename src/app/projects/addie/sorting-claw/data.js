// The Sorting Claw: Addie's St. Rose 3rd grade science fair project (switched from the MS-2000, Nov 2026).

export const BASE = '/projects/addie/sorting-claw';
export const PRINT = '/projects/addie/sorting-claw-part2.html';

// School due dates. Each part gets its own grade.
export const DUE = [
  { id: 'question', date: '2026-11-18', label: 'Wed Nov 18', title: 'Question', text: 'One question a test can answer. Turned in.' },
  { id: 'research', date: '2026-12-02', label: 'Wed Dec 2', title: 'Research notes, bibliography, Catholic connection', text: '3 to 5 research bullet points, 2 or 3 sources, and how the project connects to our faith.', href: `${BASE}/research` },
  { id: 'hypothesis', date: '2026-12-09', label: 'Wed Dec 9', title: 'Hypothesis', text: 'My best guess before testing, the reason for it, and the variables.' },
  { id: 'experiments', date: '2027-01-19', label: 'Tue Jan 19', title: 'Conduct and complete experiments', text: 'Every sorting round done, written in the journal, with a photo of each setup.' },
  { id: 'results', date: '2027-01-25', label: 'Mon Jan 25', title: 'Data, results, and conclusion', text: 'Totals, a bar graph, and what the data says about the hypothesis.' },
  { id: 'final', date: '2027-02-01', label: 'Mon Feb 1', title: 'Final project', text: 'Trifold board, journal, and the claw. Parent exhibition Wed Feb 3, 2:00 PM, Parish Hall.' },
];

// status: done | now | next
export const PHASES = [
  { title: 'Switch projects', when: 'Nov 15', status: 'done', text: 'Moved from the MS-2000 laser to a claw that sorts trash and recycling.' },
  { title: 'Question', when: 'Nov 18', status: 'done', text: 'Turned in at school.' },
  { title: 'Research, sources, Catholic connection', when: 'Due Dec 2', status: 'now', text: 'Four research notes, three sources, and the faith connection. Addie writes them in her own words.', href: `${BASE}/research` },
  { title: 'Lock the requirements', when: 'Nov 29', status: 'done', text: 'All 8 locked. Cans for recycling, used paper napkins for trash.' },
  { title: 'Hypothesis', when: 'Due Dec 9', status: 'next', text: 'Her guess about whether the claw can tell cans from paper, and why. The research notes help here.' },
  { title: 'Pick a design', when: 'Nov 29', status: 'done', text: 'Picked C, the Lift Tower: passed all 10 fit checks in 3D.', href: `${BASE}/designs` },
  { title: 'Red team and rework', when: 'Nov 29', status: 'done', text: 'Fixed the turn range, the lift, the sleeve, printing and power. Passes all 14 checks in 3D.', href: `${BASE}/designs` },
  { title: 'Detail every part', when: 'Nov 29', status: 'done', text: '13 printed parts drawn around the real hardware; V-notch claw pads, pickup nest; 53 fit checks pass.', href: `${BASE}/build` },
  { title: 'Order parts', when: 'Nov 29', status: 'now', text: 'All 27 Amazon items in the cart; tube and plywood at Home Depot.', href: `${BASE}/build` },
  { title: 'Fit check prints, then MOC-001', when: 'Nov 30 to Dec 7', status: 'next', text: 'Three small plates of test pieces, tried with the real parts. The winning sizes go into every part in one change order.', href: `${BASE}/build/guide` },
  { title: 'Print the parts', when: 'Dec 3 to 12', status: 'next', text: 'Batches 2 to 5 (about 360 g). The base and turret print last, after the lazy susan check.', href: `${BASE}/build/guide` },
  { title: 'Build and practice', when: 'Dec 13 to Jan 3', status: 'next', text: 'Build the base, the arm, the claw, the sensor, and the two bins. Practice runs over winter break.' },
  { title: 'Experiments', when: 'Jan 4 to Jan 15', status: 'next', text: 'Several sorting rounds, same setup every time, a photo of each. Due Jan 19.' },
  { title: 'Data and conclusion', when: 'Jan 16 to Jan 25', status: 'next', text: 'Count right and wrong for each item, make the bar graph, write the conclusion.' },
  { title: 'Board and demo', when: 'Jan 26 to Feb 1', status: 'next', text: 'Trifold board, finished journal, and a live sorting demo.' },
];

// Functional requirements: what it must do, not which parts. Draft until locked.
export const REQUIREMENTS = [
  ['Tells the items apart', 'Decides by itself whether each item is trash (a used napkin) or recycling (a can). No person tells it.'],
  ['Picks up one item at a time', 'Addie sets each item on a marked pickup spot. The claw grabs it from there and holds it without dropping it.'],
  ['Strong enough, gentle enough', 'Lifts an empty soda can and a crumpled napkin, without crushing the can.'],
  ['Shows its choice, then the right bin', 'Before it lets go, a light or sound shows what it decided: one for recycling, a different one for trash. Then it drops the item in that bin.'],
  ['Does not tip over', 'A wide, heavy base so the arm can swing while holding an item. The whole robot, bins included, fits on the 3 foot fair table and stays put with no tape or clamps.'],
  ['Same test every time', '10 cans and 10 napkins per round, in mixed-up order, on the same pickup spot in the same light. 3 rounds on 3 different days, 60 sorts in all.'],
  ['Kid built and kid run', 'Addie does the building and testing. A grown-up helps only with tools and safety.'],
  ['Fun to watch', 'Googly eyes, and the two bins built into its tummy, so the judges remember it.'],
];

export const RESEARCH = [
  {
    note: 'Aluminum cans can be recycled again and again. A can that goes in the recycling bin can become a brand new can in less than 60 days.',
    src: 1,
  },
  {
    note: 'Recycling centers use robots with cameras and sensors to sort trash. A person can sort about 50 to 80 things in an hour. A robot can sort up to 1,000 things in an hour!',
    src: 2,
  },
  {
    note: 'Scientists at MIT made a robot hand that sorts recycling by touching it. It feels how big and how squishy each thing is. It can tell when something is metal because metal lets electricity go through it.',
    src: 3,
  },
  {
    note: 'The MIT robot hand was right 85 times out of 100 when the item sat still. Its most common mistake was thinking a metal can wrapped in paper was paper. Robots can get tricked!',
    src: 3,
  },
];

export const SOURCES = [
  'The Aluminum Association. "Aluminum Beverage Can Moves from Recycling Bin to Newly Formed Can in Less Than 60 Days." March 18, 2025. aluminum.org.',
  'Cho, Renée. "How AI Is Revolutionizing the Recycling Industry." Columbia University, June 18, 2025. lamont.columbia.edu.',
  'MIT News. "Robots That Can Sort Recycling." April 16, 2019. climate.mit.edu.',
];

export const CATHOLIC = [
  'God made the world and gave it to us as a gift. In the Bible, God put Adam in the Garden of Eden to take care of it (Genesis 2:15).',
  'Pope Francis wrote a letter called Laudato Si\'. He called the Earth "our common home." He asked everyone to help in small ways, like separating our trash.',
  'When we recycle, we waste less of God\'s creation. My sorting claw puts recycling where it belongs, so it can be used again instead of being thrown away.',
  'St. Francis of Assisi loved all of God\'s creation. He is the patron saint of ecology.',
];

// Design picked Nov 29: AI camera sensing, kit arm, new parts (no MS-2000 parts on hand).
export const DESIGN = [
  ['Eyes: AI camera', 'A HuskyLens camera on an eye stalk in front looks down at the pickup X, with a small LED light so the light is the same at home and at the fair. Addie teaches it: show it a can and press learn, then a napkin. Googly eyes go on the camera.'],
  ['Brain: micro:bit', 'Press button A to sort. The micro:bit asks the camera what it sees and decides trash or recycling. Button B sends the robot home if it ever gets stuck.'],
  ['Shows its choice', 'The micro:bit screen shows a check mark and plays a happy sound for recycling, or an X and a low sound for trash, before the claw moves.'],
  ['Tower', 'A 1 inch aluminum tube stands on a turntable. A big servo turns it 50 degrees left or right, slowly so it does not whip.'],
  ['Lift', 'A sleeve rolls up and down the tube on 4 skate bearings. A stepper motor at the top winds a string to lift it and counts its steps, so it stops at can height or at the lower napkin height. Switches mark the top and bottom.'],
  ['Claw', 'Two long geared fingers hang from the arm. Each ends in a pad with a V notch lined with rubber, so it grips the round can at 4 lines and centers it. A printed ring on the X keeps every item centered under the claw. It grabs a can 90 mm up and reaches lower for a napkin.'],
  ['Tummy bins', 'Two tummy boxes, 6 inches tall, sit 50 degrees left (recycling, green) and right (trash, black) of the X. A funnel on top drops the item into a bin with a window in front. Take the item out after each sort.'],
  ['Base and power', 'Everything screws to one 24 x 18 inch board. The tower is about 22 inches tall. A wall plug at home, and a 6 AA pack as backup at the fair.'],
];

// One Amazon cart (checked in Ivan's Chrome Nov 29, ship to 77009) plus one Home Depot stop.
// arrives: Amazon delivery promise on Nov 29. backup: second source checked the same day.
const AMZ = (a) => `https://www.amazon.com/dp/${a}`;
export const ORDER = [
  { name: 'HuskyLens AI camera (K210)', qty: 1, price: 34.9, store: 'Amazon', pn: 'B085NL4XCB, sold by DFRobot', url: AMZ('B085NL4XCB'), arrives: 'Dec 2', note: 'Learns cans and napkins. Comes with its cable.', backup: { store: 'DFRobot SEN0305', price: 34.9, url: 'https://www.dfrobot.com/product-1922.html' } },
  { name: 'micro:bit V2.2 board', qty: 1, price: 25.8, store: 'Amazon', pn: 'B0B2836JNC, ELECFREAKS', url: AMZ('B0B2836JNC'), arrives: 'Dec 2', note: 'The brain. V2 has the speaker for the choice sounds.', backup: { store: 'SparkFun DEV-17287', price: 16.5, url: 'https://www.sparkfun.com/micro-bit-v2-board.html' } },
  { name: 'Waveshare Servo Driver for micro:bit', qty: 1, price: 23.99, store: 'Amazon', pn: 'B07H19K9S2, shipped by Waveshare', url: AMZ('B07H19K9S2'), arrives: 'Dec 17', note: 'The micro:bit plugs in. Runs the 2 servos; spare pins take the camera, stepper and switches. Not Prime: it comes last, so wire the electronics after the tower is built.', backup: { store: 'Waveshare 15072', price: 14.99, url: 'https://www.waveshare.com/servo-driver-for-micro-bit.htm' } },
  { name: 'MG996R big servo, metal gear (2-pack)', qty: 1, price: 13.98, store: 'Amazon', pn: 'B09JWK494C, Deegoo-FPV', url: AMZ('B09JWK494C'), arrives: 'Dec 2', note: 'Turns the tower 50 degrees left and right. Second one is a spare.', backup: { store: 'Waveshare 15299', price: 4.99, url: 'https://www.waveshare.com/mg996r-servo.htm' } },
  { name: 'MG90S small servo, metal gear (2-pack)', qty: 1, price: 8.99, store: 'Amazon', pn: 'B0CNL755KP, Deegoo-FPV', url: AMZ('B0CNL755KP'), arrives: 'Dec 2', note: 'Opens and closes the claw. Second one is a spare.', backup: { store: 'Amazon, Miuzeipro 2-pack', price: 8.98, url: AMZ('B0BWJ4RKGV') } },
  { name: '28BYJ-48 stepper with ULN2003 board (5 sets)', qty: 1, price: 12.74, store: 'Amazon', pn: 'B01CP18J4A, ELEGOO', url: AMZ('B01CP18J4A'), arrives: 'Dec 2', note: 'Winds the string that lifts the arm and holds the height. Four spares.', backup: { store: 'Amazon, 6-set pack', price: 14.99, url: AMZ('B07YRHX73L') } },
  { name: '5 V 2.5 A micro USB power plug', qty: 1, price: 9.99, store: 'Amazon', pn: 'B00MARDJZ4, CanaKit, UL listed', url: AMZ('B00MARDJZ4'), arrives: 'Dec 2', note: 'Plugs into the driver board POWER port. Powers everything at home.', backup: { store: 'Adafruit 1995', price: 8.25, url: 'https://www.adafruit.com/product/1995' } },
  { name: 'SparkFun logic level converter', qty: 1, price: 4.99, store: 'Amazon', pn: 'B088FYQJYZ, sold by SparkFun', url: AMZ('B088FYQJYZ'), arrives: 'Dec 2', note: 'Sits between the 5 V camera and the 3.3 V micro:bit so the micro:bit is safe.', backup: { store: 'SparkFun BOB-12009', price: 3.95, url: 'https://www.sparkfun.com/sparkfun-logic-level-converter-bi-directional.html' } },
  { name: 'D2F-L lever micro switch (4-pack)', qty: 1, price: 8.99, store: 'Amazon', pn: 'B0DBV8XGG4', url: AMZ('B0DBV8XGG4'), arrives: 'Dec 2', note: 'Top and bottom limit switches. Check: two 2 mm holes 6.5 mm apart. If not, use the Omron backup.', backup: { store: 'DigiKey, genuine Omron D2F-L, $2.55 each', price: 5.1, url: 'https://www.digikey.com/en/products/detail/aratas-formerly-omron-components/D2F-L/83251' } },
  { name: 'Servo extension cables, 50 cm (10)', qty: 1, price: 9.99, store: 'Amazon', pn: 'B07PP732XF', url: AMZ('B07PP732XF'), arrives: 'Dec 2', note: 'Claw servo wire runs about 1 m down the tower; use 2 joined.', backup: { store: 'Amazon, 28-piece mixed lengths', price: 9.99, url: AMZ('B0B4YTWL1M') } },
  { name: 'Jumper wires, 50 cm (120: F-F, M-F, M-M)', qty: 1, price: 13.99, store: 'Amazon', pn: 'B07GD3KDG9, EDGELEC', url: AMZ('B07GD3KDG9'), arrives: 'Dec 2', note: 'Stepper board, switches, camera and level shifter wiring.', backup: { store: 'Amazon, same kit in 40 cm', price: 6.98, url: AMZ('B07GD1XFWV') } },
  { name: 'Lazy susan bearing, 4 in square (Triangle)', qty: 1, price: 11.34, store: 'Amazon', pn: 'B009NY8ZGK', url: AMZ('B009NY8ZGK'), arrives: 'Dec 7', note: 'The tower turns on it. Must be a true 4 in (101.6 mm) plate: most "4 inch" ones online are 95 mm and the holes will not line up.', backup: { store: 'Amazon, 4 in x 5/16 in', price: 5.49, url: AMZ('B071LPSVTH') } },
  { name: '608 skateboard bearings (20)', qty: 1, price: 6.99, store: 'Amazon', pn: 'B09PKD8QZZ', url: AMZ('B09PKD8QZZ'), arrives: 'Dec 2', note: '4 needed; the sleeve rolls on them.', backup: { store: 'Amazon, PGN 10-pack', price: 9.95, url: AMZ('B07XVPGMXQ') } },
  { name: 'M8 x 30 bolts, nylon lock nuts, washers (14 sets)', qty: 1, price: 7.99, store: 'Amazon', pn: 'B0H3NY63HV', url: AMZ('B0H3NY63HV'), arrives: 'Dec 2', note: '4 sets needed: the bearing axles.', backup: { store: 'Amazon, 10-pack', price: 7.99, url: AMZ('B0CM3MS5H7') } },
  { name: 'M4 x 45 socket head bolts (30)', qty: 1, price: 7.59, store: 'Amazon', pn: 'B0DYS34JK4', url: AMZ('B0DYS34JK4'), arrives: 'Dec 2', note: '2 needed: tube to socket and to top cap.', backup: { store: 'Amazon, M4 x 45 pan head', price: 6.29, url: AMZ('B0FKG3HH44') } },
  { name: 'Nylon lock nut kit, M3 to M12', qty: 1, price: 7.99, store: 'Amazon', pn: 'B0F61WKT6R', url: AMZ('B0F61WKT6R'), arrives: 'Dec 2', note: 'M4 lock nuts for the tube bolts, M3 for the finger pivot.', backup: { store: 'Amazon, 150-piece kit', price: 8.96, url: AMZ('B0HKMYRYZ9') } },
  { name: 'M3 bolt kit, 6 to 30 mm, with nuts and washers', qty: 1, price: 9.99, store: 'Amazon', pn: 'B0FGV5FCBN', url: AMZ('B0FGV5FCBN'), arrives: 'Dec 2', note: '14 x M3x10, 1 x M3x20, 14 nuts, 3 washers.', backup: { store: 'Amazon, M3 x 20 (50)', price: 6.99, url: AMZ('B0GH3DMVP3') } },
  { name: 'M2 bolt kit, 4 to 20 mm, with nuts', qty: 1, price: 9.99, store: 'Amazon', pn: 'B0FG2CC91J', url: AMZ('B0FG2CC91J'), arrives: 'Dec 2', note: '4 x M2x10 with nuts for the two switches.', backup: { store: 'Amazon, 660-piece M2 kit', price: 7.99, url: AMZ('B0F8HPXXQK') } },
  { name: '#8 x 3/4 in wood screws (100)', qty: 1, price: 7.35, store: 'Amazon', pn: 'B07B5K71KY', url: AMZ('B07B5K71KY'), arrives: 'Dec 2', note: '8 needed: tower base and eye stalk foot to the board.', backup: { store: 'Amazon, 120 black flat head', price: 5.99, url: AMZ('B0CZNB6TQR') } },
  { name: '3/4 in x 12 in wood dowels (6)', qty: 1, price: 9.99, store: 'Amazon', pn: 'B0BXWBV2VJ', url: AMZ('B0BXWBV2VJ'), arrives: 'Dec 2', note: 'Cut one to 200 mm for the camera eye stalk.', backup: { store: 'Amazon, oak 3/4 x 12', price: 6.39, url: AMZ('B0B2ZCDFXP') } },
  { name: '6 x AA battery holder with leads (3)', qty: 1, price: 7.99, store: 'Amazon', pn: 'B07KVJ9FPN', url: AMZ('B07KVJ9FPN'), arrives: 'Dec 2', note: 'Backup power at the fair, into the VIN terminal. Never with the wall plug at the same time.', backup: { store: 'Amazon, 2-set kit', price: 7.99, url: AMZ('B0858ZNNPK') } },
  { name: '1000 uF 16 V capacitors (50)', qty: 1, price: 5.49, store: 'Amazon', pn: 'B0B63J68KJ', url: AMZ('B0B63J68KJ'), arrives: 'Dec 2', note: '1 needed: stops resets when the motors start.', backup: { store: 'Amazon, 1000 uF 16 V', price: 6.99, url: AMZ('B0CMQBD1C3') } },
  { name: 'Battery LED puck light', qty: 1, price: 7.53, store: 'Amazon', pn: 'B0B4SC22T4, Amazon Basics', url: AMZ('B0B4SC22T4'), arrives: 'Dec 2', note: 'Same light on the items every time, on the eye stalk.', backup: { store: 'Amazon, 5-pack', price: 9.99, url: AMZ('B07SD3T8M1') } },
  { name: '#18 braided nylon mason line', qty: 1, price: 7.99, store: 'Amazon', pn: 'B0BFBRRQ3P', url: AMZ('B0BFBRRQ3P'), arrives: 'Dec 2', note: 'The lift string.', backup: { store: 'Amazon, 300 ft', price: 5.99, url: AMZ('B0D7PYHDMV') } },
  { name: 'Neoprene rubber sheet, 1/16 in, 12 x 12 in', qty: 1, price: 6.99, store: 'Amazon', pn: 'B0D4Q12FT7', url: AMZ('B0D4Q12FT7'), arrives: 'Dec 2', note: 'Lines the V notches in the claw pads.', backup: { store: 'Amazon, nitrile 1/16 in', price: 15.99, url: AMZ('B0DTH587T4') } },
  { name: 'Foam board, 22 x 28 in (5)', qty: 1, price: 19.28, store: 'Amazon', pn: 'B00IWSHEB0', url: AMZ('B00IWSHEB0'), arrives: 'Dec 2', note: 'Tummy boxes and back panel.', backup: { store: 'Amazon, Office Depot 3-pack', price: 19.06, url: AMZ('B011BQW9Y6') } },
  { name: 'Googly eyes, 3 in (4)', qty: 1, price: 8.99, store: 'Amazon', pn: 'B0177WIJ3I', url: AMZ('B0177WIJ3I'), arrives: 'Dec 2', note: 'Fun to watch.', backup: { store: 'Amazon, 3 in', price: 7.99, url: AMZ('B09SFY1F38') } },
];


// Home Depot (checked Nov 29: tube 3 in stock nearby, both free delivery tomorrow), then things on hand.
export const LOCAL = [
  ['1 in square aluminum tube, 4 ft (Everbilt 6616)', '1, cut to 438 mm (17 1/4 in), plus 2 holes 4.2 mm', 'Home Depot, $33.00', 'https://www.homedepot.com/p/Everbilt-1-in-x-4-ft-Aluminum-Square-Tube-6616/332733652'],
  ['Plywood, 1/2 in x 2 x 4 ft project panel (ProWood)', '1, have the store cut it to 24 x 18 in', 'Home Depot, $27.26', 'https://www.homedepot.com/p/ProWood-1-2-in-x-2-ft-x-4-ft-Sande-Plywood-Project-Panel-109068/202093791'],
  ['Two small bins, up to 4.3 in square and 3 in deep', '2 (fit inside the 5 in tummy boxes)', 'Dollar store'],
  ['PLA filament', 'About 360 g for the 14 printed parts', 'On hand'],
  ['12 oz soda cans, rinsed and dry', '12 or more', 'Grocery store'],
  ['Paper napkins', '1 pack (used, crumpled, dried)', 'Grocery store'],
  ['6 AA batteries', 'For the fair backup pack', 'On hand'],
  ['Micro-USB data cable', '1, to load code onto the micro:bit', 'On hand'],
  ['Paint, tape, hot glue', 'Some', 'On hand'],
];

// Check these the day the parts arrive, before building.
export const CHECKS = [
  'Lazy susan: plate is 4.0 in (101.6 mm) square and the corner holes are 3.18 in (80.8 mm) apart.',
  'Limit switches: two 2 mm holes 6.5 mm apart. If not, order the Omron D2F-L from DigiKey.',
  'Measure the parts with calipers and re-run the 3D checks with the real sizes.',
  'Check how far the MG996R really turns; the funnels need 50 degrees each way.',
  'The camera cable reaches the I2C pins on the arm\'s driver board. The board has spare I2C pins for extra parts.',
  'The arm lifts a can without sagging.',
];
