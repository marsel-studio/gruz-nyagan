/* Public static exercise only: no API, network calls, storage, or real order creation. */
'use strict';
const $=id=>document.getElementById(id);
const form=$('booking'),result=$('exerciseResult');
const rates={hour:1500,moverHour:1000,perKm:65,interMin:3000,insurance:300,nightStart:22,nightEnd:7,nightSurcharge:300,holidayMultiplier:2,holidayMonth:1,holidayStartDay:1,holidayEndDay:5};
const rub=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const trip=()=>form.elements.trip.value;
// These are street names, not house or route validations. Local filtering only.
// Source: decree of Nyagan Administration 16.04.2025 no. 1071, public municipal road register;
// microdistrict/anniversary names from public GAR/FIAS directory (25.12.2026).
const localStreets=[["ул. Авиационная","Авиационная"],["ул. Алтайская","Алтайская"],["ул. имени Александра Кабанова","имени Александра Кабанова"],["ул. Биатлонная","Биатлонная"],["ул. Боровая","Боровая"],["ул. Брусничная","Брусничная"],["ул. Буровиков","Буровиков"],["ул. Быстрицкого","Быстрицкого"],["ул. Ветеранов","Ветеранов"],["ул. Весенняя","Весенняя"],["ул. Гагарина","Гагарина"],["ул. Геологов","Геологов"],["ул. Горького","Горького"],["ул. Декабристов","Декабристов"],["ул. Дерибасовская","Дерибасовская"],["ул. Дружбы","Дружбы"],["ул. Дедюхина","Дедюхина"],["ул. Ермака","Ермака"],["ул. Ендырская","Ендырская"],["ул. Железнодорожная","Железнодорожная"],["ул. Железнодорожников","Железнодорожников"],["ул. Жилая-1","Жилая-1"],["ул. Жилая-2","Жилая-2"],["ул. Жилая-3","Жилая-3"],["ул. Завокзальная","Завокзальная"],["ул. Загородных","Загородных"],["ул. Заречная","Заречная"],["ул. Западная","Западная"],["ул. Зимняя","Зимняя"],["ул. Интернациональная","Интернациональная"],["ул. Камчатская","Камчатская"],["ул. Кедровая","Кедровая"],["ул. Киевская","Киевская"],["ул. Кольцевая","Кольцевая"],["ул. Комарова","Комарова"],["ул. Комсомольская","Комсомольская"],["ул. Кристальная","Кристальная"],["ул. Крылова","Крылова"],["ул. Лазарева","Лазарева"],["ул. Лаптева","Лаптева"],["ул. Ленинградская","Ленинградская"],["ул. Ленина","Ленина"],["ул. Лесная","Лесная"],["ул. Лесников","Лесников"],["ул. Лорбинская","Лорбинская"],["ул. Магистральная","Магистральная"],["ул. Макарова","Макарова"],["ул. Майская","Майская"],["ул. Маяковского","Маяковского"],["ул. Минская","Минская"],["ул. Мира","Мира"],["ул. Мирная","Мирная"],["ул. Молдавская","Молдавская"],["ул. Молодежная","Молодежная"],["ул. Московская","Московская"],["ул. Набережная","Набережная"],["ул. Нагорная","Нагорная"],["ул. Новосибирская","Новосибирская"],["ул. Новая","Новая"],["ул. Новоселов","Новоселов"],["ул. Одесская","Одесская"],["ул. Отрадная","Отрадная"],["ул. Олимпийская","Олимпийская"],["ул. Первостроителей","Первостроителей"],["ул. Петра Великого","Петра Великого"],["ул. Пионерская","Пионерская"],["ул. Почтовая","Почтовая"],["ул. Приобская","Приобская"],["ул. Просвещения","Просвещения"],["ул. Приозерная","Приозерная"],["ул. Полярная","Полярная"],["ул. Пышменская","Пышменская"],["ул. Пушкина","Пушкина"],["ул. Полуденная","Полуденная"],["ул. Раимкулова","Раимкулова"],["ул. Районная-Октябрьская","Районная-Октябрьская"],["ул. Речная","Речная"],["ул. Романтиков","Романтиков"],["ул. Рябиновая","Рябиновая"],["ул. Северная","Северная"],["ул. Сергинская","Сергинская"],["ул. Серова","Серова"],["ул. Свердловская","Свердловская"],["ул. Светлая","Светлая"],["ул. Свободы","Свободы"],["ул. Связистов","Связистов"],["ул. Сибирская","Сибирская"],["ул. Снежная","Снежная"],["ул. Советская","Советская"],["ул. Солнечная","Солнечная"],["ул. Сосновая","Сосновая"],["ул. Спортивная","Спортивная"],["ул. Строительная","Строительная"],["ул. Сутормина","Сутормина"],["ул. Сухановская","Сухановская"],["ул. Таежная","Таежная"],["ул. Ташкентская","Ташкентская"],["ул. Тенистая-1","Тенистая-1"],["ул. Тенистая-2","Тенистая-2"],["ул. Тенистая-3","Тенистая-3"],["ул. Тенистая-4","Тенистая-4"],["ул. Тихая","Тихая"],["ул. Тихона Сенькина","Тихона Сенькина"],["ул. Торговая","Торговая"],["ул. Транспортная","Транспортная"],["ул. Трудовая","Трудовая"],["ул. Уральская","Уральская"],["ул. Урманная","Урманная"],["ул. Уютная","Уютная"],["пер. Воронежский","Воронежский"],["пер. Комарова","Комарова"],["пер. Майский","Майский"],["пер. Парковый","Парковый"],["пер. Пышменский","Пышменский"],["пер. Садовый","Садовый"],["пер. Свердловский","Свердловский"],["пер. Снежный","Снежный"],["пер. Сосновый","Сосновый"],["пер. Тепличный","Тепличный"],["проспект Нефтяников","Нефтяников"],["ул. 30 лет Победы","30 лет Победы"],["ул. 20 лет Нягани","20 лет Нягани"],["ул. 8 Марта","8 Марта"],["ул. 9 Мая","9 Мая"],["1-й микрорайон","1 микрорайон"],["2-й микрорайон","2 микрорайон"],["3-й микрорайон","3 микрорайон"],["4-й микрорайон","4 микрорайон"],["5-й микрорайон","5 микрорайон"],["6-й микрорайон","6 микрорайон"],["7-й микрорайон","7 микрорайон"],["8-й микрорайон","8 микрорайон"],["9-й микрорайон","9 микрорайон"],["10-й микрорайон","10 микрорайон"],["11-й микрорайон","11 микрорайон"],["12-й микрорайон","12 микрорайон"],["13-й микрорайон","13 микрорайон"]];
const interCities=["Нягань","Приобье","Унъюган","Талинка","Советский","Югорск","Ханты-Мансийск","Сургут","Екатеринбург","Ивдель","Серов","Тюмень","Пыть-Ях","Нефтеюганск","Урай","Мегион","Нижневартовск"];
const normalizeAddress=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[,.;]/g,' ').replace(/\s+/g,' ').trim();
function addressCandidates(id,value){
 let q=normalizeAddress(value).replace(/^(?:г(?:ород)?\s+)?нягань\s*/,'').replace(/^(?:ул(?:ица)?|пер(?:еулок)?|пр(?:оспект)?[- ]?т?)\s+/,'');
 const inter=id==='to'&&trip()==='inter';
 // Unknown or complete addresses are always free text, never fabricated building numbers.
 if(inter){q=normalizeAddress(value).replace(/^(?:г(?:ород)?|п(?:оселок)?|пгт)\s+/,'');if(q.length<2||/\d/.test(q))return [];return interCities.filter(c=>normalizeAddress(c).startsWith(q)&&normalizeAddress(c)!==q).slice(0,6).map(c=>({label:c,value:c+', ',kind:'Населённый пункт'}))}
 q=q.replace(/(^| )мкр(?= |$)/g,'$1микрорайон');if(q.length<2&&!/^\d$/.test(q))return [];
 const matches=localStreets.map(([label,alias])=>({label,value:label+', ',kind:'Улица / микрорайон',key:normalizeAddress(alias),long:normalizeAddress(label)}))
  .filter(x=>x.key.startsWith(q)||x.long.startsWith(q));
 return matches.slice(0,6);
}
function initAddressHints(id,onSelect){
 const input=$(id),ul=$(id+'-list');let items=[],selected=-1,blurTimer;
 const close=()=>{clearTimeout(blurTimer);ul.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');selected=-1;items=[];ul.replaceChildren()};
 const choose=i=>{const x=items[i];if(!x)return;close();input.value=x.value;input.focus();input.setSelectionRange(input.value.length,input.value.length);onSelect()};
 const highlight=i=>{selected=i;[...ul.children].forEach((el,k)=>el.setAttribute('aria-selected',String(k===i)));const el=ul.children[i];if(el){input.setAttribute('aria-activedescendant',el.id);el.scrollIntoView({block:'nearest'})}};
 const refresh=()=>{close();items=addressCandidates(id,input.value);ul.replaceChildren(...items.map((x,i)=>{const el=document.createElement('li');el.id=id+'-opt-'+i;el.setAttribute('role','option');el.setAttribute('aria-selected','false');const text=document.createElement('span');text.textContent=x.label;const kind=document.createElement('small');kind.textContent=x.kind;el.append(text,kind);el.addEventListener('mousedown',e=>e.preventDefault());el.addEventListener('click',()=>choose(i));return el}));ul.hidden=!items.length;input.setAttribute('aria-expanded',String(!!items.length))};
 input.addEventListener('input',refresh);
 input.addEventListener('keydown',e=>{if(ul.hidden||!items.length)return;if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();highlight((selected+(e.key==='ArrowDown'?1:-1)+items.length)%items.length)}else if(e.key==='Enter'&&selected>=0){e.preventDefault();choose(selected)}});
 input.addEventListener('blur',()=>{blurTimer=setTimeout(close,180)});
 form.addEventListener('reset',close);for(const r of form.querySelectorAll('[name="trip"]'))r.addEventListener('change',close);
}

