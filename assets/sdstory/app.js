
{
const W=1340,H=1088;
const S=[{"place": "왕십리역 일대", "title": "십 리를 더 가라, 왕십리", "lat": 37.5665, "lng": 127.031, "prog": "walk", "text": "조선 초 무학대사가 새 도읍 터를 찾다 이곳에서 한 노인에게 \"십 리를 더 가라\"는 말을 들었다고 전해집니다. 갈 왕(往), 열 십(十), 마을 리(里). 동네 이름 자체가 옛이야기예요.", "x": 517, "y": 246, "dong": "왕십리도선동"}, {"place": "살곶이다리", "title": "임금이 건너던 돌다리, 살곶이다리", "lat": 37.5578, "lng": 127.0498, "prog": "walk", "text": "조선 성종 때 완성된 돌다리로, 한양에서 동쪽으로 나가는 길목이었습니다. 수백 년이 지난 지금도 걸어서 건널 수 있어요. 다리 위에서 듣는 옛 길 이야기.", "x": 805, "y": 414, "dong": "사근동"}, {"place": "마장 축산물시장", "title": "말을 기르던 들판, 마장동", "lat": 37.5665, "lng": 127.044, "prog": "walk", "text": "조선시대 나라의 말을 기르던 마장이 있어 붙은 이름이라고 전해집니다. 오늘날에는 축산물시장으로 이름난 동네, 시장에서 오래 일한 상인들의 이야기를 모읍니다.", "x": 716, "y": 246, "dong": "마장동"}, {"place": "응봉산", "title": "매가 앉던 봉우리, 응봉산", "lat": 37.5503, "lng": 127.0325, "prog": "book", "text": "임금이 매사냥을 하던 곳이라 매 응(鷹) 자를 쓴다는 이야기가 있습니다. 봄이면 산 전체가 개나리로 노랗게 덮여, 동네 사람들의 봄 사진첩에 꼭 들어가는 곳이에요.", "x": 540, "y": 559, "dong": "응봉동"}, {"place": "서울숲", "title": "경마장이 숲이 되기까지, 서울숲", "lat": 37.5444, "lng": 127.0374, "prog": "book", "text": "옛 뚝섬 자리에는 한때 경마장과 골프장이 있었고, 2005년 서울숲으로 다시 태어났습니다. 경마 구경 가던 시절을 기억하는 이웃의 이야기를 듣습니다.", "x": 615, "y": 673, "dong": "성수1가1동"}, {"place": "성수동 수제화거리", "title": "구두 굽 소리 나는 골목, 성수동", "lat": 37.5446, "lng": 127.056, "prog": "record", "text": "작은 구두 공방이 골목마다 모여 있던 성수동. 수십 년 동안 구두를 지어 온 장인에게 망치 소리와 가죽 냄새가 가득하던 시절의 이야기를 들어 봅니다.", "x": 900, "y": 669, "dong": "성수2가3동"}, {"place": "두뭇개 나루터 자리", "title": "두 물이 만나는 나루, 두뭇개", "lat": 37.542, "lng": 127.018, "prog": "book", "text": "한강과 중랑천 물이 만나는 곳이라 두물개, 두뭇개라 불렸다고 합니다. 배가 드나들던 나루터 시절부터 아파트 숲이 된 오늘까지, 옥수동의 변화를 따라갑니다.", "x": 318, "y": 719, "dong": "옥수동"}],P=[{"id": "walk", "who": "가족·누구나", "name": "이야기 따라 걷는 왕십리 길", "desc": "왕십리에서 살곶이다리까지, 이야기꾼의 설명을 들으며 동네 옛길을 함께 걷습니다.", "when": "2027년 봄, 토요일 오전 2시간 (예시)", "where": "왕십리역 모임", "cap": "회차당 15명"}, {"id": "record", "who": "성인·주민", "name": "어르신 이야기 기록 교실", "desc": "이웃 어르신의 이야기를 듣고, 받아 적고, 사진과 함께 정리하는 4회 과정입니다.", "when": "2027년 봄, 4주간 수요일 저녁 (예시)", "where": "성동구 내 주민 공간", "cap": "12명"}, {"id": "book", "who": "초등 고학년", "name": "우리동네 그림책 만들기", "desc": "응봉산·서울숲·두뭇개 이야기를 듣고, 내가 사는 동네를 그림책 한 권으로 만듭니다.", "when": "2027년 여름방학, 3회 (예시)", "where": "성동구 내 도서관", "cap": "회차당 10명"}],C={"왕십리2동": [466, 342], "마장동": [662, 224], "사근동": [738, 410], "행당1동": [594, 390], "행당2동": [494, 436], "응봉동": [563, 545], "금호1가동": [426, 494], "금호4가동": [415, 651], "성수1가1동": [687, 741], "성수1가2동": [715, 582], "성수2가1동": [889, 822], "성수2가3동": [932, 650], "송정동": [1048, 519], "용답동": [928, 400], "왕십리도선동": [495, 240], "금호2·3가동": [347, 537], "옥수동": [362, 742]};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const box=$('mapbox'),call=$('call');
const pg=id=>P.find(p=>p.id===id);
const of=n=>S.filter(s=>s.dong===n);
const paths=[...document.querySelectorAll('.dong')],lbls=[...document.querySelectorAll('.lbl')];
paths.forEach(p=>{p.setAttribute('tabindex','0');p.setAttribute('role','button');p.setAttribute('aria-label',p.dataset.n+' 고르기')});
$('pins').innerHTML=S.map((s,i)=>`<button class="pin" data-spot="${i}" style="left:${s.x/W*100}%;top:${s.y/H*100}%" aria-label="${i+1}. ${esc(s.place)}"><svg viewBox="0 0 36 44" aria-hidden="true"><path class="body" d="M18 42.5S2.5 26.5 2.5 17a15.5 15.5 0 0 1 31 0c0 9.5-15.5 25.5-15.5 25.5z"/><text x="18" y="22.5">${i+1}</text></svg></button>`).join('');
const pins=[...document.querySelectorAll('.pin')];
$('cnt').textContent=S.length+'곳';
$('chips').innerHTML=S.map((s,i)=>`<li><b>${i+1}</b>${esc(s.place)}</li>`).join('');
$('pv').innerHTML=S.map(s=>`<circle class="pv" cx="${s.x}" cy="${s.y}" r="16"/>`).join('');
const md=$('mapdlg'),top=$('topbar'),bg=$('burger');
bg.addEventListener('click',()=>{const o=top.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$('gnb').addEventListener('click',()=>{top.classList.remove('open');bg.setAttribute('aria-expanded',false)});
document.querySelectorAll('[data-openmap]').forEach(b=>b.addEventListener('click',()=>{md.showModal();document.body.classList.add('lock')}));
md.addEventListener('close',()=>{document.body.classList.remove('lock');set(null)});
$('mclose').addEventListener('click',()=>md.close());
md.addEventListener('click',e=>{if(e.target===md)md.close();if(e.target.closest('[data-closemap]'))md.close()});
$('key').innerHTML=S.map((s,i)=>`<li><button data-spot="${i}"><span class="n">${i+1}</span><span class="t">${esc(s.place)}</span><span class="d">${esc(s.dong)}</span></button></li>`).join('');
$('cols').innerHTML=P.map(p=>`<article class="prog"><div class="ph"><img src="/assets/sdstory/${p.id}.jpg" alt="" loading="lazy" width="1200" height="900"></div><div class="meta"><span class="st">모집 예정</span><span class="who">${esc(p.who)}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
<dl><dt>일정</dt><dd>${esc(p.when)}</dd><dt>장소</dt><dd>${esc(p.where)}</dd><dt>정원</dt><dd>${esc(p.cap)}</dd><dt>연계 장소</dt><dd>${esc(S.filter(s=>s.prog===p.id).map(s=>s.place).join(', '))}</dd></dl>
<button class="btn" data-apply="${p.id}">신청하기</button></article>`).join('');

// lock = 누른 것, 핀을 가리키는 동안만 그 명소를 잠시 보여 준다
let lock=null,hideT;
const same=(a,b)=>a&&b&&a.t===b.t&&a.k===b.k;
function render(sel){
  clearTimeout(hideT);
  const spot=sel?.t==='spot'?sel.k:-1,dong=sel?.t==='dong'?sel.k:null;
  pins.forEach(b=>b.classList.toggle('on',+b.dataset.spot===spot));
  document.querySelectorAll('.key [data-spot]').forEach(b=>b.classList.toggle('on',+b.dataset.spot===spot));
  box.classList.toggle('solo',spot>=0);
  paths.forEach(p=>p.classList.toggle('on',p.dataset.n===dong));lbls.forEach(l=>l.classList.toggle('on',l.textContent===dong));
  if(!sel){call.classList.remove('open');return}
  const fixed=same(sel,lock);
  if(spot>=0){const s=S[spot],p=pg(s.prog);
    call.innerHTML=`<button class="x" aria-label="닫기">×</button><div class="tag"><b>${spot+1}</b>${esc(s.dong)}</div><h3>${esc(s.place)}</h3><p class="sub">${esc(s.title)}</p><p>${esc(s.text)}</p>
    <div class="via">연계 프로그램<br><b>${esc(p.name)}</b> · ${esc(p.when)}</div>
    <div class="row"><button class="btn" data-apply="${p.id}">프로그램 신청</button><a class="btn line" href="#programs" data-closemap>프로그램 보기</a></div>
    ${fixed?'':'<p class="note">번호를 누르면 이 창이 고정됩니다.</p>'}`;
  }else{const st=of(dong);
    call.innerHTML=`<button class="x" aria-label="닫기">×</button><div class="tag">행정동</div><h3>${esc(dong)}</h3>`+(st.length
      ?`<p>이 동의 이야기 장소 ${st.length}곳</p><ul>${st.map(s=>{const i=S.indexOf(s);return`<li><button data-spot="${i}"><span>${i+1}</span>${esc(s.place)}</button></li>`}).join('')}</ul>`
      :`<p>아직 기록된 이야기가 없습니다. 이 동의 이야기를 알고 계시다면 이야기 기록 교실에서 함께 남길 수 있습니다.</p><div class="row"><button class="btn" data-apply="record">이야기 기록 교실 신청</button></div>`);
  }
  call.classList.add('open');place(sel);
}
function place(sel){
  if(innerWidth<=600)return;
  const r=box.getBoundingClientRect(),[ax,ay]=sel.t==='spot'?[S[sel.k].x,S[sel.k].y]:C[sel.k];
  const x=ax/W*r.width,y=ay/H*r.height,cw=call.offsetWidth,ch=call.offsetHeight;
  const L=x>r.width*.5?x-cw-28:x+28,T=Math.min(Math.max(y-ch/2,8),r.height-ch-8);
  const o=box.getBoundingClientRect().top-call.offsetParent.getBoundingClientRect().top;
  call.style.left=Math.max(0,Math.min(L,r.width-cw))+'px';call.style.top=T+o+'px';
}
const set=sel=>{lock=sel;render(sel)};
const back=()=>{hideT=setTimeout(()=>{if(!call.matches(':hover'))render(lock)},200)};
const mouse=e=>e.pointerType==='mouse';
box.addEventListener('pointerover',e=>{if(!mouse(e))return;
  const b=e.target.closest('.pin');if(b){render({t:'spot',k:+b.dataset.spot});return}
  const d=e.target.closest('.dong');paths.forEach(p=>p.classList.toggle('hov',p===d))});
box.addEventListener('pointerout',e=>{if(!mouse(e))return;if(e.target.closest('.pin'))back();if(!box.contains(e.relatedTarget))paths.forEach(p=>p.classList.remove('hov'))});
call.addEventListener('pointerover',()=>clearTimeout(hideT));
call.addEventListener('pointerleave',e=>{if(mouse(e))back()});
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-apply]');if(a){$('dlgT').textContent=pg(a.dataset.apply).name;
    $('dlgP').textContent='현재 신청 접수 전입니다. 접수 방식이 확정되면 이 버튼에서 신청할 수 있습니다.';$('dlg').showModal();return}
  if(e.target.closest('.x')){set(null);return}
  const b=e.target.closest('[data-spot]');if(b){const sel={t:'spot',k:+b.dataset.spot};
    set(same(sel,lock)&&b.classList.contains('pin')?null:sel);
    if(b.closest('.key'))(innerWidth<=960?call:box).scrollIntoView({block:'nearest',behavior:'smooth'});
    else if(innerWidth<=600)call.scrollIntoView({block:'nearest',behavior:'smooth'});return}
  const d=e.target.closest('.dong');if(d){const sel={t:'dong',k:d.dataset.n};set(same(sel,lock)?null:sel);
    if(innerWidth<=600&&lock)call.scrollIntoView({block:'nearest',behavior:'smooth'});return}
  if(lock&&!call.contains(e.target))set(null);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lock)set(null);
  if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('dong')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
addEventListener('resize',()=>lock&&place(lock));
}
