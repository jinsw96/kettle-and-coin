export const MONTH = '2026-11';
export const categories = [
  ['salary-a','Salary A','income',3150000], ['salary-b','Salary B','income',2420000],
  ['rent','Rent','fixed',860000], ['maintenance','Maintenance','fixed',82000],
  ['electricity','Electricity','fixed',54000], ['gas','Gas','fixed',38000],
  ['water','Water','fixed',21000], ['internet','Internet','fixed',33000],
  ['mobile','Mobile','fixed',71000], ['insurance','Insurance','fixed',148000],
  ['loan','Jeonse-loan interest','fixed',719000],
  ['groceries','Groceries','variable',612000], ['dining','Dining out','variable',214000],
  ['transport','Transport','variable',168000], ['household','Household goods','variable',93000],
  ['medical','Medical','variable',47000], ['leisure','Leisure','variable',126000],
  ['gifts','Gifts & other','variable',150000],
  ['youth','Youth savings','savings',500000], ['housing','Housing subscription','savings',100000],
  ['investment','Investment','savings',400000], ['emergency','Emergency fund','savings',300000],
  ['travel','Travel fund','savings',150000]
].map(([id,name,group,amount]) => ({id,name,group,amount}));
const fixedBills = [
  ['rent','Monthly rent',860000,1], ['maintenance','Building maintenance',82000,3],
  ['electricity','Electricity',54000,7], ['gas','Gas',38000,9], ['water','Water',21000,10],
  ['internet','Home internet',33000,12], ['mobile','Mobile · A',36000,15],
  ['mobile','Mobile · B',35000,15], ['insurance','Insurance · A',88000,20],
  ['insurance','Insurance · B',60000,25], ['loan','Jeonse interest · A',400000,28],
  ['loan','Jeonse interest · B',319000,28]
];
export function createSeed() {
  let seq = 0;
  const transactions = [];
  const add = (category,amount,day,memo) => transactions.push({id:`seed-${++seq}`,category,amount,date:`${MONTH}-${String(day).padStart(2,'0')}`,memo});
  add('salary-a',3150000,1,'November salary · A'); add('salary-b',2420000,1,'November salary · B');
  fixedBills.forEach(([cat,name,amount,day]) => add(cat,amount,Math.min(day,26),name));
  const variable = [
    ['groceries',[42000,68000,31000,57000,64000,28000,76000,45000,52000,39000,63000,47000],['Neighborhood market','Weekly grocery run','Fresh fruit & vegetables']],
    ['dining',[18000,32000,24000,45000,16000,28000,22000,29000],['Lunch for two','Friday dinner','Coffee & a catch-up']],
    ['transport',[24000,24000,18000,30000,24000,28000,20000],['Transit top-up','Bus & subway','Taxi home']],
    ['household',[28000,17000,35000,13000],['Kitchen essentials','Cleaning supplies','Home essentials']],
    ['medical',[32000,15000],['Clinic visit','Pharmacy']],
    ['leisure',[28000,42000,36000,20000],['Movie night','Weekend outing','Books for the shelf']],
    ['gifts',[50000,35000,40000,25000],['Birthday gift','A small thank-you','Family celebration']]
  ];
  variable.forEach(([cat,amounts,memos],index) => amounts.forEach((amount,i)=>add(cat,amount,2+((i*3+index*2)%26),memos[i%memos.length])));
  categories.filter(c=>c.group==='savings').forEach((c,i)=>add(c.id,c.amount,2+i,'November contribution'));
  return {
    version:1, transactions,
    limits:Object.fromEntries(categories.filter(c=>c.group!=='income').map(c=>[c.id,c.amount])),
    bills:fixedBills.map(([category,name,amount,day],i)=>({id:`bill-${i}`,category,name,amount,day,paid:i<9})),
    goals:[
      {id:'emergency',name:'A softer landing',description:'Emergency fund',target:10000000,opening:3900000,deadline:'2027-12',icon:'shield'},
      {id:'travel',name:'Somewhere new, together',description:'Travel fund',target:3000000,opening:1050000,deadline:'2027-08',icon:'sun'},
      {id:'housing',name:'A place of our own',description:'Housing subscription',target:5000000,opening:1800000,deadline:'2028-06',icon:'home'},
      {id:'youth',name:'A head start',description:'Youth savings',target:12000000,opening:5500000,deadline:'2027-11',icon:'sprout'},
      {id:'investment',name:'Room to grow',description:'Investment',target:15000000,opening:5600000,deadline:'2028-11',icon:'trend'}
    ]
  };
}
