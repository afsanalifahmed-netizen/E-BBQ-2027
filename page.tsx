import React from 'react'
import {createRoot} from 'react-dom/client'
import './globals.css'
import {connect} from './firebase.js'
import {useEffect,useRef,useState} from 'react'
import {Music2,Pause,Flame,Users,Share2,CalendarDays,Clock3,ChefHat,Ticket,MapPin,X,Download,Check,PartyPopper,Utensils,Drumstick} from 'lucide-react'

const gifts=[
  {
    "name": "Cute Duck Hair Clip 5 Pcs",
    "price": "149",
    "url": "https://pictorial.shop/products/cute-duck-hair-clip-5-pcs",
    "img": "https://pictorial.shop/cdn/shop/files/3A752E62-D690-495A-B050-BE2A86D36A48.jpg?v=1788361092&width=533",
    "icon": "🐥"
  },
  {
    "name": "Bubu Panda Touch Lamp",
    "price": "",
    "url": "https://pictorial.shop/products/bubu-panda-touch-lamp-soft-glow-edition",
    "img": "https://pictorial.shop/cdn/shop/files/IMG_5551_JPG.jpg?v=1772371288&width=533",
    "icon": "🐼"
  },
  {
    "name": "Colour Changing Cat Lamp",
    "price": "349",
    "url": "https://pictorial.shop/products/cute-soft-colour-changing-cat-lamp",
    "img": "https://pictorial.shop/cdn/shop/files/0785BF1E-019A-4131-9F1A-0916F05CD4E6.jpg?v=1764322128&width=533",
    "icon": "🐱"
  },
  {
    "name": "Tangerines Hair Clip Set",
    "price": "299",
    "url": "https://pictorial.shop/products/when-life-gives-you-tangerines-hair-clip-set-pre-order",
    "img": "https://pictorial.shop/cdn/shop/files/rn-image_picker_lib_temp_4dd4f1d7-58f0-4abd-997b-6067d940b78e.jpg?v=1778680793&width=533",
    "icon": "🍊"
  }
]
const ShopGifts=React.memo(function ShopGifts(){
 return <section id="gifts" aria-labelledby="gift-heading">
 <style>{`
 #gifts{margin:24px 0 36px;padding:clamp(14px,3vw,28px);background:#141725;border:1px solid #303344;border-radius:20px}
 #gifts .gift-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px}
 #gifts .gift-head small{display:block;font-weight:700;font-size:11px;letter-spacing:2px;color:#ffc353;margin-bottom:6px}
 #gifts h2{margin:0;color:#fff2cf;font-size:clamp(22px,4vw,32px)}
 #gifts a{text-decoration:none;color:#ffcc75;font-weight:700}
 #gifts .gift-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,2vw,18px)}
 #gifts .gift-card{background:#0c1020;overflow:hidden;border-radius:14px;border:1px solid #32384c;display:flex;flex-direction:column}
 #gifts .gift-card:hover,#gifts a:focus-visible{outline:2px solid #ff823f;outline-offset:2px}
 #gifts .gift-photo{display:grid;place-items:center;background:#fff0d0;aspect-ratio:1;position:relative;font-size:48px}
 #gifts img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 #gifts img[hidden]{display:none}
 #gifts strong{padding:12px 10px;color:#fff5df;font-size:clamp(14px,1.6vw,17px);line-height:1.35}
 #gifts .gift-buy{display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;margin-top:auto;padding:0 10px 13px;font-size:16px}
 #gifts .gift-buy span{color:#ff9967;font-size:13px}
 #gifts p{font-size:12px;color:#bfc2cf;margin:14px 0 0}
 @media(max-width:740px){#gifts .gift-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `}</style>
 <div className="gift-head"><div><small>PICTORIAL SHOP</small><h2 id="gift-heading">New Year gift picks</h2></div>
 <a href="https://pictorial.shop/collections/all" target="_blank" rel="noopener noreferrer">Explore gifts ↗</a></div>
 <div className="gift-grid">{gifts.map(item=><a key={item.url} className="gift-card" href={item.url} target="_blank" rel="noopener noreferrer">
 <div className="gift-photo" aria-hidden="true">{item.icon}<img loading="lazy" decoding="async" alt="" src={item.img} onError={e=>{e.currentTarget.hidden=true}}/></div>
 <strong>{item.name}</strong><div className="gift-buy">{item.price?'৳'+item.price:'Check price'}<span>View gift ↗</span></div>
 </a>)}</div>
 <p>Check current prices and availability at Pictorial Shop.</p>
 </section>
})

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
async function makePass(name:string){
 const c=document.createElement('canvas');c.width=1080;c.height=1410
 const g=c.getContext('2d')!
 const ink='#10152a',cream='#fff0cd',gold='#ffc347',red='#ff692e'
 const box=(x:number,y:number,w:number,h:number,color:string)=>{
  g.fillStyle=color;g.fillRect(x,y,w,h)
 }
 const label=(str:string,x:number,y:number,font:string,color:string,w:number,align:CanvasTextAlign='left')=>{
  g.fillStyle=color;g.font=font;g.textAlign=align;g.fillText(str,x,y,w)
 }
 const img=new Image();img.src='/chef.webp'
 await Promise.allSettled([img.decode(),document.fonts.load('90px DisplayFace'),document.fonts.load('bold 40px BodyFace'),document.fonts.load('700 80px Bangla','বাংলা')])
 box(0,0,1080,1410,ink)
 if(img.naturalWidth){
  g.drawImage(img,384,0,696,464)
  const fade=g.createLinearGradient(384,0,647,0)
  fade.addColorStop(0,ink);fade.addColorStop(1,'transparent');g.fillStyle=fade;g.fillRect(384,0,263,464)
 }
 const bold=(n:number)=>'700 '+n+'px BodyFace, sans-serif'
 const display=(n:number)=>n+'px DisplayFace, sans-serif'
 label('PICTORIAL SHOP',62,86,bold(34),gold,375)
 label('E-BBQ',54,246,display(175),cream,400)
 label('PARTY PASS',57,367,display(100),red,410)
 label('WELCOME 2027',63,427,bold(28),cream,395)
 box(0,464,1080,758,cream);box(0,464,1080,10,red)
 label('GUEST',64,546,bold(33),ink,290)
 label('ENTRY CONFIRMED',1016,546,bold(31),'#99401a',430,'right')
 const face='px BodyFace, Bangla, sans-serif'
 let size=90
 while(size>39){g.font='700 '+size+face;if(g.measureText(name).width<=950)break;size--}
 label(name,60,660,'700 '+size+face,ink,960)
 for(let x=30;x<1050;x+=32)box(x,712,16,4,'#bfae90')
 for(const x of [0,1080]){g.fillStyle=ink;g.beginPath();g.arc(x,714,27,0,2*Math.PI);g.fill()}
 label('31 DEC 2026  /  1 JAN 2027',62,799,display(52),ink,610)
 label('DHAKA TIME',1016,797,bold(32),'#99401a',305,'right')
 const events=['Entry closes & grilling begins','New Year fireworks','Plating begins','BBQ chicken & paratha served']
 events.forEach((event,i)=>{
  const y=888+i*85
  label(times[i],64,y,bold(41),'#a03c13',228)
  label(event,336,y,bold(40),ink,680)
 })
 box(0,1222,1080,188,red)
 label('INVITE YOUR FRIENDS',540,1289,bold(36),ink,960,'center')
 label(location.host,540,1371,display(70),ink,965,'center')
 return c.toDataURL('image/png')
}

