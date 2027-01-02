/* 4K Game Dev Studio - runtime part 1: textures, materials, sky, terrain, water, grass, renderer.
   Produced by Jack Orville Rose Jr. */
'use strict';
(() => {
const T = THREE, G = window.GDS3 = window.GDS3 || {}; G.BUILD = '10.7';
const V3 = T.Vector3;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const D2R = Math.PI / 180;
function rng(s) { s = (s | 0) || 1; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ih = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function vnoise(x, y, z = 0) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let a = x - X, b = y - Y, c = z - Z;
  a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
  const l = lerp, h = ih;
  return l(l(l(h(X, Y, Z), h(X + 1, Y, Z), a), l(h(X, Y + 1, Z), h(X + 1, Y + 1, Z), a), b), l(l(h(X, Y, Z + 1), h(X + 1, Y, Z + 1), a), l(h(X, Y + 1, Z + 1), h(X + 1, Y + 1, Z + 1), a), b), c);
}
const fbm = (x, y, z = 0, o = 4) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y, z); n += a; a *= .5; x *= 2.03; y *= 2.03; z *= 2.03; } return s / n; };
Object.assign(G, { clamp, lerp, smooth, damp, rng, vnoise, fbm, D2R });

/* ------------------------------------------------ surface textures, drawn on the GPU at 1K, 2K or 4K */
const NOISE = `
uint uh(uvec2 v){v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;return v.x^(v.x>>16u);}
float hs(vec2 c,float per,float sd){c=mod(c,per);return float(uh(uvec2(c+sd*61.+7.))&0xffffffu)/16777215.;}
float vn(vec2 p,float per,float sd){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(hs(i,per,sd),hs(i+vec2(1,0),per,sd),f.x),mix(hs(i+vec2(0,1),per,sd),hs(i+1.,per,sd),f.x),f.y);}
float fbm(vec2 u,float per,int o,float sd){float a=.5,s=0.,n=0.;for(int i=0;i<o;i++){s+=a*vn(u*per,per,sd+float(i));n+=a;a*=.5;per*=2.;}return s/n;}
vec3 voro(vec2 u,float per,float sd){vec2 p=u*per,i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=i+g;vec2 o=vec2(hs(c,per,sd),hs(c,per,sd+3.));float d=length(g+o-f);if(d<a){b=a;a=d;id=hs(c,per,sd+5.);}else if(d<b)b=d;}return vec3(a,b,id);}
float box(vec2 f,vec2 g){vec2 d=min(f,1.-f)/g;return clamp(min(d.x,d.y),0.,1.);}`;
/* c = colour as seen on screen, h = height 0..1, r = roughness */
const SURF = {
  grass: { tile: 5, bump: .012, src: `vec2 w=u+.02*vec2(fbm(u,16.,3,31.)-.5,fbm(u,16.,3,37.)-.5);float a=fbm(u,6.,5,1.),b=fbm(w,70.,4,4.),d=vn(vec2(w.x*190.+w.y*60.,w.y*120.)+3.*vn(u*30.,30.,2.),1000.,9.);c=mix(vec3(.24,.37,.12),vec3(.43,.55,.20),a);c=mix(c,vec3(.56,.58,.27),smoothstep(.62,.8,fbm(u,3.,4,20.))*.5);c*=.72+.5*b;h=b*.7+d*.3;r=.95;` },
  dirt: { tile: 5, bump: .02, src: `float a=fbm(u,5.,6,2.);vec3 v=voro(u,34.,3.),w=voro(u,90.,7.);float peb=smoothstep(.36,.16,v.x)*step(.8,v.z);c=mix(vec3(.36,.25,.17),vec3(.54,.41,.29),a);c=mix(c,vec3(.47,.39,.31)*(.75+.4*hs(floor(u*34.),34.,11.)),peb*.8);c*=.8+.3*fbm(u,110.,3,5.);h=a*.5+peb*.4*(1.-v.x*2.)+.1*(1.-w.x);r=mix(.96,.8,peb);` },
  sand: { tile: 6, bump: .012, src: `float w=fbm(u,4.,4,3.);float rp=.5+.5*sin((u.y*28.+w*5.)*6.2831853);float g=vn(u*420.,420.,2.);c=mix(vec3(.80,.66,.45),vec3(.92,.81,.61),w*.6+rp*.25);c*=.9+.18*g;h=rp*.35*smoothstep(.3,.7,w)+w*.4+g*.06;r=.93;` },
  rock: { tile: 8, bump: .05, src: `vec2 q=u+.09*vec2(fbm(u,5.,5,3.)-.5,fbm(u,5.,5,8.)-.5);vec3 v=voro(q,5.,1.),w=voro(q,13.,6.);float a=fbm(u,4.,7,5.),st=fbm(vec2(u.x,u.y),9.,5,12.),f=fbm(q,24.,5,9.);float cr=smoothstep(.0,.05,v.y-v.x),c2=smoothstep(.0,.06,w.y-w.x);float rg=1.-abs(fbm(q,7.,6,15.)*2.-1.);c=mix(vec3(.40,.38,.35),vec3(.64,.60,.55),a*.6+rg*.4);c=mix(c,vec3(.56,.47,.37),smoothstep(.5,.72,st)*.55);c*=mix(.72,1.,cr)*mix(.92,1.,c2)*(.78+.42*f);h=v.z*.22*cr+cr*.07+c2*.04+a*.35+rg*.25+f*.16;r=.9;` },
  snow: { tile: 7, bump: .012, src: `float a=fbm(u,4.,5,2.),g=vn(u*500.,500.,4.);c=mix(vec3(.84,.89,.96),vec3(.97,.98,1.),a);c+=.04*step(.93,g);h=a*.8+g*.05;r=mix(.75,.45,step(.9,g));` },
  concrete: { tile: 4, bump: .008, src: `float a=fbm(u,4.,6,2.),p=voro(u,60.,4.).x;float pit=smoothstep(.16,.06,p)*step(.5,vn(u*30.,30.,8.));c=vec3(.78)*(.82+.3*a);c*=1.-.35*pit;c*=.96+.08*vn(u*380.,380.,1.);h=.6+a*.3-pit*.5;r=.86;` },
  plaster: { tile: 4, bump: .006, src: `float a=fbm(u,6.,6,2.),b=fbm(u,40.,3,7.);c=vec3(.93)*(.9+.14*a);h=a*.5+b*.5;r=.88;` },
  brick: { tile: 2.4, bump: .03, src: `vec2 g=u*vec2(8.,16.);float ro=floor(g.y);g.x+=.5*mod(ro,2.);vec2 id=floor(g),f=fract(g);float m=smoothstep(.0,1.,box(f,vec2(.05,.10)));float t=hs(id,16.,3.);float n=fbm(u,24.,4,6.);c=vec3(.86)*mix(.72,1.12,t)*(.78+.4*n);c=mix(vec3(.93)*(.8+.2*n),c,m);h=m*(.7+.2*t)+n*.12;r=mix(.95,.85,m);` },
  planks: { tile: 3, bump: .02, src: `vec2 g=vec2(u.x*8.,u.y);float id=floor(g.x);float e=smoothstep(0.,.05,min(fract(g.x),1.-fract(g.x)));float t=hs(vec2(id,2.),8.,4.);float yo=fract(u.y+t);float en=smoothstep(0.,.004,min(yo,1.-yo));float gr=fbm(vec2(u.x*1.,u.y),1.,1,1.);float w=vn(vec2(u.x*220.,u.y*7.+t*30.),220.,5.),w2=vn(vec2(u.x*70.+2.*vn(u*6.,6.,3.),u.y*3.+t*9.),70.,8.);c=vec3(.88)*(.68+.34*t)*(.74+.22*w+.2*w2);c*=mix(.35,1.,e*en);h=e*en*.6+w*.15+w2*.2;r=.82;` },
  bark: { tile: 2.2, bump: .05, src: `float w=vn(vec2(u.x*26.+3.*fbm(u,6.,3,2.),u.y*7.),26.,3.),b=fbm(u,20.,4,6.);float k=smoothstep(.25,.7,w);c=mix(vec3(.45),vec3(.95),k)*(.75+.4*b);h=k*.8+b*.2;r=.95;` },
  cobble: { tile: 3, bump: .045, src: `vec3 v=voro(u,11.,2.);float m=smoothstep(.03,.22,v.y-v.x);float n=fbm(u,40.,4,5.);c=vec3(.9)*mix(.62,1.05,v.z)*(.75+.4*n);c=mix(vec3(.42,.38,.32),c,m);h=m*.8+n*.15;r=mix(.97,.8,m);` },
  asphalt: { tile: 4, bump: .008, src: `vec3 v=voro(u,150.,3.);float a=fbm(u,5.,5,2.);c=vec3(.27,.275,.29)*(.8+.35*a);c*=.75+.55*v.z;h=.5*(1.-v.x)+a*.3;r=.9;` },
  metal: { tile: 2.5, bump: .003, metal: 1, src: `float s=vn(vec2(u.x*6.,u.y*700.),700.,3.),a=fbm(u,5.,5,2.);c=vec3(.86)*(.88+.14*s);h=s*.3+a*.4;r=.28+.25*a+.1*s;` },
  tiles: { tile: 2, bump: .035, src: `vec2 g=u*vec2(8.,10.);float ro=floor(g.y);g.x+=.5*mod(ro,2.);vec2 id=floor(g),f=fract(g);float rd=1.-pow(abs(f.x*2.-1.),2.5);float t=hs(id,40.,3.);float lip=f.y;c=vec3(.9)*mix(.74,1.08,t)*(.8+.25*fbm(u,20.,4,2.));c*=mix(.45,1.,smoothstep(0.,.16,f.y))*mix(.55,1.,smoothstep(0.,.25,rd));h=(1.-lip)*.6*rd+rd*.4;r=.8;` },
  checker: { tile: 4, bump: .004, src: `vec2 g=u*4.;float k=mod(floor(g.x)+floor(g.y),2.);float e=smoothstep(0.,1.,box(fract(g),vec2(.018)));c=vec3(mix(.72,.94,k))*(.96+.06*fbm(u,8.,4,2.));c*=mix(.7,1.,e);h=e*.6;r=.55;` },
  fabric: { tile: .7, bump: .012, src: `vec2 g=u*64.;float w=abs(sin(g.x*3.14159)),v=abs(sin(g.y*3.14159));float k=mod(floor(g.x)+floor(g.y),2.);h=mix(w,v,k)*.8;c=vec3(.93)*(.72+.3*h)*(.94+.1*fbm(u,8.,3,2.));r=.97;` },
  hay: { tile: 1.6, bump: .03, src: `float a=vn(vec2(u.x*18.+vn(u*9.,9.,2.)*4.,u.y*150.),150.,3.),b=vn(vec2(u.x*150.,u.y*20.),150.,6.);float k=max(a,b*.85);c=mix(vec3(.55,.40,.16),vec3(.93,.77,.40),k);h=k;r=.95;` },
  ice: { tile: 6, bump: .01, src: `vec3 v=voro(u+.03*fbm(u,6.,3,2.),7.,2.);float cr=smoothstep(.03,.0,v.y-v.x);float a=fbm(u,5.,5,3.);c=mix(vec3(.60,.80,.90),vec3(.85,.95,1.),a);c=mix(c,vec3(.97),cr*.7);h=.5+a*.2-cr*.2;r=.12+.2*a;` },
  lava: { tile: 6, bump: .05, glow: 1, src: `vec2 q=u+.06*vec2(fbm(u,4.,4,3.),fbm(u,4.,4,8.));vec3 v=voro(q,6.,2.);float cr=smoothstep(.22,.0,v.y-v.x);float a=fbm(u,12.,5,4.);c=mix(vec3(.13,.10,.10)*(.6+a),mix(vec3(.95,.20,.03),vec3(1.,.80,.25),smoothstep(.4,1.,cr)),smoothstep(.15,.7,cr));h=(1.-cr)*(.6+.4*a);r=.9;` },
  terrazzo: { tile: 3, bump: .002, src: `vec3 v=voro(u,26.,3.),w=voro(u,70.,8.);float k=step(.55,v.z)*smoothstep(.34,.3,v.x);c=vec3(.92);c=mix(c,mix(vec3(.80,.45,.36),vec3(.30,.42,.45),step(.78,v.z)),k);c=mix(c,vec3(.7,.62,.5),step(.75,w.z)*smoothstep(.26,.22,w.x)*(1.-k));h=.5;r=.32;` },
  mud: { tile: 5, bump: .035, src: `float a=fbm(u,6.,6,2.);float fur=.5+.5*sin(u.x*6.2831853*8.);c=mix(vec3(.24,.15,.10),vec3(.40,.27,.18),a*.5+fur*.45);c*=.8+.35*fbm(u,80.,3,6.);h=fur*.7+a*.3;r=.95;` }
};
const PLAIN = { plain: { rough: .62 }, matte: { rough: .95 }, gloss: { rough: .28, coat: 1 }, chrome: { rough: .08, metal: 1 }, gold: { rough: .22, metal: 1 }, glow: { rough: .5, glow: 1 }, glass: { rough: .04, glass: 1 }, leaf: { rough: .78, leaf: 1 }, rubber: { rough: .9 }, plush: { rough: 1, sheen: 1 } };
G.SURFACES = SURF; G.PLAIN = PLAIN;
G.MATERIALS = ['plaster', 'plain', 'gloss', 'concrete', 'brick', 'planks', 'cobble', 'rock', 'metal', 'chrome', 'gold', 'tiles', 'checker', 'terrazzo', 'fabric', 'grass', 'dirt', 'mud', 'sand', 'snow', 'ice', 'lava', 'asphalt', 'hay', 'bark', 'glass', 'glow'];

