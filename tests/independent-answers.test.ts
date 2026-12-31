import { describe, it, expect } from "vitest";
import { starForms } from "../lib/star-practice";
import { getQuestions, type Question } from "../lib/questions";
import { scoreResponse } from "../lib/scoring";

// Independent reference responses to student-facing prompts. No import of authored keys,
// form generators, explanations or locked fixtures to derive the expected responses.
const starMath = [
  [400,350,246+138,603-257,7*8,56/8,"2/4","3/6","3/8","0.4","3/4 yard","3/4",
    42/6,19+5,"4 × 6",6*(3-1),4*6-5,6,18,42-17,8*3,2*(8+3),24/6,3*100,45-10,"90°","A rectangle.",4,3*5,9,9-5,"3/4 yard",4*2,"Week 2."],
  [8000,28000,26748+18567,80000-27635,36*24,936/6,"9/12","7/8","2 1/2","0.6 > 0.57","15/8","5/6 > 3/4",
    192/8,24*2,"3 × 8 + 7",18*(4-1),8*24-17,"6 and 7",29,(52-7)/5,18*7,2*(18+7),126/14,400-135,"12:10 p.m.","53°",
    "It has four equal sides and four right angles.",2,12*8-4*3,18+27+15,27-15,"2 yards",(7-4)*5,100-15-20-10-25],
  [60000,770000,368475+286759,700204-286758,248*36,1512/24,"15/20","17/12","1 5/6","3.845","1/2","2/3, 7/10, 3/4",
    216/12,9*3-2,"2 × (12 + 9)",27*(6-1),15*36-128,24,"It is neither prime nor composite.",(29-2)/3,12.5*4,2*(12.5+4),432/24,2750/1000,22+72,"65°",
    "Every square is a rectangle, but some rectangles are not squares.",6,8*5*4,120-24-36-30,2*24-36,"3 1/2 meters",6.5*8,(6+8+8+10+13)/5],
];
// Distinguishing words in the supported option, grouped by skill. Each must identify one choice.
const starReading = [
  ["rest","clear","examine","shallow","locate","wider","quiet","choose","won","carefully",
   "Blue","wind blew","Carry people","Tore paper","In spring","The pool",
   "Bells","Chalk","person looking","Inside the box","At a beach","Working together",
   "The river","Woof","warm cup","Pulling pumpkins","See and me","Excited",
   "cover above","prettiest","Four","twelve extra","Their height","old shirt"],
  ["alternate","scarce","evidence","combined","most","crucial","worn","constant","visible","clarify",
   "hold moisture","more walking time","electric machine","grouped by","small amounts","More Sunday",
   "making progress","how useful","words seem to scatter","wider entrance","cares about","stops speaking",
   "actively together","Uncertain","daily activity","points toward","Raindrops","Impatient",
   "Twelve students","best garden","cannot speak","mascot","different amounts of sunlight","limited time"],
  ["speculation","impartial","plausible","contradictory","redundant","prescribing","qualified","ironic","synthesized","tentative",
   "earlier counts","shorter walk","Two Purposes","estimate","spread seeds","Space to show",
   "small part","accept help","worry hidden","Moving slowly","limited space","shared idea",
   "Repeated trips","one at a time","Familiar sights","changes her mind","silent clock is treasured","Rina suggests comfort",
   "Lane counts","height of the lamp","Six of Eight","long line might","equal amounts","by speaking"],
];

