// Shared by the index and the eleven companion pages. Only copies, never executes.
(() => {
  const script = "curl -fsSL https://raw.githubusercontent.com/yoyo-wu98/mathematical-monographs/main/wheels/install_all.sh | bash";
  const guide = "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/wheels/README.md";
  const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const copy = (command, label) =>
    `<button class="copy-command" data-copy="${escape(command)}" aria-live="polite">${label}</button>`;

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

  function benchmark(e, zh, onPaper) {
    const tr = (en, cn) => zh ? cn : en;
    const table = e.benchmark_table;
    const columns = tr(table.columns_en, table.columns_zh);
    const path = (onPaper ? "../" : "") + e.chart_site_path;
    const alt = e.id + " · " + tr(e.short + " benchmark", e.short_zh + "实测对照图");
    const caption = e.id + " · " + tr("Evaluation table", "实测对照表");
    // A09 reports intervals only for Study B. Keep missing entries distinct from zero.
    const missing = "\u2014";
    const cell = value => escape(value === missing ? tr("Not reported", "未报告") : value);
    const numeric = columns.map((_, i) => table.rows.every(row => row[i] === missing || /^(?:[+-]?\d|\[)/.test(row[i])));
    const align = i => numeric[i] ? ' class="numeric"' : "";
    const rows = table.rows.map(([key, ...values]) =>
      `<tr><th scope="row">${cell(key)}</th>${values.map((v, i) =>
        `<td${align(i + 1)}>${cell(v)}</td>`).join("")}</tr>`).join("");

    return `<div class="tool-benchmark">
      <a class="chart-link" href="${path}" target="_blank" rel="noopener"
         title="${tr("Open full-size chart", "查看原图")}">
        <img src="${path}" width="960" height="400" loading="lazy" alt="${escape(alt)}">
      </a>
      <div class="tool-table-wrap" role="region" aria-label="${caption}" tabindex="0">
        <table>
          <caption>${caption}</caption>
          <thead><tr>${columns.map((col, i) => `<th scope="col"${align(i)}>${escape(col)}</th>`).join("")}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="tool-verification"><strong>${tr("Verification", "核验")}</strong> ${escape(tr(e.verification_summary_en, e.verification_summary_zh))}</p>
      <p class="tool-boundary"><strong>${tr("Scope & limits", "适用范围与局限")}</strong> ${escape(tr(e.boundaries_en, e.boundaries_zh))}</p>
    </div>`;
  }

  function engine(e, zh, onPaper = false) {
    const tr = (en, cn) => zh ? cn : en;
    const slug = e.id.toLowerCase();
    const cases = tr(e.use_cases_en, e.use_cases_zh).map(escape);
    const usage = onPaper
      ? `<ul>${cases.map(line => `<li>${line}</li>`).join("")}</ul>`
      : `<p>${cases.join(tr(" ", ""))}</p>`;
    const metrics = e.headline_metrics.map(m => `<div>
      <dt>${escape(tr(m.label_en, m.label_zh))}</dt>
      <dd>${escape(m.value)}</dd>
      <dd class="metric-context">${escape(tr(m.context_en, m.context_zh))}</dd>
    </div>`).join("");
    const results = benchmark(e, zh, onPaper);
    const quickstart = tr("Python quickstart", "Python 快速上手");
    const example = `<div class="tool-example">
      ${copy(e.quickstart_py, tr("Copy Python", "复制 Python"))}
      <pre><code>${escape(e.quickstart_py)}</code></pre>
    </div>`;

    return `<article class="engine" aria-label="${escape(tr(e.title, e.title_zh))}">
      <div class="engine-head">
        <div class="engine-name">
          <span class="meta">${e.id}</span>
          <h3>${e.package} <span>v${e.version}</span></h3>
        </div>
        <div class="engine-purpose">
          <h4>${tr(onPaper ? "What it does" : "What it solves", "核心用途")}</h4>
          <p class="tool-tagline">${escape(tr(e.tagline_en, e.tagline_zh))}</p>
          ${usage}
        </div>
      </div>
      <div class="tool-measures">
        <h4>${tr("Verified metrics", "实测核心指标")}</h4>
        <dl class="tool-metrics">${metrics}</dl>
      </div>
      ${onPaper ? results : `
        <p class="tool-limit"><strong>${tr("Scope", "适用边界")}</strong> ${escape(tr(e.limit_en, e.limit_zh))}</p>
        <details class="tool-bench-details" id="bench-${slug}"${e.id === "F01" || e.id === "A01" ? " open" : ""}>
          <summary>${tr("Visual benchmark & evaluation table", "实测图表与评估数据")}</summary>
          ${results}
        </details>`}
      <div class="actions">
        ${copy("pip install " + e.release_download_url, tr("Copy pip install", "复制 pip install"))}
        <a class="external" href="${e.release_download_url}">Wheel (.whl)</a>
        ${onPaper ? "" : `<a href="papers/${slug}.html">${tr("Paper", "论文")}</a>`}
        <a class="external" href="${e.showcase_repo_url}">${tr("Visual Showcase", "可视化展示")}</a>
        <a class="external" href="${e.repo}">${tr("GitHub Source", "GitHub 源码")}</a>
      </div>
      ${onPaper ? `<h4 class="quickstart-title">${quickstart}</h4>${example}` :
        `<details id="python-${slug}"><summary>${quickstart}</summary>${example}</details>`}
      <details id="api-${slug}">
        <summary>${tr("Public API", "公开 API")} (${e.public_api.length}) · SHA-256</summary>
        <p class="symbols">${e.public_api.map(name => `<code>${escape(name)}</code>`).join(" · ")}</p>
        <p class="usage">${escape(tr(e.check, e.check_zh))}</p>
        <code class="digest">${e.wheel_sha256}</code>
      </details>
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
