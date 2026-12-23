const metrics=[
  ['avgDwell','Average dwell time','ms'],
  ['avgFlight','Average flight time','ms'],
  ['avgVelocity','Average pointer velocity','px/ms'],
];
export default function Metrics({baseline,profile,deviations}){
  return <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <caption className="text-left text-textMuted pb-2">Invented aggregates used for the comparison</caption>
      <thead><tr><th scope="col">Metric</th><th scope="col">Baseline</th><th scope="col">Sample</th><th scope="col">Deviation</th></tr></thead>
      <tbody>{metrics.map(([key,label,unit])=><tr className="border-t border-white/10" key={key}>
        <th scope="row" className="py-3 font-medium">{label}</th>
        <td>{baseline[key]} {unit}</td><td>{profile[key]} {unit}</td>
        <td>{deviations ? deviations[key].toFixed(1)+'%' : '—'}</td>
      </tr>)}</tbody>
    </table>
  </div>
}
