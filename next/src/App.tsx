import {useState} from 'react';
import {Check,Search,Settings,WandSparkles} from 'lucide-react';
import {create} from 'zustand';
import {parks} from './data';
type Progress={done:Record<string,boolean>;toggle:(name:string)=>void};
function load():Record<string,boolean>{try{return JSON.parse(localStorage.getItem('universal2026')||'{}')}catch{return {}}}
const useProgress=create<Progress>(set=>({done:load(),toggle:name=>set(s=>{const done={...s.done,[name]:!s.done[name]};try{localStorage.setItem('universal2026',JSON.stringify(done))}catch{}return {done}})}));
export function App(){const [park,setPark]=useState(0),[search,setSearch]=useState('');const {done,toggle}=useProgress();return <main><header><h1>Universal GO</h1><a href="../magic.html" aria-label="קסמים"><WandSparkles/></a></header><nav>{parks.map((p,i)=><button key={p[0]} aria-pressed={i===park} onClick={()=>setPark(i)}>{p[0]}</button>)}</nav><label className="search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="חיפוש מתקן"/></label><section>{parks[park][1].flatMap(z=>z[1].map(r=>({name:r[0],height:r[1],zone:z[0]}))).filter(r=>r.name.toLowerCase().includes(search.toLowerCase())).map(r=><article key={r.name}><button aria-label="סימון מתקן" aria-pressed={!!done[r.name]} onClick={()=>toggle(r.name)}>{done[r.name]?<Check/>:'○'}</button><div><strong dir="ltr">{r.name}</strong><small>{r.zone} · {r.height||'ללא מינימום'}</small></div></article>)}</section></main>}
