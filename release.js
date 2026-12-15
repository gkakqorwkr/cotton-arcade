// Annual festival designs, interpreted as sewn collectible miniatures.
// Reference: https://snowmiku.com/about.html (2010–2027).
let specialPrizeChoice="";
const snowDesigns=[
[2010,'스노우 오리지널',0xb8e4f5,0xf8fbff,0x318dcc,'classic'],
[2011,'따뜻한 겨울',0xb5ddf8,0xf5faff,0x438ac3,'scarf'],
[2012,'눈꽃 보석',0xc7edf5,0xf6fcff,0x688dc2,'fluffy'],
[2013,'딸기 찹쌀떡',0x79b8b2,0xfffaf0,0xb33d4a,'kimono'],
[2014,'매지컬 스노우',0xa7d3f1,0xf8f6ff,0x6154a3,'witch'],
[2015,'은방울꽃',0x97dccc,0xfcfff1,0x519c66,'flower'],
[2016,'스노우 스포츠',0x67c3c9,0xf8fbff,0x265a8d,'sport'],
[2017,'별자리',0xa2d8f5,0x3e5799,0xe7cc69,'stars'],
[2018,'눈의 학',0xe0e9ed,0xf9fafb,0x3c404b,'crane'],
[2019,'스노우 프린세스',0xbde9ef,0xfbfcff,0xe1bd73,'princess'],
[2020,'겨울의 선율',0xa5d4e8,0xf3f7fc,0xc69d54,'music'],
[2021,'일루미네이션',0xc5e5f6,0xf7faff,0x354d93,'lights'],
[2022,'겨울 바다',0x8ebcc9,0xf8fafc,0xa73b49,'sailor'],
[2023,'겨울 하늘',0xc2d5fa,0xf9effb,0xe7a3c5,'sky'],
[2024,'따뜻한 만찬',0x81b8a9,0xf8e1b8,0xa56846,'feast'],
[2025,'크리스털 스노우',0x92bedb,0xeef9ff,0x4e80b1,'crystal'],
[2026,'행복한 파티시에',0x9fdfeb,0xfff6df,0xbd5d62,'pastry'],
[2027,'비밀의 변신',0x689cac,0xf9e7ee,0xa3678c,'magic']
].map(([year,name,hair,dress,accent,theme])=>({year,name,hair,dress,accent,theme}));
function snowProduct(s){
 if(Eh.has(s[0]))return {g:Eh.get(s[0]).clone(true),scale:1,shapes:[[0,.23,0,.35,.31,.27,0],[0,-.2,0,.27,.29,.2,0],[-.4,.04,-.06,.12,.4,.12,0],[.4,.04,-.06,.12,.4,.12,0]]};
 const d=snowDesigns.find(d=>'snow'+d.year===s[2]),g=new Be(),hair=Wa(d.hair),cloth=Wa(d.dress),trim=Wa(d.accent),skin=Wa(0xffe4d4),white=Wa(0xfffbf3),dark=Wa(0x334859),pink=Wa(0xeeb5bd),gold=Wa(0xe5c36f);
 const ball=(x,y,z,rx,ry,rz,m)=>ar(g,x,y,z,rx,ry,rz,m);
 const box=(w,h,dep,x,y,z,m)=>Me(w,h,dep,x,y,z,m,g,.018);
 const tube=(pts,r,m)=>{let mesh=new Zt(new ca(new es(pts.map(p=>new B(...p))),24,r,8,false),m);g.add(mesh);return mesh};
 const cone=(r,h,x,y,z,m)=>Mn(0,r,h,x,y,z,m,g,32);
 const gem=(x,y,z,r,m)=>{let o=new Zt(new T.OctahedronGeometry(r),m);o.position.set(x,y,z);g.add(o);return o};
 const bow=(x,y,z,r,m)=>{for(let k of [-1,1]){let o=ball(x+k*r*.65,y,z,r*.8,r*.48,r*.25,m);o.rotation.z=k*.35}ball(x,y,z,r*.25,r*.3,r*.28,m)};
 const star=(x,y,z,r,m)=>{let shape=new Br();for(let i=0;i<10;i++){let a=i*Math.PI/5+Math.PI/2,rr=i%2?r*.44:r;let xx=Math.cos(a)*rr,yy=Math.sin(a)*rr;i?shape.lineTo(xx,yy):shape.moveTo(xx,yy)}shape.closePath();let o=new Zt(new oa(shape,{depth:.017,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.004,bevelThickness:.004}),m);o.position.set(x,y,z);g.add(o)};
 // Sculpted tapered twin tails, with curved silhouettes and sewn strand lines.
 for(let k of [-1,1]){
  let points=[],verts=[],uv=[],ix=[],rings=24,segments=18;
  for(let j=0;j<=rings;j++){let t=j/rings,x=k*(.34+.12*Math.sin(t*Math.PI*.8)),y=.39-.79*t,z=-.065-.04*Math.sin(t*Math.PI),r=.035+.095*Math.pow(Math.sin(Math.PI*(.08+.9*t)),.65);points.push([x,y,z+.09]);for(let i=0;i<=segments;i++){let a=i/segments*Math.PI*2;verts.push(x+Math.cos(a)*r,y,z+Math.sin(a)*r*.8);uv.push(i/segments,t);if(j<rings&&i<segments){let q=j*(segments+1)+i;ix.push(q,q+1,q+segments+1,q+1,q+segments+2,q+segments+1)}}}
  let geom=new Oe();geom.setAttribute('position',new ie(verts,3));geom.setAttribute('uv',new ie(uv,2));geom.setIndex(ix);geom.computeVertexNormals();g.add(new Zt(geom,hair));
  tube(points,.004,Wa(new Bt(d.hair).multiplyScalar(.84).getHex()));bow(k*.345,.38,.025,.06,trim);
  ball(k*.105,-.43,.035,.075,.11,.095,trim);ball(k*.235,-.14,0,.073,.14,.075,cloth);ball(k*.25,-.23,.035,.057,.06,.059,skin);
 }
 ball(0,.23,0,.32,.28,.255,skin);g.add(new Zt(pb('miku'),hair));
 for(let k of [-1,1]){ball(k*.114,.22,.239,.026,.046,.012,dark);ball(k*.113,.213,.249,.016,.03,.006,trim);ball(k*.12,.238,.255,.008,.01,.004,white);ball(k*.17,.145,.22,.036,.015,.008,pink)}
 tube([[-.035,.125,.25],[0,.108,.257],[.035,.125,.25]],.006,Wa(0xa66c73));
 ball(0,-.105,0,.17,.17,.135,cloth);
 const long=['kimono','princess','lights','flower'].includes(d.theme),hem=long?-.40:-.32;
 let profile=[new T.Vector2(.12,-.10),new T.Vector2(.15,-.16),new T.Vector2(.2,-.25),new T.Vector2(.26,hem),new T.Vector2(.25,hem-.025)];
 let skirt=new Zt(new T.LatheGeometry(profile,40),cloth);skirt.scale.z=.74;g.add(skirt);
 for(let i=0;i<14;i++){let a=i/14*Math.PI*2;ball(Math.cos(a)*.24,hem,Math.sin(a)*.175,.035,.028,.027,white)}
 bow(0,-.04,.15,.068,trim);
 switch(d.theme){
 case 'classic':box(.035,.21,.02,0,-.15,.14,trim);for(let k of [-1,1])box(.045,.14,.07,k*.32,.39,0,trim);break;
 case 'scarf':ball(0,-.005,0,.2,.048,.15,trim);box(.09,.27,.035,.13,-.15,.16,trim);for(let k of [-1,1])ball(k*.315,.28,0,.065,.085,.07,white);break;
 case 'fluffy':ball(0,.57,0,.22,.06,.16,white);bow(.08,.62,0,.12,trim);for(let k of [-1,1]){ball(k*.24,-.18,0,.085,.08,.085,white);ball(k*.15,-.03,0,.1,.07,.14,white)}break;
 case 'kimono':for(let k of [-1,1])box(.18,.3,.18,k*.23,-.15,0,cloth);box(.34,.10,.29,0,-.19,0,trim);tube([[-.13,-.01,.13],[.04,-.19,.16]],.018,trim);ball(0,.55,0,.30,.14,.23,white);ball(.09,.65,.02,.045,.028,.04,Wa(0x51996b));break;
 case 'witch':Mn(.30,.30,.028,0,.56,0,trim,g);cone(.21,.31,-.035,.71,0,trim);Mn(.16,.18,.06,-.015,.61,0,gold,g);tube([[.3,-.28,.1],[.3,.36,.1]],.013,gold);gem(.3,.43,.1,.085,hair);star(0,-.18,.165,.045,gold);break;
 case 'flower':for(let k of [-1,1]){let leaf=ball(k*.15,.58,0,.07,.17,.025,trim);leaf.rotation.z=-k*.6;for(let j=0;j<3;j++){let x=k*(.29+j*.045);tube([[k*.3,.43,0],[x,.52,0],[x,.44,.02]],.008,trim);Mn(.015,.05,.06,x,.42,.02,white,g)}}break;
 case 'sport':ball(0,.55,0,.25,.12,.21,trim);ball(0,.69,0,.06,.055,.055,white);box(.34,.08,.08,0,.53,.2,gold);for(let k of [-1,1])box(.11,.055,.02,k*.085,.53,.25,dark);box(.69,.045,.19,0,-.54,0,trim);break;
 case 'stars':for(let k of [-1,1]){bow(k*.32,.46,0,.10,trim);star(k*.29,.36,.1,.05,gold)}for(let x of [-.13,0,.13])star(x,-.22,.17,.026,gold);break;
 case 'crane':for(let k of [-1,1]){let wing=ball(k*.28,-.09,-.02,.1,.23,.10,white);wing.rotation.z=-k*.32;ball(k*.28,.49,0,.055,.035,.06,Wa(0xbc4753))}box(.32,.05,.3,0,-.2,0,dark);break;
 case 'princess':for(let i=0;i<7;i++){let a=i/7*Math.PI*2;cone(.032,.12,Math.cos(a)*.12,.64,Math.sin(a)*.10,gold)}Mn(.135,.135,.045,0,.57,0,gold,g);gem(0,-.05,.17,.045,trim);for(let k of [-1,1])ball(k*.16,-.17,-.06,.15,.23,.13,white);break;
 case 'music':ball(0,.56,0,.24,.08,.18,trim);tube([[.25,-.21,.12],[.36,-.16,.12],[.36,.15,.12],[.42,.20,.12]],.021,gold);Mn(.045,.075,.065,.43,.21,.12,gold,g).rotation.z=-.7;box(.24,.09,.028,0,-.15,.16,trim);for(let i=0;i<5;i++)box(.018,.06,.01,-.09+i*.045,-.15,.18,white);break;
 case 'lights':for(let k of [-1,1]){ball(k*.22,.05,-.1,.14,.32,.16,trim);tube([[k*.25,.45,.04],[k*.28,.10,.08],[k*.24,-.23,.13]],.018,white)}for(let i=0;i<7;i++)ball((i-3)*.062,-.29,.18,.012,.016,.012,gold);star(0,.56,.15,.075,gold);break;
 case 'sailor':Mn(.23,.25,.075,0,.59,0,white,g);box(.36,.045,.24,0,.54,.07,dark);box(.19,.04,.08,0,.54,.23,dark);gem(0,.60,.21,.03,gold);for(let k of [-1,1]){bow(k*.32,.42,0,.09,trim);tube([[k*.14,-.04,.15],[0,-.13,.17]],.02,dark)}break;
 case 'sky':for(let i=0;i<7;i++)ball((i-3)*.065,.55,.09,.055,.045,.05,i%2?pink:white);for(let k of [-1,1])bow(k*.29,-.16,.06,.09,pink);ball(0,-.18,.16,.065,.045,.025,white);break;
 case 'feast':ball(0,.57,0,.23,.075,.19,Wa(0xe0c5a1));box(.19,.24,.025,0,-.2,.17,white);for(let k of [-1,1])bow(k*.35,-.17,0,.08,trim);ball(.25,-.17,.16,.10,.05,.08,trim);ball(.25,-.14,.16,.09,.02,.07,Wa(0xd98c31));for(let i=0;i<3;i++)ball(.2+i*.04,-.12,.16,.02,.02,.02,gold);break;
 case 'crystal':for(let k of [-1,1]){bow(k*.33,.43,.05,.12,white);gem(k*.32,.43,.09,.065,trim)}for(let i=0;i<5;i++)gem((i-2)*.07,hem+.03,.18,.028,trim);gem(0,-.05,.17,.04,hair);break;
 case 'pastry':ball(0,.57,0,.24,.07,.19,trim);for(let x of [-.1,0,.1])ball(x,.64,0,.09,.07,.09,white);bow(.12,.64,.12,.07,pink);box(.19,.23,.025,0,-.2,.17,white);for(let i=0;i<3;i++)ball(0,-.10-i*.055,.19,.012,.012,.01,trim);ball(.29,-.12,.12,.06,.045,.06,pink);cone(.06,.07,.29,-.07,.12,white);break;
 case 'magic':bow(.20,.54,.04,.12,trim);for(let k of [-1,1]){bow(k*.32,-.15,.04,.09,pink);ball(k*.19,-.22,0,.11,.11,.15,pink)}tube([[.3,-.25,.13],[.3,.30,.13]],.013,gold);star(.3,.37,.13,.085,pink);gem(0,-.08,.18,.037,trim);break;
 }
 const merged=ib(g,s[2]);Eh.set(s[0],merged);return snowProduct(s);
}

function specialProduct(s){
 const g=new Be(),m=Wa(s[1]),white=Wa(0xfff3df),dark=Wa(0x253647),gold=Wa(0xffce73);
 const box=(w,h,d,x,y,z,mat)=>Me(w,h,d,x,y,z,mat,g,.035);
 if(s[2]==='robot'){
 box(.31,.29,.21,0,-.02,0,m);box(.33,.23,.25,0,.25,0,white);
 box(.27,.095,.025,0,.26,.135,dark);
 for(const x of [-.08,.08])ar(g,x,.26,.155,.026,.024,.014,gold);
 for(const x of [-1,1]){box(.10,.23,.12,x*.23,-.02,0,m);box(.12,.18,.16,x*.095,-.26,0,white);box(.14,.06,.21,x*.095,-.36,.035,m)}
 Mn(.014,.014,.12,0,.42,0,gold,g);ar(g,0,.49,0,.035,.035,.035,m);
 }else{
 ar(g,0,-.04,0,.25,.28,.19,m);ar(g,0,.24,0,.26,.23,.21,white);
 for(const x of [-1,1]){ar(g,x*.09,.27,.192,.024,.035,.016,dark);ar(g,x*.13,-.29,.04,.105,.08,.115,m)}
 if(s[2]==='dragon'){for(const x of [-1,1]){const w=Mn(0,.13,.24,x*.25,.03,-.04,m,g,3);w.rotation.z=x*1.0;Mn(0,.06,.17,x*.17,.48,0,gold,g)}}
 else if(s[2]==='ghost'){for(const x of [-.16,0,.16])ar(g,x,-.28,0,.10,.13,.17,white)}
 else{for(const x of [-1,1])ar(g,x*.17,.43,0,.095,.13,.08,m)}
 }
 return {g,scale:1,shapes:[[0,0,0,.3,.5,.24,1]]};
}


import {Heightfield,ContactMaterial,Sphere as PingSphere,Cylinder as Rod} from 'cannon-es';
import * as T from 'three';
import {Vector3 as B,Group as Be,Shape as Br,Color as Bt,PerspectiveCamera as De,CanvasTexture as Dr,CylinderGeometry as Fr,Box3 as Hn,Scene as Ii,Quaternion as Je,Fog as Jo,WebGLRenderTarget as Ln,WebGLRenderer as Nr,BufferGeometry as Oe,MeshBasicMaterial as Ri,SphereGeometry as Vr,Texture as We,PlaneGeometry as Ys,PMREMGenerator as Zs,Mesh as Zt,TorusGeometry as aa,TubeGeometry as ca,CatmullRomCurve3 as es,BoxGeometry as fn,Float32BufferAttribute as ie,MeshPhysicalMaterial as is,MeshStandardMaterial as je,ExtrudeGeometry as oa,DirectionalLight as os,HemisphereLight as $s,RepeatWrapping as Ar,PCFSoftShadowMap as Wl,SRGBColorSpace as Ye,DoubleSide as an,ACESFilmicToneMapping as fa,MathUtils as hs} from 'three';
import {World as Pa,Vec3 as S,Body as Wt,Box as fs,Material as ir,Quaternion as ze} from 'cannon-es';
import {RoundedBoxGeometry as La} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {OrbitControls as qr} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment as Na} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries as Sh} from 'three/addons/utils/BufferGeometryUtils.js';
          var jt = (s) => document.getElementById(s), ye = new Ii();
          ye.background = new Bt(2695988);
          var Zn = new De(42, 1, 0.1, 100);
          Zn.position.set(7, 5.8, 9);
          var be = new Nr({ antialias: true });
          be.setPixelRatio(Math.min(devicePixelRatio, matchMedia("(pointer:coarse)").matches ? 1.15 : 1.5));
          jt("view").append(be.domElement);
          be.shadowMap.enabled = !matchMedia("(pointer:coarse)").matches;
          be.shadowMap.type = Wl;
          be.toneMapping = fa;
          be.toneMappingExposure = 1.03;
          var gf = new Na(), xf = new Zs(be), eb = xf.fromScene(gf, 0.05);
          ye.environment = eb.texture;
          ye.environmentIntensity = 0.38;
          gf.dispose();
          xf.dispose();
          var On = new qr(Zn, be.domElement);
          On.target.set(0, 2.3, 0);
          On.enablePan = false;
          On.enableDamping = true;
          On.dampingFactor = 0.13;
          On.minDistance = 4;
          On.maxDistance = 15;
          On.maxPolarAngle = Math.PI * 0.72;
          On.update();
          ye.add(new $s(16777215, 8352136, 1.55));
          var nn = new os(16772832, 2.6);
          nn.position.set(3, 8, 5);
          ye.add(nn);
          nn.castShadow = true;
          nn.shadow.mapSize.set(1024, 1024);
          nn.shadow.camera.left = -5;
          nn.shadow.camera.right = 5;
          nn.shadow.camera.top = 5;
          nn.shadow.camera.bottom = -5;
          nn.shadow.bias = -5e-4;
          nn.shadow.normalBias = 0.015;
          var _f = new os(10868713, 1.3);
          _f.position.set(-4, 4, -3);
          ye.add(_f);
          var vn = new Pa({ gravity: new S(0, -9.82, 0) });
          vn.defaultContactMaterial.friction = 0.5;
          vn.defaultContactMaterial.restitution = 0.08;
          vn.allowSleep = true;
          vn.solver.iterations = 14;
          vn.solver.tolerance = 1e-3;
          var yf = (s) => new je({ color: s, roughness: 0.92 }), Oi = new is({ color: 15834045, roughness: 0.28, metalness: 0.12, clearcoat: 0.8, clearcoatRoughness: 0.22 }), Fh = yf(16769995), vf = yf(8411500), bn = new je({ color: 13686496, metalness: 0.86, roughness: 0.22 });
          function Bn(s, t, e, n, i, r, o, a = ye) {
            let c = new Zt(new fn(s, t, e), o);
            return c.position.set(n, i, r), a.add(c), c.castShadow = !o.transparent, c.receiveShadow = true, c;
          }
          function Va(s, t, e, n, i, r) {
            let o = new Wt({ mass: 0, shape: new fs(new S(s / 2, t / 2, e / 2)), position: new S(n, i, r) });
            vn.addBody(o);return o;
          }
          var df = matchMedia("(pointer:coarse)").matches, Eh = /* @__PURE__ */ new Map(), nb = new Bt(16774376);
          function Me(s, t, e, n, i, r, o, a = ye, c = 0.06) {
            let l = new La(s, t, e, 3, Math.min(c, s / 2, t / 2, e / 2)), h = new Zt(l, o);
            return h.position.set(n, i, r), h.castShadow = !o.transparent, h.receiveShadow = true, a.add(h), h;
          }
          function Mn(s, t, e, n, i, r, o, a = ye, c = 24) {
            let l = new Zt(new Fr(s, t, e, c), o);
            return l.position.set(n, i, r), l.castShadow = true, l.receiveShadow = true, a.add(l), l;
          }
          function Qr(s, t, e) {
            let n = document.createElement("canvas");
            n.width = s, n.height = t, e(n.getContext("2d"), s, t);
            let i = new Dr(n);
            return i.colorSpace = Ye, i.anisotropy = 4, i;
          }
          function no(s, t, e, n, i, r, o = ye) {
            let a = new Zt(new Ys(t, e), new Ri({ map: s, transparent: true, depthWrite: false, side: an }));
            return a.position.set(n, i, r), o.add(a), a;
          }
          function Ni(s, t, e = 12953229, n = 35e-4) {
            let i = new es(t.map((l) => new B(...l))), r = [], o = Wa(e), a = Math.max(12, Math.ceil(i.getLength() / 0.032));
            for (let l = 0; l < a; l++) {
              let h = i.getPoint(l / a), d = i.getPoint(Math.min(1, (l + 0.5) / a)), u = new Fr(n, n, h.distanceTo(d), 4);
              u.translate(0, h.distanceTo(d) / 2, 0);
              let p = new Je().setFromUnitVectors(new B(0, 1, 0), d.clone().sub(h).normalize());
              u.applyQuaternion(p), u.translate(h.x, h.y, h.z), r.push(u.toNonIndexed()), u.dispose();
            }
            let c = Sh(r, false);
            if (r.forEach((l) => l.dispose()), c) {
              let l = new Zt(c, o);
              s.add(l);
            }
          }
          function ib(s, t) {
            s.updateMatrixWorld(true);
            let e = /* @__PURE__ */ new Map();
            s.traverse((i) => {
              if (!i.isMesh) return;
              let r = i.geometry.index ? i.geometry.toNonIndexed() : i.geometry.clone();
              r.applyMatrix4(i.matrixWorld);
              for (let o of Object.keys(r.attributes)) ["position", "normal", "uv"].includes(o) || r.deleteAttribute(o);
              r.attributes.uv || r.setAttribute("uv", new ie(new Float32Array(r.attributes.position.count * 2), 2)), e.has(i.material) || e.set(i.material, []), e.get(i.material).push(r);
            });
            let n = new Be();
            for (let [i, r] of e) {
              let o = Sh(r, false);
              if (r.forEach((a) => a.dispose()), o) {
                o.userData.sharedPlush = true;
                let a = new Zt(o, i);
                a.castShadow = true, a.receiveShadow = true, n.add(a);
              }
            }
            return s.traverse((i) => {
              i.isMesh && i.geometry !== gs && !i.geometry.userData.sharedHair && !i.geometry.userData.sharedPlush && i.geometry.dispose();
            }), n.userData.kind = t, n;
          }
          function Bh(s) {if(s[2].startsWith("snow"))return snowProduct(s);if(["robot","dragon","ghost","moonbear"].includes(s[2]))return specialProduct(s);
            if (s[2] === "cottonBall") {
              let g = new Be();
              ar(g, 0, 0, 0, 0.14, 0.14, 0.14, Wa(s[1]));
              return { g, shapes: [[0, 0, 0, 0.14, 0.14, 0.14, 0]], scale: 1 };
            }
            let t = s[0];
            if (!Eh.has(t)) {
              let n = mb(s), i = n.scale;
              n.g.scale.setScalar(1);
              if (s[4] !== "\uBCF4\uCEEC\uB85C\uC774\uB4DC") {
                let box = new Hn().setFromObject(n.g);
                let tag = Me(0.085, 0.035, 0.105, box.min.x + 0.03, box.min.y + 0.055, 0, Wa(15524049), n.g, 0.012);
                n.g.remove(tag);tag.geometry.dispose();
                if (s[7]) {
                  let badge = ar(n.g, 0, box.max.y - 0.06, box.max.z * 0.42, 0.045, 0.045, 0.025, Wa(s[7] === "\uC2DC\uD06C\uB9BF" ? 16046981 : 16770802));
                  badge.rotation.z = 0.2;
                }
              }
              plushTailoring(n.g,s);
              let r = ib(n.g, s[2]);
              r.scale.setScalar(i), Eh.set(t, { g: r, shapes: n.shapes, scale: i });
            }
            let e = Eh.get(t);
            return { g: e.g.clone(true), shapes: e.shapes, scale: e.scale };
          }
