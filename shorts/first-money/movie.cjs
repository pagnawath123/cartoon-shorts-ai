const {createCanvas,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
const draw=new Function('Path2D',fs.readFileSync(__dirname+'/draw.js','utf8').replace('export function','function')+';return draw')(Path2D)
const lines=require('./story.json').lines.map((s,i)=>{let k=['','កំពុង','',' គេអាច','ទៅទិញ','ទៅផ្សារ',' តែត្រូវ','',' នៅតំបន់',' ហើយ',' អ្នកណា',' ចាប'][i];return k?s.replace(k,'|'+k.trim()):s})
let v=createCanvas(720,1280)
for(let j=process.argv[2]?0:84;j<1800;j+=process.argv[2]?1:150){
 draw(v,j/30,lines)
 if(process.argv[2])fs.writeFileSync(1,v.toBuffer('image/jpeg',95))
 else fs.writeFileSync('/tmp/frame'+String(j).padStart(4,'0')+'.jpg',v.toBuffer('image/jpeg',95))
}
