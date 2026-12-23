export default function Result({result}) {
  if (!result) return <p className="text-textMuted">Select a scenario and compare its values.</p>;
  return <section aria-label="Illustrative result" role="status" className="glass-panel p-6">
    <p className="text-sm text-textMuted">Illustrative similarity score</p>
    <p className="text-5xl font-bold mt-2">{result.score.toFixed(1)}<span className="text-lg"> / 100</span></p>
    <meter min={0} max={100} value={result.score} className="w-full mt-3" aria-label="Similarity score">{result.score}</meter>
    <p className={result.isMatch?'text-accent mt-3':'text-danger mt-3'}>{result.isMatch?'At or above example threshold (60)':'Below example threshold (60)'}</p>
    <p className="text-textMuted text-sm mt-2">This score does not verify identity or detect attacks.</p>
  </section>;
}