// 05.21: authored procedural surfaces, shared geometry and material caches.
const atelierMaterials=new Map(), atelierFurniture=new Map();
function atelierTexture(kind){return Qr(256,512,(c,w,h)=>{let seed=281;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);c.fillStyle=kind==='wood'?'#d6b78d':'#f5f2ed';c.fillRect(0,0,w,h);if(kind==='wood'){for(let i=0;i<240;i++){let x=rnd()*w;c.beginPath();for(let y=0;y<=h;y+=8){let xx=x+Math.sin(y*.017+x*.04)*2.8+Math.sin(y*.004+x)*5;y?c.lineTo(xx,y):c.moveTo(xx,y)}c.strokeStyle=i%4?'rgba(104,65,33,.12)':'rgba(255,247,224,.22)';c.lineWidth=.3+rnd()*1.3;c.stroke();}}else{for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3){c.strokeStyle=(x+y)%6?'#e9e5de':'#fffdf8';c.lineWidth=.6;c.beginPath();c.moveTo(x,y+2);c.lineTo(x+1,y);c.lineTo(x+2,y+2);c.stroke();}}});}
const atelierWood=atelierTexture('wood'),atelierLinen=atelierTexture('linen');atelierWood.wrapS=atelierWood.wrapT=T.RepeatWrapping;atelierLinen.wrapS=atelierLinen.wrapT=T.RepeatWrapping;atelierLinen.repeat.set(4,4);
function am(kind,color=0xffffff){const key=kind+':'+color;if(atelierMaterials.has(key))return atelierMaterials.get(key);const options={color,roughness:.65};if(kind==='wood')Object.assign(options,{map:atelierWood,bumpMap:atelierWood,bumpScale:.008,roughness:.48});if(kind==='cloth')Object.assign(options,{map:atelierLinen,bumpMap:atelierLinen,bumpScale:.004,sheen:.65,sheenRoughness:.8,roughness:.94,side:T.DoubleSide});if(kind==='metal')Object.assign(options,{metalness:.83,roughness:.27});if(kind==='ceramic')Object.assign(options,{clearcoat:.75,clearcoatRoughness:.19,roughness:.3});if(kind==='glass')Object.assign(options,{metalness:.16,roughness:.08,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide});if(kind==='glow')Object.assign(options,{emissive:color,emissiveIntensity:.8,roughness:.4});const m=new T.MeshPhysicalMaterial(options);m.userData.atelierShared=true;atelierMaterials.set(key,m);return m;}
function axMesh(g,geo,mat,x=0,y=0,z=0){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=!mat.transparent;m.receiveShadow=true;g.add(m);return m;}
function axBox(g,w,h,d,x,y,z,mat,r=.04){return axMesh(g,new La(w,h,d,3,Math.min(r,w*.48,h*.48,d*.48)),mat,x,y,z);}
function axBall(g,x,y,z,a,b,c,mat){const m=axMesh(g,new T.SphereGeometry(1,24,18),mat,x,y,z);m.scale.set(a,b,c);return m;}
function axLathe(g,profile,mat,x=0,y=0,z=0){return axMesh(g,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),36),mat,x,y,z);}
function axTube(g,points,r,mat,closed=false){return axMesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),closed),Math.max(20,points.length*3),r,6,closed),mat);}
function axCurve(g,fn,r,mat,closed=false,n=40){return axTube(g,Array.from({length:n+1},(_,i)=>fn(i/n)),r,mat,closed);}
function axPillow(g,w,h,d,x,y,z,mat){const geo=new T.SphereGeometry(1,32,20),p=geo.attributes.position;const power=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i),c=p.getZ(i);let yy=power(b,.58)*h*.5;yy*=1-.09*Math.cos(a*8)*Math.cos(c*9)*Math.pow(Math.abs(b),3);p.setXYZ(i,power(a,.48)*w*.5,yy,power(c,.48)*d*.5);}geo.computeVertexNormals();const mesh=axMesh(g,geo,mat,x,y,z);axCurve(g,t=>{let a=t*Math.PI*2;return [x+power(Math.cos(a),.45)*w*.495,y,z+power(Math.sin(a),.45)*d*.495]},.006,mat,true);return mesh;}
function axLeaf(g,base,tip,width,mat){const a=new T.Vector3(...base),b=new T.Vector3(...tip),direction=b.clone().sub(a),side=new T.Vector3(direction.z,0,-direction.x).normalize();if(side.length()<.1)side.set(1,0,0);const pos=[],uv=[],ix=[];for(let i=0;i<=12;i++){let t=i/12,center=a.clone().lerp(b,t);center.y+=Math.sin(t*Math.PI)*.07;let w=Math.sin(Math.PI*t)*width;for(let j=0;j<=4;j++){let u=j/2-1,v=center.clone().addScaledVector(side,w*u);v.y+=Math.abs(u)*.025*Math.sin(Math.PI*t);pos.push(v.x,v.y,v.z);uv.push(j/4,t);}}for(let i=0;i<12;i++)for(let j=0;j<4;j++){let n=i*5+j;ix.push(n,n+5,n+1,n+1,n+5,n+6)}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();axMesh(g,geo,mat);axTube(g,[base,[...a.clone().lerp(b,.5).add(new T.Vector3(0,.07,0)).toArray()],tip],.004,am('cloth',0x9aa36a));}
function sculptBody(mesh,kind){if(mesh.geometry!==gs||Math.max(mesh.scale.x,mesh.scale.y,mesh.scale.z)<.10)return;const geo=mesh.geometry.clone(),p=geo.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);let back=z<0?1:0;let seam=1-.018*Math.exp(-x*x*180)*back;let organic=1+.012*Math.sin(x*4+y*3)*Math.sin(y*5+z*2);p.setXYZ(i,x*organic,y*(1-.008*Math.cos(z*6)),z*organic*seam);}geo.computeVertexNormals();geo.userData.sculptedPlush=true;mesh.geometry=geo;}
function plushTailoring(g,type){const kind=type[2];g.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(g),s=bb.getSize(new T.Vector3());const cream=Wa(0xe9d4bc),shade=Wa(new T.Color(type[1]).multiplyScalar(.75).getHex());
 // A woven maker label and small stitch runs sit on the rear, away from the face.
 if(['capy','cat','rabbit','panda','otter','hamster','frog','hedgehog'].includes(kind)){for(const x of [-1,1]){const z=bb.max.z*.48;for(let j=0;j<3;j++)axTube(g,[[x*s.x*.23+(j-1)*.018,bb.min.y+.045,z],[x*s.x*.23+(j-1)*.018,bb.min.y+.065,z+.012]],.0027,shade);}}
 if(['miku','rin','len','luka','kaito','meiko'].includes(kind)){for(let x of [-1,1]){axTube(g,[[x*.16,-.19,.109],[x*.12,-.27,.143],[x*.04,-.29,.16]],.004,cream);for(let j=0;j<3;j++)axBall(g,x*(.07+j*.035),-.27,.159,.004,.004,.003,shade);} }
 // Preserve the old visual envelope: decorative seams never enlarge collision clearance.
 const now=new T.Box3().setFromObject(g),ns=now.getSize(new T.Vector3());const scale=Math.min(1,s.x/ns.x,s.y/ns.y,s.z/ns.z);if(scale<1){g.children.forEach(o=>{o.position.multiplyScalar(scale);o.scale.multiplyScalar(scale)});}
}


          var re = new Be(), mi = new Be(), Oh = new Be();
          ye.add(re, mi, Oh);
          var Ha = new is({ color: 16771037, roughness: 0.3, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.24 }), wn = new je({ color: 3420478, roughness: 0.4, metalness: 0.25 }), zh = new je({ color: 2499633, roughness: 0.88 }), kh = new je({ color: 16771277, emissive: 16767404, emissiveIntensity: 1.1, roughness: 0.35 }), Vh = new je({ color: 10873559, emissive: 7655870, emissiveIntensity: 0.75, roughness: 0.4 }), sb = [];
          function Ga(s, t, e, n = re) {
            let i = Mn(0.023, 0.023, 0.012, s, t, e, bn, n, 10);
            i.rotation.x = Math.PI / 2;
            let r = Bn(0.025, 4e-3, 4e-3, s, t, e + 8e-3, wn, n);
            r.castShadow = false, sb.push(i);
          }
          Me(4.64, 0.64, 4.64, 0, 0.32, 0, Oi, re, 0.15);
          Me(4.72, 0.1, 4.72, 0, 0.075, 0, wn, re, 0.045);
          for (let s of [-1.95, 1.95]) for (let t of [-1.95, 1.95]) Mn(0.15, 0.17, 0.09, s, 0.015, t, zh, re), Me(0.2, 3.55, 0.2, s / 1.95 * 2.2, 2.4, t / 1.95 * 2.2, Oi, re, 0.06);
          for (let s of [-2.11, 2.11]) for (let t of [-2.11, 2.11]) Me(0.025, 3.2, 0.025, s, 2.38, t, kh, re, 0.01), Me(0.28, 0.14, 0.28, s * 1.042, 4.12, t * 1.042, Ha, re, 0.04);
          Me(4.76, 0.54, 4.76, 0, 4.47, 0, Oi, mi, 0.17);
          Me(4.64, 0.1, 4.64, 0, 4.16, 0, bn, mi, 0.04);
          Me(4.39, 0.055, 4.39, 0, 4.09, 0, wn, mi, 0.025);
          Me(4.31, 0.34, 0.055, 0, 4.48, 2.392, wn, mi, 0.08);
          var rb = Qr(1024, 128, (s, t, e) => {
            s.fillStyle = "#28242e", s.fillRect(0, 0, t, e), s.fillStyle = "#ffe7dd", s.font = "600 51px sans-serif", s.textAlign = "center", s.fillText("C O T T O N   A R C A D E", t / 2, 66), s.fillStyle = "#c7a6a8", s.font = "18px sans-serif", s.fillText("A LITTLE FRIEND, A LITTLE HAPPINESS", t / 2, 102);
          });
          no(rb, 4.13, 0.31, 0, 4.48, 2.425, mi);
          for (let s = 0; s < 15; s++) Mn(0.018, 0.018, 0.018, -2.05 + s * 0.293, 4.2, 2.35, kh, mi, 8).rotation.x = Math.PI / 2;
          var bf = new is({ color: 15004410, transparent: true, opacity: 0.065, metalness: 0.1, roughness: 0.13, envMapIntensity: 0.65, depthWrite: false, side: an });
          for (let s of [-2.2, 2.2]) {
            let t = Bn(0.018, 3.33, 4.38, s, 2.36, 0, bf, re);
            t.castShadow = false, Va(0.08, 4.35, 4.58, s + Math.sign(s) * 0.055, 2.12, 0);
          }
          for (let s of [-2.2, 2.2]) {
            let t = Bn(4.38, 3.33, 0.018, 0, 2.36, s, bf, re);
            t.castShadow = false, Va(4.58, 4.35, 0.08, 0, 2.12, s + Math.sign(s) * 0.055);
          }
          for (let s of [-2.12, 2.12]) {
            Me(0.045, 3.33, 0.05, s, 2.36, 2.205, wn, re, 0.02);
            for (let t of [0.88, 3.81]) Ga(s, t, 2.237);
          }
          var Mf = { wall: 2.185, floor: 0.78, ceiling: 3.88, binFloor: 0.18, hole: { x0: -2.12, x1: -0.64, z0: 0.54, z1: 2.12 } };
const special=()=>Pe.mode==='ball'||Pe.mode==='bridge';
const ballGame=()=>Pe.mode==='ball';
const defaultGuide=jt('guide').innerHTML;
const deck=[],deckBodies=[],panZ=.66,radius=.149,railZ=.58,railY=1.58;
let companions=[],flying=[],paid=false;let carried=null,shot=null,prize=null,dropTimer=0,settled=0,resultText='',rebounds=0;
const cardboard=new ir('paper'),bar=new ir('rod');vn.addContactMaterial(new ContactMaterial(cardboard,bar,{friction:.075,restitution:.04}));
const rubber=new ir('ping'),rim=new ir('rim');
vn.addContactMaterial(new ContactMaterial(rubber,rim,{friction:.19,restitution:.60}));
vn.addContactMaterial(new ContactMaterial(rubber,rubber,{friction:.14,restitution:.64}));
function specialField(rail,deco){
  if(!special())return;
  const plum=Wa(0x393456),gold=Wa(0xf7c678),milk=Wa(0xfff2d9),rose=Wa(0xe96882);
  const block=(x,y,z,w,h,d,mat,bouncy=false)=>{
    rail(x,y,z,w,h,d,mat);
    if(bouncy)cottonRailParts.at(-1).body.material=rim;
  };
  const disc=(x,y,z,r,h,mat)=>deco(Mn(r,r,h,x,y,z,mat));
  if(!ballGame()){
    deco(Me(4.3,.015,4.3,0,.642,0,milk));
    // The only supports across the empty drop space are two parallel rods.
    for(const z of [-1.72,-1.12,-railZ,railZ,1.13]){
      const mesh=Mn(.067,.067,4.35,0,railY,z,bn);
      mesh.rotation.z=Math.PI/2;
      const body=new Wt({mass:0,material:bar,shape:new Rod(.067,.067,4.35,20),position:new S(0,railY,z)});
      body.quaternion.setFromEuler(0,0,Math.PI/2);vn.addBody(body);
      cottonRailParts.push({mesh,body});
      for(const side of [-1,1]){
        deco(Me(.18,.26,.29,2.09*side,railY,z,plum));
        for(let i=0;i<3;i++){
          const band=Mn(.07,.07,.047,side*(1.96-i*.15),railY,z,i===0?gold:milk);
          band.rotation.z=Math.PI/2;deco(band);
        }
      }
    }
    for(const x of [-2.1,2.1]){const m=Mn(.046,.046,4.22,x,railY,0,bn);m.rotation.x=Math.PI/2;deco(m);}
    return;
  }
  const grass=Qr(256,256,(ctx,w,h)=>{
    ctx.fillStyle='#577d53';ctx.fillRect(0,0,w,h);
    for(let n=0;n<13000;n++){ctx.fillStyle=['#92a95a','#385f44','#72a25e'][n%3];ctx.fillRect(Math.random()*w,Math.random()*h,1,3)}
  });
  grass.wrapS=grass.wrapT=T.RepeatWrapping;grass.repeat.set(4,4);
  block(0,.61,0,4.38,.14,4.38,new je({map:grass,color:0x71976a}));
  block(0,1.23,-1.38,3.08,.16,1.07,Wa(0xd5ae87));
  // A continuous clear collider behind each wire grid keeps balls inside.
  const clear=new Ri({visible:false}),lineMat=new T.LineBasicMaterial({color:0xf5ede3}),lines=[];
  function fence(x,y,z,w,h,side){
    const a=side?0:w,d=side?w:0;
    block(x,y,z,a||.04,h,d||.04,clear);
    const n=Math.ceil(w/.15);
    for(let i=0;i<=n;i++){const u=i/n-.5;lines.push(x+a*u,y-h/2,z+d*u,x+a*u,y+h/2,z+d*u)}
    for(let j=0;j<=5;j++)lines.push(x-a/2,y+h*(j/5-.5),z-d/2,x+a/2,y+h*(j/5-.5),z+d/2);
    deco(Bn(a||.023,.024,d||.023,x,y+h/2,z+d*0,milk));
  }
  for(let z of [-1.89,-.87])fence(0,1.63,z,3.05,.65,false);
  for(let x of [-1.51,1.51]){
    fence(x,1.63,-1.38,1.04,.65,true);
    deco(Bn(.09,.54,.93,x,.94,-1.38,milk));
  }
  for(let x of [-1.42,1.42])fence(x,1.07,.61,2.87,.78,true);
  fence(0,1.07,2.04,2.85,.78,false);
  const wireGeo=new Oe();wireGeo.setAttribute('position',new T.Float32BufferAttribute(lines,3));
  const wires=new T.LineSegments(wireGeo,lineMat);ye.add(wires);deco(wires);
  disc(1.84,1.15,-1.42,.31,.93,rose);disc(1.84,1.63,-1.42,.33,.04,milk);
  // One sampled surface drives both the metal pan and its collision shape.
  const wells=[[0,0]],N=72,size=2.1/N,grid=[],xyz=[],rgb=[],faces=[];
  for(let ring=1;ring<=2;ring++)for(let i=0;i<8*ring;i++){
    const a=i*Math.PI/(4*ring);wells.push([.412*ring*Math.cos(a),.412*ring*Math.sin(a)]);
  }
  block(0,.936,panZ,.264,.08,.264,new Ri({visible:false}),true);disc(0,.971,panZ,.154,.01,new Ri({color:0xff2141}));
  const iron=new Bt(0x353545),scarlet=new Bt(0xf12043);
  for(let i=0;i<=N;i++){
    grid[i]=[];
    for(let j=0;j<=N;j++){
      const x=i*size-1.05,z=1.05-j*size,r=Math.hypot(x,z);
      const d=Math.min(...wells.map(([a,b])=>Math.hypot(x-a,z-b)));
      const y=r<.19?.17+.22*hs.clamp((r-.145)/.045,0,1):r>1.02?Math.max(0,.39-12*(r-1.02)):.39-.127*Math.max(0,1-(d/.187)**2)**1.35;
      grid[i][j]=y;xyz.push(x,y,z);rgb.push(...(r<.183?scarlet:iron).toArray());
      const k=i*(N+1)+j;
      if(i&&j&&r<1.018)faces.push(k-N-2,k-1,k-N-1,k-1,k,k-N-1);
    }
  }
  const geo=new Oe();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(faces);geo.computeVertexNormals();
  const pan=new Zt(geo,new je({vertexColors:true,metalness:.25,roughness:.38}));pan.position.set(0,.68,panZ);ye.add(pan);
  const panBody=new Wt({mass:0,collisionFilterMask:1,material:rim,shape:new Heightfield(grid,{elementSize:size}),position:new S(-1.05,.68,panZ+1.05)});
  panBody.quaternion.setFromEuler(-Math.PI/2,0,0);vn.addBody(panBody);cottonRailParts.push({mesh:pan,body:panBody});
  disc(0,.797,panZ,1,.234,Wa(0xd63442));disc(0,.919,panZ,1.016,.041,Wa(0x353545));
  const lip=new Zt(new T.CylinderGeometry(1.035,1.035,.15,96,1,true),Wa(0x30303b));lip.position.set(0,.996,panZ);ye.add(lip);deco(lip);
  const ring=new Zt(new aa(.169,.012,8,40),new Ri({color:0xff3144}));ring.rotation.x=-Math.PI/2;ring.position.set(0,1.052,panZ);ye.add(ring);deco(ring);

}
function addSpecial(type,b,g){
  vn.addBody(b);ye.add(g);g.position.copy(b.position);xn.push({b,g,type});
}
function stockLabel(){
  jt('refill').textContent='공 '+xn.filter(o=>o.inRack).length+'개 · 다시 채우기';
}
function topBall(){
  const d=o=>Math.hypot((o.b.position.x-kt.x)*.55,o.b.position.z-kt.z);
  const candidates=xn.filter(o=>o.inRack&&d(o)<.29);
  const top=Math.max(...candidates.map(o=>o.b.position.y));
  return candidates.filter(o=>o.b.position.y>top-.08).sort((a,b)=>d(a)-d(b))[0];
}
function stockBalls(){
  // Nine rows below and eight staggered rows above, with one open corner.
  for(let k=0;k<Pe.count;k++){
    const layer=k>=27?1:0,i=k%3-1,j=Math.floor((k-27*layer)/3)-4+layer*.5;
    const b=new Wt({mass:.045,collisionFilterGroup:2,sleepTimeLimit:.35,sleepSpeedLimit:.075,material:rubber,shape:new PingSphere(radius),position:new S(j*.316,1.465+layer*.27,-1.38+i*.309),linearDamping:.09,angularDamping:.21});
    const g=new Zt(new Vr(radius,22,16),Wa([0x149d87,0x42d49b,0x036964,0x128989][(k*7+layer)%4]));g.castShadow=true;
    b.addEventListener('collide',ev=>{
      if(shot?.b===b && Math.abs(ev.contact.getImpactVelocityAlongNormal())>.9){
        if(vn.time-(b.lastTone??-1)>.085){b.lastTone=vn.time;rebounds++;Nf(490+rebounds*30)}
      }
    });
    addSpecial(['탁구공',0,'cottonBall'],b,g);xn.at(-1).inRack=true;
  }
  stockLabel();
}
function loadSpecial(){
  companions=[];flying=[];paid=false;carried=shot=null;cottonSettleUntil=0;
  const pool=specialPrizeChoice?exclusiveProducts.filter(t=>t[2]===specialPrizeChoice):exclusiveProducts;
  prize=pool[Math.floor(Math.random()*pool.length)];
  const doll=Bh(prize).g;
  const bb=new Hn().setFromObject(doll),center=bb.getCenter(new B()),size=bb.getSize(new B());
  const scale=(ballGame()?.56:.58)/Math.max(size.x,size.y,size.z);
  doll.scale.multiplyScalar(scale);doll.position.addScaledVector(center,-scale);
  const mount=new Be();mount.add(doll);
  if(ballGame()){
    mount.position.set(1.84,1.66+size.y*scale/2,-1.42);ye.add(mount);
    cottonRailParts.push({mesh:mount,display:true});stockBalls();
  }else{
    const shell=new Be(),gift=Wa(0xfbe2d8),cream=Wa(0xffeccb);
    for(const y of [-.115,.115])Me(.75,.24,1.50,0,y,0,gift,shell,.105);
    const wrap=new is({color:0xfffbff,roughness:.19,clearcoat:1,transparent:true,opacity:.23,depthWrite:false});
    const film=Me(.774,.499,1.536,0,0,0,wrap,shell,.09);
    const v=film.geometry.attributes.position;
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),z=v.getZ(i);
      v.setY(i,v.getY(i)+.012*Math.sin(x*58+z*9)*(Math.abs(z)**4+Math.abs(x)));
    }
    film.geometry.computeVertexNormals();
    for(const z of [-.61,.61])Me(.77,.49,.085,0,0,z,cream,shell,.012);
    const art=Qr(256,384,(c,w,h)=>{
      c.fillStyle='#fff5dc';c.fillRect(0,0,w,h);c.fillStyle='#833858';c.textAlign='center';
      c.font='bold 28px sans-serif';c.fillText('COTTON',128,60);
      c.font='118px sans-serif';c.fillText(prize[3],128,223);
      c.font='bold 27px sans-serif';c.fillText(prize[0],128,308);
    });
    no(art,.66,1.05,0,.242,0,shell).rotation.x=-Math.PI/2;
    for(const side of [-1,1])Me(.014,.31,.94,.38*side,0,0,cream,shell,.005);
    const b=new Wt({mass:.48,material:cardboard,shape:new fs(new S(.38,.24,.76)),position:new S(0,railY+.31,0),angularDamping:.32,linearDamping:.2});
    addSpecial(prize,b,shell);
    // Show the contents on a wall shelf outside the playing lane.
    mount.position.set(1.57,1.94+size.y*scale/2,-1.84);
    ye.add(mount);cottonRailParts.push({mesh:mount,display:true});
    cottonRailParts.push({mesh:Me(.95,.09,.67,1.57,1.89,-1.84,Wa(0xffdeb0))});
  }
  updateHint();
}
function updateHint(){
  const picker=jt('specialPrizePicker');if(picker){picker.hidden=!special();picker.style.display=special()?'block':'none'}
  jt('refill').textContent=ballGame()?'공 다시 채우기':special()?'상자 재배치':'인형 재배치';
  if(ballGame())stockLabel();
  jt('guide').innerHTML=special()?'<b>경품 · '+prize[0]+'</b>　'+(ballGame()?'뒤쪽 공의 중심을 조준하면 흔들림이 줄어요. 빨간 홈에 멈추면 성공!':'상단 시점에서 상자 한쪽 모서리를 노려 두 봉 사이로 떨어뜨리세요.')+'<br>1회 1코인 · 방향키 또는 WASD 이동 · 뽑기 또는 Space':defaultGuide;
}
function handStrike(){
  const b=xn[0]?.b;if(!b)return;
  const local=b.pointToLocalFrame(new S(kt.x,b.position.y,kt.z));
  if(Math.abs(local.x)>.68||Math.abs(local.z)>.82)return;
  // Lift and draw the contacted end toward the closing arm, preserving rotation.
  const x=hs.clamp(local.x,-.38,.38),z=hs.clamp(local.z,-.76,.76);
  const point=b.vectorToWorldFrame(new S(x*.22,0,z*.96));
  const pull=b.vectorToWorldFrame(new S(hs.clamp(local.x*1.28,-.61,.61),0,hs.clamp(local.z*.15,-.12,.12)));
  b.wakeUp();b.applyImpulse(new S(0,.68,0)); 
  xn[0].hook={pull,point,delay:.075};
  resultText='상자 위치를 확인해 보세요';
}
function playSpecial(dt,e){
  if(Ie==='idle')return;
  const box=xn[0];
  if(box?.hook&&(box.hook.delay-=dt)<=0){
    const {point,pull}=box.hook;pull.y=0;
    box.b.applyImpulse(pull,point);box.hook=null;
  }
  if(Ie==='down'){
    or=1.02;kt.y-=dt*1.42;
    let stop=1.54;
    if(ballGame())stop=kt.z<-.64?(topBall()?.b.position.y??1.475)+.52:1.92;
    else if(xn.length){xn[0].b.updateAABB();stop=Math.max(1.91,xn[0].b.aabb.upperBound.y+.31)}
    if(kt.y<=stop){Ie='close';ps=0;Nf(180)}
  }else if(Ie==='close'){
    ps+=dt;or=Math.max(ballGame()?.34:.16,1.02-ps*1.36);
    if(ps>.58){
      resultText='집게가 빗나갔어요';rebounds=settled=dropTimer=0;
      if(ballGame()){
        carried=topBall();
        if(carried){
          paid=false;
          // Select exposed balls inside the scoop volume; never truncate by count.
          companions=xn.filter(o=>o.inRack&&o!==carried&&Math.abs(o.b.position.x-kt.x)<.64&&Math.abs(o.b.position.z-kt.z)<.38&&Math.abs(o.b.position.y-carried.b.position.y)<.15);
          const group=[carried,...companions];
          group.forEach(o=>{o.holdX=o.b.position.x-kt.x;o.holdZ=o.b.position.z-kt.z;o.inRack=false;o.b.wakeUp();o.b.type=Wt.KINEMATIC;o.b.collisionResponse=false;o.b.velocity.setZero();o.b.angularVelocity.setZero()});
          carried.offset=Math.hypot(carried.b.position.x-kt.x,carried.b.position.z-kt.z);carried.inRack=false;stockLabel();
          const b=carried.b;b.wakeUp();b.type=Wt.KINEMATIC;b.collisionResponse=false;b.velocity.setZero();b.angularVelocity.setZero();
          resultText=(1+companions.length)+'개 공을 함께 옮기는 중';
        }
      }else handStrike();
      Fe(resultText);Ie='up';Nf(275);
    }
  }else if(Ie==='up'){
    kt.y=Ih(kt.y,3.65,dt*1.52);if(kt.y>=3.65)Ie='return';
  }else if(Ie==='return'){
    kt.x=Ih(kt.x,0,e);kt.z=Ih(kt.z,ballGame()?panZ:0,e);
    if(!kt.x&&kt.z===(ballGame()?panZ:0)){Ie='release';ps=0}
  }else if(Ie==='release'){
    ps+=dt;or=Math.min(1.02,or+dt*2.8);
    if(carried&&ps>.12){
      for(const o of companions){o.b.type=Wt.DYNAMIC;o.b.collisionFilterGroup=1;o.b.collisionResponse=true;o.b.wakeUp();o.b.velocity.set((Math.random()-.5)*.16,-.14,(Math.random()-.5)*.16);o.timer=0;o.rest=0;flying.push(o)}companions=[];

      shot=carried;carried=null;
      const b=shot.b;b.type=Wt.DYNAMIC;b.collisionFilterGroup=1;b.collisionResponse=true;b.wakeUp();
      const scatter=.114+shot.offset*1.45;
      b.position.set(shot.holdX||0,kt.y-.5,panZ+(shot.holdZ||0));
      b.velocity.set(sw.x*.09+(Math.random()-.5)*scatter,-.14,sw.z*.09+(Math.random()-.5)*scatter);
      Fe('공이 멈출 때까지 기다려 주세요');resultText='빨간 홈을 벗어났어요';
    }
    if(shot){
      dropTimer+=dt;
      const b=shot.b,p=b.position;
      settled=b.velocity.length()<.17&&p.y<1.14?settled+dt:0;
      if(settled>.32&&Math.hypot(p.x,p.z-panZ)<.134&&p.y>1.02){
        if(!paid){shot.won=true;shot.type=prize;paid=true}shot=null;return;
      }
      if(settled>.32||dropTimer>6){
        if(p.z<-.83||p.y>1.36||Math.abs(p.x)>1.45)shot.discard=true;
        shot=null;
      }
    }
    for(let i=flying.length-1;i>=0;i--){
      const o=flying[i],b=o.b,p=b.position;o.timer+=dt;
      o.rest=b.velocity.length()<.17&&p.y<1.14?o.rest+dt:0;
      if(o.rest>.32||o.timer>6){
        if(o.rest>.32&&Math.hypot(p.x,p.z-panZ)<.134&&p.y>1.02&&!paid){o.won=true;o.type=prize;paid=true}
        if(p.z<-.83||p.y>1.36||Math.abs(p.x)>1.45)o.discard=true;
        flying.splice(i,1);
      }
    }
    if(ps>.64&&!shot&&!carried&&!flying.length){
      Ie='idle';wb();jt('grab').disabled=false;
      if(!Gh)Fe(resultText);
      if(!xn.length||Gh){Af();Cf();Hh()}
      else if(ballGame()&&!xn.some(o=>o.inRack)){stockBalls();Fe('공을 다시 채웠어요')}
      kt.x=0;kt.z=ballGame()?-1.38:0;
    }
  }
  if(carried)for(const o of [carried,...companions]){o.b.position.set(kt.x+(o.holdX||0)+sw.x*.42,kt.y-.5,kt.z+(o.holdZ||0)-sw.z*.42);o.b.aabbNeedsUpdate=true}
}
function disposeGamePiece(o){
  o.g.traverse(t=>{if(t.isMesh){t.geometry.dispose();if(t.material?.map?.image?.height===384)t.material.map.dispose()}});
}
function checkDrop(o){
  if(ballGame())return o.won;
  const b=o.b;b.updateAABB();
  if(!o.crossed&&b.position.y<railY&&Math.abs(b.position.z)<railZ-.06)o.crossed=true;
  if(b.aabb.upperBound.y<railY-.068){
    if(o.crossed&&ka)return true;
    o.discard=true;resultText='봉 바깥으로 떨어졌어요';
  }
  return false;
}
const targetMark=new Zt(new aa(.105,.016,8,32),new Ri({color:0x24ffdb,depthTest:false,transparent:true,opacity:.9,depthWrite:false}));
targetMark.rotation.x=-Math.PI/2;targetMark.renderOrder=20;ye.add(targetMark);
function aimSpecial(){
  targetMark.visible=special()&&Ie==='idle';
  if(!targetMark.visible)return;
  const box=xn[0]?.b;
  let height=kt.z<-.8?1.93:1.23;
  if(!ballGame()&&box){box.updateAABB();height=box.aabb.upperBound.y+.02}
  targetMark.position.set(kt.x,height,kt.z);
}

          Va(4.4, 0.24, 4.4, 0, 4, 0);
          function io(s, t, e, n, i, r, o) {
deck.push(Bn(s,t,e,n,i,r,o));deckBodies.push(Va(s,t,e,n,i,r));
          }
          io(2.8, 0.12, 4.32, 0.76, 0.72, 0, Fh);
          io(1.52, 0.12, 2.7, -1.4, 0.72, -0.81, Fh);
          io(1.52, 0.12, 1.62, -1.4, 0.12, 1.35, wn);
          io(1.52, 0.035, 0.045, -1.4, 0.7975, 0.54, Oi);
          io(0.045, 0.035, 1.62, -0.64, 0.7975, 1.35, Oi);
