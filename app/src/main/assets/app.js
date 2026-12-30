const EN=['Home','Garden','History','Reminders','Settings',"Let's grow together",'Tell us a bit so we can set your daily goal.','Language','Weight (kg)','Wake up','Bedtime','Daily goal (ml)','Start growing','Today','day streak','to go','Goal reached! Your plant is happy.','Add water','Other drinks','Amount','Water','Tea','Coffee','Juice','Milk','Other','added','UNDO','Hot day (+300 ml)','My garden','Reach your daily goal to help your plant grow.','goal days until it blooms','Collected plants','Your week','Daily average','Goals reached','Recent drinks','Share weekly report','Reminders on','Repeat every (minutes)','Smart reminders','Stop at goal','Not getting reminders? Check my phone','Units','Time for a sip!','Your plant is a little thirsty.','Later','Delete','No drinks yet'];
const T={en:EN,
es:['Inicio','Jardín','Historial','Avisos','Ajustes','Crezcamos juntos','Cuéntanos un poco para fijar tu meta diaria.','Idioma','Peso (kg)','Despertar','Dormir','Meta diaria (ml)','Empezar','Hoy','días seguidos','por beber','¡Meta cumplida! Tu planta está feliz.','Añadir agua','Otras bebidas','Cantidad','Agua','Té','Café','Zumo','Leche','Otra','añadido','DESHACER','Día caluroso (+300 ml)','Mi jardín','Cumple tu meta diaria para que tu planta crezca.','días de meta para florecer','Plantas reunidas','Tu semana','Media diaria','Metas cumplidas','Bebidas recientes','Compartir informe semanal','Avisos activados','Repetir cada (minutos)','Avisos inteligentes','Parar al cumplir la meta','¿No llegan los avisos? Revisar mi teléfono','Unidades','¡Hora de beber!','Tu planta tiene un poco de sed.','Más tarde','Borrar','Aún no hay bebidas'],
pt:['Início','Jardim','Histórico','Lembretes','Ajustes','Vamos crescer juntos','Conte um pouco para definirmos sua meta diária.','Idioma','Peso (kg)','Acordar','Dormir','Meta diária (ml)','Começar','Hoje','dias seguidos','restantes','Meta cumprida! Sua planta está feliz.','Adicionar água','Outras bebidas','Quantidade','Água','Chá','Café','Suco','Leite','Outra','adicionado','DESFAZER','Dia quente (+300 ml)','Meu jardim','Cumpra a meta diária para sua planta crescer.','dias de meta para florir','Plantas colecionadas','Sua semana','Média diária','Metas cumpridas','Bebidas recentes','Compartilhar relatório semanal','Lembretes ativos','Repetir a cada (minutos)','Lembretes inteligentes','Parar ao cumprir a meta','Sem lembretes? Verificar meu celular','Unidades','Hora de beber!','Sua planta está com um pouco de sede.','Depois','Apagar','Nenhuma bebida ainda'],
hi:['होम','बगीचा','इतिहास','रिमाइंडर','सेटिंग','आइए साथ बढ़ें','रोज़ का लक्ष्य तय करने के लिए थोड़ी जानकारी दें।','भाषा','वज़न (kg)','जागने का समय','सोने का समय','रोज़ का लक्ष्य (ml)','शुरू करें','आज','दिन लगातार','बाकी','लक्ष्य पूरा! आपका पौधा खुश है।','पानी जोड़ें','अन्य पेय','मात्रा','पानी','चाय','कॉफ़ी','जूस','दूध','अन्य','जोड़ा गया','वापस लें','गर्म दिन (+300 ml)','मेरा बगीचा','पौधा बढ़ाने के लिए रोज़ का लक्ष्य पूरा करें।','लक्ष्य-दिन में फूल खिलेगा','जमा किए पौधे','आपका सप्ताह','रोज़ का औसत','पूरे हुए लक्ष्य','हाल के पेय','साप्ताहिक रिपोर्ट साझा करें','रिमाइंडर चालू','हर कितने मिनट में','स्मार्ट रिमाइंडर','लक्ष्य पर रोकें','रिमाइंडर नहीं आ रहे? फ़ोन जाँचें','इकाई','पानी पीने का समय!','आपका पौधा थोड़ा प्यासा है।','बाद में','हटाएँ','अभी कोई पेय नहीं'],
bn:['হোম','বাগান','ইতিহাস','রিমাইন্ডার','সেটিংস','চলুন একসাথে বাড়ি','দৈনিক লক্ষ্য ঠিক করতে একটু তথ্য দিন।','ভাষা','ওজন (kg)','ঘুম থেকে ওঠা','ঘুমের সময়','দৈনিক লক্ষ্য (ml)','শুরু করুন','আজ','দিন টানা','বাকি','লক্ষ্য পূরণ! আপনার গাছ খুশি।','পানি যোগ করুন','অন্য পানীয়','পরিমাণ','পানি','চা','কফি','জুস','দুধ','অন্যান্য','যোগ হয়েছে','ফিরিয়ে নিন','গরম দিন (+300 ml)','আমার বাগান','গাছ বড় করতে দৈনিক লক্ষ্য পূরণ করুন।','লক্ষ্য-দিন পরে ফুল ফুটবে','জমানো গাছ','আপনার সপ্তাহ','দৈনিক গড়','পূরণ হওয়া লক্ষ্য','সাম্প্রতিক পানীয়','সাপ্তাহিক রিপোর্ট শেয়ার করুন','রিমাইন্ডার চালু','কত মিনিট পরপর','স্মার্ট রিমাইন্ডার','লক্ষ্য পূরণে থামুন','রিমাইন্ডার আসছে না? ফোন পরীক্ষা করুন','একক','পানি খাওয়ার সময়!','আপনার গাছ একটু তৃষ্ণার্ত।','পরে','মুছুন','এখনো কোনো পানীয় নেই']};
const LANGS={en:'English',es:'Español',pt:'Português',hi:'हिन्दी',bn:'বাংলা'};
const DRINKS={water:['💧',20],tea:['🍵',21],coffee:['☕',22],juice:['🧃',23],milk:['🥛',24],other:['🥤',25]};
const N=window.Native;
const DEF={setup:false,lang:'en',weight:65,wake:420,sleep:1380,goal:2150,every:90,on:true,smart:true,stopAtGoal:true,unit:'ml',amount:250,log:[],goals:{},hotDate:''};
let d,page='home',pick='water',undo=null,timer;
function read(){let s={};try{s=JSON.parse(N?N.load():localStorage.getItem('d')||'{}')}catch(e){}d=Object.assign({},DEF,s)}
function save(re){const t=T[d.lang];Object.assign(d,{nTitle:t[44],nText:t[45],nLater:t[46]});const s=JSON.stringify(d);if(N)N.save(s,!!re);else try{localStorage.setItem('d',s)}catch(e){}}
const t=i=>T[d.lang][i];
const key=x=>{const a=new Date(x);return a.getFullYear()+'-'+String(a.getMonth()+1).padStart(2,'0')+'-'+String(a.getDate()).padStart(2,'0')};
const ago=n=>{const a=new Date();a.setHours(12,0,0,0);a.setDate(a.getDate()-n);return a};
const goal=()=>d.goal+(d.hotDate===key(Date.now())?300:0);
const total=k=>d.log.filter(e=>key(e.t)===k).reduce((s,e)=>s+e.ml,0);
const goalOf=k=>k===key(Date.now())?goal():(d.goals[k]||d.goal);
const met=k=>total(k)>0&&total(k)>=goalOf(k);
const goalDays=()=>[...new Set(d.log.map(e=>key(e.t)))].filter(met).length;
function streak(){let n=0,i=met(key(Date.now()))?0:1;while(met(key(ago(i)))){n++;i++}return n}
const fmt=ml=>d.unit==='oz'?(ml/29.5735).toFixed(1)+' fl oz':ml+' ml';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,Math.round(+v||a)));
function plant(stage,kind,size){
 const pot='<path d="M68 130H132L123 180H77Z" fill="#e8895a"/><rect x="62" y="123" width="76" height="14" rx="5" fill="#d9774a"/><circle cx="90" cy="153" r="4" fill="#3a2418"/><circle cx="110" cy="153" r="4" fill="#3a2418"/><path d="M90 163Q100 172 110 163" stroke="#3a2418" stroke-width="3" fill="none"/>';
 let p='';
 if(kind===1)p='<rect x="82" y="35" width="36" height="95" rx="18" fill="#2f9e5f"/><path d="M84 100H66Q54 100 54 86V68M116 85H134Q146 85 146 72V56" stroke="#2f9e5f" stroke-width="17" fill="none" stroke-linecap="round"/><circle cx="100" cy="36" r="11" fill="#f26f9b"/>';
 else if(kind===2)p='<path d="M100 130C96 108 124 105 108 80S92 62 100 52" stroke="#7a5140" stroke-width="12" fill="none"/><ellipse cx="100" cy="45" rx="42" ry="25" fill="#1f9d6b"/><ellipse cx="62" cy="80" rx="30" ry="18" fill="#35b97f"/><ellipse cx="143" cy="76" rx="30" ry="18" fill="#35b97f"/>';
 else if(stage===0)p='<ellipse cx="100" cy="116" rx="12" ry="9" fill="#7a5140"/>';
 else{p='<path d="M100 130V'+(stage>1?60:95)+'" stroke="#1f9d6b" stroke-width="8"/><path d="M100 110C70 114 52 98 52 80C80 76 100 88 100 110ZM100 100C128 104 150 88 150 68C120 66 100 80 100 100Z" fill="#35b97f"/>';
  if(stage>1)p+='<path d="M100 76C78 78 66 66 66 52C86 48 100 58 100 76Z" fill="#1f9d6b"/>';
  if(stage>2)p+=[0,72,144,216,288].map(a=>'<ellipse cx="100" cy="30" rx="11" ry="19" fill="#f26f9b" transform="rotate('+a+' 100 48)"/>').join('')+'<circle cx="100" cy="48" r="10" fill="#ffd34d"/>'}
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 200 200">'+p+pot+'</svg>'}
const stage=()=>{const n=goalDays()%7;return n===0?(total(key(Date.now()))?1:0):n<3?1:n<6?2:3};
const opt=(v,list)=>list.map(([a,b])=>'<option value="'+a+'"'+(String(a)===String(v)?' selected':'')+'>'+b+'</option>').join('');
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const field=(label,input)=>'<label class="card row"><b>'+label+'</b>'+input+'</label>';
const num=(k,v)=>'<input type="number" inputmode="numeric" data-k="'+k+'" value="'+v+'">';
const time=k=>'<input type="time" data-k="'+k+'" value="'+hm(d[k])+'">';
const sel=(k,list)=>'<select data-k="'+k+'">'+opt(d[k],list)+'</select>';
const check=k=>'<input type="checkbox" data-k="'+k+'"'+(d[k]?' checked':'')+'>';
const lang=()=>field(t(7),sel('lang',Object.entries(LANGS)));
const V={
setup:()=>'<h1>'+t(5)+'</h1><p class="sub">'+t(6)+'</p><div class="c">'+plant(1,0,160)+'</div>'+lang()+field(t(8),num('weight',d.weight))+field(t(9),time('wake'))+field(t(10),time('sleep'))+field(t(11),num('goal',d.goal))+'<button class="btn" data-a="start">'+t(12)+'</button>',
home:()=>{const k=key(Date.now()),n=total(k),g=goal();return '<div class="row"><h1>'+t(13)+'</h1><b>🔥 '+streak()+' '+t(14)+'</b></div><div class="c">'+plant(stage(),0,210)+'<div class="big">'+fmt(n)+' <span>/ '+fmt(g)+'</span></div><div class="bar"><i style="width:'+Math.min(100,n/g*100)+'%"></i></div><p class="sub">'+(n>=g?t(16):fmt(g-n)+' '+t(15))+'</p></div><button class="btn" data-a="quick">+ '+fmt(d.amount)+' · '+t(17)+'</button><button class="card c" data-a="go" data-v="add"><b>'+t(18)+'</b></button><button class="card c" data-a="hot" style="'+(d.hotDate===k?'outline:3px solid #f29b30':'')+'"><b>☀️ '+t(28)+'</b></button>'},
add:()=>'<h1>'+t(18)+'</h1><p class="sub"></p><div class="grid">'+Object.entries(DRINKS).map(([k,[e,i]])=>'<button class="card'+(pick===k?' on':'')+'" data-a="pick" data-v="'+k+'"><div class="e">'+e+'</div>'+t(i)+'</button>').join('')+'</div><h3>'+t(19)+' (ml)</h3><div class="chips">'+[150,250,350,500].map(v=>'<button class="'+(d.amount===v?'on':'')+'" data-a="amt" data-v="'+v+'">'+v+'</button>').join('')+'</div>'+field(t(19),num('amount',d.amount))+'<button class="btn" data-a="drink">+ '+t(DRINKS[pick][1])+'</button>',
garden:()=>{const n=goalDays(),got=Math.floor(n/7);return '<h1>'+t(29)+'</h1><p class="sub">'+t(30)+'</p><div class="card c">'+plant(stage(),0,170)+'<b>'+(7-n%7)+' '+t(31)+'</b><div class="bar"><i style="width:'+(n%7)/7*100+'%"></i></div></div><h3>'+t(32)+' ('+got+')</h3><div class="grid">'+Array.from({length:got},(_,i)=>'<div class="card">'+plant(3,i%3,80)+'</div>').join('')+'<div class="card"><div class="e">❔</div></div></div>'},
history:()=>{const days=[6,5,4,3,2,1,0].map(ago),vals=days.map(x=>total(key(x))),max=Math.max(goal(),...vals),used=vals.filter(v=>v);return '<h1>'+t(33)+'</h1><p class="sub"></p><div class="card"><div class="bars">'+days.map((x,i)=>'<div><span style="height:'+vals[i]/max*160+'px;background:'+(met(key(x))?'#1f9d6b':'#2f8fe8')+'"></span>'+x.toLocaleDateString(d.lang,{weekday:'short'})+'</div>').join('')+'</div></div><div class="card row"><b>'+t(34)+'</b>'+fmt(used.length?Math.round(used.reduce((a,b)=>a+b)/used.length):0)+'</div><div class="card row"><b>'+t(35)+'</b>'+days.filter(x=>met(key(x))).length+' / 7</div><button class="btn" data-a="share">'+t(37)+'</button><h3>'+t(36)+'</h3>'+(d.log.length?d.log.slice(-15).reverse().map(e=>'<div class="card row"><div><b>'+DRINKS[e.type][0]+' '+t(DRINKS[e.type][1])+'</b><small>'+new Date(e.t).toLocaleString(d.lang,{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+'</small></div><span>'+fmt(e.ml)+'</span><button data-a="del" data-v="'+e.t+'" aria-label="'+t(47)+'">✕</button></div>').join(''):'<p class="sub">'+t(48)+'</p>')},
reminders:()=>'<h1>'+t(3)+'</h1><p class="sub"></p>'+field(t(38),check('on'))+field(t(39),sel('every',[30,45,60,90,120,180].map(v=>[v,v])))+field(t(9),time('wake'))+field(t(10),time('sleep'))+field(t(40),check('smart'))+field(t(41),check('stopAtGoal'))+'<button class="btn" data-a="phone">'+t(42)+'</button>',
settings:()=>'<h1>'+t(4)+'</h1><p class="sub"></p>'+lang()+field(t(11),num('goal',d.goal))+field(t(43),sel('unit',[['ml','ml'],['oz','fl oz']]))+'<small class="c">Sip & Sprout 0.1</small>'};
function render(){const p=d.setup?page:'setup';document.getElementById('app').innerHTML=V[p]();const nav=document.getElementById('nav');nav.style.display=d.setup?'flex':'none';nav.innerHTML=[['home','🏠'],['garden','🌱'],['history','📊'],['reminders','⏰'],['settings','⚙️']].map(([k,e],i)=>'<button class="'+(page===k?'on':'')+'" data-a="go" data-v="'+k+'"><b>'+e+'</b>'+t(i)+'</button>').join('')}
function drink(type,ml){const e={t:Date.now(),type,ml};d.log.push(e);d.log=d.log.filter(x=>x.t>Date.now()-400*864e5);d.goals[key(e.t)]=goal();undo=e.t;save(true);
 const s=document.getElementById('snack');s.innerHTML='<span>'+fmt(ml)+' '+t(DRINKS[type][1])+' '+t(26)+'</span><button data-a="undo">'+t(27)+'</button>';s.style.display='flex';clearTimeout(timer);timer=setTimeout(()=>s.style.display='none',5000)}
function report(){const c=document.createElement('canvas');c.width=c.height=1080;const x=c.getContext('2d'),days=[6,5,4,3,2,1,0].map(ago),vals=days.map(v=>total(key(v))),used=vals.filter(v=>v);
 x.fillStyle='#f4f9ff';x.fillRect(0,0,1080,1080);x.textAlign='center';x.fillStyle='#14304a';x.font='bold 64px sans-serif';x.fillText('Sip & Sprout',540,150);x.font='40px sans-serif';x.fillText(t(33),540,230);
 x.fillStyle='#2f8fe8';x.font='bold 220px sans-serif';x.fillText(days.filter(v=>met(key(v))).length+' / 7',540,520);x.fillStyle='#14304a';x.font='44px sans-serif';x.fillText(t(35),540,610);
 x.fillText(t(34)+': '+fmt(used.length?Math.round(used.reduce((a,b)=>a+b)/used.length):0),540,780);x.fillText('🔥 '+streak()+' '+t(14),540,870);
 const url=c.toDataURL('image/png');if(N)N.share(url.split(',')[1]);else window.lastReport=url}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;read();
 if(a==='go')page=v;else if(a==='start'){d.setup=true;save(true);if(N)N.askNotifications()}
 else if(a==='quick')drink('water',d.amount);else if(a==='pick')pick=v;else if(a==='amt'){d.amount=+v;save()}
 else if(a==='drink'){drink(pick,d.amount);page='home'}
 else if(a==='undo'){d.log=d.log.filter(e=>e.t!==undo);document.getElementById('snack').style.display='none';save(true)}
 else if(a==='del'){d.log=d.log.filter(e=>e.t!==+v);save()}
 else if(a==='hot'){d.hotDate=d.hotDate===key(Date.now())?'':key(Date.now());d.goals[key(Date.now())]=goal();save()}
 else if(a==='share')report();else if(a==='phone'&&N)N.checkPhone();
 render()});
document.addEventListener('change',ev=>{const el=ev.target,k=el.dataset.k;if(!k)return;read();
 if(el.type==='checkbox')d[k]=el.checked;else if(el.type==='time'){if(!el.value)return;const[h,m]=el.value.split(':');d[k]=h*60+ +m}
 else if(k==='lang'||k==='unit')d[k]=el.value;else if(k==='weight'){d.weight=clamp(el.value,30,200);d.goal=clamp(Math.round(d.weight*33/50)*50,1200,4000)}
 else if(k==='goal')d.goal=clamp(el.value,500,6000);else if(k==='amount')d.amount=clamp(el.value,30,2000);else d[k]=+el.value;
 save(['on','every','wake','sleep','smart','lang'].includes(k));render()});
window.reload_=()=>{read();render()};
window.back_=()=>{if(d.setup&&page!=='home'){page='home';render();return true}return false};
read();render();
