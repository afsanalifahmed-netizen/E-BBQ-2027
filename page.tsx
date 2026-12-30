import React from 'react'
import {createRoot} from 'react-dom/client'
import './globals.css'
import {connect} from './firebase.js'
import {useEffect,useRef,useState} from 'react'
import {Music2,Pause,Flame,Users,Share2,CalendarDays,Clock3,ChefHat,Ticket,MapPin,X,Download,Check,PartyPopper,Utensils,Drumstick} from 'lucide-react'
const start=Date.parse("2026-12-31T23:00:00+06:00"),min=60000
const phases=['Marinating the chicken','On the grill','Brushing on the glaze','Resting the chicken','Plating up','Dinner is served!']
const desc=['The chicken is soaking up the spices. The grill fires up at 11 PM.','Turning the chicken over hot coals.','One last brush of sauce for those caramelized edges.','The chicken is resting while we ring in 2027.','Folding the paratha and adding the sauce.','BBQ chicken, flaky paratha and dipping sauce. Enjoy!']
const times=['11:00 PM','12:00 AM','12:10 AM','12:20 AM']
type Guest={id:string,name:string,city:string}
function Fireworks(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const c=ref.current!,ctx=c.getContext('2d')!
 let last=0,frame=0,particles:number[][]=[]
 function draw(t:number){
 if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}
 ctx.clearRect(0,0,c.width,c.height)
 if(t-last>540){
 last=t
 const x=Math.random()*c.width,y=Math.random()*c.height*.65,h=[16,45,190,325][Math.floor(Math.random()*4)]
 for(let j=0;j<85;j++){const a=Math.random()*6.28,v=30+Math.random()*180;particles.push([x,y,Math.cos(a)*v,Math.sin(a)*v,t,h])}}
 particles=particles.filter(p=>t-p[4]<1750)
 for(const [x,y,u,v,b,h] of particles){const a=(t-b)/1000
 ctx.strokeStyle='hsla('+h+',100%,70%,'+(1-a/1.75)+')';ctx.lineWidth=2.6;ctx.beginPath()
 for(const s of [a,Math.max(0,a-.065)])ctx.lineTo(x+u*s,y+v*s+68*s*s)
 ctx.stroke()}
 frame=requestAnimationFrame(draw)}
 frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame)
 },[])
 return <canvas ref={ref}/>
}
const wish='নতুন বছর ভরে উঠুক হাসি, আড্ডা আর ভালোবাসায়।'
const greet=(name:string)=>name?'প্রিয় '+name+',':'নতুন বছরের শুভেচ্ছা!'
async function makePlate(name:string){
 await Promise.all([document.fonts.load('78px DisplayFace'),document.fonts.load('700 62px Bangla','শুভ'),document.fonts.load('700 48px BodyFace')])
 const img=new Image();img.src='/food3.webp';await img.decode()
 const c=document.createElement('canvas');c.width=1080;c.height=1200
 const g=c.getContext('2d')!;g.fillStyle='#0c0f20';g.fillRect(0,0,1080,1200)
 g.drawImage(img,0,150,1080,720)
 g.textAlign='center';g.fillStyle='#ffbe45';g.font='78px DisplayFace, sans-serif'
 g.fillText('Happy New Year 2027!',540,103)
 g.fillStyle='#fff1d4';g.font='700 49px Bangla,BodyFace,sans-serif';g.fillText(greet(name),540,953,980)
 g.font='700 38px Bangla,sans-serif';g.fillText(wish,540,1030,1000)
 g.font='bold 30px BodyFace,sans-serif';g.fillStyle='#ff8541';g.fillText('E-BBQ PARTY   •   1 JAN 2027',540,1108)
 g.font='bold 28px BodyFace,sans-serif';g.fillStyle='#fff1d4';g.fillText('Powered by Pictorial Shop',540,1160)
 return c.toDataURL('image/png')
}
function MusicControl(){
 const player=useRef<HTMLAudioElement>(null)
 const [playing,setPlaying]=useState(false),[failed,setFailed]=useState(false)
 async function toggle(){
  const el=player.current
  if(!el)return
  if(!el.paused){el.pause();return}
  if(failed)el.load()
  setFailed(false)
  el.volume=0.32
  try{await el.play()}catch{setFailed(true)}
 }
 return <>
 <audio ref={player} loop preload="none" src="/rooftop.mp3" onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>{setPlaying(false);setFailed(true)}}/>
 <button className="outline music" onClick={toggle} aria-pressed={playing} aria-label={playing?'Pause music':'Play music'}>{playing?<Pause size={17}/>:<Music2 size={17}/>}{failed?'Retry':playing?'Pause':'Music'}</button>
 </>
}
export default function Home(){
 const [now,setNow]=useState(0),[list,setList]=useState<Guest[]|null>(null),[offline,setOffline]=useState(''),[me,setMe]=useState({name:'',city:''}),[error,setError]=useState(''),[busy,setBusy]=useState(false),[share,setShare]=useState(''),[preview,setPreview]=useState(false),[paused,setPaused]=useState(false)
 const modal=useRef<HTMLDialogElement>(null),offset=useRef(0),connection=useRef<Awaited<ReturnType<typeof connect>>|null>(null)
 useEffect(()=>{
 let closed=false
 try{const existing=localStorage.getItem('ebbq27');if(existing)setMe(JSON.parse(existing))}catch{}
 setNow(Date.now())
 async function clock(){
  const t=Date.now()
  const response=await fetch('/api/event',{cache:'no-store'})
  if(!response.ok)throw Error('Server unavailable')
  const {now}=await response.json()
  offset.current=now-(Date.now()+t)/2
  setNow(Date.now()+offset.current)
 }
 clock().catch(()=>{})
 connect((rows:Guest[],uid:string)=>{
  setList(rows);setOffline('')
  const mine=rows.find(g=>g.id===uid)
  if(mine)setMe({name:mine.name,city:mine.city})
 },()=>setOffline('Unable to load guest list. Check Firestore access and refresh.')).then(c=>{
  if(closed)c.stop();else connection.current=c
 }).catch(e=>setOffline('Unable to connect to Firebase. Refresh to retry.'))
 const tick=setInterval(()=>setNow(Date.now()+offset.current),500)
 const refresh=()=>clock().catch(()=>{})
 const poll=setInterval(refresh,300000)
 window.addEventListener('focus',refresh)
 return()=>{closed=true;connection.current?.stop();clearInterval(tick);clearInterval(poll);window.removeEventListener('focus',refresh)}
 },[])
 const elapsed=(now-start)/min,phase=elapsed<0?0:elapsed<30?1:elapsed<60?2:elapsed<70?3:elapsed<80?4:5
 const open=phase===0,served=phase===5,party=phase===3,food=[0,1,2,2,2,3][phase]
 const [plate,setPlate]=useState('')
 useEffect(()=>{if(!served)return
 let active=true
 makePlate(me.name).then(src=>{if(active)setPlate(src)}).catch(()=>{if(active)setError('Please reload to generate your plate.')})
 return()=>{active=false}
 },[served,me.name])
 const remaining=now?Math.max(0,Math.ceil((start+(open?0:phase<3?60:80)*min-now)/1000)):0
 useEffect(()=>{if(party||served){modal.current?.close();setPreview(false);window.scrollTo(0,0)}},[party,served])
 const digits=[Math.floor(remaining/86400),Math.floor(remaining/3600)%24,Math.floor(remaining/60)%60,remaining%60]
 async function join(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();const form=new FormData(e.currentTarget),entry={name:String(form.get('name')).trim(),city:String(form.get('city')).trim()}
 if(!entry.name||!entry.city)return setError('Enter your name and city.')
 setBusy(true);setError('')
 try{
 if(!connection.current)return setError(offline||'Connecting to Firebase. Try again shortly.')
 await connection.current.save(entry)
 setMe(entry);try{localStorage.setItem('ebbq27',JSON.stringify(entry))}catch{}
 modal.current?.close()
 }catch(e:any){setError(e.code==='permission-denied'?'Entry closed or blocked by Firestore rules.':'Unable to join. Check your connection and anonymous sign-in.')}finally{setBusy(false)}
 }
 async function invite(){
 const url=location.origin+'/'
 try{if(navigator.share)await navigator.share({title:'E-BBQ Party',text:'Join our New Year’s Eve cookout!',url})
 else{await navigator.clipboard.writeText(url);setShare('Link copied!');setTimeout(()=>setShare(''),2500)}}
 catch(e){if((e as Error).name!=='AbortError')window.prompt('Copy the party link',url)}
 }
 return <>
 <header><nav><a className="logo" href="#"><Flame fill="#ff6327" stroke="#ff6327" size={34}/>E-BBQ</a>
 <div className="links"><a href="#kitchen">Live kitchen</a><a href="#guests">Guest list</a><a href="#schedule">Schedule</a></div>
 <div className="actions"><MusicControl/><button className="outline" onClick={invite}><Share2 size={17}/>{share||'Share invite'}</button></div></nav></header>
 <main>
 <section className="hero">
 <div className={served?"art dinner":"art"} style={{backgroundImage:served?'url(/food3.webp)':undefined}}/>
 <div className="intro">
 <div className="eyebrow"><CalendarDays size={19}/>{phase<3?'31 DECEMBER 2026':'1 JANUARY 2027'} <span>✦</span> {phase<3?'NEW YEAR’S EVE':'NEW YEAR’S DAY'}</div>
 <h1 className={party||served?'newyear':''}>{party||served?<>Happy New Year <em>2027!</em></>:<>E-BBQ <em>PARTY</em></>}</h1>
 {!served&&!party&&<p>A virtual cookout to ring in 2027 together.</p>}
 {(party||served)&&<p className="wish" lang="bn">{me.name&&<>{greet(me.name)}<br/></>}{wish}</p>}
 {!served&&<><strong className="label">{open?'Party starts in':phase<3?'New Year in':'BBQ served in'}</strong>
 <div className="timer">{digits.map((v,i)=><div key={i}>{now?String(v).padStart(2,'0'):'––'}<small>{['Days','Hours','Minutes','Seconds'][i]}</small></div>)}</div></>}
 {open?<button className="primary" onClick={()=>modal.current?.showModal()}>{me.name?<Check/>:<Ticket/>}{me.name?'Joined · Edit entry':'Join the E-BBQ'}</button>:served?(plate?<a className="primary" download="E-BBQ-2027.png" href={plate}><Download/>Save my plate</a>:<span className="primary">{error||"Preparing your plate…"}</span>):<a className="primary" href="#kitchen"><ChefHat/>Watch the grill</a>}
 <div className="note"><Clock3 size={16}/>{open?'Entry closes at 11:00 PM':served?(error||'PNG image · E-BBQ 2027'):'Entry closed · Dinner at 12:20 AM'}{!served?' • Dhaka time':''}</div>
 <div className="sponsor">Powered by <strong><a href="https://pictorial.shop/" target="_blank" rel="noopener noreferrer" style={{textDecoration:"underline",textUnderlineOffset:"3px"}}>Pictorial Shop</a></strong></div>
 </div></section>
 <div className="panels">
 <section id="kitchen"><h2><ChefHat/>Live kitchen <b className="live">● LIVE</b></h2>
 <button className="scene" onClick={()=>setPreview(true)} aria-label="View BBQ process"><img src={'/food'+food+'.webp'} alt={phases[phase]}/><span>{phases[phase]}</span></button>
 <p>{desc[phase]}</p>{served&&plate&&<img className="platePreview" src={plate} alt="Your personalized New Year greeting and BBQ plate"/>}<button className="text" onClick={()=>setPreview(true)}>View BBQ process</button></section>
 <section id="guests"><h2><Users/>Guest list <b>{list?.length??'–'} joined</b></h2>
 {offline&&<p>{offline}</p>}
 {list?.length?<div className="people">{list.map(g=><div key={g.id}><i>{Array.from(g.name)[0]}</i><strong>{g.name}</strong><span><MapPin size={16}/>{g.city}</span></div>)}</div>:<div className="empty"><Users size={38}/><strong>{!list?(offline?'Guest list unavailable':'Loading guests…'):open?'Be the first to join!':'No guests registered'}</strong>{open&&<button className="text" onClick={()=>modal.current?.showModal()}>Join the E-BBQ</button>}</div>}
 </section></div>
 <section id="schedule"><h2><Clock3/>Party schedule</h2><p>31 Dec 2026 – 1 Jan 2027 · Dhaka time (UTC+6)</p>
 <div className="events">{[Flame,PartyPopper,Drumstick,Utensils].map((Icon,i)=><div key={i}><Icon/><strong>{times[i]}</strong>{['Entry closes & grilling begins','New Year fireworks','Plating begins','Save your BBQ plate'][i]}</div>)}</div></section>
 </main>
 <dialog ref={modal}><button className="close" aria-label="Close" onClick={()=>modal.current?.close()}><X/></button><h2>{me.name?'Edit your entry':'Join the E-BBQ'}</h2>
 {open?<form onSubmit={join}><label>Your name<input name="name" defaultValue={me.name} placeholder="Name or nickname" required maxLength={36}/></label><label>Location<input name="city" defaultValue={me.city} required maxLength={48} placeholder="City or town"/></label><p>Everyone can see your name and location on the guest list. Skip your street address.</p>{error&&<p role="alert">{error}</p>}<button className="primary" disabled={busy}>{busy?'Saving…':me.name?'Save changes':'Join the E-BBQ'}</button></form>:<p>Entry is closed.</p>}</dialog>
 {preview&&<dialog ref={el=>{if(el&&!el.open)el.showModal()}} onClose={()=>setPreview(false)}><button className="close" aria-label="Close" onClick={()=>setPreview(false)}><X/></button><h2>BBQ process</h2>{[0,1,2,5].map((i,j)=><div className="step" key={i}><img src={'/food'+j+'.webp'} alt=""/><div><strong>{phases[i]}</strong><p>{['Before 11 PM','11:00 PM','11:30 PM','12:20 AM'][j]}</p></div></div>)}</dialog>}
 {party&&<>{!paused&&<Fireworks/>}<button className="pause" onClick={()=>setPaused(!paused)}>{paused?'Play':'Pause'} fireworks</button></>}
 </>
}

createRoot(document.getElementById('root')!).render(<Home/>)
