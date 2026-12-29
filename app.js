const $=id=>document.getElementById(id);
function showStartupError(message){
 $('res').textContent=message;
 for(const id of ['go','again','opt','dodge'])$(id).disabled=true;
}
if(typeof THREE==='undefined'){
 showStartupError('The 3D library did not load. Connect to the internet and reload this file in your browser.');
 throw new Error('Three.js did not load from cdnjs.');
}
const compass=[],T=THREE,H=26;
let R;
try{R=new T.WebGLRenderer({antialias:true})}
catch(error){showStartupError('This simulator needs WebGL. Enable hardware acceleration in your browser and reload.');throw error}
document.body.prepend(R.domElement);
const S=new T.Scene();S.background=new T.Color(0x070914);
const C=new T.PerspectiveCamera(55,1,.1,500);
function size(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}
addEventListener('resize',size);size();
S.add(new T.HemisphereLight(0x99aaff,0x221133,1));
const mat=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,side:T.DoubleSide,depthWrite:o>=1});
function mesh(g,m,x=0,y=0,z=0,p=S){const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o}
const flat=(o,y)=>{o.rotation.x=-Math.PI/2;o.position.y=y;return o};
flat(mesh(new T.PlaneGeometry(2*H,2*H),mat(0x151a33)),0);
const grid=new T.GridHelper(2*H,10,0x343c70,0x252b52);grid.position.y=.01;S.add(grid);
for(const[x,z,w,d]of[[0,-H,2*H,.3],[0,H,2*H,.3],[-H,0,.3,2*H],[H,0,.3,2*H]])mesh(new T.BoxGeometry(w,.5,d),mat(0xd04cff),x,.25,z);
for(const[t,x,z]of[['N',0,-H-3],['E',H+3,0],['S',0,H+3],['W',-H-3,0]]){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.font='bold 48px sans-serif';g.textAlign='center';g.fillText(t,32,50);
 const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.position.set(x,2,z);s.scale.set(3,3,1);S.add(s);compass.push(s)}
function hero(color){const g=new T.Group();S.add(g);
 mesh(new T.CylinderGeometry(.35,.55,1.4,10),new T.MeshLambertMaterial({color}),0,.9,0,g);
 mesh(new T.SphereGeometry(.35,12,10),new T.MeshLambertMaterial({color:0xffd9b8}),0,1.9,0,g);
 mesh(new T.BoxGeometry(.12,.12,1.3),mat(0xbbeeff),.55,1,-.3,g);return g}
const P=hero(0x33d6ff);flat(mesh(new T.RingGeometry(.7,.85,32),mat(0x7dffb0),0,0,0,P),.06);
const allBots=[...Array(9)].map(()=>hero(0x666f99));let bots=allBots.slice(0,5),chaos=false;
const PN=['Floor Kisser','RMT Omegawhale','Toxic Cleric','Negative Kina Enjoyer','Fart Smeller','F2P Peasant','Pay2Win Templar','Lag Enjoyer','Cooldown Forgetter'];
const CHAT=['gg','lag','who has res?','healer diff','wipe incoming','my ping is 400','brb afk','nice dodge','was that the mech?','git gud','LFG?','ez','dps check?','pls carry','rip','buff me pls','cat on keyboard','why am I dead','gg go next','nerf this boss','omg lag','sorry my bad','link gear?','potion pls'];
function mkSprite(w,h){const c=document.createElement('canvas');c.width=384;c.height=64;const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(w,h,1);s.renderOrder=10;return s}
function drawLab(s,name,pct,col){const c=s.material.map.image,g=c.getContext('2d');g.clearRect(0,0,384,64);g.font='bold 24px sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#000';g.fillStyle=col;g.strokeText(name,192,26);g.fillText(name,192,26);g.fillStyle='#000c';g.fillRect(62,36,260,16);g.fillStyle='#3ddc5a';g.fillRect(64,38,256*pct,12);s.material.map.needsUpdate=true}
function say(b){const u=b.userData,c=u.chat.material.map.image,g=c.getContext('2d');g.clearRect(0,0,384,64);g.fillStyle='#fffffff0';g.beginPath();(g.roundRect||g.rect).call(g,8,6,368,44,14);g.fill();g.fillStyle='#111';g.font='bold 24px sans-serif';g.textAlign='center';g.fillText(CHAT[Math.random()*CHAT.length|0],192,38);u.chat.material.map.needsUpdate=true;u.chat.visible=true;u.bt=2.5+Math.random()*1.5}
function die(b){const u=b.userData;if(u.dead)return;u.dead=true;u.r=null;u.parts.forEach(m=>m.visible=false);u.lab.visible=u.chat.visible=false;u.oval.material.color.set(Math.random()<.5?0x000000:0xffffff);u.oval.visible=true;b.scale.y=1}
allBots.forEach((b,i)=>{const u=b.userData;u.parts=b.children.slice();u.lab=mkSprite(7,1.17);u.lab.position.y=3.4;u.lab.visible=false;b.add(u.lab);u.chat=mkSprite(7.5,1.25);u.chat.position.y=4.8;u.chat.renderOrder=11;u.chat.visible=false;b.add(u.chat);u.oval=mesh(new T.SphereGeometry(1,24,16),new T.MeshStandardMaterial({color:0,roughness:.35,metalness:.1}),0,1.5,0,b);u.oval.scale.set(.85,1.5,.85);u.oval.visible=false;b.visible=i<5});
const PL=mkSprite(7,1.17);PL.position.y=3.4;PL.visible=false;P.add(PL);drawLab(PL,'Gigawhale',1,'#7fe9ff');