deck.push(Me(1.58, 0.025, 0.06, -1.4, 0.815, 0.54, Vh, re, 0.012));
deck.push(Me(0.06, 0.025, 1.62, -0.64, 0.815, 1.35, Vh, re, 0.012));
          Me(1.6, 0.42, 0.08, -1.4, 0.34, 2.332, wn, re, 0.075);
          Me(1.36, 0.26, 0.025, -1.4, 0.31, 2.382, zh, re, 0.045);
          var ob = Qr(512, 128, (s, t, e) => {
            s.fillStyle = "#e2eedf", s.font = "bold 36px sans-serif", s.textAlign = "center", s.fillText("P R I Z E   O U T", t / 2, 52), s.font = "19px sans-serif", s.fillText("\u2193  YOUR NEW FRIEND  \u2193", t / 2, 94);
          });
          no(ob, 1.28, 0.25, -1.4, 0.33, 2.404, re);
          for (let s of [-2.13, -0.67]) Ga(s, 0.34, 2.39);
          Me(2.82, 0.25, 0.7, 0.77, 0.88, 2.42, Oi, re, 0.09);
          var ab = Me(2.66, 0.055, 0.6, 0.77, 1.015, 2.42, Ha, re, 0.025);
          ab.rotation.x = 0.1;
          Mn(0.115, 0.13, 0.026, 0.13, 1.065, 2.48, wn, re);
          Mn(0.027, 0.035, 0.17, 0.13, 1.15, 2.48, bn, re);
          var wf = new Zt(new Vr(0.087, 24, 16), Oi);
          wf.position.set(0.13, 1.25, 2.48);
          re.add(wf);
          Mn(0.15, 0.16, 0.035, 1.15, 1.066, 2.48, bn, re);
          Mn(0.125, 0.125, 0.05, 1.15, 1.103, 2.48, Vh, re);
          var cb = Qr(256, 128, (s, t, e) => {
            s.fillStyle = "#252c32", s.fillRect(0, 0, t, e), s.fillStyle = "#b2ffe7", s.font = "bold 31px monospace", s.textAlign = "center", s.fillText("1 CREDIT", 128, 53), s.font = "16px monospace", s.fillText("MAKE A FRIEND", 128, 88);
          }), lb = no(cb, 0.59, 0.3, 0.65, 1.061, 2.42, re);
          lb.rotation.x = -Math.PI / 2 + 0.1;
          Me(0.36, 0.39, 0.035, 1.82, 0.36, 2.345, bn, re, 0.05);
          Me(0.19, 0.035, 0.025, 1.82, 0.44, 2.371, zh, re, 0.015);
          Me(0.12, 0.08, 0.025, 1.82, 0.27, 2.371, wn, re, 0.02);
          Ga(1.7, 0.5, 2.37);
          Ga(1.94, 0.19, 2.37);
          for (let s = 0; s < 8; s++) Me(0.28, 0.018, 0.018, 0.45 + s * 0.16, 0.31, 2.331, wn, re, 6e-3);
          var Sf = new Be();
          ye.add(Sf);
          var cr = no(new We(), 3.85, 2.9, 0, 2.4, -2.187, Oh);
          cr.material.transparent = false;
          cr.material.depthWrite = true;
          var Fa = no(new We(), 2.7, 4.18, 0.76, 0.785, 0, Sf);
          Fa.rotation.x = -Math.PI / 2;
          function hb() {
            let s = { \uB0E0\uB0E0: ["#f3c6b5", "#f7e5d2", "SWEET LITTLE BITES", "BAKERY COLLECTION"], \uC6B0\uC8FC: ["#7778ab", "#303451", "DREAM AMONG STARS", "COSMIC COLLECTION"], \uB3D9\uBB3C: ["#a6b99c", "#e0e6d3", "OUR LITTLE FOREST", "WOODLAND COLLECTION"], \uBCF4\uCEEC\uB85C\uC774\uB4DC: ["#78beba", "#283c46", "SING YOUR HEART OUT", "VIRTUAL SINGER COLLECTION"], \uB79C\uB364: ["#c6a3bc", "#e6d6e5", "A BOX OF SURPRISES", "MIXED COLLECTION"] }[Pe.name] || ({ bridge: ["#f4b8c9", "#513b50", "BRIDGE CHALLENGE", "TWO RAILS"], ball: ["#b7c6ff", "#38365a", "TAKOYAKI CATCH", "LUCKY BALL"], season: ["#f5d7a0", "#214c43", "SEASONAL COLLECTION", "LIMITED EDITION"] }[Pe.mode] || ["#efc6de", "#4b364b", "COTTON ARCADE", "COLLECTION"]), t = Qr(768, 576, (n, i, r) => {
              n.fillStyle = s[1], n.fillRect(0, 0, i, r), n.fillStyle = s[0], n.globalAlpha = 0.2;
              for (let o = 0; o < 24; o++) {
                let a = o * 137 % i, c = o * 211 % r;
                n.beginPath(), n.arc(a, c, 20 + o % 4 * 8, 0, Math.PI * 2), n.fill();
              }
              n.globalAlpha = 1, n.fillStyle = s[0], n.font = "bold 35px sans-serif", n.textAlign = "center", n.fillText(s[2], i / 2, 90), n.font = "16px sans-serif", n.fillText(s[3], i / 2, 123), n.globalAlpha = 0.28, n.lineWidth = 3, n.strokeStyle = s[0], n.strokeRect(22, 22, i - 44, r - 44);
            });
            cr.material.map && cr.material.map.dispose(), cr.material.map = t, cr.material.needsUpdate = true;
            let e = Qr(256, 256, (n, i, r) => {
              n.clearRect(0, 0, i, r), n.strokeStyle = s[0], n.globalAlpha = 0.16, n.lineWidth = 1;
              for (let o = 0; o <= 8; o++) n.beginPath(), n.moveTo(o * 32, 0), n.lineTo(o * 32, r), n.stroke(), n.beginPath(), n.moveTo(0, o * 32), n.lineTo(i, o * 32), n.stroke();
            });
            Fa.material.map.dispose(), Fa.material.map = e, Fa.material.needsUpdate = true, ye.fog = new Jo(Pe.back, 13, 32), Ha.color.set(s[1]), Ef.material.color.set(Pe.back).lerp(new Bt(7828356), 0.2);
          }
          var Ef = Bn(100, 0.1, 100, 0, -0.13, 0, new je({ color: 4142923, roughness: 0.78 }));
          Ef.castShadow = false;
          var xw = Mn(3.6, 3.7, 0.09, 0, -0.045, 0, new je({ color: 2828085, roughness: 0.5, metalness: 0.15 }), ye, 64);
          var cabinetAccent = new je({ color: 15975884, roughness: 0.48, metalness: 0.12 }), cabinetTrim = new je({ color: 7008931, roughness: 0.35, metalness: 0.25 }), cabinetGlow = new je({ color: 16773109, emissive: 16764215, emissiveIntensity: 0.7, roughness: 0.32 });
          var machineDress = new Be();
          ye.add(machineDress);
          Bn(4.74, 0.18, 0.22, 0, 4.03, 2.15, cabinetTrim, machineDress);
          Bn(4.78, 0.16, 0.16, 0, 0.26, 2.18, cabinetTrim, machineDress);
          Bn(4.68, 0.12, 0.14, 0, 3.6, 2.22, cabinetAccent, machineDress);
          for (let s of [-2.14, 2.14]) {
            Bn(0.14, 3.28, 0.12, s, 2.36, 2.18, cabinetAccent, machineDress);
            Bn(0.1, 3.45, 0.1, s, 2.36, -2.17, cabinetTrim, machineDress);
            for (let y of [0.6, 1.2, 1.8, 2.4, 3]) Mn(0.03, 0.03, 0.02, s * 1.005, y, 2.24, cabinetGlow, machineDress, 10).rotation.x = Math.PI / 2;
          }
          for (let s of [-1.35, 0, 1.35]) {
            Bn(0.7, 0.07, 0.1, s, 4.18, 2.2, cabinetAccent, machineDress);
            Mn(0.05, 0.05, 0.03, s, 4.18, 2.255, cabinetGlow, machineDress, 10).rotation.x = Math.PI / 2;
          }
          Bn(0.74, 0.18, 0.26, 0, 1.08, 2.16, cabinetTrim, machineDress);
          Bn(0.54, 0.11, 0.12, 0, 1.11, 2.29, cabinetAccent, machineDress);
          for (let s of [-2, 2]) Me(0.055, 0.055, 4.1, s, 3.91, 0, kh, re, 0.02), Me(0.09, 0.1, 4.1, s, 3.98, 0, bn, re, 0.025);
          var hn = [["\uB538\uAE30 \uD1A0\uB07C", 16295868, "rabbit", "\u{1F430}"], ["\uC6B0\uC720 \uACF0", 15254429, "bear", "\u{1F9F8}"], ["\uC18C\uB2E4 \uACE0\uC591\uC774", 10868456, "cat", "\u{1F431}"], ["\uB808\uBAAC \uBCD1\uC544\uB9AC", 16768117, "bird", "\u{1F425}"], ["\uD3EC\uB3C4 \uD1A0\uB07C", 12956397, "rabbit", "\u{1F430}"], ["\uBBFC\uD2B8 \uACF0", 10476739, "bear", "\u{1F9F8}"], ["\uBCF5\uC22D\uC544 \uACE0\uC591\uC774", 16759451, "cat", "\u{1F431}"], ["\uBCC4\uBE5B \uBCD1\uC544\uB9AC", 16773039, "bird", "\u{1F425}"]], ub = [["\uCD08\uCF54", 9594700], ["\uBC14\uB2D0\uB77C", 16048060], ["\uB77C\uBCA4\uB354", 12100066], ["\uB9D0\uCC28", 10337153], ["\uBE14\uB8E8\uBCA0\uB9AC", 8493003], ["\uCCB4\uB9AC", 15170190]];
          for (let [s, t] of ub) for (let [e, n, i] of [["rabbit", "\u{1F430}", "\uD1A0\uB07C"], ["bear", "\u{1F9F8}", "\uACF0"], ["cat", "\u{1F431}", "\uACE0\uC591\uC774"], ["bird", "\u{1F425}", "\uBCD1\uC544\uB9AC"]]) hn.push([s + " " + i, t, e, n]);
          var gs = new Vr(1, 24, 16), xn = [];
          function ar(s, t, e, n, i, r, o, a) {
            let c = new Zt(gs, a);
            return c.position.set(t, e, n), c.scale.set(i, r, o), s.add(c), c.castShadow = true, c.receiveShadow = true, c;
          }
          var db = hn.slice();
          hn.length = 0;
          var fb = [["\uB0E0\uB0E0", "\uC0C8\uC6B0\uD280\uAE40", "shrimp", 15115081, 0.35, 0.8, "\u{1F364}"], ["\uB0E0\uB0E0", "\uC2DD\uBE75", "bread", 15315822, 0.34, 0.65, "\u{1F35E}"], ["\uB0E0\uB0E0", "\uD478\uB529", "pudding", 16108648, 0.39, 0.48, "\u{1F36E}"], ["\uB0E0\uB0E0", "\uB9CC\uB450", "dumpling", 16246733, 0.27, 0.6, "\u{1F95F}"], ["\uB0E0\uB0E0", "\uC8FC\uBA39\uBC25", "rice", 16183516, 0.4, 0.6, "\u{1F359}"], ["\uB0E0\uB0E0", "\uBD95\uC5B4\uBE75", "fish", 12945998, 0.33, 0.65, "\u{1F41F}"], ["\uB0E0\uB0E0", "\uACC4\uB780\uD504\uB77C\uC774", "egg", 16775135, 0.22, 0.3, "\u{1F373}"], ["\uB0E0\uB0E0", "\uC18C\uAE08\uBE75", "roll", 14262363, 0.3, 0.62, "\u{1F950}"], ["\uB0E0\uB0E0", "\uB538\uAE30\uCF00\uC774\uD06C", "cake", 16769751, 0.32, 0.65, "\u{1F370}"], ["\uB0E0\uB0E0", "\uD0C0\uCF54\uC57C\uB07C", "tako", 14262363, 0.33, 0.48, "\u{1F7E4}"], ["\uC6B0\uC8FC", "\uC678\uACC4\uC778", "alien", 10803589, 0.28, 0.65, "\u{1F47D}"], ["\uC6B0\uC8FC", "\uD1A0\uC131", "saturn", 15517568, 0.35, 0.72, "\u{1FA90}"], ["\uC6B0\uC8FC", "\uB2EC", "moon", 16375968, 0.31, 0.68, "\u{1F319}"], ["\uC6B0\uC8FC", "\uBCC4", "star", 16766571, 0.26, 0.65, "\u2B50"], ["\uC6B0\uC8FC", "\uC6B0\uC8FC\uBE44\uD589\uC0AC", "astronaut", 15987177, 0.55, 0.74, "\u{1F9D1}\u200D\u{1F680}"], ["\uC6B0\uC8FC", "UFO", "ufo", 10266585, 0.38, 0.65, "\u{1F6F8}"], ["\uC6B0\uC8FC", "\uC6B4\uC11D", "meteor", 9993346, 0.52, 0.52, "\u2604\uFE0F"], ["\uC6B0\uC8FC", "\uBE14\uB799\uD640", "hole", 3813720, 0.45, 0.65, "\u{1F30C}"], ["\uC6B0\uC8FC", "\uD0DC\uC591", "sun", 16233299, 0.4, 0.68, "\u2600\uFE0F"], ["\uC6B0\uC8FC", "\uC6B0\uC8FC\uD1A0\uB07C", "spaceRabbit", 11974631, 0.35, 0.85, "\u{1F430}"], ["\uB3D9\uBB3C", "\uCE74\uD53C\uBC14\uB77C", "capy", 12159584, 0.55, 0.65, "\u{1F9AB}"], ["\uB3D9\uBB3C", "\uBB3C\uBC94", "seal", 14935526, 0.43, 0.44, "\u{1F9AD}"], ["\uB3D9\uBB3C", "\uC218\uB2EC", "otter", 10319445, 0.42, 0.65, "\u{1F9A6}"], ["\uB3D9\uBB3C", "\uC624\uB9AC", "duck", 16110959, 0.32, 0.61, "\u{1F986}"], ["\uB3D9\uBB3C", "\uD584\uC2A4\uD130", "hamster", 15386529, 0.34, 0.59, "\u{1F439}"], ["\uB3D9\uBB3C", "\uACE0\uC591\uC774", "cat", 15253442, 0.33, 0.7, "\u{1F431}"], ["\uB3D9\uBB3C", "\uD1A0\uB07C", "rabbit", 16180703, 0.3, 0.9, "\u{1F430}"], ["\uB3D9\uBB3C", "\uD310\uB2E4", "panda", 16051941, 0.49, 0.65, "\u{1F43C}"], ["\uB3D9\uBB3C", "\uACE0\uC2B4\uB3C4\uCE58", "hedgehog", 10121305, 0.4, 0.52, "\u{1F994}"], ["\uB3D9\uBB3C", "\uAC1C\uAD6C\uB9AC", "frog", 10537336, 0.35, 0.53, "\u{1F438}"], ["\uBCF4\uCEEC\uB85C\uC774\uB4DC", "\uD558\uCE20\uB124 \uBBF8\uCFE0", "miku", 4373687, 0.43, 0.85, "\u{1F3A4}"], ["\uBCF4\uCEEC\uB85C\uC774\uB4DC", "\uCE74\uAC00\uBBF8\uB124 \uB9B0", "rin", 15321176, 0.33, 0.85, "\u{1F3A4}"], ["\uBCF4\uCEEC\uB85C\uC774\uB4DC", "\uCE74\uAC00\uBBF8\uB124 \uB80C", "len", 15321176, 0.34, 0.85, "\u{1F3A4}"], ["\uBCF4\uCEEC\uB85C\uC774\uB4DC", "\uBA54\uAD6C\uB9AC\uB124 \uB8E8\uCE74", "luka", 15178687, 0.45, 0.85, "\u{1F3A4}"], ["\uBCF4\uCEEC\uB85C\uC774\uB4DC", "KAITO", "kaito", 4287927, 0.44, 0.82, "\u{1F3A4}"], ["\uBCF4\uCEEC\uB85C\uC774\uB4DC", "MEIKO", "meiko", 10379596, 0.39, 0.8, "\u{1F3A4}"]];
          for (let [s, t, e, n, i, r, o] of fb) hn.push([t, n, e, o, s, i, r]);
          var cottonBase = hn.filter((t) => t.length >= 7), cottonSeasonNames = ["\uBD04 \xB7 \uBC9A\uAF43", "\uC5EC\uB984 \xB7 \uBC14\uCE89\uC2A4", "\uAC00\uC744 \xB7 \uD560\uB85C\uC708", "\uACA8\uC6B8 \xB7 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4"], cottonSeason = Math.floor(((/* @__PURE__ */ new Date()).getMonth() + 10) % 12 / 3), cottonRare = [], cottonSeasonal = [];
          for (const base of cottonBase.filter((t) => t[4] !== "\uBCF4\uCEEC\uB85C\uC774\uB4DC")) {
            for (const [label, color] of [["\uB808\uC5B4", 15968719], ["\uC2DC\uD06C\uB9BF", 12955887]]) {
              let v = base.slice();
              v[0] = label + " " + base[0];
              v[1] = color;
              v[7] = label;
              cottonRare.push(v);
            }
          }
          for (let j = 0; j < 4; j++) {
            for (const kind of ["rabbit", "star", "seal", "cat", "panda", "duck", "hamster", "otter", "hedgehog"]) {
              let v = cottonBase.find((t) => t[2] === kind && t.length >= 7).slice();
              v[0] = cottonSeasonNames[j] + " " + v[0];
              v[1] = [16102862, 9361626, 15115100, 12048827][j];
              v[4] = "\uC2DC\uC98C";
              v[7] = "\uC2DC\uC98C";
              v[8] = j;
              cottonSeasonal.push(v);
            }
          }
          var exclusiveProducts=[["코튼 탐사 로봇", 11919323, "robot", "🤖", "스페셜", 0.3, 0.4], ["태엽 우체부", 16039797, "robot", "🤖", "스페셜", 0.3, 0.4], ["별빛 구조 로봇", 10926571, "robot", "🤖", "스페셜", 0.3, 0.4], ["딸기 정원 로봇", 15968184, "robot", "🤖", "스페셜", 0.3, 0.4], ["구름 드래곤", 12695524, "dragon", "🐲", "스페셜", 0.3, 0.4], ["민트 드래곤", 9752502, "dragon", "🐲", "스페셜", 0.3, 0.4], ["달빛 유령", 11389162, "ghost", "👻", "스페셜", 0.3, 0.4], ["복숭아 유령", 15972264, "ghost", "👻", "스페셜", 0.3, 0.4], ["별잠 곰", 14599575, "moonbear", "🐻", "스페셜", 0.3, 0.4], ["오로라 곰", 12043505, "moonbear", "🐻", "스페셜", 0.3, 0.4]];exclusiveProducts.push(...snowDesigns.map(d=>['유키미쿠 '+d.year+' · '+d.name,d.hair,'snow'+d.year,'❄️','유키미쿠',.3,.4]));hn.push(...cottonRare, ...cottonSeasonal,...exclusiveProducts);
const prizePicker=document.createElement('label');prizePicker.id='specialPrizePicker';prizePicker.hidden=true;prizePicker.style.cssText='display:none;text-align:center;margin:10px';prizePicker.textContent='스페셜 경품 선택 ';
const prizeSelect=document.createElement('select');prizeSelect.id='specialPrizeSelect';prizeSelect.style.cssText='max-width:70%;padding:9px;border-radius:10px;font:inherit;background:#fff4fa;color:#55354e';
for(const [value,title] of [['','전체 랜덤'],['robot','오리지널 로봇'],['dragon','구름·민트 드래곤'],['ghost','달빛·복숭아 유령'],['moonbear','별잠·오로라 곰'],...snowDesigns.map(d=>['snow'+d.year,'유키미쿠 '+d.year+' · '+d.name])]){let o=document.createElement('option');o.value=value;o.textContent=title;prizeSelect.append(o)}
prizePicker.append(prizeSelect);jt('machines').after(prizePicker);
prizeSelect.onchange=()=>{if(Ie!=='idle'){prizeSelect.value=specialPrizeChoice;Fe('이번 플레이가 끝난 뒤 경품을 바꿔 주세요');return}specialPrizeChoice=prizeSelect.value;if(special()){Af();Cf();Hh();Fe('선택한 경품으로 준비했어요')}};

          var hr = [{ name: "\uB0E0\uB0E0", color: 16033981, floor: 16771534, back: 4469050, claw: 1.48, grip: 0.53, force: 49, speed: 1.5, count: 33, range: 1.6 }, { name: "\uC6B0\uC8FC", color: 6902938, floor: 10392015, back: 1512750, claw: 1.32, grip: 0.46, force: 42, speed: 1.35, count: 29, range: 1.4 }, { name: "\uB3D9\uBB3C", color: 10993537, floor: 16773846, back: 3359803, claw: 1.55, grip: 0.57, force: 52, speed: 1.4, count: 37, range: 1.6 }, { name: "\uBCF4\uCEEC\uB85C\uC774\uB4DC", color: 4308409, floor: 4344148, back: 1518130, claw: 1.34, grip: 0.47, force: 44, speed: 1.6, count: 12, range: 1.45 }, { name: "\uB79C\uB364", color: 14460125, floor: 16115196, back: 3417407, claw: 1.65, grip: 0.59, force: 51, speed: 1.3, count: 41, range: 1.7 }], Pe = hr[0], Oa = document.createElement("canvas");
          Oa.width = Oa.height = 256;
          var en = Oa.getContext("2d");
          en.fillStyle = "#f2f0ed";
          en.fillRect(0, 0, 256, 256);
          var Th = 93, Ah = () => (Th = Math.imul(Th, 1664525) + 1013904223 >>> 0, Th / 4294967296);
          for (let s = 0; s < 256; s += 4) for (let t = 0; t < 256; t += 4) en.strokeStyle = (t + s) % 8 ? "#e5e3df" : "#fffdf8", en.lineWidth = 0.7, en.beginPath(), en.moveTo(t, s + 1), en.quadraticCurveTo(t + 2, s - 1, t + 3, s + 3), en.stroke();
          for (let s = 0; s < 15e3; s++) {
            let t = Ah() * 256, e = Ah() * 256;
            en.strokeStyle = s % 3 ? "rgba(255,255,255,.16)" : "rgba(110,95,80,.045)", en.lineWidth = 0.45, en.beginPath(), en.moveTo(t, e), en.lineTo(t + Ah() * 1.6 - 0.8, e + 1.6), en.stroke();
          }
          var xs = new Dr(Oa);
          xs.colorSpace = Ye;
          xs.wrapS = xs.wrapT = Ar;
          xs.repeat.set(3.1, 3.1);
          xs.anisotropy = 4;
          var Ch = /* @__PURE__ */ new Map();
          function Wa(s) {
            return Ch.has(s) || Ch.set(s, new is({ color: s, roughness: 0.9, metalness: 0, map: xs, bumpMap: xs, bumpScale: 0.003, sheen: 0.92, sheenRoughness: 0.9, sheenColor: new Bt(s).lerp(nb, 0.62), clearcoat: 0, clearcoatRoughness: 0.95, side: an })), Ch.get(s);
          }
          var Rh = /* @__PURE__ */ new Map();