const moreMath = [
  [582+10,75,173+269,500-164,9*6,48/6,"2/6",5-2,"3/4",0.5,30+20,0.9,
    32-17,4+4*3,"4 × 5 − 2",15/3,4*2+2*3,7,24,Math.ceil(17/5),7*3,6*4,36/4,2000-500,20+15,90-30,"Triangle",3,25-4,7+4,13-4,2+4,3*2,14-6],
  [62715+100,4150,18439+25086,6012-3827,27*34,602/7,"12/20",11-4,"7/5",0.09,70+8,0.82,
    180-76,16+4*9,"9 × 16 − 7",90/5,12*2+7*3,37,56,Math.ceil(98/8),16*9,19*4,184/8,5000-275,33+42,180-68,"Quadrilateral",1,225-16,26+18,41-18,5+4,7*6,53-18],
  [941372+1000,64500,249875+467812,501006-247859,84*67,3861/9,"35/60",23-7,"13/8",1.05,80+17,1.08,
    855-396,38+4*17,"18 × 28 − 13",376/8,28*2+16*3,83,84,Math.ceil(407/9),32*17,48*4,846/18,12000-1865,47+58,180-126,"Hexagon",0,729-49,59+47,84-47,11+4,16*12,106-37],
];
const moreReading = [
  ["damp","measure","quietly","close","narrow","dry","mud","glad","under","borrow",
   "Seeds from","cross the wet","spoon pocket","Tape one","At night","Art Supplies",
   "Helpful","invite","broom handle","riding the bike","stage","small changes",
   "silver thread","Tap, tap","Sweet cinnamon","Five friends","Hand","Excited",
   "Another bench","nicest","fewer hooks","Families","two brothers","folding steps"],
  ["detour","precise","retain","distinguish","infer","stable","revise","compare","reserved","spread",
   "blowing sand","moisture escape","without power","harden","inspect their roofs","replaced a leaking pipe",
   "helping Lin","better view","rhythm","cannot yet see","winter activity","shared moment",
   "pulling in","slowing down","Cool and slippery","earlier train","long effort","Proud",
   "four minutes","most delicious","especially fond","recording of the director","equal amounts","encourage families"],
  ["legible","conflicting","provisional","redundant","implies","vulnerable","balanced","replica","verify","irregular",
   "below the streets","Glare","view of more","dry repair","preparing food","combines dates",
   "deserves","begin together","become a game","mistaken suspicion","slows her","Early mistakes",
   "one living city","unresolved","working together","unnecessary","stages of","Grand language",
   "One walker","eight dollars","both indoor","signed record","time of day","signed offer"]
];

describe("Second answer review", () => {
  for (const form of starForms) it(form.id, () => {
    const level = ["easy","medium","hard"].indexOf(form.difficulty);
    const reading = form.subject === "reading";
    const reference = (form.set === 2 ? (reading ? moreReading : moreMath) : (reading ? starReading : starMath))[level];
    expect(reference).toHaveLength(form.items.length);
    form.items.forEach((item, i) => {
      const matches = item.options.flatMap((choice, j) =>
        (reading ? choice.includes(String(reference[i])) : choice === String(reference[i])) ? [j] : []);
      expect.soft(matches, item.id).toEqual([item.answer]);
    });
  });
});

// Grade 4 released guide (form 1) and solutions by displayed position for authored
// forms. A two-letter pair is ordered for a two-part task. Grid rows use zero-based columns.
type Response = string | number | (string | number)[];
const grid = (...columns: string[]) => columns.flatMap((cols, r) => [...cols].map(c => r + ":" + c));
const diagonal = grid("0","1","2");
const plot = (...counts:number[]) => counts.flatMap((count,index) => Array.from({length:count},(_,i)=>index+":"+(i+1)));
const axes = ["vertical","horizontal"];
const math:Response[][] = [
  [159+264,"B",9*10,"C","D",grid("1","0","0"),"D","AC",2*6,[300,210,90,63,39*17],grid("0","1","0"),"C",grid("1","0","1"),70+45,grid("0","0","1"),"BC","15/4","vertical",[9,1602],[9,3,"1 3 9"],"11/4","35/2","13/5",15*100,348-48,Array.from({length:6},(_,i)=>i+":0"),96*78,"0.06",[1,9],[2,4],"C"],
  [6*24-19,"C",380000,802314-276895,[600,180,80,24,34*26],"B","ABD",diagonal,"C","AB","5/8","CA",["15/8","1 7/8"],".37",grid("0","2","1"),[300,5000,4000],"C",7*18-22,[3,2,3*4+2*2],[6*3,46*23],"CB","B","BC",grid("01","12","23"),axes,"AA",145-68,"BD",plot(2,1,3,2),grid("1","2","0"),["1/2 + 3/4 + 1/4","1 1/2","miles"]],
  [286000,"B",70000,268457+419386,[800,280,60,21,43*27],"B","ABCDF",diagonal,"C","ABD","7/10","CA","7/4",".62",grid("1","0","2"),[700,3000,5000],"C",90-37,[48/8,28],[7*2,57*32],"AA","A","AB",grid("01","23","03"),["vertical"],"AA",54/2-11,"BC",plot(1,3,2,2),diagonal,["3/4 + 1 1/4 + 1/2","2 1/2","yards"]],
  [650000,"B","CB",703205-287946,[1800,240,240,32,68*34],"BB","C","ABCDF",grid("0","1","2","3"),"ABC","C","BA","9/4",grid("1","2","0"),"BB",[5*12,3*16,2*60+15],diagonal,[105,105-65],["1 3/4 + 2 1/4 + 3/4","4 3/4"],[159,958%6],"AA","AB","A",grid("01234","012","013"),axes,"AA","C","AB",plot(2,3,1,2),[5,3],[4.75+3*1.25,10-8.5]],
  ["BA","A","AC",[700000-286475,413525],[70*8,6*40,76*48],"BA","A",diagonal,diagonal,"BB","AB",["5 5/4","3 1/2"],"CA",diagonal,"BA",[9*3,9*36,18],grid("01","02","03"),["2:20 pm","1:10 pm"],[8,"3/4"],[80*7,84*37],"BA","AB","AA",grid("012","013","01"),axes,[76,58],"A","AB",plot(2,3,1,3),[6,2],["1 3/8 + 2 5/8 + 3/4","4 3/4","1/4"]],
];