class TexLib {
  constructor(renderer, size) { this.r = renderer; this.size = size; this.c = {}; this.ext = G.extTex; this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; }
  shader(name) {
    const s = SURF[name];
    return new T.ShaderMaterial({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: { mode: { value: 0 }, e: { value: 1 / this.size } },
      vertexShader: 'out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `precision highp float;precision highp int;in vec2 vU;out vec4 o;uniform int mode;uniform float e;${NOISE}
void surf(vec2 u,out vec3 c,out float h,out float r){${s.src}}
void main(){vec3 c,k;float h,r,a,b,q;surf(vU,c,h,r);if(mode==0){o=vec4(pow(clamp(c,0.,1.),vec3(2.2)),1.);}else{surf(vU+vec2(e,0.),k,a,q);surf(vU+vec2(0.,e),k,b,q);
vec3 n=normalize(vec3((h-a)/e*${s.bump.toFixed(4)},(h-b)/e*${s.bump.toFixed(4)},1.));o=vec4(n.xy*.5+.5,clamp(r,0.,1.),clamp(h,0.,1.));}}` });
  }
  fromFile(name, mode) { const x = this.ext[name]; return new T.ShaderMaterial({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: { mode: { value: 0 }, e: { value: 0 }, a: { value: x.color }, n: { value: x.normal }, s: { value: x.surface } }, vertexShader: 'out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'precision highp float;in vec2 vU;out vec4 o;uniform int mode;uniform sampler2D a,n,s;void main(){if(mode==0)o=vec4(pow(texture(a,vU).rgb,vec3(2.2)),1.);else o=vec4(texture(n,vU).rg,texture(s,vU).rg);}' }); }
  draw(name, mode, size, mip = true) {
    const rt = new T.WebGLRenderTarget(size, size, { generateMipmaps: mip, minFilter: mip ? T.LinearMipmapLinearFilter : T.LinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, depthBuffer: false, anisotropy: Math.min(16, this.r.capabilities.getMaxAnisotropy()) });
    const m = this.ext && this.ext[name] ? this.fromFile(name) : this.shader(name); m.uniforms.mode.value = mode; m.uniforms.e.value = 1 / size; this.quad.material = m;
    const old = this.r.getRenderTarget(), tm = this.r.toneMapping, ac = this.r.autoClear; this.r.toneMapping = T.NoToneMapping; this.r.autoClear = true;
    this.r.setRenderTarget(rt); this.r.render(this.quad, this.cam); this.r.setRenderTarget(old); this.r.toneMapping = tm; this.r.autoClear = ac; m.dispose(); return rt;
  }
  get(name) { return this.c[name] || (this.c[name] = { a: this.draw(name, 0, this.size), b: this.draw(name, 1, this.size) }); }
  resize(size) { if (size === this.size) return; this.size = size; for (const n in this.c) { const o = this.c[n], a = this.draw(n, 0, size), b = this.draw(n, 1, size); o.a.dispose(); o.b.dispose(); o.a = a; o.b = b; } this.onchange && this.onchange(); }
  /* pixels for the exporters: kind 0 colour (sRGB), 1 normal map, 2 occlusion-roughness-metal */
  pixels(name, kind, size) {
    const rt = this.draw(name, kind === 0 ? 0 : 1, size, false), buf = new Uint8Array(size * size * 4);
    this.r.readRenderTargetPixels(rt, 0, 0, size, size, buf); rt.dispose();
    const out = new Uint8ClampedArray(buf.length), M = SURF[name].metal ? 255 : 0;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4, j = ((size - 1 - y) * size + x) * 4;
      if (kind === 0) { for (let k = 0; k < 3; k++) { const l = buf[i + k] / 255; out[j + k] = 255 * (l <= .0031308 ? l * 12.92 : 1.055 * Math.pow(l, 1 / 2.4) - .055); } }
      else if (kind === 1) { const nx = buf[i] / 127.5 - 1, ny = buf[i + 1] / 127.5 - 1; out[j] = buf[i]; out[j + 1] = buf[i + 1]; out[j + 2] = 127.5 + 127.5 * Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)); }
      else if (kind === 3) { out[j] = buf[i + 2]; out[j + 1] = buf[i + 3]; out[j + 2] = 0; }
      else { out[j] = 255; out[j + 1] = buf[i + 2]; out[j + 2] = M; }
      out[j + 3] = 255;
    }
    return new ImageData(out, size, size);
  }
}
G.TexLib = TexLib;

const TRI_V = `
varying vec3 vTP;varying vec3 vTN;`;
const TRI_VB = `
vec3 tS=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vTP=position*tS;vTN=normal;`;
const MACRO = `
float mh(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract(p.x*p.y*51.7);}
float mn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mh(i),mh(i+vec2(1,0)),f.x),mix(mh(i+vec2(0,1)),mh(i+1.),f.x),f.y);}`;

class MatLib {
  constructor(tex) { this.tex = tex; this.c = new Map(); this.time = { value: 0 }; this.wind = { value: 1 }; this.see = { value: 0 }; tex.onchange = () => { for (const m of this.c.values()) m.userData.refresh && m.userData.refresh(); this.onrefresh && this.onrefresh(); }; }
  get(name, color = '#ffffff') {
    const key = name + color; let m = this.c.get(key); if (m) return m;
    const p = PLAIN[name], col = new T.Color(color);
    if (p) {
      const o = { color: col, roughness: p.rough, metalness: p.metal || 0, vertexColors: true };
      if (p.coat) m = new T.MeshPhysicalMaterial({ ...o, clearcoat: .45, clearcoatRoughness: .3, specularIntensity: .6, metalness: .05 });
      else if (p.glass) m = new T.MeshPhysicalMaterial({ ...o, transparent: true, opacity: p.op || .32, envMapIntensity: 1.4 });
      else if (p.sheen) m = new T.MeshPhysicalMaterial({ ...o, sheen: .55, sheenRoughness: .55, sheenColor: new T.Color('#fff2e2') });
      else if (p.glow) { m = new T.MeshStandardMaterial({ ...o, emissive: col, emissiveIntensity: p.gi || 2.1 }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance*=vColor.rgb;'); }; m.customProgramCacheKey = () => 'glow'; }
      else if (p.leaf) {
        m = new T.MeshStandardMaterial({ ...o, side: T.DoubleSide });
        m.onBeforeCompile = s => { s.uniforms.uT = this.time; s.uniforms.uW = this.wind; s.uniforms.uSee = this.see;
          s.vertexShader = 'uniform float uT,uW;\n' + '\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
vec3 wp=(modelMatrix*vec4(position,1.)).xyz;float wk=uW*min(position.y*.012,.06);transformed.x+=wk*(sin(uT*1.6+wp.x*.35+wp.z*.2)+.45*sin(uT*4.3+wp.y*2.+wp.x*1.7));transformed.z+=wk*.7*cos(uT*1.3+wp.z*.4)+wk*.4*sin(uT*5.1+wp.x*2.3+wp.y*3.);`);
          s.fragmentShader = 'uniform float uSee;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', `if(uSee>0.&&vViewPosition.z<uSee-.7){float rd=length(vViewPosition.xy)/vViewPosition.z*uSee;if(rd<3.2*(.45+.55*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)))discard;}`).replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
