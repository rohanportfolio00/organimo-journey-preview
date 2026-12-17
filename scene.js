import * as T from './three.module.js';
const c=document.querySelector('#scene'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
if (!reduce.matches) init();
function init(){
let renderer;
try{const gl=c.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});if(!gl)return;renderer=new T.WebGLRenderer({canvas:c,context:gl,alpha:true,antialias:true});}catch{return}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setClearAlpha(0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.4;
const world=new T.Scene(),cam=new T.PerspectiveCamera(37,1,.1,100);cam.position.set(0,0,10);
world.add(new T.HemisphereLight(0xf2e6ff,0x135d70,2));
for(const [color,power,x,y,z] of [[0xffd9b6,19,2,4,5],[0x91d7ff,23,-3,2,-3],[0xdd9dff,18,4,-2,-4]]){const l=new T.PointLight(color,power,22);l.position.set(x,y,z);world.add(l)}
const jar=new T.Group();world.add(jar);
const profile=[[0,-1.12],[.54,-1.12],[.67,-1.06],[.71,-.91],[.71,.65],[.68,.76],[.61,.82],[.58,.88],[.58,1.03],[0,1.03]].map(p=>new T.Vector2(...p));
jar.add(new T.Mesh(new T.LatheGeometry(profile,80),new T.MeshStandardMaterial({color:0x281c2c,metalness:.25,roughness:.38})));
const cap=new T.Mesh(new T.CylinderGeometry(.63,.63,.29,72),new T.MeshStandardMaterial({color:0x281f2e,roughness:.49,metalness:.55}));cap.position.y=1.025;jar.add(cap);
const grooves=new T.InstancedMesh(new T.BoxGeometry(.018,.22,.02),new T.MeshStandardMaterial({color:0x3c2c40,roughness:.5}),120);const o=new T.Object3D();
for(let i=0;i<120;i++){const a=i/120*Math.PI*2;o.position.set(Math.sin(a)*.632,1.025,Math.cos(a)*.632);o.rotation.y=a;o.updateMatrix();grooves.setMatrixAt(i,o.matrix)}jar.add(grooves);
const paper=document.createElement('canvas');paper.width=1536;paper.height=520;
const ctx=paper.getContext('2d');ctx.fillStyle='#302331';ctx.fillRect(0,0,1536,520);ctx.strokeStyle='#5c455b';ctx.lineWidth=2;
for(let j=0;j<9;j++){ctx.beginPath();for(let x=0;x<=1536;x+=8){const y=410+j*12+Math.sin(x*.025+j*.3)*13;ctx.lineTo(x,y)}ctx.stroke()}
ctx.fillStyle='#fbdfb4';ctx.textAlign='center';ctx.font='bold 21px Arial';ctx.fillText('T I D E F O R M',768,78);ctx.beginPath();ctx.moveTo(768,94);ctx.lineTo(815,162);ctx.lineTo(721,162);ctx.closePath();ctx.fill();ctx.font='italic 77px Georgia';ctx.fillText('Sea Moss',768,260);ctx.font='14px Arial';ctx.fillText('T H E   O C E A N   R I T U A L',768,321);
const tex=new T.CanvasTexture(paper);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const sheet=new T.Mesh(new T.CylinderGeometry(.713,.713,1.21,96,1,true),new T.MeshStandardMaterial({map:tex,roughness:.84}));sheet.position.y=-.2;sheet.rotation.y=-Math.PI;jar.add(sheet);
const points=new T.BufferGeometry(),values=new Float32Array(420*3);let seed=291;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
for(let i=0;i<values.length;i+=3){values[i]=(rnd()-.5)*24;values[i+1]=(rnd()-.5)*15;values[i+2]=(rnd()-.5)*18}
points.setAttribute('position',new T.BufferAttribute(values,3));const stars=new T.Points(points,new T.PointsMaterial({size:.047,color:0xd9e6ff,transparent:true,opacity:.66}));world.add(stars);
const bubbleGroup=new T.Group(),bubbleGeom=new T.SphereGeometry(.09,12,8),bubbleMat=new T.MeshBasicMaterial({color:0xc6edee,wireframe:true,transparent:true,opacity:.12,depthWrite:false});world.add(bubbleGroup);
for(let n=0;n<18;n++){const b=new T.Mesh(bubbleGeom,bubbleMat);b.userData={x:(rnd()-.5)*11,y:rnd()*8,z:(rnd()-.5)*9,s:.55+rnd()*1.2};b.scale.setScalar(b.userData.s);bubbleGroup.add(b)}
const pill=new T.Group();world.add(pill);
const gel=new T.MeshStandardMaterial({color:0xffbb8a,metalness:.27,roughness:.25,emissive:0x673427,emissiveIntensity:.19});
const capGel=new T.MeshStandardMaterial({color:0x7ed3cc,metalness:.36,roughness:.27,emissive:0x173c51,emissiveIntensity:.21});
const radius=.42,len=.66; const halves=[];
for(const [sgn,mat] of [[-1,gel],[1,capGel]]){
  const half=new T.Group(); const sleeve=new T.Mesh(new T.CylinderGeometry(radius,radius,len,48),mat);sleeve.position.y=sgn*len/2;half.add(sleeve);
  const dome=new T.Mesh(new T.SphereGeometry(radius,48,20,0,Math.PI*2,0,Math.PI/2),mat);dome.position.y=sgn*len;dome.rotation.x=sgn===-1?Math.PI:0;half.add(dome);pill.add(half);halves.push(half);
}
const seam=new T.Mesh(new T.TorusGeometry(radius,.017,12,64),new T.MeshStandardMaterial({color:0xf3ead1,roughness:.22,metalness:.43}));seam.rotation.x=Math.PI/2;pill.add(seam);
const softKey=new T.PointLight(0xffc6a4,5,10);softKey.position.set(1,2,1);pill.add(softKey);
const fish=new T.Group();world.add(fish);
const fishBody=new T.SphereGeometry(1,14,8), fishTail=new T.BufferGeometry();fishTail.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.3,.13,0,.28,-.13,0],3));fishTail.computeVertexNormals();
const fishMat=new T.MeshStandardMaterial({color:0x9cdbdc,emissive:0x23596d,metalness:.38,roughness:.27,side:T.DoubleSide});
const swimming=[];
for(let n=0;n<32;n++){const individual=new T.Group(),body=new T.Mesh(fishBody,fishMat),tail=new T.Mesh(fishTail,fishMat);body.scale.set(.28,.086,.073);tail.position.x=.22;individual.add(body,tail);const f={o:individual,tail,x:(rnd()-.5)*6.4,y:(rnd()-.5)*3.1,z:(rnd()-.5)*4.8,s:.42+rnd()*1.12};individual.scale.setScalar(f.s);fish.add(individual);swimming.push(f)}
const rocks=new T.Group();world.add(rocks);
const stoneGeom=new T.IcosahedronGeometry(1,1);
const verts=stoneGeom.attributes.position;
for(let i=0;i<verts.count;i++){const x=verts.getX(i),y=verts.getY(i),z=verts.getZ(i);const offset=1+.16*Math.sin(x*14+z*8)+.10*Math.cos(y*10+x*5);verts.setXYZ(i,x*offset,y*offset,z*offset)}stoneGeom.computeVertexNormals();
const stoneMat=new T.MeshStandardMaterial({color:0x435e67,roughness:.91,flatShading:true,emissive:0x101f2c});
for(let i=0;i<22;i++){const st=new T.Mesh(stoneGeom,stoneMat);const x=(rnd()-.5)*15,z=(rnd()-.5)*9;st.position.set(x,-2.6+rnd()*1.3,z);const a=.23+rnd()**2*1.8;st.scale.set(a*(1+rnd()*.8),a*(.4+rnd()),a*(.7+rnd()*.4));st.rotation.set(rnd(),rnd()*Math.PI,rnd()*.4);rocks.add(st)}
const ground=new T.Mesh(new T.PlaneGeometry(55,45),new T.MeshStandardMaterial({color:0x203641,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-2.65;rocks.add(ground);
const pedestal=new T.Group();world.add(pedestal);
const glassRock=new T.MeshStandardMaterial({color:0x625568,roughness:.95,metalness:.08});
const strata=[[.65,.04],[.93,-.27],[1.33,-.53],[1.5,-.92],[1.88,-1.38],[2.35,-2.0],[2.69,-2.75],[3.0,-3.75]];
const sides=46,levels=36,positions=[],indices=[];
function mix2(a,b,u){return a+(b-a)*u}
function noise(a,v){return .42*Math.sin(a*5.93+v*.37)+.32*Math.cos(a*10.8-v*.12)+.14*Math.sin(a*21.6+v*2.22)}
for(let n=0;n<=levels;n++){const t=n/levels*(strata.length-1),i=Math.min(strata.length-2,Math.floor(t)),u=t-i,base=mix2(strata[i][0],strata[i+1][0],u),y=mix2(strata[i][1],strata[i+1][1],u);for(let a=0;a<sides;a++){const q=a/sides*Math.PI*2;const r=base*(1+.37*noise(q,n));positions.push(Math.cos(q)*r+(n/levels)*.42,y+Math.cos(q*3+n*.14)*Math.min(.25,n*.024),Math.sin(q)*r*.64)}}
for(let n=0;n<levels;n++)for(let a=0;a<sides;a++){const x=n*sides+a,j=n*sides+(a+1)%sides;indices.push(x,j,x+sides,j,j+sides,x+sides)}
const mountainGeom=new T.BufferGeometry();mountainGeom.setAttribute('position',new T.Float32BufferAttribute(positions,3));mountainGeom.setIndex(indices);mountainGeom.computeVertexNormals();
glassRock.side=T.DoubleSide;pedestal.add(new T.Mesh(mountainGeom,glassRock));
const peak=new T.Mesh(new T.SphereGeometry(.65,24,8),glassRock);peak.scale.set(1,.24,.62);peak.position.y=-.04;pedestal.add(peak);
const pink=new T.Group(),floats=[];world.add(pink);
const marble=new T.MeshStandardMaterial({color:0xc8bec8,roughness:.91,emissive:0x2e213c,emissiveIntensity:.34});const shellMat=new T.MeshStandardMaterial({color:0xe3b4ad,roughness:.47,metalness:.06,emissive:0x40203c,emissiveIntensity:.25});
function moveItem(obj,x,y,z,rx,rz){obj.position.set(x,y,z);obj.rotation.set(rx,0,rz);pink.add(obj);floats.push([obj,y,rx,rz]);}
function column(){const g=new T.Group(),shaft=new T.Mesh(new T.CylinderGeometry(.29,.37,1.44,20),marble);g.add(shaft);for(const [y,w] of [[-.78,.77],[.79,.68]]){const slab=new T.Mesh(new T.BoxGeometry(w,.16,w),marble);slab.position.y=y;g.add(slab)}
const grooveMat=new T.MeshStandardMaterial({color:0xa294ac,roughness:.92});for(let i=0;i<18;i++){const a=i/18*Math.PI*2;const flute=new T.Mesh(new T.CylinderGeometry(.019,.019,1.39,5),grooveMat);flute.position.set(Math.cos(a)*.324,0,Math.sin(a)*.324);flute.rotation.z=-.053*Math.cos(a);flute.rotation.x=.053*Math.sin(a);g.add(flute)}return g}
moveItem(column(),-3,-.7,-1,.23,-.46);moveItem(column(),3.43,1.45,-3,.1,.82);
for(const [x,y,z,t,sc] of [[-3.4,1.85,-1,.25,.82],[-.95,2.35,-2,-.61,.72],[1.65,2.55,-4,.7,1.2],[3.3,-1.81,.1,-.1,.65],[-1.55,-1.7,-3,.3,.48]]){const rock=new T.Mesh(stoneGeom,glassRock);rock.scale.set(sc,.83*sc,.72*sc);moveItem(rock,x,y,z,t,-t)}
const shell=new T.Group();
for(let i=0;i<23;i++){const a=i*.43,z=i*.045,r=.06+i*.016;const sp=new T.Mesh(new T.SphereGeometry(r,12,9),shellMat);sp.position.set(Math.cos(a)*r*.85,Math.sin(a)*r*.85,z);sp.scale.set(1.04,.85,1.25);shell.add(sp)}
shell.scale.setScalar(2);moveItem(shell,2.85,-.67,.95,-.34,-.32);
const roseLight=new T.PointLight(0xffb4dc,22,17);roseLight.position.set(1,3,5);pink.add(roseLight);
const stepGeom=new T.BoxGeometry(1,.135,.47,4,2,4),stepVerts=stepGeom.attributes.position;
for(let i=0;i<stepVerts.count;i++){const x=stepVerts.getX(i),y=stepVerts.getY(i),z=stepVerts.getZ(i);stepVerts.setXYZ(i,x+.025*Math.sin(z*18+x*17),y+.016*Math.sin(z*12+x*17),z+.024*Math.cos(x*11+y*16));}
stepGeom.computeVertexNormals();
const steps=[];
for(let phase=0;phase<2;phase++){
  const g=new T.Group(),paths=[];
  const m=new T.MeshStandardMaterial({color:phase?0xafa0b3:0x817688,roughness:.87,emissive:0x25203a,emissiveIntensity:.3});
  world.add(g);for(let i=0;i<16;i++){const t=i/15,mesh=new T.Mesh(stepGeom,m);g.add(mesh);paths.push({mesh,t,x:phase?2.2*Math.cos(t*2.55)-.77:3.3*Math.sin(t*1.65)-1.65,y:1.38-3.8*t,z:1.2-5.1*t,t0:phase?3.15+t*1.6:.19+t*1.13})}steps.push({g,paths});
}
const clam=new T.Group(),baseFan=new T.Group(),upperFan=new T.Group();world.add(clam);clam.add(baseFan,upperFan);
function fanGeometry(side){
 const vertices=[],els=[];const A=40,R=16;
 for(let r=0;r<=R;r++)for(let a=0;a<=A;a++){const v=r/R,angle=-1.07+2.14*a/A;const rim=.92+.1*Math.cos(angle*2)+.035*Math.cos(angle*30);const h=.35*Math.sin(Math.PI*v*.9)-.117*v;vertices.push(Math.sin(angle)*v*rim,side*(h-.07*Math.cos(angle*27)*v*v),Math.cos(angle)*v*rim*1.58)}
 for(let r=0;r<R;r++)for(let a=0;a<A;a++){const i=r*(A+1)+a;els.push(i,i+1,i+A+1,i+1,i+A+2,i+A+1)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(els);geo.computeVertexNormals();return geo;
}
const mother=new T.MeshPhysicalMaterial({color:0xe7b8b0,roughness:.32,metalness:.14,iridescence:.52,iridescenceIOR:1.4,clearcoat:.4,side:T.DoubleSide});
upperFan.add(new T.Mesh(fanGeometry(1),mother));baseFan.add(new T.Mesh(fanGeometry(-1),mother));
const pearl=new T.Mesh(new T.SphereGeometry(.205,28,18),new T.MeshPhysicalMaterial({color:0xffe4d4,roughness:.14,metalness:.24,clearcoat:.9,iridescence:.6,emissive:0x54435f,emissiveIntensity:.3}));pearl.position.set(0,.24,.87);clam.add(pearl);
const gleam=new T.PointLight(0xffd6cb,2,3);gleam.position.set(.09,.54,1.13);clam.add(gleam);
const flora=new T.Group();world.add(flora);
const seaGreen=new T.MeshStandardMaterial({color:0x588d81,roughness:.78,side:T.DoubleSide,emissive:0x0c3332});
const seaRose=new T.MeshStandardMaterial({color:0xad656f,roughness:.72,emissive:0x2d1428});
const blades=[];
for(let n=0;n<19;n++){
  const blade=new T.Group();blade.position.set((rnd()-.5)*13,-2.64,(rnd()-.5)*5);
  const h=.7+rnd()*1.46;const pts=[new T.Vector3(),new T.Vector3(.13,h*.32,.08),new T.Vector3(-.22,h*.61,.1),new T.Vector3(.12,h,.04)];
  const vine=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),13,.031,5,false),seaGreen);blade.add(vine);
  for(let k=1;k<5;k++){const leaf=new T.Mesh(new T.SphereGeometry(1,9,6),seaGreen);leaf.scale.set(.054,.24+k*.018,.018);leaf.position.set((k%2?1:-1)*.11,h*k/5,.05);leaf.rotation.z=(k%2?1:-1)*-.52;blade.add(leaf)}flora.add(blade);blades.push(blade);
}
const coralStem=new T.CylinderGeometry(.016,.045,1,6),up=new T.Vector3(0,1,0);
function branch(group,start,angle,len,depth){const end=start.clone().add(new T.Vector3(Math.sin(angle)*len,Math.cos(angle)*len,Math.sin(angle*1.6)*len*.2));const stem=new T.Mesh(coralStem,seaRose);stem.position.copy(start).lerp(end,.5);stem.quaternion.setFromUnitVectors(up,end.clone().sub(start).normalize());stem.scale.setScalar(Math.pow(.72,3-depth));stem.scale.y=len;group.add(stem);if(depth>0){branch(group,end,angle-.34,len*.69,depth-1);branch(group,end,angle+.52,len*.61,depth-1)}}
for(const [x,z,size] of [[-2.2,-1,.95],[2.9,.25,1.08],[4,-2.2,.61]]){const c=new T.Group();branch(c,new T.Vector3(),.07,size,3);c.position.set(x,-2.68,z);flora.add(c)}
const reef=new T.Group();reef.visible=false;world.add(reef);
const reefFog=new T.FogExp2(0x5b2e8d,.038);world.fog=reefFog;reefFog.density=0;
const focus=new T.PointLight(0xf3b5ff,31,22);reef.add(focus);
const causticClock={value:0};
const sandMat=new T.MeshStandardMaterial({color:0x9c8783,roughness:.99,emissive:0x32213c,emissiveIntensity:.4});
sandMat.onBeforeCompile=(sh)=>{
 sh.uniforms.uCurrent=causticClock;
 sh.vertexShader='varying vec3 vSeaBed;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSeaBed=position;');
 sh.fragmentShader='varying vec3 vSeaBed; uniform float uCurrent;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 p=vSeaBed.xy;
 float f=sin(p.x*3.05 + sin(p.y*1.25+uCurrent*.31)*1.4 + uCurrent*.22);
 float g=sin(p.y*4.5 + cos(p.x*2.1-uCurrent*.28)*1.6);
 float c=pow(max(0.,1.-abs(f+g)*.92),6.);
 float grain=fract(sin(dot(floor(p*21.),vec2(12.9898,78.233)))*43758.5453);
 diffuseColor.rgb*=.88+grain*.22+c*.30;`);
};
const floorGeometry=new T.PlaneGeometry(24,135,30,110);
const floorPts=floorGeometry.attributes.position;
for(let i=0;i<floorPts.count;i++){const x=floorPts.getX(i),y=floorPts.getY(i);floorPts.setZ(i,.07*Math.sin(x*2.4+y*.6)+.08*Math.cos(y*2.8+x*.42)+.014*Math.sin(x*13-y*11));}
floorGeometry.computeVertexNormals();const seabed=new T.Mesh(floorGeometry,sandMat);seabed.rotation.x=-Math.PI/2;seabed.position.set(0,-1.65,-45);reef.add(seabed);
const wallGeo=new T.IcosahedronGeometry(1,3),wPts=wallGeo.attributes.position;
for(let i=0;i<wPts.count;i++){const x=wPts.getX(i),y=wPts.getY(i),z=wPts.getZ(i);const n=.91+.14*Math.sin(x*12+z*9)*Math.cos(y*13)+.07*Math.cos(y*22-x*19);wPts.setXYZ(i,x*n,y*n,z*n);}
wallGeo.computeVertexNormals();
const wallMat=new T.MeshStandardMaterial({color:0x4d405b,roughness:.98,emissive:0x211130,emissiveIntensity:.36,flatShading:true});
const wall=new T.InstancedMesh(wallGeo,wallMat,88);reef.add(wall);
let wi=0;
for(let seg=0;seg<22;seg++)for(const side of [-1,1])for(let tier=0;tier<2;tier++){
 const z=8-seg*5.05+(rnd()-.5)*2.5;
 o.position.set(side*(5.2+tier*.8+rnd()*1.9+Math.sin(seg*.8)*.65),-1.25+tier*(.76+rnd()*1.5)+rnd()*.7,z);
 if(seg===18||seg===19) o.position.x*=1.55;
 o.rotation.set(rnd()*.5,rnd()*6.28,rnd()*.4);o.scale.set(1.1+rnd()*1.75,1.2+rnd()*1.65,2.1+rnd()*2.5);o.updateMatrix();
 wall.setMatrixAt(wi,o.matrix);wall.setColorAt(wi,new T.Color().setHSL(.72+rnd()*.055,.09+rnd()*.13,.47+rnd()*.35));wi++;
}
const coralMat=new T.MeshStandardMaterial({roughness:.71,emissive:0x321044,emissiveIntensity:.48,vertexColors:false});
const coralTube=new T.CapsuleGeometry(1,1.55,3,7),reefCorals=new T.InstancedMesh(coralTube,coralMat,560);reef.add(reefCorals);
const coralPalette=['#fba09d','#ee6c94','#ad77dc','#d098f2','#f66691','#ed7085','#b46eae','#ffa3a6'];
let ci=0;
for(let seg=0;seg<20;seg++) for(const side of [-1,1]) {
 const cx=side*(2.8+rnd()*2.5+Math.sin(seg*.8)*.65),cz=6.1-seg*5.2+(rnd()-.5)*2.35,count=14;
 for(let k=0;k<count;k++){
  const angle=rnd()*Math.PI*2,spread=.26+rnd()*1.22,tall=.16+rnd()*.58;
  o.position.set(cx+Math.cos(angle)*spread,-1.46+tall*.70,cz+Math.sin(angle)*spread);
  o.rotation.set(Math.sin(angle)*(.21+rnd()*.44),angle,Math.cos(angle)*(.21+rnd()*.42));
  o.scale.set(.055+rnd()*.09,tall*.41,.058+rnd()*.08);o.updateMatrix();
  reefCorals.setMatrixAt(ci,o.matrix);reefCorals.setColorAt(ci,new T.Color(coralPalette[(seg+k+(side===1?2:0))%coralPalette.length]));ci++;
 }
}
const colMat=new T.MeshStandardMaterial({color:0x777080,roughness:.95,emissive:0x271b32,emissiveIntensity:.22});
for(const [x,z,h] of [[-3.2,-7,1.9],[3.7,-19,3.3],[-3.5,-34,2.8],[3.3,-49,1.97],[-3.8,-65,3.27],[-4,-83,1.9]]){
 const post=new T.Mesh(new T.CylinderGeometry(.20,.41,h,10),colMat);post.position.set(x,-1.57+h*.48,z);post.rotation.z=x>0?.075:-.11;reef.add(post);
 const cap=new T.Mesh(new T.BoxGeometry(.78,.15,.78),colMat);cap.position.set(x,-1.54,z);reef.add(cap);
}
const worldBubbles=[];
const bubbleVertex='varying vec3 vN; varying vec3 vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }';
const bubbleFragment='uniform float amount; varying vec3 vN; varying vec3 vV; void main(){ float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.2); float sheen=pow(max(dot(normalize(vN),vec3(-.51,.68,.52)),0.),12.); vec3 col=mix(vec3(.66,.41,.86),vec3(1.,.88,1.),f); gl_FragColor=vec4(col+sheen*.21, (f*.66+sheen*.37+.045)*amount); }';
const orbGeom=new T.SphereGeometry(.57,28,20);
const orbPeach=new T.MeshStandardMaterial({color:0xf6a08f,roughness:.26,emissive:0x6b2754,emissiveIntensity:.41});
const orbTeal=new T.MeshStandardMaterial({color:0xaad4c2,roughness:.37,emissive:0x234739,emissiveIntensity:.48});
const zFor=p=>10.1-Math.max(0,p-6.45)*8.15;
const xFor=p=>Math.sin((p-6.45)*.92)*.92;
for(let n=0;n<6;n++){
 const g=new T.Group(),inner=new T.Group(),uniforms={amount:{value:0}};
 const ball=new T.Mesh(orbGeom,new T.ShaderMaterial({vertexShader:bubbleVertex,fragmentShader:bubbleFragment,uniforms,transparent:true,depthWrite:false}));ball.renderOrder=5;g.add(ball,inner);reef.add(g);
 for(let j=0;j<5;j++){
  const seed=(j-2)*.103,leaf=new T.Mesh(new T.CapsuleGeometry(.043,.20,3,7),n%2?orbPeach:orbTeal);leaf.position.set(seed,Math.cos(j)*.12,Math.sin(j)*.05);leaf.rotation.z=(j-2)*.33;leaf.scale.y=1+Math.sin(j+n)*.31;inner.add(leaf);
 }
 const phase=9+n;worldBubbles.push({g,inner,uniforms,phase});g.position.set(xFor(phase),1.52,zFor(phase)-4.9);
}
const waterCeiling=new T.Mesh(new T.PlaneGeometry(29,123,1,1),new T.ShaderMaterial({uniforms:{uT:causticClock},transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uT; varying vec2 vUv; void main(){vec2 q=vUv*vec2(49.,145.);float w=sin(q.x+sin(q.y*.76+uT*.25)*2.7)+sin(q.y*.84+sin(q.x*.95-uT*.22)*1.9);float caustic=pow(max(0.,1.-abs(w)*.86),5.);float fog=smoothstep(0.,.18,vUv.y)*smoothstep(0.,.17,1.-vUv.y);gl_FragColor=vec4(.91,.66,1.,(caustic*.33+.039)*fog);}'}));waterCeiling.rotation.x=Math.PI/2;waterCeiling.position.set(0,3.3,-43);reef.add(waterCeiling);
const garden=new T.Group();world.add(garden);
const baseGarden=new T.Mesh(new T.SphereGeometry(1,27,12),new T.MeshStandardMaterial({color:0x9d687b,roughness:.8,emissive:0x482231,emissiveIntensity:.3}));baseGarden.scale.set(2.06,.19,1.64);garden.add(baseGarden);
const gardenRose=new T.MeshStandardMaterial({color:0xe773a6,roughness:.65,emissive:0x561738,emissiveIntensity:.43}),gardenGreen=new T.MeshStandardMaterial({color:0x7e9c4a,roughness:.73,emissive:0x2a3706,emissiveIntensity:.32});
for(let i=0;i<28;i++){
 const a=rnd()*6.28,scale=.48+rnd()*.84,m=i%3?gardenRose:gardenGreen,leaf=new T.Mesh(new T.CapsuleGeometry(.09,.61,3,7),m);
 leaf.scale.set(.68,scale,.62);leaf.position.set(Math.cos(a)*rnd()*1.55,scale*.37,Math.sin(a)*rnd()*1.26);leaf.rotation.z=Math.sin(i)*.49;leaf.rotation.x=Math.cos(i)*.31;garden.add(leaf);
}
const triangle=new T.Group();reef.add(triangle);
const metal=new T.LineBasicMaterial({color:0xf6cc84,transparent:true,opacity:.88});
for(let i=0;i<19;i++){
 const k=1-i*.042,z=i*.037;
 const g=new T.BufferGeometry().setFromPoints([new T.Vector3(-1.58*k,-.86*k,z),new T.Vector3(0,1.52*k,z),new T.Vector3(1.58*k,-.86*k,z),new T.Vector3(-1.58*k,-.86*k,z)]);
 const wire=new T.Line(g,metal);wire.rotation.z=i*.011;triangle.add(wire);
}

let mobile=false,visible=true,raf=0,wantsFrame=true;
function size(){const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;mobile=w<701;cam.aspect=w/h;cam.updateProjectionMatrix();renderer.setSize(w,h,false)}size();new ResizeObserver(size).observe(c);
const target=(percent)=>((percent/100)-.5)*2*Math.tan(T.MathUtils.degToRad(cam.fov/2))*cam.position.z*cam.aspect;
const clock=new T.Clock(),look=new T.Vector3();
function frame(){raf=0;if(!wantsFrame||!visible||reduce.matches)return;const s=window.tideState??{p:0,jar:1,depth:0,x:72,y:.29,water:0,deep:0,capsule:0,shoal:0,rock:0};const p=s.p,t=Math.min(clock.getElapsedTime(),20000),top=mobile?1.14:.95;
const fall=T.MathUtils.smoothstep(p,0,1.8),pass=T.MathUtils.smoothstep(p,1.9,3.1),dive=T.MathUtils.smoothstep(p,5.97,7),bottom=T.MathUtils.smoothstep(p,14.8,17);
cam.position.set(.36*Math.sin(p*.82)+.26*dive,-.48*fall-.70*dive+.43*bottom,10-2.25*fall+2.25*pass-1.35*dive-.4*bottom);look.set(.27*Math.sin((p-.5)*.8),-.39*fall-.56*dive-.46*bottom,0);
const submerged=p>6.15; reef.visible=submerged;causticClock.value=t;
if(submerged){
 const blend=T.MathUtils.smoothstep(p,6.15,6.94);cam.position.set(T.MathUtils.lerp(cam.position.x,xFor(p),blend),T.MathUtils.lerp(cam.position.y,1.1-bottom*.14,blend),T.MathUtils.lerp(cam.position.z,zFor(p),blend));
 look.set(T.MathUtils.lerp(look.x,cam.position.x*.82,blend),T.MathUtils.lerp(look.y,.44-bottom*.08,blend),T.MathUtils.lerp(0,cam.position.z-11.5,blend));
 reefFog.density=blend*(.038+(s.deep??0)*.008);focus.position.set(cam.position.x+2.3,3.21,cam.position.z-4.1);
 for(const {g,inner,phase,uniforms} of worldBubbles){const f=T.MathUtils.smoothstep(p,phase-.73,phase-.21)*(1-T.MathUtils.smoothstep(p,phase+.27,phase+.73));g.visible=f>.015;uniforms.amount.value=f;g.position.y=1.48+Math.sin(t*1.1+phase)*.073;inner.scale.setScalar(Math.max(.025,f));inner.rotation.y=t*.24+phase;g.scale.setScalar(mobile?.87:1.11);}
 triangle.visible=(s.closing??0)>.04;triangle.position.set(cam.position.x+(mobile?.03:2.05),mobile?.46:-.28,cam.position.z-6-(1-(s.closing??0))*11);triangle.rotation.set(-.19,.24*Math.sin(t*.5),-.08);triangle.scale.setScalar((mobile?.69:1.24)*(.48+.52*(s.closing??0)));
}else{reefFog.density=0;}
cam.lookAt(look);garden.visible=(s.garden??0)>.02;garden.position.set(0,-.34+Math.sin(t*.8)*.08,-1.4-(1-(s.garden??0))*10);garden.rotation.y=t*.084;garden.scale.setScalar((s.garden??0)*(mobile?.72:1.18));
jar.visible=s.jar>.025;jar.position.set(target(s.x)-.16*fall,top+fall*.95,-.31);jar.rotation.set(.07+p*.07,Math.sin(p*.94)*.15-.15,-.12+p*.085);jar.scale.setScalar(mobile?.59:.85);
pedestal.visible=s.jar>.02;pedestal.position.set(jar.position.x+.01,jar.position.y-(mobile?.65:.94),-.41);pedestal.scale.set(mobile?.69:1.04,1.08,mobile?.66:1.02);
pink.visible=(s.ruins??0)>.02;pink.position.set(0,(p-3.33)*1.19,-.25-(1-(s.ruins??0))*8);pink.scale.setScalar(mobile?.56:1);
for(const [obj,y,rx,rz] of floats){obj.position.y=y+Math.sin(t*.57+obj.position.x)*.19;obj.rotation.x=rx+(p-3.3)*.13;obj.rotation.z=rz+Math.sin(t*.32+obj.position.z)*.09}
for(const [i,step] of steps.entries()){const show=i?(s.stepsB??0):(s.stepsA??0);step.g.visible=show>.024;step.g.scale.setScalar(mobile?.67:1);step.g.position.set(i?.38:.22,mobile?1.2:.28,-.62-(1-show)*7.5);for(const {mesh,t,x,y,z,t0} of step.paths){const f=T.MathUtils.smoothstep(p,t0,t0+.34);mesh.visible=f>.018;mesh.scale.setScalar(Math.max(.001,f*(1+t*.35)));mesh.position.set(x+(1-f)*2.8,y-(1-f)*1.2,z);mesh.rotation.y=-.38+Math.sin(t*3)*.72;}}
clam.visible=(s.pearl??0)>.023;clam.position.set(mobile?.06:-2.73,mobile?1.1:.15,-.28-(1-(s.pearl??0))*7);clam.scale.setScalar(mobile?1.02:1.44);clam.rotation.set(.22,1.16+Math.sin(t*.53)*.09,-.17);upperFan.rotation.x=-.25-1.09*T.MathUtils.smoothstep(p,3.47,4.09);baseFan.rotation.x=.19;pearl.position.y=.14+.24*T.MathUtils.smoothstep(p,3.7,4.18)+Math.sin(t*1.16)*.043;gleam.intensity=T.MathUtils.smoothstep(p,3.63,4.03)*2;

pill.visible=s.capsule>.025;pill.position.set(cam.position.x+(mobile?.04:1.6),mobile?.94:1.3+Math.sin(t*1.13)*.11,cam.position.z-5.8-(1-s.capsule)*3);pill.rotation.set(.1+.17*Math.sin(t*.5),t*.13,-.95+(p-7)*.43);pill.scale.setScalar((mobile?.75:1.22)*(.35+.65*(s.capsule??0)));
const part=s.capsuleOpen??0;halves[0].position.y=-.39*part;halves[1].position.y=.84*part;halves[1].rotation.z=-.38*part;seam.visible=part<.17;

stars.rotation.z=p*.08+t*.005;stars.material.opacity=.63*(1-s.water)+.16*s.water;stars.position.y=-Math.max(0,p-3)*.08;
bubbleGroup.visible=p>2.27; if(submerged)bubbleGroup.position.z=cam.position.z-4.7;else bubbleGroup.position.z=0; bubbleMat.opacity=Math.min(.23, Math.max(0,(p-2.27)*.16))*(1-.65*s.deep); if(submerged)stars.position.z=cam.position.z-7;else stars.position.z=0;
for(const b of bubbleGroup.children){const d=b.userData;b.position.set(d.x+Math.sin(d.y+t*.4)*.22,(d.y+t*d.s*.38+p*1.2)%8-4,d.z)}
fish.visible=(s.shoal??0)>.025;fish.position.set((3-p)*(mobile?1.7:4),mobile?.64:.24,-.8-(1-(s.shoal??0))*8);fish.scale.setScalar(mobile?.45:.76);fish.rotation.y=.26+(p-3)*.23;
for(const f of swimming){f.o.position.set(f.x+Math.sin(t*.9+f.y)*.23,f.y+Math.sin(t+f.x)*.16,f.z);f.o.rotation.y=Math.sin(t+f.x)*.22;f.tail.rotation.y=Math.sin(t*8+f.x)*.45}
rocks.visible=false;rocks.position.set(mobile?-.6:1.4,(s.rock-1)*4,-.6);rocks.scale.setScalar(mobile?.8:1);flora.visible=rocks.visible;flora.position.copy(rocks.position);flora.scale.copy(rocks.scale);for(let i=0;i<blades.length;i++){blades[i].rotation.z=.18*Math.sin(t*.75+i*.61);}

fishMat.color.setHex(0xf5aa58);fishMat.emissive.setHex(0x4e361f);renderer.render(world,cam);document.body.classList.add('webgl');queue();
}
function queue(){if(!raf&&visible&&wantsFrame&&!reduce.matches)raf=requestAnimationFrame(frame)}
const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)queue()});visibility.observe(c);
c.addEventListener('webglcontextlost',()=>{wantsFrame=false;document.body.classList.remove('webgl')});
reduce.addEventListener('change',()=>{if(reduce.matches)document.body.classList.remove('webgl');else queue()});queue();
}
