(() => {
  const { engines, utilities, author } = window.SITE_DATA;
  const key = document.body.dataset.tool;
  const engine = engines.find(e => e.id === key);
  const item = engine || utilities.find(u => u.slug === key);
  const tools = [...engines, ...utilities];
  const index = tools.indexOf(item);
  const content = document.getElementById("tool");
  const toggle = document.getElementById("lang-toggle");
  const labels = {
    allTools: ["All Tools", "全部工具"], back: ["← All Tools", "← 返回全部工具"],
    papers: ["Papers", "论文"], frontierNav: ["Frontier", "前沿"], notes: ["Notes", "随笔"]
  };

  let zh = false;
  try { zh = localStorage.getItem("language") === "zh"; } catch {}
  const tr = (en, cn) => zh ? cn : en;

  function neighbor(direction, offset, label) {
    const other = tools[(index + offset + tools.length) % tools.length];
    const link = document.querySelector(`footer [rel="${direction}"]`);
    link.href = (other.slug || other.id.toLowerCase()) + ".html";
    const marker = document.createElement("span");
    marker.className = "meta";
    marker.textContent = label + " · " + other.id;
    link.replaceChildren(marker, other.package);
  }

  function render() {
    document.documentElement.lang = tr("en", "zh-CN");
    toggle.lang = tr("zh-CN", "en");
    toggle.textContent = tr("中文", "EN");
    const name = tr(author.name, "吴双");
    document.querySelector(".brand").textContent = name;
    document.title = tr(item.title || item.title_en, item.title_zh) + " · " + name;
    document.querySelector("meta[name=description]").content = tr(item.tagline_en, item.tagline_zh);
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = tr(...labels[el.dataset.i18n]);
    });

    const states = new Map([...content.querySelectorAll("details")].map(el => [el.id, el.open]));
    content.innerHTML = engine ? Release.engine(item, zh, "tool") : Release.utility(item, zh, true);
    content.querySelectorAll("details").forEach(el => {
      if (states.has(el.id)) el.open = states.get(el.id);
    });
    neighbor("prev", -1, tr("← Previous", "← 上一个"));
    neighbor("next", 1, tr("Next →", "下一个 →"));
    document.dispatchEvent(new Event("languagechange"));
  }

  toggle.onclick = () => {
    zh = !zh;
    try { localStorage.setItem("language", tr("en", "zh")); } catch {}
    render();
  };
  render();
})();
