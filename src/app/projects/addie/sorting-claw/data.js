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
  { title: 'Detail the printed parts and order', when: 'By Dec 12', status: 'next', text: 'Draw every printed part to print-ready size, then order about $98 of parts.' },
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
  ['Eyes: AI camera', 'A HuskyLens camera on an eye stalk in front looks down at the pickup X. Addie teaches it: show it a can and press learn, then a napkin. Googly eyes go on the camera.'],
  ['Brain: micro:bit', 'Press button A to start a sort. The micro:bit asks the camera what it sees and decides trash or recycling.'],
  ['Shows its choice', 'The micro:bit screen shows a check mark and plays a happy sound for recycling, or an X and a low sound for trash, before the claw moves. Built in, nothing extra to buy.'],
  ['Arm and claw: the Lift Tower', 'A printed tower turns on a big motor. A sleeve slides up and down it on a gear, carrying a stiff arm with the claw on the end. It grabs near the top of a can (lower for a napkin), lifts, turns left (recycling) or right (trash), and lets go.'],
  ['Body and tummy bins', 'A painted U-shaped body around the arm with a funnel on each side: green on the left for recycling, black on the right for trash. Each funnel drops into a bin in its tummy, with a window in front to watch it land.'],
  ['Base board', 'Everything is screwed to one 24 x 18 inch board with a taped X for the pickup spot. The tower is about 18 inches tall. Fits the 3 foot table, no clamps.'],
];

export const ORDER = [
  { name: 'HuskyLens AI camera', qty: 1, price: 34.9, store: 'DFRobot', pn: 'SEN0305', url: 'https://www.dfrobot.com/product-1922.html', note: 'Learns cans and napkins. Comes with its cable.' },
  { name: 'micro:bit V2', qty: 1, price: 22.9, store: 'DFRobot', pn: 'MBT0039', url: 'https://www.dfrobot.com/product-2125.html', note: 'The brain. V2 has the speaker for the choice sounds.' },
  { name: 'Servo driver board for micro:bit', qty: 1, price: 14.99, store: 'Waveshare', pn: '15072', url: 'https://www.waveshare.com/servo-driver-for-micro-bit.htm', note: 'The micro:bit plugs in. Runs all 3 motors, and has spare pins for the camera and the 2 switches.' },
  { name: 'MG996R big servo, metal gear', qty: 1, price: 4.99, store: 'Waveshare', pn: '15299', url: 'https://www.waveshare.com/mg996r-servo.htm', note: 'Turns the tower left and right.' },
  { name: 'FS90R spinning servo', qty: 1, price: 7.5, store: 'Adafruit', pn: '2442', url: 'https://www.adafruit.com/product/2442', note: 'Drives the gear that slides the arm up and down the tower.' },
  { name: 'MG90S small servo, metal gear', qty: 1, price: 4.95, store: 'PiShop', pn: 'Waveshare 15024', url: 'https://www.pishop.us/product/mg90s-micro-servo-metal-gear/', note: 'Opens and closes the claw.' },
  { name: '5 V 2.5 A power plug, micro USB', qty: 1, price: 8.25, store: 'Adafruit', pn: '1995', url: 'https://www.adafruit.com/product/1995', note: 'Powers the driver board and the motors from the wall outlet.' },
];

export const LOCAL = [
  ['Lazy susan bearing, about 4 in', '1 (the tower turns on it)', 'Hardware store'],
  ['Small lever limit switches', '2 (top and bottom of the tower)', 'Online or electronics store'],
  ['PLA filament', 'About 450 g (base, column, sleeve and arm, claw)', 'On hand'],
  ['12 oz soda cans, rinsed and dry', '12 or more', 'Grocery store'],
  ['Paper napkins', '1 pack (used, crumpled, dried)', 'Grocery store'],
  ['Plywood, about 24 x 18 in, 1/2 in thick', '1', 'Hardware store'],
  ['Foam board or a sturdy box for the body', '2 sheets or 1 box', 'Craft store'],
  ['Two bins about 6 x 7 in, 5 in deep', '2', 'Dollar store'],
  ['Wood dowel for the camera eye stalk', '1', 'Craft store'],
  ['Giant googly eyes, paint, tape, hot glue', 'Some', 'Craft store'],
  ['Micro-USB data cable', '1', 'Probably on hand'],
];

// Check these the day the parts arrive, before building.
export const CHECKS = [
  'Measure the arm parts with calipers and re-run the 3D checks with the real sizes.',
  'The camera cable reaches the I2C pins on the arm\'s driver board. The board has spare I2C pins for extra parts.',
  'The arm lifts a can without sagging.',
];
