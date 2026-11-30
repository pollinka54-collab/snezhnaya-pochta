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
function show(n){
 shown=n;letter.replaceChildren();if(!modal.open)modal.showModal();
 if(n===0){
  add('p','Дед Мороз и Снегурочка','date');heading('Добро пожаловать на почту!');
  add('p','Снежный ветер рассыпал наши звёзды. Коснись каждой, чтобы собрать их обратно на открытку.');
  const row=add('div','','stars'),status=add('p','');status.setAttribute('role','status');
  let count=0;
  for(let i=1;i<=3;i++){const b=document.createElement('button');b.className='star';b.textContent='☆';b.setAttribute('aria-label','Собрать звезду '+i);row.append(b);b.onclick=()=>{b.disabled=true;b.textContent='★';count++;status.textContent=count===3?'Все три на месте! Спасибо, помощник. Теперь письма найдут дорогу.':'Звёзд на открытке: '+count;};}
  return;
 }
 add('p',n+' декабря 2026','date');
 if(n>unlocked()){heading('Письмо ещё в пути');add('p','Почтовый снегирь принесёт его '+n+' декабря. Загляни в этот день!');return;}
 const [name,words]=days[n-1];heading(name);add('p',words);
 add('p',n===31?'Дед Мороз и Снегурочка':(n%2===0?'Твоя Снегурочка':'Твой Дед Мороз'),'date');
 const done=add('button',stars.has(n)?'Звезда получена':'Задание готово! Получить звезду','primary');
 done.disabled=stars.has(n);
 done.onclick=()=>{stars=readStars();stars.add(n);try{localStorage.setItem(key,JSON.stringify([...stars]));}catch{add('p','Звезда останется здесь, пока открыта страница.');}done.disabled=true;done.textContent='Звезда получена';refresh();};
}
days.forEach((_,i)=>{const b=document.createElement('button');b.className='stamp';b.textContent=i+1;b.onclick=()=>show(i+1);grid.append(b);});
$('#today').onclick=()=>show(unlocked());$('.close').onclick=()=>modal.close();
modal.onclose=()=>{shown=null;};modal.onclick=e=>{if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();};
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
  decorationsMoving = moving;
  house.toggleAttribute('data-still', !moving);
  house.toggleAttribute('data-play', moving);
  weather.textContent = moving ? 'Остановить анимацию' : 'Оживить терем';
}
weather.onclick = () => setDecorations(!decorationsMoving);
reduced.addEventListener('change', () => setDecorations(!reduced.matches));
setDecorations(decorationsMoving);
