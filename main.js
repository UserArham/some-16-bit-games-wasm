(() => {
  "use strict";
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const overlay = document.getElementById("overlay");
  const startButton = document.getElementById("start-button");
  const status = document.getElementById("status");
  const coinCount = document.getElementById("coin-count");
  const scoreLabel = document.getElementById("score");
  const W = canvas.width, H = canvas.height;
  const PLAYER_W = 30, PLAYER_H = 38;
  const keys = new Set();
  const platforms = [
    {x:0,y:440,w:420,h:100},{x:490,y:390,w:190,h:24},
    {x:740,y:335,w:180,h:24},{x:1010,y:405,w:210,h:24},
    {x:1320,y:350,w:190,h:24},{x:1600,y:430,w:430,h:100},
    {x:1780,y:345,w:150,h:22},{x:2070,y:390,w:210,h:24},
    {x:2380,y:330,w:190,h:24},{x:2670,y:430,w:500,h:100}
  ];
  const coinSpots = [[170,400],[550,350],[800,295],[1090,365],[1380,310],[1820,305],[2140,350],[2440,290],[2810,390]];
  let coins = [], api = null, running = false, gameOver = false;
  let camera = 0, score = 0, lastTime = 0, elapsed = 0, facing = 1;
  const goalX = 3030;
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v));

  function resetGame() {
    api.reset(); camera = 0; score = 0; elapsed = 0; gameOver = false;
    coins = coinSpots.map(([x,y]) => ({x,y,taken:false}));
    coinCount.textContent = "0"; scoreLabel.textContent = "0000";
  }
  function setOverlay(title,copy,button) {
    document.getElementById("overlay-title").textContent = title;
    document.getElementById("overlay-copy").textContent = copy;
    startButton.textContent = button; overlay.classList.remove("hidden");
  }
  function startGame() {
    if (!api) return;
    resetGame(); running = true; overlay.classList.add("hidden");
    lastTime = performance.now(); requestAnimationFrame(loop);
  }
  function input() {
    api.set_input(keys.has("ArrowLeft")||keys.has("a")||keys.has("A")?1:0,
      keys.has("ArrowRight")||keys.has("d")||keys.has("D")?1:0);
  }
  window.addEventListener("keydown", e => {
    if (["ArrowLeft","ArrowRight","ArrowUp"," "].includes(e.key)) e.preventDefault();
    keys.add(e.key);
    if ((e.key===" "||e.key==="ArrowUp"||e.key==="w"||e.key==="W") && running) api.jump();
    if ((e.key==="Enter"||e.key===" ") && !running && api && !overlay.classList.contains("hidden")) startGame();
    input();
  });
  window.addEventListener("keyup", e => { keys.delete(e.key); input(); });
  window.addEventListener("blur", () => { keys.clear(); if(api) input(); });
  startButton.addEventListener("click", startGame);

  function drawBackground() {
    const sky = ctx.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,"#79c8ee"); sky.addColorStop(1,"#d0f1d6");
    ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);
    // Distant hills
    for(let i=0;i<7;i++){
      const x=((i*210-camera*.22)%1500+1500)%1500-100;
      ctx.fillStyle=i%2?"#83c9a1":"#6db58f";
      ctx.beginPath();ctx.arc(x,390,145,Math.PI,0);ctx.fill();
    }
    // Clouds
    for(let i=0;i<8;i++){
      const x=((i*190-camera*.12)%1300+1300)%1300-100;
      ctx.fillStyle="#ffffffb8";ctx.beginPath();ctx.arc(x,90+(i%3)*35,22,0,Math.PI*2);
      ctx.arc(x+25,82+(i%3)*35,29,0,Math.PI*2);ctx.arc(x+53,94+(i%3)*35,19,0,Math.PI*2);ctx.fill();
    }
  }
  function drawPlatform(p) {
    const x=Math.round(p.x-camera);
    if(x+p.w<0||x>W)return;
    ctx.fillStyle="#80512f";ctx.fillRect(x,p.y,p.w,p.h);
    ctx.fillStyle="#49a85d";ctx.fillRect(x,p.y,p.w,9);
    ctx.fillStyle="#8bd66c";
    for(let i=4;i<p.w;i+=24)ctx.fillRect(x+i,p.y+2,9,3);
    ctx.fillStyle="#633e2b";for(let i=10;i<p.w;i+=38)ctx.fillRect(x+i,p.y+20,5,5);
  }
  function drawPlayer(x,y) {
    const px=Math.round(x-camera), py=Math.round(y);
    ctx.fillStyle="#18344c";ctx.fillRect(px+4,py+32,9,6);ctx.fillRect(px+19,py+32,9,6);
    ctx.fillStyle="#e95f52";ctx.fillRect(px+3,py+13,25,20);
    ctx.fillStyle="#f4c49a";ctx.fillRect(px+6,py+2,21,17);
    ctx.fillStyle="#49352f";ctx.fillRect(px+4,py,23,7);ctx.fillRect(px+22,py+6,7,5);
    ctx.fillStyle="#26384b";ctx.fillRect(px+(facing>0?20:8),py+8,4,5);
    ctx.fillStyle="#fff";ctx.fillRect(px+(facing>0?21:9),py+8,2,2);
    ctx.fillStyle="#e95f52";ctx.fillRect(px,py+19,5,11);ctx.fillRect(px+26,py+19,5,11);
  }
  function drawCoin(c) {
    const bob=Math.sin(elapsed*5+c.x)*4, x=c.x-camera, y=c.y+bob;
    ctx.fillStyle="#9c681d";ctx.beginPath();ctx.ellipse(x,y,9,12,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#ffd34e";ctx.beginPath();ctx.ellipse(x,y-1,6,9,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#fff0a0";ctx.fillRect(x-2,y-6,3,5);
  }
  function drawGoal() {
    const x=goalX-camera;
    ctx.fillStyle="#e8edf0";ctx.fillRect(x,315,7,125);
    ctx.fillStyle="#f05d62";ctx.beginPath();ctx.moveTo(x+7,317);ctx.lineTo(x+65,333);ctx.lineTo(x+7,350);ctx.fill();
  }
  function render(x,y) {
    drawBackground();
    platforms.forEach(drawPlatform);
    coins.filter(c=>!c.taken).forEach(drawCoin);
    drawGoal(); drawPlayer(x,y);
    // Tiny HUD hint
    ctx.fillStyle="#17334a";ctx.font="bold 13px system-ui";ctx.fillText("GREENLIGHT VALLEY",18,26);
  }
  function loop(now) {
    if(!running)return;
    const dt=Math.min((now-lastTime)/1000,.033);lastTime=now;elapsed+=dt;
    api.update(dt);
    let x=api.get_x(), y=api.get_y(), oldY=y-api.get_vy()*dt;
    // Resolve one-way platform tops while falling.
    if(api.get_vy()>=0){
      for(const p of platforms){
        const overlaps=x+PLAYER_W>p.x && x<p.x+p.w;
        if(overlaps && oldY+PLAYER_H<=p.y+5 && y+PLAYER_H>=p.y){
          api.land(p.y-PLAYER_H); y=api.get_y(); break;
        }
      }
    }
    if(y>H+150){running=false;setOverlay("Whoops!","You fell off the trail. Give it another try.","Try again");render(x,y);}
    if(x<0){api.set_x(0);x=0;}
    if(x>goalX+50){running=false;setOverlay("Level complete!","You reached the flag with "+score+" points.","Play again");}
    for(const c of coins){
      if(!c.taken && Math.abs((x+PLAYER_W/2)-c.x)<23 && Math.abs((y+PLAYER_H/2)-c.y)<28){
        c.taken=true;score+=100;coinCount.textContent=String(coins.filter(v=>v.taken).length);
        scoreLabel.textContent=String(score).padStart(4,"0");
      }
    }
    facing=api.get_vx()<0?-1:api.get_vx()>0?1:facing;
    camera=clamp(x-W*.36,0,goalX-W*.55);
    render(x,y);
    if(running)requestAnimationFrame(loop);
  }
  async function boot() {
    try {
      if(typeof WabtModule!=="function")throw new Error("WAT compiler did not load. Check your internet connection and refresh.");
      const wabt=await WabtModule();
      const response=await fetch("src/game.wat");
      if(!response.ok)throw new Error("Could not load src/game.wat ("+response.status+").");
      const source=await response.text();
      const parsed=wabt.parseWat("game.wat",source,{});
      const binary=parsed.toBinary({log:false,write_debug_names:true});
      const result=await WebAssembly.instantiate(binary.buffer,{});
      api=result.instance.exports;
      status.textContent="WebAssembly ready · WAT compiled in browser";
      resetGame();render(api.get_x(),api.get_y());
      setOverlay("Ready, player one?","Run, jump, collect coins, and reach the flag.","Start game");
    } catch(error) {
      console.error(error);status.textContent="Engine failed to load";
      setOverlay("Could not start the game",error.message,"Reload page");
      startButton.onclick=()=>location.reload();
    }
  }
  boot();
})();