/* Dragon on a golden disc beyond the south edge, facing the arena */
const DZ=H+14,dm=new T.MeshLambertMaterial({color:0x2b2150,side:T.DoubleSide}),dm2=new T.MeshLambertMaterial({color:0x4a3a86,side:T.DoubleSide});
flat(mesh(new T.CircleGeometry(13,48),mat(0x14102a),0,0,DZ),-.6);
flat(mesh(new T.RingGeometry(12,13.2,48),mat(0xe0a83a),0,0,DZ),-.5);flat(mesh(new T.RingGeometry(7,7.4,48),mat(0xb8862c),0,0,DZ),-.5);
const dragon=new T.Group(),wingG=[];dragon.position.set(0,0,DZ);dragon.scale.setScalar(1.3);S.add(dragon);
mesh(new T.SphereGeometry(1,16,12),dm,0,5,0,dragon).scale.set(3,2.6,5);
mesh(new T.CylinderGeometry(.9,1.5,6,10),dm,0,8.5,-4.5,dragon).rotation.x=-.5;
mesh(new T.BoxGeometry(1.8,1.4,3.4),dm2,0,11.8,-6.8,dragon);
mesh(new T.BoxGeometry(1.5,.5,2.6),dm,0,10.9,-6.6,dragon);
for(const s of[-1,1]){mesh(new T.ConeGeometry(.35,3,8),dm2,s*.7,13,-5.4,dragon).rotation.x=.8;
 mesh(new T.SphereGeometry(.28,8,8),mat(0xff7a1a),s*.65,12.2,-8.3,dragon);
 for(const z of[-.2,.5])mesh(new T.CylinderGeometry(.45,.35,4.5,8),dm,s*1.8,2.2,z*5,dragon);
 const w=new T.Group();w.position.set(s*2.2,7.5,-1);dragon.add(w);wingG.push([w,s]);
 const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(6,7);sh.lineTo(12,3);sh.lineTo(14,-3);sh.lineTo(8,-1);sh.lineTo(5,-5);sh.lineTo(0,-3);
 const m=new T.Mesh(new T.ShapeGeometry(sh),dm2);m.rotation.x=-Math.PI/2;m.scale.x=s;w.add(m)}
for(let i=0;i<7;i++)mesh(new T.SphereGeometry(1.4-.17*i,10,8),dm,0,3.8-.1*i,5.5+i*2.4,dragon);
const pl=new T.PointLight(0xa66bff,1.2,70);pl.position.set(0,12,H+4);S.add(pl);

