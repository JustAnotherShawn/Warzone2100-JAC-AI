// Render one annotated, repo-native diagram per lesson. No remote content.
// Usage: node tools/illustrate.cjs [path to playwright] [chromium executable]
const path=require('node:path'),fs=require('node:fs'),{chromium}=require(process.argv[2]||'playwright')
const root=path.join(__dirname,'..'), pageRoot=path.join(root,'docs/commanders')
const lessons=require(path.join(pageRoot,'lessons.json'))
const roster=require(path.join(root,'pack/multiplay/skirmish/jac/roster.json'))
const ink='#0c2c35',teal='#007c76',sea='#77e2c1',hot='#ff914e',white='#fffaeb'
function mark(x,y,type,s=1,angle=0,c=sea){
 const body={
 truck:'<rect x="-17" y="-9" width="34" height="18" rx="3"/><path d="M-13 -12h9v5h-9zM5 -12h8v5H5zM-13 7h9v5h-9zM5 7h8v5H5zM0 -8v16M8 -6v12" fill="#184854"/>',
 tank:'<rect x="-16" y="-13" width="30" height="7" rx="3"/><rect x="-16" y="6" width="30" height="7" rx="3"/><path d="M-13 -8H9L14 0L9 8H-13z"/><path d="M3 -2H21V2H3z"/><circle r="5" fill="#1f555d"/>',
 hq:'<path d="M-25 0l25 -19L25 0v23h-50z" fill="#beeace"/><path d="M-18 0l18 -13L18 0v17h-36z" fill="#25676b"/><path d="M-7 22V7H7v15zM-20 -13v-24m-4 0h8" stroke-width="4"/><circle cx="-20" cy="-36" r="4"/>',
 factory:'<path d="M-28 20v-32l16 8v-9L5 -5v-8l16 9v24z"/><path d="M-21 20V6h10v14m5 0V6H4v14m5 0v-14h7v14" fill="#18545e"/><path d="M21 15v-37h6v37z"/>',
 oil:'<path d="M-19 19h38M-13 17L-2 -18H3L13 17M-10 3H9M-6 -12L8 3M5 -11L-9 2M-13 -18l28 6v17" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="0" cy="-16" r="4"/>',
 tower:'<path d="M-11 20l4 -27H7L11 20z"/><rect x="-16" y="-19" width="32" height="14" rx="2"/><path d="M0 -19v-11M-7 -7l14 23M7 -7l-14 23" fill="none"/><circle cy="-29" r="4"/>',
 lab:'<rect x="-23" y="-6" width="46" height="23" rx="2"/><path d="M-16 -6A16 16 0 0 1 16 -6z" fill="#dae9db"/><path d="M-17 4H17M-17 10H-2M0 -21V-30" stroke-width="4"/>',
 power:'<circle r="22"/><path d="M6 -17L-12 3H-3L-7 17L12 -4H4Z" fill="#133841"/>',
 repair:'<rect x="-25" y="-24" width="50" height="48" rx="8"/><path d="M-6 -15H6V-6H15V6H6V15H-6V6H-15V-6H-6Z" fill="#12333e"/>',
 rocket:'<path d="M-13 -7H11L23 0L11 7H-13L-18 13V-13z"/><path d="M6 -6V6M-22 0H-35M-22 7h-8M-22 -7h-8" stroke="currentColor" stroke-width="3"/>',
 shield:'<path d="M0 -24L22 -15L17 11L0 25L-17 11L-22 -15Z"/><path d="M0 -16L14 -10L10 8L0 16Z" fill="#13525c"/>',
 flame:'<path d="M-18 12Q-30 -4 -8 -19Q-9 -6 -3 -8L2 -27Q31 -1 18 15Q-3 35 -18 12Z"/><path d="M0 -5Q15 13 2 17Q-10 15 0 -5Z" fill="#f2d29f"/>',
 die:'<rect x="-23" y="-23" width="46" height="46" rx="6"/><path d="M-10 -11h1M0 0h1M10 11h1" stroke-linecap="round" stroke-width="8"/>'
 }
 return '<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')" stroke="#09272d" fill="'+c+'" stroke-width="2.2" color="'+c+'" stroke-linejoin="round">'+body[type]+'</g>'
}
function route(points,alt=false,dotted=false){
 return '<path d="M'+points+'" fill="none" stroke="'+(alt?hot:sea)+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" '+(dotted?'stroke-dasharray="7 9" ':'')+'marker-end="url(#'+(alt?'a2':'a1')+')"/>'
}
function ring(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#2e8587" fill-opacity=".2" stroke="'+sea+'" stroke-width="2" stroke-dasharray="6 6"/>'}
function pin(x,y,text,large=false){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="'+(large?25:20)+'" fill="'+white+'" stroke="#0b3039" stroke-width="6" paint-order="stroke" font-weight="650">'+text+'</text>'}
function sketch(key,l,r){
 const m=mark,T=(x,y,a=0,c=sea)=>m(x,y,'tank',.94,a,c), B=(x,y,t,c=sea)=>m(x,y,t,1.26,0,c)
 const group=(x,y,n,ang=0)=>Array.from({length:n},(_,i)=>T(x+Math.floor(i/3)*45,y+(i%3-1)*38,ang)).join('')
 let art=''
 switch(key){
 case 'formation':art=ring(128,176,76)+B(124,178,'hq')+route('209 172H343')+group(390,173,6)+B(125,58,'lab')+B(125,293,'lab');break
 case 'rush':art=group(115,173,3)+route('154 174H441')+B(493,175,'factory',hot)+m(104,262,'truck');break
 case 'factory':art=Array.from({length:7},(_,i)=>m(82+i%3*56,109+Math.floor(i/3)*66,'oil',.84)).join('')+route('244 173H346')+[121,223].map(y=>B(411,y,'factory')+B(511,y,'factory')).join('');break
 case 'guard':art=ring(165,173,104)+B(160,173,'hq')+T(91,154)+T(97,207)+B(438,172,'oil')+[105,240].map(y=>B(269,y,'tower')+B(489,y,'tower')).join('')+route('310 153H389',false,true);break
 case 'labs':art=[85,173,263].map(y=>B(113,y,'lab')+route('159 '+y+'L279 173')).join('')+B(331,173,'power')+route('378 173H454')+m(517,173,'tank',1.5);break
 case 'oilraid':art=ring(457,170,65)+T(109,116,25)+T(109,229,-25)+route('141 122L280 171H399')+route('143 221L280 170',false,true)+B(457,170,'oil',hot)+B(540,79,'factory',hot);break
 case 'retreat':art=ring(104,178,61)+B(104,174,'hq')+route('281 173H179')+T(321,142,180)+T(321,204,180)+[110,173,236].map(y=>T(482,y,180,hot)).join('');break
 case 'randomwave':art=m(288,168,'die',1.55,17,hot)+group(106,174,3)+group(433,174,9)+route('146 171H219')+route('350 171H403');break
 case 'factorystrike':art=group(98,171,6)+route('174 171L285 171L456 100')+B(502,86,'factory',hot)+B(504,245,'power',hot)+T(324,128,-24)+T(326,182,-24);break
 case 'pincer':art=B(96,243,'hq')+route('100 187V93H437',false,true)+route('151 243H488V140')+T(271,93)+T(319,242)+B(489,96,'factory',hot)+pin(289,183,'28 s',true);break
 case 'three':art=B(116,179,'hq')+[75,174,275].map((y,i)=>route('164 174L407 '+y,false,true)+T(452,y,(i-1)*25)).join('');break
 case 'rally':art=B(98,206,'hq')+route('147 198L213 171')+ring(293,159,74)+group(266,158,6)+route('379 149L494 106',false,true)+pin(497,80,'Center');break
 case 'home':art=ring(147,173,115)+B(146,177,'hq')+group(212,172,3)+route('285 172H409')+group(461,171,6);break
 case 'wells':art=B(96,171,'hq')+ring(393,91,74)+ring(478,250,74)+B(399,88,'oil')+B(492,248,'oil')+route('148 165L297 105')+route('148 177L377 240')+T(359,120)+T(441,261);break
 case 'patrol':art=B(264,169,'hq')+route('134 87H453',false,true)+route('506 115V253H152',false,true)+route('95 222V119',false,true)+T(101,87,-90)+T(498,88,90)+T(503,259,180);break
 case 'power':art=T(102,154,-20)+T(102,205,-20)+route('142 171L299 170L450 95')+B(497,84,'power',hot)+B(496,248,'factory',hot)+pin(305,232,'First choice');break
 case 'reserve':art=B(107,174,'power')+route('166 173H406',false,true)+B(479,174,'factory')+pin(286,123,'90 power',true)+pin(285,232,'145 → 70');break
 case 'distant':art=B(106,177,'oil')+B(511,102,'oil')+m(220,223,'truck',1.35,180)+m(345,117,'truck',1.35,-20)+route('248 168L458 104')+route('188 191L151 184');break
 case 'repair':art=B(477,173,'repair')+m(112,171,'tank',1.8)+route('175 172H410')+pin(283,131,'Return at 59%')+pin(282,226,'Stay out at 34%');break
 case 'tower':art=ring(135,181,76)+B(135,179,'tower')+route('231 172H398',false,true)+B(467,174,'factory')+pin(135,72,'01',true)+pin(468,74,'02',true);break
 case 'rockets':case 'wheels':case 'flame':case 'armor': {
   const part={rockets:'rocket',wheels:'truck',armor:'shield',flame:'flame'}[key]
   art=B(112,171,key==='wheels'?'factory':'lab')+route('161 171H217')+mark(295,171,part,1.72,0,hot)+route('363 171H433')
   if(key==='flame')art+=m(491,171,'truck',1.45,0,hot)
   else art+=group(493,172,3)
   break}
 case 'select':art=m(110,173,'die',1.8,13,hot)+route('178 171H264')+m(326,171,'shield',1.35)+route('380 171H441',false,true)+m(503,171,'shield',1.35);break
 default:throw Error(key)
 }
 return art+pin(133,340,l)+pin(464,340,r)
}

const scale={wave:['Wave size',2,16,'units'],pace:['Order pace',40,150,'index'],recover:['Repair threshold',5,85,'%'],labs:['Research labs',1,5,'labs'],towers:['Guard towers',0,8,'sites'],trucks:['Trucks',2,10,'trucks'],factories:['Factories',1,5,'sites'],reserve:['Power reserve',0,400,'power']}
function lesson(d,index){
 const [id,group,title,field,value,why,change,watch,clone,type,left,right]=d
 const profile=id==='random'?roster.warlord:roster[id], v=profile[field], [label,low,max,units]=scale[field]
 const name=id==='random'?'Random':profile.name
 const suffix=units==='%'?'%':''
 const before=id==='random'?'WARLORD':name.toUpperCase()
 const after=clone.toUpperCase(),pct=n=>Math.min(100,100*n/max)
 const bar=(k,n,color)=>'<div class="bcap">'+k+'<b>'+n+suffix+'</b></div><div class="bar"><div style="width:'+pct(n)+'%;background:'+color+'"></div></div>'
 const one=id==='random'?'Clone Warlord. Random can now draw its new variant.':profile.tip
 const effect=id==='random'?'Watch the name through the match. Random should keep the same identity.':({
 wave:'Compare group size at the first attack. A target is a guide, not a launch timer.',
 pace:'Watch the gap between orders. A higher value means quicker checks.',
 recover:'Compare how soon damaged units return to a working repair facility.',
 factories:'Check factory count after the seventh oil site. Watch for idle queues.',
 labs:'At minute five, count working labs and combat units together.',
 towers:'Count guard posts after the sixth oil site. Check how many wells survive.',
 trucks:'Count builders once six combat units are active. Include crews in production.',
 reserve:'With the same available power, compare which factory orders can start.'
 })[field]
 const markers=[sea,hot].map((c,i)=>'<marker id="a'+(i+1)+'" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="'+c+'"/></marker>').join('')
 const grid='<defs>'+markers+'<pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#74d9cb" opacity=".23"/></pattern></defs><rect width="600" height="365" fill="url(#grid)"/>'
 const terrain='<g stroke="#44757a" stroke-width="1.3" fill="none" opacity=".53">'+Array.from({length:9},(_,i)=>'<path transform="translate('+(-i*10)+' '+(i*9)+')" d="M-8 65Q51 60 65 18T202 -39"/><path transform="translate('+(i*10)+' '+(-i*9)+')" d="M400 387Q413 291 510 303T643 199"/>').join('')+'</g>'
 const drawing='<svg width="600" height="365" viewBox="0 0 600 365">'+grid+terrain+sketch(type,left,right)+'</svg>'
 return '<!doctype html><html><meta charset="utf-8"><style>*{box-sizing:border-box}body{padding:0;margin:0;font:22px/1.28 "Segoe UI",sans-serif;background:#f8f3e6;color:#102e35}section{width:1200px;height:680px;border-top:10px solid #e27339;padding:31px 42px 30px}header,.bcap,footer{display:flex;align-items:center;justify-content:space-between}header,.bcap,small{font:bold 18px/1.3 Consolas,monospace;letter-spacing:1.4px}header{color:#126961}h1{font-size:52px;letter-spacing:-2px;line-height:1.1;margin:15px 0 22px}h1 span{font-size:37px;margin-left:15px;color:#32646b;font-weight:500}main{display:grid;grid-template-columns:600px 1fr;gap:40px;align-items:stretch}article{background:#103541;border-radius:12px;overflow:hidden;height:365px}aside{align-self:center}small{display:block;color:#047062}h2{font-size:29px;margin:7px 0 15px;letter-spacing:-.65px}.bcap{height:31px;letter-spacing:.4px}.bcap b{font:700 25px "Segoe UI"}.bar{height:13px;background:#deded2;margin:6px 0 14px;border-radius:5px;overflow:hidden}.bar div{height:100%;border-radius:5px}p{font-size:22px;margin:14px 0 0}footer{border-top:2px solid #b1c7bc;padding:15px 0 0;margin:23px 0 0;gap:31px;justify-content:flex-start}footer b{font-size:22px;color:#075b57;white-space:nowrap}footer p{margin:0;font-size:22px}.fixed{font:600 19px Consolas,monospace;color:#285a5e}</style><body><section><header><div>JAC &nbsp;/&nbsp; FIELD GUIDE &nbsp; '+String(index+1).padStart(2,'0')+'</div><div>'+group.toUpperCase()+' &nbsp; • &nbsp; WARZONE 2100</div></header><h1>'+name+'<span>'+title+'</span></h1><main><article>'+drawing+'</article><aside><small>01 &nbsp; COPY &amp; CHANGE ONE SETTING</small><h2>'+label+' &nbsp; <span class="fixed">['+field+']</span></h2>'+bar(before,v,teal)+bar(after,value,'#cc5927')+'<p>'+one+'</p></aside></main><footer><b>02 &nbsp; Play &amp; compare</b><p>'+effect+'</p></footer></section></body></html>'
}
;(async()=>{
 const browser=await chromium.launch({headless:true,...(process.argv[3]?{executablePath:process.argv[3]}:{})})
 try{
  const p=await browser.newPage({viewport:{width:1200,height:680},offline:true})
  fs.mkdirSync(path.join(pageRoot,'images'),{recursive:true})
  for(const [i,d]of lessons.entries()){
   await p.setContent(lesson(d,i))
   const info=await p.evaluate(()=>({width:document.documentElement.scrollWidth,end:document.querySelector('footer').getBoundingClientRect().bottom,top:document.querySelector('article').getBoundingClientRect().top,side:document.querySelector('aside').getBoundingClientRect().height,header:document.querySelector('h1').offsetHeight,svg:!!document.querySelector('svg')}))
   if(info.width>1200||info.end>668||!info.svg||info.header>67||info.side>365)throw Error(d[0]+JSON.stringify(info))
   await p.screenshot({path:path.join(pageRoot,'images',d[0]+'.png')})
  }
  console.log('Verified and rendered',lessons.length,'illustrated lessons')
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
