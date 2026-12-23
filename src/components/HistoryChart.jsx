import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
export default function HistoryChart({history}){
  if(!history.length) return null;
  const data=history.map((entry,i)=>({session:i+1,score:entry.score}));
  return <div className="h-52 mt-4" aria-hidden="true">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false}/>
        <XAxis dataKey="session" stroke="#9CA3AF"/>
        <YAxis domain={[0,100]} stroke="#9CA3AF"/>
        <Tooltip contentStyle={{backgroundColor:'#1A233A',borderColor:'#374151'}}/>
        <Area type="monotone" dataKey="score" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.22} isAnimationActive={false}/>
      </AreaChart>
    </ResponsiveContainer>
  </div>
}
