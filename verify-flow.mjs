import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';

const script = new Script(await readFile(new URL('./dist/flow.js',import.meta.url),'utf8'));
function boot({reduced=false,context=true,canvasPresent=true}={}) {
  const windowEvents=new Map(), documentEvents=new Map(), mediaEvents=new Map(), frames=new Map();
  let id=0, paints=0, pixels;
  const ctx={
    createImageData:(width,height)=>({data:new Uint8ClampedArray(width*height*4)}),
    putImageData:image=>{paints++;pixels=new Uint8ClampedArray(image.data);},
  };
  const canvas={width:96,height:60,hidden:true,getContext:()=>context?ctx:null};
  const bounds={top:1500,bottom:3000};
  const media={matches:reduced,addEventListener:(name,callback)=>mediaEvents.set(name,callback)};
  const window={scrollY:0,innerWidth:1440,innerHeight:900,matchMedia:()=>media,addEventListener:(name,callback)=>windowEvents.set(name,callback)};
  const document={hidden:false,querySelector:selector=>selector==='#bg'?(canvasPresent?canvas:null):{getBoundingClientRect:()=>bounds},addEventListener:(name,callback)=>documentEvents.set(name,callback)};
  script.runInNewContext({window,document,Uint8ClampedArray,requestAnimationFrame:callback=>{frames.set(++id,callback);return id;},cancelAnimationFrame:frame=>frames.delete(frame)});
  return {canvas,window,document,bounds,
    get pending(){return frames.size;},get paints(){return paints;},get pixels(){return pixels;},
    step(time){const pending=[...frames.values()];frames.clear();pending.forEach(callback=>callback(time));},
    scroll(units){window.scrollY=units*window.innerHeight;windowEvents.get('scroll')?.();},
    hide(hidden){document.hidden=hidden;documentEvents.get('visibilitychange')?.();},
    reduce(value){media.matches=value;mediaEvents.get('change')?.();},
  };
}

const active=boot();
assert.equal(active.canvas.hidden,false);
assert.equal(active.pending,1);
active.step(0);
assert.equal(active.paints,1);
assert.equal(active.pixels.length,96*60*4);
const initial=active.pixels;
active.step(15);
assert.equal(active.paints,1,'Do not rasterize above the 30 fps cap');
active.step(34);
assert.equal(active.paints,2);
active.scroll(1.5);
for(let time=68;time<=1088;time+=34)active.step(time);
assert.notDeepEqual(active.pixels,initial,'Scroll must visibly change the light field');
const afterScroll=active.pixels;
for(let time=1122;time<=2142;time+=34)active.step(time);
assert.notDeepEqual(active.pixels,afterScroll,'The original gentle idle motion must remain');
active.hide(true);
assert.equal(active.pending,0,'Hidden tabs must stop scheduling frames');
active.hide(false);
assert.equal(active.pending,1,'Animation must resume when the tab is visible');
active.bounds.top=-10;active.bounds.bottom=1000;active.scroll(2);
assert.equal(active.pending,0,'Stop rendering behind a full-screen opaque case section');
active.bounds.bottom=400;active.scroll(3);
assert.equal(active.pending,1,'Resume when a light section becomes visible');
active.reduce(true);
assert.equal(active.pending,0);
assert.equal(active.canvas.hidden,true,'Reduced motion uses the static CSS fallback');
active.reduce(false);
assert.equal(active.canvas.hidden,false);
assert.equal(active.pending,1);

const reduced=boot({reduced:true});
assert.equal(reduced.pending,0);
assert.equal(reduced.canvas.hidden,true);
assert.equal(reduced.paints,0);
assert.equal(boot({context:false}).pending,0,'No canvas context must preserve the fallback');
assert.equal(boot({canvasPresent:false}).pending,0,'Privacy pages must safely skip the animation');
console.log('Passed flow: scroll response, idle motion, frame cap, tab visibility, opaque-section pause, reduced-motion changes, and canvas fallback.');