function pb(kind){if(Rh.has(kind))return Rh.get(kind);const pos=[],uv=[],idx=[],N=72,M=30;for(let j=0;j<=M;j++){const v=j/M;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,R=Math.max(0,Math.cos(a)),front=Math.cos(a);let target=.075+.31*R*R;let angle=Math.atan2(Math.sin(a),Math.cos(a));let bang=kind==='miku'?(.78*Math.exp(-Math.pow((angle+.25)/.24,2))+.62*Math.exp(-Math.pow((angle-.22)/.25,2))):Math.exp(-Math.pow((angle-(kind==='len'?-.40:.12))/.32,2));target-=.105*bang*R;
 if(['rin','len','kaito'].includes(kind))target+=.05*(1-R);if(kind==='luka')target-=.37*Math.pow(1-R,2);if(kind==='meiko')target-=.12*(1-R);
 const capY=Math.max(.035,target),phi=Math.acos(T.MathUtils.clamp((capY-.245)/.33,-1,1))*v,drop=(capY-target)*Math.pow(Math.max(0,(v-.57)/.43),2),r=Math.sin(phi)*(1-.12*drop);
 const sweep=.002*Math.sin(a*7+v*3)*Math.sin(phi);pos.push((.352+sweep)*Math.sin(a)*r,.245+.332*Math.cos(phi)-drop,-.018+(.295+sweep)*Math.cos(a)*r);uv.push(i/N,v);}}
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){let k=j*(N+1)+i;idx.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2);}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 let result=geo;if(kind==='len'){const tuft=new T.SphereGeometry(1,20,16);tuft.scale(.087,.12,.085);tuft.rotateZ(-.28);tuft.translate(.014,.52,-.065);result=Sh([geo.toNonIndexed(),tuft.toNonIndexed()],false);geo.dispose();tuft.dispose();}result.userData.sharedHair=true;Rh.set(kind,result);return result;}

          function mb(s) {
            let [t, e, n, i, r, o, a] = s, c = new Be(), l = Wa, h = l(e), d = l(16774111), u = l(4206649), p = l(15376549), g = l(14984011), x = l(16775663), m = [], surfaceBodies = [], faceMarks = [];
            const original = r !== "\uBCF4\uCEEC\uB85C\uC774\uB4DC";
            function f(v, w, I, L, V, O, Y = h, et = 0, K = true) {
              let it = ar(c, v, w, I, L, V, O, Y);
              if(K && original)sculptBody(it,n);
              return it.rotation.z = et, K && (m.push([v, w, I, L, V, O, et]), surfaceBodies.push(it)), it;
            }
            function y(v, w, I, L, V, O, Y = u, et = 0) {
              let K = f(v, w, I, L, V, O, Y, et, false);
              if (original && (Y === u || Y === p || Y === x) && Math.abs(I) > 0.08 && L <= 0.09 && V <= 0.1 && O <= 0.04) {
                faceMarks.push({ mesh: K, side: I < 0 ? -1 : 1, depth: Math.min(35e-4, O), eye: Y === u && L <= 0.075 && V >= 0.025 });
              }
              if(original && !faceMarks.some(mark=>mark.mesh===K) && I>.05 && L>.045 && V>.04)surfaceBodies.push(K);
              return K;
            }
            function b(v, w = u, I = 5e-3) {
              let L = new es(v.map((O) => new B(...O))), V = new Zt(new ca(L, Math.max(5, v.length * 3), I, 4, false), w);
              return c.add(V), original && w === u && v.every((q) => q[2] > 0.08) && faceMarks.push({ mesh: V, side: 1, depth: Math.min(35e-4, I) }), V;
            }
            function _(v, w, I = h, L = 0, V = 0, O = 0, Y = true) {
              let K = new es(v.map((Lt) => new B(Lt[0], Lt[1], 0)), true, "centripetal").getPoints(32).slice(0, -1), it = v.reduce((Lt, $) => Lt + $[0], 0) / v.length, qt = v.reduce((Lt, $) => Lt + $[1], 0) / v.length, j = [], rt = [], _t = [], at = K.length, It = [[0.015, -1], [0.49, -0.94], [0.83, -0.69], [0.98, -0.28], [1, 0], [0.98, 0.28], [0.83, 0.69], [0.49, 0.94], [0.015, 1]];
              for (let Lt = 0; Lt < It.length; Lt++) {
                let [$, st] = It[Lt];
                for (let F = 0; F <= at; F++) {
                  let Et = K[F % at];
                  j.push(L + it + (Et.x - it) * $, V + qt + (Et.y - qt) * $, O + w * st), rt.push(F / at, Lt / (It.length - 1));
                }
              }
              for (let Lt = 0; Lt < It.length - 1; Lt++) for (let $ = 0; $ < at; $++) {
                let st = Lt * (at + 1) + $, F = st + at + 1;
                _t.push(st, F, st + 1, F, F + 1, st + 1);
              }
              let Dt = new Oe();
              Dt.setAttribute("position", new ie(j, 3)), Dt.setAttribute("uv", new ie(rt, 2)), Dt.setIndex(_t), Dt.computeVertexNormals();
              let Nt = new Zt(Dt, I);
              surfaceBodies.push(Nt);
              if (c.add(Nt), Nt.castShadow = true, Nt.receiveShadow = true, Y) {
                let Lt = v.map((st) => st[0]), $ = v.map((st) => st[1]);
                m.push([L + (Math.min(...Lt) + Math.max(...Lt)) / 2, V + (Math.min(...$) + Math.max(...$)) / 2, O, (Math.max(...Lt) - Math.min(...Lt)) / 2, (Math.max(...$) - Math.min(...$)) / 2, w, 0]);
              }
              return Nt;
            }
            function P(v, w, I, L = 0, V = 0) {
              return _(v, 8e-3, w, L, V, I, false);
            }
            function A(v, w, I, L = 0.045, V = u) {
              b([[v - L, w, I], [v, w - L * 0.55, I + 6e-3], [v + L, w, I]], V, 6e-3);
            }
            function R(v, w, I = 0.1, L = 0) {
              for (let V of [-1, 1]) y(L + V * I, v, w, 0.02, 0.027, 0.01, u), y(L + V * I * 1.55, v - 0.06, w - 0.016, 0.037, 0.014, 6e-3, p);
              A(L, v - 0.053, w + 9e-3, 0.029);
            }
            function U(v, w, I) {
              return Array.from({ length: v * 2 }, (L, V) => {
                let O = V * Math.PI / v + Math.PI / 2, Y = V % 2 ? I : w;
                return [Math.cos(O) * Y, Math.sin(O) * Y];
              });
            }
            function T(v, w, I, L = 0, V = 0, O = 0, Y = Math.PI / 2) {
              let et = new Zt(new aa(v, w, 8, 32), I);
              return et.rotation.x = Y, et.position.set(L, V, O), c.add(et), et.castShadow = true, et;
            }
            let M = [[-0.3, 0], [-0.23, -0.18], [0, -0.22], [0.23, -0.18], [0.3, 0], [0.23, 0.18], [0, 0.22], [-0.23, 0.18]];
            switch (n) {
              case "shrimp": {
                let v = l(15251054), w = l(15764571), crust = l(16643183);
                _([[-0.23, -0.39], [-0.31, -0.22], [-0.29, 0], [-0.18, 0.19], [-0.02, 0.33], [0.17, 0.28], [0.15, 0.12], [0.06, -0.05], [0.09, -0.29], [0.01, -0.38]], 0.17, v);
                _([[-0.02, 0.21], [0.04, 0.52], [0.17, 0.48], [0.26, 0.56], [0.34, 0.46], [0.26, 0.24]], 0.08, w);
                for (let I = 0; I < 7; I++) y(-0.17 + Math.sin(I * 2) * 0.048, -0.26 + I * 0.074, 0.155, 0.03, 0.016, 0.011, crust, I * 0.6);
                for (let I = 0; I < 4; I++) b([[-0.11 + I * 0.055, -0.19 + I * 0.08, 0.13], [-0.08 + I * 0.055, -0.17 + I * 0.08, 0.18], [-0.04 + I * 0.055, -0.15 + I * 0.08, 0.12]], crust, 7e-3);
                R(-0.08, 0.176, 0.078, -0.115);
                break;
              }
              case "bread": {
                let v = l(13274192), w = l(16772555), I = [[-0.29, -0.3], [0.29, -0.3], [0.29, 0.04], [0.32, 0.18], [0.23, 0.3], [0, 0.35], [-0.23, 0.3], [-0.32, 0.18], [-0.29, 0.04]];
                _(I, 0.18, v), _(I.map(([L, V]) => [L * 0.8, V * 0.8]), 0.055, w, 0, 0, 0.15, false), _(I.map(([L, V]) => [L * 0.8, V * 0.8]), 0.055, w, 0, 0, -0.15, false), R(0.03, 0.207, 0.095);
                break;
              }
              case "pudding": {
                let caramel = l(10245170), cream = l(16643828), profile = [[0, -0.265], [0.24, -0.265], [0.3, -0.252], [0.34, -0.215], [0.35, -0.145], [0.332, -0.01], [0.305, 0.115], [0.274, 0.205], [0.245, 0.252], [0.175, 0.278], [0, 0.286]], pos = [], uv2 = [], ix2 = [], N = 52;
                for (let j = 0; j < profile.length; j++) {
                  let [radius, yy2] = profile[j];
                  for (let k = 0; k <= N; k++) {
                    let ang = k / N * Math.PI * 2;
                    let wob = 6e-3 * Math.sin(ang * 3 + j * 0.4);
                    pos.push(Math.cos(ang) * (radius + wob), yy2, Math.sin(ang) * (radius + wob));
                    uv2.push(k / N, j / (profile.length - 1));
                  }
                }
                let geo = new Oe();
                for (let j = 0; j < profile.length - 1; j++) {
                  let start = ix2.length;
                  for (let k = 0; k < N; k++) {
                    let q = j * (N + 1) + k;
                    ix2.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2);
                  }
                  geo.addGroup(start, ix2.length - start, j >= 6 ? 1 : 0);
                }
                geo.setAttribute("position", new ie(pos, 3));
                geo.setAttribute("uv", new ie(uv2, 2));
                geo.setIndex(ix2);
                geo.computeVertexNormals();
                for (let materialIndex of [0, 1]) {
                  let tris = [];
                  for (let grp of geo.groups.filter((g2) => g2.materialIndex === materialIndex)) for (let i2 = grp.start; i2 < grp.start + grp.count; i2++) tris.push(ix2[i2]);
                  let part = geo.clone();
                  part.setIndex(tris);
                  part.clearGroups();
                  let obj = new Zt(part, materialIndex ? caramel : h);
                  c.add(obj);
                  obj.castShadow = obj.receiveShadow = true;
                  surfaceBodies.push(obj);
                }
                geo.dispose();
                f(0, 0.305, 0, 0.19, 0.03, 0.19, caramel);
                for (let a2 = 0; a2 < 4; a2++) f(-0.13 + a2 * 0.09, 0.31, 0.02, 0.035, 0.018, 0.035, cream);
                m.push([0, -0.12, 0, 0.31, 0.14, 0.31, 0], [0, 0.115, 0, 0.25, 0.155, 0.25, 0]);
                R(-0.022, 0.334, 0.095);
                break;
              }
              case "dumpling": {
                _([[-0.38, -0.1], [-0.3, 0.12], [-0.14, 0.25], [0, 0.28], [0.16, 0.25], [0.31, 0.12], [0.38, -0.1], [0.22, -0.2], [0, -0.23], [-0.22, -0.2]], 0.16, h);
                for (let w = 0; w < 6; w++) {
                  let I = -0.27 + w * 0.108, L = 0.12 + 0.12 * (1 - (I / 0.3) ** 2);
                  b([[I - 0.04, L - 0.09, 0.11], [I, L, 0.12], [I + 0.04, L + 0.01, 0.045]], l(14138779), 9e-3);
                }
                R(-0.07, 0.16, 0.1);
                break;
              }
              case "rice": {
                _([[-0.34, -0.25], [-0.29, -0.05], [-0.08, 0.31], [0, 0.36], [0.08, 0.31], [0.29, -0.05], [0.34, -0.25], [0, -0.3]], 0.18, h);
                let v = l(3163194);
                _([[-0.13, -0.15], [0.13, -0.15], [0.13, 0.11], [-0.13, 0.11]], 0.025, v, 0, -0.15, 0.165, false), _([[-0.13, -0.15], [0.13, -0.15], [0.13, 0.11], [-0.13, 0.11]], 0.025, v, 0, -0.15, -0.165, false), R(0.09, 0.18, 0.09);
                break;
              }
              case "fish": {
                _([[-0.38, 0.02], [-0.31, 0.16], [-0.12, 0.24], [0.08, 0.2], [0.24, 0.07], [0.39, 0.23], [0.37, -0.23], [0.24, -0.07], [0.08, -0.2], [-0.16, -0.23], [-0.32, -0.14]], 0.13, h);
                for (let w of [-1, 1]) {
                  y(-0.24, 0.055, w * 0.13, 0.025, 0.026, 8e-3, u);
                  for (let I = 0; I < 3; I++) {
                    let L = -0.08 + I * 0.085;
                    b([[L, 0.12, w * 0.09], [L - 0.035, 0.02, w * 0.135], [L, -0.09, w * 0.1]], l(10117435), 6e-3);
                  }
                }
                break;
              }
              case "egg": {
                _([[-0.4, -0.03], [-0.33, 0.15], [-0.16, 0.24], [0.05, 0.2], [0.25, 0.25], [0.39, 0.07], [0.34, -0.15], [0.12, -0.24], [-0.1, -0.19], [-0.3, -0.24]], 0.075, h), f(0.025, 0.02, 0.07, 0.165, 0.155, 0.082, l(16237387)), R(0.03, 0.155, 0.064, 0.025);
                break;
              }
              case "roll": {
                let v = l(14064214), w = l(12089145), salt = l(16776397);
                _([[-0.43, -0.12], [-0.36, 0.03], [-0.2, 0.18], [0, 0.25], [0.19, 0.19], [0.34, 0.06], [0.43, -0.08], [0.31, -0.18], [0.12, -0.16], [0, -0.14], [-0.12, -0.16], [-0.31, -0.18]], 0.19, v);
                _([[-0.37, -0.06], [-0.27, 0.08], [-0.12, 0.17], [0, 0.2], [0.12, 0.17], [0.27, 0.08], [0.37, -0.06], [0.29, -0.1], [0, -0.06], [-0.29, -0.1]], 0.08, w, 0, 0.02, 0.03, false);
                for (let I = -2; I <= 2; I++) f(I * 0.09, 0.18, 0.03, 0.03, 0.01, 0.055, salt, Math.sin(I) * 0.5, false);
                for (let I of [-1, 1]) b([[I * 0.25, 0.11, 0.09], [I * 0.18, 0.04, 0.18], [I * 0.23, -0.11, 0.1]], w, 8e-3), b([[I * 0.13, 0.17, 0.11], [I * 0.09, 0.05, 0.18], [I * 0.13, -0.08, 0.11]], w, 7e-3);
                R(-0.02, 0.182, 0.078);
                break;
              }
              case "cake": {
                let slice = (V, O, Y, top) => {
                  let sh2 = new Br();
                  sh2.moveTo(-0.31, -0.23), sh2.quadraticCurveTo(-0.34, -0.25, -0.29, -0.27), sh2.lineTo(0.36, 0), sh2.lineTo(-0.29, 0.27), sh2.quadraticCurveTo(-0.34, 0.25, -0.31, 0.23), sh2.closePath();
                  let K = new oa(sh2, { depth: O, bevelEnabled: true, bevelSize: 0.028, bevelThickness: 0.024, bevelSegments: 3, steps: 1, curveSegments: 9 });
                  K.rotateX(-Math.PI / 2), K.translate(0, V, 0);
                  let it = new Zt(K, Y);
                  return c.add(it), surfaceBodies.push(it), it.castShadow = true, it.receiveShadow = true, it;
                };
                let v = l(15912323), w = l(16774120), I = l(14241381), cream = l(16775667);
                slice(-0.23, 0.13, v), slice(-0.105, 0.07, w), slice(-0.03, 0.11, v), slice(0.08, 0.08, w), f(-0.13, 0.18, 0, 0.11, 0.06, 0.11, w), f(-0.13, 0.27, 0, 0.095, 0.125, 0.085, I);
                for (let V = 0; V < 6; V++) f(-0.13 + Math.sin(V * 2.2) * 0.05, 0.245 + Math.cos(V * 2.2) * 0.04, 0.075, 0.013, 0.018, 9e-3, cream);
                for (let V of [-1, 1]) y(-0.13 + V * 0.035, 0.355, 0.025, 0.036, 0.042, 0.026, l(7249492), V * 0.5);
                m.push([-0.08, -0.03, 0, 0.3, 0.22, 0.25, 0], [0.22, -0.03, 0, 0.145, 0.22, 0.11, 0]);
                R(-0.055, 0.255, 0.067, -0.21);
                break;
              }
              case "tako": {
                f(0, -0.025, 0, 0.28, 0.27, 0.26, l(14262621)), f(0, 0.12, 0, 0.25, 0.14, 0.23, l(9720892));
                for (let v = 0; v < 3; v++) {
                  let w = (v - 1) * 0.1;
                  b([[w - 0.035, 0.2, -0.13], [w + 0.04, 0.255, -0.04], [w - 0.03, 0.25, 0.06], [w + 0.035, 0.2, 0.14]], d, 0.012);
                }
                for (let v = 0; v < 7; v++) {
                  let w = v * 2.4;
                  y(Math.cos(w) * 0.16, 0.22, Math.sin(w) * 0.14, 0.028, 0.012, 0.03, l(7838030), w);
                }
                R(-0.06, 0.255, 0.105);
                break;
              }
              case "alien": {
                f(0, -0.2, 0, 0.18, 0.2, 0.14, h), _([[-0.31, 0.2], [-0.26, 0.42], [0, 0.49], [0.26, 0.42], [0.31, 0.2], [0.17, -0.01], [0, -0.08], [-0.17, -0.01]], 0.22, h, 0, 0.1);
                for (let v of [-1, 1]) f(v * 0.22, -0.17, 0, 0.065, 0.16, 0.065, h, v * 0.45), f(v * 0.1, -0.36, 0.04, 0.075, 0.1, 0.09, h), y(v * 0.13, 0.28, 0.204, 0.065, 0.088, 0.012, u, v * 0.3), y(v * 0.13, 0.31, 0.213, 0.017, 0.022, 5e-3, d);
                A(0, 0.12, 0.229, 0.035);
                break;
              }
              case "saturn": {
                f(0, 0, 0, 0.27, 0.255, 0.26, h);
                let v = T(0.34, 0.06, l(14793873), 0, 0, 0, 1.05);
                v.rotation.z = 0.25;
                for (let w = 0; w < 8; w++) {
                  let I = w * Math.PI / 4;
                  m.push([Math.cos(I) * 0.34, Math.sin(I) * 0.16, Math.sin(I) * 0.28, 0.08, 0.05, 0.08, 0]);
                }
                b([[-0.23, 0.08, 0.1], [-0.12, 0.1, 0.23], [0, 0.11, 0.25], [0.12, 0.1, 0.23], [0.23, 0.08, 0.1]], l(13607023), 0.016), R(-0.01, 0.26, 0.085);
                break;
              }
              case "moon": {
                _([[-0.08, 0.36], [-0.28, 0.24], [-0.36, 0], [-0.26, -0.24], [-0.03, -0.35], [0.22, -0.25], [0.3, -0.08], [0.14, -0.13], [-0.02, -0.08], [-0.1, 0.08], [-0.04, 0.23], [0.12, 0.32]], 0.12, h), y(-0.22, 0.02, 0.11, 0.023, 0.03, 7e-3, u), A(-0.18, -0.055, 0.122, 0.026), y(-0.27, -0.04, 0.105, 0.035, 0.015, 6e-3, p);
                break;
              }
              case "star": {
                _(U(5, 0.42, 0.215), 0.16, h);
                f(0, 0, 0, 0.16, 0.16, 0.12, l(16775770));
                for (let v = 0; v < 5; v++) y(Math.cos(v * 2 * Math.PI / 5) * 0.22, -0.04, Math.sin(v * 2 * Math.PI / 5) * 0.18, 0.022, 0.018, 0.015, l(16774256));
                R(0.01, 0.16, 0.105);
                break;
              }
              case "astronaut":
              case "spaceRabbit": {
                let v = n === "spaceRabbit", w = l(v ? 14538483 : 15855331), I = l(v ? 10128084 : 14779505), L = l(4217975);
                f(0, -0.18, 0, 0.22, 0.24, 0.18, w), f(0, 0.24, 0, 0.31, 0.29, 0.27, w), f(0, 0.24, 0.19, 0.245, 0.19, 0.105, L), y(-0.1, 0.32, 0.285, 0.065, 0.025, 6e-3, l(9218756), 0.3);
                for (let V of [-1, 1]) f(V * 0.24, -0.12, 0, 0.085, 0.16, 0.085, w, V * 0.4), f(V * 0.13, -0.37, 0.06, 0.115, 0.1, 0.12, I), y(V * 0.23, -0.14, 0.07, 0.05, 0.04, 0.04, I), v && f(V * 0.135, 0.54, -0.03, 0.085, 0.2, 0.08, w, V * 0.18);
                f(0, -0.14, -0.17, 0.15, 0.18, 0.09, I), y(0, -0.11, 0.18, 0.1, 0.075, 0.02, I), y(-0.03, -0.1, 0.2, 0.022, 0.018, 9e-3, d), R(0.22, 0.294, 0.07);
                break;
              }
              case "ufo": {
                f(0, -0.04, 0, 0.42, 0.12, 0.35, l(10794712));
                f(0, 0.065, 0, 0.28, 0.16, 0.25, l(7196368));
                f(0, 0.16, 0, 0.16, 0.12, 0.16, l(10868111));
                let dome = T(0.16, 0.03, l(12365292), 0, 0.12, 0.02, 0.4);
                dome.rotation.x = 1.2;
                for (let v = 0; v < 8; v++) {
                  let w = v * Math.PI / 4;
                  y(Math.cos(w) * 0.33, -0.04, Math.sin(w) * 0.29, 0.04, 0.035, 0.04, l(v % 2 ? 16373109 : 14916277));
                  if (v % 2 === 0) f(Math.cos(w) * 0.22, 0.02, Math.sin(w) * 0.18, 0.03, 0.03, 0.03, l(16775168));
                }
                R(0.16, 0.145, 0.062);
                break;
              }
              case "meteor": {
                _([[-0.3, 0.05], [-0.18, 0.26], [0.05, 0.28], [0.26, 0.15], [0.29, -0.08], [0.12, -0.25], [-0.12, -0.28], [-0.3, -0.14]], 0.21, h), _([[0.14, 0.13], [0.24, 0.39], [0.43, 0.45], [0.37, 0.26], [0.48, 0.2], [0.24, 0.08]], 0.09, l(15702616));
                for (let v = 0; v < 5; v++) {
                  let w = v * 2.3;
                  y(Math.cos(w) * 0.18, Math.sin(w) * 0.18, 0.18, 0.057, 0.045, 0.012, l(7494501));
                }
                R(-0.03, 0.215, 0.08);
                break;
              }
              case "hole": {
                f(0, 0, 0, 0.3, 0.29, 0.23, l(3156292));
                let v = T(0.32, 0.055, l(11639771), 0, 0, 0.045, 0.1);
                v.rotation.y = 0.35, T(0.24, 0.018, l(15389104), 0, 0, 0.19, 0.1), R(-0.02, 0.235, 0.08);
                break;
              }
              case "sun": {
                _(U(10, 0.4, 0.28), 0.11, l(15311946));
                f(0, 0, 0, 0.265, 0.265, 0.17, l(16765547));
                for (let v = 0; v < 8; v++) y(Math.cos(v * Math.PI / 4) * 0.16, 0.18, Math.sin(v * Math.PI / 4) * 0.11, 0.016, 0.012, 0.01, l(16774329));
                R(0.012, 0.17, 0.102);
                break;
              }
              case "capy": {
                let hoof = l(10646351), belly = l(15459035);
                f(0, -0.1, -0.06, 0.28, 0.24, 0.33, h), f(0, 0.11, 0.18, 0.25, 0.25, 0.25, h), f(0, -5e-3, 0.37, 0.22, 0.12, 0.13, hoof), f(0, -0.07, 0.08, 0.17, 0.16, 0.09, belly);
                for (let w of [-1, 1]) f(w * 0.17, 0.31, 0.12, 0.07, 0.08, 0.07, h), y(w * 0.14, 0.15, 0.385, 0.02, 0.03, 0.011, u), f(w * 0.16, -0.28, 0.13, 0.095, 0.09, 0.12, hoof), f(w * 0.15, -0.28, -0.22, 0.09, 0.09, 0.13, hoof);
                y(0, 0.038, 0.47, 0.075, 0.036, 0.016, u), b([[0, 0.024, 0.47], [0, -0.03, 0.462], [-0.048, -0.045, 0.446]]), b([[0, -0.03, 0.462], [0.048, -0.045, 0.446]]);
                for (let s2 of [-1, 1]) b([[s2 * 0.07, 0.02, 0.46], [s2 * 0.13, 0.02, 0.43]], u, 4e-3);
                break;
              }
              case "seal": {
                f(0, -0.03, -0.1, 0.27, 0.21, 0.4, h);
                f(0, 0.08, 0.25, 0.24, 0.22, 0.24, h);
                f(0, -0.02, 0.18, 0.12, 0.1, 0.08, l(255 << 16 | 249 << 8 | 244));
                for (let v of [-1, 1]) {
                  f(v * 0.22, -0.12, 0.03, 0.12, 0.06, 0.17, h, v * 0.42);
                  f(v * 0.11, -0.1, -0.42, 0.11, 0.06, 0.15, h, v * 0.32);
                  y(v * 0.09, 0.115, 0.45, 0.024, 0.027, 0.01, u);
                  y(v * 0.075, 0, 0.455, 0.082, 0.047, 0.02, x);
                  for (let w = 0; w < 3; w++) b([[v * 0.08, -0.016 + w * 0.022, 0.46], [v * 0.16, -0.028 + w * 0.02, 0.438]], u, 3e-3);
                }
                y(0, 0.025, 0.475, 0.037, 0.024, 0.01, u);
                A(0, -0.04, 0.475, 0.029);
                break;
              }
              case "otter": {
                let v = l(15060908), w = l(7754559);
                f(0, -0.15, 0, 0.23, 0.3, 0.19, h), f(0, 0.22, 0.03, 0.25, 0.23, 0.23, h), f(0, -0.1, 0.16, 0.17, 0.22, 0.065, v);
                for (let I of [-1, 1]) f(I * 0.2, 0.35, 0, 0.065, 0.07, 0.07, h), f(I * 0.19, -0.09, 0.14, 0.09, 0.14, 0.09, w, I * 0.6), f(I * 0.105, -0.38, 0.08, 0.1, 0.09, 0.12, w), y(I * 0.09, 0.25, 0.24, 0.023, 0.028, 0.01, u), y(I * 0.065, 0.13, 0.24, 0.08, 0.065, 0.03, v);
                f(0, -0.32, -0.22, 0.085, 0.18, 0.1, w, -0.3), y(0, 0.17, 0.28, 0.041, 0.028, 0.01, u), A(0, 0.105, 0.277, 0.033), _(U(5, 0.095, 0.072), 0.03, l(15390146), 0, -0.06, 0.23, false);
                break;
              }
              case "duck": {
                f(0, -0.14, -0.05, 0.25, 0.22, 0.31, h), f(0, 0.18, 0.11, 0.23, 0.23, 0.22, h);
                for (let v of [-1, 1]) f(v * 0.21, -0.11, -0.04, 0.075, 0.15, 0.21, h), f(v * 0.13, -0.32, 0.12, 0.1, 0.045, 0.13, g), y(v * 0.115, 0.21, 0.29, 0.026, 0.034, 8e-3, u);
                f(0, 0.09, 0.32, 0.13, 0.065, 0.11, l(15112773)), f(0, -0.04, -0.29, 0.11, 0.12, 0.12, h);
                break;
              }
              case "hamster": {
                let v = l(16772821);
                f(0, -0.12, 0, 0.25, 0.25, 0.22, h), f(0, 0.16, 0, 0.29, 0.24, 0.23, h), f(0, -0.14, 0.17, 0.19, 0.19, 0.065, v);
                for (let w of [-1, 1]) f(w * 0.2, 0.35, 0, 0.085, 0.085, 0.07, h), y(w * 0.2, 0.35, 0.057, 0.052, 0.052, 0.016, p), f(w * 0.15, 0.065, 0.17, 0.12, 0.11, 0.085, v), f(w * 0.18, -0.15, 0.12, 0.07, 0.11, 0.07, h), f(w * 0.11, -0.32, 0.08, 0.09, 0.07, 0.1, v), y(w * 0.11, 0.2, 0.214, 0.024, 0.033, 8e-3, u);
                y(0, 0.1, 0.266, 0.03, 0.021, 9e-3, p), A(0, 0.054, 0.258, 0.03);
                break;
              }
              case "cat": {
                let v = l(16771550);
                f(0, -0.12, 0, 0.22, 0.25, 0.2, h), f(0, 0.18, 0.02, 0.29, 0.23, 0.24, h);
                for (let w of [-1, 1]) {
                  _([[-0.08, -0.07], [0, 0.15], [0.09, -0.07]], 0.065, h, w * 0.2, 0.37, 0), P([[-0.05, -0.04], [0, 0.09], [0.05, -0.04]], p, 0.061, w * 0.2, 0.37), f(w * 0.14, -0.32, 0.08, 0.11, 0.09, 0.13, h), f(w * 0.19, -0.1, 0.08, 0.08, 0.14, 0.09, h, w * 0.15), y(w * 0.1, 0.2, 0.247, 0.022, 0.032, 8e-3, u);
                  for (let I = 0; I < 2; I++) b([[w * 0.15, 0.1 - I * 0.025, 0.22], [w * 0.24, 0.12 - I * 0.037, 0.17]], u, 4e-3);
                }
                f(0.18, -0.11, -0.23, 0.09, 0.24, 0.09, h, -0.65), y(0, 0.1, 0.261, 0.035, 0.02, 9e-3, p), A(0, 0.065, 0.257, 0.038), y(0, -0.12, 0.18, 0.13, 0.14, 0.04, v);
                break;
              }
              case "rabbit": {
                f(0, -0.16, 0, 0.24, 0.26, 0.2, h), f(0, 0.18, 0, 0.29, 0.24, 0.25, h);
                for (let v of [-1, 1]) {
                  f(v * 0.13, 0.52, -0.03, 0.09, 0.25, 0.08, h, v * -0.12);
                  y(v * 0.13, 0.52, 0.05, 0.05, 0.18, 0.019, p, v * -0.12);
                  f(v * 0.2, -0.15, 0.03, 0.078, 0.15, 0.083, h, v * 0.32);
                  f(v * 0.12, -0.35, 0.09, 0.1, 0.082, 0.12, h);
                }
                f(0, -0.19, -0.2, 0.105, 0.1, 0.095, d);
                f(0, -0.01, 0.16, 0.16, 0.14, 0.08, l(255 << 16 | 248 << 8 | 244));
                R(0.21, 0.248, 0.102);
                break;
              }
              case "panda": {
                f(0, -0.15, 0, 0.25, 0.26, 0.21, x), f(0, 0.19, 0, 0.29, 0.245, 0.24, x);
                for (let v of [-1, 1]) f(v * 0.22, 0.37, 0, 0.095, 0.1, 0.08, u), f(v * 0.23, -0.12, 0, 0.085, 0.18, 0.09, u, v * 0.35), f(v * 0.14, -0.35, 0.1, 0.11, 0.1, 0.13, u), y(v * 0.12, 0.2, 0.21, 0.085, 0.092, 0.035, u, v * 0.3), y(v * 0.12, 0.22, 0.244, 0.023, 0.027, 9e-3, x), y(v * 0.12, 0.22, 0.251, 0.012, 0.016, 6e-3, u);
                y(0, 0.115, 0.25, 0.036, 0.025, 0.01, u), A(0, 0.07, 0.25, 0.035);
                break;
              }
              case "hedgehog": {
                let v = l(15651498), w = l(9597015);
                f(0, -0.04, -0.06, 0.28, 0.26, 0.32, w), f(0, 0, 0.21, 0.21, 0.2, 0.2, v);
                for (let I = 0; I < 12; I++) {
                  let L = I * 2.4, V = 0.12 + Math.cos(L) * 0.1;
                  y(Math.sin(L) * 0.23, V, -0.13 + Math.cos(L) * 0.13, 0.075, 0.09, 0.075, l(I % 2 ? 10847335 : 7887689), L);
                }
                for (let I of [-1, 1]) f(I * 0.15, 0.16, 0.2, 0.055, 0.06, 0.05, v), f(I * 0.14, -0.24, 0.13, 0.075, 0.07, 0.09, v), y(I * 0.085, 0.05, 0.394, 0.023, 0.027, 9e-3, u);
                y(0, -0.035, 0.42, 0.04, 0.029, 0.017, u);
                break;
              }
              case "frog": {
                let v = l(15331255);
                f(0, -0.15, 0, 0.24, 0.23, 0.21, h), f(0, 0.1, 0, 0.29, 0.18, 0.24, h);
                for (let w of [-1, 1]) f(w * 0.17, 0.245, 0, 0.12, 0.13, 0.1, h), y(w * 0.17, 0.25, 0.09, 0.075, 0.08, 0.025, d), y(w * 0.17, 0.25, 0.115, 0.032, 0.045, 9e-3, u), f(w * 0.22, -0.23, 0.04, 0.12, 0.1, 0.15, h), f(w * 0.15, -0.08, 0.12, 0.08, 0.12, 0.08, h, w * 0.25);
                y(0, -0.15, 0.18, 0.17, 0.15, 0.04, v), A(0, 0.065, 0.24, 0.09);
                break;
              }
              default:
                if (r === "\uBCF4\uCEEC\uB85C\uC774\uB4DC") {
                  let v = l(16768969), w = l(3355709), I = l(12041413), L = h, V = l(n === "miku" ? 2538935 : n === "rin" || n === "len" ? 15252291 : n === "kaito" ? 3432366 : n === "luka" ? 12886110 : 13192012), O = n === "miku" ? I : n === "rin" || n === "len" || n === "kaito" ? x : n === "luka" ? w : l(13192012);
                  f(0, 0.23, 0, 0.32, 0.28, 0.255, v);
                  let Y = new Zt(pb(n), L);
                  Y.scale.set(1.008,1.004,1.012);Y.castShadow = true, Y.receiveShadow = true, c.add(Y), m.push(n === "miku" ? [0, 0.34, -0.055, 0.34, 0.26, 0.25, 0] : [0, 0.34, -0.04, 0.33, 0.23, 0.25, 0]), n === "luka" && m.push([0, 0.03, -0.2, 0.3, 0.31, 0.14, 0]), n === "len" && m.push([0, 0.19, -0.25, 0.1, 0.14, 0.1, 0]), f(0, -0.16, 0, 0.19, 0.2, 0.15, O);
                  for (let K of [-1, 1]) f(K * 0.205, -0.12, 0, 0.075, 0.14, 0.076, n === "meiko" ? v : w, K * 0.22), f(K * 0.23, -0.2, 0.025, 0.06, 0.06, 0.065, v), f(K * 0.105, -0.33, 0.08, 0.09, 0.1, 0.105, w), y(K * 0.105, -0.34, 0.167, 0.068, 0.055, 0.026, V), y(K * 0.115, 0.22, 0.239, 0.022, 0.043, 0.01, u), y(K * 0.17, 0.145, 0.22, 0.038, 0.017, 8e-3, p);
                  if (P([[-0.045, 0.012], [0.045, 0.012], [0.027, -0.025], [0, -0.037], [-0.027, -0.025]], l(12146273), 0.248, 0, 0.135), n === "miku" || n === "rin" || n === "luka" || n === "meiko" ? (_([[-0.12, 0.045], [0.12, 0.045], [0.225, -0.12], [-0.225, -0.12]], 0.13, n === "meiko" ? O : w, 0, -0.22, 0), b([[-0.18, -0.32, 0.11], [0, -0.34, 0.143], [0.18, -0.32, 0.11]], V, 0.012)) : (f(-0.09, -0.26, 0, 0.1, 0.09, 0.13, w), f(0.09, -0.26, 0, 0.1, 0.09, 0.13, w)), n === "miku") {
                    P([[-0.05, 0.08], [0.05, 0.08], [0.025, 0.035], [0.045, -0.075], [0, -0.105], [-0.045, -0.075], [-0.025, 0.035]], V, 0.153, 0, -0.14);
                    for (let K of [-1, 1]) _([[-0.1, 0.24], [-0.14, 0.08], [-0.13, -0.19], [-0.06, -0.34], [0.07, -0.35], [0.13, -0.22], [0.12, 0.02], [0.075, 0.23]], 0.1, L, K * 0.4, 0.12, -0.055), f(K * 0.3, 0.36, -0.025, 0.07, 0.085, 0.075, w), y(K * 0.3, 0.39, 0.047, 0.046, 0.03, 0.013, l(15224711)), b([[K * 0.37, 0.31, 0.035], [K * 0.4, 0.1, 0.047], [K * 0.43, -0.14, 0.036]], l(2203547), 6e-3);
                  } else if (n === "rin") {
                    for (let K of [-1, 1]) _([[-0.07, -0.025], [-0.12, 0.06], [-0.1, 0.16], [0.02, 0.105], [0.1, 0]], 0.033, x, K * 0.12, 0.51, 0), y(K * 0.23, 0.34, 0.17, 0.037, 0.019, 0.01, x, K * 0.6);
                    f(0, 0.53, 0, 0.045, 0.045, 0.045, x), P([[-0.13, 0.06], [0, -0.02], [0.13, 0.06], [0.1, -0.06], [0, -0.045], [-0.1, -0.06]], V, 0.155, 0, -0.08);
                  } else if (n === "len") P([[-0.11, 0.05], [0, -0.035], [0.11, 0.05], [0.06, -0.06], [0, -0.085], [-0.06, -0.06]], V, 0.155, 0, -0.08);
                  else if (n === "luka") {
                    for (let K of [-1, 1]) f(K * 0.26, 0.24, -0.02, 0.07, 0.09, 0.07, V);
                    b([[-0.12, -0.07, 0.13], [0, -0.13, 0.157], [0.12, -0.07, 0.13]], V, 0.014), y(0, -0.17, 0.155, 0.06, 0.027, 8e-3, V);
                  } else if (n === "kaito") {
                    f(0, -0.015, 0, 0.18, 0.055, 0.16, V), _([[-0.04, 0.11], [0.055, 0.11], [0.1, -0.14], [0.01, -0.18], [-0.04, -0.06]], 0.025, V, 0.1, -0.12, 0.155, false);
                    for (let K of [-1, 1]) b([[K * 0.12, -0.1, 0.12], [K * 0.14, -0.24, 0.115]], V, 8e-3);
                  } else if (n === "meiko") {
                    P([[-0.12, 0.035], [0, -0.025], [0.12, 0.035], [0.1, -0.09], [-0.1, -0.09]], O, 0.157, 0, -0.1), b([[0, -0.12, 0.158], [0, -0.22, 0.15]], w, 7e-3);
                    for (let K of [-1, 1]) f(K * 0.23, -0.17, 0, 0.074, 0.047, 0.075, O);
                  }
                } else f(0, 0, 0, 0.25, 0.25, 0.25, h), R(0, 0.25);
            }
            let D = c.children.filter((v) => v.isMesh && (v.geometry === gs || v.geometry.userData.sculptedPlush) && v.scale.x > 0.14 && v.scale.z > 0.12);
            if (D.length) {
              let v = D.reduce((I, L) => I.scale.x * I.scale.y * I.scale.z > L.scale.x * L.scale.y * L.scale.z ? I : L);
              v.updateMatrix();
              let w = [];
              for (let I = 0; I <= 16; I++) {
                let L = -1.1 + I / 16 * 2.2, V = new B(0, Math.sin(L) * v.scale.y, -Math.cos(L) * v.scale.z - 2e-3);
                V.applyAxisAngle(new B(0, 0, 1), v.rotation.z).add(v.position), w.push(V.toArray());
              }
              Ni(c, w, new Bt(e).multiplyScalar(0.72).getHex(), 27e-4);
            }
            for (let v of c.children.slice()) if (v.isMesh && v.geometry === gs && v.scale.x > 0.12 && v.scale.z < 0.08 && v.position.z > 0.14 && v.position.y < 0.1) {
              let w = [];
              for (let I = 0; I <= 28; I++) {
                let L = I / 28 * Math.PI * 2;
                w.push([v.position.x + Math.cos(L) * v.scale.x * 0.88, v.position.y + Math.sin(L) * v.scale.y * 0.88, v.position.z + v.scale.z * 0.48]);
              }
              Ni(c, w, 12956062, 25e-4);
            }
            if (n === "bread") {
              for (let v = 0; v < 9; v++) {
                let w = -0.17 + v % 3 * 0.17, I = -0.18 + Math.floor(v / 3) * 0.15;
                Math.abs(w) < 0.05 && Math.abs(I) < 0.09 || y(w, I, 0.199, 8e-3, 0.012, 3e-3, l(14796188));
              }
              Ni(c, [[-0.23, -0.24, 0.177], [-0.25, 0.07, 0.177], [-0.19, 0.24, 0.177], [0, 0.28, 0.177], [0.19, 0.24, 0.177], [0.25, 0.07, 0.177], [0.23, -0.24, 0.177]], 13873024, 35e-4);
            }
            if (n === "shrimp") for (let v = 0; v < 18; v++) {
              let w = -0.26 + v * 0.028, I = -0.16 + Math.sin(v * 2.399) * 0.045;
              y(I, w, 0.14, 9e-3 + v % 3 * 3e-3, 9e-3, 5e-3, l(v % 2 ? 14723675 : 16242332), v * 0.8);
            }
            if (n === "dumpling" && Ni(c, [[-0.3, -0.13, 0.08], [-0.17, -0.19, 0.13], [0, -0.21, 0.15], [0.17, -0.19, 0.13], [0.3, -0.13, 0.08]], 13744538, 3e-3), n === "rice") for (let v = 0; v < 7; v++) y(-0.17 + v % 3 * 0.15, 0.14 + Math.floor(v / 3) * 0.055, 0.1, 0.01, 0.022, 4e-3, l(15326920), v * 0.4);
            if (n === "cake") {
              let v = [];
              for (let w = 0; w <= 48; w++) {
                let I = w / 48 * Math.PI * 5, L = 0.085 * (1 - w / 60);
                v.push([-0.13 + Math.cos(I) * L, 0.155 + w * 15e-4, Math.sin(I) * L]);
              }
              b(v, l(16776434), 0.018);
              for (let w = 0; w < 7; w++) y(-0.24 + w * 0.06, -0.1, 0.19 - w * 0.018, 0.014, 0.026, 9e-3, l(14126747));
            }
            if (n === "roll") for (let v = 0; v < 12; v++) {
              let w = v * 2.39;
              y(Math.cos(w) * 0.16, 0.11 + Math.sin(w) * 0.04, 0.145, 6e-3, 6e-3, 4e-3, x);
            }
            if (n === "egg") {
              let v = [];
              for (let w = 0; w <= 32; w++) {
                let I = w / 32 * Math.PI * 2;
                v.push([0.025 + Math.cos(I) * 0.15, 0.02 + Math.sin(I) * 0.141, 0.098]);
              }
              Ni(c, v, 14854975, 25e-4);
            }
            if ((n === "star" || n === "sun") && y(-0.08, 0.1, n === "sun" ? 0.15 : 0.137, 0.04, 0.012, 5e-3, l(16770982), -0.45), n === "astronaut" || n === "spaceRabbit") {
              P(U(5, 0.026, 0.014), l(16108389), 0.205, 0.045, -0.1);
              for (let v = 0; v < 3; v++) y(-0.048 + v * 0.03, -0.14, 0.201, 8e-3, 8e-3, 5e-3, l([15113627, 11651504, 9680856][v]));
            }
            if (["rabbit", "cat", "hamster", "panda", "frog", "otter"].includes(n)) for (let v of [-1, 1]) {
              let w = n === "frog" ? -0.26 : -0.35;
              for (let I = 0; I < 2; I++) b([[v * 0.13 + (I - 0.5) * 0.035, w - 0.01, 0.19], [v * 0.13 + (I - 0.5) * 0.035, w + 0.018, 0.192]], l(12166286), 28e-4);
            }
            if (n === "capy" && (y(0, 0.32, 0.17, 0.075, 0.055, 0.075, l(15311949)), y(0, 0.37, 0.17, 0.035, 0.012, 0.02, l(9087862), 0.3)), r === "\uBCF4\uCEEC\uB85C\uC774\uB4DC") {
              for (let v of [-1, 1]) {
                let w = v * 0.112;
                y(w, 0.214, 0.252, 0.022, 0.043, 8e-3, u), y(w - 3e-3, 0.214, 0.258, 0.012, 0.022, 4e-3, l(n === "miku" ? 2654085 : n === "luka" ? 4557727 : n === "meiko" ? 10313017 : 4685486));
                b([[w - 0.03, 0.244, 0.246], [w, 0.255, 0.247], [w + 0.03, 0.244, 0.246]], u, 38e-4);
              }
              for (let v of [-1, 1]) b([[v * 0.19, -0.17, 0.063], [v * 0.213, -0.18, 0.071], [v * 0.23, -0.17, 0.063]], l(n === "miku" ? 2538935 : n === "luka" ? 12886110 : n === "meiko" ? 13192012 : n === "kaito" ? 3432366 : 15252291), 4e-3);
              Ni(c, [[-0.14, -0.21, 0.11], [0, -0.28, 0.15], [0.14, -0.21, 0.11]], 7761269, 28e-4);
              if (n === "miku") for (let v of [-1, 1]) Ni(c, [[v * 0.35, 0.27, 0.037], [v * 0.39, 0.12, 0.055], [v * 0.42, -0.11, 0.045]], 2592394, 3e-3);
              if (n === "kaito") for (let v = 0; v < 3; v++) y(-0.035, -0.09 - v * 0.05, 0.151, 9e-3, 9e-3, 5e-3, l(12956557));
            }
            if (original) {
              let surfaceZ2 = function(x2, y2, side, target) {
                let best = null, score = Infinity;
                for (const q of tris) {
                  if (x2 < q.minX - 1e-7 || x2 > q.maxX + 1e-7 || y2 < q.minY - 1e-7 || y2 > q.maxY + 1e-7) continue;
                  let { a: a2, b: b2, d: d2, den } = q, A2 = ((b2.y - d2.y) * (x2 - d2.x) + (d2.x - b2.x) * (y2 - d2.y)) / den, C = ((d2.y - a2.y) * (x2 - d2.x) + (a2.x - d2.x) * (y2 - d2.y)) / den;
                  if (A2 < -1e-4 || C < -1e-4 || A2 + C > 1.0001) continue;
                  let z2 = A2 * a2.z + C * b2.z + (1 - A2 - C) * d2.z;
                  if (z2 * side < 0.025) continue;
                  let cost = Math.abs(z2 - target);
                  if (best === null || z2 * side > best * side) {
                    best = z2;
                    score = cost;
                  }
                }
                return best;
              };
              var surfaceZ = surfaceZ2;
              c.updateMatrixWorld(true);
              const tris = [];
              function appendSurface(obj){obj.updateMatrixWorld(true);
                const g2 = obj.geometry, pa2 = g2.attributes.position, idx = g2.index, verts = [];
                for (let j = 0; j < pa2.count; j++) verts.push(new B().fromBufferAttribute(pa2, j).applyMatrix4(obj.matrixWorld));
                for (let j = 0; j < (idx ? idx.count : pa2.count); j += 3) {
                  let a2 = verts[idx ? idx.getX(j) : j], b2 = verts[idx ? idx.getX(j + 1) : j + 1], d2 = verts[idx ? idx.getX(j + 2) : j + 2], den = (b2.y - d2.y) * (a2.x - d2.x) + (d2.x - b2.x) * (a2.y - d2.y);
                  if (Math.abs(den) > 1e-10) tris.push({ a: a2, b: b2, d: d2, den, minX: Math.min(a2.x, b2.x, d2.x), maxX: Math.max(a2.x, b2.x, d2.x), minY: Math.min(a2.y, b2.y, d2.y), maxY: Math.max(a2.y, b2.y, d2.y) });
                }
              }
              for(const obj of surfaceBodies)appendSurface(obj);
              for (const mark of faceMarks) {
                let obj = mark.mesh;
                obj.updateMatrixWorld(true);
                let geo = obj.geometry.clone(), pa2 = geo.attributes.position, center = obj.position.clone(), target = center.z;
                if (obj.geometry !== gs) {
                  geo.computeBoundingBox();
                  target = geo.boundingBox.getCenter(new B()).z;
                }
                let out = [];
                let failed = 0;
                for (let j = 0; j < pa2.count; j++) {
                  let v = new B().fromBufferAttribute(pa2, j).applyMatrix4(obj.matrixWorld), z2 = surfaceZ2(v.x, v.y, mark.side, target);
                  if (z2 === null) {
                    failed++;
                    out.push(v);
                    continue;
                  }
                  let rel = Math.max(-mark.depth, Math.min(mark.depth, (v.z - target) * 0.28));
                  v.z = z2 + mark.side * (.0035 + Math.max(0,rel)*.4);
                  out.push(v);
                }
                if (failed) {
                  c.remove(obj);
                  geo.dispose();
                  if (obj.geometry !== gs) obj.geometry.dispose();
                  continue;
                }
                for (let j = 0; j < out.length; j++) pa2.setXYZ(j, out[j].x, out[j].y, out[j].z);
                geo.computeVertexNormals();
                geo.computeBoundingBox();
                geo.computeBoundingSphere();
                if (obj.geometry !== gs) obj.geometry.dispose();
                obj.geometry = geo;
                obj.position.set(0, 0, 0);
                obj.rotation.set(0, 0, 0);
                obj.scale.set(1, 1, 1);
                obj.castShadow = false;
                obj.userData.surfaceEmbroidery = true;
                appendSurface(obj);
              }
            }
            let z = a / 0.65;
            return c.scale.setScalar(z), { g: c, shapes: m, scale: z };
          }
          function gb(s, t, e, n) {
            let { g: i, shapes: r, scale: o } = Bh(s);
            i.updateMatrixWorld(true);
            let a = new Hn().setFromObject(i), c = [];
            for (let u of [a.min.x, a.max.x]) for (let p of [a.min.y, a.max.y]) for (let g of [a.min.z, a.max.z]) c.push(new S(u, p, g));
            ye.add(i);
            let l = s[2] === "seal" ? 0.22 : s[2] === "cake" ? 0.82 : s[2] === "shrimp" ? 0.68 : s[2] === "roll" ? 0.72 : 0.48, h = new ir({ friction: l, restitution: 0.06 }), d = new Wt({ mass: s[5], material: h, position: new S(t, e, n), linearDamping: 0.24, angularDamping: 0.3, allowSleep: true, sleepSpeedLimit: 0.15, sleepTimeLimit: 0.8 });
            for (let [u, p, g, x, m, f, y] of r) {
              let b = new ze();
              b.setFromEuler(0, 0, y), d.addShape(new fs(new S(Math.max(0.035, x * o * 0.91), Math.max(0.035, m * o * 0.91), Math.max(0.035, f * o * 0.91))), new S(u * o, p * o, g * o), b);
            }
            d.quaternion.setFromEuler(Math.random() * 0.7, Math.random() * 6.28, Math.random() * 0.7), vn.addBody(d), xn.push({ g: i, b: d, type: s, corners: c, height: Math.max(...r.map((u) => (u[1] + u[4]) * o)), grip: s[2] === "seal" ? -0.07 : s[2] === "cake" ? 0.16 : s[2] === "roll" ? 0.12 : s[2] === "miku" || s[2] === "rin" || s[2] === "len" || s[2] === "luka" || s[2] === "kaito" || s[2] === "meiko" || s[2] === "shrimp" ? 0.1 : 0 });
          }
          var Da = new S();
          function Tf(s) {
            let t = s.b, e = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
            for (let i of s.corners) {
              t.quaternion.vmult(i, Da);
              let r = [Da.x, Da.y, Da.z];
              for (let o = 0; o < 3; o++) e[o] = Math.min(e[o], r[o]), n[o] = Math.max(n[o], r[o]);
            }
            return { lo: e, hi: n };
          }
          function xb(s, t, e, n) {
            let i = (h2, d2, u) => d2 > u ? (d2 + u) / 2 : Math.max(d2, Math.min(u, h2)), r = i(s.x, -n.wall - t[0], n.wall - e[0]), o = i(s.z, -n.wall - t[2], n.wall - e[2]), a = n.hole, c = s.x > a.x0 + 0.16 && s.x < a.x1 - 0.16 && s.z > a.z0 + 0.16 && s.z < a.z1 - 0.16, l = Math.max((e[0] - t[0]) * 0.5, (e[2] - t[2]) * 0.5), h = s.x > a.x0 + l * 0.46 && s.x < a.x1 - l * 0.46 && s.z > a.z0 + l * 0.46 && s.z < a.z1 - l * 0.46, d = i(s.y, (c ? n.binFloor : n.floor) - t[1], n.ceiling - e[1]);
            return { x: r, y: d, z: o, inHole: c, canDrop: h };
          }
          function _b(s, t, e, n) {
            let i = n.hole, r = Math.max((e[0] - t[0]) * 0.5, (e[2] - t[2]) * 0.5), o = s.x > i.x0 + r * 0.42 && s.x < i.x1 - r * 0.42 && s.z > i.z0 + r * 0.42 && s.z < i.z1 - r * 0.42;
            return o && s.y + t[1] < n.floor - 0.26;
          }
          function cottonBodyBounds(toy) {
            let b = toy.b;
            b.updateAABB();
            let a = b.aabb, p = b.position;
            return { lo: [a.lowerBound.x - p.x, a.lowerBound.y - p.y, a.lowerBound.z - p.z], hi: [a.upperBound.x - p.x, a.upperBound.y - p.y, a.upperBound.z - p.z] };
          }
          function ff(s) {if(special())return;
            let b = s.b;
            if (!s.corners) return;
            let { lo: lo2, hi: hi2 } = Tf(s), p = b.position, h = Mf.hole, changed = false;
            const clamp = (v, l, u) => l > u ? (l + u) / 2 : Math.max(l, Math.min(u, v));
            for (let [k, j] of [["x", 0], ["z", 2]]) {
              let n = clamp(p[k], -Mf.wall - lo2[j], Mf.wall - hi2[j]);
              if (Math.abs(n - p[k]) > 1e-5) {
                if ((n - p[k]) * b.velocity[k] < 0) b.velocity[k] = 0;
                p[k] = n;
                changed = true;
              }
            }
            let q = cottonBodyBounds(s), overlap = p.x + q.hi[0] > h.x0 && p.x + q.lo[0] < h.x1 && p.z + q.hi[2] > h.z0 && p.z + q.lo[2] < h.z1;
            let lower = overlap ? Mf.binFloor : Mf.floor;
            let y = clamp(p.y, lower - q.lo[1] - 0.025, Mf.ceiling - hi2[1]);
            if (Math.abs(y - p.y) > 1e-5) {
              if ((y - p.y) * b.velocity.y < 0) b.velocity.y = 0;
              p.y = y;
              changed = true;
            }
            if (changed) {
              b.aabbNeedsUpdate = true;
              b.wakeUp();
            }
          }
          function yb(s) {
if(special())return checkDrop(s);            let b = s.b, p = b.position, h = Mf.hole, q = cottonBodyBounds(s);

            return p.x > h.x0 && p.x < h.x1 && p.z > h.z0 && p.z < h.z1 && p.y < Mf.floor + 0.18 && p.y + q.lo[1] < Mf.binFloor + 0.12;
          }
          function Af() {
for (let s of xn) ye.remove(s.g), vn.removeBody(s.b), s.g.traverse((t) => {if(t.material?.map&&s.g.children.length&&t.material.map.image?.width===256&&t.material.map.image?.height===384)t.material.map.dispose();
              t.isMesh && t.geometry !== gs && !t.geometry.userData.sharedHair && !t.geometry.userData.sharedPlush && t.geometry.dispose();
            });
            xn = [];
          }
          var cottonSettleUntil = 0;
          function cottonVocalFill(pool) {
            const placed = [], gap = 0.055, wall = Mf.wall - 0.07;
            const choices = [...pool, ...pool];
            for (const type of choices) {
              const proto = Bh(type).g;
              proto.updateMatrixWorld(true);
              const bounds = new Hn().setFromObject(proto);
              let best = null;
              for (const yaw of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
                proto.rotation.y = yaw;
                proto.updateMatrixWorld(true);
                const bb2 = new Hn().setFromObject(proto);
                for (let z = -1.8; z <= 1.81; z += 0.12) for (let x = -1.8; x <= 1.81; x += 0.12) {
                  let box = { x0: x + bb2.min.x, x1: x + bb2.max.x, z0: z + bb2.min.z, z1: z + bb2.max.z };
                  if (box.x0 < -wall || box.x1 > wall || box.z0 < -wall || box.z1 > wall) continue;
                  if (box.x0 < Mf.hole.x1 + 0.16 && box.x1 > Mf.hole.x0 - 0.16 && box.z1 > Mf.hole.z0 - 0.16 && box.z0 < Mf.hole.z1 + 0.16) continue;
                  if (placed.some((p) => box.x0 < p.x1 + gap && box.x1 > p.x0 - gap && box.z0 < p.z1 + gap && box.z1 > p.z0 - gap)) continue;
                  const score = z + 0.07 * Math.abs(x) + Math.random() * 0.025;
                  if (!best || score < best.score) best = { x, z, yaw, box, y: Mf.floor + 0.025 - bb2.min.y, score };
                }
              }
              if (!best) continue;
              gb(type, best.x, best.y, best.z);
              const toy = xn[xn.length - 1];
              toy.b.quaternion.setFromEuler(0, best.yaw, 0);
              toy.b.velocity.setZero();
              toy.b.angularVelocity.setZero();
              toy.b.aabbNeedsUpdate = true;
              toy.b.wakeUp();
              toy.g.position.copy(toy.b.position);
              toy.g.quaternion.copy(toy.b.quaternion);
              placed.push(best.box);
            }
            cottonSettleUntil = performance.now() + 1800;
          }
          function Hh() {if(special())return loadSpecial();
            let t = [...cottonBase.filter((i) => Pe.name === "\uB79C\uB364" || i[4] === Pe.name)].sort(() => Math.random() - 0.5), e = [];
            if (Pe.mode === "season") t = cottonSeasonal.filter((i) => i[8] === cottonSeason);






            if (Pe === hr[3]) {
              cottonVocalFill(t);
              return;
            }
            cottonSettleUntil = performance.now() + 2200;
            for (let i of [-1.48, -0.76, -0.03, 0.7, 1.43]) for (let r of [-1.48, -0.74, 0, 0.74, 1.48]) r < -0.55 && i > 0.15 || e.push([r, i]);
            let n = Math.max(0, Pe.count - xn.length);
            for (let i = 0; i < n; i++) {
              let r = i % e.length, o = Math.floor(i / e.length), [a, c] = e[r];
              let type = t[i % t.length];
              if (!Pe.mode && type[4] !== "\uBCF4\uCEEC\uB85C\uC774\uB4DC") {
                let chance = Math.random();
                if (chance < 0.09) type = cottonRare.find((v) => v[0] === (chance < 0.015 ? "\uC2DC\uD06C\uB9BF " : "\uB808\uC5B4 ") + type[0]) || type;
              }
gb(type, a + (Math.random() - 0.5) * 0.16, 1.26 + o * 0.85 + r % 3 * 0.09, c + (Math.random() - 0.5) * 0.14);





            }
          }
          function cottonModeGeometry() {
            for (let q of cottonRailParts) {
              ye.remove(q.mesh);
              if (q.body) vn.removeBody(q.body);
if(q.display)q.mesh.traverse(t=>{if(t.isMesh&&t.geometry!==gs&&!t.geometry.userData.sharedPlush&&!t.geometry.userData.sharedHair)t.geometry.dispose()});
else if(q.mesh.geometry!==gs){if(q.mesh.material?.map?.repeat.x===4)q.mesh.material.map.dispose();q.mesh.geometry.dispose();}
            }
            cottonRailParts = [];
            const rail = (x, y, z, w, h, d, mat = bn) => {
              let mesh = Bn(w, h, d, x, y, z, mat), body = new Wt({ mass: 0, shape: new fs(new S(w / 2, h / 2, d / 2)), position: new S(x, y, z) });
              vn.addBody(body);
              cottonRailParts.push({ mesh, body });
            };
            const deco = (m) => cottonRailParts.push({ mesh: m, body: null });
for(const m of [...deck,Sf])m.visible=!special();
for(const b of deckBodies)b.collisionFilterMask=special()?0:-1;
specialField(rail,deco);


































            if (Pe.mode === "season") {
              for (let x of [-1.85, -0.9, 0, 0.9, 1.85]) {
                let m = ar(ye, x, 3.68, -2.04, 0.09, 0.09, 0.09, Wa(x === 0 ? 16768896 : 14045027));
                deco(m);
              }
              for (let x of [-1.7, -0.85, 0, 0.85, 1.7]) deco(ar(ye, x, 1.38, 2.02, 0.06, 0.12, 0.06, Wa(4164428)));
              deco(Mn(0, 0.47, 0.67, 0, 1.57, 1.95, Wa(0x276b42)));
              deco(Mn(0, 0.35, 0.64, 0, 1.94, 1.95, Wa(0x38834b)));
              deco(Mn(0, 0.25, 0.58, 0, 2.27, 1.95, Wa(0x539955)));
deco(Mn(.065,.075,.25,0,1.16,1.95,Wa(0x79503b)));
for(let i=0;i<18;i++){let a=i*2.4,y=1.39+i*.06,r=.38-(y-1.39)*.23;deco(ar(ye,Math.cos(a)*r,y,1.95+Math.sin(a)*r,.04,.04,.04,Wa(i%2?0xe34049:0xffd26a)))}
              deco(ar(ye, 0, 2.47, 2.05, 0.07, 0.07, 0.07, Wa(16770455)));
            }
          }
          function Cf() {
            cottonModeGeometry();
            Oi.color.setHex(Pe.color), Fh.color.setHex(Pe.floor), ye.background.setHex(Pe.back), hb();
            let pal = { "\uB0E0\uB0E0": [15976117, 14193823, 16771249], "\uC6B0\uC8FC": [8092088, 3883631, 14144767], "\uB3D9\uBB3C": [11980190, 7574122, 16118463], "\uBCF4\uCEEC\uB85C\uC774\uB4DC": [7913146, 2572617, 10878961], "\uB79C\uB364": [14266579, 8347512, 16769960], "bridge": [16038089, 11627148, 16773536], "ball": [12044031, 6578592, 16770447], "season": [16111520, 4029795, 16774340] }[Pe.name] || { bridge: [16038089, 11627148, 16773536], ball: [12044031, 6578592, 16770447], season: [16111520, 4029795, 16774340] }[Pe.mode] || [15714014, 7754864, 16773038];
            cabinetAccent.color.setHex(pal[0]);
            cabinetTrim.color.setHex(pal[1]);
            cabinetGlow.color.setHex(pal[2]);
            cabinetGlow.emissive.setHex(pal[2]);
            document.querySelectorAll("#machines button").forEach((s) => s.classList.toggle("active", s.textContent === Pe.name));
          }
