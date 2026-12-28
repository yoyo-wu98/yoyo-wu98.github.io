// Gallery thumbnails and wide FIG. 00 plates share a normalized drawing surface.
// Each host owns its type grid, animation clock and reduced-motion handling.
window.shortPlate = (id,t,{aspect,field,path,dot,label,ink,muted,red,hero})=>{
  const {PI,cos,sin,abs,hypot,exp,atan2,min,max,floor}=Math;
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
  const bell=x=>exp(-x*x);
  const breath=sin(.46*t), wide=aspect>3;
  const title=(a,b)=>{
    label(a,0,hero?-.085:.02,ink,"left");
    label(b,1,hero?1.085:.99,red,"right");
  };
  if(id===1){
    const count=wide?10:6, x0=.05,dx=.9/count,dy=.68/count;
    const step=i=>.84-i*dy;
    field((x,y)=>{
      const i=floor((x-x0)/dx),v=(y-step(i))/dy;
      if(i<0||i>=count)return 0;
      const pulse=.72+.27*cos(i-.64*t+v*.35);
      return (v<0&&v>-1?-1:.68)*pulse*bell((v+.5)/2.6);
    });
    for(let j=0;j<=count;j++){
      path([[x0+dx*j,.09],[x0+dx*j,.91]],ink,.19);
      path([[x0,step(j)],[.95,step(j)]],ink,.19);
      if(j===count)continue;
      const x=x0+j*dx,y=step(j);
      path([[x,y],[x+dx,y],[x+dx,y-dy]],red,1,1.55);
      dot([x,y],red,2.5);
    }
    for(const n of [4,5]){
      const cx=n===4?.19:.79,cy=n===4?.31:.71;
      for(let i=0;i<n;i++){
        const a=2*PI*i/n+.1*breath,ux=cos(a)/aspect,uy=sin(a);
        const p=[cx+.185*ux,cy+.185*uy],q=[cx+.042*ux,cy+.042*uy];
        path([p,q],ink,.9,1.2);
        for(const side of [-1,1])path([q,[q[0]+.042*ux+side*.024*uy/aspect,q[1]+.042*uy-side*.024*ux*aspect]],ink,.9);
        dot(p,ink,2);
      }
      dot([cx,cy],red,3);
    }
    title("δ = m + η","d_I = 1");
  }else if(id===2){
    const peak=.45+.035*breath;
    const wave=(x,p=peak)=>.85-.72*((x/p)*exp(1-x/p))**7;
    const cut=x=>.84-.65*exp(-6*x);
    field((x,y)=>{
      const v=y-wave(x),u=y-cut(x);
      const d=bell(v/.21)*(.65+.35*cos(44*v-.76*t+6*x));
      const e=bell(u/.114)*(.63+.32*cos(67*u+.55*t));
      return e>d?-e:d;
    });
    for(let j=-4;j<=4;j++)path(seq(151,x=>[x,wave(x,peak+j*.018)]),ink,j?.18:.94,j?.7:1.6);
    path(seq(121,x=>[x,cut(x)]),red,.94,1.6);
    const cross=peak*.23;
    path([[cross,.88],[cross,wave(cross)]],red,1,1,[2,3]);
    dot([cross,wave(cross)]);dot([peak,wave(peak)],ink);
    label("μτ_ε",cross,.97,red,"center");
    label("dₙ(t)",peak,.02,ink,"center");
    title("σ/μ","μt = n");
  }else if(id===3){
    const cx=wide?.235:.24,r=.38,phase=.16*breath;
    // The two certified maxima are 66 steps apart. Keep their times
    // registered as the amplitude breathes.
    const wave=x=>.53-(.35+.025*breath)*cos(2*PI*(160*x-65)/66)*exp(-.65*x);
    const start=wide?.43:.5;
    field((x,y)=>{
      if(x<start){
        const a=(x-cx)*aspect,b=y-.5,d=hypot(a,b);
        return bell(d/.36)*(.7+.53*cos(atan2(b,a)+32*d-.52*t));
      }
      const u=(x-start)/(1-start), v=y-wave(u);
      return -bell(v/.143)*(.8+.28*cos(55*v-.62*t));
    });
    const width=min(.2,.55/aspect);
    path([[cx-width,.09],[cx+width,.09],[cx+width,.91],[cx-width,.91],[cx-width,.09]],ink,.52);
    path(seq(241,u=>{
      const a=u*5*PI+phase,l=r*exp(-2.65*u);
      return [cx+l*cos(a)/aspect,.5+l*sin(a)];
    }),ink,1,1.65);
    dot([cx,.5],red,3);
    path(seq(161,u=>[start+(1-start)*u,wave(u)]),red,.95,1.55);
    for(const t0 of [65,131]){
      const u=t0/160,x=start+(1-start)*u;
      dot([x,wave(u)],red,3);label(String(t0),x,wave(u)-.13,red,"center");
    }
    title("R  ·  (q, x)","t = 65, 131");
  }else{
    const cx=wide?.22:.24,rx=min(.214,.445/aspect),ry=.445;
    const start=wide?.415:.51;
    const slow=u=>.81-.49*(2*u-1)**2;
    const mode=u=>{
      const z=2*u-1;
      let a=1,b=z,low;
      for(let n=2;n<=16;n++){
        [a,b]=[b,((2*n-1)*z*b-(n-1)*a)/n];
        if(n===14)low=b;
      }
      return slow(u)-(.115+.018*breath)*(low+b);
    };
    field((x,y)=>{
      if(x<start){
        const u=(x-cx)/rx,v=(y-.5)/ry,r=hypot(u,v);
        if(r>1)return 0;
        const z=v+.1*sin(t*.4)*u;
        const d=(.25+.9*z*z+.3*cos(14*z+t*.52))*(1.15-.34*r);
        return abs(z)>.65?-d:d;
      }
      const u=(x-start)/(1-start),a=y-mode(u),b=y-slow(u);
      return abs(a)<abs(b)?-bell(a/.119):.94*bell(b/.185);
    });
    const circle=(y,a,b)=>seq(101,u=>[cx+a*cos(2*PI*u),y+b*sin(2*PI*u)]);
    path(circle(.5,rx,ry),ink,.82,1.2);
    for(let k=-3;k<=3;k++){
      const v=k/4;
      path(circle(.5+ry*v,rx*Math.sqrt(1-v*v),.046+.018*breath),k?ink:red,k?.45:1);
    }
    for(const k of [.35,.72])path(circle(.5,rx*k,ry),ink,.25);
    path(seq(211,x=>[start+x*(1-start),slow(x)]),ink,1,1.4);
    path(seq(211,x=>[start+x*(1-start),mode(x)]),red,1,1.3);
    title("S²  ·  P₂ + P₁₄ + P₁₆","V′(t)   −  +  −");
  }
};
