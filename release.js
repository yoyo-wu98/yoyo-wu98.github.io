// Shared by the index and the eleven companion pages. Only copies, never executes.
(() => {
  const script = "curl -fsSL https://raw.githubusercontent.com/yoyo-wu98/mathematical-monographs/main/wheels/install_all.sh | bash";
  const guide = "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/wheels/README.md";
  const copy = (command, label) =>
    `<button class="copy-command" data-copy="${command}" aria-live="polite">${label}</button>`;

  function installer(zh) {
    // The pinned installer resolves local files from the working directory when piped.
    return `<div class="install-head">
        <h3>${zh ? "安装全部 11 个引擎" : "Install All 11 Engines"}</h3>
        <a class="external" href="${guide}">${zh ? "安装说明与校验值" : "Wheel guide & hashes"}</a>
      </div>
      <p>${zh ? "已下载全部 wheel 时，在存放这些文件的目录中运行：" : "With all wheels downloaded, run in the directory containing them:"}</p>
      <div class="install-line"><code>${script}</code>${copy(script, zh ? "复制命令" : "Copy command")}</div>
      <div class="release-choice">${zh ? "没有本地文件？发布后可从 GitHub 下载并校验。" : "No local files? Fetch and verify the wheels once the release is published."}
        ${copy(script + " -s -- --release", zh ? "复制发布版命令" : "Copy release command")}</div>`;
  }

  function engine(e, zh, onPaper = false) {
    const tr = (en, cn) => zh ? cn : en;
    const command = "pip install " + e.release_download_url;
    const symbols = list => list.map(name => `<code>${name}</code>`).join(" · ");
    const paper = "papers/" + e.id.toLowerCase() + ".html";
    return `<article class="engine" aria-label="${tr(e.title, e.title_zh)}">
      <div class="engine-name">
        <span class="meta">${e.id}</span>
        <h3>${e.package} <span>v${e.version}</span></h3>
      </div>
      <div class="engine-body">
        <p>${tr(e.summary, e.summary_zh)}</p>
        <p class="symbols">${symbols(e.public_api.slice(0, 3))}</p>
        <div class="actions">
          ${copy(command, tr("Copy pip install", "复制 pip install"))}
          <a class="external" href="${e.release_download_url}">Wheel (.whl)</a>
          ${onPaper ? "" : `<a href="${paper}">${tr("Paper", "论文")}</a>`}
          <a class="external" href="${e.repo}">${tr("GitHub Source", "GitHub 源码")}</a>
        </div>
        <details ${onPaper ? "open" : ""}>
          <summary>${tr("Python quickstart", "Python 快速上手")}</summary>
          <p class="usage">${tr(e.abstract, e.abstract_zh)}</p>
          <pre><code>${e.quickstart}</code></pre>
        </details>
        <details>
          <summary>${tr("Public API", "公开 API")} (${e.public_api.length}) · SHA-256</summary>
          <p class="symbols">${symbols(e.public_api)}</p>
          <p class="usage">${tr(e.check, e.check_zh)}</p>
          <code class="digest">${e.wheel_sha256}</code>
        </details>
      </div>
    </article>`;
  }

  const timers = new WeakMap();
  document.addEventListener("click", async event => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const text = button.dataset.copy;
    const zh = document.documentElement.lang === "zh-CN";
    button.dataset.label ||= button.textContent;
    clearTimeout(timers.get(button));
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      field.style.position = "fixed";
      field.style.top = "0";
      field.readOnly = true;
      document.body.append(field);
      field.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      field.remove();
      button.focus({preventScroll: true});
      if (!ok) {
        window.prompt(zh ? "手动复制命令" : "Copy this command", text);
        return;
      }
    }
    button.textContent = zh ? "已复制" : "Copied";
    timers.set(button, setTimeout(() => { button.textContent = button.dataset.label; }, 1800));
  });
  window.Release = { engine, installer };
})();
