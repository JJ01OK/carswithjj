const catalogue=[
{slug:'taycan',make:'Porsche',model:'Taycan',photo:'taycan-1.jpg',spec:['2019','Germany','Road','Electric','Varies by trim'],intro:'One last gift. Whoever wrapped the presents knew exactly which Porsche was going next to the tree.',note:'Porsche unveiled the Taycan in 2019. The Turbo and Turbo S were the first versions to arrive. Both used a two-speed gearbox on the rear axle.',url:'https://newsroom.porsche.com/en/2019/products/porsche-taycan-world-premiere-live-all-electric-sports-car-18445.html'},
{slug:'f355',make:'Ferrari',model:'F355',photo:'f355.png',spec:['1994','Italy','Road','3.5 L V8','380 PS'],intro:'When Ferrari still made art. A low nose, a pair of pop-up lights and a V8 that sings all the way to the redline.',note:'The name gives away two details. The 35 stands for 3.5 litres and the last 5 counts the valves in each cylinder. That’s 40 valves tucked under the rear deck.',url:'https://www.ferrari.com/en-EN/auto/f355-berlinetta'},
{slug:'p919',make:'Porsche',model:'919 Hybrid',photo:'p919-2.jpg',spec:['2017','Germany','Endurance','2.0 L turbo V4','≈ 900 PS'],intro:'Four cylinders at the rear. An electric motor at the front. And a second life for wasted exhaust energy.',note:'The 919 recovered energy from front braking and from the exhaust stream. Both fed the battery that powered the front motor. The power figure combines the V4 and electric motor for the 2017 race season.',url:'https://newsroom.porsche.com/en/motorsports/porsche-world-premiere-monza-919-hybrid-2017-le-mans-prototype-13583.html'}]
const cars=Object.keys(posts).map(key=>catalogue.find(c=>c.slug===key))
const labels=['Year','Origin','Type','Engine','Power'], el=id=>document.getElementById(id)
let current=0
function cClass(c){return c.slug==='p919'?'slide race':''}
function pic(i,cls=''){return `<div class="pic ${cls}"><img class="${cClass(cars[i])||""}" src="${cars[i].photo}" alt="${cars[i].make} ${cars[i].model}"></div>`}
// Stack the text panels in one grid cell so the tallest one sets the layout.
el('story').innerHTML=`<div class="feature-text">${cars.map(c=>`<div aria-hidden="true"><small class="tag">Featured car &nbsp; / &nbsp; ${c.spec[0]}</small><h1>${c.make} <em>${c.model}</em></h1><p>${c.intro}</p></div>`).join('')}</div><button class="cta" onclick="detail(current)">View carousel</button>`
const featurePanels=el('story').querySelectorAll('.feature-text > div')
function show(n){
 current=n%cars.length
 featurePanels[current].removeAttribute('aria-hidden')
 featurePanels.forEach((panel,i)=>{if(i!==current)panel.setAttribute('aria-hidden','true')})
 el('hero').innerHTML=pic(current,'cover')
 el('counter').innerHTML=`<span class="red">${String(current+1).padStart(2,'0')}</span> / ${String(cars.length).padStart(2,"0")}`
}
const normalize = s => s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'')
function slideFile(car,i){return posts[car.slug].images?.[i] || car.slug+'-'+(i+1)+'.jpg'}
function filterCars(q){
 el('grid').innerHTML=cars.map((c,i)=>normalize([c.make,c.model,...c.spec,c.intro].join(' ')).includes(normalize(q))?`<button class="card" onclick="detail(${i})"><img class="thumb" loading="lazy" src="${slideFile(c,0)}" alt=""><small>${c.spec[0]} · ${c.spec[2]}</small><h3>${c.make} ${c.model}</h3></button>`:'').join('')||'No cars found. Try another search.'
}
function openPanel(title,html){el('heading').textContent=title;el('body').innerHTML=html;if(!el('modal').open)el('modal').showModal();else el('modal').querySelector('.close').focus();el('modal').scrollTop=0}
function table(ids){return '<table>'+labels.map((label,k)=>'<tr><th>'+label+'</th>'+ids.map(i=>'<td>'+cars[i].spec[k]+'</td>').join('')+'</tr>').join('')+'</table>'}
function detail(i){
 const c=cars[i], post=posts[c.slug]
 openPanel(c.make+' '+c.model, `<div class="spread"><div><img id="frame" alt=""><div class="row turn"><button id="prev">Previous</button><small id="position" aria-live="polite"></small><button id="next">Next</button></div></div><div class="info"><a href="https://www.instagram.com/carswithjj_/" target="_blank" rel="noopener">@carswithjj_</a><p id="caption"></p><details><summary>Specifications</summary><p>${c.note}</p>${table([i])}<a href="${c.url}">Manufacturer source</a></details><a href="${c.slug}-credits.txt" target="_blank" rel="noopener">Photo credits</a><br><button class="cta" onclick="compare(${i})">Compare cars</button></div></div>`)
 el('caption').textContent=post.caption||c.intro
 let slide=0,start
 const frame=el('frame')
 function turn(delta){
  slide=(slide+delta+post.count)%post.count
  frame.src=slideFile(c,slide)
  frame.alt=post.alt[slide]
  el('position').textContent=(slide+1)+' / '+post.count
 }
 el('prev').onclick=()=>turn(-1)
 el('next').onclick=()=>turn(1)
 frame.ontouchstart=e=>start=e.changedTouches[0].clientX
 frame.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)turn(dx<0?1:-1)}
 el('modal').onkeydown=e=>{if(!frame.isConnected)return;if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)}
 turn(0)
}
function compare(a=current,b=(a+1)%cars.length){
 let ids=[a,b]
 openPanel('Compare','<div class="pair">'+ids.map((id,k)=>`<div><select aria-label="Car ${k+1}" onchange="changeCar(${k},+this.value)">${cars.map((c,i)=>`<option value="${i}" ${i===id?'selected':''}>${c.model}</option>`).join('')}</select>${pic(id)}${cars[id].make}</div>`).join('')+'</div>'+table(ids))
 window.changeCar=(k,v)=>{if(ids[1-k]===v)ids.reverse();else ids[k]=v;compare(...ids);document.querySelectorAll('select')[k].focus()}
}
function credits(){openPanel('Photography & sources',cars.map(c=>`<h3>${c.make} ${c.model}</h3><p><a href="${c.slug}-credits.txt">Slide credits and licenses</a> · <a href="${c.url}">Specifications</a></p>`).join(''))}
show(0);filterCars('')