var cottonRailParts=[],cottonModes=[{...hr[0],name:"두 줄 뽑기",count:1,claw:1.15,mode:"bridge"},{...hr[1],name:"타코야끼",count:50,claw:1.28,mode:"ball"},{...hr[2],name:cottonSeasonNames[cottonSeason],count:18,mode:"season"}];
          hr.push(...cottonModes);
          for (let s of hr) {
            let t = document.createElement("button");
            t.textContent = s.name, t.onclick = () => {
              if (Ie !== "idle") {
                Fe("\uBF51\uAE30\uAC00 \uB05D\uB09C \uB4A4 \uC774\uB3D9\uD558\uC138\uC694.");
                return;
              }
Pe=s;Af();Cf();Hh();kt.x=0;kt.z=ballGame()?-1.38:0;updateHint();if(special()){Zn.position.set(0,8.7,6.45);On.update()}else if(Zn.position.y>8.65&&Zn.position.z>6){Zn.position.set(7,5.8,9);On.update()}
Fe(ballGame()?"뒤쪽 바구니의 공을 집어 중앙 빨간 홈에 넣으세요":special()?"두 봉 사이로 상자를 떨어뜨리세요":s.name+" 기계에 입장했어요!");
            }, jt("machines").append(t);
          }
          Cf();
          Hh();
          var Fn = new Be();
          ye.add(Fn);
          var _w = Bn(0.25, 0.18, 0.25, 0, 0, 0, bn, Fn), za = [];
          for (let s = 0; s < 3; s++) {
            let t = new Be();
            t.rotation.y = s * Math.PI * 2 / 3, Fn.add(t);
            let e = new Be();
            t.add(e), e.position.x = 0.1, Bn(0.075, 0.37, 0.075, 0, -0.17, 0, bn, e);
            let n = Bn(0.075, 0.25, 0.075, -0.065, -0.43, 0, bn, e);
            n.rotation.z = -0.55, za.push(e);
          }
          var vb = Bn(4.1, 0.09, 0.14, 0, 3.94, 0, bn), Rf = Bn(0.36, 0.15, 0.35, 0, 3.86, 0, bn), pf = Bn(0.035, 1, 0.035, 0, 3.7, 0, vf), kt = { x: 0, y: 3.65, z: 0 }, Ie = "idle", ps = 0, Ue = null, Ue2 = null, rr = new S(), rr2 = new S(), or = 0.85, sw = { x: 0, z: 0, vx: 0, vz: 0, lastX: 0, lastZ: 0 }, If = [];
          for (let s of za) for (let t of s.children) {
            if (!t.isMesh) continue;
            let e = new Wt({ type: Wt.KINEMATIC, mass: 0 });
            vn.addBody(e), If.push({ b: e, mesh: t, lastScale: "" });
          }
          var Ua = new B(), Jr = new Je(), ms = new B();
          function bb() {
            for (let s of If) {
              let { b: t, mesh: e } = s;
t.collisionFilterMask=special()?0:-1;t.collisionResponse=e.parent.visible;
              e.getWorldPosition(Ua), e.getWorldQuaternion(Jr), e.getWorldScale(ms);
              let n = e.geometry.parameters, i = [ms.x, ms.y, ms.z].map((r) => r.toFixed(4)).join(",");
              if (s.lastScale !== i) {
                for (let r of [...t.shapes]) t.removeShape(r);
                t.addShape(new fs(new S(n.width * ms.x / 2, n.height * ms.y / 2, n.depth * ms.z / 2))), s.lastScale = i;
              }
              t.position.set(Ua.x, Ua.y, Ua.z), t.quaternion.set(Jr.x, Jr.y, Jr.z, Jr.w), t.velocity.setZero(), t.angularVelocity.setZero(), t.aabbNeedsUpdate = true;
            }
          }
          var yw = Mn(0.18, 0.145, 0.18, 0, 0.05, 0, bn, Fn), vw = Mn(0.184, 0.184, 0.035, 0, 0.04, 0, wn, Fn);
          for (let s = 0; s < 3; s++) {
            let t = s * Math.PI * 2 / 3, e = Mn(0.025, 0.025, 0.03, Math.cos(t) * 0.15, 0.02, Math.sin(t) * 0.15, Ha, Fn, 8);
            e.rotation.z = Math.PI / 2;
          }
          for (let s of [-0.16, 0.16]) {
            let t = Mn(0.055, 0.055, 0.045, s, 3.94, 0, wn, Rf, 12);
            t.position.set(s, 0.08, 0), t.rotation.z = Math.PI / 2;
          }
          var yn = /* @__PURE__ */ new Set(), he = [], Le = 20;
          try {
            Le = Number(localStorage.getItem("clawCoins") ?? 20), (!Number.isFinite(Le) || Le < 0) && (Le = 20);
          } catch {
          }
          function jn() {
            if (jt("roomWallet")) jt("roomWallet").textContent = "\uBCF4\uC720 \uCF54\uC778 " + Le;
            jt("wallet").textContent = "\u{1FA99} " + Le;
            try {
              localStorage.setItem("clawCoins", String(Le));
            } catch {
            }
          }
          jn();
          jt("daily").onclick = () => {
            let s = (/* @__PURE__ */ new Date()).toLocaleDateString();
            try {
              if (localStorage.getItem("clawDaily") === s) {
                Fe("\uC624\uB298 \uBB34\uB8CC \uCF54\uC778\uC744 \uC774\uBBF8 \uBC1B\uC558\uC5B4\uC694!");
                return;
              }
              localStorage.setItem("clawDaily", s);
            } catch {
            }
            Le += 10, jn(), Fe("\uBB34\uB8CC \uCF54\uC778 10\uAC1C \uC9C0\uAE09!");
          };
          try {
            he = JSON.parse(localStorage.getItem("clawCollection") || "[]");
          } catch {
          }
          var pi = {}, to = [];
          try {
            pi = JSON.parse(localStorage.getItem("cottonShelf05") || "{}"), to = JSON.parse(localStorage.getItem("cottonRewards05") || "[]");
          } catch {
          }
          var we = -1, ur = false, so = false, _n, Ui, Fi, Un, lr = [], ln = (s) => s[3] + " " + s[0], Lh = [...hn, ...db], Nh = () => (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE"), Qt = { day: Nh(), plays: 0, wins: 0, sales: 0, streak: 0, claimed: [], seen: [], seconds: 0 };
          try {
            let s = JSON.parse(localStorage.getItem("cottonEconomy051") || "null");
            s && typeof s == "object" && Object.assign(Qt, s);
          } catch {
          }
          Qt.seen = [.../* @__PURE__ */ new Set([...Array.isArray(Qt.seen) ? Qt.seen : [], ...he])];
          var Gh = false, ka = false, Mb = [["plays", "\uBF51\uAE30 5\uD68C \uB3C4\uC804", 5, 3], ["wins", "\uC778\uD615 3\uAC1C \uD68D\uB4DD", 3, 5], ["sales", "\uC911\uBCF5 \uC778\uD615 1\uAC1C \uD310\uB9E4", 1, 2]];
          function gi() {
            try {
              localStorage.setItem("cottonEconomy051", JSON.stringify(Qt));
            } catch {
            }
          }
          function eo() {
            Qt.day !== Nh() && (Object.assign(Qt, { day: Nh(), plays: 0, wins: 0, sales: 0, claimed: [] }), gi());
          }
          function zi() {
            eo(), jt("coinTimer").textContent = "\uC790\uB3D9 \uCDA9\uC804 +1 \xB7 " + (60 - Qt.seconds) + "\uCD08 \uB0A8\uC74C (\uAC8C\uC784\uC744 \uC5F4\uC5B4 \uB454 \uB3D9\uC548)", jt("streakInfo").textContent = "\uC5F0\uC18D \uC131\uACF5 " + Qt.streak + "\uD68C \xB7 3\uC5F0\uC18D +3 / 5\uC5F0\uC18D +5 / \uC774\uD6C4 5\uD68C\uB9C8\uB2E4 +5", jt("emergency").disabled = Le !== 0 || Ie !== "idle";
            let s = jt("missions");
            s.replaceChildren();
            for (let [t, e, n, i] of Mb) {
              let r = document.createElement("div"), o = document.createElement("button");
              r.textContent = e + " " + Math.min(Qt[t], n) + "/" + n + " ", o.textContent = Qt.claimed.includes(t) ? "\uC218\uB839 \uC644\uB8CC" : "+" + i + " \uCF54\uC778 \uBC1B\uAE30", o.disabled = Qt.claimed.includes(t) || Qt[t] < n, o.onclick = () => {
                eo(), !(Qt.claimed.includes(t) || Qt[t] < n) && (Qt.claimed.push(t), Le += i, jn(), gi(), zi(), Fe("\uC77C\uC77C \uBBF8\uC158 \uBCF4\uC0C1 +" + i + " \uCF54\uC778"));
              }, r.append(o), s.append(r);
            }
          }
          function wb() {
            if (ka) {
              if (ka = false, !Gh) Qt.streak = 0;
              else {
                Qt.streak++;
                let s = Qt.streak === 3 ? 3 : Qt.streak % 5 === 0 ? 5 : 0;
                s && (Le += s, jn(), Fe("\uD68D\uB4DD! " + Qt.streak + "\uC5F0\uC18D \uC131\uACF5 \uBCF4\uB108\uC2A4 +" + s + " \uCF54\uC778"));
              }
              gi(), zi();
            }
          }
          function Sb() {
            if (we < 0 || we >= he.length) return;
            let s = he[we];
            if (he.filter((e) => e === s).length < 2 || !confirm(s + " \uC911\uBCF5 \uC778\uD615 1\uAC1C\uB97C 2\uCF54\uC778\uC5D0 \uD310\uB9E4\uD560\uAE4C\uC694?")) return;
            eo(), he.splice(we, 1);
            let t = {};
            for (let [e, n] of Object.entries(pi)) {
              let i = Number(e);
              i !== we && (t[i > we ? i - 1 : i] = n);
            }
            pi = t, we = Math.min(we, he.length - 1), Le += 2, Qt.sales++;
            try {
              localStorage.setItem("clawCollection", JSON.stringify(he));
            } catch {
            }
            ro(), gi(), jn(), zi(), oo(), Bi(), Fe("\uC911\uBCF5 \uC778\uD615 \uD310\uB9E4 +2 \uCF54\uC778");
          }
          jt("emergency").onclick = () => {
            Le === 0 && Ie === "idle" && (Le += 5, jn(), zi(), Fe("\uAE34\uAE09 \uC9C0\uC6D0\uAE08 5\uCF54\uC778 \uC9C0\uAE09!"));
          };
          var Dh = performance.now(), Ba = 0;
          setInterval(() => {
            let s = performance.now(), t = s - Dh;
            if (Dh = s, !document.hidden) {
              Ba += Math.min(t, 2e3);
              let e = Math.floor(Ba / 1e3);
              if (Ba -= e * 1e3, e) {
                for (Qt.seconds += e; Qt.seconds >= 60; ) Qt.seconds -= 60, Le++, jn();
                gi();
              }
            }
            zi();
          }, 1e3);
          document.addEventListener("visibilitychange", () => {
            Dh = performance.now(), Ba = 0;
          });
          function ro() {
            try {
              localStorage.setItem("cottonShelf05", JSON.stringify(pi)), localStorage.setItem("cottonRewards05", JSON.stringify(to));
            } catch {
            }
          }
          function oo() {
            jt("count").textContent = he.length;
            let s = jt("items");
            s.replaceChildren(), jt("progress").textContent = [...new Set(hn.map(t=>t[4]))].map(name=>({name})).map((e) => {
              let n = hn.filter((i) => i[4] === e.name);
              return e.name + " " + n.filter((i) => Qt.seen.includes(ln(i))).length + "/" + n.length + (to.includes(e.name) ? " \u2713" : "");
            }).join(" \xB7 ");
            for (let e of [...new Set(hn.map(t=>t[4]))].map(name=>({name}))) {
              let n = document.createElement("h3");
              n.textContent = e.name, n.style.gridColumn = "1/-1", s.append(n);
              for (let i of hn.filter((r) => r[4] === e.name)) {
                let r = he.map((a, c) => a === ln(i) ? c : -1).filter((a) => a >= 0), o = document.createElement("button");
                o.textContent = r.length ? i[3] + " " + i[0] + `
\xD7 ` + r.length : "? " + i[0] + `
\uBBF8\uD68D\uB4DD`, o.disabled = !r.length, o.onclick = () => {
                  we = r[0], ur = false, Bi();
                }, s.append(o);
              }
            }
            let t = he.map((e, n) => ({ v: e, i: n })).filter((e) => !hn.some((n) => ln(n) === e.v));
            if (t.length) {
              let e = document.createElement("h3");
              e.textContent = "\uB808\uAC70\uC2DC \uBCF4\uAD00\uD568", e.style.gridColumn = "1/-1", s.append(e);
              for (let n of t) {
                let i = document.createElement("button");
                i.textContent = n.v, i.onclick = () => {
                  we = n.i, ur = false, Bi();
                }, s.append(i);
              }
            }
          }
          function Pf() {
            for (let s of hr.slice(0, 4)) {
              let t = cottonBase.filter((e) => e[4] === s.name);
              !to.includes(s.name) && t.every((e) => Qt.seen.includes(ln(e))) && (to.push(s.name), Le += 25, jn(), ro(), Fe(s.name + " \uC2DC\uB9AC\uC988 \uC644\uC131! +25 \uCF54\uC778"));
            }
          }
          function Eb() {
            if (!Un) {
              _n = new Ii(), _n.background = new Bt(15590622), _n.environment = ye.environment, _n.environmentIntensity = 0.35, _n.add(new $s(16777215, 10256793, 2.8));
              let t = new os(16777215, 2);
              t.position.set(3, 5, 4), _n.add(t), Ui = new De(42, 1, 0.1, 50), Ui.position.set(2, 1.7, 3), Un = new Nr({ antialias: true }), Un.setPixelRatio(Math.min(devicePixelRatio, 1.5)), Un.toneMapping = fa, Un.toneMappingExposure = 1.03, jt("preview").append(Un.domElement), Fi = new qr(Ui, Un.domElement), Fi.enablePan = false, Fi.enableDamping = true, Fi.target.set(0, 0.1, 0);
            }
            so = true;
            let s = jt("preview");
            Un.setSize(s.clientWidth, s.clientHeight), Ui.aspect = s.clientWidth / s.clientHeight, Ui.updateProjectionMatrix(), we < 0 && he.length && (we = 0), Bi();
          }
          function Uh(s) {
            if (s[4]) return Bh(s).g;
            let t = new Be(), e = Wa(s[1]);
            ar(t, 0, -0.13, 0, 0.25, 0.29, 0.22, e), ar(t, 0, 0.2, 0, 0.29, 0.26, 0.25, e);
            for (let n of [-1, 1]) ar(t, n * 0.12, 0.23, 0.23, 0.03, 0.04, 0.02, vf), ar(t, n * 0.22, 0.4, 0, 0.09, s[2] === "rabbit" ? 0.23 : 0.1, 0.09, e), ar(t, n * 0.21, -0.1, 0, 0.11, 0.17, 0.11, e);
            return t;
          }
          function Tb() {
            for (let s of lr) _n.remove(s), s.traverse((t) => {
              t.isMesh && t.geometry !== gs && !t.geometry.userData.sharedHair && !t.geometry.userData.sharedPlush && t.geometry.dispose();
            });
            lr = [];
          }
          function Lf(s) {
            return pi[s] || (pi[s] = { x: (s % 5 - 2) * 0.85, y: Math.floor(s / 15) * 0.9, z: (Math.floor(s / 5) % 3 - 1) * 0.8, r: 0 }), pi[s];
          }
          var cottonRoomOn = false, cottonRoomState = { wall: 0, floor: 0, furniture: 0 };
          try {
            Object.assign(cottonRoomState, JSON.parse(localStorage.getItem("cottonRoom017") || "{}"));
          } catch {
          }
          function cottonRoomSave() {
            try {
              localStorage.setItem("cottonRoom017", JSON.stringify(cottonRoomState));
            } catch {
            }
          }
          function cottonRoomBuild() {
            const add = (w, h, d, x, y, z, color) => {
              let m = Bn(w, h, d, x, y, z, Wa(color), _n);
              lr.push(m);
              return m;
            };
            let wall = [16771551, 14478306, 14866932], floor = [14006688, 15325132, 12966363];
            add(6, 0.12, 5, 0, -0.66, 0, floor[cottonRoomState.floor % 3]);
            add(6, 4, 0.1, 0, 1.3, -2.5, wall[cottonRoomState.wall % 3]);
            add(0.1, 4, 5, -3, 1.3, 0, wall[cottonRoomState.wall % 3]);
            if (cottonRoomState.furniture >= 1) {
              add(1.25, 0.35, 1.9, 2, -0.37, 1.1, 13018020);
              add(1.2, 0.15, 1.8, 2, -0.12, 1.1, 16769772);
              add(0.85, 0.16, 0.38, 2, 0.02, 0.49, 16774633);
            }
            if (cottonRoomState.furniture >= 2) {
              add(0.7, 0.8, 0.55, -2.4, -0.17, 1.5, 13412748);
              add(0.65, 0.08, 0.55, -2.4, 0.28, 1.5, 16771551);
            }
            if (cottonRoomState.furniture >= 3) {
              add(0.07, 1.3, 0.07, -2.5, 0.08, -1.8, 11903114);
              add(0.45, 0.3, 0.45, -2.5, 0.78, -1.8, 16770987);
            }
          }
          function Bi() {
            if (!so) return;
            Tb();
            if (cottonRoomOn && ur) cottonRoomBuild();
            let s = Lh.find((e) => ln(e) === he[we]);
            jt("details").replaceChildren();
            let t = document.createElement("div");
            if (t.textContent = s ? s[0] + " \xB7 " + (s[4] || "\uB808\uAC70\uC2DC") + " \xB7 " + (s[6] ? Math.round(s[6] * 35) + " cm" : "\uAE30\uC874 \uC778\uD615") + " \xB7 " + (s[5] ? Math.round(s[5] * 1e3) + " g" : "") + " \xB7 " + (we + 1) + "\uBC88\uC9F8 \uBCF4\uAD00 \uC778\uD615" : "\uC778\uD615\uC744 \uBF51\uC73C\uBA74 \uC5EC\uAE30\uC11C \uAC10\uC0C1\uD560 \uC218 \uC788\uC5B4\uC694.", jt("details").append(t), s) {
              let e = document.createElement("select");
              he.forEach((r, o) => {
                let a = document.createElement("option");
                a.value = o, a.textContent = o + 1 + " \xB7 " + r, a.selected = o === we, e.append(a);
              }), e.onchange = () => {
                we = +e.value, Bi();
              }, jt("details").append(e);
              let n = document.createElement("button");
              n.id = "sellToy", n.textContent = "\uC911\uBCF5 \uC778\uD615 \uD310\uB9E4 +2\uCF54\uC778", n.disabled = he.filter((r) => r === he[we]).length < 2, n.onclick = Sb, jt("details").append(n);
              let i = document.createElement("button");
              i.textContent = "\u{1F955} \uC774 \uC778\uD615 \uC790\uB791\uD558\uAE30", i.onclick = () => window.openCottonSocial(he[we]), jt("details").append(i);
            }
            if (ur) {
              let e = Math.max(1, Math.ceil(he.length / 15));
              for (let n = 0; n < e; n++) {
                let i = new Zt(new fn(4.6, 0.09, 2.8), Wa(13809360));
                i.position.y = n * 0.9 - 0.5, _n.add(i), lr.push(i);
              }
              for (let n = 0; n < he.length; n++) {
                let i = Lh.find((a) => ln(a) === he[n]);
                if (!i) continue;
                let r = Uh(i), o = Lf(n);
                r.scale.multiplyScalar(0.72), r.position.set(o.x, o.y, o.z), r.rotation.y = o.r, _n.add(r), lr.push(r);
              }
              Fi.target.set(0, (e - 1) * 0.45, 0), Ui.position.set(5, 3 + e * 0.5, 6);
            } else if (s) {
              let e = Uh(s);
              _n.add(e), lr.push(e), Fi.target.set(0, 0.1, 0), Ui.position.set(1.7, 1.1, 2.4);
            }
            Fi.update(), ro();
          }
          function Ab() {
            Un && (Fi.update(), Un.render(_n, Ui));
          }
          jt("shelf").onclick = () => {
            cottonRoomOn = false;
            ur = !ur;
            Bi();
          };
          jt("cottonRoom").onclick = () => {
            cottonRoomOn = true;
            ur = true;
            Bi();
          };
          jt("openRoom").onclick = () => {
            cottonRoomOn = true;
            ur = true;
            jt("show").click();
            jt("cottonRoom").click();
          };
          for (const [id2, key, cost] of [["cottonWall", "wall", 3], ["cottonFloor", "floor", 3], ["cottonFurniture", "furniture", 5]]) jt(id2).onclick = () => {
            if (key === "furniture" && cottonRoomState.furniture >= 3) {
              alert("\uAC00\uAD6C\uB97C \uBAA8\uB450 \uAD6C\uB9E4\uD588\uC5B4\uC694!");
              return;
            }
            if (Le < cost) {
              alert("\uCF54\uC778\uC774 \uBD80\uC871\uD574\uC694.");
              return;
            }
            Le -= cost;
            jn();
            cottonRoomState[key]++;
            cottonRoomSave();
            cottonRoomOn = true;
            ur = true;
            Bi();
          };
          for (let [s, t, e, n] of [["leftToy", -0.15, 0, 0], ["rightToy", 0.15, 0, 0], ["upToy", 0, -0.15, 0], ["downToy", 0, 0.15, 0], ["turnToy", 0, 0, Math.PI / 6]]) jt(s).onclick = () => {
            if (we < 0) return;
            let i = Lf(we);
            i.x = hs.clamp(i.x + t, -2, 2), i.z = hs.clamp(i.z + e, -1.1, 1.1), i.r += n, ur = true, ro(), Bi();
          };
          oo();
          jt("show").onclick = () => {
            jt("collection").style.display = "block", yn.clear(), oo(), Eb();
          };
          jt("close").onclick = () => {
            jt("collection").style.display = "none", so = false, yn.clear();
          };
          function Fe(s) {
            jt("status").textContent = s;
          }
          var Di = null;
          function Nf(s = 440) {
            if (window.cottonMuted) return;
            try {
              Di ??= new (window.AudioContext || window.webkitAudioContext)(), Di.resume();
              let t = Di.createOscillator(), e = Di.createGain();
              t.frequency.value = s, e.gain.setValueAtTime(0.045, Di.currentTime), e.gain.exponentialRampToValueAtTime(1e-3, Di.currentTime + 0.15), t.connect(e).connect(Di.destination), t.start(), t.stop(Di.currentTime + 0.16);
            } catch {
            }
          }
          function Wh() {
            if (Ie === "idle" && jt("dreamRoom").hidden && jt("collection").style.display !== "block" && jt("socialPanel").hidden) {
              if (performance.now() < cottonSettleUntil) {
                Fe("\uC778\uD615 \uBC30\uCE58\uAC00 \uC548\uC815\uB418\uB294 \uC911\uC774\uC5D0\uC694.");
                return;
              }
              if (Le < 1) {
                Fe("\uCF54\uC778\uC774 \uBD80\uC871\uD574\uC694. \uBB34\uB8CC \uCF54\uC778\uC744 \uBC1B\uC544 \uBCF4\uC138\uC694!");
                return;
              }
              Nf(330), Le--, jn(), eo(), Qt.plays++, ka = true, Gh = false, gi(), Ie = "down", zi(), jt("grab").disabled = true, Fe("\uC9D1\uAC8C \uD558\uAC15 \uC911\u2026");
            }
          }
          jt("grab").onclick = Wh;
          jt("refill").onclick = () => {
if(Ie==="idle"){if(ballGame()){for(const o of xn.filter(o=>o.inRack)){ye.remove(o.g);vn.removeBody(o.b);disposeGamePiece(o)}xn=xn.filter(o=>!o.inRack);stockBalls();Fe("공 50개를 채웠어요");return}Af();Cf();Hh();Fe(special()?"새 경품 · "+prize[0]:"새 인형을 가득 채웠어요!")}
          };
          document.addEventListener("keydown", (s) => {
            if (!jt("dreamRoom").hidden || jt("collection").style.display === "block" || !jt("socialPanel").hidden || ["INPUT", "TEXTAREA", "SELECT"].includes(s.target?.tagName)) return;
            let t = s.key.toLowerCase();
            t = { arrowup: "w", arrowdown: "s", arrowleft: "a", arrowright: "d" }[t] || t, t === "r" && (Zn.position.set(0, 4, 8), On.update()), ["w", "a", "s", "d", " "].includes(t) && (s.preventDefault(), rememberTap(t), yn.add(t), t === " " && Wh());
          });
          document.addEventListener("keyup", (s) => yn.delete({ arrowup: "w", arrowdown: "s", arrowleft: "a", arrowright: "d" }[s.key.toLowerCase()] || s.key.toLowerCase()));
          window.addEventListener("blur", () => yn.clear());
          document.addEventListener("cotton-social-open", () => yn.clear());
          document.querySelectorAll("[data-m]").forEach((s) => {
            s.onpointerdown = (t) => {
              t.preventDefault(), s.setPointerCapture(t.pointerId), rememberTap(s.dataset.m), yn.add(s.dataset.m);
            }, s.onpointerup = s.onpointercancel = s.onlostpointercapture = () => yn.delete(s.dataset.m);
          });
          document.querySelectorAll("[data-angle]").forEach((s) => s.onclick = () => {
            let t = [[0, 4.6, 10], [10, 4.6, 0], [-10, 4.6, 0], [7, 5.8, 9], [0, 12, 0.01], [0, 4.6, -10]][+s.dataset.angle];
            Zn.position.set(...t), On.update();
          });
          function qh() {
            let s = jt("view");
            be.setSize(s.clientWidth, s.clientHeight), Zn.aspect = s.clientWidth / s.clientHeight, Zn.updateProjectionMatrix();
          }
          window.addEventListener("resize", qh);
          qh();
          var mf = performance.now();
          function Ih(s, t, e) {
            return s + Math.sign(t - s) * Math.min(Math.abs(t - s), e);
          }
          const tapBuffer = new Set();
          function rememberTap(key) {
            if (Ie==="idle" && ["w","a","s","d"].includes(key) && !yn.has(key)) tapBuffer.add(key);
          }
          window.addEventListener("blur",()=>tapBuffer.clear());
          function Df(s) {
            requestAnimationFrame(Df);
            let t = Math.min(0.035, (s - mf) / 1e3);
            mf = s;
            if(roomActive||so||!jt('socialPanel').hidden||Ie!=='idle')tapBuffer.clear();
            if(roomActive && Ie==="idle"){roomFrame();return;}
            if(Ie==="idle" && !jt("socialPanel").hidden)return;
            let e = Pe.speed * t;
            if (Ie === "idle") {
              kt.x = hs.clamp(kt.x + (((yn.has("d") || tapBuffer.has("d")) ? 1 : 0) - ((yn.has("a") || tapBuffer.has("a")) ? 1 : 0)) * e, ballGame()?-1.36:-1.65, 1.65);
              kt.z = hs.clamp(kt.z + (((yn.has("s") || tapBuffer.has("s")) ? 1 : 0) - ((yn.has("w") || tapBuffer.has("w")) ? 1 : 0)) * e, ballGame()?-1.74:-1.65, 1.65);
              tapBuffer.clear();if (!Ue) Ue2 = null;
            }
if(special())playSpecial(t,e);else             if (Ie === "down") {
              or = 1.02;
              kt.y -= t * 1.05;
              let n2 = xn.filter((r) => Math.hypot(r.b.position.x - kt.x, r.b.position.z - kt.z) < Pe.grip * 0.9);
              let i2 = Math.max(0.8, ...n2.map((r) => (r.b.updateAABB(), r.b.aabb.upperBound.y)));
              if (kt.y < Math.min(3.35, i2 + 0.31)) {
                Ie = "close";
                ps = 0;
                Nf(180);
              }
            }
if(!special()&&Ie==="close"){
              ps += t;
              or = Math.max(0.16, 1.02 - ps * 1.28);
              for (let n2 of xn) {
                let i2 = n2.b.position.x - kt.x, r = n2.b.position.z - kt.z, o = Math.hypot(i2, r);
                if (o < 0.88 && Math.abs(n2.b.position.y - (kt.y - 0.55)) < 0.74 && o > 0.28) {
                  n2.b.wakeUp();
                  n2.b.applyForce(new S(-i2 * 5.2, 0, -r * 5.2));
                }
              }
              if (ps > 0.72) {
                let n2 = xn.map((i2) => ({ t: i2, d: Math.hypot(i2.b.position.x - kt.x, i2.b.position.z - kt.z), v: Math.abs(i2.b.position.y - (kt.y - 0.55)) })).filter((i2) => i2.d < Pe.grip + (i2.t.grip || 0) + 0.02 && i2.v < (i2.t.height || 0.27) + 0.31).sort((i2, r) => i2.d + i2.v * 0.32 - r.d - r.v * 0.32);







                if (n2.length) {
                  Ue = n2[0].t;
                  rr.set(Ue.b.position.x - kt.x, Ue.b.position.y - kt.y, Ue.b.position.z - kt.z);
                  let i2 = n2.find((r) => r.t !== Ue && r.d < Pe.grip * 0.96 && r.v < (r.t.height || 0.27) + 0.24);
                  if (i2) {
                    Ue2 = i2.t;
                    rr2.set(Ue2.b.position.x - kt.x, Ue2.b.position.y - kt.y, Ue2.b.position.z - kt.z);
                  } else Ue2 = null;
                }
                Ie = "up";
                Nf(260);
                Fe(Ue ? Ue2 ? "\uC778\uD615 \uB450 \uAC1C\uAC00 \uAC19\uC774 \uAC78\uB838\uC5B4\uC694!" : "\uC778\uD615\uC744 \uB4E4\uC5B4 \uC62C\uB9AC\uB294 \uC911!" : "\uC557, \uBE48 \uC9D1\uAC8C!");
              }
            }
            if (!special() && Ie === "up") {
              kt.y = Ih(kt.y, 3.65, t * 1.12);
              if (kt.y >= 3.65) Ie = "return";
            }
            if (!special() && Ie === "return") {
              let offsets = [Ue ? rr : null, Ue2 ? rr2 : null].filter(Boolean), dx2 = offsets.reduce((a, b) => a + b.x, 0) / Math.max(1, offsets.length), dz = offsets.reduce((a, b) => a + b.z, 0) / Math.max(1, offsets.length), tx2 = hs.clamp(-1.38 - dx2, -1.78, -0.96), tz = hs.clamp(1.33 - dz, 0.95, 1.78);
              kt.x = Ih(kt.x, tx2, e);
              kt.z = Ih(kt.z, tz, e);
              if (Math.abs(kt.x - tx2) + Math.abs(kt.z - tz) < 0.01) {
                Ie = "release";
                ps = 0;
                Nf(390);
                if (Ue) {
                  Ue.b.velocity.x *= 0.15;
                  Ue.b.velocity.z *= 0.15;
                  Ue.b.angularVelocity.scale(0.35, Ue.b.angularVelocity);
                  Ue.b.wakeUp();
                }
                if (Ue2) {
                  Ue2.b.velocity.x *= 0.15;
                  Ue2.b.velocity.z *= 0.15;
                  Ue2.b.angularVelocity.scale(0.35, Ue2.b.angularVelocity);
                  Ue2.b.wakeUp();
                }
                Ue = null;
                Ue2 = null;
                Fe("\uC778\uD615 \uBC30\uCD9C \uC911\u2026");
              }
            }
            if (!special() && Ie === "release") {
              ps += t;
              or = Math.min(1.02, or + t * 2);
              if (ps > 2.4) {
                Ie = "idle";
                wb();
                jt("grab").disabled = false;
                jt("status").textContent.startsWith("\uD68D\uB4DD!") || Fe("\uB2E4\uC2DC \uB3C4\uC804\uD574 \uBCF4\uC138\uC694!");
              }
            }
            if (Ue || Ue2) {
              let hold = (r, o, a = 0) => {
                if (!r) return;
                let c = r.b;
                c.wakeUp();
                let l = new S(kt.x + o.x - sw.x * o.y, kt.y + o.y, kt.z + o.z + sw.z * o.y).vsub(c.position), h = l.scale(82 - a).vsub(c.velocity.scale(7.6));
                h.y += c.mass * 9.82;
                let d = Math.max(12, Pe.force - 14 * c.mass - 15 * Math.hypot(o.x, o.z) + (r.type[2] === "cake" ? 7 : 0) - a);
                if (h.length() > d || Math.hypot(l.x, l.z) > 0.47) {
                  if (r === Ue) Ue = null;
                  else Ue2 = null;
                  Fe("\uC778\uD615\uC774 \uBBF8\uB044\uB7EC\uC84C\uC5B4\uC694!");
                } else c.applyForce(h);
              };
              hold(Ue, rr, 0);
              hold(Ue2, rr2, 4);
            }
            let n = (kt.x - sw.lastX) / Math.max(t, 1e-3), i = (kt.z - sw.lastZ) / Math.max(t, 1e-3);
            sw.lastX = kt.x;
            sw.lastZ = kt.z;
            sw.vx += (n * -0.18 - sw.x * 8 - sw.vx * 2.2) * t;
            sw.vz += (i * 0.18 - sw.z * 8 - sw.vz * 2.2) * t;
            sw.x += sw.vx * t;
            sw.z += sw.vz * t;
            sw.x = hs.clamp(sw.x, -0.22, 0.22);
            sw.z = hs.clamp(sw.z, -0.22, 0.22);
            Fn.position.set(kt.x, kt.y, kt.z);
            Fn.scale.set(Pe.claw, 1.23, Pe.claw);
            Fn.rotation.z = sw.x * 0.95;
            Fn.rotation.x = sw.z * 0.75;
            for (let [idx, r] of za.entries()) {
              r.rotation.z = or;
r.visible=!special()||idx<2;r.parent.rotation.y=idx*Math.PI*(special()?1:2/3);
              r.children[0].material=ballGame()?Wa(0x24ad75):special()?Wa(0x3874a8):bn;
              r.children[1].scale.z=ballGame()?10.8:1;
            }
            Fn.updateMatrixWorld(true);
            bb();
            for (let r of xn) ff(r);
            vn.step(1 / 120, t, 6);
            for (let r = xn.length - 1; r >= 0; r--) {
              let o = xn[r];
ff(o);o.g.position.copy(o.b.position);o.g.quaternion.copy(o.b.quaternion);
const won=yb(o);
if(o.discard){ye.remove(o.g);vn.removeBody(o.b);xn.splice(r,1);disposeGamePiece(o);continue}
if(won){
                if (!ka || performance.now() < cottonSettleUntil) {
                  ye.remove(o.g);
                  vn.removeBody(o.b);
                  xn.splice(r, 1);
                  continue;
                }

                Nf(880);
                Le += 2;
                jn();
                he.push(ln(o.type));
                eo();
                Qt.wins++;
                ka && (Gh = true);
                Qt.seen.includes(ln(o.type)) || Qt.seen.push(ln(o.type));
                gi();
                zi();
                try {
                  localStorage.setItem("clawCollection", JSON.stringify(he));
                } catch {
                }
                oo();
                Pf();
                window.cottonNewPrize?.(ln(o.type));
                Fe("\uD68D\uB4DD! " + o.type[0]);if(special())disposeGamePiece(o);
                ye.remove(o.g);
                vn.removeBody(o.b);
                xn.splice(r, 1);
                if (Ue === o) Ue = null;
                if (Ue2 === o) Ue2 = null;
              }
            }
            vb.position.z = kt.z;
            Rf.position.set(kt.x, 3.86, kt.z);
            Fn.position.set(kt.x, kt.y, kt.z);
            Fn.rotation.z = sw.x * 0.95;
            Fn.rotation.x = sw.z * 0.75;
            for (let r of za) r.rotation.z = or;
            Fn.scale.set(Pe.claw, 1.23, Pe.claw);
            pf.position.set(kt.x, (4 + kt.y) / 2, kt.z);
            pf.scale.y = Math.max(0.05, 4 - kt.y);
            mi.visible = Zn.position.y < 7.8;
            Oh.visible = Zn.position.z > -0.1;
            aimSpecial();On.update();
            roomActive ? roomFrame() : so ? Ab() : jt("socialPanel").hidden && be.render(ye, Zn);
          }
          const roomKey = "cottonDreamRoom019";
          let roomData = { wall: 0, floor: 0, night: false, objects: [], storage: [], paidRoom: true };
          try {
            let old = JSON.parse(localStorage.getItem(roomKey));
            if (old && Array.isArray(old.objects)) {
              roomData = { ...roomData, ...old };
              if (!old.paidRoom) {
                roomData.objects = old.objects.filter((o) => o.kind === "toy").map((o) => ({ ...o, y: 0 }));
                roomData.storage = [];
              }
              roomData.paidRoom = true;
              roomData.storage = Array.isArray(roomData.storage) ? roomData.storage : [];
            }
          } catch {
          }
          ;
          let roomScene, roomCamera, roomRenderer, roomOrbit, roomGroup, roomLightA, roomLightB, roomActive = false, roomSelected = "", roomSerial = Date.now();
          const roomNames = { bed: "\uCE68\uB300", bedCloud: "\uAD6C\uB984 \uCE68\uB300", bedPrincess: "\uACF5\uC8FC \uCE68\uB300", shelf: "\uC6D0\uBAA9 \uC120\uBC18", shelfArch: "\uC544\uCE58 \uC120\uBC18", cabinet: "\uC720\uB9AC \uC9C4\uC5F4\uC7A5", cabinetLED: "LED \uC9C4\uC5F4\uC7A5", desk: "\uD654\uC7A5\uB300", deskVintage: "\uBE48\uD2F0\uC9C0 \uD654\uC7A5\uB300", chair: "\uC2A4\uD234", chairBunny: "\uD1A0\uB07C \uC758\uC790", lamp: "\uC2A4\uD0E0\uB4DC", lampMoon: "\uB2EC \uC870\uBA85", rug: "\uB7EC\uADF8", rugHeart: "\uD558\uD2B8 \uB7EC\uADF8", plant: "\uD654\uBD84", plantTulip: "\uD2A4\uB9BD \uD654\uBD84" };
          function roomSave() {
            try {
              localStorage.setItem(roomKey, JSON.stringify(roomData));
            } catch {
              jt("roomHint").textContent = "\uC800\uC7A5 \uACF5\uAC04\uC774 \uBD80\uC871\uD574\uC694.";
            }
          }
          function roomMat(color, extra = {}) {
            return new is({ color, roughness: 0.75, ...extra });
          }
          function roomBox(g, w, h, d, x, y, z, color, r = 0.035) {
            let m = roomMat(color);
            return Me(w, h, d, x, y, z, m, g, Math.min(r, w / 3, h / 3, d / 3));
          }
          function roomBall(g, x, y, z, a, b, c, color) {
            return ar(g, x, y, z, a, b, c, roomMat(color));
          }
function atelierFurnitureModel(kind){
 const g=new T.Group(),wood=am('wood',kind==='deskVintage'?0x99714e:0xf0d5af),ivory=am('ceramic',0xf6eee1),brass=am('metal',0xbba275),rose=am('cloth',0xd9a8ac),linen=am('cloth',0xf4eadd),ink=am('ceramic',0x66575d),sage=am('cloth',0xabbba5);
 const box=(w,h,d,x,y,z,m=wood,r=.04)=>axBox(g,w,h,d,x,y,z,m,r),ball=(x,y,z,a,b,c,m)=>axBall(g,x,y,z,a,b,c,m),tube=(p,r,m)=>axTube(g,p,r,m),leg=(x,z,h)=>axLathe(g,[[.04,0],[.052,.025],[.045,h*.25],[.036,h*.7],[.055,h]],wood,x,0,z);
 if(kind.startsWith('bed')){
 const cloud=kind==='bedCloud',princess=kind==='bedPrincess',cover=am('cloth',cloud?0xc7c4de:princess?0xcba7bd:0xb2b9ad);
 box(1.65,.19,2.32,0,.26,0,cloud?ivory:wood,.085);for(let x of [-.67,.67])for(let z of [-.97,.97])leg(x,z,.23);
 if(cloud){for(let i=0;i<5;i++){let x=(i-2)*.29;ball(x,.75+Math.cos(x*2)*.12,-1.04,.28,.23,.11,linen);}box(1.48,.35,.14,0,.65,-1.03,linen,.06);}
 else {box(1.68,princess?1.2:1.08,.12,0,princess?.72:.64,-1.11,wood,.07);box(1.47,.69,.09,0,.85,-1.025,princess?rose:linen,.045);for(let x of [-.48,0,.48])for(let y of [.65,.92]){ball(x,y,-.971,.018,.018,.012,princess?rose:linen);tube([[x-.055,y-.04,-.976],[x,y,-.984],[x+.055,y+.04,-.976]],.002,am('cloth',0xc2a8a0));}}
 if(princess){for(let x of [-.70,.70]){axLathe(g,[[.035,0],[.055,.06],[.035,.11],[.029,1.67],[.04,1.84],[.025,1.94]],brass,x,.2,-1.10);ball(x,2.17,-1.1,.067,.067,.067,brass);}axCurve(g,t=>[-.7+1.4*t,1.98+Math.sin(t*Math.PI)*.17,-1.10],.018,brass);}
 axPillow(g,1.52,.25,2.13,0,.48,0,linen);
 // A single draped surface with rolled edges, crosswise folds and gravity sag.
 const geo=new T.PlaneGeometry(1.55,1.50,36,34),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getY(i)+.32;let edge=Math.pow(Math.abs(x)/.775,9),wave=.012*Math.sin(z*21+x*2)+.009*Math.sin(x*26+z*5);p.setXYZ(i,x,.653+wave-.09*edge,z);}
 geo.computeVertexNormals();axMesh(g,geo,cover);axCurve(g,t=>[-.77+1.54*t,.666-.09*Math.pow(Math.abs(-1+2*t),9)+.012*Math.sin(t*20),-.43],.009,cover);
 for(let x of [-.37,.37]){const pillow=axPillow(g,.65,.21,.45,x,.67,-.73,linen);pillow.rotation.y=x*.1;}
 // Folded woven throw draped over the foot.
 axPillow(g,1.5,.065,.31,0,.68,.93,cloud?rose:sage);for(let x=-.65;x<.7;x+=.065)tube([[x,.66,1.06],[x+.007,.61,1.1],[x+.01,.57,1.1]],.004,cloud?rose:sage);
 }
 if(['shelf','shelfArch','cabinet','cabinetLED'].includes(kind)){
 const glass=kind.startsWith('cabinet'),arch=kind==='shelfArch',w=glass?1.4:1.65,frame=glass?ivory:wood;
 box(w+.08,.13,.70,0,.09,0,frame,.035);box(w-.05,2.35,.035,0,1.24,-.32,glass?am('cloth',0xe5ded0):am('wood',0xf5e4c8),.009);
 for(let x of [-w/2,w/2])box(.08,arch?1.94:2.42,.68,x,arch?1.04:1.25,0,frame,.025);
 for(let y of [.12,.87,1.62,2.36]){box(w,.075,.68,0,y,0,glass?am('ceramic',0xeee6d8):wood,.018);if(kind==='cabinetLED')box(w-.12,.012,.018,0,y+.045,-.27,am('glow',0xffe6bc),.005);}
 if(arch){axCurve(g,t=>[Math.cos(Math.PI*t)*w/2,1.95+Math.sin(Math.PI*t)*.61,.30],.035,wood);axCurve(g,t=>[Math.cos(Math.PI*t)*w/2,1.95+Math.sin(Math.PI*t)*.61,-.30],.035,wood);}
 else box(w+.08,.12,.72,0,2.46,0,frame,.04);
 if(glass){for(let side of [-1,1]){const x=side*.35;box(.65,2.15,.014,x,1.28,.346,am('glass',0xe9f2ef),.005);for(let xx of [x-.325,x+.325])box(.018,2.2,.032,xx,1.28,.36,brass,.006);for(let y of [.18,2.38])box(.65,.018,.032,x,y,.36,brass,.006);tube([[side*.075,1.03,.378],[side*.075,1.06,.405],[side*.075,1.24,.405],[side*.075,1.27,.378]],.012,brass);for(let y of [.45,1.99])box(.035,.09,.024,side*.66,y,.365,brass,.008);}}
 for(let x of [-w*.36,w*.36]){box(.14,.08,.48,x,.04,0,frame,.02);}
 }
 if(kind==='desk'||kind==='deskVintage'){
 const vintage=kind==='deskVintage';for(let x of [-.52,.52])for(let z of [-.22,.22])leg(x,z,.84);box(1.3,.10,.65,0,.9,0,wood,.045);box(1.19,.23,.54,0,.735,0,vintage?wood:ivory,.025);
 for(let x of [-.3,.3]){box(.555,.175,.026,x,.74,.281,vintage?wood:ivory,.018);tube([[x-.055,.74,.3],[x-.045,.735,.331],[x+.045,.735,.331],[x+.055,.74,.3]],.009,brass);}
 const mirror=new T.Group();g.add(mirror);mirror.position.set(0,1.37,-.25);axBall(mirror,0,0,0,.4,.45,.04,wood);axBall(mirror,0,.005,.039,.355,.405,.012,am('metal',0xc6dadb));axCurve(mirror,t=>[Math.cos(t*Math.PI*2)*.369,Math.sin(t*Math.PI*2)*.421,.05],.009,brass,true);
 // Jewelled perfume bottles and a carved trinket tray.
 axLathe(g,[[0,0],[.07,0],[.082,.025],[.071,.10],[.035,.13],[.029,.16]],am('ceramic',0xc9b1bc),.43,.96,.05);box(.056,.035,.055,.43,1.135,.05,brass,.01);axLathe(g,[[.001,0],[.10,0],[.12,.025],[.12,.045],[.10,.05]],ivory,-.40,.96,.05);ball(-.4,1.025,.05,.035,.025,.035,brass);
 }
 if(kind==='chair'||kind==='chairBunny'){
 for(let x of [-.2,.2])for(let z of [-.2,.2])leg(x,z,.44);axLathe(g,[[0,.40],[.29,.40],[.32,.43],[.31,.46],[0,.46]],wood);axPillow(g,.63,.16,.61,0,.49,0,kind==='chairBunny'?linen:rose);
 if(kind==='chairBunny'){for(let x of [-.12,.12]){const e=ball(x,.86,-.20,.084,.23,.055,linen);e.rotation.z=-x*.4;ball(x,.87,-.144,.042,.16,.006,rose);}axPillow(g,.37,.16,.19,0,.64,-.21,linen);}
 }
 if(kind==='lamp'||kind==='lampMoon'){
 axLathe(g,[[0,0],[.22,0],[.26,.025],[.26,.055],[.23,.082],[.08,.09]],ivory);axLathe(g,[[.035,0],[.035,1.5],[.026,1.52]],brass,0,.08,0);
 if(kind==='lampMoon'){
 const sh=new T.Shape();sh.absarc(0,0,.26,.45,Math.PI*2-.45,false);sh.bezierCurveTo(-.10,-.17,-.10,.17,.26*Math.cos(.45),.26*Math.sin(.45));const geo=new T.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:3,steps:1,curveSegments:32});const moon=axMesh(g,geo,am('glow',0xffe7b5),.05,1.67,-.04);moon.rotation.z=.22;
 }else{
 const shade=new T.CylinderGeometry(.24,.40,.40,72,8,true),p=shade.attributes.position;for(let i=0;i<p.count;i++){let a=Math.atan2(p.getZ(i),p.getX(i)),fold=1+.024*Math.cos(a*48);p.setX(i,p.getX(i)*fold);p.setZ(i,p.getZ(i)*fold);}shade.computeVertexNormals();axMesh(g,shade,linen,0,1.81,0);for(let y of [1.61,2.01])axCurve(g,t=>[Math.cos(t*Math.PI*2)*(y<1.7?.40:.24),y,Math.sin(t*Math.PI*2)*(y<1.7?.40:.24)],.008,ivory,true);ball(0,1.75,0,.075,.11,.075,am('glow',0xffedcc));tube([[.07,1.64,0],[.11,1.49,0],[.11,1.33,0]],.004,brass);ball(.11,1.31,0,.015,.025,.015,brass);
 }
 }
 if(kind==='rug'||kind==='rugHeart'){
 const heart=kind==='rugHeart',base=heart?rose:am('cloth',0xc3b6a5),trim=am('cloth',0xf1e1ce),pts=[];
 if(heart){for(let i=0;i<=100;i++){let t=i/100*Math.PI*2;pts.push([Math.pow(Math.sin(t),3)*.88,.035,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.053+.25]);}}
 else for(let i=0;i<=80;i++){let t=i/80*Math.PI*2;pts.push([Math.cos(t)*1.38,.03,Math.sin(t)*.93]);}
 const sh=new T.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],-p[2]):sh.moveTo(p[0],-p[2]));let geo=new T.ExtrudeGeometry(sh,{depth:.018,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:2,steps:1});let m=axMesh(g,geo,base,0,.035,0);m.rotation.x=-Math.PI/2;axTube(g,pts.map(p=>[p[0]*.94,.06,p[2]*.94]),.008,trim,true);
 if(!heart){for(let side of [-1,1])for(let i=0;i<13;i++){let z=-.46+i*.075,x=side*1.32*Math.sqrt(1-z*z/.93**2);tube([[x,.034,z],[x+side*.045,.024,z+.01],[x+side*.07,.025,z]],.004,trim);}}
 }
 if(kind==='plant'||kind==='plantTulip'){
 const pot=am('ceramic',kind==='plant'?0xd6bca3:0xe2c4b8),soil=am('wood',0x6b5343),stem=am('cloth',0x6b845b);axLathe(g,[[.001,0],[.135,0],[.15,.025],[.185,.27],[.21,.30],[.212,.33],[.192,.34],[.174,.29],[.12,.04]],pot);axMesh(g,new T.CircleGeometry(.18,32),soil,0,.295,0).rotation.x=-Math.PI/2;for(let j=0;j<16;j++){let a=j*Math.PI/8;axTube(g,[[Math.cos(a)*.151,.045,Math.sin(a)*.151],[Math.cos(a)*.19,.28,Math.sin(a)*.19]],.0035,pot);}
 const tulip=kind==='plantTulip';for(let i=0;i<(tulip?5:9);i++){let a=i*2.399,r=tulip?.13:.18,h=tulip?.56+(i%3)*.06:.40+i*.038,tip=[Math.cos(a)*r,h,Math.sin(a)*r];tube([[0,.29,0],[Math.cos(a)*r*.6,h*.75,Math.sin(a)*r*.6],tip],.008,stem);if(tulip){let flower=am('cloth',[0xd995a1,0xeac88e,0xf2e9d9][i%3]);for(let j=0;j<5;j++){let an=j*Math.PI*2/5;const p=ball(tip[0]+Math.cos(an)*.038,h+.07,tip[2]+Math.sin(an)*.038,.047,.083,.034,flower);p.rotation.y=-an;p.rotation.z=Math.cos(an)*-.18;}axLeaf(g,[0,.32,0],[Math.cos(a)*.23,.52,Math.sin(a)*.23],.035,stem);}else axLeaf(g,[tip[0]*.7,h-.10,tip[2]*.7],[Math.cos(a)*.25,h+.12,Math.sin(a)*.25],.09,am('cloth',i%2?0x81996b:0xa7b58c));}
 }
 return g;
}
function roomFurniture(o){let g;
 if(o.kind==='toy'){g=new T.Group();let type=exclusiveProducts.find(t=>ln(t)===o.toy)||cottonBase.find(t=>ln(t)===o.toy)||cottonRare.find(t=>ln(t)===o.toy)||cottonSeasonal.find(t=>ln(t)===o.toy);if(type){const model=Bh(type).g;let box=new T.Box3().setFromObject(model),s=box.getSize(new T.Vector3()),scale=.42/Math.max(s.x,s.y,s.z);model.scale.multiplyScalar(scale);box.setFromObject(model);const center=box.getCenter(new T.Vector3());model.position.set(-center.x,-box.min.y,-center.z);g.add(model);}}
 else {if(!atelierFurniture.has(o.kind)){const model=atelierFurnitureModel(o.kind);model.traverse(m=>{if(m.isMesh)m.geometry.userData.sharedRoom=true});atelierFurniture.set(o.kind,model);}g=atelierFurniture.get(o.kind).clone(true);}
 g.position.set(o.x||0,o.y||0,o.z||0);g.rotation.y=o.r||0;g.userData.id=o.id;return g;
}

          const roomPrices = { bed: 35, bedCloud: 44, bedPrincess: 49, shelf: 20, shelfArch: 28, cabinet: 45, cabinetLED: 58, desk: 30, deskVintage: 38, chair: 12, chairBunny: 18, lamp: 15, lampMoon: 22, rug: 10, rugHeart: 14, plant: 8, plantTulip: 13 };
          const roomBoundsCache = /* @__PURE__ */ new Map();
          function roomBounds(o) {
            let k = o.kind === "toy" ? "toy:" + o.toy : o.kind;
            let v = roomBoundsCache.get(k);
            if (!v) {
              let g = roomFurniture({ ...o, x: 0, y: 0, z: 0, r: 0 });
              g.updateMatrixWorld(true);
              let q = new Hn().setFromObject(g);
              v = { min: q.min.clone(), max: q.max.clone() };
              roomBoundsCache.set(k, v);
              g.traverse((m) => {
                if (m.isMesh && m.geometry !== gs && !m.geometry.userData.sharedHair && !m.geometry.userData.sharedPlush && !m.geometry.userData.sharedRoom) m.geometry.dispose();
              });
            }
            let box = new Hn();
            for (let x of [v.min.x, v.max.x]) for (let y of [v.min.y, v.max.y]) for (let z of [v.min.z, v.max.z]) box.expandByPoint(new B(x, y, z).applyAxisAngle(new B(0, 1, 0), o.r || 0).add(new B(o.x, o.y, o.z)));
            return box;
          }
          function roomOverlap(a, b) {
            return ["x", "y", "z"].every((k) => Math.min(a.max[k], b.max[k]) - Math.max(a.min[k], b.min[k]) > 0.012);
          }
          function roomValid(o, objects = roomData.objects) {
            let a = roomBounds(o);
            if (a.min.x < -3.12 || a.max.x > 3.2 || a.min.z < -2.52 || a.max.z > 2.6 || a.min.y < -0.015 || a.max.y > 3.45) return false;
            if (o.kind !== "toy" && Math.abs(o.y) > 0.01) return false;
            for (let q of objects) {
              if (q.id === o.id || ["rug","rugHeart"].includes(q.kind) && !["rug","rugHeart"].includes(o.kind) || ["rug","rugHeart"].includes(o.kind) && !["rug","rugHeart"].includes(q.kind)) continue;
              let b = roomBounds(q);
              if (!roomOverlap(a, b)) continue;
              if (o.kind === "toy" && ["shelf", "shelfArch", "cabinet", "cabinetLED"].includes(q.kind)) {
                let dx2 = o.x - q.x, dz = o.z - q.z, cs2 = Math.cos(q.r), sn = Math.sin(q.r), lx2 = dx2 * cs2 - dz * sn, lz = dx2 * sn + dz * cs2, half = q.kind === "shelf" || q.kind === "shelfArch" ? 0.78 : 0.64;
                if (Math.abs(lx2) + (a.max.x - a.min.x) / 2 <= half && Math.abs(lz) + (a.max.z - a.min.z) / 2 <= 0.3 && [0.17, 0.92, 1.67, 2.41].some((y) => Math.abs(o.y - y) < 0.055 && a.max.y < y + 0.7)) continue;
              }
              return false;
            }
            return true;
          }
          function roomFindSpot(o) {
            for (let z = -2.3; z <= 2.45; z += 0.25) for (let x = -2.95; x <= 3; x += 0.25) {
              let p = { ...o, x, y: 0, z };
              if (roomValid(p)) return p;
            }
            return null;
          }
          function roomShopRefresh() {
            jt("roomWallet").textContent = "\uBCF4\uC720 \uCF54\uC778 " + Le;
            let shop = jt("roomShop"), prev = shop.value;
            shop.replaceChildren();
            for (let [k, p] of Object.entries(roomPrices)) {
              let opt = document.createElement("option");
              opt.value = k;
              opt.textContent = roomNames[k] + " \xB7 " + p + "\uCF54\uC778";
              shop.append(opt);
            }
            if (prev in roomPrices) shop.value = prev;
            jt("roomBuy").disabled = Le < roomPrices[shop.value];
            let store = jt("roomStorage");
            store.replaceChildren();
            roomData.storage.forEach((o, i) => {
              let opt = document.createElement("option");
              opt.value = i;
              opt.textContent = roomNames[o.kind];
              store.append(opt);
            });
            jt("roomPlace").disabled = !roomData.storage.length;
          }
          function roomCommit(next, cost = 0) {
            if (Le < cost) return false;
            let old = roomData, coins = Le;
            try {
              localStorage.setItem(roomKey, JSON.stringify(next));
              localStorage.setItem("clawCoins", String(coins - cost));
            } catch {
              try {
                localStorage.setItem(roomKey, JSON.stringify(old));
                localStorage.setItem("clawCoins", String(coins));
              } catch {
              }
              return false;
            }
            roomData = next;
            Le = coins - cost;
            jn();
            return true;
          }