const reading:Response[][] = [
  ["BD","AEF","D","D","DB","A","A","CD","C","CD","D","D","ACE","DF","D","B","AD","D","AC","A","B","DD","D","DE","BD","C",grid("0","1","0","1"),"DF","D","DF"],
  ["B","C","A","BC","BD","B","BA","B","B","B","BB","AC",diagonal,"B","AB","B","AB","B","B","A","BD","A","AB","BC","B",diagonal,"AB","BC","A","AC"],
  ["C","B","D","AB","AD","C","AA","B","B","B","AB","AC",diagonal,"D","AC","B","AA","C","B","D","BD","B","AB","AB","C",diagonal,"AB","AC","D","AC"],
  ["A","B","B","BC","AB","A","AA","A","B","B","AB","AB",diagonal,"A","AB","B","AA","A","C","B","BC","A","AB","AA","A",diagonal,"AB","AB","A","AB"],
  ["B","C","DD","AA","BC",diagonal,"DD","A","B","C","DD","AB",diagonal,"CC","AD","A","BB","C","A","AA","BC","C","AD","AA","B",diagonal,"AD","AB","BB","CD"],
];
function solve(q:Question, solution:Response) {
  const value = Array.isArray(solution) ? solution.map(String) :
    ["multi-select","two-part"].includes(q.type) ? [...String(solution)] : String(solution);
  expect.soft(scoreResponse(q,value).earnedPoints, String(q.id)).toBe(q.points);
}
for(let i=0;i<5;i++) it("checks each CAT response for test "+(i+1),()=>{
  for(const subject of ["math","ela"] as const) {
    const items=getQuestions(4,subject,"cat",i+1);
    const responses=(subject==="math"?math:reading)[i];
    expect(responses).toHaveLength(items.length);
    items.forEach((q,j)=>solve(q,responses[j]));
  }
});

