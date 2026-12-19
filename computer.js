// Each unit is a single pixel in the illustration.
const computer = document.querySelector('#computer');
const canvas = computer.querySelector('canvas');
const ctx = canvas.getContext('2d');
const ink = '#25231f', dark = '#615e54', shade = '#928d80', mid = '#bdb7a7',
  light = '#e5dfce', white = '#fff9e7', orange = '#ff6125';
function box(x,y,w,h,c) {
  ctx.fillStyle=c;
  ctx.fillRect(x,y,w,h);
}
function round(x,y,w,h,r,c) {
  for(let i=0;i<h;i++){
    const inset=Math.max(0,r-Math.min(i,h-i-1));
    box(x+inset,y+i,w-inset*2,1,c);
  }
}
function line(x,y,X,Y,w,c){
  const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);
  for(let i=0;i<=n;i++) box(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),w,w,c);
}
function path(points,w,c){
  points.slice(1).forEach((p,i)=>line(...points[i],...p,w,c));
}
function dots(x,y,w,h,c){
  for(let j=0;j<h;j++) for(let i=j%2;i<w;i+=2)box(x+i,y+j,1,1,c);
}
function star(x,y,s,c){
  box(x-s,y,2*s+1,1,c);box(x,y-s,1,2*s+1,c);
  if(s>3) round(x-2,y-2,5,5,2,c);
  if(s>5) round(x-3,y-3,7,7,3,c);
}
function drawComputer(){
  for(let i=0;i<27;i++){
    const k=Math.round(Math.sqrt(1-((i-13)/13)**2)*94);
    dots(100-k,114+i,k*2,1,'#8c816639');
  }
  round(37,110,127,13,6,'#574f3f52');
  round(9,113,37,7,3,'#574f3f52');
  round(29,138,99,6,3,'#574f3f52');
  round(143,133,27,5,2,'#574f3f52');
  // Cables
  path([[57,98],[42,102],[38,111],[39,118],[46,123],[60,125]],2,ink);
  path([[147,101],[168,101],[180,104],[184,109],[184,115],[180,120],[162,123],[158,127]],2,ink);
  // Plinth and receding right edge
  round(54,105,81,17,3,ink);box(57,110,75,9,shade);
  for(let i=0;i<22;i++){
    box(134+i,98-Math.floor(i/2),1,23-Math.floor(i/4),ink);
    if(i<19)box(134+i,99-Math.floor(i/2),1,19-Math.floor(i/4),dark);
  }
  for(let i=0;i<24;i++){
    const top=15-Math.floor(i/3), bottom=116-Math.floor(i*.62);
    box(132+i,top,1,bottom-top,ink);
    box(132+i,top+3,1,bottom-top-6,shade);
  }
  // Top panel
  for(let i=0;i<9;i++) box(52+i*3,15-i,80,4,ink);
  round(139,7,20,94,4,ink);
  round(138,10,18,89,3,shade);
  for(let i=0;i<7;i++) box(59+i*3,16-i,76,1,white);
  for(let i=0;i<20;i++){
    const y=10+Math.floor(i/3);
    box(151-i,y,1,9,mid);
    box(151-i,y,1,2,light);
    box(153-i,98+Math.floor(i*.65),1,2,dark);
  }
  box(154,14,2,83,dark);
  for(let i=0;i<5;i++){
    const x=139+i*3;
    box(x,26-i,2,17,dark);box(x,26-i,1,16,ink);
    box(x,43-i,2,1,mid);
    box(x,88-2*i,2,13,dark);box(x,88-2*i,1,12,ink);
  }
  dots(138,67,15,12,'#7e796c');
  dots(139,79,7,5,'#7e796c');
  // Beige shell and chamfered bezel
  round(46,15,92,102,5,ink);
  round(49,18,86,96,4,mid);
  round(49,18,83,93,3,white);
  round(52,21,80,90,2,light);
  box(132,22,2,88,shade);
  dots(122,106,10,5,mid);
  round(55,25,74,62,5,white);
  round(55,24,74,61,5,shade);
  round(57,26,70,58,4,dark);
  round(58,29,69,55,4,mid);
  round(59,28,66,54,6,'#161715');
  round(61,31,62,49,5,'#262824');
  round(63,33,58,45,5,'#20221f');
  path([[63,43],[63,37],[67,33],[79,33]],2,'#46473f');
  box(66,36,5,1,'#66665b');
  // Drive, status lamp and badge
  box(95,95,31,5,white);box(95,94,31,4,shade);box(96,95,29,3,ink);
  box(115,101,8,2,shade);box(116,101,5,1,orange);
  box(57,94,10,10,white);box(57,94,9,9,shade);box(58,95,8,8,mid);
  [orange,'#f3a447','#819660','#508188'].forEach((c,i)=>box(59,96+i*1,6,1,c));
  box(60,100,4,1,'#78668f');
  // Keyboard
  for(let i=0;i<19;i++){
    let x=45-i;
    box(x,123+i,91,3,ink);
    if(i>1 && i<17)box(x+3,123+i,85,1,i<14?mid:shade);
  }
  box(29,138,84,3,shade);box(29,138,84,1,white);
  line(114,139,132,124,2,ink);
  for(let row=0;row<3;row++){
    const y=126+row*4;
    for(let col=0;col<13;col++){
      if(row===2 && col>2 && col<9)continue;
      const x=46+col*6-row*4, w=row===2&&col===2?41:5;
      box(x-1,y+1,w,3,dark);box(x,y,w,2,white);box(x-1,y+1,w,1,light);
    }
  }
  // Mouse
  round(143,122,24,15,5,ink);round(146,124,18,11,3,shade);
  round(146,124,16,8,3,light);box(150,124,10,2,white);
  line(147,129,161,129,1,dark);line(155,124,153,129,1,dark);
  plant();
}
function plant(){
  const green='#708147',deep='#415432',lime='#a2ae62';
  function leaf(points,c){
    path(points,5,ink);path(points.map(([x,y])=>[x+1,y+1]),3,c);
  }
  leaf([[24,90],[22,75],[15,67],[12,67]],green);
  leaf([[25,91],[30,75],[36,70],[39,70],[37,75],[31,80]],deep);
  leaf([[23,91],[24,69],[27,61],[29,60],[29,68],[26,74]],green);
  leaf([[23,91],[15,81],[8,79],[13,85],[19,86]],lime);
  leaf([[25,92],[34,84],[39,84],[35,89]],green);
  box(27,65,1,6,lime);box(17,71,2,2,lime);
  for(let i=0;i<23;i++){
    let d=Math.floor(i/6);
    box(13+d,94+i,27-2*d,1,ink);
    if(i<21){
      box(15+d,94+i,23-2*d,1,'#b24927');
      box(15+d,94+i,17-d,1,'#ef7338');
      box(16+d,94+i,3,1,'#ffa062');
    }
  }
  round(11,92,31,9,2,ink);box(13,94,27,5,'#b24927');
  box(13,94,21,5,'#f37b42');box(14,94,19,1,'#ffbd83');box(16,95,3,3,'#ffac72');
}
drawComputer();
const base=ctx.getImageData(0,0,200,152);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let mood=0,dx=0,dy=0,blinking=false,phase=false;
function paint(){
  ctx.putImageData(base,0,0);
  star(27,phase?30:31,6,orange);
  star(171,66,4,inkColor());
  star(181,phase?46:44,6,orange);
  star(39,43,2,inkColor());
  ctx.save();
  ctx.translate(92+dx,54+dy);
  ctx.shadowColor='#ff712575';ctx.shadowBlur=4;
  const amber='#ff853d';
  for(const x of [-13,8]){
    if(blinking)box(x,0,6,2,amber);
    else if(mood===1){
      path([[x-2,-6],[x,-4],[x+2,-6],[x+4,-6],[x+4,-3],[x,1],[x-3,-3],[x-3,-6]],3,amber);
      box(x-1,-3,5,4,amber);
    }else if(mood===2)path([[x-2,-2],[x+1,-5],[x+4,-2]],3,amber);
    else round(x,-8,5,10,1,amber);
  }
  path([[-8,7],[-8,9],[-5,9],[-5,11],[3,11],[3,9],[6,9],[6,7]],3,amber);
  ctx.restore();
}
function inkColor(){return document.documentElement.dataset.theme==='dark'?light:ink}
paint();
computer.addEventListener('click',()=>{mood=(mood+1)%3;paint()});
document.addEventListener('pointermove',e=>{
  if(motion.matches||e.pointerType==='touch')return;
  const b=canvas.getBoundingClientRect();
  const x=Math.round(4*Math.tanh((e.clientX-b.left-b.width*.46)/260));
  const y=Math.round(3*Math.tanh((e.clientY-b.top-b.height*.36)/190));
  if(x!==dx||y!==dy){dx=x;dy=y;paint()}
});
setInterval(()=>{
  if(document.hidden||motion.matches)return;
  phase=!phase;blinking=true;paint();
  setTimeout(()=>{blinking=false;paint()},140);
},3900);
