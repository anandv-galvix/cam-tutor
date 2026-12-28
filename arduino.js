(function(){
const P=window.PAGE||{},$=(s,r)=>(r||document).querySelector(s);
const load=k=>{try{return localStorage.getItem('camArduino.'+k)}catch(e){return null}};
const save=(k,v)=>{try{localStorage.setItem('camArduino.'+k,v)}catch(e){}};
document.querySelectorAll('[data-save]').forEach(el=>{const k=el.dataset.save,v=load(k);
 if(el.type==='checkbox'){el.checked=v==='1';el.onchange=()=>save(k,el.checked?'1':'0')}
 else{if(v)el.value=v;el.oninput=()=>save(k,el.value)}});
function ask(box,q,done){if(!box||!q)return;const d=document.createElement('div');d.innerHTML='<p><b></b></p>';$('b',d).textContent=q.q;
 const msg=document.createElement('p');
 q.o.forEach((o,i)=>{const b=document.createElement('button');b.className='opt';b.textContent=o;
  b.onclick=()=>{const ok=i===q.a;b.classList.add(ok?'yes':'no');msg.textContent=ok?'🎉 Yes! Can you say why?':'🤔 Good try. Think again, then pick another.';if(ok&&done){done();done=null}};d.appendChild(b)});
 d.appendChild(msg);box.appendChild(d)}
if(P.predict){const b=$('#predict');ask(b,P.predict)}
ask($('#bug'),P.bug);
if(P.quiz){let got=0;const badge=$('#badge'),win=()=>{badge.textContent='🏅 Badge earned! High five, inventor!';save('star'+P.n,'1')};
 if(load('star'+P.n))badge.textContent='🏅 You already have this badge.';
 P.quiz.forEach(q=>ask($('#quiz'),q,()=>{if(++got===P.quiz.length)win()}))}
if(P.home){let n=0;document.querySelectorAll('[data-n]').forEach(t=>{if(load('star'+t.dataset.n)){t.classList.add('done');n++}});$('#stars').textContent='⭐ '+n+' of 14 badges'}
const c=$('#copy');if(c)c.onclick=()=>{const t=$('#code').textContent;const sel=()=>{const r=document.createRange();r.selectNodeContents($('#code'));getSelection().removeAllRanges();getSelection().addRange(r);c.textContent='Selected. Now copy it.'};
 navigator.clipboard?navigator.clipboard.writeText(t).then(()=>c.textContent='✅ Copied',sel):sel()};
const spin=$('#spin');if(spin){const pick=a=>a[Math.floor(Math.random()*a.length)];spin.onclick=()=>$('#idea').textContent='When '+pick(['it gets dark','something comes near','someone presses a button','it gets too hot','something is shaken','a remote key is pressed'])+', '+pick(['a light changes colour','a tune plays','a gate opens','a number counts up','a message appears','a wheel spins'])+' … for '+pick(['your grandparents','a pet','your school bag','a tiny zoo','a space station','your bedroom door'])+'!'}
/* simulators */
let audio;const beep=f=>{try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.25)}catch(e){}};
document.querySelectorAll('[data-sim]').forEach(el=>{const k=el.dataset.sim;
 const h=s=>el.innerHTML='<p><b>🖥️ Try it on screen first</b></p>'+s;
 const slider=(label,min,max,val,fn)=>{h('<label>'+label+'<input type="range" min="'+min+'" max="'+max+'" value="'+val+'"></label><div class="out"></div>');const i=$('input',el),o=$('.out',el);const f=()=>fn(+i.value,o);i.oninput=f;f()};
 const dot=(c,op)=>'<span class="dot" style="background:'+c+';opacity:'+(op==null?1:op)+'"></span>';
 if(k==='blink'){let t,on=false;slider('Wait time (ms)',100,2000,1000,(v,o)=>{clearInterval(t);o.innerHTML=dot('#cbd5e1')+'<p>delay('+v+')</p>';t=setInterval(()=>{on=!on;$('.dot',o).style.background=on?'#facc15':'#cbd5e1'},v)})}
 if(k==='switch'||k==='button'){h(dot('#cbd5e1')+'<br><button class="btn">'+(k==='switch'?'Close / open the loop':'Hold me')+'</button><p>Loop open: no light</p>');const b=$('button',el),d=$('.dot',el),p=el.querySelectorAll('p')[1];let on=false;const set=v=>{on=v;d.style.background=v?'#ef4444':'#cbd5e1';p.textContent=v?(k==='button'?'Pin reads LOW: light ON':'Loop complete: light ON'):(k==='button'?'Pin reads HIGH: light OFF':'Loop open: no light')};set(false);
  if(k==='switch')b.onclick=()=>set(!on);else{b.onpointerdown=()=>set(true);b.onpointerup=b.onpointerleave=b.onpointercancel=()=>set(false);b.style.touchAction='none'}}
 if(k==='traffic'){h(dot('#ef4444',1)+dot('#eab308',.15)+dot('#22c55e',.15)+'<p>STOP</p>');const d=el.querySelectorAll('.dot'),p=el.querySelectorAll('p')[1],s=[[0,'STOP',4],[2,'GO',4],[1,'SLOW',2]];let i=0,n=0;setInterval(()=>{if(++n>=s[i][2]){n=0;i=(i+1)%3;d.forEach((x,j)=>x.style.opacity=j===s[i][0]?1:.15);p.textContent=s[i][1]}},1000)}
 if(k==='piano'){h([262,294,330,349,392,440,494,523].map((f,i)=>'<button class="btn" data-f="'+f+'">'+'CDEFGABC'[i]+'<br><small>'+f+'</small></button>').join(''));el.querySelectorAll('button').forEach(b=>b.onclick=()=>beep(+b.dataset.f))}
 if(k==='rgb'){h(['Red','Green','Blue'].map(n=>'<label>'+n+'<input type="range" min="0" max="255" value="'+(n==='Red'?255:0)+'"></label>').join('')+dot('red')+'<p></p>');const i=el.querySelectorAll('input');const f=()=>{const v=[...i].map(x=>x.value);$('.dot',el).style.background='rgb('+v+')';el.querySelectorAll('p')[1].textContent='colour('+v.join(', ')+')'};i.forEach(x=>x.oninput=f);f()}
 if(k==='knob')slider('Turn the knob',0,1023,500,(v,o)=>o.innerHTML=dot('#f59e0b',.1+v/1137)+'<p>knob = '+v+' → glow = '+Math.floor(v*255/1023)+'</p>');
 if(k==='ldr')slider('Room brightness',0,1023,700,(v,o)=>o.innerHTML=dot(v<400?'#facc15':'#cbd5e1')+'<p>'+v+(v<400?' < 400: lamp ON 🌙':' is not below 400: lamp OFF ☀️')+'</p>');
 if(k==='sonar')slider('Hand distance (cm)',2,60,40,(v,o)=>o.innerHTML='<div class="screen">'+v+' cm</div><p>'+(v<30?'Beep every '+(v*15+50)+' ms':'Quiet')+'</p>');
 if(k==='servo')slider('Joystick',0,1023,512,(v,o)=>{const a=Math.floor(v*180/1023);o.innerHTML='<div style="font-size:3rem;display:inline-block;transform:rotate('+(a-180)+'deg)">➡️</div><p>'+a+' degrees</p>'});
 if(k==='count'){let n=0;h('<div class="screen">0</div><button class="btn">Shake!</button>');$('button',el).onclick=()=>$('.screen',el).textContent=++n}
 if(k==='weather')slider('Change the temperature',10,45,26,(v,o)=>o.innerHTML='<div class="screen">Temp: '+v+' C\nHumid: 60 %</div><p>'+(v>30?'HOT! 🥵':'Comfortable 🙂')+'</p>');
 if(k==='remote'){let on=false;h(dot('#cbd5e1')+'<br><button class="btn">Key 69</button><button class="btn">Key 70</button><p></p>');const b=el.querySelectorAll('button'),p=el.querySelectorAll('p')[1];b[0].onclick=()=>{on=!on;$('.dot',el).style.background=on?'#ef4444':'#cbd5e1';p.textContent='Match! Light flips.'};b[1].onclick=()=>p.textContent='70 is not onButton, so nothing happens.'}
 if(k==='motor')slider('Steps',0,2048,512,(v,o)=>o.innerHTML='<div style="font-size:3rem;display:inline-block;transform:rotate('+(v*360/2048)+'deg)">⬆️</div><p>'+v+' steps = '+Math.round(v*360/2048)+' degrees</p>');
});
})();
