function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function t(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}var n,r,i,a,o,s,c,l,u,d,f,p,m,h=function(){return n||typeof window<`u`&&(n=window.gsap)&&n.registerPlugin&&n},g=1,_=[],v=[],y=[],b=Date.now,ee=function(e,t){return t},x=function(){var e=u.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,v),r.push.apply(r,y),v=n,y=r,ee=function(e,n){return t[e](n)}},S=function(e,t){return~y.indexOf(e)&&y[y.indexOf(e)+1][t]},C=function(e){return!!~d.indexOf(e)},w=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},T=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},E=`scrollLeft`,D=`scrollTop`,O=function(){return f&&f.isPressed||v.cache++},k=function(e,t){var n=function n(r){if(r||r===0){g&&i.history.scrollRestoration!==`manual`&&(i.history.scrollRestoration=`manual`);var a=f&&f.isPressed;r=n.v=Math.round(r)||(f&&f.iOS?1:0),e(r),n.cacheID=v.cache,a&&ee(`ss`,r)}else(t||v.cache!==n.cacheID||ee(`ref`))&&(n.cacheID=v.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},te={s:E,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:k(function(e){return arguments.length?i.scrollTo(e,ne.sc()):i.pageXOffset||a[E]||o[E]||s[E]||0})},ne={s:D,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:te,sc:k(function(e){return arguments.length?i.scrollTo(te.sc(),e):i.pageYOffset||a[D]||o[D]||s[D]||0})},re=function(e,t){return(t&&t._ctx&&t._ctx.selector||n.utils.toArray)(e)[0]||(typeof e==`string`&&n.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},ie=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},ae=function(e,t){var r=t.s,i=t.sc;C(e)&&(e=a.scrollingElement||o);var s=v.indexOf(e),c=i===ne.sc?1:2;!~s&&(s=v.push(e)-1),v[s+c]||w(e,`scroll`,O);var l=v[s+c],u=l||(v[s+c]=k(S(e,r),!0)||(C(e)?i:k(function(t){return arguments.length?e[r]=t:e[r]})));return u.target=e,l||(u.smooth=n.getProperty(e,`scrollBehavior`)===`smooth`),u},oe=function(e,t,n){var r=e,i=e,a=b(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=b();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=b();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},se=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},ce=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},le=function(){u=n.core.globals().ScrollTrigger,u&&u.core&&x()},ue=function(e){return n=e||h(),!r&&n&&typeof document<`u`&&document.body&&(i=window,a=document,o=a.documentElement,s=a.body,d=[i,a,o,s],n.utils.clamp,m=n.core.context||function(){},l=`onpointerenter`in s?`pointer`:`mouse`,c=A.isTouch=i.matchMedia&&i.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in i||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,p=A.eventTypes=(`ontouchstart`in o?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in o?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return g=0},500),r=1),u||le(),r};te.op=ne,v.cache=0;var A=function(){function e(e){this.init(e)}var d=e.prototype;return d.init=function(e){r||ue(n)||console.warn(`Please gsap.registerPlugin(Observer)`),u||le();var t=e.tolerance,d=e.dragMinimum,h=e.type,g=e.target,v=e.lineHeight,y=e.debounce,ee=e.preventDefault,x=e.onStop,S=e.onStopDelay,E=e.ignore,D=e.wheelSpeed,k=e.event,A=e.onDragStart,j=e.onDragEnd,de=e.onDrag,M=e.onPress,N=e.onRelease,fe=e.onRight,P=e.onLeft,pe=e.onUp,me=e.onDown,F=e.onChangeX,he=e.onChangeY,ge=e.onChange,_e=e.onToggleX,ve=e.onToggleY,ye=e.onHover,be=e.onHoverEnd,I=e.onMove,xe=e.ignoreCheck,L=e.isNormalizer,R=e.onGestureStart,Se=e.onGestureEnd,Ce=e.onWheel,z=e.onEnable,B=e.onDisable,we=e.onClick,Te=e.scrollSpeed,V=e.capture,H=e.allowClicks,Ee=e.lockAxis,De=e.onLockAxis;this.target=g=re(g)||o,this.vars=e,E&&=n.utils.toArray(E),t||=1e-9,d||=0,D||=1,Te||=1,h||=`wheel,touch,pointer`,y=y!==!1,v||=parseFloat(i.getComputedStyle(s).lineHeight)||22;var U,Oe,ke,Ae,je,Me,W,G=this,Ne=0,Pe=0,Fe=e.passive||!ee&&e.passive!==!1,Ie=ae(g,te),Le=ae(g,ne),K=Ie(),Re=Le(),ze=~h.indexOf(`touch`)&&!~h.indexOf(`pointer`)&&p[0]===`pointerdown`,Be=C(g),q=g.ownerDocument||a,Ve=[0,0,0],He=[0,0,0],J=0,Ue=function(){return J=b()},We=function(e,t){return(G.event=e)&&E&&ie(e.target,E)||t&&ze&&e.pointerType!==`touch`||xe&&xe(e,t)},Ge=function(){G._vx.reset(),G._vy.reset(),Oe.pause(),x&&x(G)},Ke=function(){var e=G.deltaX=ce(Ve),n=G.deltaY=ce(He),r=Math.abs(e)>=t,i=Math.abs(n)>=t;ge&&(r||i)&&ge(G,e,n,Ve,He),r&&(fe&&G.deltaX>0&&fe(G),P&&G.deltaX<0&&P(G),F&&F(G),_e&&G.deltaX<0!=Ne<0&&_e(G),Ne=G.deltaX,Ve[0]=Ve[1]=Ve[2]=0),i&&(me&&G.deltaY>0&&me(G),pe&&G.deltaY<0&&pe(G),he&&he(G),ve&&G.deltaY<0!=Pe<0&&ve(G),Pe=G.deltaY,He[0]=He[1]=He[2]=0),(Ae||ke)&&(I&&I(G),ke&&=(A&&ke===1&&A(G),de&&de(G),0),Ae=!1),Me&&!(Me=!1)&&De&&De(G),je&&=(Ce(G),!1),U=0},qe=function(e,t,n){Ve[n]+=e,He[n]+=t,G._vx.update(e),G._vy.update(t),y?U||=requestAnimationFrame(Ke):Ke()},Je=function(e,t){Ee&&!W&&(G.axis=W=Math.abs(e)>Math.abs(t)?`x`:`y`,Me=!0),W!==`y`&&(Ve[2]+=e,G._vx.update(e,!0)),W!==`x`&&(He[2]+=t,G._vy.update(t,!0)),y?U||=requestAnimationFrame(Ke):Ke()},Ye=function(e){if(!We(e,1)){e=se(e,ee);var t=e.clientX,n=e.clientY,r=t-G.x,i=n-G.y,a=G.isDragging;G.x=t,G.y=n,(a||(r||i)&&(Math.abs(G.startX-t)>=d||Math.abs(G.startY-n)>=d))&&(ke||=a?2:1,a||(G.isDragging=!0),Je(r,i))}},Xe=G.onPress=function(e){We(e,1)||e&&e.button||(G.axis=W=null,Oe.pause(),G.isPressed=!0,e=se(e),Ne=Pe=0,G.startX=G.x=e.clientX,G.startY=G.y=e.clientY,G._vx.reset(),G._vy.reset(),w(L?g:q,p[1],Ye,Fe,!0),G.deltaX=G.deltaY=0,M&&M(G))},Ze=G.onRelease=function(e){if(!We(e,1)){T(L?g:q,p[1],Ye,!0);var t=!isNaN(G.y-G.startY),r=G.isDragging,a=r&&(Math.abs(G.x-G.startX)>3||Math.abs(G.y-G.startY)>3),o=se(e);!a&&t&&(G._vx.reset(),G._vy.reset(),ee&&H&&n.delayedCall(.08,function(){if(b()-J>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(q.createEvent){var t=q.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,i,1,o.screenX,o.screenY,o.clientX,o.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),G.isDragging=G.isGesturing=G.isPressed=!1,x&&r&&!L&&Oe.restart(!0),ke&&Ke(),j&&r&&j(G),N&&N(G,a)}},Qe=function(e){return e.touches&&e.touches.length>1&&(G.isGesturing=!0)&&R(e,G.isDragging)},$e=function(){return(G.isGesturing=!1)||Se(G)},et=function(e){if(!We(e)){var t=Ie(),n=Le();qe((t-K)*Te,(n-Re)*Te,1),K=t,Re=n,x&&Oe.restart(!0)}},tt=function(e){if(!We(e)){e=se(e,ee),Ce&&(je=!0);var t=(e.deltaMode===1?v:e.deltaMode===2?i.innerHeight:1)*D;qe(e.deltaX*t,e.deltaY*t,0),x&&!L&&Oe.restart(!0)}},nt=function(e){if(!We(e)){var t=e.clientX,n=e.clientY,r=t-G.x,i=n-G.y;G.x=t,G.y=n,Ae=!0,x&&Oe.restart(!0),(r||i)&&Je(r,i)}},rt=function(e){G.event=e,ye(G)},it=function(e){G.event=e,be(G)},at=function(e){return We(e)||se(e,ee)&&we(G)};Oe=G._dc=n.delayedCall(S||.25,Ge).pause(),G.deltaX=G.deltaY=0,G._vx=oe(0,50,!0),G._vy=oe(0,50,!0),G.scrollX=Ie,G.scrollY=Le,G.isDragging=G.isGesturing=G.isPressed=!1,m(this),G.enable=function(e){return G.isEnabled||(w(Be?q:g,`scroll`,O),h.indexOf(`scroll`)>=0&&w(Be?q:g,`scroll`,et,Fe,V),h.indexOf(`wheel`)>=0&&w(g,`wheel`,tt,Fe,V),(h.indexOf(`touch`)>=0&&c||h.indexOf(`pointer`)>=0)&&(w(g,p[0],Xe,Fe,V),w(q,p[2],Ze),w(q,p[3],Ze),H&&w(g,`click`,Ue,!0,!0),we&&w(g,`click`,at),R&&w(q,`gesturestart`,Qe),Se&&w(q,`gestureend`,$e),ye&&w(g,l+`enter`,rt),be&&w(g,l+`leave`,it),I&&w(g,l+`move`,nt)),G.isEnabled=!0,G.isDragging=G.isGesturing=G.isPressed=Ae=ke=!1,G._vx.reset(),G._vy.reset(),K=Ie(),Re=Le(),e&&e.type&&Xe(e),z&&z(G)),G},G.disable=function(){G.isEnabled&&(_.filter(function(e){return e!==G&&C(e.target)}).length||T(Be?q:g,`scroll`,O),G.isPressed&&(G._vx.reset(),G._vy.reset(),T(L?g:q,p[1],Ye,!0)),T(Be?q:g,`scroll`,et,V),T(g,`wheel`,tt,V),T(g,p[0],Xe,V),T(q,p[2],Ze),T(q,p[3],Ze),T(g,`click`,Ue,!0),T(g,`click`,at),T(q,`gesturestart`,Qe),T(q,`gestureend`,$e),T(g,l+`enter`,rt),T(g,l+`leave`,it),T(g,l+`move`,nt),G.isEnabled=G.isPressed=G.isDragging=!1,B&&B(G))},G.kill=G.revert=function(){G.disable();var e=_.indexOf(G);e>=0&&_.splice(e,1),f===G&&(f=0)},_.push(G),L&&C(g)&&(f=G),G.enable(k)},t(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();A.version=`3.15.1`,A.create=function(e){return new A(e)},A.register=ue,A.getAll=function(){return _.slice()},A.getById=function(e){return _.filter(function(t){return t.vars.id===e})[0]},h()&&n.registerPlugin(A);var j,de,M,N,fe,P,pe,me,F,he,ge,_e,ve,ye,be,I,xe,L,R,Se,Ce,z,B,we,Te,V,H,Ee,De,U,Oe,ke,Ae,je,Me=1,W=Date.now,G=W(),Ne=0,Pe=0,Fe=function(e,t,n){var r=Je(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},Ie=function(e,t){return t&&(!Je(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},Le=function e(){return Pe&&requestAnimationFrame(e)},K=function(){return ye=1},Re=function(){return ye=0},ze=function(e){return e},Be=function(e){return Math.round(e*1e5)/1e5||0},q=function(){return typeof window<`u`},Ve=function(){return j||q()&&(j=window.gsap)&&j.registerPlugin&&j},He=function(e){return!!~pe.indexOf(e)},J=function(e){return(e===`Height`?Oe:M[`inner`+e])||fe[`client`+e]||P[`client`+e]},Ue=function(e){return S(e,`getBoundingClientRect`)||(He(e)?function(){return pn.width=M.innerWidth,pn.height=Oe,pn}:function(){return vt(e)})},We=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=S(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?J(i):e[`client`+i])||0}},Ge=function(e,t){return!t||~y.indexOf(e)?Ue(e):function(){return pn}},Ke=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=S(e,n))?a()-Ue(e)()[i]:He(e)?(fe[n]||P[n])-J(r):e[n]-e[`offset`+r])},qe=function(e,t){for(var n=0;n<R.length;n+=3)(!t||~t.indexOf(R[n+1]))&&e(R[n],R[n+1],R[n+2])},Je=function(e){return typeof e==`string`},Ye=function(e){return typeof e==`function`},Xe=function(e){return typeof e==`number`},Ze=function(e){return typeof e==`object`},Qe=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},$e=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},et=Math.abs,tt=`left`,nt=`top`,rt=`right`,it=`bottom`,at=`width`,ot=`height`,st=`Right`,ct=`Left`,lt=`Top`,ut=`Bottom`,Y=`padding`,dt=`margin`,ft=`Width`,pt=`Height`,mt=`px`,ht=function(e){return M.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},gt=function(e){var t=ht(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},_t=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},vt=function(e,t){var n=t&&ht(e)[be]!==`matrix(1, 0, 0, 1, 0, 0)`&&j.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},yt=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},bt=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},xt=function(e){return function(t){return j.utils.snap(bt(e),t)}},St=function(e){var t=j.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},Ct=function(e){return function(t,n){return St(bt(e))(t,n.direction)}},wt=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},Tt=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},Et=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Dt=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},Ot={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},kt={toggleActions:`play`,anticipatePin:0},At={top:0,left:0,center:.5,bottom:1,right:1},jt=function(e,t){if(Je(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in At?At[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Mt=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=N.createElement(`div`),m=He(n)||S(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?P:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===ne?rt:it)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],Nt(p,0,r,_),p},Nt=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+ft]=1,i[`border`+o+ft]=0,i[n.p]=t+`px`,j.set(e,i)},X=[],Pt={},Ft,It=function(){return W()-Ne>34&&(Ft||=requestAnimationFrame(rn))},Lt=function(){(!B||!B.isPressed||B.startX>P.clientWidth)&&(v.cache++,B?Ft||=requestAnimationFrame(rn):rn(),Ne||Ht(`scrollStart`),Ne=W())},Z=function(){V=M.innerWidth,Te=M.innerHeight},Rt=function(e){v.cache++,(e===!0||!ve&&!z&&!N.fullscreenElement&&!N.webkitFullscreenElement&&(!we||V!==M.innerWidth||Math.abs(M.innerHeight-Te)>M.innerHeight*.25))&&me.restart(!0)},zt={},Bt=[],Vt=function e(){return Et($,`scrollEnd`,e)||$t(!0)},Ht=function(e){return zt[e]&&zt[e].map(function(e){return e()})||Bt},Q=[],Ut=function(e){for(var t=0;t<Q.length;t+=5)(!e||Q[t+4]&&Q[t+4].query===e)&&(Q[t].style.cssText=Q[t+1],Q[t].getBBox&&Q[t].setAttribute(`transform`,Q[t+2]||``),Q[t+3].uncache=1)},Wt=function(){v.cache++,v.forEach(function(e){return Ye(e)&&(e.rec=e())})},Gt=function(e,t){var n;for(I=0;I<X.length;I++)n=X[I],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));ke=!0,t&&Ut(t),t||Ht(`revert`)},Kt=function(e,t){v.cache++,(t||!qt)&&v.forEach(function(e){return Ye(e)&&e.cacheID++&&(e.rec=0)}),Je(e)&&(De=e,M.history.scrollRestoration!==e&&(M.history.scrollRestoration=e))},qt,Jt=0,Yt,Xt=function(){if(Yt!==Jt){var e=Yt=Jt;requestAnimationFrame(function(){return e===Jt&&$t(!0)})}},Zt=function(){P.appendChild(U),Oe=!B&&U.offsetHeight||M.innerHeight,P.removeChild(U)},Qt=function(e){return F(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},$t=function(e,t){if(fe=N.documentElement,P=N.body,pe=[M,N,fe,P],Ne&&!e&&!ke)Tt($,`scrollEnd`,Vt);else{Zt(),qt=$.isRefreshing=!0,ke||Wt();var n=Ht(`refreshInit`);Se&&$.sort(),t||Gt(),v.forEach(function(e){Ye(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),X.slice(0).forEach(function(e){return e.refresh()}),ke=!1,X.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),Ae=1,Qt(!0),X.forEach(function(e){var t=Ke(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),Qt(!1),Ae=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),v.forEach(function(e){Ye(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),Kt(De,1),me.pause(),Jt++,qt=2,rn(2),X.forEach(function(e){return Ye(e.vars.onRefresh)&&e.vars.onRefresh(e)}),qt=$.isRefreshing=!1,Ht(`refresh`)}},en=0,tn=1,nn,rn=function(e){if(e===2||!qt&&!ke){$.isUpdating=!0,nn&&nn.update(0);var t=X.length,n=W(),r=n-G>=50,i=t&&X[0].scroll();if(tn=en>i?-1:1,qt||(en=i),r&&(Ne&&!ye&&n-Ne>200&&(Ne=0,Ht(`scrollEnd`)),ge=G,G=n),tn<0){for(I=t;I-->0;)X[I]&&X[I].update(0,r);tn=1}else for(I=0;I<t;I++)X[I]&&X[I].update(0,r);$.isUpdating=!1}Ft=0},an=[tt,nt,it,rt,dt+ut,dt+st,dt+lt,dt+ct,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],on=an.concat([at,ot,`boxSizing`,`max`+ft,`max`+pt,`position`,dt,Y,Y+lt,Y+st,Y+ut,Y+ct]),sn=function(e,t,n){un(n);var r=e._gsap;if(r.spacerIsNative)un(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},cn=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=an.length,a=t.style,o=e.style,s;i--;)s=an[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[it]=o[rt]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[at]=yt(e,te)+mt,a[ot]=yt(e,ne)+mt,a[Y]=o[dt]=o[nt]=o[tt]=`0`,un(r),o[at]=o[`max`+ft]=n[at],o[ot]=o[`max`+pt]=n[ot],o[Y]=n[Y],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},ln=/([A-Z])/g,un=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||j.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(ln,`-$1`).toLowerCase())}},dn=function(e){for(var t=on.length,n=e.style,r=[],i=0;i<t;i++)r.push(on[i],n[on[i]]);return r.t=e,r},fn=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},pn={left:0,top:0},mn=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){Ye(e)&&(e=e(s)),Je(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?jt(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),Xe(e))f&&(e=j.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&Nt(o,n,r,!0);else{Ye(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,ee,x;_=re(t,s)||P,y=vt(_)||{},y&&(y.left||y.top)||ht(_).display!==`none`||(x=_.style.display,_.style.display=`block`,y=vt(_),x?_.style.display=x:_.style.removeProperty(`display`)),b=jt(v[0],y[r.d]),ee=jt(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-ee,o&&Nt(o,ee,r,n-ee<20||o._isStart&&ee>20),n-=n-ee}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var S=e+n,C=a._isStart;h=`scroll`+r.d2,Nt(a,S,r,C&&S>20||!C&&(u?Math.max(P[h],fe[h]):a.parentNode[h])<=S+1),u&&(c=vt(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+mt))}return f&&_&&(h=vt(_),f.seek(d),g=vt(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},hn=/(webkit|moz|length|cssText|inset)/i,gn=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===P){for(a in e._stOrig=i.cssText,o=ht(e))!+a&&!hn.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;j.core.getCache(e).uncache=1,t.appendChild(e)}},_n=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},vn=function(e,t,n){var r={};r[t.p]=`+=`+n,j.set(e,r)},yn=function(e,t){var n=ae(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=_n(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){v.cache++,t.tween&&rn()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=j.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},Tt(e,`wheel`,n.wheelHandler),$.isTouch&&Tt(e,`touchmove`,n.wheelHandler),i},$=function(){function e(t,n){de||e.register(j)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Ee(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Pe)this.update=this.refresh=this.kill=ze;else{t=_t(Je(t)||Xe(t)||t.nodeType?{trigger:t}:t,kt);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,b=r.snap,ee=r.pinReparent,x=r.pinSpacer,C=r.containerAnimation,w=r.fastScrollEnd,T=r.preventOverlaps,E=t.horizontal||t.containerAnimation&&t.horizontal!==!1?te:ne,D=!l&&l!==0,O=re(t.scroller||M),k=j.core.getCache(O),ie=He(O),oe=(`pinType`in t?t.pinType:S(O,`pinType`)||ie&&`fixed`)===`fixed`,se=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],ce=D&&t.toggleActions.split(` `),le=`markers`in t?t.markers:kt.markers,ue=ie?0:parseFloat(ht(O)[`border`+E.p2+ft])||0,A=this,de=t.onRefreshInit&&function(){return t.onRefreshInit(A)},pe=We(O,ie,E),me=Ge(O,ie),_e=0,be=0,xe=0,L=ae(O,E),R,z,B,we,Te,V,H,Ee,De,U,Oe,G,Le,K,Re,q,Ve,J,Ue,qe,tt,nt,rt,it,bt,wt,Dt,At,Nt,Ft,It,Z,zt,Bt,Ht,Q,Ut,Wt,Gt;if(A._startClamp=A._endClamp=!1,A._dir=E,m*=45,A.scroller=O,A.scroll=C?C.time.bind(C):L,we=L(),ke&&L.rec==null&&(L.rec=we),A.vars=t,n||=t.animation,`refreshPriority`in t&&(Se=1,t.refreshPriority===-9999&&(nn=A)),k.tweenScroll=k.tweenScroll||{top:yn(O,ne),left:yn(O,te)},A.tweenTo=R=k.tweenScroll[E.p],A.scrubDuration=function(e){zt=Xe(e)&&e,zt?Z?Z.duration(e):Z=j.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:zt,paused:!0,onComplete:function(){return h&&h(A)}}):(Z&&Z.progress(1).kill(),Z=0)},n&&(n.vars.lazy=!1,n._initted&&!A.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),A.animation=n.pause(),n.scrollTrigger=A,A.scrubDuration(l),Ft=0,o||=n.vars.id),b&&((!Ze(b)||b.push)&&(b={snapTo:b}),`scrollBehavior`in P.style&&j.set(ie?[P,fe]:O,{scrollBehavior:`auto`}),v.forEach(function(e){return Ye(e)&&e.target===(ie?N.scrollingElement||fe:O)&&(e.smooth=!1)}),B=Ye(b.snapTo)?b.snapTo:b.snapTo===`labels`?xt(n):b.snapTo===`labelsDirectional`?Ct(n):b.directional===!1?j.utils.snap(b.snapTo):function(e,t){return St(b.snapTo)(e,W()-be<500?0:t.direction)},Bt=b.duration||{min:.1,max:2},Bt=Ze(Bt)?he(Bt.min,Bt.max):he(Bt,Bt),Ht=j.delayedCall(b.delay||zt/2||.1,function(){var e=L(),t=W()-be<500,r=R.tween;if((t||Math.abs(A.getVelocity())<10)&&!r&&!ye&&_e!==e){var i=(e-V)/K,a=n&&!D?n.totalProgress():i,o=t?0:(a-It)/(W()-ge)*1e3||0,s=j.utils.clamp(-i,1-i,et(o/2)*o/.185),c=i+(b.inertia===!1?0:s),l,u,d=b,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=B(c,A),Xe(l)||(l=c),u=Math.max(0,Math.round(V+l*K)),e<=H&&e>=V&&u!==e){if(r&&!r._initted&&r.data<=et(u-e))return;b.inertia===!1&&(s=l-i),R(u,{duration:Bt(et(Math.max(et(c-a),et(l-a))*.185/o/.05||0)),ease:b.ease||`power3`,data:et(u-e),onInterrupt:function(){return Ht.restart(!0)&&p&&$e(A,p)},onComplete:function(){A.update(),_e=L(),n&&!D&&(Z?Z.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),Ft=It=n&&!D?n.totalProgress():A.progress,g&&g(A),m&&$e(A,m)}},e,s*K,u-e-s*K),f&&$e(A,f,R.tween)}}else A.isActive&&_e!==e&&Ht.restart(!0)}).pause()),o&&(Pt[o]=A),u=A.trigger=re(u||d!==!0&&d),Gt=u&&u._gsap&&u._gsap.stRevert,Gt&&=Gt(A),d=d===!0?u:re(d),Je(a)&&(a={targets:u,className:a}),d&&(f===!1||f===dt||(f=!f&&d.parentNode&&d.parentNode.style&&ht(d.parentNode).display===`flex`?!1:Y),A.pin=d,z=j.core.getCache(d),z.spacer?Re=z.pinState:(x&&(x=re(x),x&&!x.nodeType&&(x=x.current||x.nativeElement),z.spacerIsNative=!!x,x&&(z.spacerState=dn(x))),z.spacer=J=x||N.createElement(`div`),J.classList.add(`pin-spacer`),o&&J.classList.add(`pin-spacer-`+o),z.pinState=Re=dn(d)),t.force3D!==!1&&j.set(d,{force3D:!0}),A.spacer=J=z.spacer,Nt=ht(d),it=Nt[f+E.os2],qe=j.getProperty(d),tt=j.quickSetter(d,E.a,mt),cn(d,J,Nt),Ve=dn(d)),le){G=Ze(le)?_t(le,Ot):Ot,U=Mt(`scroller-start`,o,O,E,G,0),Oe=Mt(`scroller-end`,o,O,E,G,0,U),Ue=U[`offset`+E.op.d2];var Kt=re(S(O,`content`)||O);Ee=this.markerStart=Mt(`start`,o,Kt,E,G,Ue,0,C),De=this.markerEnd=Mt(`end`,o,Kt,E,G,Ue,0,C),C&&(Wt=j.quickSetter([Ee,De],E.a,mt)),!oe&&!(y.length&&S(O,`fixedMarkers`)===!0)&&(gt(ie?P:O),j.set([U,Oe],{force3D:!0}),wt=j.quickSetter(U,E.a,mt),At=j.quickSetter(Oe,E.a,mt))}if(C){var Jt=C.vars.onUpdate,Yt=C.vars.onUpdateParams;C.eventCallback(`onUpdate`,function(){A.update(0,0,1),Jt&&Jt.apply(C,Yt||[])})}if(A.previous=function(){return X[X.indexOf(A)-1]},A.next=function(){return X[X.indexOf(A)+1]},A.revert=function(e,t){if(!t)return A.kill(!0);var r=e!==!1||!A.enabled,i=ve;r!==A.isReverted&&(r&&(Q=Math.max(L(),A.scroll.rec||0),xe=A.progress,Ut=n&&n.progress()),Ee&&[Ee,De,U,Oe].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(ve=A,A.update(r)),!d||ee&&A.isActive||(r?sn(d,J,Re):cn(d,J,ht(d),bt)),r||A.update(r),ve=i,A.isReverted=r)},A.refresh=function(r,i,a,o){if(!ve&&A.enabled||i){if(d&&r&&Ne)Tt(e,`scrollEnd`,Vt);else{!qt&&de&&de(A),ve=A,R.tween&&!a&&(R.tween.kill(),R.tween=0),Z&&Z.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),A.isReverted||A.revert(!0,!0),A._subPinOffset=!1;var s=pe(),l=me(),m=C?C.duration():Ke(O,E),h=K<=.01||!K,g=0,_=o||0,v=Ze(a)?a.end:t.end,y=t.endTrigger||u,b=Ze(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),x=A.pinnedContainer=t.pinnedContainer&&re(t.pinnedContainer,A),S=u&&Math.max(0,X.indexOf(A))||0,w=S,T,k,se,ce,M,F,he,ge,ye,I,Se,z,B;for(le&&Ze(a)&&(z=j.getProperty(U,E.p),B=j.getProperty(Oe,E.p));w-->0;)F=X[w],F.end||F.refresh(0,1)||(ve=A),he=F.pin,he&&(he===u||he===d||he===x)&&!F.isReverted&&(I||=[],I.unshift(F),F.revert(!0,!0)),F!==X[w]&&(S--,w--);for(Ye(b)&&(b=b(A)),b=Fe(b,`start`,A),V=mn(b,u,s,E,L(),Ee,U,A,l,ue,oe,m,C,A._startClamp&&`_startClamp`)||(d?-.001:0),Ye(v)&&(v=v(A)),Je(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(Je(b)?b.split(` `)[0]:``)+v:(g=jt(v.substr(2),s),v=Je(b)?b:(C?j.utils.mapRange(0,C.duration(),C.scrollTrigger.start,C.scrollTrigger.end,V):V)+g,y=u)),v=Fe(v,`end`,A),H=Math.max(V,mn(v||(y?`100% 0`:m),y,s,E,L()+g,De,Oe,A,l,ue,oe,m,C,A._endClamp&&`_endClamp`))||-.001,g=0,w=S;w--;)F=X[w]||{},he=F.pin,he&&F.start-F._pinPush<=V&&!C&&F.end>0&&(T=F.end-(A._startClamp?Math.max(0,F.start):F.start),(he===u&&F.start-F._pinPush<V||he===x)&&isNaN(b)&&(g+=T*(1-F.progress)),he===d&&(_+=T));if(V+=g,H+=g,A._startClamp&&(A._startClamp+=g),A._endClamp&&!qt&&(A._endClamp=H||-.001,H=Math.min(H,Ke(O,E))),K=H-V||(V-=.01)&&.001,h&&(xe=j.utils.clamp(0,1,j.utils.normalize(V,H,Q))),A._pinPush=_,Ee&&g&&(T={},T[E.a]=`+=`+g,x&&(T[E.p]=`-=`+L()),j.set([Ee,De],T)),d&&!(Ae&&A.end>=Ke(O,E)))T=ht(d),ce=E===ne,se=L(),nt=parseFloat(qe(E.a))+_,!m&&H>1&&(Se=(ie?N.scrollingElement||fe:O).style,Se={style:Se,value:Se[`overflow`+E.a.toUpperCase()]},ie&&ht(P)[`overflow`+E.a.toUpperCase()]!==`scroll`&&(Se.style[`overflow`+E.a.toUpperCase()]=`scroll`)),cn(d,J,T),Ve=dn(d),k=vt(d,!0),ge=oe&&ae(O,ce?te:ne)(),f?(bt=[f+E.os2,K+_+mt],bt.t=J,w=f===Y?yt(d,E)+K+_:0,w&&(bt.push(E.d,w+mt),J.style.flexBasis!==`auto`&&(J.style.flexBasis=w+mt)),un(bt),x&&X.forEach(function(e){e.pin===x&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),oe&&L(Q)):(w=yt(d,E),w&&J.style.flexBasis!==`auto`&&(J.style.flexBasis=w+mt)),oe&&(M={top:k.top+(ce?se-V:ge)+mt,left:k.left+(ce?ge:se-V)+mt,boxSizing:`border-box`,position:`fixed`},M[at]=M[`max`+ft]=Math.ceil(k.width)+mt,M[ot]=M[`max`+pt]=Math.ceil(k.height)+mt,M[dt]=M[dt+lt]=M[dt+st]=M[dt+ut]=M[dt+ct]=`0`,M[Y]=T[Y],M[Y+lt]=T[Y+lt],M[Y+st]=T[Y+st],M[Y+ut]=T[Y+ut],M[Y+ct]=T[Y+ct],q=fn(Re,M,ee),qt&&L(0)),n?(ye=n._initted,Ce(1),n.render(n.duration(),!0,!0),rt=qe(E.a)-nt+K+_,Dt=Math.abs(K-rt)>1,oe&&Dt&&q.splice(q.length-2,2),n.render(0,!0,!0),ye||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Ce(0)):rt=K,Se&&(Se.value?Se.style[`overflow`+E.a.toUpperCase()]=Se.value:Se.style.removeProperty(`overflow-`+E.a));else if(u&&L()&&!C)for(k=u.parentNode;k&&k!==P;)k._pinOffset&&(V-=k._pinOffset,H-=k._pinOffset),k=k.parentNode;I&&I.forEach(function(e){return e.revert(!1,!0)}),A.start=V,A.end=H,we=Te=qt?Q:L(),C||qt||ke||(we<Q&&L(Q),A.scroll.rec=0),A.revert(!1,!0),be=W(),Ht&&(_e=-1,Ht.restart(!0)),ve=0,n&&D&&(n._initted||Ut)&&n.progress()!==Ut&&n.progress(Ut||0,!0).render(n.time(),!0,!0),(h||xe!==A.progress||C||p||n&&!n._initted)&&(n&&!D&&(n._initted||xe||n.vars.immediateRender!==!1)&&n.totalProgress(C&&V<-.001&&!xe?j.utils.normalize(V,H,0):xe,!0),A.progress=h||(we-V)/K===xe?0:xe),d&&f&&(J._pinOffset=Math.round(A.progress*rt)),Z&&Z.invalidate(),isNaN(z)||(z-=j.getProperty(U,E.p),B-=j.getProperty(Oe,E.p),vn(U,E,z),vn(Ee,E,z-(o||0)),vn(Oe,E,B),vn(De,E,B-(o||0))),h&&!qt&&A.update(),c&&!qt&&!Le&&(Le=!0,c(A),Le=!1)}}},A.getVelocity=function(){return(L()-Te)/(W()-ge)*1e3||0},A.endAnimation=function(){Qe(A.callbackAnimation),n&&(Z?Z.progress(1):n.paused()?D||Qe(n,A.direction<0,1):Qe(n,n.reversed()))},A.labelToScroll=function(e){return n&&n.labels&&(V||A.refresh()||V)+n.labels[e]/n.duration()*K||0},A.getTrailing=function(e){var t=X.indexOf(A),n=A.direction>0?X.slice(0,t).reverse():X.slice(t+1);return(Je(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return A.direction>0?e.end<=V:e.start>=H})},A.update=function(e,t,r){if(!C||r||e){var o=qt===!0?Q:A.scroll(),c=e?0:(o-V)/K,u=c<0?0:c>1?1:c||0,p=A.progress,h,g,v,y,x,S,k,te;if(t&&(Te=we,we=C?L():o,b&&(It=Ft,Ft=n&&!D?n.totalProgress():u)),m&&d&&!ve&&!Me&&Ne&&(!u&&V<o+(o-Te)/(W()-ge)*m?u=1e-4:u===1&&H>o+(o-Te)/(W()-ge)*m&&(u=.9999)),u!==p&&A.enabled){if(h=A.isActive=!!u&&u<1,g=!!p&&p<1,S=h!==g,x=S||!!u!=!!p,A.direction=u>p?1:-1,A.progress=u,x&&!ve&&(v=u&&!p?0:u===1?1:p===1?2:3,D&&(y=!S&&ce[v+1]!==`none`&&ce[v+1]||ce[v],te=n&&(y===`complete`||y===`reset`||y in n))),T&&(S||te)&&(te||l||!n)&&(Ye(T)?T(A):A.getTrailing(T).forEach(function(e){return e.endAnimation()})),D||(Z&&!ve&&!Me?(Z._dp._time-Z._start!==Z._time&&Z.render(Z._dp._time-Z._start),Z.resetTo?Z.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Z.vars.totalProgress=u,Z.invalidate().restart())):n&&n.totalProgress(u,!!(ve&&(be||e)))),d){if(e&&f&&(J.style[f+E.os2]=it),!oe)tt(Be(nt+rt*u));else if(x){if(k=!e&&u>p&&H+1>o&&o+1>=Ke(O,E),ee){if(!e&&(h||k)){var re=vt(d,!0),ie=o-V;gn(d,P,re.top+(E===ne?ie:0)+mt,re.left+(E===ne?0:ie)+mt)}else gn(d,J)}un(h||k?q:Ve),Dt&&u<1&&h||tt(nt+(u===1&&!k?rt:0))}}b&&!R.tween&&!ve&&!Me&&Ht.restart(!0),a&&(S||_&&u&&(u<1||!je))&&F(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!D&&!e&&i(A),x&&!ve?(D&&(te&&(y===`complete`?n.pause().totalProgress(1):y===`reset`?n.restart(!0).pause():y===`restart`?n.restart(!0):n[y]()),i&&i(A)),(S||!je)&&(s&&S&&$e(A,s),se[v]&&$e(A,se[v]),_&&(u===1?A.kill(!1,1):se[v]=0),S||(v=u===1?1:3,se[v]&&$e(A,se[v]))),w&&!h&&Math.abs(A.getVelocity())>(Xe(w)?w:2500)&&(Qe(A.callbackAnimation),Z?Z.progress(1):Qe(n,y===`reverse`?1:!u,1))):D&&i&&!ve&&i(A)}if(At){var ae=C?o/C.duration()*(C._caScrollDist||0):o;wt(ae+ +!!U._isFlipped),At(ae)}Wt&&Wt(-o/C.duration()*(C._caScrollDist||0))}},A.enable=function(t,n){A.enabled||(A.enabled=!0,Tt(O,`resize`,Rt),ie||Tt(O,`scroll`,Lt),de&&Tt(e,`refreshInit`,de),t!==!1&&(A.progress=xe=0,we=Te=_e=L()),n!==!1&&A.refresh())},A.getTween=function(e){return e&&R?R.tween:Z},A.setPositions=function(e,t,n,r){if(C){var i=C.scrollTrigger,a=C.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}A.refresh(!1,!1,{start:Ie(e,n&&!!A._startClamp),end:Ie(t,n&&!!A._endClamp)},r),A.update()},A.adjustPinSpacing=function(e){if(bt&&e){var t=bt.indexOf(E.d)+1;bt[t]=parseFloat(bt[t])+e+mt,bt[1]=parseFloat(bt[1])+e+mt,un(bt)}},A.disable=function(t,n){if(t!==!1&&A.revert(!0,!0),A.enabled&&(A.enabled=A.isActive=!1,n||Z&&Z.pause(),Q=0,z&&(z.uncache=1),de&&Et(e,`refreshInit`,de),Ht&&(Ht.pause(),R.tween&&R.tween.kill()&&(R.tween=0)),!ie)){for(var r=X.length;r--;)if(X[r].scroller===O&&X[r]!==A)return;Et(O,`resize`,Rt),ie||Et(O,`scroll`,Lt)}},A.kill=function(e,r){A.disable(e,r),Z&&!r&&Z.kill(),o&&delete Pt[o];var i=X.indexOf(A);i>=0&&X.splice(i,1),i===I&&tn>0&&I--,i=0,X.forEach(function(e){return e.scroller===A.scroller&&(i=1)}),i||qt||ke||(A.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),Ee&&[Ee,De,U,Oe].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),nn===A&&(nn=0),d&&(z&&(z.uncache=1),i=0,X.forEach(function(e){return e.pin===d&&i++}),i||(z.spacer=0)),t.onKill&&t.onKill(A)},X.push(A),A.enable(!1,!1),Gt&&Gt(A),n&&n.add&&!K){var Zt=A.update;A.update=function(){A.update=Zt,v.cache++,V||H||A.refresh()},j.delayedCall(.01,A.update),K=.01,V=H=0}else A.refresh();d&&Xt()}},e.register=function(t){return de||=(j=t||Ve(),q()&&window.document&&e.enable(),Pe)},e.defaults=function(e){if(e)for(var t in e)kt[t]=e[t];return kt},e.disable=function(e,t){Pe=0,X.forEach(function(n){return n[t?`kill`:`disable`](e)}),Et(M,`wheel`,Lt),Et(N,`scroll`,Lt),clearInterval(_e),Et(N,`touchcancel`,ze),Et(P,`touchstart`,ze),wt(Et,N,`pointerdown,touchstart,mousedown`,K),wt(Et,N,`pointerup,touchend,mouseup`,Re),me.kill(),qe(Et);for(var n=0;n<v.length;n+=3)Dt(Et,v[n],v[n+1]),Dt(Et,v[n],v[n+2])},e.enable=function(){if(M=window,N=document,fe=N.documentElement,P=N.body,j){if(F=j.utils.toArray,he=j.utils.clamp,Ee=j.core.context||ze,Ce=j.core.suppressOverwrites||ze,De=M.history.scrollRestoration||`auto`,en=M.pageYOffset||0,j.core.globals(`ScrollTrigger`,e),P){Pe=1,U=document.createElement(`div`),U.style.height=`100vh`,U.style.position=`absolute`,Zt(),Le(),A.register(j),e.isTouch=A.isTouch,H=A.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),we=A.isTouch===1,Tt(M,`wheel`,Lt),pe=[M,N,fe,P],j.matchMedia?(e.matchMedia=function(e){var t=j.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},j.addEventListener(`matchMediaInit`,function(){Wt(),Gt()}),j.addEventListener(`matchMediaRevert`,function(){return Ut()}),j.addEventListener(`matchMedia`,function(){$t(0,1),Ht(`matchMedia`)}),j.matchMedia().add(`(orientation: portrait)`,function(){return Z(),Z})):console.warn(`Requires GSAP 3.11.0 or later`),Z(),Tt(N,`scroll`,Lt);var t=P.hasAttribute(`style`),n=P.style,r=n.borderTopStyle,i=j.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=vt(P),ne.m=Math.round(a.top+ne.sc())||0,te.m=Math.round(a.left+te.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(P.setAttribute(`style`,``),P.removeAttribute(`style`)),_e=setInterval(It,250),j.delayedCall(.5,function(){return Me=0}),Tt(N,`touchcancel`,ze),Tt(P,`touchstart`,ze),wt(Tt,N,`pointerdown,touchstart,mousedown`,K),wt(Tt,N,`pointerup,touchend,mouseup`,Re),be=j.utils.checkPrefix(`transform`),on.push(be),de=W(),me=j.delayedCall(.2,$t).pause(),R=[N,`visibilitychange`,function(){var e=M.innerWidth,t=M.innerHeight;N.hidden?(xe=e,L=t):(xe!==e||L!==t)&&Rt()},N,`DOMContentLoaded`,$t,M,`load`,$t,M,`resize`,Rt],qe(Tt),X.forEach(function(e){return e.enable(0,1)}),o=0;o<v.length;o+=3)Dt(Et,v[o],v[o+1]),Dt(Et,v[o],v[o+2])}else N&&N.addEventListener(`DOMContentLoaded`,function t(){e.enable(),N.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(je=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(_e)||(_e=n)&&setInterval(It,n),`ignoreMobileResize`in t&&(we=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(qe(Et)||qe(Tt,t.autoRefreshEvents||`none`),z=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=re(e),r=v.indexOf(n),i=He(n);~r&&v.splice(r,i?6:2),t&&(i?y.unshift(M,t,P,t,fe,t):y.unshift(n,t))},e.clearMatchMedia=function(e){X.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(Je(e)?re(e):e).getBoundingClientRect(),i=r[n?at:ot]*t||0;return n?r.right-i>0&&r.left+i<M.innerWidth:r.bottom-i>0&&r.top+i<M.innerHeight},e.positionInViewport=function(e,t,n){Je(e)&&(e=re(e));var r=e.getBoundingClientRect(),i=r[n?at:ot],a=t==null?i/2:t in At?At[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/M.innerWidth:(r.top+a)/M.innerHeight},e.killAll=function(e){if(X.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=zt.killAll||[];zt={},t.forEach(function(e){return e()})}},e}();$.version=`3.15.1`,$.saveStyles=function(e){return e?F(e).forEach(function(e){if(e&&e.style){var t=Q.indexOf(e);t>=0&&Q.splice(t,5),Q.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),j.core.getCache(e),Ee())}}):Q},$.revert=function(e,t){return Gt(!e,t)},$.create=function(e,t){return new $(e,t)},$.refresh=function(e){return e?Rt(!0):(de||$.register())&&$t(!0)},$.update=function(e){return++v.cache&&rn(e===!0?2:0)},$.clearScrollMemory=Kt,$.maxScroll=function(e,t){return Ke(e,t?te:ne)},$.getScrollFunc=function(e,t){return ae(re(e),t?te:ne)},$.getById=function(e){return Pt[e]},$.getAll=function(){return X.filter(function(e){return e.vars.id!==`ScrollSmoother`})},$.isScrolling=function(){return!!Ne},$.snapDirectional=St,$.addEventListener=function(e,t){var n=zt[e]||(zt[e]=[]);~n.indexOf(t)||n.push(t)},$.removeEventListener=function(e,t){var n=zt[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},$.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=j.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&Ye(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return Ye(a)&&(a=a(),Tt($,`refresh`,function(){return a=t.batchMax()})),F(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push($.create(t))}),n};var bn=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},xn=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(A.isTouch?` pinch-zoom`:``):`none`,t===fe&&e(P,n)},Sn={auto:1,scroll:1},Cn=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||j.core.getCache(i),o=W(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==P&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Sn[(s=ht(i)).overflowY]||Sn[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!He(i)&&(Sn[(s=ht(i)).overflowY]||Sn[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},wn=function(e,t,n,r){return A.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=Cn,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Tt(N,A.eventTypes[0],Dn,!1,!0)},onDisable:function(){return Et(N,A.eventTypes[0],Dn,!0)}})},Tn=/(input|label|select|textarea)/i,En,Dn=function(e){var t=Tn.test(e.target.tagName);(t||En)&&(e._gsapAllow=!0,En=t)},On=function(e){Ze(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=re(e.target)||fe,l=j.core.globals().ScrollSmoother,u=l&&l.get(),d=H&&(e.content&&re(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=ae(c,ne),p=ae(c,te),m=1,h=(A.isTouch&&M.visualViewport?M.visualViewport.scale*M.visualViewport.width:M.outerWidth)/M.innerWidth,g=0,_=Ye(r)?function(){return r(o)}:function(){return r||2.8},y,b,ee=wn(c,e.type,!0,i),x=function(){return b=!1},S=ze,C=ze,w=function(){s=Ke(c,ne),C=he(+!!H,s),n&&(S=he(0,Ke(c,te))),y=Jt},T=function(){d._gsap.y=Be(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(b){requestAnimationFrame(x);var e=Be(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=Be((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=v.cache,rn()}return!0}f.offset&&T(),b=!0},D,O,k,ie,oe=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&j.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return H&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){b=!1;var e=m;m=Be((M.visualViewport&&M.visualViewport.scale||1)/h),D.pause(),e!==m&&xn(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),y=Jt},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)ie.restart(!0);else{v.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=bn(p,i,o,Ke(c,te)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=bn(f,i,o,Ke(c,ne)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(H&&D.vars.scrollY>=s||i>=s-1)&&j.to({},{onUpdate:oe,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),W()-g>1e3&&(y=0,g=W())},e.onChange=function(e,t,r,i,a){if(Jt!==y&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&rn()},e.onEnable=function(){xn(c,!n&&`x`),$.addEventListener(`refresh`,oe),Tt(M,`resize`,oe),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),ee.enable()},e.onDisable=function(){xn(c,!0),Et(M,`resize`,oe),$.removeEventListener(`refresh`,oe),ee.kill()},e.lockAxis=e.lockAxis!==!1,o=new A(e),o.iOS=H,H&&!f()&&f(1),H&&j.ticker.add(ze),ie=o._dc,D=j.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:_n(f,f(),function(){return D.pause()})},onUpdate:rn,onComplete:ie.vars.onComplete}),o};$.sort=function(e){if(Ye(e))return X.sort(e);var t=M.pageYOffset||0;return $.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+M.innerHeight}),X.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},$.observe=function(e){return new A(e)},$.normalizeScroll=function(e){if(e===void 0)return B;if(e===!0&&B)return B.enable();if(e===!1)B&&B.kill(),B=e;else{var t=e instanceof A?e:On(e);return B&&B.target===t.target&&B.kill(),He(t.target)&&(B=t),t}},$.core={_getVelocityProp:oe,_inputObserver:wn,_scrollers:v,_proxies:y,bridge:{ss:function(){Ne||Ht(`scrollStart`),Ne=W()},ref:function(){return ve}}},Ve()&&j.registerPlugin($);var kn=[],An=null,jn=[],Mn=()=>An?.signal;function Nn(e,t=0){kn.push({init:e,order:t}),An&&Pn(e)}function Pn(e){try{let t=e(An.signal);typeof t==`function`&&jn.push(t)}catch(e){console.error(e)}}function Fn(){An||(An=new AbortController,jn=[],[...kn].sort((e,t)=>e.order-t.order).forEach(e=>Pn(e.init)),dispatchEvent(new Event(`page:start`)))}function In(){if(!An)return;let e=An;An=null,dispatchEvent(new Event(`page:stop`)),e.abort(),jn.reverse().forEach(e=>{try{e()}catch(e){console.error(e)}}),jn=[],$.getAll().forEach(e=>e.kill())}var Ln=/^(is-moving|is-still|is-phone|has-mouse|has-cursor|lenis|lenis-stopped|lenis-autoToggle)$/,Rn=[];document.addEventListener(`astro:before-swap`,()=>{In(),Rn=Array.from(document.documentElement.classList).filter(e=>Ln.test(e))}),document.addEventListener(`astro:after-swap`,()=>{document.documentElement.classList.add(...Rn),dispatchEvent(new Event(`page:swap`))}),document.addEventListener(`astro:page-load`,Fn),document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,Fn,{once:!0}):queueMicrotask(Fn);var zn=matchMedia(`(max-width: 759px)`).matches,Bn=matchMedia(`(prefers-reduced-motion: reduce)`).matches,Vn=matchMedia(`(hover: hover) and (pointer: fine)`).matches;function Hn(e){let t=parseInt(e.replace(`#`,``),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function Un(e,t={}){let n=null;try{n=e.getContext(`webgl`,{antialias:!1,premultipliedAlpha:!0,alpha:!0,powerPreference:`high-performance`,...t})||e.getContext(`experimental-webgl`,t)}catch{return null}let r=Mn();return n&&r&&r.addEventListener(`abort`,()=>n.getExtension(`WEBGL_lose_context`)?.loseContext(),{once:!0}),n}function Wn(e,t,n){let r=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(e.getShaderInfoLog(r)),null)},i=r(e.VERTEX_SHADER,t),a=r(e.FRAGMENT_SHADER,n);if(!i||!a)return null;let o=e.createProgram();return e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS)?o:(console.warn(e.getProgramInfoLog(o)),null)}function Gn(e,t){let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let r=e.getAttribLocation(t,`a_pos`);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0)}var Kn=`attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;function qn(e,t,n){let r={};return n.forEach(n=>r[n]=e.getUniformLocation(t,n)),r}function Jn(e,t=1,n=2){let r=Math.min(window.devicePixelRatio||1,n)*t,i=Math.max(1,Math.round(e.clientWidth*r)),a=Math.max(1,Math.round(e.clientHeight*r));return e.width!==i||e.height!==a?(e.width=i,e.height=a,!0):!1}function Yn(e,t,n=`120px`){let r=!1,i=0,a=0,o=e=>{let n=a?Math.min((e-a)/1e3,.05):1/60;a=e,t(e/1e3,n),i=requestAnimationFrame(o)},s=()=>{!i&&r&&!document.hidden&&(a=0,i=requestAnimationFrame(o))},c=()=>{cancelAnimationFrame(i),i=0},l=new IntersectionObserver(e=>{r=e[e.length-1].isIntersecting,r?s():c()},{rootMargin:n});l.observe(e);let u=()=>document.hidden?c():s();document.addEventListener(`visibilitychange`,u);let d=()=>{r=!1,c(),l.disconnect(),document.removeEventListener(`visibilitychange`,u)};return Mn()?.addEventListener(`abort`,d,{once:!0}),{stop:c,start:s,kill:d,get running(){return!!i}}}var Xn=`
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform mat3 uRot;
uniform float uMorph;
uniform vec3 uSquash;
uniform vec4 uPoke;
uniform float uWob;
uniform float uFocal;
uniform vec3 uDeep;
uniform vec3 uBody;
uniform vec3 uGlow;
uniform vec3 uEnvLow;
uniform vec3 uEnvHigh;
uniform float uFloor;
uniform float uNotch;
uniform float uIce; // 0: soft jelly (the buddy), 1: clear resin, like a block of ice (the home cube)
uniform float uShapeA; // the shape it comes from and the one it turns into (0 cube, 1 glove, 2 king, 3 brush, 4 burger, 5 plane,
                       // and for the services: 6 code window, 7 play button, 8 microchip)
