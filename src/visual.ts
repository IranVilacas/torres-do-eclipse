// Utilidades visuais puras (testáveis): sombreamento de cor, textura
// determinística do terreno e animações leves (tocha, asas, bandeira).
// Arte 100% original desenhada em código — nenhum asset de terceiros.

function clamp255(n:number){return Math.max(0,Math.min(255,Math.round(n)))}

/** Clareia (amt>0) ou escurece (amt<0) uma cor #rrggbb. amt em -1..1. */
export function shadeColor(hex:string,amt:number):string{
 const m=/^#?([0-9a-f]{6})$/i.exec(hex.trim()); if(!m)return hex;
 const n=parseInt(m[1],16); const r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 const t=amt<0?0:255,p=Math.abs(amt);
 const f=(c:number)=>clamp255(c+(t-c)*p).toString(16).padStart(2,'0');
 return `#${f(r)}${f(g)}${f(b)}`;
}

/** Mistura duas cores #rrggbb (t=0 -> a, t=1 -> b). */
export function mixColor(a:string,b:string,t:number):string{
 const pa=/^#?([0-9a-f]{6})$/i.exec(a.trim()),pb=/^#?([0-9a-f]{6})$/i.exec(b.trim());
 if(!pa||!pb)return a;
 const na=parseInt(pa[1],16),nb=parseInt(pb[1],16);
 const f=(sh:number)=>clamp255(((na>>sh)&255)+(((nb>>sh)&255)-((na>>sh)&255))*t).toString(16).padStart(2,'0');
 return `#${f(16)}${f(8)}${f(0)}`;
}

/** Pseudo-aleatório determinístico (mesma textura a cada render). */
export function seeded(seed:number){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}

export interface Speckle{x:number;y:number;r:number;light:boolean}
/** Pontos de textura da grama/pedra, estáveis entre renders (performance). */
export function groundSpeckles(count:number,w:number,h:number,seed=7):Speckle[]{
 const rnd=seeded(seed);const out:Speckle[]=[];
 for(let i=0;i<count;i++)out.push({x:rnd()*w,y:rnd()*h,r:.8+rnd()*2.2,light:rnd()>.5});
 return out;
}

/** Cintilação de tocha/fogo: 0..1, suave e limitada (sem piscar forte). */
export function flicker(t:number,seed=0):number{
 return .72+.28*Math.sin(t*11+seed)*Math.sin(t*5.3+seed*2);
}

/** Ângulo de batida de asa (graus), limitado para não deformar. */
export function wingAngle(phase:number):number{return Math.sin(phase*2.2)*16}

/** Ondulação de bandeira/capa (graus). */
export function waveAngle(t:number,seed=0):number{return Math.sin(t*3+seed)*7}

/** Escala pseudo-3D: unidades no topo da arena parecem menores (profundidade). */
export function depthScale(y:number):number{
 const p=Math.max(0,Math.min(1,y/160));return .82+p*.3;
}
