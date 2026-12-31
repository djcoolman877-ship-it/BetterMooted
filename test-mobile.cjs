'use strict';
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('node:fs'),assert=require('node:assert/strict');
const errors=[],sleep=(ms=40)=>new Promise(resolve=>setTimeout(resolve,ms));
const log=new VirtualConsole().on('jsdomError',e=>errors.push(e.detail||e));
function setup(html,url){
 const w=new JSDOM(html,{url,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:log}).window;
 w.document.adoptedStyleSheets=[];w.CSSStyleSheet.prototype.replaceSync=function(txt){this.css=txt;};
 w.ResizeObserver=class {observe(){}disconnect(){}};
 w.HTMLElement.prototype.scrollIntoView=function(){};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
 w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'));};
 w.matchMedia=()=>Object.assign(new w.EventTarget(),{matches:true});
 w.HTMLCanvasElement.prototype.getContext=()=>null;
 return w;
}
async function theme(){
 const s=fs.readFileSync('mobile/assets/chat.js','utf8');
 const other=setup('<body></body>','https://example.org/');other.eval(s);
 assert.equal(other.document.body.childElementCount,0);other.close();
 const w=setup('<body><main class="mooted-app"></main></body>','https://mooted.app/channels/@me');
 const d=w.document;w.eval(s);await sleep();if(errors.length)throw errors[0];
 w.eval(s);d.dispatchEvent(new w.Event('ocean-customize'));
 assert.equal(d.querySelectorAll('#ocean-phone-settings').length,1);assert.ok(d.querySelector('#ocean-phone-settings').open);
 const long=d.querySelector('ocean-long-settings').shadowRoot.querySelector('button');long.click();
 assert.equal(long.textContent,'Off');long.click();assert.equal(long.textContent,'On');
 assert.equal(d.documentElement.getAttribute('data-prism-theme'),'midnight-ocean');
 d.querySelector('prism-themes').shadowRoot.querySelector('button').click();await sleep();
 if(errors.length)throw errors[0];
 const g=d.querySelector('prism-gallery').shadowRoot;assert.equal(g.querySelectorAll('.tile').length,101);
 const night=Array.from(g.querySelectorAll('.tile')).find(t=>t.textContent.includes('Night Rider'));
 night.querySelector('button').click();await sleep();
 assert.equal(d.documentElement.getAttribute('data-prism-theme'),'night-rider');
 assert.equal(JSON.parse(w.localStorage.getItem('mooted.ocean.mobile.themes.v1')).active,'night-rider');
 d.dispatchEvent(new w.Event('ocean-close'));assert.equal(d.querySelector('#ocean-phone-settings').open,false);
 w.close();await sleep();console.log('PASS - only Mooted origin, Customize, Long Messages, 101 themes and Night Rider selection.');
}
const saved=new Map();
async function playlist(url){
 const html=fs.readFileSync('mobile/assets/playlist.html','utf8');const w=setup(html,url);
 let shadow;const method=w.Element.prototype.attachShadow;
 w.Element.prototype.attachShadow=function(o){const root=method.call(this,o);if(this.localName==='ocean-playlist')shadow=root;return root;};
 const recordings=[];
 w.Audio=class extends w.EventTarget {
    constructor(){super();recordings.push(this);this.duration=30;this.paused=true;this.currentTime=0;}
    play(){this.paused=false;this.dispatchEvent(new w.Event('playing'));return Promise.resolve();}
    pause(){this.paused=true;this.dispatchEvent(new w.Event('pause'));}
    load(){}removeAttribute(){}
 };
 w.URL.createObjectURL=()=> 'blob:local';w.URL.revokeObjectURL=()=>{};
 w.indexedDB={open(){
   const req={result:{transaction(){
     const t={objectStore:()=>({getAllKeys:()=>({result:[...saved.keys()]}),getAll:()=>({result:[...saved.values()].map(v=>v?.name?new w.File(['sample'],v.name,{type:'audio/wav'}):v)}),put:(v,k)=>saved.set(k,v),delete:k=>saved.delete(k)})};
     setTimeout(()=>t.oncomplete?.(),1);return t;
   }}};
   setTimeout(()=>req.onsuccess(),1);return req;
 }};
 w.eval(w.document.querySelector('script').textContent);await sleep();if(errors.length)throw errors[0];
 const $=s=>shadow.querySelector(s);
 assert.equal($('#switch span').textContent,'Off');
 assert.equal(recordings.length,0);
 if(!saved.size){
   assert.equal($('.empty').hidden,false);
   let picked=false;const input=w.document.querySelector('#files');input.click=()=>{picked=true;};
   $('#add').click();assert.ok(picked);
   Object.defineProperty(input,'files',{value:['one.wav','two.wav','skip.bin'].map(n=>new w.File(['sample'],n,{type:'audio/wav'}))});
   input.dispatchEvent(new w.Event('change'));
   assert.equal($('#total').textContent,'2 tracks');assert.equal(recordings.length,0);
   $('#switch').click();assert.equal(recordings.length,1);assert.equal(recordings[0].paused,false);
   $('#next').click();assert.equal(recordings[0].paused,true);assert.equal($('#name').textContent,'two');
   $('.remove').click();assert.equal(saved.size,2);assert.equal($('#total').textContent,'1 track');
 }else{
   assert.equal($('#name').textContent,'two');$('#switch').click();assert.equal(recordings[0].paused,false);
   $('.remove').click();assert.equal(recordings[0].paused,true);assert.equal($('#switch span').textContent,'Off');assert.equal(saved.size,1);
 }
 w.close();await sleep();if(errors.length)throw errors[0];
}
(async()=>{
 await theme();
 for(const origin of ['https://appassets.androidplatform.net/','file:///Mobile/playlist.html']){
   saved.clear();await playlist(origin);await playlist(origin);
   console.log('PASS - '+origin+' picker, empty list, add, skip, restore and removal with simulated audio/storage.');
 }
})().catch(e=>{console.error(String(e.stack||e).slice(-900));process.exit(1)});
