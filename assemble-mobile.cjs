'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(__dirname);
const {component,data,png}=require('./desktop/scripts/build.cjs');
const read=file=>fs.readFileSync(file,'utf8'),write=(file,source)=>fs.writeFileSync('mobile/assets/'+file,source);
fs.mkdirSync('mobile/assets',{recursive:true});
const transform=(s,edit)=>{for(const [a,b] of edit){assert.ok(s.includes(a),'Missing '+a);s=s.replace(a,()=>b);}return s;};
const chat=transform(read('mobile/chat.js'),[
  ['__MOBILE_ICON__',png('brand')],
  ['/* THEME_COMPONENT */',component.replaceAll('Desktop themes','Themes').replace('search.focus({preventScroll:true});','if(!matchMedia("(pointer: coarse)").matches)search.focus({preventScroll:true});')],
  ['/* THEME_DATA */',data],
  ['/* LONG */',read('desktop/src/long-messages.js').replace('Press Ctrl+Shift+L to preview.','Tap Split message for a preview.').replace('const graphemes=new Intl.Segmenter(undefined,{granularity:\'grapheme\'});',"const graphemes=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):{segment(s){let index=0;return Array.from(s,segment=>{const out={index,segment};index+=segment.length;return out;});}};")]
]);
const player=transform(read('mobile/player.js'),[
  ['/* ENGINE */',read('desktop/src/titlebar-preload.js').split('// Isolated local player.').map((part,i)=>i?'// Isolated local player.'+part:'').join('').replace("||location.protocol!=='file:'",'')],
  ['/* PANEL */',read('desktop/src/music-panel.js').replace("||location.origin!=='https://mooted.app'",'').replace('Music on this PC','On this device').replace('Add audio files from your PC. Removing a track keeps the original file.','Your playlist is empty. Tap Add music to start.').replace('max-height:192px','max-height:min(42vh,370px)').replace('.switch span{display:none}', '.switch span{display:none}.row>button:not(.song){width:33px;height:42px}.row{padding:1px}#add{min-height:38px}')]
]);
new vm.Script(chat);new vm.Script(player);
const page=transform(read('mobile/player.html'),[['__SEA__',png('ocean')],['__ICON__',png('brand')],['/* PLAYER */',player]]);
assert.equal(page.split('</script>').length,2);assert.equal(JSON.parse(data).catalog.length,101);
write('chat.js',chat);write('playlist.html',page);
fs.copyFileSync('desktop/LICENSE','mobile/assets/LICENSE.txt');
console.log('Mobile scripts checked, characters',chat.length,page.length);