uniform float uShapeB;
uniform float uBlend;  // 0: shape A, 1: shape B
uniform float uCore;   // 0..1: the liquid core inside the glass (the hero cube only)

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

float smax(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * k * 0.25;
}
// a wedge from the centre outwards, pointing up (iq's pie), as long as the head is wide
float pie(vec2 p, vec2 c) {
  p.x = abs(p.x);
  float l = length(p) - 2.0;
  float m = length(p - c * clamp(dot(p, c), 0.0, 2.0));
  return max(l, m * sign(c.y * p.x - c.x * p.y));
}

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float sdEll(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / k1; }
float sdCap(vec3 p, vec3 a, vec3 b, float r) { vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }
float sdTorus(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }
// a round-edged disc around the y axis: radius r, half height h, edge e
float sdDisc(vec3 p, float r, float h, float e) { vec2 d = vec2(length(p.xz) - r + e, abs(p.y) - h + e); return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - e; }
// a cone with round ends, from a (radius r1) to b (radius r2)
float sdRCone(vec3 p, vec3 a, vec3 b, float r1, float r2) {
  vec3 ba = b - a; float l2 = dot(ba, ba); float rr = r1 - r2; float a2 = l2 - rr * rr; float il2 = 1.0 / l2;
  vec3 pa = p - a; float y = dot(pa, ba); float z = y - l2;
  vec3 xv = pa * l2 - ba * y; float x2 = dot(xv, xv); float y2 = y * y * l2; float z2 = z * z * l2;
  float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2;
  if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1;
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}

