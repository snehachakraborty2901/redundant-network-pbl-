const links = {link12:true, link23:true, link13:true};
let failovers = 0;
const $ = id => document.getElementById(id);
function route(){
  // A route exists if either R1-R2-R3 or the direct R1-R3 backup link is available.
  if(links.link12 && links.link23) return {name:"Primary",desc:"R1 → R2 → R3",available:true};
  if(links.link13) return {name:"Backup",desc:"R1 → R3",available:true};
  return {name:"Unavailable",desc:"No complete route",available:false};
}
function log(message,type="success"){
  const row=document.createElement("div"); row.className="log-entry";
  const time=new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",second:"2-digit"});
  const label=type==="error"?"FAIL":type==="warning"?"EVENT":"INFO";
  row.innerHTML=`<time>${time}</time><span></span><b class="tag ${type}">${label}</b>`;
  row.querySelector("span").textContent=message; $("eventLog").prepend(row);
}
function update(){
  const r=route(), up=Object.values(links).filter(Boolean).length;
  $("linksUp").textContent=`${up} / 3`; $("routeName").textContent=r.name;
  $("routeDescription").textContent=r.desc; $("commStatus").textContent=r.available?"Available":"Interrupted";
  $("commStatus").className=r.available?"good":"";
  $("networkStatus").innerHTML=`<i></i> ${r.available?"Network Operational":"Communication Interrupted"}`;
  $("networkStatus").style.color=r.available?"#15966b":"#d94b55";
  $("networkStatus").style.background=r.available?"#e9f8f2":"#fff0f0";
  $("failoverCount").textContent=failovers;
  Object.keys(links).forEach(id=>$(id).classList.toggle("failed",!links[id]));
  $("pingResult").textContent=r.available?`Route available: ${r.desc}.`:"No working route between PC-A and PC-B.";
}
$("failBtn").addEventListener("click",()=>{
  const id=$("failureSelect").value;
  if(!links[id]){log("Selected link is already down.","warning");return;}
  links[id]=false;
  const r=route();
  if(r.available && r.name==="Backup"){failovers++;log(`${id==="link12"?"R1–R2":id==="link23"?"R2–R3":"R1–R3"} link failed. Traffic switched to backup route R1 → R3.`,"warning");}
  else if(r.available){log("Link failed. Primary route remains available through the remaining path.","warning");}
  else{log("Link failed. No complete route remains; communication is interrupted.","error");}
  update();
});
$("restoreBtn").addEventListener("click",()=>{
  const hadFailure=Object.values(links).some(v=>!v);
  Object.keys(links).forEach(k=>links[k]=true);
  update(); $("pingResult").textContent="All links restored. Primary route is available.";
  log(hadFailure?"All network links restored. Primary route is active again.":"All links are already active.","success");
});
$("pingBtn").addEventListener("click",()=>{
  const r=route();
  if(r.available){$("pingResult").textContent=`Reply from PC-B: simulated success. Route: ${r.desc}.`;log(`Ping PC-A → PC-B successful using ${r.name.toLowerCase()} route.`,"success");}
  else{$("pingResult").textContent="Request timed out: no route is available.";log("Ping PC-A → PC-B failed. No complete route.","error");}
});
$("clearLog").addEventListener("click",()=>{$("eventLog").innerHTML="";log("Event log cleared.","success");});
update();
