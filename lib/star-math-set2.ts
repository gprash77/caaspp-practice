import { answerPositions } from './practice-options';
import { rotateStarItem, starDifficulties, type StarItem } from './star-types';

const strategies: Record<string, string> = {
  'Place value': 'Line up the digits by place before you add.',
  'Rounding': 'Draw a number line. Mark the halfway point between the two possible rounded numbers.',
  'Addition': 'Estimate the sum first. Then add from the ones place to the left.',
  'Subtraction': 'Add your answer to the amount taken away. You should get the starting amount.',
  'Multiplication': 'Break a large factor into tens and ones, then add the partial products.',
  'Division': 'Multiply your answer by the number of teams to check the total.',
  'Equivalent fractions': 'Multiply the top and bottom by the same number.',
  'Subtract fractions': 'Count pieces of the same size before and after cutting.',
  'Unit fractions': 'Imagine one equal piece for each scoop.',
  'Decimal notation': 'Use a place-value chart with ones, tenths and hundredths.',
  'Tenths and hundredths': 'Trade each tenth for ten hundredths.',
  'Compare decimals': 'Line up the decimal points and compare from left to right.',
  'Unknown addend': 'Put your answer back into the box and check the sum.',
  'Patterns': 'Count the jumps between terms. The starting number counts as the first term.',
  'Write an expression': 'Ask whether the broken chairs are counted once or in every row.',
  'Multiplicative comparison': 'Draw equal boxes for the larger amount. Find the value of one box.',
  'Multiple steps': 'Find the wheels for each kind of cycle before combining the counts.',
  'Prime numbers': 'Look for a factor pair other than 1 and the number itself.',
  'Multiples': 'Skip-count or use a multiplication fact to check each choice.',
  'Remainders': 'Check whether every child has a seat, including anyone left over.',
  'Area': 'Picture the rows and columns of unit squares inside the rectangle.',
  'Perimeter': 'Trace the outside of the square and count all four sides.',
  'Missing dimension': 'Multiply each possible length by the width to check the area.',
  'Capacity': 'Change liters to milliliters before subtracting.',
  'Elapsed time': 'Split the time at the next whole hour.',
  'Angle addition': 'Add the two parts to check that they make the given total.',
  'Shape properties': 'Sketch the shape and count only the edges along its outside.',
  'Symmetry': 'Imagine folding the shape. Both halves must match exactly.',
  'Composite area': 'Label each area in square feet before subtracting.',
  'Read a table': 'Read the column heading and decide which rows count toward the total.',
  'Compare counts': 'Find both counts first. Subtract the smaller count from the larger one.',
  'Fractional measurements': 'Draw two quarter-liter marks for each half liter.',
  'Graph key': 'Check how many pets each symbol represents before counting.',
  'Range': 'Find the greatest and least values before you subtract.',
};

