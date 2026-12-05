'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const names=['주먹 들고 응원','불꽃 같은 의지','책 읽으며 공부','책상에서 잠깐 잠','정상에 깃발','음악 들으며 집중','따뜻한 차와 휴식','가볍게 기지개','어려운 문제 고민','만족스러운 미소','계획 달력 확인','책 더미와 꾸준함','성장 기록을 응원','새로운 발견에 놀람','감동의 눈물','노트북으로 공부','시간을 확인','밤에도 책상 앞','완료한 답안 자랑','궁금해서 생각 중','중요한 날짜 표시','지쳐서 쉬는 중','반짝이는 자신감','담요 속 편안한 휴식','하트를 안고 응원'];
const paths={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M17 5a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 5"/>',chart:'<path d="M4 3v18h17M8 16v-4m5 4V8m5 8V5"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>',coffee:'<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Zm13 1h2a3 3 0 0 1 0 6h-2M8 2v3m5-3v3"/>',heart:'<path d="M20 5c-3-3-7-1-8 1-1-2-5-4-8-1s-1 7 8 15c9-8 11-12 8-15Z"/>'};
Object.assign(paths,{
 lock:'<rect x="6" y="10" width="12" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 send:'<path d="m3 3 18 9-18 9 4-9-4-9Zm4 9h14"/>',
 more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 camera:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="m8 6 2-3h4l2 3"/><circle cx="12" cy="13" r="4"/>',
 flashlight:'<path d="M8 3h8v4l-2 5v9h-4v-9L8 7V3Zm0 4h8m-6 8h4"/>',
 person:'<circle cx="12" cy="8" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>',
 back:'<path d="m15 5-7 7 7 7"/>',
 swipe:'<path d="m5 6-3 3 3 3M2 9h20m-3-3 3 3-3 3M8 20l-2-4a2 2 0 0 1 3-2l1 1V9a2 2 0 0 1 4 0v5l4 1v5"/>',
 volume:''
});
function decorate(root=document){
 root.querySelectorAll('[data-sticker]').forEach(el=>{const n=Number(el.dataset.sticker);el.style.backgroundPosition=`${n%5*25}% ${Math.floor(n/5)*25}%`;});
 window.WanjuMotion?.decorate(root);
 root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${paths[el.dataset.icon]||''}</svg>`;});
}
const announce=text=>{$('#website-status').textContent=text;};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// The showcase clock is independent from the app's actual examination calendar.
const previewAnchor=performance.now();
function value(){const elapsed=reduced.matches?0:(performance.now()-previewAnchor)/86400000;return Math.max(0,(161-elapsed)/365*100).toFixed(10);}
function paintCounter(){const [whole,fraction]=value().split('.');$$('[data-live-counter]').forEach(el=>{el.querySelector('b').textContent=whole+'.';el.querySelector('span').textContent=fraction;});}
const DEMO_TODAY='2027-06-17',weekNames='월화수목금토일';
let current='today',tasks=[false,true,true,false,false,false],selectedDay=17,timerRunning=false,timerAccumulated=1508000,timerAnchor=0,profilePublic=false,profileReturn='today';
const preview={
 goal:{university:'서울대학교',major:'경제학과'},goalDraft:{university:'서울대학교',major:'경제학과'},
 subjects:[{id:'study',name:'공부',color:'#a37922'},{id:'math',name:'수학',color:'#496b9c'},{id:'korean',name:'국어',color:'#995c4c'},{id:'english',name:'영어',color:'#507565'},{id:'science',name:'탐구',color:'#826294'}],
 subjectId:'study',subjectDraft:{id:'new',name:'',color:'#a37922'},planMode:'month',planDate:DEMO_TODAY,
 recordMode:'week',recordDate:DEMO_TODAY,recordReturn:null,reflections:{},reflectionDrafts:{}
};
const taskItems=[
 {day:DEMO_TODAY,title:'수열 기출 15문제',subject:'math'},
 {day:DEMO_TODAY,title:'영단어 30개',subject:'english'},
 {day:DEMO_TODAY,title:'독서 지문 3개',subject:'korean'},
 {day:'2027-06-18',title:'화학 오답 정리',subject:'science'},
 {day:'2027-06-22',title:'수학 모의고사 복습',subject:'math'},
 {day:'2027-06-28',title:'6월 학습 회고',subject:'study'}
].map(item=>({...item,subjectName:preview.subjects.find(s=>s.id===item.subject).name,subjectColor:preview.subjects.find(s=>s.id===item.subject).color}));
const studyEntries=[
 {day:'2027-06-14',subject:'math',minutes:240,start:'09:00',end:'13:00'},
 {day:'2027-06-15',subject:'english',minutes:120,start:'09:00',end:'11:00'},
 {day:'2027-06-15',subject:'math',minutes:264,start:'12:00',end:'16:24'},
 {day:'2027-06-16',subject:'korean',minutes:276,start:'09:00',end:'13:36'},
 {day:DEMO_TODAY,subject:'korean',minutes:84,start:'09:00',end:'10:24'},
 {day:DEMO_TODAY,subject:'english',minutes:120,start:'13:00',end:'15:00'}
].map(item=>({...item,subjectName:preview.subjects.find(s=>s.id===item.subject).name,subjectColor:preview.subjects.find(s=>s.id===item.subject).color}));
const mascot=(n,extra='')=>`<span class="mascot" data-sticker="${n}" ${extra||'aria-hidden="true"'}></span>`;
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const demoDate=key=>new Date(key+'T00:00:00Z');
const dateKey=date=>date.toISOString().slice(0,10);
const addDays=(key,n)=>{const d=demoDate(key);d.setUTCDate(d.getUTCDate()+n);return dateKey(d);};
const dayLabel=key=>{const d=demoDate(key);return `${d.getUTCMonth()+1}월 ${d.getUTCDate()}일 ${weekNames[(d.getUTCDay()+6)%7]}요일`;};
const minutesLabel=value=>{const n=Math.floor(value);return n>=60?`${Math.floor(n/60)}시간 ${n%60}분`:`${n}분`;};
const subjectById=id=>preview.subjects.find(s=>s.id===id)||{id,name:'공부',color:'#a37922'};
const goalLabel=()=>[preview.goal.university,preview.goal.major].filter(Boolean).join(' ')||'목표 대학과 전공';
const colorDot=(id,color=subjectById(id).color)=>`<i class="preview-subject-dot" style="--subject-color:${color}" aria-hidden="true"></i>`;
function periodBounds(mode,key){
 const d=demoDate(key);let start=key,end;
 if(mode==='year'){start=`${d.getUTCFullYear()}-01-01`;end=`${d.getUTCFullYear()+1}-01-01`;}
 else if(mode==='month'){start=dateKey(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1)));end=dateKey(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1)));}
 else if(mode==='week'){start=addDays(key,-((d.getUTCDay()+6)%7));end=addDays(start,7);}
 else end=addDays(key,1);
 return {start,end,days:Math.round((demoDate(end)-demoDate(start))/86400000)};
}
function shiftPeriod(mode,key,delta){
 const d=demoDate(key);
 if(mode==='year')return dateKey(new Date(Date.UTC(d.getUTCFullYear()+delta,d.getUTCMonth(),1)));
 if(mode==='month')return dateKey(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+delta,1)));
 return addDays(key,delta*(mode==='week'?7:1));
}
function periodLabel(mode,key){
 const d=demoDate(key),range=periodBounds(mode,key),last=demoDate(addDays(range.end,-1));
 if(mode==='year')return `${d.getUTCFullYear()}년`;
 if(mode==='month')return `${d.getUTCFullYear()}년 ${d.getUTCMonth()+1}월`;
 if(mode==='day')return dayLabel(key);
 return `${demoDate(range.start).getUTCMonth()+1}.${demoDate(range.start).getUTCDate()}–${last.getUTCMonth()+1}.${last.getUTCDate()}`;
}
function taskList(indices=taskItems.flatMap((t,i)=>t.day===DEMO_TODAY?[i]:[])){
 return indices.map(i=>`<label class="task-row"><input type="checkbox" data-task="${i}" ${tasks[i]?'checked':''}><span>${escapeHtml(taskItems[i].title)}<small>${colorDot(taskItems[i].subject,taskItems[i].subjectColor)}${escapeHtml(taskItems[i].subjectName)}</small></span></label>`).join('');
}
function profileMarkup(){
 const draft=preview.subjectDraft;
 return `<div class="demo-heading"><h3>나의 공간</h3><button type="button" class="icon-button" data-switch="${profileReturn}" aria-label="이전 화면으로 돌아가기"><span data-icon="back" aria-hidden="true"></span></button></div>
 <div class="profile-flipper" aria-label="개인·공개 프로필 카드" role="group"><div class="profile-rotor ${profilePublic?'is-public':''}">
 ${[{public:false,title:'개인 프로필',name:'이민준',sticker:0},{public:true,title:'공개 프로필',name:'민준, 끝까지',sticker:24}].map(p=>`<div class="profile-face ${p.public?'profile-back':''}" data-profile-face="${p.public}" aria-hidden="${p.public!==profilePublic}" ${p.public!==profilePublic?'inert':''}><div class="profile-face-label"><span>${p.title}</span><span data-icon="swipe" aria-hidden="true"></span></div><div class="profile-person">${mascot(p.sticker)}<strong>${p.name}</strong></div></div>`).join('')}</div></div>
 <div class="profile-choice" role="group" aria-label="프로필 전환"><button type="button" data-profile-side="personal" aria-pressed="${!profilePublic}">개인</button><button type="button" data-profile-side="public" aria-pressed="${profilePublic}">공개</button></div>
 <details class="preview-settings"><summary>목표 대학과 전공</summary><form id="preview-goal-form"><label>목표 대학<input name="university" value="${escapeHtml(preview.goalDraft.university)}" maxlength="80" autocomplete="off"></label><label>목표 전공<input name="major" value="${escapeHtml(preview.goalDraft.major)}" maxlength="80" autocomplete="off"></label><button type="submit" class="button primary">체험에 적용</button></form></details>
 <details class="preview-settings"><summary>과목 추가·수정</summary><form id="preview-subject-form"><label>과목 선택<select name="subjectId"><option value="new" ${draft.id==='new'?'selected':''}>새 과목</option>${preview.subjects.map(s=>`<option value="${s.id}" ${draft.id===s.id?'selected':''}>${escapeHtml(s.name)}</option>`).join('')}</select></label><label>과목 이름<input name="subjectName" value="${escapeHtml(draft.name)}" required maxlength="30" autocomplete="off"></label><label class="preview-color-field">과목 색<input name="subjectColor" type="color" value="${draft.color}"></label><p class="preview-field-error" role="status" id="subject-error"></p><button type="submit" class="button primary">과목 적용</button></form></details>`;
}
function dateCells(mode,key,kind){
 const d=demoDate(key),bounds=periodBounds(mode,key),start=mode==='month'?bounds.start:key;
 if(mode==='day')return `<div class="preview-day-card"><span class="meta">선택한 하루</span><strong>${dayLabel(key)}</strong></div>`;
 if(mode==='year')return `<div class="preview-year">${Array.from({length:12},(_,m)=>{const month=dateKey(new Date(Date.UTC(d.getUTCFullYear(),m,1))),range=periodBounds('month',month),total=studyEntries.filter(e=>e.day>=range.start&&e.day<range.end).reduce((n,e)=>n+e.minutes,0);return `<button type="button" data-record-month="${month}" ${month>DEMO_TODAY?'disabled':''}><strong>${m+1}월</strong><span>${minutesLabel(total)}</span></button>`;}).join('')}</div>`;
 const count=mode==='week'?7:bounds.days,leading=mode==='month'?(demoDate(start).getUTCDay()+6)%7:0,first=mode==='week'?bounds.start:start;
 return `<div class="preview-calendar-scroll" tabindex="0" aria-label="${mode==='week'?'주간':'월간'} 달력${kind==='record'?' · 날짜별 공부 기록':''}"><div class="preview-calendar ${mode==='week'?'is-week':''}"><div class="preview-calendar-weekdays">${weekNames.split('').map(w=>`<span>${w}</span>`).join('')}</div><div class="preview-calendar-grid">${'<span aria-hidden="true"></span>'.repeat(leading)}${Array.from({length:count},(_,i)=>{const date=addDays(first,i),n=demoDate(date).getUTCDate(),minutes=studyEntries.filter(e=>e.day===date).reduce((sum,e)=>sum+e.minutes,0),hasTask=taskItems.some(t=>t.day===date),disabled=kind==='record'&&date>DEMO_TODAY;return `<button type="button" data-${kind}-date="${date}" ${kind==='plan'?`data-day="${n}"`:''} aria-pressed="${key===date}" aria-label="${dayLabel(date)}${kind==='record'?' · '+minutesLabel(minutes):hasTask?' · 할 일 있음':''}" ${disabled?'disabled':''}><strong>${n}</strong>${kind==='record'&&mode==='week'?`<small>${Math.floor(minutes/60)}:${String(minutes%60).padStart(2,'0')}</small>`:hasTask||minutes?'<i aria-hidden="true"></i>':''}</button>`;}).join('')}</div></div><small class="preview-scroll-hint">다른 날짜는 달력을 좌우로 넘겨 확인해요.</small></div>`;
}
function modeButtons(kind,options,active){return `<div class="preview-segments" role="group" aria-label="${kind==='plan'?'계획 범위':'기록 기간'}">${options.map(([mode,label])=>`<button type="button" data-${kind}-mode="${mode}" aria-pressed="${active===mode}">${label}</button>`).join('')}</div>`;}
function renderPlan(){
 const {planMode:mode,planDate:key}=preview,range=periodBounds(mode,key),indices=taskItems.flatMap((t,i)=>t.day>=range.start&&t.day<range.end?[i]:[]);
 const title=mode==='month'?`${demoDate(key).getUTCMonth()+1}월의 할 일`:mode==='week'?'이번 주의 할 일':key===DEMO_TODAY?'오늘의 할 일':`${demoDate(key).getUTCDate()}일의 할 일`;
 return `<div class="demo-heading"><h3>계획</h3><button type="button" class="preview-text-button" data-plan-today>오늘</button></div>${modeButtons('plan',[['month','월'],['week','주'],['day','하루']],mode)}<div class="preview-period"><button type="button" data-plan-step="-1" aria-label="이전 ${mode==='month'?'달':mode==='week'?'주':'날'}">‹</button><strong>${periodLabel(mode,key)}</strong><button type="button" data-plan-step="1" aria-label="다음 ${mode==='month'?'달':mode==='week'?'주':'날'}">›</button></div>${dateCells(mode,key,'plan')}<div class="preview-section-heading"><strong>${title}</strong><span>${indices.filter(i=>tasks[i]).length}/${indices.length}개 완료</span></div>${indices.length?indices.map((i,n)=>`${mode!=='day'&&(n===0||taskItems[indices[n-1]].day!==taskItems[i].day)?`<p class="preview-date-label">${dayLabel(taskItems[i].day)}</p>`:''}${taskList([i])}`).join(''):'<p class="preview-empty">이 기간에 담은 할 일이 없어요.</p>'}<details class="preview-settings"><summary>일정</summary><div class="schedule-item"><strong>${dayLabel(key)}</strong><small>선택한 날짜의 가상 일정이에요.</small></div></details>`;
}
function renderRecord(){
 const {recordMode:mode,recordDate:key}=preview,range=periodBounds(mode,key),entries=studyEntries.filter(e=>e.day>=range.start&&e.day<range.end),total=entries.reduce((n,e)=>n+e.minutes,0),bySubject=new Map();
 entries.forEach(e=>{const item=bySubject.get(e.subjectName)||{minutes:0,color:e.subjectColor};item.minutes+=e.minutes;bySubject.set(e.subjectName,item);});
 return `<div class="demo-heading"><h3>기록</h3><button type="button" id="show-profile" class="icon-button" data-switch="profile" aria-label="내 프로필"><span data-icon="person" aria-hidden="true"></span></button></div>${modeButtons('record',[['day','일'],['week','주'],['month','월'],['year','년']],mode)}<div class="preview-period"><button type="button" data-record-step="-1" aria-label="이전 기간">‹</button><strong>${periodLabel(mode,key)}</strong><button type="button" data-record-step="1" aria-label="다음 기간" ${range.end>DEMO_TODAY?'disabled':''}>›</button></div>${mode==='day'&&preview.recordReturn?'<button type="button" class="preview-text-button" data-record-return>이전 기간으로 돌아가기</button>':''}${dateCells(mode,key,'record')}<div class="demo-card preview-record-total"><span class="meta">${mode==='day'?'하루':'선택 기간'} 공부</span><strong class="record-total">${minutesLabel(total)}</strong>${mode==='day'?'':`<span>(일 평균 ${minutesLabel(total/range.days)})</span><small>전체 ${range.days}일 기준</small>`}</div><strong class="preview-section-title">과목별 공부 시간</strong>${bySubject.size?`<table class="demo-table"><caption class="sr-only">과목별 공부 시간</caption><tbody>${[...bySubject].map(([name,item])=>`<tr><td>${colorDot(null,item.color)}${escapeHtml(name)}</td><td>${minutesLabel(item.minutes)}</td></tr>`).join('')}</tbody></table>`:'<p class="preview-empty">아직 공부 기록이 없어요.</p>'}${mode==='day'?`<strong class="preview-section-title">공부 구간</strong>${entries.length?entries.map(e=>`<div class="schedule-item"><strong>${escapeHtml(e.subjectName)} · ${minutesLabel(e.minutes)}</strong><small>${e.start}–${e.end}</small></div>`).join(''):'<p class="preview-empty">이날의 공부 구간이 없어요.</p>'}<form id="preview-reflection-form" data-reflection-day="${key}"><label>나의 회고<textarea name="reflection" rows="3" placeholder="오늘 기억하고 싶은 한 가지">${escapeHtml(preview.reflectionDrafts[key]??preview.reflections[key]??'')}</textarea></label><button type="submit" class="button subtle-button">체험에 적용</button></form>`:'<p class="preview-help">날짜를 선택하면 공부 구간과 회고를 볼 수 있어요.</p>'}`;
}
function renderDemo(name){
 const panel=$('#demo-panel'),scrollTop=current===name?panel.scrollTop:0;
 if(name==='profile'&&current!=='profile')profileReturn=current;
 current=name;
 const navigation=name==='profile'?profileReturn:name;
 $$('[data-tour]').forEach(t=>{const active=t.dataset.tour===navigation;t.classList.toggle('active',active);t.setAttribute('aria-pressed',String(active));});
 $$('[data-demo]').forEach(t=>{const active=t.dataset.demo===navigation;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
 panel.setAttribute('aria-labelledby',`tab-${navigation}`);
 const views={
  profile:profileMarkup,
  today:()=>`<div class="demo-heading preview-identity"><button type="button" class="preview-avatar" data-switch="profile" aria-label="나의 프로필">${mascot(0)}</button><div><span class="meta">나의 목표</span><strong>${escapeHtml(goalLabel())}</strong></div><button type="button" class="icon-button" data-switch="profile" aria-label="목표 대학과 전공 설정"><span data-icon="person" aria-hidden="true"></span></button></div><div class="demo-card"><span class="meta">수능까지 남은 시간</span><div class="phone-counter" data-live-counter aria-hidden="true"><b>44.</b><span>0000000000</span><small>%</small></div></div><div class="demo-motto">${mascot(24)}<p>오늘의 한 걸음도 소중해.</p></div><button class="button primary" data-switch="focus" data-study-task="0">수열 기출 15문제 시작</button><div class="preview-section-heading"><strong>오늘의 할 일</strong><button type="button" class="preview-text-button" data-switch="plan">계획 보기</button></div>${taskList()}`,
  plan:renderPlan,
  focus:()=>`<div class="preview-focus-date">${dayLabel(DEMO_TODAY)}</div><div class="timer-art">${mascot(timerRunning?2:6)}</div><label class="preview-subject-select">공부할 과목<select id="focus-subject">${preview.subjects.map(s=>`<option value="${s.id}" ${preview.subjectId===s.id?'selected':''}>${escapeHtml(s.name)}</option>`).join('')}</select></label><div class="timer-value" id="timer-value" role="timer" aria-label="공부 타이머" aria-live="off">00:00:00</div><p class="preview-timer-state">${timerRunning?'공부 기록 중':timerAccumulated>0?'휴식 중':'공부 준비'}</p><div class="timer-controls"><button type="button" class="button primary" id="timer-toggle">${timerRunning?'잠깐 쉬기':'집중 시작'}</button><button type="button" class="button subtle-button" id="timer-reset">초기화</button></div><button type="button" class="preview-text-button" data-switch="profile">과목 추가·수정</button>`,
  together:()=>`<div class="demo-heading"><h3>함께</h3><span class="meta">내 파티 2</span></div><div class="demo-card"><div class="party-cover">${mascot(4)}<div><strong>오늘도 완주</strong><span class="meta">우리 넷, 수능까지 함께</span></div></div><div class="party-summary"><span>오늘의 목표 5시간</span><span>마지막 확인 기준</span></div></div>${[
   [22,'박지민','공부 기록 진행 중','진행 추정 12분','3시간 42분',false],
   [5,'김서연','공부 기록 진행 중','진행 추정 6분','3시간 18분',false],
   [6,'최도윤','휴식 기록','2분 전 확인','2시간 56분',true],
   [0,'이민준 · 나','공부 기록 진행 중','진행 추정 25분','3시간 24분',false]
  ].map(m=>`<div class="member-row"><span class="member-avatar" aria-hidden="true">${mascot(m[0])}</span><div class="member-info"><strong>${m[1]}</strong><small class="${m[5]?'rest':''}"><i></i>${m[2]}</small><span class="preview-member-pending">${m[3]}</span></div><div class="member-time"><strong>${m[4]}</strong><span>오늘 확정</span></div></div>`).join('')}<div class="party-goal"><strong>우리의 오늘</strong><p><span>13시간 20분</span><span>목표 20시간</span></p><div class="party-goal-bar"><span></span></div></div><button type="button" class="button primary" id="open-stickers">친구에게 응원 보내기</button><p class="preview-help">진행 추정 시간은 확정 합계에 넣지 않아요.</p>`,
  record:renderRecord
 };
 panel.innerHTML=views[name]();decorate(panel);paintCounter();paintTimer();panel.scrollTop=scrollTop;
 document.dispatchEvent(new CustomEvent('wanju:view',{detail:{name}}));
 updateCalendarHints();
 if(name==='plan'&&preview.planMode!=='day'){
  const selected=panel.querySelector('[data-plan-date][aria-pressed=true]');
  if(selected){const ribbon=selected.closest('.preview-calendar-scroll');ribbon.scrollLeft=Math.max(0,selected.offsetLeft-ribbon.offsetLeft-ribbon.clientWidth/2+selected.offsetWidth/2);}
 }
}
function updateCalendarHints(){document.querySelectorAll('.preview-calendar-scroll').forEach(el=>{el.dataset.overflow=String(el.scrollWidth>el.clientWidth+1);});}
window.addEventListener('resize',()=>requestAnimationFrame(updateCalendarHints));
$$('[data-demo]').forEach((tab,i,all)=>{
 tab.addEventListener('click',()=>renderDemo(tab.dataset.demo));
 tab.addEventListener('keydown',e=>{
  let n;if(e.key==='ArrowRight')n=(i+1)%all.length;if(e.key==='ArrowLeft')n=(i+all.length-1)%all.length;if(e.key==='Home')n=0;if(e.key==='End')n=all.length-1;
  if(n!==undefined){e.preventDefault();renderDemo(all[n].dataset.demo);all[n].focus({preventScroll:true});}
 });
});
function timerMilliseconds(){return timerAccumulated+(timerRunning?performance.now()-timerAnchor:0);}
function paintTimer(){
 const el=$('#timer-value');if(!el)return;
 const s=Math.floor(timerMilliseconds()/1000),text=[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':');
 if(el.textContent!==text)el.textContent=text;
}
$('#demo-panel').addEventListener('input',e=>{
 const form=e.target.form;if(!form)return;
 if(form.id==='preview-goal-form')preview.goalDraft[e.target.name]=e.target.value;
 if(form.id==='preview-subject-form'){
  if(e.target.name==='subjectName')preview.subjectDraft.name=e.target.value;
  if(e.target.name==='subjectColor')preview.subjectDraft.color=e.target.value;
 }
 if(form.id==='preview-reflection-form')preview.reflectionDrafts[form.dataset.reflectionDay]=e.target.value;
});
$('#demo-panel').addEventListener('change',e=>{
 if(e.target.matches('[data-task]')){const index=e.target.dataset.task,checked=e.target.checked;tasks[Number(index)]=checked;renderDemo(current);$(`[data-task="${index}"]`)?.focus({preventScroll:true});announce(`할 일을 ${checked?'완료':'미완료'}로 변경했습니다.`);}
 if(e.target.id==='focus-subject'){preview.subjectId=e.target.value;announce(`${subjectById(preview.subjectId).name} 과목을 선택했어요.`);}
 if(e.target.name==='subjectId'){
  const s=preview.subjects.find(s=>s.id===e.target.value);
  preview.subjectDraft=s?{...s}:{id:'new',name:'',color:'#a37922'};
  const form=e.target.form;form.elements.subjectName.value=preview.subjectDraft.name;form.elements.subjectColor.value=preview.subjectDraft.color;
 }
});
$('#demo-panel').addEventListener('submit',e=>{
 const form=e.target;if(!form.matches('form'))return;e.preventDefault();
 if(form.id==='preview-goal-form'){
  preview.goal={university:preview.goalDraft.university.trim(),major:preview.goalDraft.major.trim()};
  announce('목표 대학과 전공을 웹 체험에 적용했어요.');
 }
 if(form.id==='preview-subject-form'){
  const draft=preview.subjectDraft,name=draft.name.trim(),error=$('#subject-error');
  if(!name){error.textContent='과목 이름을 입력해주세요.';form.elements.subjectName.focus();return;}
  if(preview.subjects.some(s=>s.id!==draft.id&&s.name===name)){error.textContent='같은 이름의 과목이 있어요.';form.elements.subjectName.focus();return;}
  const old=preview.subjects.find(s=>s.id===draft.id);
  if(old){old.name=name;old.color=draft.color;}else preview.subjects.push({id:`custom-${preview.subjects.length}`,name,color:draft.color});
  preview.subjectDraft={id:'new',name:'',color:'#a37922'};renderDemo('profile');
  const details=$('#preview-subject-form').closest('details');details.open=true;$('#preview-subject-form').elements.subjectName.focus({preventScroll:true});
  announce('과목을 웹 체험에 적용했어요.');
 }
 if(form.id==='preview-reflection-form'){
  preview.reflections[form.dataset.reflectionDay]=preview.reflectionDrafts[form.dataset.reflectionDay]??'';
  announce('회고를 웹 체험에 적용했어요.');
 }
});
$('#demo-panel').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.studyTask!==undefined)preview.subjectId=taskItems[Number(b.dataset.studyTask)].subject;
 if(b.dataset.switch){
  if(b.dataset.switch==='focus'&&b.hasAttribute('data-study-task')&&!timerRunning){timerRunning=true;timerAnchor=performance.now();}
  renderDemo(b.dataset.switch);
  const target=b.dataset.switch==='focus'?$('#timer-toggle'):b.dataset.switch==='record'?$('#show-profile'):$('#demo-panel');target?.focus({preventScroll:true});
 }
 if(b.dataset.profileSide)setProfileSide(b.dataset.profileSide==='public');
 if(b.dataset.planMode){preview.planMode=b.dataset.planMode;renderDemo('plan');$(`[data-plan-mode="${preview.planMode}"]`).focus({preventScroll:true});}
 if(b.dataset.planDate){preview.planDate=b.dataset.planDate;selectedDay=demoDate(preview.planDate).getUTCDate();renderDemo('plan');$(`[data-plan-date="${preview.planDate}"]`)?.focus({preventScroll:true});}
 if(b.dataset.planStep){preview.planDate=shiftPeriod(preview.planMode,preview.planDate,Number(b.dataset.planStep));renderDemo('plan');$(`[data-plan-step="${b.dataset.planStep}"]`).focus({preventScroll:true});}
 if(b.hasAttribute('data-plan-today')){preview.planDate=DEMO_TODAY;renderDemo('plan');$('[data-plan-today]').focus({preventScroll:true});}
 if(b.dataset.recordMode){preview.recordMode=b.dataset.recordMode;preview.recordDate=DEMO_TODAY;preview.recordReturn=null;renderDemo('record');$(`[data-record-mode="${preview.recordMode}"]`).focus({preventScroll:true});}
 if(b.dataset.recordDate){preview.recordReturn={mode:preview.recordMode,date:preview.recordDate};preview.recordMode='day';preview.recordDate=b.dataset.recordDate;renderDemo('record');$('#demo-panel').focus({preventScroll:true});}
 if(b.dataset.recordMonth){preview.recordMode='month';preview.recordDate=b.dataset.recordMonth;renderDemo('record');$('#demo-panel').focus({preventScroll:true});}
 if(b.dataset.recordStep){preview.recordDate=shiftPeriod(preview.recordMode,preview.recordDate,Number(b.dataset.recordStep));renderDemo('record');$(`[data-record-step="${b.dataset.recordStep}"]`).focus({preventScroll:true});}
 if(b.hasAttribute('data-record-return')&&preview.recordReturn){Object.assign(preview,{recordMode:preview.recordReturn.mode,recordDate:preview.recordReturn.date,recordReturn:null});renderDemo('record');$('#demo-panel').focus({preventScroll:true});}
 if(b.id==='timer-toggle'){
  if(timerRunning)timerAccumulated+=performance.now()-timerAnchor;else timerAnchor=performance.now();
  timerRunning=!timerRunning;renderDemo('focus');$('#timer-toggle').focus({preventScroll:true});announce(timerRunning?'집중 타이머를 시작했어요.':'타이머를 멈췄어요.');
 }
 if(b.id==='timer-reset'){timerRunning=false;timerAccumulated=0;renderDemo('focus');$('#timer-reset').focus({preventScroll:true});announce('타이머를 초기화했어요.');}
 if(b.id==='open-stickers')document.dispatchEvent(new CustomEvent('wanju:chat'));
});
function setProfileSide(value){
 profilePublic=value;
 const rotor=$('.profile-rotor');if(!rotor)return;
 rotor.classList.toggle('is-public',value);
 $$('[data-profile-face]').forEach(face=>{const active=(face.dataset.profileFace==='true')===value;face.setAttribute('aria-hidden',String(!active));face.toggleAttribute('inert',!active);});
 $$('[data-profile-side]').forEach(button=>button.setAttribute('aria-pressed',String((button.dataset.profileSide==='public')===value)));
 announce(value?'공개 프로필을 보고 있어요.':'개인 프로필을 보고 있어요.');
}
let profilePointer=null;
$('#demo-panel').addEventListener('pointerdown',e=>{if(e.target.closest('.profile-flipper'))profilePointer={id:e.pointerId,x:e.clientX,y:e.clientY};});
$('#demo-panel').addEventListener('pointerup',e=>{
 if(!profilePointer||profilePointer.id!==e.pointerId)return;
 const dx=e.clientX-profilePointer.x,dy=e.clientY-profilePointer.y;profilePointer=null;
 if(Math.abs(dx)>=36&&Math.abs(dx)>Math.abs(dy)*1.2)setProfileSide(!profilePublic);
});
$('#demo-panel').addEventListener('pointercancel',()=>profilePointer=null);
let selectedSticker=0;
$('#sticker-tray').innerHTML=names.map((name,i)=>`<button type="button" data-choice="${i}" aria-label="${name}" aria-pressed="${i===0}">${mascot(i)}</button>`).join('');
$('#sticker-tray').addEventListener('click',e=>{
 const b=e.target.closest('[data-choice]');if(!b)return;
 selectedSticker=Number(b.dataset.choice);$$('[data-choice]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
});
// Local conversation choreography; no account, AI call, or remote message is sent.
const replyBook=[
 ['좋아, 이 기세로 한 문제만 더!','응원 받았으니 나도 다시 간다 ㅎㅎ','우리 오늘 계획까지만 깔끔하게 끝내자.'],
 ['오 불붙었다ㅋㅋ 나도 폰 내려놓고 간다.','그 열정 조금만 나눠줘. 난 아직 첫 문제야.','좋아, 지금 집중해서 쉬는 시간 벌자.'],
 ['오 공부 모드네. 나도 옆에서 영어 좀 할게.','다음 페이지까지 하고 같이 쉬자.','집중하는 거 보고 나도 책 폈다.'],
 ['책상에 볼 붙었네ㅋㅋ 잠깐 쉬고 와.','졸릴 땐 한 번 일어나서 물 마시자.','10분만 눈 쉬고 다시 만나자.'],
 ['오늘 할 거 다 끝냈어? 깃발 꽂을 만하네!','정상 먼저 갔네ㅋㅋ 나도 곧 따라갈게.','오늘도 하나 넘겼다. 이 맛에 체크하지.'],
 ['집중 잘 되는 노래 찾았어? 이따 추천해줘.','그럼 나는 조용히 국어 한 지문만 더.','헤드폰 꼈으면 말 안 걸게. 끝나고 보자!'],
 ['차 식기 전에 마셔ㅋㅋ 쉬는 것도 계획이야.','나도 물 떠올게. 잠깐만 쉬자.','좋아, 이 한 잔 마시고 다시 한 세트.'],
 ['기지개 보고 나도 일어났다ㅋㅋ','허리 펴고 기지개 한 번. 오래 앉아 있었네.','딱 스트레칭 필요했는데. 같이 하고 다시 가자.'],
 ['막힌 문제야? 번호 남겨줘. 나도 한번 볼게.','일단 표시해 두자. 한 문제에 오늘 다 쓰진 말고.','나도 방금 막혔어ㅋㅋ 풀이 같이 비교해보자.'],
 ['표정 보니까 오늘 공부 잘됐나 보다.','그 뿌듯함 알지. 나도 마무리하고 싶다.','좋네ㅎㅎ 오늘 잘한 거 하나는 꼭 기억해두자.'],
 ['체크 늘어난 거 봐. 오늘 꽤 했는데?','계획 다 끝내면 알려줘. 같이 박수 쳐줄게.','나도 하나 지웠다. 남은 거 차근차근 가자.'],
 ['책 탑이 제법인데? 한 권씩만 가보자.','오늘도 쌓는 중이네. 나도 내 몫 하고 갈게.','그중 제일 얇은 거부터 끝내고 오자ㅋㅋ'],
 ['어제보다 쌓인 게 보이니까 괜히 힘난다.','그래프 올라가는 거 보고 나도 의욕 생김.','하루하루는 비슷했는데 모아보니 꽤 했네.'],
 ['뭐야, 드디어 풀렸어? 그 표정인데ㅋㅋ','오 뭐 발견했어? 나도 궁금하다.','답지 보기 전에 알아낸 거면 진짜 뿌듯하겠다.'],
 ['울 정도로 감동했냐고ㅋㅋ 오늘 수고했어.','왜 그래, 무슨 일 있어? 얘기해도 돼.','이거 기쁜 눈물이지? 같이 좋아해도 되는 거지?'],
 ['인강 듣는 중? 나도 한 강만 더 들으려고.','창 여러 개 켜지 말고 하나씩ㅋㅋ 같이 집중하자.','정리 끝나면 쉬러 와. 난 여기서 문제 풀고 있을게.'],
 ['벌써 그만큼 했어? 시간 진짜 빨리 가네.','한 세트 끝났나 보다. 물 한 잔 하고 오자.','나도 타이머 켰다. 다음 쉬는 시간에 보자.'],
 ['아직 있네. 오늘은 어디까지 하고 잘 거야?','나도 마지막 정리 중. 끝나면 푹 쉬자.','밤 늦었다. 내일 볼 몫도 조금 남겨두자.'],
 ['끝냈구나! 마지막 체크까지 깔끔하다.','이건 자랑할 만하지ㅋㅋ 오늘 수고했어.','채점까지 끝내면 진짜 퇴근 인정.'],
 ['그 표정은 질문 있다는 건데ㅋㅋ 뭔데?','고민 중이면 말해봐. 같이 생각해보자.','뭐부터 할지 고민돼? 제일 작은 거 하나부터 가자.'],
 ['중요한 날 표시했네. 우리 그때까지 차근차근.','일정 까먹을 뻔했다. 나도 달력 볼게.','표시해 두면 마음이 좀 놓이지. 오늘 몫부터 하자.'],
 ['오늘 많이 지쳤나 보다. 잠깐 내려놓고 쉬자.','그럴 날도 있지. 물 마시고 숨 좀 돌려.','여기까지 온 것도 수고했어. 오늘은 네 속도로.'],
 ['오 자신감 돌아왔다ㅋㅋ 그 기세 좋다.','표정 든든한데? 나까지 힘난다.','오늘 감 잡았네. 이 느낌 하나만 기억해두자.'],
 ['담요까지 챙겼네ㅋㅋ 쉬고 와, 난 조금만 더.','제일 편해 보인다. 충전하고 돌아와.','쉬는 시간 제대로 보내는 중이네. 따뜻하게 있어.'],
 ['하트 잘 받았다ㅎㅎ 나도 응원하고 있어.','갑자기 힘나네. 우리 오늘도 끝까지 같이 가자.','고맙다. 나도 마음으로 하트 하나 보냈어.']
];
const chatFriends=[{name:'박지민',sticker:22},{name:'김서연',sticker:5},{name:'최도윤',sticker:6}];
const replyUses=Array(25).fill(0),replyQueue=[];
let replying=false;
const chatLog=$('#conversation-log'),sendSticker=$('#send-sticker');
const chatForm=$('#chat-text-form'),chatDraftInput=$('#chat-draft'),sendChatText=$('#send-chat-text');
let chatDraft='',textReplyCount=0;
function syncChatControls(){
 sendSticker.disabled=replyQueue.length>=8;
 if(sendChatText)sendChatText.disabled=replyQueue.length>=8||!chatDraft.trim();
}
if(chatForm&&chatDraftInput){
 chatDraftInput.addEventListener('input',()=>{
  chatDraft=chatDraftInput.value;
  chatDraftInput.style.height='auto';
  chatDraftInput.style.height=Math.min(96,chatDraftInput.scrollHeight)+'px';
  syncChatControls();
 });
 chatForm.addEventListener('submit',event=>{
  event.preventDefault();
  const text=chatDraft.trim();if(!text||replyQueue.length>=8)return;
  const node=document.createElement('div');node.className='preview-text-message own';
  const bubble=document.createElement('p');bubble.className='chat-bubble own';bubble.textContent=text;
  const time=document.createElement('time');time.textContent='방금';node.append(bubble,time);appendChat(node,true);
  chatDraft='';chatDraftInput.value='';chatDraftInput.style.height='auto';
  const friend=chatFriends[textReplyCount%chatFriends.length];
  const replies=['좋아, 오늘 정한 것부터 차근차근 해보자.','잘 읽었어. 나도 내 공부 마치고 올게!','같이하고 있으니까 조금 더 힘난다.'];
  replyQueue.push({friend,text:replies[textReplyCount%replies.length],sticker:'text',variant:textReplyCount%replies.length});textReplyCount++;
  syncChatControls();runReplyQueue();chatDraftInput.focus({preventScroll:true});announce('문장을 웹 체험 대화에 보냈어요.');
 });
}
$('#sticker-tray').hidden=false;syncChatControls();
function appendChat(node,force=false){
 const follow=force||chatLog.scrollHeight-chatLog.scrollTop-chatLog.clientHeight<55;
 node.dataset.dynamic='true';chatLog.append(node);
 const old=chatLog.querySelectorAll(':scope > [data-dynamic]');if(old.length>30)old[0].remove();
 decorate(node);if(follow)chatLog.scrollTop=chatLog.scrollHeight;
}
function replyElement(friend){
 const node=document.createElement('div');node.className='friend-message';
 const avatar=document.createElement('span');avatar.className='mascot chat-avatar';avatar.dataset.sticker=String(friend.sticker);avatar.setAttribute('aria-hidden','true');
 const content=document.createElement('div'),name=document.createElement('span');name.className='chat-name';name.textContent=friend.name;content.append(name);node.append(avatar,content);return {node,content};
}
function runReplyQueue(){
 if(replying||!replyQueue.length)return;
 replying=true;const reply=replyQueue.shift();syncChatControls();
 setTimeout(()=>{
  const {node,content}=replyElement(reply.friend);node.dataset.replyFor=String(reply.sticker);node.dataset.replyVariant=String(reply.variant);node.classList.add('is-typing');node.setAttribute('aria-hidden','true');
  const bubble=document.createElement('div');bubble.className='chat-bubble typing-dots';bubble.innerHTML='<i></i><i></i><i></i>';content.append(bubble);appendChat(node);
  setTimeout(()=>{
   const follow=chatLog.scrollHeight-chatLog.scrollTop-chatLog.clientHeight<55;
   node.classList.remove('is-typing');node.removeAttribute('aria-hidden');
   const text=document.createElement('p');text.className='chat-bubble';text.textContent=reply.text;bubble.replaceWith(text);
   const time=document.createElement('time');time.textContent='방금';content.append(time);
   if(follow)chatLog.scrollTop=chatLog.scrollHeight;
   if(!$('.phone-chat-view').hidden)announce(`${reply.friend.name}: ${reply.text}`);
   replying=false;runReplyQueue();
  },850+Math.min(reply.text.length*8,300));
 },320);
}
sendSticker.addEventListener('click',()=>{
 if(replyQueue.length>=8)return;
 const sticker=selectedSticker,use=replyUses[sticker]++,friend=chatFriends[(sticker+use)%chatFriends.length];
 const el=document.createElement('div');el.className='standalone-sticker own';el.innerHTML=mascot(sticker,`role="img" aria-label="${names[sticker]}"`)+'<span>방금</span>';
 appendChat(el,true);announce(`${names[sticker]} 스티커를 보냈어요.`);
 replyQueue.push({friend,text:replyBook[sticker][use%3],sticker,variant:use%3});syncChatControls();runReplyQueue();
});
const menu=$('#menu-toggle'),nav=$('#site-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 열기');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');nav.classList.toggle('open',open);});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
matchMedia('(min-width:901px)').addEventListener('change',closeMenu);
$$('[data-tour]').forEach(button=>button.addEventListener('click',()=>{renderDemo(button.dataset.tour);}));
$$('[data-start-focus]').forEach(link=>link.addEventListener('click',()=>{if(!timerRunning){timerRunning=true;timerAnchor=performance.now();}renderDemo('focus');}));
$$('[data-platform]').forEach(button=>button.addEventListener('click',()=>{$('#release-status').textContent=`${button.dataset.platform} 정식 출시를 준비하고 있어요.`;}));
$('#copyright-year').textContent=new Date().getFullYear();decorate();renderDemo('together');paintCounter();
const sceneElements=$$('.scene');
// Native touch/keyboard scrolling remains available. Only short desktop wheel gestures
// outside the app's own scroll surface advance a viewport-sized scene.
let wheelTotal=0,wheelAt=0,wheelLockedUntil=0;
document.addEventListener('wheel',event=>{
 if(reduced.matches||innerWidth<=900||event.ctrlKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||event.target.closest('.device,.site-header,input,textarea,select'))return;
 const now=performance.now();
 const index=sceneElements.reduce((best,scene,i)=>Math.abs(scene.getBoundingClientRect().top)<Math.abs(sceneElements[best].getBoundingClientRect().top)?i:best,0);
 const scene=sceneElements[index],rect=scene.getBoundingClientRect();
 if(rect.height>innerHeight+4||Math.abs(rect.top)>innerHeight*.15)return;
 const direction=Math.sign(event.deltaY),next=index+direction;
 if(next<0||next>=sceneElements.length)return;
 if(now<wheelLockedUntil){event.preventDefault();return;}
 if(now-wheelAt>180||Math.sign(wheelTotal)!==direction)wheelTotal=0;
 wheelAt=now;wheelTotal+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
 event.preventDefault();
 if(Math.abs(wheelTotal)>=65){wheelTotal=0;wheelLockedUntil=now+750;sceneElements[next].scrollIntoView({behavior:'smooth',block:'start'});}
},{passive:false});
setInterval(()=>{if(document.hidden)return;if(!reduced.matches)paintCounter();paintTimer();const lock=$('#lock-timer');const seconds=1508+Math.floor((performance.now()-previewAnchor)/1000);lock.textContent=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');},50);
