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

  function badge(e, zh) {
    const short = ["", "Practical Gain", "Conditional Prototype", "Diagnostic / Pitfall Audit"];
    return `<span class="tier-label" title="${escape(zh ? e.tier_zh : e.tier_en)}">Tier ${e.tier} · ${zh ? e.tier_zh : short[e.tier]}</span>`;
  }

  function summary(e, zh) {
    const fields = [
      ["replaces", "Targets", "对标现有工具"],
      ["what_changed", "What changed", "具体改了什么"],
      ["tangible_gain", "Real effect", "实测体感变化"],
      ["gap", "Current gap", "当前短板与边界"]
    ];
    return `<dl class="engineering-summary">${fields.map(([key, en, cn]) =>
      `<div><dt>${zh ? cn : en}</dt><dd>${escape(e[key + (zh ? "_zh" : "_en")])}</dd></div>`).join("")}</dl>`;
  }

  function trackE(e, zh, onPaper) {
    const tr = (en, cn) => zh ? cn : en;
    const read = key => escape(e[key + (zh ? "_zh" : "_en")]);
    const path = (onPaper ? "../" : "") + e.llm_3b_chart;
    const tables = e.llm_table.map(({ size, format, rows }) => {
      const columns = [tr("Method", "方案"), tr("Avg ↑", "平均 ↑"), "WT2 ↓", "PY ↓", tr("Cal (s)", "校准 (秒)")];
      // BF16 is the reference. Mark the best displayed 4-bit result per quality column.
      const best = [0, 1, 2].map(i => {
        const col = rows.slice(1).map(row => Number(row[i + 1]));
        return i === 0 ? Math.max(...col) : Math.min(...col);
      });
      const body = rows.map(([name, ...scores]) => {
        const failed = size === "3B" && format === "MXFP4" &&
          ["bw_shared_full", "bw_dlr64", "fisher_bw_shared"].includes(name);
        const cells = scores.map((score, i) => {
          const win = name !== "BF16" && Number(score) === best[i];
          return `<td${win ? ' class="best"' : ""}>${escape(score)}${i === 0 ? "%" : ""}</td>`;
        }).join("");
        return `<tr${failed ? ' class="collapse"' : ""}><th scope="row">${escape(name)}</th>${cells}</tr>`;
      }).join("");
      return `<table><caption>Qwen2.5-${size} · ${format}</caption>
        <thead><tr>${columns.map(label => `<th scope="col">${label}</th>`).join("")}</tr></thead>
        <tbody>${body}</tbody></table>`;
    }).join("");
    return `<div class="track-e">
      <h4 lang="en">${escape(e.track_e_title_en)}</h4>
      ${zh ? `<p class="track-subtitle">${read("track_e_title")}</p>` : ""}
      <a class="chart-link" href="${path}" target="_blank" rel="noopener" title="${tr("Open full-size chart", "查看原图")}">
        <img src="${path}" width="960" height="440" alt="${tr("Qwen2.5 3B and 0.5B: MXFP4 and NVFP4 accuracy and perplexity", "Qwen2.5 两种规模的 MXFP4 与 NVFP4 准确率和困惑度")}">
      </a>
      <p class="track-reading">${read("reading")}</p>
      <p class="track-key">${read("protocol")}</p>
      <div class="track-tables">${tables}</div>
      <p class="track-failure">${read("failure")}</p>
      <p class="track-key">${read("timing")}</p>
      <p class="track-key">Track E · ${escape(e.track_e_source)} &nbsp; / &nbsp; Track D · ${escape(e.track_d_source)}</p>
    </div>`;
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
      ${e.llm_3b_chart ? trackE(e, zh, onPaper) + `<h4 class="cpu-title">${tr(
        "Locked CPU monograph Table 1 · Gaussian rounding error only",
        "锁定的 CPU 专著表 1 · 仅核验高斯数据的舍入误差")}</h4>` : ""}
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
        ${badge(e, zh)}
      </div>
      ${summary(e, zh)}
      ${onPaper ? results : `
        <details class="tool-bench-details" id="bench-${slug}"${e.id === "F01" ? " open" : ""}>
          <summary>${e.llm_3b_chart ? tr("Qwen2.5 · 3B and 0.5B results", "Qwen2.5 · 3B 与 0.5B 整模实测") : tr("Visual benchmark & evaluation table", "实测图表与评估数据")}</summary>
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
  window.Release = { engine, installer, badge };
})();
