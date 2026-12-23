import { useState } from 'react';
import { compareProfiles } from './utils/biometricEngine';
import { BASELINE, SCENARIOS } from './data/scenarios';
import Metrics from './components/Metrics';
import Result from './components/Result';
import HistoryChart from './components/HistoryChart';

export default function App() {
  const [selected,setSelected]=useState('similar');
  const [result,setResult]=useState(null);
  const [history,setHistory]=useState([]);
  const scenario=SCENARIOS.find(item=>item.id===selected);
  function compare(){
    const next=compareProfiles(BASELINE,scenario.profile);
    setResult(next);
    setHistory(previous=>[...previous,{label:scenario.label,score:next.score}].slice(-12));
  }
  return <main className="min-h-screen max-w-5xl mx-auto px-4 py-8 sm:px-8">
    <header className="border-b border-white/10 pb-5"><p className="text-primary text-xs tracking-widest uppercase">Educational prototype</p><h1 className="text-3xl sm:text-4xl font-bold">BehaviorGuard</h1></header>
    <p className="mt-5 text-textMuted">Explore a weighted behavioral comparison with invented values. No login, input tracking, storage, or data transmission.</p>
    <label htmlFor="scenario" className="block mt-6">Simulated scenario</label>
    <select id="scenario" className="input-field max-w-md" value={selected} onChange={e=>{setSelected(e.target.value);setResult(null);}}>
      {SCENARIOS.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}
    </select>
    <div className="glass-panel mt-5 p-4"><Metrics baseline={BASELINE} profile={scenario.profile} deviations={result?.deviations}/></div>
    <button className="btn-primary mt-4" onClick={compare}>Compare simulated profiles</button>
    <div className="mt-6"><Result result={result}/></div>
    <section className="glass-panel mt-6 p-6"><h2 className="font-semibold">Simulated session history</h2>
      <p className="text-textMuted text-sm">Up to twelve comparisons, held only in this page.</p>
      {history.length ? <ol className="mt-3 list-decimal pl-6">{history.map((item,i)=><li key={i}>{item.label}: {item.score}</li>)}</ol> : <p>No comparisons yet.</p>}
      <HistoryChart history={history}/>
      <button className="mt-4 underline" onClick={()=>{setHistory([]);setResult(null);}}>Reset demonstration</button>
    </section>
  </main>
}
