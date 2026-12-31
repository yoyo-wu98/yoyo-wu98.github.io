(() => {
  const $ = selector => document.querySelector(selector);
  const {papers,author} = window.SITE_DATA;
  const id = +document.body.dataset.paper, paper = papers[id-1];
  let zh = false, view = 0;
  try { zh = localStorage.getItem("language") === "zh"; } catch {}
  const tr = (en,cn) => zh ? cn : en;
  const read = (key, item=paper) => item[key + (zh ? "_zh" : "")];
  const plot = $("#plot"), toggle = $("#lang-toggle");
  const state = {d:3,p:id===6?2:2.5,N:14,s:1.96,B:8,k:4,point:1,M:.7,nu:3,a:.16,
    n:id===6?5:4,split:100,h:3,C:1,b:4,
    delta:.75,cycles:3,maps:2,bounds:1,order:8,r:2,c:.05,heat:.993,ray:1,
    gamma:.65,scale:40,borell:2.15,eps:-36,rootP:2,dim:10,ratio:1.35,cut:.03,cube:3,
    decay:.28,seed:7,good:.75,bad:.1,beta:.8};
  const controls = [
    [["d","p"],["d","p"]], [["N","s"],["N","s"]], [["B","k"],["point"]],
    [["M","nu","a"]], [["n","split"],["h","C"]], [["n","b"],["d","p"]],
    [["delta"],["cycles","maps","bounds"]], [["order","r"],["order","r"]],
    [["c"],["c"]], [["heat"],["heat","ray"]],
    [["gamma","scale"],["borell","eps"]],
    [["rootP","dim","ratio"],["dim","cut","cube"]],
    [["decay","seed"],["good","bad","beta"]]
  ];
  const spec = {
    gamma:["Growth","增长率",0,2,.005], scale:["Inverse power","幂次倒数",10,150,5],
    borell:["Borell parameter","Borell 参数",[2.05,2.1,2.15,2.5]],eps:["Log perturbation","扰动对数",-80,-20,1],
    rootP:["Root power","根幂",[1.5,2,3,4]],dim:["Dimension","维数",[3,5,10,50]],
    ratio:["Scaled distance","尺度比",.5,2,.01],cut:["Cut depth","切割深度",.001,.1,.001],cube:["Cube layer","立方体边界层",0,12,.1],
    decay:["Weight exponent","权重指数",.15,1,.01],seed:["Sample seed","样本种子",1,40,1],
    good:["True pass rate","真样本通过率",.55,.95,.01],bad:["False pass rate","假样本通过率",.02,.35,.01],
    beta:["Rarity exponent","稀有度指数",.1,1.4,.01],
    delta:["Real shift","实数平移",0,2.5,.05],
    cycles:["Cycle restriction","闭链限制",0,5,1], maps:["Map change","映射改变",0,5,1],
    bounds:["New boundaries","新增边界",0,5,1],
    order:["Defect order","缺陷阶数",2,16,1], r:["Shear ratio","剪切比",1.1,3,.05],
    c:["Retention","保留率",.02,.2,.005],
    heat:["Heat parameter","热流参数",.94,1,.001], ray:["Single mode","单模态",.5,1,.01],
    d:["Dimension","维度",id===6?[2,3,5,10]:1,7,1],
    p:["Power","幂次",id===6?1:1.1,id===6?12:8,.1],
    N:["Horizon","步数",2,201,1], s:["Step size","步长",.8,2,.001],
    B:["Spending cap","预算",2,24,1], k:["Batch size","批量",1,12,1],
    point:["Point","点",1,40,1], M:["Third moment","三阶矩",-1.2,1.2,.1],
    nu:["Degrees of freedom","自由度",1.2,12,.1], a:["Cutoff scale","偏移尺度",.01,.3,.01],
    n:id===6?["Sides","边数",3,12,1]:["States","状态数",2,6,1],
    split:["Signal split","信号分配",0,100,1], h:["Cycle length","环长",[3,5,7]],
    C:["Contacts","接触集",[1,2]], b:["Steiner stretch","拉伸参数",[4,128]]
  };
  const label = key => ({gamma:"γ",scale:"a",borell:"m",eps:"log₁₀ ε",rootP:"p",dim:"d",ratio:"s/s*",cut:"h",cube:"v",decay:"q",seed:"i",good:"p",bad:"e",beta:"β",delta:"δ",cycles:"c",maps:"a",bounds:"b",order:"n",heat:"h",ray:"s",nu:"ν",M:"M₃",split:"%",point:"i"}[key] || key);
  function draw() {
    const {result,note} = window.paperViz(plot,id,view,state,tr);
    $("#readout").textContent = result;
    $("#interactive figcaption").textContent = note;
    plot.setAttribute("aria-label",read("views")[view] + ". " + result);
  }
  function selectPoint(i) {
    const input = $("#point");
    if (!input || state.point === i) return;
    input.value = i;
    input.dispatchEvent(new Event("input"));
  }
  function panel() {
    $("#views").innerHTML = read("views").map((name,i)=>
      `<button aria-pressed="${i===view}" data-view="${i}">${name}</button>`).join("");
    $("#views").querySelectorAll("button").forEach((btn,i)=>btn.onclick=()=>{
      view = i;
      panel();
      $("#views").children[i].focus({preventScroll:true});
    });
    const root = $("#controls");
    root.innerHTML = controls[id-1][view].map(key=>{
      const [en,cn,min,max,step] = spec[key];
      const title = tr(en,cn)+" · "+label(key);
      if (Array.isArray(min)) return `<div class="row"><span>${title}</span>
        <div class="choices" role="group" aria-label="${title}">${min.map(v=>
          `<button data-key="${key}" value="${v}" aria-pressed="${v===state[key]}">${key==="C"?"C":""}${v}</button>`).join("")}</div></div>`;
      return `<div class="row range"><label for="${key}">${title}<b>${state[key]}</b></label>
        <input type="range" id="${key}" min="${min}" max="${max}" step="${step}" value="${state[key]}"></div>`;
    }).join("");
    root.oninput = ({target})=>{
      state[target.id] = target.valueAsNumber;
      target.previousElementSibling.querySelector("b").textContent = target.value;
      draw();
    };
    root.onclick = ({target})=>{
      if (!target.dataset.key) return;
      state[target.dataset.key] = +target.value;
      for (const btn of target.parentElement.children) btn.setAttribute("aria-pressed",btn===target);
      draw();
    };
    plot.style.cursor = id===3 && view===1 ? "crosshair" : "";
    plot.onpointermove = plot.onclick = e => {
      if (id===3 && view===1) {
        const i = plot.points.reduce((best,[x,y],j)=>{
          const dist=Math.hypot(e.offsetX-x,e.offsetY-y);
          return dist<best.dist?{index:j,dist}:best;
        },{index:-1,dist:14}).index;
        if (i>=0) selectPoint(i+1);
      }
    };
    draw();
  }
  function render() {
    document.documentElement.lang = tr("en","zh-CN");
    document.title = read("title")+" · "+author.name;
    $("meta[name=description]").content = read("summary");
    toggle.textContent = tr("中文","EN");
    toggle.lang = tr("zh-CN","en");
    $(".brand").textContent = tr(author.name,"吴双");
    $("nav a").textContent = tr("Papers","论文");
    $('[data-i18n="shortNav"]').textContent = tr("Short","短论文");
    $("nav a:last-of-type").textContent = tr("Notes","随笔");
    $("#index").textContent = (paper.shortPaper ? tr("Short Paper ","短论文 ") : tr("Paper ","论文 "))+paper.num+"   ·   "+paper.field.split(" · ")[1]+"   ·   "+tr(paper.pages,paper.pages.replace("pp.","页"))+"   ·   "+paper.date;
    $("h1").textContent = read("short");
    $("#lead").textContent = read("summary");
    $("#byline").textContent = tr(author.en,author.zh);
    $("#figure-title").textContent = tr("Interactive figure","交互图解")+"  /  "+paper.num;
    $(".findings h2").textContent = tr("Main results","主要结论");
    $(".findings ol").innerHTML = read("results").map((line,i)=>`<li><span class="num">0${i+1}</span>${line}</li>`).join("");
    $(".provenance h2").textContent = tr("Verification","核验来源");
    const file = paper.verifier || (id<3 ? `zenodo_paper${id}_certificates.zip` : `anc/verify_paper${id}.py`);
    $(".provenance div").innerHTML = `<strong>${read("title")}</strong><p>${read("verify")}</p>
      <div class="actions"><a class="external" href="../${paper.pdf}">PDF</a>
      <a class="external" href="${paper.repo}">${tr("GitHub Source","GitHub 源码")}</a>
      <a class="external" href="${paper.repo.replace("/tree/","/blob/")}/${file}">${tr("Certificate","核验证书")}</a></div>`;
    // Only interactive papers have a local HTML page and a short navigation title.
    const series=papers.filter(p=>p.standalone===paper.standalone && p.shortPaper===paper.shortPaper);
    $("footer").innerHTML = [-1,1].map(dir=>{
      const other=series[(series.indexOf(paper)+dir+series.length)%series.length];
      return `<a href="${other.slug || "paper"+other.num}.html"><span class="meta">${dir<0?tr("← Previous","← 上一篇"):tr("Next →","下一篇 →")} · ${other.num}</span>${read("short",other)}</a>`;
    }).join("");
    panel();
    document.dispatchEvent(new Event("languagechange"));
  }
  toggle.onclick = ()=>{
    zh=!zh;
    try { localStorage.setItem("language",tr("en","zh")); } catch {}
    render();
  };
  render();
  document.addEventListener("themechange",draw);
  document.fonts.ready.then(draw);
  new ResizeObserver(draw).observe(plot);
})();

