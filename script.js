const $=id=>document.getElementById(id);
const S=[
['Universitas Gunadarma','S1 Informatika, 2026 – sekarang','Jl. Margonda Raya No. 100, Pondok Cina, Kec. Beji, Kota Depok, Jawa Barat 16424','gunadarma'],
['SMA Perguruan Rakyat 1 Jakarta','SMA, lulus 2024','Jl. Yon Zikon 14, RT. 04/RW. 06, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12640','smaypr'],
['SMP Negeri 254 Jakarta','SMP, lulus 2023','Jl. Gandaria V No. 4, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620','smpn254'],
['SDN Jagakarsa 05 Pagi','SD, lulus 2020','Jl. Sirsak No. 67, RT. 001/RW. 002, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620','sdn05']];
const ph=(f,n)=>`<div class="ph">assets/${f}<img src="assets/${f}" alt="${n}" onerror="this.remove()"></div>`;
const map=s=>`<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s[0]+', '+s[2])}">Buka di Google Maps</a>`;
$('edu').innerHTML=S.map(s=>`<li><div><b>${s[0]}</b><small>${s[1]}</small><p>${s[2]}</p>${map(s)}</div>${ph(s[3]+'.jpeg',s[0])}</li>`).join('');
const D={hobi:[['Ngabers & modifikasi motor','Menyukai suasana ngabers serta detail rombakan tampilan dan modifikasi motor.','hobby-motor.jpg'],['Menggambar & sketsa','Menuangkan ide, karakter, dan konsep visual ke dalam gambar.','hobby-gambar.jpg']],
sekolah:S.map(s=>[s[0],s[1],s[3]+'.jpeg']),favorit:[['Nasi goreng','Makanan favorit utama Alfredo: gurih, praktis, dan selalu pas.','nasi-goreng.jpg']]};
function tab(t){$('row').innerHTML=D[t].map(x=>`<article class="card">${ph(x[2],x[0])}<h3 style="font-size:17px;margin-top:10px">${x[0]}</h3><p>${x[1]}</p></article>`).join('');document.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t==t))}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab(b.dataset.t);if(b.className=='folder')$('portfolio').scrollIntoView()});tab('hobi');

$('bmiBtn').onclick=()=>{const t=+$('tb').value,b=+$('bb').value,m=(t/100)**2;if(t<120||t>230||b<25||b>300)return $('bmiOut').textContent='Isi tinggi 120–230 cm dan berat 25–300 kg.';const i=b/m,k=i<18.5?'Kurus':i<=25?'Normal':i<=27?'Gemuk':'Obesitas';
$('bmiOut').textContent=`BMI ${i.toFixed(1)} (${k})\nBerat ideal (Broca): ${((t-100)*(1-$('sex').value)).toFixed(1)} kg\nRentang sehat: ${(18.5*m).toFixed(1)}–${(25*m).toFixed(1)} kg`};
$('hrBtn').onclick=()=>{const a=+$('age').value,v=$('act').value;if(a<10||a>100)return $('hrOut').textContent='Isi usia 10–100 tahun.';const r=v=='0'?[60,100]:v.split(',').map(p=>Math.round((220-a)*p/100));$('hrOut').textContent=`Perkiraan zona: ${r[0]}–${r[1]} BPM\nMaksimum: ${220-a} BPM`};
let T=[];$('tap').onclick=()=>{const n=performance.now();if(T.length&&n-T.at(-1)>3000)T=[];T.push(n);T=T.slice(-10);$('tapOut').textContent=T.length<5?`${T.length} ketukan…`:`${Math.round(60000*(T.length-1)/(n-T[0]))} BPM`};
const Q=[['Waktu paling fokus',['Pagi','Siang','Malam']],['Cara mengembalikan mood',['Riding motor','Menggambar','Makan enak','Tidur']],['Pola istirahat',['Tidur teratur','Sering begadang','Tidur siang singkat']],['Gaya belajar',['Praktik langsung','Menonton video','Membaca','Diskusi']]];
$('quiz').innerHTML=Q.map(q=>`<label>${q[0]}<select><option value="">Pilih…</option>${q[1].map(o=>`<option>${o}</option>`).join('')}</select></label>`).join('');
$('qBtn').onclick=()=>{const s=[...document.querySelectorAll('#quiz select')];$('qOut').textContent=s.some(x=>!x.value)?'Jawab semua pertanyaan dulu.':s.map((x,i)=>Q[i][0]+': '+x.value).join('\n')};

