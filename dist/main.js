(() => {
  'use strict';
  // Add the HTTPS scheduling URL here when the calendar is ready.
  const bookingPage = '';
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const colors = { white: [255,255,255], rim: [210,218,255], core: [143,213,241], ink: [11,29,58], accent: [63,124,255], highlight: [91,124,240] };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.querySelector('#bg');
  const atmosphere = canvas.parentElement;
  const ctx = canvas.getContext('2d', { alpha: false });
  const nav = document.querySelector('#nav');
  const navCTA = nav.querySelector('.navcta');
  const statement = document.querySelector('#statement');
  const split = document.querySelector('#split');
  const row = document.querySelector('#row');
  const consultingImage = document.querySelector('#consulting-image');
  const keys = [
    [0,.30,.34,.22],[.20,.38,.38,.23],[.50,.44,.43,.24],
    [.85,.42,.46,.26],[1.20,.36,.40,.28],[1.80,.30,.36,.28]
  ];
  const targetAt = q => {
    if (q >= keys.at(-1)[0]) return keys.at(-1).slice(1);
    const i = Math.max(1, keys.findIndex(k => k[0] >= q));
    const a = keys[i-1], b = keys[i], t = clamp((q-a[0])/(b[0]-a[0]));
    return a.slice(1).map((v,j) => v+(b[j+1]-v)*t);
  };
  const splitLetters = element => {
    element.setAttribute('aria-label', element.innerText.replace(/\s+/g,' ').trim());
    const chars = [];
    const walk = (parent, flagged = false) => {
      for (const node of [...parent.childNodes]) {
        if (node.nodeType === Node.TEXT_NODE) {
          const fragment = document.createDocumentFragment();
          for (const token of node.textContent.split(/(\s+)/)) {
            if (!token) continue;
            if (/^\s+$/.test(token)) { fragment.append(document.createTextNode(token)); continue; }
            const word = document.createElement('span'); word.className = 'word'; word.setAttribute('aria-hidden','true');
            for (const letter of token) {
              const character = document.createElement('span'); character.className = 'char'; character.textContent = letter;
              word.append(character); chars.push({ element: character, flagged });
            }
            fragment.append(word);
          }
          node.replaceWith(fragment);
        } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
          walk(node, flagged || node.classList.contains('hl'));
        }
      }
    };
    walk(element);
    return chars;
  };
  const heroChars = splitLetters(document.querySelector('#h1'));
  const darkChars = splitLetters(document.querySelector('#h2'));
  const lastPaint = new WeakMap();
  const paint = (chars,p,spread,final,accent,ghost) => {
    if (lastPaint.get(chars) === p) return;
    lastPaint.set(chars,p);
    chars.forEach((char,i) => {
      const t = clamp((p*(1+spread)-i/chars.length)/spread);
      let color = ghost, blur = 8, opacity = 0;
      if (t > 0 && t < .35) { opacity=t/.35; blur=8-6.5*t/.35; }
      else if (t >= .35 && t < .7) { opacity=1; const k=(t-.35)/.35; color=mix(ghost,accent,k); blur=1.5*(1-k); }
      else if (t >= .7) { opacity=1; blur=0; color=mix(accent,char.flagged?colors.highlight:final,(t-.7)/.3); }
      char.element.style.opacity = String(opacity);
      char.element.style.color = `rgb(${color.map(Math.round).join(',')})`;
      char.element.style.filter = blur < .02 ? 'none' : `blur(${blur.toFixed(2)}px)`;
    });
  };
  const image = ctx?.createImageData(96,60);
  const cur = [-.3,.3,.1];
  let target = targetAt(0), q = 0, frame = 0, start = 0, motion = !reduced.matches && Boolean(ctx);
  let splitTop = 0, atmosphereVisible = true;
  function draw(t, amount = 1) {
    if (!ctx) return;
    const aspect = innerWidth/innerHeight;
    let [tip, half, soft] = cur;
    tip += Math.sin(t*.00033+1.3)*.02;
    half += Math.sin(t*.0005)*.015;
    const safeTip = Math.abs(tip)<.001 ? .001 : tip;
    const points = Array.from({length:49},(_,i) => {
      const y=-.3+(tip+.3)*i/48;
      return [half*aspect*Math.pow(Math.max(0,1-y/safeTip),.72),y];
    });
    const segments=points.slice(0,-1).map((a,i)=>{
      const b=points[i+1], dx=b[0]-a[0], dy=b[1]-a[1];
      return [a[0],a[1],dx,dy,Math.max(1e-12,dx*dx+dy*dy)];
    });
    for(let y=0;y<60;y++) {
      const py=(y+.5)/60;
      const boundary=tip>0 && py<tip ? half*aspect*Math.pow(Math.max(0,1-py/safeTip),.72) : -1;
      for(let x=0;x<96;x++) {
        const px=Math.abs((x+.5)/96-.5)*aspect;
        let nearest=Infinity;
        for(const [ax,ay,dx,dy,length] of segments) {
          const fraction=clamp(((px-ax)*dx+(py-ay)*dy)/length);
          const ex=px-ax-fraction*dx, ey=py-ay-fraction*dy;
          nearest=Math.min(nearest,ex*ex+ey*ey);
        }
        let distance=Math.sqrt(nearest)*(px<boundary?-1:1)-.25;
        const g=(1-smooth((distance+soft)/(2*soft)))*amount*.72;
        const color=g<.38?mix(colors.white,colors.rim,smooth(g/.38)):mix(colors.rim,colors.core,smooth((g-.38)/.62));
        const index=(y*96+x)*4;
        image.data[index]=color[0];image.data[index+1]=color[1];image.data[index+2]=color[2];image.data[index+3]=255;
      }
    }
    ctx.putImageData(image,0,0);
  }
  const setNav = visible => {
    nav.classList.toggle('on',visible);
    navCTA.inert = !visible;
  };
  function updateScroll() {
    q=Math.max(0,scrollY/innerHeight);
    const entrance=smooth((innerHeight-statement.getBoundingClientRect().top)/innerHeight);
    target=targetAt(q);
    target[0]+=.16*entrance;
    target[1]+=.04*entrance;
    splitTop=split.getBoundingClientRect().top;
    // Share the glow with the statement at lower intensity, then fade into navy.
    const exit=smooth((innerHeight*.2-splitTop)/(innerHeight*.2));
    atmosphereVisible=splitTop>0;
    atmosphere.style.opacity=String(motion?(1-.7*entrance)*(1-exit):.55);
    if (motion) {
      setNav(q>.85);
      const p2=clamp((.8-splitTop/innerHeight)/.65);
      paint(darkChars,p2,.35,colors.white,[143,230,244],[92,111,146]);
      row.classList.toggle('visible',p2>.92);
      consultingImage.style.transform=`scale(${1.08-.08*clamp(1-splitTop/innerHeight)})`;
    }
    requestFrame();
  }
  function tick(time) {
    frame=0;
    if(document.hidden) return;
    if(!start) start=time;
    const elapsed=time-start;
    const intro=clamp((elapsed-250)/1050);
    const inIntro=intro<1 && scrollY<5;
    if(inIntro) {
      const eased=smooth(intro);
      cur[0]=-.3+(.3+.3)*eased;cur[1]=.3+(.34-.3)*eased;cur[2]=.1+(.22-.1)*eased;
    } else {
      cur.forEach((v,i)=>cur[i]+=(target[i]-v)*.12);
    }
    paint(heroChars,clamp(elapsed/1250),.35,colors.ink,colors.accent,colors.white);
    // Keep the statement's glow moving even when the visitor stops scrolling.
    if(atmosphereVisible) { draw(time,inIntro?smooth(intro):1); requestFrame(); }
  }
  function requestFrame() { if(motion && !frame && !document.hidden) frame=requestAnimationFrame(tick); }
  function setMotion() {
    motion=!reduced.matches && Boolean(ctx);
    document.documentElement.classList.toggle('motion',motion);
    if(!motion) {
      cancelAnimationFrame(frame);frame=0;
      paint(heroChars,1,.35,colors.ink,colors.accent,colors.white);
      paint(darkChars,1,.35,colors.white,[143,230,244],[92,111,146]);
      consultingImage.style.transform='none';row.classList.add('visible');setNav(true);
      atmosphere.style.opacity='.55';
      cur.splice(0,3,...targetAt(0));draw(0);
    } else {
      paint(heroChars,0,.35,colors.ink,colors.accent,colors.white);
      updateScroll();
    }
  }
  setMotion();
  requestAnimationFrame(()=>{document.body.classList.add('ready');requestFrame();});
  window.addEventListener('scroll',updateScroll,{passive:true});
  window.addEventListener('resize',updateScroll,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else requestFrame();});
  reduced.addEventListener('change',setMotion);

  const menu=document.querySelector('.nav-burger');
  const navigation=document.querySelector('#mobile-menu');
  const closeMenu=()=>{navigation.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');};
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';navigation.hidden=!open;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');});
  navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  window.matchMedia('(min-width:821px)').addEventListener('change',closeMenu);
  const dialog = document.querySelector("#booking-dialog");
  let bookingUrl = null;
  try {
    const candidate = new URL(bookingPage);
    if (candidate.protocol === "https:" && !candidate.username && !candidate.password) {
      bookingUrl = candidate.href;
    }
  } catch { /* An empty calendar URL offers the company email and founder profiles. */ }
  for (const link of document.querySelectorAll("[data-booking]")) {
    if (bookingUrl) {
      link.href = bookingUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${link.textContent.trim()} (opens in a new tab)`);
    } else if (typeof dialog.showModal === "function") {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        dialog.showModal();
      });
    }
  }
  if (bookingUrl) {
    document.querySelector("[data-calendar-status]").textContent = "Choose a time on our calendar, email us, or connect with either founder on LinkedIn.";
  }
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  document.querySelector("[data-year]").textContent = new Date().getFullYear();
})();

