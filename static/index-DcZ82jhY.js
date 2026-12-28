(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function e(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=e(n);fetch(n.href,i)}})();const E=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],g=document.getElementById("app"),D=document.getElementById("calendar"),y=document.getElementById("lightbox"),z=new Map,it=["一","二","三","四","五","六","日"];let b=null,w=null,_="",x=!1,L="",C=0,N=!1;const k=new Set;function rt(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function v(t){return new URL(t,rt()).href}function o(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(E.map(i=>i.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};if(e[0]==="school-song")return{view:"school-song"};const[s,n="all"]=e;return{view:"day",date:s,subject:a.has(n)?n:"all"}}function ct(t){return t==="all"?"#/":`#/subject/${t}`}function F(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${E.map(a=>{const e=a.id===t?" is-active":"";return`<button class="tab${a.id==="all"?"":` ${a.id}`}${e}" type="button" data-home-filter="${a.id}">${a.name}</button>`}).join("")}
    </nav>
  `}function lt(){return`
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
  `}function H(t){const a=document.getElementById("search-slot");if(a){if(!t){a.innerHTML="";return}a.innerHTML=lt(),dt()}}function dt(){const t=document.getElementById("search-bar"),a=document.getElementById("site-search"),e=document.getElementById("site-search-clear");t==null||t.addEventListener("submit",s=>{s.preventDefault(),O((a==null?void 0:a.value)||"")}),a==null||a.addEventListener("input",()=>{C=a.selectionStart??a.value.length,N=!0,O(a.value)}),e==null||e.addEventListener("click",()=>{C=0,N=!0,O("")})}function ut(){if(!N)return;N=!1;const t=document.getElementById("site-search");if(!t)return;t.focus();const a=Math.min(C,t.value.length);t.setSelectionRange(a,a)}function S(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function U(t){const a=t.filter(s=>S(s.date)).sort((s,n)=>n.date.localeCompare(s.date)),e=t.filter(s=>!S(s.date));return[...a,...e]}async function pt(t,a){const e=U(t.days).filter(n=>{var i;return!a||a==="all"||S(n.date)?!0:(((i=n.subjects)==null?void 0:i[a])||"empty")!=="empty"}),s=[];for(const n of e)s.push({entry:n,day:await $(n.file)});return s}function tt(t,a,e){return`hw-check:${t}:${a}:${e}`}function P(t,a,e){try{return localStorage.getItem(tt(t,a,e))==="1"}catch{return!1}}function ht(t,a,e,s){try{localStorage.setItem(tt(t,a,e),s?"1":"0")}catch{}}async function $(t){if(z.has(t))return z.get(t);const a=await fetch(v(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return z.set(t,e),e}function ft(t){return t==="ready"?"已录入":"待录入"}function G(t){return String(t).padStart(2,"0")}function et(t,a,e){return`${t}-${G(a+1)}-${G(e)}`}function at(){const t=new Date;return et(t.getFullYear(),t.getMonth(),t.getDate())}function gt(t){return t.view==="school-song"?"school-song":t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function mt(t){return[...t.days].map(a=>a.date).filter(a=>S(a)).sort().at(-1)}function bt(t){if(!b)return;let a=mt(b)||at();t.view==="day"&&S(t.date)&&b.days.some(n=>n.date===t.date)&&(a=t.date);const[e,s]=a.split("-").map(Number);w={year:e,monthIndex:s-1}}function T(t){x=!!t;const a=document.getElementById("calendar-panel"),e=document.getElementById("calendar-backdrop"),s=document.getElementById("calendar-toggle");a&&(a.hidden=!x),e&&(e.hidden=!x),s&&s.setAttribute("aria-expanded",x?"true":"false"),document.body.classList.toggle("calendar-open",x)}function st(){if(!D||!b||!w)return;const t=j(),a=t.view==="day"?t.date:"",e=at(),s=new Map(b.days.filter(r=>S(r.date)).map(r=>[r.date,r])),{year:n,monthIndex:i}=w,l=(new Date(n,i,1).getDay()+6)%7,d=new Date(n,i+1,0).getDate(),u=[];for(let r=0;r<l;r+=1)u.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let r=1;r<=d;r+=1){const c=et(n,i,r),p=s.get(c),f=["cal-day"];if(c===e&&f.push("is-today"),c===a&&f.push("is-viewing"),p){f.push("has-homework");const m=`${c}，有作业`;u.push(`<a class="${f.join(" ")}" href="#/${o(c)}" aria-label="${o(m)}"${c===a?' aria-current="date"':""}>${r}</a>`)}else f.push("is-empty"),u.push(`<span class="${f.join(" ")}" aria-label="${o(c)}，暂无作业">${r}</span>`)}D.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${n}年${i+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${it.map(r=>`<span>${r}</span>`).join("")}
    </div>
    <div class="cal-grid">${u.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function I(t){const a=gt(t);(a!==_||!w)&&(bt(t),_=a),st()}function $t(){return`
    <a class="school-song-entry" href="#/school-song">
      <div>
        <h2>英语校歌</h2>
        <p>《Freeze Dance Song》</p>
      </div>
      <span>打开</span>
    </a>
  `}function yt(t){const a="school-song-freeze",e=String(t.lyrics||"");return`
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
  `}function vt(t){g.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="hero">
      <h1>英语校歌</h1>
      <p>《Freeze Dance Song》</p>
    </section>
    ${yt(t)}
  `}function wt(t){const a=U(t.days);g.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${o(t.siteSubtitle)}</p>
    </section>
    ${F("all")}
    <section class="date-list" aria-label="按日期查看">
      ${a.map(e=>{const s=["chinese","math","english"].map(n=>{var u;const i=((u=e.subjects)==null?void 0:u[n])||"empty",l=E.find(r=>r.id===n).name;return`<span class="pill ${n}${i==="empty"?" muted":""}">${l} · ${ft(i)}</span>`}).join("");return`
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
  `}function xt(t,a){var e;return(((e=t.subjects)==null?void 0:e[a])||"empty")==="ready"}function B(t,a){return`${t}:${a}`}function R(t,a){if(!t)return;const e=t.querySelector(".day-group-body"),s=t.querySelector("[data-toggle-day]");t.classList.toggle("is-open",a),e&&(e.hidden=!a),s&&(s.setAttribute("aria-expanded",a?"true":"false"),s.textContent=a?"收起":"展开")}function kt(t,a,e){var n;const s=((n=E.find(i=>i.id===e))==null?void 0:n.name)||"科目";g.innerHTML=`
    <section class="hero">
      <h1>全部${o(s)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${F(e)}
    ${e==="english"?$t():""}
    <div class="subject-fold-actions">
      <button class="ghost-btn" type="button" data-expand-all>全部展开</button>
      <button class="ghost-btn" type="button" data-collapse-all>全部收起</button>
    </div>
    ${a.map(({entry:i,day:l})=>{const d=xt(i,e),u=d&&k.has(B(e,l.date));return`
          <section class="day-group${u?" is-open":""}" data-day-group="${o(l.date)}">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${o(l.title)}</h2>
                ${i.badge?`<span class="badge">${o(i.badge)}</span>`:""}
                <span class="day-homework-flag ${d?"has-homework":"no-homework"}">${d?"有作业":"没作业"}</span>
              </div>
              <div class="day-group-actions">
                ${d?`<button class="ghost-btn day-fold-btn" type="button" data-toggle-day="${o(l.date)}" aria-expanded="${u?"true":"false"}">${u?"收起":"展开"}</button>`:""}
                <a href="#/${o(l.date)}/${o(e)}">查看当天</a>
              </div>
            </div>
            ${d?`<div class="day-group-body"${u?"":" hidden"}>${K(l.subjects[e],l.date)}</div>`:""}
          </section>
        `}).join("")}
  `}function jt(t){return`
    <ol class="numbered">
      ${t.items.map(a=>`<li>${o(a)}</li>`).join("")}
    </ol>
  `}function St(t,a=!1){return(Array.isArray(t.runs)?t.runs:[{text:t.text||""}]).map(s=>{const n=s.color==="red"||s.color==="black"?` is-${s.color}`:"",i=a?M(s.text||""):o(s.text||"");return`<span class="feedback-run${n}">${i}</span>`}).join("")}function Et(t,a=!1){const e=(t.praise||[]).map(i=>`<span class="chip praise">${o(i)}</span>`).join(""),s=(t.review||[]).map(i=>`<span class="chip review">${o(i)}</span>`).join("");return`
    ${Array.isArray(t.paragraphs)?t.paragraphs.map(i=>`<p class="feedback-line${/^[二三]、/.test(i.text||"")?" is-gap":""}">${St(i,a)}</p>`).join(""):`<p class="feedback">${a?M(t.text):o(t.text)}</p>`}
    ${e?`<p class="chip-label">全对表扬</p><div class="chip-row">${e}</div>`:""}
    ${s?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${s}</div>`:""}
  `}function M(t){return o(t).replace(/([，。：、；])/g,"$1<wbr>").replace(/\.(\d)/g,".<wbr>$1").replace(/（/g,"<wbr>（")}function Lt(t,a=!1){if(Array.isArray(t.runs)&&t.runs.length)return t.runs.map(n=>{const i=n.color==="red"||n.color==="black"?` is-${n.color}`:"",l=a?M(n.text||""):o(n.text||"");return`<span class="feedback-run${i}">${l}</span>`}).join("");const e=t.text||"",s=t.highlight||"";return s&&e.startsWith(s)?`<mark class="task-highlight">${o(s)}</mark>${o(e.slice(s.length))}`:a?M(e):o(e)}function Tt(t){return`
    <div class="notice-lines">
      ${(t.blocks||[]).map(a=>a.type==="images"?`
              <div class="handwriting-row">
                ${(a.images||[]).map(s=>`<img src="${o(v(s.src))}" alt="${o(s.alt||"")}">`).join("")}
              </div>
            `:`<p class="${a.type==="heading"?"notice-heading":"notice-line"}">${o(a.text||"")}</p>`).join("")}
    </div>
  `}function At(t,a,e,s=!1){const n=t.items.filter(i=>P(a,e,i.id)).length;return`
    <p class="hint">${o(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${n} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map((i,l)=>{var u;const d=P(a,e,i.id);return`
            <li>
              <button
                class="check-row${d?" is-done":""}"
                type="button"
                data-check-date="${o(a)}"
                data-check-subject="${o(e)}"
                data-check-id="${o(i.id)}"
                aria-pressed="${d?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${d?"✓":""}</span>
                <span class="check-num">${l+1}.</span>
                <span class="check-text">${Lt(i,s)}</span>
              </button>
              ${(u=i.image)!=null&&u.src?`<div class="check-item-image">${nt([i.image])}</div>`:""}
            </li>
          `}).join("")}
    </ul>
  `}function Dt(t,a){return`${t}-${a}`}function Mt(t,a){return t.items.map(e=>{const s=Dt(a,e.id);return`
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
      `}).join("")}function Ht(t){return t.items.map(a=>`
        <article class="media-card">
          <h4>${o(a.title)}</h4>
          <p class="media-desc">${o(a.description||"")}</p>
          <video controls playsinline preload="metadata" src="${o(v(a.src))}"></video>
        </article>
      `).join("")}function It(t){return t.items.map(a=>`
        <div class="file-row">
          <div>
            <strong>${o(a.name)}</strong>
            <p class="media-desc">${o(a.description||"")}</p>
            <p class="media-desc">${o(a.kind||"文件")}</p>
          </div>
          <div class="file-actions">
            <a class="file-open" href="${o(v(a.src))}" target="_blank" rel="noopener">打开查看</a>
            <a href="${o(v(a.src))}" download="${o(a.downloadName||a.name||"attachment")}">下载</a>
          </div>
        </div>
      `).join("")}function nt(t){return t!=null&&t.length?`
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
  `:""}const Bt=new Set(["body","quote","ask","advice"]);function Ct(t){let a=o((t==null?void 0:t.text)||"");return t!=null&&t.underline&&(a=`<u>${a}</u>`),t!=null&&t.bold&&(a=`<strong>${a}</strong>`),(t==null?void 0:t.color)==="red"&&(a=`<span class="feedback-run is-red">${a}</span>`),a}function Nt(t){const a=Array.isArray(t.blocks)?t.blocks:[];return a.length?`
    <div class="rich-text">
      ${a.map(e=>{const n=["rich-block",`tone-${Bt.has(e.tone)?e.tone:"body"}`];e.indent&&n.push("is-indent"),e.gap&&n.push("is-gap");const i=Array.isArray(e.runs)?e.runs:[{text:e.text||""}];return`<p class="${n.join(" ")}">${i.map(Ct).join("")}</p>`}).join("")}
      ${Array.isArray(t.items)&&t.items.length?`<ol class="numbered advice-list">${t.items.map(e=>`<li>${o(e)}</li>`).join("")}</ol>`:""}
    </div>
  `:`<p>${o(t.text||"")}</p>`}function Ft(t,a,e,s=!1){let n="";t.type==="numbered"?n=jt(t):t.type==="feedback"?n=Et(t,s):t.type==="checklist"?n=At(t,a,e,s):t.type==="audio"?n=Mt(t,a):t.type==="video"?n=Ht(t):t.type==="files"?n=It(t):t.type==="rich"?n=Nt(t):t.type==="notice"?n=Tt(t):t.type==="paragraph"&&(n=`<p>${s?M(t.text||""):o(t.text||"")}</p>`);const i=t.title?`<h3>${t.plainTitle?"":"【"}${o(t.title)}${t.plainTitle?"":"】"}</h3>`:"";return`
    <section class="section${t.plainTitle?" notice-section":""}">
      ${i}
      ${n}
    </section>
  `}function qt(t){return`
    <article class="paper">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${o(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${o(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function K(t,a){if(!t||t.status==="empty")return qt(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${o(t.sourceNote)}</p>`:"";return`
    <article class="paper${t.phraseWrap?" phrase-wrap":""}" id="subject-${o(t.id)}">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(s=>Ft(s,a,t.id,!!t.phraseWrap)).join("")}
      ${nt(t.images)}
    </article>
  `}function zt(t,a){const e=E.map(n=>{const i=n.id===a?" is-active":"";return`<button class="tab${n.id==="all"?"":` ${n.id}`}${i}" type="button" data-tab="${n.id}">${n.name}</button>`}).join(""),s=a==="all"?["chinese","math","english"].map(n=>K(t.subjects[n],t.date)).join(""):K(t.subjects[a],t.date);g.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${o(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${s}
  `}function Rt(t,a){if(y.hidden=!1,y.innerHTML=`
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
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=y.querySelector(".lightbox-stage"),s=y.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function J(){y.hidden=!0,y.innerHTML="",document.body.style.overflow=""}function W(t){return document.getElementById(`audio-${t}`)}function A(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function Q(t,a=!1){const e=W(t);if(e){a&&(e.currentTime=0);try{await e.play(),A(t,!0)}catch{e.controls=!0}}}function Ot(){g.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&A(t.target.id.slice(6),!1)},!0),g.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&A(t.target.id.slice(6),!1)},!0),g.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&A(t.target.id.slice(6),!0)},!0),g.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=ct(a.dataset.homeFilter);return}const e=t.target.closest("[data-toggle-day]");if(e){const r=j(),c=B(r.subject,e.dataset.toggleDay),p=!k.has(c);p?k.add(c):k.delete(c),R(e.closest(".day-group"),p);return}if(t.target.closest("[data-expand-all]")){const r=j();g.querySelectorAll(".day-group").forEach(c=>{c.querySelector("[data-toggle-day]")&&(k.add(B(r.subject,c.dataset.dayGroup)),R(c,!0))});return}if(t.target.closest("[data-collapse-all]")){const r=j();g.querySelectorAll(".day-group").forEach(c=>{k.delete(B(r.subject,c.dataset.dayGroup)),R(c,!1)});return}const s=t.target.closest("[data-tab]");if(s){const r=j(),c=s.dataset.tab==="all"?`#/${r.date}`:`#/${r.date}/${s.dataset.tab}`;window.location.hash=c;return}const n=t.target.closest("[data-check-id]");if(n){const r=n.dataset.checkDate,c=n.dataset.checkSubject,p=n.dataset.checkId,f=!P(r,c,p);ht(r,c,p,f);const m=window.scrollY;q().then(()=>window.scrollTo(0,m));return}const i=t.target.closest("[data-lightbox-src]");if(i){Rt(i.dataset.lightboxSrc,i.dataset.lightboxAlt);return}const l=t.target.closest("[data-audio-play]");if(l){const r=l.dataset.audioPlay,c=W(r);c&&!c.paused?(c.pause(),A(r,!1)):Q(r);return}const d=t.target.closest("[data-audio-replay]");if(d){Q(d.dataset.audioReplay,!0);return}const u=t.target.closest("[data-audio-speed]");if(u){const r=W(u.dataset.audioSpeed);if(!r)return;r.playbackRate=Number(u.dataset.rate),u.parentElement.querySelectorAll("[data-audio-speed]").forEach(c=>{c.classList.toggle("is-active",c===u)})}}),y.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===y){J();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const s=y.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!y.hidden&&J()})}const ot=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function Y(t){const a=String(t||"");let e="";const s=[];for(let n=0;n<a.length;n+=1){const i=a[n];ot.test(i)||(e+=i.toLowerCase(),s.push(n))}return{raw:a,norm:e,map:s}}function Pt(t){return String(t||"").split(ot).map(a=>Y(a).norm).filter(Boolean)}function Kt(t,a){let e=0;for(const s of a)if(s===t[e]&&(e+=1),e>=t.length)break;return e}function Wt(t,a){const e=Y(t),s=Y(a).norm;if(!s||!e.norm)return null;const n=e.norm.indexOf(s);if(n>=0)return{score:100+s.length,start:e.map[n],end:e.map[n+s.length-1]+1,ranges:[[e.map[n],e.map[n+s.length-1]+1]]};const i=Pt(a);if(i.length>1&&i.every(l=>e.norm.includes(l))){const l=i.map(d=>{const u=e.norm.indexOf(d);return[e.map[u],e.map[u+d.length-1]+1]}).sort((d,u)=>d[0]-u[0]);return{score:70+i.length,start:l[0][0],end:l[l.length-1][1],ranges:l}}if(s.length>=3){const l=Kt(s,e.norm),d=l/s.length;if(d>=.7&&l>=2){let u=0,r=-1,c=-1;for(let p=0;p<e.norm.length&&u<s.length;p+=1)e.norm[p]===s[u]&&(r<0&&(r=p),c=p,u+=1);if(r>=0)return{score:Math.round(40*d),start:e.map[r],end:e.map[c]+1,ranges:[[e.map[r],e.map[c]+1]]}}}return null}function Yt(t,a){const e=String(t||""),s=Math.max(0,a.start-16),n=Math.min(e.length,a.end+18),i=a.ranges.map(([u,r])=>[Math.max(u,s),Math.min(r,n)]).filter(([u,r])=>r>u).sort((u,r)=>u[0]-r[0]);let l=s>0?"…":"",d=s;for(const[u,r]of i)u>d&&(l+=o(e.slice(d,u))),l+=`<mark>${o(e.slice(u,r))}</mark>`,d=r;return d<n&&(l+=o(e.slice(d,n))),n<e.length&&(l+="…"),l}function h(t,a,e,s,n,i){const l=String(i||"").trim();l&&t.push({date:a.date,dayTitle:a.title,undated:!S(a.date),subjectId:e||"",subjectName:s||"",section:n||"",text:l})}function Ut(t,a){var s,n,i,l;const e=[];h(e,t,"","","日期",t.title),h(e,t,"","","摘要",t.summary),h(e,t,"","","日期",a.title);for(const d of["chinese","math","english"]){const u=(s=a.subjects)==null?void 0:s[d];if(!u)continue;const r=u.name||((n=E.find(c=>c.id===d))==null?void 0:n.name)||"";h(e,t,d,r,"科目",r),h(e,t,d,r,"说明",u.sourceNote),h(e,t,d,r,"说明",u.emptyTitle),h(e,t,d,r,"说明",u.emptyText);for(const c of u.sections||[]){h(e,t,d,r,c.title,c.title),h(e,t,d,r,c.title,c.text);for(const p of c.paragraphs||[]){const f=Array.isArray(p.runs)?p.runs.map(m=>(m==null?void 0:m.text)||"").join(""):p.text;h(e,t,d,r,c.title,f)}if(!String(c.text||"").trim())for(const p of c.blocks||[]){const f=Array.isArray(p.runs)?p.runs.map(m=>(m==null?void 0:m.text)||"").join(""):p.text;h(e,t,d,r,c.title,f);for(const m of p.images||[])h(e,t,d,r,c.title,m.alt)}h(e,t,d,r,c.title,c.hint);for(const p of c.items||[])typeof p=="string"?h(e,t,d,r,c.title,p):(h(e,t,d,r,c.title,p.text),Array.isArray(p.runs)&&h(e,t,d,r,c.title,p.runs.map(f=>(f==null?void 0:f.text)||"").join("")),h(e,t,d,r,c.title,p.title),h(e,t,d,r,c.title,p.description),h(e,t,d,r,c.title,p.name),h(e,t,d,r,c.title,(i=p.image)==null?void 0:i.alt),h(e,t,d,r,c.title,(l=p.image)==null?void 0:l.caption));c.type==="feedback"&&(h(e,t,d,r,c.title,(c.praise||[]).join("、")),h(e,t,d,r,c.title,(c.review||[]).join("、")))}for(const c of u.images||[])h(e,t,d,r,"原图",c.alt),h(e,t,d,r,"原图",c.caption)}return e}function _t(t){return t.date==="school-song"?"#/school-song":t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}function Gt(t){const a={date:"school-song",title:"英语校歌"},e=[];return h(e,a,"english","英语","英语校歌","英语校歌"),h(e,a,"english","英语","英语校歌",t.songTitle||"Freeze Dance Song"),h(e,a,"english","英语","英语校歌",t.audioTitle||"《Freeze Dance Song》"),h(e,a,"english","英语","英语校歌",t.lyrics),e}async function Jt(){const t=b||await $("data/days.json");b=t;const a=[];for(const s of U(t.days)){const n=await $(s.file);a.push(...Ut(s,n))}const e=await $("data/school-song.json");return a.push(...Gt(e)),a}async function Qt(){const t=L.trim(),a=await Jt(),e=[],s=new Set;for(const l of a){const d=Wt(l.text,t);if(!d)continue;const u=`${l.date}|${l.subjectId}|${l.section}|${l.text}`;s.has(u)||(s.add(u),e.push({doc:l,match:d}))}e.sort((l,d)=>d.match.score-l.match.score||l.doc.date.localeCompare(d.doc.date)),document.title=`查找 ${t} · ${b.siteTitle}`;const n=j(),i=n.view==="home"?n.subject:"all";if(!e.length){g.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${o(t)}</p>
      </section>
      ${F(i)}
      <div class="search-empty">没有找到相近的内容</div>
    `;return}g.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${o(t)}」相近的内容，包含全部日期和科目。</p>
    </section>
    ${F(i)}
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:l,match:d})=>{const u=[l.dayTitle,l.subjectName,l.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${o(_t(l))}">
              <p class="search-hit-meta">${o(u)}</p>
              <p>${Yt(l.text,d)}</p>
            </a>
          `}).join("")}
    </section>
  `}function O(t,{rerender:a=!0}={}){L=t,a&&q()}async function q(){var a;const t=j();try{if(L.trim())b=await $("data/days.json"),H(!0),I(t),await Qt();else if(t.view==="home"){const e=await $("data/days.json");if(b=e,H(!0),I(t),t.subject==="all")document.title=e.siteTitle,wt(e);else{const s=await pt(e,t.subject),n=((a=E.find(i=>i.id===t.subject))==null?void 0:a.name)||"科目";document.title=`全部${n} · ${e.siteTitle}`,kt(e,s,t.subject)}}else if(t.view==="school-song"){const e=await $("data/days.json");b=e;const s=await $("data/school-song.json");H(!0),I(t),document.title=`英语校歌 · ${e.siteTitle}`,vt(s)}else{const e=await $("data/days.json");b=e,H(!1),I(t);const s=e.days.find(n=>n.date===t.date);if(!s)g.innerHTML=`
          <a class="back-link" href="#/">← 返回日期列表</a>
          <div class="error-box">没有找到 ${o(t.date)} 的作业。</div>
        `;else{const n=await $(s.file);document.title=`${n.title} · ${e.siteTitle}`,zt(n,t.subject)}}}catch(e){g.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${o(e.message)}</div>`}ut()}Ot();var V;(V=document.getElementById("calendar-toggle"))==null||V.addEventListener("click",()=>{T(!x)});var X;(X=document.getElementById("calendar-close"))==null||X.addEventListener("click",()=>{T(!1)});var Z;(Z=document.getElementById("calendar-backdrop"))==null||Z.addEventListener("click",()=>{T(!1)});D==null||D.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(a&&w){const e=new Date(w.year,w.monthIndex+Number(a.dataset.calShift),1);w={year:e.getFullYear(),monthIndex:e.getMonth()},st();return}t.target.closest("a.cal-day")&&T(!1)});document.addEventListener("keydown",t=>{t.key==="Escape"&&x&&T(!1)});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),T(!1),k.clear(),L&&(L="",C=0),q()});q();
