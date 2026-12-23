import {useState} from 'react';
import {compareProfiles} from './utils/biometricEngine';
export default function App(){
  const [result,setResult]=useState(null);
  return <main className="min-h-screen p-8"><h1 className="text-3xl font-bold">BehaviorGuard</h1><p>Local synthetic behavioral profile demo. No login or input tracking.</p><button className="btn-primary mt-4" onClick={()=>setResult(compareProfiles({avgDwell:120,avgFlight:180,avgVelocity:1.2},{avgDwell:124,avgFlight:170,avgVelocity:1.1}))}>Compare simulated profiles</button>{result&&<p className="mt-4">Illustrative score: {result.score}</p>}</main>
}
