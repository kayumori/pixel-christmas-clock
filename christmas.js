(function(){
  'use strict';
  var scene=document.getElementById('track');
  var canvas=document.getElementById('snowfall');
  var ctx=canvas.getContext('2d');
  var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  var width=0,height=0,flakes=[],raf=0,last=0,dark=false;
  var params=new URLSearchParams(location.search);
  var enabled=params.get('snow')!=='off';
  function random(seed){var n=Math.sin(seed*127.1+311.7)*43758.5453;return n-Math.floor(n)}
  function resize(){
    width=scene.clientWidth;height=scene.clientHeight;
    var dpr=Math.min(2,window.devicePixelRatio||1);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    dark=document.documentElement.getAttribute('data-theme')==='dark';
    var count=Math.min(130,Math.max(18,Math.floor(width*height/3800)));
    flakes=Array.from({length:count},function(_,i){return{
      x:random(i+1)*width,y:random(i+401)*height,
      size:i%7===0?2:1,speed:7+random(i+33)*14,
      drift:random(i+70)*6-3,opacity:.25+random(i+188)*.55
    }});
    draw(0);
  }
  function draw(delta){
    ctx.clearRect(0,0,width,height);
    if(!enabled)return;
    ctx.fillStyle=dark?'#f7f8fa':'#a9b6bc';
    flakes.forEach(function(f,i){
      if(!motion.matches){
        f.y=(f.y+f.speed*delta)%(height+4);
        f.x=(f.x+(f.drift+Math.sin(f.y/35+i)*3)*delta+width+4)%(width+4);
      }
      ctx.globalAlpha=f.opacity*(dark?1:.7);
      ctx.fillRect(Math.round(f.x),Math.round(f.y),f.size,f.size);
      if(i%13===0){ctx.fillRect(Math.round(f.x)-1,Math.round(f.y)+1,3,1);ctx.fillRect(Math.round(f.x),Math.round(f.y)-1,1,3)}
    });
    ctx.globalAlpha=1;
  }
  function animate(now){
    raf=0;
    if(document.hidden||!enabled)return;
    if(now-last>=40){draw(Math.min(.1,(now-last)/1000));last=now}
    if(!motion.matches)raf=requestAnimationFrame(animate);
  }
  function resume(){
    if(raf)cancelAnimationFrame(raf);
    raf=0;last=performance.now();
    if(!document.hidden&&enabled){draw(0);if(!motion.matches)raf=requestAnimationFrame(animate)}
  }
  new ResizeObserver(resize).observe(scene);
  new MutationObserver(function(){dark=document.documentElement.getAttribute('data-theme')==='dark';draw(0)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  motion.addEventListener('change',resume);
  document.addEventListener('visibilitychange',resume);
  resize();resume();
})();
