import{a as e,c as t,d as n,f as r,i,l as a,m as o,p as s,r as c,t as l,u}from"./jelly.CDYyA6yO.js";var d=`
attribute vec2 a_pos;
attribute vec3 a_col;
attribute float a_l;
uniform vec2 u_res;
uniform float u_dpr;
uniform float u_size;
uniform vec2 u_mouse;
uniform float u_r;
varying vec3 v_col;
varying float v_g;
void main() {
  vec2 p = a_pos / u_res * 2.0 - 1.0;
  gl_Position = vec4(p.x, -p.y, 0.0, 1.0);
  v_col = a_col;
  v_g = 1.0 - smoothstep(u_r * 0.45, u_r, distance(a_pos, u_mouse));
  // dark points a touch bigger, so hair, brows and beard hold together
  gl_PointSize = u_size * u_dpr * (1.15 - a_l * 0.3);
}`,f=`
precision mediump float;
varying vec3 v_col;
varying float v_g;
uniform float u_alpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = (1.0 - smoothstep(0.28, 0.5, d)) * u_alpha;
  // the photo's own colour, a little brighter so it holds on the green
  vec3 c = pow(v_col, vec3(0.9));
  c = mix(c, vec3(0.62, 0.95, 0.56), v_g * 0.85);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0) * a, a);
}`;function p(e,t,n){let r=Math.min(t*.74,e*.5/n),i=r*n;return{x:e*.66-i/2,y:t*.99-r,w:i,h:r}}function m(t,a,s={}){let l={ok:!1,burst(){},appear(){},hide(){},setScatter(){},setPlace(){},get on(){return!1}},m=c(t),h=m&&u(m,d,f);if(!m||!h)return l;let g=o();m.useProgram(h);let _=r(m,h,[`u_res`,`u_dpr`,`u_size`,`u_mouse`,`u_r`,`u_alpha`]);m.enable(m.BLEND),m.blendFunc(m.ONE,m.ONE_MINUS_SRC_ALPHA);let v=m.createBuffer(),y=m.createBuffer(),b=m.createBuffer(),x=m.getAttribLocation(h,`a_pos`),S=m.getAttribLocation(h,`a_col`),C=m.getAttribLocation(h,`a_l`),w=0,ee=new Float32Array,te=new Float32Array,T=new Float32Array,ne=new Float32Array,E=new Float32Array,D=new Float32Array,O=0,k=0,re=0,ie=0,A=0,j=0,M=1,ae=0,oe=0,N={x:0,y:0,w:1,h:1},se={x:0,y:0,w:1,h:1},P=0,F=0,ce=()=>{let e=P*P*(3-2*P);re=N.x+(se.x-N.x)*e,ie=N.y+(se.y-N.y)*e,A=N.w+(se.w-N.w)*e,j=N.h+(se.h-N.h)*e},I=`off`,L=null,R=0,z=0,B=0,V=0,H=1,U=0,le=-9999,ue=-9999,de=!1,fe=0,W=()=>{e(t,1,2);let n=t.width/Math.max(1,t.clientWidth);O=t.clientWidth,k=t.clientHeight;let r=Math.max(0,Math.min(k*.5,s.lift?.()??0)),a=k-r;O/a<.8?(A=O*1.28,j=A/M,j>a*.8&&(j=a*.8,A=j*M)):(j=Math.min(a*.9,O*.96/M),A=j*M),re=(O-A)/2,ie=a-j,N={x:re,y:ie,w:A,h:j},se=O<760?N:p(O,k,M),ce(),m.viewport(0,0,t.width,t.height),m.uniform2f(_.u_res,O,k),m.uniform1f(_.u_dpr,n),m.uniform1f(_.u_size,Math.max(1.5,Math.min(2.5,A/380))),m.uniform1f(_.u_r,i?95:70)},pe=e=>re+(ee[e*2]+ae*(ne[e]-.5)*.025)*A,me=e=>ie+ee[e*2+1]*j,he=e=>te[e*2]*O,ge=e=>te[e*2+1]*k,G=()=>{m.uniform1f(_.u_alpha,R),m.uniform2f(_.u_mouse,le,ue),m.bindBuffer(m.ARRAY_BUFFER,v),m.bufferData(m.ARRAY_BUFFER,E,m.DYNAMIC_DRAW),m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT),R>.002&&m.drawArrays(m.POINTS,0,w)},K=e=>{let t=fe?Math.min(.05,(e-fe)/1e3):1/60;if(fe=e,U+=t,R+=(z-R)*Math.min(1,t*3.2),B+=(V-B)*Math.min(1,t*2.6),H=Math.min(1,H+t*.7),P!==F&&(P+=Math.sign(F-P)*Math.min(Math.abs(F-P),t*.9),ce()),oe=(le>-9e3?(le/Math.max(1,O)-.5)*1.6:0)+Math.sin(U*.22)*.35,ae+=(oe-ae)*Math.min(1,t*1.8),n)for(let e=0;e<w;e++)E[e*2]=pe(e),E[e*2+1]=me(e);else{let e=10+H*40,n=Math.exp(-(3.2+H*3.4)*t),r=i?70:54,a=r*r,o=1700*(1-B);for(let i=0;i<w;i++){let s=i*2,c=T[i],l=.35+B*26,u=pe(i)+(he(i)-pe(i))*B+Math.sin(U*(.5+c)+c*40)*l,d=me(i)+(ge(i)-me(i))*B+Math.cos(U*(.4+c*.8)+c*30)*l,f=E[s],p=E[s+1],m=D[s]+(u-f)*e*t,h=D[s+1]+(d-p)*e*t,g=f-le,_=p-ue,v=g*g+_*_;if(v<a&&v>.01){let e=Math.sqrt(v),n=(1-e/r)*o*t;m+=g/e*n,h+=_/e*n}m*=n,h*=n,E[s]=f+m*t,E[s+1]=p+h*t,D[s]=m,D[s+1]=h}}G(),z===0&&R<.002?(de=!1,fe=0,G()):!document.hidden&&!g?.aborted?requestAnimationFrame(K):(de=!1,fe=0)},q=()=>{!de&&w&&!g?.aborted&&(de=!0,requestAnimationFrame(K))};document.addEventListener(`visibilitychange`,()=>{!document.hidden&&I===`on`&&q()},{signal:g}),i&&(addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(le=e.clientX,ue=e.clientY)},{passive:!0,signal:g}),document.addEventListener(`pointerleave`,()=>{le=ue=-9999},{signal:g}));let _e=new Image;_e.decoding=`async`,_e.src=a,_e.onload=()=>{if(g?.aborted)return;let e=_e.naturalWidth,n=_e.naturalHeight;M=e/n;let r=document.createElement(`canvas`);r.width=e,r.height=n;let a=r.getContext(`2d`,{willReadFrequently:!0});a.drawImage(_e,0,0);let o=a.getImageData(0,0,e,n).data,s=new Float32Array(e*n);for(let t=0;t<e*n;t++)s[t]=(o[t*4]*.3+o[t*4+1]*.59+o[t*4+2]*.11)/255;let c=(t,r)=>{if(t<1||r<1||t>=e-1||r>=n-1)return 0;let i=r*e+t,a=s[i+1]-s[i-1],o=s[i+e]-s[i-e];return Math.min(1,Math.sqrt(a*a+o*o)*7)},l=(t,n)=>{let r=n*e+t;return o[r*4+3]/255*(.42+.58*Math.max(c(t,n),(1-s[r])*.6))},u=0;for(let t=0;t<n;t++)for(let n=0;n<e;n++)u+=l(n,t);let d=i&&innerWidth>900?7e4:26e3,f=Math.min(1,d/Math.max(1,u)),p=[],h=[],_=[];for(let t=0;t<n;t++)for(let r=0;r<e;r++){if(Math.random()>=l(r,t)*f)continue;let i=(t*e+r)*4;p.push((r+Math.random())/e,(t+Math.random())/n),h.push(o[i]/255,o[i+1]/255,o[i+2]/255),_.push(s[t*e+r])}w=p.length/2,ee=new Float32Array(p),ne=new Float32Array(_),T=new Float32Array(w),te=new Float32Array(w*2);for(let e=0;e<w;e++)T[e]=Math.random(),te[e*2]=Math.random()**.7*1.1-.05,te[e*2+1]=Math.random()*1.1-.05;E=new Float32Array(w*2),D=new Float32Array(w*2),m.bindBuffer(m.ARRAY_BUFFER,y),m.bufferData(m.ARRAY_BUFFER,new Float32Array(h),m.STATIC_DRAW),m.enableVertexAttribArray(S),m.vertexAttribPointer(S,3,m.FLOAT,!1,0,0),m.bindBuffer(m.ARRAY_BUFFER,b),m.bufferData(m.ARRAY_BUFFER,ne,m.STATIC_DRAW),m.enableVertexAttribArray(C),m.vertexAttribPointer(C,1,m.FLOAT,!1,0,0),m.bindBuffer(m.ARRAY_BUFFER,v),m.enableVertexAttribArray(x),m.vertexAttribPointer(x,2,m.FLOAT,!1,0,0),W();let O=new ResizeObserver(()=>{W(),I===`on`&&q()});if(O.observe(t),g?.addEventListener(`abort`,()=>O.disconnect(),{once:!0}),t.classList.add(`is-live`),L){let e=L;L=null,e()}};let ve={ok:!0,burst(e,t){if(!w)L=()=>ve.burst(e,t);else{I=`on`,z=1,R=1,H=0;for(let n=0;n<w;n++){let r=Math.random()*Math.PI*2,i=Math.random()*30,a=500+Math.random()*2300;E[n*2]=e+Math.cos(r)*i,E[n*2+1]=t+Math.sin(r)*i,D[n*2]=Math.cos(r)*a,D[n*2+1]=Math.sin(r)*a}n&&(R=0),q()}},appear(){if(I!==`on`){if(!w)L=ve.appear;else{I=`on`,z=1,R=0,H=.2;for(let e=0;e<w;e++)E[e*2]=he(e),E[e*2+1]=ge(e),D[e*2]=D[e*2+1]=0;q()}}},hide(){L=null,I!==`off`&&(I=`off`,z=0,n&&(R=0),q())},setPlace(e){F=Math.max(0,Math.min(1,e)),n&&(P=F,w&&ce()),I===`on`&&q()},setScatter(e){V=Math.max(0,Math.min(1,e)),I===`on`&&(z=1-V*.82,q())},get on(){return I===`on`}};return ve}var h=(e,t,n)=>Math.max(t,Math.min(n,e)),g=[0,1,2,3,5,4],_={0:{pitch:-.62,home:null},1:{pitch:-.18,home:.1,swing:.32},2:{pitch:-.2,home:null},3:{pitch:-.22,home:.3,swing:.4},4:{pitch:-.45,home:null},5:{pitch:-.34,home:.85,swing:.4}},v;function y(e){let t=document.querySelector(`.hx`),r=t?.querySelector(`.hx__jelly`),o=t?.querySelector(`.hx__stage`),s=t?.querySelector(`.hx__tap b`),c=t?.querySelector(`.hx__why`);if(!t||!r||!o||!s)return;if(a){setTimeout(()=>{if(v.aborted)return;e.appear();let t=document.querySelector(`.world`);t?.classList.add(`is-named`),t?.style.setProperty(`--halo`,`1`)},300);return}let u=(o.dataset.taps||``).split(`|`),d=[];try{d=JSON.parse(o.dataset.likes||`[]`)}catch{}let f=new l(r,{floor:0,ice:1});if(f.core=f.coreTo=1,!f.ok||!e.ok){t.classList.add(`no-gl`);return}let p=document.documentElement,m=performance.getEntriesByType(`navigation`)[0]?.type,y=0,b=!1,x=!1,S=0,C=()=>{x||b||n||(x=!0,p.classList.add(`is-locked`),dispatchEvent(new CustomEvent(`scroll-lock`,{detail:!0})),t.classList.add(`is-held`))},w=()=>{(x||p.classList.contains(`is-locked`))&&(x=!1,p.classList.remove(`is-locked`),dispatchEvent(new CustomEvent(`scroll-lock`,{detail:!1})),t.classList.remove(`is-held`))},ee=e=>{e.classList.remove(`is-pop`),e.offsetWidth,e.classList.add(`is-pop`)},te=(e,t)=>{c&&(c.querySelector(`b`).textContent=e,c.querySelector(`span`).textContent=t,ee(c))},T=null,ne=(i=!1)=>{b=!0;let a=++S;t.classList.add(`is-burst`),c&&(c.querySelector(`b`).textContent=``,c.querySelector(`span`).textContent=o.dataset.me||``,ee(c)),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`burst`}})),o.disabled=!0,f.kick(1.75,3.2),setTimeout(()=>{if(v.aborted||a!==S)return;let n=r.getBoundingClientRect();e.burst(n.left+n.width/2,n.top+n.height*.52),t.classList.add(`is-face`),document.querySelector(`.world`)?.classList.add(`is-named`),document.querySelector(`.world`)?.style.setProperty(`--halo`,`1`)},n?0:160);let s=()=>{if(!(v.aborted||a!==S)&&(w(),T)){let e=T;T=null;let t=e.matches(`section`)?0:(document.querySelector(`.top`)?.offsetHeight??0)+8;dispatchEvent(new CustomEvent(`scroll-go`,{detail:{y:Math.max(0,Math.round(scrollY+e.getBoundingClientRect().top-t)),done:()=>e.focus({preventScroll:!0})}}))}};if(n||!i)setTimeout(s,n?0:900);else{let e=performance.now(),t=e,n=()=>{t=performance.now()};addEventListener(`wheel`,n,{passive:!0,signal:v}),addEventListener(`touchmove`,n,{passive:!0,signal:v});let r=()=>{if(v.aborted)return;if(a!==S){removeEventListener(`wheel`,n),removeEventListener(`touchmove`,n);return}let i=performance.now();i-e<1800||i-t<450&&i-e<2600?setTimeout(r,100):(removeEventListener(`wheel`,n),removeEventListener(`touchmove`,n),s())};setTimeout(r,900)}setTimeout(()=>{a===S&&(r.style.display=`none`)},900)};addEventListener(`face-met`,()=>{b||(b=!0,S++,w(),t.classList.add(`is-burst`,`is-face`),o.disabled=!0,r.style.display=`none`,c&&(c.querySelector(`b`).textContent=``,c.querySelector(`span`).textContent=``),document.querySelector(`.world`)?.classList.add(`is-named`))},{signal:v});let E=(e=!1)=>{x&&!b&&ne(e)};addEventListener(`wheel`,e=>{e.deltaY>0&&E(!0)},{passive:!0,signal:v});let D=0,O=!1;addEventListener(`touchstart`,e=>{D=e.touches[0]?.clientY??0,O=!!e.target.closest?.(`.hx__stage`)},{passive:!0,signal:v}),addEventListener(`touchmove`,e=>{!O&&D-(e.touches[0]?.clientY??D)>24&&E(!0)},{passive:!0,signal:v}),addEventListener(`keydown`,e=>{[`ArrowDown`,`PageDown`,`End`,` `].includes(e.key)&&(e.key===` `&&e.target.closest?.(`a, button, input, textarea, select`)||E())},{signal:v}),document.addEventListener(`click`,e=>{let t=e.target.closest?.(`a[href^="#"]`);if(!t||!x)return;let n=t.getAttribute(`href`)||``;!b&&n.length>1&&n!==`#story`&&(T=document.querySelector(n)),E()},{signal:v});let k=!1,re=0,ie=0,A=0,j=0,M=0,ae=0,oe=!1,N=()=>{if(b)return;if(y>=g.length-1){ne();return}if(f.blend<1){oe=!0;return}let e=g[y+1];if(!f.morphTo(e,1))return;y++;let t=_[e];f.restPitch=t.pitch,f.yawHome=t.home,f.yawSwing=t.swing??.45,f.iceTo=e===0?1:.55,f.coreTo=+(e===0),f.kick(.8,1.5),f.vyaw+=4,dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`cube`,i:y}})),s.textContent=y===g.length-1?u[2]||``:u[1]||``,ee(s.parentElement),d[y]&&te(d[y][0],d[y][1])};f.onFrame=()=>{oe&&f.blend>=1&&(oe=!1,N())},o.addEventListener(`click`,()=>{!b&&A<=6&&N()});let se=()=>{if(!b&&y===0)return;b=!1,S++,y=0,oe=!1,T=null,e.hide();let n=document.querySelector(`.world`);n?.classList.remove(`is-named`),n?.style.setProperty(`--halo`,`0`),t.classList.remove(`is-burst`,`is-face`),o.disabled=!1,r.style.display=``,f.shapeA=f.shapeB=0,f.blend=1,f.restPitch=_[0].pitch,f.yawHome=_[0].home,f.yawSwing=.45,f.ice=f.iceTo=1,f.core=f.coreTo=1,f.kick(1.3,1.2),s.textContent=u[0]||``,ee(s.parentElement),d[0]&&te(d[0][0],d[0][1])},P=!1,F=()=>{scrollY>innerHeight*.9?P=!0:scrollY>3||(P&&(P=!1,se()),C())};if(addEventListener(`scroll`,()=>{x&&!b&&scrollY>innerHeight*.5?(w(),P=!0):F()},{passive:!0,signal:v}),m===`reload`||m===`back_forward`){let e=()=>setTimeout(()=>{v.aborted||F()},300);document.readyState===`complete`?e():addEventListener(`load`,e,{once:!0,signal:v})}else!location.hash&&scrollY<40?C():P=!0;if(n)return;let ce=e=>{let t=r.getBoundingClientRect(),n=Math.min(t.width,t.height)/2;return[(e.clientX-(t.left+t.width/2))/n,-(e.clientY-(t.top+t.height/2))/n]};o.addEventListener(`pointerdown`,e=>{if(b)return;k=!0,A=0,re=e.clientX,ie=e.clientY,j=performance.now(),M=ae=0,f.held=!0,f.vyaw=f.vpitch=0,o.setPointerCapture(e.pointerId);let[t,n]=ce(e);f.press(t,n,!0)}),o.addEventListener(`pointermove`,e=>{if(b)return;let[t,n]=ce(e);if(k){let i=performance.now(),a=Math.max(8,i-j)/1e3,o=e.clientX-re,s=e.clientY-ie;A+=Math.abs(o)+Math.abs(s);let c=r.getBoundingClientRect(),l=1.1/(.27*Math.min(c.width,c.height));f.yaw-=o*l,f.pitch=h(f.pitch-s*l,-1.45,1.1),M=M*.5+-o*l/a*.5,ae=ae*.5+-s*l/a*.5,re=e.clientX,ie=e.clientY,j=i,f.press(t,n,!0)}else i&&f.press(t,n,Math.hypot(t,n)<.8)});let I=e=>{if(!k)return;k=!1;let t=performance.now()-j>90;f.vyaw=t?0:h(M,-12,12),f.vpitch=t?0:h(ae,-6,6),f.held=!1;let[n,r]=ce(e);f.press(n,r,i&&Math.hypot(n,r)<.8)};o.addEventListener(`pointerup`,I),o.addEventListener(`pointercancel`,I),o.addEventListener(`pointerleave`,()=>{k||(f.poke.to=0)});let L=scrollY;addEventListener(`scroll`,()=>{let e=scrollY-L;L=scrollY,b||(f.wob.v+=h(Math.abs(e)*.05,0,2.5))},{passive:!0,signal:v}),setTimeout(()=>f.kick(1.3,1.2),450)}function b(){let e=Array.from(document.querySelectorAll(`.st__b`));if(!e.length)return;let t=document.documentElement,r=document.querySelector(`.st__hint`),i=r?.querySelector(`b`),o=document.querySelector(`.endx`),s=matchMedia(`(hover: hover) and (pointer: fine)`).matches,c=t=>{if(t<0)return 0;let n=e[t].getBoundingClientRect();return Math.round(scrollY+n.top+n.height/2-innerHeight/2)},l=()=>{let t=0,n=1/0;return e.forEach((e,r)=>{let i=Math.abs(c(r)-scrollY);i<n&&(n=i,t=r)}),{at:t,d:n}},u=(t,n=scrollY)=>{let r=e.length,i=c(r-1);if(t>0){if(n>=i-2)return null;for(let e=0;e<r;e++)if(c(e)>n+2)return e}else{if(n>i+innerHeight*.55||n<=2)return null;for(let e=r-1;e>=0;e--)if(c(e)<n-2)return e;return-1}return null},d=!1,f=0,p=0,m=!1,h=0,g=e=>{v.aborted||(d=!0,clearTimeout(h),h=window.setTimeout(()=>{d=!1},1500),dispatchEvent(new CustomEvent(`scroll-go`,{detail:{y:c(e),done:()=>{d=!1,clearTimeout(h)}}})))},_=0,y=0;if(window.__wheelGate=(e,n)=>{if(n.ctrlKey||t.classList.contains(`is-locked`)||Math.abs(e)<1)return!1;let r=u(Math.sign(e));if(r===null)return!1;let i=performance.now(),a=Math.abs(e),o=i-_>220||a>=40&&a===y||a>y*1.6+6;return _=i,y=a,d||(o||l().d>3)&&g(r),!0},addEventListener(`keydown`,e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;let n=e.target;if(n.closest(`input, textarea, select, [contenteditable]`)||e.key===` `&&n.closest(`a, button`))return;let r=e.key===`ArrowDown`||e.key===`PageDown`||e.key===` `&&!e.shiftKey?1:e.key===`ArrowUp`||e.key===`PageUp`||e.key===` `&&e.shiftKey?-1:0;if(!r||t.classList.contains(`is-locked`))return;let i=u(r);i!==null&&(e.preventDefault(),d||g(i))},{signal:v}),!s&&!n&&!a){let n=0,r=0,i=0,a=!1,o=0,s=0,l=0;addEventListener(`touchstart`,e=>{a=!1,i=0,e.touches.length===1&&(r=o=e.touches[0].clientY,s=performance.now(),n=scrollY,l=0)},{passive:!0,signal:v}),addEventListener(`touchmove`,e=>{if(e.touches.length!==1){a=!1;return}let c=e.touches[0].clientY,f=performance.now();l=(o-c)/Math.max(8,f-s),o=c,s=f;let p=r-c;if(!i){if(Math.abs(p)<6)return;i=Math.sign(p),a=!d&&!t.classList.contains(`is-locked`)&&!t.classList.contains(`menu-open`)&&u(i,n)!==null}a&&(e.cancelable&&e.preventDefault(),window.scrollTo(0,n+p))},{passive:!1,signal:v}),addEventListener(`touchend`,()=>{if(!a)return;a=!1;let t=scrollY-n,r=u(i,n);if(r!==null&&Math.sign(t)===i&&(Math.abs(t)>innerHeight*.045||Math.abs(l)>.2))g(r);else{let t=-1,r=n;e.forEach((e,i)=>{let a=Math.abs(c(i)-n);a<r&&(r=a,t=i)}),g(t)}},{signal:v}),addEventListener(`touchcancel`,()=>{a&&(a=!1,b())},{signal:v})}addEventListener(`touchstart`,()=>{m=!0,clearTimeout(p)},{passive:!0,signal:v}),addEventListener(`touchend`,()=>{m=!1},{passive:!0,signal:v});let b=()=>{if(d||m||n||a)return;let t=e.length,r=scrollY;if(r<=3||r>=c(t-1)-3)return;let{at:i,d:o}=l();r<c(0)&&r<o?g(-1):o>3&&g(i)},x=-1,S=()=>{let{at:t,d:a}=l(),c=a<innerHeight*.5?t:-1;if(e.forEach((e,t)=>e.classList.toggle(`is-in`,t===c||n)),clearTimeout(p),p=window.setTimeout(b,s?260:180),!r)return;let u=o?.getBoundingClientRect(),d=c>=0&&!(u&&u.top<innerHeight*.75);r.classList.toggle(`is-on`,d),i&&c>=0&&(i.textContent=String(c+1)),c>=0&&c!==x&&dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`line`,i:c}})),x=c,r.classList.remove(`is-nudge`),clearTimeout(f),d&&!n&&(f=window.setTimeout(()=>r.classList.add(`is-nudge`),2200))};addEventListener(`scroll`,S,{passive:!0,signal:v}),addEventListener(`resize`,S,{signal:v}),S()}function x(e){let t=document.querySelector(`.world`),n=document.querySelector(`.hx`),r=document.querySelector(`#about`);if(!t||!n)return;let i=()=>{let i=n.offsetHeight,a=h((scrollY-i*.2)/(i*.6),0,1),o=r?.classList.contains(`is-live`)?r.getBoundingClientRect():void 0,s=o?h((innerHeight-o.top)/(innerHeight*.7),0,1)*h(o.bottom/(innerHeight*.7),0,1):0;s>.01&&!e.on&&(e.appear(),dispatchEvent(new CustomEvent(`face-met`))),e.setPlace(o&&o.top<innerHeight*1.2&&o.bottom>-innerHeight*.2?1:0);let c=a*(1-s);n.style.setProperty(`--out`,h(scrollY/(i*.8),0,1).toFixed(3)),t.style.setProperty(`--out`,h(scrollY/(i*.8),0,1).toFixed(3)),t.style.setProperty(`--veil`,(a*a*(3-2*a)*.6).toFixed(3)),t.querySelector(`canvas`)?.toggleAttribute(`data-dim`,a>.98),t.style.setProperty(`--photo`,(1-a*.75).toFixed(3)),e.setScatter(c),t.style.setProperty(`--halo`,e.on?(1-a).toFixed(3):`0`),t.classList.toggle(`is-about`,s>.5)};addEventListener(`scroll`,i,{passive:!0,signal:v}),addEventListener(`resize`,i,{signal:v}),i(),addEventListener(`face-poke`,t=>{let n=t.detail;e.burst(n.x,n.y)},{signal:v})}function S(e){v=e;let t=document.querySelector(`.world__face`),n=document.querySelector(`.hx`),r=n?.querySelector(`.hx__who`),i=a&&n&&r?()=>n.offsetHeight-r.offsetTop+14:void 0,o=t?m(t,t.dataset.face||``,{lift:i}):null;o&&o.ok||document.querySelector(`.world`)?.classList.add(`no-face`);let s=o&&o.ok?o:{ok:!1,burst(){},appear(){},hide(){},setScatter(){},setPlace(){},on:!0};return y(s),b(),x(s),()=>{document.documentElement.classList.contains(`is-locked`)&&dispatchEvent(new CustomEvent(`scroll-lock`,{detail:!1})),window.__wheelGate=void 0}}var C={cardHeight:.6,gap:14,radius:10,lensWidth:.74,lensHeight:1.18,tilt:62,roundness:1,bend:.34,reach:.38,curl:`twist`,dispersion:.45,liquid:0,squeeze:.2,autoplay:!0,interval:4},w=12,ee=45e5,te=2.1,T=20,ne=(e,t)=>((e+t/2)%t+t)%t-t/2,E=e=>Math.min(Math.max(e,0),1),D=e=>1-(1-E(e))**5,O=e=>{let t=E(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},k=`#version 300 es
in vec3 position;
in vec2 uv;
uniform vec4 uRect;
uniform vec2 uResolution;
out vec2 vUv;
out vec2 vLocal;
void main() {
  vUv = uv;
  vLocal = vec2(position.x, -position.y) * uRect.zw;
  vec2 px = uRect.xy + vLocal;
  gl_Position = vec4(px.x / uResolution.x * 2.0 - 1.0, 1.0 - px.y / uResolution.y * 2.0, 0.0, 1.0);
}`,re=`#version 300 es
precision highp float;
uniform sampler2D tMap;
uniform vec2 uSize;
uniform vec2 uImage;
uniform float uRadius;
uniform float uAlpha;
uniform float uReady;
uniform float uShift;
uniform float uDpr;
uniform vec3 uPlaceholder;
in vec2 vUv;
in vec2 vLocal;
out vec4 fragColor;
float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  float sd = roundedBox(vLocal, uSize * 0.5, min(uRadius, min(uSize.x, uSize.y) * 0.5));
  float mask = clamp(0.5 - sd * uDpr, 0.0, 1.0);
  vec2 local = vLocal / uSize + 0.5;
  float cardAspect = uSize.x / uSize.y;
  float imageAspect = uImage.x / max(uImage.y, 1.0);
  vec2 scale = imageAspect > cardAspect ? vec2(cardAspect / imageAspect, 1.0) : vec2(1.0, imageAspect / cardAspect);
  // no zoom: the whole picture shows (these are screenshots of sites, and their edges matter)
  vec2 uv = vec2(local.x, 1.0 - local.y);
  uv = (uv - 0.5) * scale + 0.5;
  uv.x += uShift * (1.0 - scale.x) * 0.5;
  vec3 image = texture(tMap, uv).rgb;
  vec3 color = mix(uPlaceholder, image, uReady);
  float alpha = mask * uAlpha;
  fragColor = vec4(color * alpha, alpha);
}`,ie=`#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`,A=`#version 300 es
precision highp float;
uniform sampler2D tScene;
uniform vec2 uResolution;
uniform float uDpr;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uAngle;
uniform float uExponent;
uniform float uInner;
uniform float uOuter;
uniform float uFlow;
uniform float uCurl;
uniform float uDispersion;
uniform float uStrength;
uniform float uSceneAlpha;
out vec4 fragColor;
void main() {
  vec2 frag = gl_FragCoord.xy / uDpr;
  vec2 uv = frag / uResolution;
  vec2 rel = frag - vec2(uCenter.x, uResolution.y - uCenter.y);
  float ca = cos(uAngle);
  float sa = sin(uAngle);
  vec2 local = vec2(ca * rel.x + sa * rel.y, -sa * rel.x + ca * rel.y);
  vec2 k = max(abs(local) / uHalf, vec2(1e-5));
  float nd = pow(pow(k.x, uExponent) + pow(k.y, uExponent), 1.0 / uExponent);
  vec2 grad = pow(k, vec2(uExponent - 1.0)) * sign(local) / uHalf * pow(nd, 1.0 - uExponent);
  float glen = max(length(grad), 1e-6);
  float edge = (nd - 1.0) / glen;
  vec2 outward = grad / glen;
  vec2 normal = vec2(ca * outward.x - sa * outward.y, sa * outward.x + ca * outward.y);
  vec2 along = vec2(-normal.y, normal.x);
  float t = clamp((edge + uInner) / (uInner + uOuter), 0.0, 1.0);
  float ramp = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float slope = 16.0 * t * t * (1.0 - t) * (1.0 - t);
  float reachX = rel.x / (uResolution.x * 0.5);
  float side = smoothstep(0.02, 0.3, abs(reachX)) * (uCurl == 0.0 ? sign(reachX) : uCurl);
  float lift = ramp * side * uFlow * uStrength;
  vec2 swirl = along * along.y * side * slope * uFlow * uStrength * 0.35;
  vec2 drift = vec2(0.0, -lift) - swirl;
  vec2 shifted = uv + drift / uResolution;
  vec2 texels = uResolution * uDpr;
  vec2 gx = dFdx(shifted);
  vec2 gy = dFdy(shifted);
  gx *= min(1.0, 3.0 / max(length(gx * texels), 1e-4));
  gy *= min(1.0, 3.0 / max(length(gy * texels), 1e-4));
  vec4 color = textureGrad(tScene, shifted, gx, gy);
  vec2 spread = vec2(0.0, side * slope * uFlow * uStrength) / uResolution * uDispersion;
  float spreadPx = length(spread * texels);
  if (color.a > 0.002 && spreadPx > 0.25) {
    vec3 base = color.rgb / color.a;
    vec3 sumColor = vec3(0.0);
    vec3 sumWeight = vec3(0.0);
    for (int i = 0; i < ${w}; i++) {
      float s = (float(i) + 0.5) / float(${w});
      vec4 c = textureGrad(tScene, shifted + spread * (s - 0.5), gx, gy);
      vec3 w = max(1.0 - abs(vec3(s) - vec3(0.15, 0.5, 0.85)) * 2.6, 0.0) * c.a;
      sumColor += c.rgb * (w / max(c.a, 0.002));
      sumWeight += w;
    }
    vec3 split = mix(base, sumColor / max(sumWeight, vec3(1e-4)), clamp(sumWeight * 2.0, 0.0, 1.0));
    color.rgb = mix(color.rgb, clamp(split, 0.0, 1.0) * color.a, smoothstep(0.25, 1.5, spreadPx));
  }
  fragColor = color * uSceneAlpha;
}`;function j(e,t,n){let r=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(e.getShaderInfoLog(r)),null)},i=r(e.VERTEX_SHADER,t),a=r(e.FRAGMENT_SHADER,n);if(!i||!a)return null;let o=e.createProgram();if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return console.warn(e.getProgramInfoLog(o)),null;let s={},c=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let t=0;t<c;t++){let n=e.getActiveUniform(o,t);s[n.name]=e.getUniformLocation(o,n.name)}return{p:o,u:s}}function M(e){document.querySelectorAll(`[data-reel]`).forEach(t=>ae(t,e))}function ae(e,t){let r=e.querySelector(`.wk__stage`);if(!r)return;let i=[];try{i=JSON.parse(e.querySelector(`[data-items]`)?.textContent||`[]`)}catch{}let a=Array.from(e.querySelectorAll(`[data-item]`));if(!a.length)return;let o=t=>e.querySelector(t),s={name:o(`[data-name]`),kind:o(`[data-kind]`),line:o(`[data-line]`)},c={box:o(`[data-detail]`),meta:o(`[data-d-meta]`),name:o(`[data-d-name]`),roles:o(`[data-d-roles]`),ways:o(`[data-d-ways]`)},l=o(`[data-live]`),u=Array.from(e.querySelectorAll(`[data-digit]`)),d=e.querySelector(`template[data-way]`),f=document.createElement(`canvas`),p=f.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});if(!p)return;let m=j(p,k,re),h=j(p,ie,A);if(!m||!h)return;f.className=`wk__gl`,f.setAttribute(`aria-hidden`,`true`),r.prepend(f),e.classList.add(`is-gl`),e.querySelectorAll(`[data-pick]`).forEach(e=>e.tabIndex=-1),t.addEventListener(`abort`,()=>p.getExtension(`WEBGL_lose_context`)?.loseContext(),{once:!0}),p.clearColor(0,0,0,0);let g=p.getExtension(`EXT_texture_filter_anisotropic`),_=p.createVertexArray();p.bindVertexArray(_);let v=p.createBuffer();p.bindBuffer(p.ARRAY_BUFFER,v),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,-.5,.5,0,0,1,.5,.5,0,1,1]),p.STATIC_DRAW);let y=p.getAttribLocation(m.p,`position`),b=p.getAttribLocation(m.p,`uv`);p.enableVertexAttribArray(y),p.vertexAttribPointer(y,3,p.FLOAT,!1,20,0),b>=0&&(p.enableVertexAttribArray(b),p.vertexAttribPointer(b,2,p.FLOAT,!1,20,12));let x=p.createVertexArray();p.bindVertexArray(x);let S=p.createBuffer();p.bindBuffer(p.ARRAY_BUFFER,S),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),p.STATIC_DRAW);let w=p.getAttribLocation(h.p,`position`);p.enableVertexAttribArray(w),p.vertexAttribPointer(w,2,p.FLOAT,!1,0,0),p.bindVertexArray(null);let M=p.createTexture(),ae=p.createFramebuffer(),oe=2,N=2,se=(e,t)=>{oe=e,N=t,p.bindTexture(p.TEXTURE_2D,M),p.texImage2D(p.TEXTURE_2D,0,p.RGBA,e,t,0,p.RGBA,p.UNSIGNED_BYTE,null),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR_MIPMAP_LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.bindFramebuffer(p.FRAMEBUFFER,ae),p.framebufferTexture2D(p.FRAMEBUFFER,p.COLOR_ATTACHMENT0,p.TEXTURE_2D,M,0),p.bindFramebuffer(p.FRAMEBUFFER,null)};se(2,2);let P=a.map((e,t)=>({...i[t],el:e,texture:p.createTexture(),aspect:1.6,loaded:!1,failed:!1,ready:0,color:[.2,.3,.25],image:[1600,1e3]})),F=P.length,ce=(window.devicePixelRatio||1)*innerWidth>1400,I=e=>{let n=new Image;n.decoding=`async`,n.onload=()=>{if(!t.aborted){p.bindTexture(p.TEXTURE_2D,e.texture),p.pixelStorei(p.UNPACK_FLIP_Y_WEBGL,!0),p.pixelStorei(p.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),p.texImage2D(p.TEXTURE_2D,0,p.RGBA,p.RGBA,p.UNSIGNED_BYTE,n),p.pixelStorei(p.UNPACK_FLIP_Y_WEBGL,!1),p.generateMipmap(p.TEXTURE_2D),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR_MIPMAP_LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),g&&p.texParameterf(p.TEXTURE_2D,g.TEXTURE_MAX_ANISOTROPY_EXT,8),e.image=[n.naturalWidth||1,n.naturalHeight||1],e.aspect=e.image[0]/e.image[1];try{let t=document.createElement(`canvas`);t.width=t.height=8;let r=t.getContext(`2d`,{willReadFrequently:!0});if(r){r.drawImage(n,0,0,8,8);let t=r.getImageData(0,0,8,8).data,i=[0,0,0];for(let e=0;e<t.length;e+=4)i[0]+=t[e],i[1]+=t[e+1],i[2]+=t[e+2];e.color=i.map(e=>e/64/255)}}catch{}e.loaded=!0,W=!0,$()}},n.onerror=()=>{e.failed=!0,W=!0,$()},n.src=(ce?e.el.dataset.big:e.el.dataset.small)||``},L=1,R=1,z=1,B=0,V=0,H=0,U=`spring`,le=0,ue=0,de=performance.now(),fe=!1,W=!0,pe=-1,me=-1/0,he=performance.now(),ge=!1,G=0,K=0,q=null,_e=``,ve=1,ye=0,be=0,xe=0,Se=!1,Ce=80,we=180,J={x:0,y:0,vx:0,vy:0,ready:!1},Y={x:0,y:0,over:!1,down:!1,id:-1,startX:0,startY:0,startPos:0,dragging:!1,touch:!1,samples:[]},X={t:0,running:!1,done:!1,skip:!1},Te=()=>{X.running?X.t=1:X.done||(X.skip=!0)},Z={index:-1,pending:-1,t:0,v:0,target:0},Ee=[],De=()=>{let e=Math.max(24,Math.min(C.cardHeight*R,R-T-Ce-32)),t=(P[0]?.aspect||1.6)*e;t>L*.82&&(e*=L*.82/t);let n=P.map(t=>t.aspect*e),r=[],i=0;for(let e=0;e<n.length;e++)r.push(i+n[e]/2),i+=n[e]+C.gap;return{cardH:e,widths:n,centers:r,gap:C.gap,loop:Math.max(i,1)}},Oe=(e,t)=>{let n=0,r=1/0;for(let i=0;i<e.centers.length;i++){let a=Math.abs(ne(e.centers[i]-t,e.loop));a<r&&(r=a,n=i)}return n},ke=(e,t)=>t+ne(e.centers[Oe(e,t)]-t,e.loop),Ae=(e,t,n)=>{let r=Oe(e,n),i=ne(n-e.centers[r],e.loop);return Math.round((n-i-e.centers[r])/e.loop)*t.loop+t.centers[r]+i*(t.widths[r]/e.widths[r])},je=(e,t)=>{let n=ke(e,H),r=Oe(e,n);for(let i=0;i<Math.abs(t);i++){let i=(r+(t>0?1:F-1))%F;n+=t>0?e.widths[r]/2+e.gap+e.widths[i]/2:-(e.widths[i]/2+e.gap+e.widths[r]/2),r=i}H=n,U=`spring`,W=!0,$(),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`line`,i:r}}))},Me=(e,t)=>{let n=(t%F+F)%F;H+=ne(e.centers[n]-H,e.loop),U=`spring`,W=!0,$()},Ne=t=>{let n=P[t];e.classList.remove(`is-swap`),e.offsetWidth,e.classList.add(`is-swap`),s.name&&(s.name.textContent=n.name),s.kind&&(s.kind.textContent=n.kind),s.line&&(s.line.textContent=n.line);let r=String(t+1).padStart(2,`0`);u.forEach((e,t)=>{e.style.transform=`translateY(${-Number(r[t])*10}%)`}),l&&(l.textContent=`${n.name}, ${t+1} / ${F}`)},Pe=e=>{let t=P[e];c.meta&&c.meta.replaceChildren(...t.meta.map(e=>Object.assign(document.createElement(`span`),{textContent:e}))),c.name&&(c.name.textContent=`${t.name}. ${t.what}`),c.roles&&c.roles.replaceChildren(...t.roles.map(e=>Object.assign(document.createElement(`li`),{textContent:e}))),c.ways&&d&&c.ways.replaceChildren(...t.ways.map(e=>{let n=d.content.firstElementChild.cloneNode(!0);return n.href=e.href,n.querySelector(`span`).textContent=e.label,e.play?(n.dataset.play=e.href,n.dataset.playTitle=t.name):(n.target=`_blank`,n.rel=`noopener`),n}))},Fe=t=>{Z.index=t,Z.pending=-1,Z.target=1,Pe(t),c.box.hidden=!1;let n=r.querySelector(`.wk__cap`);n&&(we=n.offsetHeight-Ce+4),requestAnimationFrame(()=>{Z.target>0&&e.classList.add(`is-open`)}),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`open`}})),setTimeout(()=>c.name?.focus({preventScroll:!0}),80),W=!0,$()},Q=()=>(Z.pending=-1,Z.target!==0&&(Z.target=0,e.classList.remove(`is-open`),setTimeout(()=>{Z.target===0&&(c.box.hidden=!0)},300),W=!0,$(),!0));o(`[data-close]`)?.addEventListener(`click`,e=>{e.stopPropagation(),Q(),r.focus({preventScroll:!0})},{signal:t}),e.querySelectorAll(`[data-pick]`).forEach(e=>e.addEventListener(`click`,()=>{let t=q||De();Me(t,Number(e.dataset.pick)),Z.pending=Number(e.dataset.pick)},{signal:t})),addEventListener(`work-open`,e=>{let t=P.findIndex(t=>t.slug===e.detail);if(t<0)return;let n=q||De();Me(n,t),Z.pending=t,Te()},{signal:t});let Ie=()=>{L=Math.max(1,r.clientWidth),R=Math.max(1,r.clientHeight);let e=r.querySelector(`.wk__cap`);e&&(Ce=e.offsetHeight-(c.box.hidden?0:c.box.offsetHeight)),z=Math.min(window.devicePixelRatio||1,2,Math.sqrt(ee/(L*R))),f.width=Math.round(L*z),f.height=Math.round(R*z),f.style.width=`${L}px`,f.style.height=`${R}px`,se(Math.max(2,Math.round(L*z)),Math.max(2,Math.round(R*z))),W=!0};Ie();let Le=!1,Re=i=>{if(ue=0,t.aborted)return;Le&&(Le=!1,Ie());let a=Math.min(.05,Math.max(.001,(i-de)/1e3));de=i;let o=De(),s=!1;if(q&&q.loop!==o.loop&&(B=Ae(q,o,B),H=Ae(q,o,H),Y.startPos=B+(Y.x-Y.startX),s=!0),q=o,!X.running&&!X.done&&fe&&P.every(e=>e.loaded||e.failed)&&(H=ke(o,H),B=H,X.running=!n&&!X.skip,X.done=n||X.skip,X.t=0),X.running&&(X.t=Math.min(1,X.t+a/te),X.t>=1&&(X.running=!1,X.done=!0),s=!0),U===`wheel`&&i-le>150&&(H=ke(o,H),U=`spring`),Y.dragging)s=!0;else{let e=U===`wheel`?80:55,t=2*Math.sqrt(e),n=Math.ceil(a/(1/240)),r=a/n;for(let i=0;i<n;i++){let n=e*(H-B)-t*V;V+=n*r,B+=V*r}Math.abs(H-B)<.05&&Math.abs(V)<.5?(B=H,V=0):s=!0}if(Math.abs(B)>o.loop*8){let e=Math.round(B/o.loop)*o.loop;B-=e,H-=e,Y.startPos-=e}let c=Oe(o,B);c!==pe&&(pe=c,Ne(c)),Z.pending>=0&&X.done&&U===`spring`&&Math.abs(H-B)<30&&Math.abs(V)<400&&(c===Z.pending?Fe(c):Z.pending=-1),C.autoplay&&!n&&X.done&&Z.target===0&&Z.t<.01&&!Y.over&&!Y.down&&!ge&&U===`spring`&&Math.abs(H-B)<1&&i-me>3e3&&i-he>C.interval*1e3&&(he=i,je(o,1)),C.autoplay&&!n&&(s=!0);let l=Math.abs(B-be)/a;be=B;let u=n?0:Math.min(l/2600,1);ye+=(u-ye)*(1-Math.exp(-a/(u>ye?.07:.35))),ye>.001&&(s=!0);let d=Math.max(-1,Math.min(1,V/2200)),g=2*Math.sqrt(120)*.32;K+=(120*(d-G)-g*K)*a,G+=K*a,(Math.abs(G)>5e-4||Math.abs(K)>.005)&&(s=!0),Z.v+=(64*(Z.target-Z.t)-16*Z.v)*a,Z.t+=Z.v*a,Math.abs(Z.target-Z.t)<5e-4&&Math.abs(Z.v)<.001?(Z.t=Z.target,Z.v=0):s=!0;let v=E(Z.t),y=O(v),b=Z.index>=0&&Z.index<F?o.widths[Z.index]:o.cardH,S=(T+Ce)/2,w=(T+Ce+we)/2,ee=R-T-Ce-we-24,k=Math.max(.72,Math.min(1.3,ee/o.cardH,L*.92/b)),re=1+(k-1)*y,ie=S+(w-S)*y;(Math.abs(re-ve)>5e-4||Math.abs(ie-xe)>.2)&&(ve=re,xe=ie,e.style.setProperty(`--wk-lift`,ve.toFixed(4)),e.style.setProperty(`--wk-shift`,`${xe.toFixed(1)}px`)),e.style.setProperty(`--wk-half`,`${(o.cardH/2).toFixed(1)}px`);let A=X.running?X.t:+!!X.done,j=X.done?1:X.running?O((A-.3)/.65):0,se=X.done||X.running?1:0,ce=L/2,I=R/2-xe,Se=R/2-S;J.ready||=(J.x=ce,J.y=Se,!0);let Te=2*Math.sqrt(110)*.8;J.vx+=(110*(ce-J.x)-Te*J.vx)*a,J.vy+=(110*(Se-J.y)-Te*J.vy)*a,J.x+=J.vx*a,J.y+=J.vy*a;let Me=Math.max(L,o.cardH*2.4),Pe=C.lensWidth*Me/2,Q=C.lensHeight*Me/2,$=Math.abs(G)*C.liquid;Pe*=1+$*.16,Q*=1-$*.08;let ze=J.x-G*14*C.liquid;for(let e of P)e.loaded&&e.ready<1&&(e.ready=Math.min(1,e.ready+a/.45),s=!0);if(W||s||Y.dragging){W=!1,Ee=[],p.bindFramebuffer(p.FRAMEBUFFER,ae),p.viewport(0,0,oe,N),p.clear(p.COLOR_BUFFER_BIT),p.enable(p.BLEND),p.blendFunc(p.ONE,p.ONE_MINUS_SRC_ALPHA),p.useProgram(m.p),p.bindVertexArray(_),p.uniform2f(m.u.uResolution,L,R),p.uniform1f(m.u.uDpr,z),p.uniform1f(m.u.uRadius,C.radius),p.uniform1i(m.u.tMap,0);let e=1-E(C.squeeze)*ye,t=[];for(let n=0;n<F;n++){let r=o.widths[n],i=ne(o.centers[n]-B,o.loop);for(let a=-3;a<=3;a++){let s=i+a*o.loop;if(Math.abs(s)-r/2>L+40)continue;let c=ce+s,l=I,u=e,d=1;if(X.running||!X.done){let e=E((A-Math.min(Math.abs(s)/(L*.6),1)*.34)/.6);d=E(e*4),l+=(1-D(e))*R*.62,u*=.5+.5*O((e-.18)/.82)}if(v>0){if(n===Z.index&&Math.abs(s)<r)u*=1+(k-1)*y;else{let e=Math.min(Math.abs(s)/L,1)*.25,t=O(v*1.25-e);c+=Math.sign(s)*t*L*.7,d*=1-t}}let f=r*u;d<=.001||c+f/2<-40||c-f/2>L+40||t.push({i:n,rel:s,x:c,y:l,cw:f,ch:o.cardH*u,alpha:d})}}t.sort((e,t)=>Math.abs(t.rel)-Math.abs(e.rel));for(let e of t){let t=P[e.i];p.activeTexture(p.TEXTURE0),p.bindTexture(p.TEXTURE_2D,t.texture),p.uniform4f(m.u.uRect,e.x,e.y,e.cw+2,e.ch+2),p.uniform2f(m.u.uSize,e.cw,e.ch),p.uniform2f(m.u.uImage,t.image[0],t.image[1]),p.uniform1f(m.u.uAlpha,e.alpha),p.uniform1f(m.u.uReady,t.ready),p.uniform1f(m.u.uShift,n?0:Math.max(-1,Math.min(1,e.rel/(L*.75)))),p.uniform3f(m.u.uPlaceholder,t.color[0],t.color[1],t.color[2]),p.drawArrays(p.TRIANGLE_STRIP,0,4),Ee.push({index:e.i,x0:e.x-e.cw/2,x1:e.x+e.cw/2,y0:e.y-e.ch/2,y1:e.y+e.ch/2})}p.bindFramebuffer(p.FRAMEBUFFER,null),p.bindTexture(p.TEXTURE_2D,M),p.generateMipmap(p.TEXTURE_2D),p.viewport(0,0,f.width,f.height),p.disable(p.BLEND),p.clear(p.COLOR_BUFFER_BIT),p.useProgram(h.p),p.bindVertexArray(x);let r=h.u;p.uniform1i(r.tScene,0),p.uniform2f(r.uResolution,L,R),p.uniform1f(r.uDpr,z),p.uniform2f(r.uCenter,ze,J.y),p.uniform2f(r.uHalf,Math.max(Pe,1),Math.max(Q,1)),p.uniform1f(r.uAngle,C.tilt*Math.PI/180),p.uniform1f(r.uExponent,2+(1-E(C.roundness))**1.5*10);let i=Math.max(4,C.reach*(Math.max(Pe,1)+Math.max(Q,1))*.5);p.uniform1f(r.uInner,i),p.uniform1f(r.uOuter,i*1.6),p.uniform1f(r.uFlow,C.bend*(Math.max(Pe,1)+Math.max(Q,1))*.45),p.uniform1f(r.uCurl,C.curl===`rise`?1:C.curl===`fall`?-1:0),p.uniform1f(r.uDispersion,C.dispersion*.12*(1+Math.abs(G)*C.liquid*1.2)),p.uniform1f(r.uStrength,j*(1-y)),p.uniform1f(r.uSceneAlpha,se),p.drawArrays(p.TRIANGLES,0,3),p.bindVertexArray(null)}let Be=``;if(Y.over&&!Y.dragging&&X.done){let e=Ee.find(e=>Y.x>=e.x0&&Y.x<=e.x1&&Y.y>=e.y0&&Y.y<=e.y1);Z.target>0?Be=`close`:e&&e.index===pe&&(Be=`open`)}if(Be!==_e){_e=Be;let e=_e===`open`?r.dataset.openLabel:_e===`close`?r.dataset.closeLabel:r.dataset.cursor,t=document.querySelector(`.cur__label`);t&&e&&Y.over&&!Y.touch&&(t.textContent=e)}fe&&(s||!X.done||W||Y.down)&&(ue=requestAnimationFrame(Re))},$=()=>{ue||!fe||t.aborted||(de=performance.now(),ue=requestAnimationFrame(Re))},ze=e=>{let t=r.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]};r.addEventListener(`pointerdown`,e=>{if(e.button>0||e.target.closest(`a, button`))return;X.running&&(X.t=1);let[t,n]=ze(e);Object.assign(Y,{down:!0,id:e.pointerId,touch:e.pointerType===`touch`,startX:t,startY:n,x:t,y:n,startPos:B,dragging:!1,samples:[{x:t,t:performance.now()}]}),me=performance.now(),Math.abs(V)>40&&(H=B,V=0),W=!0,$()},{signal:t}),r.addEventListener(`pointermove`,t=>{let[n,i]=ze(t);if(Y.x=n,Y.y=i,Y.over=!0,Y.down&&t.pointerId===Y.id){let a=n-Y.startX,o=i-Y.startY,s=Y.touch?10:5;if(!Y.dragging){if(Y.touch&&Math.abs(o)>s&&Math.abs(o)>Math.abs(a)){Y.down=!1;return}if(Math.abs(a)>s){Y.dragging=!0,Y.startX=n,Y.startPos=B,Q();try{r.setPointerCapture(t.pointerId)}catch{}e.classList.add(`is-drag`)}}if(Y.dragging){B=Y.startPos-(n-Y.startX),H=B,V=0;let e=performance.now();for(Y.samples.push({x:n,t:e});Y.samples.length>2&&e-Y.samples[0].t>100;)Y.samples.shift()}}W=!0,$()},{signal:t}),r.addEventListener(`pointerup`,t=>{if(!Y.down||t.pointerId!==Y.id)return;Y.down=!1,e.classList.remove(`is-drag`);let n=De();if(me=performance.now(),Y.dragging){Y.dragging=!1;let e=performance.now(),t=Y.samples[0],r=Y.samples[Y.samples.length-1],i=0;t&&r&&r.t>t.t&&e-r.t<70&&(i=-((r.x-t.x)/(r.t-t.t))*1e3),V=i;let a=ke(n,B+i*.32);H=a,Math.abs(i)>400&&Math.abs(a-B)<1&&je(n,i>0?1:-1),U=`spring`,$();return}if(Q())return;let[r,i]=ze(t),a=Ee.find(e=>r>=e.x0&&r<=e.x1&&i>=e.y0&&i<=e.y1);if(a){if(a.index===pe&&Math.abs(H-B)<2)Fe(a.index);else{let e=(a.x0+a.x1)/2-L/2;H=ke(n,B+e),U=`spring`,Z.pending=a.index,$()}}},{signal:t}),r.addEventListener(`pointerleave`,()=>{Y.over=!1,W=!0,$()},{signal:t}),r.addEventListener(`pointercancel`,()=>{Y.down=!1,Y.dragging=!1,e.classList.remove(`is-drag`),H=ke(De(),B),U=`spring`,$()},{signal:t}),r.addEventListener(`wheel`,e=>{if(e.ctrlKey)return;let t=e.deltaX,n=e.deltaY;if(e.shiftKey&&Math.abs(t)<Math.abs(n)&&(t=n,n=0),Math.abs(t)<=Math.abs(n))return;let r=e.deltaMode===1?16:e.deltaMode===2?R:1;e.preventDefault(),X.running&&(X.t=1),me=performance.now(),Q()||(H+=Math.max(-120,Math.min(120,t*r))*1.25,U=`wheel`,le=performance.now(),$())},{passive:!1,signal:t}),r.addEventListener(`keydown`,e=>{let t=De();if(e.key===`ArrowRight`||e.key===`ArrowDown`)e.preventDefault(),Q(),me=performance.now(),je(t,1);else if(e.key===`ArrowLeft`||e.key===`ArrowUp`)e.preventDefault(),Q(),me=performance.now(),je(t,-1);else if(e.key===`Home`)e.preventDefault(),Q(),Me(t,0);else if(e.key===`End`)e.preventDefault(),Q(),Me(t,F-1);else if(e.key===`Escape`)Q()&&e.preventDefault();else if(e.key===`Enter`||e.key===` `){if(e.target!==r||(e.preventDefault(),Q()||pe<0))return;Fe(pe)}},{signal:t}),addEventListener(`keydown`,t=>{t.key===`Escape`&&Z.target>0&&e.contains(document.activeElement)&&Q()},{signal:t}),r.addEventListener(`focus`,()=>ge=!0,{signal:t}),r.addEventListener(`blur`,()=>ge=!1,{signal:t}),document.addEventListener(`visibilitychange`,()=>{document.hidden||$()},{signal:t});let Be=new ResizeObserver(()=>{Le=!0,$()});Be.observe(r);let Ve=new IntersectionObserver(e=>{if(fe=e[e.length-1].isIntersecting,fe&&!Se){Se=!0,P.forEach(I);let e=new URLSearchParams(location.search).get(`p`),t=e?P.findIndex(t=>t.slug===e):-1;t>=0&&(Z.pending=t,Te(),H=De().centers[t],B=H)}$()},{rootMargin:`300px 0px`});Ve.observe(r),t.addEventListener(`abort`,()=>{Be.disconnect(),Ve.disconnect(),cancelAnimationFrame(ue)},{once:!0})}var oe=(e,t,n)=>Math.max(t,Math.min(n,e));function N(e){let t=document.querySelector(`[data-services]`);if(!t||a||n)return;let r=t.querySelector(`.sv__gl`),o=Array.from(t.querySelectorAll(`.sv__item`)),s=Array.from(t.querySelectorAll(`.sv__tab`)),c=o.length;if(!r||!c)return;t.classList.add(`is-live`);let u=new l(r,{floor:0,ice:.55,focal:2.55,maxDpr:1.5});if(!u.ok){t.classList.remove(`is-live`);return}u.yawHome=.25,u.yawSwing=.38,u.restPitch=-.12,u.pitchSwing=.06,u.roll=.04,u.iceTo=.55,u.core=u.coreTo=0,u.morphTo(Number(o[0].dataset.shape),.01);let d=0,f=0,p=e=>{e!==d&&(d=e,o.forEach((t,n)=>t.classList.toggle(`is-on`,n===e)),s.forEach((t,n)=>{t.classList.toggle(`is-on`,n===e),t.classList.toggle(`is-done`,n<e)}),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`line`,i:e}})))};u.onFrame=()=>{let e=Number(o[f].dataset.shape);u.shapeB!==e&&u.morphTo(e,.85)&&u.kick(.86,.6)};let m=()=>{let e=t.getBoundingClientRect(),n=Math.max(1,e.height-innerHeight),r=Math.min(.9999,Math.max(0,-e.top/n));t.style.setProperty(`--p`,r.toFixed(4));let i=Math.min(c-1,Math.floor(r*c));s.forEach((e,t)=>e.style.setProperty(`--f`,String(Math.min(1,Math.max(0,r*c-t))))),f=i,p(i)};m(),addEventListener(`scroll`,m,{passive:!0,signal:e}),addEventListener(`resize`,m,{signal:e}),s.forEach((n,r)=>n.addEventListener(`click`,()=>{let e=t.getBoundingClientRect().top+scrollY,n=t.offsetHeight-innerHeight;dispatchEvent(new CustomEvent(`scroll-go`,{detail:{y:Math.round(e+n*((r+.5)/c))}}))},{signal:e}));let h=t.querySelector(`.sv__stage`),g=e=>{let t=r.getBoundingClientRect(),n=Math.min(t.width,t.height)/2;return[(e.clientX-(t.left+t.width/2))/n,-(e.clientY-(t.top+t.height/2))/n]},_=!1,v=0,y=0,b=0,x=0,S=0,C=0;h.addEventListener(`pointerdown`,e=>{if(e.button!==0)return;_=!0,b=0,v=e.clientX,y=e.clientY,x=performance.now(),S=C=0,u.held=!0,u.vyaw=u.vpitch=0,h.setPointerCapture(e.pointerId);let[n,r]=g(e);u.press(n,r,!0),t.classList.add(`is-hold`)},{signal:e}),h.addEventListener(`pointermove`,e=>{let[t,n]=g(e);if(_){let i=performance.now(),a=Math.max(8,i-x)/1e3,o=e.clientX-v,s=e.clientY-y;b+=Math.abs(o)+Math.abs(s);let c=r.getBoundingClientRect(),l=1.1/(.27*Math.min(c.width,c.height));u.yaw-=o*l,u.pitch=oe(u.pitch-s*l,-1.45,1.1),S=S*.5+-o*l/a*.5,C=C*.5+-s*l/a*.5,v=e.clientX,y=e.clientY,x=i,u.press(t,n,!0)}else i&&u.press(t,n,Math.hypot(t,n)<.8)},{signal:e});let w=e=>{if(!_)return;_=!1,t.classList.remove(`is-hold`);let n=performance.now()-x>90;u.vyaw=n?0:oe(S,-12,12),u.vpitch=n?0:oe(C,-6,6),u.held=!1;let[r,a]=g(e);u.press(r,a,i&&Math.hypot(r,a)<.8),b<=6&&(u.kick(.72,1.2),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`cube`,i:d+1}})))};h.addEventListener(`pointerup`,w,{signal:e}),h.addEventListener(`pointercancel`,w,{signal:e}),h.addEventListener(`pointerleave`,()=>{_||u.press(0,0,!1)},{signal:e});let ee=scrollY;addEventListener(`scroll`,()=>{let e=scrollY-ee;ee=scrollY,u.wob.v+=oe(Math.abs(e)*.04,0,2)},{passive:!0,signal:e})}var se=800/796,P=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function F(e){let r=document.querySelector(`[data-about]`);if(!r||n)return;let i=Array.from(r.querySelectorAll(`.ab1__fact`)),a=r.querySelector(`.ab1__hit`),o=r.querySelector(`.ab1__text`),s=Array.from(r.querySelectorAll(`.ab1__w`)).map(e=>({el:e,step:Number(e.dataset.step),j:Number(e.dataset.j),n:Number(e.dataset.n),kind:(e.className.match(/ab1__w--(\w+)/)||[])[1]||``,show:0,x:0,y:0})),c=-1,l=0,u=innerWidth,d=innerHeight,f=p(u,d,se),m=0,h=()=>{u=innerWidth,d=innerHeight,f=p(u,d,se),m=o.getBoundingClientRect().right+24,Object.assign(a.style,{left:`${f.x+f.w*.22}px`,top:`${f.y}px`,width:`${f.w*.56}px`,height:`${f.h*.75}px`})};h(),addEventListener(`resize`,h,{signal:e});let g=matchMedia(`(min-width: 900px)`),_=!1,v=()=>{if(_=g.matches,r.classList.toggle(`is-live`,_),!_){for(let e of s)e.show=0,e.el.style.opacity=`0`;c=-1,i.forEach(e=>e.classList.remove(`is-on`))}h(),dispatchEvent(new Event(`scroll`))};v(),g.addEventListener(`change`,v,{signal:e});let y=e=>{e!==c&&(c=e,i.forEach(t=>t.classList.toggle(`is-on`,Number(t.dataset.step)===e)),r.dataset.step=String(e),e&&dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`line`,i:e+2}})))},b=e=>{let t=f.x+f.w*.5,n=f.y+f.h*.53;if(e.kind===`pin`)return{x:t+f.w*.34,y:f.y+f.h*.1+Math.sin(l*1.1)*4,z:1};if(e.kind===`talk`){let r=e.j%2?1:-1,i=Math.floor(e.j/2);return{x:t+r*f.w*(.4+i*.06),y:n-f.h*(.02+i*.2)+Math.sin(l*.9+e.j)*3,z:1}}if(e.kind===`ring`){let n=e.j/e.n*Math.PI*2+l*.22,r=Math.sin(n);return{x:t+Math.cos(n)*f.w*.56,y:f.y+f.h*.4+r*f.h*.09,z:r}}let r=e.j*2.39996+l*.06,i=.52+.16*(e.j*.618%1),a=t+Math.cos(r)*f.w*i*1.05+Math.sin(l*.5+e.j)*6,o=f.y+f.h*.44+Math.sin(r)*f.h*i*.62+Math.cos(l*.4+e.j)*5;return{x:Math.max(m,Math.min(u-24,a)),y:Math.max(f.y+20,Math.min(d-30,o)),z:.6+.4*Math.sin(r+1)}},x=new Map,S=e=>{if(!_)return;l+=e;let t=0,n=1/0;for(let e of i){let r=e.getBoundingClientRect(),i=(r.top+r.height/2)/d,a=Number(e.dataset.step);x.set(a,Math.min(1.2,Math.max(-.2,(1.05-i)/.9)));let o=Math.abs(i-.5);o<n&&i>.08&&i<.95&&(n=o,t=a)}y(t);let r=f.x+f.w*.5,a=f.y+f.h*.45;for(let e of s){let t=x.get(e.step)??0,n=e.kind===`swarm`?.012:.03,i=.04+Math.min(.2,e.j*n);if(e.show=P(i,i+.22,t)*(1-P(.74,.96,t)),e.show<.002){e.el.style.opacity!==`0`&&(e.el.style.opacity=`0`);continue}let o=b(e),s=1-(1-e.show)**3;e.x=r+(o.x-r)*s,e.y=a+(o.y-a)*s;let c=e.kind===`ring`?Math.max(0,-o.z):0,l=(.6+.4*s)*(1-c*.22)*(e.kind===`swarm`?.85+.15*o.z:1),u=e.show*(1-c*.65);e.el.style.transform=`translate3d(${e.x.toFixed(1)}px, ${e.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${l.toFixed(3)})`,e.el.style.opacity=u.toFixed(3),e.el.style.zIndex=String(Math.round(100+o.z*50))}};t(r,(e,t)=>S(t),`200px`),a.addEventListener(`click`,e=>{dispatchEvent(new CustomEvent(`face-poke`,{detail:{x:e.clientX,y:e.clientY}})),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`burst`}}))},{signal:e})}function ce(e){let t=document.querySelector(`[data-faq]`);if(!t)return;let r;try{r=JSON.parse(t.querySelector(`[data-qa]`)?.textContent||``)}catch{return}let i=t.querySelector(`.fq__chat`),a=t.querySelector(`[data-thread]`),o=t.querySelector(`[data-state]`),s=t.querySelector(`[data-asked]`),c=Array.from(t.querySelectorAll(`.fq__ask`));i.hidden=!1,t.classList.add(`is-chat`);let l=!1,u=0,d=e=>new Promise(t=>setTimeout(t,n?0:e)),f=(e,t=``)=>{let r=document.createElement(`li`);r.className=`fq__msg fq__msg--${e}`;let i=document.createElement(`p`);return i.textContent=t,r.append(i),a.append(r),requestAnimationFrame(()=>r.classList.add(`is-in`)),a.scrollTo({top:a.scrollHeight,behavior:n?`auto`:`smooth`}),{li:r,p:i}},p=async t=>{if(l||e.aborted)return;l=!0;let i=t.dataset.q,p=i===`chess`?r.chess:r.qa[Number(i)],m=document.activeElement===t;t.disabled=!0,t.classList.add(`is-asked`),m&&c.find(e=>!e.classList.contains(`is-asked`))?.focus({preventScroll:!0}),s.textContent=String(++u),f(`you`,p.q),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`click`,i:u}})),await d(300);let h=f(`igor`);h.li.classList.add(`is-typing`),h.p.innerHTML=`<i></i><i></i><i></i>`,h.p.setAttribute(`aria-label`,r.typing),o.textContent=r.typing,await d(Math.min(1400,450+p.a.length*6)),h.li.classList.remove(`is-typing`),h.p.removeAttribute(`aria-label`),h.p.textContent=``;let g=p.a.split(/(\s+)/);for(let e of g)h.p.textContent+=e,!n&&e.trim()&&await d(22),a.scrollTop=a.scrollHeight;if(o.textContent=r.online,dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`buddy`}})),i===`chess`){let e=document.createElement(`a`);e.className=`pill fq__play`,e.href=`#play`,e.dataset.chessStart=``,e.innerHTML=`<span></span><i aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M5 3.5v9l7-4.5z" fill="currentColor"/></svg></i>`,e.querySelector(`span`).textContent=r.play,h.li.append(e)}if(u===c.length){await d(700);let e=f(`igor`,r.done),t=document.createElement(`a`);t.className=`pill`,t.href=`#contact`,t.innerHTML=`<span></span><i aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>`,t.querySelector(`span`).textContent=r.contact,e.li.append(t)}l=!1};c.forEach(t=>t.addEventListener(`click`,()=>p(t),{signal:e}));let m=new IntersectionObserver(e=>{e[e.length-1].isIntersecting&&(m.disconnect(),setTimeout(()=>{u||p(c[0])},500))},{threshold:.45});m.observe(i),e.addEventListener(`abort`,()=>m.disconnect(),{once:!0})}function I(e){let t=document.querySelector(`[data-chess]`);if(!t)return;let r=t.querySelector(`[data-board]`),i=t.querySelector(`[data-frame]`),a=t.querySelector(`[data-win]`),o=t.querySelector(`.ch__confetti`),s=!1,c=t.querySelector(`[data-preview-frame]`),l=t.querySelector(`.ch__show`),u=null,d=!1,f=e=>u?.contentWindow?.postMessage({type:`igor-chess-preview`,on:e&&!s},location.origin);if(c&&l?.dataset.preview){let t=new IntersectionObserver(t=>{t[t.length-1].isIntersecting&&!u&&(u=document.createElement(`iframe`),u.src=l.dataset.preview,u.title=``,u.tabIndex=-1,u.setAttribute(`aria-hidden`,`true`),u.setAttribute(`allowtransparency`,`true`),addEventListener(`message`,e=>{e.origin===location.origin&&e.source===u?.contentWindow&&e.data?.type===`igor-chess-preview-ready`&&(setTimeout(()=>u?.classList.add(`is-in`),200),f(d))},{signal:e}),c.append(u))},{rootMargin:`500px 0px`});t.observe(l);let n=new IntersectionObserver(e=>{d=e[e.length-1].isIntersecting,f(d)});n.observe(l),e.addEventListener(`abort`,()=>{t.disconnect(),n.disconnect()},{once:!0})}let p=new IntersectionObserver(e=>document.documentElement.classList.toggle(`is-chess`,s&&e[e.length-1].isIntersecting),{threshold:.2});p.observe(r),e.addEventListener(`abort`,()=>{p.disconnect(),document.documentElement.classList.remove(`is-chess`,`in-game`)},{once:!0});let m=()=>{if(s)return;s=!0;let e=document.createElement(`iframe`);e.src=t.dataset.src||`/play/chess/index.html?embed`,e.title=`Chess`,e.allow=`fullscreen`,e.setAttribute(`allowtransparency`,`true`),i.replaceChildren(e),r.hidden=!1,f(!1),t.classList.add(`is-playing`),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`open`,i:1}})),requestAnimationFrame(()=>{let e=(document.querySelector(`.top`)?.offsetHeight??0)+12;dispatchEvent(new CustomEvent(`scroll-go`,{detail:{y:Math.max(0,Math.round(scrollY+r.getBoundingClientRect().top-e))}}))}),e.addEventListener(`load`,()=>e.focus({preventScroll:!0}),{once:!0})},h=()=>{s&&(s=!1,i.replaceChildren(),r.hidden=!0,document.documentElement.classList.remove(`is-chess`,`in-game`),requestAnimationFrame(()=>f(d)),t.classList.remove(`is-playing`),t.querySelector(`[data-chess-start]`)?.focus({preventScroll:!0}))};i.addEventListener(`pointerenter`,()=>document.documentElement.classList.add(`in-game`),{signal:e}),i.addEventListener(`pointerleave`,()=>document.documentElement.classList.remove(`in-game`),{signal:e}),document.addEventListener(`click`,e=>{let t=e.target;t.closest?.(`[data-chess-start]`)?m():t.closest?.(`[data-chess-stop]`)?h():t.closest?.(`[data-win-close]`)&&_()},{signal:e}),addEventListener(`message`,e=>{e.origin===location.origin&&e.data&&e.data.type===`igor-chess`&&e.data.result===`win`&&g()},{signal:e});let g=()=>{a.hidden=!1,requestAnimationFrame(()=>a.classList.add(`is-on`)),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`sent`}})),n||v()},_=()=>{a.classList.remove(`is-on`),setTimeout(()=>a.hidden=!0,400)},v=()=>{let t=o.getContext(`2d`);if(!t)return;let n=Math.min(2,window.devicePixelRatio||1),r=o.width=o.clientWidth*n,i=o.height=o.clientHeight*n,a=[`#7CE577`,`#F4FFC7`,`#2FA37A`,`#F6F4F1`,`#0C7C59`],s=Array.from({length:160},()=>({x:r/2,y:i*.45,vx:(Math.random()-.5)*18*n,vy:(-Math.random()*16-4)*n,r:(4+Math.random()*6)*n,a:Math.random()*6,va:(Math.random()-.5)*.4,c:a[Math.floor(Math.random()*a.length)]})),c=performance.now(),l=a=>{let o=(a-c)/1e3;t.clearRect(0,0,r,i);for(let e of s)e.vy+=.45*n,e.vx*=.99,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,t.save(),t.translate(e.x,e.y),t.rotate(e.a),t.globalAlpha=Math.max(0,1-o/3),t.fillStyle=e.c,t.fillRect(-e.r/2,-e.r/4,e.r,e.r/2),t.restore();o<3&&!e.aborted?requestAnimationFrame(l):t.clearRect(0,0,r,i)};requestAnimationFrame(l)};e.addEventListener(`abort`,h,{once:!0})}function L(e){let t=document.querySelector(`[data-playbox]`);if(!t||typeof t.showModal!=`function`)return;let n=t.querySelector(`[data-stage]`),r=t.querySelector(`[data-title]`),a=t.querySelector(`[data-tab]`),o=t.querySelector(`[data-note]`),s=null,c=(e,c,l)=>{s=l,r.textContent=c,a.href=e,n.replaceChildren();let u=/dead-woods/.test(e);if(o.hidden=!(u&&!i),o.textContent=o.hidden?``:t.dataset.desktop||``,o.hidden){let t=document.createElement(`iframe`);t.src=e,t.title=c,t.allow=`fullscreen; autoplay; gamepad`,t.addEventListener(`load`,()=>t.focus(),{once:!0}),n.append(t)}t.classList.toggle(`is-wide`,u),t.showModal(),document.documentElement.classList.add(`is-playing`),dispatchEvent(new CustomEvent(`sfx`,{detail:{name:`open`,i:1}}))},l=()=>{t.open&&t.close()};t.addEventListener(`close`,()=>{n.replaceChildren(),document.documentElement.classList.remove(`is-playing`),s?.focus({preventScroll:!0})},{signal:e}),t.querySelector(`[data-close]`)?.addEventListener(`click`,l,{signal:e}),t.addEventListener(`click`,e=>{e.target===t&&l()},{signal:e}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-play]`);t&&(e.preventDefault(),c(t.dataset.play,t.dataset.playTitle||t.textContent?.trim()||``,t))},{signal:e}),e.addEventListener(`abort`,l,{once:!0})}var R=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,z=8294400,B=class{parentElement;canvasElement;gl;program=null;uniformLocations={};fragmentShader;rafId=null;lastRenderTime=0;currentFrame=0;speed=0;currentSpeed=0;providedUniforms;mipmaps=[];hasBeenDisposed=!1;resolutionChanged=!0;textures=new Map;minPixelRatio;maxPixelCount;isSafari=le();uniformCache={};textureUnitMap=new Map;ownerDocument;constructor(e,t,n,r,i=0,a=0,o=2,s=z,c=[]){if(e?.nodeType===1)this.parentElement=e;else throw Error(`Paper Shaders: parent element must be an HTMLElement`);if(this.ownerDocument=e.ownerDocument,!this.ownerDocument.querySelector(`style[data-paper-shader]`)){let e=this.ownerDocument.createElement(`style`);e.innerHTML=U,e.setAttribute(`data-paper-shader`,``),this.ownerDocument.head.prepend(e)}let l=this.ownerDocument.createElement(`canvas`);this.canvasElement=l,this.parentElement.prepend(l),this.fragmentShader=t,this.providedUniforms=n,this.mipmaps=c,this.currentFrame=a,this.minPixelRatio=o,this.maxPixelCount=s;let u=l.getContext(`webgl2`,{antialias:!1,depth:!1,stencil:!1,...r});if(!u)throw Error(`Paper Shaders: WebGL is not supported in this browser`);this.gl=u,this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener(`resize`,this.handleVisualViewportChange),this.setupIntersectionObserver(),this.setSpeed(i),this.parentElement.setAttribute(`data-paper-shader`,``),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener(`visibilitychange`,this.handleDocumentVisibilityChange)}initProgram=()=>{let e=H(this.gl,R,this.fragmentShader);e&&(this.program=e,this.gl.useProgram(e))};setupPositionAttribute=()=>{let e=this.gl.getAttribLocation(this.program,`a_position`),t=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,t),this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)};setupUniforms=()=>{let e={u_time:this.gl.getUniformLocation(this.program,`u_time`),u_pixelRatio:this.gl.getUniformLocation(this.program,`u_pixelRatio`),u_resolution:this.gl.getUniformLocation(this.program,`u_resolution`)};Object.entries(this.providedUniforms).forEach(([t,n])=>{if(e[t]=this.gl.getUniformLocation(this.program,t),n instanceof HTMLImageElement){let n=`${t}AspectRatio`;e[n]=this.gl.getUniformLocation(this.program,n)}}),this.uniformLocations=e};renderScale=1;parentWidth=0;parentHeight=0;parentDevicePixelWidth=0;parentDevicePixelHeight=0;devicePixelsSupported=!1;intersectionObserver=null;isInViewport=!0;resizeObserver=null;setupResizeObserver=()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e?.borderBoxSize[0]){let t=e.devicePixelContentBoxSize?.[0];t!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=t.inlineSize,this.parentDevicePixelHeight=t.blockSize),this.parentWidth=e.borderBoxSize[0].inlineSize,this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.canvasElement)};setupIntersectionObserver=()=>{let e=this.ownerDocument.defaultView;e?.IntersectionObserver&&(this.intersectionObserver=new e.IntersectionObserver(([e])=>{this.isInViewport=e?.isIntersecting??!0,this.updateCurrentSpeed()}),this.intersectionObserver.observe(this.parentElement))};handleVisualViewportChange=()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()};handleResize=()=>{let e=0,t=0,n=Math.max(1,window.devicePixelRatio),r=visualViewport?.scale??1;if(this.devicePixelsSupported){let i=Math.max(1,this.minPixelRatio/n);e=this.parentDevicePixelWidth*i*r,t=this.parentDevicePixelHeight*i*r}else{let i=Math.max(n,this.minPixelRatio)*r;if(this.isSafari){let e=ue(this.ownerDocument);i*=Math.max(1,e)}e=Math.round(this.parentWidth)*i,t=Math.round(this.parentHeight)*i}let i=Math.sqrt(this.maxPixelCount)/Math.sqrt(e*t),a=Math.min(1,i),o=Math.round(e*a),s=Math.round(t*a),c=o/Math.round(this.parentWidth);(this.canvasElement.width!==o||this.canvasElement.height!==s||this.renderScale!==c)&&(this.renderScale=c,this.canvasElement.width=o,this.canvasElement.height=s,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))};render=e=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn(`Tried to render before program or gl was initialized`);return}let t=e-this.lastRenderTime;this.lastRenderTime=e,this.currentSpeed!==0&&(this.currentFrame+=t*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&=(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed===0?this.rafId=null:this.requestRender()};requestRender=()=>{this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)};setTextureUniform=(e,t)=>{if(!t.complete||t.naturalWidth===0)throw Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);let{texture:n,textureUnit:r}=this.createTexture(e);this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));let i=this.gl.getError();if(i!==this.gl.NO_ERROR||n===null){console.error(`Paper Shaders: WebGL error when uploading texture:`,i);return}this.textures.set(e,n);let a=this.uniformLocations[e];if(a){this.gl.uniform1i(a,r);let n=`${e}AspectRatio`,i=this.uniformLocations[n];if(i){let e=t.naturalWidth/t.naturalHeight;this.gl.uniform1f(i,e)}}};createTexture=e=>{let t=this.textures.get(e);t&&this.gl.deleteTexture(t),this.textureUnitMap.has(e)||this.textureUnitMap.set(e,this.textureUnitMap.size);let n=this.textureUnitMap.get(e);this.gl.activeTexture(this.gl.TEXTURE0+n);let r=this.gl.createTexture();return this.gl.bindTexture(this.gl.TEXTURE_2D,r),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),{texture:r,textureUnit:n}};areUniformValuesEqual=(e,t)=>e===t?!0:Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.every((e,n)=>this.areUniformValuesEqual(e,t[n])):!1;setUniformValues=e=>{Object.entries(e).forEach(([e,t])=>{let n=t;if(t instanceof HTMLImageElement&&(n=`${t.src.slice(0,200)}|${t.naturalWidth}x${t.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[e],n))return;this.uniformCache[e]=n;let r=this.uniformLocations[e];if(!r)console.warn(`Uniform location for ${e} not found`);else if(t instanceof HTMLImageElement)this.setTextureUniform(e,t);else if(Array.isArray(t)){let n=null,i=null;if(t[0]!==void 0&&Array.isArray(t[0])){let r=t[0].length;if(t.every(e=>e.length===r))n=t.flat(),i=r;else{console.warn(`All child arrays must be the same length for ${e}`);return}}else n=t,i=n.length;switch(i){case 2:this.gl.uniform2fv(r,n);break;case 3:this.gl.uniform3fv(r,n);break;case 4:this.gl.uniform4fv(r,n);break;case 9:this.gl.uniformMatrix3fv(r,!1,n);break;case 16:this.gl.uniformMatrix4fv(r,!1,n);break;default:console.warn(`Unsupported uniform array length: ${i}`)}}else typeof t==`number`?this.gl.uniform1f(r,t):typeof t==`boolean`?this.gl.uniform1i(r,+!!t):console.warn(`Unsupported uniform type for ${e}: ${typeof t}`)})};getCurrentFrame=()=>this.currentFrame;setFrame=e=>{this.currentFrame=e,this.lastRenderTime=performance.now(),this.renderUnlessAnimating()};setSpeed=(e=1)=>{this.speed=e,this.updateCurrentSpeed()};updateCurrentSpeed=()=>{this.setCurrentSpeed(this.ownerDocument.hidden||!this.isInViewport?0:this.speed)};setCurrentSpeed=e=>{this.currentSpeed=e,this.rafId===null&&e!==0&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),this.rafId!==null&&e===0&&(cancelAnimationFrame(this.rafId),this.rafId=null)};setMaxPixelCount=(e=z)=>{this.maxPixelCount=e,this.handleResize()};setMinPixelRatio=(e=2)=>{this.minPixelRatio=e,this.handleResize()};setUniforms=e=>{this.setUniformValues(e),this.providedUniforms={...this.providedUniforms,...e},this.renderUnlessAnimating()};renderUnlessAnimating=()=>{this.rafId===null&&this.render(performance.now())};handleDocumentVisibilityChange=()=>{this.updateCurrentSpeed()};dispose=()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext(),this.resizeObserver&&=(this.resizeObserver.disconnect(),null),this.intersectionObserver&&=(this.intersectionObserver.disconnect(),null),visualViewport?.removeEventListener(`resize`,this.handleVisualViewportChange),this.ownerDocument.removeEventListener(`visibilitychange`,this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount}};function V(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(`An error occurred compiling the shaders: `+e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function H(e,t,n){let r=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT),i=r?r.precision:null;i&&i<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,`precision highp float;`),n=n.replace(/precision\s+(lowp|mediump)\s+float/g,`precision highp float`).replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,`$1 highp $3`));let a=V(e,e.VERTEX_SHADER,t),o=V(e,e.FRAGMENT_SHADER,n);if(!a||!o)return null;let s=e.createProgram();return s?(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS)?(e.detachShader(s,a),e.detachShader(s,o),e.deleteShader(a),e.deleteShader(o),s):(console.error(`Unable to initialize the shader program: `+e.getProgramInfoLog(s)),e.deleteProgram(s),e.deleteShader(a),e.deleteShader(o),null)):null}var U=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & > canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;function le(){let e=navigator.userAgent.toLowerCase();return e.includes(`safari`)&&!e.includes(`chrome`)&&!e.includes(`android`)}function ue(e){let t=visualViewport?.scale??1,n=visualViewport?.width??window.innerWidth,r=window.innerWidth-e.documentElement.clientWidth,i=t*n+r,a=outerWidth/i,o=Math.round(100*a);return o%5==0?o/100:o===33?1/3:o===67?2/3:o===133?4/3:a}var de={none:0,contain:1,cover:2},fe=`#version 300 es
precision mediump float;

uniform sampler2D u_image;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;


#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846


vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}


vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}


float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  // u_contour is applied in 2 separate ranges:
  // - 0 to .4 sets the edge hardness, saturated above .4 (both branches below)
  // - .5 to 1 warps the stripes direction along the edges, inactive below .5 (see u_contour range 2)
  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  // u_contour range 2
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15.;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);


  fragColor = vec4(color, opacity);
}
`;function W(e){if(Array.isArray(e))return e.length===4?e:e.length===3?[...e,1]:K;if(typeof e!=`string`)return K;let t,n,r,i=1;if(e.startsWith(`#`))[t,n,r,i]=pe(e);else if(e.startsWith(`rgb`)){let a=me(e);if(a===null)return K;[t,n,r,i]=a}else if(e.startsWith(`hsl`)){let a=he(e);if(a===null)return K;[t,n,r,i]=ge(a)}else return console.error(`Unsupported color format`,e),K;return[G(t,0,1),G(n,0,1),G(r,0,1),G(i,0,1)]}function pe(e){return e=e.replace(/^#/,``),(e.length===3||e.length===4)&&(e=e.split(``).map(e=>e+e).join(``)),e.length===6&&(e+=`ff`),/^[0-9a-f]{8}$/i.test(e)?[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255,parseInt(e.slice(6,8),16)/255]:(console.warn(`Invalid hex color`),K)}function me(e){let t=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??`0`)/255,parseInt(t[2]??`0`)/255,parseInt(t[3]??`0`)/255,t[4]===void 0?1:parseFloat(t[4])]:null}function he(e){let t=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??`0`),parseInt(t[2]??`0`),parseInt(t[3]??`0`),t[4]===void 0?1:parseFloat(t[4])]:null}function ge(e){let[t,n,r,i]=e,a=t/360,o=n/100,s=r/100,c,l,u;if(n===0)c=l=u=s;else{let e=(e,t,n)=>(n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e),t=s<.5?s*(1+o):s+o-s*o,n=2*s-t;c=e(n,t,a+1/3),l=e(n,t,a),u=e(n,t,a-1/3)}return[c,l,u,i]}var G=(e,t,n)=>Math.min(Math.max(e,t),n),K=[.5,.5,.5,1],q=`data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==`;function _e(e){document.querySelectorAll(`[data-metal]`).forEach(t=>{let r=t.querySelector(`.ctx__metal`)||t,i=null,a=new Image;a.src=q;let o=()=>{if(!(i||e.aborted))try{i=new B(r,fe,{u_colorBack:W(`#03120E`),u_colorTint:W(`#7CE577`),u_repetition:2.2,u_softness:.14,u_shiftRed:.6,u_shiftBlue:.6,u_distortion:.09,u_contour:.6,u_angle:70,u_shape:0,u_isImage:!1,u_image:a,u_fit:de.cover,u_scale:1,u_rotation:0,u_offsetX:0,u_offsetY:0,u_originX:.5,u_originY:.5,u_worldWidth:0,u_worldHeight:0},{alpha:!0,premultipliedAlpha:!0},+!n,0,1.5,2073600),t.classList.add(`is-metal`)}catch{i=null}},s=new IntersectionObserver(e=>{let t=e[e.length-1];t.isIntersecting&&o(),i?.setSpeed?.(t.isIntersecting&&!n?1:0)},{rootMargin:`200px`});s.observe(t),n||(t.addEventListener(`pointerenter`,()=>i?.setSpeed?.(2.4),{signal:e}),t.addEventListener(`pointerleave`,()=>i?.setSpeed?.(1),{signal:e})),e.addEventListener(`abort`,()=>{s.disconnect(),i?.dispose(),i=null},{once:!0})})}function ve(e){let t=[`work`,`services`,`about`,`faq`,`play`,`contact`].map(e=>document.getElementById(e)).filter(Boolean),r,i=()=>{let e=innerHeight*.45,n=null;for(let r of t)r.getBoundingClientRect().top<=e&&(n=r.id);(n===`faq`||n===`play`)&&(n=`about`);let i=document.querySelector(`.foot`)?.getBoundingClientRect();i&&i.top<innerHeight*.5&&(n=`contact`),n!==r&&(r=n,dispatchEvent(new CustomEvent(`nav-here`,{detail:n})))};i(),addEventListener(`scroll`,i,{passive:!0,signal:e}),addEventListener(`resize`,i,{signal:e});let a=e=>{if(!e)return;let t=document.querySelector(`.ctx__topic input[data-k="${CSS.escape(e)}"]`);t&&(t.checked=!0)};a(new URLSearchParams(location.search).get(`topic`)),document.addEventListener(`click`,e=>{let t=e.target,r=t.closest?.(`[data-topic]`);r&&a(r.dataset.topic||null);let i=t.closest?.(`[data-open-work]`);if(i?.dataset.openWork){let e=i.dataset.openWork;setTimeout(()=>dispatchEvent(new CustomEvent(`work-open`,{detail:e})),n?0:750)}},{signal:e})}s(e=>{if(!document.querySelector(`.hx`))return;let t=S(e);return M(e),N(e),F(e),ce(e),I(e),L(e),_e(e),ve(e),t});