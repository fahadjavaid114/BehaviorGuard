import { useState } from 'react';
import { compareProfiles } from './utils/biometricEngine';
import { BASELINE, SCENARIOS } from './data/scenarios';
import Metrics from './components/Metrics';
import Result from './components/Result';

export default function App() {
  const [selected,setSelected]=useState('similar');
  const [result,setResult]=useState(null);
  const scenario=SCENARIOS.find(item=>item.id===selected);
  return <main className="min-h-screen p-8">
    <h1 className="text-3xl font-bold">BehaviorGuard</h1>
    <p>Local synthetic behavioral profile demo. No login or input tracking.</p>
    <label htmlFor="scenario" className="block mt-6">Simulated scenario</label>
    <select id="scenario" className="input-field" value={selected} onChange={e=>{setSelected(e.target.value);setResult(null);}}>
      {SCENARIOS.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}
    </select>
    <div className="glass-panel mt-5 p-4"><Metrics baseline={BASELINE} profile={scenario.profile} deviations={result?.deviations}/></div>
    <button className="btn-primary mt-4" onClick={()=>setResult(compareProfiles(BASELINE,scenario.profile))}>Compare simulated profiles</button>
    <div className="mt-6"><Result result={result}/></div>
  </main>
}
