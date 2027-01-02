// Shared by the index, tool pages and companion papers. Only copies, never executes.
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
        <h3>${zh ? "安装全部 15 个 CPU 工具包" : "Install all 15 CPU packages"}</h3>
        <a class="external" href="${guide}">${zh ? "安装说明与校验值" : "Installation guide and checksums"}</a>
      </div>
      <p>${zh ? "已下载全部 wheel 文件时，请在存放这些文件的目录中运行以下命令：" : "If you have all the wheel files, run this command in their directory:"}</p>
      <div class="install-line"><code>${script}</code>${copy(script, zh ? "复制命令" : "Copy command")}</div>
      <div class="release-choice">${zh ? "发布后，可用发布版命令从 GitHub 下载并校验 wheel 文件。" : "After publication, use the release command to download and verify the wheels from GitHub."}
        ${copy(script + " -s -- --release", zh ? "复制发布版命令" : "Copy release command")}</div>`;
  }

  function m4Highlights(zh) {
    const tr = (en, cn) => zh ? cn : en;
    const rows = [
      [
        tr("W4A4 quantization and dequantization (QDQ, bw_precond Track E)", "W4A4 量化与反量化（QDQ，bw_precond Track E）"),
        tr("48 runs, 336 tasks (Qwen2.5-0.5B/3B, Llama-3.2-3B)", "48 次运行，336 项任务（Qwen2.5-0.5B/3B、Llama-3.2-3B）"),
        tr("Among 4-bit methods, bw_dkron had the lowest perplexity (PPL) in 10/12 comparisons and 0/6 divergent runs. On Qwen2.5-3B MXFP4, WikiText-2 (WT2) PPL was 9.07 vs 12.12 for QuaRot. On Llama-3.2-3B NVFP4, bw_dlr64 had the lowest WT2 PPL (8.51) and highest 5-task mean accuracy (59.92%).",
           "在 4 位方法中，bw_dkron 有 10/12 项困惑度（PPL）最低，发散次数为 0/6。Qwen2.5-3B MXFP4 上，WikiText-2（WT2）困惑度为 9.07，QuaRot 为 12.12。Llama-3.2-3B NVFP4 上，bw_dlr64 的 WT2 困惑度最低（8.51），5 项平均准确率最高（59.92%）。"),
        tr("All 42 quantized runs scored below BF16. Among quantized methods, cs_diag had the highest 5-task average on Qwen2.5-3B MXFP4/NVFP4 and Llama-3.2-3B MXFP4. On Qwen2.5-3B MXFP4, fisher_bw_shared, bw_shared_full and bw_dlr64 had high PPL and low accuracy.",
           "42 次量化测试的得分都低于 BF16。在量化组中，cs_diag 在 Qwen2.5-3B MXFP4/NVFP4 和 Llama-3.2-3B MXFP4 上的 5 项均分最高。Qwen2.5-3B MXFP4 上，fisher_bw_shared、bw_shared_full 和 bw_dlr64 的困惑度高、准确率低。")
      ],
      [
        tr("Calibration on held-out data (EntropyStabilityGateV2)", "用留出数据检查校准结果（EntropyStabilityGateV2）"),
        tr("38/38 unit tests passed. Tested at 16 sites in Qwen2.5-0.5B MXFP4.", "单元测试通过 38/38 项。在 Qwen2.5-0.5B MXFP4 中测试了 16 个位置。"),
        tr("In the bimodal MXFP4 test, the reported ratio fell from 5.617× to 1.000×. Against the identity transform, synthetic results were 31W/9T/0L (lower/equal/higher error). Across 16 model sites, mean activation MSE fell 35.04% (15W/1T/0L vs identity).",
           "双峰 MXFP4 测试中，报告的比值从 5.617× 降到 1.000×。与不做变换相比，合成数据上有 31 项改善、9 项持平、0 项变差。模型中 16 个位置的激活值均方误差平均下降 35.04%（15 项改善、1 项持平、0 项变差）。"),
        tr("Error exceeded Hadamard-32 (H32) on Layer 8 gate/up (+10.09%) and Layer 22 vo (+0.58%). The Layer 22 weight-only down_proj test also showed higher error (+10.02%). Use for offline diagnosis.",
           "第 8 层 gate/up（+10.09%）和第 22 层 vo（+0.58%）的误差高于 Hadamard-32（H32）。第 22 层仅量化权重的 down_proj 测试中，误差也增加了（+10.02%）。可用于离线诊断。")
      ],
      [
        tr("Training with non-normal polar updates (Fast-FlashSpecMuon, Project #3 v4)", "非正规矩阵极分解更新的训练测试（Fast-FlashSpecMuon，Project #3 v4）"),
        tr("44/44 MPS trials, 64.3M Transformer, 360 steps on WT103", "44/44 次 MPS 试验，64.3M Transformer，WT103 上训练 360 步"),
        tr("At d = 768, per-step speedups were 1.89× for rectangular matrices and 1.77× for square matrices. Throughput was highest among tested Muon variants at T = 512..4096 (+52.3%..+9.0%). At 6,543 tok/s, times to PPL 200 and PPL 170 were the shortest measured: 1,364.6 s and 1,802.9 s. Test PPL was 161.02.",
           "d = 768 时，矩形矩阵和方阵的单步加速比分别为 1.89× 和 1.77×。在所测 Muon 变体中，T = 512..4096 时吞吐量最高（+52.3%..+9.0%）。吞吐量为 6,543 tok/s，达到 PPL 200 和 PPL 170 分别用时 1,364.6 秒和 1,802.9 秒，均为本组最短。测试集 PPL 为 161.02。"),
        tr("Muon + QK-Norm had lower test PPL at step 360 (147.72) but lower throughput (4,808 tok/s). It took 1,921.7 s to reach PPL 170. Peak memory was 2.64 GB vs 2.43 GB for Fast-FlashSpecMuon.",
           "Muon + QK-Norm 在第 360 步的测试集 PPL 更低（147.72），吞吐量也更低（4,808 tok/s）。达到 PPL 170 用时 1,921.7 秒。峰值内存为 2.64 GB，Fast-FlashSpecMuon 为 2.43 GB。")
      ],
      [
        tr("Fast-weight stability (CayleyDeltaNet, Project #4)", "快权重稳定性测试（CayleyDeltaNet，Project #4）"),
        tr("80 MPS trials in 103h19m: 75 completed, 5 diverged as predicted.", "80 次 MPS 试验，共 103h19m。75 次完成，5 次如预测发生发散。"),
        tr("All 5/5 divergences occurred with unconstrained AsymRank1. CayleyDeltaNet had 0/16 failures. It scored higher than the stable baselines on MQAR1 (T=256: 98.6% / 17.4% exact match), MQAR100 (96.9% / 10.3% exact match), Z5 (49.8%..24.1%) and short S3 (38.3%/35.6%).",
           "5/5 次发散都出现在无约束的 AsymRank1 上。CayleyDeltaNet 失败 0/16 次，以下得分高于稳定运行的对照模型：MQAR1（T=256：98.6% / 精确匹配率 17.4%）、MQAR100（96.9% / 精确匹配率 10.3%）、Z5（49.8%..24.1%）和短序列 S3（38.3%/35.6%）。"),
        tr("Compared with CayleyDeltaNet, GatedDeltaNet had lower WT103 test PPL (352.20 vs 363.34) and higher scores on long Parity (T = 256/512: 92.6%/82.9% vs 87.5%/72.9%) and long S3 (34.4%/33.5% vs 32.8%/26.6%).",
           "与 CayleyDeltaNet 相比，GatedDeltaNet 的 WT103 测试集 PPL 更低（352.20 对 363.34），长序列 Parity（T = 256/512：92.6%/82.9% 对 87.5%/72.9%）和长序列 S3 得分更高（34.4%/33.5% 对 32.8%/26.6%）。")
      ]
    ];
    const cols = [
      tr("Apple M4 Pro test", "Apple M4 Pro 测试"),
      tr("Test size", "规模"),
      tr("Measured results", "实测结果"),
      tr("Limits and negative controls", "局限与负对照")
    ];
    return `<section class="track-e" aria-label="${tr("Apple M4 Pro benchmarks", "Apple M4 Pro 测试总览")}">
      <h4>${tr("Apple M4 Pro benchmarks (v4.0.0), separate from the CPU results", "Apple M4 Pro 测试（v4.0.0），与 CPU 结果分列")}</h4>
      <div class="tool-table-wrap" tabindex="0">
        <table style="white-space:normal;font-variant-numeric:tabular-nums">
          <caption>${tr("Four MPS / MLX / CPU tests, including negative controls and failed runs", "四组 MPS / MLX / CPU 测试，含负对照和失败记录")}</caption>
          <thead><tr>${cols.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead>
          <tbody>${rows.map(([name, scale, gain, neg]) =>
            `<tr><th scope="row">${escape(name)}</th><td>${escape(scale)}</td><td>${escape(gain)}</td><td>${escape(neg)}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </section>`;
  }

  function badge(e, zh) {
    if (e.badge_en) return `<span class="tier-label">${escape(zh ? e.badge_zh : e.badge_en)}</span>`;
    const short = ["", "Improvement on a tested task", "Research prototype", "Diagnostic tool"];
    return `<span class="tier-label" title="${escape(zh ? e.tier_zh : e.tier_en)}">Tier ${e.tier} · ${zh ? e.tier_zh : short[e.tier]}</span>`;
  }

  const engineFields = [
    ["replaces", "Comparison", "对照方法"],
    ["what_changed", "What changed", "改动"],
    ["tangible_gain", "Results", "实测结果"],
    ["gap", "Limitations", "局限"]
  ];

  function summary(e, zh, fields = engineFields, className = "engineering-summary") {
    return `<dl class="${className}">${fields.map(([key, en, cn, format = escape]) =>
      `<div><dt>${zh ? cn : en}</dt><dd>${format(e[key + (zh ? "_zh" : "_en")])}</dd></div>`).join("")}</dl>`;
  }

  function toolHead(item, zh, { href, mark, standalone } = {}) {
    const tag = standalone ? "h1" : "h3";
    const icon = mark ? `<img class="utility-mark" src="${escape(mark)}" width="20" height="20" alt=""> ` : "";
    const name = `${icon}${escape(item.package)}${href && item.mlx ? " + bw_mlx" : ""} <span>v${escape(item.version)}</span>`;
    return `<div class="engine-head">
      <div class="engine-name">
        <span class="meta">${item.id}</span>
        <${tag}>${href ? `<a href="${href}">${name}</a>` : name}</${tag}>
      </div>
      ${badge(item, zh)}
    </div>`;
  }

  function engineCard(e, zh) {
    const tr = (en, cn) => zh ? cn : en;
    const slug = e.id.toLowerCase();
    const href = `tools/${slug}.html`;
    // F01 leads with the hardware result; its per-format breakdown stays on the tool page.
    const fields = [
      ["replaces", "What it does", "做了什么"],
      ["what_changed", "Innovation", "核心创新"],
      ["tangible_gain", "Measured gain", "优化效果", value => escape(e.mlx ? value.split("\n", 1)[0] : value)]
    ];
    return `<article class="engine tool-card">
      ${toolHead(e, zh, { href })}
      ${summary(e, zh, fields, "paper-brief")}
      <div class="actions">
        <a class="tool-open" href="${href}">${tr("Details &amp; benchmarks →", "查看详情与实测 →")}</a>
        <a href="papers/${slug}.html">${tr("Paper", "论文")}</a>
        <a class="external" href="${escape(e.repo)}">${tr("GitHub Source", "GitHub 源码")}</a>
      </div>
    </article>`;
  }

  const flags = text => escape(text).replace(/--[a-z-]+/g, "<code>$&</code>");
  function utilityFields(u) {
    const coverage = ["coverage", "What it does", "做了什么"];
    const limits = ["limits", "Scope &amp; limits", "适用范围与局限", flags];
    return u.pdf ? [
      coverage,
      ["method", "Method", "方法"],
      ["results", "Test results", "测试结果"],
      ["controls", "Controls", "对照检验"],
      limits
    ] : [
      coverage,
      ["review", "MCP App", "MCP 应用"],
      ["interfaces", "Status bar", "状态栏"],
      ["setup", "Integration", "工具接入", flags],
      limits
    ];
  }

  function utilityLinks(u, zh, prefix = "") {
    const link = (url, label) => `<a class="external" href="${escape(url)}">${label}</a>`;
    return [
      u.release && link(u.release, (zh ? "下载 " : "GitHub Release ") + "v" + escape(u.version)),
      u.pdf && link(prefix + u.pdf, zh ? "论文 PDF" : "Paper PDF"),
      link(u.repo, zh ? "GitHub 源码" : "GitHub Source"),
      u.pr && link(u.pr, zh ? "上游仓库" : "Upstream Repo")
    ].filter(Boolean).join("");
  }

  function utilityCard(u, zh) {
    const href = `tools/${u.slug}.html`;
    return `<article class="engine tool-card utility-card" id="${u.slug}">
      ${toolHead(u, zh, { href })}
      <p class="utility-tagline">${escape(zh ? u.tagline_zh : u.tagline_en)}</p>
      ${summary(u, zh, utilityFields(u).slice(0, 3), "paper-brief")}
      <div class="actions">
        <a class="tool-open" href="${href}">${zh ? "演示与用法 →" : "Demo &amp; usage →"}</a>
        ${utilityLinks(u, zh)}
      </div>
    </article>`;
  }

  function trackE(e, zh, prefix) {
    const tr = (en, cn) => zh ? cn : en;
    const read = key => escape(e[key + (zh ? "_zh" : "_en")]);
    const path = prefix + e.llm_3b_chart;
    const tables = e.llm_table.map(({ size, format, rows }) => {
      const columns = [tr("Method", "方案"), tr("Avg ↑", "平均 ↑"), tr("Δ vs BF16 (pp)", "较 BF16 (百分点)"), "WT2 ↓", "PY ↓", tr("Cal (s)", "校准 (秒)")];
      const bf16Avg = Number(rows[0][1]);
      // BF16 is the uncompressed 16-bit reference ceiling. Mark the best 4-bit result per quality column.
      const best = [0, 1, 2].map(i => {
        const col = rows.slice(1).map(row => Number(row[i + 1]));
        return i === 0 ? Math.max(...col) : Math.min(...col);
      });
      const retiredNames = new Set(["bw_shared_full", "bw_dlr64", "fisher_bw_shared"]);
      const mainRows = rows.filter(([name]) => !retiredNames.has(name));
      const retiredRows = rows.filter(([name]) => retiredNames.has(name));
      const renderRow = ([name, ...scores]) => {
        const failed = size === "3B" && format === "MXFP4" && retiredNames.has(name);
        const isRetired = retiredNames.has(name);
        const avgNum = Number(scores[0]);
        const delta = name === "BF16"
          ? tr("Ref", "参照")
          : `${(avgNum - bf16Avg >= 0 ? "+" : "")}${(avgNum - bf16Avg).toFixed(2)}`;
        const avgWin = name !== "BF16" && avgNum === best[0];
        const wtWin = name !== "BF16" && Number(scores[1]) === best[1];
        const pyWin = name !== "BF16" && Number(scores[2]) === best[2];
        const rowClass = failed ? ' class="collapse"' : (name === "BF16" ? ' class="ref-row"' : (isRetired ? ' class="retired-row"' : ""));
        return `<tr${rowClass}><th scope="row">${escape(name)}</th><td${avgWin ? ' class="best"' : ""}>${escape(scores[0])}%</td><td${avgWin ? ' class="best"' : ""}>${delta}</td><td${wtWin ? ' class="best"' : ""}>${escape(scores[1])}</td><td${pyWin ? ' class="best"' : ""}>${escape(scores[2])}</td><td>${escape(scores[3])}</td></tr>`;
      };
      const divider = retiredRows.length
        ? `<tr class="table-divider"><th colspan="6" scope="colgroup">${tr(
            "Negative controls only: full and low-rank transforms with high condition numbers. Do not deploy these variants.",
            "仅作负对照：条件数较高的全矩阵和低秩变换。这些版本不用于部署。"
          )}</th></tr>`
        : "";
      const body = mainRows.map(renderRow).join("") + divider + retiredRows.map(renderRow).join("");
      return `<table><caption>Qwen2.5-${size} · ${format}</caption>
        <thead><tr>${columns.map(label => `<th scope="col">${label}</th>`).join("")}</tr></thead>
        <tbody>${body}</tbody></table>`;
    }).join("");
    const why4bit = `<div class="bf16-note">
      <p><strong>${tr("Why 4-bit when BF16 is highest?", "为什么表里 BF16 最高还要用 4 位？")}</strong> ${tr(
        "4-bit weights take less space. This replay measures the accuracy trade-off, not decoding speed. On 3B MXFP4, cs_diag reduced the gap to BF16 from QuaRot’s 4.77 percentage points to 1.51 points (68.3% smaller).",
        "4 位权重更省空间。这次回放测的是压缩后损失了多少准确率，不测生成速度。3B MXFP4 上，cs_diag 把与 BF16 的差距从 QuaRot 的 4.77 个百分点降到 1.51 个百分点，缩小 68.3%。"
      )}</p>
      <p class="pareto-line"><strong>${tr("Model size matters:", "换个模型大小再看：")}</strong> ${tr(
        "Uncompressed 0.5B scored 48.48% (WT2 13.08). The 4-bit 3B model with cs_diag scored 60.65% (12.17 points higher, WT2 9.12). With bw_dkron it scored 59.51% but had slightly better WT2 perplexity (9.07).",
        "未压缩的 0.5B 准确率为 48.48%（WT2 为 13.08）。压到 4 位的 3B 用 cs_diag 得到 60.65%（高 12.17 个百分点，WT2 为 9.12）；换用 bw_dkron，准确率为 59.51%，但 WT2 困惑度略好（9.07）。"
      )}</p>
    </div>`;
    return `<div class="track-e">
      <h4>${read("track_e_title")}</h4>
      ${why4bit}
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

  function mlxPanel(mlx, zh, prefix) {
    const tr = (en, cn) => zh ? cn : en;
    const path = prefix + mlx.chart;
    const nvPath = mlx.nvfp4_chart ? prefix + mlx.nvfp4_chart : "";
    const mxPath = mlx.mxfp4_chart ? prefix + mlx.mxfp4_chart : "";
    const repo = "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/engines/bw_mlx";
    const command = `python3 -m pip install https://raw.githubusercontent.com/yoyo-wu98/mathematical-monographs/main/wheels/bw_mlx-0.3.0-py3-none-any.whl
# Lowest 4-bit WT2 perplexity in this test: 1.74 GB NVFP4 (max κ = 1.0, 5.5 s):
python3 -m bw_mlx quantize --model ./local-qwen --mode nvfp4 --method nvfp4_e4m3_clip --out qwen_nvfp4
# Smallest 1.64 GB MXFP4 (Max κ = 1.0, 5.4 s):
python3 -m bw_mlx quantize --model ./local-qwen --mode mxfp4 --method mxfp4_e8m0_clip --out qwen_mxfp4
python3 -m bw_mlx generate --model qwen_nvfp4 --prompt "The river" --max-tokens 48`;
    const bf16Peak = Number(mlx.rows[0][3]);
    const bf16Tps = Number(mlx.rows[0][4]);
    const payoff = `<dl class="mlx-payoff">
      <div><dt>${tr("Peak memory saved (3B)", "节省峰值内存（3B）")}</dt><dd><b>67.7%–72.4%</b><span>6.19 GB (BF16) → 1.71–2.00 GB</span></dd></div>
      <div><dt>${tr("bw_mlx speed vs BF16", "bw_mlx 相对 BF16 的生成速度")}</dt><dd><b>1.41×–2.15×</b><span>18.27 → 25.67–39.30 tok/s</span></dd></div>
      <div><dt>${tr("Gap to BF16 closed (WT2 & Python)", "与 BF16 的困惑度差距缩小（WT2 和 Python）")}</dt><dd><b>28.3%–52.1%</b><span>WT2: NVFP4 50.1% · Affine ≈35% · MXFP4 28.3%</span></dd></div>
    </dl>`;
    const formatNote = `<div class="bf16-note">
      <p><strong>${tr("Compare within each format:", "在同一种格式内比较：")}</strong> ${tr(
        "NVFP4, Affine and MXFP4 are ways to store weights. Within each format, the highlighted bw_mlx method had lower WT2 and Python perplexity than both MLX default and SmoothQuant, but generated fewer tokens per second than the default. Lower WT2 and Python scores mean better prediction.",
        "NVFP4、Affine 和 MXFP4 是存储权重的三种格式。每种格式下，高亮标注的 bw_mlx 方法在文本和代码上的困惑度都低于 MLX 默认打包和 SmoothQuant，但每秒生成的词元少于默认打包。WT2 和 Python 两列越低越好。"
      )}</p>
    </div>`;
    const labels = [tr("Format", "存储格式"), tr("Method", "方法"),
      tr("Peak GB ↓", "峰值 GB ↓"), tr("BF16 / peak", "BF16 峰值比"), "tok/s ↑", tr("vs BF16 speed", "相对 BF16 速度"),
      "WT2 ↓", "Python ↓"];
    const fmtLabel = (format, method) => {
      if (method === "ref") return `<span class="origin-tag origin-ref">${tr("Uncompressed", "未压缩")}</span>`;
      if (method === "default") return `mlx_default <span class="origin-tag origin-apple">${tr("MLX default", "MLX 默认")}</span>`;
      if (method === "sq_weight") return `SmoothQuant <span class="origin-tag origin-apple">${tr("Baseline", "经典基线")}</span>`;
      if (method === "nvfp4_e4m3_clip") return `nvfp4_e4m3_clip <span class="origin-tag origin-ours">bw_mlx v0.3</span>`;
      if (method === "mxfp4_e8m0_clip") return `mxfp4_e8m0_clip <span class="origin-tag origin-ours">bw_mlx v0.2</span>`;
      if (method === "bw_fold" && format === "Affine") return `bw_fold <span class="origin-tag origin-ours">bw_mlx</span>`;
      return `bw_fold <span class="origin-tag origin-muted">bw_mlx v0.1</span>`;
    };
    const isWinner = (format, method) =>
      method === "nvfp4_e4m3_clip" || method === "mxfp4_e8m0_clip" || (format === "Affine" && method === "bw_fold");
    let prevFmt = "";
    const body = mlx.rows.map(([format, method, _disk, peak, tps, _build, wt2, py]) => {
      const isRef = format === "BF16";
      const win = isWinner(format, method);
      const groupStart = prevFmt && prevFmt !== format;
      prevFmt = format;
      const ramX = isRef ? tr("Ref", "参照") : `${(bf16Peak / Number(peak)).toFixed(2)}×`;
      const spdX = isRef ? tr("Ref", "参照") : `${(Number(tps) / bf16Tps).toFixed(2)}×`;
      const cls = [isRef ? "ref-row" : "", win ? "ours-win-row" : "", groupStart ? "fmt-sep" : ""].filter(Boolean).join(" ");
      return `<tr${cls ? ` class="${cls}"` : ""}>
        <th scope="row">${escape(format)}</th>
        <td>${fmtLabel(format, method)}</td>
        <td class="numeric">${escape(peak)}</td>
        <td class="numeric${!isRef ? ' best-soft' : ''}">${ramX}</td>
        <td class="numeric">${escape(tps)}</td>
        <td class="numeric${!isRef ? ' best-soft' : ''}">${spdX}</td>
        <td class="numeric${win ? ' best' : ''}">${escape(wt2)}</td>
        <td class="numeric${win ? ' best' : ''}">${escape(py)}</td>
      </tr>`;
    }).join("");
    const nvfp4Block = nvPath ? `<div class="bf16-note">
      <p><strong>${tr("NVFP4: recovering weights rounded to zero (bw_mlx v0.3.0)", "NVFP4：找回被舍入成零的权重（bw_mlx v0.3.0）")}</strong> ${tr(
        "In MLX 0.32.1, over 95% of Qwen2.5’s 16-weight blocks used the smallest E4M3 scale codes (1 to 7). On 3B, 3.63% of blocks became all zeros (7.39% in up_proj). Choosing a scale for each block restored 6.67M of 6.99M affected blocks (95.4%). The 1.74 GB NVFP4 model had lower WT2 perplexity than 1.93 GB Affine (14.71 vs 15.06). On 0.5B, WT2 fell from 30.13 to 26.26 and Python from 4.12 to 3.60, closing 50.4% and 52.3% of the respective gaps to BF16. Both sizes improved on 8/8 windows with 0/8 reversals.",
        "MLX 0.32.1 把 Qwen2.5 的权重按 16 个一组存储，超过 95% 的组只能用最小的几档 E4M3 刻度（1 至 7）。3B 模型有 3.63% 的组全变成零，up_proj 层达到 7.39%。逐组选刻度后，699 万组中有 667 万组变为非零（95.4%）。1.74 GB 的 NVFP4 在 WT2 上的困惑度低于 1.93 GB 的 Affine（14.71 对 15.06）。0.5B 的 WT2 从 30.13 降到 26.26，Python 从 4.12 降到 3.60，与 BF16 的差距分别缩小 50.4% 和 52.3%。两个规模均为 8/8 个窗口改善，0/8 次反转。"
      )}</p>
    </div>
    <a class="chart-link" href="${nvPath}" target="_blank" rel="noopener">
      <img src="${nvPath}" width="1240" height="880" loading="lazy" alt="${tr("NVFP4 FP8 E4M3 discrete scale optimization on Qwen2.5 0.5B and 3B", "Qwen2.5 0.5B 与 3B 上的 NVFP4 离散 E4M3 缩放优化消融图")}">
    </a>` : "";
    const mxfp4Block = mxPath ? `<div class="bf16-note">
      <p><strong>${tr("MXFP4: avoiding clipped weights (bw_mlx v0.2.0)", "MXFP4：减少权重截断（bw_mlx v0.2.0）")}</strong> ${tr(
        "Limiting the scale change (κ ≤ 4) cut 3B sq_fold perplexity on WT2 from 16,021.96 to 42.46. MLX rounds scales to the nearest power of two, clipping weights in 24.4% of blocks. Choosing an E8M0 scale for each group of 32 weights brought 3B WT2 down to 16.10. On 0.5B, WT2 fell from 36.32 to 31.26 and Python from 5.09 to 4.39, closing 36.5% and 35.6% of the gaps to BF16. Leaving out one window at a time reversed the result in 0/8 tests.",
        "限制缩放幅度（κ ≤ 4）后，3B 的 sq_fold 在 WT2 上的困惑度从 16,021.96 降到 42.46。MLX 默认把刻度取到最接近的 2 的幂，导致 24.4% 的组出现截断。改为每 32 个权重单独选 E8M0 刻度，3B 的 WT2 降至 16.10。0.5B 的 WT2 从 36.32 降到 31.26，Python 从 5.09 降到 4.39，与 BF16 的差距分别缩小 36.5% 和 35.6%。每次去掉一个窗口重测，0/8 次反转。"
      )}</p>
    </div>
    <a class="chart-link" href="${mxPath}" target="_blank" rel="noopener">
      <img src="${mxPath}" width="1240" height="1060" loading="lazy" alt="${tr("MXFP4 bounded scaling and E8M0 exponent optimization on Qwen2.5 0.5B and 3B", "Qwen2.5 0.5B 与 3B 上的 MXFP4 缩放限制与 E8M0 指数选择消融图")}">
    </a>` : "";
    return `<section class="track-e" id="mlx-benchmark">
      <h4>${tr("Native Apple Silicon MLX 4-Bit Hardware Benchmark", "Apple 芯片原生 MLX 4 位硬件实测")} (bw_mlx v0.3.0 · M4 Pro Metal)</h4>
      ${payoff}
      ${formatNote}
      <div class="tool-table-wrap" tabindex="0">
        <table style="white-space:normal;font-variant-numeric:tabular-nums">
          <caption>Qwen2.5-3B · ${tr("MLX default, SmoothQuant and bw_mlx vs uncompressed BF16", "MLX 默认打包、SmoothQuant、bw_mlx 与未压缩 BF16 对照")}</caption>
          <thead><tr>${labels.map((v,i) => `<th scope="col" style="padding-inline:4px" class="${i>1?'numeric':''}">${v}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      ${nvfp4Block}
      ${mxfp4Block}
      <a class="chart-link" href="${path}" target="_blank" rel="noopener">
        <img src="${path}" width="1470" height="1150" loading="lazy" alt="${tr("Qwen2.5 3B and 0.5B: BF16 vs native MLX 4-bit overview", "Qwen2.5 两种规模：BF16 与原生 MLX 4 位总览对比")}">
      </a>
      <p class="track-key">${tr("Peak memory is measured during generation. Weight files: BF16 6.17 GB, MXFP4 1.64 GB, NVFP4 1.74 GB, Affine 1.93 GB. Each domain used 2,040 targets. The table uses 18.27 tokens/s as the BF16 reference. Separate paired runs used their own BF16 speeds: NVFP4 v0.3 went from 15.41 to 25.67 tokens/s (1.67×); MXFP4 v0.2 went from 15.32 to 29.06 (1.90×).", "峰值内存取自生成阶段。权重文件大小：BF16 6.17 GB、MXFP4 1.64 GB、NVFP4 1.74 GB、Affine 1.93 GB。每类文本各测 2,040 个词元。上表以 BF16 每秒 18.27 个词元为参照。另两次配对测试各用同批次的 BF16 作参照：NVFP4 v0.3 从每秒 15.41 个升到 25.67 个（1.67 倍），MXFP4 v0.2 从 15.32 个升到 29.06 个（1.90 倍）。")}</p>
      <div class="actions"><a class="external" href="${repo}">GitHub · bw_mlx v0.3.0</a></div>
      <p class="track-key">${tr("Apple Silicon · Python 3.11+. Replace ./local-qwen with a local Qwen2.5 checkpoint. No weights included.", "Apple 芯片 · Python 3.11 及以上。请将 ./local-qwen 替换为本地 Qwen2.5 模型目录。安装包不含权重。")}</p>
      <div class="tool-example">${copy(command, tr("Copy commands", "复制命令"))}
        <pre style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${escape(command)}</code></pre>
      </div>
    </section>`;
  }

  function benchmark(e, zh, prefix) {
    const tr = (en, cn) => zh ? cn : en;
    const table = e.benchmark_table;
    const columns = tr(table.columns_en, table.columns_zh);
    const path = prefix + e.chart_site_path;
    const alt = e.id + " · " + tr(e.short + " benchmark", e.short_zh + "实测对照图");
    const caption = e.id + " · " + tr("Evaluation table", "实测对照表");
    // A09 reports intervals only for Study B. Keep missing entries distinct from zero.
    const missing = "Not reported";
    const cell = value => escape(value === missing ? tr("Not reported", "未报告") : value);
    const numeric = columns.map((_, i) => table.rows.every(row => row[i] === missing || /^(?:[+-]?\d|\[)/.test(row[i])));
    const align = i => numeric[i] ? ' class="numeric"' : "";
    const rows = table.rows.map(([key, ...values]) =>
      `<tr><th scope="row">${cell(key)}</th>${values.map((v, i) =>
        `<td${align(i + 1)}>${cell(v)}</td>`).join("")}</tr>`).join("");

    return `<div class="tool-benchmark">
      ${e.mlx ? mlxPanel(e.mlx, zh, prefix) : ""}
      ${e.llm_3b_chart ? trackE(e, zh, prefix) + `<h4 class="cpu-title">${tr(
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

  function visuals(item, zh) {
    if (item.no_visuals) return "";
    const slug = item.slug || item.id.toLowerCase();
    const base = `assets/tools/${slug}`;
    const tr = (en, cn) => zh ? cn : en;
    const figure = (src, width, height, caption, arch = false) => {
      const path = escape("../" + src);
      return `<figure${arch ? ' class="tool-arch-fig"' : ""}>
        <figcaption>${caption}</figcaption>
        <a class="chart-link" href="${path}" target="_blank" rel="noopener">
          <img src="${path}" width="${width}" height="${height}"${arch ? "" : ' loading="lazy"'}
            alt="${escape(item.package)} · ${caption}">
        </a>
      </figure>`;
    };
    const usage = tr("03 / Usage Walkthrough", "03 / 使用流程演示");
    return `<section class="tool-visuals">
      <h2>${tr("Principle, Architecture &amp; Usage", "原理演示 · 架构流程 · 使用演示")}</h2>
      ${figure(base + "_arch.svg", 960, 360, tr("01 / Architecture &amp; Flowchart", "01 / 架构与流程图"), true)}
      <div class="tool-gif-grid">
        ${figure(base + "_principle.gif", 840, 460, tr("02 / Principle Animation", "02 / 核心原理演示"))}
        ${item.demo ? figure(item.demo, 1200, 865, usage) : figure(base + "_usage.gif", 840, 440, usage)}
      </div>
      ${item.demo ? `<p class="meta">${tr("Demo with fake data · no real files touched", "模拟数据演示 · 不碰真实文件")}</p>` : ""}
    </section>`;
  }

  function engine(e, zh, mode = "home") {
    const onPaper = mode === true || mode === "paper";
    const subpage = onPaper || mode === "tool";
    const prefix = subpage ? "../" : "";
    const tr = (en, cn) => zh ? cn : en;
    const slug = e.id.toLowerCase();
    const results = benchmark(e, zh, prefix);
    const quickstart = tr("Python quickstart", "Python 快速上手");
    const example = `<div class="tool-example">
      ${copy(e.quickstart_py, tr("Copy Python", "复制 Python"))}
      <pre><code>${escape(e.quickstart_py)}</code></pre>
    </div>`;

    return `<article class="engine" aria-label="${escape(tr(e.title, e.title_zh))}">
      ${toolHead(e, zh, { standalone: mode === "tool" })}
      ${mode === "tool" ? visuals(e, zh) : ""}
      ${summary(e, zh)}
      ${subpage ? results : `
        <details class="tool-bench-details" id="bench-${slug}"${e.id === "F01" ? " open" : ""}>
          <summary>${e.llm_3b_chart ? tr("Qwen2.5 · 3B and 0.5B results", "Qwen2.5 · 3B 与 0.5B 整模测试") : tr("Benchmark chart and data", "测试图表与数据")}</summary>
          ${results}
        </details>`}
      <div class="actions">
        ${copy("pip install " + e.release_download_url, tr("Copy pip install", "复制 pip install"))}
        <a class="external" href="${e.release_download_url}">Wheel (.whl)</a>
        ${onPaper ? "" : `<a href="${prefix}papers/${slug}.html">${tr("Paper", "论文")}</a>`}
        <a class="external" href="${e.showcase_repo_url}">${tr("View example", "查看示例")}</a>
        <a class="external" href="${e.repo}">${tr("GitHub Source", "GitHub 源码")}</a>
      </div>
      ${subpage ? `<h4 class="quickstart-title">${quickstart}</h4>${example}` :
        `<details id="python-${slug}"><summary>${quickstart}</summary>${example}</details>`}
      <details id="api-${slug}">
        <summary>${tr("Public API", "公开 API")} (${e.public_api.length}) · SHA-256</summary>
        <p class="symbols">${e.public_api.map(name => `<code>${escape(name)}</code>`).join(" · ")}</p>
        <p class="usage">${escape(tr(e.check, e.check_zh))}</p>
        <code class="digest">${e.wheel_sha256}</code>
      </details>
    </article>`;
  }

  function utility(u, zh, subpage = false) {
    const prefix = subpage ? "../" : "";
    const tr = (en, cn) => zh ? cn : en;
    const captions = [
      tr("01 / File Tree View", "01 / 文件树明细"),
      tr("02 / Light Theme", "02 / 浅色界面"),
      tr("03 / Session & Draft Review", "03 / 历史对话与草稿筛选")
    ];
    const figure = (src, caption, width = 1200, height = 865) => {
      const path = escape(prefix + src);
      return `<figure>
        <a class="chart-link" href="${path}" target="_blank" rel="noopener">
          <img src="${path}" width="${width}" height="${height}" loading="lazy" alt="${escape(caption)}">
        </a>
        <figcaption>${flags(caption)}</figcaption>
      </figure>`;
    };
    const gallery = (id, title, figures) => figures?.length ? `<details class="tool-bench-details" id="${id}-${u.slug}" open>
        <summary>${title}</summary>
        <div class="prune-gallery">${figures.join("")}</div>
      </details>` : "";
    return `<article class="engine utility-entry" id="${u.slug}" aria-label="${escape(tr(u.title_en, u.title_zh))}">
      ${toolHead(u, zh, { mark: u.mark && prefix + u.mark, standalone: subpage })}
      <p class="utility-tagline">${escape(tr(u.tagline_en, u.tagline_zh))}</p>
      ${subpage ? visuals(u, zh) : ""}
      ${summary(u, zh, utilityFields(u))}
      ${subpage ? gallery("demos", tr("Feature demos", "功能演示"),
        u.demos?.map(d => figure(d.src, tr(d.caption_en, d.caption_zh), d.width, d.height))) : ""}
      ${gallery("bench", tr("Screenshots", "界面预览"),
        u.previews?.map((src, i) => figure(src, captions[i])))}
      <div class="actions">
        ${utilityLinks(u, zh, prefix)}
      </div>
      <h4 class="quickstart-title" id="cli-${u.slug}">${tr("Quickstart", "快速上手")}</h4>
      <div class="tool-example">
        ${copy(u.quickstart, tr("Copy commands", "复制命令"))}
        <pre><code>${escape(u.quickstart)}</code></pre>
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
  window.Release = { engine, engineCard, utility, utilityCard, installer, badge, m4Highlights };
})();
