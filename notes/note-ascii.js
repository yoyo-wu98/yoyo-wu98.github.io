(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const {sin,cos,abs,exp,hypot,min,max,PI} = Math;
  const bell = u => exp(-u*u);
  const clamp = x => max(0,min(1,x));
  const canvases = [...document.querySelectorAll("canvas")];
  const shell = document.querySelector(".note-shell");
  const notes = window.SITE_DATA.notes;
  function footer() {
    const zh = root.lang.startsWith("zh");
    document.querySelectorAll("footer a").forEach((a,i)=>{
      const note = notes.find(n=>a.href.endsWith(n.href));
      const dir = (zh ? ["← 上一篇","下一篇 →"] : ["← Previous","Next →"])[i];
      a.innerHTML = `<span class="meta">${dir} · ${note.num}</span>${zh?note.title:note.en}`;
    });
  }
  footer();
  document.addEventListener("languagechange",footer);

  const cuts=[.81,.345,.47,.595];
  function paint(canvas,t) {
    const key=canvas.dataset.asciiFigure;
    const w=canvas.clientWidth,h=canvas.clientHeight,dpr=devicePixelRatio;
    if(!w || !h) return;
    const c=canvas.getContext("2d");
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
      canvas.width=Math.round(w*dpr);
      canvas.height=Math.round(h*dpr);
    }
    c.setTransform(dpr,0,0,dpr,0,0);
    c.clearRect(0,0,w,h);
    const css=getComputedStyle(root), color=name=>css.getPropertyValue("--"+name);
    const ink=color("ink"), muted=color("secondary"), red=color("accent");
    const small=w<510, step=key?(small?5.6:7.1):11;
    const mono=size=>`${size}px "Fragment Mono", monospace`;
    c.textBaseline="middle";
    c.textAlign="center";
    c.font=mono(key?(small?9:11):12);
    const breathing=sin(t*.65);
    const phase=.5+.5*breathing;
    const ridge=x=>.19+.57*exp(-3*x)+.052*sin(8*x-t*.5);
    const frontier=y=>.38+.32*phase+.055*sin(7*y+.5)+.025*cos(15*y);
    const shellEdge=(w-shell.offsetWidth)/2;
    // Sample a continuous scalar field. A stationary dither keeps motion coherent.
    for(let i=step/2;i<w;i+=step) {
      const x=i/w;
      const edge=clamp((shellEdge-min(i,w-i))/min(130,shellEdge));
      if(!key && edge<=0) continue;
      for(let j=key?35:5;j<h-(key?22:0);j+=step*1.23) {
        const y=j/h, u=2*x-1, v=2*y-1;
        const noise=.5+.5*sin(83*i+7*j+4*sin(i+j));
        const wave=sin(18*x-3*t+5*y);
        let f=0, accent=false;
        switch(key) {
          case "note1-hero": {
            const a=x-.395;
            if(a<0) {
              const spread=.034-.57*a;
              for(let k=-3;k<=3;k++) f+=.81*bell((y-.52-k*spread*.43-.026*sin(19*x+k-t))/.038);
            } else {
              const z=1-exp(-6*a), center=.52-.18*z+.04*sin(13*x-t);
              const r=hypot((x-.727)*3.7,(y-center)/(.05+.15*z));
              f=bell(r)*(.97+.35*cos(24*r-1.6*t))+.52*bell((y-center)/.057)*bell(a/.32);
              f+=.33*bell((y-.52-.23*z)/(.035+.11*z))*(.7+.3*wave);
              accent=f>.68 && (noise>.56 || abs(y-center)<.023);
            }
            break;
          }
          case "note1-fig1": {
            const r=hypot((x-.24)*5,(y-.51)*2.7);
            f=.65*bell(r**3)*(.76+.26*cos(21*r-t));
            if(x>.52) {
              f=.94*bell((x-.75)/.17)*bell((y-.51)/.075);
              accent=true;
            } else if(abs(y-.51)<.04){f*=1.7;accent=true;}
            break;
          }
          case "note1-fig2": {
            const right=x>.5, a=(x-(right?.72:.25))*6, b=v*1.55;
            const r=hypot(a,b), shift=right?-t:t;
            f=(.54+.42*cos(21*r+shift*2))*bell(r/(right?.92:.68));
            if(right && a>0) {
              const z=bell((b+.44*a)/.14)*bell((a-.77)/.68);
              f+=z; accent=z>.31;
            }
            break;
          }
          case "note2-hero":
          case "note2-fig1": {
            const single=key.endsWith("hero"), k=single?0:Math.floor(x*3);
            const a=single?u:(x*3-k)*2-1;
            const spread=single?.16+.46*phase:[.3,.64,.16][k]*(1+.07*breathing);
            const height=(.81-.69*spread)/(1+(a/spread)**2);
            const d=y-.853+height;
            f=clamp(1+d*18)*clamp((.87-y)*60)*(.38+.55*bell(d/.085)+.11*wave);
            if(!single && abs(a)>.93) f=0;
            accent=d<.075 && abs(a)<spread*.72 && (single||k===2);
            break;
          }
          case "note2-fig2": {
            const right=x>.5, a=(x%0.5)*2;
            if(a<.06||a>.94) break;
            const b=right?.67-.52*a**4*(1+.1*breathing):.82-.79*exp(-3*a);
            const alt=right?.67:.64-.26*a;
            f=.86*bell((y-b)/.041)+.76*bell((y-alt)/.033);
            accent=abs(y-(right?b:alt))<.04;
            break;
          }
          case "note3-hero": {
            const d=y-ridge(x);
            f=.56*bell((x-.69)/.36)*bell((y-.59)/.24)*(.75+.35*wave);
            f+=(.49+.36*cos(70*d+8*x))*bell(d/.175)+.32*bell(d/.043);
            accent=abs(d)<.038;
            break;
          }
          case "note3-fig2": {
            if(x<.05 || y>.86) break;
            const z=(y-.12)*(.32+1.2*x)+.036*sin(8*x-t*.46);
            const distance=(z-.29)*12;
            f=bell(distance/2.6)*(.56+.42*cos(distance*6.28));
            accent=abs(distance)<.22;
            break;
          }
          case "note3-fig1": {
            const b=y<.5, width=b?.92:.25;
            if(x<.04||x>.04+width) break;
            f=.76*bell(((y-(b?.32:.716))/.103)**4)*(.83+.16*wave);
            accent=!b;
            break;
          }
          case "note4-hero": {
            // A fixed reference and a moving frontier partition the same field.
            if(x<.025||x>.975||y<.17||y>.86||abs(i-.21*w)<step) break;
            const d=x-frontier(y);
            const bands=.5+.5*cos(62*d+3*sin(9*y));
            f=d<0 ? .27+.48*bands+.12*wave : .08+.24*noise*noise;
            f+=.69*bell(d/.028);
            accent=abs(d)<.023;
            break;
          }
          case "note4-fig1": {
            if(x<.26||x>.965) break;
            const row=Math.round((y-.26)/.18);
            if(row<0||row>=cuts.length) break;
            const d=x-cuts[row], offset=y-(.26+.18*row);
            const ripple=.012*sin(25*x-2*t+row);
            f=bell((offset-ripple)/.04)*(d<0?.69+.28*wave:.18);
            f+=.87*bell(d/.027)*bell(offset/.067);
            accent=abs(d)<.034;
            break;
          }
          case "note4-fig2": {
            if(x<.03||x>.97) break;
            // Many source streams share a single, bandwidth-limited channel.
            const spread=clamp((.47-x)/.4);
            const center=.46+.034*sin(13*x-1.6*t);
            for(let k=-3;k<=3;k++){
              const offset=k*.081+.032*sin(15*x+k-1.3*t);
              f+=bell((y-center-spread*offset)/.032);
            }
            f*=.85/(1+6*(1-spread)**3);
            accent=abs(x-.5)<.055;
            break;
          }
          default: {
            const r=hypot(u+.2*sin(7*y+t*.25),v+.16*cos(8*u-t*.32));
            f=(.37+.25*cos(13*r-t*.47)+.15*cos(20*y+t*.6))*edge*edge*(3-2*edge);
          }
        }
        const density=clamp(f*(.76+.42*noise+.11*wave));
        if(density<.055) continue;
        c.fillStyle=accent?red:ink;
        c.globalAlpha=key?(.22+.78*density):.32*density;
        c.fillText("·.:-+×*"[Math.floor(density*6.99)],i,j);
      }
    }
    if(!key) return;
    c.globalAlpha=1;
    c.font=mono(small?10:12);
    function label(x,y,str,col=muted,align="center"){
      c.fillStyle=col; c.textAlign=align; c.fillText(str,x*w,y*h);
    }
    function line(x,y,X,Y,col=muted,dash=false){
      c.strokeStyle=col; c.lineWidth=.8;
      c.setLineDash(dash?[3,5]:[]);
      c.beginPath(); c.moveTo(x*w,y*h); c.lineTo(X*w,Y*h); c.stroke();
    }
    const split=()=>line(.5,.08,.5,.91,color("line"));
    switch(key){
      case "note1-hero":
        label(.024,.08,"U",ink,"left"); label(.395,.08,"C",red);
        line(.395,.16,.395,.438); line(.395,.602,.395,.93);
        label(.97,.08,"O(C,U)",red,"right");label(.97,.933,"N = O⊥",muted,"right");
        break;
      case "note1-fig1":
        label(.24,.077,"H"); label(.5,.43,"C"); label(.75,.08,"O(C,U)",red);
        line(.24,.17,.24,.84,muted,true); line(.04,.51,.935,.51,red);
        label(.25,.93,"N");label(.75,.9,"C(N) = 0"); break;
      case "note1-fig2":
        split(); label(.25,.08,"RSI / μ");label(.75,.08,"C → C′",red);
        line(.839,.18,.839,.83,muted,true); line(.72,.5,.951,.305,red);
        label(.95,.30,"↗",red);break;
      case "note2-hero":
        label(.02,.08,"Top-k",ink,"left");label(.98,.08,"Var ↓",red,"right");
        line(.02,.875,.98,.875);line(.5,.113,.5,.88,red,true);break;
      case "note2-fig1":
        ["01 / Fit","02 / Top-k","03 / Tune"].forEach((s,i)=>{
          label((i+.5)/3,.09,s,i===2?red:muted);
          line((i+.05)/3,.87,(i+.95)/3,.87);
        }); break;
      case "note2-fig2":
        split();label(.25,.085,"ΔVⱼ  /  ΔCⱼ");label(.75,.085,"16M₃ a⁴ / 3v⁴",red);
        line(.18,.24,.18,.83,muted,true);label(.18,.91,"stop",red);
        label(.93,.88,"a →");break;
      case "note3-fig1":
        label(.04,.1,"AlexNet   ≈240 MB / 56.5%",ink,"left");
        label(.04,.515,"237 lines + 62.18 MiB / 66.0%",red,"left");
        line(.32,.72,.92,.72,muted,true);label(.64,.87,"Hε(F) − I_prior");break;
      case "note3-hero":
        label(.025,.085,"K_code + T_comp",red,"left");
        label(.98,.925,"B_param",muted,"right"); break;
      case "note3-fig2":
        label(.02,.08,"Q_data ↑",ink,"left");label(.98,.08,"T_comp ↑ ⇒ B_param ↓",red,"right");
        line(.18,.75,.18,.38,red); label(.18,.38,"↑",red);
        line(.5,.34,.75,.56,red); label(.75,.56,"↘",red);
        label(.96,.93,"K_code + ΔB_param",muted,"right");line(.05,.2,.05,.86);line(.05,.86,.95,.86);
        break;
      case "note4-hero":
        label(.025,.08,"E_t",ink,"left");
        label(.975,.08,"R_t = Ω ∖ E_t",muted,"right");
        line(.21,.15,.21,.88,muted,true);
        label(.21,.935,"t₀");label(frontier(.86),.935,"t",red);
        break;
      case "note4-fig1":
        label(.025,.08,"Intent",ink,"left");label(.47,.08,"Statement");label(.97,.08,"Kernel",ink,"right");
        label(.265,.08,"→");label(.705,.08,"→");
        ["Trust","Domain","Premise","Goal"].forEach((name,i)=>{
          const y=.26+.18*i;
          label(.025,y,"0"+(i+1)+" / "+name,muted,"left");
          line(cuts[i],y-.068,cuts[i],y+.068,red);
        });
        break;
      case "note4-fig2": {
        label(.03,.08,"Source",ink,"left");label(.5,.08,"Relay",red);label(.97,.08,"Receiver",ink,"right");
        label(.265,.08,"→");label(.705,.08,"→");
        line(.5,.18,.5,.36,muted,true);line(.5,.56,.5,.75,muted,true);
        const reach=.08+.59*phase;
        line(.035,.83,reach,.83,muted,true);line(reach,.83,.965,.83,red);
        label(reach,.83,"←",red);label(.965,.925,"Audit / c ↑",red,"right");
        break;
      }
    }
  }
  const visible=new Set();
  let timer;
  function tick(all=false){
    clearTimeout(timer);
    const t=reduced.matches?0:performance.now()/1000;
    for(const canvas of all?canvases:visible) paint(canvas,t);
    if(!document.hidden && !reduced.matches && visible.size) timer=setTimeout(tick,115);
  }
  const refresh=()=>tick(true);
  const watch=new IntersectionObserver(entries=>{
    for(const e of entries) e.isIntersecting?visible.add(e.target):visible.delete(e.target);
    tick();
  },{rootMargin:"120px"});
  const resize=new ResizeObserver(refresh);
  canvases.forEach(c=>{watch.observe(c);resize.observe(c);});
  reduced.addEventListener("change",refresh);
  document.addEventListener("visibilitychange",()=>tick());
  document.addEventListener("themechange",refresh);
  document.fonts.ready.then(refresh);
})();
