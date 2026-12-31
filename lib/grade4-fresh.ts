import type { Question } from "./questions";
import { fullWrite } from "./grade4-writing";

type Task = Pick<Question,"standard"|"questionText"|"type"|"correctAnswer"|"explanation"> & Partial<Question>;
function choice(standard:string, questionText:string, options:string[], key:string, explanation:string):Task {
  const many=key.length>1;
  return {standard, questionText:questionText+(many?" Select two.":""), explanation,
    type:many?"multi-select":"multiple-choice",correctAnswer:many?[...key]:key,
    options:options.map((text,i)=>({text,label:"ABCD"[i]})),
    ...(many?{selection:{min:2,max:2},scoringRule:{kind:"unordered-set",acceptedAnswers:[...key]}} as const:{})};
}
// Pair inference and evidence at the same three positions as the released form.
function withEvidence(task:Task, evidence:string[], key:string):Task {
  const {options, ...rest}=task;
  if (!options || typeof task.correctAnswer !== "string") throw new Error("A single choice is needed for part A");
  return {...rest,type:"two-part",questionText:"Use the passage or presentation to answer both parts.",
    partAPrompt:task.questionText,partAOptions:options,
    partBPrompt:"Which detail best supports your answer to Part A?",
    partBOptions:evidence.map((text,i)=>({text,label:"ABCD"[i]})),
    correctAnswer:[task.correctAnswer,key],scoringRule:{kind:"ordered-fields"},
    rubric:"1 point for both the answer and its supporting detail."};
}
function number(standard:string,questionText:string,answer:number,explanation:string):Task {
  return {standard,questionText,type:"text-input",correctAnswer:String(answer),explanation,
    scoringRule:{kind:"numeric-equivalent",acceptedValues:[answer]}};
}
function twoPointFields(task: Task): Task {
  const [first, second] = task.correctAnswer;
  const constraints = [first, second].map((value, index) => ({kind:"field-equals" as const, index, value}));
  return {...task, points:2, rubric:"Award 1 point for each correct entry. Give 0 if neither is correct.",
    scoringRule:{kind:"partial-credit",tiers:[
      {points:2,constraint:{kind:"all",constraints}},
      {points:1,constraint:{kind:"any",constraints}},
    ]}};
}
function fields(standard:string,questionText:string,labels:string[],answers:number[],explanation:string):Task {
  return {standard,questionText,type:"multi-input",correctAnswer:answers.map(String),explanation,
    responseFields:labels.map(label=>({label})),scoringRule:{kind:"ordered-fields"}};
}
function match(standard:string,questionText:string,gridRows:string[],gridColumns:string[],cells:string[]):Task {
  return {standard,type:"grid-match",questionText,gridRows,gridColumns,correctAnswer:cells,
    gridSelection:{perRowMin:1,perRowMax:1},scoringRule:{kind:"unordered-set",acceptedAnswers:cells},
    explanation:cells.map(cell=>{const [r,c]=cell.split(":").map(Number);return gridRows[r]+" → "+gridColumns[c]}).join(". ")};
}
function explain(standard:string,questionText:string,explanation:string):Task {
  return {standard,questionText,explanation,type:"short-answer",correctAnswer:explanation,points:2,dok:3,
    rubric:"2 points for a supported answer with both details in the example. 1 point for one accurate detail. 0 for neither. Accept equivalent reasoning.",
    scoringRule:{kind:"manual-rubric"}};
}
const math19:Task[]=[
  number("4.NBT.A.1","How many groups of 100 make the value of the 8 in 382,405?",800,"The 8 stands for 80,000. Divide by 100."),
  choice("4.NBT.A.2","Which number is between 49,890 and 49,908?",["49,809","49,880","49,901","49,918"],"C","49,901 is 11 above the lower limit and 7 below the upper limit."),
  number("4.NBT.A.3","What is the smallest whole number that rounds to 3,600 to the nearest hundred?",3550,"3,550 is halfway and rounds up. One less rounds down."),
  number("4.NBT.B.4","A counter reads 30,006 and increases by one for each ticket scanned. After 8,749 tickets are scanned, what does it read?",38755,"Add the new tickets to 30,006."),
  fields("4.NBT.B.5","Complete 26 × 14 by splitting 14 into 10 and 4.",["26 × 10","26 × 4","26 × 14"],[260,104,364],"Combine 260 and 104."),
  number("4.NBT.B.6","A shop packs 672 beads equally into 7 jars. How many go in one jar?",96,"7 × 90 = 630. Another 6 groups of 7 make 42."),
  choice("4.OA.A.1","A red kite costs $24. That is 3 times the blue kite’s price. Which equations find the blue price b?",["24 ÷ 3 = b","24 + 3 = b","24 × 3 = b","3 × b = 24"],"AD","Three equal blue prices make 24."),
  choice("4.OA.B.4","Which number has exactly three positive factors?",["8","9","10","11"],"B","Only 9 has just three factors, 1, 3 and 9."),
  number("4.OA.C.5","Start at 2. Add 3, then double, and keep alternating. The list begins 2, 5, 10, 13. What is the sixth term?",29,"Double 13 to get 26, then add 3."),
  match("4.NF.A.1","Match each fraction to its equal value.",["2/8","6/8","4/8"],["1/2","1/4","3/4"],["0:1","1:2","2:0"]),
  choice("4.NF.A.2","Which amounts exceed half a liter?",["2/5 L","5/8 L","3/6 L","7/12 L"],"BD","Half is 4 eighths or 6 twelfths."),
  number("4.NF.B.3","A runner covers 3/8 mile, then 4/8 mile. How many eighths of a mile is that?",7,"Count eighths by adding 3 and 4."),
  number("4.NF.B.4","Six friends each use 2/3 meter of cord. How many meters do they use?",4,"12 thirds make 4 wholes."),
  choice("4.NF.C.5","Which sum equals 63/100?",["6/100 + 3/10","6/10 + 3/10","6/10 + 3/100","60/100 + 30/100"],"C","6 tenths are 60 hundredths."),
  {...number("4.NF.C.6","Shade 0.32 of the square.",32,"32 hundredths means any 32 cells."),type:"shade-grid",shadeGrid:{rows:10,cols:10,requiredCount:32},correctAnswer:Array.from({length:32},(_,i)=>Math.floor(i/10)+":"+i%10),scoringRule:undefined},
  number("4.MD.A.1","A trail is 2 kilometers and 85 meters long. Give the distance in meters.",2085,"Two kilometers are 2,000 meters."),
  match("4.MD.C.5","Match each turn with its angle.",["Half turn","Quarter turn","Three quarters of a turn"],["90°","180°","270°"],["0:1","1:0","2:2"]),
  number("4.MD.A.2","A movie ends at 4:12 p.m. It began at 2:48 p.m. How many minutes did it last?",84,"12 minutes to 3, then 60 to 4, then 12 more."),
  number("4.MD.A.3","A rectangular pond covers 63 square meters. It is 7 meters wide. How many meters of fencing enclose it?",32,"The length is 9. Double the sum of 7 and 9."),
  twoPointFields(fields("4.OA.A.3","An orchard packs 135 pears into boxes of 8. Only full boxes ship. How many boxes ship and how many pears stay?",["Boxes shipped","Pears left"],[16,7],"16 × 8 = 128 and 135 − 128 = 7.")),
  choice("4.NBT.B.5","Lena claims 39 × 6 is 239. Which check disproves her claim?",["39 is almost 40.","Six groups of 39 must give an even number.","239 is less than 240.","39 is greater than 6."],"B","A multiple of six is even, but 239 is odd."),
  choice("4.NF.A.2","Why might half of one sandwich be more food than three quarters of another?",["The first sandwich could be much larger.","Halves always exceed quarters combined.","3/4 equals 1/2.","Only the numerator matters."],"A","Comparing these fractions alone assumes equal wholes."),
  choice("4.G.A.2","Which facts must be true about every rectangle?",["Its four sides are equal.","It has four right angles.","Opposite sides are parallel.","It has exactly one line of symmetry."],"BC","A rectangle needs four right angles and has two pairs of parallel sides."),
  number("4.MD.C.7","A right angle is split into three parts. Two measure 19° and 42°. How many degrees are in the third?",29,"90 − 19 − 42 = 29."),
  choice("4.OA.B.4","Kai can arrange 36 tiles in equal rows without gaps. Which row lengths work?",["5","6","8","9"],"BD","6 × 6 and 9 × 4 both give 36."),
  choice("4.G.A.3","A paper heart has just one line of symmetry, from its top notch to its bottom tip. Which fold matches the halves?",["Across its widest part","Along either sloping edge","Along the notch-to-tip line","From the tip to any point"],"C","A fold on a symmetry line places matching points together."),
  choice("4.NF.C.7","What proves 0.45 is less than 0.5?",["45 is greater than 5.","45 hundredths is below 50 hundredths.","0.5 has fewer digits.","4 + 5 is greater than 5."],"B","Compare both values in hundredths."),
  choice("4.MD.A.3","A square has perimeter 24 cm. Eli says its area must also be 24 square cm. Which response is correct?",["Yes, the units match.","No, the sides are 12 cm.","Yes, all squares work this way.","No, its area is 6 × 6 square cm."],"D","Four equal sides of 6 cm enclose 36 square cm."),
  {standard:"4.MD.B.4",type:"line-plot",questionText:"Plot the lengths of six shells in inches. Two are 1/2, one is 1, and the rest are 1 1/2.",linePlotLabels:["0","1/2","1","1 1/2"],linePlotMaxDots:4,correctAnswer:["1:1","1:2","2:1","3:1","3:2","3:3"],scoringRule:{kind:"unordered-set",acceptedAnswers:["1:1","1:2","2:1","3:1","3:2","3:3"]},explanation:"6 − 2 − 1 leaves three shells at 1 1/2."},
  number("4.OA.A.3","Ben needs 80 name tags. He has 17. Tags come in sheets of 10. How many whole sheets must he buy at minimum?",7,"63 tags remain. Six sheets leave him three short."),
  fields("4.MD.A.2","A class buys 3 notebooks at $2.25 each and pays with $10. Give both amounts in cents.",["Total cost","Change"],[675,325],"3 × 225 = 675. Subtract from 1,000 cents.")
];

