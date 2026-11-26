import {createSeed, categories, MONTH} from './seed.js';
const KEY = 'kettle-and-coin:v1';
let storageIssue = false;
let state;
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  state = saved?.version === 1 && Array.isArray(saved.transactions) && saved.limits && Array.isArray(saved.bills) && Array.isArray(saved.goals) ? saved : createSeed();
} catch { state = createSeed(); storageIssue = true; }
export const getState = () => state;
export const storageAvailable = () => !storageIssue;
export function save() {
  try { localStorage.setItem(KEY,JSON.stringify(state)); storageIssue=false; }
  catch { storageIssue=true; }
  window.dispatchEvent(new CustomEvent('budget:change'));
}
export function categoryTotal(id,month=MONTH) {
  return state.transactions.filter(t=>t.category===id && t.date.startsWith(month)).reduce((n,t)=>n+t.amount,0);
}
export function totals(month=MONTH) {
  const result={income:0,fixed:0,variable:0,savings:0};
  categories.forEach(c=>result[c.group]+=categoryTotal(c.id,month));
  result.spending=result.fixed+result.variable;
  result.balance=result.income-result.spending-result.savings;
  result.rate=result.income ? result.savings/result.income*100 : 0;
  return result;
}
export function addTransaction({category,amount,date,memo}) {
  amount=Number(amount);
  if (!categories.some(c=>c.id===category) || !Number.isSafeInteger(amount) || amount<=0 || amount>1000000000 || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) throw new Error('Enter a valid date, category and whole-won amount.');
  state.transactions.push({id:crypto.randomUUID(),category,amount,date,memo:String(memo).trim().slice(0,120)});
  save();
}
export function deleteTransaction(id) { state.transactions=state.transactions.filter(t=>t.id!==id); save(); }
export function setLimit(id,amount) {
  amount=Number(amount);
  if (!Number.isSafeInteger(amount) || amount<0 || amount>1000000000) return false;
  state.limits[id]=amount; save(); return true;
}
export function toggleBill(id) { const bill=state.bills.find(b=>b.id===id); if(bill) {bill.paid=!bill.paid;save();} }
export function goalProgress(goal) {
  return goal.opening+state.transactions.filter(t=>t.category===goal.id && t.date<='2026-11-30').reduce((sum,t)=>sum+t.amount,0);
}
export function monthsLeft(goal) { const [y,m]=goal.deadline.split('-').map(Number); return Math.max(1,(y-2026)*12+m-11); }
export function allocate() {
  const balance=totals().balance;
  if(balance<=0) return false;
  const emergency=Math.floor(balance*0.5), investment=Math.floor(balance*0.3);
  [['emergency',emergency],['investment',investment],['travel',balance-emergency-investment]].forEach(([id,amount])=>{
    if(!amount)return;
    state.transactions.push({id:crypto.randomUUID(),category:id,amount,date:'2026-11-27',memo:'A little more for the future · allocated balance'});
    state.limits[id]+=amount;
  });
  save();return true;
}
