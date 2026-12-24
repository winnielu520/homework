(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=e(n);fetch(n.href,i)}})();const j=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],f=document.getElementById("app"),D=document.getElementById("calendar"),b=document.getElementById("lightbox"),q=new Map,nt=["一","二","三","四","五","六","日"];let g=null,v=null,U="",w=!1,E="",I=0,B=!1;const x=new Set;function ot(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function $(t){return new URL(t,ot()).href}function o(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function k(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(j.map(i=>i.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};if(e[0]==="school-song")return{view:"school-song"};const[s,n="all"]=e;return{view:"day",date:s,subject:a.has(n)?n:"all"}}function it(t){return t==="all"?"#/":`#/subject/${t}`}function C(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${j.map(a=>{const e=a.id===t?" is-active":"";return`<button class="tab${a.id==="all"?"":` ${a.id}`}${e}" type="button" data-home-filter="${a.id}">${a.name}</button>`}).join("")}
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
          value="${o(E)}"
        />
        <button class="ghost-btn" type="button" id="site-search-clear">清除</button>
      </div>
    </form>
  `}function M(t){const a=document.getElementById("search-slot");if(a){if(!t){a.innerHTML="";return}a.innerHTML=ct(),rt()}}function rt(){const t=document.getElementById("search-bar"),a=document.getElementById("site-search"),e=document.getElementById("site-search-clear");t==null||t.addEventListener("submit",s=>{s.preventDefault(),R((a==null?void 0:a.value)||"")}),a==null||a.addEventListener("input",()=>{I=a.selectionStart??a.value.length,B=!0,R(a.value)}),e==null||e.addEventListener("click",()=>{I=0,B=!0,R("")})}function lt(){if(!B)return;B=!1;const t=document.getElementById("site-search");if(!t)return;t.focus();const a=Math.min(I,t.value.length);t.setSelectionRange(a,a)}function S(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function Y(t){const a=t.filter(s=>S(s.date)).sort((s,n)=>n.date.localeCompare(s.date)),e=t.filter(s=>!S(s.date));return[...a,...e]}async function dt(t,a){const e=Y(t.days).filter(n=>{var i;return!a||a==="all"||S(n.date)?!0:(((i=n.subjects)==null?void 0:i[a])||"empty")!=="empty"}),s=[];for(const n of e)s.push({entry:n,day:await m(n.file)});return s}function Z(t,a,e){return`hw-check:${t}:${a}:${e}`}function O(t,a,e){try{return localStorage.getItem(Z(t,a,e))==="1"}catch{return!1}}function ut(t,a,e,s){try{localStorage.setItem(Z(t,a,e),s?"1":"0")}catch{}}async function m(t){if(q.has(t))return q.get(t);const a=await fetch($(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return q.set(t,e),e}function pt(t){return t==="ready"?"已录入":"待录入"}function _(t){return String(t).padStart(2,"0")}function tt(t,a,e){return`${t}-${_(a+1)}-${_(e)}`}function et(){const t=new Date;return tt(t.getFullYear(),t.getMonth(),t.getDate())}function ht(t){return t.view==="school-song"?"school-song":t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function ft(t){return[...t.days].map(a=>a.date).filter(a=>S(a)).sort().at(-1)}function gt(t){if(!g)return;let a=ft(g)||et();t.view==="day"&&S(t.date)&&g.days.some(n=>n.date===t.date)&&(a=t.date);const[e,s]=a.split("-").map(Number);v={year:e,monthIndex:s-1}}function L(t){w=!!t;const a=document.getElementById("calendar-panel"),e=document.getElementById("calendar-backdrop"),s=document.getElementById("calendar-toggle");a&&(a.hidden=!w),e&&(e.hidden=!w),s&&s.setAttribute("aria-expanded",w?"true":"false"),document.body.classList.toggle("calendar-open",w)}function at(){if(!D||!g||!v)return;const t=k(),a=t.view==="day"?t.date:"",e=et(),s=new Map(g.days.filter(l=>S(l.date)).map(l=>[l.date,l])),{year:n,monthIndex:i}=v,r=(new Date(n,i,1).getDay()+6)%7,d=new Date(n,i+1,0).getDate(),c=[];for(let l=0;l<r;l+=1)c.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let l=1;l<=d;l+=1){const u=tt(n,i,l),h=s.get(u),y=["cal-day"];if(u===e&&y.push("is-today"),u===a&&y.push("is-viewing"),h){y.push("has-homework");const F=`${u}，有作业`;c.push(`<a class="${y.join(" ")}" href="#/${o(u)}" aria-label="${o(F)}"${u===a?' aria-current="date"':""}>${l}</a>`)}else y.push("is-empty"),c.push(`<span class="${y.join(" ")}" aria-label="${o(u)}，暂无作业">${l}</span>`)}D.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${n}年${i+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${nt.map(l=>`<span>${l}</span>`).join("")}
    </div>
    <div class="cal-grid">${c.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function H(t){const a=ht(t);(a!==U||!v)&&(gt(t),U=a),at()}function mt(){return`
    <a class="school-song-entry" href="#/school-song">
      <div>
        <h2>英语校歌</h2>
        <p>《Freeze Dance Song》</p>
      </div>
      <span>打开</span>
    </a>
  `}function bt(t){const a="school-song-freeze",e=String(t.lyrics||"");return`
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
            <audio id="audio-${a}" controls preload="metadata" src="${o($(t.src))}"></audio>
          </article>
        </div>
        <div class="school-song-lyrics">
          <pre class="lyrics-text">${o(e)}</pre>
        </div>
      </div>
    </section>
  `}function $t(t){f.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="hero">
      <h1>英语校歌</h1>
      <p>《Freeze Dance Song》</p>
    </section>
    ${bt(t)}
  `}function yt(t){const a=Y(t.days);f.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${o(t.siteSubtitle)}</p>
    </section>
    ${C("all")}
    <section class="date-list" aria-label="按日期查看">
      ${a.map(e=>{const s=["chinese","math","english"].map(n=>{var c;const i=((c=e.subjects)==null?void 0:c[n])||"empty",r=j.find(l=>l.id===n).name;return`<span class="pill ${n}${i==="empty"?" muted":""}">${r} · ${pt(i)}</span>`}).join("");return`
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
  `}function vt(t,a){var e;return(((e=t.subjects)==null?void 0:e[a])||"empty")==="ready"}function A(t,a){return`${t}:${a}`}function z(t,a){if(!t)return;const e=t.querySelector(".day-group-body"),s=t.querySelector("[data-toggle-day]");t.classList.toggle("is-open",a),e&&(e.hidden=!a),s&&(s.setAttribute("aria-expanded",a?"true":"false"),s.textContent=a?"收起":"展开")}function wt(t,a,e){var n;const s=((n=j.find(i=>i.id===e))==null?void 0:n.name)||"科目";f.innerHTML=`
    <section class="hero">
      <h1>全部${o(s)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${C(e)}
    ${e==="english"?mt():""}
    <div class="subject-fold-actions">
      <button class="ghost-btn" type="button" data-expand-all>全部展开</button>
      <button class="ghost-btn" type="button" data-collapse-all>全部收起</button>
    </div>
    ${a.map(({entry:i,day:r})=>{const d=vt(i,e),c=d&&x.has(A(e,r.date));return`
          <section class="day-group${c?" is-open":""}" data-day-group="${o(r.date)}">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${o(r.title)}</h2>
                ${i.badge?`<span class="badge">${o(i.badge)}</span>`:""}
                <span class="day-homework-flag ${d?"has-homework":"no-homework"}">${d?"有作业":"没作业"}</span>
              </div>
              <div class="day-group-actions">
                ${d?`<button class="ghost-btn day-fold-btn" type="button" data-toggle-day="${o(r.date)}" aria-expanded="${c?"true":"false"}">${c?"收起":"展开"}</button>`:""}
                <a href="#/${o(r.date)}/${o(e)}">查看当天</a>
              </div>
            </div>
            ${d?`<div class="day-group-body"${c?"":" hidden"}>${P(r.subjects[e],r.date)}</div>`:""}
          </section>
        `}).join("")}
  `}function xt(t){return`
    <ol class="numbered">
      ${t.items.map(a=>`<li>${o(a)}</li>`).join("")}
    </ol>
  `}function kt(t){const a=(t.praise||[]).map(s=>`<span class="chip praise">${o(s)}</span>`).join(""),e=(t.review||[]).map(s=>`<span class="chip review">${o(s)}</span>`).join("");return`
    <p class="feedback">${o(t.text)}</p>
    ${a?`<p class="chip-label">全对表扬</p><div class="chip-row">${a}</div>`:""}
    ${e?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${e}</div>`:""}
  `}function St(t){const a=t.text||"",e=t.highlight||"";return e&&a.startsWith(e)?`<mark class="task-highlight">${o(e)}</mark>${o(a.slice(e.length))}`:o(a)}function jt(t){return`
    <div class="notice-lines">
      ${(t.blocks||[]).map(a=>a.type==="images"?`
              <div class="handwriting-row">
                ${(a.images||[]).map(s=>`<img src="${o($(s.src))}" alt="${o(s.alt||"")}">`).join("")}
              </div>
            `:`<p class="${a.type==="heading"?"notice-heading":"notice-line"}">${o(a.text||"")}</p>`).join("")}
    </div>
  `}function Et(t,a,e){const s=t.items.filter(n=>O(a,e,n.id)).length;return`
    <p class="hint">${o(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${s} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map((n,i)=>{const r=O(a,e,n.id);return`
            <li>
              <button
                class="check-row${r?" is-done":""}"
                type="button"
                data-check-date="${o(a)}"
                data-check-subject="${o(e)}"
                data-check-id="${o(n.id)}"
                aria-pressed="${r?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${r?"✓":""}</span>
                <span class="check-num">${i+1}.</span>
                <span class="check-text">${St(n)}</span>
              </button>
            </li>
          `}).join("")}
    </ul>
  `}function Lt(t,a){return`${t}-${a}`}function Tt(t,a){return t.items.map(e=>{const s=Lt(a,e.id);return`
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
          <audio id="audio-${o(s)}" controls preload="metadata" src="${o($(e.src))}"></audio>
        </article>
      `}).join("")}function Dt(t){return t.items.map(a=>`
        <article class="media-card">
          <h4>${o(a.title)}</h4>
          <p class="media-desc">${o(a.description||"")}</p>
          <video controls playsinline preload="metadata" src="${o($(a.src))}"></video>
        </article>
      `).join("")}function Mt(t){return t.items.map(a=>`
        <div class="file-row">
          <div>
            <strong>${o(a.name)}</strong>
            <p class="media-desc">${o(a.description||"")}</p>
            <p class="media-desc">${o(a.kind||"文件")}</p>
          </div>
          <div class="file-actions">
            <a href="${o($(a.src))}" target="_blank" rel="noopener">打开</a>
            <a href="${o($(a.src))}" download="${o(a.name||"attachment")}">下载</a>
          </div>
        </div>
      `).join("")}function Ht(t){return t!=null&&t.length?`
    <div class="thumb-wrap">
      ${t.map((a,e)=>`
            <button
              class="thumb-btn"
              type="button"
              data-lightbox-src="${o($(a.src))}"
              data-lightbox-alt="${o(a.alt||"作业原图")}"
            >
              <img src="${o($(a.src))}" alt="${o(a.alt||"作业原图")}" />
              <span class="thumb-caption">
                <span>${o(a.caption||"查看原图")}</span>
                <span>点击放大</span>
              </span>
            </button>
          `).join("")}
    </div>
  `:""}const At=new Set(["body","quote","ask","advice"]);function It(t){let a=o((t==null?void 0:t.text)||"");return t!=null&&t.underline&&(a=`<u>${a}</u>`),t!=null&&t.bold&&(a=`<strong>${a}</strong>`),a}function Bt(t){const a=Array.isArray(t.blocks)?t.blocks:[];return a.length?`
    <div class="rich-text">
      ${a.map(e=>{const n=["rich-block",`tone-${At.has(e.tone)?e.tone:"body"}`];e.indent&&n.push("is-indent"),e.gap&&n.push("is-gap");const i=Array.isArray(e.runs)?e.runs:[{text:e.text||""}];return`<p class="${n.join(" ")}">${i.map(It).join("")}</p>`}).join("")}
    </div>
  `:`<p>${o(t.text||"")}</p>`}function Ct(t,a,e){let s="";t.type==="numbered"?s=xt(t):t.type==="feedback"?s=kt(t):t.type==="checklist"?s=Et(t,a,e):t.type==="audio"?s=Tt(t,a):t.type==="video"?s=Dt(t):t.type==="files"?s=Mt(t):t.type==="rich"?s=Bt(t):t.type==="notice"?s=jt(t):t.type==="paragraph"&&(s=`<p>${o(t.text||"")}</p>`);const n=t.title?`<h3>${t.plainTitle?"":"【"}${o(t.title)}${t.plainTitle?"":"】"}</h3>`:"";return`
    <section class="section${t.plainTitle?" notice-section":""}">
      ${n}
      ${s}
    </section>
  `}function Nt(t){return`
    <article class="paper">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${o(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${o(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function P(t,a){if(!t||t.status==="empty")return Nt(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${o(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${o(t.id)}">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(s=>Ct(s,a,t.id)).join("")}
      ${Ht(t.images)}
    </article>
  `}function Ft(t,a){const e=j.map(n=>{const i=n.id===a?" is-active":"";return`<button class="tab${n.id==="all"?"":` ${n.id}`}${i}" type="button" data-tab="${n.id}">${n.name}</button>`}).join(""),s=a==="all"?["chinese","math","english"].map(n=>P(t.subjects[n],t.date)).join(""):P(t.subjects[a],t.date);f.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${o(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${s}
  `}function qt(t,a){if(b.hidden=!1,b.innerHTML=`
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
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=b.querySelector(".lightbox-stage"),s=b.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function G(){b.hidden=!0,b.innerHTML="",document.body.style.overflow=""}function K(t){return document.getElementById(`audio-${t}`)}function T(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function J(t,a=!1){const e=K(t);if(e){a&&(e.currentTime=0);try{await e.play(),T(t,!0)}catch{e.controls=!0}}}function zt(){f.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&T(t.target.id.slice(6),!1)},!0),f.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&T(t.target.id.slice(6),!1)},!0),f.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&T(t.target.id.slice(6),!0)},!0),f.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=it(a.dataset.homeFilter);return}const e=t.target.closest("[data-toggle-day]");if(e){const l=k(),u=A(l.subject,e.dataset.toggleDay),h=!x.has(u);h?x.add(u):x.delete(u),z(e.closest(".day-group"),h);return}if(t.target.closest("[data-expand-all]")){const l=k();f.querySelectorAll(".day-group").forEach(u=>{u.querySelector("[data-toggle-day]")&&(x.add(A(l.subject,u.dataset.dayGroup)),z(u,!0))});return}if(t.target.closest("[data-collapse-all]")){const l=k();f.querySelectorAll(".day-group").forEach(u=>{x.delete(A(l.subject,u.dataset.dayGroup)),z(u,!1)});return}const s=t.target.closest("[data-tab]");if(s){const l=k(),u=s.dataset.tab==="all"?`#/${l.date}`:`#/${l.date}/${s.dataset.tab}`;window.location.hash=u;return}const n=t.target.closest("[data-check-id]");if(n){const l=n.dataset.checkDate,u=n.dataset.checkSubject,h=n.dataset.checkId,y=!O(l,u,h);ut(l,u,h,y);const F=window.scrollY;N().then(()=>window.scrollTo(0,F));return}const i=t.target.closest("[data-lightbox-src]");if(i){qt(i.dataset.lightboxSrc,i.dataset.lightboxAlt);return}const r=t.target.closest("[data-audio-play]");if(r){const l=r.dataset.audioPlay,u=K(l);u&&!u.paused?(u.pause(),T(l,!1)):J(l);return}const d=t.target.closest("[data-audio-replay]");if(d){J(d.dataset.audioReplay,!0);return}const c=t.target.closest("[data-audio-speed]");if(c){const l=K(c.dataset.audioSpeed);if(!l)return;l.playbackRate=Number(c.dataset.rate),c.parentElement.querySelectorAll("[data-audio-speed]").forEach(u=>{u.classList.toggle("is-active",u===c)})}}),b.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===b){G();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const s=b.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!b.hidden&&G()})}const st=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function W(t){const a=String(t||"");let e="";const s=[];for(let n=0;n<a.length;n+=1){const i=a[n];st.test(i)||(e+=i.toLowerCase(),s.push(n))}return{raw:a,norm:e,map:s}}function Rt(t){return String(t||"").split(st).map(a=>W(a).norm).filter(Boolean)}function Ot(t,a){let e=0;for(const s of a)if(s===t[e]&&(e+=1),e>=t.length)break;return e}function Pt(t,a){const e=W(t),s=W(a).norm;if(!s||!e.norm)return null;const n=e.norm.indexOf(s);if(n>=0)return{score:100+s.length,start:e.map[n],end:e.map[n+s.length-1]+1,ranges:[[e.map[n],e.map[n+s.length-1]+1]]};const i=Rt(a);if(i.length>1&&i.every(r=>e.norm.includes(r))){const r=i.map(d=>{const c=e.norm.indexOf(d);return[e.map[c],e.map[c+d.length-1]+1]}).sort((d,c)=>d[0]-c[0]);return{score:70+i.length,start:r[0][0],end:r[r.length-1][1],ranges:r}}if(s.length>=3){const r=Ot(s,e.norm),d=r/s.length;if(d>=.7&&r>=2){let c=0,l=-1,u=-1;for(let h=0;h<e.norm.length&&c<s.length;h+=1)e.norm[h]===s[c]&&(l<0&&(l=h),u=h,c+=1);if(l>=0)return{score:Math.round(40*d),start:e.map[l],end:e.map[u]+1,ranges:[[e.map[l],e.map[u]+1]]}}}return null}function Kt(t,a){const e=String(t||""),s=Math.max(0,a.start-16),n=Math.min(e.length,a.end+18),i=a.ranges.map(([c,l])=>[Math.max(c,s),Math.min(l,n)]).filter(([c,l])=>l>c).sort((c,l)=>c[0]-l[0]);let r=s>0?"…":"",d=s;for(const[c,l]of i)c>d&&(r+=o(e.slice(d,c))),r+=`<mark>${o(e.slice(c,l))}</mark>`,d=l;return d<n&&(r+=o(e.slice(d,n))),n<e.length&&(r+="…"),r}function p(t,a,e,s,n,i){const r=String(i||"").trim();r&&t.push({date:a.date,dayTitle:a.title,undated:!S(a.date),subjectId:e||"",subjectName:s||"",section:n||"",text:r})}function Wt(t,a){var s,n;const e=[];p(e,t,"","","日期",t.title),p(e,t,"","","摘要",t.summary),p(e,t,"","","日期",a.title);for(const i of["chinese","math","english"]){const r=(s=a.subjects)==null?void 0:s[i];if(!r)continue;const d=r.name||((n=j.find(c=>c.id===i))==null?void 0:n.name)||"";p(e,t,i,d,"科目",d),p(e,t,i,d,"说明",r.sourceNote),p(e,t,i,d,"说明",r.emptyTitle),p(e,t,i,d,"说明",r.emptyText);for(const c of r.sections||[]){if(p(e,t,i,d,c.title,c.title),p(e,t,i,d,c.title,c.text),!String(c.text||"").trim())for(const l of c.blocks||[]){const u=Array.isArray(l.runs)?l.runs.map(h=>(h==null?void 0:h.text)||"").join(""):l.text;p(e,t,i,d,c.title,u);for(const h of l.images||[])p(e,t,i,d,c.title,h.alt)}p(e,t,i,d,c.title,c.hint);for(const l of c.items||[])typeof l=="string"?p(e,t,i,d,c.title,l):(p(e,t,i,d,c.title,l.text),p(e,t,i,d,c.title,l.title),p(e,t,i,d,c.title,l.description),p(e,t,i,d,c.title,l.name));c.type==="feedback"&&(p(e,t,i,d,c.title,(c.praise||[]).join("、")),p(e,t,i,d,c.title,(c.review||[]).join("、")))}for(const c of r.images||[])p(e,t,i,d,"原图",c.alt),p(e,t,i,d,"原图",c.caption)}return e}function Yt(t){return t.date==="school-song"?"#/school-song":t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}function Ut(t){const a={date:"school-song",title:"英语校歌"},e=[];return p(e,a,"english","英语","英语校歌","英语校歌"),p(e,a,"english","英语","英语校歌",t.songTitle||"Freeze Dance Song"),p(e,a,"english","英语","英语校歌",t.audioTitle||"《Freeze Dance Song》"),p(e,a,"english","英语","英语校歌",t.lyrics),e}async function _t(){const t=g||await m("data/days.json");g=t;const a=[];for(const s of Y(t.days)){const n=await m(s.file);a.push(...Wt(s,n))}const e=await m("data/school-song.json");return a.push(...Ut(e)),a}async function Gt(){const t=E.trim(),a=await _t(),e=[],s=new Set;for(const r of a){const d=Pt(r.text,t);if(!d)continue;const c=`${r.date}|${r.subjectId}|${r.section}|${r.text}`;s.has(c)||(s.add(c),e.push({doc:r,match:d}))}e.sort((r,d)=>d.match.score-r.match.score||r.doc.date.localeCompare(d.doc.date)),document.title=`查找 ${t} · ${g.siteTitle}`;const n=k(),i=n.view==="home"?n.subject:"all";if(!e.length){f.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${o(t)}</p>
      </section>
      ${C(i)}
      <div class="search-empty">没有找到相近的内容</div>
    `;return}f.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${o(t)}」相近的内容，包含全部日期和科目。</p>
    </section>
    ${C(i)}
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:r,match:d})=>{const c=[r.dayTitle,r.subjectName,r.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${o(Yt(r))}">
              <p class="search-hit-meta">${o(c)}</p>
              <p>${Kt(r.text,d)}</p>
            </a>
          `}).join("")}
    </section>
  `}function R(t,{rerender:a=!0}={}){E=t,a&&N()}async function N(){var a;const t=k();try{if(E.trim())g=await m("data/days.json"),M(!0),H(t),await Gt();else if(t.view==="home"){const e=await m("data/days.json");if(g=e,M(!0),H(t),t.subject==="all")document.title=e.siteTitle,yt(e);else{const s=await dt(e,t.subject),n=((a=j.find(i=>i.id===t.subject))==null?void 0:a.name)||"科目";document.title=`全部${n} · ${e.siteTitle}`,wt(e,s,t.subject)}}else if(t.view==="school-song"){const e=await m("data/days.json");g=e;const s=await m("data/school-song.json");M(!0),H(t),document.title=`英语校歌 · ${e.siteTitle}`,$t(s)}else{const e=await m("data/days.json");g=e,M(!1),H(t);const s=e.days.find(n=>n.date===t.date);if(!s)f.innerHTML=`
          <a class="back-link" href="#/">← 返回日期列表</a>
          <div class="error-box">没有找到 ${o(t.date)} 的作业。</div>
        `;else{const n=await m(s.file);document.title=`${n.title} · ${e.siteTitle}`,Ft(n,t.subject)}}}catch(e){f.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${o(e.message)}</div>`}lt()}zt();var Q;(Q=document.getElementById("calendar-toggle"))==null||Q.addEventListener("click",()=>{L(!w)});var V;(V=document.getElementById("calendar-close"))==null||V.addEventListener("click",()=>{L(!1)});var X;(X=document.getElementById("calendar-backdrop"))==null||X.addEventListener("click",()=>{L(!1)});D==null||D.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(a&&v){const e=new Date(v.year,v.monthIndex+Number(a.dataset.calShift),1);v={year:e.getFullYear(),monthIndex:e.getMonth()},at();return}t.target.closest("a.cal-day")&&L(!1)});document.addEventListener("keydown",t=>{t.key==="Escape"&&w&&L(!1)});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),L(!1),x.clear(),E&&(E="",I=0),N()});N();
