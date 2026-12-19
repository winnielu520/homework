(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();const x=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],h=document.getElementById("app"),L=document.getElementById("calendar"),m=document.getElementById("lightbox"),H=new Map,V=["一","二","三","四","五","六","日"];let f=null,g=null,z="",j="",S=0,E=!1;function G(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function v(t){return new URL(t,G()).href}function i(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function T(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(x.map(o=>o.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};const[s,n="all"]=e;return{view:"day",date:s,subject:a.has(n)?n:"all"}}function X(t){return t==="all"?"#/":`#/subject/${t}`}function M(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${x.map(a=>{const e=a.id===t?" is-active":"";return`<button class="tab${a.id==="all"?"":` ${a.id}`}${e}" type="button" data-home-filter="${a.id}">${a.name}</button>`}).join("")}
    </nav>
  `}function Z(){return`
    <form class="search-bar" id="search-bar" role="search">
      <label class="search-label" for="site-search">查找全部作业</label>
      <div class="search-row">
        <input
          id="site-search"
          type="search"
          enterkeyhint="search"
          autocomplete="off"
          placeholder="输入关键字，查找语文、数学、英语"
          value="${i(j)}"
        />
        <button class="ghost-btn" type="button" id="site-search-clear">清除</button>
      </div>
    </form>
  `}function I(t){const a=document.getElementById("search-slot");if(a){if(!t){a.innerHTML="";return}a.innerHTML=Z(),tt()}}function tt(){const t=document.getElementById("search-bar"),a=document.getElementById("site-search"),e=document.getElementById("site-search-clear");t==null||t.addEventListener("submit",s=>{s.preventDefault(),N((a==null?void 0:a.value)||"")}),a==null||a.addEventListener("input",()=>{S=a.selectionStart??a.value.length,E=!0,N(a.value)}),e==null||e.addEventListener("click",()=>{S=0,E=!0,N("")})}function et(){if(!E)return;E=!1;const t=document.getElementById("site-search");if(!t)return;t.focus();const a=Math.min(S,t.value.length);t.setSelectionRange(a,a)}function w(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function q(t){const a=t.filter(s=>w(s.date)).sort((s,n)=>n.date.localeCompare(s.date)),e=t.filter(s=>!w(s.date));return[...a,...e]}async function at(t,a){const e=q(t.days).filter(n=>{var o;return!a||a==="all"||w(n.date)?!0:(((o=n.subjects)==null?void 0:o[a])||"empty")!=="empty"}),s=[];for(const n of e)s.push({entry:n,day:await y(n.file)});return s}function W(t,a,e){return`hw-check:${t}:${a}:${e}`}function A(t,a,e){try{return localStorage.getItem(W(t,a,e))==="1"}catch{return!1}}function st(t,a,e,s){try{localStorage.setItem(W(t,a,e),s?"1":"0")}catch{}}async function y(t){if(H.has(t))return H.get(t);const a=await fetch(v(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return H.set(t,e),e}function nt(t){return t==="ready"?"已录入":"待录入"}function O(t){return String(t).padStart(2,"0")}function Y(t,a,e){return`${t}-${O(a+1)}-${O(e)}`}function U(){const t=new Date;return Y(t.getFullYear(),t.getMonth(),t.getDate())}function ot(t){return t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function it(t){return[...t.days].map(a=>a.date).filter(a=>w(a)).sort().at(-1)}function rt(t){if(!f)return;let a=it(f)||U();t.view==="day"&&w(t.date)&&f.days.some(n=>n.date===t.date)&&(a=t.date);const[e,s]=a.split("-").map(Number);g={year:e,monthIndex:s-1}}function _(){if(!L||!f||!g)return;const t=T(),a=t.view==="day"?t.date:"",e=U(),s=new Map(f.days.filter(l=>w(l.date)).map(l=>[l.date,l])),{year:n,monthIndex:o}=g,c=(new Date(n,o,1).getDay()+6)%7,d=new Date(n,o+1,0).getDate(),r=[];for(let l=0;l<c;l+=1)r.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let l=1;l<=d;l+=1){const p=Y(n,o,l),b=s.get(p),$=["cal-day"];if(p===e&&$.push("is-today"),p===a&&$.push("is-viewing"),b){$.push("has-homework");const Q=`${p}，有作业`;r.push(`<a class="${$.join(" ")}" href="#/${i(p)}" aria-label="${i(Q)}"${p===a?' aria-current="date"':""}>${l}</a>`)}else $.push("is-empty"),r.push(`<span class="${$.join(" ")}" aria-label="${i(p)}，暂无作业">${l}</span>`)}L.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${n}年${o+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${V.map(l=>`<span>${l}</span>`).join("")}
    </div>
    <div class="cal-grid">${r.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function C(t){const a=ot(t);(a!==z||!g)&&(rt(t),z=a),_()}function ct(t){const a=q(t.days);h.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${i(t.siteSubtitle)}</p>
    </section>
    ${M("all")}
    <section class="date-list" aria-label="按日期查看">
      ${a.map(e=>{const s=["chinese","math","english"].map(n=>{var r;const o=((r=e.subjects)==null?void 0:r[n])||"empty",c=x.find(l=>l.id===n).name;return`<span class="pill ${n}${o==="empty"?" muted":""}">${c} · ${nt(o)}</span>`}).join("");return`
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
  `}function lt(t,a,e){var n;const s=((n=x.find(o=>o.id===e))==null?void 0:n.name)||"科目";h.innerHTML=`
    <section class="hero">
      <h1>全部${i(s)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${M(e)}
    ${a.map(({entry:o,day:c})=>`
          <section class="day-group">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${i(c.title)}</h2>
                ${o.badge?`<span class="badge">${i(o.badge)}</span>`:""}
              </div>
              <a href="#/${i(c.date)}/${i(e)}">查看当天</a>
            </div>
            ${B(c.subjects[e],c.date)}
          </section>
        `).join("")}
  `}function dt(t){return`
    <ol class="numbered">
      ${t.items.map(a=>`<li>${i(a)}</li>`).join("")}
    </ol>
  `}function ut(t){const a=(t.praise||[]).map(s=>`<span class="chip praise">${i(s)}</span>`).join(""),e=(t.review||[]).map(s=>`<span class="chip review">${i(s)}</span>`).join("");return`
    <p class="feedback">${i(t.text)}</p>
    ${a?`<p class="chip-label">全对表扬</p><div class="chip-row">${a}</div>`:""}
    ${e?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${e}</div>`:""}
  `}function pt(t,a,e){const s=t.items.filter(n=>A(a,e,n.id)).length;return`
    <p class="hint">${i(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${s} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map((n,o)=>{const c=A(a,e,n.id);return`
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
  `}function ht(t,a){return`${t}-${a}`}function ft(t,a){return t.items.map(e=>{const s=ht(a,e.id);return`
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
      `}).join("")}function mt(t){return t.items.map(a=>`
        <article class="media-card">
          <h4>${i(a.title)}</h4>
          <p class="media-desc">${i(a.description||"")}</p>
          <video controls playsinline preload="metadata" src="${i(v(a.src))}"></video>
        </article>
      `).join("")}function bt(t){return t.items.map(a=>`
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
      `).join("")}function $t(t){return t!=null&&t.length?`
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
  `:""}function gt(t,a,e){let s="";return t.type==="numbered"?s=dt(t):t.type==="feedback"?s=ut(t):t.type==="checklist"?s=pt(t,a,e):t.type==="audio"?s=ft(t,a):t.type==="video"?s=mt(t):t.type==="files"?s=bt(t):t.type==="paragraph"&&(s=`<p>${i(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${i(t.title)}】</h3>
      ${s}
    </section>
  `}function yt(t){return`
    <article class="paper">
      <div class="subject-head ${i(t.id)}">
        <h2>${i(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${i(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${i(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function B(t,a){if(!t||t.status==="empty")return yt(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${i(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${i(t.id)}">
      <div class="subject-head ${i(t.id)}">
        <h2>${i(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(s=>gt(s,a,t.id)).join("")}
      ${$t(t.images)}
    </article>
  `}function vt(t,a){const e=x.map(n=>{const o=n.id===a?" is-active":"";return`<button class="tab${n.id==="all"?"":` ${n.id}`}${o}" type="button" data-tab="${n.id}">${n.name}</button>`}).join(""),s=a==="all"?["chinese","math","english"].map(n=>B(t.subjects[n],t.date)).join(""):B(t.subjects[a],t.date);h.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${i(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${s}
  `}function wt(t,a){if(m.hidden=!1,m.innerHTML=`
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
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=m.querySelector(".lightbox-stage"),s=m.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function P(){m.hidden=!0,m.innerHTML="",document.body.style.overflow=""}function F(t){return document.getElementById(`audio-${t}`)}function k(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function K(t,a=!1){const e=F(t);if(e){a&&(e.currentTime=0);try{await e.play(),k(t,!0)}catch{e.controls=!0}}}function xt(){h.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&k(t.target.id.slice(6),!1)},!0),h.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&k(t.target.id.slice(6),!1)},!0),h.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&k(t.target.id.slice(6),!0)},!0),h.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=X(a.dataset.homeFilter);return}const e=t.target.closest("[data-tab]");if(e){const r=T(),l=e.dataset.tab==="all"?`#/${r.date}`:`#/${r.date}/${e.dataset.tab}`;window.location.hash=l;return}const s=t.target.closest("[data-check-id]");if(s){const r=s.dataset.checkDate,l=s.dataset.checkSubject,p=s.dataset.checkId,b=!A(r,l,p);st(r,l,p,b);const $=window.scrollY;D().then(()=>window.scrollTo(0,$));return}const n=t.target.closest("[data-lightbox-src]");if(n){wt(n.dataset.lightboxSrc,n.dataset.lightboxAlt);return}const o=t.target.closest("[data-audio-play]");if(o){const r=o.dataset.audioPlay,l=F(r);l&&!l.paused?(l.pause(),k(r,!1)):K(r);return}const c=t.target.closest("[data-audio-replay]");if(c){K(c.dataset.audioReplay,!0);return}const d=t.target.closest("[data-audio-speed]");if(d){const r=F(d.dataset.audioSpeed);if(!r)return;r.playbackRate=Number(d.dataset.rate),d.parentElement.querySelectorAll("[data-audio-speed]").forEach(l=>{l.classList.toggle("is-active",l===d)})}}),m.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===m){P();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const s=m.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!m.hidden&&P()})}const J=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function R(t){const a=String(t||"");let e="";const s=[];for(let n=0;n<a.length;n+=1){const o=a[n];J.test(o)||(e+=o.toLowerCase(),s.push(n))}return{raw:a,norm:e,map:s}}function jt(t){return String(t||"").split(J).map(a=>R(a).norm).filter(Boolean)}function kt(t,a){let e=0;for(const s of a)if(s===t[e]&&(e+=1),e>=t.length)break;return e}function Lt(t,a){const e=R(t),s=R(a).norm;if(!s||!e.norm)return null;const n=e.norm.indexOf(s);if(n>=0)return{score:100+s.length,start:e.map[n],end:e.map[n+s.length-1]+1,ranges:[[e.map[n],e.map[n+s.length-1]+1]]};const o=jt(a);if(o.length>1&&o.every(c=>e.norm.includes(c))){const c=o.map(d=>{const r=e.norm.indexOf(d);return[e.map[r],e.map[r+d.length-1]+1]}).sort((d,r)=>d[0]-r[0]);return{score:70+o.length,start:c[0][0],end:c[c.length-1][1],ranges:c}}if(s.length>=3){const c=kt(s,e.norm),d=c/s.length;if(d>=.7&&c>=2){let r=0,l=-1,p=-1;for(let b=0;b<e.norm.length&&r<s.length;b+=1)e.norm[b]===s[r]&&(l<0&&(l=b),p=b,r+=1);if(l>=0)return{score:Math.round(40*d),start:e.map[l],end:e.map[p]+1,ranges:[[e.map[l],e.map[p]+1]]}}}return null}function St(t,a){const e=String(t||""),s=Math.max(0,a.start-16),n=Math.min(e.length,a.end+18),o=a.ranges.map(([r,l])=>[Math.max(r,s),Math.min(l,n)]).filter(([r,l])=>l>r).sort((r,l)=>r[0]-l[0]);let c=s>0?"…":"",d=s;for(const[r,l]of o)r>d&&(c+=i(e.slice(d,r))),c+=`<mark>${i(e.slice(r,l))}</mark>`,d=l;return d<n&&(c+=i(e.slice(d,n))),n<e.length&&(c+="…"),c}function u(t,a,e,s,n,o){const c=String(o||"").trim();c&&t.push({date:a.date,dayTitle:a.title,undated:!w(a.date),subjectId:e||"",subjectName:s||"",section:n||"",text:c})}function Et(t,a){var s,n;const e=[];u(e,t,"","","日期",t.title),u(e,t,"","","摘要",t.summary),u(e,t,"","","日期",a.title);for(const o of["chinese","math","english"]){const c=(s=a.subjects)==null?void 0:s[o];if(!c)continue;const d=c.name||((n=x.find(r=>r.id===o))==null?void 0:n.name)||"";u(e,t,o,d,"科目",d),u(e,t,o,d,"说明",c.sourceNote),u(e,t,o,d,"说明",c.emptyTitle),u(e,t,o,d,"说明",c.emptyText);for(const r of c.sections||[]){u(e,t,o,d,r.title,r.title),u(e,t,o,d,r.title,r.text),u(e,t,o,d,r.title,r.hint);for(const l of r.items||[])typeof l=="string"?u(e,t,o,d,r.title,l):(u(e,t,o,d,r.title,l.text),u(e,t,o,d,r.title,l.title),u(e,t,o,d,r.title,l.description),u(e,t,o,d,r.title,l.name));r.type==="feedback"&&(u(e,t,o,d,r.title,(r.praise||[]).join("、")),u(e,t,o,d,r.title,(r.review||[]).join("、")))}for(const r of c.images||[])u(e,t,o,d,"原图",r.alt),u(e,t,o,d,"原图",r.caption)}return e}function Mt(t){return t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}async function Tt(){const t=f||await y("data/days.json");f=t;const a=[];for(const e of q(t.days)){const s=await y(e.file);a.push(...Et(e,s))}return a}async function Dt(){const t=j.trim(),a=await Tt(),e=[],s=new Set;for(const c of a){const d=Lt(c.text,t);if(!d)continue;const r=`${c.date}|${c.subjectId}|${c.section}|${c.text}`;s.has(r)||(s.add(r),e.push({doc:c,match:d}))}e.sort((c,d)=>d.match.score-c.match.score||c.doc.date.localeCompare(d.doc.date)),document.title=`查找 ${t} · ${f.siteTitle}`;const n=T(),o=n.view==="home"?n.subject:"all";if(!e.length){h.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${i(t)}</p>
      </section>
      ${M(o)}
      <div class="search-empty">没有找到相近的内容</div>
    `;return}h.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${i(t)}」相近的内容，包含全部日期和科目。</p>
    </section>
    ${M(o)}
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:c,match:d})=>{const r=[c.dayTitle,c.subjectName,c.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${i(Mt(c))}">
              <p class="search-hit-meta">${i(r)}</p>
              <p>${St(c.text,d)}</p>
            </a>
          `}).join("")}
    </section>
  `}function N(t,{rerender:a=!0}={}){j=t,a&&D()}async function D(){var a;const t=T();try{if(j.trim())f=await y("data/days.json"),I(!0),C(t),await Dt();else if(t.view==="home"){const e=await y("data/days.json");if(f=e,I(!0),C(t),t.subject==="all")document.title=e.siteTitle,ct(e);else{const s=await at(e,t.subject),n=((a=x.find(o=>o.id===t.subject))==null?void 0:a.name)||"科目";document.title=`全部${n} · ${e.siteTitle}`,lt(e,s,t.subject)}}else{const e=await y("data/days.json");f=e,I(!1),C(t);const s=e.days.find(n=>n.date===t.date);if(!s)h.innerHTML=`
          <a class="back-link" href="#/">← 返回日期列表</a>
          <div class="error-box">没有找到 ${i(t.date)} 的作业。</div>
        `;else{const n=await y(s.file);document.title=`${n.title} · ${e.siteTitle}`,vt(n,t.subject)}}}catch(e){h.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${i(e.message)}</div>`}et()}xt();L==null||L.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(!a||!g)return;const e=new Date(g.year,g.monthIndex+Number(a.dataset.calShift),1);g={year:e.getFullYear(),monthIndex:e.getMonth()},_()});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),j&&(j="",S=0),D()});D();