function atelierRoomShell(){
 const g=roomGroup,cream=am('ceramic',0xf2e9d9),wood=am('wood',0xf0d8b7),walls=[0xe8d8c9,0xd2ddcf,0xd9d5e2,0xe8d4d4],wall=am('cloth',walls[roomData.wall%4]);
 axBox(g,6.5,.19,5.3,0,-.12,0,wood,.055);axBox(g,6.5,3.55,.13,0,1.75,-2.65,wall,.01);axBox(g,.13,3.55,5.3,-3.25,1.75,0,wall,.01);
 const floorColors=[0xf0d7b3,0xe6d4c8,0xe2d7c0];
 for(let i=0;i<13;i++){let x=-3+.5*i;for(let j=0;j<5;j++){let z=-2.1+j*1.04;let m=am(roomData.floor===1?'ceramic':'wood',new T.Color(floorColors[roomData.floor%3]).multiplyScalar(.94+((i*3+j)%5)*.012).getHex());axBox(g,.491,.018,1.029,x,-.012,z,m,.003);}}
 // Low wainscoting and layered mouldings add scale to the room without affecting furniture space.
 for(let x=-2.75;x<3;x+=.8){axBox(g,.72,.78,.018,x,.53,-2.572,cream,.018);axBox(g,.62,.65,.012,x,.53,-2.556,wall,.014);}
 for(let z=-2.1;z<2.5;z+=.8){axBox(g,.018,.78,.72,-3.172,.53,z,cream,.018);axBox(g,.012,.65,.62,-3.156,.53,z,wall,.014);}
 for(const y of [.07,1.00,3.43]){axBox(g,6.4,y===1?.035:.09,.045,0,y,-2.55,cream,.012);axBox(g,.045,y===1?.035:.09,5.2,-3.15,y,0,cream,.012);}
 // Window glass carries a soft daylight/starlight gradient.
 const sky=Qr(256,256,(c,w,h)=>{let grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,roomData.night?'#263049':'#9fbfc4');grad.addColorStop(1,roomData.night?'#74647a':'#f4dfbd');c.fillStyle=grad;c.fillRect(0,0,w,h);c.fillStyle=roomData.night?'#eaddb5':'#fff5dc';c.beginPath();c.arc(185,55,roomData.night?14:30,0,Math.PI*2);c.fill();if(roomData.night)for(let i=0;i<18;i++)c.fillRect(i*53%256,i*37%160,1.5,1.5);});
 axBox(g,1.69,1.48,.10,1.55,2.52,-2.55,wood,.035);let panel=axMesh(g,new T.PlaneGeometry(1.47,1.27),new T.MeshBasicMaterial({map:sky,toneMapped:false}),1.55,2.52,-2.488);panel.material.userData.transient=true;panel.castShadow=false;
 for(let x of [.795,1.55,2.305])axBox(g,.042,1.3,.05,x,2.52,-2.45,cream,.008);for(let y of [1.86,2.52,3.18])axBox(g,1.55,.038,.05,1.55,y,-2.45,cream,.008);axBox(g,1.82,.09,.29,1.55,1.77,-2.43,wood,.025);
 const brass=am('metal',0xbfa779),curtain=am('cloth',roomData.wall===1?0xbfc7b7:0xd8b8b1);axTube(g,[[.51,3.32,-2.39],[2.59,3.32,-2.39]],.018,brass);
 for(let side of [-1,1]){const geo=new T.PlaneGeometry(.40,1.58,36,22),p=geo.attributes.position;for(let i=0;i<p.count;i++){let u=p.getX(i)/.4+.5,v=p.getY(i)/1.58+.5,x=1.55+side*(.76+(u-.5)*.4),y=1.75+v*1.58,z=-2.34+Math.sin(u*Math.PI*12)*.034+.018*Math.sin(v*4);p.setXYZ(i,x,y,z);}geo.computeVertexNormals();axMesh(g,geo,curtain);for(let i=0;i<6;i++){const r=axMesh(g,new T.TorusGeometry(.023,.004,6,12),brass,1.55+side*(.59+i*.063),3.31,-2.39);r.rotation.y=Math.PI/2;}axTube(g,[[1.55+side*.58,2.22,-2.30],[1.55+side*.76,2.17,-2.27],[1.55+side*.94,2.22,-2.30]],.009,brass);}
 const art=Qr(512,256,(c,w,h)=>{c.fillStyle='#ede0cd';c.fillRect(0,0,w,h);for(let i=0;i<3;i++){let x=90+i*160;c.fillStyle=['#b4bba1','#d4aaa3','#c5b590'][i];c.beginPath();c.arc(x,110,49,Math.PI,0);c.lineTo(x+49,205);c.lineTo(x-49,205);c.fill();c.strokeStyle='#f4eddf';c.lineWidth=4;c.beginPath();c.moveTo(x-35,185);c.quadraticCurveTo(x+45,95,x-15,45);c.stroke();}});
 axBox(g,1.97,.97,.06,-1.57,2.65,-2.54,wood,.025);axMesh(g,new T.PlaneGeometry(1.83,.83),new T.MeshBasicMaterial({map:art}),-1.57,2.65,-2.502).material.userData.transient=true;
}
function roomBuild(){if(!roomScene)return;if(roomGroup){roomScene.remove(roomGroup);roomGroup.traverse(m=>{if(m.isMesh){if(!m.geometry.userData.sharedRoom&&!m.geometry.userData.sharedPlush&&m.geometry!==gs&&!m.geometry.userData.sharedHair)m.geometry.dispose();if(m.material.userData.transient){m.material.map?.dispose();m.material.dispose();}}});}roomGroup=new T.Group();roomScene.add(roomGroup);atelierRoomShell();for(let o of roomData.objects)roomGroup.add(roomFurniture(o));roomLightA.intensity=roomData.night?.75:1.7;roomLightB.intensity=roomData.night?1.05:3.0;roomScene.environmentIntensity=roomData.night?.18:.32;roomScene.background=new T.Color(roomData.night?0x37323f:0xe6d9cc);for(let kind of ['glow'])for(let [k,m]of atelierMaterials)if(k.startsWith(kind+':'))m.emissiveIntensity=roomData.night?1.8:.6;roomSave();}

          function roomResize() {
            let stage = jt("roomStage");
            if (!roomRenderer || !roomActive) return;
            roomRenderer.setSize(stage.clientWidth, stage.clientHeight);
            roomCamera.aspect = stage.clientWidth / stage.clientHeight;
            roomCamera.updateProjectionMatrix();
          }
          function roomChoices() {
            let sel = jt("roomObject");
            sel.replaceChildren();
            for (let o of roomData.objects) {
              let opt = document.createElement("option");
              opt.value = o.id;
              opt.textContent = o.kind === "toy" ? o.toy : roomNames[o.kind];
              sel.append(opt);
            }
            if (!roomData.objects.some((o) => o.id === roomSelected)) roomSelected = roomData.objects[0]?.id || "";
            sel.value = roomSelected;
            let owned = jt("roomOwned");
            owned.replaceChildren();
            for (let k of new Set(he)) {
              let opt = document.createElement("option");
              opt.value = k;
              opt.textContent = k;
              owned.append(opt);
            }
            jt("roomAdd").disabled = !he.length;
            jt("roomWall").value = roomData.wall;
            jt("roomFloor").value = roomData.floor;
            roomShopRefresh();
          }
          function roomOpen() {
            if (!roomRenderer) {
              roomScene = new Ii();
              roomScene.environment = ye.environment;
              roomScene.environmentIntensity = 0.45;
              roomCamera = new De(37, 1, 0.1, 80);
              roomCamera.position.set(8, 6.8, 9);
              roomRenderer = new Nr({ antialias: true, preserveDrawingBuffer: true });
              roomRenderer.setPixelRatio(Math.min(devicePixelRatio, df ? 1.15 : 1.5));
              roomRenderer.shadowMap.enabled = true;
              roomRenderer.toneMapping = fa;
              roomRenderer.toneMappingExposure = 1.0;
              jt("roomStage").append(roomRenderer.domElement);
              roomOrbit = new qr(roomCamera, roomRenderer.domElement);
              roomOrbit.target.set(0, 1, 0);
              roomOrbit.enableDamping = true;
              roomOrbit.minDistance = 3;
              roomOrbit.maxDistance = 18;
              roomOrbit.maxPolarAngle = Math.PI * 0.48;
              roomLightA = new $s(16773855, 12166844, 2.8);
              roomScene.add(roomLightA);
              roomLightB = new os(16770506, 2.5);
              roomLightB.position.set(3, 7, 5);
              roomLightB.castShadow = true;
              roomLightB.shadow.mapSize.set(1024, 1024);
              roomLightB.shadow.camera.left = -5;
              roomLightB.shadow.camera.right = 5;
              roomLightB.shadow.camera.top = 5;
              roomLightB.shadow.camera.bottom = -5;
              roomLightB.shadow.bias = -4e-4;roomLightB.shadow.normalBias=.025;roomRenderer.shadowMap.type=T.PCFSoftShadowMap;
              roomScene.add(roomLightB);
              let fill = new os(16767462, 1.1);
              fill.position.set(-3, 4, 2);
              roomScene.add(fill);
            }
            yn.clear();
            jt("collection").style.display = "none";
            so = false;
            roomActive = true;
            jt("dreamRoom").hidden = false;
            let used = {};
            roomData.objects = roomData.objects.filter((o) => o.kind !== "toy" || (used[o.toy] = (used[o.toy] || 0) + 1) <= he.filter((k) => k === o.toy).length);
            let accepted = [];
            for (let o of roomData.objects) {
              if (roomValid(o, accepted)) accepted.push(o);
              else if (o.kind !== "toy") roomData.storage.push(o);
            }
            roomData.objects = accepted;
            roomChoices();
            roomBuild();
            roomResize();
          }
          function roomFrame() {
            if (roomActive) {
              roomOrbit.update();
              roomRenderer.render(roomScene, roomCamera);
            }
          }
          jt("openRoom").onclick = roomOpen;
          jt("cottonRoom").onclick = roomOpen;
          jt("roomClose").onclick = () => {
            roomActive = false;
            jt("dreamRoom").hidden = true;
          };
          jt("roomObject").onchange = (e) => roomSelected = e.target.value;
          for (let [id2, key] of [["roomWall", "wall"], ["roomFloor", "floor"]]) jt(id2).onchange = (e) => {
            roomData[key] = +e.target.value;
            roomBuild();
          };
          jt("roomLight").onclick = () => {
            roomData.night = !roomData.night;
            roomBuild();
          };
          jt("roomView").onclick = () => {
            let v = jt("dreamRoom").classList.toggle("viewOnly");
            jt("roomView").textContent = v ? "\uAFB8\uBBF8\uAE30 \uBAA8\uB4DC" : "\uAC10\uC0C1 \uBAA8\uB4DC";
            roomResize();
          };
          jt("roomShop").onchange = () => roomShopRefresh();
          jt("roomBuy").onclick = () => {
            let kind = jt("roomShop").value, cost = roomPrices[kind];
            if (!cost || Le < cost) {
              jt("roomHint").textContent = "\uCF54\uC778\uC774 \uBD80\uC871\uD574\uC694.";
              return;
            }
            let item = { id: "f" + ++roomSerial, kind, x: 0, y: 0, z: 0, r: 0 };
            let p = roomFindSpot(item);
            if (!confirm(roomNames[kind] + " \uAD6C\uB9E4 \xB7 " + cost + "\uCF54\uC778")) return;
            let next = { ...roomData, objects: p ? [...roomData.objects, p] : roomData.objects, storage: p ? roomData.storage : [...roomData.storage, item] };
            if (!roomCommit(next, cost)) {
              jt("roomHint").textContent = "\uAD6C\uB9E4 \uC800\uC7A5 \uC2E4\uD328. \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.";
              return;
            }
            if (p) roomSelected = p.id;
            roomChoices();
            roomBuild();
            jt("roomHint").textContent = p ? "\uAD6C\uB9E4 \uC644\uB8CC!" : "\uACF5\uAC04\uC774 \uBD80\uC871\uD574 \uAD6C\uB9E4\uD55C \uAC00\uAD6C\uB97C \uBCF4\uAD00\uD568\uC5D0 \uB123\uC5C8\uC5B4\uC694.";
          };
          jt("roomPlace").onclick = () => {
            let i = Number(jt("roomStorage").value), o = roomData.storage[i];
            if (!o) return;
            let p = roomFindSpot(o);
            if (!p) {
              jt("roomHint").textContent = "\uBC30\uCE58\uD560 \uBE48 \uACF5\uAC04\uC774 \uC5C6\uC5B4\uC694.";
              return;
            }
            roomData.storage.splice(i, 1);
            roomData.objects.push(p);
            roomSelected = p.id;
            roomChoices();
            roomBuild();
          };
          jt("roomAdd").onclick = () => {
            let k = jt("roomOwned").value;
            if (!k) return;
            if (roomData.objects.filter((o2) => o2.kind === "toy" && o2.toy === k).length >= he.filter((v) => v === k).length) {
              jt("roomHint").textContent = "\uBCF4\uC720\uD55C \uC218\uB7C9\uB9CC\uD07C \uC774\uBBF8 \uBC30\uCE58\uD588\uC5B4\uC694.";
              return;
            }
            let o = roomFindSpot({ id: "t" + ++roomSerial, kind: "toy", toy: k, x: 0, y: 0, z: 0, r: 0 });
            if (!o) {
              jt("roomHint").textContent = "\uBE48 \uACF5\uAC04\uC774 \uC5C6\uC5B4\uC694.";
              return;
            }
            roomData.objects.push(o);
            roomSelected = o.id;
            roomChoices();
            roomBuild();
          };
          document.querySelectorAll("[data-room]").forEach((b) => b.onclick = () => {
            let o = roomData.objects.find((v) => v.id === roomSelected);
            if (!o) return;
            let action = b.dataset.room;
            if (action === "remove") {
              if (o.kind !== "toy") roomData.storage.push(o);
              roomData.objects = roomData.objects.filter((v) => v !== o);
            } else {
              let p = { ...o };
              if (action === "rotate") p.r += Math.PI / 12;
              else if (action === "up" || action === "down") {
                if (o.kind !== "toy") {
                  jt("roomHint").textContent = "\uAC00\uAD6C\uB294 \uBC14\uB2E5\uC5D0\uB9CC \uBC30\uCE58\uD560 \uC218 \uC788\uC5B4\uC694.";
                  return;
                }
                p.y = Math.max(0, Math.min(2.4, p.y + (action === "up" ? 0.1 : -0.1)));
              } else {
                p.x += action === "left" ? -0.15 : action === "right" ? 0.15 : 0;
                p.z += action === "back" ? -0.15 : action === "front" ? 0.15 : 0;
              }
              if (!roomValid(p)) {
                jt("roomHint").textContent = "\uB2E4\uB978 \uBB3C\uAC74\uC774\uB098 \uBCBD\uACFC \uACB9\uCCD0 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC5B4\uC694.";
                return;
              }
              Object.assign(o, p);
            }
            roomChoices();
            roomBuild();
            jt("roomHint").textContent = "\uBC30\uCE58 \uC800\uC7A5 \uC644\uB8CC";
          });
          function roomCapture() {
            roomFrame();
            return roomRenderer.domElement.toDataURL("image/jpeg", 0.78);
          }
          jt("roomPhoto").onclick = () => {
            let a = document.createElement("a");
            a.href = roomCapture();
            a.download = "cotton-room.jpg";
            a.click();
          };
          jt("roomShare").onclick = () => {
            let photo = roomCapture();
            if (window.cottonShareRoom?.(photo)) {
              roomActive = false;
              jt("dreamRoom").hidden = true;
              window.openCottonSocial();
            } else jt("roomHint").textContent = "\uC0AC\uC9C4\uC744 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.";
          };
          window.addEventListener("resize", roomResize);
          zi();
          gi();
          jt("boot").remove();
          requestAnimationFrame(Df);
          var Ph = /* @__PURE__ */ new Map();
          window.cottonPhoto = function(s) {
            if (Ph.has(s)) return Ph.get(s);
            let t = Lh.find((a) => ln(a) === s);
            if (!t) return null;
            let e = new Ln(320, 240), n = new Ii(), i = Uh(t), r = new De(36, 4 / 3, 0.01, 100), o = be.getRenderTarget();
            try {
              n.background = new Bt(15984863), n.environment = ye.environment, n.environmentIntensity = 0.35, n.add(new $s(16777215, 11113893, 2.8));
              let a = new os(16777215, 2.6);
              a.position.set(3, 5, 4), n.add(a, i), i.updateMatrixWorld(true);
              let c = new Hn().setFromObject(i), l = c.getCenter(new B()), h = c.getSize(new B()), d = Math.max(h.x, h.y, h.z) * 2.15;
              r.position.copy(l).add(new B(0.25, 0.12, 1).normalize().multiplyScalar(d)), r.lookAt(l), be.setRenderTarget(e), be.render(n, r);
              let u = new Uint8Array(320 * 240 * 4);
              be.readRenderTargetPixels(e, 0, 0, 320, 240, u);
              let p = document.createElement("canvas");
              p.width = 320, p.height = 240;
              let g = p.getContext("2d"), x = g.createImageData(320, 240);
              for (let f = 0; f < 240; f++) x.data.set(u.subarray((239 - f) * 1280, (240 - f) * 1280), f * 1280);
              g.putImageData(x, 0, 0);
              let m = p.toDataURL("image/jpeg", 0.86);
              return Ph.set(s, m), m;
            } finally {
              be.setRenderTarget(o), e.dispose(), i.traverse((a) => {
                a.isMesh && a.geometry !== gs && !a.geometry.userData.sharedHair && !a.geometry.userData.sharedPlush && a.geometry.dispose();
              });
            }
          };
          window.cottonTradeAPI = { gift: (k) => {
            if (!hn.some((t) => ln(t) === k)) return false;
            he.push(k);
            Qt.seen.includes(k) || Qt.seen.push(k);
            try {
              localStorage.setItem("clawCollection", JSON.stringify(he));
            } catch {
            }
            gi();
            oo();
            Pf();
            return true;
          }, catalog: () => hn.map((s) => ({ key: ln(s), name: s[0], series: s[4] })), owned: () => he.slice(), exchange: (s, t, e) => {
            if (Ie !== "idle" || he[s] !== t || !hn.some((r) => ln(r) === e) || t === e) return false;
            let n = he.slice();
            n.splice(s, 1), n.push(e);
            let i = {};
            for (let [r, o] of Object.entries(pi)) {
              let a = Number(r);
              a !== s && (i[a > s ? a - 1 : a] = o);
            }
            try {
              localStorage.setItem("clawCollection", JSON.stringify(n));
            } catch {
              return false;
            }
            return he = n, pi = i, we = he.length - 1, Qt.seen.includes(e) || Qt.seen.push(e), ro(), gi(), oo(), Pf(), so && Bi(), Fe("\uAD50\uD658 \uC644\uB8CC! " + e), true;
          } };
          var Uf = document.getElementById("quality"), fi = false;
          try {
            fi = localStorage.getItem("cottonVisualQuality0511") === "high";
          } catch {
          }
          function Ff() {
            be.setPixelRatio(Math.min(devicePixelRatio, fi ? 1.75 : df ? 1.15 : 1.4)), be.shadowMap.enabled = fi || !df, nn.shadow.mapSize.set(fi ? 1024 : 512, fi ? 1024 : 512), nn.shadow.map && (nn.shadow.map.dispose(), nn.shadow.map = null), be.shadowMap.needsUpdate = true, Uf.textContent = fi ? "\uD654\uC9C8 \xB7 \uB192\uC74C" : "\uD654\uC9C8 \xB7 \uD45C\uC900", qh();
          }
          Uf.onclick = () => {
            fi = !fi, Ff();
            try {
              localStorage.setItem("cottonVisualQuality0511", fi ? "high" : "standard");
            } catch {
            }
          };
