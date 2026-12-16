export type Side='player'|'enemy';
export interface Card{id:string;name:string;icon:string;cost:number;hp:number;dmg:number;speed:number;range:number;count:number;desc:string;rarity:string;color:string;kind?:'troop'|'spell'|'building';splash?:number;heal?:number;flying?:boolean;targetsBuildings?:boolean}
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
{id:'chuva',name:'Chuva de Flechas',icon:'☄',cost:3,hp:1,dmg:260,speed:0,range:0,count:0,desc:'Feitiço em área',rarity:'Raro',color:'#22c55e'},
{id:'piromante',name:'Piromante Rubra',icon:'♨',cost:4,hp:460,dmg:175,speed:7,range:22,count:1,desc:'Explosão em área',rarity:'Épico',color:'#fb7185',splash:12},
{id:'sentinela',name:'Sentinela de Cristal',icon:'◆',cost:4,hp:1500,dmg:110,speed:0,range:26,count:1,desc:'Torre defensiva temporária',rarity:'Raro',color:'#67e8f9',kind:'building'},
{id:'grifo',name:'Grifo Dourado',icon:'🦅',cost:5,hp:980,dmg:185,speed:12,range:5,count:1,desc:'Voa sobre o rio',rarity:'Lendário',color:'#facc15',flying:true},
{id:'esqueletos',name:'Guarda de Ossos',icon:'☠',cost:2,hp:180,dmg:65,speed:10,range:3.5,count:4,desc:'Quatro defensores baratos',rarity:'Comum',color:'#e2e8f0'},
{id:'curandeiro',name:'Clérigo da Aurora',icon:'✚',cost:4,hp:620,dmg:45,speed:7,range:18,count:1,desc:'Cura aliados próximos',rarity:'Raro',color:'#4ade80',heal:90},
{id:'ariete',name:'Aríete de Guerra',icon:'♜',cost:5,hp:1700,dmg:260,speed:8,range:4,count:1,desc:'Ignora tropas, mira torres',rarity:'Épico',color:'#b45309',targetsBuildings:true},
{id:'tempestade',name:'Tempestade Violeta',icon:'ϟ',cost:4,hp:1,dmg:340,speed:0,range:0,count:0,desc:'Raio pesado em área',rarity:'Épico',color:'#8b5cf6',kind:'spell'},
{id:'bencao',name:'Bênção do Eclipse',icon:'☾',cost:3,hp:1,dmg:0,speed:0,range:0,count:0,desc:'Cura aliados em área',rarity:'Raro',color:'#34d399',kind:'spell',heal:420},
];
export interface Unit{id:number;cardId:string;side:Side;x:number;y:number;hp:number;maxHp:number;dmg:number;speed:number;range:number;cool:number;icon:string;color:string;splash?:number;heal?:number;flying?:boolean;targetsBuildings?:boolean;ttl?:number}
export interface Tower{id:string;side:Side;kind:'king'|'side';x:number;y:number;hp:number;maxHp:number;cool:number}
export interface Battle{time:number;elixir:number;enemyElixir:number;units:Unit[];towers:Tower[];hand:string[];next:string;enemyHand:string[];over:boolean;winner:Side|'draw'|null;log:string;aiTimer:number;seq:number}
export interface Progress{trophies:number;xp:number;level:number;coins:number;wins:number;losses:number;cardLevels:Record<string,number>;deck:string[];gems:number;chests:number;streak:number;bestStreak:number;crowns:number}
export const defaultProgress=():Progress=>({trophies:0,xp:0,level:1,coins:300,wins:0,losses:0,cardLevels:Object.fromEntries(CARDS.map(c=>[c.id,1])),deck:CARDS.slice(0,8).map(c=>c.id),gems:25,chests:1,streak:0,bestStreak:0,crowns:0});
const tower=(id:string,side:Side,kind:'king'|'side',x:number,y:number):Tower=>({id,side,kind,x,y,hp:kind==='king'?3200:1900,maxHp:kind==='king'?3200:1900,cool:0});
export function createBattle(deck:string[]=CARDS.slice(0,8).map(c=>c.id)):Battle{
 const d=[...deck]; const hand=d.slice(0,4);
 return{time:180,elixir:5,enemyElixir:5,units:[],towers:[tower('ek','enemy','king',50,12),tower('el','enemy','side',22,30),tower('er','enemy','side',78,30),tower('pl','player','side',22,130),tower('pr','player','side',78,130),tower('pk','player','king',50,148)],hand,next:d[4],enemyHand:d.slice(0,4),over:false,winner:null,log:'Destrua as torres inimigas!',aiTimer:2.5,seq:1};
}
export const cardById=(id:string)=>CARDS.find(c=>c.id===id)!;
export function deploy(b:Battle,side:Side,cardId:string,x:number,y:number,level=1):boolean{
 const c=cardById(cardId); const pool=side==='player'?b.elixir:b.enemyElixir;
 if(b.over||pool<c.cost)return false;
 if(side==='player'){b.elixir-=c.cost}else{b.enemyElixir-=c.cost}
 if(c.count===0){ // spell area
   b.units.forEach(u=>{if(Math.hypot(u.x-x,u.y-y)<18){if(c.heal&&u.side===side)u.hp=Math.min(u.maxHp,u.hp+c.heal);else if(u.side!==side)u.hp-=c.dmg*(1+(level-1)*.1)}});
   b.towers.forEach(t=>{if(t.side!==side&&Math.hypot(t.x-x,t.y-y)<18)t.hp-=c.dmg*.45});
   b.log=`${c.name} caiu na arena!`;
 }else{
  for(let i=0;i<c.count;i++){const off=(i-(c.count-1)/2)*5;const hp=Math.round(c.hp*(1+(level-1)*.1));
   b.units.push({id:b.seq++,cardId,side,x:Math.max(4,Math.min(96,x+off)),y:Math.max(4,Math.min(156,y)),hp,maxHp:hp,dmg:Math.round(c.dmg*(1+(level-1)*.1)),speed:c.speed,range:c.range,cool:0,icon:c.icon,color:c.color,splash:c.splash,heal:c.heal,flying:c.flying,targetsBuildings:c.targetsBuildings,ttl:c.kind==='building'?35:undefined});}
  b.log=`${side==='player'?'Você':'Inimigo'} jogou ${c.name}`;
 }
 if(side==='player'){const idx=b.hand.indexOf(cardId);if(idx>=0){b.hand[idx]=b.next;const rest=CARDS.map(k=>k.id).filter(id=>!b.hand.includes(id));b.next=rest[Math.floor(Math.random()*rest.length)]||cardId;}}
 return true;
}
function crowns(b:Battle,side:Side){return b.towers.filter(t=>t.side!==side&&t.hp<=0).length}
export function tick(b:Battle,dt:number,levels:Record<string,number>={}):Battle{
 if(b.over)return b;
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
 for(const u of b.units){ if(u.hp<=0)continue; u.cool-=dt;
   const foes=b.units.filter(e=>e.side!==u.side&&e.hp>0);
   const towers=b.towers.filter(t=>t.side!==u.side&&t.hp>0);
   const targetUnit=foes.sort((a,z)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(z.x-u.x,z.y-u.y))[0];
   const targetTower=towers.sort((a,z)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(z.x-u.x,z.y-u.y))[0];
   const useUnit=!u.targetsBuildings&&targetUnit&&Math.hypot(targetUnit.x-u.x,targetUnit.y-u.y)<34;
   const tx=useUnit?targetUnit.x:targetTower?.x??50, ty=useUnit?targetUnit.y:targetTower?.y??80;
   const dist=Math.hypot(tx-u.x,ty-u.y);
   if(dist<=u.range+3){ if(u.cool<=0){u.cool=1; if(useUnit){targetUnit.hp-=u.dmg; if(u.splash)b.units.forEach(e=>{if(e.side!==u.side&&e!==targetUnit&&Math.hypot(e.x-targetUnit.x,e.y-targetUnit.y)<u.splash!)e.hp-=u.dmg*.6});} else if(targetTower)targetTower.hp-=u.dmg; if(u.heal)b.units.forEach(a=>{if(a.side===u.side&&a!==u&&Math.hypot(a.x-u.x,a.y-u.y)<20)a.hp=Math.min(a.maxHp,a.hp+u.heal!)});} }
   else { // bridge funnel
     let gx=tx,gy=ty; const crossing=(u.y-80)*(ty-80)<0;
     if(crossing&&!u.flying&&Math.abs(u.y-80)>4){gx=u.x<50?24:76;gy=80;}
     const d=Math.hypot(gx-u.x,gy-u.y)||1; u.x+=(gx-u.x)/d*u.speed*dt; u.y+=(gy-u.y)/d*u.speed*dt;
   }
 }
 // towers shoot
 for(const t of b.towers){if(t.hp<=0)continue;t.cool-=dt;const foe=b.units.filter(u=>u.side!==t.side&&u.hp>0&&Math.hypot(u.x-t.x,u.y-t.y)<30).sort((a,z)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(z.x-t.x,z.y-t.y))[0];
  if(foe&&t.cool<=0){t.cool=.9;foe.hp-=(t.kind==='king'?95:75);}}
 b.units.forEach(u=>{if(u.ttl!==undefined){u.ttl-=dt;if(u.ttl<=0)u.hp=0}}); b.units=b.units.filter(u=>u.hp>0);
 const ek=b.towers.find(t=>t.id==='ek')!,pk=b.towers.find(t=>t.id==='pk')!;
 if(ek.hp<=0||pk.hp<=0||b.time<=0){b.over=true;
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
