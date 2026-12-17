const { chromium }=require('playwright');
const { pathToFileURL }=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:960,height:540}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
  await page.waitForFunction(()=>typeof render==='function'&&typeof gl!=='undefined'&&!!gl);
  const result=await page.evaluate(()=>{
   const result=[];for(const q of [1,.72,.5,1]){
    quality=q;render(.016);gl.finish();
    const errors=[];for(let i=0;i<16;i++){const e=gl.getError();if(e===gl.NO_ERROR)break;errors.push(e);}
    const pixel=new Uint8Array(4);gl.readPixels(canvas.width>>1,canvas.height>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
    result.push({q,width:canvas.width,post:!!prepareFX(canvas.width,canvas.height),shadow:!!prepareShadow(),hdr:!!fxPipe?.hdr,errors,pixel:Array.from(pixel)});
   }return result;
  });
  console.log(JSON.stringify(result,null,2));
  if(errors.length||result.some(r=>r.errors.length||r.pixel[3]!==255||r.pixel.slice(0,3).every(x=>x===0)))throw Error('Rendering errors: '+errors.join('; '));
  if(!result[0].post||!result[0].shadow||!result[1].post||result[1].shadow||result[2].post||result[2].shadow)throw Error('Unexpected graphics preset behavior');
  await page.evaluate(()=>{document.getElementById('overlay').style.display='none';render(.016);});
  await page.screenshot({path:'rend-smoke.png'});
  const gameplay=await page.evaluate(()=>{
    resetGame();start();quality=.72;P.x=forge.x;P.z=forge.z;P.y=0;P.essence=6;forgeChoice=1;
    if(!forgeSelected()||activeEssence!=='swift')throw Error('Forge selection failed');
    P.x=factionPost.x;P.z=factionPost.z;P.y=0;factionChoice=3;
    if(!supportFaction()||factionLeader()!==3)throw Error('Faction supply failed');
    P.x=bridgeNode.x;P.z=bridgeNode.z;P.y=bridgeNode.y;P.vy=0;P.ground=true;P.sight=true;P.sick=0;weaveIndex=2;
    if(!castPattern()||!bridge.active)throw Error('Bridge reconstruction failed');
    camYaw=Math.PI;keys.clear();keys.add('KeyW');for(let i=0;i<Math.ceil((bridgeCache.z-bridgeNode.z)/(5.7*.025));i++)update(.025);keys.clear();
    if(P.z<bridgeCache.z-1||Math.abs(P.y-bridge.y)>.15)throw Error('Bridge traversal failed');
    update(.01);interact();if(!bridge.rewarded)throw Error('Bridge reward failed');
    save();bridge.active=false;load();if(!bridge.active||!bridge.rewarded||activeEssence!=='swift')throw Error('Save state failed');
    render(.016);gl.finish();if(gl.getError()!==gl.NO_ERROR)throw Error('GL error in reconstructed world');
    return {bridge:bridge.active,reward:bridge.rewarded,essence:activeEssence,faction:factions[factionLeader()].name};
  });
  console.log('Real-browser gameplay:',JSON.stringify(gameplay));
  const woodland=await page.evaluate(()=>{
    resetGame();start();P.x=0;P.z=100;P.y=0;P.ground=true;P.vy=0;camYaw=Math.PI;keys.clear();keys.add('KeyW');for(let i=0;i<70;i++)update(.025);keys.clear();
    if(!forest.visited||enemies.length!==12)throw Error('Forest entry failed');
    P.x=forest.camp.x;P.z=forest.camp.z;P.y=0;factionChoice=4;
    if(!supplyContract())throw Error('Contract acceptance failed');
    const target=territories[contract.target];P.x=target.x;P.z=target.z;if(!supplyContract())throw Error('Contract delivery failed');
    P.sight=true;for(let n of forest.shrines){P.x=n.x;P.z=n.z;P.y=0;update(.01);interact();}
    if(forest.stage!==3)throw Error('Forest quest failed');
    P.x=0;P.z=175;P.y=0;eye=[0,4,168];camYaw=Math.PI;render(.016);gl.finish();
    if(gl.getError()!==gl.NO_ERROR)throw Error('GL error in forest');
    return {trees:forest.trees.length,memories:forest.stage,contract:contractDone[4],patrols:patrols.length};
  });
  console.log('Real-browser forest:',JSON.stringify(woodland));
  await page.screenshot({path:'rend-forest.png'});
  const conflict=await page.evaluate(()=>{
    P.x=forest.camp.x;P.z=forest.camp.z;P.y=0;factionChoice=3;if(!chooseAllegiance())throw Error('Pledge failed');
    const enemy=patrols[0];P.x=0;P.z=140;camYaw=0;enemy.x=0;enemy.z=138;enemy.hp=100;shotCooldown=0;P.weapon=1;P.stamina=100;
    attack();if(enemy.hp>=100||!enemy.aggro)throw Error('Faction combat failed');
    const mother=enemies.find(e=>e.guardian);hit(mother,65);if(mother.rootPhase!==2)throw Error('Mother phase failed');
    P.x=0;P.z=198;P.y=0;camYaw=Math.PI;eye=[0,4,191];render(.016);gl.finish();if(gl.getError()!==gl.NO_ERROR)throw Error('GL error at Mother encounter');
    return {allegiance,enemyHP:enemy.hp,motherPhase:mother.rootPhase,elevation:forestElevation(100,180)};
  });
  console.log('Real-browser conflict:',JSON.stringify(conflict));
  await page.screenshot({path:'rend-mother.png'});
  const expanse=await page.evaluate(()=>{
    resetGame();start();P.x=0;P.z=235;P.y=0;P.vy=0;P.ground=true;camYaw=Math.PI;keys.clear();keys.add('KeyW');for(let i=0;i<45;i++)update(.025);keys.clear();
    if(!desert.visited||enemies.length!==15)throw Error('Desert entry failed');
    P.x=0;P.z=251;P.y=0;P.essence=10;merchantChoice=0;if(!buyMerchant())throw Error('Gravhammer purchase failed');merchantChoice=1;if(!buyMerchant())throw Error('Threadbow purchase failed');
    P.sight=true;for(let n of desert.obelisks){P.x=n.x;P.z=n.z;desertInteract();}
    if(desert.stage!==2||weaponOwned.length!==4)throw Error('Desert progression failed');
    P.x=0;P.z=301;P.y=0;desert.clock=55;tickDesert(.01);camYaw=Math.PI;eye=[0,4,294];render(.016);gl.finish();
    if(gl.getError()!==gl.NO_ERROR)throw Error('GL error in Ashen Expanse');
    return {weapons:weaponOwned,echoes:desert.stage,storm:desert.storm};
  });
  console.log('Real-browser expanse:',JSON.stringify(expanse));
  await page.screenshot({path:'rend-desert.png'});




  const v013=await page.evaluate(()=>{
    resetGame();start();P.x=4;P.z=251;P.y=0;P.essence=10;
    if(!v013Interact()||!v013.recruited.includes('rook'))throw Error('Companion recruitment failed');
    P.x=0;P.z=260;if(!v013Interact()||!v013.convoy.started)throw Error('Convoy start failed');
    enemies.forEach(e=>e.hp=0);v013.convoy.z=343;v013ConvoyTick(1);
    if(!v013.convoy.done)throw Error('Convoy completion failed');
    desert.stage=2;v013SpawnBoss();const boss=enemies.find(e=>e.walkingHorizon);
    if(!boss||boss.hp!==680)throw Error('Walking Horizon spawn failed');
    P.x=0;P.z=348;P.y=0;render(.016);gl.finish();
    if(gl.getError()!==gl.NO_ERROR)throw Error('GL error rendering Walking Horizon');
    hit(boss,1000,'aether');if(!v013.bossDefeated)throw Error('Walking Horizon defeat failed');
    desert.stage=3;P.essence=10;if(!v013Interact()||!v013.skyshipBuilt)throw Error('Skyship construction failed');
    keyAction('KeyO');if(!v013.flying)throw Error('Skyship boarding failed');
    v013.ship.y=25;v013FlightTick(.016);
    if(!v013.crownVisited)throw Error('Crown of Clouds discovery failed');
    for(const n of v013.cloudNodes){v013.ship.x=n.x;v013.ship.y=n.y;v013.ship.z=n.z;P.x=n.x;P.y=n.y;P.z=n.z;if(!v013Interact()||!n.active)throw Error('Cloud beacon failed');}
    const support=streetProps.find(p=>p.support&&p.hp>0);if(!support)throw Error('Cloud supports missing');
    breakProp(support,1000);if(streetProps.filter(p=>p.support).some(p=>p.hp>0))throw Error('Structural collapse failed');
    render(.016);gl.finish();if(gl.getError()!==gl.NO_ERROR)throw Error('GL error rendering v0.13 systems');
    return {companion:v013.recruited[0],convoy:v013.convoy.done,boss:v013.bossDefeated,skyship:v013.skyshipBuilt,crown:v013.cloudNodes.filter(n=>n.active).length,collapsed:streetProps.filter(p=>p.support&&p.hp<=0).length};
  });
  console.log('Real-browser v0.13:',JSON.stringify(v013));
\n  if(errors.length)throw Error(errors.join('; '));

 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
