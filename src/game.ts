export type Side='player'|'enemy';
export type Rarity='Comum'|'Raro'|'Épico'|'Lendário';
export interface Card{id:string;name:string;icon:string;cost:number;hp:number;dmg:number;speed:number;range:number;count:number;desc:string;rarity:Rarity;color:string;kind?:'troop'|'spell'|'building';splash?:number;heal?:number;flying?:boolean;targetsBuildings?:boolean;shield?:number;slow?:number;slowDur?:number;stun?:number;poison?:number;poisonDur?:number;elixirGen?:number;spawns?:string;spawnEvery?:number;rebirth?:boolean}
export const CARDS:Card[]=[
{id:'lanceiro',name:'Lanceiro Solar',icon:'♞',cost:3,hp:620,dmg:95,speed:9,range:4,count:1,desc:'Equilibrado e rápido',rarity:'Comum',color:'#f59e0b'},
{id:'golem',name:'Golem de Basalto',icon:'♜',cost:6,hp:2600,dmg:210,speed:4.5,range:4,count:1,desc:'Tanque que mira torres',rarity:'Épico',color:'#78716c'},
{id:'arqueiras',name:'Arqueiras da Lua',icon:'♟',cost:3,hp:260,dmg:70,speed:8,range:22,count:2,desc:'Duas atiradoras',rarity:'Comum',color:'#38bdf8'},
{id:'cavaleiro',name:'Cavaleira Carmesim',icon:'♘',cost:4,hp:1100,dmg:160,speed:11,range:4,count:1,desc:'Investida veloz',rarity:'Raro',color:'#ef4444'},
{id:'mago',name:'Mago do Eclipse',icon:'♝',cost:5,hp:520,dmg:190,speed:7,range:24,count:1,desc:'Dano mágico à distância',rarity:'Épico',color:'#a855f7'},
{id:'lobos',name:'Lobos Cinzentos',icon:'♟',cost:4,hp:330,dmg:85,speed:13,range:3.5,count:3,desc:'Matilha veloz',rarity:'Raro',color:'#94a3b8'},
{id:'besta',name:'Besta de Guerra',icon:'♜',cost:4,hp:700,dmg:150,speed:6,range:28,count:1,desc:'Cerco de longo alcance',rarity:'Raro',color:'#84cc16'},
{id:'fada',name:'Fada Curandeira',icon:'✦',cost:4,hp:480,dmg:55,speed:8,range:20,count:1,desc:'Apoio luminoso',rarity:'Épico',color:'#f472b6'},
{id:'dragao',name:'Dragão Jovem',icon:'♞',cost:6,hp:1500,dmg:230,speed:8,range:18,count:1,desc:'Fogo sobre a arena',rarity:'Lendário',color:'#f97316'},
{id:'chuva',name:'Chuva de Flechas',icon:'☄',cost:3,hp:1,dmg:260,speed:0,range:0,count:0,desc:'Feitiço em área',rarity:'Raro',color:'#22c55e',kind:'spell'},
{id:'piromante',name:'Piromante Rubra',icon:'♨',cost:4,hp:460,dmg:175,speed:7,range:22,count:1,desc:'Explosão em área',rarity:'Épico',color:'#fb7185',splash:12},
{id:'sentinela',name:'Sentinela de Cristal',icon:'◆',cost:4,hp:1500,dmg:110,speed:0,range:26,count:1,desc:'Torre defensiva temporária',rarity:'Raro',color:'#67e8f9',kind:'building'},
{id:'grifo',name:'Grifo Dourado',icon:'🦅',cost:5,hp:980,dmg:185,speed:12,range:5,count:1,desc:'Voa sobre o rio',rarity:'Lendário',color:'#facc15',flying:true},
{id:'esqueletos',name:'Guarda de Ossos',icon:'☠',cost:2,hp:180,dmg:65,speed:10,range:3.5,count:4,desc:'Quatro defensores baratos',rarity:'Comum',color:'#e2e8f0'},
{id:'curandeiro',name:'Clérigo da Aurora',icon:'✚',cost:4,hp:620,dmg:45,speed:7,range:18,count:1,desc:'Cura aliados próximos',rarity:'Raro',color:'#4ade80',heal:90},
{id:'ariete',name:'Aríete de Guerra',icon:'♜',cost:5,hp:1700,dmg:260,speed:8,range:4,count:1,desc:'Ignora tropas, mira torres',rarity:'Épico',color:'#b45309',targetsBuildings:true},
{id:'tempestade',name:'Tempestade Violeta',icon:'ϟ',cost:4,hp:1,dmg:340,speed:0,range:0,count:0,desc:'Raio pesado em área',rarity:'Épico',color:'#8b5cf6',kind:'spell'},
{id:'bencao',name:'Bênção do Eclipse',icon:'☾',cost:3,hp:1,dmg:0,speed:0,range:0,count:0,desc:'Cura aliados em área',rarity:'Raro',color:'#34d399',kind:'spell',heal:420},
// --- Expansão: coleção completa (43 cartas) ---
{id:'escudeiros',name:'Escudeiros do Porto',icon:'⛨',cost:2,hp:420,dmg:55,speed:7,range:3.5,count:2,desc:'Escudo absorve o primeiro impacto',rarity:'Comum',color:'#0ea5e9',shield:160},
{id:'fundibularios',name:'Fundibulários da Névoa',icon:'◎',cost:2,hp:200,dmg:62,speed:8,range:24,count:2,desc:'Pedras baratas de longe',rarity:'Comum',color:'#a3a380'},
{id:'morcegos',name:'Morcegos do Crepúsculo',icon:'🦇',cost:3,hp:240,dmg:72,speed:13,range:3.5,count:3,desc:'Enxame voador veloz',rarity:'Comum',color:'#7c3aed',flying:true},
{id:'recrutas',name:'Recrutas da Aurora',icon:'♟',cost:3,hp:380,dmg:78,speed:8,range:3.5,count:3,desc:'Trio equilibrado e barato',rarity:'Comum',color:'#fbbf24'},
{id:'piqueiras',name:'Piqueiras do Vale',icon:'⚔',cost:3,hp:520,dmg:92,speed:7,range:7,count:2,desc:'Lanças de alcance médio',rarity:'Comum',color:'#65a30d'},
{id:'sapadores',name:'Sapadores do Brejo',icon:'✸',cost:2,hp:300,dmg:125,speed:12,range:3.5,count:2,desc:'Correm direto para as torres',rarity:'Comum',color:'#ca8a04',targetsBuildings:true},
{id:'ginetes',name:'Ginetes da Maré',icon:'♘',cost:5,hp:850,dmg:132,speed:11,range:4,count:2,desc:'Dupla montada de impacto',rarity:'Raro',color:'#0891b2'},
{id:'oraculo',name:'Oráculo das Cinzas',icon:'☽',cost:5,hp:560,dmg:122,speed:7,range:23,count:2,desc:'Cinzas que queimam em área',rarity:'Raro',color:'#f97316',splash:10},
{id:'balista',name:'Balista do Penhasco',icon:'➶',cost:5,hp:1300,dmg:185,speed:0,range:32,count:1,desc:'Construção de cerco defensivo',rarity:'Raro',color:'#92400e',kind:'building'},
{id:'forja',name:'Forja de Elixir',icon:'⚗',cost:5,hp:1100,dmg:0,speed:0,range:0,count:1,desc:'Gera 1 de elixir a cada 7s',rarity:'Raro',color:'#d946ef',kind:'building',elixirGen:7},
{id:'monge',name:'Monge do Vento',icon:'☯',cost:4,hp:700,dmg:92,speed:9,range:5,count:1,desc:'Golpes que desaceleram',rarity:'Raro',color:'#2dd4bf',slow:.45,slowDur:2.5},
{id:'pantera',name:'Pantera Umbral',icon:'🐾',cost:4,hp:650,dmg:215,speed:14,range:3.5,count:1,desc:'Salto que atordoa o alvo',rarity:'Raro',color:'#581c87',stun:.6},
{id:'guardiao',name:'Guardião de Bronze',icon:'♜',cost:5,hp:1900,dmg:112,speed:5,range:4,count:1,desc:'Muralha viva com escudo',rarity:'Raro',color:'#b45309',shield:650},
{id:'invocadora',name:'Invocadora de Ecos',icon:'♝',cost:6,hp:720,dmg:102,speed:7,range:22,count:1,desc:'Invoca um eco a cada 4s',rarity:'Épico',color:'#818cf8',spawns:'esqueletos',spawnEvery:4},
{id:'colosso',name:'Colosso de Gelo',icon:'❄',cost:7,hp:3400,dmg:242,speed:4,range:4.5,count:1,desc:'Tanque que congela o avanço',rarity:'Épico',color:'#7dd3fc',slow:.5,slowDur:3},
{id:'geada',name:'Geada Eterna',icon:'❅',cost:4,hp:1,dmg:125,speed:0,range:0,count:0,desc:'Congela e atordoa em área',rarity:'Épico',color:'#bae6fd',kind:'spell',stun:2,slow:.5,slowDur:2},
{id:'nevoa',name:'Névoa Venenosa',icon:'☣',cost:4,hp:1,dmg:45,speed:0,range:0,count:0,desc:'Veneno contínuo em área',rarity:'Épico',color:'#84cc16',kind:'spell',poison:72,poisonDur:5},
{id:'artilharia',name:'Artilharia Arcana',icon:'✹',cost:6,hp:1150,dmg:262,speed:0,range:30,count:1,desc:'Torre de dano explosivo',rarity:'Épico',color:'#c084fc',kind:'building',splash:12},
{id:'ceifadora',name:'Ceifadora Carmesim',icon:'☠',cost:5,hp:1420,dmg:172,speed:9,range:4.5,count:1,desc:'Gira e atinge todos ao redor',rarity:'Épico',color:'#be123c',splash:10},
{id:'imperatriz',name:'Imperatriz do Eclipse',icon:'♛',cost:8,hp:1850,dmg:302,speed:7,range:24,count:1,desc:'Magia soberana em área',rarity:'Lendário',color:'#facc15',splash:14},
{id:'fenix',name:'Fênix Renascida',icon:'🔥',cost:7,hp:1320,dmg:242,speed:10,range:16,count:1,desc:'Renasce uma vez das cinzas',rarity:'Lendário',color:'#fb923c',flying:true,splash:10,rebirth:true},
{id:'leviata',name:'Leviatã das Profundezas',icon:'🐙',cost:8,hp:3850,dmg:282,speed:4.5,range:5,count:1,desc:'Monstro que esmaga torres',rarity:'Lendário',color:'#155e75',targetsBuildings:true,splash:9},
{id:'sombra',name:'Sombra Real',icon:'♞',cost:5,hp:820,dmg:345,speed:15,range:3.5,count:1,desc:'Assassina que atordoa',rarity:'Lendário',color:'#111827',stun:1},
{id:'serafim',name:'Serafim da Aurora',icon:'🪽',cost:7,hp:1620,dmg:202,speed:9,range:20,count:1,desc:'Voa, ataca e cura aliados',rarity:'Lendário',color:'#fde68a',flying:true,heal:125},
{id:'meteoro',name:'Meteoro do Juízo',icon:'☄',cost:7,hp:1,dmg:660,speed:0,range:0,count:0,desc:'Impacto devastador em área',rarity:'Lendário',color:'#ef4444',kind:'spell'},
];
export const RARITIES:Rarity[]=['Comum','Raro','Épico','Lendário'];
export const rarityColor=(r:string)=>r==='Lendário'?'#facc15':r==='Épico'?'#c084fc':r==='Raro'?'#38bdf8':'#94a3b8';
export const cardsByRarity=(r:Rarity)=>CARDS.filter(c=>c.rarity===r);
export const deckAverageCost=(deck:string[])=>deck.length?Math.round(deck.reduce((a,id)=>a+(CARDS.find(c=>c.id===id)?.cost||0),0)/deck.length*10)/10:0;
export function abilityTags(c:Card):string[]{const t:string[]=[];if(c.kind==='spell')t.push('Feitiço');if(c.kind==='building')t.push('Construção');if(c.flying)t.push('Voador');if(c.splash)t.push('Dano em área');if(c.heal)t.push('Cura');if(c.shield)t.push('Escudo');if(c.slow)t.push('Lentidão');if(c.stun)t.push('Atordoa');if(c.poison)t.push('Veneno');if(c.elixirGen)t.push('Gera elixir');if(c.spawns)t.push('Invoca');if(c.rebirth)t.push('Renasce');if(c.targetsBuildings)t.push('Mira torres');if(c.count>1)t.push(`x${c.count}`);return t}
export interface Unit{id:number;cardId:string;side:Side;x:number;y:number;hp:number;maxHp:number;dmg:number;speed:number;range:number;cool:number;icon:string;color:string;splash?:number;heal?:number;flying?:boolean;targetsBuildings?:boolean;ttl?:number;shield?:number;slowT?:number;slowFactor?:number;stunT?:number;poisonT?:number;poisonDps?:number;slow?:number;slowDur?:number;stun?:number;poison?:number;poisonDur?:number;elixirGen?:number;genT?:number;spawns?:string;spawnEvery?:number;spawnT?:number;rebirth?:boolean;level?:number}
export function damageUnit(u:Unit,amount:number){let rest=amount;if(u.shield&&u.shield>0){const absorbed=Math.min(u.shield,rest);u.shield-=absorbed;rest-=absorbed}u.hp-=rest}
function applyEffects(u:Unit,c:Card){if(c.slow){u.slowT=Math.max(u.slowT||0,c.slowDur||2);u.slowFactor=c.slow}if(c.stun)u.stunT=Math.max(u.stunT||0,c.stun);if(c.poison){u.poisonT=Math.max(u.poisonT||0,c.poisonDur||4);u.poisonDps=c.poison}}
function spawnUnit(b:Battle,side:Side,c:Card,x:number,y:number,level=1):Unit{const hp=Math.round(c.hp*(1+(level-1)*.1));const u:Unit={id:b.seq++,cardId:c.id,side,x:Math.max(4,Math.min(96,x)),y:Math.max(4,Math.min(156,y)),hp,maxHp:hp,dmg:Math.round(c.dmg*(1+(level-1)*.1)),speed:c.speed,range:c.range,cool:0,icon:c.icon,color:c.color,splash:c.splash,heal:c.heal,flying:c.flying,targetsBuildings:c.targetsBuildings,ttl:c.kind==='building'?40:undefined,shield:c.shield?Math.round(c.shield*(1+(level-1)*.1)):undefined,slow:c.slow,slowDur:c.slowDur,stun:c.stun,poison:c.poison,poisonDur:c.poisonDur,elixirGen:c.elixirGen,genT:c.elixirGen,spawns:c.spawns,spawnEvery:c.spawnEvery,spawnT:c.spawnEvery,rebirth:c.rebirth,level};b.units.push(u);return u}
export interface Tower{id:string;side:Side;kind:'king'|'side';x:number;y:number;hp:number;maxHp:number;cool:number}
export interface Fx{id:number;kind:'burst'|'ring'|'text'|'projectile'|'deploy'|'explosion'|'heal';x:number;y:number;tx?:number;ty?:number;t:number;ttl:number;color:string;text?:string;icon?:string;size?:number}
export const SPELL_RADIUS=18;
export function addFx(b:Battle,fx:Omit<Fx,'id'|'t'>){b.fx.push({id:b.seq++,t:0,...fx});if(b.fx.length>90)b.fx.splice(0,b.fx.length-90)}
export interface Battle{time:number;elapsed:number;fx:Fx[];overtime:boolean;shake:number;elixir:number;enemyElixir:number;units:Unit[];towers:Tower[];hand:string[];next:string;queue:string[];deck:string[];enemyHand:string[];over:boolean;winner:Side|'draw'|null;log:string;aiTimer:number;seq:number}
export function sanitizeDeck(deck?:string[]):string[]{const valid=[...new Set((deck||[]).filter(id=>CARDS.some(c=>c.id===id)))];for(const c of CARDS){if(valid.length>=8)break;if(!valid.includes(c.id))valid.push(c.id)}return valid.slice(0,8)}
export interface Progress{trophies:number;xp:number;level:number;coins:number;wins:number;losses:number;cardLevels:Record<string,number>;deck:string[];gems:number;chests:number;streak:number;bestStreak:number;crowns:number}
export const defaultProgress=():Progress=>({trophies:0,xp:0,level:1,coins:300,wins:0,losses:0,cardLevels:Object.fromEntries(CARDS.map(c=>[c.id,1])),deck:CARDS.slice(0,8).map(c=>c.id),gems:25,chests:1,streak:0,bestStreak:0,crowns:0});
const tower=(id:string,side:Side,kind:'king'|'side',x:number,y:number):Tower=>({id,side,kind,x,y,hp:kind==='king'?3200:1900,maxHp:kind==='king'?3200:1900,cool:0});
export function createBattle(deck?:string[]):Battle{
 const d=sanitizeDeck(deck); const hand=d.slice(0,4); const queue=d.slice(4);
 return{time:180,elapsed:0,fx:[],overtime:false,shake:0,elixir:5,enemyElixir:5,units:[],towers:[tower('ek','enemy','king',50,12),tower('el','enemy','side',22,30),tower('er','enemy','side',78,30),tower('pl','player','side',22,130),tower('pr','player','side',78,130),tower('pk','player','king',50,148)],hand,next:queue[0],queue,deck:d,enemyHand:d.slice(0,4),over:false,winner:null,log:'Destrua as torres inimigas!',aiTimer:2.5,seq:1};
}
export const cardById=(id:string)=>CARDS.find(c=>c.id===id)!;
export function deploy(b:Battle,side:Side,cardId:string,x:number,y:number,level=1):boolean{
 const c=cardById(cardId); const pool=side==='player'?b.elixir:b.enemyElixir;
 if(b.over||pool<c.cost)return false;
 if(side==='player'){b.elixir-=c.cost}else{b.enemyElixir-=c.cost}
 addFx(b,{kind:c.count===0?'ring':'deploy',x,y,ttl:c.count===0?.75:.55,color:c.color,icon:c.icon,size:c.count===0?SPELL_RADIUS:10});
 addFx(b,{kind:'text',x,y:y-7,ttl:.9,color:c.color,text:c.name});
 if(c.count===0){ // spell area
   b.units.forEach(u=>{if(Math.hypot(u.x-x,u.y-y)<SPELL_RADIUS){if(c.heal&&u.side===side)u.hp=Math.min(u.maxHp,u.hp+c.heal);else if(u.side!==side){damageUnit(u,c.dmg*(1+(level-1)*.1));applyEffects(u,c)}}});
   b.towers.forEach(t=>{if(t.side!==side&&Math.hypot(t.x-x,t.y-y)<SPELL_RADIUS)t.hp-=c.dmg*.45});
   b.log=`${c.name} caiu na arena!`;
 }else{
  for(let i=0;i<c.count;i++){const off=(i-(c.count-1)/2)*5;spawnUnit(b,side,c,x+off,y,level);}
  b.log=`${side==='player'?'Você':'Inimigo'} jogou ${c.name}`;
 }
 if(side==='player'){const idx=b.hand.indexOf(cardId);if(idx>=0){const incoming=b.queue.shift()||cardId;b.hand[idx]=incoming;b.queue.push(cardId);b.next=b.queue[0];}}
 return true;
}
export function deployMinY(b:Battle,x:number):number{const laneTower=x<50?'el':'er';const t=b.towers.find(t=>t.id===laneTower);return t&&t.hp<=0?50:84}
export function canDeployAt(b:Battle,cardId:string,x:number,y:number):boolean{const c=cardById(cardId);if(c.count===0)return true;return y>=deployMinY(b,x)}
function crowns(b:Battle,side:Side){return b.towers.filter(t=>t.side!==side&&t.hp<=0).length}
export function tick(b:Battle,dt:number,levels:Record<string,number>={}):Battle{
 if(b.over)return b;
 const towerHpBefore=new Map(b.towers.map(t=>[t.id,t.hp]));
 b.elapsed+=dt;b.shake=Math.max(0,b.shake-dt*2);b.fx.forEach(f=>f.t+=dt);b.fx=b.fx.filter(f=>f.t<f.ttl);
 b.time=Math.max(0,b.time-dt); const rate=b.time<60?dt/1.4:dt/2.8;
 b.elixir=Math.min(10,b.elixir+rate); b.enemyElixir=Math.min(10,b.enemyElixir+rate);
 // AI
 b.aiTimer-=dt;
 if(b.aiTimer<=0){b.aiTimer=2+Math.random()*2.5;
   const affordable=CARDS.filter(c=>c.cost<=b.enemyElixir);
   if(affordable.length){const c=affordable[Math.floor(Math.random()*affordable.length)];
     const threat=b.units.filter(u=>u.side==='player').sort((a,z)=>a.y-z.y)[0];
     const x=threat?threat.x:20+Math.random()*60; const y=c.count===0?(threat?threat.y:110):38+Math.random()*28;
     deploy(b,'enemy',c.id,x,y,1);}}
 // units
 for(const u of [...b.units]){ if(u.hp<=0)continue; u.cool-=dt;
   if(u.poisonT&&u.poisonT>0){u.poisonT-=dt;u.hp-=(u.poisonDps||0)*dt;if(u.hp<=0)continue}
   if(u.slowT&&u.slowT>0)u.slowT-=dt;
   if(u.elixirGen){u.genT=(u.genT??u.elixirGen)-dt;if(u.genT<=0){u.genT=u.elixirGen;if(u.side==='player')b.elixir=Math.min(10,b.elixir+1);else b.enemyElixir=Math.min(10,b.enemyElixir+1)}}
   if(u.spawns&&u.spawnEvery){u.spawnT=(u.spawnT??u.spawnEvery)-dt;if(u.spawnT<=0){u.spawnT=u.spawnEvery;const sc=CARDS.find(c=>c.id===u.spawns);if(sc)spawnUnit(b,u.side,sc,u.x+(Math.random()*6-3),u.y+(u.side==='player'?-4:4),u.level||1)}}
   if(u.stunT&&u.stunT>0){u.stunT-=dt;continue}
   const foes=b.units.filter(e=>e.side!==u.side&&e.hp>0);
   const towers=b.towers.filter(t=>t.side!==u.side&&t.hp>0);
   const targetUnit=foes.sort((a,z)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(z.x-u.x,z.y-u.y))[0];
   const targetTower=towers.sort((a,z)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(z.x-u.x,z.y-u.y))[0];
   const useUnit=!u.targetsBuildings&&targetUnit&&Math.hypot(targetUnit.x-u.x,targetUnit.y-u.y)<34;
   const tx=useUnit?targetUnit.x:targetTower?.x??50, ty=useUnit?targetUnit.y:targetTower?.y??80;
   const dist=Math.hypot(tx-u.x,ty-u.y);
   if(dist<=u.range+3){ if(u.cool<=0){u.cool=1; const src=CARDS.find(c=>c.id===u.cardId); if(u.range>10)addFx(b,{kind:'projectile',x:u.x,y:u.y-3,tx:tx,ty:ty-3,ttl:.32,color:u.color,icon:u.heal?'✚':'•',size:3});else addFx(b,{kind:'burst',x:tx,y:ty-3,ttl:.35,color:u.color,size:5}); addFx(b,{kind:'text',x:tx,y:ty-8,ttl:.65,color:u.side==='player'?'#fde68a':'#fecaca',text:'-'+u.dmg}); if(useUnit){damageUnit(targetUnit,u.dmg);if(src)applyEffects(targetUnit,src); if(u.splash)b.units.forEach(e=>{if(e.side!==u.side&&e!==targetUnit&&Math.hypot(e.x-targetUnit.x,e.y-targetUnit.y)<u.splash!){damageUnit(e,u.dmg*.6);if(src)applyEffects(e,src)}});} else if(targetTower)targetTower.hp-=u.dmg; if(u.heal)b.units.forEach(a=>{if(a.side===u.side&&a!==u&&Math.hypot(a.x-u.x,a.y-u.y)<20)a.hp=Math.min(a.maxHp,a.hp+u.heal!);addFx(b,{kind:'heal',x:a.x,y:a.y-4,ttl:.6,color:'#4ade80',text:'+'+u.heal})});} }
   else { // bridge funnel
     let gx=tx,gy=ty; const crossing=(u.y-80)*(ty-80)<0;
     if(crossing&&!u.flying&&Math.abs(u.y-80)>4){gx=u.x<50?24:76;gy=80;}
     const d=Math.hypot(gx-u.x,gy-u.y)||1; const spd=u.speed*((u.slowT&&u.slowT>0)?(u.slowFactor||.5):1); u.x+=(gx-u.x)/d*spd*dt; u.y+=(gy-u.y)/d*spd*dt;
   }
 }
 // towers shoot
 for(const t of b.towers){if(t.hp<=0)continue;if(t.kind==='king'&&t.hp>=t.maxHp&&b.towers.every(o=>o.side!==t.side||o.kind!=='side'||o.hp>0))continue;t.cool-=dt;const foe=b.units.filter(u=>u.side!==t.side&&u.hp>0&&Math.hypot(u.x-t.x,u.y-t.y)<30).sort((a,z)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(z.x-t.x,z.y-t.y))[0];
  if(foe&&t.cool<=0){t.cool=.9;addFx(b,{kind:'projectile',x:t.x,y:t.y-6,tx:foe.x,ty:foe.y-3,ttl:.3,color:t.side==='player'?'#93c5fd':'#fca5a5',icon:'•',size:3});damageUnit(foe,t.kind==='king'?95:75);}}
 b.units.forEach(u=>{if(u.ttl!==undefined){u.ttl-=dt;if(u.ttl<=0)u.hp=0}
   if(u.hp<=0&&u.rebirth){u.rebirth=false;u.hp=Math.round(u.maxHp*.45);u.poisonT=0;u.stunT=0;u.slowT=0;b.log='A Fênix renasceu das cinzas!'}});
 b.units.forEach(u=>{if(u.hp<=0)addFx(b,{kind:'burst',x:u.x,y:u.y-3,ttl:.5,color:u.color,icon:u.icon,size:7})});
 b.units=b.units.filter(u=>u.hp>0);
 b.towers.forEach(t=>{if((towerHpBefore.get(t.id)||0)>0&&t.hp<=0){addFx(b,{kind:'explosion',x:t.x,y:t.y,ttl:1.1,color:t.side==='player'?'#60a5fa':'#f87171',size:18});addFx(b,{kind:'text',x:t.x,y:t.y-12,ttl:1.4,color:'#facc15',text:t.kind==='king'?'REI CAIU!':'TORRE DESTRUÍDA! 👑'});b.shake=1;b.log=t.kind==='king'?'O Rei caiu!':'Torre destruída! 👑'}});
 const ek=b.towers.find(t=>t.id==='ek')!,pk=b.towers.find(t=>t.id==='pk')!;
 if(b.time<=0&&ek.hp>0&&pk.hp>0&&!b.overtime&&crowns(b,'player')===crowns(b,'enemy')){b.overtime=true;b.time=60;b.log='PRORROGAÇÃO! Próxima torre vence!';addFx(b,{kind:'text',x:50,y:72,ttl:1.8,color:'#facc15',text:'⚡ PRORROGAÇÃO ⚡'})}
 if(ek.hp<=0||pk.hp<=0||b.time<=0||(b.overtime&&crowns(b,'player')!==crowns(b,'enemy'))){b.over=true;
   if(ek.hp<=0)b.winner='player';else if(pk.hp<=0)b.winner='enemy';
   else{const pc=crowns(b,'player'),ec=crowns(b,'enemy');b.winner=pc>ec?'player':ec>pc?'enemy':'draw';}
   b.log=b.winner==='player'?'Vitória!':b.winner==='enemy'?'Derrota':'Empate';}
 return b;
}
export function reward(p:Progress,winner:Side|'draw'|null):Progress{
 const n={...p,cardLevels:{...p.cardLevels}};
 if(winner==='player'){n.wins++;n.trophies+=30;n.coins+=120;n.xp+=40;n.streak=(n.streak||0)+1;n.bestStreak=Math.max(n.bestStreak||0,n.streak);n.crowns=(n.crowns||0)+1;if(n.wins%3===0)n.chests=(n.chests||0)+1}
 else if(winner==='enemy'){n.losses++;n.trophies=Math.max(0,n.trophies-18);n.coins+=35;n.xp+=15;n.streak=0}
 else{n.coins+=60;n.xp+=20}
 while(n.xp>=n.level*100){n.xp-=n.level*100;n.level++}
 return n;
}
export const arenaName=(t:number)=>t<300?'Arena do Amanhecer':t<800?'Vale das Pontes':t<1500?'Fortaleza Carmesim':'Trono do Eclipse';