reflectedLight.directSpecular*=.3;reflectedLight.indirectSpecular*=.2;
#if NUM_DIR_LIGHTS>0
{float bl=pow(clamp(dot(-geometryViewDir,directionalLights[0].direction),0.,1.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*bl*.18*vec3(1.1,1.,.5);}
#endif`); };
        m.customProgramCacheKey = () => 'leaf';
      } else m = new T.MeshStandardMaterial(o);
      if (name === 'matte') { m.onBeforeCompile = s => { s.uniforms.uSee = this.see; s.fragmentShader = 'uniform float uSee;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', `if(uSee>0.&&vViewPosition.z<uSee-1.2){float rd=length(vViewPosition.xy)/vViewPosition.z*uSee;if(rd<3.2*(.45+.55*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)))discard;}`); }; m.customProgramCacheKey = () => 'matte'; }
    } else {
      const s = SURF[name] || SURF.plaster, t = this.tex.get(SURF[name] ? name : 'plaster');
      m = new T.MeshStandardMaterial({ color: col, roughness: 1, metalness: s.metal || 0, vertexColors: true });
      const u = { tA: { value: t.a.texture }, tB: { value: t.b.texture }, tK: { value: 1 / s.tile } };
      m.userData.refresh = () => { u.tA.value = t.a.texture; u.tB.value = t.b.texture; };
      m.onBeforeCompile = sh => { Object.assign(sh.uniforms, u);
        sh.vertexShader = TRI_V + '\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>' + TRI_VB);
        sh.fragmentShader = TRI_V + 'uniform sampler2D tA,tB;uniform float tK;uniform mat3 normalMatrix;' + MACRO + '\n' + sh.fragmentShader
          .replace('#include <map_fragment>', `vec3 tw=pow(abs(normalize(vTN)),vec3(6.));tw/=tw.x+tw.y+tw.z;vec2 ux=vTP.zy*tK,uy=vTP.xz*tK,uz=vTP.xy*tK;
vec4 bx=texture2D(tB,ux),by=texture2D(tB,uy),bz=texture2D(tB,uz);vec3 tcol=texture2D(tA,ux).rgb*tw.x+texture2D(tA,uy).rgb*tw.y+texture2D(tA,uz).rgb*tw.z;
float mac=mn(vTP.xz*.23+vTP.y*.31)*.6+mn(vTP.xz*.9+vTP.y*.7)*.4;diffuseColor.rgb*=tcol*(.84+.32*mac);`)
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*(bx.z*tw.x+by.z*tw.y+bz.z*tw.z);')
          .replace('#include <normal_fragment_maps>', `{vec3 nO=normalize(vTN);vec2 a=bx.xy*2.-1.,b=by.xy*2.-1.,c=bz.xy*2.-1.;
vec3 nx=vec3(nO.x,a.y+nO.y,a.x+nO.z),ny=vec3(b.x+nO.x,nO.y,b.y+nO.z),nz=vec3(c.x+nO.x,c.y+nO.y,nO.z);normal=normalize(normalMatrix*(nx*tw.x+ny*tw.y+nz*tw.z))*faceDirection;}`.replace('faceDirection', '(gl_FrontFacing?1.:-1.)'))
          .replace('#include <emissivemap_fragment>', s.glow ? 'totalEmissiveRadiance+=diffuseColor.rgb*smoothstep(.12,.5,diffuseColor.r)*4.;' : ''); };
      m.customProgramCacheKey = () => 'tri' + (s.glow ? 1 : 0);
    }
    m.name = name; this.c.set(key, m); return m;
  }
}
G.MatLib = MatLib;

