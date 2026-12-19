(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function e(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=e(n);fetch(n.href,i)}})();const j=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],f=document.getElementById("app"),L=document.getElementById("calendar"),$=document.getElementById("lightbox"),T=new Map,V=["一","二","三","四","五","六","日"];let m=null,y=null,O="",S="";const p=document.getElementById("site-search"),M=document.getElementById("site-search-clear"),D=document.getElementById("search-bar");function G(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function w(t){return new URL(t,G()).href}function o(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function B(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(j.map(i=>i.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};const[s,n="all"]=e;return{view:"day",date:s,subject:a.has(n)?n:"all"}}function X(t){return t==="all"?"#/":`#/subject/${t}`}function K(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${j.map(a=>{const e=a.id===t?" is-active":"";return`<button class="tab${a.id==="all"?"":` ${a.id}`}${e}" type="button" data-home-filter="${a.id}">${a.name}</button>`}).join("")}
    </nav>
  `}function x(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function q(t){const a=t.filter(s=>x(s.date)).sort((s,n)=>n.date.localeCompare(s.date)),e=t.filter(s=>!x(s.date));return[...a,...e]}async function Z(t,a){const e=q(t.days).filter(n=>{var i;return!a||a==="all"||x(n.date)?!0:(((i=n.subjects)==null?void 0:i[a])||"empty")!=="empty"}),s=[];for(const n of e)s.push({entry:n,day:await v(n.file)});return s}function W(t,a,e){return`hw-check:${t}:${a}:${e}`}function N(t,a,e){try{return localStorage.getItem(W(t,a,e))==="1"}catch{return!1}}function tt(t,a,e,s){try{localStorage.setItem(W(t,a,e),s?"1":"0")}catch{}}async function v(t){if(T.has(t))return T.get(t);const a=await fetch(w(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return T.set(t,e),e}function et(t){return t==="ready"?"已录入":"待录入"}function R(t){return String(t).padStart(2,"0")}function Y(t,a,e){return`${t}-${R(a+1)}-${R(e)}`}function U(){const t=new Date;return Y(t.getFullYear(),t.getMonth(),t.getDate())}function at(t){return t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function nt(t){return[...t.days].map(a=>a.date).filter(a=>x(a)).sort().at(-1)}function st(t){if(!m)return;let a=nt(m)||U();t.view==="day"&&x(t.date)&&m.days.some(n=>n.date===t.date)&&(a=t.date);const[e,s]=a.split("-").map(Number);y={year:e,monthIndex:s-1}}function _(){if(!L||!m||!y)return;const t=B(),a=t.view==="day"?t.date:"",e=U(),s=new Map(m.days.filter(c=>x(c.date)).map(c=>[c.date,c])),{year:n,monthIndex:i}=y,l=(new Date(n,i,1).getDay()+6)%7,d=new Date(n,i+1,0).getDate(),r=[];for(let c=0;c<l;c+=1)r.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let c=1;c<=d;c+=1){const h=Y(n,i,c),b=s.get(h),g=["cal-day"];if(h===e&&g.push("is-today"),h===a&&g.push("is-viewing"),b){g.push("has-homework");const Q=`${h}，有作业`;r.push(`<a class="${g.join(" ")}" href="#/${o(h)}" aria-label="${o(Q)}"${h===a?' aria-current="date"':""}>${c}</a>`)}else g.push("is-empty"),r.push(`<span class="${g.join(" ")}" aria-label="${o(h)}，暂无作业">${c}</span>`)}L.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${n}年${i+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${V.map(c=>`<span>${c}</span>`).join("")}
    </div>
    <div class="cal-grid">${r.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function H(t){const a=at(t);(a!==O||!y)&&(st(t),O=a),_()}function it(t){const a=q(t.days);f.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${o(t.siteSubtitle)}</p>
    </section>
    ${K("all")}
    <section class="date-list" aria-label="按日期查看">
      ${a.map(e=>{const s=["chinese","math","english"].map(n=>{var r;const i=((r=e.subjects)==null?void 0:r[n])||"empty",l=j.find(c=>c.id===n).name;return`<span class="pill ${n}${i==="empty"?" muted":""}">${l} · ${et(i)}</span>`}).join("");return`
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
  `}function ot(t,a,e){var n;const s=((n=j.find(i=>i.id===e))==null?void 0:n.name)||"科目";f.innerHTML=`
    <section class="hero">
      <h1>全部${o(s)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${K(e)}
    ${a.map(({entry:i,day:l})=>`
          <section class="day-group">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${o(l.title)}</h2>
                ${i.badge?`<span class="badge">${o(i.badge)}</span>`:""}
              </div>
              <a href="#/${o(l.date)}/${o(e)}">查看当天</a>
            </div>
            ${A(l.subjects[e],l.date)}
          </section>
        `).join("")}
  `}function rt(t){return`
    <ol class="numbered">
      ${t.items.map(a=>`<li>${o(a)}</li>`).join("")}
    </ol>
  `}function ct(t){const a=(t.praise||[]).map(s=>`<span class="chip praise">${o(s)}</span>`).join(""),e=(t.review||[]).map(s=>`<span class="chip review">${o(s)}</span>`).join("");return`
    <p class="feedback">${o(t.text)}</p>
    ${a?`<p class="chip-label">全对表扬</p><div class="chip-row">${a}</div>`:""}
    ${e?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${e}</div>`:""}
  `}function lt(t,a,e){const s=t.items.filter(n=>N(a,e,n.id)).length;return`
    <p class="hint">${o(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${s} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map(n=>{const i=N(a,e,n.id);return`
            <li>
              <button
                class="check-row${i?" is-done":""}"
                type="button"
                data-check-date="${o(a)}"
                data-check-subject="${o(e)}"
                data-check-id="${o(n.id)}"
                aria-pressed="${i?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${i?"✓":""}</span>
                <span class="check-text">${o(n.text)}</span>
              </button>
            </li>
          `}).join("")}
    </ul>
  `}function dt(t,a){return`${t}-${a}`}function ut(t,a){return t.items.map(e=>{const s=dt(a,e.id);return`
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
          <audio id="audio-${o(s)}" controls preload="metadata" src="${o(w(e.src))}"></audio>
        </article>
      `}).join("")}function pt(t){return t.items.map(a=>`
        <article class="media-card">
          <h4>${o(a.title)}</h4>
          <p class="media-desc">${o(a.description||"")}</p>
          <video controls playsinline preload="metadata" src="${o(w(a.src))}"></video>
        </article>
      `).join("")}function ht(t){return t.items.map(a=>`
        <div class="file-row">
          <div>
            <strong>${o(a.name)}</strong>
            <p class="media-desc">${o(a.description||"")}</p>
            <p class="media-desc">${o(a.kind||"文件")}</p>
          </div>
          <div class="file-actions">
            <a href="${o(w(a.src))}" target="_blank" rel="noopener">打开</a>
            <a href="${o(w(a.src))}" download="${o(a.name||"attachment")}">下载</a>
          </div>
        </div>
      `).join("")}function ft(t){return t!=null&&t.length?`
    <div class="thumb-wrap">
      ${t.map((a,e)=>`
            <button
              class="thumb-btn"
              type="button"
              data-lightbox-src="${o(w(a.src))}"
              data-lightbox-alt="${o(a.alt||"作业原图")}"
            >
              <img src="${o(w(a.src))}" alt="${o(a.alt||"作业原图")}" />
              <span class="thumb-caption">
                <span>${o(a.caption||"查看原图")}</span>
                <span>点击放大</span>
              </span>
            </button>
          `).join("")}
    </div>
  `:""}function mt(t,a,e){let s="";return t.type==="numbered"?s=rt(t):t.type==="feedback"?s=ct(t):t.type==="checklist"?s=lt(t,a,e):t.type==="audio"?s=ut(t,a):t.type==="video"?s=pt(t):t.type==="files"?s=ht(t):t.type==="paragraph"&&(s=`<p>${o(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${o(t.title)}】</h3>
      ${s}
    </section>
  `}function $t(t){return`
    <article class="paper">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${o(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${o(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function A(t,a){if(!t||t.status==="empty")return $t(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${o(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${o(t.id)}">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(s=>mt(s,a,t.id)).join("")}
      ${ft(t.images)}
    </article>
  `}function bt(t,a){const e=j.map(n=>{const i=n.id===a?" is-active":"";return`<button class="tab${n.id==="all"?"":` ${n.id}`}${i}" type="button" data-tab="${n.id}">${n.name}</button>`}).join(""),s=a==="all"?["chinese","math","english"].map(n=>A(t.subjects[n],t.date)).join(""):A(t.subjects[a],t.date);f.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${o(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${s}
  `}function gt(t,a){if($.hidden=!1,$.innerHTML=`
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
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=$.querySelector(".lightbox-stage"),s=$.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function F(){$.hidden=!0,$.innerHTML="",document.body.style.overflow=""}function C(t){return document.getElementById(`audio-${t}`)}function k(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function P(t,a=!1){const e=C(t);if(e){a&&(e.currentTime=0);try{await e.play(),k(t,!0)}catch{e.controls=!0}}}function yt(){f.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&k(t.target.id.slice(6),!1)},!0),f.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&k(t.target.id.slice(6),!1)},!0),f.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&k(t.target.id.slice(6),!0)},!0),f.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=X(a.dataset.homeFilter);return}const e=t.target.closest("[data-tab]");if(e){const r=B(),c=e.dataset.tab==="all"?`#/${r.date}`:`#/${r.date}/${e.dataset.tab}`;window.location.hash=c;return}const s=t.target.closest("[data-check-id]");if(s){const r=s.dataset.checkDate,c=s.dataset.checkSubject,h=s.dataset.checkId,b=!N(r,c,h);tt(r,c,h,b);const g=window.scrollY;E().then(()=>window.scrollTo(0,g));return}const n=t.target.closest("[data-lightbox-src]");if(n){gt(n.dataset.lightboxSrc,n.dataset.lightboxAlt);return}const i=t.target.closest("[data-audio-play]");if(i){const r=i.dataset.audioPlay,c=C(r);c&&!c.paused?(c.pause(),k(r,!1)):P(r);return}const l=t.target.closest("[data-audio-replay]");if(l){P(l.dataset.audioReplay,!0);return}const d=t.target.closest("[data-audio-speed]");if(d){const r=C(d.dataset.audioSpeed);if(!r)return;r.playbackRate=Number(d.dataset.rate),d.parentElement.querySelectorAll("[data-audio-speed]").forEach(c=>{c.classList.toggle("is-active",c===d)})}}),$.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===$){F();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const s=$.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!$.hidden&&F()})}const J=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function I(t){const a=String(t||"");let e="";const s=[];for(let n=0;n<a.length;n+=1){const i=a[n];J.test(i)||(e+=i.toLowerCase(),s.push(n))}return{raw:a,norm:e,map:s}}function vt(t){return String(t||"").split(J).map(a=>I(a).norm).filter(Boolean)}function wt(t,a){let e=0;for(const s of a)if(s===t[e]&&(e+=1),e>=t.length)break;return e}function xt(t,a){const e=I(t),s=I(a).norm;if(!s||!e.norm)return null;const n=e.norm.indexOf(s);if(n>=0)return{score:100+s.length,start:e.map[n],end:e.map[n+s.length-1]+1,ranges:[[e.map[n],e.map[n+s.length-1]+1]]};const i=vt(a);if(i.length>1&&i.every(l=>e.norm.includes(l))){const l=i.map(d=>{const r=e.norm.indexOf(d);return[e.map[r],e.map[r+d.length-1]+1]}).sort((d,r)=>d[0]-r[0]);return{score:70+i.length,start:l[0][0],end:l[l.length-1][1],ranges:l}}if(s.length>=3){const l=wt(s,e.norm),d=l/s.length;if(d>=.7&&l>=2){let r=0,c=-1,h=-1;for(let b=0;b<e.norm.length&&r<s.length;b+=1)e.norm[b]===s[r]&&(c<0&&(c=b),h=b,r+=1);if(c>=0)return{score:Math.round(40*d),start:e.map[c],end:e.map[h]+1,ranges:[[e.map[c],e.map[h]+1]]}}}return null}function jt(t,a){const e=String(t||""),s=Math.max(0,a.start-16),n=Math.min(e.length,a.end+18),i=a.ranges.map(([r,c])=>[Math.max(r,s),Math.min(c,n)]).filter(([r,c])=>c>r).sort((r,c)=>r[0]-c[0]);let l=s>0?"…":"",d=s;for(const[r,c]of i)r>d&&(l+=o(e.slice(d,r))),l+=`<mark>${o(e.slice(r,c))}</mark>`,d=c;return d<n&&(l+=o(e.slice(d,n))),n<e.length&&(l+="…"),l}function u(t,a,e,s,n,i){const l=String(i||"").trim();l&&t.push({date:a.date,dayTitle:a.title,undated:!x(a.date),subjectId:e||"",subjectName:s||"",section:n||"",text:l})}function kt(t,a){var s,n;const e=[];u(e,t,"","","日期",t.title),u(e,t,"","","摘要",t.summary),u(e,t,"","","日期",a.title);for(const i of["chinese","math","english"]){const l=(s=a.subjects)==null?void 0:s[i];if(!l)continue;const d=l.name||((n=j.find(r=>r.id===i))==null?void 0:n.name)||"";u(e,t,i,d,"科目",d),u(e,t,i,d,"说明",l.sourceNote),u(e,t,i,d,"说明",l.emptyTitle),u(e,t,i,d,"说明",l.emptyText);for(const r of l.sections||[]){u(e,t,i,d,r.title,r.title),u(e,t,i,d,r.title,r.text),u(e,t,i,d,r.title,r.hint);for(const c of r.items||[])typeof c=="string"?u(e,t,i,d,r.title,c):(u(e,t,i,d,r.title,c.text),u(e,t,i,d,r.title,c.title),u(e,t,i,d,r.title,c.description),u(e,t,i,d,r.title,c.name));r.type==="feedback"&&(u(e,t,i,d,r.title,(r.praise||[]).join("、")),u(e,t,i,d,r.title,(r.review||[]).join("、")))}for(const r of l.images||[])u(e,t,i,d,"原图",r.alt),u(e,t,i,d,"原图",r.caption)}return e}function Lt(t){return t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}async function St(){const t=m||await v("data/days.json");m=t;const a=[];for(const e of q(t.days)){const s=await v(e.file);a.push(...kt(e,s))}return a}async function Et(){const t=S.trim(),a=await St(),e=[],s=new Set;for(const n of a){const i=xt(n.text,t);if(!i)continue;const l=`${n.date}|${n.subjectId}|${n.section}|${n.text}`;s.has(l)||(s.add(l),e.push({doc:n,match:i}))}if(e.sort((n,i)=>i.match.score-n.match.score||n.doc.date.localeCompare(i.doc.date)),document.title=`查找 ${t} · ${m.siteTitle}`,!e.length){f.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${o(t)}</p>
      </section>
      <div class="search-empty">没有找到相近的内容</div>
    `;return}f.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${o(t)}」相近的内容。</p>
    </section>
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:n,match:i})=>{const l=[n.dayTitle,n.subjectName,n.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${o(Lt(n))}">
              <p class="search-hit-meta">${o(l)}</p>
              <p>${jt(n.text,i)}</p>
            </a>
          `}).join("")}
    </section>
  `}function z(t,{rerender:a=!0}={}){S=t,p&&p.value!==t&&(p.value=t),a&&E()}async function E(){var a;const t=B();try{if(S.trim()){m=await v("data/days.json"),H(t),await Et();return}if(t.view==="home"){const i=await v("data/days.json");if(m=i,H(t),t.subject==="all"){document.title=i.siteTitle,it(i);return}const l=await Z(i,t.subject),d=((a=j.find(r=>r.id===t.subject))==null?void 0:a.name)||"科目";document.title=`全部${d} · ${i.siteTitle}`,ot(i,l,t.subject);return}const e=await v("data/days.json");m=e,H(t);const s=e.days.find(i=>i.date===t.date);if(!s){f.innerHTML=`
        <a class="back-link" href="#/">← 返回日期列表</a>
        <div class="error-box">没有找到 ${o(t.date)} 的作业。</div>
      `;return}const n=await v(s.file);document.title=`${n.title} · ${e.siteTitle}`,bt(n,t.subject)}catch(e){f.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${o(e.message)}</div>`}}yt();D==null||D.addEventListener("submit",t=>{t.preventDefault(),z((p==null?void 0:p.value)||"")});p==null||p.addEventListener("input",()=>{z(p.value)});M==null||M.addEventListener("click",()=>{z(""),p==null||p.focus()});L==null||L.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(!a||!y)return;const e=new Date(y.year,y.monthIndex+Number(a.dataset.calShift),1);y={year:e.getFullYear(),monthIndex:e.getMonth()},_()});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),S&&(S="",p&&(p.value="")),E()});E();
