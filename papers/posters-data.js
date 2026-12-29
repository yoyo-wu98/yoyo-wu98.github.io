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
      setup:[m`Take $N$ steps of size $2/(1+q)$ on a 1-smooth, $q$-strongly convex objective, $0\lt q<1$. Start within one unit of the minimizer. No terminal query. Let $h_*$ be the least feasible reversed Gram parameter.$$h=\frac{1-q}{1+q},\quad c_N=N(1-h_*(N))$$`,
        m`对 1 光滑、$q$ 强凸的目标，以 $2/(1+q)$ 走 $N$ 步，$0\lt q<1$。初始距离至多为 1，不额外查询终点。令 $h_*$ 是反序 Gram 锥的最小可行参数。$$h=\frac{1-q}{1+q},\quad c_N=N(1-h_*(N))$$`],
      results:[
        ["chain","2.2",m`The thresholds strictly increase: $h_*(2)<\cdots\lt h_*(201)$. The supplied rational seed satisfies $0\lt h_*(14)-H_{14}<10^{-300}$.`,m`阈值严格递增：$h_*(2)<\cdots\lt h_*(201)$。有理种子满足 $0\lt h_*(14)-H_{14}<10^{-300}$。`],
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
        ["price","3.4",m`For odd $h\ge3$ and an interior prior, identification at every feasible $r$ holds iff there is at most one interior contact or exactly two $x<1-1/h\lt y$ with $y=(h-1)(1-x)$.`,
          m`对奇数 $h\ge3$ 和内点先验，所有可行 $r$ 下都能识别比例，当且仅当内部接触点至多一个，或恰有两个 $x<1-1/h\lt y$ 且 $y=(h-1)(1-x)$。`]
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
    },
    {
      question:["Can identical line barcodes hide a positive distance?", "所有直线条形码相同，交错距离还能为正吗？"],
      setup:[m`Extend a grid module by taking the floor of each coordinate. Write $\delta=m+\eta$, with $0\le\eta<1$.`,
        m`逐坐标向下取整延拓网格模。写成 $\delta=m+\eta$，其中 $0\le\eta<1$。`],
      open:["What is the diameter of an entire rank fibre?", "整个秩纤维的直径是多少？"],
      diagram:["The two lattice shifts and the surviving composite","两次格点平移与存活的复合映射"],
      results:[
        ["p1:cost","2.1",m`The directional loss $\rho-\rho'\le c+a+b$ is sharp for every cost triple.`,m`每组三项代价都可达到定向损失上界 $\rho-\rho'\le c+a+b$。`],
        ["p1:distance","5.3",m`Distinct classes in each family have $d_{\mathrm I}=1$, despite identical ranks and line barcodes.`,m`族内不同同构类的秩和直线条形码相同，仍有 $d_{\mathrm I}=1$。`]
      ],
      proof:[m`Test composites at $v+2m+\lfloor2\eta\rfloor$. A surviving map rules out shifts below one.`,m`在 $v+2m+\lfloor2\eta\rfloor$ 检验复合映射。存活的映射排除了小于一的平移。`],
      rows:[["4 arms","(0,1) → (1,2)"],["5 arms","(3,3) → (4,4)"]],
      qualifier:[m`Four arms: $|\mathbb F|\ge3$. Five arms: fixed dimension, any field.`,m`四臂：$|\mathbb F|\ge3$。五臂：固定维数，任意域。`]
    },
    {
      question:["How long does a hidden return take to appear?", "隐藏返回多久才可观测？"],
      setup:[m`Observe the ends of $J=-\mu I+\gamma S$ of size $n+1$. Set $r=\gamma/\mu$ and $x=\sigma/\mu$.`,m`观测 $n+1$ 阶块 $J=-\mu I+\gamma S$ 的两端。令 $r=\gamma/\mu$，$x=\sigma/\mu$。`],
      open:[m`Does every reaction at $\mathrm{Lip}(F)=\sigma$ admit an invariant graph?`,m`当 $\mathrm{Lip}(F)=\sigma$ 时，每个反应项都有不变图吗？`],
      diagram:["Growing horizon and shrinking graph cut","增长的时域和衰减的阈值"],
      results:[
        ["p2:cut","2.1",m`The largest open ball guaranteeing a graph has radius $\sigma$ given by $\sigma\|B_\sigma\|=1$.`,m`保证不变图存在的最大开球半径满足 $\sigma\|B_\sigma\|=1$。`],
        ["p2:horizon","3.3",m`At fixed $r>1$, $r^n x\to1-r^{-2}$ while $\mu\tau_\varepsilon/n\to\alpha_r\in(0,1)$.`,m`固定 $r>1$ 时，$r^n x\to1-r^{-2}$，而 $\mu\tau_\varepsilon/n\to\alpha_r\in(0,1)$。`]
      ],
      proof:[m`Balance the weighted gains. Solve $e^{-u}(ru)^n/n!=\varepsilon$ on the rising branch.`,m`平衡加权增益。在上升支求解 $e^{-u}(ru)^n/n!=\varepsilon$。`],
      rows:[["n = 32","ε = 0.1"],["r = 1","μτ = ∞"],["r = 2","7.530007 < μτ < 7.530008"]]
    },
    {
      question:["Can one frequency keep reversing as every orbit converges?", "所有轨道收敛时，单个频率能否一直反转？"],
      setup:[m`The middle frequency $q=p_1$ sets both fitness ratios. Selection retains a fraction $c$ before uniform refresh.`,m`中间频率 $q=p_1$ 决定两个适应度比。选择后保留比例 $c$，其余均匀刷新。`],
      open:["Does either of the two tested retentions belong to the exceptional set?", "两种受检保留率中有属于例外集的吗？"],
      diagram:["Rotating increments contract toward the fixed point","旋转增量向不动点收缩"],
      results:[
        ["s3:two","2.1",m`With a different refresh law and $c=4/5$, peaks through step 42 occur only at 1 and 42.`,m`改用另一刷新分布且 $c=4/5$ 时，前 42 步仅在第 1 和 42 步达峰。`,"Prop."],
        ["s3:spiral","3.1",m`For $0\lt c<0.1$, all orbits converge. From uniform start, at most countably many retentions escape the infinite extrema conclusion.`,m`当 $0\lt c<0.1$ 时，所有轨道都收敛。从均匀分布出发，除至多可数个保留率外均有无穷多个严格极值。`]
      ],
      proof:["Bound the Jacobian on the trapping rectangle. Enclose consecutive increments to certify finite peaks.", "在陷获矩形上估计雅可比矩阵，用相邻增量的区间认证有限峰值。"],
      rows:[["c","0.05, 0.09"],["min · t","33, 98"],["max · t","65, 131"]]
    },
    {
      question:["Can heat flow reverse the trend of information variance twice?", "热流能让信息方差的趋势反转两次吗？"],
      setup:[m`Let $h=e^{-2t}$. On the unit sphere combine Legendre modes 2, 14 and 16. Track $V=\mathrm{Var}_{p\,d\sigma}(\log p)$.`,m`令 $h=e^{-2t}$。在单位球面叠加 2、14、16 阶勒让德模态，追踪 $V=\mathrm{Var}_{p\,d\sigma}(\log p)$。`],
      open:["Can two nonconstant modes suffice?", "两个非常数模态是否足够？"],
      diagram:["A slow zonal mode and two rapidly decaying modes","慢速纬向模态与两个快速衰减模态"],
      results:[
        ["p5:main","1",m`The density stays above $10^{-3}$. The signs $-,+,-$ force a strict minimum followed by a strict maximum.`,m`密度始终高于 $10^{-3}$。导数符号依次为负、正、负，故先有严格极小值，再有严格极大值。`],
        ["p5:ray","2",m`A single eigendirection on a closed manifold permits at most one reversal, from positive to negative.`,m`闭流形上的单一特征方向至多允许一次反转，导数由正变负。`,"Prop."]
      ],
      proof:[m`Enclose polynomial ranges and means on $2^{13}$ cells. Lemma 3 gives these bounds on $V'$.`,m`在 $2^{13}$ 个区间包围多项式的值域与均值。引理 3 给出以下 $V'$ 界。`],
      rows:[["h = 0.999","(−2.92, −2.32)"],["h = 0.993","(0.83, 1.07)"],["h = 0.950","(−3.06, −3.04)"]]
    },
    {
      question:["Can the radius look stable while its variance explodes?","半径看似稳定，方差却能发散吗？"],
      setup:[m`Take isotropic volume on $B_{p_d}^d$, $a=1/p_d\to\infty$, $\gamma=(\log d)/a$, $Q=|X|^2/d$. Compare a typical point with the second moment.`,m`取 $B_{p_d}^d$ 上的各向同性体积测度。令 $a=1/p_d\to\infty$，$\gamma=(\log d)/a$，$Q=|X|^2/d$，比较典型点与二阶矩。`],
      open:["Which profiles attain both rank edges away from zero information variance?","信息方差远离零时，哪些轮廓能达到两条秩边界？"],
      diagram:["Two transition windows, typical radius before mean square","典型半径与均方集中依次发生的两个过渡窗口"],
      results:[
        ["2.1","2.1",m`If $ca-\log d\to b$, then $\mathrm{Var}(Q)\to3e^b/\sqrt5$.`,m`若 $ca-\log d\to b$，则 $\mathrm{Var}(Q)\to3e^b/\sqrt5$。`],
        ["2.2","2.2",m`$Q-\Phi((\log d-ha)/(2\sqrt{a/3}))\to0$ in probability.`,m`$Q-\Phi((\log d-ha)/(2\sqrt{a/3}))$ 依概率趋于零。`],
        ["2.4","2.4",m`For limiting $0<\gamma\lt h$, the ordered shares converge in law to $\mathrm{PD}((r-1)/2,0)$ where $r-1-\log r=\gamma$, $r>1$.`,m`当极限 $0<\gamma\lt h$ 时，有序份额依分布收敛至 $\mathrm{PD}((r-1)/2,0)$，其中 $r-1-\log r=\gamma$，$r>1$。`],
        ["5.1","5.1",m`The local lower excess is asymptotic to $v^2/P_m^2$. A shifted ray misses it for finite $m>d$.`,m`局部下边界增量渐近等于 $v^2/P_m^2$。有限 $m>d$ 时平移射线达不到它。`]
      ],
      proof:["Separate the gamma normalizer from the extremes. Size bias locates the typical window; a weighted projection identifies the local rank edge.","分离伽马归一化因子与极值。尺寸偏倚定位典型窗口，加权投影确定局部秩边界。"],
      rows:[["h","2 − log 3"],["c","log(5⁵/3⁶)"],["m crit","2.19148788395…"]],
      qualifier:["The certificate checks finite identities and examples, not the limiting laws.","证书核对有限恒等式和例子，不代替极限证明。"]
    },
    {
      question:["At what scale does a knot first beat a plateau?","折点在哪个尺度上首次优于平台？"],
      setup:[m`Fix $1\lt p<\infty$, $\gamma=1/p$. Write $x$ for information variance per dimension and set $s=d^{3/2}x$. In the body problem whiten before measuring $S=\mathrm{Var}(|X|^2)/d$.`,m`固定 $1\lt p<\infty$，令 $\gamma=1/p$。以 $x$ 表示每维信息方差，置 $s=d^{3/2}x$。凸体问题先白化，再计算 $S=\mathrm{Var}(|X|^2)/d$。`],
      open:["How small can the dimension threshold be for each power?","对每个幂次，保证唯一切换的维数门槛可以多低？"],
      diagram:["A vertex cut removes a homothetic simplex","顶角切割移去一个位似单纯形"],
      results:[
        ["sw","2.1",m`Eventually there is one switch. Minimize $s^2 R_L+2L/\gamma$ over $L\ge0$. Its minimizer leaves zero at $s_*=\sqrt{2/(-\gamma R'_0)}$.`,m`充分高维时切换唯一。在 $L\ge0$ 上最小化 $s^2 R_L+2L/\gamma$，最优折点越过 $s_*=\sqrt{2/(-\gamma R'_0)}$ 后离开零。`],
        ["simplex","4.1",m`Locally $G-S(K)\asymp_d\delta(K)$, controlling $(D(K)-1)^d$. The exponent is sharp.`,m`局部有 $G-S(K)\asymp_d\delta(K)$，可控制 $(D(K)-1)^d$，幂次最优。`],
        ["cube","6.1",m`The cube layer $L(v)=4v(1-v\psi_1(1+v))$ increases from zero to two.`,m`立方体边界层 $L(v)=4v(1-v\psi_1(1+v))$ 从零严格增至二。`]
      ],
      proof:["Match the information constraint before comparing knots. On simplex faces, remove affine directions and quantify the remaining mass.","比较折点前先匹配信息约束。在单纯形各面消去仿射方向，再估计剩余质量。"],
      rows:[["d","8,000"],["roots / knots","12 / 24"],["max |ΔA/L|","< 10⁻⁵⁵"]],
      qualifier:["Finite regression only; the analytic argument establishes eventual uniqueness.","有限回归仅作核对，最终唯一性由解析论证给出。"]
    },
    {
      question:["What survives repeated refitting and filtering?","反复重拟合和筛选后，还能保留什么？"],
      setup:[m`Known zero mean, fixed rank $r$, predictable $0\le a_t\le1$, $n_t\ge r$. The clock is $H_t=\sum_{s\le t}a_s^2/n_s$. Separately, test $B$ proposals of prevalence $B^{-\beta}$.`,m`已知零均值，维数 $r$ 固定，$0\le a_t\le1$ 与 $n_t\ge r$ 可预测。以 $H_t=\sum_{s\le t}a_s^2/n_s$ 计时。另考察 $B$ 个真样本率为 $B^{-\beta}$ 的提议。`],
      open:["How much can adaptive allocation gain under a hard cap on test calls?","复测总次数有硬上限时，自适应分配能带来多大增益？"],
      diagram:["Asymptotic slopes of the ordered log spectrum","有序对数谱的渐近斜率"],
      results:[
        ["R1c","R1c",m`Finite energy preserves positive definiteness almost surely. At infinite energy, $\lambda_1/\mathrm{tr}(S_t)\to1$ and $S_t\to0$. Vanishing energy increments give rates $-j$.`,m`能量有限时极限几乎必然正定。能量无穷时 $\lambda_1/\mathrm{tr}(S_t)\to1$ 且 $S_t\to0$。单步能量趋零时速率为 $-j$。`],
        ["R2a","R2a",m`With $0\lt e\lt p\lt u$ and all types present, a hack eventually displaces truth even as mean proxy acceptance rises.`,m`若 $0\lt e\lt p\lt u$ 且三类均存在，投机类型最终挤出真实类型，平均代理通过率却持续上升。`,"Prop."],
        ["R2c","R2c",m`Mandatory unanimity has threshold $1-\log p/\log e$. A calibrated pass fraction instead reaches the information boundary $1$ with unrestricted retesting.`,m`强制全票通过的阈值是 $1-\log p/\log e$。若不限复测次数，校准通过比例能达到信息边界 $1$。`]
      ],
      proof:["Track log principal minors and their martingale fluctuations. For acceptance, bound false survivors before counting true ones.","追踪主子式对数及其鞅波动。分析通过率时先限制假样本幸存数，再计入真样本。"],
      rows:[["r","fixed"],["tables","6 / 6"],["controls","11 / 11"]],
      qualifier:["Frozen data test the calculations. The proposal budget does not charge test calls.","冻结数据用于核对计算。提议预算不计复测次数。"]
    }
  ];
})();
