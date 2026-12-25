// node render.mjs foto 1.5,4,12 hasil.jpg [n]   |  node render.mjs film keluaran.mp4 [dari sampai]
// Butuh: folder three & font di MODUL (env), playwright, ffmpeg.
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import {spawn} from 'child_process';
const req=createRequire('/opt/npm-tools/');let pw;try{pw=req('playwright');}catch{pw=createRequire(import.meta.url)('playwright');}
const D=path.dirname(new URL(import.meta.url).pathname),N=process.env.MODUL||path.join(D,'node_modules');const W=+(process.env.W||1280),H=+(process.env.H||720);
const F={'cor':'cormorant-garamond/files/cormorant-garamond-latin-500-normal','cori':'cormorant-garamond/files/cormorant-garamond-latin-500-italic','bar':'barlow/files/barlow-latin-500-normal'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];let p=u.startsWith('/n/')?path.join(N,u.slice(3)):u.startsWith('/f/')?path.join(N,'@fontsource',F[u.slice(3,-6)]+'.woff2'):path.join(D,u);try{const b=fs.readFileSync(p);r.setHeader('content-type',p.endsWith('js')?'text/javascript':p.endsWith('html')?'text/html':'application/octet-stream');r.end(b);}catch{r.statusCode=404;r.end();}}).listen(0);
const br=await pw.chromium.launch({args:[...(process.env.GL==='mesa'?['--use-gl=angle','--use-angle=gl-egl']:['--use-angle=swiftshader','--enable-unsafe-swiftshader']),'--ignore-gpu-blocklist','--disable-gpu-watchdog',...(process.env.ARG||'').split(' ').filter(Boolean)]});
const pg=await br.newPage();pg.setDefaultTimeout(0);pg.on('console',m=>{const t=m.text();if(!/GPU stall|GL Driver/.test(t))console.log('[hal]',t.slice(0,1500));});pg.on('pageerror',e=>{console.log('[galat]',e.message,e.stack);process.exit(1);});
await pg.goto(`http://localhost:${srv.address().port}/index.html?w=${W}&h=${H}`);await pg.waitForFunction('window.siap&&window.frame');
const grab=(T,n,o={})=>pg.evaluate(([T,n,o])=>{frame(T,{n,...o});return document.getElementById('o').toDataURL('image/jpeg',.96).split(',')[1];},[T,n,o]).then(s=>Buffer.from(s,'base64'));
const [m,a,b,c,d]=process.argv.slice(2);
if(m==='foto'){for(const T of a.split(',')){const t0=Date.now();const x=await grab(+T,c?+c:0,JSON.parse(process.env.O||'{}'));fs.writeFileSync(b.replace('%',(+T).toFixed(2)),x);console.log(T,Date.now()-t0,'ms');}}
else{const fr=Math.round((b?+b:0)*24),to=Math.round((c?+c:52.5)*24);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-c:v','libx264','-crf',process.env.CRF||'13','-preset','medium','-pix_fmt','yuv420p',a],{stdio:['pipe','inherit','inherit']});
  const t0=Date.now();for(let f=fr;f<to;f++){const x=await grab(f/24,d?+d:0);if(!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r));if(f%24===0)console.log(f,((Date.now()-t0)/(f-fr+1)|0)+' ms/frame');}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));}
await br.close();srv.close();