const math20:Task[]=[
  number("4.NBT.A.2","Build the greatest six-digit number with 0, 1, 4, 5, 7 and 8 once each and 4 in the thousands place.",874510,"Put 8 and 7 first, then 4, then the remaining digits in decreasing order."),
  fields("4.NBT.A.1","Compare the two 6s in 660,240.",["Value of left 6","How many times the value of the other 6?"],[600000,10],"600,000 is ten times 60,000."),
  choice("4.NBT.A.3","Which round to 50,000 to the nearest ten thousand but not to the nearest thousand?",["45,002","49,999","54,990","55,000"],"AC","The ten-thousand interval is 45,000 through 54,999. Exclude 49,500 through 50,499."),
  number("4.NBT.B.4","Find the gap between 1,000,000 and the sum of 386,404 and 297,698.",315898,"The sum is 684,102. Subtract from a million."),
  number("4.NBT.B.5","A printer uses 48 dots in each of 76 rows. How many dots are missing if only 3,000 print?",648,"76 × (50 − 2) = 3,648."),
  fields("4.NBT.B.6","A machine makes 3,857 buttons in batches of 9 except for the final batch.",["Full batches","Buttons in final batch"],[428,5],"428 groups use 3,852 buttons."),
  choice("4.OA.A.2","Nia walked 5 times as far as Pat and 32 meters farther than Pat. Which equation finds Pat’s distance p?",["5 + p = 32","5 × p = 32","p − 5 = 32","4 × p = 32"],"D","The extra distance is four copies of Pat’s distance."),
  number("4.OA.B.4","Which whole number between 50 and 70 is a multiple of both 8 and 7?",56,"56 equals 8 × 7."),
  choice("4.OA.C.5","The letters T, R, E, E repeat in order starting at position 1. Which positions show R?",["17","26","34","40"],"BC","R occurs at 2 and every fourth position after that."),
  number("4.NF.A.1","A drawing shows 9 of 12 equal parts colored. Another drawing of the same whole has 20 equal parts. How many should be colored to match?",15,"9/12 equals 3/4. Three groups of 5 give 15."),
  match("4.NF.A.2","Compare each fraction with 2/3.",["5/8","8/12","7/10"],["Greater","Equal","Less"],["0:2","1:1","2:0"]),
  number("4.NF.B.3","A ribbon is 5 1/8 yards long. After cutting off 2 5/8 yards, how many eighths of a yard remain?",20,"41 eighths minus 21 eighths leaves 20 eighths."),
  choice("4.NF.B.4","Which expressions equal 2 1/4?",["3 × 3/4","2 × 1/4","9 × 1/4","4 × 2/3"],"AC","Both products make 9 fourths."),
  number("4.NF.C.5","How many hundredths must be added to 4/10 and 17/100 to make one whole?",43,"40 + 17 = 57 hundredths. The gap is 43 hundredths."),
  choice("4.NF.C.7","Which list runs from least to greatest?",["0.7, 0.07, 0.77","0.07, 0.7, 0.77","0.77, 0.07, 0.7","0.07, 0.77, 0.7"],"B","The counts of hundredths are 7, 70 and 77."),
  fields("4.MD.A.1","A relay uses 3 lengths of 2 yards and 1 extra foot. Convert the full distance.",["Feet","Inches"],[19,228],"6 yards make 18 feet. Add one foot and multiply 19 by 12."),
  number("4.MD.C.5","A dial has 12 equal spaces around its center. How many degrees does the pointer sweep across 7 spaces?",210,"Each space is 360 ÷ 12 = 30 degrees."),
  number("4.OA.A.3","The first bus leaves at 8:15 a.m. Another leaves every 18 minutes. How many buses have left by 9:30 a.m., including the first?",5,"Four full intervals fit in 75 minutes. Include the first bus."),
  number("4.MD.A.3","A rectangle is 4 times as long as it is wide. Its perimeter is 60 cm. Find its area in square centimeters.",144,"Ten widths equal 60. Multiply 6 by 24."),
  twoPointFields(fields("4.MD.A.2","A tank holds 8 L when full. It starts half full. A pump adds 375 mL each minute for 8 minutes.",["Added (mL)","Space still empty (mL)"],[3000,1000],"8 × 375 = 3,000. The empty half held 4,000 mL.")),
  choice("4.OA.B.4","Jules says every odd number above 1 is prime. Which examples disprove this?",["21","23","29","35"],"AD","21 = 3 × 7 and 35 = 5 × 7."),
  choice("4.NBT.B.6","Why can 2,014 ÷ 4 have a zero in the tens place of its whole-number quotient?",["The final digit is even.","4 divides 20 exactly and the next 1 ten cannot make four tens.","4 is smaller than 14.","The dividend contains zero."],"B","After 5 hundreds there is only 1 ten to share. Regroup it into ones."),
  choice("4.NF.A.2","Sam uses 1 as a benchmark for 11/12 and 7/8. Which comparison explains the result?",["7/8 is larger because 8 is smaller.","Both are equal because each lacks one part.","11/12 is larger because 1/12 is less than 1/8.","11/12 is smaller because 12 is larger."],"C","A smaller gap from 1 means a larger fraction here."),
  match("4.G.A.2","Classify triangles by their largest angle.",["Largest angle 89°","Largest angle 110°","Largest angle 90°"],["Right","Acute","Obtuse"],["0:1","1:2","2:0"]),
  choice("4.G.A.3","Which shapes have more than two lines of symmetry?",["Square","Non-square rectangle","Equilateral triangle","Triangle with three different sides"],"AC","A square has four and an equilateral triangle has three."),
  number("4.MD.C.7","Three angles make a full turn around a point with no gaps or overlap. One measures 124°. The other two are equal. Find one of the equal angles in degrees.",118,"360 − 124 = 236. Share equally."),
  choice("4.NBT.B.5","A student writes 52 × 38 = 52 × 40 − 2. What should replace the final 2?",["38","40","52","104"],"D","Remove two entire groups of 52."),
  choice("4.MD.A.3","Four rectangular pens each have area 48 square feet and whole-number sides. Which has the least perimeter?",["1 by 48","3 by 16","4 by 12","6 by 8"],"D","Their perimeters are 98, 38, 32 and 28 feet. The omitted 2 by 24 pen needs 52 feet."),
  number("4.MD.B.4","On a line plot each X represents one bottle. The marks are 1/4 L: XX, 1/2 L: XXX, 3/4 L: XXXX. How many whole liters are in all the bottles together?",5,"2 + 6 + 12 = 20 quarters, or 5 liters."),
  fields("4.OA.A.3","A hall removes 2 seats from every third row, starting with row 3. It began with 14 rows of 16 seats.",["Rows changed","Seats left"],[4,216],"Rows 3, 6, 9 and 12 lose 8 seats altogether. Subtract from 224."),
  number("4.MD.A.2","A club has $50. Rental costs $14, then each player costs $4. Two coaches also attend for $2 each. How many players can the club afford at most?",8,"50 − 14 − 4 leaves 32 dollars, enough for eight players.")
];

