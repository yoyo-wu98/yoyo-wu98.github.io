// Thirteen distinct 2D mathematical projection fields:
// Paper 04 (deferral) uses graceful slow-flowing tanh(tx) contours.
// Papers 01, 02, 03, 05, 06 use pure continuous ASCII probability concentration with slow organic motion.
(() => {
  const name = ["volrank", "gram", "w33", "deferral", "simplex", "thinshell", "lattice", "jordan", "spiral", "zonal", "freezing", "simplexswitch", "spectralrsi"][+document.body.dataset.paper - 1];
  const mode = { volrank: 0, thinshell: 1, deferral: 2 }[name];
  window.paperField = { name, mode, draw: mode === undefined ? draw : null };

  function draw({ phase, progress, renderDensity, drift, clamp, smooth }) {
    const { sin, cos, exp, hypot, atan2, max } = Math;
    const theta = phase * .26 + progress * .28 - .46;
    const ct = cos(theta), st = sin(theta);
    const ox = .035 * sin(phase * .44), oy = .028 * cos(phase * .38);

    if (["freezing","simplexswitch","spectralrsi"].includes(name)) {
      const breath=sin(.29*phase);
      renderDensity((x,y,g)=>{
        const u=ct*(x-ox)+st*(y-oy),v=ct*(y-oy)-st*(x-ox);
        const cloud=(a,b,s,t)=>exp(-(((u-a)/s)**2+((v-b)/t)**2));
        let z;
        if(name==="freezing"){
          z=cloud(-.34,.12,.43+.07*breath,.44)+.61*cloud(.49,-.27,.34,.26)
            +.48*cloud(.27,.53+.07*breath,.25,.29)+.19*cloud(0,0,1.2,1.2);
        }else if(name==="simplexswitch"){
          z=.43*cloud(0,0,.78,.78);
          for(let j=0;j<3;j++){
            const a=j*2*Math.PI/3+.1*breath;
            z+=.57*cloud(.59*cos(a),.59*sin(a),.42,.42);
          }
        }else{
          z=.87*cloud(0,.09*breath,1.2,.24+.05*breath)+.38*cloud(-.24,0,.82,.66);
        }
        return clamp(z*(1+.19*g+.48*drift(u,v,.75)));
      });
      return;
    }

    if (["lattice","jordan","spiral","zonal"].includes(name)) {
      renderDensity((x,y,g)=>{
        const u=ct*(x-ox)+st*(y-oy),v=ct*(y-oy)-st*(x-ox);
        const r=hypot(u,v),angle=atan2(v,u),pulse=sin(phase*.5);
        let z;
        if(name==="lattice"){
          const grid=cos(9*u+phase*.4)*cos(9*v-phase*.35);
          z=exp(-.72*r*r-1.15*(u+v)**2)*(.94+.44*grid);
        }else if(name==="jordan"){
          const ridge=v+.38*exp(-2*(u+.24*pulse)**2);
          z=exp(-.61*u*u-4.4*ridge*ridge)+.32*exp(-2*r*r);
        }else if(name==="spiral"){
          z=exp(-1.16*r*r)*(.85+.42*cos(3*angle+7*r-phase*.61)*smooth(r/.28));
        }else{
          const bands=.62+.3*cos(6*v-phase*.48)+.1*cos(18*v+phase*.42);
          z=exp(-1.36*r*r)*bands+.42*exp(-16*(r-.74-.04*pulse)**2);
        }
        return clamp(z*(1+.28*g+.7*drift(u,v,1))+.1*g*exp(-r*r));
      });
      return;
    }

    if (name === "gram") {
      // Paper 02: Anisotropic reversed-Gram quadratic contraction plume drifting inward.
      const a = .86 + .06 * sin(phase * .68);
      const b = .33 + .03 * cos(phase * .60);
      renderDensity((u0, v0, g) => {
        const u = u0 - ox, v = v0 - oy;
        const ru = ct * u + st * v;
        const rv = ct * v - st * u;
        const bend = rv - .20 * ru * ru + .045 * sin(2.4 * ru - phase * 1.05);
        const E = .5 * ((ru / a) ** 2 + (bend / b) ** 2);
        const core = exp(-.88 * E) * (1 + 1.1 * drift(ru, bend, 1.05));
        const wing = .24 * exp(-.26 * ((ru / 1.15) ** 2 + (bend / .52) ** 2));
        return clamp((core + wing) * (1 + .30 * g) + .14 * g * exp(-.35 * E));
      });
      return;
    }

    if (name === "w33") {
      // Paper 03: Gaussian selection extreme-value core + soft 40-fold cyclic projective halo.
      renderDensity((u0, v0, g) => {
        const u = u0 - ox, v = v0 - oy;
        const r = hypot(u, v);
        const th = atan2(v, u) - phase * .24;
        const core = .92 * exp(-1.55 * r * r) * (.88 + .12 * sin(phase * .9 - 3 * r));
        const haloR = .72 + .042 * sin(4 * th + phase * .62) + .025 * cos(8 * th - phase * .45);
        const hz = (r - haloR) / .175;
        // Soft harmonic rays evoking the 40-point cyclic symmetry without rigid strokes.
        const rays = .76 + .24 * cos(10 * th - phase * .7) * cos(4 * th + phase * .38);
        const halo = .66 * exp(-.5 * hz * hz) * rays;
        const mist = .20 * exp(-.45 * r * r) * (1 + drift(u, v, .95));
        return clamp((core + halo + mist) * (1 + .30 * g) + .14 * g * exp(-.5 * r * r));
      });
      return;
    }

    // Paper 05 (simplex): Barycentric 2-simplex covariance cloud with breathing interior star lobes.
    renderDensity((u0, v0, g) => {
      const u = u0 - ox, v = v0 - oy;
      const ru = ct * u + st * v;
      const rv = ct * v - st * u;
      // Equilateral simplex signed coordinate (max of three half-space projections).
      const tri = max(ru, -.5 * ru + .8660254 * rv, -.5 * ru - .8660254 * rv);
      const r = hypot(ru, rv);
      const th = atan2(rv, ru);
      const envelope = exp(-1.65 * max(0, tri) ** 2) * exp(-.32 * r * r);
      const lobes = .78 + .22 * cos(3 * th - phase * .85) * smooth(r / .28);
      const inner = .36 * exp(-3.4 * (r - (.38 + .05 * sin(phase * .7))) ** 2)
        * (.7 + .3 * cos(3 * th + phase * .55));
      const d = (envelope * lobes * .90 + inner) * (1 + .95 * drift(ru, rv, 1.0));
      return clamp(d * (1 + .30 * g) + .14 * g * exp(-.6 * r * r));
    });
  }
})();
