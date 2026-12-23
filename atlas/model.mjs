// Published PET reconstruction and an independent synthetic action-selection model.
export function occupancy(concentration, p, apparent = false) {
  if (!Number.isFinite(concentration) || concentration < 0 || !Number.isFinite(p.ic50) || p.ic50 <= 0) throw new RangeError('Invalid concentration or IC50');
  return (apparent ? p.apparentMax : 100) * concentration / (concentration + p.ic50);
}
export function rng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let z = Math.imul(state ^ (state >>> 15), state | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}
export function softmax(scores, temperature) {
  if (!scores.length || !scores.every(Number.isFinite) || !Number.isFinite(temperature) || temperature <= 0) throw new RangeError('Invalid choice inputs');
  const max = Math.max(...scores);
  const w = scores.map(s => Math.exp((s - max) / temperature));
  const sum = w.reduce((a,b) => a+b,0);
  return w.map(x => x / sum);
}
export const ACTIONS = ['Focus', 'Explore', 'Restore', 'Idle'];
export const DEFAULTS = Object.freeze({gain:1, cost:1, inertia:0.5, temperature:0.55, seed:42});
export const BLOCK = 24;
export const STEPS = 4 * BLOCK;
// Exogenous opportunities; the benchmark is independent of the policy parameters.
export function environment(t) {
  const active = [0,1,2,0][Math.min(3, Math.floor(t / BLOCK))];
  const benefits = [2.0,1.8,1.4,0];
  const costs = [1.25,0.75,0.25,0];
  benefits[active] += 2.0;
  return {benefits,costs};
}
export function simulate(config = {}, steps = STEPS) {
  const p = {...DEFAULTS,...config};
  if (![p.gain,p.cost,p.inertia].every(x => Number.isFinite(x) && x >= 0) || !Number.isFinite(p.temperature) || p.temperature <= 0 || !Number.isInteger(p.seed) || !Number.isInteger(steps) || steps <= 0 || steps > STEPS) throw new RangeError('Invalid simulation configuration');
  const random = rng(p.seed);
  let prev = 3;
  const rows = [];
  for(let t=0;t<steps;t++) {
    const {benefits,costs} = environment(t);
    const utility = benefits.map((b,i) => b - costs[i]);
    const best = utility.indexOf(Math.max(...utility));
    const scores = benefits.map((b,i) => p.gain*b - p.cost*costs[i] + (i===prev && i!==3 ? p.inertia : 0));
    const probabilities = softmax(scores,p.temperature);
    const draw = random();
    let cumulative=0, choice=3;
    for(let i=0;i<probabilities.length;i++) { cumulative += probabilities[i]; if(draw<cumulative) {choice=i;break;} }
    rows.push({t,choice,best,probabilities,regret:utility[best]-utility[choice],sticky:choice===prev && choice!==best && choice!==3,switched:t>0 && choice!==prev});
    prev=choice;
  }
  const ratio = f => rows.filter(f).length / rows.length;
  return {rows,metrics:{alignment:ratio(r=>r.choice===r.best),idle:ratio(r=>r.choice===3),maladaptive:ratio(r=>r.sticky),switches:rows.filter(r=>r.switched).length,regret:rows.reduce((s,r)=>s+r.regret,0)/rows.length}};
}
export function sweep(config={}, nx=25, ny=17, replicates=8) {
  if (![nx,ny,replicates].every(x=>Number.isInteger(x)&&x>0) || nx<2 || ny<2 || nx*ny*replicates>10000) throw new RangeError('Invalid sweep dimensions');
  const cells=[];
  for(let y=0;y<ny;y++) for(let x=0;x<nx;x++) {
    const gain=2*x/(nx-1), inertia=6*y/(ny-1);
    const sums={alignment:0,idle:0,maladaptive:0,regret:0};
    for(let i=0;i<replicates;i++) {
      const {metrics:m}=simulate({...config,gain,inertia,seed:42+i});
      for(const k of Object.keys(sums)) sums[k]+=m[k]/replicates;
    }
    cells.push({x,y,gain,inertia,...sums});
  }
  return {nx,ny,replicates,cells};
}