function nums(text:string){return text.replaceAll(",","").match(/\d+/g)!.map(Number)}
function choices(options:Question["options"], ...terms:(string|RegExp)[]) {
  return terms.map(term=>{
    const matches=options!.filter(o=>typeof term==="string"?o.text===term:term.test(o.text));
    expect(matches, String(term)).toHaveLength(1);
    return matches[0].label;
  }).join("");
}
function measure(text:string) {
  const parts = text.split(" ");
  const [top,bottom=1] = parts.pop()!.split("/").map(Number);
  return Number(parts[0]??0)+top/bottom;
}
it("varies the actual numeric data across all thirteen forms",()=>{
  for(const index of [2,8,11,12,14,15,18,19,22,23,28,29]){
    const datasets=Array.from({length:13},(_,i)=>{
      const q=getQuestions(4,"math","cat",i+6)[index-1];
      return nums(q.gridRows?.join(" ") ?? q.questionText).join(",");
    });
    expect(new Set(datasets).size, "Question "+index).toBe(13);
  }
});
for(let n=6;n<=18;n++) it("solves the displayed math problems for form "+n,()=>{
  const items=getQuestions(4,"math","cat",n);
  const data=(i:number)=>nums(items[i-1].questionText);
  const pick=(i:number,...terms:(string|RegExp)[])=>choices(items[i-1].options,...terms);
  const pair=(i:number,a:string|RegExp,b:string|RegExp)=>choices(items[i-1].partAOptions,a)+choices(items[i-1].partBOptions,b);
  const fmt=(x:number)=>x.toLocaleString("en-US");
  const round=(p:number)=>fmt(Math.round(data(1)[0]/p)*p);
  const [start,total]=data(4),[groups,size,,part]=data(5),[count,unit]=data(6),[a,b,c]=data(7);
  const [s,t]=data(10),[amount]=data(13),[yards]=data(16),[x,y]=data(20),[u,v,w,z]=data(21);
  const half=data(26)[0]/2,[value,divisor]=data(27), subtotal=data(31)[0]/4;
  const classes=items[7].gridRows!.map(Number).map(k=>{
    const prime=Array.from({length:k-2},(_,i)=>i+2).every(f=>k%f!==0);
    return prime?"0":k%6===0?"12":"1";
  });
  const [num1,den1,num2,den2]=data(11);
  const comparison=num1/den1>num2/den2?"greater":"less";
  const methods=items[10].options!.filter(o=>/^(Use denominator|Compare the numerators)/.test(o.text));
  for(const option of methods){
    expect(option.text).toContain("is "+comparison+" than");
    const vals=nums(option.text);
    if(vals.length===5){
      expect(vals[1]/vals[2]).toBe(num1/den1);
      expect(vals[3]/vals[4]).toBe(num2/den2);
      expect(vals[2]).toBe(vals[4]);
    }else expect(vals).toEqual([num1,den2,num2,den1]);
  }
  const amounts=(id:number)=>items[id-1].questionText.match(/(?:\d+ )?\d+\/\d+|\d+/g)!.map(measure);
  const [length,used]=amounts(12);
  const matches=items[13].gridRows!.map(row=>String(items[13].gridColumns!.map(Number).indexOf(measure(row))));
  const [left,right]=items[14].questionText.match(/0\.\d+/g)!;
  const [duration,pause]=data(18), interval=(duration-pause)/2;
  const [supply,portion]=amounts(19);
  const [p,q,r,h]=data(22);
  expect(p/q).toBe(r/h);
  const [perimeter,l1,w1,l2,w2]=data(23);
  expect([2*(l1+w1),2*(l2+w2)]).toEqual([perimeter,perimeter]);
  const mat=l1*w1>l2*w2?[l1,w1]:[l2,w2];
  const observed=amounts(28);
  const conclusions=items[27].options!.filter(o=>{
    const terms=o.text.match(/(?:\d+ )?\d+\/\d+|\d+/g)?.map(measure)??[];
    if(o.text.startsWith("The greatest"))return Math.max(...observed)===terms[0];
    if(o.text.startsWith("There are five"))return observed.length===5;
    return observed.filter(x=>x===terms[0]).length===2 && 2*terms[0]===terms[1];
  }).map(o=>o.label).join("");
  expect(conclusions).toHaveLength(2);
  const points=amounts(29);
  expect(points).toHaveLength(7);
  const heights=items[28].linePlotLabels!.map(label=>points.filter(x=>x===measure(label)).length);
  expect(Math.max(...heights)).toBeLessThanOrEqual(items[28].linePlotMaxDots!);
  const solutions:Response[]=[
    pair(1,round(1000)+" and "+round(10000),/^Use the hundreds/),pick(2,fmt(100000*data(2)[0]+1000*data(2)[1]+data(2)[2])),
    pick(3,/digit in the thousands place/,/digit in the ten-thousands/),[total-start,total-start],[groups*part,groups*size],
    pair(6,String(Math.floor(count/unit)),new RegExp("^"+count%unit+" remain")),pick(7,"("+a+" × "+b+") − "+c),
    grid(...classes),pair(9,/Add 5/,String(data(9)[0]+25)),pick(10,s+" × "+t+" = □"),
    pick(11,/Use denominator /,/Compare the numerators/),String((length-used)*4)+"/4",pair(13,String(amount*3/8),"("+amount+" ÷ 8) × 3"),
    grid(...matches),pair(15,left+(Number(left)>Number(right)?" > ":" < ")+right,/^Write 0\./),[yards*3,yards*36],grid("012","01","02"),
    [interval,interval],[Math.floor(supply/portion),supply%portion],[x*20,x*y],pair(21,w*z>u*v?"Greater than":"Less than",/^The estimate is/),
    pick(22,new RegExp("^Divide numerator.* by "+p/r+"\\."),new RegExp("^Multiply numerator.* by "+q/h+"\\.")),pair(23,"The "+mat.join("-by-")+" mat",/side lengths/),grid("01","2","1"),
    [...axes,"diagonal-a","diagonal-b"],[90-half,90+half],pick(27,"About "+Math.round(value/divisor/10)*10),
    conclusions,plot(...heights),[2,Math.ceil((data(30)[2]-6)/2)],[subtotal,.75,subtotal+.75]
  ];
  items.forEach((q,i)=>solve(q,solutions[i]));
});

