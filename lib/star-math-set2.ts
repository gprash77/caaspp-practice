import { answerPositions } from './practice-options';
import { rotateStarItem, starDifficulties, type StarItem } from './star-types';

export function secondMathBank(level: number): StarItem[] {
  const items: StarItem[] = [];
  const pick = <T,>(easy: T, medium: T, hard: T) => [easy, medium, hard][level];
  const add = (skill: string, prompt: string, answer: number | string, wrong: (number | string)[], explanation: string, alignment: string) => {
    const n = items.length + 1;
    const domain = n <= 12 ? 'Numbers and operations' : n <= 20 ? 'Algebra' :
      n <= 29 ? 'Geometry and measurement' : 'Data analysis, statistics, and probability';
    items.push({ id: `math-${level+4}-${n}`, skill, domain, prompt, options: [answer,...wrong].map(String),
      answer: 0, explanation, difficulty: starDifficulties[level], alignment,
      tip: 'Identify what you need to find. Use scratch paper and check whether your answer fits the story.' });
  };
  const [value, place, name] = pick<[number, number, string]>([582,10,'tens'],[62715,100,'hundreds'],[941372,1000,'thousands']);
  const digit = Math.floor(value/place)%10;
  add('Place value',`What number is ${place} more than ${value}?`,value+place,[value+1,value-place,value+place*10],
    `Add one group of ${place}. The digit in the ${name} place changes from ${digit} to ${digit+1}.`,'4.NBT.1');
  const base = pick(80,4200,65000), step = pick(10,100,1000);
  add('Rounding',`What is the smallest whole number that rounds to ${base} to the nearest ${step}?`,base-step/2,
    [base,base-step/2-1,base+step/2],`The halfway point between ${base-step} and ${base} is ${base-step/2}. Halfway rounds up.`,'4.NBT.3');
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
  add('Subtract fractions',`A spool holds ${top}/${den} meter of thread. How many 1/${den}-meter pieces remain after ${used} such pieces are cut off?`,top-used,[top+used,den,top],`There are ${top} equal pieces to start with. Taking away ${used} leaves ${top-used}.`,'4.NF.3');
  const [parts,unit]=pick([3,4],[7,5],[13,8]);
  add('Unit fractions',`Each scoop holds 1/${unit} cup. How many cups do ${parts} scoops hold?`,`${parts}/${unit}`,[`${unit}/${parts}`,`1/${parts*unit}`,`${parts+1}/${unit}`],`Count ${parts} copies of 1/${unit}. Only the numerator changes.`,'4.NF.4');
  const cents=pick(50,9,105);
  add('Decimal notation',`Write ${cents}/100 as a decimal.`,cents/100,[cents/10,cents/1000,cents],`One hundred hundredths make one whole. Divide ${cents} by 100 to get ${(cents/100).toFixed(2)}.`,'4.NF.6');
  const [t,h]=pick([3,20],[7,8],[8,17]);
  add('Tenths and hundredths',`How many hundredths are in ${t}/10 + ${h}/100?`,10*t+h,[t+h,t*10,10*t-h],`${t} tenths make ${10*t} hundredths. Add ${h} more for ${10*t+h} hundredths.`,'4.NF.5');
  const values=pick([0.9,0.6,0.3,0.8],[0.82,0.8,0.28,0.08],[1.08,1.07,0.99,1.01]);
  add('Compare decimals',`Which of these distances in meters is greatest for runner ${level+1}?`,values[0],values.slice(1),`Compare in hundredths. ${Math.round(100*values[0])} hundredths is the largest distance.`,'4.NF.7');

  const target=pick(32,180,855), start=pick(17,76,396);
  add('Unknown addend',`${start} + □ = ${target}. What goes in the box?`,target-start,[target+start,target-start+1,target-start+10],`Subtract ${start} from ${target} to get ${target-start}.`,'4.NBT.4');
  const jump=pick(3,9,17), begin=pick(4,16,38);
  add('Patterns',`Start at ${begin} and add ${jump} each time. What is the fifth number, counting ${begin} as the first?`,begin+4*jump,[begin+3*jump,begin+5*jump,4*jump],`The fifth term is four jumps from the first. ${begin} + 4 × ${jump} = ${begin+4*jump}.`,'4.OA.5');
  const boxes=pick(4,9,18), seats=pick(5,16,28), lost=pick(2,7,13);
  add('Write an expression',`A hall has ${boxes} rows of ${seats} chairs. In all, ${lost} chairs are broken. Which expression counts the usable chairs?`,`${boxes} × ${seats} − ${lost}`,[`${boxes} × (${seats} − ${lost})`,`${boxes} + ${seats} − ${lost}`,`${boxes} × ${seats} + ${lost}`],`Find the total in all rows, then subtract ${lost} just once.`,'4.OA.3');
  const small=pick(5,18,47), times=pick(3,5,8);
  add('Multiplicative comparison',`Lou has ${times} times as many stamps as June. Lou has ${small*times}. How many does June have?`,small,[small*times-times,small*times+times,small*times*times],`June has one of ${times} equal groups. ${small*times} ÷ ${times} = ${small}.`,'4.OA.2');
  const bikes=pick(4,12,28), trikes=pick(2,7,16);
  add('Multiple steps',`There are ${bikes} bicycles with two wheels each and ${trikes} tricycles with three wheels each. How many wheels in all?`,2*bikes+3*trikes,[2*(bikes+trikes),3*(bikes+trikes),bikes+trikes],`Add ${2*bikes} bicycle wheels and ${3*trikes} tricycle wheels.`,'4.OA.3');
  const prime=pick(7,37,83);
  add('Prime numbers',`Which number below ${prime+3} has exactly two positive factors?`,prime,[prime-1,prime+1,prime+2],`Only 1 and ${prime} divide ${prime} evenly. The other choices are composite.`,'4.OA.4');
  const multiple=pick(4,7,12), factor=pick(6,8,7);
  add('Multiples',`Which number is a multiple of ${multiple}?`,multiple*factor,[multiple*factor-1,multiple*factor+2,multiple+factor+1],`${factor} × ${multiple} = ${factor*multiple}.`,'4.OA.4');
  const cap=pick(5,8,9), vans=pick(4,13,46), riders=cap*(vans-1)+2;
  add('Remainders',`A van can take ${cap} children. What is the least number of vans for ${riders} children?`,vans,[vans-1,vans+1,2],`${vans-1} full vans leave two children. One more van is needed.`,'4.OA.3');

  const length=pick(7,16,32),width=pick(3,9,17);
  add('Area',`What is the area in square centimeters of this ${length} cm by ${width} cm card?`,length*width,[length+width,2*(length+width),length*width-width],`Multiply length by width. ${length} × ${width} = ${length*width} square centimeters.`,'4.MD.3');
  items.at(-1)!.diagram={kind:'rectangle',length,width,unit:'cm'};
  const side=pick(6,19,48);
  add('Perimeter',`A square plot has sides of ${side} feet. How many feet of fence go all the way around it?`,4*side,[2*side,side*side,side+4],`All four sides are equal. Add ${side} four times.`,'4.MD.3');
  const w=pick(4,8,18), l=pick(9,23,47);
  add('Missing dimension',`A rectangle covers ${w*l} square meters and is ${w} meters wide. How long is it in meters?`,l,[w*l-w,l+1,l-2],`Divide the area by the width. ${w*l} ÷ ${w} = ${l}.`,'4.MD.3');
  const liters=pick(2,5,12), spill=pick(500,275,1865);
  add('Capacity',`A jug contains ${liters} liters. How many milliliters are left after pouring out ${spill} milliliters?`,liters*1000-spill,[liters*1000+spill,liters*1000,spill],`Convert to ${liters*1000} milliliters first, then subtract ${spill}.`,'4.MD.1–2');
  const [minute,end]=pick([40,15],[27,42],[13,58]);
  add('Elapsed time',`Practice starts at 3:${minute} p.m. and ends at 4:${end} p.m. How many minutes pass?`,60-minute+end,[minute+end,60+end,120-minute+end],`Count ${60-minute} minutes to four o’clock, then another ${end} minutes.`,'4.MD.2');
  const turn=pick(30,68,126), total=pick(90,180,180);
  add('Angle addition',`Two angles together measure ${total}°. One is ${turn}°. How many degrees is the other?`,total-turn,[total+turn,turn,total],`Subtract the known angle from the total. ${total} − ${turn} = ${total-turn}.`,'4.MD.7');
  const sides=pick(3,4,6);
  add('Shape properties',`Which polygon has ${sides} straight sides?`,pick('Triangle','Quadrilateral','Hexagon'),['Pentagon','Octagon',pick('Hexagon','Triangle','Quadrilateral')],`A ${pick('triangle','quadrilateral','hexagon')} has ${sides} sides and ${sides} corners.`,'Geometry review, 3.G.1');
  const shape=pick('an equilateral triangle','a triangle with exactly two equal sides','a triangle with three different side lengths');
  add('Symmetry',`How many lines of symmetry does ${shape} have?`,pick(3,1,0),pick([0,1,2],[0,2,3],[1,2,3]),pick('Each of the three corners has a symmetry line through it and the midpoint of the opposite side.','Only the line from the vertex between the equal sides to the midpoint of the unequal side makes matching halves.','No pair of sides can reflect onto each other.'),'4.G.3');
  const floor=pick(5,15,27),edge=pick(2,4,7);
  add('Composite area',`A square floor is ${floor} feet on each side. A square rug is ${edge} feet on each side. How many square feet of floor are uncovered if the rug fits entirely inside?`,floor**2-edge**2,[floor**2+edge**2,(floor-edge)**2,floor**2],`Subtract rug area ${edge**2} from floor area ${floor**2}.`,'4.MD.3');

  const [red,blue,gold]=pick([7,13,4],[26,41,18],[59,84,47]);
  const table={headers:['Color','Kites sold'],rows:[['Red',String(red)],['Blue',String(blue)],['Gold',String(gold)]]};
  add('Read a table',`Of the ${red+blue+gold} kites sold, how many were red or gold in all?`,red+gold,[red+blue,gold+blue,blue],`Use the Red and Gold rows. ${red} + ${gold} = ${red+gold}.`,'3.MD.3');
  items.at(-1)!.table=table;
  add('Compare counts',`On Friday the shop sold ${blue} blue kites. How many more blue than gold kites were sold on Friday?`,blue-gold,[blue+gold,blue-red,red],`Compare the two rows by subtracting. ${blue} − ${gold} = ${blue-gold}.`,'3.MD.3');
  items.at(-1)!.table=table;
  const cups=pick(2,5,11);
  add('Fractional measurements',`A chart shows ${cups} cups holding 1/4 liter each and two cups holding 1/2 liter each. How many quarter liters are there in all?`,cups+4,[cups+2,cups+1,cups*4],`Two halves make four quarters. Add ${cups} more quarters.`,'4.MD.4');
  const symbols=pick(3,7,16), scale=pick(2,6,12);
  add('Graph key',`In a picture graph one paw print stands for ${scale} pets. What do ${symbols} paw prints represent?`,symbols*scale,[symbols+scale,symbols,scale],`There are ${symbols} groups of ${scale} pets.`,'3.MD.3');
  const low=pick(6,18,37), high=pick(14,53,106);
  add('Range',`Daily sales were ${low+3}, ${high}, ${low}, and ${high-1}. What is the difference between the largest and smallest counts?`,high-low,[high+low,high-1,high-low-3],`Compare the extremes. ${high} − ${low} = ${high-low}.`,'3.MD.3 / 4.OA.3');
  const positions=answerPositions(items.length,310+level);
  return items.map((item,i)=>rotateStarItem(item,(4-positions[i])%4));
}
