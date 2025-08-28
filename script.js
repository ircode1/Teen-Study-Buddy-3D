// ---- Pomodoro ----
let time=25*60,timerInterval;
const timer=document.getElementById("timer");

function startTimer(){
  if(timerInterval) return;
  timerInterval=setInterval(()=>{
    const m=Math.floor(time/60),s=time%60;
    timer.textContent=`${m}:${s<10?"0":""}${s}`;
    if(time--<0){clearInterval(timerInterval);timerInterval=null;alert("Time’s up! 🌿")}
  },1000);
}
function resetTimer(){clearInterval(timerInterval);timerInterval=null;time=25*60;timer.textContent="25:00"}

// ---- Quotes ----
const quotes=["Believe in yourself! 💪","Small steps lead to success 🚀","Stay positive ✨","Don’t give up ⏳","Focus on progress 🎯",  "Dream big, start small, act now! 🌟",  "You are stronger than you think! 💪",  "Consistency is the key to mastery. 🗝️",];
function newQuote(){document.getElementById("quote").textContent=quotes[Math.floor(Math.random()*quotes.length)]}

// ---- Notes ----
function saveNotes(){localStorage.setItem("teenNotes",document.getElementById("notes").value);alert("Notes saved ✅")}

// ---- 3D Enter + Particle ----
function enterStagger(){
  document.querySelectorAll(".layer-pop").forEach((el,i)=>{el.classList.remove("in");void el.offsetWidth;setTimeout(()=>el.classList.add("in"),i*80)});
  document.querySelectorAll(".card").forEach((el,i)=>{el.classList.remove("in");void el.offsetWidth;setTimeout(()=>el.classList.add("in"),i*90+120)});
  particleBurst(120);
}
function particleBurst(count=80){
  const box=document.getElementById("burst"),W=innerWidth,H=innerHeight;
  for(let i=0;i<count;i++){
    const s=document.createElement("div");s.className="spark";
    if(Math.random()<0.35)s.classList.add("circle");
    if(Math.random()<0.25)s.classList.add("long");
    const ox=W*(0.35+Math.random()*0.3),oy=H*(0.25+Math.random()*0.15),
          angle=Math.random()*Math.PI*2,speed=160+Math.random()*520,
          dx=Math.cos(angle)*speed,dy=Math.sin(angle)*speed,
          rot=(Math.random()*720-360)+"deg",dur=(0.35+Math.random()*0.55).toFixed(2)+"s";
    s.style.left=ox+"px";s.style.top=oy+"px";
    s.style.setProperty("--dx",dx+"px");s.style.setProperty("--dy",dy+"px");s.style.setProperty("--rot",rot);s.style.setProperty("--dur",dur);
    box.appendChild(s);s.addEventListener("animationend",()=>s.remove());
  }
}

// ---- Card Tilt ----
function attachTilt(){
  document.querySelectorAll("[data-tilt]").forEach(card=>{
    const damp=18,resetDelay=120;
    card.addEventListener("mousemove",e=>{
      const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      card.classList.add("is-tilting");
      card.style.transform=`rotateX(${(0.5-y)*damp}deg) rotateY(${(x-0.5)*damp}deg) translateZ(0)`;
    });
    card.addEventListener("mouseleave",()=>{
      card.classList.remove("is-tilting");
      card.style.transition="transform .35s ease";card.style.transform="translateZ(0) rotateX(0) rotateY(0)";
      setTimeout(()=>card.style.transition="",resetDelay);
    });
  });
}

// ---- Init ----
window.addEventListener("DOMContentLoaded",()=>{
  const saved=localStorage.getItem("teenNotes");
  if(saved)document.getElementById("notes").value=saved;
  attachTilt();enterStagger();
  document.getElementById("replay").addEventListener("click",()=>enterStagger());
});

