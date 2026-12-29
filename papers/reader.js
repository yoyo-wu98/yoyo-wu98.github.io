(() => {
  const idle = window.requestIdleCallback
    ? fn => requestIdleCallback(fn,{timeout:120})
    : fn => setTimeout(fn,12);
  function typeset(body) {
    const nodes=[...body.querySelectorAll("[data-tex]")];
    const pending=new Set(nodes);
    const cache=new Map();
    const near=new Set();
    function render(node){
      if(!pending.delete(node)) return;
      near.delete(node);
      observer.unobserve(node);
      const displayMode=node.classList.contains("display");
      const tex=node.dataset.tex, key=displayMode+tex;
      if(cache.has(key)) node.append(cache.get(key).cloneNode(true));
      else {
        katex.render(tex,node,{output:"mathml",displayMode,strict:false,throwOnError:true});
        node.querySelector("annotation")?.remove();
        if(tex.length<60) cache.set(key,node.firstChild);
      }
    }
    const observer=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(!isIntersecting) near.delete(target);
        else if(pending.has(target)) near.add(target);
      }
      if(near.size) requestAnimationFrame(priority);
    },{rootMargin:"440px"});
    function priority(){
      const stop=performance.now()+10;
      for(const node of near){
        render(node);
        if(performance.now()>stop) break;
      }
      if(near.size) requestAnimationFrame(priority);
    }
    for(const node of nodes) observer.observe(node);
    function chunk(){
      const stop=performance.now()+7;
      for(const node of pending){
        render(node);
        if(performance.now()>stop) break;
      }
      if(pending.size) idle(chunk);
      else {
        observer.disconnect();
        body.dataset.ready="true";
        cache.clear();
      }
    }
    idle(chunk);
  }

  async function load(body){
    const id=document.body.dataset.paper;
    const slug=SITE_DATA.papers[+id-1].slug || "paper"+id;
    const response=await fetch("fulltext/"+slug+".html?v=20261229r17");
    if(!response.ok) throw Error("Full text: "+response.status);
    const source=new DOMParser().parseFromString(await response.text(),"text/html");
    const article=source.querySelector(".ft-body");
    // The showcase indexes the actual headings, including those omitted by the export.
    article.querySelector(".ft-toc")?.remove();
    body.replaceChildren(...article.children);
    body.dispatchEvent(new Event("fulltextready",{bubbles:true}));
    typeset(body);
    const target=document.getElementById(location.hash.slice(1));
    if(body.contains(target)) target.scrollIntoView();
  }

  const body=document.querySelector(".ft-body");
  if(!document.body.dataset.paper) typeset(body);
  else requestAnimationFrame(()=>requestAnimationFrame(()=>load(body).catch(error=>{
    body.textContent="Web text unavailable. Please open the original PDF.";
    console.error(error);
  })));
})();