/* Directions and arena geometry from the original practice simulator. */
const LINES=[{n:'West to East',d:[1,0]},{n:'Southwest to Northeast',d:[1,-1]},{n:'North to South',d:[0,1]},{n:'Southeast to Northwest',d:[1,1]},{n:'East to West',d:[-1,0]},{n:'Northeast to Southwest',d:[-1,1]},{n:'South to North',d:[0,-1]},{n:'Northwest to Southeast',d:[-1,-1]}];
const WALLS=[{n:'North',d:[0,1]},{n:'East',d:[-1,0]},{n:'West',d:[1,0]},{n:'South',d:[0,-1]},{n:'North',d:[0,1]},{n:'East',d:[-1,0]},{n:'West',d:[1,0]},{n:'South',d:[0,-1]}];
const GAP=4.5,HW=2.3,PR=3,FUSE=.4;
let K=1,ult=false,waves=[],boundaries=[],boundaryIndex=0,endAt=0;
let clockStart=0,pausedAt=null,dodgeEnd=-Infinity;

// Source: https://www.youtube.com/shorts/dCY5Ygwkrj8
// Original 30 fps video frames, zero-based. The first warning is already underway at frame 0.
// Orange on, orange off, electrical strike, pillars, outside blast, base flare.
// null = already orange on frame 0, or the edge is out of view.
const VIDEO_FRAMES=[
 [null,  8, 19,  53, 67,102],
 [ 108,127,138,null,186,221],
 [ 226,245,256,null,304,339],
 [ 344,364,375, 408,423,457]
];
const FPS=30;
// Add 11 frames after the countdown to give wave 1 the same 19 orange frames
// as waves 2 and 3. The missing start is estimated. Shift all recorded cues together.
const LEAD_FRAMES=11;
function videoWave(row){
 const [on,off,strike,show,blast,flare]=row.map(f=>f===null?null:f+LEAD_FRAMES);
 // The two hidden pillar reveals use the 15-frame lead visible in wave 4.
 const warn=(on??0)/FPS;
 const move=(flare+4)/FPS;
 // The video shows effects, not server collision windows. Keep the trainer's
 // 150 ms strike, 400 ms puddle fuse and 2.2 s sweep. Motion onset is estimated.
 return {warn,fillStart:warn,off:off/FPS,strike:strike/FPS,enter:strike/FPS+.15,
  follow:strike/FPS+.45,blast:blast/FPS,endFx:(blast+31)/FPS,
  show:(show??(blast-15))/FPS,flare:flare/FPS,move,end:move+2.2};
}
function ultimateWave(_,i){
 // Separate eight-wave challenge. Preserve its existing cadence and travel time.
 const warn=i*1.95,move=1.95+i*1.2;
 return {warn,fillStart:warn,off:warn+.4,strike:warn+.4,enter:warn+.475,
  follow:warn+.625,blast:warn+1.25,endFx:warn+1.35,
  show:1.1+i*1.2,flare:move,move,end:move+2.6};
}
function buildSchedule(){
 waves=ult?LINES.map(ultimateWave):VIDEO_FRAMES.map(videoWave);
 const edges=[0];
 for(const w of waves){
  w.burst=w.blast+FUSE;
  w.clear=w.burst+.08;
  edges.push(w.warn,w.off,w.strike,w.enter,w.follow,w.blast,w.endFx,
             w.show,w.flare,w.move,w.end,w.burst,w.clear);
 }
 endAt=ult?waves[waves.length-1].blast+2.4:Math.max(...edges)+.2;
 edges.push(endAt);
 boundaries=[...new Set(edges)].sort((a,b)=>a-b);
 boundaryIndex=0;
}
function sweep(w,u,al,p){const d=w.d,pa=d[0]?p.x*d[0]:p.z*d[1],pl=d[0]?p.z:p.x,pv=w.pv==null?al:w.pv,lo=Math.min(pv,al),hi=Math.max(pv,al);return Math.hypot(pa-Math.max(lo,Math.min(hi,pa)),pl-u)}
const fol=[...Array(10)].map(()=>{const g=new T.Group();S.add(g);flat(mesh(new T.RingGeometry(PR-.2,PR,40),mat(0xff9a3a,.85),0,0,0,g),.11);flat(mesh(new T.CircleGeometry(PR,40),mat(0xff8a2a,.16),0,0,0,g),.105);g.userData.inn=flat(mesh(new T.CircleGeometry(PR,40),mat(0xffa040,.55),0,0,0,g),.115);g.visible=false;return g});
const lineM=mat(0x8a2be2,.6),line=flat(mesh(new T.PlaneGeometry(90,2*HW),lineM),.04);line.visible=false;
const lineIn=mesh(new T.PlaneGeometry(90,2*HW),mat(0xffb347,.8),0,0,.01,line);
const blast=new T.Group(),blastM=mat(0x49b6ff,.6);S.add(blast);blast.visible=false;R.localClippingEnabled=true;
blastM.clippingPlanes=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,z])=>new T.Plane(new T.Vector3(x,0,z),H));
for(const k of[-1,1])flat(mesh(new T.PlaneGeometry(90,40),blastM,0,0,k*(HW+20),blast),.08);
const walls=WALLS.map(w=>{const g=new T.Group();S.add(g);g.visible=false;return{...w,g,beams:[]}});
let hints=true,hard=false,t=0,run=false,speed=1,hits=[],puddles=[],seen={},yaw=0,pitch=.75,dist=24,roll=0,rd=[0,-1],flash=0,keys={};
function resetBots(){chaos=$('chaos').checked;bots=allBots.slice(0,chaos?9:5);const nm=PN.slice().sort(()=>Math.random()-.5);
 allBots.forEach((b,i)=>{const u=b.userData;b.visible=bots.includes(b);b.scale.y=1;u.r=null;u.dead=false;u.dieAt=u.doom=0;u.cd=2+Math.random()*4;u.bt=0;u.w=null;u.parts.forEach(m=>m.visible=true);u.oval.visible=false;u.chat.visible=false;u.lab.visible=chaos;drawLab(u.lab,nm[i],.55+Math.random()*.45,'#ffe9a8')});
 bots.forEach((b,i)=>b.position.set(chaos?-14+i*3.5:-8+i*4,0,i%2?5:-5));PL.visible=chaos}
