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
  { title: 'Design and order parts', when: 'By Dec 12', status: 'next', text: 'Design picked Nov 29: AI camera, metal kit arm, micro:bit. Order the 3 online parts, about $108 plus shipping.' },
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
  ['Eyes: AI camera', 'A HuskyLens camera on a post looks straight down at the pickup spot. Addie teaches it: hold a can under it and press learn, then a napkin. Googly eyes go on the camera, so the camera is the robot\'s face.'],
  ['Brain: micro:bit', 'Press button A to start a sort. The micro:bit asks the camera what it sees and decides trash or recycling.'],
  ['Shows its choice', 'The micro:bit screen shows a check mark and plays a happy sound for recycling, or an X and a low sound for trash, before the claw moves. Built in, nothing extra to buy.'],
  ['Arm and claw', 'A 4-motor metal arm kit with a metal gripper and a heavy base. It grabs the item, lifts it, swings left (recycling) or right (trash), and lets go.'],
  ['Body and tummy bins', 'A big painted box around the arm with two openings in its tummy: green on the left for recycling, black on the right for trash. Each opening drops into a small bin that slides out the back for counting.'],
  ['Base board', 'Everything is screwed to one board about 24 by 18 inches, with a taped X for the pickup spot. Fits the 3 foot table, no clamps.'],
];

export const ORDER = [
  { name: 'Robot arm kit, 4 motors, metal', qty: 1, price: 49.99, store: 'Waveshare', pn: 'Robot Arm for micro:bit', url: 'https://www.waveshare.com/robot-arm-for-micro-bit.htm', note: 'Metal arm and gripper, 4 metal gear servos, servo driver board for the micro:bit, power adapter, screwdrivers.' },
  { name: 'HuskyLens AI camera', qty: 1, price: 34.9, store: 'DFRobot', pn: 'SEN0305', url: 'https://www.dfrobot.com/product-1922.html', note: 'Learns cans and napkins. Comes with its cable.' },
  { name: 'micro:bit V2', qty: 1, price: 22.9, store: 'DFRobot', pn: 'MBT0039', url: 'https://www.dfrobot.com/product-2125.html', note: 'V2 has the speaker for the choice sounds.' },
];

export const LOCAL = [
  ['Slim cans, about 2 inches across, rinsed', '12 or more (mini soda or slim sparkling water cans)', 'Grocery store'],
  ['Paper napkins', '1 pack (used, crumpled, dried)', 'Grocery store'],
  ['Big sturdy box for the body', '1', 'Moving box or craft store'],
  ['Two small bins that fit inside the box', '2', 'Dollar store'],
  ['Plywood or thick foam board, about 24 x 18 in', '1', 'Hardware store'],
  ['Wood dowel or stick for the camera post', '1', 'Craft store'],
  ['Giant googly eyes, paint, tape, hot glue', 'Some', 'Craft store'],
  ['Micro-USB data cable', '1', 'Probably on hand'],
];

// Check these the day the parts arrive, before building.
export const CHECKS = [
  'The gripper opens wide enough for the cans. If not, use slimmer cans; standard 12 oz cans are about 2.6 inches across.',
  'The camera cable reaches the I2C pins on the arm\'s driver board. The board has spare I2C pins for extra parts.',
  'The arm lifts a can without sagging.',
];
