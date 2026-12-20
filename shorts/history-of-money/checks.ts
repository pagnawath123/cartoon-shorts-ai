import {beats,timing,TOTAL,SHOT,FPS} from './timing';
function check(ok:boolean,label:string){console.log((ok?'PASS ':'FAIL ')+label);if(!ok)process.exitCode=1;}
check(TOTAL/FPS===60,'duration 60 seconds');
check(beats.length*SHOT===TOTAL,'six contiguous scenes');
for(let f=0;f<TOTAL;f++){const t=timing(f);if(t.scene<0||t.scene>5||t.word<0||t.word>=t.words.length)throw Error('Invalid timeline at '+f);}
check(true,'all 1800 frames have valid caption timing');
check(beats.every(b=>b.words.split(' ').length<=30),'caption reading pace');
