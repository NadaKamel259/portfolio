const $=s=>document.querySelector(s),ids=["1L-hzwgDLUP9PrDE1S5TpxqlfF_IljQWN","1ue3SqoLs8xKYyGqfPKQi7xZsexhXfaXw","19bT2vafQMwibV8IYzPcWA8iHje-ts8f1","1YqS9IRrqfEbiRe9tgKVIEvg7RGk9n9Bf","1et9vkABu8ThP7t1C-CnJ7fXZbY4Rfi-e","1IcFZAv6S4d5hgkHRcwWfu-1qaci8LOYe","1bXrshq_LOokQl9WfGxxFiXnBFr6siTRG","1q-RourSSTlDWKnYxR90djeb0vxHqBmFl","13lZe1oGfdMzOuECcGIjRIBTZxJLhXkgl","1YJH8I-4FIuPpSVbphX30pbDP6llPTPAF","1_YfrU3k_lAwO33oCPEWEGT3bikK47CYx","1hPa0qZJshqFLWdNRCNpVyTQsC9ZPz8ZK","15FiG3Mo048hd_mb21h3oiJ4SDeyegBpL"];
const names=['Eid Al-Adha','Along the Pier','EIT','Sea Breeze','Desert Lines','Oro Beach · Your Future Self','Hops Czech Bath','One Developer, Ten Landmarks','Oro Beach','Mark Resort','Next Home','Coming Soon','By the Water'];
const order=[8,7,0,12,6,9,5,11,1,10,4,3,2],group=i=>[0,5].includes(i)?'Motion graphics':[8,6,12,11,3].includes(i)?'Lifestyle':'Real estate';
$('.flower').innerHTML=Array.from({length:12},(_,i)=>'<rect x="-2.6" y="-20" width="5.2" height="15" rx="2" fill="#ffa6c8" transform="rotate('+i*30+')"/>').join('');
const play='<span class="play"></span>',cover=i=>'<img data-id="'+i+'" alt="" src="'+i+'.jpg">';
let list=order,active=8;
[7,12,8,0,6].forEach((i,n)=>{let b=document.createElement('button');b.className='tile';b.style.setProperty('--i',n-2);b.setAttribute('aria-label','Play '+names[i]);b.innerHTML=cover(i)+(i===8?'<video muted loop playsinline poster="8.jpg" src="oro.mp4"></video>'+play+'<span>Oro Beach</span>':'');b.onclick=()=>openFilm(i,order);$('.fan').append(b)});
const v=$('video'),toggle=$('.pause');let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion(){document.body.classList.toggle('paused',paused);toggle.innerHTML=paused?'▶ &nbsp; Play motion':'Ⅱ &nbsp; Pause motion';if(paused||$('dialog').open||document.hidden)v.pause();else v.play().catch(()=>{toggle.textContent='Play motion';paused=true})}
toggle.onclick=()=>{paused=!paused;motion()};document.addEventListener('visibilitychange',motion);motion();
let selected=order;
function filter(g){selected=order.filter(i=>g==='All'||group(i)===g);document.querySelectorAll('.filter').forEach(b=>b.setAttribute('aria-pressed',b.textContent===g));$('.grid').replaceChildren();selected.forEach(i=>{let b=document.createElement('button');b.className='card';b.innerHTML='<span class="cover">'+cover(i)+play+'</span><h3>'+names[i]+'</h3><small>'+group(i)+'</small>';b.onclick=()=>openFilm(i,selected);$('.grid').append(b)})}
for(let g of ['All','Lifestyle','Real estate','Motion graphics']){let b=document.createElement('button');b.textContent=g;b.className='filter';b.onclick=()=>filter(g);$('#filters').append(b)}filter('All');
const modal=$('dialog');
function openFilm(i,arr){
 active=i;list=arr;
 const path='https://drive.google.com/file/d/'+ids[i],fr=document.createElement('iframe');
 fr.title=names[i];fr.referrerPolicy='strict-origin-when-cross-origin';
 fr.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';fr.allowFullscreen=true;
 fr.src=path+'/preview';
 $('#player').replaceChildren(fr);$('#title').textContent=names[i];
 $('#source').href=path+'/view';$('#source').textContent='Open in Drive';
 if(!modal.open)modal.showModal();
 motion();
}
function step(n){openFilm(list[(list.indexOf(active)+n+list.length)%list.length],list)}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);$('#close').onclick=()=>modal.close();modal.onclose=()=>{$('#player').replaceChildren();motion()};modal.onclick=e=>{if(e.target===modal)modal.close()};modal.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
