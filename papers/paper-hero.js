(() => {
  const id = +document.body.dataset.paper;
  const canvas = document.getElementById("paper-hero-canvas");
  const ctx = canvas.getContext("2d");
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const captions = [
    ["Joint variance envelope. Shifted gamma below, truncated gamma above.",
     "联合方差包络。下界为平移伽马曲线，上界为截断伽马曲线。"],
    ["Reversed Gram trajectories contract toward the threshold corridor.",
     "反序 Gram 轨迹向阈值区间收缩。"],
    ["W(3,3). Four isotropic lines through one point, against a Gaussian stopping ridge.",
     "W(3,3) 中经过同一点的四条全迷向直线与高斯停止脊线。"],
    ["Odd logistic wavefront. The fine red trace magnifies fourth-order skew.",
     "奇对称的逻辑波前。红色细线放大了四阶偏斜。"],
    ["Posterior covariance atoms on a star and noisy flags on an odd cycle.",
     "星形结构上的后验协方差原子与奇环上的噪声旗标。"],
    ["Affine thin shell. Regular polygons approach the disk as the side count grows.",
     "仿射薄壳。随边数增加，正多边形趋近圆盘。"],
    ["Half steps change the composite test. Four and five arms retain the obstruction up to unit shift.",
     "半步平移改变复合检验。四臂与五臂的障碍一直保留到单位平移。"],
    ["A Jordan pulse rises to its peak at μt = n as the graph threshold narrows with dimension.",
     "若尔当脉冲在 μt = n 达峰，不变图阈值随维数增加而收窄。"],
    ["A contracting orbit in R. The magnified middle frequency turns at steps 65 and 131.",
     "陷获矩形 R 中的压缩轨道。放大后的中间频率在第 65 和 131 步达峰。"],
    ["Zonal heat on S². Two fast modes compete with degree two, reversing the sign of V′ twice.",
     "球面纬向热流中，两个快速模态与 2 阶模态竞争，V′ 两次变号。"],
    ["Two scales: typical radius recovers at h, relative variance falls at c.", "两种尺度：典型半径在 h 处恢复，相对方差在 c 处下降。"],
    ["A simplex vertex cut. A fraction h of the height removes a fraction hᵈ of the volume.", "单纯形顶角切割。沿高切去比例 h，体积损失比例为 hᵈ。"],
    ["Ordered log eigenvalues. The reference slopes −j separate as energy accumulates.", "有序对数特征值随能量累积分离，参考直线斜率为 −j。"]
  ];
  function caption() {
    const zh = root.lang.startsWith("zh");
    document.getElementById("paper-hero-caption").textContent = captions[id-1][+zh];
  }

  const {PI, abs, cos, sin, exp, tanh, hypot, atan2, min, max} = Math;
  const tau = 2*PI;
  const bell = x => exp(-x*x);
  const seq = (n, f) => Array.from({length:n}, (_,i) => f(i));
  const curve = f => seq(201, i => [i/200, f(i/200)]);
  // Normalized d=3 boundary samples from paper-viz's moments and truncated,
  // at Var I = 3i/40. The thresholds belong to the plot, not the animation.
  const lower = [0,.00054,.00215,.00479,.00845,.01309,.01871,.02529,.03283,.04132,.05076,.06115,.0725,.0848,.09808,.11233,.12758,.14385,.16114,.1795,.19894,.2195,.24122,.26413,.28829,.31376,.34061,.3689,.39873,.43022,.46348,.49869,.53603,.57576,.6182,.66381,.71321,.7674,.82808,.899,1];
  const upper = [0,.1613,.23064,.28452,.33027,.37073,.40739,.44112,.4725,.50192,.52968,.556,.58104,.60496,.62785,.64982,.67093,.69124,.71082,.72971,.74795,.76557,.7826,.79907,.815,.83041,.84531,.85971,.87363,.88707,.90004,.91254,.92456,.93609,.94714,.95767,.96765,.97704,.98575,.99361,1];
  function boundary(values, x) {
    const i = min(39, Math.floor(40*x)), f = 40*x-i;
    const weight = i===0 && values===upper ? Math.sqrt(f) : f;
    return 1-values[i]-(values[i+1]-values[i])*weight;
  }

  function draw(t) {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (!w || !h) return;
    const scale = min(3, devicePixelRatio || 1);
    if (canvas.width!==Math.round(w*scale) || canvas.height!==Math.round(h*scale)) {
      canvas.width=Math.round(w*scale);
      canvas.height=Math.round(h*scale);
    }
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,w,h);
    const css=getComputedStyle(root);
    const [ink,muted,red,paper] = ["ink","secondary","accent","paper"].map(k=>css.getPropertyValue("--"+k));
    const small=w<530, sx=small?17:32, sy=small?32:31;
    const W=w-2*sx, H=h-2*sy, aspect=W/H;
    ctx.translate(sx,sy);
    ctx.textAlign="center";
    ctx.textBaseline="middle";
    ctx.lineJoin="round";
    const mono=size=>size+'px "Fragment Mono",monospace';
    function path(points, color=ink, alpha=1, width=1, dash=[]) {
      ctx.strokeStyle=color; ctx.globalAlpha=alpha; ctx.lineWidth=width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      for (const [x,y] of points) ctx.lineTo(x*W,y*H);
      ctx.stroke();
    }
    function dot([x,y],color=red,r=3) {
      ctx.fillStyle=color; ctx.globalAlpha=1;
      ctx.beginPath(); ctx.arc(x*W,y*H,r,0,tau); ctx.fill();
    }
    function label(text,x,y,color=muted,align="center") {
      ctx.fillStyle=color; ctx.globalAlpha=1; ctx.font=mono(small?10:12);
      ctx.textAlign=align;
      ctx.fillText(text,x*W,y*H);
      ctx.textAlign="center";
    }
    function orbit(n,cx,rx,ry,angle=0) {
      return seq(n+1,i=>[cx+rx*sin(angle+tau*i/n),.5-ry*cos(angle+tau*i/n)]);
    }
    // The type grid stays registered to the paper; only the field moves.
    function field(sample) {
      const step=small?5.3:6.8;
      ctx.font=mono(small?9:11);
      for (let i=step/2;i<W;i+=step) for (let j=0;j<=H;j+=step*1.15) {
        const x=i/W,y=j/H;
        const f=sample(x,y);
        const noise=sin(57*i+89*j+sin(i-j));
        const a=min(1,abs(f)*(.93+.14*noise));
        if (a<.07) continue;
        ctx.globalAlpha=.22+.78*a;
        ctx.fillStyle=f<0?red:ink;
        ctx.fillText("·.:-+×*"[Math.floor(6.99*a)],i,j);
      }
    }

    const phase=sin(t*.55);
    if (id===11) {
      const u=.45, v=.728, p=.48+.31*sin(.41*t);
      const typical=x=>.88-.76/(1+exp(-22*(x-u)));
      const rel=x=>.12+.76/(1+exp(-44*(x-v)));
      field((x,y)=>{
        const z=.16+.07*cos(5*x-.32*t);
        return bell((y-typical(x))/z)-.93*bell((y-rel(x))/.105);
      });
      path(curve(typical),ink,.95,1.3);path(curve(rel),red,1,1.5);
      for(const [x,k] of [[u,"h"],[v,"c"]]){
        path([[x,.04],[x,.96]],muted,.6,.9,[3,4]);label(k,x,1.07,ink,"center");
      }
      dot([p,typical(p)],ink,3);dot([p,rel(p)],red,3);
      label("Q",0,-.07,ink,"left");label("γ",1,1.07,red,"right");
    } else if (id===12) {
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
      label("hᵈ",r(a)+.055,a,red,"left");label("T",.04,.86,ink,"left");
    } else if (id===13) {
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
      label("log λⱼ",0,-.065,ink,"left");label("Hₜ",1,1.07,red,"right");
    } else if (id>=7 && id<=10) {
      window.shortPlate(id-6,t,{aspect,field,path,dot,label,ink,muted,red,hero:true});
    } else if (id===1) {
      const lo=x=>boundary(lower,x), hi=x=>boundary(upper,x);
      const probe=.4;
      field((x,y)=>{
        const z=(y-hi(x))/(lo(x)-hi(x));
        if (z<0 || z>1) return 0;
        const r=hypot(2*x-1,1.5*z-.75);
        return .16+sin(PI*z)*(.53+.32*cos(22*r-1.35*t)+.18*sin(22*x+5*z-t));
      });
      path(curve(lo),ink,.95,1.2);
      path(curve(hi),ink,.95,1.2);
      for (const x of [0,1]) dot([x,1-x],ink,2.6);
      path([[probe,0],[probe,1]],red,.7,1,[2,3]);
      path([[probe,hi(probe)],[probe,lo(probe)]],red,1,1.5);
      for (const y of [lo(probe),hi(probe)]) { dot([probe,y],paper,5); dot([probe,y],red,3.4); }
      label("Var Y",0,-.07,ink,"left");
      label("Var I",1,1.08,ink,"right");
      label("d / p",probe,1.1,red);
      label("Cℓ",.21,hi(.21)-.11);
      label("P꜀",.74,lo(.74)+.11);
    } else if (id===2) {
      const flow=(x,k)=>.5+.46*k*exp(-3.8*x)*cos(10*x+.15*phase)+.12*sin(15*x-.45*t)*exp(-3*x);
      field((x,y)=>{
        const z=(y-flow(x,0))/(.035+.42*exp(-4*x));
        return bell(z)*(.76+.32*cos(41*x-2*t+z*z))*(x>.74?-1:1);
      });
      for(let k=-5;k<=5;k++) {
        path(curve(x=>flow(x,k/5)),ink,.46,.8);
        const x=(.07*t+(k+5)*.382)%1;
        dot([x,flow(x,k/5)],x>.67?red:ink,1.9);
      }
      for(const y of [.451,.549]) path([[.65,y],[1,y]],red,.95,1.2);
      label("G ↦ JGJ",0,-.09,ink,"left");
      label("[0.5317, 0.53691]",1,.31,red,"right");
    } else if (id===3) {
      const {lines}=window.isotropicPlane;
      const points=orbit(40,.5,.475,.5,.025*phase);
      const nodes=orbit(40,.5,.29,.28,-.04*phase);
      field((x,y)=>bell((y-.77+.58*bell(5*x-2.5))/.095)*(.75+.28*cos(38*x-t)));
      for(const highlight of [false,true]) lines.forEach((line,i)=>{
        if(line.includes(0)!==highlight) return;
        for(const p of line) path([points[p],nodes[i]],highlight?red:ink,highlight?.82:.15,highlight?1.05:.68);
        dot(nodes[i],highlight?red:ink,highlight?2.8:1.3);
      });
      points.slice(0,40).forEach((p,i)=>dot(p,i?ink:red,i?2.1:4));
      label("W(3,3)",0,-.09,ink,"left");
      label("40 × 4 = 160",1,1.09,red,"right");
    } else if (id===4) {
      const wave=(x,k=4+.9*phase)=>.5-.425*tanh(k*(2*x-1));
      field((x,y)=>{
        const z=(y-wave(x))/(.059+.14*bell(5*x-2.5));
        return bell(z)*(.68+.37*cos(7*z+23*x-1.3*t));
      });
      for (let i=1;i<12;i++) path(curve(x=>wave(x,i*.73+.22*phase)),ink,.23,.85);
      path(curve(x=>wave(x)),ink,.96,1.3);
      path(curve(x=>wave(x)+(.05+.015*phase)*bell(7*(x-.69))),red,1,1.4);
      dot([.5,.5]);
      label("tanh(tx)",0,0,ink,"left");
      label("O(a⁴)",1,.295,red,"right");
    } else if (id===5) {
      const star=orbit(8,.25,.206,.46,.08*phase).slice(0,8);
      const cycle=orbit(5,.76,.196,.46,-.12*phase);
      field((x,y)=>{
        const r=hypot(4.2*(x-.25),2*(y-.5));
        const angle=atan2(4.2*(x-.25),1-2*y);
        const atoms=bell((r-.72)/.26)*(.63+.47*cos(8*angle-.64*phase));
        const flag=bell((hypot(5*(x-.76),2*(y-.5))-.89)/.21);
        return atoms+.86*flag+.7*bell((y-.5)/.063)*bell((x-.5)/.26)*(.7+.3*cos(42*x-t));
      });
      path(cycle,red,.94,1.15);
      star.forEach((p,i)=>{
        path([p,[.25,.5]],ink,.7);
        path([p,cycle[i%5]],ink,.2,.8);
        dot(p,ink,3);
      });
      cycle.slice(0,5).forEach(p=>{ path([[.25,.5],p],red,.54); dot(p); });
      dot([.25,.5],red,4);
      label("2n − 2",0,-.09,ink,"left");
      label("C₅",1,-.09,red,"right");
    } else {
      const rx=min(.35,.97/aspect), ry=.49+.018*phase;
      field((x,y)=>{
        const u=(x-.5)/rx, v=(y-.5)/ry, angle=atan2(v,u);
        const r=hypot(u,v)+.036*sin(5*angle+t*.65);
        const a=bell((r-.81)/.225)*(.81+.31*cos(32*r-t+3*angle));
        return r>.92 ? -a : a;
      });
      for (let n=3;n<=7;n++) {
        const k=.81+.034*sin(n+t*.58);
        path(orbit(n,.5,rx*k,ry*k,t*.034),n===5?red:ink,n===5?1:.37,n===5?1.35:.85);
      }
      path(orbit(120,.5,rx,ry),red,.92,1.1);
      if(!small) [3,4,5,6,7,120].forEach((n,i)=>{
        const x=i<3?.035+i*.098:.769+(i-3)*.098;
        const r=min(.18,.04*aspect)*(.97+.05*sin(i+t*.5));
        path(orbit(n,x,r/aspect,r),i===5?red:ink,.82);
        label(i===5?"∞":n,x,.83,i===5?red:muted);
      });
      label("n = 3…7",0,-.09,ink,"left");
      label("n → ∞",1,1.09,red,"right");
    }
  }

  let visible=true, frame, last=0;
  function animate(now) {
    if (now-last>=50) { draw(now/1000); last=now; }
    frame=requestAnimationFrame(animate);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    draw(reduced.matches?0:performance.now()/1000);
    if (!reduced.matches) frame=requestAnimationFrame(animate);
  }
  caption();
  document.addEventListener("languagechange",caption);
  document.addEventListener("themechange",refresh);
  document.addEventListener("visibilitychange",refresh);
  reduced.addEventListener("change",refresh);
  new ResizeObserver(refresh).observe(canvas);
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; refresh(); }).observe(canvas);
  document.fonts.ready.then(refresh);
})();