function mathTask(test:number):Task[] {
  const theater=test===19;
  const studentDirections=theater?"A theater sells tickets at the prices below. Each show has 120 seats. Each visitor needs one seat. The theater pays $300 per show to use the hall. There are no other costs.":"A crew makes one rectangular mosaic for each wall. Each square tile covers one square foot. Gold tiles cost $3 each and blue tiles cost $2 each. Each mosaic has a gold border one tile wide all the way around. Fill the inside with blue tiles. Count corner tiles only once.";
  const dataTable=theater?
    {rowHeader:"Ticket",columns:["Price","Friday sales","Saturday sales"],rows:[{label:"Adult",values:["$8","32","45"]},{label:"Child",values:["$5","68","69"]}]}:
    {rowHeader:"Wall",columns:["Width (ft)","Height (ft)"],rows:[{label:"East",values:["10","6"]},{label:"West",values:["8","8"]}]};
  const tasks=theater?[
    number("4.OA.A.3","How many seats were empty on Friday?",20,"120 − 32 − 68 = 20."),
    number("4.NBT.B.5","How many dollars came from Saturday child tickets?",345,"69 × 5 = 345."),
    fields("4.MD.A.2","Find Friday’s ticket income and the amount left after hall rental in dollars.",["Income","Left after rental"],[596,296],"32 × 8 + 68 × 5 = 596. Subtract 300."),
    explain("4.OA.A.3","A group of 7 wants to buy the remaining Saturday seats. Can everyone fit? Explain with numbers.","114 seats sold leaves 6 empty. Seven people need one more seat than is available."),
    number("4.OA.A.3","For a new show, 20 adult tickets have sold. What is the fewest additional child tickets needed to pay for the hall?",28,"20 adults pay $160. The remaining $140 takes 28 child tickets.")
  ]:[
    number("4.MD.A.3","How many tiles of both colors together cover the East wall?",60,"10 × 6 = 60."),
    fields("4.MD.A.3","Give the dimensions of the blue part on the East wall in feet.",["Width","Height"],[8,4],"Remove a tile at each end of each dimension."),
    number("4.OA.A.3","How many gold tiles does the West wall need?",28,"64 total minus 36 inside leaves 28."),
    explain("4.MD.A.3","Uma says equal perimeters mean equal numbers of blue tiles on these walls. Check the perimeters and compare the interiors.","Both perimeters are 32 feet. The blue interiors use 32 and 36 tiles, so the claim fails."),
    number("4.MD.A.2","A sponsor gives $300 for both mosaics. How many additional dollars are needed to buy all tiles?",4,"56 gold tiles cost $168 and 68 blue cost $136. Together they cost $304.")
  ];
  return tasks.map(t=>({...t,studentDirections,dataTable}));
}

