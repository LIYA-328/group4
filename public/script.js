// Smooth stars background
const canvas = document.getElementById('bg-stars');
const ctx = canvas.getContext('2d');
let stars = [];
function resize(){canvas.width=innerWidth; canvas.height=innerHeight;}
addEventListener('resize', resize); resize();
for(let i=0;i<150;i++){stars.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,z:Math.random()*1+0.2,r:Math.random()*1.4})}
function tick(){ctx.clearRect(0,0,canvas.width,canvas.height); for(const s of stars){ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(55,243,255,${0.2+s.z*0.6})`;ctx.fill(); s.x+= (s.z*0.3); if(s.x>canvas.width){s.x=0; s.y=Math.random()*canvas.height}} requestAnimationFrame(tick)} tick();

// Intersection animations
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } });
},{ threshold:.15 });
document.querySelectorAll('.fade-in').forEach(el=> io.observe(el));