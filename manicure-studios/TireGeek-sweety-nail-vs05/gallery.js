const q=s=>document.querySelector(s),rail=q('.rail'),pics=[...rail.children],v=q('#viewer'),costs=q('#cost')
let index=0
function show(i){
 index=(i+pics.length)%pics.length
 let src=pics[index].querySelector('img'),img=v.querySelector('img')
 img.src=src.src.replace('/assets/t','/assets/')
 img.alt=src.alt
 v.querySelector('span').textContent=(index+1)+' / '+pics.length
 if(!v.open)v.showModal()
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button')
 if(e.target.tagName==='DIALOG'&&e.target===v)e.target.close()
 if(!b)return
 if(b.matches('.close'))b.closest('dialog').close()
 if(b.hasAttribute('data-price')){costs.showModal();costs.scrollTop=0}
 if(b.matches('.pic'))show(+b.dataset.photo)
 if(b.dataset.step){
 let n=+b.dataset.step
 if(v.open)show(index+n)
 else rail.scrollTo({left:n>0&&rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2?0:n<0&&rail.scrollLeft<2?rail.scrollWidth:rail.scrollLeft+n*(pics[1].offsetLeft-pics[0].offsetLeft),behavior:'smooth'})
 }
})
document.addEventListener('keydown',e=>{if(v.open&&['ArrowLeft','ArrowRight'].includes(e.key))show(index+(e.key==='ArrowLeft'?-1:1))})
let x
v.ontouchstart=e=>x=e.touches[0].clientX
v.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50)show(index-Math.sign(dx))}
