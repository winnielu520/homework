(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();const y=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],h=document.getElementById("app"),v=document.getElementById("calendar"),p=document.getElementById("lightbox"),k=new Map,R=["一","二","三","四","五","六","日"];let b=null,$=null,M="";function B(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const e=t.pathname.split("/").pop()||"";t.pathname=e.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function m(t){return new URL(t,B()).href}function n(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function E(){const t=window.location.hash.replace(/^#\/?/,"").trim(),e=new Set(y.map(i=>i.id));if(!t||t==="all")return{view:"home",subject:"all"};const a=t.split("/");if(a[0]==="subject")return{view:"home",subject:e.has(a[1])?a[1]:"all"};const[s,o="all"]=a;return{view:"day",date:s,subject:e.has(o)?o:"all"}}function K(t){return t==="all"?"#/":`#/subject/${t}`}function I(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${y.map(e=>{const a=e.id===t?" is-active":"";return`<button class="tab${e.id==="all"?"":` ${e.id}`}${a}" type="button" data-home-filter="${e.id}">${e.name}</button>`}).join("")}
    </nav>
  `}async function P(t){const e=[...t.days].sort((s,o)=>o.date.localeCompare(s.date)),a=[];for(const s of e)a.push({entry:s,day:await w(s.file)});return a}function N(t,e,a){return`hw-check:${t}:${e}:${a}`}function j(t,e,a){try{return localStorage.getItem(N(t,e,a))==="1"}catch{return!1}}function W(t,e,a,s){try{localStorage.setItem(N(t,e,a),s?"1":"0")}catch{}}async function w(t){if(k.has(t))return k.get(t);const e=await fetch(m(t),{cache:"no-cache"});if(!e.ok)throw new Error(`无法读取 ${t}`);const a=await e.json();return k.set(t,a),a}function Y(t){return t==="ready"?"已录入":"待录入"}function D(t){return String(t).padStart(2,"0")}function F(t,e,a){return`${t}-${D(e+1)}-${D(a)}`}function z(){const t=new Date;return F(t.getFullYear(),t.getMonth(),t.getDate())}function U(t){return t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function J(t){return[...t.days].map(e=>e.date).sort().at(-1)}function V(t){if(!b)return;let e=J(b)||z();t.view==="day"&&b.days.some(o=>o.date===t.date)&&(e=t.date);const[a,s]=e.split("-").map(Number);$={year:a,monthIndex:s-1}}function q(){if(!v||!b||!$)return;const t=E(),e=t.view==="day"?t.date:"",a=z(),s=new Map(b.days.map(r=>[r.date,r])),{year:o,monthIndex:i}=$,d=(new Date(o,i,1).getDay()+6)%7,l=new Date(o,i+1,0).getDate(),c=[];for(let r=0;r<d;r+=1)c.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let r=1;r<=l;r+=1){const u=F(o,i,r),x=s.get(u),f=["cal-day"];if(u===a&&f.push("is-today"),u===e&&f.push("is-viewing"),x){f.push("has-homework");const O=`${u}，有作业`;c.push(`<a class="${f.join(" ")}" href="#/${n(u)}" aria-label="${n(O)}"${u===e?' aria-current="date"':""}>${r}</a>`)}else f.push("is-empty"),c.push(`<span class="${f.join(" ")}" aria-label="${n(u)}，暂无作业">${r}</span>`)}v.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${o}年${i+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${R.map(r=>`<span>${r}</span>`).join("")}
    </div>
    <div class="cal-grid">${c.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function A(t){const e=U(t);(e!==M||!$)&&(V(t),M=e),q()}function _(t){const e=[...t.days].sort((a,s)=>s.date.localeCompare(a.date));h.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${n(t.siteSubtitle)}</p>
    </section>
    ${I("all")}
    <section class="date-list" aria-label="按日期查看">
      ${e.map(a=>{const s=["chinese","math","english"].map(o=>{var c;const i=((c=a.subjects)==null?void 0:c[o])||"empty",d=y.find(r=>r.id===o).name;return`<span class="pill ${o}${i==="empty"?" muted":""}">${d} · ${Y(i)}</span>`}).join("");return`
            <a class="date-card" href="#/${n(a.date)}">
              <div class="date-card-top">
                <h2>${n(a.title)}</h2>
                ${a.badge?`<span class="badge">${n(a.badge)}</span>`:""}
              </div>
              <p>${n(a.summary||"")}</p>
              <div class="subject-pills">${s}</div>
            </a>
          `}).join("")}
    </section>
  `}function G(t,e,a){var o;const s=((o=y.find(i=>i.id===a))==null?void 0:o.name)||"科目";h.innerHTML=`
    <section class="hero">
      <h1>全部${n(s)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${I(a)}
    ${e.map(({entry:i,day:d})=>`
          <section class="day-group">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${n(d.title)}</h2>
                ${i.badge?`<span class="badge">${n(i.badge)}</span>`:""}
              </div>
              <a href="#/${n(d.date)}/${n(a)}">查看当天</a>
            </div>
            ${L(d.subjects[a],d.date)}
          </section>
        `).join("")}
  `}function Q(t){return`
    <ol class="numbered">
      ${t.items.map(e=>`<li>${n(e)}</li>`).join("")}
    </ol>
  `}function X(t){const e=(t.praise||[]).map(s=>`<span class="chip praise">${n(s)}</span>`).join(""),a=(t.review||[]).map(s=>`<span class="chip review">${n(s)}</span>`).join("");return`
    <p class="feedback">${n(t.text)}</p>
    ${e?`<p class="chip-label">全对表扬</p><div class="chip-row">${e}</div>`:""}
    ${a?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${a}</div>`:""}
  `}function Z(t,e,a){const s=t.items.filter(o=>j(e,a,o.id)).length;return`
    <p class="hint">${n(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${s} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map(o=>{const i=j(e,a,o.id);return`
            <li>
              <button
                class="check-row${i?" is-done":""}"
                type="button"
                data-check-date="${n(e)}"
                data-check-subject="${n(a)}"
                data-check-id="${n(o.id)}"
                aria-pressed="${i?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${i?"✓":""}</span>
                <span class="check-text">${n(o.text)}</span>
              </button>
            </li>
          `}).join("")}
    </ul>
  `}function tt(t,e){return`${t}-${e}`}function et(t,e){return t.items.map(a=>{const s=tt(e,a.id);return`
        <article class="media-card" data-player="${n(s)}">
          <h4>${n(a.title)}</h4>
          <p class="media-desc">${n(a.description||"")}</p>
          <div class="player-row">
            <button class="solid-btn" type="button" data-audio-play="${n(s)}">播放</button>
            <button class="ghost-btn" type="button" data-audio-replay="${n(s)}">重播</button>
            <button class="speed-btn" type="button" data-audio-speed="${n(s)}" data-rate="0.75">0.75x</button>
            <button class="speed-btn is-active" type="button" data-audio-speed="${n(s)}" data-rate="1">1x</button>
            <button class="speed-btn" type="button" data-audio-speed="${n(s)}" data-rate="1.25">1.25x</button>
          </div>
          <audio id="audio-${n(s)}" controls preload="metadata" src="${n(m(a.src))}"></audio>
        </article>
      `}).join("")}function at(t){return t.items.map(e=>`
        <article class="media-card">
          <h4>${n(e.title)}</h4>
          <p class="media-desc">${n(e.description||"")}</p>
          <video controls playsinline preload="metadata" src="${n(m(e.src))}"></video>
        </article>
      `).join("")}function st(t){return t.items.map(e=>`
        <div class="file-row">
          <div>
            <strong>${n(e.name)}</strong>
            <p class="media-desc">${n(e.description||"")}</p>
            <p class="media-desc">${n(e.kind||"文件")}</p>
          </div>
          <div class="file-actions">
            <a href="${n(m(e.src))}" target="_blank" rel="noopener">打开</a>
            <a href="${n(m(e.src))}" download="${n(e.name||"attachment")}">下载</a>
          </div>
        </div>
      `).join("")}function nt(t){return t!=null&&t.length?`
    <div class="thumb-wrap">
      ${t.map((e,a)=>`
            <button
              class="thumb-btn"
              type="button"
              data-lightbox-src="${n(m(e.src))}"
              data-lightbox-alt="${n(e.alt||"作业原图")}"
            >
              <img src="${n(m(e.src))}" alt="${n(e.alt||"作业原图")}" />
              <span class="thumb-caption">
                <span>${n(e.caption||"查看原图")}</span>
                <span>点击放大</span>
              </span>
            </button>
          `).join("")}
    </div>
  `:""}function ot(t,e,a){let s="";return t.type==="numbered"?s=Q(t):t.type==="feedback"?s=X(t):t.type==="checklist"?s=Z(t,e,a):t.type==="audio"?s=et(t,e):t.type==="video"?s=at(t):t.type==="files"?s=st(t):t.type==="paragraph"&&(s=`<p>${n(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${n(t.title)}】</h3>
      ${s}
    </section>
  `}function it(t){return`
    <article class="paper">
      <div class="subject-head ${n(t.id)}">
        <h2>${n(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${n(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${n(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function L(t,e){if(!t||t.status==="empty")return it(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const a=t.sourceNote?`<p class="source-note">${n(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${n(t.id)}">
      <div class="subject-head ${n(t.id)}">
        <h2>${n(t.name)}</h2>
      </div>
      ${a}
      ${(t.sections||[]).map(s=>ot(s,e,t.id)).join("")}
      ${nt(t.images)}
    </article>
  `}function rt(t,e){const a=y.map(o=>{const i=o.id===e?" is-active":"";return`<button class="tab${o.id==="all"?"":` ${o.id}`}${i}" type="button" data-tab="${o.id}">${o.name}</button>`}).join(""),s=e==="all"?["chinese","math","english"].map(o=>L(t.subjects[o],t.date)).join(""):L(t.subjects[e],t.date);h.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${n(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${a}</nav>
    ${s}
  `}function ct(t,e){if(p.hidden=!1,p.innerHTML=`
    <div class="lightbox-bar">
      <p>${n(e)}</p>
      <div class="lightbox-actions">
        <button class="ghost-btn" type="button" data-lightbox-zoom>放大</button>
        <button class="ghost-btn" type="button" data-lightbox-close>关闭</button>
      </div>
    </div>
    <div class="lightbox-stage">
      <img src="${n(t)}" alt="${n(e)}" />
    </div>
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const a=p.querySelector(".lightbox-stage"),s=p.querySelector("[data-lightbox-zoom]");a.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function C(){p.hidden=!0,p.innerHTML="",document.body.style.overflow=""}function S(t){return document.getElementById(`audio-${t}`)}function g(t,e){const a=document.querySelector(`[data-audio-play="${t}"]`);a&&(a.textContent=e?"播放中":"播放")}async function H(t,e=!1){const a=S(t);if(a){e&&(a.currentTime=0);try{await a.play(),g(t,!0)}catch{a.controls=!0}}}function dt(){h.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&g(t.target.id.slice(6),!1)},!0),h.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&g(t.target.id.slice(6),!1)},!0),h.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&g(t.target.id.slice(6),!0)},!0),h.addEventListener("click",t=>{const e=t.target.closest("[data-home-filter]");if(e){window.location.hash=K(e.dataset.homeFilter);return}const a=t.target.closest("[data-tab]");if(a){const c=E(),r=a.dataset.tab==="all"?`#/${c.date}`:`#/${c.date}/${a.dataset.tab}`;window.location.hash=r;return}const s=t.target.closest("[data-check-id]");if(s){const c=s.dataset.checkDate,r=s.dataset.checkSubject,u=s.dataset.checkId,x=!j(c,r,u);W(c,r,u,x);const f=window.scrollY;T().then(()=>window.scrollTo(0,f));return}const o=t.target.closest("[data-lightbox-src]");if(o){ct(o.dataset.lightboxSrc,o.dataset.lightboxAlt);return}const i=t.target.closest("[data-audio-play]");if(i){const c=i.dataset.audioPlay,r=S(c);r&&!r.paused?(r.pause(),g(c,!1)):H(c);return}const d=t.target.closest("[data-audio-replay]");if(d){H(d.dataset.audioReplay,!0);return}const l=t.target.closest("[data-audio-speed]");if(l){const c=S(l.dataset.audioSpeed);if(!c)return;c.playbackRate=Number(l.dataset.rate),l.parentElement.querySelectorAll("[data-audio-speed]").forEach(r=>{r.classList.toggle("is-active",r===l)})}}),p.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===p){C();return}const e=t.target.closest("[data-lightbox-zoom]");if(e){const s=p.querySelector(".lightbox-stage").classList.toggle("is-zoomed");e.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!p.hidden&&C()})}async function T(){var e;const t=E();try{if(t.view==="home"){const i=await w("data/days.json");if(b=i,A(t),t.subject==="all"){document.title=i.siteTitle,_(i);return}const d=await P(i),l=((e=y.find(c=>c.id===t.subject))==null?void 0:e.name)||"科目";document.title=`全部${l} · ${i.siteTitle}`,G(i,d,t.subject);return}const a=await w("data/days.json");b=a,A(t);const s=a.days.find(i=>i.date===t.date);if(!s){h.innerHTML=`
        <a class="back-link" href="#/">← 返回日期列表</a>
        <div class="error-box">没有找到 ${n(t.date)} 的作业。</div>
      `;return}const o=await w(s.file);document.title=`${o.title} · ${a.siteTitle}`,rt(o,t.subject)}catch(a){h.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${n(a.message)}</div>`}}dt();v==null||v.addEventListener("click",t=>{const e=t.target.closest("[data-cal-shift]");if(!e||!$)return;const a=new Date($.year,$.monthIndex+Number(e.dataset.calShift),1);$={year:a.getFullYear(),monthIndex:a.getMonth()},q()});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),T()});T();
