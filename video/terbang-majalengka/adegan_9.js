/* galeri: memeriksa model dari dekat (tidak masuk film) */
const GAL=()=>{const sc=new THREE.Scene();sc.add(terrain(()=>0,{R:200,n:60,p:1.5,col:()=>C('#8f8a7c')}));const L=[];for(let i=0;i<8;i++)L.push([D_.rumahRinci(i),-60+i*17,-14,0]);for(let i=0;i<6;i++)L.push([D_.rukoRinci(i),-50+i*20,-50,0]);
  [['#e9e8e3','mpv'],['#8a2a24','sedan'],['#d9b23c','angkot'],['#3c6ea2','truk'],['#c99a2a','bak']].forEach(([c,j],i)=>L.push([mobilGeo(c,j),-10+i*7.2,9,-.6]));L.push([motorGeo('#a83a30'),-15.5,9.5,-.6],[motorGeo('#2f5d8a','#c9c9c9',{bonceng:'#c98aa0'}),-18.5,9.5,-.6]);
  for(const [g,x,z,a] of L){const m=new THREE.Mesh(g,kotaMat());m.position.set(x,.02,z);m.rotation.y=a;sc.add(m);}const up=keramaian(sc,24,3,(r,i)=>({x:-12+i*1.05,z:15+(i%2),a:i%3?.3:2.6,v:i%4?.01:0}));
  const K={rumah:[-26,7,14,-26,2.4,-14],rumah2:[24,9,12,18,2.5,-14],ruko:[-30,5,-22,-26,4,-48],mobil:[5,3.2,20,4,.9,9],motor:[-17,1.6,13.5,-17,.9,9.5],orang:[-5,1.7,20.5,-5,1,15.5]};
  return{scene:sc,env:env({az:150,el:28}),shadow:{c:()=>V(...K[Q.get('g')].slice(3)),e0:26,e1:120},update:t=>up(t),camera:(t,c)=>{const k=K[Q.get('g')];c.position.set(k[0],k[1],k[2]);c.fov=46;c.lookAt(k[3],k[4],k[5]);}};};
