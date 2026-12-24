(() => {
  'use strict';
  const source = __REVIEW_METADATA__;
  const start = () => {
    const key = 'html-review.v1:' + source.version + ':' + source.name;
    const host = document.createElement('aside');
    host.setAttribute('aria-label', 'Document review');
    host.style.cssText = 'all:initial!important;position:fixed!important;inset:0!important;pointer-events:none!important;z-index:2147483647!important';
    const root = host.attachShadow({mode:'open'});
    const $ = id => root.getElementById(id);
    const icon = d => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
    const pencil = icon('M4 16 16 4a2.83 2.83 0 0 1 4 4L8 20l-5 1zM14 6l4 4');
    const cross = icon('M6 6l12 12M18 6 6 18');
    const file = icon('M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4');
    const pin = icon('M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0');
    const box = icon('M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4M3 11v2m18-2v2M11 4h2m-2 16h2');
    const note = icon('M3 4h18v13H9l-6 4zM7 9h10M7 13h6');
    root.innerHTML = `
      <style>
        *{box-sizing:border-box} [hidden]{display:none!important}
        #app{font:14px/1.42 system-ui,sans-serif;color:#183335;letter-spacing:normal;
          --ink:#123c3b;--sea:#08665d;--line:#d6e3e0;--pale:#ecf6f2;
          --edge:max(14px,env(safe-area-inset-bottom));color-scheme:light;text-align:left;direction:ltr}
        svg{width:19px;height:19px;flex:none;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.8}
        button,textarea,select{font:inherit;color:inherit;border:0;background:white}
        button{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:0 12px;
          min-height:40px;border-radius:9px;cursor:pointer;font-size:14px;font-weight:600;white-space:nowrap}
        button:hover,button[aria-pressed=true]{background:var(--pale);color:var(--sea)}
        :focus-visible{outline:3px solid #eda42c;outline-offset:2px}
        button:disabled{opacity:.45;cursor:default}
        .solid{background:var(--ink);color:white}.solid:hover{background:var(--sea);color:white}
        .float{position:absolute;pointer-events:auto;box-shadow:0 5px 30px #06262224,0 1px 4px #06262212;
          right:16px;bottom:var(--edge);border-radius:16px;background:white;border:1px solid var(--line)}
        #launch{border-radius:32px;padding:0 18px;min-height:46px;background:var(--ink);color:white;border-color:#ffffff47}
        #launch:hover{background:var(--sea)}
        #bar{display:flex;gap:2px;align-items:center;padding:5px}
        #bar button{min-height:45px}
        #notes{border-left:1px solid var(--line);border-radius:0 9px 9px 0}
        #tip{position:absolute;bottom:calc(100% + 9px);right:0;max-width:100%;border-radius:12px;
          color:white;background:var(--ink);box-shadow:0 2px 14px #06262224;padding:9px 14px;font-size:13px}
        #comment{position:absolute;bottom:calc(100% + 9px);right:0;box-shadow:0 3px 18px #06262230}
        .panel{width:min(374px,calc(100% - 24px));max-height:calc(100% - 34px);overflow:auto;
          padding:17px;overscroll-behavior:contain;overflow-wrap:anywhere}
        .row{display:flex;align-items:center;gap:7px}.row>*:last-child{margin-left:auto}
        .heading{font-size:18px;font-weight:700;letter-spacing:-.35px}
        .close{width:40px;padding:0;color:#476461}
        .fine{font-size:12px;color:#4c6867}.hint{font-size:13px;padding:11px 0}
        #context{font-size:13px;border-left:3px solid #219385;padding:6px 10px;background:var(--pale);
          max-height:88px;overflow:auto;margin:7px 0 12px;border-radius:0 7px 7px 0}
        textarea,select{width:100%;border-radius:9px;border:1px solid #bbcfc9;padding:10px;font-size:16px}
        select{font-size:14px;font-weight:600;background:#f6f9f8}
        textarea{display:block;resize:vertical;min-height:88px;margin:9px 0 12px}
        #remove{color:#a23722}#save{padding:0 18px}
        #list{display:flex;flex-direction:column;overflow:hidden}
        #items{min-height:45px;overflow:auto;margin:12px -6px;border-block:1px solid var(--line);overscroll-behavior:contain}
        #items button{align-items:start;justify-content:start;white-space:normal;text-align:left;padding:12px 7px;
          gap:10px;width:100%;font-weight:400;border-bottom:1px solid var(--line);border-radius:0}
        #items button:last-child{border:0}#items span{display:block;overflow-wrap:anywhere;min-width:0}
        #items b{color:var(--sea);font-size:12px;display:block;margin-bottom:3px}
        #items i,.marker{background:#006c60;color:white;font:700 12px/1 system-ui;display:grid;place-items:center;
          min-width:24px;height:24px;border-radius:20px;flex:none;padding:0 5px}
        #export{flex:1}#copy{border:1px solid var(--line)}#manual{min-height:90px}
        #cover,#marks{position:absolute;inset:0;overflow:hidden}
        #cover{pointer-events:auto;cursor:crosshair;touch-action:pan-x pan-y;user-select:none;-webkit-user-select:none}
        #cover.draw{touch-action:none}#rubber,.area,.wash{position:absolute;pointer-events:none}
        #rubber,.area{border:2px solid #047568;background:#00a77f12;border-radius:3px}
        .wash{background:#ffd45159;border-radius:2px}.marker{position:absolute;pointer-events:auto;min-height:26px;
          border:2px solid white;box-shadow:0 1px 4px #0003;transform:translate(-50%,-50%)}
        .marker:hover{background:var(--ink);color:white}
        #status{position:absolute;left:50%;transform:translateX(-50%);top:12px;max-width:94%;width:max-content;
          padding:10px 14px;background:var(--ink);color:white;border-radius:10px;text-align:center}
        @media(max-width:540px){
          #bar,.panel{right:50%;transform:translateX(50%)}#bar{width:min(384px,calc(100% - 12px))}
          #bar button{flex:1;gap:3px;padding:4px 3px;flex-direction:column;font-size:12px;min-width:0;min-height:52px}
          #bar #notes span{font-variant-numeric:tabular-nums}#bar .close{flex:0 0 36px}#notes{flex:1.3!important}#tip{right:50%;transform:translateX(50%);width:max-content;text-align:center}
          #list{max-height:72%}#edit{padding:13px}select{font-size:16px}
        }
        @media print{#app{display:none!important}}
      </style>
      <div id="app">
        <div id="marks"></div>
        <div id="cover" hidden><div id="rubber" hidden></div></div>
        <button class="float" id="launch">` + pencil + `<span id="label">Review</span></button>
        <div class="float" id="bar" aria-label="Review tools" role="group" hidden>
          <div id="tip" role="status"></div>
          <button id="comment" class="solid" hidden>` + note + ` Comment on text</button>
          <button id="text">` + icon('M5 7V4h14v3M12 4v16M8 20h8') + ` Text</button>
          <button id="pin">` + pin + ` Pin</button>
          <button id="box">` + box + ` Box</button>
          <button id="page">` + file + ` Page</button>
          <button id="notes">` + note + `<span id="count"></span></button>
          <button id="exit" class="close" aria-label="Exit review">` + cross + `</button>
        </div>
        <section class="float panel" id="edit" aria-label="Edit feedback" hidden>
          <div class="row"><span class="heading" id="title"></span><button id="cancel" class="close" aria-label="Cancel">` + cross + `</button></div>
          <div id="context"></div>
          <select id="kind" aria-label="Request type"><option>Change this</option><option>Explain this better</option><option>Challenge this assumption</option></select>
          <textarea id="body" rows="4" aria-label="Your feedback" placeholder="What would you like changed?"></textarea>
          <div class="row"><button id="remove">Delete</button><span class="fine" id="storage"></span><button id="save" class="solid">Save note</button></div>
        </section>
        <section class="float panel" id="list" aria-label="Review notes" hidden>
          <div class="row"><span class="heading" id="total"></span><button class="close" id="back" aria-label="Back to document">` + cross + `</button></div>
          <div class="fine" id="info"></div><div id="items"></div>
          <div class="row"><button id="export" class="solid">Export Markdown</button><button id="copy">Copy all</button></div>
          <textarea id="manual" readonly hidden aria-label="Select and copy feedback"></textarea>
        </section>
        <div role="status" id="status" hidden></div>
      </div>`;
    document.body.append(host);

    let notes = [], persistent = true, mode, draft, selected, drag, timer, frame;
    // Keep the editor above the on-screen keyboard on phones.
    const viewport = window.visualViewport;
    function fit() {
      if (!viewport) return;
      const bottom = Math.max(0,innerHeight - viewport.height - viewport.offsetTop);
      $('edit').style.maxHeight = Math.max(120,viewport.height - 28) + 'px';
      $('edit').style.bottom = 'max(var(--edge),' + (bottom+6) + 'px)';
    }
    viewport?.addEventListener('resize',fit);
    viewport?.addEventListener('scroll',fit);
    fit();
    const marks = $('marks'), cover = $('cover');
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      if (!Array.isArray(saved)) throw Error();
      notes = saved;
    } catch { persistent = false; }
    function toast(text) {
      $('status').textContent = text;
      $('status').hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => $('status').hidden = true, 3500);
    }
    function persist() {
      try { localStorage.setItem(key, JSON.stringify(notes)); persistent = true; }
      catch { persistent = false; }
      if (!persistent) toast('Storage unavailable. Export before closing this tab.');
    }
    const short = (s, n=160) => {
      const t = (s || '').replace(/\s+/g,' ').trim();
      return t.length > n ? t.slice(0,n) + '…' : t;
    };
    const element = n => n.nodeType === 1 ? n : n.parentElement;
    function path(el) {
      const parts = [];
      while (el) {
        if (el.id && document.getElementById(el.id) === el) {
          parts.unshift('#' + CSS.escape(el.id)); break;
        }
        let index = 1;
        for (let p = el.previousElementSibling; p; p = p.previousElementSibling) index++;
        parts.unshift(CSS.escape(el.localName) + ':nth-child(' + index + ')');
        el = el.parentElement;
      }
      return parts.join(' > ');
    }
    function anchor(el, type) {
      const headings = [];
      for (const h of document.querySelectorAll('h1,h2,h3,h4,h5,h6')) {
        if (h !== el && h.compareDocumentPosition(el) & 2) break;
        if (!h.getClientRects().length) continue;
        headings.length = +h.tagName[1] - 1;
        headings.push(short(h.textContent,90));
      }
      const section = headings.filter(Boolean).join(' › ') || document.title || source.name;
      const scope = el.closest('section,article,main') || document.body;
      const state = [...scope.querySelectorAll('[aria-selected=true],[aria-pressed=true],details[open] > summary')]
        .filter(x => x.getClientRects().length).slice(0,6).map(x => short(x.getAttribute('aria-label') || x.innerText || x.textContent,60)).join(' · ');
      const caption = el.closest('figure,table')?.querySelector('figcaption,caption')?.textContent;
      const label = el.getAttribute('aria-label') || el.getAttribute('alt') || caption || el.querySelector('title')?.textContent;
      const context = short(label || (el === document.body ? document.title : el.textContent?.slice(0,450))) || el.localName;
      return {type, section, state, context, selector:path(el)};
    }
    // Record both DOM endpoints so a selection can span inline formatting and paragraphs.
    function point(node, offset) {
      const el = element(node);
      return [path(el), node === el ? -1 : Array.prototype.indexOf.call(el.childNodes,node), offset];
    }
    function selection() {
      if (mode !== 'text') return;
      const s = document.getSelection();
      const r = s?.rangeCount && s.getRangeAt(0);
      selected = r && !s.isCollapsed && r.commonAncestorContainer.getRootNode() === document &&
        !host.contains(r.startContainer) && !host.contains(r.endContainer) && s.toString().trim()
        ? r.cloneRange() : null;
      $('comment').hidden = !selected;
      $('tip').hidden = !!selected;
    }
    function restore([sel,index,offset]) {
      const el = document.querySelector(sel);
      return [index === -1 ? el : el.childNodes[index],offset];
    }
    function locate(n) {
      if (n.type === 'Page') return;
      try {
        const el = document.querySelector(n.selector);
        if (!el?.getClientRects().length) return;
        if (n.range) {
          const r = document.createRange();
          r.setStart(...restore(n.range[0]));
          r.setEnd(...restore(n.range[1]));
          if (r.toString() !== n.quote) return;
          const rects = [...r.getClientRects()].filter(b => b.width && b.height);
          if (rects.length) return {el, rects};
          return;
        }
        const b = el.getBoundingClientRect(), [x,y,w,h] = n.region;
        return {el,rects:[new DOMRect(b.left+x*b.width,b.top+y*b.height,w*b.width,h*b.height)]};
      } catch { return; }
    }
    const rectStyle = b => 'left:'+b.left+'px;top:'+b.top+'px;width:'+b.width+'px;height:'+b.height+'px';
    function draw() {
      frame = 0;
      const layer = document.createDocumentFragment();
      const occupied = [];
      if (mode !== 'off') for (const n of notes) {
        const loc = locate(n);
        if (!loc) continue;
        const shown = loc.rects.filter(r => r.bottom >= 0 && r.top < innerHeight && r.right >= 0 && r.left < innerWidth);
        if (!shown.length) continue;
        if (n.type !== 'Pin') for (const r of shown) {
          const area = document.createElement('div');
          area.className = n.range ? 'wash' : 'area';
          area.style.cssText = rectStyle(r);
          layer.append(area);
        }
        const marker = document.createElement('button'), r = shown[0];
        marker.className = 'marker';
        marker.textContent = n.id;
        marker.setAttribute('aria-label','Edit note ' + n.id);
        let x = Math.min(innerWidth-16,Math.max(16,n.range ? r.left-16 : r.left));
        let y = Math.max(15,r.top + (n.range ? r.height/2 : 0));
        while (occupied.some(([a,b]) => Math.abs(x-a)<26 && Math.abs(y-b)<26)) y += 27;
        occupied.push([x,y]);
        marker.style.cssText = 'left:'+x+'px;top:'+y+'px';
        marker.disabled = mode === 'edit';
        marker.onclick = () => edit(n);
        layer.append(marker);
      }
      marks.replaceChildren(layer);
    }
    const schedule = () => { if (mode !== 'off' && !frame) frame = requestAnimationFrame(draw); };
    document.addEventListener('scroll',schedule,true);
    window.addEventListener('resize',schedule);
    document.addEventListener('selectionchange',selection);
    document.addEventListener('click',schedule);
    new ResizeObserver(schedule).observe(document.body);
    const changes = new MutationObserver(schedule);
    function view(next) {
      mode = next;
      drag = null;
      const tool = ['text','pin','box'].includes(next);
      const count = notes.length;
      $('label').textContent = 'Review' + (count ? ' · ' + count : '');
      $('count').textContent = 'Notes' + (count ? ' ' + count : '');
      $('launch').hidden = next !== 'off';
      $('bar').hidden = !tool;
      $('edit').hidden = next !== 'edit';
      $('list').hidden = next !== 'list';
      $('rubber').hidden = $('comment').hidden = true;
      $('tip').hidden = false;
      $('tip').textContent = ({text:'Select text to comment, or choose a tool.',pin:'Tap an element to pin a note.',box:'Drag a box around an area.'})[next] || '';
      for (const id of ['text','pin','box']) $(id).setAttribute('aria-pressed',String(id === next));
      cover.hidden = next !== 'pin' && next !== 'box';
      cover.className = next === 'box' ? 'draw' : '';
      changes.disconnect();
      if (next !== 'off') changes.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','open','aria-hidden','class']});
      if (next === 'text') selection();
      draw();
    }
    function edit(n, jump=false) {
      draft = {...n};
      view('edit');
      const existing = !!n.id;
      $('title').textContent = existing ? 'Note ' + n.id : n.type === 'Page' ? 'Whole document' : 'New note';
      $('context').textContent = [n.section,n.state,n.quote ? '“'+short(n.quote,260)+'”' : n.context].filter(Boolean).join(' · ');
      $('kind').selectedIndex = 0;
      if (n.kind) $('kind').value = n.kind;
      $('body').value = n.body || '';
      $('save').disabled = !$('body').value.trim();
      $('remove').hidden = !existing;
      $('remove').textContent = 'Delete';
      $('storage').textContent = persistent ? '' : 'This tab only';
      $('edit').scrollTop = 0;
      if (jump && n.type !== 'Page') {
        const loc = locate(n);
        if (loc) {
          loc.el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
          const r = locate(n)?.rects[0];
          if (r) window.scrollBy({top:r.top-innerHeight*.3,behavior:'instant'});
        } else toast('Target hidden or changed. Check the section and view in the note.');
      }
      $('body').focus({preventScroll:true});
    }
    $('body').oninput = () => $('save').disabled = !$('body').value.trim();
    $('save').onclick = () => {
      const body = $('body').value.trim();
      if (!body) return;
      draft.body = body;
      draft.kind = $('kind').value;
      if (draft.id) notes = notes.map(n => n.id === draft.id ? draft : n);
      else {
        draft.id = notes.reduce((m,n) => Math.max(m,n.id),0) + 1;
        notes.push(draft);
      }
      persist();
      view('text');
    };
    $('remove').onclick = () => {
      if ($('remove').textContent === 'Delete') { $('remove').textContent = 'Delete note?'; return; }
      notes = notes.filter(n => n.id !== draft.id);
      persist(); view('text');
    };
    $('launch').onclick = $('text').onclick = $('back').onclick = $('cancel').onclick = () => view('text');
    $('exit').onclick = () => view('off');
    $('page').onclick = () => edit({type:'Page',section:'Whole document'});
    $('pin').onclick = () => view(mode === 'pin' ? 'text' : 'pin');
    $('box').onclick = () => view(mode === 'box' ? 'text' : 'box');
    $('comment').onpointerdown = e => e.preventDefault();
    $('comment').onclick = () => {
      const r = selected;
      if (!r) return;
      const el = element(r.startContainer);
      const n = anchor(el.closest('p,li,td,th,blockquote,h1,h2,h3,h4,h5,h6') || el,'Text');
      n.quote = r.toString();
      n.range = [point(r.startContainer,r.startOffset),point(r.endContainer,r.endOffset)];
      document.getSelection().removeAllRanges();
      edit(n);
    };

    function region(x,y,w=0,h=0) {
      const cx = x + w/2, cy = y + h/2;
      const hit = document.elementsFromPoint(cx,cy).find(el => el !== host && !host.contains(el));
      if (!hit) return view('text');
      let target = hit.closest('svg,canvas,img,button,a,video') || hit;
      let b = target.getBoundingClientRect();
      while (target.parentElement && target !== document.body &&
            (!b.width || !b.height || x<b.left-1 || x+w>b.right+1 || y<b.top-1 || y+h>b.bottom+1)) {
        target = target.parentElement;
        b = target.getBoundingClientRect();
      }
      const n = anchor(target,w ? 'Box' : 'Pin');
      if (target !== hit) n.detail = path(hit);
      n.region = [(x-b.left)/(b.width||1),(y-b.top)/(b.height||1),w/(b.width||1),h/(b.height||1)];
      n.viewport = [innerWidth,innerHeight];
      edit(n);
    }
    const bounds = e => new DOMRect(Math.min(drag.x,e.clientX),Math.min(drag.y,e.clientY),
      Math.abs(drag.x-e.clientX),Math.abs(drag.y-e.clientY));
    cover.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      cover.setPointerCapture(e.pointerId);
      drag = {x:e.clientX,y:e.clientY};
    };
    cover.onpointermove = e => {
      if (!drag || mode !== 'box' || !e.isPrimary) return;
      $('rubber').hidden = false;
      $('rubber').style.cssText = rectStyle(bounds(e));
    };
    cover.onpointercancel = () => { drag = null; $('rubber').hidden = true; };
    cover.onpointerup = e => {
      if (!drag || !e.isPrimary) return;
      const r = bounds(e);
      cover.onpointercancel();
      if (mode === 'pin') region(e.clientX,e.clientY);
      else if (r.width>=5 && r.height>=5) region(r.x,r.y,r.width,r.height);
      else toast('Drag to draw a box.');
    };
    function list() {
      view('list');
      $('total').textContent = notes.length === 1 ? '1 note' : notes.length + ' notes';
      $('info').textContent = persistent ? 'Saved in this browser. Choose a note to revisit it.' : 'Storage unavailable. Export before closing.';
      $('items').replaceChildren();
      if (!notes.length) {
        const help = document.createElement('div');
        help.className = 'hint';
        help.textContent = 'Select text, pin an element, draw a box or add a note about the whole page.';
        $('items').append(help);
      }
      for (const n of notes) {
        const row = document.createElement('button'), num = document.createElement('i');
        const text = document.createElement('span'), label = document.createElement('b');
        num.textContent = n.id;
        label.textContent = n.type + ' · ' + short(n.section,62);
        text.append(label,short(n.body,120));
        row.append(num,text);
        row.onclick = () => edit(n,true);
        $('items').append(row);
      }
      $('manual').hidden = true;
      $('export').disabled = $('copy').disabled = !notes.length;
    }
    $('notes').onclick = list;
    function markdown() {
      // Keep quotes and reviewer instructions distinct, including multi-line Markdown.
      const block = t => {
        const fence = '~'.repeat((t.match(/~+/g)||[]).reduce((k,s)=>Math.max(k,s.length+1),3));
        return fence + 'text\n' + t + '\n' + fence;
      };
      const literal = t => t.replace(/[&<>*_\\[\]~`|]/g, c=>'&#'+c.charCodeAt(0)+';');
      const lines = ['# Review feedback','', '**'+literal(source.name)+'** · SHA-256 prefix '+source.version,
        '', 'Exported '+new Date().toISOString()+' · '+notes.length+' notes',''];
      for (const n of notes) {
        lines.push('## '+n.id+' — '+n.kind+' ('+n.type+')','');
        lines.push('**'+literal(n.section)+'**','');
        if (n.state) lines.push('View: '+literal(n.state),'');
        if (n.quote) lines.push('**Selected text**','',block(n.quote),'');
        else if (n.context) lines.push('> '+literal(n.context),'');
        lines.push('**Requested change**','',block(n.body),'');
        if (!n.selector) continue;
        const meta = [];
        if (n.quote && n.context) meta.push('Context: '+n.context);
        if (n.selector) meta.push('Element: '+n.selector);
        if (n.detail) meta.push('At centre: '+n.detail);
        if (n.range) meta.push('Start and end [parent, child index (-1 = self), offset]: '+JSON.stringify(n.range));
        if (n.region) {
          const position = n.region.map(v=>(v*100).toFixed(2)+'%');
          meta.push('Relative to element (left, top'+(n.type==='Pin'?'':', width, height')+'): '+
            position.slice(0,n.type==='Pin'?2:4).join(', '),'Viewport: '+n.viewport.join(' × ')+' px');
        }
        lines.push('<details><summary>Location in HTML</summary>','',block(meta.join('\n')),'','</details>','');
      }
      return lines.join('\n');
    }
    $('export').onclick = () => {
      const a = document.createElement('a');
      a.download = source.name.replace(/\.html?$/i,'') + '.feedback.md';
      a.href = URL.createObjectURL(new Blob([markdown()],{type:'text/markdown;charset=utf-8'}));
      root.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href),30000);
    };
    $('copy').onclick = async () => {
      const text = markdown();
      try { await navigator.clipboard.writeText(text); toast('Feedback copied'); }
      catch {
        $('manual').value = text;
        $('manual').hidden = false;
        $('manual').select();
        toast('Copy the selected text.');
      }
    };
    // Isolate the toolbar from the document's own shortcuts and delegated clicks.
    for (const type of ['pointerdown','pointerup','click','dblclick','keyup','keypress','input','change','submit'])
      root.addEventListener(type,e=>e.stopPropagation());
    root.addEventListener('keydown',e => {
      e.stopPropagation();
      if (e.key === 'Escape') view(mode === 'text' ? 'off' : 'text');
      if (mode === 'edit' && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault(); $('save').click();
      }
    });
    document.addEventListener('keydown',e => {
      if (e.key === 'Escape' && mode !== 'off' && !e.defaultPrevented) view(mode === 'text' ? 'off' : 'text');
    });
    view('off');
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
