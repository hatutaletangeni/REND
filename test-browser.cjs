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
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