function passage(passageTitle:string,passage:string,tasks:Task[],recording?:string):Task[]{
  return tasks.map(t=>({...t,passageTitle,passage,...(recording?{audio:{title:passageTitle,transcript:passage,src:"/audio/presentations/grade-4/"+recording+".m4a"}}:{})}));
}
const reading19=[
  ...passage("The Last Window",`Every December, a train made of cardboard boxes ran along the inside of the bakery window. Each box had a window of its own. Inside one, a mouse in a red scarf read a newspaper. In another, a family of ducks shared a pie.

This year, Grandpa handed me the last car. “You decide who rides,” he said.

I cut a tiny crown from the gold paper under a cake. A queen would look fine in that car. But my people always came out looking like potatoes. I pinched the paper into a ball and slipped it into my pocket.

At closing time our neighbor Jo came for the leftover rolls. She carried them to the night crew at the hospital. She waved through the glass, her mitten as bright as a red apple. Then she bent down to study the train.

“Where do I sit?” she asked with a wink.

After she left, I tried drawing her face. One eye slid down toward her chin. I turned the paper over. What could you see of Jo when she stood outside in the dark? A red mitten. A striped sleeve. A bag of rolls.

I cut a sleeve that reached out of the little window. I glued on a mitten, then rolled six crumbs of brown paper into tiny loaves. I set the bag where a passenger’s feet would go.

Grandpa looked at it for a long time. “I should have saved her a seat years ago,” he said.

The next evening I waited behind the counter. Would Jo know? She stopped outside, looking from her hand to the window and back again. Then two red mittens waved at each other, one very small and one just the right size.`,[
    choice("RL.4.1","Why does Jo visit the bakery at closing time?",["To paint the glass","To collect bread for hospital workers","To take a train home","To buy a birthday cake"],"B","She takes the leftover rolls to the night crew."),
    choice("RL.4.4","What is compared to an apple?",["The pie","A paper ball","The queen’s crown","Jo’s mitten"],"D","The comparison describes its bright red color."),
    choice("RL.4.3","Which actions reveal that the narrator doubts their drawing skills?",["Crumpling the gold paper after thinking about drawing people","Waiting for Jo at the counter","Turning over the drawing of Jo’s face","Gluing a mitten to a sleeve"],"AC","The narrator gives up on two attempts at making people."),
    choice("RL.4.6","Who tells this story?",["The child who designs the last car","Grandpa","Jo","A hospital worker"],"A","The speaker calls the baker Grandpa and describes making the last car."),
    withEvidence(choice("RL.4.3","How does Jo’s joke change the story?",["It causes an argument.","It explains the ducks.","It gives the narrator a subject.","It makes Grandpa close early."],"C","The narrator starts trying to draw Jo after she asks about her seat."), ["The ducks share a pie.", "After Jo leaves, the narrator tries drawing her face.", "The bakery closes for the day.", "The crown is made from cake paper."], "B"),
    choice("RL.4.1","Which details show that Jo recognizes herself?",["She comes for rolls.","She looks between her hand and the display.","She carries bread to work.","She waves back at the tiny mitten."],"BD","She compares the mittens and returns the wave."),
    choice("RL.4.2","Which lesson fits the ending?",["Only realistic pictures tell stories.","Small details can help someone feel seen.","A gift needs expensive materials.","It is best to hide every mistake."],"B","The paper sleeve, mitten and rolls honor Jo without a portrait."),
    choice("RL.4.4","What does Grandpa mean by saving Jo a seat years ago?",["He regrets selling her ticket.","He forgot to offer her a chair.","He wants Jo to work at the bakery.","He thinks Jo deserved recognition earlier."],"D","He means a place of honor in the yearly train.")
  ]),
  ...passage("A Map for Your Fingers",`At the door of Bay Hall, a visitor can explore the building without taking a step. A raised map stands on a low table. Visitors can trace its lines with a finger. This kind of map is called tactile because people gather information by touch.

The makers started with an ordinary floor plan. When they raised every printed line, readers lost the main path among rows of tiny seats. The team removed the seats and marked each seating area with a single rough patch. Smooth stripes lead from the entrance to those patches. Raised circles mark elevators. A star marks the visitor’s starting point.

A key along the lower edge lets visitors feel a sample of each symbol beside its name in large print and in braille. Learning the symbols first makes the route easier to follow. The table faces the same direction as a person entering the hall. A turn to the left on the map is a turn to the left in the building.

During a trial, ten visitors used the first map to find the elevator. Six reached it without help. Ten different visitors tried the simpler map. Nine reached the elevator without help. Some of the second group had visited the hall before. The team wondered how much that experience helped.

The next trial will include only people new to the building. Meanwhile, a recording beside the map describes each route aloud. Visitors can stop it after a turn and start it again when they are ready.`,[
    choice("RI.4.2","What is the article mainly about?",["Choosing a theater seat","Learning to read large print","Designing and testing a map people can feel","Installing an elevator"],"C","Most paragraphs explain the raised map and how readers use it."),
    choice("RI.4.4","Which sense does tactile refer to?",["Touch","Hearing","Sight","Smell"],"A","Readers trace the raised lines with a finger."),
    match("RI.4.1","Match the symbol to its meaning.",["Star","Rough patch","Circle"],["Elevator","Starting point","Seating area"],["0:1","1:2","2:0"]),
    choice("RI.4.3","Why did the team remove the individual seats from the drawing?",["The hall lost seats.","A simpler surface made the path easier to follow.","The seats were too large.","The map needed room for prices."],"B","The many raised lines hid the main path."),
    choice("RI.4.1","Which features help readers interpret the map before walking?",["A sample of each symbol","A list of ticket prices","A schedule of shows","A table facing the direction of entry"],"AD","The key explains symbols and the table lines up with the hall."),
    choice("RI.4.8","Why is the second group’s success hard to explain?",["Nobody counted the visitors.","The elevator moved.","Some visitors already knew the hall.","The second group was smaller."],"C","Past visits could explain some of the improvement."),
    choice("RI.4.5","How does the second paragraph organize information?",["By comparing two buildings","By describing a problem and the changes made to solve it","By ranking visitors","By listing events in reverse order"],"B","It gives a difficulty with clutter and the team’s solution.")
  ]),
  choice("W.4.3","Finish the scene with a detail about sound. The wind rose. ___",["I held my hat.","Clouds thickened.","The gate rattled against its post.","The air felt cool."],"C","Rattled tells what could be heard."),
  choice("L.4.1","Complete the sentence. By this time tomorrow, the dancers ___ on stage. Choose the future progressive form.",["performed","will be performing","are performing","were performing"],"B","Will be plus performing describes continuing future action."),
  choice("W.4.2","Which sentences belong in a paragraph about how a bird builds a nest?",["It bends grass into a cup.","The park opens at six.","My favorite bird is blue.","It lines the inside with feathers."],"AD","Both describe construction steps."),
  choice("L.4.2","Which sentence uses a comma correctly?",["We ran, to the gate.","We, ran to the gate.","We ran to, the gate.","We ran to the gate, but the bus had left."],"D","A comma comes before but when it joins these two complete thoughts."),
  choice("W.4.1","Which reason best supports adding a second water fountain near the field?",["The field has grass.","Players wait in line through most of their break.","The gym has a new roof.","Water has no color."],"B","The long wait is a problem another fountain could solve."),
  choice("L.4.3","Replace went with a verb that shows cautious movement. The cat went past the sleeping dog.",["raced","bounded","crept","dashed"],"C","Crept suggests slow, careful steps."),
  ...passage("Where the Bells Belong",`Imagine you are standing behind the curtain at our school play. You hear two short bells. Please stay where you are. Those bells tell the crew to roll the painted hill into place. A single long bell means the wheels are locked and the actors may walk on.

Last spring we used a spoken signal. The audience heard someone call out the word hill before the mountain scene. Several people laughed during a serious moment. We wanted a sound that could belong in the story itself. Our play is set in a village with a clock tower, so we chose bells.

Yesterday a wheel stuck during rehearsal. The crew waited until it was fixed before ringing the long bell. The actors stayed behind the curtain. Even though the scene began late, everyone entered safely.`,[
    withEvidence(choice("SL.4.2","What should an actor do immediately after two short bells?",["Wait backstage","Walk on","Lock the wheels","Call out hill"],"A","Two short bells signal the crew only."), ["The story takes place in a village.", "The audience laughed last spring.", "Only the long bell means the wheels are locked and actors may enter.", "The crew once spoke the signal."], "C"),
    choice("SL.4.3","Why did the crew choose bells?",["They were free.","They fit the village setting.","They always ring on time.","They make the hill lighter."],"B","The village has a clock tower."),
    choice("SL.4.2","What did the stuck wheel demonstrate?",["The audience forgot the story.","Spoken signals work better.","The crew needs no practice.","The signal lets actors wait until the scene is safe."],"D","The crew delayed the long bell until the wheel worked.")
  ],"test-19-bells"),
  ...passage("The Traveling Sketchbook",`Our class sent one sketchbook around the neighborhood. Each artist drew a view from a window. Before passing the book along, the artist folded the page back so that only a narrow strip of the drawing showed.

The next artist began with the lines on that strip. A roof became the top of a bus. The bus wheels turned into two round flowerpots. Nobody saw the complete picture until we opened every fold at the library.

We expected the drawing to show what our street looked like. Instead, it showed how differently people could imagine the same few lines. Next month we will give every artist a copy of the very same strip and put the results side by side.`,[
    withEvidence(choice("SL.4.2","What did each new artist see before drawing?",["A street map","The entire book","A thin part of the previous picture","A blank wall"],"C","Only a narrow strip remained visible."), ["The previous artist folded back most of the drawing.", "The library displayed the book.", "The class will make copies next month.", "Flowerpots are round."], "A"),
    choice("SL.4.3","Which changes illustrate the speaker’s discovery?",["A roof became a bus top.","A book became a map.","Wheels became flowerpots.","A library became a house."],"AC","Both show different uses for existing lines."),
    choice("SL.4.2","How will next month’s activity differ?",["Everyone will draw alone at the library.","Everyone will start from identical lines.","Artists will have to draw buses.","The class will stop sharing results."],"B","Every artist gets a copy of the same strip.")
  ],"test-19-sketchbook"),
  choice("W.4.7","Which question is narrow enough for a one-page report on the history of your school building?",["What is education?","How do all schools work?","What will cities look like in 500 years?","How did the entrance change during the last renovation?"],"D","One change in a specific building can be researched briefly."),
  choice("W.4.8","Which sources could show when a town bridge first opened?",["A dated newspaper report of the opening","A drawing of a future bridge","The town’s record of the opening ceremony","A list of current tolls"],"AC","Both document the opening itself."),
  choice("W.4.8","A guide says, “A burrow gives the fox a sheltered place to raise its young.” Which note restates the idea without adding a claim?",["All foxes stay underground forever.","Foxes can care for their babies in a protected den.","Foxes build nests in trees.","Only one fox can use a burrow."],"B","Protected den and care for babies preserve both details.")
];

