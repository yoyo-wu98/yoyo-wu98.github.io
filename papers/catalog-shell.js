(() => {
  const { catalog, engines, author } = window.SITE_DATA;
  const paper = catalog.find(p => p.code === document.body.dataset.catalog);
  const series = catalog.filter(p => p.series === paper.series);
  const engine = engines.find(e => e.id === paper.code);
  const $ = selector => document.querySelector(selector);
  const toggle = $("#lang-toggle");
  const viewer = $("#viewer");
  const preview = $("#preview");
  window.paperField = { mode: (Number(paper.code.slice(1)) - 1) % 3 };

  let zh = false;
  try { zh = localStorage.getItem("language") === "zh"; } catch {}
  const tr = (en, cn) => zh ? cn : en;
  const read = (key, p = paper) => p[zh ? key + "_zh" : key];
  const labels = {
    papers: ["Papers", "论文"], nonconvexNav: ["Nonconvex optimization", "非凸优化"], frontierNav: ["Quantization and spectra", "量化与谱"], toolsNav: ["Tools", "工具"],
    shortNav: ["Short papers", "短论文"], notes: ["Notes", "随笔"], phase: ["Phase", "相位"],
    download: ["Download PDF", "下载 PDF"], source: ["GitHub Source", "GitHub 源码"],
    archive: ["LaTeX Source / Archive", "LaTeX 源码 / 源码包"],
    abstract: ["Abstract", "摘要"], results: ["Key results", "主要结论"],
    verification: ["What was checked", "核对了什么"], install: ["View tool tests ↓", "查看工具测试 ↓"],
    use: ["Results and limits", "结果与局限"],
    limits: [
      "Release checks compare PDF hashes, author names and page counts, and check whether the files can be rebuilt reproducibly. They do not repeat large training runs or verify mathematical proofs. Some checks need files outside the public archive.",
      "发布时核对 PDF 哈希、作者和页数，并检查能否重复构建出相同文件。核验不包括重跑大规模训练或验证数学证明。部分检查还需公开源码包以外的文件。"
    ]
  };

  // The inventory retains the manuscripts’ inline TeX and their local macros.
  function abstract() {
    const macros = {
      "\\Var": "\\operatorname{Var}", "\\norm": "\\lVert #1\\rVert",
      "\\E": "\\mathbb{E}", "\\sech": "\\operatorname{sech}",
      "\\ip": "\\langle #1,#2\\rangle", "\\eps": "\\varepsilon"
    };
    const body = $("#abstract");
    body.replaceChildren();
    read("abstract").split("$").forEach((part, i) => {
      if (!(i % 2)) {
        body.append(part.replaceAll("\\ ", " "));
        return;
      }
      const node = document.createElement("span");
      katex.render(part.replaceAll("%", "\\%"), node, { output: "mathml", macros, strict: false });
      node.querySelector("annotation")?.remove();
      body.append(node);
    });
  }

  function pdfLabel() {
    preview.textContent = viewer.hidden ? tr("View PDF", "预览 PDF") : tr("Hide PDF", "收起 PDF");
    preview.setAttribute("aria-expanded", String(!viewer.hidden));
  }
  preview.onclick = () => {
    viewer.hidden = !viewer.hidden;
    if (!viewer.hidden && !viewer.firstChild) {
      const frame = document.createElement("iframe");
      frame.src = "../" + paper.pdf;
      frame.title = paper.code + " · PDF";
      viewer.append(frame);
    }
    pdfLabel();
  };

  function render() {
    document.documentElement.lang = tr("en", "zh-CN");
    toggle.textContent = tr("中文", "EN");
    toggle.lang = tr("zh-CN", "en");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = tr(...labels[el.dataset.i18n]);
    });
    $(".brand").textContent = tr(author.name, "吴双");
    $("h1").textContent = read("title").replace(" — ", ": ");
    document.title = $("h1").textContent + " · " + author.name;
    $("meta[name=description]").content = $("#lead").textContent = read("summary");
    $("#index").textContent = [paper.code, tr(paper.pages, paper.pages.replace("pp.", "页")), paper.date].join(" · ");
    $("#byline").textContent = tr(author.en, author.zh);
    $("#caption").textContent = tr("Study", "图示") + " " + paper.code + " · " + read("short");
    abstract();
    $("#results").replaceChildren(...read("results").map(line => {
      const item = document.createElement("li");
      item.textContent = line;
      return item;
    }));
    $("#scope").textContent = read("check");
    if (engine) {
      $("#package").innerHTML = Release.engine(engine, zh, true);
      if (engine.mlx) {
        $('[data-i18n="install"]').textContent = tr("MLX tests and setup ↓", "MLX 测试与安装 ↓");
        $('[data-i18n="use"]').textContent = tr("Native 4-bit decoding and a separate quantize–dequantize (QDQ) test", "原生 4 位解码与独立的量化、反量化（QDQ）测试");
      } else if (engine.llm_3b_chart) {
        $('[data-i18n="install"]').textContent = tr("Qwen2.5 results and limits ↓", "Qwen2.5 测试结果与局限 ↓");
        $('[data-i18n="use"]').textContent = tr("Qwen2.5: 4-bit quantization tests", "Qwen2.5 的 4 位量化测试");
      }
    }
    for (const dir of [-1, 1]) {
      const other = series[(series.indexOf(paper) + dir + series.length) % series.length];
      const link = $(dir < 0 ? '[rel="prev"]' : '[rel="next"]');
      const marker = document.createElement("span");
      marker.className = "meta";
      marker.textContent = (dir < 0 ? tr("← Previous", "← 上一篇") : tr("Next →", "下一篇 →")) + " · " + other.code;
      link.replaceChildren(marker, read("short", other));
    }
    pdfLabel();
    document.dispatchEvent(new Event("languagechange"));
  }

  toggle.onclick = () => {
    zh = !zh;
    try { localStorage.setItem("language", tr("en", "zh")); } catch {}
    render();
  };
  render();
})();
