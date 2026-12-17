import { getDashboardData } from '../lib/pipeline';
export default function Home() {
 const d = getDashboardData();
 return <main style={{maxWidth:1100,margin:'40px auto',padding:24}}>
  <h1>CT Trial Measurement QC Workbench</h1>
  <p>SIMULATION ONLY · Synthetic patients and phantom data · Not for clinical use</p>
  <section style={{background:'white',padding:20,borderRadius:12,marginTop:20}}>
   <h2>Current release: {d.release}</h2><p>Scanner profile: {d.scannerProfile}</p>
   <p>Phantom pass: {d.phantomPass ? 'Yes' : 'No'} · Patient records: {d.patientCount}</p>
   <h3>Disputed response calls</h3>
   <table cellPadding="8" style={{borderCollapse:'collapse',width:'100%'}}><thead><tr><th>Patient</th><th>Baseline sum</th><th>Current sum</th><th>Pipeline call</th></tr></thead>
   <tbody>{d.responses.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.baseline} mm</td><td>{r.current} mm</td><td>{r.call}</td></tr>)}</tbody></table>
  </section>
  <section style={{background:'white',padding:20,borderRadius:12,marginTop:20}}><h2>Build validation</h2><p>Run <code>npm run qc</code> locally or review the Vercel Build Logs after a Preview build.</p><p>Acceptance targets: sphere diameter error ≤ 1.0 mm; per-series geometry and HU; preserve 10 mm sphere; RECIST 1.1.</p></section>
 </main>;
}