export function secondMathBank(level: number, original = false): StarItem[] {
  const items: StarItem[] = [];
  const challenge = level === 2 && !original;
  const pick = <T,>(easy: T, medium: T, hard: T) => [easy, medium, hard][level];
  const add = (skill: string, prompt: string, answer: number | string, wrong: (number | string)[], explanation: string, alignment: string) => {
    const n = items.length + 1;
    const domain = n <= 12 ? 'Numbers and operations' : n <= 20 ? 'Algebra' :
      n <= 29 ? 'Geometry and measurement' : 'Data analysis, statistics, and probability';
    items.push({ id: `math-${level+4}-${n}`, skill, domain, prompt, options: [answer,...wrong].map(String),
      answer: 0, explanation, difficulty: starDifficulties[level], alignment,
      tip: strategies[skill] });
  };
  const [value, place, name] = pick<[number, number, string]>([582,10,'tens'],[62715,100,'hundreds'],[941372,1000,'thousands']);
  const digit = Math.floor(value/place)%10;
  add('Place value',`What number is ${place} more than ${value}?`,value+place,[value+1,value-place,value+place*10],
    `Add one group of ${place}. The digit in the ${name} place changes from ${digit} to ${digit+1}. The new number is ${value+place}.`,'4.NBT.1');
  const base = pick(80,4200,65000), step = pick(10,100,1000);
  add('Rounding',`What is the smallest whole number that rounds to ${base} to the nearest ${step}?`,base-step/2,
    [base,base-step/2-1,base+step/2],`Halfway between ${base-step} and ${base} is ${base-step/2}. That rounds up to ${base}. One less, ${base-step/2-1}, rounds down to ${base-step}.`,'4.NBT.3');
  const x=pick(173,18439,249875), y=pick(269,25086,467812);
  add('Addition',`A trail counter recorded ${x} hikers in May and ${y} in June. What was the two-month total?`,x+y,[x+y-10,x+y+100,y-x],`Combine the two counts. ${x} + ${y} = ${x+y}.`,'4.NBT.4');
  const stock=pick(500,6012,501006), sent=pick(164,3827,247859);
  add('Subtraction',`A press printed ${stock} flyers. After ${sent} were mailed, how many were left?`,stock-sent,[stock-sent+10,stock-sent-100,stock+sent],`Subtract the mailed flyers. Check by adding ${stock-sent} and ${sent} to get ${stock}.`,'4.NBT.4');
  const rows=pick(9,27,84), each=pick(6,34,67);
  add('Multiplication',`A bookcase has ${rows} bins with ${each} books per bin. How many books are there?`,rows*each,[rows+each,rows*(each-1),(rows+1)*each],`Multiply ${rows} equal groups by ${each} books to get ${rows*each}.`,'4.NBT.5');
  const teams=pick(6,7,9), size=pick(8,86,429);
  add('Division',`Split ${teams*size} game pieces evenly among ${teams} teams. How many pieces does one team get?`,size,[size-1,size+2,size+10],`Check the division by multiplying. ${size} × ${teams} = ${teams*size}.`,'4.NBT.6');
  const [a,b,k]=pick([1,3,2],[3,5,4],[7,12,5]);
  add('Equivalent fractions',`Which fraction has the same value as ${a}/${b}?`,`${a*k}/${b*k}`,[`${a}/${b*k}`,`${a*k+1}/${b*k}`,`${a+1}/${b+1}`],`Multiply both parts of ${a}/${b} by ${k} to get ${a*k}/${b*k}.`,'4.NF.1');
  const [top,used,den]=pick([5,2,8],[11,4,12],[23,7,10]);
  add('Subtract fractions',`A spool holds ${top}/${den} of a meter of thread. You cut off ${used} pieces, each 1/${den} of a meter long. How many more pieces of that size can you cut?`,top-used,[top+used,den,top],`The spool has enough thread for ${top} pieces of that size. After the first cuts, you can make ${top} − ${used} = ${top-used} more pieces.`,'4.NF.3');
  const [parts,unit]=pick([3,4],[7,5],[13,8]);
  add('Unit fractions',`Each scoop holds 1/${unit} cup. How many cups do ${parts} scoops hold?`,`${parts}/${unit}`,[`${unit}/${parts}`,`1/${parts*unit}`,`${parts+1}/${unit}`],`Each scoop holds one part of a cup divided into ${unit} equal parts. So ${parts} scoops hold ${parts}/${unit} cup.`,'4.NF.4');
  const cents=pick(50,9,105);
  add('Decimal notation',`Write ${cents}/100 as a decimal.`,cents/100,[cents/10,cents/1000,cents],pick('50 hundredths is 0.50. That is 5 tenths, or 0.5.', 'Nine hundredths means 0 tenths and 9 hundredths. Write 0.09.', '100 hundredths make 1 whole. The 5 extra hundredths give 1.05.'),'4.NF.6');
  const [t,h]=pick([3,20],[7,8],[8,17]);
  add('Tenths and hundredths',`How many hundredths are in ${t}/10 + ${h}/100?`,10*t+h,[t+h,t*10,10*t-h],`${t} tenths make ${10*t} hundredths. Add ${h} more for ${10*t+h} hundredths.`,'4.NF.5');
  const values=pick([0.9,0.6,0.3,0.8],[0.82,0.8,0.28,0.08],[1.08,1.07,0.99,1.01]);
  add('Compare decimals',`Which of these distances in meters is the greatest?`,values[0],values.slice(1),pick('All the distances are less than a meter. Nine tenths is greater than 8, 6 or 3 tenths, so 0.9 is greatest.', 'Write 0.8 as 0.80. Compare 82, 80, 28 and 8 hundredths. The largest is 0.82.', 'Only 1.08, 1.07 and 1.01 have a whole meter. Of those, 1.08 has the most hundredths.'),'4.NF.7');

  const target=pick(32,180,855), start=pick(17,76,396);
  add('Unknown addend',`${start} + □ = ${target}. What goes in the box?`,target-start,[target+start,target-start+1,target-start+10],`Subtract ${start} from ${target} to get ${target-start}.`,'4.NBT.4');
  const jump=pick(3,9,17), begin=pick(4,16,38);
  add('Patterns',`Start at ${begin} and add ${jump} each time. What is the fifth number, counting ${begin} as the first?`,begin+4*jump,[begin+3*jump,begin+5*jump,4*jump],`The fifth term is four jumps from the first. ${begin} + 4 × ${jump} = ${begin+4*jump}.`,'4.OA.5');
  const boxes=pick(4,9,18), seats=pick(5,16,28), lost=pick(2,7,13);
  add('Write an expression',`A hall has ${boxes} rows of ${seats} chairs. In all, ${lost} chairs are broken. Which expression counts the usable chairs?`,`${boxes} × ${seats} − ${lost}`,[`${boxes} × (${seats} − ${lost})`,`${boxes} + ${seats} − ${lost}`,`${boxes} × ${seats} + ${lost}`],`Find the total in all rows, then subtract ${lost} just once. That gives ${boxes} × ${seats} − ${lost} = ${boxes*seats-lost} usable chairs.`,'4.OA.3');
  const small=pick(5,18,47), times=pick(3,5,8);
  add('Multiplicative comparison',`Lou has ${times} times as many stamps as June. Lou has ${small*times}. How many does June have?`,small,[small*times-times,small*times+times,small*times*times],`June has one of ${times} equal groups. ${small*times} ÷ ${times} = ${small}.`,'4.OA.2');
  const bikes=pick(4,12,28), trikes=pick(2,7,16);
  add('Multiple steps',`There are ${bikes} bicycles with two wheels each and ${trikes} tricycles with three wheels each. How many wheels in all?`,2*bikes+3*trikes,[2*(bikes+trikes),3*(bikes+trikes),bikes+trikes],`Bicycles have ${bikes} × 2 = ${2*bikes} wheels. Tricycles have ${trikes} × 3 = ${3*trikes}. Together that makes ${2*bikes+3*trikes} wheels.`,'4.OA.3');
  const prime=pick(7,37,83);
  add('Prime numbers',`Which number below ${prime+3} has exactly two positive factors?`,prime,[prime-1,prime+1,prime+2],`Only 1 and ${prime} divide ${prime} evenly. The other choices are composite.`,'4.OA.4');
  const multiple=pick(4,7,12), factor=pick(6,8,7);
  add('Multiples',`Which number is a multiple of ${multiple}?`,multiple*factor,[multiple*factor-1,multiple*factor+2,multiple+factor+1],`${factor} × ${multiple} = ${factor*multiple}.`,'4.OA.4');
  const cap=pick(5,8,9), vans=pick(4,13,46), riders=cap*(vans-1)+2;
  add('Remainders',`A van can take ${cap} children. What is the least number of vans for ${riders} children?`,vans,[vans-1,vans+1,2],`${vans-1} full vans carry ${(vans-1)*cap} children. The last two need another van, so ${vans-1} + 1 = ${vans} vans.`,'4.OA.3');

  const length=pick(7,16,32),width=pick(3,9,17);
  add('Area',`What is the area in square centimeters of this ${length} cm by ${width} cm card?`,length*width,[length+width,2*(length+width),length*width-width],`Multiply length by width. ${length} × ${width} = ${length*width} square centimeters.`,'4.MD.3');
  items.at(-1)!.diagram={kind:'rectangle',length,width,unit:'cm'};
  const side=pick(6,19,48);
  add('Perimeter',`A square plot has sides of ${side} feet. How many feet of fence go all the way around it?`,4*side,[2*side,side*side,side+4],`All four sides are equal. The fence needs 4 × ${side} = ${4*side} feet.`,'4.MD.3');
  const w=pick(4,8,18), l=pick(9,23,47);
  add('Missing dimension',`A rectangle covers ${w*l} square meters and is ${w} meters wide. Which length in meters gives this area when multiplied by the width?`,l,[w*l-w,l+1,l-2],`Try multiplying each choice by ${w}. Only ${l} × ${w} gives ${w*l} square meters.${level===2?" Split 18 into 10 and 8. Then 470 + 376 = 846.":""}`,'4.MD.3');
  const liters=pick(2,5,12), spill=pick(500,275,1865);
  add('Capacity',`A jug contains ${liters} liters. How many milliliters are left after pouring out ${spill} milliliters?`,liters*1000-spill,[liters*1000+spill,liters*1000,spill],`Each liter holds 1,000 milliliters. Subtract what was poured out. ${liters*1000} − ${spill} = ${liters*1000-spill} milliliters.`,'4.MD.1–2');
  const [minute,end]=pick([40,15],[27,42],[13,58]);
  add('Elapsed time',`Practice starts at 3:${minute} p.m. and ends at 4:${end} p.m. How many minutes pass?`,60-minute+end,[minute+end,60+end,120-minute+end],`Count ${60-minute} minutes to four o’clock, then another ${end} minutes. That is ${60-minute} + ${end} = ${60-minute+end} minutes.`,'4.MD.2');
  const turn=pick(30,68,126), total=pick(90,180,180);
  add('Angle addition',`Two angles together measure ${total}°. One is ${turn}°. How many degrees is the other?`,total-turn,[total+turn,turn,total],`Subtract the known angle from the total. ${total} − ${turn} = ${total-turn}.`,'4.MD.7');
  const sides=pick(3,4,6);
  add('Shape properties',challenge ? 'A rectangle has two opposite corners cut off. Each straight cut replaces one corner with a short new side. All four original sides are still partly there. What polygon is left?' : `Which polygon has ${sides} straight sides?`,pick('Triangle','Quadrilateral','Hexagon'),['Pentagon','Octagon',pick('Hexagon','Triangle','Quadrilateral')],challenge ? 'The four original sides are shorter, but all four remain. Two cuts add two sides. A polygon with 4 + 2 = 6 sides is a hexagon.' : `A ${pick('triangle','quadrilateral','hexagon')} has ${sides} sides and ${sides} corners.`,'Geometry review, 3.G.1');
  const shape=pick('an equilateral triangle','a triangle with exactly two equal sides','a triangle with three different side lengths');
  add('Symmetry',`How many lines of symmetry does ${shape} have?`,pick(3,1,0),pick([0,1,2],[0,2,3],[1,2,3]),pick('There are 3 lines of symmetry. Each goes from one corner to the middle of the opposite side.','There is 1 line of symmetry. Fold from the corner between the equal sides to the middle of the third side.','No two sides match in length. No fold makes matching halves, so there are 0 lines of symmetry.'),'4.G.3');
  const floor=pick(5,15,27),edge=pick(2,4,7);
  add('Composite area',`A square floor is ${floor} feet on each side. A square rug is ${edge} feet on each side. How many square feet of floor are uncovered if the rug fits entirely inside?`,floor**2-edge**2,[floor**2+edge**2,(floor-edge)**2,floor**2],`The floor covers ${floor} × ${floor} = ${floor**2} square feet. The rug covers ${edge} × ${edge} = ${edge**2}. That leaves ${floor**2} − ${edge**2} = ${floor**2-edge**2} square feet uncovered.`,'4.MD.3');

  const [red,blue,gold]=pick([7,13,4],[26,41,18],[59,84,47]);
  const table={headers:['Color','Kites sold Friday'],rows:[['Red',String(red)],['Blue',String(blue)],
    challenge ? ['Total',String(red+blue+gold)] : ['Gold',String(gold)]]};
  add('Read a table',challenge ? 'How many red and gold kites did the shop sell in all across both days?' : `Of the ${red+blue+gold} kites sold, how many were red or gold in all?`,red+gold,[red+blue,gold+blue,blue],challenge ? 'Red sales were 34 + 25 = 59. Gold sales were 21 + 26 = 47. Together that makes 59 + 47 = 106 kites.' : `Use the Red and Gold rows. ${red} + ${gold} = ${red+gold}.`,'3.MD.3');
  items.at(-1)!.table = challenge ? {
    headers: ['Kite color', 'Monday', 'Tuesday'],
    rows: [['Red','34','25'], ['Blue','38','46'], ['Gold','21','26']]
  } : table;
  add('Compare counts',challenge ? 'A shop sold only red, blue and gold kites on Friday. How many more blue kites than gold kites did it sell?' : `On Friday the shop sold ${blue} blue kites. How many more blue than gold kites were sold on Friday?`,blue-gold,[blue+gold,blue-red,red],challenge ? 'Red and blue together account for 59 + 84 = 143 kites. That leaves 190 − 143 = 47 gold kites. Blue sold 84 − 47 = 37 more than gold.' : `Compare the two rows by subtracting. ${blue} − ${gold} = ${blue-gold}.`,'3.MD.3');
  items.at(-1)!.table=table;
  const cups=pick(2,5,11);
  add('Fractional measurements',`There are ${cups} cups holding 1/4 liter each and two cups holding 1/2 liter each. How many quarter liters are there in all?`,cups+4,[cups+2,cups+1,cups*4],`Two half liters make four quarter liters. The total is 4 + ${cups} = ${cups+4} quarter liters.`,'4.MD.4');
  const symbols=pick(3,7,16), scale=pick(2,6,12);
  add('Graph key',`In a picture graph one paw print stands for ${scale} pets. What do ${symbols} paw prints represent?`,symbols*scale,[symbols+scale,symbols,scale],`Multiply the number of symbols by the pets per symbol. ${symbols} × ${scale} = ${symbols*scale} pets.`,'3.MD.3');
  const low=pick(6,18,37), high=pick(14,53,106);
  add('Range',challenge ? 'A store sold 40 games Monday and 37 Tuesday. On Wednesday it sold 29 more than Monday and Tuesday combined. On Thursday it sold 105. How many more games were sold on the busiest day than on the slowest?' : `Daily sales were ${low+3}, ${high}, ${low}, and ${high-1}. What is the difference between the largest and smallest counts?`,high-low,[high+low,high-1,high-low-3],challenge ? 'Wednesday sales were 40 + 37 + 29 = 106, one more than Thursday. Tuesday had the fewest sales. The difference is 106 − 37 = 69 games.' : `Find the highest and lowest counts. ${high} − ${low} = ${high-low}.`,'3.MD.3 / 4.OA.3');
  const positions=answerPositions(items.length,310+level);
  return items.map((item,i)=>rotateStarItem(item,(4-positions[i])%4));
}
