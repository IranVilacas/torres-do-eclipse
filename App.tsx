import React,{useEffect,useRef,useState} from 'react';
import {View,Text,Pressable,StyleSheet,ScrollView,LayoutChangeEvent,TextInput} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StatusBar} from 'expo-status-bar';
import {CARDS,cardById,createBattle,deploy,tick,reward,defaultProgress,arenaName,arenaFor,openChest,toggleDeck,EMOTES,Battle,Progress,Unit,Tower,RARITIES,rarityColor,deckAverageCost,abilityTags,sanitizeDeck,cardArchetype,canDeployAt,deployMinY,SPELL_RADIUS,Card} from './src/game';
import {createRoom,validRoomCode,onlineConfigured,connectRoom} from './src/online';

/* Personagens medievais originais desenhados em código (sem assets de terceiros) */
function Character({card,side,size=34,phase=0}:{card:Card;side:'player'|'enemy';size?:number;phase?:number}){
 const a=cardArchetype(card);const main=card.color;const team=side==='player'?'#2563eb':'#dc2626';
 const bob=Math.sin(phase)*1.6;const flap=Math.sin(phase*2.2)*14;
 const skin='#f2c79b';
 return(<View style={{width:size,height:size*1.12,alignItems:'center',justifyContent:'flex-end'}}>
  <View style={{position:'absolute',bottom:0,width:size*.78,height:size*.16,borderRadius:99,backgroundColor:'rgba(0,0,0,.35)'}}/>
  <View style={{transform:[{translateY:bob}],alignItems:'center'}}>
  {a==='dragon'&&(<View style={{alignItems:'center'}}>
    <View style={{position:'absolute',left:-size*.42,top:size*.18,width:size*.5,height:size*.34,backgroundColor:main,borderTopLeftRadius:size*.4,borderBottomRightRadius:size*.3,opacity:.92,transform:[{rotate:`${-18-flap}deg`}]}}/>
    <View style={{position:'absolute',right:-size*.42,top:size*.18,width:size*.5,height:size*.34,backgroundColor:main,borderTopRightRadius:size*.4,borderBottomLeftRadius:size*.3,opacity:.92,transform:[{rotate:`${18+flap}deg`}]}}/>
    <View style={{flexDirection:'row',gap:size*.28}}><View style={horn(size)}/><View style={horn(size)}/></View>
    <View style={{width:size*.62,height:size*.55,borderRadius:size*.3,backgroundColor:main,borderWidth:2,borderColor:'#7c2d12',alignItems:'center',justifyContent:'center'}}>
      <Text style={{fontSize:size*.3}}>👁</Text><View style={{width:size*.34,height:size*.16,backgroundColor:'#ffedd5',borderRadius:99,alignItems:'center'}}><Text style={{fontSize:size*.14,lineHeight:size*.16}}>▼▼</Text></View></View>
    <View style={{width:size*.44,height:size*.3,backgroundColor:'#ffedd5',borderBottomLeftRadius:size*.2,borderBottomRightRadius:size*.2,borderWidth:2,borderColor:main}}/>
  </View>)}
  {a==='mage'||a==='royal'||a==='healer'?(<View style={{alignItems:'center'}}>
    {a==='royal'?<Text style={{fontSize:size*.34,lineHeight:size*.36}}>👑</Text>:
    <View style={{alignItems:'center'}}><View style={{width:0,height:0,borderLeftWidth:size*.24,borderRightWidth:size*.24,borderBottomWidth:size*.5,borderLeftColor:'transparent',borderRightColor:'transparent',borderBottomColor:main,transform:[{rotate:'-8deg'}]}}/>
    <View style={{width:size*.62,height:size*.11,borderRadius:99,backgroundColor:main,marginTop:-2}}/></View>}
    <View style={{width:size*.42,height:size*.42,borderRadius:99,backgroundColor:skin,borderWidth:2,borderColor:'#92400e',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:size*.2}}>•‿•</Text></View>
    <View style={{width:size*.58,height:size*.42,backgroundColor:main,borderTopLeftRadius:size*.28,borderTopRightRadius:size*.28,borderBottomLeftRadius:4,borderBottomRightRadius:4,borderWidth:2,borderColor:team,alignItems:'center'}}><Text style={{fontSize:size*.22,color:'#fff'}}>{a==='healer'?'✚':'✦'}</Text></View>
    <View style={{position:'absolute',right:-size*.18,top:size*.42,width:3,height:size*.72,backgroundColor:'#92400e',borderRadius:2,transform:[{rotate:'12deg'}]}}/>
    <View style={{position:'absolute',right:-size*.27,top:size*.34,width:size*.2,height:size*.2,borderRadius:99,backgroundColor:'#facc15',borderWidth:2,borderColor:'#fff'}}/>
  </View>):null}
  {a==='archer'&&(<View style={{alignItems:'center'}}>
    <View style={{width:size*.55,height:size*.55,borderRadius:99,backgroundColor:main,alignItems:'center',justifyContent:'center',borderWidth:2,borderColor:team}}>
      <View style={{width:size*.4,height:size*.4,borderRadius:99,backgroundColor:skin,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:size*.18}}>•‿•</Text></View></View>
    <View style={{width:size*.5,height:size*.4,backgroundColor:'#365314',borderTopLeftRadius:size*.24,borderTopRightRadius:size*.24,borderWidth:2,borderColor:team}}/>
    <View style={{position:'absolute',right:-size*.3,top:size*.22,width:size*.42,height:size*.72,borderWidth:3,borderColor:'#92400e',borderLeftWidth:0,borderTopRightRadius:99,borderBottomRightRadius:99}}/>
    <View style={{position:'absolute',right:-size*.05,top:size*.55,width:size*.5,height:2,backgroundColor:'#e2e8f0',transform:[{rotate:'-18deg'}]}}/>
  </View>)}
  {(a==='knight'||a==='undead'||a==='siege')&&(<View style={{alignItems:'center'}}>
    <View style={{width:size*.14,height:size*.3,backgroundColor:team,borderTopLeftRadius:99,borderTopRightRadius:99}}/>
    <View style={{width:size*.56,height:size*.52,backgroundColor:a==='undead'?'#e2e8f0':'#cbd5e1',borderTopLeftRadius:size*.28,borderTopRightRadius:size*.28,borderWidth:2,borderColor:'#475569',alignItems:'center',justifyContent:'center'}}>
      <View style={{width:size*.36,height:4,backgroundColor:'#111827',borderRadius:2}}/><View style={{width:4,height:size*.2,backgroundColor:'#64748b'}}/></View>
    <View style={{width:size*.62,height:size*.42,backgroundColor:main,borderTopLeftRadius:size*.2,borderTopRightRadius:size*.2,borderWidth:2,borderColor:team,alignItems:'center'}}><Text style={{fontSize:size*.2,color:'#fff'}}>{a==='undead'?'☠':'⚜'}</Text></View>
    <View style={{position:'absolute',left:-size*.3,top:size*.62,width:size*.36,height:size*.46,backgroundColor:team,borderTopLeftRadius:4,borderTopRightRadius:4,borderBottomLeftRadius:size*.2,borderBottomRightRadius:size*.2,borderWidth:2,borderColor:'#facc15',alignItems:'center'}}><Text style={{color:'#fff',fontSize:size*.2}}>✦</Text></View>
    <View style={{position:'absolute',right:-size*.34,top:size*.5,width:4,height:size*.62,backgroundColor:'#e2e8f0',borderRadius:2,transform:[{rotate:'38deg'}]}}/>
  </View>)}
  {a==='beast'&&(<View style={{alignItems:'center'}}>
    <View style={{flexDirection:'row',gap:size*.3}}><View style={ear(size,main)}/><View style={ear(size,main)}/></View>
    <View style={{width:size*.66,height:size*.55,borderRadius:size*.3,backgroundColor:main,borderWidth:2,borderColor:team,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:size*.24}}>•ᴥ•</Text></View>
    <View style={{width:size*.58,height:size*.28,backgroundColor:main,borderRadius:99,borderWidth:2,borderColor:team}}/>
  </View>)}
  {a==='building'&&(<View style={{alignItems:'center'}}>
    <View style={{width:size*.7,height:size*.2,backgroundColor:'#78716c',borderWidth:2,borderColor:'#44403c',flexDirection:'row',justifyContent:'space-around'}}>{[0,1,2].map(i=><View key={i} style={{width:size*.14,height:size*.18,backgroundColor:'#a8a29e'}}/>)}</View>
    <View style={{width:size*.78,height:size*.62,backgroundColor:'#a8a29e',borderWidth:2,borderColor:'#57534e',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:size*.32,color:main}}>{card.icon}</Text></View>
  </View>)}
  {a==='spell'&&<Text style={{fontSize:size*.95,color:main,textShadowColor:'#fff',textShadowRadius:6}}>{card.icon}</Text>}
  </View></View>);
}
const horn=(size:number)=>({width:0,height:0,borderLeftWidth:size*.09,borderRightWidth:size*.09,borderBottomWidth:size*.24,borderLeftColor:'transparent',borderRightColor:'transparent',borderBottomColor:'#ffedd5'} as const);
const ear=(size:number,c:string)=>({width:0,height:0,borderLeftWidth:size*.12,borderRightWidth:size*.12,borderBottomWidth:size*.26,borderLeftColor:'transparent',borderRightColor:'transparent',borderBottomColor:c} as const);

