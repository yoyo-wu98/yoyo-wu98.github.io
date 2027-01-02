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
        <h3>${zh ? "安装全部 15 个 CPU 引擎" : "Install All 15 CPU Engines"}</h3>
        <a class="external" href="${guide}">${zh ? "安装说明与校验值" : "Wheel guide & hashes"}</a>
      </div>
      <p>${zh ? "已下载全部 wheel 时，在存放这些文件的目录中运行：" : "With all wheels downloaded, run in the directory containing them:"}</p>
      <div class="install-line"><code>${script}</code>${copy(script, zh ? "复制命令" : "Copy command")}</div>
      <div class="release-choice">${zh ? "没有本地文件？发布后可从 GitHub 下载并校验。" : "No local files? Fetch and verify the wheels once the release is published."}
        ${copy(script + " -s -- --release", zh ? "复制发布版命令" : "Copy release command")}</div>`;
  }

  function m4Highlights(zh) {
    const tr = (en, cn) => zh ? cn : en;
    const rows = [
      [
        tr("W4A4 Flagship QDQ (bw_precond Track E)", "W4A4 整模量化旗舰评测（bw_precond Track E）"),
        tr("48 runs · 336 tasks (Qwen2.5-0.5B/3B, Llama-3.2-3B)", "48 组运行 · 336 项任务（Qwen2.5-0.5B/3B、Llama-3.2-3B）"),
        tr("bw_dkron leads quantized PPL in 10/12 cells with 0/6 explosions (3B MXFP4 WT2 9.07 vs QuaRot 12.12); bw_dlr64 wins Llama-3.2-3B NVFP4 WT2 (8.51) and 5-task avg (59.92%).",
           "bw_dkron 在 10/12 困惑度单元居 4 位第一且 0/6 爆炸（3B MXFP4 WT2 9.07 对 QuaRot 12.12）；bw_dlr64 拿下 Llama-3.2-3B NVFP4 WT2（8.51）与五项均分（59.92%）。"),
        tr("All 42 quantized runs trail BF16; cs_diag leads 5-task avg on 3B MXFP4/NVFP4 and Llama MXFP4; fisher_bw_shared, bw_shared_full and bw_dlr64 collapse on Qwen2.5-3B MXFP4.",
           "全部 42 组量化均低于 BF16；cs_diag 在 3B MXFP4/NVFP4 与 Llama MXFP4 五项均分居首；fisher_bw_shared、bw_shared_full、bw_dlr64 在 Qwen2.5-3B MXFP4 上坍塌。")
      ],
      [
        tr("Held-Out Calibration Gate (EntropyStabilityGateV2)", "留出集防爆校准门控（EntropyStabilityGateV2）"),
        tr("38/38 tests + 16 real Qwen2.5-0.5B MXFP4 sites", "38/38 单元测试 + 16 个 Qwen2.5-0.5B 真实层位"),
        tr("Eliminates bimodal MXFP4 collapse (5.617× → 1.000×), 31W/9T/0L synthetic vs identity, and lowers mean activation MSE by 35.04% across 16 real sites (15W/1T/0L vs identity).",
           "彻底消除双峰 MXFP4 坍塌（5.617× → 1.000×），合成 31 胜/9 平/0 负，16 个真实激活层位平均 MSE 下降 35.04%（15 胜/1 平/0 负对比恒等映射）。"),
        tr("Strict dominance over Hadamard-32 failed: trailed H32 on Layer 8 gate/up (+10.09%) and Layer 22 vo (+0.58%); Layer 22 weight-only down_proj degraded +10.02%.",
           "未实现对 Hadamard-32 的严格支配：第 8 层 gate/up（+10.09%）和第 22 层 vo（+0.58%）弱于 H32，第 22 层纯权重 down_proj 退化 +10.02%，定位于离线诊断候选。")
      ],
      [
        tr("Non-Normal Polar Training (Fast-FlashSpecMuon, Project #3 v4)", "非正规极分解训练加速（Fast-FlashSpecMuon，Project #3 v4）"),
        tr("44/44 MPS trials · 64.3M Transformer, WT103 360 steps", "44/44 MPS 试验 · 64.3M Transformer，WT103 360 步"),
        tr("1.89× rect / 1.77× square step speedup at d = 768; fastest Muon variant at T = 512..4096 (+52.3%..+9.0%); fastest to PPL 200 (1,364.6 s) and PPL 170 (1,802.9 s) at 6,543 tok/s, Test PPL 161.02.",
           "d = 768 步长加速 1.89×（矩形）/ 1.77×（方阵）；全序列 T = 512..4096 吞吐领先全部 Muon 变体（+52.3%..+9.0%）；最快到达 PPL 200（1,364.6 秒）与 PPL 170（1,802.9 秒），6,543 tok/s，Test PPL 161.02。"),
        tr("Muon + QK-Norm reaches lower final step-360 Test PPL (147.72) at slower throughput (4,808 tok/s, 1,921.7 s to PPL 170, 2.64 GB vs 2.43 GB peak memory).",
           "Muon + QK-Norm 最终第 360 步 Test PPL 更低（147.72），但速度更慢（4,808 tok/s，达 PPL 170 需 1,921.7 秒，显存 2.64 GB 对 2.43 GB）。")
      ],
      [
        tr("Fast-Weight Stability (CayleyDeltaNet, Project #4)", "快权重非正规稳定性（CayleyDeltaNet，Project #4）"),
        tr("80 MPS trials (75 completed + 5 predicted divergences)", "80 组 MPS 试验（75 完成 + 5 理论预言发散，总计 103h19m）"),
        tr("All 5/5 divergences occur exclusively on unconstrained AsymRank1; CayleyDeltaNet records 0/16 failures and leads stable baselines on MQAR1 (98.6% / 17.4% exact), MQAR100 (96.9% / 10.3% exact), Z5 (49.8%..24.1%) and short S3 (38.3%/35.6%).",
           "全部 5/5 发散仅发生在无约束 AsymRank1；CayleyDeltaNet 保持 0/16 零失败，在稳定模型中领跑 MQAR1（T=256: 98.6% / 17.4% 精确匹配）、MQAR100（96.9% / 10.3%）、Z5（49.8%..24.1%）与短序列 S3（38.3%/35.6%）。"),
        tr("GatedDeltaNet leads WT103 test PPL (352.20 vs 363.34), long Parity (T = 256/512: 92.6%/82.9% vs 87.5%/72.9%) and long S3 (34.4%/33.5% vs 32.8%/26.6%).",
           "GatedDeltaNet 在 WT103 困惑度（352.20 对 363.34）、长序列 Parity（T=256/512: 92.6%/82.9% 对 87.5%/72.9%）与长 S3（34.4%/33.5% 对 32.8%/26.6%）上领先。")
      ]
    ];
    const cols = [
      tr("Apple M4 Pro Suite", "Apple M4 Pro 实测项目"),
      tr("Scale", "规模"),
      tr("Verified Gains", "实测收益"),
      tr("Candid Tradeoffs & Negative Controls", "诚实取舍与负面对照")
    ];
    return `<section class="track-e" aria-label="${tr("Apple M4 Pro Hardware Benchmarks", "Apple M4 Pro 硬件实测总览")}">
      <h4>${tr("Apple M4 Pro Companion Hardware Benchmarks (v4.0.0 · Outside Locked CPU Proofs)", "Apple M4 Pro 端到端硬件实测总览（v4.0.0 · 独立于锁定 CPU 证明）")}</h4>
      <div class="tool-table-wrap" tabindex="0">
        <table style="white-space:normal;font-variant-numeric:tabular-nums">
          <caption>${tr("Four completed MPS / MLX / CPU empirical suites with full negative controls", "四组已完成的 MPS / MLX / CPU 实测，完整保留正反对照与失败案例")}</caption>
          <thead><tr>${cols.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead>
          <tbody>${rows.map(([name, scale, gain, neg]) =>
            `<tr><th scope="row">${escape(name)}</th><td>${escape(scale)}</td><td>${escape(gain)}</td><td>${escape(neg)}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </section>`;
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
      const columns = [tr("Method", "方案"), tr("Avg ↑", "平均 ↑"), tr("Δ vs BF16", "较 BF16"), "WT2 ↓", "PY ↓", tr("Cal (s)", "校准 (秒)")];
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
          : `${(avgNum - bf16Avg >= 0 ? "+" : "")}${(avgNum - bf16Avg).toFixed(2)}%`;
        const avgWin = name !== "BF16" && avgNum === best[0];
        const wtWin = name !== "BF16" && Number(scores[1]) === best[1];
        const pyWin = name !== "BF16" && Number(scores[2]) === best[2];
        const rowClass = failed ? ' class="collapse"' : (name === "BF16" ? ' class="ref-row"' : (isRetired ? ' class="retired-row"' : ""));
        return `<tr${rowClass}><th scope="row">${escape(name)}</th><td${avgWin ? ' class="best"' : ""}>${escape(scores[0])}%</td><td${avgWin ? ' class="best"' : ""}>${delta}</td><td${wtWin ? ' class="best"' : ""}>${escape(scores[1])}</td><td${pyWin ? ' class="best"' : ""}>${escape(scores[2])}</td><td>${escape(scores[3])}</td></tr>`;
      };
      const divider = retiredRows.length
        ? `<tr class="table-divider"><th colspan="6" scope="colgroup">${tr(
            "Retired negative controls · high-condition full/low-rank transforms (do not deploy)",
            "淘汰对照组 · 高条件数全矩阵/低秩变换（整模易雪崩，勿用于部署）"
          )}</th></tr>`
        : "";
      const body = mainRows.map(renderRow).join("") + divider + retiredRows.map(renderRow).join("");
      return `<table><caption>Qwen2.5-${size} · ${format}</caption>
        <thead><tr>${columns.map(label => `<th scope="col">${label}</th>`).join("")}</tr></thead>
        <tbody>${body}</tbody></table>`;
    }).join("");
    const why4bit = `<div class="bf16-note">
      <p><strong>${tr("Why 4-bit when BF16 is highest?", "为什么表里 BF16 最高还要用 4 位？")}</strong> ${tr(
        "BF16 is the uncompressed 16-bit reference ceiling (6.19 GB RAM, 18.27 tok/s on M4 Pro). 4-bit quantization trades a small accuracy drop for 3.1 to 3.6× less memory and 1.73 to 2.15× faster decoding. The real race is among 4-bit methods: on 3B MXFP4, cs_diag shrinks the drop from BF16 from QuaRot's -4.77% down to -1.51% (68% less accuracy loss).",
        "BF16 是未压缩的 16 位无损参考天花板（M4 Pro 实测占 6.19 GB、仅 18.27 tok/s）。4 位量化是用极小掉点换取 3.1–3.6 倍省显存和 1.73–2.15 倍解码提速，真正的较量是在 4 位方案之间看谁掉点最少：3B MXFP4 上，cs_diag 把相对 BF16 的掉点从 QuaRot 的 -4.77% 压到 -1.51%（压缩损失减少 68%）。"
      )}</p>
      <p class="pareto-line"><strong>${tr("Same-memory comparison:", "同显存跨代对比：")}</strong> ${tr(
        "Uncompressed Qwen2.5-0.5B BF16 uses 1.00 GB and scores 48.48% (WT2 13.08). 4-bit Qwen2.5-3B (cs_diag / bw_dkron) fits in 1.71 GB MXFP4 RAM and scores 60.65% (+12.17 points, WT2 9.07).",
        "未压缩的 Qwen2.5-0.5B BF16 占 1.00 GB 显存，五项均分 48.48%（WT2 13.08）；而 4 位压缩版 Qwen2.5-3B（cs_diag / bw_dkron）实测仅占 1.71 GB 显存，五项均分高达 60.65%（高出 +12.17 个百分点，WT2 9.07）。"
      )}</p>
    </div>`;
    return `<div class="track-e">
      <h4 lang="en">${escape(e.track_e_title_en)}</h4>
      ${zh ? `<p class="track-subtitle">${read("track_e_title")}</p>` : ""}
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

  function mlxPanel(mlx, zh, onPaper) {
    const tr = (en, cn) => zh ? cn : en;
    const path = (onPaper ? "../" : "") + mlx.chart;
    const nvPath = mlx.nvfp4_chart ? (onPaper ? "../" : "") + mlx.nvfp4_chart : "";
    const mxPath = mlx.mxfp4_chart ? (onPaper ? "../" : "") + mlx.mxfp4_chart : "";
    const repo = "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/engines/bw_mlx";
    const command = `python3 -m pip install https://raw.githubusercontent.com/yoyo-wu98/mathematical-monographs/main/wheels/bw_mlx-0.3.0-py3-none-any.whl