const reading20=[
  ...passage("Two Sides of the River",`Saturday, Mira’s journal

When Dad asked me to photograph the boat race, I knew exactly where to stand. From the bridge I could fit the whole river into one picture. Below me, my brother Cal was fussing with a tangle of blue string at the starting line.

“Come down here,” he called. “You’re missing it!”

The race hadn’t even started. I lifted the camera and waited. At the whistle, a dozen little sails sprang forward. A yellow boat spun into the reeds. A red one shot ahead and crossed the finish line before the others rounded the bend. I got the winner, the crowd, even the flash of sunlight on the silver cup.

On the walk home Cal asked whether I’d seen the blue boat. I enlarged my picture until the river turned into squares. There was a speck of blue at the bank, hardly bigger than a crumb.

Saturday, Cal’s journal

I promised Bea that her boat would sail. She’d spent all week making the hull from a milk carton. Then, just as the boats were lining up, her mast snapped like a breadstick.

My spool of kite string slipped into the mud. The harder I pulled, the tighter the knots grew. I called Mira, but she was watching the river through her camera.

Bea took my scissors. Instead of untangling the whole mess, she snipped off a short piece from the loose end. We tied the mast to a straight twig. By then the cheering had stopped. A man was folding the finish banner.

“Too late,” I said.

“For what?” Bea asked. She set the boat on the water. Its blue sail swelled. We walked beside it all the way to the bridge.

Sunday, Mira’s journal

I printed my wide picture and pasted it across two pages. Under it I left a rectangle of white paper. Then I handed Cal a blue pencil. “Will you put in the part I missed?”`,[
    choice("RL.4.6","Why does the author include both Saturday entries?",["To describe two different races","To tell who wins twice","To show how each sibling notices a different story at the same event","To prove the camera broke"],"C","Mira follows the race, while Cal describes Bea’s repair."),
    choice("RL.4.1","What was Cal doing when Mira saw the tangled string?",["Trying to help fix a mast","Making a finish banner","Pulling the winning boat","Flying a kite"],"A","Cal needed string to tie the broken mast to a twig."),
    choice("RL.4.4","What does the breadstick comparison suggest?",["The mast was salty.","The mast bent without breaking.","The boat was made in a kitchen.","The mast broke with a sudden snap."],"D","The comparison highlights how the mast snapped."),
    choice("RL.4.3","Which actions show Bea solving her own problem?",["Calling to Mira","Cutting a loose length of string","Launching after the race","Folding the banner"],"BC","Bea finds usable string and gets her boat sailing despite the delay."),
    withEvidence(choice("RL.4.3","Why does Bea ask “For what?”",["She forgot the date.","Her goal is to sail even if the race is over.","She cannot hear the whistle.","She wants to borrow a camera."],"B","She launches immediately instead of giving up."), ["Mira stands high on a bridge.", "Cal calls for help.", "A yellow boat spins into reeds.", "Bea sets the boat afloat while the banner is coming down."], "D"),
    choice("RL.4.5","What does the Sunday entry add?",["A second competition","A description of the prize","Evidence that Mira now values Cal’s view","The name of the red boat’s owner"],"C","Mira invites Cal to complete her record."),
    choice("RL.4.2","Which details support the idea that a broad view can miss something important?",["The blue boat is a speck in the photo.","The winner receives a cup.","The river has a bend.","Mira leaves space for Cal’s drawing."],"AD","The photograph leaves out a story Mira now wants to include."),
    choice("RL.4.1","Why can the blue boat be near the bank in the race photograph even though Cal says it sailed to the bridge?",["Mira took the picture before Bea launched.","Cal describes another river.","The blue boat won.","Mira printed the photo before Saturday."],"A","Bea sails only after the cheering stops.")
  ]),
  ...passage("When a Street Gets a New Name",`City records, 1912

The council voted to name the road from the market to the hill Orchard Street. The road had long been called Mill Lane. The mill closed eleven years earlier, and apple trees now lined the upper end of the road. The clerk ordered two metal signs, one for each end. A note added in January 1913 says that a damaged sign had to be returned before either sign could be installed.

A letter dated March 1913

Dear Cousin,

When you arrive, ask for Mill Lane. The new sign at the market says Orchard Street, but the drivers still call out the old name. At the hill end there is only a pale rectangle where the old board hung. Mother says the metal sign will come on the next train. She said that last week, too.

Our shop has both names painted on the door. Yesterday a box of buttons went all the way up the hill and back because the address on the lid said Orchard Street and the driver thought that street began beyond our shop. Now I draw a little apple beside our name on every order. Look for the apple and you will find us.

Your cousin, Ada

Museum note, today

The museum owns a photograph of the shop with both names visible. On the back someone wrote “Spring,” but no year. A receipt dated May 1913 lists payment for putting up the hill sign. The receipt does not give the day the work was done.`,[
    choice("RI.4.1","What happened eleven years before the council vote?",["The shop opened.","The mill closed.","The signs arrived.","The picture was taken."],"B","The record dates the mill closing relative to the vote."),
    choice("RI.4.6","What can Ada describe firsthand that the council record does not?",["How members voted","How much the metal cost","When the mill was built","How a delivery went wrong"],"D","Ada tells about a box sent past her shop."),
    choice("RI.4.3","Why did Ada advise her cousin to ask for Mill Lane?",["The vote was canceled.","The market had moved.","Drivers still used the older name.","The apple trees had died."],"C","The spoken directions still used Mill Lane."),
    choice("RI.4.8","Which details show the change took time after the vote?",["A damaged sign delayed installation.","The hill lacked its new sign in March.","The road ran uphill.","Apple trees grew there."],"AB","The clerk and Ada each document a delay."),
    choice("RI.4.4","What does installed mean in the clerk’s note?",["Paid for","Put in place","Sent back","Voted on"],"B","The new signs had to be mounted at the ends of the road."),
    match("RI.4.9","Where is each detail reported?",["Two signs were ordered.","An apple marked orders.","The photo lacks a year."],["Museum note","Letter","City records"],["0:2","1:1","2:0"]),
    choice("RI.4.9","Which conclusion is supported by both the photograph description and Ada’s letter?",["The photograph was taken in March.","Both signs went up the same day.","The shop used two street names at once.","The hill sign never arrived."],"C","Both describe the two names at the shop. The image lacks a year.")
  ]),
  choice("L.4.1","Which revision fixes the run-on without changing the order of events? We packed our bags we boarded the ferry.",["We packed our bags, and then we boarded the ferry.","We boarded the ferry before packing.","Packing our bags on the ferry.","We packed our bags, we boarded the ferry."],"A","A comma and joining word connect the clauses in order."),
  choice("W.4.2","Choose the best link. Dark cloth warmed quickly in sunlight. ___, the white cloth stayed cool.",["For instance","As a result","In contrast","In the same way"],"C","The two observations differ."),
  choice("L.4.1","Choose the relative pronoun. The sculptor ___ work we admired visited today.",["who","whose","which","that"],"B","Whose shows that the work belongs to the sculptor."),
  choice("W.4.3","Which details show nervousness without naming the feeling?",["My palms left damp prints on the page.","The hall was built in May.","The steps were wooden.","My voice shook on the first word."],"AD","Both are physical signs of nerves."),
  choice("L.4.2","Which sentence shows that several girls share one tent?",["The girl’s tent is green.","The girls tent is green.","The girls’ tent is green.","The girls’ tents are green."],"C","The apostrophe follows the plural girls and tent is singular."),
  choice("W.4.1","A writer favors extending library hours because practice ends after closing. Which ending best follows?",["I also like drawing.","Sports require shoes.","The building has two floors.","A later closing would give players a chance to borrow books too."],"D","It links the proposal to the schedule problem."),
  ...passage("A Quiet Minute",`For our sound walk we planned to record one quiet minute in each of three places. Our first stop was the courtyard. I could hear a steady hum, then a short clank every few seconds. I guessed it was a delivery truck. But when the truck pulled away, both sounds continued.

We walked toward the kitchen. The hum grew louder. Through the window we saw trays moving on a belt. Each time a tray reached the end, we heard the clank. Then a worker switched off the belt. The hum stopped too.

Back in class we played only the first recording. Most listeners guessed a truck, just as I had. Next we played the moment the truck left. The listeners asked to hear what happened near the kitchen. That was the best question of the day.`,[
    withEvidence(choice("SL.4.3","What did the listeners learn when they heard the truck pull away?",["It made both sounds.","It probably was not the source of the two sounds.","The clank came from its engine.","It made a sound only when it moved."],"B","The sound remained after the proposed source left."), ["The class expected quiet.", "The hum and clank persisted without the truck.", "The worker stood by a window.", "A recorder was used in three places."], "B"),
    choice("SL.4.3","What connects the sounds to the kitchen equipment?",["The group carried a recorder.","The class met indoors.","Tray arrivals matched the clanks.","Stopping the belt ended the hum."],"CD","The timing links each sound to a part of the machine."),
    choice("SL.4.2","Why did the speaker value the listeners’ request?",["They wanted more evidence before deciding.","They wanted to leave early.","They recognized every sound.","They had built the belt."],"A","They asked for the next recording when the first guess failed.")
  ],"test-20-sounds"),
  ...passage("An Invitation in Two Parts",`I have a proposal for our annual family night. Last year we offered a single tour at six. I counted forty guests inside the workshop. From the back row I could see the instructor’s hat, but I could not see her hands. Three families arrived as the tour ended.

This year let us repeat the demonstration at seven and limit each group to twenty. The instructor has agreed to stay for both sessions. Our sign-up sheet shows that twelve families prefer seven. We have yet to ask how many people each family plans to bring.

Before printing tickets, I suggest we collect those numbers. If more than twenty guests want the later tour, we can ask whether anyone could come earlier. We should also save a place near the front for anyone who needs a closer view.`,[
    withEvidence(choice("SL.4.2","Which change is proposed?",["Cancel family night","Move all guests to seven","Run two smaller sessions","Hire forty instructors"],"C","The speaker proposes two demonstrations of at most twenty each."), ["The instructor agreed to stay for both sessions.", "Guests could see a hat.", "A sheet records family preferences.", "Some guests might want a front seat."], "A"),
    choice("SL.4.3","Why is the sign-up sheet insufficient?",["It lists guests by height.","It counts families instead of individuals.","It omits the late session.","It records only instructors."],"B","Seats are limited by people, and family sizes are unknown."),
    choice("SL.4.3","Which observations support changing last year’s arrangement?",["The speaker could not see the instructor’s hands.","The instructor owns a hat.","The tickets are unprinted.","Some families missed the demonstration."],"AD","Smaller groups address the view and a later tour addresses late arrivals.")
  ],"test-20-tours"),
  choice("W.4.8","A survey of 12 chess club members finds 10 want longer meetings. Which statement stays within the evidence?",["All students want longer meetings.","Most surveyed members want longer meetings.","Longer meetings improve grades.","No one prefers short meetings."],"B","Ten of twelve is a majority of the surveyed members only."),
  choice("W.4.7","Which question would best test a claim that a new route saves walking time?",["Who named the road?","Which route looks greener?","How long do the same people take on each route at their usual pace?","How old is the sidewalk?"],"C","Timing both routes with the same walkers gives a useful comparison."),
  choice("W.4.8","A report asks why a creek overflowed on Monday. Which records are most relevant?",["Rainfall totals over the weekend","A map of distant oceans","A calendar of summer concerts","Creek height readings through Monday"],"AD","Recent rain and water levels help explain the overflow.")
];

