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
    const short = ["", "Improvement on a tested task", "Research prototype", "Diagnostic tool"];
    return `<span class="tier-label" title="${escape(zh ? e.tier_zh : e.tier_en)}">Tier ${e.tier} · ${zh ? e.tier_zh : short[e.tier]}</span>`;
  }

  function summary(e, zh) {
    const fields = [
      ["replaces", "Comparison", "对照方法"],
      ["what_changed", "What changed", "改动"],
      ["tangible_gain", "Results", "实测结果"],
      ["gap", "Limitations", "局限"]
    ];
    return `<dl class="engineering-summary">${fields.map(([key, en, cn]) =>
      `<div><dt>${zh ? cn : en}</dt><dd>${escape(e[key + (zh ? "_zh" : "_en")])}</dd></div>`).join("")}</dl>`;
  }

  function trackE(e, zh, onPaper) {
    const tr = (en, cn) => zh ? cn : en;
    const read = key => escape(e[key + (zh ? "_zh" : "_en")]);
    const path = (onPaper ? "../" : "") + e.llm_3b_chart;
    const tables = e.llm_table.map(({ size, format, rows }) => {
      const columns = [tr("Method", "方法"), tr("Mean accuracy ↑", "平均准确率 ↑"), tr("Difference from BF16 (points)", "相对 BF16（百分点）"), tr("WT2 PPL ↓", "WT2 困惑度 ↓"), tr("PY PPL ↓", "PY 困惑度 ↓"), tr("Calibration (s)", "校准（秒）")];
      const bf16Avg = Number(rows[0][1]);
      // BF16 is the uncompressed 16-bit reference. Mark the best 4-bit result per quality column.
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
      <p><strong>${tr("4-bit memory, speed and accuracy", "4 位量化的内存、速度和准确率")}</strong> ${tr(
        "In native M4 Pro tests, the uncompressed 16-bit BF16 reference used 6.19 GB at 18.27 tok/s. BF16 used 3.1–3.6× the peak memory of the 4-bit runs. The reported 1.73–2.15× decoding range comes from separate measurements, not QDQ. In 3B MXFP4 QDQ, five-task accuracy differed from BF16 by −4.77 points for QuaRot and −1.51 points for cs_diag. The gap was 68% smaller with cs_diag.",
        "M4 Pro 原生测试中，未压缩的 16 位 BF16 占用 6.19 GB，解码速度为 18.27 tok/s。BF16 峰值内存是 4 位方案的 3.1–3.6 倍。报告的 1.73–2.15 倍解码速度来自独立测试。3B MXFP4 QDQ 中，QuaRot 和 cs_diag 的五项平均准确率与 BF16 分别相差 −4.77 和 −1.51 个百分点。cs_diag 的差距小 68%。"
      )}</p>
      <p class="pareto-line"><strong>${tr("Different model sizes and memory use", "模型规模和内存用量不同")}</strong> ${tr(
        "Reported memory: Qwen2.5-0.5B BF16 1.00 GB, Qwen2.5-3B 4-bit MXFP4 1.71 GB. In QDQ, the smaller model averaged 48.48% (WT2 13.08). On the larger model, cs_diag averaged 60.65% (+12.17 points; WT2 9.12). The WT2 score of 9.07 was for bw_dkron.",
        "报告的内存用量：Qwen2.5-0.5B BF16 为 1.00 GB，Qwen2.5-3B 4 位 MXFP4 为 1.71 GB。QDQ 中，小模型均分为 48.48%（WT2 13.08）。大模型用 cs_diag 时均分为 60.65%（+12.17 个百分点，WT2 9.12）。WT2 9.07 来自 bw_dkron。"
      )}</p>
    </div>`;
    return `<div class="track-e">
      <h4>${read("track_e_title")}</h4>
      ${why4bit}
      <a class="chart-link" href="${path}" target="_blank" rel="noopener" title="${tr("Open full-size chart", "查看原图")}">
        <img src="${path}" width="960" height="440" alt="${tr("Qwen2.5 3B and 0.5B: accuracy and perplexity with MXFP4 and NVFP4", "Qwen2.5 3B 与 0.5B 使用 MXFP4 和 NVFP4 时的准确率和困惑度")}">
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
# NVFP4: 1.74 GB weights, Max κ = 1.0, 5.5 s build
python3 -m bw_mlx quantize --model ./local-qwen --mode nvfp4 --method nvfp4_e4m3_clip --out qwen_nvfp4
# MXFP4: 1.64 GB weights, Max κ = 1.0, 5.4 s build
python3 -m bw_mlx quantize --model ./local-qwen --mode mxfp4 --method mxfp4_e8m0_clip --out qwen_mxfp4
python3 -m bw_mlx generate --model qwen_nvfp4 --prompt "The river" --max-tokens 48`;
    const bf16Peak = Number(mlx.rows[0][3]);
    const bf16Tps = Number(mlx.rows[0][4]);
    const payoff = `<dl class="mlx-payoff">
      <div><dt>${tr("Peak memory ratio, BF16 to 4-bit (3B)", "峰值内存比，BF16 除以 4 位方案（3B）")}</dt><dd><b>3.1×–3.6×</b><span>${tr("BF16 6.19 GB, 4-bit 1.71–2.00 GB", "BF16 6.19 GB，4 位方案 1.71–2.00 GB")}</span></dd></div>
      <div><dt>${tr("Reported decode ratios (M4 Pro, different batches)", "解码速度比（M4 Pro，不同批次）")}</dt><dd><b>1.67×–2.15×</b><span>${tr("Table reference: 18.27 tok/s. Selected runs: 25.7–39.3 tok/s. Scaling adds 0 inference FLOPs.", "表内参照为 18.27 tok/s，部分测试为 25.7–39.3 tok/s。缩放新增推理浮点运算 0 次。")}</span></dd></div>
      <div><dt>${tr("Reduction in the PPL gap to BF16 (3 formats)", "与 BF16 的困惑度差距缩小比例（3 种格式）")}</dt><dd><b>28%–52%</b><span>${tr("WT2, MLX default to selected method: NVFP4 15.71→14.71 (-50%), Affine 15.78→15.06 (-35%), MXFP4 17.04→16.10 (-28%).", "WT2 从 MLX 默认值变到所列方法的结果：NVFP4 15.71→14.71（-50%），Affine 15.78→15.06（-35%），MXFP4 17.04→16.10（-28%）。")}</span></dd></div>
    </dl>`;
    const formatNote = `<div class="bf16-note">
      <p><strong>${tr("Compare methods within each format", "在同一格式内比较方法")}</strong> ${tr(
        "NVFP4 (1.74 GB), Affine 4-bit (1.93 GB) and MXFP4 (1.64 GB) describe how MLX stores weights. In each format, compare Apple MLX default, SmoothQuant and bw_mlx. The selected bw_mlx method had lower WT2 and Python PPL than both baselines, but fewer tokens per second in the displayed rows. Timings come from different batches.",
        "NVFP4（1.74 GB）、Affine 4 位（1.93 GB）和 MXFP4（1.64 GB）是 MLX 的权重存储格式。每种格式分别比较 Apple MLX 默认方法、SmoothQuant 和 bw_mlx。表中选出的 bw_mlx 方法在 WT2 和 Python 上的困惑度都低于两项基线，每秒生成的词元数也较少。计时来自不同批次。"
      )}</p>
    </div>`;
    const labels = [tr("Format", "格式"), tr("Method", "方法"),
      tr("Peak memory (GB) ↓", "峰值内存（GB）↓"), tr("BF16 peak / method peak", "BF16 峰值 / 本方法峰值"), "tok/s ↑", tr("Method speed / BF16 speed", "本方法速度 / BF16 速度"),
      tr("WT2 PPL ↓", "WT2 困惑度 ↓"), tr("Python PPL ↓", "Python 困惑度 ↓")];
    const fmtLabel = (format, method) => {
      if (method === "ref") return `<span class="origin-tag origin-ref">${tr("Uncompressed reference", "未压缩参照")}</span>`;
      if (method === "default") return `mlx_default <span class="origin-tag origin-apple">${tr("MLX default", "MLX 默认")}</span>`;
      if (method === "sq_weight") return `SmoothQuant <span class="origin-tag origin-apple">${tr("Baseline", "对照方法")}</span>`;
      if (method === "nvfp4_e4m3_clip") return `nvfp4_e4m3_clip <span class="origin-tag origin-ours">${tr("bw_mlx v0.3", "bw_mlx v0.3")}</span>`;
      if (method === "mxfp4_e8m0_clip") return `mxfp4_e8m0_clip <span class="origin-tag origin-ours">${tr("bw_mlx v0.2", "bw_mlx v0.2")}</span>`;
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
      <p><strong>${tr("NVFP4: FP8 E4M3 scale selection (bw_mlx v0.3.0, nvfp4_e4m3_clip)", "NVFP4：选择 FP8 E4M3 缩放值（bw_mlx v0.3.0，nvfp4_e4m3_clip）")}</strong> ${tr(
        "MLX 0.32.1 uses no outer per-tensor scale for native NVFP4. In Qwen2.5, >95% of 16-weight blocks used subnormal FP8 E4M3 scales (u = 1..7). In 3B, 3.63% of blocks rounded entirely to zero (6.99M blocks; 7.39% of up_proj blocks). On Metal, nvfp4_e4m3_clip uses activation-weighted error to select an E4M3 code per 16-weight block without rescaling coordinates (Max κ = 1.0). Build: 5.5 s. Weights: 1.74 GB. Extra inference FLOPs: 0. Of the all-zero blocks, 95.4% became nonzero (6.67M / 6.99M). Parentheses show the share of the default PPL gap to BF16 closed. 3B: WT2 15.71 → 14.71 (+50.1%, 8/8 windows improved, 0/8 reversals), Python 2.54 → 2.42 (+52.1%). Affine bw_fold used 1.93 GB and scored 15.06 on WT2. 0.5B: WT2 30.13 → 26.26 (+50.4%), Python 4.12 → 3.60 (+52.3%); 8/8 windows improved, 0/8 reversals.",
        "MLX 0.32.1 的原生 NVFP4 未对整个张量另设缩放值。Qwen2.5 中，超过 95% 的块使用 FP8 E4M3 次正规缩放值（u = 1..7），每块含 16 个权重。3B 中有 3.63% 的块舍入后全为零（699 万块，up_proj 中占 7.39%）。nvfp4_e4m3_clip 在 Metal 上按激活值加权，为每 16 个权重选一个 E4M3 编码，不缩放坐标（Max κ = 1.0）。构建用时 5.5 秒，权重 1.74 GB，新增推理浮点运算 0 次。原先全零的块中，95.4% 变为非零（667 万 / 699 万）。括号中的百分比表示默认方法与 BF16 的困惑度差距缩小了多少。3B：WT2 15.71 → 14.71（+50.1%，8/8 个窗口改善，0/8 次反转），Python 2.54 → 2.42（+52.1%）。Affine bw_fold 权重 1.93 GB，WT2 为 15.06。0.5B：WT2 30.13 → 26.26（+50.4%），Python 4.12 → 3.60（+52.3%）；两项均为 8/8 个窗口改善，0/8 次反转。"
      )}</p>
    </div>
    <a class="chart-link" href="${nvPath}" target="_blank" rel="noopener">
      <img src="${nvPath}" width="1240" height="880" loading="lazy" alt="${tr("NVFP4 FP8 E4M3 scale tests on Qwen2.5 0.5B and 3B", "Qwen2.5 0.5B 与 3B 的 NVFP4 FP8 E4M3 缩放测试")}">
    </a>` : "";
    const mxfp4Block = mxPath ? `<div class="bf16-note">
      <p><strong>${tr("MXFP4: bounding the scale ratio and selecting E8M0 exponents (bw_mlx v0.2.0, mxfp4_e8m0_clip)", "MXFP4：限制缩放比例与选择 E8M0 指数（bw_mlx v0.2.0，mxfp4_e8m0_clip）")}</strong> ${tr(
        "For 3B sq_fold, limiting the condition number to κ ≤ 4 reduced WT2 PPL from 16,021.96 to 42.46. Separately, native MLX MXFP4 rounds scales to the nearest power of two. This clipped active weights in 24.4% of blocks. mxfp4_e8m0_clip selects an E8M0 exponent per 32-weight block without rescaling coordinates (Max κ = 1.0, 5.4 s build, 0 extra inference FLOPs, 1.64 GB weights). The percentages show how much the PPL gap to BF16 narrowed. 3B: WT2 17.04 → 16.10 (+28.3%), Python 2.87 → 2.66 (+37.9%). 0.5B: WT2 36.32 → 31.26 (+36.5%), Python 5.09 → 4.39 (+35.6%). Leaving out one window at a time gave 0/8 reversals.",
        "3B sq_fold 将条件数限制在 κ ≤ 4 后，WT2 困惑度从 16,021.96 降到 42.46。另一项测试中，原生 MLX MXFP4 将缩放值取到最近的 2 的幂，24.4% 的块出现权重截断。mxfp4_e8m0_clip 每 32 个权重选一个 E8M0 指数，不缩放坐标（Max κ = 1.0，构建用时 5.4 秒，新增推理浮点运算 0 次，权重 1.64 GB）。百分比表示与 BF16 的困惑度差距缩小了多少。3B：WT2 17.04 → 16.10（+28.3%），Python 2.87 → 2.66（+37.9%）。0.5B：WT2 36.32 → 31.26（+36.5%），Python 5.09 → 4.39（+35.6%）。每次去掉一个窗口复测，反转次数为 0/8。"
      )}</p>
    </div>
    <a class="chart-link" href="${mxPath}" target="_blank" rel="noopener">
      <img src="${mxPath}" width="1240" height="1060" loading="lazy" alt="${tr("Qwen2.5 0.5B and 3B: MXFP4 scale limits and E8M0 exponent selection", "Qwen2.5 0.5B 与 3B：MXFP4 缩放限制和 E8M0 指数选择")}">
    </a>` : "";
    return `<section class="track-e" id="mlx-benchmark">
      <h4>${tr("MLX 4-bit decoding on Apple Silicon", "Apple 芯片上的 MLX 4 位解码测试")} (bw_mlx v0.3.0 · M4 Pro Metal)</h4>
      ${payoff}
      ${formatNote}
      <div class="tool-table-wrap" tabindex="0">
        <table style="white-space:normal;font-variant-numeric:tabular-nums">
          <caption>Qwen2.5-3B · ${tr("Apple MLX default, SmoothQuant and bw_mlx by format. BF16 is the uncompressed 16-bit reference.", "分格式比较 Apple MLX 默认方法、SmoothQuant 和 bw_mlx。BF16 为未压缩的 16 位参照。")}</caption>
          <thead><tr>${labels.map((v,i) => `<th scope="col" style="padding-inline:4px" class="${i>1?'numeric':''}">${v}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      ${nvfp4Block}
      ${mxfp4Block}
      <a class="chart-link" href="${path}" target="_blank" rel="noopener">
        <img src="${path}" width="1470" height="1150" loading="lazy" alt="${tr("Qwen2.5 3B and 0.5B: BF16 and native MLX 4-bit decoding", "Qwen2.5 3B 与 0.5B：BF16 和原生 MLX 4 位解码")}">
      </a>
      <p class="track-key">${tr("Peak memory was measured during generation. Weights on disk: BF16 6.17 GB, MXFP4 1.64 GB, NVFP4 1.74 GB, Affine 1.93 GB. Each domain used 2,040 target tokens. The v0.2/v0.3 retests used the same corpus and protocol. Within v0.3, BF16 ran at 15.41 tok/s and NVFP4 nvfp4_e4m3_clip at 25.67 tok/s (1.67×). Within v0.2, BF16 ran at 15.32 tok/s and MXFP4 mxfp4_e8m0_clip at 29.06 tok/s (1.90×). NVFP4 had lower WT2 PPL (14.71, 1.74 GB); MXFP4 used less disk space (1.64 GB).", "峰值内存取生成阶段的最大值。磁盘权重：BF16 6.17 GB，MXFP4 1.64 GB，NVFP4 1.74 GB，Affine 1.93 GB。每类数据评估 2,040 个目标词元。v0.2/v0.3 复测使用相同语料和流程。v0.3 批次：BF16 为 15.41 tok/s，NVFP4 nvfp4_e4m3_clip 为 25.67 tok/s（1.67×）。v0.2 批次：BF16 为 15.32 tok/s，MXFP4 mxfp4_e8m0_clip 为 29.06 tok/s（1.90×）。NVFP4 的 WT2 困惑度较低（14.71，1.74 GB），MXFP4 占用的磁盘空间较少（1.64 GB）。")}</p>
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
        "Monograph Table 1: CPU rounding error on Gaussian data only",
        "专著表 1：仅列高斯数据上的 CPU 舍入误差")}</h4>` : ""}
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
          <summary>${e.llm_3b_chart ? tr("Qwen2.5 · 3B and 0.5B results", "Qwen2.5 · 3B 与 0.5B 整模测试") : tr("Benchmark chart and data", "测试图表与数据")}</summary>
          ${results}
        </details>`}
      <div class="actions">
        ${copy("pip install " + e.release_download_url, tr("Copy pip install", "复制 pip install"))}
        <a class="external" href="${e.release_download_url}">Wheel (.whl)</a>
        ${onPaper ? "" : `<a href="papers/${slug}.html">${tr("Paper", "论文")}</a>`}
        <a class="external" href="${e.showcase_repo_url}">${tr("View example", "查看示例")}</a>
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
