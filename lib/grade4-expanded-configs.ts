import type { Phase4MathConfig } from './grade4-phase4-math';
import type { Phase4SourceConfig } from './grade4-phase4-sources';

type Difficulty = 'easy' | 'medium' | 'hard';
const topics: [string, string, string, string, string, string][] = [
  ['the costume workshop', 'Mina', 'Jon', 'The Label Left Behind', 'label costume boxes for a school play', 'a faded label sent one box to the wrong rack'],
  ['the community kitchen', 'Leo', 'Sana', 'A Recipe in Two Hands', 'record the steps for packing picnic lunches', 'one note used the word next without identifying which tray came first'],
  ['the park visitor center', 'Inez', 'Owen', 'The Trail Marker Test', 'test a set of route cards for a guided walk', 'an arrow described a turn from a direction neither reader had written down'],
  ['the school greenhouse', 'Tess', 'Amir', 'The Seed Tray Ledger', 'compare records from numbered seed trays', 'a tray was turned around and the row labels no longer matched'],
  ['the neighborhood repair club', 'Davi', 'Mei', 'The Parts That Did Not Fit', 'write instructions for sorting reusable parts', 'a bin called small held two different sizes that fit different tools'],
  ['the history museum classroom', 'Luz', 'Theo', 'The Date on the Back', 'arrange copies of photographs for a history display', 'one photograph showed a date of printing rather than a date of the event'],
  ['the river observation station', 'Ravi', 'Elena', 'The Mark Above the Water', 'compare water-height records from two safe viewing points', 'one reader measured from the top of a rail and the other from the marked reference line'],
  ['the school stage', 'Wren', 'Sam', 'The Cue after the Pause', 'record lighting cues for a short performance', 'a silent pause was mistaken for the end of a scene'],
];
const processes = [
  ['How a Rain Barrel Stores Water', 'rainwater storage', ['rain falls on a roof', 'gutters guide water through a screened inlet', 'a barrel holds some water while excess flows through an overflow outlet'], 'overflow', 'water leaving when a container reaches its designed level', 'Stored rain can support some outdoor watering.', 'storage capacity, water quality, and maintenance limit its use.', 'like a bucket with a planned spillway'],
  ['How a Window Screen Works', 'screening an opening', ['air reaches a mesh screen', 'the small openings allow air through while blocking larger objects', 'air enters the room through the screened opening'], 'mesh', 'a material with many small connected openings', 'A screen can admit air while keeping out many insects.', 'a screen does not remove every small particle or replace safe ventilation design.', 'like a gate that admits some sizes and blocks others'],
  ['How a Gutter Guides Rain', 'roof drainage', ['rain reaches a sloping roof', 'gutters collect runoff and direct it toward a downspout', 'the outlet guides the water toward a planned drainage area'], 'runoff', 'water moving across a surface', 'Guiding runoff can help protect building entrances.', 'blocked gutters or unsuitable outlets can cause water to collect in harmful places.', 'like connected channels that lead toward an outlet'],
  ['How a Door Closer Slows Motion', 'controlled door closing', ['a person opens the door and stores energy in its closer', 'the closer releases the energy while resistance slows movement', 'the door returns toward its closed position'], 'resistance', 'an effect that opposes or slows motion', 'Controlled movement can reduce slamming.', 'a poorly adjusted closer can make a door difficult for some people to use.', 'like letting a stretched band return gradually rather than suddenly'],
  ['How Mulch Changes a Garden Surface', 'garden surface management', ['a gardener places suitable mulch over exposed soil', 'the covering reduces direct sunlight and air movement at the soil surface', 'water can evaporate more slowly under some conditions'], 'evaporation', 'liquid water changing into water vapor', 'Mulch can help retain soil moisture.', 'its effect depends on material, depth, weather, and plant needs.', 'like a protective covering whose usefulness depends on its placement'],
  ['How Reflectors Return Light', 'light reflection', ['light from a source reaches a reflector', 'the reflector redirects some of the light', 'some reflected light travels toward an observer'], 'reflection', 'light changing direction at a surface', 'Reflectors can make an object more visible when light reaches them.', 'they do not make their own light and cannot guarantee visibility from every direction.', 'like sending part of an incoming signal along another path'],
  ['How a Filter Separates Particles', 'particle filtration', ['water carrying particles enters a filter', 'openings in the filter hold back some larger particles', 'water and smaller materials pass through'], 'filtration', 'separating some materials by passing a mixture through a barrier', 'A filter can remove some suspended particles.', 'a simple filter does not necessarily remove dissolved substances or make water safe to drink.', 'like sorting objects by which ones fit through openings'],
  ['How Sound Travels along a String', 'a model string telephone', ['a speaker makes a cup vibrate', 'a taut string carries vibrations toward another cup', 'the second cup vibrates and creates sound in nearby air'], 'vibration', 'repeated back-and-forth movement', 'The model can help explain how a disturbance transfers energy.', 'loose strings, contact with other objects, and material differences can change the result.', 'like a connected pathway transferring a disturbance'],
] as const;
const proposals = [
  ['a shared costume library', 'Should the School Share Reusable Costumes?', 'Costume sharing can reduce duplicate purchases, but cleaning, fit, storage, and equal access need a plan.', 'cleaning and safe storage must be documented.', 'students must have suitable choices without being required to pay.', 'repair time and replacement costs must be included.'],
  ['a school garden tool library', 'Should the School Share Garden Tools?', 'A tool library can reduce duplicate equipment, but supervision, safe storage, and maintenance determine its usefulness.', 'tools must be checked and used under suitable supervision.', 'students must have suitable tools and routes for their needs.', 'inspection and repair time must be included in the budget.'],
  ['a covered bicycle parking area', 'Should the School Cover Its Bicycle Parking?', 'Covered parking can protect some bicycles from rain, but space, drainage, and safe routes require planning.', 'walking and emergency routes must remain clear.', 'people using mobility devices must retain access.', 'drainage and repair costs must be included.'],
  ['a reusable art-material station', 'Should the School Reuse Art Materials?', 'Reusing suitable materials can reduce waste, but safe selection, sorting, and storage take effort.', 'materials must be clean and suitable for student use.', 'every student must have access to usable materials.', 'staff time for sorting and disposal must be included.'],
  ['a community repair workshop', 'Should the Center Hold Repair Workshops?', 'Repair workshops can extend the life of suitable objects, but skill, supervision, and safety limits matter.', 'trained adults must approve tasks and supervise tools.', 'participants must have accessible work areas and alternatives.', 'objects that cannot be repaired safely must not be returned as safe.'],
  ['a museum audio-guide program', 'Should the Museum Offer Audio Guides?', 'Audio guides can provide explanations, but content quality, device care, noise, and alternatives require planning.', 'written or visual alternatives must remain available.', 'sound levels and routes must not interfere with other visitors.', 'device cleaning, charging, and replacement must be funded.'],
  ['a riverside observation platform', 'Should the Park Add an Observation Platform?', 'An observation platform can support learning without entering a stream, but safe siting and habitat effects need review.', 'barriers and access routes must meet safety requirements.', 'construction must protect sensitive habitat and water quality.', 'inspection, repairs, and seasonal closures must be planned.'],
  ['an after-school theater program', 'Should the School Expand Its Theater Program?', 'Theater can support communication and cooperation, but time, access, supervision, and costs need careful planning.', 'participation must not depend on buying expensive supplies.', 'supervised accessible rehearsal space must be available.', 'transport needs and staff time must be addressed.'],
];
const experiments = [
  { question: 'Does increasing a model ramp’s height change how far a ball rolls?', variable: 'the ramp height', controls: ['the ball', 'the floor surface'], readings: ['the lower ramp sending the ball 15 centimeters', 'the higher ramp sending it 27 centimeters', 'a repeated higher-ramp trial sending it 26 centimeters'], conclusion: 'the ball rolled farther from the higher ramp in these trials' },
  { question: 'Does a shade cover change a container’s temperature under a lamp?', variable: 'the presence of a shade cover', controls: ['the container type', 'the heating time'], readings: ['the uncovered container reaching 28 degrees Celsius', 'the covered container reaching 22 degrees Celsius', 'a repeated covered trial reaching 23 degrees Celsius'], conclusion: 'the covered container reached a lower temperature in these trials' },
  { question: 'Does a channel’s shape change how soon water reaches its outlet?', variable: 'the channel shape', controls: ['the poured water amount', 'the tray slope'], readings: ['the original channel taking 20 seconds', 'the changed channel taking 12 seconds', 'a repeated changed-channel trial taking 13 seconds'], conclusion: 'the changed channel delivered water to the outlet sooner in these trials' },
  { question: 'Does adding a cushion change how loudly a model door closes?', variable: 'the presence of a cushion', controls: ['the release angle', 'the microphone position'], readings: ['the uncushioned door producing a reading of 80 on the classroom sound meter', 'the cushioned door producing a reading of 65', 'a repeated cushioned trial producing a reading of 66'], conclusion: 'the cushion reduced the measured closing sound in these trials' },
  { question: 'Does covering a soil model change how much water remains?', variable: 'the surface covering', controls: ['the starting water amount', 'the heating time'], readings: ['the uncovered model retaining 20 grams of water', 'the covered model retaining 32 grams', 'a repeated covered trial retaining 31 grams'], conclusion: 'the covered model retained more water in these trials' },
  { question: 'Does a reflective patch change how far away a marker can be noticed?', variable: 'the reflective patch', controls: ['the lamp brightness', 'the viewing direction'], readings: ['the plain marker being noticed at 3 meters', 'the patched marker being noticed at 8 meters', 'a repeated patched-marker trial reaching 7 meters'], conclusion: 'the patch increased the noticing distance under these test conditions' },
  { question: 'Does a finer screen catch more of the test particles?', variable: 'the screen opening size', controls: ['the particle mixture', 'the poured water amount'], readings: ['the coarse screen catching 4 test particles', 'the finer screen catching 15', 'a repeated fine-screen trial catching 14'], conclusion: 'the finer screen caught more of these test particles' },
  { question: 'Does string tension change how many spoken words listeners identify?', variable: 'the string tension', controls: ['the spoken word list', 'the distance between the cups'], readings: ['listeners identifying 10 words with a loose string', 'listeners identifying 18 with a taut string', 'listeners identifying 17 on a repeated taut-string trial'], conclusion: 'listeners identified more words with the taut string in these trials' },
] as const;
const vocabulary = [
  ["matching", "showing the same label on both records"],
  ["next", "immediately following the step just completed"],
  ["visible", "possible to see from the starting point"],
  ["upright", "standing with the marked end at the top"],
  ["compact", "small enough to fit in the sorting tray"],
  ["original", "made at the time of the event"],
  ["level", "even with the reference mark"],
  ["immediate", "happening immediately after the scene ends and the signal is given"],
];
const pilotMeasures = [
  ['Costumes borrowed', 'washing costumes between loans took extra time'],
  ['Tools returned on time', 'cleaning and checking tools took extra staff time'],
  ['Bicycles parked under cover', 'clearing water from the entrance took extra time'],
  ['Projects using leftover materials', 'sorting safe scraps took extra staff time'],
  ['Items repaired', 'checking repaired items took extra staff time'],
  ['Audio tours completed', 'visitors who wanted spoken directions found the guides helpful, but visitors who needed written directions asked for transcripts'],
  ['Visits to the platform', 'maintaining the path to the platform took extra time'],
  ['Students attending rehearsals', 'preparing the stage took extra staff time'],
] as const;
const seeds = [7, 8, 9, 10, 11, 13, 14, 16];
export const expandedSourceConfigs: Phase4SourceConfig[] = topics.map((topic, i) => {
  const [setting, character, partner, title, task, mistake] = topic, [infoTitle, subject, process, term, termMeaning, benefit, limitation, comparison] = processes[i];
  const [issue, ptTitle, explanationFocus, ...requirements] = proposals[i];
  const experiment = experiments[i];
  const testNumber = i + 11, difficulty: Difficulty = i < 2 ? 'easy' : i < 5 ? 'medium' : 'hard';
  return {
    testNumber, difficulty,
    literary: { title, character, partner, setting, task, mistake, preservedEvidence: 'The original mark and the time beside it showed exactly when the two records began to differ.', revision: 'They replaced the unclear instruction with numbered steps, a common reference, and a signal for repeating an uncertain observation.', word: vocabulary[i][0], wordMeaning: vocabulary[i][1], theme: 'Honest records and clear shared directions can turn a mistake into a useful improvement.' },
    information: { title: infoTitle, subject, process: [...process], term, termMeaning, benefit, limitation, comparison },
    listening: [
      { title: `Testing a ${['Cardboard Ramp', 'Shade Cover', 'Drainage Channel', 'Door Cushion', 'Soil Cover', 'Reflective Marker', 'Filter Screen', 'String Telephone'][i]}`, subject: `a classroom ${['ramp', 'shade', 'drainage', 'cushioning', 'soil-cover', 'visibility', 'filter', 'sound-transfer'][i]} model`, question: experiment.question, changedVariable: experiment.variable, controls: [...experiment.controls], measurements: [...experiment.readings], conclusion: experiment.conclusion, limitation: 'the model and these fictional practice observations do not establish safety or results for every real setting' },
      { title: `A Closer Look at ${subject}`, subject, stages: [...process], evidence: ['measurements repeated at marked locations', 'records of the conditions during each trial'], conclusion: 'linked stages and local conditions help explain the observed result', limitation: 'one demonstration cannot establish the result for all conditions' }
    ],
    pt: { title: ptTitle, issue, explanationFocus, requirements: requirements as [string, string, string], pilot: { scope: `a fictional center testing the idea for ${6 + i * 2} weeks with two groups`, resultA: `the number of ${pilotMeasures[i][0].toLowerCase()} rose from ${12+i} to ${18+i} in the second half of the pilot.`, resultB: 'more participants described the arrangement as useful after a small adjustment.', concern: `Staff reported that ${pilotMeasures[i][1]}. One access route also needed adjustment.`, limitation: 'the pilot did not include every season, a full replacement cycle, or every group that might use the service. Further trials should include quieter and busier periods and record every required access check.' }, table: { rowHeader: 'Pilot measure', columns: ['First half', 'Second half'], rows: [{ label: pilotMeasures[i][0], values: [12 + i, 18 + i] }, { label: 'Weekly maintenance hours', values: [3 + i, 4 + i] }, { label: 'Accessible work areas after adjustment', values: ['4 of 4', '4 of 4'] }] } },
    research: [`how to study ${subject}`, `running ${issue}`, `the results of ${issue}`],
    writingContexts: [`a story set in ${setting}`, `an explanation of ${subject}`, `a proposal for ${issue}`, '', '', `a conversation at ${setting}`]
  };
});
export const expandedMathConfigs: Phase4MathConfig[] = expandedSourceConfigs.map((source, i) => {
  const [a, b, loading, travel] = [
    [6, 4, 12, 25], [8, 5, 15, 30], [9, 6, 16, 29], [12, 7, 19, 34],
    [14, 9, 21, 23], [18, 12, 28, 37], [23, 14, 32, 46], [27, 16, 39, 48],
  ][i];
  const clock = (minutes: number) => {
    const hour = Math.floor(minutes / 60);
    return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour >= 12 ? 'p.m.' : 'a.m.'}`;
  };
  const start = 11 * 60 + 35;
  const departure = clock(start + loading), arrival = clock(start + loading + travel);
  const smallCount = 5 + (i % 3);
  const load = 3 * a + smallCount * b;
  const am = 3 * a + 4 * b, pm = 3 * a + 2 * b, amMax = am + 2 * b, pmMax = pm + 2 * b;
  const hard = source.difficulty === 'hard', testNumber = source.testNumber;
  const constraint = { kind: 'all' as const, constraints: [
    ...[0, 1, 2, 3].map(index => ({ kind: 'field-number' as const, index, min: 0, integer: true })),
    ...([[0, 1, am, amMax], [2, 3, pm, pmMax]] as const).flatMap(([first, second, low, high]) => [
      { kind: 'linear-comparison' as const, terms: [{ index: first, coefficient: a }, { index: second, coefficient: b }], operator: '>=' as const, value: low },
      { kind: 'linear-comparison' as const, terms: [{ index: first, coefficient: a }, { index: second, coefficient: b }], operator: '<=' as const, value: high }
    ]),
    { kind: 'linear-comparison' as const, terms: [{ index: 0, coefficient: 1 }, { index: 2, coefficient: 1 }], operator: '>=' as const, value: 4 },
    { kind: 'linear-comparison' as const, terms: [{ index: 1, coefficient: 1 }, { index: 3, coefficient: 1 }], operator: '>=' as const, value: 5 }
  ] };
  return { testNumber, difficulty: source.difficulty, baseId: 50000 + (testNumber - 6) * 2000, setting: source.literary.setting.replace(/^the /, ''), objects: ['supply kits', 'labels', 'cards', 'trays'], seed: seeds[i], pt: {
    sourceId: `g4-t${testNumber}-math-pt-delivery`, title: `Test ${testNumber} Workshop Delivery Plan`,
    directions: `Use this workshop delivery plan for all five tasks. A large sealed package has mass ${a} kg and a small sealed package ${b} kg. Packages remain whole during transport; contents may be divided among stations after arrival. Morning capacity is ${amMax} kg and afternoon capacity is ${pmMax} kg. Table minimums are new deliveries, separate from starting supplies.`,
    table: { rowHeader: 'Station', columns: ['Starting supplies', 'Morning delivery minimum', 'Afternoon delivery minimum'], rows: [{ label: 'A', values: [`2 × ${a} kg + 1 × ${b} kg`, `${a + b} kg`, `${a} kg`] }, { label: 'B', values: [`1 × ${a} kg + 3 × ${b} kg`, `${a + 2 * b} kg`, `${a + b} kg`] }, { label: 'C', values: [`3 × ${b} kg`, `${a + b} kg`, `${a + b} kg`] }] },
    q1: { prompt: 'What is the starting mass at Station A, in kilograms?', answer: String(2 * a + b), explanation: `2 × ${a} + ${b} = ${2 * a + b} kg.` },
    q2: { prompt: hard ? `Station B uses ${b} kg. Enter its starting mass in grams, then its remaining mass in kilograms.` : `Station B uses ${b} kg. Enter its starting and remaining masses in kilograms.`, labels: [hard ? 'Starting grams' : 'Starting kilograms', 'Remaining kilograms'], answers: [String((a + 3 * b) * (hard ? 1000 : 1)), String(a + 2 * b)], explanation: `Station B starts with ${a + 3 * b} kg (${(a + 3 * b) * 1000} g); subtract ${b} kg to leave ${a + 2 * b} kg.` },
    q3: { prompt: `Loading begins at 11:35 a.m. It takes ${loading} minutes, followed by ${travel} minutes of travel. Enter the departure and arrival times.`, labels: ['Departure', 'Arrival'], answers: [departure, arrival], explanation: `Adding ${loading} minutes to 11:35 a.m. gives ${departure} Add ${travel} minutes to reach ${arrival}` },
    q4: { prompt: `A planner puts 3 large and ${smallCount} small packages on the morning cart and says the load is legal with at least ${b} kg of spare capacity. Evaluate both parts of the claim.`, exemplar: `The load is 3 × ${a} + ${smallCount} × ${b} = ${load} kg. The limit is ${amMax} kg. ${load > amMax ? "It exceeds the limit, so both claims are false." : load === amMax ? "It is legal but has no spare capacity." : "Both claims are true. The remaining capacity is " + b + " kg."}` },
    q5: { prompt: `Plan both deliveries. Enter morning large, morning small, afternoon large, and afternoon small package counts. Meet the table’s total minimums: morning ${am}–${amMax} kg and afternoon ${pm}–${pmMax} kg. Use at least 4 large and 5 small packages across both trips. All counts must be nonnegative whole numbers.`, labels: ['Morning large', 'Morning small', 'Afternoon large', 'Afternoon small'], sample: ['3', '4', '3', '2'], alternate: ['3', '5', '3', '3'], constraint, explanation: `Morning 3 × ${a} + 4 × ${b} = ${am} kg; afternoon 3 × ${a} + 2 × ${b} = ${pm} kg. This meets the delivery minimums and capacities and uses 6 large and 6 small packages.` }
  } };
});