/* ------------------------------------------------ sky */
const SKY_F = `varying vec3 vD;uniform vec3 uSun,uTop,uHor,uGnd,uSunC,uMoonC,uAur2,uNeb2;uniform vec4 uMoon,uAur,uNeb;uniform float uT,uCloud,uStar,uEnv,uDisc,uMoonK,uBow;${MACRO}
float f5(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*mn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec3 extra(vec3 c,vec3 d,float y){
if(uNeb.w>0.&&y>-.1){vec2 p=d.xz/(abs(y)+.55)*1.5+4.;float a=f5(p+f5(p*1.3+2.)*1.1),b=f5(p*1.7+9.);c+=mix(uNeb.rgb,uNeb2,smoothstep(.35,.7,b))*pow(smoothstep(.34,.86,a),1.6)*uNeb.w*1.1*smoothstep(-.1,.25,y);}
if(uAur.w>0.&&y>.03){for(int i=0;i<3;i++){float k=float(i);vec2 p=d.xz/(y+.22+k*.05);float w=mn(p*vec2(.9,.55)+vec2(uT*.025+k*7.,k*3.))+.35*mn(p*2.3+vec2(-uT*.03,k));float b=pow(1.-min(1.,abs(w-.62)*4.2),2.5);float s=.55+.75*mn(vec2(atan(d.x,d.z)*26.+k*9.+uT*.12,1.));c+=mix(uAur.rgb,uAur2,clamp(y*1.7+k*.12,0.,1.))*b*s*uAur.w*.55*smoothstep(.03,.2,y)*(1.-smoothstep(.55,.95,y));}}
if(uMoon.w>0.&&dot(d,uMoon.xyz)>0.){vec3 rx=normalize(cross(vec3(0.,1.,0.),uMoon.xyz)),ry=cross(uMoon.xyz,rx);vec2 m=vec2(dot(d,rx),dot(d,ry))/uMoon.w;float r=length(m);c+=uMoonC*.10*exp(-max(r-1.,0.)*2.6);if(r<1.){vec3 n=vec3(m,sqrt(1.-r*r));float li=clamp(dot(n,normalize(vec3(.55,.42,.6)))*1.15+.1,.04,1.);float t=uMoonK>1.5?.74+.26*sin(n.y*15.+f5(n.xy*vec2(2.,5.))*5.):.62+.5*smoothstep(.3,.62,f5(n.xy*2.6+7.));c=mix(c,max(c*.94,uMoonC*t*li*1.15),smoothstep(1.,.955,r));}
if(uMoonK>2.5){vec2 q=vec2(m.x*.93+m.y*.37,(m.y*.93-m.x*.37)*3.6);float g=length(q);float b=smoothstep(1.32,1.38,g)*smoothstep(2.2,2.12,g)*(.62+.38*sin(g*34.));if(!(r<1.&&q.y>0.))c=mix(c,uMoonC*1.05,b*.8);}}
if(uBow>0.){vec3 a=normalize(vec3(-uSun.x,-abs(uSun.y)*.3,-uSun.z));float t=(acos(clamp(dot(d,a),-1.,1.))-.70)/.105;if(t>0.&&t<1.)c+=clamp(vec3(max(1.9-abs(t*6.-4.7),.55-abs(t*6.-.2)),1.7-abs(t*6.-3.1),1.7-abs(t*6.-1.3)),0.,1.)*vec3(1.,.9,1.)*.5*uBow*smoothstep(0.,.25,t)*smoothstep(1.,.75,t)*smoothstep(-.02,.12,y);}
return c;}
void main(){vec3 d=normalize(vD);float y=d.y;vec3 c=mix(uHor,uTop,pow(clamp(y,0.,1.),.52));float sd=max(dot(d,uSun),0.);
c+=uSunC*(pow(sd,6.)*.10+pow(sd,48.)*.22)*smoothstep(-.12,.1,y);
if(uStar>.0&&y>0.){vec2 q=d.xz/(y+.25)*90.;vec2 i=floor(q);float h=mh(i+17.);vec2 f=fract(q)-.5-(vec2(mh(i+3.),mh(i+9.))-.5)*.6;float tw=.7+.3*sin(uT*2.+h*50.);c+=uStar*tw*step(.965,h)*smoothstep(.13,.0,length(f))*vec3(1.2,1.25,1.4)*(h-.95)*28.;}
if(uMoon.w+uAur.w+uNeb.w+uBow>0.)c=extra(c,d,y);
if(y>.015&&uCloud>.01){vec2 p=d.xz/(y+.12)*1.25+vec2(uT*.006,uT*.002);float n=f5(p+f5(p*1.7)*.35);float cv=mix(.74,.24,uCloud);float k=smoothstep(cv,cv+.2,n)*smoothstep(.015,.2,y);float n2=f5(p+uSun.xz*.22+f5(p*1.7)*.35);float li=clamp(.62+(n-n2)*2.6,.0,1.4);vec3 cc=mix(uHor*.62+uTop*.18,uSunC*.55+uHor*.75,li);c=mix(c,cc,k*.93);}
c=mix(c,uGnd,smoothstep(.0,-.25,y));
float disc=smoothstep(.99962,.99985,sd);c+=uSunC*disc*uDisc*(1.-uEnv);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
G.SKIES = {
  clear: { name: 'Clear day', hour: 10.2, cloud: .42, haze: .3 }, golden: { name: 'Golden hour', hour: 17.35, cloud: .5, haze: .5 }, overcast: { name: 'Overcast', hour: 13, cloud: 1.0, haze: .8 },
  dusk: { name: 'Dusk', hour: 18.35, cloud: .55, haze: .6 }, night: { name: 'Night', hour: 23, cloud: .3, haze: .35 }, mars: { name: 'Red planet', hour: 15.5, cloud: .2, haze: .8, tint: '#ff9a6a' }
};
const C = h => new T.Color(h), mixc = (a, b, t) => a.clone().lerp(b, t);
class Sky {
  constructor(renderer, scene) {
    this.r = renderer; this.scene = scene; const g = new T.SphereGeometry(1, 48, 32);
    this.u = { uSun: { value: new V3(0, 1, 0) }, uTop: { value: C('#fff') }, uHor: { value: C('#fff') }, uGnd: { value: C('#fff') }, uSunC: { value: C('#fff') }, uT: { value: 0 }, uCloud: { value: .4 }, uStar: { value: 0 }, uEnv: { value: 0 }, uDisc: { value: 18 }, uMoon: { value: new T.Vector4() }, uMoonC: { value: C('#fff') }, uMoonK: { value: 1 }, uAur: { value: new T.Vector4() }, uAur2: { value: C('#fff') }, uNeb: { value: new T.Vector4() }, uNeb2: { value: C('#fff') }, uBow: { value: 0 } };
    this.mat = new T.ShaderMaterial({ uniforms: this.u, side: T.BackSide, depthWrite: false, depthTest: false, fog: false, vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: SKY_F });
    this.mesh = new T.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -1000; scene.add(this.mesh);
    this.envScene = new T.Scene(); this.envMesh = new T.Mesh(g, this.mat.clone()); this.envMesh.material.uniforms = { ...this.u, uEnv: { value: 1 } }; this.envMesh.material.vertexShader = 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position*50.,1.);}'; this.envMesh.frustumCulled = false; this.envScene.add(this.envMesh);
    this.pm = new T.PMREMGenerator(renderer);
    this.sun = new T.DirectionalLight('#fff', 3); this.sun.castShadow = true; this.sun.shadow.camera.near = 1; this.sun.shadow.camera.far = 260; scene.add(this.sun, this.sun.target);
    this.hemi = new T.HemisphereLight('#fff', '#888', .3); scene.add(this.hemi); this.dir = new V3(0, 1, 0); this.setShadow(4096, 46);
  }
  setShadow(size, ext) { const s = this.sun.shadow; if (s.mapSize.x !== size) { s.mapSize.set(size, size); if (s.map) { s.map.dispose(); s.map = null; } } this.ext = ext; const c = s.camera; c.left = c.bottom = -ext; c.right = c.top = ext; c.updateProjectionMatrix(); s.bias = -.0004; s.normalBias = .035 * ext / 40; s.radius = 1.6; }
  set(w) {
    const h = w.hour, a = (h - 6) / 12 * Math.PI, el = Math.sin(a) * .95, night = smooth(.02, -.16, el);
    const az = (w.sunAngle || 0) * D2R; let d = new V3(-Math.cos(a), Math.max(el, -.3), .42).normalize(); d.applyAxisAngle(new V3(0, 1, 0), az);
    const low = smooth(.55, .02, el), t = w.tint && w.tint !== '#ffffff' ? C(w.tint) : null, ov = clamp((w.cloud - .7) / .3, 0, 1);
    let top = mixc(mixc(C('#0f57c8'), C('#2f55a0'), low), C('#050914'), night), hor = mixc(mixc(C('#a5d3f2'), C('#ffb070'), low * low), C('#141f38'), night), sc = mixc(mixc(C('#fff3dd'), C('#ff9a4d'), low), C('#a9c1ff'), night);
    const grey = mixc(C('#b9c3cb'), C('#1b212b'), night); top.lerp(grey, ov * .75); hor.lerp(grey, ov * .55 + w.haze * .1); top.lerp(hor, w.haze * .2);
    const Q = G.SKIES[w.sky] || {}, F = Q.fx || {}, U = this.u; if (Q.pal) { top.lerp(C(Q.pal[0]), .94); hor.lerp(C(Q.pal[1]), .94); sc.lerp(C(Q.pal[2]), .9); }
    { const M = F.moon, v4 = (u, a) => { if (!a) return u.value.set(0, 0, 0, 0); const c = C(a[0]); u.value.set(c.r, c.g, c.b, a[2]); }; if (M) { const e = M[4] * D2R, z = (M[3] + (w.sunAngle || 0)) * D2R; U.uMoon.value.set(Math.sin(z) * Math.cos(e), Math.sin(e), Math.cos(z) * Math.cos(e), M[0]); U.uMoonC.value.copy(C(M[1])); U.uMoonK.value = M[2]; } else U.uMoon.value.set(0, 1, 0, 0); v4(U.uAur, F.aur); if (F.aur) U.uAur2.value.copy(C(F.aur[1])); v4(U.uNeb, F.neb); if (F.neb) U.uNeb2.value.copy(C(F.neb[1])); U.uBow.value = F.bow || 0; }
    if (t) { top.multiply(t); hor.multiply(t); }
    this.u.uTop.value.copy(top); this.u.uHor.value.copy(hor); this.u.uGnd.value.copy(hor).multiplyScalar(.42); this.u.uSunC.value.copy(sc).multiplyScalar(night > .5 ? .25 : 1.25 - ov * .7);
    this.u.uCloud.value = w.cloud; this.u.uStar.value = Math.max(night, F.stars ? 1 : 0) * (F.stars ?? 1) * (1 - ov); if (night > .5) d = new V3(.45, .72, .4).normalize();
    this.u.uSun.value.copy(d); this.dir.copy(d); this.u.uDisc.value = night > .5 ? 14 : 26 * (1 - ov);
    this.sun.color.copy(sc); if (t) this.sun.color.multiply(C(w.tint).lerp(C('#fff'), .5)); this.sun.intensity = (night > .5 ? .55 : lerp(3.4, 2.4, low) * (1 - ov * .72)) * (w.sun ?? 1);
    this.hemi.color.copy(top).lerp(hor, .4); this.hemi.groundColor.copy(hor).multiplyScalar(.5); this.hemi.intensity = night > .5 ? .55 : .25;
    const old = this.rt; this.rt = this.pm.fromScene(this.envScene, 0, .1, 100); this.scene.environment = this.rt.texture; this.scene.environmentIntensity = (night > .5 ? 1.5 : .62 + ov * .35) * (w.ambient ?? 1) * (F.amb || 1); if (F.amb > 1.5) this.hemi.color.lerp(C('#ffffff'), .35), this.hemi.intensity = .7; old && old.dispose();
    this.fog = hor.clone().lerp(top, .12); const f = this.scene.fog || (this.scene.fog = new T.FogExp2(0, 0)); f.color.copy(this.fog); f.density = (w.fog ?? .3) * .011 * (1 + w.haze);
  }
  follow(p) { const s = this.ext * 2 / this.sun.shadow.mapSize.x; const m = this._m || (this._m = new T.Matrix4()), q = this._q || (this._q = new T.Quaternion()); m.lookAt(this.dir, new V3(), new V3(0, 1, 0)); q.setFromRotationMatrix(m); const l = p.clone().applyQuaternion(q.clone().invert()); l.x = Math.round(l.x / s) * s; l.y = Math.round(l.y / s) * s; l.applyQuaternion(q); this.sun.target.position.copy(l); this.sun.position.copy(l).addScaledVector(this.dir, 130); this.sun.target.updateMatrixWorld(); }
}
G.Sky = Sky;

/* ------------------------------------------------ terrain: heights, 4 painted layers over grass, roads pressed in */
const TN = 193; G.TN = TN;
const LAYERS = ['grass', 'dirt', 'sand', 'rock', 'snow']; G.LAYERS = LAYERS;
const BLEND = `vec4 sp=texture2D(tP,(vW.xz/tS+.5)*${((TN - 1) / TN).toFixed(6)}+${(.5 / TN).toFixed(6)});float gw=clamp(1.-dot(sp,vec4(1.)),0.,1.);vec3 wn=normalize(vWN);float jit=mn(vW.xz*.7)*.5+mn(vW.xz*2.3)*.25;float steep=smoothstep(.80,.64,wn.y+jit*.1-.04)*(1.-sp.w);
vec2 q=vW.xz;float w[5];w[0]=gw*(1.-steep);w[1]=sp.x*(1.-steep);w[2]=sp.y*(1.-steep*.6);w[3]=sp.z+steep*(1.-sp.z);w[4]=sp.w;vec3 cs[5];vec4 bs[5];
${LAYERS.map((l, i) => { const k = (1 / SURF[l].tile).toFixed(4); return i === 3 ? `{vec3 tw=pow(abs(wn),vec3(4.));tw/=tw.x+tw.y+tw.z;cs[3]=texture2D(a3,q*${k}).rgb*tw.y+texture2D(a3,vW.zy*${k}).rgb*tw.x+texture2D(a3,vW.xy*${k}).rgb*tw.z;bs[3]=texture2D(b3,q*${k})*tw.y+texture2D(b3,vW.zy*${k})*tw.x+texture2D(b3,vW.xy*${k})*tw.z;}` : `cs[${i}]=texture2D(a${i},q*${k}).rgb;bs[${i}]=texture2D(b${i},q*${k});`; }).join('\n')}
float mx=0.;for(int i=0;i<5;i++){w[i]=w[i]>.004?w[i]+bs[i].w*.55*min(1.,w[i]*5.):0.;mx=max(mx,w[i]);}float sw=0.;vec3 tc=vec3(0.);vec4 tb=vec4(0.);for(int i=0;i<5;i++){float k=max(w[i]-mx+.22,0.)*step(.004,w[i]);sw+=k;tc+=cs[i]*uLT[i]*k;tb+=bs[i]*k;}tc/=sw;tb/=sw;
float mac=mn(q*.035)*.5+mn(q*.13+9.)*.3+mn(q*.5)*.2;tc*=.72+.56*mac;tc=mix(tc,tc*vec3(1.16,1.04,.76),smoothstep(.45,.75,mn(q*.05+31.))*.5*gw);float wet=smoothstep(uWet+.55,uWet+.05,vW.y);tc*=1.-.45*wet;`;
class Terrain {
  constructor(w) { this.w = w; this.LT = LAYERS.map(() => new T.Color(1, 1, 1)); this.n = TN; this.h0 = new Float32Array(TN * TN); this.h = new Float32Array(TN * TN); this.p = new Uint8Array(TN * TN * 4); this.g = new Uint8Array(TN * TN).fill(255); this.size = 200; this.road = new Float32Array(TN * TN);
    this.hTex = new T.DataTexture(this.h, TN, TN, T.RedFormat, T.FloatType); this.pTex = new T.DataTexture(this.p, TN, TN, T.RGBAFormat); this.pTex.magFilter = this.pTex.minFilter = T.LinearFilter; this.gT = new Uint8Array(TN * TN).fill(255); this.gTex = new T.DataTexture(this.gT, TN, TN, T.RedFormat); this.gTex.magFilter = this.gTex.minFilter = T.LinearFilter; this.gTex.unpackAlignment = 1; }
  build(size) {
    if (this.mesh && this.size === size) return this.refresh(); this.size = size; const n = TN, s = size / (n - 1);
    if (this.mesh) { this.w.scene.remove(this.mesh); this.mesh.geometry.dispose(); }
    const g = new T.BufferGeometry(), pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), ix = new Uint32Array((n - 1) * (n - 1) * 6); let k = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = (j * n + i) * 3; pos[a] = i * s - size / 2; pos[a + 2] = j * s - size / 2; }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; ix[k++] = a; ix[k++] = a + n; ix[k++] = a + 1; ix[k++] = a + 1; ix[k++] = a + n; ix[k++] = a + n + 1; }
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setIndex(new T.BufferAttribute(ix, 1));
    if (!this.mat) this.mat = this.makeMat(); this.mesh = new T.Mesh(g, this.mat); this.mesh.receiveShadow = this.mesh.castShadow = true; this.mesh.name = 'Terrain'; this.w.scene.add(this.mesh); this.u.tS.value = size; this.refresh();
  }
  makeMat() {
    const m = new T.MeshStandardMaterial({ roughness: 1, metalness: 0 }), L = this.w.tex; this.u = { tP: { value: this.pTex }, tS: { value: this.size }, uCur: { value: new T.Vector4(0, 0, 0, 0) }, uWet: { value: -99 }, uLT: { value: this.LT } };
    const set = () => LAYERS.forEach((l, i) => { const t = L.get(l); this.u['a' + i] = this.u['a' + i] || { value: null }; this.u['b' + i] = this.u['b' + i] || { value: null }; this.u['a' + i].value = t.a.texture; this.u['b' + i].value = t.b.texture; }); set(); this.refreshTex = set;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, this.u);
      s.vertexShader = 'varying vec3 vW;varying vec3 vWN;' + '\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vWN=normal;');
      s.fragmentShader = `varying vec3 vW;varying vec3 vWN;uniform sampler2D tP;uniform float tS,uWet;uniform vec3 uLT[5];uniform vec4 uCur;uniform mat3 normalMatrix;${LAYERS.map((l, i) => `uniform sampler2D a${i},b${i};`).join('')}${MACRO}` + '\n' + s.fragmentShader
        .replace('#include <map_fragment>', BLEND + 'diffuseColor.rgb*=tc;')
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(tb.z,.35,wet*.7);')
        .replace('#include <normal_fragment_maps>', 'normal=normalize(normalMatrix*normalize(vec3(wn.x+(tb.x*2.-1.)*1.2,wn.y,wn.z+(tb.y*2.-1.)*1.2)));')
        .replace('#include <opaque_fragment>', `if(uCur.w>.5){float d=length(vW.xz-uCur.xy),e=fwidth(d)*1.6;float r=smoothstep(e,0.,abs(d-uCur.z));float r2=smoothstep(e,0.,abs(d-uCur.z*.5))*.45;outgoingLight=mix(outgoingLight,vec3(1.,.98,.9)*2.,max(r,r2));}\n#include <opaque_fragment>`); };
    return m;
  }
  /* the whole ground drawn from above into one picture */
  bake(size) {
    const r = this.w.r, rt = new T.WebGLRenderTarget(size, size, { depthBuffer: false }), m = new T.ShaderMaterial({ depthTest: false, uniforms: { ...this.u, tH: { value: this.hTex } }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 vU;uniform sampler2D tP,tH;uniform float tS,uWet;uniform vec3 uLT[5];${LAYERS.map((l, i) => `uniform sampler2D a${i},b${i};`).join('')}${MACRO}
float hA(vec2 w){vec2 g=clamp((w/tS+.5)*${(TN - 1).toFixed(1)},0.,${(TN - 1.01).toFixed(2)});ivec2 i=ivec2(g);vec2 f=g-vec2(i);return mix(mix(texelFetch(tH,i,0).r,texelFetch(tH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(tH,i+ivec2(0,1),0).r,texelFetch(tH,i+ivec2(1,1),0).r,f.x),f.y);}
void main(){vec2 xz=(vU-.5)*tS;xz.y=-xz.y;vec3 vW=vec3(xz.x,hA(xz),xz.y);float ee=tS/${(TN - 1).toFixed(1)};vec3 vWN=normalize(vec3(hA(xz-vec2(ee,0.))-hA(xz+vec2(ee,0.)),2.*ee,hA(xz-vec2(0.,ee))-hA(xz+vec2(0.,ee))));${BLEND}gl_FragColor=vec4(pow(tc,vec3(1./2.2)),1.);}` }); const q = new T.Mesh(new T.PlaneGeometry(2, 2), m), c = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), o = r.getRenderTarget(), tm = r.toneMapping; q.frustumCulled = false; r.toneMapping = T.NoToneMapping; r.setRenderTarget(rt); r.render(q, c); const b = new Uint8Array(size * size * 4); r.readRenderTargetPixels(rt, 0, 0, size, size, b); r.setRenderTarget(o); r.toneMapping = tm; rt.dispose(); m.dispose(); const d = new Uint8ClampedArray(b.length); for (let y = 0; y < size; y++) d.set(b.subarray(y * size * 4, (y + 1) * size * 4), (size - 1 - y) * size * 4); return new ImageData(d, size, size);
  }
  idx(x, z) { const s = this.size / (TN - 1); return [(x + this.size / 2) / s, (z + this.size / 2) / s]; }
  sample(a, x, z) { let [i, j] = this.idx(x, z); i = clamp(i, 0, TN - 1.001); j = clamp(j, 0, TN - 1.001); const I = i | 0, J = j | 0, u = i - I, v = j - J, k = J * TN + I; const a00 = a[k], a10 = a[k + 1], a01 = a[k + TN], a11 = a[k + TN + 1]; return u + v < 1 ? a00 + (a10 - a00) * u + (a01 - a00) * v : a11 + (a01 - a11) * (1 - u) + (a10 - a11) * (1 - v); }
  at(x, z) { return this.sample(this.h, x, z); }
  inside(x, z) { const s = this.size / 2; return Math.abs(x) < s && Math.abs(z) < s; }
  normal(x, z, o = new V3()) { const e = .6; return o.set(this.at(x - e, z) - this.at(x + e, z), 2 * e, this.at(x, z - e) - this.at(x, z + e)).normalize(); }
  layerAt(x, z) { const [i, j] = this.idx(x, z), k = (clamp(Math.round(j), 0, TN - 1) * TN + clamp(Math.round(i), 0, TN - 1)) * 4; let b = 0, m = 255 - this.p[k] - this.p[k + 1] - this.p[k + 2] - this.p[k + 3]; for (let l = 0; l < 4; l++) if (this.p[k + l] > m) { m = this.p[k + l]; b = l + 1; } return LAYERS[b]; }
  roadPress() {
    this.roadsOf = this.w.roads; this.roadsAt = this.size; const n = TN, s = this.size / (n - 1), bd = new Float32Array(n * n).fill(1e9), T0 = this.rT = new Float32Array(n * n), Y = this.rY = new Float32Array(n * n); this.road.fill(0);
    for (const r of this.w.roads || []) { const hw = r.width / 2, sh = r.shoulder || 7, R = hw + sh; for (const q of r.samples) { const i0 = Math.max(0, Math.ceil((q.x - R + this.size / 2) / s)), i1 = Math.min(n - 1, Math.floor((q.x + R + this.size / 2) / s)), j0 = Math.max(0, Math.ceil((q.z - R + this.size / 2) / s)), j1 = Math.min(n - 1, Math.floor((q.z + R + this.size / 2) / s)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = i * s - this.size / 2 - q.x, z = j * s - this.size / 2 - q.z, d = Math.hypot(x, z), k = j * n + i; if (d < R && d < bd[k]) { bd[k] = d; Y[k] = q.y; T0[k] = smooth(R, hw + .8, d); this.road[k] = smooth(hw + 1.6, hw + .4, d); } } } }
  }
  refresh() {
    /* roads press the ground to their own height with a soft shoulder */
    const n = TN, s = this.size / (n - 1), H = this.h; if (this.roadsOf !== this.w.roads || this.roadsAt !== this.size) this.roadPress(); const rt = this.rT, ry = this.rY, h0 = this.h0; for (let k = 0; k < H.length; k++) H[k] = rt[k] ? lerp(h0[k], ry[k] - .14, rt[k]) : h0[k];
    const P = this.mesh.geometry.attributes.position.array, N = this.mesh.geometry.attributes.normal.array;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, a = k * 3; P[a + 1] = H[k]; const l = H[i ? k - 1 : k], r = H[i < n - 1 ? k + 1 : k], u = H[j ? k - n : k], d = H[j < n - 1 ? k + n : k]; const x = l - r, z = u - d, y = 2 * s, q = 1 / Math.hypot(x, y, z); N[a] = x * q; N[a + 1] = y * q; N[a + 2] = z * q;
      const pk = k * 4, gr = clamp(1 - (this.p[pk] + this.p[pk + 1] + this.p[pk + 2] + this.p[pk + 3]) / 160, 0, 1) * smooth(.78, .9, y * q); this.gT[k] = 255 * gr * (1 - this.road[k]) * (H[k] > this.w.waterY + .25 ? 1 : 0); }
    this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.normal.needsUpdate = true; this.mesh.geometry.computeBoundingSphere(); this.mesh.geometry.computeBoundingBox(); this.hTex.needsUpdate = this.pTex.needsUpdate = this.gTex.needsUpdate = true; this.u.uWet.value = this.w.waterY; this.w.maskGrass && this.w.maskGrass();
  }
  ray(o, d, max = 900) { let t = 0, p = o.y - this.at(o.x, o.z); const q = new V3(); for (let i = 0; i < 600 && t < max; i++) { const st = clamp(Math.abs(p) * .35, .12, 6); t += st; q.copy(o).addScaledVector(d, t); if (!this.inside(q.x, q.z)) { if (d.y < 0 && q.y < -80) return null; p = 40; continue; } const c = q.y - this.at(q.x, q.z); if (c < 0) { let a = t - st, b = t; for (let k = 0; k < 14; k++) { const m = (a + b) / 2; q.copy(o).addScaledVector(d, m); if (q.y < this.at(q.x, q.z)) b = m; else a = m; } return { t: b, p: q.clone() }; } p = c; } return null; }
}
G.Terrain = Terrain;

/* ------------------------------------------------ grass field that follows the camera */
class Grass {
  constructor(w) {
    this.w = w; this.u = { uC: { value: new V3() }, uR: { value: 46 }, uT: w.mats.time, uW: w.mats.wind, tH: { value: w.terrain.hTex }, tG: { value: w.terrain.gTex }, tS: { value: 200 }, uA: { value: C('#4e7a1f') }, uB: { value: C('#a9bf4e') }, uH: { value: .42 }, uPush: { value: new V3(0, -99, 0) } };
    const m = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .82 }); this.mat = m;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, this.u);
      s.vertexShader = `attribute vec4 iO;uniform vec3 uC,uPush;uniform float uR,uT,uW,tS,uH;uniform sampler2D tH,tG;varying vec3 vGC;uniform vec3 uA,uB;${MACRO}
float hAt(vec2 w){vec2 g=(w/tS+.5)*${(TN - 1).toFixed(1)};g=clamp(g,0.,${(TN - 1.01).toFixed(2)});ivec2 i=ivec2(g);vec2 f=g-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return f.x+f.y<1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
vec3 gP;vec3 gN;` + '\n' + s.vertexShader.replace('#include <beginnormal_vertex>', `
vec2 c0=uC.xz+mod(iO.xy*uR*2.-uC.xz,uR*2.)-uR;float gd=length(c0-uC.xz)/uR;vec2 gu=(c0/tS+.5)*${((TN - 1) / TN).toFixed(6)}+${(.5 / TN).toFixed(6)};float mask=texture2D(tG,gu).r*step(abs(c0.x),tS*.5)*step(abs(c0.y),tS*.5);
float clump=mn(c0*.55)*.6+mn(c0*.12+5.)*.6;float hh=uH*(.45+iO.w*.7)*(.55+clump*.9)*smoothstep(1.,.72,gd)*step(.35+.3*iO.w,mask);
float ca=cos(iO.z*6.2832),sa=sin(iO.z*6.2832);float ty=position.y;float bend=(.18+.3*iO.w)*ty*ty;float wd=uW*ty*ty*(.28*sin(uT*1.7+c0.x*.25+c0.y*.18)+.12*sin(uT*4.7+c0.x*1.3+iO.z*9.));
vec3 lp=vec3(position.x*(1.+gd*1.6),ty*hh,0.);lp.z+=bend*hh;gP=vec3(lp.x*ca+lp.z*sa+wd*hh,lp.y,-lp.x*sa+lp.z*ca+wd*hh*.6);vec2 pv=c0-uPush.xz;float pd=length(pv);float base=hAt(c0);float pk=smoothstep(1.1,.2,pd)*step(abs(base-uPush.y),1.4);gP.xz+=pv/max(pd,.05)*pk*.45*ty;gP.y*=1.-.6*pk;
gP+=vec3(c0.x,base-.02,c0.y);if(hh<.03)gP=vec3(0.,-999.,0.);
float e=1.;vec3 tn=normalize(vec3(hAt(c0-vec2(e,0.))-hAt(c0+vec2(e,0.)),2.*e,hAt(c0-vec2(0.,e))-hAt(c0+vec2(0.,e))));vec3 objectNormal=normalize(tn+vec3(sa,0.,ca)*.22);
vGC=mix(uA*.42,mix(uA,uB,clamp(clump*.8+iO.w*.35-.1,0.,1.)),pow(ty,.8))*(.82+.36*fract(iO.w*7.3));
#ifdef USE_TANGENT
vec3 objectTangent=vec3(1.,0.,0.);
#endif
`).replace('#include <begin_vertex>', 'vec3 transformed=gP;');
      s.fragmentShader = 'varying vec3 vGC;' + '\n' + s.fragmentShader.replace('#include <map_fragment>', 'diffuseColor.rgb*=vGC;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
{float bl=pow(clamp(dot(-geometryViewDir,directionalLights[0].direction),0.,1.),4.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*bl*.3;}
#endif
reflectedLight.directSpecular*=.3;reflectedLight.indirectSpecular*=.2;
#if 0
#endif`); };
  }
  build(count, range) {
    if (this.mesh) { this.w.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh = null; } this.u.uR.value = range; this.count = count; if (!count) return;
    const g = new T.InstancedBufferGeometry(), w = .021, p = [], ix = []; const ys = [0, .35, .68, 1], ws = [1, .82, .5, 0];
    ys.forEach((y, i) => { if (i < 3) p.push(-w * ws[i], y, 0, w * ws[i], y, 0); else p.push(0, y, 0); }); ix.push(0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6);
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(ix);
    const r = rng(7), a = new Float32Array(count * 4); for (let i = 0; i < count; i++) { a[i * 4] = r(); a[i * 4 + 1] = r(); a[i * 4 + 2] = r(); a[i * 4 + 3] = r(); } g.setAttribute('iO', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = count;
    this.mesh = new T.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.mesh.raycast = () => { }; this.w.scene.add(this.mesh);
  }
}

/* ------------------------------------------------ water */
class Water {
  constructor(w) {
    this.w = w; const u = this.u = { uT: w.mats.time, tH: { value: w.terrain.hTex }, tS: { value: 200 }, uY: { value: 0 }, uDeep: { value: C('#0b4f63') }, uShal: { value: C('#39b0a6') } };
    const m = this.mat = new T.MeshPhysicalMaterial({ roughness: .06, metalness: 0, transparent: true, ior: 1.33, envMapIntensity: 1.5 });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = 'varying vec3 vWW;' + '\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWW=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader = `varying vec3 vWW;uniform float uT,tS,uY;uniform sampler2D tH;uniform vec3 uDeep,uShal;${MACRO}
float wv(vec2 p){float t=uT;return mn(p*.55+vec2(t*.35,t*.2))*.5+mn(p*1.4-vec2(t*.5,-t*.3))*.28+mn(p*3.7+vec2(-t*.6,t*.8))*.14+mn(p*9.+t)*.05;}
float hA(vec2 w){vec2 g=clamp((w/tS+.5)*${(TN - 1).toFixed(1)},0.,${(TN - 1.01).toFixed(2)});ivec2 i=ivec2(g);vec2 f=g-vec2(i);return mix(mix(texelFetch(tH,i,0).r,texelFetch(tH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(tH,i+ivec2(0,1),0).r,texelFetch(tH,i+ivec2(1,1),0).r,f.x),f.y);}` + '\n' + s.fragmentShader
        .replace('#include <map_fragment>', `vec2 q=vWW.xz;float ins=step(max(abs(q.x),abs(q.y)),tS*.5);float dp=mix(9.,uY-hA(q),ins);float k=1.-exp(-max(dp,0.)*.55);diffuseColor.rgb=mix(uShal,uDeep,k);float fo=mn(q*2.6+uT*.35)*.6+mn(q*7.-uT*.5)*.4;float edge=smoothstep(.55,.0,dp+(fo-.5)*.55+.08*sin(uT*1.3+q.x*.2));float foam=edge*smoothstep(.3,.62,fo+edge*.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),foam);diffuseColor.a=clamp(mix(.42,.95,k)+foam,0.,1.)*smoothstep(-.02,.06,dp);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.8,foam);')
        .replace('#include <normal_fragment_maps>', `{float e=.06;float a=wv(q),fd=1./(1.+length(vViewPosition)*.02);vec3 n=normalize(vec3((a-wv(q+vec2(e,0.)))/e*.24*fd,1.,(a-wv(q+vec2(0.,e)))/e*.24*fd));normal=normalize((viewMatrix*vec4(n,0.)).xyz);}`); };
    this.mesh = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m); this.mesh.receiveShadow = true; this.mesh.renderOrder = 5; this.mesh.raycast = () => { }; w.scene.add(this.mesh);
  }
  set(on, y, color, size) { this.mesh.visible = on; this.mesh.position.y = y; this.u.uY.value = y; this.u.tS.value = size; this.mesh.scale.set(size * 8, 1, size * 8); if (color) { const c = C(color); this.u.uShal.value.copy(c); this.u.uDeep.value.copy(c).multiplyScalar(.28); } }
}