function Castle({t,elapsed}:{t:Tower;elapsed:number}){
 const team=t.side==='player'?'#2563eb':'#dc2626';const king=t.kind==='king';
 const awake=!king||t.hp<t.maxHp;
 if(t.hp<=0)return(<View style={{alignItems:'center'}}><Text style={{fontSize:22}}>🪨💨</Text><Text style={s.rubble}>destruída</Text></View>);
 return(<View style={{alignItems:'center'}}>
  <View style={{flexDirection:'row',alignItems:'flex-end'}}>
   <View style={[s.turret,{height:king?34:26}]}><View style={[s.roof,{borderBottomColor:team}]}/></View>
   <View style={{alignItems:'center'}}>
     <View style={{width:3,height:king?20:14,backgroundColor:'#78350f'}}/>
     <View style={{position:'absolute',top:1,left:'52%',width:king?22:16,height:king?13:10,backgroundColor:team,borderTopRightRadius:8,borderBottomRightRadius:8,transform:[{skewY:`${Math.sin(elapsed*3+t.x)*6}deg`}],alignItems:'center'}}><Text style={{color:'#fff',fontSize:9}}>{king?'👑':'✦'}</Text></View>
     <View style={[s.keep,{width:king?52:42,height:king?46:36}]}>
       <View style={s.crenel}>{[0,1,2,3].map(i=><View key={i} style={s.merlon}/>)}</View>
       <Text style={{fontSize:king?22:17}}>{king?(awake?'👑':'😴'):'🏹'}</Text>
       <View style={s.gate}/>
     </View>
   </View>
   <View style={[s.turret,{height:king?34:26}]}><View style={[s.roof,{borderBottomColor:team}]}/></View>
  </View>
  <View style={[s.hpPill,{backgroundColor:team}]}><Text style={s.hpPillText}>❤ {Math.ceil(t.hp)}</Text></View>
  <View style={s.towerBar}><View style={[s.hpFill,{width:`${Math.max(0,t.hp/t.maxHp*100)}%`,backgroundColor:t.hp/t.maxHp>.35?'#22c55e':'#ef4444'}]}/></View>
 </View>);
}