initAddressHints('from',draw);initAddressHints('to',draw);
const nyDate=(days=0)=>new Date(Date.now()+5*3600000+days*86400000).toISOString().slice(0,10);
const nyHour=()=>new Date(Date.now()+5*3600000).getUTCHours();
function row(label,value){const d=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=rub(value);d.append(dt,dd);return d}
function calculation(){
 const inter=trip()==='inter',hours=+$('hours').value,movers=+$('movers').value,km=+$('km').value;
 const when=$('when').value,hr=when==='Сейчас'?nyHour():($('time').value?+$('time').value.slice(0,2):null);
 const serviceDate=when==='Другая дата'?$('date').value:nyDate(when==='Завтра'?1:0),[,month,day]=serviceDate.split('-').map(Number);
 const holiday=month===rates.holidayMonth&&day>=rates.holidayStartDay&&day<=rates.holidayEndDay;
 const night=!holiday&&!inter&&hr!==null&&(hr>=rates.nightStart||hr<rates.nightEnd),missing=inter&&!(km>0);
 const base=inter?Math.max(rates.interMin,km*rates.perKm):hours*rates.hour;
 const vehicle=Math.round(base),workers=hours*movers*rates.moverHour,nightExtra=night?hours*(1+movers)*rates.nightSurcharge:0,holidayExtra=holiday?Math.round((base+workers)*rates.holidayMultiplier)-vehicle-workers:0,ins=$('insurance').checked?rates.insurance:0;
 return {inter,hours,movers,km,night,holiday,missing,vehicle,holidayExtra,nightExtra,workers,ins,total:vehicle+holidayExtra+nightExtra+workers+ins,hr,serviceDate};
}
function draw(){
 $('cargo200Hint').hidden=$('what').value!=='Груз 200';
 const c=calculation(),rows=[];
 if(!c.missing)rows.push(row('Машина · '+(c.inter?c.km+' км':c.hours+' ч'),c.vehicle));
 if(c.movers)rows.push(row('Грузчики · '+c.movers+' × '+c.hours+' ч',c.workers));
 if(!c.missing&&c.nightExtra>0)rows.push(row('Ночная надбавка · '+rates.nightSurcharge+' ₽/ч × '+(1+c.movers)+' × '+c.hours+' ч',c.nightExtra));
 if(!c.missing&&c.holidayExtra>0)rows.push(row('Праздничная надбавка · тариф ×'+rates.holidayMultiplier,c.holidayExtra));
 if(c.ins)rows.push(row('Страховка (запрос)',c.ins));
 $('items').replaceChildren(...rows);
 $('total').textContent=c.missing?'Нужны км':rub(c.total);
 $('tripLabel').textContent=c.inter?'Нягань → Межгород':'Нягань → Нягань';
 $('priceNote').textContent=c.missing?'Укажите километраж в одну сторону.':(!c.holiday&&!c.inter&&c.hr===null?'Ночную надбавку учтём после выбора времени. ':'')+(!c.serviceDate?'Праздничный тариф учтём после выбора даты. ':'')+'Стоимость по выбранным параметрам.';
}
function mode(){
 const inter=trip()==='inter',when=$('when').value,dated=when==='Другая дата';
 $('distfield').hidden=!inter;$('km').required=inter;
 $('hourslabel').textContent=inter?'Погрузка, часов':'Машина, часов';
 $('schedule').hidden=when==='Сейчас';$('time').required=when!=='Сейчас';
 $('datefield').hidden=!dated;$('date').required=dated;$('date').min=nyDate();
 draw();
}
form.addEventListener('change',mode);form.addEventListener('input',draw);
form.addEventListener('submit',e=>{
 e.preventDefault();
 if(!form.reportValidity()||!$('consent').checked)return;
 const c=calculation();if(c.missing)return;
 $('exerciseTotal').textContent='Предварительная стоимость: '+rub(c.total)+'.';
 $('exerciseDemo').href='./demo.html#'+new URLSearchParams({cargo:$('what').value}).toString();for(const id of ['from','to','name','phone','note'])$(id).value='';form.hidden=true;result.hidden=false;result.focus();result.scrollIntoView({block:'start'});
});
$('newExercise').addEventListener('click',()=>{form.reset();result.hidden=true;form.hidden=false;mode();$('from').focus()});
mode();$('send').disabled=false;
