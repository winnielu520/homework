(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const k=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],h=document.getElementById("app"),E=document.getElementById("calendar"),g=document.getElementById("lightbox"),A=new Map,et=["一","二","三","四","五","六","日"];let f=null,y=null,P="",w=!1,S="",D=0,I=!1;function at(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function v(t){return new URL(t,at()).href}function i(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(k.map(o=>o.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};if(e[0]==="school-song")return{view:"school-song"};const[n,s="all"]=e;return{view:"day",date:n,subject:a.has(s)?s:"all"}}function nt(t){return t==="all"?"#/":`#/subject/${t}`}function B(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${k.map(a=>{const e=a.id===t?" is-active":"";return`<button class="tab${a.id==="all"?"":` ${a.id}`}${e}" type="button" data-home-filter="${a.id}">${a.name}</button>`}).join("")}
    </nav>
  `}function st(){return`
    <form class="search-bar" id="search-bar" role="search">
      <label class="search-label" for="site-search">查找全部作业</label>
      <div class="search-row">
        <input
          id="site-search"
          type="search"
          enterkeyhint="search"
          autocomplete="off"
          placeholder="输入关键字，查找语文、数学、英语"
          value="${i(S)}"
        />
        <button class="ghost-btn" type="button" id="site-search-clear">清除</button>
      </div>
    </form>
  `}function T(t){const a=document.getElementById("search-slot");if(a){if(!t){a.innerHTML="";return}a.innerHTML=st(),ot()}}function ot(){const t=document.getElementById("search-bar"),a=document.getElementById("site-search"),e=document.getElementById("site-search-clear");t==null||t.addEventListener("submit",n=>{n.preventDefault(),F((a==null?void 0:a.value)||"")}),a==null||a.addEventListener("input",()=>{D=a.selectionStart??a.value.length,I=!0,F(a.value)}),e==null||e.addEventListener("click",()=>{D=0,I=!0,F("")})}function it(){if(!I)return;I=!1;const t=document.getElementById("site-search");if(!t)return;t.focus();const a=Math.min(D,t.value.length);t.setSelectionRange(a,a)}function x(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function q(t){const a=t.filter(n=>x(n.date)).sort((n,s)=>s.date.localeCompare(n.date)),e=t.filter(n=>!x(n.date));return[...a,...e]}async function ct(t,a){const e=q(t.days).filter(s=>{var o;return!a||a==="all"||x(s.date)?!0:(((o=s.subjects)==null?void 0:o[a])||"empty")!=="empty"}),n=[];for(const s of e)n.push({entry:s,day:await m(s.file)});return n}function Q(t,a,e){return`hw-check:${t}:${a}:${e}`}function N(t,a,e){try{return localStorage.getItem(Q(t,a,e))==="1"}catch{return!1}}function rt(t,a,e,n){try{localStorage.setItem(Q(t,a,e),n?"1":"0")}catch{}}async function m(t){if(A.has(t))return A.get(t);const a=await fetch(v(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return A.set(t,e),e}function lt(t){return t==="ready"?"已录入":"待录入"}function K(t){return String(t).padStart(2,"0")}function V(t,a,e){return`${t}-${K(a+1)}-${K(e)}`}function G(){const t=new Date;return V(t.getFullYear(),t.getMonth(),t.getDate())}function dt(t){return t.view==="school-song"?"school-song":t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function ut(t){return[...t.days].map(a=>a.date).filter(a=>x(a)).sort().at(-1)}function pt(t){if(!f)return;let a=ut(f)||G();t.view==="day"&&x(t.date)&&f.days.some(s=>s.date===t.date)&&(a=t.date);const[e,n]=a.split("-").map(Number);y={year:e,monthIndex:n-1}}function j(t){w=!!t;const a=document.getElementById("calendar-panel"),e=document.getElementById("calendar-backdrop"),n=document.getElementById("calendar-toggle");a&&(a.hidden=!w),e&&(e.hidden=!w),n&&n.setAttribute("aria-expanded",w?"true":"false"),document.body.classList.toggle("calendar-open",w)}function X(){if(!E||!f||!y)return;const t=H(),a=t.view==="day"?t.date:"",e=G(),n=new Map(f.days.filter(l=>x(l.date)).map(l=>[l.date,l])),{year:s,monthIndex:o}=y,r=(new Date(s,o,1).getDay()+6)%7,d=new Date(s,o+1,0).getDate(),c=[];for(let l=0;l<r;l+=1)c.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let l=1;l<=d;l+=1){const p=V(s,o,l),b=n.get(p),$=["cal-day"];if(p===e&&$.push("is-today"),p===a&&$.push("is-viewing"),b){$.push("has-homework");const tt=`${p}，有作业`;c.push(`<a class="${$.join(" ")}" href="#/${i(p)}" aria-label="${i(tt)}"${p===a?' aria-current="date"':""}>${l}</a>`)}else $.push("is-empty"),c.push(`<span class="${$.join(" ")}" aria-label="${i(p)}，暂无作业">${l}</span>`)}E.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${s}年${o+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${et.map(l=>`<span>${l}</span>`).join("")}
    </div>
    <div class="cal-grid">${c.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function M(t){const a=dt(t);(a!==P||!y)&&(pt(t),P=a),X()}function ht(){return`
    <a class="school-song-entry" href="#/school-song">
      <div>
        <h2>英语校歌</h2>
        <p>《Freeze Dance Song》</p>
      </div>
      <span>打开</span>
    </a>
  `}function ft(t){const a="school-song-freeze",e=String(t.lyrics||"");return`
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
  `}function mt(t){h.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="hero">
      <h1>英语校歌</h1>
      <p>《Freeze Dance Song》</p>
    </section>
    ${ft(t)}
  `}function gt(t){const a=q(t.days);h.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${i(t.siteSubtitle)}</p>
    </section>
    ${B("all")}
    <section class="date-list" aria-label="按日期查看">
      ${a.map(e=>{const n=["chinese","math","english"].map(s=>{var c;const o=((c=e.subjects)==null?void 0:c[s])||"empty",r=k.find(l=>l.id===s).name;return`<span class="pill ${s}${o==="empty"?" muted":""}">${r} · ${lt(o)}</span>`}).join("");return`
            <a class="date-card" href="#/${i(e.date)}">
              <div class="date-card-top">
                <h2>${i(e.title)}</h2>
                ${e.badge?`<span class="badge">${i(e.badge)}</span>`:""}
              </div>
              <p>${i(e.summary||"")}</p>
              <div class="subject-pills">${n}</div>
            </a>
          `}).join("")}
    </section>
  `}function bt(t,a,e){var s;const n=((s=k.find(o=>o.id===e))==null?void 0:s.name)||"科目";h.innerHTML=`
    <section class="hero">
      <h1>全部${i(n)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${B(e)}
    ${e==="english"?ht():""}
    ${a.map(({entry:o,day:r})=>`
          <section class="day-group">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${i(r.title)}</h2>
                ${o.badge?`<span class="badge">${i(o.badge)}</span>`:""}
              </div>
              <a href="#/${i(r.date)}/${i(e)}">查看当天</a>
            </div>
            ${z(r.subjects[e],r.date)}
          </section>
        `).join("")}
  `}function $t(t){return`
    <ol class="numbered">
      ${t.items.map(a=>`<li>${i(a)}</li>`).join("")}
    </ol>
  `}function yt(t){const a=(t.praise||[]).map(n=>`<span class="chip praise">${i(n)}</span>`).join(""),e=(t.review||[]).map(n=>`<span class="chip review">${i(n)}</span>`).join("");return`
    <p class="feedback">${i(t.text)}</p>
    ${a?`<p class="chip-label">全对表扬</p><div class="chip-row">${a}</div>`:""}
    ${e?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${e}</div>`:""}
  `}function vt(t,a,e){const n=t.items.filter(s=>N(a,e,s.id)).length;return`
    <p class="hint">${i(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${n} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map((s,o)=>{const r=N(a,e,s.id);return`
            <li>
              <button
                class="check-row${r?" is-done":""}"
                type="button"
                data-check-date="${i(a)}"
                data-check-subject="${i(e)}"
                data-check-id="${i(s.id)}"
                aria-pressed="${r?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${r?"✓":""}</span>
                <span class="check-num">${o+1}.</span>
                <span class="check-text">${i(s.text)}</span>
              </button>
            </li>
          `}).join("")}
    </ul>
  `}function wt(t,a){return`${t}-${a}`}function xt(t,a){return t.items.map(e=>{const n=wt(a,e.id);return`
        <article class="media-card" data-player="${i(n)}">
          <h4>${i(e.title)}</h4>
          <p class="media-desc">${i(e.description||"")}</p>
          <div class="player-row">
            <button class="solid-btn" type="button" data-audio-play="${i(n)}">播放</button>
            <button class="ghost-btn" type="button" data-audio-replay="${i(n)}">重播</button>
            <button class="speed-btn" type="button" data-audio-speed="${i(n)}" data-rate="0.75">0.75x</button>
            <button class="speed-btn is-active" type="button" data-audio-speed="${i(n)}" data-rate="1">1x</button>
            <button class="speed-btn" type="button" data-audio-speed="${i(n)}" data-rate="1.25">1.25x</button>
          </div>
          <audio id="audio-${i(n)}" controls preload="metadata" src="${i(v(e.src))}"></audio>
        </article>
      `}).join("")}function kt(t){return t.items.map(a=>`
        <article class="media-card">
          <h4>${i(a.title)}</h4>
          <p class="media-desc">${i(a.description||"")}</p>
          <video controls playsinline preload="metadata" src="${i(v(a.src))}"></video>
        </article>
      `).join("")}function St(t){return t.items.map(a=>`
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
      `).join("")}function jt(t){return t!=null&&t.length?`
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
  `:""}function Lt(t,a,e){let n="";return t.type==="numbered"?n=$t(t):t.type==="feedback"?n=yt(t):t.type==="checklist"?n=vt(t,a,e):t.type==="audio"?n=xt(t,a):t.type==="video"?n=kt(t):t.type==="files"?n=St(t):t.type==="paragraph"&&(n=`<p>${i(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${i(t.title)}】</h3>
      ${n}
    </section>
  `}function Et(t){return`
    <article class="paper">
      <div class="subject-head ${i(t.id)}">
        <h2>${i(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${i(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${i(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function z(t,a){if(!t||t.status==="empty")return Et(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${i(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${i(t.id)}">
      <div class="subject-head ${i(t.id)}">
        <h2>${i(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(n=>Lt(n,a,t.id)).join("")}
      ${jt(t.images)}
    </article>
  `}function Tt(t,a){const e=k.map(s=>{const o=s.id===a?" is-active":"";return`<button class="tab${s.id==="all"?"":` ${s.id}`}${o}" type="button" data-tab="${s.id}">${s.name}</button>`}).join(""),n=a==="all"?["chinese","math","english"].map(s=>z(t.subjects[s],t.date)).join(""):z(t.subjects[a],t.date);h.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${i(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${n}
  `}function Mt(t,a){if(g.hidden=!1,g.innerHTML=`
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
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=g.querySelector(".lightbox-stage"),n=g.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),n&&(n.textContent="缩小")}}function W(){g.hidden=!0,g.innerHTML="",document.body.style.overflow=""}function O(t){return document.getElementById(`audio-${t}`)}function L(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function Y(t,a=!1){const e=O(t);if(e){a&&(e.currentTime=0);try{await e.play(),L(t,!0)}catch{e.controls=!0}}}function Dt(){h.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&L(t.target.id.slice(6),!1)},!0),h.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&L(t.target.id.slice(6),!1)},!0),h.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&L(t.target.id.slice(6),!0)},!0),h.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=nt(a.dataset.homeFilter);return}const e=t.target.closest("[data-tab]");if(e){const c=H(),l=e.dataset.tab==="all"?`#/${c.date}`:`#/${c.date}/${e.dataset.tab}`;window.location.hash=l;return}const n=t.target.closest("[data-check-id]");if(n){const c=n.dataset.checkDate,l=n.dataset.checkSubject,p=n.dataset.checkId,b=!N(c,l,p);rt(c,l,p,b);const $=window.scrollY;C().then(()=>window.scrollTo(0,$));return}const s=t.target.closest("[data-lightbox-src]");if(s){Mt(s.dataset.lightboxSrc,s.dataset.lightboxAlt);return}const o=t.target.closest("[data-audio-play]");if(o){const c=o.dataset.audioPlay,l=O(c);l&&!l.paused?(l.pause(),L(c,!1)):Y(c);return}const r=t.target.closest("[data-audio-replay]");if(r){Y(r.dataset.audioReplay,!0);return}const d=t.target.closest("[data-audio-speed]");if(d){const c=O(d.dataset.audioSpeed);if(!c)return;c.playbackRate=Number(d.dataset.rate),d.parentElement.querySelectorAll("[data-audio-speed]").forEach(l=>{l.classList.toggle("is-active",l===d)})}}),g.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===g){W();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const n=g.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=n?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!g.hidden&&W()})}const Z=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function R(t){const a=String(t||"");let e="";const n=[];for(let s=0;s<a.length;s+=1){const o=a[s];Z.test(o)||(e+=o.toLowerCase(),n.push(s))}return{raw:a,norm:e,map:n}}function It(t){return String(t||"").split(Z).map(a=>R(a).norm).filter(Boolean)}function Bt(t,a){let e=0;for(const n of a)if(n===t[e]&&(e+=1),e>=t.length)break;return e}function Ht(t,a){const e=R(t),n=R(a).norm;if(!n||!e.norm)return null;const s=e.norm.indexOf(n);if(s>=0)return{score:100+n.length,start:e.map[s],end:e.map[s+n.length-1]+1,ranges:[[e.map[s],e.map[s+n.length-1]+1]]};const o=It(a);if(o.length>1&&o.every(r=>e.norm.includes(r))){const r=o.map(d=>{const c=e.norm.indexOf(d);return[e.map[c],e.map[c+d.length-1]+1]}).sort((d,c)=>d[0]-c[0]);return{score:70+o.length,start:r[0][0],end:r[r.length-1][1],ranges:r}}if(n.length>=3){const r=Bt(n,e.norm),d=r/n.length;if(d>=.7&&r>=2){let c=0,l=-1,p=-1;for(let b=0;b<e.norm.length&&c<n.length;b+=1)e.norm[b]===n[c]&&(l<0&&(l=b),p=b,c+=1);if(l>=0)return{score:Math.round(40*d),start:e.map[l],end:e.map[p]+1,ranges:[[e.map[l],e.map[p]+1]]}}}return null}function Ct(t,a){const e=String(t||""),n=Math.max(0,a.start-16),s=Math.min(e.length,a.end+18),o=a.ranges.map(([c,l])=>[Math.max(c,n),Math.min(l,s)]).filter(([c,l])=>l>c).sort((c,l)=>c[0]-l[0]);let r=n>0?"…":"",d=n;for(const[c,l]of o)c>d&&(r+=i(e.slice(d,c))),r+=`<mark>${i(e.slice(c,l))}</mark>`,d=l;return d<s&&(r+=i(e.slice(d,s))),s<e.length&&(r+="…"),r}function u(t,a,e,n,s,o){const r=String(o||"").trim();r&&t.push({date:a.date,dayTitle:a.title,undated:!x(a.date),subjectId:e||"",subjectName:n||"",section:s||"",text:r})}function At(t,a){var n,s;const e=[];u(e,t,"","","日期",t.title),u(e,t,"","","摘要",t.summary),u(e,t,"","","日期",a.title);for(const o of["chinese","math","english"]){const r=(n=a.subjects)==null?void 0:n[o];if(!r)continue;const d=r.name||((s=k.find(c=>c.id===o))==null?void 0:s.name)||"";u(e,t,o,d,"科目",d),u(e,t,o,d,"说明",r.sourceNote),u(e,t,o,d,"说明",r.emptyTitle),u(e,t,o,d,"说明",r.emptyText);for(const c of r.sections||[]){u(e,t,o,d,c.title,c.title),u(e,t,o,d,c.title,c.text),u(e,t,o,d,c.title,c.hint);for(const l of c.items||[])typeof l=="string"?u(e,t,o,d,c.title,l):(u(e,t,o,d,c.title,l.text),u(e,t,o,d,c.title,l.title),u(e,t,o,d,c.title,l.description),u(e,t,o,d,c.title,l.name));c.type==="feedback"&&(u(e,t,o,d,c.title,(c.praise||[]).join("、")),u(e,t,o,d,c.title,(c.review||[]).join("、")))}for(const c of r.images||[])u(e,t,o,d,"原图",c.alt),u(e,t,o,d,"原图",c.caption)}return e}function Ft(t){return t.date==="school-song"?"#/school-song":t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}function Nt(t){const a={date:"school-song",title:"英语校歌"},e=[];return u(e,a,"english","英语","英语校歌","英语校歌"),u(e,a,"english","英语","英语校歌",t.songTitle||"Freeze Dance Song"),u(e,a,"english","英语","英语校歌",t.audioTitle||"《Freeze Dance Song》"),u(e,a,"english","英语","英语校歌",t.lyrics),e}async function zt(){const t=f||await m("data/days.json");f=t;const a=[];for(const n of q(t.days)){const s=await m(n.file);a.push(...At(n,s))}const e=await m("data/school-song.json");return a.push(...Nt(e)),a}async function Ot(){const t=S.trim(),a=await zt(),e=[],n=new Set;for(const r of a){const d=Ht(r.text,t);if(!d)continue;const c=`${r.date}|${r.subjectId}|${r.section}|${r.text}`;n.has(c)||(n.add(c),e.push({doc:r,match:d}))}e.sort((r,d)=>d.match.score-r.match.score||r.doc.date.localeCompare(d.doc.date)),document.title=`查找 ${t} · ${f.siteTitle}`;const s=H(),o=s.view==="home"?s.subject:"all";if(!e.length){h.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${i(t)}</p>
      </section>
      ${B(o)}
      <div class="search-empty">没有找到相近的内容</div>
    `;return}h.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${i(t)}」相近的内容，包含全部日期和科目。</p>
    </section>
    ${B(o)}
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:r,match:d})=>{const c=[r.dayTitle,r.subjectName,r.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${i(Ft(r))}">
              <p class="search-hit-meta">${i(c)}</p>
              <p>${Ct(r.text,d)}</p>
            </a>
          `}).join("")}
    </section>
  `}function F(t,{rerender:a=!0}={}){S=t,a&&C()}async function C(){var a;const t=H();try{if(S.trim())f=await m("data/days.json"),T(!0),M(t),await Ot();else if(t.view==="home"){const e=await m("data/days.json");if(f=e,T(!0),M(t),t.subject==="all")document.title=e.siteTitle,gt(e);else{const n=await ct(e,t.subject),s=((a=k.find(o=>o.id===t.subject))==null?void 0:a.name)||"科目";document.title=`全部${s} · ${e.siteTitle}`,bt(e,n,t.subject)}}else if(t.view==="school-song"){const e=await m("data/days.json");f=e;const n=await m("data/school-song.json");T(!0),M(t),document.title=`英语校歌 · ${e.siteTitle}`,mt(n)}else{const e=await m("data/days.json");f=e,T(!1),M(t);const n=e.days.find(s=>s.date===t.date);if(!n)h.innerHTML=`
          <a class="back-link" href="#/">← 返回日期列表</a>
          <div class="error-box">没有找到 ${i(t.date)} 的作业。</div>
        `;else{const s=await m(n.file);document.title=`${s.title} · ${e.siteTitle}`,Tt(s,t.subject)}}}catch(e){h.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${i(e.message)}</div>`}it()}Dt();var U;(U=document.getElementById("calendar-toggle"))==null||U.addEventListener("click",()=>{j(!w)});var _;(_=document.getElementById("calendar-close"))==null||_.addEventListener("click",()=>{j(!1)});var J;(J=document.getElementById("calendar-backdrop"))==null||J.addEventListener("click",()=>{j(!1)});E==null||E.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(a&&y){const e=new Date(y.year,y.monthIndex+Number(a.dataset.calShift),1);y={year:e.getFullYear(),monthIndex:e.getMonth()},X();return}t.target.closest("a.cal-day")&&j(!1)});document.addEventListener("keydown",t=>{t.key==="Escape"&&w&&j(!1)});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),j(!1),S&&(S="",D=0),C()});C();