/* ------------------------------------------------ roads */
function roadCurve(o) { const c = new T.CatmullRomCurve3(o.pts.map(p => new V3(p[0], p[1], p[2])), !!o.loop, 'centripetal'); c.arcLengthDivisions = 60 * o.pts.length; return c; }
G.roadCurve = roadCurve;
class Road {
  constructor(w, o) {
    this.w = w; this.o = o; this.curve = roadCurve(o); this.len = this.curve.getLength(); this.width = o.width || 9; this.shoulder = o.shoulder; const n = this.n = Math.max(8, Math.ceil(this.len / 1.1)); this.samples = []; const up = new V3(0, 1, 0);
    for (let i = 0; i <= n; i++) { const u = i / n, p = this.curve.getPointAt(u), t = this.curve.getTangentAt(u), s = new V3().crossVectors(up, t).normalize(); this.samples.push({ x: p.x, y: p.y, z: p.z, t, s, d: u * this.len }); }
  }
  mesh3() {
    const S = this.samples, W = this.width / 2, pos = [], nor = [], uv = [], ix = [], prof = [[-W - .55, -.12, 0], [-W - .5, .05, .05], [-W, .05, .1], [-W, .02, .1001], [0, .06, .5], [W, .02, .8999], [W, .05, .9], [W + .5, .05, .95], [W + .55, -.12, 1]], m = prof.length;
    S.forEach((q, i) => prof.forEach(([x, y, u]) => { pos.push(q.x + q.s.x * x, q.y + y, q.z + q.s.z * x); const n = new V3().crossVectors(q.t, q.s).normalize(); nor.push(n.x, n.y, n.z); uv.push(x, q.d); }));
    for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j; ix.push(a, a + m, a + 1, a + 1, a + m, a + m + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
  }
  material() {
    const surf = this.o.surface || 'asphalt', t = this.w.tex.get(surf), s = SURF[surf], m = new T.MeshStandardMaterial({ roughness: 1 }); const u = { tA: { value: t.a.texture }, tB: { value: t.b.texture }, uW: { value: this.width / 2 }, uL: { value: this.o.lines === false ? 0 : 1 }, uK: { value: this.o.curbs === false ? 0 : 1 }, uC1: { value: C(this.o.color || '#d8402c') }, uLen: { value: this.len } };
    m.onBeforeCompile = sh => { Object.assign(sh.uniforms, u); sh.vertexShader = 'varying vec3 vW;varying vec2 vR;' + '\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vR=uv;');
      sh.fragmentShader = `varying vec3 vW;varying vec2 vR;uniform sampler2D tA,tB;uniform float uW,uL,uK,uLen;uniform vec3 uC1;uniform mat3 normalMatrix;${MACRO}` + '\n' + sh.fragmentShader
        .replace('#include <map_fragment>', `vec2 q=vW.xz*${(1 / s.tile).toFixed(4)};vec4 tb=texture2D(tB,q);vec3 c=texture2D(tA,q).rgb;float ax=abs(vR.x),e=fwidth(vR.x)+.004,ey=fwidth(vR.y)+.004;float wear=mn(vW.xz*3.)*.5+mn(vW.xz*11.)*.5;c*=.8+.4*mn(vW.xz*.4);
float rub=exp(-pow((ax-1.15)/.45,2.))*(.35+.4*mn(vec2(vR.y*.06,floor(vR.x))))*uL;c*=1.-rub*.45;
float li=uL*(smoothstep(e,0.,abs(ax-(uW-.35))-.07)+smoothstep(e,0.,abs(vR.x)-.07)*smoothstep(-ey,ey,abs(mod(vR.y,6.)-3.)-1.5));c=mix(c,vec3(.86,.85,.80),clamp(li,0.,1.)*(.62+.38*wear));
float ro=tb.z;if(ax>uW){float k=smoothstep(-ey,ey,abs(mod(vR.y,3.)-1.5)-.75);vec3 cu=mix(uC1,vec3(.9),k)*(.8+.25*wear);c=mix(c,cu,uK);ro=mix(ro,.6,uK);}diffuseColor.rgb*=c;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=ro*(1.-.3*li);').replace('#include <normal_fragment_maps>', '{vec3 wn=normalize(vec3((tb.x*2.-1.),1.,(tb.y*2.-1.)));normal=normalize(normal+(normalMatrix*vec3(wn.x,0.,wn.z)));}'); };
    m.customProgramCacheKey = () => 'road' + s.tile; return m;
  }
  build() { this.group = new T.Mesh(this.mesh3(), this.material()); this.group.receiveShadow = true; this.group.userData.id = this.o.id; return this.group; }
  nearest(x, z, hint = -1) { const S = this.samples; let b = 0, m = 1e9; const chk = i => { const q = S[i], d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < m) { m = d; b = i; } }; if (hint >= 0) { const N = S.length - 1; for (let k = -14; k <= 14; k++) chk(((hint + k) % N + N) % N); } if (hint < 0 || m > 900) for (let i = 0; i < S.length; i++) chk(i); return { i: b, d: Math.sqrt(m) }; }
}
G.Road = Road;

/* ------------------------------------------------ screen: resolution, bloom, anti-aliasing */
G.RES = { '720p': 1280, '1080p': 1920, '1440p': 2560, '4K': 3840 };
class Screen {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.setPixelRatio(1); r.info.autoReset = false; this.canvas = canvas; this.res = '4K'; this.auto = true; this.drop = 0; this.ao = false; this.bloom = .35; this.w = this.h = 0; this.cssW = this.cssH = 1;
    this.max = Math.min(r.capabilities.maxTextureSize, r.getContext().getParameter(r.getContext().MAX_RENDERBUFFER_SIZE));
  }
  setup(scene, cam) { this.scene = scene; this.cam = cam; this.make(); }
  make() {
    this.comp && this.comp.dispose && this.comp.dispose(); if (this.rt) this.rt.dispose(); this.rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }); const c = this.comp = new T.EffectComposer(this.r, this.rt); c.setPixelRatio(1); this.rp = new T.RenderPass(this.scene, this.cam); c.addPass(this.rp);
    if (this.ao) { this.gt = new T.GTAOPass(this.scene, this.cam, 4, 4); this.gt.updateGtaoMaterial({ radius: .6, distanceExponent: 1.2, thickness: 1, scale: 1.15, samples: 12 }); c.addPass(this.gt); } else this.gt = null;
    this.bp = new T.UnrealBloomPass(new T.Vector2(4, 4), this.bloom, .42, 1.0); c.addPass(this.bp); this.op = new T.OutputPass(); c.addPass(this.op); this.w = 0; this.size();
  }
  setCam(c) { this.cam = c; this.rp.camera = c; if (this.gt) this.gt.camera = c; }
  target() { const L = ['4K', '1440p', '1080p', '720p'], i = Math.min(L.length - 1, L.indexOf(this.res) + (this.auto ? this.drop : 0)); return L[i]; }
  size(cw, ch) {
    if (cw) { this.cssW = cw; this.cssH = ch; } const long = Math.max(this.cssW, this.cssH), k = Math.min(G.RES[this.target()] / long, this.max / long); const w = Math.max(2, Math.round(this.cssW * k)), h = Math.max(2, Math.round(this.cssH * k));
    if (this.comp && (w !== this.w || h !== this.h)) { this.w = w; this.h = h; this.r.setSize(w, h, false); this.comp.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  }
  render(dt = .016) { this.r.info.reset(); this.bp.strength = this.bloom; this.bp.enabled = this.bloom > .01; this.comp.render(dt); if (this.after) this.after(dt); }
  /* keep it smooth: step the pixel count down when frames take too long */
  pace(ms) { if (!this.auto) return false; this.acc = (this.acc || 0) + ms; this.cnt = (this.cnt || 0) + 1; if (this.acc < 1400) return false; const a = this.acc / this.cnt; this.acc = this.cnt = 0; const m = 3 - ['4K', '1440p', '1080p', '720p'].indexOf(this.res); if (a > 30 && this.drop < m) { this.drop++; this.size(); return true; } return false; }
  shot(w, h, cam) {
    const o = [this.w, this.h, cam.aspect]; this.r.setSize(w, h, false); this.comp.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); const c0 = this.cam; this.setCam(cam); this.render();
    return new Promise((res, rej) => { this.canvas.toBlob(b => b ? res(b) : rej(new Error('The picture could not be saved')), 'image/png'); this.setCam(c0); this.w = 0; cam.aspect = o[2]; this.size(); this.cam.updateProjectionMatrix(); });
  }
}
G.Screen = Screen; G.Grass = Grass; G.Water = Water;
})();