function PartyPass({name,invite,share,close}:{name:string,invite:()=>void,share:string,close:()=>void}){
 const [src,setSrc]=useState(''),[failed,setFailed]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  let active=true
  dialog.current?.showModal()
  makePass(name).then(url=>{if(active)setSrc(url)}).catch(()=>{if(active)setFailed(true)})
  return ()=>{active=false}
 },[name])
 return <dialog ref={dialog} aria-labelledby="passTitle" onClose={close} style={{padding:'18px',maxHeight:'94dvh',overflowY:'auto'}}>
 <button className="close" aria-label="Close pass" onClick={()=>dialog.current?.close()}><X/></button>
 <h2 id="passTitle" style={{fontSize:'1.22rem',margin:'0 28px 14px 0'}}>You’ve got your BBQ pass!</h2>
 {src?<><img alt={'BBQ party pass for '+name+' with the full Dhaka schedule'} style={{display:'block',margin:'0 auto',width:'100%',maxHeight:'54dvh',objectFit:'contain'}} src={src}/>
 <a className="primary" style={{width:'100%',margin:'16px auto',padding:13}} download="E-BBQ-Party-Pass.png" href={src}><Download size={20}/>Download pass</a></>:<p role="status">{failed?'Your entry is saved. Reopen My BBQ pass to retry.':'Creating your pass…'}</p>}
 <button className="outline" style={{width:'100%',justifyContent:'center'}} onClick={invite}><Share2 size={18}/>{share||'Invite your friends'}</button>
 <p style={{fontSize:'0.86rem',textAlign:'center',margin:'12px 0 0'}}>Share the party link with friends. Keep your pass or save it by pressing and holding the image.</p>
 </dialog>
}

