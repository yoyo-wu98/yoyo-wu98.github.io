window.SITE_DATA = {
  papers: [
    {
      num: "01",
      title: "Volume-Rank Profiles, Variance Envelopes, and Changes of Optimizer",
      title_zh: "体积秩轮廓、方差包络与最优解相变",
      field: "High-Dimensional Probability · math.PR",
      pages: "53 pp.",
      pdf: "assets/papers/volume_rank_profiles.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/01_volume_rank_profiles",
      abstract:
        "Establishes sharp joint variance envelopes and stability prices between logarithmic density information and intrinsic volume-rank coordinates. Proves single loss of plateau optimality for root powers across d = 1..5 (all finite p > 1) and d = 6,7 (p in [2,8]), exposed heavy-tail extremizers with interval-certified 43-digit critical ratios, and a conditional two-variable chart selection theorem.",
      abstract_zh:
        "建立对数密度信息与内蕴体积秩坐标之间的紧联合方差包络与稳定价界；证明 d = 1..5（全有限 p > 1）与 d = 6,7（p 属于 [2,8]）上的单次平台失稳、43 位区间认证重尾极值与条件二维局部图选择定理。",
      verify: "Verified: 513 C++ jobs (12,931,320 leaves, 0 unresolved) · 180-dps mpmath.iv · 19 Lean 4 modules (740 axiom checks)",
      verify_zh: "核验：513 项 C++ 实机重跑（12,931,320 叶节点零未解）· 180 位区间认证 · 19 个 Lean 4 模块（740 次公理检查）",
    },
    {
      num: "02",
      title: "Fixed-Step Gradient Descent Minimax Recovery: Reversed Gram Cones, Chain 2..201, and Window [0.5317, 0.53691]",
      title_zh: "固定步长梯度下降 Minimax 恢复：反序 Gram 锥、2..201 有限链与无条件窗口 [0.5317, 0.53691]",
      field: "Convex Optimization · math.OC",
      pages: "24 pp.",
      pdf: "assets/papers/fixed_step_minimax_recovery.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/02_fixed_step_minimax_recovery",
      abstract:
        "Characterizes fixed-step gradient-descent minimax recovery on smooth convex classes via reversed Gram cones, certifies exact rational finite-horizon comparisons through N = 201 and a 300-digit order-14 threshold, and proves the unconditional asymptotic bounds 0.5317 <= liminf c_N <= limsup c_N <= 0.53691 via stride-2 Schur complements and delayed first-row convolution.",
      abstract_zh:
        "通过反序 Gram 锥刻画光滑凸类上固定步长梯度下降的最坏情况恢复，给出 N = 2..201 精确有理证书链与 300 位 14 阶阈值，并用步幅 2 Schur 补与延迟首行卷积无条件证明渐近窗口 [0.5317, 0.53691]。",
      verify: "Verified: 32.3 MB 5-file exact rational/integer certificate bundle · 199/199 chain checks PASS",
      verify_zh: "核验：32.3 MB 五文件精确有理/整数证书包 · 199/199 有限链全部通过",
    },
    {
      num: "03",
      title: "When to Stop Gaussian Selection: Matched Weights and Polynomial Certificates",
      title_zh: "高斯选择何时停止：匹配权重与多项式证书",
      field: "Polynomial Optimization & Info Theory · math.OC / cs.IT",
      pages: "19 pp.",
      pdf: "assets/papers/gaussian_selection_sos.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/03_gaussian_selection_sos",
      abstract:
        "Derives exact stopping rules, simultaneous measurement-and-selection rounding, and closed-form full-slot service-price inverses for matched-weight Gaussian selection, and bridges selection curvature floors to spherical sum-of-squares certificates including Robinson/Motzkin separation (degrees 6 to 8) and a degree-14 160-incidence W(3,3) signed plateau.",
      abstract_zh:
        "给出匹配权重高斯选择的精确停时、同步测量-选择舍入与全槽强制计费逆定价公式，并建立选择曲率下界与球面平方和（SoS）证书的精确对应，构造出基于 W(3,3) 160 关联的 14 次签名障碍平台。",
      verify: "Verified: Exact F_3^4 W(3,3) incidence algebra · 3,276 schedules · 160-dps quadrature PASS",
      verify_zh: "核验：F_3^4 上 W(3,3) 关联代数 · 3,276 排程穷举 · 160 位数值积分全通过",
    },
    {
      num: "04",
      title: "Gaussian Characterization by One-Step Logistic Deferral",
      title_zh: "一步逻辑延迟下的非参数高斯刻画",
      field: "Mathematical Statistics · math.ST / math.PR",
      pages: "12 pp.",
      pdf: "assets/papers/gaussian_logistic_deferral.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/04_gaussian_logistic_deferral",
      abstract:
        "Proves that matching the Gaussian one-step logistic deferral cutoff along two accumulating sequences of opposite signs characterizes the normal law starting from only a centered integrable distribution (without assuming symmetry or finite variance). Adds a smooth strongly log-concave finite-cutoff obstruction, a third-moment O(a^4) orientation law, and Student-t heavy-tail scaling.",
      abstract_zh:
        "证明在仅假设一阶矩有限且居中的前提下（无需对称性与有限方差），沿正负两条聚点序列匹配高斯一步逻辑延迟阈值即唯一锁定正态分布；并给出有限截断障碍、三阶矩 O(a^4) 定向律与 Student-t 重尾缩放律。",
      verify: "Verified: Chen-Paris (2017) Thm. 2 import + 120-dps exact checks PASS",
      verify_zh: "核验：Chen-Paris (2017) Thm. 2 导入 + 120 位精度全项检验通过",
    },
    {
      num: "05",
      title: "Posterior Covariance in Persuasion: Support, Spectral Floors, and Noisy Flags",
      title_zh: "贝叶斯说服中的后验协方差：支撑界、谱下界与噪声旗标",
      field: "Information Design & Contextuality · econ.TH / cs.IT",
      pages: "12 pp.",
      pdf: "assets/papers/posterior_covariance_persuasion.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/05_posterior_covariance_persuasion",
      abstract:
        "Characterizes the joint feasible region of revealed and residual posterior covariance matrices in multi-sender Bayesian persuasion, establishes a sharp 2n - 2 worst-case support bound and a semidefinite spectral-floor dual, and couples equilibrium contact sets to noisy common-flag cyclic contextuality (odd h >= 3).",
      abstract_zh:
        "刻画多发送者贝叶斯说服中显露与残差后验协方差的联合可行域，证明紧 2n - 2 最坏支撑界与半定谱下界对偶，并将均衡接触集精确连接到奇周期（h >= 3）噪声公共旗标语境性可辨识问题。",
      verify: "Verified: Exact Fraction arithmetic across joint ranges, star duals, and 875 gate tests PASS",
      verify_zh: "核验：精确有理数验证联合域、星形对偶与 875 组门控用例全部通过",
    },
    {
      num: "06",
      title: "Thin-Shell Variance in Affine Position: Polygonal Minima and Simplex Face Cuts",
      title_zh: "仿射各向同性位置下的薄壳方差：多边形极小值与单纯形面截断",
      field: "Convex Geometry · math.MG / math.FA",
      pages: "21 pp.",
      pdf: "assets/papers/affine_thin_shell_variance.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/06_affine_thin_shell_variance",
      abstract:
        "Studies the normalized thin-shell variance S_2(K) = Var(|X|^2)/d of isotropic convex bodies: exact planar polar deficits, sharp 4/5 centrally symmetric ceiling via a 12,870-word noncrossing determinant expansion, explicit disproof of Steiner symmetrization monotonicity, global polygonal minima through seven sides, Platonic and l_p-ball expansions, exact d-dimensional simplex face-cut stability, and barycentric alpha-concave extremizers.",
      abstract_zh:
        "研究各向同性凸体归一化薄壳方差 S_2(K) = Var(|X|^2)/d：平面极矩亏格、经由 12,870 词无交叉展开的中心对称 4/5 紧上界、Steiner 对称化单调性反例、七边形内无对称全局极小值、柏拉图体与 l_p 球展开及任意维单纯形面截断稳定性。",
      verify: "Verified: Live <7s reconstruction from zero data files (150+1, 53+2, 100+3 leaves; 28,561 Hessians)",
      verify_zh: "核验：零外部数据文件 7 秒内全量实时重构（150+1 / 53+2 / 100+3 叶节点与 28,561 整数 Hessian）",
    },
  ],

  notes: [
    {
      num: "01",
      en: "Observation limits and mean reversion in recursive self-improvement",
      summary: "Why closed-loop training returns to familiar observations, and how external checks can change what a model learns.",
      title: "特征矩阵、观测视角边界与 AI 递归自改进（RSI）的均值回归困境",
      href: "notes/note1.html",
      desc: "从线性算子不变子空间与观测核出发，厘清为什么纯闭环自训练只能向已有视角均值回归，以及外部刚性验证器如何打破锁定。",
    },
    {
      num: "02",
      en: "Underfitting in sampling, overfitting in post-training",
      summary: "The trade-off between robustness and exploration in top-k sampling, best-of-N selection, and cascaded routing.",
      title: "欠拟合采样 + 过拟合后训练：稳健性与探索性的硬数学张力",
      href: "notes/note2.html",
      desc: "拆解 Top-k 采样、后训练方差坍缩、Best-of-N 边际天花板与偏斜分布下级联路由校准失效的共同几何根源。",
    },
    {
      num: "03",
      en: "Beyond parameter counts: four limits on model capability",
      summary: "What a 237-line program suggests about code priors, parameter count, computation, and data quality.",
      title: "237 行纯代码击败 AlexNet 背后：代码先验、参数量、算力与数据质量的“四元能力边界”",
      href: "notes/note3.html",
      desc: "跳出单变量参数 Scaling 视角，提出面向“越来越小但越来越智能”模型的四元资源守恒框架与下一阶段实证路线。",
    },
  ],
};