// a boxing glove, simple like a 3D icon, leaning with the knuckles up and to the right: a big round mitt (widest at
// the knuckles), the thumb lying along its side with a crease, a thin band at the wrist and a short round cuff
float glove(vec3 p) {
  p.xy = mat2(0.825, 0.565, -0.565, 0.825) * p.xy;
  p.y -= 0.05; // its middle on the turning point
  vec3 m = p; m.z *= 1.15; // the mitt a little flatter front to back
  float d = sdEll(m - vec3(0.03, 0.2, 0.0), vec3(0.37, 0.36, 0.37));
  d = smin(d, sdRCone(m, vec3(0.0, -0.28, 0.0), vec3(0.02, 0.08, 0.0), 0.28, 0.35), 0.15) / 1.15;
  d = smin(d, sdCap(p, vec3(-0.235, -0.2, 0.09), vec3(-0.285, 0.11, 0.14), 0.14), 0.035);
  d = min(d, sdDisc(p - vec3(0.0, -0.37, 0.0), 0.268, 0.03, 0.014));
  float c = sdDisc(p - vec3(0.0, -0.52, 0.0), 0.3, 0.12, 0.06);
  c = smax(c, -sdDisc(p - vec3(0.0, -0.65, 0.0), 0.22, 0.05, 0.02), 0.025); // the opening for the hand
  return min(d, c);
}
// the chess king: foot, ringed body, collar, crown and its cross
float king(vec3 p) {
  p.y += 0.04;
  float d = sdDisc(p - vec3(0.0, -0.66, 0.0), 0.4, 0.07, 0.035);
  d = smin(d, sdTorus(p - vec3(0.0, -0.55, 0.0), 0.3, 0.06), 0.05);
  d = smin(d, sdRCone(p, vec3(0.0, -0.5, 0.0), vec3(0.0, 0.16, 0.0), 0.26, 0.13), 0.08);
  d = smin(d, sdTorus(p - vec3(0.0, 0.2, 0.0), 0.17, 0.045), 0.04);
  d = smin(d, sdRCone(p, vec3(0.0, 0.22, 0.0), vec3(0.0, 0.42, 0.0), 0.14, 0.23), 0.06);
  d = smin(d, sdEll(p - vec3(0.0, 0.45, 0.0), vec3(0.23, 0.1, 0.23)), 0.06);
  float c = sdRoundBox(p - vec3(0.0, 0.66, 0.0), vec3(0.045, 0.14, 0.045), 0.03);
  c = min(c, sdRoundBox(p - vec3(0.0, 0.69, 0.0), vec3(0.13, 0.045, 0.045), 0.03));
  return smin(d, c, 0.05);
}
// a paintbrush, leaning: the handle, the metal band, the bristles drawn to a point
float brush(vec3 p) {
  vec3 q = p;
  q.xy = mat2(0.766, 0.643, -0.643, 0.766) * q.xy;
  float d = sdRCone(q, vec3(0.0, -0.8, 0.0), vec3(0.0, 0.06, 0.0), 0.06, 0.08);
  d = smin(d, sdDisc(q - vec3(0.0, 0.2, 0.0), 0.105, 0.13, 0.03), 0.03);
  d = smin(d, sdTorus(q - vec3(0.0, 0.11, 0.0), 0.105, 0.022), 0.02);
  float b = sdRCone(q, vec3(0.0, 0.42, 0.0), vec3(0.0, 0.8, 0.0), 0.15, 0.012);
  b = smin(b, sdEll(q - vec3(0.0, 0.42, 0.0), vec3(0.155, 0.15, 0.155)), 0.08);
  return smin(d, b, 0.05);
}
// a burger: bun, patty, a slice of cheese, lettuce, and the top bun with its seeds
float burger(vec3 p) {
  p.y += 0.02;
  float a = atan(p.z, p.x);
  float d = sdDisc(p - vec3(0.0, -0.4, 0.0), 0.56, 0.1, 0.08);
  d = min(d, sdDisc(p - vec3(0.0, -0.2, 0.0), 0.6 + 0.012 * sin(a * 9.0), 0.075, 0.06));
  vec3 c = p - vec3(0.0, -0.095, 0.0);
  c.xz = mat2(0.707, 0.707, -0.707, 0.707) * c.xz;
  d = min(d, sdRoundBox(c, vec3(0.5, 0.02, 0.5), 0.015));
  d = min(d, sdDisc(p - vec3(0.0, -0.04 + 0.012 * sin(a * 7.0), 0.0), 0.62 + 0.03 * sin(a * 11.0), 0.022, 0.018));
  vec3 t = p - vec3(0.0, 0.02, 0.0);
  float top = smax(sdEll(t, vec3(0.58, 0.44, 0.58)), -t.y, 0.06);
  if (top < 0.1) {
    top = min(top, sdEll(t - vec3(0.3, 0.37, 0.0), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(-0.15, 0.37, 0.26), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(-0.15, 0.37, -0.26), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(0.08, 0.42, 0.14), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(0.06, 0.425, -0.15), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(-0.17, 0.42, 0.0), vec3(0.045, 0.024, 0.03)));
  }
  return min(d, top);
}
// a plane, nose to the right: the body, swept wings with their engines, the tail
float plane(vec3 p) {
  float d = sdCap(p, vec3(-0.2, 0.0, 0.0), vec3(0.56, 0.0, 0.0), 0.14);
  d = smin(d, sdRCone(p, vec3(-0.2, 0.0, 0.0), vec3(-0.68, 0.07, 0.0), 0.14, 0.045), 0.04);
  vec3 q = p; q.z = abs(q.z);
  vec3 w = q - vec3(0.06 - 0.42 * q.z, -0.03, 0.4);
  d = smin(d, sdRoundBox(w, vec3(0.115 - 0.06 * clamp(q.z / 0.8, 0.0, 1.0), 0.018, 0.37), 0.012), 0.03);
  d = smin(d, sdCap(q, vec3(-0.07, -0.1, 0.3), vec3(0.12, -0.1, 0.3), 0.05), 0.02);
  vec3 s = q - vec3(-0.6 - 0.3 * q.z, 0.06, 0.13);
  d = smin(d, sdRoundBox(s, vec3(0.075, 0.012, 0.13), 0.01), 0.02);
  vec3 f = p - vec3(-0.6, 0.19, 0.0);
  f.xy = mat2(0.9, 0.44, -0.44, 0.9) * f.xy;
  d = smin(d, sdRoundBox(f, vec3(0.095, 0.15, 0.014), 0.012), 0.03);
  return d;
}
// a code window, facing you: a rounded pane, three dots in its corner and </> standing out of it
float codeWindow(vec3 p) {
  float d = sdRoundBox(p, vec3(0.64, 0.47, 0.07), 0.07);
  vec3 f = p - vec3(0.0, -0.05, 0.085);
  float g = sdCap(f, vec3(-0.34, 0.0, 0.0), vec3(-0.19, 0.14, 0.0), 0.04);
  g = min(g, sdCap(f, vec3(-0.34, 0.0, 0.0), vec3(-0.19, -0.14, 0.0), 0.04));
  g = min(g, sdCap(f, vec3(-0.06, -0.17, 0.0), vec3(0.07, 0.17, 0.0), 0.04));
  g = min(g, sdCap(f, vec3(0.34, 0.0, 0.0), vec3(0.19, 0.14, 0.0), 0.04));
  g = min(g, sdCap(f, vec3(0.34, 0.0, 0.0), vec3(0.19, -0.14, 0.0), 0.04));
  vec3 q = p - vec3(-0.44, 0.33, 0.075);
  q.x -= clamp(floor(q.x / 0.11 + 0.5), 0.0, 2.0) * 0.11;
  g = min(g, length(q) - 0.032);
  return smin(d, g, 0.03);
}
// a play button: the triangle pointing right, standing inside a ring
float playButton(vec3 p) {
  vec3 t = vec3(-p.y, p.x - 0.06, p.z);
  vec3 q = abs(t);
  float tri = max(q.z - 0.11, max(q.x * 0.866025 + t.y * 0.5, -t.y) - 0.19) - 0.06;
  float ring = sdTorus(p.xzy, 0.64, 0.075);
  return smin(tri, ring, 0.02);
}
// a microchip: the flat square with its pins on every side and the die raised in the middle
float chip(vec3 p) {
  float d = sdRoundBox(p, vec3(0.46, 0.46, 0.07), 0.06);
  d = smin(d, sdRoundBox(p - vec3(0.0, 0.0, 0.08), vec3(0.27, 0.27, 0.035), 0.035), 0.03);
  vec3 q = vec3(abs(p.x), p.y, p.z);
  q.y -= clamp(floor((q.y + 0.3) / 0.2 + 0.5), 0.0, 3.0) * 0.2 - 0.3;
  float pins = sdRoundBox(q - vec3(0.58, 0.0, 0.0), vec3(0.1, 0.032, 0.028), 0.018);
  vec3 r = vec3(p.x, abs(p.y), p.z);
  r.x -= clamp(floor((r.x + 0.3) / 0.2 + 0.5), 0.0, 3.0) * 0.2 - 0.3;
  pins = min(pins, sdRoundBox(r - vec3(0.0, 0.58, 0.0), vec3(0.032, 0.1, 0.028), 0.018));
  d = min(d, pins);
  return min(d, length(p - vec3(-0.17, 0.17, 0.125)) - 0.04);
}
float shape(float id, vec3 p) {
  // far from it: the sphere around it is a safe step (and much cheaper)
  if (id > 0.5) { float s = length(p) - 0.95; if (s > 0.25) return s; }
  if (id < 0.5) return mix(sdRoundBox(p, vec3(0.6), 0.17), length(p) - 0.8, uMorph);
  if (id < 1.5) return glove(p / 1.32) * 1.32;
  if (id < 2.5) return king(p * 1.1) / 1.1;
  if (id < 3.5) return brush(p / 1.12) * 1.12;
  if (id < 4.5) return burger(p / 1.08) * 1.08;
  if (id < 5.5) return plane(p / 1.16) * 1.16;
  if (id < 6.5) return codeWindow(p / 1.05) * 1.05;
  if (id < 7.5) return playButton(p / 1.05) * 1.05;
  return chip(p / 1.1) * 1.1;
}