const tasks: (Response|null)[][]=[
  [48,72,null,["9:00","10:30","10:30","10:45","10:45","12:15","12:15","1:00","1:00","2:00"],null],
  [1800,250,[600,1050],null,[1,2,1]],[108,380,[380,130],null,[4,6,4]],
  [28,[48,30],[110,70],null,[12,2,2]],[34,[24,7],["10:22","10:30"],null,[2,3,1,5]],
  [16,[18,9],["8:30","9:05"],null,[3,4,3,2]],[36,[80,8],["10:33","10:55"],null,[3,3,2,3]],
  [40,[26,4],["7:56","8:32"],null,[4,3,3,2]],[48,[54000,6],["9:09","9:50"],null,[3,3,2,4]],
  [36,[7,5],["12:05","12:45"],null,[4,3,3,3]]
];
for(let n=1;n<=18;n++) it("solves the performance tasks for form "+n,()=>{
  const items=getQuestions(4,"math","pt",n);
  let responses=tasks[n-1];
  if(n>=11) {
    const [,a,,b]=nums(String(items[0].dataTable!.rows[0].values[0]));
    const [h,m,load,travel]=nums(items[2].questionText);
    const clock=(minutes:number)=> (Math.floor(minutes/60)%12||12)+":"+String(minutes%60).padStart(2,"0");
    const depart=h*60+m+load;
    responses=[2*a+b,[(a+3*b)*(n>=16?1000:1),a+2*b],[clock(depart),clock(depart+travel)],null,[3,5,3,3]];
  }
  items.forEach((q,i)=>{const answer=responses[i];if(answer===null)expect(q.scoringRule?.kind).toBe("manual-rubric");else solve(q,answer)});
  const ela=getQuestions(4,"ela","pt",n);
  solve(ela.find(q=>q.type==="grid-match")!,n===4?grid("0","01","2"):n===1?grid("0","2","1"):grid("0","12","2"));
  expect(ela.filter(q=>q.scoringRule?.kind==="manual-rubric")).toHaveLength(2);
});

