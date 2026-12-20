import fs from 'node:fs';
const slug=process.argv[2];
if(!slug || !/^[a-z0-9-]+$/.test(slug)) throw Error('Invalid episode slug');
const dir=`shorts/${slug}`;
const p=JSON.parse(fs.readFileSync(`${dir}/production.json`,'utf8'));
for(const [k,v] of Object.entries({slug,fps:30,width:1080,height:1920,durationInFrames:1800,entry:'index.ts'})) if(p[k]!==v) throw Error(`Invalid ${k}`);
for(const f of ['script.md','storyboard.md','index.ts','checks.ts']) if(!fs.existsSync(`${dir}/${f}`)) throw Error(`Missing ${dir}/${f}`);
if(!/^[A-Za-z0-9_-]+$/.test(p.composition)) throw Error('Invalid composition');
console.log('PASS episode manifest and required source files');