function hit(id,why){if(!run||seen[id]||roll>0)return;seen[id]=1;hits.push(why);flash=1.2;$('msg').textContent='HIT: '+why;
 if(hard){run=false;if(document.pointerLockElement)document.exitPointerLock();$('res').textContent='You died at '+Math.max(0,t).toFixed(3)+'s: '+why+'.';$('go').textContent='Try again';$('menu').hidden=false}}
function addPuddle(x,z,i,wave){const m=flat(mesh(new T.CircleGeometry(PR,32),mat(0xff8a2a,.22),x,0,z),.1+puddles.length*.001);mesh(new T.RingGeometry(PR-.2,PR,40),mat(0xff9a3a,.85),0,0,.01,m);const inn=mesh(new T.CircleGeometry(PR,32),mat(0xffa040,.6),0,0,.02,m);puddles.push({x,z,m,inn,born:wave.blast,burst:wave.burst,clear:wave.clear,id:'p'+i+'-'+puddles.length})}
function discard(obj){
 // Dynamic meshes belong to only one run.
 for(const child of obj.children)discard(child);
 if(obj.geometry)obj.geometry.dispose();
 if(obj.material)obj.material.dispose();
}
function start(){
 hints=$('hints').checked;compass.forEach(s=>s.visible=hints);
 hard=$('mode').value==='h';
 const sv=$('spd').value;
 ult=sv==='u';speed=ult?1:Number(sv);K=ult ? .5 : 1;
 buildSchedule();
 t=-3;hits=[];seen={};roll=flash=0;dodgeEnd=-Infinity;
 keys={};yaw=0;pitch=.75;rd=[0,-1];P.rotation.y=0;P.scale.y=1;
 line.visible=lineIn.visible=blast.visible=false;
 fol.forEach(g=>g.visible=false);
 puddles.forEach(p=>{S.remove(p.m);discard(p.m)});puddles=[];
 P.position.set(0,0,8);resetBots();
 walls.forEach(w=>{w.g.visible=false;w.pv=null;w.beams.forEach(b=>{w.g.remove(b);discard(b)});w.beams=[];
  for(let u=-H+1+Math.random()*(GAP-1);u<H;u+=GAP){const b=new T.Group();w.g.add(b);
   mesh(new T.CylinderGeometry(.22,.22,14,8),mat(0xe9d5ff),0,7,0,b);
   mesh(new T.CylinderGeometry(.6,.6,14,10,1,true),mat(0xa64bff,.3),0,7,0,b);
   b.userData.foot=flat(mesh(new T.CircleGeometry(.75,20),mat(0xc77dff,.7),0,0,0,b),.12);
   b.userData.u=u;w.beams.push(b)}});
 $('menu').hidden=$('binds').hidden=true;wait=null;
 $('msg').textContent='Starting in 3';$('msg').hidden=false;
 if(document.activeElement)document.activeElement.blur();window.focus();
 clockStart=performance.now();pausedAt=document.hidden?clockStart:null;run=true;
}
$('go').onclick=$('again').onclick=()=>{start();lock()};
$('mn').onclick=()=>{run=false;$('binds').hidden=true;$('msg').hidden=true;if(document.pointerLockElement)document.exitPointerLock();$('go').textContent='Start';$('menu').hidden=false};
function dodge(){
 advanceTo(performance.now());
 if(!run||pausedAt!==null||roll>0)return;
 const f=Number(!!keys[B.up])-Number(!!keys[B.down]),r=Number(!!keys[B.right])-Number(!!keys[B.left]);
 const len=Math.hypot(f,r);
 if(len)rd=[(-Math.sin(yaw)*f+Math.cos(yaw)*r)/len,(-Math.cos(yaw)*f-Math.sin(yaw)*r)/len];
 else rd=[Math.sin(P.rotation.y),Math.cos(P.rotation.y)];
 roll=.28;dodgeEnd=t+roll*speed;
}
function lock(){try{const p=R.domElement.requestPointerLock();if(p)p.catch(()=>{})}catch(e){}}
$('dodge').onpointerdown=e=>{e.preventDefault();dodge()};
const NAMES={up:'Forward',down:'Back',left:'Left',right:'Right',dodge:'Dodge',restart:'Restart',menu:'Menu'},DEF={up:'KeyW',down:'KeyS',left:'KeyA',right:'KeyD',dodge:'ShiftLeft',restart:'KeyR',menu:'KeyM'};
let B={...DEF},wait=null,lk='none yet';try{const saved=JSON.parse(localStorage.getItem('binds'));for(const a in DEF)if(typeof saved[a]=='string'&&saved[a])B[a]=saved[a]}catch(e){}
const label=c=>({'Mouse0':'Left click','Mouse1':'Middle click','Mouse2':'Right click',ShiftLeft:'Left Shift',ShiftRight:'Right Shift'}[c]||c.replace(/^Key|^Digit/,'').replace(/^Mouse/,'Mouse '));
function draw(){
 const dodgeName=label(B.dodge);
 $('again').textContent='Restart ('+label(B.restart)+')';
 $('mn').textContent='Menu ('+label(B.menu)+')';
 $('dodgeLabel').textContent=dodgeName;
 const help=$('keyHelp');
 if(help){
  const move=['up','left','down','right'].map(a=>label(B[a]));
  help.textContent=(move.join('')==='WASD'?'WASD':move.join(' / '))+' move · '+dodgeName+' dodge · '+label(B.restart)+' restart · '+label(B.menu)+' menu';
 }
 $('binds').innerHTML='<b>Key binds</b><br>'+Object.keys(NAMES).map(a=>'<p>'+NAMES[a]+' <button data-a="'+a+'">'+(wait===a?'Press a key…':label(B[a]))+'</button></p>').join('')+'<p style="font-size:12px;opacity:.7">Last key seen: '+lk+'</p><button data-a="reset">Reset</button> <button data-a="close">Done</button>';
}
function save(){try{localStorage.setItem('binds',JSON.stringify(B))}catch(e){}}
function assign(code){
 if(code&&code!=='Escape'){
  for(const a in B)if(B[a]===code)B[a]=B[wait];
  B[wait]=code;save();
 }
 wait=null;keys={};draw();
}
draw();
$('opt').onclick=()=>{$('binds').hidden=false;syncPause();wait=null;draw();if(document.pointerLockElement)document.exitPointerLock()};
$('binds').onclick=e=>{const a=e.target.dataset.a;if(!a)return;e.target.blur();
 if(a=='close'){$('binds').hidden=true;wait=null;keys={};syncPause();return}
 if(a=='reset'){B={...DEF};save();wait=null}else wait=a;draw()};
