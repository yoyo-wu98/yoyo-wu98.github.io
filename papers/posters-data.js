// Source keys are the manuscripts' label suffixes. Pairs are English / Chinese.
window.POSTERS = (() => {
  const m = String.raw;
  return [
    {
      question:["How far can log rank move when information variance is fixed?", "固定信息方差时，对数秩方差有多大的变化空间？"],
      setup:[m`Let $I=-\log f(X)$ and $Y$ be the log volume of higher density levels, filling ties uniformly. Normalize both variances by dimension.$$\displaystyle (x,y)=\frac1d(\mathrm{Var}\, I,\mathrm{Var}\, Y)$$`,
        m`令 $I=-\log f(X)$，$Y$ 为更高密度层体积的对数，同值处均匀随机填秩。两种方差都按维度归一化。$$(x,y)=\frac1d(\mathrm{Var}\, I,\mathrm{Var}\, Y)$$`],
      results:[
        ["omega","2.4",m`For log-concave profiles, $0\le x\le1$ and $y_P(x)\le y\le y_C(x)$ describe the entire region. Inside, $c+t$ and $\min(t,l)$ uniquely attain the respective bounds up to scale.`,
          m`对数凹轮廓的完整区域为 $0\le x\le1$ 且 $y_P(x)\le y\le y_C(x)$。内点横坐标处，下、上界分别由 $c+t$ 和 $\min(t,l)$ 唯一取得（相差尺度）。`],
        ["ratios","3.7",m`For $0<\mathrm{Var}\, I<\infty$, the infimum of $y/x$ is $m_c$ over critical classes $b=d\ge1$, but $m_f$ over unrestricted ordered densities.`,
          m`当 $0<\mathrm{Var}\, I<\infty$，$y/x$ 在临界类 $b=d\ge1$ 的并集上的下确界为 $m_c$，在无形状约束的有序密度上为 $m_f$。`]
      ],
      proof:["Randomized ranks → layer identities → quantile crossings → supporting slopes and interval bounds.","随机秩 → 分层恒等式 → 分位数交叉 → 支撑斜率与区间界。"],
      rows:[["$m_c$",".5057878659942669687523010483005850327214223"],["$m_f$",".5020338135803268394142461038579301730696144"]],
      qualifier:[m`Strict lower endpoints. Each width is $10^{-43}$.`,m`严格下端点，区间宽度均为 $10^{-43}$。`],
      open:[m`Is plateau loss still unique for root powers in $d\ge8$?`,m`在 $d\ge8$ 时，根幂轮廓的平台是否仍只失稳一次？`],
      diagram:["Plateau and cut envelopes","平台与截断包络"]
    },
    {
      title:["Fixed-Step Gradient Descent Minimax Recovery: Reversed Gram Cones, Finite-Horizon Chain 2 to 201, and an Unconditional Asymptotic Window [0.5317, 0.53691]","固定步长梯度下降的极小极大恢复：反序 Gram 锥、2 至 201 的有限时域链与无条件渐近窗口 [0.5317, 0.53691]"],
      question:["Can a gradient history beat the final iterate?","梯度记录能否改进末次迭代？"],
      setup:[m`Take $N$ steps of size $2/(1+q)$ on a 1-smooth, $q$-strongly convex objective, $0<q<1$. Start within one unit of the minimizer. No terminal query. Let $h_*$ be the least feasible reversed Gram parameter.$$h=\frac{1-q}{1+q},\quad c_N=N(1-h_*(N))$$`,
        m`对 1 光滑、$q$ 强凸的目标，以 $2/(1+q)$ 走 $N$ 步，$0<q<1$。初始距离至多为 1，不额外查询终点。令 $h_*$ 是反序 Gram 锥的最小可行参数。$$h=\frac{1-q}{1+q},\quad c_N=N(1-h_*(N))$$`],
      results:[
        ["chain","2.2",m`The thresholds strictly increase: $h_*(2)<\cdots<h_*(201)$. The supplied rational seed satisfies $0<h_*(14)-H_{14}<10^{-300}$.`,m`阈值严格递增：$h_*(2)<\cdots<h_*(201)$。有理种子满足 $0<h_*(14)-H_{14}<10^{-300}$。`],
        ["window","3.7",m`For sufficiently large $N$, the cone is feasible at $e^{-0.5317/N}$. For any fixed $a>53691/53170$, eventually $h_*(\lceil aN\rceil)>h_*(N)$.`,m`充分大的 $N$ 下，锥在 $e^{-0.5317/N}$ 处可行。固定 $a>53691/53170$，最终有 $h_*(\lceil aN\rceil)>h_*(N)$。`]
      ],
      proof:["Reverse the Gram matrix → rational separation → continuous flux bound → guarded sampling.","反序 Gram 矩阵 → 有理分离 → 连续通量界 → 带保护项的采样。"],
      rows:[[m`$\liminf c_N$`,"≥ 0.5317"],[m`$\limsup c_N$`,"≤ 0.53691"],["$h_*(14)$","> 0.9593840631459549"]],
      open:["Does strict increase survive the step from 201 to 202?","从 201 到 202 步，严格递增是否继续成立？"],
      diagram:["Reversal and the feasible band","反序与可行带"]
    },
    {
      question:["When does another draw stop improving expected utility?","多抽一次，期望效用何时不再增加？"],
      setup:[m`Choose fixed simplex weights for both Gaussian scores and quadratic penalties. With $a,b,c>0$ and unit error vectors $v_i$, measure squared distance to the error hull:$$m=\mathrm{dist}^2(0,\mathrm{conv}\{v_i\}).$$`,
        m`独立同分布的高斯提案中，评分与二次惩罚共享固定的单纯形权重。设 $a,b,c>0$，误差单位向量为 $v_i$，定义到误差凸包的距离平方：$$m=\mathrm{dist}^2(0,\mathrm{conv}\{v_i\}).$$`],
      results:[
        ["hull","2.2",m`Maximize the first optimal batch size over matched weights. As $m\downarrow0$, $\log N^*\sim a^4/(8c^2b^4m^4)$. At zero a cancelling mixture has no finite maximizer.`,
          m`对匹配权重最大化首次最优批量。当 $m\downarrow0$，$\log N^*\sim a^4/(8c^2b^4m^4)$。在零点，抵消混合无有限最大化解。`],
        ["inc","4.5",m`With one negative row sign on $W(3,3)$, $F$ is positive on the sphere but $\nu_{2j}(F)=-1/409600$ for $3\le j\le7$.`,
          m`在 $W(3,3)$ 上仅一行取负号，$F$ 在球面严格为正，但 $3\le j\le7$ 时 $\nu_{2j}(F)=-1/409600$。`]
      ],
      proof:["Tilt increments → convex projection. Signed expansion → spherical lift → pseudoexpectation plateau.","倾斜增量 → 凸投影。带符号扩张 → 球面提升 → 伪期望平台。"],
      rows:[["$W(3,3)$","40 × 4 = 160"],["SoS","6, 8, 10, 12, 14"],["$C_j$",m`$B+2jd_0\sqrt P+O(j^{-1})$`]],
      qualifier:["40 points, 40 lines. Service costs assume mandatory full slots.","40 点、40 线。服务成本按完整时槽强制计费。"],
      open:["What is the first exact degree for this signed quadrangle?","该带符号四边形首次达到精确值的次数是多少？"],
      diagram:["Point and line incidence","点线关联"]
    },
    {
      question:["Can indifference thresholds identify a Gaussian law?","无差异阈值能否识别高斯分布？"],
      setup:[m`Take a payoff $U$, stop at zero, or defer to a logistic observer. For centered integrable $X$ put $U=X+\mu$. The inverse temperature $b$ at a tie solves$$\mathbb E[U\tanh(bU/2)]=|\mu|.$$`,
        m`领取收益 $U$、以零收益停止，或交由逻辑响应的观察者。令 $X$ 中心化且可积，$U=X+\mu$。无差异逆温度 $b$ 满足$$\mathbb E[U\tanh(bU/2)]=|\mu|.$$`],
      results:[
        ["rigidity","3.2",m`For $v>0$, $X\sim N(0,v)$ iff unique finite cutoffs $b(X+\mu)=2|\mu|/v$ hold on two sequences approaching zero from opposite sides. Under symmetry one positive sequence suffices.`,
          m`给定 $v>0$，$X\sim N(0,v)$ 当且仅当在正负两侧各有一个趋零序列满足唯一有限阈值 $b(X+\mu)=2|\mu|/v$。对称时只需正侧。`],
        ["orientation","5.1",m`With variance $v>0$ and finite third absolute moment, $M_3=\mathbb E X^3$ and $b_\pm=b(X\pm a)$ give, as $a\downarrow0$:$$b_+-b_-=\frac{16M_3}{3v^4}a^4+o(a^4).$$`,
          m`方差 $v>0$ 且三阶绝对矩有限时，记 $M_3=\mathbb E X^3$、$b_\pm=b(X\pm a)$。当 $a\downarrow0$，$$b_+-b_-=\frac{16M_3}{3v^4}a^4+o(a^4).$$`]
      ],
      proof:["Translate tanh remainders → Fatou bounds → exclude odd discrepancies → determine the law by moments.","平移双曲正切余项 → Fatou 界 → 排除奇数阶偏差 → 矩确定分布。"],
      rows:[["$b_\\pm/a$",m`$\to2/v$`],["$(b_+-b_-)/a^4$",m`$\to16M_3/(3v^4)$`]],
      open:["Does one ray suffice without symmetry or higher moments?","不假设对称性或高阶矩时，单侧序列是否足够？"],
      diagram:["Logistic response contours","逻辑响应等值线"]
    },
    {
      question:["What can two covariance matrices tell us about a signal?","两个协方差矩阵能识别信号的哪些性质？"],
      setup:[m`In rich-signal persuasion, read the posterior through $Z$. Separate residual $R_Z$ from revealed $B_Z$. For a noisy binary flag with posterior $X$, fix$$t=\mathbb E X,\quad r=\mathbb E[X(1-X)].$$`,
        m`在丰富信号的说服模型中，以 $Z$ 线性读取后验，区分残余协方差 $R_Z$ 和揭示协方差 $B_Z$。对于后验为 $X$ 的二元噪声旗标，固定$$t=\mathbb E X,\quad r=\mathbb E[X(1-X)].$$`],
      results:[
        ["cost","2.5",m`For $n\ge2$ states, the sharp worst-case number of posterior atoms attaining the maximal residual image for every reading simultaneously is $2n-2$.`,
          m`对 $n\ge2$ 个状态，同时实现所有线性读取的最大残余像，最坏情形下所需后验原子数恰为 $2n-2$。`],
        ["price","3.4",m`For odd $h\ge3$ and an interior prior, identification at every feasible $r$ holds iff there is at most one interior contact or exactly two $x<1-1/h<y$ with $y=(h-1)(1-x)$.`,
          m`对奇数 $h\ge3$ 和内点先验，所有可行 $r$ 下都能识别比例，当且仅当内部接触点至多一个，或恰有两个 $x<1-1/h<y$ 且 $y=(h-1)(1-x)$。`]
      ],
      proof:["Support graph → range decomposition → contact constraints → three-atom endpoint test.","支撑图 → 像空间分解 → 接触约束 → 三原子端点检验。"],
      rows:[["$(h,t,r)$","(3, 1/2, 1/6)"],["{0, 1/3, 2/3, 1}","[0, 1/4]"],["{0, 3/5, 4/5, 1}","{1/12}"]],
      open:["Extension: which contact tests survive a multivalued flag?","延伸问题：多值旗标下，哪些接触点判据仍然适用？"],
      diagram:["Posterior atoms on a simplex","单纯形上的后验原子"]
    },
    {
      question:["Which polygons minimize the variance of squared radius?","哪些多边形使半径平方的方差最小？"],
      setup:[m`Center and whiten uniform volume on $K$ in dimension $d$. For a random point $X$, the affine invariant is$$S_2(K)=\frac{\mathrm{Var}(|X|^2)}{d}.$$Write $t_n=\tan^2(\pi/n)$.`,
        m`将 $d$ 维凸体 $K$ 上的均匀体积中心化并白化。对随机点 $X$ 定义仿射不变量$$S_2(K)=\frac{\mathrm{Var}(|X|^2)}{d}.$$记 $t_n=\tan^2(\pi/n)$。`],
      results:[
        ["symm","2.2",m`For centrally symmetric planar convex bodies, $S_2\le4/5$, with equality exactly for parallelograms.`,
          m`中心对称平面凸体满足 $S_2\le4/5$，且等号仅在平行四边形上成立。`],
        ["polygon","3.1",m`For positive-area convex polygons with at most $n$ sides, $3\le n\le7$, only affine regular $n$-gons attain the lower bound:$$\frac23+\frac{32}{15}\left(\frac{t_n}{3+t_n}\right)^2\le S_2\le\frac65.$$`,
          m`正面积凸多边形边数不超过 $n$ 且 $3\le n\le7$ 时，只有正 $n$ 边形的可逆仿射像达到下界：$$\frac23+\frac{32}{15}\left(\frac{t_n}{3+t_n}\right)^2\le S_2\le\frac65.$$`]
      ],
      proof:["Edge moments → planar deficits → integer Hessian checks. Recenter and whiten after each simplex cut.","边矩 → 平面亏量 → 整数 Hessian 核查。单纯形每次截面后重新中心化并白化。"],
      rows:[["$P_5$",m`$(158-32\sqrt5)/121$`],["$P_6$","86/125"],["$B^3$ → $T^3$","4/7 → 32/21"]],
      open:[m`Does $W_2^2(P,U)\le C_d\delta$ hold for every isotropic log-concave law?`,m`所有各向同性对数凹律是否均满足 $W_2^2(P,U)\le C_d\delta$？`],
      diagram:["Affine images of regular polygons","正多边形的仿射像"]
    }
  ];
})();