$('copy').onclick=async()=>{if(!$('mm').value.trim())return $('mOut').textContent='Tulis pesannya dulu.';const t=`Halo Alfredo, saya ${$('mn').value||'pengunjung'}.\n${$('mm').value}`;try{await navigator.clipboard.writeText(t);$('mOut').textContent='Pesan tersalin.'}catch(e){$('mOut').textContent='Salin teks ini:\n'+t}};
let C=[];try{C=JSON.parse(localStorage.getItem('komentar'))||[]}catch(e){}
function draw(){$('list').textContent='';C.forEach(c=>{const d=document.createElement('div');d.className='com';const a=document.createElement('span');a.className='av';if(c.f)a.style.backgroundImage=`url(${c.f})`;else a.textContent=c.n[0].toUpperCase();const p=document.createElement('p'),b=document.createElement('b');b.textContent=c.n;p.append(b,document.createElement('br'),c.m);d.append(a,p);$('list').append(d)})}
$('post').onclick=async()=>{const n=$('cn').value.trim(),m=$('cm').value.trim();if(!n||!m)return $('cOut').textContent='Isi nama dan komentar.';let f='';if($('cf').files[0])try{const i=await createImageBitmap($('cf').files[0]),c=document.createElement('canvas'),s=Math.min(i.width,i.height);c.width=c.height=72;c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,72,72);f=c.toDataURL('image/jpeg',.8)}catch(e){}
C.unshift({n,m,f});try{localStorage.setItem('komentar',JSON.stringify(C))}catch(e){}draw();$('cm').value='';$('cOut').textContent='Komentar terkirim (tersimpan di browser ini).'};draw();

const L=[...document.querySelectorAll('nav a')];
addEventListener('scroll',()=>{let k=0;['home','about','portfolio','contact'].forEach((id,i)=>{if($(id).getBoundingClientRect().top<innerHeight/2)k=i});L.forEach((a,i)=>a.classList.toggle('on',i==k))},{passive:true});

/* === Animasi === */
const diam=matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;$('bar').style.scale=`${scrollY/max} 1`;if(!diam)document.querySelector('.city').style.translate=`0 ${Math.min(scrollY*.15,120)}px`},{passive:true});
$('tap').addEventListener('click',()=>{const b=$('tap');b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')});
if(!diam){
  // muncul saat digulir
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,translate:'0 40px'},{opacity:1,translate:'0 0'}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'});io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll('h2,.intro>*,li,.folder,.grid>.card').forEach(el=>io.observe(el));
  // kartu miring mengikuti kursor
  document.querySelectorAll('.grid>.card').forEach(c=>{c.onpointermove=e=>{if(e.pointerType!='mouse')return;const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*5+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*5+'deg')};c.onpointerleave=()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
  // partikel energi + percikan saat klik
  const cv=$('fx'),g=cv.getContext('2d'),warna=['#00d5ff','#8b63ff','#ffb300'];
  const ukur=()=>{cv.width=innerWidth;cv.height=innerHeight};ukur();addEventListener('resize',ukur);
  const baru=(x,y,vx,vy,umur)=>({x,y,vx,vy,umur,w:warna[Math.random()*3|0]});
  const latar=Array.from({length:35},()=>baru(Math.random()*innerWidth,Math.random()*innerHeight,0,-.2-Math.random()*.5,Infinity));
  let api=[];
  addEventListener('pointerdown',e=>{for(let i=0;i<16;i++){const a=i/16*6.28;api.push(baru(e.clientX,e.clientY,Math.cos(a)*4,Math.sin(a)*4,30))}});
  (function gambar(){g.clearRect(0,0,cv.width,cv.height);api=api.filter(p=>p.umur-->0);
    [...latar,...api].forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.y<0)p.y=cv.height;g.fillStyle=p.w;g.globalAlpha=.7;g.beginPath();g.arc(p.x,p.y,2.2,0,7);g.fill()});
    requestAnimationFrame(gambar)})();
  // kilat di langit
  setInterval(()=>document.querySelector('.flash').animate([{opacity:0},{opacity:.5},{opacity:0},{opacity:.25},{opacity:0}],450),6000);
}