export default function App(){
 const [screen,setScreen]=useState<'menu'|'battle'|'deck'|'online'>('menu');
 const [progress,setProgress]=useState<Progress>(defaultProgress());
 const [battle,setBattle]=useState<Battle|null>(null);
 const [selected,setSelected]=useState<string|null>(null);
 const [preview,setPreview]=useState<{x:number;y:number}|null>(null);
 const [size,setSize]=useState({w:360,h:560});
 const rewarded=useRef(false);const [roomCode,setRoomCode]=useState('');const [onlineMsg,setOnlineMsg]=useState('');const [emote,setEmote]=useState('');
 const [filter,setFilter]=useState('Todas');const [search,setSearch]=useState('');
 useEffect(()=>{AsyncStorage.getItem('torres-progress').then(v=>{if(v){const saved=JSON.parse(v);const base=defaultProgress();setProgress({...base,...saved,cardLevels:{...base.cardLevels,...(saved.cardLevels||{})},deck:sanitizeDeck(saved.deck)})}})},[]);
 useEffect(()=>{AsyncStorage.setItem('torres-progress',JSON.stringify(progress))},[progress]);
 useEffect(()=>{if(screen!=='battle'||!battle||battle.over)return;const id=setInterval(()=>setBattle(b=>b?{...tick(b,.05,progress.cardLevels)}:b),50);return()=>clearInterval(id)},[screen,battle?.over]);
 useEffect(()=>{if(battle?.over&&!rewarded.current){rewarded.current=true;setProgress(p=>reward(p,battle.winner))}},[battle?.over]);
 const start=()=>{rewarded.current=false;setSelected(null);setPreview(null);setEmote('');setBattle(createBattle(progress.deck?.length===8?progress.deck:undefined));setScreen('battle')};
 const coords=(e:any)=>({x:Math.max(3,Math.min(97,e.nativeEvent.locationX/size.w*100)),y:Math.max(3,Math.min(157,e.nativeEvent.locationY/size.h*160))});
 const onArena=(e:any)=>{if(!battle||!selected)return;let{x,y}=coords(e);const c=cardById(selected);
   if(c.count>0)y=Math.max(deployMinY(battle,x),y);
   const b={...battle,units:[...battle.units],towers:battle.towers.map(t=>({...t})),hand:[...battle.hand],queue:[...battle.queue],fx:[...battle.fx]};
   if(deploy(b,'player',selected,x,y,progress.cardLevels[selected]||1)){setBattle(b);setSelected(null);setPreview(null)}};
 const upgrade=(id:string)=>{const lvl=progress.cardLevels[id]||1;const cost=lvl*100;if(progress.coins>=cost)setProgress(p=>({...p,coins:p.coins-cost,cardLevels:{...p.cardLevels,[id]:lvl+1}}))};
 const arena=arenaFor(progress.trophies);

 if(screen==='menu')return(<ScrollView contentContainerStyle={s.root}><StatusBar style="light"/>
  <Text style={s.crest}>🏰</Text><Text style={s.title}>TORRES DO ECLIPSE</Text><Text style={s.sub}>Cavaleiros, magos, arqueiros e dragões em batalha de cartas</Text>
  <View style={s.heroRow}>{['cavaleiro','mago','arqueiras','dragao'].map((id,i)=><Character key={id} card={cardById(id)} side="player" size={54} phase={i*1.4}/>)}</View>
  <View style={s.panel}><Text style={s.white}>🏆 {progress.trophies} troféus · {arenaName(progress.trophies)}</Text>
  <Text style={s.muted}>Nível {progress.level} · 🪙 {progress.coins} · 💎 {progress.gems||0} · 🔥 sequência {progress.streak||0}</Text>
  <Text style={s.muted}>Vitórias {progress.wins} · Derrotas {progress.losses} · 👑 {progress.crowns||0}</Text>
  <View style={s.deckPreview}>{(progress.deck||[]).map(id=>{const c=cardById(id);return(<View key={id} style={[s.miniCard,{borderColor:rarityColor(c.rarity)}]}><Character card={c} side="player" size={30}/><Text style={s.miniCost}>💧{c.cost}</Text></View>)})}</View></View>
  <Pressable style={s.big} onPress={start}><Text style={s.bigText}>⚔ BATALHAR</Text></Pressable>
  <Pressable style={s.btn} onPress={()=>setScreen('deck')}><Text style={s.white}>🃏 Coleção e deck ({CARDS.length} cartas)</Text></Pressable>
  <Pressable style={s.btn} onPress={()=>setScreen('online')}><Text style={s.white}>🌐 Online com amigo (código)</Text></Pressable>
  {(progress.chests||0)>0&&<Pressable style={s.btn} onPress={()=>setProgress(p=>openChest(p))}><Text style={s.white}>🎁 Abrir baú ({progress.chests})</Text></Pressable>}
  <Text style={s.muted}>Selecione uma carta, veja a prévia e toque na arena para invocar. Destrua os castelos antes do tempo!</Text></ScrollView>);

 if(screen==='deck'){const kinds=['Todas',...RARITIES,'Tropas','Feitiços','Construções','No deck'];
  const shown=CARDS.filter(c=>(filter==='Todas'||c.rarity===filter||(filter==='Tropas'&&(!c.kind||c.kind==='troop'))||(filter==='Feitiços'&&c.kind==='spell')||(filter==='Construções'&&c.kind==='building')||(filter==='No deck'&&(progress.deck||[]).includes(c.id)))&&c.name.toLowerCase().includes(search.trim().toLowerCase()));
  return(<View style={s.deckRoot}><StatusBar style="light"/><Text style={s.title2}>Coleção ({CARDS.length})</Text>
  <Text style={s.muted}>🪙 {progress.coins} · Deck {(progress.deck||[]).length}/8 · custo médio 💧{deckAverageCost(progress.deck||[])}</Text>
  <TextInput value={search} onChangeText={setSearch} placeholder="Buscar carta…" placeholderTextColor="#64748b" style={[s.input,{width:'100%',fontSize:15,letterSpacing:0,textAlign:'left'}]}/>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{maxHeight:44,width:'100%'}} contentContainerStyle={{gap:6,paddingVertical:4}}>
   {kinds.map(k=><Pressable key={k} onPress={()=>setFilter(k)} style={[s.emote,filter===k&&{backgroundColor:'#f59e0b'}]}><Text style={filter===k?s.bigText:s.white}>{k}</Text></Pressable>)}
  </ScrollView>
  <ScrollView style={{flex:1,width:'100%'}}>{shown.map(c=>{const lvl=progress.cardLevels[c.id]||1;const inDeck=(progress.deck||[]).includes(c.id);return(<View key={c.id} style={[s.cardRow,{borderColor:inDeck?'#4ade80':rarityColor(c.rarity)}]}>
   <View style={[s.cardArt,{backgroundColor:c.color+'33'}]}><Character card={c} side="player" size={44}/><View style={s.costBadge}><Text style={s.costBadgeText}>{c.cost}</Text></View></View>
   <View style={{flex:1}}><Text style={s.white}>{c.name} · Nv {lvl}</Text>
   <Text style={{color:rarityColor(c.rarity),fontWeight:'800'}}>{c.rarity} · 💧{c.cost}{c.count>0?` · ❤${c.hp} ⚔${c.dmg}`:''}</Text>
   <Text style={s.mutedLeft}>{c.desc}{abilityTags(c).length?` · ${abilityTags(c).join(' · ')}`:''}</Text>
   <Pressable onPress={()=>setProgress(p=>toggleDeck(p,c.id))}><Text style={{color:inDeck?'#4ade80':'#94a3b8',fontWeight:'800'}}>{inDeck?'✓ No deck':'＋ Usar no deck'}</Text></Pressable></View>
   <Pressable style={s.up} onPress={()=>upgrade(c.id)}><Text style={s.white}>↑ {lvl*100}</Text></Pressable></View>)})}
   {shown.length===0&&<Text style={s.muted}>Nenhuma carta encontrada.</Text>}</ScrollView>
  <Pressable style={s.btn} onPress={()=>setScreen('menu')}><Text style={s.white}>Voltar</Text></Pressable></View>);}

 if(screen==='online')return(<View style={s.root}><StatusBar style="light"/><Text style={s.title2}>🌐 Online com amigo</Text>
  <Text style={s.muted}>{onlineConfigured()?'Servidor configurado: crie ou entre numa sala.':'Online preparado via Supabase Realtime. Falta configurar o servidor (docs/online.md); por enquanto jogue contra a IA.'}</Text>
  <Pressable style={s.big} onPress={async()=>{const r=createRoom('Iran');setRoomCode(r.code);setOnlineMsg('Código da sala: '+r.code+' — passe para seu amigo');if(onlineConfigured()){try{await connectRoom(r.code,'Iran',m=>setOnlineMsg('Jogada recebida: '+(m.cardId||m.text||m.type)),n=>setOnlineMsg('Jogadores na sala: '+n))}catch(e:any){setOnlineMsg('Erro: '+e.message)}}}}><Text style={s.bigText}>Criar sala</Text></Pressable>
  <TextInput value={roomCode} onChangeText={t=>setRoomCode(t.toUpperCase())} placeholder="CÓDIGO" placeholderTextColor="#64748b" autoCapitalize="characters" style={s.input}/>
  <Pressable style={s.btn} onPress={async()=>{if(!validRoomCode(roomCode)){setOnlineMsg('Código inválido (6 caracteres)');return}setOnlineMsg('Entrando na sala '+roomCode+'…');if(onlineConfigured()){try{await connectRoom(roomCode,'Iran',m=>setOnlineMsg('Jogada recebida: '+(m.cardId||m.text||m.type)),n=>setOnlineMsg('Jogadores na sala: '+n))}catch(e:any){setOnlineMsg('Erro: '+e.message)}}}}><Text style={s.white}>Entrar na sala</Text></Pressable>
  {!!onlineMsg&&<Text style={s.white}>{onlineMsg}</Text>}
  <Pressable style={s.btn} onPress={start}><Text style={s.white}>⚔ Treinar contra IA</Text></Pressable>
  <Pressable style={s.btn} onPress={()=>setScreen('menu')}><Text style={s.white}>Voltar</Text></Pressable></View>);

 const b=battle!;const fmt=(t:number)=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
 const crownsOf=(side:'player'|'enemy')=>b.towers.filter(t=>t.side!==side&&t.hp<=0).length;
 const selCard=selected?cardById(selected):null;
 const shakeX=b.shake>0?Math.sin(b.elapsed*70)*4*b.shake:0;
 return(<View style={s.battleRoot}><StatusBar style="light"/>
  <View style={s.hud}>
   <View style={[s.sideTag,{backgroundColor:'#7f1d1d'}]}><Text style={s.sideText}>🔴 Inimigo {'👑'.repeat(crownsOf('enemy'))}</Text></View>
   <View style={[s.timer,b.time<60&&{backgroundColor:'#b91c1c'}]}><Text style={s.timerText}>{b.overtime?'⚡ ':''}{fmt(b.time)}{b.time<60?'  x2💧':''}</Text></View>
   <Pressable onPress={()=>setScreen('menu')} style={s.close}><Text style={s.white}>✕</Text></Pressable>
  </View>
  <View style={s.logBar}><Text style={s.logText} numberOfLines={1}>{selCard?`Toque na arena para invocar ${selCard.name} 💧${selCard.cost}`:b.log}</Text></View>
  <Pressable style={[s.arena,{backgroundColor:arena.color,transform:[{translateX:shakeX}]}]}
    onLayout={(e:LayoutChangeEvent)=>setSize({w:e.nativeEvent.layout.width,h:e.nativeEvent.layout.height})}
    onPressIn={e=>{if(selected)setPreview(coords(e))}} onPress={onArena}>
   {/* tabuleiro xadrez medieval */}
   {Array.from({length:16}).map((_,r)=>Array.from({length:9}).map((_,c)=>((r+c)%2===0)&&(
     <View key={r+'-'+c} pointerEvents="none" style={{position:'absolute',left:`${c*100/9}%`,top:`${r*100/16}%`,width:`${100/9}%`,height:`${100/16}%`,backgroundColor:'rgba(255,255,255,.055)'}}/>)))}
   <View pointerEvents="none" style={[s.halfTint,{top:0,backgroundColor:'rgba(220,38,38,.10)'}]}/>
   <View pointerEvents="none" style={[s.halfTint,{bottom:0,backgroundColor:'rgba(37,99,235,.12)'}]}/>
   {/* zona de invocação */}
   {selCard&&selCard.count>0&&<View pointerEvents="none" style={[s.deployZone,{top:`${84/160*100}%`}]}><Text style={s.zoneText}>▼ sua zona de invocação ▼</Text></View>}
   {/* rio animado + pontes de pedra */}
   <View pointerEvents="none" style={s.river}>
     {Array.from({length:7}).map((_,i)=><Text key={i} style={[s.wave,{left:`${((i*17+b.elapsed*9)%105)-5}%`}]}>〰</Text>)}
   </View>
   {[18,70].map(left=>(<View key={left} pointerEvents="none" style={[s.bridge,{left:`${left}%`}]}>
     {[0,1,2,3].map(i=><View key={i} style={s.plank}/>)}</View>))}
   <Text style={[s.deco,{left:'2%',top:'6%'}]}>🌲</Text>
   <Text style={[s.deco,{right:'2%',top:'38%'}]}>🌲</Text>
   <Text style={[s.deco,{left:'2%',bottom:'8%'}]}>🪨</Text>
   <Text style={[s.deco,{right:'2%',bottom:'30%'}]}>🌲</Text>
   {/* prévia de invocação / raio do feitiço */}
   {selCard&&preview&&(<View pointerEvents="none" style={{position:'absolute',left:`${preview.x-(selCard.count===0?SPELL_RADIUS:9)}%`,top:`${(preview.y-(selCard.count===0?SPELL_RADIUS:9))/160*100}%`,width:`${(selCard.count===0?SPELL_RADIUS:9)*2}%`,aspectRatio:1,borderRadius:999,borderWidth:2,borderStyle:'dashed',borderColor:'#facc15',backgroundColor:'rgba(250,204,21,.18)',alignItems:'center',justifyContent:'center'}}>
     <Character card={selCard} side="player" size={40}/></View>)}
   {/* castelos */}
   {b.towers.map(t=>(<View key={t.id} pointerEvents="none" style={[s.towerWrap,{left:`${t.x-(t.kind==='king'?11:9)}%`,top:`${t.y/160*100-(t.kind==='king'?6.5:5.5)}%`,width:t.kind==='king'?'22%':'18%'}]}>
     <Castle t={t} elapsed={b.elapsed}/></View>))}
   {/* unidades */}
   {[...b.units].sort((a,z)=>a.y-z.y).map(u=>{const c=cardById(u.cardId);const sz=u.flying?40:36;return(
    <View key={u.id} pointerEvents="none" style={[s.unitWrap,{left:`${u.x-6}%`,top:`${u.y/160*100-4.6}%`,width:'12%',transform:[{translateY:u.flying?-7:0}]}]}>
     <Character card={c} side={u.side} size={sz} phase={b.elapsed*7+u.id}/>
     {!!(u.shield&&u.shield>0)&&<Text style={s.status}>🛡</Text>}
     {!!(u.stunT&&u.stunT>0)&&<Text style={s.status}>💫</Text>}
     {!!(u.poisonT&&u.poisonT>0)&&<Text style={s.status}>☣</Text>}
     <View style={s.unitBar}><View style={[s.hpFill,{width:`${Math.max(0,u.hp/u.maxHp*100)}%`,backgroundColor:u.side==='player'?'#38bdf8':'#f87171'}]}/></View>
    </View>)})}
   {/* efeitos: projéteis, anéis, explosões, dano */}
   {b.fx.map(f=>{const p=f.t/f.ttl;
     if(f.kind==='projectile'){const x=f.x+((f.tx??f.x)-f.x)*p;const y=f.y+((f.ty??f.y)-f.y)*p-Math.sin(p*Math.PI)*7;
       return(<View key={f.id} pointerEvents="none" style={{position:'absolute',left:`${x-1.6}%`,top:`${y/160*100-1.2}%`,width:11,height:11,borderRadius:99,backgroundColor:f.color,borderWidth:2,borderColor:'#fff',shadowColor:f.color,shadowRadius:7,shadowOpacity:1}}/>)}
     if(f.kind==='ring'||f.kind==='deploy'){const r=(f.size||10)*(0.35+p*0.85);
       return(<View key={f.id} pointerEvents="none" style={{position:'absolute',left:`${f.x-r}%`,top:`${(f.y-r)/160*100}%`,width:`${r*2}%`,aspectRatio:1,borderRadius:999,borderWidth:3,borderColor:f.color,backgroundColor:f.color+'33',opacity:1-p,alignItems:'center',justifyContent:'center'}}>
         {p<.5&&<Text style={{fontSize:22}}>{f.icon}</Text>}</View>)}
     if(f.kind==='burst'||f.kind==='explosion'){const r=(f.size||6)*(0.4+p);
       return(<View key={f.id} pointerEvents="none" style={{position:'absolute',left:`${f.x-r}%`,top:`${(f.y-r)/160*100}%`,width:`${r*2}%`,aspectRatio:1,opacity:1-p}}>
         {Array.from({length:8}).map((_,i)=>{const ang=i*Math.PI/4;return(<View key={i} style={{position:'absolute',left:`${50+Math.cos(ang)*42}%`,top:`${50+Math.sin(ang)*42}%`,width:f.kind==='explosion'?9:6,height:f.kind==='explosion'?9:6,borderRadius:99,backgroundColor:i%2?'#facc15':f.color}}/>)})}
         <Text style={{position:'absolute',alignSelf:'center',top:'32%',fontSize:f.kind==='explosion'?30:17}}>{f.kind==='explosion'?'💥':(f.icon||'✦')}</Text></View>)}
     return(<Text key={f.id} style={{position:'absolute',left:`${f.x-14}%`,width:'28%',top:`${(f.y-p*9)/160*100}%`,textAlign:'center',color:f.color,fontWeight:'900',fontSize:f.kind==='heal'?13:14,opacity:1-p*.7,textShadowColor:'#000',textShadowRadius:3}}>{f.text}</Text>);
   })}
   {!!emote&&<View pointerEvents="none" style={s.emoteBubble}><Text style={{fontSize:17}}>{emote}</Text></View>}
   {b.over&&(<View style={s.overlay}>
     <Text style={{fontSize:54}}>{b.winner==='player'?'🏆':b.winner==='enemy'?'💀':'🤝'}</Text>
     <Text style={s.title}>{b.winner==='player'?'VITÓRIA!':b.winner==='enemy'?'DERROTA':'EMPATE'}</Text>
     <Text style={s.white}>{'👑'.repeat(crownsOf('player'))||'—'}  x  {'👑'.repeat(crownsOf('enemy'))||'—'}</Text>
     <Text style={s.muted}>{b.winner==='player'?'+30 🏆 · +120 🪙 · baú a cada 3 vitórias':b.winner==='enemy'?'-18 🏆 · +35 🪙':' +60 🪙'}</Text>
     <Pressable style={s.big} onPress={start}><Text style={s.bigText}>⚔ Jogar de novo</Text></Pressable>
     <Pressable style={s.btn} onPress={()=>setScreen('menu')}><Text style={s.white}>Menu</Text></Pressable></View>)}
  </Pressable>
  <View style={s.bottomHud}>
   <View style={[s.sideTag,{backgroundColor:'#1e3a8a'}]}><Text style={s.sideText}>🔵 Você {'👑'.repeat(crownsOf('player'))}</Text></View>
   <View style={{flexDirection:'row',gap:5}}>{EMOTES.map(e=><Pressable key={e} onPress={()=>setEmote(e)} style={s.emote}><Text style={s.emoteText}>{e}</Text></Pressable>)}</View>
  </View>
  <View style={s.elixirRow}><Text style={{fontSize:17}}>💧</Text>
   <View style={s.elixirCells}>{Array.from({length:10}).map((_,i)=>(
     <View key={i} style={s.elixirCell}><View style={[s.elixirFillCell,{width:`${Math.max(0,Math.min(1,b.elixir-i))*100}%`} ]}/></View>))}</View>
   <Text style={s.white}>{Math.floor(b.elixir)}</Text></View>
  <View style={s.hand}>{b.hand.map(id=>{const c=cardById(id);const ok=b.elixir>=c.cost;const lvl=progress.cardLevels[id]||1;return(
   <Pressable key={id} onPress={()=>{setSelected(selected===id?null:id);setPreview(null)}}
    style={[s.handCard,{borderColor:selected===id?'#facc15':rarityColor(c.rarity),transform:[{translateY:selected===id?-9:0}],shadowColor:selected===id?'#facc15':'#000',shadowOpacity:selected===id?.9:.35,shadowRadius:9}]}>
    <View style={[s.handArt,{backgroundColor:c.color+'40'}]}><Character card={c} side="player" size={42}/></View>
    <Text style={s.cardName} numberOfLines={2}>{c.name}</Text>
    <Text style={s.cardLvl}>Nv {lvl} · {c.rarity}</Text>
    <View style={[s.costBadge,{backgroundColor:ok?'#c026d3':'#57534e'}]}><Text style={s.costBadgeText}>{c.cost}</Text></View>
    {!ok&&<View style={s.lockOverlay}><Text style={s.lockText}>💧{Math.ceil(c.cost-b.elixir)}</Text></View>}
   </Pressable>)})}
   <View style={s.next}><Text style={s.muted}>Próxima</Text><Character card={cardById(b.next)} side="player" size={30}/><Text style={s.miniCost}>💧{cardById(b.next).cost}</Text></View>
  </View>
 </View>);
}
const s=StyleSheet.create({
 root:{flexGrow:1,backgroundColor:'#0b1026',alignItems:'center',justifyContent:'center',padding:22,gap:13},
 deckRoot:{flex:1,backgroundColor:'#0b1026',alignItems:'center',padding:18,paddingTop:42,gap:10},
 battleRoot:{flex:1,backgroundColor:'#0b1026',paddingTop:34,paddingHorizontal:7,paddingBottom:7},
 crest:{fontSize:58},title:{fontSize:29,fontWeight:'900',color:'#facc15',textAlign:'center',textShadowColor:'#92400e',textShadowRadius:8},
 title2:{fontSize:26,fontWeight:'900',color:'#fff'},sub:{color:'#cbd5e1',fontSize:15,textAlign:'center'},
 white:{color:'#fff',fontWeight:'700'},muted:{color:'#94a3b8',textAlign:'center'},mutedLeft:{color:'#94a3b8'},
 heroRow:{flexDirection:'row',gap:10,backgroundColor:'rgba(255,255,255,.06)',borderRadius:20,padding:10,borderWidth:1,borderColor:'#334155'},
 panel:{backgroundColor:'#1e293b',borderRadius:18,padding:15,width:'100%',alignItems:'center',gap:6,borderWidth:1,borderColor:'#475569'},
 deckPreview:{flexDirection:'row',gap:5,marginTop:5},miniCard:{backgroundColor:'#0f172a',borderWidth:2,borderRadius:10,padding:3,alignItems:'center'},
 miniCost:{color:'#e879f9',fontWeight:'900',fontSize:11},
 big:{backgroundColor:'#f59e0b',borderRadius:16,paddingVertical:15,paddingHorizontal:40,borderBottomWidth:5,borderBottomColor:'#92400e'},
 bigText:{fontSize:19,fontWeight:'900',color:'#111827'},
 btn:{backgroundColor:'#334155',borderRadius:14,paddingVertical:11,paddingHorizontal:26,borderBottomWidth:4,borderBottomColor:'#111827'},
 cardRow:{flexDirection:'row',alignItems:'center',gap:11,backgroundColor:'#1e293b',borderRadius:15,padding:10,marginVertical:5,borderWidth:2},
 cardArt:{width:66,height:76,borderRadius:12,alignItems:'center',justifyContent:'center'},
 up:{backgroundColor:'#16a34a',borderRadius:10,padding:10},
 hud:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingHorizontal:2,paddingBottom:5},
 sideTag:{borderRadius:10,paddingHorizontal:10,paddingVertical:5},sideText:{color:'#fff',fontWeight:'900',fontSize:13},
 timer:{backgroundColor:'#1e293b',borderRadius:12,paddingHorizontal:16,paddingVertical:6,borderWidth:2,borderColor:'#facc15'},
 timerText:{color:'#fff',fontWeight:'900',fontSize:18},close:{backgroundColor:'#334155',borderRadius:10,paddingHorizontal:11,paddingVertical:6},
 logBar:{alignItems:'center',paddingBottom:5},logText:{color:'#fde68a',fontWeight:'800',fontSize:13},
 arena:{flex:1,borderRadius:20,overflow:'hidden',position:'relative',borderWidth:4,borderColor:'#78350f'},
 halfTint:{position:'absolute',left:0,right:0,height:'50%'},
 deployZone:{position:'absolute',left:0,right:0,bottom:0,borderTopWidth:2,borderStyle:'dashed',borderColor:'rgba(250,204,21,.85)',backgroundColor:'rgba(250,204,21,.07)',alignItems:'center'},
 zoneText:{color:'#fde68a',fontWeight:'900',fontSize:11,paddingTop:2},
 river:{position:'absolute',left:0,right:0,top:'47.6%',height:'4.8%',backgroundColor:'#0284c7',borderTopWidth:2,borderBottomWidth:2,borderColor:'#7dd3fc',overflow:'hidden'},
 wave:{position:'absolute',top:1,color:'#bae6fd',fontSize:15},
 bridge:{position:'absolute',top:'44.6%',width:'12%',height:'10.8%',backgroundColor:'#92400e',borderRadius:5,borderWidth:2,borderColor:'#451a03',justifyContent:'space-around',paddingVertical:2},
 plank:{height:3,backgroundColor:'#b45309',marginHorizontal:2,borderRadius:2},
 deco:{position:'absolute',fontSize:21,opacity:.9,pointerEvents:'none'},
 towerWrap:{position:'absolute',alignItems:'center'},
 turret:{width:15,backgroundColor:'#a8a29e',borderWidth:2,borderColor:'#57534e',borderTopLeftRadius:5,borderTopRightRadius:5,alignItems:'center'},
 roof:{width:0,height:0,borderLeftWidth:10,borderRightWidth:10,borderBottomWidth:15,borderLeftColor:'transparent',borderRightColor:'transparent',marginTop:-14},
 keep:{backgroundColor:'#b8b2a7',borderWidth:2,borderColor:'#57534e',borderRadius:7,alignItems:'center',justifyContent:'flex-end',overflow:'hidden'},
 crenel:{position:'absolute',top:0,left:0,right:0,flexDirection:'row',justifyContent:'space-around'},
 merlon:{width:8,height:8,backgroundColor:'#8a8578',borderWidth:1,borderColor:'#57534e'},
 gate:{width:15,height:17,backgroundColor:'#451a03',borderTopLeftRadius:8,borderTopRightRadius:8,borderWidth:2,borderColor:'#78350f'},
 hpPill:{borderRadius:99,paddingHorizontal:8,paddingVertical:1,marginTop:2,borderWidth:1,borderColor:'#fff'},
 hpPillText:{color:'#fff',fontSize:11,fontWeight:'900'},
 towerBar:{width:'82%',height:5,backgroundColor:'#111827',borderRadius:3,overflow:'hidden',marginTop:2},
 rubble:{color:'#e2e8f0',fontSize:10,fontWeight:'800',backgroundColor:'rgba(0,0,0,.45)',borderRadius:6,paddingHorizontal:5},
 unitWrap:{position:'absolute',alignItems:'center'},
 unitBar:{width:'88%',height:5,backgroundColor:'#111827',borderRadius:3,overflow:'hidden',borderWidth:.5,borderColor:'#fff'},
 hpFill:{height:'100%'},
 status:{position:'absolute',right:0,top:0,fontSize:13},
 emoteBubble:{position:'absolute',right:'5%',bottom:'16%',backgroundColor:'#fff',borderRadius:16,paddingHorizontal:12,paddingVertical:7,borderBottomRightRadius:2},
 overlay:{position:'absolute',inset:0,backgroundColor:'rgba(2,6,23,.84)',alignItems:'center',justifyContent:'center',gap:14,padding:20},
 bottomHud:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingTop:6},
 emote:{backgroundColor:'#334155',borderRadius:10,paddingHorizontal:7,paddingVertical:5},emoteText:{color:'#fff',fontSize:11,fontWeight:'700'},
 elixirRow:{flexDirection:'row',alignItems:'center',gap:7,paddingVertical:6},
 elixirCells:{flex:1,flexDirection:'row',gap:2},
 elixirCell:{flex:1,height:15,backgroundColor:'#3b0764',borderRadius:4,overflow:'hidden',borderWidth:1,borderColor:'#701a75'},
 elixirFillCell:{height:'100%',backgroundColor:'#e879f9'},
 hand:{flexDirection:'row',gap:6,alignItems:'stretch',paddingTop:4},
 handCard:{flex:1,backgroundColor:'#1e293b',borderWidth:3,borderRadius:15,alignItems:'center',padding:4,overflow:'hidden'},
 handArt:{width:'100%',height:58,borderRadius:11,alignItems:'center',justifyContent:'center'},
 cardName:{color:'#fff',fontSize:10,fontWeight:'900',textAlign:'center',minHeight:24},cardLvl:{color:'#94a3b8',fontSize:9,fontWeight:'700'},
 costBadge:{position:'absolute',left:3,top:3,width:24,height:24,borderRadius:99,backgroundColor:'#c026d3',borderWidth:2,borderColor:'#f5d0fe',alignItems:'center',justifyContent:'center'},
 costBadgeText:{color:'#fff',fontWeight:'900',fontSize:13},
 lockOverlay:{position:'absolute',inset:0,backgroundColor:'rgba(2,6,23,.55)',alignItems:'center',justifyContent:'center'},
 lockText:{color:'#f5d0fe',fontWeight:'900',fontSize:16},
 input:{backgroundColor:'#1e293b',color:'#fff',borderRadius:12,padding:14,width:'80%',textAlign:'center',fontSize:20,fontWeight:'900',letterSpacing:4},
 next:{width:56,backgroundColor:'#111827',borderRadius:15,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#334155',paddingVertical:4},
});
