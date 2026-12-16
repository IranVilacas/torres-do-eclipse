import React,{useEffect,useRef,useState} from 'react';
import {View,Text,Pressable,StyleSheet,ScrollView,Dimensions,LayoutChangeEvent,TextInput} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StatusBar} from 'expo-status-bar';
import {CARDS,cardById,createBattle,deploy,tick,reward,defaultProgress,arenaName,arenaFor,openChest,toggleDeck,EMOTES,Battle,Progress,RARITIES,rarityColor,deckAverageCost,abilityTags,sanitizeDeck} from './src/game';
import {createRoom,validRoomCode,onlineConfigured,connectRoom} from './src/online';

export default function App(){
 const [screen,setScreen]=useState<'menu'|'battle'|'deck'|'online'>('menu');
 const [progress,setProgress]=useState<Progress>(defaultProgress());
 const [battle,setBattle]=useState<Battle|null>(null);
 const [selected,setSelected]=useState<string|null>(null);
 const [size,setSize]=useState({w:360,h:560});
 const rewarded=useRef(false);const [roomCode,setRoomCode]=useState('');const [onlineMsg,setOnlineMsg]=useState('');const [emote,setEmote]=useState('');
 const [filter,setFilter]=useState('Todas');const [search,setSearch]=useState('');
 useEffect(()=>{AsyncStorage.getItem('torres-progress').then(v=>{if(v){const saved=JSON.parse(v);const base=defaultProgress();setProgress({...base,...saved,cardLevels:{...base.cardLevels,...(saved.cardLevels||{})},deck:sanitizeDeck(saved.deck)})}})},[]);
 useEffect(()=>{AsyncStorage.setItem('torres-progress',JSON.stringify(progress))},[progress]);
 useEffect(()=>{if(screen!=='battle'||!battle||battle.over)return;const id=setInterval(()=>setBattle(b=>b?{...tick(b,.1,progress.cardLevels)}:b),100);return()=>clearInterval(id)},[screen,battle?.over]);
 useEffect(()=>{if(battle?.over&&!rewarded.current){rewarded.current=true;setProgress(p=>reward(p,battle.winner))}},[battle?.over]);
 const start=()=>{rewarded.current=false;setSelected(null);setBattle(createBattle(progress.deck?.length===8?progress.deck:undefined));setScreen('battle')};
 const onArena=(e:any)=>{if(!battle||!selected)return;const {locationX,locationY}=e.nativeEvent;const x=locationX/size.w*100;const y=Math.max(84,locationY/size.h*160);
   const b={...battle,units:[...battle.units],towers:battle.towers.map(t=>({...t})),hand:[...battle.hand]};
   if(deploy(b,'player',selected,x,y,progress.cardLevels[selected]||1)){setBattle(b);setSelected(null)}};
 const upgrade=(id:string)=>{const lvl=progress.cardLevels[id]||1;const cost=lvl*100;if(progress.coins>=cost)setProgress(p=>({...p,coins:p.coins-cost,cardLevels:{...p.cardLevels,[id]:lvl+1}}))};
 if(screen==='menu')return(<View style={s.root}><StatusBar style="light"/>
  <Text style={s.logo}>♜</Text><Text style={s.title}>TORRES DO ECLIPSE</Text><Text style={s.sub}>Batalhas de cartas em tempo real</Text>
  <View style={s.panel}><Text style={s.white}>🏆 {progress.trophies} troféus · {arenaName(progress.trophies)}</Text>
  <Text style={s.muted}>Nível {progress.level} · 🪙 {progress.coins} · 💎 {progress.gems||0} · 🔥 sequência {progress.streak||0}</Text><Text style={s.muted}>Vitórias {progress.wins} · Derrotas {progress.losses} · 👑 {progress.crowns||0}</Text></View>
  <Pressable style={s.big} onPress={start}><Text style={s.bigText}>⚔ BATALHAR</Text></Pressable>
  <Pressable style={s.btn} onPress={()=>setScreen('deck')}><Text style={s.white}>🃏 Coleção e deck ({CARDS.length} cartas)</Text></Pressable>
  <Pressable style={s.btn} onPress={()=>setScreen('online')}><Text style={s.white}>🌐 Online com amigo (código)</Text></Pressable>
  {(progress.chests||0)>0&&<Pressable style={s.btn} onPress={()=>setProgress(p=>openChest(p))}><Text style={s.white}>🎁 Abrir baú ({progress.chests})</Text></Pressable>}
  <Text style={s.muted}>Selecione uma carta e toque na sua metade da arena. Destrua torres antes do tempo acabar!</Text></View>);
 if(screen==='deck'){const kinds=['Todas',...RARITIES,'Tropas','Feitiços','Construções','No deck'];
  const shown=CARDS.filter(c=>(filter==='Todas'||c.rarity===filter||(filter==='Tropas'&&(!c.kind||c.kind==='troop'))||(filter==='Feitiços'&&c.kind==='spell')||(filter==='Construções'&&c.kind==='building')||(filter==='No deck'&&(progress.deck||[]).includes(c.id)))&&c.name.toLowerCase().includes(search.trim().toLowerCase()));
  return(<View style={s.root}><StatusBar style="light"/><Text style={s.title2}>Coleção ({CARDS.length})</Text>
  <Text style={s.muted}>🪙 {progress.coins} · Deck {(progress.deck||[]).length}/8 · custo médio 💧{deckAverageCost(progress.deck||[])}</Text>
  <TextInput value={search} onChangeText={setSearch} placeholder="Buscar carta…" placeholderTextColor="#64748b" style={[s.input,{width:'100%',fontSize:15,letterSpacing:0,textAlign:'left'}]}/>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{maxHeight:44,width:'100%'}} contentContainerStyle={{gap:6,paddingVertical:4}}>
   {kinds.map(k=><Pressable key={k} onPress={()=>setFilter(k)} style={[s.emote,filter===k&&{backgroundColor:'#f59e0b'}]}><Text style={filter===k?s.bigText:s.white}>{k}</Text></Pressable>)}
  </ScrollView>
  <ScrollView style={{flex:1,width:'100%'}}>{shown.map(c=>{const lvl=progress.cardLevels[c.id]||1;const inDeck=(progress.deck||[]).includes(c.id);return(<View key={c.id} style={[s.cardRow,{borderWidth:2,borderColor:inDeck?'#4ade80':rarityColor(c.rarity)}]}><Text style={{fontSize:34,color:c.color}}>{c.icon}</Text>
   <View style={{flex:1}}><Text style={s.white}>{c.name} · Nv {lvl}</Text>
   <Text style={{color:rarityColor(c.rarity),fontWeight:'800'}}>{c.rarity} · 💧{c.cost}{c.count>0?` · ❤${c.hp} ⚔${c.dmg}`:''}</Text>
   <Text style={s.muted}>{c.desc}{abilityTags(c).length?` · ${abilityTags(c).join(' · ')}`:''}</Text>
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
 return(<View style={s.battleRoot}><StatusBar style="light"/>
  <View style={s.hud}><Text style={s.white}>⏱ {fmt(b.time)}</Text><Text style={s.muted}>{b.log}</Text><Pressable onPress={()=>setScreen('menu')}><Text style={s.white}>✕</Text></Pressable></View>
  <Pressable style={[s.arena,{backgroundColor:arenaFor(progress.trophies).color}]} onLayout={(e:LayoutChangeEvent)=>setSize({w:e.nativeEvent.layout.width,h:e.nativeEvent.layout.height})} onPress={onArena}>
   <View style={[s.river,{top:'48.5%'}]}/><View style={[s.bridge,{left:'18%'}]}/><View style={[s.bridge,{left:'70%'}]}/>
   {b.towers.map(t=>t.hp>0&&(<View key={t.id} pointerEvents="none" style={[s.tower,{left:`${t.x-7}%`,top:`${t.y/160*100-4}%`,backgroundColor:t.side==='player'?'#2563eb':'#dc2626',width:t.kind==='king'?'16%':'13%',height:t.kind==='king'?'9%':'7.5%'}]}>
     <Text style={{fontSize:t.kind==='king'?26:20}}>{t.kind==='king'?'👑':'♜'}</Text><View style={s.hpBar}><View style={[s.hpFill,{width:`${Math.max(0,t.hp/t.maxHp*100)}%`} ]}/></View>
     <Text style={s.hpText}>{Math.max(0,Math.ceil(t.hp))}</Text></View>))}
   {b.units.map(u=>(<View key={u.id} pointerEvents="none" style={[s.unit,{left:`${u.x-3.5}%`,top:`${u.y/160*100-2.2}%`,backgroundColor:u.color,borderColor:u.side==='player'?'#60a5fa':'#f87171'}]}>
     <Text style={{fontSize:17}}>{u.icon}{(u.shield&&u.shield>0)?'🛡':''}{(u.stunT&&u.stunT>0)?'💫':''}{(u.poisonT&&u.poisonT>0)?'☣':''}</Text><View style={s.hpBar}><View style={[s.hpFill,{width:`${Math.max(0,u.hp/u.maxHp*100)}%`} ]}/></View></View>))}
   {b.over&&(<View style={s.overlay}><Text style={s.title}>{b.winner==='player'?'🏆 VITÓRIA!':b.winner==='enemy'?'💀 DERROTA':'🤝 EMPATE'}</Text>
     <Pressable style={s.big} onPress={start}><Text style={s.bigText}>Jogar de novo</Text></Pressable>
     <Pressable style={s.btn} onPress={()=>setScreen('menu')}><Text style={s.white}>Menu</Text></Pressable></View>)}
  </Pressable>
  <View style={{flexDirection:'row',gap:6,paddingVertical:4}}>{EMOTES.map(e=><Pressable key={e} onPress={()=>setEmote(e)} style={s.emote}><Text style={s.white}>{e}</Text></Pressable>)}</View>{!!emote&&<Text style={s.muted}>{emote}</Text>}
  <View style={s.elixirRow}><Text style={s.white}>💧</Text><View style={s.elixirBar}><View style={[s.elixirFill,{width:`${b.elixir*10}%`} ]}/></View><Text style={s.white}>{Math.floor(b.elixir)}/10</Text></View>
  <View style={s.hand}>{b.hand.map(id=>{const c=cardById(id);const ok=b.elixir>=c.cost;return(<Pressable key={id} onPress={()=>setSelected(selected===id?null:id)}
    style={[s.handCard,{borderColor:selected===id?'#facc15':c.color,opacity:ok?1:.45}]}><Text style={{fontSize:28,color:c.color}}>{c.icon}</Text>
    <Text style={s.cardName}>{c.name}</Text><Text style={s.cost}>💧{c.cost}</Text></Pressable>)})}
   <View style={s.next}><Text style={s.muted}>Próxima</Text><Text style={{fontSize:22}}>{cardById(b.next).icon}</Text></View></View>
 </View>);
}
const s=StyleSheet.create({
 root:{flex:1,backgroundColor:'#0f172a',alignItems:'center',justifyContent:'center',padding:22,gap:14},
 battleRoot:{flex:1,backgroundColor:'#0f172a',paddingTop:36,paddingHorizontal:8,paddingBottom:8},
 logo:{fontSize:72,color:'#facc15'},title:{fontSize:30,fontWeight:'900',color:'#facc15',textAlign:'center'},title2:{fontSize:26,fontWeight:'900',color:'#fff'},
 sub:{color:'#cbd5e1',fontSize:16},white:{color:'#fff',fontWeight:'700'},muted:{color:'#94a3b8',textAlign:'center'},
 panel:{backgroundColor:'#1e293b',borderRadius:16,padding:16,width:'100%',alignItems:'center',gap:6},
 big:{backgroundColor:'#f59e0b',borderRadius:16,paddingVertical:16,paddingHorizontal:42},bigText:{fontSize:20,fontWeight:'900',color:'#111827'},
 btn:{backgroundColor:'#334155',borderRadius:14,paddingVertical:12,paddingHorizontal:28},
 cardRow:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:'#1e293b',borderRadius:14,padding:12,marginVertical:5},
 up:{backgroundColor:'#16a34a',borderRadius:10,padding:10},
 hud:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingHorizontal:6,paddingBottom:6},
 arena:{flex:1,backgroundColor:'#166534',borderRadius:18,overflow:'hidden',position:'relative',borderWidth:3,borderColor:'#14532d'},
 river:{position:'absolute',left:0,right:0,height:'3%',backgroundColor:'#38bdf8'},
 bridge:{position:'absolute',top:'45%',width:'12%',height:'10%',backgroundColor:'#a16207',borderRadius:6},
 tower:{position:'absolute',borderRadius:12,alignItems:'center',justifyContent:'center',borderWidth:2,borderColor:'#e2e8f0'},
 hpBar:{width:'90%',height:5,backgroundColor:'#111827',borderRadius:3,overflow:'hidden'},hpFill:{height:'100%',backgroundColor:'#22c55e'},
 hpText:{color:'#fff',fontSize:10,fontWeight:'800'},
 unit:{position:'absolute',width:'7%',aspectRatio:.85,borderRadius:10,alignItems:'center',justifyContent:'center',borderWidth:2},
 overlay:{position:'absolute',inset:0,backgroundColor:'rgba(2,6,23,.82)',alignItems:'center',justifyContent:'center',gap:16},
 elixirRow:{flexDirection:'row',alignItems:'center',gap:8,paddingVertical:7},
 elixirBar:{flex:1,height:14,backgroundColor:'#3b0764',borderRadius:8,overflow:'hidden'},elixirFill:{height:'100%',backgroundColor:'#d946ef'},
 hand:{flexDirection:'row',gap:7,alignItems:'stretch'},
 handCard:{flex:1,backgroundColor:'#1e293b',borderWidth:3,borderRadius:14,alignItems:'center',paddingVertical:7},
 cardName:{color:'#fff',fontSize:10,fontWeight:'800',textAlign:'center'},cost:{color:'#e879f9',fontWeight:'900'},
 input:{backgroundColor:'#1e293b',color:'#fff',borderRadius:12,padding:14,width:'80%',textAlign:'center',fontSize:20,fontWeight:'900',letterSpacing:4},
 emote:{backgroundColor:'#334155',borderRadius:10,paddingHorizontal:8,paddingVertical:5},
 next:{width:58,backgroundColor:'#111827',borderRadius:14,alignItems:'center',justifyContent:'center'},
});
