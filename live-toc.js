(() => {
  const rail = document.querySelector(".live-toc");
  const main = document.querySelector("main");
  const paper = +document.body.dataset.paper;
  const mobile = matchMedia("(width < 1180px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const zh = () => document.documentElement.lang.startsWith("zh");

  // The source articles stay in their original language. Translate only navigation.
  const sections = [
    ["摘要","1. 引言","2. 水平集集中与不再进入的范围","3. 负幂、有序水平集与维度选择","结论与开放问题","附录 A. 依赖关系与可复现核验","参考文献"],
    ["摘要","1. 引言","2. 固定步长极小极大恢复与反序 Gram 几何","3. 缩放阈值：界与采样问题","4. 开放问题","附录 A. 证书输入与核验范围","参考文献"],
    ["摘要","1. 首次未带来改进的抽样","2. 哪些批量仍能改善决策？","3. 测量与选择的统一调度","4. 证明停止需要多少多项式信息？","5. 满槽服务成本与逆预算","参考文献"],
    ["摘要","1. 引言","2. 无差异与优势的稳定性","3. 从聚集的截断点识别分布","4. 有限截断点留下的不确定性","5. 不对称性与矩的缺失","参考文献"],
    ["摘要","1. 后验协方差能识别什么？","2. 说服中的残余协方差与揭示协方差","3. 噪声旗标下的不相容性","参考文献"],
    ["摘要","1. 引言","2. 平面亏量与对称化","3. 至多七边的多边形极小值","4. 正多面体与幂球","5. 单纯形处的变分","6. 重心矩界与二次输运","附录 A. 重建证书","参考文献"],
    ["摘要","1. 引言","2. 上同调秩的定向损失","3. 两个窗口","4. 取整延拓的交错","5. 秩纤维中的两个族","参考文献"],
    ["摘要","1. 引言","2. 不变图的紧阈值","3. 隐藏返回及其时间尺度","4. 格拉姆矩阵标定","参考文献"],
    ["摘要","1. 引言","2. 两个经认证的频率峰值","3. 压缩与旋转","参考文献"],
    ["摘要","1. 引言","2. 导数与单一特征方向","3. 全区间证书","参考文献"],
    ["摘要", "1. 径向均值与两种归一化", "2. 相对方差、典型半径与份额", "3. 信息与随机化体积秩", "4. 固定信息量下的有限列表逼近", "5. 尖锐局部边界与失效的候选解", "6. 零射线、归一化与振荡", "7. 比较前先明确对称化操作", "8. 既有工作与复现"],
    ["摘要", "1. 引言", "2. 固定根幂在高维的唯一失稳", "3. 匹配的对数凹包络", "4. 单纯形的局部稳定性", "5. 重新白化后的变分", "6. 立方体边界层", "7. 球的最佳幂次", "8. 平均边际的余维转变", "附录 A. 引用论文 01 与 06 的引理", "参考文献"],
    ["摘要", "01a. 高斯递归与乘积", "01b. 选择、验证与风险", "02. 闭环的学习边界", "03. 替换与体积修正", "04. 可预测的保留判据", "05. 从子式到有序特征值", "05b. 迹、汇集与模型边界", "06a. 真实能力与代理选择", "06b. 过滤算法的区别", "07. 有限样本的概率边界", "08. 强制全票保留", "08b. 改变聚合规则", "09. 收缩高斯分布的命中率", "10. 有限列表不等式", "11. 固定特征线性宽度与存储", "12. 下界及其含义", "12b. 加性小噪声与翻转", "12c. 恢复符号", "13. 绑定与自由读出", "13b. 污染何时有利于绑定", "13c. 序贯机会与风险", "14. 分离、反例与调优", "15a. 谱轨迹核验", "15b. 选择与验证核验", "16. 输出约束核验", "17a. 递归与概率文献", "17b. 验证与逼近文献"]
  ];
  const subheads = {
    "sub-11-1": "同一随机点的四个区间",
    "sub-11-2": "比较对象",
    "sub-11-3": "体积律与论文 06",
    "sub-11-4": "论文 01 的记号对照",
    "sub-11-5": "逼近代价",
    "sub-11-6": "一维投影的延拓",
    "sub-11-7": "论文 06 的背景结论",
    "sub-11-8": "既有工作对照表",
    "sub-11-9": "参考文献与比较来源",
    "sub-12-1": "1.1. 既有工作与贡献",
    "sub-12-2": "第一部分：高维体积秩切换与包络",
    "sub-12-3": "2.1. 凸性计算",
    "sub-12-4": "2.2. 包含奇异端点的一致局部坐标",
    "sub-12-5": "2.3. 排除远端折点",
    "sub-12-6": "2.4. 控制剩余半轴",
    "sub-12-7": "第二部分：薄壳局部稳定性、切割与投影边际",
    "sub-12-8": "4.1. 各面上的正表示",
    "sub-12-9": "4.2. 消去仿射切向量",
    "sub-12-10": "A.1. 论文 01 的输入",
    "sub-12-11": "A.2. 论文 06 的输入",
    "sub-13-1": "结果与范围",
    "sub-13-2": "约定",
    "sub-13-3": "费舍尔信息核算",
    "sub-13-4": "抽样协议",
    "sub-13-5": "推论：数据流",
    "sub-13-6": "命题：统计速率",
    "sub-13-7": "推论：单一缺陷与一次读数",
    "sub-13-8": "推论：干净面板实验",

    "short1-1-0": "范围", "short1-5-1": "5.1. 四臂", "short1-5-2": "5.2. 五臂",
    "short1-5-3": "5.3. 距离计算", "short1-5-0": "有限核验",
    "short2-1-1": "1.1. 与已有工作的关系", "short2-1-2": "1.2. 范围",
    "short2-2-1": "2.1. 加权逆算子", "short2-2-2": "2.2. 阈值与障碍的比较",
    "short2-3-1": "3.1. 首个可见缺陷", "short2-3-2": "3.2. 容差时域",
    "short2-3-3": "3.3. 从阈值读出延迟", "short2-4-0": "核验范围",
    "short3-1-1": "1.1. 与已有工作的关系", "short3-1-2": "1.2. 范围",
    "short3-3-1": "3.1. 陷获矩形上的雅可比矩阵", "short3-3-2": "3.2. 从导数旋转到严格峰值",
    "short3-3-3": "3.3. 有限峰值认证", "short3-3-0": "可复现性", "short4-1-0": "范围",
    "comparison-with-earlier-bounds.": "与已有界的比较",
    "from-levels-to-minimizers.": "从水平集到极小点",
    "randomized-rank": "2.1. 随机化秩",
    "two-randomizations-that-must-be-distinguished": "2.2. 区分两种随机化",
    "a-universal-lower-comparison-and-its-stability": "2.3. 普适下界与稳定性",
    "the-volume-orbit": "2.4. 体积轨道",
    "concave-radii-and-dispersive-bounds": "2.5. 凹半径与离散序界",
    "the-joint-range-for-log-concave-densities": "2.6. 对数凹密度的联合范围",
    "the-quantile-variable": "2.7. 分位数变量",
    "a-balanced-variation": "2.8. 平衡变分",
    "recovering-the-ordered-density": "2.9. 恢复有序密度",
    "quantitative-crossing-two-triangular-energies": "2.10. 定量交叉与两种三角能量",
    "exact-relative-prices.": "精确相对价格",
    "root-convex-potentials": "2.11. 根凸势函数",
    "the-contact-equations": "2.12. 接触方程",
    "root-powers-locating-the-first-change-of-optimizer": "2.13. 根幂与最优解的首次变化",
    "an-exposed-profile-from-five-real-integrals": "3.1. 五个实积分给出的暴露轮廓",
    "existence-by-convergent-series": "3.1.1. 收敛级数与存在性",
    "an-infinite-tail-with-a-finite-error-bound": "3.1.2. 无穷尾项的有限误差界",
    "a-contraction-on-the-five-coordinates": "3.1.3. 五个坐标上的压缩映射",
    "the-missing-center-and-the-support-inequality": "3.1.4. 缺失的中心与支撑不等式",
    "global-stability-from-a-single-tail-of-the-competitor": "3.2. 由单侧尾部得到全局稳定性",
    "identification-of-the-join": "3.3. 连接点的识别",
    "continuation-at-the-critical-power": "3.4. 临界幂处的延拓",
    "why-this-is-not-automatic-tightness-of-second-moments.": "二阶矩紧性为何不能自动得到",
    "two-infima-for-critical-profiles-and-unrestricted-ordered-densities": "3.5. 临界轮廓与无限制有序密度的两个下确界",
    "interval-enclosure-and-midpoint-inverse-test.": "区间包围与中点逆检验",
    "unrestricted-two-mean-equations-at-every-slope": "3.6. 任意斜率下的无约束双均值方程",
    "what-is-needed-for-global-exposure": "3.7. 全局暴露的条件",
    "the-critical-support-chart": "3.8. 临界支撑图",
    "remark-open-realization-problem.": "开放的实现问题",
    "integral-inputs-and-their-scope": "3.8.1. 积分输入及适用范围",
    "a.1.-finite-calculations": "A.1. 有限计算",
    "a.2.-scope-of-the-formal-sources": "A.2. 形式化源文件的范围",
    "fixed-variance.": "固定方差",
    "two-means.": "双均值",
    "selection.": "选择",
    "a-test-on-the-maximal-error-face": "最大误差面上的检验",
    "performance-estimation-and-recovery": "性能估计与恢复",
    "postprocessing-the-same-record": "对同一记录的后处理",
    "from-a-minimax-experiment-to-a-cone": "2.1. 从极小极大实验到锥",
    "finite-separation-by-integer-certificates": "2.2. 整数证书与有限分离",
    "two-channels-of-bounded-variation": "3.1. 两个有界变差通道",
    "an-unconditional-upper-bound": "3.2. 无条件上界",
    "two-radial-patches-and-a-continuous-operator-bound": "3.3. 两个径向片与连续算子界",
    "sampling-the-patches-orders-at-the-vertex": "3.4. 径向片采样与顶点阶数",
    "a-replacement-at-small-indices.": "小指标处的替换",
    "an-exact-stride-formula-and-a-norm-estimate": "3.5. 精确步幅公式与范数估计",
    "repairing-the-boundary-without-losing-an-order": "3.6. 不降阶的边界修正",
    "a-conditional-criterion-for-consecutive-separation": "3.7. 相邻分离的条件判据",
    "a-short-lag-obstruction": "3.8. 短滞后障碍",
    "quantitative-transfer-in-both-directions": "3.9. 双向定量传递",
    "replay-and-checksums": "重放与校验和",
    "the-strict-enclosure-at-horizon-fourteen": "十四步时的严格包围",
    "one-choice-before-the-tests": "1.1. 检验前的选择",
    "principal-result-and-its-uses": "1.2. 主要结果与用途",
    "relation-to-polynomial-optimization": "1.3. 与多项式优化的关系",
    "selection-with-matched-losses": "2.1. 匹配损失下的选择",
    "from-exact-laws-to-robust-decisions": "2.2. 从精确分布到稳健决策",
    "when-do-two-bias-budgets-give-different-decisions": "2.3. 两种偏差预算何时导致不同决策？",
    "uncertain-error-directions": "2.4. 不确定的误差方向",
    "scheduling-measurements-rather-than-mixing-laws": "3.1. 测量调度与分布混合",
    "rounding-the-design-without-losing-the-peak": "3.2. 保留峰值的设计取整",
    "two-failures-of-the-spanning-hypothesis": "3.3. 张成假设的两种失效情形",
    "the-spherical-relaxation": "4.1. 球面松弛",
    "why-matching-is-special": "4.2. 匹配的特殊性",
    "quadratic-penalty-loadings": "4.3. 二次惩罚载荷",
    "exact-ternary-obstructions": "4.4. 精确的三元障碍",
    "a-longer-plateau-from-signed-incidence": "4.5. 带符号关联与更长的平台",
    "a-comparison-at-common-signal-and-noise-levels": "4.6. 相同信号与噪声水平下的比较",
    "the-reset-model": "5.1. 重置模型",
    "converting-a-peak-to-a-price": "5.2. 将峰值转化为价格",
    "a-price-at-which-degree-matters": "5.3. 次数影响决策的价格",
    "limits-and-questions": "5.4. 局限与问题",
    "relation-to-earlier-work": "1.1. 与已有工作的关系",
    "what-the-boundary-measures": "1.2. 边界度量什么？",
    "the-one-step-comparison": "2.1. 单步比较",
    "a-sharp-error-bound": "2.2. 尖锐误差界",
    "a-global-remainder-with-alternating-sign": "3.1. 符号交替的全局余项",
    "accumulation-from-two-sides": "3.2. 两侧聚集",
    "normalization-of-the-comparison.": "比较的归一化",
    "starting-without-a-variance.": "不预设方差",
    "excluding-an-odd-discrepancy.": "排除奇次偏差",
    "obtaining-the-next-moment-before-integrating-it.": "积分前先获得下一阶矩",
    "determination-of-the-law.": "确定分布",
    "what-precision-buys-at-a-finite-order": "3.3. 有限阶精度的作用",
    "opposite-decisions-at-equal-mean-and-variance": "4.1. 同均值方差下的相反决策",
    "ordering-shifts-of-one-log-concave-density": "4.2. 同一对数凹密度的平移排序",
    "finite-probes-cannot-certify-the-law": "4.3. 有限探针无法确证分布",
    "adaptivity-and-finite-order.": "自适应性与有限阶",
    "orientation-under-minimal-cubic-integrability": "5.1. 最低三阶可积性下的方向",
    "a-singular-limit-with-no-variance": "5.2. 无方差的奇异极限",
    "two-questions-about-identification": "5.3. 两个识别问题",
    "a-single-ray-without-symmetry.": "无对称性的单条射线",
    "an-inverse-modulus.": "逆模量",
    "posterior-laws-and-information-design.": "后验分布与信息设计",
    "from-posterior-laws-to-local-observations.": "从后验分布到局部观测",
    "notation.": "记号",
    "the-feasible-posterior-laws": "2.1. 可行的后验分布",
    "all-attainable-pairs-of-ranges": "2.2. 所有可达的值域对",
    "how-many-posterior-atoms-are-necessary": "2.3. 需要多少个后验原子？",
    "two-different-requirements.": "两种不同要求",
    "a-common-spectral-floor": "2.4. 共同的谱下界",
    "observation-through-a-common-channel": "3.1. 通过公共通道观测",
    "dependence-on-the-gate": "3.2. 对门控的依赖",
    "coupled-counterexample.": "耦合反例",
    "exact-envelopes-under-equilibrium-contact-restrictions": "3.3. 均衡接触约束下的精确包络",
    "closed-forms-on-a-finite-contact-set.": "有限接触集上的闭式解",
    "results": "1.1. 结果",
    "position-relative-to-concentration-and-affine-inequalities": "1.2. 与集中性及仿射不等式的关系",
    "cone-probability-and-the-lower-endpoint": "2.1. 锥概率与下端点",
    "the-upper-endpoint-by-projection": "2.2. 投影给出的上端点",
    "a-sharp-bound-under-central-symmetry": "2.3. 中心对称下的尖锐界",
    "failure-of-steiner-monotonicity": "2.4. Steiner 单调性失效",
    "regular-polygons-and-the-first-two-cases": "3.1. 正多边形与前两种情形",
    "five-sides-the-affine-chart-and-the-upper-loss": "3.2. 五边形的仿射坐标与上界损失",
    "five-sides-the-isolated-minimum": "3.3. 五边形的孤立极小值",
    "six-and-seven-sides-a-common-edge-domain": "3.4. 六边形与七边形的共同边域",
    "the-supporting-inequality-for-six-sides": "3.5. 六边形的支撑不等式",
    "the-change-of-angle-for-seven-sides": "3.6. 七边形的角度变换",
    "the-obstruction-to-a-smaller-power": "5.1. 更小幂次的障碍",
    "even-tests-and-centroid-bodies": "6.1. 偶函数检验与重心体",
    "a-coupled-chord-identity": "6.2. 耦合弦恒等式",
    "open-problem-quadratic-transport-stability": "6.3. 开放问题：二次输运稳定性"
  };
  const notes = {
    note1: ["I. What do humans and AI reconstruct?","II. Testing the intuition mathematically","1. Two terminology corrections","2. Observation kernels and the limits of perspective","III. Recursive self-improvement and regression to the mean","IV. The reach of a perspective"],
    note2: ["I. A counterintuitive engineering claim","II. The tension between robustness and exploration","1. Self-training and variance collapse","2. The ceiling of best-of-N selection","3. Deferral and distributional skew","III. Three suggestions for AI engineering","IV. Conclusion"],
    note3: ["I. What can 237 lines of code teach us?","II. Parameter count and capability","III. A four-part bound on nonlinear maps","1. Information and approximation bounds","2. Smaller, smarter models","IV. An empirical research plan"],
    note4: ["I. Consciousness as an unexplained residual","II. What a proof of 1 = 0 leaves unspecified","III. Verification costs and interpretive authority","IV. Questions we can test"],
    note5: ["I. Writing to a frozen model and the four resource constraints","II. Reading static trees and cross-token transport","III. Damping, stopping rules and four-bit quantization","IV. Inference control in decision coordinates"],
    note6: ["I. Developing an idea and writing a testable proposal","II. Hindsight leakage beyond keyword filters","III. When to sample again or defer","IV. Proposing, intervening and mapping"]
  };

  rail.innerHTML = `
    <div class="toc-track"><span></span></div>
    <div class="toc-head">
      <span class="toc-title"></span>
      <button type="button" aria-controls="toc-links" aria-expanded="false"></button>
      <span class="toc-current"></span>
      <span class="toc-percent"></span>
    </div>
    <div id="toc-links"></div>`;
  const list = rail.querySelector("#toc-links");
  const toggle = rail.querySelector("button");
  const current = rail.querySelector(".toc-current");
  const bar = rail.querySelector(".toc-track span");
  const percent = rail.querySelector(".toc-percent");
  let entries = [], active, frame;

  function add(parent, target, label, index) {
    const link = document.createElement("a");
    link.href = "#" + target.id;
    if (index != null) {
      const number = document.createElement("span");
      number.textContent = String(index).padStart(2, "0");
      link.append(number);
    }
    link.append(label);
    parent.append(link);
    entries.push({ link, target, label, chapter: link.closest(".toc-chapter") });
  }

  function group(parent, name) {
    const node = document.createElement("div");
    node.className = name;
    parent.append(node);
    return node;
  }

  function build() {
    const title = zh() ? "目录" : "Contents";
    rail.setAttribute("aria-label", title);
    rail.querySelector(".toc-title").textContent = title;
    toggle.textContent = title;
    list.replaceChildren();
    entries = [];
    active = null;
    if (paper) {
      add(list, main.querySelector(".paper-head"), zh() ? "概览与首页图" : "Overview & Hero", 0);
      main.querySelectorAll(".jump a").forEach((jump, i) => {
        add(list, document.getElementById(jump.hash.slice(1)), jump.lastChild.textContent, i+1);
        if (jump.hash !== "#fulltext") return;
        const chapters = group(list, "toc-chapters");
        let branch;
        main.querySelectorAll(".ft-body :is(h3,h4,h5,h6)").forEach((heading, j) => {
          heading.id ||= "heading-" + (j+1);
          if (heading.matches("h3")) {
            const label = zh() && sections[paper-1][heading.id.slice(3)];
            const chapter = group(chapters, "toc-chapter");
            add(chapter, heading, label || heading.textContent.trim());
            branch = group(chapter, "toc-branch");
            branch.id = "toc-" + heading.id;
            branch.hidden = true;
          } else {
            add(branch || chapters, heading, (zh() && subheads[heading.id]) || heading.textContent.trim());
          }
        });
        for (const branch of chapters.querySelectorAll(".toc-branch:not(:empty)")) {
          const button = document.createElement("button");
          button.setAttribute("aria-controls", branch.id);
          button.setAttribute("aria-expanded", "false");
          button.setAttribute("aria-label", (zh() ? "子目录：" : "Subsections: ") + branch.previousElementSibling.textContent);
          button.onclick = () => disclose(branch.parentElement, branch.hidden);
          branch.before(button);
        }
      });
    } else {
      const en = notes[location.pathname.split("/").pop().split(".")[0]];
      let branch;
      main.querySelectorAll(".note-article :is(h2,h3)").forEach((heading, i) => {
        heading.id = "sec-" + (i+1);
        const copy = heading.cloneNode(true);
        copy.querySelectorAll("annotation").forEach(node => node.remove());
        if (heading.matches("h2")) branch = null;
        else branch ||= group(list, "toc-sub");
        add(branch || list, heading, (!zh() && en?.[i]) || copy.textContent.trim());
      });
    }
    schedule();
  }

  function disclose(chapter, open) {
    const button = chapter?.querySelector("button");
    if (!button) return;
    button.setAttribute("aria-expanded", String(open));
    button.nextElementSibling.hidden = !open;
    button.disabled = open && button.nextElementSibling.contains(active?.link);
  }

  function follow() {
    if (!active || !list.clientHeight) return;
    const box = list.getBoundingClientRect();
    const rect = active.link.getBoundingClientRect();
    if (rect.top < box.top || rect.bottom > box.bottom) {
      list.scrollBy({ top: rect.top-box.top-box.height*.34, behavior: reduced.matches ? "instant" : "smooth" });
    }
  }

  function update() {
    frame = 0;
    const end = Math.max(1, document.documentElement.scrollHeight-innerHeight);
    const progress = Math.max(0, Math.min(1, scrollY/end));
    bar.style.transform = "scaleX(" + progress + ")";
    const value = Math.round(100*progress) + "%";
    if (percent.textContent !== value) percent.textContent = value;
    let next = entries[0];
    const line = mobile.matches ? 72 : 40;
    for (const item of entries) {
      if (!item.target.getClientRects().length) continue;
      if (item.target.getBoundingClientRect().top > line && scrollY < end-1) break;
      next = item;
    }
    if (!next || next === active) return;
    active?.link.removeAttribute("aria-current");
    if (active?.chapter !== next.chapter) disclose(active?.chapter, false);
    active = next;
    disclose(active.chapter, true);
    active.link.setAttribute("aria-current", "location");
    current.textContent = active.label;
    follow();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function expand(open) {
    toggle.setAttribute("aria-expanded", String(open));
    rail.classList.toggle("open", open);
    if (open) requestAnimationFrame(follow);
  }
  toggle.onclick = () => expand(!rail.classList.contains("open"));
  list.addEventListener("click", e => {
    if (e.target.closest("a")) expand(false);
  });
  rail.addEventListener("keydown", e => {
    if (e.key === "Escape" && rail.classList.contains("open")) {
      expand(false);
      toggle.focus();
    }
  });
  mobile.addEventListener("change", () => { expand(false); schedule(); });
  document.addEventListener("languagechange", build);
  document.addEventListener("fulltextready", build);
  window.addEventListener("scroll", schedule, {passive:true});
  window.addEventListener("resize", schedule);
  new ResizeObserver(schedule).observe(main);
  build();
})();