(() => {
  const $=q=>document.querySelector(q);
  const id=+document.body.dataset.paper;
  const paper=SITE_DATA.papers[id-1], data=POSTERS[id-1];
  const poster=$("#poster"), web=$(".ft-body"), pane=$(".pdf-pane");
  const pdf="../"+paper.pdf;
  const zh=()=>document.documentElement.lang.startsWith("zh");
  const text=pair=>pair[+zh()];
  const tr=(en,cn)=>zh()?cn:en;
  const jumps=[
    ["interactive","Interactive Figure","交互可视化"],
    ["poster","Research Poster","学术海报"],
    ["fulltext","Full Paper","论文全文"],
    ["verification","Verification & PDF","核验与 PDF"]
  ];

  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  if(id===3) {
    // Projective symplectic incidence, over F3.
    const unit=v=>v.map(a=>a*v.find(Boolean)%3).join("");
    const points=[...new Set(seq(80,i=>unit([...(i+1).toString(3).padStart(4,"0")].map(Number))))];
    const lines=new Set();
    points.forEach((s,i)=>points.slice(i+1).forEach(t=>{
      const x=[...s].map(Number),y=[...t].map(Number);
      if((x[0]*y[1]-x[1]*y[0]+x[2]*y[3]-x[3]*y[2])%3) return;
      lines.add([s,t,...[1,2].map(k=>unit(x.map((a,j)=>(a+k*y[j])%3)))].sort().join(","));
    }));
    window.isotropicPlane={points,lines:[...lines].map(line=>line.split(",").map(p=>points.indexOf(p)))};
  }

  // Decorative projections; quantitative values live in the table and plot.
  function signature(print=false){
    const canvas=$(".poster-diagram");
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h) return;
    const c=canvas.getContext("2d"), d=print?4:Math.max(2,devicePixelRatio);
    canvas.width=w*d; canvas.height=h*d; c.scale(d,d);
    const css=getComputedStyle(document.documentElement);
    const ink=print?"#141517":css.getPropertyValue("--ink");
    const red=print?"#b8442a":css.getPropertyValue("--accent");
    const {sin,cos,PI,tanh,abs}=Math;
    const pos=(x,y)=>[x*w,y*h];
    function path(points,color=ink,alpha=1,size=1){
      c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=size;
      c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.stroke();
    }
    function mark([x,y],color=ink,r=2){
      c.globalAlpha=1;c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill();
    }
    const curve=f=>seq(101,i=>pos(i/100,f(i/100)));
    c.font='10px "Fragment Mono", monospace';
    if(id===11){
      for(let j=0;j<13;j++) path(curve(x=>.5-.38*tanh((x-.45)*(3+j))),ink,.18);
      path(curve(x=>.5+.38*tanh((x-.73)*13)),red,1,1.8);
      for(const x of [.45,.73])mark(pos(x,.5),x<.5?ink:red,3);
    }else if(id===12){
      const a=pos(.06,.88),b=pos(.5,.06),z=pos(.94,.88);
      path([a,b,z,a],ink,1,1.5);
      for(let j=1;j<10;j++)path([pos(.5-.044*j,.06+.082*j),pos(.5+.044*j,.06+.082*j)],j===3?red:ink,j===3?1:.25,j===3?2:1);
      mark(b,red,3);
    }else if(id===13){
      for(let j=1;j<=7;j++){
        path(curve(x=>.1+.8*x*j/7),j===1?red:ink,j===1?1:.54,j===1?2:1);
        mark(pos(1,.1+.8*j/7),j===1?red:ink);
      }
    }else if(id===1){
      const arc=(x,k)=>.87-.73*x-k*x*(1-x);
      for(let i=0;i<52;i++) for(let j=-5;j<=5;j++){
        const x=(i+.5)/52;
        c.globalAlpha=.65-abs(j)*.06;c.fillStyle=ink;
        c.fillText("·.:-+×*"[6-abs(j)],...pos(x,arc(x,j*.24)));
      }
      for(const k of [-1.45,1.45]) path(curve(x=>arc(x,k)),k>0?red:ink,1,1.4);
    }else if(id===2){
      for(let i=0;i<14;i++) for(let j=0;j<14;j++){
        const a=abs(i-j);
        c.fillStyle=i+j===13?red:ink;c.globalAlpha=.2+.8*Math.exp(-a/4);
        c.fillText(i+j===13?"×":"*+:-·"[Math.min(4,a)],w*.09+i*h/16,(j+1.5)*h/16);
      }
      path([pos(.49,.5),pos(.93,.5)],red);
      for(let i=0;i<30;i++) mark(pos(.49+i*.015,.5+.38*cos(i)*Math.exp(-i/9)),ink,1.6);
    }else if(id===3){
      const {points,lines}=window.isotropicPlane;
      const row=(i,y)=>pos((i+1)/41,y);
      lines.forEach((l,i)=>l.forEach(s=>{
        path([row(s,.14),row(i,.86)],ink,.17,.65);
      }));
      lines[20].forEach(s=>path([row(s,.14),row(20,.86)],red,1,1.5));
      points.forEach((_,i)=>{mark(row(i,.14));mark(row(i,.86),i===20?red:ink);});
    }else if(id===4){
      for(let k=1;k<=15;k++) path(curve(x=>.5-.42*tanh((2*x-1)*k*.57)),k===5?red:ink,k===5?1:.38,k===5?2:.8);
      mark(pos(.5,.5),red,3);
    }else if(id===5){
      const a=pos(.09,.88),b=pos(.52,.09),z=pos(.91,.88);
      path([a,b,z,a]);
      for(let k=1;k<10;k++){
        const mid=pos(.09+.082*k,.88);
        path([mid,b],ink,.22);
        mark(mid,k%3?ink:red,k%3?1.5:4);
      }
      path([pos(.336,.88),pos(.582,.88)],red,1,2);
    }else if(id===6){
      [3,4,5,6,7].forEach((n,k)=>{
        const poly=f=>seq(n+1,i=>{
          const a=2*PI*i/n-PI/2;
          return [w*((k+.5)/5+.09*f*cos(a)),h*(.5+.333*f*sin(a))];
        });
        for(let j=1;j<=6;j++) path(poly(j/6),j===6?red:ink,j===6?1:.24,1.1);
      });
    }else if(id===7){
      for(let i=0;i<=8;i++){
        path([pos(i/8,.1),pos(i/8,.9)],ink,.18);
        if(i<8) path([pos(i/8,.87-.1*i),pos((i+1)/8,.87-.1*i)],ink,1,1.8);
      }
      for(let j=0;j<5;j++) path([pos(0,.1+.2*j),pos(1,.1+.2*j)],ink,.18);
      const p=[pos(.125,.87),pos(.375,.67),pos(.625,.47),pos(.75,.37)];
      path(p,red,1,1.6);p.forEach(v=>mark(v,red,3));
    }else if(id===8){
      for(let i=0;i<8;i++) path(curve(x=>.92-.82*Math.exp(-(2+i)*x)),ink,.21);
      path(curve(x=>.92-.82*Math.exp(-5*x)),ink,1,1.7);
      path(curve(x=>.92-.82*x),red,1,1.7);
    }else if(id===9){
      for(let k=0;k<3;k++) path(seq(260,i=>{
        const r=.46*Math.exp(-i/106),a=i/15+2*PI*k/3;
        return pos(.5+r*cos(a),.5+r*sin(a));
      }),k?ink:red,k?.4:1,1.5);
      mark(pos(.5,.5),red,3);
    }else{
      for(let j=0;j<8;j++) path(curve(x=>.87-.69*(2*x-1)**2-.077*j/7*(cos(14*PI*x)+cos(16*PI*x))),j===7?red:ink,j===7?1:.28,j===7?1.6:1);
    }
  }
  const resize=new ResizeObserver(()=>signature());
  function plate(){
    const title=data.title?text(data.title):tr(paper.title,paper.title_zh);
    const cmd=paper.verifier || (id===1?"verify_paper1.py":id===2?"certificates.py":`anc/verify_paper${id}.py`);
    resize.disconnect();
    poster.innerHTML=`
      <div class="poster-top meta"><span>02 / ${tr("Research Poster","学术海报")} · ${paper.shortPaper?tr("Short Paper","短论文"):tr("Paper","论文")} ${paper.num}</span>
        <button id="print-poster">${tr("Print / Save Poster","打印 / 导出海报")} ↗</button></div>
      <h2>${title}</h2>
      <div class="poster-meta"><span>${tr(SITE_DATA.author.en,SITE_DATA.author.zh)}</span>
        <span class="meta">${paper.field.split(" · ")[1]} · ${tr(paper.pages,paper.pages.replace("pp.","页"))} · ${paper.date}</span></div>
      <div class="metrics">${tr(paper.check,paper.check_zh)}</div>
      <div class="poster-grid">
        <div><h3>01 / ${tr("Problem & setup","问题与设定")}</h3>
          <p class="question">${text(data.question)}</p><p>${text(data.setup)}</p>
          <h3>${tr("Open question","待研究问题")}</h3><p>${text(data.open)}</p></div>
        <div><h3>02 / ${tr("Main results","核心结果")}</h3>
          <canvas class="poster-diagram" role="img" aria-label="${text(data.diagram)}"></canvas>
          ${data.results.map(([key,num,en,cn,kind])=>`<p><a href="#ref-${paper.shortPaper ? key : "p"+id+":"+key}">`+
            `${tr(kind==="Prop." || key==="orientation"?"Prop.":"Thm.",kind==="Prop." || key==="orientation"?"命题":"定理")} ${num} ↘</a> ${tr(en,cn)}</p>`).join("")}</div>
        <div><h3>03 / ${tr("Proof & verification","证明与核验")}</h3><p>${text(data.proof)}</p>
          <table>${data.rows.map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table>
          ${data.qualifier?`<p>${text(data.qualifier)}</p>`:""}
          <h3>${id<3?tr("In extracted kit","解压证书后运行"):tr("In paper directory","论文目录内运行")}</h3>
          <code>python3 -B ${cmd}</code></div>
      </div>`;
    // Keep the 43-digit endpoints copyable and avoid orphaning a few digits.
    if (id===1) poster.querySelectorAll("td").forEach(cell=>{
      const s=cell.textContent;
      const mid=Math.ceil(s.length/2);
      cell.replaceChildren(s.slice(0,mid),document.createElement("wbr"),s.slice(mid));
    });
    renderMathInElement(poster,{output:"mathml",strict:false,throwOnError:true,
      delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],
      errorCallback:(msg,error)=>{throw error;}});
    poster.querySelectorAll("annotation").forEach(a=>a.remove());
    $("#print-poster").onclick=()=>window.print();
    resize.observe($(".poster-diagram"));
    signature();
  }
  function controls(){
    $(".reader-head").innerHTML=`<h2>03 / ${tr("Full Paper","论文全文")}</h2>
      <div><button data-mode="web" aria-pressed="${!web.hidden}">${tr("Full Text (Web)","网页全文")}</button>
      <button data-mode="pdf" aria-pressed="${web.hidden}">${tr("Original PDF","原版 PDF 预览")}</button>
      <button id="proof-toggle" ${web.hidden?"hidden":""} aria-pressed="${web.classList.contains("compact")}">${tr("Toggle Proofs","展开/折叠证明")}</button>
      <a href="${pdf}" download>${tr("Download PDF","下载 PDF")} ↗</a></div>`;
    $(".reader-head").onclick=e=>{
      if(e.target.dataset.mode) mode(e.target.dataset.mode==="pdf");
      if(e.target.id==="proof-toggle"){
        e.target.setAttribute("aria-pressed",web.classList.toggle("compact"));
      }
    };
  }
  function mode(isPDF){
    web.hidden=isPDF; pane.hidden=!isPDF;
    if(isPDF && !pane.firstChild) pane.innerHTML=`<a href="${pdf}" target="_blank" rel="noopener"></a>
      <iframe title="PDF · ${paper.num}" src="${pdf}#view=FitH"></iframe>`;
    if(pane.firstChild) pane.firstChild.textContent=tr("Open in new tab ↗","新标签页打开 ↗");
    controls();
  }
  function render(){
    $(".jump").innerHTML=jumps.map(([key,en,cn],i)=>`<a href="#${key}"><span>0${i+1}</span>${tr(en,cn)}</a>`).join("");
    plate();mode(web.hidden);
  }
  function reveal(hash){
    const target=document.getElementById(hash.slice(1));
    if(!web.contains(target)) return;
    if(web.hidden) mode(false);
    if(target.closest(".proof")) { web.classList.remove("compact");controls(); }
  }
  document.addEventListener("click",e=>{
    const link=e.target.closest('a[href^="#"]');
    if(link) reveal(link.hash);
  });
  window.addEventListener("hashchange",()=>reveal(location.hash));
  document.addEventListener("languagechange",render);
  document.addEventListener("themechange",()=>signature());
  window.addEventListener("beforeprint",()=>signature(true));
  window.addEventListener("afterprint",()=>signature());
  render();
})();
