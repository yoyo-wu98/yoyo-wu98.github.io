(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const { PI, abs, cos, sin, exp, tanh, hypot, atan2, min, max } = Math;
  const tau = 2 * PI;
  const bell = x => exp(-x * x);
  const clamp = x => max(0, min(1, x));
  const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const curve = f => seq(121, i => [i / 120, f(i / 120)]);

  // Normalized d=3 log-concave variance envelope samples (from Paper 01).
  const lower = [0,.00054,.00215,.00479,.00845,.01309,.01871,.02529,.03283,.04132,.05076,.06115,.0725,.0848,.09808,.11233,.12758,.14385,.16114,.1795,.19894,.2195,.24122,.26413,.28829,.31376,.34061,.3689,.39873,.43022,.46348,.49869,.53603,.57576,.6182,.66381,.71321,.7674,.82808,.899,1];
  const upper = [0,.1613,.23064,.28452,.33027,.37073,.40739,.44112,.4725,.50192,.52968,.556,.58104,.60496,.62785,.64982,.67093,.69124,.71082,.72971,.74795,.76557,.7826,.79907,.815,.83041,.84531,.85971,.87363,.88707,.90004,.91254,.92456,.93609,.94714,.95767,.96765,.97704,.98575,.99361,1];
  function boundary(vals, x) {
    const i = min(39, Math.floor(40 * x)), f = 40 * x - i;
    const w = i === 0 && vals === upper ? Math.sqrt(f) : f;
    return 1 - vals[i] - (vals[i + 1] - vals[i]) * w;
  }

  // Exact W(3,3) symplectic quadrangle over F_3^4 (40 points, 40 isotropic lines).
  const w33Lines = (() => {
    const norm = v => v.map(x => (x * v.find(Boolean)) % 3).join("");
    const names = [...new Set(seq(80, i => norm((i + 1).toString(3).padStart(4, "0").split("").map(Number))))].sort();
    const pts = names.map(s => s.split("").map(Number));
    const sets = new Set();
    pts.forEach((x, i) => pts.forEach((y, j) => {
      if (i >= j || (x[0] * y[1] - x[1] * y[0] + x[2] * y[3] - x[3] * y[2]) % 3) return;
      const span = [1, 2].map(k => names.indexOf(norm(x.map((a, m) => (a + k * y[m]) % 3))));
      sets.add([i, j, ...span].sort((a, b) => a - b).join(","));
    }));
    return [...sets].map(s => s.split(",").map(Number));
  })();

  // Illustrative geometry. The ID fixes the sample; time only changes the projection.
  function catalogStudy(key, t, {path, dot, tag, field, ink, muted, red, aspect}) {
    const n = Number(key.slice(1));
    let seed = key.charCodeAt(0) * 65537 + n * 171;
    const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const angle = t * .46 + random() * tau;
    const u = sin(angle), v = cos(angle), sweep = .5 + .42 * u;
    const stroke = points => path(points, red, 1, 1.65);
    const line = (a,b,alpha=.22) => path([a,b], ink, alpha, .85);
    const ring = (x,y,rx,ry,skew=0,count=64) => seq(count+1, i => {
      const a = i*tau/count;
      return [x+(rx*cos(a)+skew*sin(a))/aspect, y+ry*sin(a)];
    });
    const trace = (f, color=red) => {
      path(curve(f),color,1,1.65);
      dot([sweep,f(sweep)], color, 3.3);
    };
    const bands = (count, f, focus) => {
      for (let i=0; i<count; i++) path(f(i),ink,.18+.48*i/count,.9);
      stroke(f(focus));
    };
    const level = (text,x,y) => tag(text,x,y,muted,"center");

    switch (key) {
      case "f01": case "f02": case "t01": {
        // Transport a family of ellipses; rotary planes twist, chain joints lock.
        const count = key==="t01" ? 7 : 19;
        const frame = i => {
          const s=i/(count-1), a=tau*s+angle;
          const cx = .14+.72*s;
          if(key==="f01") return ring(cx,.5+.13*cos(Math.PI*s),.16+.11*s,.31-.13*s,.13*(2*s-1)+.04*u);
          if(key==="f02") return ring(cx,.5+.1*sin(a),.12,.29,.19*cos(a));
          return ring(cx,.5,.13,.24+.11*sin(a),.08*u,8);
        };
        const planes=seq(count,frame);
        for(let j=0;j<planes[0].length-1;j+=key==="t01"?1:8)
          path(planes.map(plane=>plane[j]),ink,.21,.8);
        planes.forEach((plane,i)=>path(plane,ink,.18+.48*i/count,.9));
        stroke(frame(sweep*(count-1)));
        tag(key==="f01"?"Σ₀":key==="f02"?"Q":"G₁",0,.05);
        tag(key==="f01"?"Σ₁":key==="f02"?"K":"Gₖ",1,.95,red,"right");
        break;
      }
      case "f03": case "t06": {
        const edge = .70+.045*v;
        const top = x => .85-.69*Math.sqrt(max(0,1-((x-.37)/(edge-.37))**2));
        field((x,y) => y>top(x) && y<.85 ? .4+.45*cos(x*50-y*16+angle) : 0);
        line([0,.85],[1,.85],.75);
        path(curve(top));
        const spike=edge+.13+.085*u;
        stroke([[spike,.85],[spike,.12]]);
        dot([spike,.12],red,3);
        if(key==="t06") trace(x=>.49+.30*cos(13*Math.acos(2*x-1)+angle)*(.35+.65*x));
        else for(let j=0;j<45;j++){
          const x=.10+random()*.54;
          line([x,.85],[x,top(x)],.36);
        }
        tag(key==="f03"?"BBP":"Kᵣ",0,.04);
        break;
      }
      case "f04": case "f10": case "t02": {
        const count=key==="t02"?4:key==="f10"?2:13;
        const p = i => {
          const a=tau*i/count+.25*u;
          return [.5+.34*cos(a),.5+.32*sin(a)+.11*sin(2*a)];
        };
        for(let j=0;j<24;j++){
          const a=j*tau/24;
          path(seq(80,i=>{
            const b=a+i*.032+.18*u, r=exp(-i/(key==="f04"?38:94));
            return [.5+.44*r*cos(b), .5+.4*r*sin(b)+.055*sin(2*b)];
          }),ink,.26);
        }
        stroke(seq(count+1,p));
        for(let i=0;i<count;i++) dot(p(i),red,3);
        if(count<=4) level(count===4?"binary16":"I",.5,.5);
        break;
      }
      case "f05": case "t05": case "a06": {
        // Slices of a cross-polytope, a budget simplex, or a changing lattice basis.
        const project = (x,y,z) => [.5+.28*x+.16*y+.04*u*z,.5+.11*x-.14*y+.29*z];
        if(key==="f05"){
          for(let i=-9;i<=9;i++){
            const h=i/9,r=1-abs(h);
            path([project(r,0,h),project(0,r,h),project(-r,0,h),project(0,-r,h),project(r,0,h)],ink,.55);
          }
          for(const y of [-1,1]) for(const x of [-1,1]){
            line(project(x,y,-1),project(x,y,1));
            for(const z of [-1,1]) line(project(x,y,z),project(-y,x,z));
          }
          const h=.6*u,r=1-abs(h);
          stroke([project(r,0,h),project(0,r,h),project(-r,0,h),project(0,-r,h),project(r,0,h)]);
        } else if(key==="t05"){
          const a=[.5,.05], b=[.06,.9], c=[.94,.9], p=[.5+.19*u,.60+.14*v];
          path([a,b,c,a]);
          for(let j=0;j<=16;j++){
            const s=j/16;
            for(const [x,y] of [[a,b],[b,c],[c,a]]) line(p,[x[0]*s+y[0]*(1-s),x[1]*s+y[1]*(1-s)]);
          }
          stroke([a,p,c]); dot(p,red,4);
        } else {
          const p=(j,k)=>[.5+.043*(j+.45*k*u),.5+.044*(k-.51*j*u)];
          for(let j=-7;j<=7;j++){
            line(p(j,-7),p(j,7)); line(p(-7,j),p(7,j));
            for(let k=-7;k<=7;k++) dot(p(j,k),abs(k-j)<2?red:ink,1.3);
          }
          stroke([p(-7,-7),p(7,7)]);
        }
        break;
      }
      case "f06": case "f09": case "a03": {
        const bellAt = x => .86-.72*x*5/(Math.cosh(2.4*x)**2);
        const law = x => key==="f09" ? bellAt(x) : .90-.78*(1-exp(-x*(3.7+u)));
        const ticks=key==="a03"?12:24;
        for(let i=0;i<ticks;i++){
          const x=i/ticks, y=law(x);
          line([x,.94],[x,y],.49);
          if(key==="a03") path([[x,y],[x+1/ticks,y]],ink,.9,1.8);
        }
        if(key==="f06") bands(12,i=>curve(x=>.15+.72*x**(1+i/3)),5+3*u);
        else line([0,.45+.14*u],[1,.45+.14*u],.7);
        trace(law);
        tag(key==="a03"?"W":key==="f09"?"sech²":"t",.02,.04);
        break;
      }
      case "f07": case "a04": case "a07": {
        const fn = (x,i) => {
          const z=2*x-1;
          return .5-.38*(key==="a04"?tanh(z*(1+i/1.6)):z/Math.sqrt(z*z+.006+i*.05));
        };
        line([0,.5],[1,.5]);line([.5,0],[.5,1]);
        bands(21,i=>curve(x=>fn(x,i)),sweep*18);
        if(key==="a07") for(let j=0;j<16;j++){
          const y=Math.round(12*fn((j+.5)/16,9))/12;
          path([[j/16,y],[(j+1)/16,y]],ink,1,2.1);
        }
        if(key==="a04") for(const y of [.12,.88]) path([[0,y],[1,y]],ink,.55,1,[3,4]);
        break;
      }
      case "f08": case "t03": {
        const ridge=x=>.51+.24*sin(5*x+u);
        if(key==="f08"){
          field((x,y)=>.8*cos(70*(y-ridge(x))**2+4*x+angle)*bell((y-ridge(x))/.31));
          trace(ridge);
        } else {
          const vertices=seq(3,i=>[.5+.35*cos(.3*u+tau*i/3),.5+.39*sin(.3*u+tau*i/3)]);
          for(const p of vertices){
            for(let i=0;i<150;i++){
              const a=random()*tau,r=.083+.015*random()+.01*v;
              dot([p[0]+r*cos(a)/aspect,p[1]+r*sin(a)],ink,.84);
            }
            stroke([p,[.5,.5]]);
          }
          path([...vertices,vertices[0]],ink,.58);
          dot([.5,.5],red,3.8);
        }
        break;
      }
      case "t04": case "t09": case "a08": {
        const count=key==="t04"?3:key==="a08"?4:5;
        const cell=(i,j,k)=>[(i+.5+.66*(j/8-.5))/count,.5+.58*(k/8-.5)+.1*(j/8-.5)+.1*sin(i+angle)];
        for(let i=0;i<count;i++){
          for(let j=0;j<=8;j++){
            line(cell(i,j,0),cell(i,j,8));line(cell(i,0,j),cell(i,8,j));
            for(let k=0;k<=8;k++){
              const active=key==="t04"?((j&k)===0):j===k;
              if(active) dot(cell(i,j,k),ink,1.55);
            }
          }
        }
        for(const row of key==="t09"?[2,6]:key==="a08"?[0,8]:[4]){
          const pts=seq(count*2,i=>cell(i>>1,8*(i%2),row));
          stroke(pts);pts.forEach(p=>dot(p));
        }
        break;
      }
      case "t07": case "a10": {
        for(let i=0;i<30;i++){
          const y=.04+.92*i/29;
          const side=i<15?-1:1;
          const x=.5+(key==="t07"?random()-.5:side*(.10+random()*.33))*(.9+.08*u);
          path([[.5,y],[x,y]],i%6===1?red:ink,.8,1.45);
          dot([x,y],i%6===1?red:ink,1.8);
        }
        line([.5,0],[.5,1],.85);
        if(key==="t07") stroke([[.42,.09],[.42,.91],[.58,.91],[.58,.09]]);
        else {tag("bid",0,.04);tag("ask",1,.96,red,"right");}
        break;
      }
      case "t08": case "a09": {
        const depth=6;
        const loc=(d,i)=>[(i+.5)/2**d,.065+.865*d/depth];
        const focus=Math.floor(sweep*2**depth);
        for(let d=1;d<=depth;d++) for(let i=0;i<2**d;i++){
          const a=loc(d-1,i>>1), b=loc(d,i);
          const hit=(focus>>(depth-d))===i;
          const pts=key==="a09"?[a,[a[0],b[1]-.06],[b[0],b[1]-.06],b]:[a,b];
          if(hit) stroke(pts); else path(pts,ink,.56,.9);
          dot(b,hit?red:ink,hit?2.9:1.35);
        }
        const y=key==="t08"?.57:.72;
        path([[0,y],[1,y]],red,.7,1,[3,4]);
        break;
      }
      case "t10": case "a02": {
        const filter=(x,k)=>{
          const a=Math.acos(2*x-1);
          if(key==="a02") return .5-.38*cos(k*a)*(.67+.27*u);
          return .5-.39*(x===0?(-1)**k:x===1?1:sin((k+1)*a)/((k+1)*sin(a)));
        };
        line([0,.5],[1,.5],.72);
        for(let i=2;i<=12;i++) path(curve(x=>filter(x,i)),ink,.22);
        trace(x=>filter(x,n+6));
        tag(key==="a02"?"Tₖ":"Uₖ",.035,.04);
        break;
      }
      case "a01": case "a05": {
        for(let i=0;i<18;i++){
          const x=(i+.5)/18;
          const selected=random()<.28;
          const y=.5+.24*sin(9*x+angle);
          const a=[x,.12], b=[x,y], c=[x,.88];
          line(a,c);dot(a,ink,1.5);dot(c,ink,1.5);
          if(selected) stroke([a,b]);
          if(key==="a01") path(ring(x,y,.04,.12,.038*v),selected?red:ink,.8);
          else dot(b,selected?red:ink,2.7);
        }
        path(curve(x=>.5+.24*sin(9*x+angle)),ink,.8);
        tag(key==="a01"?"K":"KV",0,.01);
        tag(key==="a01"?"V":"SSM",1,.99,red,"right");
        break;
      }
      case "m01": {
        // Unified triad: riverbed curve, polar ring, and discrete lattice points.
        field((x,y)=>.55*bell((y-(.54+.22*sin(6*x+angle)))/.16)*cos(22*x-3*angle));
        for(let i=0;i<7;i++) path(curve(x=>.54+(.08+.03*i)*sin(5*x+i*.4+angle)),ink,.24+.06*i,.8);
        stroke(ring(.5,.5,.26,.28,.07*u,48));
        for(let j=1;j<=7;j++) dot([j/8,.16+.68*((j*3)%7)/7],j===4?red:ink,2.1);
        tag("A–G",0,.04);
        tag("d≥7",1,.96,red,"right");
        break;
      }
      case "n01": case "n06": case "n07": {
        // Mesoscopic riverbed channel with finite leaf partitions (A, F, G).
        const ch = x => .52+.24*sin(4.5*x+angle)+.07*cos(11*x-angle);
        field((x,y)=>bell((y-ch(x))/.14)*(.75+.25*cos(36*x+angle)));
        const leaves = key==="n06" ? 14 : key==="n07" ? 6 : 9;
        for(let i=1;i<leaves;i++){
          const x=i/leaves;
          line([x,.08],[x,.92],.32);
          dot([x,ch(x)],i===Math.floor(sweep*leaves)?red:ink,2.2);
        }
        trace(ch);
        tag(key==="n01"?"d=4..6":key==="n06"?"d*=14":"R^6",0,.04);
        tag(key==="n01"?"6/5":key==="n06"?"SGD":"L2",1,.96,red,"right");
        break;
      }
      case "n02": case "n03": {
        // Non-Euclidean Schatten 1/3 embedding and epoch-frozen spectral steps.
        const count = key==="n02" ? 14 : 9;
        for(let i=0;i<count;i++){
          const s=i/(count-1);
          path(ring(.5,.5,.12+.32*s,.38-.22*s,.12*u*s,40),ink,.18+.42*s,.85);
        }
        const pts = seq(8,i=>[.12+.76*i/7, .82-.68*(i/7)**(key==="n03"?1.75:1.15)+.05*sin(i*2+angle)]);
        stroke(pts);
        pts.forEach((p,i)=>dot(p,i%2===0?red:ink,2.6));
        tag(key==="n02"?"1/3":"O(ε^-7/4)",0,.04);
        tag(key==="n02"?"Sp":"HJ",1,.96,red,"right");
        break;
      }
      case "n04": case "n05": {
        // Discrete BFP dead zones / scale cliffs (N04) and stable-rank gate (N05).
        if(key==="n04"){
          for(let i=1;i<10;i++){
            const x=i/10;
            line([x,.1],[x,.9],.26);
            const y = i<5 ? .72 : .28;
            path([[x-.05,y],[x+.05,y]],i===5?red:ink,.9,2);
          }
          stroke([[.08,.72],[.48,.72],[.50,.28],[.92,.28]]);
          dot([.50,.28],red,3.4);
          tag("MXFP4",0,.04);
          tag("cliff",1,.96,red,"right");
        } else {
          const upper = x => .88-.72*sin(PI*x)**1.2;
          const lower = x => .88-.32*sin(PI*x)**1.6;
          bands(9,i=>curve(x=>lower(x)+(upper(x)-lower(x))*i/8),4);
          stroke(curve(upper));
          dot([sweep,upper(sweep)],red,3.2);
          tag("r_eff",0,.04);
          tag("skip",1,.96,red,"right");
        }
        break;
      }
    }
  }

  function paintThumb(canvas, t) {
    const key = canvas.dataset.thumb;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = min(2.5, devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const css = getComputedStyle(root);
    const ink = css.getPropertyValue("--ink").trim();
    const muted = css.getPropertyValue("--secondary").trim();
    const red = css.getPropertyValue("--accent").trim();
    const paper = css.getPropertyValue("--paper").trim();

    const sx = 16, sy = 18, W = w - 2 * sx, H = h - 2 * sy, aspect = W / H;
    ctx.translate(sx, sy);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";

    const path = (pts, color = ink, alpha = 1, width = 1, dash = []) => {
      ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      for (const [x, y] of pts) ctx.lineTo(x * W, y * H);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const dot = ([x, y], color = red, r = 2.4) => {
      ctx.fillStyle = color; ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(x * W, y * H, r, 0, tau); ctx.fill();
    };
    const tag = (text, x, y, color = muted, align = "left") => {
      ctx.fillStyle = color; ctx.globalAlpha = .90;
      ctx.font = '10.5px "Fragment Mono", monospace';
      ctx.textAlign = align;
      ctx.fillText(text, x * W, y * H);
      ctx.textAlign = "center";
    };
    const orbit = (n, cx, rx, ry, angle = 0) =>
      seq(n + 1, i => [cx + rx * sin(angle + tau * i / n), .5 - ry * cos(angle + tau * i / n)]);

    const field = sample => {
      const step = 6.0;
      ctx.font = '9.5px "Fragment Mono", monospace';
      for (let i = step / 2; i < W; i += step) {
        for (let j = 2; j <= H - 2; j += step * 1.18) {
          const x = i / W, y = j / H;
          const f = sample(x, y);
          const noise = sin(57 * i + 89 * j + sin(i - j));
          const a = min(1, abs(f) * (.92 + .14 * noise));
          if (a < .08) continue;
          ctx.globalAlpha = .20 + .76 * a;
          ctx.fillStyle = f < 0 ? red : ink;
          ctx.fillText("·.:-+×*"[Math.floor(6.99 * a)], i, j);
        }
      }
    };

    if (/^[ftamn]\d{2}$/.test(key)) {
      catalogStudy(key, t + phaseOffset, {path, dot, tag, field, ink, muted, red, aspect});
      return;
    }
    const phase = sin(t * .6);
    if (key === "paper-07") {
      const u=.45, v=.728, p=.48+.31*sin(.41*t);
      const typical=x=>.88-.76/(1+exp(-22*(x-u)));
      const rel=x=>.12+.76/(1+exp(-44*(x-v)));
      field((x,y)=>{
        const z=.16+.07*cos(5*x-.32*t);
        return bell((y-typical(x))/z)-.93*bell((y-rel(x))/.105);
      });
      path(curve(typical),ink,.95,1.3);path(curve(rel),red,1,1.5);
      for(const [x,k] of [[u,"h"],[v,"c"]]){
        path([[x,.04],[x,.96]],muted,.6,.9,[3,4]);tag(k,x,1.07,ink,"center");
      }
      dot([p,typical(p)],ink,3);dot([p,rel(p)],red,3);
      tag("Q",0,-.07,ink,"left");tag("γ",1,1.07,red,"right");
    } else if (key === "paper-08") {
      const a=.25+.14*sin(.38*t);
      const l=y=>.5-.46*y, r=y=>1-l(y);
      field((x,y)=>{
        const w=(x-.5)/(.04+.45*y);
        const density=bell(1.6*w)*(.7+.29*cos(7*y-.53*t));
        return y<a?-density:density;
      });
      path([[.04,1],[.5,0],[.96,1],[.04,1]],ink,.9,1.3);
      for(let j=1;j<7;j++)path([[.5,0],[.04+.92*j/7,1]],ink,.25);
      path([[l(a),a],[r(a),a]],red,1,2);dot([l(a),a]);dot([r(a),a]);
      tag("hᵈ",r(a)+.055,a,red,"left");tag("T",.04,.86,ink,"left");
    } else if (key === "paper-09") {
      const p=.5+.42*sin(.42*t);
      field((x,y)=>{
        const k=(y-.08)/(.025+.82*x);
        return .86*bell(2.1*(k-.52))*(.86+.14*cos(13*x-.5*t));
      });
      for(let j=1;j<=6;j++){
        const f=x=>.08+.82*j*x/6;
        path(curve(f),j===1?red:ink,j===1?1:.62,j===1?1.7:1);
        dot([p,f(p)],j===1?red:ink,j===1?3.1:2);
      }
      tag("log λⱼ",0,-.065,ink,"left");tag("Hₜ",1,1.07,red,"right");
    } else if (key === "paper-10") {
      // Full source, p=1/5, t=1/2, q=3/4. The horizontal axis is c/(1/8).
      const low = x => (1 + x) / 4;
      const review = x => (.25 + .5 * low(x)) / (5 * low(x));
      const approve = x => 1 / (5 * (1 - low(x)));
      const height = v => .89 - 6 * (v - .27);
      const value = x => height(max(review(x), approve(x)));
      field((x, y) => y < value(x) || y > .93 ? 0 :
        (.55 + .28 * cos(36 * x + 17 * y)) * bell((y - value(x)) / .36));
      for (const f of [review, approve]) {
        path(curve(x => min(.93, height(f(x)))), muted, .6, 1, [3, 4]);
      }
      path(curve(value), ink, 1, 1.6);
      path([[0, .93], [1, .93]], ink, .6);
      const x = .5 + .48 * phase;
      path([[x, .93], [x, value(x)]], red, 1, 1.5);
      dot([x, value(x)], red, 3.3);
      tag("V(c)   q = 3/4", 0, .04, ink);
      tag("0", 0, 1.02);
      tag("c = 1/8", 1, 1.02, red, "right");
    } else if (key === "short-05") {
      // The lock and the edited definition agree at 14 but disagree at 3.
      tag("n % 2 = 0", 0, .02, ink);
      tag("n % 1 = 0", 0, .97, red);
      for (let n = 0; n <= 14; n++) {
        const x = .04 + .92 * n / 14, odd = n % 2;
        const a = [x, .27], b = [x, .76];
        const color = odd ? red : ink;
        path([a, b], color, odd ? .75 : .26, 1, odd ? [3, 4] : []);
        dot(a, ink, 3.4);
        if (odd) dot(a, paper, 2.2);
        dot(b, color, 3.4);
        if (odd) {
          const r = 4 + cos(.8 * n - t);
          dot([x, .5], paper, 7);
          for (const s of [-1, 1]) path([[x - r / W, .5 - s * r / H], [x + r / W, .5 + s * r / H]], red, 1, 1.5);
        }
        if (n === 3 || n === 14) tag(String(n), x, .14, color, "center");
      }
    } else if (key === "short-06") {
      // Project onto a score bisector in screen coordinates to keep the right angle.
      const slope = .55;
      const point = (u, v) => [.5 + (u - slope * v) / aspect, .5 + slope * u + v];
      field((x, y) => {
        const d = (x - .5) * aspect + slope * (y - .5);
        return (d < 0 ? 1 : -1) * (.58 + .28 * cos(34 * d)) * bell(d / .64);
      });
      path([point(0, -.5), point(0, .5)], ink, 1, 1.5);
      const v = .13 * phase, a = point(-.46, v), b = point(0, v);
      path([a, b], red, 1, 2);
      path([point(-.06, v), point(-.06, v + .06), point(0, v + .06)], ink);
      dot(a, ink, 3.3);
      dot(b, red, 3.3);
      tag("s₁", 0, .04, ink);
      tag("s₂", 1, .96, red, "right");
    } else if (key === "short-07") {
      // The eight-vote benchmark escalates at the first disagreement.
      const vote = (n, k) => [.04 + .115 * n, .5 + .055 * (n - 2 * k)];
      for (let n = 0; n <= 8; n++) {
        for (let k = 0; k <= n; k++) {
          const a = vote(n, k), unanimous = k === 0 || k === n;
          if (n < 8) {
            for (const next of [k, k + 1]) {
              path([a, vote(n + 1, next)], ink, unanimous ? .85 : .21);
            }
          }
          dot(a, ink, unanimous ? 2.6 : 1.3);
        }
      }
      const stop = Math.round(5 + 3 * phase), end = vote(stop, stop - 1);
      path([vote(0, 0), vote(stop - 1, stop - 1), end], red, 1, 2);
      dot(end, red, 3.6);
      tag("K = 8", 0, .04, ink);
      tag("defer", 0, .96, red);
    } else if (key.startsWith("short-")) {
      window.shortPlate(Number(key.slice(6)),t,{aspect,field,path,dot,label:tag,ink,muted,red,hero:false});
    } else if (key === "paper-01") {
      const lo = x => boundary(lower, x), hi = x => boundary(upper, x);
      const probe = .4 + .08 * sin(t * .42);
      field((x, y) => {
        const z = (y - hi(x)) / (lo(x) - hi(x));
        if (z < 0 || z > 1) return 0;
        const r = hypot(2 * x - 1, 1.5 * z - .75);
        return .16 + sin(PI * z) * (.54 + .30 * cos(18 * r - 1.3 * t));
      });
      path(curve(lo), ink, .92, 1.1);
      path(curve(hi), ink, .92, 1.1);
      path([[probe, hi(probe)], [probe, lo(probe)]], red, 1, 1.3);
      for (const y of [lo(probe), hi(probe)]) { dot([probe, y], paper, 3.6); dot([probe, y], red, 2.3); }
      tag("Var Y", 0, -.02, ink, "left");
      tag("Var I", 1, 1.03, muted, "right");
    } else if (key === "paper-02") {
      const flow = (x, k) => .5 + .46 * k * exp(-3.6 * x) * cos(9 * x + .15 * phase) + .11 * sin(14 * x - .5 * t) * exp(-3 * x);
      field((x, y) => {
        const z = (y - flow(x, 0)) / (.04 + .40 * exp(-3.8 * x));
        return bell(z) * (.76 + .30 * cos(32 * x - 1.8 * t + z * z)) * (x > .70 ? -1 : 1);
      });
      for (let k = -4; k <= 4; k++) {
        path(curve(x => flow(x, k / 4)), ink, .44, .75);
        const x = (.08 * t + (k + 4) * .382) % 1;
        dot([x, flow(x, k / 4)], x > .66 ? red : ink, 1.6);
      }
      for (const y of [.44, .56]) path([[.64, y], [1, y]], red, .95, 1.1);
      tag("[0.5317, 0.53691]", 1, .16, red, "right");
    } else if (key === "paper-03") {
      const rx = min(.46, .48 / aspect * 1.05), ry = .46;
      const pts = orbit(40, .5, rx, ry, .03 * phase);
      const nodes = orbit(40, .5, rx * .60, ry * .60, -.045 * phase);
      field((x, y) => bell((y - .76 + .54 * bell(4.5 * x - 2.25)) / .11) * (.70 + .28 * cos(28 * x - t)));
      for (const hi of [false, true]) {
        w33Lines.forEach((line, i) => {
          if (line.includes(0) !== hi) return;
          for (const p of line) path([pts[p], nodes[i]], hi ? red : ink, hi ? .82 : .13, hi ? .95 : .55);
          if (hi) dot(nodes[i], red, 2.0);
        });
      }
      pts.slice(0, 40).forEach((p, i) => dot(p, i ? ink : red, i ? 1.4 : 2.8));
      tag("W(3,3)", 0, .02, ink, "left");
      tag("160", 1, 1.02, red, "right");
    } else if (key === "paper-04") {
      const wave = (x, k = 3.8 + .9 * phase) => .5 - .40 * tanh(k * (2 * x - 1));
      field((x, y) => {
        const z = (y - wave(x)) / (.07 + .14 * bell(4.5 * x - 2.25));
        return bell(z) * (.68 + .34 * cos(6.5 * z + 19 * x - 1.3 * t));
      });
      for (let i = 1; i < 9; i++) path(curve(x => wave(x, i * .85 + .2 * phase)), ink, .24, .75);
      path(curve(x => wave(x)), ink, .94, 1.15);
      path(curve(x => wave(x) + (.065 + .018 * phase) * bell(6.5 * (x - .69))), red, 1, 1.25);
      dot([.5, .5], red, 2.4);
      tag("tanh(tx)", 0, .04, ink, "left");
      tag("O(a⁴)", 1, .28, red, "right");
    } else if (key === "paper-05") {
      const rx = min(.22, .45 / aspect), ry = .43;
      const star = orbit(8, .25, rx, ry, .09 * phase).slice(0, 8);
      const cyc = orbit(5, .76, rx * .95, ry, -.13 * phase);
      field((x, y) => {
        const r = hypot(3.8 * (x - .25), 2 * (y - .5));
        const a = atan2(3.8 * (x - .25), 1 - 2 * y);
        const atoms = bell((r - .70) / .28) * (.62 + .42 * cos(8 * a - .6 * phase));
        const flag = bell((hypot(4.2 * (x - .76), 2 * (y - .5)) - .84) / .24);
        return atoms + .82 * flag + .65 * bell((y - .5) / .07) * bell((x - .5) / .26) * (.7 + .3 * cos(32 * x - t));
      });
      path(cyc, red, .94, 1.05);
      star.forEach((p, i) => {
        path([p, [.25, .5]], ink, .65, .85);
        path([p, cyc[i % 5]], ink, .18, .7);
        dot(p, ink, 2.1);
      });
      cyc.slice(0, 5).forEach(p => { path([[.25, .5], p], red, .48, .8); dot(p, red, 2.1); });
      dot([.25, .5], red, 3.0);
      tag("2n−2", 0, .02, ink, "left");
      tag("C₅", 1, .02, red, "right");
    } else if (key === "paper-06") {
      const rx = min(.42, .46 / aspect * 1.08), ry = .46 + .016 * phase;
      field((x, y) => {
        const u = (x - .5) / rx, v = (y - .5) / ry, ang = atan2(v, u);
        const r = hypot(u, v) + .04 * sin(5 * ang + t * .65);
        const a = bell((r - .80) / .24) * (.80 + .30 * cos(26 * r - t + 3 * ang));
        return r > .92 ? -a : a;
      });
      for (let n = 3; n <= 7; n++) {
        const k = .80 + .035 * sin(n + t * .58);
        path(orbit(n, .5, rx * k, ry * k, t * .04), n === 5 ? red : ink, n === 5 ? 1 : .36, n === 5 ? 1.2 : .75);
      }
      path(orbit(80, .5, rx, ry), red, .88, 1.0);
      tag("S₂(K)", 0, .02, ink, "left");
      tag("n → ∞", 1, 1.02, red, "right");
    } else if (key === "note-01") {
      field((x, y) => {
        const a = x - .40;
        if (a < 0) {
          let s = 0;
          const sp = .04 - .55 * a;
          for (let k = -2; k <= 2; k++) s += .82 * bell((y - .50 - k * sp * .52 - .03 * sin(14 * x + k - t)) / .055);
          return s;
        }
        const z = 1 - exp(-5.5 * a), c = .50 - .18 * z + .04 * sin(11 * x - t);
        const r = hypot((x - .73) * 3.4, (y - c) / (.06 + .16 * z));
        const val = bell(r) * (.94 + .32 * cos(20 * r - 1.5 * t)) + .45 * bell((y - c) / .07) * bell(a / .32);
        const nullM = .30 * bell((y - .50 - .23 * z) / (.045 + .11 * z));
        return val > .64 ? -val : val + nullM;
      });
      path([[.40, .05], [.40, .95]], ink, .55, .9);
      tag("U", 0, .02, ink, "left");
      tag("C", .40, .02, red, "center");
      tag("O(C,U)", 1, .02, red, "right");
      tag("N = O⊥", 1, 1.02, muted, "right");
    } else if (key === "note-02") {
      const p = .5 + .5 * sin(t * .65);
      const spread = .16 + .44 * p;
      field((x, y) => {
        const u = 2 * x - 1;
        const hPeak = (.80 - .64 * spread) / (1 + (u / spread) ** 2);
        const d = y - .86 + hPeak;
        const val = clamp(1 + d * 15) * clamp((.89 - y) * 50) * (.38 + .56 * bell(d / .10) + .12 * sin(14 * x - 2.4 * t));
        return d < .085 && abs(u) < spread * .72 ? -val : val;
      });
      path([[0, .87], [1, .87]], ink, .45, .85);
      tag("Top-k", 0, .02, ink, "left");
      tag("Var ↓", 1, .02, red, "right");
    } else if (key === "note-03") {
      const ridge = x => .18 + .58 * exp(-3 * x) + .055 * sin(7 * x - t * .55);
      field((x, y) => {
        const d = y - ridge(x);
        const cloud = .55 * bell((x - .69) / .35) * bell((y - .60) / .24) * (.76 + .32 * sin(14 * x - 2.2 * t + 4 * y));
        const val = cloud + (.48 + .35 * cos(54 * d + 7 * x)) * bell(d / .19) + .34 * bell(d / .055);
        return abs(d) < .05 ? -val : val;
      });
      tag("K_code + T_comp", 0, .02, red, "left");
      tag("B_param", 1, 1.02, muted, "right");
    } else if (key === "note-04") {
      const front = .54 + .16 * phase;
      field((x, y) => {
        if (y < .11 || y > .89 || abs(x - .21) * W < 6) return 0;
        const d = x - front - .055 * sin(7 * y + .5) - .025 * cos(15 * y);
        const bands = .5 + .5 * cos(44 * d + 2 * sin(9 * y));
        if (abs(d) < .038) return -.95;
        return d < 0 ? .28 + .54 * bands : .15 + .13 * sin(90 * x + 73 * y);
      });
      path([[.21, .08], [.21, .92]], muted, .8, .85, [3, 4]);
      tag("E_t", 0, .02, ink, "left");
      tag("R_t = Ω ∖ E_t", 1, .02, muted, "right");
    } else if (key === "note-05") {
      const probe = .47 + .35 * phase;
      const tree = x => .33 * clamp((x - .08) / .32);
      field((x, y) => {
        if (x > .43) {
          const d = hypot((x - probe) * aspect, y - .5);
          return -.95 * bell(d / .14) - .33 * bell((y - .5) / .058) * bell((x - .68) / .25);
        }
        const gap = abs(y - .5) - tree(x);
        return .84 * bell(gap / .065) + .61 * bell((y - .5) / .052);
      });
      path([[.60,.08],[.60,.92]], muted, .8, .9, [3,4]);
      path([[.43,.5],[.86,.5]], red, .92, 1.2);
      dot([probe,.5], red, 3.2);
      tag("Z", 0, .02, ink, "left");
      tag("LVD", 1, .02, red, "right");
    } else if (key === "note-06") {
      const probe = .55 + .29 * phase;
      const gap = x => .28 * sin(PI * (x - .26) / .58);
      field((x, y) => {
        if (x < .26) {
          const r = hypot((x - .135) / .125, (y - .5) / .255);
          return bell((r - 1) / .31) * (.76 + .21 * cos(13 * y - t));
        }
        if (x > .84) return -.95 * bell(hypot((x - .91) / .07, (y - .5) / .14));
        const d = abs(y - .5);
        return (d < gap(x) / 2 ? -1 : 1) * bell(min(d, abs(d - gap(x))) / .063);
      });
      dot([probe, .5 - gap(probe)], red, 3.2);
      tag("c", .135, .5, ink, "center");
      tag("FP TE HD", 0, .02, ink, "left");
      tag("FA CA CE", 1, .02, red, "right");
      tag("test", 1, .98, muted, "right");
    }
  }

  let phaseOffset = 0;
  document.querySelector("#phase")?.addEventListener("input", e => {
    phaseOffset = Number(e.target.value) * tau / 46;
    kick();
  });
  const visible = new Set();
  let observed = [], frame = 0, last = 0;
  let resizeTimer;

  function drawAll(t) {
    for (const c of visible) paintThumb(c, t);
  }
  function tick(now) {
    frame = 0;
    if (!visible.size || document.hidden || reduced.matches) return;
    if (now - last >= 48) {
      drawAll(now / 1000);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function kick() {
    cancelAnimationFrame(frame);
    frame = 0;
    const t = reduced.matches ? 0 : performance.now() / 1000;
    drawAll(t);
    if (!reduced.matches && visible.size && !document.hidden) frame = requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    kick();
  }, { rootMargin: "200px" });

  function bind() {
    const list = [...document.querySelectorAll(".home-thumb-canvas, .catalog-canvas")];
    if (list.length === observed.length && list.every((c, i) => c === observed[i])) return;
    observer.disconnect();
    observer.takeRecords();
    visible.clear();
    observed = list;
    list.forEach(c => observer.observe(c));
  }

  document.addEventListener("thumbsready", bind);
  document.addEventListener("themechange", kick);
  document.addEventListener("visibilitychange", kick);
  reduced.addEventListener("change", kick);
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(kick, 120);
  });
  document.fonts.ready.then(kick);
  bind();
})();
