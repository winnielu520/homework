(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();const k=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],f=document.getElementById("app"),D=document.getElementById("calendar"),b=document.getElementById("lightbox"),q=new Map,nt=["一","二","三","四","五","六","日"];let m=null,$=null,U="",w=!1,E="",I=0,B=!1;const x=new Set;function ot(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function v(t){return new URL(t,ot()).href}function i(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function S(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(k.map(o=>o.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};if(e[0]==="school-song")return{view:"school-song"};const[s,n="all"]=e;return{view:"day",date:s,subject:a.has(n)?n:"all"}}function it(t){return t==="all"?"#/":`#/subject/${t}`}function C(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${k.map(a=>{const e=a.id===t?" is-active":"";return`<button class="tab${a.id==="all"?"":` ${a.id}`}${e}" type="button" data-home-filter="${a.id}">${a.name}</button>`}).join("")}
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
          value="${i(E)}"
        />
        <button class="ghost-btn" type="button" id="site-search-clear">清除</button>
      </div>
    </form>
  `}function M(t){const a=document.getElementById("search-slot");if(a){if(!t){a.innerHTML="";return}a.innerHTML=ct(),rt()}}function rt(){const t=document.getElementById("search-bar"),a=document.getElementById("site-search"),e=document.getElementById("site-search-clear");t==null||t.addEventListener("submit",s=>{s.preventDefault(),R((a==null?void 0:a.value)||"")}),a==null||a.addEventListener("input",()=>{I=a.selectionStart??a.value.length,B=!0,R(a.value)}),e==null||e.addEventListener("click",()=>{I=0,B=!0,R("")})}function lt(){if(!B)return;B=!1;const t=document.getElementById("site-search");if(!t)return;t.focus();const a=Math.min(I,t.value.length);t.setSelectionRange(a,a)}function j(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function Y(t){const a=t.filter(s=>j(s.date)).sort((s,n)=>n.date.localeCompare(s.date)),e=t.filter(s=>!j(s.date));return[...a,...e]}async function dt(t,a){const e=Y(t.days).filter(n=>{var o;return!a||a==="all"||j(n.date)?!0:(((o=n.subjects)==null?void 0:o[a])||"empty")!=="empty"}),s=[];for(const n of e)s.push({entry:n,day:await g(n.file)});return s}function Z(t,a,e){return`hw-check:${t}:${a}:${e}`}function O(t,a,e){try{return localStorage.getItem(Z(t,a,e))==="1"}catch{return!1}}function ut(t,a,e,s){try{localStorage.setItem(Z(t,a,e),s?"1":"0")}catch{}}async function g(t){if(q.has(t))return q.get(t);const a=await fetch(v(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return q.set(t,e),e}function pt(t){return t==="ready"?"已录入":"待录入"}function _(t){return String(t).padStart(2,"0")}function tt(t,a,e){return`${t}-${_(a+1)}-${_(e)}`}function et(){const t=new Date;return tt(t.getFullYear(),t.getMonth(),t.getDate())}function ht(t){return t.view==="school-song"?"school-song":t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function ft(t){return[...t.days].map(a=>a.date).filter(a=>j(a)).sort().at(-1)}function mt(t){if(!m)return;let a=ft(m)||et();t.view==="day"&&j(t.date)&&m.days.some(n=>n.date===t.date)&&(a=t.date);const[e,s]=a.split("-").map(Number);$={year:e,monthIndex:s-1}}function L(t){w=!!t;const a=document.getElementById("calendar-panel"),e=document.getElementById("calendar-backdrop"),s=document.getElementById("calendar-toggle");a&&(a.hidden=!w),e&&(e.hidden=!w),s&&s.setAttribute("aria-expanded",w?"true":"false"),document.body.classList.toggle("calendar-open",w)}function at(){if(!D||!m||!$)return;const t=S(),a=t.view==="day"?t.date:"",e=et(),s=new Map(m.days.filter(l=>j(l.date)).map(l=>[l.date,l])),{year:n,monthIndex:o}=$,r=(new Date(n,o,1).getDay()+6)%7,d=new Date(n,o+1,0).getDate(),c=[];for(let l=0;l<r;l+=1)c.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let l=1;l<=d;l+=1){const u=tt(n,o,l),h=s.get(u),y=["cal-day"];if(u===e&&y.push("is-today"),u===a&&y.push("is-viewing"),h){y.push("has-homework");const F=`${u}，有作业`;c.push(`<a class="${y.join(" ")}" href="#/${i(u)}" aria-label="${i(F)}"${u===a?' aria-current="date"':""}>${l}</a>`)}else y.push("is-empty"),c.push(`<span class="${y.join(" ")}" aria-label="${i(u)}，暂无作业">${l}</span>`)}D.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${n}年${o+1}月</strong>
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
  `}function H(t){const a=ht(t);(a!==U||!$)&&(mt(t),U=a),at()}function gt(){return`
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
            <h4>${i(t.audioTitle||"《Freeze Dance Song》")}</h4>
            <div class="player-row">
              <button class="solid-btn" type="button" data-audio-play="${a}">播放</button>
              <button class="ghost-btn" type="button" data-audio-replay="${a}">重播</button>
              <button class="speed-btn" type="button" data-audio-speed="${a}" data-rate="0.75">0.75x</button>
              <button class="speed-btn is-active" type="button" data-audio-speed="${a}" data-rate="1">1x</button>
              <button class="speed-btn" type="button" data-audio-speed="${a}" data-rate="1.25">1.25x</button>
            </div>
            <audio id="audio-${a}" controls preload="metadata" src="${i(v(t.src))}"></audio>
          </article>
        </div>
        <div class="school-song-lyrics">
          <pre class="lyrics-text">${i(e)}</pre>
        </div>
      </div>
    </section>
  `}function yt(t){f.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="hero">
      <h1>英语校歌</h1>
      <p>《Freeze Dance Song》</p>
    </section>
    ${bt(t)}
  `}function $t(t){const a=Y(t.days);f.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${i(t.siteSubtitle)}</p>
    </section>
    ${C("all")}
    <section class="date-list" aria-label="按日期查看">
      ${a.map(e=>{const s=["chinese","math","english"].map(n=>{var c;const o=((c=e.subjects)==null?void 0:c[n])||"empty",r=k.find(l=>l.id===n).name;return`<span class="pill ${n}${o==="empty"?" muted":""}">${r} · ${pt(o)}</span>`}).join("");return`
            <a class="date-card" href="#/${i(e.date)}">
              <div class="date-card-top">
                <h2>${i(e.title)}</h2>
                ${e.badge?`<span class="badge">${i(e.badge)}</span>`:""}
              </div>
              <p>${i(e.summary||"")}</p>
              <div class="subject-pills">${s}</div>
            </a>
          `}).join("")}
    </section>
  `}function vt(t,a){var e;return(((e=t.subjects)==null?void 0:e[a])||"empty")==="ready"}function A(t,a){return`${t}:${a}`}function z(t,a){if(!t)return;const e=t.querySelector(".day-group-body"),s=t.querySelector("[data-toggle-day]");t.classList.toggle("is-open",a),e&&(e.hidden=!a),s&&(s.setAttribute("aria-expanded",a?"true":"false"),s.textContent=a?"收起":"展开")}function wt(t,a,e){var n;const s=((n=k.find(o=>o.id===e))==null?void 0:n.name)||"科目";f.innerHTML=`
    <section class="hero">
      <h1>全部${i(s)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${C(e)}
    ${e==="english"?gt():""}
    <div class="subject-fold-actions">
      <button class="ghost-btn" type="button" data-expand-all>全部展开</button>
      <button class="ghost-btn" type="button" data-collapse-all>全部收起</button>
    </div>
    ${a.map(({entry:o,day:r})=>{const d=vt(o,e),c=d&&x.has(A(e,r.date));return`
          <section class="day-group${c?" is-open":""}" data-day-group="${i(r.date)}">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${i(r.title)}</h2>
                ${o.badge?`<span class="badge">${i(o.badge)}</span>`:""}
                <span class="day-homework-flag ${d?"has-homework":"no-homework"}">${d?"有作业":"没作业"}</span>
              </div>
              <div class="day-group-actions">
                ${d?`<button class="ghost-btn day-fold-btn" type="button" data-toggle-day="${i(r.date)}" aria-expanded="${c?"true":"false"}">${c?"收起":"展开"}</button>`:""}
                <a href="#/${i(r.date)}/${i(e)}">查看当天</a>
              </div>
            </div>
            ${d?`<div class="day-group-body"${c?"":" hidden"}>${P(r.subjects[e],r.date)}</div>`:""}
          </section>
        `}).join("")}
  `}function xt(t){return`
    <ol class="numbered">
      ${t.items.map(a=>`<li>${i(a)}</li>`).join("")}
    </ol>
  `}function St(t){const a=(t.praise||[]).map(s=>`<span class="chip praise">${i(s)}</span>`).join(""),e=(t.review||[]).map(s=>`<span class="chip review">${i(s)}</span>`).join("");return`
    <p class="feedback">${i(t.text)}</p>
    ${a?`<p class="chip-label">全对表扬</p><div class="chip-row">${a}</div>`:""}
    ${e?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${e}</div>`:""}
  `}function jt(t,a,e){const s=t.items.filter(n=>O(a,e,n.id)).length;return`
    <p class="hint">${i(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${s} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map((n,o)=>{const r=O(a,e,n.id);return`
            <li>
              <button
                class="check-row${r?" is-done":""}"
                type="button"
                data-check-date="${i(a)}"
                data-check-subject="${i(e)}"
                data-check-id="${i(n.id)}"
                aria-pressed="${r?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${r?"✓":""}</span>
                <span class="check-num">${o+1}.</span>
                <span class="check-text">${i(n.text)}</span>
              </button>
            </li>
          `}).join("")}
    </ul>
  `}function kt(t,a){return`${t}-${a}`}function Et(t,a){return t.items.map(e=>{const s=kt(a,e.id);return`
        <article class="media-card" data-player="${i(s)}">
          <h4>${i(e.title)}</h4>
          <p class="media-desc">${i(e.description||"")}</p>
          <div class="player-row">
            <button class="solid-btn" type="button" data-audio-play="${i(s)}">播放</button>
            <button class="ghost-btn" type="button" data-audio-replay="${i(s)}">重播</button>
            <button class="speed-btn" type="button" data-audio-speed="${i(s)}" data-rate="0.75">0.75x</button>
            <button class="speed-btn is-active" type="button" data-audio-speed="${i(s)}" data-rate="1">1x</button>
            <button class="speed-btn" type="button" data-audio-speed="${i(s)}" data-rate="1.25">1.25x</button>
          </div>
          <audio id="audio-${i(s)}" controls preload="metadata" src="${i(v(e.src))}"></audio>
        </article>
      `}).join("")}function Lt(t){return t.items.map(a=>`
        <article class="media-card">
          <h4>${i(a.title)}</h4>
          <p class="media-desc">${i(a.description||"")}</p>
          <video controls playsinline preload="metadata" src="${i(v(a.src))}"></video>
        </article>
      `).join("")}function Tt(t){return t.items.map(a=>`
        <div class="file-row">
          <div>
            <strong>${i(a.name)}</strong>
            <p class="media-desc">${i(a.description||"")}</p>
            <p class="media-desc">${i(a.kind||"文件")}</p>
          </div>
          <div class="file-actions">
            <a href="${i(v(a.src))}" target="_blank" rel="noopener">打开</a>
            <a href="${i(v(a.src))}" download="${i(a.name||"attachment")}">下载</a>
          </div>
        </div>
      `).join("")}function Dt(t){return t!=null&&t.length?`
    <div class="thumb-wrap">
      ${t.map((a,e)=>`
            <button
              class="thumb-btn"
              type="button"
              data-lightbox-src="${i(v(a.src))}"
              data-lightbox-alt="${i(a.alt||"作业原图")}"
            >
              <img src="${i(v(a.src))}" alt="${i(a.alt||"作业原图")}" />
              <span class="thumb-caption">
                <span>${i(a.caption||"查看原图")}</span>
                <span>点击放大</span>
              </span>
            </button>
          `).join("")}
    </div>
  `:""}const Mt=new Set(["body","quote","ask","advice"]);function Ht(t){let a=i((t==null?void 0:t.text)||"");return t!=null&&t.underline&&(a=`<u>${a}</u>`),t!=null&&t.bold&&(a=`<strong>${a}</strong>`),a}function At(t){const a=Array.isArray(t.blocks)?t.blocks:[];return a.length?`
    <div class="rich-text">
      ${a.map(e=>{const n=["rich-block",`tone-${Mt.has(e.tone)?e.tone:"body"}`];e.indent&&n.push("is-indent"),e.gap&&n.push("is-gap");const o=Array.isArray(e.runs)?e.runs:[{text:e.text||""}];return`<p class="${n.join(" ")}">${o.map(Ht).join("")}</p>`}).join("")}
    </div>
  `:`<p>${i(t.text||"")}</p>`}function It(t,a,e){let s="";return t.type==="numbered"?s=xt(t):t.type==="feedback"?s=St(t):t.type==="checklist"?s=jt(t,a,e):t.type==="audio"?s=Et(t,a):t.type==="video"?s=Lt(t):t.type==="files"?s=Tt(t):t.type==="rich"?s=At(t):t.type==="paragraph"&&(s=`<p>${i(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${i(t.title)}】</h3>
      ${s}
    </section>
  `}function Bt(t){return`
    <article class="paper">
      <div class="subject-head ${i(t.id)}">
        <h2>${i(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${i(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${i(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function P(t,a){if(!t||t.status==="empty")return Bt(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${i(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${i(t.id)}">
      <div class="subject-head ${i(t.id)}">
        <h2>${i(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(s=>It(s,a,t.id)).join("")}
      ${Dt(t.images)}
    </article>
  `}function Ct(t,a){const e=k.map(n=>{const o=n.id===a?" is-active":"";return`<button class="tab${n.id==="all"?"":` ${n.id}`}${o}" type="button" data-tab="${n.id}">${n.name}</button>`}).join(""),s=a==="all"?["chinese","math","english"].map(n=>P(t.subjects[n],t.date)).join(""):P(t.subjects[a],t.date);f.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${i(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${s}
  `}function Nt(t,a){if(b.hidden=!1,b.innerHTML=`
    <div class="lightbox-bar">
      <p>${i(a)}</p>
      <div class="lightbox-actions">
        <button class="ghost-btn" type="button" data-lightbox-zoom>放大</button>
        <button class="ghost-btn" type="button" data-lightbox-close>关闭</button>
      </div>
    </div>
    <div class="lightbox-stage">
      <img src="${i(t)}" alt="${i(a)}" />
    </div>
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=b.querySelector(".lightbox-stage"),s=b.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function G(){b.hidden=!0,b.innerHTML="",document.body.style.overflow=""}function K(t){return document.getElementById(`audio-${t}`)}function T(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function J(t,a=!1){const e=K(t);if(e){a&&(e.currentTime=0);try{await e.play(),T(t,!0)}catch{e.controls=!0}}}function Ft(){f.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&T(t.target.id.slice(6),!1)},!0),f.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&T(t.target.id.slice(6),!1)},!0),f.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&T(t.target.id.slice(6),!0)},!0),f.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=it(a.dataset.homeFilter);return}const e=t.target.closest("[data-toggle-day]");if(e){const l=S(),u=A(l.subject,e.dataset.toggleDay),h=!x.has(u);h?x.add(u):x.delete(u),z(e.closest(".day-group"),h);return}if(t.target.closest("[data-expand-all]")){const l=S();f.querySelectorAll(".day-group").forEach(u=>{u.querySelector("[data-toggle-day]")&&(x.add(A(l.subject,u.dataset.dayGroup)),z(u,!0))});return}if(t.target.closest("[data-collapse-all]")){const l=S();f.querySelectorAll(".day-group").forEach(u=>{x.delete(A(l.subject,u.dataset.dayGroup)),z(u,!1)});return}const s=t.target.closest("[data-tab]");if(s){const l=S(),u=s.dataset.tab==="all"?`#/${l.date}`:`#/${l.date}/${s.dataset.tab}`;window.location.hash=u;return}const n=t.target.closest("[data-check-id]");if(n){const l=n.dataset.checkDate,u=n.dataset.checkSubject,h=n.dataset.checkId,y=!O(l,u,h);ut(l,u,h,y);const F=window.scrollY;N().then(()=>window.scrollTo(0,F));return}const o=t.target.closest("[data-lightbox-src]");if(o){Nt(o.dataset.lightboxSrc,o.dataset.lightboxAlt);return}const r=t.target.closest("[data-audio-play]");if(r){const l=r.dataset.audioPlay,u=K(l);u&&!u.paused?(u.pause(),T(l,!1)):J(l);return}const d=t.target.closest("[data-audio-replay]");if(d){J(d.dataset.audioReplay,!0);return}const c=t.target.closest("[data-audio-speed]");if(c){const l=K(c.dataset.audioSpeed);if(!l)return;l.playbackRate=Number(c.dataset.rate),c.parentElement.querySelectorAll("[data-audio-speed]").forEach(u=>{u.classList.toggle("is-active",u===c)})}}),b.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===b){G();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const s=b.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!b.hidden&&G()})}const st=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function W(t){const a=String(t||"");let e="";const s=[];for(let n=0;n<a.length;n+=1){const o=a[n];st.test(o)||(e+=o.toLowerCase(),s.push(n))}return{raw:a,norm:e,map:s}}function qt(t){return String(t||"").split(st).map(a=>W(a).norm).filter(Boolean)}function zt(t,a){let e=0;for(const s of a)if(s===t[e]&&(e+=1),e>=t.length)break;return e}function Rt(t,a){const e=W(t),s=W(a).norm;if(!s||!e.norm)return null;const n=e.norm.indexOf(s);if(n>=0)return{score:100+s.length,start:e.map[n],end:e.map[n+s.length-1]+1,ranges:[[e.map[n],e.map[n+s.length-1]+1]]};const o=qt(a);if(o.length>1&&o.every(r=>e.norm.includes(r))){const r=o.map(d=>{const c=e.norm.indexOf(d);return[e.map[c],e.map[c+d.length-1]+1]}).sort((d,c)=>d[0]-c[0]);return{score:70+o.length,start:r[0][0],end:r[r.length-1][1],ranges:r}}if(s.length>=3){const r=zt(s,e.norm),d=r/s.length;if(d>=.7&&r>=2){let c=0,l=-1,u=-1;for(let h=0;h<e.norm.length&&c<s.length;h+=1)e.norm[h]===s[c]&&(l<0&&(l=h),u=h,c+=1);if(l>=0)return{score:Math.round(40*d),start:e.map[l],end:e.map[u]+1,ranges:[[e.map[l],e.map[u]+1]]}}}return null}function Ot(t,a){const e=String(t||""),s=Math.max(0,a.start-16),n=Math.min(e.length,a.end+18),o=a.ranges.map(([c,l])=>[Math.max(c,s),Math.min(l,n)]).filter(([c,l])=>l>c).sort((c,l)=>c[0]-l[0]);let r=s>0?"…":"",d=s;for(const[c,l]of o)c>d&&(r+=i(e.slice(d,c))),r+=`<mark>${i(e.slice(c,l))}</mark>`,d=l;return d<n&&(r+=i(e.slice(d,n))),n<e.length&&(r+="…"),r}function p(t,a,e,s,n,o){const r=String(o||"").trim();r&&t.push({date:a.date,dayTitle:a.title,undated:!j(a.date),subjectId:e||"",subjectName:s||"",section:n||"",text:r})}function Pt(t,a){var s,n;const e=[];p(e,t,"","","日期",t.title),p(e,t,"","","摘要",t.summary),p(e,t,"","","日期",a.title);for(const o of["chinese","math","english"]){const r=(s=a.subjects)==null?void 0:s[o];if(!r)continue;const d=r.name||((n=k.find(c=>c.id===o))==null?void 0:n.name)||"";p(e,t,o,d,"科目",d),p(e,t,o,d,"说明",r.sourceNote),p(e,t,o,d,"说明",r.emptyTitle),p(e,t,o,d,"说明",r.emptyText);for(const c of r.sections||[]){if(p(e,t,o,d,c.title,c.title),p(e,t,o,d,c.title,c.text),!String(c.text||"").trim())for(const l of c.blocks||[]){const u=Array.isArray(l.runs)?l.runs.map(h=>(h==null?void 0:h.text)||"").join(""):l.text;p(e,t,o,d,c.title,u)}p(e,t,o,d,c.title,c.hint);for(const l of c.items||[])typeof l=="string"?p(e,t,o,d,c.title,l):(p(e,t,o,d,c.title,l.text),p(e,t,o,d,c.title,l.title),p(e,t,o,d,c.title,l.description),p(e,t,o,d,c.title,l.name));c.type==="feedback"&&(p(e,t,o,d,c.title,(c.praise||[]).join("、")),p(e,t,o,d,c.title,(c.review||[]).join("、")))}for(const c of r.images||[])p(e,t,o,d,"原图",c.alt),p(e,t,o,d,"原图",c.caption)}return e}function Kt(t){return t.date==="school-song"?"#/school-song":t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}function Wt(t){const a={date:"school-song",title:"英语校歌"},e=[];return p(e,a,"english","英语","英语校歌","英语校歌"),p(e,a,"english","英语","英语校歌",t.songTitle||"Freeze Dance Song"),p(e,a,"english","英语","英语校歌",t.audioTitle||"《Freeze Dance Song》"),p(e,a,"english","英语","英语校歌",t.lyrics),e}async function Yt(){const t=m||await g("data/days.json");m=t;const a=[];for(const s of Y(t.days)){const n=await g(s.file);a.push(...Pt(s,n))}const e=await g("data/school-song.json");return a.push(...Wt(e)),a}async function Ut(){const t=E.trim(),a=await Yt(),e=[],s=new Set;for(const r of a){const d=Rt(r.text,t);if(!d)continue;const c=`${r.date}|${r.subjectId}|${r.section}|${r.text}`;s.has(c)||(s.add(c),e.push({doc:r,match:d}))}e.sort((r,d)=>d.match.score-r.match.score||r.doc.date.localeCompare(d.doc.date)),document.title=`查找 ${t} · ${m.siteTitle}`;const n=S(),o=n.view==="home"?n.subject:"all";if(!e.length){f.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${i(t)}</p>
      </section>
      ${C(o)}
      <div class="search-empty">没有找到相近的内容</div>
    `;return}f.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${i(t)}」相近的内容，包含全部日期和科目。</p>
    </section>
    ${C(o)}
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:r,match:d})=>{const c=[r.dayTitle,r.subjectName,r.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${i(Kt(r))}">
              <p class="search-hit-meta">${i(c)}</p>
              <p>${Ot(r.text,d)}</p>
            </a>
          `}).join("")}
    </section>
  `}function R(t,{rerender:a=!0}={}){E=t,a&&N()}async function N(){var a;const t=S();try{if(E.trim())m=await g("data/days.json"),M(!0),H(t),await Ut();else if(t.view==="home"){const e=await g("data/days.json");if(m=e,M(!0),H(t),t.subject==="all")document.title=e.siteTitle,$t(e);else{const s=await dt(e,t.subject),n=((a=k.find(o=>o.id===t.subject))==null?void 0:a.name)||"科目";document.title=`全部${n} · ${e.siteTitle}`,wt(e,s,t.subject)}}else if(t.view==="school-song"){const e=await g("data/days.json");m=e;const s=await g("data/school-song.json");M(!0),H(t),document.title=`英语校歌 · ${e.siteTitle}`,yt(s)}else{const e=await g("data/days.json");m=e,M(!1),H(t);const s=e.days.find(n=>n.date===t.date);if(!s)f.innerHTML=`
          <a class="back-link" href="#/">← 返回日期列表</a>
          <div class="error-box">没有找到 ${i(t.date)} 的作业。</div>
        `;else{const n=await g(s.file);document.title=`${n.title} · ${e.siteTitle}`,Ct(n,t.subject)}}}catch(e){f.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${i(e.message)}</div>`}lt()}Ft();var Q;(Q=document.getElementById("calendar-toggle"))==null||Q.addEventListener("click",()=>{L(!w)});var V;(V=document.getElementById("calendar-close"))==null||V.addEventListener("click",()=>{L(!1)});var X;(X=document.getElementById("calendar-backdrop"))==null||X.addEventListener("click",()=>{L(!1)});D==null||D.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(a&&$){const e=new Date($.year,$.monthIndex+Number(a.dataset.calShift),1);$={year:e.getFullYear(),monthIndex:e.getMonth()},at();return}t.target.closest("a.cal-day")&&L(!1)});document.addEventListener("keydown",t=>{t.key==="Escape"&&w&&L(!1)});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),L(!1),x.clear(),E&&(E="",I=0),N()});N();
