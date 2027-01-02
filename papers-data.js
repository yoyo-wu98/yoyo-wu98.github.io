window.SITE_DATA = {
  author: {
    name: "Shuang (Yoyo) Wu",
    en: "Shuang (Yoyo) Wu · Bank of China",
    zh: "吴双（Shuang (Yoyo) Wu） · 中国银行",
  },
  papers: [
    {
      num: "01",
      short: "Volume-Rank Profiles",
      short_zh: "体积秩轮廓",
      summary: "Two densities with the same information variance can have different log ranks. Shifted and truncated gamma laws give the sharp limits.",
      summary_zh: "信息方差相同的密度可以有不同的对数体积秩方差。平移与截断伽马分布给出两条紧边界。",
      check: "513 interval jobs · 19 Lean modules",
      check_zh: "513 项区间计算 · 19 个 Lean 模块",
      views: ["Joint variance envelope", "Plateau loss & tail ratios"],
      views_zh: ["联合方差包络", "平台失稳与重尾比值"],
      results: ["At fixed Var I, the lower boundary comes from r(t) = c + t and the upper from r(t) = min(t, ℓ). Every intermediate value occurs.", "For r(t) = c + t¹⁄ᵖ, the plateau loses optimality once for d ≤ 5 and finite p > 1, and for d = 6, 7 when 2 ≤ p ≤ 8. The two tail ratios belong to separate optimization problems."],
      results_zh: ["固定 Var I 时，下界来自 r(t) = c + t，上界来自 r(t) = min(t, ℓ)，中间值均可实现。", "当 d ≤ 5 且 p > 1 有限，或 d = 6, 7 且 2 ≤ p ≤ 8 时，平台仅失去一次最优性。两项重尾比值对应不同的优化问题。"],
      title: "Volume-Rank Profiles, Variance Envelopes, and Changes of Optimizer",
      title_zh: "体积秩轮廓、方差包络与最优解相变",
      field: "High-Dimensional Probability · math.PR",
      pages: "59 pp.",
      date: "2026-12-30",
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
      short: "Fixed-Step Minimax Recovery",
      short_zh: "固定步长极小极大恢复",
      summary: "Can past gradients improve on the final iterate? Reversing the order of the Gram matrix gives a test for whether this is possible.",
      summary_zh: "利用过去的梯度，能否改进最后一次迭代的结果？把 Gram 矩阵的行列顺序反过来，就能检验是否可行。",
      check: "199 rational certificates · 300 decimal places at N = 14",
      check_zh: "199 组有理证书 · N = 14 的 300 位小数区间",
      views: ["Finite chain & limit window", "Reversed Gram trajectory"],
      views_zh: ["有限链与渐近窗口", "反序 Gram 轨迹"],
      results: ["With d ≥ N + 1 and s = 2/(1 + q), the last iterate attains minimax squared loss h²ᴺ exactly when the cone is feasible. Below the threshold, a linear correction improves it.", "The thresholds increase strictly from N = 2 to 201. For cₙ = N(1 − h∗), the liminf is at least 0.5317 and the limsup at most 0.53691. Convergence is not assumed."],
      results_zh: ["当 d ≥ N + 1、s = 2/(1 + q) 时，最后迭代的平方损失 h²ᴺ 达到极小极大值当且仅当锥约束可行。阈值以下可用线性校正改进。", "从 N = 2 到 201，阈值严格递增。cₙ = N(1 − h∗) 的下极限至少为 0.5317，上极限至多为 0.53691，尚不假定收敛。"],
      title: "Fixed-Step Gradient Descent Minimax Recovery: Reversed Gram Cones, Chain 2 to 201, and Window [0.5317, 0.53691]",
      title_zh: "固定步长梯度下降 Minimax 恢复：反序 Gram 锥、2 至 201 有限链与无条件窗口 [0.5317, 0.53691]",
      field: "Convex Optimization · math.OC",
      pages: "25 pp.",
      date: "2026-12-28",
      pdf: "assets/papers/fixed_step_minimax_recovery.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/02_fixed_step_minimax_recovery",
      abstract:
        "Characterizes fixed-step gradient-descent minimax recovery on smooth convex classes via reversed Gram cones, certifies exact rational finite-horizon comparisons through N = 201 and a 300-digit order-14 threshold, and proves the unconditional asymptotic bounds 0.5317 <= liminf c_N <= limsup c_N <= 0.53691 via stride-2 Schur complements and delayed first-row convolution.",
      abstract_zh:
        "通过反序 Gram 锥刻画光滑凸类上固定步长梯度下降的最坏情况恢复，给出 N = 2 至 201 精确有理证书链与 300 位 14 阶阈值，并用步幅 2 Schur 补与延迟首行卷积无条件证明渐近窗口 [0.5317, 0.53691]。",
      verify: "Exact rational and integer certificates: 32.3 MB in 5 files. Chain checks passed: 199/199.",
      verify_zh: "精确有理数与整数证书共 5 个文件，32.3 MB。链式核验通过 199/199 项。",
    },
    {
      num: "03",
      short: "When to Stop Gaussian Selection",
      short_zh: "高斯选择何时停止",
      summary: "With the same Gaussian scores, a fourth draw gives the same result as the third under one penalty and improves the result under the other.",
      summary_zh: "高斯评分相同时，一种惩罚下第四次抽样与第三次持平，另一种惩罚下第四次结果更好。",
      check: "40 points · 160 incidences · 3,276 schedules",
      check_zh: "40 个点 · 160 个关联 · 3,276 种排程",
      views: ["Stopping rule & service price", "W(3,3) incidence geometry"],
      views_zh: ["停止规则与服务价格", "W(3,3) 关联几何"],
      results: ["With full slots and unit prices, Cⱼ = 2j. At cap 8, degree six cannot rule out four draws. Degree eight recovers the Robinson tie at three and four, and the strict Motzkin gain at four.", "The signed incidence construction has RH₀ ≥ 1/(8 · 160²) on the sphere. Its degree 14 sum of squares relaxation still returns zero."],
      results_zh: ["满槽单位定价下 Cⱼ = 2j。预算为 8 时，六次松弛无法排除第四次抽样。八次证书恢复 Robinson 三四次持平与 Motzkin 第四次严格增益。", "球面上的带符号关联构造满足 RH₀ ≥ 1/(8 · 160²)，但十四次平方和松弛仍给出零。"],
      title: "When to Stop Gaussian Selection: Matched Weights and Polynomial Certificates",
      title_zh: "高斯选择何时停止：匹配权重与多项式证书",
      field: "Polynomial Optimization & Info Theory · math.OC / cs.IT",
      pages: "28 pp.",
      date: "2026-12-30",
      pdf: "assets/papers/gaussian_selection_sos.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/03_gaussian_selection_sos",
      abstract:
        "Derives exact stopping rules, simultaneous measurement-and-selection rounding, and closed-form full-slot service-price inverses for matched-weight Gaussian selection, and bridges selection curvature floors to spherical sum-of-squares certificates including Robinson/Motzkin separation (degrees 6 to 8) and a degree-14 160-incidence W(3,3) signed plateau.",
      abstract_zh:
        "给出匹配权重高斯选择的精确停时、同步测量-选择舍入与全槽强制计费逆定价公式，并建立选择曲率下界与球面平方和（SoS）证书的精确对应，构造出基于 W(3,3) 160 关联的 14 次签名障碍平台。",
      verify: "Checked exact F_3^4 W(3,3) incidence algebra, 3,276 schedules and 160-dps quadrature.",
      verify_zh: "已核对 F_3^4 W(3,3) 的精确关联代数、3,276 种排程和 160 位小数精度的数值积分。",
    },
    {
      num: "04",
      short: "Gaussian Logistic Deferral",
      short_zh: "高斯逻辑延迟",
      summary: "Matching the Gaussian cutoff along two sequences approaching zero from opposite sides identifies the law, even without assuming a variance.",
      summary_zh: "从两侧趋零的两列偏移若都匹配高斯阈值，即可确定分布，无须预设方差存在。",
      check: "120-digit checks · Student tail quadrature",
      check_zh: "120 位核验 · Student 尾部积分",
      views: ["Cutoff discrepancy"],
      views_zh: ["阈值偏差"],
      results: ["The cutoff solves E[U tanh(bU/2)] = |E U|. For a centered integrable payoff, matching 2|a|/v on both sequences forces the normal law. Under symmetry one sequence suffices.", "With a finite absolute third moment, b₊ − b₋ = 16 M₃ a⁴/(3 v⁴) + o(a⁴). Standard Student laws with ν ≤ 2 have no finite variance, so the unit Gaussian is only a reference."],
      results_zh: ["阈值满足 E[U tanh(bU/2)] = |E U|。居中可积的收益在两列偏移上匹配 2|a|/v 时必服从正态分布。对称时一列即可。", "绝对三阶矩有限时，b₊ − b₋ = 16 M₃ a⁴/(3 v⁴) + o(a⁴)。标准 Student 分布在 ν ≤ 2 时方差无穷，此时单位高斯仅作参照。"],
      title: "Gaussian Characterization by One-Step Logistic Deferral",
      title_zh: "一步逻辑延迟下的非参数高斯刻画",
      field: "Mathematical Statistics · math.ST / math.PR",
      pages: "15 pp.",
      date: "2026-12-30",
      pdf: "assets/papers/gaussian_logistic_deferral.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/04_gaussian_logistic_deferral",
      abstract:
        "For a centered distribution with finite first moment, matching the Gaussian one-step logistic deferral cutoff along two sequences approaching zero from opposite sides identifies the normal law. No symmetry or finite variance is required. We also give a smooth strongly log-concave counterexample for finitely many cutoffs, an O(a^4) directional rule using the third moment and a scaling rule for Student-t tails.",
      abstract_zh:
        "对均值为零且一阶矩有限的分布，若沿正负两侧趋零的两列偏移都匹配高斯一步逻辑延迟阈值，就能确定它是正态分布，无需假设对称或方差有限。论文还给出有限个阈值下的光滑强对数凹反例、由三阶矩确定方向的 O(a^4) 规律和 Student-t 尾部缩放规律。",
      verify: "Chen-Paris (2017), Theorem 2 imported. Exact checks at 120 decimal places passed.",
      verify_zh: "已引入 Chen-Paris（2017）定理 2。120 位小数精度的核验通过。",
    },
    {
      num: "05",
      short: "Posterior Covariance & Noisy Flags",
      short_zh: "后验协方差与噪声旗标",
      summary: "A star of posterior beliefs makes the support bound sharp. On an odd cycle, a shared noisy flag can leave a whole interval of contextual fractions.",
      summary_zh: "星形后验构造达到支撑界。奇环上的共享噪声旗标可能使语境比例只确定到一个区间。",
      check: "Exact rational checks · 875 gate tests",
      check_zh: "精确有理运算 · 875 组门控核验",
      views: ["Joint covariance & support", "Noisy flags on odd cycles"],
      views_zh: ["联合协方差与支撑", "奇环噪声旗标"],
      results: ["Revealed and residual covariance sum to the prior covariance. The star attains the sharp 2n − 2 atom cost at full spoke weight. A semidefinite dual certifies the best common floor.", "For h negative edges, the contextual fraction is E[max(0, hT − h + 1)]. At h = 3, t = 1/2 and r = 1/6, changing the contact set narrows [0, 1/4] to {1/12}."],
      results_zh: ["显露与残差协方差之和等于先验协方差。星形辐条取满权重时达到 2n − 2 个原子的紧界，半定对偶给出最优公共谱下界。", "有 h 条负边时语境比例为 E[max(0, hT − h + 1)]。当 h = 3、t = 1/2、r = 1/6 时，改变接触集可把区间 [0, 1/4] 缩小为单点 {1/12}。"],
      title: "Posterior Covariance in Persuasion: Support, Spectral Floors, and Noisy Flags",
      title_zh: "贝叶斯说服中的后验协方差：支撑界、谱下界与噪声旗标",
      field: "Information Design & Contextuality · econ.TH / cs.IT",
      pages: "25 pp.",
      date: "2026-12-30",
      pdf: "assets/papers/posterior_covariance_persuasion.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/05_posterior_covariance_persuasion",
      abstract:
        "Characterizes the joint feasible region of revealed and residual posterior covariance matrices in multi-sender Bayesian persuasion, establishes a sharp 2n - 2 worst-case support bound and a semidefinite spectral-floor dual, and couples equilibrium contact sets to noisy common-flag cyclic contextuality (odd h >= 3).",
      abstract_zh:
        "刻画多发送者贝叶斯说服中显露与残差后验协方差的联合可行域，证明紧 2n - 2 最坏支撑界与半定谱下界对偶，并将均衡接触集精确连接到奇周期（h >= 3）噪声公共旗标语境性可辨识问题。",
      verify: "Exact Fraction checks passed for joint ranges, star duals and 875 gate tests.",
      verify_zh: "联合取值范围、星形构造的对偶问题和 875 项门控测试均通过 Fraction 精确核验。",
    },
    {
      num: "06",
      verifier: "verify_release.py",
      short: "Affine Thin-Shell Variance",
      short_zh: "仿射薄壳方差",
      summary: "Regular polygons minimize thin-shell variance through seven sides. Centering parallel chords can either raise or lower the variance.",
      summary_zh: "三至七边形中，正多边形达到薄壳方差最小值。将平行弦居中，方差既可升高，也可降低。",
      check: "28,561 integer Hessians · exact Steiner comparisons",
      check_zh: "28,561 个整数 Hessian · Steiner 精确比较",
      views: ["Planar polygons & Steiner", "Platonic solids & ℓₚ balls"],
      views_zh: ["平面多边形与 Steiner 对称化", "正多面体与 ℓₚ 球"],
      results: ["In isotropic position S₂ = Var(‖X‖²)/d. The regular polygon formula holds for every n ≥ 3. Global minimality is proved through n = 7. The 4/5 ceiling requires central symmetry in the plane.", "The ball is lowest among the six three-dimensional examples. At p = 2 the power ball has S₂ = 4/(d + 4); as p tends to infinity the limit is 4/5."],
      results_zh: ["各向同性位置下 S₂ = Var(‖X‖²)/d。正多边形公式适用于所有 n ≥ 3，全局极小性证明至 n = 7。平面 4/5 上界要求中心对称。", "三维六个例子中球体最低。p = 2 时 S₂ = 4/(d + 4)，p 趋于无穷时极限为 4/5。"],
      title: "Thin-Shell Variance in Affine Position: Polygonal Minima and Simplex Face Cuts",
      title_zh: "仿射各向同性位置下的薄壳方差：多边形极小值与单纯形面截断",
      field: "Convex Geometry · math.MG / math.FA",
      pages: "18 pp.",
      date: "2026-12-30",
      pdf: "assets/papers/affine_thin_shell_variance.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/06_affine_thin_shell_variance",
      abstract:
        "Studies the normalized thin-shell variance S_2(K) = Var(|X|^2)/d of isotropic convex bodies: exact planar polar deficits, sharp 4/5 centrally symmetric ceiling via a 12,870-word noncrossing determinant expansion, explicit disproof of Steiner symmetrization monotonicity, global polygonal minima through seven sides, Platonic and l_p-ball expansions, exact d-dimensional simplex face-cut stability, and barycentric alpha-concave extremizers.",
      abstract_zh:
        "研究各向同性凸体归一化薄壳方差 S_2(K) = Var(|X|^2)/d：平面极矩亏格、经由 12,870 词无交叉展开的中心对称 4/5 紧上界、Steiner 对称化单调性反例、七边形内无对称全局极小值、柏拉图体与 l_p 球展开及任意维单纯形面截断稳定性。",
      verify: "Verified: Reconstruction from zero data files (150+1, 53+2, 100+3 leaves; 28,561 Hessians)",
      verify_zh: "核验：零外部数据文件重构（150+1 / 53+2 / 100+3 叶节点与 28,561 整数 Hessian）",
    },
    {
      short: "Cochain Interleaving",
      short_zh: "上链交错距离",
      title_zh: "从上链秩侵蚀到取整延拓的交错距离",
      field: "Applied Topology & Representation Theory · math.AT / math.RT",
      pages: "14 pp.",
      summary: "How much can cochain data change a rank table, and what does the table miss? We bound rank loss sharply by the costs of restricting cycles, changing the map and enlarging boundaries.",
      summary_zh: "上链数据能让秩表改变多少？秩表又遗漏了什么？限制闭链、改变映射和扩大边界的三项代价给出秩损失的紧界。",
      check: "27 sharp triples · 192 shift cases",
      check_zh: "27 组三元等号例 · 192 种平移情形",
      views: ["Floor extensions", "Rank erosion"],
      views_zh: ["取整延拓", "秩侵蚀"],
      results: ["For every triple of nonnegative integers (c, a, b) there are cochain maps with these costs and ρ − ρ′ = c + a + b.", "Distinct isomorphism classes have distance one in the four-arm family (|𝔽| ≥ 3) and in the five-arm family at fixed dimension over any field."],
      results_zh: ["对任意非负整数三元组 (c, a, b)，存在具有这些代价的上链映射，使 ρ − ρ′ = c + a + b。", "四臂族（|𝔽| ≥ 3）和任意域上固定维数的五臂族中，不同同构类之间的距离均为 1。"],
      verify: "Rational examples and grids of points and shifts, not all fields or all real shifts.",
      verify_zh: "核验有理数例子和有理网格上的点与平移，不覆盖所有域或全部实数平移。",
      shortPaper: true,
      num: "01",
      slug: "short01",
      verifier: "verify_short1.py",
      date: "2026-12-30",
      title: "From Cochain Rank Erosion to Interleavings of Floor Extensions",
      pdf: "assets/papers/cochain_interleaving.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/short_papers/01_cochain_interleaving",
      abstract: "How much can cochain data change a rank table, and what does the table miss? We bound rank loss sharply by the costs of restricting cycles, changing the map and enlarging boundaries. The resulting rank tests on shifted windows are necessary for interleaving but cannot distinguish modules with equal tables. For floor extensions we give an exact lattice criterion at every real shift: the integer part shifts the morphisms, and the fractional part determines whether their composites are tested one step later. We use it to compute all pairwise distances in two known grid families with constant ranks and identical line barcodes. Distinct isomorphism classes have distance one in the four-arm family ($|\\mathbb F|\\ge3$) and in the five-arm family at fixed dimension over any field.",
      abstract_zh: "上链数据能让秩表改变多少？秩表又遗漏了什么？限制闭链、改变映射和扩大边界的代价给出秩损失的紧界。平移窗口上的秩检验是交错的必要条件，却无法区分秩表相同的模。取整延拓在任意实数平移下都有精确的格点判据：整数部分平移态射，小数部分决定复合映射是否在下一步检验。两个已知网格族各自有相同的秩和直线条形码。四臂族（域至少有三个元素）和任意域上固定维数的五臂族中，不同同构类之间的距离均为一。",
    },
    {
      short: "Block Non-Normal Horizons",
      short_zh: "块非正规流时域",
      title_zh: "块非正规流的紧不变图阈值与隐藏返回时域",
      field: "Dynamical Systems & Control · math.DS / math.OC",
      pages: "10 pp.",
      summary: "At fixed r = γ/μ > 1, the dimensionless time μτ(ε) to reach a fixed tolerance ε > 0 grows linearly in n, while σ/μ decays exponentially.",
      summary_zh: "固定 r = γ/μ > 1，达到给定容差 ε > 0 的无量纲时间随 n 线性增长，不变图阈值 σ/μ 却呈指数衰减。",
      check: "900 minor signs · exact cut brackets",
      check_zh: "900 个子式符号 · 阈值精确夹逼",
      views: ["Hidden return", "Scaling laws"],
      views_zh: ["隐藏返回", "尺度分离"],
      results: ["At equality a weighted past can fail to exist even when graphs persist. Above the cut a linear reaction can exclude even discontinuous graphs.", "For n ≥ 2 and γ > 0, observing the two ends of J yields a first nonzero power defect at order n."],
      results_zh: ["在临界值处，不变图仍可存在，但加权过去轨道可能不存在。超过阈值后，线性反应项甚至能排除不连续的不变图。", "当 n ≥ 2 且 γ > 0 时，观测 J 的两个端点，首次非零的幂缺陷出现在 n 阶。"],
      verify: "Integer and rational arithmetic check Example 3.2 and finite instances of the identities. Floating-point checks of gains, crossings and asymptotic formulas are diagnostics only.",
      verify_zh: "用整数和有理数核验例 3.2 与恒等式的有限实例。增益、穿越时间及渐近公式的浮点检验仅作诊断。",
      shortPaper: true,
      num: "02",
      slug: "short02",
      verifier: "verify_short2.py",
      date: "2026-12-28",
      title: "Sharp Invariant-Graph Thresholds and Hidden-Return Horizons for Block Non-Normal Flows",
      pdf: "assets/papers/block_nonnormal_horizons.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/short_papers/02_block_nonnormal_horizons",
      abstract: "For a scalar neutral mode coupled to a Jordan block $J=-\\mu I+\\gamma S$ of size $n+1$, with decay $\\mu>0$ and shear $\\gamma\\ge0$, we determine the largest open Lipschitz ball guaranteeing a forward invariant graph over the scalar axis. Its radius $\\sigma$ balances two weighted gains. At equality a weighted past can fail to exist even when graphs persist. Above the cut a linear reaction can exclude even discontinuous graphs. For $n\\ge2$ and $\\gamma>0$, observing the two ends of $J$ yields a first nonzero power defect at order $n$. At fixed $r=\\gamma/\\mu>1$, the dimensionless time $\\mu\\tau_\\varepsilon$ to reach a fixed tolerance $\\varepsilon>0$ grows linearly in $n$, while $\\sigma/\\mu$ decays exponentially. At fixed size we relate the cut to an extremal Gramian quotient in the large-shear limit.",
      abstract_zh: "对耦合到 n + 1 阶若尔当块的标量中性模态，确定保证标量轴上存在前向不变图的最大开利普希茨球。其半径 σ 平衡两个加权增益。临界值处即使不变图存在，也可能没有加权过去轨道。超过阈值后，线性反应项甚至能排除不连续的图。当 n ≥ 2 且 γ > 0，观测两端得到的首个非零幂缺陷为 n 阶。固定 r > 1，达到固定容差的无量纲时间线性增长，σ/μ 指数衰减。固定维数时，大剪切极限下的阈值与极值格拉姆商相关。",
    },
    {
      short: "Rotating Simplex Reversals",
      short_zh: "旋转单纯形多峰反转",
      title_zh: "单一频率依赖驱动下的压缩多峰旋转单纯形动力学",
      field: "Nonlinear Dynamics · math.DS",
      pages: "11 pp.",
      summary: "In a three-type selection map, the middle frequency alone sets every fitness ratio. We show that this frequency can have infinitely many strict local maxima and minima even though all orbits converge to a unique fixed point.",
      summary_zh: "在三类型选择映射中，中间类型的频率决定所有适应度比。尽管全部轨道都收敛到唯一不动点，该频率仍可出现无穷多个严格局部极大值和极小值。",
      check: "307 signed increments · 20 rounding checks",
      check_zh: "307 个增量定号 · 20 个舍入区间",
      views: ["Frequency reversals", "Phase spiral"],
      views_zh: ["频率反转", "相平面螺旋"],
      results: ["For retention 0 < c < 1/10, one step brings the entire simplex into a region of strict contraction.", "Starting from the uniform law, for all but at most countably many retentions the increments rotate and their middle components never vanish.", "Rational enclosures certify peaks at times 65 and 131 for c = 0.05 and 0.09."],
      results_zh: ["当保留率 0 < c < 1/10 时，一步就将整个单纯形映入严格压缩区域。", "从均匀分布出发，除至多可数个保留率外，增量持续旋转且中间分量始终非零。", "当 c = 0.05 和 0.09 时，有理区间认证了第 65 和 131 步的峰值。"],
      verify: "The finite certificates do not decide whether either tested retention belongs to the exceptional set.",
      verify_zh: "有限证书无法判定两个受检保留率是否属于例外集。",
      shortPaper: true,
      num: "03",
      slug: "short03",
      verifier: "verify_short3.py",
      date: "2026-12-30",
      title: "Contracting Multi-Peak Rotating Simplex Dynamics Under a Single Frequency-Dependent Driver",
      pdf: "assets/papers/rotating_simplex_reversals.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/short_papers/03_rotating_simplex_reversals",
      abstract: "In a three-type selection map, the middle frequency alone sets every fitness ratio. We show that this frequency can have infinitely many strict local maxima and minima even though all orbits converge to a unique fixed point. For retention $0<c<1/10$, one step brings the entire simplex into a region of strict contraction. Starting from the uniform law, for all but at most countably many retentions the increments rotate and their middle components never vanish. The proof uses the orbit without refresh to rule out identically zero increments. Rational enclosures certify peaks at times $65$ and $131$ for $c=0.05$ and $0.09$.",
      abstract_zh: "在三类型选择映射中，中间类型的频率决定所有适应度比。尽管全部轨道都收敛到唯一不动点，该频率仍可出现无穷多个严格局部极大值和极小值。当保留率 0 < c < 1/10 时，一步就将整个单纯形映入严格压缩区域。从均匀分布出发，除至多可数个保留率外，增量持续旋转且中间分量始终非零。当 c = 0.05 和 0.09 时，有理区间认证了第 65 和 131 步的峰值。",
    },
    {
      short: "Sphere Heat Varentropy",
      short_zh: "球面热流信息方差",
      title_zh: "二维球面上的三模态热流信息方差反转",
      field: "Differential Geometry & Probability · math.DG / math.PR",
      pages: "5 pp.",
      summary: "On the unit two-sphere we construct a positive heat flow for which the variance of the log density under the evolving law decreases, increases, and decreases again.",
      summary_zh: "在单位二维球面上构造正热流，使对数密度在演化分布下的方差先减小、再增大、随后又减小。",
      check: "8,192 cells · three certified derivative signs",
      check_zh: "8,192 个区间 · 三个时刻的导数定号",
      views: ["Mode competition", "Zonal density"],
      views_zh: ["模态竞争", "纬向密度"],
      results: ["The initial density is a polynomial in the height with nonconstant Legendre degrees 2, 14, and 16.", "In contrast, heat flow along a single eigendirection on any closed Riemannian manifold admits at most one reversal, and this bound is sharp."],
      results_zh: ["初始密度是高度的多项式，非恒定勒让德项的次数为 2、14、16。", "在任意闭黎曼流形上，沿单一特征方向的热流至多出现一次反转，且此界可达。"],
      verify: "We certify positivity and three strict derivative signs by enclosing the integrands on a finite partition.",
      verify_zh: "在有限分割上包围被积函数，认证正性和三个时刻导数的严格符号。",
      shortPaper: true,
      num: "04",
      slug: "short04",
      verifier: "verify_short4.py",
      date: "2026-12-28",
      title: "Three-Mode Heat Varentropy Reversals on the Two-Sphere",
      pdf: "assets/papers/sphere_heat_entropy_reversals.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/short_papers/04_sphere_heat_entropy_reversals",
      abstract: "On the unit two-sphere we construct a positive heat flow for which the variance of the log density under the evolving law decreases, increases, and decreases again. The initial density is a polynomial in the height with nonconstant Legendre degrees $2$, $14$, and $16$. We certify positivity and three strict derivative signs by enclosing the integrands on a finite partition. In contrast, heat flow along a single eigendirection on any closed Riemannian manifold admits at most one reversal, and this bound is sharp.",
      abstract_zh: "在单位二维球面上构造正热流，使对数密度在演化分布下的方差先减小、再增大、随后又减小。初始密度是高度的多项式，非恒定勒让德项的次数为 2、14、16。在有限分割上包围被积函数，认证正性和三个时刻导数的严格符号。在任意闭黎曼流形上，沿单一特征方向的热流至多出现一次反转，且此界可达。",
    },
    {
      short: "Freezing & Local Volume Ranks",
      short_zh: "冻结与局部体积秩",
      title_zh: "幂次趋零的球体中的冻结与体积秩的局部几何",
      field: "High-Dimensional Probability · math.PR / math.MG, math.FA",
      summary: "The radius can concentrate even when the relative mean-square test fails. Below a second threshold, a few coordinates keep a nonvanishing share of the energy.",
      summary_zh: "半径已经集中时，相对均方检验仍可能不通过。低于另一阈值时，少数坐标所占的能量比例不会趋于零。",
      views: ["Freezing windows", "Local rank edges"],
      views_zh: ["冻结窗口", "局部秩边界"],
      results: ["As γ increases, the typical squared radius recovers at h = 2 − log 3. Mean-square concentration waits until c = log(5⁵/3⁶). Below h, positive limiting γ gives Poisson–Dirichlet shares; at zero, one coordinate carries the entire limiting share.", "For negative Borell powers, a clipped projection gives the lower local edge. In dimension two the shifted ray has a positive fractional correction near integrability."],
      results_zh: ["γ 增大时，典型半径平方在 h = 2 − log 3 处恢复，均方集中要等到 c = log(5⁵/3⁶)。当极限 γ 介于 0 与 h 之间时，份额服从泊松–狄利克雷极限律；极限为零时，全部份额集中在一个坐标上。", "负 Borell 幂下，截断投影给出局部下边界。二维情形中，平移射线在可积临界附近有正的分数幂修正。"],
      abstract_zh: "对幂次趋零的各向同性幂球，研究归一化半径平方、相对方差与有序能量份额。均方集中和典型半径的临界窗口分别呈指数与高斯轮廓。进一步刻画负 Borell 幂下的局部体积秩方差边界，给出有限列表逼近的代价、角向尖锐例子及主动极 Steiner 运动的异号例子。",
      check: "312 checks · byte-identical replay",
      check_zh: "312 项核验 · 逐字节复核",
      verify: "The CPU verifier checks identities, projection fits, finite-scale examples and rational polygon data. Its JSON binds the TeX, PDF and script. Use --check to compare the frozen bytes.",
      verify_zh: "CPU 脚本核对恒等式、投影拟合、有限尺度示例及多边形有理数据。JSON 绑定 TeX、PDF 与脚本；加 --check 逐字节复核。",
      num: "07",
      slug: "paper07",
      date: "2026-12-30",
      author: "Shuang (Yoyo) Wu · Bank of China",
      title: "Freezing in shrinking-power balls and the local geometry of volume ranks",
      pages: "12 pp.",
      abstract: "For isotropic uniform volume on $B_{p_d}^d$, let $a=1/p_d\\to\\infty$, $Q=|X|^2/d$ and $\\gamma_d=(\\log d)/a$. While $S=d\\operatorname{Var} Q$ always diverges, relative mean-square concentration and typical radius change at distinct values $c=\\log(5^5/3^6)$ and $h=2-\\log3$ of $\\gamma_d$, on widths $a^{-1}$ and $a^{-1/2}$. The respective profiles are exponential and Gaussian. For $\\gamma_d\\to\\gamma\\in(0,h)$, $Q$ vanishes in probability but ranked energy shares converge in $\\ell^1$ in law to $\\mathrm{PD}((r-1)/2,0)$, $r-1-\\log r=\\gamma$, $r>1$. A single share takes all the energy in probability exactly when $\\gamma_d\\to0$.\n\nFor negative Borell powers we determine both local rank-variance edges at vanishing varentropy by projections. The shifted ray misses the lower edge, with a fractional-power correction near integrability. Finite lists give a density theorem, not an efficient solver: their log size is asymptotic to $2n^4\\log n$ for error modulus of order $n^{-\\min(1,m-d)}\\log^2 n$ at fixed finite $m$. A geometric supplement gives sharp angular examples and opposite signs for active polar Steiner motion on polygons.",
      pdf: "assets/papers/nonconvex_highdim_geometry.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/07_nonconvex_highdim_geometry",
      verifier: "anc/verify_nonconvex_geometry.py",
    },
    {
      short: "The Plateau Switch & Simplex Stability",
      short_zh: "平台切换与单纯形稳定性",
      title_zh: "体积秩的高维切换与单纯形的局部稳定性",
      field: "Convex Geometry · math.MG / math.PR, math.FA",
      summary: "When does adding a bend improve on a flat segment? A change of scale turns this into a convex optimization problem. Near a simplex, the drop in the fourth moment measures how much volume moved.",
      summary_zh: "何时增加一个折点比保留平段更好？调整尺度后可用凸优化确定切换点。在单纯形附近，四阶矩的减少量能衡量移走了多少体积。",
      views: ["Competing knot", "Simplex & cube"],
      views_zh: ["竞争折点", "单纯形与立方体"],
      results: ["For each fixed finite p > 1 and sufficiently large d, the plateau loses optimality exactly once. Its threshold has scale d⁻³ᐟ²; the limiting knot is unique.", "After whitening, the local deficit is comparable to the least relative symmetric difference from a simplex. A vertex cut forces exponent d in the sandwich distance."],
      results_zh: ["对固定有限 p > 1，维数充分大时平台恰好失去一次最优性。阈值的尺度为 d⁻³ᐟ²，极限折点唯一。", "白化后，局部亏量与到单纯形的最小相对对称差同阶。顶角切割说明夹逼距离的幂次 d 不可降低。"],
      abstract_zh: "确定高维根幂平台的唯一切换位置和竞争折点的极限问题，推导对数凹联合范围两条边界的次阶展开。对均匀测度，证明单纯形附近仿射四阶矩亏量与最小相对对称差双侧可比，并分析切割变分、立方体边界层、球稳定性及旋转平均边际的最佳指数。",
      check: "24 matched knots · 12 roots",
      check_zh: "24 个匹配折点 · 12 个根",
      verify: "Independent split quadrature checks 24 knots. The finite regression also covers exact cuts, 19,900 beta pairs and display mutations. It does not certify a minimum dimension.",
      verify_zh: "独立分段求积核对 24 个折点。有限回归还覆盖精确切割、19,900 对贝塔参数及公式变异测试，未认证起始维数。",
      num: "08",
      slug: "paper08",
      date: "2026-12-30",
      author: "Shuang (Yoyo) Wu · Bank of China",
      title: "A high-dimensional switch for volume ranks and local stability of the simplex",
      pages: "14 pp.",
      abstract: "For fixed $1<p<\\infty$ and all sufficiently large dimensions, the root-power plateau loses optimality exactly once. We locate the threshold on the $d^{-3/2}$ scale and obtain a strictly convex limiting problem for the competing knot. For the log-concave joint range we compute both boundary expansions through order $d^{-1}$ at fixed interior information variance per dimension. For uniform measures we prove a two-sided local estimate: the affine fourth-moment deficit from the simplex is comparable to the least relative symmetric difference from a simplex. This gives the optimal power $d$ in a simplex sandwich distance. We also compute cut variations, resolve the nonuniform power-ball correction at the cube, and give sharp exponents for ball stability and rotationally averaged marginals.",
      pdf: "assets/papers/highdim_thinshell_push.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/08_highdim_thinshell_push",
      verifier: "anc/verify_highdim_thinshell.py",
    },
    {
      short: "Spectral Blindness & Verification Budgets",
      short_zh: "谱盲区与验证预算",
      title_zh: "递归学习中的谱盲区与验证预算",
      field: "Probability & Learning · math.PR / cs.LG, stat.ML",
      summary: "A finite error budget preserves a full Gaussian spectrum. With unbounded energy, even the leading eigenvalue vanishes. A separate question is whether repeated tests can retain a clean batch.",
      summary_zh: "累积能量有限时，高斯谱保持满秩；能量发散时，最大特征值也趋于零。另一个问题是，复测能否留下非空且全真的一批样本。",
      views: ["Ordered spectrum", "Tests & reward hacks"],
      views_zh: ["有序谱", "复测与奖励投机"],
      results: ["With known zero mean and predictable schedules, finite energy gives a positive definite limit almost surely. At infinite energy, the trace-normalized spectrum concentrates in one direction. Vanishing step energy gives rates −j.", "Unanimity and calibrated pass fractions have different critical prevalence exponents. An exact three-type refit can raise the true share and then drive it to zero while the proxy keeps rising."],
      results_zh: ["已知均值为零且调度可预测时，有限能量给出几乎必然正定的极限。能量发散时，按迹归一化后的谱集中到一个方向。若单步能量趋零，各阶速率为 −j。", "全票通过和校准通过比例对应不同的临界真样本率指数。三类型精确重拟合中，真实份额可先升后降至零，而代理分数持续上升。"],
      abstract_zh: "固定维数下，递归拟合的高斯分布何时保留完整的谱？何时仍能提取非空且只有真实尾部事件的样本批次？主结果给出依赖调度的判据。验证分析区分精确重拟合、有限总体和被动审计；决策论附录研究每次干净审计独立释放一组标签时可学到的信息。",
      check: "6 table blocks · 11 negative controls",
      check_zh: "6 组表格 · 11 项负对照",
      verify: "The verifier reads frozen simulation data, checks the simulator digest, reconstructs six table blocks and rejects all 11 negative controls. Use --no-write to compare the certificate without modifying it.",
      verify_zh: "核验器读取冻结的模拟数据，核对模拟器摘要，重建六组表格并拒绝全部 11 项负对照。用 --no-write 只读核对证书。",
      num: "09",
      slug: "paper09",
      date: "2026-12-30",
      author: "Shuang (Yoyo) Wu · Bank of China",
      title: "Spectral blindness and verification budgets in recursive learning",
      pages: "19 pp.",
      abstract: "When does a recursively fitted Gaussian retain a full spectrum, and when can one still extract a nonempty batch containing only valid tail events? The main result gives a schedule-dependent answer in fixed dimension. The verification results separate an exact refit, a finite population and a passive audit. A decision-theory appendix measures what can be learned if each clean audit releases an independent panel of labels.",
      pdf: "assets/papers/rsi_spectral_collapse_theory.pdf",
      repo: "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/papers/09_rsi_spectral_collapse_limits",
      verifier: "anc/verify_rsi_limits.py",
    },
  ],

  catalog: [
    {
      "code": "F01",
      "num": "F01",
      "series": "frontier_papers",
      "slug": "f01",
      "pages": "27 pp.",
      "date": "2026-12-30",
      "title": "Bures–Wasserstein transport for microscaled bilinear maps",
      "abstract": "A paired coordinate change preserves the inner product before rounding. To study error after rounding, we vary the metric, the output groups and the finite set of codes separately. In a closed Bures–Wasserstein ball the optimal trace-product metric is the nominal transport plus a scalar identity. For equal blocks we classify every minimizer, including independent block scalings. A missing rotation can reverse the ranking even before rounding. We derive a spectrum-dependent Gaussian two-message converse and certify finite-grid errors by interval arithmetic. On independent standard normal blocks, shell-minimax RMS scaling gave less rounding error than maximum scaling for MXFP4 and more for unit-gain NVFP4. In an earlier Qwen2.5-0.5B CPU replay, rank 64 gave lower error than a signed local rotation in all 168 English projections per format. Without refitting, the predicted improvements had $R^2=-.2174$ and $.9019$. Ranking methods does not tell us how much loss will change in deployment. Neither the trace product nor the information bound guarantees that change.",
      "check": "Metric, codec and interval certificates",
      "title_zh": "微尺度量化双线性映射的 Bures–Wasserstein 输运",
      "short": "Bures–Wasserstein transport",
      "short_zh": "Bures–Wasserstein 输运",
      "summary": "Lower error in one layer does not guarantee better predictions. In a separate Qwen2.5-3B MXFP4 test, cs_diag averaged 3.26 percentage points above QuaRot across five tasks. Several full and low-rank variants had higher perplexity.",
      "summary_zh": "单层误差更小，不保证模型预测更准。独立的 Qwen2.5-3B MXFP4 测试中，cs_diag 的五项平均准确率比 QuaRot 高 3.26 个百分点。几种全矩阵和低秩方案的困惑度更高。",
      "abstract_zh": "成对变换坐标能保持舍入前的内积。为研究舍入后的误差，我们分开考察度量、输出分组和有限码本。在闭 Bures–Wasserstein 球内，迹乘积最优度量是标称输运矩阵加上单位阵的标量倍数。对等大分块，我们刻画了所有极小解，包括各块独立缩放的情形。即便尚未舍入，少做一次旋转也可能颠倒排序。我们给出依赖于谱的高斯双消息逆定理，并用区间算术认证有限网格误差。在独立标准正态分块上，与最大值缩放相比，壳层极小极大 RMS 缩放使 MXFP4 舍入误差更小，单位增益 NVFP4 误差更大。早期 Qwen2.5-0.5B CPU 回放中，每种格式的 168 个英文投影上，秩 64 近似的误差均低于带符号的局部旋转。未重新拟合时，改进量预测的 R² 分别为 −0.2174 和 0.9019。方法排序无法说明部署后的损失会改变多少，迹乘积和信息论界也不能保证改进幅度。",
      "results": [
        "Inside a closed Bures–Wasserstein ball, the optimal trace-product metric adds a scalar multiple of the identity to the nominal transport.",
        "In the historical CPU replay, rank 64 improved all 168 English projections in each format, but the two prediction scores were R² = −0.2174 and 0.9019.",
        "A smaller trace product can help rank layers without predicting model loss. In Qwen2.5-3B MXFP4 Track E, diagonal scaling (cs_diag) and Kronecker balancing (bw_dkron) gave higher five-task accuracy and lower PPL on both datasets than QuaRot and SmoothQuant. The shared full-matrix and low-rank variants had lower accuracy and higher PPL."
      ],
      "results_zh": [
        "在闭 Bures–Wasserstein 球内，迹乘积最优度量等于标称输运矩阵加上单位阵的标量倍数。",
        "在历史 CPU 回放中，秩 64 近似在两种格式的 168 个英文投影上均有改进，但预测的 R² 分别为 −0.2174 和 0.9019。",
        "迹乘积可用于比较单层，却未必能预测模型损失。Qwen2.5-3B MXFP4 的 Track E 中，对角缩放（cs_diag）和克罗内克平衡（bw_dkron）的五项平均准确率高于 QuaRot 和 SmoothQuant，两项困惑度也更低。共享全矩阵和低秩方案的准确率较低，困惑度较高。"
      ],
      "check_zh": "度量、编解码器与区间证书",
      "pdf": "assets/papers/bures_wasserstein_unified.pdf",
      "pdf_sha256": "1bdc7bdea00102a2519f7a5bb5dc836207af8c9696bebbe45651a61ad1ce734a",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F01_bures_wasserstein_unified",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F01_bures_wasserstein_unified/unified_flagship_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F01_bures_wasserstein_unified/anc/verify_unified.py",
      "engine": "bw_precond"
    },
    {
      "code": "F02",
      "num": "F02",
      "series": "frontier_papers",
      "slug": "f02",
      "pages": "23 pp.",
      "date": "2026-12-30",
      "title": "Attention error under compression: Fisher variation, rotary symmetries and finite cache budgets",
      "abstract": "We ask when a cheaper representation preserves attention output. For arbitrary simultaneous changes of keys and values we prove sharp quadratic and cubic diameter bounds. For rotary embeddings we compute the price of restricting a classical trace objective to foldable maps, including real exceptional blocks and a finite-window relaxation. Even with the same calibration and test distribution, an unrestricted optimum can make a previously exact grid inexact. We compare real decoded outputs, conditional regression and shared-mask paths on a CPU replay of Qwen2.5-0.5B on held-out documentation and source modules. We fix a sign convention because equivalent metric lifts can yield different codes. Across eight matched comparisons we find no reliable advantage from weighting query moments by output sensitivity. The unit of account includes both keys and values. These are finite diagnostic experiments, not a deployment recommendation.",
      "check": "Fisher error and rotary cache constraints",
      "title_zh": "压缩下的注意力误差：Fisher 变分、旋转对称性与有限缓存预算",
      "short": "Attention under compression",
      "short_zh": "压缩下的注意力误差",
      "summary": "How much attention error comes from changing keys and values together, and how much from the choice of rotary coordinates?",
      "summary_zh": "键和值同时改变时，注意力误差有多大？旋转坐标的选择又会带来多少误差？",
      "abstract_zh": "怎样用更低的成本表示注意力，同时保留输出？对于键和值的任意联合变化，我们证明了关于直径的二次和三次紧界。对旋转位置嵌入，我们计算了将经典迹目标限制在可折叠映射上所付出的代价，涵盖实数例外块和有限窗口松弛。即使校准和测试数据来自同一分布，无约束最优解也可能使原本能精确表示的值产生舍入误差。我们用留出的文档和源代码模块在 CPU 上回放 Qwen2.5-0.5B，比较实际解码输出、条件回归和共享掩码路径。等价的度量提升可能产生不同编码，因此我们固定了符号约定。八组配对比较均未显示按输出敏感度加权查询矩有可靠优势。成本同时计入键和值。这些有限的诊断实验不构成部署建议。",
      "results": [
        "The quadratic and cubic diameter bounds allow simultaneous perturbations of keys and values.",
        "Eight matched CPU comparisons showed no reliable benefit from weighting query moments by output sensitivity."
      ],
      "results_zh": [
        "二次与三次直径界允许键和值同时扰动，且两者均为紧界。",
        "八组配对 CPU 比较未发现按输出敏感度加权查询矩有稳定收益。"
      ],
      "check_zh": "Fisher 误差与旋转位置编码下的缓存约束",
      "pdf": "assets/papers/kv_attention_geometry.pdf",
      "pdf_sha256": "04351834059507c6fa04c944a5a3a824b54265a043f838ac8640c68c393f0a5c",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F02_kv_cache_attention_geometry",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F02_kv_cache_attention_geometry/kv_attention_geometry_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F02_kv_cache_attention_geometry/anc/verify_kv_theory.py",
      "engine": null
    },
    {
      "code": "F03",
      "num": "F03",
      "series": "frontier_papers",
      "slug": "f03",
      "pages": "57 pp.",
      "date": "2026-12-30",
      "title": "Spectral descent under noise: bulk alignment and the BBP transition",
      "abstract": "Question. If a noisy gradient has no separated singular values, in what sense can its polar factor still point downhill? Result. At fixed rank the individual bulk coefficients vanish, but their sum gives positive polar alignment even below separation. For globally holomorphic tests the cancellation at outlier birth follows from a one-cut theorem of Tallavarjula and Rastegar. We localize it to the upper edge, including square polar where the test has a branch point at zero. An edge zero of order $j$ puts the first bulk derivative jump at order $2j+1$. An exact exterior-branch test explains both the quadratic onset of a hard shrinker and its inverse-time approach to a projected floor. Limits. The polar cosine still vanishes. A Gaussian finite-width bound controls total pairing through criticality, not the partition into bulk and outliers. For fresh Gaussian observations on a known line, Theorem 4b tracks the hard path up to $m^{1/3-\\epsilon}$ and gives its first-passage constant on the $m^{1/3}$ scale. The degree needed to concentrate energy on a barely separated mode depends on $m\\delta^3$, where $\\delta$ is the strength excess. Decision. Unit polar is a Bayes direction for pure spectral cost. In contrast, paying for each squared singular weight can justify discarding the bulk. We derive the optimal bulk-energy-normalized subcritical profile and a different, prior-free smooth regularization of the observed alignment. This last profile, called SoftPolar here, is a Tikhonov polar map. It is not a new universal Bayes shrinker. We withdraw the claim that Poly7 is a faithful hard-filter surrogate. Evidence. We compare exact and approximate momentum polar, hard and soft rules, Shampoo and gradient methods on paired CPU trials. We withdraw the claim of a stable classifier advantage. Eight evaluation seeds and a separate twenty-seed replication measure initialization and oracle variability, not transfer to new data sets. The signed transform, the white-noise shrinker and aligned quadratic clipping have direct precedents. The tables below distinguish them from our deductions.",
      "check": "Bulk identities, SVD and noise controls",
      "title_zh": "噪声下的谱下降：主体谱对齐与 BBP 相变",
      "short": "Bulk alignment at the BBP transition",
      "short_zh": "BBP 相变处的主体谱对齐",
      "summary": "A noisy gradient can have no isolated singular value, yet the inner product of its polar factor with the signal can still be positive.",
      "summary_zh": "即使含噪梯度没有孤立的奇异值，其极因子与信号的内积仍可能为正。",
      "abstract_zh": "问题：含噪梯度没有分离的奇异值时，极因子在什么意义下仍指向下降方向？结果：固定秩下，各主体谱系数趋零，但即使低于分离阈值，它们的和仍给出正的极因子对齐量。对全局全纯检验，离群值出现时的抵消可由 Tallavarjula 和 Rastegar 的单区间定理推出。我们将它局部化到谱上缘，涵盖检验函数在零点有分支点的方阵极因子。边缘处的 $j$ 阶零点使主体项的首次导数跳跃出现在 $2j+1$ 阶。精确的外分支检验解释了硬收缩器的二次起始行为，以及它按时间倒数逼近投影下限的过程。局限：极因子余弦仍趋零。高斯有限宽度界控制临界区的总配对，不能划分主体谱和离群值各自的贡献。对已知直线上的新鲜高斯观测，定理 4b 将硬滤波轨迹追踪至 $m^{1/3-\\epsilon}$，并给出 $m^{1/3}$ 尺度的首次到达常数。将能量集中到刚分离的模态所需的次数取决于 $m\\delta^3$，其中 $\\delta$ 为超出阈值的强度。决策：仅计谱代价时，单位极因子是贝叶斯方向。若对每个奇异权重的平方收费，则舍弃主体谱可能合理。我们推导了按主体谱能量归一化的次临界最优轮廓，以及另一种不依赖先验的观测对齐量平滑正则化。后者称为 SoftPolar，属于 Tikhonov 极映射，并非普适的新贝叶斯收缩器。我们撤回 Poly7 可忠实替代硬滤波的说法。证据：配对 CPU 试验比较了精确和近似动量极更新、硬规则和软规则、Shampoo 及梯度法。我们撤回分类器有稳定优势的主张。八个评估种子和另一次二十种子复现实验衡量初始化及预言机的变异，不能说明跨数据集迁移能力。带符号变换、白噪声收缩器和对齐二次裁剪均有先例，文中表格区分了已有结果和本文推论。",
      "results": [
        "At fixed rank, individual bulk coefficients vanish but their sum stays positive below separation. The polar cosine still vanishes.",
        "Paired CPU trials do not support a stable classifier advantage or the use of Poly7 as a faithful hard filter."
      ],
      "results_zh": [
        "固定秩下，单个主体谱系数趋零，分离阈值以下的系数之和仍为正，但极因子的方向余弦趋零。",
        "配对 CPU 试验不支持分类器具有稳定优势，也不足以把 Poly7 视作硬滤波的可靠替代。"
      ],
      "check_zh": "主体谱恒等式、奇异值分解与噪声对照",
      "pdf": "assets/papers/spectral_muon_theory.pdf",
      "pdf_sha256": "a92c6f1f93cc46534c87ce1fe57d366eda08e33ea1c95fdd4c77a65a2c2aaac7",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F03_spectral_muon_dynamics",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F03_spectral_muon_dynamics/spectral_muon_theory_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F03_spectral_muon_dynamics/anc/verify_muon_rmt.py",
      "engine": null
    },
    {
      "code": "F04",
      "num": "F04",
      "series": "frontier_papers",
      "slug": "f04",
      "pages": "49 pp.",
      "date": "2026-12-30",
      "title": "What a contractive state can remember: Non-normal products, selective erasure and known-mask routing",
      "abstract": "A memory can return the new value at its write key while retaining a copy of the old value elsewhere. We give sharp leakage norms for both orders of a key contraction and an orthogonal map. Moving the contraction to the right guarantees immediate readback at unit strength; removing the old row as well requires an invariant key line. Even then, a rotation can damage other reads. For one token in the natural action of $S_5$, a coordinate plane plus a reflection, a free finite Cayley plane plus a reflection and three reflection-capable delta factors cover respectively 11, 81 and 96 of 120 elements (identity factors allowed). For fixed linear features we characterize one-pass interpolation and conditional offline risk given the routing design. A marginally independent router can violate the naive formula. Freezing a linear predictor before an independent uniform cache mask incurs a sharp penalty even offline. For known masks, we derive an exact skip-write law and a one-pass lower bound from nested Gram row spaces. Zero error is attainable by key-aligned delta sweeps iff every nonorthogonal pair has a cached endpoint. These are restricted mechanism results, not architecture rankings.",
      "check": "State products, leakage and masking",
      "title_zh": "收缩状态能记住什么：非正规乘积、选择性擦除与已知掩码路由",
      "short": "Contractive memory",
      "short_zh": "收缩记忆",
      "summary": "A correct read immediately after a write can coexist with a stale copy elsewhere in the state.",
      "summary_zh": "写入后立即读到新值，不代表状态的其他位置已经清除了旧值。",
      "abstract_zh": "记忆在写入键处返回新值时，可能在别处仍保留旧值副本。我们给出键收缩与正交映射两种乘法次序下的泄漏范数紧界。将收缩移到右侧可在单位强度下保证立即读回；若还要擦除旧行，则键所在直线必须不变。即便如此，旋转仍可能损害其他读取。在 $S_5$ 的自然作用中，对单个词元，坐标平面加反射、自由有限 Cayley 平面加反射、三个可反射的增量因子分别覆盖 120 个元素中的 11、81 和 96 个，允许恒等因子。对固定线性特征，我们刻画单遍插值和给定路由设计的条件离线风险。边际独立的路由器也可能违背朴素公式。在独立均匀缓存掩码确定前冻结线性预测器，即使离线也会付出有紧界的代价。对已知掩码，我们推导精确的跳写规律，并从嵌套 Gram 行空间给出单遍下界。键对齐的增量扫描能实现零误差，当且仅当每对非正交键至少有一端被缓存。结论限于指定机制，不能据此给架构排名。",
      "results": [
        "Right-side contraction ensures immediate readback at unit strength. Erasing the old row also requires an invariant key line.",
        "For known masks, key-aligned delta sweeps reach zero error exactly when each nonorthogonal pair has a cached endpoint."
      ],
      "results_zh": [
        "单位强度下，右侧收缩保证立即读回；要同时擦除旧行，还须保持键所在直线不变。",
        "掩码已知时，键对齐的增量扫描能实现零误差，当且仅当每对非正交键至少有一端进入缓存。"
      ],
      "check_zh": "状态乘积、信息泄漏与掩码",
      "pdf": "assets/papers/ssm_attention_limits.pdf",
      "pdf_sha256": "5a03c65e071d2120df71946934bf16273f5ba6b21959c8663da0cc60c9775a64",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F04_nonnormal_ssm_attention_limits",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F04_nonnormal_ssm_attention_limits/ssm_attention_limits_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F04_nonnormal_ssm_attention_limits/anc/verify_ssm_theory.py",
      "engine": null
    },
    {
      "code": "F05",
      "num": "F05",
      "series": "frontier_papers",
      "slug": "f05",
      "pages": "16 pp.",
      "date": "2026-12-30",
      "title": "Symmetric thin-shell variance: quadratic stability of the cross-polytope and linear stability of the cube",
      "abstract": "We study variance of the squared radius after whitening, divided by dimension. Among centrally symmetric bodies in dimension $d\\ge2$, the cross-polytope and the cube are strict local maxima modulo linear equivalence. For the cross-polytope in dimension $d\\ge3$, independent motions of opposite facet pairs can cost only quadratically in relative symmetric difference. We prove the sharp quadratic lower bound, the linear upper bound and the sharp sandwich power $d$. For the cube both volume bounds are linear in every dimension $d\\ge2$. Without symmetry both bodies are saddles for every $d\\ge2$. The proof uses positive second-derivative tests on faces and a second-order estimate along ridges that survives arbitrary convex approximation. Globally we prove closure of the proposed sharp bound under mixed norm sums and give further classes of unconditional polytopes. The unrestricted centrally symmetric upper bound remains conjectural for $d\\ge3$.",
      "check": "Symmetric-body stability screens",
      "title_zh": "对称薄壳方差：交叉多面体的二次稳定性与立方体的线性稳定性",
      "short": "Local stability of symmetric bodies",
      "short_zh": "对称凸体的局部稳定性",
      "summary": "After whitening, moving a face slightly has different effects on the two locally optimal convex bodies.",
      "summary_zh": "白化后，将一个面稍微移动，两种局部最优凸体的变化不同。",
      "abstract_zh": "我们研究白化后半径平方的方差与维数之比。在维数 $d\\ge2$ 的中心对称凸体中，模去线性等价后，交叉多面体和立方体都是严格局部极大点。当 $d\\ge3$ 时，独立移动交叉多面体各对相对的面，损失可以仅为相对对称差的二次量级。我们证明了最优二次下界、线性上界和最优夹逼幂次 $d$。对立方体，所有 $d\\ge2$ 的两个体积界均为线性。去掉对称性后，两者在所有 $d\\ge2$ 时都成为鞍点。证明使用面上的二阶导数正性检验，以及在任意凸逼近下仍有效的棱脊二阶估计。在全局层面，我们证明所猜测的紧界对混合范数和封闭，并给出更多满足该界的无条件多面体类。当 $d\\ge3$ 时，一般中心对称情形的上界仍是猜想。",
      "results": [
        "Modulo linear equivalence, both bodies are strict local maxima among centrally symmetric bodies for d ≥ 2.",
        "For d ≥ 3 the cross-polytope admits quadratic loss. The cube has linear volume bounds. The global symmetric conjecture remains open."
      ],
      "results_zh": [
        "在维数至少为 2 的中心对称凸体中，按线性等价分类后，两者均为严格局部极大点。",
        "维数至少为 3 时，交叉多面体的损失可低至二次量级，立方体的体积界则为线性。对称情形的全局猜想仍未解决。"
      ],
      "check_zh": "对称凸体的稳定性检验",
      "pdf": "assets/papers/symmetric_thinshell_crosspolytope.pdf",
      "pdf_sha256": "cf687319fd65505335d812213c989378c2648378748586364c606f926b23da00",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F05_symmetric_thinshell_crosspolytope",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F05_symmetric_thinshell_crosspolytope/symmetric_thinshell_crosspolytope_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F05_symmetric_thinshell_crosspolytope/anc/verify_symmetric_thinshell.py",
      "engine": null
    },
    {
      "code": "F06",
      "num": "F06",
      "series": "frontier_papers",
      "slug": "f06",
      "pages": "34 pp.",
      "date": "2026-12-30",
      "title": "Verification compute and the timing of reward hacking",
      "abstract": "In reinforcement learning with verifiable rewards (RLVR), what does verification buy, and when does optimizing it hurt accuracy? When valid proposals pass more often, we bound failure under a hard serial budget even for policies that revisit any item. In rare one-winner search a serial test attains the optimal exponent. Its exact discrete constant has a Lambert $W$ limit for small likelihood steps. Requiring completion of an independent archive can change the exponent's order. When a hack passes more often than a valid answer, exposure controls accuracy and sampling noise controls spectral survival. A Gaussian gap band bounds time to reversal under specified feedback. Spectra alone cannot identify the turn. With known pass rates for the labeled categories, one new bit per proposal gives a lower bound on the gap; conditionally iid pairs identify all three masses, but resolving small hack mass $h_t$ can cost order $h_t^{-2}$ pairs with our rectangle.",
      "check": "Verification thresholds and timing",
      "title_zh": "验证算力与奖励投机的发生时机",
      "short": "Verification and reward hacking",
      "short_zh": "验证与奖励投机",
      "summary": "When does spending more on verification improve search, and when can it drive accuracy down?",
      "summary_zh": "何时增加验证算力有利于搜索？何时反而会使准确率下降？",
      "abstract_zh": "在可验证奖励强化学习（RLVR）中，验证能带来什么收益？优化验证结果何时会损害准确率？当有效提案的通过率更高时，即使策略可以反复访问任意条目，我们也能给出串行硬预算下的失败界。在只有一个正确项且命中稀少的搜索中，串行检验达到最优指数。似然步长很小时，其精确离散常数具有 Lambert $W$ 极限。要求完成独立档案可能改变指数量级。当投机答案比有效答案更易通过时，暴露量控制准确率，采样噪声控制谱存续。在指定反馈下，高斯差距带给出反转时间界。单靠谱无法识别转折。已知各类答案的通过率时，每个提案新增一个比特即可给出差距下界；条件独立同分布的成对观测可以识别三类概率质量，但用本文的矩形界分辨很小的投机质量 $h_t$ 可能需要 $h_t^{-2}$ 量级的观测对。",
      "results": [
        "A serial test attains the optimal exponent in rare one-winner search. An independent archive requirement can change its order.",
        "The spectrum alone cannot tell when the ordering reverses. If pass rates are known for each labeled category, fresh verification bits give a lower bound on the gap."
      ],
      "results_zh": [
        "在单个正确项稀有的搜索中，串行检验达到最优指数；要求完成独立档案可能改变该指数的量级。",
        "只看谱无法判断排序何时反转。若已知各类答案的通过率，新增的验证比特可给出差距下界。"
      ],
      "check_zh": "验证阈值与反转时机",
      "pdf": "assets/papers/rlvr_verification_spectral_collapse.pdf",
      "pdf_sha256": "951fa4516c2816392e1aa0b4c23d1f19db473c927c5ec78a08f73f8e3cf39e3e",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F06_rlvr_verification_spectral_collapse",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F06_rlvr_verification_spectral_collapse/rlvr_verification_spectral_collapse_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F06_rlvr_verification_spectral_collapse/anc/verify_rlvr_collapse.py",
      "engine": null
    },
    {
      "code": "F07",
      "num": "F07",
      "series": "frontier_papers",
      "slug": "f07",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "Tikhonov-damped polar descent under noise: The bulk cost and a sharp polynomial degree threshold",
      "abstract": "A singular value separating from white noise, the polar factor becoming optimal for a spectral penalty, and a gradient retaining a constant fraction of Frobenius descent are three different events. For fixed Gaussian spikes we give the full alignment and both optimized descent scores. Increasing Tikhonov damping strictly improves the leading Frobenius score and strictly worsens the spectral score within this family. Even the best damping loses a factor of order the matrix height in Frobenius improvement against a separated fixed-spike estimator. We extend Yihan Zhang's spiked-GOE degree transition to signed rectangular descent. For one spike $x>\\gamma^{1/4}$, the Gram degree is centered to leading order at $\\log m/[4\\log(x/\\gamma^{1/4})]$. We give the samplewise envelope in the additive window and attain it without knowing $x$ by centering one column of an empirical Gram matrix. A streaming alternative stops by norm and calibrates the separated estimator without an SVD. For power laws we derive a nuclear-mass criterion for polar efficiency and a distinct energy threshold for the best damped ray. We give a dense critical-window formula without applying finite-rank theory to a growing rank. For stochastic quadratics we characterize invariant risk and compute its small-step coefficient with noncommuting factors. A shifted Gram implementation separates polynomial startup from rational acceleration.",
      "check": "Polar damping and spectral thresholds",
      "title_zh": "噪声下的 Tikhonov 阻尼极下降：主体谱代价与多项式次数的精确阈值",
      "short": "Damped polar descent",
      "short_zh": "阻尼极下降",
      "summary": "Damping a noisy matrix trades off two notions of descent. A separated singular value alone does not settle the choice.",
      "summary_zh": "对含噪矩阵加阻尼需要在两种下降指标之间权衡，单凭奇异值分离无法决定取舍。",
      "abstract_zh": "奇异值从白噪声中分离、极因子对谱惩罚最优、梯度保留固定比例的 Frobenius 下降量，是三个不同事件。对固定高斯尖峰，我们给出完整对齐量和两个优化后的下降得分。在这一族内，增大 Tikhonov 阻尼严格改善 Frobenius 得分的首项，同时严格降低谱得分。与分离的固定尖峰估计量相比，即便采用最佳阻尼，Frobenius 改进量仍相差矩阵高度量级的因子。我们将 Yihan Zhang 的加尖峰 GOE 次数相变推广到带符号的矩形下降。对单尖峰 $x>\\gamma^{1/4}$，Gram 多项式次数的首阶中心为 $\\log m/[4\\log(x/\\gamma^{1/4})]$。我们给出加性窗口内逐样本的包络，并将经验 Gram 矩阵的一列中心化，在未知 $x$ 时达到该包络。流式方案按范数停止，无需奇异值分解即可校准分离估计量。对幂律谱，我们导出极因子效率的核质量判据，以及最佳阻尼射线的另一能量阈值。稠密临界窗口公式避免将有限秩理论套用于增长秩。对随机二次型，我们刻画不变风险，并计算因子不交换时的小步长系数。移位 Gram 实现将多项式启动与有理加速分开。",
      "results": [
        "For fixed Gaussian spikes, stronger damping strictly improves the leading Frobenius score and worsens the spectral score.",
        "For one separated spike, an empirical Gram column attains the degree-window envelope without knowing the spike strength."
      ],
      "results_zh": [
        "对固定高斯尖峰，增强阻尼严格改善 Frobenius 得分的首项，同时降低谱得分。",
        "对单个分离尖峰，将经验 Gram 矩阵的一列中心化，无需预知尖峰强度即可达到次数窗口内的包络。"
      ],
      "check_zh": "极分解阻尼与谱阈值",
      "pdf": "assets/papers/bures_muon_spectral_snr.pdf",
      "pdf_sha256": "7ee4f4299284b9817f9bb526a8e0c4d523f2d525bcd2069fdb73ac2bd4a1a562",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F07_bures_muon_spectral_snr",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F07_bures_muon_spectral_snr/bures_muon_spectral_snr_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F07_bures_muon_spectral_snr/anc/verify_bures_muon.py",
      "engine": null
    },
    {
      "code": "F08",
      "num": "F08",
      "series": "frontier_papers",
      "slug": "f08",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "Spectral selection and curvature drift in damped polar descent",
      "abstract": "How many unstable curvature modes survive polar normalization? On a positive definite matrix quadratic, almost every start selects exactly the leading supercritical modes that fit in the right dimension. Every sign-folded orbit converges. The direction has nonzero curl, but a change of metric and sign gives an exact descent identity. We classify the limiting frames and compute the complete return spectrum, including a geometric-mean law for alignment. In a slowly varying nonconvex ravine, the selected modes determine an explicit spectral penalty. A vector and a wide matrix can drift in opposite directions on the same ravine. A coupled example also shows why minimizing the reduced potential need not imply stability. For factorized losses we derive projected noise risks, classify signed lattice resets and bound the fixed step for geometric convergence from a scalar boundary. Paired experiments show sensitivity to the selection grid and reporting seeds.",
      "check": "Curvature drift and mode selection",
      "title_zh": "阻尼极下降中的谱选择与曲率漂移",
      "short": "Selection and curvature drift",
      "short_zh": "模态选择与曲率漂移",
      "summary": "The number of unstable modes retained by polar normalization depends on the width of the matrix. That can change the direction of drift.",
      "summary_zh": "极归一化保留多少个不稳定模态取决于矩阵宽度，漂移方向也可能随之改变。",
      "abstract_zh": "极归一化后能留下多少个不稳定曲率模态？在正定矩阵二次型上，几乎所有初始点都恰好选中右侧维数能容纳的最靠前的超临界模态。每条经过符号折叠的轨道都收敛。方向场的旋度非零，但改变度量和符号可得到精确的下降恒等式。我们对极限标架分类，计算完整的返回谱，其中包括对齐的几何平均律。在缓变非凸狭谷中，所选模态决定一项显式谱惩罚。向量与宽矩阵可以在同一狭谷中反向漂移。一个耦合例子说明，极小化约化势未必意味着稳定。对于因子化损失，我们推导投影噪声风险，分类带符号的格点重置，并由标量边界给出保证几何收敛的固定步长界。配对实验显示结果对选择网格和报告所用的随机种子敏感。",
      "results": [
        "On a positive definite matrix quadratic, almost every start selects the leading supercritical modes that fit the right dimension.",
        "A vector and a wide matrix can drift in opposite directions in the same slowly varying ravine."
      ],
      "results_zh": [
        "对正定矩阵二次型，几乎所有初值都会选中右侧维数所能容纳的最靠前的超临界模态。",
        "在同一条缓慢变化的狭谷中，向量和宽矩阵可能沿相反方向漂移。"
      ],
      "check_zh": "曲率漂移与模态选择",
      "pdf": "assets/papers/nonconvex_polar_landscape_eos.pdf",
      "pdf_sha256": "1d9617a4bb8ff66af4793e651b67228fab11028c3d5c8f3155b97c4aa0c6a8c7",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F08_nonconvex_polar_landscape_eos",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F08_nonconvex_polar_landscape_eos/nonconvex_polar_landscape_eos_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F08_nonconvex_polar_landscape_eos/anc/verify_nonconvex_polar.py",
      "engine": null
    },
    {
      "code": "F09",
      "num": "F09",
      "series": "frontier_papers",
      "slug": "f09",
      "pages": "20 pp.",
      "date": "2026-12-30",
      "title": "Attention sinks under learned gain: freezing, optimizer clocks and the soft-cap fold",
      "abstract": "A model can learn to focus on a null token during training even as each background token receives less weight in new contexts. We determine when this happens in a bilinear attention model. The common variable is the gain of a one-dimensional contrast. For independent Gaussian probes, a cap $c\\log N$ changes the freezing parameter from $a$ to $a\\sech^2(2a/c)$, where the raw standard deviation is $a\\sqrt{2\\log N}$. Above a cap threshold there are two transitions: increasing the gain first freezes and then disperses the row. We derive the critical entropy and top-weight laws, including the $(\\log N)^{-1/4}$ gain window at the merger of the two transitions. On the training side the raw margin grows logarithmically for gradient descent and quadratically for exact sign or polar updates on two balanced factors. For bias-corrected Adam with zero stabilizer and $0\\leq\\beta_1<\\sqrt{\\beta_2}<1$, the raw margin is $-t\\log(\\beta_2)/(2p)+O(\\sqrt t)$ for loss-gradient tail exponent $p$. Under a shared squared loss, uncapped gradient descent synchronizes head margins up to vanishing additive error. The normalized updates give explicit decay calibrations and a counterexample to interpreting background dispersion as protection against a learned sink. These are conditional row and structured training results, not a theory of unrestricted transformer training.",
      "check": "Gain, sink and fold diagnostics",
      "title_zh": "可学习增益下的注意力汇：冻结、优化器时间尺度与软截顶折叠",
      "short": "Attention sinks and gain",
      "short_zh": "注意力汇与增益",
      "summary": "A model can learn to focus on a null token during training even as each background token receives less weight in new contexts.",
      "summary_zh": "模型在训练时可能把注意力集中在空词元上，同时在新上下文中降低每个背景词元的权重。",
      "abstract_zh": "模型在训练时可能把注意力集中在空词元上，同时在新上下文中降低每个背景词元的权重。我们在双线性注意力模型中刻画这一现象的条件。两个问题的共同变量是一维对比的增益。对于独立高斯探针，若原始标准差为 $a\\sqrt{2\\log N}$，则上限 $c\\log N$ 将冻结参数从 $a$ 改为 $a\\sech^2(2a/c)$。截顶参数超过阈值后会有两次相变：随着增益上升，注意力行先冻结后分散。我们推导了临界熵和最大权重规律，包括两次相变合并处的 $(\\log N)^{-1/4}$ 增益窗口。训练时，对两个平衡因子，原始间隔在梯度下降下按对数增长，在精确符号或极更新下按二次增长。对稳定项为零、经过偏差校正且满足 $0\\leq\\beta_1<\\sqrt{\\beta_2}<1$ 的 Adam，若损失梯度尾指数为 $p$，则原始间隔为 $-t\\log(\\beta_2)/(2p)+O(\\sqrt t)$。在共享平方损失下，无截顶梯度下降使各头间隔同步，加性误差趋零。归一化更新给出显式衰减校准和一个反例，表明背景分散并不能防止学出注意力汇。这些结论限于条件行模型和结构化训练，不能推广到任意 Transformer 训练。",
      "results": [
        "Above the cap threshold, raising the gain first concentrates a Gaussian attention row on a few entries, then spreads the weights out again.",
        "On two balanced factors the raw margin grows logarithmically with gradient descent and quadratically with exact sign or polar updates."
      ],
      "results_zh": [
        "截顶参数超过阈值后，增大增益会使高斯注意力行的权重先集中在少数位置，再分散开来。",
        "对两个平衡因子，梯度下降下的原始间隔按对数增长，精确符号更新或极更新下则按二次增长。"
      ],
      "check_zh": "增益、注意力汇与折叠诊断",
      "pdf": "assets/papers/nonconvex_attention_sink_bifurcation.pdf",
      "pdf_sha256": "3d7ba16e1dadda0f23f4711ed9ed9cd9aa96b483601e5d24ff0d8ca393603443",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F09_nonconvex_attention_sink_bifurcation",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F09_nonconvex_attention_sink_bifurcation/nonconvex_attention_sink_bifurcation_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F09_nonconvex_attention_sink_bifurcation/anc/verify_attention_sink.py",
      "engine": null
    },
    {
      "code": "F10",
      "num": "F10",
      "series": "frontier_papers",
      "slug": "f10",
      "pages": "19 pp.",
      "date": "2026-12-30",
      "title": "Polar descent on deep matrix products: First passage, balance and the geometry of a two-step return",
      "abstract": "A polar update discards the size of a layer gradient. Which depth effects survive that operation? We study one product map at two base points: small factors and residual factors near the identity. For a positive aligned mode we give a finite-step passage law uniform in damping and step size at fixed depth. At critical damping the discrete delay can grow doubly logarithmically even when the continuous crossing time is bounded. At an invertible interface, conservation of the difference of Gram square roots to first order for every effective local back-propagated pair residual $E$ forces both roots to be scalar. On conditioned residual paths a dual pairing certifies coherent motion without requiring parallel updates. For independent noisy updates we compute finite-product signal and variance, including the effect of polarizing raw noise. Finally, we classify two-step returns through the identity on a real Jordan family and compute their linear multipliers. A change of internal coordinates preserving the initial product creates a commutator that precludes every such return, yet increases the one-step descent interval relative to a symmetrized control. These are statements about exact, memoryless polar descent.",
      "check": "First passage and two-step returns",
      "title_zh": "深层矩阵乘积上的极下降：首次到达、平衡与两步返回的几何",
      "short": "Deep products and returns",
      "short_zh": "深层乘积与返回",
      "summary": "Depth still matters after each layer’s gradient magnitude is discarded. The paper compares small factors with near-identity residual factors.",
      "summary_zh": "即使舍去每层梯度的大小，网络深度仍会影响结果。本文比较小因子与接近单位阵的残差因子。",
      "abstract_zh": "极更新舍去层梯度的大小后，还会保留哪些深度效应？我们在两个基点研究同一乘积映射：小因子和接近单位阵的残差因子。对于正的对齐模态，我们给出固定深度下对阻尼和步长一致的有限步到达规律。临界阻尼时，即便连续穿越时间有界，离散延迟仍可按双对数增长。在可逆接口处，若对每一个有效的局部反传因子对残差 $E$，两个 Gram 平方根之差都一阶守恒，则两个平方根必为标量矩阵。在给定条件的残差路径上，对偶配对无需更新平行即可认证运动的协同性。对独立含噪更新，我们计算有限乘积的信号与方差，包括将原始噪声极化的影响。最后，我们分类实 Jordan 族中经过单位阵的两步返回并计算线性乘子。保持初始乘积的内部换基产生交换子，排除所有这类返回，却比对称化对照扩大了一步下降区间。结论针对精确、无记忆的极下降。",
      "results": [
        "At critical damping, the discrete delay can grow doubly logarithmically even when the continuous passage time stays bounded.",
        "In the real Jordan family a change of internal coordinates can preserve the initial product yet preclude every two-step return through the identity."
      ],
      "results_zh": [
        "在临界阻尼下，即便连续穿越时间有界，离散延迟也可能按双对数增长。",
        "在实 Jordan 族中，内部换基可保持初始乘积不变，同时排除所有经过单位阵的两步返回。"
      ],
      "check_zh": "首次到达与两步返回",
      "pdf": "assets/papers/nonconvex_deep_residual_muon_dynamics.pdf",
      "pdf_sha256": "fcd5a713b224365256ff02654a6290e1cc20b0dfa7779770c84136ec04b01c89",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F10_nonconvex_deep_residual_muon_dynamics",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/frontier_papers/F10_nonconvex_deep_residual_muon_dynamics/nonconvex_deep_residual_muon_dynamics_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F10_nonconvex_deep_residual_muon_dynamics/anc/verify_deep_residual_muon.py",
      "engine": null
    },
    {
      "code": "T01",
      "num": "T01",
      "series": "atg_theory",
      "slug": "t01",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "All-Orders Orbit Floors for Multi-Mode Matrix Chains: The Local 1/4 Bures–Riccati Sweep Rate at Depth Three and a Four-Term Transport Hierarchy with Holonomy",
      "abstract": "We minimize the expected squared error of a matrix product under internal changes of basis, retaining all mixed terms of independent, isotropic layer noise. At rank $r$ and depth $k$, the floor is determined by $r+k-1$ positive scalars. We give a globally convergent solver and characterize attainment in redundant chains. A single depth-three Bures–Riccati sweep can leave over $25%$ excess. On every minimal depth-three chain, however, the sharp asymptotic factors per sweep are $1/4$ in metric error and $1/16$ in excess loss. For general depth we separate synchronous, joint and pairwise Gaussian bounds on orientation loss. The joint bound strictly exceeds the pairwise bound exactly when optimal polar maps fail to close around a cycle. Applications distinguish finite exponent costs from the directed cost of distributing a gain.",
      "check": "Orbit floors and transport sweeps",
      "title_zh": "多模态矩阵链的全阶轨道下界：深度三时 Bures–Riccati 扫描的局部 1/4 收敛率与含环路输运效应的四项输运层级",
      "short": "Orbit floors and transport",
      "short_zh": "轨道下界与输运",
      "summary": "How much can a change of basis between factors reduce squared error in a noisy product when all interaction terms are included?",
      "summary_zh": "计入所有交叉项后，在各因子之间换基能使含噪乘积的平方误差降低多少？",
      "abstract_zh": "我们通过内部换基极小化矩阵乘积的期望平方误差，保留各层独立各向同性噪声的所有混合项。秩为 $r$、深度为 $k$ 时，下界由 $r+k-1$ 个正标量决定。我们给出全局收敛的求解器，并刻画冗余链何时能达到该界。深度三时，一轮 Bures–Riccati 扫描后仍可能有超过 25% 的超额损失。不过，对任意深度三的极小链，每轮扫描的度量误差与超额损失的最优渐近因子分别为 1/4 与 1/16。对一般深度，我们区分方向损失的同步、联合和成对高斯界。联合界严格高于成对界，当且仅当最优极映射沿某个环不能闭合。应用部分区分有限指数代价和分配增益的有向代价。",
      "results": [
        "At rank r and depth k, just r + k − 1 positive scalars determine the floor.",
        "For minimal depth-three chains, the sharp asymptotic factors per sweep are 1/4 for metric error and 1/16 for excess loss."
      ],
      "results_zh": [
        "秩为 r、深度为 k 的链只需 r + k − 1 个正标量即可确定下界。",
        "深度三的极小链中，每轮扫描的度量误差和超额损失的最优渐近因子分别为 1/4 和 1/16。"
      ],
      "check_zh": "轨道下界与输运扫描",
      "pdf": "assets/papers/T01_bures_strassen_3way_quant.pdf",
      "pdf_sha256": "9f0908ebdda000d032ed1d2d686d625eb5812d5f69bb37ab588e234eabf64aec",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T01_bures_strassen_3way_quant",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T01_bures_strassen_3way_quant/T01_bures_strassen_3way_quant_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T01_bures_strassen_3way_quant/anc/verify_t01.py",
      "engine": null
    },
    {
      "code": "T02",
      "num": "T02",
      "series": "atg_theory",
      "slug": "t02",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "Two-Error Arithmetic Dynamics: Rounding-Induced Cycles, Polar Steps and the Precision of Exact Replay",
      "abstract": "At step $39/32$ the real gradient map of $(x^2-1)^2/4$ has no point of least period four. One binary16 store per step creates an attracting four-cycle inside the basin of a real two-cycle. We give a sharp phase-dependent return test, construct a single quartic with doubling at infinitely many binary precisions, and separate this effect from a second store breaking period two even on a coupled, strictly convex quadratic. For dyadic affine transport we compute when a bounded real residual can no longer be distinguished from a change of register lift. This gives a rank and sign diagram for a non-diagonal polar step and a design criterion in terms of the minimum width for exact replay. The cyclic polynomial of the increments determines the slope and implies an eventual periodic correction to that width. We bound its onset and period effectively; even the least period depends on physical coordinates. On an invariant one-parameter family of positive definite matrices, polar Newton–Schulz contracts but exact replay costs exponentially many bits.",
      "check": "Finite rounding and cycle replay",
      "title_zh": "双误差算术动力学：舍入诱发的周期、极步与精确回放所需的精度",
      "short": "Rounding and exact replay",
      "short_zh": "舍入与精确回放",
      "summary": "Rounding just once per step can create an attracting cycle that the real-valued map does not have.",
      "summary_zh": "每步仅舍入一次，就可能产生实数映射中不存在的吸引周期。",
      "abstract_zh": "步长为 $39/32$ 时，$(x^2-1)^2/4$ 的实数梯度映射不存在最小周期为四的点。每步做一次 binary16 存储，就会在实二周期的吸引域内产生吸引四周期。我们给出依相位而定的精确返回判据，构造一个在无穷多个二进制精度下都发生倍周期的四次函数，并将这种效应与第二次存储打破二周期的现象区分开来，后者甚至出现在耦合的严格凸二次型上。对二进仿射输运，我们计算何时无法再区分有界实残差和寄存器提升的变化，由此得到非对角极步的秩与符号图，以及基于精确回放最小位宽的设计判据。增量的循环多项式决定斜率，并使位宽最终带有周期性修正。我们给出起点与周期的有效界；即使最小周期也依赖物理坐标。在一个不变的单参数正定矩阵族上，极 Newton–Schulz 迭代收缩，但精确回放所需的比特数按指数增长。",
      "results": [
        "At step 39/32, a binary16 store creates an attracting four-cycle inside a real two-cycle’s basin for the specified quartic.",
        "On an invariant positive definite family, polar Newton–Schulz contracts while the bit cost of exact replay grows exponentially."
      ],
      "results_zh": [
        "对文中的四次函数，步长为 39/32 时，binary16 存储在实二周期的吸引域内产生吸引四周期。",
        "在一个不变正定矩阵族上，极 Newton–Schulz 迭代收缩，精确回放的比特成本却呈指数增长。"
      ],
      "check_zh": "有限精度舍入与周期回放",
      "pdf": "assets/papers/T02_two_error_arithmetic_dynamics.pdf",
      "pdf_sha256": "556a19f944bb473d49d270d4af57281111e1d292d20f39b1f5c4ef5f27e56666",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T02_two_error_arithmetic_dynamics",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T02_two_error_arithmetic_dynamics/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T02_two_error_arithmetic_dynamics/anc/verify_t02.py",
      "engine": null
    },
    {
      "code": "T03",
      "num": "T03",
      "series": "atg_theory",
      "slug": "t03",
      "pages": "21 pp.",
      "date": "2026-12-30",
      "title": "Mean Width of Random Placed Tensors: A Thin-Shell Transition and a Geometric–Spectral Bridge",
      "abstract": "How much does the sampling law matter for the price of one shared label? For a fixed number $k$ of i.i.d.\\ isotropic log-concave sites, only the diagonal of the random Gram matrix carries law dependence into the quadratic correction. Its coefficient is negative through $k=6$ and positive from $k=7$. For triples, writing $s=\\Var(\\norm{Y_1}^2)/d$, the price variance is $3(s+1)/8+O(d^{-1/2})$. For pairs and triples, the ball uniquely maximizes the mean price among uniform laws on isotropic convex bodies. The simplex exceeds the Gaussian at $d=3$ but falls below it at $d=4$. For a symmetric sum of three wires of fixed dimension $D$, the expected log loss $\\log G_*-\\E\\log G_D$ of our spectral witness is, to first order, $4(\\log D)^2/9$ times the Steiner sharing deficit. This follows from triangle shape without optimizing off the line. On the line we compute the preflat supremum and attain the sharp loss under the sum law for bounded cut ranks and equal gaps.",
      "check": "Tensor width and shell witnesses",
      "title_zh": "随机布点张量的平均宽度：薄壳相变与几何和谱之间的联系",
      "short": "Random tensor width",
      "short_zh": "随机张量的平均宽度",
      "summary": "When sites share a label, increasing their number from six to seven changes the sign of the correction for the sampling distribution.",
      "summary_zh": "各点共用一个标签时，点数从六个增到七个，采样分布对应的修正项会变号。",
      "abstract_zh": "共享一个标签的代价在多大程度上取决于采样分布？对固定数量 $k$ 个独立同分布的各向同性对数凹随机点，只有随机 Gram 矩阵的对角元将分布依赖带入二次修正。其系数在 $k\\le6$ 时为负，从 $k=7$ 起为正。对三点，记 $s=\\Var(\\norm{Y_1}^2)/d$，代价方差为 $3(s+1)/8+O(d^{-1/2})$。对两点和三点，在各向同性凸体的均匀分布中，球唯一地使平均代价最大。单纯形在三维时超过高斯分布，到四维时则低于它。对三条固定维数为 $D$ 的连线的对称和，谱见证的期望对数损失 $\\log G_*-\\E\\log G_D$ 的首项是 Steiner 共享亏损的 $4(\\log D)^2/9$ 倍。该结论由三角形的形状推出，无需在线外优化。在线上，我们算出进入平坦区前的上确界，并在切割秩有界、间隔相等时达到求和律下的紧损失界。",
      "results": [
        "Only the Gram diagonal carries distribution dependence into the quadratic correction. Its coefficient is negative through six sites and positive from seven.",
        "For pairs and triples, the ball uniquely maximizes mean price among uniform measures on isotropic convex bodies."
      ],
      "results_zh": [
        "只有 Gram 矩阵的对角元将分布依赖带入二次修正。系数在六点及以下为负，从七点起为正。",
        "对两点和三点，在各向同性凸体的均匀分布中，球唯一地使平均代价最大。"
      ],
      "check_zh": "张量宽度与薄壳见证",
      "pdf": "assets/papers/T03_random_placed_tensor_thinshell.pdf",
      "pdf_sha256": "b306b1e4173075d62ed3f238d86d0cfe8a022af6770bc3f18bca925b1235c7a1",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T03_random_placed_tensor_thinshell",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T03_random_placed_tensor_thinshell/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T03_random_placed_tensor_thinshell/anc/verify_t03.py",
      "engine": null
    },
    {
      "code": "T04",
      "num": "T04",
      "series": "atg_theory",
      "slug": "t04",
      "pages": "23 pp.",
      "date": "2026-12-30",
      "title": "Joint Rank Expansion of Kronecker Powers under a Shared Coordinate Cache",
      "abstract": "How many columns can several matrices keep at once under separate rank budgets? For Kronecker powers of matrices without zero columns over any field, we characterize the joint exponent region by the monotone closure of the convex hull of entropy vectors of the represented column matroids. Conditioning on prefixes gives a converse for arbitrary sets. A greedy basis bounds the ranks of the same type class for every matrix. This distinction from optimizing the matrices separately persists even when no two columns are parallel. In a linear memory model the retained columns are precisely the tokens left outside a shared raw cache. An exponentially small cache fraction leads to simultaneous marginal optima with explicit plateaus. At a fixed positive uncached fraction the second-order region depends on the joint Gaussian law of aligned column scores, even for singular covariance. We distinguish this single-cut experiment from two changes of model: persistent timestamps under interpolation loss and selected Jordan columns under spectral loss.",
      "check": "Joint ranks and cache witnesses",
      "title_zh": "共享坐标缓存下 Kronecker 幂的联合秩扩张",
      "short": "Shared coordinate caches",
      "short_zh": "共享坐标缓存",
      "summary": "Each matrix has its own rank limit, but all must keep the same columns. Optimizing them separately can give the wrong set of feasible solutions.",
      "summary_zh": "每个矩阵都有秩上限，却要保留相同的列。分别优化可能算错共同可行的范围。",
      "abstract_zh": "各有秩预算的多个矩阵能同时保留多少列？对任意域上不含零列的矩阵的 Kronecker 幂，我们用其所表示的列拟阵的熵向量凸包的单调闭包刻画联合指数区域。对前缀取条件给出任意集合的逆界。贪心基同时控制同一类型类在每个矩阵中的秩。即便任意两列均不平行，联合优化与逐矩阵独立优化的差异仍然存在。在线性记忆模型中，保留的列恰好对应留在共享原始缓存之外的词元。缓存比例指数级小时，可以同时达到各边际最优值，并出现显式平台。未缓存比例为固定正数时，二阶区域取决于对齐列得分的联合高斯分布，即使协方差奇异也如此。我们将这一单切割实验与另外两种模型区分：插值损失下的持久时间戳和谱损失下选出的 Jordan 列。",
      "results": [
        "For matrices without zero columns, a convex hull of column-matroid entropy vectors and its monotone closure characterize the joint exponents.",
        "At a fixed positive uncached fraction, aligned Gaussian scores determine the second-order region even with singular covariance."
      ],
      "results_zh": [
        "对无零列矩阵，列拟阵熵向量凸包的单调闭包刻画联合指数区域。",
        "未缓存比例为固定正数时，对齐得分的联合高斯分布决定二阶区域，协方差奇异时亦然。"
      ],
      "check_zh": "联合秩与缓存见证",
      "pdf": "assets/papers/T04_causal_placed_tensor_ssm.pdf",
      "pdf_sha256": "0bedb3cb1e12cce606f63592431eca845755cf66edb9fdd501084fbc3f0d93ef",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T04_causal_placed_tensor_ssm",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T04_causal_placed_tensor_ssm/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T04_causal_placed_tensor_ssm/anc/verify_t04.py",
      "engine": null
    },
    {
      "code": "T05",
      "num": "T05",
      "series": "atg_theory",
      "slug": "t05",
      "pages": "22 pp.",
      "date": "2026-12-30",
      "title": "Spectral Envelopes, Vector Budget Transport, and Coordination Gaps in Multi-Agent Verification and Information Design",
      "abstract": "When can a scheduler convert unused resources into a higher probability that every answer is correct? For independent finite stochastic tasks we recover every vector hard-cap optimum, up to one polynomial factor, from prices on realized or reserved costs. This holds against unknown input strings even when the robust log value is nonconvex. For known laws the price order characterizes simultaneous transport of successful cost measures. A separate tilt of safe transitions shows that failure stays bounded away from zero at the critical mean below the sure cap. We link these prices to worst-direction information design: full product interactions tensorize, while in the exhaustive signed-axis contact model a masked floor becomes a discounted hit game. Its coordination premium is an entropy optimization with an exact total-correlation criterion. Two companions isolate the effect of wire charges on a finite audit and the sharp uniform precision needed for finite sequential testing over refinements of a binary verdict.",
      "check": "Budget transport and coordination",
      "title_zh": "多智能体验证与信息设计中的谱包络、向量预算输运和协调差距",
      "short": "Verification budgets",
      "short_zh": "多智能体验证预算",
      "summary": "When can a scheduler use spare resources to make it more likely that every answer is correct?",
      "summary_zh": "调度器何时能利用剩余资源，提高所有答案同时正确的概率？",
      "abstract_zh": "调度器何时可以把闲置资源转化为所有答案同时正确的更高概率？对独立有限随机任务，我们通过实际或预留成本的价格，在一个多项式因子内恢复每个向量硬上限下的最优值。即使输入串未知且稳健对数值非凸，结论仍成立。分布已知时，价格序刻画成功成本测度的同时输运。另对安全转移做倾斜可知，当临界均值低于必然成功的上限时，在这一均值处失败概率仍远离零。我们将价格与最坏方向信息设计联系起来：完整乘积交互可以张量化，在穷尽带符号坐标轴的接触模型中，带掩码的下界化为折扣命中博弈。其协调溢价由熵优化给出，并具有精确的总相关判据。两个配套问题分别考察有限审计中连线收费的影响，以及细化二元判决后有限序贯检验所需的最优一致精度。",
      "results": [
        "Prices on realized or reserved costs recover the vector hard-cap optimum up to a polynomial factor for independent finite tasks.",
        "At the critical mean below the sure cap, failure probability stays bounded away from zero."
      ],
      "results_zh": [
        "对独立有限任务，按实际或预留成本定价可在一个多项式因子内恢复向量硬上限下的最优值。",
        "临界均值低于必然成功所需的上限时，该均值处的失败概率有严格为正的下界。"
      ],
      "check_zh": "预算输运与协调",
      "pdf": "assets/papers/T05_tensor_spectra_multiagent_rlvr.pdf",
      "pdf_sha256": "ca0ad91c86092c8aa691948306e334d4583922b51bce2fd95d7605ce93c35251",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T05_tensor_spectra_multiagent_rlvr",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T05_tensor_spectra_multiagent_rlvr/T05_tensor_spectra_multiagent_rlvr_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T05_tensor_spectra_multiagent_rlvr/anc/verify_t05.py",
      "engine": null
    },
    {
      "code": "T06",
      "num": "T06",
      "series": "atg_theory",
      "slug": "t06",
      "pages": "22 pp.",
      "date": "2026-12-30",
      "title": "Rectangular Krylov Windows, Conditional-Sphere Half-Degree Laws, and Sub-BBP Restart Exponents for Spiked Random Tensors",
      "abstract": "Every unfolding of a rank-one tensor in independent Gaussian noise has the same physical outlier threshold, but the degree needed to extract a direction depends on the short side. We derive coupled critical-window laws for a single recurrence and the best vector in its rectangular Krylov space. Conditioning on the Gram matrix and a hidden column gives an exact sphere law for a contraction of the same data. Above threshold, half the leading first-stage degree suffices to enter a second transition. Below threshold, for cubic side $n$, relative strength $0<r<1$ and second degree $\\lfloor C\\log n\\rfloor$, the sharp log-bank exponent on scale $\\sqrt n$ for a nonvanishing direct product $|\\ip{a}{A}||\\ip{b}{B}|\\ge\\eps$ before multilinear refresh is $\\alpha_*=\\exp(1/(4C))/(2r^2 V)$. A deformed Jacobi matrix determines the first filter's variance gain $V$. We prove that final recovery after refresh can cost strictly less, even when every direct product vanishes. These claims concern a specified Gaussian search. Two single-cut applications price fresh address labels and calibrate a stopping rule.",
      "check": "Krylov filtering and restart checks",
      "title_zh": "尖峰随机张量的矩形 Krylov 窗口、条件球面半次数律与 BBP 阈值下的重启指数",
      "short": "Krylov windows and restarts",
      "short_zh": "Krylov 窗口与重启",
      "summary": "Different ways of reshaping the tensor have the same outlier threshold. The number of steps needed to recover a direction depends on the smaller matrix dimension.",
      "summary_zh": "张量按不同方式展开时，离群值出现的阈值相同。恢复一个方向要用多少步，取决于矩阵行数和列数中较小的那个。",
      "abstract_zh": "独立高斯噪声中，秩一张量的每种展开都有相同的物理离群阈值，但提取方向所需的次数取决于短边。我们推导单次递推与其矩形 Krylov 空间内最优向量的耦合临界窗口规律。对 Gram 矩阵和一个隐藏列取条件，得到同一数据收缩后的精确球面分布。阈值以上，第一阶段首阶次数的一半就足以进入第二次相变。阈值以下，对边长 $n$ 的立方张量、相对强度 $0<r<1$ 和第二阶段次数 $\\lfloor C\\log n\\rfloor$，若要求在多线性刷新前得到非消失的直接乘积 $|\\ip{a}{A}||\\ip{b}{B}|\\ge\\eps$，则 $\\sqrt n$ 尺度上重启库规模对数的精确指数为 $\\alpha_*=\\exp(1/(4C))/(2r^2 V)$。一个变形 Jacobi 矩阵决定第一道滤波器的方差增益 $V$。即使每个直接乘积都趋零，刷新后最终恢复的代价仍可能严格更低。这些结论针对指定的高斯搜索。两个单切割应用分别为新地址标签定价和校准停止规则。",
      "results": [
        "Above threshold, half the leading first-stage degree suffices to reach a second transition in the specified Gaussian search.",
        "After multilinear refresh, recovery can cost strictly less than obtaining a nonvanishing direct product beforehand."
      ],
      "results_zh": [
        "在指定高斯搜索中，超过阈值后，第一阶段首阶次数的一半就足以进入第二次相变。",
        "多线性刷新后恢复信号的代价，可能严格低于刷新前获得非消失直接乘积的代价。"
      ],
      "check_zh": "Krylov 滤波与重启检验",
      "pdf": "assets/papers/T06_spiked_random_tensors_strassen.pdf",
      "pdf_sha256": "fb627d4bd775e996452a017719c0b81863ca6a164df9d0991c7fe8227d1d6571",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T06_spiked_random_tensors_strassen",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T06_spiked_random_tensors_strassen/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T06_spiked_random_tensors_strassen/anc/verify_t06.py",
      "engine": null
    },
    {
      "code": "T07",
      "num": "T07",
      "series": "atg_theory",
      "slug": "t07",
      "pages": "22 pp.",
      "date": "2026-12-30",
      "title": "Heterogeneous Byzantine Frontiers, Finite-Memory Error Feedback, and Exact Aggregation Tradeoffs in Distributed Optimization",
      "abstract": "How much of a gradient can be recovered when honest workers have different accuracy guarantees and some identities cannot be trusted? For unknown smooth objectives on the line, we give the exact limiting squared-gradient risk under ordered, honest-mean-scaled report errors. A mixture of trimmed means attains the same radius as an exhaustive compatibility decoder. Two fixed quadratic worlds match it at every query. Individual smoothness preserves breakdown but can delay the floor. For identical channels with purely relative dispersion and finite radius we identify the exact onset gap. In a second experiment we separate statistical error from information lost in transmission: for a common lattice model we compute finite-horizon minimax risk from integer carries at deterministic precision, with or without final residues. Here a known gradient chart reduces stationarity to estimation. The same reduction makes disjoint-block communication a coding problem; on trees we match an interactive converse by a single progressive description per source.",
      "check": "Aggregation and error-feedback bounds",
      "title_zh": "分布式优化中的异质拜占庭边界、有限记忆误差反馈与精确聚合权衡",
      "short": "Heterogeneous aggregation",
      "short_zh": "异质聚合",
      "summary": "How accurately can a gradient be recovered when honest workers have different error bounds and some reports cannot be trusted?",
      "summary_zh": "诚实节点的误差界各不相同，且部分报告不可信时，能以多高的精度恢复梯度？",
      "abstract_zh": "诚实节点的精度保证各异且部分身份不可信时，能恢复多少梯度信息？对直线上未知的光滑目标，在报告误差有序且以诚实均值缩放的条件下，我们给出梯度平方风险的精确极限。截尾均值的混合达到穷举相容性解码器的半径。两个固定的二次目标情形在每次查询时都匹配该界。逐节点光滑性保持崩溃点不变，但可能延迟风险下限的出现。对通道相同、仅有相对离散且半径有限的情形，我们确定精确的起始差距。第二个实验区分统计误差和传输中的信息损失：在共同格点模型中，我们由确定精度下的整数进位计算有无末端余数两种情形的有限时域极小极大风险。已知梯度坐标图使平稳性问题化为估计问题。同一归约也将不相交分块通信化为编码问题；在树上，每个信源仅用一份渐进描述就能达到交互通信的逆界。",
      "results": [
        "For the specified one-dimensional errors, a mixture of trimmed means matches the radius of exhaustive compatibility decoding.",
        "On trees, one progressive description per source matches the interactive communication converse in the disjoint-block model."
      ],
      "results_zh": [
        "在指定的一维误差模型中，截尾均值的混合达到穷举相容性解码的半径。",
        "在不相交分块模型的树网络中，每个信源给出一份渐进描述即可达到交互通信的逆界。"
      ],
      "check_zh": "聚合与误差反馈界",
      "pdf": "assets/papers/T07_local_global_distributed_opt.pdf",
      "pdf_sha256": "0ca4aac0b7e7757a50bb7d0b625840590b63cbbae6189370385be582e6d408f1",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T07_local_global_distributed_opt",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T07_local_global_distributed_opt/T07_local_global_distributed_opt_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T07_local_global_distributed_opt/anc/verify_t07.py",
      "engine": null
    },
    {
      "code": "T08",
      "num": "T08",
      "series": "atg_theory",
      "slug": "t08",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "Quenched Prefix Information in Capped Gaussian Trees: Tied Bottlenecks and Sharp List Coverage in Ultrametric Attention",
      "abstract": "How many prefixes cover a prescribed fraction of a Gibbs measure? In a finite Gaussian hierarchy with exponentially growing branches, a cap changes the effective temperature of the generalized random energy model. The entropy rate of each prefix is the future minimum of the resulting entropy budgets. We identify the joint conditional fluctuations of prefix self-information in the first critical window and below it, and at a strictly pinned clip. At scale $\\sqrt n$, the minimum runs over all minimizing depths and acts on negative Gaussian partial sums under a cone tilt or a bridge. This gives the optimal top-$k$ missed mass at continuity points. Two trees with identical pressure curves, prefix rate, cut and budget have limiting errors $1/2$ and $0.32379$; neither tree is critical. A pinned clip can produce a half-atom, and a finer logarithmic scale resolves leaf coverage. We apply the law to minimax value inspection with known weights. A separate application uses the partition prefactor to calibrate a scalar feedback gate.",
      "check": "Gaussian-tree prefix coverage",
      "title_zh": "截顶高斯树中的淬火前缀信息：并列瓶颈与超度量注意力的精确列表覆盖",
      "short": "Prefix coverage in Gaussian trees",
      "short_zh": "高斯树的前缀覆盖",
      "summary": "How many prefixes account for a given share of Gibbs probability? Even if the leading rates match, coverage errors can differ.",
      "summary_zh": "多少个前缀能覆盖指定比例的 Gibbs 概率？即使一阶速率相同，覆盖误差也可能不同。",
      "abstract_zh": "多少个前缀才能覆盖 Gibbs 测度的指定比例？在分支数指数增长的有限层高斯树中，截顶改变了广义随机能量模型的有效温度。各前缀的熵率是由此得到的后续熵预算的最小值。我们刻画首个临界窗口内、窗口以下和严格钉扎的截断点处前缀自信息的联合条件波动。在 $\\sqrt n$ 尺度上，对所有达到最小值的深度取最小，作用对象是锥倾斜或桥条件下高斯部分和的负值。由此得到连续点处最优前 $k$ 项的遗漏质量。两棵树的压力曲线、前缀速率、切割和预算相同，极限误差却分别为 1/2 和 0.32379；两者均不处于临界状态。钉扎截断可产生质量为一半的原子，更细的对数尺度则能分辨叶节点覆盖率。我们将该规律用于已知权重下的极小极大值检查，并在另一应用中用配分函数的前因子校准标量反馈门。",
      "results": [
        "Each prefix entropy rate equals the minimum of the remaining entropy budgets. Tied depths contribute jointly to fluctuations.",
        "Two noncritical trees with identical pressure curves, prefix rate, cut and budget have limiting errors 1/2 and 0.32379."
      ],
      "results_zh": [
        "各前缀的熵率等于后续熵预算的最小值，并列达到最小值的深度共同影响波动。",
        "两棵非临界树具有相同的压力曲线、前缀速率、切割和预算，极限误差却分别为 1/2 和 0.32379。"
      ],
      "check_zh": "高斯树的前缀覆盖",
      "pdf": "assets/papers/T08_tropical_ultrametric_attention.pdf",
      "pdf_sha256": "1f2643255ecc6e92571a684fb990daccdc0cafe73f7462e16bddb32a1cebad1c",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T08_tropical_ultrametric_attention",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T08_tropical_ultrametric_attention/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T08_tropical_ultrametric_attention/anc/verify_t08.py",
      "engine": null
    },
    {
      "code": "T09",
      "num": "T09",
      "series": "atg_theory",
      "slug": "t09",
      "pages": "17 pp.",
      "date": "2026-12-30",
      "title": "Kronecker and Tensor-Train Preconditioning Obstructions: Bond-2 Transitions, Marginal-Power Envelopes, and Rank–Bit Frontiers",
      "abstract": "How much conditioning can a product metric buy, even with exact population moments? We certify optimality by equality of the one-site marginals of two extreme eigenspace states. The best condition number multiplies under sitewise tensor products, even when each local factor can couple all copies. Neither the operator Schmidt spectrum nor its augmentation by the full one-site marginals determines the answer. In the real skew-factor example, no locally rotated diagonal recovers the coupling exactly. A two-channel inverse does. We turn a relative spectral guarantee into simultaneous cut-capacity requirements, including an entropy rate for repeated blocks. For $k$ modes, raw condition $T$, best product condition $D$, and marginal exponent $\\alpha$, the sharp dimension-free supremum is $T^{1-\\alpha}D^{(k+1)\\alpha}$. A commuting family approaches it. Finally, for a sign-indexed curvature class we compute the exact joint minimax cost of rank and finite code length, allowing arbitrary positive definite decoders subject to the cut cap. A separate fixed-point calculation prices a shared exponent. These are statements about frozen operators; the comparison with polar updates is a directional one.",
      "check": "Product metrics and rank–bit bounds",
      "title_zh": "Kronecker 与张量列车预条件的障碍：键维数二的相变、边际幂包络与秩和比特的前沿",
      "short": "Product metric limits",
      "short_zh": "乘积度量的局限",
      "summary": "Knowing the exact population moments may still leave the best product metric unable to recover a coupling. A two-channel inverse can recover it exactly.",
      "summary_zh": "即使知道精确的总体矩，最优乘积度量仍可能遗漏某项耦合，双通道逆算子却能精确恢复它。",
      "abstract_zh": "即使精确知道总体矩，乘积度量能将条件数改善到什么程度？我们以两个极端特征子空间状态的单点边际量相等来认证最优性。逐点做张量积时，最佳条件数相乘，即便每个局部因子都能耦合全部副本。算子 Schmidt 谱不足以确定答案，补充所有单点边际量仍然不够。在实斜对称因子的例子中，局部旋转后的对角方案都无法精确恢复耦合，双通道逆算子可以。我们将相对谱保证转化为对各切割容量的同时要求，包括重复块的熵率。设模态数为 $k$、原始条件数为 $T$、最佳乘积条件数为 $D$、边际指数为 $\\alpha$，则不依赖维数的精确上确界为 $T^{1-\\alpha}D^{(k+1)\\alpha}$。一族可交换算子能逼近该界。最后，对一个由符号索引的曲率类，我们允许切割上限内任意正定解码器，算出秩和有限码长的精确联合极小极大代价。另用定点计算衡量共享指数的成本。结论针对冻结算子，与极更新只比较方向。",
      "results": [
        "The optimal condition number multiplies under sitewise tensor products even when local factors couple all copies.",
        "The operator Schmidt spectrum together with all one-site marginals does not determine the optimum."
      ],
      "results_zh": [
        "逐点做张量积时，最优条件数相乘，即便局部因子可耦合所有副本也如此。",
        "即便同时给出算子 Schmidt 谱和全部单点边际量，也不足以确定最优值。"
      ],
      "check_zh": "乘积度量与秩和比特的界",
      "pdf": "assets/papers/T09_kronecker_tt_precond_obstructions.pdf",
      "pdf_sha256": "2191e86b477e0cd82ff1a2ca176f344103b248a473e3fba07ee032855935e9b9",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T09_kronecker_tt_precond_obstructions",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T09_kronecker_tt_precond_obstructions/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T09_kronecker_tt_precond_obstructions/anc/verify_t09.py",
      "engine": null
    },
    {
      "code": "T10",
      "num": "T10",
      "series": "atg_theory",
      "slug": "t10",
      "pages": "23 pp.",
      "date": "2026-12-30",
      "title": "Finite-Precision Polar Iteration: Observation Thresholds, Rounded Cycles and Exact Replay With Sharp Error Bounds for Second-Kind Chebyshev Filters",
      "abstract": "How much polar error comes from storing the matrix, and how much from the iteration? On a family of five-by-five matrices we compute the exact minimax error after entrywise rounding and observation of low residue bits. We then exhibit a four-band trap for a fixed quintic, yet a single two-cycle for all 16,256 positive BF16 starts at most one in a specified scalar graph. On a non-diagonal block from one observation fiber we minimize the cost of up to six steps subject to both a spectral error tolerance and exact replay of every scaled Gram operation. A third residue bit makes error $1/64$ attainable but reduces the maximum shift from 59 to 56 for our decoder at tolerance $1/8$. The replay test uses the true finite maximum and subnormal divisibility. For second-kind filters we distinguish a sharp alignment threshold under independent stage balls from the error of an actual rounded recurrence, with matching input witnesses at the spectral edge. The optima are conditional on the observations, graphs and costs specified here.",
      "check": "Polar iteration and Chebyshev error",
      "title_zh": "有限精度极迭代：观测阈值、舍入周期、精确回放与第二类 Chebyshev 滤波器的紧误差界",
      "short": "Precision in polar iteration",
      "short_zh": "极迭代中的精度",
      "summary": "Which errors enter when a matrix is stored, and which arise later in a rounded polar iteration?",
      "summary_zh": "哪些误差来自矩阵存储，哪些误差来自之后的舍入极迭代？",
      "abstract_zh": "极分解误差有多少来自存储矩阵，又有多少来自迭代？对一族五阶方阵，我们计算逐项舍入并观测余数低位后的精确极小极大误差。随后展示固定五次多项式的四带陷阱；但在指定标量计算图中，所有不超过 1 的 16,256 个正 BF16 初值只对应一个二周期。对同一观测纤维中的一个非对角块，我们在满足谱误差容限且每次缩放 Gram 运算均可精确回放的前提下，极小化至多六步的成本。第三个余数位使误差 1/64 可达，但在容差 1/8 下，本文解码器的最大移位从 59 降至 56。回放检验使用真实的有限最大值和次正规数的整除性。对第二类滤波器，我们区分独立阶段误差球下的精确对齐阈值和实际舍入递推的误差，并在谱边缘给出匹配的输入见证。最优值以本文指定的观测、计算图和成本为条件。",
      "results": [
        "In a specified scalar graph, all 16,256 positive BF16 starts at most one lead to a single two-cycle.",
        "A third residue bit permits error 1/64, yet at tolerance 1/8 the decoder’s maximum shift falls from 59 to 56."
      ],
      "results_zh": [
        "在指定标量计算图中，不超过 1 的 16,256 个正 BF16 初值都导向同一个二周期。",
        "增加第三个余数位使误差 1/64 可达，但在容差 1/8 下，该解码器的最大移位从 59 降至 56。"
      ],
      "check_zh": "极迭代与 Chebyshev 误差",
      "pdf": "assets/papers/T10_arithmetic_bit_complexity_solvers.pdf",
      "pdf_sha256": "d59db28796f6bfaabad51e4b191724df2081fbd4f7405f9a8a343a5209e6c858",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_theory/T10_arithmetic_bit_complexity_solvers",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_theory/T10_arithmetic_bit_complexity_solvers/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_theory/T10_arithmetic_bit_complexity_solvers/verify_t10.py",
      "engine": null
    },
    {
      "code": "A01",
      "num": "A01",
      "series": "atg_applied",
      "slug": "a01",
      "pages": "25 pp.",
      "date": "2026-12-30",
      "title": "What survives a four-bit KV cache? A CPU study of scaling, eviction and sparse reads",
      "abstract": "The geometry that minimizes a surrogate noise law can be irrelevant to an implemented codec. We prove that diagonal gains cancel on ideal per-channel key grids and show how finite endpoints break that identity. Across three archived Qwen2.5-0.5B traces, Geom4 had lower mean error than local KIVI4 in 11 of 12 nested comparisons. On the earlier validation trace at 8192, its error was 23.71% higher. The dense bridge costs 29.5% more retained memory than KIVI4 after a 512-to-768 model run. The historical no-frontier policy scores 8.76148 perplexity against SafeEvict's 9.64479, with the same six answers. We therefore separate key scaling from phase, scalar-grid changes and value maps, and separate resident bytes from inspected rows. New CPU experiments cover all 24 layers, a 64-cell factorial, 2048 continuation labels per setting, and single-copy retrieval with distractors. We find no universal advantage for balancing, guarded eviction or the native bridge. We give conditional perturbation bounds and an executable audit of the contrary cases.",
      "check": "Compression, eviction and cache traces",
      "title_zh": "四比特 KV 缓存保留了什么？缩放、淘汰与稀疏读取的 CPU 研究",
      "short": "Four-bit KV caches",
      "short_zh": "四比特 KV 缓存",
      "summary": "A key rescaling can cancel out on an ideal grid. Finite endpoints, eviction and the cost of reading rows change the comparison.",
      "summary_zh": "在理想网格上，键缩放的作用可能完全抵消。有限端点、淘汰策略和读行成本都会改变比较结果。",
      "abstract_zh": "使代理噪声模型最优的几何结构，对实际编解码器可能不起作用。我们证明对角增益在理想逐通道键网格上会相互抵消，并展示有限端点如何打破这一恒等式。三条存档的 Qwen2.5-0.5B 轨迹共做 12 组嵌套比较，Geom4 有 11 组平均误差低于局部 KIVI4。早期验证轨迹长度为 8192 时，其误差高出 23.71%。模型从 512 运行至 768 后，稠密桥接比 KIVI4 多占 29.5% 的驻留内存。历史无前沿策略的困惑度为 8.76148，SafeEvict 为 9.64479，两者给出的六个答案相同。因此我们将键缩放与相位、标量网格变化和值映射分开，也将驻留字节数与检查的行数分开。新增 CPU 实验覆盖全部 24 层、64 个析因组合、每种设置 2048 个续写标签，以及含干扰项的单副本检索。平衡、带保护的淘汰和原生桥接均无普遍优势。本文给出条件扰动界和可执行的反例审计。",
      "results": [
        "Across three archived Qwen2.5-0.5B traces, Geom4 had lower mean error than local KIVI4 in 11 of 12 nested comparisons. On the earlier validation trace at 8192, its error was 23.71% higher.",
        "After the 512-to-768 run, the dense bridge retained 29.5% more memory than KIVI4. No policy performed better in every test."
      ],
      "results_zh": [
        "三条存档的 Qwen2.5-0.5B 轨迹共做 12 组嵌套比较，Geom4 有 11 组平均误差低于局部 KIVI4。早期验证轨迹长度为 8192 时，其误差高出 23.71%。",
        "从 512 运行到 768 后，稠密桥接比 KIVI4 多占 29.5% 的驻留内存。没有一种策略在每项测试中都更好。"
      ],
      "check_zh": "压缩、淘汰与缓存轨迹",
      "pdf": "assets/papers/A01_kv_geom_cache_engine.pdf",
      "pdf_sha256": "a2567571ae22e5b7c666f96d67453d603ef931346e148bc65c2e8b2817e9958b",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A01_kv_geom_cache_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A01_kv_geom_cache_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A01_kv_geom_cache_engine/code/verify_a01.py",
      "engine": "kv_geom_cache"
    },
    {
      "code": "A02",
      "num": "A02",
      "series": "atg_applied",
      "slug": "a02",
      "pages": "26 pp.",
      "date": "2026-12-30",
      "title": "ChebySoftPolarMuon: Routing with a Split-Half Variance Estimate — Signal Scale, Residuals and the Cost of Chebyshev Filtering in Matrix Optimization",
      "abstract": "We test whether an adaptive matrix update needs a deep polynomial filter or mainly a change in scale. Independent gradient halves estimate mean entry variance without bias under a common mean and uncorrelated errors. The resulting routing decision has no such guarantee. In the earlier four-arm study, the adaptive method had 23.20% less factorization error than Raw Muon but performed worse than Raw on both transfer tests. We now bound the residual independently of width, correct two floating-point failures and replay separately tuned policies. With separate tuning, gating alone gave lower error on all 20 noisy factorization streams. Using the polynomial policy’s learning rate reversed the comparison of means. On a white three-spike quadratic, depth helps and dropping the residual helps further. We separate step counts from elapsed time and variance identification from routing.",
      "check": "Split-gradient filtering and residuals",
      "title_zh": "ChebySoftPolarMuon：用对半分割的方差估计做路由，考察矩阵优化的信号尺度、残差与 Chebyshev 滤波成本",
      "short": "ChebySoftPolarMuon",
      "short_zh": "ChebySoftPolarMuon 路由",
      "summary": "Does the update need a higher-degree polynomial or only a change in scale? The result depends on how the learning rate is tuned.",
      "summary_zh": "更新时要提高多项式次数，还是只需调整尺度？结果取决于学习率的设置。",
      "abstract_zh": "我们检验自适应矩阵更新究竟需要深层多项式滤波，还是主要需要改变尺度。在均值相同且误差不相关的条件下，两份独立的半梯度可无偏估计元素方差的平均值，但由此作出的路由决策没有同样的保证。早期四组对比中，自适应方法的分解误差比 Raw Muon 低 23.20%，两项迁移测试的表现却都不如 Raw Muon。本文给出与宽度无关的残差界，修正两个浮点故障，并分别调参后回放各策略。分别调参时，单用门控在 20 条含噪矩阵分解数据流上的误差都较低。改用多项式策略的学习率后，两者的平均误差排序相反。在白噪声三尖峰二次型上，加深滤波有效，去掉残差还能进一步改善。我们分别报告步数与耗时，并区分方差识别和路由。",
      "results": [
        "Under a common mean and uncorrelated errors, the variance estimate is unbiased. The routing decision has no such guarantee.",
        "With separate tuning, gating alone gave lower error on all 20 noisy factorization streams. Using the polynomial policy’s learning rate reversed the comparison of means."
      ],
      "results_zh": [
        "均值相同且误差不相关时，方差估计无偏；路由决策没有同样的保证。",
        "分别调参时，单用门控在 20 条含噪矩阵分解数据流上的误差都较低。改用多项式策略的学习率后，两者的平均误差排序相反。"
      ],
      "check_zh": "分半梯度滤波与残差",
      "pdf": "assets/papers/A02_cheby_muon_engine.pdf",
      "pdf_sha256": "1467280e3d6e936966fda7391c1cd5cf7f7139e0ebe4e82d8240caa696fa2feb",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A02_cheby_muon_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A02_cheby_muon_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A02_cheby_muon_engine/code/verify_a02.py",
      "engine": "cheby_muon"
    },
    {
      "code": "A03",
      "num": "A03",
      "series": "atg_applied",
      "slug": "a03",
      "pages": "23 pp.",
      "date": "2026-12-30",
      "title": "Lambert-RLVR: When Does Another Check Pay? Serial Search, Prefix Ranking and Reference Alarms",
      "abstract": "We study three limits of verification under a budget: serial search with fresh bits, ranking pre-generated traces and testing for excess verifier exploitation. A Lambert relaxation and discrete ladder law price infinite-horizon screening; a finite Bellman calculation measures the gap for a specified action set. In the original medium simulation, computing counts only as needed selected the same answer and reduced the apparent cost ratio from 2.45 to 1.33. Allowing depths one and two reverses the mean ordering against fitted discrete search; on fresh streams the paired cost interval includes zero. In medium, Sign, tuned on labeled simulations and requiring no evaluation audits, costs less than both. On 686 held-out problems, a syntax proxy cannot distinguish any mixed code pool; a prefix race gives no consistent advantage. An ordered paired reference yields a finite-horizon risk bound under conditional matching. A bounded-mean control reproduces every original drift alarm time, and a stale reference breaks the interpretation. This is a boundary study with controlled simulations and score replay, not evidence of inference speedup or prevention of training collapse.",
      "check": "Search budgets and reference alarms",
      "title_zh": "Lambert-RLVR：多查一次何时划算？串行搜索、前缀排序与参照告警",
      "short": "Lambert-RLVR",
      "short_zh": "Lambert-RLVR 验证预算",
      "summary": "The cost of a check depends on what it does: obtain a new bit, rank saved outputs or compare an answer with a reference.",
      "summary_zh": "一次检查要花多少成本，取决于它是获取一个新比特、给已有结果排序，还是把答案与参照比较。",
      "abstract_zh": "我们研究预算约束下验证的三个边界：利用新比特做串行搜索、为预生成轨迹排序，以及检测验证器被过度利用的情况。Lambert 松弛与离散阶梯律为无限时域筛选定价，有限 Bellman 计算衡量指定动作集下的差距。原中等规模模拟中，按需计算票数选出了相同答案，表观成本比从 2.45 降到 1.33。允许深度一和二后，与拟合离散搜索的均值排序反转；在新数据流上，配对成本差区间包含零。在中等规模设置中，用带标签模拟调参且评估时无需审计的 Sign 成本低于两者。在 686 道留出题上，语法代理无法区分任何混合代码池，前缀竞赛也没有稳定优势。条件匹配时，有序配对参照可给出有限时域风险界。有界均值对照重现了原有的全部漂移告警时点，而过时的参照会使告警失去原先的含义。这项研究借助受控模拟和得分回放考察边界，不能据此认定推理加速或训练坍缩得以避免。",
      "results": [
        "In the original medium simulation, computing counts only as needed selected the same answer and reduced the apparent cost ratio from 2.45 to 1.33.",
        "On 686 held-out problems, comparing prefixes gave no consistent improvement. An outdated reference made the alarms hard to interpret."
      ],
      "results_zh": [
        "原中等规模模拟中，按需计算票数选出了相同答案，表观成本比从 2.45 降到 1.33。",
        "在 686 道留出题上，比较前缀没有稳定改善结果。参照过时后，告警难以解释。"
      ],
      "check_zh": "搜索预算与参照告警",
      "pdf": "assets/papers/A03_lambert_rlvr_engine.pdf",
      "pdf_sha256": "31aae1cc70f322e05170aa53763ef7e7b0ba8343a02c2e984a140b562b504e18",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A03_lambert_rlvr_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A03_lambert_rlvr_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A03_lambert_rlvr_engine/code/verify_a03.py",
      "engine": "lambert_rlvr"
    },
    {
      "code": "A04",
      "num": "A04",
      "series": "atg_applied",
      "slug": "a04",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "geom_stabilizer: Fold-Safe Learned QK-Norm, Momentum Depth-Scaled Polar Optimization, and Soft-Triggered Edge-of-Stability Damping for Deep Transformers",
      "abstract": "Three interventions in Transformer training can reduce a diagnostic while hurting prediction. We study when each intervention should leave its baseline alone. The learned guard leaves scores unchanged below a threshold that varies by row. A momentum polar optimizer preserves the Muon rate when residual branches already carry inverse-square-root scaling. A directional curvature trigger reverts to partial polar descent below a specified threshold. We derive the corresponding identities and give counterexamples to stronger guarantees. In 666 deterministic CPU byte-model trials, including 237 runs on held-out seeds, the learned guard reduces 2,048-byte perplexity from 23.6273 to 23.3749 relative to a fixed guard, versus 23.3636 for unconstrained QK-Norm. Under high gain, majority rows fall from 14,891 to 340 of 55,296 but perplexity increases. At depth 36, branch-aware transfer reduces Gram drift relative to unscaled Muon, yet gives up much of the old optimizer's drift advantage. Triggered damping matched raw polar at moderate learning rates and performed better in all nine higher-rate test pairs. At the largest rate there were no ramp steps. A separate open experiment tests matched interventions on prose. The guard misses a .02 nat/byte loss tolerance on two authors; at rate .64 the sign of the gating effect reverses across estimators.",
      "check": "Gain guards, damping and trace checks",
      "title_zh": "geom_stabilizer：深层 Transformer 的防折叠可学习 QK 归一化、深度缩放动量极优化与软触发稳定性边缘阻尼",
      "short": "Transformer stability guards",
      "short_zh": "Transformer 稳定性保护",
      "summary": "An attention guard or damping rule can improve a diagnostic while making predictions worse. When should it leave the baseline unchanged?",
      "summary_zh": "注意力保护和阻尼可能改善诊断指标，却损害预测。何时该保留基线更新？",
      "abstract_zh": "Transformer 训练中的三种干预都可能降低某个诊断指标，却损害预测。我们研究何时应让基线保持不变。每行的阈值不同。低于该阈值时，学习得到的限制规则不改变分数。当残差分支已按深度的平方根倒数缩放时，动量极优化器保留 Muon 学习率。方向曲率触发器在指定阈值以下退回部分极下降。我们推导相应恒等式，并给出否定更强保证的反例。666 次确定性 CPU 字节模型试验中有 237 次采用留出种子；相较固定保护，可学习保护将 2,048 字节困惑度从 23.6273 降到 23.3749，无约束 QK 归一化则为 23.3636。高增益下，55,296 行中单项权重过半的行数从 14,891 降至 340，困惑度却升高。深度为 36 时，考虑分支的迁移比未缩放 Muon 减少了 Gram 漂移，却失去旧优化器的大部分漂移优势。中等学习率下，触发阻尼与原始极分解更新表现相同。九组高学习率配对测试中，触发阻尼表现较好。最大学习率下没有逐步提高学习率的步骤。另一个开放实验在散文上做配对干预。保护机制在两位作者的文本上未达到每字节 0.02 nat 的损失容限；学习率为 0.64 时，门控效应的符号随估计器反转。",
      "results": [
        "In 666 CPU trials the learned guard scored 23.3749 perplexity versus 23.6273 for a fixed guard and 23.3636 for unconstrained QK-Norm.",
        "At high gain, majority rows fell from 14,891 to 340 of 55,296 while perplexity increased."
      ],
      "results_zh": [
        "666 次 CPU 试验中，可学习保护的困惑度为 23.3749，固定保护为 23.6273，无约束 QK 归一化为 23.3636。",
        "高增益下，55,296 行中单项权重过半的行数从 14,891 降至 340，困惑度却上升。"
      ],
      "check_zh": "增益保护、阻尼与轨迹核验",
      "pdf": "assets/papers/A04_geom_stabilizer_engine.pdf",
      "pdf_sha256": "6b032fe6d938224aa553426254f92595111bdab37ad760aeff5cc8fccd626f9a",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A04_geom_stabilizer_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A04_geom_stabilizer_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A04_geom_stabilizer_engine/code/verify_a04.py",
      "engine": "geom_stabilizer"
    },
    {
      "code": "A05",
      "num": "A05",
      "series": "atg_applied",
      "slug": "a05",
      "pages": "28 pp.",
      "date": "2026-12-30",
      "title": "Skip-Cayley-SSM: When Should a Cache Admission Freeze Recurrent Memory? Conditional Risk and Fixed-Budget Tests",
      "abstract": "Should a cached binding still edit recurrent memory? Across four paired tests of delta and rotated delta, freezing gave lower mean squared error than muting the payload. The reverse occurred in some individual episodes. For one final admission with spherical future writes and known delay, our conditional rule saves .00227 versus always freezing (mean of episode-level per-miss MSE differences), only .00016 beyond mean transport. Query drift can reverse the predicted sign. With 1,288 bytes of persistent storage, FP32 prefix hybrids had lower error at 16 and 24 undelayed simplex writes. With lossless value indices, pure KV had lower error at both counts. On learned bindings the wider FP32 recurrent model had lower answer NLL than Freeze at training and double load. Freeze had lower NLL than All and Mute at training load but higher NLL at double load. Storing symbols and rebuilding Full attention fits in 994 bytes through 496 writes with unchanged logits. A bigram model had the lowest perplexity on long synthetic sequences. Neither prose nor CPU timings establish a general hybrid advantage.",
      "check": "Memory admission and paired risk tests",
      "title_zh": "Skip-Cayley-SSM：写入缓存时何时应冻结循环记忆？条件风险与固定预算检验",
      "short": "Cache admission and memory",
      "short_zh": "缓存准入与记忆",
      "summary": "Should a binding stored in an exact cache still update recurrent memory? Delays, query drift and storage format all matter.",
      "summary_zh": "绑定关系进入精确缓存后，是否还应更新循环记忆？延迟、查询漂移与存储格式都会影响答案。",
      "abstract_zh": "已缓存的绑定关系还应改写循环记忆吗？增量和旋转增量的四组配对测试中，冻结的均方误差低于将写入内容置零的方案。部分单次试验的结果相反。对最后一次准入，若未来写入服从球面对称分布且延迟已知，条件规则相对始终冻结节省 0.00227（按轮次计算的每次未命中均方误差差值的均值），比平均输运仅多节省 0.00016。查询漂移可使预测符号反转。持久存储为 1,288 字节时，在 16 次和 24 次无延迟单纯形写入中，FP32 前缀混合方案误差较低。改用无损值索引后，两项都是纯 KV 误差较低。对学习得到的绑定关系，较宽的 FP32 循环模型在训练负载和双倍负载下的答案 NLL 都低于 Freeze。与 All 和 Mute 相比，Freeze 的 NLL 在训练负载下较低，在双倍负载下较高。存储符号并重建完整注意力可在 994 字节内处理多达 496 次写入，且 logits 不变。在长合成序列上，二元语言模型的困惑度最低。散文实验与 CPU 计时均未确立混合方案的普遍优势。",
      "results": [
        "Across four paired tests of delta and rotated delta, freezing gave lower mean squared error than muting the payload. The reverse occurred in some individual episodes.",
        "With 1,288 bytes of persistent storage, FP32 prefix hybrids had lower error at 16 and 24 undelayed simplex writes. With lossless value indices, pure KV had lower error at both counts."
      ],
      "results_zh": [
        "增量和旋转增量的四组配对测试中，冻结的均方误差低于将写入内容置零的方案。部分单次试验的结果相反。",
        "持久存储为 1,288 字节时，在 16 次和 24 次无延迟单纯形写入中，FP32 前缀混合方案误差较低。改用无损值索引后，两项都是纯 KV 误差较低。"
      ],
      "check_zh": "记忆准入与配对风险检验",
      "pdf": "assets/papers/A05_skip_cayley_ssm_engine.pdf",
      "pdf_sha256": "bc09a91ebb0f85c370393c5d508932050747ac0c67e7179026b8971350dff5b8",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A05_skip_cayley_ssm_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A05_skip_cayley_ssm_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A05_skip_cayley_ssm_engine/code/verify_a05.py",
      "engine": "skip_cayley_ssm"
    },
    {
      "code": "A06",
      "num": "A06",
      "series": "atg_applied",
      "slug": "a06",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "When a Balanced Basis Fails at Four Bits: Tracing Decoder Error to Value and Output Projections",
      "abstract": "An optimal metric leaves the orientation of a matrix factor undetermined. A block quantizer sees that orientation. On 16 orthogonal products, changing only which fixed-variance optimum represented the solution increased the number of cases favoring MXFP4 from 1 to 16. A decoder does not admit the same reduction. We therefore intervene within the legal value spaces of grouped-query attention. On twelve separate WikiText-2 articles, replacing only the value and output projections of a directly rounded Qwen2.5-0.5B with those of a jointly balanced policy raises perplexity from 18.16 to 5528.22. Replacing only query and key gives 18.11. The full policy scores 6482.26. In common coordinates, reverting the value pair reduces 6482.04 to 18.32. Changing frame at fixed value metric gives 19.89. A bounded policy that leaves values alone scores 18.05 in the original short test, against 17.70 for a diagonal control. We report a second checkpoint, calibration variation and a separate full-split score. These are dense CPU simulations, not kernel measurements.",
      "check": "Four-bit projection error and balances",
      "title_zh": "平衡基在四比特下为何失效：将解码器误差追溯至值投影与输出投影",
      "short": "Four-bit projection errors",
      "short_zh": "四比特投影误差",
      "summary": "A metric leaves the choice of basis open. Four-bit rounding can make that choice decisive for a decoder.",
      "summary_zh": "度量不能唯一确定基的方向。四比特舍入时，这一选择可能左右解码器的表现。",
      "abstract_zh": "最优度量没有确定矩阵因子的方向，分块量化器却能感知方向。在 16 个正交乘积上，固定方差不变，只更换同一最优解的表示方式，MXFP4 表现较好的次数从 1 次增至 16 次。解码器无法做同样的归约，因此我们在分组查询注意力允许的值空间内干预。在 12 篇独立的 WikiText-2 文章上，对直接舍入的 Qwen2.5-0.5B 仅换入联合平衡策略的值投影和输出投影，困惑度从 18.16 升至 5528.22。仅替换查询和键则为 18.11，完整策略为 6482.26。在共同坐标中，还原值投影对使困惑度从 6482.04 降至 18.32。固定值度量而改变标架得到 19.89。保留值不变的有界策略在原短测试中为 18.05，对角对照为 17.70。我们还报告第二个检查点、校准变化及另一次完整划分得分。这些是稠密 CPU 模拟，未测量原生内核。",
      "results": [
        "On 16 orthogonal products, changing only which fixed-variance optimum represented the solution increased the number of cases favoring MXFP4 from 1 to 16.",
        "Replacing only value and output projections raised perplexity from 18.16 to 5528.22 on 12 articles. Replacing only query and key gave 18.11."
      ],
      "results_zh": [
        "在 16 个正交乘积上，固定方差不变，只更换同一最优解的表示方式，MXFP4 表现较好的次数从 1 次增至 16 次。",
        "在 12 篇文章上，仅替换值与输出投影使困惑度从 18.16 升至 5528.22；仅替换查询与键则为 18.11。"
      ],
      "check_zh": "四比特投影误差与平衡变换",
      "pdf": "assets/papers/A06_tri_quant_engine.pdf",
      "pdf_sha256": "31bd8e68479606cd349fa3a576423afe2d1af8e06ee876cf51a400e0ebec0ed2",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A06_tri_quant_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A06_tri_quant_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A06_tri_quant_engine/code/verify_a06.py",
      "engine": "tri_quant"
    },
    {
      "code": "A07",
      "num": "A07",
      "series": "atg_applied",
      "slug": "a07",
      "pages": "22 pp.",
      "date": "2026-12-30",
      "title": "What Does Wide Polar Repair Buy? A Two-Store Audit of Low-Precision Muon",
      "abstract": "A momentum store can lose a direction that a weight store would have absorbed anyway. We separate these failures in a CPU simulator and ask what two singular-value checks per matrix buy beyond a short polynomial schedule. In a bias-free pre-normalized Transformer, centering predicts a missing channel direction at the first update. We give a sufficient condition for reducing directional error without a decomposition. A Frobenius bound certifies 125 of 130 first-step Alice matrices; adding row and column norms post hoc certifies all 130. On 60 MXFP4 matrix fits, selection and escape with a cubic finish suffice to improve every initial loss without SVD recovery. We distinguish these results from held-out cross-entropy. At 144 steps, mean test losses (Full / no rank checks / simple three-plus-two) are 2.2478 / 2.2522 / 2.2612 and 2.2467 / 2.2486 / 2.2390 nats on Alice and Austen, respectively. Five paired seeds per task, validation at the training horizon, and fixed-precision contrasts expose the costs of attributing a bundled gain to any one mechanism. We report failures, logical and decoded state, and elapsed-time budgets; these are simulated stores, not native low-bit kernels.",
      "check": "Momentum and weight-store audits",
      "title_zh": "宽矩阵极修复有何收益？低精度 Muon 的双存储审计",
      "short": "Low-precision Muon",
      "short_zh": "低精度 Muon",
      "summary": "A direction lost when storing momentum may have been too small to change the stored weight. Testing the two rounding steps separately shows what polar correction changes.",
      "summary_zh": "保存动量时丢失的方向，可能本来就不足以改变写回的权重。分开测试两次舍入，可以看出极分解修正改变了什么。",
      "abstract_zh": "动量存储丢掉的方向，可能本来也会被权重存储吸收。我们在 CPU 模拟器中分离这两类失效，考察每个矩阵做两次奇异值检查相较短多项式调度能多带来什么。在无偏置、前置归一化的 Transformer 中，中心化预示首次更新缺少一个通道方向。我们给出无需分解即可减少方向误差的充分条件。Frobenius 界认证了 Alice 首步 130 个矩阵中的 125 个；事后加入行列范数可认证全部 130 个。60 次 MXFP4 矩阵拟合只用选择、逃逸和三次收尾就都改善了初始损失，无需 SVD 恢复。这些结果需与留出交叉熵区分。第 144 步时，完整方案、不做秩检查、简易三加二方案的平均测试损失在 Alice 上依次为 2.2478、2.2522、2.2612 nat，在 Austen 上为 2.2467、2.2486、2.2390 nat。每项任务五个配对种子、训练终点验证和固定精度对照揭示了将组合收益归于单一机制的局限。本文报告失败、逻辑状态和解码状态及耗时预算，研究的是模拟存储，未测试原生低比特内核。",
      "results": [
        "A Frobenius bound certified 125 of 130 first-step Alice matrices. Adding row and column norms after the fact covered all 130.",
        "All 60 MXFP4 fits improved over initialization without SVD recovery. Held-out text losses did not give one consistent ordering."
      ],
      "results_zh": [
        "Frobenius 界认证了 Alice 首步 130 个矩阵中的 125 个；事后加入行列范数后覆盖全部 130 个。",
        "60 次 MXFP4 拟合均无需 SVD 恢复就改善了初始损失。留出文本的损失排序并不一致。"
      ],
      "check_zh": "动量与权重存储审计",
      "pdf": "assets/papers/A07_dyadic_muon_engine.pdf",
      "pdf_sha256": "4fb21df1d5e891d9893703f1da75dba2a60e7c0081420e018540330b21a85723",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A07_dyadic_muon_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A07_dyadic_muon_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A07_dyadic_muon_engine/code/verify_a07.py",
      "engine": "dyadic_muon"
    },
    {
      "code": "A08",
      "num": "A08",
      "series": "atg_applied",
      "slug": "a08",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "tt_shampoo: Two-Product Solves, Spectral Diagnostics, and the Limits of Learning a Second Channel",
      "abstract": "When curvature is supplied, a second product term can represent a skew coupling that diagonal entries in a real product basis miss. Learning that term from recent gradients is harder. Crossing metric source with step normalization on four quadratics, the supplied raw step reaches relative loss $10^{-6}$ on 30 of 40 starts; the fitted raw step reaches it on none. With momentum and normalization, the absolute grid selected by terminal loss yields only 10 supplied hits. A dimension-matched grid restores 30/40 on new streams. On two texts, the ratio sketch and inflation test match their respective spectral labels on 280 audited refresh windows. Yet the exact ratio rule mispredicts whether clipping improves on the product in 120 windows versus 96 errors for a constant prediction. Excluding 91 polar actions leaves 78 versus 62 errors. We test feedback against pilot schedules, fixed optimizers and phase-preserving permutations under a common state cap. The paired loss gap against a pilot schedule is $-.00040$ nats (95 percent interval $[-.00934,.00853]$); the data do not establish a useful advantage for feedback.",
      "check": "Tensor-train solves and diagnostics",
      "title_zh": "tt_shampoo：双乘积求解、谱诊断与学习第二通道的局限",
      "short": "Two-product preconditioning",
      "short_zh": "双乘积预条件",
      "summary": "In some cases two product terms represent curvature exactly where one cannot. Can we estimate the second term from recent gradients?",
      "summary_zh": "有时一个乘积项无法精确表示曲率，两个就可以。能否根据近期梯度估计第二项？",
      "abstract_zh": "已知曲率时，加入第二个乘积项可以表示实乘积基对角元未能反映的斜对称耦合。要从近期梯度中学得这一项则困难得多。在四个二次型上交叉比较度量来源和步长归一化，采用给定度量的原始步在 40 个初值中有 30 个达到相对损失 $10^{-6}$，拟合度量的原始步无一达到。加入动量与归一化后，按终点损失选择的绝对网格只使给定度量命中 10 次；匹配维数的网格在新数据流上恢复到 30/40。在两份文本的 280 个受审刷新窗口中，比率草图和膨胀检验均与各自的谱标签一致。然而，精确比率规则对裁剪能否优于乘积方案误判了 120 个窗口，常数预测仅错 96 个。剔除 91 个极更新动作后，误判分别为 78 与 62 个。我们在共同状态上限下，将反馈与先导调度、固定优化器和保相位置换比较。相对先导调度的配对损失差为 −0.00040 nat（95% 区间为 [−0.00934, 0.00853]），数据未能证明反馈具有实用优势。",
      "results": [
        "With raw steps, supplied curvature reached relative loss 10⁻⁶ in 30 of 40 starts. Fitted curvature reached it in none.",
        "The paired gap against a pilot schedule was −0.00040 nats with a 95% interval of [−0.00934, 0.00853]."
      ],
      "results_zh": [
        "采用原始步时，给定曲率在 40 个初值中有 30 个达到相对损失 10⁻⁶，拟合曲率无一达到。",
        "相对先导调度，配对损失差为 −0.00040 nat，95% 区间为 [−0.00934, 0.00853]。"
      ],
      "check_zh": "张量列车求解与诊断",
      "pdf": "assets/papers/A08_tt_shampoo_engine.pdf",
      "pdf_sha256": "4b0ed30bd1d8cb994e8e6da6185bac7bb84fcb421d5a601ad39f963cc94a1dc4",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A08_tt_shampoo_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A08_tt_shampoo_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A08_tt_shampoo_engine/code/verify.py",
      "engine": "tt_shampoo"
    },
    {
      "code": "A09",
      "num": "A09",
      "series": "atg_applied",
      "slug": "a09",
      "pages": "24 pp.",
      "date": "2026-12-30",
      "title": "Sparse Reads and Expert Balance: What Does Binary Routing Add?",
      "abstract": "When does per-query structure justify its cost? We solve a finite tree minimax problem by conductance allocation, then distinguish that linear optimum from the ratio estimator used for attention. In a fixed test on four newly trained byte models, we replaced attention in one layer, measured next-byte loss and counted the cost of every index build. At 128 and 256 frozen rows, two layers and two budgets, all strict policies meet a .02-nat loss limit but only one of eight settings also meets .01 head MSE. There a fixed cut gives .00419 versus .00515 for adaptive depth. No sparse method saved enough CPU time to offset its cost. The alignment check selected the fallback in every test. Separately, soft contraction cannot ensure balanced hard dispatch. With equal controller searches and 20 new paired seeds, the three-step policy raises load variation by .07688 over one step (95 percent interval .05104 to .10273), exceeding a .03 materiality threshold. We report the decision tests, including when a simpler control suffices, rather than a speedup.",
      "check": "Prefix routing and expert balance",
      "title_zh": "稀疏读取与专家均衡：二叉路由增加了什么？",
      "short": "Binary routing",
      "short_zh": "二叉路由",
      "summary": "Include index construction when timing sparse attention. Equal routing probabilities do not guarantee equal numbers of tokens per expert.",
      "summary_zh": "测量稀疏注意力耗时时要计入建索引的时间。路由概率均衡，不保证每个专家实际收到的词元数相同。",
      "abstract_zh": "逐查询结构何时值得付出额外成本？我们用电导分配求解有限树上的极小极大问题，并将线性最优解与注意力实际使用的比率估计量区分开。在四个新训练的字节模型上按固定方案测试：替换一层注意力，测量下一字节预测损失，计入每次建索引的成本。对 128 和 256 个冻结行、两层和两种预算，所有严格策略均满足 0.02 nat 的损失限制，但八种设置中仅一种还满足 0.01 的注意力头均方误差限制。该设置下固定切割为 0.00419，自适应深度为 0.00515。稀疏方法节省的 CPU 时间都不足以抵消额外开销。对齐检查每次都选用备用方案。另一方面，软收缩不能保证硬派发均衡。在控制器搜索预算相同、使用 20 个新配对种子时，三步策略比单步策略使负载变异增加 0.07688（95% 区间为 0.05104 至 0.10273），超过 0.03 的实质差异阈值。本文报告决策检验，包括简单对照何时已经足够，不主张加速。",
      "results": [
        "Just one of eight settings met both error limits. There the fixed cut had head MSE 0.00419 versus 0.00515 for adaptive depth.",
        "Across 20 paired seeds, three controller steps increased load variation by 0.07688 over one step."
      ],
      "results_zh": [
        "八种设置中仅一种同时满足两个误差限制。该设置下固定切割的头部均方误差为 0.00419，自适应深度为 0.00515。",
        "在 20 个配对种子上，三步控制比单步控制使负载变异增加 0.07688。"
      ],
      "check_zh": "前缀路由与专家负载均衡",
      "pdf": "assets/papers/A09_ultrametric_router_engine.pdf",
      "pdf_sha256": "a4d96990c3e5f0b66b8b8d237d25ba15bba012bc4e6af3ca17d558b5a7acf4fb",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A09_ultrametric_router_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A09_ultrametric_router_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A09_ultrametric_router_engine/code/verify_a09.py",
      "engine": "ultrametric_router"
    },
    {
      "code": "A10",
      "num": "A10",
      "series": "atg_applied",
      "slug": "a10",
      "pages": "28 pp.",
      "date": "2026-12-30",
      "title": "When a Complete Hedge Does Not Fill: Finite-State Placement, Tariff Uncertainty and Inventory Risk on Displayed Books",
      "abstract": "A hedge that balances at quoted prices can lose money if one order no longer fills. The study separates guaranteed cash under reserved quotes from simulated fills without reservations. For competing clusters with uncertain charges, we reduce worst regret against a fully informed optimizer to two tariff endpoints per cluster. Sorted complete hedges match the linear program on all 48 union books. We characterize when mixtures of binary covers suffice. On a separate 96-book cycle grid they fall short in 21 cases, all odd cycles. Adding the half-cycle direction closes every gap. Midpoint lookup ties geometric billing. On simpler books the placement program is redundant. In 1,024 synthetic episodes a prefix-trained distribution of joint removals earns 22.59440 against 22.19585 for the allowance-based joint rule, with smaller drawdown. Instant delivery reverses the cash ranking. We then freeze both policies and change the generator. With persistent withdrawals, a delayed exit and finite reverse depth, both lose money. Holding residuals to settlement breaks the old drawdown bound. Reserving for that failure changes which markets can be entered. These are computational experiments under specified contracts, not estimates of market profitability.",
      "check": "Finite-state placement and book replay",
      "title_zh": "完整对冲未能成交时：可见订单簿上的有限状态下单、费率不确定性与库存风险",
      "short": "Hedge placement and fills",
      "short_zh": "对冲下单与成交",
      "summary": "A hedge that balances at quoted prices can lose money if one order no longer fills. The study separates guaranteed cash under reserved quotes from simulated fills without reservations.",
      "summary_zh": "按报价配平的对冲组合，可能因其中一笔订单无法成交而亏损。研究分开报告锁定报价时的现金保证与不锁定报价时的模拟成交。",
      "abstract_zh": "按报价配平的对冲组合，可能因其中一笔订单无法成交而亏损。研究分开报告锁定报价时的现金保证与不锁定报价时的模拟成交。对于收费不确定的竞争簇，相对完全知情优化器的最坏遗憾可归约到每簇两个费率端点。排序后的完整对冲在全部 48 个并集订单簿上均与线性规划一致。我们刻画二元覆盖的混合何时足够。在另一组 96 个环形订单簿中，它们有 21 次未达到最优，全部发生在奇环。加入半环方向后所有差距消失。中点查表与几何计费持平。在更简单的订单簿上，下单规划是多余的。在 1,024 个合成情景中，使用前缀训练的联合撤单分布得到 22.59440，基于预留额度的联合规则得到 22.19585，前者回撤较小。即时交割使现金排名反转。随后我们冻结两种策略并更换生成器。在持续撤单、延迟退出和反向深度有限时，两者都亏损。将残余头寸持有到结算会突破原回撤界。为这种失效预留资金会改变可进入的市场。这些是指定合约下的计算实验，不能据此估计市场盈利能力。",
      "results": [
        "Sorted complete hedges matched the linear program on all 48 union books. Binary mixtures fell short on 21 of 96 cycle books, all odd cycles.",
        "Both frozen policies lost money under persistent withdrawals, delayed exit and finite reverse depth in the changed simulator."
      ],
      "results_zh": [
        "排序后的完整对冲在 48 个并集订单簿上均与线性规划一致；二元混合在 96 个环形订单簿中有 21 个未达最优，均为奇环。",
        "更换模拟器后，在持续撤单、延迟退出和反向深度有限的条件下，两种冻结策略都亏损。"
      ],
      "check_zh": "有限状态下单与订单簿回放",
      "pdf": "assets/papers/A10_arb_tensor_engine.pdf",
      "pdf_sha256": "2b580da7d258f731b65f86aae65a9ee4e445d2dce3764fe52997c73ccf4299e9",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A10_arb_tensor_engine",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/raw/main/atg_applied/A10_arb_tensor_engine/paper_arxiv.tar.gz",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A10_arb_tensor_engine/code/verify.py",
      "engine": "arb_tensor_engine"
    },
    {
      "code": "M01",
      "num": "M01",
      "series": "nonconvex_d7",
      "slug": "m01",
      "pages": "19 pp.",
      "date": "2027-01-03",
      "title": "Geometric Complexity, Variable-Stepsize Acceleration, and Discrete-Lattice Nonconvex Optimization (Unified Synthesis A–G)",
      "title_zh": "几何复杂度、变步长加速与离散格点非凸优化（A–G 合集专著）",
      "short": "Nonconvex optimization: d ≥ 7 and related problems",
      "short_zh": "非凸优化：d ≥ 7 及相关问题",
      "summary": "This volume collects seven papers (N01–N07), four CPU reference packages, a comparison with work from Autumn 2026 and four Apple M4 Pro tests with negative controls.",
      "summary_zh": "本书收录七篇论文（N01–N07）和四个 CPU 参考包，对照 2026 年秋季的相关研究，并列出四组 Apple M4 Pro 测试及负对照。",
      "abstract": "Zhou, Liu and Suzuki (2026) showed that gradient descent is minimax optimal for finding stationary points of smooth nonconvex functions in each fixed dimension $d\\ge 7$. The papers ask what changes in lower dimensions, with noisy gradients or higher smoothness, and with different matrix norms, step sizes or finite block floating-point grids. This 19-page volume includes N01–N07, 11 unchanged vector figures and four CPU packages: geo_minimax_opt v0.2.14, varstep_geo_opt v0.2.17, lattice_opt v0.2.9 and reff_geo_opt v0.2.11. Four separate Apple M4 Pro tests report results and negative controls: W4A4 (48 runs), EntropyStabilityGateV2, Fast-FlashSpecMuon and CayleyDeltaNet.",
      "abstract_zh": "Zhou、Liu 与 Suzuki（2026）证明，在每个固定维数 $d\\ge 7$ 下，用梯度下降寻找光滑非凸函数的驻点可达到极小极大最优。维数更低、梯度有噪声或函数更光滑时，结论如何变化？改变矩阵范数、步长或分块浮点精度又会怎样？本书共 19 页，收录 N01–N07 七篇论文、11 张未改动的矢量图和四个 CPU 参考包：geo_minimax_opt v0.2.14、varstep_geo_opt v0.2.17、lattice_opt v0.2.9、reff_geo_opt v0.2.11。另列四组 Apple M4 Pro 测试及负对照：W4A4（48 次运行）、EntropyStabilityGateV2、Fast-FlashSpecMuon 和 CayleyDeltaNet。",
      "results": [
        "Part I (N01, N06, N07). For d = 4, 5, 6 the partition gives exponents 6/5, (25+√17)/19 and (695+15√89)/463, respectively. With independent additive Gaussian noise, d* = 14 suffices for SGD optimality. With a Lipschitz Hessian, the query lower bound in R⁶ is Ω(Δ√L₂ ε⁻³/²).",
        "Part II (N02, N03, N05). The rectangular Schatten embedding bound rises from 1/49 to ≥ 1/3. Fixing the metric within each epoch retains O(ε⁻⁷/⁴) without a log factor. Stable-rank bounds let us decide when to skip polar decomposition without an SVD. The condition number bound for streaming BW whitening does not depend on scale.",
        "Part III (N04 and M4 Pro). N04 computes when MXFP4/NVFP4 updates round to zero and how far a block can move when its scale changes. Four Apple M4 Pro tests include negative controls: W4A4 Track E, EntropyStabilityGateV2, Fast-FlashSpecMuon and CayleyDeltaNet."
      ],
      "results_zh": [
        "第一部分（N01、N06、N07）。d = 4, 5, 6 时，分段法给出的下界指数依次为 6/5、(25+√17)/19、(695+15√89)/463。独立加性高斯噪声下，d* = 14 足以使 SGD 达到极小极大最优。Hessian 满足 Lipschitz 条件时，R⁶ 中的查询次数下界为 Ω(Δ√L₂ ε⁻³/²)。",
        "第二部分（N02、N03、N05）。矩形 Schatten 嵌入常数的下界从 1/49 提高到 ≥ 1/3。每个周期内固定度量，复杂度仍为 O(ε⁻⁷/⁴)，不含对数因子。利用稳定秩的上下界，无需 SVD 就能判断何时可跳过极分解。流式 BW 白化的条件数上界与尺度无关。",
        "第三部分（N04 与 M4 Pro）。N04 算出 MXFP4/NVFP4 更新何时被舍为零，以及缩放值改变时整块最多变化多少。四组 Apple M4 Pro 测试均列出负对照：W4A4 Track E、EntropyStabilityGateV2、Fast-FlashSpecMuon、CayleyDeltaNet。"
      ],
      "check": "11/11 figures matched byte for byte. Fonts: 71 embedded, 0 missing. 11/11 SHA-256 hashes matched.",
      "check_zh": "11/11 张图逐字节一致。字体已嵌入 71 个，未嵌入 0 个。11/11 项 SHA-256 校验一致。",
      "pdf": "assets/papers/nonconvex_d7_monograph.pdf",
      "pdf_sha256": "53ccaaef4884c0730a9f851f0daf9c129fc91019d9abe96840bae8ca187dfb38",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/M01_nonconvex_d7_monograph",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/M01_nonconvex_d7_monograph/monograph.tex",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/M01_nonconvex_d7_monograph/code/verify_monograph.py",
      "engine": null
    },
    {
      "code": "N01",
      "num": "N01",
      "series": "nonconvex_d7",
      "slug": "n01",
      "pages": "18 pp.",
      "date": "2027-01-02",
      "title": "Mesoscopic Non-Self-Similar Riverbeds: Randomized First-Order Lower Bounds in Dimensions 4–6, Constrained–Unconstrained Separation, and a Scaling Obstruction for Hessian-Lipschitz Smoothness",
      "title_zh": "介观非自相似河床：4–6 维随机一阶下界、约束–无约束分离与 Hessian-Lipschitz 缩放障碍",
      "short": "Dividing a descent path into segments (d = 4–6)",
      "short_zh": "下降路径如何分段（d = 4–6）",
      "summary": "Stopping the subdivision earlier raises the lower bound on queries for smooth nonconvex problems in d = 4, 5, 6. In d = 5, 6, the bound distinguishes unrestricted search from search inside the unit cube.",
      "summary_zh": "提前停止细分下降路径，可以提高 d = 4, 5, 6 时光滑非凸问题的查询次数下界。在 d = 5, 6 时，还能区分无约束搜索和单位立方体内的搜索。",
      "abstract": "A query can land far ahead on a random descent path and skip many segments. Stop dividing the path while each segment still has polynomial length. This leaves fewer segments to find and fewer chances to skip each one. For the smooth paths of Zhou, Liu and Suzuki with Lipschitz gradients, the lower-bound exponents in dimensions 4, 5 and 6 are $6/5$, $(25+\\sqrt{17})/19$ and $(695+15\\sqrt{89})/463$, up to an arbitrarily small fixed loss. In dimensions 5 and 6 a fixed partition suffices to distinguish unrestricted search from the unit cube. We compute the supremum of the scheduling linear programs for every gradient Hölder order. A Taylor expansion limits how isotropically normalized paths with Lipschitz Hessians can scale.",
      "abstract_zh": "一次查询可能直接落在随机下降路径的后段，跳过许多区间。趁各段仍有多项式长度时停止细分，既减少需查找的区间，也减少跳过每段的机会。对 Zhou、Liu、Suzuki 构造的光滑路径，若梯度满足 Lipschitz 条件，4、5、6 维下界指数依次为 $6/5$、$(25+\\sqrt{17})/19$、$(695+15\\sqrt{89})/463$，允许任意小的固定指数损失。5、6 维时，固定分段就能区分无约束搜索和单位立方体内的搜索。我们求出各梯度 Hölder 阶下分段方案线性规划的上确界，并用泰勒展开说明：Hessian 满足 Lipschitz 条件时，各向同性归一化会限制路径的缩放。",
      "results": [
        "With Lipschitz gradients in d = 4, 5, 6, this partition gives sharp lower-bound exponents of 6/5, (25+√17)/19 ≈ 1.5328 and (695+15√89)/463 ≈ 1.8067, respectively.",
        "In dimensions 5 and 6, a fixed partition already separates unconstrained stationarity search from the unit cube.",
        "3/3 blind Codex reviews passed (9.8 / 9.6 / 9.6). Reported issues: 0 Critical, 0 Major, 0 Minor."
      ],
      "results_zh": [
        "梯度满足 Lipschitz 条件时，d = 4, 5, 6 对应的分段法紧下界指数依次为 6/5、(25+√17)/19 ≈ 1.5328、(695+15√89)/463 ≈ 1.8067。",
        "在 5 维与 6 维，固定分段即可区分无约束驻点搜索和单位立方体内的搜索。",
        "3/3 次 Codex 盲审通过（9.8 / 9.6 / 9.6）。报告问题：严重 0 项，重大 0 项，轻微 0 项。"
      ],
      "check": "Exact linear program exponents. Codex reviews: 3/3 passed (9.8/9.6/9.6).",
      "check_zh": "线性规划的精确指数。Codex 审阅通过 3/3 次（9.8/9.6/9.6）。",
      "pdf": "assets/papers/N01_mesoscopic_riverbed.pdf",
      "pdf_sha256": "879fc484f0c4b73b81f08b956829633fb3a56f422487416ff6c28d7d6e9dbea6",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N01_mesoscopic_riverbed",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N01_mesoscopic_riverbed/paper/paper.tex",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N01_mesoscopic_riverbed/code/verify_paper_a.py",
      "engine": null
    },
    {
      "code": "N02",
      "num": "N02",
      "series": "nonconvex_d7",
      "slug": "n02",
      "pages": "19 pp.",
      "date": "2027-01-02",
      "title": "What changes under a new gradient geometry? Oracle rates, step restrictions and rounded writes",
      "title_zh": "更换梯度几何究竟改变了什么？预言机复杂度、步长限制与舍入写回",
      "short": "Gradient updates under different norms",
      "short_zh": "不同范数下的梯度更新",
      "summary": "Changing the norm, fixing the step size and rounding stored weights affect different parts of the calculation. For rectangular Schatten spaces the lower bound on the embedding factor rises from 1/49 to at least 1/3.",
      "summary_zh": "改变范数、固定步长和舍入写回分别影响哪些计算？矩形 Schatten 空间的嵌入常数下界从 1/49 提高到至少 1/3。",
      "abstract": "We vary what the algorithm can query, how it updates weights and how stored values are rounded. A fixed positive-definite metric leaves randomized query complexity unchanged because each query model can simulate the other. For Lipschitz gradients in $d\\ge 7$, a determinant argument gives the Euclidean order for any norm. A rectangular Schatten embedding raises the guaranteed factor from $1/49$ to at least $1/3$ ($1$ for a single row or column). Under the operator norm, a partial polar step attains the upper rate. On smooth nonconvex strips, using one scalar step across the class can cost a factor of the condition number or rank. On a CPU byte model (120 updates, 3 paired seeds), AdamW had the lowest held-out negative log-likelihood (NLL) with FP32 and BF16 writes.",
      "abstract_zh": "分别考察算法能查询什么、如何更新权重，以及写回时如何舍入。固定正定度量下，两种查询方式可相互模拟，随机查询复杂度不变。梯度满足 Lipschitz 条件且 $d\\ge 7$ 时，行列式论证表明任意范数下的复杂度都与欧氏情形同阶。矩形 Schatten 嵌入常数的下界从 $1/49$ 提高到至少 $1/3$，单行或单列时为 $1$。在算子范数下，部分极分解更新可达到上界所给的速率。在光滑非凸条带上，对整类问题用同一标量步长，代价可能增至原来的条件数倍或秩倍。CPU 字节模型训练 120 步，使用 3 个配对随机种子。FP32 和 BF16 写回时，AdamW 的留出集负对数似然（NLL）都最低。",
      "results": [
        "For rectangular matrices, the Schatten embedding factor is at least 1/3, up from 1/49. It is 1 for a single row or column.",
        "WikiText-2 CPU byte model, 120 updates, 3 seeds. Held-out NLL (FP32 / BF16 writes): AdamW 2.5315 / 2.5312, PolarMuon 2.5748 / 2.5777, SGD-M 2.6695 / 2.6869. Lower is better.",
        "geo_minimax_opt v0.2.14 (CPU): 813/813 pytest tests passed. Blind Codex reviews: 3/3 passed (10.0/10.0/10.0)."
      ],
      "results_zh": [
        "矩形矩阵的 Schatten 嵌入常数下界由 1/49 提高到至少 1/3。单行或单列时为 1。",
        "WikiText-2 字节模型在 CPU 上训练 120 步，使用 3 个随机种子。留出集 NLL 越低越好。按 FP32 / BF16 写回顺序，AdamW 为 2.5315 / 2.5312，PolarMuon 为 2.5748 / 2.5777，SGD-M 为 2.6695 / 2.6869。",
        "geo_minimax_opt v0.2.14（CPU）：pytest 通过 813/813 项。Codex 盲审通过 3/3 次（10.0/10.0/10.0）。"
      ],
      "check": "geo_minimax_opt v0.2.14 (CPU): 813/813 pytest tests passed. Blind Codex reviews: 3/3 passed (10.0/10.0/10.0).",
      "check_zh": "geo_minimax_opt v0.2.14（CPU）：pytest 通过 813/813 项。Codex 盲审通过 3/3 次（10.0/10.0/10.0）。",
      "pdf": "assets/papers/N02_noneuclidean_minimax.pdf",
      "pdf_sha256": "2aade0aee98a6df8f903570005f23e83a8506739f01424dd5bb06b26361b31ab",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N02_noneuclidean_minimax",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N02_noneuclidean_minimax/paper/paper.tex",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N02_noneuclidean_minimax/code/verify_theory_b.py",
      "engine": "geo_minimax_opt"
    },
    {
      "code": "N03",
      "num": "N03",
      "series": "nonconvex_d7",
      "slug": "n03",
      "pages": "14 pp.",
      "date": "2027-01-03",
      "title": "Epoch-Frozen Spectral Metrics for Variable-Step Nonconvex Matrix Optimization",
      "title_zh": "面向变步长非凸矩阵优化的周期冻结谱度量",
      "short": "One spectral metric per epoch",
      "short_zh": "每个周期用一个谱度量",
      "summary": "Reusing one SVD per epoch retains the O(ε⁻⁷/⁴) bound without a log factor under the stated assumptions. Recomputing the raw polar direction can increase the objective under any Schatten scaling. We also measure how later steps amplify noise.",
      "summary_zh": "在给定条件下，每个周期只做一次 SVD，仍可保持不含对数因子的 O(ε⁻⁷/⁴) 界。直接重算极方向时，无论用哪种 Schatten 缩放，目标值都可能上升。论文还分析后续步骤如何放大噪声。",
      "abstract": "At the start of each epoch we compute a polar direction and extend it to a positive-definite linear map for later gradients. With uniform smoothness bounds in these metrics, carrying the scalar budget across epochs and rejecting failed epochs retains the He–Jiang gradient bound $O(\\eps^{-7/4})$ without a log factor. Clipped Chebyshev descent (NACC) uses a separate refresh rule. For every Schatten scaling there are raw polar schedules that increase the objective. Across 3,182 paired CPU runs, factorization took 16.2 SVDs on average vs 80.0 for PolarMuon. Elapsed time and generalization did not consistently improve.",
      "abstract_zh": "每个周期开始时计算一次极方向，再构造一个正定线性映射，供后续梯度使用。各度量下的光滑性有统一上界时，跨周期保留标量预算并舍弃失败周期，仍可得到 He–Jiang 不含对数因子的梯度计算次数界 $O(\\eps^{-7/4})$。裁剪切比雪夫下降（NACC）另用一套更新规则。每种 Schatten 缩放下都有直接使用极方向使目标值上升的例子。3,182 次配对 CPU 试验中，矩阵分解任务平均做 16.2 次 SVD，PolarMuon 为 80.0 次。实际耗时和泛化表现没有稳定改善。",
      "results": [
        "The bound is O(Δ L¹/² ρ¹/⁴ ε⁻⁷/⁴), without a log factor. Frozen HJ rel. averaged 16.2 SVDs on matrix factorization and 16.1 on Rosenbrock. PolarMuon averaged 80.0 on each.",
        "For each Schatten scaling, a raw polar step can increase the objective. Exact formulas show how the remaining HJ and NACC steps amplify noise.",
        "varstep_geo_opt v0.2.17: 5 consecutive rounds of 3 Codex reviews reported 0 Critical and 0 Major issues in the core algorithm, math and paper. pytest: 4,565/4,565 passed. Evaluations: 258/258 matched (8,249 SVDs). The CLI checks structure and counts only. Use code/replay_c.py to verify full trajectories."
      ],
      "results_zh": [
        "复杂度界为 O(Δ L¹/² ρ¹/⁴ ε⁻⁷/⁴)，不含对数因子。Frozen HJ rel. 在矩阵分解和 Rosenbrock 上平均做 16.2 和 16.1 次 SVD，PolarMuon 两项均为 80.0 次。",
        "每种 Schatten 缩放下，直接使用极方向都可能使目标值上升。论文给出精确公式，计算 HJ 和 NACC 剩余步骤会把噪声放大多少。",
        "varstep_geo_opt v0.2.17：连续 5 轮、每轮 3 次 Codex 审阅，核心算法、数学和论文报告严重问题 0 项、重大问题 0 项。pytest 通过 4,565/4,565 项，评测结果一致 258/258 项（8,249 次 SVD）。命令行只检查数据结构和数量。核对完整迭代过程请用 code/replay_c.py。"
      ],
      "check": "varstep_geo_opt v0.2.17: 4,565/4,565 tests passed, 258/258 evaluations matched. Codex (5×3): 0 Critical, 0 Major reported.",
      "check_zh": "varstep_geo_opt v0.2.17：测试通过 4,565/4,565 项，评测一致 258/258 项。Codex 审阅（5×3）报告严重问题 0 项、重大问题 0 项。",
      "pdf": "assets/papers/N03_varstep_polar_muon.pdf",
      "pdf_sha256": "eea702bd9199d1803370390c878eb91eda0a3910c850744cc99e565960ce57d3",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N03_varstep_polar_muon",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N03_varstep_polar_muon/paper/paper.tex",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N03_varstep_polar_muon/code/verify_theory_c.py",
      "engine": "varstep_geo_opt"
    },
    {
      "code": "N04",
      "num": "N04",
      "series": "nonconvex_d7",
      "slug": "n04",
      "pages": "12 pp.",
      "date": "2027-01-02",
      "title": "Dead Zones and Scale Cliffs in Block-Floating-Point Optimization",
      "title_zh": "分块浮点优化中的死区与缩放悬崖",
      "short": "Rounding updates with a shared scale",
      "short_zh": "共用缩放值时的更新舍入",
      "summary": "On MXFP4 and NVFP4 grids, we compute when rounding removes an update and when a scale change moves the whole block. We prove a limit that applies to every step size and test error feedback, Walsh rotation and polar updates.",
      "summary_zh": "在 MXFP4 和 NVFP4 格点上，算出更新何时被舍为零、缩放变化何时影响整块。论文证明一项适用于所有步长的限制，并测试误差反馈、Walsh 旋转和极分解更新。",
      "abstract": "With a shared scale, rounding can remove the entire update. A small change to one entry can also change the scale for the whole block. For covering scales and rounding to nearest with ties to even, we compute the exact rounding regions. At unit scale the largest squared right jumps from representable blocks are 31/4 for MXFP4 and 9 for NVFP4. The minimax bound applies to all step sizes on anchored smooth nonconvex families. Virtual iterates separate residual compression from weight rounding. Tests compare BF16, FP8 E4M3FN, MXFP4 and local NVFP4 on WikiText-2 byte prediction and two matrix tasks.",
      "abstract_zh": "共用缩放值时，舍入可能让整次更新失效。一个元素的微小变化也可能改变整块的缩放值。采用覆盖缩放、就近舍入且中点取偶时，可以精确算出舍入区间。在单位尺度下，从可表示块向右跳变的最大距离平方为 MXFP4 的 31/4 和 NVFP4 的 9。对带锚点的光滑非凸函数族，极小极大界适用于所有步长。用虚拟迭代区分残差压缩和权重舍入的影响。在 WikiText-2 字节预测和两项矩阵任务上比较 BF16、FP8 E4M3FN、MXFP4 与局部 NVFP4。",
      "results": [
        "At unit scale, the maximum squared right jump is 31/4 for MXFP4 and 9 for NVFP4. On the anchored families, no positive lower bound on the gradient holds uniformly for all step sizes.",
        "WikiText-2 byte tests compared FP32/FP16 error feedback. NVFP4 RTN diverged (NLL 352.6); EF32 gave NLL 2.426 and PPL 11.32. MXFP4 NLL was 2.550 with RTN and 2.430 with R-EF. Neither 4-bit polar variant matched FP32 Polar (NLL 2.390).",
        "lattice_opt v0.2.9 (CPU): 1,479/1,479 pytest tests passed. Blind Codex reviews: 3/3 passed (9.3/9.2/9.3). Reported issues: 0 Critical, 0 Major, 0 Minor."
      ],
      "results_zh": [
        "单位尺度下，最大右跳距离的平方在 MXFP4 中为 31/4，在 NVFP4 中为 9。对带锚点的函数族，找不到对所有步长都成立的统一正梯度下界。",
        "WikiText-2 字节模型测试比较了 FP32/FP16 误差反馈。NVFP4 RTN 发散（NLL 352.6）；EF32 的 NLL 为 2.426，PPL 为 11.32。MXFP4 的 NLL 用 RTN 时为 2.550，用 R-EF 时为 2.430。两种 4 位极分解方案的 NLL 都高于 FP32 Polar（2.390）。",
        "lattice_opt v0.2.9（CPU）：pytest 通过 1,479/1,479 项。Codex 盲审通过 3/3 次（9.3/9.2/9.3）。报告问题：严重 0 项，重大 0 项，轻微 0 项。"
      ],
      "check": "lattice_opt v0.2.9 (CPU): 1,479/1,479 pytest tests passed. Blind Codex reviews: 3/3 passed (9.3/9.2/9.3).",
      "check_zh": "lattice_opt v0.2.9（CPU）：pytest 通过 1,479/1,479 项。Codex 盲审通过 3/3 次（9.3/9.2/9.3）。",
      "pdf": "assets/papers/N04_lattice_lowbit_opt.pdf",
      "pdf_sha256": "1755a8644e2cb441ecae03c1c4c852e77cc7519869a4699e8a50a6d58b623cab",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N04_lattice_lowbit_opt",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N04_lattice_lowbit_opt/paper/paper.tex",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N04_lattice_lowbit_opt/code/verify_theory_d.py",
      "engine": "lattice_opt"
    },
    {
      "code": "N05",
      "num": "N05",
      "series": "nonconvex_d7",
      "slug": "n05",
      "pages": "11 pp.",
      "date": "2027-01-02",
      "title": "When Can We Skip the Polar Step? Sharp Stable-Rank Certificates for Adaptive Geometry and Streaming Damped Bures–Wasserstein Transport",
      "title_zh": "何时可以跳过极分解步？自适应几何的紧稳定秩证书与流式阻尼 Bures–Wasserstein 输运",
      "short": "When to skip polar decomposition",
      "short_zh": "何时可跳过极分解",
      "summary": "Bounds on stable rank tell us when a rescaled gradient can replace a polar update without computing an SVD. For streaming damped Bures–Wasserstein (BW) whitening, the condition number bound is independent of scale.",
      "summary_zh": "用稳定秩的上下界判断何时可用缩放后的梯度替代极分解更新，无需计算 SVD。流式阻尼 Bures–Wasserstein（BW）白化的条件数上界与尺度无关。",
      "abstract": "At a fixed spectral norm, a polar update gives the largest decrease in the linear approximation. We compare its guaranteed decrease with that of a rescaled gradient and derive both bounds at fixed stable rank. For width $k$, the largest ratio is $(1+\\sqrt{k})^2/4$. It is $1$ at either endpoint. We use both ends of a stable-rank interval to decide when to skip the SVD. A single power-iteration estimate can miss a violation. Gaussian transport gives a scale-independent condition number bound for streaming Kronecker whitening. The CPU tests report predicted decrease, computation time and held-out loss separately.",
      "abstract_zh": "谱范数固定时，极分解更新使线性近似值下降最多。固定稳定秩后，比较它与缩放梯度能保证的下降量，并求出比值的上下界。矩阵宽度为 $k$ 时，最大比值为 $(1+\\sqrt{k})^2/4$，两端均为 $1$。我们用稳定秩区间的两个端点判断能否跳过 SVD。只用幂迭代的单个估计值可能漏判。通过高斯输运，可得到与尺度无关的流式 Kronecker 白化条件数上界。CPU 测试分别报告预计下降量、计算耗时和留出集损失。",
      "results": [
        "The maximum ratio is (1+√k)²/4. It is 1 at rank 1 and for a flat spectrum. In both boundary tests the interval rule skipped 100% of polar steps and missed 0 violations of the bound. The point estimate missed 4.",
        "In sparse stress tests, FrozenBW diverged in 3/3 runs and streaming damped BW in 0/3. On the WikiText-2 CPU byte model, Python power iteration made Routed slower than direct Polar (59.2 vs 14.9 ms/step).",
        "reff_geo_opt v0.2.11 (CPU): 3,352/3,352 pytest tests passed. Blind Codex reviews: 3/3 passed (10.0/10.0/10.0)."
      ],
      "results_zh": [
        "比值最大为 (1+√k)²/4。秩为 1 或谱平坦时，比值均为 1。在这两类边界测试中，区间法跳过了 100% 的极分解更新，漏判超限 0 次。幂迭代单点估计漏判 4 次。",
        "稀疏压力测试中，FrozenBW 发散 3/3 次，流式阻尼 BW 发散 0/3 次。WikiText-2 字节模型在 CPU 上运行时，Python 幂迭代增加了耗时。Routed 每步 59.2 毫秒，直接用 Polar 为 14.9 毫秒。",
        "reff_geo_opt v0.2.11（CPU）：pytest 通过 3,352/3,352 项。Codex 盲审通过 3/3 次（10.0/10.0/10.0）。"
      ],
      "check": "reff_geo_opt v0.2.11 (CPU): 3,352/3,352 pytest tests passed. Blind Codex reviews: 3/3 passed (10.0/10.0/10.0).",
      "check_zh": "reff_geo_opt v0.2.11（CPU）：pytest 通过 3,352/3,352 项。Codex 盲审通过 3/3 次（10.0/10.0/10.0）。",
      "pdf": "assets/papers/N05_reff_routed_opt.pdf",
      "pdf_sha256": "52e341a8c5ef64cc0a9881040141f4ec27e4405fdce40747e56a6b4f1c89bfb8",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N05_reff_routed_opt",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N05_reff_routed_opt/paper/paper.tex",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N05_reff_routed_opt/code/verify_theory_e.py",
      "engine": "reff_geo_opt"
    },
    {
      "code": "N06",
      "num": "N06",
      "series": "nonconvex_d7",
      "slug": "n06",
      "pages": "19 pp.",
      "date": "2027-01-02",
      "title": "Stochastic Nonconvex Optimization in Constant Dimension: Gaussian Lower Bounds, Mesoscopic Riverbeds and Mean-Squared Smoothness",
      "title_zh": "常数维随机非凸优化：高斯噪声下界、介观河床与均方光滑性",
      "short": "SGD with Gaussian noise: d* = 14 suffices",
      "short_zh": "高斯噪声下，d* = 14 足以使 SGD 达到最优阶",
      "summary": "With independent additive Gaussian gradient noise, 14 dimensions suffice for SGD to attain the minimax rate. For paired queries under mean-squared smoothness, the lower bound is cubic in inverse accuracy.",
      "summary_zh": "梯度噪声为独立加性高斯噪声时，在 14 维就能证明 SGD 达到极小极大最优阶。若成对查询且满足均方光滑条件，查询次数下界与精度倒数的三次方成正比。",
      "abstract": "For smooth objectives with bounded initial gap, 14 dimensions suffice for minimax optimality of SGD under independent additive Gaussian gradient noise. With only a variance bound, gradient-only algorithms in dimensions 1 and 2 have exponents 2 and 3, respectively, up to log factors. On each segment of a random descent path, the proof compares observed data with data that hide some observations. Stopping before a fixed information limit lets us sum the bounds. For paired evaluations with mean-squared smoothness, a vector-valued query model with signal levels spaced by powers of two gives a cubic lower bound.",
      "abstract_zh": "目标函数光滑、初始目标值与最优值之差有界时，在独立加性高斯梯度噪声下，14 维足以让 SGD 达到极小极大最优阶。只要求方差有界时，仅用梯度的算法在 1 维和 2 维的复杂度指数分别为 2 和 3，略去对数因子。证明在随机下降路径的每一段比较完整观测和部分遮蔽的观测。在信息量达到预设上限前停止，就能把各段的界相加。对满足均方光滑条件的配对查询，令返回向量的信号强度按 2 的幂分级，可得三次方下界。",
      "results": [
        "At d* = 14, the Ω(ε⁻⁴) query lower bound matches the SGD rate under independent additive Gaussian gradient noise.",
        "Using gradients alone gives upper bounds Õ(ε⁻²) at d = 1 and Õ(ε⁻³) at d = 2. Separately, paired queries with mean-squared smoothness have an Ω(ε⁻³) lower bound.",
        "3/3 blind Codex reviews passed (9.5 / 9.5 / 9.5). Reported issues: 0 Critical, 0 Major, 0 Minor."
      ],
      "results_zh": [
        "d* = 14 时，独立加性高斯梯度噪声下的查询次数下界为 Ω(ε⁻⁴)，与 SGD 的速率同阶。",
        "只用梯度时，d = 1 和 d = 2 的上界分别为 Õ(ε⁻²) 和 Õ(ε⁻³)。另一项结果是，满足均方光滑条件的配对查询下界为 Ω(ε⁻³)。",
        "3/3 次 Codex 盲审通过（9.5 / 9.5 / 9.5）。报告问题：严重 0 项，重大 0 项，轻微 0 项。"
      ],
      "check": "SGD optimality at d* = 14. Codex reviews: 3/3 passed (9.5/9.5/9.5).",
      "check_zh": "d* = 14 时的 SGD 最优性。Codex 审阅通过 3/3 次（9.5/9.5/9.5）。",
      "pdf": "assets/papers/N06_stochastic_critical_dim.pdf",
      "pdf_sha256": "c397f14cc73694dda4927a9c291ac4a0cafe6d47f216af6721875dacbdb8bf81",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N06_stochastic_critical_dim",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N06_stochastic_critical_dim/paper/paper.tex",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N06_stochastic_critical_dim/code/verify_paper_f.py",
      "engine": null
    },
    {
      "code": "N07",
      "num": "N07",
      "series": "nonconvex_d7",
      "slug": "n07",
      "pages": "19 pp.",
      "date": "2027-01-02",
      "title": "Stationarity with a Lipschitz Hessian in Six Dimensions: Smooth Riverbeds, Serial Sheets and the Cost of Quadratic Gates",
      "title_zh": "六维空间中的 Lipschitz-Hessian 驻点复杂度：光滑河床、串行薄片与二次门控代价",
      "short": "Lipschitz-Hessian in R⁶",
      "short_zh": "六维 Lipschitz-Hessian 下界",
      "summary": "For some smooth functions on R⁶, randomized search for a stationary point needs Ω(Δ√L₂ ε⁻³/²) exact value and gradient queries under the conditions below. The same six dimensions give matching exponents for integer orders p ≥ 2.",
      "summary_zh": "在下述条件下，对 R⁶ 中某些光滑函数，随机搜索驻点需要 Ω(Δ√L₂ ε⁻³/²) 次精确函数值与梯度查询。同样六维也能得到与各整数阶 p ≥ 2 正则化方法相符的指数。",
      "abstract": "We construct a distribution of smooth functions on $\\mathbb{R}^6$. If $L_1\\ge C\\Delta^{1/3}L_2^{2/3}$ and the scale in the bound is sufficiently large, randomized stationarity search needs $\\Omega(\\Delta\\sqrt{L_2}\\,\\eps^{-3/2})$ exact value and gradient queries. A quartic well bounds the third derivative. Increasing the number of levels while bounding the final scale retains the exponent. Six coordinates suffice for the regularization exponent at each integer order $p\\ge 2$. We optimize the scales of successive sheets along multiple axes and calculate how many dimensions a scheduled sequence of quadratic gates needs.",
      "abstract_zh": "我们在 $\\mathbb{R}^6$ 上构造一组光滑函数的分布。当 $L_1\\ge C\\Delta^{1/3}L_2^{2/3}$ 且下界中的尺度足够大时，随机搜索驻点需要 $\\Omega(\\Delta\\sqrt{L_2}\\,\\eps^{-3/2})$ 次精确函数值与梯度查询。四次势阱限制三阶导数。增加层数并限制末层尺度，可保持原指数。对每个整数阶 $p\\ge 2$，六个坐标已能得到相应的正则化指数。论文还求出多轴串行薄片的最优尺度，并计算按计划依次启用二次门需要多少维。",
      "results": [
        "For a Lipschitz Hessian in R⁶, the randomized first-order query lower bound is Ω(Δ√L₂ ε⁻³/²) under the stated assumptions. The exponents also match regularization at integer orders p ≥ 2 in six dimensions.",
        "After optimizing the scales of successive sheets along multiple axes, rank-1 descent paths reach the best threshold in this certificate class. We also calculate the dimensions needed for scheduled quadratic gates.",
        "3/3 blind Codex reviews passed (9.5 / 9.5 / 9.5). Reported issues: 0 Critical, 0 Major, 0 Minor."
      ],
      "results_zh": [
        "在上述条件下，R⁶ 中 Hessian 满足 Lipschitz 条件时，随机一阶查询次数下界为 Ω(Δ√L₂ ε⁻³/²)。同样六维得到的指数也与各整数阶 p ≥ 2 的正则化指数相符。",
        "沿多个轴优化各段薄片的尺度后，秩 1 下降路径达到这类证书允许的最优阈值。论文还计算了依次启用二次门所需的维数。",
        "3/3 次 Codex 盲审通过（9.5 / 9.5 / 9.5）。报告问题：严重 0 项，重大 0 项，轻微 0 项。"
      ],
      "check": "Lipschitz Hessian in R⁶: Ω(ε⁻³/²) lower bound. Codex reviews: 3/3 passed (9.5/9.5/9.5).",
      "check_zh": "R⁶ 中 Hessian 满足 Lipschitz 条件时的 Ω(ε⁻³/²) 下界。Codex 审阅通过 3/3 次（9.5/9.5/9.5）。",
      "pdf": "assets/papers/N07_beyond_1d_riverbed.pdf",
      "pdf_sha256": "0b03ebdc9c1a5d5fc61a08d0744fd5401cdb821ff7d1d34ccb6e87f6f3656d61",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N07_beyond_1d_riverbed",
      "archive": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N07_beyond_1d_riverbed/paper/paper.tex",
      "verifier": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N07_beyond_1d_riverbed/code/verify_paper_g.py",
      "engine": null
    }
  ],

  engines: [
    {
      "id": "F01",
      "package": "bw_precond",
      "version": "3.10.0",
      "wheel_name": "bw_precond-3.10.0-py3-none-any.whl",
      "wheel_sha256": "733c7f8167c0c966c98d179766a0a7fc26f96e7f2628af4b1c06e4a185cd29dc",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/bw_precond-3.10.0-py3-none-any.whl",
      "public_api": [
        "BWLinear",
        "solve_bw_full",
        "quantize_mxfp4",
        "BWFull",
        "BWSharedInputGroup",
        "BlockScore",
        "DLR",
        "Kron",
        "LayerPlan",
        "MX_RMS_C",
        "NV_RMS_C",
        "NV_RMS_C_FIRST_CELL",
        "Option",
        "ScaleAudit",
        "Shared",
        "TransformOption",
        "choose_kron_factors",
        "compute_block_balancer",
        "compute_fisher_weight_gram",
        "compute_layer_flops_overhead",
        "cs_diagonal",
        "decode_e4m3",
        "design_optimal_plan",
        "encode_e4m3",
        "fisher_loss_proxy",
        "gaussian_bilinear_converse",
        "gaussian_codec_moments",
        "gaussian_rate_distortion",
        "gaussian_spectrum_free_bound",
        "measured_qdq_loss",
        "orthogonal_wall",
        "pack_mxfp4_with_scale",
        "pack_nvfp4",
        "predict_layer",
        "predict_model",
        "quantize_nvfp4",
        "rotate_butterfly",
        "rotate_h32",
        "solve_bw_dkron",
        "solve_bw_dlr",
        "solve_bw_dlr_path",
        "solve_bw_full_lowrank_w",
        "solve_bw_minimax_ball",
        "solve_bw_minimax_shrink",
        "solve_bw_shared",
        "unpack_nvfp4"
      ],
      "purpose": "Calibrate paired input and weight transforms, then measure grouped FP4 rounding error.",
      "purpose_zh": "校准输入与权重的配对变换，测量分组 FP4 的舍入误差。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/frontier_papers/F01_bures_wasserstein_unified/bw_precond/bw_precond",
      "quickstart": "from bw_precond import BWLinear\nfrom importlib.metadata import version\n\nprint(version(\"bw_precond\"))  # 3.10.0",
      "short": "Dual FP4 calibration",
      "short_zh": "对偶 FP4 校准",
      "abstract": "Compare Bures–Wasserstein metrics with measured MXFP4 and NVFP4 rounding losses. A ranking need not predict the size of the gain.",
      "abstract_zh": "比较 Bures–Wasserstein 度量与 MXFP4、NVFP4 的实测舍入损失。排序正确不代表能预测改进幅度。",
      "paper_code": "F01",
      "paper_slug": "F01_bures_wasserstein_unified",
      "chart_repo_path": "mathematical-monographs/frontier_papers/F01_bures_wasserstein_unified/bw_precond/docs/benchmark_chart.svg",
      "chart_site_filename": "bw_precond_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/frontier_papers/F01_bures_wasserstein_unified/bw_precond/README.md",
      "tagline_en": "Choose a scale for grouped FP4 rounding before deploying a linear layer.",
      "use_cases_en": [
        "Compare maximum and RMS scales on calibration tensors.",
        "Check how a dual coordinate change affects a rounded dot product."
      ],
      "tagline_zh": "在线性层部署前，比较分组 FP4 舍入的缩放策略。",
      "use_cases_zh": [
        "在校准张量上比较最大值与均方根缩放。",
        "检查对偶坐标变换对舍入后点积的影响。"
      ],
      "headline_metrics": [
        {
          "label_en": "MX RMS error",
          "label_zh": "MX RMS 误差",
          "value": "0.0126931777",
          "context_en": "MX32 max: 0.0132187623",
          "context_zh": "MX32 最大值：0.0132187623"
        },
        {
          "label_en": "NV RMS (1) error",
          "label_zh": "NV RMS (1) 误差",
          "value": "0.0121325674",
          "context_en": "NV16 max: 0.0090452628",
          "context_zh": "NV16 最大值：0.0090452628"
        },
        {
          "label_en": "NV RMS (2) error",
          "label_zh": "NV RMS (2) 误差",
          "value": "0.0121323313",
          "context_en": "NV16, unit gain",
          "context_zh": "NV16，单位增益"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Format",
          "Scale",
          "Scalar MSE ↓"
        ],
        "columns_zh": [
          "格式",
          "缩放",
          "标量均方误差 ↓"
        ],
        "rows": [
          [
            "MXFP4 / 32",
            "Max",
            "0.0132187623"
          ],
          [
            "MXFP4 / 32",
            "RMS",
            "0.0126931777"
          ],
          [
            "NVFP4 / 16",
            "Max",
            "0.0090452628"
          ],
          [
            "NVFP4 / 16",
            "RMS (1)",
            "0.0121325674"
          ],
          [
            "NVFP4 / 16",
            "RMS (2)",
            "0.0121323313"
          ]
        ]
      },
      "boundaries_en": "Use these certified integrals for independent standard Gaussian blocks. RMS reduces MXFP4 error but increases unit-gain NVFP4 error; neither predicts model perplexity or hardware throughput.",
      "boundaries_zh": "这些认证积分仅适用于独立标准高斯分块。RMS 降低 MXFP4 误差，却增大单位增益 NVFP4 误差；不能据此推断模型困惑度或硬件吞吐量。",
      "quickstart_py": "import torch\nfrom bw_precond import quantize_mxfp4\n\nx = torch.linspace(-2, 2, 64).reshape(2, 32)\nfor mode in (\"ocp\", \"rms\"):\n    restored = quantize_mxfp4(x, mode=mode)\n    print(mode, (restored - x).square().mean().item())",
      "verification_summary_en": "B3 · Table 1 checked against unified_certificate.json (native_table.cells). Archived R12 pytest: 450 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "B3 · Table 1 已与 unified_certificate.json（native_table.cells）核对。归档 R12 pytest 通过 450 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/bw_precond_bench.svg",
      "limit_en": "On Gaussian blocks, RMS helps MXFP4 but hurts unit-gain NVFP4.",
      "limit_zh": "在高斯分块上，RMS 降低 MXFP4 误差，却增大单位增益 NVFP4 误差。",
      "tier": 1,
      "tier_en": "Improvement on a tested task",
      "tier_zh": "指定任务有改进",
      "replaces_en": "QuaRot and SmoothQuant for 4-bit weights and activations (W4A4); FlatQuant and SpinQuant for layer calibration.",
      "replaces_zh": "QuaRot、SmoothQuant 的权重与激活 4 位量化（W4A4），以及 FlatQuant、SpinQuant 的逐层校准。",
      "what_changed_en": "Before rounding, cs_diag uses sample inputs and weights to calculate a scale for each channel, then rescales the two in opposite directions. bw_dkron balances groups of channels with two small matrices instead of fitting one large matrix.",
      "what_changed_zh": "cs_diag 根据样本算出各通道的缩放比例，在舍入前反向调整输入和权重。bw_dkron 用两个小矩阵分组调整通道，省去拟合大矩阵的步骤。",
      "tangible_gain_en": "Apple M4 Pro, Qwen2.5-3B, bw_mlx v0.3.0. The 16-bit BF16 reference used 6.19 GB peak memory at 18.27 tok/s. Its peak was 3.1–3.6× that of the 4-bit runs. Reported decode ratios reached 2.15×. Scaling adds 0 inference FLOPs but takes time to prepare. In each format the selected method had lower WT2 and Python PPL than Apple MLX default and SmoothQuant. Arrows start at MLX default. Percentages show the share of the PPL gap to BF16 closed. NVFP4 nvfp4_e4m3_clip (1.74 GB, Max κ = 1.0, 5.5 s): WT2 15.71 → 14.71 (+50.1%), Python 2.54 → 2.42 (+52.1%). Affine bw_fold (1.93 GB): WT2 15.78 → 15.06 (+35%), Python 2.49 → 2.42 (+40%). MXFP4 mxfp4_e8m0_clip (1.64 GB, Max κ = 1.0, 5.4 s): WT2 17.04 → 16.10 (+28.3%), Python 2.87 → 2.66 (+37.9%). Separately, Track E W4A4 QDQ on 3B MXFP4 gave cs_diag 60.65% accuracy (6.3 s calibration) vs QuaRot 57.39%. Differences from BF16 were −1.51 and −4.77 points, a 68% smaller gap for cs_diag.",
      "tangible_gain_zh": "Apple M4 Pro，Qwen2.5-3B，bw_mlx v0.3.0。16 位 BF16 峰值内存为 6.19 GB，解码速度为 18.27 tok/s。其峰值内存是 4 位方案的 3.1–3.6 倍。报告的解码速度比最高为 2.15 倍。缩放新增推理浮点运算 0 次，但需预处理时间。各格式所选方法的 WT2 和 Python 困惑度均低于 Apple MLX 默认方法与 SmoothQuant。箭头起点是 MLX 默认值，百分比表示与 BF16 的差距缩小了多少。NVFP4 nvfp4_e4m3_clip（1.74 GB，Max κ = 1.0，5.5 秒）：WT2 15.71 → 14.71（+50.1%），Python 2.54 → 2.42（+52.1%）。Affine bw_fold（1.93 GB）：WT2 15.78 → 15.06（+35%），Python 2.49 → 2.42（+40%）。MXFP4 mxfp4_e8m0_clip（1.64 GB，Max κ = 1.0，5.4 秒）：WT2 17.04 → 16.10（+28.3%），Python 2.87 → 2.66（+37.9%）。另在 3B MXFP4 的 Track E W4A4 QDQ 中，cs_diag 准确率为 60.65%（校准 6.3 秒），QuaRot 为 57.39%。两者相对 BF16 分别差 −1.51 和 −4.77 个百分点，cs_diag 的差距小 68%。",
      "gap_en": "Track E, 3B MXFP4 QDQ: bw_shared_full, bw_dlr64 and fisher_bw_shared had high PPL. Keep them as negative controls only. Compare cs_diag and bw_dkron here; test bw_mlx discrete scaling (Max κ = 1.0) separately. For native MLX, offline Hadamard rotation failed the CPU BF16 equivalence check at 0.02. Block-local GPTQ feedback overfit the 128-token calibration sample and performed worse than E8M0/E4M3 scale search. NVIDIA CUDA/Blackwell kernels are not available here.",
      "gap_zh": "Track E 的 3B MXFP4 QDQ 测试中，bw_shared_full、bw_dlr64 和 fisher_bw_shared 的困惑度较高，仅保留为负对照。此处比较 cs_diag 和 bw_dkron，bw_mlx 离散缩放（Max κ = 1.0）另测。原生 MLX 测试中，离线 Hadamard 旋转未通过阈值为 0.02 的 CPU BF16 等价性检查。块内 GPTQ 反馈过拟合了 128 个词元的校准样本，结果不如 E8M0/E4M3 缩放搜索。此处尚无 NVIDIA CUDA/Blackwell 内核。",
      "mlx": {
        "chart": "assets/charts/bw_mlx_m4pro_bench.svg",
        "nvfp4_chart": "assets/charts/bw_mlx_nvfp4_opt.svg",
        "mxfp4_chart": "assets/charts/bw_mlx_mxfp4_opt.svg",
        "rows": [
          ["BF16", "ref", "6.1719", "6.1859", "18.27", "0.000", "13.7141", "2.3104"],
          ["NVFP4", "default", "1.7363", "1.8057", "41.54", "1.870", "15.7080", "2.5396"],
          ["NVFP4", "sq_weight", "1.7363", "1.8057", "39.43", "3.331", "15.7438", "2.5287"],
          ["NVFP4", "bw_fold", "1.7363", "1.8067", "39.28", "23.736", "15.8629", "2.7087"],
          ["NVFP4", "nvfp4_e4m3_clip", "1.7363", "1.8057", "25.67", "5.503", "14.7086", "2.4203"],
          ["Affine", "default", "1.9291", "1.9986", "32.65", "1.724", "15.7811", "2.4879"],
          ["Affine", "sq_weight", "1.9291", "1.9986", "35.82", "3.955", "15.3071", "2.4941"],
          ["Affine", "bw_fold", "1.9291", "2.0010", "31.59", "30.353", "15.0649", "2.4174"],
          ["MXFP4", "default", "1.6398", "1.7092", "30.91", "1.831", "17.0414", "2.8669"],
          ["MXFP4", "sq_weight", "1.6398", "1.7092", "41.33", "3.794", "17.4203", "2.8669"],
          ["MXFP4", "bw_fold", "1.6398", "1.7095", "39.30", "25.190", "16.8391", "2.8219"],
          ["MXFP4", "mxfp4_e8m0_clip", "1.6398", "1.7092", "29.06", "5.402", "16.1007", "2.6558"]
        ]
      },
      "llm_3b_chart": "assets/charts/bw_precond_llm3b_bench.svg",
      "llm_table": [
        {
          "size": "3B",
          "format": "MXFP4",
          "rows": [
            [
              "BF16",
              "62.16",
              "8.03",
              "2.74",
              "0.00"
            ],
            [
              "QuaRot",
              "57.39",
              "12.12",
              "4.08",
              "4.83"
            ],
            [
              "SmoothQuant",
              "58.63",
              "9.37",
              "3.10",
              "6.59"
            ],
            [
              "bw_dkron",
              "59.51",
              "9.07",
              "3.01",
              "22.83"
            ],
            [
              "cs_diag",
              "60.65",
              "9.12",
              "3.03",
              "6.32"
            ],
            [
              "bw_shared_full",
              "36.25",
              "389.38",
              "2259.55",
              "94.82"
            ],
            [
              "bw_dlr64",
              "38.81",
              "253.86",
              "2020.44",
              "41.55"
            ],
            [
              "fisher_bw_shared",
              "28.36",
              "5129.24",
              "276548.74",
              "100.79"
            ]
          ]
        },
        {
          "size": "3B",
          "format": "NVFP4",
          "rows": [
            [
              "BF16",
              "62.16",
              "8.03",
              "2.74",
              "0.00"
            ],
            [
              "QuaRot",
              "59.56",
              "9.39",
              "3.88",
              "8.47"
            ],
            [
              "SmoothQuant",
              "59.65",
              "8.88",
              "2.97",
              "10.97"
            ],
            [
              "bw_dkron",
              "59.16",
              "8.67",
              "2.91",
              "25.72"
            ],
            [
              "cs_diag",
              "60.03",
              "8.72",
              "2.92",
              "5.79"
            ],
            [
              "bw_shared_full",
              "58.01",
              "10.51",
              "3.93",
              "96.51"
            ],
            [
              "bw_dlr64",
              "57.98",
              "10.34",
              "3.68",
              "12.36"
            ],
            [
              "fisher_bw_shared",
              "51.47",
              "18.11",
              "80.60",
              "105.35"
            ]
          ]
        },
        {
          "size": "0.5B",
          "format": "MXFP4",
          "rows": [
            [
              "BF16",
              "48.48",
              "13.08",
              "3.55",
              "0.00"
            ],
            [
              "QuaRot",
              "41.53",
              "19.84",
              "4.84",
              "0.72"
            ],
            [
              "SmoothQuant",
              "43.26",
              "17.74",
              "4.53",
              "0.85"
            ],
            [
              "bw_dkron",
              "44.73",
              "16.59",
              "4.32",
              "5.33"
            ],
            [
              "cs_diag",
              "44.45",
              "16.77",
              "4.39",
              "0.74"
            ],
            [
              "bw_shared_full",
              "35.13",
              "34.38",
              "7.09",
              "8.18"
            ],
            [
              "bw_dlr64",
              "36.73",
              "32.22",
              "6.66",
              "8.74"
            ],
            [
              "fisher_bw_shared",
              "31.52",
              "151.97",
              "33.24",
              "13.75"
            ]
          ]
        },
        {
          "size": "0.5B",
          "format": "NVFP4",
          "rows": [
            [
              "BF16",
              "48.48",
              "13.08",
              "3.55",
              "0.00"
            ],
            [
              "QuaRot",
              "43.19",
              "17.01",
              "4.41",
              "0.55"
            ],
            [
              "SmoothQuant",
              "45.28",
              "15.75",
              "4.15",
              "1.03"
            ],
            [
              "bw_dkron",
              "46.87",
              "15.31",
              "4.06",
              "6.08"
            ],
            [
              "cs_diag",
              "45.94",
              "15.40",
              "4.08",
              "1.02"
            ],
            [
              "bw_shared_full",
              "40.97",
              "25.84",
              "6.25",
              "21.75"
            ],
            [
              "bw_dlr64",
              "40.65",
              "24.50",
              "5.75",
              "8.28"
            ],
            [
              "fisher_bw_shared",
              "37.75",
              "36.48",
              "11.34",
              "7.47"
            ]
          ]
        }
      ],
      "track_e_title_en": "Track E: M4 Pro GPU whole-model W4A4 QDQ, separate from CPU Table 1 in the monograph",
      "track_e_title_zh": "Track E：M4 Pro GPU 上的 W4A4 全模型量化与反量化测试，与专著 CPU 表 1 分列",
      "track_e_source": "bw_flagship_results.json",
      "track_e_sha256": "46b1a920ec621ff2e9cc3f49cfbd8de08276e67f92afc5ab909310614c6d508f",
      "track_d_source": "SUMMARY_D.md",
      "track_d_sha256": "46af9bbaef81815e1d4b45f6febc0a1100ffc08532f0097e1dee489ef66a4da2",
      "reading_en": "On 3B MXFP4, cs_diag had the highest five-task mean accuracy among 4-bit methods. bw_dkron had the lowest text and code PPL on both 3B MXFP4 and 3B NVFP4. Its NVFP4 accuracy (59.16%) was below QuaRot and SmoothQuant.",
      "reading_zh": "3B MXFP4 的 4 位方法中，cs_diag 的五项平均准确率最高。3B MXFP4 和 3B NVFP4 上，bw_dkron 的文本和代码困惑度均最低。但其 NVFP4 准确率（59.16%）低于 QuaRot 和 SmoothQuant。",
      "failure_en": "With fixed WikiText inputs across 252 isolated projections, median error was lower for bw_shared_full than cs_diag (0.00944 vs 0.00969). In the full model, later layers receive inputs rounded by earlier layers. WikiText-2 PPL was higher for bw_shared_full (389.38 vs 9.12). The run combined full, low-rank and Kronecker transforms, so this test cannot identify a single cause.",
      "failure_zh": "固定 WikiText 输入，单独测试 252 个投影时，bw_shared_full 的误差中位数低于 cs_diag（0.00944 对 0.00969）。运行整个模型时，后层输入带有前层的舍入误差。bw_shared_full 的 WikiText-2 困惑度更高（389.38 对 9.12）。该方案混用全矩阵、低秩和克罗内克变换，无法单独确定原因。",
      "protocol_en": "Accuracy ↑ is the unweighted mean of ARC-E, ARC-C, HellaSwag, LAMBADA and WinoGrande. Lower perplexity (PPL ↓) means better next-token prediction on WikiText-2 (WT2) and Python code (PY). QuaRot = quarot_h32; SmoothQuant = sq_h32. BF16 is the unquantized reference.",
      "protocol_zh": "准确率 ↑ 是 ARC-E、ARC-C、HellaSwag、LAMBADA 和 WinoGrande 的等权平均。维基文本 WikiText-2（WT2）与 Python 代码（PY）的困惑度 PPL ↓ 越低，预测下一个词元越准。QuaRot 对应 quarot_h32，SmoothQuant 对应 sq_h32，BF16 为未量化参照。",
      "timing_en": "Track E uses FP32 quantization and dequantization followed by BF16 matrix multiplication, with no KV quantization. Seconds are setup.calibration_s, not generation time. The 0.5B MXFP4 bw_dlr64 row combines tasks from two attempts and reports the final setup time. Track D compares local layer implementations, excluding search, replay, packing and evaluation.",
      "timing_zh": "Track E 用 FP32 模拟量化和反量化，再以 BF16 做矩阵乘法，键值缓存未量化。秒数取自 setup.calibration_s，不是生成用时。0.5B MXFP4 的 bw_dlr64 汇总两次运行的任务，计时取最后一次校准。Track D 对照本地逐层实现，不计搜索、回放、打包和评估用时。"
    },
    {
      "id": "A01",
      "package": "kv_geom_cache",
      "version": "0.4.0",
      "wheel_name": "kv_geom_cache-0.4.0-py3-none-any.whl",
      "wheel_sha256": "886f60c971427eb17083f151183ab34662fc2a0b03821093219b66daeb829e0d",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/kv_geom_cache-0.4.0-py3-none-any.whl",
      "public_api": [
        "KVGeomCache",
        "Gauge",
        "Codec",
        "allocate_bits",
        "fit_phase",
        "fold_qwen2_",
        "pair_lift",
        "sensitivities",
        "transport"
      ],
      "purpose": "Compress attention keys and values under a cache budget.",
      "purpose_zh": "在给定缓存预算内压缩注意力的键和值。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A01_kv_geom_cache_engine/code/kv_geom_cache",
      "quickstart": "from kv_geom_cache import KVGeomCache\nfrom importlib.metadata import version\n\nprint(version(\"kv_geom_cache\"))  # 0.4.0",
      "short": "KV cache compression",
      "short_zh": "KV 缓存压缩",
      "abstract": "Allocate bits to keys and values and compare gauges and codecs. Track the bytes held in memory separately from the rows read.",
      "abstract_zh": "为键和值分配比特，比较规范变换与编解码器。分别记录驻留字节数和读取行数。",
      "paper_code": "A01",
      "paper_slug": "A01_kv_geom_cache_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A01_kv_geom_cache_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a01_kv_geom_cache_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A01_kv_geom_cache_engine/README.md",
      "tagline_en": "Store attention keys and values in fewer bits and measure what changes when the model reads them.",
      "use_cases_en": [
        "Check attention error before extending a decoder context.",
        "Account for codes, metadata and scratch separately under a memory cap."
      ],
      "tagline_zh": "用更少的位数存储注意力键和值，测量模型读取时产生的误差。",
      "use_cases_zh": [
        "扩展解码器上下文前检查注意力误差。",
        "在内存上限下分别核算编码、元数据与临时空间。"
      ],
      "headline_metrics": [
        {
          "label_en": "Test MSE",
          "label_zh": "测试误差",
          "value": "0.0004520981",
          "context_en": "Geom4 vs KIVI4 0.0009585157",
          "context_zh": "Geom4 对照 KIVI4 0.0009585157"
        },
        {
          "label_en": "Earlier MSE",
          "label_zh": "早期验证误差",
          "value": "0.001329766",
          "context_en": "Geom4 vs KIVI4 0.001074914",
          "context_zh": "Geom4 对照 KIVI4 0.001074914"
        },
        {
          "label_en": "Earlier baseline",
          "label_zh": "早期基线",
          "value": "0.001074914",
          "context_en": "KIVI4 at 8192",
          "context_zh": "长度 8192 的 KIVI4"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Trace",
          "Codec",
          "Coordinate MSE ↓"
        ],
        "columns_zh": [
          "轨迹",
          "编码",
          "坐标均方误差 ↓"
        ],
        "rows": [
          [
            "Test · 测试",
            "KIVI4",
            "0.0009585157"
          ],
          [
            "Test · 测试",
            "Geom4",
            "0.0004520981"
          ],
          [
            "Earlier · 早期验证",
            "KIVI4",
            "0.001074914"
          ],
          [
            "Earlier · 早期验证",
            "Geom4",
            "0.001329766"
          ]
        ]
      },
      "boundaries_en": "Use for trace-level comparisons. On the earlier validation trace Geom4 is worse than KIVI4; lower output MSE on the matched test does not guarantee better retrieval, fewer resident bytes or faster decoding.",
      "boundaries_zh": "适合按轨迹比较。在较早的验证轨迹上 Geom4 落后于 KIVI4；匹配测试的输出误差较低，不能保证检索更准、常驻内存更少或解码更快。",
      "quickstart_py": "import torch\nfrom kv_geom_cache import KVGeomCache\n\ncache = KVGeomCache(bits=4, group=32, residual=32)\nx = torch.linspace(-1, 1, 96 * 64).reshape(1, 1, 96, 64)\nkeys, values = cache.update(x, x.flip(-1), layer_idx=0)\nprint(keys.shape, cache.storage())",
      "verification_summary_en": "§4 · test / earlier, N = 8192 checked against a01_certificate.json (tex_rows.test / earlier). Archived release pytest: 63 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "§4 · test / earlier, N = 8192 已与 a01_certificate.json（tex_rows.test / earlier）核对。归档发布版 pytest 通过 63 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a01_kv_geom_cache_bench.svg",
      "limit_en": "Geom4 had higher error than KIVI4 on the earlier trace. Lower test error does not imply faster decoding.",
      "limit_zh": "在较早的轨迹上，Geom4 的误差高于 KIVI4。测试误差较低不代表解码更快。",
      "tier": 2,
      "tier_en": "Research prototype",
      "tier_zh": "研究原型",
      "replaces_en": "KIVI4, a 4-bit key and value cache for attention.",
      "replaces_zh": "KIVI4 注意力键值缓存的 4 位量化。",
      "what_changed_en": "Geom4 rescales keys and refits the range used to store each group of values. It measures the error after attention reads the cache.",
      "what_changed_zh": "Geom4 调整键的尺度，重新拟合分组量化范围，再检查注意力读取缓存后的输出误差。",
      "tangible_gain_en": "On the 8,192-token test trace, average squared output error fell from 0.0009585157 with KIVI4 to 0.0004520981 with Geom4.",
      "tangible_gain_zh": "在 8,192 个词元的测试轨迹上，注意力输出的均方误差从 KIVI4 的 0.0009585157 降到 Geom4 的 0.0004520981。",
      "gap_en": "On the earlier trace, Geom4 had higher error than KIVI4 (0.001329766 vs 0.001074914). This test establishes neither faster decoding nor lower memory use.",
      "gap_zh": "早期轨迹中，Geom4 的误差高于 KIVI4（0.001329766 对 0.001074914）。此测试不能说明解码更快或内存占用更低。"
    },
    {
      "id": "A02",
      "package": "cheby_muon",
      "version": "0.4.0",
      "wheel_name": "cheby_muon-0.4.0-py3-none-any.whl",
      "wheel_sha256": "48e883a96099d1940567060dd7c28ccd0e5e719729d4f6bba15681cfc37e40d8",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/cheby_muon-0.4.0-py3-none-any.whl",
      "public_api": [
        "ChebySoftPolarMuon",
        "chebyshev_mp",
        "FilterResult",
        "LayerStats",
        "noise_estimator",
        "polar_ns"
      ],
      "purpose": "Filter noisy matrix updates with Chebyshev polynomials.",
      "purpose_zh": "用 Chebyshev 多项式过滤矩阵更新中的噪声。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A02_cheby_muon_engine/code/cheby_muon",
      "quickstart": "from cheby_muon import ChebySoftPolarMuon\nfrom importlib.metadata import version\n\nprint(version(\"cheby_muon\"))  # 0.4.0",
      "short": "Matrix update filtering",
      "short_zh": "矩阵更新滤波",
      "abstract": "Use split gradients to estimate noise, then compare Chebyshev filtering with a change in update scale.",
      "abstract_zh": "用分半梯度估计噪声，比较 Chebyshev 滤波与单独调整更新尺度的效果。",
      "paper_code": "A02",
      "paper_slug": "A02_cheby_muon_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A02_cheby_muon_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a02_cheby_muon_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A02_cheby_muon_engine/README.md",
      "tagline_en": "Filter noisy matrix gradients before an optimizer step using two gradient estimates.",
      "use_cases_en": [
        "Compare split-batch updates against AdamW on noisy regression.",
        "Test whether a spectral filter helps recover a low-rank target."
      ],
      "tagline_zh": "利用两份梯度估计，在优化器更新前过滤矩阵梯度中的噪声。",
      "use_cases_zh": [
        "在含噪回归上比较分批更新与 AdamW。",
        "测试谱滤波能否改善低秩目标的恢复。"
      ],
      "headline_metrics": [
        {
          "label_en": "Cheby on D",
          "label_zh": "Cheby 在 D 上",
          "value": "0.23879",
          "context_en": "Squared error vs AdamW 0.61776",
          "context_zh": "距离平方，对照 AdamW 0.61776"
        },
        {
          "label_en": "Cheby on C0",
          "label_zh": "Cheby 在 C0 上",
          "value": "0.13926",
          "context_en": "MSE vs Gate 0.11963",
          "context_zh": "均方误差，对照 Gate 0.11963"
        },
        {
          "label_en": "Pure on D",
          "label_zh": "Pure 在 D 上",
          "value": "0.19951",
          "context_en": "Lower than Cheby",
          "context_zh": "低于 Cheby"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Method",
          "C0 MSE ↓",
          "D squared error ↓"
        ],
        "columns_zh": [
          "方法",
          "C0 均方误差 ↓",
          "D 距离平方 ↓"
        ],
        "rows": [
          [
            "Raw",
            "0.15193",
            "0.89692"
          ],
          [
            "AdamW",
            "0.13323",
            "0.61776"
          ],
          [
            "Gate",
            "0.11963",
            "0.59452"
          ],
          [
            "Pure",
            "0.16763",
            "0.19951"
          ],
          [
            "Cheby",
            "0.13926",
            "0.23879"
          ]
        ]
      },
      "boundaries_en": "Use dense CPU matrices with reliable noise estimates. Cheby had higher error than Gate and AdamW on C-noisy-0 and higher error than Pure on D. D is a controlled quadratic, not a language model training test.",
      "boundaries_zh": "适用于有可靠噪声估计的稠密 CPU 矩阵。C-noisy-0 上 Cheby 的误差高于 Gate 和 AdamW，D 上高于 Pure。D 是受控二次问题，未测试语言模型训练。",
      "quickstart_py": "import torch\nfrom cheby_muon import ChebySoftPolarMuon\n\ntorch.manual_seed(7)\nw = torch.nn.Parameter(torch.eye(16))\nopt = ChebySoftPolarMuon([w], noise_estimator=\"split\")\na, b = torch.randn_like(w), torch.randn_like(w)\nw.grad = (a + b) / 2\nopt.step(split_grads={w: (a, b)})\nprint(w.detach().norm().item())",
      "verification_summary_en": "Table 16 · C0 and D checked against a02_certificate.json (results.round3.cells). Archived release pytest: 115 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Table 16 · C0 and D 已与 a02_certificate.json（results.round3.cells）核对。归档发布版 pytest 通过 115 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a02_cheby_muon_bench.svg",
      "limit_en": "Cheby had higher error than Gate and AdamW on C0 and higher error than Pure on D. These tests did not measure language model training.",
      "limit_zh": "C0 上 Cheby 的误差高于 Gate 和 AdamW，D 上高于 Pure。两项测试都未测量语言模型训练。",
      "tier": 2,
      "tier_en": "Research prototype",
      "tier_zh": "研究原型",
      "replaces_en": "Muon matrix updates, with AdamW as a training baseline.",
      "replaces_zh": "Muon 的矩阵更新步骤，以 AdamW 作训练对照。",
      "what_changed_en": "Split a batch in two and compare the suggested updates. Cheby uses their disagreement to filter out noisy directions before updating the weights.",
      "what_changed_zh": "把一批样本分成两半，各算一次更新方向。Cheby 根据两次结果的分歧，在更新权重前削弱噪声。",
      "tangible_gain_en": "On the controlled D problem, Cheby reduced squared error from AdamW’s 0.61776 to 0.23879, but Pure did better at 0.19951.",
      "tangible_gain_zh": "在受控问题 D 上，Cheby 将平方误差从 AdamW 的 0.61776 降至 0.23879，但 Pure 更低，为 0.19951。",
      "gap_en": "On noisy C0, Cheby had higher error than AdamW (0.13926 vs 0.13323). Neither test measured language model training speed.",
      "gap_zh": "含噪 C0 上，Cheby 的误差高于 AdamW（0.13926 对 0.13323）。两项测试都未测量语言模型训练速度。"
    },
    {
      "id": "A03",
      "package": "lambert_rlvr",
      "version": "0.3.0",
      "wheel_name": "lambert_rlvr-0.3.0-py3-none-any.whl",
      "wheel_sha256": "bcd425a462e936f9ba4b853dd4dd4eec0208162600a9cfd057a8a5bf1f66461f",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/lambert_rlvr-0.3.0-py3-none-any.whl",
      "public_api": [
        "LambertBellmanScheduler",
        "CollapseMonitor",
        "ContinuousCalibration",
        "ContinuousLLRScheduler",
        "ContinuousResult",
        "EmpiricalBayes",
        "LogisticLLR",
        "LongitudinalProbe",
        "Rates",
        "Result",
        "SpectralEnvelope",
        "TwoStageProbe",
        "VerifyScheduler",
        "bellman",
        "discrete_rate",
        "effective_sample_size",
        "exact_thresholds",
        "gap_lead",
        "lambert",
        "log_failure_bound",
        "solve"
      ],
      "purpose": "Allocate a finite verification budget and monitor collapse.",
      "purpose_zh": "分配有限的验证预算，监测坍缩迹象。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A03_lambert_rlvr_engine/code/snapshot/lambert_rlvr",
      "quickstart": "from lambert_rlvr import LambertBellmanScheduler\nfrom importlib.metadata import version\n\nprint(version(\"lambert_rlvr\"))  # 0.3.0",
      "short": "Verification scheduling",
      "short_zh": "验证调度",
      "abstract": "Compare finite-budget search schedules and examine how the choice of reference affects drift alarms.",
      "abstract_zh": "比较有限预算下的搜索调度，考察参照的选择如何影响漂移告警。",
      "paper_code": "A03",
      "paper_slug": "A03_lambert_rlvr_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A03_lambert_rlvr_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a03_lambert_rlvr_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A03_lambert_rlvr_engine/BENCHMARK_SHOWCASE.md",
      "tagline_en": "Decide how many candidates to check before selecting one answer under a fixed budget.",
      "use_cases_en": [
        "Compute exact risk for a small serial search budget.",
        "Compare stopping policies on already scored traces."
      ],
      "tagline_zh": "在固定预算下决定检查多少个候选，再选出一个答案。",
      "use_cases_zh": [
        "为小预算串行搜索计算精确风险。",
        "在已有评分轨迹上比较停止策略。"
      ],
      "headline_metrics": [
        {
          "label_en": "Early checks",
          "label_zh": "提前停止检查次数",
          "value": "11.40",
          "context_en": "Per request vs ranked 16.00",
          "context_zh": "每请求，对照完整排序 16.00"
        },
        {
          "label_en": "Early pass",
          "label_zh": "提前停止通过率",
          "value": "32.48%",
          "context_en": "Ranked 33.47%",
          "context_zh": "完整排序 33.47%"
        },
        {
          "label_en": "Prefix-8 pass",
          "label_zh": "前缀通过率",
          "value": "32.41%",
          "context_en": "8.00 checks per request",
          "context_zh": "每请求 8.00 次检查"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Policy",
          "Pass (%) ↑",
          "Checks/request ↓"
        ],
        "columns_zh": [
          "策略",
          "通过率 (%) ↑",
          "次/请求 ↓"
        ],
        "rows": [
          [
            "BoN-1",
            "29.74",
            "16.00"
          ],
          [
            "Ranked",
            "33.47",
            "16.00"
          ],
          [
            "Prefix-8",
            "32.41",
            "8.00"
          ],
          [
            "LLR-early",
            "32.48",
            "11.40"
          ]
        ]
      },
      "boundaries_en": "Use calibrated scores. Early stopping passed fewer questions than full ranking. The code syntax check could not distinguish mixed groups of answers. Replay does not demonstrate an online training benefit.",
      "boundaries_zh": "使用校准过的评分。提前停止时，通过的题目少于完整排序。代码语法检查无法区分混合候选答案组。回放未证明在线训练有改进。",
      "quickstart_py": "from lambert_rlvr import Rates, bellman\n\nrates = Rates(p=0.9, e=0.15, q=0.1)\nrisk, actions = bellman(6, rates)\nprint(float(risk), len(actions))",
      "verification_summary_en": "Table 6 · math-native checked against a03_certificate.json (tables.bootstrap). Archived release pytest: 73 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Table 6 · math-native 已与 a03_certificate.json（tables.bootstrap）核对。归档发布版 pytest 通过 73 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a03_lambert_rlvr_bench.svg",
      "limit_en": "Early stopping saves checks but passes less often than full ranking in this replay.",
      "limit_zh": "本次回放中，提前停止减少了核验次数，但通过率低于完整排序。",
      "tier": 1,
      "tier_en": "Improvement on a tested task",
      "tier_zh": "指定任务有改进",
      "replaces_en": "Best-of-N selection with full RLVR verification of candidate answers.",
      "replaces_zh": "Best-of-N 选答及 RLVR 对候选答案的逐一验证。",
      "what_changed_en": "Check answers one at a time. Stop when the verifier scores give enough evidence to choose, instead of always ranking every answer.",
      "what_changed_zh": "逐个检查候选答案。验证器的分数足以支持选择时就停止，无需每次都给所有答案打分。",
      "tangible_gain_en": "On replayed math questions, early stopping used 11.40 checks per request instead of 16.00. The pass rate fell from 33.47% to 32.48%.",
      "tangible_gain_zh": "回放数学题时，提前停止把每题平均验证次数从 16.00 次降至 11.40 次，通过率从 33.47% 降至 32.48%。",
      "gap_en": "The saving depends on reliable scores; replay does not establish a speedup or a training gain online.",
      "gap_zh": "节省调用依赖可靠的评分，回放无法证明在线提速或训练效果提升。"
    },
    {
      "id": "A04",
      "package": "geom_stabilizer",
      "version": "0.3.0",
      "wheel_name": "geom_stabilizer-0.3.0-py3-none-any.whl",
      "wheel_sha256": "df3b9378ad684fed8bc99fc2d54091271c4e1bfadab3f361b5f1714d9f67e6eb",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/geom_stabilizer-0.3.0-py3-none-any.whl",
      "public_api": [
        "GeomAttentionGuard",
        "DepthScaledMuon",
        "CRITICAL_A",
        "CRITICAL_C",
        "DepthScaledPolar",
        "EoSDampedPolar",
        "GeometryTelemetry",
        "LearnedSafeQKNormGuard",
        "Polar",
        "PolarResidual",
        "SoftTriggeredPolar",
        "attention_health",
        "branch_lr",
        "context_scale",
        "critical_damping",
        "critical_weight_decay",
        "depth_lr",
        "fold_margin",
        "layer_imbalance",
        "local_secant",
        "oscillation_index",
        "polar_direction",
        "safe_gain_limit"
      ],
      "purpose": "Guard attention gains and damp unstable polar updates.",
      "purpose_zh": "限制注意力增益，对不稳定的极更新施加阻尼。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A04_geom_stabilizer_engine/code/geom_stabilizer",
      "quickstart": "from geom_stabilizer import GeomAttentionGuard\nfrom importlib.metadata import version\n\nprint(version(\"geom_stabilizer\"))  # 0.3.0",
      "short": "Gain and damping controls",
      "short_zh": "增益与阻尼控制",
      "abstract": "Inspect attention concentration, residual depth scaling and curvature triggers separately from prediction loss.",
      "abstract_zh": "将注意力集中度、残差深度缩放与曲率触发条件同预测损失分开检查。",
      "paper_code": "A04",
      "paper_slug": "A04_geom_stabilizer_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A04_geom_stabilizer_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a04_geom_stabilizer_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A04_geom_stabilizer_engine/BENCHMARK_SHOWCASE.md",
      "tagline_en": "Limit extreme attention weights and check whether the guard helps the model predict the next byte.",
      "use_cases_en": [
        "Compare a learned gain guard with fixed clipping.",
        "Inspect peak attention on long causal windows."
      ],
      "tagline_zh": "限制极端注意力权重，并检查这种约束能否改善下一字节预测。",
      "use_cases_zh": [
        "比较可学习增益保护和固定截断。",
        "检查长因果窗口中的注意力峰值。"
      ],
      "headline_metrics": [
        {
          "label_en": "Learned PPL",
          "label_zh": "可学习保护困惑度",
          "value": "23.3749",
          "context_en": "Ordinary vs fixed 23.6273",
          "context_zh": "常规组对照固定 23.6273"
        },
        {
          "label_en": "QK PPL",
          "label_zh": "QK 困惑度",
          "value": "23.3636",
          "context_en": "Ordinary, unguarded",
          "context_zh": "常规组，无保护"
        },
        {
          "label_en": "Learned-8 PPL",
          "label_zh": "高增益保护困惑度",
          "value": "26.9718",
          "context_en": "Stress vs QK-8 25.6828",
          "context_zh": "压力组对照 QK-8 25.6828"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Split",
          "Method",
          "Test PPL ↓",
          "Any / rows"
        ],
        "columns_zh": [
          "分组",
          "方法",
          "测试困惑度 ↓",
          "过半行数 / 总行数"
        ],
        "rows": [
          [
            "Ordinary · 常规",
            "QK",
            "23.3636",
            "0 / 27,648"
          ],
          [
            "Ordinary · 常规",
            "Fixed",
            "23.6273",
            "0 / 27,648"
          ],
          [
            "Ordinary · 常规",
            "Learned",
            "23.3749",
            "0 / 27,648"
          ],
          [
            "Stress · 压力",
            "QK-8",
            "25.6828",
            "21,096 / 55,296"
          ],
          [
            "Stress · 压力",
            "Learned-8",
            "26.9718",
            "990 / 55,296"
          ]
        ]
      },
      "boundaries_en": "Use with both prediction and concentration metrics. At high initial gain the guard reduces majority rows from 21,096 to 990 but raises perplexity. On ordinary data, perplexity was also higher than for unguarded QK-Norm.",
      "boundaries_zh": "应同时观察预测质量和注意力集中度。初始增益高时，保护机制把过半权重行数从 21,096 降到 990，却提高了困惑度；常规数据上，困惑度也高于未加限制的 QK-Norm。",
      "quickstart_py": "import torch\nfrom geom_stabilizer import LearnedSafeQKNormGuard\n\ntorch.manual_seed(7)\nguard = LearnedSafeQKNormGuard(num_heads=2)\nx = torch.randn(1, 2, 16, 8)\ny, weights = guard(x, x, x, is_causal=True, need_weights=True)\nprint(y.shape, weights[0, 0, -1].max().item())",
      "verification_summary_en": "Tables 2–3 · N = 2048 checked against a04_certificate.json (rows.context / stress). Archived release pytest: 112 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Tables 2–3 · N = 2048 已与 a04_certificate.json（rows.context / stress）核对。归档发布版 pytest 通过 112 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a04_geom_stabilizer_bench.svg",
      "limit_en": "At high gain, the guard reduces attention peaks but raises perplexity.",
      "limit_zh": "初始增益高时，保护机制减少了注意力过度集中的行数，但提高了困惑度。",
      "tier": 1,
      "tier_en": "Improvement on a tested task",
      "tier_zh": "指定任务有改进",
      "replaces_en": "Standard Transformer QK-Norm and fixed attention clipping.",
      "replaces_zh": "标准 Transformer 的 QK-Norm 和固定阈值注意力裁剪。",
      "what_changed_en": "The model learns a limit on attention scores to reduce how often one token receives most of the weight.",
      "what_changed_zh": "模型学习如何限制注意力分数，减少单个词元占据大部分权重的情况。",
      "tangible_gain_en": "Under high gain, one token took over half the weight in 990 of 55,296 rows with the guard, down from 21,096 with QK-Norm.",
      "tangible_gain_zh": "高增益压力测试共 55,296 行。单个词元占权重过半的行数从 QK-Norm 的 21,096 行降至 990 行。",
      "gap_en": "Under stress, perplexity rose from 25.6828 to 26.9718. On ordinary data, unguarded QK-Norm also had lower perplexity.",
      "gap_zh": "压力测试中，困惑度从 25.6828 升至 26.9718。常规数据上，未加限制的 QK-Norm 困惑度也较低。"
    },
    {
      "id": "A05",
      "package": "skip_cayley_ssm",
      "version": "0.3.0",
      "wheel_name": "skip_cayley_ssm-0.3.0-py3-none-any.whl",
      "wheel_sha256": "eb5a91e5ed1d9f4218576d095c0777d0a5782893a4d98816885d3617547c69a1",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/skip_cayley_ssm-0.3.0-py3-none-any.whl",
      "public_api": [
        "SkipCayleyHybridBlock",
        "SkipRouter",
        "HybridState",
        "KVCache",
        "cayley_matrix",
        "scan"
      ],
      "purpose": "Route tokens between recurrent memory and an exact cache.",
      "purpose_zh": "在循环记忆和精确缓存之间分配词元。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A05_skip_cayley_ssm_engine/code/skip_cayley_ssm",
      "quickstart": "from skip_cayley_ssm import SkipCayleyHybridBlock\nfrom importlib.metadata import version\n\nprint(version(\"skip_cayley_ssm\"))  # 0.3.0",
      "short": "Hybrid memory routing",
      "short_zh": "混合记忆路由",
      "abstract": "Compare skipping a recurrent write with muting its payload when a token enters an exact cache.",
      "abstract_zh": "当词元进入精确缓存时，比较跳过循环写入与仅将写入载荷置零的效果。",
      "paper_code": "A05",
      "paper_slug": "A05_skip_cayley_ssm_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A05_skip_cayley_ssm_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a05_skip_cayley_ssm_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A05_skip_cayley_ssm_engine/README.md",
      "tagline_en": "Keep selected key–value pairs exactly while a recurrent state summarizes other writes.",
      "use_cases_en": [
        "Choose how to divide a fixed byte budget between slots and recurrent state.",
        "Test a lossless code for a known, finite value alphabet."
      ],
      "tagline_zh": "精确保留选中的键值对，其他写入由递归状态汇总。",
      "use_cases_zh": [
        "在固定字节预算下分配缓存槽和递归状态。",
        "为已知有限取值集合测试无损编码。"
      ],
      "headline_metrics": [
        {
          "label_en": "FP32 hybrid MSE",
          "label_zh": "FP32 混合误差",
          "value": "0.3181",
          "context_en": "H8 vs KV13 0.4583",
          "context_zh": "H8 对照 KV13 0.4583"
        },
        {
          "label_en": "Indexed hybrid MSE",
          "label_zh": "索引混合误差",
          "value": "0.21762",
          "context_en": "PH11 vs PK19 0.20833",
          "context_zh": "PH11 对照 PK19 0.20833"
        },
        {
          "label_en": "Indexed KV MSE",
          "label_zh": "索引 KV 误差",
          "value": "0.20833",
          "context_en": "Pure KV, 19 slots",
          "context_zh": "纯 KV，19 槽"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Store",
          "Prefix arm",
          "Vector MSE ↓"
        ],
        "columns_zh": [
          "存储",
          "前缀方案",
          "向量均方误差 ↓"
        ],
        "rows": [
          [
            "FP32",
            "KV13",
            "0.4583"
          ],
          [
            "FP32",
            "H4",
            "0.3420"
          ],
          [
            "FP32",
            "H8",
            "0.3181"
          ],
          [
            "Indexed · 索引",
            "PK19",
            "0.20833"
          ],
          [
            "Indexed · 索引",
            "PH5",
            "0.31118"
          ],
          [
            "Indexed · 索引",
            "PH11",
            "0.21762"
          ]
        ]
      },
      "boundaries_en": "Use this comparison for a discrete simplex alphabet only. For this finite alphabet, pure KV had lower error when lossless indexing allowed more entries. Do not extrapolate to continuous values, learned bindings or arbitrary delays.",
      "boundaries_zh": "该比较仅适用于离散单纯形取值。在这组有限取值上，无损索引能存更多条目时，纯 KV 误差较低。不能外推到连续值、学习得到的绑定或任意延迟。",
      "quickstart_py": "import torch\nfrom skip_cayley_ssm import SkipCayleyHybridBlock\n\ntorch.manual_seed(7)\nlayer = SkipCayleyHybridBlock(d_model=16, num_heads=2, cache_size=4)\ny, state = layer(torch.randn(1, 12, 16), return_state=True)\nprint(y.shape, state.memory.shape)",
      "verification_summary_en": "Prefix budget / simplex · N=24, D=0 checked against a05_certificate.json (analysis.storage.simplex/24/0/early). Archived release pytest: 63 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Prefix budget / simplex · N=24, D=0 已与 a05_certificate.json（analysis.storage.simplex/24/0/early）核对。归档发布版 pytest 通过 63 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a05_skip_cayley_ssm_bench.svg",
      "limit_en": "For this finite alphabet, pure KV had lower error when lossless indexing allowed more entries.",
      "limit_zh": "在这组有限取值上，无损索引能存更多条目时，纯 KV 误差较低。",
      "tier": 2,
      "tier_en": "Research prototype",
      "tier_zh": "研究原型",
      "replaces_en": "A fixed-size KV cache versus recurrent state-space memory.",
      "replaces_zh": "固定容量的键值缓存与递归状态空间记忆。",
      "what_changed_en": "Keep selected key and value pairs intact. Skip those writes in the recurrent memory, which summarizes the rest within the same byte budget.",
      "what_changed_zh": "选中的键值对原样保留，不再写入递归状态；其余内容压缩进状态，总字节预算不变。",
      "tangible_gain_en": "With full-precision values on a finite test alphabet, hybrid H8 reduced mean squared error from 0.4583 for KV13 to 0.3181.",
      "tangible_gain_zh": "在取值有限的全精度测试中，混合方案 H8 将均方误差从纯缓存 KV13 的 0.4583 降到 0.3181。",
      "gap_en": "When lossless indexing allowed more entries, pure KV had lower error (0.20833 vs 0.21762 for PH11). Continuous values were not tested.",
      "gap_zh": "无损索引能存更多条目时，纯 KV 的误差为 0.20833，低于 PH11 的 0.21762。未测试连续值。"
    },
    {
      "id": "A06",
      "package": "tri_quant",
      "version": "0.2.1",
      "wheel_name": "tri_quant-0.2.1-py3-none-any.whl",
      "wheel_sha256": "0f6319beff31fb8fde4069bdb1129d29960f1e792801f71152430fa392fe138b",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/tri_quant-0.2.1-py3-none-any.whl",
      "public_api": [
        "balance_qkv",
        "encode_decode",
        "align",
        "balance",
        "canonical_chain",
        "decode",
        "hadamard",
        "risk",
        "rotate",
        "value_basis"
      ],
      "purpose": "Balance three-factor projections and test low-bit rounding.",
      "purpose_zh": "平衡三因子投影，检验低比特舍入误差。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A06_tri_quant_engine/tri_quant",
      "quickstart": "from tri_quant import balance_qkv\nfrom importlib.metadata import version\n\nprint(version(\"tri_quant\"))  # 0.2.1",
      "short": "Low-bit projection balance",
      "short_zh": "低比特投影平衡",
      "abstract": "Compare basis choices for quantized projections and isolate the effect of changes to the value space.",
      "abstract_zh": "比较量化投影的基选择，单独考察值空间变化带来的影响。",
      "paper_code": "A06",
      "paper_slug": "A06_tri_quant_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A06_tri_quant_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a06_tri_quant_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A06_tri_quant_engine/BENCHMARK_SHOWCASE.md",
      "tagline_en": "Balance three matrix factors and isolate which low-bit projection changes break a decoder.",
      "use_cases_en": [
        "Verify a linear product before rounding the factors.",
        "Swap query/key and value/output projections separately during a decoder audit."
      ],
      "tagline_zh": "平衡三个矩阵因子，定位哪些低比特投影改动会破坏解码质量。",
      "use_cases_zh": [
        "量化因子前检查线性乘积。",
        "审计解码器时分别替换查询与键、值与输出投影。"
      ],
      "headline_metrics": [
        {
          "label_en": "Q/K only",
          "label_zh": "仅 Q/K",
          "value": "18.11",
          "context_en": "PPL vs RTN 18.16",
          "context_zh": "困惑度，对照 RTN 18.16"
        },
        {
          "label_en": "V/O only",
          "label_zh": "仅 V/O",
          "value": "5528.22",
          "context_en": "PPL on confirmation articles",
          "context_zh": "确认集困惑度"
        },
        {
          "label_en": "Full joint",
          "label_zh": "完整联合方案",
          "value": "6482.26",
          "context_en": "PPL on the same split",
          "context_zh": "同一划分困惑度"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Intervention",
          "Policy",
          "PPL ↓"
        ],
        "columns_zh": [
          "干预",
          "方案",
          "困惑度 ↓"
        ],
        "rows": [
          [
            "RTN",
            "Direct · 直接",
            "18.16"
          ],
          [
            "Q/K",
            "Joint · 联合",
            "18.11"
          ],
          [
            "MLP",
            "Joint · 联合",
            "18.42"
          ],
          [
            "Attention · 注意力",
            "Joint · 联合",
            "4395.83"
          ],
          [
            "V/O",
            "Joint · 联合",
            "5528.22"
          ],
          [
            "All · 全部",
            "Joint · 联合",
            "6482.26"
          ]
        ]
      },
      "boundaries_en": "Use block swaps to localize failures. The value/output swap alone raises perplexity to 5528.22. Linear product preservation gives no decoder guarantee; these are dense CPU simulations, not kernel timings.",
      "boundaries_zh": "用分块替换定位故障。仅替换值与输出投影就使困惑度升至 5528.22。保持线性乘积并不能保证解码质量；这是稠密 CPU 模拟，未测内核速度。",
      "quickstart_py": "import numpy as np\nfrom tri_quant import balance_qkv\n\nq = np.diag([1., 2., 4., 8.])\nk = v = np.eye(4)\na, b, c = balance_qkv(q, k, v).factors\nprint(np.allclose(a @ b @ c, q @ k.T @ v))",
      "verification_summary_en": "Table 12 · confirm / joint checked against a06_certificate.json (observations.interventions.confirm). Archived release pytest: 118 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Table 12 · confirm / joint 已与 a06_certificate.json（observations.interventions.confirm）核对。归档发布版 pytest 通过 118 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a06_tri_quant_bench.svg",
      "limit_en": "The V/O swap raises perplexity to 5528.22 in a CPU simulation. No kernel speeds were measured.",
      "limit_zh": "CPU 模拟中，仅替换 V/O 就使困惑度升至 5528.22。未测内核速度。",
      "tier": 3,
      "tier_en": "Diagnostic tool",
      "tier_zh": "诊断工具",
      "replaces_en": "Round-to-nearest (RTN) weight quantization in a Transformer decoder.",
      "replaces_zh": "Transformer 解码器的权重就近舍入量化（RTN）。",
      "what_changed_en": "Balance three linked weight matrices before rounding. Swap one pair of projections at a time to locate the source of prediction failures.",
      "what_changed_zh": "舍入前先平衡三个相连的权重矩阵。每次只替换一对投影，查出哪一处使预测失效。",
      "tangible_gain_en": "Perplexity was 18.16 for RTN, 18.11 after replacing only query and key projections and 5528.22 after replacing only value and output projections.",
      "tangible_gain_zh": "RTN 的困惑度为 18.16，仅替换查询和键投影时为 18.11，仅替换值和输出投影时为 5528.22。",
      "gap_en": "Keeping the matrix product unchanged before rounding did not preserve decoder quality. This CPU test did not measure kernel speed.",
      "gap_zh": "舍入前保持矩阵乘积不变，未能保持解码质量。这项 CPU 测试没有测量内核速度。"
    },
    {
      "id": "A07",
      "package": "dyadic_muon",
      "version": "0.3.0",
      "wheel_name": "dyadic_muon-0.3.0-py3-none-any.whl",
      "wheel_sha256": "960263e90741c3bcf6a56430bb7d9e149a3b53029eafab86b245efd2b65c6689",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/dyadic_muon-0.3.0-py3-none-any.whl",
      "public_api": [
        "DyadicMuon",
        "quantize",
        "BF16",
        "BF16AdamW",
        "E2M1",
        "E4M3",
        "E5M2",
        "FP16",
        "FP32ReferenceMuon",
        "RawBF16Muon",
        "RawFP8Muon",
        "SRBF16Muon",
        "SRFP8Muon",
        "mx_exponents",
        "packed_bytes",
        "polar",
        "separate"
      ],
      "purpose": "Compare low-precision matrix stores and polar repair.",
      "purpose_zh": "比较低精度矩阵存储方案与极修复效果。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A07_dyadic_muon_engine/dyadic_muon",
      "quickstart": "from dyadic_muon import DyadicMuon\nfrom importlib.metadata import version\n\nprint(version(\"dyadic_muon\"))  # 0.3.0",
      "short": "Muon storage audit",
      "short_zh": "Muon 存储审计",
      "abstract": "Separate the effects of quantizing momentum and weights when comparing polar updates in a simulator.",
      "abstract_zh": "在模拟器中比较极更新时，分别考察动量量化与权重量化的影响。",
      "paper_code": "A07",
      "paper_slug": "A07_dyadic_muon_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A07_dyadic_muon_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a07_dyadic_muon_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A07_dyadic_muon_engine/BENCHMARK_SHOWCASE.md",
      "tagline_en": "Simulate low-precision momentum and compare polar-update repairs before choosing an optimizer state format.",
      "use_cases_en": [
        "Compare a short polynomial schedule with rank checks.",
        "Track logical packed bytes separately from decoded state."
      ],
      "tagline_zh": "模拟低精度动量，比较极分解更新的修复方法，再选择优化器状态格式。",
      "use_cases_zh": [
        "比较短多项式方案与秩检查。",
        "分别记录打包后的逻辑字节数与解码状态大小。"
      ],
      "headline_metrics": [
        {
          "label_en": "Full on Alice",
          "label_zh": "Alice 上 Full",
          "value": "2.2478",
          "context_en": "Nats vs Cheap 2.2612",
          "context_zh": "纳特，对照 Cheap 2.2612"
        },
        {
          "label_en": "Full on Austen",
          "label_zh": "Austen 上 Full",
          "value": "2.2467",
          "context_en": "Nats vs Cheap 2.2390",
          "context_zh": "纳特，对照 Cheap 2.2390"
        },
        {
          "label_en": "BSR on Austen",
          "label_zh": "Austen 上 BSR",
          "value": "2.2085",
          "context_en": "Nats, lower than Full",
          "context_zh": "纳特，低于 Full"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Method",
          "Alice (nats) ↓",
          "Austen (nats) ↓"
        ],
        "columns_zh": [
          "方法",
          "Alice（纳特）↓",
          "Austen（纳特）↓"
        ],
        "rows": [
          [
            "FP32",
            "2.2442",
            "2.2176"
          ],
          [
            "BSR",
            "2.2448",
            "2.2085"
          ],
          [
            "Cheap",
            "2.2612",
            "2.2390"
          ],
          [
            "NoRank",
            "2.2522",
            "2.2486"
          ],
          [
            "Full",
            "2.2478",
            "2.2467"
          ]
        ]
      },
      "boundaries_en": "Full had lower mean loss than Cheap on Alice and higher mean loss on Austen. Both paired intervals include zero. BSR had lower loss than Full on Austen. The CPU simulation establishes neither a consistent advantage nor a hardware speedup.",
      "boundaries_zh": "Full 的平均损失在 Alice 上低于 Cheap，在 Austen 上高于 Cheap。两组配对区间均含零。Austen 上 BSR 的损失低于 Full。CPU 模拟未证实稳定优势或硬件提速。",
      "quickstart_py": "import torch\nfrom dyadic_muon import DyadicMuon\n\ntorch.manual_seed(7)\nw = torch.nn.Parameter(torch.eye(16))\nopt = DyadicMuon([w], fmt=\"BF16\")\nw.grad = torch.randn_like(w)\nopt.step()\nprint(opt.memory())",
      "verification_summary_en": "Held-out Alice / Austen · test checked against a07_certificate.json (tables.Alice / Austen). Archived release pytest: 65 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Held-out Alice / Austen · test 已与 a07_certificate.json（tables.Alice / Austen）核对。归档发布版 pytest 通过 65 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a07_dyadic_muon_bench.svg",
      "limit_en": "Full had higher loss than Cheap on Austen. Both paired intervals include zero.",
      "limit_zh": "Austen 上 Full 的损失高于 Cheap。两个配对区间均含零。",
      "tier": 2,
      "tier_en": "Research prototype",
      "tier_zh": "研究原型",
      "replaces_en": "Muon with full-precision momentum or a low-cost update (Cheap).",
      "replaces_zh": "使用全精度动量的 Muon，以及简化更新方案 Cheap。",
      "what_changed_en": "Simulate storing the running update in fewer bits. Compare a cheap correction with a fuller one that checks how many independent directions remain.",
      "what_changed_zh": "模拟用更少的位数保存累积更新，比较简化修正和会检查剩余独立方向数量的完整修正。",
      "tangible_gain_en": "On Alice, Full lowered prediction loss from 2.2612 to 2.2478 nats vs Cheap. On Austen it raised loss from 2.2390 to 2.2467.",
      "tangible_gain_zh": "与 Cheap 相比，Full 在 Alice 上把预测损失从 2.2612 降至 2.2478 纳特，在 Austen 上却从 2.2390 升至 2.2467 纳特。",
      "gap_en": "Full had lower mean loss than Cheap on Alice and higher mean loss on Austen. Both paired intervals include zero. BSR had lower loss than Full on Austen. The CPU simulation establishes neither a consistent advantage nor a hardware speedup.",
      "gap_zh": "Full 的平均损失在 Alice 上低于 Cheap，在 Austen 上高于 Cheap。两组配对区间均含零。Austen 上 BSR 的损失低于 Full。CPU 模拟未证实稳定优势或硬件提速。"
    },
    {
      "id": "A08",
      "package": "tt_shampoo",
      "version": "0.3.3",
      "wheel_name": "tt_shampoo-0.3.3-py3-none-any.whl",
      "wheel_sha256": "88b30145f6110315ed8dd7cf18f10d2caf2a54a3081a3a134e9a22c5590c2f9f",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/tt_shampoo-0.3.3-py3-none-any.whl",
      "public_api": [
        "TTShampoo",
        "diagnose",
        "Window",
        "apply",
        "factor_ratio",
        "inflation",
        "pack",
        "solve",
        "unpack"
      ],
      "purpose": "Precondition with tensor trains and diagnose curvature error.",
      "purpose_zh": "用张量列车做预条件处理，诊断曲率误差。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A08_tt_shampoo_engine/tt_shampoo",
      "quickstart": "from tt_shampoo import TTShampoo\nfrom importlib.metadata import version\n\nprint(version(\"tt_shampoo\"))  # 0.3.3",
      "short": "Tensor-train solves",
      "short_zh": "张量列车求解",
      "abstract": "Compare product and two-channel solves. Check the spectral diagnostic separately from the effect on loss.",
      "abstract_zh": "比较乘积求解与双通道求解。将谱诊断的准确性和损失变化分开考察。",
      "paper_code": "A08",
      "paper_slug": "A08_tt_shampoo_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A08_tt_shampoo_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a08_tt_shampoo_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A08_tt_shampoo_engine/BENCHMARK_SHOWCASE.md",
      "tagline_en": "Precondition a matrix update with tensor factors and check whether recent gradients recover useful curvature.",
      "use_cases_en": [
        "Benchmark a supplied metric against a rolling gradient estimate.",
        "Separate the effect of normalization from the source of curvature."
      ],
      "tagline_zh": "用张量因子预处理矩阵更新，并检查近期梯度能否恢复有用的曲率。",
      "use_cases_zh": [
        "对比给定度量和滚动梯度估计。",
        "区分归一化与曲率来源各自的影响。"
      ],
      "headline_metrics": [
        {
          "label_en": "Known hits",
          "label_zh": "给定因子命中",
          "value": "30/40",
          "context_en": "Raw step, supplied factors",
          "context_zh": "原始步，给定因子"
        },
        {
          "label_en": "Fit hits",
          "label_zh": "拟合因子命中",
          "value": "0/40",
          "context_en": "Raw step, estimated factors",
          "context_zh": "原始步，估计因子"
        },
        {
          "label_en": "FitRMS final ratio",
          "label_zh": "FitRMS 终值比",
          "value": "0.112",
          "context_en": "Terminal grid vs Fit 0.555",
          "context_zh": "终值选参，对照 Fit 0.555"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Method",
          "Hits / 40 ↑",
          "Mean final ratio ↓"
        ],
        "columns_zh": [
          "方法",
          "命中数 / 40 ↑",
          "平均终值比 ↓"
        ],
        "rows": [
          [
            "Known",
            "30",
            "0.000101"
          ],
          [
            "KnownRMS",
            "30",
            "0.000163"
          ],
          [
            "Fit",
            "0",
            "0.555"
          ],
          [
            "FitRMS",
            "0",
            "0.112"
          ]
        ]
      },
      "boundaries_en": "Use supplied factors as a diagnostic reference only. Neither fitted arm shown reaches the target. These controlled quadratics do not establish an advantage in neural network training.",
      "boundaries_zh": "给定因子只用于诊断参照。图中两种拟合方案均未达到目标。这组受控二次问题不能证明神经网络训练受益。",
      "quickstart_py": "import torch\nfrom tt_shampoo import TTShampoo\n\ntorch.manual_seed(7)\nw = torch.nn.Parameter(torch.eye(8))\nopt = TTShampoo([w], bond=2, window=4, refresh=4)\nfor _ in range(8):\n    w.grad = torch.randn_like(w)\n    opt.step()\nprint(w.detach().norm().item())",
      "verification_summary_en": "Terminal selection · matched grid checked against certificate.json (tables.sensitivity). Archived release pytest: 95 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Terminal selection · matched grid 已与 certificate.json（tables.sensitivity）核对。归档发布版 pytest 通过 95 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a08_tt_shampoo_bench.svg",
      "limit_en": "Neither fitted method hits the target on these controlled quadratics.",
      "limit_zh": "在受控二次问题中，两种拟合方案均未达到目标。",
      "tier": 3,
      "tier_en": "Diagnostic tool",
      "tier_zh": "诊断工具",
      "replaces_en": "Shampoo, an optimizer that rescales updates using past gradients.",
      "replaces_zh": "用历史梯度调整更新幅度的 Shampoo 优化器。",
      "what_changed_en": "Break the scaling calculation into smaller factors. Compare factors estimated from recent gradients with factors supplied from the known test problem.",
      "what_changed_zh": "把缩放计算拆成多个小因子，对比从近期梯度估出的因子和由测试问题直接给出的因子。",
      "tangible_gain_en": "With supplied factors the solver reached the target in 30 of 40 trials. With fitted factors it reached it in 0 of 40, even after rescaling the step.",
      "tangible_gain_zh": "给定因子时，40 次试验有 30 次达标；自行拟合时为 0 次，即使调整步长也没有达标。",
      "gap_en": "The fitted method did not recover the factors supplied to the reference solver. The test does not show an improvement in neural network training.",
      "gap_zh": "拟合方法未能还原直接提供给参考求解器的因子。测试未显示神经网络训练有改进。"
    },
    {
      "id": "A09",
      "package": "ultrametric_router",
      "version": "0.4.0",
      "wheel_name": "ultrametric_router-0.4.0-py3-none-any.whl",
      "wheel_sha256": "f89fadba1d034a74443b794e4f98849918ced4fe0f5536eb3162f54518c7bfe1",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/ultrametric_router-0.4.0-py3-none-any.whl",
      "public_api": [
        "UltrametricMoERouter",
        "UltrametricPrefixAttention",
        "StratifiedAttention",
        "guarded_gain"
      ],
      "purpose": "Budget prefix reads and balance hierarchical expert routing.",
      "purpose_zh": "控制前缀读取预算，调节分层专家路由的负载均衡。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A09_ultrametric_router_engine/ultrametric_router",
      "quickstart": "from ultrametric_router import UltrametricMoERouter\nfrom importlib.metadata import version\n\nprint(version(\"ultrametric_router\"))  # 0.4.0",
      "short": "Hierarchical routing",
      "short_zh": "分层路由",
      "abstract": "Compare prefix attention with fixed cuts and test whether soft load control improves hard expert assignments.",
      "abstract_zh": "将前缀注意力与固定切割比较，检验软负载控制能否改善专家硬分配。",
      "paper_code": "A09",
      "paper_slug": "A09_ultrametric_router_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A09_ultrametric_router_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a09_ultrametric_router_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A09_ultrametric_router_engine/BENCHMARK_SHOWCASE.md",
      "tagline_en": "Limit prefix reads in attention and measure how evenly a router assigns tokens to experts.",
      "use_cases_en": [
        "Compare a fixed prefix cut with a per-query cut.",
        "Measure whether extra feedback steps reduce expert imbalance."
      ],
      "tagline_zh": "限制注意力前缀读取量，测量路由器向专家分派词元的均衡度。",
      "use_cases_zh": [
        "比较固定切分和逐查询切分。",
        "检验额外反馈步骤能否缓解专家负载不均。"
      ],
      "headline_metrics": [
        {
          "label_en": "Fixed MSE",
          "label_zh": "固定切分误差",
          "value": "0.00419",
          "context_en": "Study A, 64 reads",
          "context_zh": "研究 A，读取 64 行"
        },
        {
          "label_en": "Query MSE",
          "label_zh": "逐查询误差",
          "value": "0.00515",
          "context_en": "Same layer and budget",
          "context_zh": "相同层和预算"
        },
        {
          "label_en": "MoE load ΔCV",
          "label_zh": "MoE 负载 ΔCV",
          "value": "+0.07688",
          "context_en": "Three minus one step",
          "context_zh": "三步减一步"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Study",
          "Policy or contrast",
          "Metric ↓",
          "Estimate",
          "95% CI"
        ],
        "columns_zh": [
          "研究",
          "方案或对照",
          "指标 ↓",
          "估计值",
          "95% 区间"
        ],
        "rows": [
          [
            "A",
            "Fixed · 固定",
            "MSE",
            "0.00419",
            "—"
          ],
          [
            "A",
            "Trace · 轨迹",
            "MSE",
            "0.00485",
            "—"
          ],
          [
            "A",
            "Query · 逐查询",
            "MSE",
            "0.00515",
            "—"
          ],
          [
            "B",
            "One − flat",
            "ΔCV",
            "+0.00654",
            "[-0.01051, 0.02359]"
          ],
          [
            "B",
            "Three − flat",
            "ΔCV",
            "+0.08343",
            "[0.06171, 0.10514]"
          ],
          [
            "B",
            "Three − one",
            "ΔCV",
            "+0.07688",
            "[0.05104, 0.10273]"
          ]
        ]
      },
      "boundaries_en": "Offline only. CPU savings did not cover the cost of sparse routing. In Study B, three MoE feedback steps increased the coefficient of variation of load by +0.07688 vs one step (95% paired interval 0.05104 to 0.10273).",
      "boundaries_zh": "仅限离线比较。稀疏路由节省的 CPU 时间不足以抵消开销。研究 B 中，MoE 反馈从一步增至三步，负载变异系数变化为 +0.07688（95% 配对区间 0.05104 至 0.10273）。",
      "quickstart_py": "import torch\nfrom ultrametric_router import UltrametricMoERouter\n\ntorch.manual_seed(7)\nrouter = UltrametricMoERouter(dim=16, num_experts=8, top_k=2)\nids, weights = router(torch.randn(32, 16))\nprint(torch.bincount(ids.flatten(), minlength=8))",
      "verification_summary_en": "Study A quality / B intervals checked against a09_certificate.json (results.decision.A / B). Archived release pytest: 77 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Study A quality / B intervals 已与 a09_certificate.json（results.decision.A / B）核对。归档发布版 pytest 通过 77 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a09_ultrametric_router_bench.svg",
      "limit_en": "The sparse methods did not offset their CPU cost. Three feedback steps increased load imbalance.",
      "limit_zh": "稀疏方法未能抵消额外 CPU 开销。三步反馈使负载更不均衡。",
      "tier": 3,
      "tier_en": "Diagnostic tool",
      "tier_zh": "诊断工具",
      "replaces_en": "Fixed-budget attention and flat mixture-of-experts routing.",
      "replaces_zh": "固定读取预算的注意力和扁平混合专家路由（MoE）。",
      "what_changed_en": "Let each query choose which earlier tokens to read. Separately, feed expert loads back into a tree router to try to distribute work more evenly.",
      "what_changed_zh": "让每次查询自行选择要读的历史词元。另在树形路由中反馈各专家的负载，检验能否分配得更均匀。",
      "tangible_gain_en": "At 64 reads the fixed rule had lower mean squared error than per-query selection (0.00419 vs 0.00515). Three feedback steps increased load variation by 0.07688 vs one.",
      "tangible_gain_zh": "同样读取 64 次，固定规则的均方误差低于逐查询选择（0.00419 对 0.00515）。反馈从一步增至三步，负载变异系数反而增加 0.07688。",
      "gap_en": "The sparse paths did not justify their CPU cost, and extra feedback made the imbalance worse.",
      "gap_zh": "减少读取未抵消额外 CPU 开销，增加反馈还加剧了负载不均。"
    },
    {
      "id": "A10",
      "package": "arb_tensor_engine",
      "version": "0.3.0",
      "wheel_name": "arb_tensor_engine-0.3.0-py3-none-any.whl",
      "wheel_sha256": "79b2fd3bdf1384317f6dc37556c241c6a83f31a14adbd6c75925b1a50bd91203",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/arb_tensor_engine-0.3.0-py3-none-any.whl",
      "public_api": [
        "Book",
        "solve",
        "Clock",
        "Leg",
        "menu",
        "minimax",
        "optimal_size",
        "placed"
      ],
      "purpose": "Replay finite-state hedge placement and partial fills offline.",
      "purpose_zh": "离线回放有限状态下的对冲下单和部分成交。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/atg_applied/A10_arb_tensor_engine/arb_tensor_engine",
      "quickstart": "from arb_tensor_engine import Book\nfrom importlib.metadata import version\n\nprint(version(\"arb_tensor_engine\"))  # 0.3.0",
      "short": "Order book replay",
      "short_zh": "订单簿回放",
      "abstract": "Distinguish a hedge with reserved prices from a simulated order whose legs may only partially fill.",
      "abstract_zh": "区分预留报价下的对冲与各条腿可能只部分成交的模拟订单。",
      "paper_code": "A10",
      "paper_slug": "A10_arb_tensor_engine",
      "chart_repo_path": "mathematical-monographs/atg_applied/A10_arb_tensor_engine/docs/benchmark_chart.svg",
      "chart_site_filename": "a10_arb_tensor_engine_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/atg_applied/A10_arb_tensor_engine/README.md",
      "tagline_en": "Replay partial fills and unmatched hedge legs in a finite-state, offline order book.",
      "use_cases_en": [
        "Test how disappearing depth changes a multi-leg fill.",
        "Stress a reserve rule under delayed liquidation."
      ],
      "tagline_zh": "在离线有限状态订单簿中回放部分成交和未配对的对冲腿。",
      "use_cases_zh": [
        "检查盘口深度消失对多腿成交的影响。",
        "在延迟平仓条件下对准备金规则进行压力测试。"
      ],
      "headline_metrics": [
        {
          "label_en": "Empirical cash",
          "label_zh": "经验规则现金",
          "value": "22.59440",
          "context_en": "Original vs joint 22.19585",
          "context_zh": "原始情景，对照联合 22.19585"
        },
        {
          "label_en": "Joint stress cash",
          "label_zh": "联合压力现金",
          "value": "-11.654",
          "context_en": "Capped burst, delayed exit",
          "context_zh": "突发封顶，延迟退出"
        },
        {
          "label_en": "Empirical stress cash",
          "label_zh": "经验压力现金",
          "value": "-7.385",
          "context_en": "Capped burst, delayed exit",
          "context_zh": "突发封顶，延迟退出"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Scenario",
          "Joint cash ↑",
          "Empirical cash ↑"
        ],
        "columns_zh": [
          "情景",
          "联合现金 ↑",
          "经验现金 ↑"
        ],
        "rows": [
          [
            "Base · 基础",
            "22.19585",
            "22.59440"
          ],
          [
            "Instant · 即时",
            "29.93835",
            "28.89185"
          ],
          [
            "Capped burst · 突发封顶",
            "-11.654",
            "-7.385"
          ]
        ]
      },
      "boundaries_en": "Use only for synthetic scenario analysis. Instant delivery reverses the original ranking; under capped delayed exits both rules lose money. There is no live exchange adapter and these totals are not market returns.",
      "boundaries_zh": "仅适用于合成情景分析。即时交割逆转原排序；延迟退出且剩余损失封顶时，两种规则都亏损。没有实盘交易所适配器，现金合计不代表市场收益。",
      "quickstart_py": "from arb_tensor_engine import Book\n\nbook = Book(bids=[(99, 4)], asks=[(101, 2), (102, 3)])\nfill = book.hit(1, 4, limit=101)\nprint(fill.quantity, fill.cash, book.levels(1))",
      "verification_summary_en": "Original suffix / capped burst checked against a10_certificate.json (results.scenarios). Archived release pytest: 94 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Original suffix / capped burst 已与 a10_certificate.json（results.scenarios）核对。归档发布版 pytest 通过 94 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a10_arb_tensor_engine_bench.svg",
      "limit_en": "Synthetic scenarios only. Both rules lose money with capped, delayed exits.",
      "limit_zh": "仅限合成情景。延迟退出且剩余损失封顶时，两种规则均亏损。",
      "tier": 3,
      "tier_en": "Diagnostic tool",
      "tier_zh": "诊断工具",
      "replaces_en": "Order-book backtests that assume every leg of a hedge fills immediately.",
      "replaces_zh": "假定对冲各笔订单都能立即成交的订单簿回测。",
      "what_changed_en": "Replay partial fills and delayed exits. Compare a joint reserve rule with one based on observed fills when one side remains open.",
      "what_changed_zh": "回放部分成交和延迟退出，检查单边未成交时，联合预留规则和按经验预留的规则各剩多少现金。",
      "tangible_gain_en": "In the base simulation, final cash was 22.19585 for the joint rule and 22.59440 for the empirical rule. Capped, delayed exits pushed both below zero (−11.654 and −7.385).",
      "tangible_gain_zh": "基础模拟中，联合规则和经验规则的期末现金分别为 22.19585 和 22.59440；限量且延迟退出时，两者均转负（−11.654 和 −7.385）。",
      "gap_en": "These are synthetic cash balances, not market returns; the engine has no live exchange connection.",
      "gap_zh": "这里只报告模拟现金余额，不代表市场收益，也没有接入实盘交易所。"
    },
    {
      "id": "N02",
      "package": "geo_minimax_opt",
      "version": "0.2.14",
      "wheel_name": "geo_minimax_opt-0.2.14-py3-none-any.whl",
      "wheel_sha256": "8b4e2bb76e9f98e24fa13637d83d925dfb0657d465c38cb8970b9a7a90206b97",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/geo_minimax_opt-0.2.14-py3-none-any.whl",
      "public_api": [
        "EuclideanGD",
        "AdamWRef",
        "PolarMuon",
        "BWPrecondGD",
        "LowPrecisionAdapter",
        "polar",
        "effective_rank",
        "condition_number",
        "audit",
        "stall_threshold"
      ],
      "purpose": "Check binary64 updates on CPU, test for descent using the spectrum and find when directed rounding stops a write from changing the value.",
      "purpose_zh": "在 CPU 上核对双精度更新，用谱信息判断目标值能否下降，找出定向舍入使写回值不变的阈值。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N02_noneuclidean_minimax/geo_minimax_opt",
      "quickstart": "from geo_minimax_opt import PolarMuon\nfrom importlib.metadata import version\n\nprint(version(\"geo_minimax_opt\"))  # 0.2.14",
      "short": "Gradient updates and rounding",
      "short_zh": "梯度更新与舍入",
      "abstract": "Compare FP32 and BF16 writes for AdamW, PolarMuon and SGD-M. The table also lists BW-stream and BW-frozen for FP32. The CPU description also lists Euclidean GD and can replay a short sequence using exact fractions.",
      "abstract_zh": "比较 AdamW、PolarMuon 和 SGD-M 在 FP32 与 BF16 写回下的表现。表中另列 BW-stream 和 BW-frozen 的 FP32 结果。CPU 参考说明还列有 Euclidean GD，并支持用精确分数重算一小段更新。",
      "paper_code": "N02",
      "paper_slug": "N02_noneuclidean_minimax",
      "chart_repo_path": "mathematical-monographs/nonconvex_d7/N02_noneuclidean_minimax/benchmarks/geo_opt_chart.svg",
      "chart_site_filename": "n02_geo_minimax_opt_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N02_noneuclidean_minimax/README.md",
      "tagline_en": "Check whether a CPU update stalls because of the norm, the fixed step size or FP32/BF16 rounding.",
      "tagline_zh": "在 CPU 上检查更新停滞是否与范数、固定步长或 FP32/BF16 舍入有关。",
      "use_cases_en": [
        "Measure effective rank and find the update size at which directed rounding leaves the stored value unchanged.",
        "Compare the five reference methods and inspect the available FP32 and BF16 results separately."
      ],
      "use_cases_zh": [
        "测量有效秩，找出定向舍入使写回值不变的更新幅度。",
        "比较五种参考方法，分别查看已有的 FP32 和 BF16 结果。"
      ],
      "headline_metrics": [
        {
          "label_en": "AdamW Held-out NLL (FP32)",
          "label_zh": "AdamW 留出集负对数似然（FP32）",
          "value": "2.5315",
          "context_en": "Mean over 3 seeds after 120 updates",
          "context_zh": "120 步后取 3 个随机种子的均值"
        },
        {
          "label_en": "PolarMuon Held-out NLL (FP32)",
          "label_zh": "PolarMuon 留出集负对数似然（FP32）",
          "value": "2.5748",
          "context_en": "NS6+EMA vs SGD-M 2.6695",
          "context_zh": "NS6+EMA，对照 SGD-M 2.6695"
        },
        {
          "label_en": "Schatten Embedding",
          "label_zh": "Schatten 嵌入常数",
          "value": "≥ 1/3",
          "context_en": "Sharpened from 1/49",
          "context_zh": "从 1/49 提升至至少 1/3"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Write",
          "Method",
          "Held-out NLL ↓",
          "SD",
          "Update ms ↓"
        ],
        "columns_zh": [
          "写回格式",
          "方案",
          "留出集 NLL ↓",
          "标准差",
          "更新耗时 ms ↓"
        ],
        "rows": [
          [
            "FP32",
            "AdamW",
            "2.5315",
            "0.0162",
            "2.154"
          ],
          [
            "FP32",
            "PolarMuon (NS6+EMA)",
            "2.5748",
            "0.0139",
            "5.763"
          ],
          [
            "FP32",
            "SGD-M",
            "2.6695",
            "0.0091",
            "1.589"
          ],
          [
            "FP32",
            "BW-frozen",
            "2.7083",
            "0.0075",
            "2.391"
          ],
          [
            "FP32",
            "BW-stream",
            "2.7225",
            "0.0054",
            "4.387"
          ],
          [
            "BF16",
            "AdamW",
            "2.5312",
            "0.0170",
            "2.666"
          ],
          [
            "BF16",
            "PolarMuon (NS6+EMA)",
            "2.5777",
            "0.0145",
            "5.200"
          ],
          [
            "BF16",
            "SGD-M",
            "2.6869",
            "0.0102",
            "1.426"
          ]
        ]
      },
      "boundaries_en": "CPU binary64 reference, no GPU or Torch required. At 120 updates on WikiText-2 bytes, AdamW had lower held-out NLL than PolarMuon and both reported BW variants.",
      "boundaries_zh": "CPU 双精度参考实现，无需 GPU 或 Torch。在 WikiText-2 字节模型上训练 120 步后，AdamW 的留出集 NLL 低于 PolarMuon 和表中两种 BW 方法。",
      "quickstart_py": "import numpy as np\nfrom geo_minimax_opt import PolarMuon, audit\n\nw = np.eye(4)\nopt = PolarMuon(lr=0.05)\nprint(audit(w))",
      "verification_summary_en": "WikiText-2 byte results (120 updates, 3 paired seeds) were checked against paper/lm.tex. Archived pytest: 813/813 passed. Blind Codex reviews: 3/3 passed (10.0/10.0/10.0).",
      "verification_summary_zh": "WikiText-2 字节模型结果（120 步，3 个配对随机种子）已与 paper/lm.tex 核对。归档 pytest 通过 813/813 项，Codex 盲审通过 3/3 次（10.0/10.0/10.0）。",
      "chart_site_path": "assets/charts/n02_geo_minimax_opt_bench.svg",
      "limit_en": "CPU binary64 reference, no GPU or Torch required. At 120 updates on WikiText-2 bytes, AdamW had lower held-out NLL than PolarMuon and both reported BW variants.",
      "limit_zh": "CPU 双精度参考实现，无需 GPU 或 Torch。在 WikiText-2 字节模型上训练 120 步后，AdamW 的留出集 NLL 低于 PolarMuon 和表中两种 BW 方法。",
      "tier": 2,
      "tier_en": "Research prototype",
      "tier_zh": "研究原型",
      "replaces_en": "Euclidean GD, AdamW, PolarMuon and streaming/frozen BW with FP32 and BF16 writes. The displayed baseline row is labeled SGD-M.",
      "replaces_zh": "比较 FP32 和 BF16 写回下的 Euclidean GD、AdamW、PolarMuon 和流式或固定 BW。表中基线行标为 SGD-M。",
      "what_changed_en": "Check each binary64 update before accepting it. Recompute a short sequence with exact fractions and use spectral information to check for descent.",
      "what_changed_zh": "每次双精度更新先检查再接受。可用精确分数重算一段更新，并根据谱信息检查目标值是否下降。",
      "tangible_gain_en": "The rectangular Schatten embedding factor is ≥ 1/3. The tool distinguishes BF16 rounding stalls from effects of the update rule. Tests passed: 813/813.",
      "tangible_gain_zh": "矩形 Schatten 嵌入常数 ≥ 1/3。工具可区分 BF16 舍入造成的停滞和更新规则的影响。测试通过 813/813 项。",
      "gap_en": "CPU byte model, 120 steps, FP32 writes: held-out NLL was 2.5315 for AdamW, 2.5748 for PolarMuon and 2.7225 for BW-stream.",
      "gap_zh": "CPU 字节模型训练 120 步，FP32 写回时，AdamW、PolarMuon 和 BW-stream 的留出集 NLL 分别为 2.5315、2.5748 和 2.7225。"
    },
    {
      "id": "N03",
      "package": "varstep_geo_opt",
      "version": "0.2.17",
      "wheel_name": "varstep_geo_opt-0.2.17-py3-none-any.whl",
      "wheel_sha256": "3773891f938ba0f80a312f46599bb3ba225ff4672e623eab68e9d1f84dbf9a9f",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/varstep_geo_opt-0.2.17-py3-none-any.whl",
      "public_api": [
        "IdentityMetric",
        "KroneckerMetric",
        "DampedPolarMetric",
        "polar",
        "EuclideanGD",
        "HeJiangGD",
        "NACCGD",
        "PolarMuon",
        "NaivePolarVarStep",
        "EpochSpectralHJ",
        "EpochSpectralNACC",
        "Result",
        "he_jiang",
        "nacc",
        "inspect_table"
      ],
      "purpose": "Reuse a spectral metric within each epoch for variable-step matrix optimization. The conditional bound is O(ε⁻⁷/⁴) without a log factor.",
      "purpose_zh": "变步长矩阵优化在每个周期内复用同一谱度量。满足条件时，复杂度界为 O(ε⁻⁷/⁴)，不含对数因子。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N03_varstep_polar_muon/varstep_geo_opt",
      "quickstart": "from varstep_geo_opt import EpochSpectralHJ\nfrom importlib.metadata import version\n\nprint(version(\"varstep_geo_opt\"))  # 0.2.17",
      "short": "One spectral metric per epoch",
      "short_zh": "每个周期用一个谱度量",
      "abstract": "He–Jiang and NACC reuse a polar factorization within each epoch. This reduces SVD calls. Under the stated assumptions the He–Jiang gradient bound remains O(ε⁻⁷/⁴) without a log factor.",
      "abstract_zh": "He–Jiang 和 NACC 在周期内复用一次极分解，减少 SVD 调用。满足所列条件时，He–Jiang 的梯度计算次数界仍为 O(ε⁻⁷/⁴)，不含对数因子。",
      "paper_code": "N03",
      "paper_slug": "N03_varstep_polar_muon",
      "chart_repo_path": "mathematical-monographs/nonconvex_d7/N03_varstep_polar_muon/benchmarks/varstep_chart.svg",
      "chart_site_filename": "n03_varstep_geo_opt_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N03_varstep_polar_muon/README.md",
      "tagline_en": "Compare PolarMuon, which recomputes the polar factor each step, with He–Jiang and NACC, which use one SVD per epoch.",
      "tagline_zh": "PolarMuon 每步重算极因子，He–Jiang 和 NACC 每个周期做一次 SVD。比较三者的结果。",
      "use_cases_en": [
        "Count SVD calls when steps in an epoch share a factorization.",
        "Inspect exact He–Jiang and NACC step tables via CLI."
      ],
      "use_cases_zh": [
        "统计同一周期内复用分解后调用 SVD 的次数。",
        "通过命令行检查精确 He–Jiang 与 NACC 步长表。"
      ],
      "headline_metrics": [
        {
          "label_en": "Factorization SVDs",
          "label_zh": "矩阵分解平均 SVD",
          "value": "16.2",
          "context_en": "PolarMuon: 80.0 SVDs, about 5× as many",
          "context_zh": "PolarMuon 为 80.0 次，本方法约为其 1/5"
        },
        {
          "label_en": "Rosenbrock SVDs",
          "label_zh": "Rosenbrock 平均 SVD",
          "value": "16.1",
          "context_en": "vs PolarMuon 80.0",
          "context_zh": "对照 PolarMuon 80.0"
        },
        {
          "label_en": "CPU Regression Suite",
          "label_zh": "CPU 回归测试",
          "value": "4,565/4,565",
          "context_en": "258/258 evaluation results matched",
          "context_zh": "258/258 项评测结果一致"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Method",
          "Factor Ratio ↓",
          "Factor SVD ↓",
          "Rosen Ratio ↓",
          "Rosen SVD ↓"
        ],
        "columns_zh": [
          "方法",
          "分解残差比 ↓",
          "分解 SVD ↓",
          "Rosen 残差比 ↓",
          "Rosen SVD ↓"
        ],
        "rows": [
          [
            "GD",
            "0.0077",
            "0.0",
            "0.0214",
            "0.0"
          ],
          [
            "PolarMuon",
            "0.0053",
            "80.0",
            "0.0127",
            "80.0"
          ],
          [
            "Raw polar",
            "0.0018",
            "80.0",
            "0.0072",
            "80.0"
          ],
          [
            "Frozen HJ rel.",
            "0.0050",
            "16.2",
            "0.0145",
            "16.1"
          ],
          [
            "Frozen NACC",
            "0.0038",
            "42.1",
            "0.0183",
            "49.3"
          ]
        ]
      },
      "boundaries_en": "NumPy CPU tests showed no consistent time or generalization benefit. Full-batch digits accuracy was 0.943 vs 0.960 for PolarMuon. The optional CLI checks data structure and counts only. Use code/replay_c.py to replay all steps.",
      "boundaries_zh": "NumPy CPU 测试未显示稳定的耗时或泛化优势。手写数字全批准确率为 0.943，PolarMuon 为 0.960。可选命令行工具只检查数据结构和数量，完整回放请用 code/replay_c.py。",
      "quickstart_py": "import numpy as np\nfrom varstep_geo_opt import EpochSpectralHJ\n\nx0 = np.full((2, 3), 0.4)\nout = EpochSpectralHJ(L=6, rho=6, eps=1e-6).minimize(lambda x: x - 2*np.sin(x), x0, budget=200)\nprint(out.status, out.evaluations, out.solves)",
      "verification_summary_en": "verify_theory_c.py checked 3,182 trials. pytest: 4,565/4,565 passed. Evaluations: 258/258 matched (8,249 SVDs). For v0.2.17, 5 consecutive rounds of 3 blind Codex reviews reported 0 Critical and 0 Major issues in the reviewed core.",
      "verification_summary_zh": "verify_theory_c.py 核对了 3,182 次试验。pytest 通过 4,565/4,565 项，评测结果一致 258/258 项（8,249 次 SVD）。v0.2.17 连续 5 轮、每轮 3 次 Codex 盲审，受审核心部分报告严重问题 0 项、重大问题 0 项。",
      "chart_site_path": "assets/charts/n03_varstep_geo_opt_bench.svg",
      "limit_en": "Fewer SVDs did not consistently reduce CPU time or improve generalization over PolarMuon.",
      "limit_zh": "与 PolarMuon 相比，减少 SVD 次数没有稳定缩短 CPU 用时或改善泛化。",
      "tier": 2,
      "tier_en": "Research prototype",
      "tier_zh": "研究原型",
      "replaces_en": "Compare PolarMuon, which recomputes the polar factor each step, with He–Jiang and NACC, which use one SVD per epoch.",
      "replaces_zh": "PolarMuon 每步重算极因子，He–Jiang 和 NACC 每个周期做一次 SVD。比较三者的结果。",
      "what_changed_en": "Keep the damped polar metric fixed within an epoch. Carry the remaining budget forward and check noise before proceeding.",
      "what_changed_zh": "周期内固定阻尼极度量，把剩余预算留到下一周期，并在继续计算前检查噪声。",
      "tangible_gain_en": "Frozen HJ rel. used 16.2 SVDs on average for factorization vs 80.0 for PolarMuon (median residual ratio 0.0050 vs 0.0053). On Rosenbrock it used 16.1, but the residual ratio was higher (0.0145 vs 0.0127). The conditional bound remains O(ε⁻⁷/⁴).",
      "tangible_gain_zh": "矩阵分解任务中，Frozen HJ rel. 平均做 16.2 次 SVD，PolarMuon 为 80.0 次（残差比中位数 0.0050 对 0.0053）。Rosenbrock 上前者做 16.1 次，但残差比较高（0.0145 对 0.0127）。满足条件时，复杂度界仍为 O(ε⁻⁷/⁴)。",
      "gap_en": "On small dense matrices this is a CPU reference. On digits, PolarMuon took less time and had higher accuracy (0.960 vs 0.943).",
      "gap_zh": "这是面向小型稠密矩阵的 CPU 参考实现。手写数字分类中，PolarMuon 耗时更短，准确率更高（0.960 对 0.943）。"
    },
    {
      "id": "N04",
      "package": "lattice_opt",
      "version": "0.2.9",
      "wheel_name": "lattice_opt-0.2.9-py3-none-any.whl",
      "wheel_sha256": "7963a444f805cd59da21a0f590ec952dde78e722a79b4230184a1dd6e05e514a",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/lattice_opt-0.2.9-py3-none-any.whl",
      "public_api": [
        "BF16",
        "FP8_E4M3FN",
        "MXFP4",
        "NVFP4",
        "quantize",
        "encode",
        "decode",
        "hadamard",
        "crest_factor",
        "spacing",
        "stall_threshold",
        "LatticeSGD",
        "LatticeAdamW",
        "LatticePolarMuon",
        "polar"
      ],
      "purpose": "Simulate block floating-point updates. Identify updates lost to rounding and blocks changed by a scale switch. Test error feedback and Walsh rotation.",
      "purpose_zh": "模拟分块浮点更新，找出被舍为零的更新和因缩放值切换而变化的块，测试误差反馈与 Walsh 旋转。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N04_lattice_lowbit_opt/lattice_opt",
      "quickstart": "from lattice_opt import LatticeSGD\nfrom importlib.metadata import version\n\nprint(version(\"lattice_opt\"))  # 0.2.9",
      "short": "Low-bit lattice optimizers",
      "short_zh": "低比特格点优化器",
      "abstract": "Simulate BF16, FP8 E4M3FN, MXFP4, and local NVFP4 weight grids with RTN, stochastic rounding, error feedback, Walsh rotation, and polar updates.",
      "abstract_zh": "模拟 BF16、FP8 E4M3FN、MXFP4 与局部 NVFP4 权重格点上的就近舍入、随机舍入、误差反馈、Walsh 旋转与极更新。",
      "paper_code": "N04",
      "paper_slug": "N04_lattice_lowbit_opt",
      "chart_repo_path": "mathematical-monographs/nonconvex_d7/N04_lattice_lowbit_opt/benchmarks/lattice_opt_chart.svg",
      "chart_site_filename": "n04_lattice_opt_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N04_lattice_lowbit_opt/README.md",
      "tagline_en": "Use the CPU command line to find when MXFP4/NVFP4 updates stop changing weights or change a whole block. Test error feedback.",
      "tagline_zh": "用 CPU 命令行工具检查 MXFP4/NVFP4 更新何时不再改变权重、何时使整块变化，并测试误差反馈。",
      "use_cases_en": [
        "Use the CPU command line to find when MXFP4/NVFP4 updates stop changing weights or change a whole block. Test error feedback.",
        "Compare RTN, SR, EF32/EF16, Walsh rotation, and Polar updates."
      ],
      "use_cases_zh": [
        "用 CPU 命令行工具检查 MXFP4/NVFP4 更新何时不再改变权重、何时使整块变化，并测试误差反馈。",
        "对比 RTN、随机舍入、误差反馈、Walsh 旋转与极更新。"
      ],
      "headline_metrics": [
        {
          "label_en": "NVFP4: RTN vs EF32",
          "label_zh": "NVFP4：RTN 与 EF32",
          "value": "352.6 → 2.426",
          "context_en": "WikiText-2 byte NLL (PPL 11.32)",
          "context_zh": "WikiText-2 字节 NLL（PPL 11.32）"
        },
        {
          "label_en": "MXFP4 RTN → R-EF",
          "label_zh": "MXFP4 旋转误差反馈",
          "value": "2.550 → 2.430",
          "context_en": "WikiText-2 byte NLL (PPL 11.36)",
          "context_zh": "WikiText-2 字节 NLL（PPL 11.36）"
        },
        {
          "label_en": "CPU Regression Suite",
          "label_zh": "CPU 回归测试",
          "value": "1,479/1,479",
          "context_en": "Codex reviews: 3/3 passed",
          "context_zh": "Codex 审阅通过 3/3 次"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Grid",
          "Method",
          "Test NLL ↓",
          "Test PPL ↓",
          "State B/param"
        ],
        "columns_zh": [
          "格点",
          "方法",
          "测试 NLL ↓",
          "测试 PPL ↓",
          "状态字节/参数"
        ],
        "rows": [
          [
            "FP32",
            "Polar (ref)",
            "2.390",
            "10.92",
            "4"
          ],
          [
            "FP32",
            "AdamW (ref)",
            "2.424",
            "11.29",
            "8"
          ],
          [
            "MXFP4",
            "RTN",
            "2.550",
            "12.80",
            "8"
          ],
          [
            "MXFP4",
            "R-EF (Walsh + EF)",
            "2.430",
            "11.36",
            "12"
          ],
          [
            "MXFP4",
            "P-H-EF (Polar)",
            "2.435",
            "11.42",
            "8"
          ],
          [
            "NVFP4",
            "RTN",
            "352.6",
            "diverged",
            "8"
          ],
          [
            "NVFP4",
            "SR",
            "2.984",
            "19.82",
            "8"
          ],
          [
            "NVFP4",
            "EF32",
            "2.426",
            "11.32",
            "12"
          ]
        ]
      },
      "boundaries_en": "CPU simulation of local 480-max NVFP4, not a vendor kernel. Error feedback stores residuals. The reported memory figure is 10–12 B/param. Both 4-bit polar variants had higher NLL than FP32 Polar (2.390).",
      "boundaries_zh": "CPU 模拟的是局部 480-max NVFP4，未使用厂商内核。误差反馈需要保存残差，报告的内存数值为每参数 10–12 字节。两种 4 位极分解方案的 NLL 都高于 FP32 Polar（2.390）。",
      "quickstart_py": "import numpy as np\nfrom lattice_opt import LatticeSGD\n\nw = np.r_[6., np.zeros(31)]\nopt = LatticeSGD([w], lr=0.125, fmt=\"mxfp4\", mode=\"ef\")\nfor _ in range(3):\n    opt.step([-np.eye(32)[1]])\nprint(w[1])  # 0.5",
      "verification_summary_en": "verify_theory_d.py checked WikiText-2 byte tests (3 seeds) and two matrix tasks. Archived pytest: 1,479/1,479 passed. Blind Codex reviews: 3/3 passed (9.3/9.2/9.3).",
      "verification_summary_zh": "verify_theory_d.py 核对了 WikiText-2 字节模型测试（3 个随机种子）和两项矩阵任务。归档 pytest 通过 1,479/1,479 项。Codex 盲审通过 3/3 次（9.3/9.2/9.3）。",
      "chart_site_path": "assets/charts/n04_lattice_opt_bench.svg",
      "limit_en": "CPU simulation only, with no hardware 4-bit kernel. Error feedback uses more memory. Both 4-bit polar variants had higher PPL than FP32 Polar (10.92).",
      "limit_zh": "仅做 CPU 模拟，未使用硬件 4 位内核。误差反馈占用额外内存。两种 4 位极分解方案的 PPL 都高于 FP32 Polar（10.92）。",
      "tier": 2,
      "tier_en": "Research prototype",
      "tier_zh": "研究原型",
      "replaces_en": "RTN and stochastic rounding on BF16, FP8 E4M3FN, MXFP4, and NVFP4 parameter grids.",
      "replaces_zh": "BF16、FP8 E4M3FN、MXFP4 与 NVFP4 格点上的就近舍入（RTN）与随机舍入（SR）。",
      "what_changed_en": "Carry rounding errors into later updates using virtual iterates (EF32/EF16). Use Walsh-Hadamard rotation to control peaks and compute the exact jump when a block changes scale.",
      "what_changed_zh": "通过虚拟迭代把舍入误差带到后续更新（EF32/EF16）。用 Walsh-Hadamard 旋转控制峰值，计算整块切换缩放值时的精确变化量。",
      "tangible_gain_en": "WikiText-2 byte model: NVFP4 RTN diverged (NLL 352.6). EF32 gave NLL 2.426 and PPL 11.32. For MXFP4, PPL fell from 12.80 with RTN to 11.36 with R-EF.",
      "tangible_gain_zh": "WikiText-2 字节模型中，NVFP4 RTN 发散（NLL 352.6）。EF32 的 NLL 为 2.426，PPL 为 11.32。MXFP4 的 PPL 从 RTN 的 12.80 降到 R-EF 的 11.36。",
      "gap_en": "CPU simulation only, with no hardware 4-bit kernel. Error feedback uses more memory. Both 4-bit polar variants had higher PPL than FP32 Polar (10.92).",
      "gap_zh": "仅做 CPU 模拟，未使用硬件 4 位内核。误差反馈占用额外内存。两种 4 位极分解方案的 PPL 都高于 FP32 Polar（10.92）。"
    },
    {
      "id": "N05",
      "package": "reff_geo_opt",
      "version": "0.2.11",
      "wheel_name": "reff_geo_opt-0.2.11-py3-none-any.whl",
      "wheel_sha256": "d99f71e57ac589f5434feacb7806561e46c77c24742f42bff0ffc399f197a574",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v4.0.0/reff_geo_opt-0.2.11-py3-none-any.whl",
      "public_api": [
        "stable_rank",
        "effective_rank",
        "lower_rank",
        "gain_ceiling",
        "gain_interval",
        "audit",
        "power_iteration",
        "SpectralGate",
        "peak",
        "AdamWBaseline",
        "PurePolarMuon",
        "StreamingDampedBW",
        "FrozenBW",
        "ReffRoutedOptimizer",
        "BWState",
        "NormalizedGD",
        "model_step",
        "polar_ns"
      ],
      "purpose": "Decide when to skip polar decomposition without computing an SVD. Test streaming damped Bures–Wasserstein whitening.",
      "purpose_zh": "无需 SVD 即可判断何时跳过极分解，并测试流式阻尼 Bures–Wasserstein 白化。",
      "repo": "https://github.com/yoyo-wu98/mathematical-monographs/tree/main/nonconvex_d7/N05_reff_routed_opt/reff_geo_opt",
      "quickstart": "from reff_geo_opt import ReffRoutedOptimizer\nfrom importlib.metadata import version\n\nprint(version(\"reff_geo_opt\"))  # 0.2.11",
      "short": "When to use a gradient instead of a polar update",
      "short_zh": "何时可用梯度替代极分解更新",
      "abstract": "Use upper and lower bounds on stable rank to check whether a rescaled gradient retains the required share of the predicted polar decrease, without an SVD. Apply damping to limit the condition number of streaming Bures–Wasserstein (BW) Kronecker whitening under sparse updates.",
      "abstract_zh": "用稳定秩的上下界判断缩放梯度能否保留所需比例的极分解预计下降量，无需 SVD。稀疏更新时，给流式 Bures–Wasserstein（BW）Kronecker 白化加入阻尼，限制条件数。",
      "paper_code": "N05",
      "paper_slug": "N05_reff_routed_opt",
      "chart_repo_path": "mathematical-monographs/nonconvex_d7/N05_reff_routed_opt/benchmarks/reff_opt_chart.svg",
      "chart_site_filename": "n05_reff_geo_opt_bench.svg",
      "showcase_repo_url": "https://github.com/yoyo-wu98/mathematical-monographs/blob/main/nonconvex_d7/N05_reff_routed_opt/README.md",
      "tagline_en": "Test when a gradient can replace a polar update and how damping affects streaming BW whitening.",
      "tagline_zh": "测试何时可用梯度替代极分解更新，以及阻尼如何影响流式 BW 白化。",
      "use_cases_en": [
        "Check the near-rank-1 and near-flat cases: the test skipped 100% of polar updates with 0 missed violations.",
        "Compare FrozenBW with StreamingDampedBW on sparse updates across scales."
      ],
      "use_cases_zh": [
        "检查接近秩 1 和谱接近平坦的情形。这两类测试跳过 100% 的极分解更新，漏判超限 0 次。",
        "在不同尺度的稀疏更新中比较 FrozenBW 和 StreamingDampedBW。"
      ],
      "headline_metrics": [
        {
          "label_en": "Boundary Polar Skip",
          "label_zh": "边界区极步跳过率",
          "value": "100%",
          "context_en": "Missed violations: interval 0, power estimate 4",
          "context_zh": "漏判超限次数：区间法 0，幂迭代单点估计 4"
        },
        {
          "label_en": "Sparse Stress Failures",
          "label_zh": "稀疏压力发散数",
          "value": "0/3",
          "context_en": "StreamingBW vs FrozenBW 3/3",
          "context_zh": "StreamingBW 对 FrozenBW 3/3"
        },
        {
          "label_en": "CPU Regression Suite",
          "label_zh": "CPU 回归测试",
          "value": "3,352/3,352",
          "context_en": "Codex reviews: 3/3 passed (10.0/10.0/10.0)",
          "context_zh": "Codex 审阅通过 3/3 次（10.0/10.0/10.0）"
        }
      ],
      "benchmark_table": {
        "columns_en": [
          "Method",
          "Step PPL ↓",
          "Time PPL ↓",
          "Train ms/step ↓",
          "Skip (%)"
        ],
        "columns_zh": [
          "方法",
          "定步 PPL ↓",
          "定时 PPL ↓",
          "训练 ms/步 ↓",
          "跳过率 (%)"
        ],
        "rows": [
          [
            "Adam",
            "13.531",
            "13.546",
            "14.287",
            "100.0"
          ],
          [
            "Polar",
            "14.053",
            "14.282",
            "14.868",
            "0.0"
          ],
          [
            "Stream BW",
            "13.681",
            "24.812",
            "43.667",
            "100.0"
          ],
          [
            "Routed (interval)",
            "14.735",
            "24.195",
            "59.218",
            "7.1"
          ],
          [
            "Point (power only)",
            "14.742",
            "47.005",
            "172.705",
            "7.4"
          ],
          [
            "Frozen BW",
            "24.309",
            "50.830",
            "19.570",
            "100.0"
          ]
        ]
      },
      "boundaries_en": "WikiText-2 CPU training, including the Python check: Routed 59.2 ms/step, Polar 14.9 ms/step, Adam 14.3 ms/step. Whether a fused kernel or more skipped updates would reduce total time remains untested here.",
      "boundaries_zh": "WikiText-2 在 CPU 上训练时，计入 Python 检查后，Routed、Polar 和 Adam 每步分别用时 59.2、14.9 和 14.3 毫秒。融合内核或提高跳过率能否缩短总用时，这里未验证。",
      "quickstart_py": "import numpy as np\nfrom reff_geo_opt import ReffRoutedOptimizer, audit\n\nw = np.eye(4)\nopt = ReffRoutedOptimizer([w], lr=0.01, tau=1.25)\nprint(audit(w))\nopt.step([w.copy()])\nprint(opt.telemetry())",
      "verification_summary_en": "verify_theory_e.py checked 153 table values. Archived pytest: 3,352/3,352 passed. Blind Codex reviews: 3/3 passed (10.0/10.0/10.0).",
      "verification_summary_zh": "verify_theory_e.py 核对了表中 153 个数值。归档 pytest 通过 3,352/3,352 项。Codex 盲审通过 3/3 次（10.0/10.0/10.0）。",
      "chart_site_path": "assets/charts/n05_reff_geo_opt_bench.svg",
      "limit_en": "The controlled tests recorded 0 missed violations. On the CPU language model, the Python check made Routed slower than Polar.",
      "limit_zh": "受控测试漏判超限 0 次。在 CPU 语言模型上，Python 检查使 Routed 慢于直接使用 Polar。",
      "tier": 2,
      "tier_en": "Research prototype",
      "tier_zh": "研究原型",
      "replaces_en": "Compare PolarMuon at every step with skipping selected polar updates. Separately compare frozen BW with streaming damped BW.",
      "replaces_zh": "比较每步使用 PolarMuon 和按条件跳过极分解更新。另比较固定 BW 与流式阻尼 BW。",
      "what_changed_en": "Use both ends of the stable-rank interval to decide whether to substitute a rescaled gradient. For streaming BW, the bound on the condition number does not depend on scale.",
      "what_changed_zh": "根据稳定秩区间的两个端点判断能否改用缩放梯度。流式阻尼 BW 的条件数上界与尺度无关。",
      "tangible_gain_en": "In the boundary tests the interval rule skipped 100% of polar steps, missing 0 violations vs 4 for the power-iteration point estimate. Sparse stress failures: FrozenBW 3/3, StreamingDampedBW 0/3.",
      "tangible_gain_zh": "在边界测试中，区间法跳过 100% 的极分解更新，漏判超限 0 次，幂迭代单点估计漏判 4 次。稀疏压力测试失败次数：FrozenBW 3/3，StreamingDampedBW 0/3。",
      "gap_en": "On WikiText-2 bytes, Routed (interval) skipped 7.1% of polar steps. With the power-iteration check it took 59.2 ms/step on CPU vs 14.9 for Polar. At equal step counts, PPL was 14.735 vs 14.053.",
      "gap_zh": "WikiText-2 字节模型中，Routed (interval) 跳过 7.1% 的极分解更新。计入幂迭代检查后，CPU 每步用时 59.2 毫秒，Polar 为 14.9 毫秒。相同步数下，PPL 分别为 14.735 和 14.053。"
    }
  ],

  notes: [
    {
      num: "01",
      en: "What repeated self-training can observe",
      summary: "How limits on what a model observes can pull self-training back toward earlier averages, and how external checks can change that.",
      title: "AI 递归自改进（RSI）中的观测范围与均值回归",
      href: "notes/note1.html",
      date: "2026-12-28",
      desc: "模型能观察到的信息有限时，反复用自身输出训练为何可能回到原有均值？外部核验会怎样改变结果？",
    },
    {
      num: "02",
      en: "Sampling and post-training: stability versus exploration",
      summary: "How top-k sampling, lower variance after training and best-of-N selection affect exploration, and when routing scores become unreliable on skewed data.",
      title: "采样与后训练：稳定性和探索范围",
      href: "notes/note2.html",
      date: "2026-12-28",
      desc: "Top-k 采样、后训练引起的方差变化和 Best-of-N 选答如何影响探索范围？数据分布偏斜时，级联路由的评分何时不再可靠？",
    },
    {
      num: "03",
      en: "A 237-line program and AlexNet: four factors in model performance",
      summary: "The comparison asks how much performance depends on assumptions built into code, parameter count, computation and data quality. It outlines tests to separate these factors.",
      title: "237 行代码与 AlexNet：影响模型表现的四个因素",
      href: "notes/note3.html",
      date: "2026-12-28",
      desc: "比较代码中预设的规则、参数量、计算量和数据质量对模型表现的影响，并提出分开检验这四个因素的方法。",
    },
  ],
};

// Keep experimental results tied to their companion papers, separate from import checks.
for (const tool of window.SITE_DATA.engines) {
  const paper = window.SITE_DATA.catalog.find(p => p.code === tool.id);
  tool.title = tool.package + ": " + tool.short;
  tool.title_zh = tool.package + "：" + tool.short_zh;
  tool.summary = tool.purpose;
  tool.summary_zh = tool.purpose_zh;
  tool.check = "Import verified on Python 3.13.5: " + tool.public_api[0];
  tool.check_zh = "已在 Python 3.13.5 上核验导入：" + tool.public_api[0];
  tool.results = paper.results;
  tool.results_zh = paper.results_zh;
}