// a point of the scene in the jelly's own space (turned, squashed, shivering)
vec3 obj(vec3 p) {
  p = uRot * p;
  p /= uSquash;
  return p + uWob * 0.07 * vec3(sin(p.y * 3.1 + uTime * 5.3), sin(p.z * 2.7 + uTime * 4.1), sin(p.x * 3.3 + uTime * 4.7));
}
float sqz() { return min(uSquash.x, min(uSquash.y, uSquash.z)) * 0.85; }

// the liquid inside the glass cube: a smaller rounded cube, its faces gently warped like poured liquid
float core(vec3 p) {
  p = obj(p);
  float w = 0.018 * sin(p.x * 4.1 + uTime * 0.5) * sin(p.y * 3.7 - uTime * 0.4) * sin(p.z * 4.3 + 1.7);
  return (sdRoundBox(p, vec3(0.5), 0.2) + w) * sqz();
}
vec3 coreNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.002;
  return normalize(k.xyy * core(p + k.xyy * e) + k.yyx * core(p + k.yyx * e) + k.yxy * core(p + k.yxy * e) + k.xxx * core(p + k.xxx * e));
}
// the ribbons swirling in the liquid: distorted bands, thin and bright (0..1), slowly moving
float ribbon(vec3 o) {
  vec3 r = o * 2.2 + vec3(0.0, uTime * 0.12, 0.0);
  float n = sin(r.x * 1.7 + sin(r.y * 2.3 + uTime * 0.3) * 1.6) * cos(r.z * 1.3 + sin(r.x * 1.9 - uTime * 0.2) * 1.4);
  float b = sin((r.y + n * 1.8 + sin(r.z * 2.1 + r.x) * 0.9) * 4.2);
  return smoothstep(0.66, 0.99, b) + 0.2 * smoothstep(0.92, 1.0, -b);
}
// their colour: mint, deep emerald and a pearly cyan, shifting through the liquid
vec3 ribbonColor(vec3 o) {
  float t = 0.5 + 0.5 * sin(o.x * 3.1 + o.y * 2.3 - o.z * 1.7 + uTime * 0.2);
  vec3 c = mix(vec3(0.42, 1.0, 0.55), vec3(0.02, 0.55, 0.3), smoothstep(0.0, 0.6, t));
  return mix(c, vec3(0.35, 0.95, 0.9), smoothstep(0.7, 1.0, t));
}

