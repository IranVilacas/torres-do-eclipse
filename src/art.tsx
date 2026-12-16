import React from 'react';
import {View,Text,Image,StyleSheet} from 'react-native';
import Svg,{Defs,RadialGradient,Stop,Rect} from 'react-native-svg';
import {Card,Tower,cardArchetype} from './game';
import {flicker} from './visual';

/* Nova direção de arte (v1.4): medieval realista original gerada para o
   jogo — arena renderizada, personagens e castelos 3D-like com fundo
   transparente (assets/sprites). Nenhum asset/marca de terceiros. */

const SPRITES:Record<string,any>={
 knight:require('../assets/sprites/knight.png'),
 mage:require('../assets/sprites/mage.png'),
 archer:require('../assets/sprites/archer.png'),
 dragon:require('../assets/sprites/dragon.png'),
 beast:require('../assets/sprites/beast.png'),
 undead:require('../assets/sprites/undead.png'),
 healer:require('../assets/sprites/healer.png'),
 royal:require('../assets/sprites/royal.png'),
 building:require('../assets/sprites/crystal-tower.png'),
 spell:require('../assets/sprites/meteor.png'),
};
const BUILDING_SPRITES:Record<string,any>={
 forja:require('../assets/sprites/forge.png'),
 balista:require('../assets/sprites/ballista.png'),
 besta:require('../assets/sprites/ballista.png'),
};
const CASTLES:Record<string,any>={
 'player-king':require('../assets/sprites/castle-blue.png'),
 'player-side':require('../assets/sprites/tower-blue.png'),
 'enemy-king':require('../assets/sprites/castle-red.png'),
 'enemy-side':require('../assets/sprites/tower-red.png'),
};

export function Character({card,side,size=34,phase=0}:{card:Card;side:'player'|'enemy';size?:number;phase?:number}){
 const a=cardArchetype(card);
 const src=BUILDING_SPRITES[card.id]||SPRITES[a==='siege'?'knight':a]||SPRITES.knight;
 const bob=Math.sin(phase)*1.8;
 const team=side==='player'?'#2563eb':'#dc2626';
 const h=size*1.28;
 return(<View style={{width:size*1.15,height:h,alignItems:'center',justifyContent:'flex-end'}}>
  {/* sombra de contato + anel do time */}
  <View style={{position:'absolute',bottom:0,width:size*.92,height:size*.24,borderRadius:99,
    backgroundColor:'rgba(0,0,0,.42)',borderWidth:2,borderColor:team}}/>
  <Image source={src} resizeMode="contain"
    style={{width:size*1.15,height:h,transform:[{translateY:bob},{scaleX:side==='enemy'?-1:1}]}}/>
 </View>);
}

export function Castle({t,elapsed}:{t:Tower;elapsed:number}){
 const team=t.side==='player'?'#2563eb':'#dc2626';const king=t.kind==='king';
 const hurt=t.hp/t.maxHp;const W=king?92:74;
 if(t.hp<=0)return(<View style={{alignItems:'center'}}>
   <Text style={{fontSize:30}}>🪨💨</Text>
   <Text style={cs.rubble}>destruída</Text></View>);
 return(<View style={{alignItems:'center'}}>
  <View style={{position:'absolute',bottom:14,width:W*.9,height:16,borderRadius:99,backgroundColor:'rgba(0,0,0,.4)'}}/>
  <Image source={CASTLES[`${t.side}-${t.kind}`]} resizeMode="contain"
    style={{width:W,height:W*1.18,opacity:hurt<.3?.88:1}}/>
  {hurt<.45&&<Text style={{position:'absolute',top:-6,right:2,fontSize:17,opacity:.75+.25*flicker(elapsed,t.x)}}>💨</Text>}
  {king&&hurt>=1&&<Text style={{position:'absolute',top:2,left:0,fontSize:14}}>💤</Text>}
  <View style={[cs.hpPill,{backgroundColor:team}]}><Text style={cs.hpPillText}>❤ {Math.ceil(t.hp)}</Text></View>
  <View style={cs.towerBar}><View style={[cs.hpFill,{width:`${Math.max(0,hurt*100)}%`,backgroundColor:hurt>.35?'#22c55e':'#ef4444'}]}/></View>
 </View>);
}

/** Arena realista renderizada (rio, pontes, muralhas, tochas) + véu leve
    da cor da arena atual para as 6 arenas manterem identidade. */
export const ArenaBackground=React.memo(function ArenaBackground({color,accent}:{color:string;accent:string;t?:number}){
 return(<View style={StyleSheet.absoluteFill} pointerEvents="none">
  <Image source={require('../assets/arena.jpg')} resizeMode="cover" style={StyleSheet.absoluteFill}/>
  <View style={[StyleSheet.absoluteFill,{backgroundColor:color,opacity:.10}]}/>
  <View style={{position:'absolute',left:0,right:0,top:0,height:'50%',backgroundColor:'#dc2626',opacity:.05}}/>
  <View style={{position:'absolute',left:0,right:0,bottom:0,height:'50%',backgroundColor:'#2563eb',opacity:.06}}/>
  <View style={[StyleSheet.absoluteFill,{borderWidth:3,borderColor:accent,borderRadius:18,opacity:.55}]}/>
 </View>);
});

/** Véu de iluminação sobre unidades: centro quente, bordas escuras. */
export function LightingOverlay(){
 return(<Svg style={StyleSheet.absoluteFill} viewBox="0 0 360 576" preserveAspectRatio="none" pointerEvents="none">
  <Defs><RadialGradient id="vig" cx=".5" cy=".42" r=".85">
   <Stop offset=".58" stopColor="#000" stopOpacity={0}/>
   <Stop offset="1" stopColor="#0b1026" stopOpacity={.30}/>
  </RadialGradient></Defs>
  <Rect x={0} y={0} width={360} height={576} fill="url(#vig)"/>
 </Svg>);
}

const cs=StyleSheet.create({
 hpPill:{borderRadius:99,paddingHorizontal:8,paddingVertical:1,marginTop:-4,borderWidth:1,borderColor:'#fff'},
 hpPillText:{color:'#fff',fontSize:11,fontWeight:'900'},
 towerBar:{width:'82%',height:5,backgroundColor:'#111827',borderRadius:3,overflow:'hidden',marginTop:2},
 hpFill:{height:'100%'},
 rubble:{color:'#e2e8f0',fontSize:10,fontWeight:'800',backgroundColor:'rgba(0,0,0,.45)',borderRadius:6,paddingHorizontal:5},
});