function atelierCabinet(){
 // Cosmetic hardware uses the existing physical walls and original claw bodies.
 machineDress.visible=false;
 const brass=am('metal',0xb7a58a),pearl=am('ceramic',0xf0e7dc),graphite=am('metal',0x55535b);
 Oi.roughness=.34;Oi.metalness=.06;Oi.clearcoat=.65;bn.roughness=.30;
 for(let x of [-2.22,2.22]){axBox(re,.16,3.28,.16,x,2.39,2.22,pearl,.045);axBox(re,.022,3.11,.022,x-Math.sign(x)*.06,2.4,2.31,brass,.006);for(let z of [-1.3,-.9,-.5,-.1,.3,.7,1.1,1.5])axBox(re,.016,.30,.026,x+Math.sign(x)*.11,.30,z,graphite,.006);}
 for(let y of [.12,.59])axBox(re,4.3,.025,.02,0,y,2.335,brass,.008);
 // Door hinges, locks and etched lower corner marks.
 for(let y of [1.25,3.35]){axBox(re,.09,.17,.04,2.13,y,2.24,brass,.02);axMesh(re,new T.CylinderGeometry(.022,.022,.18,12),graphite,2.14,y,2.27);}
 const badge=Qr(768,192,(c,w,h)=>{c.fillStyle='#f3eadd';c.fillRect(0,0,w,h);c.strokeStyle='#b9a58c';c.lineWidth=3;c.strokeRect(10,10,w-20,h-20);c.textAlign='center';c.fillStyle='#695a52';c.font='500 55px Georgia';c.fillText('Cotton Atelier',w/2,87);c.font='17px sans-serif';c.fillText('L I T T L E   F R I E N D S   ·   0 5 . 2 6',w/2,134);});const sign=no(badge,4.10,.37,0,4.48,2.44,mi);sign.material.toneMapped=false;
 for(let x of [-1.9,1.9])axMesh(mi,new T.SphereGeometry(.025,12,8),brass,x,4.48,2.46);
 // Silk-screen markings on the console, protected by the enamel clear coat.
 const labels=Qr(512,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#695c5a';c.textAlign='center';c.font='18px sans-serif';c.fillText('MOVE',100,73);c.fillText('CATCH',400,73);});const label=no(labels,1.5,.19,.65,1.055,2.61,re);label.rotation.x=-Math.PI/2+.10;
 const seams=am('metal',0x99928a);for(let x of [-.20,.20])axBox(re,.013,.14,.025,1.82+x,.36,2.375,seams,.003);
 // Recessed light diffuser under the canopy; avoid blocking top-view play.
 for(let x of [-1.65,1.65])axBox(mi,.13,.02,3.25,x,4.055,0,am('glow',0xffefd4),.009);
}

atelierCabinet();
          Ff();
          (location.hostname === "127.0.0.1" || location.hostname === "localhost") && (window.__atelier = { types: hn, plush: Bh, scene: ye, camera: Zn, renderer: be, world: vn, machines: hr, get toys() {
            return xn;
          }, get phase() {
            return Ie;
          }, get coins() {
            return Le;
          }, get collection() {
            return he;
          }, get stats() {
            return { calls: be.info.render.calls, triangles: be.info.render.triangles, geometries: be.info.memory.geometries };
          }, start: Wh, get previewScene() {
            return _n;
          }, get previewRenderer() {
            return Un;
          }, get previewObjects() {
            return lr;
          }, get roofVisible() {
            return mi.visible;
          } });
function atelierShot(group,width=440,height=400){const sc=new T.Scene();sc.background=new T.Color(0xeadfd3);sc.environment=ye.environment;sc.environmentIntensity=.35;sc.add(new T.HemisphereLight(0xfff5e6,0x9f8e85,1.65));const key=new T.DirectionalLight(0xfff1e1,2.1);key.position.set(3,5,4);sc.add(key);const rim=new T.DirectionalLight(0xddebf3,1.2);rim.position.set(-3,2,-2);sc.add(rim);sc.add(group);group.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(group),sz=bb.getSize(new T.Vector3()),ct=bb.getCenter(new T.Vector3());const cam=new T.PerspectiveCamera(35,width/height,.01,100);const d=Math.max(sz.x,sz.y,sz.z)*2.6;cam.position.copy(ct).add(new T.Vector3(.95,.58,1.65).normalize().multiplyScalar(d));cam.lookAt(ct);const rt=new T.WebGLRenderTarget(width,height),old=be.getRenderTarget();be.setRenderTarget(rt);be.render(sc,cam);const bytes=new Uint8Array(width*height*4);be.readRenderTargetPixels(rt,0,0,width,height,bytes);be.setRenderTarget(old);rt.dispose();const can=document.createElement('canvas');can.width=width;can.height=height;let ctx=can.getContext('2d'),im=ctx.createImageData(width,height);for(let y=0;y<height;y++)im.data.set(bytes.subarray((height-y-1)*width*4,(height-y)*width*4),y*width*4);ctx.putImageData(im,0,0);return can.toDataURL('image/jpeg',.9);}
if(location.hostname==='127.0.0.1'||location.hostname==='localhost')Object.assign(window.__atelier,{shotFurniture:kind=>atelierShot(roomFurniture({kind,x:0,y:0,z:0,r:0})),shotPlush:type=>atelierShot(Bh(type).g),roomFurniture,roomBounds,roomValid,roomOverlap,roomNames,roomOpen,roomBuild,roomFindSpot,getRoom:()=>roomData,getRoomScene:()=>roomScene,getRoomRenderer:()=>roomRenderer,getRoomCamera:()=>roomCamera,getRoomGroup:()=>roomGroup,getControls:()=>({kt,Pe,shot,rebounds,carried,companions,flying,settled}),setRoom:(r)=>{roomData={...roomData,...r};roomBuild();roomChoices();},getBase:()=>cottonBase});
