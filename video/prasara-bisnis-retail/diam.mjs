// lembar kontak: node diam.mjs <nama> t t t...
import {bundle} from '@remotion/bundler';import {selectComposition,renderStill,openBrowser} from '@remotion/renderer';import fs from 'fs';import {execFileSync} from 'child_process';
const [n,...ts]=process.argv.slice(2);const B='/opt/pw-browsers/'+fs.readdirSync('/opt/pw-browsers').find(d=>/^chromium_headless_shell-/.test(d));const exe=execFileSync('find',[B,'-type','f','-name','*headless*shell*']).toString().trim().split('\n')[0];
const serveUrl=await bundle({entryPoint:process.cwd()+'/src/index.ts'});const o={browserExecutable:exe,chromiumOptions:{gl:'swangle'}};const br=await openBrowser('chrome',o);
const composition=await selectComposition({serveUrl,id:'PrasaraBisnisRetail',puppeteerInstance:br,...o});fs.rmSync('st/'+n,{recursive:true,force:true});fs.mkdirSync('st/'+n,{recursive:true});let i=0;const W=ts.map((t,k)=>[t,k]);
await Promise.all([0,1,2,3].map(async()=>{while(W.length){const [t,k]=W.shift();await renderStill({serveUrl,composition,frame:Math.round(t*30),output:`st/${n}/${String(k).padStart(2,'0')}.jpeg`,imageFormat:'jpeg',scale:.27,puppeteerInstance:br,...o,onBrowserLog:l=>l.type==='error'&&console.log(l.text.slice(0,300))})}}));
await br.close({silent:true});execFileSync('ffmpeg',['-v','error','-y','-i',`st/${n}/%02d.jpeg`,'-vf','tile=7x3:padding=4','-frames:v','1',`st/${n}.png`]);