function writingTask(test:number){
  const birds=test===19;
  const sources=birds?`**Source 1 — A keeper’s field guide**

A bird can see a reflection of sky or branches in a window and fly toward what looks like open space. Another window may be clear enough to show a tree on the far side of a building. In both cases the glass itself is hard to see.

Small marks spread close together across the outside of a window can make the surface visible. One large sticker in the center leaves wide gaps. On our nature center windows we use dots in rows spaced two inches apart. Inside the building visitors can still see between the dots.

**Source 2 — A volunteer’s morning log**

On Monday I arrived before the doors opened. A volunteer had placed a single hawk sticker on the reading room window. Standing beside the path, I could see a bright reflection of the oak on both sides of the sticker. I could hardly see the sticker itself from the end of the path.

On Tuesday a team covered that pane with rows of dots. The reflected branches looked broken into short pieces. From my seat indoors I could still follow a squirrel climbing the real oak. The team left the smaller west window alone because a ladder was needed to reach it.

**Source 3 — A letter from the director**

Our volunteers counted eight bird strikes at the reading room window during the ten mornings before the dots went up. They counted two during the next ten mornings. No one watched in the afternoon. A storm during the second week also meant fewer birds visited our feeders.

We will keep counting at the same time each morning. This fall we will also count birds at the feeders so we can tell whether a change in the number of visitors might explain part of the difference. A trained crew will mark the west window next month.`:
  `**Source 1 — Rules for the island mail run**

The island ferry leaves the mainland at noon. The mail bag must be on board ten minutes before departure. A heavy canvas flap protects the letters from spray. Parcels travel in a separate bin. A red ribbon on a parcel means that its owner will collect it at the dock. Other parcels go to the island store.

When fog hides the lighthouse, the captain may delay departure. Only the captain can announce a new sailing time. A delay does not change the collection rules.

**Source 2 — A page from the deckhand’s notebook**

At eleven forty I wheeled the parcel bin onto the ferry. A gust carried a red ribbon across the deck. I trapped it beneath my boot. Two boxes stood side by side. One had a tiny curl of red thread caught under its string. The other had a wet label I could barely read.

At eleven forty-five the mail bag arrived. By then the lighthouse had disappeared. I carried the loose ribbon to the captain. She asked me to bring the parcel list and announced that we would leave at one instead of noon.

**Source 3 — A message from the island store**

My niece Kit is waiting at the dock for a box of paper birds for the lantern parade. I tied a red ribbon to that parcel myself. The birds are packed in a round tin inside a square box. The package with two jars of jam belongs at the store.

The parade starts at three. If you cannot tell which box belongs to Kit, please keep both closed. The parcel list gives the weight of each package. The birds weigh less than a pound, even with the tin. The jam parcel weighs four pounds. There is a scale at the island dock.`;
  const research=birds?explain("W.4.9","Use the guide and the log to explain why rows of dots might work better than one sticker. Identify a detail from each.","The guide explains that a single sticker leaves open gaps. The log describes reflected branches breaking into pieces after the dots went up."):
    explain("W.4.9","How can the crew identify the correct parcel without opening it? Use a clue from the notebook and a way to confirm it from the message.","Red thread suggests which box lost its ribbon. Weighing it at the dock can confirm that the birds weigh under a pound rather than four pounds.");
  const rows=birds?["Two inches between rows.","What the volunteer saw from an indoor seat.","Bird strike counts before and after the change."]:["The mail loading deadline.","The actual delayed departure time announced.","The weights of the parcels."];
  const grid=match("W.4.8","Select the source for each detail about "+(birds?"the window project":"the island delivery")+".",[rows[2],rows[0],rows[1]],["Source 1","Source 2","Source 3"],["0:2","1:0","2:1"]);
  return passage(birds?"A Window Birds Can See":"The Missing Ribbon",sources,[research,grid,{type:"extended-writing",dok:4,...fullWrite(test)}]);
}

export function freshSection(test:number,subject:Question["subject"],testType:Question["testType"]):Question[]{
  const math=subject==="math",pt=testType==="pt";
  const tasks=math?(pt?mathTask(test):test===19?math19:math20):(pt?writingTask(test):test===19?reading19:reading20);
  return tasks.map((task,i)=>{
    const id=50001+(test-6)*2000+(math?0:1000)+(pt?100:0)+i;
    const claim=pt?(math?[2,2,2,3,4]:[4,4,2])[i]:math?(i<17?1:i<20?2:i<28?3:4):(i<15?1:i<21?2:i<27?3:4);
    return {id,subject,grade:4,practiceTest:test,testType,claim,domain:math?task.standard.split(".")[1]:undefined,
      target:task.standard,dok:claim===1?2:3,points:1,rubric:task.points===2?"2 points for both correct entries.":"1 point for the complete correct response.",
      provenance:{origin:"original",sourceId:"g4-t"+test+"-"+subject+"-"+testType+"-"+id,author:"CAASPP Practice Project",license:"Original companion content. All rights reserved.",reviewedAt:"2026-12-27"},
      ...task};
  });
}
