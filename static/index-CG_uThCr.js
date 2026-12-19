(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();const f=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],p=document.getElementById("app"),u=document.getElementById("lightbox"),g=new Map;function N(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const e=t.pathname.split("/").pop()||"";t.pathname=e.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function h(t){return new URL(t,N()).href}function s(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(){const t=window.location.hash.replace(/^#\/?/,"").trim(),e=new Set(f.map(i=>i.id));if(!t||t==="all")return{view:"home",subject:"all"};const a=t.split("/");if(a[0]==="subject")return{view:"home",subject:e.has(a[1])?a[1]:"all"};const[n,o="all"]=a;return{view:"day",date:n,subject:e.has(o)?o:"all"}}function A(t){return t==="all"?"#/":`#/subject/${t}`}function E(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${f.map(e=>{const a=e.id===t?" is-active":"";return`<button class="tab${e.id==="all"?"":` ${e.id}`}${a}" type="button" data-home-filter="${e.id}">${e.name}</button>`}).join("")}
    </nav>
  `}async function H(t){const e=[...t.days].sort((n,o)=>o.date.localeCompare(n.date)),a=[];for(const n of e)a.push({entry:n,day:await b(n.file)});return a}function S(t,e,a){return`hw-check:${t}:${e}:${a}`}function y(t,e,a){try{return localStorage.getItem(S(t,e,a))==="1"}catch{return!1}}function C(t,e,a,n){try{localStorage.setItem(S(t,e,a),n?"1":"0")}catch{}}async function b(t){if(g.has(t))return g.get(t);const e=await fetch(h(t),{cache:"no-cache"});if(!e.ok)throw new Error(`无法读取 ${t}`);const a=await e.json();return g.set(t,a),a}function z(t){return t==="ready"?"已录入":t==="demo"?"示例":"待录入"}function q(t){const e=[...t.days].sort((a,n)=>n.date.localeCompare(a.date));p.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${s(t.siteSubtitle)}</p>
    </section>
    ${E("all")}
    <section class="date-list" aria-label="按日期查看">
      ${e.map(a=>{const n=["chinese","math","english"].map(i=>{var l;const r=((l=a.subjects)==null?void 0:l[i])||"empty",d=f.find($=>$.id===i).name;return`<span class="pill ${i}${r==="empty"?" muted":""}">${d} · ${z(r)}</span>`}).join(""),o=a.sample||a.badge==="示例"?"badge sample":"badge";return`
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
  `}function F(t,e,a){var o;const n=((o=f.find(i=>i.id===a))==null?void 0:o.name)||"科目";p.innerHTML=`
    <section class="hero">
      <h1>全部${s(n)}作业</h1>
      <p>按日期从新到旧排列。标有「示例」的内容不是真实作业。</p>
    </section>
    ${E(a)}
    ${e.map(({entry:i,day:r})=>{const d=i.sample||r.sample?"badge sample":"badge";return`
          <section class="day-group">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${s(r.title)}</h2>
                ${i.badge?`<span class="${d}">${s(i.badge)}</span>`:""}
              </div>
              <a href="#/${s(r.date)}/${s(a)}">查看当天</a>
            </div>
            ${r.sampleNote?`<p class="source-note">${s(r.sampleNote)}</p>`:""}
            ${v(r.subjects[a],r.date)}
          </section>
        `}).join("")}
  `}function O(t){return`
    <ol class="numbered">
      ${t.items.map(e=>`<li>${s(e)}</li>`).join("")}
    </ol>
  `}function P(t){const e=(t.praise||[]).map(n=>`<span class="chip praise">${s(n)}</span>`).join(""),a=(t.review||[]).map(n=>`<span class="chip review">${s(n)}</span>`).join("");return`
    <p class="feedback">${s(t.text)}</p>
    ${e?`<p class="chip-label">全对表扬</p><div class="chip-row">${e}</div>`:""}
    ${a?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${a}</div>`:""}
  `}function B(t,e,a){const n=t.items.filter(o=>y(e,a,o.id)).length;return`
    <p class="hint">${s(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${n} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map(o=>{const i=y(e,a,o.id);return`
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
  `}function D(t,e){return`${t}-${e}`}function R(t,e){return t.items.map(a=>{const n=D(e,a.id);return`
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
          <audio id="audio-${s(n)}" controls preload="metadata" src="${s(h(a.src))}"></audio>
        </article>
      `}).join("")}function U(t){return t.items.map(e=>`
        <article class="media-card">
          <h4>${s(e.title)}</h4>
          <p class="media-desc">${s(e.description||"")}</p>
          <video controls playsinline preload="metadata" src="${s(h(e.src))}"></video>
        </article>
      `).join("")}function W(t){return t.items.map(e=>`
        <div class="file-row">
          <div>
            <strong>${s(e.name)}</strong>
            <p class="media-desc">${s(e.description||"")}</p>
            <p class="media-desc">${s(e.kind||"文件")}</p>
          </div>
          <div class="file-actions">
            <a href="${s(h(e.src))}" target="_blank" rel="noopener">打开</a>
            <a href="${s(h(e.src))}" download="${s(e.name||"attachment")}">下载</a>
          </div>
        </div>
      `).join("")}function I(t){return t!=null&&t.length?`
    <div class="thumb-wrap">
      ${t.map((e,a)=>`
            <button
              class="thumb-btn"
              type="button"
              data-lightbox-src="${s(h(e.src))}"
              data-lightbox-alt="${s(e.alt||"作业原图")}"
            >
              <img src="${s(h(e.src))}" alt="${s(e.alt||"作业原图")}" />
              <span class="thumb-caption">
                <span>${s(e.caption||"查看原图")}</span>
                <span>点击放大</span>
              </span>
            </button>
          `).join("")}
    </div>
  `:""}function K(t,e,a){let n="";return t.type==="numbered"?n=O(t):t.type==="feedback"?n=P(t):t.type==="checklist"?n=B(t,e,a):t.type==="audio"?n=R(t,e):t.type==="video"?n=U(t):t.type==="files"?n=W(t):t.type==="paragraph"&&(n=`<p>${s(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${s(t.title)}】</h3>
      ${n}
    </section>
  `}function J(t){return`
    <article class="paper">
      <div class="subject-head ${s(t.id)}">
        <h2>${s(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${s(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${s(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function v(t,e){if(!t||t.status==="empty")return J(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const a=t.demo?`<p class="demo-banner">${s(t.demoLabel||"示例样式")}</p>
       <p class="source-note">${s(t.demoNote||"")}</p>`:t.sourceNote?`<p class="source-note">${s(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${s(t.id)}">
      <div class="subject-head ${s(t.id)}">
        <h2>${s(t.name)}</h2>
      </div>
      ${a}
      ${(t.sections||[]).map(n=>K(n,e,t.id)).join("")}
      ${I(t.images)}
    </article>
  `}function Y(t,e){const a=f.map(o=>{const i=o.id===e?" is-active":"";return`<button class="tab${o.id==="all"?"":` ${o.id}`}${i}" type="button" data-tab="${o.id}">${o.name}</button>`}).join(""),n=e==="all"?["chinese","math","english"].map(o=>v(t.subjects[o],t.date)).join(""):v(t.subjects[e],t.date);p.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${s(t.title)}</h1>
      <p class="lead">${t.sample?s(t.sampleNote||"这一天是示例，不是真实作业。"):"点选科目查看当天内容。周末任务可以在手机上直接勾选。"}</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${a}</nav>
    ${n}
  `}function V(t,e){if(u.hidden=!1,u.innerHTML=`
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
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const a=u.querySelector(".lightbox-stage"),n=u.querySelector("[data-lightbox-zoom]");a.classList.add("is-zoomed"),n&&(n.textContent="缩小")}}function L(){u.hidden=!0,u.innerHTML="",document.body.style.overflow=""}function w(t){return document.getElementById(`audio-${t}`)}function m(t,e){const a=document.querySelector(`[data-audio-play="${t}"]`);a&&(a.textContent=e?"播放中":"播放")}async function k(t,e=!1){const a=w(t);if(a){e&&(a.currentTime=0);try{await a.play(),m(t,!0)}catch{a.controls=!0}}}function _(){p.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&m(t.target.id.slice(6),!1)},!0),p.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&m(t.target.id.slice(6),!1)},!0),p.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&m(t.target.id.slice(6),!0)},!0),p.addEventListener("click",t=>{const e=t.target.closest("[data-home-filter]");if(e){window.location.hash=A(e.dataset.homeFilter);return}const a=t.target.closest("[data-tab]");if(a){const c=j(),l=a.dataset.tab==="all"?`#/${c.date}`:`#/${c.date}/${a.dataset.tab}`;window.location.hash=l;return}const n=t.target.closest("[data-check-id]");if(n){const c=n.dataset.checkDate,l=n.dataset.checkSubject,$=n.dataset.checkId,T=!y(c,l,$);C(c,l,$,T);const M=window.scrollY;x().then(()=>window.scrollTo(0,M));return}const o=t.target.closest("[data-lightbox-src]");if(o){V(o.dataset.lightboxSrc,o.dataset.lightboxAlt);return}const i=t.target.closest("[data-audio-play]");if(i){const c=i.dataset.audioPlay,l=w(c);l&&!l.paused?(l.pause(),m(c,!1)):k(c);return}const r=t.target.closest("[data-audio-replay]");if(r){k(r.dataset.audioReplay,!0);return}const d=t.target.closest("[data-audio-speed]");if(d){const c=w(d.dataset.audioSpeed);if(!c)return;c.playbackRate=Number(d.dataset.rate),d.parentElement.querySelectorAll("[data-audio-speed]").forEach(l=>{l.classList.toggle("is-active",l===d)})}}),u.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===u){L();return}const e=t.target.closest("[data-lightbox-zoom]");if(e){const n=u.querySelector(".lightbox-stage").classList.toggle("is-zoomed");e.textContent=n?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!u.hidden&&L()})}async function x(){var e;const t=j();try{if(t.view==="home"){const i=await b("data/days.json");if(t.subject==="all"){document.title=i.siteTitle,q(i);return}const r=await H(i),d=((e=f.find(c=>c.id===t.subject))==null?void 0:e.name)||"科目";document.title=`全部${d} · ${i.siteTitle}`,F(i,r,t.subject);return}const a=await b("data/days.json"),n=a.days.find(i=>i.date===t.date);if(!n){p.innerHTML=`
        <a class="back-link" href="#/">← 返回日期列表</a>
        <div class="error-box">没有找到 ${s(t.date)} 的作业。</div>
      `;return}const o=await b(n.file);document.title=`${o.title} · ${a.siteTitle}`,Y(o,t.subject)}catch(a){p.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${s(a.message)}</div>`}}_();window.addEventListener("hashchange",()=>{window.scrollTo(0,0),x()});x();
