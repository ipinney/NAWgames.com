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
  { title: 'Order parts and print', when: 'By Dec 12', status: 'next', text: 'Order from the build sheet, then print the 13 parts (about 340 g).', href: `${BASE}/build` },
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

export const ORDER = [
  { name: 'HuskyLens AI camera', qty: 1, price: 34.9, store: 'DFRobot', pn: 'SEN0305', url: 'https://www.dfrobot.com/product-1922.html', note: 'Learns cans and napkins. Comes with its cable.' },
  { name: 'micro:bit V2', qty: 1, price: 22.9, store: 'DFRobot', pn: 'MBT0039', url: 'https://www.dfrobot.com/product-2125.html', note: 'The brain. V2 has the speaker for the choice sounds.' },
  { name: 'Servo driver board for micro:bit', qty: 1, price: 14.99, store: 'Waveshare', pn: '15072', url: 'https://www.waveshare.com/servo-driver-for-micro-bit.htm', note: 'The micro:bit plugs in. Runs the 2 servos, and its spare pins take the camera, the stepper and the 2 switches. Has a battery input for the AA pack.' },
  { name: 'MG996R big servo, metal gear', qty: 1, price: 4.99, store: 'Waveshare', pn: '15299', url: 'https://www.waveshare.com/mg996r-servo.htm', note: 'Turns the tower 50 degrees left and right.' },
  { name: 'MG90S small servo, metal gear', qty: 1, price: 4.95, store: 'PiShop', pn: 'Waveshare 15024', url: 'https://www.pishop.us/product/mg90s-micro-servo-metal-gear/', note: 'Opens and closes the claw.' },
  { name: '28BYJ-48 stepper motor with ULN2003 driver board, 5 V', qty: 1, price: 10, store: 'Amazon or eBay', pn: '28BYJ-48 + ULN2003', url: 'https://www.ebay.com/itm/185760227689', note: 'Winds the string that lifts the arm. Counts its steps, so it stops at exactly the right height and holds there.' },
  { name: '5 V 2.5 A power plug, micro USB', qty: 1, price: 8.25, store: 'Adafruit', pn: '1995', url: 'https://www.adafruit.com/product/1995', note: 'Powers everything from the wall at home.' },
  { name: 'Logic level converter, bi-directional', qty: 1, price: 3.95, store: 'SparkFun', pn: 'BOB-12009', url: 'https://www.sparkfun.com/products/12009', note: 'The camera needs 5 V I2C and the micro:bit runs at 3.3 V; this sits between them so the micro:bit is safe.' },
  { name: 'Omron D2F-L lever micro switch', qty: 2, price: 2.0, store: 'DigiKey or Mouser', pn: 'D2F-L', url: 'https://www.digikey.com/en/products/result?keywords=D2F-L', note: 'Top and bottom limit switches. Two 2 mm holes 6.5 mm apart; the printed pads match.' },
  { name: 'Servo extension cable, 50 cm', qty: 2, price: 3.0, store: 'Amazon', pn: 'JR/Futaba 3-pin', url: '', note: 'The claw servo wire runs about 1 m from the claw down the tower to the board.' },
  { name: 'Female-female jumper wires, 40 cm', qty: 1, price: 6.0, store: 'Amazon', pn: '40-pack', url: '', note: 'Stepper board, switches, camera and level shifter wiring.' },
  { name: 'M2 / M3 / M4 bolt and nut assortment', qty: 1, price: 15.0, store: 'Amazon or hardware store', pn: 'socket head kit', url: '', note: 'Covers every small bolt on the build sheet.' },
];

export const LOCAL = [
  ['1 in square aluminum tube, 4 ft (Everbilt 6616)', '1, cut to 438 mm (17 1/4 in), plus 2 holes 4.2 mm', 'Home Depot, about $29'],
  ['M8 x 30 bolts, M8 nylon lock nuts, M8 washers', '4 of each (bearing axles)', 'Hardware store'],
  ['M4 x 45 bolts and M4 nylon lock nuts', '2 of each (tube to socket and cap)', 'Hardware store'],
  ['#8 x 3/4 in wood screws', '8 (base and eye stalk foot)', 'Hardware store'],
  ['3/4 in wood dowel', '1, cut to 200 mm (camera eye stalk)', 'Craft or hardware store'],
  ['608 skateboard bearings', '4 (the sleeve rolls on them)', 'Hardware or sporting goods'],
  ['Lazy susan bearing, 4 in', '1 (the tower turns on it)', 'Hardware store'],
  ['6 x AA battery holder with wire leads, plus 6 AA', '1 (backup power at the fair)', 'Electronics store or online'],
  ['1000 uF capacitor, 10 V or more', '1 (stops resets when the motors start)', 'Electronics store'],
  ['Small battery LED puck light', '1 (same light everywhere, on the eye stalk)', 'Hardware store'],
  ['Strong braided string or fishing line', '1 small spool', 'Sporting goods'],
  ['Thin rubber sheet, about 1/16 in (neoprene or silicone), or a bike inner tube', '1 small piece (lines the V notches in the claw pads)', 'Hardware store or bike shop'],
  ['PLA filament', 'About 340 g for the 13 printed parts', 'On hand'],
  ['12 oz soda cans, rinsed and dry', '12 or more', 'Grocery store'],
  ['Paper napkins', '1 pack (used, crumpled, dried)', 'Grocery store'],
  ['Plywood, 24 x 18 in, 1/2 in thick', '1', 'Hardware store'],
  ['Foam board for the tummy boxes and back panel', '2 sheets', 'Craft store'],
  ['Two small bins, up to 4.3 in square and 3 in deep', '2 (fit inside the 5 in tummy boxes)', 'Dollar store'],
  ['Giant googly eyes, paint, tape, hot glue', 'Some', 'Craft store'],
  ['Micro-USB data cable', '1', 'Probably on hand'],
];

// Check these the day the parts arrive, before building.
export const CHECKS = [
  'Measure the parts with calipers and re-run the 3D checks with the real sizes.',
  'Check how far the MG996R really turns; the funnels need 50 degrees each way.',
  'The camera cable reaches the I2C pins on the arm\'s driver board. The board has spare I2C pins for extra parts.',
  'The arm lifts a can without sagging.',
];
