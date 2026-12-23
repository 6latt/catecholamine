import test from 'node:test';
import assert from 'node:assert/strict';
import {occupancy,rng,softmax,environment,simulate,sweep,STEPS} from './model.mjs';
const approx=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
test('published PET model reconstructs apparent and corrected reference occupancy',()=>{
  const net={ic50:132,apparentMax:64};
  approx(occupancy(1400,net),91.38381201044387,1e-6);
  approx(occupancy(1400,net,true),58.48563968668408,1e-6);
  approx(occupancy(1400,{ic50:1580,apparentMax:100}),47.0,0.1);
  approx(occupancy(1400,{ic50:1760,apparentMax:100}),44.3,0.1);
  assert.equal(occupancy(0,net),0);
  assert.throws(()=>occupancy(-1,net));
});
test('random draws are deterministic and in range',()=>{
  const a=rng(42),b=rng(42);for(let i=0;i<100;i++){const v=a();assert.equal(v,b());assert.ok(v>=0&&v<1);}
});
test('stable softmax is normalized and translation invariant',()=>{
  const a=softmax([1000,1001,1002],0.7), b=softmax([0,1,2],0.7);
  approx(a.reduce((s,x)=>s+x,0),1);a.forEach((v,i)=>approx(v,b[i]));assert.ok(a[2]>a[1]&&a[1]>a[0]);assert.throws(()=>softmax([1],0));
});
test('policy benchmark shifts on an exogenous schedule',()=>{
  const best=t=>{const {benefits,costs}=environment(t),v=benefits.map((b,i)=>b-costs[i]);return v.indexOf(Math.max(...v));};
  assert.deepEqual([0,24,48,72].map(best),[0,1,2,0]);
});
test('trajectories are reproducible and metrics bounded',()=>{
  const a=simulate(),b=simulate();assert.deepEqual(a,b);assert.equal(a.rows.length,STEPS);
  for(const row of a.rows){assert.ok(row.regret>=0);approx(row.probabilities.reduce((s,x)=>s+x,0),1);}
  for(const k of ['alignment','idle','maladaptive'])assert.ok(a.metrics[k]>=0&&a.metrics[k]<=1);
  assert.throws(()=>simulate({temperature:0}));
});
test('near-zero noise produces expected aligned and idle regimes',()=>{
  assert.equal(simulate({gain:1,cost:1,inertia:0,temperature:0.001}).metrics.alignment,1);
  assert.equal(simulate({gain:0,cost:1,inertia:0,temperature:0.001}).metrics.idle,1);
});
test('high persistence creates path-dependent misalignment in the toy world',()=>{
  const a=simulate({inertia:0,temperature:0.001}), b=simulate({inertia:6,temperature:0.001});
  assert.ok(b.metrics.alignment<a.metrics.alignment);assert.ok(b.metrics.maladaptive>a.metrics.maladaptive);
});
test('parameter sweep repeats common random seeds and returns a complete grid',()=>{
  const a=sweep({},3,3,2), b=sweep({},3,3,2);assert.deepEqual(a,b);assert.equal(a.cells.length,9);assert.equal(a.cells.at(-1).gain,2);assert.equal(a.cells.at(-1).inertia,6);
});
