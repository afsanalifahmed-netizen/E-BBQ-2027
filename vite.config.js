// E-BBQ: build from the 22 files uploaded together in the repository root.
import {copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'

const root = process.cwd()
function stage(folder, files) {
  mkdirSync(join(root, folder), {recursive:true})
  for (const file of files) {
    const src = join(root, file)
    if (existsSync(src)) copyFileSync(src, join(root, folder, file))
  }
}
if (existsSync(join(root,'page.tsx'))) {
  stage('public', ['chef.webp','food0.webp','food1.webp','food2.webp','food3.webp',
    'bangla.ttf','body.ttf','bold.ttf','display.ttf','rooftop.mp3',
    'noto-license.txt','barlow-condensed.txt','dm-sans.txt'])
  stage('app', ['firebase.js','globals.css'])
  // A flat upload has no api/ directory. Use the server's HTTP Date header.
  // Firestore independently enforces the registration cutoff using request.time.
  const source = readFileSync(join(root,'page.tsx'),'utf8')
  const fixed = source.replace("fetch('/api/event',{cache:'no-store'})",
    "fetch('/index.html?clock='+t,{method:'HEAD',cache:'no-store'})")
    .replace("const {now}=await response.json()",
      "const now=Date.parse(response.headers.get('date')||'')+500; if(!Number.isFinite(now))return")
  writeFileSync(join(root,'app','page.tsx'), fixed)
}
export default {}
