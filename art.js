const {createCanvas,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
let c,b,seed=143,rand=()=> (seed=seed*16807%2147483647)/2147483647,pi=Math.PI,cos=Math.cos,sin=Math.sin
const ink='#101634',milk='#fff6df',gold='#ffca64',red='#ed3640',mint='#20cfad'
function start(w,h){b=createCanvas(w,h);c=b.getContext('2d');c.lineCap=c.lineJoin='round'}
function end(n){
  // Older webOS Qt builds lack WebP. Only the landscapes are opaque.
  const landscape=n.startsWith('night')
  const data=landscape ? b.toBuffer('image/jpeg',95) : b.toBuffer('image/png')
  fs.writeFileSync('winterlight/'+n+(landscape ? '.jpg' : '.png'),data)
}
function grad(y,h,...a){let g=c.createLinearGradient(0,y,0,h);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
function rect(x,y,w,h,f,r=0){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function oval(x,y,w,h,f,a=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,a,0,2*pi);c.fill()}
function dot(x,y,r,f){oval(x,y,r,r,f)}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');dot(x,y,r,g)}
function path(d,f,w){let p=new Path2D('M'+d);if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}}
function at(x,y,s,fn,a=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(a);fn();c.restore()}
function star(x,y,r,f,n=4){let d='';for(let i=0;i<n*2;i++){let a=i*pi/n,z=i%2?r*.28:r;d+=(i?' L':'')+(x+sin(a)*z)+' '+(y-cos(a)*z)}path(d,f)}
function pine(x,y,h,f,snow){at(x,y,h/300,()=>{rect(-6,-145,12,146,f);for(let i=4;i>=0;i--){let w=30+i*13,t=-300+i*44;at(0,t,w/80,()=>{path('0 0 Q-26 74 -83 114 Q-65 114 -55 108 Q-59 117 -67 124 Q0 112 0 99 Q22 118 72 123 L54 107 L83 114 Q28 70 0 0',f);if(snow)path('-69 98 Q-34 91 0 63 Q37 94 71 99 L43 78 Q26 61 0 13 Q-29 70 -69 98',snow)})}})}
function house(x,y,s){at(x,y,s,()=>{
let wall=['#a14642','#294362','#715169','#215568'][Math.floor(rand()*4)]
rect(-64,-105,128,106,wall);rect(14,-98,50,98,'#0a153466');rect(36,-157,16,66,wall);rect(32,-160,24,8,milk,4)
path('-75 -99 L-24 -166 L25 -99 L76 -99 L28 -166 L-24 -166',wall)
path('-24 -166 L28 -166 L76 -99 L25 -99','#6376a0')
path('-75 -99 L-24 -166 L28 -166 L76 -99 L25 -99 L-24 -166','#a5d4ea',12)
path('-75 -99 L-24 -166 L25 -99',milk,5)
for(let i=-44;i<61;i+=39)for(let j=-72;j<0;j+=44){glow(i,j,38,'#ff941b88');rect(i-9,j-14,18,27,grad(j-14,j+13,'#fffbb4','#ff8d39'),2);rect(i-1,j-14,2,27,wall);rect(i-9,j-5,18,2,wall)}
dot(-24,-119,8,gold);for(let i=-63;i<66;i+=13)dot(i,-92,2.2,milk)
})}
let skies=['#17647c','#884868','#19748d','#4758a1','#bb5566','#386889']
for(let k=0;k<6;k++){
start(2160,1220);let horizon=k===3?910:755
rect(0,0,2160,1220,grad(0,horizon,'#060f28','#162954',skies[k],k%2?'#ffae84':'#8ae6db'))
for(let i=0;i<520;i++){let x=rand()*2160,y=rand()*650,r=rand()**3*2+.6;dot(x,y,r,'#fff3d8ae');if(i%23===1){glow(x,y,20,'#a5fcff90');star(x,y,8,milk)}}
let mx=[1610,590,1270,1050,1600,494][k],my=k===3?412:284
glow(mx,my,365,'#ffd6a458');dot(mx,my,k===3?155:78,grad(my-98,my+100,milk,'#ffc67c'))
for(let j=0;j<3;j++){
let y=horizon-95+j*55,d='-10 1250'
for(let i=-1;i<=36;i++)d+=' L'+i*64+' '+(y-60*sin(i*.43+k+j)-rand()*(j===0?135:30))
path(d+' L2240 1250',['#455789','#293e70','#192e55'][j])
for(let x=-30;x<2200;x+=10+rand()*23)pine(x,y+30-60*sin(x/148+k+j),55+rand()*95,['#435986','#273d68','#182f54'][j])
}
for(let i=-100;i<2280;i+=98+rand()*100)house(i,horizon+38+rand()*35,.52+rand()*.74)
rect(0,horizon+44,2160,1220,grad(horizon+44,1210,'#97c8ea','#5a80b2','#20365e'))
for(let i=0;i<2;i++)path('0 '+(horizon+55+i*89)+' q430 -92 1020 2 t1200 -14 L2220 1250 L0 1250',grad(horizon+i*95,1220,'#92badf','#44659b','#172b52'))
if(k===2){oval(1080,974,1130,180,grad(794,1154,'#243c6b','#548bb4','#243961'));for(let i=0;i<260;i++)rect(rand()*2160,830+rand()*240,rand()*120+4,rand()*4,'#bffaf938',1)}
for(let x of [0,2160])for(let j=3;j>=0;j--){let a=x?x-j*99:x+j*99;pine(a,930-j*23,830-j*150+rand()*90,j>1?'#103655':'#09223d',j>1?'#5385a4':'#305677')}
if(k===4){rect(0,947,2160,50,ink);rect(0,947,2160,7,'#ffcd94');for(let i=0;i<2160;i+=220)path(i+' 980 h220 v220 h-22 v-87 a88 88 0 0 0 -176 0 v87 h-22',ink)}
for(let x of [0,2160]){oval(x,1220,700,125,'#132448');for(let i=0;i<12;i++)pine(x+(x?-1:1)*rand()*535,1300,180+rand()*278,'#081935','#1c3959')}
end('night'+k)}
start(120,120);glow(60,60,60,'#ffb333bd');star(60,60,39,'#fff7d5');dot(60,60,6,'white');end('spark')
start(800,970);let lights=[]
at(400,100,1,()=>{
rect(-32,675,64,185,'#642c31')
for(let i=6;i>=0;i--){
let y=i*90,w=90+i*46,h=170+i*19
at(0,y,1,()=>{
path('0 -20 Q'+(-w*.44)+' '+h*.69+' '+(-w)+' '+h*.9+' Q0 '+h*1.14+' '+w+' '+h*.9+' Q'+w*.46+' '+h*.72+' 0 -20',grad(0,h,'#0d2c39','#147264','#052d36'))
for(let j=-10;j<=10;j++){let x=j*w/11,t=h*(1-.14*Math.abs(j/10))+(rand()-.5)*25;path(x*.52+' '+t*.52+' Q'+x*.66+' '+t*.86+' '+x+' '+t,['#0c5149','#0d6858','#0c403e'][Math.abs(j)%3],w/9);if(rand()<.66)oval(x,t-12,w*.063,8,'#75c6bd',-.035*j)}
let last
for(let j=0;j<=6+i*3;j++){let u=j/(6+i*3),x=(u-.5)*w*1.78,t=h*(.72+.16*sin(pi*u)+.09*(u-.5)*(i%2?-1:1));if(last)path(last+' L'+x+' '+t,gold,2);last=x+' '+t;glow(x,t,30,'#ff961ba8');dot(x,t,5,milk);if(j%3===1)lights.push([Math.round(400+x),Math.round(y+100+t)])
if(j%3===0){let a=t+24;dot(x,a,15,[red,gold,'#39ccc7','#ff7b53'][(i+j)%4]);dot(x-4,a-5,4,milk)}
}
})}
glow(0,0,100,'#ffac32cf');star(0,0,65,gold,5);star(0,0,43,milk,5)
});end('fir');fs.writeFileSync('lights.json',JSON.stringify(lights))
function gift(x,y,s,f){at(x,y,s,()=>{rect(-50,-82,100,82,f,6);rect(-50,-75,100,18,'#30183044');rect(-55,-85,110,20,f,4);rect(-8,-85,16,85,gold);path('0 -85 C-75 -145 -15 -140 0 -85 C80 -140 10 -140 0 -85',gold,8)})}
start(600,190);gift(168,168,1.32,red);gift(414,173,1.4,mint);gift(75,183,.8,'#555bc2');gift(510,179,.83,red);gift(290,185,.86,'#bd386e');end('parcels')
for(let i=0;i<2;i++){
let f=i?mint:red,d=i?'#07796c':'#9f1838'
start(240,320)
for(let x of [76,164])oval(x,299,39,14,'#ff9838',(x-120)*.004)
oval(120,203,87,103,grad(105,300,'#263860','#0d122a'))
oval(120,227,67,71,grad(161,297,milk,'#bed7ed'))
dot(120,130,81,ink)
for(let x of [94,146])oval(x,137,45,50,milk)
for(let x of [81,159]){oval(x,134,8,11,ink);dot(x-2,131,3,'white');oval(x+(x-120)*.27,155,12,6,'#ff9d86')}
path('98 148 Q120 136 142 148 Q120 181 98 148','#ff9029')
rect(148,190,32,71,d,10);rect(148,232,32,9,gold)
path('56 185 Q118 207 184 185',f,25)
path('37 97 Q50 12 151 20 Q188 23 201 97',grad(20,94,f,d))
for(let j=60;j<192;j+=22)star(j,64,10,milk)
rect(29,76,182,29,f,14);rect(30,86,180,6,gold);dot(151,23,22,milk);end('pip'+i)}
start(52,112);oval(26,56,25,55,'#182646');end('wing')
start(220,220);dot(110,110,109,grad(0,207,'#fffef3','#d2edff','#88ace0'));end('ball')
start(270,320);rect(58,10,154,116,ink,19);rect(57,80,156,28,red);rect(6,105,258,25,ink,13);oval(194,78,22,9,mint,-.62);dot(180,92,10,red)
for(let x of [104,166])dot(x,180,9,ink)
path('128 196 L210 212 L128 222','#ff8027')
for(let j=-3;j<=3;j++)dot(135+14*j,255-2*j*j,5,ink)
rect(24,278,226,40,red,18);end('hat')
start(400,320);for(let i of [0,1]){c.save();if(i){c.translate(400,0);c.scale(-1,1)}path('160 230 L26 122 L32 75 M26 122 L6 116','#593035',11);c.restore()}
for(let y of [207,248,289])dot(200,y,10,ink);end('sticks')
start(450,250)
path('61 166 L82 209 M340 169 L364 209 M18 205 Q486 227 429 170',gold,10)
gift(126,151,1.24,mint);gift(56,132,.77,red)
dot(250,78,48,'#ffbe91');oval(250,104,49,39,milk);dot(270,73,5,ink);dot(291,86,12,'#ef795b')
path('175 65 Q210 -40 297 54',red);dot(175,63,13,milk);rect(191,41,111,22,milk,11)
path('8 80 Q180 164 412 113 Q391 193 332 193 L107 193 Q34 193 8 80',red)
path('8 80 Q180 164 412 113',gold,9);star(226,158,25,gold,5);end('sled')
for(let k=0;k<6;k++){start(320,280)
for(let i=0;i<4;i++)at(91+89*(i%2),167,1,()=>{path('0 0 L8 50 L-12 89',i<2?'#733226':'#b35d36',15);rect(-21,82,22,15,ink,5)},sin(k*pi/3+(i%2)*2.1+(i>1?pi:0))*.67)
oval(135,164,89,48,'#c47540');oval(50,145,22,12,milk,.6);oval(205,127,31,65,'#c47540',.48)
path('221 71 Q182 46 187 10 M197 50 L157 34 L151 13 M233 64 L245 22 L240 8 M244 31 L265 21','#f0b869',9)
oval(240,90,46,40,'#c47540');oval(204,71,24,12,'#c47540',.5);dot(253,85,6,ink);oval(272,106,30,19,milk);glow(300,99,20,'#ff4114bb');dot(297,97,11,red);path('192 110 L236 136',red,14);dot(225,141,10,gold);end('deer'+k)}
start(400,268);rect(18,49,364,165,'#aa1f35',14);rect(4,36,392,24,ink,12);rect(4,25,392,19,milk,10);rect(18,170,364,9,gold)
for(let x=38;x<360;x+=67){rect(x,77,53,72,grad(77,149,milk,'#ffad40'),6);rect(x+24,77,5,72,'#843245');glow(x+26,110,65,'#ffb24155')}
rect(0,207,400,27,ink);end('coach')
start(510,268);rect(20,36,180,184,'#10605a');rect(42,60,123,100,gold,6);rect(98,60,10,100,ink);rect(9,15,211,34,red,12);rect(8,8,210,17,milk,9)
path('345 115 L322 20 H411 L389 115',ink);rect(314,15,108,19,red,8);rect(186,98,264,118,grad(98,216,'#32405b',ink),15)
for(let x of [209,290,391])rect(x,98,9,118,gold)
rect(1,209,466,25,red);path('446 194 L508 259 H435',red);dot(449,145,26,gold);dot(449,145,20,milk);glow(449,145,61,'#ffe688bb');star(338,156,29,gold,5);end('engine')
start(100,100);dot(50,50,49,ink);dot(50,50,39,red);for(let j=0;j<8;j++)at(50,50,1,()=>rect(-3,0,6,36,ink),j*pi/4);dot(50,50,10,gold);end('wheel')
start(300,65);oval(150,32,148,31,'#0d234876');end('shade')
start(220,220)
for(let i=0;i<13;i++)glow(110+cos(i*2.4)*i*5,110+sin(i*2.4)*i*5,50,'#e0efffc0')
end('steam')