# Best overall 4-bit quality & compact 1.74 GB (NVFP4, Max κ = 1.0, 5.5 s):
python3 -m bw_mlx quantize --model ./local-qwen --mode nvfp4 --method nvfp4_e4m3_clip --out qwen_nvfp4
# Smallest 1.64 GB MXFP4 (Max κ = 1.0, 5.4 s):
python3 -m bw_mlx quantize --model ./local-qwen --mode mxfp4 --method mxfp4_e8m0_clip --out qwen_mxfp4
python3 -m bw_mlx generate --model qwen_nvfp4 --prompt "The river" --max-tokens 48`;
    const bf16Peak = Number(mlx.rows[0][3]);
    const bf16Tps = Number(mlx.rows[0][4]);
    const payoff = `<dl class="mlx-payoff">
      <div><dt>${tr("Memory saved (3B)", "真机省显存（3B）")}</dt><dd><b>3.1×–3.6×</b><span>${tr("6.19 GB BF16 → 1.71–2.00 GB 4-bit", "6.19 GB BF16 → 1.71–2.00 GB 4 位")}</span></dd></div>
      <div><dt>${tr("Decode speedup (M4 Pro)", "真机解码提速（M4 Pro）")}</dt><dd><b>1.67×–2.15×</b><span>${tr("18.27 → 25.7–39.3 tok/s · 0 extra FLOPs", "18.27 → 25.7–39.3 tok/s · 零推理额外算力")}</span></dd></div>
      <div><dt>${tr("4-bit loss recovered (all 3 formats)", "三格式全面追回默认 4 位损失")}</dt><dd><b>28%–52%</b><span>${tr("NVFP4 15.71→14.71 (-50%) · Affine 15.78→15.06 (-35%) · MXFP4 17.04→16.10 (-28%)", "NVFP4 15.71→14.71（-50%）· Affine 15.78→15.06（-35%）· MXFP4 17.04→16.10（-28%）")}</span></dd></div>
    </dl>`;
    const formatNote = `<div class="bf16-note">
      <p><strong>${tr("Storage format ≠ algorithm:", "先分清“存储格式”与“优化算法”：")}</strong> ${tr(
        "NVFP4 (1.74 GB), Affine 4-bit (1.93 GB), and MXFP4 (1.64 GB) are all standard Apple MLX / OCP 4-bit storage containers — not competing papers. Inside each container, the table compares Apple MLX default packing ([MLX default]) and SmoothQuant ([Baseline]) against our zero-runtime-overhead optimizers ([Ours ★]). We now beat both baselines in all three formats.",
        "NVFP4（1.74 GB）、Affine 4 位（1.93 GB）、MXFP4（1.64 GB）全都是苹果 MLX / 行业标准的 4 位存储格式（“装权重的箱子”），不是谁家的算法；真正横向比“人家 vs 我们”的是每个箱子内部：苹果官方默认打包（[MLX 默认]）、经典 SmoothQuant（[基线]）对比我们的零开销优化器（[我们 ★]）。三个 4 位格式现已全部第一。"
      )}</p>
    </div>`;
    const labels = [tr("Format (Container)", "存储格式（箱子）"), tr("Algorithm (Origin)", "优化算法（来源）"),
      tr("Peak GB ↓", "峰值 GB ↓"), tr("vs BF16 RAM", "省显存"), "tok/s ↑", tr("vs BF16 Speed", "提速"),
      "WT2 ↓", "Python ↓"];
    const fmtLabel = (format, method) => {
      if (method === "ref") return `<span class="origin-tag origin-ref">${tr("Uncompressed ceiling", "未压缩天花板")}</span>`;
      if (method === "default") return `mlx_default <span class="origin-tag origin-apple">${tr("MLX default", "MLX 默认")}</span>`;
      if (method === "sq_weight") return `SmoothQuant <span class="origin-tag origin-apple">${tr("Baseline", "经典基线")}</span>`;
      if (method === "nvfp4_e4m3_clip") return `nvfp4_e4m3_clip <span class="origin-tag origin-ours">${tr("Ours ★ v0.3", "我们 ★ v0.3")}</span>`;
      if (method === "mxfp4_e8m0_clip") return `mxfp4_e8m0_clip <span class="origin-tag origin-ours">${tr("Ours ★ v0.2", "我们 ★ v0.2")}</span>`;
      if (method === "bw_fold" && format === "Affine") return `bw_fold <span class="origin-tag origin-ours">${tr("Ours ★", "我们 ★")}</span>`;
      return `bw_fold <span class="origin-tag origin-muted">${tr("Ours · v0.1", "我们 · v0.1 旧版")}</span>`;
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
      <p><strong>${tr("Dedicated NVFP4 FP8 E4M3 optimizer (bw_mlx v0.3.0 · nvfp4_e4m3_clip — new overall 4-bit champion):", "针对 NVFP4 的专门 FP8 E4M3 离散缩放优化器（bw_mlx v0.3.0 · nvfp4_e4m3_clip — 全格式 4 位新冠军）：")}</strong> ${tr(
        "In MLX 0.32.1, native NVFP4 omits an outer per-tensor scale, trapping >95% of 16-weight blocks in Qwen2.5 in FP8 E4M3 subnormals (u = 1..7) and wiping 3.63% of 3B blocks (6.99M blocks, including 7.39% of up_proj) to exact zero. nvfp4_e4m3_clip keeps Max κ = 1.0 (zero coordinate distortion, impossible to explode, 5.5 s build, 0 extra FLOPs, exact 1.74 GB weights) and searches discrete E4M3 codes per 16-weight block under activation weighting, rescuing 95.4% of zero-wiped blocks (6.67M / 6.99M): 3B NVFP4 drops from 15.71 → 14.71 WT2 (+50.1% gap closed, 8/8 windows won, 0/8 reversals — beating even larger 1.93 GB Affine bw_fold's 15.06!) and 2.54 → 2.42 Python (+52.1%); 0.5B drops from 30.13 → 26.26 WT2 (+50.4%) and 4.12 → 3.60 Python (+52.3%), 8/8 wins and 0/8 reversals.",
        "实测发现 MLX 0.32.1 原生 NVFP4 缺少外层张量缩放，导致 Qwen2.5 超过 95% 的 16 权重块落入粗糙的 FP8 E4M3 次正规区间（u = 1..7），3B 模型更有 3.63%（699 万块，up_proj 高达 7.39%）直接下溢清零。我们的 nvfp4_e4m3_clip 保持 Max κ = 1.0（零坐标拉伸、绝不爆炸、仅 5.5 秒离线校准、推理零额外算力、精确 1.74 GB 体积），在 Metal 上按激活能量为每 16 权重块搜索最优离散 E4M3 码字，救回 95.4% 的清零块（667 万 / 699 万）：3B NVFP4 困惑度从 15.71 → 14.71（追回 50.1% 损失、8/8 窗口全胜、0/8 反转，用更小体积反超 1.93 GB Affine 的 15.06！）、Python 从 2.54 → 2.42（追回 52.1%）；0.5B 从 30.13 → 26.26（追回 50.4%）、Python 从 4.12 → 3.60（追回 52.3%），两域 8/8 全胜且 0/8 反转。"
      )}</p>
    </div>
    <a class="chart-link" href="${nvPath}" target="_blank" rel="noopener">
      <img src="${nvPath}" width="1240" height="880" loading="lazy" alt="${tr("NVFP4 FP8 E4M3 discrete scale optimization on Qwen2.5 0.5B and 3B", "Qwen2.5 0.5B 与 3B 上的 NVFP4 离散 E4M3 缩放优化消融图")}">
    </a>` : "";
    const mxfp4Block = mxPath ? `<div class="bf16-note">
      <p><strong>${tr("Dedicated MXFP4 anti-explosion fix (bw_mlx v0.2.0 · mxfp4_e8m0_clip):", "针对 MXFP4 的专门防爆与提质方法（bw_mlx v0.2.0 · mxfp4_e8m0_clip）：")}</strong> ${tr(
        "Capping fold condition number at κ ≤ 4 stops the 3B sq_fold explosion (16,021.96 → 42.46 WT2). Even better, MLX native MXFP4 rounds E8M0 exponents to the nearest power of two, clipping active weights in 24.4% of blocks. Selecting the optimal discrete E8M0 exponent per 32-weight block with zero coordinate distortion (Max κ = 1.0, 5.4 s build, 0 extra FLOPs, 1.64 GB weights) cuts 3B MXFP4 PPL from 17.04 → 16.10 WT2 (+28.3% gap closed) and 2.87 → 2.66 Python (+37.9%), and 0.5B from 36.32 → 31.26 WT2 (+36.5%) and 5.09 → 4.39 Python (+35.6%) with 0/8 leave-one-out reversals.",
        "把缩放条件数限制在 κ ≤ 4 可立即止住 3B sq_fold 的雪崩（16,021.96 → 42.46）。更关键的是，实测发现 MLX 原生 MXFP4 采用“最近 2 的幂次”取整 E8M0 指数，导致 24.4% 的 32 权重块出现截断。我们的 mxfp4_e8m0_clip 不引入任何坐标拉伸（Max κ = 1.0，杜绝条件数雪崩，仅需 5.4 秒校准、零推理额外算力、极致 1.64 GB 体积），直接为每块选最优离散 E8M0 指数：3B MXFP4 困惑度从 17.04 → 16.10（追回 28.3% 损失）、Python 从 2.87 → 2.66（追回 37.9%）；0.5B 从 36.32 → 31.26（追回 36.5%）、Python 从 5.09 → 4.39（追回 35.6%），留一窗口检验 0/8 反转。"
      )}</p>
    </div>
    <a class="chart-link" href="${mxPath}" target="_blank" rel="noopener">
      <img src="${mxPath}" width="1240" height="1060" loading="lazy" alt="${tr("MXFP4 bounded scaling and E8M0 exponent optimization on Qwen2.5 0.5B and 3B", "Qwen2.5 0.5B 与 3B 上的 MXFP4 防爆限幅与 E8M0 指数优化消融图")}">
    </a>` : "";
    return `<section class="track-e" id="mlx-benchmark">
      <h4>${tr("Native Apple Silicon MLX 4-Bit Hardware Benchmark", "Apple 芯片原生 MLX 4 位硬件实测")} (bw_mlx v0.3.0 · M4 Pro Metal)</h4>
      ${payoff}
      ${formatNote}
      <div class="tool-table-wrap" tabindex="0">
        <table style="white-space:normal;font-variant-numeric:tabular-nums">
          <caption>Qwen2.5-3B · ${tr("Same-format comparison: Apple MLX default & SmoothQuant vs [Ours ★] (BF16 is the uncompressed 16-bit ceiling)", "同格式横向对比：苹果 MLX 默认与 SmoothQuant 对比 [我们 ★]（BF16 为未压缩 16 位天花板）")}</caption>
          <thead><tr>${labels.map((v,i) => `<th scope="col" style="padding-inline:4px" class="${i>1?'numeric':''}">${v}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      ${nvfp4Block}
      ${mxfp4Block}
      <a class="chart-link" href="${path}" target="_blank" rel="noopener">
        <img src="${path}" width="1470" height="1150" loading="lazy" alt="${tr("Qwen2.5 3B and 0.5B: BF16 vs native MLX 4-bit overview", "Qwen2.5 两种规模：BF16 与原生 MLX 4 位总览对比")}">
      </a>
      <p class="track-key">${tr("Peak during generation. Disk weights shrink from 6.17 GB (BF16) to 1.64 GB (MXFP4), 1.74 GB (NVFP4), or 1.93 GB (Affine). Each domain: 2,040 targets. Matched v0.2/v0.3 sweeps ran under identical corpus/protocol (v0.3 NVFP4 sweep BF16 15.41 vs nvfp4_e4m3_clip 25.67 tok/s, 1.67×; v0.2 MXFP4 sweep BF16 15.32 vs mxfp4_e8m0_clip 29.06 tok/s, 1.90×). Practical pick: use NVFP4 nvfp4_e4m3_clip for best all-around 4-bit quality in 1.74 GB, or MXFP4 mxfp4_e8m0_clip for minimum 1.64 GB footprint.", "峰值取生成阶段。磁盘权重从 6.17 GB（BF16）压至 1.64 GB（MXFP4）、1.74 GB（NVFP4）或 1.93 GB（Affine）。每域评估 2,040 词元。v0.2/v0.3 批次均在完全一致的语料与协议下独立同条件重测（v0.3 NVFP4 批次 BF16 15.41 对 nvfp4_e4m3_clip 25.67 tok/s，提速 1.67×；v0.2 MXFP4 批次 BF16 15.32 对 mxfp4_e8m0_clip 29.06 tok/s，提速 1.90×）。实用选型：综合最强 4 位选 NVFP4 nvfp4_e4m3_clip（1.74 GB，14.71 WT2）；极致最小体积选 MXFP4 mxfp4_e8m0_clip（1.64 GB）。")}</p>
      <div class="actions"><a class="external" href="${repo}">GitHub · bw_mlx v0.3.0</a></div>
      <p class="track-key">${tr("Apple Silicon · Python 3.11+. Replace ./local-qwen with a local Qwen2.5 checkpoint. No weights included.", "Apple 芯片 · Python 3.11 及以上。请将 ./local-qwen 替换为本地 Qwen2.5 模型目录。安装包不含权重。")}</p>
      <div class="tool-example">${copy(command, tr("Copy commands", "复制命令"))}
        <pre style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${escape(command)}</code></pre>
      </div>
    </section>`;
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
      ${e.mlx ? mlxPanel(e.mlx, zh, onPaper) : ""}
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
  window.Release = { engine, installer, badge, m4Highlights };
})();