for(let n=6;n<=18;n++) it("checks reading and listening evidence on form "+n,()=>{
  const items=getQuestions(4,"ela","cat",n);
  const pick=(i:number,...terms:RegExp[])=>choices(items[i-1].options,...terms);
  const pair=(i:number,a:RegExp,b:RegExp)=>choices(items[i-1].partAOptions,a)+choices(items[i-1].partBOptions,b);
  function evidence(i:number,part:"options"|"partAOptions"|"partBOptions"="options",excerpt=items[i-1].passage!) {
    return items[i-1][part]!.filter(o=>excerpt.toLowerCase().includes(o.text.toLowerCase())).map(o=>o.label).join("");
  }
  const article=items[10].passage!, experiment=items[22].audio!.transcript!;
  const answers:Response[]=[
    pick(1,/^It preserves/),evidence(2),evidence(3,"partAOptions")+choices(items[2].partBOptions,/^It explains why/),
    choices(items[3].partAOptions,/^They allowed/)+evidence(4,"partBOptions"),evidence(5),diagonal,
    choices(items[6].partAOptions,/^The mistake became/)+evidence(7,"partBOptions"),pick(8,/^They can show/),
    pick(9,/works through linked/),evidence(10),choices(items[10].partAOptions,/^Local conditions/)+evidence(11,"partBOptions",article.split("However, ")[1]),
    evidence(12,"options",article.split("\n").filter(line=>/^(The process begins|Finally,)/.test(line)).join(" ")),diagonal,pair(14,/connected stages/,/simplifies/),evidence(15),
    pick(16,/^After the unexpected/),pair(17,/^Because the surface/,/^As a result/),pick(18,/^The plan should begin/),
    pick(19,/^decreased by/),pair(20,/^belong$/,/nearer plural/),pick(21,/comma after ruler/,/comma after timer/),
    pick(22,/the team controls conditions/),evidence(23,"options",experiment.split("team keeps ")[1].split(" the same")[0]),
    evidence(24,"partAOptions")+evidence(24,"partBOptions",experiment.split("One important limitation")[1]),
    pick(25,/repeating observations/),diagonal,evidence(27),pick(28,/labeled diagram/,/measurement report/),
    pair(29,/specialist observed/,/One person's/),pick(30,/repeated comparison/,/fourth location/)
  ];
  items.forEach((q,i)=>solve(q,answers[i]));
});

const extraMath:Response[][]=[
  [80000/100,"C",3600-50,30006+8749,[260,104,26*14],672/7,"AD","B",13*2+3,grid("1","2","0"),"BD",3+4,6*2/3,"C",
    Array.from({length:32},(_,i)=>Math.floor(i/10)+":"+(9-i%10)),2085,grid("1","0","2"),12+60+12,2*(7+9),[Math.floor(135/8),135%8],"B","A","BC",90-19-42,"BD","C","B","D",plot(0,2,1,3),Math.ceil((80-17)/10),[225*3,1000-225*3]],
  [874510,[600000,10],"AC",1000000-386404-297698,48*76-3000,[Math.floor(3857/9),3857%9],"D",7*8,"BC",20*9/12,grid("2","1","0"),41-21,"AC",100-40-17,"B",[19,19*12],7*360/12,1+Math.floor(75/18),6*24,[375*8,4000-375*8],"AD","B","C",grid("1","2","0"),"AC",(360-124)/2,"D","D",(2+6+12)/4,[4,14*16-8],(50-14-4)/4]
];
const extraReading:Response[][]=[
  ["B","D","AC","A","CB","BD","B","D","C","A",grid("1","2","0"),"B","AD","C","B","C","B","AD","D","B","C","AC","B","D","CA","AC","B","D","AC","B"],
  ["C","A","D","BC","BD","C","AD","A","B","D","C","AB","B",grid("2","1","0"),"C","A","C","B","AD","C","D","BB","CD","A","CA","B","AD","B","C","AD"]
];
for(const n of [19,20]) it("checks new tasks and rejects reused stems on form "+n,()=>{
  const friday=32*8+68*5;
  const pt=n===19?[120-32-68,69*5,[friday,friday-300],null,(300-20*8)/5]:[10*6,[8,4],64-36,null,56*3+68*2-300];
  for(const subject of ["math","ela"] as const) for(const section of ["cat","pt"] as const){
    const items=getQuestions(4,subject,section,n);
    const references=section==="pt"?(subject==="math"?pt:[null,grid("2","0","1"),null]):(subject==="math"?extraMath:extraReading)[n-19];
    const stem=(q:Question)=>(q.partAPrompt ?? q.questionText).toLowerCase().replace(/[\d,.]+/g,"#").trim();
    const seen=new Set(Array.from({length:n-1},(_,i)=>getQuestions(4,subject,section,i+1)).flat().map(stem));
    expect(items).toHaveLength(references.length);
    items.forEach((q,i)=>{
      expect(seen.has(stem(q)),q.questionText).toBe(false);
      seen.add(stem(q));
      const response=references[i];
      if(response===null)expect(q.scoringRule?.kind).toBe("manual-rubric");else solve(q,response);
      if(q.audio) expect(q.audio.transcript).toBe(q.passage);
    });
  }
});
