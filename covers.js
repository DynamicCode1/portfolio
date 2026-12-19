// Fixed seeds keep the artwork consistent between visits.
let seed=293;
function random(){
  seed = seed * 16807 % 2147483647;
  return seed/2147483647;
}
function noise(count,scale){
  const values=Array.from({length:Math.ceil(count/scale)+1},()=>random()-.5);
  return Array.from({length:count},(_,i)=>{
    let n=Math.floor(i/scale);
    return values[n]+(values[n+1]-values[n])*(i/scale-n);
  });
}
function gradient(c,colors){
  const g=c.createLinearGradient(0,0,0,c.canvas.height);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
  c.fillStyle=g;c.fillRect(0,0,c.canvas.width,c.canvas.height);
}
function mountains(c){
  gradient(c,['#163660','#3874bb','#8ec9f0','#dae9fc']);
  for(let i=0;i<95;i++){
    c.fillStyle='rgba(255,255,255,'+random()+')';
    c.fillRect(Math.floor(random()*320),Math.floor(random()*100),1,1);
  }
  for(let i=0;i<17;i++){
    let x=Math.floor(random()*320), y=Math.floor(54+random()*59);
    c.fillStyle='#e4f4ff55';
    for(let j=0;j<7;j++)c.fillRect(x+Math.floor(random()*35),y+Math.floor(random()*4),Math.floor(random()*22),1);
  }
  function ridge(points,base,light,snow){
    const offsets=[1,3,8,20].map(s=>noise(320,s));
    const heights=Array.from({length:320},(_,x)=>{
      let i=points.findIndex(([a])=>a>x);
      let [x1,y1]=points[i-1],[x2,y2]=points[i];
      return Math.round(y1+(y2-y1)*(x-x1)/(x2-x1)+offsets.reduce((v,n,j)=>v+n[x]*(2+j*2),0));
    });
    for(let x=0;x<320;x++){
      c.fillStyle=base;c.fillRect(x,heights[x],1,200);
    }
    for(let x=0;x<320;x++){
      const h=heights[x], slope=heights[Math.max(0,x-5)]-h;
      let length=Math.max(0,Math.round(5+2*slope+random()*8));
      for(let j=0;j<length;j++){
        c.fillStyle=snow&&j<length*.46&&h+j<125?snow:light;
        if(random()>.07+j/length*.32)c.fillRect(x-Math.floor(j*.61),h+j,1,1);
      }
    }
  }
  ridge([[0,98],[35,78],[73,112],[97,101],[158,125],[212,111],[229,116],[269,83],[295,103],[320,86]],'#639fdb','#a0c8ef','#d1edff');
  ridge([[0,74],[41,114],[63,104],[120,144],[153,124],[185,140],[228,119],[240,124],[296,68],[320,93]],'#2c64ae','#689ee2','#e0f4ff');
  ridge([[0,96],[53,133],[85,128],[158,161],[204,138],[238,143],[285,110],[320,114]],'#163d82','#316cc0');
  ridge([[0,120],[56,153],[86,146],[178,184],[239,157],[320,126]],'#0c2455','#153774');
}
function swarm(c){
  gradient(c,['#ff9352','#ff7235','#f54d14']);
  c.fillStyle='#38130019';
  for(let i=0;i<40000;i++)c.fillRect(random()*960,random()*540,1,1);
  for(let layer=0;layer<2;layer++){
    let prev=[];
    for(let j=0;j<30;j++){
      let row=[];
      for(let i=0;i<=68;i++){
        const x=i*16-40+j*2;
        const y= (layer?530:460) + (layer?65:68)*Math.sin(i*.097+1.8+layer*2+j*.083)
          - Math.pow((x-480)/480,2)*(layer?110:230) + j*6;
        row.push([x,y]);
        c.strokeStyle=layer?'#39110490':'#50160487';c.lineWidth=1.2;
        c.beginPath();
        if(i)c.moveTo(...row[i-1]);
        c.lineTo(x,y);
        if(j)c.lineTo(...prev[i]);
        c.stroke();
        if(i%3===0&&j%3===0){
          c.fillStyle='#291208';c.fillRect(x-2,y-2,4,4);
        }
      }
      prev=row;
    }
  }
}
mountains(document.querySelector('#mountains').getContext('2d'));
swarm(document.querySelector('#swarm').getContext('2d'));
