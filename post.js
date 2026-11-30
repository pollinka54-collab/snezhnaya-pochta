const days=[
  [
    "Почтовый след",
    "Нарисуй пальчиком в воздухе дорожку от своего носа до воображаемого почтового ящика. Кто пойдёт по ней первым: зайка или лиса?"
  ],
  [
    "Варежки ищут пару",
    "Собери две пары варежек или носков. Перемешай их, а потом помоги каждой найти свою пару."
  ],
  [
    "Снежный оркестр",
    "Я стучу посохом: тук, тук, тишина. Повтори ладошками. Теперь придумай ритм для меня."
  ],
  [
    "Письмо зайчонку",
    "Нарисуй морковку на листе, сложи его пополам и подари игрушечному зайчику. Что он скажет?"
  ],
  [
    "Сугроб для мишки",
    "Устрой маленькой игрушке берлогу из подушки и пледа. Покажи, как тихонько сопит медведь."
  ],
  [
    "Угадай по шагам",
    "Прошагай, как большой медведь, а теперь как мышка. Пусть взрослый угадает каждого гостя."
  ],
  [
    "Ледяные узоры",
    "Нарисуй на бумаге одну длинную извилистую линию. Преврати её в морозный узор, добавив короткие веточки."
  ],
  [
    "Потерянный цвет",
    "У меня голубая шубка. Найди дома две вещи похожего цвета и покажи, какая тебе нравится больше."
  ],
  [
    "Письмо ветру",
    "Возьми полоску бумаги. Подуй на неё сначала тихо, потом чуть сильнее. Какой ветер прилетел к нам из леса?"
  ],
  [
    "Зимняя загадка",
    "Что зимой растёт морковкой вниз головой? Попробуй угадать, а потом нарисуй ответ. Подсказка: она свисает с крыши."
  ],
  [
    "Снеговик из трёх шариков",
    "Скатай из пластилина три шарика разного размера. Поставь их один на другой и дай снеговику смешное имя."
  ],
  [
    "Лисий хвост",
    "Положи шарф на пол извилистой дорожкой. Проведи рядом игрушечного лисёнка. Где он спрячется в конце?"
  ],
  [
    "Доброе письмо",
    "Выбери человека, которому хочешь сказать спасибо. Нарисуй ему маленький подарок и вручи со словами благодарности."
  ],
  [
    "Шорох в лесу",
    "Закрой глаза и послушай, как взрослый шуршит бумагой. Как думаешь, это ёжик или ветер в ёлках? Теперь поменяйтесь."
  ],
  [
    "Северное сияние",
    "Выбери три карандаша. Проведи по листу широкие цветные волны и нарисуй под ними крошечный домик."
  ],
  [
    "Снежная статуя",
    "Потанцуй под любимую песенку. Когда взрослый скажет «Мороз!», замри в самой смешной позе."
  ],
  [
    "Кто в посылке?",
    "Спрячь игрушку под платком. Дай взрослому две подсказки, чтобы он угадал, для кого приготовлена посылка."
  ],
  [
    "Ёлка из ладошек",
    "Обведи ладонь зелёным карандашом на бумаге. Поверни лист пальчиками вниз и укрась веточки кружочками."
  ],
  [
    "Почтовые сани",
    "Возьми небольшую коробку, посади в неё игрушку и отвези письмо от дивана до кресла. Объяви остановки!"
  ],
  [
    "Снежки в корзину",
    "Сомни лист бумаги в мягкий снежок. Поставь рядом корзину и попробуй попасть в неё. Затем передай ход взрослому."
  ],
  [
    "Зимние слова",
    "Я скажу «снег», а ты назови ещё что-нибудь зимнее. Передавайте ход друг другу, пока не наберётся пять слов."
  ],
  [
    "Следы на снегу",
    "Поставь на бумаге точки карандашом попарно. Дорисуй лапки. Кто пробежал по твоему листу?"
  ],
  [
    "Наряд для ёлочки",
    "Нарисуй ёлку и укрась её по очереди: круг, полоска, круг, полоска. Какое украшение будет следующим?"
  ],
  [
    "Чаепитие в тереме",
    "Рассади игрушки вокруг стола. Раздай воображаемый чай и спроси у каждого гостя, какой пирог он любит."
  ],
  [
    "Сказка из трёх слов",
    "Я даю тебе три слова: санки, зайчик, звезда. Придумай, как зайчик однажды повёз звезду на санках."
  ],
  [
    "Праздничный звон",
    "Придумай, как звучат три колокольчика: маленький, средний и большой. Позови каждым колокольчиком свою игрушку."
  ],
  [
    "Колыбельная для куклы",
    "Устрой куклу спать, накрой одеялом и сочини для неё одну строчку колыбельной. Я тихонько подпою."
  ],
  [
    "Секретный портрет",
    "Нарисуй Деду Морозу бороду необычной формы. Волнушки, завитки или звёздочки? Выбирай сам!"
  ],
  [
    "Новогодняя почта",
    "Сложи лист пополам и нарисуй спереди марку. Внутри спрячь рисунок для того, кто откроет твоё письмо."
  ],
  [
    "Репетиция праздника",
    "Придумай, как поздравили бы с Новым годом лягушка и котёнок. Позови взрослого и разыграйте маленькую сценку."
  ],
  [
    "Письмо под ёлку",
    "Сегодня мы со Снегурочкой доставили последнее письмо. Загадай с близкими по одному доброму желанию и спрячь рисунок своего желания под ёлку. С Новым годом!"
  ]
];
const $=s=>document.querySelector(s);
const modal=$('dialog'),letter=$('#letter'),grid=$('#grid');
const key='snezhnaya-pochta.2026';
let shown=null;
function unlocked(){return Math.max(0,Math.min(31,1+Math.floor((Date.now()-Date.UTC(2026,10,30,21))/86400000)));}
function readStars(){try{const ids=JSON.parse(localStorage.getItem(key)||'[]');return new Set(ids.filter(n=>Number.isInteger(n)&&n>=1&&n<=31));}catch{return new Set();}}
let stars=readStars();
function add(tag,value,cls){const el=document.createElement(tag);el.textContent=value;if(cls)el.className=cls;letter.append(el);return el;}
function heading(value){add('h2',value).id='title';}
function refresh(){
 const limit=unlocked();
 $('#today').textContent=limit?'Открыть письмо дня':'Открыть приветствие';
 $('#hint').textContent=limit===0?'Нажми на окошко с числом. Первое письмо придёт 1 декабря по Москве.':limit===31?'Все письма доставлены. Нажимай на окошки и на дверь с числом 31!':'Открывай окошки с 1 по '+limit+' декабря. Новое приходит в полночь по Москве.';
 $('#progress').textContent='Собрано звёзд: '+stars.size+' из 31';
 [...grid.children].forEach((b,i)=>{const n=i+1;b.classList.toggle('active',n===limit);b.classList.toggle('done',stars.has(n));b.setAttribute('aria-label',n+' декабря, '+(n>limit?'письмо в пути':stars.has(n)?'звезда получена':'письмо доставлено'));});
}
let flightTimer=0;
const flight=document.querySelector('#snow-flight');
const skipFlight=document.querySelector('#skip-flight');
function finishFlight(){
  clearTimeout(flightTimer);
  const wasFocused=document.activeElement===skipFlight;
  flight.hidden=true;
  letter.hidden=false;
  modal.classList.remove('in-flight');
  modal.setAttribute('aria-labelledby','title');
  modal.removeAttribute('aria-label');
  if(wasFocused&&modal.open)modal.querySelector('.close').focus({preventScroll:true});
}
function show(n){
  const entering=!modal.open;
  finishFlight();
  renderLetter(n);
  if(!entering||!decorationsMoving||reduced.matches)return;
  letter.hidden=true;
  flight.hidden=false;
  modal.classList.add('in-flight');
  modal.removeAttribute('aria-labelledby');
  modal.setAttribute('aria-label','Снежинка летит к письму');
  skipFlight.focus({preventScroll:true});
  flightTimer=setTimeout(finishFlight,1800);
}
skipFlight.onclick=finishFlight;
function renderLetter(n){
 stopVoice();shown=n;letter.replaceChildren();if(!modal.open)modal.showModal();
 if(n===0){
  add('p','Дед Мороз и Снегурочка','date');heading(named('Добро пожаловать на почту!'));voicePlayer(0);
  add('p','Снежный ветер рассыпал наши звёзды. Коснись каждой, чтобы собрать их обратно на открытку.');
  const row=add('div','','stars'),status=add('p','');status.setAttribute('role','status');
  let count=0;
  for(let i=1;i<=3;i++){const b=document.createElement('button');b.className='star';b.textContent='☆';b.setAttribute('aria-label','Собрать звезду '+i);row.append(b);b.onclick=()=>{b.disabled=true;b.textContent='★';count++;if(count===3){family.bonus=true;persist();toTree(0);}status.textContent=count===3?'Все три на месте! Спасибо, помощник. Теперь письма найдут дорогу.':'Звёзд на открытке: '+count;};}
  return;
 }
 add('p',n+' декабря 2026','date');
 if(n>unlocked()){heading('Письмо ещё в пути');add('p','Почтовый снегирь принесёт его '+n+' декабря. Загляни в этот день!');return;}
 const [name,words]=days[n-1];heading(name);if(family.name)add('p',family.name+', это письмо для тебя.');add('p',words);voicePlayer(n);
 add('p',n===31?'Дед Мороз и Снегурочка':(n%2===0?'Твоя Снегурочка':'Твой Дед Мороз'),'date');
 const done=add('button',stars.has(n)?'Звезда получена':'Задание готово! Получить звезду','primary');
 done.disabled=stars.has(n);if(done.disabled)toTree(n);
 done.onclick=()=>{stars=readStars();stars.add(n);try{localStorage.setItem(key,JSON.stringify([...stars]));}catch{add('p','Звезда останется здесь, пока открыта страница.');}done.disabled=true;done.textContent='Звезда получена';refresh();toTree(n);};
 if([4,7,14,18,23,29,31].includes(n))drawing(n);
}
days.forEach((_,i)=>{const b=document.createElement('button');b.className='stamp';b.textContent=i+1;b.onclick=()=>show(i+1);grid.append(b);});
$('#today').onclick=()=>show(unlocked());$('.close').onclick=()=>modal.close();
modal.onclose=()=>{finishFlight();stopVoice();shown=null;};modal.onclick=e=>{if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();};
let last=unlocked();function clock(){refresh();const now=unlocked();if(now!==last&&shown>0)show(shown);last=now;}
window.addEventListener('focus',clock);window.addEventListener('storage',()=>{stars=readStars();refresh();if(shown>0)show(shown);});setInterval(clock,15000);refresh();
const film=$('#film'),motion=$('#motion'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
function play(){film.play().catch(()=>{motion.textContent='Оживить открытку';});}
film.onplaying=()=>{motion.textContent='Пауза';};film.onpause=()=>{motion.textContent='Оживить открытку';};
motion.onclick=()=>{if(film.paused)play();else film.pause();};reduced.addEventListener('change',()=>{if(reduced.matches)film.pause();});if(!reduced.matches)play();
const house = document.querySelector('.terem');
const weather = document.querySelector('#weather');
let decorationsMoving = !reduced.matches;
function setDecorations(moving) {
  if(!moving)finishFlight();
  decorationsMoving = moving;
  house.toggleAttribute('data-still', !moving);
  house.toggleAttribute('data-play', moving);
  weather.textContent = moving ? 'Остановить анимацию' : 'Оживить терем';
}
weather.onclick = () => setDecorations(!decorationsMoving);
reduced.addEventListener('change', () => setDecorations(!reduced.matches));
setDecorations(decorationsMoving);

const recordings={"0":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184246_fd231ca8-afb7-4e03-8a82-de440cc746e3.wav","1":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184223_029ec809-5f6d-4334-85d7-ba492f8163b1.mp3","2":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184258_93c4d5c8-1daa-49b4-86f2-652779a62ef7.wav","3":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184259_a7fdfeca-7bdb-4910-8613-9c3e7cf24ca0.mp3","4":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184258_f6bdcd83-8542-4d7e-98d5-35c955795e27.wav","5":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184258_eb5dca78-f763-4a72-a803-faf6036bdd20.mp3","6":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184259_5e2703b1-f02f-483a-bcd5-345cd7bc918d.wav","7":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184258_8d478daf-8a26-4869-9deb-8f97289ba65e.mp3","8":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184305_3ff0487c-c30f-4609-b2fc-b9b84846d1e5.wav","9":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184304_2aa59778-abf4-416a-936f-99819c2fd07a.mp3","10":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184304_671b53bd-2a51-44f7-a39b-6786ccd9b669.wav","11":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184306_b09c6650-5a71-42e0-908b-54c67844f58f.mp3","12":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184305_d03d01c1-5cb7-4414-80f6-684b045e1a8c.wav","13":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184305_3960193a-c073-403f-a5b1-352f5270dc8f.mp3","14":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184426_f9efa646-6113-4b81-9020-0978caf1e617.wav","15":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184312_ec0c9094-17d9-41b5-abae-fe5d0b38dd18.mp3","16":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184312_f4e9473a-a929-45c5-9682-0b3881764652.wav","17":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184314_bfede29f-2f0b-40e8-b2ac-bd8d15a9bf23.mp3","18":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184312_337f3ad8-1353-41bb-aaad-7ea181873c65.wav","19":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184315_a24b68e6-60b9-481e-9173-32690cb766da.mp3","20":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184426_04a1fb07-3c84-4a6b-b4dc-cd1acfd481e8.wav","21":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184321_61a46284-30a3-4a4d-b756-381646d708cc.mp3","22":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184426_5e038b43-7b86-4ece-99ec-75ea94bd52ad.wav","23":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184322_380b492c-f42d-4f4f-a8d9-c7bd4cac9488.mp3","24":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184427_f9918fe9-7c5f-433f-87d2-8a037fbbe8b2.wav","25":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184322_563fbff0-d31e-455c-a659-56cd8775d379.mp3","26":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184329_7488e0c4-7ae1-4b24-8d83-d7cac86d3787.wav","27":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184329_a3de22d4-a4f0-4b54-9ce6-7a5ce0141b8b.mp3","28":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184436_1a013b88-3c2e-4242-bb02-bc89be5326bb.wav","29":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184327_2561e0cb-88c1-4131-8cbd-03612ee2adf0.mp3","30":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184549_b603c630-c4e9-4d34-b4db-e6582bb1c54f.wav","31":"https://d8j0ntlcm91z4.cloudfront.net/user_3J4ARjfGYGsa45rLOu25lyuDnHs/hf_20261130_184327_597c86cb-c2a4-4b68-9042-2de07e3e8024.mp3"};

const familyKey=key+'.family';
function loadFamily(){
  let record={};try{record=JSON.parse(localStorage.getItem(familyKey)||'{}')||{};}catch{}
  return {bonus:record.bonus===true,name:typeof record.name==='string'?record.name.slice(0,36):'',placed:{...record.placed},drawings:{...record.drawings}};
}
let family=loadFamily(),selected=null,player=null;
function persist(){try{localStorage.setItem(familyKey,JSON.stringify(family));return true;}catch{return false;}}
function named(text){return family.name?family.name+', добро пожаловать на почту!':text;}
function stopVoice(){if(player){player.pause();player.removeAttribute('src');player.load();player=null;}}
function voicePlayer(n){
  const label=add('p',n%2?'Голос Деда Мороза':'Голос Снегурочки','date');
  player=document.createElement('audio');player.controls=true;player.preload='none';player.className='voice-player';player.src=recordings[n];player.setAttribute('aria-label','Послушать письмо: '+label.textContent);letter.append(player);
}
const palette=['#efbc45','#e96255','#4bcbd4','#e88db0','#aba5ff','#cf8447'];
const symbols=['★','●','◆','♥','✦','♦'];
const names=['звезда','шар','льдинка','сердечко','снежинка','фонарик'];
const slots=[];
[2,3,4,5,6,6,6].forEach((count,row)=>{
 const spread=[12,21,32,45,56,64,74][row];
 for(let i=0;i<count;i++)slots.push([50-spread/2+i*spread/(count-1),22+row*9.4]);
});
function earned(){return [...(family.bonus?[0]:[]),...Array.from(stars).sort((a,b)=>a-b)];}
function button(text,fn,cls){const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;if(cls)b.className=cls;return b;}
function toyLabel(id){return names[id%6]+' · '+(id?'письмо '+id:'приветствие');}
function ornament(id){const span=document.createElement('span');span.className='orn';span.setAttribute('aria-hidden','true');span.style.setProperty('--paint',palette[id%6]);span.textContent=symbols[id%6];return span;}
function toTree(id){
 renderTree();
 const b=add('button','Повесить игрушку на ёлку','letter-extra');
 b.onclick=()=>{selected=id;renderTree();modal.close();$('#fir').scrollIntoView();};
}
function pendingToys(){return earned().filter(id=>!Number.isInteger(family.placed[id]));}
function renderTree(){
 const owned=earned(),pending=pendingToys();
 if(selected===null||!owned.includes(selected))selected=pending[0]??null;
 $('#visit-welcome').hidden=family.bonus;
 $('#fir-count').textContent='На ветках: '+(owned.length-pending.length)+'. В коробке: '+pending.length+'.';
 const box=$('#toy-box');box.replaceChildren();
 for(const id of pending){const b=button('',()=>{selected=id;renderTree();},'toy');b.append(ornament(id));b.setAttribute('aria-label',toyLabel(id));b.setAttribute('aria-pressed',String(selected===id));box.append(b);}
 $('#fir-tip').textContent=selected===null?(owned.length?'Чтобы перевесить игрушку, нажми на неё.':'Первую игрушку принесёт Снегурочка в приветствии.'):'Выбери ветку для игрушки «'+names[selected%6]+'».';
 const layer=$('#branches');layer.replaceChildren();
 slots.forEach(([x,y],i)=>{
  const occupant=owned.find(id=>family.placed[id]===i);
  const b=button('',()=>{
    if(occupant!==undefined){selected=occupant;}
    else if(selected!==null){family.placed[selected]=i;persist();selected=null;}
    renderTree();
  },'branch'+(selected!==null?' pick':''));
  b.style.left=x+'%';b.style.top=y+'%';b.disabled=occupant===undefined&&selected===null;
  b.setAttribute('aria-label',occupant!==undefined?'Перевесить: '+toyLabel(occupant):'Ветка '+(i+1));
  if(occupant!==undefined)b.append(ornament(occupant));layer.append(b);
 });
}
$('#visit-welcome').onclick=()=>show(0);
$('#child-name').value=family.name;$('#keep-name').onclick=()=>{family.name=$('#child-name').value.trim().slice(0,36);$('#name-result').textContent=persist()?'Готово. Имя сохранено в этом браузере.':'Имя запомнится до закрытия страницы.';};
function renderAlbum(){
 const album=$('#album');album.replaceChildren();
 for(const [n,url] of Object.entries(family.drawings)){if(typeof url!=='string'||!url.startsWith('data:image/png;base64,'))continue;const im=new Image();im.src=url;im.alt='Рисунок к письму '+n+' декабря';album.append(im);}
 if(!album.children.length)album.textContent='Здесь появятся твои ответы на письма с рисованием.';
}
function drawing(n){
 const section=document.createElement('details');section.className='drawing';const summary=document.createElement('summary');summary.textContent='Нарисовать ответ';section.append(summary);letter.append(section);
 const canvas=document.createElement('canvas');canvas.width=400;canvas.height=250;canvas.setAttribute('aria-label','Лист для рисунка пальцем');const ctx=canvas.getContext('2d');if(!ctx)return;
 function clear(){ctx.fillStyle='#fff9ed';ctx.fillRect(0,0,400,250);}clear();
 if(family.drawings[n]){const im=new Image();im.onload=()=>ctx.drawImage(im,0,0);im.src=family.drawings[n];}
 let color='#ad3043',pen=null;
 const tools=document.createElement('div');tools.className='paint-tools';
 for(const [name,paint] of [['Красный','#ad3043'],['Синий','#28699b'],['Зелёный','#287655'],['Золотой','#b77c19']]){
  const b=button('●',()=>{color=paint;for(const s of tools.children)s.setAttribute('aria-pressed',String(s===b));});b.style.color=paint;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(color===paint));tools.append(b);
 }
 function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*250/r.height];}
 canvas.onpointerdown=e=>{pen=e.pointerId;canvas.setPointerCapture(pen);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=5;ctx.lineCap='round';const [x,y]=point(e);ctx.beginPath();ctx.arc(x,y,2.5,0,2*Math.PI);ctx.fill();ctx.beginPath();ctx.moveTo(x,y);};
 canvas.onpointermove=e=>{if(e.pointerId===pen){ctx.lineTo(...point(e));ctx.stroke();}};canvas.onpointerup=canvas.onpointercancel=()=>{pen=null;};
 const msg=document.createElement('p');msg.setAttribute('role','status');
 section.append(tools,canvas,button('Очистить лист',clear,'letter-extra'),button('В семейный альбом',()=>{family.drawings[n]=canvas.toDataURL('image/png');msg.textContent=persist()?'Рисунок в альбоме!':'Альбом доступен до закрытия страницы.';renderAlbum();},'letter-extra'),msg);
}
$('#export-card').onclick=async()=>{
 const img=$('#fir-image');try{await img.decode();}catch{$('#fir-tip').textContent='Открытка загружается. Попробуй ещё раз.';return;}
 const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight+80;const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 40px Georgia';
 for(const id of earned()){const p=slots[family.placed[id]];if(!p)continue;ctx.fillStyle=palette[id%6];ctx.strokeStyle='#674725';ctx.lineWidth=2;const x=p[0]*canvas.width/100,y=p[1]*img.naturalHeight/100;ctx.strokeText(symbols[id%6],x,y);ctx.fillText(symbols[id%6],x,y);}
 ctx.fillStyle='#fff3d6';ctx.fillRect(0,img.naturalHeight,canvas.width,80);ctx.fillStyle='#244e46';ctx.font='bold 34px Georgia';ctx.fillText('С Новым годом!',canvas.width/2,img.naturalHeight+40);const link=document.createElement('a');link.href=canvas.toDataURL('image/png');link.download='Моя-новогодняя-ёлка.png';link.click();
};
window.addEventListener('storage',e=>{if(e.key===familyKey||e.key===key){family=loadFamily();stars=readStars();renderTree();renderAlbum();}});
renderTree();renderAlbum();