float map(vec3 p) {
  p = obj(p);
  float d, safe = 1.0;
  if (uBlend >= 1.0) d = shape(uShapeB, p);
  else if (uBlend <= 0.0) d = shape(uShapeA, p);
  else {
    // it melts into a drop, then the drop takes the new shape (the march goes more carefully meanwhile)
    float drop = length(p) - 0.66;
    if (uBlend < 0.5) d = mix(shape(uShapeA, p), drop, smoothstep(0.0, 0.5, uBlend));
    else d = mix(drop, shape(uShapeB, p), smoothstep(0.5, 1.0, uBlend));
    safe = 1.0 - 0.3 * sin(3.14159 * uBlend);
  }
  if (uNotch > 0.0) {
    // the bite: a wedge cut from the upper right, rounded at its edges (the buddy's head)
    vec2 q = p.xy - vec2(0.06, 0.06);
    q = mat2(0.7880, 0.6157, -0.6157, 0.7880) * q; // turn the upper right (52 degrees) to straight up
    d = mix(d, smax(d, -pie(q, vec2(0.53, 0.848)), 0.09), uNotch);
  }
  vec3 dp = p - uPoke.xyz;
  d += uPoke.w * 0.16 * exp(-dot(dp, dp) * 7.0);
  return d * sqz() * safe;
}