export default function Home(){
 const [showPass,setShowPass]=useState(false)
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
 modal.current?.close();setShowPass(true)
 }catch(e:any){setError(e.code==='permission-denied'?'Entry closed or blocked by Firestore rules.':'Unable to join. Check your connection and anonymous sign-in.')}finally{setBusy(false)}
 }
 async function invite(){
 const url=location.origin+'/'
 try{if(navigator.share)await navigator.share({title:'E-BBQ Party',text:open?'Join me at the Pictorial Shop E-BBQ! Register before 11 PM on 31 December 2026 (Dhaka time).':'Watch the Pictorial Shop E-BBQ and New Year celebration with me!',url})
 else{await navigator.clipboard.writeText(url);setShare('Link copied!');setTimeout(()=>setShare(''),2500)}}
 catch(e){if((e as Error).name!=='AbortError')window.prompt('Copy the party link',url)}
 }
 return <>
 <header><nav><a className="logo" href="#"><Flame fill="#ff6327" stroke="#ff6327" size={34}/>E-BBQ</a>
 <div className="links"><a href="#kitchen">Live kitchen</a><a href="#guests">Guest list</a><a href="#schedule">Schedule</a><a href="#gifts">Gifts</a></div>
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
 {me.name&&<button className="outline" style={{order:4,marginTop:16,width:'fit-content',color:'var(--gold)'}} onClick={()=>setShowPass(true)}><Ticket size={19}/>My BBQ pass</button>}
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
 <ShopGifts/>
 </main>
 {showPass&&me.name&&<PartyPass key={me.name} name={me.name} invite={invite} share={share} close={()=>setShowPass(false)}/>}
 <dialog ref={modal}><button className="close" aria-label="Close" onClick={()=>modal.current?.close()}><X/></button><h2>{me.name?'Edit your entry':'Join the E-BBQ'}</h2>
 {open?<form onSubmit={join}><label>Your name<input name="name" defaultValue={me.name} placeholder="Name or nickname" required maxLength={36}/></label><label>Location<input name="city" defaultValue={me.city} required maxLength={48} placeholder="City or town"/></label><p>Everyone can see your name and location on the guest list. Skip your street address.</p>{error&&<p role="alert">{error}</p>}<button className="primary" disabled={busy}>{busy?'Saving…':me.name?'Save changes':'Join the E-BBQ'}</button></form>:<p>Entry is closed.</p>}</dialog>
 {preview&&<dialog ref={el=>{if(el&&!el.open)el.showModal()}} onClose={()=>setPreview(false)}><button className="close" aria-label="Close" onClick={()=>setPreview(false)}><X/></button><h2>BBQ process</h2>{[0,1,2,5].map((i,j)=><div className="step" key={i}><img src={'/food'+j+'.webp'} alt=""/><div><strong>{phases[i]}</strong><p>{['Before 11 PM','11:00 PM','11:30 PM','12:20 AM'][j]}</p></div></div>)}</dialog>}
 {party&&<>{!paused&&<Fireworks/>}<button className="pause" onClick={()=>setPaused(!paused)}>{paused?'Play':'Pause'} fireworks</button></>}
 </>
}

createRoot(document.getElementById('root')!).render(<Home/>)