function press(c){advanceTo(performance.now());keys[c]=1;if(c==B.dodge)dodge();if(c==B.restart){start();lock()}if(c==B.menu)$('mn').onclick()}
addEventListener('keydown',e=>{lk=e.code+' / '+e.key;if(!$('binds').hidden&&!wait)draw();if(e.ctrlKey&&!/Control/.test(e.code)||e.metaKey)return;
 if(wait){e.preventDefault();e.stopPropagation();return assign(e.code||e.key)}
 if(!$('binds').hidden||(!run&&e.target?.tagName==='SELECT'))return;
 const code=e.code||e.key;
 if(Object.values(B).includes(code)){e.preventDefault();if(!e.repeat)press(code)}},true);
addEventListener('keyup',e=>{advanceTo(performance.now());keys[e.code||e.key]=0;if(run&&e.code==='Space')e.preventDefault()},true);
addEventListener('mousedown',e=>{const c='Mouse'+e.button;
 if(wait){e.preventDefault();e.stopPropagation();return assign(c)}
 if($('binds').hidden&&e.target==R.domElement&&Object.values(B).includes(c)){e.preventDefault();press(c)}});
addEventListener('mouseup',e=>{advanceTo(performance.now());keys['Mouse'+e.button]=0});
addEventListener('blur',()=>{advanceTo(performance.now());keys={}});
let drag=false;
R.domElement.onpointerdown=e=>{if(wait||e.button)return;drag=true;if(e.pointerType=='mouse')lock()};
addEventListener('pointerup',()=>drag=false);addEventListener('contextmenu',e=>e.preventDefault());
let last=null;
addEventListener('pointermove',e=>{const locked=document.pointerLockElement;
 const dx=locked?e.movementX:last?e.clientX-last[0]:0,dy=locked?e.movementY:last?e.clientY-last[1]:0;last=[e.clientX,e.clientY];
 if(locked||drag){yaw-=dx*.004;pitch=Math.min(1.35,Math.max(.3,pitch+dy*.003))}});
