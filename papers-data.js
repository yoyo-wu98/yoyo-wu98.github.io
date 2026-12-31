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
      summary: "When can a gradient record beat the last iterate? Reversing the Gram matrix turns this question into a feasibility test.",
      summary_zh: "梯度记录能否改进最后一次迭代？反序 Gram 矩阵把这个问题化为可行性检验。",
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
      verify: "Verified: 32.3 MB 5-file exact rational/integer certificate bundle · 199/199 chain checks PASS",
      verify_zh: "核验：32.3 MB 五文件精确有理/整数证书包 · 199/199 有限链全部通过",
    },
    {
      num: "03",
      short: "When to Stop Gaussian Selection",
      short_zh: "高斯选择何时停止",
      summary: "A fourth draw ties for one penalty and strictly helps for another. Both experiments have identical Gaussian scores.",
      summary_zh: "相同的高斯评分下，两种惩罚使第四次抽样产生不同结果：一种与第三次持平，另一种严格增益。",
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
      verify: "Verified: Exact F_3^4 W(3,3) incidence algebra · 3,276 schedules · 160-dps quadrature PASS",
      verify_zh: "核验：F_3^4 上 W(3,3) 关联代数 · 3,276 排程穷举 · 160 位数值积分全通过",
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
        "Proves that matching the Gaussian one-step logistic deferral cutoff along two accumulating sequences of opposite signs characterizes the normal law starting from only a centered integrable distribution (without assuming symmetry or finite variance). Adds a smooth strongly log-concave finite-cutoff obstruction, a third-moment O(a^4) orientation law, and Student-t heavy-tail scaling.",
      abstract_zh:
        "证明在仅假设一阶矩有限且居中的前提下（无需对称性与有限方差），沿正负两条聚点序列匹配高斯一步逻辑延迟阈值即唯一锁定正态分布；并给出有限截断障碍、三阶矩 O(a^4) 定向律与 Student-t 重尾缩放律。",
      verify: "Verified: Chen-Paris (2017) Thm. 2 import + 120-dps exact checks PASS",
      verify_zh: "核验：Chen-Paris (2017) Thm. 2 导入 + 120 位精度全项检验通过",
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
      results: ["Revealed and residual covariance sum to the prior covariance. The star attains the sharp 2n − 2 atom cost at full spoke weight. A semidefinite dual certifies the best common floor.", "For h negative edges, the contextual fraction is E[max(0, hT − h + 1)]. At h = 3, t = 1/2 and r = 1/6, changing the contact set collapses [0, 1/4] to {1/12}."],
      results_zh: ["显露与残差协方差之和等于先验协方差。星形辐条取满权重时达到 2n − 2 个原子的紧界，半定对偶给出最优公共谱下界。", "有 h 条负边时语境比例为 E[max(0, hT − h + 1)]。当 h = 3、t = 1/2、r = 1/6 时，改变接触集可使区间 [0, 1/4] 收缩为单点 {1/12}。"],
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
      verify: "Verified: Exact Fraction arithmetic across joint ranges, star duals, and 875 gate tests PASS",
      verify_zh: "核验：精确有理数验证联合域、星形对偶与 875 组门控用例全部通过",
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
      summary: "The typical radius can concentrate while its relative second-moment test still fails. Below a second threshold, a few coordinates carry a lasting share of the energy.",
      summary_zh: "典型半径已经集中时，相对均方集中仍可能失效。越过另一道阈值后，少数坐标会持续占据显著的能量份额。",
      views: ["Freezing windows", "Local rank edges"],
      views_zh: ["冻结窗口", "局部秩边界"],
      results: ["As γ increases, the typical squared radius recovers at h = 2 − log 3. Mean-square concentration waits until c = log(5⁵/3⁶). Below h, positive limiting γ gives Poisson–Dirichlet shares; at zero a single coordinate wins.", "For negative Borell powers, a clipped projection gives the lower local edge. In dimension two the shifted ray has a positive fractional correction near integrability."],
      results_zh: ["γ 增大时，典型半径平方在 h = 2 − log 3 处恢复，均方集中要等到 c = log(5⁵/3⁶)。当极限 γ 介于 0 与 h 之间时，份额服从泊松–狄利克雷极限律；在零点则由一个坐标独占。", "负 Borell 幂下，截断投影给出局部下边界。二维情形中，平移射线在可积临界附近有正的分数幂修正。"],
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
      summary: "When does a new knot improve a plateau? A rescaled convex problem locates the switch. Near a simplex, the lost fourth moment measures how much volume has moved.",
      summary_zh: "引入新折点何时能优于平台？重标度的凸问题给出切换位置。单纯形附近，四阶矩亏量刻画移走了多少体积。",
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
      results: ["With known zero mean and predictable schedules, finite energy gives a positive definite limit almost surely. At infinite energy the trace-normalized spectrum collapses to one direction. Vanishing step energy gives rates −j.", "Unanimity and calibrated pass fractions have different critical prevalence exponents. An exact three-type refit can raise the true share and then drive it to zero while the proxy keeps rising."],
      results_zh: ["已知均值为零且调度可预测时，有限能量给出几乎必然正定的极限。能量发散时，迹归一化谱集中到一个方向。若单步能量趋零，各阶速率为 −j。", "全票通过和校准通过比例对应不同的临界真样本率指数。三类型精确重拟合中，真实份额可先升后降至零，而代理分数持续上升。"],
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
      "abstract": "A dual change of coordinates preserves an inner product, but what does it optimize after quantization? We separate a metric, a choice of output blocks and a finite codebook. In a closed Bures–Wasserstein ball the optimal trace-product metric is the nominal transport plus a scalar identity. For equal blocks we classify every minimizer, including independent block scalings. A missing rotation can reverse the ranking even before rounding. We derive a spectrum-dependent Gaussian two-message converse and certify finite-grid errors by interval arithmetic. On independent standard normal blocks a shell-minimax RMS policy beats maximum scaling for MXFP4 and loses for unit-gain NVFP4. In historical CPU replay on Qwen2.5-0.5B, a rank-64 approximation improves on a signed local rotation in all 168 English projections in each format. The corresponding unrefitted improvement predictions have $R^2=-.2174$ and $.9019$. The difference between ranking and calibration matters: neither a small trace product nor a sharp information converse certifies deployed loss.",
      "check": "Metric, codec and interval certificates",
      "title_zh": "微尺度量化双线性映射的 Bures–Wasserstein 输运",
      "short": "Bures–Wasserstein transport",
      "short_zh": "Bures–Wasserstein 输运",
      "summary": "Can a lower error in one layer guarantee better predictions? No. In a separate Qwen2.5-3B MXFP4 test, cs_diag improved five-task accuracy by 3.26 percentage points over QuaRot, while several more complex methods failed.",
      "summary_zh": "单层误差更小，能保证整模预测更准吗？不能。在独立的 Qwen2.5-3B MXFP4 评测中，cs_diag 比 QuaRot 的五项平均准确率高 3.26 个百分点，几种更复杂的方案却出现严重退化。",
      "abstract_zh": "对偶坐标变换保持内积，但量化后它优化的究竟是什么？我们将度量、输出分块方式和有限码本分开考察。在闭 Bures–Wasserstein 球内，迹乘积最优度量是标称输运矩阵加上单位阵的标量倍数。对等大分块，我们刻画了所有极小解，包括各块独立缩放的情形。即便尚未舍入，少做一次旋转也可能颠倒排序。我们给出依赖于谱的高斯双消息逆定理，并用区间算术认证有限网格误差。在独立标准正态块上，壳层极小极大均方根策略在 MXFP4 下优于最大值缩放，在单位增益 NVFP4 下则落后。在 Qwen2.5-0.5B 的历史 CPU 回放中，两种格式下的秩 64 近似都在全部 168 个英文投影上优于带符号的局部旋转。未经重新拟合的改进量预测对应的 R² 分别为 −0.2174 和 0.9019。排序与校准的差异至关重要：迹乘积小或信息论逆界紧，都不足以保证部署时的损失。",
      "results": [
        "Inside a closed Bures–Wasserstein ball, the optimal trace-product metric adds a scalar multiple of the identity to the nominal transport.",
        "In the historical CPU replay, rank 64 improved all 168 English projections in each format, but the two prediction scores were R² = −0.2174 and 0.9019.",
        "A smaller trace product can rank individual layers without predicting whole-model loss. In the separate Track E test on Qwen2.5-3B MXFP4, closed-form diagonal scaling (cs_diag) and Kronecker balancing (bw_dkron) both beat QuaRot and SmoothQuant on five-task accuracy and both perplexities. The shared full-matrix and low-rank variants collapsed."
      ],
      "results_zh": [
        "在闭 Bures–Wasserstein 球内，迹乘积最优度量等于标称输运矩阵加上单位阵的标量倍数。",
        "在历史 CPU 回放中，秩 64 近似在两种格式的 168 个英文投影上均有改进，但预测的 R² 分别为 −0.2174 和 0.9019。",
        "单层迹乘积更小，不能保证整模损失更低。Track E 独立测试了 Qwen2.5-3B 的 MXFP4 量化：闭式对角缩放（cs_diag）与克罗内克平衡（bw_dkron）的五项平均准确率和两项困惑度均优于 QuaRot、SmoothQuant，共享全矩阵和低秩方案却出现严重退化。"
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
      "abstract": "We ask when a cheaper representation preserves attention output. For arbitrary simultaneous changes of keys and values we prove sharp quadratic and cubic diameter bounds. For rotary embeddings we compute the price of restricting a classical trace objective to foldable maps, including real exceptional blocks and a finite-window relaxation. Even on identical calibration and test distributions the unrestricted optimum can destroy an exact grid. We compare real decoded outputs, conditional regression and shared-mask paths on a CPU replay of Qwen2.5-0.5B on held-out documentation and source modules. We fix a sign convention because equivalent metric lifts can yield different codes. Across eight matched comparisons we find no reliable advantage from weighting query moments by output sensitivity. The unit of account includes both keys and values. These are finite diagnostic experiments, not a deployment recommendation.",
      "check": "Fisher error and rotary cache constraints",
      "title_zh": "压缩下的注意力误差：Fisher 变分、旋转对称性与有限缓存预算",
      "short": "Attention under compression",
      "short_zh": "压缩下的注意力误差",
      "summary": "How much attention error comes from changing keys and values together, and how much from the choice of rotary coordinates?",
      "summary_zh": "键和值同时改变时，注意力误差有多大？旋转坐标的选择又会带来多少误差？",
      "abstract_zh": "怎样用更低的成本表示注意力，同时保留输出？对于键和值的任意联合变化，我们证明了关于直径的二次和三次紧界。对旋转位置嵌入，我们计算了将经典迹目标限制在可折叠映射上所付出的代价，涵盖实数例外块和有限窗口松弛。即使校准与测试分布相同，无约束最优解也可能破坏原本精确的量化网格。我们用留出的文档和源代码模块在 CPU 上回放 Qwen2.5-0.5B，比较实际解码输出、条件回归和共享掩码路径。等价的度量提升可能产生不同编码，因此我们固定了符号约定。八组配对比较均未显示按输出敏感度加权查询矩有可靠优势。成本同时计入键和值。这些有限的诊断实验不构成部署建议。",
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
      "summary": "A noisy gradient need not have an isolated singular value for its polar factor to retain a positive total pairing with the signal.",
      "summary_zh": "即使没有分离的奇异值，含噪梯度的极因子与信号的总配对仍可为正。",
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
      "summary": "After whitening, two locally extremal bodies respond differently to small changes of their faces.",
      "summary_zh": "白化后，两种局部极值凸体对面的小幅移动呈现不同的响应。",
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
      "abstract": "In reinforcement learning with verifiable rewards (RLVR), what does verification buy, and when does optimizing it hurt accuracy? When valid proposals pass more often, we bound failure under a hard serial budget even for policies that revisit any item. In rare one-winner search a serial test attains the optimal exponent. Its exact discrete constant has a Lambert $W$ limit for small likelihood steps. Requiring completion of an independent archive can change the exponent's order. When a hack passes more often than a valid answer, exposure controls accuracy and sampling noise controls spectral survival. A Gaussian gap band bounds time to reversal under specified feedback. Spectra alone cannot identify the turn. With known, semantically assigned rates, one fresh bit per proposal can certify a lower lead; conditionally iid pairs identify all three masses, but resolving small hack mass $h_t$ can cost order $h_t^{-2}$ pairs with our rectangle.",
      "check": "Verification thresholds and timing",
      "title_zh": "验证算力与奖励投机的发生时机",
      "short": "Verification and reward hacking",
      "short_zh": "验证与奖励投机",
      "summary": "When does spending more on verification improve search, and when can it drive accuracy down?",
      "summary_zh": "何时增加验证算力有利于搜索？何时反而会使准确率下降？",
      "abstract_zh": "在可验证奖励强化学习（RLVR）中，验证能带来什么收益？优化验证结果何时会损害准确率？当有效提案的通过率更高时，即使策略可以反复访问任意条目，我们也能给出串行硬预算下的失败界。在只有一个正确项且命中稀少的搜索中，串行检验达到最优指数。似然步长很小时，其精确离散常数具有 Lambert $W$ 极限。要求完成独立档案可能改变指数量级。当投机答案比有效答案更易通过时，暴露量控制准确率，采样噪声控制谱存续。在指定反馈下，高斯差距带给出反转时间界。单靠谱无法识别转折。若已知带语义归属的通过率，每个提案新增一个比特即可认证领先幅度的下界；条件独立同分布的成对观测可以识别三类概率质量，但用本文的矩形界分辨很小的投机质量 $h_t$ 可能需要 $h_t^{-2}$ 量级的观测对。",
      "results": [
        "A serial test attains the optimal exponent in rare one-winner search. An independent archive requirement can change its order.",
        "Spectra alone do not identify a reversal. With known labeled rates, fresh verification bits can certify a lower bound on the lead."
      ],
      "results_zh": [
        "在单个正确项稀有的搜索中，串行检验达到最优指数；要求完成独立档案可能改变该指数的量级。",
        "仅凭谱无法识别反转。已知有语义标注的通过率时，新的验证比特可以认证领先幅度的下界。"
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
      "abstract": "A null token can win a training task while every individual background token loses mass on fresh contexts. We determine when this happens in a bilinear attention model. The common variable is the gain of a one-dimensional contrast. For independent Gaussian probes, a cap $c\\log N$ changes the freezing parameter from $a$ to $a\\sech^2(2a/c)$, where the raw standard deviation is $a\\sqrt{2\\log N}$. Above a cap threshold there are two transitions: increasing the gain first freezes and then disperses the row. We derive the critical entropy and top-weight laws, including the $(\\log N)^{-1/4}$ gain window at the merger of the two transitions. On the training side the raw margin grows logarithmically for gradient descent and quadratically for exact sign or polar updates on two balanced factors. For bias-corrected Adam with zero stabilizer and $0\\leq\\beta_1<\\sqrt{\\beta_2}<1$, the raw margin is $-t\\log(\\beta_2)/(2p)+O(\\sqrt t)$ for loss-gradient tail exponent $p$. Under a shared squared loss, uncapped gradient descent synchronizes head margins up to vanishing additive error. The normalized updates give explicit decay calibrations and a counterexample to interpreting background dispersion as protection against a learned sink. These are conditional row and structured training results, not a theory of unrestricted transformer training.",
      "check": "Gain, sink and fold diagnostics",
      "title_zh": "可学习增益下的注意力汇：冻结、优化器时间尺度与软截顶折叠",
      "short": "Attention sinks and gain",
      "short_zh": "注意力汇与增益",
      "summary": "A null token can dominate training while individual background tokens lose weight on new contexts.",
      "summary_zh": "空词元可以在训练中占据主导，而各背景词元在新上下文中的权重却同时减小。",
      "abstract_zh": "即使新上下文中的每个背景词元都失去权重，空词元仍可能在训练任务中胜出。我们在双线性注意力模型中刻画这一现象的条件。两个问题的共同变量是一维对比的增益。对于独立高斯探针，若原始标准差为 $a\\sqrt{2\\log N}$，则上限 $c\\log N$ 将冻结参数从 $a$ 改为 $a\\sech^2(2a/c)$。截顶参数超过阈值后会有两次相变：随着增益上升，注意力行先冻结后分散。我们推导了临界熵和最大权重规律，包括两次相变合并处的 $(\\log N)^{-1/4}$ 增益窗口。训练时，对两个平衡因子，原始间隔在梯度下降下按对数增长，在精确符号或极更新下按二次增长。对稳定项为零、经过偏差校正且满足 $0\\leq\\beta_1<\\sqrt{\\beta_2}<1$ 的 Adam，若损失梯度尾指数为 $p$，则原始间隔为 $-t\\log(\\beta_2)/(2p)+O(\\sqrt t)$。在共享平方损失下，无截顶梯度下降使各头间隔同步，加性误差趋零。归一化更新给出显式衰减校准和一个反例，表明背景分散并不能防止学出注意力汇。这些结论限于条件行模型和结构化训练，不能推广到任意 Transformer 训练。",
      "results": [
        "Above the cap threshold, increasing gain can first freeze and then disperse a Gaussian attention row.",
        "On two balanced factors the raw margin grows logarithmically with gradient descent and quadratically with exact sign or polar updates."
      ],
      "results_zh": [
        "截顶参数超过阈值后，增大增益可使高斯注意力行先冻结、再分散。",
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
      "summary": "Discarding the magnitude of each layer gradient does not eliminate depth effects. The paper compares small factors with near-identity residual factors.",
      "summary_zh": "舍去各层梯度的大小并不能消除深度效应。本文比较小因子与接近单位阵的残差因子。",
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
      "summary": "How far can internal changes of basis reduce a noisy product’s squared error when all mixed terms count?",
      "summary_zh": "保留全部混合项时，内部换基能把含噪乘积的平方误差降到多低？",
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
      "summary": "For sites sharing one label, the sign of the law-dependent correction changes between six and seven sites.",
      "summary_zh": "多个点共享同一标签时，依赖采样分布的修正项系数在点数从六增至七时变号。",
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
      "summary": "Several matrices must retain the same columns under separate rank budgets. Optimizing each matrix in isolation can give the wrong region.",
      "summary_zh": "多个矩阵各有秩预算，却必须保留相同的列。分别优化可能得不到正确的联合区域。",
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
      "summary": "Different unfoldings share an outlier threshold, yet extracting a direction depends on the shorter matrix dimension.",
      "summary_zh": "不同展开方式的离群阈值相同，提取方向所需的次数却取决于矩阵的短边。",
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
      "summary": "How many prefixes capture a prescribed share of Gibbs mass? Matching first-order rates can hide different coverage errors.",
      "summary_zh": "需要多少个前缀才能覆盖给定比例的 Gibbs 质量？一阶速率相同，覆盖误差仍可能不同。",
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
      "abstract": "How much conditioning can a product metric buy, even with exact population moments? We certify optimality by equality of the one-site marginals of two extreme eigenspace states. The best condition number multiplies under sitewise tensor products, even when each local factor can couple all copies. Neither the operator Schmidt spectrum nor its augmentation by the full one-site marginals determines the answer. A real skew-factor example defeats every locally rotated diagonal, while a two-channel inverse is exact. We turn a relative spectral guarantee into simultaneous cut-capacity requirements, including an entropy rate for repeated blocks. For $k$ modes, raw condition $T$, best product condition $D$, and marginal exponent $\\alpha$, the sharp dimension-free supremum is $T^{1-\\alpha}D^{(k+1)\\alpha}$. A commuting family approaches it. Finally, for a sign-indexed curvature class we compute the exact joint minimax cost of rank and finite code length, allowing arbitrary positive definite decoders subject to the cut cap. A separate fixed-point calculation prices a shared exponent. These are statements about frozen operators; the comparison with polar updates is a directional one.",
      "check": "Product metrics and rank–bit bounds",
      "title_zh": "Kronecker 与张量列车预条件的障碍：键维数二的相变、边际幂包络与秩和比特的前沿",
      "short": "Product metric limits",
      "short_zh": "乘积度量的局限",
      "summary": "Even with exact population moments, the best product metric can miss a coupling that two inverse channels recover exactly.",
      "summary_zh": "即使总体矩完全已知，最优乘积度量也可能遗漏双通道逆算子能精确恢复的耦合。",
      "abstract_zh": "即使精确知道总体矩，乘积度量能将条件数改善到什么程度？我们以两个极端特征子空间状态的单点边际量相等来认证最优性。逐点做张量积时，最佳条件数相乘，即便每个局部因子都能耦合全部副本。算子 Schmidt 谱不足以确定答案，补充所有单点边际量仍然不够。一个实斜对称因子的例子使所有局部旋转对角方案都失效，而双通道逆算子可以精确求解。我们将相对谱保证转化为对各切割容量的同时要求，包括重复块的熵率。设模态数为 $k$、原始条件数为 $T$、最佳乘积条件数为 $D$、边际指数为 $\\alpha$，则不依赖维数的精确上确界为 $T^{1-\\alpha}D^{(k+1)\\alpha}$。一族可交换算子能逼近该界。最后，对一个由符号索引的曲率类，我们允许切割上限内任意正定解码器，算出秩和有限码长的精确联合极小极大代价。另用定点计算衡量共享指数的成本。结论针对冻结算子，与极更新只比较方向。",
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
      "abstract": "The geometry that minimizes a surrogate noise law can be irrelevant to an implemented codec. We prove that diagonal gains cancel on ideal per-channel key grids and show how finite endpoints break that identity. On three distinct archived Qwen2.5-0.5B traces, the combined Geom4 recipe beats local KIVI4 in 11 of 12 nested mean-error comparisons; on the earlier validation trace at 8192 it is 23.71% worse. The dense bridge costs 29.5% more retained memory than KIVI4 after a 512-to-768 model run. The historical no-frontier policy scores 8.76148 perplexity against SafeEvict's 9.64479, with the same six answers. We therefore separate key scaling from phase, scalar-grid changes and value maps, and separate resident bytes from inspected rows. New CPU experiments cover all 24 layers, a 64-cell factorial, 2048 continuation labels per setting, and single-copy retrieval with distractors. We find no universal advantage for balancing, guarded eviction or the native bridge. We give conditional perturbation bounds and an executable audit of the contrary cases.",
      "check": "Compression, eviction and cache traces",
      "title_zh": "四比特 KV 缓存保留了什么？缩放、淘汰与稀疏读取的 CPU 研究",
      "short": "Four-bit KV caches",
      "short_zh": "四比特 KV 缓存",
      "summary": "A key rescaling can cancel out on an ideal grid. Finite endpoints, eviction and the cost of reading rows change the comparison.",
      "summary_zh": "在理想网格上，键缩放的作用可能完全抵消。有限端点、淘汰策略和读行成本都会改变比较结果。",
      "abstract_zh": "使代理噪声模型最优的几何结构，对实际编解码器可能不起作用。我们证明对角增益在理想逐通道键网格上会相互抵消，并展示有限端点如何打破这一恒等式。在三条独立存档的 Qwen2.5-0.5B 轨迹上，组合方案 Geom4 在 12 组嵌套平均误差比较中有 11 组优于局部 KIVI4；但在早期验证轨迹的 8192 长度上差 23.71%。模型从 512 运行至 768 后，稠密桥接比 KIVI4 多占 29.5% 的驻留内存。历史无前沿策略的困惑度为 8.76148，SafeEvict 为 9.64479，两者给出的六个答案相同。因此我们将键缩放与相位、标量网格变化和值映射分开，也将驻留字节数与检查的行数分开。新增 CPU 实验覆盖全部 24 层、64 个析因组合、每种设置 2048 个续写标签，以及含干扰项的单副本检索。平衡、带保护的淘汰和原生桥接均无普遍优势。本文给出条件扰动界和可执行的反例审计。",
      "results": [
        "Geom4 beat local KIVI4 in 11 of 12 nested mean-error comparisons, yet was 23.71% worse on the earlier validation trace at 8192.",
        "The dense bridge retained 29.5% more memory than KIVI4 after the 512-to-768 run. No policy won universally."
      ],
      "results_zh": [
        "在 12 组嵌套平均误差比较中，Geom4 有 11 组优于局部 KIVI4；但在早期验证轨迹的 8192 长度上反而差 23.71%。",
        "从 512 运行至 768 后，稠密桥接比 KIVI4 多占 29.5% 驻留内存。没有一种策略始终占优。"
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
      "abstract": "We test whether an adaptive matrix update needs a deep polynomial filter or mainly a change in scale. Independent gradient halves estimate mean entry variance without bias under a common mean and uncorrelated errors. The resulting routing decision has no such guarantee. In a historical four-arm study the adaptive method reduced factorization error by 23.20% relative to Raw Muon but lost both transfer challenges to Raw. We now bound the residual independently of width, correct two floating-point failures and replay separately tuned policies. On noisy factorization, gating alone wins all twenty streams; fixing its rate at the polynomial policy's rate reverses the mean comparison. On a white three-spike quadratic, depth helps and dropping the residual helps further. We separate step counts from elapsed time and variance identification from routing.",
      "check": "Split-gradient filtering and residuals",
      "title_zh": "ChebySoftPolarMuon：用对半分割的方差估计做路由，考察矩阵优化的信号尺度、残差与 Chebyshev 滤波成本",
      "short": "ChebySoftPolarMuon",
      "short_zh": "ChebySoftPolarMuon 路由",
      "summary": "Does an adaptive update need a deeper polynomial, or just a different scale? Tuning the learning rate changes the answer.",
      "summary_zh": "自适应更新需要更深的多项式，还是只需改变尺度？学习率的调法会改变答案。",
      "abstract_zh": "我们检验自适应矩阵更新究竟需要深层多项式滤波，还是主要需要改变尺度。在均值相同且误差不相关的条件下，两份独立的半梯度可无偏估计元素方差的平均值，但由此作出的路由决策没有同样的保证。在早期四组研究中，自适应方法相对 Raw Muon 将分解误差降低 23.20%，却在两项迁移挑战中都输给 Raw Muon。本文给出与宽度无关的残差界，修正两个浮点故障，并分别调参后回放各策略。在含噪分解上，仅用门控在全部二十条数据流中胜出；将其学习率固定为多项式策略所用的值后，均值比较反转。在白噪声三尖峰二次型上，加深滤波有效，去掉残差还能进一步改善。我们分别报告步数与耗时，并区分方差识别和路由。",
      "results": [
        "Under a common mean and uncorrelated errors, the variance estimate is unbiased. The routing decision has no such guarantee.",
        "Gating alone won all 20 noisy factorization streams after separate tuning. Matching the polynomial policy’s rate reversed the mean comparison."
      ],
      "results_zh": [
        "均值相同且误差不相关时，方差估计无偏；路由决策没有同样的保证。",
        "分别调参后，单用门控在 20 条含噪分解数据流中全部胜出；改用多项式策略的学习率后，均值排序反转。"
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
      "abstract": "We study three limits of verification under a budget: serial search with fresh bits, ranking pre-generated traces and testing for excess verifier exploitation. A Lambert relaxation and discrete ladder law price infinite-horizon screening; a finite Bellman calculation measures the gap for a specified action set. In the original medium simulation, computing the same count winner lazily cuts the apparent cost ratio from 2.45 to 1.33. Allowing depths one and two reverses the mean ordering against fitted discrete search; on fresh streams the paired cost interval includes zero. In medium, Sign, tuned on labeled simulations and requiring no evaluation audits, costs less than both. On 686 held-out problems, a syntax proxy cannot distinguish any mixed code pool; a prefix race gives no consistent advantage. An ordered paired reference yields a finite-horizon risk bound under conditional matching. A bounded-mean control reproduces every original drift alarm time, and a stale reference breaks the interpretation. This is a boundary study with controlled simulations and score replay, not evidence of inference speedup or prevention of training collapse.",
      "check": "Search budgets and reference alarms",
      "title_zh": "Lambert-RLVR：多查一次何时划算？串行搜索、前缀排序与参照告警",
      "short": "Lambert-RLVR",
      "short_zh": "Lambert-RLVR 验证预算",
      "summary": "The cost of another check depends on whether it buys a fresh bit, ranks a saved trace or tests against a reference.",
      "summary_zh": "多做一次检查的价值，取决于它是在获取新比特、给已有轨迹排序，还是与参照做检验。",
      "abstract_zh": "我们研究预算约束下验证的三个边界：利用新比特做串行搜索、为预生成轨迹排序，以及检测验证器被过度利用的情况。Lambert 松弛与离散阶梯律为无限时域筛选定价，有限 Bellman 计算衡量指定动作集下的差距。在原中等规模模拟中，按需计算同一计数胜者使表观成本比从 2.45 降至 1.33。允许深度一和二后，与拟合离散搜索的均值排序反转；在新数据流上，配对成本差区间包含零。在中等规模设置中，用带标签模拟调参且评估时无需审计的 Sign 成本低于两者。在 686 道留出题上，语法代理无法区分任何混合代码池，前缀竞赛也没有稳定优势。条件匹配时，有序配对参照可给出有限时域风险界。有界均值对照重现了原有的全部漂移告警时点，而过时的参照会使告警失去原先的含义。这项研究借助受控模拟和得分回放考察边界，不能据此认定推理加速或训练坍缩得以避免。",
      "results": [
        "Lazy evaluation of the same count winner cut the apparent cost ratio from 2.45 to 1.33 in the original medium simulation.",
        "On 686 held-out problems, prefix racing showed no consistent advantage. A stale reference undermined the alarm interpretation."
      ],
      "results_zh": [
        "在原中等规模模拟中，按需计算同一计数胜者使表观成本比从 2.45 降至 1.33。",
        "在 686 道留出题上，前缀竞赛未显示稳定优势。过时的参照会破坏告警的解释。"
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
      "abstract": "Three interventions in Transformer training can reduce a diagnostic while hurting prediction. We study when each intervention should leave its baseline alone. A learned attention guard is exactly transparent below a row-dependent knee. A momentum polar optimizer preserves the Muon rate when residual branches already carry inverse-square-root scaling. A directional curvature trigger reverts to partial polar descent below a specified threshold. We derive the corresponding identities and give counterexamples to stronger guarantees. In 666 deterministic CPU byte-model trials, including 237 runs on held-out seeds, the learned guard reduces 2,048-byte perplexity from 23.6273 to 23.3749 relative to a fixed guard, versus 23.3636 for unconstrained QK-Norm. Under high gain, majority rows fall from 14,891 to 340 of 55,296 but perplexity increases. At depth 36, branch-aware transfer reduces Gram drift relative to unscaled Muon, yet gives up much of the old optimizer's drift advantage. Triggered damping matches raw polar at moderate rates and beats it in all nine aggressive-rate test pairs, but the largest rate has no ramp steps. A separate open experiment tests matched interventions on prose. The guard misses a .02 nat/byte loss tolerance on two authors; at rate .64 the sign of the gating effect reverses across estimators.",
      "check": "Gain guards, damping and trace checks",
      "title_zh": "geom_stabilizer：深层 Transformer 的防折叠可学习 QK 归一化、深度缩放动量极优化与软触发稳定性边缘阻尼",
      "short": "Transformer stability guards",
      "short_zh": "Transformer 稳定性保护",
      "summary": "An attention guard or damping rule can improve a diagnostic while making predictions worse. When should it leave the baseline unchanged?",
      "summary_zh": "注意力保护和阻尼可能改善诊断指标，却损害预测。何时该保留基线更新？",
      "abstract_zh": "Transformer 训练中的三种干预都可能降低某个诊断指标，却损害预测。我们研究何时应让基线保持不变。可学习的注意力保护在行特定的拐点以下完全透明。当残差分支已按深度的平方根倒数缩放时，动量极优化器保留 Muon 学习率。方向曲率触发器在指定阈值以下退回部分极下降。我们推导相应恒等式，并给出否定更强保证的反例。666 次确定性 CPU 字节模型试验中有 237 次采用留出种子；相较固定保护，可学习保护将 2,048 字节困惑度从 23.6273 降到 23.3749，无约束 QK 归一化则为 23.3636。高增益下，55,296 行中单项权重过半的行数从 14,891 降至 340，困惑度却升高。深度为 36 时，考虑分支的迁移比未缩放 Muon 减少了 Gram 漂移，却失去旧优化器的大部分漂移优势。中等学习率下，触发阻尼与原始极更新持平，在九组激进学习率测试中均胜出，但最大学习率下没有渐升步骤。另一个开放实验在散文上做配对干预。保护机制在两位作者的文本上未达到每字节 0.02 nat 的损失容限；学习率为 0.64 时，门控效应的符号随估计器反转。",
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
      "abstract": "Should a cached binding still edit recurrent memory? Freezing beats muting the payload in mean squared error on four paired probes for delta and rotated delta; individual episodes reverse the sign. For one final admission with spherical future writes and known delay, our conditional rule saves .00227 versus always freezing (mean of episode-level per-miss MSE differences), only .00016 beyond mean transport. Query drift can reverse the predicted sign. Under 1,288 persistent bytes, FP32 prefix hybrids lead at 16 and 24 undelayed simplex writes; lossless value indices give both leads to pure KV. On learned bindings the wider FP32 recurrence beats Freeze on answer NLL at training and double load; Freeze beats All and Mute at training load but loses at double load. Storing symbols and rebuilding Full attention fits in 994 bytes through 496 writes with unchanged logits. A bigram wins on long synthetic perplexity. Neither prose nor CPU timings establish a general hybrid advantage.",
      "check": "Memory admission and paired risk tests",
      "title_zh": "Skip-Cayley-SSM：写入缓存时何时应冻结循环记忆？条件风险与固定预算检验",
      "short": "Cache admission and memory",
      "short_zh": "缓存准入与记忆",
      "summary": "Should a binding stored in an exact cache still update recurrent memory? Delays, query drift and storage format all matter.",
      "summary_zh": "绑定关系进入精确缓存后，是否还应更新循环记忆？延迟、查询漂移与存储格式都会影响答案。",
      "abstract_zh": "已缓存的绑定关系还应改写循环记忆吗？在四组配对探测中，对增量与旋转增量两种机制，冻结的均方误差均优于将载荷静音，但个别轮次的排序相反。对最后一次准入，若未来写入服从球面对称分布且延迟已知，条件规则相对始终冻结节省 0.00227（按轮次计算的每次未命中均方误差差值的均值），比平均输运仅多节省 0.00016。查询漂移可使预测符号反转。持久存储限制为 1,288 字节时，FP32 前缀混合方案在 16 和 24 次无延迟单纯形写入下领先；改用无损值索引后，两项均由纯 KV 领先。在学得的绑定上，较宽的 FP32 循环模型在训练负载和双倍负载下的答案负对数似然均优于 Freeze；Freeze 在训练负载下胜过 All 和 Mute，在双倍负载下则落后。存储符号并重建完整注意力可在 994 字节内处理多达 496 次写入，且 logits 不变。长合成序列上二元语法模型的困惑度最低。散文实验与 CPU 计时均未确立混合方案的普遍优势。",
      "results": [
        "Freezing beat muting on mean squared error in four paired probes, but individual episodes reversed the ordering.",
        "At 1,288 persistent bytes, switching to lossless value indices moved both undelayed simplex wins from FP32 hybrids to pure KV."
      ],
      "results_zh": [
        "四组配对探测中，冻结的均方误差低于静音，部分单次实验却出现反转。",
        "在 1,288 字节的持久存储限制下，改用无损值索引后，两项无延迟单纯形测试的领先者从 FP32 混合方案变为纯 KV。"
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
      "abstract": "An optimal metric leaves the orientation of a matrix factor undetermined. A block quantizer sees that orientation. On sixteen orthogonal products, changing only the representative of the fixed-variance optimum turns one MXFP4 win into sixteen. A decoder does not admit the same reduction. We therefore intervene within the legal value spaces of grouped-query attention. On twelve separate WikiText-2 articles, replacing only the value and output projections of a directly rounded Qwen2.5-0.5B with those of a jointly balanced policy raises perplexity from 18.16 to 5528.22. Replacing only query and key gives 18.11. The full policy scores 6482.26. In common coordinates, reverting the value pair reduces 6482.04 to 18.32. Changing frame at fixed value metric gives 19.89. A bounded policy that leaves values alone scores 18.05 in the original short test, against 17.70 for a diagonal control. We report a second checkpoint, calibration variation and a separate full-split score. These are dense CPU simulations, not kernel measurements.",
      "check": "Four-bit projection error and balances",
      "title_zh": "平衡基在四比特下为何失效：将解码器误差追溯至值投影与输出投影",
      "short": "Four-bit projection errors",
      "short_zh": "四比特投影误差",
      "summary": "A metric leaves the choice of basis open. Four-bit rounding can make that choice decisive for a decoder.",
      "summary_zh": "度量不能唯一确定基的方向。四比特舍入时，这一选择可能左右解码器的表现。",
      "abstract_zh": "最优度量没有确定矩阵因子的方向，分块量化器却能感知方向。在 16 个正交乘积上，只改变固定方差最优解的代表元，MXFP4 的胜出次数便从 1 增至 16。解码器无法做同样的归约，因此我们在分组查询注意力允许的值空间内干预。在 12 篇独立的 WikiText-2 文章上，对直接舍入的 Qwen2.5-0.5B 仅换入联合平衡策略的值投影和输出投影，困惑度从 18.16 升至 5528.22。仅替换查询和键则为 18.11，完整策略为 6482.26。在共同坐标中，还原值投影对使困惑度从 6482.04 降至 18.32。固定值度量而改变标架得到 19.89。保留值不变的有界策略在原短测试中为 18.05，对角对照为 17.70。我们还报告第二个检查点、校准变化及另一次完整划分得分。这些是稠密 CPU 模拟，未测量原生内核。",
      "results": [
        "On 16 orthogonal products, changing only the representative of the fixed-variance optimum increased MXFP4 wins from one to 16.",
        "Replacing only value and output projections raised perplexity from 18.16 to 5528.22 on 12 articles. Replacing only query and key gave 18.11."
      ],
      "results_zh": [
        "在 16 个正交乘积上，仅更换固定方差最优解的代表元，就使 MXFP4 胜出次数从 1 增至 16。",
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
      "summary": "A direction lost in momentum might never have changed the stored weight. Separate stores help isolate the effect of polar repair.",
      "summary_zh": "动量中丢失的方向未必能改变已存权重。分开检查两种存储，有助于辨认极修复的实际作用。",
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
      "abstract": "A second product term removes a sharp obstruction for supplied curvatures, including a skew coupling invisible to real product-basis diagonals. Learning that term from recent gradients is harder. Crossing metric source with step normalization on four quadratics, the supplied raw step reaches relative loss $10^{-6}$ on 30 of 40 starts; the fitted raw step reaches it on none. With momentum and normalization, the absolute grid selected by terminal loss yields only 10 supplied hits. A dimension-matched grid restores 30/40 on new streams. On two texts, the ratio sketch and inflation test match their respective spectral labels on 280 audited refresh windows. Yet the exact ratio rule mispredicts whether clipping improves on the product in 120 windows versus 96 errors for a constant prediction. Excluding 91 polar actions leaves 78 versus 62 errors. We test feedback against pilot schedules, fixed optimizers and phase-preserving permutations under a common state cap. The paired loss gap against a pilot schedule is $-.00040$ nats (95 percent interval $[-.00934,.00853]$); the data do not establish a useful advantage for feedback.",
      "check": "Tensor-train solves and diagnostics",
      "title_zh": "tt_shampoo：双乘积求解、谱诊断与学习第二通道的局限",
      "short": "Two-product preconditioning",
      "short_zh": "双乘积预条件",
      "summary": "A second product term can represent curvature exactly in cases where a single product fails. Can recent gradients teach it?",
      "summary_zh": "单个乘积失效时，加入第二项有时能精确表示曲率。能否从近期梯度中学到这一项？",
      "abstract_zh": "已知曲率时，第二个乘积项可以消除一个明确的障碍，包括实乘积基的对角元无法察觉的斜对称耦合。要从近期梯度中学得这一项则困难得多。在四个二次型上交叉比较度量来源和步长归一化，采用给定度量的原始步在 40 个初值中有 30 个达到相对损失 $10^{-6}$，拟合度量的原始步无一达到。加入动量与归一化后，按终点损失选择的绝对网格只使给定度量命中 10 次；匹配维数的网格在新数据流上恢复到 30/40。在两份文本的 280 个受审刷新窗口中，比率草图和膨胀检验均与各自的谱标签一致。然而，精确比率规则对裁剪能否优于乘积方案误判了 120 个窗口，常数预测仅错 96 个。剔除 91 个极更新动作后，误判分别为 78 与 62 个。我们在共同状态上限下，将反馈与先导调度、固定优化器和保相位置换比较。相对先导调度的配对损失差为 −0.00040 nat（95% 区间为 [−0.00934, 0.00853]），数据未能证明反馈具有实用优势。",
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
      "abstract": "When does per-query structure justify its cost? We solve a finite tree minimax problem by conductance allocation, then distinguish that linear optimum from the ratio estimator used for attention. In a locked test on four newly trained byte models we replace attention in one layer, measure next-byte loss and charge every index build. At 128 and 256 frozen rows, two layers and two budgets, all strict policies meet a .02-nat loss limit but only one of eight settings also meets .01 head MSE. There a fixed cut gives .00419 versus .00515 for adaptive depth. No sparse path earns its CPU cost; an alignment gate always falls back. Separately, soft contraction cannot ensure balanced hard dispatch. With equal controller searches and 20 new paired seeds, the three-step policy raises load variation by .07688 over one step (95 percent interval .05104 to .10273), exceeding a .03 materiality threshold. We report the decision tests, including when a simpler control suffices, rather than a speedup.",
      "check": "Prefix routing and expert balance",
      "title_zh": "稀疏读取与专家均衡：二叉路由增加了什么？",
      "short": "Binary routing",
      "short_zh": "二叉路由",
      "summary": "Counting index construction changes the case for sparse attention. Balancing soft assignments also need not balance hard dispatch.",
      "summary_zh": "计入索引构建成本后，稀疏注意力是否划算需要重新判断。软分配均衡也不能保证硬派发均衡。",
      "abstract_zh": "逐查询结构何时值得付出额外成本？我们用电导分配求解有限树上的极小极大问题，并将线性最优解与注意力实际使用的比率估计量区分开。在四个新训练字节模型的锁定测试中，我们替换一层注意力，测量下一字节损失，并计入每次索引构建的成本。对 128 和 256 个冻结行、两层和两种预算，所有严格策略均满足 0.02 nat 的损失限制，但八种设置中仅一种还满足 0.01 的注意力头均方误差限制。该设置下固定切割为 0.00419，自适应深度为 0.00515。没有稀疏路径抵得过其 CPU 成本，对齐门始终回退。另一方面，软收缩不能保证硬派发均衡。在控制器搜索预算相同、使用 20 个新配对种子时，三步策略比单步策略使负载变异增加 0.07688（95% 区间为 0.05104 至 0.10273），超过 0.03 的实质差异阈值。本文报告决策检验，包括简单对照何时已经足够，不主张加速。",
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
      "abstract": "A profitable portfolio at posted prices can lose money when one of its legs disappears. We separate two tests: a rational certificate of guaranteed cash under reservation, and a simulation of orders without reservation. For competing clusters with uncertain charges, we reduce worst regret against a fully informed optimizer to two tariff endpoints per cluster. Sorted complete hedges match the linear program on all 48 union books. We characterize when mixtures of binary covers suffice. On a separate 96-book cycle grid they fall short in 21 cases, all odd cycles. Adding the half-cycle direction closes every gap. Midpoint lookup ties geometric billing. On simpler books the placement program is redundant. In 1,024 synthetic episodes a prefix-trained distribution of joint removals earns 22.59440 against 22.19585 for the allowance-based joint rule, with smaller drawdown. Instant delivery reverses the cash ranking. We then freeze both policies and change the generator. With persistent withdrawals, a delayed exit and finite reverse depth, both lose money. Holding residuals to settlement breaks the old drawdown bound. Reserving for that failure changes which markets can be entered. These are computational experiments under specified contracts, not estimates of market profitability.",
      "check": "Finite-state placement and book replay",
      "title_zh": "完整对冲未能成交时：可见订单簿上的有限状态下单、费率不确定性与库存风险",
      "short": "Hedge placement and fills",
      "short_zh": "对冲下单与成交",
      "summary": "A hedge that balances at posted prices can lose money if one leg disappears. The study separates reserved quotes from simulated fills.",
      "summary_zh": "按挂价配平的对冲组合，可能因一条腿消失而亏损。本文区分锁定报价的证书和未锁定报价的模拟成交。",
      "abstract_zh": "按挂价有利可图的组合，可能因其中一条腿消失而亏损。我们区分两种检验：预留报价时保证现金流的有理数证书，以及未预留报价时的订单模拟。对于收费不确定的竞争簇，相对完全知情优化器的最坏遗憾可归约到每簇两个费率端点。排序后的完整对冲在全部 48 个并集订单簿上均与线性规划一致。我们刻画二元覆盖的混合何时足够。在另一组 96 个环形订单簿中，它们有 21 次未达到最优，全部发生在奇环。加入半环方向后所有差距消失。中点查表与几何计费持平。在更简单的订单簿上，下单规划是多余的。在 1,024 个合成情景中，使用前缀训练的联合撤单分布得到 22.59440，基于预留额度的联合规则得到 22.19585，前者回撤较小。即时交割使现金排名反转。随后我们冻结两种策略并更换生成器。在持续撤单、延迟退出和反向深度有限时，两者都亏损。将残余头寸持有到结算会突破原回撤界。为这种失效预留资金会改变可进入的市场。这些是指定合约下的计算实验，不能据此估计市场盈利能力。",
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
    }
  ],

  engines: [
    {
      "id": "F01",
      "package": "bw_precond",
      "version": "3.10.0",
      "wheel_name": "bw_precond-3.10.0-py3-none-any.whl",
      "wheel_sha256": "733c7f8167c0c966c98d179766a0a7fc26f96e7f2628af4b1c06e4a185cd29dc",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/bw_precond-3.10.0-py3-none-any.whl",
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
      "purpose": "Calibrate dual preconditioners and measure grouped FP4 rounding error.",
      "purpose_zh": "校准对偶预条件器，测量分组 FP4 舍入误差。",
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
      "tier_en": "Practical Gain Verified",
      "tier_zh": "已有明确实测工程增益",
      "replaces_en": "Compresses a language model to 4 bits so it can use less memory and generate text faster. The baselines are Apple MLX’s default packing, QuaRot and SmoothQuant.",
      "replaces_zh": "把大模型压到 4 位，减少内存占用、加快文字生成。对照苹果 MLX 默认打包、QuaRot 和 SmoothQuant。",
      "what_changed_en": "Rounding can erase small weights. Before compression, cs_diag scales inputs and weights in opposite directions, and bw_dkron balances groups with two small matrices. On Macs, bw_mlx tests which scale best preserves each block, with no extra math during generation.",
      "what_changed_zh": "直接舍入可能把小权重抹成零。压缩前，cs_diag 把输入放大、权重按相同比例缩小，或反过来调整；bw_dkron 用两个小矩阵分组调整。Mac 版 bw_mlx 会逐块试出误差更小的刻度，生成时不增加计算量。",
      "tangible_gain_en": "M4 Pro · Qwen2.5-3B · bw_mlx v0.3.0: peak memory fell 67.7% to 72.4% (BF16 6.19 GB → 1.71 to 2.00 GB). MXFP4 bw_fold decoded at 39.30 vs 18.27 tokens/s (2.15×).\nFor prediction quality, the three choices below beat both MLX defaults and SmoothQuant in their own formats. Lower perplexity is better. Arrows start at the MLX default; percentages show how much of the gap to BF16 closed.\nNVFP4 · nvfp4_e4m3_clip (1.74 GB on disk, 5.5 s setup, max κ = 1.0): WikiText-2 (WT2) 15.71 → 14.71 (50.1%); Python 2.54 → 2.42 (52.1%).\nAffine · bw_fold (1.93 GB): WT2 15.78 → 15.06 (≈35%); Python 2.49 → 2.42 (≈40%).\nMXFP4 · mxfp4_e8m0_clip (1.64 GB, 5.4 s setup, max κ = 1.0): WT2 17.04 → 16.10 (28.3%); Python 2.87 → 2.66 (37.9%).\nSeparate 3B MXFP4 replay (Track E, W4A4): cs_diag took 6.32 s to calibrate. Five-task accuracy rose from 57.39% (QuaRot) to 60.65%, cutting the gap to BF16 (62.16%) by 68.3%, from 4.77 to 1.51 points.\nCPU rounding test on Gaussian blocks: switching from max to RMS cut squared error 4.0% for MXFP4 (0.0132187623 → 0.0126931777) but raised it 34.1% for unit-gain NVFP4 (0.0090452628 → 0.0121325674 or 0.0121323313).",
      "tangible_gain_zh": "M4 Pro · Qwen2.5-3B · bw_mlx v0.3.0：峰值内存从未压缩时的 6.19 GB（BF16）降到 1.71 至 2.00 GB，节省 67.7% 至 72.4%。用 MXFP4 的 bw_fold，每秒生成 39.30 个词元，达到原来 18.27 个的 2.15 倍。\n以下三种方案的预测都比同格式的 MLX 默认打包和 SmoothQuant 更准。困惑度越低越好，箭头从 MLX 默认值起算，百分比表示缩小了多少与 BF16 的差距。\nNVFP4 · nvfp4_e4m3_clip（权重文件 1.74 GB，校准 5.5 秒，最大 κ = 1.0）：维基文本 WT2 15.71 → 14.71（50.1%），Python 代码 2.54 → 2.42（52.1%）。\nAffine · bw_fold（1.93 GB）：WT2 15.78 → 15.06（约 35%），Python 2.49 → 2.42（约 40%）。\nMXFP4 · mxfp4_e8m0_clip（1.64 GB，校准 5.4 秒，最大 κ = 1.0）：WT2 17.04 → 16.10（28.3%），Python 2.87 → 2.66（37.9%）。\n另做 3B MXFP4 整模回放（Track E，权重和激活均为 4 位）：cs_diag 校准用时 6.32 秒。五项平均准确率从 QuaRot 的 57.39% 提高到 60.65%，与 BF16（62.16%）的差距从 4.77 缩到 1.51 个百分点，缩小 68.3%。\nCPU 高斯分块测试：把最大值缩放换成均方根缩放，MXFP4 均方误差降低 4.0%（0.0132187623 → 0.0126931777），单位增益下的 NVFP4 反而升高 34.1%（0.0090452628 → 0.0121325674 或 0.0121323313）。",
      "gap_en": "The three methods that improved prediction quality generated text more slowly than their MLX defaults. Block error alone predicts neither quality nor speed. Three methods failed in the 3B MXFP4 replay and were retired (bw_shared_full, bw_dlr64, fisher_bw_shared). Hadamard rotation missed the 0.02 CPU BF16 tolerance; GPTQ overfit the 128-token sample. No NVIDIA CUDA or Blackwell kernels yet.",
      "gap_zh": "上面三种预测更准的方案，生成速度都慢于同格式的 MLX 默认打包。分块误差不能预示整模质量或速度。3B MXFP4 回放中，bw_shared_full、bw_dlr64、fisher_bw_shared 严重失准，已停用。Hadamard 旋转未通过 CPU 上容差为 0.02 的 BF16 对照，GPTQ 在 128 个词元上过拟合。尚无 NVIDIA CUDA 或 Blackwell 内核。",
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
      "track_e_title_en": "Separate M4 Pro GPU End-to-End W4A4 QDQ Evaluation (Track E, outside locked CPU monograph Table 1)",
      "track_e_title_zh": "独立 M4 Pro GPU 端到端 W4A4 量化回放（Track E，不属于锁定的 CPU 专著表 1）",
      "track_e_source": "bw_flagship_results.json",
      "track_e_sha256": "46b1a920ec621ff2e9cc3f49cfbd8de08276e67f92afc5ab909310614c6d508f",
      "track_d_source": "SUMMARY_D.md",
      "track_d_sha256": "46af9bbaef81815e1d4b45f6febc0a1100ffc08532f0097e1dee489ef66a4da2",
      "reading_en": "On 3B MXFP4, cs_diag had the highest five-task average accuracy among 4-bit runs. bw_dkron gave the lowest perplexity on both text and code. On 3B NVFP4 it still led 4-bit perplexity, but its 59.16% accuracy trailed both QuaRot and SmoothQuant.",
      "reading_zh": "3B 的 MXFP4 测试中，cs_diag 的五项平均准确率在 4 位方案中最高，bw_dkron 在文本和代码上的困惑度最低。换成 NVFP4 后，bw_dkron 的两项困惑度仍是 4 位方案中最低的，但准确率 59.16% 低于 QuaRot 和 SmoothQuant。",
      "failure_en": "Why test the whole model? On fixed WikiText inputs, bw_shared_full had a lower median error across 252 isolated projections than cs_diag (0.00944 vs 0.00969). In the full model each layer receives earlier rounding errors, and WikiText-2 perplexity reversed: 389.38 vs 9.12. The shared run mixes full, low-rank and Kronecker transforms; this comparison does not isolate a single cause.",
      "failure_zh": "为什么要测整模？固定维基文本输入，单独测 252 个投影，bw_shared_full 的误差中位数比 cs_diag 低（0.00944 对 0.00969）。整模运行时，后层接收的输入已带有前层的舍入误差，维基文本困惑度反而是 389.38 对 9.12。共享方案混用了全矩阵、低秩和克罗内克变换，无法把失效归因于某一种变换。",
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
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/kv_geom_cache-0.4.0-py3-none-any.whl",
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
      "limit_en": "Geom4 loses to KIVI4 on the earlier trace. Lower test error does not imply faster decoding.",
      "limit_zh": "较早轨迹上 Geom4 落后于 KIVI4。测试误差更低不代表解码更快。",
      "tier": 2,
      "tier_en": "Conditional Prototype",
      "tier_zh": "特定条件见效的研究原型",
      "replaces_en": "Compresses the memory a language model keeps during a long chat. Compares two ways to store that memory (the KV cache) in 4 bits: Geom4 and KIVI4.",
      "replaces_zh": "压缩大模型在长对话中保存的上下文（KV 缓存），比较 Geom4 和 KIVI4 两种 4 位存法。",
      "what_changed_en": "Geom4 adjusts the keys used to find past words and sets a separate range for each group of stored values. It checks the output after the model reads them back.",
      "what_changed_zh": "Geom4 调整用来查找上下文的键，再按组给要存的值选取合适的范围。最后让模型读回缓存，看输出偏了多少。",
      "tangible_gain_en": "On the 8,192-token test, Geom4 cut mean squared output error by 52.8% vs KIVI4 (0.0009585157 → 0.0004520981).",
      "tangible_gain_zh": "回放 8,192 个词元的测试记录时，Geom4 比 KIVI4 的输出均方误差低 52.8%（0.0009585157 → 0.0004520981）。",
      "gap_en": "On an earlier recording of the same length, error rose 23.7% (0.001074914 → 0.001329766). This test does not show better recall, lower memory use or faster replies.",
      "gap_zh": "换一份同样长的早期记录，误差反而高 23.7%（0.001074914 → 0.001329766）。测试不能证明模型找得更准、占用更少内存或回复更快。"
    },
    {
      "id": "A02",
      "package": "cheby_muon",
      "version": "0.4.0",
      "wheel_name": "cheby_muon-0.4.0-py3-none-any.whl",
      "wheel_sha256": "48e883a96099d1940567060dd7c28ccd0e5e719729d4f6bba15681cfc37e40d8",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/cheby_muon-0.4.0-py3-none-any.whl",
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
      "boundaries_en": "Use on dense CPU matrices with meaningful noise estimates. Cheby trails Gate and AdamW on C-noisy-0 and trails Pure on D; D is a controlled quadratic, not language-model training.",
      "boundaries_zh": "适用于能可靠估计噪声的稠密 CPU 矩阵。Cheby 在 C-noisy-0 上落后于 Gate 和 AdamW，在 D 上落后于 Pure；D 是受控二次问题，不能代表语言模型训练。",
      "quickstart_py": "import torch\nfrom cheby_muon import ChebySoftPolarMuon\n\ntorch.manual_seed(7)\nw = torch.nn.Parameter(torch.eye(16))\nopt = ChebySoftPolarMuon([w], noise_estimator=\"split\")\na, b = torch.randn_like(w), torch.randn_like(w)\nw.grad = (a + b) / 2\nopt.step(split_grads={w: (a, b)})\nprint(w.detach().norm().item())",
      "verification_summary_en": "Table 16 · C0 and D checked against a02_certificate.json (results.round3.cells). Archived release pytest: 115 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Table 16 · C0 and D 已与 a02_certificate.json（results.round3.cells）核对。归档发布版 pytest 通过 115 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a02_cheby_muon_bench.svg",
      "limit_en": "Cheby trails Gate and AdamW on C0 and Pure on D. These tests do not measure language model training.",
      "limit_zh": "Cheby 在 C0 上落后于 Gate 和 AdamW，在 D 上落后于 Pure。未测试语言模型训练。",
      "tier": 2,
      "tier_en": "Conditional Prototype",
      "tier_zh": "特定条件见效的研究原型",
      "replaces_en": "Filters noise from proposed changes to a model’s weights during training. It modifies the Muon update and compares it with AdamW.",
      "replaces_zh": "给模型训练中的权重更新降噪，减少偶然波动造成的干扰。以 Muon 的矩阵更新为基础，对照 AdamW。",
      "what_changed_en": "Cheby splits each batch in half. If the halves point in different directions, it uses that disagreement to damp the least reliable parts of the update.",
      "what_changed_zh": "Cheby 把同一批样本分成两半，各算一次该怎样改权重。两份结果分歧越大，更新时就越要削弱不可靠的方向。",
      "tangible_gain_en": "On test D, Cheby cut squared error by 61.3% vs AdamW (0.61776 → 0.23879). Pure still won at 0.19951. Gate scored 0.59452 and Raw 0.89692.\nOn noisy C0, Cheby raised mean squared error by 4.5% vs AdamW (0.13323 → 0.13926). Gate did best at 0.11963; Raw scored 0.15193 and Pure 0.16763.",
      "tangible_gain_zh": "任务 D：Cheby 比 AdamW 的平方误差低 61.3%（0.61776 → 0.23879），但 Pure 更低（0.19951）。Gate 为 0.59452，Raw 为 0.89692。\n含噪任务 C0：Cheby 比 AdamW 的均方误差高 4.5%（0.13323 → 0.13926）。Gate 最低（0.11963），Raw 为 0.15193，Pure 为 0.16763。",
      "gap_en": "These are controlled CPU tests on dense matrices. D is a quadratic problem. The filter needs a reliable noise estimate; neither test demonstrates faster language model training.",
      "gap_zh": "测试在 CPU 上用稠密矩阵完成，D 是受控二次问题。滤波要靠可靠的噪声估计，两项测试都没证明大模型训练能提速。"
    },
    {
      "id": "A03",
      "package": "lambert_rlvr",
      "version": "0.3.0",
      "wheel_name": "lambert_rlvr-0.3.0-py3-none-any.whl",
      "wheel_sha256": "bcd425a462e936f9ba4b853dd4dd4eec0208162600a9cfd057a8a5bf1f66461f",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/lambert_rlvr-0.3.0-py3-none-any.whl",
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
      "boundaries_en": "Use when the verifier score has been calibrated. Early stopping trails full ranking here; the native code syntax proxy cannot distinguish mixed pools. Replay is not an online training gain.",
      "boundaries_zh": "适合验证分数已校准的场景。这里提前停止的通过率低于完整排序；原生代码语法代理无法区分混合候选池。回放结果不能当作在线训练收益。",
      "quickstart_py": "from lambert_rlvr import Rates, bellman\n\nrates = Rates(p=0.9, e=0.15, q=0.1)\nrisk, actions = bellman(6, rates)\nprint(float(risk), len(actions))",
      "verification_summary_en": "Table 6 · math-native checked against a03_certificate.json (tables.bootstrap). Archived release pytest: 73 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Table 6 · math-native 已与 a03_certificate.json（tables.bootstrap）核对。归档发布版 pytest 通过 73 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a03_lambert_rlvr_bench.svg",
      "limit_en": "Early stopping saves checks but passes less often than full ranking in this replay.",
      "limit_zh": "本次回放中，提前停止减少了核验次数，但通过率低于完整排序。",
      "tier": 1,
      "tier_en": "Practical Gain Verified",
      "tier_zh": "已有明确实测工程增益",
      "replaces_en": "Chooses one AI answer while trying to check fewer candidates than full ranking (Best-of-N).",
      "replaces_zh": "从 AI 给出的多个答案里选一个，尽量比全部打分再排名（Best-of-N）少做几次核验。",
      "what_changed_en": "Instead of fixing the number of checks, LLR-early reads scores one at a time and stops when the evidence is strong enough to choose.",
      "what_changed_zh": "LLR-early 每验一个答案，就根据已有评分判断能否做出选择。把握够了就停，不必每次都验完整批。",
      "tangible_gain_en": "On replayed math questions, early stopping used 28.75% fewer checks per question (16.00 → 11.40). The pass rate fell 0.99 percentage points (33.47% → 32.48%).\nChecking just the first 8 gave 32.41%. BoN-1 passed 29.74% with 16 checks.",
      "tangible_gain_zh": "回放数学题时，提前停止让每题平均核验次数减少 28.75%（16.00 → 11.40），代价是通过率下降 0.99 个百分点（33.47% → 32.48%）。\n只看前 8 个答案也能达到 32.41%。另一对照 BoN-1 每题核验 16 次，通过率为 29.74%。",
      "gap_en": "Scores need calibration. A syntax check alone could not tell mixed groups of code answers apart. Offline replay does not establish faster service or better training.",
      "gap_zh": "先要校准评分。只看代码语法，分不出混合候选组的好坏。离线回放无法证明线上响应更快或训练效果更好。"
    },
    {
      "id": "A04",
      "package": "geom_stabilizer",
      "version": "0.3.0",
      "wheel_name": "geom_stabilizer-0.3.0-py3-none-any.whl",
      "wheel_sha256": "df3b9378ad684fed8bc99fc2d54091271c4e1bfadab3f361b5f1714d9f67e6eb",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/geom_stabilizer-0.3.0-py3-none-any.whl",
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
      "boundaries_en": "Use with both prediction and concentration metrics. At high initial gain the guard reduces majority rows from 21,096 to 990 but raises perplexity. On ordinary data it trails unguarded QK-Norm.",
      "boundaries_zh": "应同时观察预测质量和注意力集中度。初始增益高时，保护机制把过半权重行数从 21,096 降到 990，却提高了困惑度；在常规数据上也没有超过无保护的 QK-Norm。",
      "quickstart_py": "import torch\nfrom geom_stabilizer import LearnedSafeQKNormGuard\n\ntorch.manual_seed(7)\nguard = LearnedSafeQKNormGuard(num_heads=2)\nx = torch.randn(1, 2, 16, 8)\ny, weights = guard(x, x, x, is_causal=True, need_weights=True)\nprint(y.shape, weights[0, 0, -1].max().item())",
      "verification_summary_en": "Tables 2–3 · N = 2048 checked against a04_certificate.json (rows.context / stress). Archived release pytest: 112 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Tables 2–3 · N = 2048 已与 a04_certificate.json（rows.context / stress）核对。归档发布版 pytest 通过 112 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a04_geom_stabilizer_bench.svg",
      "limit_en": "At high gain, the guard reduces attention peaks but raises perplexity.",
      "limit_zh": "初始增益高时，保护机制减少了注意力过度集中的行数，但提高了困惑度。",
      "tier": 1,
      "tier_en": "Practical Gain Verified",
      "tier_zh": "已有明确实测工程增益",
      "replaces_en": "Limits how much attention a model gives to one word. Compares a learned limit with standard attention scaling (QK-Norm) and a fixed cap.",
      "replaces_zh": "减少模型只盯着一个词、忽略其他上下文的情况。对照常规的注意力归一化（QK-Norm）和固定上限。",
      "what_changed_en": "The model learns how strongly to amplify attention scores. Limiting that amplification makes it harder for one token to take most of the weight.",
      "what_changed_zh": "让模型自己学会把注意力分数放大到什么程度。限制放大幅度后，单个词元就不容易占走大半权重。",
      "tangible_gain_en": "Under stress, the number of rows where one token took over half the weight fell 95.3% (QK-8: 21,096 → Learned-8: 990 out of 55,296). But prediction got worse: perplexity rose 5.0% (25.6828 → 26.9718).\nNormally, all three methods had 0 such rows out of 27,648. Perplexity was 23.3636 for QK-Norm, 23.3749 for the learned limit and 23.6273 for the fixed cap.",
      "tangible_gain_zh": "高增益压力测试共 55,296 行，单个词元权重过半的行数减少 95.3%（QK-8 的 21,096 行 → Learned-8 的 990 行）。但预测变差了，困惑度升高 5.0%（25.6828 → 26.9718）。\n常规测试的 27,648 行里，三种方法都没有过半的情况。困惑度以原版 QK-Norm 最低（23.3636），其次是学出的上限（23.3749）和固定上限（23.6273）。",
      "gap_en": "The guard controls extreme attention, not prediction accuracy. Check both before using it, especially when unguarded QK-Norm already works well.",
      "gap_zh": "限制注意力峰值不保证预测更准。要同时看两项指标，尤其是原版 QK-Norm 已经表现良好时。"
    },
    {
      "id": "A05",
      "package": "skip_cayley_ssm",
      "version": "0.3.0",
      "wheel_name": "skip_cayley_ssm-0.3.0-py3-none-any.whl",
      "wheel_sha256": "eb5a91e5ed1d9f4218576d095c0777d0a5782893a4d98816885d3617547c69a1",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/skip_cayley_ssm-0.3.0-py3-none-any.whl",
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
      "boundaries_en": "Use this comparison for a discrete simplex alphabet only. Once a lossless index fits more values, pure KV beats the hybrid. Do not extrapolate to continuous values, learned bindings or arbitrary delays.",
      "boundaries_zh": "该比较仅适用于离散单纯形取值。无损索引使缓存能容纳更多值后，纯 KV 超过混合方案。不能外推到连续值、学习得到的绑定或任意延迟。",
      "quickstart_py": "import torch\nfrom skip_cayley_ssm import SkipCayleyHybridBlock\n\ntorch.manual_seed(7)\nlayer = SkipCayleyHybridBlock(d_model=16, num_heads=2, cache_size=4)\ny, state = layer(torch.randn(1, 12, 16), return_state=True)\nprint(y.shape, state.memory.shape)",
      "verification_summary_en": "Prefix budget / simplex · N=24, D=0 checked against a05_certificate.json (analysis.storage.simplex/24/0/early). Archived release pytest: 63 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Prefix budget / simplex · N=24, D=0 已与 a05_certificate.json（analysis.storage.simplex/24/0/early）核对。归档发布版 pytest 通过 63 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a05_skip_cayley_ssm_bench.svg",
      "limit_en": "Pure KV wins when lossless indexing fits more values from the finite alphabet.",
      "limit_zh": "仅限离散取值。无损索引让缓存容纳更多值后，纯 KV 胜出。",
      "tier": 2,
      "tier_en": "Conditional Prototype",
      "tier_zh": "特定条件见效的研究原型",
      "replaces_en": "Decides what a model should remember exactly and what it can summarize when memory is limited. Compares a fixed KV cache with a mix of cache and running summary.",
      "replaces_zh": "内存有限时，决定哪些内容原样记住、哪些只留摘要。对比纯键值缓存（KV）和缓存加滚动摘要两种存法。",
      "what_changed_en": "Each selected entry goes into the cache unchanged. The summary skips that entry entirely, so the two stores do not spend the same budget remembering it twice.",
      "what_changed_zh": "选中的条目原样存进缓存，更新摘要时直接跳过。这样，同一条信息就不会在两处重复占用空间。",
      "tangible_gain_en": "With full precision, H8 cut mean squared error by 30.6% vs KV13 (0.4583 → 0.3181); H4 scored 0.3420.\nWith lossless indexing, the cache alone held more entries and won. PH11 had 4.5% more error than PK19 (0.20833 → 0.21762); PH5 scored 0.31118.",
      "tangible_gain_zh": "用全精度存储时，混合方案 H8 比纯缓存 KV13 的均方误差低 30.6%（0.4583 → 0.3181），H4 为 0.3420。\n改用无损索引，纯缓存装得下更多条目，反而胜出。混合方案 PH11 比纯缓存 PK19 误差高 4.5%（0.20833 → 0.21762），PH5 为 0.31118。",
      "gap_en": "The test used a fixed set of possible values with no delay. It does not cover continuous values, learned associations or arbitrary delays.",
      "gap_zh": "这次测试只用一组事先给定的离散值，没有延迟。连续取值、模型自己学出的关联和不同延迟都要另测。"
    },
    {
      "id": "A06",
      "package": "tri_quant",
      "version": "0.2.1",
      "wheel_name": "tri_quant-0.2.1-py3-none-any.whl",
      "wheel_sha256": "0f6319beff31fb8fde4069bdb1129d29960f1e792801f71152430fa392fe138b",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/tri_quant-0.2.1-py3-none-any.whl",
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
      "tier_en": "Diagnostic & Pitfall Audit",
      "tier_zh": "避坑诊断与负面证伪工具",
      "replaces_en": "Finds where compressing a text generator’s weights breaks its predictions. The baseline rounds each weight to the nearest available value (RTN).",
      "replaces_zh": "找出压缩模型权重时，究竟改了哪一步让文字预测失准。对照方法是把每个权重直接舍入到最近的可用值（RTN）。",
      "what_changed_en": "It balances three linked matrices before rounding, then swaps one part of the decoder at a time. That separates errors in finding information from errors in passing it on.",
      "what_changed_zh": "先调整三个相连矩阵的尺度，再一次只换一个部件，看问题出在查找信息，还是传递查到的内容。",
      "tangible_gain_en": "On 12 articles, changing only how the model looks up words (Q/K) barely improved perplexity (18.16 → 18.11, down 0.28%). Changing only how it passes on values (V/O) sent it to 5528.22, about 304× the baseline.\nThe feed-forward layer alone scored 18.42, attention alone 4395.83 and the full change 6482.26. Lower is better.",
      "tangible_gain_zh": "在 12 篇文章上，只改查询和键（Q/K），困惑度仅降低 0.28%（18.16 → 18.11）。只改值和输出（V/O），困惑度却升到 5528.22，约为原来的 304 倍。\n只换前馈层为 18.42，只换注意力模块为 4395.83，全部替换为 6482.26。这项指标越低越好。",
      "gap_en": "Matching the original matrix product before rounding did not protect the final output. This CPU simulation diagnoses failures; it does not measure hardware speed.",
      "gap_zh": "舍入前矩阵乘积不变，也不能保证压缩后的模型还能正常预测。这里只用 CPU 模拟定位问题，没测硬件速度。"
    },
    {
      "id": "A07",
      "package": "dyadic_muon",
      "version": "0.3.0",
      "wheel_name": "dyadic_muon-0.3.0-py3-none-any.whl",
      "wheel_sha256": "960263e90741c3bcf6a56430bb7d9e149a3b53029eafab86b245efd2b65c6689",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/dyadic_muon-0.3.0-py3-none-any.whl",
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
      "boundaries_en": "Use for CPU simulation, not hardware speed claims. Full beats Cheap in mean on Alice but loses on Austen; the paired intervals for this comparison include zero on both texts. BSR beats Full on Austen.",
      "boundaries_zh": "用于 CPU 模拟，不能据此声称硬件提速。Full 的均值在 Alice 上优于 Cheap，在 Austen 上落后；两组配对区间均包含零。Austen 上 BSR 也优于 Full。",
      "quickstart_py": "import torch\nfrom dyadic_muon import DyadicMuon\n\ntorch.manual_seed(7)\nw = torch.nn.Parameter(torch.eye(16))\nopt = DyadicMuon([w], fmt=\"BF16\")\nw.grad = torch.randn_like(w)\nopt.step()\nprint(opt.memory())",
      "verification_summary_en": "Held-out Alice / Austen · test checked against a07_certificate.json (tables.Alice / Austen). Archived release pytest: 65 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Held-out Alice / Austen · test 已与 a07_certificate.json（tables.Alice / Austen）核对。归档发布版 pytest 通过 65 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a07_dyadic_muon_bench.svg",
      "limit_en": "Full trails Cheap on Austen. Both paired intervals include zero.",
      "limit_zh": "Full 在 Austen 上落后于 Cheap，两组配对区间均包含零。",
      "tier": 2,
      "tier_en": "Conditional Prototype",
      "tier_zh": "特定条件见效的研究原型",
      "replaces_en": "Tests whether a model can store past training updates in fewer bits without hurting predictions. Compares full-precision Muon with several ways to correct rounding errors.",
      "replaces_zh": "测试训练时能否用更少的位数记住以往的更新方向（动量），又不影响预测。对照全精度 Muon 和几种舍入误差修正方法。",
      "what_changed_en": "It tests what happens when you compress the update history separately from the weights. Full adds one check to the simpler Cheap method: how many independent directions remain after compression?",
      "what_changed_zh": "把压缩动量和压缩权重分开测。比起简化修正（Cheap），完整修正（Full）多查一步：压缩后还保留了多少个相互独立的更新方向？",
      "tangible_gain_en": "Switching from Cheap to Full lowered prediction loss on Alice by 0.59% (2.2612 → 2.2478 nats) but raised it on Austen by 0.34% (2.2390 → 2.2467).\nFor comparison, losses on Alice and Austen respectively were 2.2442 and 2.2176 for FP32, 2.2448 and 2.2085 for BSR, and 2.2522 and 2.2486 for NoRank.",
      "tangible_gain_zh": "从 Cheap 换成 Full，Alice 文本的预测损失降低 0.59%（2.2612 → 2.2478 纳特），Austen 文本却升高 0.34%（2.2390 → 2.2467）。\n按 Alice、Austen 的顺序，全精度 FP32 的损失是 2.2442、2.2176，BSR 是 2.2448、2.2085，NoRank 是 2.2522、2.2486。",
      "gap_en": "Both ranges for the paired differences include zero. Full has no clear advantage over Cheap, and BSR did better on Austen. CPU simulation alone cannot show hardware speedups.",
      "gap_zh": "两组配对差值的区间都包含零，Full 对 Cheap 没有稳定优势，在 Austen 上还不如 BSR。CPU 模拟也不能证明硬件提速。"
    },
    {
      "id": "A08",
      "package": "tt_shampoo",
      "version": "0.3.3",
      "wheel_name": "tt_shampoo-0.3.3-py3-none-any.whl",
      "wheel_sha256": "88b30145f6110315ed8dd7cf18f10d2caf2a54a3081a3a134e9a22c5590c2f9f",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/tt_shampoo-0.3.3-py3-none-any.whl",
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
      "tier_en": "Diagnostic & Pitfall Audit",
      "tier_zh": "避坑诊断与负面证伪工具",
      "replaces_en": "Tests whether recent training steps tell a model how far to move in each direction, as the Shampoo optimizer tries to do.",
      "replaces_zh": "根据最近几次训练的结果，估计每个方向上该走多大一步，检验 Shampoo 优化器这类做法何时会失灵。",
      "what_changed_en": "It breaks the calculation into smaller pieces. Comparing estimates from past updates with the known answers in a test problem reveals whether the estimates are good enough.",
      "what_changed_zh": "把调节步长的计算拆成几个小部分。先直接用测试题给出的正确值，再换成从近期梯度估出的值，看差距出在哪里。",
      "tangible_gain_en": "With known values, both methods hit the target in 30/40 trials (75%); average final loss ratios were 0.000101 (Known) and 0.000163 (KnownRMS).\nWith estimated values, rescaling the step cut the average final ratio by 79.8% (Fit 0.555 → FitRMS 0.112), yet both hit the target in 0/40 trials.",
      "tangible_gain_zh": "用已知值时，两种方法各有 30/40 次达标（75%）。平均最终损失比为 0.000101（Known）和 0.000163（KnownRMS）。\n换成估计值后，调整步长让平均最终损失比降低 79.8%（Fit 0.555 → FitRMS 0.112），但两种方法都是 0/40 次达标。",
      "gap_en": "The known answers are a diagnostic reference only. These controlled quadratic tests do not show an improvement in neural network training.",
      "gap_zh": "已知值只用来排查问题。受控二次问题上的结果，不能证明这套做法能改善神经网络训练。"
    },
    {
      "id": "A09",
      "package": "ultrametric_router",
      "version": "0.4.0",
      "wheel_name": "ultrametric_router-0.4.0-py3-none-any.whl",
      "wheel_sha256": "f89fadba1d034a74443b794e4f98849918ced4fe0f5536eb3162f54518c7bfe1",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/ultrametric_router-0.4.0-py3-none-any.whl",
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
            "Not reported"
          ],
          [
            "A",
            "Trace · 轨迹",
            "MSE",
            "0.00485",
            "Not reported"
          ],
          [
            "A",
            "Query · 逐查询",
            "MSE",
            "0.00515",
            "Not reported"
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
      "boundaries_en": "Use for offline comparisons. No sparse path earned its CPU cost. In Study B the three-step MoE controller worsens load CV by +0.07688 versus one step (95% paired interval 0.05104 to 0.10273).",
      "boundaries_zh": "适合离线比较。所有稀疏路径都未抵消 CPU 成本。研究 B 中，三步 MoE 控制器相对一步使负载变异系数恶化 +0.07688（95% 配对区间 0.05104 至 0.10273）。",
      "quickstart_py": "import torch\nfrom ultrametric_router import UltrametricMoERouter\n\ntorch.manual_seed(7)\nrouter = UltrametricMoERouter(dim=16, num_experts=8, top_k=2)\nids, weights = router(torch.randn(32, 16))\nprint(torch.bincount(ids.flatten(), minlength=8))",
      "verification_summary_en": "Study A quality / B intervals checked against a09_certificate.json (results.decision.A / B). Archived release pytest: 77 passed. CPU example checked separately against the local wheel.",
      "verification_summary_zh": "Study A quality / B intervals 已与 a09_certificate.json（results.decision.A / B）核对。归档发布版 pytest 通过 77 项。CPU 示例另用本地 wheel 验证。",
      "chart_site_path": "assets/charts/a09_ultrametric_router_bench.svg",
      "limit_en": "No sparse path justified its CPU cost. Three feedback steps worsened load balance.",
      "limit_zh": "离线对照中，稀疏路径未能抵消 CPU 成本，三步反馈加剧了负载不均。",
      "tier": 3,
      "tier_en": "Diagnostic & Pitfall Audit",
      "tier_zh": "避坑诊断与负面证伪工具",
      "replaces_en": "Tests which parts of earlier text to read and how to divide work among specialist models. The comparisons use a fixed reading rule and direct assignment.",
      "replaces_zh": "测试怎样少读上文、怎样把任务均匀分给不同的专家模型。对照固定读取规则和直接分派任务的方式。",
      "what_changed_en": "One test lets each query choose which earlier words to read. A separate test uses a tree to assign work and feeds back how busy each expert is.",
      "what_changed_zh": "一组测试让模型每次查询时自己挑选要读的上文。另一组把任务逐层分给专家，再根据各自的忙闲程度调整分派。",
      "tangible_gain_en": "At 64 reads, choosing per query raised mean squared error by 22.9% vs a fixed rule (0.00419 → 0.00515). The trace-based rule scored 0.00485.\nWorkloads also became less even. Three feedback steps vs one raised load variation by 0.07688 (95% interval 0.05104 to 0.10273). Compared with direct assignment, one step added 0.00654 (95% interval -0.01051 to 0.02359) and three added 0.08343 (0.06171 to 0.10514).",
      "tangible_gain_zh": "同样读 64 行，逐次挑选比固定规则的均方误差高 22.9%（0.00419 → 0.00515），按历史记录挑选为 0.00485。\n专家忙闲差距也变大了。反馈从一步增到三步，负载变异系数增加 0.07688（95% 区间 0.05104 至 0.10273）。与直接分派相比，一步增加 0.00654（95% 区间 -0.01051 至 0.02359），三步增加 0.08343（0.06171 至 0.10514）。",
      "gap_en": "In offline tests, reading less did not offset the extra CPU work. More feedback made the imbalance worse. Only the workload study reported intervals.",
      "gap_zh": "离线测试中，少读上文省下的计算抵不过额外的 CPU 开销，增加反馈还加剧了负载不均。只有分派任务的实验报告了区间。"
    },
    {
      "id": "A10",
      "package": "arb_tensor_engine",
      "version": "0.3.0",
      "wheel_name": "arb_tensor_engine-0.3.0-py3-none-any.whl",
      "wheel_sha256": "79b2fd3bdf1384317f6dc37556c241c6a83f31a14adbd6c75925b1a50bd91203",
      "release_download_url": "https://github.com/yoyo-wu98/mathematical-monographs/releases/download/v3.0.0/arb_tensor_engine-0.3.0-py3-none-any.whl",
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
      "tier_en": "Diagnostic & Pitfall Audit",
      "tier_zh": "避坑诊断与负面证伪工具",
      "replaces_en": "Simulates what happens to cash when only one side of a hedge trades. Standard backtests may assume every order goes through immediately.",
      "replaces_zh": "模拟对冲交易只成交一边时，最后还能剩多少钱。对照的是假定每笔订单都能立即成交的回测。",
      "what_changed_en": "It replays partial fills and delayed exits. One rule reserves funds for the orders together; the other uses past fills to decide how much to set aside.",
      "what_changed_zh": "逐笔回放部分成交和延迟平仓。联合规则把几笔订单放在一起算要预留多少钱，经验规则则参考以往成交情况。",
      "tangible_gain_en": "In the base simulation, the joint rule ended with 1.76% less cash than the empirical rule (22.19585 vs 22.59440). Instant delivery reversed the ranking: 3.62% more (29.93835 vs 28.89185).\nWith capped losses and delayed exits, both balances turned negative: -11.654 for the joint rule and -7.385 for the empirical rule.",
      "tangible_gain_zh": "基础模拟中，联合规则的期末现金比经验规则少 1.76%（22.19585 对 22.59440）。改为即时交割，联合规则反而多 3.62%（29.93835 对 28.89185）。\n延迟平仓且剩余损失封顶时，两种规则的余额都转负：联合规则为 -11.654，经验规则为 -7.385。",
      "gap_en": "These are simulated cash balances, not market returns. The tool uses synthetic orders and has no live exchange connection.",
      "gap_zh": "这里只比较模拟订单的现金余额，不能当作市场收益。工具没有接入实盘交易所。"
    }
  ],

  utilities: [
    {
      id: "U01",
      slug: "prune",
      package: "Prune",
      name_en: "AI cache cleaner",
      name_zh: "AI 缓存清理工具",
      version: "2.0.0",
      badge_en: "Desktop & CLI Tool · Open Source",
      badge_zh: "开源清理工具 · 免费使用",
      title_en: "Prune: Local Disk Cleaner for AI Coding & Desktop Apps",
      title_zh: "Prune：AI 软件缓存、旧草稿与历史对话清理工具",
      tagline_en: "A local disk cleaner built for AI coding and desktop apps: see what is eating your drive across 28 AI tools, then safely remove caches, old drafts, and unneeded chat histories.",
      tagline_zh: "专门清理 AI 软件磁盘占用的本地工具：一眼看清 Claude、Codex、Cursor、Trae、Kimi、DSH 等 28 类 AI 工具占了多少硬盘，安全清掉缓存、旧草稿和不需要的历史对话。",
      coverage_en: "Scans and cleans disk bloat across 28 AI tools (193 rules) on Windows, macOS, and Linux: Claude Code/Desktop, Codex, Cursor, Windsurf, Trae & TRAE SOLO, Antigravity, DeepSeek Harness (DSH), Kimi, WorkBuddy, Doubao Work, Ollama, Hugging Face models, and MCP caches.",
      coverage_zh: "专门清理 Windows、macOS、Linux 上 28 类常见 AI 工具（193 条规则）攒下的缓存、日志、旧版本与临时文件：覆盖 Claude Code/桌面版、Codex、Cursor、Windsurf、Trae 与 TRAE SOLO、Antigravity、DeepSeek Harness (DSH)、Kimi、WorkBuddy、豆包 Work、Ollama、Hugging Face 模型及 MCP 依赖缓存。",
      review_en: "Goes beyond basic cache deletion: detects superseded drafts and backups in any project folder (re-checking that the newer file is still intact before moving anything), and reviews past AI sessions across tools with secrets hidden so you, a local Ollama, an installed AI CLI, or your own API can judge which old chats are safe to drop.",
      review_zh: "不只清普通缓存：还能扫描任意输出目录，自动找出被新版取代的旧稿和备份（执行前再次核实新版完好）；并能跨工具列出全部历史 AI 会话，先自动遮掉密钥再展示摘要，支持自动扫描本机 Ollama、已装 AI 命令行或自定义 API 一起判断哪些旧对话不重要可以删。",
      interfaces_en: "Replaces manual folder hunting with three workflows: a visual local Web UI (size treemap + interactive file tree, light/dark themes), a structured CLI (--format agent-md, --ai-backends) with targeted scanning (~0.6s vs full-disk walks), and an 11-tool MCP server so your AI assistant can inspect usage and draft a clean plan for your approval.",
      interfaces_zh: "不用再手动翻隐藏目录找大文件，提供三种用法：可视化本机网页界面（面积占比图 + 文件树清单，点选清理）、支持定向速扫的结构化命令行（--format agent-md、--ai-backends），以及 11 工具 MCP 服务，直接对 Claude / Codex 说句话即可查占用并出清理预览。",
      safety_en: "Zero third-party packages (Python 3.10+ stdlib only). Moves items to Trash/Recycle Bin by default (never silently switches to permanent delete), ignores symlinks, protects login credentials, databases, and ~/WorkBuddy outputs, and requires explicit consent before reading chats or sending redacted summaries to any AI.",
      safety_zh: "仅靠系统自带 Python 3.10+ 即可运行，零第三方依赖。默认全部移入回收站或废纸篓，绝不偷偷改成永久删除；拒绝穿越软链接，严格保护登录凭证、数据库与 ~/WorkBuddy 用户产出目录；读取聊天或发送脱敏摘要给 AI 评估前都须手动二次同意。",
      repo: "https://github.com/yoyo-wu98/390_ai-cache-cleaner/tree/feat/five-tools-and-ai-review",
      pr: "https://github.com/suye0620/390_ai-cache-cleaner/pull/2",
      quickstart: [
        "git clone -b feat/five-tools-and-ai-review https://github.com/yoyo-wu98/390_ai-cache-cleaner.git",
        "cd 390_ai-cache-cleaner",
        "# Choose one command below / 下面的命令任选一条",
        "python3 tools/preview.py      # Demo with fake data / 用模拟数据演示",
        "python3 app.py --browser      # Open local Web UI / 打开本机网页",
        "python3 app.py --ai-backends  # List AI reviewers / 查看可用的 AI 评审工具",
        "python3 app.py --mcp          # Start MCP server / 启动 MCP 服务"
      ].join("\n"),
      demo: "assets/prune/demo.gif",
      previews: [
        "assets/prune/preview-ascii.png",
        "assets/prune/preview-light.png",
        "assets/prune/preview-sessions.png"
      ],
      mark: "assets/prune/mark.svg"
    }
  ],

  notes: [
    {
      num: "01",
      en: "Why an AI can miss its own mistakes",
      summary: "Self-training can reinforce an AI’s blind spots. Independent tests can reveal what it keeps missing.",
      title: "AI 自己教自己，为什么思路会越练越窄？",
      href: "notes/note1.html",
      date: "2026-12-28",
      desc: "AI 反复给自己的答案打分，思路可能越训越窄。独立测试和新实验能帮它发现盲点。",
      what: "Why might an AI that trains on its own answers get better at familiar questions but try fewer new ideas?",
      what_zh: "AI 反复用自己的答案训练自己（递归自改进，RSI），为什么熟题越做越稳，新解法却越来越少？",
      innovation: "When the same model writes the questions, answers them and grades them, it can keep rewarding familiar solutions and overlooking the same mistakes.",
      innovation_zh: "出题、答题、打分都由同一个模型包办，熟悉的解法容易反复得高分，原来看不出的错误也可能一轮轮漏过去。",
      gain: "Run the code, check the proof with an independent program or try a new experiment. Each can reveal something the model missed when grading itself.",
      gain_zh: "把代码放进真实环境跑测试，把证明交给独立程序核验，或做一次新实验。外部检验有机会暴露模型自评时漏掉的盲点。",
    },
    {
      num: "02",
      en: "When reliable answers crowd out new ideas",
      summary: "Sampling can broaden the search for answers. Training on the winners can narrow it again. When is another attempt worth the cost?",
      title: "大模型答得越稳，越难想出新解法吗？",
      href: "notes/note2.html",
      date: "2026-12-28",
      desc: "随机采样让模型多试几条路，只用高分答案做后训练又会收窄选择。多试多少次才划算？",
      what: "Why can a language model that answers more consistently become less likely to find an unusual solution?",
      what_zh: "让大模型稳妥作答和鼓励它大胆探索，为什么这两个目标常常打架？",
      innovation: "Picture a map of possible answers. Choosing randomly among likely next words opens up different paths. Training only on high-scoring answers can pull those paths back together, making rare solutions harder to reach.",
      innovation_zh: "把可能的答案想成地图上的点。生成时从几个候选词里随机抽一个，思路就能散开；后训练只学高分答案，点又挤到一起，少见的解法更难冒出来。",
      gain: "Separate brainstorming from checking. Test candidates independently and stop when the expected benefit of another try no longer covers the computing cost.",
      gain_zh: "把想点子和验答案分开。先多试几种解法，再用独立测试筛选。多试一次的预期收益抵不过算力成本时就停。",
    },
    {
      num: "03",
      en: "How 237 lines of Python and learned weights beat AlexNet",
      summary: "A small image classifier beat AlexNet on ImageNet-1K. The note asks how much built-in knowledge, computation and data quality matter alongside parameter count.",
      title: "237 行 Python 加上学到的权重，怎么赢了 AlexNet？",
      href: "notes/note3.html",
      date: "2026-12-28",
      desc: "小型图像分类器在 ImageNet-1K 上超过了 AlexNet。除了参数量，还要看写进代码的经验、推理算力和数据质量。",
      what: "Jiayi Weng reported 66.0% first-choice accuracy on ImageNet-1K, 9.5 points above AlexNet’s 56.5%. How did 237 lines of Python plus 62.18 MiB of learned weights do it?",
      what_zh: "Jiayi Weng 报告，237 行 Python 加上 62.18 MiB 学到的权重，在 ImageNet-1K 上首选类别的正确率为 66.0%，比 AlexNet 的 56.5% 高出 9.5 个百分点。秘诀在哪？",
      innovation: "The program already knows how to spot edges at different scales. That leaves less to learn. The note considers four resources: built-in rules, parameter count, computation per prediction and data quality.",
      innovation_zh: "程序里写好了怎样在不同尺度下找边缘，模型就少学一部分。看小模型的本事，要一起看写进代码的规则、参数量、每次推理的算力和数据质量。",
      gain: "Before adding parameters, test a known rule, cleaner data or extra reasoning steps. How far these can substitute for one another remains an open question.",
      gain_zh: "加参数前，可以先试试把已知规律写进程序、提高数据质量，或让模型多推理几步。各自能省下多少参数，还得靠实验验证。",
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
