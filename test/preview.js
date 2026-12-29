/* Public static exercise only: no API, network calls, storage, or real order creation. */
'use strict';
const $=id=>document.getElementById(id);
const form=$('booking'),result=$('exerciseResult');
const rates={hour:1500,moverHour:1000,perKm:65,interMin:3000,insurance:300,nightStart:22,nightEnd:7,nightSurcharge:300,holidayMultiplier:2,holidayMonth:1,holidayStartDay:1,holidayEndDay:5};
const rub=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const trip=()=>form.elements.trip.value;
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
 $('exerciseDemo').href='./demo.html#'+new URLSearchParams({cargo:$('what').value}).toString();form.hidden=true;result.hidden=false;result.focus();result.scrollIntoView({block:'start'});
});
$('newExercise').addEventListener('click',()=>{form.reset();result.hidden=true;form.hidden=false;mode();$('from').focus()});
mode();$('send').disabled=false;
