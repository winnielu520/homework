(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();const g=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],f=document.getElementById("app"),w=document.getElementById("calendar"),p=document.getElementById("lightbox"),k=new Map,R=["一","二","三","四","五","六","日"];let $=null,m=null,M="";function B(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const e=t.pathname.split("/").pop()||"";t.pathname=e.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function b(t){return new URL(t,B()).href}function s(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function E(){const t=window.location.hash.replace(/^#\/?/,"").trim(),e=new Set(g.map(i=>i.id));if(!t||t==="all")return{view:"home",subject:"all"};const a=t.split("/");if(a[0]==="subject")return{view:"home",subject:e.has(a[1])?a[1]:"all"};const[n,o="all"]=a;return{view:"day",date:n,subject:e.has(o)?o:"all"}}function K(t){return t==="all"?"#/":`#/subject/${t}`}function H(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${g.map(e=>{const a=e.id===t?" is-active":"";return`<button class="tab${e.id==="all"?"":` ${e.id}`}${a}" type="button" data-home-filter="${e.id}">${e.name}</button>`}).join("")}
    </nav>
  `}async function P(t){const e=[...t.days].sort((n,o)=>o.date.localeCompare(n.date)),a=[];for(const n of e)a.push({entry:n,day:await x(n.file)});return a}function I(t,e,a){return`hw-check:${t}:${e}:${a}`}function L(t,e,a){try{return localStorage.getItem(I(t,e,a))==="1"}catch{return!1}}function W(t,e,a,n){try{localStorage.setItem(I(t,e,a),n?"1":"0")}catch{}}async function x(t){if(k.has(t))return k.get(t);const e=await fetch(b(t),{cache:"no-cache"});if(!e.ok)throw new Error(`无法读取 ${t}`);const a=await e.json();return k.set(t,a),a}function Y(t){return t==="ready"?"已录入":t==="demo"?"示例":"待录入"}function D(t){return String(t).padStart(2,"0")}function F(t,e,a){return`${t}-${D(e+1)}-${D(a)}`}function z(){const t=new Date;return F(t.getFullYear(),t.getMonth(),t.getDate())}function U(t){return t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function J(t){return[...t.days].filter(e=>!e.sample).map(e=>e.date).sort().at(-1)}function V(t){if(!$)return;let e=J($)||z();t.view==="day"&&$.days.some(o=>o.date===t.date)&&(e=t.date);const[a,n]=e.split("-").map(Number);m={year:a,monthIndex:n-1}}function q(){if(!w||!$||!m)return;const t=E(),e=t.view==="day"?t.date:"",a=z(),n=new Map($.days.map(r=>[r.date,r])),{year:o,monthIndex:i}=m,c=(new Date(o,i,1).getDay()+6)%7,d=new Date(o,i+1,0).getDate(),l=[];for(let r=0;r<c;r+=1)l.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let r=1;r<=d;r+=1){const u=F(o,i,r),y=n.get(u),h=["cal-day"];if(u===a&&h.push("is-today"),u===e&&h.push("is-viewing"),y){h.push("has-homework"),y.sample&&h.push("is-sample");const O=y.sample?`${u}，示例`:`${u}，有作业`;l.push(`<a class="${h.join(" ")}" href="#/${s(u)}" aria-label="${s(O)}"${u===e?' aria-current="date"':""}>${r}</a>`)}else h.push("is-empty"),l.push(`<span class="${h.join(" ")}" aria-label="${s(u)}，暂无作业">${r}</span>`)}w.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${o}年${i+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${R.map(r=>`<span>${r}</span>`).join("")}
    </div>
    <div class="cal-grid">${l.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot sample"></i>示例</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function C(t){const e=U(t);(e!==M||!m)&&(V(t),M=e),q()}function _(t){const e=[...t.days].sort((a,n)=>n.date.localeCompare(a.date));f.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${s(t.siteSubtitle)}</p>
    </section>
    ${H("all")}
    <section class="date-list" aria-label="按日期查看">
      ${e.map(a=>{const n=["chinese","math","english"].map(i=>{var r;const c=((r=a.subjects)==null?void 0:r[i])||"empty",d=g.find(u=>u.id===i).name;return`<span class="pill ${i}${c==="empty"?" muted":""}">${d} · ${Y(c)}</span>`}).join(""),o=a.sample||a.badge==="示例"?"badge sample":"badge";return`
            <a class="date-card" href="#/${s(a.date)}">
              <div class="date-card-top">
                <h2>${s(a.title)}</h2>
                ${a.badge?`<span class="${o}">${s(a.badge)}</span>`:""}
              </div>
              <p>${s(a.summary||"")}</p>
              <div class="subject-pills">${n}</div>
            </a>
          `}).join("")}
    </section>
  `}function G(t,e,a){var o;const n=((o=g.find(i=>i.id===a))==null?void 0:o.name)||"科目";f.innerHTML=`
    <section class="hero">
      <h1>全部${s(n)}作业</h1>
      <p>按日期从新到旧排列。标有「示例」的内容不是真实作业。</p>
    </section>
    ${H(a)}
    ${e.map(({entry:i,day:c})=>{const d=i.sample||c.sample?"badge sample":"badge";return`
          <section class="day-group">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${s(c.title)}</h2>
                ${i.badge?`<span class="${d}">${s(i.badge)}</span>`:""}
              </div>
              <a href="#/${s(c.date)}/${s(a)}">查看当天</a>
            </div>
            ${c.sampleNote?`<p class="source-note">${s(c.sampleNote)}</p>`:""}
            ${j(c.subjects[a],c.date)}
          </section>
        `}).join("")}
  `}function Q(t){return`
    <ol class="numbered">
      ${t.items.map(e=>`<li>${s(e)}</li>`).join("")}
    </ol>
  `}function X(t){const e=(t.praise||[]).map(n=>`<span class="chip praise">${s(n)}</span>`).join(""),a=(t.review||[]).map(n=>`<span class="chip review">${s(n)}</span>`).join("");return`
    <p class="feedback">${s(t.text)}</p>
    ${e?`<p class="chip-label">全对表扬</p><div class="chip-row">${e}</div>`:""}
    ${a?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${a}</div>`:""}
  `}function Z(t,e,a){const n=t.items.filter(o=>L(e,a,o.id)).length;return`
    <p class="hint">${s(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${n} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map(o=>{const i=L(e,a,o.id);return`
            <li>
              <button
                class="check-row${i?" is-done":""}"
                type="button"
                data-check-date="${s(e)}"
                data-check-subject="${s(a)}"
                data-check-id="${s(o.id)}"
                aria-pressed="${i?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${i?"✓":""}</span>
                <span class="check-text">${s(o.text)}</span>
              </button>
            </li>
          `}).join("")}
    </ul>
  `}function tt(t,e){return`${t}-${e}`}function et(t,e){return t.items.map(a=>{const n=tt(e,a.id);return`
        <article class="media-card" data-player="${s(n)}">
          <h4>${s(a.title)}</h4>
          <p class="media-desc">${s(a.description||"")}</p>
          <div class="player-row">
            <button class="solid-btn" type="button" data-audio-play="${s(n)}">播放</button>
            <button class="ghost-btn" type="button" data-audio-replay="${s(n)}">重播</button>
            <button class="speed-btn" type="button" data-audio-speed="${s(n)}" data-rate="0.75">0.75x</button>
            <button class="speed-btn is-active" type="button" data-audio-speed="${s(n)}" data-rate="1">1x</button>
            <button class="speed-btn" type="button" data-audio-speed="${s(n)}" data-rate="1.25">1.25x</button>
          </div>
          <audio id="audio-${s(n)}" controls preload="metadata" src="${s(b(a.src))}"></audio>
        </article>
      `}).join("")}function at(t){return t.items.map(e=>`
        <article class="media-card">
          <h4>${s(e.title)}</h4>
          <p class="media-desc">${s(e.description||"")}</p>
          <video controls playsinline preload="metadata" src="${s(b(e.src))}"></video>
        </article>
      `).join("")}function st(t){return t.items.map(e=>`
        <div class="file-row">
          <div>
            <strong>${s(e.name)}</strong>
            <p class="media-desc">${s(e.description||"")}</p>
            <p class="media-desc">${s(e.kind||"文件")}</p>
          </div>
          <div class="file-actions">
            <a href="${s(b(e.src))}" target="_blank" rel="noopener">打开</a>
            <a href="${s(b(e.src))}" download="${s(e.name||"attachment")}">下载</a>
          </div>
        </div>
      `).join("")}function nt(t){return t!=null&&t.length?`
    <div class="thumb-wrap">
      ${t.map((e,a)=>`
            <button
              class="thumb-btn"
              type="button"
              data-lightbox-src="${s(b(e.src))}"
              data-lightbox-alt="${s(e.alt||"作业原图")}"
            >
              <img src="${s(b(e.src))}" alt="${s(e.alt||"作业原图")}" />
              <span class="thumb-caption">
                <span>${s(e.caption||"查看原图")}</span>
                <span>点击放大</span>
              </span>
            </button>
          `).join("")}
    </div>
  `:""}function ot(t,e,a){let n="";return t.type==="numbered"?n=Q(t):t.type==="feedback"?n=X(t):t.type==="checklist"?n=Z(t,e,a):t.type==="audio"?n=et(t,e):t.type==="video"?n=at(t):t.type==="files"?n=st(t):t.type==="paragraph"&&(n=`<p>${s(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${s(t.title)}】</h3>
      ${n}
    </section>
  `}function it(t){return`
    <article class="paper">
      <div class="subject-head ${s(t.id)}">
        <h2>${s(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${s(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${s(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function j(t,e){if(!t||t.status==="empty")return it(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const a=t.demo?`<p class="demo-banner">${s(t.demoLabel||"示例样式")}</p>
       <p class="source-note">${s(t.demoNote||"")}</p>`:t.sourceNote?`<p class="source-note">${s(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${s(t.id)}">
      <div class="subject-head ${s(t.id)}">
        <h2>${s(t.name)}</h2>
      </div>
      ${a}
      ${(t.sections||[]).map(n=>ot(n,e,t.id)).join("")}
      ${nt(t.images)}
    </article>
  `}function rt(t,e){const a=g.map(o=>{const i=o.id===e?" is-active":"";return`<button class="tab${o.id==="all"?"":` ${o.id}`}${i}" type="button" data-tab="${o.id}">${o.name}</button>`}).join(""),n=e==="all"?["chinese","math","english"].map(o=>j(t.subjects[o],t.date)).join(""):j(t.subjects[e],t.date);f.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${s(t.title)}</h1>
      <p class="lead">${t.sample?s(t.sampleNote||"这一天是示例，不是真实作业。"):"点选科目查看当天内容。周末任务可以在手机上直接勾选。"}</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${a}</nav>
    ${n}
  `}function ct(t,e){if(p.hidden=!1,p.innerHTML=`
    <div class="lightbox-bar">
      <p>${s(e)}</p>
      <div class="lightbox-actions">
        <button class="ghost-btn" type="button" data-lightbox-zoom>放大</button>
        <button class="ghost-btn" type="button" data-lightbox-close>关闭</button>
      </div>
    </div>
    <div class="lightbox-stage">
      <img src="${s(t)}" alt="${s(e)}" />
    </div>
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const a=p.querySelector(".lightbox-stage"),n=p.querySelector("[data-lightbox-zoom]");a.classList.add("is-zoomed"),n&&(n.textContent="缩小")}}function N(){p.hidden=!0,p.innerHTML="",document.body.style.overflow=""}function S(t){return document.getElementById(`audio-${t}`)}function v(t,e){const a=document.querySelector(`[data-audio-play="${t}"]`);a&&(a.textContent=e?"播放中":"播放")}async function A(t,e=!1){const a=S(t);if(a){e&&(a.currentTime=0);try{await a.play(),v(t,!0)}catch{a.controls=!0}}}function lt(){f.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&v(t.target.id.slice(6),!1)},!0),f.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&v(t.target.id.slice(6),!1)},!0),f.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&v(t.target.id.slice(6),!0)},!0),f.addEventListener("click",t=>{const e=t.target.closest("[data-home-filter]");if(e){window.location.hash=K(e.dataset.homeFilter);return}const a=t.target.closest("[data-tab]");if(a){const l=E(),r=a.dataset.tab==="all"?`#/${l.date}`:`#/${l.date}/${a.dataset.tab}`;window.location.hash=r;return}const n=t.target.closest("[data-check-id]");if(n){const l=n.dataset.checkDate,r=n.dataset.checkSubject,u=n.dataset.checkId,y=!L(l,r,u);W(l,r,u,y);const h=window.scrollY;T().then(()=>window.scrollTo(0,h));return}const o=t.target.closest("[data-lightbox-src]");if(o){ct(o.dataset.lightboxSrc,o.dataset.lightboxAlt);return}const i=t.target.closest("[data-audio-play]");if(i){const l=i.dataset.audioPlay,r=S(l);r&&!r.paused?(r.pause(),v(l,!1)):A(l);return}const c=t.target.closest("[data-audio-replay]");if(c){A(c.dataset.audioReplay,!0);return}const d=t.target.closest("[data-audio-speed]");if(d){const l=S(d.dataset.audioSpeed);if(!l)return;l.playbackRate=Number(d.dataset.rate),d.parentElement.querySelectorAll("[data-audio-speed]").forEach(r=>{r.classList.toggle("is-active",r===d)})}}),p.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===p){N();return}const e=t.target.closest("[data-lightbox-zoom]");if(e){const n=p.querySelector(".lightbox-stage").classList.toggle("is-zoomed");e.textContent=n?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!p.hidden&&N()})}async function T(){var e;const t=E();try{if(t.view==="home"){const i=await x("data/days.json");if($=i,C(t),t.subject==="all"){document.title=i.siteTitle,_(i);return}const c=await P(i),d=((e=g.find(l=>l.id===t.subject))==null?void 0:e.name)||"科目";document.title=`全部${d} · ${i.siteTitle}`,G(i,c,t.subject);return}const a=await x("data/days.json");$=a,C(t);const n=a.days.find(i=>i.date===t.date);if(!n){f.innerHTML=`
        <a class="back-link" href="#/">← 返回日期列表</a>
        <div class="error-box">没有找到 ${s(t.date)} 的作业。</div>
      `;return}const o=await x(n.file);document.title=`${o.title} · ${a.siteTitle}`,rt(o,t.subject)}catch(a){f.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${s(a.message)}</div>`}}lt();w==null||w.addEventListener("click",t=>{const e=t.target.closest("[data-cal-shift]");if(!e||!m)return;const a=new Date(m.year,m.monthIndex+Number(e.dataset.calShift),1);m={year:a.getFullYear(),monthIndex:a.getMonth()},q()});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),T()});T();
