const config={
  apiKey:'AIzaSyDfu8jLn4IfNQ2SOtixdsUduaL-KR-wTfY',
  authDomain:'e-bbq-b4357.firebaseapp.com',
  projectId:'e-bbq-b4357',
  storageBucket:'e-bbq-b4357.firebasestorage.app',
  messagingSenderId:'490750219164',
  appId:'1:490750219164:web:28deec6d1fbe04b0ca2e59'
}
const sdk=part=>import(/* @vite-ignore */ 'https://www.gstatic.com/firebasejs/13.5.1/firebase-'+part+'.js')
export async function connect(receive,failed){
 const [core,fs,authModule]=await Promise.all(['app','firestore','auth'].map(sdk))
 const app=core.initializeApp(config)
 const auth=authModule.getAuth(app), db=fs.getFirestore(app)
 await auth.authStateReady()
 const guests=fs.collection(db,'ebbq2027')
 const stop=fs.onSnapshot(fs.query(guests,fs.orderBy('updatedAt','desc')),{includeMetadataChanges:true},snap=>{
   if(snap.metadata.hasPendingWrites)return
   receive(snap.docs.map(d=>({id:d.id,name:d.data().name,city:d.data().city})),auth.currentUser?.uid)
 },failed)
 return {stop,async save(entry){
   const user=auth.currentUser || (await authModule.signInAnonymously(auth)).user
   await fs.setDoc(fs.doc(guests,user.uid),{...entry,updatedAt:fs.serverTimestamp()})
 }}
}