addEventListener('pointerdown',e=>last=[e.clientX,e.clientY]);
addEventListener('wheel',e=>dist=Math.min(40,Math.max(10,dist+e.deltaY*.02)));

function step(next){
 const dt=next-t,rolling=roll>0;
 t=next;roll=Math.max(0,(dodgeEnd-t)/speed);
 flash-=dt;
 const f=(keys[B.up]?1:0)-(keys[B.down]?1:0),r=(keys[B.right]?1:0)-(keys[B.left]?1:0);
 let mx=-Math.sin(yaw)*f+Math.cos(yaw)*r,mz=-Math.cos(yaw)*f-Math.sin(yaw)*r;const l=Math.hypot(mx,mz);
 if(l){mx/=l;mz/=l;P.rotation.y=Math.atan2(-mx,-mz)}
 const v=rolling?27:l?9:0,d=rolling?rd:[mx,mz],p=P.position;
 p.x=Math.max(-H+.5,Math.min(H-.5,p.x+d[0]*v*dt));p.z=Math.max(-H+.5,Math.min(H-.5,p.z+d[1]*v*dt));
 P.scale.y=roll>0?.55:1;
 bots.forEach(b=>{const r=b.userData.r;b.scale.y=1;if(b.userData.dead||!r||t<r.t0)return;r.e+=dt;b.scale.y=.55;b.rotation.y=Math.atan2(-r.d[0],-r.d[1]);const q=b.position;
  q.x=Math.max(-H+.5,Math.min(H-.5,q.x+r.d[0]*27*dt));q.z=Math.max(-H+.5,Math.min(H-.5,q.z+r.d[1]*27*dt));if(r.e>=.28)b.userData.r=null});
 line.visible=lineIn.visible=blast.visible=false;
 let fo=false,fs=0,call=t<0?'Starting in '+Math.ceil(-t):'';
 waves.forEach((w,i)=>{
  if(t<w.warn||t>=w.endFx||!run)return;
  const L=LINES[i],a=Math.atan2(-L.d[1],L.d[0]),n=Math.hypot(...L.d);
  const inside=Math.abs(p.x*L.d[1]-p.z*L.d[0])/n<HW;
  if(t>=w.blast){
   // Render the afterglow independently of the single pulse damage check.
   const age=t-w.blast,life=w.endFx-w.blast;
   blast.visible=true;blast.rotation.y=a;
   blastM.color.set(!ult&&age<.067?0xe2f9ff:0x49b6ff);
   blastM.opacity=ult ? .75*(1-age/life):.68*Math.max(0,1-age/.2)+.16*Math.max(0,1-age/life);
   if(t<w.burst)call='DODGE OUT';
   if(seen['drop'+i])return;
   seen['drop'+i]=1;
   if(!inside)hit('b'+i,'outside the line when it pulsed');
   if(!run)return;
   addPuddle(p.x,p.z,i,w);
   bots.forEach(b=>{
    const u=b.userData;if(u.dead)return;
    if(u.doom){u.doom=0;die(b);return}
    addPuddle(b.position.x,b.position.z,i,w);
    if(chaos&&Math.random()<.02){u.dieAt=w.burst+.02;return}
    const nx=-L.d[1]/n,nz=L.d[0]/n,o=b.position.x*nx+b.position.z*nz;
    const side=Math.abs(o)>.5?Math.sign(o):(Math.random()<.5?1:-1);
    u.r={t0:w.blast+(.08+Math.random()*.15)*K,d:[nx*side,nz*side],e:0};
   });
   return;
  }
  const orange=t<w.off,live=t>=w.strike,canEnter=t>=w.enter;
  line.rotation.z=a;line.visible=orange||live;lineIn.visible=orange;
  // The floor is dark for 11 frames. The strike is still coming.
  if(orange){
   const fill=(t-w.fillStart)/(w.off-w.fillStart);
   lineIn.scale.y=Math.max(.02,fill);lineM.color.set(0xff8a1a);lineM.opacity=.3+.32*fill;
  }else if(live){
   lineM.color.set(canEnter?0x9b4dff:0xc4f3ff);lineM.opacity=canEnter ? .55 : .94;
   if(!canEnter&&inside)hit('s'+i,'entered before the line strike finished');
  }
  call=canEnter?'GET IN · dodge on the pulse':L.n+': WAIT';
  if(t>=w.follow){fo=true;fs=(t-w.follow)/(w.blast-w.follow)}
  if(chaos&&t>=w.strike+.2*K&&!seen['f'+i]){
   seen['f'+i]=1;bots.forEach(b=>{if(!b.userData.dead&&Math.random()<.015)b.userData.doom=1});
  }
  bots.forEach((b,k)=>{
   const u=b.userData;if(u.dead||chaos&&t<w.strike-.2*K)return;
   const along=(b.position.x*L.d[0]+b.position.z*L.d[1])/n;
   const slot=(k-(bots.length-1)/2)*(chaos?3:3.5),off=u.doom?10:canEnter?0:4,m=canEnter?slot:along;
   const tx=m*L.d[0]/n-L.d[1]/n*off,tz=m*L.d[1]/n+L.d[0]/n*off;
   const lf=Math.min(1,6*dt/K);b.position.x+=(tx-b.position.x)*lf;b.position.z+=(tz-b.position.z)*lf;
  });
 });
 if(!run){$('msg').hidden=true;return}
 bots.forEach(b=>{const u=b.userData;if(u.dead)return;if(u.dieAt&&t>=u.dieAt){u.dieAt=0;die(b);return}
  if(chaos){u.cd-=dt;u.bt-=dt;if(u.cd<=0){u.cd=3+Math.random()*7;say(b)}if(u.bt<=0)u.chat.visible=false;
   if(!fo&&!u.r){const q=b.position;if(!u.w||u.w.t<=0||Math.hypot(u.w.x-q.x,u.w.z-q.z)<.5)u.w={x:Math.max(-H+2,Math.min(H-2,q.x+(Math.random()-.5)*16)),z:Math.max(-H+2,Math.min(H-2,q.z+(Math.random()-.5)*16)),t:.6+Math.random()};u.w.t-=dt;
    const dx=u.w.x-q.x,dz=u.w.z-q.z,d=Math.hypot(dx,dz)||1,v=Math.min(7*dt,d);q.x+=dx/d*v;q.z+=dz/d*v;b.rotation.y=Math.atan2(-dx,-dz)}}});
 fol.forEach((g,k)=>{const o=k?bots[k-1]:P;g.visible=fo&&!!o&&(k===0||!o.userData.dead);if(o)g.position.set(o.position.x,0,o.position.z);g.userData.inn.scale.setScalar((.75+1.25*fs)/2.4)});
 puddles.forEach(q=>{
  const age=t-q.born;
  q.m.visible=t<q.clear;
  q.inn.scale.setScalar(.833+.167*Math.min(1,age/FUSE));
  if(t<q.burst||q.d)return;
  q.d=1;q.m.material.color.set(0xb026ff);q.m.material.opacity=.8;q.inn.material.color.set(0xe09bff);
  if(Math.hypot(p.x-q.x,p.z-q.z)<PR)hit(q.id.split('-')[0],'caught in a puddle');
 });
 waves.forEach((wave,i)=>{
  const w=walls[i];w.g.visible=t>=wave.show&&t<=wave.end;
  if(!w.g.visible)return;
  const moving=t>=wave.move,charged=t>=wave.flare;
  const along=-H+2*H*Math.max(0,t-wave.move)/(wave.end-wave.move);
  const light=charged?Math.max(0,1-(t-wave.flare)/.24):0;
  w.beams.forEach(b=>{
   const {u,foot}=b.userData;
   const x=w.d[0]*along+Math.abs(w.d[1])*u,z=w.d[1]*along+Math.abs(w.d[0])*u;
   b.position.set(x,0,z);b.scale.set(charged?1:.4,1,charged?1:.4);
   foot.scale.setScalar(1+.75*light);foot.material.color.set(light>0?0xfaf2ff:0xc77dff);
   if(moving&&sweep(w,u,along,p)<1.3)hit('w'+i,w.n+' lasers');
  });
  w.pv=along;
  if(chaos&&moving&&!seen['lw'+i]){
   seen['lw'+i]=1;const living=bots.filter(b=>!b.userData.dead);
   if(living.length&&Math.random()<.2)living[Math.random()*living.length|0].userData.dieAt=t+.4+Math.random()*1.5;
  }
 });
 if(!run){$('msg').hidden=true;return}
 if(flash<=0){
  const label=hints||t<0?call:'';
  if($('msg').textContent!==label)$('msg').textContent=label;
 }
 $('msg').hidden=!$('msg').textContent;
 if(t>=endAt){run=false;$('msg').hidden=true;if(document.pointerLockElement)document.exitPointerLock();
  $('res').textContent=hits.length?'Hit '+hits.length+' time(s): '+hits.join('; '):'Clean run! No hits.';$('go').textContent='Try again';$('menu').hidden=false}
}
// Use one monotonic clock. Small integration steps keep collision sweeps stable.
// Split at the exact event time even if a display frame spans several events.
function advanceTo(now){
 if(!run||pausedAt!==null)return;
 const target=Math.min(endAt,(now-clockStart)*speed/1000-3);
 const EPS=1e-9;
 while(run&&target>t){
  let next=Math.min(target,t+1/120);
  const boundary=boundaries[boundaryIndex];
  if(boundary<=next+EPS)next=boundary;
  if(dodgeEnd>t&&dodgeEnd<next)next=dodgeEnd;
  if(next===boundary)boundaryIndex++;
  step(next);
 }
}
function syncPause(){
 const now=performance.now();
 if(document.hidden||!$('binds').hidden){
  if(pausedAt===null){advanceTo(now);pausedAt=now;keys={}}
 }else if(pausedAt!==null){
  clockStart+=now-pausedAt;pausedAt=null;
 }
}
document.addEventListener('visibilitychange',syncPause);
(function loop(){
 requestAnimationFrame(loop);
 const prev=performance.now();
 advanceTo(prev);
 const p=P.position;C.position.set(p.x+Math.sin(yaw)*Math.cos(pitch)*dist,Math.sin(pitch)*dist,p.z+Math.cos(yaw)*Math.cos(pitch)*dist);C.lookAt(p.x,1,p.z);
 $('hud').innerHTML='Hits: <b>'+hits.length+'</b> · Dodge: <b>'+(roll>0?'dodging':'ready')+'</b>';
 dragon.position.y=Math.sin(prev/900)*.4;wingG.forEach(([w,s])=>w.rotation.z=s*(.3+.2*Math.sin(prev/700)));
 R.render(S,C)})();
