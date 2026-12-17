const fs=require('node:fs');

function verify(source,mode='fallback'){
const elements=new Map(),noop=()=>{};let staticUploads=0,framebufferChecks=0;
const gl=new Proxy({FRAMEBUFFER_COMPLETE:mode==='fallback'?undefined:36053,checkFramebufferStatus:()=>{framebufferChecks++;return mode==='broken'?0:36053},getExtension:()=>mode==='hdr'?{}:null,createFramebuffer:()=>({}),createTexture:()=>({}),createRenderbuffer:()=>({}),STATIC_DRAW:35044,DYNAMIC_DRAW:35048,bufferData:(_target,_data,usage)=>{if(usage===35044)staticUploads++},getShaderParameter:()=>true,getProgramParameter:()=>true,createBuffer:()=>({}),createVertexArray:()=>({}),createShader:()=>({}),createProgram:()=>({}),getUniformLocation:()=>({})},{get:(o,k)=>k in o?o[k]:noop});
const ctx2=new Proxy({},{get:()=>noop});function elem(id){if(!elements.has(id))elements.set(id,{style:{},classList:{toggle:noop},addEventListener:noop,getContext:k=>k==='webgl2'?gl:ctx2,requestPointerLock:noop,value:'',width:0,height:0});return elements.get(id)}
const store={};const context={console:{log:noop,error:noop,warn:noop},Math,Float32Array,performance:{now:()=>0},document:{querySelector:()=>elem('world'),getElementById:elem,querySelectorAll:()=>[],addEventListener:noop,exitPointerLock:noop,createElement:()=>({style:{},appendChild:noop}),head:{appendChild:noop},body:{appendChild:noop}},window:{addEventListener:noop},matchMedia:()=>({matches:false}),requestAnimationFrame:noop,localStorage:{setItem:(k,v)=>store[k]=v,getItem:k=>store[k]},innerWidth:1280,innerHeight:720,devicePixelRatio:1,uploadCount:()=>staticUploads,testMode:mode,framebufferCount:()=>framebufferChecks};
const code=source.split('<script>')[1].split('</script>')[0];
const tests=`
const passed=[];function assert(name,value){if(!value)throw Error('FAIL '+name);passed.push(name);}
start();render(.016);
assert('world generated',buildings.length>40 && anchors.length>40 && enemies.length===8);
assert('sculpted mesh types registered',['torso','limb','head','plate','leaf'].every(k=>meshes[k]?.count>0&&meshes[k].count%3===0));
assert('crystal foliage generated',stat.leaf.length>0&&stat.leaf.length%16===0);
for(let k in dyn)dyn[k].length=0;humanoid(0,0,0,0,1);assert('Kaelen sculpted geometry',dyn.torso.length===16&&dyn.head.length>=32&&dyn.limb.length>=16);
for(let k in dyn)dyn[k].length=0;humanoid(0,0,0,0,1,true,false,false,true,{hit:0,windup:0});assert('distinct wraith geometry',dyn.crystal.length>=16*7&&dyn.head.length===16&&dyn.torso.length===16);
render(.016);
const firstUploads=uploadCount();render(.016);assert('static buffers reused',firstUploads>0&&uploadCount()===firstUploads);
assert('finite light matrix',lightMatrix(0,1,18).length===16&&lightMatrix(0,1,18).every(Number.isFinite));
assert('four local lights selected',nearLights(0,0,18).length===4&&nearLights(0,0,18).every(l=>l.p.length===4&&l.c.length===3));
if(testMode==='hdr'||testMode==='ldr'){assert('bloom and shadow targets initialized',fxPipe.scene.w===1280&&fxPipe.a.w===640&&!!shadowPipe);assert('correct HDR capability',fxPipe.hdr===(testMode==='hdr'));const checks=framebufferCount();render(.016);assert('targets cached',framebufferCount()===checks);quality=.72;render(.016);assert('performance target resized',fxPipe.scene.w===921&&prepareShadow()===null);quality=.5;render(.016);assert('low direct renderer',prepareFX(640,360)===null&&prepareShadow()===null);quality=1;render(.016);assert('high target restored',fxPipe.scene.w===1280&&!!prepareShadow());}else{assert('direct rendering fallback',prepareFX(1280,720)===null&&prepareShadow()===null);}
keys.add('KeyW');update(.1);keys.clear();assert('movement',P.z<18);
const before=P.stamina;P.ground=true;const beforeZ=P.z;keys.add('KeyW');keyAction('KeyC');keys.clear();assert('dodge costs stamina',dodgeTime>0&&P.stamina===before-20);const hp=P.health;damage(20);assert('dodge invulnerability',P.health===hp);update(.1);assert('dodge moves character',P.z<beforeZ);assert('dodge cooldown',!dodge());for(let i=0;i<16;i++)update(.05);assert('dodge ends',dodgeTime===0);damage(10);assert('damage resumes',P.health===hp-10);

P.x=0;P.z=18;P.y=0;P.weapon=1;P.stamina=100;P.shield=0;camYaw=0;
const foe=spawn(0,16.4);const prior=P.health;
update(.01);assert('enemy windup before damage',foe.windup>0&&P.health===prior);
update(.25);assert('windup delays damage',P.health===prior&&foe.windup>0);
assert('parry activates',parry()&&P.stamina<100);update(.25);assert('timed parry prevents strike and staggers',P.health===prior&&foe.stagger>0);
assert('parry cooldown',!parry());parryTime=0;parryCooldown=0;foe.stagger=0;foe.windup=.05;P.z=22;update(.1);assert('strike misses outside reach',P.health===prior);
P.z=18;foe.windup=.05;update(.1);assert('unparried strike damages',P.health===prior-8);
P.stamina=5;shotCooldown=0;P.attack=0;attack();assert('exhausted melee blocked',P.attack===0);
P.health=100;P.stamina=100;enemies.pop();
keyAction('KeyV');keyAction('KeyQ');assert('sight and weave',P.sight&&P.sick>=20);
P.x=anchor.x;P.z=anchor.z;P.y=0;update(.01);interact();assert('anchor recovery',P.sick===0);
P.x=echo.x;P.z=echo.z;P.y=0;P.sight=true;update(.01);interact();assert('echo progression',P.stage===1&&P.essence===1);
P.x=forge.x;P.z=forge.z;P.essence=2;update(.01);interact();assert('forge',P.forged&&P.essence===0);
P.x=relay.x;P.z=relay.z;update(.01);interact();assert('relay progression',P.stage===2);
P.x=gate.x;P.z=gate.z;hit(enemies.find(e=>e.boss),500);update(.01);interact();assert('quest completion',P.stage===4&&ended&&!playing);
P.stage=0;load();assert('save restoration',P.stage===4&&dodgeTime===0&&P.tether===null);
assert('three enterable buildings generated',interiors.length===3&&interiors.every(b=>b.walls.length===5));
assert('street wrecks and salvage props generated',wrecks.length>0&&streetProps.length>6);
const room=interiors[0];
assert('doorway open',!collides(room.x,room.z+room.d/2-.2,0));
assert('interior walkable',!collides(room.x,room.z,0));
assert('solid side wall',collides(room.x-room.w/2+.2,room.z,0));
assert('upper building solid',collides(room.x,room.z,room.ceiling+.2));
assert('roof accessible',floorY(room.x,room.z,room.h+.7)>=room.h);
assert('doorway line of sight',!blockedLine(room.x,room.z+room.d/2+1,room.x,room.z));
assert('wall blocks line of sight',blockedLine(room.x-room.w/2-1,room.z,room.x,room.z));
assert('wreck collision',collides(wrecks[0].x,wrecks[0].z,0));
const prop=streetProps.find(p=>p.id==='room-1');const propLoot=loot.length;
assert('crate intact collision',collides(prop.x,prop.z,0));
assert('partial damage retains prop',!breakProp(prop,10)&&prop.hp===35);
assert('destruction releases debris and loot',breakProp(prop,100)&&prop.hp===0&&debris.length===12&&loot.length===propLoot+1);
assert('destroyed crate clears collision',!collides(prop.x,prop.z,0));
assert('cannot destroy twice',!breakProp(prop,100)&&loot.length===propLoot+1);
start();P.x=room.cache.x;P.z=room.cache.z;P.y=0;let ess=P.essence;update(.01);interact();assert('interior memory reward',room.cache.taken&&P.essence===ess+2);
update(.01);interact();assert('cache rewards only once',P.essence===ess+2);
save();prop.hp=prop.max;room.cache.taken=false;load();assert('destroyed props and collected caches persist',prop.hp===0&&room.cache.taken);
P.sick=0;weave('shield');assert('Aether shockwave generated',spellFX.length===1&&spellFX[0].life>0);
for(let i=0;i<15;i++)update(.05);assert('shockwave expires',spellFX.length===0);
resetGame();assert('new expedition restores environment',prop.hp===prop.max&&!room.cache.taken&&debris.length===0);
assert('three two-storey rooms',interiors.every(b=>b.upper===4.2&&b.platforms.length>=3&&b.stairs.steps===18));
assert('upper room navigable',!collides(room.x,room.z,room.upper));
assert('upper platform supports player',floorY(room.upperCache.x,room.upperCache.z,room.upper)===room.upper);
start();P.x=room.stairs.x;P.z=room.stairs.start+.08;P.y=0;P.ground=true;P.vy=0;camYaw=0;keys.clear();keys.add('KeyW');for(let i=0;i<Math.ceil((room.stairs.start-room.stairs.end+.35)/(5.7*.025));i++)update(.025);keys.clear();
assert('walk up physical staircase',P.y>=room.upper-.25&&P.z<=room.stairs.end+.2);
const glass=streetProps.find(p=>p.id==='glass-1');assert('glass panel blocks upper floor',collides(glass.x,glass.z,room.upper));
const lootBeforeGlass=loot.length;assert('glass breaks without salvage duplication',breakProp(glass,100)&&loot.length===lootBeforeGlass&&!collides(glass.x,glass.z,room.upper));
P.x=room.upperCache.x;P.z=room.upperCache.z;P.y=room.upper;P.vy=0;let archiveEss=P.essence;update(.01);interact();assert('upper archive accessible and rewards player',room.upperCache.taken&&P.essence===archiveEss+2);
save();glass.hp=glass.max;room.upperCache.taken=false;load();assert('upper archive and glass persistence',room.upperCache.taken&&glass.hp===0);
assert('three creature species in city',Object.keys(creatureStats).every(k=>enemies.some(e=>e.species===k)));
for(let species of Object.keys(creatureStats)){const actor=enemies.find(e=>e.species===species);assert(species+' unique health and attack stats',actor.max===creatureStats[species].hp&&creatureStats[species].damage>0);for(let k in dyn)dyn[k].length=0;drawCreature(actor);assert(species+' model has articulated geometry',dyn.torso.length>0&&dyn.limb.length>=16&&dyn.head.length>0);}
render(.016);resetGame();assert('new expedition restores upper floor objects',!room.upperCache.taken&&glass.hp===glass.max);
start();P.x=0;P.z=18;P.y=0;P.sick=0;weaveIndex=0;modCooldown=0;
const bound=spawn(0,14);bound.windup=.4;
assert('bind cancels attack and immobilizes enemy',castPattern()&&bound.windup===0&&bound.stagger>=2&&P.sick===16);
assert('modular Weave cooldown prevents spam',!castPattern()&&P.sick===16);
modCooldown=0;weaveIndex=1;const oldDist=dist(P,bound);assert('invert repels enemy',castPattern()&&dist(P,bound)>oldDist+1&&P.sick===35);
enemies.pop();modCooldown=0;P.sick=0;weaveIndex=2;P.sight=false;
const node=memoryNodes[0];P.x=node.x;P.z=node.z;P.y=node.y;
assert('manifest requires Sight',!castPattern()&&!node.active&&P.sick===0);
P.sight=true;let rewardStart=P.essence;
for(let n of memoryNodes){P.x=n.x;P.z=n.z;P.y=n.y;modCooldown=0;assert('manifest '+n.id,castPattern()&&n.active);}
assert('three memories grant single reward',echoReward&&P.essence===rewardStart+5&&P.sick===36);
modCooldown=0;assert('cannot reclaim resonance reward',!castPattern()&&P.essence===rewardStart+5);
save();memoryNodes.forEach(n=>n.active=false);echoReward=false;weaveIndex=0;load();assert('resonance puzzle and selection persist',memoryNodes.every(n=>n.active)&&echoReward&&weaveIndex===2);
const garg=spawn(0,16,false,false,'gargoyle');let gh=garg.hp;hit(garg,20);assert('gargoyle idle armor reduces damage',Math.abs(garg.hp-(gh-11))<.001);gh=garg.hp;hit(garg,20,'aether');assert('Aether bypasses gargoyle armor',garg.hp===gh-20);gh=garg.hp;garg.stagger=1;hit(garg,10);assert('stagger exposes gargoyle',garg.hp===gh-10);enemies.pop();
P.x=0;P.z=18;P.y=0;P.sick=0;const horn=spawn(0,13,false,false,'glasshorn');update(.01);assert('glasshorn telegraphs charge target',horn.windup>0&&horn.charge?.z===18);horn.stagger=1;update(.01);assert('stagger interrupts charge',!horn.charge&&horn.windup===0);enemies.pop();
const gut=spawn(0,16,false,false,'gutterling');gut.hp=5;gut.cd=.5;const gutDist=dist(P,gut);update(.05);assert('wounded gutterling retreats during recovery',dist(P,gut)>gutDist);enemies.pop();
P.sick=95;modCooldown=0;weaveIndex=0;assert('modular overload prevented',!castPattern()&&P.sick===95);
resetGame();assert('new expedition resets resonance puzzle',memoryNodes.every(n=>!n.active)&&!echoReward&&weaveIndex===0);
start();P.x=forge.x;P.z=forge.z;P.y=0;P.essence=12;forgeChoice=0;
assert('forge purchases Oathbreaker',forgeSelected()&&activeEssence==='oath'&&P.forged&&P.essence===10);
keyAction('KeyK');assert('forge selector cycles',forgeChoice===1);
assert('forge purchases Swift Predator',forgeSelected()&&activeEssence==='swift'&&P.essence===7);
assert('owned enchantment equips without repayment',forgeSelected()&&P.essence===7&&ownedEssences.length===2);
P.x=0;P.z=18;P.y=0;P.ground=true;P.stamina=100;dodgeTime=0;dodgeCooldown=0;assert('Swift Predator reduces dodge cost',dodge()&&P.stamina===88);
dodgeTime=0;dodgeCooldown=0;shotCooldown=0;P.weapon=1;P.stamina=100;attack();assert('Swift Predator reduces melee cost',P.stamina===96);
P.x=forge.x;P.z=forge.z;P.y=0;forgeChoice=2;assert('Defiance recipe purchased',forgeSelected()&&P.essence===3&&weaponDamage({boss:true,max:180},20)===27&&weaponDamage({boss:false,max:32},20)===20);
forgeChoice=3;assert('Last Breath recipe purchased',forgeSelected()&&P.essence===0);P.health=30;P.shield=0;damage(10);assert('Last Breath protects at low health',P.health===23.5);
P.health=100;P.x=factionPost.x;P.z=factionPost.z;P.y=0;P.essence=4;factionChoice=3;
assert('faction supply consumes resources and changes influence',supportFaction()&&P.essence===2&&factionStanding[3]===20&&factionInfluence[3]===28&&factionLeader()===3);
assert('faction influence conserved',factionInfluence.reduce((a,b)=>a+b,0)===100);
assert('second faction delivery progresses standing',supportFaction()&&P.essence===0&&factionStanding[3]===40&&!supportFaction());
assert('unrestored bridge has no floor',floorY(bridge.x,bridge.z,bridge.y)<bridge.y);
P.x=bridgeNode.x;P.z=bridgeNode.z;P.y=bridgeNode.y;P.sick=0;P.sight=false;modCooldown=0;weaveIndex=2;
assert('bridge requires Aether-Sight',!castPattern()&&!bridge.active);
P.sight=true;assert('manifest restores bridge',castPattern()&&bridge.active&&P.sick===12);
assert('bridge is physically supported',floorY(bridge.x,bridge.z,bridge.y)===bridge.y);
P.ground=true;P.vy=0;P.health=100;camYaw=Math.PI;keys.clear();keys.add('KeyW');for(let i=0;i<Math.ceil((bridgeCache.z-bridgeNode.z)/(5.7*.025));i++)update(.025);keys.clear();
assert('walk over reconstructed bridge',P.z>bridgeCache.z-1&&Math.abs(P.y-bridge.y)<.15);
let bridgeEss=P.essence;update(.01);interact();assert('bridge salvage rewarded once',bridge.rewarded&&P.essence===bridgeEss+3);update(.01);interact();assert('bridge salvage cannot duplicate',P.essence===bridgeEss+3);
save();bridge.active=false;bridge.rewarded=false;ownedEssences=[];activeEssence='';factionStanding=[0,0,0,0,0];factionInfluence=[20,20,20,20,20];load();assert('v0.9 state persists',bridge.active&&bridge.rewarded&&ownedEssences.length===4&&activeEssence==='vigil'&&factionStanding[3]===40&&factionLeader()===3);
resetGame();assert('new expedition resets v0.9 state',!bridge.active&&!bridge.rewarded&&!ownedEssences.length&&activeEssence===''&&factionStanding.every(v=>v===0));
start();P.x=0;P.z=18;P.y=0;P.health=100;P.shield=0;const boss=spawn(0,14,true);hit(boss,91);assert('Unfallen enters second phase below half health',boss.enraged&&boss.hp===89&&boss.cd>0);
boss.cd=0;update(.01);assert('enraged boss telegraphs area slam',boss.slam&&boss.windup>1);
boss.windup=0;P.z=22;assert('slam misses outside radius',resolveStrike(boss)==='miss'&&P.health===100);
P.z=18;boss.slam=true;dodgeTime=.2;assert('slam can be dodged',resolveStrike(boss)==='dodge'&&P.health===100);
dodgeTime=0;boss.slam=true;assert('slam damages within radius',resolveStrike(boss)==='slam'&&P.health===76);
boss.slam=true;boss.windup=.8;boss.stagger=1;update(.01);assert('stagger interrupts boss slam',!boss.slam&&boss.windup===0);
enemies.pop();resetGame();
start();assert('forest terrain and trees generated',forest.trees.length>55&&forest.lights.length>8&&forest.shrines.length===3);
const tree=forest.trees[0];assert('forest tree trunk collision',collides(tree.x,tree.z,0)&&!collides(tree.x,tree.z,tree.h+1));
assert('trees block line of sight',blockedLine(tree.x-2,tree.z,tree.x+2,tree.z));
P.x=0;P.z=100;P.y=0;P.ground=true;P.vy=0;camYaw=Math.PI;keys.clear();keys.add('KeyW');for(let i=0;i<70;i++)update(.025);keys.clear();
assert('seamless southern region entry',P.z>103&&forest.visited&&enemies.length===12);
enterForest();assert('forest encounters spawn once',enemies.length===12&&enemies.filter(e=>e.guardian).length===1);
P.x=forest.camp.x;P.z=forest.camp.z;P.y=0;P.health=40;P.sick=75;update(.01);interact();assert('forest sanctuary restores vitality',P.health===85&&Math.abs(P.sick-15)<.01);
P.x=forest.shrines[0].x;P.z=forest.shrines[0].z;P.y=0;P.sight=false;update(.01);interact();assert('living memory requires Sight',forest.stage===0);
P.sight=true;let beforeForest=P.essence;for(let n of forest.shrines){P.x=n.x;P.z=n.z;P.y=0;update(.01);interact();}
assert('three living memories recorded',forest.stage===3&&forest.shrines.every(n=>n.active)&&P.essence===beforeForest+3);
P.x=forest.heart.x;P.z=forest.heart.z;P.y=0;update(.01);interact();assert('heart guardian gates reward',forest.stage===3);
let guardian=enemies.find(e=>e.guardian);hit(guardian,200);assert('guardian is independent of original boss quest',P.stage===0&&guardian.hp<=0);
let beforeHeart=P.essence;update(.01);interact();assert('heart quest completed',forest.stage===4&&P.essence===beforeHeart+6);
update(.01);interact();assert('heart reward not duplicated',P.essence===beforeHeart+6);
const p0=patrols[0],p1=patrols[1];for(let p of patrols.slice(2)){p.hp=0;p.respawn=20;}p0.x=0;p0.z=140;p0.hp=100;p0.cd=0;p1.x=1;p1.z=140;p1.hp=10;p1.cd=0;const ev=warEvents;
tickWar(.5);assert('rival patrols autonomously fight',p1.hp===0&&p1.respawn>0&&warEvents>ev);
const convoy=convoys[0];convoy.z=199.9;const deliveries=convoy.deliveries;tickWar(.5);assert('convoy independently delivers supplies',convoy.deliveries===deliveries+1&&convoy.z===122);
assert('regional influence conserved',factionInfluence.reduce((a,b)=>a+b,0)===100&&factionInfluence.every(v=>v>=0));
const territory=territories[0];territory.owner=3;territory.challenger=0;territory.progress=7;for(let p of patrols){p.hp=0;p.respawn=10;}p0.hp=100;p0.x=0;p0.z=territory.z;p0.cd=1;tickWar(.5);assert('uncontested patrol captures territory',territory.owner===0);
save();let eventsSaved=warEvents;forest.stage=0;forest.visited=false;resetWar();load();assert('forest quest and defeated guardian persist',forest.stage===4&&forest.visited&&enemies.length===12&&enemies.find(e=>e.guardian).hp===0);
assert('patrol convoy and territory state persists',warEvents===eventsSaved&&territories[0].owner===0&&convoys[0].deliveries===deliveries+1);
P.x=forest.camp.x;P.z=forest.camp.z;P.y=0;factionChoice=4;assert('forest contract accepted',supplyContract()&&contract.faction===4);
assert('cannot deliver at origin',!supplyContract());save();contract=null;load();assert('active contract survives reload',contract?.faction===4);
const delivery=territories[contract.target];P.x=delivery.x;P.z=delivery.z;P.y=0;let oldEss=P.essence,oldStanding=factionStanding[4];assert('contract delivery grants reward and standing',supplyContract()&&contract===null&&contractDone[4]&&P.essence===oldEss+3&&factionStanding[4]===oldStanding+25);
P.x=forest.camp.x;P.z=forest.camp.z;assert('completed faction contract cannot repeat',!supplyContract());
save();contractDone[4]=false;load();assert('completed contract persists',contractDone[4]);
render(.016);resetGame();assert('new expedition resets forest and regional simulation',!forest.visited&&forest.stage===0&&enemies.length===8&&warEvents===0&&territories[0].owner===3);assert('new expedition resets contract history',!contract&&contractDone.every(v=>!v));
start();assert('forest heightfield mesh registered',meshes.forestTerrain.count>40000&&stat.forestTerrain.length===16);
assert('forest valley remains flat',forestElevation(0,170)===0);
const hill=forestElevation(100,180);assert('mountain flanks support traversal',hill>8&&floorY(100,180,0)===hill);
P.x=0;P.z=122;P.y=0;update(.01);assert('new forest encounter spawned',forest.visited&&enemies.some(e=>e.guardian&&e.rootPhase===1));
const mother=enemies.find(e=>e.guardian);for(let k in dyn)dyn[k].length=0;drawMother(mother);assert('Mother of Roots has unique branches and crown',dyn.leaf.length===96&&dyn.limb.length===192&&dyn.torso.length===16);
P.x=mother.x;P.z=mother.z-8;P.y=0;P.health=100;mother.cd=0;update(.01);assert('Mother telegraphs targeted roots',mother.rootAttack==='roots'&&mother.windup>1);
let rootTarget=mother.rootTarget;P.x=rootTarget.x+5;assert('root attack avoids displaced player',resolveStrike(mother)==='miss'&&P.health===100);
P.x=mother.x;P.z=mother.z-4;P.health=100;mother.windup=0;hit(mother,65);assert('Mother second phase triggers at half health',mother.rootPhase===2&&mother.hp===60);
mother.rootCycle=1;mother.cd=0;update(.01);assert('Mother second phase telegraphs canopy pulse',mother.rootAttack==='pulse');
mother.windup=0;assert('canopy pulse damages nearby player',resolveStrike(mother)==='root'&&P.health===78);
mother.rootAttack='pulse';mother.windup=1;mother.stagger=1;update(.01);assert('stagger interrupts root attacks',mother.rootAttack===''&&mother.windup===0);
P.x=forest.camp.x;P.z=forest.camp.z;P.y=0;P.health=100;factionChoice=3;assert('player initially neutral',allegiance===-1&&factionTarget(48,-1)===null);
assert('player can pledge a faction at sanctuary',chooseAllegiance()&&allegiance===3);
let rival=patrols[0],ally=patrols[3];P.x=0;P.z=140;P.y=0;camYaw=0;rival.x=0;rival.z=138;rival.hp=100;rival.cd=0;ally.x=0;ally.z=139;ally.hp=100;
assert('targeting ignores allied patrols',factionTarget(4,-.05)?.actor===rival);
assert('friendly fire blocked',!strikeFaction({actor:ally,kind:'patrol'},99)&&ally.hp===100);
shotCooldown=0;P.weapon=1;P.stamina=100;attack();assert('melee attack damages enemy faction and provokes response',rival.hp===74&&rival.aggro>0);
P.health=100;warClock=0;tickWar(.5);assert('provoked patrol retaliates',P.health===91);
let kills=warKills;assert('player defeat of rival patrol recorded',strikeFaction({actor:rival,kind:'patrol'},100)&&rival.hp===0&&warKills===kills+1&&rival.respawn>0);
const enemyConvoy=convoys[1];enemyConvoy.x=0;enemyConvoy.z=138;let oldIntercept=interceptions;assert('convoy interception recorded',strikeFaction({actor:enemyConvoy,kind:'convoy'},100)&&enemyConvoy.disabled===18&&interceptions===oldIntercept+1);
let oldZ=enemyConvoy.z;tickWar(.5);assert('disabled convoy stops delivering',enemyConvoy.z===oldZ&&enemyConvoy.disabled===17.5);
save();allegiance=-1;warKills=0;interceptions=0;load();assert('combat allegiance and interception state persists',allegiance===3&&warKills===kills+1&&interceptions===oldIntercept+1&&convoys[1].disabled>0);
P.x=forest.camp.x;P.z=forest.camp.z;P.y=0;factionChoice=3;assert('player can return to neutral',chooseAllegiance()&&allegiance===-1);
resetGame();assert('new expedition resets faction combat',allegiance===-1&&warKills===0&&interceptions===0);
{
start();assert('desert terrain mesh registered',meshes.desertTerrain.count>40000&&stat.desertTerrain.length===16);
assert('dune height matches collision ground',desertElevation(75,300)>2&&floorY(75,300,0)===desertElevation(75,300));
P.x=0;P.z=235;P.y=0;P.vy=0;P.ground=true;camYaw=Math.PI;keys.clear();keys.add('KeyW');for(let i=0;i<45;i++)update(.025);keys.clear();
assert('seamless Ashen Expanse entry',desert.visited&&forest.visited&&P.z>238&&enemies.length===15);
enterDesert();assert('desert encounter spawns once',enemies.length===15);
P.x=desert.camp.x;P.z=desert.camp.z;P.y=0;P.essence=10;P.stamina=100;P.health=100;P.sick=0;
assert('locked weapon cannot be selected',!selectWeapon(3)&&P.weapon===1);
merchantChoice=0;assert('buy Gravhammer',buyMerchant()&&weaponOwned.includes(3)&&P.weapon===3&&P.essence===5);
assert('re-equip purchased weapon without payment',buyMerchant()&&P.essence===5);
merchantChoice=1;assert('buy Threadbow',buyMerchant()&&weaponOwned.includes(4)&&P.weapon===4&&P.essence===0);
P.essence=3;merchantChoice=2;let rounds=P.reserve;assert('merchant ammunition purchase',buyMerchant()&&P.reserve===rounds+16&&P.essence===2);
merchantChoice=3;P.health=45;P.sick=50;assert('merchant tonic restores vitality',buyMerchant()&&P.health===95&&P.sick===15&&P.essence===0);
P.x=0;P.z=270;P.y=0;camYaw=0;P.sick=0;P.stamina=100;let target=spawn(0,266,false,false,'gutterling');target.hp=target.max=100;shotCooldown=0;selectWeapon(3);attack();assert('Gravhammer deals damage and staggers',target.hp===54&&target.stagger>=1&&P.stamina===80);
shotCooldown=0;selectWeapon(4);P.stamina=100;P.ammo=8;target.hp=100;target.stagger=0;attack();assert('Threadbow uses ammo and Aether damage',target.hp===62&&P.ammo===7&&P.stamina===90);
enemies.pop();desert.clock=55;P.stamina=100;P.z=270;tickDesert(1);assert('sandstorm drains stamina',desert.storm===1&&P.stamina===91);P.stamina=100;update(.05);assert('storm drain survives normal stamina update',P.stamina<100);
P.z=desert.camp.z;P.stamina=100;tickDesert(1);assert('outpost shelters from sandstorm',P.stamina===100);
desert.clock=0;desert.storm=0;P.sight=false;P.x=desert.obelisks[0].x;P.z=desert.obelisks[0].z;P.y=0;assert('horizon echo requires Sight',desertInteract()&&desert.stage===0);
P.sight=true;for(let n of desert.obelisks){P.x=n.x;P.z=n.z;assert('read horizon echo',desertInteract()&&n.active);}
assert('both horizon echoes recorded',desert.stage===2);
P.x=desert.vault.x;P.z=desert.vault.z;assert('vault requires living guardian defeated',desertInteract()&&desert.stage===2);
hit(enemies.find(e=>e.duneGuard),500,'aether');let oldEss=P.essence;assert('archive quest completes and rewards once',desertInteract()&&desert.stage===3&&P.essence===oldEss+6);desertInteract();assert('archive reward not duplicated',P.essence===oldEss+6);
save();desert.stage=0;weaponOwned=[1,2];load();assert('desert and weapon progression persists',desert.stage===3&&desert.obelisks.every(n=>n.active)&&enemies.find(e=>e.duneGuard).hp===0&&weaponOwned.length===4&&P.weapon===4);
render(.016);resetGame();assert('new expedition resets desert and weapons',!desert.visited&&desert.stage===0&&weaponOwned.length===2&&P.weapon===1&&enemies.length===8);
}









{
start();
P.x=4;P.z=251;P.y=0;P.essence=10;
assert('v0.13 companion recruitment',v013Interact()&&v013.recruited.includes('rook')&&P.essence===8);
v013CompanionTick(.1);assert('recruited companion follows the player',Math.hypot(v013Companions[1].x-P.x,v013Companions[1].z-P.z)<10);
desert.stage=2;v013SpawnBoss();const horizon=enemies.find(e=>e.walkingHorizon);
assert('Walking Horizon spawns after the two desert echoes',!!horizon&&horizon.hp===680&&horizon.boss);
hit(horizon,1000,'aether');assert('Walking Horizon defeat advances the boss state',v013.bossDefeated&&horizon.hp<=0);
enemies.forEach(e=>e.hp=0);P.x=0;P.z=260;P.y=0;
assert('convoy escort can be started',v013Interact()&&v013.convoy.started);
v013.convoy.z=343;let convoyEssence=P.essence;v013ConvoyTick(1);
assert('convoy arrival rewards the escort',v013.convoy.done&&P.essence===convoyEssence+4);
desert.stage=3;P.x=0;P.z=348;P.y=0;P.essence=10;
assert('skyship construction consumes the required Essences',v013Interact()&&v013.skyshipBuilt&&P.essence===5);
keyAction('KeyO');assert('skyship boarding enables flight mode',v013.flying);
v013.ship.y=25;v013FlightTick(.01);
assert('flight reveals the Crown of Clouds',v013.crownVisited&&streetProps.some(p=>p.support));
for(const n of v013.cloudNodes){v013.ship.x=n.x;v013.ship.y=n.y;v013.ship.z=n.z;P.x=n.x;P.y=n.y;P.z=n.z;assert('Crown memory beacon can be recovered',v013Interact()&&n.active);}
assert('all three Crown memories complete the region',v013.cloudNodes.every(n=>n.active));
const support=streetProps.find(p=>p.support&&p.hp>0);breakProp(support,1000);
assert('structural support destruction collapses connected supports',streetProps.filter(p=>p.support).every(p=>p.hp<=0));
save();const v013Save=JSON.parse(localStorage.getItem('rend-save-v1')).v013;
assert('v0.13 progression persists in an optional save extension',v013Save.bossDefeated&&v013Save.skyshipBuilt&&v013Save.recruited.includes('rook')&&v013Save.cloudNodes.every(Boolean));
}
\nreturn passed;
`;
return new Function(...Object.keys(context),code+'\n'+tests)(...Object.values(context));
}

const source=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');let count=0;for(const mode of ['fallback','broken','ldr','hdr']){const checks=verify(source,mode);for(const name of checks)console.log('PASS ['+mode+'] '+name);count+=checks.length;}console.log(count+' mock-WebGL checks passed across four capability modes.');
