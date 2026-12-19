(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function e(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=e(n);fetch(n.href,i)}})();const j=[{id:"all",name:"全部"},{id:"chinese",name:"语文"},{id:"math",name:"数学"},{id:"english",name:"英语"}],f=document.getElementById("app"),E=document.getElementById("calendar"),g=document.getElementById("lightbox"),A=new Map,at=["一","二","三","四","五","六","日"];let m=null,y=null,K="",w=!1,k="",D=0,I=!1;function st(){const t=new URL(window.location.href);if(t.hash="",t.search="",!t.pathname.endsWith("/")){const a=t.pathname.split("/").pop()||"";t.pathname=a.includes(".")?t.pathname.replace(/[^/]+$/,""):`${t.pathname}/`}return t}function v(t){return new URL(t,st()).href}function o(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(){const t=window.location.hash.replace(/^#\/?/,"").trim(),a=new Set(j.map(i=>i.id));if(!t||t==="all")return{view:"home",subject:"all"};const e=t.split("/");if(e[0]==="subject")return{view:"home",subject:a.has(e[1])?e[1]:"all"};if(e[0]==="school-song")return{view:"school-song"};const[s,n="all"]=e;return{view:"day",date:s,subject:a.has(n)?n:"all"}}function nt(t){return t==="all"?"#/":`#/subject/${t}`}function B(t){return`
    <nav class="subject-filter" aria-label="按科目查看全部日期">
      ${j.map(a=>{const e=a.id===t?" is-active":"";return`<button class="tab${a.id==="all"?"":` ${a.id}`}${e}" type="button" data-home-filter="${a.id}">${a.name}</button>`}).join("")}
    </nav>
  `}function ot(){return`
    <form class="search-bar" id="search-bar" role="search">
      <label class="search-label" for="site-search">查找全部作业</label>
      <div class="search-row">
        <input
          id="site-search"
          type="search"
          enterkeyhint="search"
          autocomplete="off"
          placeholder="输入关键字，查找语文、数学、英语"
          value="${o(k)}"
        />
        <button class="ghost-btn" type="button" id="site-search-clear">清除</button>
      </div>
    </form>
  `}function T(t){const a=document.getElementById("search-slot");if(a){if(!t){a.innerHTML="";return}a.innerHTML=ot(),it()}}function it(){const t=document.getElementById("search-bar"),a=document.getElementById("site-search"),e=document.getElementById("site-search-clear");t==null||t.addEventListener("submit",s=>{s.preventDefault(),N((a==null?void 0:a.value)||"")}),a==null||a.addEventListener("input",()=>{D=a.selectionStart??a.value.length,I=!0,N(a.value)}),e==null||e.addEventListener("click",()=>{D=0,I=!0,N("")})}function ct(){if(!I)return;I=!1;const t=document.getElementById("site-search");if(!t)return;t.focus();const a=Math.min(D,t.value.length);t.setSelectionRange(a,a)}function x(t){return/^\d{4}-\d{2}-\d{2}$/.test(t||"")}function q(t){const a=t.filter(s=>x(s.date)).sort((s,n)=>n.date.localeCompare(s.date)),e=t.filter(s=>!x(s.date));return[...a,...e]}async function rt(t,a){const e=q(t.days).filter(n=>{var i;return!a||a==="all"||x(n.date)?!0:(((i=n.subjects)==null?void 0:i[a])||"empty")!=="empty"}),s=[];for(const n of e)s.push({entry:n,day:await p(n.file)});return s}function V(t,a,e){return`hw-check:${t}:${a}:${e}`}function F(t,a,e){try{return localStorage.getItem(V(t,a,e))==="1"}catch{return!1}}function lt(t,a,e,s){try{localStorage.setItem(V(t,a,e),s?"1":"0")}catch{}}async function p(t){if(A.has(t))return A.get(t);const a=await fetch(v(t),{cache:"no-cache"});if(!a.ok)throw new Error(`无法读取 ${t}`);const e=await a.json();return A.set(t,e),e}function dt(t){return t==="ready"?"已录入":"待录入"}function W(t){return String(t).padStart(2,"0")}function G(t,a,e){return`${t}-${W(a+1)}-${W(e)}`}function X(){const t=new Date;return G(t.getFullYear(),t.getMonth(),t.getDate())}function ut(t){return t.view==="school-song"?"school-song":t.view==="day"?`day:${t.date}:${t.subject}`:`home:${t.subject}`}function ht(t){return[...t.days].map(a=>a.date).filter(a=>x(a)).sort().at(-1)}function pt(t){if(!m)return;let a=ht(m)||X();t.view==="day"&&x(t.date)&&m.days.some(n=>n.date===t.date)&&(a=t.date);const[e,s]=a.split("-").map(Number);y={year:e,monthIndex:s-1}}function S(t){w=!!t;const a=document.getElementById("calendar-panel"),e=document.getElementById("calendar-backdrop"),s=document.getElementById("calendar-toggle");a&&(a.hidden=!w),e&&(e.hidden=!w),s&&s.setAttribute("aria-expanded",w?"true":"false"),document.body.classList.toggle("calendar-open",w)}function Z(){if(!E||!m||!y)return;const t=H(),a=t.view==="day"?t.date:"",e=X(),s=new Map(m.days.filter(d=>x(d.date)).map(d=>[d.date,d])),{year:n,monthIndex:i}=y,c=(new Date(n,i,1).getDay()+6)%7,l=new Date(n,i+1,0).getDate(),r=[];for(let d=0;d<c;d+=1)r.push('<span class="cal-day is-pad" aria-hidden="true"></span>');for(let d=1;d<=l;d+=1){const h=G(n,i,d),b=s.get(h),$=["cal-day"];if(h===e&&$.push("is-today"),h===a&&$.push("is-viewing"),b){$.push("has-homework");const et=`${h}，有作业`;r.push(`<a class="${$.join(" ")}" href="#/${o(h)}" aria-label="${o(et)}"${h===a?' aria-current="date"':""}>${d}</a>`)}else $.push("is-empty"),r.push(`<span class="${$.join(" ")}" aria-label="${o(h)}，暂无作业">${d}</span>`)}E.innerHTML=`
    <div class="cal-head">
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="-1" aria-label="上个月">‹</button>
      <strong>${n}年${i+1}月</strong>
      <button class="ghost-btn cal-nav" type="button" data-cal-shift="1" aria-label="下个月">›</button>
    </div>
    <div class="cal-week" aria-hidden="true">
      ${at.map(d=>`<span>${d}</span>`).join("")}
    </div>
    <div class="cal-grid">${r.join("")}</div>
    <p class="cal-legend">
      <span><i class="dot homework"></i>有作业</span>
      <span><i class="dot today"></i>今天</span>
    </p>
  `}function M(t){const a=ut(t);(a!==K||!y)&&(pt(t),K=a),Z()}function P(t,{standalone:a=!1}={}){const e="school-song-freeze",s=String(t.lyrics||"");return`
    <section class="school-song" id="school-song" aria-label="校歌">
      <div class="school-song-head">
        <h2>校歌</h2>
        ${a?"":'<a href="#/school-song">打开校歌</a>'}
      </div>
      <div class="school-song-layout">
        <div class="school-song-audio">
          <article class="media-card" data-player="${e}">
            <h4>${o(t.audioTitle||"《Freeze Dance Song》")}</h4>
            <div class="player-row">
              <button class="solid-btn" type="button" data-audio-play="${e}">播放</button>
              <button class="ghost-btn" type="button" data-audio-replay="${e}">重播</button>
              <button class="speed-btn" type="button" data-audio-speed="${e}" data-rate="0.75">0.75x</button>
              <button class="speed-btn is-active" type="button" data-audio-speed="${e}" data-rate="1">1x</button>
              <button class="speed-btn" type="button" data-audio-speed="${e}" data-rate="1.25">1.25x</button>
            </div>
            <audio id="audio-${e}" controls preload="metadata" src="${o(v(t.src))}"></audio>
          </article>
        </div>
        <div class="school-song-lyrics">
          <pre class="lyrics-text">${o(s)}</pre>
        </div>
      </div>
    </section>
  `}function ft(t){f.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="hero">
      <h1>校歌</h1>
      <p>《Freeze Dance Song》</p>
    </section>
    ${P(t,{standalone:!0})}
  `}function mt(t,a){const e=q(t.days);f.innerHTML=`
    <section class="hero">
      <h1>按日期查看</h1>
      <p>${o(t.siteSubtitle)}</p>
    </section>
    ${B("all")}
    ${a?P(a):""}
    <section class="date-list" aria-label="按日期查看">
      ${e.map(s=>{const n=["chinese","math","english"].map(i=>{var d;const c=((d=s.subjects)==null?void 0:d[i])||"empty",l=j.find(h=>h.id===i).name;return`<span class="pill ${i}${c==="empty"?" muted":""}">${l} · ${dt(c)}</span>`}).join("");return`
            <a class="date-card" href="#/${o(s.date)}">
              <div class="date-card-top">
                <h2>${o(s.title)}</h2>
                ${s.badge?`<span class="badge">${o(s.badge)}</span>`:""}
              </div>
              <p>${o(s.summary||"")}</p>
              <div class="subject-pills">${n}</div>
            </a>
          `}).join("")}
    </section>
  `}function gt(t,a,e,s){var i;const n=((i=j.find(c=>c.id===e))==null?void 0:i.name)||"科目";f.innerHTML=`
    <section class="hero">
      <h1>全部${o(n)}作业</h1>
      <p>按日期从新到旧排列。</p>
    </section>
    ${B(e)}
    ${e==="english"&&s?P(s):""}
    ${a.map(({entry:c,day:l})=>`
          <section class="day-group">
            <div class="day-group-head">
              <div class="day-group-title">
                <h2>${o(l.title)}</h2>
                ${c.badge?`<span class="badge">${o(c.badge)}</span>`:""}
              </div>
              <a href="#/${o(l.date)}/${o(e)}">查看当天</a>
            </div>
            ${z(l.subjects[e],l.date)}
          </section>
        `).join("")}
  `}function bt(t){return`
    <ol class="numbered">
      ${t.items.map(a=>`<li>${o(a)}</li>`).join("")}
    </ol>
  `}function $t(t){const a=(t.praise||[]).map(s=>`<span class="chip praise">${o(s)}</span>`).join(""),e=(t.review||[]).map(s=>`<span class="chip review">${o(s)}</span>`).join("");return`
    <p class="feedback">${o(t.text)}</p>
    ${a?`<p class="chip-label">全对表扬</p><div class="chip-row">${a}</div>`:""}
    ${e?`<p class="chip-label">提醒加强复习</p><div class="chip-row">${e}</div>`:""}
  `}function yt(t,a,e){const s=t.items.filter(n=>F(a,e,n.id)).length;return`
    <p class="hint">${o(t.hint||"点一下即可勾选。")}</p>
    <div class="progress">
      <span>已完成 ${s} / ${t.items.length}</span>
      <span>勾选保存在本机</span>
    </div>
    <ul class="check-list">
      ${t.items.map((n,i)=>{const c=F(a,e,n.id);return`
            <li>
              <button
                class="check-row${c?" is-done":""}"
                type="button"
                data-check-date="${o(a)}"
                data-check-subject="${o(e)}"
                data-check-id="${o(n.id)}"
                aria-pressed="${c?"true":"false"}"
              >
                <span class="check-box" aria-hidden="true">${c?"✓":""}</span>
                <span class="check-num">${i+1}.</span>
                <span class="check-text">${o(n.text)}</span>
              </button>
            </li>
          `}).join("")}
    </ul>
  `}function vt(t,a){return`${t}-${a}`}function wt(t,a){return t.items.map(e=>{const s=vt(a,e.id);return`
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
      `}).join("")}function xt(t){return t.items.map(a=>`
        <article class="media-card">
          <h4>${o(a.title)}</h4>
          <p class="media-desc">${o(a.description||"")}</p>
          <video controls playsinline preload="metadata" src="${o(v(a.src))}"></video>
        </article>
      `).join("")}function jt(t){return t.items.map(a=>`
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
      `).join("")}function kt(t){return t!=null&&t.length?`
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
  `:""}function St(t,a,e){let s="";return t.type==="numbered"?s=bt(t):t.type==="feedback"?s=$t(t):t.type==="checklist"?s=yt(t,a,e):t.type==="audio"?s=wt(t,a):t.type==="video"?s=xt(t):t.type==="files"?s=jt(t):t.type==="paragraph"&&(s=`<p>${o(t.text||"")}</p>`),`
    <section class="section">
      <h3>【${o(t.title)}】</h3>
      ${s}
    </section>
  `}function Lt(t){return`
    <article class="paper">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      <div class="empty-card">
        <h3>${o(t.emptyTitle||`今日暂未录入${t.name}作业`)}</h3>
        <p>${o(t.emptyText||"有新内容后会补在这里。")}</p>
      </div>
    </article>
  `}function z(t,a){if(!t||t.status==="empty")return Lt(t||{id:"unknown",name:"科目",emptyTitle:"今日暂未录入作业"});const e=t.sourceNote?`<p class="source-note">${o(t.sourceNote)}</p>`:"";return`
    <article class="paper" id="subject-${o(t.id)}">
      <div class="subject-head ${o(t.id)}">
        <h2>${o(t.name)}</h2>
      </div>
      ${e}
      ${(t.sections||[]).map(s=>St(s,a,t.id)).join("")}
      ${kt(t.images)}
    </article>
  `}function Et(t,a){const e=j.map(n=>{const i=n.id===a?" is-active":"";return`<button class="tab${n.id==="all"?"":` ${n.id}`}${i}" type="button" data-tab="${n.id}">${n.name}</button>`}).join(""),s=a==="all"?["chinese","math","english"].map(n=>z(t.subjects[n],t.date)).join(""):z(t.subjects[a],t.date);f.innerHTML=`
    <a class="back-link" href="#/">← 返回日期列表</a>
    <section class="day-head">
      <h1>${o(t.title)}</h1>
      <p class="lead">点选科目查看当天内容。周末任务可以在手机上直接勾选。</p>
    </section>
    <nav class="tabs" aria-label="按科目查看">${e}</nav>
    ${s}
  `}function Tt(t,a){if(g.hidden=!1,g.innerHTML=`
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
  `,document.body.style.overflow="hidden",window.matchMedia("(max-width: 720px)").matches){const e=g.querySelector(".lightbox-stage"),s=g.querySelector("[data-lightbox-zoom]");e.classList.add("is-zoomed"),s&&(s.textContent="缩小")}}function Y(){g.hidden=!0,g.innerHTML="",document.body.style.overflow=""}function O(t){return document.getElementById(`audio-${t}`)}function L(t,a){const e=document.querySelector(`[data-audio-play="${t}"]`);e&&(e.textContent=a?"播放中":"播放")}async function U(t,a=!1){const e=O(t);if(e){a&&(e.currentTime=0);try{await e.play(),L(t,!0)}catch{e.controls=!0}}}function Mt(){f.addEventListener("ended",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&L(t.target.id.slice(6),!1)},!0),f.addEventListener("pause",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&L(t.target.id.slice(6),!1)},!0),f.addEventListener("play",t=>{t.target instanceof HTMLAudioElement&&t.target.id.startsWith("audio-")&&L(t.target.id.slice(6),!0)},!0),f.addEventListener("click",t=>{const a=t.target.closest("[data-home-filter]");if(a){window.location.hash=nt(a.dataset.homeFilter);return}const e=t.target.closest("[data-tab]");if(e){const r=H(),d=e.dataset.tab==="all"?`#/${r.date}`:`#/${r.date}/${e.dataset.tab}`;window.location.hash=d;return}const s=t.target.closest("[data-check-id]");if(s){const r=s.dataset.checkDate,d=s.dataset.checkSubject,h=s.dataset.checkId,b=!F(r,d,h);lt(r,d,h,b);const $=window.scrollY;C().then(()=>window.scrollTo(0,$));return}const n=t.target.closest("[data-lightbox-src]");if(n){Tt(n.dataset.lightboxSrc,n.dataset.lightboxAlt);return}const i=t.target.closest("[data-audio-play]");if(i){const r=i.dataset.audioPlay,d=O(r);d&&!d.paused?(d.pause(),L(r,!1)):U(r);return}const c=t.target.closest("[data-audio-replay]");if(c){U(c.dataset.audioReplay,!0);return}const l=t.target.closest("[data-audio-speed]");if(l){const r=O(l.dataset.audioSpeed);if(!r)return;r.playbackRate=Number(l.dataset.rate),l.parentElement.querySelectorAll("[data-audio-speed]").forEach(d=>{d.classList.toggle("is-active",d===l)})}}),g.addEventListener("click",t=>{if(t.target.closest("[data-lightbox-close]")||t.target===g){Y();return}const a=t.target.closest("[data-lightbox-zoom]");if(a){const s=g.querySelector(".lightbox-stage").classList.toggle("is-zoomed");a.textContent=s?"缩小":"放大"}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!g.hidden&&Y()})}const tt=/[\s\u3000，。！？、；：,.!?;:'"“”‘’（）()【】\[\]《》<>「」·\-_/\\|~`@#$%^&*+=]/;function R(t){const a=String(t||"");let e="";const s=[];for(let n=0;n<a.length;n+=1){const i=a[n];tt.test(i)||(e+=i.toLowerCase(),s.push(n))}return{raw:a,norm:e,map:s}}function Dt(t){return String(t||"").split(tt).map(a=>R(a).norm).filter(Boolean)}function It(t,a){let e=0;for(const s of a)if(s===t[e]&&(e+=1),e>=t.length)break;return e}function Bt(t,a){const e=R(t),s=R(a).norm;if(!s||!e.norm)return null;const n=e.norm.indexOf(s);if(n>=0)return{score:100+s.length,start:e.map[n],end:e.map[n+s.length-1]+1,ranges:[[e.map[n],e.map[n+s.length-1]+1]]};const i=Dt(a);if(i.length>1&&i.every(c=>e.norm.includes(c))){const c=i.map(l=>{const r=e.norm.indexOf(l);return[e.map[r],e.map[r+l.length-1]+1]}).sort((l,r)=>l[0]-r[0]);return{score:70+i.length,start:c[0][0],end:c[c.length-1][1],ranges:c}}if(s.length>=3){const c=It(s,e.norm),l=c/s.length;if(l>=.7&&c>=2){let r=0,d=-1,h=-1;for(let b=0;b<e.norm.length&&r<s.length;b+=1)e.norm[b]===s[r]&&(d<0&&(d=b),h=b,r+=1);if(d>=0)return{score:Math.round(40*l),start:e.map[d],end:e.map[h]+1,ranges:[[e.map[d],e.map[h]+1]]}}}return null}function Ht(t,a){const e=String(t||""),s=Math.max(0,a.start-16),n=Math.min(e.length,a.end+18),i=a.ranges.map(([r,d])=>[Math.max(r,s),Math.min(d,n)]).filter(([r,d])=>d>r).sort((r,d)=>r[0]-d[0]);let c=s>0?"…":"",l=s;for(const[r,d]of i)r>l&&(c+=o(e.slice(l,r))),c+=`<mark>${o(e.slice(r,d))}</mark>`,l=d;return l<n&&(c+=o(e.slice(l,n))),n<e.length&&(c+="…"),c}function u(t,a,e,s,n,i){const c=String(i||"").trim();c&&t.push({date:a.date,dayTitle:a.title,undated:!x(a.date),subjectId:e||"",subjectName:s||"",section:n||"",text:c})}function Ct(t,a){var s,n;const e=[];u(e,t,"","","日期",t.title),u(e,t,"","","摘要",t.summary),u(e,t,"","","日期",a.title);for(const i of["chinese","math","english"]){const c=(s=a.subjects)==null?void 0:s[i];if(!c)continue;const l=c.name||((n=j.find(r=>r.id===i))==null?void 0:n.name)||"";u(e,t,i,l,"科目",l),u(e,t,i,l,"说明",c.sourceNote),u(e,t,i,l,"说明",c.emptyTitle),u(e,t,i,l,"说明",c.emptyText);for(const r of c.sections||[]){u(e,t,i,l,r.title,r.title),u(e,t,i,l,r.title,r.text),u(e,t,i,l,r.title,r.hint);for(const d of r.items||[])typeof d=="string"?u(e,t,i,l,r.title,d):(u(e,t,i,l,r.title,d.text),u(e,t,i,l,r.title,d.title),u(e,t,i,l,r.title,d.description),u(e,t,i,l,r.title,d.name));r.type==="feedback"&&(u(e,t,i,l,r.title,(r.praise||[]).join("、")),u(e,t,i,l,r.title,(r.review||[]).join("、")))}for(const r of c.images||[])u(e,t,i,l,"原图",r.alt),u(e,t,i,l,"原图",r.caption)}return e}function At(t){return t.date==="school-song"?"#/school-song":t.subjectId?`#/${t.date}/${t.subjectId}`:`#/${t.date}`}function Nt(t){const a={date:"school-song",title:"校歌"},e=[];return u(e,a,"english","英语","校歌","校歌"),u(e,a,"english","英语","校歌",t.songTitle||"Freeze Dance Song"),u(e,a,"english","英语","校歌",t.audioTitle||"《Freeze Dance Song》"),u(e,a,"english","英语","校歌",t.lyrics),e}async function Ft(){const t=m||await p("data/days.json");m=t;const a=[];for(const s of q(t.days)){const n=await p(s.file);a.push(...Ct(s,n))}const e=await p("data/school-song.json");return a.push(...Nt(e)),a}async function zt(){const t=k.trim(),a=await Ft(),e=[],s=new Set;for(const c of a){const l=Bt(c.text,t);if(!l)continue;const r=`${c.date}|${c.subjectId}|${c.section}|${c.text}`;s.has(r)||(s.add(r),e.push({doc:c,match:l}))}e.sort((c,l)=>l.match.score-c.match.score||c.doc.date.localeCompare(l.doc.date)),document.title=`查找 ${t} · ${m.siteTitle}`;const n=H(),i=n.view==="home"?n.subject:"all";if(!e.length){f.innerHTML=`
      <section class="hero">
        <h1>查找结果</h1>
        <p>关键字：${o(t)}</p>
      </section>
      ${B(i)}
      <div class="search-empty">没有找到相近的内容</div>
    `;return}f.innerHTML=`
    <section class="hero">
      <h1>查找结果</h1>
      <p>找到 ${e.length} 条与「${o(t)}」相近的内容，包含全部日期和科目。</p>
    </section>
    ${B(i)}
    <section class="search-results" aria-label="查找结果">
      ${e.map(({doc:c,match:l})=>{const r=[c.dayTitle,c.subjectName,c.section].filter(Boolean).join(" · ");return`
            <a class="search-hit" href="${o(At(c))}">
              <p class="search-hit-meta">${o(r)}</p>
              <p>${Ht(c.text,l)}</p>
            </a>
          `}).join("")}
    </section>
  `}function N(t,{rerender:a=!0}={}){k=t,a&&C()}async function C(){var a;const t=H();try{if(k.trim())m=await p("data/days.json"),T(!0),M(t),await zt();else if(t.view==="home"){const e=await p("data/days.json");if(m=e,T(!0),M(t),t.subject==="all"){const s=await p("data/school-song.json");document.title=e.siteTitle,mt(e,s)}else{const s=await rt(e,t.subject),n=((a=j.find(c=>c.id===t.subject))==null?void 0:a.name)||"科目",i=t.subject==="english"?await p("data/school-song.json"):null;document.title=`全部${n} · ${e.siteTitle}`,gt(e,s,t.subject,i)}}else if(t.view==="school-song"){const e=await p("data/days.json");m=e;const s=await p("data/school-song.json");T(!0),M(t),document.title=`校歌 · ${e.siteTitle}`,ft(s)}else{const e=await p("data/days.json");m=e,T(!1),M(t);const s=e.days.find(n=>n.date===t.date);if(!s)f.innerHTML=`
          <a class="back-link" href="#/">← 返回日期列表</a>
          <div class="error-box">没有找到 ${o(t.date)} 的作业。</div>
        `;else{const n=await p(s.file);document.title=`${n.title} · ${e.siteTitle}`,Et(n,t.subject)}}}catch(e){f.innerHTML=`<div class="error-box">页面打开失败，请稍后重试。<br />${o(e.message)}</div>`}ct()}Mt();var _;(_=document.getElementById("calendar-toggle"))==null||_.addEventListener("click",()=>{S(!w)});var J;(J=document.getElementById("calendar-close"))==null||J.addEventListener("click",()=>{S(!1)});var Q;(Q=document.getElementById("calendar-backdrop"))==null||Q.addEventListener("click",()=>{S(!1)});E==null||E.addEventListener("click",t=>{const a=t.target.closest("[data-cal-shift]");if(a&&y){const e=new Date(y.year,y.monthIndex+Number(a.dataset.calShift),1);y={year:e.getFullYear(),monthIndex:e.getMonth()},Z();return}t.target.closest("a.cal-day")&&S(!1)});document.addEventListener("keydown",t=>{t.key==="Escape"&&w&&S(!1)});window.addEventListener("hashchange",()=>{window.scrollTo(0,0),S(!1),k&&(k="",D=0),C()});C();
