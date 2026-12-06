<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Икигай — найди смысл жизни</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;600&family=Inter:wght@300;400;500;600&display=swap');
  :root {
    --ink:#1a1a2e;--love:#e05c5c;--skill:#4a90a4;--world:#6aab7a;--pay:#c49a3c;--ikigai:#9b6fa8;--paper:#faf8f4;--line:rgba(26,26,46,0.1);
    --serif:'Noto Serif JP',serif;--sans:'Inter',sans-serif;
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:var(--paper);color:var(--ink);font-family:var(--sans);min-height:100vh;display:flex;flex-direction:column;align-items:center;}
  header{width:100%;padding:2.5rem 2rem 2rem;text-align:center;border-bottom:1px solid var(--line);background:var(--paper);position:sticky;top:0;z-index:10;}
  .kanji{font-family:var(--serif);font-size:2.8rem;font-weight:300;color:var(--ikigai);letter-spacing:0.15em;line-height:1;}
  .subtitle{font-size:0.78rem;letter-spacing:0.25em;text-transform:uppercase;color:rgba(26,26,46,0.45);margin-top:0.5rem;font-weight:500;}
  .progress-bar{width:100%;max-width:640px;margin:1.2rem auto 0;height:3px;background:var(--line);border-radius:2px;overflow:hidden;}
  .progress-fill{height:100%;background:var(--ikigai);border-radius:2px;transition:width 0.5s ease;}
  main{width:100%;max-width:680px;padding:2.5rem 1.5rem 4rem;flex:1;}
  #screen-intro{text-align:center;padding:3rem 0;}
  .intro-diagram{width:220px;height:220px;margin:0 auto 2.5rem;position:relative;}
  .circle{position:absolute;width:120px;height:120px;border-radius:50%;opacity:0.25;}
  .c-love{background:var(--love);top:0;left:50px;} .c-skill{background:var(--skill);top:50px;left:100px;}
  .c-world{background:var(--world);top:100px;left:50px;} .c-pay{background:var(--pay);top:50px;left:0;}
  .center-dot{position:absolute;width:36px;height:36px;border-radius:50%;background:var(--ikigai);top:50%;left:50%;transform:translate(-50%,-50%);box-shadow:0 0 20px rgba(155,111,168,0.5);}
  .intro-title{font-family:var(--serif);font-size:1.75rem;font-weight:400;line-height:1.4;margin-bottom:1rem;}
  .intro-text{font-size:0.95rem;color:rgba(26,26,46,0.65);line-height:1.7;margin-bottom:2rem;}
  .gender-label{font-size:0.72rem;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:rgba(26,26,46,0.45);margin-bottom:1rem;}
  .gender-row{display:flex;gap:0.8rem;justify-content:center;flex-wrap:wrap;}
  .btn-outline{background:white;color:var(--ink);border:1.5px solid var(--ink);}
  .btn-outline:hover{background:var(--ink);color:white;transform:translateY(-1px);}
  #screen-questions{display:none;}
  .sphere-badge{display:inline-flex;align-items:center;font-size:0.72rem;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;padding:0.35rem 0.9rem;border-radius:100px;margin-bottom:1.8rem;color:white;}
  .sphere-badge.love{background:var(--love);} .sphere-badge.skill{background:var(--skill);}
  .sphere-badge.world{background:var(--world);} .sphere-badge.pay{background:var(--pay);}
  .question-text{font-family:var(--serif);font-size:1.35rem;font-weight:400;line-height:1.55;margin-bottom:0.65rem;}
  .question-hint{font-size:0.85rem;color:rgba(26,26,46,0.5);margin-bottom:1.8rem;line-height:1.6;}
  textarea{width:100%;min-height:130px;padding:1rem 1.1rem;border:1.5px solid var(--line);border-radius:10px;font-family:var(--sans);font-size:0.95rem;line-height:1.6;color:var(--ink);background:white;resize:vertical;outline:none;transition:border-color 0.2s;}
  textarea:focus{border-color:var(--ikigai);}
  .q-meta{display:flex;justify-content:space-between;margin-top:0.55rem;font-size:0.75rem;color:rgba(26,26,46,0.4);}
  #screen-analysis{display:none;text-align:center;padding:4rem 0;}
  .spinner{width:48px;height:48px;border:3px solid var(--line);border-top-color:var(--ikigai);border-radius:50%;animation:spin 0.9s linear infinite;margin:0 auto 2rem;}
  @keyframes spin{to{transform:rotate(360deg);}}
  .analysis-label{font-family:var(--serif);font-size:1.1rem;color:rgba(26,26,46,0.6);margin-bottom:0.5rem;}
  .analysis-step{font-size:0.8rem;color:rgba(26,26,46,0.35);letter-spacing:0.08em;}
  #screen-result{display:none;}
  .result-hero{text-align:center;padding:2.5rem 0 2rem;border-bottom:1px solid var(--line);margin-bottom:2rem;}
  .result-ikigai-word{font-family:var(--serif);font-size:1rem;letter-spacing:0.3em;color:var(--ikigai);text-transform:uppercase;margin-bottom:0.8rem;}
  .result-statement{font-family:var(--serif);font-size:1.5rem;font-weight:400;line-height:1.55;max-width:520px;margin:0 auto;}
  .section-label{font-size:0.7rem;font-weight:600;letter-spacing:0.22em;text-transform:uppercase;margin-bottom:1rem;display:flex;align-items:center;gap:0.6rem;}
  .section-label::after{content:'';flex:1;height:1px;background:var(--line);}
  .result-block{margin-bottom:2rem;}
  .quadrant-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
  .quad-card{padding:1.1rem 1.2rem;border-radius:12px;background:white;border:1.5px solid var(--line);}
  .quad-card .quad-label{font-size:0.68rem;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;margin-bottom:0.5rem;}
  .quad-card.love .quad-label{color:var(--love);} .quad-card.skill .quad-label{color:var(--skill);}
  .quad-card.world .quad-label{color:var(--world);} .quad-card.pay .quad-label{color:var(--pay);}
  .quad-card p{font-size:0.87rem;line-height:1.6;color:rgba(26,26,46,0.75);}
  .hours-block{background:linear-gradient(135deg,rgba(224,92,92,0.07),rgba(224,92,92,0.02));border:1.5px solid rgba(224,92,92,0.2);border-radius:14px;padding:1.5rem 1.6rem;margin-bottom:1.5rem;}
  .hours-label{font-size:0.7rem;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:var(--love);margin-bottom:0.9rem;}
  .hours-block ol{padding-left:1.3rem;font-size:0.93rem;line-height:1.9;color:rgba(26,26,46,0.8);}
  .days-list{display:flex;flex-direction:column;gap:0.65rem;}
  .day-row{display:flex;gap:1rem;align-items:flex-start;padding:0.9rem 1.1rem;background:white;border:1.5px solid var(--line);border-radius:11px;}
  .day-lbl{flex-shrink:0;min-width:72px;font-size:0.68rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--ikigai);padding-top:0.15rem;}
  .day-act{font-size:0.89rem;line-height:1.65;color:rgba(26,26,46,0.8);}
  .restart-btn{display:block;text-align:center;font-size:0.78rem;letter-spacing:0.15em;text-transform:uppercase;color:rgba(26,26,46,0.4);cursor:pointer;margin-top:1.5rem;padding:0.8rem;background:none;border:none;width:100%;font-family:var(--sans);transition:color 0.2s;}
  .restart-btn:hover{color:var(--ink);}
  .btn{display:inline-flex;align-items:center;gap:0.5rem;padding:0.9rem 2.2rem;border-radius:100px;border:none;cursor:pointer;font-family:var(--sans);font-size:0.9rem;font-weight:500;transition:all 0.2s;}
  .btn-primary{background:var(--ink);color:white;}
  .btn-primary:hover{background:#2d2d4a;transform:translateY(-1px);}
  .btn-primary:disabled{opacity:0.4;cursor:not-allowed;transform:none;}
  .btn-ghost{background:transparent;color:rgba(26,26,46,0.5);padding-left:0;}
  .btn-ghost:hover{color:var(--ink);}
  .nav-row{display:flex;justify-content:space-between;align-items:center;margin-top:2rem;}
  .error-box{background:#fff0f0;border:1px solid #ffc0c0;border-radius:10px;padding:1rem 1.2rem;font-size:0.87rem;color:#c0392b;margin-top:1rem;display:none;}

  /* ── DONATE MODAL ── */
  .donate-overlay{position:fixed;inset:0;background:rgba(26,26,46,0.55);display:none;align-items:center;justify-content:center;padding:1rem;z-index:100;backdrop-filter:blur(3px);}
  .donate-overlay.open{display:flex;}
  .donate-box{position:relative;background:var(--paper);border-radius:20px;padding:2.2rem 1.6rem 1.4rem;max-width:420px;width:100%;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.25);animation:donateIn .35s ease;}
  @keyframes donateIn{from{opacity:0;transform:translateY(16px) scale(.97);}to{opacity:1;transform:none;}}
  .donate-close{position:absolute;top:.5rem;right:.9rem;background:none;border:none;font-size:1.7rem;color:rgba(26,26,46,.4);cursor:pointer;line-height:1;}
  .donate-icon{font-size:1.4rem;color:var(--ikigai);margin-bottom:.6rem;}
  .donate-title{font-family:var(--serif);font-size:1.3rem;font-weight:400;margin-bottom:.7rem;line-height:1.4;}
  .donate-text{font-size:.88rem;line-height:1.65;color:rgba(26,26,46,.65);margin-bottom:1.3rem;}
  .donate-btn{display:inline-block;background:var(--ink);color:white;text-decoration:none;font-family:var(--sans);font-size:.95rem;font-weight:500;padding:.95rem 2.4rem;border-radius:100px;margin-bottom:.9rem;transition:all .2s;}
  .donate-btn:hover{background:#2d2d4a;transform:translateY(-1px);}
  .donate-skip{display:block;margin:0 auto;background:none;border:none;font-family:var(--sans);font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;color:rgba(26,26,46,.4);cursor:pointer;padding:.5rem;}

  /* ── CTA BLOCKS (PDF / Telegram / поддержка) ── */
  .cta-card{border-radius:16px;padding:1.6rem 1.4rem;text-align:center;margin-bottom:1.2rem;}
  .cta-tg{background:white;border:1.5px solid rgba(74,144,164,0.4);}
  .cta-support{background:linear-gradient(135deg,rgba(224,92,92,0.12),rgba(155,111,168,0.18));border:2px solid var(--ikigai);box-shadow:0 8px 30px rgba(155,111,168,0.22);}
  .cta-pdf{background:linear-gradient(135deg,rgba(74,144,164,0.08),rgba(106,171,122,0.12));border:1.5px solid rgba(106,171,122,0.5);}
  .cta-badge{display:inline-block;font-size:.68rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--ikigai);margin-bottom:.6rem;}
  .cta-title{font-family:var(--serif);font-size:1.2rem;font-weight:400;line-height:1.45;margin-bottom:.6rem;}
  .cta-text{font-size:.9rem;line-height:1.65;color:rgba(26,26,46,.72);margin-bottom:1.2rem;}
  .cta-btn{display:inline-block;text-decoration:none;font-family:var(--sans);font-size:1rem;font-weight:600;padding:1rem 2.4rem;border-radius:100px;color:white;transition:all .2s;}
  .cta-btn-tg{background:var(--skill);}
  .cta-btn-tg:hover{background:#3b7889;transform:translateY(-1px);}
  .cta-btn-support{background:linear-gradient(135deg,var(--love),var(--ikigai));animation:ctaPulse 2.4s ease-in-out infinite;}
  .cta-btn-pdf{background:var(--world);border:none;cursor:pointer;}
  .cta-btn-pdf:hover{background:#5a9a6a;transform:translateY(-1px);}
  .cta-btn-pdf:disabled{opacity:.6;cursor:wait;transform:none;}
  @keyframes ctaPulse{0%,100%{box-shadow:0 0 0 0 rgba(224,92,92,.45);}50%{box-shadow:0 0 0 12px rgba(224,92,92,0);}}
  .socials-label{text-align:center;font-size:.7rem;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:rgba(26,26,46,.45);margin:2rem 0 .9rem;}
  .socials{display:flex;justify-content:center;gap:.8rem;flex-wrap:wrap;margin-bottom:.5rem;}
  .social-link{display:inline-flex;align-items:center;gap:.5rem;text-decoration:none;color:var(--ink);background:white;border:1.5px solid var(--line);border-radius:100px;padding:.75rem 1.4rem;font-size:.9rem;font-weight:500;transition:all .2s;}
  .social-link:hover{border-color:var(--ikigai);transform:translateY(-1px);}
</style>
</head>
<body>
<header>
  <div class="kanji">生き甲斐</div>
  <div class="subtitle">Икигай · Поиск смысла жизни</div>
  <div class="progress-bar"><div class="progress-fill" id="progress" style="width:0%"></div></div>
</header>
<main>
  <div id="screen-intro">
    <div class="intro-diagram">
      <div class="circle c-love"></div><div class="circle c-skill"></div>
      <div class="circle c-world"></div><div class="circle c-pay"></div>
      <div class="center-dot"></div>
    </div>
    <h1 class="intro-title">Найди свой Икигай</h1>
    <p class="intro-text">Это мягкое интервью из 8 вопросов. Данная техника поможет увидеть где пересекаются твоя страсть, призвание, миссия и профессия.<br><br>Отвечай честно — здесь нет правильных или неправильных ответов.</p>
    <p class="gender-label">Начать путешествие как:</p>
    <div class="gender-row">
      <button class="btn btn-primary" onclick="startJourney('f')">Я женщина →</button>
      <button class="btn btn-outline" onclick="startJourney('m')">Я мужчина →</button>
    </div>
  </div>
  <div id="screen-questions">
    <div id="sphere-badge" class="sphere-badge love"></div>
    <h2 class="question-text" id="q-text"></h2>
    <p class="question-hint" id="q-hint"></p>
    <textarea id="q-answer" placeholder="Напиши здесь — можно несколько строк..."></textarea>
    <div class="q-meta"><span id="q-counter">Вопрос 1 из 8</span><span id="char-count">0 символов</span></div>
    <div class="error-box" id="error-box"></div>
    <div class="nav-row">
      <button class="btn btn-ghost" id="btn-back" onclick="prevQ()">← Назад</button>
      <button class="btn btn-primary" id="btn-next" onclick="nextQ()">Далее →</button>
    </div>
  </div>
  <div id="screen-analysis">
    <div class="spinner"></div>
    <p class="analysis-label">Анализирую твои ответы…</p>
    <p class="analysis-step" id="analysis-step">Изучаю паттерны…</p>
  </div>
  <div id="screen-result"></div>
</main>

<!-- DONATE MODAL -->
<div id="donate-modal" class="donate-overlay" onclick="if(event.target===this)closeDonate()">
  <div class="donate-box">
    <button class="donate-close" onclick="closeDonate()" aria-label="Закрыть">×</button>
    <div class="donate-icon">✦</div>
    <h3 class="donate-title">Если Икигай помог тебе</h3>
    <p class="donate-text">Приложение бесплатное. Если хочешь поддержать проект, оставь любую сумму. Это очень ценно.</p>
    <a id="donate-link" class="donate-btn" href="#" target="_blank" rel="noopener" onclick="closeDonate()">Поддержать ♥</a>
    <button class="donate-skip" onclick="closeDonate()">Не сейчас</button>
  </div>
</div>

<script>
// ── НАСТРОЙКИ ──
const DONATE_URL = 'https://app.lava.top/products/a552a352-1c49-4a0b-93d5-6762f378e9df/c799d64f-1615-453a-82be-37a06e05d148?currency=RUB';
const DONATE_DELAY_MS = 10000; // через сколько мс после результата показать окно доната (10000 = 10 секунд)
const TELEGRAM_URL = 'https://t.me/nikkyy888';
const TIKTOK_URL = 'https://www.tiktok.com/@nikkyy_flow88';

document.getElementById('donate-link').href = DONATE_URL;

// Пол: 'f' — женщина, 'm' — мужчина
let gender = 'f';

// Склонение по полу. В тексте пишем {мужской|женский}, например: {хорош|хороша}
function G(s){
  return s.replace(/\{([^|}]*)\|([^}]*)\}/g, (m, a, b) => gender === 'f' ? b : a);
}

// Подсказка для генерации итогового текста, чтобы обращение было в нужном роде
function NOTE(){
  return gender === 'f'
    ? 'Пользователь — женщина. Обращайся к ней в женском роде (например: ты смогла, ты хороша, ты выбрала).'
    : 'Пользователь — мужчина. Обращайся к нему в мужском роде (например: ты смог, ты хорош, ты выбрал).';
}

const QUESTIONS=[
  {sphere:'love',text:'Что приносит тебе искреннюю радость или погружает тебя в поток?',hint:'За каким занятием ты теряешь счёт времени? Что делаешь даже тогда, когда устал{|а}?'},
  {sphere:'love',text:'{Каким был|Какой была} ты в детстве или юности — чем горел{|а}, о чём мечтал{|а}?',hint:'Иногда первые увлечения указывают на самое глубокое. Что из этого осталось?'},
  {sphere:'skill',text:'За что тебя ценят и хвалят — коллеги, друзья, близкие?',hint:'Что даётся тебе легче, чем большинству? Какие задачи решаешь «между делом», пока другие тратят часы?'},
  {sphere:'skill',text:'Какой опыт или знания ты накопил{|а} за жизнь, которыми гордишься?',hint:'Профессиональные навыки, жизненный опыт, умение слушать — всё считается.'},
  {sphere:'world',text:'Какая боль или проблема в мире вокруг тебя задевает тебя сильнее всего?',hint:'Что вызывает желание действовать? Что несправедливо или чего не хватает людям?'},
  {sphere:'world',text:'Как ты хотел{|а} бы изменить жизнь людей вокруг — пусть даже небольшую их часть?',hint:'Не обязательно «спасти мир». Может быть, это твоё окружение, город, сообщество.'},
  {sphere:'pay',text:'Какими навыками или знаниями ты уже зарабатываешь или мог{|ла} бы зарабатывать?',hint:'Что люди готовы покупать или за что уже платят тебе?'},
  {sphere:'pay',text:'Если бы деньги не были проблемой, чему бы ты {учился|училась} или чем {занимался|занималась}?',hint:'Страсть уже есть — осталось найти путь к монетизации. Что это могло бы быть?'}
];
const SPHERE_NAMES={love:'Что ты любишь',skill:'В чём ты {хорош|хороша}',world:'Что нужно миру',pay:'За что платят'};
const STEPS=['Изучаю паттерны любви и страсти…','Нахожу скрытые таланты…','Ищу пересечения с потребностями мира…','Определяю точки монетизации…','Собираю картину воедино…','Формулирую твой Икигай…'];

let current=0,answers=[];
let donateShown=false;

function startJourney(g){
  gender = g;
  document.getElementById('screen-intro').style.display='none';
  document.getElementById('screen-questions').style.display='block';
  renderQuestion();
}

function renderQuestion(){
  const q=QUESTIONS[current];
  const badge=document.getElementById('sphere-badge');
  badge.textContent=G(SPHERE_NAMES[q.sphere]); badge.className=`sphere-badge ${q.sphere}`;
  document.getElementById('q-text').textContent=G(q.text);
  document.getElementById('q-hint').textContent=G(q.hint);
  document.getElementById('q-counter').textContent=`Вопрос ${current+1} из ${QUESTIONS.length}`;
  document.getElementById('q-answer').value=answers[current]||'';
  document.getElementById('char-count').textContent=(answers[current]||'').length+' символов';
  document.getElementById('btn-back').style.visibility=current===0?'hidden':'visible';
  document.getElementById('btn-next').textContent=current===QUESTIONS.length-1?'Завершить ✦':'Далее →';
  document.getElementById('error-box').style.display='none';
  document.getElementById('progress').style.width=(current/QUESTIONS.length*100)+'%';
}

document.getElementById('q-answer').addEventListener('input',function(){
  document.getElementById('char-count').textContent=this.value.length+' символов';
});

function prevQ(){answers[current]=document.getElementById('q-answer').value;if(current>0){current--;renderQuestion();}}

async function nextQ(){
  const val=document.getElementById('q-answer').value.trim();
  if(val.length<10){showError('Напиши чуть подробнее — хотя бы несколько слов.');return;}
  answers[current]=val;
  if(current<QUESTIONS.length-1){current++;renderQuestion();}
  else await showAnalysis();
}

async function showAnalysis(){
  document.getElementById('screen-questions').style.display='none';
  document.getElementById('screen-analysis').style.display='block';
  document.getElementById('progress').style.width='90%';
  const stepEl=document.getElementById('analysis-step');
  let si=0; const iv=setInterval(()=>{if(si<STEPS.length)stepEl.textContent=STEPS[si++];},1200);
  try{
    const qa=NOTE()+'\n\n'+QUESTIONS.map((q,i)=>`[${G(SPHERE_NAMES[q.sphere])}] ${G(q.text)}\nОтвет: ${answers[i]||'—'}`).join('\n\n');
    const res=await fetch('/api/ikigai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({qa})});
    const r=await res.json();
    if(r.error) throw new Error(r.error);
    clearInterval(iv);
    document.getElementById('progress').style.width='100%';
    showResult(r);
  }catch(e){
    clearInterval(iv);
    document.getElementById('screen-analysis').style.display='none';
    document.getElementById('screen-questions').style.display='block';
    current=QUESTIONS.length-1;renderQuestion();
    showError('Ошибка: '+e.message);
  }
}

function showResult(r){
  lastResult=r;
  document.getElementById('screen-analysis').style.display='none';
  const el=document.getElementById('screen-result');
  el.style.display='block';
  el.innerHTML=`
    <div class="result-hero">
      <div class="result-ikigai-word">Твой Икигай</div>
      <div class="result-statement">${r.statement}</div>
    </div>
    <div class="result-block">
      <div class="section-label">Четыре сферы</div>
      <div class="quadrant-grid">
        <div class="quad-card love"><div class="quad-label">❤ Что ты любишь</div><p>${r.love_insight}</p></div>
        <div class="quad-card skill"><div class="quad-label">◈ ${G('В чём ты {хорош|хороша}')}</div><p>${r.skill_insight}</p></div>
        <div class="quad-card world"><div class="quad-label">✦ Что нужно миру</div><p>${r.world_insight}</p></div>
        <div class="quad-card pay"><div class="quad-label">◎ За что платят</div><p>${r.pay_insight}</p></div>
      </div>
    </div>
    <div class="result-block">
      <div class="section-label">Пересечения</div>
      <div class="quadrant-grid">
        <div class="quad-card" style="border-color:rgba(224,92,92,0.3)"><div class="quad-label" style="color:var(--love)">Страсть</div><p style="font-weight:600;color:var(--ink)">${r.passion}</p><p style="font-size:0.72rem;margin-top:0.3rem;color:rgba(26,26,46,0.45)">${G('Люблю + {Хорош|Хороша}')}</p></div>
        <div class="quad-card" style="border-color:rgba(74,144,164,0.3)"><div class="quad-label" style="color:var(--skill)">Призвание</div><p style="font-weight:600;color:var(--ink)">${r.mission}</p><p style="font-size:0.72rem;margin-top:0.3rem;color:rgba(26,26,46,0.45)">Люблю + Миру</p></div>
        <div class="quad-card" style="border-color:rgba(106,171,122,0.3)"><div class="quad-label" style="color:var(--world)">Миссия</div><p style="font-weight:600;color:var(--ink)">${r.vocation}</p><p style="font-size:0.72rem;margin-top:0.3rem;color:rgba(26,26,46,0.45)">Миру + Платят</p></div>
        <div class="quad-card" style="border-color:rgba(196,154,60,0.3)"><div class="quad-label" style="color:var(--pay)">Профессия</div><p style="font-weight:600;color:var(--ink)">${r.profession}</p><p style="font-size:0.72rem;margin-top:0.3rem;color:rgba(26,26,46,0.45)">${G('Платят + {Хорош|Хороша}')}</p></div>
      </div>
    </div>
    <div class="result-block">
      <div class="section-label">Первые 24 часа</div>
      <div class="hours-block">
        <div class="hours-label">⚡ Сделай сегодня</div>
        <ol>${r.hours24.map(s=>`<li>${s}</li>`).join('')}</ol>
      </div>
    </div>
    <div class="result-block">
      <div class="section-label">План на 7 дней</div>
      <div class="days-list">
        ${r.days7.map(d=>`<div class="day-row"><div class="day-lbl">${d.day}</div><div class="day-act">${d.action}</div></div>`).join('')}
      </div>
    </div>
    <div class="result-block">
      <div class="section-label">Слово наставника</div>
      <div style="font-family:var(--serif);font-style:italic;font-size:0.97rem;line-height:1.8;color:rgba(26,26,46,0.65)">${r.closing}</div>
    </div>

    <div class="cta-card cta-pdf">
      <div class="cta-badge">Сохрани на память</div>
      <div class="cta-title">Твой Икигай в красивом PDF</div>
      <p class="cta-text">Скачай файл с результатом, планом на 7 дней и своими ответами. К нему удобно возвращаться и сверять свои шаги.</p>
      <button class="cta-btn cta-btn-pdf" id="pdf-btn" onclick="downloadPDF()">Скачать PDF</button>
    </div>

    <div class="cta-card cta-tg">
      <div class="cta-badge">Личный разбор</div>
      <div class="cta-title">Хочешь понять детальнее, что делать прямо сейчас?</div>
      <p class="cta-text">Напиши мне в Telegram. Расскажи, что получилось в результате, и я подскажу, с чего именно начать в твоей ситуации.</p>
      <a class="cta-btn cta-btn-tg" href="${TELEGRAM_URL}" target="_blank" rel="noopener">Написать в Telegram →</a>
    </div>

    <div class="cta-card cta-support">
      <div class="cta-badge">♥ Поддержи проект</div>
      <div class="cta-title">Приложение бесплатное и сделано с душой</div>
      <p class="cta-text">Если оно помогло тебе увидеть своё направление, поддержи автора любой суммой. Это помогает развивать проект и делать его лучше.</p>
      <a class="cta-btn cta-btn-support" href="${DONATE_URL}" target="_blank" rel="noopener">Поддержать автора ♥</a>
    </div>

    <div class="socials-label">Я в соцсетях</div>
    <div class="socials">
      <a class="social-link" href="${TIKTOK_URL}" target="_blank" rel="noopener">🎵 TikTok</a>
      <a class="social-link" href="${TELEGRAM_URL}" target="_blank" rel="noopener">✈️ @nikkyy888</a>
    </div>

    <button class="restart-btn" onclick="restart()">Пройти заново ↺</button>`;
  window.scrollTo({top:0,behavior:'smooth'});
  setTimeout(openDonate, DONATE_DELAY_MS);
}

function openDonate(manual){
  if(donateShown && !manual) return;
  donateShown=true;
  document.getElementById('donate-modal').classList.add('open');
}
function closeDonate(){
  document.getElementById('donate-modal').classList.remove('open');
}

/* ───────── PDF: создаётся прямо в браузере, на сервер ничего не отправляется ───────── */
let lastResult = null;
const _scriptCache = {};
function loadScript(src){
  if(_scriptCache[src]) return _scriptCache[src];
  _scriptCache[src] = new Promise((resolve, reject)=>{
    const s = document.createElement('script');
    s.src = src; s.onload = resolve;
    s.onerror = () => { delete _scriptCache[src]; reject(new Error('не удалось загрузить библиотеку PDF')); };
    document.head.appendChild(s);
  });
  return _scriptCache[src];
}
async function ensurePdfLib(){
  if(window.pdfMake && window.pdfMake.vfs) return;
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.11/pdfmake.min.js');
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.11/vfs_fonts.js');
}

const PC = {ink:'#1a1a2e', soft:'#4d4d63', mute:'#8c8c9c', line:'#e6e1d6', love:'#e05c5c', skill:'#4a90a4', world:'#6aab7a', pay:'#c49a3c', ikigai:'#9b6fa8'};

// убирает эмодзи и символы, которых нет в шрифте PDF
function T(s){ return String(s==null?'':s).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,'').trim(); }

function pdfTitle(text, color){
  return {
    headlineLevel:1, unbreakable:true, margin:[0,20,0,0],
    stack:[
      {text:text.toUpperCase(), fontSize:8.5, bold:true, color:color, characterSpacing:1.6, margin:[0,0,0,5]},
      {canvas:[{type:'line', x1:0, y1:0, x2:495, y2:0, lineWidth:0.6, lineColor:PC.line}], margin:[0,0,0,10]}
    ]
  };
}

function pdfCell(label, color, title, body, bodyColor, bodySize){
  const st = [{text:label.toUpperCase(), fontSize:7.5, bold:true, color:color, characterSpacing:1.3, margin:[0,0,0,4]}];
  if(title) st.push({text:T(title), fontSize:11.5, bold:true, color:PC.ink, margin:[0,0,0,3]});
  st.push({text:T(body), fontSize:bodySize, color:bodyColor, lineHeight:1.35});
  return {stack:st};
}

function pdfGrid(c){
  return {
    table:{widths:['*','*'], dontBreakRows:true, body:[[c[0],c[1]],[c[2],c[3]]]},
    layout:{
      hLineWidth:()=>0.8, vLineWidth:()=>0.8,
      hLineColor:()=>PC.line, vLineColor:()=>PC.line,
      fillColor:()=>'#ffffff',
      paddingLeft:()=>10, paddingRight:()=>10, paddingTop:()=>9, paddingBottom:()=>10
    }
  };
}

function buildPdfDoc(r){
  const dateStr = new Date().toLocaleDateString('ru-RU',{day:'numeric', month:'long', year:'numeric'});
  const cx=247, cy=72, rad=36, off=26;
  const content = [];

  // Обложка
  content.push({text:'МОЙ ИКИГАЙ', alignment:'center', fontSize:11, bold:true, color:PC.ikigai, characterSpacing:5, margin:[0,6,0,14]});
  content.push({canvas:[
    {type:'ellipse', x:cx,     y:cy-off, r1:rad, r2:rad, color:PC.love,  fillOpacity:0.28},
    {type:'ellipse', x:cx+off, y:cy,     r1:rad, r2:rad, color:PC.skill, fillOpacity:0.28},
    {type:'ellipse', x:cx,     y:cy+off, r1:rad, r2:rad, color:PC.world, fillOpacity:0.28},
    {type:'ellipse', x:cx-off, y:cy,     r1:rad, r2:rad, color:PC.pay,   fillOpacity:0.28},
    {type:'ellipse', x:cx,     y:cy,     r1:9,   r2:9,   color:PC.ikigai}
  ]});
  content.push({text:T(r.statement), alignment:'center', fontSize:17, italics:true, color:PC.ink, lineHeight:1.4, margin:[24,18,24,6]});
  content.push({text:dateStr.toUpperCase(), alignment:'center', fontSize:7.5, color:PC.mute, characterSpacing:1.5, margin:[0,0,0,4]});

  // Четыре сферы
  content.push(pdfTitle('Четыре сферы', PC.ikigai));
  content.push(pdfGrid([
    pdfCell('Что ты любишь', PC.love, null, r.love_insight, PC.soft, 9.5),
    pdfCell(G('В чём ты {хорош|хороша}'), PC.skill, null, r.skill_insight, PC.soft, 9.5),
    pdfCell('Что нужно миру', PC.world, null, r.world_insight, PC.soft, 9.5),
    pdfCell('За что платят', PC.pay, null, r.pay_insight, PC.soft, 9.5)
  ]));

  // Пересечения
  content.push(pdfTitle('Пересечения', PC.ikigai));
  content.push(pdfGrid([
    pdfCell('Страсть', PC.love, r.passion, G('Люблю + {Хорош|Хороша}'), PC.mute, 8),
    pdfCell('Призвание', PC.skill, r.mission, 'Люблю + Миру', PC.mute, 8),
    pdfCell('Миссия', PC.world, r.vocation, 'Миру + Платят', PC.mute, 8),
    pdfCell('Профессия', PC.pay, r.profession, G('Платят + {Хорош|Хороша}'), PC.mute, 8)
  ]));

  // Первые 24 часа
  const h24 = r.hours24 || [];
  content.push(pdfTitle('Первые 24 часа', PC.love));
  content.push({
    table:{widths:['*'], body:[[{stack:h24.map((s,i)=>({
      columns:[
        {text:(i+1)+'.', width:16, bold:true, color:PC.love, fontSize:10},
        {text:T(s), fontSize:9.5, color:PC.soft, lineHeight:1.4}
      ],
      margin:[0,0,0,i<h24.length-1?7:0]
    }))}]]},
    layout:{
      hLineWidth:()=>0.8, vLineWidth:()=>0.8, hLineColor:()=>'#f0cfcf', vLineColor:()=>'#f0cfcf',
      fillColor:()=>'#fcf0f0', paddingLeft:()=>14, paddingRight:()=>14, paddingTop:()=>12, paddingBottom:()=>12
    }
  });

  // План на 7 дней
  content.push(pdfTitle('План на 7 дней', PC.ikigai));
  content.push({
    table:{widths:[64,'*'], dontBreakRows:true, body:(r.days7||[]).map(d=>[
      {text:T(d.day).toUpperCase(), fontSize:7.5, bold:true, color:PC.ikigai, characterSpacing:1},
      {text:T(d.action), fontSize:9.5, color:PC.soft, lineHeight:1.4}
    ])},
    layout:{
      hLineWidth:()=>0.8, vLineWidth:()=>0.8, hLineColor:()=>PC.line, vLineColor:()=>PC.line,
      fillColor:()=>'#ffffff', paddingLeft:()=>10, paddingRight:()=>10, paddingTop:()=>9, paddingBottom:()=>9
    }
  });

  // Слово наставника
  content.push(pdfTitle('Слово наставника', PC.ikigai));
  content.push({
    table:{widths:['*'], body:[[{text:T(r.closing), italics:true, fontSize:10.5, color:PC.soft, lineHeight:1.55}]]},
    layout:{
      hLineWidth:()=>0, vLineWidth:(i)=>i===0?2:0, vLineColor:()=>PC.ikigai,
      paddingLeft:()=>14, paddingRight:()=>6, paddingTop:()=>4, paddingBottom:()=>4
    }
  });

  // Мои ответы (с новой страницы)
  const ansTitle = pdfTitle('Мои ответы', PC.ikigai);
  ansTitle.pageBreak = 'before';
  content.push(ansTitle);
  const sphereColor = {love:PC.love, skill:PC.skill, world:PC.world, pay:PC.pay};
  QUESTIONS.forEach((q,i)=>{
    content.push({
      unbreakable:true, margin:[0,0,0,14],
      stack:[
        {text:G(SPHERE_NAMES[q.sphere]).toUpperCase(), fontSize:7.5, bold:true, color:sphereColor[q.sphere], characterSpacing:1.3, margin:[0,0,0,3]},
        {text:G(q.text), fontSize:9.5, bold:true, color:PC.ink, lineHeight:1.35, margin:[0,0,0,4]},
        {text:T(answers[i]) || '—', fontSize:9.5, color:PC.soft, lineHeight:1.45}
      ]
    });
  });

  // Контакты
  content.push({
    margin:[0,14,0,0], unbreakable:true,
    table:{widths:['*'], body:[[{stack:[
      {text:'Хочешь разобрать свой Икигай подробнее?', fontSize:12, bold:true, color:PC.ink, alignment:'center', margin:[0,0,0,5]},
      {text:'Напиши мне в Telegram, и я подскажу, с чего начать именно тебе.', fontSize:9.5, color:PC.soft, alignment:'center', margin:[0,0,0,7]},
      {text:'t.me/nikkyy888', link:TELEGRAM_URL, fontSize:10.5, bold:true, color:PC.skill, alignment:'center', decoration:'underline', margin:[0,0,0,4]},
      {text:'tiktok.com/@nikkyy_flow88', link:TIKTOK_URL, fontSize:9, color:PC.ikigai, alignment:'center', decoration:'underline'}
    ]}]]},
    layout:{
      hLineWidth:()=>0.8, vLineWidth:()=>0.8, hLineColor:()=>'#d9cfe0', vLineColor:()=>'#d9cfe0',
      fillColor:()=>'#f6f1f8', paddingLeft:()=>16, paddingRight:()=>16, paddingTop:()=>14, paddingBottom:()=>14
    }
  });

  return {
    pageSize:'A4', pageMargins:[50,48,50,56],
    info:{title:'Мой Икигай', author:'Икигай'},
    defaultStyle:{font:'Roboto', fontSize:10, color:PC.ink},
    background:(page,size)=>({canvas:[
      {type:'rect', x:0, y:0, w:size.width, h:size.height, color:'#faf8f4'},
      {type:'rect', x:0, y:0, w:size.width, h:4, color:PC.ikigai}
    ]}),
    footer:(cur,total)=>({
      columns:[
        {text:'ИКИГАЙ · ПОИСК СМЫСЛА ЖИЗНИ', fontSize:7, color:PC.mute, characterSpacing:1.5},
        {text:cur+' / '+total, alignment:'right', fontSize:7, color:PC.mute}
      ],
      margin:[50,0,50,0]
    }),
    pageBreakBefore:(node, following)=> node.headlineLevel===1 && following.length===0,
    content
  };
}

async function downloadPDF(){
  if(!lastResult){ alert('Сначала пройди интервью до конца.'); return; }
  const btn = document.getElementById('pdf-btn');
  const label = btn ? btn.textContent : '';
  if(btn){ btn.disabled = true; btn.textContent = 'Готовлю PDF…'; }
  try{
    await ensurePdfLib();
    const name = 'Ikigai-' + new Date().toISOString().slice(0,10) + '.pdf';
    pdfMake.createPdf(buildPdfDoc(lastResult)).download(name);
  }catch(e){
    alert('Не получилось создать PDF: ' + e.message + '. Проверь интернет и попробуй ещё раз.');
  }
  if(btn){ btn.disabled = false; btn.textContent = label; }
}

function restart(){
  current=0;answers=[];
  document.getElementById('screen-result').style.display='none';
  document.getElementById('screen-intro').style.display='block';
  document.getElementById('progress').style.width='0%';
}
function showError(msg){const e=document.getElementById('error-box');e.textContent=msg;e.style.display='block';}
</script>
</body>
</html>
