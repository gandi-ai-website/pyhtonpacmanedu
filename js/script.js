const L=[
{n:'1. Lurus',g:'Makan semua titik. Pakai maju(jumlah_langkah).',h:'maju(5);',map:["########","#P.....#","########"],code:'// ketik perintahmu di bawah\n'},
{n:'2. Belok',g:'Gunakan kanan() untuk berbelok 90 derajat ke kanan.',h:'maju(4);\nkanan();\nmaju(3);',map:["#######","#P....#","#####.#","#####.#","#####.#","#######"],code:''},
{n:'3. Ulangi',g:'Kelilingi kotak. Daripada menulis 8 baris, pakai perulangan for.',h:'for (let i = 0; i < 4; i++) {\n  maju(4);\n  kanan();\n}',map:["#######","#P....#","#.###.#","#.###.#","#.###.#","#.....#","#######"],code:'for (let i = 0; i < 4; i++) {\n  \n}\n'},
{n:'4. Jika',g:'Jalurnya berliku. Pakai if (depanBebas()) agar Pac-Man memutuskan sendiri.',h:'for (let i = 0; i < 20; i++) {\n  if (depanBebas()) {\n    maju(1);\n  } else {\n    kanan();\n  }\n}',map:["#######","#P....#","#####.#","#.....#","#######"],code:'for (let i = 0; i < 20; i++) {\n  \n}\n'},
{n:'5. Hantu',g:'Hindari hantu merah. Rencanakan rute lewat jalur bawah. kiri() belok ke kiri.',h:'kanan();\nmaju(2);\nkiri();\nmaju(4);\nkiri();\nmaju(2);\nkiri();\nmaju(1);',map:["#######","#P G..#","#.###.#","#.....#","#######"],code:''},
{n:'6. Fungsi',g:'Buat fungsi tangga() sekali, lalu panggil berulang untuk menuruni tangga.',h:'function tangga() {\n  maju(1);\n  kanan();\n  maju(1);\n  kiri();\n}\nfor (let i = 0; i < 4; i++) {\n  tangga();\n}',map:["#######","#P.####","##..###","###..##","####..#","#####.#","#######"],code:'function tangga() {\n  \n}\n\n'},
{n:'7. Variabel',g:'Simpan angka di variabel (let sisi = 5) supaya mudah diubah. Kelilingi kotak besar.',h:'let sisi = 5;\nfor (let i = 0; i < 4; i++) {\n  maju(sisi);\n  kanan();\n}',map:['########','#P.....#','#.####.#','#.####.#','#.####.#','#.####.#','#......#','########'],code:'let sisi = 5;\n'},
{n:'8. Tangan Kanan',g:'Jalur berkelok ke kiri dan kanan. Pakai if / else if dengan kananBebas() dan kiriBebas().',h:'for (let i = 0; i < 40; i++) {\n  if (kananBebas()) {\n    kanan();\n    maju(1);\n  } else if (depanBebas()) {\n    maju(1);\n  } else if (kiriBebas()) {\n    kiri();\n  } else {\n    kanan();\n    kanan();\n  }\n}',map:['########','#P...#.#','####.#.#','####...#','########'],code:'for (let i = 0; i < 40; i++) {\n  \n}\n'},
{n:'9. Parameter',g:'Fungsi bisa menerima nilai. Buat sisi(n) lalu pakai untuk mengelilingi persegi panjang.',h:'function sisi(n) {\n  maju(n);\n  kanan();\n}\nfor (let i = 0; i < 2; i++) {\n  sisi(5);\n  sisi(2);\n}',map:['########','#P.....#','#.####.#','#......#','########'],code:'function sisi(n) {\n  \n}\n\n'},
{n:'10. Spiral',g:'Boss terakhir! Gabungkan variabel, perulangan, dan hitungan untuk menyusuri spiral. Panjang sisi menyusut 2 setiap putaran.',h:'let n = 6;\nmaju(n);\nkanan();\nfor (let i = 0; i < 3; i++) {\n  maju(n);\n  kanan();\n  maju(n);\n  kanan();\n  n = n - 2;\n}',map:['#########','#P......#','#######.#','#.....#.#','#.###.#.#','#.#...#.#','#.#####.#','#.......#','#########'],code:'let n = 6;\n'}
];
let printed=[];
const PY=[
{g:'Makan semua titik. Pakai maju(jumlah_langkah). Tulis kode Python-mu di bawah.',h:'maju(5)',code:'# ketik perintahmu di bawah\n'},
{g:'Gunakan kanan() untuk berbelok 90 derajat ke kanan.',h:'maju(4)\nkanan()\nmaju(3)',code:''},
{g:'Kelilingi kotak. Daripada menulis 8 baris, pakai perulangan for i in range(...).',h:'for i in range(4):\n    maju(4)\n    kanan()',code:'for i in range(4):\n    \n'},
{g:'Jalurnya berliku. Pakai if depan_bebas(): agar Pac-Man memutuskan sendiri.',h:'for i in range(20):\n    if depan_bebas():\n        maju(1)\n    else:\n        kanan()',code:'for i in range(20):\n    \n'},
{g:'Hindari hantu merah. Rencanakan rute lewat jalur bawah. kiri() belok ke kiri.',h:'kanan()\nmaju(2)\nkiri()\nmaju(4)\nkiri()\nmaju(2)\nkiri()\nmaju(1)',code:''},
{g:'Buat fungsi tangga() dengan def, lalu panggil berulang untuk menuruni tangga.',h:'def tangga():\n    maju(1)\n    kanan()\n    maju(1)\n    kiri()\n\nfor i in range(4):\n    tangga()',code:'def tangga():\n    \n\n'},
{g:'Simpan angka di variabel (sisi = 5) supaya mudah diubah. Kelilingi kotak besar.',h:'sisi = 5\nfor i in range(4):\n    maju(sisi)\n    kanan()',code:'sisi = 5\n'},
{g:'Jalur berkelok ke kiri dan kanan. Pakai if / elif / else dengan kanan_bebas() dan kiri_bebas().',h:'for i in range(40):\n    if kanan_bebas():\n        kanan()\n        maju(1)\n    elif depan_bebas():\n        maju(1)\n    elif kiri_bebas():\n        kiri()\n    else:\n        kanan()\n        kanan()',code:'for i in range(40):\n    \n'},
{g:'Fungsi bisa menerima nilai (parameter). Buat def sisi(n) lalu pakai untuk mengelilingi persegi panjang.',h:'def sisi(n):\n    maju(n)\n    kanan()\n\nfor i in range(2):\n    sisi(5)\n    sisi(2)',code:'def sisi(n):\n    \n\n'},
{g:'Boss terakhir! Gabungkan variabel, perulangan, dan hitungan untuk menyusuri spiral. Panjang sisi menyusut 2 setiap putaran.',h:'n = 6\nmaju(n)\nkanan()\nfor i in range(3):\n    maju(n)\n    kanan()\n    maju(n)\n    kanan()\n    n = n - 2',code:'n = 6\n'}
];
L.forEach((l,i)=>Object.assign(l,PY[i]));
const unlocked=i=>i===0||!!done[i-1],allDone=()=>L.every((_,i)=>done[i]);
/* penerjemah Python (subset) ke JavaScript */
function py2js(src){
  const ex=s=>s.replace(/\bTrue\b/g,'true').replace(/\bFalse\b/g,'false').replace(/\bNone\b/g,'null').replace(/\band\b/g,'&&').replace(/\bor\b/g,'||').replace(/\bnot\s+/g,'!').replace(/([\w.]+|\([^()]*\))\s*\/\/\s*([\w.]+|\([^()]*\))/g,'Math.floor($1/$2)');
  const out=[],st=[0];let need=false,prev=0;
  src.replace(/\t/g,'    ').split('\n').forEach((raw,i)=>{
    const n=i+1,l=raw.replace(/\s*#.*$/,'').replace(/\s+$/,'');
    if(!l.trim())return;
    const ind=l.match(/^ */)[0].length,t=l.trim(),top=()=>st[st.length-1];
    if(need){if(ind<=top())throw new Error('IndentationError baris '+n+': setelah titik dua (:) di baris '+prev+' harus ada baris yang menjorok ke dalam');st.push(ind);need=false}
    else if(ind>top())throw new Error('IndentationError baris '+n+': indentasi (spasi di depan) tidak sesuai');
    while(ind<top()){st.pop();out.push('}')}
    if(ind!==top())throw new Error('IndentationError baris '+n+': indentasi tidak sejajar dengan blok sebelumnya');
    prev=n;
    const m=/^(for|while|if|elif|else|def)\b/.exec(t);
    if(m){
      if(!t.endsWith(':'))throw new Error('SyntaxError baris '+n+': kurang tanda titik dua (:) di akhir baris');
      const h=t.slice(0,-1).trim();need=true;let f;
      if(m[1]==='for'){
        f=/^for\s+(\w+)\s+in\s+range\((.*)\)$/.exec(h);
        if(!f)throw new Error('SyntaxError baris '+n+': tulis seperti for i in range(5):');
        const a=f[2].split(',').map(s=>ex(s.trim())),v=f[1];
        out.push('for(var '+v+'='+(a.length>1?a[0]:'0')+',__e'+n+'='+(a.length>1?a[1]:a[0])+',__s'+n+'='+(a[2]||'1')+';(__s'+n+'>0?'+v+'<__e'+n+':'+v+'>__e'+n+')&&__g();'+v+'+=__s'+n+'){');
      }else if(m[1]==='while')out.push('while(('+ex(h.slice(5))+')&&__g()){');
      else if(m[1]==='if')out.push('if('+ex(h.slice(2))+'){');
      else if(m[1]==='elif')out.push('else if('+ex(h.slice(4))+'){');
      else if(m[1]==='else')out.push('else{');
      else{f=/^def\s+(\w+)\s*\((.*)\)$/.exec(h);if(!f)throw new Error('SyntaxError baris '+n+': tulis seperti def nama():');out.push('function '+f[1]+'('+f[2]+'){')}
    }else if(t==='pass')out.push(';');
    else{const a=/^([A-Za-z_]\w*)\s*=(?!=)\s*(.+)$/.exec(t);out.push(a?'var '+a[1]+'='+ex(a[2])+';':ex(t)+';')}
  });
  if(need)throw new Error('IndentationError: blok di akhir kode masih kosong, isi dengan perintah yang menjorok');
  while(st.length>1){st.pop();out.push('}')}
  return out.join('\n');
}
const DV=[[1,0],[0,1],[-1,0],[0,-1]],ANG=[0,Math.PI/2,Math.PI,-Math.PI/2];
const $=id=>document.getElementById(id),cv=$('cv'),g=cv.getContext('2d'),ta=$('ta');
let cur=0,done={},cols,rows,cs,walls,dotsAll,ghost,start;
let frames=[],fi=0,tt0=0,playing=false,eaten=new Set(),result=null,view={x:0,y:0,d:0};
try{done=JSON.parse(localStorage.getItem('kp-done')||'{}')}catch(e){}
const key=(x,y)=>x+','+y;

let DPR=1;
function sizeCv(){const w=Math.min(640,innerWidth-24);cs=Math.floor(w/cols);DPR=Math.min(window.devicePixelRatio||1,3);cv.width=cs*cols*DPR;cv.height=cs*rows*DPR;cv.style.width=cs*cols+'px';cv.style.height=cs*rows+'px';cv.style.margin='0 auto'}
function load(i){if(!unlocked(i)){msg('Level '+(i+1)+' masih terkunci. Selesaikan level '+i+' dulu.','bad');return}
  cur=i;const m=L[i].map;rows=m.length;cols=m[0].length;
  walls=new Set();dotsAll=new Set();ghost=new Set();
  m.forEach((r,y)=>[...r].forEach((c,x)=>{
    if(c==='#')walls.add(key(x,y));else if(c==='.')dotsAll.add(key(x,y));
    else if(c==='G')ghost.add(key(x,y));else if(c==='P')start={x,y,d:0};
  }));
  sizeCv();
  $('tt').textContent=L[i].n;$('gl').textContent=L[i].g;
  ta.value=L[i].code;reset();
  document.querySelectorAll('#lv button').forEach((b,k)=>b.classList.toggle('on',k===i));
}
function reset(){$('nx').hidden=true;
  playing=false;frames=[];eaten=new Set();result=null;view={...start};
  msg('Tulis kode, lalu tekan Jalankan.','');
}
function msg(t,c){const m=$('msg');m.textContent=t;m.className=c||''}

/* ---- menjalankan kode pemain: simulasi lengkap, lalu dianimasikan ---- */
const STOP={};
function run(){
  const src=ta.value;reset();
  printed=[];
  let p={...start},left=new Set(dotsAll),failed=null;const fr=[];
  const push=(ev)=>{if(fr.length>400){failed='Terlalu banyak langkah. Periksa perulanganmu.';throw STOP}fr.push({x:p.x,y:p.y,d:p.d,eat:ev||null})};
  const api={
    maju(n=1){
      if(!Number.isInteger(n)||n<1)throw new Error('maju() butuh angka bulat, contoh maju(3)');
      for(let i=0;i<n&&!failed;i++){
        const nx=p.x+DV[p.d][0],ny=p.y+DV[p.d][1],k=key(nx,ny);
        if(walls.has(k)){failed='Menabrak dinding di kolom '+(nx+1)+', baris '+(ny+1)+'.';fr.push({x:p.x,y:p.y,d:p.d,bump:1});throw STOP}
        p.x=nx;p.y=ny;
        if(ghost.has(k)){failed='Tertangkap hantu!';push();throw STOP}
        let ev=null;if(left.has(k)){left.delete(k);ev=k}
        push(ev);
      }
    },
    kiri(){if(failed)return;p.d=(p.d+3)%4;push()},
    kanan(){if(failed)return;p.d=(p.d+1)%4;push()},
    cek(a){const d=(p.d+a)%4,k=key(p.x+DV[d][0],p.y+DV[d][1]);return !walls.has(k)&&!ghost.has(k)},
    depanBebas(){return api.cek(0)},
    kananBebas(){return api.cek(1)},
    kiriBebas(){return api.cek(3)}
  };
  let err=null;
  let gc=0;try{new Function('maju','kiri','kanan','depan_bebas','kanan_bebas','kiri_bebas','print','__g',py2js(src))(api.maju,api.kiri,api.kanan,api.depanBebas,api.kananBebas,api.kiriBebas,(...a)=>printed.push(a.join(' ')),()=>{if(++gc>5000){failed='Perulangan tidak berhenti. Periksa kondisi while atau range kamu.';throw STOP}return true})}
  catch(e){if(e!==STOP)err=String(e.message).replace(/(\w+) is not defined/,'$1 belum didefinisikan (cek ejaan, atau beri nilai dulu)').replace(/Unexpected token.*|Unexpected identifier.*|Invalid or unexpected token.*/,'penulisan tidak valid (cek tanda kurung, titik dua, dan ejaan)')}
  if(err){msg('Ada kesalahan di kodemu: '+err,'bad');if(!fr.length)return}
  frames=fr;fi=0;tt0=performance.now();playing=true;
  result=failed?{ok:false,t:failed}:err?{ok:false,t:'Ada kesalahan di kodemu: '+err}:left.size?{ok:false,t:'Belum selesai: masih ada '+left.size+' titik tersisa.'}:{ok:true,t:'Berhasil! Semua titik termakan dengan '+fr.length+' langkah.'};
  if(!fr.length){playing=false;msg(result.t,'bad')}
}

/* ---- gambar ---- */
const STEP=230;
function frame(t){
  requestAnimationFrame(frame);
  if(playing){
    const a=frames[fi-1]||{...start},b=frames[fi];
    let u=(t-tt0)/STEP;
    if(u>=1){
      fi++;tt0=t;u=0;
      if(b.eat)eaten.add(b.eat);
      if(fi>=frames.length){
        playing=false;view={x:b.x,y:b.y,d:b.d};
        msg(result.t+(printed.length?'\nOutput: '+printed.join(' | '):''),result.ok?'ok':'bad');
        if(result.ok){done[cur]=1;try{localStorage.setItem('kp-done',JSON.stringify(done))}catch(e){}buildLv();if(cur<L.length-1){$('nx').hidden=false;$('msg').textContent+='\nLevel '+(cur+2)+' terbuka!'}else setTimeout(()=>window.showOv('win'),1200)}
      }
    }
    if(playing){
      const f=frames[fi],pr=frames[fi-1]||start;
      if(f.bump){view={x:pr.x+DV[pr.d][0]*.3*Math.sin(u*Math.PI),y:pr.y+DV[pr.d][1]*.3*Math.sin(u*Math.PI),d:pr.d}}
      else view={x:pr.x+(f.x-pr.x)*u,y:pr.y+(f.y-pr.y)*u,d:f.d};
    }
  }
  draw(t);
}
function draw(t){
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(DPR,0,0,DPR,0,0);
  g.lineWidth=2;g.strokeStyle='#3a5bff';g.fillStyle='#0b1140';g.shadowColor='#3a5bff';g.shadowBlur=8*DPR;
  walls.forEach(k=>{const [x,y]=k.split(',').map(Number);g.beginPath();g.roundRect(x*cs+2,y*cs+2,cs-4,cs-4,cs*.18);g.fill();g.stroke()});
  g.shadowBlur=0;g.fillStyle='#ffd9b0';
  dotsAll.forEach(k=>{if(eaten.has(k))return;const [x,y]=k.split(',').map(Number);g.beginPath();g.arc(x*cs+cs/2,y*cs+cs/2,cs*.09,0,7);g.fill()});
  ghost.forEach(k=>{const [x,y]=k.split(',').map(Number);ghostAt(x*cs+cs/2,y*cs+cs/2)});
  const px=view.x*cs+cs/2,py=view.y*cs+cs/2,r=cs*.38,m=playing?Math.abs(Math.sin(t/90))*.7+.05:.35,a=ANG[view.d];
  g.fillStyle='#ffe600';g.shadowColor='#ffe600';g.shadowBlur=10*DPR;
  g.beginPath();g.moveTo(px,py);g.arc(px,py,r,a+m,a+Math.PI*2-m);g.closePath();g.fill();g.shadowBlur=0;
}
function ghostAt(x,y){
  const r=cs*.36;g.fillStyle='#ff2d3d';g.beginPath();g.arc(x,y-r*.1,r,Math.PI,0);
  g.lineTo(x+r,y+r);g.lineTo(x+r/2,y+r*.65);g.lineTo(x,y+r);g.lineTo(x-r/2,y+r*.65);g.lineTo(x-r,y+r);g.closePath();g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(x-r*.4,y-r*.2,r*.28,0,7);g.arc(x+r*.4,y-r*.2,r*.28,0,7);g.fill();
}

/* ---- antarmuka ---- */
function buildLv(){
  const b=$('lv');b.innerHTML='';
  L.forEach((l,i)=>{const e=document.createElement('button');e.type='button';e.textContent=i+1;e.setAttribute('aria-label','Level '+(i+1));
    if(done[i])e.classList.add('done');if(i===cur)e.classList.add('on');if(!unlocked(i)){e.classList.add('lock');e.textContent='\u{1F512}'}e.onclick=()=>load(i);b.appendChild(e)});
}
const SN=[['maju','maju(1)\n'],['kiri','kiri()\n'],['kanan','kanan()\n'],['for','for i in range(4):\n    \n'],['if','if depan_bebas():\n    \n'],['elif','elif kiri_bebas():\n    \n'],['else','else:\n    \n'],['def','def tangga():\n    \n'],[':',':'],['=',' = '],['(',"("],[')',')'],['#','# ']];
SN.forEach(([l,s])=>{const b=document.createElement('button');b.type='button';b.textContent=l;
  b.onmousedown=e=>e.preventDefault();
  b.onclick=()=>{const a=ta.selectionStart,z=ta.selectionEnd;ta.setRangeText(s,a,z,'end');
    const q=s.indexOf('  \n');if(q>-1){const pos=a+q+2;ta.setSelectionRange(pos,pos)}ta.focus()};
  $('sn').appendChild(b)});
$('go').onclick=run;$('nx').onclick=()=>load(cur+1);
$('rs').onclick=()=>{ta.value=L[cur].code;reset()};
$('hint').onclick=()=>{ta.value=L[cur].h+'\n';reset();msg('Contoh jawaban dimasukkan. Coba pahami tiap barisnya, lalu Jalankan.','')};
addEventListener('resize',()=>{const n=Math.floor(Math.min(640,innerWidth-24)/cols);if(n!==cs)sizeCv()});
buildLv();load(0);requestAnimationFrame(frame);

/* ---- layar sambutan ---- */
(function(){
  const intro=$('intro'),ic=$('stars'),x=ic.getContext('2d'),main=document.querySelector('main');
  let w,h,alive=true,open=false,running=true;const S=[];
  const rs=()=>{w=ic.width=innerWidth;h=ic.height=innerHeight};rs();addEventListener('resize',rs);
  for(let i=0;i<140;i++)S.push({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()});
  const ch=document.querySelector('.chase');
  ['#ff2d3d','#ff8fe0','#27e6ff'].forEach((c,i)=>ch.insertAdjacentHTML('beforeend','<svg class="gh" viewBox="0 0 16 16" style="color:'+c+';animation-delay:-'+(1.6-i*.7).toFixed(1)+'s;filter:drop-shadow(0 0 8px '+c+')"><path d="M1 16V7a7 7 0 0 1 14 0v9l-2.3-2-2.4 2-2.3-2-2.3 2-2.4-2z" fill="currentColor"/><circle cx="5.5" cy="7" r="2" fill="#fff"/><circle cx="10.5" cy="7" r="2" fill="#fff"/><circle cx="6.3" cy="7.3" r="1" fill="#10163f"/><circle cx="11.3" cy="7.3" r="1" fill="#10163f"/></svg>'));
  main.inert=true;
  function tick(t){
    if(!running)return;requestAnimationFrame(tick);
    x.clearRect(0,0,w,h);
    S.forEach(s=>{s.z-=.004;if(s.z<=.02){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1}
      const k=1/s.z,px=w/2+s.x*w*.25*k,py=h*.42+s.y*h*.25*k;
      if(px<0||px>w||py<0||py>h)return;
      x.fillStyle='rgba(255,255,255,'+(1-s.z)+')';const z=Math.min(3,k*.6);x.fillRect(px,py,z,z)});
    const hz=h*.62,gr=x.createRadialGradient(w/2,hz,0,w/2,hz,w*.5);
    gr.addColorStop(0,'rgba(255,230,0,.35)');gr.addColorStop(1,'rgba(255,230,0,0)');
    x.fillStyle=gr;x.fillRect(0,hz-w*.5,w,w);zdraw(t);
    x.strokeStyle='#2a4bff';x.lineWidth=1;x.shadowColor='#2a4bff';x.shadowBlur=6;x.globalAlpha=.55;x.beginPath();
    for(let i=-12;i<=12;i++){x.moveTo(w/2+i*8,hz);x.lineTo(w/2+i*w*.12,h)}
    const off=(t/40)%1;
    for(let j=0;j<10;j++){const f=Math.pow((j+off)/10,2.2),y=hz+(h-hz)*f;x.moveTo(0,y);x.lineTo(w,y)}
    x.stroke();x.globalAlpha=1;x.shadowBlur=0;
  }
  requestAnimationFrame(tick);
  function go(){
    if(open)return;open=true;
    try{const A=new (window.AudioContext||window.webkitAudioContext)();
      [523,659,784,1047].forEach((f,i)=>{const o=A.createOscillator(),v=A.createGain(),t0=A.currentTime+i*.09;
        o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.05,t0);v.gain.exponentialRampToValueAtTime(.0001,t0+.22);
        o.connect(v).connect(A.destination);o.start(t0);o.stop(t0+.25)})}catch(e){}
    render('menu');
    
  }
  $('ok').onclick=go;$('ok').focus({preventScroll:true});$('ok2').onclick=go;
  
  /* animasi lari di bagian bawah: Pac-Man makan titik, lalu power pellet, lalu mengejar hantu */
  const cz=document.createElement('canvas'),zc=cz.getContext('2d'),zh=52,ZY=26,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,GC=['#ff2d3d','#ff8fe0','#27e6ff'];
  ch.appendChild(cz);
  let zw=0,zl=0,zt=0,dots=[],pac,gs=[],pops=[],ph='run',cmb=0;
  function zi(){
    dots=[];for(let x=36;x<zw-16;x+=24)dots.push({x,on:1});
    dots[Math.floor((dots.length-1)*.9)].p=1;
    pac={x:-30,d:1};ph='run';cmb=0;pops=[];
    gs=GC.map((c,i)=>({c,x:-30-44*(i+1),s:'c'}));
  }
  function zs(){
    const w=ch.clientWidth||innerWidth,d=Math.min(devicePixelRatio||1,2);
    zw=w;cz.width=Math.round(w*d);cz.height=zh*d;zc.setTransform(d,0,0,d,0,0);zi();
  }
  addEventListener('resize',()=>{zw=0});
  function zp(){
    const y=ZY+Math.sin(zt*.7)*1.2,m=Math.abs(Math.sin(zt*.3))*.75+.05,a=pac.d>0?0:Math.PI;
    zc.fillStyle='#ffe600';zc.shadowColor='#ffe600';zc.shadowBlur=10;
    zc.beginPath();zc.moveTo(pac.x,y);zc.arc(pac.x,y,13,a+m,a+Math.PI*2-m);zc.closePath();zc.fill();zc.shadowBlur=0;
    const ex=pac.x+pac.d*2,ey=y-6;
    if((zt%210)<9){zc.strokeStyle='#3b1578';zc.lineWidth=2;zc.beginPath();zc.moveTo(ex-3,ey);zc.lineTo(ex+3,ey);zc.stroke()}
    else{zc.fillStyle='#3b1578';zc.beginPath();zc.ellipse(ex,ey,2.6,3.6,0,0,7);zc.fill();zc.fillStyle='#fff';zc.beginPath();zc.arc(ex+1,ey-1.4,1,0,7);zc.fill()}
  }
  function zg(g,i){
    const x=g.x,y=ZY+Math.sin(zt*.2+i*2)*2,r=12,w=Math.sin(zt*.35+i)*2,f=g.s==='f',dir=g.s==='c'?1:-1;
    if(g.s!=='e'){
      zc.fillStyle=f?'#2433ff':g.c;zc.shadowColor=zc.fillStyle;zc.shadowBlur=8;
      zc.beginPath();zc.arc(x,y-2,r,Math.PI,0);
      zc.lineTo(x+r,y+r-2+w);zc.lineTo(x+r/2,y+r-6-w);zc.lineTo(x,y+r-2+w);zc.lineTo(x-r/2,y+r-6-w);zc.lineTo(x-r,y+r-2+w);
      zc.closePath();zc.fill();zc.shadowBlur=0;
    }
    if(f){
      zc.fillStyle=(zt%40<20)?'#ffd9b0':'#fff';zc.fillRect(x-5,y-5,3,3);zc.fillRect(x+2,y-5,3,3);
      zc.strokeStyle='#ffd9b0';zc.lineWidth=1.5;zc.beginPath();
      for(let q=-6;q<=6;q+=3)zc.lineTo(x+q,y+4+((q/3)&1?-1.5:1.5));
      zc.stroke();return;
    }
    const bk=((zt+i*53)%170)<8,ry=bk?.7:4;
    [-4,4].forEach(o=>{
      zc.fillStyle='#fff';zc.beginPath();zc.ellipse(x+o,y-3,3.3,ry,0,0,7);zc.fill();
      if(!bk){zc.fillStyle='#2b1a7a';zc.beginPath();zc.ellipse(x+o+dir*1.6,y-3,1.7,2.4,0,0,7);zc.fill()}
    });
  }
  function zdraw(t){
    if(rm)return;
    if(!zw)zs();
    const k=Math.min(2.5,(t-zl)/16.67||1);zl=t;zt+=k;
    if(ph==='run'){
      pac.x+=2.2*k;gs.forEach(g=>{g.x+=2.05*k});
      dots.forEach(d=>{if(d.on&&d.x<pac.x+6){d.on=0;if(d.p){ph='hunt';pac.d=-1;gs.forEach(g=>{g.s='f'})}}});
      if(pac.x>zw+40)zi();
    }else{
      pac.x-=3.4*k;
      gs.forEach(g=>{
        if(g.s==='f'){g.x-=1.3*k;if(g.x<-20)g.s='x';else if(Math.abs(g.x-pac.x)<14){g.s='e';pops.push({x:g.x,t:45,v:200*Math.pow(2,cmb++)})}}
        else if(g.s==='e')g.x-=4*k;
      });
      if(pac.x<-40)zi();
    }
    pops.forEach(p=>{p.t-=k});pops=pops.filter(p=>p.t>0);
    zc.clearRect(0,0,zw,zh);
    dots.forEach(d=>{if(!d.on)return;zc.fillStyle='#ffd9b0';zc.beginPath();zc.arc(d.x,ZY,d.p?5+Math.sin(zt*.2)*1.2:2.2,0,7);zc.fill()});
    gs.forEach((g,i)=>{if(g.s!=='x')zg(g,i)});
    zp();
    pops.forEach(p=>{zc.globalAlpha=Math.min(1,p.t/20);zc.font="bold 11px 'Press Start 2P',monospace";zc.textAlign='center';zc.fillStyle='#27e6ff';zc.fillText(p.v,p.x,ZY-18-(45-p.t)*.4);zc.globalAlpha=1});
  }
  const kg=c=>`<svg viewBox='0 0 16 16'><path d='M1 16V7a7 7 0 0 1 14 0v9l-2.3-2-2.4 2-2.3-2-2.3 2-2.4-2z' fill='${c}'/><ellipse cx='5.5' cy='7.5' rx='2' ry='2.6' fill='#fff'/><ellipse cx='10.5' cy='7.5' rx='2' ry='2.6' fill='#fff'/><ellipse cx='5.8' cy='8' rx='1.2' ry='1.7' fill='#2b1a7a'/><ellipse cx='10.8' cy='8' rx='1.2' ry='1.7' fill='#2b1a7a'/><circle cx='6.2' cy='7.2' r='.5' fill='#fff'/><circle cx='11.2' cy='7.2' r='.5' fill='#fff'/></svg>`;
  const pz=document.querySelector('.mas svg').outerHTML;
  $('chars').innerHTML=[['PAC-MAN','Sang jagoan. Menjalankan semua kodemu.',pz],['BLINKY','Si merah pengejar. Suka mengulang (for).',kg('#ff2d3d')],['PINKY','Pandai menebak. Selalu bertanya if, elif, else.',kg('#ff8fe0')],['INKY','Si biru licik. Jago membuat fungsi (def).',kg('#27e6ff')],['CLYDE','Si oranye santai. Menyimpan angka di variabel.',kg('#ffa43a')]].map(c=>`<article>${c[2]}<h4>${c[0]}</h4><p>${c[1]}</p></article>`).join('');
  document.querySelectorAll('#chars svg').forEach((s,j)=>{if(j)s.querySelectorAll('ellipse:nth-of-type(-n+4),circle').forEach(e=>{e.classList.add('bl');e.style.animationDelay=(j*.7)+'s'})});
  $('map').innerHTML=Array.from({length:10},(_,i)=>`<i style='--i:${i}'>${i+1}</i>`).join('');
  $('tick').innerHTML='<div>'+'★ 10 LEVEL SERU ★ BELAJAR PYTHON ★ GRATIS ★ MAIN DI HP ★ '.repeat(8)+'</div>';
  
  const box=intro.querySelector('.box');
  function render(v){intro.classList.add('inmenu');intro.scrollTop=0;
    if(v==='menu')box.innerHTML=`<h2 class='nm sm'>MR. GANDI<br>CODING SCHOOL</h2><div class='mb'><button type='button' data-a='play'>&#9654; MULAI MAIN</button><button type='button' data-a='lv'>PILIH LEVEL</button><button type='button' data-a='pac'${allDone()?'':' class=lk'}>${allDone()?'&#127918; MAIN PAC-MAN':'&#128274; PAC-MAN TERKUNCI'}</button><button type='button' data-a='about'>TENTANG</button><button type='button' data-a='exit' class='x'>KELUAR</button></div><p class='tg'>Misi selesai: ${L.filter((_,i)=>done[i]).length} dari 10. Selesaikan semuanya untuk membuka Pac-Man.</p>`;
    else if(v==='lv')box.innerHTML=`<h2 class='sc'>PILIH LEVEL</h2><div class='gd'>${L.map((l,i)=>`<button type='button' data-l='${i}'${unlocked(i)?'':' class=lk'}>${unlocked(i)?i+1:'&#128274;'}${done[i]?'<s>&#10003;</s>':''}</button>`).join('')}</div><button type='button' data-a='menu' class='x'>KEMBALI</button>`;
    else if(v==='about')box.innerHTML=`<h2 class='sc'>TENTANG</h2><p class='tg'>Game belajar logika pemrograman dengan Python, 10 level: urutan perintah, perulangan, percabangan, variabel, dan fungsi.<br><br>Dibuat oleh<br><b style='color:#ffe600'>Gandi Kadarisman, S.Kom</b><br>Mr. Gandi Coding School</p><button type='button' data-a='menu' class='x'>KEMBALI</button>`;
    else if(v==='win')box.innerHTML=`<h2 class='nm sm'>SELAMAT!</h2><p class='tg'>Kamu menyelesaikan semua 10 misi. Hadiahnya terbuka: game Pac-Man asli!</p><div class='mb'><button type='button' data-a='pac'>&#127918; MAIN PAC-MAN</button><button type='button' data-a='menu' class='x'>MENU</button></div>`;
    else box.innerHTML=`<h2 class='nm sm'>SAMPAI JUMPA!</h2><p class='tg'>Terima kasih sudah belajar bersama Mr. Gandi. Terus berlatih ngoding ya! Kamu boleh menutup tab ini.</p><button type='button' data-a='menu'>KEMBALI KE MENU</button>`;
    const f=box.querySelector('button');if(f)f.focus({preventScroll:true});
  }
  function hide(){intro.classList.add('out');main.inert=false;setTimeout(()=>{if(intro.classList.contains('out')){intro.style.display='none';running=false}},850)}
  function show(v){
    render(v);main.inert=true;intro.style.display='flex';
    if(!running){running=true;requestAnimationFrame(tick)}
    requestAnimationFrame(()=>requestAnimationFrame(()=>intro.classList.remove('out')));
  }
  box.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.id==='ok')return;
    const a=b.dataset.a,l=b.dataset.l;
    if(l!==undefined){if(!unlocked(+l)){shake(b);return}load(+l);hide()}
    else if(a==='play'){const n=L.findIndex((_,i)=>!done[i]);load(n<0?0:n);hide()}
    else if(a==='pac'){if(!allDone()){shake(b);return}openPac()}
    else if(a)render(a);
  });
  $('mn').onclick=()=>show('menu');$('ex').onclick=()=>show('exit');
  const shake=b=>{b.classList.add('shk');setTimeout(()=>b.classList.remove('shk'),400)};
  const pg=$('pg'),pf=$('pf'),tl=$('tilt'),pmu=$('pmenu'),pmsg=m=>{try{pf.contentWindow.postMessage(m,'*')}catch(e){}};
  let gOn=false,base=null,lastD=-2,sens=14;
  function openPac(){hide();pg.hidden=false;pmu.hidden=true;if(!pf.getAttribute('src'))pf.src='pacman.html';document.body.style.overflow='hidden'}
  function closePac(v){gy(false);pmsg({t:'pause',v:true});pg.hidden=true;pmu.hidden=true;document.body.style.overflow='';if(document.fullscreenElement)document.exitFullscreen();show(v)}
  function pmenu(o){pmu.hidden=!o;pmsg({t:'pause',v:o});if(!o)pf.focus()}
  pf.onload=()=>{try{pf.contentWindow.focus()}catch(e){}};
  async function gy(on){
    if(on&&!gOn){
      try{
        if(typeof DeviceOrientationEvent==='undefined')throw 0;
        if(DeviceOrientationEvent.requestPermission&&(await DeviceOrientationEvent.requestPermission())!=='granted')throw 0;
      }catch(e){$('pgy').textContent='Gyro tidak tersedia';return}
      addEventListener('deviceorientation',onTilt);gOn=true;base=null;lastD=-2;tl.hidden=false;pmsg({t:'pad',v:false});$('pgy').textContent='Gyro: hidup';
      setTimeout(()=>{if(gOn&&!base){gy(false);$('pgy').textContent='Gyro tidak terdeteksi'}},1500);
    }else if(!on&&gOn){
      removeEventListener('deviceorientation',onTilt);gOn=false;tl.hidden=true;pmsg({t:'pad',v:true});$('pgy').textContent='Gyro: mati';
    }
  }
  function onTilt(e){
    if(e.beta==null||e.gamma==null)return;
    if(!base)base={b:e.beta,g:e.gamma};
    const dx=e.gamma-base.g,dy=e.beta-base.b,cl=v=>Math.max(-24,Math.min(24,v*1.3));
    tl.firstChild.style.transform='translate('+cl(dx)+'px,'+cl(dy)+'px)';
    let d=-1;
    if(Math.max(Math.abs(dx),Math.abs(dy))>sens)d=Math.abs(dx)>Math.abs(dy)?(dx>0?1:0):(dy>0?3:2);
    if(d===-1)lastD=-1;
    else if(d!==lastD){lastD=d;pmsg({t:'dir',d});if(navigator.vibrate)navigator.vibrate(8)}
  }
  $('pgy').onclick=()=>gy(!gOn);
  $('pm').onclick=()=>pmenu(true);$('pr').onclick=()=>pmenu(false);
  $('pc').onclick=()=>{base=null;pmenu(false)};
  $('sens').oninput=e=>{sens=+e.target.value};
  $('pmn').onclick=()=>closePac('menu');$('px').onclick=()=>closePac('exit');$('pex').onclick=()=>closePac('exit');
  const rf=pg.requestFullscreen||pg.webkitRequestFullscreen;
  if(!rf)$('pfs').hidden=true;
  $('pfs').onclick=()=>{document.fullscreenElement?document.exitFullscreen():rf.call(pg)};
  const KM={ArrowLeft:0,a:0,A:0,ArrowRight:1,d:1,D:1,ArrowUp:2,w:2,W:2,ArrowDown:3,s:3,S:3,Enter:-1,' ':-1};
  addEventListener('keydown',e=>{if(!pg.hidden&&pmu.hidden&&e.key in KM&&e.target.tagName!=='INPUT'){e.preventDefault();pmsg({t:'dir',d:KM[e.key]})}});
  window.showOv=show;window.openPac=openPac;
})();
