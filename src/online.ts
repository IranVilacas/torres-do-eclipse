// Online opcional via Supabase Realtime. Sem EXPO_PUBLIC_SUPABASE_URL/ANON_KEY
// o jogo continua 100% offline contra IA. Não é servidor público pronto:
// é preciso criar projeto Supabase, rodar supabase/schema.sql e configurar env.
declare const process:{env:Record<string,string|undefined>};
export type OnlineStatus='offline'|'connecting'|'waiting'|'matched'|'error';
export interface RoomState{code:string;host:string;guest?:string;status:OnlineStatus;seed:number}
const CHARS='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export function makeRoomCode(rand=Math.random):string{let s='';for(let i=0;i<6;i++)s+=CHARS[Math.floor(rand()*CHARS.length)];return s}
export const validRoomCode=(c:string)=>/^[A-Z2-9]{6}$/.test(c.trim().toUpperCase());
export function createRoom(host:string,rand=Math.random):RoomState{return{code:makeRoomCode(rand),host,status:'waiting',seed:Math.floor(rand()*1e9)}}
export function joinRoom(room:RoomState,guest:string):RoomState{if(room.status!=='waiting'||room.guest)throw new Error('Sala indisponível');return{...room,guest,status:'matched'}}
export interface MoveEvent{type:'deploy'|'emote'|'ready';cardId?:string;x?:number;y?:number;text?:string;at:number}
export const supabaseConfig=()=>({url:process.env.EXPO_PUBLIC_SUPABASE_URL||'',anonKey:process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY||''});
export const onlineConfigured=()=>{const c=supabaseConfig();return c.url.startsWith('https://')&&c.anonKey.length>20};
// Canal Realtime (broadcast) por código de sala + presença para matchmaking.
// Import dinâmico para não pesar o modo offline.
export async function connectRoom(code:string,nick:string,onMove:(m:MoveEvent)=>void,onPresence:(n:number)=>void){
 const {url,anonKey}=supabaseConfig(); if(!onlineConfigured())throw new Error('Online não configurado: defina EXPO_PUBLIC_SUPABASE_URL e EXPO_PUBLIC_SUPABASE_ANON_KEY');
 // @ts-ignore dependência instalada via package.json
 const {createClient}=await import('@supabase/supabase-js');
 const supabase=createClient(url,anonKey);
 const channel=supabase.channel(`torres-${code.toUpperCase()}`,{config:{presence:{key:nick}}});
 channel.on('broadcast',{event:'move'},({payload}:any)=>onMove(payload as MoveEvent));
 channel.on('presence',{event:'sync'},()=>onPresence(Object.keys(channel.presenceState()).length));
 await new Promise<void>((resolve,reject)=>{channel.subscribe(async(status:string)=>{if(status==='SUBSCRIBED'){await channel.track({nick,at:Date.now()});resolve()}else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT')reject(new Error(status))})});
 return{send:(m:MoveEvent)=>channel.send({type:'broadcast',event:'move',payload:m}),close:()=>supabase.removeChannel(channel)};
}
