(() => {
  const {PI,cos,sin,tan,exp,log,sqrt,abs,min,max,pow,tanh} = Math;
  const seq = (n,fn) => Array.from({length:n},(_,i)=>fn(i));
  const sample = (a,b,n,fn) => seq(n+1,i=>fn(a+(b-a)*i/n));
  const fix = (v,n=5) => v.toFixed(n);
  function zero(f,a,b) {
    for(let i=0;i<50;i++) {
      const m=(a+b)/2;
      if(f(m)>0) b=m; else a=m;
    }
    return (a+b)/2;
  }
  // Lanczos, positive real arguments. Shift small arguments once before evaluating.
  function lg(z) {
    if(z<1) return lg(1+z)-log(z);
    const coef=[676.5203681218851,-1259.1392167224028,771.3234287776531,
      -176.6150291621406,12.507343278686905,-.13857109526572012,
      9.984369578019572e-6,1.5056327351493116e-7];
    const a=coef.reduce((s,c,i)=>s+c/(z+i),.99999999999980993), t=z+6.5;
    return .5*log(2*PI)+(z-.5)*log(t)-t+log(a);
  }

  // All geometry is in CSS pixels; labels and the backing store scale independently.
  function plate(canvas) {
    const w=canvas.clientWidth,h=canvas.clientHeight,ratio=window.devicePixelRatio||1;
    canvas.width=Math.round(w*ratio);
    canvas.height=Math.round(h*ratio);
    const ctx=canvas.getContext("2d"), css=getComputedStyle(canvas);
    ctx.scale(ratio,ratio);
    const [ink,gray,rule,red,paper]=["ink","secondary","line","accent","paper"].map(k=>css.getPropertyValue("--"+k).trim());
    const small=w<520;
    ctx.lineJoin="round";
    function line(points,color=ink,width=1.5,dash=[],fill=null) {
      ctx.beginPath();
      for (const [x,y] of points) ctx.lineTo(x,y);
      if(fill){ctx.fillStyle=fill;ctx.fill();}
      ctx.strokeStyle=color; ctx.lineWidth=width; ctx.setLineDash(dash); ctx.stroke();
    }
    function dot([x,y],color=red,r=4,outline=false) {
      ctx.beginPath();ctx.arc(x,y,r,0,2*PI);
      ctx.fillStyle=outline?paper:color;ctx.fill();
      if(outline){ctx.strokeStyle=color;ctx.lineWidth=1.6;ctx.setLineDash([]);ctx.stroke();}
    }
    function label(str,x,y,color=gray,align="left",size=small?10:12) {
      ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline="middle";
      ctx.font=size+'px "Fragment Mono", monospace';
      ctx.fillText(str,x,y);
    }
    function axes(xTitle,yTitle,xs,ys,box=[0,0,w,h],tx=x=>x,ty=y=>y) {
      const [x,y,width,height]=box;
      const l=x+max(small?44:60,16+max(...ys.map(v=>String(v).length))*(small?7.2:8.6)),r=x+width-16,t=y+29,b=y+height-27;
      const map=(v,arr,f)=>(f(v)-f(arr[0]))/(f(arr.at(-1))-f(arr[0]));
      const X=v=>l+(r-l)*map(v,xs,tx), Y=v=>b-(b-t)*map(v,ys,ty);
      const pt=(u,v)=>[X(u),Y(v)];
      for(const v of ys) {
        line([[l,Y(v)],[r,Y(v)]],rule,1);
        label(v,l-9,Y(v),gray,"right");
      }
      for(const u of xs) {
        line([[X(u),t],[X(u),b]],rule,.8,[2,4]);
        label(u,X(u),b+17,gray,"center");
      }
      label(yTitle,l,y+9,ink);
      label(xTitle,r,y+9,gray,"right");
      const curve=(data,...args)=>line(data.map(pair=>pt(...pair)),...args);
      const mark=(u,v,color=red)=>{line([[X(u),b],pt(u,v)],color,1,[3,4]);dot(pt(u,v),color,5,true);};
      return {X,Y,pt,curve,mark,l,r,t,b};
    }
    const split = small ? [[0,0,w,h/2-5],[0,h/2+5,w,h/2-5]] :
      [[0,0,w*.49,h],[w*.51,0,w*.49,h]];
    function orbit(n,r,cx,cy,angle=-PI/2) {
      return seq(n,i=>[cx+r*cos(angle+2*PI*i/n),cy+r*sin(angle+2*PI*i/n)]);
    }
    return {canvas,w,h,ink,gray,red,rule,paper,line,dot,label,axes,orbit,split,small};
  }

  // Expand exp(ℓ−W) with W=ℓu. The lower incomplete gamma becomes a
  // positive mixture of Beta(d,k+1) laws. Their log moments telescope.
  function truncated(d,ell) {
    let z=0,u=0,u2=0,j=0,j2=0,w=1,mu=0,v=0;
    for(let k=0;k<256;k++) {
      const m=d+k;
      mu-=1/m; v+=1/(m*m);
      z+=w; u+=w*d/(m+1); u2+=w*d*(d+1)/((m+1)*(m+2));
      j+=w*mu; j2+=w*(mu*mu+v);
      w*=ell/(m+1);
      if(w<z*1e-17) break;
    }
    return [ell*ell*(u2/z-(u/z)**2),d*d*(j2/z-(j/z)**2)];
  }
  // Upper gamma: cancel exp(−c) first and integrate in log(W−c).
  // The same layer sums give A', B' via the score d/r for root powers.
  function moments(d,c,g=1) {
    let z=0,t1=0,t2=0,j1=0,j2=0,zp=0,tp=0,t2p=0,jp=0,j2p=0;
    const step=.055, end=log(64);
    for(let i=0;i<=800;i++) {
      const t=exp(end-i*step), r=c+t**g, j=d*log(r);
      const w=t*exp(-t)*r**d;
      const v=w*d/r;
      z+=w;t1+=w*t;t2+=w*t*t;j1+=w*j;j2+=w*j*j;
      zp+=v;tp+=v*t;t2p+=v*t*t;jp+=v*(j+1);j2p+=v*j*(j+2);
    }
    const a=t1/z,b=j1/z,A=t2/z-a*a,B=j2/z-b*b;
    if(g===1) return [A-1,B+1];
    const m=(j2p-2*b*jp+(b*b-B)*zp)/(t2p-2*a*tp+(a*a-A)*zp);
    const delta=b-d*log(c),k=d*g;
    const H=delta**2-B-m*(a*a-A)-2*delta/(1+k)-2*k/(1+k)**2;
    return [(A-1)/d,H];
  }
  const envelopes=new Map();
  function volume({axes,line,dot,label,red,ink,gray,rule,small},view,{d,p},tr) {
    if(view===0) {
      if(!envelopes.has(d)) {
        const high=d*d*(PI**2/6-seq(d-1,i=>1/(i+1)**2).reduce((a,b)=>a+b,0));
        const lo=[[0,1],...sample(-8,7,145,u=>moments(d,exp(-u))),[d,high]];
        const hi=[[0,1],...sample(-5,4,160,u=>truncated(d,exp(u))),[d,high]];
        envelopes.set(d,{lo,hi,high});
      }
      const {lo,hi,high}=envelopes.get(d);
      const {curve,pt,mark,X,Y}=axes("Var I","Var Y",seq(5,i=>d*i/4),seq(5,i=>+(1+(high-1)*i/4).toFixed(3)));
      curve([...lo,...hi.slice().reverse()],rule,1,[],rule);
      curve(hi,ink,1.8);curve(lo,red,2);
      // A probe at Var I = d/p, not a p-dependent change to the envelope.
      const x=d/p;
      const lower=moments(d,exp(-zero(u=>moments(d,exp(-u))[0]-x,-10,10)))[1];
      const upper=truncated(d,exp(zero(u=>truncated(d,exp(u))[0]-x,-6,4)))[1];
      mark(x,lower);line([pt(x,lower),pt(x,upper)],red,1);dot(pt(x,upper),ink,4,true);
      label("Cℓ",X(.34*d),Y(hi.find(pair=>pair[0]>.34*d)[1])-16,ink);
      label("Pc",X(.69*d),Y(lo.find(pair=>pair[0]>.69*d)[1])+16,red);
      return {result:`Var I = d/p = ${fix(x)}\nP_c   ${fix(lower)}\nC_ℓ   ${fix(upper)}`,
        note:tr("Shifted gamma below, truncated gamma above. Power moves the probe, not the log-concave boundaries. Numerical incomplete gamma moments.",
          "下界为平移伽马，上界为截断伽马。幂次只移动探针，不改变对数凹边界。数值计算不完全伽马矩。")};
    }
    const test=u=>moments(d,exp(-u),1/p);
    const u=zero(t=>test(t)[1],-12,20),x=test(u)[0];
    const from=u-2,to=u+1;
    const data=sample(from,to,120,t=>[t-u,test(t)[1]]);
    const y=max(...data.map(row=>abs(row[1])));
    const m=+(1.1*y).toPrecision(2);
    const {curve,mark}=axes("log(c∗/c)","H(c)",[-2,-1,0,1],[-m,0,m]);
    curve([[-2,0],[1,0]],gray,1);curve(data,red,2);mark(0,0);
    const certified=d<=5||p>=2;
    return {result:tr(certified?"Plateau loss":"Origin test only",certified?"平台失稳":"仅为原点检验")+
      `\nc∗ ≈ ${fix(exp(-u),7)}\nX(c∗) ≈ ${fix(x,7)}`,
      note:tr("Numerical root of H. Separate tail benchmarks, each strictly between the printed lower endpoint and that value plus 10⁻⁴³:",
        "H 的数值根。独立的重尾比值均严格位于所列下端点与该值加 10⁻⁴³ 之间：")+
        "\nm_c   0.5057878659942669687523010483005850327214223\nm_f   0.5020338135803268394142461038579301730696144"};
  }

  function recovery({axes,split,small,red,ink,rule,gray,line,dot,label},view,{s,N},tr) {
    const h=s-1, valid=h>0&&h<1;
    const bounds=n=>n===14?[.9593840631459549,.9593840631459550]:window.thresholds[n-2];
    const [lo,hi]=bounds(N);
    const status=!valid?tr("Outside 1 < s < 2","超出 1 < s < 2"):
      h>=hi?tr("Minimax · d ≥ N + 1","极小极大 · d ≥ N + 1"):
      h<=lo?tr("Strict improvement","可严格改进"):tr("Unresolved in bracket","区间内未判定");
    const result=`N = ${N}   h = ${fix(h,3)}\n${status}\n`+
      (N===2?"h∗ = 0":`${lo} < h∗\nh∗ < ${hi}`)+
      (valid?`\nh²ᴺ ≈ ${(h**(2*N)).toExponential(4)}`:"");
    if(!view) {
      const chart=axes("N","cₙ",[2,5,14,50,201],[.53,.54,.6,1,2],split[0],log,v=>log(v-.529));
      const {pt,Y,l,curve}=chart;
      line([pt(2,.5317),pt(201,.5317),pt(201,.53691),pt(2,.53691)],rule,1,[],rule);
      const points=seq(200,i=>{
        const n=i+2,[a,b]=bounds(n),bottom=n*(1-b),top=n*(1-a);
        line([pt(n,bottom),pt(n,top)],gray,.8);
        return [n,(bottom+top)/2];
      });
      curve(points,ink,1.4);
      chart.mark(...points[N-2]);
      if(!small) label("0.5317 : 0.53691",l+8,Y(.5317)-7,ink);
      const loss=axes("h","h²ᴺ",[0,.5,1],[0,.5,1],split[1]);
      loss.curve(sample(0,1,300,t=>[t,t**(2*N)]),gray,1,[4,3]);
      loss.curve(sample(hi,1,120,t=>[t,t**(2*N)]),red,2.2);
      line([loss.pt(hi,0),loss.pt(hi,1)],ink,1,[2,3]);
      if(valid) loss.mark(h,h**(2*N));
      return {result,note:tr("Log axes: N, cₙ − 0.529. Brackets with midpoints. Shaded: [0.5317, 0.53691]. Solid: minimax if d ≥ N + 1. Step s = 1 + h.",
        "有限区间及中点，双对数坐标 (N, cₙ − 0.529)。阴影为渐近窗口 [0.5317, 0.53691]。实线在 d ≥ N + 1 时为极小极大损失，虚线仅为最后迭代。步长 s = 1 + h。")};
    }
    // Project X_(N−i) onto X_N and the orthogonalized X_(N−1).
    // Delay T>=1 with probability rho: conditional first row is t^(i−1).
    const witness=window.thresholds[N-2][1], useInput=valid && h>=witness;
    const t=useInput?h:witness, rho=(t-witness)/(1-witness);
    const col=window.witnessColumns[N-2];
    const arr=seq(N+1,i=>{
      const x=t**i;
      const y=i===0?t:i===1?1:(1-rho)*col[i-2]+rho*t**(i-1);
      return [x,(y-t*x)/sqrt(1-t*t)];
    });
    const row=axes("G₀ᵢ","X⊥",[0,.5,1],[-1,0,1],split[0]);
    row.curve(sample(-PI/2,PI/2,120,a=>[cos(a),sin(a)]),gray,1,[3,4]);
    row.curve(arr,ink,1.7);
    for(const pair of arr) dot(row.pt(...pair),red,N<25?3:1.3);
    dot(row.pt(...arr.at(-1)),red,5,true);
    const end=2*N-1;
    const u=7/8,alpha=6/7;
    const shifted=j=>(j+256)**(-alpha);
    const osc=j=>j**(-alpha)*(1+sin(PI*j/2)/sqrt(j));
    const R=(j,w)=>(u*(j*j*w(j)-(j-2)**2*w(j-2))-2*(j-1)*w(j-1))/(j*w(j-1));
    const rr=seq(N-1,i=>[2*i+3,R(2*i+3,osc)]);
    const lim=Math.ceil(max(2,...rr.map(pair=>abs(pair[1]))));
    const guard=axes("i + j","Rₛ",[1,end],[-lim,0,lim],split[1]);
    guard.curve(rr,gray,1);
    guard.curve(rr.map(([j])=>[j,R(j,shifted)]),red,2);
    if(N===2) for(const f of [osc,shifted]) dot(guard.pt(3,R(3,f)),f===osc?gray:red);
    return {result:result+"\n"+(useInput?tr("Witness at h","当前 h 的见证"):tr("Reference witness only","仅显示参考见证"))+" = "+t.toFixed(10),
      note:tr("Reversed normalized errors projected onto the last two directions. Below the available witness or outside the step domain we show the certificate endpoint. Odd-lag guard: shifted power (rust) vs oscillating weight, u = 7/8, α = 6/7, shift 256.",
      "归一化误差在最后两个方向上的反序投影。低于现有见证或步长超出定义域时展示证书端点。奇数滞后检验：平移幂权重（锈色）与振荡权重，u = 7/8、α = 6/7、平移 256。")};
  }

  // Canonical representatives and their totally isotropic projective lines.
  function quadrangle() {
    const unit=x=>x.map(t=>t*x.find(Boolean)%3).join("");
    const names=[...new Set(seq(80,i=>unit((i+1).toString(3).padStart(4,"0").split("").map(Number))))].sort();
    const points=names.map(x=>x.split("").map(Number)), sets=new Set();
    points.forEach((x,i)=>points.forEach((y,j)=>{
      if(i>=j||(x[0]*y[1]-x[1]*y[0]+x[2]*y[3]-x[3]*y[2])%3) return;
      const span=[1,2].map(k=>names.indexOf(unit(x.map((a,m)=>(a+k*y[m])%3))));
      sets.add([i,j,...span].sort((a,b)=>a-b).join(","));
    }));
    const lines=[...sets].map(s=>s.split(",").map(Number));
    if(names.length!==40||lines.length!==40||lines.some(l=>new Set(l).size!==4||l.includes(-1)))
      throw Error("Invalid incidence count");
    return {names,lines};
  }
  // Integrate Φ and the tilt clock together on an equally spaced Gaussian grid.
  function gains() {
    const A=zero(x=>27*x**3-161*x*x-2575*x-5483,13,14);
    const K=(A-1)*(A+3),r3=sqrt(3*PI)/(12*Math.asin(1/3));
    const values=seq(11,()=>[0,0]),dx=.002;
    const pdf=x=>exp(-x*x/2)/sqrt(2*PI);
    let F=0;
    for(let i=1;i<=9000;i++) {
      const x=i*dx-9;
      F+=dx*(pdf(x-dx)+4*pdf(x-dx/2)+pdf(x))/6;
      values.forEach((pair,j)=>{
        const w=F**(j+1)*max(0,1-F)*dx;
        pair[0]+=w;pair[1]+=x*w;
      });
    }
    return values.map(([d,m],i)=>[i+2,i===2?0:(d-m/r3)/sqrt(2),(d-m*48/(K*r3))/sqrt(2)]);
  }
  let geom,prices;
  function selection({canvas,axes,split,small,orbit,w,h,red,ink,gray,rule,dot,line,label},view,{point,B,k},tr) {
    if(view) {
      geom ||= quadrangle();
      const {names,lines}=geom;
      const active=lines.filter(L=>L.includes(point-1)), near=new Set(active.flat());
      near.delete(point-1);
      if(active.length!==4||near.size!==12) throw Error("Invalid neighborhood");
      const r=min(w,h)*.46;
      const pts=canvas.points=orbit(40,r,w/2,h/2);
      const inner=orbit(40,r*.58,w/2,h/2,-PI/2+PI/40);
      const hubs=seq(40,i=>inner[(11*i)%40]);
      for(const highlight of [false,true]) lines.forEach((L,i)=>{
        if(active.includes(L)!==highlight) return;
        for(const p of L) line([pts[p],hubs[i]],highlight?red:rule,highlight?1.4:.9);
        dot(hubs[i],highlight?red:gray,highlight?4:2);
      });
      pts.forEach((pt,i)=>dot(pt,near.has(i)||i===point-1?red:ink,i===point-1?6:3.5,near.has(i)));
      if(w>490) {
        label("F₃⁴",6,14,ink);
        label("40 × 40",w-6,14,gray,"right");
        label("160",w-6,h-16,ink,"right");
      }
      return {result:`[${names[point-1].split("").join(" ")}]  ·  W(3,3)\n`+
        tr("4 lines · 12 neighbors\n160 incidences","4 条线 · 12 个邻点\n160 个关联")+"\nRH₀ ≥ 1/(8 · 160²)",
        note:tr("Select an outer point. Inner nodes are isotropic lines, each joined to four points. The degree 14 relaxation gives zero.",
          "选择外圈任一点。内圈每个节点为一条各向同性线，连接四个点。十四次松弛值为零。")};
    }
    prices ||= gains();
    const gain=axes("j","ΔV", [2,4,8,12],[-.05,0,.2,.4],split[0]);
    const cost=axes("j","Cⱼ",[1,4,8,12],[0,8,16,24],split[1]);
    for(const index of [1,2]) {
      const c=index===1?red:ink;
      gain.curve(prices.map(row=>[row[0],row[index]]),c,1.6);
      for(const row of prices) dot(gain.pt(row[0],row[index]),c,row[0]===k?5:2.5,row[0]===k);
    }
    const J=Math.floor(B/2);
    cost.curve([[1,B],[12,B]],gray,1,[4,4]);
    cost.curve([[1,2],[12,24]],ink);
    seq(12,i=>dot(cost.pt(i+1,2*(i+1)),i<J?red:gray,3));
    cost.mark(k,2*k);
    return {result:`C${k} = ${2*k}   J(${B}) = ${J}\nk∗ = ${k}   ${tr("processors","个处理器")}\nRobinson   ${min(J,3)}\nMotzkin    ${J}`,
      note:tr("Marginal gain on adding draw j: Robinson (rust), Motzkin (ink). At 4, a tie versus a strict gain. Right: full-slot price Cⱼ = 2j and cap. The readout gives the earliest optimal batch sizes within budget.",
        "第 j 次抽样的边际增益：Robinson（锈色）第四次持平，Motzkin（墨色）严格增益。满槽价格 Cⱼ = 2j，虚线为预算。列出预算内最早最优批量。")};
  }

  // Standard Student density in log |x|. Pair opposite signs of the sample.
  // At exp(44) the tanh is saturated on this grid; integrate x f(x) exactly beyond it.
  function student(nu) {
    const norm=exp(lg((nu+1)/2)-lg(nu/2))/sqrt(PI*nu);
    const nodes=seq(640,i=>{
      const x=exp(-20+.1*(i+.5));
      return [x,.1*x*norm*(1+x*x/nu)**(-(nu+1)/2)];
    });
    const tail=2*norm*nu/(nu-1)*(1+exp(88)/nu)**((1-nu)/2);
    return a=>zero(b=>{
      let sum=tail;
      for(const [x,w] of nodes) {
        sum+=w*((x+a)*tanh(b*(x+a)/2)+(x-a)*tanh(b*(x-a)/2));
      }
      return sum-a;
    },0,2);
  }
  let lastStudent;
  function deferral({axes,split,red,gray,ink},view,{M,nu,a},tr) {
    const r=(M+sqrt(M*M+4))/2;
    // Two support points r, −1/r give mean 0, variance 1 and third moment M.
    const price=x=>zero(b=>{
      const f=y=>y*tanh(b*y/2);
      return (f(r+x)+r*r*f(x-1/r))/(1+r*r)-abs(x);
    },0,4);
    const term=x=>16*M*x**4/3;
    const gap=x=>price(x)-price(-x);
    const extent=+max(.001,abs(term(a)),abs(gap(a))).toPrecision(3)*1.08;
    const tick=+extent.toPrecision(2);
    const left=axes("a","b₊ − b₋",[0,a/2,a],[-tick,0,tick],split[0]);
    left.curve([[0,0],[a,0]],gray,1);
    left.curve(sample(0,a,60,t=>[t,gap(t)]),ink,1.8);
    left.curve(sample(0,a,60,t=>[t,term(t)]),red,2,[5,4]);
    left.mark(a,term(a));
    if(lastStudent?.nu!==nu) {
      const solve=student(nu);
      lastStudent={nu,values:sample(0,.3,60,x=>[x,x?solve(x)-2*x:0])};
    }
    const rows=lastStudent.values;
    const right=axes("a","b − 2|a|",[-.3,0,.3],[-.6,-.3,0,.1],split[1]);
    right.curve([[-.3,0],[.3,0]],ink,1.7);
    right.curve([...rows.slice(1).reverse().map(([x,y])=>[-x,y]),...rows],red,2);
    const value=rows[Math.round(a*200)][1];
    right.mark(a,value);
    return {result:`N(0,1)   0\nStudent  ${fix(value,7)}\nb₊ − b₋  ${gap(a).toExponential(3)}\n16M₃a⁴/3 ${term(a).toExponential(3)}`,
      note:tr("Unit variance two-point law and quartic term (dashes). Deviation from 2|a|: Student quadrature (rust), Gaussian zero.",
        "定向差：单位方差两点分布（墨色）与四次首项（虚线）。相对于 2|a| 的偏差：标准 Student 数值积分（锈色），高斯在两侧均为零。三阶矩只控制两点分布。")};
  }

  function covariance({axes,split,orbit,line,label,dot,red,gray,ink,rule},view,{n,split:percent,h,C},tr) {
    const [x,y,width,height]=split[0], R=.41*min(width,height),cx=x+width/2,cy=y+height/2;
    const pts=orbit(view?h:n,R,cx,cy);
    if(view) {
      for(let i=0;i<h;i++) {
        const p=pts[i],q=pts[(i+1)%h];
        line([p,q],ink,1.6);
        line([p,[cx,cy],q],gray,1,[2,4]);
        dot(p,ink,4);dot([(p[0]+q[0])/2,(p[1]+q[1])/2],red,3);
      }
      dot([cx,cy],red,7,true);label("Y",cx+12,cy,ink);
      const contacts=C===1?[0,1/3,2/3,1]:[0,.6,.8,1];
      const f=t=>max(0,h*t-h+1),tau=1-1/h;
      const graph=axes("T","h(T − τ)₊",[0,.5,1],[0,.5,1],split[1]);
      graph.curve([[0,0],[tau,0],[1,1]],ink,1.7);
      for(const t of contacts) dot(graph.pt(t,f(t)),red,4,true);
      // At t=1/2, r=1/6, solve the two budget constraints for the
      // weight of the larger interior contact in the tilted distribution.
      const [,u,v]=contacts;
      const lower=max(0,(1/u-3)/(1/u-1/v)),upper=min(1,(3-1/(1-u))/(1/(1-v)-1/(1-u)));
      const drop=t=>(t-f(t))/(t*(1-t));
      const phi=z=>.5-((1-z)*drop(u)+z*drop(v))/6;
      const a=phi(lower),b=phi(upper);
      const frac=t=>abs(t)<1e-9?"0":abs(t-.25)<1e-9?"1/4":"1/12";
      const range=abs(a-b)<1e-9?"{"+frac(a)+"}":`[${frac(min(a,b))}, ${frac(max(a,b))}]`;
      return {result:(C===1?"C₁ = {0, 1/3, 2/3, 1}":"C₂ = {0, 3/5, 4/5, 1}")+
        `\nt = 1/2   r = 1/6\nτ = ${h-1}/${h}\nΦ   ${range}`,
        note:tr("Each edge observes its endpoints and the shared flag Y. Circles on the hinge are the allowed contacts. The singleton for C₂ holds at h = 3 only.",
          "每条边的观测包含端点和共享旗标 Y。折线圆点为允许的接触点。C₂ 仅在 h = 3 时对应单点。")};
    }
    const p0=2/(n*(n+1)),f=percent/100;
    const trace=1-seq(n,i=>((i+1)*p0)**2).reduce((a,b)=>a+b);
    const floor=n===2?p0:p0/(2*(n-1));
    line([...pts,pts[0]],rule,1.2);
    pts.slice(1).forEach((pt,i)=>{
      line([pts[0],pt],gray,1);
      const mid=pt.map((v,j)=>(v+pts[0][j])/2);
      dot(mid,red,3+10*sqrt(2*p0*f/(n-1)),!f);
      dot(pt,ink,3+10*sqrt((i+2)*p0-p0*f/(n-1)));
    });
    dot(pts[0],ink,3+10*sqrt((1-f)*p0),f===1);
    const g=axes("tr Σrev","tr Σres",[0,+fix(trace/2,2),+fix(trace,3)],[0,+fix(trace/2,2),+fix(trace,3)],split[1]);
    g.curve([[0,trace],[trace,0]],gray,1,[3,4]);
    g.curve([[trace-p0,p0],[trace,0]],ink,2.3);
    g.mark(trace-f*p0,f*p0);
    return {result:`tr Σrev   ${fix(trace-f*p0)}\ntr Σres   ${fix(f*p0)}\nλ = ${fix(f*floor)}   λ∗ = ${fix(floor)}\n${tr("Atoms","原子")}   ${f===1?2*n-2:f===0?n:2*n-1}   ·   2n − 2 = ${2*n-2}`,
      note:tr("Star design, pᵢ = 2(i + 1)/(n(n + 1)). Filled atoms carry mass. Solid: attainable trace pairs on this star. Dashed: total covariance constraint. Full spoke weight attains the spectral floor.",
        "星形设计，pᵢ = 2(i + 1)/(n(n + 1))。实心点有正质量。实线为此星形可达的迹对，虚线为总协方差约束。辐条占比为满时达到最优谱下界。")};
  }

  function polygon(n) {
    const t=tan(PI/n)**2;
    return 8/3*(1+2*t/3+t*t/5)/(1+t/3)**2-2;
  }
  function power(p,d) {
    const t=1/p,A=exp(lg(5*t)+lg(t)-2*lg(3*t));
    return (A+d-1)*exp(2*lg(1+(d+2)*t)-lg(1+d*t)-lg(1+(d+4)*t))-d;
  }
  function shell({axes,w,h,small,orbit,line,label,dot,red,gray,rule,ink},view,{n,b,d,p},tr) {
    if(view) {
      const g=axes("p","S₂(Bₚᵈ)",[1,2,4,6,8,10,12],[.2,.4,.6,.8,1]);
      g.curve([[1,.8],[12,.8]],gray,1,[4,4]);
      for(const dim of [2,3,5,10].filter(i=>i!==d).concat(d)) {
        g.curve(sample(1,12,220,t=>[t,power(t,dim)]),dim===d?red:gray,dim===d?2:1);
      }
      g.mark(p,power(p,d));
      return {result:`d = ${d}   S₂ ≈ ${fix(power(p,d),7)}\np → ∞   4/5\n`+
        tr("Ball < Icosahedron < Dodecahedron < Cube < Octahedron < Tetrahedron",
        "球 < 正二十面体 < 正十二面体 < 立方体 < 正八面体 < 正四面体"),
        note:tr("Exact values in the displayed 3D order:","三维各体按所示顺序的精确值：")+
        "\n4/7 < 59/42 − 5√5/14 < (127153 − 37475√5)/70574 < 4/5 < 17/21 < 32/21"};
    }
    const side=w*(small ? .31 : .38),cx=side/2,cy=h/2;
    const t=tan(PI/n)**2,R=2*sqrt((1+t)/(1+t/3)),scale=min(side,h)*.16;
    const pts=orbit(n,R*scale,cx,cy);
    const circ=orbit(120,2*scale,cx,cy);
    line([...circ,circ[0]],gray,1,[3,4]);
    for(const pt of pts) line([[cx,cy],pt],rule,1);
    line([...pts,pts[0]],ink,1.6);
    pts.forEach(pt=>dot(pt,red,3));
    dot([cx,cy],ink,2);
    const g=axes("n","S₂(Pₙ)",small?[3,6,9,12]:[3,4,5,6,7,8,9,10,11,12],[.6,.8,1,1.2],[side,0,w-side,h]);
    g.curve([[3,.8],[12,.8]],gray,1,[4,4]);
    g.curve([[3,2/3],[12,2/3]],gray,1,[2,4]);
    const rows=seq(10,i=>[i+3,polygon(i+3)]);
    g.curve(rows,ink,1.6);
    for(const pair of rows) dot(g.pt(...pair),ink,3);
    g.mark(n,polygon(n));
    if(!small) {
      label("4/5",g.r-4,g.Y(.8)-13,gray,"right");
      label("2/3",g.r-4,g.Y(2/3)+12,gray,"right");
    }
    // Rational strip integrals, verify_paper6.py:steiner.
    const pair=b===4?[47552917878/62311866125,1798122537873/2414705299232]:
      [8824483816974872427889062/7549879580764877326790645,141183634945736568982343448/120790997276984999562180845];
    const exact=["6/5","4/5","(158 − 32√5)/121","86/125"][n-3];
    return {result:`S₂ ≈ ${fix(polygon(n),8)}${exact?"  ·  "+exact:""}\nSteiner   b = ${b}\n${fix(pair[0],8)} → ${fix(pair[1],8)}\nΔ = ${(pair[1]-pair[0]).toExponential(5)}`,
      note:tr("Isotropic polygon against the disk. The 4/5 ceiling applies to centrally symmetric bodies. Steiner centers vertical chords of a separate hexagon.",
        "各向同性正多边形与圆盘。4/5 上界限于中心对称体。独立的 Steiner 例子将拉伸六边形的竖直弦居中。")+"\nS₂(Pₙ) = (8/3)(1 + 2t/3 + t²/5)/(1 + t/3)² − 2   ·   t = tan²(π/n)"};
  }

  function interleaving({axes,ink,gray,red,rule,line,label,dot,w,h,small},view,state,tr) {
    const {delta,cycles:c,maps:a,bounds:b}=state;
    if(view===0){
      const m=Math.floor(delta), eta=delta-m, extra=Math.floor(2*eta), end=2*m+extra;
      const g=axes("δ","w − v = 2m + h",[0,.5,1,1.5,2,2.5],[0,1,2,3,4,5]);
      for(let j=0;j<5;j++){
        const x=j/2;
        g.curve([[x,j],[x+.5,j]],ink,2);
        g.curve([[x+.5,j],[x+.5,j+1]],gray,1,[3,4]);
        dot(g.pt(x,j),ink,3);
        dot(g.pt(x+.5,j),ink,3,true);
      }
      dot(g.pt(2.5,5),ink,3);
      g.curve([[1,0],[1,5]],red,1,[4,3]);
      label("d_I = 1",g.X(1)+7,g.t+10,red);
      g.mark(delta,end);
      return {result:`δ = ${m} + ${fix(eta,2)}\nm = ${m}   h = ${extra}   w = v + ${end}\nd_I = 1  ·  ${delta<1?tr("obstructed","存在障碍"):tr("interleaved","可交错")}`,
        note:tr("Distinct classes, four arms (|𝔽| ≥ 3) or five arms (fixed dimension). ","不同同构类，四臂（|𝔽| ≥ 3）或五臂（固定维数）。")+
          (delta<.5?tr("At this shift the two maps would have to be inverse isomorphisms.","该平移要求两个映射互为逆同构。"):
          delta<1?tr("Four arms: (0,1) → (1,2) survives, but the morphism is zero. Five arms: (3,3) → (4,4) forces an isomorphism.","四臂：(0,1) → (1,2) 的非零映射不能经零态射分解。五臂：(3,3) → (4,4) 迫使同构。"):
          tr("The unit interleaving extends to every larger shift. The extra step h changes at each half integer.","单位交错可延拓至任意更大平移。每到半整数，复合检验多走一步。"))};
    }
    const dims=[c,a,b], rank=c+a+b, dx=w/3;
    // In the sharpness example the primed block image is U ⊕ S.
    const block=c+b, after=block-c-b;
    label("V = U ⊕ H ⊕ S",0,12,ink);
    label("ρ − ρ′ ≤ c + a + b",w,12,red,"right");
    dims.forEach((d,j)=>{
      const x=(j+.5)*dx, y=h*.72, unit=min(dx*.13,h*.076);
      label(["U","H","S"][j]+" · "+d,x,52,ink,"center");
      for(let k=0;k<5;k++){
        const cy=y-unit*k;
        line([[x-.29*dx,cy],[x+.29*dx,cy]],k<d?ink:rule,k<d?2:1);
        if(k<d)dot([x,cy],red,3);
      }
      label(["D′u = u","R′h = 0","s ∈ im A′"][j],x,h-32,red,"center");
    });
    return {result:`dim V = ${c} + ${a} + ${b}\nρ = ${rank}\nρ′ = ${block} − ${c} − ${b} = ${after}\n${tr("Loss","损失")} = ${rank} = c + a + b`,
      note:tr("Each red point accounts for one lost rank. Restricting cycles removes U, changing the map kills H, and quotienting by the new boundaries removes S.","每个红点对应一维秩损失。限制闭链去掉 U，改变映射消去 H，新边界取商去掉 S。")};
  }

  // LDLᵀ test for ((1−x)I−rS)ᵀ((1−x)I−rS) − x²I.
  // Track a² minus the pivot to avoid cancellation for exponentially small cuts.
  function graphCut(n,r){
    return zero(x=>{
      const a2=(1-x)**2;
      let loss=x*x;
      for(let i=0;i<n && loss<a2;i++) loss=x*x+r*r*loss/(a2-loss);
      return loss>=a2 ? 1 : -1;
    },0,.5);
  }
  function horizons({axes,ink,gray,red,split,dot,label,small},view,{order:n,r},tr){
    const eps=.001;
    const defect=(j,u)=>exp(-u+j*log(r*u)-lg(j+1));
    const cross=j=>zero(u=>defect(j,u)-eps,0,j);
    const peak=defect(n,n), first=cross(n);
    if(!view){
      const top=Math.ceil(Math.log10(peak)),limit=n*3;
      const ticks=seq(top+5,i=>i-4).filter(i=>i===-3 || i===top || i%2===0);
      const g=axes("μt","log₁₀ dₙ(t)",[0,n,2*n,limit],ticks);
      const start=zero(u=>defect(n,u)-1e-4,0,n);
      g.curve(sample(start,limit,420,u=>[u,max(-4,Math.log10(defect(n,u)))]).filter(([u,y])=>u<=n||y> -4),ink,2);
      g.curve([[0,-3],[limit,-3]],red,1,[4,4]);
      label("ε = 0.001",g.r-4,g.Y(-3)-12,red,"right");
      g.mark(first,-3);dot(g.pt(n,Math.log10(peak)),red,4);
      return {result:`μtₘₐₓ = ${n}\nmax dₙ ≈ ${peak.toPrecision(6)}\nμτ_ε ≈ ${fix(first,6)}`,
        note:tr("The first dot marks the rising crossing. The second marks the maximum. The vertical scale is logarithmic.","第一点标记上升支首次穿越，第二点标记峰值。纵轴为对数刻度。")+"\ndₙ(t) = exp(−μt) (γt)ⁿ / n!"};
    }
    const alpha=zero(a=>r*a*exp(1-a)-1,0,1);
    const ns=seq(15,i=>i+2),tau=ns.map(cross),cuts=ns.map(j=>graphCut(j,r));
    const high=Math.ceil(alpha*16), low=Math.floor(Math.log10(min(cuts.at(-1),(1-r**-2)*r**-16)));
    const left=axes("n","μτ_ε",[2,6,10,14,16],[0,high/2,high],split[0]);
    const right=axes("n","log₁₀(σ/μ)",[2,6,10,14,16],[low,low/2,0],split[1]);
    left.curve(ns.map(j=>[j,alpha*j]),gray,1,[4,3]);
    right.curve(ns.map(j=>[j,Math.log10((1-r**-2)*r**-j)]),gray,1,[4,3]);
    left.curve(ns.map((j,i)=>[j,tau[i]]),ink,1.8);
    right.curve(ns.map((j,i)=>[j,Math.log10(cuts[i])]),ink,1.8);
    left.mark(n,first);right.mark(n,Math.log10(cuts[n-2]));
    return {result:`αᵣ ≈ ${fix(alpha)}\nμτ_ε ≈ ${fix(first)}\nσ/μ ≈ ${cuts[n-2].toExponential(6)}`,
      note:tr("Solid: first crossing and tridiagonal cut by bisection. Dashed: large n limits at fixed r.","实线：二分求得的首次穿越时刻与三对角阈值。虚线：固定 r 时的大 n 渐近式。")+"\nμτ_ε ∼ αᵣ n    ·    σ/μ ∼ (1 − r⁻²) r⁻ⁿ"};
  }

  // The second certified peak is invisible in binary64. Evaluate (1) in
  // fixed point, including the exponential, before taking differences.
  const orbits=new Map();
  function simplexOrbit(c){
    if(orbits.has(c))return orbits.get(c);
    const unit=10n**310n, C=BigInt(Math.round(c*1000)), base=(1000n-C)*unit/3000n;
    let p=[unit/3n,unit/3n,unit/3n], states=[p];
    for(let t=0;t<180;t++){
      let term=unit,ratio=unit;
      for(let k=1n;term;k++){
        term=term*p[1]/(2n*k*unit);
        ratio+=term;
      }
      const weights=[p[0],p[1]*ratio/unit,p[2]*ratio*ratio/(unit*unit)];
      const sum=weights.reduce((a,b)=>a+b);
      p=weights.map(v=>base+C*v*unit/(1000n*sum));
      states.push(p);
    }
    // Convert after subtraction. A shared decimal scale preserves small angles.
    const num=v=>Number(v/10n**12n)/1e298;
    const q=p=>p[1], x=p=>p[2]-p[0], end=states.at(-1);
    const points=states.slice(0,161).map(p=>[num(q(p)),num(x(p))]);
    const offset=states.slice(0,162).map(p=>[num(q(p)-q(end)),num(x(p)-x(end))]);
    const inc=states.slice(0,161).map((p,i)=>num(q(states[i+1])-q(p)));
    const peaks=[],minima=[];
    for(let i=1;i<=160;i++){
      if(inc[i-1]*Math.sign(inc[i])<0)(inc[i]>0?minima:peaks).push(i);
    }
    const out={points,offset,inc,peaks,minima,center:[num(q(end)),num(x(end))]};
    orbits.set(c,out);
    return out;
  }
  function rotating({axes,ink,red,gray,label,line,dot,w,h,small},view,{c},tr){
    const {points,offset,inc,peaks,minima,center}=simplexOrbit(c);
    const status=c===.05||c===.09?tr("Certified through t = 131","认证至 t = 131"):
      c<.1?tr("Numerical orbit","数值轨道"):tr("Outside theorem range","超出定理范围");
    if(!view){
      const g=axes("t","qₜ = p₂(t)",[0,40,80,120,160],[+fix(center[0]-.0001,5),.33334],[0,0,w,h*.4]);
      g.curve(points.map(([q],t)=>[t,q]),ink,1.6);
      const wave=axes("t","Δqₜ / ‖Δ(q,x)ₜ‖₂",[0,40,80,120,160],[-1,0,1],[0,h*.46,w,h*.54]);
      const projection=inc.map((v,i)=>v/Math.hypot(v,offset[i][1]-(offset[i+1][1])));
      wave.curve(projection.map((v,t)=>[t,v]),ink,1.6);
      for(const t of [...peaks,...minima]){
        const peak=peaks.includes(t);
        dot(g.pt(t,points[t][0]),peak?red:ink,4,!peak);
        dot(wave.pt(t,projection[t]),peak?red:ink,4,!peak);
        label(t,wave.X(t),wave.Y(0)+(peak?-18:18),peak?red:ink,"center");
      }
      return {result:`${status}\n${tr("Peaks","峰值")}  ${peaks.join(", ")}\n${tr("Troughs","谷值")}  ${minima.join(", ")}\nq* ≈ ${fix(center[0],9)}`,
        note:tr("From (⅓, ⅓, ⅓), the second frequency p₂ is q = p₁ in the paper’s zero-based indexing. Below, normalized increments reveal sign changes hidden by contraction. Refresh probability is 1 − c.","从均匀分布出发，第二个频率 p₂ 对应论文从零编号的 q = p₁。下图将增量归一化，显示压缩下难辨的符号变化。刷新概率为 1 − c。")};
    }
    const g=axes("q","R  ·  x",[.3,.35,.4],[-.1,0,.1],[0,0,w*.49,h]);
    g.curve([[.3,-.1],[.4,-.1],[.4,.1],[.3,.1],[.3,-.1]],gray,1);
    g.curve(points,ink,2);dot(g.pt(...points[0]),ink,3);dot(g.pt(...center),red,3);
    const cx=w*.77,cy=h*.51,radius=min(w*.205,h*.41);
    label("r ↦ r¹⁄¹⁰⁰",cx,10,gray,"center");
    const r0=Math.hypot(...offset[0]);
    const spiral=offset.slice(0,161).map(([q,x])=>{
      const r=Math.hypot(q,x),scale=radius*(r/r0)**.01/r;
      return [cx+scale*q,cy-scale*x];
    });
    line(spiral,ink,1.6);dot([cx,cy],red,3);
    peaks.forEach(i=>dot(spiral[i]));minima.forEach(i=>dot(spiral[i],ink,3,true));
    return {result:`q* ≈ ${fix(center[0],9)}\nx* ≈ ${fix(center[1],9)}\n${status}`,
      note:tr("Left: the unscaled orbit in R. Right: distances from the numerical fixed point raised to the power 1/100 to reveal rotation. The contraction theorem assumes c < 0.1.","左图为 R 中的原始轨道。右图保持方向，将到数值不动点的距离取 100 次方根以显示旋转。压缩定理要求 c < 0.1。")};
  }

  function legendre(z,n){
    let a=1,b=z;
    for(let i=2;i<=n;i++) [a,b]=[b,((2*i-1)*z*b-(i-1)*a)/i];
    return [b,a];
  }
  const modes=z=>[2,14,16].map(n=>legendre(z,n)[0]);
  let nodes,series;
  function quadrature(n){
    return seq(n,i=>{
      let z=cos(PI*(i+.75)/(n+.5)),d;
      for(let j=0;j<9;j++){
        const [p,q]=legendre(z,n);
        d=n*(q-z*p)/(1-z*z);
        z-=p/d;
      }
      return [1/((1-z*z)*d*d),...modes((1+z)/2)];
    });
  }
  const coeff=(h,s)=>s?[1.99*s,0,0]:[1.95*h**3,h**105,h**136];
  function heatStats(h,s){
    nodes ||= quadrature(192);
    const [a,b,c]=coeff(h,s);
    let H=0,L=0,L2=0,U=0,U2=0;
    for(const [w,u,v,y] of nodes){
      const p=1+a*u+b*v+c*y,ell=log(p);
      const lo=-6*a*u*w*ell, hi=-(210*b*v+272*c*y)*w*ell;
      H+=w*p*ell;L+=lo;L2+=lo*ell;U+=hi;U2+=hi*ell;
    }
    const low=L2+2*(1-H)*L,high=U2+2*(1-H)*U;
    return {H,low,high,total:low+high};
  }
  function sphere({axes,ink,gray,red,dot,label,small},view,{heat:h,ray:s},tr){
    const signed=v=>(v>0?"+":"")+fix(v,5);
    if(view){
      const g=axes("z","pₕ(z)   /   1 + 1.99 s P₂",[-1,-.5,0,.5,1],[0,1,2,3,4,5]);
      for(const ray of [null,s]){
        const [a,b,c]=coeff(h,ray);
        g.curve(sample(-1,1,600,z=>{
          const [u,v,y]=modes(z);
          return [z,1+a*u+b*v+c*y];
        }),ray?red:ink,1.8,ray?[5,3]:[]);
      }
      return {result:`V′(h) = ${signed(heatStats(h).total)}\n${tr("Ray","单模态")} V′ = ${signed(heatStats(null,s).total)}`,
        note:tr("Solid: three modes. Vermilion: one eigendirection. Its time derivative is positive at s = 1 and negative at s = 0.9.","实线为三模态，朱红虚线为单一特征方向。后者的时间导数在 s = 1 时为正，在 s = 0.9 时为负。")};
    }
    series ||= sample(.94,1,300,x=>[x,heatStats(x)]);
    const {total,low,high,H}=heatStats(h);
    const g=axes("h","V′(t)  ·  h = exp(−2t)",[.94,.96,.98,1],[-15,-10,-5,0,5,10]);
    g.curve([[.94,0],[1,0]],gray,1);
    for(const [key,color,dash] of [["low",gray,[5,4]],["high",ink,[2,4]],["total",red,[]]]){
      g.curve(series.map(([x,v])=>[x,v[key]]),color,key==="total"?2.2:1.4,dash);
    }
    for(const x of [.95,.993,.999])dot(g.pt(x,heatStats(x).total),red,3);
    g.mark(h,total);
    return {result:`H = ${fix(H,7)}\nV′ = ${signed(total)}\nP₂       ${signed(low)}\nP₁₄ + P₁₆ ${signed(high)}`,
      note:tr("Read right to left as time increases. Vermilion: total. Dashes: degree 2. Dots: degrees 14 and 16. Only Δp is split, with log p and H evaluated at the full density.","时间从右向左推进。朱红实线为总导数，虚线为 2 阶，点线为 14 与 16 阶。只拆分 Δp，log p 与 H 均用完整密度求值。")};
  }

  // Paper 07. The two windows are asymptotic profiles, not finite-size fits.
  const h0=2-log(3), c0=log(5**5/3**6);
  function normalCDF(z){
    const t=1/(1+.2316419*abs(z));
    const tail=exp(-z*z/2)/sqrt(2*PI)*t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
    return z>=0?1-tail:tail;
  }
  // m, 1/P_m² (certificate projection), K_m (quadrature of (6a) in log u).
  const edgeData=[[2.05,.134145242094,644.463606289],[2.1,.134586339037,102.881930699],
    [2.15,.135040459845,38.6936823],[2.5,.138573399044,5.574254]];
  function freezing({axes,ink,gray,red,label,line,dot,split},view,{gamma:g,scale:a,borell:m,eps},tr){
    if(view===0){
      const q=x=>normalCDF((x-h0)*sqrt(3*a)/2);
      const b=x=>(c0-x)*a, variance=x=>3*exp(b(x))/sqrt(5);
      const index=x=>(zero(r=>r-1-log(r)-x,1,3)-1)/2;
      const ax=axes("γ = log d / a","Q · V/(1+V)",[0,.5,1,1.5,2],[0,.25,.5,.75,1]);
      for(const [x,k] of [[h0,"h"],[c0,"c"]]){
        ax.curve([[x,0],[x,1]],gray,1,[3,3]);label(k,ax.X(x)+6,ax.Y(.85),ink);
      }
      ax.curve(sample(0,2,320,x=>[x,q(x)]),ink,2);
      ax.curve(sample(0,2,320,x=>[x,1/(1+1/variance(x))]),red,2);
      ax.curve(sample(0,h0,100,x=>[x,1-index(x)]),gray,1.5,[5,3]);
      ax.curve([[g,0],[g,1]],red,1,[2,3]);dot(ax.pt(g,q(g)),ink,4);dot(ax.pt(g,1/(1+1/variance(g))),red,4);
      const phase=g===0?tr("One spike","单峰独占"):g<h0?"PD("+fix(index(g),3)+", 0)":g<c0?tr("Typical only","仅典型集中"):tr("Mean square","均方集中");
      return {result:phase+"\nΦ(z) = "+fix(q(g),4)+"\n3 exp(b)/√5 = "+variance(g).toExponential(3),
        note:tr("Black: typical Q. Red: compressed relative variance V. Dashes: expected sum of squared PD shares, 1 − α, with r − 1 − log r = γ and α = (r − 1)/2. The h and c windows have widths a⁻¹ᐟ² and a⁻¹.",
          "黑线为典型 Q，红线为压缩后的相对方差。虚线为 PD 份额平方和的期望 1 − α，其中 r − 1 − log r = γ，α = (r − 1)/2。h 与 c 窗口的宽度分别为 a⁻¹ᐟ² 和 a⁻¹。")};
    }
    const [,opt,K]=edgeData.find(row=>row[0]===m);
    const sh=(1-1/m)**4/(4*(1-2/m)),up=4*sqrt(8)/9;
    const left=axes("log₁₀ v","log₁₀(Vᵣ−1)",[-6,-4,-2],[-14,-7,0],split[0]);
    for(const [A,k,color,dash] of [[up,.5,ink,[]],[opt,2,red,[]],[sh,2,gray,[4,3]]])
      left.curve([[-6,Math.log10(A)-6*k],[-2,Math.log10(A)-2*k]],color,1.6,dash);
    const shift=x=>Math.log10(K)+(m-2)*x;
    const right=axes("log₁₀ ε","log₁₀ ΔC",[-80,-50,-20],[-40,-20,0,2],split[1]);
    right.curve([[-80,shift(-80)],[-20,shift(-20)]],red,2);
    right.mark(eps,shift(eps));
    return {result:"1/Pₘ² = "+fix(opt,6)+"\nCˢʰ = "+fix(sh,6)+"\nΔC ≈ "+(10**shift(eps)).toExponential(3),
      note:tr("Dimension two, leading terms only. Black: capped upper edge ∝ √v. Red: projected minimum ∝ v². The dashed shifted ray misses it. Right: the positive correction Kₘ εᵐ⁻² to the shifted coefficient, not an error bound.",
        "二维首项：黑线为截断射线的上边界，正比于 √v；红线为投影下界，正比于 v²。虚线平移射线达不到下界。右图为平移系数的正修正项 Kₘ εᵐ⁻²，并非误差界。")};
  }

  // Paper 08. Integrate against exp(−x) dx in log x. Subtract L^γ before
  // accumulating the variance to avoid cancellation for large knots.
  function knotRatio(L,g){
    let a=0,b=0,c=0;
    for(let u=-25;u<4;u+=.055){
      const x=exp(u),w=.055*x*exp(-x),v=(L+x)**g-L**g;
      a+=w*g*x*x*(L+x)**(g-1); b+=w*v; c+=w*v*v;
    }
    return (c-b*b)/(a*a);
  }
  function cubeLayer(v){
    let x=1+v,s=0;
    while(x<16){s+=1/(x*x);x++;}
    s+=1/x+.5/x**2+1/(6*x**3)-1/(30*x**5)+1/(42*x**7)-1/(30*x**9);
    return 4*v*(1-v*s);
  }
  const knotCache=new Map();
  function switching({axes,ink,gray,red,dot,split},view,{rootP:p,dim:d,ratio,cut:h,cube:v},tr){
    if(!view){
      const g=1/p,M=exp(lg(1+g)),V=exp(lg(1+2*g))-M*M;
      const slope=(M*M-(3-g)/(1+g)*V)/(g*(1+g)*M)**2;
      const star=sqrt(2/(g*slope)),s=ratio*star;
      if(!knotCache.has(p))knotCache.set(p,sample(0,1,181,u=>[4*u*u,knotRatio(4*u*u,g)]));
      const grid=knotCache.get(p),base=grid[0][1];
      const profile=grid.map(([L,r])=>[L,s*s*(r-base)+2*L/g]);
      const objective=L=>s*s*(knotRatio(L,g)-base)+2*L/g;
      let lo=0,hi=4;
      for(let i=0;i<29;i++){
        const x=(2*lo+hi)/3,y=(lo+2*hi)/3;
        if(objective(x)<objective(y))hi=y;else lo=x;
      }
      const knot=ratio<=1?0:(lo+hi)/2, gain=knot?objective(knot):0;
      const bot=min(-.1,Math.floor(gain*10)/10),top=max(1,Math.ceil(profile.at(-1)[1]));
      const graph=axes("L","F(L) − F(0)",[0,.25,1,4],[bot,top],undefined,sqrt);
      graph.curve(profile,ink,1.9);graph.curve([[0,0],[4,0]],gray,1,[3,4]);
      graph.mark(knot,gain);dot(graph.pt(0,0),red,3);
      return {result:"s* = "+fix(star,4)+"\nxₛw ≈ "+(star/d**1.5).toExponential(3)+"\nL* ≈ "+fix(knot,5)+"\nΔF ≈ "+fix(gain,5),
        note:tr("F = s²R(L) + 2L/γ, s = d³ᐟ²x, γ = 1/p. The limiting minimum stays at L = 0 through s*. The √L axis magnifies the origin. Dimension rescales the switch location; the theorem gives no effective minimum dimension.",
          "F = s²R(L) + 2L/γ，s = d³ᐟ²x，γ = 1/p。直至 s*，极限最小值都在 L = 0 取得。横轴按 √L 放大原点附近。维数决定切换位置的尺度；定理未给出有效起始维数。")};
    }
    const C=(d-1)*(d+1)**2*(d+2)*(d+6)/((d+3)*(d+4));
    const gap=logMass=>Math.log10(C)+logMass;
    const left=axes("log₁₀ hᵈ","log₁₀ ΔS",[-3*d,-2*d,-d],[-3*d,-d,0],split[0]);
    left.curve([[-3*d,gap(-3*d)],[-d,gap(-d)]],ink,2);
    left.mark(d*Math.log10(h),gap(d*Math.log10(h)));
    const right=axes("d/p","L(v)",[0,4,8,12],[0,1,2],split[1]);
    right.curve(sample(0,12,140,x=>[x,cubeLayer(x)]),red,2);right.mark(v,cubeLayer(v));
    const t=v/d,A=t?exp(lg(5*t)+lg(t)-2*lg(3*t)):1.8;
    return {result:"hᵈ = "+(h**d).toExponential(3)+"\nΔS ∼ "+(C*h**d).toExponential(3)+"\nL(v) = "+fix(cubeLayer(v),4)+(v<=d?"\nS ≈ "+fix(A-1-4*t+(cubeLayer(v)+8*t+8*t*t-4*t*(A-1))/d,5):""),
      note:tr("Near a simplex, ΔS is comparable to the least relative symmetric difference δ and controls (D−1)ᵈ. Left: leading loss for a vertex cut of mass hᵈ, not an identity δ = hᵈ. Right: cube layer from 0 to 2. The displayed S expansion applies for v ≤ d, with error ≤ 256/d².",
        "单纯形附近，ΔS 与最小相对对称差 δ 同阶，并控制 (D−1)ᵈ。左图为切去质量 hᵈ 的顶角时的亏量首项，不能据此断言 δ = hᵈ。右图为从 0 趋于 2 的立方体修正。v ≤ d 时显示 S 展开，误差不超过 256/d²。")};
  }

  // Paper 09. Sample in the current eigenbasis (r=2, n=4). The smaller
  // eigenvalue follows from log det, avoiding subtraction of close numbers.
  function spectralPath(q,seed){
    let rand=seed,H=0,l1=0,l2=0;
    const uniform=()=>((rand=(Math.imul(1664525,rand)+1013904223)>>>0)+.5)/4294967296;
    const points=[[0,0,0]];
    for(let t=1;t<=4096;t++){
      let u=0,v=0,w=0;
      for(let k=0;k<4;k++){
        const r=sqrt(-2*log(uniform())),angle=2*PI*uniform(),x=r*cos(angle),y=r*sin(angle);
        u+=x*x/4;v+=x*y/4;w+=y*y/4;
      }
      const a=t**(-q),A=1+a*(u-1),B=a*v,C=1+a*(w-1),z=exp(l2-l1);
      H+=a*a/4;
      const step=log((A+z*C+Math.hypot(A-z*C,2*B*sqrt(z)))/2);
      l1+=step;l2+=log(A*C-B*B)-step;
      if(t<100 || t%8===0)points.push([H,l1,l2]);
    }
    return points;
  }
  function spectral({axes,ink,gray,red,dot,split},view,{decay:q,seed,good:p,bad:e,beta},tr){
    if(!view){
      const points=spectralPath(q,seed),[H,l1,l2]=points.at(-1);
      const bot=Math.floor(min(-2*H,...points.map(r=>r[2]))),top=Math.ceil(max(1,...points.map(r=>r[1])));
      const g=axes("Hₜ","log λⱼ",[0,+fix(H/2,2),+fix(H+.005,2)],[bot,0,top]);
      for(const j of [1,2]){
        if(q<=.5)g.curve([[0,0],[H,-j*H]],gray,1,[3,4]);
        g.curve(points.map(r=>[r[0],r[j]]),j===1?ink:red,1.4);
        dot(g.pt(H,points.at(-1)[j]),j===1?ink:red,3);
      }
      return {result:"H₄₀₉₆ = "+fix(H,3)+"\nλ₁ / tr S = "+fix(1/(1+exp(l2-l1)),6)+"\n"+(q>.5?tr("Finite · PD limit","能量有限 · 正定极限"):tr("Infinite · trace rank 1","能量无穷 · 迹归一化秩一")),
        note:tr("One seeded Gaussian trajectory, r = 2, n = 4, aₜ = t⁻ᑫ. For 0 < q ≤ ½ the dashed slopes −1, −2 are asymptotic: both eigenvalues vanish. For q > ½ the limit is almost surely positive definite.",
          "固定种子的高斯轨迹，r = 2，n = 4，aₜ = t⁻ᑫ。0 < q ≤ ½ 时，虚线斜率 −1、−2 是渐近速率，两特征值都趋于零。q > ½ 时，极限几乎必然正定。")};
    }
    const B=10000,critical=1-log(p)/log(e);
    function success(x){
      const prevalence=B**(-x);let best=0,calls=0;
      for(let k=1;k<=120;k++){
        const u=prevalence*p**k,v=(1-prevalence)*e**k;
        const value=exp(B*Math.log1p(-v))*(-Math.expm1(B*Math.log1p(-u/(1-v))));
        if(value>best){best=value;calls=k}
      }
      return [best,-Math.expm1(B*Math.log1p(-prevalence)),calls];
    }
    const ax=axes("β","Pr(success)",[.1,.5,1,1.4],[0,.5,1],split[0]);
    const data=sample(.1,1.4,160,x=>[x,...success(x)]);
    for(const [j,b,col] of [[1,critical,red],[2,1,ink]]){
      ax.curve(data.map(r=>[r[0],r[j]]),col,1.7);
      ax.curve([[b,0],[b,1]],col,.8,[2,3]);dot(ax.pt(beta,success(beta)[j-1]),col,3);
    }
    const hack=axes("t","qₜ · Zₜ",[0,10,20,30],[0,.5,1],split[1]);
    const rows=seq(31,t=>{
      const x=.5*p**t,y=.01,z=.49*e**t;
      return [t,x/(x+y+z),(x*p+y+z*e)/(x+y+z)];
    });
    hack.curve(rows.map(([t,x])=>[t,x]),red,2);
    hack.curve(rows.map(([t,x,z])=>[t,z]),ink,1.5);
    const peak=rows.reduce((a,b)=>a[1]>b[1]?a:b);
    dot(hack.pt(peak[0],peak[1]),red,3);
    const [s,limit,k]=success(beta);
    return {result:"β_AND = "+fix(critical,4)+" · β_frac = 1\nAND = "+fix(s,4)+" (k="+k+")\nsup = "+fix(limit,4)+"\nt_peak = "+peak[0],
      note:tr("Left: B = 10⁴ proposals, prevalence B⁻ᵝ. Red: best common unanimous count k ≤ 120. Black: pass-fraction supremum with unrestricted tests. Dashes mark asymptotic boundaries. Right: truth (red) versus proxy for initial masses .50/.01/.49 and hack acceptance 1.",
        "左图：提议数 B = 10⁴，真样本率 B⁻ᵝ。红线为共同复测次数 k ≤ 120 时的最优全票规则，黑线为不限复测次数的通过比例规则上确界。虚线为渐近阈值。右图对比真实能力（红）与代理分数，初始质量 .50/.01/.49，投机通过率为 1。")};
  }


  window.paperViz=(canvas,id,view,state,tr)=>
    [volume,recovery,selection,deferral,covariance,shell,interleaving,horizons,rotating,sphere,freezing,switching,spectral][id-1](plate(canvas),view,state,tr);
})();
