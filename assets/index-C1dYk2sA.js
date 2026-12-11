(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))l(c);new MutationObserver(c=>{for(const m of c)if(m.type==="childList")for(const f of m.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&l(f)}).observe(document,{childList:!0,subtree:!0});function o(c){const m={};return c.integrity&&(m.integrity=c.integrity),c.referrerPolicy&&(m.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?m.credentials="include":c.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function l(c){if(c.ep)return;c.ep=!0;const m=o(c);fetch(c.href,m)}})();var Ku={exports:{}},cs={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function mv(){if(v0)return cs;v0=1;var a=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function o(l,c,m){var f=null;if(m!==void 0&&(f=""+m),c.key!==void 0&&(f=""+c.key),"key"in c){m={};for(var p in c)p!=="key"&&(m[p]=c[p])}else m=c;return c=m.ref,{$$typeof:a,type:l,key:f,ref:c!==void 0?c:null,props:m}}return cs.Fragment=s,cs.jsx=o,cs.jsxs=o,cs}var b0;function pv(){return b0||(b0=1,Ku.exports=mv()),Ku.exports}var d=pv(),Gu={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S0;function gv(){if(S0)return ce;S0=1;var a=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),f=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),S=Symbol.iterator;function j(w){return w===null||typeof w!="object"?null:(w=S&&w[S]||w["@@iterator"],typeof w=="function"?w:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},O=Object.assign,z={};function V(w,H,D){this.props=w,this.context=H,this.refs=z,this.updater=D||A}V.prototype.isReactComponent={},V.prototype.setState=function(w,H){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,H,"setState")},V.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function G(){}G.prototype=V.prototype;function K(w,H,D){this.props=w,this.context=H,this.refs=z,this.updater=D||A}var X=K.prototype=new G;X.constructor=K,O(X,V.prototype),X.isPureReactComponent=!0;var W=Array.isArray;function le(){}var F={H:null,A:null,T:null,S:null},J=Object.prototype.hasOwnProperty;function U(w,H,D){var Z=D.ref;return{$$typeof:a,type:w,key:H,ref:Z!==void 0?Z:null,props:D}}function Q(w,H){return U(w.type,H,w.props)}function I(w){return typeof w=="object"&&w!==null&&w.$$typeof===a}function se(w){var H={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(D){return H[D]})}var Me=/\/+/g;function Re(w,H){return typeof w=="object"&&w!==null&&w.key!=null?se(""+w.key):H.toString(36)}function _e(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(le,le):(w.status="pending",w.then(function(H){w.status==="pending"&&(w.status="fulfilled",w.value=H)},function(H){w.status==="pending"&&(w.status="rejected",w.reason=H)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function B(w,H,D,Z,ne){var re=typeof w;(re==="undefined"||re==="boolean")&&(w=null);var be=!1;if(w===null)be=!0;else switch(re){case"bigint":case"string":case"number":be=!0;break;case"object":switch(w.$$typeof){case a:case s:be=!0;break;case b:return be=w._init,B(be(w._payload),H,D,Z,ne)}}if(be)return ne=ne(w),be=Z===""?"."+Re(w,0):Z,W(ne)?(D="",be!=null&&(D=be.replace(Me,"$&/")+"/"),B(ne,H,D,"",function(yi){return yi})):ne!=null&&(I(ne)&&(ne=Q(ne,D+(ne.key==null||w&&w.key===ne.key?"":(""+ne.key).replace(Me,"$&/")+"/")+be)),H.push(ne)),1;be=0;var ot=Z===""?".":Z+":";if(W(w))for(var qe=0;qe<w.length;qe++)Z=w[qe],re=ot+Re(Z,qe),be+=B(Z,H,D,re,ne);else if(qe=j(w),typeof qe=="function")for(w=qe.call(w),qe=0;!(Z=w.next()).done;)Z=Z.value,re=ot+Re(Z,qe++),be+=B(Z,H,D,re,ne);else if(re==="object"){if(typeof w.then=="function")return B(_e(w),H,D,Z,ne);throw H=String(w),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return be}function $(w,H,D){if(w==null)return w;var Z=[],ne=0;return B(w,Z,"","",function(re){return H.call(D,re,ne++)}),Z}function P(w){if(w._status===-1){var H=w._result;H=H(),H.then(function(D){(w._status===0||w._status===-1)&&(w._status=1,w._result=D)},function(D){(w._status===0||w._status===-1)&&(w._status=2,w._result=D)}),w._status===-1&&(w._status=0,w._result=H)}if(w._status===1)return w._result.default;throw w._result}var ue=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)},me={map:$,forEach:function(w,H,D){$(w,function(){H.apply(this,arguments)},D)},count:function(w){var H=0;return $(w,function(){H++}),H},toArray:function(w){return $(w,function(H){return H})||[]},only:function(w){if(!I(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ce.Activity=v,ce.Children=me,ce.Component=V,ce.Fragment=o,ce.Profiler=c,ce.PureComponent=K,ce.StrictMode=l,ce.Suspense=y,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,ce.__COMPILER_RUNTIME={__proto__:null,c:function(w){return F.H.useMemoCache(w)}},ce.cache=function(w){return function(){return w.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(w,H,D){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var Z=O({},w.props),ne=w.key;if(H!=null)for(re in H.key!==void 0&&(ne=""+H.key),H)!J.call(H,re)||re==="key"||re==="__self"||re==="__source"||re==="ref"&&H.ref===void 0||(Z[re]=H[re]);var re=arguments.length-2;if(re===1)Z.children=D;else if(1<re){for(var be=Array(re),ot=0;ot<re;ot++)be[ot]=arguments[ot+2];Z.children=be}return U(w.type,ne,Z)},ce.createContext=function(w){return w={$$typeof:f,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:m,_context:w},w},ce.createElement=function(w,H,D){var Z,ne={},re=null;if(H!=null)for(Z in H.key!==void 0&&(re=""+H.key),H)J.call(H,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ne[Z]=H[Z]);var be=arguments.length-2;if(be===1)ne.children=D;else if(1<be){for(var ot=Array(be),qe=0;qe<be;qe++)ot[qe]=arguments[qe+2];ne.children=ot}if(w&&w.defaultProps)for(Z in be=w.defaultProps,be)ne[Z]===void 0&&(ne[Z]=be[Z]);return U(w,re,ne)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(w){return{$$typeof:p,render:w}},ce.isValidElement=I,ce.lazy=function(w){return{$$typeof:b,_payload:{_status:-1,_result:w},_init:P}},ce.memo=function(w,H){return{$$typeof:g,type:w,compare:H===void 0?null:H}},ce.startTransition=function(w){var H=F.T,D={};F.T=D;try{var Z=w(),ne=F.S;ne!==null&&ne(D,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(le,ue)}catch(re){ue(re)}finally{H!==null&&D.types!==null&&(H.types=D.types),F.T=H}},ce.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},ce.use=function(w){return F.H.use(w)},ce.useActionState=function(w,H,D){return F.H.useActionState(w,H,D)},ce.useCallback=function(w,H){return F.H.useCallback(w,H)},ce.useContext=function(w){return F.H.useContext(w)},ce.useDebugValue=function(){},ce.useDeferredValue=function(w,H){return F.H.useDeferredValue(w,H)},ce.useEffect=function(w,H){return F.H.useEffect(w,H)},ce.useEffectEvent=function(w){return F.H.useEffectEvent(w)},ce.useId=function(){return F.H.useId()},ce.useImperativeHandle=function(w,H,D){return F.H.useImperativeHandle(w,H,D)},ce.useInsertionEffect=function(w,H){return F.H.useInsertionEffect(w,H)},ce.useLayoutEffect=function(w,H){return F.H.useLayoutEffect(w,H)},ce.useMemo=function(w,H){return F.H.useMemo(w,H)},ce.useOptimistic=function(w,H){return F.H.useOptimistic(w,H)},ce.useReducer=function(w,H,D){return F.H.useReducer(w,H,D)},ce.useRef=function(w){return F.H.useRef(w)},ce.useState=function(w){return F.H.useState(w)},ce.useSyncExternalStore=function(w,H,D){return F.H.useSyncExternalStore(w,H,D)},ce.useTransition=function(){return F.H.useTransition()},ce.version="19.2.7",ce}var k0;function Hc(){return k0||(k0=1,Gu.exports=gv()),Gu.exports}var Y=Hc(),Xu={exports:{}},ds={},Qu={exports:{}},Zu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A0;function yv(){return A0||(A0=1,(function(a){function s(B,$){var P=B.length;B.push($);e:for(;0<P;){var ue=P-1>>>1,me=B[ue];if(0<c(me,$))B[ue]=$,B[P]=me,P=ue;else break e}}function o(B){return B.length===0?null:B[0]}function l(B){if(B.length===0)return null;var $=B[0],P=B.pop();if(P!==$){B[0]=P;e:for(var ue=0,me=B.length,w=me>>>1;ue<w;){var H=2*(ue+1)-1,D=B[H],Z=H+1,ne=B[Z];if(0>c(D,P))Z<me&&0>c(ne,D)?(B[ue]=ne,B[Z]=P,ue=Z):(B[ue]=D,B[H]=P,ue=H);else if(Z<me&&0>c(ne,P))B[ue]=ne,B[Z]=P,ue=Z;else break e}}return $}function c(B,$){var P=B.sortIndex-$.sortIndex;return P!==0?P:B.id-$.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;a.unstable_now=function(){return m.now()}}else{var f=Date,p=f.now();a.unstable_now=function(){return f.now()-p}}var y=[],g=[],b=1,v=null,S=3,j=!1,A=!1,O=!1,z=!1,V=typeof setTimeout=="function"?setTimeout:null,G=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate<"u"?setImmediate:null;function X(B){for(var $=o(g);$!==null;){if($.callback===null)l(g);else if($.startTime<=B)l(g),$.sortIndex=$.expirationTime,s(y,$);else break;$=o(g)}}function W(B){if(O=!1,X(B),!A)if(o(y)!==null)A=!0,le||(le=!0,se());else{var $=o(g);$!==null&&_e(W,$.startTime-B)}}var le=!1,F=-1,J=5,U=-1;function Q(){return z?!0:!(a.unstable_now()-U<J)}function I(){if(z=!1,le){var B=a.unstable_now();U=B;var $=!0;try{e:{A=!1,O&&(O=!1,G(F),F=-1),j=!0;var P=S;try{t:{for(X(B),v=o(y);v!==null&&!(v.expirationTime>B&&Q());){var ue=v.callback;if(typeof ue=="function"){v.callback=null,S=v.priorityLevel;var me=ue(v.expirationTime<=B);if(B=a.unstable_now(),typeof me=="function"){v.callback=me,X(B),$=!0;break t}v===o(y)&&l(y),X(B)}else l(y);v=o(y)}if(v!==null)$=!0;else{var w=o(g);w!==null&&_e(W,w.startTime-B),$=!1}}break e}finally{v=null,S=P,j=!1}$=void 0}}finally{$?se():le=!1}}}var se;if(typeof K=="function")se=function(){K(I)};else if(typeof MessageChannel<"u"){var Me=new MessageChannel,Re=Me.port2;Me.port1.onmessage=I,se=function(){Re.postMessage(null)}}else se=function(){V(I,0)};function _e(B,$){F=V(function(){B(a.unstable_now())},$)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(B){B.callback=null},a.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):J=0<B?Math.floor(1e3/B):5},a.unstable_getCurrentPriorityLevel=function(){return S},a.unstable_next=function(B){switch(S){case 1:case 2:case 3:var $=3;break;default:$=S}var P=S;S=$;try{return B()}finally{S=P}},a.unstable_requestPaint=function(){z=!0},a.unstable_runWithPriority=function(B,$){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var P=S;S=B;try{return $()}finally{S=P}},a.unstable_scheduleCallback=function(B,$,P){var ue=a.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?ue+P:ue):P=ue,B){case 1:var me=-1;break;case 2:me=250;break;case 5:me=1073741823;break;case 4:me=1e4;break;default:me=5e3}return me=P+me,B={id:b++,callback:$,priorityLevel:B,startTime:P,expirationTime:me,sortIndex:-1},P>ue?(B.sortIndex=P,s(g,B),o(y)===null&&B===o(g)&&(O?(G(F),F=-1):O=!0,_e(W,P-ue))):(B.sortIndex=me,s(y,B),A||j||(A=!0,le||(le=!0,se()))),B},a.unstable_shouldYield=Q,a.unstable_wrapCallback=function(B){var $=S;return function(){var P=S;S=$;try{return B.apply(this,arguments)}finally{S=P}}}})(Zu)),Zu}var w0;function xv(){return w0||(w0=1,Qu.exports=yv()),Qu.exports}var Fu={exports:{}},lt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T0;function vv(){if(T0)return lt;T0=1;var a=Hc();function s(y){var g="https://react.dev/errors/"+y;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)g+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+y+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(){}var l={d:{f:o,r:function(){throw Error(s(522))},D:o,C:o,L:o,m:o,X:o,S:o,M:o},p:0,findDOMNode:null},c=Symbol.for("react.portal");function m(y,g,b){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:v==null?null:""+v,children:y,containerInfo:g,implementation:b}}var f=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(y,g){if(y==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=l,lt.createPortal=function(y,g){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(s(299));return m(y,g,null,b)},lt.flushSync=function(y){var g=f.T,b=l.p;try{if(f.T=null,l.p=2,y)return y()}finally{f.T=g,l.p=b,l.d.f()}},lt.preconnect=function(y,g){typeof y=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,l.d.C(y,g))},lt.prefetchDNS=function(y){typeof y=="string"&&l.d.D(y)},lt.preinit=function(y,g){if(typeof y=="string"&&g&&typeof g.as=="string"){var b=g.as,v=p(b,g.crossOrigin),S=typeof g.integrity=="string"?g.integrity:void 0,j=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;b==="style"?l.d.S(y,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:v,integrity:S,fetchPriority:j}):b==="script"&&l.d.X(y,{crossOrigin:v,integrity:S,fetchPriority:j,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},lt.preinitModule=function(y,g){if(typeof y=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var b=p(g.as,g.crossOrigin);l.d.M(y,{crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0})}}else g==null&&l.d.M(y)},lt.preload=function(y,g){if(typeof y=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var b=g.as,v=p(b,g.crossOrigin);l.d.L(y,b,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},lt.preloadModule=function(y,g){if(typeof y=="string")if(g){var b=p(g.as,g.crossOrigin);l.d.m(y,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0})}else l.d.m(y)},lt.requestFormReset=function(y){l.d.r(y)},lt.unstable_batchedUpdates=function(y,g){return y(g)},lt.useFormState=function(y,g,b){return f.H.useFormState(y,g,b)},lt.useFormStatus=function(){return f.H.useHostTransitionStatus()},lt.version="19.2.7",lt}var E0;function bv(){if(E0)return Fu.exports;E0=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(s){console.error(s)}}return a(),Fu.exports=vv(),Fu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j0;function Sv(){if(j0)return ds;j0=1;var a=xv(),s=Hc(),o=bv();function l(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function f(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function p(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y(e){if(m(e)!==e)throw Error(l(188))}function g(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(l(188));return t!==e?null:e}for(var n=e,i=t;;){var r=n.return;if(r===null)break;var u=r.alternate;if(u===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===u.child){for(u=r.child;u;){if(u===n)return y(r),e;if(u===i)return y(r),t;u=u.sibling}throw Error(l(188))}if(n.return!==i.return)n=r,i=u;else{for(var h=!1,x=r.child;x;){if(x===n){h=!0,n=r,i=u;break}if(x===i){h=!0,i=r,n=u;break}x=x.sibling}if(!h){for(x=u.child;x;){if(x===n){h=!0,n=u,i=r;break}if(x===i){h=!0,i=u,n=r;break}x=x.sibling}if(!h)throw Error(l(189))}}if(n.alternate!==i)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?e:t}function b(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=b(e),t!==null)return t;e=e.sibling}return null}var v=Object.assign,S=Symbol.for("react.element"),j=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),K=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),Q=Symbol.for("react.memo_cache_sentinel"),I=Symbol.iterator;function se(e){return e===null||typeof e!="object"?null:(e=I&&e[I]||e["@@iterator"],typeof e=="function"?e:null)}var Me=Symbol.for("react.client.reference");function Re(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case O:return"Fragment";case V:return"Profiler";case z:return"StrictMode";case W:return"Suspense";case le:return"SuspenseList";case U:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case A:return"Portal";case K:return e.displayName||"Context";case G:return(e._context.displayName||"Context")+".Consumer";case X:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case F:return t=e.displayName||null,t!==null?t:Re(e.type)||"Memo";case J:t=e._payload,e=e._init;try{return Re(e(t))}catch{}}return null}var _e=Array.isArray,B=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P={pending:!1,data:null,method:null,action:null},ue=[],me=-1;function w(e){return{current:e}}function H(e){0>me||(e.current=ue[me],ue[me]=null,me--)}function D(e,t){me++,ue[me]=e.current,e.current=t}var Z=w(null),ne=w(null),re=w(null),be=w(null);function ot(e,t){switch(D(re,t),D(ne,e),D(Z,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ym(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ym(t),e=Km(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}H(Z),D(Z,e)}function qe(){H(Z),H(ne),H(re)}function yi(e){e.memoizedState!==null&&D(be,e);var t=Z.current,n=Km(t,e.type);t!==n&&(D(ne,e),D(Z,n))}function Ns(e){ne.current===e&&(H(Z),H(ne)),be.current===e&&(H(be),ls._currentValue=P)}var To,yd;function In(e){if(To===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);To=t&&t[1]||"",yd=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+To+e+yd}var Eo=!1;function jo(e,t){if(!e||Eo)return"";Eo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var q=function(){throw Error()};if(Object.defineProperty(q.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(q,[])}catch(R){var C=R}Reflect.construct(e,[],q)}else{try{q.call()}catch(R){C=R}e.call(q.prototype)}}else{try{throw Error()}catch(R){C=R}(q=e())&&typeof q.catch=="function"&&q.catch(function(){})}}catch(R){if(R&&C&&typeof R.stack=="string")return[R.stack,C.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=i.DetermineComponentFrameRoot(),h=u[0],x=u[1];if(h&&x){var k=h.split(`
`),M=x.split(`
`);for(r=i=0;i<k.length&&!k[i].includes("DetermineComponentFrameRoot");)i++;for(;r<M.length&&!M[r].includes("DetermineComponentFrameRoot");)r++;if(i===k.length||r===M.length)for(i=k.length-1,r=M.length-1;1<=i&&0<=r&&k[i]!==M[r];)r--;for(;1<=i&&0<=r;i--,r--)if(k[i]!==M[r]){if(i!==1||r!==1)do if(i--,r--,0>r||k[i]!==M[r]){var _=`
`+k[i].replace(" at new "," at ");return e.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",e.displayName)),_}while(1<=i&&0<=r);break}}}finally{Eo=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?In(n):""}function Xy(e,t){switch(e.tag){case 26:case 27:case 5:return In(e.type);case 16:return In("Lazy");case 13:return e.child!==t&&t!==null?In("Suspense Fallback"):In("Suspense");case 19:return In("SuspenseList");case 0:case 15:return jo(e.type,!1);case 11:return jo(e.type.render,!1);case 1:return jo(e.type,!0);case 31:return In("Activity");default:return""}}function xd(e){try{var t="",n=null;do t+=Xy(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var No=Object.prototype.hasOwnProperty,Mo=a.unstable_scheduleCallback,Co=a.unstable_cancelCallback,Qy=a.unstable_shouldYield,Zy=a.unstable_requestPaint,xt=a.unstable_now,Fy=a.unstable_getCurrentPriorityLevel,vd=a.unstable_ImmediatePriority,bd=a.unstable_UserBlockingPriority,Ms=a.unstable_NormalPriority,Jy=a.unstable_LowPriority,Sd=a.unstable_IdlePriority,$y=a.log,Iy=a.unstable_setDisableYieldValue,xi=null,vt=null;function Sn(e){if(typeof $y=="function"&&Iy(e),vt&&typeof vt.setStrictMode=="function")try{vt.setStrictMode(xi,e)}catch{}}var bt=Math.clz32?Math.clz32:e1,Py=Math.log,Wy=Math.LN2;function e1(e){return e>>>=0,e===0?32:31-(Py(e)/Wy|0)|0}var Cs=256,Os=262144,Ds=4194304;function Pn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Rs(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var r=0,u=e.suspendedLanes,h=e.pingedLanes;e=e.warmLanes;var x=i&134217727;return x!==0?(i=x&~u,i!==0?r=Pn(i):(h&=x,h!==0?r=Pn(h):n||(n=x&~e,n!==0&&(r=Pn(n))))):(x=i&~u,x!==0?r=Pn(x):h!==0?r=Pn(h):n||(n=i&~e,n!==0&&(r=Pn(n)))),r===0?0:t!==0&&t!==r&&(t&u)===0&&(u=r&-r,n=t&-t,u>=n||u===32&&(n&4194048)!==0)?t:r}function vi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function t1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kd(){var e=Ds;return Ds<<=1,(Ds&62914560)===0&&(Ds=4194304),e}function Oo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function bi(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function n1(e,t,n,i,r,u){var h=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var x=e.entanglements,k=e.expirationTimes,M=e.hiddenUpdates;for(n=h&~n;0<n;){var _=31-bt(n),q=1<<_;x[_]=0,k[_]=-1;var C=M[_];if(C!==null)for(M[_]=null,_=0;_<C.length;_++){var R=C[_];R!==null&&(R.lane&=-536870913)}n&=~q}i!==0&&Ad(e,i,0),u!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=u&~(h&~t))}function Ad(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-bt(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function wd(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-bt(n),r=1<<i;r&t|e[i]&t&&(e[i]|=t),n&=~r}}function Td(e,t){var n=t&-t;return n=(n&42)!==0?1:Do(n),(n&(e.suspendedLanes|t))!==0?0:n}function Do(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ro(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ed(){var e=$.p;return e!==0?e:(e=window.event,e===void 0?32:f0(e.type))}function jd(e,t){var n=$.p;try{return $.p=e,t()}finally{$.p=n}}var kn=Math.random().toString(36).slice(2),We="__reactFiber$"+kn,dt="__reactProps$"+kn,wa="__reactContainer$"+kn,zo="__reactEvents$"+kn,a1="__reactListeners$"+kn,i1="__reactHandles$"+kn,Nd="__reactResources$"+kn,Si="__reactMarker$"+kn;function Bo(e){delete e[We],delete e[dt],delete e[zo],delete e[a1],delete e[i1]}function Ta(e){var t=e[We];if(t)return t;for(var n=e.parentNode;n;){if(t=n[wa]||n[We]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=$m(e);e!==null;){if(n=e[We])return n;e=$m(e)}return t}e=n,n=e.parentNode}return null}function Ea(e){if(e=e[We]||e[wa]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ki(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(l(33))}function ja(e){var t=e[Nd];return t||(t=e[Nd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ie(e){e[Si]=!0}var Md=new Set,Cd={};function Wn(e,t){Na(e,t),Na(e+"Capture",t)}function Na(e,t){for(Cd[e]=t,e=0;e<t.length;e++)Md.add(t[e])}var s1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Od={},Dd={};function l1(e){return No.call(Dd,e)?!0:No.call(Od,e)?!1:s1.test(e)?Dd[e]=!0:(Od[e]=!0,!1)}function zs(e,t,n){if(l1(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Bs(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function tn(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}function Mt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Rd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function o1(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var r=i.get,u=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(h){n=""+h,u.call(this,h)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(h){n=""+h},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Uo(e){if(!e._valueTracker){var t=Rd(e)?"checked":"value";e._valueTracker=o1(e,t,""+e[t])}}function zd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Rd(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function Us(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var r1=/[\n"\\]/g;function Ct(e){return e.replace(r1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function _o(e,t,n,i,r,u,h,x){e.name="",h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?e.type=h:e.removeAttribute("type"),t!=null?h==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Mt(t)):e.value!==""+Mt(t)&&(e.value=""+Mt(t)):h!=="submit"&&h!=="reset"||e.removeAttribute("value"),t!=null?Lo(e,h,Mt(t)):n!=null?Lo(e,h,Mt(n)):i!=null&&e.removeAttribute("value"),r==null&&u!=null&&(e.defaultChecked=!!u),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.name=""+Mt(x):e.removeAttribute("name")}function Bd(e,t,n,i,r,u,h,x){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){Uo(e);return}n=n!=null?""+Mt(n):"",t=t!=null?""+Mt(t):n,x||t===e.value||(e.value=t),e.defaultValue=t}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=x?e.checked:!!i,e.defaultChecked=!!i,h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.name=h),Uo(e)}function Lo(e,t,n){t==="number"&&Us(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Ma(e,t,n,i){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Mt(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,i&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Ud(e,t,n){if(t!=null&&(t=""+Mt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Mt(n):""}function _d(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(l(92));if(_e(i)){if(1<i.length)throw Error(l(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=Mt(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Uo(e)}function Ca(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var u1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ld(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||u1.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Vd(e,t,n){if(t!=null&&typeof t!="object")throw Error(l(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var r in t)i=t[r],t.hasOwnProperty(r)&&n[r]!==i&&Ld(e,r,i)}else for(var u in t)t.hasOwnProperty(u)&&Ld(e,u,t[u])}function Vo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var c1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),d1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _s(e){return d1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function nn(){}var Ho=null;function qo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Oa=null,Da=null;function Hd(e){var t=Ea(e);if(t&&(e=t.stateNode)){var n=e[dt]||null;e:switch(e=t.stateNode,t.type){case"input":if(_o(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ct(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var r=i[dt]||null;if(!r)throw Error(l(90));_o(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&zd(i)}break e;case"textarea":Ud(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ma(e,!!n.multiple,t,!1)}}}var Yo=!1;function qd(e,t,n){if(Yo)return e(t,n);Yo=!0;try{var i=e(t);return i}finally{if(Yo=!1,(Oa!==null||Da!==null)&&(wl(),Oa&&(t=Oa,e=Da,Da=Oa=null,Hd(t),e)))for(t=0;t<e.length;t++)Hd(e[t])}}function Ai(e,t){var n=e.stateNode;if(n===null)return null;var i=n[dt]||null;if(i===null)return null;n=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(l(231,t,typeof n));return n}var an=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ko=!1;if(an)try{var wi={};Object.defineProperty(wi,"passive",{get:function(){Ko=!0}}),window.addEventListener("test",wi,wi),window.removeEventListener("test",wi,wi)}catch{Ko=!1}var An=null,Go=null,Ls=null;function Yd(){if(Ls)return Ls;var e,t=Go,n=t.length,i,r="value"in An?An.value:An.textContent,u=r.length;for(e=0;e<n&&t[e]===r[e];e++);var h=n-e;for(i=1;i<=h&&t[n-i]===r[u-i];i++);return Ls=r.slice(e,1<i?1-i:void 0)}function Vs(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hs(){return!0}function Kd(){return!1}function ft(e){function t(n,i,r,u,h){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=u,this.target=h,this.currentTarget=null;for(var x in e)e.hasOwnProperty(x)&&(n=e[x],this[x]=n?n(u):u[x]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Hs:Kd,this.isPropagationStopped=Kd,this}return v(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Hs)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Hs)},persist:function(){},isPersistent:Hs}),t}var ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qs=ft(ea),Ti=v({},ea,{view:0,detail:0}),f1=ft(Ti),Xo,Qo,Ei,Ys=v({},Ti,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ei&&(Ei&&e.type==="mousemove"?(Xo=e.screenX-Ei.screenX,Qo=e.screenY-Ei.screenY):Qo=Xo=0,Ei=e),Xo)},movementY:function(e){return"movementY"in e?e.movementY:Qo}}),Gd=ft(Ys),h1=v({},Ys,{dataTransfer:0}),m1=ft(h1),p1=v({},Ti,{relatedTarget:0}),Zo=ft(p1),g1=v({},ea,{animationName:0,elapsedTime:0,pseudoElement:0}),y1=ft(g1),x1=v({},ea,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),v1=ft(x1),b1=v({},ea,{data:0}),Xd=ft(b1),S1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},k1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},A1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function w1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=A1[e])?!!t[e]:!1}function Fo(){return w1}var T1=v({},Ti,{key:function(e){if(e.key){var t=S1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Vs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?k1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fo,charCode:function(e){return e.type==="keypress"?Vs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Vs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),E1=ft(T1),j1=v({},Ys,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qd=ft(j1),N1=v({},Ti,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fo}),M1=ft(N1),C1=v({},ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),O1=ft(C1),D1=v({},Ys,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),R1=ft(D1),z1=v({},ea,{newState:0,oldState:0}),B1=ft(z1),U1=[9,13,27,32],Jo=an&&"CompositionEvent"in window,ji=null;an&&"documentMode"in document&&(ji=document.documentMode);var _1=an&&"TextEvent"in window&&!ji,Zd=an&&(!Jo||ji&&8<ji&&11>=ji),Fd=" ",Jd=!1;function $d(e,t){switch(e){case"keyup":return U1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Id(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ra=!1;function L1(e,t){switch(e){case"compositionend":return Id(t);case"keypress":return t.which!==32?null:(Jd=!0,Fd);case"textInput":return e=t.data,e===Fd&&Jd?null:e;default:return null}}function V1(e,t){if(Ra)return e==="compositionend"||!Jo&&$d(e,t)?(e=Yd(),Ls=Go=An=null,Ra=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Zd&&t.locale!=="ko"?null:t.data;default:return null}}var H1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!H1[e.type]:t==="textarea"}function Wd(e,t,n,i){Oa?Da?Da.push(i):Da=[i]:Oa=i,t=Ol(t,"onChange"),0<t.length&&(n=new qs("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Ni=null,Mi=null;function q1(e){Um(e,0)}function Ks(e){var t=ki(e);if(zd(t))return e}function ef(e,t){if(e==="change")return t}var tf=!1;if(an){var $o;if(an){var Io="oninput"in document;if(!Io){var nf=document.createElement("div");nf.setAttribute("oninput","return;"),Io=typeof nf.oninput=="function"}$o=Io}else $o=!1;tf=$o&&(!document.documentMode||9<document.documentMode)}function af(){Ni&&(Ni.detachEvent("onpropertychange",sf),Mi=Ni=null)}function sf(e){if(e.propertyName==="value"&&Ks(Mi)){var t=[];Wd(t,Mi,e,qo(e)),qd(q1,t)}}function Y1(e,t,n){e==="focusin"?(af(),Ni=t,Mi=n,Ni.attachEvent("onpropertychange",sf)):e==="focusout"&&af()}function K1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ks(Mi)}function G1(e,t){if(e==="click")return Ks(t)}function X1(e,t){if(e==="input"||e==="change")return Ks(t)}function Q1(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var St=typeof Object.is=="function"?Object.is:Q1;function Ci(e,t){if(St(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!No.call(t,r)||!St(e[r],t[r]))return!1}return!0}function lf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function of(e,t){var n=lf(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=lf(n)}}function rf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?rf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function uf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Us(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Us(e.document)}return t}function Po(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Z1=an&&"documentMode"in document&&11>=document.documentMode,za=null,Wo=null,Oi=null,er=!1;function cf(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;er||za==null||za!==Us(i)||(i=za,"selectionStart"in i&&Po(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Oi&&Ci(Oi,i)||(Oi=i,i=Ol(Wo,"onSelect"),0<i.length&&(t=new qs("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=za)))}function ta(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ba={animationend:ta("Animation","AnimationEnd"),animationiteration:ta("Animation","AnimationIteration"),animationstart:ta("Animation","AnimationStart"),transitionrun:ta("Transition","TransitionRun"),transitionstart:ta("Transition","TransitionStart"),transitioncancel:ta("Transition","TransitionCancel"),transitionend:ta("Transition","TransitionEnd")},tr={},df={};an&&(df=document.createElement("div").style,"AnimationEvent"in window||(delete Ba.animationend.animation,delete Ba.animationiteration.animation,delete Ba.animationstart.animation),"TransitionEvent"in window||delete Ba.transitionend.transition);function na(e){if(tr[e])return tr[e];if(!Ba[e])return e;var t=Ba[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in df)return tr[e]=t[n];return e}var ff=na("animationend"),hf=na("animationiteration"),mf=na("animationstart"),F1=na("transitionrun"),J1=na("transitionstart"),$1=na("transitioncancel"),pf=na("transitionend"),gf=new Map,nr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nr.push("scrollEnd");function qt(e,t){gf.set(e,t),Wn(t,[e])}var Gs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ot=[],Ua=0,ar=0;function Xs(){for(var e=Ua,t=ar=Ua=0;t<e;){var n=Ot[t];Ot[t++]=null;var i=Ot[t];Ot[t++]=null;var r=Ot[t];Ot[t++]=null;var u=Ot[t];if(Ot[t++]=null,i!==null&&r!==null){var h=i.pending;h===null?r.next=r:(r.next=h.next,h.next=r),i.pending=r}u!==0&&yf(n,r,u)}}function Qs(e,t,n,i){Ot[Ua++]=e,Ot[Ua++]=t,Ot[Ua++]=n,Ot[Ua++]=i,ar|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function ir(e,t,n,i){return Qs(e,t,n,i),Zs(e)}function aa(e,t){return Qs(e,null,null,t),Zs(e)}function yf(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var r=!1,u=e.return;u!==null;)u.childLanes|=n,i=u.alternate,i!==null&&(i.childLanes|=n),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(r=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,r&&t!==null&&(r=31-bt(n),e=u.hiddenUpdates,i=e[r],i===null?e[r]=[t]:i.push(t),t.lane=n|536870912),u):null}function Zs(e){if(50<Wi)throw Wi=0,hu=null,Error(l(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var _a={};function I1(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kt(e,t,n,i){return new I1(e,t,n,i)}function sr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sn(e,t){var n=e.alternate;return n===null?(n=kt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function xf(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Fs(e,t,n,i,r,u){var h=0;if(i=e,typeof e=="function")sr(e)&&(h=1);else if(typeof e=="string")h=nv(e,n,Z.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case U:return e=kt(31,n,t,r),e.elementType=U,e.lanes=u,e;case O:return ia(n.children,r,u,t);case z:h=8,r|=24;break;case V:return e=kt(12,n,t,r|2),e.elementType=V,e.lanes=u,e;case W:return e=kt(13,n,t,r),e.elementType=W,e.lanes=u,e;case le:return e=kt(19,n,t,r),e.elementType=le,e.lanes=u,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case K:h=10;break e;case G:h=9;break e;case X:h=11;break e;case F:h=14;break e;case J:h=16,i=null;break e}h=29,n=Error(l(130,e===null?"null":typeof e,"")),i=null}return t=kt(h,n,t,r),t.elementType=e,t.type=i,t.lanes=u,t}function ia(e,t,n,i){return e=kt(7,e,i,t),e.lanes=n,e}function lr(e,t,n){return e=kt(6,e,null,t),e.lanes=n,e}function vf(e){var t=kt(18,null,null,0);return t.stateNode=e,t}function or(e,t,n){return t=kt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var bf=new WeakMap;function Dt(e,t){if(typeof e=="object"&&e!==null){var n=bf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:xd(t)},bf.set(e,t),t)}return{value:e,source:t,stack:xd(t)}}var La=[],Va=0,Js=null,Di=0,Rt=[],zt=0,wn=null,Zt=1,Ft="";function ln(e,t){La[Va++]=Di,La[Va++]=Js,Js=e,Di=t}function Sf(e,t,n){Rt[zt++]=Zt,Rt[zt++]=Ft,Rt[zt++]=wn,wn=e;var i=Zt;e=Ft;var r=32-bt(i)-1;i&=~(1<<r),n+=1;var u=32-bt(t)+r;if(30<u){var h=r-r%5;u=(i&(1<<h)-1).toString(32),i>>=h,r-=h,Zt=1<<32-bt(t)+r|n<<r|i,Ft=u+e}else Zt=1<<u|n<<r|i,Ft=e}function rr(e){e.return!==null&&(ln(e,1),Sf(e,1,0))}function ur(e){for(;e===Js;)Js=La[--Va],La[Va]=null,Di=La[--Va],La[Va]=null;for(;e===wn;)wn=Rt[--zt],Rt[zt]=null,Ft=Rt[--zt],Rt[zt]=null,Zt=Rt[--zt],Rt[zt]=null}function kf(e,t){Rt[zt++]=Zt,Rt[zt++]=Ft,Rt[zt++]=wn,Zt=t.id,Ft=t.overflow,wn=e}var et=null,ze=null,ve=!1,Tn=null,Bt=!1,cr=Error(l(519));function En(e){var t=Error(l(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ri(Dt(t,e)),cr}function Af(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[We]=e,t[dt]=i,n){case"dialog":ge("cancel",t),ge("close",t);break;case"iframe":case"object":case"embed":ge("load",t);break;case"video":case"audio":for(n=0;n<ts.length;n++)ge(ts[n],t);break;case"source":ge("error",t);break;case"img":case"image":case"link":ge("error",t),ge("load",t);break;case"details":ge("toggle",t);break;case"input":ge("invalid",t),Bd(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ge("invalid",t);break;case"textarea":ge("invalid",t),_d(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||Hm(t.textContent,n)?(i.popover!=null&&(ge("beforetoggle",t),ge("toggle",t)),i.onScroll!=null&&ge("scroll",t),i.onScrollEnd!=null&&ge("scrollend",t),i.onClick!=null&&(t.onclick=nn),t=!0):t=!1,t||En(e,!0)}function wf(e){for(et=e.return;et;)switch(et.tag){case 5:case 31:case 13:Bt=!1;return;case 27:case 3:Bt=!0;return;default:et=et.return}}function Ha(e){if(e!==et)return!1;if(!ve)return wf(e),ve=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Nu(e.type,e.memoizedProps)),n=!n),n&&ze&&En(e),wf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));ze=Jm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));ze=Jm(e)}else t===27?(t=ze,Hn(e.type)?(e=Ru,Ru=null,ze=e):ze=t):ze=et?_t(e.stateNode.nextSibling):null;return!0}function sa(){ze=et=null,ve=!1}function dr(){var e=Tn;return e!==null&&(gt===null?gt=e:gt.push.apply(gt,e),Tn=null),e}function Ri(e){Tn===null?Tn=[e]:Tn.push(e)}var fr=w(null),la=null,on=null;function jn(e,t,n){D(fr,t._currentValue),t._currentValue=n}function rn(e){e._currentValue=fr.current,H(fr)}function hr(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function mr(e,t,n,i){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var u=r.dependencies;if(u!==null){var h=r.child;u=u.firstContext;e:for(;u!==null;){var x=u;u=r;for(var k=0;k<t.length;k++)if(x.context===t[k]){u.lanes|=n,x=u.alternate,x!==null&&(x.lanes|=n),hr(u.return,n,e),i||(h=null);break e}u=x.next}}else if(r.tag===18){if(h=r.return,h===null)throw Error(l(341));h.lanes|=n,u=h.alternate,u!==null&&(u.lanes|=n),hr(h,n,e),h=null}else h=r.child;if(h!==null)h.return=r;else for(h=r;h!==null;){if(h===e){h=null;break}if(r=h.sibling,r!==null){r.return=h.return,h=r;break}h=h.return}r=h}}function qa(e,t,n,i){e=null;for(var r=t,u=!1;r!==null;){if(!u){if((r.flags&524288)!==0)u=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var h=r.alternate;if(h===null)throw Error(l(387));if(h=h.memoizedProps,h!==null){var x=r.type;St(r.pendingProps.value,h.value)||(e!==null?e.push(x):e=[x])}}else if(r===be.current){if(h=r.alternate,h===null)throw Error(l(387));h.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(ls):e=[ls])}r=r.return}e!==null&&mr(t,e,n,i),t.flags|=262144}function $s(e){for(e=e.firstContext;e!==null;){if(!St(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function oa(e){la=e,on=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function tt(e){return Tf(la,e)}function Is(e,t){return la===null&&oa(e),Tf(e,t)}function Tf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},on===null){if(e===null)throw Error(l(308));on=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else on=on.next=t;return n}var P1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},W1=a.unstable_scheduleCallback,ex=a.unstable_NormalPriority,Ge={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pr(){return{controller:new P1,data:new Map,refCount:0}}function zi(e){e.refCount--,e.refCount===0&&W1(ex,function(){e.controller.abort()})}var Bi=null,gr=0,Ya=0,Ka=null;function tx(e,t){if(Bi===null){var n=Bi=[];gr=0,Ya=vu(),Ka={status:"pending",value:void 0,then:function(i){n.push(i)}}}return gr++,t.then(Ef,Ef),t}function Ef(){if(--gr===0&&Bi!==null){Ka!==null&&(Ka.status="fulfilled");var e=Bi;Bi=null,Ya=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function nx(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(i.status="rejected",i.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),i}var jf=B.S;B.S=function(e,t){cm=xt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&tx(e,t),jf!==null&&jf(e,t)};var ra=w(null);function yr(){var e=ra.current;return e!==null?e:Ce.pooledCache}function Ps(e,t){t===null?D(ra,ra.current):D(ra,t.pool)}function Nf(){var e=yr();return e===null?null:{parent:Ge._currentValue,pool:e}}var Ga=Error(l(460)),xr=Error(l(474)),Ws=Error(l(542)),el={then:function(){}};function Mf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Cf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(nn,nn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Df(e),e;default:if(typeof t.status=="string")t.then(nn,nn);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error(l(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=i}},function(i){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Df(e),e}throw ca=t,Ga}}function ua(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ca=n,Ga):n}}var ca=null;function Of(){if(ca===null)throw Error(l(459));var e=ca;return ca=null,e}function Df(e){if(e===Ga||e===Ws)throw Error(l(483))}var Xa=null,Ui=0;function tl(e){var t=Ui;return Ui+=1,Xa===null&&(Xa=[]),Cf(Xa,e,t)}function _i(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function nl(e,t){throw t.$$typeof===S?Error(l(525)):(e=Object.prototype.toString.call(t),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Rf(e){function t(E,T){if(e){var N=E.deletions;N===null?(E.deletions=[T],E.flags|=16):N.push(T)}}function n(E,T){if(!e)return null;for(;T!==null;)t(E,T),T=T.sibling;return null}function i(E){for(var T=new Map;E!==null;)E.key!==null?T.set(E.key,E):T.set(E.index,E),E=E.sibling;return T}function r(E,T){return E=sn(E,T),E.index=0,E.sibling=null,E}function u(E,T,N){return E.index=N,e?(N=E.alternate,N!==null?(N=N.index,N<T?(E.flags|=67108866,T):N):(E.flags|=67108866,T)):(E.flags|=1048576,T)}function h(E){return e&&E.alternate===null&&(E.flags|=67108866),E}function x(E,T,N,L){return T===null||T.tag!==6?(T=lr(N,E.mode,L),T.return=E,T):(T=r(T,N),T.return=E,T)}function k(E,T,N,L){var ie=N.type;return ie===O?_(E,T,N.props.children,L,N.key):T!==null&&(T.elementType===ie||typeof ie=="object"&&ie!==null&&ie.$$typeof===J&&ua(ie)===T.type)?(T=r(T,N.props),_i(T,N),T.return=E,T):(T=Fs(N.type,N.key,N.props,null,E.mode,L),_i(T,N),T.return=E,T)}function M(E,T,N,L){return T===null||T.tag!==4||T.stateNode.containerInfo!==N.containerInfo||T.stateNode.implementation!==N.implementation?(T=or(N,E.mode,L),T.return=E,T):(T=r(T,N.children||[]),T.return=E,T)}function _(E,T,N,L,ie){return T===null||T.tag!==7?(T=ia(N,E.mode,L,ie),T.return=E,T):(T=r(T,N),T.return=E,T)}function q(E,T,N){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return T=lr(""+T,E.mode,N),T.return=E,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case j:return N=Fs(T.type,T.key,T.props,null,E.mode,N),_i(N,T),N.return=E,N;case A:return T=or(T,E.mode,N),T.return=E,T;case J:return T=ua(T),q(E,T,N)}if(_e(T)||se(T))return T=ia(T,E.mode,N,null),T.return=E,T;if(typeof T.then=="function")return q(E,tl(T),N);if(T.$$typeof===K)return q(E,Is(E,T),N);nl(E,T)}return null}function C(E,T,N,L){var ie=T!==null?T.key:null;if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return ie!==null?null:x(E,T,""+N,L);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case j:return N.key===ie?k(E,T,N,L):null;case A:return N.key===ie?M(E,T,N,L):null;case J:return N=ua(N),C(E,T,N,L)}if(_e(N)||se(N))return ie!==null?null:_(E,T,N,L,null);if(typeof N.then=="function")return C(E,T,tl(N),L);if(N.$$typeof===K)return C(E,T,Is(E,N),L);nl(E,N)}return null}function R(E,T,N,L,ie){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return E=E.get(N)||null,x(T,E,""+L,ie);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case j:return E=E.get(L.key===null?N:L.key)||null,k(T,E,L,ie);case A:return E=E.get(L.key===null?N:L.key)||null,M(T,E,L,ie);case J:return L=ua(L),R(E,T,N,L,ie)}if(_e(L)||se(L))return E=E.get(N)||null,_(T,E,L,ie,null);if(typeof L.then=="function")return R(E,T,N,tl(L),ie);if(L.$$typeof===K)return R(E,T,N,Is(T,L),ie);nl(T,L)}return null}function ee(E,T,N,L){for(var ie=null,Se=null,ae=T,he=T=0,xe=null;ae!==null&&he<N.length;he++){ae.index>he?(xe=ae,ae=null):xe=ae.sibling;var ke=C(E,ae,N[he],L);if(ke===null){ae===null&&(ae=xe);break}e&&ae&&ke.alternate===null&&t(E,ae),T=u(ke,T,he),Se===null?ie=ke:Se.sibling=ke,Se=ke,ae=xe}if(he===N.length)return n(E,ae),ve&&ln(E,he),ie;if(ae===null){for(;he<N.length;he++)ae=q(E,N[he],L),ae!==null&&(T=u(ae,T,he),Se===null?ie=ae:Se.sibling=ae,Se=ae);return ve&&ln(E,he),ie}for(ae=i(ae);he<N.length;he++)xe=R(ae,E,he,N[he],L),xe!==null&&(e&&xe.alternate!==null&&ae.delete(xe.key===null?he:xe.key),T=u(xe,T,he),Se===null?ie=xe:Se.sibling=xe,Se=xe);return e&&ae.forEach(function(Xn){return t(E,Xn)}),ve&&ln(E,he),ie}function oe(E,T,N,L){if(N==null)throw Error(l(151));for(var ie=null,Se=null,ae=T,he=T=0,xe=null,ke=N.next();ae!==null&&!ke.done;he++,ke=N.next()){ae.index>he?(xe=ae,ae=null):xe=ae.sibling;var Xn=C(E,ae,ke.value,L);if(Xn===null){ae===null&&(ae=xe);break}e&&ae&&Xn.alternate===null&&t(E,ae),T=u(Xn,T,he),Se===null?ie=Xn:Se.sibling=Xn,Se=Xn,ae=xe}if(ke.done)return n(E,ae),ve&&ln(E,he),ie;if(ae===null){for(;!ke.done;he++,ke=N.next())ke=q(E,ke.value,L),ke!==null&&(T=u(ke,T,he),Se===null?ie=ke:Se.sibling=ke,Se=ke);return ve&&ln(E,he),ie}for(ae=i(ae);!ke.done;he++,ke=N.next())ke=R(ae,E,he,ke.value,L),ke!==null&&(e&&ke.alternate!==null&&ae.delete(ke.key===null?he:ke.key),T=u(ke,T,he),Se===null?ie=ke:Se.sibling=ke,Se=ke);return e&&ae.forEach(function(hv){return t(E,hv)}),ve&&ln(E,he),ie}function Ne(E,T,N,L){if(typeof N=="object"&&N!==null&&N.type===O&&N.key===null&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case j:e:{for(var ie=N.key;T!==null;){if(T.key===ie){if(ie=N.type,ie===O){if(T.tag===7){n(E,T.sibling),L=r(T,N.props.children),L.return=E,E=L;break e}}else if(T.elementType===ie||typeof ie=="object"&&ie!==null&&ie.$$typeof===J&&ua(ie)===T.type){n(E,T.sibling),L=r(T,N.props),_i(L,N),L.return=E,E=L;break e}n(E,T);break}else t(E,T);T=T.sibling}N.type===O?(L=ia(N.props.children,E.mode,L,N.key),L.return=E,E=L):(L=Fs(N.type,N.key,N.props,null,E.mode,L),_i(L,N),L.return=E,E=L)}return h(E);case A:e:{for(ie=N.key;T!==null;){if(T.key===ie)if(T.tag===4&&T.stateNode.containerInfo===N.containerInfo&&T.stateNode.implementation===N.implementation){n(E,T.sibling),L=r(T,N.children||[]),L.return=E,E=L;break e}else{n(E,T);break}else t(E,T);T=T.sibling}L=or(N,E.mode,L),L.return=E,E=L}return h(E);case J:return N=ua(N),Ne(E,T,N,L)}if(_e(N))return ee(E,T,N,L);if(se(N)){if(ie=se(N),typeof ie!="function")throw Error(l(150));return N=ie.call(N),oe(E,T,N,L)}if(typeof N.then=="function")return Ne(E,T,tl(N),L);if(N.$$typeof===K)return Ne(E,T,Is(E,N),L);nl(E,N)}return typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint"?(N=""+N,T!==null&&T.tag===6?(n(E,T.sibling),L=r(T,N),L.return=E,E=L):(n(E,T),L=lr(N,E.mode,L),L.return=E,E=L),h(E)):n(E,T)}return function(E,T,N,L){try{Ui=0;var ie=Ne(E,T,N,L);return Xa=null,ie}catch(ae){if(ae===Ga||ae===Ws)throw ae;var Se=kt(29,ae,null,E.mode);return Se.lanes=L,Se.return=E,Se}finally{}}}var da=Rf(!0),zf=Rf(!1),Nn=!1;function vr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function br(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Mn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Cn(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Ae&2)!==0){var r=i.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),i.pending=t,t=Zs(e),yf(e,null,n),t}return Qs(e,i,t,n),Zs(e)}function Li(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,wd(e,n)}}function Sr(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var h={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?r=u=h:u=u.next=h,n=n.next}while(n!==null);u===null?r=u=t:u=u.next=t}else r=u=t;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:u,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var kr=!1;function Vi(){if(kr){var e=Ka;if(e!==null)throw e}}function Hi(e,t,n,i){kr=!1;var r=e.updateQueue;Nn=!1;var u=r.firstBaseUpdate,h=r.lastBaseUpdate,x=r.shared.pending;if(x!==null){r.shared.pending=null;var k=x,M=k.next;k.next=null,h===null?u=M:h.next=M,h=k;var _=e.alternate;_!==null&&(_=_.updateQueue,x=_.lastBaseUpdate,x!==h&&(x===null?_.firstBaseUpdate=M:x.next=M,_.lastBaseUpdate=k))}if(u!==null){var q=r.baseState;h=0,_=M=k=null,x=u;do{var C=x.lane&-536870913,R=C!==x.lane;if(R?(ye&C)===C:(i&C)===C){C!==0&&C===Ya&&(kr=!0),_!==null&&(_=_.next={lane:0,tag:x.tag,payload:x.payload,callback:null,next:null});e:{var ee=e,oe=x;C=t;var Ne=n;switch(oe.tag){case 1:if(ee=oe.payload,typeof ee=="function"){q=ee.call(Ne,q,C);break e}q=ee;break e;case 3:ee.flags=ee.flags&-65537|128;case 0:if(ee=oe.payload,C=typeof ee=="function"?ee.call(Ne,q,C):ee,C==null)break e;q=v({},q,C);break e;case 2:Nn=!0}}C=x.callback,C!==null&&(e.flags|=64,R&&(e.flags|=8192),R=r.callbacks,R===null?r.callbacks=[C]:R.push(C))}else R={lane:C,tag:x.tag,payload:x.payload,callback:x.callback,next:null},_===null?(M=_=R,k=q):_=_.next=R,h|=C;if(x=x.next,x===null){if(x=r.shared.pending,x===null)break;R=x,x=R.next,R.next=null,r.lastBaseUpdate=R,r.shared.pending=null}}while(!0);_===null&&(k=q),r.baseState=k,r.firstBaseUpdate=M,r.lastBaseUpdate=_,u===null&&(r.shared.lanes=0),Bn|=h,e.lanes=h,e.memoizedState=q}}function Bf(e,t){if(typeof e!="function")throw Error(l(191,e));e.call(t)}function Uf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Bf(n[e],t)}var Qa=w(null),al=w(0);function _f(e,t){e=yn,D(al,e),D(Qa,t),yn=e|t.baseLanes}function Ar(){D(al,yn),D(Qa,Qa.current)}function wr(){yn=al.current,H(Qa),H(al)}var At=w(null),Ut=null;function On(e){var t=e.alternate;D(Ye,Ye.current&1),D(At,e),Ut===null&&(t===null||Qa.current!==null||t.memoizedState!==null)&&(Ut=e)}function Tr(e){D(Ye,Ye.current),D(At,e),Ut===null&&(Ut=e)}function Lf(e){e.tag===22?(D(Ye,Ye.current),D(At,e),Ut===null&&(Ut=e)):Dn()}function Dn(){D(Ye,Ye.current),D(At,At.current)}function wt(e){H(At),Ut===e&&(Ut=null),H(Ye)}var Ye=w(0);function il(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ou(n)||Du(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var un=0,fe=null,Ee=null,Xe=null,sl=!1,Za=!1,fa=!1,ll=0,qi=0,Fa=null,ax=0;function Le(){throw Error(l(321))}function Er(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!St(e[n],t[n]))return!1;return!0}function jr(e,t,n,i,r,u){return un=u,fe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,B.H=e===null||e.memoizedState===null?Sh:Yr,fa=!1,u=n(i,r),fa=!1,Za&&(u=Hf(t,n,i,r)),Vf(e),u}function Vf(e){B.H=Gi;var t=Ee!==null&&Ee.next!==null;if(un=0,Xe=Ee=fe=null,sl=!1,qi=0,Fa=null,t)throw Error(l(300));e===null||Qe||(e=e.dependencies,e!==null&&$s(e)&&(Qe=!0))}function Hf(e,t,n,i){fe=e;var r=0;do{if(Za&&(Fa=null),qi=0,Za=!1,25<=r)throw Error(l(301));if(r+=1,Xe=Ee=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}B.H=kh,u=t(n,i)}while(Za);return u}function ix(){var e=B.H,t=e.useState()[0];return t=typeof t.then=="function"?Yi(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(fe.flags|=1024),t}function Nr(){var e=ll!==0;return ll=0,e}function Mr(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Cr(e){if(sl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}sl=!1}un=0,Xe=Ee=fe=null,Za=!1,qi=ll=0,Fa=null}function rt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Xe===null?fe.memoizedState=Xe=e:Xe=Xe.next=e,Xe}function Ke(){if(Ee===null){var e=fe.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=Xe===null?fe.memoizedState:Xe.next;if(t!==null)Xe=t,Ee=e;else{if(e===null)throw fe.alternate===null?Error(l(467)):Error(l(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},Xe===null?fe.memoizedState=Xe=e:Xe=Xe.next=e}return Xe}function ol(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yi(e){var t=qi;return qi+=1,Fa===null&&(Fa=[]),e=Cf(Fa,e,t),t=fe,(Xe===null?t.memoizedState:Xe.next)===null&&(t=t.alternate,B.H=t===null||t.memoizedState===null?Sh:Yr),e}function rl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Yi(e);if(e.$$typeof===K)return tt(e)}throw Error(l(438,String(e)))}function Or(e){var t=null,n=fe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=fe.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=ol(),fe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=Q;return t.index++,n}function cn(e,t){return typeof t=="function"?t(e):t}function ul(e){var t=Ke();return Dr(t,Ee,e)}function Dr(e,t,n){var i=e.queue;if(i===null)throw Error(l(311));i.lastRenderedReducer=n;var r=e.baseQueue,u=i.pending;if(u!==null){if(r!==null){var h=r.next;r.next=u.next,u.next=h}t.baseQueue=r=u,i.pending=null}if(u=e.baseState,r===null)e.memoizedState=u;else{t=r.next;var x=h=null,k=null,M=t,_=!1;do{var q=M.lane&-536870913;if(q!==M.lane?(ye&q)===q:(un&q)===q){var C=M.revertLane;if(C===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),q===Ya&&(_=!0);else if((un&C)===C){M=M.next,C===Ya&&(_=!0);continue}else q={lane:0,revertLane:M.revertLane,gesture:null,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},k===null?(x=k=q,h=u):k=k.next=q,fe.lanes|=C,Bn|=C;q=M.action,fa&&n(u,q),u=M.hasEagerState?M.eagerState:n(u,q)}else C={lane:q,revertLane:M.revertLane,gesture:M.gesture,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},k===null?(x=k=C,h=u):k=k.next=C,fe.lanes|=q,Bn|=q;M=M.next}while(M!==null&&M!==t);if(k===null?h=u:k.next=x,!St(u,e.memoizedState)&&(Qe=!0,_&&(n=Ka,n!==null)))throw n;e.memoizedState=u,e.baseState=h,e.baseQueue=k,i.lastRenderedState=u}return r===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Rr(e){var t=Ke(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var i=n.dispatch,r=n.pending,u=t.memoizedState;if(r!==null){n.pending=null;var h=r=r.next;do u=e(u,h.action),h=h.next;while(h!==r);St(u,t.memoizedState)||(Qe=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),n.lastRenderedState=u}return[u,i]}function qf(e,t,n){var i=fe,r=Ke(),u=ve;if(u){if(n===void 0)throw Error(l(407));n=n()}else n=t();var h=!St((Ee||r).memoizedState,n);if(h&&(r.memoizedState=n,Qe=!0),r=r.queue,Ur(Gf.bind(null,i,r,e),[e]),r.getSnapshot!==t||h||Xe!==null&&Xe.memoizedState.tag&1){if(i.flags|=2048,Ja(9,{destroy:void 0},Kf.bind(null,i,r,n,t),null),Ce===null)throw Error(l(349));u||(un&127)!==0||Yf(i,t,n)}return n}function Yf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=fe.updateQueue,t===null?(t=ol(),fe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Kf(e,t,n,i){t.value=n,t.getSnapshot=i,Xf(t)&&Qf(e)}function Gf(e,t,n){return n(function(){Xf(t)&&Qf(e)})}function Xf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!St(e,n)}catch{return!0}}function Qf(e){var t=aa(e,2);t!==null&&yt(t,e,2)}function zr(e){var t=rt();if(typeof e=="function"){var n=e;if(e=n(),fa){Sn(!0);try{n()}finally{Sn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cn,lastRenderedState:e},t}function Zf(e,t,n,i){return e.baseState=n,Dr(e,Ee,typeof i=="function"?i:cn)}function sx(e,t,n,i,r){if(fl(e))throw Error(l(485));if(e=t.action,e!==null){var u={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(h){u.listeners.push(h)}};B.T!==null?n(!0):u.isTransition=!1,i(u),n=t.pending,n===null?(u.next=t.pending=u,Ff(t,u)):(u.next=n.next,t.pending=n.next=u)}}function Ff(e,t){var n=t.action,i=t.payload,r=e.state;if(t.isTransition){var u=B.T,h={};B.T=h;try{var x=n(r,i),k=B.S;k!==null&&k(h,x),Jf(e,t,x)}catch(M){Br(e,t,M)}finally{u!==null&&h.types!==null&&(u.types=h.types),B.T=u}}else try{u=n(r,i),Jf(e,t,u)}catch(M){Br(e,t,M)}}function Jf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){$f(e,t,i)},function(i){return Br(e,t,i)}):$f(e,t,n)}function $f(e,t,n){t.status="fulfilled",t.value=n,If(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ff(e,n)))}function Br(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,If(t),t=t.next;while(t!==i)}e.action=null}function If(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Pf(e,t){return t}function Wf(e,t){if(ve){var n=Ce.formState;if(n!==null){e:{var i=fe;if(ve){if(ze){t:{for(var r=ze,u=Bt;r.nodeType!==8;){if(!u){r=null;break t}if(r=_t(r.nextSibling),r===null){r=null;break t}}u=r.data,r=u==="F!"||u==="F"?r:null}if(r){ze=_t(r.nextSibling),i=r.data==="F!";break e}}En(i)}i=!1}i&&(t=n[0])}}return n=rt(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pf,lastRenderedState:t},n.queue=i,n=xh.bind(null,fe,i),i.dispatch=n,i=zr(!1),u=qr.bind(null,fe,!1,i.queue),i=rt(),r={state:t,dispatch:null,action:e,pending:null},i.queue=r,n=sx.bind(null,fe,r,u,n),r.dispatch=n,i.memoizedState=e,[t,n,!1]}function eh(e){var t=Ke();return th(t,Ee,e)}function th(e,t,n){if(t=Dr(e,t,Pf)[0],e=ul(cn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Yi(t)}catch(h){throw h===Ga?Ws:h}else i=t;t=Ke();var r=t.queue,u=r.dispatch;return n!==t.memoizedState&&(fe.flags|=2048,Ja(9,{destroy:void 0},lx.bind(null,r,n),null)),[i,u,e]}function lx(e,t){e.action=t}function nh(e){var t=Ke(),n=Ee;if(n!==null)return th(t,n,e);Ke(),t=t.memoizedState,n=Ke();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Ja(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=fe.updateQueue,t===null&&(t=ol(),fe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function ah(){return Ke().memoizedState}function cl(e,t,n,i){var r=rt();fe.flags|=e,r.memoizedState=Ja(1|t,{destroy:void 0},n,i===void 0?null:i)}function dl(e,t,n,i){var r=Ke();i=i===void 0?null:i;var u=r.memoizedState.inst;Ee!==null&&i!==null&&Er(i,Ee.memoizedState.deps)?r.memoizedState=Ja(t,u,n,i):(fe.flags|=e,r.memoizedState=Ja(1|t,u,n,i))}function ih(e,t){cl(8390656,8,e,t)}function Ur(e,t){dl(2048,8,e,t)}function ox(e){fe.flags|=4;var t=fe.updateQueue;if(t===null)t=ol(),fe.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function sh(e){var t=Ke().memoizedState;return ox({ref:t,nextImpl:e}),function(){if((Ae&2)!==0)throw Error(l(440));return t.impl.apply(void 0,arguments)}}function lh(e,t){return dl(4,2,e,t)}function oh(e,t){return dl(4,4,e,t)}function rh(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function uh(e,t,n){n=n!=null?n.concat([e]):null,dl(4,4,rh.bind(null,t,e),n)}function _r(){}function ch(e,t){var n=Ke();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Er(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function dh(e,t){var n=Ke();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Er(t,i[1]))return i[0];if(i=e(),fa){Sn(!0);try{e()}finally{Sn(!1)}}return n.memoizedState=[i,t],i}function Lr(e,t,n){return n===void 0||(un&1073741824)!==0&&(ye&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=fm(),fe.lanes|=e,Bn|=e,n)}function fh(e,t,n,i){return St(n,t)?n:Qa.current!==null?(e=Lr(e,n,i),St(e,t)||(Qe=!0),e):(un&42)===0||(un&1073741824)!==0&&(ye&261930)===0?(Qe=!0,e.memoizedState=n):(e=fm(),fe.lanes|=e,Bn|=e,t)}function hh(e,t,n,i,r){var u=$.p;$.p=u!==0&&8>u?u:8;var h=B.T,x={};B.T=x,qr(e,!1,t,n);try{var k=r(),M=B.S;if(M!==null&&M(x,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var _=nx(k,i);Ki(e,t,_,jt(e))}else Ki(e,t,i,jt(e))}catch(q){Ki(e,t,{then:function(){},status:"rejected",reason:q},jt())}finally{$.p=u,h!==null&&x.types!==null&&(h.types=x.types),B.T=h}}function rx(){}function Vr(e,t,n,i){if(e.tag!==5)throw Error(l(476));var r=mh(e).queue;hh(e,r,t,P,n===null?rx:function(){return ph(e),n(i)})}function mh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:P,baseState:P,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cn,lastRenderedState:P},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ph(e){var t=mh(e);t.next===null&&(t=e.alternate.memoizedState),Ki(e,t.next.queue,{},jt())}function Hr(){return tt(ls)}function gh(){return Ke().memoizedState}function yh(){return Ke().memoizedState}function ux(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jt();e=Mn(n);var i=Cn(t,e,n);i!==null&&(yt(i,t,n),Li(i,t,n)),t={cache:pr()},e.payload=t;return}t=t.return}}function cx(e,t,n){var i=jt();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fl(e)?vh(t,n):(n=ir(e,t,n,i),n!==null&&(yt(n,e,i),bh(n,t,i)))}function xh(e,t,n){var i=jt();Ki(e,t,n,i)}function Ki(e,t,n,i){var r={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fl(e))vh(t,r);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var h=t.lastRenderedState,x=u(h,n);if(r.hasEagerState=!0,r.eagerState=x,St(x,h))return Qs(e,t,r,0),Ce===null&&Xs(),!1}catch{}finally{}if(n=ir(e,t,r,i),n!==null)return yt(n,e,i),bh(n,t,i),!0}return!1}function qr(e,t,n,i){if(i={lane:2,revertLane:vu(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},fl(e)){if(t)throw Error(l(479))}else t=ir(e,n,i,2),t!==null&&yt(t,e,2)}function fl(e){var t=e.alternate;return e===fe||t!==null&&t===fe}function vh(e,t){Za=sl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function bh(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,wd(e,n)}}var Gi={readContext:tt,use:rl,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le};Gi.useEffectEvent=Le;var Sh={readContext:tt,use:rl,useCallback:function(e,t){return rt().memoizedState=[e,t===void 0?null:t],e},useContext:tt,useEffect:ih,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,cl(4194308,4,rh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return cl(4194308,4,e,t)},useInsertionEffect:function(e,t){cl(4,2,e,t)},useMemo:function(e,t){var n=rt();t=t===void 0?null:t;var i=e();if(fa){Sn(!0);try{e()}finally{Sn(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=rt();if(n!==void 0){var r=n(t);if(fa){Sn(!0);try{n(t)}finally{Sn(!1)}}}else r=t;return i.memoizedState=i.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},i.queue=e,e=e.dispatch=cx.bind(null,fe,e),[i.memoizedState,e]},useRef:function(e){var t=rt();return e={current:e},t.memoizedState=e},useState:function(e){e=zr(e);var t=e.queue,n=xh.bind(null,fe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_r,useDeferredValue:function(e,t){var n=rt();return Lr(n,e,t)},useTransition:function(){var e=zr(!1);return e=hh.bind(null,fe,e.queue,!0,!1),rt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=fe,r=rt();if(ve){if(n===void 0)throw Error(l(407));n=n()}else{if(n=t(),Ce===null)throw Error(l(349));(ye&127)!==0||Yf(i,t,n)}r.memoizedState=n;var u={value:n,getSnapshot:t};return r.queue=u,ih(Gf.bind(null,i,u,e),[e]),i.flags|=2048,Ja(9,{destroy:void 0},Kf.bind(null,i,u,n,t),null),n},useId:function(){var e=rt(),t=Ce.identifierPrefix;if(ve){var n=Ft,i=Zt;n=(i&~(1<<32-bt(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=ll++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=ax++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Hr,useFormState:Wf,useActionState:Wf,useOptimistic:function(e){var t=rt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=qr.bind(null,fe,!0,n),n.dispatch=t,[e,t]},useMemoCache:Or,useCacheRefresh:function(){return rt().memoizedState=ux.bind(null,fe)},useEffectEvent:function(e){var t=rt(),n={impl:e};return t.memoizedState=n,function(){if((Ae&2)!==0)throw Error(l(440));return n.impl.apply(void 0,arguments)}}},Yr={readContext:tt,use:rl,useCallback:ch,useContext:tt,useEffect:Ur,useImperativeHandle:uh,useInsertionEffect:lh,useLayoutEffect:oh,useMemo:dh,useReducer:ul,useRef:ah,useState:function(){return ul(cn)},useDebugValue:_r,useDeferredValue:function(e,t){var n=Ke();return fh(n,Ee.memoizedState,e,t)},useTransition:function(){var e=ul(cn)[0],t=Ke().memoizedState;return[typeof e=="boolean"?e:Yi(e),t]},useSyncExternalStore:qf,useId:gh,useHostTransitionStatus:Hr,useFormState:eh,useActionState:eh,useOptimistic:function(e,t){var n=Ke();return Zf(n,Ee,e,t)},useMemoCache:Or,useCacheRefresh:yh};Yr.useEffectEvent=sh;var kh={readContext:tt,use:rl,useCallback:ch,useContext:tt,useEffect:Ur,useImperativeHandle:uh,useInsertionEffect:lh,useLayoutEffect:oh,useMemo:dh,useReducer:Rr,useRef:ah,useState:function(){return Rr(cn)},useDebugValue:_r,useDeferredValue:function(e,t){var n=Ke();return Ee===null?Lr(n,e,t):fh(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Rr(cn)[0],t=Ke().memoizedState;return[typeof e=="boolean"?e:Yi(e),t]},useSyncExternalStore:qf,useId:gh,useHostTransitionStatus:Hr,useFormState:nh,useActionState:nh,useOptimistic:function(e,t){var n=Ke();return Ee!==null?Zf(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Or,useCacheRefresh:yh};kh.useEffectEvent=sh;function Kr(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:v({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Gr={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=jt(),r=Mn(i);r.payload=t,n!=null&&(r.callback=n),t=Cn(e,r,i),t!==null&&(yt(t,e,i),Li(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=jt(),r=Mn(i);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=Cn(e,r,i),t!==null&&(yt(t,e,i),Li(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jt(),i=Mn(n);i.tag=2,t!=null&&(i.callback=t),t=Cn(e,i,n),t!==null&&(yt(t,e,n),Li(t,e,n))}};function Ah(e,t,n,i,r,u,h){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,u,h):t.prototype&&t.prototype.isPureReactComponent?!Ci(n,i)||!Ci(r,u):!0}function wh(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Gr.enqueueReplaceState(t,t.state,null)}function ha(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=v({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function Th(e){Gs(e)}function Eh(e){console.error(e)}function jh(e){Gs(e)}function hl(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Nh(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Xr(e,t,n){return n=Mn(n),n.tag=3,n.payload={element:null},n.callback=function(){hl(e,t)},n}function Mh(e){return e=Mn(e),e.tag=3,e}function Ch(e,t,n,i){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var u=i.value;e.payload=function(){return r(u)},e.callback=function(){Nh(t,n,i)}}var h=n.stateNode;h!==null&&typeof h.componentDidCatch=="function"&&(e.callback=function(){Nh(t,n,i),typeof r!="function"&&(Un===null?Un=new Set([this]):Un.add(this));var x=i.stack;this.componentDidCatch(i.value,{componentStack:x!==null?x:""})})}function dx(e,t,n,i,r){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&qa(t,n,r,!0),n=At.current,n!==null){switch(n.tag){case 31:case 13:return Ut===null?Tl():n.alternate===null&&Ve===0&&(Ve=3),n.flags&=-257,n.flags|=65536,n.lanes=r,i===el?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),gu(e,i,r)),!1;case 22:return n.flags|=65536,i===el?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),gu(e,i,r)),!1}throw Error(l(435,n.tag))}return gu(e,i,r),Tl(),!1}if(ve)return t=At.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,i!==cr&&(e=Error(l(422),{cause:i}),Ri(Dt(e,n)))):(i!==cr&&(t=Error(l(423),{cause:i}),Ri(Dt(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,i=Dt(i,n),r=Xr(e.stateNode,i,r),Sr(e,r),Ve!==4&&(Ve=2)),!1;var u=Error(l(520),{cause:i});if(u=Dt(u,n),Pi===null?Pi=[u]:Pi.push(u),Ve!==4&&(Ve=2),t===null)return!0;i=Dt(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=Xr(n.stateNode,i,e),Sr(n,e),!1;case 1:if(t=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Un===null||!Un.has(u))))return n.flags|=65536,r&=-r,n.lanes|=r,r=Mh(r),Ch(r,e,n,i),Sr(n,r),!1}n=n.return}while(n!==null);return!1}var Qr=Error(l(461)),Qe=!1;function nt(e,t,n,i){t.child=e===null?zf(t,null,n,i):da(t,e.child,n,i)}function Oh(e,t,n,i,r){n=n.render;var u=t.ref;if("ref"in i){var h={};for(var x in i)x!=="ref"&&(h[x]=i[x])}else h=i;return oa(t),i=jr(e,t,n,h,u,r),x=Nr(),e!==null&&!Qe?(Mr(e,t,r),dn(e,t,r)):(ve&&x&&rr(t),t.flags|=1,nt(e,t,i,r),t.child)}function Dh(e,t,n,i,r){if(e===null){var u=n.type;return typeof u=="function"&&!sr(u)&&u.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=u,Rh(e,t,u,i,r)):(e=Fs(n.type,null,i,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!eu(e,r)){var h=u.memoizedProps;if(n=n.compare,n=n!==null?n:Ci,n(h,i)&&e.ref===t.ref)return dn(e,t,r)}return t.flags|=1,e=sn(u,i),e.ref=t.ref,e.return=t,t.child=e}function Rh(e,t,n,i,r){if(e!==null){var u=e.memoizedProps;if(Ci(u,i)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=i=u,eu(e,r))(e.flags&131072)!==0&&(Qe=!0);else return t.lanes=e.lanes,dn(e,t,r)}return Zr(e,t,n,i,r)}function zh(e,t,n,i){var r=i.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,e!==null){for(i=t.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;i=r&~u}else i=0,t.child=null;return Bh(e,t,u,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ps(t,u!==null?u.cachePool:null),u!==null?_f(t,u):Ar(),Lf(t);else return i=t.lanes=536870912,Bh(e,t,u!==null?u.baseLanes|n:n,n,i)}else u!==null?(Ps(t,u.cachePool),_f(t,u),Dn(),t.memoizedState=null):(e!==null&&Ps(t,null),Ar(),Dn());return nt(e,t,r,n),t.child}function Xi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Bh(e,t,n,i,r){var u=yr();return u=u===null?null:{parent:Ge._currentValue,pool:u},t.memoizedState={baseLanes:n,cachePool:u},e!==null&&Ps(t,null),Ar(),Lf(t),e!==null&&qa(e,t,i,!0),t.childLanes=r,null}function ml(e,t){return t=gl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Uh(e,t,n){return da(t,e.child,null,n),e=ml(t,t.pendingProps),e.flags|=2,wt(t),t.memoizedState=null,e}function fx(e,t,n){var i=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ve){if(i.mode==="hidden")return e=ml(t,i),t.lanes=536870912,Xi(null,e);if(Tr(t),(e=ze)?(e=Fm(e,Bt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:wn!==null?{id:Zt,overflow:Ft}:null,retryLane:536870912,hydrationErrors:null},n=vf(e),n.return=t,t.child=n,et=t,ze=null)):e=null,e===null)throw En(t);return t.lanes=536870912,null}return ml(t,i)}var u=e.memoizedState;if(u!==null){var h=u.dehydrated;if(Tr(t),r)if(t.flags&256)t.flags&=-257,t=Uh(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(l(558));else if(Qe||qa(e,t,n,!1),r=(n&e.childLanes)!==0,Qe||r){if(i=Ce,i!==null&&(h=Td(i,n),h!==0&&h!==u.retryLane))throw u.retryLane=h,aa(e,h),yt(i,e,h),Qr;Tl(),t=Uh(e,t,n)}else e=u.treeContext,ze=_t(h.nextSibling),et=t,ve=!0,Tn=null,Bt=!1,e!==null&&kf(t,e),t=ml(t,i),t.flags|=4096;return t}return e=sn(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(l(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Zr(e,t,n,i,r){return oa(t),n=jr(e,t,n,i,void 0,r),i=Nr(),e!==null&&!Qe?(Mr(e,t,r),dn(e,t,r)):(ve&&i&&rr(t),t.flags|=1,nt(e,t,n,r),t.child)}function _h(e,t,n,i,r,u){return oa(t),t.updateQueue=null,n=Hf(t,i,n,r),Vf(e),i=Nr(),e!==null&&!Qe?(Mr(e,t,u),dn(e,t,u)):(ve&&i&&rr(t),t.flags|=1,nt(e,t,n,u),t.child)}function Lh(e,t,n,i,r){if(oa(t),t.stateNode===null){var u=_a,h=n.contextType;typeof h=="object"&&h!==null&&(u=tt(h)),u=new n(i,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Gr,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=i,u.state=t.memoizedState,u.refs={},vr(t),h=n.contextType,u.context=typeof h=="object"&&h!==null?tt(h):_a,u.state=t.memoizedState,h=n.getDerivedStateFromProps,typeof h=="function"&&(Kr(t,n,h,i),u.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(h=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),h!==u.state&&Gr.enqueueReplaceState(u,u.state,null),Hi(t,i,u,r),Vi(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){u=t.stateNode;var x=t.memoizedProps,k=ha(n,x);u.props=k;var M=u.context,_=n.contextType;h=_a,typeof _=="object"&&_!==null&&(h=tt(_));var q=n.getDerivedStateFromProps;_=typeof q=="function"||typeof u.getSnapshotBeforeUpdate=="function",x=t.pendingProps!==x,_||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x||M!==h)&&wh(t,u,i,h),Nn=!1;var C=t.memoizedState;u.state=C,Hi(t,i,u,r),Vi(),M=t.memoizedState,x||C!==M||Nn?(typeof q=="function"&&(Kr(t,n,q,i),M=t.memoizedState),(k=Nn||Ah(t,n,k,i,C,M,h))?(_||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=M),u.props=i,u.state=M,u.context=h,i=k):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{u=t.stateNode,br(e,t),h=t.memoizedProps,_=ha(n,h),u.props=_,q=t.pendingProps,C=u.context,M=n.contextType,k=_a,typeof M=="object"&&M!==null&&(k=tt(M)),x=n.getDerivedStateFromProps,(M=typeof x=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(h!==q||C!==k)&&wh(t,u,i,k),Nn=!1,C=t.memoizedState,u.state=C,Hi(t,i,u,r),Vi();var R=t.memoizedState;h!==q||C!==R||Nn||e!==null&&e.dependencies!==null&&$s(e.dependencies)?(typeof x=="function"&&(Kr(t,n,x,i),R=t.memoizedState),(_=Nn||Ah(t,n,_,i,C,R,k)||e!==null&&e.dependencies!==null&&$s(e.dependencies))?(M||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(i,R,k),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(i,R,k)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||h===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=R),u.props=i,u.state=R,u.context=k,i=_):(typeof u.componentDidUpdate!="function"||h===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),i=!1)}return u=i,pl(e,t),i=(t.flags&128)!==0,u||i?(u=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&i?(t.child=da(t,e.child,null,r),t.child=da(t,null,n,r)):nt(e,t,n,r),t.memoizedState=u.state,e=t.child):e=dn(e,t,r),e}function Vh(e,t,n,i){return sa(),t.flags|=256,nt(e,t,n,i),t.child}var Fr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jr(e){return{baseLanes:e,cachePool:Nf()}}function $r(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Et),e}function Hh(e,t,n){var i=t.pendingProps,r=!1,u=(t.flags&128)!==0,h;if((h=u)||(h=e!==null&&e.memoizedState===null?!1:(Ye.current&2)!==0),h&&(r=!0,t.flags&=-129),h=(t.flags&32)!==0,t.flags&=-33,e===null){if(ve){if(r?On(t):Dn(),(e=ze)?(e=Fm(e,Bt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:wn!==null?{id:Zt,overflow:Ft}:null,retryLane:536870912,hydrationErrors:null},n=vf(e),n.return=t,t.child=n,et=t,ze=null)):e=null,e===null)throw En(t);return Du(e)?t.lanes=32:t.lanes=536870912,null}var x=i.children;return i=i.fallback,r?(Dn(),r=t.mode,x=gl({mode:"hidden",children:x},r),i=ia(i,r,n,null),x.return=t,i.return=t,x.sibling=i,t.child=x,i=t.child,i.memoizedState=Jr(n),i.childLanes=$r(e,h,n),t.memoizedState=Fr,Xi(null,i)):(On(t),Ir(t,x))}var k=e.memoizedState;if(k!==null&&(x=k.dehydrated,x!==null)){if(u)t.flags&256?(On(t),t.flags&=-257,t=Pr(e,t,n)):t.memoizedState!==null?(Dn(),t.child=e.child,t.flags|=128,t=null):(Dn(),x=i.fallback,r=t.mode,i=gl({mode:"visible",children:i.children},r),x=ia(x,r,n,null),x.flags|=2,i.return=t,x.return=t,i.sibling=x,t.child=i,da(t,e.child,null,n),i=t.child,i.memoizedState=Jr(n),i.childLanes=$r(e,h,n),t.memoizedState=Fr,t=Xi(null,i));else if(On(t),Du(x)){if(h=x.nextSibling&&x.nextSibling.dataset,h)var M=h.dgst;h=M,i=Error(l(419)),i.stack="",i.digest=h,Ri({value:i,source:null,stack:null}),t=Pr(e,t,n)}else if(Qe||qa(e,t,n,!1),h=(n&e.childLanes)!==0,Qe||h){if(h=Ce,h!==null&&(i=Td(h,n),i!==0&&i!==k.retryLane))throw k.retryLane=i,aa(e,i),yt(h,e,i),Qr;Ou(x)||Tl(),t=Pr(e,t,n)}else Ou(x)?(t.flags|=192,t.child=e.child,t=null):(e=k.treeContext,ze=_t(x.nextSibling),et=t,ve=!0,Tn=null,Bt=!1,e!==null&&kf(t,e),t=Ir(t,i.children),t.flags|=4096);return t}return r?(Dn(),x=i.fallback,r=t.mode,k=e.child,M=k.sibling,i=sn(k,{mode:"hidden",children:i.children}),i.subtreeFlags=k.subtreeFlags&65011712,M!==null?x=sn(M,x):(x=ia(x,r,n,null),x.flags|=2),x.return=t,i.return=t,i.sibling=x,t.child=i,Xi(null,i),i=t.child,x=e.child.memoizedState,x===null?x=Jr(n):(r=x.cachePool,r!==null?(k=Ge._currentValue,r=r.parent!==k?{parent:k,pool:k}:r):r=Nf(),x={baseLanes:x.baseLanes|n,cachePool:r}),i.memoizedState=x,i.childLanes=$r(e,h,n),t.memoizedState=Fr,Xi(e.child,i)):(On(t),n=e.child,e=n.sibling,n=sn(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(h=t.deletions,h===null?(t.deletions=[e],t.flags|=16):h.push(e)),t.child=n,t.memoizedState=null,n)}function Ir(e,t){return t=gl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function gl(e,t){return e=kt(22,e,null,t),e.lanes=0,e}function Pr(e,t,n){return da(t,e.child,null,n),e=Ir(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qh(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),hr(e.return,t,n)}function Wr(e,t,n,i,r,u){var h=e.memoizedState;h===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r,treeForkCount:u}:(h.isBackwards=t,h.rendering=null,h.renderingStartTime=0,h.last=i,h.tail=n,h.tailMode=r,h.treeForkCount=u)}function Yh(e,t,n){var i=t.pendingProps,r=i.revealOrder,u=i.tail;i=i.children;var h=Ye.current,x=(h&2)!==0;if(x?(h=h&1|2,t.flags|=128):h&=1,D(Ye,h),nt(e,t,i,n),i=ve?Di:0,!x&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&qh(e,n,t);else if(e.tag===19)qh(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&il(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),Wr(t,!1,r,n,u,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&il(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}Wr(t,!0,n,null,u,i);break;case"together":Wr(t,!1,null,null,void 0,i);break;default:t.memoizedState=null}return t.child}function dn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Bn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(qa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(l(153));if(t.child!==null){for(e=t.child,n=sn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=sn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function eu(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&$s(e)))}function hx(e,t,n){switch(t.tag){case 3:ot(t,t.stateNode.containerInfo),jn(t,Ge,e.memoizedState.cache),sa();break;case 27:case 5:yi(t);break;case 4:ot(t,t.stateNode.containerInfo);break;case 10:jn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Tr(t),null;break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(On(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Hh(e,t,n):(On(t),e=dn(e,t,n),e!==null?e.sibling:null);On(t);break;case 19:var r=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(qa(e,t,n,!1),i=(n&t.childLanes)!==0),r){if(i)return Yh(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),D(Ye,Ye.current),i)break;return null;case 22:return t.lanes=0,zh(e,t,n,t.pendingProps);case 24:jn(t,Ge,e.memoizedState.cache)}return dn(e,t,n)}function Kh(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Qe=!0;else{if(!eu(e,n)&&(t.flags&128)===0)return Qe=!1,hx(e,t,n);Qe=(e.flags&131072)!==0}else Qe=!1,ve&&(t.flags&1048576)!==0&&Sf(t,Di,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=ua(t.elementType),t.type=e,typeof e=="function")sr(e)?(i=ha(e,i),t.tag=1,t=Lh(null,t,e,i,n)):(t.tag=0,t=Zr(null,t,e,i,n));else{if(e!=null){var r=e.$$typeof;if(r===X){t.tag=11,t=Oh(null,t,e,i,n);break e}else if(r===F){t.tag=14,t=Dh(null,t,e,i,n);break e}}throw t=Re(e)||e,Error(l(306,t,""))}}return t;case 0:return Zr(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,r=ha(i,t.pendingProps),Lh(e,t,i,r,n);case 3:e:{if(ot(t,t.stateNode.containerInfo),e===null)throw Error(l(387));i=t.pendingProps;var u=t.memoizedState;r=u.element,br(e,t),Hi(t,i,null,n);var h=t.memoizedState;if(i=h.cache,jn(t,Ge,i),i!==u.cache&&mr(t,[Ge],n,!0),Vi(),i=h.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:h.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=Vh(e,t,i,n);break e}else if(i!==r){r=Dt(Error(l(424)),t),Ri(r),t=Vh(e,t,i,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ze=_t(e.firstChild),et=t,ve=!0,Tn=null,Bt=!0,n=zf(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(sa(),i===r){t=dn(e,t,n);break e}nt(e,t,i,n)}t=t.child}return t;case 26:return pl(e,t),e===null?(n=e0(t.type,null,t.pendingProps,null))?t.memoizedState=n:ve||(n=t.type,e=t.pendingProps,i=Dl(re.current).createElement(n),i[We]=t,i[dt]=e,at(i,n,e),Ie(i),t.stateNode=i):t.memoizedState=e0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return yi(t),e===null&&ve&&(i=t.stateNode=Im(t.type,t.pendingProps,re.current),et=t,Bt=!0,r=ze,Hn(t.type)?(Ru=r,ze=_t(i.firstChild)):ze=r),nt(e,t,t.pendingProps.children,n),pl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ve&&((r=i=ze)&&(i=Kx(i,t.type,t.pendingProps,Bt),i!==null?(t.stateNode=i,et=t,ze=_t(i.firstChild),Bt=!1,r=!0):r=!1),r||En(t)),yi(t),r=t.type,u=t.pendingProps,h=e!==null?e.memoizedProps:null,i=u.children,Nu(r,u)?i=null:h!==null&&Nu(r,h)&&(t.flags|=32),t.memoizedState!==null&&(r=jr(e,t,ix,null,null,n),ls._currentValue=r),pl(e,t),nt(e,t,i,n),t.child;case 6:return e===null&&ve&&((e=n=ze)&&(n=Gx(n,t.pendingProps,Bt),n!==null?(t.stateNode=n,et=t,ze=null,e=!0):e=!1),e||En(t)),null;case 13:return Hh(e,t,n);case 4:return ot(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=da(t,null,i,n):nt(e,t,i,n),t.child;case 11:return Oh(e,t,t.type,t.pendingProps,n);case 7:return nt(e,t,t.pendingProps,n),t.child;case 8:return nt(e,t,t.pendingProps.children,n),t.child;case 12:return nt(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,jn(t,t.type,i.value),nt(e,t,i.children,n),t.child;case 9:return r=t.type._context,i=t.pendingProps.children,oa(t),r=tt(r),i=i(r),t.flags|=1,nt(e,t,i,n),t.child;case 14:return Dh(e,t,t.type,t.pendingProps,n);case 15:return Rh(e,t,t.type,t.pendingProps,n);case 19:return Yh(e,t,n);case 31:return fx(e,t,n);case 22:return zh(e,t,n,t.pendingProps);case 24:return oa(t),i=tt(Ge),e===null?(r=yr(),r===null&&(r=Ce,u=pr(),r.pooledCache=u,u.refCount++,u!==null&&(r.pooledCacheLanes|=n),r=u),t.memoizedState={parent:i,cache:r},vr(t),jn(t,Ge,r)):((e.lanes&n)!==0&&(br(e,t),Hi(t,null,null,n),Vi()),r=e.memoizedState,u=t.memoizedState,r.parent!==i?(r={parent:i,cache:i},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),jn(t,Ge,i)):(i=u.cache,jn(t,Ge,i),i!==r.cache&&mr(t,[Ge],n,!0))),nt(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(l(156,t.tag))}function fn(e){e.flags|=4}function tu(e,t,n,i,r){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(gm())e.flags|=8192;else throw ca=el,xr}else e.flags&=-16777217}function Gh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!s0(t))if(gm())e.flags|=8192;else throw ca=el,xr}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?kd():536870912,e.lanes|=t,Wa|=t)}function Qi(e,t){if(!ve)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Be(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&65011712,i|=r.flags&65011712,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function mx(e,t,n){var i=t.pendingProps;switch(ur(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Be(t),null;case 1:return Be(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),rn(Ge),qe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ha(t)?fn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,dr())),Be(t),null;case 26:var r=t.type,u=t.memoizedState;return e===null?(fn(t),u!==null?(Be(t),Gh(t,u)):(Be(t),tu(t,r,null,i,n))):u?u!==e.memoizedState?(fn(t),Be(t),Gh(t,u)):(Be(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&fn(t),Be(t),tu(t,r,e,i,n)),null;case 27:if(Ns(t),n=re.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&fn(t);else{if(!i){if(t.stateNode===null)throw Error(l(166));return Be(t),null}e=Z.current,Ha(t)?Af(t):(e=Im(r,i,n),t.stateNode=e,fn(t))}return Be(t),null;case 5:if(Ns(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&fn(t);else{if(!i){if(t.stateNode===null)throw Error(l(166));return Be(t),null}if(u=Z.current,Ha(t))Af(t);else{var h=Dl(re.current);switch(u){case 1:u=h.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:u=h.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":u=h.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":u=h.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":u=h.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof i.is=="string"?h.createElement("select",{is:i.is}):h.createElement("select"),i.multiple?u.multiple=!0:i.size&&(u.size=i.size);break;default:u=typeof i.is=="string"?h.createElement(r,{is:i.is}):h.createElement(r)}}u[We]=t,u[dt]=i;e:for(h=t.child;h!==null;){if(h.tag===5||h.tag===6)u.appendChild(h.stateNode);else if(h.tag!==4&&h.tag!==27&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;h=h.return}h.sibling.return=h.return,h=h.sibling}t.stateNode=u;e:switch(at(u,r,i),r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&fn(t)}}return Be(t),tu(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&fn(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(l(166));if(e=re.current,Ha(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,r=et,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}e[We]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Hm(e.nodeValue,n)),e||En(t,!0)}else e=Dl(e).createTextNode(i),e[We]=t,t.stateNode=e}return Be(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Ha(t),n!==null){if(e===null){if(!i)throw Error(l(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(557));e[We]=t}else sa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Be(t),e=!1}else n=dr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(wt(t),t):(wt(t),null);if((t.flags&128)!==0)throw Error(l(558))}return Be(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Ha(t),i!==null&&i.dehydrated!==null){if(e===null){if(!r)throw Error(l(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(l(317));r[We]=t}else sa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Be(t),r=!1}else r=dr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(wt(t),t):(wt(t),null)}return wt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool),u=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(u=i.memoizedState.cachePool.pool),u!==r&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),Be(t),null);case 4:return qe(),e===null&&Au(t.stateNode.containerInfo),Be(t),null;case 10:return rn(t.type),Be(t),null;case 19:if(H(Ye),i=t.memoizedState,i===null)return Be(t),null;if(r=(t.flags&128)!==0,u=i.rendering,u===null)if(r)Qi(i,!1);else{if(Ve!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=il(e),u!==null){for(t.flags|=128,Qi(i,!1),e=u.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)xf(n,e),n=n.sibling;return D(Ye,Ye.current&1|2),ve&&ln(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&xt()>kl&&(t.flags|=128,r=!0,Qi(i,!1),t.lanes=4194304)}else{if(!r)if(e=il(u),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),Qi(i,!0),i.tail===null&&i.tailMode==="hidden"&&!u.alternate&&!ve)return Be(t),null}else 2*xt()-i.renderingStartTime>kl&&n!==536870912&&(t.flags|=128,r=!0,Qi(i,!1),t.lanes=4194304);i.isBackwards?(u.sibling=t.child,t.child=u):(e=i.last,e!==null?e.sibling=u:t.child=u,i.last=u)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=xt(),e.sibling=null,n=Ye.current,D(Ye,r?n&1|2:n&1),ve&&ln(t,i.treeForkCount),e):(Be(t),null);case 22:case 23:return wt(t),wr(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Be(t),t.subtreeFlags&6&&(t.flags|=8192)):Be(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&H(ra),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),rn(Ge),Be(t),null;case 25:return null;case 30:return null}throw Error(l(156,t.tag))}function px(e,t){switch(ur(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return rn(Ge),qe(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ns(t),null;case 31:if(t.memoizedState!==null){if(wt(t),t.alternate===null)throw Error(l(340));sa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(wt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(l(340));sa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return H(Ye),null;case 4:return qe(),null;case 10:return rn(t.type),null;case 22:case 23:return wt(t),wr(),e!==null&&H(ra),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return rn(Ge),null;case 25:return null;default:return null}}function Xh(e,t){switch(ur(t),t.tag){case 3:rn(Ge),qe();break;case 26:case 27:case 5:Ns(t);break;case 4:qe();break;case 31:t.memoizedState!==null&&wt(t);break;case 13:wt(t);break;case 19:H(Ye);break;case 10:rn(t.type);break;case 22:case 23:wt(t),wr(),e!==null&&H(ra);break;case 24:rn(Ge)}}function Zi(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&e)===e){i=void 0;var u=n.create,h=n.inst;i=u(),h.destroy=i}n=n.next}while(n!==r)}}catch(x){Te(t,t.return,x)}}function Rn(e,t,n){try{var i=t.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var u=r.next;i=u;do{if((i.tag&e)===e){var h=i.inst,x=h.destroy;if(x!==void 0){h.destroy=void 0,r=t;var k=n,M=x;try{M()}catch(_){Te(r,k,_)}}}i=i.next}while(i!==u)}}catch(_){Te(t,t.return,_)}}function Qh(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Uf(t,n)}catch(i){Te(e,e.return,i)}}}function Zh(e,t,n){n.props=ha(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Te(e,t,i)}}function Fi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(r){Te(e,t,r)}}function Jt(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(r){Te(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){Te(e,t,r)}else n.current=null}function Fh(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(r){Te(e,e.return,r)}}function nu(e,t,n){try{var i=e.stateNode;_x(i,e.type,n,t),i[dt]=t}catch(r){Te(e,e.return,r)}}function Jh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Hn(e.type)||e.tag===4}function au(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Jh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Hn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function iu(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=nn));else if(i!==4&&(i===27&&Hn(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(iu(e,t,n),e=e.sibling;e!==null;)iu(e,t,n),e=e.sibling}function xl(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Hn(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(xl(e,t,n),e=e.sibling;e!==null;)xl(e,t,n),e=e.sibling}function $h(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);at(t,i,n),t[We]=e,t[dt]=n}catch(u){Te(e,e.return,u)}}var hn=!1,Ze=!1,su=!1,Ih=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function gx(e,t){if(e=e.containerInfo,Eu=Vl,e=uf(e),Po(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break e}var h=0,x=-1,k=-1,M=0,_=0,q=e,C=null;t:for(;;){for(var R;q!==n||r!==0&&q.nodeType!==3||(x=h+r),q!==u||i!==0&&q.nodeType!==3||(k=h+i),q.nodeType===3&&(h+=q.nodeValue.length),(R=q.firstChild)!==null;)C=q,q=R;for(;;){if(q===e)break t;if(C===n&&++M===r&&(x=h),C===u&&++_===i&&(k=h),(R=q.nextSibling)!==null)break;q=C,C=q.parentNode}q=R}n=x===-1||k===-1?null:{start:x,end:k}}else n=null}n=n||{start:0,end:0}}else n=null;for(ju={focusedElem:e,selectionRange:n},Vl=!1,Pe=t;Pe!==null;)if(t=Pe,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Pe=e;else for(;Pe!==null;){switch(t=Pe,u=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)r=e[n],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&u!==null){e=void 0,n=t,r=u.memoizedProps,u=u.memoizedState,i=n.stateNode;try{var ee=ha(n.type,r);e=i.getSnapshotBeforeUpdate(ee,u),i.__reactInternalSnapshotBeforeUpdate=e}catch(oe){Te(n,n.return,oe)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Cu(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Cu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(l(163))}if(e=t.sibling,e!==null){e.return=t.return,Pe=e;break}Pe=t.return}}function Ph(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:pn(e,n),i&4&&Zi(5,n);break;case 1:if(pn(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(h){Te(n,n.return,h)}else{var r=ha(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(h){Te(n,n.return,h)}}i&64&&Qh(n),i&512&&Fi(n,n.return);break;case 3:if(pn(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Uf(e,t)}catch(h){Te(n,n.return,h)}}break;case 27:t===null&&i&4&&$h(n);case 26:case 5:pn(e,n),t===null&&i&4&&Fh(n),i&512&&Fi(n,n.return);break;case 12:pn(e,n);break;case 31:pn(e,n),i&4&&tm(e,n);break;case 13:pn(e,n),i&4&&nm(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Tx.bind(null,n),Xx(e,n))));break;case 22:if(i=n.memoizedState!==null||hn,!i){t=t!==null&&t.memoizedState!==null||Ze,r=hn;var u=Ze;hn=i,(Ze=t)&&!u?gn(e,n,(n.subtreeFlags&8772)!==0):pn(e,n),hn=r,Ze=u}break;case 30:break;default:pn(e,n)}}function Wh(e){var t=e.alternate;t!==null&&(e.alternate=null,Wh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ue=null,ht=!1;function mn(e,t,n){for(n=n.child;n!==null;)em(e,t,n),n=n.sibling}function em(e,t,n){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(xi,n)}catch{}switch(n.tag){case 26:Ze||Jt(n,t),mn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ze||Jt(n,t);var i=Ue,r=ht;Hn(n.type)&&(Ue=n.stateNode,ht=!1),mn(e,t,n),as(n.stateNode),Ue=i,ht=r;break;case 5:Ze||Jt(n,t);case 6:if(i=Ue,r=ht,Ue=null,mn(e,t,n),Ue=i,ht=r,Ue!==null)if(ht)try{(Ue.nodeType===9?Ue.body:Ue.nodeName==="HTML"?Ue.ownerDocument.body:Ue).removeChild(n.stateNode)}catch(u){Te(n,t,u)}else try{Ue.removeChild(n.stateNode)}catch(u){Te(n,t,u)}break;case 18:Ue!==null&&(ht?(e=Ue,Qm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),oi(e)):Qm(Ue,n.stateNode));break;case 4:i=Ue,r=ht,Ue=n.stateNode.containerInfo,ht=!0,mn(e,t,n),Ue=i,ht=r;break;case 0:case 11:case 14:case 15:Rn(2,n,t),Ze||Rn(4,n,t),mn(e,t,n);break;case 1:Ze||(Jt(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Zh(n,t,i)),mn(e,t,n);break;case 21:mn(e,t,n);break;case 22:Ze=(i=Ze)||n.memoizedState!==null,mn(e,t,n),Ze=i;break;default:mn(e,t,n)}}function tm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{oi(e)}catch(n){Te(t,t.return,n)}}}function nm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{oi(e)}catch(n){Te(t,t.return,n)}}function yx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ih),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ih),t;default:throw Error(l(435,e.tag))}}function vl(e,t){var n=yx(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var r=Ex.bind(null,e,i);i.then(r,r)}})}function mt(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i],u=e,h=t,x=h;e:for(;x!==null;){switch(x.tag){case 27:if(Hn(x.type)){Ue=x.stateNode,ht=!1;break e}break;case 5:Ue=x.stateNode,ht=!1;break e;case 3:case 4:Ue=x.stateNode.containerInfo,ht=!0;break e}x=x.return}if(Ue===null)throw Error(l(160));em(u,h,r),Ue=null,ht=!1,u=r.alternate,u!==null&&(u.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)am(t,e),t=t.sibling}var Yt=null;function am(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:mt(t,e),pt(e),i&4&&(Rn(3,e,e.return),Zi(3,e),Rn(5,e,e.return));break;case 1:mt(t,e),pt(e),i&512&&(Ze||n===null||Jt(n,n.return)),i&64&&hn&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var r=Yt;if(mt(t,e),pt(e),i&512&&(Ze||n===null||Jt(n,n.return)),i&4){var u=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,r=r.ownerDocument||r;t:switch(i){case"title":u=r.getElementsByTagName("title")[0],(!u||u[Si]||u[We]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=r.createElement(i),r.head.insertBefore(u,r.querySelector("head > title"))),at(u,i,n),u[We]=e,Ie(u),i=u;break e;case"link":var h=a0("link","href",r).get(i+(n.href||""));if(h){for(var x=0;x<h.length;x++)if(u=h[x],u.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&u.getAttribute("rel")===(n.rel==null?null:n.rel)&&u.getAttribute("title")===(n.title==null?null:n.title)&&u.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){h.splice(x,1);break t}}u=r.createElement(i),at(u,i,n),r.head.appendChild(u);break;case"meta":if(h=a0("meta","content",r).get(i+(n.content||""))){for(x=0;x<h.length;x++)if(u=h[x],u.getAttribute("content")===(n.content==null?null:""+n.content)&&u.getAttribute("name")===(n.name==null?null:n.name)&&u.getAttribute("property")===(n.property==null?null:n.property)&&u.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&u.getAttribute("charset")===(n.charSet==null?null:n.charSet)){h.splice(x,1);break t}}u=r.createElement(i),at(u,i,n),r.head.appendChild(u);break;default:throw Error(l(468,i))}u[We]=e,Ie(u),i=u}e.stateNode=i}else i0(r,e.type,e.stateNode);else e.stateNode=n0(r,i,e.memoizedProps);else u!==i?(u===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):u.count--,i===null?i0(r,e.type,e.stateNode):n0(r,i,e.memoizedProps)):i===null&&e.stateNode!==null&&nu(e,e.memoizedProps,n.memoizedProps)}break;case 27:mt(t,e),pt(e),i&512&&(Ze||n===null||Jt(n,n.return)),n!==null&&i&4&&nu(e,e.memoizedProps,n.memoizedProps);break;case 5:if(mt(t,e),pt(e),i&512&&(Ze||n===null||Jt(n,n.return)),e.flags&32){r=e.stateNode;try{Ca(r,"")}catch(ee){Te(e,e.return,ee)}}i&4&&e.stateNode!=null&&(r=e.memoizedProps,nu(e,r,n!==null?n.memoizedProps:r)),i&1024&&(su=!0);break;case 6:if(mt(t,e),pt(e),i&4){if(e.stateNode===null)throw Error(l(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(ee){Te(e,e.return,ee)}}break;case 3:if(Bl=null,r=Yt,Yt=Rl(t.containerInfo),mt(t,e),Yt=r,pt(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{oi(t.containerInfo)}catch(ee){Te(e,e.return,ee)}su&&(su=!1,im(e));break;case 4:i=Yt,Yt=Rl(e.stateNode.containerInfo),mt(t,e),pt(e),Yt=i;break;case 12:mt(t,e),pt(e);break;case 31:mt(t,e),pt(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,vl(e,i)));break;case 13:mt(t,e),pt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Sl=xt()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,vl(e,i)));break;case 22:r=e.memoizedState!==null;var k=n!==null&&n.memoizedState!==null,M=hn,_=Ze;if(hn=M||r,Ze=_||k,mt(t,e),Ze=_,hn=M,pt(e),i&8192)e:for(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,r&&(n===null||k||hn||Ze||ma(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){k=n=t;try{if(u=k.stateNode,r)h=u.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none";else{x=k.stateNode;var q=k.memoizedProps.style,C=q!=null&&q.hasOwnProperty("display")?q.display:null;x.style.display=C==null||typeof C=="boolean"?"":(""+C).trim()}}catch(ee){Te(k,k.return,ee)}}}else if(t.tag===6){if(n===null){k=t;try{k.stateNode.nodeValue=r?"":k.memoizedProps}catch(ee){Te(k,k.return,ee)}}}else if(t.tag===18){if(n===null){k=t;try{var R=k.stateNode;r?Zm(R,!0):Zm(k.stateNode,!1)}catch(ee){Te(k,k.return,ee)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,vl(e,n))));break;case 19:mt(t,e),pt(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,vl(e,i)));break;case 30:break;case 21:break;default:mt(t,e),pt(e)}}function pt(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Jh(i)){n=i;break}i=i.return}if(n==null)throw Error(l(160));switch(n.tag){case 27:var r=n.stateNode,u=au(e);xl(e,u,r);break;case 5:var h=n.stateNode;n.flags&32&&(Ca(h,""),n.flags&=-33);var x=au(e);xl(e,x,h);break;case 3:case 4:var k=n.stateNode.containerInfo,M=au(e);iu(e,M,k);break;default:throw Error(l(161))}}catch(_){Te(e,e.return,_)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function im(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;im(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function pn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ph(e,t.alternate,t),t=t.sibling}function ma(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Rn(4,t,t.return),ma(t);break;case 1:Jt(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Zh(t,t.return,n),ma(t);break;case 27:as(t.stateNode);case 26:case 5:Jt(t,t.return),ma(t);break;case 22:t.memoizedState===null&&ma(t);break;case 30:ma(t);break;default:ma(t)}e=e.sibling}}function gn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,r=e,u=t,h=u.flags;switch(u.tag){case 0:case 11:case 15:gn(r,u,n),Zi(4,u);break;case 1:if(gn(r,u,n),i=u,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(M){Te(i,i.return,M)}if(i=u,r=i.updateQueue,r!==null){var x=i.stateNode;try{var k=r.shared.hiddenCallbacks;if(k!==null)for(r.shared.hiddenCallbacks=null,r=0;r<k.length;r++)Bf(k[r],x)}catch(M){Te(i,i.return,M)}}n&&h&64&&Qh(u),Fi(u,u.return);break;case 27:$h(u);case 26:case 5:gn(r,u,n),n&&i===null&&h&4&&Fh(u),Fi(u,u.return);break;case 12:gn(r,u,n);break;case 31:gn(r,u,n),n&&h&4&&tm(r,u);break;case 13:gn(r,u,n),n&&h&4&&nm(r,u);break;case 22:u.memoizedState===null&&gn(r,u,n),Fi(u,u.return);break;case 30:break;default:gn(r,u,n)}t=t.sibling}}function lu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&zi(n))}function ou(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&zi(e))}function Kt(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)sm(e,t,n,i),t=t.sibling}function sm(e,t,n,i){var r=t.flags;switch(t.tag){case 0:case 11:case 15:Kt(e,t,n,i),r&2048&&Zi(9,t);break;case 1:Kt(e,t,n,i);break;case 3:Kt(e,t,n,i),r&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&zi(e)));break;case 12:if(r&2048){Kt(e,t,n,i),e=t.stateNode;try{var u=t.memoizedProps,h=u.id,x=u.onPostCommit;typeof x=="function"&&x(h,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(k){Te(t,t.return,k)}}else Kt(e,t,n,i);break;case 31:Kt(e,t,n,i);break;case 13:Kt(e,t,n,i);break;case 23:break;case 22:u=t.stateNode,h=t.alternate,t.memoizedState!==null?u._visibility&2?Kt(e,t,n,i):Ji(e,t):u._visibility&2?Kt(e,t,n,i):(u._visibility|=2,$a(e,t,n,i,(t.subtreeFlags&10256)!==0||!1)),r&2048&&lu(h,t);break;case 24:Kt(e,t,n,i),r&2048&&ou(t.alternate,t);break;default:Kt(e,t,n,i)}}function $a(e,t,n,i,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,h=t,x=n,k=i,M=h.flags;switch(h.tag){case 0:case 11:case 15:$a(u,h,x,k,r),Zi(8,h);break;case 23:break;case 22:var _=h.stateNode;h.memoizedState!==null?_._visibility&2?$a(u,h,x,k,r):Ji(u,h):(_._visibility|=2,$a(u,h,x,k,r)),r&&M&2048&&lu(h.alternate,h);break;case 24:$a(u,h,x,k,r),r&&M&2048&&ou(h.alternate,h);break;default:$a(u,h,x,k,r)}t=t.sibling}}function Ji(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,r=i.flags;switch(i.tag){case 22:Ji(n,i),r&2048&&lu(i.alternate,i);break;case 24:Ji(n,i),r&2048&&ou(i.alternate,i);break;default:Ji(n,i)}t=t.sibling}}var $i=8192;function Ia(e,t,n){if(e.subtreeFlags&$i)for(e=e.child;e!==null;)lm(e,t,n),e=e.sibling}function lm(e,t,n){switch(e.tag){case 26:Ia(e,t,n),e.flags&$i&&e.memoizedState!==null&&av(n,Yt,e.memoizedState,e.memoizedProps);break;case 5:Ia(e,t,n);break;case 3:case 4:var i=Yt;Yt=Rl(e.stateNode.containerInfo),Ia(e,t,n),Yt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=$i,$i=16777216,Ia(e,t,n),$i=i):Ia(e,t,n));break;default:Ia(e,t,n)}}function om(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ii(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];Pe=i,um(i,e)}om(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)rm(e),e=e.sibling}function rm(e){switch(e.tag){case 0:case 11:case 15:Ii(e),e.flags&2048&&Rn(9,e,e.return);break;case 3:Ii(e);break;case 12:Ii(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bl(e)):Ii(e);break;default:Ii(e)}}function bl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];Pe=i,um(i,e)}om(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Rn(8,t,t.return),bl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,bl(t));break;default:bl(t)}e=e.sibling}}function um(e,t){for(;Pe!==null;){var n=Pe;switch(n.tag){case 0:case 11:case 15:Rn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:zi(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Pe=i;else e:for(n=e;Pe!==null;){i=Pe;var r=i.sibling,u=i.return;if(Wh(i),i===n){Pe=null;break e}if(r!==null){r.return=u,Pe=r;break e}Pe=u}}}var xx={getCacheForType:function(e){var t=tt(Ge),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return tt(Ge).controller.signal}},vx=typeof WeakMap=="function"?WeakMap:Map,Ae=0,Ce=null,pe=null,ye=0,we=0,Tt=null,zn=!1,Pa=!1,ru=!1,yn=0,Ve=0,Bn=0,pa=0,uu=0,Et=0,Wa=0,Pi=null,gt=null,cu=!1,Sl=0,cm=0,kl=1/0,Al=null,Un=null,Je=0,_n=null,ei=null,xn=0,du=0,fu=null,dm=null,Wi=0,hu=null;function jt(){return(Ae&2)!==0&&ye!==0?ye&-ye:B.T!==null?vu():Ed()}function fm(){if(Et===0)if((ye&536870912)===0||ve){var e=Os;Os<<=1,(Os&3932160)===0&&(Os=262144),Et=e}else Et=536870912;return e=At.current,e!==null&&(e.flags|=32),Et}function yt(e,t,n){(e===Ce&&(we===2||we===9)||e.cancelPendingCommit!==null)&&(ti(e,0),Ln(e,ye,Et,!1)),bi(e,n),((Ae&2)===0||e!==Ce)&&(e===Ce&&((Ae&2)===0&&(pa|=n),Ve===4&&Ln(e,ye,Et,!1)),$t(e))}function hm(e,t,n){if((Ae&6)!==0)throw Error(l(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||vi(e,t),r=i?kx(e,t):pu(e,t,!0),u=i;do{if(r===0){Pa&&!i&&Ln(e,t,0,!1);break}else{if(n=e.current.alternate,u&&!bx(n)){r=pu(e,t,!1),u=!1;continue}if(r===2){if(u=t,e.errorRecoveryDisabledLanes&u)var h=0;else h=e.pendingLanes&-536870913,h=h!==0?h:h&536870912?536870912:0;if(h!==0){t=h;e:{var x=e;r=Pi;var k=x.current.memoizedState.isDehydrated;if(k&&(ti(x,h).flags|=256),h=pu(x,h,!1),h!==2){if(ru&&!k){x.errorRecoveryDisabledLanes|=u,pa|=u,r=4;break e}u=gt,gt=r,u!==null&&(gt===null?gt=u:gt.push.apply(gt,u))}r=h}if(u=!1,r!==2)continue}}if(r===1){ti(e,0),Ln(e,t,0,!0);break}e:{switch(i=e,u=r,u){case 0:case 1:throw Error(l(345));case 4:if((t&4194048)!==t)break;case 6:Ln(i,t,Et,!zn);break e;case 2:gt=null;break;case 3:case 5:break;default:throw Error(l(329))}if((t&62914560)===t&&(r=Sl+300-xt(),10<r)){if(Ln(i,t,Et,!zn),Rs(i,0,!0)!==0)break e;xn=t,i.timeoutHandle=Gm(mm.bind(null,i,n,gt,Al,cu,t,Et,pa,Wa,zn,u,"Throttled",-0,0),r);break e}mm(i,n,gt,Al,cu,t,Et,pa,Wa,zn,u,null,-0,0)}}break}while(!0);$t(e)}function mm(e,t,n,i,r,u,h,x,k,M,_,q,C,R){if(e.timeoutHandle=-1,q=t.subtreeFlags,q&8192||(q&16785408)===16785408){q={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:nn},lm(t,u,q);var ee=(u&62914560)===u?Sl-xt():(u&4194048)===u?cm-xt():0;if(ee=iv(q,ee),ee!==null){xn=u,e.cancelPendingCommit=ee(km.bind(null,e,t,u,n,i,r,h,x,k,_,q,null,C,R)),Ln(e,u,h,!M);return}}km(e,t,u,n,i,r,h,x,k)}function bx(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var r=n[i],u=r.getSnapshot;r=r.value;try{if(!St(u(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ln(e,t,n,i){t&=~uu,t&=~pa,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var r=t;0<r;){var u=31-bt(r),h=1<<u;i[u]=-1,r&=~h}n!==0&&Ad(e,n,t)}function wl(){return(Ae&6)===0?(es(0),!1):!0}function mu(){if(pe!==null){if(we===0)var e=pe.return;else e=pe,on=la=null,Cr(e),Xa=null,Ui=0,e=pe;for(;e!==null;)Xh(e.alternate,e),e=e.return;pe=null}}function ti(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Hx(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),xn=0,mu(),Ce=e,pe=n=sn(e.current,null),ye=t,we=0,Tt=null,zn=!1,Pa=vi(e,t),ru=!1,Wa=Et=uu=pa=Bn=Ve=0,gt=Pi=null,cu=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var r=31-bt(i),u=1<<r;t|=e[r],i&=~u}return yn=t,Xs(),n}function pm(e,t){fe=null,B.H=Gi,t===Ga||t===Ws?(t=Of(),we=3):t===xr?(t=Of(),we=4):we=t===Qr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Tt=t,pe===null&&(Ve=1,hl(e,Dt(t,e.current)))}function gm(){var e=At.current;return e===null?!0:(ye&4194048)===ye?Ut===null:(ye&62914560)===ye||(ye&536870912)!==0?e===Ut:!1}function ym(){var e=B.H;return B.H=Gi,e===null?Gi:e}function xm(){var e=B.A;return B.A=xx,e}function Tl(){Ve=4,zn||(ye&4194048)!==ye&&At.current!==null||(Pa=!0),(Bn&134217727)===0&&(pa&134217727)===0||Ce===null||Ln(Ce,ye,Et,!1)}function pu(e,t,n){var i=Ae;Ae|=2;var r=ym(),u=xm();(Ce!==e||ye!==t)&&(Al=null,ti(e,t)),t=!1;var h=Ve;e:do try{if(we!==0&&pe!==null){var x=pe,k=Tt;switch(we){case 8:mu(),h=6;break e;case 3:case 2:case 9:case 6:At.current===null&&(t=!0);var M=we;if(we=0,Tt=null,ni(e,x,k,M),n&&Pa){h=0;break e}break;default:M=we,we=0,Tt=null,ni(e,x,k,M)}}Sx(),h=Ve;break}catch(_){pm(e,_)}while(!0);return t&&e.shellSuspendCounter++,on=la=null,Ae=i,B.H=r,B.A=u,pe===null&&(Ce=null,ye=0,Xs()),h}function Sx(){for(;pe!==null;)vm(pe)}function kx(e,t){var n=Ae;Ae|=2;var i=ym(),r=xm();Ce!==e||ye!==t?(Al=null,kl=xt()+500,ti(e,t)):Pa=vi(e,t);e:do try{if(we!==0&&pe!==null){t=pe;var u=Tt;t:switch(we){case 1:we=0,Tt=null,ni(e,t,u,1);break;case 2:case 9:if(Mf(u)){we=0,Tt=null,bm(t);break}t=function(){we!==2&&we!==9||Ce!==e||(we=7),$t(e)},u.then(t,t);break e;case 3:we=7;break e;case 4:we=5;break e;case 7:Mf(u)?(we=0,Tt=null,bm(t)):(we=0,Tt=null,ni(e,t,u,7));break;case 5:var h=null;switch(pe.tag){case 26:h=pe.memoizedState;case 5:case 27:var x=pe;if(h?s0(h):x.stateNode.complete){we=0,Tt=null;var k=x.sibling;if(k!==null)pe=k;else{var M=x.return;M!==null?(pe=M,El(M)):pe=null}break t}}we=0,Tt=null,ni(e,t,u,5);break;case 6:we=0,Tt=null,ni(e,t,u,6);break;case 8:mu(),Ve=6;break e;default:throw Error(l(462))}}Ax();break}catch(_){pm(e,_)}while(!0);return on=la=null,B.H=i,B.A=r,Ae=n,pe!==null?0:(Ce=null,ye=0,Xs(),Ve)}function Ax(){for(;pe!==null&&!Qy();)vm(pe)}function vm(e){var t=Kh(e.alternate,e,yn);e.memoizedProps=e.pendingProps,t===null?El(e):pe=t}function bm(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_h(n,t,t.pendingProps,t.type,void 0,ye);break;case 11:t=_h(n,t,t.pendingProps,t.type.render,t.ref,ye);break;case 5:Cr(t);default:Xh(n,t),t=pe=xf(t,yn),t=Kh(n,t,yn)}e.memoizedProps=e.pendingProps,t===null?El(e):pe=t}function ni(e,t,n,i){on=la=null,Cr(t),Xa=null,Ui=0;var r=t.return;try{if(dx(e,r,t,n,ye)){Ve=1,hl(e,Dt(n,e.current)),pe=null;return}}catch(u){if(r!==null)throw pe=r,u;Ve=1,hl(e,Dt(n,e.current)),pe=null;return}t.flags&32768?(ve||i===1?e=!0:Pa||(ye&536870912)!==0?e=!1:(zn=e=!0,(i===2||i===9||i===3||i===6)&&(i=At.current,i!==null&&i.tag===13&&(i.flags|=16384))),Sm(t,e)):El(t)}function El(e){var t=e;do{if((t.flags&32768)!==0){Sm(t,zn);return}e=t.return;var n=mx(t.alternate,t,yn);if(n!==null){pe=n;return}if(t=t.sibling,t!==null){pe=t;return}pe=t=e}while(t!==null);Ve===0&&(Ve=5)}function Sm(e,t){do{var n=px(e.alternate,e);if(n!==null){n.flags&=32767,pe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){pe=e;return}pe=e=n}while(e!==null);Ve=6,pe=null}function km(e,t,n,i,r,u,h,x,k){e.cancelPendingCommit=null;do jl();while(Je!==0);if((Ae&6)!==0)throw Error(l(327));if(t!==null){if(t===e.current)throw Error(l(177));if(u=t.lanes|t.childLanes,u|=ar,n1(e,n,u,h,x,k),e===Ce&&(pe=Ce=null,ye=0),ei=t,_n=e,xn=n,du=u,fu=r,dm=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,jx(Ms,function(){return jm(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=B.T,B.T=null,r=$.p,$.p=2,h=Ae,Ae|=4;try{gx(e,t,n)}finally{Ae=h,$.p=r,B.T=i}}Je=1,Am(),wm(),Tm()}}function Am(){if(Je===1){Je=0;var e=_n,t=ei,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=B.T,B.T=null;var i=$.p;$.p=2;var r=Ae;Ae|=4;try{am(t,e);var u=ju,h=uf(e.containerInfo),x=u.focusedElem,k=u.selectionRange;if(h!==x&&x&&x.ownerDocument&&rf(x.ownerDocument.documentElement,x)){if(k!==null&&Po(x)){var M=k.start,_=k.end;if(_===void 0&&(_=M),"selectionStart"in x)x.selectionStart=M,x.selectionEnd=Math.min(_,x.value.length);else{var q=x.ownerDocument||document,C=q&&q.defaultView||window;if(C.getSelection){var R=C.getSelection(),ee=x.textContent.length,oe=Math.min(k.start,ee),Ne=k.end===void 0?oe:Math.min(k.end,ee);!R.extend&&oe>Ne&&(h=Ne,Ne=oe,oe=h);var E=of(x,oe),T=of(x,Ne);if(E&&T&&(R.rangeCount!==1||R.anchorNode!==E.node||R.anchorOffset!==E.offset||R.focusNode!==T.node||R.focusOffset!==T.offset)){var N=q.createRange();N.setStart(E.node,E.offset),R.removeAllRanges(),oe>Ne?(R.addRange(N),R.extend(T.node,T.offset)):(N.setEnd(T.node,T.offset),R.addRange(N))}}}}for(q=[],R=x;R=R.parentNode;)R.nodeType===1&&q.push({element:R,left:R.scrollLeft,top:R.scrollTop});for(typeof x.focus=="function"&&x.focus(),x=0;x<q.length;x++){var L=q[x];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}Vl=!!Eu,ju=Eu=null}finally{Ae=r,$.p=i,B.T=n}}e.current=t,Je=2}}function wm(){if(Je===2){Je=0;var e=_n,t=ei,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=B.T,B.T=null;var i=$.p;$.p=2;var r=Ae;Ae|=4;try{Ph(e,t.alternate,t)}finally{Ae=r,$.p=i,B.T=n}}Je=3}}function Tm(){if(Je===4||Je===3){Je=0,Zy();var e=_n,t=ei,n=xn,i=dm;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Je=5:(Je=0,ei=_n=null,Em(e,e.pendingLanes));var r=e.pendingLanes;if(r===0&&(Un=null),Ro(n),t=t.stateNode,vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(xi,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=B.T,r=$.p,$.p=2,B.T=null;try{for(var u=e.onRecoverableError,h=0;h<i.length;h++){var x=i[h];u(x.value,{componentStack:x.stack})}}finally{B.T=t,$.p=r}}(xn&3)!==0&&jl(),$t(e),r=e.pendingLanes,(n&261930)!==0&&(r&42)!==0?e===hu?Wi++:(Wi=0,hu=e):Wi=0,es(0)}}function Em(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,zi(t)))}function jl(){return Am(),wm(),Tm(),jm()}function jm(){if(Je!==5)return!1;var e=_n,t=du;du=0;var n=Ro(xn),i=B.T,r=$.p;try{$.p=32>n?32:n,B.T=null,n=fu,fu=null;var u=_n,h=xn;if(Je=0,ei=_n=null,xn=0,(Ae&6)!==0)throw Error(l(331));var x=Ae;if(Ae|=4,rm(u.current),sm(u,u.current,h,n),Ae=x,es(0,!1),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(xi,u)}catch{}return!0}finally{$.p=r,B.T=i,Em(e,t)}}function Nm(e,t,n){t=Dt(n,t),t=Xr(e.stateNode,t,2),e=Cn(e,t,2),e!==null&&(bi(e,2),$t(e))}function Te(e,t,n){if(e.tag===3)Nm(e,e,n);else for(;t!==null;){if(t.tag===3){Nm(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Un===null||!Un.has(i))){e=Dt(n,e),n=Mh(2),i=Cn(t,n,2),i!==null&&(Ch(n,i,t,e),bi(i,2),$t(i));break}}t=t.return}}function gu(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new vx;var r=new Set;i.set(t,r)}else r=i.get(t),r===void 0&&(r=new Set,i.set(t,r));r.has(n)||(ru=!0,r.add(n),e=wx.bind(null,e,t,n),t.then(e,e))}function wx(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ce===e&&(ye&n)===n&&(Ve===4||Ve===3&&(ye&62914560)===ye&&300>xt()-Sl?(Ae&2)===0&&ti(e,0):uu|=n,Wa===ye&&(Wa=0)),$t(e)}function Mm(e,t){t===0&&(t=kd()),e=aa(e,t),e!==null&&(bi(e,t),$t(e))}function Tx(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Mm(e,n)}function Ex(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(l(314))}i!==null&&i.delete(t),Mm(e,n)}function jx(e,t){return Mo(e,t)}var Nl=null,ai=null,yu=!1,Ml=!1,xu=!1,Vn=0;function $t(e){e!==ai&&e.next===null&&(ai===null?Nl=ai=e:ai=ai.next=e),Ml=!0,yu||(yu=!0,Mx())}function es(e,t){if(!xu&&Ml){xu=!0;do for(var n=!1,i=Nl;i!==null;){if(e!==0){var r=i.pendingLanes;if(r===0)var u=0;else{var h=i.suspendedLanes,x=i.pingedLanes;u=(1<<31-bt(42|e)+1)-1,u&=r&~(h&~x),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,Rm(i,u))}else u=ye,u=Rs(i,i===Ce?u:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(u&3)===0||vi(i,u)||(n=!0,Rm(i,u));i=i.next}while(n);xu=!1}}function Nx(){Cm()}function Cm(){Ml=yu=!1;var e=0;Vn!==0&&Vx()&&(e=Vn);for(var t=xt(),n=null,i=Nl;i!==null;){var r=i.next,u=Om(i,t);u===0?(i.next=null,n===null?Nl=r:n.next=r,r===null&&(ai=n)):(n=i,(e!==0||(u&3)!==0)&&(Ml=!0)),i=r}Je!==0&&Je!==5||es(e),Vn!==0&&(Vn=0)}function Om(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,r=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var h=31-bt(u),x=1<<h,k=r[h];k===-1?((x&n)===0||(x&i)!==0)&&(r[h]=t1(x,t)):k<=t&&(e.expiredLanes|=x),u&=~x}if(t=Ce,n=ye,n=Rs(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(we===2||we===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Co(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||vi(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Co(i),Ro(n)){case 2:case 8:n=bd;break;case 32:n=Ms;break;case 268435456:n=Sd;break;default:n=Ms}return i=Dm.bind(null,e),n=Mo(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Co(i),e.callbackPriority=2,e.callbackNode=null,2}function Dm(e,t){if(Je!==0&&Je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(jl()&&e.callbackNode!==n)return null;var i=ye;return i=Rs(e,e===Ce?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(hm(e,i,t),Om(e,xt()),e.callbackNode!=null&&e.callbackNode===n?Dm.bind(null,e):null)}function Rm(e,t){if(jl())return null;hm(e,t,!0)}function Mx(){qx(function(){(Ae&6)!==0?Mo(vd,Nx):Cm()})}function vu(){if(Vn===0){var e=Ya;e===0&&(e=Cs,Cs<<=1,(Cs&261888)===0&&(Cs=256)),Vn=e}return Vn}function zm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:_s(""+e)}function Bm(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Cx(e,t,n,i,r){if(t==="submit"&&n&&n.stateNode===r){var u=zm((r[dt]||null).action),h=i.submitter;h&&(t=(t=h[dt]||null)?zm(t.formAction):h.getAttribute("formAction"),t!==null&&(u=t,h=null));var x=new qs("action","action",null,i,r);e.push({event:x,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Vn!==0){var k=h?Bm(r,h):new FormData(r);Vr(n,{pending:!0,data:k,method:r.method,action:u},null,k)}}else typeof u=="function"&&(x.preventDefault(),k=h?Bm(r,h):new FormData(r),Vr(n,{pending:!0,data:k,method:r.method,action:u},u,k))},currentTarget:r}]})}}for(var bu=0;bu<nr.length;bu++){var Su=nr[bu],Ox=Su.toLowerCase(),Dx=Su[0].toUpperCase()+Su.slice(1);qt(Ox,"on"+Dx)}qt(ff,"onAnimationEnd"),qt(hf,"onAnimationIteration"),qt(mf,"onAnimationStart"),qt("dblclick","onDoubleClick"),qt("focusin","onFocus"),qt("focusout","onBlur"),qt(F1,"onTransitionRun"),qt(J1,"onTransitionStart"),qt($1,"onTransitionCancel"),qt(pf,"onTransitionEnd"),Na("onMouseEnter",["mouseout","mouseover"]),Na("onMouseLeave",["mouseout","mouseover"]),Na("onPointerEnter",["pointerout","pointerover"]),Na("onPointerLeave",["pointerout","pointerover"]),Wn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Wn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Wn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Wn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Wn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Wn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ts="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ts));function Um(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],r=i.event;i=i.listeners;e:{var u=void 0;if(t)for(var h=i.length-1;0<=h;h--){var x=i[h],k=x.instance,M=x.currentTarget;if(x=x.listener,k!==u&&r.isPropagationStopped())break e;u=x,r.currentTarget=M;try{u(r)}catch(_){Gs(_)}r.currentTarget=null,u=k}else for(h=0;h<i.length;h++){if(x=i[h],k=x.instance,M=x.currentTarget,x=x.listener,k!==u&&r.isPropagationStopped())break e;u=x,r.currentTarget=M;try{u(r)}catch(_){Gs(_)}r.currentTarget=null,u=k}}}}function ge(e,t){var n=t[zo];n===void 0&&(n=t[zo]=new Set);var i=e+"__bubble";n.has(i)||(_m(t,e,2,!1),n.add(i))}function ku(e,t,n){var i=0;t&&(i|=4),_m(n,e,i,t)}var Cl="_reactListening"+Math.random().toString(36).slice(2);function Au(e){if(!e[Cl]){e[Cl]=!0,Md.forEach(function(n){n!=="selectionchange"&&(Rx.has(n)||ku(n,!1,e),ku(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Cl]||(t[Cl]=!0,ku("selectionchange",!1,t))}}function _m(e,t,n,i){switch(f0(t)){case 2:var r=ov;break;case 8:r=rv;break;default:r=Lu}n=r.bind(null,t,n,e),r=void 0,!Ko||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),i?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function wu(e,t,n,i,r){var u=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var h=i.tag;if(h===3||h===4){var x=i.stateNode.containerInfo;if(x===r)break;if(h===4)for(h=i.return;h!==null;){var k=h.tag;if((k===3||k===4)&&h.stateNode.containerInfo===r)return;h=h.return}for(;x!==null;){if(h=Ta(x),h===null)return;if(k=h.tag,k===5||k===6||k===26||k===27){i=u=h;continue e}x=x.parentNode}}i=i.return}qd(function(){var M=u,_=qo(n),q=[];e:{var C=gf.get(e);if(C!==void 0){var R=qs,ee=e;switch(e){case"keypress":if(Vs(n)===0)break e;case"keydown":case"keyup":R=E1;break;case"focusin":ee="focus",R=Zo;break;case"focusout":ee="blur",R=Zo;break;case"beforeblur":case"afterblur":R=Zo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":R=Gd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":R=m1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":R=M1;break;case ff:case hf:case mf:R=y1;break;case pf:R=O1;break;case"scroll":case"scrollend":R=f1;break;case"wheel":R=R1;break;case"copy":case"cut":case"paste":R=v1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":R=Qd;break;case"toggle":case"beforetoggle":R=B1}var oe=(t&4)!==0,Ne=!oe&&(e==="scroll"||e==="scrollend"),E=oe?C!==null?C+"Capture":null:C;oe=[];for(var T=M,N;T!==null;){var L=T;if(N=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||N===null||E===null||(L=Ai(T,E),L!=null&&oe.push(ns(T,L,N))),Ne)break;T=T.return}0<oe.length&&(C=new R(C,ee,null,n,_),q.push({event:C,listeners:oe}))}}if((t&7)===0){e:{if(C=e==="mouseover"||e==="pointerover",R=e==="mouseout"||e==="pointerout",C&&n!==Ho&&(ee=n.relatedTarget||n.fromElement)&&(Ta(ee)||ee[wa]))break e;if((R||C)&&(C=_.window===_?_:(C=_.ownerDocument)?C.defaultView||C.parentWindow:window,R?(ee=n.relatedTarget||n.toElement,R=M,ee=ee?Ta(ee):null,ee!==null&&(Ne=m(ee),oe=ee.tag,ee!==Ne||oe!==5&&oe!==27&&oe!==6)&&(ee=null)):(R=null,ee=M),R!==ee)){if(oe=Gd,L="onMouseLeave",E="onMouseEnter",T="mouse",(e==="pointerout"||e==="pointerover")&&(oe=Qd,L="onPointerLeave",E="onPointerEnter",T="pointer"),Ne=R==null?C:ki(R),N=ee==null?C:ki(ee),C=new oe(L,T+"leave",R,n,_),C.target=Ne,C.relatedTarget=N,L=null,Ta(_)===M&&(oe=new oe(E,T+"enter",ee,n,_),oe.target=N,oe.relatedTarget=Ne,L=oe),Ne=L,R&&ee)t:{for(oe=zx,E=R,T=ee,N=0,L=E;L;L=oe(L))N++;L=0;for(var ie=T;ie;ie=oe(ie))L++;for(;0<N-L;)E=oe(E),N--;for(;0<L-N;)T=oe(T),L--;for(;N--;){if(E===T||T!==null&&E===T.alternate){oe=E;break t}E=oe(E),T=oe(T)}oe=null}else oe=null;R!==null&&Lm(q,C,R,oe,!1),ee!==null&&Ne!==null&&Lm(q,Ne,ee,oe,!0)}}e:{if(C=M?ki(M):window,R=C.nodeName&&C.nodeName.toLowerCase(),R==="select"||R==="input"&&C.type==="file")var Se=ef;else if(Pd(C))if(tf)Se=X1;else{Se=K1;var ae=Y1}else R=C.nodeName,!R||R.toLowerCase()!=="input"||C.type!=="checkbox"&&C.type!=="radio"?M&&Vo(M.elementType)&&(Se=ef):Se=G1;if(Se&&(Se=Se(e,M))){Wd(q,Se,n,_);break e}ae&&ae(e,C,M),e==="focusout"&&M&&C.type==="number"&&M.memoizedProps.value!=null&&Lo(C,"number",C.value)}switch(ae=M?ki(M):window,e){case"focusin":(Pd(ae)||ae.contentEditable==="true")&&(za=ae,Wo=M,Oi=null);break;case"focusout":Oi=Wo=za=null;break;case"mousedown":er=!0;break;case"contextmenu":case"mouseup":case"dragend":er=!1,cf(q,n,_);break;case"selectionchange":if(Z1)break;case"keydown":case"keyup":cf(q,n,_)}var he;if(Jo)e:{switch(e){case"compositionstart":var xe="onCompositionStart";break e;case"compositionend":xe="onCompositionEnd";break e;case"compositionupdate":xe="onCompositionUpdate";break e}xe=void 0}else Ra?$d(e,n)&&(xe="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(xe="onCompositionStart");xe&&(Zd&&n.locale!=="ko"&&(Ra||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&Ra&&(he=Yd()):(An=_,Go="value"in An?An.value:An.textContent,Ra=!0)),ae=Ol(M,xe),0<ae.length&&(xe=new Xd(xe,e,null,n,_),q.push({event:xe,listeners:ae}),he?xe.data=he:(he=Id(n),he!==null&&(xe.data=he)))),(he=_1?L1(e,n):V1(e,n))&&(xe=Ol(M,"onBeforeInput"),0<xe.length&&(ae=new Xd("onBeforeInput","beforeinput",null,n,_),q.push({event:ae,listeners:xe}),ae.data=he)),Cx(q,e,M,n,_)}Um(q,t)})}function ns(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ol(e,t){for(var n=t+"Capture",i=[];e!==null;){var r=e,u=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||u===null||(r=Ai(e,n),r!=null&&i.unshift(ns(e,r,u)),r=Ai(e,t),r!=null&&i.push(ns(e,r,u))),e.tag===3)return i;e=e.return}return[]}function zx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Lm(e,t,n,i,r){for(var u=t._reactName,h=[];n!==null&&n!==i;){var x=n,k=x.alternate,M=x.stateNode;if(x=x.tag,k!==null&&k===i)break;x!==5&&x!==26&&x!==27||M===null||(k=M,r?(M=Ai(n,u),M!=null&&h.unshift(ns(n,M,k))):r||(M=Ai(n,u),M!=null&&h.push(ns(n,M,k)))),n=n.return}h.length!==0&&e.push({event:t,listeners:h})}var Bx=/\r\n?/g,Ux=/\u0000|\uFFFD/g;function Vm(e){return(typeof e=="string"?e:""+e).replace(Bx,`
`).replace(Ux,"")}function Hm(e,t){return t=Vm(t),Vm(e)===t}function je(e,t,n,i,r,u){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Ca(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Ca(e,""+i);break;case"className":Bs(e,"class",i);break;case"tabIndex":Bs(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Bs(e,n,i);break;case"style":Vd(e,i,u);break;case"data":if(t!=="object"){Bs(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=_s(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(t!=="input"&&je(e,t,"name",r.name,r,null),je(e,t,"formEncType",r.formEncType,r,null),je(e,t,"formMethod",r.formMethod,r,null),je(e,t,"formTarget",r.formTarget,r,null)):(je(e,t,"encType",r.encType,r,null),je(e,t,"method",r.method,r,null),je(e,t,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=_s(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=nn);break;case"onScroll":i!=null&&ge("scroll",e);break;case"onScrollEnd":i!=null&&ge("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(l(61));if(n=i.__html,n!=null){if(r.children!=null)throw Error(l(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=_s(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ge("beforetoggle",e),ge("toggle",e),zs(e,"popover",i);break;case"xlinkActuate":tn(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":tn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":tn(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":tn(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":tn(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":tn(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":tn(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":tn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":tn(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":zs(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=c1.get(n)||n,zs(e,n,i))}}function Tu(e,t,n,i,r,u){switch(n){case"style":Vd(e,i,u);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(l(61));if(n=i.__html,n!=null){if(r.children!=null)throw Error(l(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ca(e,i):(typeof i=="number"||typeof i=="bigint")&&Ca(e,""+i);break;case"onScroll":i!=null&&ge("scroll",e);break;case"onScrollEnd":i!=null&&ge("scrollend",e);break;case"onClick":i!=null&&(e.onclick=nn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Cd.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),t=n.slice(2,r?n.length-7:void 0),u=e[dt]||null,u=u!=null?u[n]:null,typeof u=="function"&&e.removeEventListener(t,u,r),typeof i=="function")){typeof u!="function"&&u!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,r);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):zs(e,n,i)}}}function at(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var i=!1,r=!1,u;for(u in n)if(n.hasOwnProperty(u)){var h=n[u];if(h!=null)switch(u){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(l(137,t));default:je(e,t,u,h,n,null)}}r&&je(e,t,"srcSet",n.srcSet,n,null),i&&je(e,t,"src",n.src,n,null);return;case"input":ge("invalid",e);var x=u=h=r=null,k=null,M=null;for(i in n)if(n.hasOwnProperty(i)){var _=n[i];if(_!=null)switch(i){case"name":r=_;break;case"type":h=_;break;case"checked":k=_;break;case"defaultChecked":M=_;break;case"value":u=_;break;case"defaultValue":x=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(l(137,t));break;default:je(e,t,i,_,n,null)}}Bd(e,u,x,k,M,h,r,!1);return;case"select":ge("invalid",e),i=h=u=null;for(r in n)if(n.hasOwnProperty(r)&&(x=n[r],x!=null))switch(r){case"value":u=x;break;case"defaultValue":h=x;break;case"multiple":i=x;default:je(e,t,r,x,n,null)}t=u,n=h,e.multiple=!!i,t!=null?Ma(e,!!i,t,!1):n!=null&&Ma(e,!!i,n,!0);return;case"textarea":ge("invalid",e),u=r=i=null;for(h in n)if(n.hasOwnProperty(h)&&(x=n[h],x!=null))switch(h){case"value":i=x;break;case"defaultValue":r=x;break;case"children":u=x;break;case"dangerouslySetInnerHTML":if(x!=null)throw Error(l(91));break;default:je(e,t,h,x,n,null)}_d(e,i,r,u);return;case"option":for(k in n)if(n.hasOwnProperty(k)&&(i=n[k],i!=null))switch(k){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:je(e,t,k,i,n,null)}return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(i=0;i<ts.length;i++)ge(ts[i],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(M in n)if(n.hasOwnProperty(M)&&(i=n[M],i!=null))switch(M){case"children":case"dangerouslySetInnerHTML":throw Error(l(137,t));default:je(e,t,M,i,n,null)}return;default:if(Vo(t)){for(_ in n)n.hasOwnProperty(_)&&(i=n[_],i!==void 0&&Tu(e,t,_,i,n,void 0));return}}for(x in n)n.hasOwnProperty(x)&&(i=n[x],i!=null&&je(e,t,x,i,n,null))}function _x(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,u=null,h=null,x=null,k=null,M=null,_=null;for(R in n){var q=n[R];if(n.hasOwnProperty(R)&&q!=null)switch(R){case"checked":break;case"value":break;case"defaultValue":k=q;default:i.hasOwnProperty(R)||je(e,t,R,null,i,q)}}for(var C in i){var R=i[C];if(q=n[C],i.hasOwnProperty(C)&&(R!=null||q!=null))switch(C){case"type":u=R;break;case"name":r=R;break;case"checked":M=R;break;case"defaultChecked":_=R;break;case"value":h=R;break;case"defaultValue":x=R;break;case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(l(137,t));break;default:R!==q&&je(e,t,C,R,i,q)}}_o(e,h,x,k,M,_,u,r);return;case"select":R=h=x=C=null;for(u in n)if(k=n[u],n.hasOwnProperty(u)&&k!=null)switch(u){case"value":break;case"multiple":R=k;default:i.hasOwnProperty(u)||je(e,t,u,null,i,k)}for(r in i)if(u=i[r],k=n[r],i.hasOwnProperty(r)&&(u!=null||k!=null))switch(r){case"value":C=u;break;case"defaultValue":x=u;break;case"multiple":h=u;default:u!==k&&je(e,t,r,u,i,k)}t=x,n=h,i=R,C!=null?Ma(e,!!n,C,!1):!!i!=!!n&&(t!=null?Ma(e,!!n,t,!0):Ma(e,!!n,n?[]:"",!1));return;case"textarea":R=C=null;for(x in n)if(r=n[x],n.hasOwnProperty(x)&&r!=null&&!i.hasOwnProperty(x))switch(x){case"value":break;case"children":break;default:je(e,t,x,null,i,r)}for(h in i)if(r=i[h],u=n[h],i.hasOwnProperty(h)&&(r!=null||u!=null))switch(h){case"value":C=r;break;case"defaultValue":R=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(l(91));break;default:r!==u&&je(e,t,h,r,i,u)}Ud(e,C,R);return;case"option":for(var ee in n)if(C=n[ee],n.hasOwnProperty(ee)&&C!=null&&!i.hasOwnProperty(ee))switch(ee){case"selected":e.selected=!1;break;default:je(e,t,ee,null,i,C)}for(k in i)if(C=i[k],R=n[k],i.hasOwnProperty(k)&&C!==R&&(C!=null||R!=null))switch(k){case"selected":e.selected=C&&typeof C!="function"&&typeof C!="symbol";break;default:je(e,t,k,C,i,R)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var oe in n)C=n[oe],n.hasOwnProperty(oe)&&C!=null&&!i.hasOwnProperty(oe)&&je(e,t,oe,null,i,C);for(M in i)if(C=i[M],R=n[M],i.hasOwnProperty(M)&&C!==R&&(C!=null||R!=null))switch(M){case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(l(137,t));break;default:je(e,t,M,C,i,R)}return;default:if(Vo(t)){for(var Ne in n)C=n[Ne],n.hasOwnProperty(Ne)&&C!==void 0&&!i.hasOwnProperty(Ne)&&Tu(e,t,Ne,void 0,i,C);for(_ in i)C=i[_],R=n[_],!i.hasOwnProperty(_)||C===R||C===void 0&&R===void 0||Tu(e,t,_,C,i,R);return}}for(var E in n)C=n[E],n.hasOwnProperty(E)&&C!=null&&!i.hasOwnProperty(E)&&je(e,t,E,null,i,C);for(q in i)C=i[q],R=n[q],!i.hasOwnProperty(q)||C===R||C==null&&R==null||je(e,t,q,C,i,R)}function qm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Lx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var r=n[i],u=r.transferSize,h=r.initiatorType,x=r.duration;if(u&&x&&qm(h)){for(h=0,x=r.responseEnd,i+=1;i<n.length;i++){var k=n[i],M=k.startTime;if(M>x)break;var _=k.transferSize,q=k.initiatorType;_&&qm(q)&&(k=k.responseEnd,h+=_*(k<x?1:(x-M)/(k-M)))}if(--i,t+=8*(u+h)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Eu=null,ju=null;function Dl(e){return e.nodeType===9?e:e.ownerDocument}function Ym(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Km(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Nu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Mu=null;function Vx(){var e=window.event;return e&&e.type==="popstate"?e===Mu?!1:(Mu=e,!0):(Mu=null,!1)}var Gm=typeof setTimeout=="function"?setTimeout:void 0,Hx=typeof clearTimeout=="function"?clearTimeout:void 0,Xm=typeof Promise=="function"?Promise:void 0,qx=typeof queueMicrotask=="function"?queueMicrotask:typeof Xm<"u"?function(e){return Xm.resolve(null).then(e).catch(Yx)}:Gm;function Yx(e){setTimeout(function(){throw e})}function Hn(e){return e==="head"}function Qm(e,t){var n=t,i=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(r),oi(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")as(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,as(n);for(var u=n.firstChild;u;){var h=u.nextSibling,x=u.nodeName;u[Si]||x==="SCRIPT"||x==="STYLE"||x==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=h}}else n==="body"&&as(e.ownerDocument.body);n=r}while(n);oi(t)}function Zm(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Cu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Cu(n),Bo(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Kx(e,t,n,i){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Si])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=_t(e.nextSibling),e===null)break}return null}function Gx(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=_t(e.nextSibling),e===null))return null;return e}function Fm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=_t(e.nextSibling),e===null))return null;return e}function Ou(e){return e.data==="$?"||e.data==="$~"}function Du(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Xx(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function _t(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Ru=null;function Jm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return _t(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function $m(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Im(e,t,n){switch(t=Dl(n),e){case"html":if(e=t.documentElement,!e)throw Error(l(452));return e;case"head":if(e=t.head,!e)throw Error(l(453));return e;case"body":if(e=t.body,!e)throw Error(l(454));return e;default:throw Error(l(451))}}function as(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bo(e)}var Lt=new Map,Pm=new Set;function Rl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var vn=$.d;$.d={f:Qx,r:Zx,D:Fx,C:Jx,L:$x,m:Ix,X:Wx,S:Px,M:ev};function Qx(){var e=vn.f(),t=wl();return e||t}function Zx(e){var t=Ea(e);t!==null&&t.tag===5&&t.type==="form"?ph(t):vn.r(e)}var ii=typeof document>"u"?null:document;function Wm(e,t,n){var i=ii;if(i&&typeof t=="string"&&t){var r=Ct(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),Pm.has(r)||(Pm.add(r),e={rel:e,crossOrigin:n,href:t},i.querySelector(r)===null&&(t=i.createElement("link"),at(t,"link",e),Ie(t),i.head.appendChild(t)))}}function Fx(e){vn.D(e),Wm("dns-prefetch",e,null)}function Jx(e,t){vn.C(e,t),Wm("preconnect",e,t)}function $x(e,t,n){vn.L(e,t,n);var i=ii;if(i&&e&&t){var r='link[rel="preload"][as="'+Ct(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+Ct(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+Ct(n.imageSizes)+'"]')):r+='[href="'+Ct(e)+'"]';var u=r;switch(t){case"style":u=si(e);break;case"script":u=li(e)}Lt.has(u)||(e=v({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Lt.set(u,e),i.querySelector(r)!==null||t==="style"&&i.querySelector(is(u))||t==="script"&&i.querySelector(ss(u))||(t=i.createElement("link"),at(t,"link",e),Ie(t),i.head.appendChild(t)))}}function Ix(e,t){vn.m(e,t);var n=ii;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+Ct(i)+'"][href="'+Ct(e)+'"]',u=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=li(e)}if(!Lt.has(u)&&(e=v({rel:"modulepreload",href:e},t),Lt.set(u,e),n.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ss(u)))return}i=n.createElement("link"),at(i,"link",e),Ie(i),n.head.appendChild(i)}}}function Px(e,t,n){vn.S(e,t,n);var i=ii;if(i&&e){var r=ja(i).hoistableStyles,u=si(e);t=t||"default";var h=r.get(u);if(!h){var x={loading:0,preload:null};if(h=i.querySelector(is(u)))x.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Lt.get(u))&&zu(e,n);var k=h=i.createElement("link");Ie(k),at(k,"link",e),k._p=new Promise(function(M,_){k.onload=M,k.onerror=_}),k.addEventListener("load",function(){x.loading|=1}),k.addEventListener("error",function(){x.loading|=2}),x.loading|=4,zl(h,t,i)}h={type:"stylesheet",instance:h,count:1,state:x},r.set(u,h)}}}function Wx(e,t){vn.X(e,t);var n=ii;if(n&&e){var i=ja(n).hoistableScripts,r=li(e),u=i.get(r);u||(u=n.querySelector(ss(r)),u||(e=v({src:e,async:!0},t),(t=Lt.get(r))&&Bu(e,t),u=n.createElement("script"),Ie(u),at(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},i.set(r,u))}}function ev(e,t){vn.M(e,t);var n=ii;if(n&&e){var i=ja(n).hoistableScripts,r=li(e),u=i.get(r);u||(u=n.querySelector(ss(r)),u||(e=v({src:e,async:!0,type:"module"},t),(t=Lt.get(r))&&Bu(e,t),u=n.createElement("script"),Ie(u),at(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},i.set(r,u))}}function e0(e,t,n,i){var r=(r=re.current)?Rl(r):null;if(!r)throw Error(l(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=si(n.href),n=ja(r).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=si(n.href);var u=ja(r).hoistableStyles,h=u.get(e);if(h||(r=r.ownerDocument||r,h={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,h),(u=r.querySelector(is(e)))&&!u._p&&(h.instance=u,h.state.loading=5),Lt.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Lt.set(e,n),u||tv(r,e,n,h.state))),t&&i===null)throw Error(l(528,""));return h}if(t&&i!==null)throw Error(l(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=li(n),n=ja(r).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(l(444,e))}}function si(e){return'href="'+Ct(e)+'"'}function is(e){return'link[rel="stylesheet"]['+e+"]"}function t0(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function tv(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),at(t,"link",n),Ie(t),e.head.appendChild(t))}function li(e){return'[src="'+Ct(e)+'"]'}function ss(e){return"script[async]"+e}function n0(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ct(n.href)+'"]');if(i)return t.instance=i,Ie(i),i;var r=v({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Ie(i),at(i,"style",r),zl(i,n.precedence,e),t.instance=i;case"stylesheet":r=si(n.href);var u=e.querySelector(is(r));if(u)return t.state.loading|=4,t.instance=u,Ie(u),u;i=t0(n),(r=Lt.get(r))&&zu(i,r),u=(e.ownerDocument||e).createElement("link"),Ie(u);var h=u;return h._p=new Promise(function(x,k){h.onload=x,h.onerror=k}),at(u,"link",i),t.state.loading|=4,zl(u,n.precedence,e),t.instance=u;case"script":return u=li(n.src),(r=e.querySelector(ss(u)))?(t.instance=r,Ie(r),r):(i=n,(r=Lt.get(u))&&(i=v({},n),Bu(i,r)),e=e.ownerDocument||e,r=e.createElement("script"),Ie(r),at(r,"link",i),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(l(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,zl(i,n.precedence,e));return t.instance}function zl(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,u=r,h=0;h<i.length;h++){var x=i[h];if(x.dataset.precedence===t)u=x;else if(u!==r)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function zu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Bu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Bl=null;function a0(e,t,n){if(Bl===null){var i=new Map,r=Bl=new Map;r.set(n,i)}else r=Bl,i=r.get(n),i||(i=new Map,r.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var u=n[r];if(!(u[Si]||u[We]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var h=u.getAttribute(t)||"";h=e+h;var x=i.get(h);x?x.push(u):i.set(h,[u])}}return i}function i0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function nv(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function s0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function av(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var r=si(i.href),u=t.querySelector(is(r));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ul.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=u,Ie(u);return}u=t.ownerDocument||t,i=t0(i),(r=Lt.get(r))&&zu(i,r),u=u.createElement("link"),Ie(u);var h=u;h._p=new Promise(function(x,k){h.onload=x,h.onerror=k}),at(u,"link",i),n.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ul.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Uu=0;function iv(e,t){return e.stylesheets&&e.count===0&&Ll(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Ll(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&Uu===0&&(Uu=62500*Lx());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ll(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Uu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(r)}}:null}function Ul(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ll(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var _l=null;function Ll(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,_l=new Map,t.forEach(sv,e),_l=null,Ul.call(e))}function sv(e,t){if(!(t.state.loading&4)){var n=_l.get(e);if(n)var i=n.get(null);else{n=new Map,_l.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<r.length;u++){var h=r[u];(h.nodeName==="LINK"||h.getAttribute("media")!=="not all")&&(n.set(h.dataset.precedence,h),i=h)}i&&n.set(null,i)}r=t.instance,h=r.getAttribute("data-precedence"),u=n.get(h)||i,u===i&&n.set(null,r),n.set(h,r),this.count++,i=Ul.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),u?u.parentNode.insertBefore(r,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var ls={$$typeof:K,Provider:null,Consumer:null,_currentValue:P,_currentValue2:P,_threadCount:0};function lv(e,t,n,i,r,u,h,x,k){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Oo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oo(0),this.hiddenUpdates=Oo(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=u,this.onRecoverableError=h,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.incompleteTransitions=new Map}function l0(e,t,n,i,r,u,h,x,k,M,_,q){return e=new lv(e,t,n,h,k,M,_,q,x),t=1,u===!0&&(t|=24),u=kt(3,null,null,t),e.current=u,u.stateNode=e,t=pr(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:i,isDehydrated:n,cache:t},vr(u),e}function o0(e){return e?(e=_a,e):_a}function r0(e,t,n,i,r,u){r=o0(r),i.context===null?i.context=r:i.pendingContext=r,i=Mn(t),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=Cn(e,i,t),n!==null&&(yt(n,e,t),Li(n,e,t))}function u0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function _u(e,t){u0(e,t),(e=e.alternate)&&u0(e,t)}function c0(e){if(e.tag===13||e.tag===31){var t=aa(e,67108864);t!==null&&yt(t,e,67108864),_u(e,67108864)}}function d0(e){if(e.tag===13||e.tag===31){var t=jt();t=Do(t);var n=aa(e,t);n!==null&&yt(n,e,t),_u(e,t)}}var Vl=!0;function ov(e,t,n,i){var r=B.T;B.T=null;var u=$.p;try{$.p=2,Lu(e,t,n,i)}finally{$.p=u,B.T=r}}function rv(e,t,n,i){var r=B.T;B.T=null;var u=$.p;try{$.p=8,Lu(e,t,n,i)}finally{$.p=u,B.T=r}}function Lu(e,t,n,i){if(Vl){var r=Vu(i);if(r===null)wu(e,t,i,Hl,n),h0(e,i);else if(cv(r,e,t,n,i))i.stopPropagation();else if(h0(e,i),t&4&&-1<uv.indexOf(e)){for(;r!==null;){var u=Ea(r);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var h=Pn(u.pendingLanes);if(h!==0){var x=u;for(x.pendingLanes|=2,x.entangledLanes|=2;h;){var k=1<<31-bt(h);x.entanglements[1]|=k,h&=~k}$t(u),(Ae&6)===0&&(kl=xt()+500,es(0))}}break;case 31:case 13:x=aa(u,2),x!==null&&yt(x,u,2),wl(),_u(u,2)}if(u=Vu(i),u===null&&wu(e,t,i,Hl,n),u===r)break;r=u}r!==null&&i.stopPropagation()}else wu(e,t,i,null,n)}}function Vu(e){return e=qo(e),Hu(e)}var Hl=null;function Hu(e){if(Hl=null,e=Ta(e),e!==null){var t=m(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=f(t),e!==null)return e;e=null}else if(n===31){if(e=p(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Hl=e,null}function f0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Fy()){case vd:return 2;case bd:return 8;case Ms:case Jy:return 32;case Sd:return 268435456;default:return 32}default:return 32}}var qu=!1,qn=null,Yn=null,Kn=null,os=new Map,rs=new Map,Gn=[],uv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function h0(e,t){switch(e){case"focusin":case"focusout":qn=null;break;case"dragenter":case"dragleave":Yn=null;break;case"mouseover":case"mouseout":Kn=null;break;case"pointerover":case"pointerout":os.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":rs.delete(t.pointerId)}}function us(e,t,n,i,r,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:u,targetContainers:[r]},t!==null&&(t=Ea(t),t!==null&&c0(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function cv(e,t,n,i,r){switch(t){case"focusin":return qn=us(qn,e,t,n,i,r),!0;case"dragenter":return Yn=us(Yn,e,t,n,i,r),!0;case"mouseover":return Kn=us(Kn,e,t,n,i,r),!0;case"pointerover":var u=r.pointerId;return os.set(u,us(os.get(u)||null,e,t,n,i,r)),!0;case"gotpointercapture":return u=r.pointerId,rs.set(u,us(rs.get(u)||null,e,t,n,i,r)),!0}return!1}function m0(e){var t=Ta(e.target);if(t!==null){var n=m(t);if(n!==null){if(t=n.tag,t===13){if(t=f(n),t!==null){e.blockedOn=t,jd(e.priority,function(){d0(n)});return}}else if(t===31){if(t=p(n),t!==null){e.blockedOn=t,jd(e.priority,function(){d0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ql(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Vu(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Ho=i,n.target.dispatchEvent(i),Ho=null}else return t=Ea(n),t!==null&&c0(t),e.blockedOn=n,!1;t.shift()}return!0}function p0(e,t,n){ql(e)&&n.delete(t)}function dv(){qu=!1,qn!==null&&ql(qn)&&(qn=null),Yn!==null&&ql(Yn)&&(Yn=null),Kn!==null&&ql(Kn)&&(Kn=null),os.forEach(p0),rs.forEach(p0)}function Yl(e,t){e.blockedOn===t&&(e.blockedOn=null,qu||(qu=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,dv)))}var Kl=null;function g0(e){Kl!==e&&(Kl=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){Kl===e&&(Kl=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],r=e[t+2];if(typeof i!="function"){if(Hu(i||n)===null)continue;break}var u=Ea(n);u!==null&&(e.splice(t,3),t-=3,Vr(u,{pending:!0,data:r,method:n.method,action:i},i,r))}}))}function oi(e){function t(k){return Yl(k,e)}qn!==null&&Yl(qn,e),Yn!==null&&Yl(Yn,e),Kn!==null&&Yl(Kn,e),os.forEach(t),rs.forEach(t);for(var n=0;n<Gn.length;n++){var i=Gn[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Gn.length&&(n=Gn[0],n.blockedOn===null);)m0(n),n.blockedOn===null&&Gn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var r=n[i],u=n[i+1],h=r[dt]||null;if(typeof u=="function")h||g0(n);else if(h){var x=null;if(u&&u.hasAttribute("formAction")){if(r=u,h=u[dt]||null)x=h.formAction;else if(Hu(r)!==null)continue}else x=h.action;typeof x=="function"?n[i+1]=x:(n.splice(i,3),i-=3),g0(n)}}}function y0(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(h){return r=h})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function Yu(e){this._internalRoot=e}Gl.prototype.render=Yu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(l(409));var n=t.current,i=jt();r0(n,i,e,t,null,null)},Gl.prototype.unmount=Yu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;r0(e.current,2,null,e,null,null),wl(),t[wa]=null}};function Gl(e){this._internalRoot=e}Gl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ed();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Gn.length&&t!==0&&t<Gn[n].priority;n++);Gn.splice(n,0,e),n===0&&m0(e)}};var x0=s.version;if(x0!=="19.2.7")throw Error(l(527,x0,"19.2.7"));$.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=g(t),e=e!==null?b(e):null,e=e===null?null:e.stateNode,e};var fv={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xl.isDisabled&&Xl.supportsFiber)try{xi=Xl.inject(fv),vt=Xl}catch{}}return ds.createRoot=function(e,t){if(!c(e))throw Error(l(299));var n=!1,i="",r=Th,u=Eh,h=jh;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(h=t.onRecoverableError)),t=l0(e,1,!1,null,null,n,i,null,r,u,h,y0),e[wa]=t.current,Au(e),new Yu(t)},ds.hydrateRoot=function(e,t,n){if(!c(e))throw Error(l(299));var i=!1,r="",u=Th,h=Eh,x=jh,k=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError),n.formState!==void 0&&(k=n.formState)),t=l0(e,1,!0,t,n??null,i,r,k,u,h,x,y0),t.context=o0(null),n=t.current,i=jt(),i=Do(i),r=Mn(i),r.callback=null,Cn(n,r,i),n=i,t.current.lanes=n,bi(t,n),$t(t),e[wa]=t.current,Au(e),new Gl(t)},ds.version="19.2.7",ds}var N0;function kv(){if(N0)return Xu.exports;N0=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(s){console.error(s)}}return a(),Xu.exports=Sv(),Xu.exports}var Av=kv();const qc=Y.createContext({});function Yc(a){const s=Y.useRef(null);return s.current===null&&(s.current=a()),s.current}const wv=typeof window<"u",Kc=wv?Y.useLayoutEffect:Y.useEffect,bo=Y.createContext(null);function Gc(a,s){a.indexOf(s)===-1&&a.push(s)}function oo(a,s){const o=a.indexOf(s);o>-1&&a.splice(o,1)}const en=(a,s,o)=>o>s?s:o<a?a:o;let Xc=()=>{};const Fn={},tg=a=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a),ng=a=>typeof a=="object"&&a!==null,ag=a=>/^0[^.\s]+$/u.test(a);function ig(a){let s;return()=>(s===void 0&&(s=a()),s)}const Ht=a=>a,ws=(...a)=>a.reduce((s,o)=>l=>o(s(l))),bs=(a,s,o)=>{const l=s-a;return l?(o-a)/l:1};class Qc{constructor(){this.subscriptions=[]}add(s){return Gc(this.subscriptions,s),()=>oo(this.subscriptions,s)}notify(s,o,l){const c=this.subscriptions.length;if(c)if(c===1)this.subscriptions[0](s,o,l);else for(let m=0;m<c;m++){const f=this.subscriptions[m];f&&f(s,o,l)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Nt=a=>a*1e3,Vt=a=>a/1e3,sg=(a,s)=>s?a*(1e3/s):0,lg=(a,s,o)=>(((1-3*o+3*s)*a+(3*o-6*s))*a+3*s)*a,Tv=1e-7,Ev=12;function jv(a,s,o,l,c){let m,f,p=0;do f=s+(o-s)/2,m=lg(f,l,c)-a,m>0?o=f:s=f;while(Math.abs(m)>Tv&&++p<Ev);return f}function Ts(a,s,o,l){if(a===s&&o===l)return Ht;const c=m=>jv(m,0,1,a,o);return m=>m===0||m===1?m:lg(c(m),s,l)}const og=a=>s=>s<=.5?a(2*s)/2:(2-a(2*(1-s)))/2,rg=a=>s=>1-a(1-s),ug=Ts(.33,1.53,.69,.99),Zc=rg(ug),cg=og(Zc),dg=a=>a>=1?1:(a*=2)<1?.5*Zc(a):.5*(2-Math.pow(2,-10*(a-1))),Fc=a=>1-Math.sin(Math.acos(a)),fg=rg(Fc),hg=og(Fc),Nv=Ts(.42,0,1,1),Mv=Ts(0,0,.58,1),mg=Ts(.42,0,.58,1),Cv=a=>Array.isArray(a)&&typeof a[0]!="number",pg=a=>Array.isArray(a)&&typeof a[0]=="number",Ov={linear:Ht,easeIn:Nv,easeInOut:mg,easeOut:Mv,circIn:Fc,circInOut:hg,circOut:fg,backIn:Zc,backInOut:cg,backOut:ug,anticipate:dg},Dv=a=>typeof a=="string",M0=a=>{if(pg(a)){Xc(a.length===4);const[s,o,l,c]=a;return Ts(s,o,l,c)}else if(Dv(a))return Ov[a];return a},Ql=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Rv(a){let s=new Set,o=new Set,l=!1,c=!1;const m=new WeakSet;let f={delta:0,timestamp:0,isProcessing:!1};function p(g){m.has(g)&&(y.schedule(g),a()),g(f)}const y={schedule:(g,b=!1,v=!1)=>{const j=v&&l?s:o;return b&&m.add(g),j.add(g),g},cancel:g=>{o.delete(g),m.delete(g)},process:g=>{if(f=g,l){c=!0;return}l=!0;const b=s;s=o,o=b,s.forEach(p),s.clear(),l=!1,c&&(c=!1,y.process(g))}};return y}const zv=40;function gg(a,s){let o=!1,l=!0;const c={delta:0,timestamp:0,isProcessing:!1},m=()=>o=!0,f=Ql.reduce((K,X)=>(K[X]=Rv(m),K),{}),{setup:p,read:y,resolveKeyframes:g,preUpdate:b,update:v,preRender:S,render:j,postRender:A}=f,O=()=>{const K=Fn.useManualTiming,X=K?c.timestamp:performance.now();o=!1,K||(c.delta=l?1e3/60:Math.max(Math.min(X-c.timestamp,zv),1)),c.timestamp=X,c.isProcessing=!0,p.process(c),y.process(c),g.process(c),b.process(c),v.process(c),S.process(c),j.process(c),A.process(c),c.isProcessing=!1,o&&s&&(l=!1,a(O))},z=()=>{o=!0,l=!0,c.isProcessing||a(O)};return{schedule:Ql.reduce((K,X)=>{const W=f[X];return K[X]=(le,F=!1,J=!1)=>(o||z(),W.schedule(le,F,J)),K},{}),cancel:K=>{for(let X=0;X<Ql.length;X++)f[Ql[X]].cancel(K)},state:c,steps:f}}const{schedule:De,cancel:Jn,state:it,steps:Ju}=gg(typeof requestAnimationFrame<"u"?requestAnimationFrame:Ht,!0);let Pl;function Bv(){Pl=void 0}const ut={now:()=>(Pl===void 0&&ut.set(it.isProcessing||Fn.useManualTiming?it.timestamp:performance.now()),Pl),set:a=>{Pl=a,queueMicrotask(Bv)}},yg=a=>s=>typeof s=="string"&&s.startsWith(a),xg=yg("--"),Uv=yg("var(--"),Jc=a=>Uv(a)?_v.test(a.split("/*")[0].trim()):!1,_v=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function C0(a){return typeof a!="string"?!1:a.split("/*")[0].includes("var(--")}const mi={test:a=>typeof a=="number",parse:parseFloat,transform:a=>a},Ss={...mi,transform:a=>en(0,1,a)},Zl={...mi,default:1},gs=a=>Math.round(a*1e5)/1e5,$c=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function Lv(a){return a==null}const Vv=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Ic=(a,s)=>o=>!!(typeof o=="string"&&Vv.test(o)&&o.startsWith(a)||s&&!Lv(o)&&Object.prototype.hasOwnProperty.call(o,s)),vg=(a,s,o)=>l=>{if(typeof l!="string")return l;const[c,m,f,p]=l.match($c);return{[a]:parseFloat(c),[s]:parseFloat(m),[o]:parseFloat(f),alpha:p!==void 0?parseFloat(p):1}},Hv=a=>en(0,255,a),$u={...mi,transform:a=>Math.round(Hv(a))},ba={test:Ic("rgb","red"),parse:vg("red","green","blue"),transform:({red:a,green:s,blue:o,alpha:l=1})=>"rgba("+$u.transform(a)+", "+$u.transform(s)+", "+$u.transform(o)+", "+gs(Ss.transform(l))+")"};function qv(a){let s="",o="",l="",c="";return a.length>5?(s=a.substring(1,3),o=a.substring(3,5),l=a.substring(5,7),c=a.substring(7,9)):(s=a.substring(1,2),o=a.substring(2,3),l=a.substring(3,4),c=a.substring(4,5),s+=s,o+=o,l+=l,c+=c),{red:parseInt(s,16),green:parseInt(o,16),blue:parseInt(l,16),alpha:c?parseInt(c,16)/255:1}}const hc={test:Ic("#"),parse:qv,transform:ba.transform},Es=a=>({test:s=>typeof s=="string"&&s.endsWith(a)&&s.split(" ").length===1,parse:parseFloat,transform:s=>`${s}${a}`}),bn=Es("deg"),Wt=Es("%"),te=Es("px"),Yv=Es("vh"),Kv=Es("vw"),O0={...Wt,parse:a=>Wt.parse(a)/100,transform:a=>Wt.transform(a*100)},ui={test:Ic("hsl","hue"),parse:vg("hue","saturation","lightness"),transform:({hue:a,saturation:s,lightness:o,alpha:l=1})=>"hsla("+Math.round(a)+", "+Wt.transform(gs(s))+", "+Wt.transform(gs(o))+", "+gs(Ss.transform(l))+")"},Fe={test:a=>ba.test(a)||hc.test(a)||ui.test(a),parse:a=>ba.test(a)?ba.parse(a):ui.test(a)?ui.parse(a):hc.parse(a),transform:a=>typeof a=="string"?a:a.hasOwnProperty("red")?ba.transform(a):ui.transform(a),getAnimatableNone:a=>{const s=Fe.parse(a);return s.alpha=0,Fe.transform(s)}},Gv=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Xv(a){var s,o;return isNaN(a)&&typeof a=="string"&&(((s=a.match($c))==null?void 0:s.length)||0)+(((o=a.match(Gv))==null?void 0:o.length)||0)>0}const bg="number",Sg="color",Qv="var",Zv="var(",D0="${}",Fv=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function fi(a){const s=a.toString(),o=[],l={color:[],number:[],var:[]},c=[];let m=0;const p=s.replace(Fv,y=>(Fe.test(y)?(l.color.push(m),c.push(Sg),o.push(Fe.parse(y))):y.startsWith(Zv)?(l.var.push(m),c.push(Qv),o.push(y)):(l.number.push(m),c.push(bg),o.push(parseFloat(y))),++m,D0)).split(D0);return{values:o,split:p,indexes:l,types:c}}function Jv(a){return fi(a).values}function kg({split:a,types:s}){const o=a.length;return l=>{let c="";for(let m=0;m<o;m++)if(c+=a[m],l[m]!==void 0){const f=s[m];f===bg?c+=gs(l[m]):f===Sg?c+=Fe.transform(l[m]):c+=l[m]}return c}}function $v(a){return kg(fi(a))}const Iv=a=>typeof a=="number"?0:Fe.test(a)?Fe.getAnimatableNone(a):a,Pv=(a,s)=>typeof a=="number"?s!=null&&s.trim().endsWith("/")?a:0:Iv(a);function Wv(a){const s=fi(a);return kg(s)(s.values.map((l,c)=>Pv(l,s.split[c])))}const Qt={test:Xv,parse:Jv,createTransformer:$v,getAnimatableNone:Wv};function Iu(a,s,o){return o<0&&(o+=1),o>1&&(o-=1),o<1/6?a+(s-a)*6*o:o<1/2?s:o<2/3?a+(s-a)*(2/3-o)*6:a}function e2({hue:a,saturation:s,lightness:o,alpha:l}){a/=360,s/=100,o/=100;let c=0,m=0,f=0;if(!s)c=m=f=o;else{const p=o<.5?o*(1+s):o+s-o*s,y=2*o-p;c=Iu(y,p,a+1/3),m=Iu(y,p,a),f=Iu(y,p,a-1/3)}return{red:Math.round(c*255),green:Math.round(m*255),blue:Math.round(f*255),alpha:l}}function ro(a,s){return o=>o>0?s:a}const Oe=(a,s,o)=>a+(s-a)*o,Pu=(a,s,o)=>{const l=a*a,c=o*(s*s-l)+l;return c<0?0:Math.sqrt(c)},t2=[hc,ba,ui],n2=a=>t2.find(s=>s.test(a));function R0(a){const s=n2(a);if(!s)return!1;let o=s.parse(a);return s===ui&&(o=e2(o)),o}const z0=(a,s)=>{const o=R0(a),l=R0(s);if(!o||!l)return ro(a,s);const c={...o};return m=>(c.red=Pu(o.red,l.red,m),c.green=Pu(o.green,l.green,m),c.blue=Pu(o.blue,l.blue,m),c.alpha=Oe(o.alpha,l.alpha,m),ba.transform(c))},mc=new Set(["none","hidden"]);function a2(a,s){return mc.has(a)?o=>o<=0?a:s:o=>o>=1?s:a}function i2(a,s){return o=>Oe(a,s,o)}function Pc(a){return typeof a=="number"?i2:typeof a=="string"?Jc(a)?ro:Fe.test(a)?z0:o2:Array.isArray(a)?Ag:typeof a=="object"?Fe.test(a)?z0:s2:ro}function Ag(a,s){const o=[...a],l=o.length,c=a.map((m,f)=>Pc(m)(m,s[f]));return m=>{for(let f=0;f<l;f++)o[f]=c[f](m);return o}}function s2(a,s){const o={...a,...s},l={};for(const c in o)a[c]!==void 0&&s[c]!==void 0&&(l[c]=Pc(a[c])(a[c],s[c]));return c=>{for(const m in l)o[m]=l[m](c);return o}}function l2(a,s){const o=[],l={color:0,var:0,number:0};for(let c=0;c<s.values.length;c++){const m=s.types[c],f=a.indexes[m][l[m]],p=a.values[f]??0;o[c]=p,l[m]++}return o}const o2=(a,s)=>{const o=Qt.createTransformer(s),l=fi(a),c=fi(s);return l.indexes.var.length===c.indexes.var.length&&l.indexes.color.length===c.indexes.color.length&&l.indexes.number.length>=c.indexes.number.length?mc.has(a)&&!c.values.length||mc.has(s)&&!l.values.length?a2(a,s):ws(Ag(l2(l,c),c.values),o):ro(a,s)};function wg(a,s,o){return typeof a=="number"&&typeof s=="number"&&typeof o=="number"?Oe(a,s,o):Pc(a)(a,s)}const r2=a=>{const s=({timestamp:o})=>a(o);return{start:(o=!0)=>De.update(s,o),stop:()=>Jn(s),now:()=>it.isProcessing?it.timestamp:ut.now()}},Tg=(a,s,o=10)=>{let l="";const c=Math.max(Math.round(s/o),2);for(let m=0;m<c;m++)l+=Math.round(a(m/(c-1))*1e4)/1e4+", ";return`linear(${l.substring(0,l.length-2)})`},uo=2e4;function Wc(a){let s=0;const o=50;let l=a.next(s);for(;!l.done&&s<uo;)s+=o,l=a.next(s);return s>=uo?1/0:s}function u2(a,s=100,o){const l=o({...a,keyframes:[0,s]}),c=Math.min(Wc(l),uo);return{type:"keyframes",ease:m=>l.next(c*m).value/s,duration:Vt(c)}}const He={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function pc(a,s){return a*Math.sqrt(1-s*s)}const c2=12;function d2(a,s,o){let l=o;for(let c=1;c<c2;c++)l=l-a(l)/s(l);return l}const Wu=.001;function f2({duration:a=He.duration,bounce:s=He.bounce,velocity:o=He.velocity,mass:l=He.mass}){let c,m,f=1-s;f=en(He.minDamping,He.maxDamping,f),a=en(He.minDuration,He.maxDuration,Vt(a)),f<1?(c=g=>{const b=g*f,v=b*a,S=b-o,j=pc(g,f),A=Math.exp(-v);return Wu-S/j*A},m=g=>{const v=g*f*a,S=v*o+o,j=Math.pow(f,2)*Math.pow(g,2)*a,A=Math.exp(-v),O=pc(Math.pow(g,2),f);return(-c(g)+Wu>0?-1:1)*((S-j)*A)/O}):(c=g=>{const b=Math.exp(-g*a),v=(g-o)*a+1;return-Wu+b*v},m=g=>{const b=Math.exp(-g*a),v=(o-g)*(a*a);return b*v});const p=5/a,y=d2(c,m,p);if(a=Nt(a),isNaN(y))return{stiffness:He.stiffness,damping:He.damping,duration:a};{const g=Math.pow(y,2)*l;return{stiffness:g,damping:f*2*Math.sqrt(l*g),duration:a}}}const h2=["duration","bounce"],m2=["stiffness","damping","mass"];function B0(a,s){return s.some(o=>a[o]!==void 0)}function p2(a){let s={velocity:He.velocity,stiffness:He.stiffness,damping:He.damping,mass:He.mass,isResolvedFromDuration:!1,...a};if(!B0(a,m2)&&B0(a,h2))if(s.velocity=0,a.visualDuration){const o=a.visualDuration,l=2*Math.PI/(o*1.2),c=l*l,m=2*en(.05,1,1-(a.bounce||0))*Math.sqrt(c);s={...s,mass:He.mass,stiffness:c,damping:m}}else{const o=f2({...a,velocity:0});s={...s,...o,mass:He.mass},s.isResolvedFromDuration=!0}return s}function co(a=He.visualDuration,s=He.bounce){const o=typeof a!="object"?{visualDuration:a,keyframes:[0,1],bounce:s}:a;let{restSpeed:l,restDelta:c}=o;const m=o.keyframes[0],f=o.keyframes[o.keyframes.length-1],p={done:!1,value:m},{stiffness:y,damping:g,mass:b,duration:v,velocity:S,isResolvedFromDuration:j}=p2({...o,velocity:-Vt(o.velocity||0)}),A=S||0,O=g/(2*Math.sqrt(y*b)),z=f-m,V=Vt(Math.sqrt(y/b)),G=Math.abs(z)<5;l||(l=G?He.restSpeed.granular:He.restSpeed.default),c||(c=G?He.restDelta.granular:He.restDelta.default);let K,X,W,le,F,J;if(O<1)W=pc(V,O),le=(A+O*V*z)/W,K=Q=>{const I=Math.exp(-O*V*Q);return f-I*(le*Math.sin(W*Q)+z*Math.cos(W*Q))},F=O*V*le+z*W,J=O*V*z-le*W,X=Q=>Math.exp(-O*V*Q)*(F*Math.sin(W*Q)+J*Math.cos(W*Q));else if(O===1){K=I=>f-Math.exp(-V*I)*(z+(A+V*z)*I);const Q=A+V*z;X=I=>Math.exp(-V*I)*(V*Q*I-A)}else{const Q=V*Math.sqrt(O*O-1);K=Re=>{const _e=Math.exp(-O*V*Re),B=Math.min(Q*Re,300);return f-_e*((A+O*V*z)*Math.sinh(B)+Q*z*Math.cosh(B))/Q};const I=(A+O*V*z)/Q,se=O*V*I-z*Q,Me=O*V*z-I*Q;X=Re=>{const _e=Math.exp(-O*V*Re),B=Math.min(Q*Re,300);return _e*(se*Math.sinh(B)+Me*Math.cosh(B))}}const U={calculatedDuration:j&&v||null,velocity:Q=>Nt(X(Q)),next:Q=>{if(!j&&O<1){const se=Math.exp(-O*V*Q),Me=Math.sin(W*Q),Re=Math.cos(W*Q),_e=f-se*(le*Me+z*Re),B=Nt(se*(F*Me+J*Re));return p.done=Math.abs(B)<=l&&Math.abs(f-_e)<=c,p.value=p.done?f:_e,p}const I=K(Q);if(j)p.done=Q>=v;else{const se=Nt(X(Q));p.done=Math.abs(se)<=l&&Math.abs(f-I)<=c}return p.value=p.done?f:I,p},toString:()=>{const Q=Math.min(Wc(U),uo),I=Tg(se=>U.next(Q*se).value,Q,30);return Q+"ms "+I},toTransition:()=>{}};return U}co.applyToOptions=a=>{const s=u2(a,100,co);return a.ease=s.ease,a.duration=Nt(s.duration),a.type="keyframes",a};const g2=5;function Eg(a,s,o){const l=Math.max(s-g2,0);return sg(o-a(l),s-l)}function gc({keyframes:a,velocity:s=0,power:o=.8,timeConstant:l=325,bounceDamping:c=10,bounceStiffness:m=500,modifyTarget:f,min:p,max:y,restDelta:g=.5,restSpeed:b}){const v=a[0],S={done:!1,value:v},j=J=>p!==void 0&&J<p||y!==void 0&&J>y,A=J=>p===void 0?y:y===void 0||Math.abs(p-J)<Math.abs(y-J)?p:y;let O=o*s;const z=v+O,V=f===void 0?z:f(z);V!==z&&(O=V-v);const G=J=>-O*Math.exp(-J/l),K=J=>V+G(J),X=J=>{const U=G(J),Q=K(J);S.done=Math.abs(U)<=g,S.value=S.done?V:Q};let W,le;const F=J=>{j(S.value)&&(W=J,le=co({keyframes:[S.value,A(S.value)],velocity:Eg(K,J,S.value),damping:c,stiffness:m,restDelta:g,restSpeed:b}))};return F(0),{calculatedDuration:null,next:J=>{let U=!1;return!le&&W===void 0&&(U=!0,X(J),F(J)),W!==void 0&&J>=W?le.next(J-W):(!U&&X(J),S)}}}function y2(a,s,o){const l=[],c=o||Fn.mix||wg,m=a.length-1;for(let f=0;f<m;f++){let p=c(a[f],a[f+1]);if(s){const y=Array.isArray(s)?s[f]||Ht:s;p=ws(y,p)}l.push(p)}return l}function x2(a,s,{clamp:o=!0,ease:l,mixer:c}={}){const m=a.length;if(Xc(m===s.length),m===1)return()=>s[0];if(m===2&&s[0]===s[1])return()=>s[1];const f=a[0]===a[1];a[0]>a[m-1]&&(a=[...a].reverse(),s=[...s].reverse());const p=y2(s,l,c),y=p.length,g=b=>{if(f&&b<a[0])return s[0];let v=0;if(y>1)for(;v<a.length-2&&!(b<a[v+1]);v++);const S=bs(a[v],a[v+1],b);return p[v](S)};return o?b=>g(en(a[0],a[m-1],b)):g}function v2(a,s){const o=a[a.length-1];for(let l=1;l<=s;l++){const c=bs(0,s,l);a.push(Oe(o,1,c))}}function b2(a){const s=[0];return v2(s,a.length-1),s}function S2(a,s){return a.map(o=>o*s)}function k2(a,s){return a.map(()=>s||mg).splice(0,a.length-1)}function ys({duration:a=300,keyframes:s,times:o,ease:l="easeInOut"}){const c=Cv(l)?l.map(M0):M0(l),m={done:!1,value:s[0]},f=S2(o&&o.length===s.length?o:b2(s),a),p=x2(f,s,{ease:Array.isArray(c)?c:k2(s,c)});return{calculatedDuration:a,next:y=>(m.value=p(y),m.done=y>=a,m)}}const A2=a=>a!==null;function So(a,{repeat:s,repeatType:o="loop"},l,c=1){const m=a.filter(A2),p=c<0||s&&o!=="loop"&&s%2===1?0:m.length-1;return!p||l===void 0?m[p]:l}const w2={decay:gc,inertia:gc,tween:ys,keyframes:ys,spring:co};function jg(a){typeof a.type=="string"&&(a.type=w2[a.type])}class ed{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(s=>{this.resolve=s})}notifyFinished(){this.resolve()}then(s,o){return this.finished.then(s,o)}}const T2=a=>a/100;class fo extends ed{constructor(s){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var l,c;const{motionValue:o}=this.options;o&&o.updatedAt!==ut.now()&&this.tick(ut.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(c=(l=this.options).onStop)==null||c.call(l))},this.options=s,this.initAnimation(),this.play(),s.autoplay===!1&&this.pause()}initAnimation(){const{options:s}=this;jg(s);const{type:o=ys,repeat:l=0,repeatDelay:c=0,repeatType:m,velocity:f=0}=s;let{keyframes:p}=s;const y=o||ys;y!==ys&&typeof p[0]!="number"&&(this.mixKeyframes=ws(T2,wg(p[0],p[1])),p=[0,100]);const g=y({...s,keyframes:p});m==="mirror"&&(this.mirroredGenerator=y({...s,keyframes:[...p].reverse(),velocity:-f})),g.calculatedDuration===null&&(g.calculatedDuration=Wc(g));const{calculatedDuration:b}=g;this.calculatedDuration=b,this.resolvedDuration=b+c,this.totalDuration=this.resolvedDuration*(l+1)-c,this.generator=g}updateTime(s){const o=Math.round(s-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=o}tick(s,o=!1){const{generator:l,totalDuration:c,mixKeyframes:m,mirroredGenerator:f,resolvedDuration:p,calculatedDuration:y}=this;if(this.startTime===null)return l.next(0);const{delay:g=0,keyframes:b,repeat:v,repeatType:S,repeatDelay:j,type:A,onUpdate:O,finalKeyframe:z}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,s):this.speed<0&&(this.startTime=Math.min(s-c/this.speed,this.startTime)),o?this.currentTime=s:this.updateTime(s);const V=this.currentTime-g*(this.playbackSpeed>=0?1:-1),G=this.playbackSpeed>=0?V<0:V>c;this.currentTime=Math.max(V,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=c);let K=this.currentTime,X=l;if(v){const J=Math.min(this.currentTime,c)/p;let U=Math.floor(J),Q=J%1;!Q&&J>=1&&(Q=1),Q===1&&U--,U=Math.min(U,v+1),!!(U%2)&&(S==="reverse"?(Q=1-Q,j&&(Q-=j/p)):S==="mirror"&&(X=f)),K=en(0,1,Q)*p}let W;G?(this.delayState.value=b[0],W=this.delayState):W=X.next(K),m&&!G&&(W.value=m(W.value));let{done:le}=W;!G&&y!==null&&(le=this.playbackSpeed>=0?this.currentTime>=c:this.currentTime<=0);const F=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&le);return F&&A!==gc&&(W.value=So(b,this.options,z,this.speed)),O&&O(W.value),F&&this.finish(),W}then(s,o){return this.finished.then(s,o)}get duration(){return Vt(this.calculatedDuration)}get iterationDuration(){const{delay:s=0}=this.options||{};return this.duration+Vt(s)}get time(){return Vt(this.currentTime)}set time(s){s=Nt(s),this.currentTime=s,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=s:this.driver&&(this.startTime=this.driver.now()-s/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=s,this.tick(s))}getGeneratorVelocity(){const s=this.currentTime;if(s<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(s);const o=this.generator.next(s).value;return Eg(l=>this.generator.next(l).value,s,o)}get speed(){return this.playbackSpeed}set speed(s){const o=this.playbackSpeed!==s;o&&this.driver&&this.updateTime(ut.now()),this.playbackSpeed=s,o&&this.driver&&(this.time=Vt(this.currentTime))}play(){var c,m;if(this.isStopped)return;const{driver:s=r2,startTime:o}=this.options;this.driver||(this.driver=s(f=>this.tick(f))),(m=(c=this.options).onPlay)==null||m.call(c);const l=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=l):this.holdTime!==null?this.startTime=l-this.holdTime:this.startTime||(this.startTime=o??l),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(ut.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var s,o;this.notifyFinished(),this.teardown(),this.state="finished",(o=(s=this.options).onComplete)==null||o.call(s)}cancel(){var s,o;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(o=(s=this.options).onCancel)==null||o.call(s)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(s){return this.startTime=0,this.tick(s,!0)}attachTimeline(s){var o;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(o=this.driver)==null||o.stop(),s.observe(this)}}function E2(a){for(let s=1;s<a.length;s++)a[s]??(a[s]=a[s-1])}const Sa=a=>a*180/Math.PI,yc=a=>{const s=Sa(Math.atan2(a[1],a[0]));return xc(s)},j2={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:a=>(Math.abs(a[0])+Math.abs(a[3]))/2,rotate:yc,rotateZ:yc,skewX:a=>Sa(Math.atan(a[1])),skewY:a=>Sa(Math.atan(a[2])),skew:a=>(Math.abs(a[1])+Math.abs(a[2]))/2},xc=a=>(a=a%360,a<0&&(a+=360),a),U0=yc,_0=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]),L0=a=>Math.sqrt(a[4]*a[4]+a[5]*a[5]),N2={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:_0,scaleY:L0,scale:a=>(_0(a)+L0(a))/2,rotateX:a=>xc(Sa(Math.atan2(a[6],a[5]))),rotateY:a=>xc(Sa(Math.atan2(-a[2],a[0]))),rotateZ:U0,rotate:U0,skewX:a=>Sa(Math.atan(a[4])),skewY:a=>Sa(Math.atan(a[1])),skew:a=>(Math.abs(a[1])+Math.abs(a[4]))/2};function vc(a){return a.includes("scale")?1:0}function bc(a,s){if(!a||a==="none")return vc(s);const o=a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let l,c;if(o)l=N2,c=o;else{const p=a.match(/^matrix\(([-\d.e\s,]+)\)$/u);l=j2,c=p}if(!c)return vc(s);const m=l[s],f=c[1].split(",").map(C2);return typeof m=="function"?m(f):f[m]}const M2=(a,s)=>{const{transform:o="none"}=getComputedStyle(a);return bc(o,s)};function C2(a){return parseFloat(a.trim())}const pi=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],gi=new Set([...pi,"pathRotation"]),V0=a=>a===mi||a===te,O2=new Set(["x","y","z"]),D2=pi.filter(a=>!O2.has(a));function R2(a){const s=[];return D2.forEach(o=>{const l=a.getValue(o);l!==void 0&&(s.push([o,l.get()]),l.set(o.startsWith("scale")?1:0))}),s}const Zn={width:({x:a},{paddingLeft:s="0",paddingRight:o="0",boxSizing:l})=>{const c=a.max-a.min;return l==="border-box"?c:c-parseFloat(s)-parseFloat(o)},height:({y:a},{paddingTop:s="0",paddingBottom:o="0",boxSizing:l})=>{const c=a.max-a.min;return l==="border-box"?c:c-parseFloat(s)-parseFloat(o)},top:(a,{top:s})=>parseFloat(s),left:(a,{left:s})=>parseFloat(s),bottom:({y:a},{top:s})=>parseFloat(s)+(a.max-a.min),right:({x:a},{left:s})=>parseFloat(s)+(a.max-a.min),x:(a,{transform:s})=>bc(s,"x"),y:(a,{transform:s})=>bc(s,"y")};Zn.translateX=Zn.x;Zn.translateY=Zn.y;const ka=new Set;let Sc=!1,kc=!1,Ac=!1;function Ng(){if(kc){const a=Array.from(ka).filter(l=>l.needsMeasurement),s=new Set(a.map(l=>l.element)),o=new Map;s.forEach(l=>{const c=R2(l);c.length&&(o.set(l,c),l.render())}),a.forEach(l=>l.measureInitialState()),s.forEach(l=>{l.render();const c=o.get(l);c&&c.forEach(([m,f])=>{var p;(p=l.getValue(m))==null||p.set(f)})}),a.forEach(l=>l.measureEndState()),a.forEach(l=>{l.suspendedScrollY!==void 0&&window.scrollTo(0,l.suspendedScrollY)})}kc=!1,Sc=!1,ka.forEach(a=>a.complete(Ac)),ka.clear()}function Mg(){ka.forEach(a=>{a.readKeyframes(),a.needsMeasurement&&(kc=!0)})}function z2(){Ac=!0,Mg(),Ng(),Ac=!1}class td{constructor(s,o,l,c,m,f=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...s],this.onComplete=o,this.name=l,this.motionValue=c,this.element=m,this.isAsync=f}scheduleResolve(){this.state="scheduled",this.isAsync?(ka.add(this),Sc||(Sc=!0,De.read(Mg),De.resolveKeyframes(Ng))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:s,name:o,element:l,motionValue:c}=this;if(s[0]===null){const m=c==null?void 0:c.get(),f=s[s.length-1];if(m!==void 0)s[0]=m;else if(l&&o){const p=l.readValue(o,f);p!=null&&(s[0]=p)}s[0]===void 0&&(s[0]=f),c&&m===void 0&&c.set(s[0])}E2(s)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(s=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,s),ka.delete(this)}cancel(){this.state==="scheduled"&&(ka.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const B2=a=>a.startsWith("--");function Cg(a,s,o){B2(s)?a.style.setProperty(s,o):a.style[s]=o}const U2={};function Og(a,s){const o=ig(a);return()=>U2[s]??o()}const _2=Og(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),Dg=Og(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),ms=([a,s,o,l])=>`cubic-bezier(${a}, ${s}, ${o}, ${l})`,H0={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ms([0,.65,.55,1]),circOut:ms([.55,0,1,.45]),backIn:ms([.31,.01,.66,-.59]),backOut:ms([.33,1.53,.69,.99])};function Rg(a,s){if(a)return typeof a=="function"?Dg()?Tg(a,s):"ease-out":pg(a)?ms(a):Array.isArray(a)?a.map(o=>Rg(o,s)||H0.easeOut):H0[a]}function L2(a,s,o,{delay:l=0,duration:c=300,repeat:m=0,repeatType:f="loop",ease:p="easeOut",times:y}={},g=void 0){const b={[s]:o};y&&(b.offset=y);const v=Rg(p,c);Array.isArray(v)&&(b.easing=v);const S={delay:l,duration:c,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:m+1,direction:f==="reverse"?"alternate":"normal"};return g&&(S.pseudoElement=g),a.animate(b,S)}function zg(a){return typeof a=="function"&&"applyToOptions"in a}function V2({type:a,...s}){return zg(a)&&Dg()?a.applyToOptions(s):(s.duration??(s.duration=300),s.ease??(s.ease="easeOut"),s)}class Bg extends ed{constructor(s){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!s)return;const{element:o,name:l,keyframes:c,pseudoElement:m,allowFlatten:f=!1,finalKeyframe:p,onComplete:y}=s;this.isPseudoElement=!!m,this.allowFlatten=f,this.options=s,Xc(typeof s.type!="string");const g=V2(s);this.animation=L2(o,l,c,g,m),g.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!m){const b=So(c,this.options,p,this.speed);this.updateMotionValue&&this.updateMotionValue(b),Cg(o,l,b),this.animation.cancel()}y==null||y(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var s,o;(o=(s=this.animation).finish)==null||o.call(s)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:s}=this;s==="idle"||s==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var o,l,c;const s=(o=this.options)==null?void 0:o.element;!this.isPseudoElement&&(s!=null&&s.isConnected)&&((c=(l=this.animation).commitStyles)==null||c.call(l))}get duration(){var o,l;const s=((l=(o=this.animation.effect)==null?void 0:o.getComputedTiming)==null?void 0:l.call(o).duration)||0;return Vt(Number(s))}get iterationDuration(){const{delay:s=0}=this.options||{};return this.duration+Vt(s)}get time(){return Vt(Number(this.animation.currentTime)||0)}set time(s){const o=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Nt(s),o&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(s){s<0&&(this.finishedTime=null),this.animation.playbackRate=s}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(s){this.manualStartTime=this.animation.startTime=s}attachTimeline({timeline:s,rangeStart:o,rangeEnd:l,observe:c}){var m;return this.allowFlatten&&((m=this.animation.effect)==null||m.updateTiming({easing:"linear"})),this.animation.onfinish=null,s&&_2()?(this.animation.timeline=s,o&&(this.animation.rangeStart=o),l&&(this.animation.rangeEnd=l),Ht):c(this)}}const Ug={anticipate:dg,backInOut:cg,circInOut:hg};function H2(a){return a in Ug}function q2(a){typeof a.ease=="string"&&H2(a.ease)&&(a.ease=Ug[a.ease])}const ec=10;class Y2 extends Bg{constructor(s){q2(s),jg(s),super(s),s.startTime!==void 0&&s.autoplay!==!1&&(this.startTime=s.startTime),this.options=s}updateMotionValue(s){const{motionValue:o,onUpdate:l,onComplete:c,element:m,...f}=this.options;if(!o)return;if(s!==void 0){o.set(s);return}const p=new fo({...f,autoplay:!1}),y=Math.max(ec,ut.now()-this.startTime),g=en(0,ec,y-ec),b=p.sample(y).value,{name:v}=this.options;m&&v&&Cg(m,v,b),o.setWithVelocity(p.sample(Math.max(0,y-g)).value,b,g),p.stop()}}const q0=(a,s)=>s==="zIndex"?!1:!!(typeof a=="number"||Array.isArray(a)||typeof a=="string"&&(Qt.test(a)||a==="0")&&!a.startsWith("url("));function K2(a){const s=a[0];if(a.length===1)return!0;for(let o=0;o<a.length;o++)if(a[o]!==s)return!0}function G2(a,s,o,l){const c=a[0];if(c===null)return!1;if(s==="display"||s==="visibility")return!0;const m=a[a.length-1],f=q0(c,s),p=q0(m,s);return!f||!p?!1:K2(a)||(o==="spring"||zg(o))&&l}function wc(a){a.duration=0,a.type="keyframes"}const _g=new Set(["opacity","clipPath","filter","transform"]),X2=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Q2(a){for(let s=0;s<a.length;s++)if(typeof a[s]=="string"&&X2.test(a[s]))return!0;return!1}const Z2=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),F2=ig(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function J2(a){var v;const{motionValue:s,name:o,repeatDelay:l,repeatType:c,damping:m,type:f,keyframes:p}=a;if(!(((v=s==null?void 0:s.owner)==null?void 0:v.current)instanceof HTMLElement))return!1;const{onUpdate:g,transformTemplate:b}=s.owner.getProps();return F2()&&o&&(_g.has(o)||Z2.has(o)&&Q2(p))&&(o!=="transform"||!b)&&!g&&!l&&c!=="mirror"&&m!==0&&f!=="inertia"}const $2=40;class I2 extends ed{constructor({autoplay:s=!0,delay:o=0,type:l="keyframes",repeat:c=0,repeatDelay:m=0,repeatType:f="loop",keyframes:p,name:y,motionValue:g,element:b,...v}){var A;super(),this.stop=()=>{var O,z;this._animation&&(this._animation.stop(),(O=this.stopTimeline)==null||O.call(this)),(z=this.keyframeResolver)==null||z.cancel()},this.createdAt=ut.now();const S={autoplay:s,delay:o,type:l,repeat:c,repeatDelay:m,repeatType:f,name:y,motionValue:g,element:b,...v},j=(b==null?void 0:b.KeyframeResolver)||td;this.keyframeResolver=new j(p,(O,z,V)=>this.onKeyframesResolved(O,z,S,!V),y,g,b),(A=this.keyframeResolver)==null||A.scheduleResolve()}onKeyframesResolved(s,o,l,c){var V,G;this.keyframeResolver=void 0;const{name:m,type:f,velocity:p,delay:y,isHandoff:g,onUpdate:b}=l;this.resolvedAt=ut.now();let v=!0;G2(s,m,f,p)||(v=!1,(Fn.instantAnimations||!y)&&(b==null||b(So(s,l,o))),s[0]=s[s.length-1],wc(l),l.repeat=0);const j={startTime:c?this.resolvedAt?this.resolvedAt-this.createdAt>$2?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:o,...l,keyframes:s},A=v&&!g&&J2(j),O=(G=(V=j.motionValue)==null?void 0:V.owner)==null?void 0:G.current;let z;if(A)try{z=new Y2({...j,element:O})}catch{z=new fo(j)}else z=new fo(j);z.finished.then(()=>{this.notifyFinished()}).catch(Ht),this.pendingTimeline&&(this.stopTimeline=z.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=z}get finished(){return this._animation?this.animation.finished:this._finished}then(s,o){return this.finished.finally(s).then(()=>{})}get animation(){var s;return this._animation||((s=this.keyframeResolver)==null||s.resume(),z2()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(s){this.animation.time=s}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(s){this.animation.speed=s}get startTime(){return this.animation.startTime}attachTimeline(s){return this._animation?this.stopTimeline=this.animation.attachTimeline(s):this.pendingTimeline=s,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var s;this._animation&&this.animation.cancel(),(s=this.keyframeResolver)==null||s.cancel()}}function Lg(a,s,o,l=0,c=1){const m=Array.from(a).sort((g,b)=>g.sortNodePosition(b)).indexOf(s),f=a.size,p=(f-1)*l;return typeof o=="function"?o(m,f):c===1?m*l:p-m*l}const Y0=30,P2=a=>!isNaN(parseFloat(a));class W2{constructor(s,o={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=l=>{var m;const c=ut.now();if(this.updatedAt!==c&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(l),this.current!==this.prev&&((m=this.events.change)==null||m.notify(this.current),this.dependents))for(const f of this.dependents)f.dirty()},this.hasAnimated=!1,this.setCurrent(s),this.owner=o.owner}setCurrent(s){this.current=s,this.updatedAt=ut.now(),this.canTrackVelocity===null&&s!==void 0&&(this.canTrackVelocity=P2(this.current))}setPrevFrameValue(s=this.current){this.prevFrameValue=s,this.prevUpdatedAt=this.updatedAt}onChange(s){return this.on("change",s)}on(s,o){this.events[s]||(this.events[s]=new Qc);const l=this.events[s].add(o);return s==="change"?()=>{l(),De.read(()=>{this.events.change.getSize()||this.stop()})}:l}clearListeners(){for(const s in this.events)this.events[s].clear()}attach(s,o){this.passiveEffect=s,this.stopPassiveEffect=o}set(s){this.passiveEffect?this.passiveEffect(s,this.updateAndNotify):this.updateAndNotify(s)}setWithVelocity(s,o,l){this.set(o),this.prev=void 0,this.prevFrameValue=s,this.prevUpdatedAt=this.updatedAt-l}jump(s,o=!0){this.updateAndNotify(s),this.prev=s,this.prevUpdatedAt=this.prevFrameValue=void 0,o&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var s;(s=this.events.change)==null||s.notify(this.current)}addDependent(s){this.dependents||(this.dependents=new Set),this.dependents.add(s)}removeDependent(s){this.dependents&&this.dependents.delete(s)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const s=ut.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||s-this.updatedAt>Y0)return 0;const o=Math.min(this.updatedAt-this.prevUpdatedAt,Y0);return sg(parseFloat(this.current)-parseFloat(this.prevFrameValue),o)}start(s){return this.stop(),new Promise(o=>{this.hasAnimated=!0,this.animation=s(o),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var s,o;(s=this.dependents)==null||s.clear(),(o=this.events.destroy)==null||o.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function hi(a,s){return new W2(a,s)}function Vg(a,s){if(a!=null&&a.inherit&&s){const{inherit:o,...l}=a;return{...s,...l}}return a}function nd(a,s){const o=(a==null?void 0:a[s])??(a==null?void 0:a.default)??a;return o!==a?Vg(o,a):o}const eb={type:"spring",stiffness:500,damping:25,restSpeed:10},tb=a=>({type:"spring",stiffness:550,damping:a===0?2*Math.sqrt(550):30,restSpeed:10}),nb={type:"keyframes",duration:.8},ab={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},ib=(a,{keyframes:s})=>s.length>2?nb:gi.has(a)?a.startsWith("scale")?tb(s[1]):eb:ab,sb=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function lb(a){for(const s in a)if(!sb.has(s))return!0;return!1}const ad=(a,s,o,l={},c,m)=>f=>{const p=nd(l,a)||{},y=p.delay||l.delay||0;let{elapsed:g=0}=l;g=g-Nt(y);const b={keyframes:Array.isArray(o)?o:[null,o],ease:"easeOut",velocity:s.getVelocity(),...p,delay:-g,onUpdate:S=>{s.set(S),p.onUpdate&&p.onUpdate(S)},onComplete:()=>{f(),p.onComplete&&p.onComplete()},name:a,motionValue:s,element:m?void 0:c};lb(p)||Object.assign(b,ib(a,b)),b.duration&&(b.duration=Nt(b.duration)),b.repeatDelay&&(b.repeatDelay=Nt(b.repeatDelay)),b.from!==void 0&&(b.keyframes[0]=b.from);let v=!1;if((b.type===!1||b.duration===0&&!b.repeatDelay)&&(wc(b),b.delay===0&&(v=!0)),(Fn.instantAnimations||Fn.skipAnimations||c!=null&&c.shouldSkipAnimations||p.skipAnimations)&&(v=!0,wc(b),b.delay=0),b.allowFlatten=!p.type&&!p.ease,v&&!m&&s.get()!==void 0){const S=So(b.keyframes,p);if(S!==void 0){De.update(()=>{b.onUpdate(S),b.onComplete()});return}}return p.isSync?new fo(b):new I2(b)},ob=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function rb(a){const s=ob.exec(a);if(!s)return[,];const[,o,l,c]=s;return[`--${o??l}`,c]}function Hg(a,s,o=1){const[l,c]=rb(a);if(!l)return;const m=window.getComputedStyle(s).getPropertyValue(l);if(m){const f=m.trim();return tg(f)?parseFloat(f):f}return Jc(c)?Hg(c,s,o+1):c}function K0(a){const s=[{},{}];return a==null||a.values.forEach((o,l)=>{s[0][l]=o.get(),s[1][l]=o.getVelocity()}),s}function id(a,s,o,l){if(typeof s=="function"){const[c,m]=K0(l);s=s(o!==void 0?o:a.custom,c,m)}if(typeof s=="string"&&(s=a.variants&&a.variants[s]),typeof s=="function"){const[c,m]=K0(l);s=s(o!==void 0?o:a.custom,c,m)}return s}function Aa(a,s,o){const l=a.getProps();return id(l,s,o!==void 0?o:l.custom,a)}const qg=new Set(["width","height","top","left","right","bottom",...pi]),Tc=a=>Array.isArray(a);function ub(a,s,o){a.hasValue(s)?a.getValue(s).set(o):a.addValue(s,hi(o))}function cb(a){return Tc(a)?a[a.length-1]||0:a}function db(a,s){const o=Aa(a,s);let{transitionEnd:l={},transition:c={},...m}=o||{};m={...m,...l};for(const f in m){const p=cb(m[f]);ub(a,f,p)}}const st=a=>!!(a&&a.getVelocity);function fb(a){return!!(st(a)&&a.add)}function Ec(a,s){const o=a.getValue("willChange");if(fb(o))return o.add(s);if(!o&&Fn.WillChange){const l=new Fn.WillChange("auto");a.addValue("willChange",l),l.add(s)}}function sd(a){return a.replace(/([A-Z])/g,s=>`-${s.toLowerCase()}`)}const hb="framerAppearId",Yg="data-"+sd(hb);function Kg(a){return a.props[Yg]}function mb({protectedKeys:a,needsAnimating:s},o){const l=a.hasOwnProperty(o)&&s[o]!==!0;return s[o]=!1,l}function Gg(a,s,{delay:o=0,transitionOverride:l,type:c}={}){let{transition:m,transitionEnd:f,...p}=s;const y=a.getDefaultTransition();m=m?Vg(m,y):y;const g=m==null?void 0:m.reduceMotion,b=m==null?void 0:m.skipAnimations;l&&(m=l);const v=[],S=c&&a.animationState&&a.animationState.getState()[c],j=m==null?void 0:m.path;j&&j.animateVisualElement(a,p,m,o,v);for(const A in p){const O=a.getValue(A,a.latestValues[A]??null),z=p[A];if(z===void 0||S&&mb(S,A))continue;const V={delay:o,...nd(m||{},A)};b&&(V.skipAnimations=!0);const G=O.get();if(G!==void 0&&!O.isAnimating()&&!Array.isArray(z)&&z===G&&!V.velocity){De.update(()=>O.set(z));continue}let K=!1;if(window.MotionHandoffAnimation){const le=Kg(a);if(le){const F=window.MotionHandoffAnimation(le,A,De);F!==null&&(V.startTime=F,K=!0)}}Ec(a,A);const X=g??a.shouldReduceMotion;O.start(ad(A,O,z,X&&qg.has(A)?{type:!1}:V,a,K));const W=O.animation;W&&v.push(W)}if(f){const A=()=>De.update(()=>{f&&db(a,f)});v.length?Promise.all(v).then(A):A()}return v}function jc(a,s,o={}){var y;const l=Aa(a,s,o.type==="exit"?(y=a.presenceContext)==null?void 0:y.custom:void 0);let{transition:c=a.getDefaultTransition()||{}}=l||{};o.transitionOverride&&(c=o.transitionOverride);const m=l?()=>Promise.all(Gg(a,l,o)):()=>Promise.resolve(),f=a.variantChildren&&a.variantChildren.size?(g=0)=>{const{delayChildren:b=0,staggerChildren:v,staggerDirection:S}=c;return pb(a,s,g,b,v,S,o)}:()=>Promise.resolve(),{when:p}=c;if(p){const[g,b]=p==="beforeChildren"?[m,f]:[f,m];return g().then(()=>b())}else return Promise.all([m(),f(o.delay)])}function pb(a,s,o=0,l=0,c=0,m=1,f){const p=[];for(const y of a.variantChildren)y.notify("AnimationStart",s),p.push(jc(y,s,{...f,delay:o+(typeof l=="function"?0:l)+Lg(a.variantChildren,y,l,c,m)}).then(()=>y.notify("AnimationComplete",s)));return Promise.all(p)}function gb(a,s,o={}){a.notify("AnimationStart",s);let l;if(Array.isArray(s)){const c=s.map(m=>jc(a,m,o));l=Promise.all(c)}else if(typeof s=="string")l=jc(a,s,o);else{const c=typeof s=="function"?Aa(a,s,o.custom):s;l=Promise.all(Gg(a,c,o))}return l.then(()=>{a.notify("AnimationComplete",s)})}const yb={test:a=>a==="auto",parse:a=>a},Xg=a=>s=>s.test(a),Qg=[mi,te,Wt,bn,Kv,Yv,yb],G0=a=>Qg.find(Xg(a));function xb(a){return typeof a=="number"?a===0:a!==null?a==="none"||a==="0"||ag(a):!0}const vb=new Set(["brightness","contrast","saturate","opacity"]);function bb(a){const[s,o]=a.slice(0,-1).split("(");if(s==="drop-shadow")return a;const[l]=o.match($c)||[];if(!l)return a;const c=o.replace(l,"");let m=vb.has(s)?1:0;return l!==o&&(m*=100),s+"("+m+c+")"}const Sb=/\b([a-z-]*)\(.*?\)/gu,Nc={...Qt,getAnimatableNone:a=>{const s=a.match(Sb);return s?s.map(bb).join(" "):a}},Mc={...Qt,getAnimatableNone:a=>{const s=Qt.parse(a);return Qt.createTransformer(a)(s.map(l=>typeof l=="number"?0:typeof l=="object"?{...l,alpha:1}:l))}},X0={...mi,transform:Math.round},kb={rotate:bn,pathRotation:bn,rotateX:bn,rotateY:bn,rotateZ:bn,scale:Zl,scaleX:Zl,scaleY:Zl,scaleZ:Zl,skew:bn,skewX:bn,skewY:bn,distance:te,translateX:te,translateY:te,translateZ:te,x:te,y:te,z:te,perspective:te,transformPerspective:te,opacity:Ss,originX:O0,originY:O0,originZ:te},ho={borderWidth:te,borderTopWidth:te,borderRightWidth:te,borderBottomWidth:te,borderLeftWidth:te,borderRadius:te,borderTopLeftRadius:te,borderTopRightRadius:te,borderBottomRightRadius:te,borderBottomLeftRadius:te,width:te,maxWidth:te,height:te,maxHeight:te,top:te,right:te,bottom:te,left:te,inset:te,insetBlock:te,insetBlockStart:te,insetBlockEnd:te,insetInline:te,insetInlineStart:te,insetInlineEnd:te,padding:te,paddingTop:te,paddingRight:te,paddingBottom:te,paddingLeft:te,paddingBlock:te,paddingBlockStart:te,paddingBlockEnd:te,paddingInline:te,paddingInlineStart:te,paddingInlineEnd:te,margin:te,marginTop:te,marginRight:te,marginBottom:te,marginLeft:te,marginBlock:te,marginBlockStart:te,marginBlockEnd:te,marginInline:te,marginInlineStart:te,marginInlineEnd:te,fontSize:te,backgroundPositionX:te,backgroundPositionY:te,...kb,zIndex:X0,fillOpacity:Ss,strokeOpacity:Ss,numOctaves:X0},Ab={...ho,color:Fe,backgroundColor:Fe,outlineColor:Fe,fill:Fe,stroke:Fe,borderColor:Fe,borderTopColor:Fe,borderRightColor:Fe,borderBottomColor:Fe,borderLeftColor:Fe,filter:Nc,WebkitFilter:Nc,mask:Mc,WebkitMask:Mc},Zg=a=>Ab[a],wb=new Set([Nc,Mc]);function Fg(a,s){let o=Zg(a);return wb.has(o)||(o=Qt),o.getAnimatableNone?o.getAnimatableNone(s):void 0}const Tb=new Set(["auto","none","0"]);function Eb(a,s,o){let l=0,c;for(;l<a.length&&!c;){const m=a[l];typeof m=="string"&&!Tb.has(m)&&fi(m).values.length&&(c=a[l]),l++}if(c&&o)for(const m of s)a[m]=Fg(o,c)}class jb extends td{constructor(s,o,l,c,m){super(s,o,l,c,m,!0)}readKeyframes(){const{unresolvedKeyframes:s,element:o,name:l}=this;if(!o||!o.current)return;super.readKeyframes();for(let b=0;b<s.length;b++){let v=s[b];if(typeof v=="string"&&(v=v.trim(),Jc(v))){const S=Hg(v,o.current);S!==void 0&&(s[b]=S),b===s.length-1&&(this.finalKeyframe=v)}}if(this.resolveNoneKeyframes(),!qg.has(l)||s.length!==2)return;const[c,m]=s,f=G0(c),p=G0(m),y=C0(c),g=C0(m);if(y!==g&&Zn[l]){this.needsMeasurement=!0;return}if(f!==p)if(V0(f)&&V0(p))for(let b=0;b<s.length;b++){const v=s[b];typeof v=="string"&&(s[b]=parseFloat(v))}else Zn[l]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:s,name:o}=this,l=[];for(let c=0;c<s.length;c++)(s[c]===null||xb(s[c]))&&l.push(c);l.length&&Eb(s,l,o)}measureInitialState(){const{element:s,unresolvedKeyframes:o,name:l}=this;if(!s||!s.current)return;l==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Zn[l](s.measureViewportBox(),window.getComputedStyle(s.current)),o[0]=this.measuredOrigin;const c=o[o.length-1];c!==void 0&&s.getValue(l,c).jump(c,!1)}measureEndState(){var p;const{element:s,name:o,unresolvedKeyframes:l}=this;if(!s||!s.current)return;const c=s.getValue(o);c&&c.jump(this.measuredOrigin,!1);const m=l.length-1,f=l[m];l[m]=Zn[o](s.measureViewportBox(),window.getComputedStyle(s.current)),f!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=f),(p=this.removedTransforms)!=null&&p.length&&this.removedTransforms.forEach(([y,g])=>{s.getValue(y).set(g)}),this.resolveNoneKeyframes()}}function Jg(a,s,o){if(a==null)return[];if(a instanceof EventTarget)return[a];if(typeof a=="string"){let l=document;const c=(o==null?void 0:o[a])??l.querySelectorAll(a);return c?Array.from(c):[]}return Array.from(a).filter(l=>l!=null)}const Cc=(a,s)=>s&&typeof a=="number"?s.transform(a):a;function Wl(a){return ng(a)&&"offsetHeight"in a&&!("ownerSVGElement"in a)}const{schedule:ld}=gg(queueMicrotask,!1),Xt={x:!1,y:!1};function $g(){return Xt.x||Xt.y}function Nb(a){return a==="x"||a==="y"?Xt[a]?null:(Xt[a]=!0,()=>{Xt[a]=!1}):Xt.x||Xt.y?null:(Xt.x=Xt.y=!0,()=>{Xt.x=Xt.y=!1})}function Ig(a,s){const o=Jg(a),l=new AbortController,c={passive:!0,...s,signal:l.signal};return[o,c,()=>l.abort()]}function Mb(a){return!(a.pointerType==="touch"||$g())}function Cb(a,s,o={}){const[l,c,m]=Ig(a,o);return l.forEach(f=>{let p=!1,y=!1,g;const b=()=>{f.removeEventListener("pointerleave",A)},v=z=>{g&&(g(z),g=void 0),b()},S=z=>{p=!1,window.removeEventListener("pointerup",S),window.removeEventListener("pointercancel",S),y&&(y=!1,v(z))},j=()=>{p=!0,window.addEventListener("pointerup",S,c),window.addEventListener("pointercancel",S,c)},A=z=>{if(z.pointerType!=="touch"){if(p){y=!0;return}v(z)}},O=z=>{if(!Mb(z))return;y=!1;const V=s(f,z);typeof V=="function"&&(g=V,f.addEventListener("pointerleave",A,c))};f.addEventListener("pointerenter",O,c),f.addEventListener("pointerdown",j,c)}),m}const Pg=(a,s)=>s?a===s?!0:Pg(a,s.parentElement):!1,od=a=>a.pointerType==="mouse"?typeof a.button!="number"||a.button<=0:a.isPrimary!==!1,Ob=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Db(a){return Ob.has(a.tagName)||a.isContentEditable===!0}const Rb=new Set(["INPUT","SELECT","TEXTAREA"]);function zb(a){return Rb.has(a.tagName)||a.isContentEditable===!0}const eo=new WeakSet;function Q0(a){return s=>{s.key==="Enter"&&a(s)}}function tc(a,s){a.dispatchEvent(new PointerEvent("pointer"+s,{isPrimary:!0,bubbles:!0}))}const Bb=(a,s)=>{const o=a.currentTarget;if(!o)return;const l=Q0(()=>{if(eo.has(o))return;tc(o,"down");const c=Q0(()=>{tc(o,"up")}),m=()=>tc(o,"cancel");o.addEventListener("keyup",c,s),o.addEventListener("blur",m,s)});o.addEventListener("keydown",l,s),o.addEventListener("blur",()=>o.removeEventListener("keydown",l),s)};function Z0(a){return od(a)&&!$g()}const F0=new WeakSet;function Ub(a,s,o={}){const[l,c,m]=Ig(a,o),f=p=>{const y=p.currentTarget;if(!Z0(p)||F0.has(p))return;eo.add(y),o.stopPropagation&&F0.add(p);const g=s(y,p),b={...c,capture:!0},v=(A,O)=>{window.removeEventListener("pointerup",S,b),window.removeEventListener("pointercancel",j,b),eo.has(y)&&eo.delete(y),Z0(A)&&typeof g=="function"&&g(A,{success:O})},S=A=>{v(A,y===window||y===document||o.useGlobalTarget||Pg(y,A.target))},j=A=>{v(A,!1)};window.addEventListener("pointerup",S,b),window.addEventListener("pointercancel",j,b)};return l.forEach(p=>{(o.useGlobalTarget?window:p).addEventListener("pointerdown",f,c),Wl(p)&&(p.addEventListener("focus",g=>Bb(g,c)),!Db(p)&&!p.hasAttribute("tabindex")&&(p.tabIndex=0))}),m}function rd(a){return ng(a)&&"ownerSVGElement"in a}const to=new WeakMap;let Qn;const Wg=(a,s,o)=>(l,c)=>c&&c[0]?c[0][a+"Size"]:rd(l)&&"getBBox"in l?l.getBBox()[s]:l[o],_b=Wg("inline","width","offsetWidth"),Lb=Wg("block","height","offsetHeight");function Vb({target:a,borderBoxSize:s}){var o;(o=to.get(a))==null||o.forEach(l=>{l(a,{get width(){return _b(a,s)},get height(){return Lb(a,s)}})})}function Hb(a){a.forEach(Vb)}function qb(){typeof ResizeObserver>"u"||(Qn=new ResizeObserver(Hb))}function Yb(a,s){Qn||qb();const o=Jg(a);return o.forEach(l=>{let c=to.get(l);c||(c=new Set,to.set(l,c)),c.add(s),Qn==null||Qn.observe(l)}),()=>{o.forEach(l=>{const c=to.get(l);c==null||c.delete(s),c!=null&&c.size||Qn==null||Qn.unobserve(l)})}}const no=new Set;let ci;function Kb(){ci=()=>{const a={get width(){return window.innerWidth},get height(){return window.innerHeight}};no.forEach(s=>s(a))},window.addEventListener("resize",ci)}function Gb(a){return no.add(a),ci||Kb(),()=>{no.delete(a),!no.size&&typeof ci=="function"&&(window.removeEventListener("resize",ci),ci=void 0)}}function J0(a,s){return typeof a=="function"?Gb(a):Yb(a,s)}function Xb(a){return rd(a)&&a.tagName==="svg"}const Qb=[...Qg,Fe,Qt],Zb=a=>Qb.find(Xg(a)),$0=()=>({translate:0,scale:1,origin:0,originPoint:0}),di=()=>({x:$0(),y:$0()}),I0=()=>({min:0,max:0}),$e=()=>({x:I0(),y:I0()}),Fb=new WeakMap;function ko(a){return a!==null&&typeof a=="object"&&typeof a.start=="function"}function ks(a){return typeof a=="string"||Array.isArray(a)}const ud=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],cd=["initial",...ud];function Ao(a){return ko(a.animate)||cd.some(s=>ks(a[s]))}function ey(a){return!!(Ao(a)||a.variants)}function Jb(a,s,o){for(const l in s){const c=s[l],m=o[l];if(st(c))a.addValue(l,c);else if(st(m))a.addValue(l,hi(c,{owner:a}));else if(m!==c)if(a.hasValue(l)){const f=a.getValue(l);f.liveStyle===!0?f.jump(c):f.hasAnimated||f.set(c)}else{const f=a.getStaticValue(l);a.addValue(l,hi(f!==void 0?f:c,{owner:a}))}}for(const l in o)s[l]===void 0&&a.removeValue(l);return s}const Oc={current:null},ty={current:!1},$b=typeof window<"u";function Ib(){if(ty.current=!0,!!$b)if(window.matchMedia){const a=window.matchMedia("(prefers-reduced-motion)"),s=()=>Oc.current=a.matches;a.addEventListener("change",s),s()}else Oc.current=!1}const P0=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let mo={};function ny(a){mo=a}function Pb(){return mo}class Wb{scrapeMotionValuesFromProps(s,o,l){return{}}constructor({parent:s,props:o,presenceContext:l,reducedMotionConfig:c,skipAnimations:m,blockInitialAnimation:f,visualState:p},y={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=td,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const j=ut.now();this.renderScheduledAt<j&&(this.renderScheduledAt=j,De.render(this.render,!1,!0))};const{latestValues:g,renderState:b}=p;this.latestValues=g,this.baseTarget={...g},this.initialValues=o.initial?{...g}:{},this.renderState=b,this.parent=s,this.props=o,this.presenceContext=l,this.depth=s?s.depth+1:0,this.reducedMotionConfig=c,this.skipAnimationsConfig=m,this.options=y,this.blockInitialAnimation=!!f,this.isControllingVariants=Ao(o),this.isVariantNode=ey(o),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(s&&s.current);const{willChange:v,...S}=this.scrapeMotionValuesFromProps(o,{},this);for(const j in S){const A=S[j];g[j]!==void 0&&st(A)&&A.set(g[j])}}mount(s){var o,l;if(this.hasBeenMounted)for(const c in this.initialValues)(o=this.values.get(c))==null||o.jump(this.initialValues[c]),this.latestValues[c]=this.initialValues[c];this.current=s,Fb.set(s,this),this.projection&&!this.projection.instance&&this.projection.mount(s),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((c,m)=>this.bindToMotionValue(m,c)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(ty.current||Ib(),this.shouldReduceMotion=Oc.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(l=this.parent)==null||l.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var s;this.projection&&this.projection.unmount(),Jn(this.notifyUpdate),Jn(this.render),this.valueSubscriptions.forEach(o=>o()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(s=this.parent)==null||s.removeChild(this);for(const o in this.events)this.events[o].clear();for(const o in this.features){const l=this.features[o];l&&(l.unmount(),l.isMounted=!1)}this.current=null}addChild(s){this.children.add(s),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(s)}removeChild(s){this.children.delete(s),this.enteringChildren&&this.enteringChildren.delete(s)}bindToMotionValue(s,o){if(this.valueSubscriptions.has(s)&&this.valueSubscriptions.get(s)(),o.accelerate&&_g.has(s)&&this.current instanceof HTMLElement){const{factory:f,keyframes:p,times:y,ease:g,duration:b}=o.accelerate,v=new Bg({element:this.current,name:s,keyframes:p,times:y,ease:g,duration:Nt(b)}),S=f(v);this.valueSubscriptions.set(s,()=>{S(),v.cancel()});return}const l=gi.has(s);l&&this.onBindTransform&&this.onBindTransform();const c=o.on("change",f=>{this.latestValues[s]=f,this.props.onUpdate&&De.preRender(this.notifyUpdate),l&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let m;typeof window<"u"&&window.MotionCheckAppearSync&&(m=window.MotionCheckAppearSync(this,s,o)),this.valueSubscriptions.set(s,()=>{c(),m&&m()})}sortNodePosition(s){return!this.current||!this.sortInstanceNodePosition||this.type!==s.type?0:this.sortInstanceNodePosition(this.current,s.current)}updateFeatures(){let s="animation";for(s in mo){const o=mo[s];if(!o)continue;const{isEnabled:l,Feature:c}=o;if(!this.features[s]&&c&&l(this.props)&&(this.features[s]=new c(this)),this.features[s]){const m=this.features[s];m.isMounted?m.update():(m.mount(),m.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):$e()}getStaticValue(s){return this.latestValues[s]}setStaticValue(s,o){this.latestValues[s]=o}update(s,o){(s.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=s,this.prevPresenceContext=this.presenceContext,this.presenceContext=o;for(let l=0;l<P0.length;l++){const c=P0[l];this.propEventSubscriptions[c]&&(this.propEventSubscriptions[c](),delete this.propEventSubscriptions[c]);const m="on"+c,f=s[m];f&&(this.propEventSubscriptions[c]=this.on(c,f))}this.prevMotionValues=Jb(this,this.scrapeMotionValuesFromProps(s,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(s){return this.props.variants?this.props.variants[s]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(s){const o=this.getClosestVariantNode();if(o)return o.variantChildren&&o.variantChildren.add(s),()=>o.variantChildren.delete(s)}addValue(s,o){const l=this.values.get(s);o!==l&&(l&&this.removeValue(s),this.bindToMotionValue(s,o),this.values.set(s,o),this.latestValues[s]=o.get())}removeValue(s){this.values.delete(s);const o=this.valueSubscriptions.get(s);o&&(o(),this.valueSubscriptions.delete(s)),delete this.latestValues[s],this.removeValueFromRenderState(s,this.renderState)}hasValue(s){return this.values.has(s)}getValue(s,o){if(this.props.values&&this.props.values[s])return this.props.values[s];let l=this.values.get(s);return l===void 0&&o!==void 0&&(l=hi(o===null?void 0:o,{owner:this}),this.addValue(s,l)),l}readValue(s,o){let l=this.latestValues[s]!==void 0||!this.current?this.latestValues[s]:this.getBaseTargetFromProps(this.props,s)??this.readValueFromInstance(this.current,s,this.options);return l!=null&&(typeof l=="string"&&(tg(l)||ag(l))?l=parseFloat(l):!Zb(l)&&Qt.test(o)&&(l=Fg(s,o)),this.setBaseTarget(s,st(l)?l.get():l)),st(l)?l.get():l}setBaseTarget(s,o){this.baseTarget[s]=o}getBaseTarget(s){var m;const{initial:o}=this.props;let l;if(typeof o=="string"||typeof o=="object"){const f=id(this.props,o,(m=this.presenceContext)==null?void 0:m.custom);f&&(l=f[s])}if(o&&l!==void 0)return l;const c=this.getBaseTargetFromProps(this.props,s);return c!==void 0&&!st(c)?c:this.initialValues[s]!==void 0&&l===void 0?void 0:this.baseTarget[s]}on(s,o){return this.events[s]||(this.events[s]=new Qc),this.events[s].add(o)}notify(s,...o){this.events[s]&&this.events[s].notify(...o)}scheduleRenderMicrotask(){ld.render(this.render)}}class ay extends Wb{constructor(){super(...arguments),this.KeyframeResolver=jb}sortInstanceNodePosition(s,o){return s.compareDocumentPosition(o)&2?1:-1}getBaseTargetFromProps(s,o){const l=s.style;return l?l[o]:void 0}removeValueFromRenderState(s,{vars:o,style:l}){delete o[s],delete l[s]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:s}=this.props;st(s)&&(this.childSubscription=s.on("change",o=>{this.current&&(this.current.textContent=`${o}`)}))}}class $n{constructor(s){this.isMounted=!1,this.node=s}update(){}}function iy({top:a,left:s,right:o,bottom:l}){return{x:{min:s,max:o},y:{min:a,max:l}}}function eS({x:a,y:s}){return{top:s.min,right:a.max,bottom:s.max,left:a.min}}function tS(a,s){if(!s)return a;const o=s({x:a.left,y:a.top}),l=s({x:a.right,y:a.bottom});return{top:o.y,left:o.x,bottom:l.y,right:l.x}}function nc(a){return a===void 0||a===1}function Dc({scale:a,scaleX:s,scaleY:o}){return!nc(a)||!nc(s)||!nc(o)}function ya(a){return Dc(a)||sy(a)||a.z||a.rotate||a.rotateX||a.rotateY||a.skewX||a.skewY}function sy(a){return W0(a.x)||W0(a.y)}function W0(a){return a&&a!=="0%"}function po(a,s,o){const l=a-o,c=s*l;return o+c}function ep(a,s,o,l,c){return c!==void 0&&(a=po(a,c,l)),po(a,o,l)+s}function Rc(a,s=0,o=1,l,c){a.min=ep(a.min,s,o,l,c),a.max=ep(a.max,s,o,l,c)}function ly(a,{x:s,y:o}){Rc(a.x,s.translate,s.scale,s.originPoint),Rc(a.y,o.translate,o.scale,o.originPoint)}const tp=.999999999999,np=1.0000000000001;function nS(a,s,o,l=!1){var p;const c=o.length;if(!c)return;s.x=s.y=1;let m,f;for(let y=0;y<c;y++){m=o[y],f=m.projectionDelta;const{visualElement:g}=m.options;g&&g.props.style&&g.props.style.display==="contents"||(l&&m.options.layoutScroll&&m.scroll&&m!==m.root&&(Pt(a.x,-m.scroll.offset.x),Pt(a.y,-m.scroll.offset.y)),f&&(s.x*=f.x.scale,s.y*=f.y.scale,ly(a,f)),l&&ya(m.latestValues)&&ao(a,m.latestValues,(p=m.layout)==null?void 0:p.layoutBox))}s.x<np&&s.x>tp&&(s.x=1),s.y<np&&s.y>tp&&(s.y=1)}function Pt(a,s){a.min+=s,a.max+=s}function ap(a,s,o,l,c=.5){const m=Oe(a.min,a.max,c);Rc(a,s,o,m,l)}function ip(a,s){return typeof a=="string"?parseFloat(a)/100*(s.max-s.min):a}function ao(a,s,o){const l=o??a;ap(a.x,ip(s.x,l.x),s.scaleX,s.scale,s.originX),ap(a.y,ip(s.y,l.y),s.scaleY,s.scale,s.originY)}function oy(a,s){return iy(tS(a.getBoundingClientRect(),s))}function aS(a,s,o){const l=oy(a,o),{scroll:c}=s;return c&&(Pt(l.x,c.offset.x),Pt(l.y,c.offset.y)),l}const iS={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},sS=pi.length;function lS(a,s,o){let l="",c=!0;for(let f=0;f<sS;f++){const p=pi[f],y=a[p];if(y===void 0)continue;let g=!0;if(typeof y=="number")g=y===(p.startsWith("scale")?1:0);else{const b=parseFloat(y);g=p.startsWith("scale")?b===1:b===0}if(!g||o){const b=Cc(y,ho[p]);if(!g){c=!1;const v=iS[p]||p;l+=`${v}(${b}) `}o&&(s[p]=b)}}const m=a.pathRotation;return m&&(c=!1,l+=`rotate(${Cc(m,ho.pathRotation)}) `),l=l.trim(),o?l=o(s,c?"":l):c&&(l="none"),l}function dd(a,s,o){const{style:l,vars:c,transformOrigin:m}=a;let f=!1,p=!1;for(const y in s){const g=s[y];if(gi.has(y)){f=!0;continue}else if(xg(y)){c[y]=g;continue}else{const b=Cc(g,ho[y]);y.startsWith("origin")?(p=!0,m[y]=b):l[y]=b}}if(s.transform||(f||o?l.transform=lS(s,a.transform,o):l.transform&&(l.transform="none")),p){const{originX:y="50%",originY:g="50%",originZ:b=0}=m;l.transformOrigin=`${y} ${g} ${b}`}}function ry(a,{style:s,vars:o},l,c){const m=a.style;let f;for(f in s)m[f]=s[f];c==null||c.applyProjectionStyles(m,l);for(f in o)m.setProperty(f,o[f])}function sp(a,s){return s.max===s.min?0:a/(s.max-s.min)*100}const fs={correct:(a,s)=>{if(!s.target)return a;if(typeof a=="string")if(te.test(a))a=parseFloat(a);else return a;const o=sp(a,s.target.x),l=sp(a,s.target.y);return`${o}% ${l}%`}},oS={correct:(a,{treeScale:s,projectionDelta:o})=>{const l=a,c=Qt.parse(a);if(c.length>5)return l;const m=Qt.createTransformer(a),f=typeof c[0]!="number"?1:0,p=o.x.scale*s.x,y=o.y.scale*s.y;c[0+f]/=p,c[1+f]/=y;const g=Oe(p,y,.5);return typeof c[2+f]=="number"&&(c[2+f]/=g),typeof c[3+f]=="number"&&(c[3+f]/=g),m(c)}},zc={borderRadius:{...fs,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:fs,borderTopRightRadius:fs,borderBottomLeftRadius:fs,borderBottomRightRadius:fs,boxShadow:oS};function uy(a,{layout:s,layoutId:o}){return gi.has(a)||a.startsWith("origin")||(s||o!==void 0)&&(!!zc[a]||a==="opacity")}function fd(a,s,o){var f;const l=a.style,c=s==null?void 0:s.style,m={};if(!l)return m;for(const p in l)(st(l[p])||c&&st(c[p])||uy(p,a)||((f=o==null?void 0:o.getValue(p))==null?void 0:f.liveStyle)!==void 0)&&(m[p]=l[p]);return m}function rS(a){return window.getComputedStyle(a)}class uS extends ay{constructor(){super(...arguments),this.type="html",this.renderInstance=ry}readValueFromInstance(s,o){var l;if(gi.has(o))return(l=this.projection)!=null&&l.isProjecting?vc(o):M2(s,o);{const c=rS(s),m=(xg(o)?c.getPropertyValue(o):c[o])||0;return typeof m=="string"?m.trim():m}}measureInstanceViewportBox(s,{transformPagePoint:o}){return oy(s,o)}build(s,o,l){dd(s,o,l.transformTemplate)}scrapeMotionValuesFromProps(s,o,l){return fd(s,o,l)}}const cS={offset:"stroke-dashoffset",array:"stroke-dasharray"},dS={offset:"strokeDashoffset",array:"strokeDasharray"};function fS(a,s,o=1,l=0,c=!0){a.pathLength=1;const m=c?cS:dS;a[m.offset]=`${-l}`,a[m.array]=`${s} ${o}`}const hS=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function cy(a,{attrX:s,attrY:o,attrScale:l,pathLength:c,pathSpacing:m=1,pathOffset:f=0,...p},y,g,b){if(dd(a,p,g),y){a.style.viewBox&&(a.attrs.viewBox=a.style.viewBox);return}a.attrs=a.style,a.style={};const{attrs:v,style:S}=a;v.transform&&(S.transform=v.transform,delete v.transform),(S.transform||v.transformOrigin)&&(S.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),S.transform&&(S.transformBox=(b==null?void 0:b.transformBox)??"fill-box",delete v.transformBox);for(const j of hS)v[j]!==void 0&&(S[j]=v[j],delete v[j]);s!==void 0&&(v.x=s),o!==void 0&&(v.y=o),l!==void 0&&(v.scale=l),c!==void 0&&fS(v,c,m,f,!1)}const dy=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),fy=a=>typeof a=="string"&&a.toLowerCase()==="svg";function mS(a,s,o,l){ry(a,s,void 0,l);for(const c in s.attrs)a.setAttribute(dy.has(c)?c:sd(c),s.attrs[c])}function hy(a,s,o){const l=fd(a,s,o);for(const c in a)if(st(a[c])||st(s[c])){const m=pi.indexOf(c)!==-1?"attr"+c.charAt(0).toUpperCase()+c.substring(1):c;l[m]=a[c]}return l}class pS extends ay{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=$e}getBaseTargetFromProps(s,o){return s[o]}readValueFromInstance(s,o){if(gi.has(o)){const l=Zg(o);return l&&l.default||0}return o=dy.has(o)?o:sd(o),s.getAttribute(o)}scrapeMotionValuesFromProps(s,o,l){return hy(s,o,l)}build(s,o,l){cy(s,o,this.isSVGTag,l.transformTemplate,l.style)}renderInstance(s,o,l,c){mS(s,o,l,c)}mount(s){this.isSVGTag=fy(s.tagName),super.mount(s)}}const gS=cd.length;function my(a){if(!a)return;if(!a.isControllingVariants){const o=a.parent?my(a.parent)||{}:{};return a.props.initial!==void 0&&(o.initial=a.props.initial),o}const s={};for(let o=0;o<gS;o++){const l=cd[o],c=a.props[l];(ks(c)||c===!1)&&(s[l]=c)}return s}function py(a,s){if(!Array.isArray(s))return!1;const o=s.length;if(o!==a.length)return!1;for(let l=0;l<o;l++)if(s[l]!==a[l])return!1;return!0}const yS=[...ud].reverse(),xS=ud.length;function vS(a){return s=>Promise.all(s.map(({animation:o,options:l})=>gb(a,o,l)))}function bS(a){let s=vS(a),o=lp(),l=!0,c=!1;const m=g=>(b,v)=>{var j;const S=Aa(a,v,g==="exit"?(j=a.presenceContext)==null?void 0:j.custom:void 0);if(S){const{transition:A,transitionEnd:O,...z}=S;b={...b,...z,...O}}return b};function f(g){s=g(a)}function p(g){const{props:b}=a,v=my(a.parent)||{},S=[],j=new Set;let A={},O=1/0;for(let V=0;V<xS;V++){const G=yS[V],K=o[G],X=b[G]!==void 0?b[G]:v[G],W=ks(X),le=G===g?K.isActive:null;le===!1&&(O=V);let F=X===v[G]&&X!==b[G]&&W;if(F&&(l||c)&&a.manuallyAnimateOnMount&&(F=!1),K.protectedKeys={...A},!K.isActive&&le===null||!X&&!K.prevProp||ko(X)||typeof X=="boolean")continue;if(G==="exit"&&K.isActive&&le!==!0){K.prevResolvedValues&&(A={...A,...K.prevResolvedValues});continue}const J=SS(K.prevProp,X);let U=J||G===g&&K.isActive&&!F&&W||V>O&&W,Q=!1;const I=Array.isArray(X)?X:[X];let se=I.reduce(m(G),{});le===!1&&(se={});const{prevResolvedValues:Me={}}=K,Re={...Me,...se},_e=P=>{U=!0,j.has(P)&&(Q=!0,j.delete(P)),K.needsAnimating[P]=!0;const ue=a.getValue(P);ue&&(ue.liveStyle=!1)};for(const P in Re){const ue=se[P],me=Me[P];if(A.hasOwnProperty(P))continue;let w=!1;Tc(ue)&&Tc(me)?w=!py(ue,me)||J:w=ue!==me,w?ue!=null?_e(P):j.add(P):ue!==void 0&&j.has(P)?_e(P):K.protectedKeys[P]=!0}K.prevProp=X,K.prevResolvedValues=se,K.isActive&&(A={...A,...se}),(l||c)&&a.blockInitialAnimation&&(U=!1);const B=F&&J;U&&(!B||Q)&&S.push(...I.map(P=>{const ue={type:G};if(typeof P=="string"&&(l||c)&&!B&&a.manuallyAnimateOnMount&&a.parent){const{parent:me}=a,w=Aa(me,P);if(me.enteringChildren&&w){const{delayChildren:H}=w.transition||{};ue.delay=Lg(me.enteringChildren,a,H)}}return{animation:P,options:ue}}))}if(j.size){const V={};if(typeof b.initial!="boolean"){const G=Aa(a,Array.isArray(b.initial)?b.initial[0]:b.initial);G&&G.transition&&(V.transition=G.transition)}j.forEach(G=>{const K=a.getBaseTarget(G),X=a.getValue(G);X&&(X.liveStyle=!0),V[G]=K??null}),S.push({animation:V})}let z=!!S.length;return l&&(b.initial===!1||b.initial===b.animate)&&!a.manuallyAnimateOnMount&&(z=!1),l=!1,c=!1,z?s(S):Promise.resolve()}function y(g,b){var S;if(o[g].isActive===b)return Promise.resolve();(S=a.variantChildren)==null||S.forEach(j=>{var A;return(A=j.animationState)==null?void 0:A.setActive(g,b)}),o[g].isActive=b;const v=p(g);for(const j in o)o[j].protectedKeys={};return v}return{animateChanges:p,setActive:y,setAnimateFunction:f,getState:()=>o,reset:()=>{o=lp(),c=!0}}}function SS(a,s){return typeof s=="string"?s!==a:Array.isArray(s)?!py(s,a):!1}function ga(a=!1){return{isActive:a,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function lp(){return{animate:ga(!0),whileInView:ga(),whileHover:ga(),whileTap:ga(),whileDrag:ga(),whileFocus:ga(),exit:ga()}}function Bc(a,s){a.min=s.min,a.max=s.max}function Gt(a,s){Bc(a.x,s.x),Bc(a.y,s.y)}function op(a,s){a.translate=s.translate,a.scale=s.scale,a.originPoint=s.originPoint,a.origin=s.origin}const gy=1e-4,kS=1-gy,AS=1+gy,yy=.01,wS=0-yy,TS=0+yy;function ct(a){return a.max-a.min}function ES(a,s,o){return Math.abs(a-s)<=o}function rp(a,s,o,l=.5){a.origin=l,a.originPoint=Oe(s.min,s.max,a.origin),a.scale=ct(o)/ct(s),a.translate=Oe(o.min,o.max,a.origin)-a.originPoint,(a.scale>=kS&&a.scale<=AS||isNaN(a.scale))&&(a.scale=1),(a.translate>=wS&&a.translate<=TS||isNaN(a.translate))&&(a.translate=0)}function xs(a,s,o,l){rp(a.x,s.x,o.x,l?l.originX:void 0),rp(a.y,s.y,o.y,l?l.originY:void 0)}function up(a,s,o,l=0){const c=l?Oe(o.min,o.max,l):o.min;a.min=c+s.min,a.max=a.min+ct(s)}function jS(a,s,o,l){up(a.x,s.x,o.x,l==null?void 0:l.x),up(a.y,s.y,o.y,l==null?void 0:l.y)}function cp(a,s,o,l=0){const c=l?Oe(o.min,o.max,l):o.min;a.min=s.min-c,a.max=a.min+ct(s)}function go(a,s,o,l){cp(a.x,s.x,o.x,l==null?void 0:l.x),cp(a.y,s.y,o.y,l==null?void 0:l.y)}function dp(a,s,o,l,c){return a-=s,a=po(a,1/o,l),c!==void 0&&(a=po(a,1/c,l)),a}function NS(a,s=0,o=1,l=.5,c,m=a,f=a){if(Wt.test(s)&&(s=parseFloat(s),s=Oe(f.min,f.max,s/100)-f.min),typeof s!="number")return;let p=Oe(m.min,m.max,l);a===m&&(p-=s),a.min=dp(a.min,s,o,p,c),a.max=dp(a.max,s,o,p,c)}function fp(a,s,[o,l,c],m,f){NS(a,s[o],s[l],s[c],s.scale,m,f)}const MS=["x","scaleX","originX"],CS=["y","scaleY","originY"];function hp(a,s,o,l){fp(a.x,s,MS,o?o.x:void 0,l?l.x:void 0),fp(a.y,s,CS,o?o.y:void 0,l?l.y:void 0)}function mp(a){return a.translate===0&&a.scale===1}function xy(a){return mp(a.x)&&mp(a.y)}function pp(a,s){return a.min===s.min&&a.max===s.max}function OS(a,s){return pp(a.x,s.x)&&pp(a.y,s.y)}function gp(a,s){return Math.round(a.min)===Math.round(s.min)&&Math.round(a.max)===Math.round(s.max)}function vy(a,s){return gp(a.x,s.x)&&gp(a.y,s.y)}function yp(a){return ct(a.x)/ct(a.y)}function xp(a,s){return a.translate===s.translate&&a.scale===s.scale&&a.originPoint===s.originPoint}function It(a){return[a("x"),a("y")]}function DS(a,s,o){let l="";const c=a.x.translate/s.x,m=a.y.translate/s.y,f=(o==null?void 0:o.z)||0;if((c||m||f)&&(l=`translate3d(${c}px, ${m}px, ${f}px) `),(s.x!==1||s.y!==1)&&(l+=`scale(${1/s.x}, ${1/s.y}) `),o){const{transformPerspective:g,rotate:b,pathRotation:v,rotateX:S,rotateY:j,skewX:A,skewY:O}=o;g&&(l=`perspective(${g}px) ${l}`),b&&(l+=`rotate(${b}deg) `),v&&(l+=`rotate(${v}deg) `),S&&(l+=`rotateX(${S}deg) `),j&&(l+=`rotateY(${j}deg) `),A&&(l+=`skewX(${A}deg) `),O&&(l+=`skewY(${O}deg) `)}const p=a.x.scale*s.x,y=a.y.scale*s.y;return(p!==1||y!==1)&&(l+=`scale(${p}, ${y})`),l||"none"}const by=["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"],RS=by.length,vp=a=>typeof a=="string"?parseFloat(a):a,bp=a=>typeof a=="number"||te.test(a);function zS(a,s,o,l,c,m){c?(a.opacity=Oe(0,o.opacity??1,BS(l)),a.opacityExit=Oe(s.opacity??1,0,US(l))):m&&(a.opacity=Oe(s.opacity??1,o.opacity??1,l));for(let f=0;f<RS;f++){const p=by[f];let y=Sp(s,p),g=Sp(o,p);if(y===void 0&&g===void 0)continue;y||(y=0),g||(g=0),y===0||g===0||bp(y)===bp(g)?(a[p]=Math.max(Oe(vp(y),vp(g),l),0),(Wt.test(g)||Wt.test(y))&&(a[p]+="%")):a[p]=g}(s.rotate||o.rotate)&&(a.rotate=Oe(s.rotate||0,o.rotate||0,l))}function Sp(a,s){return a[s]!==void 0?a[s]:a.borderRadius}const BS=Sy(0,.5,fg),US=Sy(.5,.95,Ht);function Sy(a,s,o){return l=>l<a?0:l>s?1:o(bs(a,s,l))}function _S(a,s,o){const l=st(a)?a:hi(a);return l.start(ad("",l,s,o)),l.animation}function As(a,s,o,l={passive:!0}){return a.addEventListener(s,o,l),()=>a.removeEventListener(s,o,l)}const LS=(a,s)=>a.depth-s.depth;class VS{constructor(){this.children=[],this.isDirty=!1}add(s){Gc(this.children,s),this.isDirty=!0}remove(s){oo(this.children,s),this.isDirty=!0}forEach(s){this.isDirty&&this.children.sort(LS),this.isDirty=!1,this.children.forEach(s)}}function HS(a,s){const o=ut.now(),l=({timestamp:c})=>{const m=c-o;m>=s&&(Jn(l),a(m-s))};return De.setup(l,!0),()=>Jn(l)}function io(a){return st(a)?a.get():a}class qS{constructor(){this.members=[]}add(s){Gc(this.members,s);for(let o=this.members.length-1;o>=0;o--){const l=this.members[o];if(l===s||l===this.lead||l===this.prevLead)continue;const c=l.instance;(!c||c.isConnected===!1)&&!l.snapshot&&(oo(this.members,l),l.unmount())}s.scheduleRender()}remove(s){if(oo(this.members,s),s===this.prevLead&&(this.prevLead=void 0),s===this.lead){const o=this.members[this.members.length-1];o&&this.promote(o)}}relegate(s){var o;for(let l=this.members.indexOf(s)-1;l>=0;l--){const c=this.members[l];if(c.isPresent!==!1&&((o=c.instance)==null?void 0:o.isConnected)!==!1)return this.promote(c),!0}return!1}promote(s,o){var c;const l=this.lead;if(s!==l&&(this.prevLead=l,this.lead=s,s.show(),l)){l.updateSnapshot(),s.scheduleRender();const{layoutDependency:m}=l.options,{layoutDependency:f}=s.options;(m===void 0||m!==f)&&(s.resumeFrom=l,o&&(l.preserveOpacity=!0),l.snapshot&&(s.snapshot=l.snapshot,s.snapshot.latestValues=l.animationValues||l.latestValues),(c=s.root)!=null&&c.isUpdating&&(s.isLayoutDirty=!0)),s.options.crossfade===!1&&l.hide()}}exitAnimationComplete(){this.members.forEach(s=>{var o,l,c,m,f;(l=(o=s.options).onExitComplete)==null||l.call(o),(f=(c=s.resumingFrom)==null?void 0:(m=c.options).onExitComplete)==null||f.call(m)})}scheduleRender(){this.members.forEach(s=>s.instance&&s.scheduleRender(!1))}removeLeadSnapshot(){var s;(s=this.lead)!=null&&s.snapshot&&(this.lead.snapshot=void 0)}}const so={hasAnimatedSinceResize:!0,hasEverUpdated:!1},ac=["","X","Y","Z"],YS=1e3;let KS=0;function ic(a,s,o,l){const{latestValues:c}=s;c[a]&&(o[a]=c[a],s.setStaticValue(a,0),l&&(l[a]=0))}function ky(a){if(a.hasCheckedOptimisedAppear=!0,a.root===a)return;const{visualElement:s}=a.options;if(!s)return;const o=Kg(s);if(window.MotionHasOptimisedAnimation(o,"transform")){const{layout:c,layoutId:m}=a.options;window.MotionCancelOptimisedAnimation(o,"transform",De,!(c||m))}const{parent:l}=a;l&&!l.hasCheckedOptimisedAppear&&ky(l)}function Ay({attachResizeListener:a,defaultParent:s,measureScroll:o,checkIsScrollRoot:l,resetTransform:c}){return class{constructor(f={},p=s==null?void 0:s()){this.id=KS++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(QS),this.nodes.forEach(PS),this.nodes.forEach(WS),this.nodes.forEach(ZS)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=f,this.root=p?p.root||p:this,this.path=p?[...p.path,p]:[],this.parent=p,this.depth=p?p.depth+1:0;for(let y=0;y<this.path.length;y++)this.path[y].shouldResetTransform=!0;this.root===this&&(this.nodes=new VS)}addEventListener(f,p){return this.eventHandlers.has(f)||this.eventHandlers.set(f,new Qc),this.eventHandlers.get(f).add(p)}notifyListeners(f,...p){const y=this.eventHandlers.get(f);y&&y.notify(...p)}hasListeners(f){return this.eventHandlers.has(f)}mount(f){if(this.instance)return;this.isSVG=rd(f)&&!Xb(f),this.instance=f;const{layoutId:p,layout:y,visualElement:g}=this.options;if(g&&!g.current&&g.mount(f),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(y||p)&&(this.isLayoutDirty=!0),a){let b,v=0;const S=()=>this.root.updateBlockedByResize=!1;De.read(()=>{v=window.innerWidth}),a(f,()=>{const j=window.innerWidth;j!==v&&(v=j,this.root.updateBlockedByResize=!0,b&&b(),b=HS(S,250),so.hasAnimatedSinceResize&&(so.hasAnimatedSinceResize=!1,this.nodes.forEach(wp)))})}p&&this.root.registerSharedNode(p,this),this.options.animate!==!1&&g&&(p||y)&&this.addEventListener("didUpdate",({delta:b,hasLayoutChanged:v,hasRelativeLayoutChanged:S,layout:j})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const A=this.options.transition||g.getDefaultTransition()||i3,{onLayoutAnimationStart:O,onLayoutAnimationComplete:z}=g.getProps(),V=!this.targetLayout||!vy(this.targetLayout,j),G=!v&&S;if(this.options.layoutRoot||this.resumeFrom||G||v&&(V||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const K={...nd(A,"layout"),onPlay:O,onComplete:z};(g.shouldReduceMotion||this.options.layoutRoot)&&(K.delay=0,K.type=!1),this.startAnimation(K),this.setAnimationOrigin(b,G,K.path)}else v||wp(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=j})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const f=this.getStack();f&&f.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Jn(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(e3),this.animationId++)}getTransformTemplate(){const{visualElement:f}=this.options;return f&&f.getProps().transformTemplate}willUpdate(f=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&ky(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let b=0;b<this.path.length;b++){const v=this.path[b];v.shouldResetTransform=!0,(typeof v.latestValues.x=="string"||typeof v.latestValues.y=="string")&&(v.isLayoutDirty=!0),v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:p,layout:y}=this.options;if(p===void 0&&!y)return;const g=this.getTransformTemplate();this.prevTransformTemplateValue=g?g(this.latestValues,""):void 0,this.updateSnapshot(),f&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const y=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),y&&this.nodes.forEach(JS),this.nodes.forEach(kp);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Ap);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach($S),this.nodes.forEach(IS),this.nodes.forEach(GS),this.nodes.forEach(XS)):this.nodes.forEach(Ap),this.clearAllSnapshots();const p=ut.now();it.delta=en(0,1e3/60,p-it.timestamp),it.timestamp=p,it.isProcessing=!0,Ju.update.process(it),Ju.preRender.process(it),Ju.render.process(it),it.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,ld.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(FS),this.sharedNodes.forEach(t3)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,De.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){De.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!ct(this.snapshot.measuredBox.x)&&!ct(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let y=0;y<this.path.length;y++)this.path[y].updateScroll();const f=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=$e()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:p}=this.options;p&&p.notify("LayoutMeasure",this.layout.layoutBox,f?f.layoutBox:void 0)}updateScroll(f="measure"){let p=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===f&&(p=!1),p&&this.instance){const y=l(this.instance);this.scroll={animationId:this.root.animationId,phase:f,isRoot:y,offset:o(this.instance),wasRoot:this.scroll?this.scroll.isRoot:y}}}resetTransform(){if(!c)return;const f=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,p=this.projectionDelta&&!xy(this.projectionDelta),y=this.getTransformTemplate(),g=y?y(this.latestValues,""):void 0,b=g!==this.prevTransformTemplateValue;f&&this.instance&&(p||ya(this.latestValues)||b)&&(c(this.instance,g),this.shouldResetTransform=!1,this.scheduleRender())}measure(f=!0){const p=this.measurePageBox();let y=this.removeElementScroll(p);return f&&(y=this.removeTransform(y)),s3(y),{animationId:this.root.animationId,measuredBox:p,layoutBox:y,latestValues:{},source:this.id}}measurePageBox(){var g;const{visualElement:f}=this.options;if(!f)return $e();const p=f.measureViewportBox();if(!(((g=this.scroll)==null?void 0:g.wasRoot)||this.path.some(l3))){const{scroll:b}=this.root;b&&(Pt(p.x,b.offset.x),Pt(p.y,b.offset.y))}return p}removeElementScroll(f){var y;const p=$e();if(Gt(p,f),(y=this.scroll)!=null&&y.wasRoot)return p;for(let g=0;g<this.path.length;g++){const b=this.path[g],{scroll:v,options:S}=b;b!==this.root&&v&&S.layoutScroll&&(v.wasRoot&&Gt(p,f),Pt(p.x,v.offset.x),Pt(p.y,v.offset.y))}return p}applyTransform(f,p=!1,y){var b,v;const g=y||$e();Gt(g,f);for(let S=0;S<this.path.length;S++){const j=this.path[S];!p&&j.options.layoutScroll&&j.scroll&&j!==j.root&&(Pt(g.x,-j.scroll.offset.x),Pt(g.y,-j.scroll.offset.y)),ya(j.latestValues)&&ao(g,j.latestValues,(b=j.layout)==null?void 0:b.layoutBox)}return ya(this.latestValues)&&ao(g,this.latestValues,(v=this.layout)==null?void 0:v.layoutBox),g}removeTransform(f){var y;const p=$e();Gt(p,f);for(let g=0;g<this.path.length;g++){const b=this.path[g];if(!ya(b.latestValues))continue;let v;b.instance&&(Dc(b.latestValues)&&b.updateSnapshot(),v=$e(),Gt(v,b.measurePageBox())),hp(p,b.latestValues,(y=b.snapshot)==null?void 0:y.layoutBox,v)}return ya(this.latestValues)&&hp(p,this.latestValues),p}setTargetDelta(f){this.targetDelta=f,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(f){this.options={...this.options,...f,crossfade:f.crossfade!==void 0?f.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==it.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(f=!1){var j;const p=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=p.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=p.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=p.isSharedProjectionDirty);const y=!!this.resumingFrom||this!==p;if(!(f||y&&this.isSharedProjectionDirty||this.isProjectionDirty||(j=this.parent)!=null&&j.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:b,layoutId:v}=this.options;if(!this.layout||!(b||v))return;this.resolvedRelativeTargetAt=it.timestamp;const S=this.getClosestProjectingParent();S&&this.linkedParentVersion!==S.layoutVersion&&!S.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&S&&S.layout?this.createRelativeTarget(S,this.layout.layoutBox,S.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=$e(),this.targetWithTransforms=$e()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),jS(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Gt(this.target,this.layout.layoutBox),ly(this.target,this.targetDelta)):Gt(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&S&&!!S.resumingFrom==!!this.resumingFrom&&!S.options.layoutScroll&&S.target&&this.animationProgress!==1?this.createRelativeTarget(S,this.target,S.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Dc(this.parent.latestValues)||sy(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(f,p,y){this.relativeParent=f,this.linkedParentVersion=f.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=$e(),this.relativeTargetOrigin=$e(),go(this.relativeTargetOrigin,p,y,this.options.layoutAnchor||void 0),Gt(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var A;const f=this.getLead(),p=!!this.resumingFrom||this!==f;let y=!0;if((this.isProjectionDirty||(A=this.parent)!=null&&A.isProjectionDirty)&&(y=!1),p&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(y=!1),this.resolvedRelativeTargetAt===it.timestamp&&(y=!1),y)return;const{layout:g,layoutId:b}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(g||b))return;Gt(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,S=this.treeScale.y;nS(this.layoutCorrected,this.treeScale,this.path,p),f.layout&&!f.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(f.target=f.layout.layoutBox,f.targetWithTransforms=$e());const{target:j}=f;if(!j){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(op(this.prevProjectionDelta.x,this.projectionDelta.x),op(this.prevProjectionDelta.y,this.projectionDelta.y)),xs(this.projectionDelta,this.layoutCorrected,j,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==S||!xp(this.projectionDelta.x,this.prevProjectionDelta.x)||!xp(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",j))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(f=!0){var p;if((p=this.options.visualElement)==null||p.scheduleRender(),f){const y=this.getStack();y&&y.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=di(),this.projectionDelta=di(),this.projectionDeltaWithTransform=di()}setAnimationOrigin(f,p=!1,y){const g=this.snapshot,b=g?g.latestValues:{},v={...this.latestValues},S=di();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!p;const j=$e(),A=g?g.source:void 0,O=this.layout?this.layout.source:void 0,z=A!==O,V=this.getStack(),G=!V||V.members.length<=1,K=!!(z&&!G&&this.options.crossfade===!0&&!this.path.some(a3));this.animationProgress=0;let X;const W=y==null?void 0:y.interpolateProjection(f);this.mixTargetDelta=le=>{const F=le/1e3,J=W==null?void 0:W(F);J?(S.x.translate=J.x,S.x.scale=Oe(f.x.scale,1,F),S.x.origin=f.x.origin,S.x.originPoint=f.x.originPoint,S.y.translate=J.y,S.y.scale=Oe(f.y.scale,1,F),S.y.origin=f.y.origin,S.y.originPoint=f.y.originPoint):(Tp(S.x,f.x,F),Tp(S.y,f.y,F)),this.setTargetDelta(S),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(go(j,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),n3(this.relativeTarget,this.relativeTargetOrigin,j,F),X&&OS(this.relativeTarget,X)&&(this.isProjectionDirty=!1),X||(X=$e()),Gt(X,this.relativeTarget)),z&&(this.animationValues=v,zS(v,b,this.latestValues,F,K,G)),J&&J.rotate!==void 0&&(this.animationValues||(this.animationValues=v),this.animationValues.pathRotation=J.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=F},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(f){var p,y,g;this.notifyListeners("animationStart"),(p=this.currentAnimation)==null||p.stop(),(g=(y=this.resumingFrom)==null?void 0:y.currentAnimation)==null||g.stop(),this.pendingAnimation&&(Jn(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=De.update(()=>{so.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=hi(0)),this.motionValue.jump(0,!1),this.currentAnimation=_S(this.motionValue,[0,1e3],{...f,velocity:0,isSync:!0,onUpdate:b=>{this.mixTargetDelta(b),f.onUpdate&&f.onUpdate(b)},onComplete:()=>{f.onComplete&&f.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const f=this.getStack();f&&f.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(YS),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const f=this.getLead();let{targetWithTransforms:p,target:y,layout:g,latestValues:b}=f;if(!(!p||!y||!g)){if(this!==f&&this.layout&&g&&wy(this.options.animationType,this.layout.layoutBox,g.layoutBox)){y=this.target||$e();const v=ct(this.layout.layoutBox.x);y.x.min=f.target.x.min,y.x.max=y.x.min+v;const S=ct(this.layout.layoutBox.y);y.y.min=f.target.y.min,y.y.max=y.y.min+S}Gt(p,y),ao(p,b),xs(this.projectionDeltaWithTransform,this.layoutCorrected,p,b)}}registerSharedNode(f,p){this.sharedNodes.has(f)||this.sharedNodes.set(f,new qS),this.sharedNodes.get(f).add(p);const g=p.options.initialPromotionConfig;p.promote({transition:g?g.transition:void 0,preserveFollowOpacity:g&&g.shouldPreserveFollowOpacity?g.shouldPreserveFollowOpacity(p):void 0})}isLead(){const f=this.getStack();return f?f.lead===this:!0}getLead(){var p;const{layoutId:f}=this.options;return f?((p=this.getStack())==null?void 0:p.lead)||this:this}getPrevLead(){var p;const{layoutId:f}=this.options;return f?(p=this.getStack())==null?void 0:p.prevLead:void 0}getStack(){const{layoutId:f}=this.options;if(f)return this.root.sharedNodes.get(f)}promote({needsReset:f,transition:p,preserveFollowOpacity:y}={}){const g=this.getStack();g&&g.promote(this,y),f&&(this.projectionDelta=void 0,this.needsReset=!0),p&&this.setOptions({transition:p})}relegate(){const f=this.getStack();return f?f.relegate(this):!1}resetSkewAndRotation(){const{visualElement:f}=this.options;if(!f)return;let p=!1;const{latestValues:y}=f;if((y.z||y.rotate||y.rotateX||y.rotateY||y.rotateZ||y.skewX||y.skewY)&&(p=!0),!p)return;const g={};y.z&&ic("z",f,g,this.animationValues);for(let b=0;b<ac.length;b++)ic(`rotate${ac[b]}`,f,g,this.animationValues),ic(`skew${ac[b]}`,f,g,this.animationValues);f.render();for(const b in g)f.setStaticValue(b,g[b]),this.animationValues&&(this.animationValues[b]=g[b]);f.scheduleRender()}applyProjectionStyles(f,p){if(!this.instance||this.isSVG)return;if(!this.isVisible){f.visibility="hidden";return}const y=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,f.visibility="",f.opacity="",f.pointerEvents=io(p==null?void 0:p.pointerEvents)||"",f.transform=y?y(this.latestValues,""):"none";return}const g=this.getLead();if(!this.projectionDelta||!this.layout||!g.target){this.options.layoutId&&(f.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,f.pointerEvents=io(p==null?void 0:p.pointerEvents)||""),this.hasProjected&&!ya(this.latestValues)&&(f.transform=y?y({},""):"none",this.hasProjected=!1);return}f.visibility="";const b=g.animationValues||g.latestValues;this.applyTransformsToTarget();let v=DS(this.projectionDeltaWithTransform,this.treeScale,b);y&&(v=y(b,v)),f.transform=v;const{x:S,y:j}=this.projectionDelta;f.transformOrigin=`${S.origin*100}% ${j.origin*100}% 0`,g.animationValues?f.opacity=g===this?b.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:b.opacityExit:f.opacity=g===this?b.opacity!==void 0?b.opacity:"":b.opacityExit!==void 0?b.opacityExit:0;for(const A in zc){if(b[A]===void 0)continue;const{correct:O,applyTo:z,isCSSVariable:V}=zc[A],G=v==="none"?b[A]:O(b[A],g);if(z){const K=z.length;for(let X=0;X<K;X++)f[z[X]]=G}else V?this.options.visualElement.renderState.vars[A]=G:f[A]=G}this.options.layoutId&&(f.pointerEvents=g===this?io(p==null?void 0:p.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(f=>{var p;return(p=f.currentAnimation)==null?void 0:p.stop()}),this.root.nodes.forEach(kp),this.root.sharedNodes.clear()}}}function GS(a){a.updateLayout()}function XS(a){var o;const s=((o=a.resumeFrom)==null?void 0:o.snapshot)||a.snapshot;if(a.isLead()&&a.layout&&s&&a.hasListeners("didUpdate")){const{layoutBox:l,measuredBox:c}=a.layout,{animationType:m}=a.options,f=s.source!==a.layout.source;if(m==="size")It(v=>{const S=f?s.measuredBox[v]:s.layoutBox[v],j=ct(S);S.min=l[v].min,S.max=S.min+j});else if(m==="x"||m==="y"){const v=m==="x"?"y":"x";Bc(f?s.measuredBox[v]:s.layoutBox[v],l[v])}else wy(m,s.layoutBox,l)&&It(v=>{const S=f?s.measuredBox[v]:s.layoutBox[v],j=ct(l[v]);S.max=S.min+j,a.relativeTarget&&!a.currentAnimation&&(a.isProjectionDirty=!0,a.relativeTarget[v].max=a.relativeTarget[v].min+j)});const p=di();xs(p,l,s.layoutBox);const y=di();f?xs(y,a.applyTransform(c,!0),s.measuredBox):xs(y,l,s.layoutBox);const g=!xy(p);let b=!1;if(!a.resumeFrom){const v=a.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:S,layout:j}=v;if(S&&j){const A=a.options.layoutAnchor||void 0,O=$e();go(O,s.layoutBox,S.layoutBox,A);const z=$e();go(z,l,j.layoutBox,A),vy(O,z)||(b=!0),v.options.layoutRoot&&(a.relativeTarget=z,a.relativeTargetOrigin=O,a.relativeParent=v)}}}a.notifyListeners("didUpdate",{layout:l,snapshot:s,delta:y,layoutDelta:p,hasLayoutChanged:g,hasRelativeLayoutChanged:b})}else if(a.isLead()){const{onExitComplete:l}=a.options;l&&l()}a.options.transition=void 0}function QS(a){a.parent&&(a.isProjecting()||(a.isProjectionDirty=a.parent.isProjectionDirty),a.isSharedProjectionDirty||(a.isSharedProjectionDirty=!!(a.isProjectionDirty||a.parent.isProjectionDirty||a.parent.isSharedProjectionDirty)),a.isTransformDirty||(a.isTransformDirty=a.parent.isTransformDirty))}function ZS(a){a.isProjectionDirty=a.isSharedProjectionDirty=a.isTransformDirty=!1}function FS(a){a.clearSnapshot()}function kp(a){a.clearMeasurements()}function JS(a){a.isLayoutDirty=!0,a.updateLayout()}function Ap(a){a.isLayoutDirty=!1}function $S(a){a.isAnimationBlocked&&a.layout&&!a.isLayoutDirty&&(a.snapshot=a.layout,a.isLayoutDirty=!0)}function IS(a){const{visualElement:s}=a.options;s&&s.getProps().onBeforeLayoutMeasure&&s.notify("BeforeLayoutMeasure"),a.resetTransform()}function wp(a){a.finishAnimation(),a.targetDelta=a.relativeTarget=a.target=void 0,a.isProjectionDirty=!0}function PS(a){a.resolveTargetDelta()}function WS(a){a.calcProjection()}function e3(a){a.resetSkewAndRotation()}function t3(a){a.removeLeadSnapshot()}function Tp(a,s,o){a.translate=Oe(s.translate,0,o),a.scale=Oe(s.scale,1,o),a.origin=s.origin,a.originPoint=s.originPoint}function Ep(a,s,o,l){a.min=Oe(s.min,o.min,l),a.max=Oe(s.max,o.max,l)}function n3(a,s,o,l){Ep(a.x,s.x,o.x,l),Ep(a.y,s.y,o.y,l)}function a3(a){return a.animationValues&&a.animationValues.opacityExit!==void 0}const i3={duration:.45,ease:[.4,0,.1,1]},jp=a=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(a),Np=jp("applewebkit/")&&!jp("chrome/")?Math.round:Ht;function Mp(a){a.min=Np(a.min),a.max=Np(a.max)}function s3(a){Mp(a.x),Mp(a.y)}function wy(a,s,o){return a==="position"||a==="preserve-aspect"&&!ES(yp(s),yp(o),.2)}function l3(a){var s;return a!==a.root&&((s=a.scroll)==null?void 0:s.wasRoot)}const o3=Ay({attachResizeListener:(a,s)=>As(a,"resize",s),measureScroll:()=>{var a,s;return{x:document.documentElement.scrollLeft||((a=document.body)==null?void 0:a.scrollLeft)||0,y:document.documentElement.scrollTop||((s=document.body)==null?void 0:s.scrollTop)||0}},checkIsScrollRoot:()=>!0}),sc={current:void 0},Ty=Ay({measureScroll:a=>({x:a.scrollLeft,y:a.scrollTop}),defaultParent:()=>{if(!sc.current){const a=new o3({});a.mount(window),a.setOptions({layoutScroll:!0}),sc.current=a}return sc.current},resetTransform:(a,s)=>{a.style.transform=s!==void 0?s:"none"},checkIsScrollRoot:a=>window.getComputedStyle(a).position==="fixed"}),hd=Y.createContext({transformPagePoint:a=>a,isStatic:!1,reducedMotion:"never"});function Cp(a,s){if(typeof a=="function")return a(s);a!=null&&(a.current=s)}function r3(...a){return s=>{let o=!1;const l=a.map(c=>{const m=Cp(c,s);return!o&&typeof m=="function"&&(o=!0),m});if(o)return()=>{for(let c=0;c<l.length;c++){const m=l[c];typeof m=="function"?m():Cp(a[c],null)}}}}function u3(...a){return Y.useCallback(r3(...a),a)}class c3 extends Y.Component{getSnapshotBeforeUpdate(s){const o=this.props.childRef.current;if(Wl(o)&&s.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const l=o.offsetParent,c=Wl(l)&&l.offsetWidth||0,m=Wl(l)&&l.offsetHeight||0,f=getComputedStyle(o),p=this.props.sizeRef.current;p.height=parseFloat(f.height),p.width=parseFloat(f.width),p.top=o.offsetTop,p.left=o.offsetLeft,p.right=c-p.width-p.left,p.bottom=m-p.height-p.top,p.direction=f.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function d3({children:a,isPresent:s,anchorX:o,anchorY:l,root:c,pop:m}){var S;const f=Y.useId(),p=Y.useRef(null),y=Y.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:g}=Y.useContext(hd),b=((S=a.props)==null?void 0:S.ref)??(a==null?void 0:a.ref),v=u3(p,b);return Y.useInsertionEffect(()=>{const{width:j,height:A,top:O,left:z,right:V,bottom:G,direction:K}=y.current;if(s||m===!1||!p.current||!j||!A)return;const X=K==="rtl",W=o==="left"?X?`right: ${V}`:`left: ${z}`:X?`left: ${z}`:`right: ${V}`,le=l==="bottom"?`bottom: ${G}`:`top: ${O}`;p.current.dataset.motionPopId=f;const F=document.createElement("style");g&&(F.nonce=g);const J=c??document.head;return J.appendChild(F),F.sheet&&F.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${j}px !important;
            height: ${A}px !important;
            ${W}px !important;
            ${le}px !important;
          }
        `),()=>{var U;(U=p.current)==null||U.removeAttribute("data-motion-pop-id"),J.contains(F)&&J.removeChild(F)}},[s]),d.jsx(c3,{isPresent:s,childRef:p,sizeRef:y,pop:m,children:m===!1?a:Y.cloneElement(a,{ref:v})})}const f3=({children:a,initial:s,isPresent:o,onExitComplete:l,custom:c,presenceAffectsLayout:m,mode:f,anchorX:p,anchorY:y,root:g})=>{const b=Yc(h3),v=Y.useId(),S=Y.useRef(o),j=Y.useRef(l);Kc(()=>{S.current=o,j.current=l});let A=!0,O=Y.useMemo(()=>(A=!1,{id:v,initial:s,isPresent:o,custom:c,onExitComplete:z=>{b.set(z,!0);for(const V of b.values())if(!V)return;l&&l()},register:z=>(b.set(z,!1),()=>{var V;b.delete(z),!S.current&&!b.size&&((V=j.current)==null||V.call(j))})}),[o,b,l]);return m&&A&&(O={...O}),Y.useMemo(()=>{b.forEach((z,V)=>b.set(V,!1))},[o]),Y.useEffect(()=>{!o&&!b.size&&l&&l()},[o]),a=d.jsx(d3,{pop:f==="popLayout",isPresent:o,anchorX:p,anchorY:y,root:g,children:a}),d.jsx(bo.Provider,{value:O,children:a})};function h3(){return new Map}function Ey(a=!0){const s=Y.useContext(bo);if(s===null)return[!0,null];const{isPresent:o,onExitComplete:l,register:c}=s,m=Y.useId();Y.useEffect(()=>{if(a)return c(m)},[a]);const f=Y.useCallback(()=>a&&l&&l(m),[m,l,a]);return!o&&l?[!1,f]:[!0]}const Fl=a=>a.key||"";function Op(a){const s=[];return Y.Children.forEach(a,o=>{Y.isValidElement(o)&&s.push(o)}),s}const m3=({children:a,custom:s,initial:o=!0,onExitComplete:l,presenceAffectsLayout:c=!0,mode:m="sync",propagate:f=!1,anchorX:p="left",anchorY:y="top",root:g})=>{const[b,v]=Ey(f),S=Y.useMemo(()=>Op(a),[a]),j=f&&!b?[]:S.map(Fl),A=Y.useRef(!0),O=Y.useRef(S),z=Yc(()=>new Map),V=Y.useRef(new Set),[G,K]=Y.useState(S),[X,W]=Y.useState(S);Kc(()=>{A.current=!1,O.current=S;for(let J=0;J<X.length;J++){const U=Fl(X[J]);j.includes(U)?(z.delete(U),V.current.delete(U)):z.get(U)!==!0&&z.set(U,!1)}},[X,j.length,j.join("-")]);const le=[];if(S!==G){let J=[...S];for(let U=0;U<X.length;U++){const Q=X[U],I=Fl(Q);j.includes(I)||(J.splice(U,0,Q),le.push(Q))}return m==="wait"&&le.length&&(J=le),W(Op(J)),K(S),null}const{forceRender:F}=Y.useContext(qc);return d.jsx(d.Fragment,{children:X.map(J=>{const U=Fl(J),Q=f&&!b?!1:S===X||j.includes(U),I=()=>{if(V.current.has(U))return;if(z.has(U))V.current.add(U),z.set(U,!0);else return;let se=!0;z.forEach(Me=>{Me||(se=!1)}),se&&(F==null||F(),W(O.current),f&&(v==null||v()),l&&l())};return d.jsx(f3,{isPresent:Q,initial:!A.current||o?void 0:!1,custom:s,presenceAffectsLayout:c,mode:m,root:g,onExitComplete:Q?void 0:I,anchorX:p,anchorY:y,children:J},U)})})},jy=Y.createContext({strict:!1}),Dp={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Rp=!1;function p3(){if(Rp)return;const a={};for(const s in Dp)a[s]={isEnabled:o=>Dp[s].some(l=>!!o[l])};ny(a),Rp=!0}function Ny(){return p3(),Pb()}function g3(a){const s=Ny();for(const o in a)s[o]={...s[o],...a[o]};ny(s)}const y3=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function yo(a){return a.startsWith("while")||a.startsWith("drag")&&a!=="draggable"||a.startsWith("layout")||a.startsWith("onTap")||a.startsWith("onPan")||a.startsWith("onLayout")||y3.has(a)}let My=a=>!yo(a);function x3(a){typeof a=="function"&&(My=s=>s.startsWith("on")?!yo(s):a(s))}try{x3(require("@emotion/is-prop-valid").default)}catch{}function v3(a,s,o){const l={};for(const c in a)c==="values"&&typeof a.values=="object"||st(a[c])||(My(c)||o===!0&&yo(c)||!s&&!yo(c)||a.draggable&&c.startsWith("onDrag"))&&(l[c]=a[c]);return l}const wo=Y.createContext({});function b3(a,s){if(Ao(a)){const{initial:o,animate:l}=a;return{initial:o===!1||ks(o)?o:void 0,animate:ks(l)?l:void 0}}return a.inherit!==!1?s:{}}function S3(a){const{initial:s,animate:o}=b3(a,Y.useContext(wo));return Y.useMemo(()=>({initial:s,animate:o}),[zp(s),zp(o)])}function zp(a){return Array.isArray(a)?a.join(" "):a}const md=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Cy(a,s,o){for(const l in s)!st(s[l])&&!uy(l,o)&&(a[l]=s[l])}function k3({transformTemplate:a},s){return Y.useMemo(()=>{const o=md();return dd(o,s,a),Object.assign({},o.vars,o.style)},[s])}function A3(a,s){const o=a.style||{},l={};return Cy(l,o,a),Object.assign(l,k3(a,s)),l}function w3(a,s){const o={},l=A3(a,s);return a.drag&&a.dragListener!==!1&&(o.draggable=!1,l.userSelect=l.WebkitUserSelect=l.WebkitTouchCallout="none",l.touchAction=a.drag===!0?"none":`pan-${a.drag==="x"?"y":"x"}`),a.tabIndex===void 0&&(a.onTap||a.onTapStart||a.whileTap)&&(o.tabIndex=0),o.style=l,o}const Oy=()=>({...md(),attrs:{}});function T3(a,s,o,l){const c=Y.useMemo(()=>{const m=Oy();return cy(m,s,fy(l),a.transformTemplate,a.style),{...m.attrs,style:{...m.style}}},[s]);if(a.style){const m={};Cy(m,a.style,a),c.style={...m,...c.style}}return c}const E3=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function pd(a){return typeof a!="string"||a.includes("-")?!1:!!(E3.indexOf(a)>-1||/[A-Z]/u.test(a))}function j3(a,s,o,{latestValues:l},c,m=!1,f){const y=(f??pd(a)?T3:w3)(s,l,c,a),g=v3(s,typeof a=="string",m),b=a!==Y.Fragment?{...g,...y,ref:o}:{},{children:v}=s,S=Y.useMemo(()=>st(v)?v.get():v,[v]);return Y.createElement(a,{...b,children:S})}function N3({scrapeMotionValuesFromProps:a,createRenderState:s},o,l,c){return{latestValues:M3(o,l,c,a),renderState:s()}}function M3(a,s,o,l){const c={},m=l(a,{});for(const S in m)c[S]=io(m[S]);let{initial:f,animate:p}=a;const y=Ao(a),g=ey(a);s&&g&&!y&&a.inherit!==!1&&(f===void 0&&(f=s.initial),p===void 0&&(p=s.animate));let b=o?o.initial===!1:!1;b=b||f===!1;const v=b?p:f;if(v&&typeof v!="boolean"&&!ko(v)){const S=Array.isArray(v)?v:[v];for(let j=0;j<S.length;j++){const A=id(a,S[j]);if(A){const{transitionEnd:O,transition:z,...V}=A;for(const G in V){let K=V[G];if(Array.isArray(K)){const X=b?K.length-1:0;K=K[X]}K!==null&&(c[G]=K)}for(const G in O)c[G]=O[G]}}}return c}const Dy=a=>(s,o)=>{const l=Y.useContext(wo),c=Y.useContext(bo),m=()=>N3(a,s,l,c);return o?m():Yc(m)},C3=Dy({scrapeMotionValuesFromProps:fd,createRenderState:md}),O3=Dy({scrapeMotionValuesFromProps:hy,createRenderState:Oy}),D3=Symbol.for("motionComponentSymbol");function R3(a,s,o){const l=Y.useRef(o);Y.useInsertionEffect(()=>{l.current=o});const c=Y.useRef(null);return Y.useCallback(m=>{var p;m&&((p=a.onMount)==null||p.call(a,m)),s&&(m?s.mount(m):s.unmount());const f=l.current;if(typeof f=="function")if(m){const y=f(m);typeof y=="function"&&(c.current=y)}else c.current?(c.current(),c.current=null):f(m);else f&&(f.current=m)},[s])}const Ry=Y.createContext({});function ri(a){return a&&typeof a=="object"&&Object.prototype.hasOwnProperty.call(a,"current")}function z3(a,s,o,l,c,m){var K,X;const{visualElement:f}=Y.useContext(wo),p=Y.useContext(jy),y=Y.useContext(bo),g=Y.useContext(hd),b=g.reducedMotion,v=g.skipAnimations,S=Y.useRef(null),j=Y.useRef(!1);l=l||p.renderer,!S.current&&l&&(S.current=l(a,{visualState:s,parent:f,props:o,presenceContext:y,blockInitialAnimation:y?y.initial===!1:!1,reducedMotionConfig:b,skipAnimations:v,isSVG:m}),j.current&&S.current&&(S.current.manuallyAnimateOnMount=!0));const A=S.current,O=Y.useContext(Ry);A&&!A.projection&&c&&(A.type==="html"||A.type==="svg")&&B3(S.current,o,c,O);const z=Y.useRef(!1);Y.useInsertionEffect(()=>{A&&z.current&&A.update(o,y)});const V=o[Yg],G=Y.useRef(!!V&&typeof window<"u"&&!((K=window.MotionHandoffIsComplete)!=null&&K.call(window,V))&&((X=window.MotionHasOptimisedAnimation)==null?void 0:X.call(window,V)));return Kc(()=>{j.current=!0,A&&(z.current=!0,window.MotionIsMounted=!0,A.updateFeatures(),A.scheduleRenderMicrotask(),G.current&&A.animationState&&A.animationState.animateChanges())}),Y.useEffect(()=>{A&&(!G.current&&A.animationState&&A.animationState.animateChanges(),G.current&&(queueMicrotask(()=>{var W;(W=window.MotionHandoffMarkAsComplete)==null||W.call(window,V)}),G.current=!1),A.enteringChildren=void 0)}),A}function B3(a,s,o,l){const{layoutId:c,layout:m,drag:f,dragConstraints:p,layoutScroll:y,layoutRoot:g,layoutAnchor:b,layoutCrossfade:v}=s;a.projection=new o(a.latestValues,s["data-framer-portal-id"]?void 0:zy(a.parent)),a.projection.setOptions({layoutId:c,layout:m,alwaysMeasureLayout:!!f||p&&ri(p),visualElement:a,animationType:typeof m=="string"?m:"both",initialPromotionConfig:l,crossfade:v,layoutScroll:y,layoutRoot:g,layoutAnchor:b})}function zy(a){if(a)return a.options.allowProjection!==!1?a.projection:zy(a.parent)}function lc(a,{forwardMotionProps:s=!1,type:o}={},l,c){l&&g3(l);const m=o?o==="svg":pd(a),f=m?O3:C3;function p(g,b){let v;const S={...Y.useContext(hd),...g,layoutId:U3(g)},{isStatic:j}=S,A=S3(g),O=f(g,j);if(!j&&typeof window<"u"){_3();const z=L3(S);v=z.MeasureLayout,A.visualElement=z3(a,O,S,c,z.ProjectionNode,m)}return d.jsxs(wo.Provider,{value:A,children:[v&&A.visualElement?d.jsx(v,{visualElement:A.visualElement,...S}):null,j3(a,g,R3(O,A.visualElement,b),O,j,s,m)]})}p.displayName=`motion.${typeof a=="string"?a:`create(${a.displayName??a.name??""})`}`;const y=Y.forwardRef(p);return y[D3]=a,y}function U3({layoutId:a}){const s=Y.useContext(qc).id;return s&&a!==void 0?s+"-"+a:a}function _3(a,s){Y.useContext(jy).strict}function L3(a){const s=Ny(),{drag:o,layout:l}=s;if(!o&&!l)return{};const c={...o,...l};return{MeasureLayout:o!=null&&o.isEnabled(a)||l!=null&&l.isEnabled(a)?c.MeasureLayout:void 0,ProjectionNode:c.ProjectionNode}}function V3(a,s){if(typeof Proxy>"u")return lc;const o=new Map,l=(m,f)=>lc(m,f,a,s),c=(m,f)=>l(m,f);return new Proxy(c,{get:(m,f)=>f==="create"?l:(o.has(f)||o.set(f,lc(f,void 0,a,s)),o.get(f))})}const H3=(a,s)=>s.isSVG??pd(a)?new pS(s):new uS(s,{allowProjection:a!==Y.Fragment});class q3 extends $n{constructor(s){super(s),s.animationState||(s.animationState=bS(s))}updateAnimationControlsSubscription(){const{animate:s}=this.node.getProps();ko(s)&&(this.unmountControls=s.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:s}=this.node.getProps(),{animate:o}=this.node.prevProps||{};s!==o&&this.updateAnimationControlsSubscription()}unmount(){var s;this.node.animationState.reset(),(s=this.unmountControls)==null||s.call(this)}}let Y3=0;class K3 extends $n{constructor(){super(...arguments),this.id=Y3++,this.isExitComplete=!1}update(){var m;if(!this.node.presenceContext)return;const{isPresent:s,onExitComplete:o}=this.node.presenceContext,{isPresent:l}=this.node.prevPresenceContext||{};if(!this.node.animationState||s===l)return;if(s&&l===!1){if(this.isExitComplete){const{initial:f,custom:p}=this.node.getProps();if(typeof f=="string"||typeof f=="object"&&f!==null&&!Array.isArray(f)){const y=Aa(this.node,f,p);if(y){const{transition:g,transitionEnd:b,...v}=y;for(const S in v)(m=this.node.getValue(S))==null||m.jump(v[S])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const c=this.node.animationState.setActive("exit",!s);o&&!s&&c.then(()=>{this.isExitComplete=!0,o(this.id)})}mount(){const{register:s,onExitComplete:o}=this.node.presenceContext||{};o&&o(this.id),s&&(this.unmount=s(this.id))}unmount(){}}const G3={animation:{Feature:q3},exit:{Feature:K3}};function js(a){return{point:{x:a.pageX,y:a.pageY}}}const X3=a=>s=>od(s)&&a(s,js(s));function vs(a,s,o,l){return As(a,s,X3(o),l)}const By=({current:a})=>a?a.ownerDocument.defaultView:null,Bp=(a,s)=>Math.abs(a-s);function Q3(a,s){const o=Bp(a.x,s.x),l=Bp(a.y,s.y);return Math.sqrt(o**2+l**2)}const Up=new Set(["auto","scroll"]);class Uy{constructor(s,o,{transformPagePoint:l,contextWindow:c=window,dragSnapToOrigin:m=!1,distanceThreshold:f=3,element:p}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=A=>{this.handleScroll(A.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Jl(this.lastRawMoveEventInfo,this.transformPagePoint));const A=oc(this.lastMoveEventInfo,this.history),O=this.startEvent!==null,z=Q3(A.offset,{x:0,y:0})>=this.distanceThreshold;if(!O&&!z)return;const{point:V}=A,{timestamp:G}=it;this.history.push({...V,timestamp:G});const{onStart:K,onMove:X}=this.handlers;O||(K&&K(this.lastMoveEvent,A),this.startEvent=this.lastMoveEvent),X&&X(this.lastMoveEvent,A)},this.handlePointerMove=(A,O)=>{this.lastMoveEvent=A,this.lastRawMoveEventInfo=O,this.lastMoveEventInfo=Jl(O,this.transformPagePoint),De.update(this.updatePoint,!0)},this.handlePointerUp=(A,O)=>{this.end();const{onEnd:z,onSessionEnd:V,resumeAnimation:G}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&G&&G(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const K=oc(A.type==="pointercancel"?this.lastMoveEventInfo:Jl(O,this.transformPagePoint),this.history);this.startEvent&&z&&z(A,K),V&&V(A,K)},!od(s))return;this.dragSnapToOrigin=m,this.handlers=o,this.transformPagePoint=l,this.distanceThreshold=f,this.contextWindow=c||window;const y=js(s),g=Jl(y,this.transformPagePoint),{point:b}=g,{timestamp:v}=it;this.history=[{...b,timestamp:v}];const{onSessionStart:S}=o;S&&S(s,oc(g,this.history));const j={passive:!0,capture:!0};this.removeListeners=ws(vs(this.contextWindow,"pointermove",this.handlePointerMove,j),vs(this.contextWindow,"pointerup",this.handlePointerUp,j),vs(this.contextWindow,"pointercancel",this.handlePointerUp,j)),p&&this.startScrollTracking(p)}startScrollTracking(s){let o=s.parentElement;for(;o;){const l=getComputedStyle(o);(Up.has(l.overflowX)||Up.has(l.overflowY))&&this.scrollPositions.set(o,{x:o.scrollLeft,y:o.scrollTop}),o=o.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(s){const o=this.scrollPositions.get(s);if(!o)return;const l=s===window,c=l?{x:window.scrollX,y:window.scrollY}:{x:s.scrollLeft,y:s.scrollTop},m={x:c.x-o.x,y:c.y-o.y};m.x===0&&m.y===0||(l?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=m.x,this.lastMoveEventInfo.point.y+=m.y):this.history.length>0&&(this.history[0].x-=m.x,this.history[0].y-=m.y),this.scrollPositions.set(s,c),De.update(this.updatePoint,!0))}updateHandlers(s){this.handlers=s}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Jn(this.updatePoint)}}function Jl(a,s){return s?{point:s(a.point)}:a}function _p(a,s){return{x:a.x-s.x,y:a.y-s.y}}function oc({point:a},s){return{point:a,delta:_p(a,_y(s)),offset:_p(a,Z3(s)),velocity:F3(s,.1)}}function Z3(a){return a[0]}function _y(a){return a[a.length-1]}function F3(a,s){if(a.length<2)return{x:0,y:0};let o=a.length-1,l=null;const c=_y(a);for(;o>=0&&(l=a[o],!(c.timestamp-l.timestamp>Nt(s)));)o--;if(!l)return{x:0,y:0};l===a[0]&&a.length>2&&c.timestamp-l.timestamp>Nt(s)*2&&(l=a[1]);const m=Vt(c.timestamp-l.timestamp);if(m===0)return{x:0,y:0};const f={x:(c.x-l.x)/m,y:(c.y-l.y)/m};return f.x===1/0&&(f.x=0),f.y===1/0&&(f.y=0),f}function J3(a,{min:s,max:o},l){return s!==void 0&&a<s?a=l?Oe(s,a,l.min):Math.max(a,s):o!==void 0&&a>o&&(a=l?Oe(o,a,l.max):Math.min(a,o)),a}function Lp(a,s,o){return{min:s!==void 0?a.min+s:void 0,max:o!==void 0?a.max+o-(a.max-a.min):void 0}}function $3(a,{top:s,left:o,bottom:l,right:c}){return{x:Lp(a.x,o,c),y:Lp(a.y,s,l)}}function Vp(a,s){let o=s.min-a.min,l=s.max-a.max;return s.max-s.min<a.max-a.min&&([o,l]=[l,o]),{min:o,max:l}}function I3(a,s){return{x:Vp(a.x,s.x),y:Vp(a.y,s.y)}}function P3(a,s){let o=.5;const l=ct(a),c=ct(s);return c>l?o=bs(s.min,s.max-l,a.min):l>c&&(o=bs(a.min,a.max-c,s.min)),en(0,1,o)}function W3(a,s){const o={};return s.min!==void 0&&(o.min=s.min-a.min),s.max!==void 0&&(o.max=s.max-a.min),o}const Uc=.35;function e5(a=Uc){return a===!1?a=0:a===!0&&(a=Uc),{x:Hp(a,"left","right"),y:Hp(a,"top","bottom")}}function Hp(a,s,o){return{min:qp(a,s),max:qp(a,o)}}function qp(a,s){return typeof a=="number"?a:a[s]||0}const t5=new WeakMap;class n5{constructor(s){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=$e(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=s}start(s,{snapToCursor:o=!1,distanceThreshold:l}={}){const{presenceContext:c}=this.visualElement;if(c&&c.isPresent===!1)return;const m=v=>{o&&this.snapToCursor(js(v).point),this.stopAnimation()},f=(v,S)=>{const{drag:j,dragPropagation:A,onDragStart:O}=this.getProps();if(j&&!A&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Nb(j),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=S,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),It(V=>{let G=this.getAxisMotionValue(V).get()||0;if(Wt.test(G)){const{projection:K}=this.visualElement;if(K&&K.layout){const X=K.layout.layoutBox[V];X&&(G=ct(X)*(parseFloat(G)/100))}}this.originPoint[V]=G}),O&&De.update(()=>O(v,S),!1,!0),Ec(this.visualElement,"transform");const{animationState:z}=this.visualElement;z&&z.setActive("whileDrag",!0)},p=(v,S)=>{this.latestPointerEvent=v,this.latestPanInfo=S;const{dragPropagation:j,dragDirectionLock:A,onDirectionLock:O,onDrag:z}=this.getProps();if(!j&&!this.openDragLock)return;const{offset:V}=S;if(A&&this.currentDirection===null){this.currentDirection=i5(V),this.currentDirection!==null&&O&&O(this.currentDirection);return}this.updateAxis("x",S.point,V),this.updateAxis("y",S.point,V),this.visualElement.render(),z&&De.update(()=>z(v,S),!1,!0)},y=(v,S)=>{this.latestPointerEvent=v,this.latestPanInfo=S,this.stop(v,S),this.latestPointerEvent=null,this.latestPanInfo=null},g=()=>{const{dragSnapToOrigin:v}=this.getProps();(v||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:b}=this.getProps();this.panSession=new Uy(s,{onSessionStart:m,onStart:f,onMove:p,onSessionEnd:y,resumeAnimation:g},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:b,distanceThreshold:l,contextWindow:By(this.visualElement),element:this.visualElement.current})}stop(s,o){const l=s||this.latestPointerEvent,c=o||this.latestPanInfo,m=this.isDragging;if(this.cancel(),!m||!c||!l)return;const{velocity:f}=c;this.startAnimation(f);const{onDragEnd:p}=this.getProps();p&&De.postRender(()=>p(l,c))}cancel(){this.isDragging=!1;const{projection:s,animationState:o}=this.visualElement;s&&(s.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:l}=this.getProps();!l&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),o&&o.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(s,o,l){const{drag:c}=this.getProps();if(!l||!$l(s,c,this.currentDirection))return;const m=this.getAxisMotionValue(s);let f=this.originPoint[s]+l[s];this.constraints&&this.constraints[s]&&(f=J3(f,this.constraints[s],this.elastic[s])),m.set(f)}resolveConstraints(){var m;const{dragConstraints:s,dragElastic:o}=this.getProps(),l=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(m=this.visualElement.projection)==null?void 0:m.layout,c=this.constraints;s&&ri(s)?this.constraints||(this.constraints=this.resolveRefConstraints()):s&&l?this.constraints=$3(l.layoutBox,s):this.constraints=!1,this.elastic=e5(o),c!==this.constraints&&!ri(s)&&l&&this.constraints&&!this.hasMutatedConstraints&&It(f=>{this.constraints!==!1&&this.getAxisMotionValue(f)&&(this.constraints[f]=W3(l.layoutBox[f],this.constraints[f]))})}resolveRefConstraints(){const{dragConstraints:s,onMeasureDragConstraints:o}=this.getProps();if(!s||!ri(s))return!1;const l=s.current,{projection:c}=this.visualElement;if(!c||!c.layout)return!1;c.root&&(c.root.scroll=void 0,c.root.updateScroll());const m=aS(l,c.root,this.visualElement.getTransformPagePoint());let f=I3(c.layout.layoutBox,m);if(o){const p=o(eS(f));this.hasMutatedConstraints=!!p,p&&(f=iy(p))}return f}startAnimation(s){const{drag:o,dragMomentum:l,dragElastic:c,dragTransition:m,dragSnapToOrigin:f,onDragTransitionEnd:p}=this.getProps(),y=this.constraints||{},g=It(b=>{if(!$l(b,o,this.currentDirection))return;let v=y&&y[b]||{};(f===!0||f===b)&&(v={min:0,max:0});const S=c?200:1e6,j=c?40:1e7,A={type:"inertia",velocity:l?s[b]:0,bounceStiffness:S,bounceDamping:j,timeConstant:750,restDelta:1,restSpeed:10,...m,...v};return this.startAxisValueAnimation(b,A)});return Promise.all(g).then(p)}startAxisValueAnimation(s,o){const l=this.getAxisMotionValue(s);return Ec(this.visualElement,s),l.start(ad(s,l,0,o,this.visualElement,!1))}stopAnimation(){It(s=>this.getAxisMotionValue(s).stop())}getAxisMotionValue(s){const o=`_drag${s.toUpperCase()}`,c=this.visualElement.getProps()[o];return c||this.visualElement.getValue(s,this.visualElement.latestValues[s]??0)}snapToCursor(s){It(o=>{const{drag:l}=this.getProps();if(!$l(o,l,this.currentDirection))return;const{projection:c}=this.visualElement,m=this.getAxisMotionValue(o);if(c&&c.layout){const{min:f,max:p}=c.layout.layoutBox[o],y=m.get()||0;m.set(s[o]-Oe(f,p,.5)+y)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:s,dragConstraints:o}=this.getProps(),{projection:l}=this.visualElement;if(!ri(o)||!l||!this.constraints)return;this.stopAnimation();const c={x:0,y:0};It(f=>{const p=this.getAxisMotionValue(f);if(p&&this.constraints!==!1){const y=p.get();c[f]=P3({min:y,max:y},this.constraints[f])}});const{transformTemplate:m}=this.visualElement.getProps();this.visualElement.current.style.transform=m?m({},""):"none",l.root&&l.root.updateScroll(),l.updateLayout(),this.constraints=!1,this.resolveConstraints(),It(f=>{if(!$l(f,s,null))return;const p=this.getAxisMotionValue(f),{min:y,max:g}=this.constraints[f];p.set(Oe(y,g,c[f]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;t5.set(this.visualElement,this);const s=this.visualElement.current,o=vs(s,"pointerdown",g=>{const{drag:b,dragListener:v=!0}=this.getProps(),S=g.target,j=S!==s&&zb(S);b&&v&&!j&&this.start(g)});let l;const c=()=>{const{dragConstraints:g}=this.getProps();ri(g)&&g.current&&(this.constraints=this.resolveRefConstraints(),l||(l=a5(s,g.current,()=>this.scalePositionWithinConstraints())))},{projection:m}=this.visualElement,f=m.addEventListener("measure",c);m&&!m.layout&&(m.root&&m.root.updateScroll(),m.updateLayout()),De.read(c);const p=As(window,"resize",()=>this.scalePositionWithinConstraints()),y=m.addEventListener("didUpdate",(({delta:g,hasLayoutChanged:b})=>{this.isDragging&&b&&(It(v=>{const S=this.getAxisMotionValue(v);S&&(this.originPoint[v]+=g[v].translate,S.set(S.get()+g[v].translate))}),this.visualElement.render())}));return()=>{p(),o(),f(),y&&y(),l&&l()}}getProps(){const s=this.visualElement.getProps(),{drag:o=!1,dragDirectionLock:l=!1,dragPropagation:c=!1,dragConstraints:m=!1,dragElastic:f=Uc,dragMomentum:p=!0}=s;return{...s,drag:o,dragDirectionLock:l,dragPropagation:c,dragConstraints:m,dragElastic:f,dragMomentum:p}}}function Yp(a){let s=!0;return()=>{if(s){s=!1;return}a()}}function a5(a,s,o){const l=J0(a,Yp(o)),c=J0(s,Yp(o));return()=>{l(),c()}}function $l(a,s,o){return(s===!0||s===a)&&(o===null||o===a)}function i5(a,s=10){let o=null;return Math.abs(a.y)>s?o="y":Math.abs(a.x)>s&&(o="x"),o}class s5 extends $n{constructor(s){super(s),this.removeGroupControls=Ht,this.removeListeners=Ht,this.controls=new n5(s)}mount(){const{dragControls:s}=this.node.getProps();s&&(this.removeGroupControls=s.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Ht}update(){const{dragControls:s}=this.node.getProps(),{dragControls:o}=this.node.prevProps||{};s!==o&&(this.removeGroupControls(),s&&(this.removeGroupControls=s.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const rc=a=>(s,o)=>{a&&De.update(()=>a(s,o),!1,!0)};class l5 extends $n{constructor(){super(...arguments),this.removePointerDownListener=Ht}onPointerDown(s){this.session=new Uy(s,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:By(this.node)})}createPanHandlers(){const{onPanSessionStart:s,onPanStart:o,onPan:l,onPanEnd:c}=this.node.getProps();return{onSessionStart:rc(s),onStart:rc(o),onMove:rc(l),onEnd:(m,f)=>{delete this.session,c&&De.postRender(()=>c(m,f))}}}mount(){this.removePointerDownListener=vs(this.node.current,"pointerdown",s=>this.onPointerDown(s))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let uc=!1;class o5 extends Y.Component{componentDidMount(){const{visualElement:s,layoutGroup:o,switchLayoutGroup:l,layoutId:c}=this.props,{projection:m}=s;m&&(o.group&&o.group.add(m),l&&l.register&&c&&l.register(m),uc&&m.root.didUpdate(),m.addEventListener("animationComplete",()=>{this.safeToRemove()}),m.setOptions({...m.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),so.hasEverUpdated=!0}getSnapshotBeforeUpdate(s){const{layoutDependency:o,visualElement:l,drag:c,isPresent:m}=this.props,{projection:f}=l;return f&&(f.isPresent=m,s.layoutDependency!==o&&f.setOptions({...f.options,layoutDependency:o}),uc=!0,c||s.layoutDependency!==o||o===void 0||s.isPresent!==m?f.willUpdate():this.safeToRemove(),s.isPresent!==m&&(m?f.promote():f.relegate()||De.postRender(()=>{const p=f.getStack();(!p||!p.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:s,layoutAnchor:o}=this.props,{projection:l}=s;l&&(l.options.layoutAnchor=o,l.root.didUpdate(),ld.postRender(()=>{!l.currentAnimation&&l.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:s,layoutGroup:o,switchLayoutGroup:l}=this.props,{projection:c}=s;uc=!0,c&&(c.scheduleCheckAfterUnmount(),o&&o.group&&o.group.remove(c),l&&l.deregister&&l.deregister(c))}safeToRemove(){const{safeToRemove:s}=this.props;s&&s()}render(){return null}}function Ly(a){const[s,o]=Ey(),l=Y.useContext(qc);return d.jsx(o5,{...a,layoutGroup:l,switchLayoutGroup:Y.useContext(Ry),isPresent:s,safeToRemove:o})}const r5={pan:{Feature:l5},drag:{Feature:s5,ProjectionNode:Ty,MeasureLayout:Ly}};function Kp(a,s,o){const{props:l}=a;a.animationState&&l.whileHover&&a.animationState.setActive("whileHover",o==="Start");const c="onHover"+o,m=l[c];m&&De.postRender(()=>m(s,js(s)))}class u5 extends $n{mount(){const{current:s}=this.node;s&&(this.unmount=Cb(s,(o,l)=>(Kp(this.node,l,"Start"),c=>Kp(this.node,c,"End"))))}unmount(){}}class c5 extends $n{constructor(){super(...arguments),this.isActive=!1}onFocus(){let s=!1;try{s=this.node.current.matches(":focus-visible")}catch{s=!0}!s||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=ws(As(this.node.current,"focus",()=>this.onFocus()),As(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Gp(a,s,o){const{props:l}=a;if(a.current instanceof HTMLButtonElement&&a.current.disabled)return;a.animationState&&l.whileTap&&a.animationState.setActive("whileTap",o==="Start");const c="onTap"+(o==="End"?"":o),m=l[c];m&&De.postRender(()=>m(s,js(s)))}class d5 extends $n{mount(){const{current:s}=this.node;if(!s)return;const{globalTapTarget:o,propagate:l}=this.node.props;this.unmount=Ub(s,(c,m)=>(Gp(this.node,m,"Start"),(f,{success:p})=>Gp(this.node,f,p?"End":"Cancel")),{useGlobalTarget:o,stopPropagation:(l==null?void 0:l.tap)===!1})}unmount(){}}const _c=new WeakMap,cc=new WeakMap,f5=a=>{const s=_c.get(a.target);s&&s(a)},h5=a=>{a.forEach(f5)};function m5({root:a,...s}){const o=a||document;cc.has(o)||cc.set(o,{});const l=cc.get(o),c=JSON.stringify(s);return l[c]||(l[c]=new IntersectionObserver(h5,{root:a,...s})),l[c]}function p5(a,s,o){const l=m5(s);return _c.set(a,o),l.observe(a),()=>{_c.delete(a),l.unobserve(a)}}const g5={some:0,all:1};class y5 extends $n{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var y;(y=this.stopObserver)==null||y.call(this);const{viewport:s={}}=this.node.getProps(),{root:o,margin:l,amount:c="some",once:m}=s,f={root:o?o.current:void 0,rootMargin:l,threshold:typeof c=="number"?c:g5[c]},p=g=>{const{isIntersecting:b}=g;if(this.isInView===b||(this.isInView=b,m&&!b&&this.hasEnteredView))return;b&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",b);const{onViewportEnter:v,onViewportLeave:S}=this.node.getProps(),j=b?v:S;j&&j(g)};this.stopObserver=p5(this.node.current,f,p)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:s,prevProps:o}=this.node;["amount","margin","root"].some(x5(s,o))&&this.startObserver()}unmount(){var s;(s=this.stopObserver)==null||s.call(this),this.hasEnteredView=!1,this.isInView=!1}}function x5({viewport:a={}},{viewport:s={}}={}){return o=>a[o]!==s[o]}const v5={inView:{Feature:y5},tap:{Feature:d5},focus:{Feature:c5},hover:{Feature:u5}},b5={layout:{ProjectionNode:Ty,MeasureLayout:Ly}},S5={...G3,...v5,...r5,...b5},k5=V3(S5,H3),xa=k5,Il=[{dayNum:1,date:"2026/07/04",weekday:"六",title:"大雨版：抵達熊本、ASO MILK FACTORY、MERUKORO、入住、湧水隧道七夕燈、山麓キッチン",subTitle:"第一天下大雨不排戶外景點：機場取車後去 ASO MILK FACTORY，買 MERUKORO 麵包，先 check-in，再到高森湧水トンネル公園看七夕裝飾，晚餐山麓キッチン",hotel:"南阿蘇 CAN LI ASSO 自炊包棟別墅",hotelUrl:"https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",hotelImageUrl:"https://owners-inn.com/wp/wp-content/uploads/2025/08/20250730_106-1-scaled.jpg",hotelImageSourceUrl:"https://owners-inn.com/?p=18895",hotelImageSourceName:"Owners-Inn 官方住宿頁",mainTheme:"熊本機場 ｜ ASO MILK FACTORY ｜ MERUKORO ｜ CAN LI ASSO ｜ 高森湧水トンネル七夕 ｜ 山麓キッチン",note:"住：南阿蘇 CAN LI ASSO。第一天確定大雨，正式改成室內與半室內動線：熊本機場取車後先去 ASO MILK FACTORY 午餐與甜點，再到 MERUKORO PAN-KOUBOU 買隔天早餐麵包，先回 CAN LI ASSO check-in 放行李。傍晚在閉園前到高森湧水トンネル公園看納涼七夕まつり裝飾，晚餐改山麓キッチン。",advisory:`🌧️ Day 1 大雨版：不去白川水源、不去草千里，不讓鞋襪濕掉拖累全日。白川水源第一天不適合，因為大雨加上 18:00-19:00 才可能抵達，步道濕滑、光線變差，長輩、小孩與嬰兒車都很麻煩；改放 Day 3 午餐後短停。高森湧水トンネル公園 2026/07/03–07/07 有納涼七夕まつり，官方公告 9:00–18:00、閉園前 30 分鐘前入園；若抵達時已超過 18:00 或接近閉園，就直接取消不要去了。隧道內可看大型七夕裝飾、寫短冊、看湧水與水玉噴泉。外面キッチンカー或抓魚活動視雨勢，不當硬排。
🌋 火山：砂千里ヶ浜因緊急工事 2026/06/15–07/31 立入禁止；阿蘇火山 Lv.2 相關管制維持，Day 1 不上山。`,meals:{breakfast:"桃園機場簡單早餐或星宇航空機上早餐",lunch:"ASO MILK FACTORY 周邊午餐候選：IMAKIN いまきん食堂、あか牛丼いわさき、あか牛丼専門店 ごとう屋阿蘇店、Lion Curry、道の駅 阿蘇。現場依雨勢、排隊、停車與孩子狀況決定。",dinner:"山麓キッチン優先（⚠️ 夜間預約制、不定休：先打 0967-62-2212 預約並確認當天有開）；若沒訂到或雨勢太大，依動線改 Frein 超市、丸福 高森店或南阿蘇迷你超市買熟食回 CAN LI ASSO"},weatherForecast:"7/4 以大雨情境處理：熊本機場約 24°C~27°C，阿蘇 / 南阿蘇約 21°C~23°C，有雨、雷雨、濃霧與視線不佳可能。正式行程避開白川水源、草千里與砂千里。高森湧水トンネル公園在隧道內，雨天可玩性比戶外景點穩；請準備雨傘、替換襪、薄外套、嬰兒車雨罩與可快速擦乾的鞋。",rainBackup:"本日已是大雨正式行程。若 ASO MILK FACTORY 停太久，就縮短 MERUKORO 採買；高森湧水トンネル公園只到 18:00，若抵達晚於 17:30、已超過 18:00 或雨勢太強，直接取消隧道，改回 CAN LI ASSO 休息後去山麓キッチン。若熊本縣或阿蘇周邊出現線狀降水帯、土砂災害警戒或道路通行止資訊，不進山路、不去水邊，直接入住與就近晚餐。若山麓キッチン排隊或不適合長輩小孩，依距離與營業改 Frein 超市、丸福 高森店或南阿蘇迷你超市買熟食回別墅。",gasStationTip:"熊本機場取車時 Toyota 租車已提供滿油狀態；第一天改走 ASO MILK FACTORY、MERUKORO、高森湧水トンネル公園與山麓キッチン，通常不需加油。若遇緊急狀況，南阿蘇沿線有【立野SS／丸野石油】（南阿蘇村立野 182-2，7:30–19:00）與【阿蘇登山口SS／熊本石油】（南阿蘇村下野 147，8:00–19:00）——山區站早關且多為有人服務，過 19:00 就沒得加。",supplyStops:`🛣️ 道路休息站：南阿蘇區內【道の駅 あそ望の郷くぎの】（久木野，物產館 9:00–17:00、第 2 個週三公休）視動線順路短停，買在地蔬果、熟食與伴手禮（雨天視野受限就純補給）。
🛒 超市：晚餐採買以高森生活圈為主——【Frein 高森店】（營業至 22:00，本日採買主力）、【丸福蔬果攤】買水果、【南阿蘇迷你超市】（至 20:00）當備援；買完直接回 CAN LI ASSO。`,items:[{time:"07:30 - 10:45",place:"熊本機場下飛機（星宇 JX846 抵達）",move:"桃園一航廈至熊本機場",plan:"依航班資訊：07:30 星宇桃機一航廈，10:45 熊本機場。請提早填妥 Visit Japan Web 方便流暢通關。",memo:"航班代號: EFGJC9。享用精緻機上早餐、預備好入境查驗與兒童護照。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E7%86%8A%E6%9C%AC%E7%A9%BA%E6%B8%AF%20Kumamoto%20Airport",category:"flight"},{time:"10:45 - 12:45",place:"熊本機場 & TOYOTA 租車 (Toyota Rent-A-Car)",move:"入境、免費接駁、拿車",plan:"領行李、取 TOYOTA Rent a Car W3 等級車、裝行李、確認幼童安全座椅、ETC 卡與導航設定及右駕防呆說明。大雨版第一站直接去 ASO MILK FACTORY，用餐與甜點都在室內處理。",memo:"停車/導航：Toyota 熊本機場店。行李只放 1 台嬰兒車、3 個 29 寸大行李箱與 1 個大型手提旅行包；不要帶登機箱或其他行李箱，避免後車廂放不下。",mapUrl:"https://www.google.com/maps/search/?api=1&query=Toyota%20Rent%20a%20Car%20Kumamoto%20Airport",category:"car"},{time:"12:45 - 13:35",place:"熊本機場 → ASO MILK FACTORY",move:"自駕約 40-55 分鐘，雨天慢開",plan:"取車後直接前往 ASO MILK FACTORY。第一天剛右駕上路，不上山、不走戶外景點，先找好停車、上廁所、吃午餐。",memo:"若取車延誤，這段仍保留；ASO MILK FACTORY 比戶外景點更適合長輩、小孩和嬰兒車在雨天安定下來。",mapUrl:"https://www.google.com/maps/search/?api=1&query=ASO%20MILK%20FACTORY%20%E7%86%8A%E6%9C%AC%E7%9C%8C%E9%98%BF%E8%98%87%E5%B8%82%E5%B0%8F%E9%87%8C781",category:"car"},{time:"13:35 - 14:35",place:"ASO MILK FACTORY 區域午餐、牛奶甜點、室內休息",move:"園區內用餐與採買",plan:"先抵達 ASO MILK FACTORY 區域，把車停好、上廁所、讓長輩小孩休息。午餐可在 ASO MILK FACTORY 吃，也可視排隊與雨勢改去旁邊幾個赤牛丼候選。",memo:"比較原則：最穩是 ASO MILK FACTORY / 道の駅 阿蘇；最名店是 IMAKIN いまきん食堂但排隊風險高；想吃赤牛丼又不想賭名店，優先看 いわさき 或 ごとう屋；小孩想吃口味熟悉可看 Lion Curry。",mapUrl:"https://www.google.com/maps/search/?api=1&query=ASO%20MILK%20FACTORY%20%E7%86%8A%E6%9C%AC%E7%9C%8C%E9%98%BF%E8%98%87%E5%B8%82%E5%B0%8F%E9%87%8C781",category:"food"},{time:"13:35 - 14:35 候選",place:"午餐候選地圖點｜IMAKIN いまきん食堂 牛排丼 / あか牛丼",move:"ASO MILK FACTORY 周邊候選，實際是否前往看排隊",plan:"阿蘇內牧名店，代表菜是あか牛丼 / 牛排丼。若想吃最有名的一家，且 Google Maps / 現場排隊可接受，就選這裡。",memo:"優點：名氣最高、經典阿蘇赤牛丼。缺點：排隊與售完風險最高，雨天帶長輩小孩不一定舒服。建議只在等待時間合理時去。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E3%81%84%E3%81%BE%E3%81%8D%E3%82%93%E9%A3%9F%E5%A0%82%20%E9%98%BF%E8%98%87%20%E3%81%82%E3%81%8B%E7%89%9B%E4%B8%BC",category:"food"},{time:"13:35 - 14:35 候選",place:"午餐候選地圖點｜あか牛丼いわさき",move:"ASO MILK FACTORY / 阿蘇周邊候選",plan:"國道 57 號線沿線的赤牛丼候選。想吃赤牛丼但不想完全押 IMAKIN，可把這家列為實用候選。",memo:"優點：停車與動線通常比名店好掌握，赤牛丼主題明確。缺點：仍需看當日營業、定休與售完狀況。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%8B%E7%89%9B%E4%B8%BC%E3%81%84%E3%82%8F%E3%81%95%E3%81%8D%20%E9%98%BF%E8%98%87",category:"food"},{time:"13:35 - 14:35 候選",place:"午餐候選地圖點｜あか牛丼専門店 ごとう屋 阿蘇店",move:"阿蘇神社 / 宮地方向候選",plan:"赤牛丼專門店，適合想吃赤牛丼、だご汁、高菜飯等阿蘇味比較完整的組合。",memo:"優點：赤牛丼專門、地方味完整。缺點：位置可能比 ASO MILK FACTORY 更往阿蘇神社 / 宮地方向，要看當天路線與雨勢。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%8B%E7%89%9B%E4%B8%BC%E5%B0%82%E9%96%80%E5%BA%97%20%E3%81%94%E3%81%A8%E3%81%86%E5%B1%8B%20%E9%98%BF%E8%98%87%E5%BA%97",category:"food"},{time:"13:35 - 14:35 候選",place:"午餐候選地圖點｜Lion Curry",move:"阿蘇周邊咖哩候選",plan:"如果赤牛丼排隊太長、孩子想吃比較熟悉的咖哩口味，可把 Lion Curry 當作保守備案。",memo:"優點：咖哩對小孩與長輩通常比較直覺，雨天用餐壓力較低。缺點：不是赤牛丼主線，想吃阿蘇名物時優先度較低。",mapUrl:"https://www.google.com/maps/search/?api=1&query=Lion%20Curry%20%E9%98%BF%E8%98%87",category:"food"},{time:"13:35 - 14:35 候選",place:"午餐候選地圖點｜道の駅 阿蘇",move:"阿蘇駅旁補給候選",plan:"最穩的雨天補給站：熟食、便當、伴手禮、廁所、停車一次處理。赤牛便當或阿蘇高菜類熟食可當午餐備案。",memo:"優點：雨天最省腦、廁所與停車穩、可順便買晚餐或隔天早餐。缺點：不是坐下來吃名店赤牛丼的體驗。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E9%81%93%E3%81%AE%E9%A7%85%20%E9%98%BF%E8%98%87",category:"shop"},{time:"14:35 - 15:10",place:"ASO MILK FACTORY → MERUKORO PAN-KOUBOU",move:"自駕約 25-35 分鐘",plan:"吃完午餐與甜點後，轉往 MERUKORO 買隔天早餐麵包與車上點心。這段仍以雨天慢開、安全為先。",memo:"若 ASO MILK FACTORY 停太久，MERUKORO 只買重點品項，不在店內逗留。",category:"car"},{time:"15:10 - 15:35",place:"MERUKORO PAN-KOUBOU 買麵包",move:"車停店前、進店採買",plan:"採買現烘麵包、熱美式、車上點心與隔天早餐。今天雨大，不排店外散步，買完就去住宿。",memo:"停車：MERUKORO 店旁/店前專用停車場。高人氣優先點餐指引｜不限飲食：1. 可頌或奶油丹麥；2. 鮮乳夾心包；3. 無花果核桃歐包。無肉塊：原味、果乾、堅果或起司麵包；避開整片火腿、培根、明太子等明顯肉魚餡。",mapUrl:"https://www.google.com/maps/search/?api=1&query=MERUKORO%20PAN-KOUBOU%20%E5%8D%97%E9%98%BF%E8%98%87",category:"food"},{time:"15:35 - 16:05",place:"MERUKORO PAN-KOUBOU → CAN LI ASSO",move:"自駕約 25-35 分鐘",plan:"買完麵包後先回住宿 check-in。雨天先把行李、長輩、小孩安頓好，比繼續硬跑點更重要。",memo:"若雨勢突然變強，後面的高森湧水トンネル公園可取消，直接在別墅休息到晚餐。",category:"car"},{time:"16:05 - 16:45",place:"入住 CAN LI ASSO、放行李、換乾襪",move:"辦理入住與短休息",plan:"先把行李搬進別墅，讓長輩、小孩上廁所、喝水、換乾襪或外套。晚上的隧道和晚餐都從住宿出發，比拖著行李移動舒服很多。",memo:"停車：住宿停車位，請依訂房指示停放。若大家已累，高森湧水トンネル公園取消，直接休息到晚餐。",mapUrl:"https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",category:"hotel"},{time:"16:45 - 17:00",place:"CAN LI ASSO → 高森湧水トンネル公園",move:"自駕約 10-15 分鐘",plan:"傍晚趁閉園前前往高森湧水トンネル公園。官方七夕祭期間 9:00-18:00，最晚建議 17:30 前入園。",memo:"如果出發時雨勢很強或已晚於 17:20，就直接取消，不要踩閉園線。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E6%A3%AE%E6%B9%A7%E6%B0%B4%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB%E5%85%AC%E5%9C%92",category:"rest"},{time:"17:00 - 17:45",place:"高森湧水トンネル公園 納涼七夕まつり",move:"隧道內步行、看七夕裝飾與湧水",plan:"雨天可以玩：在隧道內看大型七夕裝飾、拍燈飾、寫短冊、看湧水水路與水玉噴泉。隧道內比戶外穩，適合長輩慢走與小孩放電。",memo:"2026/07/03-07/07 納涼七夕まつり，約 30 基大型七夕裝飾。入園費與營業以官方現場為準；雨天外場キッチンカー或抓魚活動不硬排。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E6%A3%AE%E6%B9%A7%E6%B0%B4%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB%E5%85%AC%E5%9C%92",category:"nature"},{time:"18:00 - 19:30",place:"山麓キッチン 晚餐",move:"高森周邊晚餐外食",plan:"第一天晚餐改山麓キッチン。吃完直接回 CAN LI ASSO 洗澡、烘乾鞋襪、整理隔天雨天市區行程。",memo:"晚餐比較：山麓キッチン是正式晚餐，最像真的外食；Frein 超市最穩、熟食與日用品完整；丸福 高森店適合買在地熟食或臨時補菜；南阿蘇迷你超市最靠近住宿方向、適合只想快買快回。高人氣優先點餐指引｜不限飲食：1. 阿蘇赤牛燒肉拼盤；2. 牛舌；3. 牛五花。無肉塊：白飯、沙拉與烤野菜；若排隊或雨太大，改超市熟食回別墅。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E5%B1%B1%E9%BA%93%E3%82%AD%E3%83%83%E3%83%81%E3%83%B3%20%E9%AB%98%E6%A3%AE",category:"food"},{time:"18:00 - 19:30 備案",place:"晚餐備案地圖點｜Frein 高森店",move:"高森周邊超市熟食採買",plan:"如果山麓キッチン排隊、雨勢太大或小孩已累，改到 Frein 高森店買便當、熟食、飲料、早餐補給與日用品。",memo:"優點：品項最完整、雨天最穩、可一次買晚餐與隔天早餐。缺點：不是餐廳體驗，熱門熟食太晚可能售完。",mapUrl:"https://www.google.com/maps/search/?api=1&query=Frein%20%E9%AB%98%E6%A3%AE%E5%BA%97",category:"shop"},{time:"18:00 - 19:30 備案",place:"晚餐備案地圖點｜丸福 高森店",move:"高森周邊熟食 / 在地補給候選",plan:"如果想買比較在地感的熟食、配菜或簡單晚餐，把丸福 高森店列為第二備案；實際營業與品項以 Google Maps 現場資訊為準。",memo:"優點：比一般超市更像地方小店，適合補熟食或配菜。缺點：品項與營業狀況不如大型超市穩，要用當天 Google Maps 再確認。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E4%B8%B8%E7%A6%8F%20%E9%AB%98%E6%A3%AE%E5%BA%97",category:"shop"},{time:"18:00 - 19:30 備案",place:"晚餐備案地圖點｜南阿蘇迷你超市",move:"住宿方向快速補給",plan:"如果大家已經累了，只想快點回 CAN LI ASSO，就改南阿蘇迷你超市買簡單熟食、零食、飲料與早餐補給。",memo:"優點：回住宿方向最省力，適合雨很大或小孩想睡時。缺點：選擇可能比 Frein 少，適合快買快回，不適合作為主要逛超市點。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E5%8D%97%E9%98%BF%E8%98%87%20%E3%83%9F%E3%83%8B%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC",category:"shop"}]},{dayNum:2,date:"2026/07/05",weekday:"日",title:"雨天市區日：SAKURA MACHI、上下通商店街、熊本市區室內採買",subTitle:"第二天改接原本 Day 4 市區雨天行程：從 CAN LI ASSO 往熊本市區，逛櫻町、上下通拱廊，傍晚回南阿蘇",hotel:"南阿蘇 CAN LI ASSO 自炊包棟別墅",hotelUrl:"https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",hotelImageUrl:"https://owners-inn.com/wp/wp-content/uploads/2025/08/20250730_106-1-scaled.jpg",hotelImageSourceUrl:"https://owners-inn.com/?p=18895",hotelImageSourceName:"Owners-Inn 官方住宿頁",mainTheme:"SAKURA MACHI ｜ 上通下通拱廊 ｜ 市區室內雨備 ｜ 回南阿蘇",note:"住：CAN LI ASSO。第二天因雨把原本阿蘇山上行程挪到 Day 4，今天改去熊本市區。主軸是 SAKURA MACHI 與上通下通拱廊商店街，全程雨天友善；車程較長，晚上不要太晚回南阿蘇。",advisory:`🌧️ Day 2 雨天版：不走阿蘇山上、不走戶外展望、不走白川水源。從 CAN LI ASSO 往熊本市區來回，停車後以 SAKURA MACHI、上下通拱廊、百貨與藥妝採買為主。若雨勢大或孩子累，提早回 CAN LI ASSO。
🚗 車程提醒：南阿蘇到熊本市區來回時間長，建議午餐、採買、廁所都集中處理，不在市區硬塞太多景點。`,meals:{breakfast:"於別墅享用：前一日在 MERUKORO、Frein 超市或高森周邊採購的麵包、牛奶、水果與簡單早餐",lunch:"SAKURA MACHI 或上通下通周邊：商場餐廳、咖啡、甜點，雨天不必找戶外餐廳",dinner:"回 CAN LI ASSO 前在市區或高森 / 南阿蘇補買熟食，回別墅簡單吃"},weatherForecast:"7/5 熊本市區約 25°C~30°C，南阿蘇約 22°C~24°C，雨勢仍明顯，阿蘇側可能有較強雨。市區主點都是商場與拱廊，SAKURA MACHI、上通、下通、百貨與藥妝店能讓長輩、小孩、嬰兒車避雨；真正辛苦的是南阿蘇往返市區車程，請預留回程體力與雨天塞車緩衝。",rainBackup:"本日已是雨天備案。若南阿蘇往市區路況差、雨勢強到不想長距離開車，或雨雲雷達 / キキクル 顯示山路、河川、土砂風險升高，直接取消市區長距離移動，改在南阿蘇 / 高森周邊補給、ASO MILK FACTORY 或高森湧水トンネル公園二刷；若已到市區但雨勢變大，就只保留 SAKURA MACHI 與下通拱廊，不再移動到其他點。",gasStationTip:"今天南阿蘇往返熊本市區車程較長，但一般仍不需加油。若油量低於半桶，往返國道 57 沿線有 24 小時 self 站順路補：【コスモ セルフ＆カーケアステーションあそ大津】（大津町大津 1212-9）或【ENEOS セルフ菊陽SS】（菊陽町津久礼 2150-1）；回高森側備援【高森SS／高森石油】（平日 7:00–20:00，山區最晚關的一家）。",supplyStops:"🛒 超市：市區段最方便是 SAKURA MACHI B1【Foodway サクラマチ店】（約 9:30–21:30）與下通【Foodway COCOSA店】（10:00–23:00，市中心最晚打烊的正規超市）；回南阿蘇後晚間補給靠【Frein 高森店】（至 22:00）與【南阿蘇迷你超市】（至 20:00）。市區完整採買評比見「旅遊指南 → 購物攻略」。",items:[{time:"09:30 - 11:00",place:"CAN LI ASSO → 熊本市區 / SAKURA MACHI",move:"自駕約 80-100 分鐘，雨天預留緩衝",plan:"早餐後從南阿蘇出發往熊本市區。今天不走阿蘇山上，不碰戶外展望，直接把車停進 SAKURA MACHI 或附近停車場。",memo:"雨天車程要保守抓時間。長輩、小孩上車前先上廁所，車上準備水、紙巾、暈車藥與小點心。",mapUrl:"https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",category:"car"},{time:"11:00 - 13:30",place:"SAKURA MACHI 櫻町熊本 / 午餐 / 室內休息",move:"停車後室內移動",plan:"先在 SAKURA MACHI 內用餐、上廁所、休息。雨天可逛商場、屋內店鋪、買飲料甜點；若雨勢變小再短看屋頂庭園。",memo:"停車：SAKURA MACHI 商城大型停車場。推嬰兒車或輪椅可走電梯。這站是今天最穩的避雨主點。",mapUrl:"https://www.google.com/maps/search/?api=1&query=SAKURA%20MACHI%20Kumamoto",category:"shop"},{time:"13:30 - 16:00",place:"上通・下通拱廊商店街",move:"從 SAKURA MACHI 步行或短程移動",plan:"逛上通、下通拱廊：藥妝、百元店、雜貨、甜點、咖啡都放這段。雨天不用撐傘走太遠，分組逛最舒服。",memo:"截圖店家分工：MUJI/NITORI 看生活用品，Seria/Can Do/DAISO/Standard Products/3COINS 看百元與雜貨，Sports Alpen 看運動用品，Don Quijote 放最後採買零食與藥妝。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E9%80%9A%E3%82%A2%E3%83%BC%E3%82%B1%E3%83%BC%E3%83%89%20%E7%86%8A%E6%9C%AC",category:"shop"},{time:"16:00 - 16:30",place:"市區甜點 / 飲料 / 熟食補給",move:"上下通或 SAKURA MACHI 內處理",plan:"回南阿蘇前先補飲料、熟食、甜點與車上點心。若有人累了，這段直接在商場坐著休息。",memo:"不要把購物拖到太晚，回南阿蘇還有一段車程。冷藏品買少一點，避免車上放太久。",category:"car"},{time:"16:30 - 18:00",place:"熊本市區 → CAN LI ASSO",move:"自駕約 80-100 分鐘，雨天預留緩衝",plan:"傍晚前離開市區，回南阿蘇別墅休息。晚餐用市區或高森補買的熟食、麵包、甜點處理。",memo:"不要晚於 17:00 太多才離開市區。明天是高千穗長車程，今晚以早回房、洗澡、整理行李為優先。",mapUrl:"https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",category:"hotel"}]},{dayNum:3,date:"2026/07/06",weekday:"一",title:"高千穗小火車、峽谷散步、白川水源、進熊本",subTitle:"小火車優先、高千穗峽散步、高森午餐建議、白川水源、傍晚進熊本",hotel:"REF Kumamoto by VESSEL HOTELS (熊本新市街)",hotelUrl:"https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",hotelImageUrl:"https://www.vessel-hotel.jp/ref/kumamoto/_assets/img/stay/slide_moderate_01.jpg",hotelImageSourceUrl:"https://www.vessel-hotel.jp/ref/kumamoto/stay/",hotelImageSourceName:"Vessel Hotels 官方客室頁",mainTheme:"高千穗小火車 ｜ 峽谷步道 ｜ 高森午餐 ｜ 白川水源 ｜ 熊本市區",note:"住：REF Kumamoto by VESSEL HOTELS。高千穗小火車優先，峽谷只散步拍照；中午約 12:00 自高千穗啟程，順路到高森或南阿蘇午餐，餐後接白川水源再進熊本市區。",meals:{breakfast:"在別墅內享用愜意晨食：簡單烘烤熱吐司、煎雞蛋與香濃咖啡/熱牛奶（準備行李退房）",lunch:"高森町 やま康赤牛丼；若想更清爽，改南阿蘇 久木野庵手工蕎麥麵，餐後接白川水源",dinner:"熊本新市街美食街自選：熊本香濃濃拉麵、精緻壽司、高階馬肉刺身或拱廊居酒屋大餐"},weatherForecast:"7/6 高千穗約 23°C~29°C，南阿蘇約 21°C~26°C，熊本市區約 25°C~30°C；上午可走，午後有雷雨風險。高千穗小火車與峽谷放在早上是正確的；中午後不要在峽谷久留。白川水源只在小雨、無雷、鞋襪還乾、長輩小孩體力都可以時短停；若午後雷雨或步道濕滑，直接進熊本 REF。",rainBackup:"高千穗小火車若班次客滿，改拍高千穗駅與前往峽谷短散步；峽谷遇大雨、雷聲或氣溫悶熱時不走濕滑步道，縮短拍照後提早往高森或南阿蘇午餐。白川水源只作天候良好短停，若雨勢變大、開始打雷、孩子想睡、長輩鞋襪已濕或車程已延誤，直接前往 REF。",gasStationTip:"⛽ 今天是全程主要加油日：高千穗來回＋進熊本市區為長途自駕，傍晚回程走國道 57 順路加滿一次。三個順路 24 小時 self 站任選：【コスモ セルフ＆カーケアステーションあそ大津】（大津町大津 1212-9，出阿蘇後第一家大站）→【ENEOS セルフ菊陽SS】（菊陽町津久礼 2150-1，油價偏便宜）→ 都錯過就到市區【ENEOS Dr.Drive 新町SS】（熊本市中央区新町 3-3-9，離 REF 約 1.5 km）。レギュラー（紅色油槍）＋満タン，領収書留著備查。",supplyStops:`🛣️ 道路休息站：高千穗市區國道 218 上有【道の駅 高千穂】（約 9:30–17:00），門口有巨大神樂面雕像，峽谷散步後可短停上廁所、買在地蔬菜與栗子甜點；回程接白川水源前後，【道の駅 あそ望の郷くぎの】（久木野，物產館 9:00–17:00）就在附近，是這趟最後一次買南阿蘇蔬果伴手禮的機會；若走俵山隧道下山進熊本，出隧道後可停【俵山交流館 萌の里】（9:30–18:00）。
🛒 超市：傍晚進熊本市區後改用 REF 周邊步行採買——SAKURA MACHI 地下的【Foodway サクラマチ店】（約 9:30–21:30）過馬路就到，晚上補水、水果與隔天早餐最方便；熊本市區四大採買點評比請見「旅遊指南 → 購物攻略」。`,items:[{time:"08:00 - 09:30",place:"CAN LI ASSO 出發",move:"至高千穗約 80-100 分",plan:"南阿蘇住宿出發，先直達高千穗駅買小火車票。途中僅做必要洗手間短停，避免錯過 09:40 或 10:20 班次。",memo:"高千穗小火車官方常見班次有 09:40、10:20、11:00、11:40、12:20 等，實際以官網與現場為準。",mapUrl:"https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",category:"car"},{time:"09:30 - 09:40",place:"高千穂駅買小火車票",move:"抵達車站、確認班次",plan:"抵達高千穗駅後先買小火車票，優先看 09:40 班次；若已滿或時間太趕，改搭 10:20。",memo:"停車：高千穂駅免費停車場。六大一小先處理票券與廁所，再決定班次。購票規則：不接受預約、不能線上買，只能當天到窗口購票（約 09:25 開始受理），可指定當天下午班次——先買票再去峽谷玩最保險。票價（2026/4 起）：大人 ¥2,300、中小學生 ¥1,500、學齡前 ¥800。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E5%8D%83%E7%A9%82%E9%A7%85",category:"shop"},{time:"09:40 或 10:20",place:"高千穗あまてらす鐵道小火車",move:"依現場買到班次搭乘",plan:"搭高千穗小火車，從鐵橋俯瞰峽谷與山景。若 09:40 來不及，就改搭 10:20；若小火車取消，直接改高千穗峽散步。",memo:"此段以現場班次為準，不做過度緊繃安排。車廂無頂棚，7 月務必帽子＋防曬＋水；雨天強風停駛，強風時可能只開到天岩戶駅折返（不過鐵橋）。購票後不可改班次、不可退票。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E5%8D%83%E7%A9%82%E9%A7%85",category:"car"},{time:"10:30 - 12:00",place:"高千穗峽散步、看真名井瀑布、拍照",move:"高千穗駅至峽谷約 10 分鐘",plan:"走峽谷步道，看真名井瀑布、拍照。停留到中午前後，12:00 左右自高千穗啟程往高森或南阿蘇午餐。",memo:"停車：高千穗峽專用付費停車場。步道濕滑時以安全為先，縮短停留；目標是不要晚於 12:00 太多離開高千穗。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E5%8D%83%E7%A9%82%E5%B3%A1%20%E7%9C%9F%E5%90%8D%E4%BA%95%E3%81%AE%E6%BB%9D",category:"nature"},{time:"12:00 - 12:55",place:"高千穗 → 高森町 やま康",move:"自駕約 30-40 分鐘，往高森町方向",plan:"中午 12 點左右自高千穗啟程，順路到高森町的 やま康 吃赤牛丼；若想吃清爽蕎麥麵，改直奔南阿蘇 久木野庵。",memo:"肉食與名物體驗：高千穗到 やま康 約 30 分鐘，飽餐後約 10-20 分鐘可接白川水源。清爽在地風味：久木野庵主打阿蘇純淨水源做出的手工蕎麥麵，動線也順。",category:"car"},{time:"12:55 - 13:55",place:"高森町 やま康 赤牛丼午餐（備案：久木野庵手工蕎麥麵）",move:"抵達後用餐與休息",plan:"第一順位用餐：やま康赤牛丼，適合想吃阿蘇名物。若想清爽或排隊太長，改南阿蘇久木野庵吃手工蕎麥麵，接白川水源更順。",memo:"高人氣優先點餐指引｜不限飲食：1. 赤牛丼，原因是阿蘇高森代表名物；2. 赤牛定食，原因是多人分食彈性較好；3. 蕎麥麵，原因是久木野庵清爽、接白川水源順路。無肉塊：久木野庵蕎麥麵、白飯、漬物或豆腐類；若高湯含魚介可依個人接受度。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E3%82%84%E3%81%BE%E5%BA%B7%20%E9%AB%98%E6%A3%AE%E7%94%BA",category:"food"},{time:"13:55 - 14:25",place:"午餐點 → 白川水源",move:"自駕約 10-25 分鐘，依午餐店而定",plan:"午餐後接白川水源散步，下午再進熊本市區。",memo:"若在 やま康 用餐，餐後約 10-20 分鐘可到白川水源；若在久木野庵，用餐點與白川水源距離更近。",category:"car"},{time:"14:25 - 15:05",place:"白川水源",move:"停車後步道緩步慢行",plan:"在名水百選的水源周圍散步、汲取甘甜泉水、合影。這站從第一天移到第三天，行程較不壓縮。",memo:"停車：白川水源專用免費/收費停車場。若高千穗或午餐延誤，這站縮短為 20 分鐘短停；若午後雷雨、地面濕滑、孩子想睡或長輩鞋襪已濕，直接取消進熊本。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E7%99%BD%E5%B7%9D%E6%B0%B4%E6%BA%90",category:"nature"},{time:"15:05 - 16:45",place:"REF Kumamoto by VESSEL HOTELS",move:"白川水源至熊本市區約 80-100 分鐘",plan:"傍晚抵達位於熊本市中心新市街商圈的 REF Kumamoto 飯店安頓。晚餐於旁邊拱廊商店街簡單處理。",memo:"停車：飯店合作或自設大停車場。若晚餐在熊本新市街美食街自選，高人氣優先點餐指引｜不限飲食：1. 熊本拉麵，原因是黑蒜油豚骨最具熊本代表性；2. 壽司或海鮮丼，原因是商店街常見人氣選擇，食量彈性高；3. 居酒屋烤飯糰與炸物，原因是多人同行最容易補點分食。無肉塊：玉子、納豆、黃瓜卷、稻荷壽司、烤飯糰、炒飯或冷豆腐；炒飯若有肉末挑開即可，醬汁與高湯可接受魚介或肉湯。",mapUrl:"https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",category:"hotel"}]},{dayNum:4,date:"2026/07/07",weekday:"二",title:"阿蘇草千里、大觀峰、瀬の本、黑川短停",subTitle:"把原本第二天阿蘇山上行程移到第四天：從熊本市區出發，主點改草千里與阿蘇火山博物館，不上火山口",hotel:"REF Kumamoto by VESSEL HOTELS (新市街)",hotelUrl:"https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",hotelImageUrl:"https://www.vessel-hotel.jp/ref/kumamoto/_assets/img/stay/slide_moderate_01.jpg",hotelImageSourceUrl:"https://www.vessel-hotel.jp/ref/kumamoto/stay/",hotelImageSourceName:"Vessel Hotels 官方客室頁",mainTheme:"REF Kumamoto ｜ 草千里 Green Park ｜ 阿蘇火山博物館 ｜ 大觀峰 ｜ 瀬の本 ｜ 黑川短停",note:"住：REF Kumamoto。7/7 早餐同時記得選回程班機 JX847 機位；這天改接原本第二天阿蘇草千里方向，主點放在草千里 Green Park 與阿蘇火山博物館。中岳火口與砂千里因管制不安排；",advisory:"🌋 Day 4 阿蘇版：火山口管制時不要等待或硬上，直接用草千里、阿蘇火山博物館、瀬の本レストハウス與黑川短停組成一日。若草千里濃霧或大雨，縮短戶外停留，改室內午餐、博物館、休息站與提早回熊本市區。",meals:{breakfast:"REF 熊本新市街飯店豐富日式自助朝食（提供多達數十種熊本在地特色餐點與現烤麵包）；早餐同時選 7/9 回程星宇 JX847 機位，優先讓六大一小座位集中，訂位代號 EFGJC9",lunch:"草千里 Green Park / 阿蘇火山博物館周邊午餐；若山上濃霧或大雨，改瀬の本レストハウス休息與補給",dinner:"回熊本市區後自選：天ぷら たかお、下通商店街定食、拉麵或熟食；資さんどん列為宵夜備案"},weatherForecast:"7/7 熊本市區約 24°C~33°C，阿蘇山區約 24°C~31°C，午後仍可能有局部雷雨，草千里與大觀峰的景觀高度依賴天候。今天以「能看景就看景、看不到就室內休息與補給」處理；長輩、小孩與嬰兒車不走砂千里，也不為火山口管制等待。上山前先看雨雲雷達、火山管制與道路狀況。",rainBackup:"若草千里濃霧、大雨或雷雨，保留草千里 Green Park 室內午餐、阿蘇火山博物館與廁所休息；大觀峰取消或只停 10 分鐘。若山路狀況差，直接從草千里 / 瀬の本回熊本市區，不進黑川溫泉街。午後雷雨時不要讓長輩和小孩在展望台硬走。",gasStationTip:"今天從熊本市區往返阿蘇、瀬の本與黑川方向，車程較長。若早上油量低於半桶，出市區沿國道 57 順路補（皆 24 小時 self）：【ENEOS セルフ菊陽SS】（菊陽町津久礼 2150-1，油價偏便宜）或【コスモ セルフ＆カーケアステーションあそ大津】（大津町大津 1212-9）；返台日前仍需在熊本機場周邊滿油還車。",supplyStops:`🛣️ 道路休息站：【道の駅 阿蘇】就在 JR 阿蘇駅旁、國道 57 上（9:00–18:00），往大觀峰方向順路，ASO MILK 乳製品、阿蘇赤牛便當、阿蘇高菜都買得到，回程也可補晚餐熟食（傍晚常有折扣）；【瀬の本レストハウス】是大觀峰後的主要休息點；若往黑川，【道の駅 小国 ゆうステーション】（8:30 開門，鏡面玻璃建築好認）距黑川約 15 分鐘，可上廁所、買小国土產。
🛒 超市：往大觀峰途中可繞內牧溫泉區的【みやはら內牧店】（阿蘇市內牧，9:00–21:00），是阿蘇市區品項較完整的在地超市；道の駅熟食買不齊時回程順路補這裡。`,items:[{time:"08:45 - 10:25",place:"REF Kumamoto → 草千里 Green Park",move:"熊本市區至草千里約 90-110 分鐘，雨天預留緩衝",plan:"從 REF 出發往阿蘇草千里。出發前先查 aso-volcano.jp、道路狀況與天氣；火山口與砂千里不排入。",memo:"山路遇濃霧請慢開，車上先準備水、點心、暈車藥與薄外套。",mapUrl:"https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",category:"car"},{time:"10:25 - 12:05",place:"草千里 Green Park / 阿蘇火山博物館",move:"草千里停車場旁用餐、休息、室內備援",plan:"主點改草千里。天氣可看時短暫看草千里景色；大雨或濃霧時改以 Green Park 室內午餐、阿蘇火山博物館、上廁所與休息為主。",memo:"停車：草千里付費大停車場。火山口與砂千里不安排；不要為火山口管制等待。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E8%8D%89%E5%8D%83%E9%87%8C%20Green%20Park",category:"nature"},{time:"12:05 - 12:50",place:"草千里 → 大觀峰",move:"自駕約 35-45 分鐘",plan:"若天候允許，從草千里往大觀峰。山路遇濃霧就放慢或直接取消大觀峰，改瀬の本レストハウス。",memo:"大觀峰是看景點，霧大時價值會大幅下降，不需要硬上。",category:"car"},{time:"12:50 - 13:25",place:"大觀峰展望所",move:"停車後短步行",plan:"晴朗時看阿蘇外輪山與阿蘇五岳；濃霧時只停 10 分鐘上廁所、拍到此一遊，立刻轉室內休息點。",memo:"從停車點到展望碑有一段上坡，長輩慢走。雨大、雷聲、地面濕滑或孩子睡著時不要硬走到碑。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E8%A6%B3%E5%B3%B0%20%E5%B1%95%E6%9C%9B%E6%89%80",category:"nature"},{time:"13:40 - 14:20",place:"瀬の本レストハウス",move:"大觀峰後往黑川方向順路短停",plan:"大型高原休息站，上洗手間、買伴手禮、補飲料。天候差時這站比戶外景點穩。",memo:"若草千里或大觀峰已耗時，這站縮短為上廁所與買飲料。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E7%80%AC%E3%81%AE%E6%9C%AC%E3%83%AC%E3%82%B9%E3%83%88%E3%83%8F%E3%82%A6%E3%82%B9%20Senomoto%20Resthouse",category:"rest"},{time:"14:35 - 15:15",place:"黑川溫泉街短散策 / 風の舎 / 甜點外帶",move:"瀬の本レストハウス後車程約 10-15 分鐘",plan:"只短停不泡湯：走一小段溫泉街、買甜點或茶飲、拍照後上車。若雨大或大家累，直接取消黑川回熊本。",memo:"黑川停留要短，今天還要回熊本市區。高人氣優先：溫泉布丁、泡芙或蛋糕、咖啡或茶飲。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E9%BB%92%E5%B7%9D%E6%B8%A9%E6%B3%89%20%E9%A2%A8%E3%81%AE%E8%88%8E",category:"rest"},{time:"15:15 - 17:20",place:"返回 REF Kumamoto",move:"黑川 / 瀬の本至熊本市區約 100-120 分鐘",plan:"下午回熊本市區，避免山路天黑後才開。回飯店休息後，晚餐再看體力走新市街或下通。",memo:"如果天候差，黑川取消後提早回 REF。晚上可吃天ぷら たかお，或買熟食回房間簡單吃。",mapUrl:"https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",category:"hotel"}]},{dayNum:5,date:"2026/07/08",weekday:"三",title:"熊本城、城彩苑、上通下通",subTitle:"壯麗江戶復興古城、星級手信買齊與勝烈亭大豬排盛宴",hotel:"REF Kumamoto by VESSEL HOTELS (新市街)",hotelUrl:"https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",hotelImageUrl:"https://www.vessel-hotel.jp/ref/kumamoto/_assets/img/stay/slide_moderate_01.jpg",hotelImageSourceUrl:"https://www.vessel-hotel.jp/ref/kumamoto/stay/",hotelImageSourceName:"Vessel Hotels 官方客室頁",mainTheme:"巍峨名城 ｜ 旬彩之寶 ｜ 勝烈亭極樂豬排",note:"住：REF Kumamoto。最後完整一天集中熊本市區，少開車、多步行，便於長輩小孩體力調節。",meals:{breakfast:"REF 熊本 VESSEL 飯店特供：主廚現搓招牌熊本芥末蓮藕球、佐賀明太子飯糰、西式蓬鬆炒蛋配新鮮美式咖啡",lunch:"櫻之馬場 城彩苑散策美食：爆汁海膽可樂餅、熱呼呼熊本熊大判燒、黑毛和牛串燒與極香高千穗牛奶霜淇淋",dinner:"全日本炸豬排名店冠軍之首：勝烈亭新市街本店；飯後外帶一心堂老舖三種泡芙與 SWISS 蛋糕回 REF 飯店當甜點，資さんどん保留為晚間熱食備案"},weatherForecast:"7/8 熊本市區約 26°C~33°C，白天偏熱，午後可能有短暫雷陣雨。熊本城務必早上去，中午後轉城彩苑、上通下通、百貨與咖啡休息。兩位長輩與近兩歲小朋友每 60-90 分鐘要安排冷氣、喝水、廁所與坐下休息。",rainBackup:"熊本城天守閣內部有空調與無障礙動線，但城外石垣與廣場日曬強。若高溫或雷雨，縮短戶外拍照，直接進天守閣或城彩苑；櫻之馬場與上通下通拱廊可避雨避曬。下午不要讓長輩和小孩在戶外硬走，藥妝與伴手禮集中在拱廊與商場完成。",gasStationTip:"明天即將還車。Toyota 規定還車前在「最近的加油站」滿油即可（途中加油的レシート金額可扣抵），所以今晚在市區不用特地加油。可以今晚把 Toyota 還車單、ETC 卡袋與護照放到便利隨行包，以便明早無驚無險滿油還車。",supplyStops:"🛒 超市（最後採買日，步行動線上買齊）：零食、飲料與分裝伴手禮建議今天在超市一次買齊——逛上通下通時順路【Foodway COCOSA店】（COCOSA B1，10:00–23:00）與【みやはら下通店】（11:00–21:00）；回飯店前可再繞 SAKURA MACHI B1【Foodway サクラマチ店】（約 9:30–21:30）補機上點心與水；打包後發現漏買的，交給【ドン・キホーテ下通り店】（營業到凌晨 5 點）。注意：需冷藏品今晚不要再買，明早托運不方便。",items:[{time:"08:45 - 09:00",place:"REF Kumamoto 出發",move:"飯店出發前往熊本城",plan:"從 REF Kumamoto by VESSEL HOTELS 出發，若市區停車不便，可把車留飯店，改步行、電車或短程計程車。",memo:"這個點作為當日導航路線起點，後續熊本城市區點位多可步行串接。",mapUrl:"https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",category:"car"},{time:"09:00 - 11:30",place:"熊本城 (天守閣與雄偉石垣武者返)",move:"步行、搭路面電車或短程計程車 (約 10 分鐘)",plan:"日本三大名城之一，天守閣在地震後完美復興。特別備有最便利的手扶梯與全新無障礙空調，長輩即便退化也毫無門檻！登高俯瞰，平原江山一覽無遺，體驗極其深刻。",memo:"停車：熊本城 二の丸收費大停車場。亦可將車留飯店，搭路面電車或短程計程車前行。若長輩需要，景區入口可詢問輪椅；高溫時先進室內，不在石垣區久站。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E7%86%8A%E6%9C%AC%E5%9F%8E",category:"nature"},{time:"11:30 - 14:00",place:"櫻之馬場 城彩苑 ＆ 旬彩館特色伴手禮採購",move:"城天守閣出口向下即達",plan:"江戶古街再現。午餐在木造拱廊街品嚐：爆汁海膽可樂餅、熊本熊可頌大判燒、特香馬肉可樂餅、特厚阿蘇布丁。走進『旬彩館』，把最棒的手信如陣太鼓等一併買齊封底！",memo:"停車：櫻之馬場 城彩苑 大專用停車場。高人氣優先點餐指引｜不限飲食：1. 海膽可樂餅，原因是城彩苑代表性人氣小吃，外酥內餡香濃；2. 熊本熊大判燒，原因是造型有記憶點，小孩接受度高；3. 阿蘇布丁或牛奶霜淇淋，原因是阿蘇乳製品系熱門甜點，7 月中午清涼好分食。無肉塊：紅豆或卡士達大判燒、阿蘇布丁或霜淇淋；蛋奶可依個人接受度，重點避開明顯肉塊。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E6%A1%9C%E3%81%AE%E9%A6%AC%E5%A0%B4%20%E5%9F%8E%E5%BD%A9%E8%8B%91",category:"shop"},{time:"14:20 - 17:30",place:"上通與下通商店街無障礙雙拱廊 ＆ 一心堂老舖 / SWISS 外帶",move:"完全步行穿梭，悠然自得",plan:"兩旁皆為免稅大藥妝鋪，寬大不淋雨！逛街中途把一心堂老舖列為必去，外帶三種泡芙；也可順手到熊本老字號洋菓子 SWISS 外帶蛋糕，晚上帶回 REF 飯店分食。截圖上的上通／下通店家放在這段處理：MUJI、NITORI、Seria、Can Do、DAISO、Standard Products、3COINS、Sports Alpen、Don Quijote，依體力分組逛。",memo:"建議車子依舊安留 REF 免費停放。一心堂老舖優先買三種泡芙，列為本段必去甜點點位；SWISS 則作為蛋糕外帶補充。截圖店家取捨：MUJI/NITORI 看生活用品，Seria/Can Do/DAISO/Standard Products/3COINS 看百元與雜貨，Sports Alpen 看運動用品，Don Quijote 放最後採買零食與藥妝。SWISS 高人氣優先點餐指引｜不限飲食：1. 鮮奶油草莓蛋糕，原因是洋菓子店經典人氣款，長輩小孩都容易接受；2. 季節水果蛋糕，原因是清爽、拍照與分食都合適；3. 巧克力蛋糕，原因是外帶較耐放，也是不敗熱門口味。無肉塊：布丁、泡芙或小份杯裝甜點；蛋奶與吉利丁可依個人接受度，重點避開明顯肉塊。",mapUrl:"https://www.google.com/maps/search/?api=1&query=SWISS%20%E8%9B%8B%E7%B3%95%20%E7%86%8A%E6%9C%AC%20%E4%B8%8B%E9%80%9A",category:"shop"},{time:"18:00 - 19:40",place:"勝烈亭 新市街本店 - 炸豬排大名盛宴",move:"步行自下通返回新市街僅 5 分鐘",plan:"極上黑豬炸肉排，外層黃金酥脆、肉質多汁柔嫩爆汁，對老少皆是毫不費力的嚼勁！這是一定得吃過一輪的日本百名神店第一位！",memo:"建議車留飯店，直接步行前往。勝烈亭高人氣優先點餐指引｜不限飲食：1. 鹿兒島六白黑豚里脊豬排定食，原因是高階招牌方向，肉味濃、脂香明顯；2. 菲力豬排定食，原因是炸豬排店經典人氣部位，口感較嫩；3. 炸蝦或綜合炸物定食，原因是熱門替代選項，不想全吃豬排時可換口味。無肉塊：白飯、高麗菜、漬物與味噌湯；主菜豬排或炸蝦分給同行者，味噌湯可接受魚介高湯。",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E5%8B%9D%E7%83%88%E4%BA%AD%20%E6%96%B0%E5%B8%82%E8%A1%97%E6%9C%AC%E5%BA%97",category:"food"},{time:"20:00 之後",place:"REF 飯店大廳打包行李 ＆ 甜點 / 資さんどん宵夜備案",move:"步行走回",plan:"在房間打包行囊，把彩妝與手信妥善折箱、封底膠。把外帶的一心堂老舖三種泡芙與 SWISS 蛋糕當最後一晚甜點分食；若有人還想吃熱食，資さんどん作為宵夜備案。再次核查護照無缺，明天準時起飛！",memo:"確認每箱大型行裝不超限。泡芙與蛋糕若吃不完先放房內冰箱；資さんどん只作備案，不特地繞遠。確認加油、Toyota 還車單、ETC文件已備齊放在手提袋內。",category:"rest"}]},{dayNum:6,date:"2026/07/09",weekday:"四",title:"還車與返台",subTitle:"滿油快速還車、安檢歸航溫馨家門",hotel:"溫暖的家",mainTheme:"滿油加油 ｜ Toyota專車接駁 ｜ 圓滿返台",note:"回程依航班資訊：11:55 熊本機場，13:20 星宇桃機一航廈。返台日以加油、還車、登機為優先。",meals:{breakfast:"REF 飯店早朝朝食或熊本機場便利超商 7-11 麵包、夾心熱狗、熱拿鐵與 ASO 米其林鮮奶",lunch:"星宇 JX847 機上由星級主廚團隊特製的「手作日式牛壽喜燒飯」或「胡麻鮮嫩雞排飯」配經典冷泡茶",dinner:"返台後溫暖的家，吃最熟悉的台灣家鄉味或排骨飯，洗淨塵埃"},weatherForecast:"7/9 熊本市區與機場約 26°C~33°C，返台日重點是早出發、滿油還車、避開高溫拖行李。當天主要在飯店、車內、機場航站、飛機客艙與桃園機場等室內移動，請讓長輩和小朋友先進冷氣空間。",rainBackup:"返台日不加任何景點。若下雨，Toyota 免費接駁與機場動線多有遮蔽；若高溫，行李搬運要分工，長輩、小孩與證件手提包優先進航廈。所有時間都保留給加油、還車、登機與托運。",gasStationTip:"⚠️【最重要的一站：滿油還車加油站】市區→機場沿路兩個選擇（週四早上都有開）：(1)【ENEOS Dr.Drive セルフ益城熊本空港インターSS】（東区佐土原 2-9-18，24 小時，出市區往機場方向先到）；(2)【木下石油 セルフ空港店】（菊陽町辛川 496-3，6:00 開，離機場約 3 km，攻略定番「機場前最後一家」）。self 機操作：選クレジット插信用卡 → 油種選「レギュラー」（紅色油槍）→ 油量選「満タン」→ 摸靜電パッド → 加到跳停。機器吐出的レシート（有店名/日期/公升數/金額）就是滿油證明，務必收好交還車櫃檯核對！",supplyStops:"🛒 還車日不排採買：今天以準時還車、登機為最優先，不安排超市與道路休息站。早餐若不在飯店吃，熊本機場航廈內有便利商店與土產店可簡單補給；生鮮與需冷藏品前一晚就不要買，最後伴手禮在機場免稅店解決即可。",items:[{time:"07:45 - 08:25",place:"REF Kumamoto 飯店辦理 check-out ＆ 行李上車",move:"退房、行李堆入後備箱、準時出發",plan:"朝食簡單使用或機場用餐。確認證件、行動電源均未落入床底。設定機場 Toyota 為導航主站。",memo:"注意 08:00 可能恰逢熊本市區上班高峰期、可能會有微塞車，提早半小時上路更有保證！",mapUrl:"https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",category:"car"},{time:"08:25 - 09:35",place:"熊本市區 → 熊本機場周邊（預留油資加油）",move:"自駕約 45 - 60 分鐘車程",plan:"上高速口或走平面。在臨近還車點 3 公里內的加油站把車子加滿 Regular 常規無鉛（記住喊 Mantan，Regular滿油）。",memo:"⚠️日本加油一般需滿油還車，請向加油員工所索取實體滿油收據，還車時需仔細核對明細發票。",mapUrl:"https://www.google.com/maps/search/?api=1&query=ENEOS%20%E7%86%8A%E6%9C%AC%E7%A9%BA%E6%B8%AFSS",category:"car"},{time:"09:35 - 10:15",place:"TOYOTA 租車還車還所 ＆ 免費大接駁航廈",move:"Toyota還車、專車接駁至航廈大門 (約 5 分鐘)",plan:"在還車口把車移交。工作人員秒查車體外觀、油表收據、ETC扣款。全家拎大件行李上豐田免費大型中巴接駁，抵達航廈。",memo:"停車/導航：Toyota 熊本機場店，滿油後直接還車。拿好所有的手機和重要證件，再三過關！",mapUrl:"https://www.google.com/maps/search/?api=1&query=Toyota%20Rent%20a%20Car%20Kumamoto%20Airport",category:"car"},{time:"10:15 - 11:55",place:"熊本機場國際航廈登機 ＆ 星宇 JX847 起飛回台",move:"辦理登機、托運大件、查票安檢",plan:"辦理 JX847 入住。托運超大免稅藥妝箱、折疊嬰兒飛框。出境後，在熊本免稅機場店購買特產，起飛回台！",memo:"航班資訊: 星宇航空 JX847 (11:55 起飛 -> 13:20 抵達桃園 T1)。圓滿美滿、回憶一生的九州幸福之行！",mapUrl:"https://www.google.com/maps/search/?api=1&query=%E7%86%8A%E6%9C%AC%E7%A9%BA%E6%B8%AF%20Kumamoto%20Airport",category:"flight"}]}],hs={shopping:[{title:"【熊本最強兩大拱廊商圈】上通 ＆ 下通商店街",description:"這條長約 1 公里上無雨巨型遮雨棚商店街，好買、好逛且不怕日曬雨淋。這裡有各大藥妝松本清、Daikoku大國、杉藥局，以及大型百貨、百元店、各種熊本熊文創周邊。截圖標註的 MUJI、NITORI、Seria、Can Do、DAISO、Standard Products、3COINS、Sports Alpen、Don Quijote 都歸在這段熊本逛街行程。",tips:["大國藥妝 (Daikoku)：一般藥品通常這家最便宜，常有中文店員服務，滿額可直接免稅退稅加打折。","鶴屋百貨 (Tsuruya)：位於下通旁，這是有百年歷史的經典百貨，也是『熊本熊廣場 KUMAmon Square』的所在地，定時可以看熊本熊部長現場熱舞！","Sugi 杉藥局：美妝保養與面膜款式最齊全，走精質感陳設，逛起來較舒服。","截圖店家分工：MUJI/NITORI 生活用品，Seria/Can Do/DAISO/Standard Products/3COINS 雜貨，Sports Alpen 運動用品，Don Quijote 晚間採買。"]},{title:"【熊本站順路購物】AMU PLAZA 熊本周邊",description:"熊本站商圈安排在 7/7 午餐與 AMU PLAZA 熊本段，不和 7/8 上通下通硬擠在一起。截圖標註的 UNIQLO、GU、BEAMS、BicCamera 歸在這段處理。",tips:["UNIQLO / GU：需要補夏季衣物、童裝或行李箱內替換衣物時優先。","BicCamera：看小家電、藥妝、相機與充電配件，適合和 AMU PLAZA 同段分組逛。","BEAMS：日牌服飾選逛，不列為必買，避免拖長午餐後移動。"]},{title:"【文青伴手禮天堂】櫻之馬場 城彩苑",description:"位於熊本城山腳下的城彩苑，集結了熊本縣內 23 家最具代表性的老字號名店，一條街能吃遍全熊本特色點心，包裝精美，為饋贈親友的首選。",tips:["旬彩館：特產伴手禮總匯！必買『譽之陣太鼓』（紅豆年糕裹著Q彈麻糬）、『武者返』小酥餅、熊本限定版拉麵與熊本熊吊飾。","海膽可樂餅 (うにコロッケ)：皮酥內軟，爆漿的海膽香氣在舌尖散開，超級美味！","馬肉可樂餅：想嘗試日本馬肉（櫻肉）又心存疑慮的人，這是最容易入口的安全神級小吃。"]},{title:"【熊本市區超市評比】REF 周邊四大採買點怎麼選",description:"住 REF Kumamoto（新市街）三晚，步行 10 分鐘內就有多個採買點。依「離飯店距離、品項完整度、價格、營業時間」評比如下，7/6–7/8 每晚補給照這張表選就好。",tips:["🥇 綜合第一：Foodway サクラマチ店（SAKURA MACHI B1，約 9:30–21:30）——離 REF 最近（過個馬路就到），九州在地生鮮、熟食便當、甜點、水果最完整，價格中等；每晚補水、牛奶與隔天早餐的首選。","🥈 營業最晚：Foodway COCOSA店（下通 COCOSA B1，10:00–23:00）——與サクラマチ店同系統、規模略小，但開到 23:00 是市中心最晚打烊的正規超市；晚餐後慢慢逛下通，回程順路補買剛剛好。","🥉 在地平價：みやはら下通店（下通 2 丁目，11:00–21:00）——熊本在地連鎖小超市，規模小但蔬果與熟食便宜、有在地市場感；缺點是 11:00 才開門、品項較少，當補充選項。","🌙 深夜備援：ドン・キホーテ下通り店（安政町，9:00–翌 5:00）——嚴格說是激安殿堂不是生鮮超市，但零食、飲料、酒、藥妝與伴手禮最齊、滿額可免稅，開到凌晨 5 點；清單漏買的最後都在這裡收尾。"]},{title:"【自駕沿路補給】道の駅與休息站總整理",description:"阿蘇、高千穗一帶超市少，道の駅（道路休息站）就是自駕的補給主力：廁所乾淨、有在地蔬果直賣所與熟食，帶長輩小孩最好用。依行程順序整理如下。",tips:["道の駅 阿蘇（JR 阿蘇駅旁、國道 57 上，9:00–18:00）：7/4 ASO MILK FACTORY 午餐前後順路短停，7/7 阿蘇日往大觀峰也會經過；ASO MILK 乳製品、赤牛便當、阿蘇高菜齊全，傍晚熟食常打折。","道の駅 あそ望の郷くぎの（南阿蘇村久木野，物產館 9:00–17:00、第 2 個週三公休）：可看阿蘇五岳全景的大型道の駅，離 CAN LI ASSO 與白川水源都近，7/4 與 7/6 都順路。","俵山交流館 萌の里（西原村，9:30–18:00）：俵山路線（縣道 28）上的直賣所，有阿蘇蔬果與霜淇淋；7/6 若走俵山隧道下山回熊本市區順路可停。","道の駅 小国 ゆうステーション（小国町，8:30 開門）：7/7 若往黑川方向，距黑川約 15 分鐘的鏡面玻璃地標建築，上廁所與買小国土產都方便。","道の駅 高千穂（高千穗町國道 218 上，約 9:30–17:00）：7/6 峽谷散步後短停，門口巨大神樂面雕像好認，有在地蔬菜與栗子甜點。"]},{title:"【阿蘇限定補給站】道の駅 阿蘇 (道之驛阿蘇)",description:"這是自駕必停的日本國道服務特產站，全站販售阿蘇當地農家新鮮蔬果與熟食便當。Day 1 已列入 ASO MILK FACTORY 周邊午餐候選地圖點；若赤牛丼名店排隊太長，道の駅 阿蘇是最穩的雨天午餐與補給備案。",tips:["ASO MILK (阿部牧場)：獲得過食品界諾貝爾獎認證的米其林三星鮮乳，極度醇厚生甜，必買原味鮮乳與香濃布丁！","阿蘇赤牛便當：嚴選阿蘇山特有赤牛肉，肉質帶有天然草草香！熟食區下午五點後會打折，買來當晚餐CP值極高。","阿蘇高菜 (Takana)：日本三大醬菜之一，高菜香氣滿溢，阿蘇高菜飯糰長輩最愛。"]},{title:"【阿蘇乳製品甜點】ASO MILK FACTORY",description:"阿部牧場直營的乳製品與甜點補給點，正式排在 Day 1 大雨行程，作為取車後的午餐、甜點、上廁所與室內休息主點。",tips:["第一天下大雨時，這裡比白川水源或草千里穩得多；先讓長輩、小孩、嬰兒車在室內安定下來。","優先買 ASO MILK 牛奶、優格、布丁、起司、霜淇淋與 ASOMILKUCHEN 年輪蛋糕，午餐與下午甜點一次處理。","官方資訊：Shop / Cafe 9:30-18:00，地址為熊本県阿蘇市小里781；出發前仍以 Google Maps 或官方頁確認當日營業。","冷藏品買完要放保冷袋，接著還會去 MERUKORO、CAN LI ASSO 與高森方向，車上溫度要注意。"]}],dining:[{title:"【Day 1 午餐候選比較】ASO MILK FACTORY 周邊赤牛丼與雨天餐點",description:"全部已列到 Day 1 地圖；現場依排隊、雨勢、停車與孩子狀況決定。",details:"IMAKIN いまきん食堂：名氣最高、經典あか牛丼 / 牛排丼，但排隊與售完風險最高。あか牛丼いわさき：赤牛丼主題明確，動線比名店務實，仍需確認定休與售完。あか牛丼専門店 ごとう屋 阿蘇店：赤牛丼專門，だご汁、高菜飯等地方味完整，位置較往阿蘇神社 / 宮地方向。Lion Curry：不是赤牛丼主線，但小孩想吃咖哩或名店排隊太久時很實用。道の駅 阿蘇：便當、熟食、廁所、伴手禮一次處理，名店感最低但最省腦。ASO MILK FACTORY：最適合雨天休息、甜點與乳製品；若不堅持赤牛丼，直接在這裡吃最舒服。"},{title:"【Day 1 晚餐候選比較】山麓キッチン與高森 / 南阿蘇熟食備案",description:"山麓キッチン列為正式晚餐；Frein 超市、丸福 高森店、南阿蘇迷你超市已列到 Day 1 地圖，作為雨太大、排隊或孩子累了時的快撤選項。",details:"山麓キッチン：最像正式晚餐，適合真的坐下來吃熱食；缺點是排隊或雨勢太大時移動成本較高。Frein 高森店：最穩的超市備案，熟食、便當、飲料、早餐補給與日用品一次買；缺點是太晚可能熱門熟食售完。丸福 高森店：地方感較強，適合買熟食或配菜；缺點是品項與營業狀況要當天確認。南阿蘇迷你超市：最適合快買快回 CAN LI ASSO；缺點是選擇可能比大型超市少。"},{title:"【拉麵傳奇】熊本拉麵黑亭 熊本車站本店",description:"創立於昭和32年的黑亭拉麵，是熊本豚骨拉麵的開山鼻祖之一。與一般博多拉麵不同，熊本拉麵的核心在於『黑蒜油與炸蒜酥』的完美調和。",details:"豚骨湯頭使用豬骨小火慢燉，濃郁卻不顯油膩。上桌前淋上特製慢火提煉的焦黑熟蒜頭油，表面撒上一層金黃焦香細碎蒜頭酥。焦蒜香氣直衝腦袋，搭配帶有天然麥香的中粗麵條，每一口都充滿層次感！建議搭配一碗糖心蛋，長輩也讚不絕口！"},{title:"【全日本炸豬排天花板】勝烈亭 新市街本店",description:"連續入選多屆 Tabelog 豬排百名店，是九州乃至全日本排名最頂尖的炸豬排專門店。其嚴選的豬肉肉質細緻、含汁量超高。",details:"最頂級推薦『鹿兒島六白黑豬肉』。裹上勝烈亭自家特製的大顆粒生麵包粉，放入精選植物油慢溫酥炸，保證麵衣金黃酥脆立體不乾澀，裡頭的里脊或菲力豬肉則保持完美的粉嫩半熟與驚人肉汁。客人可以自己手搗碗中研磨金黃芝麻、淋上特製黑豬排醬，這對小孩而言也是一項有趣又極度美味的互動用餐體驗。"},{title:"【必去甜點】一心堂老舖 三種泡芙",description:"排在 7/8 上通與下通逛街段，當作必去甜點點位，不另外開車繞路。",details:"到店優先外帶三種泡芙，和 SWISS 蛋糕一起作為最後一晚回 REF 飯店分食的甜點。若現場排隊或品項售完，保留 SWISS 蛋糕作替代甜點。"},{title:"【宵夜備案】資さんどん",description:"熊本市區晚間熱食備案，不排成正式晚餐，避免影響原本天ぷら たかお與勝烈亭安排。",details:"適合回飯店後仍想吃烏龍麵、丼飯、關東煮或小份熱食時使用。出發前用 Google Maps 搜尋熊本市區最近分店與當日營業時間，只選步行或短程移動可達的店。"},{title:"【南阿蘇窯烤極致】 Bakery MERUKORO 手作麵包店",description:"深藏於南阿蘇綠意山林下的高人氣窯烤麵包店。選用最純淨的阿蘇山火山湧水、在地自產高級小麥揉捏發酵，深受家庭喜愛。",details:"店內充滿麵包剛出爐的極致奶油焦香。必點招牌可頌麵包，酥皮層次高達 20 層以上，輕咬一口碎屑掉滿地。每日限量的鮮乳夾心包、手作生乳塔與無花果天然酵母大歐包，更是長途駕駛時車內最棒的小零食補給。"}],driving:[{title:"「左駕改右駕、行車靠左」黃金防呆守則",content:"日本行車方向與台灣相反，為『靠左行駛、右駕』。自駕上路三大防呆字訣：1.『轉彎慢行，小轉左、大轉右』。2.『雨刷與方向燈相反』，若天晴時突然刷雨刷，別害羞，提醒自己路口要轉彎了。3. 始終讓駕駛副駕駛側（靠車身中間線）與對向車輛相鄰，偏右側看路。"},{title:"重要的日本道路標誌與禮儀",content:"路口遇到紅底倒三角形、寫著白色『止まれ (Tomare)』的停止線，車輪『必須完全靜止停止三秒』，探頭看無左右來車方可前行，警察抓得很嚴。在路口轉彎時，務必『行人第一優先路權』。看到救護車或黃色工程車，請往左靠慢行禮讓。"},{title:"加油步驟與油資結算指南",content:"租車合約規定『滿油還車』，還車前在最近的加油站加滿即可（Toyota 官方規定：途中加油的レシート金額可從燃料費扣抵，每張都留著）。一般家庭車加『Regular（紅色油槍，日語：レギュラー）』。self 機流程：選クレジット插信用卡 → 油種レギュラー → 油量満タン → 摸靜電パッド → 加到跳停；機器吐出的レシート就是滿油證明，Toyota 還車人員會現場核對上面的時間與地點。"},{title:"ETC 與 收費高速公路 (高速道路) 使用",content:"取車時 Toyota 租車已隨附 ETC 卡，走高速公路時請走標註紫色的『ETC專用通道』。車速降至 20km/h 以下依欄杆抬起通過。還車時工作人員會讀取 ETC 卡上儲存的所有行車路段，並在豐田櫃檯一併刷卡結算通行費。"}],safety:[{title:"7/4-7/9 天氣與全家體力總則",content:"本趟是兩位長輩、四位年輕人與一位近兩歲小朋友同行，所有戶外點都用「看天氣才加分，不為景點硬撐」處理。7/4-7/6 雨與雷雨風險高，戶外步道只小雨短停；若熊本縣發布線狀降水帯、土砂災害警戒、河川氾濫或キキクル顯示危險度升高，取消山路、水邊、步道與展望點。7/7 阿蘇山區可能熱又有午後雷雨，上山前查雨雲雷達；7/8-7/9 熊本市區約 33°C，熊本城早上去，中午後進商場與拱廊。每 60-90 分鐘安排冷氣、廁所、喝水與坐下休息；孩子睡著、長輩鞋襪濕、開始打雷、路面濕滑、車程延誤任一發生，就取消戶外點。"},{title:"🔥 阿蘇火山中岳火口實時管制確認（2026/7 現況：Lv.2 封閉）",content:"【2026/7 確認現況】自 2026/06/21 噴火警戒升至 Lv.2（火口周辺規制）：中岳火口 1km 立入禁止、上山的阿蘇山公園道路（收費）封閉、火口見學停止，本趟確定無法上火山口；火口內另有直升機事故，火口見學暫停。Day 1 已改 ASO MILK FACTORY 與高森雨天路線；Day 4 阿蘇日只排草千里 Green Park、阿蘇火山博物館、大觀峰、瀬の本與黑川短停，不等火山口。阿蘇火山仍會排放二氧化硫等氣體，管制分為【青(可上山)、黃(老人氣喘呼吸道敏感者停)、紅(全面封閉)】。出發當天仍務必開『阿蘇火山火口規制情報』(aso-volcano.jp) 實時查看，切勿強行上山。"},{title:"砂千里之濱與阿蘇火山口管制備案（2026/7 更新）",content:"【2026/7 更新】砂千里ヶ浜因緊急工事 6/15–7/31 立入禁止，本趟不安排步行進入。Day 1 午餐主點改 ASO MILK FACTORY 周邊候選，含 IMAKIN いまきん食堂、あか牛丼いわさき、ごとう屋、Lion Curry 與道の駅 阿蘇；白川水源不放第一天傍晚。Day 4 才走草千里 Green Park、阿蘇火山博物館、大觀峰、瀬の本與黑川短停；大雨或濃霧時縮短戶外，提早回熊本市區。"},{title:"高千穗峽步道與長輩兒童防護",content:"高千穗峽改以步道散策與真名井瀑布拍照為主。峽谷步道部分路面濕滑、階梯較多，長輩請慢行，小孩建議由大人牽扶；若遇大雨或水位上升，立即縮短停留並改往高千穗神社或室內午餐。"},{title:"🎒 垃圾分類與車內整潔 (環保自學)",content:"日本公共場所、街道幾乎沒有一般的公共垃圾桶。一路上自駕產生的寶特瓶、點心包裝紙、衛生紙，請在車內備好塑膠袋收納。在每天抵達便利商店、道の駅特產店或飯店退房時，在分類回收設施中將寶特瓶、鐵罐、一般垃圾分類丟棄。愛護日本好山好水！"}],navigation:[{day:"Day 1・6",name:"トヨタレンタカー 熊本空港店",phone:"096-232-0100",mapcode:"29 598 353*1",address:"熊本県上益城郡益城町大字小谷字堂面1751",note:"取車／還車。營業 8:00–20:00，店在機場外圍、與機場間有接駁車。mapcode 為官網刊載。"},{day:"Day 1",name:"めるころパン工房（MERUKORO PAN-KOUBOU）",phone:"0967-67-2056",mapcode:"",address:"熊本県阿蘇郡南阿蘇村河陽3765",note:"9:00–18:00、週四休（每月兩次週三不定休）。停車約 15 台。車機用電話番号導航。"},{day:"Day 1 午餐候選",name:"いまきん食堂（IMAKIN・あか牛丼）",phone:"0967-32-0031",mapcode:"256 784 539*48",address:"熊本県阿蘇市内牧290",note:"不接受預約——當日現場記名：代表 1 人向店頭報人數領整理券即可離開，螢幕叫號（旺日 10:00 前開始發券）。現金 only。店側車位少，停熊本銀行前第二停車場（約 10 台）。mapcode 為第三方彙整，電話番号導航最穩。"},{day:"Day 1 傍晚",name:"高森湧水トンネル公園",phone:"0967-62-3331",mapcode:"",address:"熊本県阿蘇郡高森町大字高森1034-2",note:"納涼七夕まつり 7/3–7/7；夏季 9:00–18:00、最後入園 17:30。入園中學生以上 300 円／小學生 100 円。免費停車約 200 台。洞內全年約 17℃，帶薄外套。車機用電話番号導航。"},{day:"Day 1 晚餐",name:"山麓キッチン",phone:"0967-62-2212",mapcode:"",address:"熊本県阿蘇郡高森町高森2113-2",note:"⚠️ 夜間為預約制、不定休——要當晚餐務必先電話預約並確認當天有開。店旁停車約 10 台。招牌あか牛リブロースト丼、馬刺。車機用電話番号導航。"},{day:"Day 4",name:"草千里ヶ浜（草千里駐車場・有料）",phone:"0967-34-2530",mapcode:"256 456 767*68",address:"熊本県阿蘇市草千里ヶ浜（阿蘇火山博物館前）",note:"停車普通車 500 円。電話是 CAFE & SHOP GRASS LAND 店家，導航建議用 mapcode。"},{day:"Day 1-2 住宿",name:"CAN LI ASSO",phone:"",mapcode:"",address:"熊本県阿蘇郡南阿蘇村（詳細住所訂房後由房東提供）",note:"Airbnb 房源（可停 3 台）、無公開電話。導航用房東訊息提供的座標或 Google Maps 連結。"},{day:"Day 1",name:"ASO MILK FACTORY（阿部牧場直營）",phone:"0967-23-6262",mapcode:"",address:"熊本県阿蘇市小里781",note:"9:30–18:00 年中無休、大型停車場。車機用電話番号導航即可。"},{day:"Day 4",name:"大観峰（展望所停車場）",phone:"0967-32-1960",mapcode:"256 878 384*08",address:"熊本県阿蘇市山田2090-8",note:"電話是阿蘇市觀光協會，務必改用 mapcode（指向停車場入口）。停車免費；上下兩停車場 9:00–17:00。"},{day:"Day 4",name:"瀬の本レストハウス",phone:"0967-44-0011",mapcode:"",address:"熊本県阿蘇郡南小国町大字満願寺5621-7",note:"やまなみハイウェイ中間點、停車 200 台。電話番号導航可直達。"},{day:"Day 4",name:"黒川温泉 ふれあい広場駐車場",phone:"0967-44-0076",mapcode:"440 542 878*50",address:"熊本県阿蘇郡南小国町大字満願寺6594-3",note:"當地旅館官方建議：車機設此電話（黒川温泉観光旅館協同組合）即導到ふれあい広場。免費、約 150 台。"},{day:"Day 4 備案",name:"鍋ヶ滝公園",phone:"0967-46-4440",mapcode:"202 199 013*40",address:"熊本県阿蘇郡小国町大字黒渕",note:"入園採網路事前預約制（未預約不硬排）。mapcode 指向停車場（123 台）。"},{day:"Day 3",name:"高千穂あまてらす鉄道 高千穂駅",phone:"0982-72-3216",mapcode:"330 772 334*26",address:"宮崎県西臼杵郡高千穂町大字三田井1425-1",note:"免費停車場。小火車當天窗口購票（約 9:25 起受理），先買票再去峽谷。"},{day:"Day 3",name:"高千穂峡 第1御塩井駐車場",phone:"0982-73-1213",mapcode:"330 711 760*71",address:"宮崎県西臼杵郡高千穂町大字向山204",note:"500 円/次（收費 8:00–17:00）、離真名井の滝最近但最易滿；旺季交通管制時改停あららぎ駐車場。電話是觀光協會，導航用 mapcode。"},{day:"Day 3 午餐",name:"やま康（赤牛丼）",phone:"0967-62-0888",mapcode:"",address:"熊本県阿蘇郡高森町大字高森3191",note:"11:00–14:00（賣完提早收）、週三・週四休、不接受預約。車機用電話番号導航。"},{day:"Day 3 午餐備案",name:"久木野庵（手工蕎麥麵）",phone:"0967-67-0373",mapcode:"",address:"熊本県阿蘇郡南阿蘇村河陰266-2",note:"午餐 11:30–16:00、週二・週三休。離白川水源近、動線順。電話番号導航。"},{day:"Day 3",name:"白川水源 停車場",phone:"0967-62-0318",mapcode:"256 251 349*34",address:"熊本県阿蘇郡南阿蘇村大字白川2040",note:"停車免費。車機找不到點時，官方建議目的地改設「物産館 自然庵」TEL 0967-62-3303。"},{day:"Day 3-6 住宿",name:"REF熊本 by VESSEL HOTELS",phone:"096-328-7777",mapcode:"",address:"熊本県熊本市中央区新市街7番2号",note:"無自有停車場。導航直接設特約「パスート24辛島公園」TEL 096-322-0024（1,200 円/泊、可中途進出）。"},{day:"備選",name:"水前寺成趣園",phone:"096-383-0074",mapcode:"29 433 464*81",address:"熊本県熊本市中央区水前寺公園8-1",note:"園區無附設停車場，實際停正門周邊民營投幣停車場。"},{day:"Day 5",name:"熊本城 二の丸駐車場（市營）",phone:"",mapcode:"29 489 225*68",address:"熊本県熊本市中央区二の丸2",note:"2 小時 200 円、之後每 60 分 100 円；8:00–18:30（7–8 月至 20:30）。離天守最近的一般車停車場，車機也可直接搜名稱。"},{day:"Day 5",name:"桜の馬場 城彩苑",phone:"096-288-5577",mapcode:"",address:"熊本県熊本市中央区二の丸1-1-2",note:"附設停車場僅約 53 台、易滿；滿場時停二の丸駐車場（城彩苑⇔熊本城有免費接駁）。電話是総合観光案内所。"},{day:"Day 3 加油",name:"コスモ セルフ＆カーケアステーションあそ大津",phone:"096-240-5824",mapcode:"",address:"熊本県菊池郡大津町大津1212-9",note:"24 小時 self、年中無休。出阿蘇後國道 57 沿線第一家大站，Day 3 回程加滿首選。"},{day:"Day 3 加油",name:"ENEOS セルフ菊陽SS（EneJet）",phone:"096-233-5011",mapcode:"",address:"熊本県菊池郡菊陽町津久礼2150-1",note:"24 小時 self、油價偏便宜。國道 57（菊陽バイパス）沿線，錯過あそ大津的第二次機會。"},{day:"Day 6 加油",name:"ENEOS Dr.Drive セルフ益城熊本空港インターSS",phone:"096-286-1630",mapcode:"",address:"熊本県熊本市東区佐土原2-9-18",note:"24 小時 self、年中無休。出市區往機場方向先到，還車日早上加滿最保險。"},{day:"Day 6 加油",name:"木下石油 セルフ空港店（空港口給油所）",phone:"096-232-3193",mapcode:"",address:"熊本県菊池郡菊陽町辛川496-3",note:"6:00–22:00 self。離機場約 3 km，攻略定番「機場前最後一家」，還車前最後補滿點。"}]},Xp=[{id:"e1",text:"護照、旅遊行程手冊實體列印本及 Visit Japan Web QR Code 截圖",category:"essential",checked:!1},{id:"e2",text:"台灣護照 ＋ 台灣駕照正本 ＋ 日文譯本 (Toyota 租車取車要查)",category:"essential",checked:!1},{id:"e3",text:"信用卡與足量日圓現金 (部分山區或特產店、售票口僅收現金)",category:"essential",checked:!1},{id:"e4",text:"日本上網 eSIM 或實體 SIM 卡、出境保險投保證明單",category:"essential",checked:!1},{id:"el1",text:"手機、相機、行動電源 ＆ 雙向充電器與多孔連接線",category:"electronics",checked:!1},{id:"el2",text:"車用手機支架、車充轉接頭 (方便導覽看路線與播放音樂)",category:"electronics",checked:!1},{id:"c1",text:"薄外套與遮陽防曬帽 (阿蘇山及高千穗山區早晚防風透涼)",category:"clothing",checked:!1},{id:"c2",text:"好走不易滑的運動鞋 (大觀峰、白川水源、高千穗峽步道與雨天停車場路面可能濕滑)",category:"clothing",checked:!1},{id:"c3",text:"替換乾衣物多件、雨傘/雨衣 (高千穗峽步道與阿蘇山區晴雨兩用)",category:"clothing",checked:!1},{id:"c4",text:"行李上限：1 台嬰兒車、3 個 29 寸大行李箱、1 個大型手提旅行包；不要帶登機箱或其他行李箱",category:"clothing",checked:!1},{id:"p1",text:"常用感冒藥、腸胃藥、創可貼 ＆ 暈車藥 (山路連綿轉彎極多)",category:"pharmacy",checked:!1},{id:"p2",text:"防蚊液、防蚊貼、兒童退燒貼",category:"pharmacy",checked:!1},{id:"ch1",text:"保溫水壺、防曬乳、濕紙巾/乾洗手",category:"child",checked:!1},{id:"ch2",text:"長輩關節保健品 ＆ 小孩備用衣服多帶一套",category:"child",checked:!1}];/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A5=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),w5=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(s,o,l)=>l?l.toUpperCase():o.toLowerCase()),Qp=a=>{const s=w5(a);return s.charAt(0).toUpperCase()+s.slice(1)},Vy=(...a)=>a.filter((s,o,l)=>!!s&&s.trim()!==""&&l.indexOf(s)===o).join(" ").trim(),T5=a=>{for(const s in a)if(s.startsWith("aria-")||s==="role"||s==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var E5={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j5=Y.forwardRef(({color:a="currentColor",size:s=24,strokeWidth:o=2,absoluteStrokeWidth:l,className:c="",children:m,iconNode:f,...p},y)=>Y.createElement("svg",{ref:y,...E5,width:s,height:s,stroke:a,strokeWidth:l?Number(o)*24/Number(s):o,className:Vy("lucide",c),...!m&&!T5(p)&&{"aria-hidden":"true"},...p},[...f.map(([g,b])=>Y.createElement(g,b)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=(a,s)=>{const o=Y.forwardRef(({className:l,...c},m)=>Y.createElement(j5,{ref:m,iconNode:s,className:Vy(`lucide-${A5(Qp(a))}`,`lucide-${a}`,l),...c}));return o.displayName=Qp(a),o};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N5=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],M5=de("award",N5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C5=[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]],O5=de("bookmark",C5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D5=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]],R5=de("briefcase",D5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z5=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],B5=de("calculator",z5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U5=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],_5=de("calendar",U5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L5=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],xo=de("car",L5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V5=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Hy=de("check",V5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H5=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],q5=de("circle-check-big",H5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y5=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Lc=de("clock",Y5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K5=[["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128",key:"dpwdj0"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z",key:"s09mg5"}]],G5=de("cloud-sun",K5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X5=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],ps=de("compass",X5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q5=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],qy=de("copy",Q5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z5=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Zp=de("external-link",Z5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F5=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],J5=de("file-text",F5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $5=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5",key:"1wtuz0"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16",key:"e09ifn"}],["path",{d:"M2 21h13",key:"1x0fut"}],["path",{d:"M3 9h11",key:"1p7c0w"}]],I5=de("fuel",$5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P5=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],W5=de("graduation-cap",P5);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ek=[["path",{d:"M10 22v-6.57",key:"1wmca3"}],["path",{d:"M12 11h.01",key:"z322tv"}],["path",{d:"M12 7h.01",key:"1ivr5q"}],["path",{d:"M14 15.43V22",key:"1q2vjd"}],["path",{d:"M15 16a5 5 0 0 0-6 0",key:"o9wqvi"}],["path",{d:"M16 11h.01",key:"xkw8gn"}],["path",{d:"M16 7h.01",key:"1kdx03"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 7h.01",key:"1vti4s"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",key:"1uxh74"}]],tk=de("hotel",ek);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nk=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],ak=de("layers",nk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ik=[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]],sk=de("library",ik);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lk=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],lo=de("map-pin",lk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ok=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],rk=de("menu",ok);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uk=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}],["path",{d:"M7 11h10",key:"1twpyw"}],["path",{d:"M7 15h6",key:"d9of3u"}],["path",{d:"M7 7h8",key:"af5zfr"}]],ck=de("message-square-text",uk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dk=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],Fp=de("navigation",dk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fk=[["path",{d:"M13 2a9 9 0 0 1 9 9",key:"1itnx2"}],["path",{d:"M13 6a5 5 0 0 1 5 5",key:"11nki7"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],hk=de("phone-call",fk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mk=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],pk=de("phone",mk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gk=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],yk=de("plane",gk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xk=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Jp=de("plus",xk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vk=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],bk=de("refresh-cw",vk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sk=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Yy=de("search",Sk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kk=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Ak=de("send",kk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wk=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],$p=de("shield-alert",wk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tk=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],vo=de("shopping-bag",Tk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ek=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],jk=de("smartphone",Ek);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nk=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],gd=de("sparkles",Nk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mk=[["path",{d:"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344",key:"2acyp4"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],Ck=de("square-check-big",Mk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ok=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],Dk=de("square",Ok);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rk=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],dc=de("trash-2",Rk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zk=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z",key:"1l6gj6"}],["path",{d:"M7 16v6",key:"1a82de"}],["path",{d:"M13 19v3",key:"13sx9i"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",key:"1sj9kv"}]],Bk=de("trees",zk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uk=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Ip=de("triangle-alert",Uk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _k=[["path",{d:"M12 13v7a2 2 0 0 0 4 0",key:"rpgb42"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z",key:"124nyo"}]],Lk=de("umbrella",_k);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vk=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Hk=de("users",Vk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qk=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]],va=de("utensils",qk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yk=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Kk=de("volume-2",Yk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gk=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ky=de("x",Gk),Xk=a=>{if(!a)return"";try{return new URL(a).searchParams.get("query")||a}catch{return a}},Qk=a=>{const s=[...a.items.filter(l=>l.mapUrl).map(l=>({label:l.place,query:Xk(l.mapUrl)}))].filter(Boolean),o=[];return s.forEach(l=>{const c=o[o.length-1];!l.query||(c==null?void 0:c.query)===l.query||o.push(l)}),o},Zk=a=>{if(a.length<2)return null;const s=a[0].query,o=a[a.length-1].query,l=a.length>2&&o===s?a[a.length-2].query:o,c=a.slice(1,-1).map(p=>p.query).join("|"),m=new URLSearchParams({api:"1",travelmode:"driving",origin:s,destination:o});c&&m.set("waypoints",c);const f=new URLSearchParams({output:"embed",dirflg:"d",saddr:s,daddr:l});return{fullRouteUrl:`https://www.google.com/maps/dir/?${m.toString()}`,embedUrl:`https://www.google.com/maps?${f.toString()}`}},Gy=["ASO MILK FACTORY","MERUKORO","草千里","山麓キッチン","道の駅 阿蘇","瀬の本","黑川","黒川","やま康","久木野庵","熊本新市街","黑亭","黒亭","天ぷら たかお","資さん","城彩苑","一心堂","SWISS","勝烈亭","REF 熊本","熊本空港","熊本機場","星宇"],Pp=a=>{if(!["food","shop","rest"].includes(a.category))return null;const s=`${a.place} ${a.plan} ${a.memo}`;return Gy.find(o=>s.includes(o))||null},Wp=a=>Gy.find(s=>a.includes(s))||null;function Fk({onOpenDiningPhrase:a}){const[s,o]=Y.useState(1),[l,c]=Y.useState(""),[m,f]=Y.useState(null),p=Il.find(A=>A.dayNum===s)||Il[0],y=Qk(p),g=Zk(y),b={flight:yk,car:xo,nature:Bk,food:va,hotel:tk,shop:vo,rest:ps},v=A=>{switch(A){case"flight":return{bg:"bg-blue-50 text-blue-700 border-blue-200",badge:"bg-blue-100 text-blue-800"};case"car":return{bg:"bg-orange-50 text-orange-700 border-orange-200",badge:"bg-orange-100 text-orange-800"};case"nature":return{bg:"bg-emerald-50 text-emerald-700 border-emerald-200",badge:"bg-emerald-100 text-emerald-800"};case"food":return{bg:"bg-amber-50 text-amber-700 border-amber-200",badge:"bg-amber-100 text-amber-800"};case"hotel":return{bg:"bg-purple-50 text-purple-700 border-purple-200",badge:"bg-purple-100 text-purple-800"};case"shop":return{bg:"bg-rose-50 text-rose-700 border-rose-200",badge:"bg-rose-100 text-rose-800"};default:return{bg:"bg-slate-50 text-slate-700 border-slate-200",badge:"bg-slate-100 text-slate-800"}}},S=(A,O)=>{const z=`【${A.time}】${A.place}
規劃：${A.plan}
備註：${A.memo}`;navigator.clipboard.writeText(z);const V=`${s}-${O}`;f(V),setTimeout(()=>f(null),2e3)},j=[];return l.trim().length>1&&Il.forEach(A=>{A.items.forEach((O,z)=>{(O.place.toLowerCase().includes(l.toLowerCase())||O.plan.toLowerCase().includes(l.toLowerCase())||O.memo.toLowerCase().includes(l.toLowerCase()))&&j.push({dayNum:A.dayNum,item:O,index:z})})}),d.jsxs("div",{className:"space-y-6 min-w-0",children:[d.jsxs("div",{className:"sticky top-0 z-20 -mx-4 border-b border-slate-200 bg-slate-50/90 px-4 py-3 backdrop-blur md:-mx-8 md:px-8",children:[d.jsxs("div",{className:"flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between",children:[d.jsxs("div",{className:"flex items-center gap-2 overflow-x-auto pb-0.5",children:[d.jsxs("span",{className:"hidden shrink-0 items-center gap-1.5 pr-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 sm:flex",children:[d.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-indigo-600"}),"六天導覽"]}),Il.map(A=>{const O=A.dayNum===s&&l.trim().length<2;return d.jsxs("button",{id:`day-nav-btn-${A.dayNum}`,onClick:()=>{o(A.dayNum),c("")},title:`${A.date} (${A.weekday})｜${A.mainTheme}`,className:`shrink-0 rounded-xl border px-3 py-2 text-xs font-bold transition-all ${O?"border-indigo-600 bg-indigo-600 text-white shadow-sm":"border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`,children:[d.jsxs("span",{className:"font-mono",children:["D",A.dayNum]}),d.jsx("span",{className:"ml-1.5 font-semibold",children:A.date.slice(5)}),d.jsxs("span",{className:`ml-1 ${O?"text-indigo-200":"text-slate-400"}`,children:["(",A.weekday,")"]})]},A.dayNum)})]}),d.jsxs("div",{className:"relative w-full shrink-0 lg:w-72",children:[d.jsx(Yy,{className:"absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"}),d.jsx("input",{id:"itinerary-search-input",type:"text",placeholder:"搜尋全行程景點、餐館、備忘...",value:l,onChange:A=>c(A.target.value),className:"w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs text-slate-700 outline-none transition-all focus:border-indigo-600"}),l&&d.jsx("button",{onClick:()=>c(""),className:"absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition-colors hover:text-indigo-600","aria-label":"清除搜尋",children:d.jsx(Ky,{className:"h-3.5 w-3.5"})})]})]}),l.trim().length>0&&l.trim().length<2&&d.jsx("p",{className:"mt-1.5 text-[10px] text-slate-400",children:"請輸入至少 2 個字進行即時搜尋..."})]}),d.jsx("div",{className:"space-y-6 min-w-0",children:d.jsx(m3,{mode:"wait",children:l.trim().length>=2?d.jsxs(xa.div,{initial:{opacity:0,y:15},animate:{opacity:1,y:0},exit:{opacity:0,y:-15},transition:{duration:.2},className:"bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-6",children:[d.jsxs("div",{className:"border-b border-slate-100 pb-4",children:[d.jsxs("h2",{className:"text-lg font-bold text-slate-800 flex items-center gap-2",children:[d.jsx(ak,{className:"text-blue-600 w-5 h-5"}),"搜尋結果：找到 ",j.length," 個相符點"]}),d.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["搜尋全行程中含有「",l,"」字彙的地點與計畫"]})]}),j.length===0?d.jsxs("div",{className:"text-center py-12 text-slate-400",children:[d.jsx(ps,{className:"mx-auto h-12 w-12 text-slate-200 mb-3"}),d.jsx("p",{className:"text-sm font-medium",children:"沒有找到相符的行程安排"}),d.jsx("p",{className:"text-xs mt-1",children:"試試搜尋 ── 黑亭、草千里、大觀峰、補給、星宇"})]}):d.jsx("div",{className:"space-y-4",children:j.map(({dayNum:A,item:O,index:z})=>{const V=v(O.category),G=Pp(O);return d.jsxs("div",{className:"p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-200 transition-all flex flex-col md:flex-row gap-4 justify-between items-start",children:[d.jsxs("div",{className:"space-y-2",children:[d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsxs("span",{className:"text-xs font-bold px-2 py-0.5 bg-emerald-700 text-white rounded",children:["第 ",A," 天"]}),d.jsxs("span",{className:"text-xs text-slate-500 font-mono flex items-center gap-1",children:[d.jsx(Lc,{className:"w-3.5 h-3.5"}),O.time]}),d.jsx("span",{className:`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${V.badge}`,children:O.category})]}),d.jsx("h4",{className:"text-sm font-bold text-slate-800 flex items-center gap-1.5",children:O.place}),d.jsx("p",{className:"text-xs text-slate-600 leading-relaxed",children:O.plan}),O.memo&&d.jsxs("div",{className:"text-xs bg-amber-50 text-amber-800 p-2 rounded-lg border border-amber-100 flex items-start gap-1",children:[d.jsx("span",{className:"font-bold flex-shrink-0",children:"提醒："}),d.jsx("span",{children:O.memo})]})]}),d.jsxs("div",{className:"flex md:flex-col gap-2 w-full md:w-auto flex-shrink-0 pt-2 md:pt-0",children:[O.mapUrl&&d.jsxs("a",{href:O.mapUrl,target:"_blank",rel:"noreferrer",className:"text-xs text-blue-600 bg-blue-100/50 hover:bg-blue-100 transition-all px-3 py-1.5 rounded-lg font-medium flex items-center justify-center gap-1 w-full text-center",children:[d.jsx(lo,{className:"w-3 h-3"}),"導航 Map"]}),G&&a&&d.jsxs("button",{onClick:()=>a(G),className:"text-xs text-amber-700 bg-amber-50 hover:bg-amber-100 transition-all px-3 py-1.5 rounded-lg font-medium flex items-center justify-center gap-1 w-full text-center",children:[d.jsx(va,{className:"w-3 h-3"}),"餐廳日文"]}),d.jsxs("button",{onClick:()=>{o(A),c("")},className:"text-xs text-indigo-800 bg-indigo-50 hover:bg-indigo-100 transition-all px-3 py-1.5 rounded-lg font-medium w-full text-center",children:["造訪此天 D",A]})]})]},`${A}-${z}`)})})]},"search-results"):d.jsxs(xa.div,{initial:{opacity:0,x:20},animate:{opacity:1,x:0},exit:{opacity:0,x:-20},transition:{duration:.25},className:"space-y-6 min-w-0",children:[d.jsxs("div",{className:"min-w-0 bg-slate-900 text-white p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-md border border-slate-800",children:[d.jsx("div",{className:"absolute right-0 bottom-0 translate-y-6 translate-x-6 opacity-5 pointer-events-none",children:d.jsx(ps,{className:"w-64 h-64 text-white"})}),d.jsxs("div",{className:"relative z-10 space-y-3",children:[d.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[d.jsxs("span",{className:"text-xs font-bold tracking-widest uppercase bg-slate-800 text-indigo-300 px-3 py-1 rounded-full border border-slate-700 flex items-center gap-1",children:[d.jsx(_5,{className:"w-3 h-3"}),"Day 0",p.dayNum]}),d.jsxs("span",{className:"text-xs font-mono bg-white/10 text-white px-3 py-1 rounded-full",children:[p.date," (",p.weekday,")"]})]}),d.jsx("h2",{className:"text-xl md:text-2xl font-bold tracking-tight text-white break-words",children:p.title}),d.jsx("p",{className:"text-slate-300 text-xs md:text-sm leading-relaxed max-w-2xl font-light break-words",children:p.subTitle}),d.jsxs("div",{className:"pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[d.jsxs("div",{className:"min-w-0 bg-slate-950/40 p-3 rounded-xl border border-slate-800",children:[d.jsx("span",{className:"text-indigo-400 font-semibold block mb-0.5",children:"🏨 今日落腳下榻"}),p.hotelUrl?d.jsxs("a",{href:p.hotelUrl,target:"_blank",rel:"noreferrer",className:"font-bold text-white hover:underline hover:text-indigo-300 inline-flex min-w-0 flex-wrap items-center gap-1 break-all",children:[p.hotel,d.jsx(Zp,{className:"w-3.5 h-3.5 inline"})]}):d.jsx("span",{className:"font-bold text-white break-all",children:p.hotel})]}),d.jsxs("div",{className:"min-w-0 bg-slate-950/40 p-3 rounded-xl border border-slate-800",children:[d.jsx("span",{className:"text-indigo-400 font-semibold block mb-0.5",children:"🌟 當日焦點主軸"}),d.jsx("span",{className:"font-bold text-indigo-50 break-all",children:p.mainTheme})]})]}),p.hotelImageUrl&&d.jsxs("div",{className:"mt-4 overflow-hidden rounded-2xl border border-slate-700 bg-slate-950/50",children:[d.jsx("img",{src:p.hotelImageUrl,alt:`${p.hotel} 官方照片`,className:"h-44 w-full object-cover md:h-56",loading:"lazy"}),d.jsxs("div",{className:"flex flex-col gap-1 p-3 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between",children:[d.jsxs("span",{className:"font-semibold text-white",children:["住宿官方照片：",p.hotel]}),p.hotelImageSourceUrl&&d.jsxs("a",{href:p.hotelImageSourceUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1 text-indigo-300 hover:text-indigo-100",children:["圖片來源：",p.hotelImageSourceName||"官方頁",d.jsx(Zp,{className:"h-3.5 w-3.5"})]})]})]}),d.jsxs("div",{className:"mt-3 text-xs bg-amber-500/10 border border-amber-500/20 p-3.5 rounded-xl text-amber-100/90 leading-relaxed",children:["💡 ",d.jsx("span",{className:"font-bold text-amber-300",children:"本日小語："}),p.note]})]})]}),g&&d.jsxs("div",{className:"bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden",children:[d.jsxs("div",{className:"p-5 border-b border-slate-100 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",children:[d.jsxs("div",{children:[d.jsxs("h3",{className:"text-sm font-bold text-slate-800 flex items-center gap-2",children:[d.jsx(xo,{className:"w-4 h-4 text-indigo-600"}),"今日預計自駕路線圖"]}),d.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"依照本日正式景點與餐廳順序串接，Google Maps 會依當下路況計算各段道路。"})]}),d.jsxs("a",{href:g.fullRouteUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-100 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 transition-all hover:bg-indigo-100",children:[d.jsx(lo,{className:"w-3.5 h-3.5"}),"開啟完整 Google Maps 路線"]})]}),d.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px]",children:[d.jsx("div",{className:"bg-slate-100 min-h-[280px]",children:d.jsx("iframe",{title:`Day ${p.dayNum} 自駕路線圖`,src:g.embedUrl,className:"h-[280px] w-full border-0 md:h-[360px]",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"})}),d.jsxs("div",{className:"p-4 bg-slate-50/60 border-t lg:border-l lg:border-t-0 border-slate-100",children:[d.jsx("div",{className:"text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3",children:"路線停靠順序"}),d.jsx("div",{className:"space-y-2 max-h-[320px] overflow-y-auto pr-1",children:y.map((A,O)=>d.jsxs("div",{className:"flex gap-2 rounded-xl bg-white border border-slate-100 p-2.5",children:[d.jsx("span",{className:"flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white",children:O+1}),d.jsxs("div",{className:"min-w-0",children:[d.jsx("div",{className:"text-xs font-bold text-slate-700 truncate",children:A.label}),d.jsx("div",{className:"text-[10px] text-slate-400 truncate",children:A.query})]})]},`${A.query}-${O}`))})]})]})]}),d.jsxs("div",{className:"space-y-4",children:[d.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[p.meals&&d.jsxs("div",{className:"min-w-0 bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3",children:[d.jsxs("h3",{className:"text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2",children:[d.jsx(va,{className:"w-4 h-4 text-amber-600 animate-pulse"}),"🍱 今日三餐飲食指南"]}),d.jsxs("div",{className:"space-y-2.5 text-xs text-slate-600",children:[d.jsxs("div",{className:"break-words bg-amber-50/30 p-2.5 rounded-xl border border-amber-100/30",children:[d.jsx("span",{className:"font-bold text-amber-800 block mb-0.5",children:"🥐 活力早餐"}),p.meals.breakfast]}),d.jsxs("div",{className:"break-words bg-amber-50/30 p-2.5 rounded-xl border border-amber-100/30",children:[d.jsxs("div",{className:"mb-0.5 flex flex-wrap items-center justify-between gap-2",children:[d.jsx("span",{className:"font-bold text-amber-800",children:"🍱 特色午餐"}),a&&Wp(p.meals.lunch)&&d.jsxs("button",{onClick:()=>a(Wp(p.meals.lunch)||""),className:"inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-white px-2 py-1 text-[11px] font-bold text-amber-700 hover:bg-amber-50",children:[d.jsx(va,{className:"h-3 w-3"}),"午餐日文"]})]}),p.meals.lunch]}),d.jsxs("div",{className:"break-words bg-amber-50/30 p-2.5 rounded-xl border border-amber-100/30",children:[d.jsx("span",{className:"font-bold text-amber-800 block mb-0.5",children:"🍛 豐盛晚餐"}),p.meals.dinner]})]})]}),d.jsxs("div",{className:"space-y-4 flex flex-col justify-start",children:[p.weatherForecast&&d.jsxs("div",{className:"bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-2 flex-1",children:[d.jsxs("h3",{className:"text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2",children:[d.jsx(G5,{className:"w-4 h-4 text-sky-600"}),"☀️ 預估天氣狀況"]}),d.jsx("p",{className:"text-xs text-slate-600 leading-relaxed bg-sky-50/30 p-3 rounded-xl border border-sky-100/30",children:p.weatherForecast})]}),p.rainBackup&&d.jsxs("div",{className:"bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-2 flex-1",children:[d.jsxs("h3",{className:"text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2",children:[d.jsx(Lk,{className:"w-4 h-4 text-purple-600"}),"☔ 雨天替代備案"]}),d.jsx("p",{className:"text-xs text-slate-600 leading-relaxed bg-purple-50/30 p-3 rounded-xl border border-purple-100/30",children:p.rainBackup})]})]})]}),p.gasStationTip&&d.jsxs("div",{className:"bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-2",children:[d.jsxs("h3",{className:"text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2",children:[d.jsx(I5,{className:"w-4 h-4 text-rose-600"}),"⛽ 自駕加油攻略與叮嚀"]}),d.jsx("p",{className:"text-xs text-slate-700 leading-relaxed bg-rose-50/30 p-3.5 border border-rose-100/30 rounded-xl font-medium",children:p.gasStationTip})]}),p.supplyStops&&d.jsxs("div",{className:"bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-2",children:[d.jsxs("h3",{className:"text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2",children:[d.jsx(vo,{className:"w-4 h-4 text-emerald-600"}),"🛒 沿路補給：道路休息站與超市"]}),d.jsx("p",{className:"whitespace-pre-line text-xs text-slate-700 leading-relaxed bg-emerald-50/30 p-3.5 border border-emerald-100/30 rounded-xl font-medium",children:p.supplyStops})]})]}),d.jsx("div",{className:"relative border-l-2 border-slate-100 pl-4 md:pl-6 ml-2 space-y-8 py-2",children:p.items.map((A,O)=>{const z=b[A.category]||ps,V=v(A.category),G=`${p.dayNum}-${O}`,K=m===G,X=Pp(A);return d.jsxs("div",{id:`schedule-item-${G}`,className:"relative group",children:[d.jsx("span",{className:`absolute -left-[27px] md:-left-[35px] top-1.5 w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-white shadow-xs flex items-center justify-center transition-all ${V.bg}`,children:d.jsx(z,{className:"w-3.5 h-3.5 md:w-4 md:h-4"})}),d.jsxs("div",{className:"min-w-0 bg-white p-5 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-xs transition-all duration-200",children:[d.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-3 pb-3 border-b border-dashed border-slate-100",children:[d.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[d.jsxs("span",{className:"text-xs font-bold text-slate-800 font-mono flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-md",children:[d.jsx(Lc,{className:"w-3.5 h-3.5 text-indigo-600"}),A.time]}),d.jsx("span",{className:`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${V.badge}`,children:A.category==="flight"?"搭機航程":A.category==="car"?"自駕移動":A.category==="nature"?"戶外景致":A.category==="food"?"在地美食":A.category==="hotel"?"旅宿憩息":A.category==="shop"?"購物補給":"定點休息"})]}),d.jsxs("div",{className:"flex items-center gap-2 self-stretch md:self-auto justify-end",children:[A.mapUrl&&d.jsxs("a",{href:A.mapUrl,target:"_blank",rel:"noreferrer",className:"text-xs text-blue-600 bg-blue-50 hover:bg-blue-100/80 px-2.5 py-1.5 rounded-lg font-medium inline-flex items-center gap-1 border border-blue-100 transition-all",children:[d.jsx(lo,{className:"w-3 h-3"}),"導航地圖"]}),X&&a&&d.jsxs("button",{onClick:()=>a(X),className:"text-xs text-amber-700 bg-amber-50 hover:bg-amber-100/80 px-2.5 py-1.5 rounded-lg font-medium inline-flex items-center gap-1 border border-amber-100 transition-all",children:[d.jsx(va,{className:"w-3 h-3"}),"餐廳日文"]}),d.jsxs("button",{onClick:()=>S(A,O),className:`text-xs px-2.5 py-1.5 rounded-lg border transition-all inline-flex items-center gap-1 ${K?"bg-indigo-50 text-indigo-700 border-indigo-200":"bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"}`,children:[K?d.jsx(Hy,{className:"w-3 h-3 text-indigo-700"}):d.jsx(qy,{className:"w-3 h-3"}),K?"已複製":"複製簡錄"]})]})]}),d.jsxs("div",{className:"space-y-3",children:[d.jsx("h3",{className:"break-all text-sm md:text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors",children:A.place}),A.move&&d.jsxs("div",{className:"max-w-full break-words text-xs font-medium text-orange-700 bg-amber-50/70 py-1.5 px-3 rounded-lg border border-amber-100/50 inline-block",children:["🚗 交通指引：",A.move]}),d.jsx("p",{className:"break-words text-xs md:text-sm text-slate-600 leading-relaxed",children:A.plan}),A.memo&&d.jsxs("div",{className:"bg-slate-50 border-l-4 border-amber-500 p-3.5 rounded-r-xl text-slate-700 text-xs",children:[d.jsxs("div",{className:"flex items-center gap-1.5 text-amber-800 font-bold mb-1",children:[d.jsx(Ip,{className:"w-3.5 h-3.5 text-amber-600"}),"重要叮嚀 / 資訊"]}),d.jsx("p",{className:"break-words leading-relaxed",children:A.memo})]})]})]})]},G)})}),p.advisory&&d.jsxs("div",{className:"rounded-2xl border border-rose-200 bg-rose-50 p-5 shadow-xs",children:[d.jsxs("h3",{className:"mb-2 flex items-center gap-2 border-b border-rose-100 pb-2 text-sm font-bold text-rose-800",children:[d.jsx(Ip,{className:"h-4 w-4 text-rose-600"}),"⚠️ 當天重要備註（火山警戒與天候景觀）"]}),d.jsx("p",{className:"whitespace-pre-line text-xs leading-relaxed text-rose-900 md:text-sm",children:p.advisory})]})]},p.dayNum)})})]})}function Jk(){const[a,s]=Y.useState("shopping");return d.jsxs("div",{className:"space-y-6",children:[d.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-100 pb-3",children:[d.jsxs("button",{id:"handbook-tab-btn-shopping",onClick:()=>s("shopping"),className:`flex items-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${a==="shopping"?"bg-indigo-600 text-white shadow-sm font-semibold":"bg-slate-50 text-slate-600 hover:bg-slate-100"}`,children:[d.jsx(vo,{className:"w-4 h-4"}),"好買好逛特搜"]}),d.jsxs("button",{id:"handbook-tab-btn-dining",onClick:()=>s("dining"),className:`flex items-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${a==="dining"?"bg-indigo-600 text-white shadow-sm font-semibold":"bg-slate-50 text-slate-600 hover:bg-slate-100"}`,children:[d.jsx(va,{className:"w-4 h-4"}),"特色美食推薦"]}),d.jsxs("button",{id:"handbook-tab-btn-driving",onClick:()=>s("driving"),className:`flex items-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${a==="driving"?"bg-indigo-600 text-white shadow-sm font-semibold":"bg-slate-50 text-slate-600 hover:bg-slate-100"}`,children:[d.jsx(xo,{className:"w-4 h-4"}),"日本自駕守則"]}),d.jsxs("button",{id:"handbook-tab-btn-safety",onClick:()=>s("safety"),className:`flex items-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${a==="safety"?"bg-indigo-600 text-white shadow-sm font-semibold":"bg-slate-50 text-slate-600 hover:bg-slate-100"}`,children:[d.jsx($p,{className:"w-4 h-4"}),"景點應變指南"]}),d.jsxs("button",{id:"handbook-tab-btn-navigation",onClick:()=>s("navigation"),className:`flex items-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${a==="navigation"?"bg-indigo-600 text-white shadow-sm font-semibold":"bg-slate-50 text-slate-600 hover:bg-slate-100"}`,children:[d.jsx(Fp,{className:"w-4 h-4"}),"車機導航清單"]})]}),d.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6",children:[a==="shopping"&&d.jsx(d.Fragment,{children:hs.shopping.map((o,l)=>d.jsx(xa.div,{initial:{opacity:0,y:15},animate:{opacity:1,y:0},transition:{duration:.2,delay:l*.05},className:"bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between hover:shadow-xs hover:border-indigo-200 transition-all group",children:d.jsxs("div",{className:"space-y-4",children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx("span",{className:"p-3 bg-rose-50 text-rose-700 rounded-xl group-hover:scale-105 transition-transform",children:d.jsx(vo,{className:"w-5 h-5"})}),d.jsx("h3",{className:"text-sm sm:text-base font-bold text-slate-800 leading-tight",children:o.title})]}),d.jsx("p",{className:"text-xs sm:text-sm text-slate-500 leading-relaxed",children:o.description}),d.jsxs("div",{className:"space-y-2.5 pt-2",children:[d.jsx("span",{className:"text-[11px] font-bold tracking-wider text-slate-400 uppercase block",children:"導遊秘密攻略 ──"}),o.tips.map((c,m)=>d.jsxs("div",{className:"flex gap-2 items-start text-xs text-slate-600",children:[d.jsx(q5,{className:"w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5"}),d.jsx("p",{children:c})]},m))]})]})},l))}),a==="dining"&&d.jsx(d.Fragment,{children:hs.dining.map((o,l)=>d.jsx(xa.div,{initial:{opacity:0,y:15},animate:{opacity:1,y:0},transition:{duration:.2,delay:l*.05},className:"bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between hover:shadow-xs hover:border-indigo-200 transition-all group",children:d.jsxs("div",{className:"space-y-4",children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx("span",{className:"p-3 bg-amber-50 text-amber-700 rounded-xl group-hover:scale-105 transition-transform",children:d.jsx(va,{className:"w-5 h-5"})}),d.jsx("h3",{className:"text-sm sm:text-base font-bold text-slate-800 leading-tight",children:o.title})]}),d.jsx("p",{className:"text-xs text-amber-800 bg-amber-50/50 py-1.5 px-3 rounded-lg border border-amber-100/30 inline-block font-medium",children:o.description}),d.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-50",children:[d.jsx("span",{className:"text-[11px] font-bold tracking-wider text-slate-400 uppercase block",children:"美饌口感解析 ──"}),d.jsx("p",{className:"text-xs text-slate-600 leading-relaxed font-light",children:o.details})]})]})},l))}),a==="driving"&&d.jsx(d.Fragment,{children:hs.driving.map((o,l)=>d.jsx(xa.div,{initial:{opacity:0,y:15},animate:{opacity:1,y:0},transition:{duration:.2,delay:l*.05},className:"bg-white rounded-2xl border border-slate-100 p-6 flex flex-col hover:shadow-xs hover:border-indigo-200 transition-all group",children:d.jsxs("div",{className:"space-y-3 flex-1",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsxs("span",{className:"text-xs font-bold font-mono px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg",children:["自駕指南 0",l+1]}),d.jsx("span",{className:"p-2 bg-indigo-50 text-indigo-700 rounded-lg",children:d.jsx(xo,{className:"w-4 h-4"})})]}),d.jsx("h3",{className:"text-sm sm:text-base font-bold text-slate-800 leading-tight",children:o.title}),d.jsx("p",{className:"text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-dashed border-slate-100",children:o.content})]})},l))}),a==="safety"&&d.jsx(d.Fragment,{children:hs.safety.map((o,l)=>d.jsx(xa.div,{initial:{opacity:0,y:15},animate:{opacity:1,y:0},transition:{duration:.2,delay:l*.05},className:"bg-white rounded-2xl border border-slate-100 p-6 flex flex-col hover:shadow-xs hover:border-indigo-200 transition-all group",children:d.jsxs("div",{className:"space-y-3 flex-1",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsx("span",{className:"text-xs font-bold text-rose-800 bg-rose-50 px-2.5 py-1 rounded-lg",children:"安全備忘"}),d.jsx("span",{className:"p-2 bg-rose-50 text-rose-700 rounded-lg",children:d.jsx($p,{className:"w-4 h-4"})})]}),d.jsx("h3",{className:"text-sm sm:text-base font-bold text-slate-800 leading-tight",children:o.title}),d.jsx("p",{className:"text-xs sm:text-sm text-rose-950 bg-rose-50/30 p-3.5 rounded-xl border border-red-100/50 leading-relaxed font-light",children:o.content})]})},l))}),a==="navigation"&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"md:col-span-2 2xl:col-span-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-5 text-xs sm:text-sm text-emerald-900 leading-relaxed",children:[d.jsx("span",{className:"font-bold block mb-1.5",children:"車機目的地輸入要領"}),"餐廳、飯店、設施用「電話番号検索」最快；展望所與停車場（大観峰、御塩井、草千里、二の丸）的電話會導到事務所或協會，改輸入 mapcode（マップコード検索）。mapcode 末尾「*XX」是入口延伸碼，舊車機不支援時只輸入前面主碼即可。"]}),hs.navigation.map((o,l)=>d.jsx(xa.div,{initial:{opacity:0,y:15},animate:{opacity:1,y:0},transition:{duration:.2,delay:l*.03},className:"bg-white rounded-2xl border border-slate-100 p-6 flex flex-col hover:shadow-xs hover:border-indigo-200 transition-all group",children:d.jsxs("div",{className:"space-y-3 flex-1",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsx("span",{className:"text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg",children:o.day}),d.jsx("span",{className:"p-2 bg-emerald-50 text-emerald-700 rounded-lg",children:d.jsx(Fp,{className:"w-4 h-4"})})]}),d.jsx("h3",{className:"text-sm sm:text-base font-bold text-slate-800 leading-tight",children:o.name}),d.jsxs("div",{className:"space-y-2 pt-2 border-t border-dashed border-slate-100",children:[o.phone&&d.jsxs("a",{href:`tel:${o.phone}`,className:"flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-indigo-700 hover:underline",children:[d.jsx(pk,{className:"w-4 h-4 flex-shrink-0"}),o.phone]}),o.mapcode&&d.jsxs("div",{className:"flex items-center gap-2 text-xs sm:text-sm",children:[d.jsx(lo,{className:"w-4 h-4 flex-shrink-0 text-emerald-700"}),d.jsx("span",{className:"font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md",children:o.mapcode})]}),d.jsx("p",{className:"text-xs text-slate-400",children:o.address}),d.jsx("p",{className:"text-xs sm:text-sm text-slate-600 leading-relaxed",children:o.note})]})]})},l))]})]}),d.jsxs("div",{className:"bg-slate-900 text-slate-100 rounded-2xl p-6 border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[d.jsxs("div",{className:"space-y-1.5 max-w-xl",children:[d.jsxs("h4",{className:"text-sm font-bold text-white flex items-center gap-1.5",children:[d.jsx(O5,{className:"w-4 h-4 text-indigo-400"}),"導遊溫馨備忘：免稅 Tax-Free 注意事項"]}),d.jsx("p",{className:"text-xs text-slate-300 leading-relaxed font-light",children:"日本實體免稅店（商店街、大型電器城等）購買金額「未稅達 5,000 日圓以上」（美妝、藥品、食品、衣服皆可合併計算），結帳時主動出示「本人的個人護照正本」，店家會直接予以 10% 現折免稅！退稅封箱後的防拆袋在出日本前請勿拆開。"})]}),d.jsx("div",{className:"text-xs font-mono font-bold bg-indigo-600 text-white py-2 px-3 rounded-lg border border-indigo-500 whitespace-nowrap",children:"護照正本不離身 ｜ 結帳前先看店門免稅認證"})]})]})}function $k(){const[a,s]=Y.useState("luggage"),[o,l]=Y.useState([]),[c,m]=Y.useState(""),[f,p]=Y.useState("essential"),[y,g]=Y.useState([]),[b,v]=Y.useState(""),[S,j]=Y.useState(""),[A,O]=Y.useState("food"),[z,V]=Y.useState("all"),[G,K]=Y.useState([]),[X,W]=Y.useState(""),[le,F]=Y.useState(""),[J,U]=Y.useState(null);Y.useEffect(()=>{const D=localStorage.getItem("kyushu_checklist");l(D?JSON.parse(D):Xp);const Z=localStorage.getItem("kyushu_budget");g(Z?JSON.parse(Z):[{id:"b1",title:"TOYOTA Rent a Car W3 等級自駕 6 天租車資",amountYen:95e3,category:"rental",payer:"共同公費"},{id:"b2",title:"CAN LI ASSO 7/4-7/6 連住 2 晚住宿費",amountYen:54e3,category:"hotel",payer:"共同公費"},{id:"b3",title:"草千里停車與阿蘇山上區域門票預備金",amountYen:8e3,category:"ticket",payer:"共同公費"}]);const ne=localStorage.getItem("kyushu_notes");K(ne?JSON.parse(ne):[{id:"n1",title:"買藥妝推薦清單及優惠券",content:`1. 幫阿嬤買 EVE A 錠、武田合利他命 EX Plus。
2. 幫小孩買曼秀雷敦小傷口防水液、兒童感冒糖漿。
3. 大國藥妝有額外免稅 10% + 7% 優惠折價券，別忘了結帳時出示條碼！`,createdAt:"2026/06/21"}])},[]);const Q=D=>{l(D),localStorage.setItem("kyushu_checklist",JSON.stringify(D))},I=D=>{g(D),localStorage.setItem("kyushu_budget",JSON.stringify(D))},se=D=>{K(D),localStorage.setItem("kyushu_notes",JSON.stringify(D))},Me=D=>{const Z=o.map(ne=>ne.id===D?{...ne,checked:!ne.checked}:ne);Q(Z)},Re=D=>{if(D.preventDefault(),!c.trim())return;const Z={id:"chk-"+Date.now().toString(),text:c.trim(),category:f,checked:!1};Q([Z,...o]),m("")},_e=D=>{const Z=o.filter(ne=>ne.id!==D);Q(Z)},B=()=>{window.confirm("確定要重設行李清單回預設狀態嗎？這會清除您自行新增的項目。")&&Q(Xp)},$=D=>{if(D.preventDefault(),!b.trim()||!S.trim()||isNaN(Number(S)))return;const Z={id:"bud-"+Date.now().toString(),title:b.trim(),amountYen:Math.abs(Math.round(Number(S))),category:A,payer:"公費"};I([Z,...y]),v(""),j("")},P=D=>{const Z=y.filter(ne=>ne.id!==D);I(Z)},ue=y.reduce((D,Z)=>D+Z.amountYen,0),me=D=>{if(D.preventDefault(),!!X.trim()){if(J){const Z=G.map(ne=>ne.id===J?{...ne,title:X.trim(),content:le.trim()}:ne);se(Z),U(null)}else{const Z={id:"note-"+Date.now().toString(),title:X.trim(),content:le.trim(),createdAt:new Date().toLocaleDateString("zh-TW")};se([Z,...G])}W(""),F("")}},w=D=>{const Z=G.filter(ne=>ne.id!==D);se(Z)},H=D=>{U(D.id),W(D.title),F(D.content)};return d.jsxs("div",{className:"bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden",children:[d.jsxs("div",{className:"flex border-b border-slate-100 bg-slate-50/50",children:[d.jsxs("button",{onClick:()=>s("luggage"),className:`flex-1 text-center py-4 text-xs sm:text-sm font-bold transition-all border-b-2 flex items-center justify-center gap-2 ${a==="luggage"?"border-indigo-600 text-indigo-600 bg-white":"border-transparent text-slate-500 hover:text-slate-800"}`,children:[d.jsx(R5,{className:"w-4 h-4"}),"行李打包清單 (",o.filter(D=>D.checked).length,"/",o.length,")"]}),d.jsxs("button",{onClick:()=>s("budget"),className:`flex-1 text-center py-4 text-xs sm:text-sm font-bold transition-all border-b-2 flex items-center justify-center gap-2 ${a==="budget"?"border-indigo-600 text-indigo-600 bg-white":"border-transparent text-slate-500 hover:text-slate-800"}`,children:[d.jsx(B5,{className:"w-4 h-4"}),"日圓開銷計算器 (",ue.toLocaleString()," ¥)"]}),d.jsxs("button",{onClick:()=>s("notes"),className:`flex-1 text-center py-4 text-xs sm:text-sm font-bold transition-all border-b-2 flex items-center justify-center gap-2 ${a==="notes"?"border-indigo-600 text-indigo-600 bg-white":"border-transparent text-slate-500 hover:text-slate-800"}`,children:[d.jsx(J5,{className:"w-4 h-4"}),"隨手記事備忘 (",G.length,")"]})]}),d.jsxs("div",{className:"p-6",children:[a==="luggage"&&d.jsxs("div",{className:"space-y-6",children:[d.jsxs("div",{className:"bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs",children:[d.jsxs("div",{className:"flex items-center gap-2 text-indigo-800",children:[d.jsx(gd,{className:"w-4 h-4 text-indigo-600 flex-shrink-0"}),d.jsxs("span",{children:[d.jsx("strong",{children:"自駕取車提醒："})," 取車時攜帶台灣護照、台灣駕照正本與日文譯本即可。"]})]}),d.jsx("button",{onClick:B,className:"text-[11px] text-slate-500 hover:text-indigo-600 underline font-medium cursor-pointer",children:"重設為預設"})]}),d.jsxs("form",{onSubmit:Re,className:"grid grid-cols-1 sm:grid-cols-12 gap-3",children:[d.jsx("input",{id:"add-checklist-input",type:"text",placeholder:"新增個人攜帶物品... (如: 小孩泳裝、阿嬤高血壓藥)",value:c,onChange:D=>m(D.target.value),className:"sm:col-span-6 text-xs px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-600 bg-slate-50"}),d.jsxs("select",{id:"add-checklist-category",value:f,onChange:D=>p(D.target.value),className:"sm:col-span-4 text-xs px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-600 bg-slate-50",children:[d.jsx("option",{value:"essential",children:"🪪 證件錢包重要物"}),d.jsx("option",{value:"electronics",children:"🔌 電子通訊設備"}),d.jsx("option",{value:"clothing",children:"👕 長幼穿搭服飾"}),d.jsx("option",{value:"pharmacy",children:"💊 應急防蚊醫藥"}),d.jsx("option",{value:"child",children:"🧸 兒童/生活日用品"})]}),d.jsxs("button",{id:"add-checklist-btn",type:"submit",className:"sm:col-span-2 text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl py-2.5 px-4 flex items-center justify-center gap-1 transition-all",children:[d.jsx(Jp,{className:"w-4 h-4"}),"新增"]})]}),d.jsx("div",{className:"space-y-6",children:["essential","electronics","clothing","pharmacy","child"].map(D=>{const Z=o.filter(re=>re.category===D);if(Z.length===0)return null;const ne={essential:"重要證件與身家錢包",electronics:"通訊充電與各類電子",clothing:"戶外登山與防風穿搭",pharmacy:"隨車常備非處方醫藥",child:"嬰幼生活貼心小備忘"};return d.jsxs("div",{className:"space-y-3",children:[d.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-widest pl-1 border-l-2 border-indigo-600",children:ne[D]||D}),d.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:Z.map(re=>d.jsxs("div",{className:`p-3.5 rounded-xl border transition-all flex items-center justify-between text-xs cursor-pointer ${re.checked?"bg-slate-50/70 text-slate-400 border-slate-100":"bg-white text-slate-700 border-slate-100 hover:border-slate-200"}`,onClick:()=>Me(re.id),children:[d.jsxs("div",{className:"flex items-center gap-3 mr-3 select-none",children:[re.checked?d.jsx(Ck,{className:"w-4 h-4 text-indigo-600 flex-shrink-0"}):d.jsx(Dk,{className:"w-4 h-4 text-slate-300 flex-shrink-0"}),d.jsx("span",{className:re.checked?"line-through text-slate-400":"font-medium",children:re.text})]}),d.jsx("button",{onClick:be=>{be.stopPropagation(),_e(re.id)},className:"text-slate-300 hover:text-rose-600 p-1 rounded-md transition-colors",children:d.jsx(dc,{className:"w-3.5 h-3.5"})})]},re.id))})]},D)})})]}),a==="budget"&&d.jsxs("div",{className:"space-y-6",children:[d.jsxs("div",{className:"bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[d.jsxs("div",{className:"space-y-1",children:[d.jsx("span",{className:"text-[10px] font-bold uppercase tracking-wider text-slate-400",children:"旅行預估總花費 (日圓)"}),d.jsxs("div",{className:"text-2xl md:text-3xl font-extrabold text-indigo-400 font-mono flex items-baseline gap-2",children:[d.jsx("span",{children:ue.toLocaleString()}),d.jsx("span",{className:"text-xs text-white/70",children:"日圓 (¥)"})]})]}),d.jsxs("div",{className:"text-xs text-slate-400 bg-slate-800 py-3 px-4 rounded-xl border border-slate-700 text-left leading-relaxed",children:["台幣概算：約 ",d.jsx("span",{className:"text-white font-mono font-bold",children:(ue*.21).toLocaleString(void 0,{maximumFractionDigits:0})})," 元 (匯率折算按 0.21)",d.jsx("br",{}),d.jsx("span",{className:"text-[11px] text-slate-500",children:"（此為本次行程預估公費與支出總計）"})]})]}),d.jsxs("form",{onSubmit:$,className:"grid grid-cols-1 sm:grid-cols-12 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/50",children:[d.jsxs("div",{className:"sm:col-span-5 space-y-1",children:[d.jsx("label",{className:"text-[11px] font-bold text-slate-500 block",children:"消費名目 / 項目"}),d.jsx("input",{id:"add-budget-title",type:"text",placeholder:"例如: 勝烈亭豬排全家晚餐、ETC 高速費...",value:b,onChange:D=>v(D.target.value),className:"w-full text-xs px-3 py-2 border border-slate-200 rounded-xl bg-white focus:outline-none"})]}),d.jsxs("div",{className:"sm:col-span-3 space-y-1",children:[d.jsx("label",{className:"text-[11px] font-bold text-slate-500 block",children:"日圓金額 (¥)"}),d.jsx("input",{id:"add-budget-amount",type:"number",placeholder:"日圓數...",value:S,onChange:D=>j(D.target.value),className:"w-full text-xs px-3 py-2 border border-slate-200 rounded-xl bg-white focus:outline-none font-mono"})]}),d.jsxs("div",{className:"sm:col-span-2 space-y-1",children:[d.jsx("label",{className:"text-[11px] font-bold text-slate-500 block",children:"類別"}),d.jsxs("select",{id:"add-budget-category",value:A,onChange:D=>O(D.target.value),className:"w-full text-xs px-2.5 py-2 border border-slate-200 rounded-xl bg-white focus:outline-none",children:[d.jsx("option",{value:"food",children:"🍣 飲食品嚐"}),d.jsx("option",{value:"rental",children:"🚗 自駕租車"}),d.jsx("option",{value:"hotel",children:"🏨 溫泉飯店"}),d.jsx("option",{value:"ticket",children:"🎟️ 門票預約"}),d.jsx("option",{value:"shopping",children:"🛍️ 伴手藥妝"}),d.jsx("option",{value:"other",children:"📌 雜費其他"})]})]}),d.jsx("div",{className:"sm:col-span-2 flex items-end",children:d.jsxs("button",{id:"add-budget-btn",type:"submit",className:"w-full text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl py-2.5 px-4 flex items-center justify-center gap-1 transition-all shadow-xs",children:[d.jsx(Jp,{className:"w-4 h-4"}),"新增"]})})]}),d.jsxs("div",{className:"space-y-3",children:[d.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-widest pl-1",children:"開銷流水明細列表"}),d.jsx("div",{className:"bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 overflow-hidden",children:y.length===0?d.jsx("div",{className:"p-12 text-center text-slate-400 text-xs",children:"沒有任何消費記錄。請在上面新增一筆。"}):y.map(D=>{const Z={food:"🍣",rental:"🚗",hotel:"🏨",ticket:"🎟️",shopping:"🛍️",other:"📌"};return d.jsxs("div",{className:"p-4 flex items-center justify-between text-xs hover:bg-slate-50/50 transition-all",children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx("span",{className:"text-lg w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center",children:Z[D.category]||"📌"}),d.jsxs("div",{children:[d.jsx("p",{className:"font-bold text-slate-800",children:D.title}),d.jsxs("span",{className:"text-[10px] text-slate-400 capitalize tracking-wider font-mono",children:[D.category," • ",D.payer]})]})]}),d.jsxs("div",{className:"flex items-center gap-4",children:[d.jsxs("span",{className:"font-bold text-slate-900 font-mono text-right shrink-0",children:[D.amountYen.toLocaleString()," ¥"]}),d.jsx("button",{onClick:()=>P(D.id),className:"text-slate-300 hover:text-rose-600 p-1.5 rounded-lg transition-colors border border-transparent hover:border-slate-100",children:d.jsx(dc,{className:"w-3.5 h-3.5"})})]})]},D.id)})})]})]}),a==="notes"&&d.jsx("div",{className:"space-y-6",children:d.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[d.jsxs("form",{onSubmit:me,className:"lg:col-span-5 space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200/50",children:[d.jsxs("h4",{className:"text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase",children:[d.jsx("span",{children:"✏️"})," ",J?"編輯此篇備忘記事":"撰寫全新隨行備忘"]}),d.jsxs("div",{className:"space-y-1.5",children:[d.jsx("label",{className:"text-[10px] font-bold text-slate-400 block",children:"標題"}),d.jsx("input",{id:"add-note-title",type:"text",required:!0,placeholder:"例如: 日本插座/電壓備註",value:X,onChange:D=>W(D.target.value),className:"w-full text-xs px-3 py-2 border border-slate-200 rounded-xl bg-white focus:outline-none"})]}),d.jsxs("div",{className:"space-y-1.5",children:[d.jsx("label",{className:"text-[10px] font-bold text-slate-400 block",children:"詳細記事內容"}),d.jsx("textarea",{id:"add-note-content",rows:6,placeholder:"長幼出遊，將一些必備用品（例如特定牌子的奶粉）、藥妝折算筆記或是分房安排寫在此處，會自動為您離線儲存！",value:le,onChange:D=>F(D.target.value),className:"w-full text-xs p-3 border border-slate-200 rounded-xl bg-white focus:outline-none resize-none leading-relaxed"})]}),d.jsxs("div",{className:"flex gap-2",children:[d.jsx("button",{id:"save-note-btn",type:"submit",className:"flex-1 text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl py-2.5 transition-all text-center",children:"儲存記事"}),J&&d.jsx("button",{type:"button",onClick:()=>{U(null),W(""),F("")},className:"text-xs bg-slate-200 text-slate-700 hover:bg-slate-300 font-bold rounded-xl py-2.5 px-4 transition-all",children:"取消"})]})]}),d.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[d.jsxs("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-widest pl-1",children:["已儲存備忘筆記 (",G.length," 篇)"]}),d.jsx("div",{className:"space-y-3 max-h-[360px] overflow-y-auto pr-1",children:G.length===0?d.jsx("div",{className:"p-12 text-center text-slate-400 text-xs bg-slate-50/55 border border-dashed rounded-2xl",children:"沒有任何記事筆記。請在左側表單中建立。"}):G.map(D=>d.jsxs("div",{className:"p-4 bg-white rounded-xl border border-slate-100 hover:border-emerald-200 transition-all space-y-3",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsx("h5",{className:"font-bold text-slate-800 text-xs sm:text-sm",children:D.title}),d.jsxs("div",{className:"flex items-center gap-1",children:[d.jsx("span",{className:"text-[10px] text-slate-400 font-mono",children:D.createdAt}),d.jsx("button",{onClick:()=>H(D),className:"text-[11px] text-emerald-800 hover:underline ml-2",children:"編輯"}),d.jsx("button",{onClick:()=>w(D.id),className:"text-slate-300 hover:text-rose-600 p-1 rounded-lg",children:d.jsx(dc,{className:"w-3.5 h-3.5"})})]})]}),d.jsx("p",{className:"text-xs text-slate-600 whitespace-pre-wrap leading-relaxed border-t border-slate-50 pt-2 font-light",children:D.content})]},D.id))})]})]})})]})]})}const Ik=`# 熊本行日文學習包：使用方式與熟練計畫

## 目標

這套文件的目標不是「看懂日文」，而是讓你在熊本旅行時能穩定做到：

1. 聽懂常見店員、車站人員、旅館人員的問題。
2. 用短句完成需求：點餐、買票、問路、入住、購物、求助。
3. 遇到聽不懂時，可以要求對方放慢、重說、寫下來。
4. 不追求完美文法，但要能禮貌、清楚、安全地表達。

## 建議熟練標準

每個情境都用以下標準檢查：

1. 看中文提示，3 秒內說出日文。
2. 不看羅馬音，可以讀出假名。
3. 聽到對方常見問題時，能知道對方大概在問什麼。
4. 能把句子中的地點、數量、時間換成自己的內容。
5. 能在卡住時使用「すみません、もう一度お願いします」重新啟動對話。

## 7 天練習安排

第 1 天：生存句與發音

1. 讀 01 生存句 3 次。
2. 錄音唸 20 句。
3. 對照檢查：聲音是否太小、語尾是否有念出來。

第 2 天：機場、車站、交通

1. 練 02 的問路、買票、巴士、電車。
2. 用手機地圖任選 5 個地點，套入句型。
3. 做 10 分鐘角色扮演：你問、對方回答、你確認。

第 3 天：餐廳與咖啡店

1. 練 03 的入店、點餐、結帳。
2. 用真實菜單照片或 Google Maps 菜單練點餐。
3. 練 5 次「不要、少一點、可以換嗎」。

第 4 天：旅館、溫泉、寄放行李

1. 練 04 的入住、寄放、溫泉禮儀問題。
2. 把自己的姓名、入住日期、行李數量套入。
3. 練「我不太懂，請寫下來」。

第 5 天：景點、拍照、購物

1. 練 05 的景點、拍照、伴手禮。
2. 套入熊本城、水前寺成趣園、城彩苑、阿蘇、黑川溫泉。
3. 練 10 次價格、付款、免稅、袋子。

第 6 天：突發狀況與求助

1. 練 06 的迷路、遺失、身體不適、緊急求助。
2. 把護照、錢包、手機、Suica 或信用卡套入。
3. 練到可以不看文字說出 15 句。

第 7 天：總複習與模擬

1. 做 07 測驗。
2. 完成 3 回合完整模擬：
   1. 抵達熊本。
   2. 吃飯與購物。
   3. 入住與隔天移動。
3. 把不熟的句子抄到手機備忘錄。

## 每天 20 分鐘版本

如果時間很少，用這個版本：

1. 5 分鐘：唸 01 生存句。
2. 5 分鐘：練當天主題的核心句。
3. 5 分鐘：中文提示轉日文。
4. 5 分鐘：錄音，重聽一次，修正 3 句。

## 旅行當天急救順序

如果只剩很少時間，優先背：

1. すみません。
2. ありがとうございます。
3. これをください。
4. ここに行きたいです。
5. いくらですか。
6. もう一度お願いします。
7. ゆっくりお願いします。
8. 日本語があまり分かりません。
9. 英語か中国語は大丈夫ですか。
10. 書いてもらえますか。

`,Pk=`# 熊本旅行生存句

## 基本禮貌

1. 不好意思。
   すみません。
   sumimasen

2. 謝謝。
   ありがとうございます。
   arigatou gozaimasu

3. 對不起。
   ごめんなさい。
   gomennasai

4. 沒關係。
   大丈夫です。
   daijoubu desu

5. 拜託了。
   お願いします。
   onegai shimasu

6. 我知道了。
   分かりました。
   wakarimashita

7. 我不太懂。
   あまり分かりません。
   amari wakarimasen

8. 請再說一次。
   もう一度お願いします。
   mou ichido onegai shimasu

9. 請慢一點。
   ゆっくりお願いします。
   yukkuri onegai shimasu

10. 可以請你寫下來嗎？
    書いてもらえますか。
    kaite moraemasu ka

## 自我說明

1. 我是台灣人。
   台湾人です。
   taiwanjin desu

2. 我正在旅行。
   旅行中です。
   ryokouchuu desu

3. 我日文不太好。
   日本語があまり上手ではありません。
   nihongo ga amari jouzu dewa arimasen

4. 我會說中文。
   中国語が話せます。
   chuugokugo ga hanasemasu

5. 英文或中文可以嗎？
   英語か中国語は大丈夫ですか。
   eigo ka chuugokugo wa daijoubu desu ka

## 指東西

1. 這個。
   これ。
   kore

2. 那個。
   それ。
   sore

3. 那邊那個。
   あれ。
   are

4. 這個請給我。
   これをください。
   kore o kudasai

5. 我要這個。
   これにします。
   kore ni shimasu

6. 這是什麼？
   これは何ですか。
   kore wa nan desu ka

7. 有推薦的嗎？
   おすすめはありますか。
   osusume wa arimasu ka

## 數量

1. 一個。
   一つお願いします。
   hitotsu onegai shimasu

2. 兩個。
   二つお願いします。
   futatsu onegai shimasu

3. 三個。
   三つお願いします。
   mittsu onegai shimasu

4. 一位。
   一人です。
   hitori desu

5. 兩位。
   二人です。
   futari desu

6. 三位。
   三人です。
   sannin desu

7. 我們有六位大人一位小孩。
   大人六人と子ども一人です。
   otona rokunin to kodomo hitori desu

## 付款

1. 多少錢？
   いくらですか。
   ikura desu ka

2. 可以刷卡嗎？
   カードは使えますか。
   kaado wa tsukaemasu ka

3. 可以用電子支付嗎？
   電子マネーは使えますか。
   denshi manee wa tsukaemasu ka

4. 我要付現。
   現金でお願いします。
   genkin de onegai shimasu

5. 不需要袋子。
   袋はいりません。
   fukuro wa irimasen

6. 請給我收據。
   レシートをください。
   reshiito o kudasai

## 萬用句型

1. 我想去熊本城。
   熊本城に行きたいです。
   kumamotojou ni ikitai desu

2. 我想吃馬肉刺身。
   馬刺しを食べたいです。
   basashi o tabetai desu

3. 我想買伴手禮。
   お土産を買いたいです。
   omiyage o kaitai desu

4. 我想寄放行李。
   荷物を預けたいです。
   nimotsu o azuketai desu

5. 我想拍照。
   写真を撮りたいです。
   shashin o toritai desu

6. 可以嗎？
   いいですか。
   ii desu ka

7. 現在可以嗎？
   今、大丈夫ですか。
   ima, daijoubu desu ka
`,Wk=`# 交通與問路

## 核心地名

1. 熊本
   熊本
   くまもと

2. 熊本車站
   熊本駅
   くまもとえき

3. 熊本機場
   熊本空港
   くまもとくうこう

4. 熊本城
   熊本城
   くまもとじょう

5. 水前寺成趣園
   水前寺成趣園
   すいぜんじじょうじゅえん

6. 櫻之馬場城彩苑
   桜の馬場 城彩苑
   さくらのばば じょうさいえん

7. 阿蘇
   阿蘇
   あそ

8. 黑川溫泉
   黒川温泉
   くろかわおんせん

## 問路

1. 請問熊本車站在哪裡？
   すみません、熊本駅はどこですか。
   sumimasen, kumamoto eki wa doko desu ka

2. 我想去熊本城。
   熊本城に行きたいです。
   kumamotojou ni ikitai desu

3. 這裡可以走路去嗎？
   ここから歩いて行けますか。
   koko kara aruite ikemasu ka

4. 大概要多久？
   どのくらいかかりますか。
   dono kurai kakarimasu ka

5. 往哪個方向？
   どちらの方向ですか。
   dochira no houkou desu ka

6. 可以在地圖上指給我看嗎？
   地図で教えてもらえますか。
   chizu de oshiete moraemasu ka

## 搭電車或市電

1. 我要去熊本城，在哪裡下車？
   熊本城に行きたいです。どこで降りますか。
   kumamotojou ni ikitai desu. doko de orimasu ka

2. 這班車會到熊本車站嗎？
   この電車は熊本駅に行きますか。
   kono densha wa kumamoto eki ni ikimasu ka

3. 我要買一張票。
   切符を一枚ください。
   kippu o ichimai kudasai

4. 下一班幾點？
   次は何時ですか。
   tsugi wa nanji desu ka

5. 這是對的月台嗎？
   このホームで合っていますか。
   kono hoomu de atte imasu ka

6. 我要換車嗎？
   乗り換えが必要ですか。
   norikae ga hitsuyou desu ka

## 搭巴士

1. 這班巴士到熊本機場嗎？
   このバスは熊本空港に行きますか。
   kono basu wa kumamoto kuukou ni ikimasu ka

2. 我要在哪裡搭車？
   どこで乗りますか。
   doko de norimasu ka

3. 我要在哪裡下車？
   どこで降りますか。
   doko de orimasu ka

4. 可以用交通卡嗎？
   ICカードは使えますか。
   ai shii kaado wa tsukaemasu ka

5. 請問車資多少？
   運賃はいくらですか。
   unchin wa ikura desu ka

## 計程車

1. 請到這裡。
   ここまでお願いします。
   koko made onegai shimasu

2. 請到熊本車站。
   熊本駅までお願いします。
   kumamoto eki made onegai shimasu

3. 我有點趕時間。
   少し急いでいます。
   sukoshi isoide imasu

4. 可以用信用卡嗎？
   クレジットカードは使えますか。
   kurejitto kaado wa tsukaemasu ka

5. 請在這裡停。
   ここで止めてください。
   koko de tomete kudasai

## 常見回應聽力

1. まっすぐです。
   直走。

2. 右です。
   右邊。

3. 左です。
   左邊。

4. 近いです。
   很近。

5. 遠いです。
   很遠。

6. ここではありません。
   不是這裡。

7. 次のバスです。
   下一班巴士。

8. 反対側です。
   在另一邊。

## 租車取車（TOYOTA レンタカー）

1. 我有預約租車。
   レンタカーを予約しています。
   rentakaa o yoyaku shite imasu

2. 這是護照、台灣駕照與日文譯本。
   パスポートと台湾の運転免許証と日本語訳です。
   pasupooto to taiwan no unten menkyoshou to nihongo yaku desu

3. 我要一個兒童安全座椅。
   チャイルドシートをお願いします。
   chairudo shiito o onegai shimasu

4. 兒童安全座椅可以裝在第二排嗎？
   チャイルドシートは2列目に取り付けできますか。
   chairudo shiito wa niretsume ni toritsuke dekimasu ka

5. 請教我怎麼使用導航。
   カーナビの使い方を教えてください。
   kaanabi no tsukaikata o oshiete kudasai

6. 導航可以設成中文或英文嗎？
   カーナビを中国語か英語にできますか。
   kaanabi o chuugokugo ka eigo ni dekimasu ka

7. 有附 ETC 卡嗎？
   ETCカードは付いていますか。
   ii tii shii kaado wa tsuite imasu ka

8. 現在油箱是滿的嗎？
   ガソリンは満タンですか。
   gasorin wa mantan desu ka

9. 還車前要加哪一種油？
   返却前はどのガソリンを入れますか。
   henkyaku mae wa dono gasorin o iremasu ka

10. 後車廂可以放幾個大行李箱？
   トランクに大きいスーツケースは何個入りますか。
   toranku ni ookii suutsukeesu wa nanko hairimasu ka

11. 車身有刮痕，可以先記錄下來嗎？
    傷があるので、先に記録してもいいですか。
    kizu ga aru node saki ni kiroku shite mo ii desu ka

12. 雨刷和方向燈分別在哪一邊？
    ワイパーとウインカーはどちらですか。
    waipaa to uinkaa wa dochira desu ka

13. 加油孔在左邊還是右邊？
    給油口は左ですか、右ですか。
    kyuuyukou wa hidari desu ka migi desu ka

## 加油站（滿油還車）

1. 請幫我加滿常規無鉛（紅色油槍）。
   レギュラー満タンでお願いします。
   reguraa mantan de onegai shimasu

2. 用現金付款。
   現金でお願いします。
   genkin de onegai shimasu

3. 用信用卡付款。
   カードでお願いします。
   kaado de onegai shimasu

4. 請給我收據。
   領収書をください。
   ryoushuusho o kudasai

5. 這裡是自助加油嗎？
   セルフですか。
   serufu desu ka

6. 可以教我怎麼加油嗎？
   入れ方を教えてもらえますか。
   irekata o oshiete moraemasu ka

7. 離機場最近的加油站在哪裡？
   空港に一番近いガソリンスタンドはどこですか。
   kuukou ni ichiban chikai gasorin sutando wa doko desu ka

8. 我要還租車，所以要加滿油。
   レンタカーを返すので、満タンにします。
   rentakaa o kaesu node mantan ni shimasu

## 還車（レンタカー返却）

1. 我要還車。
   レンタカーを返却します。
   rentakaa o henkyaku shimasu

2. 這是加滿油的收據。
   満タンの領収書です。
   mantan no ryoushuusho desu

3. 請確認車身與油表。
   車体とガソリンメーターを確認してください。
   shatai to gasorin meetaa o kakunin shite kudasai

4. ETC 的費用要怎麼結算？
   ETCの料金はどう精算しますか。
   ii tii shii no ryoukin wa dou seisan shimasu ka

5. 車子要停在哪裡？
   車はどこに停めますか。
   kuruma wa doko ni tomemasu ka

6. 有到機場航廈的接駁車嗎？
   空港ターミナルまでの送迎はありますか。
   kuukou taaminaru made no sougei wa arimasu ka

7. 接駁車是幾點？
   送迎バスは何時ですか。
   sougei basu wa nanji desu ka

8. 車裡好像有東西忘了拿。
   車内に忘れ物があるかもしれません。
   shanai ni wasuremono ga aru kamoshiremasen

## 自駕途中與停車

1. 這裡可以停車嗎？
   ここに停めてもいいですか。
   koko ni tomete mo ii desu ka

2. 停車場在哪裡？
   駐車場はどこですか。
   chuushajou wa doko desu ka

3. 停車費多少錢？
   駐車料金はいくらですか。
   chuusha ryoukin wa ikura desu ka

4. 可以停多久？
   どのくらい停められますか。
   dono kurai tomeraremasu ka

5. 這條路會到阿蘇火山口嗎？
   この道は阿蘇の火口に行きますか。
   kono michi wa aso no kakou ni ikimasu ka

6. 附近有洗手間嗎？
   近くにトイレはありますか。
   chikaku ni toire wa arimasu ka

7. 我好像迷路了。
   道に迷いました。
   michi ni mayoimashita

8. 哪裡可以休息一下？
   どこかで少し休めますか。
   doko ka de sukoshi yasumemasu ka

## 練習

1. 把以下中文轉成日文：
   1. 我想去熊本城。
   2. 這班巴士到熊本機場嗎？
   3. 大概要多久？
   4. 請在地圖上指給我看。
   5. 可以用交通卡嗎？

2. 角色扮演：
   你：問熊本城怎麼去。
   對方：說直走、左轉。
   你：確認要多久。
   對方：說大約 10 分鐘。
   你：道謝。
`,eA=`# 餐廳咖啡與熊本美食

## 熊本常見食物

1. 馬肉刺身
   馬刺し
   ばさし

2. 熊本拉麵
   熊本ラーメン
   くまもとラーメン

3. 赤牛
   あか牛
   あかうし

4. 芥末蓮藕
   からし蓮根
   からしれんこん

5. 鄉土料理
   郷土料理
   きょうどりょうり

6. 甜點
   デザート
   dezato

7. 咖啡
   コーヒー
   koohii

## 本次行程餐廳咖啡清單

1. MERUKORO PAN-KOUBOU 買麵包、咖啡與車上點心。
   メルコロ パン工房で、パンとコーヒーと車内用のおやつを買います。
   merukoro pan koubou de pan to koohii to shanai you no oyatsu o kaimasu

2. 草千里 Green Park / CAFE & SHOP GRASS LAND 吃午餐。
   草千里グリーンパーク、または CAFE & SHOP GRASS LAND で昼食を食べます。
   kusasenri guriin paaku matawa kafe ando shoppu gurasu rando de chuushoku o tabemasu

3. 山麓キッチン是第一天晚餐外食備案。
   山麓キッチンは一日目の夕食の候補です。
   sanroku kicchin wa ichinichime no yuushoku no kouho desu

4. ASO MILK FACTORY 是第二天正式午餐。
   二日目の昼食は ASO MILK FACTORY、阿部牧場直営店です。
   futsukame no chuushoku wa aso miruku fakutorii abe bokujou chokueiten desu

5. ASO MILK FACTORY 可以買牛奶、優格、布丁、起司與霜淇淋。
   牛乳、ヨーグルト、プリン、チーズ、ソフトクリームを買いたいです。
   gyuunyuu yooguruto purin chiizu sofuto kuriimu o kaitai desu

6. ASO MILK FACTORY 想看甜點工房、起司工房與玫瑰園。
   お菓子工房、チーズ工房、バラ園を見たいです。
   okashi koubou chiizu koubou baraen o mitai desu

7. ASO MILK FACTORY 想買 ASOMILKUCHEN 年輪蛋糕。
   ASOMILKUCHEN のバウムクーヘンを買いたいです。
   aso mirukuuhen no baumukuuhen o kaitai desu

8. 道の駅 阿蘇改成晚餐採買與伴手禮補給。
   道の駅 阿蘇では、夕食用の惣菜とお土産を買います。
   michi no eki aso dewa yuushoku you no souzai to omiyage o kaimasu

9. 瀬の本レストハウス休息、上洗手間、買土產與飲料。
   瀬の本レストハウスで休憩して、トイレに行って、お土産と飲み物を買います。
   senomoto resuto hausu de kyuukei shite toire ni itte omiyage to nomimono o kaimasu

10. 瀬の本レストハウス可以看九重連山。
    瀬の本レストハウスから九重連山を見たいです。
    senomoto resuto hausu kara kujuu renzan o mitai desu

11. 黑川溫泉短停買布丁、泡芙、蛋糕或咖啡。
   黒川温泉では、プリン、シュークリーム、ケーキ、コーヒーを買います。
   kurokawa onsen dewa purin shuu kuriimu keeki koohii o kaimasu

12. 高森町 やま康 是第三天赤牛丼午餐候選。
   三日目の昼食候補は、高森町のやま康のあか牛丼です。
   mikka me no chuushoku kouho wa takamori machi no yamakou no akaushi don desu

13. 久木野庵 是第三天清爽手工蕎麥麵備案。
   もう一つの候補は、久木野庵の手打ちそばです。
   mou hitotsu no kouho wa kuginoan no teuchi soba desu

14. 熊本新市街晚餐可以選拉麵、壽司、海鮮丼或居酒屋。
    熊本新市街で、ラーメン、寿司、海鮮丼、居酒屋を選びます。
    kumamoto shinshigai de raamen sushi kaisen don izakaya o erabimasu

15. 黑亭拉麵熊本車站本店是第四天午餐。
    四日目の昼食は、熊本駅の黒亭ラーメンです。
    yokka me no chuushoku wa kumamoto eki no kokutei raamen desu

16. 天ぷら たかお 是第四天晚餐。
    四日目の夕食は、天ぷら たかおに行きます。
    yokka me no yuushoku wa tenpura takao ni ikimasu

17. 資さんどん 是熊本市區宵夜備案。
    資さんうどんは、夜食の候補です。
    sukasan udon wa yashoku no kouho desu

18. 櫻之馬場 城彩苑可以吃海膽可樂餅、大判燒、布丁與霜淇淋。
    桜の馬場 城彩苑で、うにコロッケ、大判焼き、プリン、ソフトクリームを食べます。
    sakura no baba jousaien de uni korokke ooban yaki purin sofuto kuriimu o tabemasu

19. 一心堂老舖要買三種泡芙。
    一心堂老舗で、三種類のシュークリームを買います。
    isshindou shinisekai de sanshurui no shuu kuriimu o kaimasu

20. SWISS 外帶蛋糕回 REF 飯店分食。
    SWISS でケーキをテイクアウトして、ホテルで分けて食べます。
    suisu de keeki o teikuauto shite hoteru de wakete tabemasu

21. 勝烈亭新市街本店是第五天晚餐。
    五日目の夕食は、勝烈亭 新市街本店のとんかつです。
    itsuka me no yuushoku wa katsuretsutei shinshigai honten no tonkatsu desu

22. REF 熊本飯店早餐包含熊本在地特色餐點。
    REF 熊本の朝食で、熊本の郷土料理を食べます。
    refu kumamoto no choushoku de kumamoto no kyoudoryouri o tabemasu

23. 熊本機場可以買早餐、飲料與伴手禮。
    熊本空港で、朝食、飲み物、お土産を買います。
    kumamoto kuukou de choushoku nomimono omiyage o kaimasu

24. 星宇航空機上餐。
    スターラックス航空の機内食を食べます。
    sutaarakkusu koukuu no kinai shoku o tabemasu

## 入店

1. 一位。
   一人です。
   hitori desu

2. 兩位。
   二人です。
   futari desu

3. 有位子嗎？
   席はありますか。
   seki wa arimasu ka

4. 沒有預約。
   予約していません。
   yoyaku shite imasen

5. 我有預約。
   予約しています。
   yoyaku shite imasu

6. 可以坐吧台嗎？
   カウンターでも大丈夫です。
   kauntaa demo daijoubu desu

7. 要等多久？
   どのくらい待ちますか。
   dono kurai machimasu ka

## 點餐

1. 請給我菜單。
   メニューをください。
   menyuu o kudasai

2. 有英文菜單嗎？
   英語のメニューはありますか。
   eigo no menyuu wa arimasu ka

3. 有中文菜單嗎？
   中国語のメニューはありますか。
   chuugokugo no menyuu wa arimasu ka

4. 你推薦什麼？
   おすすめは何ですか。
   osusume wa nan desu ka

5. 我要這個。
   これにします。
   kore ni shimasu

6. 請給我一份熊本拉麵。
   熊本ラーメンを一つお願いします。
   kumamoto raamen o hitotsu onegai shimasu

7. 請給我一份馬刺し。
   馬刺しを一つお願いします。
   basashi o hitotsu onegai shimasu

8. 請不要蔥。
   ネギ抜きでお願いします。
   negi nuki de onegai shimasu

9. 請少一點飯。
   ご飯少なめでお願いします。
   gohan sukuname de onegai shimasu

10. 請給我水。
    お水をください。
    omizu o kudasai

## 飲食限制

1. 我不吃生食。
   生ものは食べられません。
   namamono wa taberaremasen

2. 我不吃牛肉。
   牛肉は食べられません。
   gyuuniku wa taberaremasen

3. 我對花生過敏。
   ピーナッツアレルギーがあります。
   piinattsu arerugii ga arimasu

4. 這裡面有酒嗎？
   お酒が入っていますか。
   osake ga haitte imasu ka

5. 這會辣嗎？
   辛いですか。
   karai desu ka

## 結帳

1. 請結帳。
   お会計お願いします。
   okaikei onegai shimasu

2. 可以分開付嗎？
   別々で払えますか。
   betsu betsu de haraemasu ka

3. 一起付。
   一緒でお願いします。
   issho de onegai shimasu

4. 可以刷卡嗎？
   カードは使えますか。
   kaado wa tsukaemasu ka

5. 很好吃。
   おいしかったです。
   oishikatta desu

6. 謝謝招待。
   ごちそうさまでした。
   gochisousama deshita

## 常見店員問題

1. 何名様ですか。
   幾位？
   回答：一人です。二人です。

2. 店内ですか、お持ち帰りですか。
   內用還是外帶？
   回答：店内でお願いします。持ち帰りでお願いします。

3. ご注文はお決まりですか。
   決定要點什麼了嗎？
   回答：はい、これをお願いします。

4. お支払いは現金ですか、カードですか。
   現金還是刷卡？
   回答：カードでお願いします。

5. 袋はご利用ですか。
   需要袋子嗎？
   回答：いりません。お願いします。

## 帶長輩與小孩用餐

1. 我們有六大一小。
   大人六人と子ども一人です。
   otona rokunin to kodomo hitori desu

2. 全部可以坐在一起嗎？
   みんな一緒に座れますか。
   minna issho ni suwaremasu ka

3. 有兒童椅嗎？
   子ども用の椅子はありますか。
   kodomo you no isu wa arimasu ka

4. 有兒童餐嗎？
   お子様メニューはありますか。
   okosama menyuu wa arimasu ka

5. 可以給我們分食用的小盤子嗎？
   取り分け用のお皿をもらえますか。
   toriwake you no osara o moraemasu ka

6. 可以做不辣的嗎？
   辛くしないでできますか。
   karaku shinaide dekimasu ka

7. 請給我常溫水（不要冰）。
   常温の水をお願いします。
   jouon no mizu o onegai shimasu

8. 老人家牙齒不好，可以煮軟一點嗎？
   祖母は歯が弱いので、柔らかくできますか。
   sobo wa ha ga yowai node yawarakaku dekimasu ka

9. 可以先寫名字候位嗎？
   名前を書いて待てますか。
   namae o kaite matemasu ka

10. 要等多久？
    どのくらい待ちますか。
    dono kurai machimasu ka

## 各店招牌點餐

1. 草千里：請給我一份赤牛丼。
   あか牛丼を一つお願いします。
   akaushi don o hitotsu onegai shimasu

2. 草千里：請給我赤牛咖哩。
   あか牛カレーをお願いします。
   akaushi karee o onegai shimasu

3. ASO MILK FACTORY：請給我霜淇淋。
   ソフトクリームをください。
   sofuto kuriimu o kudasai

4. ASO MILK FACTORY：哪一個最受歡迎？
   一番人気はどれですか。
   ichiban ninki wa dore desu ka

5. 黑亭：請給我加蛋的拉麵。
   玉子入りラーメンをお願いします。
   tamago iri raamen o onegai shimasu

6. 黑亭：可以把叉燒分到另一個小盤嗎？
   チャーシューを別のお皿にもらえますか。
   chaashuu o betsu no osara ni moraemasu ka

7. 勝烈亭：請給我黑豬里脊豬排定食。
   黒豚ロースかつ定食をお願いします。
   kurobuta roosu katsu teishoku o onegai shimasu

8. 勝烈亭：可以再加一碗飯嗎？
   ご飯のおかわりはできますか。
   gohan no okawari wa dekimasu ka

9. 天ぷら たかお：請給我天婦羅定食。
   天ぷら定食をお願いします。
   tenpura teishoku o onegai shimasu

10. 城彩苑：請給我一個海膽可樂餅。
    うにコロッケを一つください。
    uni korokke o hitotsu kudasai

11. 久木野庵：請給我手工蕎麥麵。
    手打ちそばをお願いします。
    teuchi soba o onegai shimasu

12. 資さんうどん：請給我一份烏龍麵。
    うどんを一つお願いします。
    udon o hitotsu onegai shimasu

13. 一心堂：請給我三種泡芙。
    シュークリームを三種類ください。
    shuu kuriimu o sanshurui kudasai

14. SWISS：請給我草莓鮮奶油蛋糕。
    苺のショートケーキをください。
    ichigo no shooto keeki o kudasai

15. 請外帶。
    持ち帰りでお願いします。
    mochikaeri de onegai shimasu

16. 請幫我放保冷劑。
    保冷剤を入れてください。
    horeizai o irete kudasai

17. 這個常溫可以放多久？
    常温でどのくらい持ちますか。
    jouon de dono kurai mochimasu ka

## 練習

1. 看中文說日文：
   1. 我沒有預約。
   2. 有中文菜單嗎？
   3. 你推薦什麼？
   4. 請不要蔥。
   5. 請結帳。

2. 點餐模擬：
   你一個人進店，沒有預約，想吃熊本拉麵，不要蔥，刷卡結帳。
`,tA=`# 旅館溫泉與寄放行李

## 入住

1. 我想辦理入住。
   チェックインをお願いします。
   chekku in o onegai shimasu

2. 我有預約。
   予約しています。
   yoyaku shite imasu

3. 我的名字是 Jacky。
   名前は Jacky です。
   namae wa Jacky desu

4. 這是我的護照。
   パスポートです。
   pasupooto desu

5. 可以提前入住嗎？
   早めにチェックインできますか。
   hayame ni chekku in dekimasu ka

6. 可以延後退房嗎？
   レイトチェックアウトできますか。
   reito chekku auto dekimasu ka

7. 退房是幾點？
   チェックアウトは何時ですか。
   chekku auto wa nanji desu ka

## 寄放行李

1. 可以寄放行李嗎？
   荷物を預けられますか。
   nimotsu o azukeraremasu ka

2. 我想寄放到下午三點。
   午後三時まで預けたいです。
   gogo sanji made azuketai desu

3. 這是我的行李。
   これが私の荷物です。
   kore ga watashi no nimotsu desu

4. 我稍後會回來拿。
   あとで取りに来ます。
   ato de tori ni kimasu

5. 需要費用嗎？
   料金はかかりますか。
   ryoukin wa kakarimasu ka

## 房間問題

1. Wi-Fi 密碼是什麼？
   Wi-Fi のパスワードは何ですか。
   wai fai no pasuwaado wa nan desu ka

2. 房間鑰匙打不開。
   部屋の鍵が開きません。
   heya no kagi ga akimasen

3. 空調不會動。
   エアコンが動きません。
   eakon ga ugokimasen

4. 房間有點冷。
   部屋が少し寒いです。
   heya ga sukoshi samui desu

5. 房間有點熱。
   部屋が少し暑いです。
   heya ga sukoshi atsui desu

6. 可以換房間嗎？
   部屋を変えられますか。
   heya o kaerararemasu ka

## 溫泉

1. 溫泉在哪裡？
   温泉はどこですか。
   onsen wa doko desu ka

2. 使用時間是幾點到幾點？
   利用時間は何時から何時までですか。
   riyou jikan wa nanji kara nanji made desu ka

3. 需要預約嗎？
   予約が必要ですか。
   yoyaku ga hitsuyou desu ka

4. 可以刺青入浴嗎？
   タトゥーがあっても入れますか。
   tatoo ga atte mo hairemasu ka

5. 毛巾在哪裡？
   タオルはどこですか。
   taoru wa doko desu ka

6. 這裡可以拍照嗎？
   ここで写真を撮ってもいいですか。
   koko de shashin o totte mo ii desu ka

## 常見旅館人員問題

1. お名前をお願いします。
   請問姓名。
   回答：名前は Jacky です。

2. パスポートをお願いします。
   請出示護照。
   回答：はい、お願いします。

3. お支払いはどうされますか。
   請問怎麼付款？
   回答：カードでお願いします。現金でお願いします。

4. 朝食はご利用ですか。
   是否要使用早餐？
   回答：はい、お願いします。いいえ、大丈夫です。

5. ご説明してもよろしいですか。
   可以說明一下嗎？
   回答：はい、お願いします。ゆっくりお願いします。

## 包棟自炊別墅 CAN LI ASSO

1. 我們要入住整棟包棟別墅。
   貸切の一棟貸しに泊まります。
   kashikiri no ittou gashi ni tomarimasu

2. 廚房可以使用嗎？
   キッチンは使えますか。
   kicchin wa tsukaemasu ka

3. 有鍋子、餐具和瓦斯爐嗎？
   鍋や食器、コンロはありますか。
   nabe ya shokki konro wa arimasu ka

4. 垃圾要怎麼分類？
   ゴミはどう分けますか。
   gomi wa dou wakemasu ka

5. 垃圾要丟在哪裡？
   ゴミはどこに出しますか。
   gomi wa doko ni dashimasu ka

6. 可燃垃圾和寶特瓶要分開嗎？
   燃えるゴミとペットボトルは分けますか。
   moeru gomi to petto botoru wa wakemasu ka

7. 暖氣（空調）要怎麼開？
   暖房（エアコン）はどうつけますか。
   danbou eakon wa dou tsukemasu ka

8. 熱水（洗澡）要怎麼用？
   お風呂のお湯はどう使いますか。
   ofuro no oyu wa dou tsukaimasu ka

9. 車子要停在哪裡？
   車はどこに停めればいいですか。
   kuruma wa doko ni tomereba ii desu ka

10. 退房前需要整理什麼？
    チェックアウト前に何を片付けますか。
    chekku auto mae ni nani o katazukemasu ka

11. 鑰匙退房後要放哪裡？
    鍵はどこに返しますか。
    kagi wa doko ni kaeshimasu ka

## 商務飯店 REF 熊本

1. 停車場在哪裡？費用多少？
   駐車場はどこですか。料金はいくらですか。
   chuushajou wa doko desu ka. ryoukin wa ikura desu ka

2. 早餐是幾點到幾點？
   朝食は何時から何時までですか。
   choushoku wa nanji kara nanji made desu ka

3. 早餐在哪裡用？
   朝食はどこで食べますか。
   choushoku wa doko de tabemasu ka

4. 可以幫我們安排相鄰的房間嗎？
   隣同士の部屋にできますか。
   tonari doushi no heya ni dekimasu ka

5. 可以加一張嬰兒床（圍欄）嗎？
   ベビーベッドを一つ追加できますか。
   bebii beddo o hitotsu tsuika dekimasu ka

6. 可以借熨斗嗎？
   アイロンを借りられますか。
   airon o kariraremasu ka

7. 退房後可以寄放行李到中午嗎？
   チェックアウト後、昼まで荷物を預けられますか。
   chekku auto go hiru made nimotsu o azukeraremasu ka

8. 有到機場的接駁嗎？
   空港行きの送迎はありますか。
   kuukou yuki no sougei wa arimasu ka

## 練習

1. 看中文說日文：
   1. 我想辦理入住。
   2. 可以寄放行李嗎？
   3. Wi-Fi 密碼是什麼？
   4. 溫泉使用時間是幾點到幾點？
   5. 請慢一點說明。

2. 入住模擬：
   你到旅館櫃台，說有預約，出示護照，詢問退房時間、Wi-Fi 密碼、溫泉時間。

`,nA=`# 景點拍照購物與伴手禮

## 景點相關

1. 門票多少錢？
   入場料はいくらですか。
   nyuujouryou wa ikura desu ka

2. 可以刷卡嗎？
   カードは使えますか。
   kaado wa tsukaemasu ka

3. 現在開放嗎？
   今、入れますか。
   ima, hairemasu ka

4. 今天營業到幾點？
   今日は何時までですか。
   kyou wa nanji made desu ka

5. 洗手間在哪裡？
   トイレはどこですか。
   toire wa doko desu ka

6. 入口在哪裡？
   入口はどこですか。
   iriguchi wa doko desu ka

7. 出口在哪裡？
   出口はどこですか。
   deguchi wa doko desu ka

## 拍照

1. 可以拍照嗎？
   写真を撮ってもいいですか。
   shashin o totte mo ii desu ka

2. 可以幫我拍照嗎？
   写真を撮ってもらえますか。
   shashin o totte moraemasu ka

3. 請按這裡。
   ここを押してください。
   koko o oshite kudasai

4. 可以再拍一張嗎？
   もう一枚お願いできますか。
   mou ichimai onegai dekimasu ka

5. 謝謝，拍得很好。
   ありがとうございます。とてもいいです。
   arigatou gozaimasu. totemo ii desu

## 購物

1. 我想買伴手禮。
   お土産を買いたいです。
   omiyage o kaitai desu

2. 這個多少錢？
   これはいくらですか。
   kore wa ikura desu ka

3. 有小一點的嗎？
   もっと小さいものはありますか。
   motto chiisai mono wa arimasu ka

4. 有其他顏色嗎？
   他の色はありますか。
   hoka no iro wa arimasu ka

5. 可以試吃嗎？
   試食できますか。
   shishoku dekimasu ka

6. 保存期限到什麼時候？
   賞味期限はいつまでですか。
   shoumi kigen wa itsu made desu ka

7. 可以帶上飛機嗎？
   飛行機に持ち込めますか。
   hikouki ni mochikomemasu ka

8. 請包裝成禮物。
   プレゼント用に包んでください。
   purezento you ni tsutsunde kudasai

9. 不用袋子。
   袋はいりません。
   fukuro wa irimasen

10. 請給我袋子。
    袋をください。
    fukuro o kudasai

## 熊本相關詞

1. 熊本熊
   くまモン
   kumamon

2. 伴手禮
   お土産
   おみやげ

3. 明信片
   ポストカード
   posuto kaado

4. 地方限定
   ご当地限定
   ごとうちげんてい

5. 名產
   名物
   めいぶつ

## 常見店員問題

1. こちらでよろしいですか。
   是這個嗎？
   回答：はい、お願いします。

2. プレゼント用ですか。
   是送禮用嗎？
   回答：はい、プレゼント用です。いいえ、自分用です。

3. 袋はご利用ですか。
   需要袋子嗎？
   回答：お願いします。いりません。

4. レシートはご利用ですか。
   需要收據嗎？
   回答：お願いします。大丈夫です。

## 本次行程景點

1. 今天阿蘇火山口可以上去嗎？
   今日、阿蘇の火口は入れますか。
   kyou aso no kakou wa hairemasu ka

2. 火山口的管制現在是什麼狀況？
   火口規制はどうなっていますか。
   kakou kisei wa dou natte imasu ka

3. 草千里可以走到哪裡？
   草千里はどこまで歩けますか。
   kusasenri wa doko made arukemasu ka

4. 大觀峰的展望台往哪邊走？
   大観峰の展望所はどちらですか。
   daikanbou no tenboujo wa dochira desu ka

5. 我要買高千穗小火車的票。
   高千穂あまてらす鉄道の切符をください。
   takachiho amaterasu tetsudou no kippu o kudasai

6. 大人四張、小孩一張。
   大人四枚、子ども一枚お願いします。
   otona yonmai kodomo ichimai onegai shimasu

7. 下一班幾點？還有位子嗎？
   次は何時ですか。席はありますか。
   tsugi wa nanji desu ka. seki wa arimasu ka

8. 高千穗峽的步道從哪裡開始走？
   高千穂峡の遊歩道はどこからですか。
   takachiho kyou no yuuhodou wa doko kara desu ka

9. 真名井瀑布在哪裡？
   真名井の滝はどこですか。
   manai no taki wa doko desu ka

10. 白川水源可以裝水嗎？
    白川水源で水を汲んでもいいですか。
    shirakawa suigen de mizu o kunde mo ii desu ka

11. 熊本城有電梯嗎？（長輩需要）
    熊本城にエレベーターはありますか。
    kumamotojou ni erebeetaa wa arimasu ka

12. 可以借輪椅嗎？
    車椅子を借りられますか。
    kurumaisu o kariraremasu ka

13. 推嬰兒車可以進去嗎？
    ベビーカーで入れますか。
    bebii kaa de hairemasu ka

14. 水前寺成趣園裡可以喝抹茶嗎？
    水前寺成趣園で抹茶を飲めますか。
    suizenji joujuen de matcha o nomemasu ka

15. 鍋ヶ滝需要事先預約嗎？
    鍋ヶ滝は予約が必要ですか。
    nabegataki wa yoyaku ga hitsuyou desu ka

16. 我已經在網路上預約了。
    ネットで予約しました。
    netto de yoyaku shimashita

17. 全部走完大概要多久？
    全部回るのにどのくらいかかりますか。
    zenbu mawaru noni dono kurai kakarimasu ka

18. 這裡有適合長輩走的路線嗎？
    年配者でも歩きやすい道はありますか。
    nenpaisha demo arukiyasui michi wa arimasu ka

## 火山管制與改道（2026/7 阿蘇 Lv.2）

1. 今天火山口可以上去嗎？
   今日、火口は入れますか。
   kyou, kakou wa hairemasu ka

2. 上火山口的路封閉了嗎？
   火口までの道は通行止めですか。
   kakou made no michi wa tsuukou dome desu ka

3. 火山口現在禁止進入嗎？
   火口は今、立入禁止ですか。
   kakou wa ima, tachiiri kinshi desu ka

4. 砂千里ヶ浜現在封閉嗎？
   砂千里ヶ浜は今、立入禁止ですか。
   sunasenri ga hama wa ima, tachiiri kinshi desu ka

5. 草千里可以去嗎？
   草千里には行けますか。
   kusasenri niwa ikemasu ka

6. 有沒有別條路（改道）？
   迂回路はありますか。
   ukairo wa arimasu ka

7. 因為火山警戒，今天去哪裡比較好？
   火山の警戒で、今日はどこがおすすめですか。
   kazan no keikai de, kyou wa doko ga osusume desu ka

8. ASO MILK FACTORY 怎麼走？
   アソミルクファクトリーまではどう行きますか。
   aso miruku fakutorii made wa dou ikimasu ka

9. 火山的警戒等級現在是多少？
   噴火警戒レベルは今いくつですか。
   funka keikai reberu wa ima ikutsu desu ka

10. 大觀峰看得到嗎？（會不會起霧）
    大観峰は見えますか。霧はどうですか。
    daikanbou wa miemasu ka. kiri wa dou desu ka

## 練習

1. 看中文說日文：
   1. 門票多少錢？
   2. 可以幫我拍照嗎？
   3. 我想買伴手禮。
   4. 保存期限到什麼時候？
   5. 請包裝成禮物。

2. 購物模擬：
   你在城彩苑買熊本熊商品，問價格、是否有小一點的、是否能刷卡、是否能包裝。

`,aA=`# 突發狀況與求助

## 迷路

1. 我迷路了。
   道に迷いました。
   michi ni mayoimashita

2. 我想回熊本車站。
   熊本駅に戻りたいです。
   kumamoto eki ni modoritai desu

3. 這裡是哪裡？
   ここはどこですか。
   koko wa doko desu ka

4. 請幫我看一下地圖。
   地図を見てもらえますか。
   chizu o mite moraemasu ka

5. 我可以怎麼去這裡？
   ここへはどう行けばいいですか。
   koko e wa dou ikeba ii desu ka

## 遺失物

1. 我弄丟了手機。
   スマホをなくしました。
   sumaho o nakushimashita

2. 我弄丟了錢包。
   財布をなくしました。
   saifu o nakushimashita

3. 我弄丟了護照。
   パスポートをなくしました。
   pasupooto o nakushimashita

4. 我忘在車上了。
   車内に忘れました。
   shanai ni wasuremashita

5. 遺失物中心在哪裡？
   遺失物センターはどこですか。
   ishitsubutsu sentaa wa doko desu ka

6. 可以幫我聯絡警察嗎？
   警察に連絡してもらえますか。
   keisatsu ni renraku shite moraemasu ka

## 身體不適

1. 我不舒服。
   体調が悪いです。
   taichou ga warui desu

2. 我肚子痛。
   お腹が痛いです。
   onaka ga itai desu

3. 我頭痛。
   頭が痛いです。
   atama ga itai desu

4. 我想去藥局。
   薬局に行きたいです。
   yakkyoku ni ikitai desu

5. 我想去醫院。
   病院に行きたいです。
   byouin ni ikitai desu

6. 請叫救護車。
   救急車を呼んでください。
   kyuukyuusha o yonde kudasai

## 緊急

1. 請幫幫我。
   助けてください。
   tasukete kudasai

2. 這是緊急狀況。
   緊急です。
   kinkyuu desu

3. 請報警。
   警察を呼んでください。
   keisatsu o yonde kudasai

4. 我需要翻譯。
   通訳が必要です。
   tsuuyaku ga hitsuyou desu

5. 請聯絡台灣的家人。
   台湾の家族に連絡してください。
   taiwan no kazoku ni renraku shite kudasai

## 聽不懂時

1. 我聽不懂。
   聞き取れません。
   kikitoremasen

2. 請再說一次。
   もう一度お願いします。
   mou ichido onegai shimasu

3. 請慢一點。
   ゆっくりお願いします。
   yukkuri onegai shimasu

4. 請用簡單的日文。
   簡単な日本語でお願いします。
   kantan na nihongo de onegai shimasu

5. 可以寫在這裡嗎？
   ここに書いてもらえますか。
   koko ni kaite moraemasu ka

## 練習

1. 看中文說日文：
   1. 我迷路了。
   2. 我弄丟了錢包。
   3. 我不舒服。
   4. 請叫救護車。
   5. 請用簡單的日文。

2. 突發模擬：
   你在車站發現手機不見了，向站務員說明手機遺失、可能忘在車上、請對方幫你找遺失物中心。

`,iA=`# 測驗與角色扮演腳本

## A. 中文轉日文

請遮住答案，3 秒內說出日文。

1. 不好意思。
   すみません。

2. 請再說一次。
   もう一度お願いします。

3. 請慢一點。
   ゆっくりお願いします。

4. 我想去熊本城。
   熊本城に行きたいです。

5. 這班巴士到熊本機場嗎？
   このバスは熊本空港に行きますか。

6. 可以用信用卡嗎？
   クレジットカードは使えますか。

7. 有中文菜單嗎？
   中国語のメニューはありますか。

8. 你推薦什麼？
   おすすめは何ですか。

9. 請結帳。
   お会計お願いします。

10. 可以寄放行李嗎？
    荷物を預けられますか。

11. Wi-Fi 密碼是什麼？
    Wi-Fi のパスワードは何ですか。

12. 溫泉在哪裡？
    温泉はどこですか。

13. 可以幫我拍照嗎？
    写真を撮ってもらえますか。

14. 保存期限到什麼時候？
    賞味期限はいつまでですか。

15. 我迷路了。
    道に迷いました。

16. 我弄丟了手機。
    スマホをなくしました。

17. 我不舒服。
    体調が悪いです。

18. 請叫救護車。
    救急車を呼んでください。

19. 請寫下來。
    書いてもらえますか。

20. 我日文不太好。
    日本語があまり上手ではありません。

## B. 聽到這句時，該怎麼回答

1. 何名様ですか。
   一人です。二人です。

2. 店内ですか、お持ち帰りですか。
   店内でお願いします。持ち帰りでお願いします。

3. ご注文はお決まりですか。
   はい、これをお願いします。

4. お支払いは現金ですか、カードですか。
   カードでお願いします。現金でお願いします。

5. パスポートをお願いします。
   はい、お願いします。

6. 袋はご利用ですか。
   いりません。お願いします。

## C. 角色扮演 1：抵達熊本

你要完成：

1. 問巴士是否到熊本車站。
2. 問車資。
3. 問在哪裡下車。
4. 下車前確認是不是熊本車站。

可用句：

1. このバスは熊本駅に行きますか。
2. 運賃はいくらですか。
3. どこで降りますか。
4. ここは熊本駅ですか。

## D. 角色扮演 2：餐廳吃熊本拉麵

你要完成：

1. 表示一位。
2. 問有沒有中文菜單。
3. 問推薦。
4. 點熊本拉麵，不要蔥。
5. 刷卡結帳。

可用句：

1. 一人です。
2. 中国語のメニューはありますか。
3. おすすめは何ですか。
4. 熊本ラーメンを一つお願いします。ネギ抜きでお願いします。
5. カードでお願いします。

## E. 角色扮演 3：旅館入住

你要完成：

1. 說要辦理入住。
2. 說有預約。
3. 出示護照。
4. 問 Wi-Fi 密碼。
5. 問溫泉時間。

可用句：

1. チェックインをお願いします。
2. 予約しています。
3. パスポートです。
4. Wi-Fi のパスワードは何ですか。
5. 温泉の利用時間は何時から何時までですか。

## F. 角色扮演 4：購物買伴手禮

你要完成：

1. 問價格。
2. 問保存期限。
3. 問能不能帶上飛機。
4. 請包裝成禮物。
5. 說不需要袋子。

可用句：

1. これはいくらですか。
2. 賞味期限はいつまでですか。
3. 飛行機に持ち込めますか。
4. プレゼント用に包んでください。
5. 袋はいりません。

## G. 角色扮演 5：手機遺失

你要完成：

1. 說手機不見。
2. 說可能忘在車上。
3. 問遺失物中心在哪裡。
4. 請對方寫下來。

可用句：

1. スマホをなくしました。
2. 車内に忘れたかもしれません。
3. 遺失物センターはどこですか。
4. ここに書いてもらえますか。

## H. 畢業檢核

你可以準備出發的最低標準：

1. 01 的急救句可以不看文字說出 10 句。
2. 02 到 06 每份文件至少能說出 5 句。
3. 07 的 A 測驗答對 16 題以上。
4. 5 個角色扮演都能完成，不必文法完美。
5. 卡住時能馬上說：
   すみません。日本語があまり分かりません。ゆっくりお願いします。

`,sA=`# 每日口說打卡表

## 使用方法

每天只做三件事：

1. 唸 20 句。
2. 錄音 1 次。
3. 遮住答案測驗 10 句。

分數不用追求滿分，只要確認「旅行現場能不能講出來」。

## 打分方式

0 分：完全說不出來。
1 分：看文字才說得出來。
2 分：可以慢慢說出來。
3 分：3 秒內自然說出來。

## 第 1 天

主題：生存句

1. すみません。
2. ありがとうございます。
3. もう一度お願いします。
4. ゆっくりお願いします。
5. 書いてもらえますか。

今日分數：

1. 句子流暢度：
2. 聽懂能力：
3. 卡住時恢復能力：

## 第 2 天

主題：交通

1. 熊本城に行きたいです。
2. このバスは熊本空港に行きますか。
3. どこで降りますか。
4. どのくらいかかりますか。
5. ICカードは使えますか。

今日分數：

1. 句子流暢度：
2. 聽懂能力：
3. 卡住時恢復能力：

## 第 3 天

主題：餐廳

1. 一人です。
2. 中国語のメニューはありますか。
3. おすすめは何ですか。
4. これにします。
5. お会計お願いします。

今日分數：

1. 句子流暢度：
2. 聽懂能力：
3. 卡住時恢復能力：

## 第 4 天

主題：旅館與溫泉

1. チェックインをお願いします。
2. 予約しています。
3. 荷物を預けられますか。
4. Wi-Fi のパスワードは何ですか。
5. 温泉はどこですか。

今日分數：

1. 句子流暢度：
2. 聽懂能力：
3. 卡住時恢復能力：

## 第 5 天

主題：景點與購物

1. 入場料はいくらですか。
2. 写真を撮ってもらえますか。
3. お土産を買いたいです。
4. 賞味期限はいつまでですか。
5. 袋はいりません。

今日分數：

1. 句子流暢度：
2. 聽懂能力：
3. 卡住時恢復能力：

## 第 6 天

主題：突發狀況

1. 道に迷いました。
2. スマホをなくしました。
3. 体調が悪いです。
4. 救急車を呼んでください。
5. 簡単な日本語でお願いします。

今日分數：

1. 句子流暢度：
2. 聽懂能力：
3. 卡住時恢復能力：

## 第 7 天

主題：總複習

任務：

1. 完成 07 的 A 測驗。
2. 完成 5 個角色扮演。
3. 把低於 2 分的句子重練 5 次。

畢業分數：

1. 20 題測驗答對題數：
2. 角色扮演完成數：
3. 最不熟的 5 句：
4. 出發前要放到手機備忘錄的 10 句：

`,lA=`# 熊本旅行手機急救小抄

## 最常用 20 句

1. 不好意思。
   すみません。

2. 謝謝。
   ありがとうございます。

3. 請再說一次。
   もう一度お願いします。

4. 請慢一點。
   ゆっくりお願いします。

5. 請寫下來。
   書いてもらえますか。

6. 我不太懂日文。
   日本語があまり分かりません。

7. 英文或中文可以嗎？
   英語か中国語は大丈夫ですか。

8. 我想去這裡。
   ここに行きたいです。

9. 請到這裡。
   ここまでお願いします。

10. 這裡可以走路去嗎？
    ここから歩いて行けますか。

11. 大概要多久？
    どのくらいかかりますか。

12. 這個請給我。
    これをください。

13. 你推薦什麼？
    おすすめは何ですか。

14. 請結帳。
    お会計お願いします。

15. 可以刷卡嗎？
    カードは使えますか。

16. 可以寄放行李嗎？
    荷物を預けられますか。

17. 洗手間在哪裡？
    トイレはどこですか。

18. 我迷路了。
    道に迷いました。

19. 我弄丟了手機。
    スマホをなくしました。

20. 我不舒服。
    体調が悪いです。

## 替換用詞

1. 熊本車站
   熊本駅

2. 熊本機場
   熊本空港

3. 熊本城
   熊本城

4. 水前寺成趣園
   水前寺成趣園

5. 城彩苑
   城彩苑

6. 阿蘇
   阿蘇

7. 黑川溫泉
   黒川温泉

8. 手機
   スマホ

9. 錢包
   財布

10. 護照
    パスポート

## 萬用替換句

1. 我想去 X。
   X に行きたいです。

2. 請到 X。
   X までお願いします。

3. 我想買 X。
   X を買いたいです。

4. 我想吃 X。
   X を食べたいです。

5. 我弄丟了 X。
   X をなくしました。

6. X 在哪裡？
   X はどこですか。

## 緊急顯示給對方看

1. 我不太會說日文，請用簡單日文或寫下來。
   日本語があまり話せません。簡単な日本語で、または書いてお願いします。

2. 我迷路了，想回飯店或車站。
   道に迷いました。ホテルか駅に戻りたいです。

3. 我的手機不見了，可能忘在車上。
   スマホをなくしました。車内に忘れたかもしれません。

4. 我身體不舒服，需要幫忙。
   体調が悪いです。助けてください。

`,oA=`# 不熟單字本

## 複習方式

1. 先遮住中文，看日文能不能想起意思。
2. 再遮住日文，看中文能不能說出日文。
3. 最後讀例句，確認自己會在情境中使用。

## 單字

| 日文 | 讀音 | 中文 | 用法重點 | 例句 | 複習狀態 |
| --- | --- | --- | --- | --- | --- |
| せっかく | sekkaku | 難得、特地、好不容易 | 常用在「既然難得有機會，就做某事」或「特地做了某事」 | せっかく熊本に来たので、馬刺しを食べたいです。<br>難得來到熊本，所以想吃馬肉刺身。 | 不熟 |
`,rA=`# 餐廳食材餐點與方便素・幼兒對照

> 目標：無飲食限制者、方便素者（不吃到肉本身即可，海鮮蛋奶可依個人接受度）、一歲幼兒，三種人都能在每間店點到吃得到、吃得好的餐點。進店前先看這頁，避免坐下後不會點。

## 通用：方便素與幼兒點餐必備句

1. 這個有放肉嗎？
   これはお肉が入っていますか。
   kore wa oniku ga haitte imasu ka

2. 可以做成不放肉嗎？
   お肉なしでできますか。
   oniku nashi de dekimasu ka

3. 可以把肉夾到另一個小盤嗎？（我們挑著吃）
   お肉を別のお皿にしてもらえますか。
   oniku o betsu no osara ni shite moraemasu ka

4. 高湯裡有放魚或肉嗎？
   出汁に魚やお肉は入っていますか。
   dashi ni sakana ya oniku wa haitte imasu ka

5. 有不使用肉的餐點嗎？（蔬菜、蛋、豆腐、海鮮可以）
   お肉を使わない料理はありますか。
   oniku o tsukawanai ryouri wa arimasu ka

6. 有一歲小孩，可以做不辣、清淡一點嗎？
   一歳の子がいるので、辛くなく薄味にできますか。
   issai no ko ga iru node, karaku naku usuaji ni dekimasu ka

7. 請給我們分食用的小盤子和小湯匙。
   取り分け用の小さいお皿とスプーンをください。
   toriwake you no chiisai osara to supuun o kudasai

8. 可以給小孩一點白飯嗎？
   子どもに白ご飯を少しもらえますか。
   kodomo ni shiro gohan o sukoshi moraemasu ka

9. 麵可以幫忙剪短、煮軟一點嗎？
   麺を短く切って、柔らかくしてもらえますか。
   men o mijikaku kitte, yawarakaku shite moraemasu ka

10. 這個一歲小孩可以吃嗎？
    これは一歳の子でも食べられますか。
    kore wa issai no ko demo taberaremasu ka

## 食材關鍵字（菜單上看到就懂）

1. 肉（總稱）
   肉 / お肉
   にく / おにく

2. 牛肉
   牛肉
   ぎゅうにく

3. 豬肉
   豚肉
   ぶたにく

4. 雞肉
   鶏肉
   とりにく

5. 馬肉
   馬肉
   ばにく

6. 魚・海鮮
   魚 / 海鮮
   さかな / かいせん

7. 蛋
   卵
   たまご

8. 豆腐
   豆腐
   とうふ

9. 蔬菜
   野菜
   やさい

10. 白飯
    ご飯
    ごはん

11. 高湯（多含柴魚）
    出汁
    だし

12. 無肉
    肉なし
    にくなし

13. 辣
    辛い
    からい

## 草千里 Green Park / GRASS LAND（赤牛丼）

1. 招牌：赤牛丼（也有赤牛咖哩、霜淇淋）
   あか牛丼をください。
   akaushi don o kudasai
   食材：あか牛（牛肉）、ご飯、卵黄、ねぎ。亦有あか牛カレー、ソフトクリーム。

2. 方便素：牛肉夾到小盤，吃飯＋沙拉＋味噌湯；或點高菜飯、白飯
   あか牛を別のお皿にして、ご飯とサラダをお願いします。
   akaushi o betsu no osara ni shite, gohan to sarada o onegai shimasu
   方便素：把牛肉挑給別人；高菜飯、白飯、沙拉、霜淇淋皆可。カレー含肉湯，可接受者把肉塊挑開。

3. 幼兒（1歲）：白飯、調淡味噌湯、霜淇淋少量
   子どもに白ご飯と、薄めの味噌汁をお願いします。
   kodomo ni shiro gohan to, usume no miso shiru o onegai shimasu
   幼兒：白飯加少量軟牛肉（可）、味噌湯調淡、霜淇淋少量；避免辣咖哩。

## ASO MILK FACTORY（披薩・義大利麵・乳製品）

1. 招牌：起司披薩、義大利麵、乳製品甜點
   ピザかパスタと、ソフトクリームをください。
   piza ka pasuta to, sofuto kuriimu o kudasai
   食材：チーズ、牛乳、小麦、野菜。霜淇淋、優格、布丁、年輪蛋糕（ASOMILKUCHEN）。

2. 方便素：瑪格麗特起司披薩、蔬菜義大利麵、乳製品甜點最容易避肉
   お肉なしの、チーズだけのピザはありますか。
   oniku nashi no, chiizu dake no piza wa arimasu ka
   方便素：マルゲリータ（起司番茄）、野菜パスタ、起司料理、乳製品甜點皆無肉；確認義大利麵醬是否含肉末。

3. 幼兒（1歲）：起司披薩切小塊、優格、布丁、溫牛奶
   子どもに取り分けるので、小さく切ってもらえますか。
   kodomo ni toriwakeru node, chiisaku kitte moraemasu ka
   幼兒：披薩切小塊、優格、布丁、溫牛奶都適合一歲；甜點分小份。

## 山麓キッチン（燒肉・Day1晚餐備案）

1. 招牌：阿蘇赤牛燒肉、牛舌、牛五花
   あか牛の焼肉の盛り合わせをください。
   akaushi no yakiniku no moriawase o kudasai
   食材：牛肉（あか牛、牛舌、牛五花）、たれ（醬汁可能含魚介）。

2. 方便素：以烤野菜、白飯、豆腐、味噌湯、沙拉為主；肉請別人代烤
   焼き野菜とご飯、サラダをお願いします。たれにお肉は入っていますか。
   yaki yasai to gohan, sarada o onegai shimasu. tare ni oniku wa haitte imasu ka
   方便素：燒肉店主餐是肉，方便素吃烤野菜、白飯、豆腐、味噌湯、沙拉；醬汁可能含肉魚高湯，介意者沾鹽。

3. 幼兒（1歲）：不沾醬烤軟的野菜、白飯、玉子、豆腐
   子どもに、たれなしで焼いた野菜をください。
   kodomo ni, tare nashi de yaita yasai o kudasai
   幼兒：要求不沾醬、烤軟野菜與白飯，放涼切小塊；避免燙與辛い。

## 黑亭拉麵（玉子入りラーメン）

1. 招牌：玉子入りラーメン（黑蒜油豚骨＋蛋）
   玉子入りラーメンをお願いします。
   tamago iri raamen o onegai shimasu
   食材：豚骨スープ（肉湯）、麺、チャーシュー（豬肉）、玉子、黑蒜油、ねぎ。

2. 方便素：湯底是豚骨（肉湯）。能接受肉湯者吃麺＋玉子，叉燒夾出；完全忌肉湯者這間較難
   チャーシューを別のお皿にしてもらえますか。
   chaashuu o betsu no osara ni shite moraemasu ka
   方便素提醒：拉麵湯為豚骨高湯（肉）。可接受者挑出叉燒即可；完全不沾肉湯者，建議此餐改吃飯類或到別處。

3. 幼兒（1歲）：麺剪短煮軟、半顆玉子、湯少量（偏鹹）
   麺を短く切って、スープは少なめにしてもらえますか。
   men o mijikaku kitte, suupu wa sukuname ni shite moraemasu ka
   幼兒：麺剪短、半顆蛋為主、湯只沾一點（鈉高勿多喝）。

## 勝烈亭 とんかつ（豬排店・方便素重點解法）

1. 招牌：黑豬里脊豬排定食
   黒豚ロースかつ定食をお願いします。
   kurobuta roosu katsu teishoku o onegai shimasu
   食材：豬里脊、パン粉、キャベツ（高麗菜）、ご飯、味噌汁、漬物。

2. 方便素（重點）：豬排店若只去掉豬排，會只剩高麗菜＋飯。改點炸蝦或炸魚定食（海鮮非紅肉）
   とんかつではなく、エビフライ定食はありますか。
   tonkatsu dewa naku, ebi furai teishoku wa arimasu ka
   方便素解法：改點炸蝦／炸魚定食（附飯、高麗菜、味噌湯就吃得飽），或請店家把豬排換成炸蝦；完全不吃海鮮者建議該餐改別家。

3. 幼兒（1歲）：白飯、調淡味噌湯、高麗菜切碎、炸蝦去殼去衣取內裏一點
   子どもに白ご飯と、薄味の味噌汁をください。
   kodomo ni shiro gohan to, usuaji no miso shiru o kudasai
   幼兒：白飯＋淡味噌湯＋切碎高麗菜；炸蝦去殼去酥皮取裡面一點點，避免油與鹽過量。

## 天ぷら たかお（天婦羅定食）

1. 招牌：天婦羅定食（炸蝦、魚、野菜）
   天ぷら定食をお願いします。
   tenpura teishoku o onegai shimasu
   食材：海老、魚、野菜天婦羅、衣（小麦）、天つゆ（魚高湯）、ご飯、味噌汁。

2. 方便素：天婦羅多為海鮮與蔬菜（非肉），可點全蔬菜天婦羅，沾鹽避魚高湯
   野菜だけの天ぷらはできますか。天つゆの代わりに塩をください。
   yasai dake no tenpura wa dekimasu ka. tentsuyu no kawari ni shio o kudasai
   方便素：野菜天婦羅（地瓜、南瓜、香菇、茄子）全無肉；介意魚高湯者改沾鹽；可吃海鮮者加炸蝦。

3. 幼兒（1歲）：野菜天婦羅去酥皮取軟內、白飯、淡味噌湯
   子どもに、野菜の天ぷらの中身を少しと、白ご飯をください。
   kodomo ni, yasai no tenpura no nakami o sukoshi to, shiro gohan o kudasai
   幼兒：南瓜、地瓜天婦羅去衣取軟內，白飯、淡味噌湯；炸物給少量。

## 城彩苑（散步小吃）

1. 招牌：海膽可樂餅、馬肉可樂餅、熊本熊大判燒、阿蘇布丁、霜淇淋
   うにコロッケと、大判焼きをください。
   uni korokke to, ooban yaki o kudasai
   食材：海膽可樂餅（海鮮）、馬肉可樂餅（馬肉）、紅豆／卡士達大判燒、布丁、霜淇淋。

2. 方便素：避開馬肉可樂餅；紅豆／卡士達大判燒、布丁、霜淇淋皆無肉
   これはお肉が入っていますか。お肉なしのものはどれですか。
   kore wa oniku ga haitte imasu ka. oniku nashi no mono wa dore desu ka
   方便素：紅豆／卡士達大判燒、布丁、霜淇淋無肉；海膽可樂餅是海鮮（非紅肉）；馬肉可樂餅請避開。

3. 幼兒（1歲）：阿蘇布丁、霜淇淋少量、卡士達大判燒撕小塊
   子どもに、プリンかソフトクリームを少しください。
   kodomo ni, purin ka sofuto kuriimu o sukoshi kudasai
   幼兒：布丁、霜淇淋少量、大判燒撕小塊放涼；炸物與海膽不建議給一歲。

## 馬刺・馬肉鄉土料理店（馬刺店）

1. 招牌：馬刺し（馬肉生魚片）
   馬刺しを一人前ください。
   basashi o ichininmae kudasai
   食材：生馬肉、醤油、にんにく、しょうが。屬生肉料理。

2. 方便素：點無馬肉的定食配菜，白飯、味噌湯、玉子焼き、煮物、漬物、野菜
   馬肉以外の、野菜や卵の料理はありますか。
   baniku igai no, yasai ya tamago no ryouri wa arimasu ka
   方便素：請店家給無馬肉定食（白飯、味噌湯、玉子焼き、煮物、漬物）；馬刺、馬肉料理避開。

3. 幼兒（1歲）：絕對不給生馬刺；白飯、玉子焼き、豆腐、淡味噌湯、煮軟野菜
   子どもには生のお肉はあげません。白ご飯と卵焼きをください。
   kodomo niwa nama no oniku wa agemasen. shiro gohan to tamago yaki o kudasai
   幼兒：生肉（馬刺）一歲不可。以白飯、玉子焼き、豆腐、煮物為主，調淡切小。

## 久木野庵（手工蕎麥麵）

1. 招牌：手打ちそば（手工蕎麥麵）
   手打ちそばをお願いします。
   teuchi soba o onegai shimasu
   食材：そば（蕎麦粉）、つゆ（柴魚高湯）、ねぎ、わさび、天ぷら。

2. 方便素：蕎麥麵本身無肉。つゆ多含魚高湯，介意者問昆布つゆ或少沾，配野菜天婦羅
   ざるそばはお肉なしですか。つゆに魚は入っていますか。
   zaru soba wa oniku nashi desu ka. tsuyu ni sakana wa haitte imasu ka
   方便素：ざるそば（冷蕎麥）無肉；つゆ含柴魚，介意魚者問昆布つゆ或只沾少量；加野菜天婦羅。

3. 幼兒（1歲）：蕎麥首次食用注意過敏，保守可改烏龍麵，剪短煮軟
   子どもにうどんはありますか。麺を短く切ってください。
   kodomo ni udon wa arimasu ka. men o mijikaku kitte kudasai
   幼兒：留意蕎麦過敏（第一次少量觀察），保守可改うどん；麺剪短煮軟、つゆ稀釋少量。

## やま康（高森・赤牛丼）

1. 招牌：赤牛丼／赤牛定食
   あか牛丼をください。
   akaushi don o kudasai
   食材：あか牛（牛肉）、ご飯、たれ、温泉卵、味噌汁。

2. 方便素：牛肉夾到小盤，吃飯＋温泉卵＋味噌湯＋漬物
   あか牛を別のお皿にして、ご飯と温泉卵をお願いします。
   akaushi o betsu no osara ni shite, gohan to onsen tamago o onegai shimasu
   方便素：牛肉夾給別人，白飯、温泉卵、味噌湯、漬物可吃；たれ含肉汁，介意者請白飯另上。

3. 幼兒（1歲）：白飯、温泉卵、淡味噌湯、少量軟牛肉
   子どもに白ご飯と温泉卵、薄味の味噌汁をください。
   kodomo ni shiro gohan to onsen tamago, usuaji no miso shiru o kudasai
   幼兒：白飯＋温泉卵＋淡味噌湯，牛肉給軟的一小塊；避免濃醬。

## 資さんうどん（宵夜備案）

1. 招牌：烏龍麵、丼飯、關東煮
   かけうどんを一つお願いします。
   kake udon o hitotsu onegai shimasu
   食材：うどん、だし（柴魚昆布）、ねぎ、天かす；另有丼飯、おでん。

2. 方便素：素うどん、わかめうどん、ごぼう天うどん（牛蒡）等無肉；だし含魚，介意者斟酌
   お肉なしのうどんはどれですか。
   oniku nashi no udon wa dore desu ka
   方便素：かけ／わかめ／ごぼう天／月見うどん多無肉（だし含魚）；避開肉うどん、カツ丼。

3. 幼兒（1歲）：烏龍麵剪短、だし稀釋、加半顆蛋（月見）
   子どもに、うどんを短く切って薄味にしてください。
   kodomo ni, udon o mijikaku kitte usuaji ni shite kudasai
   幼兒：うどん剪短煮軟、だし稀釋、加半顆蛋；少天かす與蔥。

## MERUKORO（麵包・車上補給）

1. 招牌：可頌、鮮乳夾心包、無花果核桃歐包
   おすすめのパンはどれですか。
   osusume no pan wa dore desu ka
   食材：小麦、バター、牛乳、果乾、堅果；亦有熱咖啡。

2. 方便素：選原味、果乾、堅果、起司、奶油類；避開火腿、培根、明太子等肉魚餡
   お肉や魚が入っていないパンはどれですか。
   oniku ya sakana ga haitte inai pan wa dore desu ka
   方便素：可頌、奶油丹麥、紅豆、果乾、堅果、起司麵包無肉；避開ハム、ベーコン、ソーセージ、明太子。

3. 幼兒（1歲）：原味軟麵包、牛奶夾心撕小塊
   子どもに、やわらかいプレーンのパンをください。
   kodomo ni, yawarakai pureen no pan o kudasai
   幼兒：原味軟麵包、牛奶夾心撕小塊；堅果整顆與含蜂蜜者避免給一歲。

## 練習

1. 看中文說日文：
   1. 這個有放肉嗎？
   2. 可以把肉夾到另一個小盤嗎？
   3. 不是豬排，有炸蝦定食嗎？
   4. 高湯裡有魚或肉嗎？
   5. 請給小孩白飯和淡味噌湯。

2. 點餐模擬：
   一桌六大一小，其中一位方便素、一位是一歲小孩。請在勝烈亭（豬排店）替三種人各點一份吃得到的餐。
`,uA=`中文提示	日文	假名或提示
不好意思。	すみません。	sumimasen
謝謝。	ありがとうございます。	arigatou gozaimasu
請再說一次。	もう一度お願いします。	mou ichido onegai shimasu
請慢一點。	ゆっくりお願いします。	yukkuri onegai shimasu
請寫下來。	書いてもらえますか。	kaite moraemasu ka
我不太懂日文。	日本語があまり分かりません。	nihongo ga amari wakarimasen
英文或中文可以嗎？	英語か中国語は大丈夫ですか。	eigo ka chuugokugo wa daijoubu desu ka
我想去熊本城。	熊本城に行きたいです。	kumamotojou ni ikitai desu
我想去熊本車站。	熊本駅に行きたいです。	kumamoto eki ni ikitai desu
這班巴士到熊本機場嗎？	このバスは熊本空港に行きますか。	kono basu wa kumamoto kuukou ni ikimasu ka
在哪裡下車？	どこで降りますか。	doko de orimasu ka
大概要多久？	どのくらいかかりますか。	dono kurai kakarimasu ka
可以用交通卡嗎？	ICカードは使えますか。	ai shii kaado wa tsukaemasu ka
請到這裡。	ここまでお願いします。	koko made onegai shimasu
請給我菜單。	メニューをください。	menyuu o kudasai
有中文菜單嗎？	中国語のメニューはありますか。	chuugokugo no menyuu wa arimasu ka
你推薦什麼？	おすすめは何ですか。	osusume wa nan desu ka
我要這個。	これにします。	kore ni shimasu
請給我一份熊本拉麵。	熊本ラーメンを一つお願いします。	kumamoto raamen o hitotsu onegai shimasu
請不要蔥。	ネギ抜きでお願いします。	negi nuki de onegai shimasu
請結帳。	お会計お願いします。	okaikei onegai shimasu
可以刷卡嗎？	カードは使えますか。	kaado wa tsukaemasu ka
很好吃。	おいしかったです。	oishikatta desu
我想辦理入住。	チェックインをお願いします。	chekku in o onegai shimasu
我有預約。	予約しています。	yoyaku shite imasu
這是我的護照。	パスポートです。	pasupooto desu
可以寄放行李嗎？	荷物を預けられますか。	nimotsu o azukeraremasu ka
Wi-Fi 密碼是什麼？	Wi-Fi のパスワードは何ですか。	wai fai no pasuwaado wa nan desu ka
溫泉在哪裡？	温泉はどこですか。	onsen wa doko desu ka
使用時間是幾點到幾點？	利用時間は何時から何時までですか。	riyou jikan wa nanji kara nanji made desu ka
門票多少錢？	入場料はいくらですか。	nyuujouryou wa ikura desu ka
可以幫我拍照嗎？	写真を撮ってもらえますか。	shashin o totte moraemasu ka
我想買伴手禮。	お土産を買いたいです。	omiyage o kaitai desu
保存期限到什麼時候？	賞味期限はいつまでですか。	shoumi kigen wa itsu made desu ka
請包裝成禮物。	プレゼント用に包んでください。	purezento you ni tsutsunde kudasai
不用袋子。	袋はいりません。	fukuro wa irimasen
我迷路了。	道に迷いました。	michi ni mayoimashita
我弄丟了手機。	スマホをなくしました。	sumaho o nakushimashita
我弄丟了錢包。	財布をなくしました。	saifu o nakushimashita
我弄丟了護照。	パスポートをなくしました。	pasupooto o nakushimashita
遺失物中心在哪裡？	遺失物センターはどこですか。	ishitsubutsu sentaa wa doko desu ka
我不舒服。	体調が悪いです。	taichou ga warui desu
我想去藥局。	薬局に行きたいです。	yakkyoku ni ikitai desu
請叫救護車。	救急車を呼んでください。	kyuukyuusha o yonde kudasai
請用簡單的日文。	簡単な日本語でお願いします。	kantan na nihongo de onegai shimasu
`,cA=[{id:"plan",title:"熊本行日文學習包：使用方式與熟練計畫",shortTitle:"使用方式",raw:Ik,group:"guide"},{id:"survival",title:"熊本旅行生存句",shortTitle:"生存句",raw:Pk,group:"field"},{id:"transit",title:"交通與問路",shortTitle:"交通問路",raw:Wk,group:"field"},{id:"dining",title:"餐廳咖啡與熊本美食",shortTitle:"餐廳咖啡",raw:eA,group:"field"},{id:"meals",title:"餐廳食材餐點與方便素・幼兒對照",shortTitle:"餐廳食材",raw:rA,group:"field"},{id:"hotel",title:"旅館溫泉與寄放行李",shortTitle:"旅館溫泉",raw:tA,group:"field"},{id:"shopping",title:"景點拍照購物與伴手禮",shortTitle:"景點購物",raw:nA,group:"field"},{id:"emergency",title:"突發狀況與求助",shortTitle:"突發求助",raw:aA,group:"field"},{id:"roleplay",title:"測驗與角色扮演腳本",shortTitle:"測驗腳本",raw:iA,group:"practice"},{id:"daily",title:"每日口說打卡表",shortTitle:"每日打卡",raw:sA,group:"practice"},{id:"phone",title:"熊本旅行手機急救小抄",shortTitle:"手機小抄",raw:lA,group:"quick"},{id:"words",title:"不熟單字本",shortTitle:"單字本",raw:oA,group:"practice"}],dA={all:"全部",core:"核心句",field:"旅行現場",quick:"手機急救",practice:"練習複習",guide:"使用方式"},Vc=a=>/[\u3040-\u30ff]/.test(a),fc=a=>a.trim().replace(/\s+/g," "),eg=(a,s)=>[...s,a].find(l=>Vc(l)),fA=(a,s)=>{const o=a.replace(/\r\n/g,`
`).split(`
`),l=[];let c=null,m=null;const f=()=>{!c||!m||(m.searchText=[m.lead,...m.details].join(" "),c.blocks.push(m),m=null)},p=(y="內容")=>(c||(c={id:`${s}-intro`,title:y,blocks:[],body:[]},l.push(c)),c);return o.forEach((y,g)=>{const b=y.trimEnd(),v=b.match(/^##\s+(.+)$/);if(v){f(),c={id:`${s}-${l.length}-${g}`,title:v[1].trim(),blocks:[],body:[]},l.push(c);return}if(/^#\s+/.test(b)||b.trim()===""){f();return}const S=b.match(/^\s*(\d+)\.\s+(.+)$/);if(S){f();const A=fc(S[2]);m={id:`${s}-${g}`,lead:A,details:[],speakText:void 0,searchText:A},p();return}const j=b.trim().startsWith("|")?b.trim():null;if(j){f(),p().body.push(j);return}if(m){const A=fc(b);A&&m.details.push(A),m.speakText=eg(m.lead,m.details);return}p().body.push(fc(b))}),f(),l.map(y=>({...y,blocks:y.blocks.map(g=>({...g,speakText:g.speakText||eg(g.lead,g.details)}))}))},hA=()=>cA.map(a=>{var l,c;const s=((c=(l=a.raw.match(/^#\s+(.+)$/m))==null?void 0:l[1])==null?void 0:c.trim())||a.title,o=fA(a.raw,a.id);return{...a,title:s,sections:o,phraseCount:o.reduce((m,f)=>m+f.blocks.length,0)}}),mA=a=>a.trim().split(`
`).slice(1).map(s=>{const[o,l,c]=s.split("	");return{zh:o,ja:l,hint:c}}).filter(s=>s.zh&&s.ja);function pA({initialSearchQuery:a=""}){const[s,o]=Y.useState("core"),[l,c]=Y.useState("phone"),[m,f]=Y.useState(""),[p,y]=Y.useState(null),[g,b]=Y.useState(null),v=Y.useMemo(hA,[]),S=Y.useMemo(()=>mA(uA),[]);Y.useEffect(()=>{a&&(o("field"),c("dining"),f(a))},[a]);const j=v.find(U=>U.id===l)||v[0],A=v.reduce((U,Q)=>U+Q.phraseCount,0)+S.length,O=v.filter(U=>s==="all"?!0:s==="core"?!1:U.group===s),z=m.trim().toLowerCase(),V=j.sections.map(U=>({...U,blocks:z?U.blocks.filter(Q=>`${U.title} ${Q.searchText}`.toLowerCase().includes(z)):U.blocks,body:z?U.body.filter(Q=>`${U.title} ${Q}`.toLowerCase().includes(z)):U.body})).filter(U=>!z||U.blocks.length>0||U.body.length>0),G=S.filter(U=>z?`${U.zh} ${U.ja} ${U.hint}`.toLowerCase().includes(z):!0),K=Y.useMemo(()=>{if(!z)return[];const U=[];return v.forEach(Q=>{Q.sections.forEach(I=>{I.blocks.forEach(se=>{`${Q.title} ${I.title} ${se.searchText}`.toLowerCase().includes(z)&&U.push({doc:Q,section:I,block:se})})})}),U},[z,v]),X=z?G:[],W=K.length+X.length,le=U=>{navigator.clipboard.writeText(U),y(U),setTimeout(()=>y(null),1500)},F=(U,Q)=>{if(!window.speechSynthesis){alert("此瀏覽器不支援發音合成，請直接參考日文與讀音。");return}window.speechSynthesis.cancel(),b(Q);const I=new SpeechSynthesisUtterance(U);I.lang="ja-JP",I.rate=.85,I.onend=()=>b(null),I.onerror=()=>b(null),window.speechSynthesis.speak(I)},J=(U,Q,I)=>d.jsxs("div",{className:"flex shrink-0 gap-2",children:[Q&&d.jsx("button",{onClick:()=>F(Q,I),className:`flex h-9 w-9 items-center justify-center rounded-lg border transition-all ${g===I?"border-rose-200 bg-rose-50 text-rose-700":"border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"}`,title:"播放日文發音",children:d.jsx(Kk,{className:"h-4 w-4"})}),d.jsx("button",{onClick:()=>le(U),className:`flex h-9 w-9 items-center justify-center rounded-lg border transition-all ${p===U?"border-slate-300 bg-slate-100 text-indigo-700":"border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"}`,title:"複製文字",children:p===U?d.jsx(Hy,{className:"h-4 w-4"}):d.jsx(qy,{className:"h-4 w-4"})})]});return d.jsxs("div",{className:"space-y-6",children:[d.jsx("div",{className:"rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5",children:d.jsxs("div",{className:"flex flex-col gap-4 md:flex-row md:items-start md:justify-between",children:[d.jsxs("div",{className:"flex gap-4",children:[d.jsx("span",{className:"shrink-0 rounded-xl bg-white p-3 text-indigo-700 shadow-xs",children:d.jsx(sk,{className:"h-5 w-5"})}),d.jsxs("div",{className:"space-y-1",children:[d.jsx("h4",{className:"text-sm font-bold text-slate-900",children:"隨行自駕日語聽診"}),d.jsx("p",{className:"max-w-3xl text-xs leading-relaxed text-slate-600",children:"已整合 docs/japanese/kumamoto-trip-japanese 的完整學習包，包含核心句、交通問路、租車還車、餐廳咖啡、餐廳食材與方便素／幼兒對照、旅館溫泉、景點購物、突發求助、角色扮演、每日打卡、手機急救小抄與不熟單字本。上方搜尋框可用中文或日文全文搜尋所有文件，當下立即查用。"})]})]}),d.jsxs("div",{className:"grid grid-cols-3 gap-2 text-center text-xs",children:[d.jsxs("div",{className:"rounded-xl border border-indigo-100 bg-white px-3 py-2",children:[d.jsx("div",{className:"font-mono text-base font-black text-indigo-700",children:v.length}),d.jsx("div",{className:"text-slate-500",children:"文件"})]}),d.jsxs("div",{className:"rounded-xl border border-indigo-100 bg-white px-3 py-2",children:[d.jsx("div",{className:"font-mono text-base font-black text-indigo-700",children:A}),d.jsx("div",{className:"text-slate-500",children:"句卡"})]}),d.jsxs("div",{className:"rounded-xl border border-indigo-100 bg-white px-3 py-2",children:[d.jsx("div",{className:"font-mono text-base font-black text-indigo-700",children:"TTS"}),d.jsx("div",{className:"text-slate-500",children:"發音"})]})]})]})}),d.jsxs("div",{className:"flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",children:[d.jsx("div",{className:"flex flex-wrap gap-2",children:Object.entries(dA).map(([U,Q])=>d.jsx("button",{onClick:()=>{const I=U;if(o(I),I==="core")return;const se=v.find(Me=>I==="all"||Me.group===I);se&&c(se.id)},className:`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${s===U?"border border-indigo-600 bg-indigo-600 text-white shadow-xs":"border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`,children:Q},U))}),d.jsxs("label",{className:"relative block w-full lg:w-80",children:[d.jsx(Yy,{className:"absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"}),d.jsx("input",{value:m,onChange:U=>f(U.target.value),placeholder:"搜尋中文或日文（赤牛丼／あか牛）",className:"w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"})]})]}),!z&&s!=="core"&&d.jsx("div",{className:"flex gap-2 overflow-x-auto pb-1",children:O.map(U=>d.jsxs("button",{onClick:()=>c(U.id),className:`shrink-0 rounded-xl px-3.5 py-2 text-left text-xs font-bold transition-all ${l===U.id?"bg-slate-900 text-white":"border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`,children:[U.shortTitle,d.jsx("span",{className:`ml-2 font-mono text-[10px] ${l===U.id?"text-indigo-200":"text-slate-400"}`,children:U.phraseCount})]},U.id))}),z?d.jsxs("div",{className:"space-y-5",children:[d.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-xs",children:[d.jsxs("div",{children:[d.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-indigo-600",children:"全文搜尋（所有文件＋核心句）"}),d.jsxs("h3",{className:"text-lg font-black text-slate-900",children:["「",m.trim(),"」"]})]}),d.jsxs("div",{className:"rounded-lg bg-slate-50 px-3 py-2 text-xs font-bold text-slate-500",children:[W," 句"]})]}),W===0&&d.jsxs("div",{className:"rounded-2xl border border-slate-100 bg-white p-10 text-center text-sm text-slate-400",children:["找不到「",m.trim(),"」。可改用中文（赤牛丼、加油、退房、火山口）或日文（あか牛、満タン、チェックアウト）關鍵字。"]}),X.length>0&&d.jsxs("div",{className:"space-y-3",children:[d.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"核心句"}),d.jsx("div",{className:"grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3",children:X.map((U,Q)=>{const I=`${U.zh}
${U.ja}
${U.hint}`,se=`search-core-${Q}`;return d.jsx("div",{className:"rounded-2xl border border-slate-100 bg-white p-4 shadow-xs",children:d.jsxs("div",{className:"flex items-start justify-between gap-3",children:[d.jsxs("div",{className:"min-w-0 space-y-2",children:[d.jsx("div",{className:"text-xs font-bold text-slate-500",children:U.zh}),d.jsx("div",{className:"text-base font-bold leading-relaxed text-slate-950",children:U.ja}),d.jsx("div",{className:"font-mono text-xs text-slate-400",children:U.hint})]}),J(I,U.ja,se)]})},se)})})]}),K.length>0&&d.jsx("div",{className:"grid grid-cols-1 gap-3 md:grid-cols-2",children:K.map(({doc:U,section:Q,block:I})=>{const se=[I.lead,...I.details].join(`
`);return d.jsxs("div",{className:"rounded-xl border border-slate-100 bg-slate-50/50 p-4",children:[d.jsxs("div",{className:"mb-2 flex items-center gap-2",children:[d.jsx("span",{className:"shrink-0 rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700",children:U.shortTitle}),d.jsx("span",{className:"truncate text-[10px] text-slate-400",children:Q.title})]}),d.jsxs("div",{className:"flex items-start justify-between gap-3",children:[d.jsxs("div",{className:"min-w-0 space-y-2",children:[d.jsx("div",{className:"text-xs font-bold leading-relaxed text-slate-700",children:I.lead}),I.details.map((Me,Re)=>d.jsx("div",{className:Re===0&&Vc(Me)?"text-base font-bold leading-relaxed text-slate-950":"text-xs leading-relaxed text-slate-500",children:Me},`search-${I.id}-${Re}`))]}),J(se,I.speakText,I.id)]})]},`search-${I.id}`)})})]}):s==="core"?d.jsx("div",{className:"grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3",children:G.map((U,Q)=>{const I=`${U.zh}
${U.ja}
${U.hint}`,se=`core-${Q}`;return d.jsx("div",{className:"rounded-2xl border border-slate-100 bg-white p-4 shadow-xs",children:d.jsxs("div",{className:"flex items-start justify-between gap-3",children:[d.jsxs("div",{className:"min-w-0 space-y-2",children:[d.jsx("div",{className:"text-xs font-bold text-slate-500",children:U.zh}),d.jsx("div",{className:"text-base font-bold leading-relaxed text-slate-950",children:U.ja}),d.jsx("div",{className:"font-mono text-xs text-slate-400",children:U.hint})]}),J(I,U.ja,se)]})},se)})}):d.jsxs("div",{className:"grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_320px]",children:[d.jsxs("div",{className:"space-y-5",children:[d.jsx("div",{className:"rounded-2xl border border-slate-100 bg-white p-5 shadow-xs",children:d.jsxs("div",{className:"flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",children:[d.jsxs("div",{children:[d.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-indigo-600",children:"完整章節"}),d.jsx("h3",{className:"text-lg font-black text-slate-900",children:j.title})]}),d.jsxs("div",{className:"rounded-lg bg-slate-50 px-3 py-2 text-xs font-bold text-slate-500",children:[j.phraseCount," 個條目"]})]})}),V.map(U=>d.jsxs("section",{className:"rounded-2xl border border-slate-100 bg-white p-5 shadow-xs",children:[d.jsxs("div",{className:"mb-4 flex items-center gap-2 border-b border-slate-100 pb-3",children:[d.jsx("span",{className:"h-2 w-2 rounded-full bg-indigo-600"}),d.jsx("h4",{className:"text-sm font-black text-slate-800",children:U.title})]}),U.body.length>0&&d.jsx("div",{className:"mb-4 space-y-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-600",children:U.body.map((Q,I)=>d.jsx("p",{className:Q.startsWith("|")?"font-mono text-[11px]":"",children:Q.replaceAll("|"," | ")},`${U.id}-body-${I}`))}),d.jsx("div",{className:"grid grid-cols-1 gap-3 md:grid-cols-2",children:U.blocks.map(Q=>{const I=[Q.lead,...Q.details].join(`
`);return d.jsx("div",{className:"rounded-xl border border-slate-100 bg-slate-50/50 p-4",children:d.jsxs("div",{className:"flex items-start justify-between gap-3",children:[d.jsxs("div",{className:"min-w-0 space-y-2",children:[d.jsx("div",{className:"text-xs font-bold leading-relaxed text-slate-700",children:Q.lead}),Q.details.map((se,Me)=>d.jsx("div",{className:Me===0&&Vc(se)?"text-base font-bold leading-relaxed text-slate-950":"text-xs leading-relaxed text-slate-500",children:se},`${Q.id}-${Me}`))]}),J(I,Q.speakText,Q.id)]})},Q.id)})})]},U.id))]}),d.jsxs("aside",{className:"space-y-4",children:[d.jsxs("div",{className:"rounded-2xl border border-amber-100 bg-amber-50/70 p-4 text-xs text-amber-900",children:[d.jsxs("div",{className:"mb-2 flex items-center gap-2 font-black",children:[d.jsx(jk,{className:"h-4 w-4"}),"現場急用順序"]}),d.jsx("p",{className:"leading-relaxed",children:"旅行現場先用「手機小抄」，再依情境切到交通、餐廳、旅館或突發求助。卡住時先說 すみません、もう一度お願いします。"})]}),d.jsxs("div",{className:"rounded-2xl border border-slate-100 bg-white p-4 shadow-xs",children:[d.jsxs("div",{className:"mb-3 flex items-center gap-2 text-xs font-black text-slate-800",children:[d.jsx(ck,{className:"h-4 w-4 text-indigo-600"}),"快速入口"]}),d.jsx("div",{className:"space-y-2",children:v.filter(U=>["phone","survival","transit","dining","meals","hotel","emergency"].includes(U.id)).map(U=>d.jsxs("button",{onClick:()=>{o(U.group),c(U.id)},className:"flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-left text-xs font-bold text-slate-600 hover:bg-slate-100",children:[U.shortTitle,d.jsx("span",{className:"font-mono text-[10px] text-slate-400",children:U.phraseCount})]},U.id))})]}),d.jsxs("div",{className:"rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 text-xs text-indigo-950",children:[d.jsxs("div",{className:"mb-2 flex items-center gap-2 font-black",children:[d.jsx(W5,{className:"h-4 w-4"}),"練習檢核"]}),d.jsx("p",{className:"leading-relaxed",children:"每天 20 分鐘：唸 20 句、錄音 1 次、遮住答案測 10 句。出發前至少完成角色扮演 5 回合。"})]})]})]}),d.jsx("div",{className:"rounded-xl border border-slate-100 bg-white p-4 text-xs text-slate-600",children:d.jsxs("div",{className:"flex items-start gap-3",children:[d.jsx(gd,{className:"mt-0.5 h-4 w-4 shrink-0 text-amber-600"}),d.jsx("p",{className:"leading-relaxed",children:"發音按鈕使用瀏覽器內建日語 TTS；複製按鈕會複製目前卡片的中文、日文與讀音。若現場聽不懂，優先使用「請再說一次」「請慢一點」「可以寫在這裡嗎」三句。"})]})})]})}function gA(){const[s,o]=Y.useState([{id:"welcome",role:"assistant",content:"靜態網頁版未串接 AI 後端，無法使用即時對話。\n\n這不是故障：GitHub Pages 只能提供前端靜態檔案，沒有 `/api/gemini/chat` 後端服務。行程、手冊、日語、行李與開銷等離線功能仍可正常使用。",time:new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"})}]),[l,c]=Y.useState(""),[m,f]=Y.useState(!1),p=Y.useRef(null),y=["日本加油站要加什麼汽油？日文加油怎麼講？","草千里或阿蘇火山口如果下雨大霧，有什麼附近備案？","高千穗峽如果大雨，步道和神社怎麼取捨？","車上喝完牛奶和吃完便當，該怎麼做日本垃圾分類？","勝烈亭炸豬排新市街跟黑亭拉麵，有需要提前預約嗎？"];Y.useEffect(()=>{p.current&&p.current.scrollIntoView({behavior:"smooth"})},[s,m]);const g=async v=>{if(!(!v.trim()||m)){const S={id:"static-"+Date.now().toString(),role:"assistant",content:"靜態網頁版未串接 AI 後端，無法使用即時對話。請改用頁面中的行程、手冊、日語與行李/開銷功能。",time:new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"})};o(j=>[...j,S]),c("");return}},b=()=>{window.confirm("確定要清除所有對話紀錄嗎？")&&o([{id:"welcome",role:"assistant",content:"對話紀錄已清除！有任何想問的日本、九州旅遊疑惑，請隨時送出訊息，導遊一直在這裡守候！",time:new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"})}])};return d.jsxs("div",{className:"bg-slate-900 text-slate-100 rounded-3xl overflow-hidden border border-slate-800 shadow-md flex flex-col h-[600px]",children:[d.jsxs("div",{className:"bg-slate-950 p-4 px-6 border-b border-slate-800 flex items-center justify-between",children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsxs("div",{className:"relative",children:[d.jsx("span",{className:"w-10 h-10 rounded-full bg-indigo-950 text-indigo-100 flex items-center justify-center font-bold relative",children:"🗻"}),d.jsx("span",{className:"absolute bottom-0 right-0 w-3 h-3 bg-indigo-400 border-2 border-slate-900 rounded-full"})]}),d.jsxs("div",{children:[d.jsxs("h4",{className:"font-bold text-xs sm:text-sm text-slate-50 flex items-center gap-1.5",children:["九州自駕 AI 口袋導遊",d.jsx("span",{className:"text-[9px] font-mono tracking-widest uppercase border px-1.5 py-0.5 rounded bg-amber-950/50 text-amber-300 border-amber-800/80",children:"STATIC"})]}),d.jsx("p",{className:"text-[10px] text-slate-400",children:"未串接，無法使用 AI 對話"})]})]}),d.jsxs("button",{onClick:b,className:"text-slate-400 hover:text-rose-400 text-xs flex items-center gap-1 h-8 px-2.5 rounded-lg border border-slate-800 hover:border-rose-950/40 transition-colors",title:"清除對話歷史",children:[d.jsx(bk,{className:"w-3 h-3"}),d.jsx("span",{className:"hidden sm:inline",children:"重置"})]})]}),d.jsxs("div",{className:"flex-1 p-6 overflow-y-auto space-y-4 bg-slate-900/90 flex flex-col",children:[s.map(v=>d.jsxs("div",{className:`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${v.role==="user"?"bg-indigo-600 text-white self-end rounded-tr-none shadow-sm":"bg-slate-800 text-slate-100 self-start rounded-tl-none border border-slate-800"}`,children:[d.jsxs("div",{className:"font-bold text-[10px] uppercase tracking-wider opacity-60 mb-1 flex justify-between items-center gap-4 border-b border-white/5 pb-1",children:[d.jsx("span",{children:v.role==="user"?"🙋 旅客提問":"🏔️ 導遊回覆"}),d.jsx("span",{className:"font-mono text-[9px]",children:v.time})]}),d.jsx("p",{className:"whitespace-pre-wrap font-light",children:v.content})]},v.id)),m&&d.jsxs("div",{className:"bg-slate-800 border border-slate-800 text-slate-100 rounded-2xl rounded-tl-none p-4 text-xs sm:text-sm self-start max-w-[80%] flex items-center gap-3",children:[d.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full animate-bounce"}),d.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-100"}),d.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200"}),d.jsx("span",{className:"text-xs text-slate-400 font-light ml-1",children:"口袋導遊正在調閱阿蘇與高千穗地圖..."})]}),d.jsx("div",{ref:p})]}),d.jsxs("div",{className:"bg-slate-950 px-4 py-3 border-t border-slate-800/60 overflow-x-auto whitespace-nowrap flex gap-2",children:[d.jsx("span",{className:"text-[10px] text-slate-400 uppercase tracking-widest font-bold flex items-center mr-1",children:"💡 快捷提問:"}),y.map((v,S)=>d.jsxs("button",{onClick:()=>g(v),disabled:!0,className:"inline-block text-slate-300 hover:text-indigo-300 hover:border-indigo-900/50 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] py-1.5 px-3 rounded-lg transition-all cursor-pointer select-none",children:[v.substring(0,22),"..."]},S))]}),d.jsxs("form",{onSubmit:v=>{v.preventDefault(),g(l)},className:"p-4 bg-slate-950 border-t border-slate-800 flex gap-3",children:[d.jsx("input",{id:"chat-user-message-input",type:"text",value:l,onChange:v=>c(v.target.value),placeholder:"靜態網頁版未串接，無法使用 AI 對話",disabled:m||!0,className:"flex-1 text-xs px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-100 disabled:opacity-55"}),d.jsx("button",{id:"chat-send-message-btn",type:"submit",disabled:!l.trim()||m||!0,className:"bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-800 text-white font-bold p-3 rounded-xl transition-all flex items-center justify-center shrink-0 disabled:opacity-40",children:d.jsx(Ak,{className:"w-4 h-4"})})]})]})}function yA(){var b;const[a,s]=Y.useState("itinerary"),[o,l]=Y.useState(""),[c,m]=Y.useState(""),[f,p]=Y.useState(!0),y=v=>{m(v),s("phrases"),window.scrollTo({top:0,behavior:"smooth"})};Y.useEffect(()=>{const v=setInterval(()=>{l(new Date().toLocaleString("zh-TW",{timeZone:"Asia/Taipei",hour12:!1}))},1e3);return()=>clearInterval(v)},[]);const g=[{id:"itinerary",label:"🗺️ 6日互動排程",desc:"每日定點導航與備忘"},{id:"guide",label:"🏔️ 玩樂血拼自駕寶典",desc:"自由行攻略、免稅與美食"},{id:"phrases",label:"🗣️ 隨行自駕日語聽診",desc:"自駕及緊急日語真人朗讀"},{id:"planner",label:"🧳 開銷記事行李追蹤",desc:"離線行李打包與開銷計算"},{id:"ai",label:"💬 AI 自駕導遊顧問",desc:"24/7 即時自駕疑難解答"}];return d.jsxs("div",{className:"min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col md:flex-row",children:[d.jsxs("aside",{className:`${f?"md:flex":"md:hidden"} hidden w-80 bg-slate-900 text-white flex-col p-6 h-screen sticky top-0 shrink-0 border-r border-slate-800 justify-between`,children:[d.jsxs("div",{className:"space-y-6",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1",children:[d.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 uppercase tracking-widest text-xs font-bold",children:[d.jsx(ps,{className:"h-4 w-4 animate-spin-slow"}),"Trip Planner • 2026"]}),d.jsx("button",{onClick:()=>p(!1),className:"text-slate-400 hover:text-white rounded-lg p-1 hover:bg-slate-800 transition-colors",title:"收合選單","aria-label":"收合選單",children:d.jsx(Ky,{className:"h-4 w-4"})})]}),d.jsx("h1",{className:"text-xl font-black tracking-tight text-white leading-tight",children:"九州家庭自駕行"}),d.jsx("p",{className:"text-slate-400 text-xs mt-1 font-medium",children:"六天五夜 • 6大1小 • 星宇航空"})]}),d.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-950/40 p-3.5 space-y-2",children:[d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-500 animate-pulse"}),d.jsx("span",{className:"text-[11px] font-bold text-slate-400 tracking-wider",children:"最新修正進度"})]}),d.jsx("p",{className:"text-slate-300 text-xs leading-relaxed font-light",children:"⚠️ 2026/7 阿蘇火山警戒 Lv.2：砂千里ヶ浜（6/15–7/31）與中岳火口道路封閉，砂千里已移除、火山口不上山，Day 2 改以 ASO MILK FACTORY 為主。詳見各日行程底部備註。"})]}),d.jsxs("div",{className:"space-y-1.5",children:[d.jsx("div",{className:"text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 pl-2",children:"主控選單"}),g.map(v=>{const S=a===v.id;return d.jsxs("button",{id:`sidebar-segment-${v.id}`,onClick:()=>s(v.id),className:`w-full flex flex-col items-start rounded-xl px-4 py-3 text-left transition-all duration-200 ${S?"bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-medium":"text-slate-400 hover:bg-slate-800 hover:text-white"}`,children:[d.jsx("span",{className:"text-xs sm:text-sm font-bold flex items-center gap-2",children:v.label}),d.jsx("span",{className:`text-[10px] mt-0.5 ${S?"text-indigo-200":"text-slate-500"}`,children:v.desc})]},v.id)})]})]}),d.jsxs("div",{className:"rounded-xl bg-slate-800/80 p-4 border border-slate-700/40",children:[d.jsxs("div",{className:"text-[10px] font-bold text-slate-400 uppercase mb-2 flex items-center gap-1.5",children:[d.jsx(hk,{className:"w-3.5 h-3.5 text-indigo-400"}),"緊急聯絡 / 訂位"]}),d.jsxs("div",{className:"text-xs space-y-1 text-slate-300",children:[d.jsxs("div",{className:"flex justify-between",children:[d.jsx("span",{children:"✈️ 星宇航空"}),d.jsx("span",{className:"font-mono font-bold text-indigo-300",children:"EFGJC9"})]}),d.jsxs("div",{className:"flex justify-between",children:[d.jsx("span",{children:"🚗 自駕"}),d.jsx("span",{className:"font-mono text-slate-400 font-medium text-xs",children:"TOYOTA W3"})]})]})]})]}),d.jsxs("div",{className:"md:hidden bg-slate-900 text-white w-full border-b border-slate-800",children:[d.jsxs("div",{className:"p-4 flex justify-between items-center bg-slate-950",children:[d.jsxs("div",{children:[d.jsx("span",{className:"text-[9px] bg-indigo-500 text-white font-mono uppercase tracking-widest font-bold px-2 py-0.5 rounded-full mr-2",children:"2026 第二版"}),d.jsx("h1",{className:"text-base font-extrabold tracking-tight text-white inline-block",children:"九州家庭自駕行"})]}),d.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:["🇹🇼 ",o.split(" ")[1]||"精準導航"]})]}),d.jsx("div",{className:"flex gap-2 p-3 overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-indigo-900 border-t border-slate-800 bg-slate-900",children:g.map(v=>{const S=a===v.id;return d.jsx("button",{id:`mobile-segment-${v.id}`,onClick:()=>s(v.id),className:`py-2 px-3.5 rounded-xl text-xs font-bold transition-all ${S?"bg-indigo-600 text-white shadow-sm":"bg-slate-800 text-slate-300 hover:bg-slate-700"}`,children:v.label.split(" ")[1]},v.id)})})]}),d.jsxs("main",{className:"flex-1 flex flex-col min-h-screen overflow-x-clip",children:[d.jsxs("header",{className:"hidden md:flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-xs relative z-30",children:[d.jsxs("div",{className:"flex items-center gap-4",children:[d.jsx("button",{onClick:()=>p(v=>!v),className:"rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition-colors",title:f?"收合選單":"展開選單","aria-label":"切換側邊選單",children:d.jsx(rk,{className:"h-5 w-5"})}),!f&&d.jsx("span",{className:"text-sm font-black tracking-tight text-slate-900",children:"九州家庭自駕行"}),d.jsx("span",{className:"text-sm font-semibold text-slate-800 underline underline-offset-8 decoration-2 decoration-indigo-500",children:((b=g.find(v=>v.id===a))==null?void 0:b.label)||"九州幸福手冊"}),d.jsx("span",{className:"text-xs text-slate-300",children:"|"}),d.jsxs("span",{className:"text-xs font-mono text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5",children:[d.jsx(Lc,{className:"w-3.5 h-3.5 text-indigo-600"}),"台北時間: ",d.jsx("span",{className:"font-extrabold text-indigo-700",children:o||"加載中..."})]})]}),d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx("span",{className:"text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200/50 rounded-xl px-3.5 py-1.5 flex items-center gap-1",children:"👨‍👩‍👧‍👦 家族旅行成員: 六大一小 🙋"}),d.jsx("a",{href:"https://www.vjw.digital.go.jp/",target:"_blank",rel:"noreferrer",className:"rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 shadow-sm transition-all",children:"🌐 Visit Japan Web 申報"})]})]}),d.jsxs("div",{className:"flex-grow p-4 md:p-8 space-y-6",children:[d.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[d.jsxs("div",{className:"md:col-span-2 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 flex gap-3.5 items-start",children:[d.jsx("span",{className:"p-2 bg-indigo-100 text-indigo-700 rounded-lg shrink-0 mt-0.5",children:d.jsx(gd,{className:"w-4 h-4"})}),d.jsxs("div",{className:"space-y-1",children:[d.jsx("h3",{className:"text-xs font-bold text-indigo-900 uppercase tracking-wider",children:"2026 幸福自駕核心修正提醒"}),d.jsxs("p",{className:"text-xs sm:text-sm text-indigo-950 leading-relaxed font-light",children:["本版手冊已改為 ",d.jsx("strong",{children:"Day 1 熊本機場起點、MERUKORO、草千里 Green Park 午餐；Day 2 ASO MILK FACTORY 午餐、大觀峰、黑川；Day 3 CAN LI ASSO 起點、高千穗、白川水源"}),"。",d.jsx("strong",{className:"text-rose-700",children:"⚠️ 2026/7 阿蘇火山 Lv.2：砂千里ヶ浜 6/15–7/31 封閉（已移除）、中岳火口道路封閉不上山。"}),"7/7 10:00 記得選回程 JX847 機位。"]})]})]}),d.jsxs("div",{className:"rounded-xl border border-slate-200 bg-white p-4 flex gap-3 items-start shadow-xs",children:[d.jsx("span",{className:"p-2 bg-slate-100 text-slate-700 rounded-lg shrink-0 mt-0.5",children:d.jsx(Hk,{className:"w-4 h-4"})}),d.jsxs("div",{className:"space-y-1",children:[d.jsx("h3",{className:"text-xs font-bold text-slate-800 uppercase tracking-wider",children:"TOYOTA Rent a Car W3 自駕"}),d.jsxs("p",{className:"text-xs text-slate-600 leading-relaxed",children:["租車等級為 TOYOTA Rent a Car W3。台灣駕照自駕取車請備妥",d.jsx("strong",{children:"台灣護照、台灣駕照正本與日文譯本"}),"即可。行李限制：1 台嬰兒車、3 個 29 寸大行李箱與 1 個大型手提旅行包，不帶登機箱。"]})]})]})]}),d.jsxs("div",{className:"md:hidden bg-indigo-50 border border-indigo-100 text-indigo-950 p-3 rounded-xl text-xs space-y-1.5",children:[d.jsxs("div",{className:"font-bold flex items-center gap-1 text-indigo-900",children:[d.jsx(M5,{className:"w-3.5 h-3.5 text-indigo-600"})," 去回程航班速讀"]}),d.jsxs("div",{className:"font-light leading-relaxed",children:[d.jsx("strong",{children:"去程 07/04："}),"星宇 JX846 (07:30 桃園 → 10:45 熊本)",d.jsx("br",{}),d.jsx("strong",{children:"回程 07/09："}),"星宇 JX847 (11:55 熊本 → 13:20 桃園)",d.jsx("br",{}),d.jsx("span",{className:"font-mono text-[10px] bg-indigo-100/70 inline-block px-1.5 py-0.5 mt-1 rounded text-indigo-800",children:"代號: EFGJC9 • TOYOTA Rent-A-Car"})]})]}),d.jsxs("div",{className:"space-y-6",children:[a==="itinerary"&&d.jsx(Fk,{onOpenDiningPhrase:y}),a==="guide"&&d.jsx(Jk,{}),a==="phrases"&&d.jsx(pA,{initialSearchQuery:c}),a==="planner"&&d.jsx($k,{}),a==="ai"&&d.jsx(gA,{})]})]}),d.jsx("footer",{className:"bg-slate-900 text-slate-400 py-10 mt-auto border-t border-slate-800 text-xs sm:text-sm",children:d.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3.5",children:[d.jsxs("div",{className:"flex justify-center items-center gap-2 text-white font-extrabold",children:[d.jsx("span",{children:"🗻"}),d.jsx("span",{className:"tracking-wide",children:"2026 九州幸福家庭自駕行 ｜ 專業旅行手冊"})]}),d.jsx("p",{className:"max-w-2xl mx-auto text-slate-500 leading-relaxed font-light text-[11px] sm:text-xs",children:"本手冊專為本次六大一小自駕行程定制，每日景點、餐廳、住宿與自駕路線皆依最新時序安排。天候變換請即時與口袋導遊進行互動查詢。"}),d.jsx("div",{className:"text-[10px] text-slate-600 font-mono",children:"© 2026 九州自駕樂活旅遊手冊 ｜ Styled with Professional Polish Theme Theme"})]})})]})]})}Av.createRoot(document.getElementById("root")).render(d.jsx(Y.StrictMode,{children:d.jsx(yA,{})}));
