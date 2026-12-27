import React from 'react';
export type Cam={x:number;y:number;z:number;zoom:number;rx:number;ry:number;rz:number;gc:number};
export const CAM0:Cam={x:540,y:960,z:0,zoom:1,rx:0,ry:0,rz:0,gc:0};
export const P=1600;
/** Kamera 3D sejati: zoom = dolly menuju titik sasaran (x,y,z), jadi lapisan depan dan belakang bergeser berbeda. */
export const matriks=(c:Cam)=>`translateZ(${P-P/c.zoom}px) rotateX(${c.rx}deg) rotateY(${c.ry}deg) rotateZ(${c.rz}deg) translate3d(${-c.x}px,${-c.y}px,${-c.z}px)`;
/** skala layar sebuah bidang z saat kamera lurus */
export const skala=(c:Cam,z:number)=>P/Math.max(1,P/c.zoom-(z-c.z));
export const layar=(c:Cam,x:number,y:number,z:number)=>{const k=skala(c,z);return{x:540+(x-c.x)*k,y:960+(y-c.y)*k,k}};
export const CameraRig:React.FC<{cam:(t:number)=>Cam;t:number;children:React.ReactNode;id:string;blurMaks?:number}>=({cam,t,children,id,blurMaks=11})=>{
  const c=cam(t),b=cam(Math.max(0,t-1/30)),a=cam(t);const g=a.gc;
  const vx=Math.abs(c.x-b.x)*c.zoom+Math.abs(c.ry-b.ry)*7,vy=Math.abs(c.y-b.y)*c.zoom+Math.abs(c.rx-b.rx)*7,vz=Math.abs(c.zoom/b.zoom-1)*300;
  const bl=(v:number)=>Math.min(blurMaks,Math.max(0,v-26)*.13+Math.max(0,vz-16)*.09);const bx=bl(vx),by=bl(vy),kabur=bx>1||by>1;
  return <div style={{position:'absolute',inset:0,filter:kabur?`url(#k${id})`:undefined}}>
    {kabur&&<svg width="0" height="0" style={{position:'absolute'}}><filter id={'k'+id} x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation={`${bx.toFixed(1)} ${by.toFixed(1)}`} edgeMode="duplicate"/></filter></svg>}
    <div style={{position:'absolute',inset:0,perspective:P,perspectiveOrigin:'540px 960px',overflow:'hidden'}}>
      <div style={{position:'absolute',left:540+Math.sin(t*61)*g,top:960+Math.cos(t*73)*g,width:0,height:0,transformStyle:'preserve-3d',transform:matriks(c)}}>{children}</div>
    </div></div>};
/** Grup 3D */
export const G3:React.FC<{t?:string;o?:string;children?:React.ReactNode}>=({t,o,children})=><div style={{position:'absolute',left:0,top:0,width:0,height:0,transformStyle:'preserve-3d',transform:t,transformOrigin:o}}>{children}</div>;
/** Bidang datar di ruang 3D; pojok kiri-atas di (x,y,z) */
export const Bidang:React.FC<{x:number;y:number;z?:number;w:number;h:number;t?:string;o?:string;s?:React.CSSProperties;children?:React.ReactNode}>=({x,y,z=0,w,h,t='',o,s,children})=>
  <div style={{position:'absolute',left:0,top:0,width:w,height:h,transformOrigin:o||'50% 50%',transform:`translate3d(${x}px,${y}px,${z}px) ${t}`,...s}}>{children}</div>;
/** Balok: muka depan di zf, bisa dipijak di sisi atas */
export const Balok:React.FC<{x:number;y:number;w:number;h:number;zf:number;d:number;atas:string;muka:React.CSSProperties;r?:number;bawah?:string;children?:React.ReactNode}>=({x,y,w,h,zf,d,atas,muka,r=0,bawah,children})=><>
  <Bidang x={x} y={y} z={zf-d} w={w} h={d} t="rotateX(90deg)" o="0 0" s={{background:atas,borderRadius:r}}/>
  {bawah&&<Bidang x={x} y={y+h} z={zf-d} w={w} h={d} t="rotateX(90deg)" o="0 0" s={{background:bawah,borderRadius:r}}/>}
  <Bidang x={x} y={y} z={zf} w={w} h={h} s={muka}>{children}</Bidang></>;
/** Bayangan kontak yang rebah di lantai, mengecil saat karakter naik */
export const Bayang:React.FC<{x:number;y:number;z:number;naik:number;w?:number;o?:number}>=({x,y,z,naik,w=230,o=.42})=>{const k=1/(1+Math.max(0,naik)/190);return <Bidang x={x-w*k/2} y={y-1.5} z={z-w*.26*k} w={w*k} h={w*.52*k} t="rotateX(90deg)" o="0 0" s={{background:`radial-gradient(closest-side,rgba(4,32,24,${o*k}),rgba(4,32,24,${o*k*.55}) 45%,transparent)`}}/>};
