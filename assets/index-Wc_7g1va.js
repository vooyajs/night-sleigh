(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Tp={exports:{}},Jl={};var Ex;function eE(){if(Ex)return Jl;Ex=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:s,type:r,key:h,ref:l!==void 0?l:null,props:u}}return Jl.Fragment=t,Jl.jsx=i,Jl.jsxs=i,Jl}var Tx;function nE(){return Tx||(Tx=1,Tp.exports=eE()),Tp.exports}var $t=nE(),Ap={exports:{}},jl={},wp={exports:{}},Rp={};var Ax;function iE(){return Ax||(Ax=1,(function(s){function t(K,W){var lt=K.length;K.push(W);t:for(;0<lt;){var ot=lt-1>>>1,ht=K[ot];if(0<l(ht,W))K[ot]=W,K[lt]=ht,lt=ot;else break t}}function i(K){return K.length===0?null:K[0]}function r(K){if(K.length===0)return null;var W=K[0],lt=K.pop();if(lt!==W){K[0]=lt;t:for(var ot=0,ht=K.length,Ut=ht>>>1;ot<Ut;){var kt=2*(ot+1)-1,_e=K[kt],L=kt+1,et=K[L];if(0>l(_e,lt))L<ht&&0>l(et,_e)?(K[ot]=et,K[L]=lt,ot=L):(K[ot]=_e,K[kt]=lt,ot=kt);else if(L<ht&&0>l(et,lt))K[ot]=et,K[L]=lt,ot=L;else break t}}return W}function l(K,W){var lt=K.sortIndex-W.sortIndex;return lt!==0?lt:K.id-W.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();s.unstable_now=function(){return h.now()-d}}var p=[],m=[],g=1,v=null,_=3,S=!1,M=!1,A=!1,b=!1,E=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function C(K){for(var W=i(m);W!==null;){if(W.callback===null)r(m);else if(W.startTime<=K)r(m),W.sortIndex=W.expirationTime,t(p,W);else break;W=i(m)}}function z(K){if(A=!1,C(K),!M)if(i(p)!==null)M=!0,N||(N=!0,Q());else{var W=i(m);W!==null&&it(z,W.startTime-K)}}var N=!1,y=-1,D=5,G=-1;function B(){return b?!0:!(s.unstable_now()-G<D)}function Z(){if(b=!1,N){var K=s.unstable_now();G=K;var W=!0;try{t:{M=!1,A&&(A=!1,U(y),y=-1),S=!0;var lt=_;try{e:{for(C(K),v=i(p);v!==null&&!(v.expirationTime>K&&B());){var ot=v.callback;if(typeof ot=="function"){v.callback=null,_=v.priorityLevel;var ht=ot(v.expirationTime<=K);if(K=s.unstable_now(),typeof ht=="function"){v.callback=ht,C(K),W=!0;break e}v===i(p)&&r(p),C(K)}else r(p);v=i(p)}if(v!==null)W=!0;else{var Ut=i(m);Ut!==null&&it(z,Ut.startTime-K),W=!1}}break t}finally{v=null,_=lt,S=!1}W=void 0}}finally{W?Q():N=!1}}}var Q;if(typeof O=="function")Q=function(){O(Z)};else if(typeof MessageChannel<"u"){var k=new MessageChannel,J=k.port2;k.port1.onmessage=Z,Q=function(){J.postMessage(null)}}else Q=function(){E(Z,0)};function it(K,W){y=E(function(){K(s.unstable_now())},W)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(K){K.callback=null},s.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<K?Math.floor(1e3/K):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_next=function(K){switch(_){case 1:case 2:case 3:var W=3;break;default:W=_}var lt=_;_=W;try{return K()}finally{_=lt}},s.unstable_requestPaint=function(){b=!0},s.unstable_runWithPriority=function(K,W){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var lt=_;_=K;try{return W()}finally{_=lt}},s.unstable_scheduleCallback=function(K,W,lt){var ot=s.unstable_now();switch(typeof lt=="object"&&lt!==null?(lt=lt.delay,lt=typeof lt=="number"&&0<lt?ot+lt:ot):lt=ot,K){case 1:var ht=-1;break;case 2:ht=250;break;case 5:ht=1073741823;break;case 4:ht=1e4;break;default:ht=5e3}return ht=lt+ht,K={id:g++,callback:W,priorityLevel:K,startTime:lt,expirationTime:ht,sortIndex:-1},lt>ot?(K.sortIndex=lt,t(m,K),i(p)===null&&K===i(m)&&(A?(U(y),y=-1):A=!0,it(z,lt-ot))):(K.sortIndex=ht,t(p,K),M||S||(M=!0,N||(N=!0,Q()))),K},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(K){var W=_;return function(){var lt=_;_=W;try{return K.apply(this,arguments)}finally{_=lt}}}})(Rp)),Rp}var wx;function aE(){return wx||(wx=1,wp.exports=iE()),wp.exports}var Cp={exports:{}},we={};var Rx;function rE(){if(Rx)return we;Rx=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),S=Symbol.iterator;function M(L){return L===null||typeof L!="object"?null:(L=S&&L[S]||L["@@iterator"],typeof L=="function"?L:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,E={};function U(L,et,vt){this.props=L,this.context=et,this.refs=E,this.updater=vt||A}U.prototype.isReactComponent={},U.prototype.setState=function(L,et){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,et,"setState")},U.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function O(){}O.prototype=U.prototype;function C(L,et,vt){this.props=L,this.context=et,this.refs=E,this.updater=vt||A}var z=C.prototype=new O;z.constructor=C,b(z,U.prototype),z.isPureReactComponent=!0;var N=Array.isArray;function y(){}var D={H:null,A:null,T:null,S:null},G=Object.prototype.hasOwnProperty;function B(L,et,vt){var At=vt.ref;return{$$typeof:s,type:L,key:et,ref:At!==void 0?At:null,props:vt}}function Z(L,et){return B(L.type,et,L.props)}function Q(L){return typeof L=="object"&&L!==null&&L.$$typeof===s}function k(L){var et={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(vt){return et[vt]})}var J=/\/+/g;function it(L,et){return typeof L=="object"&&L!==null&&L.key!=null?k(""+L.key):et.toString(36)}function K(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(y,y):(L.status="pending",L.then(function(et){L.status==="pending"&&(L.status="fulfilled",L.value=et)},function(et){L.status==="pending"&&(L.status="rejected",L.reason=et)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function W(L,et,vt,At,Et){var Wt=typeof L;(Wt==="undefined"||Wt==="boolean")&&(L=null);var fe=!1;if(L===null)fe=!0;else switch(Wt){case"bigint":case"string":case"number":fe=!0;break;case"object":switch(L.$$typeof){case s:case t:fe=!0;break;case g:return fe=L._init,W(fe(L._payload),et,vt,At,Et)}}if(fe)return Et=Et(L),fe=At===""?"."+it(L,0):At,N(Et)?(vt="",fe!=null&&(vt=fe.replace(J,"$&/")+"/"),W(Et,et,vt,"",function(Ae){return Ae})):Et!=null&&(Q(Et)&&(Et=Z(Et,vt+(Et.key==null||L&&L.key===Et.key?"":(""+Et.key).replace(J,"$&/")+"/")+fe)),et.push(Et)),1;fe=0;var Tt=At===""?".":At+":";if(N(L))for(var Gt=0;Gt<L.length;Gt++)At=L[Gt],Wt=Tt+it(At,Gt),fe+=W(At,et,vt,Wt,Et);else if(Gt=M(L),typeof Gt=="function")for(L=Gt.call(L),Gt=0;!(At=L.next()).done;)At=At.value,Wt=Tt+it(At,Gt++),fe+=W(At,et,vt,Wt,Et);else if(Wt==="object"){if(typeof L.then=="function")return W(K(L),et,vt,At,Et);throw et=String(L),Error("Objects are not valid as a React child (found: "+(et==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":et)+"). If you meant to render a collection of children, use an array instead.")}return fe}function lt(L,et,vt){if(L==null)return L;var At=[],Et=0;return W(L,At,"","",function(Wt){return et.call(vt,Wt,Et++)}),At}function ot(L){if(L._status===-1){var et=L._result,vt=et();vt.then(function(At){(L._status===0||L._status===-1)&&(L._status=1,L._result=At,vt.status===void 0&&(vt.status="fulfilled",vt.value=At))},function(At){(L._status===0||L._status===-1)&&(L._status=2,L._result=At,vt.status===void 0&&(vt.status="rejected",vt.reason=At))}),L._status===-1&&(L._status=0,L._result=vt)}if(L._status===1)return L._result.default;throw L._result}var ht=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var et=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(et))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function Ut(L){var et=D.T,vt={};vt.types=et!==null?et.types:null,D.T=vt;try{var At=L(),Et=D.S;Et!==null&&Et(vt,At),typeof At=="object"&&At!==null&&typeof At.then=="function"&&At.then(y,ht)}catch(Wt){ht(Wt)}finally{et!==null&&vt.types!==null&&(et.types=vt.types),D.T=et}}function kt(L){var et=D.T;if(et!==null){var vt=et.types;vt===null?et.types=[L]:vt.indexOf(L)===-1&&vt.push(L)}else Ut(kt.bind(null,L))}var _e={map:lt,forEach:function(L,et,vt){lt(L,function(){et.apply(this,arguments)},vt)},count:function(L){var et=0;return lt(L,function(){et++}),et},toArray:function(L){return lt(L,function(et){return et})||[]},only:function(L){if(!Q(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return we.Activity=v,we.Children=_e,we.Component=U,we.Fragment=i,we.Profiler=l,we.PureComponent=C,we.StrictMode=r,we.Suspense=p,we.ViewTransition=_,we.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=D,we.__COMPILER_RUNTIME={__proto__:null,c:function(L){return D.H.useMemoCache(L)}},we.addTransitionType=kt,we.cache=function(L){return function(){return L.apply(null,arguments)}},we.cacheSignal=function(){return null},we.cloneElement=function(L,et,vt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var At=b({},L.props),Et=L.key;if(et!=null)for(Wt in et.key!==void 0&&(Et=""+et.key),et)!G.call(et,Wt)||Wt==="key"||Wt==="__self"||Wt==="__source"||Wt==="ref"&&et.ref===void 0||(At[Wt]=et[Wt]);var Wt=arguments.length-2;if(Wt===1)At.children=vt;else if(1<Wt){for(var fe=Array(Wt),Tt=0;Tt<Wt;Tt++)fe[Tt]=arguments[Tt+2];At.children=fe}return B(L.type,Et,At)},we.createContext=function(L){return L={$$typeof:h,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},we.createElement=function(L,et,vt){var At,Et={},Wt=null;if(et!=null)for(At in et.key!==void 0&&(Wt=""+et.key),et)G.call(et,At)&&At!=="key"&&At!=="__self"&&At!=="__source"&&(Et[At]=et[At]);var fe=arguments.length-2;if(fe===1)Et.children=vt;else if(1<fe){for(var Tt=Array(fe),Gt=0;Gt<fe;Gt++)Tt[Gt]=arguments[Gt+2];Et.children=Tt}if(L&&L.defaultProps)for(At in fe=L.defaultProps,fe)Et[At]===void 0&&(Et[At]=fe[At]);return B(L,Wt,Et)},we.createRef=function(){return{current:null}},we.forwardRef=function(L){return{$$typeof:d,render:L}},we.isValidElement=Q,we.lazy=function(L){return{$$typeof:g,_payload:{_status:-1,_result:L},_init:ot}},we.memo=function(L,et){return{$$typeof:m,type:L,compare:et===void 0?null:et}},we.startTransition=Ut,we.unstable_useCacheRefresh=function(){return D.H.useCacheRefresh()},we.use=function(L){return D.H.use(L)},we.useActionState=function(L,et,vt){return D.H.useActionState(L,et,vt)},we.useCallback=function(L,et){return D.H.useCallback(L,et)},we.useContext=function(L){return D.H.useContext(L)},we.useDebugValue=function(){},we.useDeferredValue=function(L,et){return D.H.useDeferredValue(L,et)},we.useEffect=function(L,et){return D.H.useEffect(L,et)},we.useEffectEvent=function(L){return D.H.useEffectEvent(L)},we.useId=function(){return D.H.useId()},we.useImperativeHandle=function(L,et,vt){return D.H.useImperativeHandle(L,et,vt)},we.useInsertionEffect=function(L,et){return D.H.useInsertionEffect(L,et)},we.useLayoutEffect=function(L,et){return D.H.useLayoutEffect(L,et)},we.useMemo=function(L,et){return D.H.useMemo(L,et)},we.useOptimistic=function(L,et){return D.H.useOptimistic(L,et)},we.useReducer=function(L,et,vt){return D.H.useReducer(L,et,vt)},we.useRef=function(L){return D.H.useRef(L)},we.useState=function(L){return D.H.useState(L)},we.useSyncExternalStore=function(L,et,vt){return D.H.useSyncExternalStore(L,et,vt)},we.useTransition=function(){return D.H.useTransition()},we.version="19.3.1",we}var Cx;function t0(){return Cx||(Cx=1,Cp.exports=rE()),Cp.exports}var Dp={exports:{}},ai={};var Dx;function sE(){if(Dx)return ai;Dx=1;var s=t0();function t(g){var v="https://react.dev/errors/"+g;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)v+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+g+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(g,v,_){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:g,containerInfo:v,implementation:_}}var p=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,v){if(g==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return ai.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,ai.browser=function(g){return{$$typeof:u,_reason:g}},ai.createPortal=function(g,v){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(t(299));return d(g,v,null,_)},ai.flushSync=function(g){var v=p.T,_=r.p;try{if(p.T=null,r.p=2,g)return g()}finally{p.T=v,r.p=_,r.d.f()}},ai.preconnect=function(g,v){typeof g=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,r.d.C(g,v))},ai.prefetchDNS=function(g){typeof g=="string"&&r.d.D(g)},ai.preinit=function(g,v){if(typeof g=="string"&&v&&typeof v.as=="string"){var _=v.as,S=m(_,v.crossOrigin),M=typeof v.integrity=="string"?v.integrity:void 0,A=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;_==="style"?r.d.S(g,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:S,integrity:M,fetchPriority:A}):_==="script"&&r.d.X(g,{crossOrigin:S,integrity:M,fetchPriority:A,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},ai.preinitModule=function(g,v){if(typeof g=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var _=m(v.as,v.crossOrigin);r.d.M(g,{crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&r.d.M(g)},ai.preload=function(g,v){if(typeof g=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var _=v.as,S=m(_,v.crossOrigin);r.d.L(g,_,{crossOrigin:S,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},ai.preloadModule=function(g,v){if(typeof g=="string")if(v){var _=m(v.as,v.crossOrigin);r.d.m(g,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else r.d.m(g)},ai.requestFormReset=function(g){r.d.r(g)},ai.unstable_batchedUpdates=function(g,v){return g(v)},ai.useFormState=function(g,v,_){return p.H.useFormState(g,v,_)},ai.useFormStatus=function(){return p.H.useHostTransitionStatus()},ai.version="19.3.1",ai}var Nx;function oE(){if(Nx)return Dp.exports;Nx=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),Dp.exports=sE(),Dp.exports}var Ux;function lE(){if(Ux)return jl;Ux=1;var s=aE(),t=t0(),i=oE();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(r(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),e;if(f===o)return p(c),n;f=f.sibling}throw Error(r(188))}if(a.return!==o.return)a=c,o=f;else{for(var x=!1,w=c.child;w;){if(w===a){x=!0,a=c,o=f;break}if(w===o){x=!0,o=c,a=f;break}w=w.sibling}if(!x){for(w=f.child;w;){if(w===a){x=!0,a=f,o=c;break}if(w===o){x=!0,o=f,a=c;break}w=w.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}function v(e,n,a,o,c,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,c,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,a,o,c,f))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function S(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function M(e){var n=[null,null],a=_(e);return a===null||A(n,e,a.child,{foundSelf:!1}),n}function A(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(e,n,a.child,o))return!0;a=a.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var E=null,U=null;function O(e,n,a){return e===a?!0:e===n?(E=e,!0):!1}function C(e,n,a){return e===a?(U=e,!1):e===n?(U!==null&&(E=e),!0):!1}function z(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function N(e,n,a){for(var o=0,c=e;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)e=a(e),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var y=Object.assign,D=Symbol.for("react.element"),G=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),Z=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),J=Symbol.for("react.consumer"),it=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),lt=Symbol.for("react.suspense_list"),ot=Symbol.for("react.memo"),ht=Symbol.for("react.lazy"),Ut=Symbol.for("react.activity"),kt=Symbol.for("react.legacy_hidden"),_e=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),et=Symbol.for("react.recoverable"),vt=Symbol.iterator;function At(e){return e===null||typeof e!="object"?null:(e=vt&&e[vt]||e["@@iterator"],typeof e=="function"?e:null)}var Et=Symbol.for("react.client.reference");function Wt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Et?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Z:return"Fragment";case k:return"Profiler";case Q:return"StrictMode";case W:return"Suspense";case lt:return"SuspenseList";case Ut:return"Activity";case L:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case it:return e.displayName||"Context";case J:return(e._context.displayName||"Context")+".Consumer";case K:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ot:return n=e.displayName||null,n!==null?n:Wt(e.type)||"Memo";case ht:n=e._payload,e=e._init;try{return Wt(e(n))}catch{}}return null}var fe=Array.isArray,Tt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ae={pending:!1,data:null,method:null,action:null},yt=[],Ot=-1;function Dt(e){return{current:e}}function Zt(e){0>Ot||(e.current=yt[Ot],yt[Ot]=null,Ot--)}function Rt(e,n){Ot++,yt[Ot]=e.current,e.current=n}var de=Dt(null),se=Dt(null),ye=Dt(null),Ue=Dt(null);function Fe(e,n){switch(Rt(ye,n),Rt(se,e),Rt(de,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?L_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=L_(n),e=O_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Zt(de),Rt(de,e)}function q(){Zt(de),Zt(se),Zt(ye)}function pn(e){var n=e.memoizedState;n!==null&&(Oo._currentValue=n.memoizedState,Rt(Ue,e)),n=de.current;var a=O_(n,e.type);n!==a&&(Rt(se,e),Rt(de,a))}function Re(e){se.current===e&&(Zt(de),Zt(se)),Ue.current===e&&(Zt(Ue),Oo._currentValue=Ae)}var je,Vt;function Ge(e){if(je===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);je=n&&n[1]||"",Vt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+je+e+Vt}var he=!1;function xe(e,n){if(!e||he)return"";he=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(jt){var j=jt}Reflect.construct(e,[],xt)}else{try{xt.call()}catch(jt){j=jt}xt=!1;try{var ut=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new e}finally{xt&&(ut!==void 0?Object.defineProperty(e.prototype,"props",ut):delete e.prototype.props)}}}else{try{throw Error()}catch(jt){j=jt}(xt=e())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(jt){if(jt&&j&&typeof jt.stack=="string")return[jt.stack,j.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],w=f[1];if(x&&w){var F=x.split(`
`),tt=w.split(`
`);for(c=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;c<tt.length&&!tt[c].includes("DetermineComponentFrameRoot");)c++;if(o===F.length||c===tt.length)for(o=F.length-1,c=tt.length-1;1<=o&&0<=c&&F[o]!==tt[c];)c--;for(;1<=o&&0<=c;o--,c--)if(F[o]!==tt[c]){if(o!==1||c!==1)do if(o--,c--,0>c||F[o]!==tt[c]){var ft=`
`+F[o].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=o&&0<=c);break}}}finally{he=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ge(a):""}function P(e,n){switch(e.tag){case 26:case 27:case 5:return Ge(e.type);case 16:return Ge("Lazy");case 13:return e.child!==n&&n!==null?Ge("Suspense Fallback"):Ge("Suspense");case 19:return Ge("SuspenseList");case 0:case 15:return xe(e.type,!1);case 11:return xe(e.type.render,!1);case 1:return xe(e.type,!0);case 31:return Ge("Activity");case 30:return Ge("ViewTransition");default:return""}}function T(e){try{var n="",a=null;do n+=P(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var nt=Object.prototype.hasOwnProperty,Ct=s.unstable_scheduleCallback,gt=s.unstable_cancelCallback,qt=s.unstable_shouldYield,Qt=s.unstable_requestPaint,pt=s.unstable_now,mt=s.unstable_getCurrentPriorityLevel,Pt=s.unstable_ImmediatePriority,ie=s.unstable_UserBlockingPriority,H=s.unstable_NormalPriority,dt=s.unstable_LowPriority,wt=s.unstable_IdlePriority,zt=s.log,Jt=s.unstable_setDisableYieldValue,Kt=null,ae=null;function Mt(e){if(typeof zt=="function"&&Jt(e),ae&&typeof ae.setStrictMode=="function")try{ae.setStrictMode(Kt,e)}catch{}}var pe=Math.clz32?Math.clz32:Ee,oe=Math.log,Ft=Math.LN2;function Ee(e){return e>>>=0,e===0?32:31-(oe(e)/Ft|0)|0}var Ve=256,mn=262144,ia=4194304;function Yn(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function zn(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var c=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var w=o&134217727;return w!==0?(o=w&~f,o!==0?c=Yn(o):(x&=w,x!==0?c=Yn(x):a||(a=w&~e,a!==0&&(c=Yn(a))))):(w=o&~f,w!==0?c=Yn(w):x!==0?c=Yn(x):a||(a=o&~e,a!==0&&(c=Yn(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function aa(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Mr(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-pe(a),c=1<<o;n|=e[o],a&=~c}return n}function Gi(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Aa(){var e=ia;return ia<<=1,(ia&62914560)===0&&(ia=4194304),e}function ra(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function sa(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Vi(e,n,a,o,c,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var w=e.entanglements,F=e.expirationTimes,tt=e.hiddenUpdates;for(a=x&~a;0<a;){var ft=31-pe(a),xt=1<<ft;w[ft]=0,F[ft]=-1;var j=tt[ft];if(j!==null)for(tt[ft]=null,ft=0;ft<j.length;ft++){var ut=j[ft];ut!==null&&(ut.lane&=-536870913)}a&=~xt}o!==0&&Xi(e,o,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function Xi(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-pe(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function _n(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-pe(a),c=1<<o;c&n|e[o]&n&&(e[o]|=n),a&=~c}}function wa(e,n){var a=n&-n;return a=(a&42)!==0?1:ls(a),(a&(e.suspendedLanes|n))!==0?0:a}function ls(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ra(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ca(){var e=Gt.p;return e!==0?e:(e=window.event,e===void 0?32:vx(e.type))}function ki(e,n){var a=Gt.p;try{return Gt.p=e,n()}finally{Gt.p=a}}var bi=Math.random().toString(36).slice(2),En="__reactFiber$"+bi,In="__reactProps$"+bi,R="__reactContainer$"+bi,X="__reactEvents$"+bi,ct="__reactListeners$"+bi,at="__reactHandles$"+bi,rt="__reactResources$"+bi,Xt="__reactMarker$"+bi,ne="__reactLoad$"+bi;function Yt(e){delete e[En],delete e[In],delete e[ct],delete e[at]}function Ht(e){var n;if(n=e[En])return n;for(var a=e.parentNode;a;){if(n=a[R]||a[En]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=J_(e);e!==null;){if(a=e[En])return a;e=J_(e)}return n}e=a,a=e.parentNode}return null}function ue(e){if(e=e[En]||e[R]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function me(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function De(e){var n=e[rt];return n||(n=e[rt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function I(e){e[Xt]=!0}function St(e){e[ne]=void 0}var It=new Set,Lt={};function Nt(e,n){le(e,n),le(e+"Capture",n)}function le(e,n){for(Lt[e]=n,e=0;e<n.length;e++)It.add(n[e])}var bt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ze={},Se={};function xn(e){return nt.call(Se,e)?!0:nt.call(ze,e)?!1:bt.test(e)?Se[e]=!0:(ze[e]=!0,!1)}var ee=!1;function Te(){var e=ee;return ee=!1,e}function Sn(e,n,a){if(xn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Tn(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function ge(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function Le(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ke(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function $e(e){if(!e._valueTracker){var n=Xn(e)?"checked":"value";e._valueTracker=Ke(e,n,""+e[n])}}function Ln(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=Xn(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var oa=/[\n"\\]/g;function Zn(e){return e.replace(oa,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function br(e,n,a,o,c,f,x,w){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Le(n)):e.value!==""+Le(n)&&(e.value=""+Le(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?cl(e,Le(e.value)):cl(e,Le(n)):a!=null?cl(e,Le(a)):o!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+Le(w):e.removeAttribute("name")}function Qs(e,n,a,o,c,f,x,w){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){$e(e);return}a=a!=null?""+Le(a):"",n=n!=null?""+Le(n):a,w||n===e.value||(e.value=n),e.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=w?e.checked:!!o,e.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),$e(e)}function cl(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Da(e,n,a,o){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&o&&(e[a].defaultSelected=!0)}else{for(a=""+Le(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function wu(e,n,a){if(n!=null&&(n=""+Le(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Le(a):""}function Js(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(fe(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=Le(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),$e(e)}function Di(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Ru=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cu(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Ru.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function us(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",ee=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(Cu(e,c,o),ee=!0)}else for(var f in n)n.hasOwnProperty(f)&&Cu(e,f,n[f])}function js(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $s=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Du=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Er(e){return Du.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ci(){}var cs=null;function to(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var la=null,Ka=null;function uh(e){var n=ue(e);if(n&&(e=n.stateNode)){var a=e[In]||null;t:switch(e=n.stateNode,n.type){case"input":if(br(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Zn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var c=o[In]||null;if(!c)throw Error(r(90));br(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&Ln(o)}break t;case"textarea":wu(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Da(e,!!a.multiple,n,!1)}}}var tn=!1;function Rn(e,n,a){if(tn)return e(n,a);tn=!0;try{var o=e(n);return o}finally{if(tn=!1,(la!==null||Ka!==null)&&(Cc(),la&&(n=la,e=Ka,Ka=la=null,uh(n),e)))for(n=0;n<e.length;n++)uh(e[n])}}function Qe(e,n){var a=e.stateNode;if(a===null)return null;var o=a[In]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var On=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tr=!1;if(On)try{var Ar={};Object.defineProperty(Ar,"passive",{get:function(){Tr=!0}}),window.addEventListener("test",Ar,Ar),window.removeEventListener("test",Ar,Ar)}catch{Tr=!1}var ua=null,ca=null,Na=null;function C0(){if(Na)return Na;var e,n=ca,a=n.length,o,c="value"in ua?ua.value:ua.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(o=1;o<=x&&n[a-o]===c[f-o];o++);return Na=c.slice(e,1<o?1-o:void 0)}function Nu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Uu(){return!0}function D0(){return!1}function fi(e){function n(a,o,c,f,x){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(a=e[w],this[w]=a?a(f):f[w]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Uu:D0,this.isPropagationStopped=D0,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Uu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Uu)},persist:function(){},isPersistent:Uu}),n}var wr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lu=fi(wr),fl=y({},wr,{view:0,detail:0}),AM=fi(fl),ch,fh,hl,Ou=y({},fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==hl&&(hl&&e.type==="mousemove"?(ch=e.screenX-hl.screenX,fh=e.screenY-hl.screenY):fh=ch=0,hl=e),ch)},movementY:function(e){return"movementY"in e?e.movementY:fh}}),N0=fi(Ou),wM=y({},Ou,{dataTransfer:0}),RM=fi(wM),CM=y({},fl,{relatedTarget:0}),hh=fi(CM),DM=y({},wr,{animationName:0,elapsedTime:0,pseudoElement:0}),NM=fi(DM),UM=y({},wr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),LM=fi(UM),OM=y({},wr,{data:0}),U0=fi(OM),PM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},IM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function BM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=IM[e])?!!n[e]:!1}function dh(){return BM}var FM=y({},fl,{key:function(e){if(e.key){var n=PM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Nu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?zM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dh,charCode:function(e){return e.type==="keypress"?Nu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Nu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),HM=fi(FM),GM=y({},Ou,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),L0=fi(GM),VM=y({},wr,{submitter:0}),XM=fi(VM),kM=y({},fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dh}),WM=fi(kM),qM=y({},wr,{propertyName:0,elapsedTime:0,pseudoElement:0}),YM=fi(qM),ZM=y({},Ou,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),KM=fi(ZM),QM=y({},wr,{newState:0,oldState:0,source:0}),JM=fi(QM),jM=[9,13,27,32],ph=On&&"CompositionEvent"in window,dl=null;On&&"documentMode"in document&&(dl=document.documentMode);var $M=On&&"TextEvent"in window&&!dl,O0=On&&(!ph||dl&&8<dl&&11>=dl),P0=" ",z0=!1;function I0(e,n){switch(e){case"keyup":return jM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function B0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var eo=!1;function t1(e,n){switch(e){case"compositionend":return B0(n);case"keypress":return n.which!==32?null:(z0=!0,P0);case"textInput":return e=n.data,e===P0&&z0?null:e;default:return null}}function e1(e,n){if(eo)return e==="compositionend"||!ph&&I0(e,n)?(e=C0(),Na=ca=ua=null,eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return O0&&n.locale!=="ko"?null:n.data;default:return null}}var n1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function F0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!n1[e.type]:n==="textarea"}function H0(e,n,a,o){la?Ka?Ka.push(o):Ka=[o]:la=o,n=Pc(n,"onChange"),0<n.length&&(a=new Lu("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var pl=null,ml=null;function i1(e){w_(e,0)}function Pu(e){var n=me(e);if(Ln(n))return e}function G0(e,n){if(e==="change")return n}var V0=!1;if(On){var mh;if(On){var gh="oninput"in document;if(!gh){var X0=document.createElement("div");X0.setAttribute("oninput","return;"),gh=typeof X0.oninput=="function"}mh=gh}else mh=!1;V0=mh&&(!document.documentMode||9<document.documentMode)}function k0(){pl&&(pl.detachEvent("onpropertychange",W0),ml=pl=null)}function W0(e){if(e.propertyName==="value"&&Pu(ml)){var n=[];H0(n,ml,e,to(e)),Rn(i1,n)}}function a1(e,n,a){e==="focusin"?(k0(),pl=n,ml=a,pl.attachEvent("onpropertychange",W0)):e==="focusout"&&k0()}function r1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Pu(ml)}function s1(e,n){if(e==="click")return Pu(n)}function o1(e,n){if(e==="input"||e==="change")return Pu(n)}function l1(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ni=typeof Object.is=="function"?Object.is:l1;function gl(e,n){if(Ni(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!nt.call(n,c)||!Ni(e[c],n[c]))return!1}return!0}function vh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function q0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Y0(e,n){var a=q0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=q0(a)}}function Z0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Z0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function K0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=vh(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=vh(e.document)}return n}function _h(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var u1=On&&"documentMode"in document&&11>=document.documentMode,no=null,xh=null,vl=null,Sh=!1;function Q0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Sh||no==null||no!==vh(o)||(o=no,"selectionStart"in o&&_h(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),vl&&gl(vl,o)||(vl=o,o=Pc(xh,"onSelect"),0<o.length&&(n=new Lu("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=no)))}function fs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var io={animationend:fs("Animation","AnimationEnd"),animationiteration:fs("Animation","AnimationIteration"),animationstart:fs("Animation","AnimationStart"),transitionrun:fs("Transition","TransitionRun"),transitionstart:fs("Transition","TransitionStart"),transitioncancel:fs("Transition","TransitionCancel"),transitionend:fs("Transition","TransitionEnd")},yh={},J0={};On&&(J0=document.createElement("div").style,"AnimationEvent"in window||(delete io.animationend.animation,delete io.animationiteration.animation,delete io.animationstart.animation),"TransitionEvent"in window||delete io.transitionend.transition);function hs(e){if(yh[e])return yh[e];if(!io[e])return e;var n=io[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in J0)return yh[e]=n[a];return e}var j0=hs("animationend"),$0=hs("animationiteration"),tg=hs("animationstart"),c1=hs("transitionrun"),f1=hs("transitionstart"),h1=hs("transitioncancel"),eg=hs("transitionend"),ng=new Map,Mh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Mh.push("scrollEnd");function fa(e,n){ng.set(e,n),Nt(n,[e])}var d1=0;function Qa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ma.identifierPrefix;var a=d1++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function ig(e){if(e==null||typeof e=="string")return e;var n=null,a=Eo;if(a!==null)for(var o=0;o<a.length;o++){var c=e[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function Ja(e,n){return e=ig(e),n=ig(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var zu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Wi=[],ao=0,bh=0;function Iu(){for(var e=ao,n=bh=ao=0;n<e;){var a=Wi[n];Wi[n++]=null;var o=Wi[n];Wi[n++]=null;var c=Wi[n];Wi[n++]=null;var f=Wi[n];if(Wi[n++]=null,o!==null&&c!==null){var x=o.pending;x===null?c.next=c:(c.next=x.next,x.next=c),o.pending=c}f!==0&&ag(a,c,f)}}function Bu(e,n,a,o){Wi[ao++]=e,Wi[ao++]=n,Wi[ao++]=a,Wi[ao++]=o,bh|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Eh(e,n,a,o){return Bu(e,n,a,o),Fu(e)}function ds(e,n){return Bu(e,null,null,n),Fu(e)}function ag(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-pe(a),e=f.hiddenUpdates,o=e[c],o===null?e[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function Fu(e){if(50<Fl)throw Fl=0,Rc=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ro={};function p1(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ei(e,n,a,o){return new p1(e,n,a,o)}function Th(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ja(e,n){var a=e.alternate;return a===null?(a=Ei(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function rg(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Hu(e,n,a,o,c,f){var x=0;if(o=e,typeof o=="function")Th(o)&&(x=1);else if(typeof o=="string")x=Vb(e,a,de.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case Ut:return e=Ei(31,a,n,c),e.elementType=Ut,e.lanes=f,e;case Z:return ps(a.children,c,f,n);case Q:x=8,c|=24;break;case k:return e=Ei(12,a,n,c|2),e.elementType=k,e.lanes=f,e;case W:return e=Ei(13,a,n,c),e.elementType=W,e.lanes=f,e;case lt:return e=Ei(19,a,n,c),e.elementType=lt,e.lanes=f,e;case kt:case L:return e=c|32,e=Ei(30,a,n,e),e.elementType=L,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case it:x=10;break t;case J:x=9;break t;case K:x=11;break t;case ot:x=14;break t;case ht:x=16,o=null;break t}x=29,a=Error(r(130,e===null?"null":typeof e,"")),o=null}return n=Ei(x,a,n,c),n.elementType=e,n.type=o,n.lanes=f,n}function ps(e,n,a,o){return e=Ei(7,e,o,n),e.lanes=a,e}function Ah(e,n,a){return e=Ei(6,e,null,n),e.lanes=a,e}function sg(e){var n=Ei(18,null,null,0);return n.stateNode=e,n}function wh(e,n,a){return n=Ei(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var og=new WeakMap;function qi(e,n){if(typeof e=="object"&&e!==null){var a=og.get(e);return a!==void 0?a:(n={value:e,source:n,stack:T(n)},og.set(e,n),n)}return{value:e,source:n,stack:T(n)}}var so=[],oo=0,Gu=null,_l=0,Yi=[],Zi=0,Rr=null,Ua=1,La="";function $a(e,n){so[oo++]=_l,so[oo++]=Gu,Gu=e,_l=n}function lg(e,n,a){Yi[Zi++]=Ua,Yi[Zi++]=La,Yi[Zi++]=Rr,Rr=e;var o=Ua;e=La;var c=32-pe(o)-1;o&=~(1<<c),a+=1;var f=32-pe(n)+c;if(30<f){var x=c-c%5;f=(o&(1<<x)-1).toString(32),o>>=x,c-=x,Ua=1<<32-pe(n)+c|a<<c|o,La=f+e}else Ua=1<<f|a<<c|o,La=e}function Vu(e){e.return!==null&&($a(e,1),lg(e,1,0))}function Rh(e){for(;e===Gu;)Gu=so[--oo],so[oo]=null,_l=so[--oo],so[oo]=null;for(;e===Rr;)Rr=Yi[--Zi],Yi[Zi]=null,La=Yi[--Zi],Yi[Zi]=null,Ua=Yi[--Zi],Yi[Zi]=null}function ug(e,n){Yi[Zi++]=Ua,Yi[Zi++]=La,Yi[Zi++]=Rr,Ua=n.id,La=n.overflow,Rr=e}var Kn=null,gn=null,He=!1,Cr=null,Ki=!1,Ch=Error(r(519));function Dr(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xl(qi(n,e)),Ch}function cg(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[En]=e,n[In]=o,a){case"dialog":ke("cancel",n),ke("close",n);break;case"iframe":case"object":case"embed":ke("load",n);break;case"video":case"audio":for(a=0;a<Gl.length;a++)ke(Gl[a],n);break;case"source":ke("error",n);break;case"img":case"image":case"link":ke("error",n),ke("load",n);break;case"details":ke("toggle",n);break;case"input":ke("invalid",n),Qs(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ke("invalid",n);break;case"textarea":ke("invalid",n),Js(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||N_(n.textContent,a)?(o.popover!=null&&(ke("beforetoggle",n),ke("toggle",n)),o.onScroll!=null&&ke("scroll",n),o.onScrollEnd!=null&&ke("scrollend",n),o.onClick!=null&&(n.onclick=ci),n=!0):n=!1,n||Dr(e,!0)}function Xu(e){for(Kn=e.return;Kn;)switch(Kn.tag){case 5:case 31:case 13:Ki=!1;return;case 27:case 3:Ki=!0;return;default:Kn=Kn.return}}function lo(e){if(e!==Kn)return!1;if(!He)return Xu(e),He=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||rp(e.type,e.memoizedProps)),a=!a),a&&gn&&Dr(e),Xu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));gn=Q_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));gn=Q_(e)}else n===27?(n=gn,qr(e.type)?(e=pp,pp=null,gn=e):gn=n):gn=Kn?Ji(e.stateNode.nextSibling):null;return!0}function ms(){gn=Kn=null,He=!1}function Dh(){var e=Cr;return e!==null&&(wi===null?wi=e:wi.push.apply(wi,e),Cr=null),e}function xl(e){Cr===null?Cr=[e]:Cr.push(e)}var Nh=Dt(null),gs=null,tr=null;function Nr(e,n,a){Rt(Nh,n._currentValue),n._currentValue=a}function er(e){e._currentValue=Nh.current,Zt(Nh)}function ku(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Uh(e,n,a,o){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var w=f;f=c;for(var F=0;F<n.length;F++)if(w.context===n[F]){f.lanes|=a,w=f.alternate,w!==null&&(w.lanes|=a),ku(f.return,a,e),o||(x=null);break t}f=w.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(r(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),ku(x,a,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),ku(c.return,a,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function vs(e,n,a,o){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var w=c.type;Ni(c.pendingProps.value,x.value)||(e!==null?e.push(w):e=[w])}}else if(c===Ue.current){if(x=c.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Oo):e=[Oo])}c=c.return}return e!==null&&Uh(n,e,a,o),n.flags|=262144,e!==null}function Wu(e){for(e=e.firstContext;e!==null;){if(!Ni(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _s(e){gs=e,tr=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function $n(e){return fg(gs,e)}function qu(e,n){return gs===null&&_s(e),fg(e,n)}function fg(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},tr===null){if(e===null)throw Error(r(308));tr=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else tr=tr.next=n;return a}var m1=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},g1=s.unstable_scheduleCallback,v1=s.unstable_NormalPriority,Bn={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Lh(){return{controller:new m1,data:new Map,refCount:0}}function Sl(e){e.refCount--,e.refCount===0&&g1(v1,function(){e.controller.abort()})}function hg(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var yl=null;function _1(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Ml=null,Oh=0,xs=0,uo=null;function x1(e,n){if(Ml===null){var a=Ml=[];Oh=0,xs=Qd(),uo={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Oh++,n.then(dg,dg),n}function dg(){if(--Oh===0&&(yl=null,Ml!==null)){uo!==null&&(uo.status="fulfilled");var e=Ml;Ml=null,xs=0,uo=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function S1(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var pg=Tt.S;Tt.S=function(e,n){if(s_=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&x1(e,n),yl!==null)for(var a=Ro;a!==null;)hg(a,yl),a=a.next;if(a=e.types,a!==null){for(var o=Ro;o!==null;)hg(o,a),o=o.next;if(xs!==0){o=yl,o===null&&(o=yl=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}pg!==null&&pg(e,n)};var Ss=Dt(null);function Ph(){var e=Ss.current;return e!==null?e:dn.pooledCache}function Yu(e,n){n===null?Rt(Ss,Ss.current):Rt(Ss,n.pool)}function mg(){var e=Ph();return e===null?null:{parent:Bn._currentValue,pool:e}}var co=Error(r(460)),zh=Error(r(474)),Zu=Error(r(542)),Ku={then:function(){}};function gg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function vg(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(ci,ci),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,xg(e),e===void 0&&!("reason"in n)?Error(r(600)):e;default:if(typeof n.status=="string")n.then(ci,ci);else{if(e=dn,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,xg(e),e}throw Ms=n,co}}function ys(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ms=a,co):a}}var Ms=null;function _g(){if(Ms===null)throw Error(r(459));var e=Ms;return Ms=null,e}function xg(e){if(e===co||e===Zu)throw Error(r(483))}var fo=null,bl=0;function Qu(e){var n=bl;return bl+=1,fo===null&&(fo=[]),vg(fo,e,n)}function Ur(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Ju(e,n){throw n.$$typeof===D?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Sg(e){function n($,Y){if(e){var st=$.deletions;st===null?($.deletions=[Y],$.flags|=16):st.push(Y)}}function a($,Y){if(!e)return null;for(;Y!==null;)n($,Y),Y=Y.sibling;return null}function o($){for(var Y=new Map;$!==null;)$.key===null?Y.set($.index,$):Y.set($.key,$),$=$.sibling;return Y}function c($,Y){return $=ja($,Y),$.index=0,$.sibling=null,$}function f($,Y,st){return $.index=st,e?(st=$.alternate,st!==null?(st=st.index,st<Y?($.flags|=2,Y):st):($.flags|=134217730,Y)):($.flags|=1048576,Y)}function x($){return e&&$.alternate===null&&($.flags|=134217730),$}function w($,Y,st,_t){return Y===null||Y.tag!==6?(Y=Ah(st,$.mode,_t),Y.return=$,Y):(Y=c(Y,st),Y.return=$,Y)}function F($,Y,st,_t){var re=st.type;return re===Z?($=ft($,Y,st.props.children,_t,st.key),Ur($,st),$):Y!==null&&(Y.elementType===re||typeof re=="object"&&re!==null&&re.$$typeof===ht&&ys(re)===Y.type)?(Y=c(Y,st.props),Ur(Y,st),Y.return=$,Y):(Y=Hu(st.type,st.key,st.props,null,$.mode,_t),Ur(Y,st),Y.return=$,Y)}function tt($,Y,st,_t){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==st.containerInfo||Y.stateNode.implementation!==st.implementation?(Y=wh(st,$.mode,_t),Y.return=$,Y):(Y=c(Y,st.children||[]),Y.return=$,Y)}function ft($,Y,st,_t,re){return Y===null||Y.tag!==7?(Y=ps(st,$.mode,_t,re),Y.return=$,Y):(Y=c(Y,st),Y.return=$,Y)}function xt($,Y,st){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=Ah(""+Y,$.mode,st),Y.return=$,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case G:return st=Hu(Y.type,Y.key,Y.props,null,$.mode,st),Ur(st,Y),st.return=$,st;case B:return Y=wh(Y,$.mode,st),Y.return=$,Y;case ht:return Y=ys(Y),xt($,Y,st)}if(fe(Y)||At(Y))return Y=ps(Y,$.mode,st,null),Y.return=$,Y;if(typeof Y.then=="function")return xt($,Qu(Y),st);if(Y.$$typeof===it)return xt($,qu($,Y),st);Ju($,Y)}return null}function j($,Y,st,_t){var re=Y!==null?Y.key:null;if(typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint")return re!==null?null:w($,Y,""+st,_t);if(typeof st=="object"&&st!==null){switch(st.$$typeof){case G:return st.key===re?F($,Y,st,_t):null;case B:return st.key===re?tt($,Y,st,_t):null;case ht:return st=ys(st),j($,Y,st,_t)}if(fe(st)||At(st))return re!==null?null:ft($,Y,st,_t,null);if(typeof st.then=="function")return j($,Y,Qu(st),_t);if(st.$$typeof===it)return j($,Y,qu($,st),_t);Ju($,st)}return null}function ut($,Y,st,_t,re){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return $=$.get(st)||null,w(Y,$,""+_t,re);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case G:return $=$.get(_t.key===null?st:_t.key)||null,F(Y,$,_t,re);case B:return $=$.get(_t.key===null?st:_t.key)||null,tt(Y,$,_t,re);case ht:return _t=ys(_t),ut($,Y,st,_t,re)}if(fe(_t)||At(_t))return $=$.get(st)||null,ft(Y,$,_t,re,null);if(typeof _t.then=="function")return ut($,Y,st,Qu(_t),re);if(_t.$$typeof===it)return ut($,Y,st,qu(Y,_t),re);Ju(Y,_t)}return null}function jt($,Y,st,_t){for(var re=null,qe=null,ve=Y,Me=Y=0,Gn=null;ve!==null&&Me<st.length;Me++){ve.index>Me?(Gn=ve,ve=null):Gn=ve.sibling;var Je=j($,ve,st[Me],_t);if(Je===null){ve===null&&(ve=Gn);break}e&&ve&&Je.alternate===null&&n($,ve),Y=f(Je,Y,Me),qe===null?re=Je:qe.sibling=Je,qe=Je,ve=Gn}if(Me===st.length)return a($,ve),He&&$a($,Me),re;if(ve===null){for(;Me<st.length;Me++)ve=xt($,st[Me],_t),ve!==null&&(Y=f(ve,Y,Me),qe===null?re=ve:qe.sibling=ve,qe=ve);return He&&$a($,Me),re}for(ve=o(ve);Me<st.length;Me++)Gn=ut(ve,$,Me,st[Me],_t),Gn!==null&&(e&&(Je=Gn.alternate,Je!==null&&ve.delete(Je.key===null?Me:Je.key)),Y=f(Gn,Y,Me),qe===null?re=Gn:qe.sibling=Gn,qe=Gn);return e&&ve.forEach(function(Jr){return n($,Jr)}),He&&$a($,Me),re}function ce($,Y,st,_t){if(st==null)throw Error(r(151));for(var re=null,qe=null,ve=Y,Me=Y=0,Gn=null,Je=st.next();ve!==null&&!Je.done;Me++,Je=st.next()){ve.index>Me?(Gn=ve,ve=null):Gn=ve.sibling;var Jr=j($,ve,Je.value,_t);if(Jr===null){ve===null&&(ve=Gn);break}e&&ve&&Jr.alternate===null&&n($,ve),Y=f(Jr,Y,Me),qe===null?re=Jr:qe.sibling=Jr,qe=Jr,ve=Gn}if(Je.done)return a($,ve),He&&$a($,Me),re;if(ve===null){for(;!Je.done;Me++,Je=st.next())Je=xt($,Je.value,_t),Je!==null&&(Y=f(Je,Y,Me),qe===null?re=Je:qe.sibling=Je,qe=Je);return He&&$a($,Me),re}for(ve=o(ve);!Je.done;Me++,Je=st.next())Je=ut(ve,$,Me,Je.value,_t),Je!==null&&(e&&(Gn=Je.alternate,Gn!==null&&ve.delete(Gn.key===null?Me:Gn.key)),Y=f(Je,Y,Me),qe===null?re=Je:qe.sibling=Je,qe=Je);return e&&ve.forEach(function(tE){return n($,tE)}),He&&$a($,Me),re}function Pe($,Y,st,_t){if(typeof st=="object"&&st!==null&&st.type===Z&&st.key===null&&st.props.ref===void 0&&(st=st.props.children),typeof st=="object"&&st!==null){switch(st.$$typeof){case G:t:{for(var re=st.key;Y!==null;){if(Y.key===re){if(re=st.type,re===Z){if(Y.tag===7){a($,Y.sibling),_t=c(Y,st.props.children),Ur(_t,st),_t.return=$,$=_t;break t}}else if(Y.elementType===re||typeof re=="object"&&re!==null&&re.$$typeof===ht&&ys(re)===Y.type){a($,Y.sibling),_t=c(Y,st.props),Ur(_t,st),_t.return=$,$=_t;break t}a($,Y);break}else n($,Y);Y=Y.sibling}st.type===Z?(_t=ps(st.props.children,$.mode,_t,st.key),Ur(_t,st),_t.return=$,$=_t):(_t=Hu(st.type,st.key,st.props,null,$.mode,_t),Ur(_t,st),_t.return=$,$=_t)}return x($);case B:t:{for(re=st.key;Y!==null;){if(Y.key===re)if(Y.tag===4&&Y.stateNode.containerInfo===st.containerInfo&&Y.stateNode.implementation===st.implementation){a($,Y.sibling),_t=c(Y,st.children||[]),_t.return=$,$=_t;break t}else{a($,Y);break}else n($,Y);Y=Y.sibling}_t=wh(st,$.mode,_t),_t.return=$,$=_t}return x($);case ht:return st=ys(st),Pe($,Y,st,_t)}if(fe(st))return jt($,Y,st,_t);if(At(st)){if(re=At(st),typeof re!="function")throw Error(r(150));return st=re.call(st),ce($,Y,st,_t)}if(typeof st.then=="function")return Pe($,Y,Qu(st),_t);if(st.$$typeof===it)return Pe($,Y,qu($,st),_t);Ju($,st)}return typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint"?(st=""+st,Y!==null&&Y.tag===6?(a($,Y.sibling),_t=c(Y,st),_t.return=$,$=_t):(a($,Y),_t=Ah(st,$.mode,_t),_t.return=$,$=_t),x($)):a($,Y)}return function($,Y,st,_t){try{bl=0;var re=Pe($,Y,st,_t);return fo=null,re}catch(ve){if(ve===co||ve===Zu)throw ve;var qe=Ei(29,ve,null,$.mode);return qe.lanes=_t,qe.return=$,qe}}}var bs=Sg(!0),yg=Sg(!1),Lr=!1;function Ih(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Bh(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Or(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Pr(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(rn&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=Fu(e),ag(e,null,a),n}return Bu(e,o,n,a),Fu(e)}function El(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,_n(e,a)}}function Fh(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Hh=!1;function Tl(){if(Hh){var e=uo;if(e!==null)throw e}}function Al(e,n,a,o){Hh=!1;var c=e.updateQueue;Lr=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,w=c.shared.pending;if(w!==null){c.shared.pending=null;var F=w,tt=F.next;F.next=null,x===null?f=tt:x.next=tt,x=F;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,w=ft.lastBaseUpdate,w!==x&&(w===null?ft.firstBaseUpdate=tt:w.next=tt,ft.lastBaseUpdate=F))}if(f!==null){var xt=c.baseState;x=0,ft=tt=F=null,w=f;do{var j=w.lane&-536870913,ut=j!==w.lane;if(ut?(We&j)===j:(o&j)===j){j!==0&&j===xs&&(Hh=!0),ft!==null&&(ft=ft.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});t:{var jt=e,ce=w;j=n;var Pe=a;switch(ce.tag){case 1:if(jt=ce.payload,typeof jt=="function"){xt=jt.call(Pe,xt,j);break t}xt=jt;break t;case 3:jt.flags=jt.flags&-65537|128;case 0:if(jt=ce.payload,j=typeof jt=="function"?jt.call(Pe,xt,j):jt,j==null)break t;xt=y({},xt,j);break t;case 2:Lr=!0}}j=w.callback,j!==null&&(e.flags|=64,ut&&(e.flags|=8192),ut=c.callbacks,ut===null?c.callbacks=[j]:ut.push(j))}else ut={lane:j,tag:w.tag,payload:w.payload,callback:w.callback,next:null},ft===null?(tt=ft=ut,F=xt):ft=ft.next=ut,x|=j;if(w=w.next,w===null){if(w=c.shared.pending,w===null)break;ut=w,w=ut.next,ut.next=null,c.lastBaseUpdate=ut,c.shared.pending=null}}while(!0);ft===null&&(F=xt),c.baseState=F,c.firstBaseUpdate=tt,c.lastBaseUpdate=ft,f===null&&(c.shared.lanes=0),Vr|=x,e.lanes=x,e.memoizedState=xt}}function Mg(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function bg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Mg(a[e],n)}var zr=Dt(null),ju=Dt(0);function Eg(e,n){e=sr,Rt(ju,e),Rt(zr,n),sr=e|n.baseLanes}function Gh(){Rt(ju,sr),Rt(zr,zr.current)}function Vh(){sr=ju.current,Zt(zr),Zt(ju)}var ti=Dt(null),ri=null;function Ir(e){var n=e.alternate;Rt(ei,ei.current&1),Rt(ti,e),ri===null&&(n===null||zr.current!==null||n.memoizedState!==null)&&(ri=e)}function Xh(e){Rt(ei,ei.current),Rt(ti,e),ri===null&&(ri=e)}function Tg(e){e.tag===22?(Rt(ei,ei.current),Rt(ti,e),ri===null&&(ri=e)):Br()}function Br(){Rt(ei,ei.current),Rt(ti,ti.current)}function Ui(e){Zt(ti),ri===e&&(ri=null),Zt(ei)}var ei=Dt(0);function wl(e,n){Rt(ti,ti.current),Rt(ei,n)}function kh(e){Zt(ei),Zt(ti),ri===e&&(ri=null)}function $u(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||hp(a)||dp(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var nr=0,Oe=null,hn=null,Fn=null,tc=!1,ho=!1,Es=!1,ec=0,Rl=0,po=null,y1=0;function Cn(){throw Error(r(321))}function Wh(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Ni(e[a],n[a]))return!1;return!0}function qh(e,n,a,o,c,f){return nr=f,Oe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=e===null||e.memoizedState===null?lv:uv,Es=!1,f=a(o,c),Es=!1,ho&&(f=wg(n,a,o,c)),Ag(e),f}function Ag(e){Tt.H=lc;var n=hn!==null&&hn.next!==null;if(nr=0,Fn=hn=Oe=null,tc=!1,Rl=0,po=null,n)throw Error(r(300));e===null||Hn||(e=e.dependencies,e!==null&&Wu(e)&&(Hn=!0))}function wg(e,n,a,o){Oe=e;var c=0;do{if(ho&&(po=null),Rl=0,ho=!1,25<=c)throw Error(r(301));if(c+=1,Fn=hn=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Tt.H=C1,f=n(a,o)}while(ho);return f}function M1(){var e=Tt.H,n=e.useState()[0];return n=typeof n.then=="function"?Cl(n):n,e=e.useState()[0],(hn!==null?hn.memoizedState:null)!==e&&(Oe.flags|=1024),n}function Yh(){var e=ec!==0;return ec=0,e}function Zh(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Kh(e){if(tc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}tc=!1}nr=0,Fn=hn=Oe=null,ho=!1,Rl=ec=0,po=null}function hi(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fn===null?Oe.memoizedState=Fn=e:Fn=Fn.next=e,Fn}function Pn(){if(hn===null){var e=Oe.alternate;e=e!==null?e.memoizedState:null}else e=hn.next;var n=Fn===null?Oe.memoizedState:Fn.next;if(n!==null)Fn=n,hn=e;else{if(e===null)throw Oe.alternate===null?Error(r(467)):Error(r(310));hn=e,e={memoizedState:hn.memoizedState,baseState:hn.baseState,baseQueue:hn.baseQueue,queue:hn.queue,next:null},Fn===null?Oe.memoizedState=Fn=e:Fn=Fn.next=e}return Fn}function nc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Cl(e){var n=Rl;return Rl+=1,po===null&&(po=[]),e=vg(po,e,n),n=Oe,(Fn===null?n.memoizedState:Fn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?lv:uv),e}function ic(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Cl(e);if(e.$$typeof===et)return;if(e.$$typeof===it)return $n(e)}throw Error(r(438,String(e)))}function Qh(e){var n=null,a=Oe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Oe.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=nc(),Oe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=_e;return n.index++,a}function ir(e,n){return typeof n=="function"?n(e):n}function ac(e){var n=Pn();return Jh(n,hn,e)}function Jh(e,n,a){var o=e.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var c=e.baseQueue,f=o.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,o.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var w=x=null,F=null,tt=n,ft=!1;do{var xt=tt.lane&-536870913;if(xt!==tt.lane?(We&xt)===xt:(nr&xt)===xt){var j=tt.revertLane;if(j===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),xt===xs&&(ft=!0);else if((nr&j)===j){tt=tt.next,j===xs&&(ft=!0);continue}else xt={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},F===null?(w=F=xt,x=f):F=F.next=xt,Oe.lanes|=j,Vr|=j;xt=tt.action,Es&&a(f,xt),f=tt.hasEagerState?tt.eagerState:a(f,xt)}else j={lane:xt,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},F===null?(w=F=j,x=f):F=F.next=j,Oe.lanes|=xt,Vr|=xt;tt=tt.next}while(tt!==null&&tt!==n);if(F===null?x=f:F.next=w,!Ni(f,e.memoizedState)&&(Hn=!0,ft&&(a=uo,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=F,o.lastRenderedState=f}return c===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function jh(e){var n=Pn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=e(f,x.action),x=x.next;while(x!==c);Ni(f,n.memoizedState)||(Hn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Rg(e,n,a){var o=Oe,c=Pn(),f=He;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!Ni((hn||c).memoizedState,a);if(x&&(c.memoizedState=a,Hn=!0),c=c.queue,ed(Ng.bind(null,o,c,e),[e]),e=c.getSnapshot!==n||x||Fn!==null&&(Fn.memoizedState.tag&1)!==0,mo(e?9:8,{destroy:void 0},Dg.bind(null,o,c,a,n),null),e){if(o.flags|=2048,dn===null)throw Error(r(349));f||(nr&127)!==0||Cg(o,n,a)}return a}function Cg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Oe.updateQueue,n===null?(n=nc(),Oe.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Dg(e,n,a,o){n.value=a,n.getSnapshot=o,Ug(n)&&Lg(e)}function Ng(e,n,a){return a(function(){Ug(n)&&Lg(e)})}function Ug(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Ni(e,a)}catch{return!0}}function Lg(e){var n=ds(e,2);n!==null&&Ri(n,e,2)}function $h(e){var n=hi();if(typeof e=="function"){var a=e;if(e=a(),Es){Mt(!0);try{a()}finally{Mt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:e},n}function Og(e,n,a,o){return e.baseState=a,Jh(e,hn,typeof o=="function"?o:ir)}function b1(e,n,a,o,c){if(oc(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Tt.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Pg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Pg(e,n){var a=n.action,o=n.payload,c=e.state;if(n.isTransition){var f=Tt.T,x={};x.types=f!==null?f.types:null,Tt.T=x;try{var w=a(c,o),F=Tt.S;F!==null&&F(x,w),zg(e,n,w)}catch(tt){td(e,n,tt)}finally{f!==null&&x.types!==null&&(f.types=x.types),Tt.T=f}}else try{f=a(c,o),zg(e,n,f)}catch(tt){td(e,n,tt)}}function zg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Ig(e,n,o)},function(o){return td(e,n,o)}):Ig(e,n,a)}function Ig(e,n,a){n.status="fulfilled",n.value=a,Bg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Pg(e,a)))}function td(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Bg(n),n=n.next;while(n!==o)}e.action=null}function Bg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Fg(e,n){return n}function Hg(e,n){if(He){var a=dn.formState;if(a!==null){t:{var o=Oe;if(He){if(gn){e:{for(var c=gn,f=Ki;c.nodeType!==8;){if(!f){c=null;break e}if(c=Ji(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){gn=Ji(c.nextSibling),o=c.data==="F!";break t}}Dr(o)}o=!1}o&&(n=a[0])}}return a=hi(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fg,lastRenderedState:n},a.queue=o,a=rv.bind(null,Oe,o),o.dispatch=a,o=$h(!1),f=sd.bind(null,Oe,!1,o.queue),o=hi(),c={state:n,dispatch:null,action:e,pending:null},o.queue=c,a=b1.bind(null,Oe,c,f,a),c.dispatch=a,o.memoizedState=e,[n,a,!1]}function Gg(e){var n=Pn();return Vg(n,hn,e)}function Vg(e,n,a){if(n=Jh(e,n,Fg)[0],e=ac(ir)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Cl(n)}catch(x){throw x===co?Zu:x}else o=n;n=Pn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(Oe.flags|=2048,mo(9,{destroy:void 0},E1.bind(null,c,a),null)),[o,f,e]}function E1(e,n){e.action=n}function Xg(e){var n=Pn(),a=hn;if(a!==null)return Vg(n,a,e);Pn(),n=n.memoizedState,a=Pn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function mo(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=Oe.updateQueue,n===null&&(n=nc(),Oe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function kg(){return Pn().memoizedState}function rc(e,n,a,o){var c=hi();Oe.flags|=e,c.memoizedState=mo(1|n,{destroy:void 0},a,o===void 0?null:o)}function sc(e,n,a,o){var c=Pn();o=o===void 0?null:o;var f=c.memoizedState.inst;hn!==null&&o!==null&&Wh(o,hn.memoizedState.deps)?c.memoizedState=mo(n,f,a,o):(Oe.flags|=e,c.memoizedState=mo(1|n,f,a,o))}function Wg(e,n){rc(8390656,8,e,n)}function ed(e,n){sc(2048,8,e,n)}function T1(e){Oe.flags|=4;var n=Oe.updateQueue;if(n===null)n=nc(),Oe.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function qg(e){var n=Pn().memoizedState;return T1({ref:n,nextImpl:e}),function(){if((rn&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Yg(e,n){return sc(4,2,e,n)}function Zg(e,n){return sc(4,4,e,n)}function Kg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Qg(e,n,a){a=a!=null?a.concat([e]):null,sc(4,4,Kg.bind(null,n,e),a)}function nd(){}function Jg(e,n){var a=Pn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Wh(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function jg(e,n){var a=Pn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Wh(n,o[1]))return o[0];if(o=e(),Es){Mt(!0);try{e()}finally{Mt(!1)}}return a.memoizedState=[o,n],o}function id(e,n,a){return a===void 0||(nr&1073741824)!==0&&(We&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=l_(),Oe.lanes|=e,Vr|=e,a)}function $g(e,n,a,o){return Ni(a,n)?a:zr.current!==null?(e=id(e,a,o),Ni(e,n)||(Hn=!0),e):(nr&106)===0||(nr&1073741824)!==0&&(We&261930)===0?(Hn=!0,e.memoizedState=a):(e=l_(),Oe.lanes|=e,Vr|=e,n)}function tv(e,n,a,o,c){var f=Gt.p;Gt.p=f!==0&&8>f?f:8;var x=Tt.T,w={};w.types=x!==null?x.types:null,Tt.T=w,sd(e,!1,n,a);try{var F=c(),tt=Tt.S;if(tt!==null&&tt(w,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ft=S1(F,o);Dl(e,n,ft,zi(e))}else Dl(e,n,o,zi(e))}catch(xt){Dl(e,n,{then:function(){},status:"rejected",reason:xt},zi())}finally{Gt.p=f,x!==null&&w.types!==null&&(x.types=w.types),Tt.T=x}}function A1(){}function ad(e,n,a,o){if(e.tag!==5)throw Error(r(476));var c=ev(e).queue;tv(e,c,n,Ae,a===null?A1:function(){return nv(e),a(o)})}function ev(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Ae,baseState:Ae,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:Ae},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function nv(e){var n=ev(e);n.next===null&&(n=e.alternate.memoizedState),Dl(e,n.next.queue,{},zi())}function rd(){return $n(Oo)}function iv(){return Pn().memoizedState}function av(){return Pn().memoizedState}function w1(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=zi();e=Or(a);var o=Pr(n,e,a);o!==null&&(Ri(o,n,a),El(o,n,a)),n={cache:Lh()},e.payload=n;return}n=n.return}}function R1(e,n,a){var o=zi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},oc(e)?sv(n,a):(a=Eh(e,n,a,o),a!==null&&(Ri(a,e,o),ov(a,n,o)))}function rv(e,n,a){var o=zi();Dl(e,n,a,o)}function Dl(e,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(oc(e))sv(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,w=f(x,a);if(c.hasEagerState=!0,c.eagerState=w,Ni(w,x))return Bu(e,n,c,0),dn===null&&Iu(),!1}catch{}if(a=Eh(e,n,c,o),a!==null)return Ri(a,e,o),ov(a,n,o),!0}return!1}function sd(e,n,a,o){if(o={lane:2,revertLane:Qd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},oc(e)){if(n)throw Error(r(479))}else n=Eh(e,a,o,2),n!==null&&Ri(n,e,2)}function oc(e){var n=e.alternate;return e===Oe||n!==null&&n===Oe}function sv(e,n){ho=tc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function ov(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,_n(e,a)}}var lc={readContext:$n,use:ic,useCallback:Cn,useContext:Cn,useEffect:Cn,useImperativeHandle:Cn,useLayoutEffect:Cn,useInsertionEffect:Cn,useMemo:Cn,useReducer:Cn,useRef:Cn,useState:Cn,useDebugValue:Cn,useDeferredValue:Cn,useTransition:Cn,useSyncExternalStore:Cn,useId:Cn,useHostTransitionStatus:Cn,useFormState:Cn,useActionState:Cn,useOptimistic:Cn,useMemoCache:Cn,useCacheRefresh:Cn,useEffectEvent:Cn},lv={readContext:$n,use:ic,useCallback:function(e,n){return hi().memoizedState=[e,n===void 0?null:n],e},useContext:$n,useEffect:Wg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,rc(4194308,4,Kg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return rc(4194308,4,e,n)},useInsertionEffect:function(e,n){rc(4,2,e,n)},useMemo:function(e,n){var a=hi();n=n===void 0?null:n;var o=e();if(Es){Mt(!0);try{e()}finally{Mt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=hi();if(a!==void 0){var c=a(n);if(Es){Mt(!0);try{a(n)}finally{Mt(!1)}}}else c=n;return o.memoizedState=o.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},o.queue=e,e=e.dispatch=R1.bind(null,Oe,e),[o.memoizedState,e]},useRef:function(e){var n=hi();return e={current:e},n.memoizedState=e},useState:function(e){e=$h(e);var n=e.queue,a=rv.bind(null,Oe,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:nd,useDeferredValue:function(e,n){var a=hi();return id(a,e,n)},useTransition:function(){var e=$h(!1);return e=tv.bind(null,Oe,e.queue,!0,!1),hi().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=Oe,c=hi();if(He){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),dn===null)throw Error(r(349));(We&127)!==0||Cg(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Wg(Ng.bind(null,o,f,e),[e]),o.flags|=2048,mo(9,{destroy:void 0},Dg.bind(null,o,f,a,n),null),a},useId:function(){var e=hi(),n=dn.identifierPrefix;if(He){var a=La,o=Ua;a=(o&~(1<<32-pe(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ec++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=y1++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:rd,useFormState:Hg,useActionState:Hg,useOptimistic:function(e){var n=hi();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sd.bind(null,Oe,!0,a),a.dispatch=n,[e,n]},useMemoCache:Qh,useCacheRefresh:function(){return hi().memoizedState=w1.bind(null,Oe)},useEffectEvent:function(e){var n=hi(),a={impl:e};return n.memoizedState=a,function(){if((rn&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},uv={readContext:$n,use:ic,useCallback:Jg,useContext:$n,useEffect:ed,useImperativeHandle:Qg,useInsertionEffect:Yg,useLayoutEffect:Zg,useMemo:jg,useReducer:ac,useRef:kg,useState:function(){return ac(ir)},useDebugValue:nd,useDeferredValue:function(e,n){var a=Pn();return $g(a,hn.memoizedState,e,n)},useTransition:function(){var e=ac(ir)[0],n=Pn().memoizedState;return[typeof e=="boolean"?e:Cl(e),n]},useSyncExternalStore:Rg,useId:iv,useHostTransitionStatus:rd,useFormState:Gg,useActionState:Gg,useOptimistic:function(e,n){var a=Pn();return Og(a,hn,e,n)},useMemoCache:Qh,useCacheRefresh:av,useEffectEvent:qg},C1={readContext:$n,use:ic,useCallback:Jg,useContext:$n,useEffect:ed,useImperativeHandle:Qg,useInsertionEffect:Yg,useLayoutEffect:Zg,useMemo:jg,useReducer:jh,useRef:kg,useState:function(){return jh(ir)},useDebugValue:nd,useDeferredValue:function(e,n){var a=Pn();return hn===null?id(a,e,n):$g(a,hn.memoizedState,e,n)},useTransition:function(){var e=jh(ir)[0],n=Pn().memoizedState;return[typeof e=="boolean"?e:Cl(e),n]},useSyncExternalStore:Rg,useId:iv,useHostTransitionStatus:rd,useFormState:Xg,useActionState:Xg,useOptimistic:function(e,n){var a=Pn();return hn!==null?Og(a,hn,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Qh,useCacheRefresh:av,useEffectEvent:qg};function od(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ld={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=zi(),c=Or(o);c.payload=n,a!=null&&(c.callback=a),n=Pr(e,c,o),n!==null&&(Ri(n,e,o),El(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=zi(),c=Or(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Pr(e,c,o),n!==null&&(Ri(n,e,o),El(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=zi(),o=Or(a);o.tag=2,n!=null&&(o.callback=n),n=Pr(e,o,a),n!==null&&(Ri(n,e,a),El(n,e,a))}};function cv(e,n,a,o,c,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!gl(a,o)||!gl(c,f):!0}function fv(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&ld.enqueueReplaceState(n,n.state,null)}function Ts(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function hv(e){zu(e)}function dv(e){console.error(e)}function pv(e){zu(e)}function uc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function mv(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function ud(e,n,a){return a=Or(a),a.tag=3,a.payload={element:null},a.callback=function(){uc(e,n)},a}function gv(e){return e=Or(e),e.tag=3,e}function vv(e,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;e.payload=function(){return c(f)},e.callback=function(){mv(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){mv(n,a,o),typeof c!="function"&&(Xr===null?Xr=new Set([this]):Xr.add(this));var w=o.stack;this.componentDidCatch(o.value,{componentStack:w!==null?w:""})})}function D1(e,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&vs(n,a,c,!0),a=ti.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ri===null?Dc():a.alternate===null&&Dn===0&&(Dn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===Ku?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Yd(e,o,c)),!1;case 22:return a.flags|=65536,o===Ku?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Yd(e,o,c)),!1}throw Error(r(435,a.tag))}return Yd(e,o,c),Dc(),!1}if(He)return n=ti.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==Ch&&(e=Error(r(422),{cause:o}),xl(qi(e,a)))):(o!==Ch&&(n=Error(r(423),{cause:o}),xl(qi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,o=qi(o,a),c=ud(e.stateNode,o,c),Fh(e,c),Dn!==4&&(Dn=2)),!1;var f=Error(r(520),{cause:o});if(f=qi(f,a),Bl===null?Bl=[f]:Bl.push(f),Dn!==4&&(Dn=2),n===null)return!0;o=qi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=ud(a.stateNode,o,e),Fh(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Xr===null||!Xr.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=gv(c),vv(c,e,a,o),Fh(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var cd=Error(r(461)),Hn=!1;function kn(e,n,a,o){n.child=e===null?yg(n,null,a,o):bs(n,e.child,a,o)}function _v(e,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var x={};for(var w in o)w!=="ref"&&(x[w]=o[w])}else x=o;return _s(n),o=qh(e,n,a,x,f,c),w=Yh(),e!==null&&!Hn?(Zh(e,n,c),ar(e,n,c)):(He&&w&&Vu(n),n.flags|=1,kn(e,n,o,c),n.child)}function xv(e,n,a,o,c){if(e===null){var f=a.type;return typeof f=="function"&&!Th(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Sv(e,n,f,o,c)):(e=Hu(a.type,null,o,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!_d(e,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:gl,a(x,o)&&e.ref===n.ref)return ar(e,n,c)}return n.flags|=1,e=ja(f,o),e.ref=n.ref,e.return=n,n.child=e}function Sv(e,n,a,o,c){if(e!==null){var f=e.memoizedProps;if(gl(f,o)&&e.ref===n.ref)if(Hn=!1,n.pendingProps=o=f,_d(e,c))(e.flags&131072)!==0&&(Hn=!0);else return n.lanes=e.lanes,ar(e,n,c)}return fd(e,n,a,o,c)}function yv(e,n,a,o){var c=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return Mv(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Yu(n,f!==null?f.cachePool:null),f!==null?Eg(n,f):Gh(),Tg(n);else return o=n.lanes=536870912,Mv(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Yu(n,f.cachePool),Eg(n,f),Br(),n.memoizedState=null):(e!==null&&Yu(n,null),Gh(),Br());return kn(e,n,c,a),n.child}function Nl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Mv(e,n,a,o,c){var f=Ph();return f=f===null?null:{parent:Bn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Yu(n,null),Gh(),Tg(n),e!==null&&vs(e,n,o,!0),n.childLanes=c,null}function cc(e,n){return n=fc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function bv(e,n,a){return bs(n,e.child,null,a),e=cc(n,n.pendingProps),e.flags|=2,Ui(n),n.memoizedState=null,e}function N1(e,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(He){if(o.mode==="hidden")return e=cc(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Nl(null,e);if(Xh(n),(e=gn)?(e=K_(e,Ki),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Rr!==null?{id:Ua,overflow:La}:null,retryLane:536870912,hydrationErrors:null},a=sg(e),a.return=n,n.child=a,Kn=n,gn=null)):e=null,e===null)throw Dr(n);return n.lanes=536870912,null}return cc(n,o)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(Xh(n),c)if(n.flags&256)n.flags&=-257,n=bv(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(Hn||vs(e,n,a,!1),c=(a&e.childLanes)!==0,Hn||c){if(zr.current===null){if(o=dn,o!==null&&(x=wa(o,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,ds(e,x),Ri(o,e,x),cd;Dc()}n=bv(e,n,a)}else e=f.treeContext,gn=Ji(x.nextSibling),Kn=n,He=!0,Cr=null,Ki=!1,e!==null&&ug(n,e),n=cc(n,o),n.flags|=134221824;return n}return e=ja(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function go(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function fd(e,n,a,o,c){return _s(n),a=qh(e,n,a,o,void 0,c),o=Yh(),e!==null&&!Hn?(Zh(e,n,c),ar(e,n,c)):(He&&o&&Vu(n),n.flags|=1,kn(e,n,a,c),n.child)}function Ev(e,n,a,o,c,f){return _s(n),n.updateQueue=null,a=wg(n,o,a,c),Ag(e),o=Yh(),e!==null&&!Hn?(Zh(e,n,f),ar(e,n,f)):(He&&o&&Vu(n),n.flags|=1,kn(e,n,a,f),n.child)}function Tv(e,n,a,o,c){if(_s(n),n.stateNode===null){var f=ro,x=a.contextType;typeof x=="object"&&x!==null&&(f=$n(x)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ld,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Ih(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?$n(x):ro,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(od(n,a,x,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&ld.enqueueReplaceState(f,f.state,null),Al(n,o,f,c),Tl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var w=n.memoizedProps,F=Ts(a,w);f.props=F;var tt=f.context,ft=a.contextType;x=ro,typeof ft=="object"&&ft!==null&&(x=$n(ft));var xt=a.getDerivedStateFromProps;ft=typeof xt=="function"||typeof f.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,ft||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(w||tt!==x)&&fv(n,f,o,x),Lr=!1;var j=n.memoizedState;f.state=j,Al(n,o,f,c),Tl(),tt=n.memoizedState,w||j!==tt||Lr?(typeof xt=="function"&&(od(n,a,xt,o),tt=n.memoizedState),(F=Lr||cv(n,a,F,o,j,tt,x))?(ft||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=tt),f.props=o,f.state=tt,f.context=x,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Bh(e,n),x=n.memoizedProps,ft=Ts(a,x),f.props=ft,xt=n.pendingProps,j=f.context,tt=a.contextType,F=ro,typeof tt=="object"&&tt!==null&&(F=$n(tt)),w=a.getDerivedStateFromProps,(tt=typeof w=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==xt||j!==F)&&fv(n,f,o,F),Lr=!1,j=n.memoizedState,f.state=j,Al(n,o,f,c),Tl();var ut=n.memoizedState;x!==xt||j!==ut||Lr||e!==null&&e.dependencies!==null&&Wu(e.dependencies)?(typeof w=="function"&&(od(n,a,w,o),ut=n.memoizedState),(ft=Lr||cv(n,a,ft,o,j,ut,F)||e!==null&&e.dependencies!==null&&Wu(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ut,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ut,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&j===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&j===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ut),f.props=o,f.state=ut,f.context=F,o=ft):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&j===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&j===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,go(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=bs(n,e.child,null,c),n.child=bs(n,null,a,c)):kn(e,n,a,c),n.memoizedState=f.state,e=n.child):e=ar(e,n,c),e}function Av(e,n,a,o){return ms(),n.flags|=256,kn(e,n,a,o),n.child}var hd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dd(e){return{baseLanes:e,cachePool:mg()}}function pd(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Pi),e}function wv(e,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(ei.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(He){if(c?Ir(n):Br(),(e=gn)?(e=K_(e,Ki),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Rr!==null?{id:Ua,overflow:La}:null,retryLane:536870912,hydrationErrors:null},a=sg(e),a.return=n,n.child=a,Kn=n,gn=null)):e=null,e===null)throw Dr(n);return dp(e)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(Br(),c=n.mode,f=fc({mode:"hidden",children:f},c),o=ps(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=dd(a),o.childLanes=pd(e,x,a),n.memoizedState=hd,Nl(null,o)):(Ir(n),md(n,f))}var w=e.memoizedState;if(w!==null){var F=w.dehydrated;if(F!==null)return U1(e,n,f,x,o,F,w,a)}return c?(Br(),c=o.fallback,f=n.mode,w=e.child,F=w.sibling,o=ja(w,{mode:"hidden",children:o.children}),o.subtreeFlags=w.subtreeFlags&1206910976,F!==null?c=ja(F,c):(c=ps(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,Nl(null,o),o=n.child,c=e.child.memoizedState,c===null?c=dd(a):(f=c.cachePool,f!==null?(w=Bn._currentValue,f=f.parent!==w?{parent:w,pool:w}:f):f=mg(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=pd(e,x,a),n.memoizedState=hd,Nl(e.child,o)):(Ir(n),a=e.child,e=a.sibling,a=ja(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function md(e,n){return n=fc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function fc(e,n){return e=Ei(22,e,null,n),e.lanes=0,e}function hc(e,n,a){return bs(n,e.child,null,a),e=md(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function U1(e,n,a,o,c,f,x,w){if(a)return n.flags&256?(Ir(n),n.flags&=-257,hc(e,n,w)):n.memoizedState!==null?(Br(),n.child=e.child,n.flags|=128,null):(Br(),f=c.fallback,x=n.mode,c=fc({mode:"visible",children:c.children},x),f=ps(f,x,w,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,bs(n,e.child,null,w),c=n.child,c.memoizedState=dd(w),c.childLanes=pd(e,o,w),n.memoizedState=hd,Nl(null,c));if(Ir(n),dp(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var F=o.dgst;return o=F,o!==""&&(c=Error(r(419)),c.stack="",c.digest=o,xl({value:c,source:null,stack:null})),hc(e,n,w)}if(Hn||vs(e,n,w,!1),o=(w&e.childLanes)!==0,Hn||o){if(zr.current!==null)return hc(e,n,w);if(o=dn,o!==null&&(c=wa(o,w),c!==0&&c!==x.retryLane))throw x.retryLane=c,ds(e,c),Ri(o,e,c),cd;return hp(f)||Dc(),hc(e,n,w)}return hp(f)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,gn=Ji(f.nextSibling),Kn=n,He=!0,Cr=null,Ki=!1,e!==null&&ug(n,e),n=md(n,c.children),n.flags|=134221824,n)}function Rv(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),ku(e.return,n,a)}function Cv(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&$u(a)===null&&(n=e),e=e.sibling}return n}function dc(e,n,a,o,c,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function gd(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function vd(e,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var x=ei.current;if(n.flags&128)return wl(n,x),null;var w=(x&2)!==0;if(w?(x=x&1|2,n.flags|=128):x&=1,wl(n,x),c==="backwards"&&e!==null?(gd(e),kn(e,n,o,a),gd(e)):kn(e,n,o,a),o=He?_l:0,!w&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Rv(e,a,n);else if(e.tag===19)Rv(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=Cv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,gd(n)),dc(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&$u(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}dc(n,!0,a,null,f,o);break;case"together":dc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=Cv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),dc(n,!1,c,a,f,o)}return n.child}function Dv(e,n,a){var o=n.pendingProps;return Nr(n,n.type,o.value),kn(e,n,o.children,a),n.child}function ar(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Vr|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(vs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=ja(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ja(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function _d(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Wu(e)))}function L1(e,n,a){switch(n.tag){case 3:Fe(n,n.stateNode.containerInfo),Nr(n,Bn,e.memoizedState.cache),ms();break;case 27:case 5:pn(n);break;case 4:Fe(n,n.stateNode.containerInfo);break;case 10:Nr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Xh(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Ir(n),n.flags|=128,null;o=vs(e,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?wv(e,n,a):(Ir(n),e=ar(e,n,a),e!==null?e.sibling:null)}Ir(n);break;case 19:if(n.flags&128)return vd(e,n,a);if(c=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(vs(e,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return vd(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),wl(n,ei.current),o)break;return null;case 22:return n.lanes=0,yv(e,n,a,n.pendingProps);case 24:Nr(n,Bn,e.memoizedState.cache)}return ar(e,n,a)}function Nv(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Hn=!0;else{if(!_d(e,a)&&(n.flags&128)===0)return Hn=!1,L1(e,n,a);Hn=(e.flags&131072)!==0}else Hn=!1,He&&(n.flags&1048576)!==0&&lg(n,_l,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=ys(n.elementType),n.type=e,typeof e=="function")Th(e)?(o=Ts(e,o),n.tag=1,n=Tv(null,n,e,o,a)):(n.tag=0,n=fd(null,n,e,o,a));else{if(e!=null){var c=e.$$typeof;if(c===K){n.tag=11,n=_v(null,n,e,o,a);break t}else if(c===ot){n.tag=14,n=xv(null,n,e,o,a);break t}else if(c===it){n.tag=10,n.type=e,n=Dv(null,n,a);break t}}throw n=Wt(e)||e,Error(r(306,n,""))}}return n;case 0:return fd(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=Ts(o,n.pendingProps),Tv(e,n,o,c,a);case 3:t:{if(Fe(n,n.stateNode.containerInfo),e===null)throw Error(r(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,Bh(e,n),Al(n,o,null,a);var x=n.memoizedState;if(o=x.cache,Nr(n,Bn,o),o!==f.cache&&Uh(n,[Bn],a,!0),Tl(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Av(e,n,o,a);break t}else if(o!==c){c=qi(Error(r(424)),n),xl(c),n=Av(e,n,o,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,gn=Ji(e.firstChild),Kn=n,He=!0,Cr=null,Ki=!0,a=yg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(ms(),o===c){n=ar(e,n,a);break t}kn(e,n,o,a)}n=n.child}return n;case 26:return go(e,n),e===null?(a=nx(n.type,null,n.pendingProps,null))?n.memoizedState=a:He||(n.stateNode=P_(n.type,n.pendingProps,ye.current,n)):n.memoizedState=nx(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return pn(n),e===null&&He&&(o=n.stateNode=j_(n.type,n.pendingProps,ye.current),Kn=n,Ki=!0,c=gn,qr(n.type)?(pp=c,gn=Ji(o.firstChild)):gn=c),kn(e,n,n.pendingProps.children,a),go(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&He&&((c=o=gn)&&(o=wb(o,n.type,n.pendingProps,Ki),o!==null?(n.stateNode=o,Kn=n,gn=Ji(o.firstChild),Ki=!1,c=!0):c=!1),c||Dr(n)),pn(n),c=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,o=f.children,rp(c,f)?o=null:x!==null&&rp(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=qh(e,n,M1,null,null,a),Oo._currentValue=c),go(e,n),kn(e,n,o,a),n.child;case 6:return e===null&&He&&((e=a=gn)&&(a=Rb(a,n.pendingProps,Ki),a!==null?(n.stateNode=a,Kn=n,gn=null,e=!0):e=!1),e||Dr(n)),null;case 13:return wv(e,n,a);case 4:return Fe(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=bs(n,null,o,a):kn(e,n,o,a),n.child;case 11:return _v(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,go(e,n),kn(e,n,o,a),n.child;case 8:return kn(e,n,n.pendingProps.children,a),n.child;case 12:return kn(e,n,n.pendingProps.children,a),n.child;case 10:return Dv(e,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,_s(n),c=$n(c),o=o(c),n.flags|=1,kn(e,n,o,a),n.child;case 14:return xv(e,n,n.type,n.pendingProps,a);case 15:return Sv(e,n,n.type,n.pendingProps,a);case 19:return vd(e,n,a);case 31:return N1(e,n,a);case 22:return yv(e,n,a,n.pendingProps);case 24:return _s(n),o=$n(Bn),e===null?(c=Ph(),c===null&&(c=dn,f=Lh(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},Ih(n),Nr(n,Bn,c)):((e.lanes&a)!==0&&(Bh(e,n),Al(n,null,null,a),Tl()),c=e.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Nr(n,Bn,o)):(o=f.cache,Nr(n,Bn,o),o!==c.cache&&Uh(n,[Bn],a,!0))),kn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:He&&Vu(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:go(e,n),kn(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function rr(e){e.flags|=4}function xd(e,n,a,o,c){var f;if((f=(e.mode&32)!==0)&&(f=a===null?sx(n,o):sx(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(h_())e.flags|=8192;else throw Ms=Ku,zh}else e.flags&=-16777217}function Uv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ox(n))if(h_())e.flags|=8192;else throw Ms=Ku,zh}function pc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Aa():536870912,e.lanes|=n,yo|=n)}function Ul(e,n){if(!He)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function vn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function O1(e,n,a){var o=n.pendingProps;switch(Rh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(n),null;case 1:return vn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),er(Bn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(lo(n)?rr(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Dh())),vn(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(rr(n),f!==null?(vn(n),Uv(n,f)):(vn(n),xd(n,c,null,o,a))):f?f!==e.memoizedState?(rr(n),vn(n),Uv(n,f)):(vn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&rr(n),vn(n),xd(n,c,e,o,a)),null;case 27:if(Re(n),a=ye.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&rr(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return vn(n),n.subtreeFlags&=-33554433,null}e=de.current,lo(n)?cg(n):(e=j_(c,o,a),n.stateNode=e,rr(n))}return vn(n),n.subtreeFlags&=-33554433,null;case 5:if(Re(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&rr(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return vn(n),n.subtreeFlags&=-33554433,null}if(f=de.current,lo(n))cg(n);else{var x=Xl(ye.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(c,{is:o.is}):x.createElement(c)}}f[En]=n,f[In]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(ii(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&rr(n)}}return vn(n),n.subtreeFlags&=-33554433,xd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&rr(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(e=ye.current,lo(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,c=Kn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}e[En]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||N_(e.nodeValue,a)),e||Dr(n,!0)}else e=Xl(e).createTextNode(o),e[En]=n,n.stateNode=e}return vn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=lo(n),a!==null){if(e===null){if(!o)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[En]=n}else ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;vn(n),e=!1}else a=Dh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Ui(n),n):(Ui(n),null);if((n.flags&128)!==0)throw Error(r(558))}return vn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=lo(n),o!==null&&o.dehydrated!==null){if(e===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[En]=n}else ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;vn(n),c=!1}else c=Dh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Ui(n),n):(Ui(n),null)}return Ui(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),pc(n,n.updateQueue),vn(n),null);case 4:return q(),e===null&&tp(n.stateNode.containerInfo),n.flags|=67108864,vn(n),null;case 10:return er(n.type),vn(n),null;case 19:if(kh(n),o=n.memoizedState,o===null)return vn(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)Ul(o,!1);else{if(Dn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=$u(e),f!==null){for(n.flags|=128,Ul(o,!1),e=f.updateQueue,n.updateQueue=e,pc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)rg(a,e),a=a.sibling;return wl(n,ei.current&1|2),He&&$a(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&pt()>Ac&&(n.flags|=128,c=!0,Ul(o,!1),n.lanes=4194304)}else{if(!c)if(e=$u(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,pc(n,e),Ul(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!He)return vn(n),null}else 2*pt()-o.renderingStartTime>Ac&&a!==536870912&&(n.flags|=128,c=!0,Ul(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){e=o.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=pt(),e.sibling=null,f=ei.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||He?wl(n,f):(a=f,Rt(ti,n),Rt(ei,a),ri===null&&(ri=n)),He&&$a(n,o.treeForkCount),e}return vn(n),null;case 22:case 23:return Ui(n),Vh(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(vn(n),n.subtreeFlags&6&&(n.flags|=8192)):vn(n),a=n.updateQueue,a!==null&&pc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&Zt(Ss),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),er(Bn),vn(n),null;case 25:return null;case 30:return n.flags|=33554432,vn(n),null}throw Error(r(156,n.tag))}function P1(e,n){switch(Rh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return er(Bn),q(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Re(n),null;case 31:if(n.memoizedState!==null){if(Ui(n),n.alternate===null)throw Error(r(340));ms()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Ui(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));ms()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return kh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return er(n.type),null;case 22:case 23:return Ui(n),Vh(),e!==null&&Zt(Ss),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return er(Bn),null;case 25:return null;default:return null}}function Lv(e,n){switch(Rh(n),n.tag){case 3:er(Bn),q();break;case 26:case 27:case 5:Re(n);break;case 4:q();break;case 31:n.memoizedState!==null&&Ui(n);break;case 13:Ui(n);break;case 19:kh(n);break;case 10:er(n.type);break;case 22:case 23:Ui(n),Vh(),e!==null&&Zt(Ss);break;case 24:er(Bn)}}function Ll(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&e)===e){o=void 0;var f=a.create,x=a.inst;o=f(),x.destroy=o}a=a.next}while(a!==c)}}catch(w){ln(n,n.return,w)}}function Fr(e,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&e)===e){var x=o.inst,w=x.destroy;if(w!==void 0){x.destroy=void 0,c=n;var F=a,tt=w;try{tt()}catch(ft){ln(c,F,ft)}}}o=o.next}while(o!==f)}}catch(ft){ln(n,n.return,ft)}}function Ov(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{bg(n,a)}catch(o){ln(e,e.return,o)}}}function Pv(e,n,a){a.props=Ts(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){ln(e,n,o)}}function Oa(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var c=e.stateNode,f=Qa(e.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=V_(f)),o=c.ref;break;case 7:if(e.stateNode===null){var x=new Ii(e);v(e.child,!1,Tb,x,void 0,void 0),e.stateNode=x}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(w){ln(e,n,w)}}function ni(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){ln(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){ln(e,n,c)}else a.current=null}function mc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Z_(e.stateNode,n[a])}function zv(e){for(var n=e.return;n!==null&&(yd(n)&&Z_(e.stateNode,n.stateNode),!Sd(n));)n=n.return}function Ol(e){for(var n=e.return;n!==null&&(yd(n)&&Ab(e.stateNode,n.stateNode),!Sd(n));)n=n.return}function Sd(e){return e.tag===5||e.tag===3||e.tag===27}function yd(e){return e&&e.tag===7&&e.stateNode!==null}function Md(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){ln(e,e.return,c)}}function bd(e,n,a){try{var o=e.stateNode;ob(o,e.type,a,n),o[In]=n}catch(c){ln(e,e.return,c)}}function Iv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&qr(e.type)||e.tag===4}function Ed(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Iv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&qr(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Td(e,n,a,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ci)),mc(e,o),ee=!0;else if(c!==4&&(c===27&&(mc(e,o),o=null,qr(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Td(e,n,a,o),e=e.sibling;e!==null;)Td(e,n,a,o),e=e.sibling}function gc(e,n,a,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),mc(e,o),ee=!0;else if(c!==4&&(c===27&&(mc(e,o),o=null,qr(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(gc(e,n,a,o),e=e.sibling;e!==null;)gc(e,n,a,o),e=e.sibling}function Bv(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);ii(n,o,a),n[En]=e,n[In]=a}catch(f){ln(e,e.return,f)}}var vc=!1,Li=null;function Fv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(vc=!0)}var Pa=null;function Hv(){var e=Pa;return Pa=null,e}var Ti=0;function vo(e,n,a,o,c){return Ti=0,Gv(e.child,n,a,o,c)}function Gv(e,n,a,o,c){for(var f=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(o!==null){var w=lp(x);o.push(w),w.view&&(f=!0)}else f||lp(x).view&&(f=!0);vc=!0,H_(x,Ti===0?n:n+"_"+Ti,a),Ti++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Gv(e.child,n,a,o,c)&&(f=!0));e=e.sibling}return f}function za(e,n){for(;e!==null;)e.tag===5?G_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||za(e.child,n)),e=e.sibling}function _c(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(_c(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=Ja(n.default,n.share),n!=="none"&&(vo(e,a,n,null,!1)||za(e.child,!1))}e=e.sibling}}function Ad(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,c=Qa(o,a),f=Ja(o.default,a.paired?o.share:o.enter);f!=="none"?vo(e,c,f,null,!1)?(_c(e),a.paired||n||To(e,o.onEnter)):za(e.child,!1):_c(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ad(e,n),e=e.sibling;else _c(e)}function wd(e){if(Li!==null&&Li.size!==0){var n=Li;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=Ja(a.default,a.share);if(f!=="none"&&(vo(e,o,f,null,!1)?(f=e.stateNode,c.paired=f,f.paired=c,To(e,a.onShare)):za(e.child,!1)),n.delete(o),n.size===0)break}}}wd(e)}e=e.sibling}}}function Rd(e){if(e.tag===30){var n=e.memoizedProps,a=Qa(n,e.stateNode),o=Li!==null?Li.get(a):void 0,c=Ja(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(vo(e,a,c,null,!1)?o!==void 0?(c=e.stateNode,o.paired=c,c.paired=o,Li.delete(a),To(e,n.onShare)):To(e,n.onExit):za(e.child,!1)),Li!==null&&wd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Rd(e),e=e.sibling;else Li!==null&&wd(e)}function Vv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=Qa(n,e.stateNode);n=Ja(n.default,n.update),e.flags&=-5,n!=="none"&&vo(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Vv(e);e=e.sibling}}function Cd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,za(e.child,!1))}Cd(e)}e=e.sibling}}function xc(e){if(e.tag===30)e.stateNode.paired=null,za(e.child,!1),Cd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xc(e),e=e.sibling;else Cd(e)}function Xv(e){for(e=e.child;e!==null;)e.tag===30?za(e.child,!1):(e.subtreeFlags&33554432)!==0&&Xv(e),e=e.sibling}function Dd(e,n,a,o,c,f,x){for(var w=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(f!==null&&Ti<f.length){var tt=f[Ti],ft=lp(F);(tt.view||ft.view)&&(w=!0);var xt;if(xt=(e.flags&4)===0)if(ft.clip)xt=!0;else{xt=tt.rect;var j=ft.rect;xt=xt.y!==j.y||xt.x!==j.x||xt.height!==j.height||xt.width!==j.width}xt&&(e.flags|=4),ft.abs?ft=!tt.abs:(tt=tt.rect,ft=ft.rect,ft=tt.height!==ft.height||tt.width!==ft.width),ft&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&H_(F,Ti===0?a:a+"_"+Ti,c),w&&(e.flags&4)!==0||(Pa===null&&(Pa=[]),Pa.push(F,Ti===0?o:o+"_"+Ti,n.memoizedProps)),Ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:Dd(e,n.child,a,o,c,f,x)&&(w=!0));n=n.sibling}return w}function kv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,c=Qa(a,o),f=Ja(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,o=e;var w=e.child;Ti=0,c=Dd(o,w,c,c,f,x,!1),(e.flags&4)!==0&&c&&To(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&kv(e);e=e.sibling}}var Qn=!1,sn=!1,Ia=!1,Nd=!1,Wv=typeof WeakSet=="function"?WeakSet:Set,Jn=null,Ba=!1,Pl=!1,Sc=!1,Ud=!1;function z1(e,n,a){if(e=e.containerInfo,ip=Po,e=K0(e),_h(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break t}var w=0,F=-1,tt=-1,ft=0,xt=0,j=e,ut=null;e:for(;;){for(var jt;j!==o||f!==0&&j.nodeType!==3||(F=w+f),j!==x||c!==0&&j.nodeType!==3||(tt=w+c),j.nodeType===3&&(w+=j.nodeValue.length),(jt=j.firstChild)!==null;)ut=j,j=jt;for(;;){if(j===e)break e;if(ut===o&&++ft===f&&(F=w),ut===x&&++xt===c&&(tt=w),(jt=j.nextSibling)!==null)break;j=ut,ut=j.parentNode}j=jt}o=F===-1||tt===-1?null:{start:F,end:tt}}else o=null}o=o||{start:0,end:0}}else o=null;for(ap={focusedElem:e,selectionRange:o},Po=!1,a=(a&335544064)===a,Jn=n,n=a?9270:1024;Jn!==null;){if(e=Jn,a&&(o=e.deletions,o!==null))for(f=0;f<o.length;f++)a&&Rd(o[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Fv(e),yc(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Rd(o),yc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Fv(e),yc(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,Jn=o):(a&&Vv(e),yc(a))}}Li=null}function yc(e){for(;Jn!==null;){var n=Jn,a=e,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var x=Ts(n.type,c);a=f.getSnapshotBeforeUpdate(x,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(w){ln(n,n.return,w)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)fp(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":fp(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Qa(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Ja(c.default,c.update),c!=="none"&&vo(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(o=n.sibling,o!==null){o.return=n.return,Jn=o;break}Jn=n.return}}function qv(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Fa(e,a),o&4&&Ll(5,a);break;case 1:if(Fa(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){ln(a,a.return,x)}else{var c=Ts(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){ln(a,a.return,x)}}o&64&&Ov(a),o&512&&Oa(a,a.return);break;case 3:if(Fa(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{bg(e,n)}catch(x){ln(a,a.return,x)}}break;case 27:n===null&&o&4&&Bv(a);case 26:case 5:Fa(e,a),n===null&&o&4&&Md(a),o&512&&Oa(a,a.return);break;case 12:Fa(e,a);break;case 31:Fa(e,a),o&4&&Qv(e,a);break;case 13:Fa(e,a),o&4&&Jv(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Z1.bind(null,a),Cb(e,a))));break;case 22:if(o=a.memoizedState!==null||Qn,!o){var f=n!==null&&n.memoizedState!==null||sn;n=Qn,c=sn,Qn=o,(sn=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),pa(e,a,o)):Fa(e,a),Qn=n,sn=c}break;case 30:Fa(e,a),o&512&&Oa(a,a.return);break;case 7:o&512&&Oa(a,a.return);default:Fa(e,a)}}function Ld(e,n){for(e=e.child;e!==null;)Yv(e,n),e=e.sibling}function Yv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=e.stateNode,f=e.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(F){ln(e,e.return,F)}Od(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,ee=!0}catch(F){ln(e,e.return,F)}break;case 18:try{var w=e.stateNode;n?F_(w,!0):F_(e.stateNode,!1)}catch(F){ln(e,e.return,F)}break;case 22:case 23:e.memoizedState===null&&Ld(e,n);break;default:Ld(e,n)}}function Od(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,o=n;switch(a.tag){case 4:Yv(a,o);break t;case 22:a.memoizedState===null&&Od(a,o);break t;default:Od(a,o)}}e=e.sibling}}function Zv(e){var n=e.alternate;n!==null&&(e.alternate=null,Zv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Yt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var yn=null,Ai=!1;function ha(e,n,a){for(a=a.child;a!==null;)Kv(e,n,a),a=a.sibling}function Kv(e,n,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(Kt,a)}catch{}switch(a.tag){case 26:sn||ni(a,n),ha(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!sn&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:sn||ni(a,n),Ol(a);var o=yn,c=Ai;qr(a.type)&&(yn=a.stateNode,Ai=!1),ha(e,n,a),$_(a.stateNode,a.type,a.memoizedProps),yn=o,Ai=c;break;case 5:sn||ni(a,n),Ol(a);case 6:if(a.tag===6&&Ol(a),o=yn,c=Ai,yn=null,ha(e,n,a),yn=o,Ai=c,yn!==null)if(Ai)try{(yn.nodeType===9?yn.body:yn.nodeName==="HTML"?yn.ownerDocument.body:yn).removeChild(a.stateNode),ee=!0}catch(f){ln(a,n,f)}else try{yn.removeChild(a.stateNode),ee=!0}catch(f){ln(a,n,f)}break;case 18:yn!==null&&(Ai?(e=yn,B_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),zo(e)):B_(yn,a.stateNode));break;case 4:o=yn,c=Ai,yn=a.stateNode.containerInfo,Ai=!0,ha(e,n,a),yn=o,Ai=c;break;case 0:case 11:case 14:case 15:Fr(2,a,n),sn||Fr(4,a,n),ha(e,n,a);break;case 1:sn||(ni(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Pv(a,n,o)),ha(e,n,a);break;case 21:ha(e,n,a);break;case 22:sn=(o=sn)||a.memoizedState!==null,ha(e,n,a),sn=o;break;case 30:ni(a,n),ha(e,n,a);break;case 7:sn||ni(a,n),ha(e,n,a);break;default:ha(e,n,a)}}function Qv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{zo(e)}catch(a){ln(n,n.return,a)}}}function Jv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{zo(e)}catch(a){ln(n,n.return,a)}}function I1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Wv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Wv),n;default:throw Error(r(435,e.tag))}}function Mc(e,n){var a=I1(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=K1.bind(null,e,o);o.then(c,c)}})}function di(e,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],x=e,w=n,F=w;t:for(;F!==null;){switch(F.tag){case 27:if(qr(F.type)){yn=F.stateNode,Ai=!1;break t}break;case 5:yn=F.stateNode,Ai=!1;break t;case 3:case 4:yn=F.stateNode.containerInfo,Ai=!0;break t}F=F.return}if(yn===null)throw Error(r(160));Kv(x,w,f),yn=null,Ai=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)jv(n,e,a),n=n.sibling}var da=null;function jv(e,n,a){var o=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var x=o[f];x.ref.impl=x.nextImpl}di(n,e,a),pi(e),c&4&&(Fr(3,e,e.return),Ll(3,e),Fr(5,e,e.return));break;case 1:di(n,e,a),pi(e),c&512&&(sn||o===null||ni(o,o.return)),c&64&&Qn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=da,di(n,e,a),pi(e),c&512&&(sn||o===null||ni(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(Qn)e.stateNode=P_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[Xt]||o[En]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),ii(o,n,a),o[En]=e,I(o),n=o;break t;case"link":if(f=rx("link","href",c).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}o=c.createElement(n),ii(o,n,a),c.head.appendChild(o);break;case"meta":if(f=rx("meta","content",c).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}o=c.createElement(n),ii(o,n,a),c.head.appendChild(o);break;default:throw Error(r(468,n))}o[En]=e,I(o),n=o}e.stateNode=n}else Qn||_p(f,e.type,e.stateNode);else e.stateNode=ax(f,a,e.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||sn||n.parentNode.removeChild(n)):c.count--,a===null?Qn||_p(f,e.type,e.stateNode):ax(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&bd(e,e.memoizedProps,o.memoizedProps);break;case 27:di(n,e,a),pi(e),c&512&&(sn||o===null||ni(o,o.return)),o!==null&&c&4&&bd(e,e.memoizedProps,o.memoizedProps);break;case 5:if(f=Ia,Ia=!1,di(n,e,a),Ia=f,pi(e),c&512&&(sn||o===null||ni(o,o.return)),e.flags&32){n=e.stateNode;try{Di(n,""),ee=!0}catch(ft){ln(e,e.return,ft)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,bd(e,n,o!==null?o.memoizedProps:n)),c&1024&&(Nd=!0);break;case 6:if(di(n,e,a),pi(e),c&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,ee=!0}catch(ft){ln(e,e.return,ft)}}break;case 3:if(ee=!1,Ic=null,f=da,da=kl(n.containerInfo),di(n,e,a),da=f,pi(e),c&4&&o!==null&&o.memoizedState.isDehydrated)try{zo(n.containerInfo)}catch(ft){ln(e,e.return,ft)}Nd&&(Nd=!1,$v(e)),ee=!1;break;case 4:c=Ia,Ia=Qn,o=Te(),f=da,da=kl(e.stateNode.containerInfo),di(n,e,a),pi(e),da=f,ee&&Pl&&(Sc=!0),ee=o,Ia=c;break;case 12:di(n,e,a),pi(e);break;case 31:di(n,e,a),pi(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Mc(e,n)));break;case 13:di(n,e,a),pi(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Tc=pt()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Mc(e,n)));break;case 22:f=e.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var w=Qn,F=sn,tt=Ia;Qn=w||f,Ia=tt||f,sn=F||x,di(n,e,a),sn=F,Ia=tt,Qn=w,pi(e),c&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||x||Qn||sn||(n=x||sn,a=Qn,o=sn,Qn=f||Qn,sn=n,Hr(e,2),Qn=a,sn=o),!f&&Ia||Ld(e,f)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Mc(e,a))));break;case 19:di(n,e,a),pi(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Mc(e,n)));break;case 30:c&512&&(sn||o===null||ni(o,o.return)),c=Te(),f=Pl,x=(a&335544064)===a,w=e.memoizedProps,Pl=x&&Ja(w.default,w.update)!=="none",di(n,e,a),pi(e),x&&o!==null&&ee&&(e.flags|=4),Pl=f,ee=c;break;case 21:break;case 7:c&512&&(sn||o===null||ni(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:di(n,e,a),pi(e)}}function pi(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(Iv(o)){a=o;break}o=o.return}o=null;for(var c=e.return;c!==null;){if(yd(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(Sd(c))break;c=c.return}var x=o;if(a==null)throw Error(r(160));switch(a.tag){case 27:var w=a.stateNode,F=Ed(e);gc(e,F,w,x);break;case 5:var tt=a.stateNode;a.flags&32&&(Di(tt,""),a.flags&=-33);var ft=Ed(e);gc(e,ft,tt,x);break;case 3:case 4:var xt=a.stateNode.containerInfo,j=Ed(e);Td(e,j,xt,x);break;default:throw Error(r(161))}}catch(ut){ln(e,e.return,ut)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function $v(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;$v(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Po=!0,n.reset(),Po=!1),e=e.sibling}}function _o(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)t_(n,e),n=n.sibling;else kv(n)}function t_(e,n){var a=e.alternate;if(a===null)Ad(e,!1);else switch(e.tag){case 3:if(Ud=Ba=!1,Hv(),_o(n,e),!Ba&&!Sc){if(e=Pa,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var c=e[o+1];G_(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ud=!0}Pa=null;break;case 5:_o(n,e);break;case 4:o=Ba,Ba=!1,_o(n,e),Ba&&(Sc=!0),Ba=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Ad(e,!1):_o(n,e));break;case 30:o=Ba,c=Hv(),Ba=!1,_o(n,e),Ba&&(e.flags|=4);var f=e.memoizedProps,x=e.stateNode;n=Qa(f,x),x=Qa(a.memoizedProps,x);var w=Ja(f.default,f.update);w==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,Ti=0,n=Dd(e,a,n,x,w,f,!0),Ti!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(To(e,e.memoizedProps.onUpdate),Pa=c):c!==null&&(c.push.apply(c,Pa),Pa=c),Ba=(e.flags&32)!==0?!0:o;break;default:_o(n,e)}}function Fa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)qv(e,n.alternate,n),n=n.sibling}function Hr(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:Fr(4,a,a.return),Hr(a,o);break;case 1:ni(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Pv(a,a.return,c),Hr(a,o);break;case 27:(o&2)!==0&&$_(a.stateNode,a.type,a.memoizedProps);case 5:ni(a,a.return),a.tag!==5&&a.tag!==27||Ol(a),Hr(a,o);break;case 6:Ol(a);break;case 26:ni(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||sn||c.parentNode.removeChild(c),Hr(a,o);break;case 22:a.memoizedState===null&&Hr(a,o);break;case 30:ni(a,a.return),Hr(a,o);break;case 7:ni(a,a.return);default:Hr(a,o)}e=e.sibling}}function pa(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=e,f=n,x=f.flags,w=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:pa(c,f,a),Ll(4,f);break;case 1:if(pa(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ft){ln(o,o.return,ft)}if(o=f,c=o.updateQueue,c!==null){var F=o.stateNode;try{var tt=c.shared.hiddenCallbacks;if(tt!==null)for(c.shared.hiddenCallbacks=null,c=0;c<tt.length;c++)Mg(tt[c],F)}catch(ft){ln(o,o.return,ft)}}w&&x&64&&Ov(f),Oa(f,f.return);break;case 27:(a&2)!==0&&Bv(f);case 5:f.tag!==5&&f.tag!==27||zv(f),pa(c,f,a),w&&o===null&&x&4&&Md(f),Oa(f,f.return);break;case 6:zv(f);break;case 26:F=f.stateNode,f.memoizedState!==null||F===null||Qn||_p(kl(F.ownerDocument),f.type,F),pa(c,f,a),w&&o===null&&x&4&&Md(f),Oa(f,f.return);break;case 12:pa(c,f,a);break;case 31:pa(c,f,a),w&&x&4&&Qv(c,f);break;case 13:pa(c,f,a),w&&x&4&&Jv(c,f);break;case 22:f.memoizedState===null&&pa(c,f,a),Oa(f,f.return);break;case 30:pa(c,f,a),Oa(f,f.return);break;case 7:Oa(f,f.return);default:pa(c,f,a)}n=n.sibling}}function Pd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Sl(a))}function zd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Sl(e))}function Qi(e,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)e_(e,n,a,o),n=n.sibling;else c&&Xv(n)}function e_(e,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&xc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Qi(e,n,a,o),f&2048&&Ll(9,n);break;case 1:Qi(e,n,a,o);break;case 3:Qi(e,n,a,o),c&&Ud&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Sl(f)));break;case 12:if(f&2048){Qi(e,n,a,o),f=n.stateNode;try{var x=n.memoizedProps,w=x.id,F=x.onPostCommit;typeof F=="function"&&F(w,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(tt){ln(n,n.return,tt)}}else Qi(e,n,a,o);break;case 31:Qi(e,n,a,o);break;case 13:Qi(e,n,a,o);break;case 23:break;case 22:x=n.stateNode,w=n.alternate,n.memoizedState!==null?(c&&w!==null&&w.memoizedState===null&&xc(w),x._visibility&2?Qi(e,n,a,o):zl(e,n)):(c&&w!==null&&w.memoizedState!==null&&xc(n),x._visibility&2?Qi(e,n,a,o):(x._visibility|=2,xo(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Pd(w,n);break;case 24:Qi(e,n,a,o),f&2048&&zd(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(za(f.child,!0),za(n.child,!0))),Qi(e,n,a,o);break;default:Qi(e,n,a,o)}}function xo(e,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,w=a,F=o,tt=x.flags;switch(x.tag){case 0:case 11:case 15:xo(f,x,w,F,c),Ll(8,x);break;case 23:break;case 22:var ft=x.stateNode;x.memoizedState!==null?ft._visibility&2?xo(f,x,w,F,c):zl(f,x):(ft._visibility|=2,xo(f,x,w,F,c)),c&&tt&2048&&Pd(x.alternate,x);break;case 24:xo(f,x,w,F,c),c&&tt&2048&&zd(x.alternate,x);break;default:xo(f,x,w,F,c)}n=n.sibling}}function zl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,c=o.flags;switch(o.tag){case 22:zl(a,o),c&2048&&Pd(o.alternate,o);break;case 24:zl(a,o),c&2048&&zd(o.alternate,o);break;default:zl(a,o)}n=n.sibling}}var As=8192;function ws(e,n,a){if(e.subtreeFlags&As)for(e=e.child;e!==null;)n_(e,n,a),e=e.sibling}function n_(e,n,a){switch(e.tag){case 26:ws(e,n,a),e.flags&As&&(e.memoizedState!==null?Xb(a,da,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&ux(a,e)));break;case 5:ws(e,n,a),e.flags&As&&(e=e.stateNode,(n&335544128)===n&&ux(a,e));break;case 3:case 4:var o=da;da=kl(e.stateNode.containerInfo),ws(e,n,a),da=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=As,As=16777216,ws(e,n,a),As=o):ws(e,n,a));break;case 30:if((e.flags&As)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var c=e.stateNode;c.paired=null,Li===null&&(Li=new Map),Li.set(o,c)}ws(e,n,a);break;default:ws(e,n,a)}}function i_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Il(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Jn=o,r_(o,e)}i_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)a_(e),e=e.sibling}function a_(e){switch(e.tag){case 0:case 11:case 15:Il(e),e.flags&2048&&Fr(9,e,e.return);break;case 3:Il(e);break;case 12:Il(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,bc(e)):Il(e);break;default:Il(e)}}function bc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Jn=o,r_(o,e)}i_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Fr(8,n,n.return),bc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,bc(n));break;default:bc(n)}e=e.sibling}}function r_(e,n){for(;Jn!==null;){var a=Jn;switch(a.tag){case 0:case 11:case 15:Fr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Sl(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Jn=o;else t:for(a=e;Jn!==null;){o=Jn;var c=o.sibling,f=o.return;if(Zv(o),o===a){Jn=null;break t}if(c!==null){c.return=f,Jn=c;break t}Jn=f}}}var B1={getCacheForType:function(e){var n=$n(Bn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return $n(Bn).controller.signal}},F1=typeof WeakMap=="function"?WeakMap:Map,rn=0,dn=null,Xe=null,We=0,on=0,Oi=null,Gr=!1,So=!1,Id=!1,sr=0,Dn=0,Vr=0,Rs=0,Ec=0,Pi=0,yo=0,Bl=null,wi=null,Bd=!1,Tc=0,s_=0,Ac=1/0,wc=null,Xr=null,An=0,ma=null,Cs=null,Ha=0,Fd=0,Hd=null,o_=null,Mo=null,bo=null,Eo=null,Fl=0,Rc=null;function zi(){return(rn&2)!==0&&We!==0?We&-We:Tt.T!==null?Qd():Ca()}function l_(){if(Pi===0)if((We&536870912)===0||He){var e=mn;mn<<=1,(mn&3932160)===0&&(mn=262144),Pi=e}else Pi=536870912;return e=ti.current,e!==null&&(e.flags|=32),Pi}function To(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=V_(Qa(e.memoizedProps,a))),bo===null&&(bo=[]),bo.push(n.bind(null,o))}}function Ri(e,n,a){(e===dn&&(on===2||on===9)||e.cancelPendingCommit!==null)&&(Ao(e,0),kr(e,We,Pi,!1)),sa(e,a),((rn&2)===0||e!==dn)&&(e===dn&&((rn&2)===0&&(Rs|=a),Dn===4&&kr(e,We,Pi,!1)),Ga(e))}function u_(e,n,a){if((rn&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||aa(e,n),c=o?V1(e,n):Vd(e,n,!0),f=o;do{if(c===0){So&&!o&&kr(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!H1(a)){c=Vd(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var w=e;c=Bl;var F=w.current.memoizedState.isDehydrated;if(F&&(Ao(w,x).flags|=256),x=Vd(w,x,!1),x!==2&&x!==6){if(Id&&!F){w.errorRecoveryDisabledLanes|=f,Rs|=f,c=4;break t}f=wi,wi=c,f!==null&&(wi===null?wi=f:wi.push.apply(wi,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){Ao(e,0),kr(e,n,0,!0);break}t:{switch(o=e,f=c,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:kr(o,n,Pi,!Gr);break t;case 2:wi=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Tc+300-pt(),10<c)){if(kr(o,n,Pi,!Gr),zn(o,0,!0)!==0)break t;Ha=n,o.timeoutHandle=op(c_.bind(null,o,a,wi,wc,Bd,n,Pi,Rs,yo,Gr,f,"Throttled",-0,0),c);break t}c_(o,a,wi,wc,Bd,n,Pi,Rs,yo,Gr,f,null,-0,0)}}break}while(!0);Ga(e)}function c_(e,n,a,o,c,f,x,w,F,tt,ft,xt,j,ut){e.timeoutHandle=-1;var jt=n.subtreeFlags,ce=(f&335544064)===f;if(xt=null,(ce||jt&8192||(jt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ci},Li=null,n_(n,f,xt),ce&&(jt=xt,ce=e.containerInfo,ce=(ce.nodeType===9?ce:ce.ownerDocument).__reactViewTransition,ce!=null&&(jt.count++,jt.waitingForViewTransition=!0,jt=Yl.bind(jt),ce.finished.then(jt,jt))),jt=(f&62914560)===f?Tc-pt():(f&4194048)===f?s_-pt():0,jt=kb(xt,jt),jt!==null)){Ha=f,e.cancelPendingCommit=jt(__.bind(null,e,n,f,a,o,c,x,w,F,tt,ft,xt,null,j,ut)),kr(e,f,x,!tt);return}__(e,n,f,a,o,c,x,w,F,tt,ft,xt)}function H1(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!Ni(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function kr(e,n,a,o){n=Mr(e,n),n&=~Ec,n&=~Rs,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var c=n;0<c;){var f=31-pe(c),x=1<<f;o[f]=-1,c&=~x}a!==0&&Xi(e,a,n)}function Cc(){return(rn&6)===0?(Hl(0),!1):!0}function Gd(){if(Xe!==null){if(on===0)var e=Xe.return;else e=Xe,tr=gs=null,Kh(e),fo=null,bl=0,e=Xe;for(;e!==null;)Lv(e.alternate,e),e=e.return;Xe=null}}function Ao(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,cb(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ha=0,Gd(),dn=e,Xe=a=ja(e.current,null),We=n,on=0,Oi=null,Gr=!1,So=aa(e,n),Id=!1,yo=Pi=Ec=Rs=Vr=Dn=0,wi=Bl=null,Bd=!1,sr=Mr(e,n),Iu(),a}function f_(e,n){Oe=null,Tt.H=lc,n===co||n===Zu?(n=_g(),on=3):n===zh?(n=_g(),on=4):on=n===cd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Oi=n,Xe===null&&(Dn=1,uc(e,qi(n,e.current)))}function h_(){var e=ti.current;return e===null?!0:(We&4194048)===We?ri===null:(We&62914560)===We||(We&536870912)!==0?e===ri:!1}function d_(){var e=Tt.H;return Tt.H=lc,e===null?lc:e}function p_(){var e=Tt.A;return Tt.A=B1,e}function Dc(){Dn=4,Gr||(We&4194048)!==We&&ti.current!==null||(So=!0),(Vr&134217727)===0&&(Rs&134217727)===0||dn===null||kr(dn,We,Pi,!1)}function Vd(e,n,a){var o=rn;rn|=2;var c=d_(),f=p_();(dn!==e||We!==n)&&(wc=null,Ao(e,n)),n=!1;var x=Dn;t:do try{if(on!==0&&Xe!==null){var w=Xe,F=Oi;switch(on){case 8:Gd(),x=6;break t;case 3:case 2:case 9:case 6:ti.current===null&&(n=!0);var tt=on;if(on=0,Oi=null,wo(e,w,F,tt),a&&So){x=0;break t}break;default:tt=on,on=0,Oi=null,wo(e,w,F,tt)}}G1(),x=Dn;break}catch(ft){f_(e,ft)}while(!0);return n&&e.shellSuspendCounter++,tr=gs=null,rn=o,Tt.H=c,Tt.A=f,Xe===null&&(dn=null,We=0,Iu()),x}function G1(){for(;Xe!==null;)m_(Xe)}function V1(e,n){var a=rn;rn|=2;var o=d_(),c=p_();dn!==e||We!==n?(wc=null,Ac=pt()+500,Ao(e,n)):So=aa(e,n);t:do try{if(on!==0&&Xe!==null){n=Xe;var f=Oi;e:switch(on){case 1:on=0,Oi=null,wo(e,n,f,1);break;case 2:case 9:if(gg(f)){on=0,Oi=null,g_(n);break}n=function(){on!==2&&on!==9||dn!==e||(on=7),Ga(e)},f.then(n,n);break t;case 3:on=7;break t;case 4:on=5;break t;case 7:gg(f)?(on=0,Oi=null,g_(n)):(on=0,Oi=null,wo(e,n,f,7));break;case 5:var x=null;switch(Xe.tag){case 26:x=Xe.memoizedState;case 5:case 27:var w=Xe;if(x?ox(x):w.stateNode.complete){on=0,Oi=null;var F=w.sibling;if(F!==null)Xe=F;else{var tt=w.return;tt!==null?(Xe=tt,Nc(tt)):Xe=null}break e}}on=0,Oi=null,wo(e,n,f,5);break;case 6:on=0,Oi=null,wo(e,n,f,6);break;case 8:Gd(),Dn=6;break t;default:throw Error(r(462))}}X1();break}catch(ft){f_(e,ft)}while(!0);return tr=gs=null,Tt.H=o,Tt.A=c,rn=a,Xe!==null?0:(dn=null,We=0,Iu(),Dn)}function X1(){for(;Xe!==null&&!qt();)m_(Xe)}function m_(e){var n=Nv(e.alternate,e,sr);e.memoizedProps=e.pendingProps,n===null?Nc(e):Xe=n}function g_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Ev(a,n,n.pendingProps,n.type,void 0,We);break;case 11:n=Ev(a,n,n.pendingProps,n.type.render,n.ref,We);break;case 5:Kh(n);var o=n;o===Kn&&(He?(Xu(o),o.tag===5&&o.stateNode!=null&&(gn=o.stateNode)):(Xu(o),He=!0));default:Lv(a,n),n=Xe=rg(n,sr),n=Nv(a,n,sr)}e.memoizedProps=e.pendingProps,n===null?Nc(e):Xe=n}function wo(e,n,a,o){tr=gs=null,Kh(n),fo=null,bl=0;var c=n.return;try{if(D1(e,c,n,a,We)){Dn=1,uc(e,qi(a,e.current)),Xe=null;return}}catch(f){if(c!==null)throw Xe=c,f;Dn=1,uc(e,qi(a,e.current)),Xe=null;return}n.flags&32768?(He||o===1?e=!0:So||(We&536870912)!==0?e=!1:(Gr=e=!0,(o===2||o===9||o===3||o===6)&&(o=ti.current,o!==null&&o.tag===13&&(o.flags|=16384))),v_(n,e)):Nc(n)}function Nc(e){var n=e;do{if((n.flags&32768)!==0){v_(n,Gr);return}e=n.return;var a=O1(n.alternate,n,sr);if(a!==null){Xe=a;return}if(n=n.sibling,n!==null){Xe=n;return}Xe=n=e}while(n!==null);Dn===0&&(Dn=5)}function v_(e,n){do{var a=P1(e.alternate,e);if(a!==null){a.flags&=32767,Xe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Xe=e;return}Xe=e=a}while(e!==null);Dn=6,Xe=null}function __(e,n,a,o,c,f,x,w,F,tt,ft,xt){e.cancelPendingCommit=null;do Uc();while(An!==0);if((rn&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));e===dn&&(Xe=dn=null,We=0),Cs=n,ma=e,Ha=a,Hd=c,o_=o,k1(e,n,a,x,w,F,xt)}}function k1(e,n,a,o,c,f,x){var w=n.lanes|n.childLanes;if(Fd=w,w|=bh,Vi(e,a,w,o,c,f),bo=null,(a&335544064)===a?(Eo=_1(e),o=10262):(Eo=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,Q1(H,function(){return qd(),null})):(e.callbackNode=null,e.callbackPriority=0),vc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Tt.T,Tt.T=null,c=Gt.p,Gt.p=2,f=rn,rn|=4;try{z1(e,n,a)}finally{rn=f,Gt.p=c,Tt.T=o}}An=1,vc?Mo=gb(x,e.containerInfo,Eo,Xd,kd,q1,Wd,qd,W1):(Xd(),kd(),Wd())}function W1(e){if(An!==0){var n=ma.onRecoverableError;n(e,{componentStack:null})}}function q1(){An===3&&(An=0,t_(Cs,ma),An=4)}function Xd(){if(An===1){An=0;var e=ma,n=Cs,a=Ha,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Tt.T,Tt.T=null;var c=Gt.p;Gt.p=2;var f=rn;rn|=4;try{Pl=Sc=!1,jv(n,e,a),a=ap;var x=K0(e.containerInfo),w=a.focusedElem,F=a.selectionRange;if(x!==w&&w&&w.ownerDocument&&Z0(w.ownerDocument.documentElement,w)){if(F!==null&&_h(w)){var tt=F.start,ft=F.end;if(ft===void 0&&(ft=tt),"selectionStart"in w)w.selectionStart=tt,w.selectionEnd=Math.min(ft,w.value.length);else{var xt=w.ownerDocument||document,j=xt&&xt.defaultView||window;if(j.getSelection){var ut=j.getSelection(),jt=w.textContent.length,ce=Math.min(F.start,jt),Pe=F.end===void 0?ce:Math.min(F.end,jt);!ut.extend&&ce>Pe&&(x=Pe,Pe=ce,ce=x);var $=Y0(w,ce),Y=Y0(w,Pe);if($&&Y&&(ut.rangeCount!==1||ut.anchorNode!==$.node||ut.anchorOffset!==$.offset||ut.focusNode!==Y.node||ut.focusOffset!==Y.offset)){var st=xt.createRange();st.setStart($.node,$.offset),ut.removeAllRanges(),ce>Pe?(ut.addRange(st),ut.extend(Y.node,Y.offset)):(st.setEnd(Y.node,Y.offset),ut.addRange(st))}}}}for(xt=[],ut=w;ut=ut.parentNode;)ut.nodeType===1&&xt.push({element:ut,left:ut.scrollLeft,top:ut.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<xt.length;w++){var _t=xt[w];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Po=!!ip,ap=ip=null}finally{rn=f,Gt.p=c,Tt.T=o}}e.current=n,An=2}}function kd(){if(An===2){An=0;var e=ma,n=Cs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var o=Gt.p;Gt.p=2;var c=rn;rn|=4;try{qv(e,n.alternate,n)}finally{rn=c,Gt.p=o,Tt.T=a}}An=3}}function Wd(){if(An===4||An===3){An=0;var e=Mo;Mo=null,Qt();var n=ma,a=Cs,o=Ha,c=o_,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?An=5:(An=0,Cs=ma=null,x_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Xr=null),Ra(o),a=a.stateNode,ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(Kt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Tt.T,f=Gt.p,Gt.p=2,Tt.T=null;try{for(var x=n.onRecoverableError,w=0;w<c.length;w++){var F=c[w];x(F.value,{componentStack:F.stack})}}finally{Tt.T=a,Gt.p=f}}if(c=bo,x=Eo,Eo=null,c!==null&&(bo=null,x===null&&(x=[]),e!==null))for(F=0;F<c.length;F++)a=(0,c[F])(x),a!==void 0&&e.finished.finally(a);(Ha&3)!==0&&Uc(),Ga(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===Rc?Fl++:(Fl=0,Rc=n):(Fl=0,Rc=null),Hl(0)}}function x_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Sl(n)))}function Uc(){return Mo!==null&&(Mo.skipTransition(),Mo=null),Xd(),kd(),Wd(),qd()}function qd(){if(An!==5)return!1;var e=ma,n=Fd;Fd=0;var a=Ra(Ha),o=Tt.T,c=Gt.p;try{Gt.p=32>a?32:a,Tt.T=null,a=Hd,Hd=null;var f=ma,x=Ha;if(An=0,Cs=ma=null,Ha=0,(rn&6)!==0)throw Error(r(331));var w=rn;if(rn|=4,a_(f.current),e_(f,f.current,x,a),rn=w,Hl(0,!1),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(Kt,f)}catch{}return!0}finally{Gt.p=c,Tt.T=o,x_(e,n)}}function S_(e,n,a){n=qi(a,n),n=ud(e.stateNode,n,2),e=Pr(e,n,2),e!==null&&(sa(e,2),Ga(e))}function ln(e,n,a){if(e.tag===3)S_(e,e,a);else for(;n!==null;){if(n.tag===3){S_(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Xr===null||!Xr.has(o))){e=qi(a,e),a=gv(2),o=Pr(n,a,2),o!==null&&(vv(a,o,n,e),sa(o,2),Ga(o));break}}n=n.return}}function Yd(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new F1;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(Id=!0,c.add(a),e=Y1.bind(null,e,n,a),n.then(e,e))}function Y1(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,dn===e&&(We&a)===a&&((Dn===4||Dn===3&&(We&62914560)===We&&300>pt()-Tc)&&(rn&2)===0?Ao(e,0):Ec|=a,yo===We&&(yo=0)),Ga(e)}function y_(e,n){n===0&&(n=Aa()),e=ds(e,n),e!==null&&(sa(e,n),Ga(e))}function Z1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),y_(e,a)}function K1(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),y_(e,a)}function Q1(e,n){return Ct(e,n)}var Ro=null,Co=null,Zd=!1,Lc=!1,Kd=!1,Wr=0;function Ga(e){e!==Co&&e.next===null&&(Co===null?Ro=Co=e:Co=Co.next=e),Lc=!0,Zd||(Zd=!0,j1())}function Hl(e,n){if(!Kd&&Lc){Kd=!0;do for(var a=!1,o=Ro;o!==null;){if(e!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var x=o.suspendedLanes,w=o.pingedLanes;f=(1<<31-pe(42|e)+1)-1,f&=c&~(x&~w),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,T_(o,f))}else f=We,f=zn(o,o===dn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||aa(o,f)||(a=!0,T_(o,f));o=o.next}while(a);Kd=!1}}function J1(){M_()}function M_(){Lc=Zd=!1;var e=0;Wr!==0&&ub()&&(e=Wr);for(var n=pt(),a=null,o=Ro;o!==null;){var c=o.next,f=b_(o,n);f===0?(o.next=null,a===null?Ro=c:a.next=c,c===null&&(Co=a)):(a=o,(e!==0||(f&3)!==0)&&(Lc=!0)),o=c}An!==0&&An!==5||Hl(e),Wr!==0&&(Wr=0)}function b_(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-pe(f),w=1<<x,F=c[x];F===-1?((w&a)===0||(w&o)!==0)&&(c[x]=Gi(w,n)):F<=n&&(e.expiredLanes|=w),f&=~w}if(n=dn,a=We,a=zn(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(on===2||on===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&gt(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||aa(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&gt(o),Ra(a)){case 2:case 8:a=ie;break;case 32:a=H;break;case 268435456:a=wt;break;default:a=H}return o=E_.bind(null,e),a=Ct(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&gt(o),e.callbackPriority=2,e.callbackNode=null,2}function E_(e,n){if(An!==0&&An!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Uc()&&e.callbackNode!==a)return null;var o=We;return o=zn(e,e===dn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(u_(e,o,n),b_(e,pt()),e.callbackNode!=null&&e.callbackNode===a?E_.bind(null,e):null)}function T_(e,n){if(Uc())return null;u_(e,n,!0)}function j1(){fb(function(){(rn&6)!==0?Ct(Pt,J1):M_()})}function Qd(){if(Wr===0){var e=xs;e===0&&(e=Ve,Ve<<=1,(Ve&261888)===0&&(Ve=256)),Wr=e}return Wr}function A_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Er(e)}function $1(e,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=A_((c[In]||null).action),x=o.submitter;x&&(n=(n=x[In]||null)?A_(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var w=new Lu("action","action",null,o,c);e.push({event:w,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Wr!==0){var F=new FormData(c,x);ad(a,{pending:!0,data:F,method:c.method,action:f},null,F)}}else typeof f=="function"&&(w.preventDefault(),F=new FormData(c,x),ad(a,{pending:!0,data:F,method:c.method,action:f},f,F))},currentTarget:c}]})}}for(var Jd=0;Jd<Mh.length;Jd++){var jd=Mh[Jd],tb=jd.toLowerCase(),eb=jd[0].toUpperCase()+jd.slice(1);fa(tb,"on"+eb)}fa(j0,"onAnimationEnd"),fa($0,"onAnimationIteration"),fa(tg,"onAnimationStart"),fa("dblclick","onDoubleClick"),fa("focusin","onFocus"),fa("focusout","onBlur"),fa(c1,"onTransitionRun"),fa(f1,"onTransitionStart"),fa(h1,"onTransitionCancel"),fa(eg,"onTransitionEnd"),le("onMouseEnter",["mouseout","mouseover"]),le("onMouseLeave",["mouseout","mouseover"]),le("onPointerEnter",["pointerout","pointerover"]),le("onPointerLeave",["pointerout","pointerover"]),Nt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Nt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Nt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Nt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Nt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Nt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Gl));function w_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],c=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var w=o[x],F=w.instance,tt=w.currentTarget;if(w=w.listener,F!==f&&c.isPropagationStopped())break t;f=w,c.currentTarget=tt;try{f(c)}catch(ft){zu(ft)}c.currentTarget=null,f=F}else for(x=0;x<o.length;x++){if(w=o[x],F=w.instance,tt=w.currentTarget,w=w.listener,F!==f&&c.isPropagationStopped())break t;f=w,c.currentTarget=tt;try{f(c)}catch(ft){zu(ft)}c.currentTarget=null,f=F}}}}function ke(e,n){var a=n[X];a===void 0&&(a=n[X]=new Set);var o=e+"__bubble";a.has(o)||(R_(n,e,2,!1),a.add(o))}function $d(e,n,a){var o=0;n&&(o|=4),R_(a,e,o,n)}var Oc="_reactListening"+Math.random().toString(36).slice(2);function tp(e){if(!e[Oc]){e[Oc]=!0,It.forEach(function(a){a!=="selectionchange"&&(nb.has(a)||$d(a,!1,e),$d(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Oc]||(n[Oc]=!0,$d("selectionchange",!1,n))}}function R_(e,n,a,o){switch(vx(n)){case 2:var c=Zb;break;case 8:c=Kb;break;default:c=Sp}a=c.bind(null,n,a,e),c=void 0,!Tr||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function ep(e,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var w=o.stateNode.containerInfo;if(w===c)break;if(x===4)for(x=o.return;x!==null;){var F=x.tag;if((F===3||F===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;w!==null;){if(x=Ht(w),x===null)return;if(F=x.tag,F===5||F===6||F===26||F===27){o=f=x;continue t}w=w.parentNode}}o=o.return}Rn(function(){var tt=f,ft=to(a),xt=[];t:{var j=ng.get(e);if(j!==void 0){var ut=Lu,jt=e;switch(e){case"keypress":if(Nu(a)===0)break t;case"keydown":case"keyup":ut=HM;break;case"focusin":jt="focus",ut=hh;break;case"focusout":jt="blur",ut=hh;break;case"beforeblur":case"afterblur":ut=hh;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ut=N0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ut=RM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ut=WM;break;case j0:case $0:case tg:ut=NM;break;case eg:ut=YM;break;case"scroll":case"scrollend":ut=AM;break;case"wheel":ut=KM;break;case"copy":case"cut":case"paste":ut=LM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ut=L0;break;case"submit":ut=XM;break;case"toggle":case"beforetoggle":ut=JM}var ce=(n&4)!==0,Pe=!ce&&(e==="scroll"||e==="scrollend"),$=ce?j!==null?j+"Capture":null:j;ce=[];for(var Y=tt,st;Y!==null;){var _t=Y;if(st=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||st===null||$===null||(_t=Qe(Y,$),_t!=null&&ce.push(Vl(Y,_t,st))),Pe)break;Y=Y.return}0<ce.length&&(j=new ut(j,jt,null,a,ft),xt.push({event:j,listeners:ce}))}}if((n&7)===0){t:{if(ut=e==="mouseover"||e==="pointerover",j=e==="mouseout"||e==="pointerout",ut&&a!==cs&&(jt=a.relatedTarget||a.fromElement)&&(Ht(jt)||jt[R]))break t;(j||ut)&&(jt=ft.window===ft?ft:(ut=ft.ownerDocument)?ut.defaultView||ut.parentWindow:window,j?(ut=a.relatedTarget||a.toElement,j=tt,ut=ut?Ht(ut):null,ut!==null&&(Pe=u(ut),ce=ut.tag,ut!==Pe||ce!==5&&ce!==27&&ce!==6)&&(ut=null)):(j=null,ut=tt),j!==ut&&(ce=N0,_t="onMouseLeave",$="onMouseEnter",Y="mouse",(e==="pointerout"||e==="pointerover")&&(ce=L0,_t="onPointerLeave",$="onPointerEnter",Y="pointer"),Pe=j==null?jt:me(j),st=ut==null?jt:me(ut),jt=new ce(_t,Y+"leave",j,a,ft),jt.target=Pe,jt.relatedTarget=st,_t=null,Ht(ft)===tt&&(ce=new ce($,Y+"enter",ut,a,ft),ce.target=st,ce.relatedTarget=Pe,_t=ce),Pe=_t,ce=j&&ut?N(j,ut,ib):null,j!==null&&C_(xt,jt,j,ce,!1),ut!==null&&Pe!==null&&C_(xt,Pe,ut,ce,!0)))}t:{if(j=tt?me(tt):window,ut=j.nodeName&&j.nodeName.toLowerCase(),ut==="select"||ut==="input"&&j.type==="file")var re=G0;else if(F0(j))if(V0)re=o1;else{re=r1;var qe=a1}else ut=j.nodeName,!ut||ut.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?tt&&js(tt.elementType)&&(re=G0):re=s1;if(re&&(re=re(e,tt))){H0(xt,re,a,ft);break t}qe&&qe(e,j,tt)}switch(qe=tt?me(tt):window,e){case"focusin":(F0(qe)||qe.contentEditable==="true")&&(no=qe,xh=tt,vl=null);break;case"focusout":vl=xh=no=null;break;case"mousedown":Sh=!0;break;case"contextmenu":case"mouseup":case"dragend":Sh=!1,Q0(xt,a,ft);break;case"selectionchange":if(u1)break;case"keydown":case"keyup":Q0(xt,a,ft)}var ve;if(ph)t:{switch(e){case"compositionstart":var Me="onCompositionStart";break t;case"compositionend":Me="onCompositionEnd";break t;case"compositionupdate":Me="onCompositionUpdate";break t}Me=void 0}else eo?I0(e,a)&&(Me="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Me="onCompositionStart");Me&&(O0&&a.locale!=="ko"&&(eo||Me!=="onCompositionStart"?Me==="onCompositionEnd"&&eo&&(ve=C0()):(ua=ft,ca="value"in ua?ua.value:ua.textContent,eo=!0)),qe=Pc(tt,Me),0<qe.length&&(Me=new U0(Me,e,null,a,ft),xt.push({event:Me,listeners:qe}),ve?Me.data=ve:(ve=B0(a),ve!==null&&(Me.data=ve)))),(ve=$M?t1(e,a):e1(e,a))&&(Me=Pc(tt,"onBeforeInput"),0<Me.length&&(qe=new U0("onBeforeInput","beforeinput",null,a,ft),xt.push({event:qe,listeners:Me}),qe.data=ve)),$1(xt,e,tt,a,ft)}w_(xt,n)})}function Vl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Pc(e,n){for(var a=n+"Capture",o=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Qe(e,a),c!=null&&o.unshift(Vl(e,c,f)),c=Qe(e,n),c!=null&&o.push(Vl(e,c,f))),e.tag===3)return o;e=e.return}return[]}function ib(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function C_(e,n,a,o,c){for(var f=n._reactName,x=[];a!==null&&a!==o;){var w=a,F=w.alternate,tt=w.stateNode;if(w=w.tag,F!==null&&F===o)break;w!==5&&w!==26&&w!==27||tt===null||(F=tt,c?(tt=Qe(a,f),tt!=null&&x.unshift(Vl(a,tt,F))):c||(tt=Qe(a,f),tt!=null&&x.push(Vl(a,tt,F)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var ab=/\r\n?/g,rb=/\u0000|\uFFFD/g;function D_(e){return(typeof e=="string"?e:""+e).replace(ab,`
`).replace(rb,"")}function N_(e,n){return n=D_(n),D_(e)===n}function un(e,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Di(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Di(e,""+o);else return;break;case"className":Tn(e,"class",o);break;case"tabIndex":Tn(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Tn(e,a,o);break;case"style":us(e,o,f);return;case"data":if(n!=="object"){Tn(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Er(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&un(e,n,"name",c.name,c,null),un(e,n,"formEncType",c.formEncType,c,null),un(e,n,"formMethod",c.formMethod,c,null),un(e,n,"formTarget",c.formTarget,c,null)):(un(e,n,"encType",c.encType,c,null),un(e,n,"method",c.method,c,null),un(e,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Er(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=ci);return;case"onScroll":o!=null&&ke("scroll",e);return;case"onScrollEnd":o!=null&&ke("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Er(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":ke("beforetoggle",e),ke("toggle",e),Sn(e,"popover",o);break;case"xlinkActuate":ge(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ge(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ge(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ge(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ge(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ge(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ge(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ge(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ge(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Sn(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=$s.get(a)||a,Sn(e,a,o);else return}ee=!0}function np(e,n,a,o,c,f){switch(a){case"style":us(e,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")Di(e,o);else if(typeof o=="number"||typeof o=="bigint")Di(e,""+o);else return;break;case"onScroll":o!=null&&ke("scroll",e);return;case"onScrollEnd":o!=null&&ke("scrollend",e);return;case"onClick":o!=null&&(e.onclick=ci);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Lt.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=e[In]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,o,c);break t}ee=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):Sn(e,a,o)}return}ee=!0}function ii(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ke("error",e),ke("load",e);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:un(e,n,f,x,a,null)}}c&&un(e,n,"srcSet",a.srcSet,a,null),o&&un(e,n,"src",a.src,a,null);return;case"input":ke("invalid",e);var w=f=x=c=null,F=null,tt=null;for(o in a)if(a.hasOwnProperty(o)){var ft=a[o];if(ft!=null)switch(o){case"name":c=ft;break;case"type":x=ft;break;case"checked":F=ft;break;case"defaultChecked":tt=ft;break;case"value":f=ft;break;case"defaultValue":w=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(r(137,n));break;default:un(e,n,o,ft,a,null)}}Qs(e,f,w,F,tt,x,c,!1);return;case"select":ke("invalid",e),o=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(w=a[c],w!=null))switch(c){case"value":f=w;break;case"defaultValue":x=w;break;case"multiple":o=w;default:un(e,n,c,w,a,null)}n=f,a=x,e.multiple=!!o,n!=null?Da(e,!!o,n,!1):a!=null&&Da(e,!!o,a,!0);return;case"textarea":ke("invalid",e),f=c=o=null;for(x in a)if(a.hasOwnProperty(x)&&(w=a[x],w!=null))switch(x){case"value":o=w;break;case"defaultValue":c=w;break;case"children":f=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(r(91));break;default:un(e,n,x,w,a,null)}Js(e,o,c,f);return;case"option":for(F in a)a.hasOwnProperty(F)&&(o=a[F],o!=null)&&(F==="selected"?e.selected=o&&typeof o!="function"&&typeof o!="symbol":un(e,n,F,o,a,null));return;case"dialog":ke("beforetoggle",e),ke("toggle",e),ke("cancel",e),ke("close",e);break;case"iframe":case"object":ke("load",e);break;case"video":case"audio":for(o=0;o<Gl.length;o++)ke(Gl[o],e);break;case"image":ke("error",e),ke("load",e);break;case"details":ke("toggle",e);break;case"embed":case"source":case"link":ke("error",e),ke("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(o=a[tt],o!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:un(e,n,tt,o,a,null)}return;default:if(js(n)){for(ft in a)a.hasOwnProperty(ft)&&(o=a[ft],o!==void 0&&np(e,n,ft,o,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(o=a[w],o!=null&&un(e,n,w,o,a,null))}var sb={};function ob(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,w=null,F=null,tt=null,ft=null;for(ut in a){var xt=a[ut];if(a.hasOwnProperty(ut)&&xt!=null)switch(ut){case"checked":break;case"value":break;case"defaultValue":F=xt;default:o.hasOwnProperty(ut)||un(e,n,ut,null,o,xt)}}for(var j in o){var ut=o[j];if(xt=a[j],o.hasOwnProperty(j)&&(ut!=null||xt!=null))switch(j){case"type":ut!==xt&&(ee=!0),f=ut;break;case"name":ut!==xt&&(ee=!0),c=ut;break;case"checked":ut!==xt&&(ee=!0),tt=ut;break;case"defaultChecked":ut!==xt&&(ee=!0),ft=ut;break;case"value":ut!==xt&&(ee=!0),x=ut;break;case"defaultValue":ut!==xt&&(ee=!0),w=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(r(137,n));break;default:ut!==xt&&un(e,n,j,ut,o,xt)}}br(e,x,w,F,tt,ft,f,c);return;case"select":ut=x=w=j=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":ut=F;default:o.hasOwnProperty(f)||un(e,n,f,null,o,F)}for(c in o)if(f=o[c],F=a[c],o.hasOwnProperty(c)&&(f!=null||F!=null))switch(c){case"value":f!==F&&(ee=!0),j=f;break;case"defaultValue":f!==F&&(ee=!0),w=f;break;case"multiple":f!==F&&(ee=!0),x=f;default:f!==F&&un(e,n,c,f,o,F)}n=w,a=x,o=ut,j!=null?Da(e,!!a,j,!1):!!o!=!!a&&(n!=null?Da(e,!!a,n,!0):Da(e,!!a,a?[]:"",!1));return;case"textarea":ut=j=null;for(w in a)if(c=a[w],a.hasOwnProperty(w)&&c!=null&&!o.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:un(e,n,w,null,o,c)}for(x in o)if(c=o[x],f=a[x],o.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":c!==f&&(ee=!0),j=c;break;case"defaultValue":c!==f&&(ee=!0),ut=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==f&&un(e,n,x,c,o,f)}wu(e,j,ut);return;case"option":for(var jt in a)j=a[jt],a.hasOwnProperty(jt)&&j!=null&&!o.hasOwnProperty(jt)&&(jt==="selected"?e.selected=!1:un(e,n,jt,null,o,j));for(F in o)j=o[F],ut=a[F],o.hasOwnProperty(F)&&j!==ut&&(j!=null||ut!=null)&&(F==="selected"?(j!==ut&&(ee=!0),e.selected=j&&typeof j!="function"&&typeof j!="symbol"):un(e,n,F,j,o,ut));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ce in a)j=a[ce],a.hasOwnProperty(ce)&&j!=null&&!o.hasOwnProperty(ce)&&un(e,n,ce,null,o,j);for(tt in o)if(j=o[tt],ut=a[tt],o.hasOwnProperty(tt)&&j!==ut&&(j!=null||ut!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(r(137,n));break;default:un(e,n,tt,j,o,ut)}return;default:if(js(n)){for(var Pe in a)j=a[Pe],a.hasOwnProperty(Pe)&&j!==void 0&&!o.hasOwnProperty(Pe)&&np(e,n,Pe,void 0,o,j);for(ft in o)j=o[ft],ut=a[ft],!o.hasOwnProperty(ft)||j===ut||j===void 0&&ut===void 0||np(e,n,ft,j,o,ut);return}}for(var $ in a)j=a[$],a.hasOwnProperty($)&&j!=null&&!o.hasOwnProperty($)&&un(e,n,$,null,o,j);for(xt in o)j=o[xt],ut=a[xt],!o.hasOwnProperty(xt)||j===ut||j==null&&ut==null||un(e,n,xt,j,o,ut)}function U_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function lb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,x=c.initiatorType,w=c.duration;if(f&&w&&U_(x)){for(x=0,w=c.responseEnd,o+=1;o<a.length;o++){var F=a[o],tt=F.startTime;if(tt>w)break;var ft=F.transferSize,xt=F.initiatorType;ft&&U_(xt)&&(F=F.responseEnd,x+=ft*(F<w?1:(w-tt)/(F-tt)))}if(--o,n+=8*(f+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ip=null,ap=null;function Xl(e){return e.nodeType===9?e:e.ownerDocument}function L_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function O_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function P_(e,n,a,o){return a=Xl(a).createElement(e),a[En]=o,a[In]=n,ii(a,e,n),I(a),a}function rp(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var sp=null;function ub(){var e=window.event;return e&&e.type==="popstate"?e===sp?!1:(sp=e,!0):(sp=null,!1)}var op=typeof setTimeout=="function"?setTimeout:void 0,cb=typeof clearTimeout=="function"?clearTimeout:void 0,z_=typeof Promise=="function"?Promise:void 0,I_=typeof requestAnimationFrame=="function"?requestAnimationFrame:op,fb=typeof queueMicrotask=="function"?queueMicrotask:typeof z_<"u"?function(e){return z_.resolve(null).then(e).catch(hb)}:op;function hb(e){setTimeout(function(){throw e})}function qr(e){return e==="head"}function B_(e,n){var a=n,o=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(c),zo(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")mp(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,mp(a);for(var f=a.firstChild;f;){var x=f.nextSibling,w=f.nodeName;f[Xt]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&mp(e.ownerDocument.body);a=c}while(a);zo(n)}function F_(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function H_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function G_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function db(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function lp(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return db(n,a,e)}function pb(e){return e.documentElement.clientHeight}function mb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function gb(e,n,a,o,c,f,x,w,F){var tt=n.nodeType===9?n:n.ownerDocument;try{var ft=tt.startViewTransition({update:function(){var j=tt.defaultView,ut=j.navigation&&j.navigation.transition,jt=tt.fonts.status;o();var ce=[];if(jt==="loaded"&&(pb(tt),tt.fonts.status==="loading"&&ce.push(tt.fonts.ready)),jt=ce.length,e!==null)for(var Pe=e.suspenseyImages,$=0,Y=0;Y<Pe.length;Y++){var st=Pe[Y];if(!st.complete){var _t=st.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<j.innerHeight&&_t.left<j.innerWidth){if($+=lx(st),$>Bc){ce.length=jt;break}st=new Promise(mb.bind(st)),ce.push(st)}}}if(0<ce.length)return j=Promise.race([Promise.all(ce),new Promise(function(re){return setTimeout(re,500)})]).then(c,c),(ut?Promise.allSettled([ut.finished,j]):j).then(f,f);if(c(),ut)return ut.finished.then(f,f);f()},types:a});tt.__reactViewTransition=ft;var xt=[];return ft.ready.then(function(){for(var j=tt.documentElement.getAnimations({subtree:!0}),ut=0;ut<j.length;ut++){var jt=j[ut],ce=jt.effect,Pe=ce.pseudoElement;if(Pe!=null&&Pe.startsWith("::view-transition")){xt.push(jt),jt=ce.getKeyframes();for(var $=Pe=void 0,Y=!0,st=0;st<jt.length;st++){var _t=jt[st],re=_t.width;if(Pe===void 0)Pe=re;else if(Pe!==re){Y=!1;break}if(re=_t.height,$===void 0)$=re;else if($!==re){Y=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}Y&&Pe!==void 0&&$!==void 0&&(ce.setKeyframes(jt),Y=getComputedStyle(ce.target,ce.pseudoElement),Y.width!==Pe||Y.height!==$)&&(Y=jt[0],Y.width=Pe,Y.height=$,Y=jt[jt.length-1],Y.width=Pe,Y.height=$,ce.setKeyframes(jt))}}x()},function(j){tt.__reactViewTransition===ft&&(tt.__reactViewTransition=null);try{typeof j=="object"&&j!==null&&j.name==="InvalidStateError"&&(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null),j!==null&&F(j)}finally{o(),c(),x()}}),ft.finished.finally(function(){for(var j=0;j<xt.length;j++)xt[j].cancel();tt.__reactViewTransition===ft&&(tt.__reactViewTransition=null),w()}),ft}catch{return o(),c(),x(),null}}function Ds(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ds.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ds.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===e&&f.pseudoElement===n&&o.push(a[c])}return o},Ds.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function V_(e){return{name:e,group:new Ds("group",e),imagePair:new Ds("image-pair",e),old:new Ds("old",e),new:new Ds("new",e)}}function Ii(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ii.prototype.addEventListener=function(e,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(k_(f,e,n,a)===-1){var x=this,w=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(w=function(F){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),o!==null&&(c=x.removeEventListener.bind(x,e,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=Do(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:w,cleanup:c}),v(this._fragmentFiber.child,!1,vb,e,w,o)}this._eventListeners=f}};function vb(e,n,a,o){return b(e).addEventListener(n,a,o),!1}Ii.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=k_(o,e,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=Do(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,_b,e,a,c),o.splice(n,1),f!==null&&f()}};function _b(e,n,a,o){return b(e).removeEventListener(n,a,o),!1}function Do(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function X_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function k_(e,n,a,o){if(e.length===0)return-1;o=X_(o);for(var c=0;c<e.length;c++){var f=e[c];if(f.type===n&&f.listener===a&&X_(f.optionsOrUseCapture)===o)return c}return-1}Ii.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=b(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,Do(f.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,Do(f.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},Ii.prototype.focus=function(e){v(this._fragmentFiber.child,!0,W_,e,void 0,void 0)};function W_(e,n){return e.tag===6?!1:(e=b(e),Db(e,n))}Ii.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,up,n,void 0,void 0);for(var a=n.length-1;0<=a&&!W_(n[a],e);a--);};function up(e,n){return n.push(e),!1}Ii.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=b(e),e=Xl(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,xb,e,void 0,void 0))};function xb(e,n){return e.tag===6?!1:(e=b(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Ii.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,Sb,e,void 0,void 0)};function Sb(e,n){return e.tag===6||(e=b(e),n.observe(e)),!1}Ii.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,yb,e,void 0,void 0);for(var a=n=0;a<ga.length;a++){var o=ga[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):ga[n++]=o}ga.length=n}};function yb(e,n){return e.tag===6||(e=b(e),n.unobserve(e)),!1}var ga=[],cp=!1;function Mb(e,n,a){ga.push({fragmentInstance:e,observer:n,instance:a}),cp||(cp=!0,Nb(function(){cp=!1;var o=ga;ga=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}Ii.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,bb,e,void 0,void 0),e};function bb(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=b(e),n.push.apply(n,e.getClientRects());return!1}Ii.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:b(n).getRootNode(e)},Ii.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,up,a,void 0,void 0);var o=b(n);if(a.length===0){if(a=o,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=M(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=b(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=b(a[0]),c=b(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),w=c.compareDocumentPosition(e),F=x&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=o&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||f&&c===e||F||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!f&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Eb(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Eb(e,n,a,o,c){var f=Ht(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=N(a,f,z),n===null?n=!1:(v(n,!0,O,f,a),f=E,E=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=N(o,f,z),n===null?n=!1:(v(n,!0,C,f,o),f=E,U=E=null,n=f!==null)),n):!1}function q_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ii.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var n=[];v(this._fragmentFiber.child,!1,up,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=M(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=b(o),q_(e,a);return}if(o=b(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=b(c),q_(c,a)):b(c).scrollIntoView(e),o+=a?-1:1}};function Tb(e,n){return e=b(e),Y_(e,n),!1}function Y_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Z_(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];e.addEventListener(c.type,c.attachedListener,Do(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,w=0;w<ga.length;w++){var F=ga[w];(F.fragmentInstance!==n||F.observer!==f||F.instance!==e)&&(ga[x++]=F)}ga.length=x,f.observe(e)}),Y_(e,n))}function Ab(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];e.removeEventListener(c.type,c.attachedListener,Do(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Mb(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function fp(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":fp(a),Yt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function wb(e,n,a,o){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Xt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ji(e.nextSibling),e===null)break}return null}function Rb(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ji(e.nextSibling),e===null))return null;return e}function K_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ji(e.nextSibling),e===null))return null;return e}function hp(e){return e.data==="$?"||e.data==="$~"}function dp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Cb(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Ji(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var pp=null;function Q_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ji(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function J_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Db(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function Nb(e){I_(function(){I_(function(n){return e(n)})})}function j_(e,n,a){switch(n=Xl(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function $_(e,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&un(e,n,o,null,sb,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ci&&(e.onclick=null),Yt(e)}function mp(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Yt(e)}var ji=new Map,tx=new Set;function kl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var or=Gt.d;Gt.d={f:Ub,r:Lb,D:Ob,C:Pb,L:zb,m:Ib,X:Fb,S:Bb,M:Hb};function Ub(){var e=or.f(),n=Cc();return e||n}function Lb(e){var n=ue(e);n!==null&&n.tag===5&&n.type==="form"?nv(n):or.r(e)}var No=typeof document>"u"?null:document;function ex(e,n,a){var o=No;if(o&&typeof n=="string"&&n){var c=Zn(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),tx.has(c)||(tx.add(c),e={rel:e,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),ii(n,"link",e),I(n),o.head.appendChild(n)))}}function Ob(e){or.D(e),ex("dns-prefetch",e,null)}function Pb(e,n){or.C(e,n),ex("preconnect",e,n)}function zb(e,n,a){or.L(e,n,a);var o=No;if(o&&e&&n){var c='link[rel="preload"][as="'+Zn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Zn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Zn(a.imageSizes)+'"]')):c+='[href="'+Zn(e)+'"]';var f=c;switch(n){case"style":f=Uo(e);break;case"script":f=Lo(e)}if(!(ji.has(f)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),ji.set(f,e),o.querySelector(c)!==null||n==="style"&&o.querySelector(Wl(f))||n==="script"&&o.querySelector(ql(f))))){var x=o.createElement("link");ii(x,"link",e),n==="style"&&(x[ne]=!0,x.onload=x.onerror=function(){St(x)}),I(x),o.head.appendChild(x)}}}function Ib(e,n){or.m(e,n);var a=No;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Zn(o)+'"][href="'+Zn(e)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Lo(e)}if(!ji.has(f)&&(e=y({rel:"modulepreload",href:e},n),ji.set(f,e),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ql(f)))return}o=a.createElement("link"),ii(o,"link",e),I(o),a.head.appendChild(o)}}}function Bb(e,n,a){or.S(e,n,a);var o=No;if(o&&e){var c=De(o).hoistableStyles,f=Uo(e);n=n||"default";var x=c.get(f);if(!x){var w={loading:0,preload:null};if(x=o.querySelector(Wl(f)))w.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=ji.get(f))&&gp(e,a);var F=x=o.createElement("link");I(F),ii(F,"link",e),F._p=new Promise(function(tt,ft){F.onload=tt,F.onerror=ft}),F.addEventListener("load",function(){w.loading|=1}),F.addEventListener("error",function(){w.loading|=2}),w.loading|=4,zc(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:w},c.set(f,x)}}}function Fb(e,n){or.X(e,n);var a=No;if(a&&e){var o=De(a).hoistableScripts,c=Lo(e),f=o.get(c);f||(f=a.querySelector(ql(c)),f||(e=y({src:e,async:!0},n),(n=ji.get(c))&&vp(e,n),f=a.createElement("script"),I(f),ii(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Hb(e,n){or.M(e,n);var a=No;if(a&&e){var o=De(a).hoistableScripts,c=Lo(e),f=o.get(c);f||(f=a.querySelector(ql(c)),f||(e=y({src:e,async:!0,type:"module"},n),(n=ji.get(c))&&vp(e,n),f=a.createElement("script"),I(f),ii(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function nx(e,n,a,o){var c=(c=ye.current)?kl(c):null;if(!c)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Uo(a.href),n=De(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Uo(a.href);var f=De(c).hoistableStyles,x=f.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=c.querySelector(Wl(e)))?f._p||(x.instance=f,x.state.loading=5):(f=ji.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ji.set(e,f)),Gb(c,e,f,x.state))),n&&o===null)throw Error(r(528,""));return x}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Lo(a),n=De(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Uo(e){return'href="'+Zn(e)+'"'}function Wl(e){return'link[rel="stylesheet"]['+e+"]"}function ix(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function Gb(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ne]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[ne]=!0,n.onload=n.onerror=St.bind(null,n),ii(n,"link",a),I(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Lo(e){return'[src="'+Zn(e)+'"]'}function ql(e){return"script[async]"+e}function ax(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Zn(a.href)+'"]');if(o)return n.instance=o,I(o),o;var c=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),I(o),ii(o,"style",c),zc(o,a.precedence,e),n.instance=o;case"stylesheet":c=Uo(a.href);var f=e.querySelector(Wl(c));if(f)return n.state.loading|=4,n.instance=f,I(f),f;o=ix(a),(c=ji.get(c))&&gp(o,c),f=(e.ownerDocument||e).createElement("link"),I(f);var x=f;return x._p=new Promise(function(w,F){x.onload=w,x.onerror=F}),ii(f,"link",o),n.state.loading|=4,zc(f,a.precedence,e),n.instance=f;case"script":return f=Lo(a.src),(c=e.querySelector(ql(f)))?(n.instance=c,I(c),c):(o=a,(c=ji.get(f))&&(o=y({},a),vp(o,c)),e=e.ownerDocument||e,c=e.createElement("script"),I(c),ii(c,"link",o),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,zc(o,a.precedence,e));return n.instance}function zc(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,x=0;x<o.length;x++){var w=o[x];if(w.dataset.precedence===n)f=w;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function gp(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function vp(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Ic=null;function rx(e,n,a){if(Ic===null){var o=new Map,c=Ic=new Map;c.set(a,o)}else c=Ic,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[Xt]||f[En]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var w=o.get(x);w?w.push(f):o.set(x,[f])}}return o}function _p(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function Vb(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function sx(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function ox(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function lx(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ux(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=lx(n),e.suspenseyImages.push(n)),e=Wb.bind(e),n.decode().then(e,e))}function Xb(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Uo(o.href),f=n.querySelector(Wl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Yl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,I(f);return}f=n.ownerDocument||n,o=ix(o),(c=ji.get(c))&&gp(o,c),f=f.createElement("link"),I(f);var x=f;x._p=new Promise(function(w,F){x.onload=w,x.onerror=F}),ii(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Yl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Bc=0;function kb(e,n){return e.stylesheets&&e.count===0&&Hc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Hc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Bc===0&&(Bc=62500*lb());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Hc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Bc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function cx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Hc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Yl(){this.count--,cx(this)}function Wb(){this.imgCount--,cx(this)}var Fc=null;function Hc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Fc=new Map,n.forEach(qb,e),Fc=null,Yl.call(e))}function qb(e,n){if(!(n.state.loading&4)){var a=Fc.get(e);if(a)var o=a.get(null);else{a=new Map,Fc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||o,f===o&&a.set(null,c),a.set(x,c),this.count++,o=Yl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Oo={$$typeof:it,Provider:null,Consumer:null,_currentValue:Ae,_currentValue2:Ae,_threadCount:0};function Yb(e,n,a,o,c,f,x,w,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ra(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ra(0),this.hiddenUpdates=ra(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function fx(e,n,a,o,c,f,x,w,F,tt,ft,xt){return e=new Yb(e,n,a,x,F,tt,ft,xt,w),n=1,f===!0&&(n|=24),f=Ei(3,null,null,n),e.current=f,f.stateNode=e,n=Lh(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Ih(f),e}function hx(e){return e?(e=ro,e):ro}function dx(e,n,a,o,c,f){c=hx(c),o.context===null?o.context=c:o.pendingContext=c,o=Or(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=Pr(e,o,n),a!==null&&(Ri(a,e,n),El(a,e,n))}function px(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function xp(e,n){px(e,n),(e=e.alternate)&&px(e,n)}function mx(e){if(e.tag===13||e.tag===31){var n=ds(e,67108864);n!==null&&Ri(n,e,67108864),xp(e,67108864)}}function gx(e){if(e.tag===13||e.tag===31){var n=zi();n=ls(n);var a=ds(e,n);a!==null&&Ri(a,e,n),xp(e,n)}}var Po=!0;function Zb(e,n,a,o){var c=Tt.T;Tt.T=null;var f=Gt.p;try{Gt.p=2,Sp(e,n,a,o)}finally{Gt.p=f,Tt.T=c}}function Kb(e,n,a,o){var c=Tt.T;Tt.T=null;var f=Gt.p;try{Gt.p=8,Sp(e,n,a,o)}finally{Gt.p=f,Tt.T=c}}function Sp(e,n,a,o){if(Po){var c=yp(o);if(c===null)ep(e,n,o,Gc,a),_x(e,o);else if(Jb(c,e,n,a,o))o.stopPropagation();else if(_x(e,o),n&4&&-1<Qb.indexOf(e)){for(;c!==null;){var f=ue(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Yn(f.pendingLanes);if(x!==0){var w=f;for(w.pendingLanes|=2,w.entangledLanes|=2;x;){var F=1<<31-pe(x);w.entanglements[1]|=F,x&=~F}Ga(f),(rn&6)===0&&(Ac=pt()+500,Hl(0))}}break;case 31:case 13:w=ds(f,2),w!==null&&Ri(w,f,2),Cc(),xp(f,2)}if(f=yp(o),f===null&&ep(e,n,o,Gc,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else ep(e,n,o,null,a)}}function yp(e){return e=to(e),Mp(e)}var Gc=null;function Mp(e){if(Gc=null,e=Ht(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Gc=e,null}function vx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mt()){case Pt:return 2;case ie:return 8;case H:case dt:return 32;case wt:return 268435456;default:return 32}default:return 32}}var bp=!1,Yr=null,Zr=null,Kr=null,Zl=new Map,Kl=new Map,Qr=[],Qb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function _x(e,n){switch(e){case"focusin":case"focusout":Yr=null;break;case"dragenter":case"dragleave":Zr=null;break;case"mouseover":case"mouseout":Kr=null;break;case"pointerover":case"pointerout":Zl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Kl.delete(n.pointerId)}}function Ql(e,n,a,o,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=ue(n),n!==null&&mx(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function Jb(e,n,a,o,c){switch(n){case"focusin":return Yr=Ql(Yr,e,n,a,o,c),!0;case"dragenter":return Zr=Ql(Zr,e,n,a,o,c),!0;case"mouseover":return Kr=Ql(Kr,e,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return Zl.set(f,Ql(Zl.get(f)||null,e,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,Kl.set(f,Ql(Kl.get(f)||null,e,n,a,o,c)),!0}return!1}function xx(e){var n=Ht(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,ki(e.priority,function(){gx(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,ki(e.priority,function(){gx(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=yp(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);cs=o,a.target.dispatchEvent(o),cs=null}else return n=ue(a),n!==null&&mx(n),e.blockedOn=a,!1;n.shift()}return!0}function Sx(e,n,a){Vc(e)&&a.delete(n)}function jb(){bp=!1,Yr!==null&&Vc(Yr)&&(Yr=null),Zr!==null&&Vc(Zr)&&(Zr=null),Kr!==null&&Vc(Kr)&&(Kr=null),Zl.forEach(Sx),Kl.forEach(Sx)}function Xc(e,n){e.blockedOn===n&&(e.blockedOn=null,bp||(bp=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,jb)))}var kc=null;function yx(e){kc!==e&&(kc=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){kc===e&&(kc=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],c=e[n+2];if(typeof o!="function"){if(Mp(o||a)===null)continue;break}var f=ue(a);f!==null&&(e.splice(n,3),n-=3,ad(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function zo(e){function n(F){return Xc(F,e)}Yr!==null&&Xc(Yr,e),Zr!==null&&Xc(Zr,e),Kr!==null&&Xc(Kr,e),Zl.forEach(n),Kl.forEach(n);for(var a=0;a<Qr.length;a++){var o=Qr[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Qr.length&&(a=Qr[0],a.blockedOn===null);)xx(a),a.blockedOn===null&&Qr.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],x=c[In]||null;if(typeof f=="function")x||yx(a);else if(x){var w=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[In]||null)w=x.formAction;else if(Mp(c)!==null)continue}else w=x.action;typeof w=="function"?a[o+1]=w:(a.splice(o,3),o-=3),yx(a)}}}function Mx(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Ep(e){this._internalRoot=e}Wc.prototype.render=Ep.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=zi();dx(a,o,e,n,null,null)},Wc.prototype.unmount=Ep.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;dx(e.current,2,null,e,null,null),Cc(),n[R]=null}};function Wc(e){this._internalRoot=e}Wc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ca();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Qr.length&&n!==0&&n<Qr[a].priority;a++);Qr.splice(a,0,e),a===0&&xx(e)}};var bx=t.version;if(bx!=="19.3.1")throw Error(r(527,bx,"19.3.1"));Gt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var $b={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qc.isDisabled&&qc.supportsFiber)try{Kt=qc.inject($b),ae=qc}catch{}}return jl.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,o="",c=hv,f=dv,x=pv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=fx(e,1,!1,null,null,a,o,null,c,f,x,Mx),e[R]=n.current,tp(e),new Ep(n)},jl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var o=!1,c="",f=hv,x=dv,w=pv,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=fx(e,1,!0,n,a??null,o,c,F,f,x,w,Mx),n.context=hx(null),a=n.current,o=zi(),o=ls(o),c=Or(o),c.callback=null,Pr(a,c,o),a=o,n.current.lanes=a,sa(n,a),Ga(n),e[R]=n.current,tp(e),new Wc(n)},jl.version="19.3.1",jl}var Lx;function uE(){if(Lx)return Ap.exports;Lx=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),Ap.exports=lE(),Ap.exports}var cE=uE(),si=t0();function fE(){return Ze.voo_abi_version()>>>0}function hE(s,t,i){const r=Ze.voo_flight_store_clouds(s,t,i);if(r[2])throw an(r[1]);return an(r[0])}function dE(){const s=Ze.voo_flight_store_create();if(s[2])throw an(s[1]);return s[0]>>>0}function pE(s){Ze.voo_flight_store_dispose(s)}function mE(s){const t=Ze.voo_flight_store_drop_gift(s);if(t[2])throw an(t[1]);return an(t[0])}function gE(s,t,i){const r=Ze.voo_flight_store_falls(s,t,i);if(r[2])throw an(r[1]);return an(r[0])}function vE(s,t,i){const r=Ze.voo_flight_store_forest(s,t,i);if(r[2])throw an(r[1]);return an(r[0])}function _E(s,t,i,r,l){const u=Ze.voo_flight_store_frame(s,t,i,r,l);if(u[2])throw an(u[1]);return an(u[0])}function xE(s,t,i){const r=Ze.voo_flight_store_gate(s,t,i);if(r[2])throw an(r[1]);return an(r[0])}function SE(s,t,i){const r=Ze.voo_flight_store_grass(s,t,i);if(r[2])throw an(r[1]);return an(r[0])}function yE(s){const t=Ze.voo_flight_store_noise_texture(s);if(t[2])throw an(t[1]);return an(t[0])}function ME(s){const t=Ze.voo_flight_store_restart(s);if(t[2])throw an(t[1]);return an(t[0])}function bE(s,t){const i=Ze.voo_flight_store_set_seed(s,t);if(i[2])throw an(i[1]);return an(i[0])}function EE(s){const t=Ze.voo_flight_store_snapshot(s);if(t[2])throw an(t[1]);return an(t[0])}function TE(s){const t=Ze.voo_flight_store_spray(s);if(t[2])throw an(t[1]);return an(t[0])}function AE(s,t){const i=Ze.voo_flight_store_subscribe(s,t);if(i[2])throw an(i[1]);return i[0]>>>0}function wE(s,t,i,r){const l=Ze.voo_flight_store_terrain(s,t,i,r);if(l[2])throw an(l[1]);return an(l[0])}function RE(s,t,i){const r=Ze.voo_flight_store_town(s,t,i);if(r[2])throw an(r[1]);return an(r[0])}function Ox(s,t){Ze.voo_flight_store_unsubscribe(s,t)}function CE(s){const t=Ze.voo_flight_store_world(s);if(t[2])throw an(t[1]);return an(t[0])}function DE(){return{__proto__:null,"./vooya_app_bg.js":{__proto__:null,__wbg___wbindgen_boolean_get_fe2a24fdfdb4064f:function(t){const i=t,r=typeof i=="boolean"?i:void 0;return Np(r)?16777215:r?1:0},__wbg___wbindgen_number_get_769f3676dc20c1d7:function(t,i){const r=i,l=typeof r=="number"?r:void 0;Px().setFloat64(t+8,Np(l)?0:l,!0),Px().setInt32(t+0,!Np(l),!0)},__wbg___wbindgen_throw_5549492daedad139:function(t,i){throw new Error(zx(t,i))},__wbg_call_6ae20895a60069a2:function(){return Ix(function(t,i){return t.call(i)},arguments)},__wbg_new_48e1d86cfd30c8e7:function(){return new Object},__wbg_new_from_slice_0bc58e36f82a1b50:function(t,i){return new Uint8Array(LE(t,i))},__wbg_new_from_slice_170b9484b744c862:function(t,i){return new Float32Array(UE(t,i))},__wbg_set_991082a7a49971cf:function(){return Ix(function(t,i,r){return Reflect.set(t,i,r)},arguments)},__wbindgen_cast_0000000000000001:function(t){return t},__wbindgen_cast_0000000000000002:function(t,i){return zx(t,i)},__wbindgen_init_externref_table:function(){const t=Ze.__wbindgen_externrefs,i=t.grow(4);t.set(0,void 0),t.set(i+0,void 0),t.set(i+1,null),t.set(i+2,!0),t.set(i+3,!1)}}}}function NE(s){const t=Ze.__externref_table_alloc();return Ze.__wbindgen_externrefs.set(t,s),t}function UE(s,t){return s=s>>>0,OE().subarray(s/4,s/4+t)}function LE(s,t){return s=s>>>0,dy().subarray(s/1,s/1+t)}let zs=null;function Px(){return(zs===null||zs.buffer.detached===!0||zs.buffer.detached===void 0&&zs.buffer!==Ze.memory.buffer)&&(zs=new DataView(Ze.memory.buffer)),zs}let lu=null;function OE(){return(lu===null||lu.byteLength===0)&&(lu=new Float32Array(Ze.memory.buffer)),lu}function zx(s,t){return s=s>>>0,zE(s,t)}let uu=null;function dy(){return(uu===null||uu.byteLength===0)&&(uu=new Uint8Array(Ze.memory.buffer)),uu}function Ix(s,t){try{return s.apply(this,t)}catch(i){const r=NE(i);Ze.__wbindgen_exn_store(r)}}function Np(s){return s==null}function an(s){const t=Ze.__wbindgen_externrefs.get(s);return Ze.__externref_table_dealloc(s),t}let Cf=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Cf.decode();const PE=2146435072;let Up=0;function zE(s,t){return Up+=t,Up>=PE&&(Cf=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Cf.decode(),Up=t),Cf.decode(dy().subarray(s,s+t))}let Ze;function IE(s,t){return Ze=s.exports,zs=null,lu=null,uu=null,Ze.__wbindgen_start(),Ze}async function BE(s,t){if(typeof Response=="function"&&s instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(s,t)}catch(l){if(s.ok&&i(s.type)&&s.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",l);else throw l}const r=await s.arrayBuffer();return await WebAssembly.instantiate(r,t)}else{const r=await WebAssembly.instantiate(s,t);return r instanceof WebAssembly.Instance?{instance:r,module:s}:r}function i(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}async function FE(s){if(Ze!==void 0)return Ze;s!==void 0&&(Object.getPrototypeOf(s)===Object.prototype?{module_or_path:s}=s:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),s===void 0&&(s=new URL(""+new URL("vooya_app_bg-CGUQzhf9.wasm",import.meta.url).href,import.meta.url));const t=DE();(typeof s=="string"||typeof Request=="function"&&s instanceof Request||typeof URL=="function"&&s instanceof URL)&&(s=fetch(s));const{instance:i,module:r}=await BE(await s,t);return IE(i)}const Bx=1,Yc=new WeakMap;function HE(s){const t=Yc.get(s);if(t)return t;let i;try{i=Promise.resolve(s())}catch(r){return Promise.reject(r)}return Yc.set(s,i),i.catch(()=>{Yc.get(s)===i&&Yc.delete(s)}),i}function GE(s){if(s!==Bx)throw new Error(`Vooya ABI mismatch: compiler expects ${Bx}, but WASM provides ${String(s)}.`)}let Zc;async function VE(){return Zc||(Zc=HE(FE).then(()=>(GE(fE()),!0)).catch(s=>{throw Zc=void 0,s})),Zc}async function XE(){await VE();const s=dE(),t=new Map;return{getSnapshot(){return EE(s)},subscribe(i){const r=AE(s,i);return t.set(r,i),()=>{t.delete(r)&&Ox(s,r)}},world(...i){return CE(s,...i)},noise_texture(...i){return yE(s,...i)},terrain(...i){return wE(s,...i)},forest(...i){return vE(s,...i)},falls(...i){return gE(s,...i)},clouds(...i){return hE(s,...i)},gate(...i){return xE(s,...i)},grass(...i){return SE(s,...i)},spray(...i){return TE(s,...i)},town(...i){return RE(s,...i)},frame(...i){return _E(s,...i)},set_seed(...i){return bE(s,...i)},restart(...i){return ME(s,...i)},drop_gift(...i){return mE(s,...i)},dispose(){for(const i of t.keys())Ox(s,i);t.clear(),pE(s)}}}const e0="188",kE=0,Fx=1,WE=2,Df=1,qE=2,cu=3,Hs=0,xi=1,vi=2,Fs=0,pu=1,Ff=2,Hx=3,Gx=4,YE=5,Jo=100,ZE=101,KE=102,QE=103,JE=104,jE=200,$E=201,tT=202,eT=203,py=204,my=205,nT=206,iT=207,aT=208,rT=209,sT=210,oT=211,lT=212,uT=213,cT=214,fm=0,hm=1,dm=2,xu=3,pm=4,mm=5,gm=6,vm=7,gy=0,fT=1,hT=2,_r=0,vy=1,_y=2,xy=3,Sy=4,yy=5,My=6,by=7,Ey=300,ss=301,Gs=302,Nf=303,Uf=304,Hf=1e3,mr=1001,_m=1002,Nn=1003,Lp=1004,Vx=1005,_i=1006,dT=1007,Vs=1008,na=1009,Ty=1010,Ay=1011,Su=1012,n0=1013,Ya=1014,Hi=1015,Si=1016,i0=1017,a0=1018,el=1020,wy=35902,Ry=35899,Cy=1021,Dy=1022,Ma=1023,Sr=1026,pr=1027,r0=1028,s0=1029,Xs=1030,o0=1031,l0=1033,Lf=33776,Of=33777,Pf=33778,zf=33779,xm=35840,Sm=35841,ym=35842,Mm=35843,bm=36196,Em=37492,Tm=37496,Am=37488,wm=37489,Gf=37490,Rm=37491,Cm=37808,Dm=37809,Nm=37810,Um=37811,Lm=37812,Om=37813,Pm=37814,zm=37815,Im=37816,Bm=37817,Fm=37818,Hm=37819,Gm=37820,Vm=37821,Xm=36492,km=36494,Wm=36495,qm=36283,Ym=36284,Vf=36285,Zm=36286,pT=3200,Xx=0,mT=1,is="",ta="srgb",Xf="srgb-linear",kf="linear",cn="srgb",Op=7680,gT=519,vT=512,_T=513,xT=514,Ny=515,ST=516,yT=517,Uy=518,Ly=519,Oy=35044,MT=35048,kx="300 es",ba=2e3,Wf=2001;function bT(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function qf(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ET(){const s=qf("canvas");return s.style.display="block",s}const Wx={};function Yf(...s){const t="THREE."+s.shift();console.log(t,...s)}function Py(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function be(...s){s=Py(s);const t="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...s)}}function en(...s){s=Py(s);const t="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...s)}}function gr(...s){const t=s.join(" ");t in Wx||(Wx[t]=!0,be(...s))}function TT(s,t,i){return new Promise(function(r,l){function u(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:r()}}setTimeout(u,i)})}const AT={[fm]:fm,[dm]:gm,[pm]:pm,[xu]:mm,[hm]:hm,[gm]:dm,[vm]:vm,[mm]:xu};class Ys{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const l=r[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,t);t.target=null}}}const oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qx=1234567;const mu=Math.PI/180,yu=180/Math.PI;function yr(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(oi[s&255]+oi[s>>8&255]+oi[s>>16&255]+oi[s>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[i&63|128]+oi[i>>8&255]+"-"+oi[i>>16&255]+oi[i>>24&255]+oi[r&255]+oi[r>>8&255]+oi[r>>16&255]+oi[r>>24&255]).toLowerCase()}function Be(s,t,i){return Math.max(t,Math.min(i,s))}function u0(s,t){return(s%t+t)%t}function wT(s,t,i,r,l){return r+(s-t)*(l-r)/(i-t)}function RT(s,t,i){return s!==t?(i-s)/(t-s):0}function gu(s,t,i){return(1-i)*s+i*t}function CT(s,t,i,r){return gu(s,t,1-Math.exp(-i*r))}function DT(s,t=1){return t-Math.abs(u0(s,t*2)-t)}function NT(s,t,i){return s<=t?0:s>=i?1:(s=(s-t)/(i-t),s*s*(3-2*s))}function UT(s,t,i){return s<=t?0:s>=i?1:(s=(s-t)/(i-t),s*s*s*(s*(s*6-15)+10))}function LT(s,t){return s+Math.floor(Math.random()*(t-s+1))}function OT(s,t){return s+Math.random()*(t-s)}function PT(s){return s*(.5-Math.random())}function zT(s){s!==void 0&&(qx=s);let t=qx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function IT(s){return s*mu}function BT(s){return s*yu}function FT(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function HT(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Zf(s){return Math.pow(2,Math.floor(Math.log2(s)))}function GT(s,t,i,r,l){const u=Math.cos,h=Math.sin,d=u(i/2),p=h(i/2),m=u((t+r)/2),g=h((t+r)/2),v=u((t-r)/2),_=h((t-r)/2),S=u((r-t)/2),M=h((r-t)/2);switch(l){case"XYX":s.set(d*g,p*v,p*_,d*m);break;case"YZY":s.set(p*_,d*g,p*v,d*m);break;case"ZXZ":s.set(p*v,p*_,d*g,d*m);break;case"XZX":s.set(d*g,p*M,p*S,d*m);break;case"YXY":s.set(p*S,d*g,p*M,d*m);break;case"ZYZ":s.set(p*M,p*S,d*g,d*m);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function rh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function c0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const i=rh(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/i,-1)}function f0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const i=rh(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*i)}const Pp={DEG2RAD:mu,RAD2DEG:yu,generateUUID:yr,clamp:Be,euclideanModulo:u0,mapLinear:wT,inverseLerp:RT,lerp:gu,damp:CT,pingpong:DT,smoothstep:NT,smootherstep:UT,randInt:LT,randFloat:OT,randFloatSpread:PT,seededRandom:zT,degToRad:IT,radToDeg:BT,isPowerOfTwo:FT,ceilPowerOfTwo:HT,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:GT,normalize:f0,denormalize:c0},T0=class T0{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Be(this.x,t.x,i.x),this.y=Be(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Be(this.x,t,i),this.y=Be(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Be(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Be(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),u=this.x-t.x,h=this.y-t.y;return this.x=u*r-h*l+t.x,this.y=u*l+h*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};T0.prototype.isVector2=!0;let Bt=T0;class os{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,u,h,d){let p=r[l+0],m=r[l+1],g=r[l+2],v=r[l+3],_=u[h+0],S=u[h+1],M=u[h+2],A=u[h+3];if(v!==A||p!==_||m!==S||g!==M){let b=p*_+m*S+g*M+v*A;b<0&&(_=-_,S=-S,M=-M,A=-A,b=-b);let E=1-d;if(b<.9995){const U=Math.acos(b),O=Math.sin(U);E=Math.sin(E*U)/O,d=Math.sin(d*U)/O,p=p*E+_*d,m=m*E+S*d,g=g*E+M*d,v=v*E+A*d}else{p=p*E+_*d,m=m*E+S*d,g=g*E+M*d,v=v*E+A*d;const U=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=U,m*=U,g*=U,v*=U}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=v}static multiplyQuaternionsFlat(t,i,r,l,u,h){const d=r[l],p=r[l+1],m=r[l+2],g=r[l+3],v=u[h],_=u[h+1],S=u[h+2],M=u[h+3];return t[i]=d*M+g*v+p*S-m*_,t[i+1]=p*M+g*_+m*v-d*S,t[i+2]=m*M+g*S+d*_-p*v,t[i+3]=g*M-d*v-p*_-m*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,u=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(r/2),g=d(l/2),v=d(u/2),_=p(r/2),S=p(l/2),M=p(u/2);switch(h){case"XYZ":this._x=_*g*v+m*S*M,this._y=m*S*v-_*g*M,this._z=m*g*M+_*S*v,this._w=m*g*v-_*S*M;break;case"YXZ":this._x=_*g*v+m*S*M,this._y=m*S*v-_*g*M,this._z=m*g*M-_*S*v,this._w=m*g*v+_*S*M;break;case"ZXY":this._x=_*g*v-m*S*M,this._y=m*S*v+_*g*M,this._z=m*g*M+_*S*v,this._w=m*g*v-_*S*M;break;case"ZYX":this._x=_*g*v-m*S*M,this._y=m*S*v+_*g*M,this._z=m*g*M-_*S*v,this._w=m*g*v+_*S*M;break;case"YZX":this._x=_*g*v+m*S*M,this._y=m*S*v+_*g*M,this._z=m*g*M-_*S*v,this._w=m*g*v-_*S*M;break;case"XZY":this._x=_*g*v-m*S*M,this._y=m*S*v-_*g*M,this._z=m*g*M+_*S*v,this._w=m*g*v+_*S*M;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],g=i[6],v=i[10],_=r+d+v;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(g-p)*S,this._y=(u-m)*S,this._z=(h-l)*S}else if(r>d&&r>v){const S=2*Math.sqrt(1+r-d-v);this._w=(g-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(u+m)/S}else if(d>v){const S=2*Math.sqrt(1+d-r-v);this._w=(u-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+v-r-d);this._w=(h-l)/S,this._x=(u+m)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,u=t._z,h=t._w,d=i._x,p=i._y,m=i._z,g=i._w;return this._x=r*g+h*d+l*m-u*p,this._y=l*g+h*p+u*d-r*m,this._z=u*g+h*m+r*p-l*d,this._w=h*g-r*d-l*p-u*m,this._onChangeCallback(),this}slerp(t,i){let r=t._x,l=t._y,u=t._z,h=t._w,d=this.dot(t);d<0&&(r=-r,l=-l,u=-u,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),g=Math.sin(m);p=Math.sin(p*m)/g,i=Math.sin(i*m)/g,this._x=this._x*p+r*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+r*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const A0=class A0{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Yx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Yx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*r+u[6]*l,this.y=u[1]*i+u[4]*r+u[7]*l,this.z=u[2]*i+u[5]*r+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,u=t.elements,h=1/(u[3]*i+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*r+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*r+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*r+u[10]*l+u[14])*h,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,u=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*r),g=2*(d*i-u*l),v=2*(u*r-h*i);return this.x=i+p*m+h*v-d*g,this.y=r+p*g+d*m-u*v,this.z=l+p*v+u*g-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*r+u[8]*l,this.y=u[1]*i+u[5]*r+u[9]*l,this.z=u[2]*i+u[6]*r+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Be(this.x,t.x,i.x),this.y=Be(this.y,t.y,i.y),this.z=Be(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Be(this.x,t,i),this.y=Be(this.y,t,i),this.z=Be(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Be(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,u=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-r*p,this.z=r*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return zp.copy(this).projectOnVector(t),this.sub(zp)}reflect(t){return this.sub(zp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Be(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};A0.prototype.isVector3=!0;let V=A0;const zp=new V,Yx=new os,w0=class w0{constructor(t,i,r,l,u,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,u,h,d,p,m)}set(t,i,r,l,u,h,d,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=d,g[3]=i,g[4]=u,g[5]=p,g[6]=r,g[7]=h,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,u=this.elements,h=r[0],d=r[3],p=r[6],m=r[1],g=r[4],v=r[7],_=r[2],S=r[5],M=r[8],A=l[0],b=l[3],E=l[6],U=l[1],O=l[4],C=l[7],z=l[2],N=l[5],y=l[8];return u[0]=h*A+d*U+p*z,u[3]=h*b+d*O+p*N,u[6]=h*E+d*C+p*y,u[1]=m*A+g*U+v*z,u[4]=m*b+g*O+v*N,u[7]=m*E+g*C+v*y,u[2]=_*A+S*U+M*z,u[5]=_*b+S*O+M*N,u[8]=_*E+S*C+M*y,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8];return i*h*g-i*d*m-r*u*g+r*d*p+l*u*m-l*h*p}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8],v=g*h-d*m,_=d*p-g*u,S=m*u-h*p,M=i*v+r*_+l*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/M;return t[0]=v*A,t[1]=(l*m-g*r)*A,t[2]=(d*r-l*h)*A,t[3]=_*A,t[4]=(g*i-l*p)*A,t[5]=(l*u-d*i)*A,t[6]=S*A,t[7]=(r*p-m*i)*A,t[8]=(h*i-r*u)*A,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(r*p,r*m,-r*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ip.makeScale(t,i)),this}rotate(t){return gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ip.makeRotation(-t)),this}translate(t,i){return gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ip.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};w0.prototype.isMatrix3=!0;let Ce=w0;const Ip=new Ce,Zx=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kx=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function VT(){const s={enabled:!0,workingColorSpace:Xf,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===cn&&(l.r=xr(l.r),l.g=xr(l.g),l.b=xr(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===cn&&(l.r=$o(l.r),l.g=$o(l.g),l.b=$o(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===is?kf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Xf]:{primaries:t,whitePoint:r,transfer:kf,toXYZ:Zx,fromXYZ:Kx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ta},outputColorSpaceConfig:{drawingBufferColorSpace:ta}},[ta]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:Zx,fromXYZ:Kx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ta}}}),s}const Ye=VT();function xr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $o(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Io;class XT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Io===void 0&&(Io=qf("canvas")),Io.width=t.width,Io.height=t.height;const l=Io.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),r=Io}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=qf("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=xr(u[h]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(xr(i[r]/255)*255):i[r]=xr(i[r]);return{data:i,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let kT=0;class h0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kT++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Bp(l[h].image)):u.push(Bp(l[h]))}else u=Bp(l);r.url=u}return i||(t.images[this.uuid]=r),r}}function Bp(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?XT.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}let WT=0;const Fp=new V;class yi extends Ys{constructor(t=yi.DEFAULT_IMAGE,i=yi.DEFAULT_MAPPING,r=mr,l=mr,u=_i,h=Vs,d=Ma,p=na,m=yi.DEFAULT_ANISOTROPY,g=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WT++}),this.uuid=yr(),this.name="",this.source=new h0(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fp).x}get height(){return this.source.getSize(Fp).y}get depth(){return this.source.getSize(Fp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){be(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){be(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ey)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hf:t.x=t.x-Math.floor(t.x);break;case mr:t.x=t.x<0?0:1;break;case _m:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hf:t.y=t.y-Math.floor(t.y);break;case mr:t.y=t.y<0?0:1;break;case _m:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=Ey;yi.DEFAULT_ANISOTROPY=1;const R0=class R0{constructor(t=0,i=0,r=0,l=1){this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,u=this.w,h=t.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const i=Be(t.w,-1,1);this.w=2*Math.acos(i);const r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,l,u;const p=t.elements,m=p[0],g=p[4],v=p[8],_=p[1],S=p[5],M=p[9],A=p[2],b=p[6],E=p[10];if(Math.abs(g-_)<.01&&Math.abs(v-A)<.01&&Math.abs(M-b)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+A)<.1&&Math.abs(M+b)<.1&&Math.abs(m+S+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,C=(S+1)/2,z=(E+1)/2,N=(g+_)/4,y=(v+A)/4,D=(M+b)/4;return O>C&&O>z?O<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(O),l=N/r,u=y/r):C>z?C<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),r=N/l,u=D/l):z<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),r=y/u,l=D/u),this.set(r,l,u,i),this}let U=Math.sqrt((b-M)*(b-M)+(v-A)*(v-A)+(_-g)*(_-g));return Math.abs(U)<.001&&(U=1),this.x=(b-M)/U,this.y=(v-A)/U,this.z=(_-g)/U,this.w=Math.acos((m+S+E-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Be(this.x,t.x,i.x),this.y=Be(this.y,t.y,i.y),this.z=Be(this.z,t.z,i.z),this.w=Be(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Be(this.x,t,i),this.y=Be(this.y,t,i),this.z=Be(this.z,t,i),this.w=Be(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Be(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};R0.prototype.isVector4=!0;let Mn=R0;class qT extends Ys{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new Mn(0,0,t,i),this.scissorTest=!1,this.viewport=new Mn(0,0,t,i),this.textures=[];const l=r.count;for(let u=0;u<l;u++)this.textures[u]=new yi({width:t,height:i,depth:r.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let u=0,h=this.textures.length;u<h;u++){const d=this.textures[u],p=d.images?d.images[0]:d.image;p.width=t,p.height=i,p.depth=r,d.isData3DTexture!==!0&&(d.isArrayTexture=p.depth>1)}const l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=t,l.image.height=i,l.image.depth=r),this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new h0(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends qT{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class zy extends yi{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class YT extends yi{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ah=class ah{constructor(t,i,r,l,u,h,d,p,m,g,v,_,S,M,A,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,u,h,d,p,m,g,v,_,S,M,A,b)}set(t,i,r,l,u,h,d,p,m,g,v,_,S,M,A,b){const E=this.elements;return E[0]=t,E[4]=i,E[8]=r,E[12]=l,E[1]=u,E[5]=h,E[9]=d,E[13]=p,E[2]=m,E[6]=g,E[10]=v,E[14]=_,E[3]=S,E[7]=M,E[11]=A,E[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ah().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,r=t.elements,l=1/Bo.setFromMatrixColumn(t,0).length(),u=1/Bo.setFromMatrixColumn(t,1).length(),h=1/Bo.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*u,i[5]=r[5]*u,i[6]=r[6]*u,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,u=t.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),m=Math.sin(l),g=Math.cos(u),v=Math.sin(u);if(t.order==="XYZ"){const _=h*g,S=h*v,M=d*g,A=d*v;i[0]=p*g,i[4]=-p*v,i[8]=m,i[1]=S+M*m,i[5]=_-A*m,i[9]=-d*p,i[2]=A-_*m,i[6]=M+S*m,i[10]=h*p}else if(t.order==="YXZ"){const _=p*g,S=p*v,M=m*g,A=m*v;i[0]=_+A*d,i[4]=M*d-S,i[8]=h*m,i[1]=h*v,i[5]=h*g,i[9]=-d,i[2]=S*d-M,i[6]=A+_*d,i[10]=h*p}else if(t.order==="ZXY"){const _=p*g,S=p*v,M=m*g,A=m*v;i[0]=_-A*d,i[4]=-h*v,i[8]=M+S*d,i[1]=S+M*d,i[5]=h*g,i[9]=A-_*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const _=h*g,S=h*v,M=d*g,A=d*v;i[0]=p*g,i[4]=M*m-S,i[8]=_*m+A,i[1]=p*v,i[5]=A*m+_,i[9]=S*m-M,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const _=h*p,S=h*m,M=d*p,A=d*m;i[0]=p*g,i[4]=A-_*v,i[8]=M*v+S,i[1]=v,i[5]=h*g,i[9]=-d*g,i[2]=-m*g,i[6]=S*v+M,i[10]=_-A*v}else if(t.order==="XZY"){const _=h*p,S=h*m,M=d*p,A=d*m;i[0]=p*g,i[4]=-v,i[8]=m*g,i[1]=_*v+A,i[5]=h*g,i[9]=S*v-M,i[2]=M*v-S,i[6]=d*g,i[10]=A*v+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ZT,t,KT)}lookAt(t,i,r){const l=this.elements;return Bi.subVectors(t,i),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),jr.crossVectors(r,Bi),jr.lengthSq()===0&&(Math.abs(r.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),jr.crossVectors(r,Bi)),jr.normalize(),Kc.crossVectors(Bi,jr),l[0]=jr.x,l[4]=Kc.x,l[8]=Bi.x,l[1]=jr.y,l[5]=Kc.y,l[9]=Bi.y,l[2]=jr.z,l[6]=Kc.z,l[10]=Bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,u=this.elements,h=r[0],d=r[4],p=r[8],m=r[12],g=r[1],v=r[5],_=r[9],S=r[13],M=r[2],A=r[6],b=r[10],E=r[14],U=r[3],O=r[7],C=r[11],z=r[15],N=l[0],y=l[4],D=l[8],G=l[12],B=l[1],Z=l[5],Q=l[9],k=l[13],J=l[2],it=l[6],K=l[10],W=l[14],lt=l[3],ot=l[7],ht=l[11],Ut=l[15];return u[0]=h*N+d*B+p*J+m*lt,u[4]=h*y+d*Z+p*it+m*ot,u[8]=h*D+d*Q+p*K+m*ht,u[12]=h*G+d*k+p*W+m*Ut,u[1]=g*N+v*B+_*J+S*lt,u[5]=g*y+v*Z+_*it+S*ot,u[9]=g*D+v*Q+_*K+S*ht,u[13]=g*G+v*k+_*W+S*Ut,u[2]=M*N+A*B+b*J+E*lt,u[6]=M*y+A*Z+b*it+E*ot,u[10]=M*D+A*Q+b*K+E*ht,u[14]=M*G+A*k+b*W+E*Ut,u[3]=U*N+O*B+C*J+z*lt,u[7]=U*y+O*Z+C*it+z*ot,u[11]=U*D+O*Q+C*K+z*ht,u[15]=U*G+O*k+C*W+z*Ut,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],u=t[12],h=t[1],d=t[5],p=t[9],m=t[13],g=t[2],v=t[6],_=t[10],S=t[14],M=t[3],A=t[7],b=t[11],E=t[15],U=p*S-m*_,O=d*S-m*v,C=d*_-p*v,z=h*S-m*g,N=h*_-p*g,y=h*v-d*g;return i*(A*U-b*O+E*C)-r*(M*U-b*z+E*N)+l*(M*O-A*z+E*y)-u*(M*C-A*N+b*y)}determinantAffine(){const t=this.elements,i=t[0],r=t[4],l=t[8],u=t[1],h=t[5],d=t[9],p=t[2],m=t[6],g=t[10];return i*(h*g-d*m)-r*(u*g-d*p)+l*(u*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8],v=t[9],_=t[10],S=t[11],M=t[12],A=t[13],b=t[14],E=t[15],U=i*d-r*h,O=i*p-l*h,C=i*m-u*h,z=r*p-l*d,N=r*m-u*d,y=l*m-u*p,D=g*A-v*M,G=g*b-_*M,B=g*E-S*M,Z=v*b-_*A,Q=v*E-S*A,k=_*E-S*b,J=U*k-O*Q+C*Z+z*B-N*G+y*D;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const it=1/J;return t[0]=(d*k-p*Q+m*Z)*it,t[1]=(l*Q-r*k-u*Z)*it,t[2]=(A*y-b*N+E*z)*it,t[3]=(_*N-v*y-S*z)*it,t[4]=(p*B-h*k-m*G)*it,t[5]=(i*k-l*B+u*G)*it,t[6]=(b*C-M*y-E*O)*it,t[7]=(g*y-_*C+S*O)*it,t[8]=(h*Q-d*B+m*D)*it,t[9]=(r*B-i*Q-u*D)*it,t[10]=(M*N-A*C+E*U)*it,t[11]=(v*C-g*N-S*U)*it,t[12]=(d*G-h*Z-p*D)*it,t[13]=(i*Z-r*G+l*D)*it,t[14]=(A*O-M*z-b*U)*it,t[15]=(g*z-v*O+_*U)*it,this}scale(t){const i=this.elements,r=t.x,l=t.y,u=t.z;return i[0]*=r,i[4]*=l,i[8]*=u,i[1]*=r,i[5]*=l,i[9]*=u,i[2]*=r,i[6]*=l,i[10]*=u,i[3]*=r,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),u=1-r,h=t.x,d=t.y,p=t.z,m=u*h,g=u*d;return this.set(m*h+r,m*d-l*p,m*p+l*d,0,m*d+l*p,g*d+r,g*p-l*h,0,m*p-l*d,g*p+l*h,u*p*p+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,u,h){return this.set(1,r,u,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,g=h+h,v=d+d,_=u*m,S=u*g,M=u*v,A=h*g,b=h*v,E=d*v,U=p*m,O=p*g,C=p*v,z=r.x,N=r.y,y=r.z;return l[0]=(1-(A+E))*z,l[1]=(S+C)*z,l[2]=(M-O)*z,l[3]=0,l[4]=(S-C)*N,l[5]=(1-(_+E))*N,l[6]=(b+U)*N,l[7]=0,l[8]=(M+O)*y,l[9]=(b-U)*y,l[10]=(1-(_+A))*y,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return r.set(1,1,1),i.identity(),this;let h=Bo.set(l[0],l[1],l[2]).length();const d=Bo.set(l[4],l[5],l[6]).length(),p=Bo.set(l[8],l[9],l[10]).length();u<0&&(h=-h),va.copy(this);const m=1/h,g=1/d,v=1/p;return va.elements[0]*=m,va.elements[1]*=m,va.elements[2]*=m,va.elements[4]*=g,va.elements[5]*=g,va.elements[6]*=g,va.elements[8]*=v,va.elements[9]*=v,va.elements[10]*=v,i.setFromRotationMatrix(va),r.x=h,r.y=d,r.z=p,this}makePerspective(t,i,r,l,u,h,d=ba,p=!1){const m=this.elements,g=2*u/(i-t),v=2*u/(r-l),_=(i+t)/(i-t),S=(r+l)/(r-l);let M,A;if(p)M=u/(h-u),A=h*u/(h-u);else if(d===ba)M=-(h+u)/(h-u),A=-2*h*u/(h-u);else if(d===Wf)M=-h/(h-u),A=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=v,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,r,l,u,h,d=ba,p=!1){const m=this.elements,g=2/(i-t),v=2/(r-l),_=-(i+t)/(i-t),S=-(r+l)/(r-l);let M,A;if(p)M=1/(h-u),A=h/(h-u);else if(d===ba)M=-2/(h-u),A=-(h+u)/(h-u);else if(d===Wf)M=-1/(h-u),A=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=0,m[12]=_,m[1]=0,m[5]=v,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=M,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};ah.prototype.isMatrix4=!0;let fn=ah;const Bo=new V,va=new fn,ZT=new V(0,0,0),KT=new V(1,1,1),jr=new V,Kc=new V,Bi=new V,Qx=new fn,Jx=new os;class ks{constructor(t=0,i=0,r=0,l=ks.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],g=l[9],v=l[2],_=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Be(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Be(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,S),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Qx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qx,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Jx.setFromEuler(this),this.setFromQuaternion(Jx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ks.DEFAULT_ORDER="XYZ";class Iy{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let QT=0;const jx=new V,Fo=new os,lr=new fn,Qc=new V,$l=new V,JT=new V,jT=new os,$x=new V(1,0,0),tS=new V(0,1,0),eS=new V(0,0,1),nS={type:"added"},$T={type:"removed"},Ho={type:"childadded",child:null},Hp={type:"childremoved",child:null};let Gp=!0,Vp=!0;class Ea extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QT++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ea.DEFAULT_UP.clone();const t=new V,i=new ks,r=new os,l=new V(1,1,1);function u(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(u),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new fn},normalMatrix:{value:new Ce}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=Gp,this.matrixWorldAutoUpdate=Vp,this.matrixWorldNeedsUpdate=!1,this.layers=new Iy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Fo.setFromAxisAngle(t,i),this.quaternion.multiply(Fo),this}rotateOnWorldAxis(t,i){return Fo.setFromAxisAngle(t,i),this.quaternion.premultiply(Fo),this}rotateX(t){return this.rotateOnAxis($x,t)}rotateY(t){return this.rotateOnAxis(tS,t)}rotateZ(t){return this.rotateOnAxis(eS,t)}translateOnAxis(t,i){return jx.copy(t).applyQuaternion(this.quaternion),this.position.add(jx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis($x,t)}translateY(t){return this.translateOnAxis(tS,t)}translateZ(t){return this.translateOnAxis(eS,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Qc.copy(t):Qc.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),$l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt($l,Qc,this.up):lr.lookAt(Qc,$l,this.up),this.quaternion.setFromRotationMatrix(lr),l&&(lr.extractRotation(l.matrixWorld),Fo.setFromRotationMatrix(lr),this.quaternion.premultiply(Fo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(en("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nS),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null):en("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent($T),Hp.child=t,this.dispatchEvent(Hp),Hp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),lr.multiply(t.parent.matrixWorld)),t.applyMatrix4(lr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nS),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($l,t,JT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($l,jT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,r=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*r-u[8]*l,u[13]+=r-u[1]*i-u[5]*r-u[9]*l,u[14]+=l-u[2]*i-u[6]*r-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const u=this.children;for(let h=0,d=u.length;h<d;h++)u[h].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];u(t.shapes,v)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(t.materials,this.material[p]));l.material=d}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),g=h(t.images),v=h(t.shapes),_=h(t.skeletons),S=h(t.animations),M=h(t.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),_.length>0&&(r.skeletons=_),S.length>0&&(r.animations=S),M.length>0&&(r.nodes=M)}return r.object=l,r;function h(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gp}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gp=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vp=t}}Ea.DEFAULT_UP=new V(0,1,0);class vr extends Ea{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tA={type:"move"};class Xp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const A of t.hand.values()){const b=i.getJointPose(A,r),E=this._getHandJoint(m,A);b!==null&&(E.matrix.fromArray(b.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=b.radius),E.visible=b!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],_=g.position.distanceTo(v.position),S=.02,M=.005;m.inputState.pinching&&_>S+M?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&_<=S-M&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,r),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(tA)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new vr;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const By={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_a={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function kp(s,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(t-s)*6*i:i<1/2?t:i<2/3?s+(t-s)*6*(2/3-i):s}class Ne{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ta){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.colorSpaceToWorking(this,i),this}setRGB(t,i,r,l=Ye.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ye.colorSpaceToWorking(this,l),this}setHSL(t,i,r,l=Ye.workingColorSpace){if(t=u0(t,1),i=Be(i,0,1),r=Be(r,0,1),i===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+i):r+i-r*i,h=2*r-u;this.r=kp(h,u,t+1/3),this.g=kp(h,u,t),this.b=kp(h,u,t-1/3)}return Ye.colorSpaceToWorking(this,l),this}setStyle(t,i=ta){function r(u){u!==void 0&&parseFloat(u)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:be("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ta){const r=By[t.toLowerCase()];return r!==void 0?this.setHex(r,i):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}copyLinearToSRGB(t){return this.r=$o(t.r),this.g=$o(t.g),this.b=$o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ta){return Ye.workingToColorSpace(li.copy(this),t),Math.round(Be(li.r*255,0,255))*65536+Math.round(Be(li.g*255,0,255))*256+Math.round(Be(li.b*255,0,255))}getHexString(t=ta){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ye.workingColorSpace){Ye.workingToColorSpace(li.copy(this),i);const r=li.r,l=li.g,u=li.b,h=Math.max(r,l,u),d=Math.min(r,l,u);let p,m;const g=(d+h)/2;if(d===h)p=0,m=0;else{const v=h-d;switch(m=g<=.5?v/(h+d):v/(2-h-d),h){case r:p=(l-u)/v+(l<u?6:0);break;case l:p=(u-r)/v+2;break;case u:p=(r-l)/v+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=Ye.workingColorSpace){return Ye.workingToColorSpace(li.copy(this),i),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=ta){Ye.workingToColorSpace(li.copy(this),t);const i=li.r,r=li.g,l=li.b;return t!==ta?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(_a),this.setHSL(_a.h+t,_a.s+i,_a.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(_a),t.getHSL(Ns),_a.s===0&&(_a.h=Ns.h),Ns.s===0&&(Ns.h=_a.h);const r=gu(_a.h,Ns.h,i),l=gu(_a.s,Ns.s,i),u=gu(_a.l,Ns.l,i);return this.setHSL(r,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*r+u[6]*l,this.g=u[1]*i+u[4]*r+u[7]*l,this.b=u[2]*i+u[5]*r+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const li=new Ne;Ne.NAMES=By;class Fy extends Ea{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ks,this.environmentIntensity=1,this.environmentRotation=new ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const xa=new V,ur=new V,Wp=new V,cr=new V,Go=new V,Vo=new V,iS=new V,qp=new V,Yp=new V,Zp=new V,Kp=new Mn,Qp=new Mn,Jp=new Mn;class as{constructor(t=new V,i=new V,r=new V){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),xa.subVectors(t,i),l.cross(xa);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,r,l,u){xa.subVectors(l,i),ur.subVectors(r,i),Wp.subVectors(t,i);const h=xa.dot(xa),d=xa.dot(ur),p=xa.dot(Wp),m=ur.dot(ur),g=ur.dot(Wp),v=h*m-d*d;if(v===0)return u.set(0,0,0),null;const _=1/v,S=(m*p-d*g)*_,M=(h*g-d*p)*_;return u.set(1-S-M,M,S)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(t,i,r,l,u,h,d,p){return this.getBarycoord(t,i,r,l,cr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,cr.x),p.addScaledVector(h,cr.y),p.addScaledVector(d,cr.z),p)}static getInterpolatedAttribute(t,i,r,l,u,h){return Kp.setScalar(0),Qp.setScalar(0),Jp.setScalar(0),Kp.fromBufferAttribute(t,i),Qp.fromBufferAttribute(t,r),Jp.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Kp,u.x),h.addScaledVector(Qp,u.y),h.addScaledVector(Jp,u.z),h}static isFrontFacing(t,i,r,l){return xa.subVectors(r,i),ur.subVectors(t,i),xa.cross(ur).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xa.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),xa.cross(ur).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return as.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return as.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,u){return as.getInterpolation(t,this.a,this.b,this.c,i,r,l,u)}containsPoint(t){return as.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return as.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,u=this.c;let h,d;Go.subVectors(l,r),Vo.subVectors(u,r),qp.subVectors(t,r);const p=Go.dot(qp),m=Vo.dot(qp);if(p<=0&&m<=0)return i.copy(r);Yp.subVectors(t,l);const g=Go.dot(Yp),v=Vo.dot(Yp);if(g>=0&&v<=g)return i.copy(l);const _=p*v-g*m;if(_<=0&&p>=0&&g<=0&&p-g>0)return h=p/(p-g),i.copy(r).addScaledVector(Go,h);Zp.subVectors(t,u);const S=Go.dot(Zp),M=Vo.dot(Zp);if(M>=0&&S<=M)return i.copy(u);const A=S*m-p*M;if(A<=0&&m>=0&&M<=0)return d=m/(m-M),i.copy(r).addScaledVector(Vo,d);const b=g*M-S*v;if(b<=0&&v-g>=0&&S-M>=0)return iS.subVectors(u,l),d=(v-g)/(v-g+(S-M)),i.copy(l).addScaledVector(iS,d);const E=1/(b+A+_);return h=A*E,d=_*E,i.copy(r).addScaledVector(Go,h).addScaledVector(Vo,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Zs{constructor(t=new V(1/0,1/0,1/0),i=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(Sa.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(Sa.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=Sa.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const u=r.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,d=u.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Sa):Sa.fromBufferAttribute(u,h),Sa.applyMatrix4(t.matrixWorld),this.expandByPoint(Sa);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Jc.copy(r.boundingBox)),Jc.applyMatrix4(t.matrixWorld),this.union(Jc)}const l=t.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Sa),Sa.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tu),jc.subVectors(this.max,tu),Xo.subVectors(t.a,tu),ko.subVectors(t.b,tu),Wo.subVectors(t.c,tu),!jp(eA,Xo,ko,Wo,jc)))return!1;$r.subVectors(ko,Xo),ts.subVectors(Wo,ko),Us.subVectors(Xo,Wo);let i=[0,-$r.z,$r.y,0,-ts.z,ts.y,0,-Us.z,Us.y,$r.z,0,-$r.x,ts.z,0,-ts.x,Us.z,0,-Us.x,-$r.y,$r.x,0,-ts.y,ts.x,0,-Us.y,Us.x,0];return jp(i,Xo,ko,Wo,jc)?($c.crossVectors($r,ts),i=[$c.x,$c.y,$c.z],jp(i,Xo,ko,Wo,jc)):!1}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sa).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sa).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fr=[new V,new V,new V,new V,new V,new V,new V,new V],Sa=new V,Jc=new Zs,Xo=new V,ko=new V,Wo=new V,$r=new V,ts=new V,Us=new V,tu=new V,jc=new V,$c=new V,Ls=new V,eA=[1,0,0,0,1,0,0,0,1];function jp(s,t,i,r,l){for(let u=0,h=s.length-3;u<=h;u+=3){Ls.fromArray(s,u);const d=l.x*Math.abs(Ls.x)+l.y*Math.abs(Ls.y)+l.z*Math.abs(Ls.z),p=t.dot(Ls),m=i.dot(Ls),g=r.dot(Ls);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const Vn=new V,tf=new Bt;let nA=0;class jn extends Ys{constructor(t,i,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nA++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=Oy,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)tf.fromBufferAttribute(this,i),tf.applyMatrix3(t),this.setXY(i,tf.x,tf.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Vn.fromBufferAttribute(this,i),Vn.applyMatrix3(t),this.setXYZ(i,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)Vn.fromBufferAttribute(this,i),Vn.applyMatrix4(t),this.setXYZ(i,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Vn.fromBufferAttribute(this,i),Vn.applyNormalMatrix(t),this.setXYZ(i,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Vn.fromBufferAttribute(this,i),Vn.transformDirection(t),this.setXYZ(i,Vn.x,Vn.y,Vn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,u){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l),u=this._normalize(u)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):c0(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):f0(t,this.array)}}class Hy extends jn{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Gy extends jn{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class nn extends jn{constructor(t,i,r){super(new Float32Array(t),i,r)}}const iA=new Zs,eu=new V,$p=new V;class Ks{constructor(t=new V,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):iA.setFromPoints(t).getCenter(r);let l=0;for(let u=0,h=t.length;u<h;u++)l=Math.max(l,r.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eu.subVectors(t,this.center);const i=eu.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(eu,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($p.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eu.copy(t.center).add($p)),this.expandByPoint(eu.copy(t.center).sub($p))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let aA=0;const $i=new fn,tm=new Ea,qo=new V,Fi=new Zs,nu=new Zs,Va=new V,ef=new V,nf=new V;class bn extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aA++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bT(t)?Gy:Hy)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new Ce().getNormalMatrix(t);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,i,r){return $i.makeTranslation(t,i,r),this.applyMatrix4($i),this}scale(t,i,r){return $i.makeScale(t,i,r),this.applyMatrix4($i),this}lookAt(t){return tm.lookAt(t),tm.updateMatrix(),this.applyMatrix4(tm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qo).negate(),this.translate(qo.x,qo.y,qo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new nn(r,3))}else{const r=Math.min(t.length,i.count);for(let l=0;l<r;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){en("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const u=i[r];Fi.setFromBufferAttribute(u),this.morphTargetsRelative?(ef.addVectors(this.boundingBox.min,Fi.min),nf.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ef),this.boundingBox.expandByPoint(nf)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&en('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){en("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const r=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];nu.setFromBufferAttribute(d),this.morphTargetsRelative?(ef.addVectors(Fi.min,nu.min),nf.addVectors(Fi.max,nu.max),Fi.expandByPoint(ef),Fi.expandByPoint(nf)):(Fi.expandByPoint(nu.min),Fi.expandByPoint(nu.max))}Fi.getCenter(r);let l=0;for(let u=0,h=t.count;u<h;u++)Va.fromBufferAttribute(t,u),l=Math.max(l,r.distanceToSquared(Va));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)Va.fromBufferAttribute(d,m),p&&(qo.fromBufferAttribute(t,m),Va.add(qo)),l=Math.max(l,r.distanceToSquared(Va))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&en('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){en("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,u=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==r.count)&&(h=new jn(new Float32Array(4*r.count),4),this.setAttribute("tangent",h));const d=[],p=[],m=new Uint8Array(r.count);for(let G=0;G<r.count;G++)d[G]=new V,p[G]=new V;const g=new V,v=new V,_=new V,S=new Bt,M=new Bt,A=new Bt,b=new V,E=new V;function U(G,B,Z){m[G]=m[B]=m[Z]=1,g.fromBufferAttribute(r,G),v.fromBufferAttribute(r,B),_.fromBufferAttribute(r,Z),S.fromBufferAttribute(u,G),M.fromBufferAttribute(u,B),A.fromBufferAttribute(u,Z),v.sub(g),_.sub(g),M.sub(S),A.sub(S);const Q=1/(M.x*A.y-A.x*M.y);isFinite(Q)&&(b.copy(v).multiplyScalar(A.y).addScaledVector(_,-M.y).multiplyScalar(Q),E.copy(_).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(Q),d[G].add(b),d[B].add(b),d[Z].add(b),p[G].add(E),p[B].add(E),p[Z].add(E))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let G=0,B=O.length;G<B;++G){const Z=O[G],Q=Z.start,k=Z.count;for(let J=Q,it=Math.min(t.count,Q+k);J<it;J+=3)U(t.getX(J+0),t.getX(J+1),t.getX(J+2))}const C=new V,z=new V,N=new V,y=new V;function D(G){N.fromBufferAttribute(l,G),y.copy(N);const B=d[G];C.copy(B),C.sub(N.multiplyScalar(N.dot(B))).normalize(),C.lengthSq()===0&&(Math.abs(y.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(y,C).normalize()),z.crossVectors(y,B);const Q=z.dot(p[G])<0?-1:1;h.setXYZW(G,C.x,C.y,C.z,Q)}for(let G=0,B=r.count;G<B;++G)m[G]&&D(G);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new jn(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let _=0,S=r.count;_<S;_++)r.setXYZ(_,0,0,0);const l=new V,u=new V,h=new V,d=new V,p=new V,m=new V,g=new V,v=new V;if(t)for(let _=0,S=t.count;_<S;_+=3){const M=t.getX(_+0),A=t.getX(_+1),b=t.getX(_+2);l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),g.subVectors(h,u),v.subVectors(l,u),g.cross(v),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,b),d.add(g),p.add(g),m.add(g),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(A,p.x,p.y,p.z),r.setXYZ(b,m.x,m.y,m.z)}else for(let _=0,S=i.count;_<S;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),g.subVectors(h,u),v.subVectors(l,u),g.cross(v),r.setXYZ(_+0,g.x,g.y,g.z),r.setXYZ(_+1,g.x,g.y,g.z),r.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Va.fromBufferAttribute(t,i),Va.normalize(),t.setXYZ(i,Va.x,Va.y,Va.z)}toNonIndexed(){function t(d,p){const m=d.array,g=d.itemSize,v=d.normalized,_=new m.constructor(p.length*g);let S=0,M=0;for(let A=0,b=p.length;A<b;A++){d.isInterleavedBufferAttribute?S=p[A]*d.data.stride+d.offset:S=p[A]*g;for(let E=0;E<g;E++)_[M++]=m[S++]}return new jn(_,g,v)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new bn,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,r);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let g=0,v=m.length;g<v;g++){const _=m[g],S=t(_,r);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,_=m.length;v<_;v++){const S=m[v];g.push(S.toJSON(t.data))}g.length>0&&(l[p]=g,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const u=t.morphAttributes;for(const m in u){const g=[],v=u[m];for(let _=0,S=v.length;_<S;_++)g.push(v[_].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,g=h.length;m<g;m++){const v=h[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vy{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=Oy,this.updateRanges=[],this.version=0,this.uuid=yr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,r){t*=this.stride,r*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[t+l]=i.array[r+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=aS(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=this.array.slice(0).buffer);const r=new this.array.constructor(t.arrayBuffers[i]),l=new this.constructor(r,this.stride);return l.setUsage(this.usage),l}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=aS(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const r={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}}function aS(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=yr()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const mi=new V;class Is{constructor(t,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=l,this._normalizationScale=t!==void 0?rh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)mi.fromBufferAttribute(this,i),mi.applyMatrix4(t),this.setXYZ(i,mi.x,mi.y,mi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)mi.fromBufferAttribute(this,i),mi.applyNormalMatrix(t),this.setXYZ(i,mi.x,mi.y,mi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)mi.fromBufferAttribute(this,i),mi.transformDirection(t),this.setXYZ(i,mi.x,mi.y,mi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=l,this}setXYZW(t,i,r,l,u){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l),u=this._normalize(u)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=l,this.data.array[t+3]=u,this}clone(t){if(t===void 0){Yf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new jn(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Is(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):c0(t,this.data.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):f0(t,this.data.array)}}const em=new V,rA=new V,sA=new Ce;class ns{constructor(t=new V(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=em.subVectors(r,i).cross(rA.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,r=!0){const l=t.delta(em),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/u;return r===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||sA.getNormalMatrix(t),l=this.coplanarPoint(em).applyMatrix4(t),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let oA=0;class ol extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oA++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=pu,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=py,this.blendDst=my,this.blendEquation=Jo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=xu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Op,this.stencilZFail=Op,this.stencilZPass=Op,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){be(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){be(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector2&&r&&r.isVector2||l&&l.isEuler&&r&&r.isEuler||l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(t.textures),h=l(t.images);u.length>0&&(r.textures=u),h.length>0&&(r.images=h)}return r}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new ns().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Bt().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=i[u].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const hr=new V,nm=new V,af=new V,rf=new V;class d0{constructor(t=new V,i=new V(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hr)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=hr.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(hr.copy(this.origin).addScaledVector(this.direction,i),hr.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){nm.copy(t).add(i).multiplyScalar(.5),af.copy(i).sub(t).normalize(),rf.copy(this.origin).sub(nm);const u=t.distanceTo(i)*.5,h=-this.direction.dot(af),d=rf.dot(this.direction),p=-rf.dot(af),m=rf.lengthSq(),g=Math.abs(1-h*h);let v,_,S,M;if(g>0)if(v=h*p-d,_=h*d-p,M=u*g,v>=0)if(_>=-M)if(_<=M){const A=1/g;v*=A,_*=A,S=v*(v+h*_+2*d)+_*(h*v+_+2*p)+m}else _=u,v=Math.max(0,-(h*_+d)),S=-v*v+_*(_+2*p)+m;else _=-u,v=Math.max(0,-(h*_+d)),S=-v*v+_*(_+2*p)+m;else _<=-M?(v=Math.max(0,-(-h*u+d)),_=v>0?-u:Math.min(Math.max(-u,-p),u),S=-v*v+_*(_+2*p)+m):_<=M?(v=0,_=Math.min(Math.max(-u,-p),u),S=_*(_+2*p)+m):(v=Math.max(0,-(h*u+d)),_=v>0?u:Math.min(Math.max(-u,-p),u),S=-v*v+_*(_+2*p)+m);else _=h>0?-u:u,v=Math.max(0,-(h*_+d)),S=-v*v+_*(_+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(nm).addScaledVector(af,_),S}intersectSphere(t,i){if(t.radius<0)return null;hr.subVectors(t.center,this.origin);const r=hr.dot(this.direction),l=hr.dot(hr)-r*r,u=t.radius*t.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,u,h,d,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return m>=0?(r=(t.min.x-_.x)*m,l=(t.max.x-_.x)*m):(r=(t.max.x-_.x)*m,l=(t.min.x-_.x)*m),g>=0?(u=(t.min.y-_.y)*g,h=(t.max.y-_.y)*g):(u=(t.max.y-_.y)*g,h=(t.min.y-_.y)*g),r>h||u>l||((u>r||isNaN(r))&&(r=u),(h<l||isNaN(l))&&(l=h),v>=0?(d=(t.min.z-_.z)*v,p=(t.max.z-_.z)*v):(d=(t.max.z-_.z)*v,p=(t.min.z-_.z)*v),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,hr)!==null}intersectTriangle(t,i,r,l,u){const h=this.origin,d=this.direction,p=d.x,m=d.y,g=d.z,v=t.x-h.x,_=t.y-h.y,S=t.z-h.z,M=i.x-h.x,A=i.y-h.y,b=i.z-h.z,E=r.x-h.x,U=r.y-h.y,O=r.z-h.z,C=Math.abs(p),z=Math.abs(m),N=Math.abs(g);let y,D,G,B,Z,Q,k,J,it,K,W,lt;if(C>=z&&C>=N?(G=p,Q=v,it=M,lt=E,p>=0?(y=m,D=g,B=_,Z=S,k=A,J=b,K=U,W=O):(y=g,D=m,B=S,Z=_,k=b,J=A,K=O,W=U)):z>=N?(G=m,Q=_,it=A,lt=U,m>=0?(y=g,D=p,B=S,Z=v,k=b,J=M,K=O,W=E):(y=p,D=g,B=v,Z=S,k=M,J=b,K=E,W=O)):(G=g,Q=S,it=b,lt=O,g>=0?(y=p,D=m,B=v,Z=_,k=M,J=A,K=E,W=U):(y=m,D=p,B=_,Z=v,k=A,J=M,K=U,W=E)),G===0)return null;const ot=y/G,ht=D/G,Ut=1/G,kt=B-ot*Q,_e=Z-ht*Q,L=k-ot*it,et=J-ht*it,vt=K-ot*lt,At=W-ht*lt,Et=vt*et-At*L,Wt=kt*At-_e*vt,fe=L*_e-et*kt;if(l){if(Et<0||Wt<0||fe<0)return null}else if((Et<0||Wt<0||fe<0)&&(Et>0||Wt>0||fe>0))return null;const Tt=Et+Wt+fe;if(Tt===0)return null;const Gt=Ut*(Et*Q+Wt*it+fe*lt);return(Tt>0?Gt<0:Gt>0)?null:this.at(Gt/Tt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xy extends ol{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.combine=gy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rS=new fn,Os=new d0,sf=new Ks,sS=new V,of=new V,lf=new V,uf=new V,oS=new V,lS=new V,uS=new V,cf=new Bt,ff=new Bt,hf=new Bt,im=new Mn,df=new Mn,cS=new V,pf=new V;class Un extends Ea{constructor(t=new bn,i=new Xy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){return this.getVertexAttribute("position",t,i)}getVertexAttribute(t,i,r){const l=this.geometry,u=l.attributes[t],h=l.morphAttributes[t],d=l.morphTargetsRelative;r.fromBufferAttribute(u,i);const p=this.morphTargetInfluences;if(h&&p){df.setScalar(0);for(let m=0,g=h.length;m<g;m++){const v=p[m];v!==0&&(im.fromBufferAttribute(h[m],i),d?df.addScaledVector(im,v):df.addScaledVector(im.sub(r),v))}r.add(df)}return r}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),sf.copy(r.boundingSphere),sf.applyMatrix4(u),Os.copy(t.ray).recast(t.near),!(sf.containsPoint(Os.origin)===!1&&(Os.intersectSphere(sf,sS)===null||Os.origin.distanceToSquared(sS)>(t.far-t.near)**2))&&(rS.copy(u).invert(),Os.copy(t.ray).applyMatrix4(rS),!(r.boundingBox!==null&&Os.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,Os)))}_computeIntersections(t,i,r){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,g=u.attributes.uv1,v=u.attributes.normal,_=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(h))for(let M=0,A=_.length;M<A;M++){const b=_[M],E=h[b.materialIndex],U=Math.max(b.start,S.start),O=Math.min(d.count,Math.min(b.start+b.count,S.start+S.count));for(let C=U,z=O;C<z;C+=3){const N=d.getX(C),y=d.getX(C+1),D=d.getX(C+2);l=mf(this,E,t,r,m,g,v,N,y,D),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const M=Math.max(0,S.start),A=Math.min(d.count,S.start+S.count);for(let b=M,E=A;b<E;b+=3){const U=d.getX(b),O=d.getX(b+1),C=d.getX(b+2);l=mf(this,h,t,r,m,g,v,U,O,C),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let M=0,A=_.length;M<A;M++){const b=_[M],E=h[b.materialIndex],U=Math.max(b.start,S.start),O=Math.min(p.count,Math.min(b.start+b.count,S.start+S.count));for(let C=U,z=O;C<z;C+=3){const N=C,y=C+1,D=C+2;l=mf(this,E,t,r,m,g,v,N,y,D),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const M=Math.max(0,S.start),A=Math.min(p.count,S.start+S.count);for(let b=M,E=A;b<E;b+=3){const U=b,O=b+1,C=b+2;l=mf(this,h,t,r,m,g,v,U,O,C),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}}}function lA(s,t,i,r,l,u,h,d){let p;if(t.side===xi?p=r.intersectTriangle(h,u,l,!0,d):p=r.intersectTriangle(l,u,h,t.side===Hs,d),p===null)return null;pf.copy(d),pf.applyMatrix4(s.matrixWorld);const m=i.ray.origin.distanceTo(pf);return m<i.near||m>i.far?null:{distance:m,point:pf.clone(),object:s}}function mf(s,t,i,r,l,u,h,d,p,m){s.getVertexAttribute("position",d,of),s.getVertexAttribute("position",p,lf),s.getVertexAttribute("position",m,uf);const g=lA(s,t,i,r,of,lf,uf,cS);if(g){const v=new V;as.getBarycoord(cS,of,lf,uf,v),l&&(s.getVertexAttribute("uv",d,cf),s.getVertexAttribute("uv",p,ff),s.getVertexAttribute("uv",m,hf),g.uv=new Bt().addScaledVector(cf,v.x).addScaledVector(ff,v.y).addScaledVector(hf,v.z)),u&&(s.getVertexAttribute("uv1",d,cf),s.getVertexAttribute("uv1",p,ff),s.getVertexAttribute("uv1",m,hf),g.uv1=new Bt().addScaledVector(cf,v.x).addScaledVector(ff,v.y).addScaledVector(hf,v.z)),h&&(s.getVertexAttribute("normal",d,oS),s.getVertexAttribute("normal",p,lS),s.getVertexAttribute("normal",m,uS),g.normal=new V().addScaledVector(oS,v.x).addScaledVector(lS,v.y).addScaledVector(uS,v.z),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const _={a:d,b:p,c:m,normal:new V,materialIndex:0};as.getNormal(of,lf,uf,_.normal),g.face=_,g.barycoord=v}return g}class p0 extends yi{constructor(t=null,i=1,r=1,l,u,h,d,p,m=Nn,g=Nn,v,_){super(null,h,d,p,m,g,l,u,v,_),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Km extends jn{constructor(t,i,r,l=1){super(t,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yo=new fn,fS=new fn,gf=[],hS=new Zs,uA=new fn,iu=new Un,au=new Ks;class cA extends Un{constructor(t,i,r){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new Km(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,uA)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,Yo),hS.copy(t.boundingBox).applyMatrix4(Yo),this.boundingBox.union(hS)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,Yo),au.copy(t.boundingSphere).applyMatrix4(Yo),this.boundingSphere.union(au)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=r.length+1,h=t*u+1;for(let d=0;d<r.length;d++)r[d]=l[h+d]}raycast(t,i){const r=this.matrixWorld,l=this.count;if(iu.geometry=this.geometry,iu.material=this.material,iu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),au.copy(this.boundingSphere),au.applyMatrix4(r),t.ray.intersectsSphere(au)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,Yo),fS.multiplyMatrices(r,Yo),iu.matrixWorld=fS,iu.raycast(t,gf);for(let h=0,d=gf.length;h<d;h++){const p=gf[h];p.instanceId=u,p.object=this,i.push(p)}gf.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new Km(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new p0(new Float32Array(l*this.count),l,this.count,r0,Hi));const u=this.morphTexture.source.data.data;let h=0;for(let m=0;m<r.length;m++)h+=r[m];const d=this.geometry.morphTargetsRelative?1:1-h,p=l*t;return u[p]=d,u.set(r,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ps=new Ks,fA=new Bt(.5,.5),vf=new V;class Kf{constructor(t=new ns,i=new ns,r=new ns,l=new ns,u=new ns,h=new ns){this.planes=[t,i,r,l,u,h]}set(t,i,r,l,u,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=ba,r=!1){const l=this.planes,u=t.elements,h=u[0],d=u[1],p=u[2],m=u[3],g=u[4],v=u[5],_=u[6],S=u[7],M=u[8],A=u[9],b=u[10],E=u[11],U=u[12],O=u[13],C=u[14],z=u[15];if(l[0].setComponents(m-h,S-g,E-M,z-U).normalize(),l[1].setComponents(m+h,S+g,E+M,z+U).normalize(),l[2].setComponents(m+d,S+v,E+A,z+O).normalize(),l[3].setComponents(m-d,S-v,E-A,z-O).normalize(),r)l[4].setComponents(p,_,b,C).normalize(),l[5].setComponents(m-p,S-_,E-b,z-C).normalize();else if(l[4].setComponents(m-p,S-_,E-b,z-C).normalize(),i===ba)l[5].setComponents(m+p,S+_,E+b,z+C).normalize();else if(i===Wf)l[5].setComponents(p,_,b,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);const i=fA.distanceTo(t.center);return Ps.radius=.7071067811865476+i,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(vf.x=l.normal.x>0?t.max.x:t.min.x,vf.y=l.normal.y>0?t.max.y:t.min.y,vf.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(vf)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const dS=new fn;class m0{constructor(){this.coordinateSystem=ba,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,r=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];dS.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),r[l]===void 0&&(r[l]=new Kf),r[l].setFromProjectionMatrix(dS,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,r=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Kf),i[l].copy(r[l]);return this._count=t._count,this}clone(){return new m0().copy(this)}}class ky extends ol{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qf=new V,Jf=new V,pS=new fn,ru=new d0,_f=new Ks,am=new V,mS=new V;class hA extends Ea{constructor(t=new bn,i=new ky){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[0];for(let l=1,u=i.count;l<u;l++)Qf.fromBufferAttribute(i,l-1),Jf.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Qf.distanceTo(Jf);t.setAttribute("lineDistance",new nn(r,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const r=this.geometry,l=this.matrixWorld,u=t.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),_f.copy(r.boundingSphere),_f.applyMatrix4(l),_f.radius+=u,t.ray.intersectsSphere(_f)===!1)return;pS.copy(l).invert(),ru.copy(t.ray).applyMatrix4(pS);const d=u/l.getMaxScaleOnAxis(),p=d*d,m=this.isLineSegments?2:1,g=r.index,_=r.attributes.position;if(g!==null){const S=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let A=S,b=M-1;A<b;A+=m){const E=g.getX(A),U=g.getX(A+1),O=xf(this,t,ru,p,E,U,A);O&&i.push(O)}if(this.isLineLoop){const A=g.getX(M-1),b=g.getX(S),E=xf(this,t,ru,p,A,b,M-1);E&&i.push(E)}}else{const S=Math.max(0,h.start),M=Math.min(_.count,h.start+h.count);for(let A=S,b=M-1;A<b;A+=m){const E=xf(this,t,ru,p,A,A+1,A);E&&i.push(E)}if(this.isLineLoop){const A=xf(this,t,ru,p,M-1,S,M-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function xf(s,t,i,r,l,u,h){const d=s.geometry.attributes.position;if(Qf.fromBufferAttribute(d,l),Jf.fromBufferAttribute(d,u),i.distanceSqToSegment(Qf,Jf,am,mS)>r)return;am.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(am);if(!(m<t.near||m>t.far))return{distance:m,point:mS.clone().applyMatrix4(s.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:s}}const gS=new V,vS=new V;class Wy extends hA{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[];for(let l=0,u=i.count;l<u;l+=2)gS.fromBufferAttribute(i,l),vS.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+gS.distanceTo(vS);t.setAttribute("lineDistance",new nn(r,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dA extends ol{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _S=new fn,Qm=new d0,Sf=new Ks,yf=new V;class pA extends Ea{constructor(t=new bn,i=new dA){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const r=this.geometry,l=this.matrixWorld,u=t.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Sf.copy(r.boundingSphere),Sf.applyMatrix4(l),Sf.radius+=u,t.ray.intersectsSphere(Sf)===!1)return;_S.copy(l).invert(),Qm.copy(t.ray).applyMatrix4(_S);const d=u/l.getMaxScaleOnAxis(),p=d*d,m=r.index,v=r.attributes.position;if(m!==null){const _=Math.max(0,h.start),S=Math.min(m.count,h.start+h.count);for(let M=_,A=S;M<A;M++){const b=m.getX(M);yf.fromBufferAttribute(v,b),xS(yf,b,p,l,t,i,this)}}else{const _=Math.max(0,h.start),S=Math.min(v.count,h.start+h.count);for(let M=_,A=S;M<A;M++)yf.fromBufferAttribute(v,M),xS(yf,M,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function xS(s,t,i,r,l,u,h){const d=Qm.distanceSqToPoint(s);if(d<i){const p=new V;Qm.closestPointToPoint(s,p),p.applyMatrix4(r);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class qy extends yi{constructor(t=[],i=ss,r,l,u,h,d,p,m,g){super(t,i,r,l,u,h,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nl extends yi{constructor(t,i,r=Ya,l,u,h,d=Nn,p=Nn,m,g=Sr,v=1){if(g!==Sr&&g!==pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:i,depth:v};super(_,l,u,h,d,p,g,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new h0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class Yy extends nl{constructor(t,i=Ya,r=ss,l,u,h=Nn,d=Nn,p,m=Sr){const g={width:t,height:t,depth:1},v=[g,g,g,g,g,g];super(t,t,i,r,l,u,h,d,p,m),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Zy extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class rs extends bn{constructor(t=1,i=1,r=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],g=[],v=[];let _=0,S=0;M("z","y","x",-1,-1,r,i,t,h,u,0),M("z","y","x",1,-1,r,i,-t,h,u,1),M("x","z","y",1,1,t,r,i,l,h,2),M("x","z","y",1,-1,t,r,-i,l,h,3),M("x","y","z",1,-1,t,i,r,l,u,4),M("x","y","z",-1,-1,t,i,-r,l,u,5),this.setIndex(p),this.setAttribute("position",new nn(m,3)),this.setAttribute("normal",new nn(g,3)),this.setAttribute("uv",new nn(v,2));function M(A,b,E,U,O,C,z,N,y,D,G){const B=C/y,Z=z/D,Q=C/2,k=z/2,J=N/2,it=y+1,K=D+1;let W=0,lt=0;const ot=new V;for(let ht=0;ht<K;ht++){const Ut=ht*Z-k;for(let kt=0;kt<it;kt++){const _e=kt*B-Q;ot[A]=_e*U,ot[b]=Ut*O,ot[E]=J,m.push(ot.x,ot.y,ot.z),ot[A]=0,ot[b]=0,ot[E]=N>0?1:-1,g.push(ot.x,ot.y,ot.z),v.push(kt/y),v.push(1-ht/D),W+=1}}for(let ht=0;ht<D;ht++)for(let Ut=0;Ut<y;Ut++){const kt=_+Ut+it*ht,_e=_+Ut+it*(ht+1),L=_+(Ut+1)+it*(ht+1),et=_+(Ut+1)+it*ht;p.push(kt,_e,et),p.push(_e,L,et),lt+=6}d.addGroup(S,lt,G),S+=lt,_+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class il extends bn{constructor(t=1,i=1,r=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const g=[],v=[],_=[],S=[];let M=0;const A=[],b=r/2;let E=0;U(),h===!1&&(t>0&&O(!0),i>0&&O(!1)),this.setIndex(g),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(_,3)),this.setAttribute("uv",new nn(S,2));function U(){const C=new V,z=new V;let N=0;const y=(i-t)/r;for(let D=0;D<=u;D++){const G=[],B=D/u,Z=B*(i-t)+t;for(let Q=0;Q<=l;Q++){const k=Q/l,J=k*p+d,it=Math.sin(J),K=Math.cos(J);z.x=Z*it,z.y=-B*r+b,z.z=Z*K,v.push(z.x,z.y,z.z),C.set(it,y,K).normalize(),_.push(C.x,C.y,C.z),S.push(k,1-B),G.push(M++)}A.push(G)}for(let D=0;D<l;D++)for(let G=0;G<u;G++){const B=A[G][D],Z=A[G+1][D],Q=A[G+1][D+1],k=A[G][D+1];(t>0||G!==0)&&(g.push(B,Z,k),N+=3),(i>0||G!==u-1)&&(g.push(Z,Q,k),N+=3)}m.addGroup(E,N,0),E+=N}function O(C){const z=M,N=new Bt,y=new V;let D=0;const G=C===!0?t:i,B=C===!0?1:-1;for(let Q=1;Q<=l;Q++)v.push(0,b*B,0),_.push(0,B,0),S.push(.5,.5),M++;const Z=M;for(let Q=0;Q<=l;Q++){const J=Q/l*p+d,it=Math.cos(J),K=Math.sin(J);y.x=G*K,y.y=b*B,y.z=G*it,v.push(y.x,y.y,y.z),_.push(0,B,0),N.x=it*.5+.5,N.y=K*.5*B+.5,S.push(N.x,N.y),M++}for(let Q=0;Q<l;Q++){const k=z+Q,J=Z+Q;C===!0?g.push(J,J+1,k):g.push(J+1,J,k),D+=3}m.addGroup(E,D,C===!0?1:2),E+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class g0 extends il{constructor(t=1,i=1,r=32,l=1,u=!1,h=0,d=Math.PI*2){super(0,t,i,r,l,u,h,d),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:l,openEnded:u,thetaStart:h,thetaLength:d}}static fromJSON(t){return new g0(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Za{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(t,i){const r=this.getUtoTmapping(t);return this.getPoint(r,i)}getPoints(t=5){const i=[];for(let r=0;r<=t;r++)i.push(this.getPoint(r/t));return i}getSpacedPoints(t=5){const i=[];for(let r=0;r<=t;r++)i.push(this.getPointAt(r/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),u=0;i.push(0);for(let h=1;h<=t;h++)r=this.getPoint(h/t),u+=r.distanceTo(l),i.push(u),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const r=this.getLengths();let l=0;const u=r.length;let h;i?h=i:h=t*r[u-1];let d=0,p=u-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=r[l]-h,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,r[l]===h)return l/(u-1);const g=r[l],_=r[l+1]-g,S=(h-g)/_;return(l+S)/(u-1)}getTangent(t,i){let l=t-1e-4,u=t+1e-4;l<0&&(l=0),u>1&&(u=1);const h=this.getPoint(l),d=this.getPoint(u),p=i||(h.isVector2?new Bt:new V);return p.copy(d).sub(h).normalize(),p}getTangentAt(t,i){const r=this.getUtoTmapping(t);return this.getTangent(r,i)}computeFrenetFrames(t,i=!1){const r=new V,l=[],u=[],h=[],d=new V,p=new fn;for(let S=0;S<=t;S++){const M=S/t;l[S]=this.getTangentAt(M,new V)}u[0]=new V,h[0]=new V;let m=Number.MAX_VALUE;const g=Math.abs(l[0].x),v=Math.abs(l[0].y),_=Math.abs(l[0].z);g<=m&&(m=g,r.set(1,0,0)),v<=m&&(m=v,r.set(0,1,0)),_<=m&&r.set(0,0,1),d.crossVectors(l[0],r).normalize(),u[0].crossVectors(l[0],d),h[0].crossVectors(l[0],u[0]);for(let S=1;S<=t;S++){if(u[S]=u[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(Be(l[S-1].dot(l[S]),-1,1));u[S].applyMatrix4(p.makeRotationAxis(d,M))}h[S].crossVectors(l[S],u[S])}if(i===!0){let S=Math.acos(Be(u[0].dot(u[t]),-1,1));S/=t,l[0].dot(d.crossVectors(u[0],u[t]))>0&&(S=-S);for(let M=1;M<=t;M++)u[M].applyMatrix4(p.makeRotationAxis(l[M],S*M)),h[M].crossVectors(l[M],u[M])}return{tangents:l,normals:u,binormals:h}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class v0 extends Za{constructor(t=0,i=0,r=1,l=1,u=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=r,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(t,i=new Bt){const r=i,l=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const h=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(h?u=0:u=l),this.aClockwise===!0&&!h&&(u===l?u=-l:u=u-l);const d=this.aStartAngle+t*u;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=p-this.aX,S=m-this.aY;p=_*g-S*v+this.aX,m=_*v+S*g+this.aY}return r.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mA extends v0{constructor(t,i,r,l,u,h){super(t,i,r,r,l,u,h),this.isArcCurve=!0,this.type="ArcCurve"}}function _0(){let s=0,t=0,i=0,r=0;function l(u,h,d,p){s=u,t=d,i=-3*u+3*h-2*d-p,r=2*u-2*h+d+p}return{initCatmullRom:function(u,h,d,p,m){l(h,d,m*(d-u),m*(p-h))},initNonuniformCatmullRom:function(u,h,d,p,m,g,v){let _=(h-u)/m-(d-u)/(m+g)+(d-h)/g,S=(d-h)/g-(p-h)/(g+v)+(p-d)/v;_*=g,S*=g,l(h,d,_,S)},calc:function(u){const h=u*u,d=h*u;return s+t*u+i*h+r*d}}}const SS=new V,yS=new V,rm=new _0,sm=new _0,om=new _0;class Ky extends Za{constructor(t=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=r,this.tension=l}getPoint(t,i=new V){const r=i,l=this.points,u=l.length,h=(u-(this.closed?0:1))*t;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/u)+1)*u:p===0&&d===u-1&&(d=u-2,p=1);let m,g;this.closed||d>0?m=l[(d-1)%u]:(yS.subVectors(l[0],l[1]).add(l[0]),m=yS);const v=l[d%u],_=l[(d+1)%u];if(this.closed||d+2<u?g=l[(d+2)%u]:(SS.subVectors(l[u-1],l[u-2]).add(l[u-1]),g=SS),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let M=Math.pow(m.distanceToSquared(v),S),A=Math.pow(v.distanceToSquared(_),S),b=Math.pow(_.distanceToSquared(g),S);A<1e-4&&(A=1),M<1e-4&&(M=A),b<1e-4&&(b=A),rm.initNonuniformCatmullRom(m.x,v.x,_.x,g.x,M,A,b),sm.initNonuniformCatmullRom(m.y,v.y,_.y,g.y,M,A,b),om.initNonuniformCatmullRom(m.z,v.z,_.z,g.z,M,A,b)}else this.curveType==="catmullrom"&&(rm.initCatmullRom(m.x,v.x,_.x,g.x,this.tension),sm.initCatmullRom(m.y,v.y,_.y,g.y,this.tension),om.initCatmullRom(m.z,v.z,_.z,g.z,this.tension));return r.set(rm.calc(p),sm.calc(p),om.calc(p)),r}copy(t){super.copy(t),this.points=[];for(let i=0,r=t.points.length;i<r;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,r=t.points.length;i<r;i++){const l=t.points[i];this.points.push(new V().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function MS(s,t,i,r,l){const u=(r-t)*.5,h=(l-i)*.5,d=s*s,p=s*d;return(2*i-2*r+u+h)*p+(-3*i+3*r-2*u-h)*d+u*s+i}function gA(s,t){const i=1-s;return i*i*t}function vA(s,t){return 2*(1-s)*s*t}function _A(s,t){return s*s*t}function vu(s,t,i,r){return gA(s,t)+vA(s,i)+_A(s,r)}function xA(s,t){const i=1-s;return i*i*i*t}function SA(s,t){const i=1-s;return 3*i*i*s*t}function yA(s,t){return 3*(1-s)*s*s*t}function MA(s,t){return s*s*s*t}function _u(s,t,i,r,l){return xA(s,t)+SA(s,i)+yA(s,r)+MA(s,l)}class Qy extends Za{constructor(t=new Bt,i=new Bt,r=new Bt,l=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=r,this.v3=l}getPoint(t,i=new Bt){const r=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return r.set(_u(t,l.x,u.x,h.x,d.x),_u(t,l.y,u.y,h.y,d.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bA extends Za{constructor(t=new V,i=new V,r=new V,l=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=r,this.v3=l}getPoint(t,i=new V){const r=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return r.set(_u(t,l.x,u.x,h.x,d.x),_u(t,l.y,u.y,h.y,d.y),_u(t,l.z,u.z,h.z,d.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jy extends Za{constructor(t=new Bt,i=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Bt){const r=i;return t===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1)),r}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Bt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class EA extends Za{constructor(t=new V,i=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new V){const r=i;return t===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1)),r}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new V){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jy extends Za{constructor(t=new Bt,i=new Bt,r=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=r}getPoint(t,i=new Bt){const r=i,l=this.v0,u=this.v1,h=this.v2;return r.set(vu(t,l.x,u.x,h.x),vu(t,l.y,u.y,h.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $y extends Za{constructor(t=new V,i=new V,r=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=r}getPoint(t,i=new V){const r=i,l=this.v0,u=this.v1,h=this.v2;return r.set(vu(t,l.x,u.x,h.x),vu(t,l.y,u.y,h.y),vu(t,l.z,u.z,h.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tM extends Za{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Bt){const r=i,l=this.points,u=(l.length-1)*t,h=Math.floor(u),d=u-h,p=l[h===0?h:h-1],m=l[h],g=l[h>l.length-2?l.length-1:h+1],v=l[h>l.length-3?l.length-1:h+2];return r.set(MS(d,p.x,m.x,g.x,v.x),MS(d,p.y,m.y,g.y,v.y)),r}copy(t){super.copy(t),this.points=[];for(let i=0,r=t.points.length;i<r;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,r=t.points.length;i<r;i++){const l=t.points[i];this.points.push(new Bt().fromArray(l))}return this}}var jf=Object.freeze({__proto__:null,ArcCurve:mA,CatmullRomCurve3:Ky,CubicBezierCurve:Qy,CubicBezierCurve3:bA,EllipseCurve:v0,LineCurve:Jy,LineCurve3:EA,QuadraticBezierCurve:jy,QuadraticBezierCurve3:$y,SplineCurve:tM});class TA extends Za{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){const r=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jf[r](i,t))}return this}getPoint(t,i){const r=t*this.getLength(),l=this.getCurveLengths();let u=0;for(;u<l.length;){if(l[u]>=r){const h=l[u]-r,d=this.curves[u],p=d.getLength(),m=p===0?0:1-h/p;return d.getPointAt(m,i)}u++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let i=0;for(let r=0,l=this.curves.length;r<l;r++)i+=this.curves[r].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){const i=[];for(let r=0;r<=t;r++)i.push(this.getPoint(r/t));return this.autoClose&&i.push(i[0]),i}getPoints(t=12){const i=[];let r;for(let l=0,u=this.curves;l<u.length;l++){const h=u[l],d=h.isEllipseCurve?t*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?t*h.points.length:t,p=h.getPoints(d);for(let m=0;m<p.length;m++){const g=p[m];r&&r.equals(g)||(i.push(g),r=g)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(t){super.copy(t),this.curves=[];for(let i=0,r=t.curves.length;i<r;i++){const l=t.curves[i];this.curves.push(l.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,r=this.curves.length;i<r;i++){const l=this.curves[i];t.curves.push(l.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,r=t.curves.length;i<r;i++){const l=t.curves[i];this.curves.push(new jf[l.type]().fromJSON(l))}return this.cacheLengths=null,this}}class bS extends TA{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,r=t.length;i<r;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){const r=new Jy(this.currentPoint.clone(),new Bt(t,i));return this.curves.push(r),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,r,l){const u=new jy(this.currentPoint.clone(),new Bt(t,i),new Bt(r,l));return this.curves.push(u),this.currentPoint.set(r,l),this}bezierCurveTo(t,i,r,l,u,h){const d=new Qy(this.currentPoint.clone(),new Bt(t,i),new Bt(r,l),new Bt(u,h));return this.curves.push(d),this.currentPoint.set(u,h),this}splineThru(t){const i=[this.currentPoint.clone()].concat(t),r=new tM(i);return this.curves.push(r),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,r,l,u,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(t+d,i+p,r,l,u,h),this}absarc(t,i,r,l,u,h){return this.absellipse(t,i,r,r,l,u,h),this}ellipse(t,i,r,l,u,h,d,p){const m=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+m,i+g,r,l,u,h,d,p),this}absellipse(t,i,r,l,u,h,d,p){const m=new v0(t,i,r,l,u,h,d,p);if(this.curves.length>0){const v=m.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(m);const g=m.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class eM extends bS{constructor(t){super(t),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const i=[];for(let r=0,l=this.holes.length;r<l;r++)i[r]=this.holes[r].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,r=t.holes.length;i<r;i++){const l=t.holes[i];this.holes.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,r=this.holes.length;i<r;i++){const l=this.holes[i];t.holes.push(l.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,r=t.holes.length;i<r;i++){const l=t.holes[i];this.holes.push(new bS().fromJSON(l))}return this}}function AA(s,t,i=2){const r=t&&t.length,l=r?t[0]*i:s.length;let u=nM(s,0,l,i,!0);const h=[];if(!u||u.next===u.prev)return h;let d,p,m;if(r&&(u=NA(s,t,u,i)),s.length>80*i){d=s[0],p=s[1];let g=d,v=p;for(let _=i;_<l;_+=i){const S=s[_],M=s[_+1];S<d&&(d=S),M<p&&(p=M),S>g&&(g=S),M>v&&(v=M)}m=Math.max(g-d,v-p),m=m!==0?32767/m:0}return Mu(u,h,i,d,p,m,0),h}function nM(s,t,i,r,l){let u;if(l===VA(s,t,i,r)>0)for(let h=t;h<i;h+=r)u=ES(h/r|0,s[h],s[h+1],u);else for(let h=i-r;h>=t;h-=r)u=ES(h/r|0,s[h],s[h+1],u);return u&&al(u,u.next)&&(Eu(u),u=u.next),u}function Ws(s,t){if(!s)return s;t||(t=s);let i=s,r;do if(r=!1,!i.steiner&&(al(i,i.next)||wn(i.prev,i,i.next)===0)){if(Eu(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Mu(s,t,i,r,l,u,h){if(!s)return;!h&&u&&zA(s,r,l,u);let d=s;for(;s.prev!==s.next;){const p=s.prev,m=s.next;if(u?RA(s,r,l,u):wA(s)){t.push(p.i,s.i,m.i),Eu(s),s=m.next,d=m.next;continue}if(s=m,s===d){h?h===1?(s=CA(Ws(s),t),Mu(s,t,i,r,l,u,2)):h===2&&DA(s,t,i,r,l,u):Mu(Ws(s),t,i,r,l,u,1);break}}}function wA(s){const t=s.prev,i=s,r=s.next;if(wn(t,i,r)>=0)return!1;const l=t.x,u=i.x,h=r.x,d=t.y,p=i.y,m=r.y,g=Math.min(l,u,h),v=Math.min(d,p,m),_=Math.max(l,u,h),S=Math.max(d,p,m);let M=r.next;for(;M!==t;){if(M.x>=g&&M.x<=_&&M.y>=v&&M.y<=S&&fu(l,d,u,p,h,m,M.x,M.y)&&wn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function RA(s,t,i,r){const l=s.prev,u=s,h=s.next;if(wn(l,u,h)>=0)return!1;const d=l.x,p=u.x,m=h.x,g=l.y,v=u.y,_=h.y,S=Math.min(d,p,m),M=Math.min(g,v,_),A=Math.max(d,p,m),b=Math.max(g,v,_),E=Jm(S,M,t,i,r),U=Jm(A,b,t,i,r);let O=s.prevZ,C=s.nextZ;for(;O&&O.z>=E&&C&&C.z<=U;){if(O.x>=S&&O.x<=A&&O.y>=M&&O.y<=b&&O!==l&&O!==h&&fu(d,g,p,v,m,_,O.x,O.y)&&wn(O.prev,O,O.next)>=0||(O=O.prevZ,C.x>=S&&C.x<=A&&C.y>=M&&C.y<=b&&C!==l&&C!==h&&fu(d,g,p,v,m,_,C.x,C.y)&&wn(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;O&&O.z>=E;){if(O.x>=S&&O.x<=A&&O.y>=M&&O.y<=b&&O!==l&&O!==h&&fu(d,g,p,v,m,_,O.x,O.y)&&wn(O.prev,O,O.next)>=0)return!1;O=O.prevZ}for(;C&&C.z<=U;){if(C.x>=S&&C.x<=A&&C.y>=M&&C.y<=b&&C!==l&&C!==h&&fu(d,g,p,v,m,_,C.x,C.y)&&wn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function CA(s,t){let i=s;do{const r=i.prev,l=i.next.next;!al(r,l)&&aM(r,i,i.next,l)&&bu(r,l)&&bu(l,r)&&(t.push(r.i,i.i,l.i),Eu(i),Eu(i.next),i=s=l),i=i.next}while(i!==s);return Ws(i)}function DA(s,t,i,r,l,u){let h=s;do{let d=h.next.next;for(;d!==h.prev;){if(h.i!==d.i&&FA(h,d)){let p=rM(h,d);h=Ws(h,h.next),p=Ws(p,p.next),Mu(h,t,i,r,l,u,0),Mu(p,t,i,r,l,u,0);return}d=d.next}h=h.next}while(h!==s)}function NA(s,t,i,r){const l=[];for(let u=0,h=t.length;u<h;u++){const d=t[u]*r,p=u<h-1?t[u+1]*r:s.length,m=nM(s,d,p,r,!1);m===m.next&&(m.steiner=!0),l.push(BA(m))}l.sort(UA);for(let u=0;u<l.length;u++)i=LA(l[u],i);return i}function UA(s,t){let i=s.x-t.x;if(i===0&&(i=s.y-t.y,i===0)){const r=(s.next.y-s.y)/(s.next.x-s.x),l=(t.next.y-t.y)/(t.next.x-t.x);i=r-l}return i}function LA(s,t){const i=OA(s,t);if(!i)return t;const r=rM(i,s);return Ws(r,r.next),Ws(i,i.next)}function OA(s,t){let i=t;const r=s.x,l=s.y;let u=-1/0,h;if(al(s,i))return i;do{if(al(s,i.next))return i.next;if(l<=i.y&&l>=i.next.y&&i.next.y!==i.y){const v=i.x+(l-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(v<=r&&v>u&&(u=v,h=i.x<i.next.x?i:i.next,v===r))return h}i=i.next}while(i!==t);if(!h)return null;const d=h,p=h.x,m=h.y;let g=1/0;i=h;do{if(r>=i.x&&i.x>=p&&r!==i.x&&iM(l<m?r:u,l,p,m,l<m?u:r,l,i.x,i.y)){const v=Math.abs(l-i.y)/(r-i.x);bu(i,s)&&(v<g||v===g&&(i.x>h.x||i.x===h.x&&PA(h,i)))&&(h=i,g=v)}i=i.next}while(i!==d);return h}function PA(s,t){return wn(s.prev,s,t.prev)<0&&wn(t.next,s,s.next)<0}function zA(s,t,i,r){let l=s;do l.z===0&&(l.z=Jm(l.x,l.y,t,i,r)),l.prevZ=l.prev,l.nextZ=l.next,l=l.next;while(l!==s);l.prevZ.nextZ=null,l.prevZ=null,IA(l)}function IA(s){let t,i=1;do{let r=s,l;s=null;let u=null;for(t=0;r;){t++;let h=r,d=0;for(let m=0;m<i&&(d++,h=h.nextZ,!!h);m++);let p=i;for(;d>0||p>0&&h;)d!==0&&(p===0||!h||r.z<=h.z)?(l=r,r=r.nextZ,d--):(l=h,h=h.nextZ,p--),u?u.nextZ=l:s=l,l.prevZ=u,u=l;r=h}u.nextZ=null,i*=2}while(t>1);return s}function Jm(s,t,i,r,l){return s=(s-i)*l|0,t=(t-r)*l|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function BA(s){let t=s,i=s;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==s);return i}function iM(s,t,i,r,l,u,h,d){return(l-h)*(t-d)>=(s-h)*(u-d)&&(s-h)*(r-d)>=(i-h)*(t-d)&&(i-h)*(u-d)>=(l-h)*(r-d)}function fu(s,t,i,r,l,u,h,d){return!(s===h&&t===d)&&iM(s,t,i,r,l,u,h,d)}function FA(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!HA(s,t)&&(bu(s,t)&&bu(t,s)&&GA(s,t)&&(wn(s.prev,s,t.prev)||wn(s,t.prev,t))||al(s,t)&&wn(s.prev,s,s.next)>0&&wn(t.prev,t,t.next)>0)}function wn(s,t,i){return(t.y-s.y)*(i.x-t.x)-(t.x-s.x)*(i.y-t.y)}function al(s,t){return s.x===t.x&&s.y===t.y}function aM(s,t,i,r){const l=bf(wn(s,t,i)),u=bf(wn(s,t,r)),h=bf(wn(i,r,s)),d=bf(wn(i,r,t));return!!(l!==u&&h!==d||l===0&&Mf(s,i,t)||u===0&&Mf(s,r,t)||h===0&&Mf(i,s,r)||d===0&&Mf(i,t,r))}function Mf(s,t,i){return t.x<=Math.max(s.x,i.x)&&t.x>=Math.min(s.x,i.x)&&t.y<=Math.max(s.y,i.y)&&t.y>=Math.min(s.y,i.y)}function bf(s){return s>0?1:s<0?-1:0}function HA(s,t){let i=s;do{if(i.i!==s.i&&i.next.i!==s.i&&i.i!==t.i&&i.next.i!==t.i&&aM(i,i.next,s,t))return!0;i=i.next}while(i!==s);return!1}function bu(s,t){return wn(s.prev,s,s.next)<0?wn(s,t,s.next)>=0&&wn(s,s.prev,t)>=0:wn(s,t,s.prev)<0||wn(s,s.next,t)<0}function GA(s,t){let i=s,r=!1;const l=(s.x+t.x)/2,u=(s.y+t.y)/2;do i.y>u!=i.next.y>u&&i.next.y!==i.y&&l<(i.next.x-i.x)*(u-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==s);return r}function rM(s,t){const i=jm(s.i,s.x,s.y),r=jm(t.i,t.x,t.y),l=s.next,u=t.prev;return s.next=t,t.prev=s,i.next=l,l.prev=i,r.next=i,i.prev=r,u.next=r,r.prev=u,r}function ES(s,t,i,r){const l=jm(s,t,i);return r?(l.next=r.next,l.prev=r,r.next.prev=l,r.next=l):(l.prev=l,l.next=l),l}function Eu(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jm(s,t,i){return{i:s,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function VA(s,t,i,r){let l=0;for(let u=t,h=i-r;u<i;u+=r)l+=(s[h]-s[u])*(s[u+1]+s[h+1]),h=u;return l}class XA{static triangulate(t,i,r=2){return AA(t,i,r)}}class jo{static area(t){const i=t.length;let r=0;for(let l=i-1,u=0;u<i;l=u++)r+=t[l].x*t[u].y-t[u].x*t[l].y;return r*.5}static isClockWise(t){return jo.area(t)<0}static triangulateShape(t,i){const r=[],l=[],u=[];TS(t),AS(r,t);let h=t.length;i.forEach(TS);for(let p=0;p<i.length;p++)l.push(h),h+=i[p].length,AS(r,i[p]);const d=XA.triangulate(r,l);for(let p=0;p<d.length;p+=3)u.push(d.slice(p,p+3));return u}}function TS(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function AS(s,t){for(let i=0;i<t.length;i++)s.push(t[i].x),s.push(t[i].y)}class x0 extends bn{constructor(t=new eM([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];const r=this,l=[],u=[];for(let d=0,p=t.length;d<p;d++){const m=t[d];h(m)}this.setAttribute("position",new nn(l,3)),this.setAttribute("uv",new nn(u,2)),this.computeVertexNormals();function h(d){const p=[],m=i.curveSegments!==void 0?i.curveSegments:12,g=i.steps!==void 0?i.steps:1,v=i.depth!==void 0?i.depth:1;let _=i.bevelEnabled!==void 0?i.bevelEnabled:!0,S=i.bevelThickness!==void 0?i.bevelThickness:.2,M=i.bevelSize!==void 0?i.bevelSize:S-.1,A=i.bevelOffset!==void 0?i.bevelOffset:0,b=i.bevelSegments!==void 0?i.bevelSegments:3;const E=i.extrudePath,U=i.UVGenerator!==void 0?i.UVGenerator:kA;let O,C=!1,z,N,y,D;if(E){O=E.getSpacedPoints(g),C=!0,_=!1;const yt=E.isCatmullRomCurve3?E.closed:!1;z=E.computeFrenetFrames(g,yt),N=new V,y=new V,D=new V}_||(b=0,S=0,M=0,A=0);const G=d.extractPoints(m);let B=G.shape;const Z=G.holes;!jo.isClockWise(B)&&(B=B.reverse());for(let yt=0,Ot=Z.length;yt<Ot;yt++){const Dt=Z[yt];jo.isClockWise(Dt)&&(Z[yt]=Dt.reverse())}function k(yt){const Dt=10000000000000001e-36;let Zt=yt[0];for(let Rt=1;Rt<=yt.length;Rt++){const de=Rt%yt.length,se=yt[de],ye=se.x-Zt.x,Ue=se.y-Zt.y,Fe=ye*ye+Ue*Ue,q=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(Zt.x),Math.abs(Zt.y)),pn=Dt*q*q;if(Fe<=pn){yt.splice(de,1),Rt--;continue}Zt=se}}k(B),Z.forEach(k);const J=Z.length,it=B;for(let yt=0;yt<J;yt++){const Ot=Z[yt];B=B.concat(Ot)}function K(yt,Ot,Dt){return Ot||en("ExtrudeGeometry: vec does not exist"),yt.clone().addScaledVector(Ot,Dt)}const W=B.length;function lt(yt,Ot,Dt){let Zt,Rt,de;const se=yt.x-Ot.x,ye=yt.y-Ot.y,Ue=Dt.x-yt.x,Fe=Dt.y-yt.y,q=se*se+ye*ye,pn=se*Fe-ye*Ue;if(Math.abs(pn)>Number.EPSILON){const Re=Math.sqrt(q),je=Math.sqrt(Ue*Ue+Fe*Fe),Vt=Ot.x-ye/Re,Ge=Ot.y+se/Re,he=Dt.x-Fe/je,xe=Dt.y+Ue/je,P=((he-Vt)*Fe-(xe-Ge)*Ue)/(se*Fe-ye*Ue);Zt=Vt+se*P-yt.x,Rt=Ge+ye*P-yt.y;const T=Zt*Zt+Rt*Rt;if(T<=2)return new Bt(Zt,Rt);de=Math.sqrt(T/2)}else{let Re=!1;se>Number.EPSILON?Ue>Number.EPSILON&&(Re=!0):se<-Number.EPSILON?Ue<-Number.EPSILON&&(Re=!0):Math.sign(ye)===Math.sign(Fe)&&(Re=!0),Re?(Zt=-ye,Rt=se,de=Math.sqrt(q)):(Zt=se,Rt=ye,de=Math.sqrt(q/2))}return new Bt(Zt/de,Rt/de)}const ot=[];for(let yt=0,Ot=it.length,Dt=Ot-1,Zt=yt+1;yt<Ot;yt++,Dt++,Zt++)Dt===Ot&&(Dt=0),Zt===Ot&&(Zt=0),ot[yt]=lt(it[yt],it[Dt],it[Zt]);const ht=[];let Ut,kt=ot.concat();for(let yt=0,Ot=J;yt<Ot;yt++){const Dt=Z[yt];Ut=[];for(let Zt=0,Rt=Dt.length,de=Rt-1,se=Zt+1;Zt<Rt;Zt++,de++,se++)de===Rt&&(de=0),se===Rt&&(se=0),Ut[Zt]=lt(Dt[Zt],Dt[de],Dt[se]);ht.push(Ut),kt=kt.concat(Ut)}let _e;if(b===0)_e=jo.triangulateShape(it,Z);else{const yt=[],Ot=[];for(let Dt=0;Dt<b;Dt++){const Zt=Dt/b,Rt=S*Math.cos(Zt*Math.PI/2),de=M*Math.sin(Zt*Math.PI/2)+A;for(let se=0,ye=it.length;se<ye;se++){const Ue=K(it[se],ot[se],de);Wt(Ue.x,Ue.y,-Rt),Zt===0&&yt.push(Ue)}for(let se=0,ye=J;se<ye;se++){const Ue=Z[se];Ut=ht[se];const Fe=[];for(let q=0,pn=Ue.length;q<pn;q++){const Re=K(Ue[q],Ut[q],de);Wt(Re.x,Re.y,-Rt),Zt===0&&Fe.push(Re)}Zt===0&&Ot.push(Fe)}}_e=jo.triangulateShape(yt,Ot)}const L=_e.length,et=M+A;for(let yt=0;yt<W;yt++){const Ot=_?K(B[yt],kt[yt],et):B[yt];C?(y.copy(z.normals[0]).multiplyScalar(Ot.x),N.copy(z.binormals[0]).multiplyScalar(Ot.y),D.copy(O[0]).add(y).add(N),Wt(D.x,D.y,D.z)):Wt(Ot.x,Ot.y,0)}for(let yt=1;yt<=g;yt++)for(let Ot=0;Ot<W;Ot++){const Dt=_?K(B[Ot],kt[Ot],et):B[Ot];C?(y.copy(z.normals[yt]).multiplyScalar(Dt.x),N.copy(z.binormals[yt]).multiplyScalar(Dt.y),D.copy(O[yt]).add(y).add(N),Wt(D.x,D.y,D.z)):Wt(Dt.x,Dt.y,v/g*yt)}for(let yt=b-1;yt>=0;yt--){const Ot=yt/b,Dt=S*Math.cos(Ot*Math.PI/2),Zt=M*Math.sin(Ot*Math.PI/2)+A;for(let Rt=0,de=it.length;Rt<de;Rt++){const se=K(it[Rt],ot[Rt],Zt);Wt(se.x,se.y,v+Dt)}for(let Rt=0,de=Z.length;Rt<de;Rt++){const se=Z[Rt];Ut=ht[Rt];for(let ye=0,Ue=se.length;ye<Ue;ye++){const Fe=K(se[ye],Ut[ye],Zt);C?Wt(Fe.x,Fe.y+O[g-1].y,O[g-1].x+Dt):Wt(Fe.x,Fe.y,v+Dt)}}}vt(),At();function vt(){const yt=l.length/3;if(_){let Ot=0,Dt=W*Ot;for(let Zt=0;Zt<L;Zt++){const Rt=_e[Zt];fe(Rt[2]+Dt,Rt[1]+Dt,Rt[0]+Dt)}Ot=g+b*2,Dt=W*Ot;for(let Zt=0;Zt<L;Zt++){const Rt=_e[Zt];fe(Rt[0]+Dt,Rt[1]+Dt,Rt[2]+Dt)}}else{for(let Ot=0;Ot<L;Ot++){const Dt=_e[Ot];fe(Dt[2],Dt[1],Dt[0])}for(let Ot=0;Ot<L;Ot++){const Dt=_e[Ot];fe(Dt[0]+W*g,Dt[1]+W*g,Dt[2]+W*g)}}r.addGroup(yt,l.length/3-yt,0)}function At(){const yt=l.length/3;let Ot=0;Et(it,Ot),Ot+=it.length;for(let Dt=0,Zt=Z.length;Dt<Zt;Dt++){const Rt=Z[Dt];Et(Rt,Ot),Ot+=Rt.length}r.addGroup(yt,l.length/3-yt,1)}function Et(yt,Ot){let Dt=yt.length;for(;--Dt>=0;){const Zt=Dt;let Rt=Dt-1;Rt<0&&(Rt=yt.length-1);for(let de=0,se=g+b*2;de<se;de++){const ye=W*de,Ue=W*(de+1),Fe=Ot+Zt+ye,q=Ot+Rt+ye,pn=Ot+Rt+Ue,Re=Ot+Zt+Ue;Tt(Fe,q,pn,Re)}}}function Wt(yt,Ot,Dt){p.push(yt),p.push(Ot),p.push(Dt)}function fe(yt,Ot,Dt){Gt(yt),Gt(Ot),Gt(Dt);const Zt=l.length/3,Rt=U.generateTopUV(r,l,Zt-3,Zt-2,Zt-1);Ae(Rt[0]),Ae(Rt[1]),Ae(Rt[2])}function Tt(yt,Ot,Dt,Zt){Gt(yt),Gt(Ot),Gt(Zt),Gt(Ot),Gt(Dt),Gt(Zt);const Rt=l.length/3,de=U.generateSideWallUV(r,l,Rt-6,Rt-3,Rt-2,Rt-1);Ae(de[0]),Ae(de[1]),Ae(de[3]),Ae(de[1]),Ae(de[2]),Ae(de[3])}function Gt(yt){l.push(p[yt*3+0]),l.push(p[yt*3+1]),l.push(p[yt*3+2])}function Ae(yt){u.push(yt.x),u.push(yt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return WA(i,r,t)}static fromJSON(t,i){const r=[];for(let u=0,h=t.shapes.length;u<h;u++){const d=i[t.shapes[u]];r.push(d)}const l=t.options.extrudePath;return l!==void 0&&(t.options.extrudePath=new jf[l.type]().fromJSON(l)),new x0(r,t.options)}}const kA={generateTopUV:function(s,t,i,r,l){const u=t[i*3],h=t[i*3+1],d=t[r*3],p=t[r*3+1],m=t[l*3],g=t[l*3+1];return[new Bt(u,h),new Bt(d,p),new Bt(m,g)]},generateSideWallUV:function(s,t,i,r,l,u){const h=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[r*3],g=t[r*3+1],v=t[r*3+2],_=t[l*3],S=t[l*3+1],M=t[l*3+2],A=t[u*3],b=t[u*3+1],E=t[u*3+2];return Math.abs(d-g)<Math.abs(h-m)?[new Bt(h,1-p),new Bt(m,1-v),new Bt(_,1-M),new Bt(A,1-E)]:[new Bt(d,1-p),new Bt(g,1-v),new Bt(S,1-M),new Bt(b,1-E)]}};function WA(s,t,i){if(i.shapes=[],Array.isArray(s))for(let r=0,l=s.length;r<l;r++){const u=s[r];i.shapes.push(u.uuid)}else i.shapes.push(s.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}class S0 extends bn{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],i=12,r=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:l},i=Math.floor(i),l=Be(l,0,Math.PI*2);const u=[],h=[],d=[],p=[],m=[],g=1/i,v=new V,_=new Bt,S=new V,M=new V,A=new V;let b=0,E=0;for(let U=0;U<=t.length-1;U++)switch(U){case 0:b=t[U+1].x-t[U].x,E=t[U+1].y-t[U].y,S.x=E*1,S.y=-b,S.z=E*0,A.copy(S),S.normalize(),p.push(S.x,S.y,S.z);break;case t.length-1:A.normalize(),p.push(A.x,A.y,A.z);break;default:b=t[U+1].x-t[U].x,E=t[U+1].y-t[U].y,S.x=E*1,S.y=-b,S.z=E*0,M.copy(S),S.x+=A.x,S.y+=A.y,S.z+=A.z,S.normalize(),p.push(S.x,S.y,S.z),A.copy(M)}for(let U=0;U<=i;U++){const O=r+U*g*l,C=Math.sin(O),z=Math.cos(O);for(let N=0;N<=t.length-1;N++){v.x=t[N].x*C,v.y=t[N].y,v.z=t[N].x*z,h.push(v.x,v.y,v.z),_.x=U/i,_.y=N/(t.length-1),d.push(_.x,_.y);const y=p[3*N+0]*C,D=p[3*N+1],G=p[3*N+0]*z;m.push(y,D,G)}}for(let U=0;U<i;U++)for(let O=0;O<t.length-1;O++){const C=O+U*t.length,z=C,N=C+t.length,y=C+t.length+1,D=C+1;u.push(z,N,D),u.push(y,D,N)}this.setIndex(u),this.setAttribute("position",new nn(h,3)),this.setAttribute("uv",new nn(d,2)),this.setAttribute("normal",new nn(m,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new S0(t.points,t.segments,t.phiStart,t.phiLength)}}class qs extends bn{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const u=t/2,h=i/2,d=Math.floor(r),p=Math.floor(l),m=d+1,g=p+1,v=t/d,_=i/p,S=[],M=[],A=[],b=[];for(let E=0;E<g;E++){const U=E*_-h;for(let O=0;O<m;O++){const C=O*v-u;M.push(C,-U,0),A.push(0,0,1),b.push(O/d),b.push(1-E/p)}}for(let E=0;E<p;E++)for(let U=0;U<d;U++){const O=U+m*E,C=U+m*(E+1),z=U+1+m*(E+1),N=U+1+m*E;S.push(O,C,N),S.push(C,z,N)}this.setIndex(S),this.setAttribute("position",new nn(M,3)),this.setAttribute("normal",new nn(A,3)),this.setAttribute("uv",new nn(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.width,t.height,t.widthSegments,t.heightSegments)}}class sh extends bn{constructor(t=1,i=32,r=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let m=0;const g=[],v=new V,_=new V,S=[],M=[],A=[],b=[];for(let E=0;E<=r;E++){const U=[],O=E/r,C=h+O*d,z=t*Math.cos(C),N=Math.sqrt(t*t-z*z);let y=0;E===0&&h===0?y=.5/i:E===r&&p===Math.PI&&(y=-.5/i);for(let D=0;D<=i;D++){const G=D/i,B=l+G*u;v.x=-N*Math.cos(B),v.y=z,v.z=N*Math.sin(B),M.push(v.x,v.y,v.z),_.copy(v).normalize(),A.push(_.x,_.y,_.z),b.push(G+y,1-O),U.push(m++)}g.push(U)}for(let E=0;E<r;E++)for(let U=0;U<i;U++){const O=g[E][U+1],C=g[E][U],z=g[E+1][U],N=g[E+1][U+1];(E!==0||h>0)&&S.push(O,C,N),(E!==r-1||p<Math.PI)&&S.push(C,z,N)}this.setIndex(S),this.setAttribute("position",new nn(M,3)),this.setAttribute("normal",new nn(A,3)),this.setAttribute("uv",new nn(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class y0 extends bn{constructor(t=1,i=.4,r=12,l=48,u=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:l,arc:u,thetaStart:h,thetaLength:d},r=Math.floor(r),l=Math.floor(l);const p=[],m=[],g=[],v=[],_=new V,S=new V,M=new V;for(let A=0;A<=r;A++){const b=h+A/r*d;for(let E=0;E<=l;E++){const U=E/l*u;S.x=(t+i*Math.cos(b))*Math.cos(U),S.y=(t+i*Math.cos(b))*Math.sin(U),S.z=i*Math.sin(b),m.push(S.x,S.y,S.z),_.x=t*Math.cos(U),_.y=t*Math.sin(U),M.subVectors(S,_).normalize(),g.push(M.x,M.y,M.z),v.push(E/l),v.push(A/r)}}for(let A=1;A<=r;A++)for(let b=1;b<=l;b++){const E=(l+1)*A+b-1,U=(l+1)*(A-1)+b-1,O=(l+1)*(A-1)+b,C=(l+1)*A+b;p.push(E,U,C),p.push(U,O,C)}this.setIndex(p),this.setAttribute("position",new nn(m,3)),this.setAttribute("normal",new nn(g,3)),this.setAttribute("uv",new nn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new y0(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class M0 extends bn{constructor(t=new $y(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),i=64,r=1,l=8,u=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:l,closed:u};const h=t.computeFrenetFrames(i,u);this.tangents=h.tangents,this.normals=h.normals,this.binormals=h.binormals;const d=new V,p=new V,m=new Bt;let g=new V;const v=[],_=[],S=[],M=[];A(),this.setIndex(M),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(_,3)),this.setAttribute("uv",new nn(S,2));function A(){for(let O=0;O<i;O++)b(O);b(u===!1?i:0),U(),E()}function b(O){g=t.getPointAt(O/i,g);const C=h.normals[O],z=h.binormals[O];for(let N=0;N<=l;N++){const y=N/l*Math.PI*2,D=Math.sin(y),G=-Math.cos(y);p.x=G*C.x+D*z.x,p.y=G*C.y+D*z.y,p.z=G*C.z+D*z.z,p.normalize(),_.push(p.x,p.y,p.z),d.x=g.x+r*p.x,d.y=g.y+r*p.y,d.z=g.z+r*p.z,v.push(d.x,d.y,d.z)}}function E(){for(let O=1;O<=i;O++)for(let C=1;C<=l;C++){const z=(l+1)*(O-1)+(C-1),N=(l+1)*O+(C-1),y=(l+1)*O+C,D=(l+1)*(O-1)+C;M.push(z,N,D),M.push(N,y,D)}}function U(){for(let O=0;O<=i;O++)for(let C=0;C<=l;C++)m.x=O/i,m.y=C/l,S.push(m.x,m.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new M0(new jf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function rl(s){const t={};for(const i in s){t[i]={};for(const r in s[i]){const l=s[i][r];if(wS(l))l.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone();else if(Array.isArray(l))if(wS(l[0])){const u=[];for(let h=0,d=l.length;h<d;h++)u[h]=l[h].clone();t[i][r]=u}else t[i][r]=l.slice();else t[i][r]=l}}return t}function gi(s){const t={};for(let i=0;i<s.length;i++){const r=rl(s[i]);for(const l in r)t[l]=r[l]}return t}function wS(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function qA(s){const t=[];for(let i=0;i<s.length;i++)t.push(s[i].clone());return t}function sM(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}const $f={clone:rl,merge:gi};var YA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends ol{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YA,this.fragmentShader=ZA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rl(t.uniforms),this.uniformsGroups=qA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const r in t.uniforms){const l=t.uniforms[r];switch(this.uniforms[r]={},l.type){case"t":this.uniforms[r].value=i[l.value]||null;break;case"c":this.uniforms[r].value=new Ne().setHex(l.value);break;case"v2":this.uniforms[r].value=new Bt().fromArray(l.value);break;case"v3":this.uniforms[r].value=new V().fromArray(l.value);break;case"v4":this.uniforms[r].value=new Mn().fromArray(l.value);break;case"m3":this.uniforms[r].value=new Ce().fromArray(l.value);break;case"m4":this.uniforms[r].value=new fn().fromArray(l.value);break;default:this.uniforms[r].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class KA extends Ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class QA extends ol{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class JA extends ol{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ef=new V,Tf=new os,Xa=new V;class oM extends Ea{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=ba,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ef,Tf,Xa),Xa.x===1&&Xa.y===1&&Xa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ef,Tf,Xa.set(1,1,1)).invert()}updateWorldMatrix(t,i,r=!1){const l=super.updateWorldMatrix(t,i,r);return this.matrixWorld.decompose(Ef,Tf,Xa),Xa.x===1&&Xa.y===1&&Xa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ef,Tf,Xa.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}}const es=new V,RS=new Bt,CS=new Bt;class ea extends oM{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=yu*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yu*2*Math.atan(Math.tan(mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,i){return this.getViewBounds(t,RS,CS),i.subVectors(CS,RS)}setViewOffset(t,i,r,l,u,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(mu*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*r/m,l*=h.width/p,r*=h.height/m}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class lM extends oM{constructor(t=-1,i=1,r=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-t,h=r+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class jA extends bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class $A extends Vy{constructor(t,i,r=1){super(t,i),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const i=super.clone(t);return i.meshPerAttribute=this.meshPerAttribute,i}toJSON(t){const i=super.toJSON(t);return i.isInstancedInterleavedBuffer=!0,i.meshPerAttribute=this.meshPerAttribute,i}}const Zo=-90,Ko=1;class b0 extends Ea{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ea(Zo,Ko,t,i);l.layers=this.layers,this.add(l);const u=new ea(Zo,Ko,t,i);u.layers=this.layers,this.add(u);const h=new ea(Zo,Ko,t,i);h.layers=this.layers,this.add(h);const d=new ea(Zo,Ko,t,i);d.layers=this.layers,this.add(d);const p=new ea(Zo,Ko,t,i);p.layers=this.layers,this.add(p);const m=new ea(Zo,Ko,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(t===ba)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Wf)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,g]=this.children,v=t.getRenderTarget(),_=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const A=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(r,0,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(r,1,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(r,2,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(r,3,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(r,4,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),r.texture.mipmapsAutoUpdate=A,t.setRenderTarget(r,5,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),t.setRenderTarget(v,_,S),t.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class t3 extends ea{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class e3{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=n3.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function n3(){this._document.hidden===!1&&this.reset()}function DS(s,t,i,r){const l=i3(r);switch(i){case Cy:return s*t;case r0:return s*t/l.components*l.byteLength;case s0:return s*t/l.components*l.byteLength;case Xs:return s*t*2/l.components*l.byteLength;case o0:return s*t*2/l.components*l.byteLength;case Dy:return s*t*3/l.components*l.byteLength;case Ma:return s*t*4/l.components*l.byteLength;case l0:return s*t*4/l.components*l.byteLength;case Lf:case Of:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pf:case zf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sm:case Mm:return Math.max(s,16)*Math.max(t,8)/4;case xm:case ym:return Math.max(s,8)*Math.max(t,8)/2;case bm:case Em:case Am:case wm:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tm:case Gf:case Rm:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cm:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dm:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Nm:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Um:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Lm:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Om:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pm:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zm:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Im:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Bm:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fm:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Hm:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Gm:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vm:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Xm:case km:case Wm:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qm:case Ym:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Vf:case Zm:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function i3(s){switch(s){case na:case Ty:return{byteLength:1,components:1};case Su:case Ay:case Si:return{byteLength:2,components:1};case i0:case a0:return{byteLength:2,components:4};case Ya:case n0:case Hi:return{byteLength:4,components:1};case wy:case Ry:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:e0}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=e0);function uM(){let s=null,t=!1,i=null,r=null;function l(u,h){r=s.requestAnimationFrame(l),i(u,h)}return{start:function(){t!==!0&&i!==null&&s!==null&&(r=s.requestAnimationFrame(l),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){s=u}}}function a3(s){const t=new WeakMap;function i(p,m){const g=p.array,v=p.usage,_=g.byteLength,S=s.createBuffer();s.bindBuffer(m,S),s.bufferData(m,g,v),p.onUploadCallback();let M;if(g instanceof Float32Array)M=s.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=s.HALF_FLOAT;else if(g instanceof Uint16Array)M=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=s.SHORT;else if(g instanceof Uint32Array)M=s.UNSIGNED_INT;else if(g instanceof Int32Array)M=s.INT;else if(g instanceof Int8Array)M=s.BYTE;else if(g instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:p.version,size:_}}function r(p,m,g){const v=m.array,_=m.updateRanges;if(s.bindBuffer(g,p),_.length===0)s.bufferSubData(g,0,v);else{_.sort(l);let S=0;for(let M=1;M<_.length;M++){const A=_[S],b=_[M];b.start<=A.start+A.count+1?A.count=Math.max(A.count,b.start+b.count-A.start):(++S,_[S]=b)}_.length=S+1;for(let M=0,A=_.length;M<A;M++){const b=_[M];s.bufferSubData(g,b.start*v.BYTES_PER_ELEMENT,v,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p,m){return p.start-m.start}function u(p){return p.isInterleavedBufferAttribute&&(p=p.data),t.get(p)}function h(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=t.get(p);m&&(s.deleteBuffer(m.buffer),t.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const v=t.get(p);(!v||v.version<p.version)&&t.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const g=t.get(p);if(g===void 0)t.set(p,i(p,m));else if(g.version<p.version){if(g.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,p,m),g.version=p.version}}return{get:u,remove:h,update:d}}var r3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,o3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,h3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,p3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,x3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,R3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,C3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,D3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O3="gl_FragColor = linearToOutputTexel( gl_FragColor );",P3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,I3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,F3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,G3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,q3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Q3=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,J3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ew=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,nw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,iw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,aw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ow=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_w=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ew=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Aw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ww=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ow=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Gw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ww=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$w=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,i2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,f2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,h2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,d2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,x2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,b2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,T2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,A2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,C2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,L2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:r3,alphahash_pars_fragment:s3,alphamap_fragment:o3,alphamap_pars_fragment:l3,alphatest_fragment:u3,alphatest_pars_fragment:c3,aomap_fragment:f3,aomap_pars_fragment:h3,batching_pars_vertex:d3,batching_vertex:p3,begin_vertex:m3,beginnormal_vertex:g3,bsdfs:v3,iridescence_fragment:_3,bumpmap_pars_fragment:x3,clipping_planes_fragment:S3,clipping_planes_pars_fragment:y3,clipping_planes_pars_vertex:M3,clipping_planes_vertex:b3,color_fragment:E3,color_pars_fragment:T3,color_pars_vertex:A3,color_vertex:w3,common:R3,defaultnormal_vertex:C3,displacementmap_pars_vertex:D3,displacementmap_vertex:N3,emissivemap_fragment:U3,emissivemap_pars_fragment:L3,colorspace_fragment:O3,colorspace_pars_fragment:P3,envmap_fragment:z3,envmap_common_pars_fragment:I3,envmap_pars_fragment:B3,envmap_pars_vertex:F3,envmap_physical_pars_fragment:Q3,envmap_vertex:H3,fog_vertex:G3,fog_pars_vertex:V3,fog_fragment:X3,fog_pars_fragment:k3,gradientmap_pars_fragment:W3,lightmap_pars_fragment:q3,lights_lambert_fragment:Y3,lights_lambert_pars_fragment:Z3,lights_pars_begin:K3,lights_toon_fragment:J3,lights_toon_pars_fragment:j3,lights_phong_fragment:$3,lights_phong_pars_fragment:tw,lights_physical_fragment:ew,lights_physical_pars_fragment:nw,lights_fragment_begin:iw,lights_fragment_maps:aw,lights_fragment_end:rw,lightprobes_pars_fragment:sw,logdepthbuf_fragment:ow,logdepthbuf_pars_fragment:lw,logdepthbuf_pars_vertex:uw,logdepthbuf_vertex:cw,map_fragment:fw,map_pars_fragment:hw,map_particle_fragment:dw,map_particle_pars_fragment:pw,metalnessmap_fragment:mw,metalnessmap_pars_fragment:gw,morphinstance_vertex:vw,morphcolor_vertex:_w,morphnormal_vertex:xw,morphtarget_pars_vertex:Sw,morphtarget_vertex:yw,normal_fragment_begin:Mw,normal_fragment_maps:bw,normal_pars_fragment:Ew,normal_pars_vertex:Tw,normal_vertex:Aw,normalmap_pars_fragment:ww,clearcoat_normal_fragment_begin:Rw,clearcoat_normal_fragment_maps:Cw,clearcoat_pars_fragment:Dw,iridescence_pars_fragment:Nw,opaque_fragment:Uw,packing:Lw,premultiplied_alpha_fragment:Ow,project_vertex:Pw,dithering_fragment:zw,dithering_pars_fragment:Iw,roughnessmap_fragment:Bw,roughnessmap_pars_fragment:Fw,shadowmap_pars_fragment:Hw,shadowmap_pars_vertex:Gw,shadowmap_vertex:Vw,shadowmask_pars_fragment:Xw,skinbase_vertex:kw,skinning_pars_vertex:Ww,skinning_vertex:qw,skinnormal_vertex:Yw,specularmap_fragment:Zw,specularmap_pars_fragment:Kw,tonemapping_fragment:Qw,tonemapping_pars_fragment:Jw,transmission_fragment:jw,transmission_pars_fragment:$w,uv_pars_fragment:t2,uv_pars_vertex:e2,uv_vertex:n2,worldpos_vertex:i2,background_vert:a2,background_frag:r2,backgroundCube_vert:s2,backgroundCube_frag:o2,cube_vert:l2,cube_frag:u2,depth_vert:c2,depth_frag:f2,distance_vert:h2,distance_frag:d2,equirect_vert:p2,equirect_frag:m2,linedashed_vert:g2,linedashed_frag:v2,meshbasic_vert:_2,meshbasic_frag:x2,meshlambert_vert:S2,meshlambert_frag:y2,meshmatcap_vert:M2,meshmatcap_frag:b2,meshnormal_vert:E2,meshnormal_frag:T2,meshphong_vert:A2,meshphong_frag:w2,meshphysical_vert:R2,meshphysical_frag:C2,meshtoon_vert:D2,meshtoon_frag:N2,points_vert:U2,points_frag:L2,shadow_vert:O2,shadow_frag:P2,sprite_vert:z2,sprite_frag:I2};class E0 extends Mi{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new qy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new rs(5,5,5),u=new Ci({name:"CubemapFromEquirect",uniforms:rl(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:xi,blending:Fs});u.uniforms.tEquirect.value=i;const h=new Un(l,u),d=i.minFilter;return i.minFilter===Vs&&(i.minFilter=_i),new b0(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,r=!0,l=!0){const u=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,r,l);t.setRenderTarget(u)}}class cM{constructor(t,i){this._renderer=t,this._name=i,this._cubeCamera=new b0(1,10,null),this._boxMesh=new Un(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,i){let r;return t.mapping===ss||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=US(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=NS(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=t,this.render(i,0,r),i}render(t,i,r){const l=this._boxMesh,u=this._cubeCamera;l.material=r,u.renderTarget=t,u.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),u.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=US(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=NS(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function th(s,t,i){return new E0(s,{minFilter:Vs,generateMipmaps:t,type:Si,colorSpace:Xf,depthBuffer:i})}function ll(s,t,i){return new Ci({name:s,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:i,side:xi,blending:Fs,depthTest:!1,depthWrite:!1})}function NS(s){return ll(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function US(s){return ll(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const B2=256,LS=256,F2=512;class H2{constructor(t){this._cubeMapGenerator=new cM(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,i,r=null){const l=i*9-1,u=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,h=Math.min(Math.max(Zf(6/u),16),B2),d=Math.min(2*h,LS),p=2/d,m=2/h,g=Math.max(Math.sqrt(Math.max(u*u-m*m/3-p*p/6,0)),.25*m);r!==null&&r.width!==h&&(r.dispose(),r=null),r===null&&(r=th(h,!1,!1),r.texture.minFilter=_i);const v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=G2());const _=this._blurMaterial.uniforms;return _.envMap.value=v.texture,_.falloff.value=-.5/(g*g),_.level.value=Math.log2(v.width/d),_.sourceSize.value=d,_.radius.value=h>16?Math.ceil(4*g/p):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const i=t.image,l=t.mapping===ss||t.mapping===Gs?i[0].width||i[0].image.width:i.width/8,u=Math.min(Math.max(Zf(l),LS),F2);return this._sourceTarget!==null&&this._sourceTarget.width!==u&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(u,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function G2(){return ll("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const te={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},qa={basic:{uniforms:gi([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:gi([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:gi([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:gi([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:gi([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:gi([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:gi([te.points,te.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:gi([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:gi([te.common,te.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:gi([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:gi([te.sprite,te.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:gi([te.common,te.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:gi([te.lights,te.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};qa.physical={uniforms:gi([qa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const Af={r:0,b:0,g:0},V2=new fn,fM=new Ce;fM.set(-1,0,0,0,1,0,0,0,1);function X2(s,t,i,r,l,u){const h=new Ne(0);let d=l===!0?0:1,p,m,g=null,v=0,_=null,S=new WeakMap,M=null;function A(z){let N=z.isScene===!0?z.background:null;if(N&&N.isTexture){const y=N.mapping;(y===ss||y===Gs||y===Nf||y===Uf)&&z.backgroundBlurriness>0&&N.isPMREMTexture===!1?N=b(z):N=t.get(N)}return N}function b(z){const N=z.background;let y=S.get(z);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},S.set(z,y));const D=z.backgroundBlurriness;if(y.texture!==N||y.version!==N.pmremVersion||y.blurriness!==D){const G=N.image;if(!(G&&(N.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;M===null&&(M=new H2(s)),y.renderTarget=M.fromTexture(N,D,y.renderTarget),y.texture!==N&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),N.addEventListener("dispose",y.onTextureDispose),y.texture=N),y.version=N.pmremVersion,y.blurriness=D}return y.renderTarget.texture}function E(z){let N=!1;const y=A(z);y===null?O(h,d):y&&y.isColor&&(O(y,1),N=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,u):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(s.autoClear||N)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function U(z,N){const y=A(N);y&&y.isCubeTexture?(m===void 0&&(m=new Un(new rs(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:rl(qa.backgroundCube.uniforms),vertexShader:qa.backgroundCube.vertexShader,fragmentShader:qa.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(D,G,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=y,m.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(V2.makeRotationFromEuler(N.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(fM),m.material.toneMapped=Ye.getTransfer(y.colorSpace)!==cn,(g!==y||v!==y.version||_!==s.toneMapping)&&(m.material.needsUpdate=!0,g=y,v=y.version,_=s.toneMapping),m.layers.enableAll(),z.unshift(m,m.geometry,m.material,0,0,null)):y&&y.isTexture&&(p===void 0&&(p=new Un(new qs(2,2),new Ci({name:"BackgroundMaterial",uniforms:rl(qa.background.uniforms),vertexShader:qa.background.vertexShader,fragmentShader:qa.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=y,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Ye.getTransfer(y.colorSpace)!==cn,y.matrixAutoUpdate===!0&&y.updateMatrix(),p.material.uniforms.uvTransform.value.copy(y.matrix),(g!==y||v!==y.version||_!==s.toneMapping)&&(p.material.needsUpdate=!0,g=y,v=y.version,_=s.toneMapping),p.layers.enableAll(),z.unshift(p,p.geometry,p.material,0,0,null))}function O(z,N){z.getRGB(Af,sM(s)),i.buffers.color.setClear(Af.r,Af.g,Af.b,N,u)}function C(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),S=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return h},setClearColor:function(z,N=1){h.set(z),d=N,O(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(z){d=z,O(h,d)},render:E,addToRenderList:U,dispose:C}}function k2(s,t){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=_(null);let u=l,h=!1;function d(Z,Q,k,J,it){let K=!1;const W=v(Z,J,k,Q);u!==W&&(u=W,m(u.object)),K=S(Z,J,k,it),K&&M(Z,J,k,it),it!==null&&t.update(it,s.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,C(Z,Q,k,J),it!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function p(){return s.createVertexArray()}function m(Z){return s.bindVertexArray(Z)}function g(Z){return s.deleteVertexArray(Z)}function v(Z,Q,k,J){const it=J.wireframe===!0;let K=r[Q.id];K===void 0&&(K={},r[Q.id]=K);const W=Z.isInstancedMesh===!0?Z.id:0;let lt=K[W];lt===void 0&&(lt={},K[W]=lt);let ot=lt[k.id];ot===void 0&&(ot={},lt[k.id]=ot);let ht=ot[it];return ht===void 0&&(ht=_(p()),ot[it]=ht),ht}function _(Z){const Q=[],k=[],J=[];for(let it=0;it<i;it++)Q[it]=0,k[it]=0,J[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:k,attributeDivisors:J,object:Z,attributes:{},index:null}}function S(Z,Q,k,J){const it=u.attributes,K=Q.attributes;let W=0;const lt=k.getAttributes();for(const ot in lt)if(lt[ot].location>=0){const Ut=it[ot];let kt=K[ot];if(kt===void 0&&(ot==="instanceMatrix"&&Z.instanceMatrix&&(kt=Z.instanceMatrix),ot==="instanceColor"&&Z.instanceColor&&(kt=Z.instanceColor)),Ut===void 0||Ut.attribute!==kt||kt&&Ut.data!==kt.data)return!0;W++}return u.attributesNum!==W||u.index!==J}function M(Z,Q,k,J){const it={},K=Q.attributes;let W=0;const lt=k.getAttributes();for(const ot in lt)if(lt[ot].location>=0){let Ut=K[ot];Ut===void 0&&(ot==="instanceMatrix"&&Z.instanceMatrix&&(Ut=Z.instanceMatrix),ot==="instanceColor"&&Z.instanceColor&&(Ut=Z.instanceColor));const kt={};kt.attribute=Ut,Ut&&Ut.data&&(kt.data=Ut.data),it[ot]=kt,W++}u.attributes=it,u.attributesNum=W,u.index=J}function A(){const Z=u.newAttributes;for(let Q=0,k=Z.length;Q<k;Q++)Z[Q]=0}function b(Z){E(Z,0)}function E(Z,Q){const k=u.newAttributes,J=u.enabledAttributes,it=u.attributeDivisors;k[Z]=1,J[Z]===0&&(s.enableVertexAttribArray(Z),J[Z]=1),it[Z]!==Q&&(s.vertexAttribDivisor(Z,Q),it[Z]=Q)}function U(){const Z=u.newAttributes,Q=u.enabledAttributes;for(let k=0,J=Q.length;k<J;k++)Q[k]!==Z[k]&&(s.disableVertexAttribArray(k),Q[k]=0)}function O(Z,Q,k,J,it,K,W){W===!0?s.vertexAttribIPointer(Z,Q,k,it,K):s.vertexAttribPointer(Z,Q,k,J,it,K)}function C(Z,Q,k,J){A();const it=J.attributes,K=k.getAttributes(),W=Q.defaultAttributeValues;for(const lt in K){const ot=K[lt];if(ot.location>=0){let ht=it[lt];if(ht===void 0&&(lt==="instanceMatrix"&&Z.instanceMatrix&&(ht=Z.instanceMatrix),lt==="instanceColor"&&Z.instanceColor&&(ht=Z.instanceColor)),ht!==void 0){const Ut=ht.normalized,kt=ht.itemSize,_e=t.get(ht);if(_e===void 0)continue;const L=_e.buffer,et=_e.type,vt=_e.bytesPerElement,At=et===s.INT||et===s.UNSIGNED_INT||ht.gpuType===n0;if(ht.isInterleavedBufferAttribute){const Et=ht.data,Wt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,fe=ht.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Tt=0;Tt<ot.locationSize;Tt++)E(ot.location+Tt,Et.meshPerAttribute);Z.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Tt=0;Tt<ot.locationSize;Tt++)b(ot.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,L);for(let Tt=0;Tt<ot.locationSize;Tt++)O(ot.location+Tt,kt/ot.locationSize,et,Ut,Wt*vt,(fe+kt/ot.locationSize*Tt)*vt,At)}else{if(ht.isInstancedBufferAttribute){for(let Et=0;Et<ot.locationSize;Et++)E(ot.location+Et,ht.meshPerAttribute);Z.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Et=0;Et<ot.locationSize;Et++)b(ot.location+Et);s.bindBuffer(s.ARRAY_BUFFER,L);for(let Et=0;Et<ot.locationSize;Et++)O(ot.location+Et,kt/ot.locationSize,et,Ut,kt*vt,kt/ot.locationSize*Et*vt,At)}}else if(W!==void 0){const Ut=W[lt];if(Ut!==void 0)switch(Ut.length){case 2:s.vertexAttrib2fv(ot.location,Ut);break;case 3:s.vertexAttrib3fv(ot.location,Ut);break;case 4:s.vertexAttrib4fv(ot.location,Ut);break;default:s.vertexAttrib1fv(ot.location,Ut)}}}}U()}function z(){G();for(const Z in r){const Q=r[Z];for(const k in Q){const J=Q[k];for(const it in J){const K=J[it];for(const W in K)g(K[W].object),delete K[W];delete J[it]}}delete r[Z]}}function N(Z){if(r[Z.id]===void 0)return;const Q=r[Z.id];for(const k in Q){const J=Q[k];for(const it in J){const K=J[it];for(const W in K)g(K[W].object),delete K[W];delete J[it]}}delete r[Z.id]}function y(Z){for(const Q in r){const k=r[Q];for(const J in k){const it=k[J];if(it[Z.id]===void 0)continue;const K=it[Z.id];for(const W in K)g(K[W].object),delete K[W];delete it[Z.id]}}}function D(Z){for(const Q in r){const k=r[Q],J=Z.isInstancedMesh===!0?Z.id:0,it=k[J];if(it!==void 0){for(const K in it){const W=it[K];for(const lt in W)g(W[lt].object),delete W[lt];delete it[K]}delete k[J],Object.keys(k).length===0&&delete r[Q]}}}function G(){B(),h=!0,u!==l&&(u=l,m(u.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:B,dispose:z,releaseStatesOfGeometry:N,releaseStatesOfObject:D,releaseStatesOfProgram:y,initAttributes:A,enableAttribute:b,disableUnusedAttributes:U}}function W2(s,t,i){let r;function l(p){r=p}function u(p,m){s.drawArrays(r,p,m),i.update(m,r,1)}function h(p,m,g){g!==0&&(s.drawArraysInstanced(r,p,m,g),i.update(m,r,g))}function d(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,g);let _=0;for(let S=0;S<g;S++)_+=m[S];i.update(_,r,1)}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function q2(s,t,i,r){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");l=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(y){return!(y!==Ma&&r.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(y){const D=y===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==na&&y!==Hi&&!D&&r.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function p(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(be("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),b=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),E=s.getParameter(s.MAX_VERTEX_ATTRIBS),U=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),O=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),z=s.getParameter(s.MAX_SAMPLES),N=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:S,maxVertexTextures:M,maxTextureSize:A,maxCubemapSize:b,maxAttributes:E,maxVertexUniforms:U,maxVaryings:O,maxFragmentUniforms:C,maxSamples:z,samples:N}}function Y2(s){const t=this;let i=null,r=0,l=!1,u=!1;const h=new ns,d=new Ce,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const S=v.length!==0||_||r!==0||l;return l=_,r=v.length,S},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,_){i=g(v,_,0)},this.setState=function(v,_,S){const M=v.clippingPlanes,A=v.clipIntersection,b=v.clipShadows,E=s.get(v);if(!l||M===null||M.length===0||u&&!b)u?g(null):m();else{const U=u?0:r,O=U*4;let C=E.clippingState||null;p.value=C,C=g(M,_,O,S);for(let z=0;z!==O;++z)C[z]=i[z];E.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function g(v,_,S,M){const A=v!==null?v.length:0;let b=null;if(A!==0){if(b=p.value,M!==!0||b===null){const E=S+A*4,U=_.matrixWorldInverse;d.getNormalMatrix(U),(b===null||b.length<E)&&(b=new Float32Array(E));for(let O=0,C=S;O!==A;++O,C+=4)h.copy(v[O]).applyMatrix4(U,d),h.normal.toArray(b,C),b[C+3]=h.constant}p.value=b,p.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,b}}const OS=256,Z2=3,K2=20,hM=256,dM=16,Q2=3,J2=new V,j2=new Ne;class eh{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cM(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,l=100,u={}){const{size:h=256,position:d=J2}=u,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),g=this._getSourceTarget(!0);i>0&&(g.texture.mipmapsAutoUpdate=!1);const v=p.autoClear,_=p.autoClearColor,S=p.autoClearDepth,M=p.autoClearStencil,A=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,A===null&&(t.background=p.getClearColor(j2));const b=new b0(r,l,g);return b.position.copy(d),b.update(p,t),p.autoClear=v,p.autoClearColor=_,p.autoClearDepth=S,p.autoClearStencil=M,t.background=A,i>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(OS,Zf(t))}_fromTexture(t,i){t.mapping===ss||t.mapping===Gs?this._setSize(t.image.length===0?OS:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const t=this._cubeSize,i=th(t,!1,!1),r=Math.log2(t)-Z2;for(let l=0;l<=r;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=th(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$2(),this._integrationMaterial=tR());const i=this._cubeSize,r=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/dM);for(let h=0;h<=r;h++){const d=eh.lodToRoughness(h,r);if(h>r-Q2)u.roughness.value=d,this._cubeMapGenerator.render(t,h,this._integrationMaterial);else{const p=d>0?Math.log2(i)+.5*Math.log2(6/(hM*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=p,this._cubeMapGenerator.render(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=eR());const r=this._blurMaterial,l=r.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._cubeMapGenerator.render(t,0,r),l.envMap.value=t.texture,this._cubeMapGenerator.render(u,0,r)}}function $2(){return ll("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hM}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tR(){return ll("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dM}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eR(){return ll("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function nR(s){let t=new WeakMap,i=new WeakMap,r=null;function l(_,S=!1){return _==null?null:S?h(_):u(_)}function u(_){if(_&&_.isTexture){const S=_.mapping;if(S===Nf||S===Uf)if(t.has(_)){const M=t.get(_).texture;return d(M,_.mapping)}else{const M=_.image;if(M&&M.height>0){const A=new E0(M.height);return A.fromEquirectangularTexture(s,_),t.set(_,A),_.addEventListener("dispose",m),d(A.texture,_.mapping)}else return null}}return _}function h(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const S=_.mapping,M=S===Nf||S===Uf,A=S===ss||S===Gs;if(M||A){let b=i.get(_);const E=b!==void 0?b.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==E)return r===null&&(r=new eh(s)),b=M?r.fromEquirectangular(_,b):r.fromCubemap(_,b),b.texture.pmremVersion=_.pmremVersion,i.set(_,b),b.texture;if(b!==void 0)return b.texture;{const U=_.image;return M&&U&&U.height>0||A&&U&&p(U)?(r===null&&(r=new eh(s)),b=M?r.fromEquirectangular(_):r.fromCubemap(_),b.texture.pmremVersion=_.pmremVersion,i.set(_,b),_.addEventListener("dispose",g),b.texture):null}}}return _}function d(_,S){return S===Nf?_.mapping=ss:S===Uf&&(_.mapping=Gs),_}function p(_){let S=0;const M=6;for(let A=0;A<M;A++)_[A]!==void 0&&S++;return S===M}function m(_){const S=_.target;S.removeEventListener("dispose",m);const M=t.get(S);M!==void 0&&(t.delete(S),M.dispose())}function g(_){const S=_.target;S.removeEventListener("dispose",g);const M=i.get(S);M!==void 0&&(i.delete(S),M.dispose())}function v(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:v}}function iR(s){const t={};function i(r){if(t[r]!==void 0)return t[r];const l=s.getExtension(r);return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&gr("WebGLRenderer: "+r+" extension not supported."),l}}}function aR(s,t,i,r){const l={},u=new WeakMap,h=new FinalizationRegistry(M=>delete l[M]);function d(M){p(M.target)}function p(M){M.index!==null&&t.remove(M.index);for(const b in M.attributes)t.remove(M.attributes[b]);M.removeEventListener("dispose",d),delete l[M.id],h.unregister(M);const A=u.get(M);A&&(t.remove(A),u.delete(M)),r.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,i.memory.geometries--}function m(M,A){return l[A.id]!==void 0||(A.addEventListener("dispose",d),l[A.id]=new WeakRef(A),h.register(A,A.id,A),i.memory.geometries++),A}function g(M){const A=M.attributes;for(const b in A)t.update(A[b],s.ARRAY_BUFFER)}function v(M){const A=M.index,b=M.attributes.position;let E=0;if(b===void 0)return;const U=A!==null?A.count:b.count-1,O=b.count>=65535?Gy:Hy,C=new O(Math.ceil(U/3)*6,1),z=C.array;if(A!==null){const y=A.array;E=A.version;for(let D=0,G=0;D<U;D+=3){const B=y[D+0],Z=y[D+1],Q=y[D+2];z[G++]=B,z[G++]=Z,z[G++]=Z,z[G++]=Q,z[G++]=Q,z[G++]=B}}else{E=b.version;for(let y=0,D=0;y<U;y+=3){const G=y+0,B=y+1,Z=y+2;z[D++]=G,z[D++]=B,z[D++]=B,z[D++]=Z,z[D++]=Z,z[D++]=G}}C.version=E;const N=u.get(M);N&&t.remove(N),u.set(M,C)}function _(M){const A=u.get(M);if(A){const b=M.index;b!==null&&A.version<b.version&&v(M)}else v(M);return u.get(M)}function S(){for(const M in l){const A=l[M].deref();A!==void 0&&p(A)}}return{get:m,update:g,getWireframeAttribute:_,dispose:S}}function rR(s,t,i){let r;function l(v){r=v}let u,h;function d(v){u=v.type,h=v.bytesPerElement}function p(v,_){s.drawElements(r,_,u,v*h),i.update(_,r,1)}function m(v,_,S){S!==0&&(s.drawElementsInstanced(r,_,u,v*h,S),i.update(_,r,S))}function g(v,_,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,u,v,0,S);let A=0;for(let b=0;b<S;b++)A+=_[b];i.update(A,r,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g}function sR(s){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,h,d){switch(i.calls++,h){case s.TRIANGLES:i.triangles+=d*(u/3);break;case s.LINES:i.lines+=d*(u/2);break;case s.LINE_STRIP:i.lines+=d*(u-1);break;case s.LINE_LOOP:i.lines+=d*u;break;case s.POINTS:i.points+=d*u;break;default:en("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function oR(s,t,i){const r=new WeakMap,l=new Mn;function u(h,d,p){const m=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let _=r.get(d);if(_===void 0||_.count!==v){let G=function(){y.dispose(),r.delete(d),d.removeEventListener("dispose",G)};_!==void 0&&_.texture.dispose();const S=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,A=d.morphAttributes.color!==void 0,b=d.morphAttributes.position||[],E=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let O=0;S===!0&&(O=1),M===!0&&(O=2),A===!0&&(O=3);let C=d.attributes.position.count*O,z=1;C>t.maxTextureSize&&(z=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const N=new Float32Array(C*z*4*v),y=new zy(N,C,z,v);y.type=Hi,y.needsUpdate=!0;const D=O*4;for(let B=0;B<v;B++){const Z=b[B],Q=E[B],k=U[B],J=C*z*4*B;for(let it=0;it<Z.count;it++){const K=it*D;S===!0&&(l.fromBufferAttribute(Z,it),N[J+K+0]=l.x,N[J+K+1]=l.y,N[J+K+2]=l.z,N[J+K+3]=0),M===!0&&(l.fromBufferAttribute(Q,it),N[J+K+4]=l.x,N[J+K+5]=l.y,N[J+K+6]=l.z,N[J+K+7]=0),A===!0&&(l.fromBufferAttribute(k,it),N[J+K+8]=l.x,N[J+K+9]=l.y,N[J+K+10]=l.z,N[J+K+11]=k.itemSize===4?l.w:1)}}_={count:v,texture:y,size:new Bt(C,z)},r.set(d,_),d.addEventListener("dispose",G)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",h.morphTexture,i);else{let S=0;for(let A=0;A<m.length;A++)S+=m[A];const M=d.morphTargetsRelative?1:1-S;p.getUniforms().setValue(s,"morphTargetBaseInfluence",M),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:u}}function lR(s,t,i,r,l){let u=new WeakMap;function h(m){const g=l.render.frame,v=m.geometry,_=t.get(m,v);if(u.get(_)!==g&&(t.update(_),u.set(_,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==g&&(i.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,s.ARRAY_BUFFER),u.set(m,g))),m.isSkinnedMesh){const S=m.skeleton;u.get(S)!==g&&(S.update(),u.set(S,g))}return _}function d(){u=new WeakMap}function p(m){const g=m.target;g.removeEventListener("dispose",p),r.releaseStatesOfObject(g),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:h,dispose:d}}const uR={[vy]:"LINEAR_TONE_MAPPING",[_y]:"REINHARD_TONE_MAPPING",[xy]:"CINEON_TONE_MAPPING",[Sy]:"ACES_FILMIC_TONE_MAPPING",[My]:"AGX_TONE_MAPPING",[by]:"NEUTRAL_TONE_MAPPING",[yy]:"CUSTOM_TONE_MAPPING"};function cR(s,t,i,r,l,u){const h=new Mi(t,i,{type:s,depthBuffer:l,stencilBuffer:u,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const g=new bn;g.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new nn([0,2,0,0,2,0],2));const v=new KA({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new Un(g,v),S=new lM(-1,1,1,-1,0,1);let M=null,A=null,b=!1,E,U=null,O=[],C=!1,z=performance.now();this.setSize=function(N,y){h.setSize(N,y),d!==null&&d.setSize(N,y),p!==null&&p.setSize(N,y);for(let D=0;D<O.length;D++){const G=O[D];G.setSize&&G.setSize(N,y)}},this.setEffects=function(N){O=N,C=O.length>0&&O[0].isRenderPass===!0;const y=h.width,D=h.height;O.length>0&&d===null&&(d=new Mi(y,D,{type:Si,depthBuffer:!1,stencilBuffer:!1}),p=new Mi(y,D,{type:Si,depthBuffer:!1,stencilBuffer:!1}));const G=l===!0&&O.some(B=>B.needsDepthTexture===!0);G!==(h.depthTexture!==null)&&(G===!0&&m===null&&(m=new nl(y,D),u===!0&&(m.format=pr,m.type=el)),h.dispose(),h.depthTexture=G?m:null,h.resolveDepthBuffer=G,h.storeMultisampledDepthBuffer=G);for(let B=0;B<O.length;B++){const Z=O[B];Z.setSize&&Z.setSize(y,D),G&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(m)}},this.begin=function(N,y){if(b||N.toneMapping===_r&&O.length===0)return!1;if(U=y,y!==null){const D=y.width,G=y.height;(h.width!==D||h.height!==G)&&this.setSize(D,G)}return C===!1&&N.setRenderTarget(h),E=N.toneMapping,N.toneMapping=_r,!0},this.hasRenderPass=function(){return C},this.end=function(N){N.toneMapping=E,b=!0;const y=performance.now(),D=(y-z)/1e3;z=y;let G=h,B=d;for(let Z=0;Z<O.length;Z++){const Q=O[Z];Q.enabled!==!1&&(Q.render(N,B,G,D),Q.needsSwap!==!1&&(G=B,B=B===d?p:d))}if(M!==N.outputColorSpace||A!==N.toneMapping){M=N.outputColorSpace,A=N.toneMapping,v.defines={},Ye.getTransfer(M)===cn&&(v.defines.SRGB_TRANSFER="");const Z=uR[A];Z&&(v.defines[Z]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=G.texture,N.setRenderTarget(U),N.render(_,S),U=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),g.dispose(),v.dispose()}}const pM=new yi,mM=new nl(1,1),gM=new Yy(1),vM=new zy,_M=new YT,xM=new qy,PS=[],zS=[],IS=new Float32Array(16),BS=new Float32Array(9),FS=new Float32Array(4);function ul(s,t,i){const r=s[0];if(r<=0||r>0)return s;const l=t*i;let u=PS[l];if(u===void 0&&(u=new Float32Array(l),PS[l]=u),t!==0){r.toArray(u,0);for(let h=1,d=0;h!==t;++h)d+=i,s[h].toArray(u,d)}return u}function Wn(s,t){if(s.length!==t.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==t[i])return!1;return!0}function qn(s,t){for(let i=0,r=t.length;i<r;i++)s[i]=t[i]}function oh(s,t){let i=zS[t];i===void 0&&(i=new Int32Array(t),zS[t]=i);for(let r=0;r!==t;++r)i[r]=s.allocateTextureUnit();return i}function fR(s,t){const i=this.cache;i[0]!==t&&(s.uniform1f(this.addr,t),i[0]=t)}function hR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Wn(i,t))return;s.uniform2fv(this.addr,t),qn(i,t)}}function dR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Wn(i,t))return;s.uniform3fv(this.addr,t),qn(i,t)}}function pR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Wn(i,t))return;s.uniform4fv(this.addr,t),qn(i,t)}}function mR(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(Wn(i,t))return;s.uniformMatrix2fv(this.addr,!1,t),qn(i,t)}else{if(Wn(i,r))return;FS.set(r),s.uniformMatrix2fv(this.addr,!1,FS),qn(i,r)}}function gR(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(Wn(i,t))return;s.uniformMatrix3fv(this.addr,!1,t),qn(i,t)}else{if(Wn(i,r))return;BS.set(r),s.uniformMatrix3fv(this.addr,!1,BS),qn(i,r)}}function vR(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(Wn(i,t))return;s.uniformMatrix4fv(this.addr,!1,t),qn(i,t)}else{if(Wn(i,r))return;IS.set(r),s.uniformMatrix4fv(this.addr,!1,IS),qn(i,r)}}function _R(s,t){const i=this.cache;t=Number(t),i[0]!==t&&(s.uniform1i(this.addr,t),i[0]=t)}function xR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Wn(i,t))return;s.uniform2iv(this.addr,t),qn(i,t)}}function SR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Wn(i,t))return;s.uniform3iv(this.addr,t),qn(i,t)}}function yR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Wn(i,t))return;s.uniform4iv(this.addr,t),qn(i,t)}}function MR(s,t){const i=this.cache;i[0]!==t&&(s.uniform1ui(this.addr,t),i[0]=t)}function bR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Wn(i,t))return;s.uniform2uiv(this.addr,t),qn(i,t)}}function ER(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Wn(i,t))return;s.uniform3uiv(this.addr,t),qn(i,t)}}function TR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Wn(i,t))return;s.uniform4uiv(this.addr,t),qn(i,t)}}function lh(s){return s.version===0&&(s.compareFunction=Ly,s.needsUpdate=!0),s}function AR(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_2D_SHADOW?u=lh(mM):u=pM,i.setTexture2D(t||u,l)}function wR(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||_M,l)}function RR(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_CUBE_SHADOW?u=lh(gM):u=xM,i.setTextureCube(t||u,l)}function CR(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||vM,l)}function DR(s){switch(s){case 5126:return fR;case 35664:return hR;case 35665:return dR;case 35666:return pR;case 35674:return mR;case 35675:return gR;case 35676:return vR;case 5124:case 35670:return _R;case 35667:case 35671:return xR;case 35668:case 35672:return SR;case 35669:case 35673:return yR;case 5125:return MR;case 36294:return bR;case 36295:return ER;case 36296:return TR;case 35678:case 36198:case 36298:case 36306:case 35682:return AR;case 35679:case 36299:case 36307:return wR;case 35680:case 36300:case 36308:case 36293:return RR;case 36289:case 36303:case 36311:case 36292:return CR}}function NR(s,t){s.uniform1fv(this.addr,t)}function UR(s,t){const i=ul(t,this.size,2);s.uniform2fv(this.addr,i)}function LR(s,t){const i=ul(t,this.size,3);s.uniform3fv(this.addr,i)}function OR(s,t){const i=ul(t,this.size,4);s.uniform4fv(this.addr,i)}function PR(s,t){const i=ul(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function zR(s,t){const i=ul(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function IR(s,t){const i=ul(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function BR(s,t){s.uniform1iv(this.addr,t)}function FR(s,t){s.uniform2iv(this.addr,t)}function HR(s,t){s.uniform3iv(this.addr,t)}function GR(s,t){s.uniform4iv(this.addr,t)}function VR(s,t){s.uniform1uiv(this.addr,t)}function XR(s,t){s.uniform2uiv(this.addr,t)}function kR(s,t){s.uniform3uiv(this.addr,t)}function WR(s,t){s.uniform4uiv(this.addr,t)}function qR(s,t,i){const r=this.cache,l=t.length,u=oh(i,l);Wn(r,u)||(s.uniform1iv(this.addr,u),qn(r,u));let h;this.type===s.SAMPLER_2D_SHADOW?h=lh(mM):h=pM;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,u[d])}function YR(s,t,i){const r=this.cache,l=t.length,u=oh(i,l);Wn(r,u)||(s.uniform1iv(this.addr,u),qn(r,u));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||_M,u[h])}function ZR(s,t,i){const r=this.cache,l=t.length,u=oh(i,l);Wn(r,u)||(s.uniform1iv(this.addr,u),qn(r,u));let h;this.type===s.SAMPLER_CUBE_SHADOW?h=lh(gM):h=xM;for(let d=0;d!==l;++d)i.setTextureCube(t[d]||h,u[d])}function KR(s,t,i){const r=this.cache,l=t.length,u=oh(i,l);Wn(r,u)||(s.uniform1iv(this.addr,u),qn(r,u));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||vM,u[h])}function QR(s){switch(s){case 5126:return NR;case 35664:return UR;case 35665:return LR;case 35666:return OR;case 35674:return PR;case 35675:return zR;case 35676:return IR;case 5124:case 35670:return BR;case 35667:case 35671:return FR;case 35668:case 35672:return HR;case 35669:case 35673:return GR;case 5125:return VR;case 36294:return XR;case 36295:return kR;case 36296:return WR;case 35678:case 36198:case 36298:case 36306:case 35682:return qR;case 35679:case 36299:case 36307:return YR;case 35680:case 36300:case 36308:case 36293:return ZR;case 36289:case 36303:case 36311:case 36292:return KR}}class JR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=DR(i.type)}}class jR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=QR(i.type)}}class $R{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(t,i[d.id],r)}}}const lm=/(\w+)(\])?(\[|\.)?/g;function HS(s,t){s.seq.push(t),s.map[t.id]=t}function tC(s,t,i){const r=s.name,l=r.length;for(lm.lastIndex=0;;){const u=lm.exec(r),h=lm.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){HS(i,m===void 0?new JR(d,s,t):new jR(d,s,t));break}else{let v=i.map[d];v===void 0&&(v=new $R(d),HS(i,v)),i=v}}}class If{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<r;++h){const d=t.getActiveUniform(i,h),p=t.getUniformLocation(i,d.name);tC(d,p,this)}const l=[],u=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):u.push(h);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,r,l){const u=this.map[i];u!==void 0&&u.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=r[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,u=t.length;l!==u;++l){const h=t[l];h.id in i&&r.push(h)}return r}}function GS(s,t,i){const r=s.createShader(t);return s.shaderSource(r,i),s.compileShader(r),r}const eC=37297;let nC=0;function iC(s,t){const i=s.split(`
`),r=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let h=l;h<u;h++){const d=h+1;r.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const VS=new Ce;function aC(s){Ye._getMatrix(VS,Ye.workingColorSpace,s);const t=`mat3( ${VS.elements.map(i=>i.toFixed(4))} )`;switch(Ye.getTransfer(s)){case kf:return[t,"LinearTransferOETF"];case cn:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function XS(s,t,i){const r=s.getShaderParameter(t,s.COMPILE_STATUS),u=(s.getShaderInfoLog(t)||"").trim();if(r&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+iC(s.getShaderSource(t),d)}else return u}function rC(s,t){const i=aC(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const sC={[vy]:"Linear",[_y]:"Reinhard",[xy]:"Cineon",[Sy]:"ACESFilmic",[My]:"AgX",[by]:"Neutral",[yy]:"Custom"};function oC(s,t){const i=sC[t];return i===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const wf=new V;function lC(){Ye.getLuminanceCoefficients(wf);const s=wf.x.toFixed(4),t=wf.y.toFixed(4),i=wf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uC(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hu).join(`
`)}function cC(s){const t=[];for(const i in s){const r=s[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function fC(s,t){const i={},r=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=s.getActiveAttrib(t,l),h=u.name;let d=1;u.type===s.FLOAT_MAT2&&(d=2),u.type===s.FLOAT_MAT3&&(d=3),u.type===s.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:s.getAttribLocation(t,h),locationSize:d}}return i}function hu(s){return s!==""}function kS(s,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function WS(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hC=/^[ \t]*#include +<([\w\d./]+)>/gm;function $m(s){return s.replace(hC,dC)}function dC(s,t){const i=Ie[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $m(i)}const pC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qS(s){return s.replace(pC,mC)}function mC(s,t,i,r){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function YS(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const gC={[Df]:"SHADOWMAP_TYPE_PCF",[cu]:"SHADOWMAP_TYPE_VSM"};function vC(s){return gC[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _C={[Gs]:"ENVMAP_MODE_REFRACTION"};function xC(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_C[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const SC={[gy]:"ENVMAP_BLENDING_MULTIPLY",[fT]:"ENVMAP_BLENDING_MIX",[hT]:"ENVMAP_BLENDING_ADD"};function yC(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":SC[s.combine]||"ENVMAP_BLENDING_NONE"}function MC(s,t,i,r){const l=s.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=vC(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=xC(i),v=yC(i),_=uC(i),S=cC(u),M=l.createProgram();let A,b,E=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(A=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,S].filter(hu).join(`
`),A.length>0&&(A+=`
`),b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,S].filter(hu).join(`
`),b.length>0&&(b+=`
`)):(A=[YS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,S,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hu).join(`
`),b=[YS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,S,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==_r?"#define TONE_MAPPING":"",i.toneMapping!==_r?Ie.tonemapping_pars_fragment:"",i.toneMapping!==_r?oC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,rC("linearToOutputTexel",i.outputColorSpace),lC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(hu).join(`
`)),h=$m(h),h=kS(h,i),h=WS(h,i),d=$m(d),d=kS(d,i),d=WS(d,i),h=qS(h),d=qS(d),i.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,A=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,b=["#define varying in",i.glslVersion===kx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===kx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const U=E+A+h,O=E+b+d,C=GS(l,l.VERTEX_SHADER,U),z=GS(l,l.FRAGMENT_SHADER,O);l.attachShader(M,C),l.attachShader(M,z),i.index0AttributeName!==void 0?l.bindAttribLocation(M,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(M,0,"position"),l.linkProgram(M);function N(B){if(s.debug.checkShaderErrors){const Z=l.getProgramInfoLog(M)||"",Q=l.getShaderInfoLog(C)||"",k=l.getShaderInfoLog(z)||"",J=Z.trim(),it=Q.trim(),K=k.trim();let W=!0,lt=!0;if(l.getProgramParameter(M,l.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,M,C,z);else{const ot=XS(l,C,"vertex"),ht=XS(l,z,"fragment");en("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(M,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+J+`
`+ot+`
`+ht)}else J!==""?be("WebGLProgram: Program Info Log:",J):(it===""||K==="")&&(lt=!1);lt&&(B.diagnostics={runnable:W,programLog:J,vertexShader:{log:it,prefix:A},fragmentShader:{log:K,prefix:b}})}l.deleteShader(C),l.deleteShader(z),y=new If(l,M),D=fC(l,M)}let y;this.getUniforms=function(){return y===void 0&&N(this),y};let D;this.getAttributes=function(){return D===void 0&&N(this),D};let G=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=l.getProgramParameter(M,eC)),G},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(M),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=nC++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=z,this}let bC=0;class EC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,r){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new TC(t),i.set(t,r)),r}}class TC{constructor(t){this.id=bC++,this.code=t,this.usedTimes=0}}function AC(s){return s===Xs||s===Gf||s===Vf}function wC(s,t,i,r,l,u){const h=new Iy,d=new EC,p=new Set,m=[],g=new Map,v=r.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return p.add(y),y===0?"uv":`uv${y}`}function M(y,D,G,B,Z,Q){const k=B.fog,J=Z.geometry,it=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=t.get(y.envMap||it,K),lt=_[y.type];let ot=r.precision;y.precision!==null&&(ot=r.getMaxPrecision(y.precision),ot!==y.precision&&be("WebGLProgram.getParameters:",y.precision,"not supported, using",ot,"instead."));const ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ut=ht!==void 0?ht.length:0;let kt=0;J.morphAttributes.position!==void 0&&(kt=1),J.morphAttributes.normal!==void 0&&(kt=2),J.morphAttributes.color!==void 0&&(kt=3);let _e,L,et,vt;if(lt){const Ft=qa[lt];_e=Ft.vertexShader,L=Ft.fragmentShader}else{_e=y.vertexShader,L=y.fragmentShader;const Ft=d.getVertexShaderStage(y),Ee=d.getFragmentShaderStage(y);d.update(y,Ft,Ee),et=Ft.id,vt=Ee.id}const At=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Wt=Z.isInstancedMesh===!0,fe=Z.isBatchedMesh===!0,Tt=!!y.map,Gt=!!y.matcap,Ae=!!W,yt=Ae&&W.isPMREMTexture===!0,Ot=!!y.aoMap,Dt=!!y.lightMap,Zt=!!y.bumpMap&&y.wireframe===!1,Rt=!!y.normalMap,de=!!y.displacementMap,se=!!y.emissiveMap,ye=!!y.metalnessMap,Ue=!!y.roughnessMap,Fe=y.anisotropy>0,q=y.clearcoat>0,pn=y.diffuseRoughness>0,Re=y.dispersion>0,je=y.retroreflectivity>0,Vt=y.iridescence>0,Ge=y.sheen>0,he=y.transmission>0,xe=Fe&&!!y.anisotropyMap,P=q&&!!y.clearcoatMap,T=q&&!!y.clearcoatNormalMap,nt=q&&!!y.clearcoatRoughnessMap,Ct=pn&&!!y.diffuseRoughnessMap,gt=Vt&&!!y.iridescenceMap,qt=Vt&&!!y.iridescenceThicknessMap,Qt=Ge&&!!y.sheenColorMap,pt=Ge&&!!y.sheenRoughnessMap,mt=!!y.specularMap,Pt=!!y.specularColorMap,ie=!!y.specularIntensityMap,H=he&&!!y.transmissionMap,dt=he&&!!y.thicknessMap,wt=!!y.gradientMap,zt=!!y.alphaMap,Jt=y.alphaTest>0,Kt=!!y.alphaHash,ae=!!y.extensions;let Mt=_r;y.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Mt=s.toneMapping);const pe=yt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,oe={shaderID:lt,shaderType:y.type,shaderName:y.name,vertexShader:_e,fragmentShader:L,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ot,batching:fe,batchingColor:fe&&Z._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&Z.instanceColor!==null,instancingMorph:Wt&&Z.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Tt,matcap:Gt,envMap:Ae,envMapMode:Ae&&W.mapping,envMapPMREM:yt,envMapMaxLod:yt?pe.length-1:null,envMapSize:yt?pe[0].width:null,aoMap:Ot,lightMap:Dt,bumpMap:Zt,normalMap:Rt,displacementMap:de,emissiveMap:se,normalMapObjectSpace:Rt&&y.normalMapType===mT,normalMapTangentSpace:Rt&&y.normalMapType===Xx,packedNormalMap:Rt&&y.normalMapType===Xx&&AC(y.normalMap.format),metalnessMap:ye,roughnessMap:Ue,anisotropy:Fe,anisotropyMap:xe,clearcoat:q,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:pn,diffuseRoughnessMap:Ct,dispersion:Re,retroreflection:je,iridescence:Vt,iridescenceMap:gt,iridescenceThicknessMap:qt,sheen:Ge,sheenColorMap:Qt,sheenRoughnessMap:pt,specularMap:mt,specularColorMap:Pt,specularIntensityMap:ie,transmission:he,transmissionMap:H,thicknessMap:dt,gradientMap:wt,opaque:y.transparent===!1&&y.blending===pu&&y.alphaToCoverage===!1,alphaMap:zt,alphaTest:Jt,alphaHash:Kt,combine:y.combine,mapUv:Tt&&S(y.map.channel),aoMapUv:Ot&&S(y.aoMap.channel),lightMapUv:Dt&&S(y.lightMap.channel),bumpMapUv:Zt&&S(y.bumpMap.channel),normalMapUv:Rt&&S(y.normalMap.channel),displacementMapUv:de&&S(y.displacementMap.channel),emissiveMapUv:se&&S(y.emissiveMap.channel),metalnessMapUv:ye&&S(y.metalnessMap.channel),roughnessMapUv:Ue&&S(y.roughnessMap.channel),anisotropyMapUv:xe&&S(y.anisotropyMap.channel),clearcoatMapUv:P&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&S(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&S(y.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:pt&&S(y.sheenRoughnessMap.channel),specularMapUv:mt&&S(y.specularMap.channel),specularColorMapUv:Pt&&S(y.specularColorMap.channel),specularIntensityMapUv:ie&&S(y.specularIntensityMap.channel),transmissionMapUv:H&&S(y.transmissionMap.channel),thicknessMapUv:dt&&S(y.thicknessMap.channel),alphaMapUv:zt&&S(y.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Rt||Fe),vertexNormals:!!J.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!J.attributes.uv&&(Tt||zt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||J.attributes.normal===void 0&&Rt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Et,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:kt,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Tt&&y.map.isVideoTexture===!0&&Ye.getTransfer(y.map.colorSpace)===cn,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(y.emissiveMap.colorSpace)===cn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vi,flipSided:y.side===xi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return oe.vertexUv1s=p.has(1),oe.vertexUv2s=p.has(2),oe.vertexUv3s=p.has(3),p.clear(),oe}function A(y){const D=[];if(y.shaderID?D.push(y.shaderID):(D.push(y.customVertexShaderID),D.push(y.customFragmentShaderID)),y.defines!==void 0)for(const G in y.defines)D.push(G),D.push(y.defines[G]);return y.isRawShaderMaterial===!1&&(b(D,y),E(D,y)),D.push(y.customProgramCacheKey),D.join()}function b(y,D){y.push(D.precision),y.push(D.outputColorSpace),y.push(D.envMapMode),y.push(D.envMapPMREM),y.push(D.envMapMaxLod),y.push(D.envMapSize),y.push(D.mapUv),y.push(D.alphaMapUv),y.push(D.lightMapUv),y.push(D.aoMapUv),y.push(D.bumpMapUv),y.push(D.normalMapUv),y.push(D.displacementMapUv),y.push(D.emissiveMapUv),y.push(D.metalnessMapUv),y.push(D.roughnessMapUv),y.push(D.anisotropyMapUv),y.push(D.clearcoatMapUv),y.push(D.clearcoatNormalMapUv),y.push(D.clearcoatRoughnessMapUv),y.push(D.diffuseRoughnessMapUv),y.push(D.iridescenceMapUv),y.push(D.iridescenceThicknessMapUv),y.push(D.sheenColorMapUv),y.push(D.sheenRoughnessMapUv),y.push(D.specularMapUv),y.push(D.specularColorMapUv),y.push(D.specularIntensityMapUv),y.push(D.transmissionMapUv),y.push(D.thicknessMapUv),y.push(D.combine),y.push(D.fogExp2),y.push(D.sizeAttenuation),y.push(D.morphTargetsCount),y.push(D.numSunLights),y.push(D.numDirLights),y.push(D.numPointLights),y.push(D.numSpotLights),y.push(D.numSpotLightMaps),y.push(D.numHemiLights),y.push(D.numRectAreaLights),y.push(D.numSunLightShadows),y.push(D.numDirLightShadows),y.push(D.numPointLightShadows),y.push(D.numSpotLightShadows),y.push(D.numSpotLightShadowsWithMaps),y.push(D.numLightProbeGrids),y.push(D.shadowMapType),y.push(D.toneMapping),y.push(D.numClippingPlanes),y.push(D.numClipIntersection),y.push(D.depthPacking)}function E(y,D){h.disableAll(),D.instancing&&h.enable(0),D.instancingColor&&h.enable(1),D.instancingMorph&&h.enable(2),D.matcap&&h.enable(3),D.envMap&&h.enable(4),D.normalMapObjectSpace&&h.enable(5),D.normalMapTangentSpace&&h.enable(6),D.clearcoat&&h.enable(7),D.iridescence&&h.enable(8),D.alphaTest&&h.enable(9),D.vertexColors&&h.enable(10),D.vertexAlphas&&h.enable(11),D.vertexUv1s&&h.enable(12),D.vertexUv2s&&h.enable(13),D.vertexUv3s&&h.enable(14),D.vertexTangents&&h.enable(15),D.anisotropy&&h.enable(16),D.alphaHash&&h.enable(17),D.batching&&h.enable(18),D.dispersion&&h.enable(19),D.retroreflection&&h.enable(24),D.diffuseRoughness&&h.enable(25),D.batchingColor&&h.enable(20),D.gradientMap&&h.enable(21),D.packedNormalMap&&h.enable(22),D.vertexNormals&&h.enable(23),y.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),D.numLightProbeGrids>0&&h.enable(22),D.hasPositionAttribute&&h.enable(23),y.push(h.mask)}function U(y){const D=_[y.type];let G;if(D){const B=qa[D];G=$f.clone(B.uniforms)}else G=y.uniforms;return G}function O(y,D){let G=g.get(D);return G!==void 0?++G.usedTimes:(G=new MC(s,D,y,l),m.push(G),g.set(D,G)),G}function C(y){if(--y.usedTimes===0){const D=m.indexOf(y);m[D]=m[m.length-1],m.pop(),g.delete(y.cacheKey),y.destroy()}}function z(y){d.remove(y)}function N(){d.dispose()}return{getParameters:M,getProgramCacheKey:A,getUniforms:U,acquireProgram:O,releaseProgram:C,releaseShaderCache:z,programs:m,dispose:N}}function RC(){let s=new WeakMap;function t(h){return s.has(h)}function i(h){let d=s.get(h);return d===void 0&&(d={},s.set(h,d)),d}function r(h){s.delete(h)}function l(h,d,p){s.get(h)[d]=p}function u(){s=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:u}}function CC(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ZS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function KS(){const s=[];let t=0;const i=[],r=[],l=[];function u(){t=0,i.length=0,r.length=0,l.length=0}function h(_){let S=0;return _.isInstancedMesh&&(S+=2),_.isSkinnedMesh&&(S+=1),S}function d(_,S,M,A,b,E){let U=s[t];return U===void 0?(U={id:_.id,object:_,geometry:S,material:M,materialVariant:h(_),groupOrder:A,renderOrder:_.renderOrder,z:b,group:E},s[t]=U):(U.id=_.id,U.object=_,U.geometry=S,U.material=M,U.materialVariant=h(_),U.groupOrder=A,U.renderOrder=_.renderOrder,U.z=b,U.group=E),t++,U}function p(_,S,M,A,b,E,U){U.reversedDepth===!0&&(b=-b);const O=d(_,S,M,A,b,E);M.transmission>0?r.push(O):M.transparent===!0?l.push(O):i.push(O)}function m(_,S,M,A,b,E){const U=d(_,S,M,A,b,E);M.transmission>0?r.unshift(U):M.transparent===!0?l.unshift(U):i.unshift(U)}function g(_,S){i.length>1&&i.sort(_||CC),r.length>1&&r.sort(S||ZS),l.length>1&&l.sort(S||ZS)}function v(){for(let _=t,S=s.length;_<S;_++){const M=s[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:u,push:p,unshift:m,finish:v,sort:g}}function DC(){let s=new WeakMap;function t(r,l){const u=s.get(r);let h;return u===void 0?(h=new KS,s.set(r,[h])):l>=u.length?(h=new KS,u.push(h)):h=u[l],h}function i(){s=new WeakMap}return{get:t,dispose:i}}function NC(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new V,color:new Ne};break;case"SpotLight":i={position:new V,direction:new V,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new V,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":i={direction:new V,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":i={color:new Ne,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=i,i}}}function UC(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=i,i}}}let LC=0;function OC(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function PC(s){const t=new NC,i=UC(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new V,u=new fn,h=new fn;function d(m){let g=0,v=0,_=0,S=0,M=0,A=0,b=0,E=0,U=0,O=0,C=0,z=0,N=0,y=0,D=0,G=0;m.sort(OC);for(let Z=0,Q=m.length;Z<Q;Z++){const k=m[Z],J=k.color,it=k.intensity,K=k.distance;let W=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Xs?W=k.shadow.map.texture:W=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)g+=J.r*it,v+=J.g*it,_+=J.b*it;else if(k.isSunLight){const lt=t.get(k);if(lt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ot=k.shadow,ht=i.get(k);ht.shadowIntensity=ot.intensity,ht.shadowBias=ot.bias,ht.shadowNormalBias=ot.normalBias,ht.shadowRadius=ot.radius,ht.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),r.sunShadow[M]=ht,r.sunShadowMap[M]=W;const Ut=ot.getViewportCount();for(let kt=0;kt<Ut;kt++)r.sunShadowMatrix[A+kt]=ot.getMatrix(kt),r.sunShadowCascade[A+kt]=ot._cascadeData[kt];A+=Ut,M++}r.sun[S]=lt,S++}else if(k.isDirectionalLight){const lt=t.get(k);if(lt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ot=k.shadow,ht=i.get(k);ht.shadowIntensity=ot.intensity,ht.shadowBias=ot.bias,ht.shadowNormalBias=ot.normalBias,ht.shadowRadius=ot.radius,ht.shadowMapSize=ot.mapSize,r.directionalShadow[b]=ht,r.directionalShadowMap[b]=W,r.directionalShadowMatrix[b]=k.shadow.matrix,z++}r.directional[b]=lt,b++}else if(k.isSpotLight){const lt=t.get(k);lt.position.setFromMatrixPosition(k.matrixWorld),lt.color.copy(J).multiplyScalar(it),lt.distance=K,lt.coneCos=Math.cos(k.angle),lt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),lt.decay=k.decay,r.spot[U]=lt;const ot=k.shadow;if(k.map&&(r.spotLightMap[D]=k.map,D++,ot.updateMatrices(k),k.castShadow&&G++),r.spotLightMatrix[U]=ot.matrix,k.castShadow){const ht=i.get(k);ht.shadowIntensity=ot.intensity,ht.shadowBias=ot.bias,ht.shadowNormalBias=ot.normalBias,ht.shadowRadius=ot.radius,ht.shadowMapSize=ot.mapSize,r.spotShadow[U]=ht,r.spotShadowMap[U]=W,y++}U++}else if(k.isRectAreaLight){const lt=t.get(k);lt.color.copy(J).multiplyScalar(it),lt.halfWidth.set(k.width*.5,0,0),lt.halfHeight.set(0,k.height*.5,0),r.rectArea[O]=lt,O++}else if(k.isPointLight){const lt=t.get(k);if(lt.color.copy(k.color).multiplyScalar(k.intensity),lt.distance=k.distance,lt.decay=k.decay,k.castShadow){const ot=k.shadow,ht=i.get(k);ht.shadowIntensity=ot.intensity,ht.shadowBias=ot.bias,ht.shadowNormalBias=ot.normalBias,ht.shadowRadius=ot.radius,ht.shadowMapSize=ot.mapSize,ht.shadowCameraNear=ot.camera.near,ht.shadowCameraFar=ot.camera.far,r.pointShadow[E]=ht,r.pointShadowMap[E]=W,r.pointShadowMatrix[E]=k.shadow.matrix,N++}r.point[E]=lt,E++}else if(k.isHemisphereLight){const lt=t.get(k);lt.skyColor.copy(k.color).multiplyScalar(it),lt.groundColor.copy(k.groundColor).multiplyScalar(it),r.hemi[C]=lt,C++}}O>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=te.LTC_FLOAT_1,r.rectAreaLTC2=te.LTC_FLOAT_2):(r.rectAreaLTC1=te.LTC_HALF_1,r.rectAreaLTC2=te.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=_;const B=r.hash;(B.sunLength!==S||B.directionalLength!==b||B.pointLength!==E||B.spotLength!==U||B.rectAreaLength!==O||B.hemiLength!==C||B.numSunShadows!==M||B.numDirectionalShadows!==z||B.numPointShadows!==N||B.numSpotShadows!==y||B.numSpotMaps!==D)&&(r.sun.length=S,r.directional.length=b,r.spot.length=U,r.rectArea.length=O,r.point.length=E,r.hemi.length=C,r.sunShadow.length=M,r.sunShadowMap.length=M,r.sunShadowMatrix.length=A,r.sunShadowCascade.length=A,r.directionalShadow.length=z,r.directionalShadowMap.length=z,r.directionalShadowMatrix.length=z,r.pointShadow.length=N,r.pointShadowMap.length=N,r.pointShadowMatrix.length=N,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+D-G,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=G,B.sunLength=S,B.directionalLength=b,B.pointLength=E,B.spotLength=U,B.rectAreaLength=O,B.hemiLength=C,B.numSunShadows=M,B.numDirectionalShadows=z,B.numPointShadows=N,B.numSpotShadows=y,B.numSpotMaps=D,r.version=LC++)}function p(m,g){let v=0,_=0,S=0,M=0,A=0,b=0;const E=g.matrixWorldInverse;for(let U=0,O=m.length;U<O;U++){const C=m[U];if(C.isSunLight){const z=r.sun[v];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(E),v++}else if(C.isDirectionalLight){const z=r.directional[_];z.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(E),_++}else if(C.isSpotLight){const z=r.spot[M];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(E),z.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(E),M++}else if(C.isRectAreaLight){const z=r.rectArea[A];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(E),h.identity(),u.copy(C.matrixWorld),u.premultiply(E),h.extractRotation(u),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),z.halfWidth.applyMatrix4(h),z.halfHeight.applyMatrix4(h),A++}else if(C.isPointLight){const z=r.point[S];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(E),S++}else if(C.isHemisphereLight){const z=r.hemi[b];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(E),b++}}}return{setup:d,setupView:p,state:r}}function QS(s){const t=new PC(s),i=[],r=[],l=[];function u(v){g.camera=v,i.length=0,r.length=0,l.length=0}function h(v){v.isLightProbeGrid?l.push(v):i.push(v)}function d(v){r.push(v)}function p(){t.setup(i),l.sort((v,_)=>v.priority-_.priority||v.id-_.id)}function m(v){t.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function zC(s){let t=new WeakMap;function i(l,u=0){const h=t.get(l);let d;return h===void 0?(d=new QS(s),t.set(l,[d])):u>=h.length?(d=new QS(s),h.push(d)):d=h[u],d}function r(){t=new WeakMap}return{get:i,dispose:r}}const IC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,FC=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],HC=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],JS=new fn,su=new V,um=new V;function GC(s,t,i){let r=new Kf;const l=new Bt,u=new Bt,h=new Mn,d=new QA,p=new JA,m={},g=i.maxTextureSize,v={[Hs]:xi,[xi]:Hs,[vi]:vi},_=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:IC,fragmentShader:BC}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const M=new bn;M.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Un(M,_),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let E=this.type;this.render=function(N,y,D){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||N.length===0)return;this.type===qE&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Df);const G=s.getRenderTarget(),B=s.getActiveCubeFace(),Z=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(Fs),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const k=E!==this.type;k&&y.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(it=>it.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,it=N.length;J<it;J++){const K=N[J],W=K.shadow;if(W===void 0){be("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const lt=W.getFrameExtents();l.multiply(lt),u.copy(W.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/lt.x),l.x=u.x*lt.x,W.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/lt.y),l.y=u.y*lt.y,W.mapSize.y=u.y));const ot=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=ot,W.map===null||k===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===cu){if(K.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Mi(l.x,l.y,{format:Xs,type:Si,minFilter:_i,magFilter:_i,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new nl(l.x,l.y,Hi),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=Sr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Nn,W.map.depthTexture.magFilter=Nn}else K.isPointLight?(W.map=new E0(l.x),W.map.depthTexture=new Yy(l.x,Ya)):(W.map=new Mi(l.x,l.y),W.map.depthTexture=new nl(l.x,l.y,Ya)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=Sr,this.type===Df?(W.map.depthTexture.compareFunction=ot?Uy:Ny,W.map.depthTexture.minFilter=_i,W.map.depthTexture.magFilter=_i):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Nn,W.map.depthTexture.magFilter=Nn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==l.x||W.map.height!==l.y)&&W.map.setSize(l.x,l.y);const ht=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,D);const Ut=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:D.layers;for(let kt=0;kt<ht;kt++){const _e=W.getCamera(kt);if(K.isPointLight){const L=W.camera,et=W.matrix,vt=K.distance||L.far;vt!==L.far&&(L.far=vt,L.updateProjectionMatrix()),su.setFromMatrixPosition(K.matrixWorld),L.position.copy(su),um.copy(L.position),um.add(FC[kt]),L.up.copy(HC[kt]),L.lookAt(um),L.updateMatrixWorld(),et.makeTranslation(-su.x,-su.y,-su.z),JS.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),W._frustum.setFromProjectionMatrix(JS,L.coordinateSystem,L.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,kt),s.clear();else{kt===0&&(s.setRenderTarget(W.map),s.clear());const L=W.getViewport(kt);h.set(u.x*L.x,u.y*L.y,u.x*L.z,u.y*L.w),Q.viewport(h)}r=W.getFrustum(kt),C(y,D,_e,K,Ut,this.type)}W.isPointLightShadow!==!0&&this.type===cu&&U(W,D),W.needsUpdate=!1}E=this.type,b.needsUpdate=!1,s.setRenderTarget(G,B,Z)};function U(N,y){const D=t.update(A);_.defines.VSM_SAMPLES!==N.blurSamples&&(_.defines.VSM_SAMPLES=N.blurSamples,S.defines.VSM_SAMPLES=N.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),N.mapPass===null?N.mapPass=new Mi(l.x,l.y,{format:Xs,type:Si}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),_.uniforms.shadow_pass.value=N.map.depthTexture,_.uniforms.resolution.value.set(N.map.width,N.map.height),_.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(y,null,D,_,A,null),S.uniforms.shadow_pass.value=N.mapPass.texture,S.uniforms.resolution.value.set(N.map.width,N.map.height),S.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(y,null,D,S,A,null)}function O(N,y,D,G){let B=null;const Z=D.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(Z!==void 0)B=Z;else if(B=D.isPointLight===!0?p:d,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const Q=B.uuid,k=y.uuid;let J=m[Q];J===void 0&&(J={},m[Q]=J);let it=J[k];it===void 0&&(it=B.clone(),J[k]=it,y.addEventListener("dispose",z)),B=it}if(B.visible=y.visible,B.wireframe=y.wireframe,G===cu?B.side=y.shadowSide!==null?y.shadowSide:y.side:B.side=y.shadowSide!==null?y.shadowSide:v[y.side],B.alphaMap=y.alphaMap,B.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,B.map=y.map,B.clipShadows=y.clipShadows,B.clippingPlanes=y.clippingPlanes,B.clipIntersection=y.clipIntersection,B.displacementMap=y.displacementMap,B.displacementScale=y.displacementScale,B.displacementBias=y.displacementBias,B.wireframeLinewidth=y.wireframeLinewidth,B.linewidth=y.linewidth,D.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Q=s.properties.get(B);Q.light=D}return B}function C(N,y,D,G,B,Z){if(N.visible===!1)return;if(N.layers.test(B)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&Z===cu)&&(!N.frustumCulled||N.intersectsFrustum(r))){N.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,N.matrixWorld);const J=t.update(N),it=N.material;if(Array.isArray(it)){const K=J.groups;for(let W=0,lt=K.length;W<lt;W++){const ot=K[W],ht=it[ot.materialIndex];if(ht&&ht.visible){const Ut=O(N,ht,G,Z);N.onBeforeShadow(s,N,y,D,J,Ut,ot),s.renderBufferDirect(D,null,J,Ut,N,ot),N.onAfterShadow(s,N,y,D,J,Ut,ot)}}}else if(it.visible){const K=O(N,it,G,Z);N.onBeforeShadow(s,N,y,D,J,K,null),s.renderBufferDirect(D,null,J,K,N,null),N.onAfterShadow(s,N,y,D,J,K,null)}}const k=N.children;for(let J=0,it=k.length;J<it;J++)C(k[J],y,D,G,B,Z)}function z(N){N.target.removeEventListener("dispose",z);for(const D in m){const G=m[D],B=N.target.uuid;B in G&&(G[B].dispose(),delete G[B])}}}function VC(s,t){function i(){let H=!1;const dt=new Mn;let wt=null;const zt=new Mn(0,0,0,0);return{setMask:function(Jt){wt!==Jt&&!H&&(s.colorMask(Jt,Jt,Jt,Jt),wt=Jt)},setLocked:function(Jt){H=Jt},setClear:function(Jt,Kt,ae,Mt,pe){pe===!0&&(Jt*=Mt,Kt*=Mt,ae*=Mt),dt.set(Jt,Kt,ae,Mt),zt.equals(dt)===!1&&(s.clearColor(Jt,Kt,ae,Mt),zt.copy(dt))},reset:function(){H=!1,wt=null,zt.set(-1,0,0,0)}}}function r(){let H=!1,dt=!1,wt=null,zt=null,Jt=null;return{setReversed:function(Kt){if(dt!==Kt){const ae=t.get("EXT_clip_control");Kt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),dt=Kt;const Mt=Jt;Jt=null,this.setClear(Mt)}},getReversed:function(){return dt},setTest:function(Kt){Kt?Et(s.DEPTH_TEST):Wt(s.DEPTH_TEST)},setMask:function(Kt){wt!==Kt&&!H&&(s.depthMask(Kt),wt=Kt)},setFunc:function(Kt){if(dt&&(Kt=AT[Kt]),zt!==Kt){switch(Kt){case fm:s.depthFunc(s.NEVER);break;case hm:s.depthFunc(s.ALWAYS);break;case dm:s.depthFunc(s.LESS);break;case xu:s.depthFunc(s.LEQUAL);break;case pm:s.depthFunc(s.EQUAL);break;case mm:s.depthFunc(s.GEQUAL);break;case gm:s.depthFunc(s.GREATER);break;case vm:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}zt=Kt}},setLocked:function(Kt){H=Kt},setClear:function(Kt){Jt!==Kt&&(Jt=Kt,dt&&(Kt=1-Kt),s.clearDepth(Kt))},reset:function(){H=!1,wt=null,zt=null,Jt=null,dt=!1}}}function l(){let H=!1,dt=null,wt=null,zt=null,Jt=null,Kt=null,ae=null,Mt=null,pe=null;return{setTest:function(oe){H||(oe?Et(s.STENCIL_TEST):Wt(s.STENCIL_TEST))},setMask:function(oe){dt!==oe&&!H&&(s.stencilMask(oe),dt=oe)},setFunc:function(oe,Ft,Ee){(wt!==oe||zt!==Ft||Jt!==Ee)&&(s.stencilFunc(oe,Ft,Ee),wt=oe,zt=Ft,Jt=Ee)},setOp:function(oe,Ft,Ee){(Kt!==oe||ae!==Ft||Mt!==Ee)&&(s.stencilOp(oe,Ft,Ee),Kt=oe,ae=Ft,Mt=Ee)},setLocked:function(oe){H=oe},setClear:function(oe){pe!==oe&&(s.clearStencil(oe),pe=oe)},reset:function(){H=!1,dt=null,wt=null,zt=null,Jt=null,Kt=null,ae=null,Mt=null,pe=null}}}const u=new i,h=new r,d=new l;let p={};const m=new WeakMap;let g={},v={},_={},S=new WeakMap,M=[],A=null,b=!1,E=null,U=null,O=null,C=null,z=null,N=null,y=null,D=new Ne(0,0,0),G=0,B=!1,Z=null,Q=null,k=null,J=null,it=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,lt=0;const ot=s.getParameter(s.VERSION);ot.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),W=lt>=1):ot.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),W=lt>=2);let ht=null,Ut={};const kt=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),L=new Mn().fromArray(kt),et=new Mn().fromArray(_e);function vt(H,dt,wt,zt){const Jt=new Uint8Array(4),Kt=s.createTexture();s.bindTexture(H,Kt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<wt;ae++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,zt,0,s.RGBA,s.UNSIGNED_BYTE,Jt):s.texImage2D(dt+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Jt);return Kt}const At={};At[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Et(s.DEPTH_TEST),h.setFunc(xu),Rt(!1),de(Fx),Et(s.CULL_FACE),Dt(Fs);function Et(H){g[H]!==!0&&(s.enable(H),g[H]=!0)}function Wt(H){g[H]!==!1&&(s.disable(H),g[H]=!1)}function fe(H,dt){return H===s.FRAMEBUFFER?_[s.DRAW_FRAMEBUFFER]===dt&&_[s.READ_FRAMEBUFFER]===dt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,dt),_[s.DRAW_FRAMEBUFFER]=dt,_[s.READ_FRAMEBUFFER]=dt,!0):_[H]===dt?!1:(s.bindFramebuffer(H,dt),_[H]=dt,!0)}function Tt(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),_[H]||null}function Gt(H,dt){let wt=M,zt=!1;if(H){wt=S.get(dt),wt===void 0&&(wt=[],S.set(dt,wt));const Jt=H.textures;if(wt.length!==Jt.length||wt[0]!==s.COLOR_ATTACHMENT0){for(let Kt=0,ae=Jt.length;Kt<ae;Kt++)wt[Kt]=s.COLOR_ATTACHMENT0+Kt;wt.length=Jt.length,zt=!0}}else wt[0]!==s.BACK&&(wt[0]=s.BACK,zt=!0);zt&&s.drawBuffers(wt)}function Ae(H){return A!==H?(s.useProgram(H),A=H,!0):!1}const yt={[Jo]:s.FUNC_ADD,[ZE]:s.FUNC_SUBTRACT,[KE]:s.FUNC_REVERSE_SUBTRACT};yt[QE]=s.MIN,yt[JE]=s.MAX;const Ot={[jE]:s.ZERO,[$E]:s.ONE,[tT]:s.SRC_COLOR,[py]:s.SRC_ALPHA,[sT]:s.SRC_ALPHA_SATURATE,[aT]:s.DST_COLOR,[nT]:s.DST_ALPHA,[eT]:s.ONE_MINUS_SRC_COLOR,[my]:s.ONE_MINUS_SRC_ALPHA,[rT]:s.ONE_MINUS_DST_COLOR,[iT]:s.ONE_MINUS_DST_ALPHA,[oT]:s.CONSTANT_COLOR,[lT]:s.ONE_MINUS_CONSTANT_COLOR,[uT]:s.CONSTANT_ALPHA,[cT]:s.ONE_MINUS_CONSTANT_ALPHA};function Dt(H,dt,wt,zt,Jt,Kt,ae,Mt,pe,oe){if(H===Fs){b===!0&&(Wt(s.BLEND),b=!1);return}if(b===!1&&(Et(s.BLEND),b=!0),H!==YE){if(H!==E||oe!==B){if((U!==Jo||z!==Jo)&&(s.blendEquation(s.FUNC_ADD),U=Jo,z=Jo),oe)switch(H){case pu:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ff:s.blendFunc(s.ONE,s.ONE);break;case Hx:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gx:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:en("WebGLState: Invalid blending: ",H);break}else switch(H){case pu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ff:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hx:en("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gx:en("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:en("WebGLState: Invalid blending: ",H);break}O=null,C=null,N=null,y=null,D.set(0,0,0),G=0,E=H,B=oe}return}Jt=Jt||dt,Kt=Kt||wt,ae=ae||zt,(dt!==U||Jt!==z)&&(s.blendEquationSeparate(yt[dt],yt[Jt]),U=dt,z=Jt),(wt!==O||zt!==C||Kt!==N||ae!==y)&&(s.blendFuncSeparate(Ot[wt],Ot[zt],Ot[Kt],Ot[ae]),O=wt,C=zt,N=Kt,y=ae),(Mt.equals(D)===!1||pe!==G)&&(s.blendColor(Mt.r,Mt.g,Mt.b,pe),D.copy(Mt),G=pe),E=H,B=!1}function Zt(H,dt){H.side===vi?Wt(s.CULL_FACE):Et(s.CULL_FACE);let wt=H.side===xi;dt&&(wt=!wt),Rt(wt),H.blending===pu&&H.transparent===!1?Dt(Fs):Dt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),u.setMask(H.colorWrite);const zt=H.stencilWrite;d.setTest(zt),zt&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ye(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Et(s.SAMPLE_ALPHA_TO_COVERAGE):Wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(H){Z!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),Z=H)}function de(H){H!==kE?(Et(s.CULL_FACE),H!==Q&&(H===Fx?s.cullFace(s.BACK):H===WE?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Wt(s.CULL_FACE),Q=H}function se(H){H!==k&&(W&&s.lineWidth(H),k=H)}function ye(H,dt,wt){H?(Et(s.POLYGON_OFFSET_FILL),(J!==dt||it!==wt)&&(J=dt,it=wt,h.getReversed()&&(dt=-dt,wt=-wt),s.polygonOffset(dt,wt))):Wt(s.POLYGON_OFFSET_FILL)}function Ue(H){H?Et(s.SCISSOR_TEST):Wt(s.SCISSOR_TEST)}function Fe(H){H===void 0&&(H=s.TEXTURE0+K-1),ht!==H&&(s.activeTexture(H),ht=H)}function q(H,dt,wt){wt===void 0&&(ht===null?wt=s.TEXTURE0+K-1:wt=ht);let zt=Ut[wt];zt===void 0&&(zt={type:void 0,texture:void 0},Ut[wt]=zt),(zt.type!==H||zt.texture!==dt)&&(ht!==wt&&(s.activeTexture(wt),ht=wt),s.bindTexture(H,dt||At[H]),zt.type=H,zt.texture=dt)}function pn(){const H=Ut[ht];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Re(){try{s.compressedTexImage2D(...arguments)}catch(H){en("WebGLState:",H)}}function je(){try{s.compressedTexImage3D(...arguments)}catch(H){en("WebGLState:",H)}}function Vt(){try{s.texSubImage2D(...arguments)}catch(H){en("WebGLState:",H)}}function Ge(){try{s.texSubImage3D(...arguments)}catch(H){en("WebGLState:",H)}}function he(){try{s.compressedTexSubImage2D(...arguments)}catch(H){en("WebGLState:",H)}}function xe(){try{s.compressedTexSubImage3D(...arguments)}catch(H){en("WebGLState:",H)}}function P(){try{s.texStorage2D(...arguments)}catch(H){en("WebGLState:",H)}}function T(){try{s.texStorage3D(...arguments)}catch(H){en("WebGLState:",H)}}function nt(){try{s.texImage2D(...arguments)}catch(H){en("WebGLState:",H)}}function Ct(){try{s.texImage3D(...arguments)}catch(H){en("WebGLState:",H)}}function gt(H){return v[H]!==void 0?v[H]:s.getParameter(H)}function qt(H,dt){v[H]!==dt&&(s.pixelStorei(H,dt),v[H]=dt)}function Qt(H){L.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),L.copy(H))}function pt(H){et.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),et.copy(H))}function mt(H,dt){let wt=m.get(dt);wt===void 0&&(wt=new WeakMap,m.set(dt,wt));let zt=wt.get(H);zt===void 0&&(zt=s.getUniformBlockIndex(dt,H.name),s.uniformBlockBinding(dt,zt,zt),wt.set(H,zt))}function Pt(H,dt,wt){const Jt=m.get(dt).get(H);p[Jt]!==wt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Jt,wt),p[Jt]=wt)}function ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),h.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},v={},ht=null,Ut={},_={},p={},S=new WeakMap,M=[],A=null,b=!1,E=null,U=null,O=null,C=null,z=null,N=null,y=null,D=new Ne(0,0,0),G=0,B=!1,Z=null,Q=null,k=null,J=null,it=null,L.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:Et,disable:Wt,bindFramebuffer:fe,getBoundFramebuffer:Tt,drawBuffers:Gt,useProgram:Ae,setBlending:Dt,setMaterial:Zt,setFlipSided:Rt,setCullFace:de,setLineWidth:se,setPolygonOffset:ye,setScissorTest:Ue,activeTexture:Fe,bindTexture:q,unbindTexture:pn,compressedTexImage2D:Re,compressedTexImage3D:je,texImage2D:nt,texImage3D:Ct,pixelStorei:qt,getParameter:gt,updateUBOMapping:mt,uniformBlockBinding:Pt,texStorage2D:P,texStorage3D:T,texSubImage2D:Vt,texSubImage3D:Ge,compressedTexSubImage2D:he,compressedTexSubImage3D:xe,scissor:Qt,viewport:pt,reset:ie}}function XC(s,t,i,r,l,u,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Bt,g=new WeakMap,v=new Set;let _;const S=new WeakMap,M=new Set,A=new FinalizationRegistry(P=>M.delete(P));let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,T){return b?new OffscreenCanvas(P,T):qf("canvas")}function U(P,T,nt){let Ct=1;const gt=xe(P);if((gt.width>nt||gt.height>nt)&&(Ct=nt/Math.max(gt.width,gt.height)),Ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const qt=Math.floor(Ct*gt.width),Qt=Math.floor(Ct*gt.height);_===void 0&&(_=E(qt,Qt));const pt=T?E(qt,Qt):_;return pt.width=qt,pt.height=Qt,pt.getContext("2d").drawImage(P,0,0,qt,Qt),be("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+qt+"x"+Qt+")."),pt}else return"data"in P&&be("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function O(P){return P.type===Hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function C(P){s.generateMipmap(P)}function z(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(P,T,nt,Ct,gt,qt=!1){if(P!==null){if(s[P]!==void 0)return s[P];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Qt;Ct&&(Qt=t.get("EXT_texture_norm16"),Qt||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=T;if(T===s.RED&&(nt===s.FLOAT&&(pt=s.R32F),nt===s.HALF_FLOAT&&(pt=s.R16F),nt===s.UNSIGNED_BYTE&&(pt=s.R8),nt===s.UNSIGNED_SHORT&&Qt&&(pt=Qt.R16_EXT),nt===s.SHORT&&Qt&&(pt=Qt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(nt===s.UNSIGNED_BYTE&&(pt=s.R8UI),nt===s.UNSIGNED_SHORT&&(pt=s.R16UI),nt===s.UNSIGNED_INT&&(pt=s.R32UI),nt===s.BYTE&&(pt=s.R8I),nt===s.SHORT&&(pt=s.R16I),nt===s.INT&&(pt=s.R32I)),T===s.RG&&(nt===s.FLOAT&&(pt=s.RG32F),nt===s.HALF_FLOAT&&(pt=s.RG16F),nt===s.UNSIGNED_BYTE&&(pt=s.RG8),nt===s.UNSIGNED_SHORT&&Qt&&(pt=Qt.RG16_EXT),nt===s.SHORT&&Qt&&(pt=Qt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(nt===s.UNSIGNED_BYTE&&(pt=s.RG8UI),nt===s.UNSIGNED_SHORT&&(pt=s.RG16UI),nt===s.UNSIGNED_INT&&(pt=s.RG32UI),nt===s.BYTE&&(pt=s.RG8I),nt===s.SHORT&&(pt=s.RG16I),nt===s.INT&&(pt=s.RG32I)),T===s.RGB_INTEGER&&(nt===s.UNSIGNED_BYTE&&(pt=s.RGB8UI),nt===s.UNSIGNED_SHORT&&(pt=s.RGB16UI),nt===s.UNSIGNED_INT&&(pt=s.RGB32UI),nt===s.BYTE&&(pt=s.RGB8I),nt===s.SHORT&&(pt=s.RGB16I),nt===s.INT&&(pt=s.RGB32I)),T===s.RGBA_INTEGER&&(nt===s.UNSIGNED_BYTE&&(pt=s.RGBA8UI),nt===s.UNSIGNED_SHORT&&(pt=s.RGBA16UI),nt===s.UNSIGNED_INT&&(pt=s.RGBA32UI),nt===s.BYTE&&(pt=s.RGBA8I),nt===s.SHORT&&(pt=s.RGBA16I),nt===s.INT&&(pt=s.RGBA32I)),T===s.RGB&&(nt===s.UNSIGNED_SHORT&&Qt&&(pt=Qt.RGB16_EXT),nt===s.SHORT&&Qt&&(pt=Qt.RGB16_SNORM_EXT),nt===s.UNSIGNED_INT_5_9_9_9_REV&&(pt=s.RGB9_E5),nt===s.UNSIGNED_INT_10F_11F_11F_REV&&(pt=s.R11F_G11F_B10F)),T===s.RGBA){const mt=qt?kf:Ye.getTransfer(gt);nt===s.FLOAT&&(pt=s.RGBA32F),nt===s.HALF_FLOAT&&(pt=s.RGBA16F),nt===s.UNSIGNED_BYTE&&(pt=mt===cn?s.SRGB8_ALPHA8:s.RGBA8),nt===s.UNSIGNED_SHORT&&Qt&&(pt=Qt.RGBA16_EXT),nt===s.SHORT&&Qt&&(pt=Qt.RGBA16_SNORM_EXT),nt===s.UNSIGNED_SHORT_4_4_4_4&&(pt=s.RGBA4),nt===s.UNSIGNED_SHORT_5_5_5_1&&(pt=s.RGB5_A1)}return(pt===s.R16F||pt===s.R32F||pt===s.RG16F||pt===s.RG32F||pt===s.RGBA16F||pt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function y(P,T){let nt;return P?T===null||T===Ya||T===el?nt=s.DEPTH24_STENCIL8:T===Hi?nt=s.DEPTH32F_STENCIL8:T===Su&&(nt=s.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ya||T===el?nt=s.DEPTH_COMPONENT24:T===Hi?nt=s.DEPTH_COMPONENT32F:T===Su&&(nt=s.DEPTH_COMPONENT16),nt}function D(P,T){return O(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function G(P){const T=new WeakRef(P);r.get(P).__ref=T,M.add(T),A.register(P,T,T)}function B(P){const T=r.get(P).__ref;T!==void 0&&(M.delete(T),A.unregister(T))}function Z(P){k(P.target)}function Q(P){J(P.target)}function k(P){P.removeEventListener("dispose",Z),B(P),K(P),P.isVideoTexture&&g.delete(P),P.isHTMLTexture&&v.delete(P)}function J(P){P.removeEventListener("dispose",Q),B(P),lt(P)}function it(){for(const P of M){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?J(T):k(T))}M.clear(),v.clear()}function K(P){const T=r.get(P);if(T.__webglInit===void 0)return;const nt=P.source,Ct=S.get(nt);if(Ct){const gt=Ct[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&W(P),Object.keys(Ct).length===0&&S.delete(nt)}r.remove(P)}function W(P){const T=r.get(P);s.deleteTexture(T.__webglTexture);const nt=P.source,Ct=S.get(nt);delete Ct[T.__cacheKey],h.memory.textures--}function lt(P){const T=r.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const nt=P.depthTexture;if(nt&&nt.renderTarget===P&&k(nt),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let qt=0;qt<T.__webglFramebuffer[gt].length;qt++)s.deleteFramebuffer(T.__webglFramebuffer[gt][qt]);else s.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)s.deleteFramebuffer(T.__webglFramebuffer[gt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Ct=P.textures;for(let gt=0,qt=Ct.length;gt<qt;gt++){const Qt=r.get(Ct[gt]);Qt.__webglTexture&&(s.deleteTexture(Qt.__webglTexture),h.memory.textures--),r.remove(Ct[gt])}r.remove(P)}let ot=0;function ht(){ot=0}function Ut(){return ot}function kt(P){ot=P}function _e(){const P=ot;return P>=l.maxTextures&&be("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),ot+=1,P}function L(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function et(P,T){const nt=r.get(P);if(P.isVideoTexture&&Ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&nt.__version!==P.version){const Ct=P.image;if(Ct===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(nt,P,T);return}}else P.isExternalTexture&&(nt.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,nt.__webglTexture,s.TEXTURE0+T)}function vt(P,T){const nt=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){Dt(nt,P,T);return}else P.isExternalTexture&&(nt.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,nt.__webglTexture,s.TEXTURE0+T)}function At(P,T){const nt=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){Dt(nt,P,T);return}i.bindTexture(s.TEXTURE_3D,nt.__webglTexture,s.TEXTURE0+T)}function Et(P,T){const nt=r.get(P);if(P.version>0&&nt.__version!==P.version){Zt(nt,P,T);return}i.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture,s.TEXTURE0+T)}const Wt={[Hf]:s.REPEAT,[mr]:s.CLAMP_TO_EDGE,[_m]:s.MIRRORED_REPEAT},fe={[Nn]:s.NEAREST,[Lp]:s.NEAREST_MIPMAP_NEAREST,[Vx]:s.NEAREST_MIPMAP_LINEAR,[_i]:s.LINEAR,[dT]:s.LINEAR_MIPMAP_NEAREST,[Vs]:s.LINEAR_MIPMAP_LINEAR},Tt={[vT]:s.NEVER,[Ly]:s.ALWAYS,[_T]:s.LESS,[Ny]:s.LEQUAL,[xT]:s.EQUAL,[Uy]:s.GEQUAL,[ST]:s.GREATER,[yT]:s.NOTEQUAL};function Gt(P,T){let nt=T.magFilter,Ct=T.minFilter;if(T.type===Hi&&T.format!==Sr&&T.format!==pr&&t.has("OES_texture_float_linear")===!1&&((nt!==Nn||Ct!==Nn&&Ct!==Lp)&&gr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=Nn,Ct=Ct!==Nn&&Ct!==_i&&T.mipmaps.length>0?Lp:Nn),s.texParameteri(P,s.TEXTURE_WRAP_S,Wt[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Wt[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Wt[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,fe[nt]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,fe[Ct]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Tt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nn||T.minFilter!==Vx&&T.minFilter!==Vs||T.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const gt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(P,T){let nt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",Z),G(T));const Ct=T.source;let gt=S.get(Ct);gt===void 0&&(gt={},S.set(Ct,gt));const qt=L(T);if(qt!==P.__cacheKey){gt[qt]===void 0&&(gt[qt]={texture:s.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),gt[qt].usedTimes++;const Qt=gt[P.__cacheKey];Qt!==void 0&&(gt[P.__cacheKey].usedTimes--,Qt.usedTimes===0&&W(T)),P.__cacheKey=qt,P.__webglTexture=gt[qt].texture}return nt}function yt(P,T,nt){return Math.floor(Math.floor(P/nt)/T)}function Ot(P,T,nt,Ct){const qt=P.updateRanges;if(qt.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,nt,Ct,T.data);else{qt.sort((ie,H)=>ie.start-H.start);let Qt=0;for(let ie=1;ie<qt.length;ie++){const H=qt[Qt],dt=qt[ie],wt=H.start+H.count,zt=yt(dt.start,T.width,4),Jt=yt(H.start,T.width,4);dt.start<=wt+1&&zt===Jt&&yt(dt.start+dt.count-1,T.width,4)===zt?H.count=Math.max(H.count,dt.start+dt.count-H.start):(++Qt,qt[Qt]=dt)}qt.length=Qt+1;const pt=i.getParameter(s.UNPACK_ROW_LENGTH),mt=i.getParameter(s.UNPACK_SKIP_PIXELS),Pt=i.getParameter(s.UNPACK_SKIP_ROWS);i.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ie=0,H=qt.length;ie<H;ie++){const dt=qt[ie],wt=Math.floor(dt.start/4),zt=Math.ceil(dt.count/4),Jt=wt%T.width,Kt=Math.floor(wt/T.width),ae=zt,Mt=1;i.pixelStorei(s.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(s.UNPACK_SKIP_ROWS,Kt),i.texSubImage2D(s.TEXTURE_2D,0,Jt,Kt,ae,Mt,nt,Ct,T.data)}P.clearUpdateRanges(),i.pixelStorei(s.UNPACK_ROW_LENGTH,pt),i.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function Dt(P,T,nt){let Ct=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ct=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ct=s.TEXTURE_3D);const gt=Ae(P,T),qt=T.source;i.bindTexture(Ct,P.__webglTexture,s.TEXTURE0+nt);const Qt=r.get(qt);if(qt.version!==Qt.__version||gt===!0){if(i.activeTexture(s.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Mt=Ye.getPrimaries(Ye.workingColorSpace),pe=T.colorSpace===is?null:Ye.getPrimaries(T.colorSpace),oe=T.colorSpace===is||Mt===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}i.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=U(T.image,!1,l.maxTextureSize);mt=he(T,mt);const Pt=u.convert(T.format,T.colorSpace),ie=u.convert(T.type);let H=N(T.internalFormat,Pt,ie,T.normalized,T.colorSpace,T.isVideoTexture);Gt(Ct,T);let dt;const wt=T.mipmaps,zt=T.isVideoTexture!==!0,Jt=Qt.__version===void 0||gt===!0,Kt=qt.dataReady,ae=D(T,mt);if(T.isDepthTexture)H=y(T.format===pr,T.type),Jt&&(zt?i.texStorage2D(s.TEXTURE_2D,1,H,mt.width,mt.height):i.texImage2D(s.TEXTURE_2D,0,H,mt.width,mt.height,0,Pt,ie,null));else if(T.isDataTexture)if(wt.length>0){zt&&Jt&&i.texStorage2D(s.TEXTURE_2D,ae,H,wt[0].width,wt[0].height);for(let Mt=0,pe=wt.length;Mt<pe;Mt++)dt=wt[Mt],zt?Kt&&i.texSubImage2D(s.TEXTURE_2D,Mt,0,0,dt.width,dt.height,Pt,ie,dt.data):i.texImage2D(s.TEXTURE_2D,Mt,H,dt.width,dt.height,0,Pt,ie,dt.data);T.generateMipmaps=!1}else zt?(Jt&&i.texStorage2D(s.TEXTURE_2D,ae,H,mt.width,mt.height),Kt&&Ot(T,mt,Pt,ie)):i.texImage2D(s.TEXTURE_2D,0,H,mt.width,mt.height,0,Pt,ie,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){zt&&Jt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,ae,H,wt[0].width,wt[0].height,mt.depth);for(let Mt=0,pe=wt.length;Mt<pe;Mt++)if(dt=wt[Mt],T.format!==Ma)if(Pt!==null)if(zt){if(Kt)if(T.layerUpdates.size>0){const oe=DS(dt.width,dt.height,T.format,T.type);for(const Ft of T.layerUpdates){const Ee=dt.data.subarray(Ft*oe/dt.data.BYTES_PER_ELEMENT,(Ft+1)*oe/dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,Ft,dt.width,dt.height,1,Pt,Ee)}}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,dt.width,dt.height,mt.depth,Pt,dt.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Mt,H,dt.width,dt.height,mt.depth,0,dt.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?Kt&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,dt.width,dt.height,mt.depth,Pt,ie,dt.data):i.texImage3D(s.TEXTURE_2D_ARRAY,Mt,H,dt.width,dt.height,mt.depth,0,Pt,ie,dt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{zt&&Jt&&i.texStorage2D(s.TEXTURE_2D,ae,H,wt[0].width,wt[0].height);for(let Mt=0,pe=wt.length;Mt<pe;Mt++)dt=wt[Mt],T.format!==Ma?Pt!==null?zt?Kt&&i.compressedTexSubImage2D(s.TEXTURE_2D,Mt,0,0,dt.width,dt.height,Pt,dt.data):i.compressedTexImage2D(s.TEXTURE_2D,Mt,H,dt.width,dt.height,0,dt.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?Kt&&i.texSubImage2D(s.TEXTURE_2D,Mt,0,0,dt.width,dt.height,Pt,ie,dt.data):i.texImage2D(s.TEXTURE_2D,Mt,H,dt.width,dt.height,0,Pt,ie,dt.data)}else if(T.isDataArrayTexture)if(zt){if(Jt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,ae,H,mt.width,mt.height,mt.depth),Kt)if(T.layerUpdates.size>0){const Mt=DS(mt.width,mt.height,T.format,T.type);for(const pe of T.layerUpdates){const oe=mt.data.subarray(pe*Mt/mt.data.BYTES_PER_ELEMENT,(pe+1)*Mt/mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,mt.width,mt.height,1,Pt,ie,oe)}T.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Pt,ie,mt.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,H,mt.width,mt.height,mt.depth,0,Pt,ie,mt.data);else if(T.isData3DTexture)zt?(Jt&&i.texStorage3D(s.TEXTURE_3D,ae,H,mt.width,mt.height,mt.depth),Kt&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Pt,ie,mt.data)):i.texImage3D(s.TEXTURE_3D,0,H,mt.width,mt.height,mt.depth,0,Pt,ie,mt.data);else if(T.isFramebufferTexture){if(Jt)if(zt)i.texStorage2D(s.TEXTURE_2D,ae,H,mt.width,mt.height);else{let Mt=mt.width,pe=mt.height;for(let oe=0;oe<ae;oe++)i.texImage2D(s.TEXTURE_2D,oe,H,Mt,pe,0,Pt,ie,null),Mt>>=1,pe>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const Mt=s.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==Mt){Mt.appendChild(mt),v.add(T),Mt.onpaint=Ee=>{const Ve=Ee.changedElements;for(const mn of v)Ve.includes(mn.image)&&(mn.needsUpdate=!0)},Mt.requestPaint();return}let pe;try{pe=Mt.getElementImageDefaultSize(mt)}catch(Ee){if(Ee.name!=="InvalidStateError")throw Ee;Mt.requestPaint();return}const oe=Math.ceil(pe.width),Ft=Math.ceil(pe.height);if(oe===0||Ft===0)return;(Jt||P.__width!==oe||P.__height!==Ft)&&(i.texImage2D(s.TEXTURE_2D,0,s.RGBA8,oe,Ft,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=oe,P.__height=Ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,mt,{width:oe,height:Ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(wt.length>0){if(zt&&Jt){const Mt=xe(wt[0]);i.texStorage2D(s.TEXTURE_2D,ae,H,Mt.width,Mt.height)}for(let Mt=0,pe=wt.length;Mt<pe;Mt++)dt=wt[Mt],zt?Kt&&i.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Pt,ie,dt):i.texImage2D(s.TEXTURE_2D,Mt,H,Pt,ie,dt);T.generateMipmaps=!1}else if(zt){if(Jt){const Mt=xe(mt);i.texStorage2D(s.TEXTURE_2D,ae,H,Mt.width,Mt.height)}Kt&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,ie,mt)}else i.texImage2D(s.TEXTURE_2D,0,H,Pt,ie,mt);O(T)&&T.mipmapsAutoUpdate===!0&&C(Ct),Qt.__version=qt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Zt(P,T,nt){if(T.image.length!==6)return;const Ct=Ae(P,T),gt=T.source;i.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+nt);const qt=r.get(gt);if(gt.version!==qt.__version||Ct===!0){i.activeTexture(s.TEXTURE0+nt);const Qt=Ye.getPrimaries(Ye.workingColorSpace),pt=T.colorSpace===is?null:Ye.getPrimaries(T.colorSpace),mt=T.colorSpace===is||Qt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,ie=T.image[0]&&T.image[0].isDataTexture,H=[];for(let Ft=0;Ft<6;Ft++)!Pt&&!ie?H[Ft]=U(T.image[Ft],!0,l.maxCubemapSize):H[Ft]=ie?T.image[Ft].image:T.image[Ft],H[Ft]=he(T,H[Ft]);const dt=H[0],wt=u.convert(T.format,T.colorSpace),zt=u.convert(T.type);let Jt=N(T.internalFormat,wt,zt,T.normalized,T.colorSpace);const Kt=T.isVideoTexture!==!0,ae=qt.__version===void 0||Ct===!0,Mt=gt.dataReady;let pe=D(T,dt);Gt(s.TEXTURE_CUBE_MAP,T);let oe;if(T.isDepthTexture){if(Jt=y(T.format===pr,T.type),ae)if(Kt)i.texStorage2D(s.TEXTURE_CUBE_MAP,1,Jt,dt.width,dt.height);else for(let Ft=0;Ft<6;Ft++)i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Jt,dt.width,dt.height,0,wt,zt,null)}else if(Pt){Kt&&ae&&i.texStorage2D(s.TEXTURE_CUBE_MAP,pe,Jt,dt.width,dt.height);for(let Ft=0;Ft<6;Ft++){oe=H[Ft].mipmaps;for(let Ee=0;Ee<oe.length;Ee++){const Ve=oe[Ee];T.format!==Ma?wt!==null?Kt?Mt&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ee,0,0,Ve.width,Ve.height,wt,Ve.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ee,Jt,Ve.width,Ve.height,0,Ve.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Mt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ee,0,0,Ve.width,Ve.height,wt,zt,Ve.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ee,Jt,Ve.width,Ve.height,0,wt,zt,Ve.data)}}}else{if(oe=T.mipmaps,Kt&&ae){oe.length>0&&pe++;const Ft=xe(H[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,pe,Jt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(ie){Kt?Mt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,H[Ft].width,H[Ft].height,wt,zt,H[Ft].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Jt,H[Ft].width,H[Ft].height,0,wt,zt,H[Ft].data);for(let Ee=0;Ee<oe.length;Ee++){const mn=oe[Ee].image[Ft].image;Kt?Mt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ee+1,0,0,mn.width,mn.height,wt,zt,mn.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ee+1,Jt,mn.width,mn.height,0,wt,zt,mn.data)}}else{Kt?Mt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,wt,zt,H[Ft]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Jt,wt,zt,H[Ft]);for(let Ee=0;Ee<oe.length;Ee++){const Ve=oe[Ee];Kt?Mt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ee+1,0,0,wt,zt,Ve.image[Ft]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ee+1,Jt,wt,zt,Ve.image[Ft])}}}O(T)&&T.mipmapsAutoUpdate===!0&&C(s.TEXTURE_CUBE_MAP),qt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Rt(P,T,nt,Ct,gt,qt){const Qt=u.convert(nt.format,nt.colorSpace),pt=u.convert(nt.type),mt=N(nt.internalFormat,Qt,pt,nt.normalized,nt.colorSpace),Pt=r.get(T),ie=r.get(nt);if(ie.__renderTarget=T,!Pt.__hasExternalTextures){const H=Math.max(1,T.width>>qt),dt=Math.max(1,T.height>>qt);gt===s.TEXTURE_3D||gt===s.TEXTURE_2D_ARRAY?i.texImage3D(gt,qt,mt,H,dt,T.depth,0,Qt,pt,null):i.texImage2D(gt,qt,mt,H,dt,0,Qt,pt,null)}i.bindFramebuffer(s.FRAMEBUFFER,P),Vt(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,gt,ie.__webglTexture,0,je(T)):(gt===s.TEXTURE_2D||gt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Ct,gt,ie.__webglTexture,qt),i.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,T,nt){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const Ct=T.depthTexture,gt=Ct&&Ct.isDepthTexture?Ct.type:null,qt=y(T.stencilBuffer,gt),Qt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Vt(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je(T),qt,T.width,T.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,je(T),qt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,qt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Qt,s.RENDERBUFFER,P)}else{const Ct=T.textures;for(let gt=0;gt<Ct.length;gt++){const qt=Ct[gt],Qt=u.convert(qt.format,qt.colorSpace),pt=u.convert(qt.type),mt=N(qt.internalFormat,Qt,pt,qt.normalized,qt.colorSpace);Vt(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je(T),mt,T.width,T.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,je(T),mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,mt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(P,T,nt){const Ct=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const gt=r.get(T.depthTexture);gt.__renderTarget=T;const qt=Ct?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||qt.width!==T.width||qt.height!==T.height)&&(qt.width=T.width,qt.height=T.height,T.depthTexture.needsUpdate=!0),Ct?Et(T.depthTexture,0):et(T.depthTexture,0);const Qt=gt.__webglTexture,pt=je(T),mt=Ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+nt:s.TEXTURE_2D,Pt=T.depthTexture.format===pr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Sr)Vt(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,mt,Qt,0,pt):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,mt,Qt,0);else if(T.depthTexture.format===pr)Vt(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,mt,Qt,0,pt):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,mt,Qt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(P){const T=r.get(P),nt=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Ct=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ct){const gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ct.removeEventListener("dispose",gt)};Ct.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=Ct}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let Ct=0;Ct<6;Ct++)se(T.__webglFramebuffer[Ct],P,Ct);else P.texture.mipmaps.length>0?se(T.__webglFramebuffer[0],P,0):se(T.__webglFramebuffer,P,0);else if(nt){T.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Ct]),T.__webglDepthbuffer[Ct]===void 0)T.__webglDepthbuffer[Ct]=s.createRenderbuffer(),de(T.__webglDepthbuffer[Ct],P,!1);else{const gt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,qt=T.__webglDepthbuffer[Ct];s.bindRenderbuffer(s.RENDERBUFFER,qt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,qt)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),de(T.__webglDepthbuffer,P,!1);else{const gt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,qt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,qt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,qt)}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(P,T,nt){const Ct=r.get(P);T!==void 0&&Rt(Ct.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),nt!==void 0&&ye(P)}function Fe(P){const T=P.texture,nt=r.get(P),Ct=r.get(T);P.addEventListener("dispose",Q),G(P);const gt=P.textures,qt=P.isWebGLCubeRenderTarget===!0,Qt=gt.length>1;if(Qt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture()),Ct.__version=T.version,h.memory.textures++),qt){nt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0){nt.__webglFramebuffer[pt]=[];for(let mt=0;mt<T.mipmaps.length;mt++)nt.__webglFramebuffer[pt][mt]=s.createFramebuffer()}else nt.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let pt=0;pt<T.mipmaps.length;pt++)nt.__webglFramebuffer[pt]=s.createFramebuffer()}else nt.__webglFramebuffer=s.createFramebuffer();if(Qt)for(let pt=0,mt=gt.length;pt<mt;pt++){const Pt=r.get(gt[pt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),h.memory.textures++)}if(P.samples>0&&Vt(P)===!1){nt.__webglMultisampledFramebuffer=s.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let pt=0;pt<gt.length;pt++){const mt=gt[pt];nt.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,nt.__webglColorRenderbuffer[pt]);const Pt=u.convert(mt.format,mt.colorSpace),ie=u.convert(mt.type),H=N(mt.internalFormat,Pt,ie,mt.normalized,mt.colorSpace,P.isXRRenderTarget===!0),dt=je(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,H,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(nt.__webglDepthRenderbuffer=s.createRenderbuffer(),de(nt.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(qt){i.bindTexture(s.TEXTURE_CUBE_MAP,Ct.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,T);for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)Rt(nt.__webglFramebuffer[pt][mt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,mt);else Rt(nt.__webglFramebuffer[pt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);O(T)?C(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Qt){for(let pt=0,mt=gt.length;pt<mt;pt++){const Pt=gt[pt],ie=r.get(Pt);let H=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(H,ie.__webglTexture),Gt(H,Pt),Rt(nt.__webglFramebuffer,P,Pt,s.COLOR_ATTACHMENT0+pt,H,0),O(Pt)&&C(H)}i.unbindTexture()}else{let pt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(pt,Ct.__webglTexture),Gt(pt,T),T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)Rt(nt.__webglFramebuffer[mt],P,T,s.COLOR_ATTACHMENT0,pt,mt);else Rt(nt.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,pt,0);O(T)?C(pt):T.mipmaps.length>0&&s.texParameteri(pt,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&ye(P)}function q(P){const T=P.textures;for(let nt=0,Ct=T.length;nt<Ct;nt++){const gt=T[nt];if(O(gt)&&gt.mipmapsAutoUpdate===!0){const qt=z(P),Qt=r.get(gt).__webglTexture;i.bindTexture(qt,Qt),C(qt),i.unbindTexture()}}}const pn=[];function Re(P){if(P.samples>0){if(Vt(P)===!1){const T=P.textures,nt=P.width,Ct=P.height;let gt=s.COLOR_BUFFER_BIT;const qt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Qt=r.get(P),pt=T.length>1;if(pt)for(let Pt=0;Pt<T.length;Pt++)i.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Qt.__webglColorRenderbuffer[Pt]);const ie=r.get(T[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,nt,Ct,0,0,nt,Ct,gt,s.NEAREST),p===!0&&(pn.length=0,pn.push(s.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&pn.push(qt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pn))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let Pt=0;Pt<T.length;Pt++){i.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Qt.__webglColorRenderbuffer[Pt]);const ie=r.get(T[Pt]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,ie,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&p){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function je(P){return Math.min(l.maxSamples,P.samples)}function Vt(P){const T=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(P){const T=h.render.frame;g.get(P)!==T&&(g.set(P,T),P.update())}function he(P,T){const nt=P.colorSpace,Ct=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||nt!==Xf&&nt!==is&&(Ye.getTransfer(nt)===cn?(Ct!==Ma||gt!==na)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):en("WebGLTextures: Unsupported texture color space:",nt)),T}function xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=_e,this.resetTextureUnits=ht,this.getTextureUnits=Ut,this.setTextureUnits=kt,this.setTexture2D=et,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=Et,this.rebindTextures=Ue,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Vt,this.dispose=it}function kC(s,t){function i(r,l=is){let u;const h=Ye.getTransfer(l);if(r===na)return s.UNSIGNED_BYTE;if(r===i0)return s.UNSIGNED_SHORT_4_4_4_4;if(r===a0)return s.UNSIGNED_SHORT_5_5_5_1;if(r===wy)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Ry)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ty)return s.BYTE;if(r===Ay)return s.SHORT;if(r===Su)return s.UNSIGNED_SHORT;if(r===n0)return s.INT;if(r===Ya)return s.UNSIGNED_INT;if(r===Hi)return s.FLOAT;if(r===Si)return s.HALF_FLOAT;if(r===Cy)return s.ALPHA;if(r===Dy)return s.RGB;if(r===Ma)return s.RGBA;if(r===Sr)return s.DEPTH_COMPONENT;if(r===pr)return s.DEPTH_STENCIL;if(r===r0)return s.RED;if(r===s0)return s.RED_INTEGER;if(r===Xs)return s.RG;if(r===o0)return s.RG_INTEGER;if(r===l0)return s.RGBA_INTEGER;if(r===Lf||r===Of||r===Pf||r===zf)if(h===cn)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Lf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Of)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Pf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Lf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Of)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Pf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xm||r===Sm||r===ym||r===Mm)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===xm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sm)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ym)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Mm)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bm||r===Em||r===Tm||r===Am||r===wm||r===Gf||r===Rm)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(r===bm||r===Em)return h===cn?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===Tm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(r===Am)return u.COMPRESSED_R11_EAC;if(r===wm)return u.COMPRESSED_SIGNED_R11_EAC;if(r===Gf)return u.COMPRESSED_RG11_EAC;if(r===Rm)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Cm||r===Dm||r===Nm||r===Um||r===Lm||r===Om||r===Pm||r===zm||r===Im||r===Bm||r===Fm||r===Hm||r===Gm||r===Vm)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Cm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Um)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Om)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Pm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Im)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Hm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Vm)return h===cn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xm||r===km||r===Wm)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(r===Xm)return h===cn?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===km)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===qm||r===Ym||r===Vf||r===Zm)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(r===qm)return u.COMPRESSED_RED_RGTC1_EXT;if(r===Ym)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===el?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const WC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class YC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new Zy(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new Ci({vertexShader:WC,fragmentShader:qC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Un(new qs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZC extends Ys{constructor(t,i){super();const r=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,g=null,v=null,_=null,S=null,M=null;const A=typeof XRWebGLBinding<"u",b=new YC,E={},U=i.getContextAttributes();let O=null,C=null;const z=[],N=[],y=new Bt;let D=null,G=null;const B=new ea;B.viewport=new Mn;const Z=new ea;Z.viewport=new Mn;const Q=[B,Z],k=new t3;let J=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let et=z[L];return et===void 0&&(et=new Xp,z[L]=et),et.getTargetRaySpace()},this.getControllerGrip=function(L){let et=z[L];return et===void 0&&(et=new Xp,z[L]=et),et.getGripSpace()},this.getHand=function(L){let et=z[L];return et===void 0&&(et=new Xp,z[L]=et),et.getHandSpace()};function K(L){const et=N.indexOf(L.inputSource);if(et===-1)return;const vt=z[et];vt!==void 0&&(vt.update(L.inputSource,L.frame,m||h),vt.dispatchEvent({type:L.type,data:L.inputSource}))}function W(){l.removeEventListener("select",K),l.removeEventListener("selectstart",K),l.removeEventListener("selectend",K),l.removeEventListener("squeeze",K),l.removeEventListener("squeezestart",K),l.removeEventListener("squeezeend",K),l.removeEventListener("end",W),l.removeEventListener("inputsourceschange",lt);for(let L=0;L<z.length;L++){const et=N[L];et!==null&&(N[L]=null,z[L].disconnect(et))}J=null,it=null,b.reset();for(const L in E)delete E[L];if(t.setRenderTarget(O),S=null,_=null,v=null,l=null,C=null,_e.stop(),r.isPresenting=!1,t.setPixelRatio(D),t.setSize(y.width,y.height,!1),G!==null){const L=G.camera;L.fov=G.fov,L.zoom=G.zoom,L.updateProjectionMatrix(),G=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){u=L,r.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){d=L,r.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(L){m=L},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return v===null&&A&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return M},this.getSession=function(){return l},this.setSession=async function(L){if(l=L,l!==null){if(O=t.getRenderTarget(),l.addEventListener("select",K),l.addEventListener("selectstart",K),l.addEventListener("selectend",K),l.addEventListener("squeeze",K),l.addEventListener("squeezestart",K),l.addEventListener("squeezeend",K),l.addEventListener("end",W),l.addEventListener("inputsourceschange",lt),U.xrCompatible!==!0&&await i.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(y),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,Et=null;U.depth&&(Et=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=U.stencil?pr:Sr,At=U.stencil?el:Ya);const Wt={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:u};v=this.getBinding(),_=v.createProjectionLayer(Wt),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),C=new Mi(_.textureWidth,_.textureHeight,{format:Ma,type:na,depthTexture:new nl(_.textureWidth,_.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:U.stencil,colorSpace:t.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const vt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(l,i,vt),l.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),C=new Mi(S.framebufferWidth,S.framebufferHeight,{format:Ma,type:na,colorSpace:t.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),_e.setContext(l),_e.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function lt(L){for(let et=0;et<L.removed.length;et++){const vt=L.removed[et],At=N.indexOf(vt);At>=0&&(N[At]=null,z[At].disconnect(vt))}for(let et=0;et<L.added.length;et++){const vt=L.added[et];let At=N.indexOf(vt);if(At===-1){for(let Wt=0;Wt<z.length;Wt++)if(Wt>=N.length){N.push(vt),At=Wt;break}else if(N[Wt]===null){N[Wt]=vt,At=Wt;break}if(At===-1)break}const Et=z[At];Et&&Et.connect(vt)}}function ot(L,et){et===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(et.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(l===null)return;let et=L.near,vt=L.far;b.texture!==null&&(b.depthNear>0&&(et=b.depthNear),b.depthFar>0&&(vt=b.depthFar)),k.near=Z.near=B.near=et,k.far=Z.far=B.far=vt,(J!==k.near||it!==k.far)&&(l.updateRenderState({depthNear:k.near,depthFar:k.far}),J=k.near,it=k.far),k.layers.mask=L.layers.mask|6,B.layers.mask=k.layers.mask&-5,Z.layers.mask=k.layers.mask&-3;const At=L.parent,Et=k.cameras;ot(k,At);for(let Wt=0;Wt<Et.length;Wt++)ot(Et[Wt],At);k.projectionMatrix.copy(B.projectionMatrix),k.projectionMatrixInverse.copy(B.projectionMatrixInverse),G===null&&L.isPerspectiveCamera&&(G={camera:L,fov:L.fov,zoom:L.zoom}),ht(L,k,At)};function ht(L,et,vt){vt===null?L.matrix.copy(et.matrixWorld):(L.matrix.copy(vt.matrixWorld),L.matrix.invert(),L.matrix.multiply(et.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(et.projectionMatrix),L.projectionMatrixInverse.copy(et.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=yu*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(_===null&&S===null))return p},this.setFoveation=function(L){p=L,_!==null&&(_.fixedFoveation=L),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=L)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(k)},this.getCameraTexture=function(L){return E[L]};let Ut=null;function kt(L,et){if(g=et.getViewerPose(m||h),M=et,g!==null){const vt=g.views;S!==null&&(t.setRenderTargetFramebuffer(C,S.framebuffer),t.setRenderTarget(C));let At=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,At=!0);for(let Tt=0;Tt<vt.length;Tt++){const Gt=vt[Tt];let Ae=null;if(S!==null)Ae=S.getViewport(Gt);else{const Ot=v.getViewSubImage(_,Gt);Ae=Ot.viewport,Tt===0&&(t.setRenderTargetTextures(C,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(C))}let yt=Q[Tt];yt===void 0&&(yt=new ea,yt.layers.enable(Tt),yt.viewport=new Mn,Q[Tt]=yt),yt.matrix.fromArray(Gt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(Gt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Tt===0&&(k.matrix.copy(yt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),At===!0&&k.cameras.push(yt)}const Et=l.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){v=r.getBinding();const Tt=v.getDepthInformation(vt[0]);Tt&&Tt.isValid&&Tt.texture&&b.init(Tt,l.renderState)}if(Et&&Et.includes("camera-access")&&A){t.state.unbindTexture(),v=r.getBinding();for(let Tt=0;Tt<vt.length;Tt++){const Gt=vt[Tt].camera;if(Gt){let Ae=E[Gt];Ae||(Ae=new Zy,E[Gt]=Ae);const yt=v.getCameraImage(Gt);Ae.sourceTexture=yt}}}}for(let vt=0;vt<z.length;vt++){const At=N[vt],Et=z[vt];At!==null&&Et!==void 0&&Et.update(At,et,m||h)}Ut&&Ut(L,et),et.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:et}),M=null}const _e=new uM;_e.setAnimationLoop(kt),this.setAnimationLoop=function(L){Ut=L},this.dispose=function(){}}}const KC=new fn,SM=new Ce;SM.set(-1,0,0,0,1,0,0,0,1);function QC(s,t){function i(b,E){b.matrixAutoUpdate===!0&&b.updateMatrix(),E.value.copy(b.matrix)}function r(b,E){E.color.getRGB(b.fogColor.value,sM(s)),E.isFog?(b.fogNear.value=E.near,b.fogFar.value=E.far):E.isFogExp2&&(b.fogDensity.value=E.density)}function l(b,E,U,O,C){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?u(b,E):E.isMeshLambertMaterial?(u(b,E),E.envMap&&(b.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(u(b,E),v(b,E)):E.isMeshPhongMaterial?(u(b,E),g(b,E),E.envMap&&(b.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(u(b,E),_(b,E),E.isMeshPhysicalMaterial&&S(b,E,C)):E.isMeshMatcapMaterial?(u(b,E),M(b,E)):E.isMeshDepthMaterial?u(b,E):E.isMeshDistanceMaterial?(u(b,E),A(b,E)):E.isMeshNormalMaterial?u(b,E):E.isLineBasicMaterial?(h(b,E),E.isLineDashedMaterial&&d(b,E)):E.isPointsMaterial?p(b,E,U,O):E.isSpriteMaterial?m(b,E):E.isShadowMaterial?(b.color.value.copy(E.color),b.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function u(b,E){b.opacity.value=E.opacity,E.color&&b.diffuse.value.copy(E.color),E.emissive&&b.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(b.map.value=E.map,i(E.map,b.mapTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,i(E.alphaMap,b.alphaMapTransform)),E.bumpMap&&(b.bumpMap.value=E.bumpMap,i(E.bumpMap,b.bumpMapTransform),b.bumpScale.value=E.bumpScale,E.side===xi&&(b.bumpScale.value*=-1)),E.normalMap&&(b.normalMap.value=E.normalMap,i(E.normalMap,b.normalMapTransform),b.normalScale.value.copy(E.normalScale),E.side===xi&&b.normalScale.value.negate()),E.displacementMap&&(b.displacementMap.value=E.displacementMap,i(E.displacementMap,b.displacementMapTransform),b.displacementScale.value=E.displacementScale,b.displacementBias.value=E.displacementBias),E.emissiveMap&&(b.emissiveMap.value=E.emissiveMap,i(E.emissiveMap,b.emissiveMapTransform)),E.specularMap&&(b.specularMap.value=E.specularMap,i(E.specularMap,b.specularMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest);const U=t.get(E),O=U.envMap,C=U.envMapRotation;O&&(b.envMap.value=O,b.envMapRotation.value.setFromMatrix4(KC.makeRotationFromEuler(C)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(SM),b.reflectivity.value=E.reflectivity,b.ior.value=E.ior,b.refractionRatio.value=E.refractionRatio),E.lightMap&&(b.lightMap.value=E.lightMap,b.lightMapIntensity.value=E.lightMapIntensity,i(E.lightMap,b.lightMapTransform)),E.aoMap&&(b.aoMap.value=E.aoMap,b.aoMapIntensity.value=E.aoMapIntensity,i(E.aoMap,b.aoMapTransform))}function h(b,E){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,E.map&&(b.map.value=E.map,i(E.map,b.mapTransform))}function d(b,E){b.dashSize.value=E.dashSize,b.totalSize.value=E.dashSize+E.gapSize,b.scale.value=E.scale}function p(b,E,U,O){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,b.size.value=E.size*U,b.scale.value=O*.5,E.map&&(b.map.value=E.map,i(E.map,b.uvTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,i(E.alphaMap,b.alphaMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest)}function m(b,E){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,b.rotation.value=E.rotation,E.map&&(b.map.value=E.map,i(E.map,b.mapTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,i(E.alphaMap,b.alphaMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest)}function g(b,E){b.specular.value.copy(E.specular),b.shininess.value=Math.max(E.shininess,1e-4)}function v(b,E){E.gradientMap&&(b.gradientMap.value=E.gradientMap)}function _(b,E){b.metalness.value=E.metalness,E.metalnessMap&&(b.metalnessMap.value=E.metalnessMap,i(E.metalnessMap,b.metalnessMapTransform)),b.roughness.value=E.roughness,E.roughnessMap&&(b.roughnessMap.value=E.roughnessMap,i(E.roughnessMap,b.roughnessMapTransform)),E.envMap&&(b.envMapIntensity.value=E.envMapIntensity)}function S(b,E,U){b.ior.value=E.ior,E.diffuseRoughness>0&&(b.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=E.diffuseRoughnessMap,i(E.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),E.sheen>0&&(b.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),b.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(b.sheenColorMap.value=E.sheenColorMap,i(E.sheenColorMap,b.sheenColorMapTransform)),E.sheenRoughnessMap&&(b.sheenRoughnessMap.value=E.sheenRoughnessMap,i(E.sheenRoughnessMap,b.sheenRoughnessMapTransform))),E.clearcoat>0&&(b.clearcoat.value=E.clearcoat,b.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(b.clearcoatMap.value=E.clearcoatMap,i(E.clearcoatMap,b.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,i(E.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(b.clearcoatNormalMap.value=E.clearcoatNormalMap,i(E.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===xi&&b.clearcoatNormalScale.value.negate())),E.dispersion>0&&(b.dispersion.value=E.dispersion),E.retroreflectivity>0&&(b.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(b.iridescence.value=E.iridescence,b.iridescenceIOR.value=E.iridescenceIOR,b.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(b.iridescenceMap.value=E.iridescenceMap,i(E.iridescenceMap,b.iridescenceMapTransform)),E.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=E.iridescenceThicknessMap,i(E.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),E.transmission>0&&(b.transmission.value=E.transmission,b.transmissionSamplerMap.value=U.texture,b.transmissionSamplerSize.value.set(U.width,U.height),E.transmissionMap&&(b.transmissionMap.value=E.transmissionMap,i(E.transmissionMap,b.transmissionMapTransform)),b.thickness.value=E.thickness,E.thicknessMap&&(b.thicknessMap.value=E.thicknessMap,i(E.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=E.attenuationDistance,b.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(b.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(b.anisotropyMap.value=E.anisotropyMap,i(E.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=E.specularIntensity,b.specularColor.value.copy(E.specularColor),E.specularColorMap&&(b.specularColorMap.value=E.specularColorMap,i(E.specularColorMap,b.specularColorMapTransform)),E.specularIntensityMap&&(b.specularIntensityMap.value=E.specularIntensityMap,i(E.specularIntensityMap,b.specularIntensityMapTransform))}function M(b,E){E.matcap&&(b.matcap.value=E.matcap)}function A(b,E){const U=t.get(E).light;b.referencePosition.value.setFromMatrixPosition(U.matrixWorld),b.nearDistance.value=U.shadow.camera.near,b.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function JC(s,t,i,r){let l={},u={};function h(U,O){const C=O.program;r.uniformBlockBinding(U,C,l[U.id])}function d(U,O){let C=l[U.id];C===void 0&&(M(U),C=p(U),l[U.id]=C,U.addEventListener("dispose",b));const z=O.program;r.updateUBOMapping(U,z);const N=t.render.frame;u[U.id]!==N&&(m(U),u[U.id]=N)}function p(U){const O=s.createBuffer(),C=U.__size,z=U.usage;return s.bindBuffer(s.UNIFORM_BUFFER,O),s.bufferData(s.UNIFORM_BUFFER,C,z),s.bindBuffer(s.UNIFORM_BUFFER,null),O}function m(U){const O=l[U.id],C=U.uniforms,z=U.__cache;s.bindBuffer(s.UNIFORM_BUFFER,O);for(let N=0,y=C.length;N<y;N++){const D=C[N];if(Array.isArray(D))for(let G=0,B=D.length;G<B;G++)g(D[G],N,G,z);else g(D,N,0,z)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(U,O,C,z){if(_(U,O,C,z)===!0){const N=U.__offset,y=U.value;if(Array.isArray(y)){let D=0;for(let G=0;G<y.length;G++){const B=y[G],Z=A(B,!0);v(B,U.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else v(y,U.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,N,U.__data)}}function v(U,O,C){typeof U=="number"||typeof U=="boolean"?O[C]=U:U.isMatrix3?(O[C]=U.elements[0],O[C+1]=U.elements[1],O[C+2]=U.elements[2],O[C+3]=0,O[C+4]=U.elements[3],O[C+5]=U.elements[4],O[C+6]=U.elements[5],O[C+7]=0,O[C+8]=U.elements[6],O[C+9]=U.elements[7],O[C+10]=U.elements[8],O[C+11]=0):ArrayBuffer.isView(U)?O.set(U.subarray(0,O.length-C),C):U.toArray(O,C)}function _(U,O,C,z){const N=U.value,y=O+"_"+C;if(Array.isArray(N)){z[y]===void 0&&(z[y]=[]);const D=z[y];let G=!1;for(let B=0;B<N.length;B++)S(N[B],D,B)===!0&&(G=!0);return G}return S(N,z,y)}function S(U,O,C){if(O[C]===void 0)return typeof U=="number"||typeof U=="boolean"?O[C]=U:ArrayBuffer.isView(U)?O[C]=U.slice():O[C]=U.clone(),!0;{const z=O[C];if(typeof U=="number"||typeof U=="boolean"){if(z!==U)return O[C]=U,!0}else{if(ArrayBuffer.isView(U))return!0;if(z.equals(U)===!1)return z.copy(U),!0}}return!1}function M(U){const O=U.uniforms;let C=0;const z=16;for(let y=0,D=O.length;y<D;y++){const G=Array.isArray(O[y])?O[y]:[O[y]];for(let B=0,Z=G.length;B<Z;B++){const Q=G[B],k=Array.isArray(Q.value)?Q.value:[Q.value],J=Array.isArray(O[y])||Array.isArray(Q.value);let it=C;for(let W=0,lt=k.length;W<lt;W++){const ot=k[W],ht=A(ot,J),Ut=C%z,kt=Ut%ht.boundary,_e=Ut+kt;C+=kt,_e!==0&&z-_e<ht.storage&&(C+=z-_e),W===0&&(it=C),C+=ht.storage}const K=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new K((C-it)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=it}}const N=C%z;return N>0&&(C+=z-N),U.__size=C,U.__cache={},this}function A(U,O){const C={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(C.boundary=4,C.storage=4):U.isVector2?(C.boundary=8,C.storage=8):U.isVector3||U.isColor?(C.boundary=16,C.storage=12):U.isVector4?(C.boundary=16,C.storage=16):U.isMatrix3?(C.boundary=16,C.storage=48):U.isMatrix4?(C.boundary=16,C.storage=64):U.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(U)?(C.boundary=16,C.storage=U.byteLength):be("WebGLRenderer: Unsupported uniform value type.",U),O===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function b(U){const O=U.target;O.removeEventListener("dispose",b),s.deleteBuffer(l[O.id]),delete l[O.id],delete u[O.id]}function E(){for(const U in l)s.deleteBuffer(l[U]);l={},u={}}return{bind:h,update:d,dispose:E}}const jC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ka=null;function $C(){return ka===null&&(ka=new p0(jC,16,16,Xs,Si),ka.name="DFG_LUT",ka.minFilter=_i,ka.magFilter=_i,ka.wrapS=mr,ka.wrapT=mr,ka.generateMipmaps=!1,ka.needsUpdate=!0),ka}class tD{constructor(t={}){const{canvas:i=ET(),context:r=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:S=na}=t;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const A=S,b=new Set([l0,o0,s0]),E=new Set([na,Ya,Su,el,i0,a0]),U=new Uint32Array(4),O=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]};let z=null,N=null;const y=[],D=[];let G=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let Z=!1,Q=null,k=null,J=null,it=null;this._outputColorSpace=ta;let K=0,W=0,lt=null,ot=-1,ht=null;const Ut=new Mn,kt=new Mn;let _e=null;const L=new Ne(0);let et=0,vt=i.width,At=i.height,Et=1,Wt=null,fe=null;const Tt=new Mn(0,0,vt,At),Gt=new Mn(0,0,vt,At);let Ae=!1;const yt=new Kf,Ot=new m0;let Dt=!1,Zt=!1;const Rt=new fn,de=new V,se=new Mn,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Fe(){return lt===null?Et:1}let q=r;function pn(R,X){return i.getContext(R,X)}let Re,je,Vt,Ge,he,xe,P,T,nt,Ct,gt,qt,Qt,pt,mt,Pt,ie,H,dt,wt,zt,Jt,Kt;try{const R={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${e0}`),i.addEventListener("webglcontextlost",pe,!1),i.addEventListener("webglcontextrestored",oe,!1),i.addEventListener("webglcontextcreationerror",Ft,!1),q===null){const X="webgl2";if(q=pn(X,R),q===null)throw pn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(R){throw i.removeEventListener("webglcontextlost",pe,!1),i.removeEventListener("webglcontextrestored",oe,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),en("WebGLRenderer: "+R.message),R}function ae(){Re=new iR(q),Re.init(),zt=new kC(q,Re),je=new q2(q,Re,t,zt),Vt=new VC(q,Re),je.reversedDepthBuffer&&_&&Vt.buffers.depth.setReversed(!0),k=q.createFramebuffer(),J=q.createFramebuffer(),it=q.createFramebuffer(),Ge=new sR(q),he=new RC,xe=new XC(q,Re,Vt,he,je,zt,Ge),P=new nR(B),T=new a3(q),Jt=new k2(q,T),nt=new aR(q,T,Ge,Jt),Ct=new lR(q,nt,T,Jt,Ge),H=new oR(q,je,xe),mt=new Y2(he),gt=new wC(B,P,Re,je,Jt,mt),qt=new QC(B,he),Qt=new DC,pt=new zC(Re),ie=new X2(B,P,Vt,Ct,M,p),Pt=new GC(B,Ct,je),Kt=new JC(q,Ge,je,Vt),dt=new W2(q,Re,Ge),wt=new rR(q,Re,Ge),Ge.programs=gt.programs,B.capabilities=je,B.extensions=Re,B.properties=he,B.renderLists=Qt,B.shadowMap=Pt,B.state=Vt,B.info=Ge}A!==na&&(G=new cR(A,i.width,i.height,d,l,u));const Mt=new ZC(B,q);this.xr=Mt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const R=Re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(R){R===void 0||R===Et||(Et=R,this.setSize(vt,At,!1))},this.getSize=function(R){return R.set(vt,At)},this.setSize=function(R,X,ct=!0){if(Mt.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=R,At=X,i.width=Math.floor(R*Et),i.height=Math.floor(X*Et),ct===!0&&(i.style.width=R+"px",i.style.height=X+"px"),G!==null&&G.setSize(i.width,i.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(vt*Et,At*Et).floor()},this.setDrawingBufferSize=function(R,X,ct){vt=R,At=X,Et=ct,i.width=Math.floor(R*ct),i.height=Math.floor(X*ct),G!==null&&G.setSize(i.width,i.height),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(A===na){en("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Ut)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,X,ct,at){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,X,ct,at),Vt.viewport(Ut.copy(Tt).multiplyScalar(Fe()).round())},this.getScissor=function(R){return R.copy(Gt)},this.setScissor=function(R,X,ct,at){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,X,ct,at),Vt.scissor(kt.copy(Gt).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){Vt.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){Wt=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,ct=!0){let at=0;if(R){let rt=!1;if(lt!==null){const Xt=lt.texture.format;rt=b.has(Xt)}if(rt){const Xt=lt.texture.type,ne=E.has(Xt),Yt=ie.getClearColor(),Ht=ie.getClearAlpha(),ue=Yt.r,me=Yt.g,De=Yt.b;ne?(U[0]=ue,U[1]=me,U[2]=De,U[3]=Ht,q.clearBufferuiv(q.COLOR,0,U)):(O[0]=ue,O[1]=me,O[2]=De,O[3]=Ht,q.clearBufferiv(q.COLOR,0,O))}else at|=q.COLOR_BUFFER_BIT}X&&(at|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(at|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&q.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),Q=R},this.dispose=function(){i.removeEventListener("webglcontextlost",pe,!1),i.removeEventListener("webglcontextrestored",oe,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),G!==null&&G.dispose(),ie.dispose(),Qt.dispose(),pt.dispose(),xe.dispose(),he.dispose(),P.dispose(),Ct.dispose(),nt.dispose(),Jt.dispose(),Kt.dispose(),gt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",aa),Mt.removeEventListener("sessionend",Mr),Gi.stop()};function pe(R){R.preventDefault(),Yf("WebGLRenderer: Context Lost."),Z=!0}function oe(){Yf("WebGLRenderer: Context Restored."),Z=!1;const R=Ge.autoReset,X=Pt.enabled,ct=Pt.autoUpdate,at=Pt.needsUpdate,rt=Pt.type;ae(),Ge.autoReset=R,Pt.enabled=X,Pt.autoUpdate=ct,Pt.needsUpdate=at,Pt.type=rt}function Ft(R){en("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ee(R){const X=R.target;X.removeEventListener("dispose",Ee),Ve(X)}function Ve(R){mn(R),he.remove(R)}function mn(R){const X=he.get(R).programs;X!==void 0&&(X.forEach(function(ct){gt.releaseProgram(ct)}),(R.isShaderMaterial||R.isNodeMaterial)&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ct,at,rt,Xt){X===null&&(X=ye);const ne=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Yt=ki(R,X,ct,at,rt);Vt.setMaterial(at,ne);let Ht=ct.index,ue=1;if(at.wireframe===!0){if(Ht=nt.getWireframeAttribute(ct),Ht===void 0)return;ue=2}const me=ct.drawRange,De=ct.attributes.position;let I=me.start*ue,St=(me.start+me.count)*ue;Xt!==null&&(I=Math.max(I,Xt.start*ue),St=Math.min(St,(Xt.start+Xt.count)*ue)),Ht!==null?(I=Math.max(I,0),St=Math.min(St,Ht.count)):De!=null&&(I=Math.max(I,0),St=Math.min(St,De.count));const It=St-I;if(It<0||It===1/0)return;Jt.setup(rt,at,Yt,ct,Ht);let Lt,Nt=dt;if(Ht!==null&&(Lt=T.get(Ht),Nt=wt,Nt.setIndex(Lt)),rt.isMesh)at.wireframe===!0?(Vt.setLineWidth(at.wireframeLinewidth*Fe()),Nt.setMode(q.LINES)):Nt.setMode(q.TRIANGLES);else if(rt.isLine){let le=at.linewidth;le===void 0&&(le=1),Vt.setLineWidth(le*Fe()),rt.isLineSegments?Nt.setMode(q.LINES):rt.isLineLoop?Nt.setMode(q.LINE_LOOP):Nt.setMode(q.LINE_STRIP)}else rt.isPoints?Nt.setMode(q.POINTS):rt.isSprite&&Nt.setMode(q.TRIANGLES);if(rt.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Nt.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const le=rt._multiDrawStarts,bt=rt._multiDrawCounts,ze=rt._multiDrawCount,Se=Ht?T.get(Ht).bytesPerElement:1,xn=he.get(at).currentProgram.getUniforms();for(let ee=0;ee<ze;ee++)xn.setValue(q,"_gl_DrawID",ee),Nt.render(le[ee]/Se,bt[ee])}else if(rt.isInstancedMesh)Nt.renderInstances(I,It,rt.count);else if(ct.isInstancedBufferGeometry){const le=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,bt=Math.min(ct.instanceCount,le);Nt.renderInstances(I,It,bt)}else Nt.render(I,It)};function ia(R,X,ct,at){Q!==null&&R.isNodeMaterial&&Q.setObject(at,R),Dt===!0&&mt.setState(R,ct,!1),R.transparent===!0&&R.side===vi&&R.forceSinglePass===!1?(R.side=xi,R.needsUpdate=!0,wa(R,X,at),R.side=Hs,R.needsUpdate=!0,wa(R,X,at),R.side=vi):wa(R,X,at)}this.compile=function(R,X,ct=null){ct===null&&(ct=R),Q!==null&&Q.renderStart(R,X,ct),N=pt.get(ct),N.init(X),D.push(N),ct.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(N.pushLight(rt),rt.castShadow&&N.pushShadow(rt))}),R!==ct&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(N.pushLight(rt),rt.castShadow&&N.pushShadow(rt))}),N.setupLights(),Q!==null&&Q.updateLights(N.state.lightsArray),Zt=this.localClippingEnabled,Dt=mt.init(this.clippingPlanes,Zt),Dt===!0&&mt.setGlobalState(this.clippingPlanes,X),Q!==null&&Pt.render(N.state.shadowsArray,ct,X);const at=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Xt=rt.material;if(Xt)if(Array.isArray(Xt))for(let ne=0;ne<Xt.length;ne++){const Yt=Xt[ne];ia(Yt,ct,X,rt),at.add(Yt)}else ia(Xt,ct,X,rt),at.add(Xt)}),N=D.pop(),Q!==null&&Q.renderEnd(),at},this.compileAsync=function(R,X,ct=null){const at=this.compile(R,X,ct);return new Promise(rt=>{function Xt(){if(at.forEach(function(ne){const Ht=he.get(ne).currentProgram;(Ht===void 0||Ht.isReady())&&at.delete(ne)}),at.size===0){rt(R);return}setTimeout(Xt,10)}Re.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let Yn=null;function zn(R){Yn&&Yn(R)}function aa(){Gi.stop()}function Mr(){Gi.start()}const Gi=new uM;Gi.setAnimationLoop(zn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(R){Yn=R,Mt.setAnimationLoop(R),R===null?Gi.stop():Gi.start()},Mt.addEventListener("sessionstart",aa),Mt.addEventListener("sessionend",Mr),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){en("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;Q!==null&&Q.renderStart(R,X);const ct=Mt.enabled===!0&&Mt.isPresenting===!0,at=G!==null&&(lt===null||ct)&&G.begin(B,lt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,X,lt),N=pt.get(R,D.length),N.init(X),N.state.textureUnits=xe.getTextureUnits(),D.push(N),Rt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ot.setFromArrayCamera(X):yt.setFromProjectionMatrix(Rt,ba,X.reversedDepth),Zt=this.localClippingEnabled,Dt=mt.init(this.clippingPlanes,Zt),z=Qt.get(R,y.length),z.init(),y.push(z),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){const ne=B.xr.getDepthSensingMesh();ne!==null&&Aa(ne,X,-1/0,B.sortObjects)}Aa(R,X,0,B.sortObjects),z.finish(),Q!==null&&Q.updateLights(N.state.lightsArray),B.sortObjects===!0&&z.sort(Wt,fe),Ue=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Ue&&ie.addToRenderList(z,R),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&mt.beginShadows();const rt=N.state.shadowsArray;if(Pt.render(rt,R,X),Dt===!0&&mt.endShadows(),(at&&G.hasRenderPass())===!1){const ne=z.opaque,Yt=z.transmissive;if(N.setupLights(),X.isArrayCamera){const Ht=X.cameras;if(Yt.length>0)for(let ue=0,me=Ht.length;ue<me;ue++){const De=Ht[ue];sa(ne,Yt,R,De)}Ue&&ie.render(R);for(let ue=0,me=Ht.length;ue<me;ue++){const De=Ht[ue];ra(z,R,De,De.viewport)}}else Yt.length>0&&sa(ne,Yt,R,X),Ue&&ie.render(R),ra(z,R,X)}lt!==null&&W===0&&(xe.updateMultisampleRenderTarget(lt),xe.updateRenderTargetMipmap(lt)),at&&G.end(B),R.isScene===!0&&R.onAfterRender(B,R,X),Jt.resetDefaultState(),ot=-1,ht=null,D.pop(),D.length>0?(N=D[D.length-1],xe.setTextureUnits(N.state.textureUnits),Dt===!0&&mt.setGlobalState(B.clippingPlanes,N.state.camera)):N=null,y.pop(),y.length>0?z=y[y.length-1]:z=null,Q!==null&&Q.renderEnd()};function Aa(R,X,ct,at){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ct=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)N.pushLight(R),R.castShadow&&N.pushShadow(R);else if(R.isSprite){const ne=X.isArrayCamera?Ot:yt;if(!R.frustumCulled||R.intersectsFrustum(ne)){at&&se.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Rt);const Yt=Ct.update(R),Ht=R.material;Ht.visible&&z.push(R,Yt,Ht,ct,se.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){const ne=X.isArrayCamera?Ot:yt;if(!R.frustumCulled||R.intersectsFrustum(ne)){const Yt=Ct.update(R),Ht=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),se.copy(R.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),se.copy(Yt.boundingSphere.center)),se.applyMatrix4(R.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ht)){const ue=Yt.groups;for(let me=0,De=ue.length;me<De;me++){const I=ue[me],St=Ht[I.materialIndex];St&&St.visible&&z.push(R,Yt,St,ct,se.z,I,X)}}else Ht.visible&&z.push(R,Yt,Ht,ct,se.z,null,X)}}}const Xt=R.children;for(let ne=0,Yt=Xt.length;ne<Yt;ne++)Aa(Xt[ne],X,ct,at)}function ra(R,X,ct,at){const{opaque:rt,transmissive:Xt,transparent:ne}=R;N.setupLightsView(ct),Dt===!0&&mt.setGlobalState(B.clippingPlanes,ct),at&&Vt.viewport(Ut.copy(at)),rt.length>0&&Vi(rt,X,ct),Xt.length>0&&Vi(Xt,X,ct),ne.length>0&&Vi(ne,X,ct),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function sa(R,X,ct,at){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[at.id]===void 0){const I=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[at.id]=new Mi(1,1,{generateMipmaps:!0,type:I?Si:na,minFilter:Vs,samples:Math.max(4,je.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}const Xt=N.state.transmissionRenderTarget[at.id],ne=at.viewport||Ut;Xt.setSize(ne.z*B.transmissionResolutionScale,ne.w*B.transmissionResolutionScale);const Yt=B.getRenderTarget(),Ht=B.getActiveCubeFace(),ue=B.getActiveMipmapLevel();B.setRenderTarget(Xt),B.getClearColor(L),et=B.getClearAlpha(),et<1&&B.setClearColor(16777215,.5),B.clear(),Ue&&ie.render(ct);const me=B.toneMapping;B.toneMapping=_r;const De=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),N.setupLightsView(at),Dt===!0&&mt.setGlobalState(B.clippingPlanes,at),Vi(R,ct,at),xe.updateMultisampleRenderTarget(Xt),xe.updateRenderTargetMipmap(Xt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let I=!1;for(let St=0,It=X.length;St<It;St++){const Lt=X[St],{object:Nt,geometry:le,material:bt,group:ze}=Lt;if(bt.side===vi&&Nt.layers.test(at.layers)){const Se=bt.side;bt.side=xi,bt.needsUpdate=!0,Xi(Nt,ct,at,le,bt,ze),bt.side=Se,bt.needsUpdate=!0,I=!0}}I===!0&&(xe.updateMultisampleRenderTarget(Xt),xe.updateRenderTargetMipmap(Xt))}B.setRenderTarget(Yt,Ht,ue),B.setClearColor(L,et),De!==void 0&&(at.viewport=De),B.toneMapping=me}function Vi(R,X,ct){const at=X.isScene===!0?X.overrideMaterial:null;for(let rt=0,Xt=R.length;rt<Xt;rt++){const ne=R[rt],{object:Yt,geometry:Ht,group:ue}=ne;let me=ne.material;me.allowOverride===!0&&at!==null&&(me=at),Yt.layers.test(ct.layers)&&Xi(Yt,X,ct,Ht,me,ue)}}function Xi(R,X,ct,at,rt,Xt){Q!==null&&rt.isNodeMaterial&&Q.setObject(R,rt),R.onBeforeRender(B,X,ct,at,rt,Xt),R.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(B,X,ct,at,R,Xt),rt.transparent===!0&&rt.side===vi&&rt.forceSinglePass===!1?(rt.side=xi,rt.needsUpdate=!0,B.renderBufferDirect(ct,X,at,rt,R,Xt),rt.side=Hs,rt.needsUpdate=!0,B.renderBufferDirect(ct,X,at,rt,R,Xt),rt.side=vi):B.renderBufferDirect(ct,X,at,rt,R,Xt),R.onAfterRender(B,X,ct,at,rt,Xt)}function _n(R){let X=0;for(const ct of R)ct.texture!==null&&X++;return X}function wa(R,X,ct){X.isScene!==!0&&(X=ye);const at=he.get(R),rt=N.state.lights,Xt=N.state.shadowsArray,ne=rt.state.version,Yt=gt.getParameters(R,rt.state,Xt,X,ct,N.state.lightProbeGridArray),Ht=gt.getProgramCacheKey(Yt);let ue=at.programs;at.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,at.fog=X.fog;const me=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;at.envMap=P.get(R.envMap||at.environment,me),at.envMapRotation=at.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,ue===void 0&&(R.addEventListener("dispose",Ee),ue=new Map,at.programs=ue,at.programVariants=new Map);let De=ue.get(Ht);if(De!==void 0){if(at.currentProgram===De&&at.lightsStateVersion===ne)return Ca(R,Yt),De}else Yt.uniforms=gt.getUniforms(R),Q!==null&&R.isNodeMaterial&&Q.build(R,ct,Yt),R.onBeforeCompile(Yt,B),De=gt.acquireProgram(Yt,Ht),ue.set(Ht,De),at.uniforms=Yt.uniforms;const I=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(I.clippingPlanes=mt.uniform),Ca(R,Yt),at.needsLights=En(R),at.lightsStateVersion=ne,at.needsLights&&(I.ambientLightColor.value=rt.state.ambient,I.sunLights.value=rt.state.sun,I.sunLightShadows.value=rt.state.sunShadow,I.directionalLights.value=rt.state.directional,I.directionalLightShadows.value=rt.state.directionalShadow,I.spotLights.value=rt.state.spot,I.spotLightShadows.value=rt.state.spotShadow,I.rectAreaLights.value=rt.state.rectArea,I.ltc_1.value=rt.state.rectAreaLTC1,I.ltc_2.value=rt.state.rectAreaLTC2,I.pointLights.value=rt.state.point,I.pointLightShadows.value=rt.state.pointShadow,I.hemisphereLights.value=rt.state.hemi,I.sunShadowMatrix.value=rt.state.sunShadowMatrix,I.sunShadowCascade.value=rt.state.sunShadowCascade,I.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,I.spotLightMatrix.value=rt.state.spotLightMatrix,I.spotLightMap.value=rt.state.spotLightMap,I.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=_n(N.state.lightProbeGridArray),at.currentProgram=De,at.uniformsList=null,De}function ls(R,X,ct,at,rt){const Xt=he.get(R),ne=Xt.currentProgram.id+","+at+","+rt;let Yt=Xt.programVariants.get(ne);return Yt===void 0?(Yt=wa(R,X,ct),Xt.programVariants.set(ne,Yt)):(Xt.currentProgram=Yt,Xt.uniformsList=null,Xt.outputColorSpace=at,Xt.toneMapping=rt),Yt}function Ra(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=If.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Ca(R,X){const ct=he.get(R);ct.outputColorSpace=X.outputColorSpace,ct.batching=X.batching,ct.batchingColor=X.batchingColor,ct.instancing=X.instancing,ct.instancingColor=X.instancingColor,ct.instancingMorph=X.instancingMorph,ct.skinning=X.skinning,ct.morphTargets=X.morphTargets,ct.morphNormals=X.morphNormals,ct.morphColors=X.morphColors,ct.morphTargetsCount=X.morphTargetsCount,ct.numClippingPlanes=X.numClippingPlanes,ct.numIntersection=X.numClipIntersection,ct.vertexAlphas=X.vertexAlphas,ct.vertexTangents=X.vertexTangents,ct.toneMapping=X.toneMapping}function ki(R,X,ct,at,rt){X.isScene!==!0&&(X=ye),xe.resetTextureUnits();const Xt=X.fog,ne=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?X.environment:null,Yt=lt===null?B.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ye.workingColorSpace,Ht=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ue=P.get(at.envMap||ne,Ht),me=at.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,De=!!ct.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),I=!!ct.morphAttributes.position,St=!!ct.morphAttributes.normal,It=!!ct.morphAttributes.color;let Lt=_r;at.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Lt=B.toneMapping);const Nt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,le=Nt!==void 0?Nt.length:0,bt=he.get(at),ze=N.state.lights;if(Dt===!0&&(Zt===!0||R!==ht)){const Ke=R===ht&&at.id===ot;mt.setState(at,R,Ke)}let Se=!1,xn=!1;at.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==ze.state.version||rt.isBatchedMesh&&bt.batching===!1||!rt.isBatchedMesh&&bt.batching===!0||rt.isBatchedMesh&&bt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&bt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&bt.instancing===!1||!rt.isInstancedMesh&&bt.instancing===!0||rt.isSkinnedMesh&&bt.skinning===!1||!rt.isSkinnedMesh&&bt.skinning===!0||rt.isInstancedMesh&&bt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&bt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&bt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&bt.instancingMorph===!1&&rt.morphTexture!==null||bt.envMap!==ue||at.fog===!0&&bt.fog!==Xt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==mt.numPlanes||bt.numIntersection!==mt.numIntersection)||bt.vertexAlphas!==me||bt.vertexTangents!==De||bt.morphTargets!==I||bt.morphNormals!==St||bt.morphColors!==It||bt.morphTargetsCount!==le||bt.numLightProbeGrids!==_n(N.state.lightProbeGridArray)?Se=!0:(bt.outputColorSpace!==Yt||bt.toneMapping!==Lt)&&(xn=!0):(Se=!0,bt.__version=at.version);let ee=bt.currentProgram;(Se===!0||xn===!0)&&(ee=xn===!0?ls(at,X,rt,Yt,Lt):wa(at,X,rt),Q&&at.isNodeMaterial&&Q.onUpdateProgram(at,ee,bt));let Te=!1,Sn=!1,Tn=!1;const ge=ee.getUniforms(),Le=bt.uniforms;if(Vt.useProgram(ee.program)&&(Te=!0,Sn=!0,Tn=!0),at.id!==ot&&(ot=at.id,Sn=!0),Te||ht!==R){Vt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ge.setValue(q,"projectionMatrix",R.projectionMatrix),ge.setValue(q,"viewMatrix",R.matrixWorldInverse);const $e=ge.map.cameraPosition;$e!==void 0&&$e.setValue(q,de.setFromMatrixPosition(R.matrixWorld)),je.logarithmicDepthBuffer&&ge.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ge.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),ht!==R&&(ht=R,Sn=!0,Tn=!0)}if(bt.needsLights&&(ze.state.sunShadowMap.length>0&&ge.setValue(q,"sunShadowMap",ze.state.sunShadowMap,xe),ze.state.directionalShadowMap.length>0&&ge.setValue(q,"directionalShadowMap",ze.state.directionalShadowMap,xe),ze.state.spotShadowMap.length>0&&ge.setValue(q,"spotShadowMap",ze.state.spotShadowMap,xe),ze.state.pointShadowMap.length>0&&ge.setValue(q,"pointShadowMap",ze.state.pointShadowMap,xe)),rt.isSkinnedMesh){ge.setOptional(q,rt,"bindMatrix"),ge.setOptional(q,rt,"bindMatrixInverse");const Ke=rt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ge.setValue(q,"boneTexture",Ke.boneTexture,xe))}rt.isBatchedMesh&&(ge.setOptional(q,rt,"batchingTexture"),ge.setValue(q,"batchingTexture",rt._matricesTexture,xe),ge.setOptional(q,rt,"batchingIdTexture"),ge.setValue(q,"batchingIdTexture",rt._indirectTexture,xe),ge.setOptional(q,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ge.setValue(q,"batchingColorTexture",rt._colorsTexture,xe));const Xn=ct.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&H.update(rt,ct,ee),(Sn||bt.receiveShadow!==rt.receiveShadow)&&(bt.receiveShadow=rt.receiveShadow,ge.setValue(q,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&X.environment!==null&&(Le.envMapIntensity.value=X.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=$C()),Sn){if(ge.setValue(q,"toneMappingExposure",B.toneMappingExposure),bt.needsLights&&bi(Le,Tn),Xt&&at.fog===!0&&qt.refreshFogUniforms(Le,Xt),qt.refreshMaterialUniforms(Le,at,Et,At,N.state.transmissionRenderTarget[R.id]),bt.needsLights&&bt.numLightProbeGrids>0){const Ke=C;let $e=0;for(const Ln of N.state.lightProbeGridArray)Ln.texture!==null&&(Ke.textures[$e]=Ln.texture,Ke.min[$e]=Ln.boundingBox.min,Ke.max[$e]=Ln.boundingBox.max,Ke.resolution[$e]=Ln.resolution,Ke.intensity[$e]=Ln.intensity,$e++);for(const Ln in Ke)Ke[Ln].length=$e;Le.probesSH.value=Ke.textures,Le.probesMin.value=Ke.min,Le.probesMax.value=Ke.max,Le.probesResolution.value=Ke.resolution,Le.probesIntensity.value=Ke.intensity}If.upload(q,Ra(bt),Le,xe)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(If.upload(q,Ra(bt),Le,xe),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ge.setValue(q,"center",rt.center),ge.setValue(q,"modelViewMatrix",rt.modelViewMatrix),ge.setValue(q,"normalMatrix",rt.normalMatrix),ge.setValue(q,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){const Ke=at.uniformsGroups;for(let $e=0,Ln=Ke.length;$e<Ln;$e++){const oa=Ke[$e];Kt.update(oa,ee),Kt.bind(oa,ee)}}return ee}function bi(R,X){R.ambientLightColor.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function En(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(R,X,ct){const at=he.get(R);at.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),he.get(R.texture).__webglTexture=X,he.get(R.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ct,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){const ct=he.get(R);ct.__webglFramebuffer=X,ct.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,ct=0){lt=R,K=X,W=ct;let at=null,rt=!1,Xt=!1;if(R){const Yt=he.get(R);if(Yt.__useDefaultFramebuffer!==void 0){Vt.bindFramebuffer(q.FRAMEBUFFER,Yt.__webglFramebuffer),Ut.copy(R.viewport),kt.copy(R.scissor),_e=R.scissorTest,Vt.viewport(Ut),Vt.scissor(kt),Vt.setScissorTest(_e),ot=-1;return}else if(Yt.__webglFramebuffer===void 0)xe.setupRenderTarget(R);else if(Yt.__hasExternalTextures)xe.rebindTextures(R,he.get(R.texture).__webglTexture,he.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const me=R.depthTexture;if(Yt.__boundDepthTexture!==me){if(me!==null&&he.has(me)&&(R.width!==me.image.width||R.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(R)}}const Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Xt=!0);const ue=he.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ue[X])?at=ue[X][ct]:at=ue[X],rt=!0):R.samples>0&&xe.useMultisampledRTT(R)===!1?at=he.get(R).__webglMultisampledFramebuffer:Array.isArray(ue)?at=ue[ct]:at=ue,Ut.copy(R.viewport),kt.copy(R.scissor),_e=R.scissorTest}else Ut.copy(Tt).multiplyScalar(Et).round(),kt.copy(Gt).multiplyScalar(Et).round(),_e=Ae;if(ct!==0&&(at=k),Vt.bindFramebuffer(q.FRAMEBUFFER,at)&&Vt.drawBuffers(R,at),Vt.viewport(Ut),Vt.scissor(kt),Vt.setScissorTest(_e),rt){const Yt=he.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Yt.__webglTexture,ct)}else if(Xt){const Yt=X;for(let Ht=0;Ht<R.textures.length;Ht++){const ue=he.get(R.textures[Ht]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ht,ue.__webglTexture,ct,Yt)}}else if(R!==null&&ct!==0){const Yt=he.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Yt.__webglTexture,ct)}ot=-1};function In(R){const X=he.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=je.textureFormatReadable(R.format),X.__typeReadable=je.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,ct,at,rt,Xt,ne,Yt=0){if(!(R&&R.isWebGLRenderTarget)){en("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=he.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ne!==void 0&&(Ht=Ht[ne]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){const ue=Vt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,Ht);try{const me=R.textures[Yt],De=me.format,I=me.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Yt);const St=In(me);if(St.__formatReadable===!1){en("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){en("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-at&&ct>=0&&ct<=R.height-rt&&q.readPixels(X,ct,at,rt,zt.convert(De),zt.convert(I),Xt)}finally{Vt.bindFramebuffer(q.READ_FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(R,X,ct,at,rt,Xt,ne,Yt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=he.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ne!==void 0&&(Ht=Ht[ne]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(X>=0&&X<=R.width-at&&ct>=0&&ct<=R.height-rt){const ue=Vt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,Ht);const me=R.textures[Yt],De=me.format,I=me.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Yt);const St=In(me);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const It=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,It),q.bufferData(q.PIXEL_PACK_BUFFER,Xt.byteLength,q.STREAM_READ),q.readPixels(X,ct,at,rt,zt.convert(De),zt.convert(I),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Vt.bindFramebuffer(q.READ_FRAMEBUFFER,ue);const Lt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await TT(q,Lt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,It),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Xt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(It),q.deleteSync(Lt),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,ct=0){const at=Math.pow(2,-ct),rt=Math.floor(R.image.width*at),Xt=Math.floor(R.image.height*at),ne=X!==null?X.x:0,Yt=X!==null?X.y:0;xe.setTexture2D(R,0),Vt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ct,0,0,ne,Yt,rt,Xt),Vt.unbindTexture()},this.copyTextureToTexture=function(R,X,ct=null,at=null,rt=0,Xt=0){let ne,Yt,Ht,ue,me,De,I,St,It;const Lt=R.isCompressedTexture?R.mipmaps[Xt]:R.image;if(ct!==null)ne=ct.max.x-ct.min.x,Yt=ct.max.y-ct.min.y,Ht=ct.isBox3?ct.max.z-ct.min.z:1,ue=ct.min.x,me=ct.min.y,De=ct.isBox3?ct.min.z:0;else{const ge=Math.pow(2,-rt);ne=Math.floor(R.width*ge),Yt=Math.floor(R.height*ge),R.isDataArrayTexture?Ht=Lt.depth:R.isData3DTexture?Ht=Math.floor(Lt.depth*ge):Ht=1,ue=0,me=0,De=0}at!==null?(I=at.x,St=at.y,It=at.z):(I=0,St=0,It=0);const Nt=zt.convert(X.format),le=zt.convert(X.type);let bt;X.isData3DTexture?(xe.setTexture3D(X,0),bt=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(xe.setTexture2DArray(X,0),bt=q.TEXTURE_2D_ARRAY):(xe.setTexture2D(X,0),bt=q.TEXTURE_2D),Vt.activeTexture(q.TEXTURE0),Vt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),Vt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Vt.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const ze=Vt.getParameter(q.UNPACK_ROW_LENGTH),Se=Vt.getParameter(q.UNPACK_IMAGE_HEIGHT),xn=Vt.getParameter(q.UNPACK_SKIP_PIXELS),ee=Vt.getParameter(q.UNPACK_SKIP_ROWS),Te=Vt.getParameter(q.UNPACK_SKIP_IMAGES);Vt.pixelStorei(q.UNPACK_ROW_LENGTH,Lt.width),Vt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Lt.height),Vt.pixelStorei(q.UNPACK_SKIP_PIXELS,ue),Vt.pixelStorei(q.UNPACK_SKIP_ROWS,me),Vt.pixelStorei(q.UNPACK_SKIP_IMAGES,De);const Sn=R.isDataArrayTexture||R.isData3DTexture,Tn=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){const ge=he.get(R),Le=he.get(X),Xn=he.get(ge.__renderTarget),Ke=he.get(Le.__renderTarget);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let $e=0;$e<Ht;$e++)Sn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,he.get(R).__webglTexture,rt,De+$e),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,he.get(X).__webglTexture,Xt,It+$e)),q.blitFramebuffer(ue,me,ue+ne,me+Yt,I,St,I+ne,St+Yt,q.DEPTH_BUFFER_BIT,q.NEAREST);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||he.has(R)){const ge=he.get(R),Le=he.get(X);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,J),Vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,it);for(let Xn=0;Xn<Ht;Xn++)Sn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ge.__webglTexture,rt,De+Xn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ge.__webglTexture,rt),Tn?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Le.__webglTexture,Xt,It+Xn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,Xt),rt!==0?q.blitFramebuffer(ue,me,ue+ne,me+Yt,I,St,I+ne,St+Yt,q.COLOR_BUFFER_BIT,q.NEAREST):Tn?q.copyTexSubImage3D(bt,Xt,I,St,It+Xn,ue,me,ne,Yt):q.copyTexSubImage2D(bt,Xt,I,St,ue,me,ne,Yt);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Tn?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(bt,Xt,I,St,It,ne,Yt,Ht,Nt,le,Lt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(bt,Xt,I,St,It,Lt.width,Lt.height,Ht,Nt,Lt.data):q.texSubImage3D(bt,Xt,I,St,It,ne,Yt,Ht,Nt,le,Lt):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Xt,I,St,ne,Yt,Nt,le,Lt.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Xt,I,St,Lt.width,Lt.height,Nt,Lt.data):q.texSubImage2D(q.TEXTURE_2D,Xt,I,St,ne,Yt,Nt,le,Lt);Vt.pixelStorei(q.UNPACK_ROW_LENGTH,ze),Vt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Se),Vt.pixelStorei(q.UNPACK_SKIP_PIXELS,xn),Vt.pixelStorei(q.UNPACK_SKIP_ROWS,ee),Vt.pixelStorei(q.UNPACK_SKIP_IMAGES,Te),Xt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(bt),Vt.unbindTexture()},this.initRenderTarget=function(R){he.get(R).__webglFramebuffer===void 0&&xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?xe.setTextureCube(R,0):R.isData3DTexture?xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?xe.setTexture2DArray(R,0):xe.setTexture2D(R,0),Vt.unbindTexture()},this.resetState=function(){K=0,W=0,lt=null,Vt.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ye._getUnpackColorSpace()}}const Bf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Au{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const eD=new lM(-1,1,1,-1,0,1);class nD extends bn{constructor(){super(),this.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nn([0,2,0,0,2,0],2))}}const iD=new nD;class yM{constructor(t){this._mesh=new Un(iD,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,eD)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class MM extends Au{constructor(t,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,t instanceof Ci?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$f.clone(t.uniforms),this.material=new Ci({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new yM(this.material)}render(t,i,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jS extends Au{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,r){const l=t.getContext(),u=t.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),u.buffers.stencil.setClear(d),u.buffers.stencil.setLocked(!0),t.setRenderTarget(r),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class aD extends Au{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class rD{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){const r=t.getSize(new Bt);this._width=r.width,this._height=r.height,i=new Mi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Si}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new MM(Bf),this.copyPass.material.blending=Fs,this.timer=new e3}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const i=this.renderer.getRenderTarget();let r=!1;for(let l=0,u=this.passes.length;l<u;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,t,r),h.needsSwap){if(r){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}jS!==void 0&&(h instanceof jS?r=!0:h instanceof aD&&(r=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){const i=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;const r=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(r,l),this.renderTarget2.setSize(r,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(r,l)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class sD extends Au{constructor(t,i,r=null,l=null,u=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=r,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(t,i,r){const l=t.autoClear;t.autoClear=!1;let u,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(u=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),t.autoClear=l}}const oD={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class sl extends Au{constructor(t,i=1,r,l){super(),this.strength=i,this.radius=r,this.threshold=l,this.resolution=t!==void 0?new Bt(t.x,t.y):new Bt(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new Mi(u,h,{type:Si,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const v=new Mi(u,h,{type:Si,depthBuffer:!1});v.texture.name="UnrealBloomPass.h"+g,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const _=new Mi(u,h,{type:Si,depthBuffer:!1});_.texture.name="UnrealBloomPass.v"+g,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),u=Math.round(u/2),h=Math.round(h/2)}const d=oD;this.highPassUniforms=$f.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ci({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];u=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Bt(1/u,1/h),u=Math.round(u/2),h=Math.round(h/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$f.clone(Bf.uniforms),this.blendMaterial=new Ci({uniforms:this.copyUniforms,vertexShader:Bf.vertexShader,fragmentShader:Bf.fragmentShader,premultipliedAlpha:!0,blending:Ff,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new Xy,this._fsQuad=new yM(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),l=Math.round(i/2);this.renderTargetBright.setSize(r,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(r,l),this.renderTargetsVertical[u].setSize(r,l),this.separableBlurMaterials[u].uniforms.invSize.value=new Bt(1/r,1/l),r=Math.round(r/2),l=Math.round(l/2)}render(t,i,r,l,u){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const h=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),u&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=sl.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=sl.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this._fsQuad.render(t),d=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=h}_getSeparableBlurMaterial(t){const i=[],r=t/3;for(let h=0;h<t;h++)i.push(.39894*Math.exp(-.5*h*h/(r*r))/r);const l=[],u=[];for(let h=1;h<t;h+=2){const d=i[h],p=h+1<t?i[h+1]:0,m=d+p;l.push((h*d+(h+1)*p)/m),u.push(m)}return new Ci({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new Bt(.5,.5)},direction:{value:new Bt(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:u}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ci({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}sl.BlurDirectionX=new Bt(1,0);sl.BlurDirectionY=new Bt(0,1);function tl(s,t=!1){const i=s[0].index!==null,r=new Set(Object.keys(s[0].attributes)),l=new Set(Object.keys(s[0].morphAttributes)),u={},h={},d=s[0].morphTargetsRelative,p=new bn;p.morphTargetsRelative=d;let m=0;for(let g=0;g<s.length;++g){const v=s[g];let _=0,S=0;if(i!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const M in v.attributes){if(!r.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;u[M]===void 0&&(u[M]=[]),u[M].push(v.attributes[M]),_++}if(_!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(d!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const M in v.morphAttributes){if(!l.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;if(v.morphAttributes[M].length!==s[0].morphAttributes[M].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have the same number of morph targets for the "'+M+'" morph attribute.'),null;h[M]===void 0&&(h[M]=[]),h[M].push(v.morphAttributes[M]),S++}if(S!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of morph attributes."),null;if(t){let M;if(i)M=v.index.count;else if(v.attributes.position!==void 0)M=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;p.addGroup(m,M,g),m+=M}}if(i){let g=0;const v=[];for(let _=0;_<s.length;++_){const S=s[_].index;for(let M=0;M<S.count;++M)v.push(S.getX(M)+g);g+=s[_].attributes.position.count}p.setIndex(v)}for(const g in u){const v=$S(u[g]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;p.setAttribute(g,v)}for(const g in h){const v=h[g][0].length;if(v!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[g]=[];for(let _=0;_<v;++_){const S=[];for(let A=0;A<h[g].length;++A)S.push(h[g][A][_]);const M=$S(S);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;p.morphAttributes[g].push(M)}}}return p}function $S(s){let t,i,r,l=-1,u=0;for(let m=0;m<s.length;++m){const g=s[m];if(t===void 0&&(t=g.array.constructor),t!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=g.itemSize),i!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=g.normalized),r!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const v=g.isInterleavedBufferAttribute?Hi:g.gpuType;if(l===-1&&(l=v),l!==v)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;u+=g.count*i}const h=new t(u),d=new jn(h,i,r);let p=0;for(let m=0;m<s.length;++m){const g=s[m];if(g.isInterleavedBufferAttribute){const v=p/i;for(let _=0,S=g.count;_<S;_++)for(let M=0;M<i;M++){const A=g.getComponent(_,M);d.setComponent(_+v,M,A)}}else h.set(g.array,p);p+=g.count*i}return l!==void 0&&(d.gpuType=l),d}const lD=new Float64Array(1);new Int32Array(lD.buffer);function uD(){let s,t,i,r,l=!1;const u=d=>{const p=s.createBuffer(1,s.sampleRate*d,s.sampleRate),m=p.getChannelData(0);for(let v=0;v<m.length;v++)m[v]=Math.random()*2-1;const g=s.createBufferSource();return g.buffer=p,g};function h(d,p,m,g,v=0){if(!s)return;const _=s.currentTime+v,S=s.createGain();let M;if(d==="noise"){const A=s.createBiquadFilter();A.type="bandpass",A.frequency.value=p,M=u(m),M.connect(A).connect(S)}else M=s.createOscillator(),M.type=d,M.frequency.value=p,M.connect(S);S.gain.setValueAtTime(g,_),S.gain.exponentialRampToValueAtTime(1e-4,_+m),S.connect(t),M.start(_),M.stop(_+m)}return{start(){if(s)return void s.resume();s=new AudioContext,t=s.createGain(),t.gain.value=l?0:.6,t.connect(s.destination);const d=u(3);d.loop=!0,r=s.createBiquadFilter(),r.type="bandpass",r.Q.value=.6,i=s.createGain(),i.gain.value=0,d.connect(r).connect(i).connect(t),d.start()},wind(d){s&&(r.frequency.setTargetAtTime(250+d*7,s.currentTime,.2),i.gain.setTargetAtTime(.04+d/155*.3,s.currentTime,.2))},bell(d){const p=660*2**(Math.min(d-1,9)*2/12);h("sine",p,1.4,.3),h("sine",p*2.76,.7,.12),h("triangle",p*1.5,1,.1,.09)},miss:()=>h("sine",150,.3,.2),drop:()=>h("noise",1800,.18,.15),crash(){h("noise",180,1.1,.9),h("sawtooth",60,.7,.4)},boom(){h("noise",90,1.6,1),h("sine",48,1.2,.8),h("noise",2400,.25,.3)},splash:()=>h("noise",700,.45,.07),firework(d){h("noise",700,.9,.3,d),h("sine",90,.5,.3,d)},mute(){return l=!l,t&&(t.gain.value=l?0:.6),l},dispose:()=>s?.close()}}const ty=`
uniform vec3 uMoon;
uniform float uTime;
uniform sampler2D uNoise;
uniform float uDawn; // 0 deep night .. 1 sunrise
#define MOONLIGHT mix(vec3(0.56, 0.70, 1.0), vec3(1.0, 0.72, 0.6), uDawn)
const vec3 WARM = vec3(1.0, 0.52, 0.18);

float hash1(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

// Where the sun comes up: off to one side of the moon, just clearing the horizon at the end.
vec3 sunDir() {
  vec2 a = normalize(uMoon.xz);
  return normalize(vec3(a.x * 0.62 - a.y * 0.78, -0.06 + 0.14 * uDawn, a.x * 0.78 + a.y * 0.62));
}

// The sky without stars: also the colour of haze and of reflections on ice.
vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 color = mix(vec3(0.075, 0.14, 0.26), vec3(0.025, 0.055, 0.15), smoothstep(0.0, 0.28, h));
  color = mix(color, vec3(0.008, 0.016, 0.06), smoothstep(0.18, 0.85, h));
  color += vec3(0.20, 0.09, 0.15) * pow(1.0 - h, 12.0) * 0.3;
  float m = max(dot(d, uMoon), 0.0);
  color += vec3(0.20, 0.28, 0.44) * (pow(m, 6.0) * 0.2 + pow(m, 48.0) * 0.35);
  vec3 dawn = mix(vec3(0.5, 0.3, 0.2), vec3(0.15, 0.2, 0.33), smoothstep(0.0, 0.3, h));
  dawn = mix(dawn, vec3(0.05, 0.09, 0.2), smoothstep(0.2, 0.9, h));
  float s = max(dot(d, sunDir()), 0.0);
  dawn += vec3(0.9, 0.42, 0.16) * (pow(s, 4.0) * 0.45 + pow(s, 30.0) * 0.7);
  return mix(color, dawn, uDawn);
}

vec3 ambient(vec3 n) { return mix(vec3(0.012, 0.02, 0.05), vec3(0.035, 0.065, 0.15), n.y * 0.5 + 0.5) * (1.0 + 2.5 * uDawn) + vec3(0.05, 0.028, 0.03) * uDawn; }

// Haze that pools in valleys (analytic integral of fog thinning with height) plus a thin uniform veil.
float fogAmount(vec3 world) {
  vec3 ray = world - cameraPosition;
  float dist = length(ray);
  float k = ray.y / dist * 0.0045;
  float along = abs(k) < 0.00001 ? dist : (1.0 - exp(-k * dist)) / k;
  return 1.0 - exp(-0.0011 * exp(-cameraPosition.y * 0.0045) * along - 0.00042 * dist);
}

vec3 applyFog(vec3 color, vec3 world) {
  vec3 dir = normalize(world - cameraPosition);
  vec3 haze = skyBase(normalize(vec3(dir.x, 0.05 + max(dir.y, 0.0) * 0.25, dir.z)));
  return mix(color, haze, fogAmount(world));
}
`,ui=(s,t,i,r={})=>{const{uniforms:l,...u}=r;return new Ci({uniforms:{...s,...l},vertexShader:ty+t,fragmentShader:ty+i,...u})},Ta={transparent:!0,depthWrite:!1,blending:Ff},cD=s=>ui(s,`
  varying vec3 vDir;
  void main() { vDir = position; gl_Position = (projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0)).xyww; }`,`
  varying vec3 vDir;

  vec3 stars(vec3 d) {
    vec3 p = d * 170.0, cell = floor(p);
    float seed = hash1(cell);
    vec3 at = fract(p) - 0.5 - (vec3(hash1(cell + 1.3), hash1(cell + 2.7), hash1(cell + 4.1)) - 0.5) * 0.6;
    float twinkle = 0.65 + 0.35 * sin(uTime * (1.5 + seed * 4.0) + seed * 90.0);
    vec3 tint = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.85, 0.7), hash1(cell + 7.0));
    return tint * step(0.972, seed) * smoothstep(0.13, 0.0, length(at)) * twinkle * (0.6 + 6.0 * pow(hash1(cell + 9.0), 6.0));
  }

  // Shooting stars: two slots, each now and then draws a short streak across the dome.
  vec3 meteors(vec3 d) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 2; i++) {
      float t = uTime / (3.7 + float(i) * 2.9) + float(i) * 0.37, phase = fract(t) * 3.5;
      if (phase > 1.0) continue;
      vec3 seed = vec3(floor(t), float(i) * 7.0, 3.0);
      float turn = hash1(seed) * 6.2832, rise = 0.3 + hash1(seed + 1.0) * 0.6;
      vec3 from = vec3(cos(turn) * cos(rise), sin(rise), sin(turn) * cos(rise));
      vec3 along = vec3(hash1(seed + 2.0) - 0.5, -0.7, hash1(seed + 3.0) - 0.5);
      along = normalize(along - from * dot(along, from));
      float s = dot(d - from, along), head = phase * 0.4;
      float streak = smoothstep(head - 0.14, head, s) * step(s, head) * smoothstep(0.0028, 0.0, length(d - from - along * s));
      sum += vec3(0.85, 0.95, 1.3) * streak * (1.0 - phase) * 5.0 * step(0.0, dot(d, from));
    }
    return sum;
  }

  // Curtains of light: thin folds of noise seen through a stack of heights.
  vec3 aurora(vec3 d) {
    if (d.y < 0.03) return vec3(0.0);
    vec3 sum = vec3(0.0);
    float jitter = hash1(d * 517.0); // hides the steps between layers
    for (int i = 0; i < 16; i++) {
      float f = (float(i) + jitter) / 16.0;
      vec2 p = d.xz * ((0.9 + f * 1.1) / (d.y + 0.16));
      float broad = texture2D(uNoise, p * 0.031 + vec2(uTime * 0.0016, 0.0)).r;
      float fold = texture2D(uNoise, vec2(p.x * 0.085 + broad * 0.7, p.y * 0.011) + uTime * 0.0024).g;
      float curtain = pow(1.0 - abs(fold * 2.0 - 1.0), 6.0) * smoothstep(0.42, 0.72, broad);
      sum += mix(vec3(0.08, 1.0, 0.48), vec3(0.50, 0.22, 1.0), f * f) * curtain * (1.0 - f * 0.55);
    }
    return sum / 16.0 * smoothstep(0.03, 0.28, d.y) * 1.5;
  }

  void main() {
    vec3 d = normalize(vDir);
    vec3 color = skyBase(d);
    float m = dot(d, uMoon), angle = acos(clamp(m, -1.0, 1.0));
    float clear = smoothstep(0.02, 0.3, d.y);
    color += (stars(d) + stars(d.zxy * 2.3) * 0.35 + meteors(d)) * clear * (1.0 - uDawn);
    color += vec3(0.05, 0.06, 0.11) * exp(-pow(dot(d, normalize(vec3(0.5, 0.35, -0.8))) * 5.0, 2.0)) * texture2D(uNoise, d.xz * 0.9).r * clear;
    color += aurora(d) * (1.0 - 0.8 * pow(max(m, 0.0), 3.0)) * (1.0 - uDawn);
    // The moon: a bright disc with faint maria, and two halos.
    vec3 side = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
    vec2 face = vec2(dot(d, side), dot(d, cross(side, uMoon))) / 0.04;
    float maria = texture2D(uNoise, face * 0.11 + 0.37).r;
    vec3 disc = vec3(2.3, 2.2, 1.95) * (0.72 + 0.4 * maria) * (1.0 - 0.3 * dot(face, face));
    color = mix(color, disc, smoothstep(0.04, 0.037, angle) * step(0.0, m));
    color += vec3(0.5, 0.62, 0.9) * (exp(-angle * 22.0) * 0.55 + exp(-angle * 5.0) * 0.1);
    color += vec3(3.0, 1.5, 0.6) * smoothstep(0.035, 0.025, acos(clamp(dot(d, sunDir()), -1.0, 1.0))) * uDawn * uDawn;
    // Below the horizon the dome is just haze.
    color = mix(color, skyBase(vec3(d.x, 0.0, d.z)) * 0.8, smoothstep(0.0, -0.06, d.y));
    gl_FragColor = vec4(color, 1.0);
  }`,{side:xi,depthTest:!1,depthWrite:!1}),fD=s=>ui(s,`
  attribute vec4 aLight; // town light, moonlight, river, thaw
  varying vec3 vWorld, vNormal;
  varying vec4 vLight;
  void main() { vWorld = position; vNormal = normal; vLight = aLight; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,`
  varying vec3 vWorld, vNormal;
  varying vec4 vLight;
  float bump(vec2 p) { return texture2D(uNoise, p * 0.006).g * 0.8 + texture2D(uNoise, p * 0.02).b * 0.2; }

  void main() {
    vec3 macro = normalize(vNormal);
    vec3 toEye = cameraPosition - vWorld;
    float dist = length(toEye);
    vec3 v = toEye / dist;
    float near = 1.0 - smoothstep(500.0, 1800.0, dist);
    float h0 = bump(vWorld.xz);
    vec2 grad = vec2(bump(vWorld.xz + vec2(1.0, 0.0)), bump(vWorld.xz + vec2(0.0, 1.0))) - h0;
    vec3 n = normalize(macro - vec3(grad.x, 0.0, grad.y) * 1.3 * near * near);

    // Snow lies on gentle ground; steep faces are bare, banded rock.
    float rock = smoothstep(0.24, 0.36, 1.0 - macro.y + (h0 - 0.5) * 0.18);
    float strata = texture2D(uNoise, vec2(texture2D(uNoise, vWorld.xz * 0.0017).r * 0.3, vWorld.y * 0.012)).g;
    vec3 albedo = mix(vec3(0.78, 0.86, 1.0) * (0.88 + 0.12 * h0), mix(vec3(0.045, 0.05, 0.075), vec3(0.15, 0.14, 0.17), strata), rock);

    // Sheltered lowlands are thawed: dark heath and frosted grass instead of snow.
    float bare = smoothstep(0.3, 0.6, vLight.w + (h0 - 0.5) * 0.6) * (1.0 - rock);
    albedo = mix(albedo, mix(vec3(0.09, 0.14, 0.07), vec3(0.5, 0.36, 0.16), texture2D(uNoise, vWorld.xz * 0.003).a), bare * 0.92);

    float shade = vLight.y, ndl = max(dot(n, uMoon), 0.0);
    vec3 light = MOONLIGHT * 0.75 * ndl * shade + ambient(n) * (0.75 + 0.25 * shade);
    light += vec3(0.01, 0.025, 0.065) * (1.0 - rock) * (1.0 - ndl * shade); // snow glows blue in shadow
    light += WARM * (vLight.x * vLight.x * 0.85 + vLight.x * 0.15);
    light += vec3(1.0, 0.45, 0.25) * max(dot(n, sunDir()), 0.0) * uDawn * 0.7; // first sun on the slopes that face it        // window light pooling
    vec3 color = albedo * light;

    // Moon glitter on fresh snow, and a rim on crests seen against the light.
    float spec = pow(max(dot(reflect(-uMoon, n), v), 0.0), 24.0);
    float glint = smoothstep(0.80, 0.86, texture2D(uNoise, vWorld.xz * 0.37 + v.xz * 0.6).b);
    color += MOONLIGHT * (spec * 0.45 + glint * spec * 6.0) * shade * (1.0 - rock) * near;
    color += MOONLIGHT * pow(1.0 - max(dot(macro, v), 0.0), 4.0) * 0.2 * shade;

    // Frozen lakes mirror the sky and the moon between drifts of snow.
    float ice = 1.0 - smoothstep(0.15, 1.2, vWorld.y);
    if (ice > 0.0) {
      vec2 ripple = (texture2D(uNoise, vWorld.xz * 0.012).rg - 0.5) * 0.07;
      vec3 wn = normalize(vec3(ripple.x, 1.0, ripple.y));
      vec3 r = reflect(-v, wn);
      float fresnel = 0.08 + 0.92 * pow(1.0 - max(dot(wn, v), 0.0), 5.0);
      vec3 mirror = vec3(0.01, 0.028, 0.055) + skyBase(r) * fresnel * 1.3 + MOONLIGHT * pow(max(dot(r, uMoon), 0.0), 500.0) * 10.0 * shade;
      // Two layers at different angles and scales, so the noise lattice never shows as a grid.
      vec2 turned = vec2(vWorld.x * 0.8 - vWorld.z * 0.6, vWorld.x * 0.6 + vWorld.z * 0.8);
      float drift = smoothstep(0.45, 0.72, texture2D(uNoise, turned * 0.0031).a * 0.6 + texture2D(uNoise, vWorld.zx * 0.0013 + 0.3).g * 0.5);
      color = mix(color, mix(mirror, color, drift * 0.75), ice);
    }
    // Streams run downhill, dark and glinting; where the ground steepens they break into white water.
    float water = smoothstep(0.35, 0.6, vLight.z);
    color += vec3(0.2, 0.3, 0.45) * smoothstep(0.1, 0.4, vLight.z) * (1.0 - water) * 0.6; // a pale shelf of ice along the bank
    if (water > 0.0) {
      vec2 flow = macro.xz / max(length(macro.xz), 0.05);
      float steep = smoothstep(0.02, 0.14, 1.0 - macro.y);
      // The pattern slides downstream in two overlapping cycles that fade into each other, so it
      // never stretches; still water (no slope) only drifts.
      vec2 still = vWorld.xz * 0.02 + uTime * vec2(0.012, 0.007);
      vec2 run = flow * smoothstep(0.03, 0.12, length(macro.xz)) * (1.0 + steep * 3.6);
      float phase = fract(uTime * 0.25);
      vec2 a = still - run * phase, b = still - run * fract(phase + 0.5) + 0.5;
      // Each cycle reads the tile at three angles and scales, so its repeat never lines up into a grid.
      mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
      vec3 wave = mix(
        vec3(texture2D(uNoise, b * 0.37).g, texture2D(uNoise, turn * b * 2.3).b, texture2D(uNoise, b * turn * 0.83 + 0.37).g),
        vec3(texture2D(uNoise, a * 0.37).g, texture2D(uNoise, turn * a * 2.3).b, texture2D(uNoise, a * turn * 0.83 + 0.37).g),
        1.0 - abs(2.0 * phase - 1.0));
      float churn = wave.x * 0.6 + wave.y * 0.4;
      vec3 wn = normalize(vec3(churn - 0.5, 2.0, wave.z - 0.5));
      vec3 r = reflect(-v, wn);
      float fresnel = 0.06 + 0.94 * pow(1.0 - max(dot(wn, v), 0.0), 5.0);
      vec3 stream = vec3(0.008, 0.03, 0.06) + skyBase(r) * fresnel * 2.0 + MOONLIGHT * (pow(max(dot(r, uMoon), 0.0), 120.0) * 3.0 + pow(churn, 7.0) * 1.6) * shade;
      float foam = smoothstep(0.5, 0.85, churn + steep * 0.4) * (0.15 + 0.6 * steep);
      color = mix(color, mix(stream, vec3(0.75, 0.85, 1.0) * (light + 0.1), foam), water);
    }
    gl_FragColor = vec4(applyFog(color, vWorld), 1.0);
  }`,{side:vi}),Bs={glow:"albedo = vec3(0.0); glow = uColor * 5.0;",sleigh:"warm += 0.55;",tree:`
    float snow = smoothstep(0.30, 0.62, vUv.y + (texture2D(uNoise, vWorld.xz * 0.21).g - 0.5) * 0.7) * (1.0 - 0.8 * vThaw);
    albedo = mix(vec3(0.012, 0.045, 0.045), vec3(0.74, 0.83, 1.0), snow);`,house:`
    float seed = hash1(vec3(vOrigin.xz, 1.0));
    if (vLocalNormal.y > 0.3) {
      albedo = vec3(0.78, 0.85, 1.0);
    } else {
      albedo = mix(vec3(0.16, 0.085, 0.06), vec3(0.26, 0.17, 0.12), seed);
      float along = abs(vLocalNormal.x) > 0.5 ? vLocal.z : vLocal.x;
      float column = floor(along / 2.2 + 0.5);
      vec2 pane = abs(vec2(along - column * 2.2, vLocal.y - 2.3));
      float window = step(pane.x, 0.55) * step(pane.y, 0.8) * step(vLocal.y, 4.3);
      float lit = step(0.28, hash1(vec3(column, seed * 91.0, vLocalNormal.x + vLocalNormal.z * 2.0)));
      albedo = mix(albedo, vec3(0.02), window);
      glow = vec3(3.4, 1.8, 0.5) * window * lit * step(0.05, pane.x) * step(0.05, pane.y) * (0.88 + 0.12 * sin(uTime * 2.0 + seed * 40.0));
      warm += 0.35;
    }`,gift:`
    float ribbon = min(step(abs(vLocal.x), 0.16) + step(abs(vLocal.z), 0.16), 1.0);
    albedo = mix(uColor, vec3(1.0, 0.8, 0.35), ribbon);
    glow = albedo * 0.9;`},hD=(s,t,i="")=>ui(s,`
  varying vec3 vWorld, vNormal, vLocal, vLocalNormal, vOrigin;
  varying vec2 vUv;
  varying float vWarm, vThaw; // town light and thaw of an instance, carried in its instance colour
  void main() {
    mat4 model = modelMatrix;
    vWarm = 0.0; vThaw = 0.0;
    #ifdef USE_INSTANCING
      model = modelMatrix * instanceMatrix;
    #endif
    #ifdef USE_INSTANCING_COLOR
      vWarm = instanceColor.r; vThaw = instanceColor.g;
    #endif
    vec4 world = model * vec4(position, 1.0);
    vWorld = world.xyz; vOrigin = model[3].xyz; vLocal = position; vLocalNormal = normal; vUv = uv;
    vNormal = mat3(model) * normal;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,`
  uniform vec3 uColor;
  varying vec3 vWorld, vNormal, vLocal, vLocalNormal, vOrigin;
  varying vec2 vUv;
  varying float vWarm, vThaw;
  void main() {
    vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 v = normalize(cameraPosition - vWorld);
    vec3 albedo = uColor, glow = vec3(0.0);
    float warm = vWarm;
    ${i}
    vec3 light = MOONLIGHT * 0.7 * max(dot(n, uMoon) * 0.7 + 0.3, 0.0) + ambient(n) + WARM * warm;
    float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0) * (0.25 + 0.75 * max(dot(-v, uMoon), 0.0));
    gl_FragColor = vec4(applyFog(albedo * light + MOONLIGHT * rim * 0.35 + glow, vWorld), 1.0);
  }`,{uniforms:{uColor:{value:new Ne(t)}}}),dD=s=>ui(s,`
  attribute vec4 aPuff;
  varying vec2 vUv;
  varying vec3 vCenter, vMoonView;
  varying float vDepth, vSeed;
  void main() {
    vCenter = aPuff.xyz;
    vec3 toEye = normalize(cameraPosition - vCenter);
    vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toEye)), top = cross(toEye, right);
    vec4 view = viewMatrix * vec4(vCenter + (right * position.x + top * position.y * 0.55) * aPuff.w, 1.0);
    vMoonView = vec3(dot(uMoon, right), dot(uMoon, top), dot(uMoon, toEye));
    vUv = position.xy; vDepth = -view.z; vSeed = fract(dot(vCenter.xz, vec2(0.0131, 0.0173)));
    gl_Position = projectionMatrix * view;
  }`,`
  varying vec2 vUv;
  varying vec3 vCenter, vMoonView;
  varying float vDepth, vSeed;
  void main() {
    float r = length(vUv);
    float broad = texture2D(uNoise, vUv * 0.19 + vSeed + uTime * 0.003).r;
    float fine = texture2D(uNoise, vUv * 0.62 + vSeed * 3.1 - uTime * 0.007).g;
    float body = 1.0 - r + (broad - 0.5) * 0.95 + (fine - 0.5) * 0.4;
    float alpha = smoothstep(0.02, 0.6, body) * smoothstep(1.0, 0.75, r);
    if (alpha < 0.004) discard;
    vec3 n = normalize(vec3(vUv + (vec2(broad, fine) - 0.5) * 1.1, sqrt(max(1.0 - r * r, 0.0)) + 0.35));
    float lit = dot(n, vMoonView) * 0.5 + 0.5;
    vec3 color = mix(vec3(0.02, 0.035, 0.085), vec3(0.17, 0.23, 0.38), lit * lit);
    float toward = max(dot(normalize(vCenter - cameraPosition), uMoon), 0.0);
    color += vec3(0.8, 0.95, 1.3) * pow(toward, 5.0) * (1.0 - smoothstep(0.0, 0.5, body)) * 0.8;
    color += vec3(0.55, 0.24, 0.2) * uDawn * (0.25 + 0.75 * pow(max(dot(normalize(vCenter - cameraPosition), sunDir()), 0.0), 2.0));
    gl_FragColor = vec4(applyFog(color, vCenter), alpha * 0.92 * smoothstep(20.0, 130.0, vDepth));
  }`,{transparent:!0,depthWrite:!1}),pD=s=>ui(s,`
  attribute vec4 aLight;
  uniform float uPixel;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float kind = aLight.w, seed = fract(dot(aLight.xyz, vec3(12.9898, 78.233, 37.719)));
    vec3 tint = kind < 1.5 ? vec3(1.0, 0.56, 0.2) : kind < 2.5 ? vec3(1.0, 0.16, 0.12) : kind < 3.5 ? vec3(0.2, 1.0, 0.4)
      : kind < 4.5 ? vec3(0.3, 0.55, 1.0) : kind < 6.5 ? vec3(1.0, 0.8, 0.4) : vec3(1.0, 0.5, 0.2);
    float size = kind < 0.5 ? 5.0 : kind < 1.5 ? 2.4 : kind < 5.5 ? 0.75 : kind < 6.5 ? 4.5 : 120.0;
    float power = kind < 0.5 ? 0.5 : kind < 1.5 ? 1.5 : kind < 5.5 ? 2.2 * (0.6 + 0.4 * sin(uTime * 3.0 + seed * 60.0)) : kind < 6.5 ? 3.5 : 0.09;
    vec4 view = modelViewMatrix * vec4(aLight.xyz, 1.0);
    float least = kind > 6.5 ? 0.0 : (kind < 1.5 ? 2.6 : 1.3) * uPixel * -view.z;
    view.z += min(size, 8.0);
    view.xy += position.xy * max(size, least);
    vUv = position.xy;
    vColor = tint * power * (1.0 - 0.85 * fogAmount((modelMatrix * vec4(aLight.xyz, 1.0)).xyz));
    if (kind > 6.5) vColor *= smoothstep(150.0, 700.0, -view.z); // the haze is a distant cue only
    gl_Position = projectionMatrix * view;
  }`,`
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float r = length(vUv);
    gl_FragColor = vec4(vColor * (max(exp(-r * r * 5.0) - 0.0067, 0.0) + pow(max(1.0 - r, 0.0), 10.0) * 2.5), 1.0);
  }`,{...Ta,uniforms:{uPixel:s.uPixel}}),mD=s=>ui(s,`
  attribute vec3 aStart, aVelocity, aColor;
  attribute vec3 aLife; // birth time, lifetime, size
  uniform float uPixel;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float age = uTime - aLife.x, t = age / aLife.y;
    if (t < 0.0 || t > 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec3 p = aStart + aVelocity * (1.0 - exp(-age * 1.6)) / 1.6 - vec3(0.0, 2.5, 0.0) * age * age;
    vec4 view = viewMatrix * vec4(p, 1.0);
    view.xy += position.xy * max(aLife.z * (1.0 - t * 0.6), 1.2 * uPixel * -view.z);
    vUv = position.xy;
    vColor = aColor * (1.0 - t) * (0.6 + 0.4 * sin(age * 31.0 + aStart.x * 7.0));
    gl_Position = projectionMatrix * view;
  }`,`
  varying vec2 vUv;
  varying vec3 vColor;
  void main() { float r = length(vUv); gl_FragColor = vec4(vColor * pow(max(1.0 - r, 0.0), 2.5), 1.0); }`,{...Ta,uniforms:{uPixel:s.uPixel}}),ey=(s,t)=>ui(s,`
  attribute vec3 aFlake;
  attribute float aTail;
  uniform float uPixel, uStreak, uSnow; // uSnow: share of the flakes that are falling here
  uniform vec3 uHeading;
  varying vec2 vUv;
  varying float vFade;
  void main() {
    vec3 p = aFlake + vec3(sin(uTime * 0.4 + aFlake.y) * 3.0, -uTime * 7.0, uTime * 2.0);
    p = mod(p - cameraPosition + 110.0, 220.0) - 110.0 + cameraPosition;
    #ifdef STREAKS
      p -= uHeading * aTail * (3.0 + uStreak * 16.0);
      vFade = (1.0 - aTail) * (0.04 + uStreak * 0.26);
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    #else
      if (fract(aFlake.x * 7.31 + aFlake.z * 3.17) > uSnow) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vec4 view = viewMatrix * vec4(p, 1.0);
      view.xy += position.xy * max(0.14, 0.9 * uPixel * -view.z);
      vUv = position.xy; vFade = smoothstep(110.0, 60.0, -view.z) * 0.75;
      gl_Position = projectionMatrix * view;
    #endif
  }`,`
  varying vec2 vUv;
  varying float vFade;
  void main() {
    #ifdef STREAKS
      gl_FragColor = vec4(vec3(0.7, 0.85, 1.2) * vFade, 1.0);
    #else
      gl_FragColor = vec4(vec3(0.8, 0.9, 1.15) * vFade * smoothstep(1.0, 0.2, length(vUv)), 1.0);
    #endif
  }`,{...Ta,defines:t?{STREAKS:1}:{},uniforms:{uPixel:s.uPixel,uStreak:s.uStreak,uSnow:s.uSnow,uHeading:s.uHeading}}),gD=s=>ui(s,`
  attribute vec4 aAt;
  attribute vec2 aLook;
  uniform float uPixel;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    vec4 view = viewMatrix * vec4(aAt.xyz, 1.0);
    view.xy += position.xy * max(aAt.w, uPixel * -view.z);
    vUv = position.xy;
    vec3 tint = aLook.x < 0.5 ? vec3(0.5, 0.7, 1.05) : aLook.x < 1.5 ? vec3(0.13, 0.17, 0.27) : aLook.x < 2.5 ? vec3(0.45, 0.55, 0.8) : vec3(0.5, 0.4, 0.18);
    vColor = tint * aLook.y * 0.6 * (1.0 + uDawn) * (1.0 - 0.7 * fogAmount(aAt.xyz));
    gl_Position = projectionMatrix * view;
  }`,`
  varying vec2 vUv;
  varying vec3 vColor;
  void main() { gl_FragColor = vec4(vColor * pow(max(1.0 - length(vUv), 0.0), 1.5), 1.0); }`,{...Ta,uniforms:{uPixel:s.uPixel}}),vD=s=>ui(s,`
  varying vec2 vAt;
  varying float vFade;
  void main() { vAt = position.xy; vFade = 0.7 * (1.0 - fogAmount(modelMatrix[3].xyz)) * (1.0 - smoothstep(900.0, 1700.0, distance(cameraPosition, modelMatrix[3].xyz))); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,`
  varying vec2 vAt;
  varying float vFade;
  void main() {
    // A swirl of wind: thin broken streaks winding in toward the middle, with no edge.
    float r = length(vAt), turn = atan(vAt.y, vAt.x) / 6.2832;
    float lane = (r + turn * 0.16) * 6.0, row = floor(lane);
    float line = exp(-pow((fract(lane) - 0.5) * 7.0, 2.0));
    float gust = smoothstep(0.5, 0.78, texture2D(uNoise, vec2(turn * 2.0 + uTime * (0.1 + 0.03 * row) + row * 0.37, row * 0.11)).g);
    float fade = smoothstep(0.12, 0.35, r) * smoothstep(1.0, 0.55, r);
    gl_FragColor = vec4(vec3(0.75, 0.9, 1.2) * line * gust * fade * vFade, 1.0);
  }`,Ta),_D=s=>ui(s,`
  varying vec3 vWorld, vNormal;
  void main() { vec4 world = modelMatrix * vec4(position, 1.0); vWorld = world.xyz; vNormal = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * world; }`,`
  varying vec3 vWorld, vNormal;
  void main() {
    vec3 n = normalize(vNormal), v = normalize(cameraPosition - vWorld), r = reflect(-v, n);
    float rim = pow(1.0 - abs(dot(n, v)), 3.0), moon = max(dot(r, uMoon), 0.0);
    float front = gl_FrontFacing ? 1.0 : 0.0;
    gl_FragColor = vec4(vec3(0.35, 0.5, 0.85) * rim * 0.45 + skyBase(r) * (0.03 + rim * 0.6) + MOONLIGHT * front * (pow(moon, 260.0) * 2.2 + pow(moon, 12.0) * 0.04), 1.0);
  }`,{...Ta,side:vi}),xD=(s,t,i)=>ui(s,`
  uniform float uTall; // canvas height in pixels
  void main() {
    float seed = hash1(position), radius = ${t.toFixed(1)};
    vec3 p = position;
    p.y = mod(p.y + radius - uTime * (2.0 + seed * 3.0), radius * 2.0) - radius;
    p.xz += sin(uTime * (0.6 + seed) + seed * 40.0) * 1.5;
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    float inside = step(length(p), radius * 0.94) * step(${(i+2).toFixed(1)}, p.y);
    gl_PointSize = min(inside * (0.25 + seed * 0.3) * length(modelMatrix[0].xyz) * projectionMatrix[1][1] * uTall * 0.5 / -view.z, 40.0);
    gl_Position = projectionMatrix * view;
  }`,`
  void main() { gl_FragColor = vec4(vec3(0.7, 0.82, 1.1) * smoothstep(0.5, 0.15, length(gl_PointCoord - 0.5)), 1.0); }`,{...Ta,uniforms:{uTall:{value:1080}}}),SD=s=>ui(s,`
  uniform vec3 uSleigh, uHeading;
  varying vec3 vWorld;
  varying float vUp;
  void main() {
    vec3 root = (modelMatrix * instanceMatrix)[3].xyz;
    vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
    float bend = uv.y * uv.y, tall = length(instanceMatrix[1].xyz) * 2.4;
    world.x += sin(uTime * 1.6 + root.x * 0.31 + root.z * 0.17) * 0.22 * bend * tall;
    // The wake trails 60 m behind the sleigh and fades along its length.
    float back = clamp(dot(root - uSleigh, -uHeading), 0.0, 60.0);
    vec3 off = root - (uSleigh - uHeading * back);
    float gust = (1.0 - smoothstep(4.0, 24.0, length(off))) * (1.0 - back / 60.0);
    vec2 away = off.xz / max(length(off.xz), 0.5) * 0.8 + uHeading.xz * 0.7;
    world.xz += (away + sin(uTime * 23.0 + root.x) * 0.12) * gust * bend * tall;
    world.y -= gust * bend * tall * 0.45;
    vWorld = world.xyz; vUp = uv.y;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,`
  varying vec3 vWorld;
  varying float vUp;
  void main() {
    vec3 albedo = mix(vec3(0.06, 0.09, 0.04), vec3(0.62, 0.52, 0.28), vUp * vUp);
    albedo = mix(albedo, vec3(0.75, 0.83, 1.0), smoothstep(0.75, 1.0, vUp) * 0.5); // frosted tips
    vec3 light = MOONLIGHT * 0.65 + ambient(vec3(0.0, 1.0, 0.0)) + vec3(1.0, 0.45, 0.25) * uDawn * 0.5;
    gl_FragColor = vec4(applyFog(albedo * light, vWorld), 1.0);
  }`,{side:vi,uniforms:{uSleigh:s.uSleigh,uHeading:s.uHeading}}),yD=s=>ui(s,`
  attribute vec3 aSide;
  attribute vec2 aBirth; // time laid down, edge (-1 or 1)
  varying vec2 vTrail;
  void main() {
    float age = uTime - aBirth.x;
    vTrail = vec2(age / 1.15, aBirth.y);
    gl_Position = projectionMatrix * viewMatrix * vec4(position + aSide * aBirth.y * (0.06 + age * 0.45), 1.0);
  }`,`
  varying vec2 vTrail;
  void main() {
    float fade = pow(max(1.0 - vTrail.x, 0.0), 2.0) * (1.0 - vTrail.y * vTrail.y);
    gl_FragColor = vec4(mix(vec3(1.0, 0.35, 0.55), vec3(1.0, 0.8, 0.4), fade) * fade * 0.9, 1.0);
  }`,{...Ta,side:vi}),bM=`
  uniform float uState, uTarget;
  vec3 ringTint() { return uState < 0.5 ? vec3(0.25, 0.5, 1.3) : uState < 1.5 ? vec3(1.0, 0.72, 0.22) * (2.0 + uTarget) : vec3(0.3, 1.0, 0.6); }`,MD=(s,t)=>ui(s,`
  varying vec2 vAt;
  varying vec3 vWorld;
  void main() { vAt = position.xz; vec4 world = modelMatrix * vec4(position, 1.0); vWorld = world.xyz; gl_Position = projectionMatrix * viewMatrix * world; }`,bM+`
  varying vec2 vAt;
  varying vec3 vWorld;
  void main() {
    float r = length(vAt) * 1.5, turn = atan(vAt.y, vAt.x) / 6.2832, next = step(0.5, uState) * step(uState, 1.5);
    float band = exp(-pow((r - 1.0) * 16.0, 2.0)) + exp(-max(r - 1.0, 0.0) * 7.0) * 0.25 * step(1.0, r);
    float dashes = exp(-pow((r - 0.78) * 34.0, 2.0)) * step(0.5, fract(turn * 12.0 + uTime * 0.15));
    float runes = exp(-pow((r - 0.5) * 30.0, 2.0)) * step(0.35, fract(turn * 5.0 - uTime * 0.1));
    float ripple = smoothstep(1.0, 0.0, r) * (0.12 + 0.2 * pow(0.5 + 0.5 * sin(r * 14.0 + uTime * 4.0), 4.0)) * step(r, 1.0);
    float shape = band + (dashes + runes * 0.7 + ripple) * next + smoothstep(1.0, 0.2, r) * 0.12 * step(1.5, uState);
    gl_FragColor = vec4(ringTint() * shape * (uState < 0.5 ? 0.5 : 1.0) * (1.0 - 0.7 * fogAmount(vWorld)), 1.0);
  }`,{...Ta,uniforms:t}),ny=(s,t)=>ui(s,`
  varying vec3 vWorld, vNormal;
  varying vec2 vUv;
  void main() { vUv = uv; vNormal = normalize(mat3(modelMatrix) * vec3(normal.x, 0.0, normal.z)); vec4 world = modelMatrix * vec4(position, 1.0); vWorld = world.xyz; gl_Position = projectionMatrix * viewMatrix * world; }`,bM+`
  uniform float uCore;
  varying vec3 vWorld, vNormal;
  varying vec2 vUv;
  void main() {
    vec3 v = normalize(cameraPosition - vWorld);
    float through = pow(abs(dot(normalize(vNormal), normalize(vec3(v.x, 0.0, v.z)))), mix(2.5, 0.6, uCore));
    float rise = texture2D(uNoise, vec2(vUv.x * 2.0, vUv.y * 1.5 - uTime * 0.25)).g;
    float column = through * pow(max(1.0 - vUv.y, 0.0), mix(2.2, 1.2, uCore)) * (0.55 + 0.9 * rise);
    float power = uState < 0.5 ? 0.06 : mix(0.2, 0.5, uCore) * (0.85 + 0.15 * sin(uTime * 3.0));
    power *= smoothstep(40.0, 420.0, distance(cameraPosition.xz, vWorld.xz)) * 0.9 + 0.1; // never blinds a sleigh flying through
    gl_FragColor = vec4(ringTint() * column * power * (1.0 - 0.6 * fogAmount(vWorld)), 1.0);
  }`,{...Ta,side:vi,uniforms:t}),bD=s=>ui(s,`
  varying vec2 vAt;
  void main() { vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,`
  uniform float uLock;
  varying vec2 vAt;
  void main() {
    float r = length(vAt), turn = atan(vAt.y, vAt.x) / 6.2832;
    float dash = abs(fract(turn * 4.0 + uTime * 0.12) - 0.5) * 2.0; // soft-edged, so it never shimmers
    float shape = exp(-pow((r - 0.72) * 5.5, 2.0)) * smoothstep(0.25, 0.5, dash) + exp(-r * r * 22.0);
    gl_FragColor = vec4(mix(vec3(0.8, 0.9, 1.2), vec3(1.2, 3.0, 1.4), uLock) * shape, 1.0);
  }`,{...Ta,depthTest:!1,uniforms:{uLock:{value:0}}}),ED={uniforms:{tDiffuse:{value:null},uTime:{value:0},uBoost:{value:0},uFlash:{value:0},uDanger:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uBoost, uFlash, uDanger;
    varying vec2 vUv;
    vec3 filmic(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    void main() {
      vec2 fromCentre = vUv - 0.5;
      float edge = dot(fromCentre, fromCentre);
      vec2 smear = fromCentre * smoothstep(0.02, 0.45, edge) * uBoost * 0.09;
      vec3 color = vec3(0.0);
      for (int i = 0; i < 6; i++) color += texture2D(tDiffuse, vUv - smear * float(i) / 5.0).rgb;
      color /= 6.0;
      vec2 fringe = fromCentre * edge * 0.006; // colours part slightly toward the corners
      color.r += texture2D(tDiffuse, vUv + fringe).r - texture2D(tDiffuse, vUv).r;
      color.b += texture2D(tDiffuse, vUv - fringe).b - texture2D(tDiffuse, vUv).b;
      color *= 1.0 + uFlash * 0.5;
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color = mix(color * vec3(0.92, 0.98, 1.10), color * vec3(1.08, 1.0, 0.90), smoothstep(0.1, 0.9, luma));
      color = filmic(color);
      color = mix(vec3(dot(color, vec3(0.2126, 0.7152, 0.0722))), color, 1.12);
      color *= 1.0 - edge * 0.95;
      color += vec3(0.55, 0.04, 0.02) * uDanger * smoothstep(0.08, 0.5, edge) * (0.7 + 0.3 * sin(uTime * 12.0));
      color += (fract(sin(dot(vUv * 913.0 + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.028;
      gl_FragColor = vec4(pow(max(color, 0.0), vec3(1.0 / 2.2)), 1.0);
    }`},TD=new V(0,1,0);function ya(s,t,i,r){const l=new V(...s),u=new V(...t),h=l.distanceTo(u);return new il(r,i,h,7).translate(0,h/2,0).applyQuaternion(new os().setFromUnitVectors(TD,u.sub(l).normalize())).translate(l.x,l.y,l.z)}const Wa=(s,t,i=[1,1,1])=>new sh(s,12,9).scale(...i).translate(...t),iy=(s,t,i)=>new M0(new Ky(s.map(([r,l])=>new V(t,l,r))),40,i,6);function AD(){const s=[Wa(.36,[0,1.35,0],[1,1,2.1]),ya([0,1.5,.55],[0,2.05,.95],.2,.13),Wa(.17,[0,2.15,1.05],[1,1,1.5]),ya([0,2.12,1.15],[0,2.05,1.5],.11,.06),Wa(.1,[0,1.5,-.78])];for(const t of[-1,1])s.push(ya([t*.08,2.28,1],[t*.32,2.75,.75],.035,.025),ya([t*.2,2.5,.88],[t*.42,2.72,1.05],.025,.012),ya([t*.32,2.75,.75],[t*.5,3.02,.85],.025,.012),ya([t*.32,2.75,.75],[t*.28,3.02,.55],.025,.012),ya([t*.12,2.25,.95],[t*.3,2.36,.85],.05,.01));return tl(s)}function EM(s,t){const i=new vr,r=(b,E,U=i)=>{const O=new Un(b,E);return U.add(O),O},l=s(10687007,t.sleigh),u=s(new Ne(.24,.15,.04),t.glow),h=s(4862498,t.sleigh),d=new eM;d.moveTo(-2.3,2),d.quadraticCurveTo(-2.7,.9,-2,0),d.lineTo(1.3,-.05),d.quadraticCurveTo(2.6,0,2.5,1),d.quadraticCurveTo(2.45,1.45,2,1.35),d.quadraticCurveTo(2.1,.75,1.2,.75),d.lineTo(-.9,.75),d.quadraticCurveTo(-1.6,.9,-1.9,2),d.closePath(),r(new x0(d,{depth:2.2,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:10}).rotateY(-Math.PI/2).translate(1.1,0,0),l);const p=[[-2.35,2.05],[-2.62,1],[-2,-.06],[1.3,-.1],[2.45,.2],[2.58,1],[2.3,1.43],[2,1.36]],m=[[-2.6,-.75],[1.6,-.75],[2.6,-.55],[3.1,0],[3,.5],[2.6,.6]],g=[];for(const b of[-1,1]){g.push(iy(p,b*1.17,.05),iy(m,b*.95,.06));for(const E of[-1.5,.8])g.push(ya([b*.95,-.75,E],[b*.95,0,E],.04,.04))}r(tl(g.map(b=>b.toNonIndexed())),u),r(tl([Wa(.55,[0,1.35,-.6],[1,1.2,1]),ya([0,2.38,-.55],[0,3,-.9],.3,.03)]),l),r(Wa(.3,[0,2.2,-.55]),s(14264716)),r(Wa(.12,[0,3,-.9]),s(14674175)),r(Wa(1,[0,1.75,-1.7],[1,1.15,.85]),s(3103292,t.sleigh)),r(ya([.9,.9,2.25],[.9,1.9,2.35],.03,.03),h),r(Wa(.17,[.9,2,2.35]),s(new Ne(1,.55,.18),t.glow));const v=AD(),_=tl([ya([0,0,0],[0,-1.15,0],.09,.04),Wa(.13,[0,-.05,0],[1,1.6,1])]),S=Wa(.08,[0,1.52,.72]),M=[];for(const b of[5.4,8.6,11.8])for(const E of[-.9,.9]){const U=new vr;U.position.set(E,-.9,b),r(v,h,U),r(S,u,U);const O=[[.5,0],[.5,.6],[-.55,Math.PI],[-.55,Math.PI+.6]].map(([C,z],N)=>{const y=r(_,h,U);return y.position.set(N%2?.2:-.2,1.2,C),{mesh:y,phase:z}});M.push({deer:U,legs:O,phase:b*.7+E}),i.add(U)}const A=new Float32Array([-.9,.62,2.4,-.9,.62,12.5,.9,.62,2.4,.9,.62,12.5]);return i.add(new Wy(new bn().setAttribute("position",new jn(A,3)),new ky({color:new Ne(.9,.55,.18)}))),{group:i,tails:[[-.95,-.75,-2.6],[.95,-.75,-2.6]],update(b,E){const U=b*(6+E*.045);for(const{deer:O,legs:C,phase:z}of M){O.position.y=-.9+Math.sin(U+z)*.14,O.rotation.x=Math.cos(U+z)*.07;for(const N of C)N.mesh.rotation.x=Math.sin(U+z+N.phase)*.75}}}}const dr=40,Tu=-.42*dr,nh=Math.sqrt(dr*dr-Tu*Tu)*.985,ay=(s,t)=>Tu+3*(1-(s*s+t*t)/(nh*nh));function wD({shared:s,lit:t,instances:i,tree:r,house:l}){const u=new Fy,h=new ea(30,1,.05,400),d=new vr;d.scale.setScalar(.1),u.background=new Ne(.01,.018,.05),u.add(d);const p=(C,z)=>Object.assign(t(C,z),{side:vi}),m=(C,z)=>d.add(new Un(new S0(C.map(([N,y])=>new Bt(N,y)),64),z)),g=Math.asin(Tu/dr);m([...Array.from({length:9},(C,z)=>[nh*z/8,ay(nh*z/8,0)]),...Array.from({length:8},(C,z)=>{const N=g-(Math.PI/2+g)*(z+1)/8;return[Math.cos(N)*dr*.985,Math.sin(N)*dr*.985]})],p(new Ne(.78,.86,1))),m([[0,-30],[26.5,-30],[27.5,-31],[27.5,-34],[24,-36],[24,-43],[31,-46],[32,-50],[0,-50]],p(2758152,Bs.sleigh));const v=t(new Ne(.2,.12,.03),Bs.glow);for(const[C,z]of[[27.6,-32.5],[31.2,-47]])d.add(new Un(new y0(C,.55,8,72).rotateX(Math.PI/2).translate(0,z,0),v));const _=(C,z,N,y)=>{const D=Math.sin(z)*C,G=Math.cos(z)*C;return[D,ay(D,G),G,N,z,y]};d.add(i(...l,Array.from({length:5},(C,z)=>_(10.5,z*1.256+.3,.85,.5)))),d.add(i(...r,[_(0,0,5.2,.6),...Array.from({length:18},(C,z)=>_(18+z*7%14,z*2.4,2.2+z%4*.45,.3))]));const S=EM(t,Bs);S.group.scale.setScalar(1.5),d.add(S.group);const M=new bn;M.setAttribute("position",new jn(new Float32Array(600*3).map(()=>(Math.random()*2-1)*dr),3));const A=new pA(M,xD(s,dr,Tu));A.frustumCulled=!1;const b=new Un(new sh(dr,64,40),_D(s));b.renderOrder=2,d.add(A,b);const E=s.uMoon.value,U=Math.atan2(E.x,E.z)+.75,O=new V;return{scene:u,camera:h,update(C,z,N,y,D){const G=C*.5;S.group.position.set(Math.sin(G)*19,13+Math.sin(C*.9)*2,Math.cos(G)*19),S.group.rotation.set(0,G+Math.PI/2,.3,"YXZ"),S.update(C,70),A.material.uniforms.uTall.value=D;const B=U+Math.sin(C*.25)*.3+z.x*.45,Z=.2-z.y*.12,Q=N*N*(3-2*N),k=Math.max(34,19/y),J=k+(1.2-k)*Q;O.set(0,(y<1?-3.1:-1.1)*(1-Q)+.3*Q,0),h.position.set(Math.sin(B)*Math.cos(Z),Math.sin(Z),Math.cos(B)*Math.cos(Z)).multiplyScalar(J).add(O),h.lookAt(O),h.aspect=y,h.updateProjectionMatrix()}}}const RD=Number(new URLSearchParams(location.search).get("pixels"))||26e5,ry=10,CD=[[1,64],[3,32],[6,16],[1/0,8]],sy=6,oy=[14100029,1808779,3049182,9323693,15105570],Qo=8192,Rf=150,ly=2048,cm=s=>CD.find(([t])=>s<=t)[1],ih=new qs(2,2);function ou(s,t,i,r){const l=new jA;l.index=ih.index,l.setAttribute("position",ih.attributes.position);for(const[h,[d,p]]of Object.entries(t))l.setAttribute(h,new Km(d,p));l.instanceCount=i;const u=new Un(l,s);return u.frustumCulled=!1,u.renderOrder=r,u}function DD(s,t,{marker:i,onStatus:r,onEvent:l}){const[u,h,d,p,m]=t.world(),g=new tD({canvas:s,powerPreference:"high-performance"}),v=new Fy,_=new ea(58,1,1,7e3);g.info.autoReset=!1;const S=new p0(t.noise_texture(),256,256,Ma);S.wrapS=S.wrapT=Hf,S.minFilter=Vs,S.magFilter=_i,S.generateMipmaps=!0,S.needsUpdate=!0;const M={uMoon:{value:new V(u,h,d)},uTime:{value:0},uNoise:{value:S},uPixel:{value:.001},uStreak:{value:0},uSnow:{value:.3},uSleigh:{value:new V},uDawn:{value:0},uHeading:{value:new V(0,0,1)}},A=(I,St)=>hD(M,I,St),b=new rD(g,new Mi(1,1,{type:Si,samples:4})),E=new sD(v,_);b.addPass(E),b.addPass(new sl(new Bt(1,1),.5,.7,.85));const U=new MM(ED);b.addPass(U);const O=new Un(new rs(2,2,2),cD(M));O.frustumCulled=!1,O.renderOrder=-10,v.add(O);const C=EM(A,Bs);v.add(C.group);const z=new Float32Array(ly*4),N=ou(dD(M),{aPuff:[z,4]},0,1),y=I=>new Float32Array(I*3).map(()=>Math.random()*220),D=ou(ey(M,!1),{aFlake:[y(5e3),3]},5e3,6),G=y(500),B=new bn,Z=new Float32Array(G.length*2),Q=new Float32Array(G.length/3*2);for(let I=0;I<G.length/3;I++)Z.set(G.subarray(I*3,I*3+3),I*6),Z.set(G.subarray(I*3,I*3+3),I*6+3),Q[I*2+1]=1;B.setAttribute("position",new jn(Z,3)).setAttribute("aFlake",B.attributes.position).setAttribute("aTail",new jn(Q,1));const k=new Wy(B,ey(M,!0));k.frustumCulled=!1,k.renderOrder=6;const J={start:new Float32Array(Qo*3),velocity:new Float32Array(Qo*3),color:new Float32Array(Qo*3),life:new Float32Array(Qo*3).fill(-9),head:0},it=ou(mD(M),{aStart:[J.start,3],aVelocity:[J.velocity,3],aColor:[J.color,3],aLife:[J.life,3]},Qo,5);function K(I,St,It,Lt,Nt,le){const bt=(J.head=(J.head+1)%Qo)*3;J.start.set(I,bt),J.velocity.set(St,bt),J.color.set(It,bt),J.life.set([Lt,Nt,le],bt);for(const ze of Object.values(it.geometry.attributes))ze!==ih.attributes.position&&(ze.needsUpdate=!0)}function W(I,St,It,Lt,{birth:Nt=M.uTime.value,life:le=1.4,size:bt=.5,lift:ze=0,flat:Se=1}={}){for(let xn=0;xn<St;xn++){const ee=Math.random()*Math.PI*2,Te=Math.acos(Math.random()*2-1),Sn=It*(.55+Math.random()*.45);K(I,[Math.sin(Te)*Math.cos(ee)*Sn,Math.cos(Te)*Sn*Se+ze*Math.random(),Math.sin(Te)*Math.sin(ee)*Sn],Lt.map(Tn=>Tn*(.6+Math.random()*.8)),Nt,le*(.5+Math.random()*.5),bt)}}function lt(I){for(let St=0;St<I;St++)_n.copy(C.group.position).addScaledVector(Vi,140+Math.random()*160).addScaledVector(Xi,(Math.random()-.5)*260),W([_n.x,_n.y+10+Math.random()*80,_n.z],260,46,Ca[St%Ca.length],{birth:M.uTime.value+.3+St*.3,life:2.6,size:.9}),Ve.firework(.3+St*.3)}const ot=C.tails.map(()=>{const I=new bn,St=[],It=new Float32Array(Rf*6),Lt=new Float32Array(Rf*6),Nt=new Float32Array(Rf*4).fill(-9);for(let bt=0;bt<Rf-1;bt++)St.push(bt*2,bt*2+1,bt*2+2,bt*2+1,bt*2+3,bt*2+2);I.setAttribute("position",new jn(It,3)).setAttribute("aSide",new jn(Lt,3)).setAttribute("aBirth",new jn(Nt,2)),I.setIndex(St);const le=new Un(I,yD(M));return le.frustumCulled=!1,le.renderOrder=4,{mesh:le,at:It,side:Lt,birth:Nt}}),ht=new $A(new Float32Array(1800*6),6).setUsage(MT),Ut=ou(gD(M),{},0,5);Ut.geometry.setAttribute("aAt",new Is(ht,4,0)).setAttribute("aLook",new Is(ht,2,4)),v.add(Ut);const kt=new Un(new qs(2,2).rotateX(-Math.PI/2),bD(M));kt.renderOrder=7,kt.scale.setScalar(5),v.add(N,D,k,it,kt,...ot.map(I=>I.mesh));const _e=fD(M),L=tl([[1,1.5,.95],[.78,1.3,1.65],[.52,1.1,2.35]].map(([I,St,It])=>new g0(I,St,7).translate(0,It,0))),et=A(0,Bs.tree),vt=new il(4.3,4.3,7.8,3).toNonIndexed().applyMatrix4(new fn().makeBasis(new V(0,0,1),new V(1,0,0),new V(0,1,0))).scale(1,.55,1).translate(0,6.15,0);vt.computeVertexNormals();const At=tl([new rs(7,5,6).translate(0,2.5,0).toNonIndexed(),vt]),Et=A(0,Bs.house),Wt=pD(M),fe=new qs(2,2).rotateX(-Math.PI/2),Tt=new il(1,1,1,32,1,!0).translate(0,.5,0),Gt=[0,1,1,2].map((I,St)=>{const It={uState:{value:I},uTarget:{value:St===2?1:0}};return[MD(M,It),ny(M,{...It,uCore:{value:0}}),ny(M,{...It,uCore:{value:1}})]}),Ae=vD(M),yt=SD(M),Ot=new bn,Dt=[],Zt=[];for(let I=0;I<7;I++){const St=I*2.4,It=.25+I%3*.3,Lt=1.6+I%4*.35,[Nt,le]=[Math.cos(St),Math.sin(St)];Dt.push(-le*.16,0,Nt*.16,le*.16,0,-Nt*.16,Nt*It,Lt,le*It),Zt.push(0,0,0,0,0,1)}Ot.setAttribute("position",new nn(Dt,3)).setAttribute("uv",new nn(Zt,2));const Rt=new rs(1.7,1.7,1.7),de=oy.map(I=>A(I,Bs.gift)),se=Array.from({length:24},()=>{const I=new Un(Rt,de[0]);return I.visible=!1,v.add(I),I}),ye=new Map;function Ue(I){if(!ye.has(I)){const St=I+3,It=[];for(let Lt=0;Lt<St-1;Lt++)for(let Nt=0;Nt<St-1;Nt++){const le=Lt*St+Nt,bt=le+St;It.push(le,bt,le+1,le+1,bt,bt+1)}ye.set(I,new jn(new Uint16Array(It),1))}return ye.get(I)}const Fe=new fn,q=new os,pn=new V(0,1,0),Re=new V,je=new V,Vt=new Ne;function Ge(I,St,It){const Lt=new cA(I,St,It.length);return It.forEach(([Nt,le,bt,ze,Se,xn,ee=0],Te)=>{Lt.setMatrixAt(Te,Fe.compose(Re.set(Nt,le,bt),q.setFromAxisAngle(pn,Se),je.setScalar(ze))),Lt.setColorAt(Te,Vt.setRGB(xn,ee,0))}),Lt}const he=wD({shared:M,lit:A,instances:Ge,tree:[L,et],house:[At,Et]}),xe={x:0,y:0},P={at:0,length:1},T=I=>{xe.x=I.clientX/innerWidth*2-1,xe.y=I.clientY/innerHeight*2-1};addEventListener("pointermove",T);const nt=(I,St,It,Lt)=>Array.from({length:It},(Nt,le)=>I.subarray(St+le*Lt,St+(le+1)*Lt));function Ct(I,St){const It=new Vy(t.terrain(I.cx,I.cz,St),10),Lt=new bn;Lt.setAttribute("position",new Is(It,3,0)),Lt.setAttribute("normal",new Is(It,3,3)),Lt.setAttribute("aLight",new Is(It,4,6)),Lt.setIndex(Ue(St)),Lt.computeBoundingSphere(),I.land&&(I.group.remove(I.land),I.land.geometry.dispose()),I.land=new Un(Lt,_e),I.cells=St,I.group.add(I.land)}function gt(I){const St=t.forest(I.cx,I.cz);I.forest=Ge(L,et,nt(St,0,St.length/6,6).map(([Lt,Nt,le,bt,ze,Se])=>[Lt,Nt,le,bt,Lt*7,ze,Se])),I.group.add(I.forest);const It=t.falls(I.cx,I.cz);I.falls=nt(It,0,It.length/4,4)}function qt(I){const St=t.grass(I.cx,I.cz);I.grassed=!0,St.length&&(I.grass=Ge(Ot,yt,nt(St,0,St.length/4,4).map(([It,Lt,Nt,le])=>[It,Lt-.1,Nt,le,It*3,0])),I.group.add(I.grass))}function Qt(I){I.grass&&(I.group.remove(I.grass),I.grass.dispose()),I.grass=null,I.grassed=!1}function pt(I){const[St,It,Lt,Nt,le]=t.gate(I.cx,I.cz);St&&(I.gate=new Un(ih,Ae),I.gate.position.set(It,Lt,Nt),I.gate.scale.setScalar(23),I.gate.renderOrder=3,I.gate.visible=!le,I.group.add(I.gate))}function mt(I){const St=t.town(I.cx,I.cz);if(!St[0])return;const[,It,Lt,Nt,le,bt]=St;I.progress=bt,I.town=[It,Lt,Nt],I.rings=nt(St,6,3,3).map(([Te,Sn,Tn])=>{const ge=new vr;ge.position.set(Te,Sn+.8,Tn);const[Le,Xn,Ke]=[fe,Tt,Tt].map(($e,Ln)=>{const oa=new Un($e,Gt[0][Ln]);return oa.renderOrder=2,ge.add(oa),oa});return Le.scale.setScalar(m*1.5),Xn.scale.set(m*.95,200,m*.95),I.group.add(ge),ge});const ze=St[15],Se=16+ze*5,xn=St[Se];I.group.add(Ge(At,Et,nt(St,16,ze,5).map(([Te,Sn,Tn,ge,Le])=>[Te,Sn,Tn,Le,ge,.5])),Ge(L,et,[[It,Lt,Nt,le,0,.9]]));const ee=new Float32Array((xn+1)*4);ee.set(St.subarray(Se+1,Se+1+xn*4)),ee.set([It,Lt+25,Nt,7],xn*4),I.lights=ou(Wt,{aLight:[ee,4]},xn+1,3),I.group.add(I.lights),H(I)}let Pt="",ie=-1;function H(I){I.rings?.forEach((St,It)=>{const Lt=It<I.progress?3:It>I.progress?0:I.key===Pt?2:1;St.children.forEach((Nt,le)=>{Nt.material=Gt[Lt][le]}),St.children[1].visible=Lt!==3&&I.key===Pt,St.children[2].visible=Lt===2,St.children[2].scale.set(m*.3,460,m*.3)})}const dt=new Map;let wt=!1;function zt(I){v.remove(I.group),I.land.geometry.dispose(),I.forest?.dispose(),I.lights?.geometry.dispose(),I.group.children.forEach(St=>St.isInstancedMesh&&St.dispose()),dt.delete(I.key),wt=!0}function Jt(I,St,It){const Lt=Math.floor(I/p),Nt=Math.floor(St/p),le=performance.now();for(const bt of dt.values()){const ze=Math.max(Math.abs(bt.cx-Lt),Math.abs(bt.cz-Nt));ze>ry+1?zt(bt):bt.grassed&&ze>3&&Qt(bt)}for(let bt=0;bt<=ry;bt++)for(let ze=-bt;ze<=bt;ze++)for(let Se=-bt;Se<=bt;Se++){if(Math.max(Math.abs(Se),Math.abs(ze))!==bt)continue;const xn=`${Lt+Se},${Nt+ze}`,ee=cm(bt);let Te=dt.get(xn);if(!(Te&&Te.cells>=ee&&Te.cells<=cm(Math.max(bt-1,0))&&(Te.forest||bt>sy)&&(Te.grassed||bt>1))){if(performance.now()-le>It)return!1;Te||(Te={key:xn,cx:Lt+Se,cz:Nt+ze,group:new vr,progress:0},Te.puffs=t.clouds(Te.cx,Te.cz),wt||=Te.puffs.length>0,mt(Te),pt(Te),dt.set(xn,Te),v.add(Te.group)),Te.cells!==ee&&!(Te.cells>ee&&Te.cells<=cm(Math.max(bt-1,0)))&&Ct(Te,ee),!Te.forest&&bt<=sy&&gt(Te),!Te.grassed&&bt<=1&&qt(Te)}}return!0}let Kt=[],ae=[],Mt=[];function pe(){if(wt){Kt=[];for(const Nt of dt.values())Kt.push(...nt(Nt.puffs,0,Nt.puffs.length/4,4));wt=!1}const I=Nt=>(Nt[0]-_.position.x)**2+(Nt[1]-_.position.y)**2+(Nt[2]-_.position.z)**2;Kt.sort((Nt,le)=>I(le)-I(Nt));const St=Math.floor(_.position.x/p),It=Math.floor(_.position.z/p);ae=[...dt.values()].filter(Nt=>Nt.falls&&Math.max(Math.abs(Nt.cx-St),Math.abs(Nt.cz-It))<=3).flatMap(Nt=>Nt.falls),Mt=[...dt.values()].filter(Nt=>Nt.progress===3&&Math.max(Math.abs(Nt.cx-St),Math.abs(Nt.cz-It))<=5).map(Nt=>Nt.town);const Lt=Kt.slice(-ly);Lt.forEach((Nt,le)=>z.set(Nt,le*4)),N.geometry.instanceCount=Lt.length,N.geometry.attributes.aPuff.needsUpdate=!0}const oe=new Set,Ft={active:!1,moved:!1,x:0,y:0},Ee=I=>{I.type==="keydown"?oe.add(I.code):oe.delete(I.code),Ht&&I.type==="keydown"&&(I.code==="KeyR"||I.code==="Enter")&&ue(),I.type==="keydown"&&I.code==="Space"&&(I.preventDefault(),ia())},Ve=uD();let mn=!1;function ia(){mn&&(t.drop_gift(),Ve.drop())}const Yn=new Map,zn={on:!1,turn:0,climb:0,zero:null},aa=I=>{const St=I.type==="pointerup"||I.type==="pointercancel";I.pointerType==="touch"?(I.type==="pointerdown"&&Yn.set(I.pointerId,I.timeStamp),St&&(I.timeStamp-(Yn.get(I.pointerId)??0)<250&&ia(),Yn.delete(I.pointerId)),Ft.active=!zn.on&&Yn.size>0):(I.type==="pointerdown"&&(Ft.active=!0,Ft.moved=!1),I.type==="pointermove"&&Ft.active&&Math.abs(I.movementX)+Math.abs(I.movementY)>2&&(Ft.moved=!0),St&&(Ft.active&&!Ft.moved&&ia(),Ft.active=!1)),Ft.x=I.clientX/innerWidth*2-1,Ft.y=I.clientY/innerHeight*2-1},Mr=I=>{if(I.beta==null||!matchMedia("(pointer: coarse)").matches)return;const St=screen.orientation?.angle??0,[It,Lt]=St===90?[I.beta,-I.gamma]:St===270?[-I.beta,I.gamma]:[I.gamma,I.beta];zn.zero??=[It,Lt],zn.on=!0,zn.turn=-(It-zn.zero[0])/28,zn.climb=(Lt-zn.zero[1])/24},Gi=()=>{zn.zero=null};addEventListener("deviceorientation",Mr),screen.orientation?.addEventListener("change",Gi),addEventListener("keydown",Ee),addEventListener("keyup",Ee);for(const I of["pointerdown","pointermove","pointerup","pointercancel"])s.addEventListener(I,aa);function Aa(){const I=s.clientWidth,St=s.clientHeight,It=Math.min(devicePixelRatio,1.5,Math.sqrt(RD/(I*St)));g.setPixelRatio(It),b.setPixelRatio(It),g.setSize(I,St,!1),b.setSize(I,St),_.aspect=I/St}addEventListener("resize",Aa),Aa();const ra=new V,sa=new V,Vi=new V,Xi=new V,_n=new V,wa=[.22,.32,.5],ls=[3.4,1.1,.3],Ra=[3.2,2,.6],Ca=[[3.5,.6,.5],[.5,3.2,1.2],[.7,1.4,3.6],[3.4,2.4,.6],[2.6,.8,3.2]],ki={turn:0,climb:0},bi=location.hash==="#debug"?globalThis.__nightSleigh={store:t}:null;let En=performance.now(),In=0,R=0,X=16.7,ct=0,at=0,rt=!1,Xt=0,ne;const Yt=En;let Ht=!1;function ue(){t.restart(),Ht=!1;for(const I of dt.values())I.progress=0,H(I),I.gate&&(I.gate.visible=!0)}function me(I){ne=requestAnimationFrame(me);const St=I-En,It=Math.min(St/1e3,.05),Lt=(I-Yt)/1e3;En=I,X+=(St-X)*.05,M.uTime.value=Lt;const Nt=(...tn)=>tn.some(Rn=>oe.has(Rn));let le=(Nt("KeyA","ArrowLeft")?1:0)-(Nt("KeyD","ArrowRight")?1:0),bt=(Nt("KeyW","ArrowUp")?1:0)-(Nt("KeyS","ArrowDown")?1:0);Ft.active&&(le=-Ft.x*1.4,bt=-Ft.y*1.4),zn.on&&(le=zn.turn,bt=zn.climb);const ze=Nt("ShiftLeft","ShiftRight")||(zn.on?[...Yn.values()].some(tn=>I-tn>250):Yn.size>1),Se=1-Math.exp(-It*6);ki.turn+=(le-ki.turn)*Se,ki.climb+=(bt-ki.climb)*Se;const xn=performance.now(),ee=t.frame(mn?It:0,ki.turn,ki.climb,ze);R+=(performance.now()-xn-R)*.05;const[Te,Sn,Tn,ge,Le,Xn,Ke,$e,Ln,oa,Zn,br,Qs,cl,Da,wu,Js,Di,Ru,Cu,us,js]=ee,$s=Pp.clamp((Ke-70)/85,0,1);C.group.position.set(Te,Sn,Tn),C.group.rotation.set(-Le,ge,Xn,"YXZ"),C.group.visible=Di<=0&&(Ht||Ru<=0||Math.sin(Lt*28)>-.4),C.update(Lt,Ke),Vi.set(Math.sin(ge)*Math.cos(Le),Math.sin(Le),Math.cos(ge)*Math.cos(Le)),Xi.set(-Math.cos(ge),0,Math.sin(ge)),ra.copy(C.group.position).addScaledVector(Vi,-23).addScaledVector(Xi,7-ki.turn*5),ra.y+=9-Le*6,rt||_.position.copy(ra),_.position.lerp(ra,1-Math.exp(-It*5)),_.lookAt(sa.copy(C.group.position).addScaledVector(Vi,30).setY(sa.y+1)),ct=Math.max(ct-It*1.6,0);const Du=.0012+$s*.004+ct*.02;_.rotation.x+=Math.sin(Lt*31)*Math.sin(Lt*7.3)*Du,_.rotation.y+=Math.sin(Lt*27+2)*Math.sin(Lt*5.1)*Du,_.rotation.z-=Xn*.45,_.fov+=(58+$s*17+us*12-_.fov)*Math.min(It*3,1),_.updateProjectionMatrix(),M.uPixel.value=2*Math.tan(Pp.degToRad(_.fov/2))/s.clientHeight,M.uStreak.value=$s+us,M.uSleigh.value.copy(C.group.position);const Er=t.spray();ht.array.set(Er),ht.needsUpdate=!0,Ut.geometry.instanceCount=Er.length/6;for(const tn of dt.values())tn.gate?.quaternion.copy(_.quaternion);M.uHeading.value.copy(Vi),at=Math.max(at-It*2.5,0),U.uniforms.uTime.value=Lt,U.uniforms.uBoost.value=$s+us*.7,U.uniforms.uFlash.value=at,U.uniforms.uDanger.value=Di>0||Ht?0:Js,M.uDawn.value=Pp.smoothstep(Cu,.5,1),Ve.wind(Ke),M.uSnow.value+=(.2+.8*wu-M.uSnow.value)*Math.min(It,1),Di<=0&&mn&&C.tails.forEach((tn,Rn)=>{const Qe=ot[Rn];Qe.at.copyWithin(6,0),Qe.side.copyWithin(6,0),Qe.birth.copyWithin(4,0),C.group.localToWorld(_n.set(...tn));for(const On of[0,1])Qe.at.set([_n.x,_n.y,_n.z],On*3),Qe.side.set([Xi.x,Xi.y,Xi.z],On*3),Qe.birth.set([Lt,On*2-1],On*2);for(const On of Object.values(Qe.mesh.geometry.attributes))On.needsUpdate=!0;Math.random()<It*45&&K([_n.x,_n.y,_n.z],[(Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5],Ra,Lt,.8+Math.random()*.9,.16)}),se.forEach((tn,Rn)=>{if(tn.visible=Rn<js,!tn.visible)return;const Qe=22+Rn*4;tn.position.set(ee[Qe],ee[Qe+1],ee[Qe+2]),tn.material=de[ee[Qe+3]%oy.length],tn.rotation.x+=It*4,tn.rotation.z+=It*3,Math.random()<It*60&&K([ee[Qe],ee[Qe+1],ee[Qe+2]],[0,4,0],Ra,Lt,.7,.3)});for(let tn=Math.min(ae.length,5);tn>0;tn--){const[Rn,Qe,On,Tr]=ae[Math.floor(Math.random()*ae.length)];K([Rn+(Math.random()-.5)*9,Qe+1,On+(Math.random()-.5)*9],[(Math.random()-.5)*7,3+Math.random()*Tr*.5,(Math.random()-.5)*7],wa,Lt,1+Math.random()*1.2,1.1+Tr*.08)}if(Mt.length&&Math.random()<It*1.2){const[tn,Rn,Qe]=Mt[Math.floor(Math.random()*Mt.length)];W([tn+(Math.random()-.5)*80,Rn+70+Math.random()*60,Qe+(Math.random()-.5)*80],200,40,Ca[Math.floor(Math.random()*Ca.length)],{life:2.2,size:.9})}let ci=22+js*4;for(let tn=0,Rn=ee[ci++];tn<Rn;tn++,ci+=5){const[Qe,On,Tr,Ar,ua]=ee.subarray(ci,ci+5),ca=[On,Tr+1,Ar],Na=dt.get(`${Math.floor(On/p)},${Math.floor(Ar/p)}`);Qe===1?(Na&&(Na.progress+=1,H(Na)),W(ca,220,34,Ra,{life:2,size:.6,lift:30}),W(ca,120,42,[1.2,2.6,1.4],{life:1.1,size:.5,flat:.04}),ct=1,at=.6,Ve.bell(ua/100)):Qe===2?(W(ca,40,12,[.6,.8,1.3],{life:.9,size:.4,lift:6}),Ve.miss()):Qe===3?(lt(5),at=1):Qe===4?(W(ca,320,46,ls,{life:1.8,size:.8,lift:26}),W(ca,160,30,[.7,.85,1.3],{life:1.3,size:.7,flat:.1}),ct=2.2,at=1,Ve.crash()):Qe===7?(Na?.gate&&(Na.gate.visible=!1),W(ca,420,90,[1.2,1.9,3.6],{life:1.1,size:1}),ct=1.6,at=.9,Ve.boom()):Qe===8?(W(ca,160,26,[.5,.7,1.05],{life:1,size:.6,lift:22}),Ve.splash()):(Ht=!0,Qe===6&&lt(8)),l({kind:Qe,points:ua,id:I+tn})}const cs=$e?`${Math.floor(Ln/p)},${Math.floor(Zn/p)}`:"";if(cs!==Pt||br!==ie){const tn=dt.get(Pt);Pt=cs,ie=br;for(const Rn of[tn,dt.get(cs)])Rn&&H(Rn)}const to=Math.hypot(Qs-Ln,Da-Zn),la=$e===1&&to<m*.85;kt.position.lerp(_n.set(Qs,cl+1,Da),rt?1-Math.exp(-It*16):1),kt.scale.setScalar(Math.max(5,kt.position.distanceTo(_.position)*.035)),kt.visible=Di<=0&&mn&&!Ht,kt.material.uniforms.uLock.value=la?1:0;const Ka=Math.hypot(Ln-Te,Zn-Tn);if($e){_n.set(Ln,oa+30+Ka*.06,Zn).project(_);const tn=_n.z>1,Rn=Math.max(Math.abs(_n.x)/.92,Math.abs(_n.y)/.84,tn?1e9:1);tn&&_n.multiplyScalar(-1),i.style.left=`${(_n.x/Rn*.5+.5)*100}%`,i.style.top=`${(-_n.y/Rn*.5+.5)*100}%`,i.dataset.state=la?"lock":Rn>1?"edge":"seen"}i.hidden=!$e||!rt||!mn||Ht,Jt(Te,Tn,rt?3:12)&&!rt&&(rt=!0,g.compile(v,_),H(dt.get(Pt)??{})),(wt||Xt++%12===0)&&pe(),E.scene=mn?v:he.scene,E.camera=mn?_:he.camera,mn||he.update(Lt,xe,P.at?Math.min((I-P.at)/P.length,1):0,_.aspect,g.domElement.height),g.info.reset(),b.render(),bi&&Object.assign(bi,{surge:us,motes:Er.length/6,danger:Js,down:Di,shield:Ru,ringY:oa,x:Te,y:Sn,z:Tn,yaw:ge,speed:Ke,hasTarget:$e,ringX:Ln,ringZ:Zn,ringIndex:br,aimX:Qs,aimZ:Da,miss:to,lock:la,pace:X,started:rt,calls:g.info.render.calls,triangles:g.info.render.triangles}),I-In>120&&(In=I,i.lastChild.textContent=`${Math.round(Ka)} m`,r({ready:rt,danger:Di>0||Ht?0:Js,speed:Ke,altitude:Sn,cost:R,fps:1e3/X,lock:la,ring:$e?br:-1}))}return ne=requestAnimationFrame(me),{dispose:()=>{cancelAnimationFrame(ne),removeEventListener("keydown",Ee),removeEventListener("keyup",Ee),removeEventListener("resize",Aa),removeEventListener("pointermove",T);for(const I of["pointerdown","pointermove","pointerup","pointercancel"])s.removeEventListener(I,aa);removeEventListener("deviceorientation",Mr),screen.orientation?.removeEventListener("change",Gi),Ve.dispose(),b.dispose(),g.dispose()},restart:ue,mute:Ve.mute,start(I=0){Object.assign(P,{at:performance.now(),length:I||1}),setTimeout(()=>{mn=!0,zn.zero=null},I),Ve.start(),globalThis.DeviceOrientationEvent?.requestPermission?.().catch(()=>{})},capture(){return b.render(),s.toDataURL("image/jpeg",.9)}}}const ND=()=>()=>{},uy={1:"Delivered",2:"Missed",3:"Town complete",4:"Sleigh down",7:"Sonic boom"},cy="vooyajs/vooya",UD="vooyajs/night-sleigh",fy=s=>`https://github.com/${s}`,TM=new Date().toISOString().slice(0,10),du=Number(new URLSearchParams(location.search).get("seed"))||Number(TM.replaceAll("-","")),hy=matchMedia("(pointer: coarse)").matches,LD=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;async function OD(s,t,i){const r=new Image;r.src=s,await r.decode();const l=Object.assign(document.createElement("canvas"),{width:1200,height:630}),u=l.getContext("2d"),h=Math.max(1200/r.width,630/r.height);u.drawImage(r,(1200-r.width*h)/2,(630-r.height*h)/2,r.width*h,r.height*h);const d=u.createLinearGradient(0,200,0,630);d.addColorStop(0,"rgba(5,10,28,0)"),d.addColorStop(1,"rgba(5,10,28,0.94)"),u.fillStyle=d,u.fillRect(0,0,1200,630),u.strokeStyle="rgba(255,213,138,0.5)",u.lineWidth=1.5,u.beginPath(),u.roundRect(20,20,1160,590,14),u.moveTo(56,562),u.lineTo(1144,562),u.stroke();const p=(v,_,S,M,A,b="left",E="0px")=>{Object.assign(u,{font:M,fillStyle:A,textAlign:b,letterSpacing:E}),u.fillText(v,_,S)},m='"Iowan Old Style", "Palatino Linotype", Georgia, serif',g="600 13px system-ui, sans-serif";return p("NIGHT SLEIGH",56,68,g,"#ffd58a","left","6px"),p(TM,1144,68,g,"rgba(238,243,255,0.75)","right","3px"),p(i,56,420,`italic 34px ${m}`,"#eef3ff"),Object.assign(u,{shadowColor:"rgba(255,170,60,0.8)",shadowBlur:34}),p(t.score.toLocaleString("en"),52,528,`500 108px ${m}`,"#ffd58a"),u.shadowBlur=0,[["WORLD",du],["TOWNS",t.towns],["GIFTS",t.delivered]].forEach(([v,_],S)=>{const M=1144-S*(S===1?250:190);p(String(_),M,506,`500 44px ${m}`,"#eef3ff","right"),p(v,M,534,g,"rgba(238,243,255,0.6)","right","4px")}),p("POINTS BEFORE SUNRISE",56,592,g,"rgba(238,243,255,0.6)","left","4px"),p("The whole world is one Rust file · built with Vooya",1144,592,"13px system-ui, sans-serif","rgba(238,243,255,0.6)","right","1px"),l.toDataURL("image/jpeg",.92)}function PD(){const s=si.useRef(null),t=si.useRef(null),i=si.useRef(null),[r,l]=si.useState(null),[u,h]=si.useState({ready:!1,ring:-1}),[d,p]=si.useState(null),[m,g]=si.useState("menu"),[v,_]=si.useState(!1),S=m==="play",[M,A]=si.useState(!1),[b,E]=si.useState(null),[U,O]=si.useState(null),[C,z]=si.useState(!1),N=si.useSyncExternalStore(r?.subscribe??ND,()=>r?.getSnapshot());si.useEffect(()=>{let Q=!0,k;return XE().then(J=>{k=J,J.set_seed(du),Q?l(J):J.dispose()}),fetch(["https:","",["api","github","com"].join("."),"repos",cy].join("/")).then(J=>J.json()).then(J=>Q&&E(J.stargazers_count??null)).catch(()=>{}),()=>{Q=!1,k?.dispose()}},[]),si.useEffect(()=>{if(r)return i.current=DD(s.current,r,{marker:t.current,onStatus:h,onEvent:Q=>uy[Q.kind]&&p(Q)}),i.current.dispose},[r]);const y=N?.over??!1;si.useEffect(()=>{if(!y)return void O(null);const Q=setTimeout(()=>OD(i.current.capture(),r.getSnapshot(),r.getSnapshot().lives>0?"Sunrise":"The night is over").then(O),1400);return()=>clearTimeout(Q)},[y,r]);const D=()=>{i.current.start(1100),g("enter"),_(!0),setTimeout(()=>g("play"),1100)},G=()=>navigator.clipboard.writeText(`${location.origin}${location.pathname}?seed=${du}`).then(()=>z(!0)),B=N?.combo??0,Z=N?.left??180;return $t.jsxs("main",{children:[$t.jsx("canvas",{ref:s}),S&&$t.jsxs("header",{className:"hud score",children:[$t.jsxs("div",{children:[$t.jsx("small",{children:"Score"}),$t.jsx("b",{children:(N?.score??0).toLocaleString("en")})]}),$t.jsxs("div",{className:B>1?"hot":"",children:[$t.jsx("small",{children:"Combo"}),$t.jsxs("b",{children:["×",B]})]}),$t.jsxs("div",{children:[$t.jsx("small",{children:"Towns"}),$t.jsx("b",{children:N?.towns??0})]}),$t.jsxs("div",{className:Z<=20?"hot":"",children:[$t.jsx("small",{children:"Sunrise in"}),$t.jsx("b",{children:LD(Z)})]}),$t.jsxs("div",{children:[$t.jsx("small",{children:"Sleighs"}),$t.jsx("b",{className:"lives",children:"♥".repeat(N?.lives??3)||"–"})]})]}),$t.jsxs("div",{className:"marker",ref:t,hidden:!0,children:[$t.jsx("i",{}),$t.jsx("span",{className:"pips",children:[0,1,2].map(Q=>$t.jsx("u",{className:Q<u.ring?"done":Q===u.ring?"next":""},Q))}),$t.jsx("span",{})]}),S&&u.lock&&!y&&$t.jsxs("div",{className:"cue",children:["Drop now",!hy&&$t.jsxs($t.Fragment,{children:[" · ",$t.jsx("kbd",{children:"Space"})]})]}),S&&u.danger>.45&&$t.jsx("div",{className:"cue warn",children:"Pull up"}),d&&S&&$t.jsxs("div",{className:`toast kind${d.kind}`,children:[uy[d.kind],d.kind!==4&&d.points>0&&$t.jsxs("b",{children:["+",d.points]})]},d.id),y&&$t.jsxs("div",{className:"over",children:[$t.jsx("h1",{children:N.lives>0?"Sunrise":"The night is over"}),$t.jsx("figure",{className:U?"card dealt":"card",children:U&&$t.jsx("img",{src:U,alt:`${N.score} points, ${N.delivered} gifts, ${N.towns} towns`})}),$t.jsxs("nav",{children:[$t.jsx("button",{onClick:()=>{i.current.restart(),z(!1)},children:"Fly again"}),U&&$t.jsx("a",{className:"ghost",href:U,download:`night-sleigh-${du}.jpg`,children:"Save card"}),$t.jsx("button",{className:"ghost",onClick:G,children:C?"Link copied":"Copy today's link"})]})]}),S&&$t.jsxs("footer",{className:"hud keys",children:[$t.jsxs("span",{children:[$t.jsx("kbd",{children:"A"}),$t.jsx("kbd",{children:"D"})," turn"]}),$t.jsxs("span",{children:[$t.jsx("kbd",{children:"W"}),$t.jsx("kbd",{children:"S"})," climb · dive"]}),$t.jsxs("span",{children:[$t.jsx("kbd",{children:"Shift"})," boost"]}),$t.jsxs("span",{children:[$t.jsx("kbd",{children:"Space"})," drop a gift into the golden ring"]}),$t.jsxs("span",{className:"dim",children:[Math.round(u.speed??0)," m/s · ",Math.round(u.fps??0)," fps · Rust ",(u.cost??0).toFixed(2)," ms"]})]}),S&&$t.jsx("button",{className:"mute",onClick:()=>A(i.current.mute()),children:M?"Sound off":"Sound on"}),!S&&$t.jsxs("div",{className:`menu ${u.ready?"ready":""} ${m}`,children:[$t.jsxs("header",{children:[$t.jsx("h1",{children:"Night Sleigh"}),$t.jsx("p",{children:"Three minutes until sunrise. Three rings in every town."})]}),$t.jsxs("footer",{children:[$t.jsx("button",{className:"fly",disabled:!u.ready,onClick:D,children:u.ready?"Fly":"Waking the reindeer…"}),hy?$t.jsxs("div",{className:"hints",children:[$t.jsx("span",{children:"Tilt to steer"}),$t.jsx("span",{children:"Tap to drop a gift"}),$t.jsx("span",{children:"Hold to boost"})]}):$t.jsxs("div",{className:"hints",children:[$t.jsxs("span",{children:[$t.jsx("kbd",{children:"A"}),$t.jsx("kbd",{children:"D"}),"turn"]}),$t.jsxs("span",{children:[$t.jsx("kbd",{children:"W"}),$t.jsx("kbd",{children:"S"}),"climb · dive"]}),$t.jsxs("span",{children:[$t.jsx("kbd",{children:"Shift"}),"boost"]}),$t.jsxs("span",{children:[$t.jsx("kbd",{children:"Space"}),"drop a gift"]})]}),$t.jsxs("nav",{children:[$t.jsxs("a",{className:"chip",href:fy(cy),target:"_blank",rel:"noreferrer",children:[$t.jsxs("b",{children:["★ ",b??"Star"]}),"Vooya on GitHub"]}),$t.jsxs("a",{className:"chip",href:fy([UD,"blob","main","src","Flight.rs"].join("/")),target:"_blank",rel:"noreferrer",children:["This whole world is one Rust file",$t.jsx("b",{children:"read it →"})]})]}),$t.jsxs("small",{children:["World ",du," · everyone flies the same land today"]})]})]}),v&&$t.jsx("div",{className:"mist",onAnimationEnd:()=>_(!1)})]})}cE.createRoot(document.getElementById("root")).render($t.jsx(PD,{}));
