(() => {
  const $=s=>document.querySelector(s);
  const form=$('#request'), car=$('#car'),wish=$('#wish'),send=$('#send');
  function update(){const service=form.querySelector('input:checked').value;const msg='Здравствуйте! Интересует '+service.toLowerCase()+'.'+(car.value.trim()?' Автомобиль и шины: '+car.value.trim()+'.':'')+(wish.value.trim()?' Удобное время: '+wish.value.trim()+'.':'')+' Подскажите стоимость и подтвердите время приезда.';$('#message').textContent=msg;send.href='https://wa.me/79872086903?text='+encodeURIComponent(msg);}
  if(form){form.addEventListener('input',update);form.addEventListener('submit',e=>e.preventDefault());update();}
  const alts=['Подъезд к мастерской с дороги','Автомобиль во время работы с колесом','Знак мастерской с инструментами','Колесо с зимней шиной','Фасад и вход в мастерскую','Мастерская со стороны площадки','Подъезд к мастерской зимой','Стальное колесо в мастерской','Шиномонтажное оборудование','Подсвеченный фасад Автосапожника','Автомобили у мастерской','Площадка перед мастерской','Станок в мастерской','Вход в Автосапожник вечером'];
  const pics=Array.from({length:13},(_,i)=>'assets/photos/'+(i+1)+'.webp').concat('assets/facade.webp');
  const order=[8,1,12,3,7,10,11,4,5,0,6,9,2];let pos=0,current=0,returnFocus;
  const gallery=$('#gallery'),zoom=$('#zoom'),large=$('#large');
  function render(){gallery.replaceChildren();$('#count').textContent=(pos+1)+' / '+order.length;for(let i=0;i<3;i++){let n=order[(pos+i)%order.length],b=document.createElement('button'),img=document.createElement('img');b.className='photo-button';b.dataset.photo=n;b.setAttribute('aria-label','Увеличить: '+alts[n]);img.src=pics[n];img.alt=alts[n];img.loading='lazy';b.append(img);gallery.append(b);}}
  function show(n){current=n;large.src=pics[n];large.alt=alts[n];$('#zoom-count').textContent=(n+1)+' / '+pics.length;if(!zoom.open){returnFocus=document.activeElement;zoom.showModal();}}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-photo]');if(b)show(Number(b.dataset.photo));});
  function move(d){if(zoom.open)show((current+d+pics.length)%pics.length);else{pos=(pos+d+order.length)%order.length;render();}}
  $('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);$('#zoom-prev').onclick=()=>move(-1);$('#zoom-next').onclick=()=>move(1);$('#zoom-close').onclick=()=>zoom.close();
  zoom.addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close();});
  document.addEventListener('keydown',e=>{if(zoom.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}});
  for(const area of [gallery,large]){let x,y;area.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY;},{passive:true});area.addEventListener('touchend',e=>{const dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))move(Math.sign(dx));},{passive:true});}
  render();
})();