export const ARENAS=[{name:'Arena do Amanhecer',min:0,color:'#166534',accent:'#facc15'},{name:'Vale das Pontes',min:300,color:'#155e75',accent:'#38bdf8'},{name:'Fortaleza Carmesim',min:800,color:'#7f1d1d',accent:'#f87171'},{name:'Jardim da Lua',min:1200,color:'#365314',accent:'#a3e635'},{name:'Trono do Eclipse',min:1500,color:'#312e81',accent:'#c084fc'},{name:'Cume Celestial',min:2200,color:'#0c4a6e',accent:'#fde68a'}];
export const arenaFor=(t:number)=>[...ARENAS].reverse().find(a=>t>=a.min)||ARENAS[0];
export function openChest(p:Progress):Progress{if(!p.chests)return p;const n={...p,chests:p.chests-1,coins:p.coins+150+Math.floor(Math.random()*150),gems:(p.gems||0)+5};return n}
export function toggleDeck(p:Progress,id:string):Progress{const deck=p.deck?.length?p.deck:CARDS.slice(0,8).map(c=>c.id);if(deck.includes(id)){if(deck.length<=8)return p;return{...p,deck:deck.filter(d=>d!==id)}}if(deck.length>=8)return{...p,deck:[...deck.slice(1),id]};return{...p,deck:[...deck,id]}}
export const EMOTES=['Boa jogada!','Uau!','Obrigado!','Boa sorte!','😎','👑'];
export type Archetype='knight'|'mage'|'archer'|'dragon'|'beast'|'undead'|'building'|'spell'|'royal'|'healer'|'siege';
export function cardArchetype(c:Card):Archetype{
 if(c.kind==='spell')return'spell'; if(c.kind==='building')return'building';
 if(['dragao','fenix','grifo','morcegos','serafim','leviata'].includes(c.id))return'dragon';
 if(['mago','piromante','oraculo','invocadora','imperatriz','ceifadora'].includes(c.id))return c.id==='imperatriz'?'royal':'mage';
 if(['arqueiras','fundibularios','besta','balista'].includes(c.id))return'archer';
 if(['esqueletos','sombra'].includes(c.id))return'undead';
 if(['fada','curandeiro','monge'].includes(c.id))return'healer';
 if(['ariete','sapadores','golem','colosso','guardiao'].includes(c.id))return'siege';
 if(['lobos','pantera'].includes(c.id))return'beast';
 return'knight';
}