vec3 normalAt(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0015;
  return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) + k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e));
}

float softbox(vec3 r, vec3 c, vec2 size, float softness) {
  float facing = dot(r, c);
  if (facing <= 0.0) return 0.0;
  vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), c));
  vec3 top = cross(c, side);
  vec2 q = abs(vec2(dot(r, side), dot(r, top))) / facing;
  vec2 inside = 1.0 - smoothstep(size - softness, size, q);
  return inside.x * inside.y;
}

// the studio the gloss mirrors: a dark room, two soft boxes, a light from above, a mint rim from behind
vec3 env(vec3 r) {
  // the glass studio is a dark room: only its lights show in the glass (much more contrast and depth)
  vec3 c = mix(uEnvLow, uEnvHigh, smoothstep(-0.5, 0.9, r.y)) * (1.0 - 0.7 * uIce);
  c += vec3(1.0, 0.99, 0.96) * 3.0 * softbox(r, normalize(vec3(-0.6, 0.6, 0.52)), vec2(0.46, 0.3), 0.12);
  c += vec3(0.88, 1.0, 0.92) * 1.5 * softbox(r, normalize(vec3(0.78, 0.3, 0.42)), vec2(0.16, 0.42), 0.08);
  c += vec3(1.0) * 1.6 * softbox(r, normalize(vec3(0.05, 0.96, -0.25)), vec2(0.6, 0.34), 0.22);
  c += vec3(1.0, 0.97, 0.9) * 1.2 * softbox(r, normalize(vec3(0.15, 0.2, 0.97)), vec2(0.6, 0.06), 0.04);
  // behind it: a mint glow for the jelly; for the glass a deeper emerald glow, like a lit backdrop (it is what you
  // see through the glass, so a bright one turns the whole cube milky)
  c += mix(uGlow * 0.9, mix(uGlow, uBody, 0.65) * 0.42, uIce) * smoothstep(0.55, 1.0, -r.z) * smoothstep(-0.3, 0.4, r.y);
  if (uIce > 0.0) {
    // the glass studio: darker room, a long razor-thin key strip above and a little in front (the streak along the
    // top edge), and two tall strips behind on either side that draw the outline (one cool white, one mint)
    c += vec3(1.0) * 14.0 * uIce * softbox(r, normalize(vec3(0.0, 0.93, 0.36)), vec2(1.2, 0.03), 0.012);
    c += vec3(0.92, 0.96, 1.0) * 3.2 * uIce * softbox(r, normalize(vec3(-0.86, 0.12, -0.5)), vec2(0.05, 0.85), 0.03);
    c += vec3(0.7, 1.0, 0.82) * 2.6 * uIce * softbox(r, normalize(vec3(0.86, 0.05, -0.5)), vec2(0.05, 0.85), 0.03);
  }
  return c;
}

