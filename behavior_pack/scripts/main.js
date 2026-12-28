import { world, system } from "@minecraft/server";
const IDS={controller:"mwd:drone_controller",kit:"mwd:drone_launch_kit",fuel:"mwd:synthetic_fuel_canister",map:"mwd:tactical_map",drone:"mwd:recon_drone"};
const aircraft=new Map(),waypoints=new Map();
function tell(p,m){try{p.sendMessage("§b[MWD] §f"+m);}catch{}}
world.afterEvents.itemUse.subscribe(e=>{
 const p=e.source;if(!p||p.typeId!=="minecraft:player")return;const id=e.itemStack.typeId;
 if(id===IDS.kit){
  if(aircraft.has(p.id)){tell(p,"У тебя уже есть активный БПЛА. Используй пульт.");return;}
  const v=p.getViewDirection(),o=p.location,spawn={x:o.x+v.x*4,y:o.y+2.5+v.y*2,z:o.z+v.z*4};
  try{const d=p.dimension.spawnEntity(IDS.drone,spawn);d.nameTag="MWD • БПЛА «Скат»";aircraft.set(p.id,{drone:d,target:null,fuel:1200,mode:"STANDBY"});tell(p,"Комплект установлен. БПЛА «Скат» готов. Поставь метку на карте.");}
  catch{tell(p,"Не удалось создать БПЛА. Проверь, включены ли оба набора.");}return;
 }
 if(id===IDS.map){
  try{const hit=p.getBlockFromViewDirection({maxDistance:128,includeLiquidBlocks:false,includePassableBlocks:false});if(!hit||!hit.block){tell(p,"Наведи карту на поверхность в мире и используй её.");return;}
   const b=hit.block.location,pt={x:b.x+.5,y:b.y+1,z:b.z+.5};waypoints.set(p.id,pt);tell(p,`Метка установлена: X ${pt.x.toFixed(0)} • Y ${pt.y.toFixed(0)} • Z ${pt.z.toFixed(0)}`);
  }catch{tell(p,"Не удалось поставить метку. Наведи карту на блок.");}return;
 }
 if(id===IDS.controller){
  const s=aircraft.get(p.id),pt=waypoints.get(p.id);if(!s||!s.drone||!s.drone.isValid()){tell(p,"Сначала используй комплект запуска.");return;}
  if(!pt){tell(p,"На карте ещё нет метки.");return;}if(s.fuel<=0){tell(p,"Игровой запас энергии исчерпан. Используй канистру рядом с БПЛА.");return;}
  s.target={x:pt.x,y:pt.y+7,z:pt.z};s.mode="AUTOPILOT";tell(p,"Автопилот включён. БПЛА направляется к игровой метке.");return;
 }
 if(id===IDS.fuel){const s=aircraft.get(p.id);if(!s||!s.drone||!s.drone.isValid()){tell(p,"Сначала установи БПЛА. Это игровая канистра, не реальное топливо.");return;}s.fuel=Math.min(s.fuel+2400,4800);tell(p,"Игровой запас энергии пополнен.");}
});
system.runInterval(()=>{
 for(const [owner,s] of aircraft){try{
  if(!s.drone||!s.drone.isValid()){aircraft.delete(owner);continue;}if(s.mode!=="AUTOPILOT"||!s.target)continue;
  if(s.fuel<=0){s.mode="STANDBY";s.target=null;continue;}
  const p=s.drone.location,dx=s.target.x-p.x,dy=s.target.y-p.y,dz=s.target.z-p.z,d=Math.sqrt(dx*dx+dy*dy+dz*dz);
  if(d<2.2){s.mode="ARRIVED";s.target=null;continue;}
  const step=Math.min(.28,d),next={x:p.x+dx/d*step,y:p.y+dy/d*step,z:p.z+dz/d*step},yaw=Math.atan2(-dx,dz)*180/Math.PI;
  s.drone.teleport(next,{rotation:{x:0,y:yaw},checkForBlocks:false});s.fuel--;
 }catch{aircraft.delete(owner);}}
},1);
world.afterEvents.playerSpawn.subscribe(e=>{if(e.initialSpawn)tell(e.player,"Drone Arsenal: комплект запуска → карта → метка → пульт.");});
