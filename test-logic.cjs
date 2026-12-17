const fs=require('node:fs');

function verify(source){
const elements=new Map(),noop=()=>{};let staticUploads=0;
const gl=new Proxy({STATIC_DRAW:35044,DYNAMIC_DRAW:35048,bufferData:(_target,_data,usage)=>{if(usage===35044)staticUploads++},getShaderParameter:()=>true,getProgramParameter:()=>true,createBuffer:()=>({}),createVertexArray:()=>({}),createShader:()=>({}),createProgram:()=>({}),getUniformLocation:()=>({})},{get:(o,k)=>k in o?o[k]:noop});
const ctx2=new Proxy({},{get:()=>noop});function elem(id){if(!elements.has(id))elements.set(id,{style:{},classList:{toggle:noop},addEventListener:noop,getContext:k=>k==='webgl2'?gl:ctx2,requestPointerLock:noop,value:'',width:0,height:0});return elements.get(id)}
const store={};const context={console:{log:noop,error:noop,warn:noop},Math,Float32Array,performance:{now:()=>0},document:{querySelector:()=>elem('world'),getElementById:elem,querySelectorAll:()=>[],addEventListener:noop,exitPointerLock:noop},window:{addEventListener:noop},matchMedia:()=>({matches:false}),requestAnimationFrame:noop,localStorage:{setItem:(k,v)=>store[k]=v,getItem:k=>store[k]},innerWidth:1280,innerHeight:720,devicePixelRatio:1,uploadCount:()=>staticUploads};
const code=source.split('<script>')[1].split('</script>')[0];
const tests=`
const passed=[];function assert(name,value){if(!value)throw Error('FAIL '+name);passed.push(name);}
start();render(.016);
assert('world generated',buildings.length>40 && anchors.length>40 && enemies.length===8);
const firstUploads=uploadCount();render(.016);assert('static buffers reused',firstUploads>0&&uploadCount()===firstUploads);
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
return passed;
`;
return new Function(...Object.keys(context),code+'\n'+tests)(...Object.values(context));
}

const checks=verify(fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8'));for(const name of checks)console.log('PASS '+name);console.log(checks.length+' mock-WebGL logic checks passed.');