// AgX tone mapping (minimal fit, Benjamin Wrensch): bright glass highlights roll off smoothly instead of clipping
vec3 agxCurve(vec3 x) { vec3 x2 = x * x, x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 agx(vec3 v) {
  const mat3 m = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  v = clamp(log2(max(m * v, vec3(1e-10))), -12.47393, 4.026069);
  v = agxCurve((v + 12.47393) / 16.5);
  // a punchy look: a little more contrast and saturation
  float l = dot(v, vec3(0.2126, 0.7152, 0.0722));
  v = pow(max(v, vec3(0.0)), vec3(1.5));
  return clamp(l + 1.8 * (v - l), 0.0, 1.0);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / (0.5 * min(uRes.x, uRes.y));
  vec3 ro = vec3(0.0, 0.0, 3.4);
  vec3 rd = normalize(vec3(uv, -uFocal));
  float R = 1.08 * max(uSquash.x, max(uSquash.y, uSquash.z)) + 0.12 * uWob;

  vec4 outc = vec4(0.0);
  // the soft light the green body throws on the floor below it
  if (uFloor > 0.0 && rd.y < 0.0) {
    float tf = (-1.28 - ro.y) / rd.y;
    vec3 fp = ro + rd * tf;
    vec2 q = fp.xz / vec2(1.05 * uSquash.x, 0.75);
    float shade = exp(-dot(q, q) * 2.0);
    float glow = exp(-dot(q, q) * 0.9);
    float edge = 1.0 - smoothstep(0.62, 0.98, max(abs(uv.x), abs(uv.y)));
    outc = (vec4(uGlow * 0.16 * glow, 0.0) + vec4(0.0, 0.0, 0.0, 0.38 * shade)) * uFloor * edge;
  }

  float b = dot(ro, rd);
  float h = b * b - dot(ro, ro) + R * R;
  if (h < 0.0) { gl_FragColor = outc; return; }
  h = sqrt(h);
  float t = max(-b - h, 0.0), tFar = -b + h;
  float dmin = 1e9, tmin = t;
  bool hit = false;
  for (int i = 0; i < 72; i++) {
    float d = map(ro + rd * t);
    if (d < dmin) { dmin = d; tmin = t; }
    if (d < 0.0012) { hit = true; break; }
    t += d;
    if (t > tFar) break;
  }
  float px = tmin / uFocal / (0.5 * min(uRes.x, uRes.y));
  float alpha = hit ? 1.0 : 1.0 - smoothstep(0.0, px * 1.5, dmin);
  if (alpha <= 0.0) { gl_FragColor = outc; return; }
  if (!hit) t = tmin;

  vec3 p = ro + rd * t;
  vec3 n = normalAt(p);
  vec3 v = -rd;
  float cosv = max(dot(n, v), 0.0);
  float F = 0.045 + 0.955 * pow(1.0 - cosv, 5.0);

  // through the jelly: walk the bent ray to the far side and count how much green it crossed
  vec3 rr = refract(rd, n, 1.0 / 1.45);
  // resin: the light bends in slow waves inside it, as if the block was poured and set
  vec3 lp = uRot * p;
  rr = normalize(rr + uIce * 0.16 * vec3(sin(lp.y * 7.0 + lp.z * 3.0 + uTime * 0.35), sin(lp.x * 6.0 - lp.z * 4.0 + 1.3), sin(lp.x * 5.0 + lp.y * 5.0 + 2.1)));
  // glass: how much of it there is (0 the buddy's soft jelly, 1 clear optical glass)
  float glass = clamp(uIce * 2.0, 0.0, 1.0);
  rr = normalize(mix(rr, refract(rd, n, 1.0 / 1.52), glass * 0.85));
  vec3 q = p - n * 0.02;
  // walk the bent ray to the far side; inside the glass cube it crosses the liquid core, which bends it once more,
  // shows its surface, and carries the ribbons
  float th = 0.0, liq = 0.0, rib = 0.0, innerEdge = 0.0;
  vec3 ribCol = vec3(0.0), innerRefl = vec3(0.0);
  bool inCore = false;
  // each pixel starts its steps through the liquid at its own small offset, so the ribbons come out smooth, not striped
  float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  for (int i = 0; i < 30; i++) {
    float d = map(q);
    if (d > 0.0) break;
    float dc = uCore > 0.01 ? core(q) : 1.0;
    if (dc < 0.0) {
      if (!inCore) {
        inCore = true;
        vec3 nc = coreNormal(q);
        float g = 1.0 - abs(dot(rr, nc));
        innerEdge += pow(g, 5.0);
        innerRefl += env(reflect(rr, nc)) * (0.06 + 0.45 * pow(g, 3.0));
        vec3 bent = refract(rr, nc, 1.52 / 1.38);
        if (dot(bent, bent) > 0.0) rr = normalize(bent);
        q += rr * 0.055 * jit; th += 0.055 * jit; liq += 0.055 * jit;
      }
      vec3 o = obj(q), o2 = obj(q + rr * 0.0275);
      float r = 0.5 * (ribbon(o) + ribbon(o2)); // two samples a step: smoother ribbons
      rib += r * 0.055; ribCol += ribbonColor(o) * r * 0.055;
      liq += 0.055; q += rr * 0.055; th += 0.055;
    } else {
      inCore = false;
      float st = max(min(-d, dc), 0.03);
      q += rr * st; th += st;
    }
  }
  rib *= uCore; ribCol *= uCore; liq *= uCore; innerEdge *= uCore; innerRefl *= uCore;
  float thin = exp(-th * mix(0.75, 0.6, uIce));
  // the far side seen from inside: its faces catch light, its edges go dark, so the back of the cube shows through
  vec3 nb = normalAt(q);
  float facing = abs(dot(rr, nb));
  vec3 body = mix(uDeep, uBody, smoothstep(0.0, 0.75, thin));
  body = mix(body, uGlow, pow(thin, 2.2) * 0.8);
  // the light inside: a soft core, brightest in the middle of the jelly
  vec3 core0 = uRot * ((p + q) * 0.5);
  body += uGlow * 0.3 * exp(-dot(core0, core0) * 2.6);
  body += env(rr) * uBody * 0.8 * thin;
  // near its outline the light bounces around inside and the jelly looks darker, like real glass
  body *= mix(1.0, 0.5, pow(1.0 - cosv, 1.6));
  body *= mix(0.62, 1.18, smoothstep(0.35, 0.95, facing));
  body += env(reflect(rr, nb)) * uBody * 0.35 * (1.0 - facing);
  // light that reaches the inside from above and leaves at the bottom edge
  body += uGlow * 0.45 * smoothstep(0.2, -0.9, n.y) * (1.0 - cosv);

  if (glass > 0.0) {
    // optical glass: the studio seen through it, split a little into colours at the edges, coloured by what it
    // crossed (Beer-Lambert): a little by the glass, much more by the liquid, deep emerald where it is thickest
    // leaving the glass the light bends again (each colour its own amount), or, too steep, is reflected back inside
    // (total internal reflection, what makes thick glass edges dark and bright in turns)
    float split = 0.012 + 0.03 * pow(1.0 - cosv, 2.0);
    vec3 ex = refract(rr, -nb, 1.52), exR = refract(rr, -nb, 1.52 - split), exB = refract(rr, -nb, 1.52 + split);
    float tir = dot(ex, ex) > 0.0 ? 1.0 : 0.55;
    if (dot(ex, ex) == 0.0) ex = reflect(rr, -nb);
    if (dot(exR, exR) == 0.0) exR = ex;
    if (dot(exB, exB) == 0.0) exB = ex;
    vec3 through = vec3(env(exR).r, env(ex).g, env(exB).b) * tir;
    vec3 absorb = exp(-((th - liq) * 0.7 + liq * 1.25) * vec3(2.3, 0.42, 1.35));
    vec3 g = through * absorb * 0.8;
    // the far wall of the glass seen from inside: its own reflection, tinted
    g += env(reflect(rr, nb)) * absorb * 0.35 * (1.0 - facing);
    // the liquid: its glowing ribbons, the light along its surface, its own faint reflection
    vec3 rc = rib > 0.0001 ? ribCol / rib : vec3(0.0);
    g += rc * rib * 1.9 * (0.5 + 0.5 * absorb.g);
    g += uGlow * innerEdge * 0.8 + innerRefl * absorb * 1.2;
    g += uBody * liq * 0.1;
    // thick glass at the outline: darker and richer
    g *= mix(1.0, 0.7, pow(1.0 - cosv, 2.0));
    body = mix(body, g, glass);
  }

  vec3 refl = reflect(rd, n);
  vec3 col = body * (1.0 - F) + env(refl) * (F + 0.1 * (1.0 - glass) + 0.04 * glass);
  col += vec3(1.0) * 3.0 * pow(max(dot(refl, normalize(vec3(-0.5, 0.65, 0.58))), 0.0), 240.0);
  col += vec3(1.0) * 1.6 * pow(max(dot(refl, normalize(vec3(0.7, 0.45, 0.55))), 0.0), 120.0);
  // a wet clear coat: a second, sharper reflection of the studio, and its rounded edges catch a thin line of light
  col += uIce * (env(refl) * 0.22 * F + vec3(1.0) * 2.2 * pow(max(dot(refl, normalize(vec3(-0.2, 0.9, 0.4))), 0.0), 600.0));
  col += uIce * (1.0 - glass) * mix(uGlow, vec3(1.0), 0.6) * 0.35 * smoothstep(0.55, 0.95, 1.0 - cosv) * smoothstep(-0.2, 0.6, n.y + n.x * 0.3);
  col = glass > 0.0 ? agx(col * 1.4) : 1.0 - exp(-col * 1.25);

  vec4 jc = vec4(col * alpha, alpha);
  gl_FragColor = jc + outc * (1.0 - alpha);
}`,Zn={deep:`#012216`,body:`#0B8F5F`,glow:`#7FEA86`,envLow:`#020C08`,envHigh:`#2F6B54`},Qn=(e,t)=>{let n=-e.k*(e.x-e.to)-e.c*e.v;e.v+=n*t,e.x+=e.v*t},$n=class{canvas;ok=!1;yaw=.7;pitch=-.62;roll=.16;vyaw=.32;vpitch=0;idleYaw=.32;yawHome=null;yawSwing=.45;restPitch=-.62;pitchSwing=.1;held=!1;squash={x:1,v:0,to:1,k:260,c:9};wob={x:0,v:0,to:0,k:40,c:5};morph={x:0,v:0,to:0,k:60,c:14};shapeA=0;shapeB=0;blend=1;ice=0;iceTo=0;core=0;coreTo=0;blendDur=.9;poke={x:0,y:0,z:.8,s:0,to:0};scale=1;gl;u;slow=0;time=0;opts;onFrame;constructor(e,t={}){this.canvas=e,this.opts={morph:0,floor:1,notch:0,ice:0,focal:2.3,maxDpr:1.75,still:Bn,palette:Zn,...t},this.morph.x=this.morph.to=this.opts.morph,this.ice=this.iceTo=this.opts.ice;let n=Un(e);if(!n)return;let r=Wn(n,Kn,Xn);if(!r)return;n.useProgram(r),Gn(n,r),this.gl=n,this.u=qn(n,r,[`uRes`,`uTime`,`uRot`,`uMorph`,`uSquash`,`uPoke`,`uWob`,`uFocal`,`uDeep`,`uBody`,`uGlow`,`uEnvLow`,`uEnvHigh`,`uFloor`,`uNotch`,`uIce`,`uShapeA`,`uShapeB`,`uBlend`,`uCore`]);let i=this.opts.palette;if(n.uniform3fv(this.u.uDeep,Hn(i.deep)),n.uniform3fv(this.u.uBody,Hn(i.body)),n.uniform3fv(this.u.uGlow,Hn(i.glow)),n.uniform3fv(this.u.uEnvLow,Hn(i.envLow)),n.uniform3fv(this.u.uEnvHigh,Hn(i.envHigh)),n.uniform1f(this.u.uFocal,this.opts.focal),n.clearColor(0,0,0,0),this.ok=!0,e.classList.add(`is-live`),this.opts.still){let t=()=>this.render();t();let n=new ResizeObserver(t);n.observe(e),Mn()?.addEventListener(`abort`,()=>n.disconnect(),{once:!0})}else Yn(e,(e,t)=>this.step(t))}kick(e=.78,t=1){this.squash.x=e,this.squash.v=0,this.wob.v+=6*t}press(e,t,n){let r=this.opts.focal,i=3.4,a=e,o=t,s=-r,c=Math.hypot(a,o,s);a/=c,o/=c,s/=c;let l=i*s,u=l*l-i*i+.85*.85;if(u>0){let e=-l-Math.sqrt(u);this.poke.x=a*e,this.poke.y=o*e,this.poke.z=i+s*e,this.poke.to=+!!n}else this.poke.to=0}setMorph(e){this.morph.to=e}morphTo(e,t=.9){return this.blend<1||e===this.shapeB?!1:(this.shapeA=this.shapeB,this.shapeB=e,this.blendDur=t,this.blend=+!!this.opts.still,this.opts.still&&(this.ice=this.iceTo,this.core=this.coreTo,this.render()),!0)}rotation(){let e=Math.cos(this.yaw),t=Math.sin(this.yaw),n=Math.cos(this.pitch),r=Math.sin(this.pitch),i=Math.cos(this.roll),a=Math.sin(this.roll),o=[e,0,-t,0,1,0,t,0,e],s=[1,0,0,0,n,r,0,-r,n],c=[i,a,0,-a,i,0,0,0,1],l=(e,t)=>{let n=Array(9).fill(0);for(let r=0;r<3;r++)for(let i=0;i<3;i++)for(let a=0;a<3;a++)n[r*3+i]+=e[a*3+i]*t[r*3+a];return n};return l(l(o,s),c)}objectPoke(){let e=this.rotation(),{x:t,y:n,z:r}=this.poke;return[e[0]*t+e[3]*n+e[6]*r,e[1]*t+e[4]*n+e[7]*r,e[2]*t+e[5]*n+e[8]*r]}step(e){if(this.time+=e,!this.held){if(this.yawHome!==null){let t=Math.PI*2,n=this.yawHome+Math.sin(this.time*.55)*this.yawSwing,r=n+t*Math.round((this.yaw-n)/t);this.vyaw+=((r-this.yaw)*3.2-this.vyaw*2.4)*e}else this.vyaw+=(this.idleYaw-this.vyaw)*Math.min(1,e*1.4);this.vpitch+=(0-this.vpitch)*Math.min(1,e*2.5),this.yaw+=this.vyaw*e,this.pitch+=this.vpitch*e,this.pitch+=(this.restPitch+Math.sin(this.time*.5)*this.pitchSwing-this.pitch)*Math.min(1,e*.8)}Qn(this.squash,e),Qn(this.wob,e),Qn(this.morph,e),this.blend<1&&(this.blend=Math.min(1,this.blend+e/this.blendDur)),this.ice+=(this.iceTo-this.ice)*Math.min(1,e*2.5),this.core+=(this.coreTo-this.core)*Math.min(1,e*4),this.poke.s+=(this.poke.to-this.poke.s)*Math.min(1,e*9),this.onFrame?.(e),this.slow=this.slow*.95+(e>1/42)*.05,this.slow>.6&&this.scale>.5?(this.scale*=.85,this.slow=.3):this.slow<.02&&this.scale<1&&(this.scale=Math.min(1,this.scale+.002)),this.render()}render(){let e=this.gl;if(!e)return;Jn(this.canvas,this.scale,this.opts.maxDpr),e.viewport(0,0,this.canvas.width,this.canvas.height);let t=this.u,n=Math.max(.4,this.squash.x),r=1/Math.sqrt(n);e.uniform2f(t.uRes,this.canvas.width,this.canvas.height),e.uniform1f(t.uTime,this.time),e.uniformMatrix3fv(t.uRot,!1,new Float32Array(this.rotation())),e.uniform1f(t.uMorph,Math.min(1,Math.max(0,this.morph.x))),e.uniform3f(t.uSquash,r,n,r);let i=this.objectPoke();e.uniform4f(t.uPoke,i[0],i[1],i[2],this.poke.s),e.uniform1f(t.uWob,Math.min(1.6,Math.abs(this.wob.x)+Math.abs(this.wob.v)*.04)),e.uniform1f(t.uFloor,this.opts.floor),e.uniform1f(t.uNotch,this.opts.notch),e.uniform1f(t.uIce,this.ice),e.uniform1f(t.uShapeA,this.shapeA),e.uniform1f(t.uShapeB,this.shapeB),e.uniform1f(t.uBlend,this.blend),e.uniform1f(t.uCore,this.core),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,3)}};export{Jn as a,Yn as c,Bn as d,qn as f,$ as h,Vn as i,zn as l,Mn as m,Kn as n,Gn as o,Nn as p,Un as r,Hn as s,$n as t,Wn as u};