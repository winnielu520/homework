(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();const j=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],h=document.getElementById("app"),T=document.getElementById("calendar"),b=document.getElementById("lightbox"),z=new Map,nt=["一","二","三","四","五","六","日"];let m=null,$=null,U="",w=!1,E="",B=0,C=!1;const x=new Set;function ot(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function v(t){return new URL(t,ot()).href}function i(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function S(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(j.map(o=>o.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};if(e[0]==="school-song")return{view:"school-song"};const[s,n="all"]=e;return{view:"day",date:s,subject:a.has(n)?n:"all"}}function it(t){return t==="all"?"#/":`#/subject/${t}`}function A(t){return`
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
          value="${i(E)}"
        />
        <button class="ghost-btn" type="button" id="site-search-clear">清除</button>
      </div>
    </form>
  `}function M(t){const a=document.getElementById("search-slot");if(a){if(!t){a.innerHTML="";return}a.innerHTML=ct(),rt()}}function rt(){const t=document.getElementById("search-bar"),a=document.getElementById("site-search"),e=document.getElementById("site-search-clear");t==null||t.addEventListener("submit",s=>{s.preventDefault(),O((a==null?void 0:a.value)||"")}),a==null||a.addEventListener("input",()=>{B=a.selectionStart??a.value.length,C=!0,O(a.value)}),e==null||e.addEventListener("click",()=>{B=0,C=!0,O("")})}function lt(){if(!C)return;C=!1;const t=document.getElementById("site-search");if(!t)return;t.focus();const a=Math.min(B,t.value.length);t.setSelectionRange(a,a)}function k(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function Y(t){const a=t.filter(s=>k(s.date)).sort((s,n)=>n.date.localeCompare(s.date)),e=t.filter(s=>!k(s.date));return[...a,...e]}async function dt(t,a){const e=Y(t.days).filter(n=>{var o;return!a||a==="all"||k(n.date)?!0:(((o=n.subjects)==null?void 0:o[a])||"empty")!=="empty"}),s=[];for(const n of e)s.push({entry:n,day:await g(n.file)});return s}function Z(t,a,e){return`hw-check:${t}:${a}:${e}`}function R(t,a,e){try{return localStorage.getItem(Z(t,a,e))==="1"}catch{return!1}}function ut(t,a,e,s){try{localStorage.setItem(Z(t,a,e),s?"1":"0")}catch{}}async function g(t){if(z.has(t))return z.get(t);const a=await fetch(v(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return z.set(t,e),e}function pt(t){return t==="ready"?"已录入":"待录入"}function _(t){return String(t).padStart(2,"0")}function tt(t,a,e){return`${t}-${_(a+1)}-${_(e)}`}function et(){const t=new Date;return tt(t.getFullYear(),t.getMonth(),t.getDate())}function ht(t){return t.view==="school-song"?"school-song":t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function ft(t){return[...t.days].map(a=>a.date).filter(a=>k(a)).sort().at(-1)}function mt(t){if(!m)return;let a=ft(m)||et();t.view==="day"&&k(t.date)&&m.days.some(n=>n.date===t.date)&&(a=t.date);const[e,s]=a.split("-").map(Number);$={year:e,monthIndex:s-1}}function L(t){w=!!t;const a=document.getElementById("calendar-panel"),e=document.getElementById("calendar-backdrop"),s=document.getElementById("calendar-toggle");a&&(a.hidden=!w),e&&(e.hidden=!w),s&&s.setAttribute("aria-expanded",w?"true":"false"),document.body.classList.toggle("calendar-open",w)}function at(){if(!T||!m||!$)return;const t=S(),a=t.view==="day"?t.date:"",e=et(),s=new Map(m.days.filter(l=>k(l.date)).map(l=>[l.date,l])),{year:n,monthIndex:o}=$,c=(new Date(n,o,1).getDay()+6)%7,d=new Date(n,o+1,0).getDate(),r=[];for(let l=0;l<c;l+=1)r.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let l=1;l<=d;l+=1){const u=tt(n,o,l),f=s.get(u),y=["cal-day"];if(u===e&&y.push("is-today"),u===a&&y.push("is-viewing"),f){y.push("has-homework");const N=`${u}，有作业`;r.push(`<a class="${y.join(" ")}" href="#/${i(u)}" aria-label="${i(N)}"${u===a?' aria-current="date"':""}>${l}</a>`)}else y.push("is-empty"),r.push(`<span class="${y.join(" ")}" aria-label="${i(u)}，暂无作业">${l}</span>`)}T.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${n}年${o+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${nt.map(l=>`<span>${l}</span>`).join("")}
    </div>
    <div class="cal-grid">${r.join("")}</div>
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
  `}function yt(t){h.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="hero">
      <h1>英语校歌</h1>
      <p>《Freeze Dance Song》</p>
    </section>
    ${bt(t)}
  `}function $t(t){const a=Y(t.days);h.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${i(t.siteSubtitle)}</p>
    </section>
    ${A("all")}
    <section class="date-list" aria-label="按日期查看">
      ${a.map(e=>{const s=["chinese","math","english"].map(n=>{var r;const o=((r=e.subjects)==null?void 0:r[n])||"empty",c=j.find(l=>l.id===n).name;return`<span class="pill ${n}${o==="empty"?" muted":""}">${c} · ${pt(o)}</span>`}).join("");return`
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
  `}function vt(t,a){var e;return(((e=t.subjects)==null?void 0:e[a])||"empty")==="ready"}function I(t,a){return`${t}:${a}`}function q(t,a){if(!t)return;const e=t.querySelector(".day-group-body"),s=t.querySelector("[data-toggle-day]");t.classList.toggle("is-open",a),e&&(e.hidden=!a),s&&(s.setAttribute("aria-expanded",a?"true":"false"),s.textContent=a?"收起":"展开")}function wt(t,a,e){var n;const s=((n=j.find(o=>o.id===e))==null?void 0:n.name)||"科目";h.innerHTML=`
    <section class="hero">
      <h1>全部${i(s)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${A(e)}
    ${e==="english"?gt():""}
    <div class="subject-fold-actions">
      <button class="ghost-btn" type="button" data-expand-all>全部展开</button>
      <button class="ghost-btn" type="button" data-collapse-all>全部收起</button>
    </div>
    ${a.map(({entry:o,day:c})=>{const d=vt(o,e),r=d&&x.has(I(e,c.date));return`
          <section class="day-group${r?" is-open":""}" data-day-group="${i(c.date)}">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${i(c.title)}</h2>
                ${o.badge?`<span class="badge">${i(o.badge)}</span>`:""}
                <span class="day-homework-flag ${d?"has-homework":"no-homework"}">${d?"有作业":"没作业"}</span>
              </div>
              <div class="day-group-actions">
                ${d?`<button class="ghost-btn day-fold-btn" type="button" data-toggle-day="${i(c.date)}" aria-expanded="${r?"true":"false"}">${r?"收起":"展开"}</button>`:""}
                <a href="#/${i(c.date)}/${i(e)}">查看当天</a>
              </div>
            </div>
            ${d?`<div class="day-group-body"${r?"":" hidden"}>${P(c.subjects[e],c.date)}</div>`:""}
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
  `}function kt(t,a,e){const s=t.items.filter(n=>R(a,e,n.id)).length;return`
    <p class="hint">${i(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${s} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map((n,o)=>{const c=R(a,e,n.id);return`
            <li>
              <button
                class="check-row${c?" is-done":""}"
                type="button"
                data-check-date="${i(a)}"
                data-check-subject="${i(e)}"
                data-check-id="${i(n.id)}"
                aria-pressed="${c?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${c?"✓":""}</span>
                <span class="check-num">${o+1}.</span>
                <span class="check-text">${i(n.text)}</span>
              </button>
            </li>
          `}).join("")}
    </ul>
  `}function jt(t,a){return`${t}-${a}`}function Et(t,a){return t.items.map(e=>{const s=jt(a,e.id);return`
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
      `).join("")}function Dt(t){return t.items.map(a=>`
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
      `).join("")}function Tt(t){return t!=null&&t.length?`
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
  `:""}function Mt(t,a,e){let s="";return t.type==="numbered"?s=xt(t):t.type==="feedback"?s=St(t):t.type==="checklist"?s=kt(t,a,e):t.type==="audio"?s=Et(t,a):t.type==="video"?s=Lt(t):t.type==="files"?s=Dt(t):t.type==="paragraph"&&(s=`<p>${i(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${i(t.title)}】</h3>
      ${s}
    </section>
  `}function Ht(t){return`
    <article class="paper">
      <div class="subject-head ${i(t.id)}">
        <h2>${i(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${i(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${i(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function P(t,a){if(!t||t.status==="empty")return Ht(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${i(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${i(t.id)}">
      <div class="subject-head ${i(t.id)}">
        <h2>${i(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(s=>Mt(s,a,t.id)).join("")}
      ${Tt(t.images)}
    </article>
  `}function It(t,a){const e=j.map(n=>{const o=n.id===a?" is-active":"";return`<button class="tab${n.id==="all"?"":` ${n.id}`}${o}" type="button" data-tab="${n.id}">${n.name}</button>`}).join(""),s=a==="all"?["chinese","math","english"].map(n=>P(t.subjects[n],t.date)).join(""):P(t.subjects[a],t.date);h.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${i(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${s}
  `}function Bt(t,a){if(b.hidden=!1,b.innerHTML=`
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
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=b.querySelector(".lightbox-stage"),s=b.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function G(){b.hidden=!0,b.innerHTML="",document.body.style.overflow=""}function K(t){return document.getElementById(`audio-${t}`)}function D(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function J(t,a=!1){const e=K(t);if(e){a&&(e.currentTime=0);try{await e.play(),D(t,!0)}catch{e.controls=!0}}}function Ct(){h.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&D(t.target.id.slice(6),!1)},!0),h.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&D(t.target.id.slice(6),!1)},!0),h.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&D(t.target.id.slice(6),!0)},!0),h.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=it(a.dataset.homeFilter);return}const e=t.target.closest("[data-toggle-day]");if(e){const l=S(),u=I(l.subject,e.dataset.toggleDay),f=!x.has(u);f?x.add(u):x.delete(u),q(e.closest(".day-group"),f);return}if(t.target.closest("[data-expand-all]")){const l=S();h.querySelectorAll(".day-group").forEach(u=>{u.querySelector("[data-toggle-day]")&&(x.add(I(l.subject,u.dataset.dayGroup)),q(u,!0))});return}if(t.target.closest("[data-collapse-all]")){const l=S();h.querySelectorAll(".day-group").forEach(u=>{x.delete(I(l.subject,u.dataset.dayGroup)),q(u,!1)});return}const s=t.target.closest("[data-tab]");if(s){const l=S(),u=s.dataset.tab==="all"?`#/${l.date}`:`#/${l.date}/${s.dataset.tab}`;window.location.hash=u;return}const n=t.target.closest("[data-check-id]");if(n){const l=n.dataset.checkDate,u=n.dataset.checkSubject,f=n.dataset.checkId,y=!R(l,u,f);ut(l,u,f,y);const N=window.scrollY;F().then(()=>window.scrollTo(0,N));return}const o=t.target.closest("[data-lightbox-src]");if(o){Bt(o.dataset.lightboxSrc,o.dataset.lightboxAlt);return}const c=t.target.closest("[data-audio-play]");if(c){const l=c.dataset.audioPlay,u=K(l);u&&!u.paused?(u.pause(),D(l,!1)):J(l);return}const d=t.target.closest("[data-audio-replay]");if(d){J(d.dataset.audioReplay,!0);return}const r=t.target.closest("[data-audio-speed]");if(r){const l=K(r.dataset.audioSpeed);if(!l)return;l.playbackRate=Number(r.dataset.rate),r.parentElement.querySelectorAll("[data-audio-speed]").forEach(u=>{u.classList.toggle("is-active",u===r)})}}),b.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===b){G();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const s=b.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!b.hidden&&G()})}const st=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function W(t){const a=String(t||"");let e="";const s=[];for(let n=0;n<a.length;n+=1){const o=a[n];st.test(o)||(e+=o.toLowerCase(),s.push(n))}return{raw:a,norm:e,map:s}}function At(t){return String(t||"").split(st).map(a=>W(a).norm).filter(Boolean)}function Ft(t,a){let e=0;for(const s of a)if(s===t[e]&&(e+=1),e>=t.length)break;return e}function Nt(t,a){const e=W(t),s=W(a).norm;if(!s||!e.norm)return null;const n=e.norm.indexOf(s);if(n>=0)return{score:100+s.length,start:e.map[n],end:e.map[n+s.length-1]+1,ranges:[[e.map[n],e.map[n+s.length-1]+1]]};const o=At(a);if(o.length>1&&o.every(c=>e.norm.includes(c))){const c=o.map(d=>{const r=e.norm.indexOf(d);return[e.map[r],e.map[r+d.length-1]+1]}).sort((d,r)=>d[0]-r[0]);return{score:70+o.length,start:c[0][0],end:c[c.length-1][1],ranges:c}}if(s.length>=3){const c=Ft(s,e.norm),d=c/s.length;if(d>=.7&&c>=2){let r=0,l=-1,u=-1;for(let f=0;f<e.norm.length&&r<s.length;f+=1)e.norm[f]===s[r]&&(l<0&&(l=f),u=f,r+=1);if(l>=0)return{score:Math.round(40*d),start:e.map[l],end:e.map[u]+1,ranges:[[e.map[l],e.map[u]+1]]}}}return null}function zt(t,a){const e=String(t||""),s=Math.max(0,a.start-16),n=Math.min(e.length,a.end+18),o=a.ranges.map(([r,l])=>[Math.max(r,s),Math.min(l,n)]).filter(([r,l])=>l>r).sort((r,l)=>r[0]-l[0]);let c=s>0?"…":"",d=s;for(const[r,l]of o)r>d&&(c+=i(e.slice(d,r))),c+=`<mark>${i(e.slice(r,l))}</mark>`,d=l;return d<n&&(c+=i(e.slice(d,n))),n<e.length&&(c+="…"),c}function p(t,a,e,s,n,o){const c=String(o||"").trim();c&&t.push({date:a.date,dayTitle:a.title,undated:!k(a.date),subjectId:e||"",subjectName:s||"",section:n||"",text:c})}function qt(t,a){var s,n;const e=[];p(e,t,"","","日期",t.title),p(e,t,"","","摘要",t.summary),p(e,t,"","","日期",a.title);for(const o of["chinese","math","english"]){const c=(s=a.subjects)==null?void 0:s[o];if(!c)continue;const d=c.name||((n=j.find(r=>r.id===o))==null?void 0:n.name)||"";p(e,t,o,d,"科目",d),p(e,t,o,d,"说明",c.sourceNote),p(e,t,o,d,"说明",c.emptyTitle),p(e,t,o,d,"说明",c.emptyText);for(const r of c.sections||[]){p(e,t,o,d,r.title,r.title),p(e,t,o,d,r.title,r.text),p(e,t,o,d,r.title,r.hint);for(const l of r.items||[])typeof l=="string"?p(e,t,o,d,r.title,l):(p(e,t,o,d,r.title,l.text),p(e,t,o,d,r.title,l.title),p(e,t,o,d,r.title,l.description),p(e,t,o,d,r.title,l.name));r.type==="feedback"&&(p(e,t,o,d,r.title,(r.praise||[]).join("、")),p(e,t,o,d,r.title,(r.review||[]).join("、")))}for(const r of c.images||[])p(e,t,o,d,"原图",r.alt),p(e,t,o,d,"原图",r.caption)}return e}function Ot(t){return t.date==="school-song"?"#/school-song":t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}function Rt(t){const a={date:"school-song",title:"英语校歌"},e=[];return p(e,a,"english","英语","英语校歌","英语校歌"),p(e,a,"english","英语","英语校歌",t.songTitle||"Freeze Dance Song"),p(e,a,"english","英语","英语校歌",t.audioTitle||"《Freeze Dance Song》"),p(e,a,"english","英语","英语校歌",t.lyrics),e}async function Pt(){const t=m||await g("data/days.json");m=t;const a=[];for(const s of Y(t.days)){const n=await g(s.file);a.push(...qt(s,n))}const e=await g("data/school-song.json");return a.push(...Rt(e)),a}async function Kt(){const t=E.trim(),a=await Pt(),e=[],s=new Set;for(const c of a){const d=Nt(c.text,t);if(!d)continue;const r=`${c.date}|${c.subjectId}|${c.section}|${c.text}`;s.has(r)||(s.add(r),e.push({doc:c,match:d}))}e.sort((c,d)=>d.match.score-c.match.score||c.doc.date.localeCompare(d.doc.date)),document.title=`查找 ${t} · ${m.siteTitle}`;const n=S(),o=n.view==="home"?n.subject:"all";if(!e.length){h.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${i(t)}</p>
      </section>
      ${A(o)}
      <div class="search-empty">没有找到相近的内容</div>
    `;return}h.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${i(t)}」相近的内容，包含全部日期和科目。</p>
    </section>
    ${A(o)}
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:c,match:d})=>{const r=[c.dayTitle,c.subjectName,c.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${i(Ot(c))}">
              <p class="search-hit-meta">${i(r)}</p>
              <p>${zt(c.text,d)}</p>
            </a>
          `}).join("")}
    </section>
  `}function O(t,{rerender:a=!0}={}){E=t,a&&F()}async function F(){var a;const t=S();try{if(E.trim())m=await g("data/days.json"),M(!0),H(t),await Kt();else if(t.view==="home"){const e=await g("data/days.json");if(m=e,M(!0),H(t),t.subject==="all")document.title=e.siteTitle,$t(e);else{const s=await dt(e,t.subject),n=((a=j.find(o=>o.id===t.subject))==null?void 0:a.name)||"科目";document.title=`全部${n} · ${e.siteTitle}`,wt(e,s,t.subject)}}else if(t.view==="school-song"){const e=await g("data/days.json");m=e;const s=await g("data/school-song.json");M(!0),H(t),document.title=`英语校歌 · ${e.siteTitle}`,yt(s)}else{const e=await g("data/days.json");m=e,M(!1),H(t);const s=e.days.find(n=>n.date===t.date);if(!s)h.innerHTML=`
          <a class="back-link" href="#/">← 返回日期列表</a>
          <div class="error-box">没有找到 ${i(t.date)} 的作业。</div>
        `;else{const n=await g(s.file);document.title=`${n.title} · ${e.siteTitle}`,It(n,t.subject)}}}catch(e){h.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${i(e.message)}</div>`}lt()}Ct();var Q;(Q=document.getElementById("calendar-toggle"))==null||Q.addEventListener("click",()=>{L(!w)});var V;(V=document.getElementById("calendar-close"))==null||V.addEventListener("click",()=>{L(!1)});var X;(X=document.getElementById("calendar-backdrop"))==null||X.addEventListener("click",()=>{L(!1)});T==null||T.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(a&&$){const e=new Date($.year,$.monthIndex+Number(a.dataset.calShift),1);$={year:e.getFullYear(),monthIndex:e.getMonth()},at();return}t.target.closest("a.cal-day")&&L(!1)});document.addEventListener("keydown",t=>{t.key==="Escape"&&w&&L(!1)});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),L(!1),x.clear(),E&&(E="",B=0),F()});F();
