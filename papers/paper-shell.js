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
    n:id===6?5:4,split:100,h:3,C:1,b:4};
  const controls = [
    [["d","p"],["d","p"]], [["N","s"],["N","s"]], [["B","k"],["point"]],
    [["M","nu","a"]], [["n","split"],["h","C"]], [["n","b"],["d","p"]]
  ];
  const spec = {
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
  const label = key => ({nu:"ν",M:"M₃",split:"%",point:"i"}[key] || key);
  function draw() {
    const {result,note} = window.paperViz(plot,id,view,state,tr);
    $("#readout").textContent = result;
    $("figcaption").textContent = note;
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
    $("nav a + a").textContent = tr("Notes","随笔");
    $("#index").textContent = tr("Paper ","论文 ")+paper.num+"   ·   "+paper.field.split(" · ")[1]+"   ·   "+tr(paper.pages,paper.pages.replace("pp.","页"));
    $("h1").textContent = read("short");
    $("#lead").textContent = read("summary");
    $("#byline").textContent = tr(author.en,author.zh);
    $("#figure-title").textContent = tr("Interactive figure","交互图解")+"  /  "+paper.num;
    $(".findings h2").textContent = tr("Main results","主要结论");
    $("ol").innerHTML = read("results").map((line,i)=>`<li><span class="num">0${i+1}</span>${line}</li>`).join("");
    $(".provenance h2").textContent = tr("Verification","核验来源");
    const file = id<3 ? `zenodo_paper${id}_certificates.zip` : `anc/verify_paper${id}.py`;
    $(".provenance div").innerHTML = `<strong>${read("title")}</strong><p>${read("verify")}</p>
      <div class="actions"><a class="external" href="../${paper.pdf}">PDF</a>
      <a class="external" href="${paper.repo}">${tr("GitHub Source","GitHub 源码")}</a>
      <a class="external" href="${paper.repo.replace("/tree/","/blob/")}/${file}">${tr("Certificate","核验证书")}</a></div>`;
    $("footer").innerHTML = [-1,1].map(dir=>{
      const other=papers[(id-1+dir+papers.length)%papers.length];
      return `<a href="paper${other.num}.html"><span class="meta">${dir<0?tr("← Previous","← 上一篇"):tr("Next →","下一篇 →")} · ${other.num}</span>${read("short",other)}</a>`;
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
