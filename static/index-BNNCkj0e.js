(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const c of n)if(c.type==="childList")for(const l of c.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function e(n){const c={};return n.integrity&&(c.integrity=n.integrity),n.referrerPolicy&&(c.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?c.credentials="include":n.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(n){if(n.ep)return;n.ep=!0;const c=e(n);fetch(n.href,c)}})();const E=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],g=document.getElementById("app"),D=document.getElementById("calendar"),y=document.getElementById("lightbox"),q=new Map,ot=["一","二","三","四","五","六","日"];let b=null,w=null,U="",x=!1,L="",B=0,C=!1;const k=new Set;function it(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function v(t){return new URL(t,it()).href}function o(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(E.map(c=>c.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};if(e[0]==="school-song")return{view:"school-song"};const[s,n="all"]=e;return{view:"day",date:s,subject:a.has(n)?n:"all"}}function rt(t){return t==="all"?"#/":`#/subject/${t}`}function N(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${E.map(a=>{const e=a.id===t?" is-active":"";return`<button class="tab${a.id==="all"?"":` ${a.id}`}${e}" type="button" data-home-filter="${a.id}">${a.name}</button>`}).join("")}
    </nav>
  `}function ct(){return`
    <form class="search-bar" id="search-bar" role="search">
      <label class="search-label" for="site-search">查找全部作业</label>
      <div class="search-row">
        <input
          id="site-search"
          type="search"
          enterkeyhint="search"
          autocomplete="off"
          placeholder="输入关键字，查找语文、数学、英语"
          value="${o(L)}"
        />
        <button class="ghost-btn" type="button" id="site-search-clear">清除</button>
      </div>
    </form>
  `}function M(t){const a=document.getElementById("search-slot");if(a){if(!t){a.innerHTML="";return}a.innerHTML=ct(),lt()}}function lt(){const t=document.getElementById("search-bar"),a=document.getElementById("site-search"),e=document.getElementById("site-search-clear");t==null||t.addEventListener("submit",s=>{s.preventDefault(),R((a==null?void 0:a.value)||"")}),a==null||a.addEventListener("input",()=>{B=a.selectionStart??a.value.length,C=!0,R(a.value)}),e==null||e.addEventListener("click",()=>{B=0,C=!0,R("")})}function dt(){if(!C)return;C=!1;const t=document.getElementById("site-search");if(!t)return;t.focus();const a=Math.min(B,t.value.length);t.setSelectionRange(a,a)}function S(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function Y(t){const a=t.filter(s=>S(s.date)).sort((s,n)=>n.date.localeCompare(s.date)),e=t.filter(s=>!S(s.date));return[...a,...e]}async function ut(t,a){const e=Y(t.days).filter(n=>{var c;return!a||a==="all"||S(n.date)?!0:(((c=n.subjects)==null?void 0:c[a])||"empty")!=="empty"}),s=[];for(const n of e)s.push({entry:n,day:await $(n.file)});return s}function Z(t,a,e){return`hw-check:${t}:${a}:${e}`}function O(t,a,e){try{return localStorage.getItem(Z(t,a,e))==="1"}catch{return!1}}function pt(t,a,e,s){try{localStorage.setItem(Z(t,a,e),s?"1":"0")}catch{}}async function $(t){if(q.has(t))return q.get(t);const a=await fetch(v(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return q.set(t,e),e}function ht(t){return t==="ready"?"已录入":"待录入"}function _(t){return String(t).padStart(2,"0")}function tt(t,a,e){return`${t}-${_(a+1)}-${_(e)}`}function et(){const t=new Date;return tt(t.getFullYear(),t.getMonth(),t.getDate())}function ft(t){return t.view==="school-song"?"school-song":t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function gt(t){return[...t.days].map(a=>a.date).filter(a=>S(a)).sort().at(-1)}function mt(t){if(!b)return;let a=gt(b)||et();t.view==="day"&&S(t.date)&&b.days.some(n=>n.date===t.date)&&(a=t.date);const[e,s]=a.split("-").map(Number);w={year:e,monthIndex:s-1}}function T(t){x=!!t;const a=document.getElementById("calendar-panel"),e=document.getElementById("calendar-backdrop"),s=document.getElementById("calendar-toggle");a&&(a.hidden=!x),e&&(e.hidden=!x),s&&s.setAttribute("aria-expanded",x?"true":"false"),document.body.classList.toggle("calendar-open",x)}function at(){if(!D||!b||!w)return;const t=j(),a=t.view==="day"?t.date:"",e=et(),s=new Map(b.days.filter(i=>S(i.date)).map(i=>[i.date,i])),{year:n,monthIndex:c}=w,l=(new Date(n,c,1).getDay()+6)%7,d=new Date(n,c+1,0).getDate(),u=[];for(let i=0;i<l;i+=1)u.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let i=1;i<=d;i+=1){const r=tt(n,c,i),p=s.get(r),f=["cal-day"];if(r===e&&f.push("is-today"),r===a&&f.push("is-viewing"),p){f.push("has-homework");const m=`${r}，有作业`;u.push(`<a class="${f.join(" ")}" href="#/${o(r)}" aria-label="${o(m)}"${r===a?' aria-current="date"':""}>${i}</a>`)}else f.push("is-empty"),u.push(`<span class="${f.join(" ")}" aria-label="${o(r)}，暂无作业">${i}</span>`)}D.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${n}年${c+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${ot.map(i=>`<span>${i}</span>`).join("")}
    </div>
    <div class="cal-grid">${u.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function H(t){const a=ft(t);(a!==U||!w)&&(mt(t),U=a),at()}function bt(){return`
    <a class="school-song-entry" href="#/school-song">
      <div>
        <h2>英语校歌</h2>
        <p>《Freeze Dance Song》</p>
      </div>
      <span>打开</span>
    </a>
  `}function $t(t){const a="school-song-freeze",e=String(t.lyrics||"");return`
    <section class="school-song" id="school-song" aria-label="英语校歌">
      <div class="school-song-layout">
        <div class="school-song-audio">
          <article class="media-card" data-player="${a}">
            <h4>${o(t.audioTitle||"《Freeze Dance Song》")}</h4>
            <div class="player-row">
              <button class="solid-btn" type="button" data-audio-play="${a}">播放</button>
              <button class="ghost-btn" type="button" data-audio-replay="${a}">重播</button>
              <button class="speed-btn" type="button" data-audio-speed="${a}" data-rate="0.75">0.75x</button>
              <button class="speed-btn is-active" type="button" data-audio-speed="${a}" data-rate="1">1x</button>
              <button class="speed-btn" type="button" data-audio-speed="${a}" data-rate="1.25">1.25x</button>
            </div>
            <audio id="audio-${a}" controls preload="metadata" src="${o(v(t.src))}"></audio>
          </article>
        </div>
        <div class="school-song-lyrics">
          <pre class="lyrics-text">${o(e)}</pre>
        </div>
      </div>
    </section>
  `}function yt(t){g.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="hero">
      <h1>英语校歌</h1>
      <p>《Freeze Dance Song》</p>
    </section>
    ${$t(t)}
  `}function vt(t){const a=Y(t.days);g.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${o(t.siteSubtitle)}</p>
    </section>
    ${N("all")}
    <section class="date-list" aria-label="按日期查看">
      ${a.map(e=>{const s=["chinese","math","english"].map(n=>{var u;const c=((u=e.subjects)==null?void 0:u[n])||"empty",l=E.find(i=>i.id===n).name;return`<span class="pill ${n}${c==="empty"?" muted":""}">${l} · ${ht(c)}</span>`}).join("");return`
            <a class="date-card" href="#/${o(e.date)}">
              <div class="date-card-top">
                <h2>${o(e.title)}</h2>
                ${e.badge?`<span class="badge">${o(e.badge)}</span>`:""}
              </div>
              <p>${o(e.summary||"")}</p>
              <div class="subject-pills">${s}</div>
            </a>
          `}).join("")}
    </section>
  `}function wt(t,a){var e;return(((e=t.subjects)==null?void 0:e[a])||"empty")==="ready"}function I(t,a){return`${t}:${a}`}function z(t,a){if(!t)return;const e=t.querySelector(".day-group-body"),s=t.querySelector("[data-toggle-day]");t.classList.toggle("is-open",a),e&&(e.hidden=!a),s&&(s.setAttribute("aria-expanded",a?"true":"false"),s.textContent=a?"收起":"展开")}function xt(t,a,e){var n;const s=((n=E.find(c=>c.id===e))==null?void 0:n.name)||"科目";g.innerHTML=`
    <section class="hero">
      <h1>全部${o(s)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${N(e)}
    ${e==="english"?bt():""}
    <div class="subject-fold-actions">
      <button class="ghost-btn" type="button" data-expand-all>全部展开</button>
      <button class="ghost-btn" type="button" data-collapse-all>全部收起</button>
    </div>
    ${a.map(({entry:c,day:l})=>{const d=wt(c,e),u=d&&k.has(I(e,l.date));return`
          <section class="day-group${u?" is-open":""}" data-day-group="${o(l.date)}">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${o(l.title)}</h2>
                ${c.badge?`<span class="badge">${o(c.badge)}</span>`:""}
                <span class="day-homework-flag ${d?"has-homework":"no-homework"}">${d?"有作业":"没作业"}</span>
              </div>
              <div class="day-group-actions">
                ${d?`<button class="ghost-btn day-fold-btn" type="button" data-toggle-day="${o(l.date)}" aria-expanded="${u?"true":"false"}">${u?"收起":"展开"}</button>`:""}
                <a href="#/${o(l.date)}/${o(e)}">查看当天</a>
              </div>
            </div>
            ${d?`<div class="day-group-body"${u?"":" hidden"}>${P(l.subjects[e],l.date)}</div>`:""}
          </section>
        `}).join("")}
  `}function kt(t){return`
    <ol class="numbered">
      ${t.items.map(a=>`<li>${o(a)}</li>`).join("")}
    </ol>
  `}function jt(t){return(Array.isArray(t.runs)?t.runs:[{text:t.text||""}]).map(e=>`<span class="feedback-run${e.color==="red"||e.color==="black"?` is-${e.color}`:""}">${o(e.text||"")}</span>`).join("")}function St(t){const a=(t.praise||[]).map(n=>`<span class="chip praise">${o(n)}</span>`).join(""),e=(t.review||[]).map(n=>`<span class="chip review">${o(n)}</span>`).join("");return`
    ${Array.isArray(t.paragraphs)?t.paragraphs.map(n=>`<p class="feedback-line">${jt(n)}</p>`).join(""):`<p class="feedback">${o(t.text)}</p>`}
    ${a?`<p class="chip-label">全对表扬</p><div class="chip-row">${a}</div>`:""}
    ${e?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${e}</div>`:""}
  `}function Et(t){if(Array.isArray(t.runs)&&t.runs.length)return t.runs.map(s=>`<span class="feedback-run${s.color==="red"||s.color==="black"?` is-${s.color}`:""}">${o(s.text||"")}</span>`).join("");const a=t.text||"",e=t.highlight||"";return e&&a.startsWith(e)?`<mark class="task-highlight">${o(e)}</mark>${o(a.slice(e.length))}`:o(a)}function Lt(t){return`
    <div class="notice-lines">
      ${(t.blocks||[]).map(a=>a.type==="images"?`
              <div class="handwriting-row">
                ${(a.images||[]).map(s=>`<img src="${o(v(s.src))}" alt="${o(s.alt||"")}">`).join("")}
              </div>
            `:`<p class="${a.type==="heading"?"notice-heading":"notice-line"}">${o(a.text||"")}</p>`).join("")}
    </div>
  `}function Tt(t,a,e){const s=t.items.filter(n=>O(a,e,n.id)).length;return`
    <p class="hint">${o(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${s} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map((n,c)=>{var d;const l=O(a,e,n.id);return`
            <li>
              <button
                class="check-row${l?" is-done":""}"
                type="button"
                data-check-date="${o(a)}"
                data-check-subject="${o(e)}"
                data-check-id="${o(n.id)}"
                aria-pressed="${l?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${l?"✓":""}</span>
                <span class="check-num">${c+1}.</span>
                <span class="check-text">${Et(n)}</span>
              </button>
              ${(d=n.image)!=null&&d.src?`<div class="check-item-image">${st([n.image])}</div>`:""}
            </li>
          `}).join("")}
    </ul>
  `}function At(t,a){return`${t}-${a}`}function Dt(t,a){return t.items.map(e=>{const s=At(a,e.id);return`
        <article class="media-card" data-player="${o(s)}">
          <h4>${o(e.title)}</h4>
          <p class="media-desc">${o(e.description||"")}</p>
          <div class="player-row">
            <button class="solid-btn" type="button" data-audio-play="${o(s)}">播放</button>
            <button class="ghost-btn" type="button" data-audio-replay="${o(s)}">重播</button>
            <button class="speed-btn" type="button" data-audio-speed="${o(s)}" data-rate="0.75">0.75x</button>
            <button class="speed-btn is-active" type="button" data-audio-speed="${o(s)}" data-rate="1">1x</button>
            <button class="speed-btn" type="button" data-audio-speed="${o(s)}" data-rate="1.25">1.25x</button>
          </div>
          <audio id="audio-${o(s)}" controls preload="metadata" src="${o(v(e.src))}"></audio>
        </article>
      `}).join("")}function Mt(t){return t.items.map(a=>`
        <article class="media-card">
          <h4>${o(a.title)}</h4>
          <p class="media-desc">${o(a.description||"")}</p>
          <video controls playsinline preload="metadata" src="${o(v(a.src))}"></video>
        </article>
      `).join("")}function Ht(t){return t.items.map(a=>`
        <div class="file-row">
          <div>
            <strong>${o(a.name)}</strong>
            <p class="media-desc">${o(a.description||"")}</p>
            <p class="media-desc">${o(a.kind||"文件")}</p>
          </div>
          <div class="file-actions">
            <a href="${o(v(a.src))}" target="_blank" rel="noopener">打开</a>
            <a href="${o(v(a.src))}" download="${o(a.name||"attachment")}">下载</a>
          </div>
        </div>
      `).join("")}function st(t){return t!=null&&t.length?`
    <div class="thumb-wrap">
      ${t.map((a,e)=>`
            <button
              class="thumb-btn"
              type="button"
              data-lightbox-src="${o(v(a.src))}"
              data-lightbox-alt="${o(a.alt||"作业原图")}"
            >
              <img src="${o(v(a.src))}" alt="${o(a.alt||"作业原图")}" />
              <span class="thumb-caption">
                <span>${o(a.caption||"查看原图")}</span>
                <span>点击放大</span>
              </span>
            </button>
          `).join("")}
    </div>
  `:""}const It=new Set(["body","quote","ask","advice"]);function Bt(t){let a=o((t==null?void 0:t.text)||"");return t!=null&&t.underline&&(a=`<u>${a}</u>`),t!=null&&t.bold&&(a=`<strong>${a}</strong>`),(t==null?void 0:t.color)==="red"&&(a=`<span class="feedback-run is-red">${a}</span>`),a}function Ct(t){const a=Array.isArray(t.blocks)?t.blocks:[];return a.length?`
    <div class="rich-text">
      ${a.map(e=>{const n=["rich-block",`tone-${It.has(e.tone)?e.tone:"body"}`];e.indent&&n.push("is-indent"),e.gap&&n.push("is-gap");const c=Array.isArray(e.runs)?e.runs:[{text:e.text||""}];return`<p class="${n.join(" ")}">${c.map(Bt).join("")}</p>`}).join("")}
      ${Array.isArray(t.items)&&t.items.length?`<ol class="numbered advice-list">${t.items.map(e=>`<li>${o(e)}</li>`).join("")}</ol>`:""}
    </div>
  `:`<p>${o(t.text||"")}</p>`}function Nt(t,a,e){let s="";t.type==="numbered"?s=kt(t):t.type==="feedback"?s=St(t):t.type==="checklist"?s=Tt(t,a,e):t.type==="audio"?s=Dt(t,a):t.type==="video"?s=Mt(t):t.type==="files"?s=Ht(t):t.type==="rich"?s=Ct(t):t.type==="notice"?s=Lt(t):t.type==="paragraph"&&(s=`<p>${o(t.text||"")}</p>`);const n=t.title?`<h3>${t.plainTitle?"":"【"}${o(t.title)}${t.plainTitle?"":"】"}</h3>`:"";return`
    <section class="section${t.plainTitle?" notice-section":""}">
      ${n}
      ${s}
    </section>
  `}function Ft(t){return`
    <article class="paper">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${o(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${o(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function P(t,a){if(!t||t.status==="empty")return Ft(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${o(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${o(t.id)}">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(s=>Nt(s,a,t.id)).join("")}
      ${st(t.images)}
    </article>
  `}function qt(t,a){const e=E.map(n=>{const c=n.id===a?" is-active":"";return`<button class="tab${n.id==="all"?"":` ${n.id}`}${c}" type="button" data-tab="${n.id}">${n.name}</button>`}).join(""),s=a==="all"?["chinese","math","english"].map(n=>P(t.subjects[n],t.date)).join(""):P(t.subjects[a],t.date);g.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${o(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${s}
  `}function zt(t,a){if(y.hidden=!1,y.innerHTML=`
    <div class="lightbox-bar">
      <p>${o(a)}</p>
      <div class="lightbox-actions">
        <button class="ghost-btn" type="button" data-lightbox-zoom>放大</button>
        <button class="ghost-btn" type="button" data-lightbox-close>关闭</button>
      </div>
    </div>
    <div class="lightbox-stage">
      <img src="${o(t)}" alt="${o(a)}" />
    </div>
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=y.querySelector(".lightbox-stage"),s=y.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function G(){y.hidden=!0,y.innerHTML="",document.body.style.overflow=""}function K(t){return document.getElementById(`audio-${t}`)}function A(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function J(t,a=!1){const e=K(t);if(e){a&&(e.currentTime=0);try{await e.play(),A(t,!0)}catch{e.controls=!0}}}function Rt(){g.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&A(t.target.id.slice(6),!1)},!0),g.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&A(t.target.id.slice(6),!1)},!0),g.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&A(t.target.id.slice(6),!0)},!0),g.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=rt(a.dataset.homeFilter);return}const e=t.target.closest("[data-toggle-day]");if(e){const i=j(),r=I(i.subject,e.dataset.toggleDay),p=!k.has(r);p?k.add(r):k.delete(r),z(e.closest(".day-group"),p);return}if(t.target.closest("[data-expand-all]")){const i=j();g.querySelectorAll(".day-group").forEach(r=>{r.querySelector("[data-toggle-day]")&&(k.add(I(i.subject,r.dataset.dayGroup)),z(r,!0))});return}if(t.target.closest("[data-collapse-all]")){const i=j();g.querySelectorAll(".day-group").forEach(r=>{k.delete(I(i.subject,r.dataset.dayGroup)),z(r,!1)});return}const s=t.target.closest("[data-tab]");if(s){const i=j(),r=s.dataset.tab==="all"?`#/${i.date}`:`#/${i.date}/${s.dataset.tab}`;window.location.hash=r;return}const n=t.target.closest("[data-check-id]");if(n){const i=n.dataset.checkDate,r=n.dataset.checkSubject,p=n.dataset.checkId,f=!O(i,r,p);pt(i,r,p,f);const m=window.scrollY;F().then(()=>window.scrollTo(0,m));return}const c=t.target.closest("[data-lightbox-src]");if(c){zt(c.dataset.lightboxSrc,c.dataset.lightboxAlt);return}const l=t.target.closest("[data-audio-play]");if(l){const i=l.dataset.audioPlay,r=K(i);r&&!r.paused?(r.pause(),A(i,!1)):J(i);return}const d=t.target.closest("[data-audio-replay]");if(d){J(d.dataset.audioReplay,!0);return}const u=t.target.closest("[data-audio-speed]");if(u){const i=K(u.dataset.audioSpeed);if(!i)return;i.playbackRate=Number(u.dataset.rate),u.parentElement.querySelectorAll("[data-audio-speed]").forEach(r=>{r.classList.toggle("is-active",r===u)})}}),y.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===y){G();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const s=y.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!y.hidden&&G()})}const nt=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function W(t){const a=String(t||"");let e="";const s=[];for(let n=0;n<a.length;n+=1){const c=a[n];nt.test(c)||(e+=c.toLowerCase(),s.push(n))}return{raw:a,norm:e,map:s}}function Ot(t){return String(t||"").split(nt).map(a=>W(a).norm).filter(Boolean)}function Pt(t,a){let e=0;for(const s of a)if(s===t[e]&&(e+=1),e>=t.length)break;return e}function Kt(t,a){const e=W(t),s=W(a).norm;if(!s||!e.norm)return null;const n=e.norm.indexOf(s);if(n>=0)return{score:100+s.length,start:e.map[n],end:e.map[n+s.length-1]+1,ranges:[[e.map[n],e.map[n+s.length-1]+1]]};const c=Ot(a);if(c.length>1&&c.every(l=>e.norm.includes(l))){const l=c.map(d=>{const u=e.norm.indexOf(d);return[e.map[u],e.map[u+d.length-1]+1]}).sort((d,u)=>d[0]-u[0]);return{score:70+c.length,start:l[0][0],end:l[l.length-1][1],ranges:l}}if(s.length>=3){const l=Pt(s,e.norm),d=l/s.length;if(d>=.7&&l>=2){let u=0,i=-1,r=-1;for(let p=0;p<e.norm.length&&u<s.length;p+=1)e.norm[p]===s[u]&&(i<0&&(i=p),r=p,u+=1);if(i>=0)return{score:Math.round(40*d),start:e.map[i],end:e.map[r]+1,ranges:[[e.map[i],e.map[r]+1]]}}}return null}function Wt(t,a){const e=String(t||""),s=Math.max(0,a.start-16),n=Math.min(e.length,a.end+18),c=a.ranges.map(([u,i])=>[Math.max(u,s),Math.min(i,n)]).filter(([u,i])=>i>u).sort((u,i)=>u[0]-i[0]);let l=s>0?"…":"",d=s;for(const[u,i]of c)u>d&&(l+=o(e.slice(d,u))),l+=`<mark>${o(e.slice(u,i))}</mark>`,d=i;return d<n&&(l+=o(e.slice(d,n))),n<e.length&&(l+="…"),l}function h(t,a,e,s,n,c){const l=String(c||"").trim();l&&t.push({date:a.date,dayTitle:a.title,undated:!S(a.date),subjectId:e||"",subjectName:s||"",section:n||"",text:l})}function Yt(t,a){var s,n,c,l;const e=[];h(e,t,"","","日期",t.title),h(e,t,"","","摘要",t.summary),h(e,t,"","","日期",a.title);for(const d of["chinese","math","english"]){const u=(s=a.subjects)==null?void 0:s[d];if(!u)continue;const i=u.name||((n=E.find(r=>r.id===d))==null?void 0:n.name)||"";h(e,t,d,i,"科目",i),h(e,t,d,i,"说明",u.sourceNote),h(e,t,d,i,"说明",u.emptyTitle),h(e,t,d,i,"说明",u.emptyText);for(const r of u.sections||[]){h(e,t,d,i,r.title,r.title),h(e,t,d,i,r.title,r.text);for(const p of r.paragraphs||[]){const f=Array.isArray(p.runs)?p.runs.map(m=>(m==null?void 0:m.text)||"").join(""):p.text;h(e,t,d,i,r.title,f)}if(!String(r.text||"").trim())for(const p of r.blocks||[]){const f=Array.isArray(p.runs)?p.runs.map(m=>(m==null?void 0:m.text)||"").join(""):p.text;h(e,t,d,i,r.title,f);for(const m of p.images||[])h(e,t,d,i,r.title,m.alt)}h(e,t,d,i,r.title,r.hint);for(const p of r.items||[])typeof p=="string"?h(e,t,d,i,r.title,p):(h(e,t,d,i,r.title,p.text),Array.isArray(p.runs)&&h(e,t,d,i,r.title,p.runs.map(f=>(f==null?void 0:f.text)||"").join("")),h(e,t,d,i,r.title,p.title),h(e,t,d,i,r.title,p.description),h(e,t,d,i,r.title,p.name),h(e,t,d,i,r.title,(c=p.image)==null?void 0:c.alt),h(e,t,d,i,r.title,(l=p.image)==null?void 0:l.caption));r.type==="feedback"&&(h(e,t,d,i,r.title,(r.praise||[]).join("、")),h(e,t,d,i,r.title,(r.review||[]).join("、")))}for(const r of u.images||[])h(e,t,d,i,"原图",r.alt),h(e,t,d,i,"原图",r.caption)}return e}function Ut(t){return t.date==="school-song"?"#/school-song":t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}function _t(t){const a={date:"school-song",title:"英语校歌"},e=[];return h(e,a,"english","英语","英语校歌","英语校歌"),h(e,a,"english","英语","英语校歌",t.songTitle||"Freeze Dance Song"),h(e,a,"english","英语","英语校歌",t.audioTitle||"《Freeze Dance Song》"),h(e,a,"english","英语","英语校歌",t.lyrics),e}async function Gt(){const t=b||await $("data/days.json");b=t;const a=[];for(const s of Y(t.days)){const n=await $(s.file);a.push(...Yt(s,n))}const e=await $("data/school-song.json");return a.push(..._t(e)),a}async function Jt(){const t=L.trim(),a=await Gt(),e=[],s=new Set;for(const l of a){const d=Kt(l.text,t);if(!d)continue;const u=`${l.date}|${l.subjectId}|${l.section}|${l.text}`;s.has(u)||(s.add(u),e.push({doc:l,match:d}))}e.sort((l,d)=>d.match.score-l.match.score||l.doc.date.localeCompare(d.doc.date)),document.title=`查找 ${t} · ${b.siteTitle}`;const n=j(),c=n.view==="home"?n.subject:"all";if(!e.length){g.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${o(t)}</p>
      </section>
      ${N(c)}
      <div class="search-empty">没有找到相近的内容</div>
    `;return}g.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${o(t)}」相近的内容，包含全部日期和科目。</p>
    </section>
    ${N(c)}
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:l,match:d})=>{const u=[l.dayTitle,l.subjectName,l.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${o(Ut(l))}">
              <p class="search-hit-meta">${o(u)}</p>
              <p>${Wt(l.text,d)}</p>
            </a>
          `}).join("")}
    </section>
  `}function R(t,{rerender:a=!0}={}){L=t,a&&F()}async function F(){var a;const t=j();try{if(L.trim())b=await $("data/days.json"),M(!0),H(t),await Jt();else if(t.view==="home"){const e=await $("data/days.json");if(b=e,M(!0),H(t),t.subject==="all")document.title=e.siteTitle,vt(e);else{const s=await ut(e,t.subject),n=((a=E.find(c=>c.id===t.subject))==null?void 0:a.name)||"科目";document.title=`全部${n} · ${e.siteTitle}`,xt(e,s,t.subject)}}else if(t.view==="school-song"){const e=await $("data/days.json");b=e;const s=await $("data/school-song.json");M(!0),H(t),document.title=`英语校歌 · ${e.siteTitle}`,yt(s)}else{const e=await $("data/days.json");b=e,M(!1),H(t);const s=e.days.find(n=>n.date===t.date);if(!s)g.innerHTML=`
          <a class="back-link" href="#/">← 返回日期列表</a>
          <div class="error-box">没有找到 ${o(t.date)} 的作业。</div>
        `;else{const n=await $(s.file);document.title=`${n.title} · ${e.siteTitle}`,qt(n,t.subject)}}}catch(e){g.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${o(e.message)}</div>`}dt()}Rt();var Q;(Q=document.getElementById("calendar-toggle"))==null||Q.addEventListener("click",()=>{T(!x)});var V;(V=document.getElementById("calendar-close"))==null||V.addEventListener("click",()=>{T(!1)});var X;(X=document.getElementById("calendar-backdrop"))==null||X.addEventListener("click",()=>{T(!1)});D==null||D.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(a&&w){const e=new Date(w.year,w.monthIndex+Number(a.dataset.calShift),1);w={year:e.getFullYear(),monthIndex:e.getMonth()},at();return}t.target.closest("a.cal-day")&&T(!1)});document.addEventListener("keydown",t=>{t.key==="Escape"&&x&&T(!1)});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),T(!1),k.clear(),L&&(L="",B=0),F()});F();
