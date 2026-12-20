export function draw(canvas,t,lines,captions=true){
const c=canvas.getContext('2d'),{sin,cos,PI}=Math,T=2*PI,i=Math.min(11,Math.floor(t/5)),u=t%5,
ink='#291d35',cream='#fff2ca',gold='#ffbf45',rust='#a94931',sea='#12636b',mint='#68c3ae',
ease=x=>(1-cos(PI*Math.min(1,Math.max(x,0))))/2
function at(x,y,s,r,f){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f();c.restore()}
function paint(a,b,w=4){if(a){c.fillStyle=a;c.fill()}if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke()}}
function e(x,y,w,h,a,b,l){c.beginPath();c.ellipse(x,y,w,h,0,0,T);paint(a,b,l)}
function p(d,a,b,w){let q=new Path2D(d);if(a){c.fillStyle=a;c.fill(q)}if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke(q)}}
function rect(x,y,w,h,a,r=0){c.beginPath();c.roundRect(x,y,w,h,r);paint(a)}
function grad(y,z,...a){let g=c.createLinearGradient(0,y,0,z);a.forEach((v,j)=>g.addColorStop(j/(a.length-1),v));return g}
function txt(x,y,a,s,col=cream,max=490){c.fillStyle=col;c.font='bold '+s+'px "Noto Sans Khmer", sans-serif';c.textAlign='center';c.fillText(a,x,y,max)}
function grain(x,y,s,r){at(x,y,s,r,()=>{p('M0 -19 Q21 0 0 19 Q-19 1 0 -19',gold,'#994322',2);p('M0 -12 Q-5 1 0 12',null,'#fff0a2',3)})}
function coin(x,y,s,r){at(x,y,s,r,()=>{
e(0,7,100,98,'#9c4725',ink,5);e(0,0,100,96,grad(-90,85,'#fff7ae','#ffc14c','#d37425'),ink,4);e(0,0,85,82,null,'#a25123',3)
for(let j=0;j<30;j++)e(92*cos(j*T/30),88*sin(j*T/30),2,2,cream)
p('M-29 -52 L-9 -67 4 -43 Q31 -46 36 -18 L64 -5 54 14 26 14 46 26 33 42 1 39 -15 61 -53 48 -37 31 -67 22 -43 10 -67 -8 -41 -14 -60 -38 -32 -31Z','#bf6225','#844122',4)
p('M-22 -46 Q-10 -35 -4 -23 L21 -26 35 -6 55 0 44 8 13 8 34 30 4 26 -23 43 -10 9 -29 -4 -13 -10Z','#ffe086')
e(15,-13,6,5,ink);e(53,-1,7,5,ink)
let a=(t*1.3)%1; c.save();c.beginPath();c.arc(0,0,82,0,T);c.clip();at(-169+340*a,0,1,.45,()=>rect(-9,-150,18,300,'#ffffff45'));c.restore()
})}
function bird(x,y,s,r){at(x,y,s,r,()=>{
for(let j of [-1,1])p('M'+(j*13)+' 25 v19 h10',null,ink,5)
p('M-32 4 L-76 -21 -66 7 -45 21Z',sea,ink)
e(-4,-5,48,43,mint,ink);e(11,6,33,29,cream)
p('M-28 -40 Q-41 -72 -18 -51 Q-13 -77 -4 -45',sea,ink)
e(11,-28,37,32,'#20a59b',ink)
p('M34 -23 L62 -13 34 -7Z',gold,ink)
e(19,-31,12,14,cream);e(23,-30,7,Math.abs(sin(t*2))<.06?1:10,ink);e(25,-34,2,2,'white')
e(3,-14,8,4,'#f99872')
at(-14,0,1,sin(t*10)*.24,()=>p('M0 -6 Q-21 -20 -49 6 Q-22 36 0 8Z',sea,ink))
})}
function sack(x,y,s){at(x,y,s,0,()=>{
e(0,6,108,19,'#381a3644');p('M-59 -128 Q-132 5 -45 4 L52 4 Q123 0 60 -128Z',grad(-120,0,'#ffcd80','#c06945'),ink,5)
p('M-70 -108 Q-94 -21 -40 -9 L-60 -18Z',rust);e(0,-129,71,23,rust,ink)
for(let j=0;j<37;j++)grain(sin(13*j)*55,-134-24*Math.abs(cos(13*j))+(j%5)*5,.67,j)
p('M-72 -130 Q0 -89 71 -130',null,'#ffda96',13)
for(let a of [-1,1])for(let j=0;j<3;j++)grain(a*10,-42-j*14,.53,a*.64)
})}
function loaf(x,y,s){at(x,y,s,-.2,()=>{e(0,0,86,49,grad(-45,30,'#ffd17c','#b54f21'),ink,5);for(let a of [-40,0,40])at(a,-15,1,.5,()=>e(0,0,7,25,'#ffecab'))})}
function silver(x,y,s){at(x,y,s,0,()=>p('M-34 6 L-18 -17 12 -23 34 -8 29 8 -19 13Z',grad(-20,10,'white','#99aece','#687091'),ink,3))}
function scale(x,y,s){at(x,y,s,0,()=>{
rect(-12,-156,24,270,ink,10);rect(-76,95,152,25,ink,12)
let a=i==6?.13+.08*sin(4*t):.22*(1-ease((u-1.6)*2))+.12*sin(9*u)*Math.exp(-Math.max(0,u-2)*3)
at(0,-142,1,a,()=>{rect(-146,-7,292,14,ink,7);e(0,0,15,15,gold,ink)
for(let j of [-1,1])at(j*134,0,1,-a,()=>{
p('M-65 134 L0 0 65 134',null,ink,3)
if(j==1){rect(-32,85,64,48,sea,6);e(0,82,14,14,sea,ink)}
else {silver(-14,120,1);if(i==7)silver(14,99-330*(1-ease((u-.8)*1.2)),.9)}
p('M-70 132 Q0 211 70 132Z',gold,ink)
})})
})}
c.save();c.setTransform(canvas.width/540,0,0,canvas.height/960,0,0);c.lineJoin='round';c.lineCap='round'
let night=[0,8,9,10].includes(i)
rect(0,0,540,960,night?grad(0,700,'#141732','#3e3456','#ed8463'):grad(0,620,'#338b99','#ffe0a0','#f88752'))
e(370,268,110,110,night?'#ffdc96':'#fff1ba')
for(let j=0;j<50;j++)e((j*113+t*4)%540,90+j*73%320,1.7,1.7,'#fff8cb99')
at(-35+14*sin(t*.5),0,1,0,()=>{
for(let j=0;j<16;j++){let x=j*48,y=430-45*sin(j*17)
rect(x,y,66,230,night?'#624055':'#db8355');rect(x,y,13,220,'#63244030');rect(x+18,y+17,11,20,ink,4)}
for(let j=0;j<4;j++){let w=143-j*32;rect(211-w,445-j*43,2*w,46,night?'#a85d52':'#edab67');rect(211-w,445-j*43,w*.55,45,'#7d363c66');rect(206-w,440-j*43,2*w+10,7,cream)}
p('M166 485 L204 324 219 324 255 485Z',rust)
})
for(let x of [32,515])at(x,554,x==32?1:.73,.08*sin(t),()=>{
p('M0 0 Q-48 -134 0 -273',null,'#473044',20)
for(let k=-3;k<=3;k++)at(0,-261,1,k*.54,()=>p('M0 0 Q53 -104 151 -7 Q86 -37 0 0',k%2?sea:'#224353'))
})
rect(0,501,540,220,night?'#26334b':'#46888a')
for(let j=0;j<25;j++)rect((j*77+t*12)%565-30,507+j*39%96,12+j,2,'#fff2aa70')
rect(0,625,540,335,grad(625,960,'#bd6344','#48263b',ink));rect(0,620,540,14,'#ffb765')
for(let j=0;j<22;j++)rect((j*69)%540,651+j*27%100,59,4,'#65273a55',2)
at(270,520,1+.045*u,0,()=>{c.translate(-270,-520)
let bounce=Math.abs(sin(u*4))*13
switch(i){
case 10: sack(126,644,1);silver(271,551,1.7);coin(398,451,1,.17*sin(t*3));bird(210,443-bounce,.87,.1);break
case 0:
e(270,640,104+17*sin(t*3),14,'#230f3466');coin(270,425+17*sin(t*3),1.38,.18*sin(t*2));bird(95,605-bounce,.9,-.15);if(i==0)txt(435,382,'?',96,gold);break
case 1:case 11:
sack(343,641,1.2);bird(177,550,1.55,.1+.87*Math.pow(Math.max(0,sin(6*t)),3))
if(i==11)coin(297,468,.52,.4);else for(let j=0;j<7;j++){let a=(u+j*.14)%1;grain(262-a*90,500-120*sin(a*PI)+a*109,.54,t*7)}
break
case 2:grain(272,419,6.3,.4*sin(t*3));bird(173,591-bounce,1.46,-.28);txt(384,423,"?",100,ink);break
case 3:
sack(270,704,1.54);for(let j=0;j<14;j++){let a=(j/14+u*.6)%1;grain(270+sin(j*9)*115*a,440-217*sin(a*PI)+a*44,.75,t*3+j)}
bird(96,591-bounce,.94,-.4);break
case 4:
sack(116+279*ease((u-1)/2),671,1);loaf(395-279*ease((u-1)/2),552-165*sin(PI*ease((u-1)/2)),1.16);bird(104,448-bounce,.8,-.3);break
case 5:
for(let j=0;j<6;j++)sack([120,270,420,190,335,262][j],660-[0,0,0,124,124,248][j]-510*(1-ease((u-.42*j)*3)),.93)
bird(69,584-bounce,.82,-.27);break
case 6:case 7:scale(270,511,1.09);bird(413,592-bounce,.75,.1);break
case 8:
for(let j=0;j<5;j++)coin(93+j*84,578-150*sin(j*PI/4)-490*(1-ease((u-.34*j)*1.3)),.61,j*.25+sin(t)*.2);break
case 9:
let a=ease((u-1)*2);silver(140+130*a,484,2);e(398-128*a,478,54,36,gold,ink);if(a==1)coin(270,462,1.33*ease((u-1.49)*3),-.16)
at(270,190+164*ease((u-.85)*2)-480*ease((u-1.55)*2),1,0,()=>{rect(-15,-140,30,140,rust);rect(-78,-26,156,76,ink,12);rect(-74,-21,148,22,'#77849a',8)});break
}
})
if(captions){
let titles=['ប្រាក់ដំបូងគេ','ចាបឃ្លានហើយ!','ស្រូវបាឡេ','មេសូប៉ូតាមី','នៅផ្សារ','ធ្ងន់ណាស់!','លោហៈប្រាក់','ជញ្ជីង','លីឌៀ','កាក់ក្បាលតោ','អ្នកណាបង្កើតប្រាក់?','ប្រាក់មានមុនកាក់']
rect(42,89,456,95,ink,24);txt(270,151,titles[i],36,cream,415)
let rows=lines[i].split('|')
rect(23,739,494,134,ink,24);rect(242,749,56,4,gold,2)
rows.forEach((line,j)=>txt(270,819+46*(j-(rows.length-1)/2),line,25,cream,452))
for(let j=0;j<12;j++)rect(48+j*37,898,30,5,j<=i?gold:'#866074',3)
}
if((i>0&&u<.22)||(i<11&&u>4.78)){let a=u<.22?ease(u/.22):ease((u-4.78)/.22)-1;rect(a*540,0,540,960,sea)}
c.restore()
}
