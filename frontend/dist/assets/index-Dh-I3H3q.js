function tf(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const a in r)if(a!=="default"&&!(a in e)){const o=Object.getOwnPropertyDescriptor(r,a);o&&Object.defineProperty(e,a,o.get?o:{enumerable:!0,get:()=>r[a]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();function nf(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var xu={exports:{}},Ya={},wu={exports:{}},Y={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wr=Symbol.for("react.element"),rf=Symbol.for("react.portal"),af=Symbol.for("react.fragment"),of=Symbol.for("react.strict_mode"),sf=Symbol.for("react.profiler"),lf=Symbol.for("react.provider"),uf=Symbol.for("react.context"),cf=Symbol.for("react.forward_ref"),df=Symbol.for("react.suspense"),ff=Symbol.for("react.memo"),pf=Symbol.for("react.lazy"),Qs=Symbol.iterator;function mf(e){return e===null||typeof e!="object"?null:(e=Qs&&e[Qs]||e["@@iterator"],typeof e=="function"?e:null)}var Su={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},bu=Object.assign,ku={};function Xn(e,t,n){this.props=e,this.context=t,this.refs=ku,this.updater=n||Su}Xn.prototype.isReactComponent={};Xn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Xn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Cu(){}Cu.prototype=Xn.prototype;function Wi(e,t,n){this.props=e,this.context=t,this.refs=ku,this.updater=n||Su}var Ji=Wi.prototype=new Cu;Ji.constructor=Wi;bu(Ji,Xn.prototype);Ji.isPureReactComponent=!0;var Ks=Array.isArray,Au=Object.prototype.hasOwnProperty,qi={current:null},Eu={key:!0,ref:!0,__self:!0,__source:!0};function ju(e,t,n){var r,a={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)Au.call(t,r)&&!Eu.hasOwnProperty(r)&&(a[r]=t[r]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var u=Array(l),c=0;c<l;c++)u[c]=arguments[c+2];a.children=u}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:Wr,type:e,key:o,ref:i,props:a,_owner:qi.current}}function hf(e,t){return{$$typeof:Wr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Vi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Wr}function gf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Xs=/\/+/g;function ho(e,t){return typeof e=="object"&&e!==null&&e.key!=null?gf(""+e.key):t.toString(36)}function fa(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Wr:case rf:i=!0}}if(i)return i=e,a=a(i),e=r===""?"."+ho(i,0):r,Ks(a)?(n="",e!=null&&(n=e.replace(Xs,"$&/")+"/"),fa(a,t,n,"",function(c){return c})):a!=null&&(Vi(a)&&(a=hf(a,n+(!a.key||i&&i.key===a.key?"":(""+a.key).replace(Xs,"$&/")+"/")+e)),t.push(a)),1;if(i=0,r=r===""?".":r+":",Ks(e))for(var l=0;l<e.length;l++){o=e[l];var u=r+ho(o,l);i+=fa(o,t,n,u,a)}else if(u=mf(e),typeof u=="function")for(e=u.call(e),l=0;!(o=e.next()).done;)o=o.value,u=r+ho(o,l++),i+=fa(o,t,n,u,a);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Yr(e,t,n){if(e==null)return e;var r=[],a=0;return fa(e,r,"","",function(o){return t.call(n,o,a++)}),r}function yf(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Fe={current:null},pa={transition:null},vf={ReactCurrentDispatcher:Fe,ReactCurrentBatchConfig:pa,ReactCurrentOwner:qi};function Tu(){throw Error("act(...) is not supported in production builds of React.")}Y.Children={map:Yr,forEach:function(e,t,n){Yr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Yr(e,function(){t++}),t},toArray:function(e){return Yr(e,function(t){return t})||[]},only:function(e){if(!Vi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Y.Component=Xn;Y.Fragment=af;Y.Profiler=sf;Y.PureComponent=Wi;Y.StrictMode=of;Y.Suspense=df;Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vf;Y.act=Tu;Y.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=bu({},e.props),a=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=qi.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(u in t)Au.call(t,u)&&!Eu.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&l!==void 0?l[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){l=Array(u);for(var c=0;c<u;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:Wr,type:e.type,key:a,ref:o,props:r,_owner:i}};Y.createContext=function(e){return e={$$typeof:uf,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:lf,_context:e},e.Consumer=e};Y.createElement=ju;Y.createFactory=function(e){var t=ju.bind(null,e);return t.type=e,t};Y.createRef=function(){return{current:null}};Y.forwardRef=function(e){return{$$typeof:cf,render:e}};Y.isValidElement=Vi;Y.lazy=function(e){return{$$typeof:pf,_payload:{_status:-1,_result:e},_init:yf}};Y.memo=function(e,t){return{$$typeof:ff,type:e,compare:t===void 0?null:t}};Y.startTransition=function(e){var t=pa.transition;pa.transition={};try{e()}finally{pa.transition=t}};Y.unstable_act=Tu;Y.useCallback=function(e,t){return Fe.current.useCallback(e,t)};Y.useContext=function(e){return Fe.current.useContext(e)};Y.useDebugValue=function(){};Y.useDeferredValue=function(e){return Fe.current.useDeferredValue(e)};Y.useEffect=function(e,t){return Fe.current.useEffect(e,t)};Y.useId=function(){return Fe.current.useId()};Y.useImperativeHandle=function(e,t,n){return Fe.current.useImperativeHandle(e,t,n)};Y.useInsertionEffect=function(e,t){return Fe.current.useInsertionEffect(e,t)};Y.useLayoutEffect=function(e,t){return Fe.current.useLayoutEffect(e,t)};Y.useMemo=function(e,t){return Fe.current.useMemo(e,t)};Y.useReducer=function(e,t,n){return Fe.current.useReducer(e,t,n)};Y.useRef=function(e){return Fe.current.useRef(e)};Y.useState=function(e){return Fe.current.useState(e)};Y.useSyncExternalStore=function(e,t,n){return Fe.current.useSyncExternalStore(e,t,n)};Y.useTransition=function(){return Fe.current.useTransition()};Y.version="18.3.1";wu.exports=Y;var p=wu.exports;const Ct=nf(p),xf=tf({__proto__:null,default:Ct},[p]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wf=p,Sf=Symbol.for("react.element"),bf=Symbol.for("react.fragment"),kf=Object.prototype.hasOwnProperty,Cf=wf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Af={key:!0,ref:!0,__self:!0,__source:!0};function Iu(e,t,n){var r,a={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)kf.call(t,r)&&!Af.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:Sf,type:e,key:o,ref:i,props:a,_owner:Cf.current}}Ya.Fragment=bf;Ya.jsx=Iu;Ya.jsxs=Iu;xu.exports=Ya;var s=xu.exports,qo={},_u={exports:{}},Ke={},Ru={exports:{}},Nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(k,j){var P=k.length;k.push(j);e:for(;0<P;){var _=P-1>>>1,U=k[_];if(0<a(U,j))k[_]=j,k[P]=U,P=_;else break e}}function n(k){return k.length===0?null:k[0]}function r(k){if(k.length===0)return null;var j=k[0],P=k.pop();if(P!==j){k[0]=P;e:for(var _=0,U=k.length,V=U>>>1;_<V;){var O=2*(_+1)-1,N=k[O],M=O+1,E=k[M];if(0>a(N,P))M<U&&0>a(E,N)?(k[_]=E,k[M]=P,_=M):(k[_]=N,k[O]=P,_=O);else if(M<U&&0>a(E,P))k[_]=E,k[M]=P,_=M;else break e}}return j}function a(k,j){var P=k.sortIndex-j.sortIndex;return P!==0?P:k.id-j.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var i=Date,l=i.now();e.unstable_now=function(){return i.now()-l}}var u=[],c=[],y=1,d=null,g=3,x=!1,S=!1,C=!1,R=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(k){for(var j=n(c);j!==null;){if(j.callback===null)r(c);else if(j.startTime<=k)r(c),j.sortIndex=j.expirationTime,t(u,j);else break;j=n(c)}}function w(k){if(C=!1,m(k),!S)if(n(u)!==null)S=!0,se(T);else{var j=n(c);j!==null&&A(w,j.startTime-k)}}function T(k,j){S=!1,C&&(C=!1,h(B),B=-1),x=!0;var P=g;try{for(m(j),d=n(u);d!==null&&(!(d.expirationTime>j)||k&&!Q());){var _=d.callback;if(typeof _=="function"){d.callback=null,g=d.priorityLevel;var U=_(d.expirationTime<=j);j=e.unstable_now(),typeof U=="function"?d.callback=U:d===n(u)&&r(u),m(j)}else r(u);d=n(u)}if(d!==null)var V=!0;else{var O=n(c);O!==null&&A(w,O.startTime-j),V=!1}return V}finally{d=null,g=P,x=!1}}var L=!1,z=null,B=-1,X=5,$=-1;function Q(){return!(e.unstable_now()-$<X)}function te(){if(z!==null){var k=e.unstable_now();$=k;var j=!0;try{j=z(!0,k)}finally{j?ce():(L=!1,z=null)}}else L=!1}var ce;if(typeof f=="function")ce=function(){f(te)};else if(typeof MessageChannel<"u"){var ge=new MessageChannel,Re=ge.port2;ge.port1.onmessage=te,ce=function(){Re.postMessage(null)}}else ce=function(){R(te,0)};function se(k){z=k,L||(L=!0,ce())}function A(k,j){B=R(function(){k(e.unstable_now())},j)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(k){k.callback=null},e.unstable_continueExecution=function(){S||x||(S=!0,se(T))},e.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<k?Math.floor(1e3/k):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(k){switch(g){case 1:case 2:case 3:var j=3;break;default:j=g}var P=g;g=j;try{return k()}finally{g=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(k,j){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var P=g;g=k;try{return j()}finally{g=P}},e.unstable_scheduleCallback=function(k,j,P){var _=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?_+P:_):P=_,k){case 1:var U=-1;break;case 2:U=250;break;case 5:U=1073741823;break;case 4:U=1e4;break;default:U=5e3}return U=P+U,k={id:y++,callback:j,priorityLevel:k,startTime:P,expirationTime:U,sortIndex:-1},P>_?(k.sortIndex=P,t(c,k),n(u)===null&&k===n(c)&&(C?(h(B),B=-1):C=!0,A(w,P-_))):(k.sortIndex=U,t(u,k),S||x||(S=!0,se(T))),k},e.unstable_shouldYield=Q,e.unstable_wrapCallback=function(k){var j=g;return function(){var P=g;g=j;try{return k.apply(this,arguments)}finally{g=P}}}})(Nu);Ru.exports=Nu;var Ef=Ru.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jf=p,Qe=Ef;function I(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var zu=new Set,Ar={};function Sn(e,t){Jn(e,t),Jn(e+"Capture",t)}function Jn(e,t){for(Ar[e]=t,e=0;e<t.length;e++)zu.add(t[e])}var Tt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vo=Object.prototype.hasOwnProperty,Tf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Zs={},el={};function If(e){return Vo.call(el,e)?!0:Vo.call(Zs,e)?!1:Tf.test(e)?el[e]=!0:(Zs[e]=!0,!1)}function _f(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Rf(e,t,n,r){if(t===null||typeof t>"u"||_f(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Me(e,t,n,r,a,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var _e={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){_e[e]=new Me(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];_e[t]=new Me(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){_e[e]=new Me(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){_e[e]=new Me(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){_e[e]=new Me(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){_e[e]=new Me(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){_e[e]=new Me(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){_e[e]=new Me(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){_e[e]=new Me(e,5,!1,e.toLowerCase(),null,!1,!1)});var Gi=/[\-:]([a-z])/g;function Yi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Gi,Yi);_e[t]=new Me(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Gi,Yi);_e[t]=new Me(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Gi,Yi);_e[t]=new Me(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){_e[e]=new Me(e,1,!1,e.toLowerCase(),null,!1,!1)});_e.xlinkHref=new Me("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){_e[e]=new Me(e,1,!1,e.toLowerCase(),null,!0,!0)});function Qi(e,t,n,r){var a=_e.hasOwnProperty(t)?_e[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Rf(t,n,a,r)&&(n=null),r||a===null?If(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Nt=jf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Qr=Symbol.for("react.element"),En=Symbol.for("react.portal"),jn=Symbol.for("react.fragment"),Ki=Symbol.for("react.strict_mode"),Go=Symbol.for("react.profiler"),Lu=Symbol.for("react.provider"),Pu=Symbol.for("react.context"),Xi=Symbol.for("react.forward_ref"),Yo=Symbol.for("react.suspense"),Qo=Symbol.for("react.suspense_list"),Zi=Symbol.for("react.memo"),Dt=Symbol.for("react.lazy"),Bu=Symbol.for("react.offscreen"),tl=Symbol.iterator;function ar(e){return e===null||typeof e!="object"?null:(e=tl&&e[tl]||e["@@iterator"],typeof e=="function"?e:null)}var he=Object.assign,go;function fr(e){if(go===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);go=t&&t[1]||""}return`
`+go+e}var yo=!1;function vo(e,t){if(!e||yo)return"";yo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var a=c.stack.split(`
`),o=r.stack.split(`
`),i=a.length-1,l=o.length-1;1<=i&&0<=l&&a[i]!==o[l];)l--;for(;1<=i&&0<=l;i--,l--)if(a[i]!==o[l]){if(i!==1||l!==1)do if(i--,l--,0>l||a[i]!==o[l]){var u=`
`+a[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=l);break}}}finally{yo=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?fr(e):""}function Nf(e){switch(e.tag){case 5:return fr(e.type);case 16:return fr("Lazy");case 13:return fr("Suspense");case 19:return fr("SuspenseList");case 0:case 2:case 15:return e=vo(e.type,!1),e;case 11:return e=vo(e.type.render,!1),e;case 1:return e=vo(e.type,!0),e;default:return""}}function Ko(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case jn:return"Fragment";case En:return"Portal";case Go:return"Profiler";case Ki:return"StrictMode";case Yo:return"Suspense";case Qo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Pu:return(e.displayName||"Context")+".Consumer";case Lu:return(e._context.displayName||"Context")+".Provider";case Xi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Zi:return t=e.displayName||null,t!==null?t:Ko(e.type)||"Memo";case Dt:t=e._payload,e=e._init;try{return Ko(e(t))}catch{}}return null}function zf(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ko(t);case 8:return t===Ki?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Zt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Du(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Lf(e){var t=Du(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Kr(e){e._valueTracker||(e._valueTracker=Lf(e))}function Ou(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Du(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ca(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xo(e,t){var n=t.checked;return he({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function nl(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Zt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Fu(e,t){t=t.checked,t!=null&&Qi(e,"checked",t,!1)}function Zo(e,t){Fu(e,t);var n=Zt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ei(e,t.type,n):t.hasOwnProperty("defaultValue")&&ei(e,t.type,Zt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function rl(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ei(e,t,n){(t!=="number"||Ca(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var pr=Array.isArray;function On(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Zt(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function ti(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));return he({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function al(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(I(92));if(pr(n)){if(1<n.length)throw Error(I(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Zt(n)}}function Mu(e,t){var n=Zt(t.value),r=Zt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ol(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Hu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ni(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Hu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Xr,Uu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Xr=Xr||document.createElement("div"),Xr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Xr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Er(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var gr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Pf=["Webkit","ms","Moz","O"];Object.keys(gr).forEach(function(e){Pf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),gr[t]=gr[e]})});function $u(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||gr.hasOwnProperty(e)&&gr[e]?(""+t).trim():t+"px"}function Wu(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=$u(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}var Bf=he({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ri(e,t){if(t){if(Bf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(I(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))}if(t.style!=null&&typeof t.style!="object")throw Error(I(62))}}function ai(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var oi=null;function es(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ii=null,Fn=null,Mn=null;function il(e){if(e=Vr(e)){if(typeof ii!="function")throw Error(I(280));var t=e.stateNode;t&&(t=eo(t),ii(e.stateNode,e.type,t))}}function Ju(e){Fn?Mn?Mn.push(e):Mn=[e]:Fn=e}function qu(){if(Fn){var e=Fn,t=Mn;if(Mn=Fn=null,il(e),t)for(e=0;e<t.length;e++)il(t[e])}}function Vu(e,t){return e(t)}function Gu(){}var xo=!1;function Yu(e,t,n){if(xo)return e(t,n);xo=!0;try{return Vu(e,t,n)}finally{xo=!1,(Fn!==null||Mn!==null)&&(Gu(),qu())}}function jr(e,t){var n=e.stateNode;if(n===null)return null;var r=eo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(I(231,t,typeof n));return n}var si=!1;if(Tt)try{var or={};Object.defineProperty(or,"passive",{get:function(){si=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{si=!1}function Df(e,t,n,r,a,o,i,l,u){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(y){this.onError(y)}}var yr=!1,Aa=null,Ea=!1,li=null,Of={onError:function(e){yr=!0,Aa=e}};function Ff(e,t,n,r,a,o,i,l,u){yr=!1,Aa=null,Df.apply(Of,arguments)}function Mf(e,t,n,r,a,o,i,l,u){if(Ff.apply(this,arguments),yr){if(yr){var c=Aa;yr=!1,Aa=null}else throw Error(I(198));Ea||(Ea=!0,li=c)}}function bn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Qu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function sl(e){if(bn(e)!==e)throw Error(I(188))}function Hf(e){var t=e.alternate;if(!t){if(t=bn(e),t===null)throw Error(I(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return sl(a),e;if(o===r)return sl(a),t;o=o.sibling}throw Error(I(188))}if(n.return!==r.return)n=a,r=o;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i)throw Error(I(189))}}if(n.alternate!==r)throw Error(I(190))}if(n.tag!==3)throw Error(I(188));return n.stateNode.current===n?e:t}function Ku(e){return e=Hf(e),e!==null?Xu(e):null}function Xu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Xu(e);if(t!==null)return t;e=e.sibling}return null}var Zu=Qe.unstable_scheduleCallback,ll=Qe.unstable_cancelCallback,Uf=Qe.unstable_shouldYield,$f=Qe.unstable_requestPaint,ve=Qe.unstable_now,Wf=Qe.unstable_getCurrentPriorityLevel,ts=Qe.unstable_ImmediatePriority,ec=Qe.unstable_UserBlockingPriority,ja=Qe.unstable_NormalPriority,Jf=Qe.unstable_LowPriority,tc=Qe.unstable_IdlePriority,Qa=null,vt=null;function qf(e){if(vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(Qa,e,void 0,(e.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:Yf,Vf=Math.log,Gf=Math.LN2;function Yf(e){return e>>>=0,e===0?32:31-(Vf(e)/Gf|0)|0}var Zr=64,ea=4194304;function mr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ta(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~a;l!==0?r=mr(l):(o&=i,o!==0&&(r=mr(o)))}else i=n&~a,i!==0?r=mr(i):o!==0&&(r=mr(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&a)&&(a=r&-r,o=t&-t,a>=o||a===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-dt(t),a=1<<n,r|=e[n],t&=~a;return r}function Qf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Kf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-dt(o),l=1<<i,u=a[i];u===-1?(!(l&n)||l&r)&&(a[i]=Qf(l,t)):u<=t&&(e.expiredLanes|=l),o&=~l}}function ui(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function nc(){var e=Zr;return Zr<<=1,!(Zr&4194240)&&(Zr=64),e}function wo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Jr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-dt(t),e[t]=n}function Xf(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-dt(n),o=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~o}}function ns(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-dt(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}var ne=0;function rc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var ac,rs,oc,ic,sc,ci=!1,ta=[],Wt=null,Jt=null,qt=null,Tr=new Map,Ir=new Map,Ft=[],Zf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ul(e,t){switch(e){case"focusin":case"focusout":Wt=null;break;case"dragenter":case"dragleave":Jt=null;break;case"mouseover":case"mouseout":qt=null;break;case"pointerover":case"pointerout":Tr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ir.delete(t.pointerId)}}function ir(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=Vr(t),t!==null&&rs(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function ep(e,t,n,r,a){switch(t){case"focusin":return Wt=ir(Wt,e,t,n,r,a),!0;case"dragenter":return Jt=ir(Jt,e,t,n,r,a),!0;case"mouseover":return qt=ir(qt,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return Tr.set(o,ir(Tr.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,Ir.set(o,ir(Ir.get(o)||null,e,t,n,r,a)),!0}return!1}function lc(e){var t=dn(e.target);if(t!==null){var n=bn(t);if(n!==null){if(t=n.tag,t===13){if(t=Qu(n),t!==null){e.blockedOn=t,sc(e.priority,function(){oc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ma(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=di(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);oi=r,n.target.dispatchEvent(r),oi=null}else return t=Vr(n),t!==null&&rs(t),e.blockedOn=n,!1;t.shift()}return!0}function cl(e,t,n){ma(e)&&n.delete(t)}function tp(){ci=!1,Wt!==null&&ma(Wt)&&(Wt=null),Jt!==null&&ma(Jt)&&(Jt=null),qt!==null&&ma(qt)&&(qt=null),Tr.forEach(cl),Ir.forEach(cl)}function sr(e,t){e.blockedOn===t&&(e.blockedOn=null,ci||(ci=!0,Qe.unstable_scheduleCallback(Qe.unstable_NormalPriority,tp)))}function _r(e){function t(a){return sr(a,e)}if(0<ta.length){sr(ta[0],e);for(var n=1;n<ta.length;n++){var r=ta[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Wt!==null&&sr(Wt,e),Jt!==null&&sr(Jt,e),qt!==null&&sr(qt,e),Tr.forEach(t),Ir.forEach(t),n=0;n<Ft.length;n++)r=Ft[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ft.length&&(n=Ft[0],n.blockedOn===null);)lc(n),n.blockedOn===null&&Ft.shift()}var Hn=Nt.ReactCurrentBatchConfig,Ia=!0;function np(e,t,n,r){var a=ne,o=Hn.transition;Hn.transition=null;try{ne=1,as(e,t,n,r)}finally{ne=a,Hn.transition=o}}function rp(e,t,n,r){var a=ne,o=Hn.transition;Hn.transition=null;try{ne=4,as(e,t,n,r)}finally{ne=a,Hn.transition=o}}function as(e,t,n,r){if(Ia){var a=di(e,t,n,r);if(a===null)_o(e,t,r,_a,n),ul(e,r);else if(ep(a,e,t,n,r))r.stopPropagation();else if(ul(e,r),t&4&&-1<Zf.indexOf(e)){for(;a!==null;){var o=Vr(a);if(o!==null&&ac(o),o=di(e,t,n,r),o===null&&_o(e,t,r,_a,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else _o(e,t,r,null,n)}}var _a=null;function di(e,t,n,r){if(_a=null,e=es(r),e=dn(e),e!==null)if(t=bn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Qu(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return _a=e,null}function uc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Wf()){case ts:return 1;case ec:return 4;case ja:case Jf:return 16;case tc:return 536870912;default:return 16}default:return 16}}var Ht=null,os=null,ha=null;function cc(){if(ha)return ha;var e,t=os,n=t.length,r,a="value"in Ht?Ht.value:Ht.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===a[o-r];r++);return ha=a.slice(e,1<r?1-r:void 0)}function ga(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function na(){return!0}function dl(){return!1}function Xe(e){function t(n,r,a,o,i){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?na:dl,this.isPropagationStopped=dl,this}return he(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=na)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=na)},persist:function(){},isPersistent:na}),t}var Zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},is=Xe(Zn),qr=he({},Zn,{view:0,detail:0}),ap=Xe(qr),So,bo,lr,Ka=he({},qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ss,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==lr&&(lr&&e.type==="mousemove"?(So=e.screenX-lr.screenX,bo=e.screenY-lr.screenY):bo=So=0,lr=e),So)},movementY:function(e){return"movementY"in e?e.movementY:bo}}),fl=Xe(Ka),op=he({},Ka,{dataTransfer:0}),ip=Xe(op),sp=he({},qr,{relatedTarget:0}),ko=Xe(sp),lp=he({},Zn,{animationName:0,elapsedTime:0,pseudoElement:0}),up=Xe(lp),cp=he({},Zn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),dp=Xe(cp),fp=he({},Zn,{data:0}),pl=Xe(fp),pp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hp[e])?!!t[e]:!1}function ss(){return gp}var yp=he({},qr,{key:function(e){if(e.key){var t=pp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ga(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ss,charCode:function(e){return e.type==="keypress"?ga(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ga(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vp=Xe(yp),xp=he({},Ka,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ml=Xe(xp),wp=he({},qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ss}),Sp=Xe(wp),bp=he({},Zn,{propertyName:0,elapsedTime:0,pseudoElement:0}),kp=Xe(bp),Cp=he({},Ka,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ap=Xe(Cp),Ep=[9,13,27,32],ls=Tt&&"CompositionEvent"in window,vr=null;Tt&&"documentMode"in document&&(vr=document.documentMode);var jp=Tt&&"TextEvent"in window&&!vr,dc=Tt&&(!ls||vr&&8<vr&&11>=vr),hl=" ",gl=!1;function fc(e,t){switch(e){case"keyup":return Ep.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Tn=!1;function Tp(e,t){switch(e){case"compositionend":return pc(t);case"keypress":return t.which!==32?null:(gl=!0,hl);case"textInput":return e=t.data,e===hl&&gl?null:e;default:return null}}function Ip(e,t){if(Tn)return e==="compositionend"||!ls&&fc(e,t)?(e=cc(),ha=os=Ht=null,Tn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return dc&&t.locale!=="ko"?null:t.data;default:return null}}var _p={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!_p[e.type]:t==="textarea"}function mc(e,t,n,r){Ju(r),t=Ra(t,"onChange"),0<t.length&&(n=new is("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var xr=null,Rr=null;function Rp(e){Ac(e,0)}function Xa(e){var t=Rn(e);if(Ou(t))return e}function Np(e,t){if(e==="change")return t}var hc=!1;if(Tt){var Co;if(Tt){var Ao="oninput"in document;if(!Ao){var vl=document.createElement("div");vl.setAttribute("oninput","return;"),Ao=typeof vl.oninput=="function"}Co=Ao}else Co=!1;hc=Co&&(!document.documentMode||9<document.documentMode)}function xl(){xr&&(xr.detachEvent("onpropertychange",gc),Rr=xr=null)}function gc(e){if(e.propertyName==="value"&&Xa(Rr)){var t=[];mc(t,Rr,e,es(e)),Yu(Rp,t)}}function zp(e,t,n){e==="focusin"?(xl(),xr=t,Rr=n,xr.attachEvent("onpropertychange",gc)):e==="focusout"&&xl()}function Lp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xa(Rr)}function Pp(e,t){if(e==="click")return Xa(t)}function Bp(e,t){if(e==="input"||e==="change")return Xa(t)}function Dp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var pt=typeof Object.is=="function"?Object.is:Dp;function Nr(e,t){if(pt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!Vo.call(t,a)||!pt(e[a],t[a]))return!1}return!0}function wl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sl(e,t){var n=wl(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=wl(n)}}function yc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?yc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function vc(){for(var e=window,t=Ca();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ca(e.document)}return t}function us(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Op(e){var t=vc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&yc(n.ownerDocument.documentElement,n)){if(r!==null&&us(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,o=Math.min(r.start,a);r=r.end===void 0?o:Math.min(r.end,a),!e.extend&&o>r&&(a=r,r=o,o=a),a=Sl(n,o);var i=Sl(n,r);a&&i&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Fp=Tt&&"documentMode"in document&&11>=document.documentMode,In=null,fi=null,wr=null,pi=!1;function bl(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;pi||In==null||In!==Ca(r)||(r=In,"selectionStart"in r&&us(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),wr&&Nr(wr,r)||(wr=r,r=Ra(fi,"onSelect"),0<r.length&&(t=new is("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=In)))}function ra(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var _n={animationend:ra("Animation","AnimationEnd"),animationiteration:ra("Animation","AnimationIteration"),animationstart:ra("Animation","AnimationStart"),transitionend:ra("Transition","TransitionEnd")},Eo={},xc={};Tt&&(xc=document.createElement("div").style,"AnimationEvent"in window||(delete _n.animationend.animation,delete _n.animationiteration.animation,delete _n.animationstart.animation),"TransitionEvent"in window||delete _n.transitionend.transition);function Za(e){if(Eo[e])return Eo[e];if(!_n[e])return e;var t=_n[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in xc)return Eo[e]=t[n];return e}var wc=Za("animationend"),Sc=Za("animationiteration"),bc=Za("animationstart"),kc=Za("transitionend"),Cc=new Map,kl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tn(e,t){Cc.set(e,t),Sn(t,[e])}for(var jo=0;jo<kl.length;jo++){var To=kl[jo],Mp=To.toLowerCase(),Hp=To[0].toUpperCase()+To.slice(1);tn(Mp,"on"+Hp)}tn(wc,"onAnimationEnd");tn(Sc,"onAnimationIteration");tn(bc,"onAnimationStart");tn("dblclick","onDoubleClick");tn("focusin","onFocus");tn("focusout","onBlur");tn(kc,"onTransitionEnd");Jn("onMouseEnter",["mouseout","mouseover"]);Jn("onMouseLeave",["mouseout","mouseover"]);Jn("onPointerEnter",["pointerout","pointerover"]);Jn("onPointerLeave",["pointerout","pointerover"]);Sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Sn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Up=new Set("cancel close invalid load scroll toggle".split(" ").concat(hr));function Cl(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Mf(r,t,void 0,e),e.currentTarget=null}function Ac(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],u=l.instance,c=l.currentTarget;if(l=l.listener,u!==o&&a.isPropagationStopped())break e;Cl(a,l,c),o=u}else for(i=0;i<r.length;i++){if(l=r[i],u=l.instance,c=l.currentTarget,l=l.listener,u!==o&&a.isPropagationStopped())break e;Cl(a,l,c),o=u}}}if(Ea)throw e=li,Ea=!1,li=null,e}function le(e,t){var n=t[vi];n===void 0&&(n=t[vi]=new Set);var r=e+"__bubble";n.has(r)||(Ec(t,e,2,!1),n.add(r))}function Io(e,t,n){var r=0;t&&(r|=4),Ec(n,e,r,t)}var aa="_reactListening"+Math.random().toString(36).slice(2);function zr(e){if(!e[aa]){e[aa]=!0,zu.forEach(function(n){n!=="selectionchange"&&(Up.has(n)||Io(n,!1,e),Io(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[aa]||(t[aa]=!0,Io("selectionchange",!1,t))}}function Ec(e,t,n,r){switch(uc(t)){case 1:var a=np;break;case 4:a=rp;break;default:a=as}n=a.bind(null,t,n,e),a=void 0,!si||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function _o(e,t,n,r,a){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(i===4)for(i=r.return;i!==null;){var u=i.tag;if((u===3||u===4)&&(u=i.stateNode.containerInfo,u===a||u.nodeType===8&&u.parentNode===a))return;i=i.return}for(;l!==null;){if(i=dn(l),i===null)return;if(u=i.tag,u===5||u===6){r=o=i;continue e}l=l.parentNode}}r=r.return}Yu(function(){var c=o,y=es(n),d=[];e:{var g=Cc.get(e);if(g!==void 0){var x=is,S=e;switch(e){case"keypress":if(ga(n)===0)break e;case"keydown":case"keyup":x=vp;break;case"focusin":S="focus",x=ko;break;case"focusout":S="blur",x=ko;break;case"beforeblur":case"afterblur":x=ko;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=fl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=ip;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Sp;break;case wc:case Sc:case bc:x=up;break;case kc:x=kp;break;case"scroll":x=ap;break;case"wheel":x=Ap;break;case"copy":case"cut":case"paste":x=dp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=ml}var C=(t&4)!==0,R=!C&&e==="scroll",h=C?g!==null?g+"Capture":null:g;C=[];for(var f=c,m;f!==null;){m=f;var w=m.stateNode;if(m.tag===5&&w!==null&&(m=w,h!==null&&(w=jr(f,h),w!=null&&C.push(Lr(f,w,m)))),R)break;f=f.return}0<C.length&&(g=new x(g,S,null,n,y),d.push({event:g,listeners:C}))}}if(!(t&7)){e:{if(g=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",g&&n!==oi&&(S=n.relatedTarget||n.fromElement)&&(dn(S)||S[It]))break e;if((x||g)&&(g=y.window===y?y:(g=y.ownerDocument)?g.defaultView||g.parentWindow:window,x?(S=n.relatedTarget||n.toElement,x=c,S=S?dn(S):null,S!==null&&(R=bn(S),S!==R||S.tag!==5&&S.tag!==6)&&(S=null)):(x=null,S=c),x!==S)){if(C=fl,w="onMouseLeave",h="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(C=ml,w="onPointerLeave",h="onPointerEnter",f="pointer"),R=x==null?g:Rn(x),m=S==null?g:Rn(S),g=new C(w,f+"leave",x,n,y),g.target=R,g.relatedTarget=m,w=null,dn(y)===c&&(C=new C(h,f+"enter",S,n,y),C.target=m,C.relatedTarget=R,w=C),R=w,x&&S)t:{for(C=x,h=S,f=0,m=C;m;m=Cn(m))f++;for(m=0,w=h;w;w=Cn(w))m++;for(;0<f-m;)C=Cn(C),f--;for(;0<m-f;)h=Cn(h),m--;for(;f--;){if(C===h||h!==null&&C===h.alternate)break t;C=Cn(C),h=Cn(h)}C=null}else C=null;x!==null&&Al(d,g,x,C,!1),S!==null&&R!==null&&Al(d,R,S,C,!0)}}e:{if(g=c?Rn(c):window,x=g.nodeName&&g.nodeName.toLowerCase(),x==="select"||x==="input"&&g.type==="file")var T=Np;else if(yl(g))if(hc)T=Bp;else{T=Lp;var L=zp}else(x=g.nodeName)&&x.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(T=Pp);if(T&&(T=T(e,c))){mc(d,T,n,y);break e}L&&L(e,g,c),e==="focusout"&&(L=g._wrapperState)&&L.controlled&&g.type==="number"&&ei(g,"number",g.value)}switch(L=c?Rn(c):window,e){case"focusin":(yl(L)||L.contentEditable==="true")&&(In=L,fi=c,wr=null);break;case"focusout":wr=fi=In=null;break;case"mousedown":pi=!0;break;case"contextmenu":case"mouseup":case"dragend":pi=!1,bl(d,n,y);break;case"selectionchange":if(Fp)break;case"keydown":case"keyup":bl(d,n,y)}var z;if(ls)e:{switch(e){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else Tn?fc(e,n)&&(B="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(B="onCompositionStart");B&&(dc&&n.locale!=="ko"&&(Tn||B!=="onCompositionStart"?B==="onCompositionEnd"&&Tn&&(z=cc()):(Ht=y,os="value"in Ht?Ht.value:Ht.textContent,Tn=!0)),L=Ra(c,B),0<L.length&&(B=new pl(B,e,null,n,y),d.push({event:B,listeners:L}),z?B.data=z:(z=pc(n),z!==null&&(B.data=z)))),(z=jp?Tp(e,n):Ip(e,n))&&(c=Ra(c,"onBeforeInput"),0<c.length&&(y=new pl("onBeforeInput","beforeinput",null,n,y),d.push({event:y,listeners:c}),y.data=z))}Ac(d,t)})}function Lr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ra(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;a.tag===5&&o!==null&&(a=o,o=jr(e,n),o!=null&&r.unshift(Lr(e,o,a)),o=jr(e,t),o!=null&&r.push(Lr(e,o,a))),e=e.return}return r}function Cn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Al(e,t,n,r,a){for(var o=t._reactName,i=[];n!==null&&n!==r;){var l=n,u=l.alternate,c=l.stateNode;if(u!==null&&u===r)break;l.tag===5&&c!==null&&(l=c,a?(u=jr(n,o),u!=null&&i.unshift(Lr(n,u,l))):a||(u=jr(n,o),u!=null&&i.push(Lr(n,u,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var $p=/\r\n?/g,Wp=/\u0000|\uFFFD/g;function El(e){return(typeof e=="string"?e:""+e).replace($p,`
`).replace(Wp,"")}function oa(e,t,n){if(t=El(t),El(e)!==t&&n)throw Error(I(425))}function Na(){}var mi=null,hi=null;function gi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var yi=typeof setTimeout=="function"?setTimeout:void 0,Jp=typeof clearTimeout=="function"?clearTimeout:void 0,jl=typeof Promise=="function"?Promise:void 0,qp=typeof queueMicrotask=="function"?queueMicrotask:typeof jl<"u"?function(e){return jl.resolve(null).then(e).catch(Vp)}:yi;function Vp(e){setTimeout(function(){throw e})}function Ro(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),_r(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);_r(t)}function Vt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Tl(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var er=Math.random().toString(36).slice(2),yt="__reactFiber$"+er,Pr="__reactProps$"+er,It="__reactContainer$"+er,vi="__reactEvents$"+er,Gp="__reactListeners$"+er,Yp="__reactHandles$"+er;function dn(e){var t=e[yt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[It]||n[yt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Tl(e);e!==null;){if(n=e[yt])return n;e=Tl(e)}return t}e=n,n=e.parentNode}return null}function Vr(e){return e=e[yt]||e[It],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Rn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(I(33))}function eo(e){return e[Pr]||null}var xi=[],Nn=-1;function nn(e){return{current:e}}function ue(e){0>Nn||(e.current=xi[Nn],xi[Nn]=null,Nn--)}function ie(e,t){Nn++,xi[Nn]=e.current,e.current=t}var en={},Pe=nn(en),$e=nn(!1),gn=en;function qn(e,t){var n=e.type.contextTypes;if(!n)return en;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},o;for(o in n)a[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function We(e){return e=e.childContextTypes,e!=null}function za(){ue($e),ue(Pe)}function Il(e,t,n){if(Pe.current!==en)throw Error(I(168));ie(Pe,t),ie($e,n)}function jc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(I(108,zf(e)||"Unknown",a));return he({},n,r)}function La(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||en,gn=Pe.current,ie(Pe,e),ie($e,$e.current),!0}function _l(e,t,n){var r=e.stateNode;if(!r)throw Error(I(169));n?(e=jc(e,t,gn),r.__reactInternalMemoizedMergedChildContext=e,ue($e),ue(Pe),ie(Pe,e)):ue($e),ie($e,n)}var kt=null,to=!1,No=!1;function Tc(e){kt===null?kt=[e]:kt.push(e)}function Qp(e){to=!0,Tc(e)}function rn(){if(!No&&kt!==null){No=!0;var e=0,t=ne;try{var n=kt;for(ne=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}kt=null,to=!1}catch(a){throw kt!==null&&(kt=kt.slice(e+1)),Zu(ts,rn),a}finally{ne=t,No=!1}}return null}var zn=[],Ln=0,Pa=null,Ba=0,et=[],tt=0,yn=null,At=1,Et="";function ln(e,t){zn[Ln++]=Ba,zn[Ln++]=Pa,Pa=e,Ba=t}function Ic(e,t,n){et[tt++]=At,et[tt++]=Et,et[tt++]=yn,yn=e;var r=At;e=Et;var a=32-dt(r)-1;r&=~(1<<a),n+=1;var o=32-dt(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,At=1<<32-dt(t)+a|n<<a|r,Et=o+e}else At=1<<o|n<<a|r,Et=e}function cs(e){e.return!==null&&(ln(e,1),Ic(e,1,0))}function ds(e){for(;e===Pa;)Pa=zn[--Ln],zn[Ln]=null,Ba=zn[--Ln],zn[Ln]=null;for(;e===yn;)yn=et[--tt],et[tt]=null,Et=et[--tt],et[tt]=null,At=et[--tt],et[tt]=null}var Ye=null,Ve=null,de=!1,ct=null;function _c(e,t){var n=nt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Rl(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ye=e,Ve=Vt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ye=e,Ve=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=yn!==null?{id:At,overflow:Et}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=nt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ye=e,Ve=null,!0):!1;default:return!1}}function wi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Si(e){if(de){var t=Ve;if(t){var n=t;if(!Rl(e,t)){if(wi(e))throw Error(I(418));t=Vt(n.nextSibling);var r=Ye;t&&Rl(e,t)?_c(r,n):(e.flags=e.flags&-4097|2,de=!1,Ye=e)}}else{if(wi(e))throw Error(I(418));e.flags=e.flags&-4097|2,de=!1,Ye=e}}}function Nl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ye=e}function ia(e){if(e!==Ye)return!1;if(!de)return Nl(e),de=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!gi(e.type,e.memoizedProps)),t&&(t=Ve)){if(wi(e))throw Rc(),Error(I(418));for(;t;)_c(e,t),t=Vt(t.nextSibling)}if(Nl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Ve=Vt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Ve=null}}else Ve=Ye?Vt(e.stateNode.nextSibling):null;return!0}function Rc(){for(var e=Ve;e;)e=Vt(e.nextSibling)}function Vn(){Ve=Ye=null,de=!1}function fs(e){ct===null?ct=[e]:ct.push(e)}var Kp=Nt.ReactCurrentBatchConfig;function ur(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(I(309));var r=n.stateNode}if(!r)throw Error(I(147,e));var a=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var l=a.refs;i===null?delete l[o]:l[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(I(284));if(!n._owner)throw Error(I(290,e))}return e}function sa(e,t){throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function zl(e){var t=e._init;return t(e._payload)}function Nc(e){function t(h,f){if(e){var m=h.deletions;m===null?(h.deletions=[f],h.flags|=16):m.push(f)}}function n(h,f){if(!e)return null;for(;f!==null;)t(h,f),f=f.sibling;return null}function r(h,f){for(h=new Map;f!==null;)f.key!==null?h.set(f.key,f):h.set(f.index,f),f=f.sibling;return h}function a(h,f){return h=Kt(h,f),h.index=0,h.sibling=null,h}function o(h,f,m){return h.index=m,e?(m=h.alternate,m!==null?(m=m.index,m<f?(h.flags|=2,f):m):(h.flags|=2,f)):(h.flags|=1048576,f)}function i(h){return e&&h.alternate===null&&(h.flags|=2),h}function l(h,f,m,w){return f===null||f.tag!==6?(f=Fo(m,h.mode,w),f.return=h,f):(f=a(f,m),f.return=h,f)}function u(h,f,m,w){var T=m.type;return T===jn?y(h,f,m.props.children,w,m.key):f!==null&&(f.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Dt&&zl(T)===f.type)?(w=a(f,m.props),w.ref=ur(h,f,m),w.return=h,w):(w=ka(m.type,m.key,m.props,null,h.mode,w),w.ref=ur(h,f,m),w.return=h,w)}function c(h,f,m,w){return f===null||f.tag!==4||f.stateNode.containerInfo!==m.containerInfo||f.stateNode.implementation!==m.implementation?(f=Mo(m,h.mode,w),f.return=h,f):(f=a(f,m.children||[]),f.return=h,f)}function y(h,f,m,w,T){return f===null||f.tag!==7?(f=hn(m,h.mode,w,T),f.return=h,f):(f=a(f,m),f.return=h,f)}function d(h,f,m){if(typeof f=="string"&&f!==""||typeof f=="number")return f=Fo(""+f,h.mode,m),f.return=h,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Qr:return m=ka(f.type,f.key,f.props,null,h.mode,m),m.ref=ur(h,null,f),m.return=h,m;case En:return f=Mo(f,h.mode,m),f.return=h,f;case Dt:var w=f._init;return d(h,w(f._payload),m)}if(pr(f)||ar(f))return f=hn(f,h.mode,m,null),f.return=h,f;sa(h,f)}return null}function g(h,f,m,w){var T=f!==null?f.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return T!==null?null:l(h,f,""+m,w);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Qr:return m.key===T?u(h,f,m,w):null;case En:return m.key===T?c(h,f,m,w):null;case Dt:return T=m._init,g(h,f,T(m._payload),w)}if(pr(m)||ar(m))return T!==null?null:y(h,f,m,w,null);sa(h,m)}return null}function x(h,f,m,w,T){if(typeof w=="string"&&w!==""||typeof w=="number")return h=h.get(m)||null,l(f,h,""+w,T);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Qr:return h=h.get(w.key===null?m:w.key)||null,u(f,h,w,T);case En:return h=h.get(w.key===null?m:w.key)||null,c(f,h,w,T);case Dt:var L=w._init;return x(h,f,m,L(w._payload),T)}if(pr(w)||ar(w))return h=h.get(m)||null,y(f,h,w,T,null);sa(f,w)}return null}function S(h,f,m,w){for(var T=null,L=null,z=f,B=f=0,X=null;z!==null&&B<m.length;B++){z.index>B?(X=z,z=null):X=z.sibling;var $=g(h,z,m[B],w);if($===null){z===null&&(z=X);break}e&&z&&$.alternate===null&&t(h,z),f=o($,f,B),L===null?T=$:L.sibling=$,L=$,z=X}if(B===m.length)return n(h,z),de&&ln(h,B),T;if(z===null){for(;B<m.length;B++)z=d(h,m[B],w),z!==null&&(f=o(z,f,B),L===null?T=z:L.sibling=z,L=z);return de&&ln(h,B),T}for(z=r(h,z);B<m.length;B++)X=x(z,h,B,m[B],w),X!==null&&(e&&X.alternate!==null&&z.delete(X.key===null?B:X.key),f=o(X,f,B),L===null?T=X:L.sibling=X,L=X);return e&&z.forEach(function(Q){return t(h,Q)}),de&&ln(h,B),T}function C(h,f,m,w){var T=ar(m);if(typeof T!="function")throw Error(I(150));if(m=T.call(m),m==null)throw Error(I(151));for(var L=T=null,z=f,B=f=0,X=null,$=m.next();z!==null&&!$.done;B++,$=m.next()){z.index>B?(X=z,z=null):X=z.sibling;var Q=g(h,z,$.value,w);if(Q===null){z===null&&(z=X);break}e&&z&&Q.alternate===null&&t(h,z),f=o(Q,f,B),L===null?T=Q:L.sibling=Q,L=Q,z=X}if($.done)return n(h,z),de&&ln(h,B),T;if(z===null){for(;!$.done;B++,$=m.next())$=d(h,$.value,w),$!==null&&(f=o($,f,B),L===null?T=$:L.sibling=$,L=$);return de&&ln(h,B),T}for(z=r(h,z);!$.done;B++,$=m.next())$=x(z,h,B,$.value,w),$!==null&&(e&&$.alternate!==null&&z.delete($.key===null?B:$.key),f=o($,f,B),L===null?T=$:L.sibling=$,L=$);return e&&z.forEach(function(te){return t(h,te)}),de&&ln(h,B),T}function R(h,f,m,w){if(typeof m=="object"&&m!==null&&m.type===jn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Qr:e:{for(var T=m.key,L=f;L!==null;){if(L.key===T){if(T=m.type,T===jn){if(L.tag===7){n(h,L.sibling),f=a(L,m.props.children),f.return=h,h=f;break e}}else if(L.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Dt&&zl(T)===L.type){n(h,L.sibling),f=a(L,m.props),f.ref=ur(h,L,m),f.return=h,h=f;break e}n(h,L);break}else t(h,L);L=L.sibling}m.type===jn?(f=hn(m.props.children,h.mode,w,m.key),f.return=h,h=f):(w=ka(m.type,m.key,m.props,null,h.mode,w),w.ref=ur(h,f,m),w.return=h,h=w)}return i(h);case En:e:{for(L=m.key;f!==null;){if(f.key===L)if(f.tag===4&&f.stateNode.containerInfo===m.containerInfo&&f.stateNode.implementation===m.implementation){n(h,f.sibling),f=a(f,m.children||[]),f.return=h,h=f;break e}else{n(h,f);break}else t(h,f);f=f.sibling}f=Mo(m,h.mode,w),f.return=h,h=f}return i(h);case Dt:return L=m._init,R(h,f,L(m._payload),w)}if(pr(m))return S(h,f,m,w);if(ar(m))return C(h,f,m,w);sa(h,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,f!==null&&f.tag===6?(n(h,f.sibling),f=a(f,m),f.return=h,h=f):(n(h,f),f=Fo(m,h.mode,w),f.return=h,h=f),i(h)):n(h,f)}return R}var Gn=Nc(!0),zc=Nc(!1),Da=nn(null),Oa=null,Pn=null,ps=null;function ms(){ps=Pn=Oa=null}function hs(e){var t=Da.current;ue(Da),e._currentValue=t}function bi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Un(e,t){Oa=e,ps=Pn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Ue=!0),e.firstContext=null)}function at(e){var t=e._currentValue;if(ps!==e)if(e={context:e,memoizedValue:t,next:null},Pn===null){if(Oa===null)throw Error(I(308));Pn=e,Oa.dependencies={lanes:0,firstContext:e}}else Pn=Pn.next=e;return t}var fn=null;function gs(e){fn===null?fn=[e]:fn.push(e)}function Lc(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,gs(t)):(n.next=a.next,a.next=n),t.interleaved=n,_t(e,r)}function _t(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ot=!1;function ys(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Pc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function jt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Gt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,ee&2){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,_t(e,n)}return a=r.interleaved,a===null?(t.next=t,gs(r)):(t.next=a.next,a.next=t),r.interleaved=t,_t(e,n)}function ya(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ns(e,n)}}function Ll(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?a=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Fa(e,t,n,r){var a=e.updateQueue;Ot=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var u=l,c=u.next;u.next=null,i===null?o=c:i.next=c,i=u;var y=e.alternate;y!==null&&(y=y.updateQueue,l=y.lastBaseUpdate,l!==i&&(l===null?y.firstBaseUpdate=c:l.next=c,y.lastBaseUpdate=u))}if(o!==null){var d=a.baseState;i=0,y=c=u=null,l=o;do{var g=l.lane,x=l.eventTime;if((r&g)===g){y!==null&&(y=y.next={eventTime:x,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var S=e,C=l;switch(g=t,x=n,C.tag){case 1:if(S=C.payload,typeof S=="function"){d=S.call(x,d,g);break e}d=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=C.payload,g=typeof S=="function"?S.call(x,d,g):S,g==null)break e;d=he({},d,g);break e;case 2:Ot=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=a.effects,g===null?a.effects=[l]:g.push(l))}else x={eventTime:x,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},y===null?(c=y=x,u=d):y=y.next=x,i|=g;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;g=l,l=g.next,g.next=null,a.lastBaseUpdate=g,a.shared.pending=null}}while(!0);if(y===null&&(u=d),a.baseState=u,a.firstBaseUpdate=c,a.lastBaseUpdate=y,t=a.shared.interleaved,t!==null){a=t;do i|=a.lane,a=a.next;while(a!==t)}else o===null&&(a.shared.lanes=0);xn|=i,e.lanes=i,e.memoizedState=d}}function Pl(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(I(191,a));a.call(r)}}}var Gr={},xt=nn(Gr),Br=nn(Gr),Dr=nn(Gr);function pn(e){if(e===Gr)throw Error(I(174));return e}function vs(e,t){switch(ie(Dr,t),ie(Br,e),ie(xt,Gr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ni(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ni(t,e)}ue(xt),ie(xt,t)}function Yn(){ue(xt),ue(Br),ue(Dr)}function Bc(e){pn(Dr.current);var t=pn(xt.current),n=ni(t,e.type);t!==n&&(ie(Br,e),ie(xt,n))}function xs(e){Br.current===e&&(ue(xt),ue(Br))}var pe=nn(0);function Ma(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var zo=[];function ws(){for(var e=0;e<zo.length;e++)zo[e]._workInProgressVersionPrimary=null;zo.length=0}var va=Nt.ReactCurrentDispatcher,Lo=Nt.ReactCurrentBatchConfig,vn=0,me=null,Ce=null,Ee=null,Ha=!1,Sr=!1,Or=0,Xp=0;function Ne(){throw Error(I(321))}function Ss(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!pt(e[n],t[n]))return!1;return!0}function bs(e,t,n,r,a,o){if(vn=o,me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,va.current=e===null||e.memoizedState===null?nm:rm,e=n(r,a),Sr){o=0;do{if(Sr=!1,Or=0,25<=o)throw Error(I(301));o+=1,Ee=Ce=null,t.updateQueue=null,va.current=am,e=n(r,a)}while(Sr)}if(va.current=Ua,t=Ce!==null&&Ce.next!==null,vn=0,Ee=Ce=me=null,Ha=!1,t)throw Error(I(300));return e}function ks(){var e=Or!==0;return Or=0,e}function gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ee===null?me.memoizedState=Ee=e:Ee=Ee.next=e,Ee}function ot(){if(Ce===null){var e=me.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=Ee===null?me.memoizedState:Ee.next;if(t!==null)Ee=t,Ce=e;else{if(e===null)throw Error(I(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},Ee===null?me.memoizedState=Ee=e:Ee=Ee.next=e}return Ee}function Fr(e,t){return typeof t=="function"?t(e):t}function Po(e){var t=ot(),n=t.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=e;var r=Ce,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var i=a.next;a.next=o.next,o.next=i}r.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,r=r.baseState;var l=i=null,u=null,c=o;do{var y=c.lane;if((vn&y)===y)u!==null&&(u=u.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var d={lane:y,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};u===null?(l=u=d,i=r):u=u.next=d,me.lanes|=y,xn|=y}c=c.next}while(c!==null&&c!==o);u===null?i=r:u.next=l,pt(r,t.memoizedState)||(Ue=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do o=a.lane,me.lanes|=o,xn|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Bo(e){var t=ot(),n=t.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);pt(o,t.memoizedState)||(Ue=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Dc(){}function Oc(e,t){var n=me,r=ot(),a=t(),o=!pt(r.memoizedState,a);if(o&&(r.memoizedState=a,Ue=!0),r=r.queue,Cs(Hc.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Ee!==null&&Ee.memoizedState.tag&1){if(n.flags|=2048,Mr(9,Mc.bind(null,n,r,a,t),void 0,null),je===null)throw Error(I(349));vn&30||Fc(n,t,a)}return a}function Fc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=me.updateQueue,t===null?(t={lastEffect:null,stores:null},me.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Mc(e,t,n,r){t.value=n,t.getSnapshot=r,Uc(t)&&$c(e)}function Hc(e,t,n){return n(function(){Uc(t)&&$c(e)})}function Uc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!pt(e,n)}catch{return!0}}function $c(e){var t=_t(e,1);t!==null&&ft(t,e,1,-1)}function Bl(e){var t=gt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fr,lastRenderedState:e},t.queue=e,e=e.dispatch=tm.bind(null,me,e),[t.memoizedState,e]}function Mr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=me.updateQueue,t===null?(t={lastEffect:null,stores:null},me.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Wc(){return ot().memoizedState}function xa(e,t,n,r){var a=gt();me.flags|=e,a.memoizedState=Mr(1|t,n,void 0,r===void 0?null:r)}function no(e,t,n,r){var a=ot();r=r===void 0?null:r;var o=void 0;if(Ce!==null){var i=Ce.memoizedState;if(o=i.destroy,r!==null&&Ss(r,i.deps)){a.memoizedState=Mr(t,n,o,r);return}}me.flags|=e,a.memoizedState=Mr(1|t,n,o,r)}function Dl(e,t){return xa(8390656,8,e,t)}function Cs(e,t){return no(2048,8,e,t)}function Jc(e,t){return no(4,2,e,t)}function qc(e,t){return no(4,4,e,t)}function Vc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gc(e,t,n){return n=n!=null?n.concat([e]):null,no(4,4,Vc.bind(null,t,e),n)}function As(){}function Yc(e,t){var n=ot();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ss(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qc(e,t){var n=ot();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ss(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Kc(e,t,n){return vn&21?(pt(n,t)||(n=nc(),me.lanes|=n,xn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Ue=!0),e.memoizedState=n)}function Zp(e,t){var n=ne;ne=n!==0&&4>n?n:4,e(!0);var r=Lo.transition;Lo.transition={};try{e(!1),t()}finally{ne=n,Lo.transition=r}}function Xc(){return ot().memoizedState}function em(e,t,n){var r=Qt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Zc(e))ed(t,n);else if(n=Lc(e,t,n,r),n!==null){var a=Oe();ft(n,e,r,a),td(n,t,r)}}function tm(e,t,n){var r=Qt(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Zc(e))ed(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,pt(l,i)){var u=t.interleaved;u===null?(a.next=a,gs(t)):(a.next=u.next,u.next=a),t.interleaved=a;return}}catch{}finally{}n=Lc(e,t,a,r),n!==null&&(a=Oe(),ft(n,e,r,a),td(n,t,r))}}function Zc(e){var t=e.alternate;return e===me||t!==null&&t===me}function ed(e,t){Sr=Ha=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function td(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ns(e,n)}}var Ua={readContext:at,useCallback:Ne,useContext:Ne,useEffect:Ne,useImperativeHandle:Ne,useInsertionEffect:Ne,useLayoutEffect:Ne,useMemo:Ne,useReducer:Ne,useRef:Ne,useState:Ne,useDebugValue:Ne,useDeferredValue:Ne,useTransition:Ne,useMutableSource:Ne,useSyncExternalStore:Ne,useId:Ne,unstable_isNewReconciler:!1},nm={readContext:at,useCallback:function(e,t){return gt().memoizedState=[e,t===void 0?null:t],e},useContext:at,useEffect:Dl,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,xa(4194308,4,Vc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return xa(4194308,4,e,t)},useInsertionEffect:function(e,t){return xa(4,2,e,t)},useMemo:function(e,t){var n=gt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=gt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=em.bind(null,me,e),[r.memoizedState,e]},useRef:function(e){var t=gt();return e={current:e},t.memoizedState=e},useState:Bl,useDebugValue:As,useDeferredValue:function(e){return gt().memoizedState=e},useTransition:function(){var e=Bl(!1),t=e[0];return e=Zp.bind(null,e[1]),gt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=me,a=gt();if(de){if(n===void 0)throw Error(I(407));n=n()}else{if(n=t(),je===null)throw Error(I(349));vn&30||Fc(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Dl(Hc.bind(null,r,o,e),[e]),r.flags|=2048,Mr(9,Mc.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=gt(),t=je.identifierPrefix;if(de){var n=Et,r=At;n=(r&~(1<<32-dt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Or++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Xp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},rm={readContext:at,useCallback:Yc,useContext:at,useEffect:Cs,useImperativeHandle:Gc,useInsertionEffect:Jc,useLayoutEffect:qc,useMemo:Qc,useReducer:Po,useRef:Wc,useState:function(){return Po(Fr)},useDebugValue:As,useDeferredValue:function(e){var t=ot();return Kc(t,Ce.memoizedState,e)},useTransition:function(){var e=Po(Fr)[0],t=ot().memoizedState;return[e,t]},useMutableSource:Dc,useSyncExternalStore:Oc,useId:Xc,unstable_isNewReconciler:!1},am={readContext:at,useCallback:Yc,useContext:at,useEffect:Cs,useImperativeHandle:Gc,useInsertionEffect:Jc,useLayoutEffect:qc,useMemo:Qc,useReducer:Bo,useRef:Wc,useState:function(){return Bo(Fr)},useDebugValue:As,useDeferredValue:function(e){var t=ot();return Ce===null?t.memoizedState=e:Kc(t,Ce.memoizedState,e)},useTransition:function(){var e=Bo(Fr)[0],t=ot().memoizedState;return[e,t]},useMutableSource:Dc,useSyncExternalStore:Oc,useId:Xc,unstable_isNewReconciler:!1};function lt(e,t){if(e&&e.defaultProps){t=he({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ki(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:he({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ro={isMounted:function(e){return(e=e._reactInternals)?bn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Oe(),a=Qt(e),o=jt(r,a);o.payload=t,n!=null&&(o.callback=n),t=Gt(e,o,a),t!==null&&(ft(t,e,a,r),ya(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Oe(),a=Qt(e),o=jt(r,a);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Gt(e,o,a),t!==null&&(ft(t,e,a,r),ya(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Oe(),r=Qt(e),a=jt(n,r);a.tag=2,t!=null&&(a.callback=t),t=Gt(e,a,r),t!==null&&(ft(t,e,r,n),ya(t,e,r))}};function Ol(e,t,n,r,a,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(a,o):!0}function nd(e,t,n){var r=!1,a=en,o=t.contextType;return typeof o=="object"&&o!==null?o=at(o):(a=We(t)?gn:Pe.current,r=t.contextTypes,o=(r=r!=null)?qn(e,a):en),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ro,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=o),t}function Fl(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ro.enqueueReplaceState(t,t.state,null)}function Ci(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},ys(e);var o=t.contextType;typeof o=="object"&&o!==null?a.context=at(o):(o=We(t)?gn:Pe.current,a.context=qn(e,o)),a.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(ki(e,t,o,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&ro.enqueueReplaceState(a,a.state,null),Fa(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Qn(e,t){try{var n="",r=t;do n+=Nf(r),r=r.return;while(r);var a=n}catch(o){a=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:a,digest:null}}function Do(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ai(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var om=typeof WeakMap=="function"?WeakMap:Map;function rd(e,t,n){n=jt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Wa||(Wa=!0,Pi=r),Ai(e,t)},n}function ad(e,t,n){n=jt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){Ai(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Ai(e,t),typeof r!="function"&&(Yt===null?Yt=new Set([this]):Yt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Ml(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new om;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=xm.bind(null,e,t,n),t.then(e,e))}function Hl(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ul(e,t,n,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=jt(-1,1),t.tag=2,Gt(n,t,1))),n.lanes|=1),e)}var im=Nt.ReactCurrentOwner,Ue=!1;function De(e,t,n,r){t.child=e===null?zc(t,null,n,r):Gn(t,e.child,n,r)}function $l(e,t,n,r,a){n=n.render;var o=t.ref;return Un(t,a),r=bs(e,t,n,r,o,a),n=ks(),e!==null&&!Ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Rt(e,t,a)):(de&&n&&cs(t),t.flags|=1,De(e,t,r,a),t.child)}function Wl(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!zs(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,od(e,t,o,r,a)):(e=ka(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&a)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Nr,n(i,r)&&e.ref===t.ref)return Rt(e,t,a)}return t.flags|=1,e=Kt(o,r),e.ref=t.ref,e.return=t,t.child=e}function od(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if(Nr(o,r)&&e.ref===t.ref)if(Ue=!1,t.pendingProps=r=o,(e.lanes&a)!==0)e.flags&131072&&(Ue=!0);else return t.lanes=e.lanes,Rt(e,t,a)}return Ei(e,t,n,r,a)}function id(e,t,n){var r=t.pendingProps,a=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ie(Dn,qe),qe|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ie(Dn,qe),qe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,ie(Dn,qe),qe|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,ie(Dn,qe),qe|=r;return De(e,t,a,n),t.child}function sd(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ei(e,t,n,r,a){var o=We(n)?gn:Pe.current;return o=qn(t,o),Un(t,a),n=bs(e,t,n,r,o,a),r=ks(),e!==null&&!Ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Rt(e,t,a)):(de&&r&&cs(t),t.flags|=1,De(e,t,n,a),t.child)}function Jl(e,t,n,r,a){if(We(n)){var o=!0;La(t)}else o=!1;if(Un(t,a),t.stateNode===null)wa(e,t),nd(t,n,r),Ci(t,n,r,a),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var u=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=at(c):(c=We(n)?gn:Pe.current,c=qn(t,c));var y=n.getDerivedStateFromProps,d=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function";d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||u!==c)&&Fl(t,i,r,c),Ot=!1;var g=t.memoizedState;i.state=g,Fa(t,r,i,a),u=t.memoizedState,l!==r||g!==u||$e.current||Ot?(typeof y=="function"&&(ki(t,n,y,r),u=t.memoizedState),(l=Ot||Ol(t,n,l,r,g,u,c))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),i.props=r,i.state=u,i.context=c,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,Pc(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:lt(t.type,l),i.props=c,d=t.pendingProps,g=i.context,u=n.contextType,typeof u=="object"&&u!==null?u=at(u):(u=We(n)?gn:Pe.current,u=qn(t,u));var x=n.getDerivedStateFromProps;(y=typeof x=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==d||g!==u)&&Fl(t,i,r,u),Ot=!1,g=t.memoizedState,i.state=g,Fa(t,r,i,a);var S=t.memoizedState;l!==d||g!==S||$e.current||Ot?(typeof x=="function"&&(ki(t,n,x,r),S=t.memoizedState),(c=Ot||Ol(t,n,c,r,g,S,u)||!1)?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,S,u),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,S,u)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=S),i.props=r,i.state=S,i.context=u,r=c):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return ji(e,t,n,r,o,a)}function ji(e,t,n,r,a,o){sd(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return a&&_l(t,n,!1),Rt(e,t,o);r=t.stateNode,im.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Gn(t,e.child,null,o),t.child=Gn(t,null,l,o)):De(e,t,l,o),t.memoizedState=r.state,a&&_l(t,n,!0),t.child}function ld(e){var t=e.stateNode;t.pendingContext?Il(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Il(e,t.context,!1),vs(e,t.containerInfo)}function ql(e,t,n,r,a){return Vn(),fs(a),t.flags|=256,De(e,t,n,r),t.child}var Ti={dehydrated:null,treeContext:null,retryLane:0};function Ii(e){return{baseLanes:e,cachePool:null,transitions:null}}function ud(e,t,n){var r=t.pendingProps,a=pe.current,o=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),ie(pe,a&1),e===null)return Si(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=i):o=io(i,r,0,null),e=hn(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Ii(n),t.memoizedState=Ti,e):Es(t,i));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return sm(e,t,i,r,l,a,n);if(o){o=r.fallback,i=t.mode,a=e.child,l=a.sibling;var u={mode:"hidden",children:r.children};return!(i&1)&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=Kt(a,u),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?o=Kt(l,o):(o=hn(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?Ii(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=Ti,r}return o=e.child,e=o.sibling,r=Kt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Es(e,t){return t=io({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function la(e,t,n,r){return r!==null&&fs(r),Gn(t,e.child,null,n),e=Es(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sm(e,t,n,r,a,o,i){if(n)return t.flags&256?(t.flags&=-257,r=Do(Error(I(422))),la(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,a=t.mode,r=io({mode:"visible",children:r.children},a,0,null),o=hn(o,a,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&Gn(t,e.child,null,i),t.child.memoizedState=Ii(i),t.memoizedState=Ti,o);if(!(t.mode&1))return la(e,t,i,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,o=Error(I(419)),r=Do(o,r,void 0),la(e,t,i,r)}if(l=(i&e.childLanes)!==0,Ue||l){if(r=je,r!==null){switch(i&-i){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|i)?0:a,a!==0&&a!==o.retryLane&&(o.retryLane=a,_t(e,a),ft(r,e,a,-1))}return Ns(),r=Do(Error(I(421))),la(e,t,i,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=wm.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,Ve=Vt(a.nextSibling),Ye=t,de=!0,ct=null,e!==null&&(et[tt++]=At,et[tt++]=Et,et[tt++]=yn,At=e.id,Et=e.overflow,yn=t),t=Es(t,r.children),t.flags|=4096,t)}function Vl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),bi(e.return,t,n)}function Oo(e,t,n,r,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=a)}function cd(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;if(De(e,t,r.children,n),r=pe.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vl(e,n,t);else if(e.tag===19)Vl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ie(pe,r),!(t.mode&1))t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&Ma(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Oo(t,!1,a,n,o);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Ma(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Oo(t,!0,n,null,o);break;case"together":Oo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function wa(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Rt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),xn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(I(153));if(t.child!==null){for(e=t.child,n=Kt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Kt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function lm(e,t,n){switch(t.tag){case 3:ld(t),Vn();break;case 5:Bc(t);break;case 1:We(t.type)&&La(t);break;case 4:vs(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;ie(Da,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ie(pe,pe.current&1),t.flags|=128,null):n&t.child.childLanes?ud(e,t,n):(ie(pe,pe.current&1),e=Rt(e,t,n),e!==null?e.sibling:null);ie(pe,pe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return cd(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ie(pe,pe.current),r)break;return null;case 22:case 23:return t.lanes=0,id(e,t,n)}return Rt(e,t,n)}var dd,_i,fd,pd;dd=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};_i=function(){};fd=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,pn(xt.current);var o=null;switch(n){case"input":a=Xo(e,a),r=Xo(e,r),o=[];break;case"select":a=he({},a,{value:void 0}),r=he({},r,{value:void 0}),o=[];break;case"textarea":a=ti(e,a),r=ti(e,r),o=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Na)}ri(n,r);var i;n=null;for(c in a)if(!r.hasOwnProperty(c)&&a.hasOwnProperty(c)&&a[c]!=null)if(c==="style"){var l=a[c];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ar.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var u=r[c];if(l=a!=null?a[c]:void 0,r.hasOwnProperty(c)&&u!==l&&(u!=null||l!=null))if(c==="style")if(l){for(i in l)!l.hasOwnProperty(i)||u&&u.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in u)u.hasOwnProperty(i)&&l[i]!==u[i]&&(n||(n={}),n[i]=u[i])}else n||(o||(o=[]),o.push(c,n)),n=u;else c==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(o=o||[]).push(c,u)):c==="children"?typeof u!="string"&&typeof u!="number"||(o=o||[]).push(c,""+u):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ar.hasOwnProperty(c)?(u!=null&&c==="onScroll"&&le("scroll",e),o||l===u||(o=[])):(o=o||[]).push(c,u))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};pd=function(e,t,n,r){n!==r&&(t.flags|=4)};function cr(e,t){if(!de)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ze(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function um(e,t,n){var r=t.pendingProps;switch(ds(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ze(t),null;case 1:return We(t.type)&&za(),ze(t),null;case 3:return r=t.stateNode,Yn(),ue($e),ue(Pe),ws(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ia(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ct!==null&&(Oi(ct),ct=null))),_i(e,t),ze(t),null;case 5:xs(t);var a=pn(Dr.current);if(n=t.type,e!==null&&t.stateNode!=null)fd(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(I(166));return ze(t),null}if(e=pn(xt.current),ia(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[yt]=t,r[Pr]=o,e=(t.mode&1)!==0,n){case"dialog":le("cancel",r),le("close",r);break;case"iframe":case"object":case"embed":le("load",r);break;case"video":case"audio":for(a=0;a<hr.length;a++)le(hr[a],r);break;case"source":le("error",r);break;case"img":case"image":case"link":le("error",r),le("load",r);break;case"details":le("toggle",r);break;case"input":nl(r,o),le("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},le("invalid",r);break;case"textarea":al(r,o),le("invalid",r)}ri(n,o),a=null;for(var i in o)if(o.hasOwnProperty(i)){var l=o[i];i==="children"?typeof l=="string"?r.textContent!==l&&(o.suppressHydrationWarning!==!0&&oa(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(o.suppressHydrationWarning!==!0&&oa(r.textContent,l,e),a=["children",""+l]):Ar.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&le("scroll",r)}switch(n){case"input":Kr(r),rl(r,o,!0);break;case"textarea":Kr(r),ol(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Na)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Hu(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[yt]=t,e[Pr]=r,dd(e,t,!1,!1),t.stateNode=e;e:{switch(i=ai(n,r),n){case"dialog":le("cancel",e),le("close",e),a=r;break;case"iframe":case"object":case"embed":le("load",e),a=r;break;case"video":case"audio":for(a=0;a<hr.length;a++)le(hr[a],e);a=r;break;case"source":le("error",e),a=r;break;case"img":case"image":case"link":le("error",e),le("load",e),a=r;break;case"details":le("toggle",e),a=r;break;case"input":nl(e,r),a=Xo(e,r),le("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=he({},r,{value:void 0}),le("invalid",e);break;case"textarea":al(e,r),a=ti(e,r),le("invalid",e);break;default:a=r}ri(n,a),l=a;for(o in l)if(l.hasOwnProperty(o)){var u=l[o];o==="style"?Wu(e,u):o==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Uu(e,u)):o==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Er(e,u):typeof u=="number"&&Er(e,""+u):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Ar.hasOwnProperty(o)?u!=null&&o==="onScroll"&&le("scroll",e):u!=null&&Qi(e,o,u,i))}switch(n){case"input":Kr(e),rl(e,r,!1);break;case"textarea":Kr(e),ol(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Zt(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?On(e,!!r.multiple,o,!1):r.defaultValue!=null&&On(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Na)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ze(t),null;case 6:if(e&&t.stateNode!=null)pd(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(I(166));if(n=pn(Dr.current),pn(xt.current),ia(t)){if(r=t.stateNode,n=t.memoizedProps,r[yt]=t,(o=r.nodeValue!==n)&&(e=Ye,e!==null))switch(e.tag){case 3:oa(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&oa(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[yt]=t,t.stateNode=r}return ze(t),null;case 13:if(ue(pe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(de&&Ve!==null&&t.mode&1&&!(t.flags&128))Rc(),Vn(),t.flags|=98560,o=!1;else if(o=ia(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(I(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(I(317));o[yt]=t}else Vn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ze(t),o=!1}else ct!==null&&(Oi(ct),ct=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||pe.current&1?Ae===0&&(Ae=3):Ns())),t.updateQueue!==null&&(t.flags|=4),ze(t),null);case 4:return Yn(),_i(e,t),e===null&&zr(t.stateNode.containerInfo),ze(t),null;case 10:return hs(t.type._context),ze(t),null;case 17:return We(t.type)&&za(),ze(t),null;case 19:if(ue(pe),o=t.memoizedState,o===null)return ze(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)cr(o,!1);else{if(Ae!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Ma(e),i!==null){for(t.flags|=128,cr(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ie(pe,pe.current&1|2),t.child}e=e.sibling}o.tail!==null&&ve()>Kn&&(t.flags|=128,r=!0,cr(o,!1),t.lanes=4194304)}else{if(!r)if(e=Ma(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),cr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!de)return ze(t),null}else 2*ve()-o.renderingStartTime>Kn&&n!==1073741824&&(t.flags|=128,r=!0,cr(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=ve(),t.sibling=null,n=pe.current,ie(pe,r?n&1|2:n&1),t):(ze(t),null);case 22:case 23:return Rs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?qe&1073741824&&(ze(t),t.subtreeFlags&6&&(t.flags|=8192)):ze(t),null;case 24:return null;case 25:return null}throw Error(I(156,t.tag))}function cm(e,t){switch(ds(t),t.tag){case 1:return We(t.type)&&za(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yn(),ue($e),ue(Pe),ws(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return xs(t),null;case 13:if(ue(pe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(I(340));Vn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ue(pe),null;case 4:return Yn(),null;case 10:return hs(t.type._context),null;case 22:case 23:return Rs(),null;case 24:return null;default:return null}}var ua=!1,Le=!1,dm=typeof WeakSet=="function"?WeakSet:Set,D=null;function Bn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ye(e,t,r)}else n.current=null}function Ri(e,t,n){try{n()}catch(r){ye(e,t,r)}}var Gl=!1;function fm(e,t){if(mi=Ia,e=vc(),us(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,l=-1,u=-1,c=0,y=0,d=e,g=null;t:for(;;){for(var x;d!==n||a!==0&&d.nodeType!==3||(l=i+a),d!==o||r!==0&&d.nodeType!==3||(u=i+r),d.nodeType===3&&(i+=d.nodeValue.length),(x=d.firstChild)!==null;)g=d,d=x;for(;;){if(d===e)break t;if(g===n&&++c===a&&(l=i),g===o&&++y===r&&(u=i),(x=d.nextSibling)!==null)break;d=g,g=d.parentNode}d=x}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(hi={focusedElem:e,selectionRange:n},Ia=!1,D=t;D!==null;)if(t=D,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,D=e;else for(;D!==null;){t=D;try{var S=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var C=S.memoizedProps,R=S.memoizedState,h=t.stateNode,f=h.getSnapshotBeforeUpdate(t.elementType===t.type?C:lt(t.type,C),R);h.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(w){ye(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,D=e;break}D=t.return}return S=Gl,Gl=!1,S}function br(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var o=a.destroy;a.destroy=void 0,o!==void 0&&Ri(t,n,o)}a=a.next}while(a!==r)}}function ao(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ni(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function md(e){var t=e.alternate;t!==null&&(e.alternate=null,md(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[yt],delete t[Pr],delete t[vi],delete t[Gp],delete t[Yp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function hd(e){return e.tag===5||e.tag===3||e.tag===4}function Yl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||hd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Na));else if(r!==4&&(e=e.child,e!==null))for(zi(e,t,n),e=e.sibling;e!==null;)zi(e,t,n),e=e.sibling}function Li(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Li(e,t,n),e=e.sibling;e!==null;)Li(e,t,n),e=e.sibling}var Te=null,ut=!1;function Bt(e,t,n){for(n=n.child;n!==null;)gd(e,t,n),n=n.sibling}function gd(e,t,n){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(Qa,n)}catch{}switch(n.tag){case 5:Le||Bn(n,t);case 6:var r=Te,a=ut;Te=null,Bt(e,t,n),Te=r,ut=a,Te!==null&&(ut?(e=Te,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Te.removeChild(n.stateNode));break;case 18:Te!==null&&(ut?(e=Te,n=n.stateNode,e.nodeType===8?Ro(e.parentNode,n):e.nodeType===1&&Ro(e,n),_r(e)):Ro(Te,n.stateNode));break;case 4:r=Te,a=ut,Te=n.stateNode.containerInfo,ut=!0,Bt(e,t,n),Te=r,ut=a;break;case 0:case 11:case 14:case 15:if(!Le&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var o=a,i=o.destroy;o=o.tag,i!==void 0&&(o&2||o&4)&&Ri(n,t,i),a=a.next}while(a!==r)}Bt(e,t,n);break;case 1:if(!Le&&(Bn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){ye(n,t,l)}Bt(e,t,n);break;case 21:Bt(e,t,n);break;case 22:n.mode&1?(Le=(r=Le)||n.memoizedState!==null,Bt(e,t,n),Le=r):Bt(e,t,n);break;default:Bt(e,t,n)}}function Ql(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new dm),t.forEach(function(r){var a=Sm.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}function it(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var o=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:Te=l.stateNode,ut=!1;break e;case 3:Te=l.stateNode.containerInfo,ut=!0;break e;case 4:Te=l.stateNode.containerInfo,ut=!0;break e}l=l.return}if(Te===null)throw Error(I(160));gd(o,i,a),Te=null,ut=!1;var u=a.alternate;u!==null&&(u.return=null),a.return=null}catch(c){ye(a,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)yd(t,e),t=t.sibling}function yd(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(it(t,e),ht(e),r&4){try{br(3,e,e.return),ao(3,e)}catch(C){ye(e,e.return,C)}try{br(5,e,e.return)}catch(C){ye(e,e.return,C)}}break;case 1:it(t,e),ht(e),r&512&&n!==null&&Bn(n,n.return);break;case 5:if(it(t,e),ht(e),r&512&&n!==null&&Bn(n,n.return),e.flags&32){var a=e.stateNode;try{Er(a,"")}catch(C){ye(e,e.return,C)}}if(r&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,l=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{l==="input"&&o.type==="radio"&&o.name!=null&&Fu(a,o),ai(l,i);var c=ai(l,o);for(i=0;i<u.length;i+=2){var y=u[i],d=u[i+1];y==="style"?Wu(a,d):y==="dangerouslySetInnerHTML"?Uu(a,d):y==="children"?Er(a,d):Qi(a,y,d,c)}switch(l){case"input":Zo(a,o);break;case"textarea":Mu(a,o);break;case"select":var g=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var x=o.value;x!=null?On(a,!!o.multiple,x,!1):g!==!!o.multiple&&(o.defaultValue!=null?On(a,!!o.multiple,o.defaultValue,!0):On(a,!!o.multiple,o.multiple?[]:"",!1))}a[Pr]=o}catch(C){ye(e,e.return,C)}}break;case 6:if(it(t,e),ht(e),r&4){if(e.stateNode===null)throw Error(I(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(C){ye(e,e.return,C)}}break;case 3:if(it(t,e),ht(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{_r(t.containerInfo)}catch(C){ye(e,e.return,C)}break;case 4:it(t,e),ht(e);break;case 13:it(t,e),ht(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(Is=ve())),r&4&&Ql(e);break;case 22:if(y=n!==null&&n.memoizedState!==null,e.mode&1?(Le=(c=Le)||y,it(t,e),Le=c):it(t,e),ht(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!y&&e.mode&1)for(D=e,y=e.child;y!==null;){for(d=D=y;D!==null;){switch(g=D,x=g.child,g.tag){case 0:case 11:case 14:case 15:br(4,g,g.return);break;case 1:Bn(g,g.return);var S=g.stateNode;if(typeof S.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,S.props=t.memoizedProps,S.state=t.memoizedState,S.componentWillUnmount()}catch(C){ye(r,n,C)}}break;case 5:Bn(g,g.return);break;case 22:if(g.memoizedState!==null){Xl(d);continue}}x!==null?(x.return=g,D=x):Xl(d)}y=y.sibling}e:for(y=null,d=e;;){if(d.tag===5){if(y===null){y=d;try{a=d.stateNode,c?(o=a.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(l=d.stateNode,u=d.memoizedProps.style,i=u!=null&&u.hasOwnProperty("display")?u.display:null,l.style.display=$u("display",i))}catch(C){ye(e,e.return,C)}}}else if(d.tag===6){if(y===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(C){ye(e,e.return,C)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;y===d&&(y=null),d=d.return}y===d&&(y=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:it(t,e),ht(e),r&4&&Ql(e);break;case 21:break;default:it(t,e),ht(e)}}function ht(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(hd(n)){var r=n;break e}n=n.return}throw Error(I(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Er(a,""),r.flags&=-33);var o=Yl(e);Li(e,o,a);break;case 3:case 4:var i=r.stateNode.containerInfo,l=Yl(e);zi(e,l,i);break;default:throw Error(I(161))}}catch(u){ye(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function pm(e,t,n){D=e,vd(e)}function vd(e,t,n){for(var r=(e.mode&1)!==0;D!==null;){var a=D,o=a.child;if(a.tag===22&&r){var i=a.memoizedState!==null||ua;if(!i){var l=a.alternate,u=l!==null&&l.memoizedState!==null||Le;l=ua;var c=Le;if(ua=i,(Le=u)&&!c)for(D=a;D!==null;)i=D,u=i.child,i.tag===22&&i.memoizedState!==null?Zl(a):u!==null?(u.return=i,D=u):Zl(a);for(;o!==null;)D=o,vd(o),o=o.sibling;D=a,ua=l,Le=c}Kl(e)}else a.subtreeFlags&8772&&o!==null?(o.return=a,D=o):Kl(e)}}function Kl(e){for(;D!==null;){var t=D;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Le||ao(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Le)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:lt(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Pl(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Pl(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var y=c.memoizedState;if(y!==null){var d=y.dehydrated;d!==null&&_r(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}Le||t.flags&512&&Ni(t)}catch(g){ye(t,t.return,g)}}if(t===e){D=null;break}if(n=t.sibling,n!==null){n.return=t.return,D=n;break}D=t.return}}function Xl(e){for(;D!==null;){var t=D;if(t===e){D=null;break}var n=t.sibling;if(n!==null){n.return=t.return,D=n;break}D=t.return}}function Zl(e){for(;D!==null;){var t=D;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ao(4,t)}catch(u){ye(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(u){ye(t,a,u)}}var o=t.return;try{Ni(t)}catch(u){ye(t,o,u)}break;case 5:var i=t.return;try{Ni(t)}catch(u){ye(t,i,u)}}}catch(u){ye(t,t.return,u)}if(t===e){D=null;break}var l=t.sibling;if(l!==null){l.return=t.return,D=l;break}D=t.return}}var mm=Math.ceil,$a=Nt.ReactCurrentDispatcher,js=Nt.ReactCurrentOwner,rt=Nt.ReactCurrentBatchConfig,ee=0,je=null,be=null,Ie=0,qe=0,Dn=nn(0),Ae=0,Hr=null,xn=0,oo=0,Ts=0,kr=null,He=null,Is=0,Kn=1/0,bt=null,Wa=!1,Pi=null,Yt=null,ca=!1,Ut=null,Ja=0,Cr=0,Bi=null,Sa=-1,ba=0;function Oe(){return ee&6?ve():Sa!==-1?Sa:Sa=ve()}function Qt(e){return e.mode&1?ee&2&&Ie!==0?Ie&-Ie:Kp.transition!==null?(ba===0&&(ba=nc()),ba):(e=ne,e!==0||(e=window.event,e=e===void 0?16:uc(e.type)),e):1}function ft(e,t,n,r){if(50<Cr)throw Cr=0,Bi=null,Error(I(185));Jr(e,n,r),(!(ee&2)||e!==je)&&(e===je&&(!(ee&2)&&(oo|=n),Ae===4&&Mt(e,Ie)),Je(e,r),n===1&&ee===0&&!(t.mode&1)&&(Kn=ve()+500,to&&rn()))}function Je(e,t){var n=e.callbackNode;Kf(e,t);var r=Ta(e,e===je?Ie:0);if(r===0)n!==null&&ll(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ll(n),t===1)e.tag===0?Qp(eu.bind(null,e)):Tc(eu.bind(null,e)),qp(function(){!(ee&6)&&rn()}),n=null;else{switch(rc(r)){case 1:n=ts;break;case 4:n=ec;break;case 16:n=ja;break;case 536870912:n=tc;break;default:n=ja}n=Ed(n,xd.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function xd(e,t){if(Sa=-1,ba=0,ee&6)throw Error(I(327));var n=e.callbackNode;if($n()&&e.callbackNode!==n)return null;var r=Ta(e,e===je?Ie:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=qa(e,r);else{t=r;var a=ee;ee|=2;var o=Sd();(je!==e||Ie!==t)&&(bt=null,Kn=ve()+500,mn(e,t));do try{ym();break}catch(l){wd(e,l)}while(!0);ms(),$a.current=o,ee=a,be!==null?t=0:(je=null,Ie=0,t=Ae)}if(t!==0){if(t===2&&(a=ui(e),a!==0&&(r=a,t=Di(e,a))),t===1)throw n=Hr,mn(e,0),Mt(e,r),Je(e,ve()),n;if(t===6)Mt(e,r);else{if(a=e.current.alternate,!(r&30)&&!hm(a)&&(t=qa(e,r),t===2&&(o=ui(e),o!==0&&(r=o,t=Di(e,o))),t===1))throw n=Hr,mn(e,0),Mt(e,r),Je(e,ve()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(I(345));case 2:un(e,He,bt);break;case 3:if(Mt(e,r),(r&130023424)===r&&(t=Is+500-ve(),10<t)){if(Ta(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){Oe(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=yi(un.bind(null,e,He,bt),t);break}un(e,He,bt);break;case 4:if(Mt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var i=31-dt(r);o=1<<i,i=t[i],i>a&&(a=i),r&=~o}if(r=a,r=ve()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*mm(r/1960))-r,10<r){e.timeoutHandle=yi(un.bind(null,e,He,bt),r);break}un(e,He,bt);break;case 5:un(e,He,bt);break;default:throw Error(I(329))}}}return Je(e,ve()),e.callbackNode===n?xd.bind(null,e):null}function Di(e,t){var n=kr;return e.current.memoizedState.isDehydrated&&(mn(e,t).flags|=256),e=qa(e,t),e!==2&&(t=He,He=n,t!==null&&Oi(t)),e}function Oi(e){He===null?He=e:He.push.apply(He,e)}function hm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!pt(o(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Mt(e,t){for(t&=~Ts,t&=~oo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-dt(t),r=1<<n;e[n]=-1,t&=~r}}function eu(e){if(ee&6)throw Error(I(327));$n();var t=Ta(e,0);if(!(t&1))return Je(e,ve()),null;var n=qa(e,t);if(e.tag!==0&&n===2){var r=ui(e);r!==0&&(t=r,n=Di(e,r))}if(n===1)throw n=Hr,mn(e,0),Mt(e,t),Je(e,ve()),n;if(n===6)throw Error(I(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,un(e,He,bt),Je(e,ve()),null}function _s(e,t){var n=ee;ee|=1;try{return e(t)}finally{ee=n,ee===0&&(Kn=ve()+500,to&&rn())}}function wn(e){Ut!==null&&Ut.tag===0&&!(ee&6)&&$n();var t=ee;ee|=1;var n=rt.transition,r=ne;try{if(rt.transition=null,ne=1,e)return e()}finally{ne=r,rt.transition=n,ee=t,!(ee&6)&&rn()}}function Rs(){qe=Dn.current,ue(Dn)}function mn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Jp(n)),be!==null)for(n=be.return;n!==null;){var r=n;switch(ds(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&za();break;case 3:Yn(),ue($e),ue(Pe),ws();break;case 5:xs(r);break;case 4:Yn();break;case 13:ue(pe);break;case 19:ue(pe);break;case 10:hs(r.type._context);break;case 22:case 23:Rs()}n=n.return}if(je=e,be=e=Kt(e.current,null),Ie=qe=t,Ae=0,Hr=null,Ts=oo=xn=0,He=kr=null,fn!==null){for(t=0;t<fn.length;t++)if(n=fn[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=a,r.next=i}n.pending=r}fn=null}return e}function wd(e,t){do{var n=be;try{if(ms(),va.current=Ua,Ha){for(var r=me.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}Ha=!1}if(vn=0,Ee=Ce=me=null,Sr=!1,Or=0,js.current=null,n===null||n.return===null){Ae=1,Hr=t,be=null;break}e:{var o=e,i=n.return,l=n,u=t;if(t=Ie,l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=u,y=l,d=y.tag;if(!(y.mode&1)&&(d===0||d===11||d===15)){var g=y.alternate;g?(y.updateQueue=g.updateQueue,y.memoizedState=g.memoizedState,y.lanes=g.lanes):(y.updateQueue=null,y.memoizedState=null)}var x=Hl(i);if(x!==null){x.flags&=-257,Ul(x,i,l,o,t),x.mode&1&&Ml(o,c,t),t=x,u=c;var S=t.updateQueue;if(S===null){var C=new Set;C.add(u),t.updateQueue=C}else S.add(u);break e}else{if(!(t&1)){Ml(o,c,t),Ns();break e}u=Error(I(426))}}else if(de&&l.mode&1){var R=Hl(i);if(R!==null){!(R.flags&65536)&&(R.flags|=256),Ul(R,i,l,o,t),fs(Qn(u,l));break e}}o=u=Qn(u,l),Ae!==4&&(Ae=2),kr===null?kr=[o]:kr.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var h=rd(o,u,t);Ll(o,h);break e;case 1:l=u;var f=o.type,m=o.stateNode;if(!(o.flags&128)&&(typeof f.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Yt===null||!Yt.has(m)))){o.flags|=65536,t&=-t,o.lanes|=t;var w=ad(o,l,t);Ll(o,w);break e}}o=o.return}while(o!==null)}kd(n)}catch(T){t=T,be===n&&n!==null&&(be=n=n.return);continue}break}while(!0)}function Sd(){var e=$a.current;return $a.current=Ua,e===null?Ua:e}function Ns(){(Ae===0||Ae===3||Ae===2)&&(Ae=4),je===null||!(xn&268435455)&&!(oo&268435455)||Mt(je,Ie)}function qa(e,t){var n=ee;ee|=2;var r=Sd();(je!==e||Ie!==t)&&(bt=null,mn(e,t));do try{gm();break}catch(a){wd(e,a)}while(!0);if(ms(),ee=n,$a.current=r,be!==null)throw Error(I(261));return je=null,Ie=0,Ae}function gm(){for(;be!==null;)bd(be)}function ym(){for(;be!==null&&!Uf();)bd(be)}function bd(e){var t=Ad(e.alternate,e,qe);e.memoizedProps=e.pendingProps,t===null?kd(e):be=t,js.current=null}function kd(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=cm(n,t),n!==null){n.flags&=32767,be=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ae=6,be=null;return}}else if(n=um(n,t,qe),n!==null){be=n;return}if(t=t.sibling,t!==null){be=t;return}be=t=e}while(t!==null);Ae===0&&(Ae=5)}function un(e,t,n){var r=ne,a=rt.transition;try{rt.transition=null,ne=1,vm(e,t,n,r)}finally{rt.transition=a,ne=r}return null}function vm(e,t,n,r){do $n();while(Ut!==null);if(ee&6)throw Error(I(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(I(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Xf(e,o),e===je&&(be=je=null,Ie=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ca||(ca=!0,Ed(ja,function(){return $n(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=rt.transition,rt.transition=null;var i=ne;ne=1;var l=ee;ee|=4,js.current=null,fm(e,n),yd(n,e),Op(hi),Ia=!!mi,hi=mi=null,e.current=n,pm(n),$f(),ee=l,ne=i,rt.transition=o}else e.current=n;if(ca&&(ca=!1,Ut=e,Ja=a),o=e.pendingLanes,o===0&&(Yt=null),qf(n.stateNode),Je(e,ve()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(Wa)throw Wa=!1,e=Pi,Pi=null,e;return Ja&1&&e.tag!==0&&$n(),o=e.pendingLanes,o&1?e===Bi?Cr++:(Cr=0,Bi=e):Cr=0,rn(),null}function $n(){if(Ut!==null){var e=rc(Ja),t=rt.transition,n=ne;try{if(rt.transition=null,ne=16>e?16:e,Ut===null)var r=!1;else{if(e=Ut,Ut=null,Ja=0,ee&6)throw Error(I(331));var a=ee;for(ee|=4,D=e.current;D!==null;){var o=D,i=o.child;if(D.flags&16){var l=o.deletions;if(l!==null){for(var u=0;u<l.length;u++){var c=l[u];for(D=c;D!==null;){var y=D;switch(y.tag){case 0:case 11:case 15:br(8,y,o)}var d=y.child;if(d!==null)d.return=y,D=d;else for(;D!==null;){y=D;var g=y.sibling,x=y.return;if(md(y),y===c){D=null;break}if(g!==null){g.return=x,D=g;break}D=x}}}var S=o.alternate;if(S!==null){var C=S.child;if(C!==null){S.child=null;do{var R=C.sibling;C.sibling=null,C=R}while(C!==null)}}D=o}}if(o.subtreeFlags&2064&&i!==null)i.return=o,D=i;else e:for(;D!==null;){if(o=D,o.flags&2048)switch(o.tag){case 0:case 11:case 15:br(9,o,o.return)}var h=o.sibling;if(h!==null){h.return=o.return,D=h;break e}D=o.return}}var f=e.current;for(D=f;D!==null;){i=D;var m=i.child;if(i.subtreeFlags&2064&&m!==null)m.return=i,D=m;else e:for(i=f;D!==null;){if(l=D,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:ao(9,l)}}catch(T){ye(l,l.return,T)}if(l===i){D=null;break e}var w=l.sibling;if(w!==null){w.return=l.return,D=w;break e}D=l.return}}if(ee=a,rn(),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(Qa,e)}catch{}r=!0}return r}finally{ne=n,rt.transition=t}}return!1}function tu(e,t,n){t=Qn(n,t),t=rd(e,t,1),e=Gt(e,t,1),t=Oe(),e!==null&&(Jr(e,1,t),Je(e,t))}function ye(e,t,n){if(e.tag===3)tu(e,e,n);else for(;t!==null;){if(t.tag===3){tu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Yt===null||!Yt.has(r))){e=Qn(n,e),e=ad(t,e,1),t=Gt(t,e,1),e=Oe(),t!==null&&(Jr(t,1,e),Je(t,e));break}}t=t.return}}function xm(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Oe(),e.pingedLanes|=e.suspendedLanes&n,je===e&&(Ie&n)===n&&(Ae===4||Ae===3&&(Ie&130023424)===Ie&&500>ve()-Is?mn(e,0):Ts|=n),Je(e,t)}function Cd(e,t){t===0&&(e.mode&1?(t=ea,ea<<=1,!(ea&130023424)&&(ea=4194304)):t=1);var n=Oe();e=_t(e,t),e!==null&&(Jr(e,t,n),Je(e,n))}function wm(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Cd(e,n)}function Sm(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(I(314))}r!==null&&r.delete(t),Cd(e,n)}var Ad;Ad=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||$e.current)Ue=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Ue=!1,lm(e,t,n);Ue=!!(e.flags&131072)}else Ue=!1,de&&t.flags&1048576&&Ic(t,Ba,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;wa(e,t),e=t.pendingProps;var a=qn(t,Pe.current);Un(t,n),a=bs(null,t,r,e,a,n);var o=ks();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,We(r)?(o=!0,La(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ys(t),a.updater=ro,t.stateNode=a,a._reactInternals=t,Ci(t,r,e,n),t=ji(null,t,r,!0,o,n)):(t.tag=0,de&&o&&cs(t),De(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch(wa(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=km(r),e=lt(r,e),a){case 0:t=Ei(null,t,r,e,n);break e;case 1:t=Jl(null,t,r,e,n);break e;case 11:t=$l(null,t,r,e,n);break e;case 14:t=Wl(null,t,r,lt(r.type,e),n);break e}throw Error(I(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:lt(r,a),Ei(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:lt(r,a),Jl(e,t,r,a,n);case 3:e:{if(ld(t),e===null)throw Error(I(387));r=t.pendingProps,o=t.memoizedState,a=o.element,Pc(e,t),Fa(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=Qn(Error(I(423)),t),t=ql(e,t,r,n,a);break e}else if(r!==a){a=Qn(Error(I(424)),t),t=ql(e,t,r,n,a);break e}else for(Ve=Vt(t.stateNode.containerInfo.firstChild),Ye=t,de=!0,ct=null,n=zc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Vn(),r===a){t=Rt(e,t,n);break e}De(e,t,r,n)}t=t.child}return t;case 5:return Bc(t),e===null&&Si(t),r=t.type,a=t.pendingProps,o=e!==null?e.memoizedProps:null,i=a.children,gi(r,a)?i=null:o!==null&&gi(r,o)&&(t.flags|=32),sd(e,t),De(e,t,i,n),t.child;case 6:return e===null&&Si(t),null;case 13:return ud(e,t,n);case 4:return vs(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Gn(t,null,r,n):De(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:lt(r,a),$l(e,t,r,a,n);case 7:return De(e,t,t.pendingProps,n),t.child;case 8:return De(e,t,t.pendingProps.children,n),t.child;case 12:return De(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,o=t.memoizedProps,i=a.value,ie(Da,r._currentValue),r._currentValue=i,o!==null)if(pt(o.value,i)){if(o.children===a.children&&!$e.current){t=Rt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var l=o.dependencies;if(l!==null){i=o.child;for(var u=l.firstContext;u!==null;){if(u.context===r){if(o.tag===1){u=jt(-1,n&-n),u.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var y=c.pending;y===null?u.next=u:(u.next=y.next,y.next=u),c.pending=u}}o.lanes|=n,u=o.alternate,u!==null&&(u.lanes|=n),bi(o.return,n,t),l.lanes|=n;break}u=u.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(I(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),bi(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}De(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,Un(t,n),a=at(a),r=r(a),t.flags|=1,De(e,t,r,n),t.child;case 14:return r=t.type,a=lt(r,t.pendingProps),a=lt(r.type,a),Wl(e,t,r,a,n);case 15:return od(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:lt(r,a),wa(e,t),t.tag=1,We(r)?(e=!0,La(t)):e=!1,Un(t,n),nd(t,r,a),Ci(t,r,a,n),ji(null,t,r,!0,e,n);case 19:return cd(e,t,n);case 22:return id(e,t,n)}throw Error(I(156,t.tag))};function Ed(e,t){return Zu(e,t)}function bm(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nt(e,t,n,r){return new bm(e,t,n,r)}function zs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function km(e){if(typeof e=="function")return zs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Xi)return 11;if(e===Zi)return 14}return 2}function Kt(e,t){var n=e.alternate;return n===null?(n=nt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ka(e,t,n,r,a,o){var i=2;if(r=e,typeof e=="function")zs(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case jn:return hn(n.children,a,o,t);case Ki:i=8,a|=8;break;case Go:return e=nt(12,n,t,a|2),e.elementType=Go,e.lanes=o,e;case Yo:return e=nt(13,n,t,a),e.elementType=Yo,e.lanes=o,e;case Qo:return e=nt(19,n,t,a),e.elementType=Qo,e.lanes=o,e;case Bu:return io(n,a,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Lu:i=10;break e;case Pu:i=9;break e;case Xi:i=11;break e;case Zi:i=14;break e;case Dt:i=16,r=null;break e}throw Error(I(130,e==null?e:typeof e,""))}return t=nt(i,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function hn(e,t,n,r){return e=nt(7,e,r,t),e.lanes=n,e}function io(e,t,n,r){return e=nt(22,e,r,t),e.elementType=Bu,e.lanes=n,e.stateNode={isHidden:!1},e}function Fo(e,t,n){return e=nt(6,e,null,t),e.lanes=n,e}function Mo(e,t,n){return t=nt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Cm(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wo(0),this.expirationTimes=wo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wo(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Ls(e,t,n,r,a,o,i,l,u){return e=new Cm(e,t,n,l,u),t===1?(t=1,o===!0&&(t|=8)):t=0,o=nt(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ys(o),e}function Am(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:En,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function jd(e){if(!e)return en;e=e._reactInternals;e:{if(bn(e)!==e||e.tag!==1)throw Error(I(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(We(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(I(171))}if(e.tag===1){var n=e.type;if(We(n))return jc(e,n,t)}return t}function Td(e,t,n,r,a,o,i,l,u){return e=Ls(n,r,!0,e,a,o,i,l,u),e.context=jd(null),n=e.current,r=Oe(),a=Qt(n),o=jt(r,a),o.callback=t??null,Gt(n,o,a),e.current.lanes=a,Jr(e,a,r),Je(e,r),e}function so(e,t,n,r){var a=t.current,o=Oe(),i=Qt(a);return n=jd(n),t.context===null?t.context=n:t.pendingContext=n,t=jt(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Gt(a,t,i),e!==null&&(ft(e,a,i,o),ya(e,a,i)),i}function Va(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function nu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ps(e,t){nu(e,t),(e=e.alternate)&&nu(e,t)}function Em(){return null}var Id=typeof reportError=="function"?reportError:function(e){console.error(e)};function Bs(e){this._internalRoot=e}lo.prototype.render=Bs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(I(409));so(e,t,null,null)};lo.prototype.unmount=Bs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;wn(function(){so(null,e,null,null)}),t[It]=null}};function lo(e){this._internalRoot=e}lo.prototype.unstable_scheduleHydration=function(e){if(e){var t=ic();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ft.length&&t!==0&&t<Ft[n].priority;n++);Ft.splice(n,0,e),n===0&&lc(e)}};function Ds(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function uo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ru(){}function jm(e,t,n,r,a){if(a){if(typeof r=="function"){var o=r;r=function(){var c=Va(i);o.call(c)}}var i=Td(t,r,e,0,null,!1,!1,"",ru);return e._reactRootContainer=i,e[It]=i.current,zr(e.nodeType===8?e.parentNode:e),wn(),i}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var c=Va(u);l.call(c)}}var u=Ls(e,0,!1,null,null,!1,!1,"",ru);return e._reactRootContainer=u,e[It]=u.current,zr(e.nodeType===8?e.parentNode:e),wn(function(){so(t,u,n,r)}),u}function co(e,t,n,r,a){var o=n._reactRootContainer;if(o){var i=o;if(typeof a=="function"){var l=a;a=function(){var u=Va(i);l.call(u)}}so(t,i,e,a)}else i=jm(n,t,e,a,r);return Va(i)}ac=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=mr(t.pendingLanes);n!==0&&(ns(t,n|1),Je(t,ve()),!(ee&6)&&(Kn=ve()+500,rn()))}break;case 13:wn(function(){var r=_t(e,1);if(r!==null){var a=Oe();ft(r,e,1,a)}}),Ps(e,1)}};rs=function(e){if(e.tag===13){var t=_t(e,134217728);if(t!==null){var n=Oe();ft(t,e,134217728,n)}Ps(e,134217728)}};oc=function(e){if(e.tag===13){var t=Qt(e),n=_t(e,t);if(n!==null){var r=Oe();ft(n,e,t,r)}Ps(e,t)}};ic=function(){return ne};sc=function(e,t){var n=ne;try{return ne=e,t()}finally{ne=n}};ii=function(e,t,n){switch(t){case"input":if(Zo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=eo(r);if(!a)throw Error(I(90));Ou(r),Zo(r,a)}}}break;case"textarea":Mu(e,n);break;case"select":t=n.value,t!=null&&On(e,!!n.multiple,t,!1)}};Vu=_s;Gu=wn;var Tm={usingClientEntryPoint:!1,Events:[Vr,Rn,eo,Ju,qu,_s]},dr={findFiberByHostInstance:dn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Im={bundleType:dr.bundleType,version:dr.version,rendererPackageName:dr.rendererPackageName,rendererConfig:dr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Nt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ku(e),e===null?null:e.stateNode},findFiberByHostInstance:dr.findFiberByHostInstance||Em,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var da=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!da.isDisabled&&da.supportsFiber)try{Qa=da.inject(Im),vt=da}catch{}}Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Tm;Ke.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ds(t))throw Error(I(200));return Am(e,t,null,n)};Ke.createRoot=function(e,t){if(!Ds(e))throw Error(I(299));var n=!1,r="",a=Id;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Ls(e,1,!1,null,null,n,!1,r,a),e[It]=t.current,zr(e.nodeType===8?e.parentNode:e),new Bs(t)};Ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=Ku(t),e=e===null?null:e.stateNode,e};Ke.flushSync=function(e){return wn(e)};Ke.hydrate=function(e,t,n){if(!uo(t))throw Error(I(200));return co(null,e,t,!0,n)};Ke.hydrateRoot=function(e,t,n){if(!Ds(e))throw Error(I(405));var r=n!=null&&n.hydratedSources||null,a=!1,o="",i=Id;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Td(t,null,e,1,n??null,a,!1,o,i),e[It]=t.current,zr(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new lo(t)};Ke.render=function(e,t,n){if(!uo(t))throw Error(I(200));return co(null,e,t,!1,n)};Ke.unmountComponentAtNode=function(e){if(!uo(e))throw Error(I(40));return e._reactRootContainer?(wn(function(){co(null,null,e,!1,function(){e._reactRootContainer=null,e[It]=null})}),!0):!1};Ke.unstable_batchedUpdates=_s;Ke.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!uo(n))throw Error(I(200));if(e==null||e._reactInternals===void 0)throw Error(I(38));return co(e,t,n,!1,r)};Ke.version="18.3.1-next-f1338f8080-20240426";function _d(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_d)}catch(e){console.error(e)}}_d(),_u.exports=Ke;var _m=_u.exports,au=_m;qo.createRoot=au.createRoot,qo.hydrateRoot=au.hydrateRoot;/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ur(){return Ur=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ur.apply(this,arguments)}var $t;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})($t||($t={}));const ou="popstate";function Rm(e){e===void 0&&(e={});function t(r,a){let{pathname:o,search:i,hash:l}=r.location;return Fi("",{pathname:o,search:i,hash:l},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function n(r,a){return typeof a=="string"?a:Ga(a)}return zm(t,n,null,e)}function xe(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Os(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Nm(){return Math.random().toString(36).substr(2,8)}function iu(e,t){return{usr:e.state,key:e.key,idx:t}}function Fi(e,t,n,r){return n===void 0&&(n=null),Ur({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?tr(t):t,{state:n,key:t&&t.key||r||Nm()})}function Ga(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function tr(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function zm(e,t,n,r){r===void 0&&(r={});let{window:a=document.defaultView,v5Compat:o=!1}=r,i=a.history,l=$t.Pop,u=null,c=y();c==null&&(c=0,i.replaceState(Ur({},i.state,{idx:c}),""));function y(){return(i.state||{idx:null}).idx}function d(){l=$t.Pop;let R=y(),h=R==null?null:R-c;c=R,u&&u({action:l,location:C.location,delta:h})}function g(R,h){l=$t.Push;let f=Fi(C.location,R,h);c=y()+1;let m=iu(f,c),w=C.createHref(f);try{i.pushState(m,"",w)}catch(T){if(T instanceof DOMException&&T.name==="DataCloneError")throw T;a.location.assign(w)}o&&u&&u({action:l,location:C.location,delta:1})}function x(R,h){l=$t.Replace;let f=Fi(C.location,R,h);c=y();let m=iu(f,c),w=C.createHref(f);i.replaceState(m,"",w),o&&u&&u({action:l,location:C.location,delta:0})}function S(R){let h=a.location.origin!=="null"?a.location.origin:a.location.href,f=typeof R=="string"?R:Ga(R);return f=f.replace(/ $/,"%20"),xe(h,"No window.location.(origin|href) available to create URL for href: "+f),new URL(f,h)}let C={get action(){return l},get location(){return e(a,i)},listen(R){if(u)throw new Error("A history only accepts one active listener");return a.addEventListener(ou,d),u=R,()=>{a.removeEventListener(ou,d),u=null}},createHref(R){return t(a,R)},createURL:S,encodeLocation(R){let h=S(R);return{pathname:h.pathname,search:h.search,hash:h.hash}},push:g,replace:x,go(R){return i.go(R)}};return C}var su;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(su||(su={}));function Lm(e,t,n){return n===void 0&&(n="/"),Pm(e,t,n)}function Pm(e,t,n,r){let a=typeof t=="string"?tr(t):t,o=Fs(a.pathname||"/",n);if(o==null)return null;let i=Rd(e);Bm(i);let l=null;for(let u=0;l==null&&u<i.length;++u){let c=Gm(o);l=Jm(i[u],c)}return l}function Rd(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let a=(o,i,l)=>{let u={relativePath:l===void 0?o.path||"":l,caseSensitive:o.caseSensitive===!0,childrenIndex:i,route:o};u.relativePath.startsWith("/")&&(xe(u.relativePath.startsWith(r),'Absolute route path "'+u.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),u.relativePath=u.relativePath.slice(r.length));let c=Xt([r,u.relativePath]),y=n.concat(u);o.children&&o.children.length>0&&(xe(o.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),Rd(o.children,t,y,c)),!(o.path==null&&!o.index)&&t.push({path:c,score:$m(c,o.index),routesMeta:y})};return e.forEach((o,i)=>{var l;if(o.path===""||!((l=o.path)!=null&&l.includes("?")))a(o,i);else for(let u of Nd(o.path))a(o,i,u)}),t}function Nd(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,a=n.endsWith("?"),o=n.replace(/\?$/,"");if(r.length===0)return a?[o,""]:[o];let i=Nd(r.join("/")),l=[];return l.push(...i.map(u=>u===""?o:[o,u].join("/"))),a&&l.push(...i),l.map(u=>e.startsWith("/")&&u===""?"/":u)}function Bm(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:Wm(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const Dm=/^:[\w-]+$/,Om=3,Fm=2,Mm=1,Hm=10,Um=-2,lu=e=>e==="*";function $m(e,t){let n=e.split("/"),r=n.length;return n.some(lu)&&(r+=Um),t&&(r+=Fm),n.filter(a=>!lu(a)).reduce((a,o)=>a+(Dm.test(o)?Om:o===""?Mm:Hm),r)}function Wm(e,t){return e.length===t.length&&e.slice(0,-1).every((r,a)=>r===t[a])?e[e.length-1]-t[t.length-1]:0}function Jm(e,t,n){let{routesMeta:r}=e,a={},o="/",i=[];for(let l=0;l<r.length;++l){let u=r[l],c=l===r.length-1,y=o==="/"?t:t.slice(o.length)||"/",d=qm({path:u.relativePath,caseSensitive:u.caseSensitive,end:c},y),g=u.route;if(!d)return null;Object.assign(a,d.params),i.push({params:a,pathname:Xt([o,d.pathname]),pathnameBase:Zm(Xt([o,d.pathnameBase])),route:g}),d.pathnameBase!=="/"&&(o=Xt([o,d.pathnameBase]))}return i}function qm(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Vm(e.path,e.caseSensitive,e.end),a=t.match(n);if(!a)return null;let o=a[0],i=o.replace(/(.)\/+$/,"$1"),l=a.slice(1);return{params:r.reduce((c,y,d)=>{let{paramName:g,isOptional:x}=y;if(g==="*"){let C=l[d]||"";i=o.slice(0,o.length-C.length).replace(/(.)\/+$/,"$1")}const S=l[d];return x&&!S?c[g]=void 0:c[g]=(S||"").replace(/%2F/g,"/"),c},{}),pathname:o,pathnameBase:i,pattern:e}}function Vm(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Os(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],a="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(i,l,u)=>(r.push({paramName:l,isOptional:u!=null}),u?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),a+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?a+="\\/*$":e!==""&&e!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,t?void 0:"i"),r]}function Gm(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Os(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function Fs(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}const Ym=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Qm=e=>Ym.test(e);function Km(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:a=""}=typeof e=="string"?tr(e):e,o;if(n)if(Qm(n))o=n;else{if(n.includes("//")){let i=n;n=n.replace(/\/\/+/g,"/"),Os(!1,"Pathnames cannot have embedded double slashes - normalizing "+(i+" -> "+n))}n.startsWith("/")?o=uu(n.substring(1),"/"):o=uu(n,t)}else o=t;return{pathname:o,search:eh(r),hash:th(a)}}function uu(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(a=>{a===".."?n.length>1&&n.pop():a!=="."&&n.push(a)}),n.length>1?n.join("/"):"/"}function Ho(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Xm(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Ms(e,t){let n=Xm(e);return t?n.map((r,a)=>a===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Hs(e,t,n,r){r===void 0&&(r=!1);let a;typeof e=="string"?a=tr(e):(a=Ur({},e),xe(!a.pathname||!a.pathname.includes("?"),Ho("?","pathname","search",a)),xe(!a.pathname||!a.pathname.includes("#"),Ho("#","pathname","hash",a)),xe(!a.search||!a.search.includes("#"),Ho("#","search","hash",a)));let o=e===""||a.pathname==="",i=o?"/":a.pathname,l;if(i==null)l=n;else{let d=t.length-1;if(!r&&i.startsWith("..")){let g=i.split("/");for(;g[0]==="..";)g.shift(),d-=1;a.pathname=g.join("/")}l=d>=0?t[d]:"/"}let u=Km(a,l),c=i&&i!=="/"&&i.endsWith("/"),y=(o||i===".")&&n.endsWith("/");return!u.pathname.endsWith("/")&&(c||y)&&(u.pathname+="/"),u}const Xt=e=>e.join("/").replace(/\/\/+/g,"/"),Zm=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),eh=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,th=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function nh(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const zd=["post","put","patch","delete"];new Set(zd);const rh=["get",...zd];new Set(rh);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function $r(){return $r=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},$r.apply(this,arguments)}const Us=p.createContext(null),ah=p.createContext(null),an=p.createContext(null),fo=p.createContext(null),on=p.createContext({outlet:null,matches:[],isDataRoute:!1}),Ld=p.createContext(null);function oh(e,t){let{relative:n}=t===void 0?{}:t;nr()||xe(!1);let{basename:r,navigator:a}=p.useContext(an),{hash:o,pathname:i,search:l}=Bd(e,{relative:n}),u=i;return r!=="/"&&(u=i==="/"?r:Xt([r,i])),a.createHref({pathname:u,search:l,hash:o})}function nr(){return p.useContext(fo)!=null}function kn(){return nr()||xe(!1),p.useContext(fo).location}function Pd(e){p.useContext(an).static||p.useLayoutEffect(e)}function zt(){let{isDataRoute:e}=p.useContext(on);return e?vh():ih()}function ih(){nr()||xe(!1);let e=p.useContext(Us),{basename:t,future:n,navigator:r}=p.useContext(an),{matches:a}=p.useContext(on),{pathname:o}=kn(),i=JSON.stringify(Ms(a,n.v7_relativeSplatPath)),l=p.useRef(!1);return Pd(()=>{l.current=!0}),p.useCallback(function(c,y){if(y===void 0&&(y={}),!l.current)return;if(typeof c=="number"){r.go(c);return}let d=Hs(c,JSON.parse(i),o,y.relative==="path");e==null&&t!=="/"&&(d.pathname=d.pathname==="/"?t:Xt([t,d.pathname])),(y.replace?r.replace:r.push)(d,y.state,y)},[t,r,i,o,e])}function Bd(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=p.useContext(an),{matches:a}=p.useContext(on),{pathname:o}=kn(),i=JSON.stringify(Ms(a,r.v7_relativeSplatPath));return p.useMemo(()=>Hs(e,JSON.parse(i),o,n==="path"),[e,i,o,n])}function sh(e,t){return lh(e,t)}function lh(e,t,n,r){nr()||xe(!1);let{navigator:a}=p.useContext(an),{matches:o}=p.useContext(on),i=o[o.length-1],l=i?i.params:{};i&&i.pathname;let u=i?i.pathnameBase:"/";i&&i.route;let c=kn(),y;if(t){var d;let R=typeof t=="string"?tr(t):t;u==="/"||(d=R.pathname)!=null&&d.startsWith(u)||xe(!1),y=R}else y=c;let g=y.pathname||"/",x=g;if(u!=="/"){let R=u.replace(/^\//,"").split("/");x="/"+g.replace(/^\//,"").split("/").slice(R.length).join("/")}let S=Lm(e,{pathname:x}),C=ph(S&&S.map(R=>Object.assign({},R,{params:Object.assign({},l,R.params),pathname:Xt([u,a.encodeLocation?a.encodeLocation(R.pathname).pathname:R.pathname]),pathnameBase:R.pathnameBase==="/"?u:Xt([u,a.encodeLocation?a.encodeLocation(R.pathnameBase).pathname:R.pathnameBase])})),o,n,r);return t&&C?p.createElement(fo.Provider,{value:{location:$r({pathname:"/",search:"",hash:"",state:null,key:"default"},y),navigationType:$t.Pop}},C):C}function uh(){let e=yh(),t=nh(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return p.createElement(p.Fragment,null,p.createElement("h2",null,"Unexpected Application Error!"),p.createElement("h3",{style:{fontStyle:"italic"}},t),n?p.createElement("pre",{style:a},n):null,null)}const ch=p.createElement(uh,null);class dh extends p.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?p.createElement(on.Provider,{value:this.props.routeContext},p.createElement(Ld.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function fh(e){let{routeContext:t,match:n,children:r}=e,a=p.useContext(Us);return a&&a.static&&a.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=n.route.id),p.createElement(on.Provider,{value:t},r)}function ph(e,t,n,r){var a;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var o;if(!n)return null;if(n.errors)e=n.matches;else if((o=r)!=null&&o.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let i=e,l=(a=n)==null?void 0:a.errors;if(l!=null){let y=i.findIndex(d=>d.route.id&&(l==null?void 0:l[d.route.id])!==void 0);y>=0||xe(!1),i=i.slice(0,Math.min(i.length,y+1))}let u=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let y=0;y<i.length;y++){let d=i[y];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(c=y),d.route.id){let{loaderData:g,errors:x}=n,S=d.route.loader&&g[d.route.id]===void 0&&(!x||x[d.route.id]===void 0);if(d.route.lazy||S){u=!0,c>=0?i=i.slice(0,c+1):i=[i[0]];break}}}return i.reduceRight((y,d,g)=>{let x,S=!1,C=null,R=null;n&&(x=l&&d.route.id?l[d.route.id]:void 0,C=d.route.errorElement||ch,u&&(c<0&&g===0?(xh("route-fallback"),S=!0,R=null):c===g&&(S=!0,R=d.route.hydrateFallbackElement||null)));let h=t.concat(i.slice(0,g+1)),f=()=>{let m;return x?m=C:S?m=R:d.route.Component?m=p.createElement(d.route.Component,null):d.route.element?m=d.route.element:m=y,p.createElement(fh,{match:d,routeContext:{outlet:y,matches:h,isDataRoute:n!=null},children:m})};return n&&(d.route.ErrorBoundary||d.route.errorElement||g===0)?p.createElement(dh,{location:n.location,revalidation:n.revalidation,component:C,error:x,children:f(),routeContext:{outlet:null,matches:h,isDataRoute:!0}}):f()},null)}var Dd=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Dd||{}),Od=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Od||{});function mh(e){let t=p.useContext(Us);return t||xe(!1),t}function hh(e){let t=p.useContext(ah);return t||xe(!1),t}function gh(e){let t=p.useContext(on);return t||xe(!1),t}function Fd(e){let t=gh(),n=t.matches[t.matches.length-1];return n.route.id||xe(!1),n.route.id}function yh(){var e;let t=p.useContext(Ld),n=hh(),r=Fd();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function vh(){let{router:e}=mh(Dd.UseNavigateStable),t=Fd(Od.UseNavigateStable),n=p.useRef(!1);return Pd(()=>{n.current=!0}),p.useCallback(function(a,o){o===void 0&&(o={}),n.current&&(typeof a=="number"?e.navigate(a):e.navigate(a,$r({fromRouteId:t},o)))},[e,t])}const cu={};function xh(e,t,n){cu[e]||(cu[e]=!0)}function wh(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Sh(e){let{to:t,replace:n,state:r,relative:a}=e;nr()||xe(!1);let{future:o,static:i}=p.useContext(an),{matches:l}=p.useContext(on),{pathname:u}=kn(),c=zt(),y=Hs(t,Ms(l,o.v7_relativeSplatPath),u,a==="path"),d=JSON.stringify(y);return p.useEffect(()=>c(JSON.parse(d),{replace:n,state:r,relative:a}),[c,d,a,n,r]),null}function st(e){xe(!1)}function bh(e){let{basename:t="/",children:n=null,location:r,navigationType:a=$t.Pop,navigator:o,static:i=!1,future:l}=e;nr()&&xe(!1);let u=t.replace(/^\/*/,"/"),c=p.useMemo(()=>({basename:u,navigator:o,static:i,future:$r({v7_relativeSplatPath:!1},l)}),[u,l,o,i]);typeof r=="string"&&(r=tr(r));let{pathname:y="/",search:d="",hash:g="",state:x=null,key:S="default"}=r,C=p.useMemo(()=>{let R=Fs(y,u);return R==null?null:{location:{pathname:R,search:d,hash:g,state:x,key:S},navigationType:a}},[u,y,d,g,x,S,a]);return C==null?null:p.createElement(an.Provider,{value:c},p.createElement(fo.Provider,{children:n,value:C}))}function kh(e){let{children:t,location:n}=e;return sh(Mi(t),n)}new Promise(()=>{});function Mi(e,t){t===void 0&&(t=[]);let n=[];return p.Children.forEach(e,(r,a)=>{if(!p.isValidElement(r))return;let o=[...t,a];if(r.type===p.Fragment){n.push.apply(n,Mi(r.props.children,o));return}r.type!==st&&xe(!1),!r.props.index||!r.props.children||xe(!1);let i={id:r.props.id||o.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(i.children=Mi(r.props.children,o)),n.push(i)}),n}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Hi(){return Hi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Hi.apply(this,arguments)}function Ch(e,t){if(e==null)return{};var n={},r=Object.keys(e),a,o;for(o=0;o<r.length;o++)a=r[o],!(t.indexOf(a)>=0)&&(n[a]=e[a]);return n}function Ah(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Eh(e,t){return e.button===0&&(!t||t==="_self")&&!Ah(e)}function Ui(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(a=>[n,a]):[[n,r]])},[]))}function jh(e,t){let n=Ui(e);return t&&t.forEach((r,a)=>{n.has(a)||t.getAll(a).forEach(o=>{n.append(a,o)})}),n}const Th=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Ih="6";try{window.__reactRouterVersion=Ih}catch{}const _h="startTransition",du=xf[_h];function Rh(e){let{basename:t,children:n,future:r,window:a}=e,o=p.useRef();o.current==null&&(o.current=Rm({window:a,v5Compat:!0}));let i=o.current,[l,u]=p.useState({action:i.action,location:i.location}),{v7_startTransition:c}=r||{},y=p.useCallback(d=>{c&&du?du(()=>u(d)):u(d)},[u,c]);return p.useLayoutEffect(()=>i.listen(y),[i,y]),p.useEffect(()=>wh(r),[r]),p.createElement(bh,{basename:t,children:n,location:l.location,navigationType:l.action,navigator:i,future:r})}const Nh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",zh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ge=p.forwardRef(function(t,n){let{onClick:r,relative:a,reloadDocument:o,replace:i,state:l,target:u,to:c,preventScrollReset:y,viewTransition:d}=t,g=Ch(t,Th),{basename:x}=p.useContext(an),S,C=!1;if(typeof c=="string"&&zh.test(c)&&(S=c,Nh))try{let m=new URL(window.location.href),w=c.startsWith("//")?new URL(m.protocol+c):new URL(c),T=Fs(w.pathname,x);w.origin===m.origin&&T!=null?c=T+w.search+w.hash:C=!0}catch{}let R=oh(c,{relative:a}),h=Lh(c,{replace:i,state:l,target:u,preventScrollReset:y,relative:a,viewTransition:d});function f(m){r&&r(m),m.defaultPrevented||h(m)}return p.createElement("a",Hi({},g,{href:S||R,onClick:C||o?r:f,ref:n,target:u}))});var fu;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(fu||(fu={}));var pu;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(pu||(pu={}));function Lh(e,t){let{target:n,replace:r,state:a,preventScrollReset:o,relative:i,viewTransition:l}=t===void 0?{}:t,u=zt(),c=kn(),y=Bd(e,{relative:i});return p.useCallback(d=>{if(Eh(d,n)){d.preventDefault();let g=r!==void 0?r:Ga(c)===Ga(y);u(e,{replace:g,state:a,preventScrollReset:o,relative:i,viewTransition:l})}},[c,u,y,r,a,n,e,o,i,l])}function Ph(e){let t=p.useRef(Ui(e)),n=p.useRef(!1),r=kn(),a=p.useMemo(()=>jh(r.search,n.current?null:t.current),[r.search]),o=zt(),i=p.useCallback((l,u)=>{const c=Ui(typeof l=="function"?l(a):l);n.current=!0,o("?"+c,u)},[o,a]);return[a,i]}const Uo={en:{hdrTitle:"Bharat Judicial Court Connect",hdrSub:"Multilingual legal access via ASR / Translation / TTS (prototype)",quote1:"Satyameva Jayate — Truth alone triumphs.",quote2:"Justice must be accessible in every language.",quote3:"Nyaya sabke liye, bina bhedbhaav ke.",quote4:"Law protects dignity, equality, and constitutional rights.",quote5:"Samvidhan is the guiding light of governance.",navFeatures:"Features",navSearch:"Search",navAssistant:"AI Assistant",navAbout:"About",navSignIn:"Sign in",navExplore:"Explore",badgePoweredBy:"POWERED BY BHASHINI · GOVERNMENT OF INDIA INITIATIVE",heroCtaSearch:"Search Case Law",heroCtaAsk:"Ask AI Assistant",whyLabel:"Why BJCC",whyTitle:"Justice, in every Indian language.",whySub:"A full-stack multilingual legal platform bridging the gap between citizens and the Indian judicial system through ASR, AI translation, and voice synthesis.",featureTitle1:"Multilingual Justice",featureTitle2:"Judicial Search",featureTitle3:"AI Legal Assistant",featureTitle4:"Voice-First UX",featureDesc1:"Access judgments in English, Hindi, Dogri, Kashmiri & Urdu — powered by Bhashini ASR + Translation.",featureDesc2:"Search 50,000+ cases from the Supreme Court, High Courts & Subordinate Courts instantly.",featureDesc3:"Real-time conversational AI that summarises case law and explains legal concepts in plain language.",featureDesc4:"Dictate queries & hear verdicts read aloud — making justice accessible for citizens of all literacy levels.",stat1:"Judicial Documents",stat2:"Indian Languages",stat3:"Court Tiers",stat4:"Access to Justice",searchDbLabel:"Judicial Database",searchTitle:"Search case law and Precedents.",searchLabel:"Search",courtLabel:"Court filter",allCourts:"All Category",scIndia:"Supreme Court of India",hcIndia:"High Courts of India",subCourts:"Subordinate Courts",btnSearch:"Search",btnExamples:"Load examples",resultsHdr:"Precedents",btnOpen:"Open",btnOriginal:"Original page",btnSpeak:"Speak",tabSearch:"Search",tabKanoon:"Bharat Judicial Court",kanoonTitle:"Bharat Judicial Court Connect explore",kanoonRefresh:"Refresh",kanoonEmpty:"No recent legal cases loaded. Try clicking Refresh Feed.",assistantFlowLabel:"Bhashini AI Flow",assistantHdr:"Real-time Judicial Assistant (Bhashini flow)",assistantSub:"Dictate (ASR), translate/simplify, and get contextual legal summaries.",assistantQuickEmpty:"Ask any legal question below…",askPlaceholder:"Ask: What are key points on Aadhaar privacy?",btnAsk:"Ask",whoYou:"You",whoAssistant:"AI Assistant",assistantSuggested1:"What is Article 21?",assistantSuggested2:"Explain Kesavananda Bharati case",assistantSuggested3:"Rights of arrested persons in India",impactLabel:"Impact Stories",impactTitle:"Voices from the field.",testimonialQuote1:"Bharat Judicial Court Connect transformed how our NGO advises rural communities on land disputes.",testimonialQuote2:"Finally, case law in Dogri. My clients in Jammu can understand their own rights.",testimonialQuote3:"The Bhashini voice flow is revolutionary — we used it in our legal literacy camps across 12 villages.",testimonialRole1:"Legal Aid Volunteer, Rajasthan",testimonialRole2:"District Court Advocate, Udhampur",testimonialRole3:"Community Paralegal, MP",ctaTitle:"Every citizen deserves to know their rights.",ctaSub:"Start exploring Indian case law in your language today — no legal expertise required.",ctaBrowseJudgments:"Browse Judgments",ctaBrowseLaws:"Browse Laws",ctaLogin:"Sign In",footerSub:`A prototype under the Bhashini initiative — Government of India.
Multilingual legal access for every Indian citizen.`,footerBrowseLaws:"Browse Laws",footerJudgments:"Judgments",footerMicropayment:"Offline Micropayment",footerApiDocs:"API Docs",footerLogin:"Login"},hi:{hdrTitle:"भारत न्यायिक कोर्ट कनेक्ट",hdrSub:"ASR / अनुवाद / TTS द्वारा बहुभाषी कानूनी पहुँच (प्रोटोटाइप)",quote1:"सत्यमेव जयते — सत्य की ही विजय होती है।",quote2:"न्याय हर भाषा में सुलभ होना चाहिए।",quote3:"न्याय सबके लिए, बिना भेदभाव के।",quote4:"कानून गरिमा, समानता और संवैधानिक अधिकारों की रक्षा करता है।",quote5:"संविधान शासन का मार्गदर्शक प्रकाश है।",navFeatures:"विशेषताएँ",navSearch:"खोजें",navAssistant:"AI सहायक",navAbout:"परिचय",navSignIn:"लॉग इन",navExplore:"अन्वेषण",badgePoweredBy:"भाषिणी द्वारा संचालित · भारत सरकार पहल",heroCtaSearch:"केस कानून खोजें",heroCtaAsk:"AI सहायक से पूछें",whyLabel:"BJCC क्यों",whyTitle:"न्याय, हर भारतीय भाषा में।",whySub:"ASR, AI अनुवाद और वॉइस सिंथेसिस के माध्यम से नागरिकों और भारतीय न्यायिक प्रणाली के बीच की खाई को पाटने वाला बहुभाषी कानूनी मंच।",featureTitle1:"बहुभाषी न्याय",featureTitle2:"न्यायिक खोज",featureTitle3:"AI कानूनी सहायक",featureTitle4:"वॉइस-फर्स्ट UX",featureDesc1:"अंग्रेज़ी, हिंदी, डोगरी, कश्मीरी और उर्दू में निर्णय प्राप्त करें — भाषिणी ASR + अनुवाद द्वारा संचालित।",featureDesc2:"सर्वोच्च न्यायालय, उच्च न्यायालयों और अधीनस्थ न्यायालयों से 50,000+ मामलों को तुरंत खोजें।",featureDesc3:"केस लॉ का सारांश और सरल भाषा में कानूनी अवधारणाओं की व्याख्या करने वाला AI।",featureDesc4:"प्रश्न बोलें और फैसले सुनें — सभी साक्षरता स्तरों के लिए न्याय सुलभ।",stat1:"न्यायिक दस्तावेज़",stat2:"भारतीय भाषाएँ",stat3:"न्यायालय स्तर",stat4:"न्याय तक पहुँच",searchDbLabel:"न्यायिक डेटाबेस",searchTitle:"केस कानून खोजें।",searchLabel:"खोजें",courtLabel:"न्यायालय फ़िल्टर",allCourts:"सभी न्यायालय",scIndia:"भारत का सर्वोच्च न्यायालय",hcIndia:"भारत के उच्च न्यायालय",subCourts:"अधीनस्थ न्यायालय",btnSearch:"खोजें",btnExamples:"उदाहरण लोड करें",resultsHdr:"परिणाम",btnOpen:"खोलें",btnOriginal:"मूल पृष्ठ",btnSpeak:"बोलें",tabSearch:"खोजें",tabKanoon:"भारत न्यायिक कोर्ट",kanoonTitle:"भारत न्यायिक कोर्ट कनेक्ट अन्वेषण",kanoonRefresh:"रिफ्रेश",kanoonEmpty:"कोई हालिया कानूनी मामले लोड नहीं हुए। रिफ्रेश पर क्लिक करें।",assistantFlowLabel:"भाषिणी AI प्रवाह",assistantHdr:"रीयल-टाइम न्यायिक सहायक (भाषिणी प्रवाह)",assistantSub:"डिक्टेट (ASR), अनुवाद/सरलीकृत और प्रासंगिक कानूनी सारांश प्राप्त करें।",assistantQuickEmpty:"नीचे कोई भी कानूनी प्रश्न पूछें…",askPlaceholder:"पूछें: आधार गोपनीयता पर मुख्य बिंदु क्या हैं?",btnAsk:"पूछें",whoYou:"आप",whoAssistant:"AI सहायक",assistantSuggested1:"अनुच्छेद 21 क्या है?",assistantSuggested2:"केशवानंद भारती मामला समझाएं",assistantSuggested3:"भारत में गिरफ्तार व्यक्तियों के अधिकार",impactLabel:"प्रभाव कहानियाँ",impactTitle:"क्षेत्र की आवाज़ें।",testimonialQuote1:"BJCC ने हमारे NGO के भूमि विवादों पर ग्रामीण समुदायों को सलाह देने के तरीके को बदल दिया।",testimonialQuote2:"आखिरकार, डोगरी में केस लॉ। जम्मू में मेरे मुवक्किल अपने अधिकार समझ सकते हैं।",testimonialQuote3:"भाषिणी वॉइस फ्लो क्रांतिकारी है — हमने इसे 12 गांवों में कानूनी साक्षरता शिविरों में उपयोग किया।",testimonialRole1:"कानूनी सहायता स्वयंसेवक, राजस्थान",testimonialRole2:"जिला न्यायालय अधिवक्ता, ऊधमपुर",testimonialRole3:"सामुदायिक पैरालीगल, मध्य प्रदेश",ctaTitle:"हर नागरिक को अपने अधिकार जानने का हक है।",ctaSub:"आज ही अपनी भाषा में भारतीय केस लॉ की खोज शुरू करें — किसी कानूनी विशेषज्ञता की ज़रूरत नहीं।",ctaBrowseJudgments:"निर्णय ब्राउज़ करें",ctaBrowseLaws:"कानून ब्राउज़ करें",ctaLogin:"लॉग इन",footerSub:`भाषिणी पहल के तहत एक प्रोटोटाइप — भारत सरकार।
हर भारतीय नागरिक के लिए बहुभाषी कानूनी पहुँच।`,footerBrowseLaws:"कानून ब्राउज़ करें",footerJudgments:"निर्णय",footerMicropayment:"ऑफ़लाइन भुगतान",footerApiDocs:"API दस्तावेज़",footerLogin:"लॉग इन"},bn:{hdrTitle:"ভারত বিচার বিভাগীয় কোর্ট কানেক্ট",hdrSub:"ASR / অনুবাদ / TTS দ্বারা বহুভাষিক আইনি প্রবেশাধিকার (প্রোটোটাইপ)",quote1:"সত্যমেব জয়তে — সত্যের জয়ই চিরন্তন।",quote2:"প্রতিটি ভাষায় বিচার সুলভ হওয়া উচিত।",quote3:"ন্যায় সকলের জন্য, বৈষম্য ছাড়া।",quote4:"আইন মর্যাদা, সমতা এবং সাংবিধানিক অধিকার রক্ষা করে।",quote5:"সংবিধান শাসনের পথপ্রদর্শক।",navFeatures:"বৈশিষ্ট্য",navSearch:"অনুসন্ধান",navAssistant:"AI সহায়ক",navAbout:"সম্পর্কে",navSignIn:"সাইন ইন",navExplore:"অন্বেষণ",badgePoweredBy:"ভাষিণী দ্বারা চালিত · ভারত সরকারের উদ্যোগ",heroCtaSearch:"কেস আইন অনুসন্ধান",heroCtaAsk:"AI সহায়ককে জিজ্ঞাসা করুন",whyLabel:"কেন BJCC",whyTitle:"ন্যায়বিচার, প্রতিটি ভারতীয় ভাষায়।",whySub:"ASR, AI অনুবাদ এবং ভয়েস সিন্থেসিসের মাধ্যমে নাগরিক এবং ভারতীয় বিচার ব্যবস্থার মধ্যে সেতুবন্ধনকারী বহুভাষিক আইনি প্ল্যাটফর্ম।",featureTitle1:"বহুভাষিক বিচার",featureTitle2:"বিচারিক অনুসন্ধান",featureTitle3:"AI আইনি সহায়ক",featureTitle4:"ভয়েস-ফার্স্ট UX",featureDesc1:"ইংরেজি, হিন্দি, ডোগরি, কাশ্মীরি এবং উর্দুতে রায় দেখুন — ভাষিণী ASR + অনুবাদ দ্বারা।",featureDesc2:"সুপ্রিম কোর্ট, হাইকোর্ট ও অধস্তন আদালত থেকে ৫০,০০০+ মামলা তাৎক্ষণিক খুঁজুন।",featureDesc3:"কেস আইনের সারসংক্ষেপ ও সহজ ভাষায় আইনি ধারণার ব্যাখ্যাকারী AI।",featureDesc4:"প্রশ্ন বলুন ও রায় শুনুন — সকল সাক্ষরতা স্তরের জন্য বিচার সুলভ।",stat1:"বিচারিক নথি",stat2:"ভারতীয় ভাষা",stat3:"আদালত স্তর",stat4:"বিচার প্রাপ্তি",searchDbLabel:"বিচারিক ডেটাবেস",searchTitle:"কেস আইন অনুসন্ধান করুন।",searchLabel:"অনুসন্ধান",courtLabel:"আদালত ফিল্টার",allCourts:"সকল আদালত",scIndia:"ভারতের সুপ্রিম কোর্ট",hcIndia:"ভারতের হাইকোর্ট",subCourts:"অধস্তন আদালত",btnSearch:"অনুসন্ধান",btnExamples:"উদাহরণ লোড করুন",resultsHdr:"ফলাফল",btnOpen:"খুলুন",btnOriginal:"মূল পৃষ্ঠা",btnSpeak:"বলুন",tabSearch:"অনুসন্ধান",tabKanoon:"ভারত বিচারিক কোর্ট",kanoonTitle:"ভারত বিচারিক কোর্ট কানেক্ট অন্বেষণ",kanoonRefresh:"রিফ্রেশ",kanoonEmpty:"কোনো সাম্প্রতিক আইনি মামলা লোড হয়নি। রিফ্রেশ ক্লিক করুন।",assistantFlowLabel:"ভাষিণী AI ফ্লো",assistantHdr:"রিয়েল-টাইম বিচারিক সহায়ক (ভাষিণী ফ্লো)",assistantSub:"ডিক্টেট (ASR), অনুবাদ/সরলীকরণ এবং প্রাসঙ্গিক আইনি সারসংক্ষেপ পান।",assistantQuickEmpty:"নীচে যেকোনো আইনি প্রশ্ন জিজ্ঞাসা করুন…",askPlaceholder:"জিজ্ঞাসা করুন: আধার গোপনীয়তার মূল বিষয়গুলি কী?",btnAsk:"জিজ্ঞাসা",whoYou:"আপনি",whoAssistant:"AI সহায়ক",assistantSuggested1:"অনুচ্ছেদ ২১ কী?",assistantSuggested2:"কেশবানন্দ ভারতী মামলা ব্যাখ্যা করুন",assistantSuggested3:"ভারতে গ্রেপ্তার ব্যক্তিদের অধিকার",impactLabel:"প্রভাব কাহিনী",impactTitle:"মাঠ থেকে কণ্ঠস্বর।",testimonialQuote1:"BJCC আমাদের NGO-র ভূমি বিবাদে গ্রামীণ সম্প্রদায়কে পরামর্শ দেওয়ার পদ্ধতি পরিবর্তন করেছে।",testimonialQuote2:"অবশেষে, ডোগরিতে কেস আইন। জম্মুতে আমার মক্কেলরা তাদের অধিকার বুঝতে পারে।",testimonialQuote3:"ভাষিণী ভয়েস ফ্লো বিপ্লবী — আমরা ১২টি গ্রামে আইনি সাক্ষরতা শিবিরে এটি ব্যবহার করেছি।",testimonialRole1:"আইনি সহায়তা স্বেচ্ছাসেবক, রাজস্থান",testimonialRole2:"জেলা আদালত অ্যাডভোকেট, ঊধমপুর",testimonialRole3:"সম্প্রদায়িক প্যারালিগ্যাল, মধ্যপ্রদেশ",ctaTitle:"প্রতিটি নাগরিকের নিজের অধিকার জানা উচিত।",ctaSub:"আজই আপনার ভাষায় ভারতীয় কেস আইন অন্বেষণ শুরু করুন — কোনো আইনি দক্ষতার প্রয়োজন নেই।",footerSub:`ভাষিণী উদ্যোগের আওতায় একটি প্রোটোটাইপ — ভারত সরকার।
প্রতিটি ভারতীয় নাগরিকের জন্য বহুভাষিক আইনি প্রবেশাধিকার।`,footerBrowseLaws:"আইন দেখুন",footerJudgments:"রায়",footerMicropayment:"অফলাইন পেমেন্ট",footerApiDocs:"API ডকুমেন্ট",footerLogin:"লগইন"},te:{hdrTitle:"భారత న్యాయ కోర్ట్ కనెక్ట్",hdrSub:"ASR / అనువాదం / TTS ద్వారా బహుభాషా న్యాయ ప్రాప్యత (ప్రోటోటైప్)",quote1:"సత్యమేవ జయతే — సత్యమే విజయిస్తుంది।",quote2:"ప్రతి భాషలో న్యాయం అందుబాటులో ఉండాలి।",quote3:"అందరికీ న్యాయం, వివక్ష లేకుండా।",quote4:"చట్టం గౌరవాన్ని, సమానత్వాన్ని మరియు రాజ్యాంగ హక్కులను రక్షిస్తుంది।",quote5:"రాజ్యాంగం పరిపాలనకు మార్గదర్శి దీపం।",navFeatures:"ఫీచర్లు",navSearch:"వెతకండి",navAssistant:"AI సహాయకుడు",navAbout:"గురించి",navSignIn:"సైన్ ఇన్",navExplore:"అన్వేషించండి",badgePoweredBy:"భాషిణి ద్వారా · భారత ప్రభుత్వ పథకం",heroCtaSearch:"కేస్ లా వెతకండి",heroCtaAsk:"AI సహాయకుడిని అడగండి",whyLabel:"BJCC ఎందుకు",whyTitle:"న్యాయం, ప్రతి భారతీయ భాషలో।",whySub:"ASR, AI అనువాదం మరియు వాయిస్ సింథసిస్ ద్వారా పౌరులు మరియు భారతీయ న్యాయ వ్యవస్థ మధ్య అంతరాన్ని తగ్గించే బహుభాషా న్యాయ వేదిక।",featureTitle1:"బహుభాషా న్యాయం",featureTitle2:"న్యాయ శోధన",featureTitle3:"AI న్యాయ సహాయకుడు",featureTitle4:"వాయిస్-ఫస్ట్ UX",featureDesc1:"ఇంగ్లీష్, హిందీ, డోగ్రీ, కాశ్మీరీ & ఉర్దూలో తీర్పులు చూడండి — భాషిణి ASR + అనువాదం ద్వారా.",featureDesc2:"సుప్రీం కోర్ట్, హైకోర్ట్లు & సబార్డినేట్ కోర్ట్ల నుండి 50,000+ కేసుల్ని వెంటనే వెతకండి.",featureDesc3:"కేస్ లాను సంక్షిప్తీకరించి, సరళ భాషలో న్యాయ భావాలను వివరించే AI.",featureDesc4:"ప్రశ్నలు చెప్పండి & తీర్పులు వినండి — అన్ని అక్షరాస్యత స్థాయిలకు న్యాయం అందుబాటులో.",stat1:"న్యాయ పత్రాలు",stat2:"భారతీయ భాషలు",stat3:"కోర్ట్ స్థాయిలు",stat4:"న్యాయ ప్రాప్యత",searchDbLabel:"న్యాయ డేటాబేస్",searchTitle:"కేస్ లా వెతకండి.",searchLabel:"వెతకండి",courtLabel:"కోర్ట్ ఫిల్టర్",allCourts:"అన్ని కోర్టులు",scIndia:"భారత సుప్రీం కోర్ట్",hcIndia:"భారత హైకోర్ట్లు",subCourts:"సబార్డినేట్ కోర్ట్లు",btnSearch:"వెతకండి",btnExamples:"ఉదాహరణలు",resultsHdr:"ఫలితాలు",btnOpen:"తెరువు",btnOriginal:"మూల పేజీ",btnSpeak:"చెప్పండి",tabSearch:"వెతకండి",tabKanoon:"భారత న్యాయ కోర్ట్",kanoonTitle:"భారత న్యాయ కోర్ట్ కనెక్ట్ అన్వేషం",kanoonRefresh:"రిఫ్రెష్",kanoonEmpty:"ఇటీవలి కేసులు లోడ్ కాలేదు. రిఫ్రెష్ క్లిక్ చేయండి.",assistantFlowLabel:"భాషిణి AI ఫ్లో",assistantHdr:"రియల్-టైమ్ న్యాయ సహాయకుడు (భాషిణి ఫ్లో)",assistantSub:"డిక్టేట్ (ASR), అనువాదం/సరళీకరణ, మరియు న్యాయ సారాంశం పొందండి.",assistantQuickEmpty:"క్రింద ఏదైనా న్యాయ ప్రశ్న అడగండి…",askPlaceholder:"అడగండి: ఆధార్ గోప్యతపై కీలక అంశాలు ఏమిటి?",btnAsk:"అడగండి",whoYou:"మీరు",whoAssistant:"AI సహాయకుడు",assistantSuggested1:"ఆర్టికల్ 21 ఏమిటి?",assistantSuggested2:"కేశవానంద భారతి కేసు వివరించండి",assistantSuggested3:"భారతంలో అరెస్ట్ అయిన వ్యక్తుల హక్కులు",impactLabel:"ప్రభావ కథలు",impactTitle:"క్షేత్రం నుండి గళాలు.",testimonialQuote1:"BJCC మా NGO భూ వివాదాలపై గ్రామీణ సమాజాలకు సలహా ఇచ్చే విధానాన్ని మార్చింది.",testimonialQuote2:"చివరకు, డోగ్రీలో కేస్ లా. జమ్మూలో నా క్లయింట్లు తమ హక్కులను అర్థం చేసుకోగలరు.",testimonialQuote3:"భాషిణి వాయిస్ ఫ్లో విప్లవాత్మకం — 12 గ్రామాల్లో చట్ట అక్షరాస్యత శిబిరాల్లో ఉపయోగించాము.",testimonialRole1:"న్యాయ సహాయ వాలంటీర్, రాజస్థాన్",testimonialRole2:"జిల్లా కోర్ట్ న్యాయవాది, ఊధంపూర్",testimonialRole3:"కమ్యూనిటీ పారాలీగల్, MP",ctaTitle:"ప్రతి పౌరుడికి తమ హక్కులు తెలుసుకునే అర్హత ఉంది.",ctaSub:"ఈరోజే మీ భాషలో భారతీయ కేస్ లా అన్వేషించడం ప్రారంభించండి — న్యాయ నైపుణ్యం అవసరం లేదు.",footerSub:`భాషిణి కార్యక్రమం కింద ఒక ప్రోటోటైప్ — భారత ప్రభుత్వం.
ప్రతి భారతీయ పౌరునికి బహుభాషా న్యాయ ప్రాప్యత.`,footerBrowseLaws:"చట్టాలు చూడండి",footerJudgments:"తీర్పులు",footerMicropayment:"ఆఫ్‌లైన్ పేమెంట్",footerApiDocs:"API డాక్స్",footerLogin:"లాగిన్"},mr:{hdrTitle:"भारत न्यायिक कोर्ट कनेक्ट",hdrSub:"ASR / भाषांतर / TTS द्वारे बहुभाषिक कायदेशीर प्रवेश (प्रोटोटाइप)",quote1:"सत्यमेव जयते — सत्याचाच विजय होतो.",quote2:"प्रत्येक भाषेत न्याय सुलभ असावा.",quote3:"सर्वांसाठी न्याय, भेदभाव न करता.",quote4:"कायदा प्रतिष्ठा, समानता आणि घटनात्मक अधिकारांचे रक्षण करतो.",quote5:"संविधान हे शासनाचे मार्गदर्शक किरण आहे.",navFeatures:"वैशिष्ट्ये",navSearch:"शोधा",navAssistant:"AI सहाय्यक",navAbout:"माहिती",navSignIn:"साइन इन",navExplore:"अन्वेषण",badgePoweredBy:"भाषिणी द्वारे संचालित · भारत सरकार उपक्रम",heroCtaSearch:"केस कायदा शोधा",heroCtaAsk:"AI सहाय्यकाला विचारा",whyLabel:"BJCC का",whyTitle:"न्याय, प्रत्येक भारतीय भाषेत.",whySub:"ASR, AI भाषांतर आणि व्हॉइस सिंथेसिस द्वारे नागरिक आणि भारतीय न्यायव्यवस्थेतील दरी भरणारे बहुभाषिक कायदेशीर व्यासपीठ.",featureTitle1:"बहुभाषिक न्याय",featureTitle2:"न्यायिक शोध",featureTitle3:"AI कायदेशीर सहाय्यक",featureTitle4:"व्हॉइस-फर्स्ट UX",featureDesc1:"इंग्रजी, हिंदी, डोगरी, काश्मीरी आणि उर्दूमध्ये निकाल पहा — भाषिणी ASR + भाषांतर द्वारे.",featureDesc2:"सर्वोच्च न्यायालय, उच्च न्यायालय आणि अधीनस्त न्यायालयांमधून ५०,०००+ प्रकरणे तात्काळ शोधा.",featureDesc3:"प्रकरण कायद्याचा सारांश आणि सोप्या भाषेत कायदेशीर संकल्पनांचे स्पष्टीकरण करणारा AI.",featureDesc4:"प्रश्न बोला आणि निकाल ऐका — सर्व साक्षरता स्तरांसाठी न्याय सुलभ.",stat1:"न्यायिक कागदपत्रे",stat2:"भारतीय भाषा",stat3:"न्यायालय स्तर",stat4:"न्याय प्रवेश",searchDbLabel:"न्यायिक डेटाबेस",searchTitle:"केस कायदा शोधा.",searchLabel:"शोधा",courtLabel:"न्यायालय फिल्टर",allCourts:"सर्व न्यायालये",scIndia:"भारताचे सर्वोच्च न्यायालय",hcIndia:"भारतातील उच्च न्यायालये",subCourts:"अधीनस्त न्यायालये",btnSearch:"शोधा",btnExamples:"उदाहरणे",resultsHdr:"निकाल",btnOpen:"उघडा",btnOriginal:"मूळ पृष्ठ",btnSpeak:"बोला",tabSearch:"शोधा",tabKanoon:"भारत न्यायिक कोर्ट",kanoonTitle:"भारत न्यायिक कोर्ट कनेक्ट अन्वेषण",kanoonRefresh:"रिफ्रेश",kanoonEmpty:"अलीकडील प्रकरणे लोड झाली नाहीत. रिफ्रेश क्लिक करा.",assistantFlowLabel:"भाषिणी AI फ्लो",assistantHdr:"रीअल-टाइम न्यायिक सहाय्यक (भाषिणी फ्लो)",assistantSub:"डिक्टेट (ASR), भाषांतर/सरलीकरण आणि प्रासंगिक कायदेशीर सारांश मिळवा.",assistantQuickEmpty:"खाली कोणताही कायदेशीर प्रश्न विचारा…",askPlaceholder:"विचारा: आधार गोपनीयतेवरील मुख्य मुद्दे काय आहेत?",btnAsk:"विचारा",whoYou:"तुम्ही",whoAssistant:"AI सहाय्यक",assistantSuggested1:"कलम 21 काय आहे?",assistantSuggested2:"केशवानंद भारती प्रकरण स्पष्ट करा",assistantSuggested3:"भारतात अटक केलेल्या व्यक्तींचे अधिकार",impactLabel:"प्रभाव कथा",impactTitle:"क्षेत्रातील आवाज.",testimonialQuote1:"BJCC ने आमच्या NGO च्या जमीन विवादांवर ग्रामीण समुदायांना सल्ला देण्याची पद्धत बदलली.",testimonialQuote2:"शेवटी, डोगरीमध्ये केस कायदा. जम्मूमधील माझे अशील त्यांचे अधिकार समजू शकतात.",testimonialQuote3:"भाषिणी व्हॉइस फ्लो क्रांतिकारी आहे — आम्ही 12 गावांमध्ये कायदेशीर साक्षरता शिबिरांमध्ये वापरले.",testimonialRole1:"कायदेशीर मदत स्वयंसेवक, राजस्थान",testimonialRole2:"जिल्हा न्यायालय वकील, ऊधमपूर",testimonialRole3:"सामुदायिक पॅरालिगल, मध्य प्रदेश",ctaTitle:"प्रत्येक नागरिकाला आपले अधिकार जाणून घेण्याचा हक्क आहे.",ctaSub:"आजच आपल्या भाषेत भारतीय केस कायदा शोधायला सुरुवात करा — कायदेशीर तज्ञतेची गरज नाही.",footerSub:`भाषिणी उपक्रमांतर्गत एक प्रोटोटाइप — भारत सरकार.
प्रत्येक भारतीय नागरिकासाठी बहुभाषिक कायदेशीर प्रवेश.`,footerBrowseLaws:"कायदे पहा",footerJudgments:"निकाल",footerMicropayment:"ऑफलाइन पेमेंट",footerApiDocs:"API डॉक्स",footerLogin:"लॉगिन"},ta:{hdrTitle:"பாரத நீதித்துறை நீதிமன்ற இணைப்பு",hdrSub:"ASR / மொழிபெயர்ப்பு / TTS மூலம் பன்மொழி சட்ட அணுகல் (முன்மாதிரி)",quote1:"சத்யமேவ ஜயதே — உண்மையே வெற்றி பெறும்.",quote2:"ஒவ்வொரு மொழியிலும் நீதி கிடைக்க வேண்டும்.",quote3:"அனைவருக்கும் நீதி, பாகுபாடின்றி.",quote4:"சட்டம் கண்ணியம், சமத்துவம் மற்றும் அரசியலமைப்பு உரிமைகளைப் பாதுகாக்கிறது.",quote5:"அரசியலமைப்பு ஆட்சியின் வழிகாட்டும் ஒளி.",navFeatures:"அம்சங்கள்",navSearch:"தேடு",navAssistant:"AI உதவியாளர்",navAbout:"பற்றி",navSignIn:"உள்நுழை",navExplore:"ஆராயுங்கள்",badgePoweredBy:"பாஷிணி மூலம் இயக்கப்படுகிறது · இந்திய அரசு முன்முயற்சி",heroCtaSearch:"வழக்கு சட்டம் தேடு",heroCtaAsk:"AI உதவியாளரிடம் கேளுங்கள்",whyLabel:"BJCC ஏன்",whyTitle:"நீதி, ஒவ்வொரு இந்திய மொழியிலும்.",whySub:"ASR, AI மொழிபெயர்ப்பு மற்றும் குரல் தொகுப்பு மூலம் குடிமக்களுக்கும் இந்திய நீதித்துறைக்கும் இடையே உள்ள இடைவெளியை நிரப்பும் பன்மொழி சட்ட தளம்.",featureTitle1:"பன்மொழி நீதி",featureTitle2:"நீதித்துறை தேடல்",featureTitle3:"AI சட்ட உதவியாளர்",featureTitle4:"குரல்-முதல் UX",featureDesc1:"ஆங்கிலம், இந்தி, டோக்ரி, காஷ்மீரி & உருது ஆகிய மொழிகளில் தீர்ப்புகளைப் பாருங்கள் — பாஷிணி ASR + மொழிபெயர்ப்பு.",featureDesc2:"உச்ச நீதிமன்றம், உயர் நீதிமன்றங்கள் & கீழ் நீதிமன்றங்களிலிருந்து 50,000+ வழக்குகளை உடனடியாகத் தேடுங்கள்.",featureDesc3:"வழக்கு சட்டத்தைச் சுருக்கி, எளிய மொழியில் சட்டக் கருத்துக்களை விளக்கும் AI.",featureDesc4:"கேள்விகளைச் சொல்லுங்கள் & தீர்ப்புகளைக் கேளுங்கள் — அனைத்து கல்வியறிவு நிலைகளுக்கும் நீதி அணுகக்கூடியது.",stat1:"நீதித்துறை ஆவணங்கள்",stat2:"இந்திய மொழிகள்",stat3:"நீதிமன்ற நிலைகள்",stat4:"நீதி அணுகல்",searchDbLabel:"நீதித்துறை தரவுத்தளம்",searchTitle:"வழக்கு சட்டம் தேடுங்கள்.",searchLabel:"தேடு",courtLabel:"நீதிமன்ற வடிகட்டி",allCourts:"அனைத்து நீதிமன்றங்கள்",scIndia:"இந்திய உச்ச நீதிமன்றம்",hcIndia:"இந்திய உயர் நீதிமன்றங்கள்",subCourts:"கீழ் நீதிமன்றங்கள்",btnSearch:"தேடு",btnExamples:"எடுத்துக்காட்டுகள்",resultsHdr:"முடிவுகள்",btnOpen:"திற",btnOriginal:"அசல் பக்கம்",btnSpeak:"பேசு",tabSearch:"தேடு",tabKanoon:"பாரத நீதித்துறை நீதிமன்றம்",kanoonTitle:"பாரத நீதித்துறை நீதிமன்ற இணைப்பு ஆராய்தல்",kanoonRefresh:"புதுப்பி",kanoonEmpty:"சமீபத்திய வழக்குகள் ஏற்றப்படவில்லை. புதுப்பி கிளிக் செய்யவும்.",assistantFlowLabel:"பாஷிணி AI ஓட்டம்",assistantHdr:"நிகழ்நேர நீதித்துறை உதவியாளர் (பாஷிணி ஓட்டம்)",assistantSub:"டிக்டேட் (ASR), மொழிபெயர்ப்பு/எளிமைப்படுத்துதல் மற்றும் சட்ட சுருக்கங்கள் பெறுங்கள்.",assistantQuickEmpty:"கீழே எந்த சட்டக் கேள்வியும் கேளுங்கள்…",askPlaceholder:"கேளுங்கள்: ஆதார் தனியுரிமையின் முக்கிய அம்சங்கள் என்ன?",btnAsk:"கேள்",whoYou:"நீங்கள்",whoAssistant:"AI உதவியாளர்",assistantSuggested1:"பிரிவு 21 என்ன?",assistantSuggested2:"கேசவானந்த பாரதி வழக்கை விளக்குங்கள்",assistantSuggested3:"இந்தியாவில் கைது செய்யப்பட்டவர்களின் உரிமைகள்",impactLabel:"தாக்கக் கதைகள்",impactTitle:"களத்திலிருந்து குரல்கள்.",ctaTitle:"ஒவ்வொரு குடிமகனும் தன் உரிமைகளை அறிந்திருக்க வேண்டும்.",ctaSub:"இன்றே உங்கள் மொழியில் இந்திய வழக்கு சட்டத்தை ஆராயத் தொடங்குங்கள் — சட்ட நிபுணத்துவம் தேவையில்லை.",footerSub:`பாஷிணி முன்முயற்சியின் கீழ் ஒரு முன்மாதிரி — இந்திய அரசு.
ஒவ்வொரு இந்தியக் குடிமகனுக்கும் பன்மொழி சட்ட அணுகல்.`,footerBrowseLaws:"சட்டங்கள் பாருங்கள்",footerJudgments:"தீர்ப்புகள்",footerMicropayment:"ஆஃப்லைன் பேமெண்ட்",footerApiDocs:"API டாக்ஸ்",footerLogin:"உள்நுழை"},gu:{hdrTitle:"ભારત ન્યાયિક કોર્ટ કનેક્ટ",hdrSub:"ASR / અનુવાદ / TTS દ્વારા બહુભાષી કાયદાકીય ઍક્સેસ (પ્રોટોટાઇપ)",quote1:"સત્યમેવ જયતે — સત્યનો જ વિજય થાય છે.",quote2:"દરેક ભાષામાં ન્યાય સુલભ હોવો જોઈએ.",quote3:"બધા માટે ન્યાય, ભેદભાવ વિના.",quote4:"કાયદો ગૌરવ, સમાનતા અને બંધારણીય અધિકારોનું રક્ષણ કરે છે.",quote5:"સંવિધાન શાસનનું માર્ગદર્શક પ્રકાશ છે.",navFeatures:"વિશેષતાઓ",navSearch:"શોધો",navAssistant:"AI સહાયક",navAbout:"વિશે",navSignIn:"સાઇન ઇન",navExplore:"અન્વેષણ",badgePoweredBy:"ભાષિણી દ્વારા સંચાલિત · ભારત સરકાર પહેલ",heroCtaSearch:"કેસ કાયદો શોધો",heroCtaAsk:"AI સહાયકને પૂછો",whyLabel:"BJCC શા માટે",whyTitle:"ન્યાય, દરેક ભારતીય ભાષામાં.",whySub:"ASR, AI અનુવાદ અને વોઈસ સિન્થેસિસ દ્વારા નાગરિકો અને ભારતીય ન્યાય પ્રણાલી વચ્ચેની ખાઈ ભરતું બહુભાષી કાયદાકીય પ્લેટફોર્મ.",featureTitle1:"બહુભાષી ન્યાય",featureTitle2:"ન્યાયિક શોધ",featureTitle3:"AI કાયદાકીય સહાયક",featureTitle4:"વોઈસ-ફર્સ્ટ UX",searchLabel:"શોધો",courtLabel:"કોર્ટ ફિલ્ટર",allCourts:"તમામ કોર્ટ",scIndia:"ભારતની સર્વોચ્ચ અદાલત",hcIndia:"ભારતની ઉચ્ચ અદાલતો",subCourts:"ગૌણ અદાલતો",btnSearch:"શોધો",btnExamples:"ઉદાહરણો",resultsHdr:"પરિણામો",btnOpen:"ખોલો",btnOriginal:"મૂળ પૃષ્ઠ",btnSpeak:"બોલો",btnAsk:"પૂછો",whoYou:"તમે",whoAssistant:"AI સહાયક",ctaTitle:"દરેક નાગરિકને પોતાના અધિકારો જાણવાનો હક છે.",ctaSub:"આજે જ તમારી ભાષામાં ભારતીય કેસ કાયદો શોધવાનું શરૂ કરો — કોઈ કાયદાકીય કુશળતાની જરૂર નથી.",footerSub:`ભાષિણી પહેલ હેઠળ એક પ્રોટોટાઇપ — ભારત સરકાર.
દરેક ભારતીય નાગરિક માટે બહુભાષી કાયદાકીય ઍક્સેસ.`,footerBrowseLaws:"કાયદાઓ જુઓ",footerJudgments:"ચુકાદાઓ",footerMicropayment:"ઓફલાઇન પેમેન્ટ",footerApiDocs:"API ડૉક્સ",footerLogin:"લૉગિન"},kn:{hdrTitle:"ಭಾರತ ನ್ಯಾಯಾಂಗ ನ್ಯಾಯಾಲಯ ಕನೆಕ್ಟ್",hdrSub:"ASR / ಅನುವಾದ / TTS ಮೂಲಕ ಬಹುಭಾಷಾ ಕಾನೂನು ಪ್ರವೇಶ (ಮೂಲಮಾದರಿ)",quote1:"ಸತ್ಯಮೇವ ಜಯತೇ — ಸತ್ಯವೇ ಗೆಲ್ಲುತ್ತದೆ.",quote2:"ಪ್ರತಿ ಭಾಷೆಯಲ್ಲೂ ನ್ಯಾಯ ಲಭ್ಯವಾಗಬೇಕು.",quote3:"ಎಲ್ಲರಿಗೂ ನ್ಯಾಯ, ಯಾವುದೇ ತಾರತಮ್ಯವಿಲ್ಲದೆ.",quote4:"ಕಾನೂನು ಘನತೆ, ಸಮಾನತೆ ಮತ್ತು ಸಂವಿಧಾನಿಕ ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",quote5:"ಸಂವಿಧಾನ ಆಡಳಿತದ ಮಾರ್ಗದರ್ಶಿ ಬೆಳಕು.",navFeatures:"ವೈಶಿಷ್ಟ್ಯಗಳು",navSearch:"ಹುಡುಕು",navAssistant:"AI ಸಹಾಯಕ",navAbout:"ಕುರಿತು",navSignIn:"ಸೈನ್ ಇನ್",navExplore:"ಅನ್ವೇಷಿಸಿ",badgePoweredBy:"ಭಾಷಿಣಿ ಮೂಲಕ ಚಾಲಿತ · ಭಾರತ ಸರ್ಕಾರದ ಉಪಕ್ರಮ",heroCtaSearch:"ಕೇಸ್ ಕಾನೂನು ಹುಡುಕಿ",heroCtaAsk:"AI ಸಹಾಯಕನನ್ನು ಕೇಳಿ",whyLabel:"BJCC ಏಕೆ",whyTitle:"ನ್ಯಾಯ, ಪ್ರತಿ ಭಾರತೀಯ ಭಾಷೆಯಲ್ಲಿ.",searchLabel:"ಹುಡುಕಿ",courtLabel:"ನ್ಯಾಯಾಲಯ ಫಿಲ್ಟರ್",allCourts:"ಎಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳು",scIndia:"ಭಾರತದ ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯ",hcIndia:"ಭಾರತದ ಉಚ್ಚ ನ್ಯಾಯಾಲಯಗಳು",subCourts:"ಅಧೀನ ನ್ಯಾಯಾಲಯಗಳು",btnSearch:"ಹುಡುಕಿ",btnExamples:"ಉದಾಹರಣೆಗಳು",resultsHdr:"ಫಲಿತಾಂಶಗಳು",btnOpen:"ತೆರೆ",btnOriginal:"ಮೂಲ ಪುಟ",btnSpeak:"ಮಾತನಾಡಿ",btnAsk:"ಕೇಳಿ",whoYou:"ನೀವು",whoAssistant:"AI ಸಹಾಯಕ",ctaTitle:"ಪ್ರತಿ ನಾಗರಿಕನಿಗೂ ತಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯುವ ಅರ್ಹತೆ ಇದೆ.",ctaSub:"ಇಂದೇ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಭಾರತೀಯ ಕೇಸ್ ಕಾನೂನನ್ನು ಅನ್ವೇಷಿಸಲು ಪ್ರಾರಂಭಿಸಿ.",footerSub:`ಭಾಷಿಣಿ ಉಪಕ್ರಮದ ಅಡಿಯಲ್ಲಿ ಒಂದು ಮೂಲಮಾದರಿ — ಭಾರತ ಸರ್ಕಾರ.
ಪ್ರತಿ ಭಾರತೀಯ ನಾಗರಿಕನಿಗೆ ಬಹುಭಾಷಾ ಕಾನೂನು ಪ್ರವೇಶ.`,footerBrowseLaws:"ಕಾನೂನುಗಳು ನೋಡಿ",footerJudgments:"ತೀರ್ಪುಗಳು",footerMicropayment:"ಆಫ್‌ಲೈನ್ ಪೇಮೆಂಟ್",footerApiDocs:"API ಡಾಕ್ಸ್",footerLogin:"ಲಾಗಿನ್"},ml:{hdrTitle:"ഭാരത ജുഡീഷ്യൽ കോർട്ട് കണക്ട്",hdrSub:"ASR / വിവർത്തനം / TTS വഴി ബഹുഭാഷാ നിയമ പ്രാപ്യത (പ്രോട്ടോടൈപ്പ്)",quote1:"സത്യമേവ ജയതേ — സത്യം മാത്രമാണ് വിജയിക്കുന്നത്.",quote2:"എല്ലാ ഭാഷയിലും നീതി ലഭ്യമായിരിക്കണം.",quote3:"എല്ലാവർക്കും നീതി, വിവേചനമില്ലാതെ.",quote4:"നിയമം അന്തസ്സ്, സമത്വം, ഭരണഘടനാ അവകാശങ്ങൾ സംരക്ഷിക്കുന്നു.",quote5:"ഭരണഘടന ഭരണത്തിന്റെ മാർഗദീപമാണ്.",navFeatures:"സവിശേഷതകൾ",navSearch:"തിരയുക",navAssistant:"AI സഹായി",navAbout:"കുറിച്ച്",navSignIn:"സൈൻ ഇൻ",navExplore:"പര്യവേക്ഷണം",badgePoweredBy:"ഭാഷിണി മുഖേന · ഭാരത സർക്കാർ സംരംഭം",heroCtaSearch:"കേസ് നിയമം തിരയുക",heroCtaAsk:"AI സഹായിയോട് ചോദിക്കുക",whyLabel:"BJCC എന്തുകൊണ്ട്",whyTitle:"നീതി, ഓരോ ഭാരതീയ ഭാഷയിലും.",searchLabel:"തിരയുക",courtLabel:"കോടതി ഫിൽട്ടർ",allCourts:"എല്ലാ കോടതികൾ",scIndia:"ഇന്ത്യയുടെ സുപ്രീം കോടതി",hcIndia:"ഇന്ത്യയിലെ ഹൈക്കോടതികൾ",subCourts:"കീഴ്‌ക്കോടതികൾ",btnSearch:"തിരയുക",btnExamples:"ഉദാഹരണങ്ങൾ",resultsHdr:"ഫലങ്ങൾ",btnOpen:"തുറക്കുക",btnOriginal:"യഥാർത്ഥ പേജ്",btnSpeak:"സംസാരിക്കുക",btnAsk:"ചോദിക്കുക",whoYou:"നിങ്ങൾ",whoAssistant:"AI സഹായി",ctaTitle:"ഓരോ പൗരനും തങ്ങളുടെ അവകാശങ്ങൾ അറിയാൻ അർഹരാണ്.",ctaSub:"ഇന്ന് തന്നെ നിങ്ങളുടെ ഭാഷയിൽ ഇന്ത്യൻ കേസ് നിയമം പര്യവേക്ഷണം ചെയ്യാൻ തുടങ്ങുക.",footerSub:`ഭാഷിണി സംരംഭത്തിന് കീഴിലുള്ള ഒരു പ്രോട്ടോടൈപ്പ് — ഭാരത സർക്കാർ.
ഓരോ ഇന്ത്യൻ പൗരനും ബഹുഭാഷാ നിയമ പ്രാപ്യത.`,footerBrowseLaws:"നിയമങ്ങൾ കാണുക",footerJudgments:"വിധിന്യായങ്ങൾ",footerMicropayment:"ഓഫ്‌ലൈൻ പേയ്‌മെന്റ്",footerApiDocs:"API ഡോക്സ്",footerLogin:"ലോഗിൻ"},pa:{hdrTitle:"ਭਾਰਤ ਨਿਆਂਇਕ ਕੋਰਟ ਕਨੈਕਟ",hdrSub:"ASR / ਅਨੁਵਾਦ / TTS ਰਾਹੀਂ ਬਹੁ-ਭਾਸ਼ਾਈ ਕਾਨੂੰਨੀ ਪਹੁੰਚ (ਪ੍ਰੋਟੋਟਾਈਪ)",quote1:"ਸਤਿਮੇਵ ਜਯਤੇ — ਸੱਚ ਦੀ ਹੀ ਜਿੱਤ ਹੁੰਦੀ ਹੈ।",quote2:"ਹਰੇਕ ਭਾਸ਼ਾ ਵਿੱਚ ਨਿਆਂ ਉਪਲਬਧ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",quote3:"ਸਭ ਲਈ ਨਿਆਂ, ਭੇਦਭਾਵ ਤੋਂ ਬਿਨਾਂ।",quote4:"ਕਾਨੂੰਨ ਸਨਮਾਨ, ਬਰਾਬਰੀ ਅਤੇ ਸੰਵਿਧਾਨਕ ਅਧਿਕਾਰਾਂ ਦੀ ਰੱਖਿਆ ਕਰਦਾ ਹੈ।",quote5:"ਸੰਵਿਧਾਨ ਸ਼ਾਸਨ ਦਾ ਮਾਰਗਦਰਸ਼ਕ ਰੋਸ਼ਨੀ ਹੈ।",navFeatures:"ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ",navSearch:"ਖੋਜੋ",navAssistant:"AI ਸਹਾਇਕ",navAbout:"ਬਾਰੇ",navSignIn:"ਸਾਈਨ ਇਨ",navExplore:"ਖੋਜੋ",badgePoweredBy:"ਭਾਸ਼ਿਣੀ ਦੁਆਰਾ ਸੰਚਾਲਿਤ · ਭਾਰਤ ਸਰਕਾਰ ਪਹਿਲਕਦਮੀ",heroCtaSearch:"ਕੇਸ ਕਾਨੂੰਨ ਖੋਜੋ",heroCtaAsk:"AI ਸਹਾਇਕ ਨੂੰ ਪੁੱਛੋ",whyLabel:"BJCC ਕਿਉਂ",whyTitle:"ਨਿਆਂ, ਹਰੇਕ ਭਾਰਤੀ ਭਾਸ਼ਾ ਵਿੱਚ।",searchLabel:"ਖੋਜੋ",courtLabel:"ਅਦਾਲਤ ਫ਼ਿਲਟਰ",allCourts:"ਸਾਰੀਆਂ ਅਦਾਲਤਾਂ",scIndia:"ਭਾਰਤ ਦੀ ਸੁਪਰੀਮ ਕੋਰਟ",hcIndia:"ਭਾਰਤ ਦੀਆਂ ਹਾਈ ਕੋਰਟਾਂ",subCourts:"ਅਧੀਨ ਅਦਾਲਤਾਂ",btnSearch:"ਖੋਜੋ",btnExamples:"ਉਦਾਹਰਣ",resultsHdr:"ਨਤੀਜੇ",btnOpen:"ਖੋਲ੍ਹੋ",btnOriginal:"ਮੂਲ ਪੰਨਾ",btnSpeak:"ਬੋਲੋ",btnAsk:"ਪੁੱਛੋ",whoYou:"ਤੁਸੀਂ",whoAssistant:"AI ਸਹਾਇਕ",ctaTitle:"ਹਰੇਕ ਨਾਗਰਿਕ ਨੂੰ ਆਪਣੇ ਅਧਿਕਾਰ ਜਾਣਨ ਦਾ ਹੱਕ ਹੈ।",ctaSub:"ਅੱਜ ਹੀ ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਭਾਰਤੀ ਕੇਸ ਕਾਨੂੰਨ ਲੱਭਣਾ ਸ਼ੁਰੂ ਕਰੋ।",footerSub:`ਭਾਸ਼ਿਣੀ ਪਹਿਲਕਦਮੀ ਤਹਿਤ ਇੱਕ ਪ੍ਰੋਟੋਟਾਈਪ — ਭਾਰਤ ਸਰਕਾਰ।
ਹਰੇਕ ਭਾਰਤੀ ਨਾਗਰਿਕ ਲਈ ਬਹੁ-ਭਾਸ਼ਾਈ ਕਾਨੂੰਨੀ ਪਹੁੰਚ।`,footerBrowseLaws:"ਕਾਨੂੰਨ ਵੇਖੋ",footerJudgments:"ਫ਼ੈਸਲੇ",footerMicropayment:"ਆਫ਼ਲਾਈਨ ਭੁਗਤਾਨ",footerApiDocs:"API ਡਾਕਸ",footerLogin:"ਲੌਗਇਨ"},or:{hdrTitle:"ଭାରତ ନ୍ୟାୟିକ କୋର୍ଟ କନେକ୍ଟ",hdrSub:"ASR / ଅନୁବାଦ / TTS ମାଧ୍ୟମରେ ବହୁଭାଷୀ ଆଇନ ଆକ୍ସେସ (ପ୍ରୋଟୋଟାଇପ)",quote1:"ସତ୍ୟମେବ ଜୟତେ — ସତ୍ୟ ହିଁ ବିଜୟୀ ହୁଏ।",quote2:"ପ୍ରତ୍ୟେକ ଭାଷାରେ ନ୍ୟାୟ ସୁଲଭ ହେବା ଉଚିତ।",quote3:"ସମସ୍ତଙ୍କ ପାଇଁ ନ୍ୟାୟ, ବିନା ଭେଦଭାବରେ।",quote4:"ଆଇନ ମର୍ଯ୍ୟାଦା, ସମାନତା ଏବଂ ସାମ୍ବିଧାନିକ ଅଧିକାରର ସୁରକ୍ଷା କରେ।",navFeatures:"ବୈଶିଷ୍ଟ୍ୟ",navSearch:"ଖୋଜ",navAssistant:"AI ସହାୟକ",navAbout:"ବିଷୟରେ",navSignIn:"ସାଇନ ଇନ",navExplore:"ଅନ୍ୱେଷଣ",heroCtaSearch:"କେସ ଆଇନ ଖୋଜନ୍ତୁ",heroCtaAsk:"AI ସହାୟକଙ୍କୁ ପଚାରନ୍ତୁ",searchLabel:"ଖୋଜନ୍ତୁ",courtLabel:"କୋର୍ଟ ଫିଲ୍ଟର",allCourts:"ସମସ୍ତ କୋର୍ଟ",btnSearch:"ଖୋଜନ୍ତୁ",btnExamples:"ଉଦାହରଣ",resultsHdr:"ଫଳାଫଳ",btnOpen:"ଖୋଲନ୍ତୁ",btnSpeak:"କୁହନ୍ତୁ",btnAsk:"ପଚାରନ୍ତୁ",whoYou:"ଆପଣ",whoAssistant:"AI ସହାୟକ",ctaTitle:"ପ୍ରତ୍ୟେକ ନାଗରିକ ନିଜ ଅଧିକାର ଜାଣିବା ଉଚିତ।",footerBrowseLaws:"ଆଇନ ଦେଖନ୍ତୁ",footerJudgments:"ରାୟ",footerLogin:"ଲଗଇନ"},as:{hdrTitle:"ভাৰত ন্যায়িক আদালত কানেক্ট",hdrSub:"ASR / অনুবাদ / TTS যোগেদি বহুভাষিক আইনী প্ৰৱেশ (প্ৰটোটাইপ)",quote1:"সত্যমেৱ জয়তে — সত্যৰহে জয় হয়।",quote2:"প্ৰতিটো ভাষাত ন্যায় সুলভ হ'ব লাগে।",navFeatures:"বৈশিষ্ট্য",navSearch:"অনুসন্ধান",navAssistant:"AI সহায়ক",navAbout:"বিষয়ে",navSignIn:"ছাইন ইন",navExplore:"অন্বেষণ",heroCtaSearch:"মোকদ্দমা আইন অনুসন্ধান",heroCtaAsk:"AI সহায়কক সোধক",searchLabel:"অনুসন্ধান",btnSearch:"অনুসন্ধান",resultsHdr:"ফলাফল",btnOpen:"খোলক",btnSpeak:"কওক",btnAsk:"সোধক",whoYou:"আপুনি",whoAssistant:"AI সহায়ক",ctaTitle:"প্ৰতিজন নাগৰিকে নিজৰ অধিকাৰ জনা উচিত।",footerBrowseLaws:"আইন চাওক",footerJudgments:"ৰায়",footerLogin:"লগইন"},mai:{hdrTitle:"भारत न्यायिक कोर्ट कनेक्ट",hdrSub:"ASR / अनुवाद / TTS सँ बहुभाषी कानूनी पहुँच (प्रोटोटाइप)",quote1:"सत्यमेव जयते — सत्य के विजय होइत अछि।",navFeatures:"विशेषताएँ",navSearch:"खोजू",navAssistant:"AI सहायक",navAbout:"बारे मे",navSignIn:"साइन इन",navExplore:"खोज",heroCtaSearch:"केस कानून खोजू",heroCtaAsk:"AI सहायक सँ पुछू",searchLabel:"खोजू",btnSearch:"खोजू",resultsHdr:"परिणाम",btnOpen:"खोलू",btnSpeak:"बोलू",btnAsk:"पुछू",whoYou:"अहाँ",whoAssistant:"AI सहायक",ctaTitle:"हरेक नागरिक केँ अपन अधिकार जनबाक हक अछि।",footerBrowseLaws:"कानून देखू",footerJudgments:"निर्णय",footerLogin:"लॉगिन"},sa:{hdrTitle:"भारत न्यायिक न्यायालय सम्पर्कम्",hdrSub:"ASR / अनुवाद / TTS द्वारा बहुभाषिक विधि प्रवेशः (प्रारूपम्)",quote1:"सत्यमेव जयते — सत्यं एव विजयते।",navFeatures:"विशेषताः",navSearch:"अन्वेषणम्",navAssistant:"AI सहायकः",navAbout:"विषये",navSignIn:"प्रवेशः",navExplore:"अन्वेषणम्",heroCtaSearch:"प्रकरण विधि अन्वेषणम्",heroCtaAsk:"AI सहायकं पृच्छतु",searchLabel:"अन्वेषयतु",btnSearch:"अन्वेषयतु",resultsHdr:"परिणामाः",btnOpen:"उद्घाटयतु",btnSpeak:"वदतु",btnAsk:"पृच्छतु",whoYou:"भवान्",whoAssistant:"AI सहायकः",ctaTitle:"प्रत्येकं नागरिकं स्व-अधिकारान् ज्ञातुम् अर्हति।",footerBrowseLaws:"विधयः पश्यतु",footerJudgments:"निर्णयाः",footerLogin:"प्रवेशः"},sd:{hdrTitle:"ڀارت عدالتي ڪورٽ ڪنيڪٽ",hdrSub:"ASR / ترجمو / TTS ذريعي ڪيترن ٻولين ۾ قانوني رسائي (پروٽو ٽائيپ)",navFeatures:"خاصيتون",navSearch:"ڳوليو",navAssistant:"AI مددگار",navAbout:"بابت",navSignIn:"سائن ان",navExplore:"ڳوليو",heroCtaSearch:"ڪيس قانون ڳوليو",heroCtaAsk:"AI مددگار کان پڇو",searchLabel:"ڳوليو",btnSearch:"ڳوليو",resultsHdr:"نتيجا",btnOpen:"کوليو",btnSpeak:"ڳالھايو",btnAsk:"پڇو",whoYou:"تون",whoAssistant:"AI مددگار",ctaTitle:"هر شهري کي پنهنجا حق ڄاڻڻ گھرجن.",footerBrowseLaws:"قانون ڏسو",footerJudgments:"فيصلا",footerLogin:"لاگ ان"},ne:{hdrTitle:"भारत न्यायिक कोर्ट कनेक्ट",hdrSub:"ASR / अनुवाद / TTS द्वारा बहुभाषी कानूनी पहुँच (प्रोटोटाइप)",quote1:"सत्यमेव जयते — सत्यको नै विजय हुन्छ।",navFeatures:"विशेषताहरू",navSearch:"खोज्नुहोस्",navAssistant:"AI सहायक",navAbout:"बारेमा",navSignIn:"साइन इन",navExplore:"अन्वेषण",heroCtaSearch:"मुद्दा कानून खोज्नुहोस्",heroCtaAsk:"AI सहायकलाई सोध्नुहोस्",searchLabel:"खोज्नुहोस्",btnSearch:"खोज्नुहोस्",resultsHdr:"नतिजाहरू",btnOpen:"खोल्नुहोस्",btnSpeak:"बोल्नुहोस्",btnAsk:"सोध्नुहोस्",whoYou:"तपाईं",whoAssistant:"AI सहायक",ctaTitle:"हरेक नागरिकले आफ्ना अधिकार जान्नु पर्छ।",footerBrowseLaws:"कानून हेर्नुहोस्",footerJudgments:"फैसलाहरू",footerLogin:"लगइन"},doi:{hdrTitle:"भारत न्यायिक कोर्ट कनेक्ट",hdrSub:"ASR / अनुवाद / TTS दे समर्थन कन्नै बहुभाषी कानूनी पहुंच",quote1:"सत्यमेव जयते — सत्य दी ही जित होंदी ऐ।",quote2:"हर भाषा विच न्याय सुलभ होना चाहीदा ऐ।",quote3:"सबसेतैं न्याय, बिना भेदभाव दे।",quote4:"कानून गरिमा, समता ते संवैधानिक अधिकारें दी रक्षा करदा ऐ।",quote5:"संविधान शासन दा मार्गदर्शक रोशनी ऐ।",navFeatures:"विशेषताएं",navSearch:"खोज्जो",navAssistant:"AI सहायक",navAbout:"बारे इच",navSignIn:"साइन इन करो",navExplore:"खोज्जो",badgePoweredBy:"भाषिणी कन्नै संचालित · भारत सरकार पहल",heroCtaSearch:"केस कानून खोज्जो",heroCtaAsk:"AI सहायक कोला पुच्छो",whyLabel:"BJCC क्यों",whyTitle:"น्याय, हर भारतीय भाषा इच।",whySub:"ASR, AI अनुवाद ते वॉइस सिंथेसिस दे ज़रिए नागरिकें ते भारतीय न्यायिक प्रणाली दे बिच दी खाई पटने आला बहुभाषी कानूनी मंच।",featureTitle1:"बहुभाषी न्याय",featureTitle2:"न्यायिक खोज",featureTitle3:"AI कानूनी सहायक",featureTitle4:"वॉइस-फर्स्ट UX",searchLabel:"खोज्जो",courtLabel:"अदालती फिल्टर",allCourts:"सभै अदालतें",scIndia:"भारत दी उच्चतम न्यायालय",hcIndia:"भारत दे उच्च न्यायालय",subCourts:"अधीनस्थ अदालतें",btnSearch:"खोज्जो",btnExamples:"उदाहरण लोड करो",resultsHdr:"नतीजे",btnOpen:"खोलो",btnOriginal:"असल सफा",btnSpeak:"बोलो",btnAsk:"पुच्छो",whoYou:"तुस",whoAssistant:"AI सहायक",assistantSuggested1:"अनुच्छेद 21 क्या ऐ?",assistantSuggested2:"केशवानंद भारती मामला समझाओ",assistantSuggested3:"भारत इच गिरफ्तार होए लोकें दे अधिकार",ctaTitle:"हर नागरिक गी अपने अधिकार जानने दा हक ऐ।",ctaSub:"अज्ज ही अपनी भाषा इच भारतीय केस कानून खोजना शुरू करो।",footerSub:`भाषिणी पहल दे तहत इक प्रोटोटाइप — भारत सरकार।
हर भारतीय नागरिक लेई बहुभाषी कानूनी पहुंच।`,footerBrowseLaws:"कानून देखो",footerJudgments:"फैसले",footerLogin:"लॉगिन"},kok:{hdrTitle:"भारत न्यायिक कोर्ट कनेक्ट",hdrSub:"ASR / अनुवाद / TTS वरवीं बहुभाषीक कायदेशीर प्रवेश (प्रोटोटायप)",navFeatures:"वैशिष्ट्यां",navSearch:"सोदात",navAssistant:"AI सहाय्यक",navAbout:"विशीं",navSignIn:"साइन इन करात",navExplore:"शोधात",heroCtaSearch:"केस कायदो सोदात",heroCtaAsk:"AI सहाय्यकाक विचारात",searchLabel:"सोदात",btnSearch:"सोदात",resultsHdr:"निकाल",btnOpen:"उगडात",btnSpeak:"उलयात",btnAsk:"विचारात",whoYou:"तुमी",whoAssistant:"AI सहाय्यक",ctaTitle:"दर नागरिकाक आपले हक्क जाणून घेवपाचो अधिकार आसा.",footerBrowseLaws:"कायदे पळयात",footerJudgments:"निवाडे",footerLogin:"लॉगीन"},brx:{hdrTitle:"भारत जुदिसियाल कोर्ट कनेक्ट",navFeatures:"गोनांथि",navSearch:"नागिरनाय",navAssistant:"AI गोहोयाव",navAbout:"बायदि",navSignIn:"साइन इन",navExplore:"नागिर",heroCtaSearch:"केस कानून नागिर",heroCtaAsk:"AI गोहोयावखौ सं",searchLabel:"नागिर",btnSearch:"नागिर",resultsHdr:"फिथाइ",btnOpen:"खेव",btnSpeak:"राव",btnAsk:"सं",whoYou:"नों",whoAssistant:"AI गोهोयाव",ctaTitle:"गुबुन गुबुन नागरिकनि बिसोरनि हक्क मिथिनो लोब।",footerBrowseLaws:"कानून नाय",footerJudgments:"बिसार",footerLogin:"लग इन"},mni:{hdrTitle:"ভারত জুডিশিয়াল কোর্ট কানেক্ট",navFeatures:"ফীচরশিং",navSearch:"থীবা",navAssistant:"AI তেংবাংপাল",navAbout:"মরমদা",navSignIn:"সাইন ইন",navExplore:"হান্দোকউ",heroCtaSearch:"কেস আইন থীবা",heroCtaAsk:"AI তেংবাংপালদা হংউ",searchLabel:"থীবা",btnSearch:"থীবা",resultsHdr:"ফলশিং",btnOpen:"হাংদোকউ",btnSpeak:"ৱাউ",btnAsk:"হংউ",whoYou:"নহাক",whoAssistant:"AI তেংবাংপাল",ctaTitle:"মীওই খুদিংমকনা মখোয়গী হক্ শিংবু খংবা য়াই।",footerBrowseLaws:"আইন য়েংউ",footerJudgments:"ৱাফম",footerLogin:"লগ ইন"},ur:{hdrTitle:"بھارت عدالتی کورٹ کنیکٹ",hdrSub:"ASR / ترجمہ / TTS کے ذریعے کثیر لسانی قانونی رسائی (پروٹو ٹائپ)",quote1:"ستیہ میو جیتے — صرف سچ کی فتح ہوتی ہے۔",quote2:"ہر زبان میں انصاف دستیاب ہونا چاہیے۔",quote3:"سب کے لیے انصاف، بغیر امتیاز کے۔",quote4:"قانون وقار، مساوات اور آئینی حقوق کی حفاظت کرتا ہے۔",quote5:"آئین حکمرانی کی رہنما روشنی ہے۔",navFeatures:"خصوصیات",navSearch:"تلاش",navAssistant:"AI معاون",navAbout:"کے بارے میں",navSignIn:"سائن ان",navExplore:"دریافت",badgePoweredBy:"بھاشنی کے ذریعے · حکومت ہند کا اقدام",heroCtaSearch:"کیس قانون تلاش کریں",heroCtaAsk:"AI معاون سے پوچھیں",whyLabel:"BJCC کیوں",whyTitle:"انصاف، ہر ہندوستانی زبان میں۔",whySub:"ASR، AI ترجمہ اور آواز کی ترکیب کے ذریعے شہریوں اور ہندوستانی عدالتی نظام کے درمیان خلا کو پُر کرنے والا کثیر لسانی قانونی پلیٹ فارم۔",featureTitle1:"کثیر لسانی انصاف",featureTitle2:"عدالتی تلاش",featureTitle3:"AI قانونی معاون",featureTitle4:"آواز-پہلے UX",searchLabel:"تلاش",courtLabel:"عدالتی فلٹر",allCourts:"تمام عدالتیں",scIndia:"سپریم کورٹ آف انڈیا",hcIndia:"ہائی کورٹس آف انڈیا",subCourts:"ماتحت عدالتیں",btnSearch:"تلاش کریں",btnExamples:"مثالیں لوڈ کریں",resultsHdr:"نتائج",btnOpen:"کھولیں",btnOriginal:"اصل صفحہ",btnSpeak:"بولیں",btnAsk:"پوچھیں",whoYou:"آپ",whoAssistant:"AI معاون",assistantSuggested1:"آرٹیکل 21 کیا ہے؟",assistantSuggested2:"کیشوانند بھارتی کیس کی وضاحت کریں",assistantSuggested3:"ہندوستان میں گرفتار افراد کے حقوق",ctaTitle:"ہر شہری کو اپنے حقوق جاننے کا حق ہے۔",ctaSub:"آج ہی اپنی زبان میں ہندوستانی کیس قانون کی تلاش شروع کریں — کسی قانونی مہارت کی ضرورت نہیں۔",footerSub:`بھاشنی اقدام کے تحت ایک پروٹو ٹائپ — حکومت ہند۔
ہر ہندوستانی شہری کے لیے کثیر لسانی قانونی رسائی۔`,footerBrowseLaws:"قوانین دیکھیں",footerJudgments:"فیصلے",footerMicropayment:"آف لائن ادائیگی",footerApiDocs:"API دستاویزات",footerLogin:"لاگ ان"},ks:{hdrTitle:"بھارت عدالتی کورٹ کنیکٹ",hdrSub:"ASR / ترجمہ / TTS ذریعے کثیر لسانی قانونی رسائی (پروٹو ٹائپ)",quote1:"ستیمیو جیتے — سچ ہے جیت۔",quote2:"ہر زبانس منز انصاف دسترس ہون ضروری چھُ۔",navFeatures:"خصوصیات",navSearch:"تلاش",navAssistant:"AI معاون",navAbout:"بابت",navSignIn:"سائن ان",navExplore:"تلاش",heroCtaSearch:"کیس قانون تلاش کرو",heroCtaAsk:"AI معاون کن پوچھو",searchLabel:"تلاش",courtLabel:"عدالت فلٹر",allCourts:"سأری عدالتیں",scIndia:"سپریم کورٹ",hcIndia:"ہائی کورٹ",subCourts:"ماتحت عدالتیں",btnSearch:"تلاش کرو",btnExamples:"مثالیں",resultsHdr:"نتائج",btnOpen:"کھولو",btnOriginal:"اصل صفحہ",btnSpeak:"بولو",btnAsk:"پوچھو",whoYou:"تۄہ",whoAssistant:"AI معاون",ctaTitle:"ہر شہری کن پننہ حقوق پتہ ہونا ضروری چھُ۔",footerBrowseLaws:"قوانین وچھو",footerJudgments:"فیصلے",footerLogin:"لاگ ان"}},Bh={English:"en",हिंदी:"hi",বাংলা:"bn",తెలుగు:"te",मराठी:"mr",தமிழ்:"ta",ગુજરાતી:"gu",ಕನ್ನಡ:"kn",മലയാളം:"ml",ਪੰਜਾਬੀ:"pa",ଓଡ଼ିଆ:"or",অসমীয়া:"as",मैथिली:"mai",संस्कृत:"sa",سندھی:"sd",नेपाली:"ne",डोगरी:"doi",कोंकणी:"kok",बोडो:"brx",মৈতৈলোন্:"mni",اُردُو:"ur",کٲشُر:"ks"};function Md(e){const t=(e||"en").toLowerCase();return t==="en"?Uo.en:{...Uo.en,...Uo[t]||{}}}const Hd=p.createContext({theme:"dark",toggleTheme:()=>{}});function Dh({children:e}){const[t,n]=p.useState(()=>{try{return localStorage.getItem("bjcc_theme")||"dark"}catch{return"dark"}});p.useEffect(()=>{document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("bjcc_theme",t)}catch{}},[t]);const r=()=>n(a=>a==="dark"?"light":"dark");return s.jsx(Hd.Provider,{value:{theme:t,toggleTheme:r},children:e})}function rr(){return p.useContext(Hd)}const An=["Satyameva Jayate — Truth alone triumphs.","Justice must be accessible in every language.","Nyaya sabke liye, bina bhedbhaav ke.","Law protects dignity, equality, and constitutional rights.","Samvidhan is the guiding light of governance."],Oh=["English","हिंदी","বাংলা","తెలుగు","मराठी","தமிழ்","ગુજરાતી","ಕನ್ನಡ","മലയാളം","ਪੰਜਾਬੀ","ଓଡ଼ିଆ","অসমীয়া","मैथिली","संस्कृत","سندھی","नेपाली","डोगरी","कोंकणी","बोडो","মৈতৈলোন্","اُردُو","کٲشُر"],Fh={English:"en",हिंदी:"hi",বাংলা:"bn",తెలుగు:"te",मराठी:"mr",தமிழ்:"ta",ગુજરાતી:"gu",ಕನ್ನಡ:"kn",മലയാളം:"ml",ਪੰਜਾਬੀ:"pa",ଓଡ଼ିଆ:"or",অসমীয়া:"as",मैथिली:"mai",संस्कृत:"sa",سندھی:"sd",नेपाली:"ne",डोगरी:"doi",कोंकणी:"kok",बोडो:"brx",মৈতৈলোন্:"mni",اُردُو:"ur",کٲشُر:"ks"},Mh=[{icon:"⚖️",title:"Multilingual Justice",desc:"Access judgments in English, Hindi, Dogri, Kashmiri & Urdu — powered by Bhashini ASR + Translation.",delay:"0s",offset:"0px"},{icon:"🔍",title:"Judicial Search",desc:"Search 50,000+ cases from the Supreme Court, High Courts & Subordinate Courts instantly.",delay:"0.4s",offset:"-14px"},{icon:"🤖",title:"AI Legal Assistant",desc:"Real-time conversational AI that summarises case law and explains legal concepts in plain language.",delay:"0.8s",offset:"-6px"},{icon:"🎙️",title:"Voice-First UX",desc:"Dictate queries & hear verdicts read aloud — making justice accessible for citizens of all literacy levels.",delay:"1.2s",offset:"-20px"}],Hh=[{value:"50K+",label:"Judicial Documents"},{value:"5",label:"Indian Languages"},{value:"3",label:"Court Tiers"},{value:"∞",label:"Access to Justice"}],Uh=[{quote:"Bharat Judicial Court Connect transformed how our NGO advises rural communities on land disputes.",author:"Priya Sharma",role:"Legal Aid Volunteer, Rajasthan",delay:"0s"},{quote:"Finally, case law in Dogri. My clients in Jammu can understand their own rights.",author:"Adv. Vikram Singh",role:"District Court Advocate, Udhampur",delay:"0.6s"},{quote:"The Bhashini voice flow is revolutionary — we used it in our legal literacy camps across 12 villages.",author:"Meena Rathore",role:"Community Paralegal, MP",delay:"1.2s"}],mu={en:{hdrTitle:"Bharat Judicial Court Connect",hdrSub:"Multilingual legal access via ASR / Translation / TTS (prototype)",backBtn:"Back to Dashboard",searchLabel:"Search",courtLabel:"Court filter",langLabel:"Language",btnSearch:"Search",btnExamples:"Load examples",resultsHdr:"Results",btnOpen:"Open",btnOriginal:"Original page",btnSpeak:"Speak",assistantHdr:"Real-time Judicial Assistant (Bhashini flow)",assistantSub:"Dictate (ASR), translate/simplify, and get contextual legal summaries.",askPlaceholder:"Ask: What are key points on Aadhaar privacy?",btnAsk:"Ask",btnDictate:"Dictate (voice→text)",archHdr:"System Architecture",allCourts:"All courts",scIndia:"Supreme Court of India",hcIndia:"High Courts of India",subCourts:"Subordinate Courts"},hi:{hdrTitle:"भारत न्यायिक कोर्ट कनेक्ट",hdrSub:"एएसआर / अनुवाद / टीटीएस के माध्यम से बहुभाषी कानूनी पहुंच (प्रोटोटाइप)",backBtn:"डैशबोर्ड पर वापस जाएं",searchLabel:"खोजें",courtLabel:"अदालती फिल्टर",langLabel:"भाषा",btnSearch:"खोजें",btnExamples:"उदाहरण लोड करें",resultsHdr:"परिणाम",btnOpen:"खोलें",btnOriginal:"मूल पृष्ठ",btnSpeak:"बोलें",assistantHdr:"रीयल-टाइम न्यायिक सहायक (भाषिणी प्रवाह)",assistantSub:"डिक्टेट (एएसआर), अनुवाद/सरल बनाएं, और कानूनी विवरणी प्राप्त करें।",askPlaceholder:"पूछें: आधार गोपनीयता पर मुख्य बिंदु क्या हैं?",btnAsk:"पूछें",btnDictate:"डिक्टेट (आवाज→टेक्स्ट)",archHdr:"सिस्टम आर्किटेक्चर",allCourts:"सभी अदालतें",scIndia:"भारत का सर्वोच्च न्यायालय",hcIndia:"भारत के उच्च न्यायालय",subCourts:"अधीनस्थ न्यायालय"},doi:{hdrTitle:"भारत न्यायिक कोर्ट कनेक्ट",hdrSub:"एएसआर / अनुवाद / टीटीएस दे समर्थन कन्नै बहुभाषी कानूनी पहुंच",backBtn:"डैशबोर्ड पर वापस जाओ",searchLabel:"खोज्जो",courtLabel:"अदालती फिल्टर",langLabel:"भाषा",btnSearch:"खोज्जो",btnExamples:"उदाहरण लोड करो",resultsHdr:"नतीजे",btnOpen:"खोलो",btnOriginal:"असल सफा",btnSpeak:"बोलो",assistantHdr:"असली-समां न्यायिक सहायक (भाषिणी)",assistantSub:"डिक्टेट (एएसआर), अनुवाद करो ते कानूनी सारांश पाओ।",askPlaceholder:"पुच्छो: आधार गोपनीयता पर मुख्य गल्लां क्या न?",btnAsk:"पुच्छो",btnDictate:"डिक्टेट (आवाज→टेक्स्ट)",archHdr:"सिस्टम आर्किटेक्चर",allCourts:"सभै अदालतें",scIndia:"भारत दी उच्चतम न्यायालय",hcIndia:"भारत दे उच्च न्यायालय",subCourts:"तल्लियां अदालतें"},ks:{hdrTitle:"भारत न्यायिक अदालत कनेक्ट",hdrSub:"बहुभाषी कानूनी रसाई (ASR / तर्जुमा / TTS)",backBtn:"वापस डैशबोर्ड",searchLabel:"तलाश",courtLabel:"अदालत filter",langLabel:"ज़बान",btnSearch:"तलाश",btnExamples:"मिसालें",resultsHdr:"नतीजे",btnOpen:"खोलें",btnOriginal:"असल सफा",btnSpeak:"बोलें",assistantHdr:"रीयल-टाइम न्यायिक सहायक",assistantSub:"तर्जुमा ते कानूनी खुलासे हासिल करन।",askPlaceholder:"پوچھو: آدھار پرائیویسی کیا ہے؟",btnAsk:"پوچھیں",btnDictate:"آواز",archHdr:"سسٹم آرکیٹیکچر",allCourts:"سری أدالتیں",scIndia:"सुप्रीम कोर्ट",hcIndia:"हाई कोर्ट",subCourts:"अधिनस्थ अदालतें"},ur:{hdrTitle:"بھارت عدالتی کورٹ کنیکٹ",hdrSub:"کثیر لسانی قانونی رسائی (ASR / ترجمہ / TTS)",backBtn:"ڈیش بورڈ پر واپس جائیں",searchLabel:"تلاش",courtLabel:"عدالتی فلٹر",langLabel:"زبان",btnSearch:"تلاش کریں",btnExamples:"مثالیں لوڈ کریں",resultsHdr:"نتائج",btnOpen:"کھولیں",btnOriginal:"اصل صفحہ",btnSpeak:"بولیں",assistantHdr:"ریئل ٹائم عدالتی معاون",assistantSub:"قانونی خلاصے اور ترجمہ حاصل کریں۔",askPlaceholder:"پوچھیں: آدھار پرائیویسی پر اہم نکات کیا ہیں؟",btnAsk:"پوچھیں",btnDictate:"وائس",archHdr:"سسٹم آرکیٹیکچر",allCourts:"تمام عدالتیں",scIndia:"سپریم کورٹ آف انڈیا",hcIndia:"ہائی کورٹس آف انڈیا",subCourts:"ماتحت عدالتیں"}},$h={hdrTitle:"Bharat Judicial Court Connect",hdrSub:"Multilingual legal access via ASR / Translation / TTS (prototype)",quote1:"Satyameva Jayate — Truth alone triumphs.",quote2:"Justice must be accessible in every language.",quote3:"Nyaya sabke liye, bina bhedbhaav ke.",quote4:"Law protects dignity, equality, and constitutional rights.",quote5:"Samvidhan is the guiding light of governance.",navExplore:"Explore",navFeatures:"Features",navSearch:"Search",navAssistant:"AI Assistant",navAbout:"About",navSignIn:"Sign in",badgePoweredBy:"Enjoy with AI · Powered by Bhashini",heroCtaSearch:"Search Case Law",heroCtaAsk:"Ask AI Assistant",whyLabel:"Why BJCC",whyTitle:"Justice, in every Indian language.",whySub:"A full-stack multilingual legal platform bridging the gap between citizens and the Indian judicial system through ASR, AI translation, and voice synthesis.",featureTitle1:"Multilingual Justice",featureTitle2:"Judicial Search",featureTitle3:"AI Legal Assistant",featureTitle4:"Voice-First UX",featureDesc1:"Access judgments in English, Hindi, Dogri, Kashmiri & Urdu — powered by Bhashini ASR + Translation.",featureDesc2:"Search 50,000+ cases from the Supreme Court, High Courts & Subordinate Courts instantly.",featureDesc3:"Real-time conversational AI that summarises case law and explains legal concepts in plain language.",featureDesc4:"Dictate queries & hear verdicts read aloud — making justice accessible for citizens of all literacy levels.",stat1:"Judicial Documents",stat2:"Indian Languages",stat3:"Court Tiers",stat4:"Access to Justice",searchDbLabel:"Judicial Database",searchTitle:"Search case law.",searchLabel:"Search",courtLabel:"Court filter",allCourts:"All courts",scIndia:"Supreme Court of India",hcIndia:"High Courts of India",subCourts:"Subordinate Courts",btnSearch:"Search",btnExamples:"Load examples",resultsHdr:"Results",btnOpen:"Open",btnOriginal:"Original page",btnSpeak:"Speak",tabSearch:"Search",tabKanoon:"Bharat Judicial Court",kanoonTitle:"Bharat Judicial Court Connect explore",kanoonRefresh:"Refresh",kanoonEmpty:"No recent legal cases loaded. Try clicking Refresh Feed.",assistantFlowLabel:"Bhashini AI Flow",assistantHdr:"Real-time Judicial Assistant (Bhashini flow)",assistantSub:"Dictate (ASR), translate/simplify, and get contextual legal summaries.",assistantQuickEmpty:"Ask any legal question below…",askPlaceholder:"Ask: What are key points on Aadhaar privacy?",btnAsk:"Ask",whoYou:"You",whoAssistant:"AI Assistant",assistantSuggested1:"What is Article 21?",assistantSuggested2:"Explain Kesavananda Bharati case",assistantSuggested3:"Rights of arrested persons in India",impactLabel:"Impact Stories",impactTitle:"Voices from the field.",testimonialQuote1:"Bharat Judicial Court Connect transformed how our NGO advises rural communities on land disputes.",testimonialQuote2:"Finally, case law in Dogri. My clients in Jammu can understand their own rights.",testimonialQuote3:"The Bhashini voice flow is revolutionary — we used it in our legal literacy camps across 12 villages.",testimonialRole1:"Legal Aid Volunteer, Rajasthan",testimonialRole2:"District Court Advocate, Udhampur",testimonialRole3:"Community Paralegal, MP",ctaTitle:"Every citizen deserves to know their rights.",ctaSub:"Start exploring Indian case law in your language today — no legal expertise required.",ctaBrowseJudgments:"Browse Judgments",ctaBrowseLaws:"Browse Laws",ctaLogin:"Sign In",footerSub:`A prototype under the Bhashini initiative — Government of India.
Multilingual legal access for every Indian citizen.`,footerBrowseLaws:"Browse Laws",footerJudgments:"Judgments",footerMicropayment:"Offline Micropayment",footerApiDocs:"API Docs",footerLogin:"Login"};async function $o(e){const t=localStorage.getItem("isi_token")||"",n=await fetch(e,{headers:t?{Authorization:`Bearer ${t}`}:{}});return n.status===401?(localStorage.removeItem("isi_token"),window.location.href="/login?msg=Session+expired.+Please+login+again.",null):await n.json()}async function Wh(e,t){const n=localStorage.getItem("isi_token")||"",r=await fetch(e,{method:"POST",headers:{"Content-Type":"application/json",...n?{Authorization:`Bearer ${n}`}:{}},body:JSON.stringify(t)});return r.status===401?(localStorage.removeItem("isi_token"),window.location.href="/login?msg=Session+expired.+Please+login+again.",null):await r.json()}function hu(){const e=zt(),{theme:t,toggleTheme:n}=rr(),[r,a]=p.useState("Aadhaar privacy"),[o,i]=p.useState("Supreme Court of India"),[l,u]=p.useState("en"),[c,y]=p.useState([]),[d,g]=p.useState([]),[x,S]=p.useState(!0),[C,R]=p.useState("Run a search to see results."),[h,f]=p.useState(""),[m,w]=p.useState([]),[T,L]=p.useState("Account"),[z,B]=p.useState(0),[X,$]=p.useState(An[0]),[Q,te]=p.useState(""),[ce,ge]=p.useState({}),[Re,se]=p.useState({x:0,y:0}),[A,k]=p.useState("search"),[j,P]=p.useState({}),_=p.useRef(null),U=p.useRef(null),V=p.useRef(null),[O,N]=p.useState(!1),[M,E]=p.useState("English"),H=p.useRef(null),G=p.useRef(null),Z=p.useRef(null),[oe,Be]=p.useState(0);p.useEffect(()=>{const v=()=>{const b=H.current;if(!b)return;const F=b.getBoundingClientRect(),W=F.height,K=window.innerHeight,re=W-K,J=Math.max(1,re-K),q=-F.top;let we=0;q>=0&&q<=J?we=q/J:q>J&&(we=1);const mt=G.current;mt&&(mt.style.transform=`rotateY(${we*-270}deg)`);const Gs=Math.min(Math.round(we*3),3);Be(Ys=>Ys!==Gs?Gs:Ys)};return window.addEventListener("scroll",v,{passive:!0}),window.addEventListener("resize",v,{passive:!0}),v(),()=>{window.removeEventListener("scroll",v),window.removeEventListener("resize",v)}},[]),p.useEffect(()=>{const v=()=>{const b=["top","why-bjcc-intro","features-3d","about"];let F="top";for(const W of b){const K=document.getElementById(W);K&&K.getBoundingClientRect().top<=window.innerHeight/2&&(F=W)}k(F)};return window.addEventListener("scroll",v,{passive:!0}),v(),()=>window.removeEventListener("scroll",v)},[]);const ke=v=>{const b=H.current;if(!b)return;const F=b.getBoundingClientRect(),W=F.height,K=window.innerHeight,re=W-K,J=Math.max(1,re-K),q=window.scrollY+F.top+v/3*J;window.scrollTo({top:q,behavior:"smooth"})};p.useEffect(()=>{const v=Z.current;if(!v)return;const b=v.getContext("2d");if(!b)return;let F;const W=[],K=55,re=()=>{v.width=window.innerWidth,v.height=window.innerHeight};re(),window.addEventListener("resize",re);for(let q=0;q<K;q++){const we=6+Math.random()*28;W.push({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,size:we,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-.5)*.008,vx:(Math.random()-.5)*.25,vy:-.12-Math.random()*.2,alpha:.06+Math.random()*.22,isDot:Math.random()<.35})}const J=()=>{b.clearRect(0,0,v.width,v.height),W.forEach(q=>{if(q.x+=q.vx,q.y+=q.vy,q.rot+=q.rotSpeed,q.y+q.size<0&&(q.y=v.height+q.size,q.x=Math.random()*v.width),q.x<-q.size*2&&(q.x=v.width+q.size),q.x>v.width+q.size*2&&(q.x=-q.size),b.save(),b.translate(q.x,q.y),b.rotate(q.rot),b.globalAlpha=q.alpha,b.strokeStyle="#ffffff",b.lineWidth=.8,q.isDot)b.fillStyle="rgba(255,255,255,0.5)",b.beginPath(),b.arc(0,0,q.size*.18,0,Math.PI*2),b.fill();else{const we=q.size;b.beginPath(),b.moveTo(0,-we*.6),b.lineTo(we*.52,we*.4),b.lineTo(-we*.52,we*.4),b.closePath(),b.stroke()}b.restore()}),F=requestAnimationFrame(J)};return J(),()=>{cancelAnimationFrame(F),window.removeEventListener("resize",re)}},[]);const Lt=p.useMemo(()=>[{id:"voice",img:"https://static.vecteezy.com/system/resources/previews/034/881/006/large_2x/ai-generated-ai-robot-judge-decides-cases-modern-judicial-system-judge-with-automation-from-android-free-photo.jpg",title:"Voice-First Legal UX",desc:"Speak naturally in your native language for instant judicial dictation and search.",badge1Title:"ASR DICTATION",badge1Text:'🎙️ Active · "Article 21 privacy"',badge2Title:"NATIVE SPEECH",badge2Text:"⚡ Bhashini TTS · Enabled"},{id:"search",img:"/judicial-search.png",title:"Smart Judicial Search",desc:"Lightning-fast semantic search across supreme court and high court judgments.",badge1Title:"KANOON FEED",badge1Text:"⚡ Instant Cache · 0ms Latency",badge2Title:"SEMANTIC MATCH",badge2Text:"🔍 High Courts & SC"}],[]),[sn,Ze]=p.useState(0);p.useEffect(()=>{const v=setInterval(()=>{Ze(b=>(b+1)%Lt.length)},3e3);return()=>clearInterval(v)},[Lt.length]);const[Jd,qd]=p.useState(0);p.useEffect(()=>{const v=setInterval(()=>{qd(b=>(b+1)%3)},3e3);return()=>clearInterval(v)},[]);const[Vd,$s]=p.useState(0);p.useEffect(()=>{const v=setInterval(()=>{$s(b=>(b+1)%3)},2e3);return()=>clearInterval(v)},[]),p.useEffect(()=>{const v=document.querySelectorAll(".scroll-fade-in");if(!v.length)return;const b=new IntersectionObserver(F=>{F.forEach(W=>{W.isIntersecting&&(W.target.classList.add("visible"),b.unobserve(W.target))})},{threshold:.1,rootMargin:"0px 0px -60px 0px"});return v.forEach(F=>b.observe(F)),()=>b.disconnect()}),p.useEffect(()=>{const v=localStorage.getItem("isi_token")||"";(async()=>{var b,F;if(v)try{const W=await fetch("/api/innovation/auth/me",{headers:{Authorization:`Bearer ${v}`}});if(W.ok){const K=await W.json(),re=((b=K==null?void 0:K.user)==null?void 0:b.name)||((F=K==null?void 0:K.user)==null?void 0:F.email);re&&L(re)}else W.status===401&&localStorage.removeItem("isi_token")}catch{}R("Type your query and click Search.")})()},[]),p.useEffect(()=>{if(!O)return;const v=b=>{V.current&&!V.current.contains(b.target)&&N(!1)};return document.addEventListener("mousedown",v),()=>document.removeEventListener("mousedown",v)},[O]),p.useEffect(()=>{const v=_.current;v&&(v.scrollTop=v.scrollHeight)},[m]);const wt=p.useMemo(()=>[j.quote1||An[0],j.quote2||An[1],j.quote3||An[2],j.quote4||An[3],j.quote5||An[4]],[j]);p.useEffect(()=>{$(wt[z])},[z,wt]),p.useEffect(()=>{te("fade-out");const v=window.setTimeout(()=>{B(b=>(b+1)%wt.length),te("fade-in"),window.setTimeout(()=>te(""),650)},300);return()=>{clearTimeout(v)}},[sn,wt.length]);const Gd=p.useCallback(()=>{te("fade-out"),window.setTimeout(()=>{B(v=>(v-1+wt.length)%wt.length),te("fade-in"),window.setTimeout(()=>te(""),650)},300)},[wt.length]),Yd=p.useCallback(()=>{te("fade-out"),window.setTimeout(()=>{B(v=>(v+1)%wt.length),te("fade-in"),window.setTimeout(()=>te(""),650)},300)},[wt.length]);p.useEffect(()=>{(r||o)&&(c.length>0||x)&&po(r,o,l)},[l]),p.useCallback(v=>{var J;const b=(J=U.current)==null?void 0:J.getBoundingClientRect();if(!b)return;const F=b.left+b.width/2,W=b.top+b.height/2,K=(v.clientX-F)/(b.width/2),re=(v.clientY-W)/(b.height/2);se({x:re*-8,y:K*8})},[]),p.useCallback(()=>se({x:0,y:0}),[]);const Pt=p.useCallback((v,b)=>w(F=>[...F,{who:v,text:b}]),[]),Qd=[{q:"",cat:"Civil Dispute"},{q:"",cat:"Criminal Offence"},{q:"",cat:"PIL"},{q:"",cat:"Fundamental Rights"},{q:"",cat:"Right to Privacy"},{q:"",cat:"Taxation & GST"},{q:"",cat:"Insolvency & Bankruptcy"},{q:"",cat:"Arbitration & ADR"},{q:"",cat:"Matrimonial & Divorce"},{q:"",cat:"Succession & Wills"},{q:"",cat:"Service & Pension"},{q:"",cat:"Land Acquisition"},{q:"",cat:"Real Estate (RERA)"},{q:"",cat:"Cybercrime & IT Act"},{q:"",cat:"Case File / FIR"}],Kd=p.useCallback(async(v,b,F)=>{const W=`isi_search_cache_${v}|${b}|${F}`;if(localStorage.getItem(W))return;const K=`/api/innovation/judicial/search?q=${encodeURIComponent(v)}&court=${encodeURIComponent(b)}&lang=${encodeURIComponent(F)}&limit=4`;try{const re=await $o(K);re&&!re.detail&&(localStorage.setItem(W,JSON.stringify(re)),ge(J=>({...J,[W]:re})))}catch{}},[]),po=p.useCallback(async(v,b,F)=>{const W=`isi_search_cache_${v}|${b}|${F}`;if(ce[W]){const J=ce[W].results||[];y(J),S(J.length===0);return}const K=localStorage.getItem(W);if(K)try{const J=JSON.parse(K),q=J.results||[];y(q),S(q.length===0),ge(we=>({...we,[W]:J}));return}catch{}const re=`/api/innovation/judicial/search?q=${encodeURIComponent(v)}&court=${encodeURIComponent(b)}&lang=${encodeURIComponent(F)}&limit=4`;try{const J=await $o(re);if(J!=null&&J.detail){y([]),S(!0),R("Error: "+J.detail);return}const q=J.results||[];y(q),S(q.length===0),R("No results. Try different keywords (Act name / section / parties)."),ge(we=>({...we,[W]:J})),localStorage.setItem(W,JSON.stringify(J))}catch(J){y([]),S(!0),R("Request Failed: "+J.message),console.error(J)}},[ce]);p.useCallback(()=>po(r,o,l),[r,o,l,po]),p.useEffect(()=>{Qd.forEach(({q:v,cat:b},F)=>{setTimeout(()=>Kd(v,b,"en"),F*150)})},[]);const Ws=p.useCallback(async(v="en")=>{try{const b=await $o(`/api/innovation/judicial/search?q=${encodeURIComponent("recent judgments india")}&limit=8&lang=${v}`),F=((b==null?void 0:b.results)||[]).filter(J=>((J==null?void 0:J.official_source)||"").toLowerCase().includes("kanoon")||((J==null?void 0:J.publication_url)||"").includes("indiankanoon.org")),W=new Set,K=[],re=J=>(J||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().toLowerCase();for(const J of F){const q=`${re(J==null?void 0:J.title)}|${((J==null?void 0:J.date)||"0000").split("-")[0]}`;if(!W.has(q)&&(W.add(q),K.push(J),K.length>=6))break}g(K)}catch{g([])}},[]);p.useEffect(()=>{Ws(l)},[l,Ws]);const Js=p.useCallback(async v=>{const b=(v??h).trim();if(!b)return;f(""),Pt("user",b);const F=await Wh("/api/innovation/assistant/chat",{message:b,lang:l});F!=null&&Pt("bot",F.reply||JSON.stringify(F))},[h,l,Pt]);p.useCallback(async()=>{const v=localStorage.getItem("isi_token")||"";if(!v){e("/signup");return}Pt("bot","Listening… (allow microphone if prompted)");try{const b=await navigator.mediaDevices.getUserMedia({audio:!0}),F=new MediaRecorder(b),W=[];F.ondataavailable=mt=>W.push(mt.data),F.start(),await new Promise(mt=>setTimeout(mt,3500)),F.stop();const K=await new Promise(mt=>{F.onstop=()=>mt(new Blob(W,{type:"audio/webm"}))});b.getTracks().forEach(mt=>mt.stop());const re=new FormData;re.append("audio",K,"voice.webm");const we=((await(await fetch("/api/innovation/voice-to-text",{method:"POST",headers:v?{Authorization:`Bearer ${v}`}:{},body:re})).json()).text||"").trim();if(!we){Pt("bot","No transcript returned.");return}Pt("user",`[dictation] ${we}`),await Js(we)}catch(b){Pt("bot","Error capturing voice: "+b.message)}},[e,l,Pt,Js]);const qs=p.useCallback(v=>{if(!localStorage.getItem("isi_token"))return;v.preventDefault();let F={};try{F=JSON.parse(localStorage.getItem("isi_user")||"{}")}catch{F={}}const W=((F==null?void 0:F.name)||(F==null?void 0:F.email)||"Account").toString();window.confirm(`Logged in as: ${W}

Press OK to logout.`)&&(localStorage.removeItem("isi_token"),localStorage.removeItem("isi_user"),e("/signup"))},[e]);p.useCallback(v=>{if(v!=null&&v.id){try{sessionStorage.setItem(`isi_case_cache_${v.id}`,JSON.stringify(v))}catch{}e(`/case?id=${encodeURIComponent(v.id)}`)}},[e]),p.useCallback(v=>{v&&window.open(v,"_blank","noopener,noreferrer")},[]);const mo=mu[l]||mu.en,fe=p.useCallback((v,b)=>{const F=j==null?void 0:j[v];return typeof F=="string"&&F.length?F:b??$h[v]??v},[j]),Xd=p.useMemo(()=>{const v={en:"Access judgments across 22 languages, powered by Bhashini ASR & Translation.",hi:"22 भाषाओं में निर्णय प्राप्त करें — भाषिणी ASR + अनुवाद द्वारा संचालित।",bn:"ইংরেজি, হিন্দি, ডোগরি, কাশ্মীরি, উর্দু, মারাঠি, বাংলা এবং পাঞ্জাবি সহ ২২টি ভাষায় রায় পান — ভাষिणी ASR + অনুবাদ দ্বারা চালিত।",te:"22 భాషలలో తీర్పులను పొందండి — భాషిణి ASR + అనువాదం ద్వారా.",mr:"२२ भाषांमध्ये निर्णय मिळवा — भाषिणी ASR + भाषांतर द्वारे.",ta:"22 மொழிகளில் தீர்ப்புகளைப் பெறுங்கள் — பாஷினி ASR + மொழிபெயர்ப்பு மூலம்.",gu:"22 ભાષાઓમાં ચુકાદાઓ મેળવો — ભાષિણી ASR + અનુવાદ દ્વારા.",kn:"22 ಭಾಷೆಗಳಲ್ಲಿ ತೀರ್ಪುಗಳನ್ನು ಪಡೆಯಿರಿ — ಭಾಷಿಣಿ ASR + ಅನುವಾದದ ಮೂಲಕ.",ml:"22 ഭാഷകളിൽ വിധികൾ നേടുക — ഭാഷിണി ASR + വിവർത്തനം വഴി.",pa:"ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ, ਡੋਗਰੀ, ਕਸ਼ਮੀਰੀ, ਉਰਦੂ, ਮਰਾਠੀ, ਬੰਗਾਲੀ ਅਤੇ ਪੰਜਾਬੀ ਸਮੇਤ 22 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਫੈਸਲੇ ਪ੍ਰਾਪਤ ਕਰੋ — ਭਾਸ਼ਿਣੀ ASR + ਅਨੁਵਾਦ ਦੁਆਰਾ।",or:"22 ଟି ଭାଷାରେ ରାୟ ପାଆନ୍ତୁ — ଭାଷིଣୀ ASR + ଅନୁବାଦ ଦ୍ୱାରା।",as:"ইংৰাজী, হিন্দী, ডোগ্ৰী, কাশ্মীৰী, উৰ্দু, মাৰাঠী, বঙালী আৰু পাঞ্জাবীসহ ২২টা ভাষাত ৰায় লাভ কৰক — ভাষিণী ASR + অনুবাদৰ দ্বাৰা।",ur:"22 زبانوں میں فیصلے حاصل کریں — بھاشینی ASR + ترجمہ کے ذریعے۔",ks:"22 زبانوں میں فیصلے حاصل کریں — بھاشینی ASR + ترجمہ کے ذریعے۔"};return[{id:"h1",text:fe("hdrTitle",mo.hdrTitle),sizeClass:"headline-large"},{id:"h2",text:fe("featureDesc3","Real-time conversational AI that summarises case law and explains legal concepts in plain language."),sizeClass:"headline-medium"},{id:"h3",text:v[l]||v.en,sizeClass:"headline-medium"}]},[mo.hdrTitle,fe,l]),Vs=p.useMemo(()=>Mh.map((v,b)=>({...v,title:fe(`featureTitle${b+1}`,v.title),desc:fe(`featureDesc${b+1}`,v.desc)})),[fe]);p.useMemo(()=>Hh.map((v,b)=>({...v,label:fe(`stat${b+1}`,v.label)})),[fe]);const Zd=p.useMemo(()=>Uh.map((v,b)=>({...v,quote:fe(`testimonialQuote${b+1}`,v.quote),role:fe(`testimonialRole${b+1}`,v.role)})),[fe]),ef=p.useCallback(v=>{E(v),u(Fh[v]??"en"),N(!1)},[]);return p.useEffect(()=>{const v=(l||"en").toLowerCase();if(v==="en"){P({});return}const b=Md(v);P(b)},[l]),s.jsxs(s.Fragment,{children:[s.jsx("style",{dangerouslySetInnerHTML:{__html:`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: #0f172a;
      color: #f8fafc;
      font-family: 'Space Grotesk', system-ui, sans-serif;
      font-weight: 400;
      min-height: 100vh;
      overflow-x: hidden;
    }

    .bjcc-shell {
      position: relative;
      z-index: 1;
      min-height: 100vh;
    }

    /* ═══════════════ SPLIT HERO & HEADER ═══════════════ */
    .split-hero-container {
      display: flex;
      min-height: 100vh;
      width: 100%;
      position: sticky;
      top: 0;
      z-index: 1;
      overflow: hidden;
    }

    .split-hero-container::after {
      content: "";
      position: absolute;
      top: 110px;
      left: 38%;
      width: 32px;
      height: 32px;
      background: radial-gradient(circle at 100% 100%, transparent 32px, #ffffff 32px);
      z-index: 30;
      pointer-events: none;
    }

    /* LEFT PANEL */
    .split-left {
      flex: 0 0 38%;
      background-color: #ffffff;
      color: #0f172a;
      padding: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      z-index: 2;
      transition: background-color 0.3s ease, color 0.3s ease;
    }

    .split-left::after {
      content: "";
      position: absolute;
      top: 110px;
      right: 0;
      width: 10px;
      height: calc(100% - 110px);
      box-shadow: 25px 0 60px rgba(0,0,0,0.35);
      pointer-events: none;
      z-index: 10;
    }

    .split-left-content {
      padding: 11rem 3rem 4rem 4rem;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    /* RIGHT PANEL */
    .split-right {
      flex: 0 0 62%;
      background: linear-gradient(135deg, #000c24 0%, #0a1931 50%, #15305b 100%);
      color: #ffffff;
      padding: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      z-index: 1;
      overflow: hidden;
      box-shadow: -10px 0 30px rgba(0,0,0,0.15);
    }

    /* HEADER LEFT */
    .header-left {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: absolute;
      top: 0;
      left: 0;
      width: calc(38% + 220px);
      height: 110px;
      padding: 0 3rem 0 4rem;
      background-color: #ffffff;
      z-index: 35;
      box-shadow: none;
      transition: background-color 0.3s ease;
      border-bottom-right-radius: 32px;
    }

    .header-left::after {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      width: 220px;
      height: 100%;
      box-shadow: 25px 15px 50px rgba(0,0,0,0.25);
      pointer-events: none;
      z-index: -1;
      border-bottom-right-radius: 32px;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.5rem;
      color: #0f172a;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .brand-logo-icon {
      width: 42px;
      height: 42px;
      background: #0f172a;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      transition: background 0.3s ease;
    }

    .brand-logo-icon img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: invert(1);
    }

    .nav-links-left {
      display: flex;
      align-items: center;
      gap: 2.5rem;
    }

    .nav-links-left a {
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 800;
      font-size: 1.18rem;
      letter-spacing: 0.02em;
      color: #ffffff !important;
      text-decoration: none;
      text-shadow: 
        -1.5px -1.5px 0 #000000, 
         1.5px -1.5px 0 #000000, 
        -1.5px  1.5px 0 #000000, 
         1.5px  1.5px 0 #000000, 
         0px    2px   5px rgba(0, 0, 0, 0.95) !important;
      transition: color 0.2s ease, transform 0.2s ease;
    }

    .nav-links-left a:hover {
      color: #1e3a8a;
      transform: translateY(-1px);
    }

    /* HEADER RIGHT */
    .header-right {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 2.5rem 5rem 0 250px;
      position: relative;
      z-index: 30;
      pointer-events: none;
    }
    .header-right * {
      pointer-events: auto;
    }

    .nav-links-right {
      display: flex;
      align-items: center;
      gap: 2.5rem;
    }

    .nav-links-right a {
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 800;
      font-size: 1.18rem;
      letter-spacing: 0.03em;
      color: #ffffff;
      text-decoration: none;
      text-shadow: 
        -1.5px -1.5px 0 #000000, 
         1.5px -1.5px 0 #000000, 
        -1.5px  1.5px 0 #000000, 
         1.5px  1.5px 0 #000000, 
         0px    2px   5px rgba(0, 0, 0, 0.95) !important;
      transition: color 0.2s ease, opacity 0.2s ease;
    }

    .nav-links-right a:hover {
      color: #ffffff;
      opacity: 1;
    }

    .header-tools {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }

    /* LANGUAGE DROPDOWN */
    .lang-picker-wrapper {
      position: relative;
    }

    .lang-picker-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1.1rem;
      background: rgba(0, 0, 0, 0.75) !important;
      border: 2px solid #000000 !important;
      border-radius: 999px;
      color: #ffffff !important;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1.05rem;
      font-weight: 700;
      cursor: pointer;
      backdrop-filter: blur(10px);
      text-shadow: 
        -1.5px -1.5px 0 #000000, 
         1.5px -1.5px 0 #000000, 
        -1.5px  1.5px 0 #000000, 
         1.5px  1.5px 0 #000000, 
         0px    2px   4px rgba(0, 0, 0, 0.9) !important;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
      transition: all 0.2s ease;
    }

    .lang-picker-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.4);
    }

    .lang-dropdown-menu {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 0.5rem;
      width: 280px;
      background: #1e293b;
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 1rem;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
      max-height: 350px;
      overflow-y: auto;
      z-index: 1000;
      padding: 0.5rem 0;
    }

    .lang-dropdown-item {
      width: 100%;
      padding: 0.75rem 1.25rem;
      text-align: left;
      font-size: 0.95rem;
      font-family: 'Space Grotesk', sans-serif;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      border: none;
      cursor: pointer;
      background: transparent;
      color: #f1f5f9;
      transition: background 0.2s;
    }

    .lang-dropdown-item:hover {
      background: rgba(255, 255, 255, 0.08);
    }

    .lang-dropdown-item.active {
      background: #2563eb;
      color: #ffffff;
      font-weight: 600;
    }

    /* USER & THEME TOGGLE */
    .user-profile-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1.2rem;
      background: linear-gradient(135deg, #2563eb, #7c3aed);
      border: none;
      border-radius: 999px;
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
      transition: all 0.2s ease;
    }

    .user-profile-btn:hover {
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.5);
      transform: translateY(-1px);
    }

    .theme-toggle-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      cursor: pointer;
      backdrop-filter: blur(10px);
      transition: all 0.2s ease;
    }

    .theme-toggle-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: rotate(15deg);
    }

    /* ═══════════════ HERO LEFT CONTENT ═══════════════ */
    .hero-left-content {
      max-width: 650px;
      margin: auto 0;
      position: relative;
    }

    .hero-top-cluster {
      margin-bottom: 1.75rem;
      position: relative;
    }

    .cluster-row-1 {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 1rem;
    }

    .star-icon {
      font-size: 2.2rem;
      color: #94a3b8;
      animation: spin 20s linear infinite;
      display: inline-block;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .avatar-group {
      display: flex;
      align-items: center;
    }

    .avatar-circle {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 3px solid #ffffff;
      background: #f1f5f9;
      box-shadow: 0 4px 10px rgba(0,0,0,0.08);
      margin-left: -12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      position: relative;
      transition: transform 0.2s ease;
    }

    .avatar-circle:first-child {
      margin-left: 0;
    }

    .avatar-circle:hover {
      transform: translateY(-4px);
      z-index: 10;
    }

    .watermark-04 {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 5.5rem;
      color: #e2e8f0;
      line-height: 0.8;
      margin-left: auto;
      user-select: none;
      transition: color 0.3s ease;
    }

    .pill-enjoy {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.6rem 1.4rem;
      background: #ffffff;
      border-radius: 8px;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.9rem;
      font-weight: 800;
      color: #0f172a;
      border: 1px solid #cbd5e1;
      box-shadow: 0 4px 20px rgba(0,0,0,0.12);
      transition: all 0.3s ease;
    }

    .pill-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
      animation: pulseDot 2s infinite;
    }

    @keyframes pulseDot {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.5); opacity: 0.6; }
    }

    .headline-wrapper {
      margin-bottom: 2.5rem;
      position: relative;
      width: 100%;
    }

    .headline-slide-item {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      opacity: 0;
      transform: translateY(15px);
      transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
      pointer-events: none;
    }

    .headline-slide-item.active {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
      position: relative;
    }

    .main-headline {
      font-family: 'Plus Jakarta Sans', 'Space Grotesk', sans-serif;
      color: #0f172a;
      position: relative;
      transition: color 0.3s ease;
      letter-spacing: -0.025em;
    }

    .headline-slide-item.headline-large .main-headline {
      font-size: clamp(2.2rem, 3.5vw, 3.5rem);
      line-height: 1.15;
      font-weight: 800;
      letter-spacing: -0.03em;
    }

    .headline-slide-item.headline-medium .main-headline {
      font-size: clamp(1.6rem, 2.6vw, 2.4rem);
      line-height: 1.25;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.02em;
    }

    .green-sticker {
      display: inline-block;
      background: #10b981;
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 800;
      font-size: clamp(1rem, 1.8vw, 1.8rem);
      padding: 0.3rem 1rem;
      border-radius: 0.5rem;
      transform: rotate(-6deg) translateY(-8px);
      box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
      margin-left: 0.75rem;
      letter-spacing: 0;
      transition: transform 0.2s ease;
    }

    .green-sticker:hover {
      transform: rotate(0deg) translateY(-4px);
    }

    .cta-row {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .btn-get-started {
      padding: 1.1rem 2.5rem;
      background: #2563eb;
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 700;
      font-size: 1.05rem;
      border-radius: 999px;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
      transition: all 0.2s ease;
    }

    .btn-get-started:hover {
      background: #1d4ed8;
      box-shadow: 0 15px 35px rgba(37, 99, 235, 0.4);
      transform: translateY(-2px);
    }

    .btn-show-video {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      color: #0f172a;
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 600;
      font-size: 1.05rem;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-show-video:hover {
      color: #2563eb;
      transform: translateY(-1px);
    }

    .play-circle {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 2px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      color: #2563eb;
      background: #ffffff;
      box-shadow: 0 4px 10px rgba(0,0,0,0.05);
      transition: all 0.2s ease;
    }

    .btn-show-video:hover .play-circle {
      border-color: #2563eb;
      background: #eff6ff;
      transform: scale(1.05);
    }

    .hero-description {
      font-size: 1.05rem;
      line-height: 1.65;
      color: #64748b;
      margin-bottom: 1.5rem;
      max-width: 580px;
      transition: color 0.3s ease;
    }

    .question-link-row {
      margin-bottom: 2rem;
    }

    .question-link {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.95rem;
      font-weight: 600;
      color: #10b981;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      transition: opacity 0.2s;
    }

    .question-link:hover {
      opacity: 0.8;
      text-decoration: underline;
    }

    /* ROTATING STAMP BADGE */
    .rotating-stamp-wrapper {
      position: absolute;
      bottom: 4rem;
      right: -75px;
      z-index: 40;
      pointer-events: none;
    }

    .rotating-stamp {
      width: 150px;
      height: 150px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stamp-svg {
      position: absolute;
      width: 100%;
      height: 100%;
      animation: spinStamp 15s linear infinite;
    }

    @keyframes spinStamp {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .stamp-text {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 11.5px;
      font-weight: 700;
      fill: #64748b;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    .stamp-center-icon {
      font-size: 2.2rem;
      background: #ffffff;
      width: 64px;
      height: 64px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 20px rgba(0,0,0,0.15);
      border: 1px solid #e2e8f0;
      animation: levitateStamp 4s ease-in-out infinite alternate;
      pointer-events: auto;
      cursor: pointer;
    }

    @keyframes levitateStamp {
      0% { transform: translateY(0) rotate(0deg); }
      100% { transform: translateY(-6px) rotate(10deg); }
    }

    /* ═══════════════ HERO RIGHT CONTENT (ILLUSTRATION) ═══════════════ */
    .hero-right-content {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 5;
    }

    .illustration-container {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    .illustration-bg-glow {
      display: none;
    }

    .main-illustration-card {
      width: 100%;
      height: 100%;
      background: transparent;
      border: none;
      box-shadow: none;
      padding: 0;
      position: absolute;
      top: 0; left: 0;
      z-index: 5;
      overflow: hidden;
      border-radius: 32px 0 0 32px;
    }

    .hero-slide-container {
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
    }

    .hero-slide-item {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1);
      pointer-events: none;
    }

    .hero-slide-item.active {
      opacity: 1;
      pointer-events: auto;
    }

    .hero-slide-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      margin: 0;
      filter: none;
      animation: none;
      border-radius: 32px 0 0 32px;
    }

    /* FLOATING AI TRANSLATION CARDS */
    .floating-card-1 {
      position: absolute;
      top: 25%;
      left: 8%;
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 1rem;
      padding: 1rem 1.25rem;
      backdrop-filter: blur(15px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
      z-index: 20;
      animation: floatCard1 6s ease-in-out infinite alternate;
    }

    @keyframes floatCard1 {
      0% { transform: translateY(0) rotate(-2deg); }
      100% { transform: translateY(-12px) rotate(1deg); }
    }

    .floating-card-2 {
      position: absolute;
      bottom: 25%;
      right: 12%;
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 1rem;
      padding: 1rem 1.25rem;
      backdrop-filter: blur(15px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
      z-index: 20;
      animation: floatCard2 7s ease-in-out infinite alternate;
    }

    @keyframes floatCard2 {
      0% { transform: translateY(0) rotate(2deg); }
      100% { transform: translateY(12px) rotate(-1deg); }
    }

    .vertical-edge-text {
      position: absolute;
      right: 2.5rem;
      top: 50%;
      transform: translateY(-50%) rotate(90deg);
      transform-origin: right center;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.85rem;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: rgba(255,255,255,0.6);
      z-index: 20;
      pointer-events: none;
    }

    .card-title-mini {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.75rem;
      font-weight: 700;
      color: #38bdf8;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.4rem;
    }

    .card-text-mini {
      font-size: 0.95rem;
      font-weight: 600;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* CAROUSEL ARROWS ROW */
    .carousel-arrows-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      margin-top: auto;
      padding: 0 5rem 2.5rem 4rem;
      position: relative;
      z-index: 30;
      border-top: none;
      pointer-events: none;
    }
    .carousel-arrows-container * {
      pointer-events: auto;
    }

    .carousel-quote-box {
      max-width: 500px;
    }

    .carousel-label {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1.05rem;
      font-weight: 800;
      color: #ffffff !important;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 0.5rem;
      display: block;
      text-shadow:
        -1.5px -1.5px 0 #000,
         1.5px -1.5px 0 #000,
        -1.5px  1.5px 0 #000,
         1.5px  1.5px 0 #000,
        -2px 0px 0px #000,
         2px 0px 0px #000,
         0px -2px 0px #000,
         0px 2px 0px #000;
      -webkit-text-stroke: 0.8px #000000;
    }

    .carousel-quote-text {
      font-size: 1.35rem;
      font-weight: 700;
      font-style: italic;
      color: #ffffff !important;
      line-height: 1.4;
      transition: opacity 0.5s ease;
      text-shadow:
        -1.5px -1.5px 0 #000,
         1.5px -1.5px 0 #000,
        -1.5px  1.5px 0 #000,
         1.5px  1.5px 0 #000,
        -2px 0px 0px #000,
         2px 0px 0px #000,
         0px -2px 0px #000,
         0px 2px 0px #000;
      -webkit-text-stroke: 0.8px #000000;
    }

    .carousel-buttons {
      display: flex;
      gap: 0.75rem;
    }

    .carousel-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      cursor: pointer;
      backdrop-filter: blur(10px);
      transition: all 0.2s ease;
    }

    .carousel-btn:hover {
      background: rgba(255, 255, 255, 0.25);
      border-color: #ffffff;
      transform: scale(1.05);
    }

    /* ═══════════════ REST OF THE PAGE SECTIONS ═══════════════ */
    .ag-section {
      padding: 100px 24px;
      max-width: 1280px;
      margin: 0 auto;
      position: relative;
    }

    #about.ag-section {
      max-width: none !important;
      width: 100% !important;
      margin: -100vh 0 0 0 !important; /* Overlaps sticky viewport by 100vh to slide up over stationary Voice-First UX */
      border-radius: 0 !important;
      padding: 120px 24px 140px 24px !important;
      z-index: 20 !important;
      position: relative !important;
      background: #050b16 !important;
      overflow: hidden !important; /* Restored back to plain straight transition */
      /* Removed border-top and box-shadow to prevent straight horizontal cutoff lines */
    }

    #about.ag-section.page-up-animation {
      opacity: 0;
      transform: translateY(120px) scale(0.96);
      transition: opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
    }

    #about.ag-section.page-up-animation.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    /* ═══════════════ 3D TESTIMONIALS DECK CAROUSEL ═══════════════ */
    .ag-testimonials-deck-container {
      position: relative;
      width: 100%;
      max-width: 980px;
      height: 480px;
      margin: 64px auto 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      perspective: 1200px;
    }

    .ag-testimonial-deck-card {
      position: absolute;
      width: 100%;
      max-width: 720px;
      height: 360px;
      background: #000000 !important;
      backdrop-filter: blur(30px) !important;
      WebkitBackdropFilter: blur(30px) !important;
      border: 1px solid rgba(255, 255, 255, 0.4) !important;
      border-radius: 24px;
      padding: 44px 48px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.15);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1);
      will-change: transform, opacity;
      cursor: pointer;
    }

    .ag-testimonial-deck-card.card-center {
      transform: translate3d(0, 0, 0) scale(1);
      opacity: 1;
      z-index: 10;
      pointer-events: auto;
      border: 2.5px solid #ffffff !important;
      box-shadow: 0 35px 80px rgba(255, 255, 255, 0.12), 0 20px 50px rgba(0, 0, 0, 0.9) !important;
    }

    .ag-testimonial-deck-card.card-right {
      transform: translate3d(32%, 0, -100px) scale(0.85);
      opacity: 0.65;
      z-index: 5;
      pointer-events: none;
    }

    .ag-testimonial-deck-card.card-left {
      transform: translate3d(-32%, 0, -100px) scale(0.85);
      opacity: 0.65;
      z-index: 5;
      pointer-events: none;
    }

    .ag-testimonial-text {
      color: #ffffff !important;
      font-size: 1.35rem !important;
      font-style: normal !important;
      line-height: 1.65;
      margin: 0;
      font-weight: 400;
    }

    .ag-testimonial-author {
      color: #ffffff !important;
      font-weight: 700;
      font-size: 1.25rem !important;
      margin-bottom: 4px;
    }

    .ag-testimonial-role {
      color: #cbd5e1 !important;
      font-size: 0.98rem !important;
    }

    .ag-section-label {
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #38bdf8;
      margin-bottom: 1rem;
    }

    .ag-section-title {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: clamp(1.8rem, 4vw, 3rem);
      letter-spacing: -1px;
      line-height: 1.2;
      color: #f8fafc;
      margin-bottom: 1.25rem;
    }

    .ag-section-sub {
      color: #94a3b8;
      font-size: 1.1rem;
      font-weight: 400;
      max-width: 600px;
      line-height: 1.7;
    }

    /* GLASS CARDS */
    .ag-glass-card {
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      padding: 32px;
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .ag-glass-card:hover {
      border-color: rgba(56, 189, 248, 0.4);
      box-shadow: 0 25px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15);
      transform: translateY(-4px);
    }

    /* FEATURES GRID */
    .ag-features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 32px;
      margin-top: 64px;
    }

    .ag-feature-icon {
      font-size: 2.5rem;
      margin-bottom: 20px;
      display: inline-block;
      padding: 12px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .ag-feature-title {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 1.3rem;
      color: #ffffff;
      margin-bottom: 12px;
      letter-spacing: -0.5px;
    }

    .ag-feature-desc {
      color: #94a3b8;
      font-size: 0.95rem;
      line-height: 1.7;
    }

    /* SEARCH SECTION */
    .ag-search-panel {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .ag-search-box {
      display: grid;
      grid-template-columns: 2fr 1fr auto;
      gap: 20px;
      align-items: flex-end;
    }

    .ag-field-label {
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #94a3b8;
      margin-bottom: 8px;
      display: block;
    }

    .ag-input, .ag-select {
      width: 100%;
      padding: 16px 20px;
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: rgba(0, 0, 0, 0.2);
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1rem;
      outline: none;
      transition: all 0.2s ease;
    }

    .ag-input:focus, .ag-select:focus {
      border-color: #38bdf8;
      box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.15);
      background: rgba(0, 0, 0, 0.3);
    }

    .ag-select option { background: #0f172a; color: #ffffff; }

    .ag-search-actions {
      display: flex;
      gap: 12px;
    }

    /* RESULTS LIST */
    .ag-results-list { display: flex; flex-direction: column; gap: 16px; margin-top: 20px; }
    .ag-result-item {
      padding: 24px;
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.02);
      transition: all 0.2s ease;
    }

    .ag-result-item:hover {
      border-color: #38bdf8;
      transform: translateY(-3px);
      box-shadow: 0 15px 40px rgba(0,0,0,0.4);
      background: rgba(255, 255, 255, 0.04);
    }

    .ag-result-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.15rem; color: #ffffff; margin-bottom: 8px; }
    .ag-result-summary { font-size: 0.95rem; color: #94a3b8; line-height: 1.6; margin-bottom: 12px; }
    .ag-result-meta { font-size: 0.8rem; color: #64748b; margin-bottom: 16px; font-weight: 500; }
    .ag-result-actions { display: flex; gap: 12px; flex-wrap: wrap; }

    .ag-btn-sm {
      padding: 10px 20px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #e2e8f0;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .ag-btn-sm:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: #ffffff;
      color: #ffffff;
      transform: translateY(-1px);
    }

    .ag-btn-sm.accent {
      background: #2563eb;
      border-color: #2563eb;
      color: #ffffff;
    }

    .ag-btn-sm.accent:hover {
      background: #1d4ed8;
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
    }

    /* TESTIMONIALS */
    .ag-testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 32px;
      margin-top: 64px;
    }

    .ag-quote-mark {
      font-family: 'Syne', sans-serif;
      font-size: 4.5rem;
      color: #38bdf8;
      line-height: 0.6;
      margin-bottom: 16px;
      display: block;
      opacity: 0.5;
    }

    .ag-testimonial-text {
      font-size: 1rem;
      color: #e2e8f0;
      line-height: 1.7;
      margin-bottom: 24px;
      font-style: italic;
    }

    .ag-testimonial-author { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem; color: #ffffff; }
    .ag-testimonial-role { font-size: 0.85rem; color: #64748b; margin-top: 4px; }

    /* TAB NAV */
    .ag-tab-nav {
      display: flex;
      gap: 8px;
      padding: 6px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      margin-bottom: 32px;
      width: fit-content;
    }

    .ag-tab {
      padding: 12px 24px;
      border-radius: 12px;
      border: none;
      background: none;
      color: #94a3b8;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .ag-tab:hover {
      color: #ffffff;
    }

    .ag-tab.active {
      background: #2563eb;
      color: #ffffff;
      box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
    }

    /* FOOTER */
    .ag-footer {
      text-align: center;
      padding: 64px 24px 48px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      max-width: 1280px;
      margin: 0 auto;
    }

    .ag-footer-logo {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.5rem;
      color: #ffffff;
      margin-bottom: 16px;
    }

    .ag-footer-sub {
      color: #64748b;
      font-size: 0.95rem;
      line-height: 1.7;
      margin-bottom: 32px;
    }

    .ag-footer-links {
      display: flex;
      justify-content: center;
      gap: 32px;
      flex-wrap: wrap;
    }

    .ag-footer-link {
      color: #94a3b8;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: color 0.2s;
    }

    .ag-footer-link:hover { color: #ffffff; }

    /* ═══════════════ LIGHT / DARK THEME HANDLING ═══════════════ */
    [data-theme="light"] body {
      background-color: #f8fafc;
      color: #0f172a;
    }

    [data-theme="light"] .split-left {
      background-color: #ffffff;
      color: #0f172a;
    }

    [data-theme="light"] .watermark-01 {
      color: #f1f5f9;
    }

    [data-theme="light"] .pill-enjoy {
      background: #f8fafc;
      border-color: #e2e8f0;
      color: #1e293b;
    }

    [data-theme="light"] .main-headline {
      color: #0f172a;
    }

    [data-theme="light"] .hero-description {
      color: #475569;
    }

    [data-theme="light"] .ag-section-title {
      color: #0f172a;
    }

    [data-theme="light"] .ag-section-sub {
      color: #64748b;
    }

    [data-theme="light"] .ag-glass-card {
      background: rgba(255, 255, 255, 0.7);
      border-color: rgba(0, 0, 0, 0.1);
      box-shadow: 0 10px 30px rgba(0,0,0,0.05);
    }

    [data-theme="light"] .ag-glass-card:hover {
      border-color: rgba(37, 99, 235, 0.3);
      box-shadow: 0 20px 50px rgba(0,0,0,0.1);
    }

    [data-theme="light"] .ag-feature-title,
    [data-theme="light"] .ag-result-title,
    [data-theme="light"] .ag-testimonial-author {
      color: #0f172a;
    }

    [data-theme="light"] .ag-feature-desc,
    [data-theme="light"] .ag-result-summary,
    [data-theme="light"] .ag-testimonial-text {
      color: #475569;
    }

    [data-theme="light"] .ag-field-label {
      color: #64748b;
    }

    [data-theme="light"] .ag-input,
    [data-theme="light"] .ag-select {
      background: #ffffff;
      border-color: rgba(0, 0, 0, 0.15);
      color: #0f172a;
    }

    [data-theme="light"] .ag-input:focus,
    [data-theme="light"] .ag-select:focus {
      border-color: #2563eb;
      box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.15);
    }

    [data-theme="light"] .ag-select option {
      background: #ffffff;
      color: #0f172a;
    }

    [data-theme="light"] .ag-btn-sm {
      background: rgba(0, 0, 0, 0.05);
      border-color: rgba(0, 0, 0, 0.1);
      color: #1e293b;
    }

    [data-theme="light"] .ag-btn-sm:hover {
      background: rgba(0, 0, 0, 0.1);
      border-color: rgba(0, 0, 0, 0.2);
      color: #0f172a;
    }

    [data-theme="light"] .ag-tab-nav {
      background: rgba(0, 0, 0, 0.05);
      border-color: rgba(0, 0, 0, 0.08);
    }

    [data-theme="light"] .ag-tab {
      color: #64748b;
    }

    [data-theme="light"] .ag-tab:hover {
      color: #0f172a;
    }

    [data-theme="light"] .ag-tab.active {
      background: #2563eb;
      color: #ffffff;
    }

    [data-theme="light"] .ag-footer {
      border-top-color: rgba(0, 0, 0, 0.1);
    }

    [data-theme="light"] .ag-footer-logo {
      color: #0f172a;
    }

    [data-theme="light"] .ag-footer-sub,
    [data-theme="light"] .ag-footer-link {
      color: #64748b;
    }

    [data-theme="light"] .ag-footer-link:hover {
      color: #0f172a;
    }

    /* ═══════════════ DARK THEME SPECIFIC OVERRIDES ═══════════════ */
    [data-theme="dark"] .split-left {
      background-color: #0f172a;
      color: #f8fafc;
    }

    [data-theme="dark"] .brand-logo {
      color: #f8fafc;
    }

    [data-theme="dark"] .brand-logo-icon {
      background: #f8fafc;
    }

    [data-theme="dark"] .brand-logo-icon img {
      filter: invert(0);
    }

    [data-theme="dark"] .nav-links-left a {
      color: #0f172a;
    }

    [data-theme="dark"] .nav-links-left a:hover {
      color: #1e3a8a;
    }

    [data-theme="dark"] .watermark-01 {
      color: #1e293b;
    }

    [data-theme="dark"] .pill-enjoy {
      background: #1e293b;
      border-color: #334155;
      color: #f8fafc;
    }

    [data-theme="dark"] .main-headline {
      color: #f8fafc;
    }

    [data-theme="dark"] .btn-show-video {
      color: #f8fafc;
    }

    [data-theme="dark"] .btn-show-video:hover {
      color: #38bdf8;
    }

    [data-theme="dark"] .play-circle {
      border-color: #334155;
      background: #1e293b;
      color: #38bdf8;
    }

    [data-theme="dark"] .btn-show-video:hover .play-circle {
      border-color: #38bdf8;
      background: #0f172a;
    }

    [data-theme="dark"] .hero-description {
      color: #94a3b8;
    }

    [data-theme="dark"] .stamp-text {
      fill: #94a3b8;
    }

    [data-theme="dark"] .stamp-center-icon {
      background: #1e293b;
      border-color: #334155;
    }

    /* ═══════════════ WHY BJCC — CURTAIN SCROLL ═══════════════ */
    .why-bjcc-curtain {
      background: transparent;
      color: #0a0a0a;
      position: relative;
      z-index: 10;
    }

    /* Keep features panels white with original styles */
    .why-curtain-panel {
      position: sticky;
      top: 0;
      min-height: 100vh;
      height: 100vh;
      display: flex;
      align-items: center;
      box-sizing: border-box;
      padding: clamp(48px, 8vh, 96px) clamp(24px, 5vw, 72px);
      background: #ffffff;
      z-index: 1;
    }

    /* Apply premium dark background and animated particle SVG ONLY to the intro panel */
    .why-curtain-panel--intro {
      z-index: 1;
      background: #0d0d10 !important; /* Premium rich dark slate/charcoal */
      color: #f1f5f9 !important;
      position: sticky;
      top: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: clamp(64px, 10vh, 120px) clamp(24px, 6vw, 96px);
    }

    /* Ambient Glowing Orbs in Intro Panel */
    .why-curtain-wave {
      position: relative;
      width: 100%;
      height: clamp(60px, 12vw, 160px);
      overflow: hidden;
      line-height: 0;
      z-index: 10;
      pointer-events: none;
      margin-bottom: -1px;
      background: transparent;
    }
    .why-curtain-wave svg {
      position: absolute;
      bottom: 0;
      left: 0;
      display: block;
      width: calc(100% + 1.3px);
      height: 100%;
      transform: rotate(180deg);
    }
    .why-curtain-wave .shape-fill {
      fill: #0d0d10;
    }

    .why-curtain-glow-1 {
      position: absolute;
      top: -10%;
      right: -5%;
      width: clamp(300px, 45vw, 600px);
      height: clamp(300px, 45vw, 600px);
      background: radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%); /* Soft ambient blue glow */
      pointer-events: none;
      z-index: 1;
      animation: floatGlow1Why 15s ease-in-out infinite alternate; /* Slower but clearly visible float */
    }

    .why-curtain-glow-2 {
      position: absolute;
      bottom: -15%;
      left: 10%;
      width: clamp(250px, 35vw, 500px);
      height: clamp(250px, 35vw, 500px);
      background: radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 70%); /* Soft ambient purple glow */
      pointer-events: none;
      z-index: 1;
      animation: floatGlow2Why 20s ease-in-out infinite alternate; /* Slower but clearly visible float */
    }

    @keyframes floatGlow1Why {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(80px, 40px) scale(1.1); }
    }

    @keyframes floatGlow2Why {
      0% { transform: translate(0, 0) scale(1.1); }
      100% { transform: translate(-70px, -60px) scale(0.9); }
    }

    /* Contain the live animated SVG strictly inside the intro panel */
    .why-curtain-panel--intro::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: url('https://cdn.svgator.com/images/2022/06/use-svg-as-background-image-particle-strokes.svg');
      background-size: cover;
      background-position: center top;
      background-repeat: no-repeat;
      opacity: 0.08; /* Reduced particle opacity from 0.45 to 0.08 for "less" intensity */
      z-index: 0;
      pointer-events: none;
    }

    .why-curtain-panel--intro .why-curtain-inner {
      text-align: left;
      margin: 0;
      width: 100%;
      max-width: 1250px;
      position: relative;
      z-index: 2;
      padding-left: clamp(8px, 1.5vw, 36px);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: clamp(1rem, 2.5vh, 2rem);
    }

    .why-curtain-panel--intro .why-curtain-label {
      margin: 0;
      margin-top: -5.5rem; /* Shift significantly upwards */
      font-family: 'Inter', sans-serif;
      font-size: clamp(2.2rem, 5vw, 3.8rem);
      font-weight: 800;
      letter-spacing: normal;
      line-height: 1.2;
      color: #ffffff !important; /* White color */
      text-transform: uppercase;
      cursor: default;
      display: inline-block;
      will-change: transform;
      animation: sequentialWaterFloat 9s ease-in-out infinite; /* Shared wave duration */
      animation-delay: 0s; /* First in sequence */
      transition: filter 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .why-curtain-panel--intro .why-curtain-label:hover {
      animation-play-state: paused; /* Pause sequence on hover to focus on manual hover tilt */
      transform: translateY(-14px) rotate(0.8deg) translateX(4px);
      filter: drop-shadow(0 8px 16px rgba(56, 189, 248, 0.25));
    }

    .why-curtain-panel--intro .why-curtain-title {
      font-family: 'Inter', sans-serif;
      font-weight: 800;
      font-size: clamp(2.2rem, 5vw, 3.8rem);
      letter-spacing: normal;
      line-height: 1.2;
      color: #f8fafc !important;
      margin: 0;
      text-align: left;
      cursor: default;
      display: inline-block;
      will-change: transform;
      animation: sequentialWaterFloat 9s ease-in-out infinite; /* Shared wave duration */
      animation-delay: 2s; /* Second in sequence (2s offset) */
      transition: filter 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .why-curtain-panel--intro .why-curtain-title:hover {
      animation-play-state: paused;
      transform: translateY(-16px) rotate(-0.8deg) translateX(-4px);
      filter: drop-shadow(0 8px 16px rgba(255, 255, 255, 0.2));
    }

    .why-curtain-panel--intro .why-curtain-sub {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(1.05rem, 1.8vw, 1.35rem);
      line-height: 1.75;
      color: #94a3b8 !important;
      max-width: 820px;
      text-align: justify;
      font-weight: 400;
      margin: 0;
      margin-top: clamp(0.5rem, 1.5vh, 1rem);
      cursor: default;
      display: inline-block;
      will-change: transform;
      animation: sequentialWaterFloat 9s ease-in-out infinite; /* Shared wave duration */
      animation-delay: 4s; /* Third in sequence (4s offset) */
      transition: color 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .why-curtain-panel--intro .why-curtain-sub:hover {
      animation-play-state: paused;
      transform: translateY(-10px) rotate(0.4deg) translateX(2px);
      color: #cbd5e1 !important;
    }

    /* ── Shared Sequential Water Float Keyframe ── */
    @keyframes sequentialWaterFloat {
      0% { transform: translateY(0px) rotate(0deg) translateX(0px); }
      33% { transform: translateY(-8px) rotate(0.6deg) translateX(3px); }
      66% { transform: translateY(4px) rotate(-0.4deg) translateX(-2px); }
      100% { transform: translateY(0px) rotate(0deg) translateX(0px); }
    }

    .why-curtain-panel--intro .why-curtain-sub strong {
      color: #38bdf8;
      font-weight: 600;
    }

    /* ═══════════════ WHY BJCC — 3D SCROLL-PINNED CAROUSEL ═══════════════ */
    .features-curtain-wave {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: clamp(60px, 12vw, 160px);
      overflow: hidden;
      line-height: 0;
      transform: translateY(-99%);
      z-index: 20;
      pointer-events: none;
    }
    .features-curtain-wave svg {
      position: relative;
      display: block;
      width: calc(100% + 1.3px);
      height: 100%;
      transform: rotate(180deg);
    }
    .features-curtain-wave .shape-fill {
      fill: #181717;
    }

    .why-bjcc-3d-track {
      background: transparent;
      position: relative;
      height: 420vh;
      z-index: 10;
    }

    .features-sticky-viewport {
      position: sticky;
      top: 0;
      height: 100vh;
      width: 100%;
      overflow: hidden;
      background: #181717;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.8s ease-in-out; /* Smoothly transitions background color between features */
    }

    /* Ikjunim floating triangle particles canvas */
    .features-triangle-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    }

    /* Ambient background glowing orbs */
    .features-ambient-glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(140px);
      opacity: 0.15;
      pointer-events: none;
      z-index: 1;
    }

    .features-glow-1 {
      width: 450px;
      height: 450px;
      background: radial-gradient(circle, #2563eb, transparent 70%);
      top: -10%;
      left: 10%;
      animation: floatGlow1 20s ease-in-out infinite alternate;
    }

    .features-glow-2 {
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, #7c3aed, transparent 70%);
      bottom: -10%;
      right: 10%;
      animation: floatGlow2 25s ease-in-out infinite alternate;
    }

    @keyframes floatGlow1 {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(50px, 30px) scale(1.1); }
    }

    @keyframes floatGlow2 {
      0% { transform: translate(0, 0) scale(1.1); }
      100% { transform: translate(-40px, -50px) scale(0.9); }
    }

    /* Circular Floating Text Background */
    .features-circular-bg {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      z-index: 0;
      pointer-events: none;
      user-select: none;
    }

    .features-circular-bg .char-container {
      position: absolute;
      left: 0;
      top: 0;
    }
    
    .features-circular-bg .char {
      display: inline-block;
      font-family: 'Space Grotesk', monospace;
      font-weight: 500;
      animation: gentleFloat 4s ease-in-out infinite alternate;
    }

    @keyframes gentleFloat {
      0% { transform: translateY(0px); }
      100% { transform: translateY(-10px); }
    }
    @keyframes phoneTiltFloat {
      0% { transform: translateY(0px) rotate(2deg); }
      50% { transform: translateY(-8px) rotate(-2deg); }
      100% { transform: translateY(0px) rotate(2deg); }
    }

    .features-split-layout {
      display: flex;
      width: 100%;
      max-width: 1280px;
      height: 100%;
      padding: 0 48px;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 2;
      gap: 40px;
    }

    /* LEFT COLUMN: Sticky dynamic typography */
    @keyframes fadeInSlide {
      from {
        opacity: 0;
        transform: translateY(15px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .features-left-typography {
      flex: 0 0 42%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      z-index: 10;
      animation: fadeInSlide 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .features-badge-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 999px;
      color: #38bdf8;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }

    .features-main-title {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: clamp(2rem, 3.5vw, 3.2rem);
      letter-spacing: -0.04em;
      line-height: 1.1;
      color: #ffffff;
      margin-bottom: 1.5rem;
    }

    .features-sub-description {
      font-size: 1.05rem;
      line-height: 1.7;
      color: #94a3b8;
      max-width: 480px;
      margin-bottom: 2.5rem;
    }

    .features-step-indicator-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
    }

    .features-step-indicator-item {
      display: flex;
      align-items: center;
      gap: 16px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px 12px;
      border-radius: 8px;
      width: fit-content;
      text-align: left;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .step-indicator-number {
      font-family: 'Syne', sans-serif;
      font-size: 0.9rem;
      font-weight: 700;
      color: #475569;
      transition: color 0.3s;
    }

    .step-indicator-label {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.95rem;
      font-weight: 600;
      color: #64748b;
      transition: color 0.3s, transform 0.3s;
    }

    .features-step-indicator-item:hover .step-indicator-label {
      color: #ffffff;
      transform: translateX(4px);
    }

    .features-step-indicator-item.active {
      background: rgba(37, 99, 235, 0.1);
      border-left: 3px solid #2563eb;
      padding-left: 16px;
    }

    .features-step-indicator-item.active .step-indicator-number {
      color: #38bdf8;
    }

    .features-step-indicator-item.active .step-indicator-label {
      color: #ffffff;
      font-weight: 700;
    }

    /* RIGHT COLUMN REMOVED — Ikjunim full-viewport 3D */

    .features-3d-scene-container {
      perspective: 1400px;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      inset: 0;
    }

    /* Hide plexus canvas — not needed in full-viewport mode */
    .features-plexus-canvas {
      display: none;
    }

    .features-3d-ring {
      width: 580px;
      height: 360px;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Ikjunim-style cards: just pure text in 3D space, no box */
    .features-3d-card {
      --translate-z: 620px;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: transparent;
      border: none;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      transform-style: preserve-3d;
      backface-visibility: hidden;
      opacity: 0.22;
      transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
      gap: 10px;
      padding: 0 24px;
    }

    .features-3d-card.active {
      opacity: 1;
    }

    .features-3d-card:not(.active):hover {
      opacity: 0.4;
    }

    /* Glow border not used in full-viewport mode */
    .features-card-glow-border { display: none; }

    .features-card-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }

    .features-card-number {
      font-family: 'Space Grotesk', monospace;
      font-size: 0.85rem;
      font-weight: 700;
      letter-spacing: 0.22em;
      color: #ffffff !important; /* Pure White color */
      opacity: 0.85;
      text-transform: uppercase;
    }

    /* HUGE Ikjunim-style title — Now premium, smooth, and geometric */
    .features-card-title {
      font-family: 'Space Grotesk', 'Inter', system-ui, sans-serif;
      font-weight: 800;
      font-size: clamp(2.2rem, 5vw, 4.2rem); /* Large and impactful */
      line-height: 1.05;
      letter-spacing: -0.03em;
      color: #ffffff !important; /* Pure white color */
      margin: 0;
      text-transform: capitalize;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.4); /* Smooths edges and adds depth */
      transition: font-size 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), text-shadow 0.6s ease;
    }

    .features-3d-card:not(.active) .features-card-title {
      color: rgba(255, 255, 255, 0.25) !important; /* Semi-transparent white for depth */
      font-size: clamp(1.4rem, 3vw, 2.2rem); /* Smaller inactive title */
      text-shadow: none;
    }

    /* Description shown centered directly below title inside active card — styled in HD high contrast silver */
    .features-card-desc {
      display: block;
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(0.85rem, 1.35vw, 1.1rem);
      line-height: 1.7;
      color: #e2e8f0 !important; /* High contrast HD silver white */
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5); /* Boosts readability and text HD feel */
      max-width: 540px;
      text-align: center;
      margin: 16px auto 0 auto;
      opacity: 0;
      transform: translateY(12px);
      transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
    }

    .features-3d-card.active .features-card-desc {
      opacity: 1;
      transform: translateY(0);
    }

    /* Feature badge top-center */
    .features-ikjunim-badge {
      position: absolute;
      top: 40px;
      left: 50%;
      transform: translateX(-50%);
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 1rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 999px;
      color: #38bdf8;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      z-index: 10;
      animation: fadeInSlide 0.4s forwards;
    }

    .pill-dot {
      width: 6px;
      height: 6px;
      background: #38bdf8;
      border-radius: 50%;
      box-shadow: 0 0 6px #38bdf8;
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }

    /* Side Arrow Navigation */
    .features-nav-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      cursor: pointer;
      z-index: 20;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .features-nav-arrow:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.15);
      border-color: #38bdf8;
      color: #38bdf8;
      transform: translateY(-50%) scale(1.05);
    }

    .features-nav-arrow:disabled {
      opacity: 0.25;
      cursor: not-allowed;
    }

    .arrow-prev {
      left: -20px;
    }

    .arrow-next {
      right: -20px;
    }

    /* Bottom Dots Indicator */
    .features-indicator-dots {
      position: absolute;
      bottom: 20px;
      display: flex;
      gap: 10px;
      z-index: 20;
    }

    .features-dot {
      width: 24px;
      height: 5px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.15);
      border: none;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .features-dot.active {
      background: #38bdf8;
      width: 48px;
      box-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
    }

    /* Ikjunim charcoal background locked across all themes */
    [data-theme="dark"] .why-bjcc-3d-track,
    [data-theme="light"] .why-bjcc-3d-track {
      background: #181717 !important;
    }

    /* CSS Custom Variable mapping and overrides for card translation responsiveness */
    @media (max-width: 1024px) {
      .features-split-layout {
        flex-direction: column;
        justify-content: center;
        padding: 60px 24px;
        gap: 60px;
      }

      .why-bjcc-3d-track {
        height: auto;
      }

      .features-sticky-viewport {
        position: relative;
        height: auto;
        min-height: 100vh;
        padding: 80px 0;
      }

      .features-left-typography {
        flex: 1 1 auto;
        align-items: center;
        text-align: center;
      }

      .features-sub-description {
        max-width: 100%;
      }

      .features-step-indicator-list {
        display: none;
      }

      .features-right-scene {
        flex: 1 1 auto;
        width: 100%;
      }

      .features-3d-scene-container {
        height: 440px;
      }

      .features-plexus-canvas {
        width: 340px;
        height: 340px;
      }

      .features-3d-ring {
        width: 280px;
        height: 220px;
      }

      .features-3d-card {
        --translate-z: 210px !important;
        padding: 24px;
      }
    }

    /* ═══════════════ SCROLL FADE-IN ANIMATIONS ═══════════════ */
    .scroll-fade-in {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .scroll-fade-in.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .scroll-fade-in.delay-1 { transition-delay: 0.1s; }
    .scroll-fade-in.delay-2 { transition-delay: 0.2s; }
    .scroll-fade-in.delay-3 { transition-delay: 0.3s; }
    .scroll-fade-in.delay-4 { transition-delay: 0.4s; }

    /* RESPONSIVE BREAKPOINTS */
    @media (max-width: 1024px) {
      .split-hero-container {
        flex-direction: column;
      }
      .split-left, .split-right {
        flex: 1 1 auto;
        width: 100%;
        padding: 2.5rem 2rem;
      }
      .header-left, .header-right {
        margin-bottom: 2.5rem;
      }
      .watermark-01 {
        display: none;
      }
      .rotating-stamp-wrapper {
        display: none;
      }
      .ag-search-box {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }

    /* Vertical Navigation Dots */
    .vertical-dots-nav {
      position: fixed;
      right: clamp(12px, 3vw, 24px);
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 18px;
      z-index: 100;
    }
    .vertical-dots-nav .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.4);
      background: transparent;
      transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
      cursor: pointer;
      text-decoration: none;
    }
    .vertical-dots-nav .dot:hover {
      border-color: #ffffff;
      background: rgba(255, 255, 255, 0.2);
      transform: scale(1.2);
    }
    .vertical-dots-nav .dot.active {
      background: #ffffff;
      border-color: #ffffff;
      box-shadow: 0 0 12px rgba(255, 255, 255, 0.8);
      transform: scale(1.2);
    }
  `}}),s.jsxs("div",{className:"bjcc-shell",id:"top",children:[s.jsxs("div",{className:"vertical-dots-nav",children:[s.jsx("a",{href:"#top",className:`dot ${A==="top"?"active":""}`,"aria-label":"Hero",onClick:v=>{var b;v.preventDefault(),(b=document.getElementById("top"))==null||b.scrollIntoView({behavior:"smooth"})}}),s.jsx("a",{href:"#why-bjcc-intro",className:`dot ${A==="why-bjcc-intro"?"active":""}`,"aria-label":"Why BJCC",onClick:v=>{var b;v.preventDefault(),(b=document.getElementById("why-bjcc-intro"))==null||b.scrollIntoView({behavior:"smooth"})}}),s.jsx("a",{href:"#features-3d",className:`dot ${A==="features-3d"?"active":""}`,"aria-label":"Features 3D Track",onClick:v=>{var b;v.preventDefault(),(b=document.getElementById("features-3d"))==null||b.scrollIntoView({behavior:"smooth"})}}),s.jsx("a",{href:"#about",className:`dot ${A==="about"?"active":""}`,"aria-label":"Impact Stories",onClick:v=>{var b;v.preventDefault(),(b=document.getElementById("about"))==null||b.scrollIntoView({behavior:"smooth"})}})]}),s.jsxs("div",{className:"split-hero-container",children:[s.jsxs("header",{className:"header-left",children:[s.jsx("a",{href:"#top",className:"brand-logo",onClick:qs,style:{textTransform:"uppercase",fontSize:"1.58rem",fontWeight:"800",color:"#ffffff",textDecoration:"none",display:"flex",alignItems:"center",textShadow:"-1.5px -1.5px 0 #000000, 1.5px -1.5px 0 #000000, -1.5px 1.5px 0 #000000, 1.5px 1.5px 0 #000000, 0px 2px 5px rgba(0, 0, 0, 0.95)"},children:s.jsxs("span",{children:["HI, ",T]})}),s.jsxs("nav",{className:"nav-links-left","aria-label":"Primary navigation left",children:[s.jsx("a",{href:"#features",children:fe("navExplore")}),s.jsx("a",{href:"#features",children:fe("navFeatures")}),s.jsx(Ge,{to:"/search",children:fe("navSearch")})]})]}),s.jsx("div",{className:"split-left",children:s.jsx("div",{className:"split-left-content",children:s.jsxs("div",{className:"hero-left-content",children:[s.jsxs("div",{className:"hero-top-cluster",children:[s.jsxs("div",{className:"cluster-row-1",children:[s.jsx("span",{className:"star-icon",children:"✦"}),s.jsxs("div",{className:"avatar-group",children:[s.jsx("div",{className:"avatar-circle",style:{padding:4},children:s.jsx("img",{src:"/ashoka-emblem.png",alt:"emblem",style:{width:"100%",height:"100%",objectFit:"contain"}})}),s.jsx("div",{className:"avatar-circle",children:"⚖️"}),s.jsx("div",{className:"avatar-circle",children:"🇮🇳"})]})]}),s.jsxs("div",{className:"pill-enjoy",children:[s.jsx("span",{className:"pill-dot"}),s.jsx("span",{children:fe("badgePoweredBy")})]})]}),s.jsx("div",{className:"headline-wrapper",children:Xd.map((v,b)=>s.jsx("div",{className:`headline-slide-item ${v.sizeClass}${b===Jd?" active":""}`,children:s.jsx("h1",{className:"main-headline",children:v.text})},v.id))}),s.jsx("div",{className:"cta-row",children:s.jsxs(Ge,{to:"/search",className:"btn-get-started",id:"hero-cta-search",children:[fe("heroCtaSearch")," ➔"]})}),s.jsx("p",{className:"hero-description",children:fe("hdrSub",mo.hdrSub)}),s.jsx("div",{className:"question-link-row",children:s.jsxs(Ge,{to:"/search",className:"question-link",children:[s.jsx("span",{children:"•"})," Ask AI Legal Assistant"]})})]})})}),s.jsxs("div",{className:"split-right",children:[s.jsxs("header",{className:"header-right",children:[s.jsxs("nav",{className:"nav-links-right","aria-label":"Primary navigation right",children:[s.jsx("a",{href:"#about",children:fe("navAbout")}),s.jsx("a",{href:"#features",children:"FAQ"})]}),s.jsxs("div",{className:"header-tools",children:[s.jsxs("div",{ref:V,className:"lang-picker-wrapper",children:[s.jsxs("button",{type:"button",className:"lang-picker-btn",onClick:()=>N(!O),"aria-expanded":O,"aria-haspopup":"listbox",children:[s.jsxs("span",{children:["🌐 ",M]}),s.jsx("span",{style:{transform:O?"rotate(180deg)":"rotate(0)",transition:"transform 0.2s",fontSize:"0.75rem"},children:"▼"})]}),O&&s.jsx("div",{className:"lang-dropdown-menu",role:"listbox",children:Oh.map(v=>s.jsxs("button",{type:"button",className:`lang-dropdown-item${M===v?" active":""}`,onClick:()=>ef(v),role:"option","aria-selected":M===v,children:[s.jsx("span",{children:M===v?"🌐":"　"}),s.jsx("span",{children:v})]},v))})]}),T==="Account"?s.jsx(Ge,{to:"/login",className:"user-profile-btn",children:fe("navSignIn")}):s.jsxs("button",{type:"button",className:"user-profile-btn",onClick:qs,children:["👤 ",T]})]})]}),s.jsx("div",{className:"hero-right-content",ref:U,children:s.jsxs("div",{className:"illustration-container",children:[s.jsx("div",{className:"illustration-bg-glow"}),s.jsx("div",{className:"main-illustration-card",children:s.jsx("div",{className:"hero-slide-container",children:Lt.map((v,b)=>s.jsx("div",{className:`hero-slide-item${b===sn?" active":""}`,children:s.jsx("img",{src:v.img,alt:v.title,className:"hero-slide-img"})},v.id))})})]})}),s.jsxs("div",{className:"carousel-arrows-container",children:[s.jsxs("div",{className:"carousel-quote-box",children:[s.jsx("span",{className:"carousel-label",children:(()=>{const v={en:"Quote of the day",hi:"आज का विचार",bn:"আজকের উক্তি",te:"ఈనాటి సూక్తి",mr:"सुविचार",ta:"இன்றைய பொൻமொழி",gu:"આજનો સુવિચાર",kn:"ಇಂದಿನ ಚಿಂತನೆ",ml:"ഇന്നത്തെ ചിന്ത",pa:"ਅੱਜ ਦਾ ਵਿਚਾਰ",or:"ଆଜਿର ଚିନ୍ତାଧାରା",as:"আজিলৈ সুবাণী",ur:"آج کا قول",ks:"آج کا قول"};return v[l]||v.en})()}),s.jsxs("p",{className:`carousel-quote-text ${Q}`,children:['"',X,'"']})]}),s.jsxs("div",{className:"carousel-buttons",children:[s.jsx("button",{className:"carousel-btn",onClick:Gd,"aria-label":"Previous quote",children:"<"}),s.jsx("button",{className:"carousel-btn",onClick:Yd,"aria-label":"Next quote",children:">"})]})]})]})]}),s.jsxs("section",{className:"why-bjcc-curtain",id:"features","aria-labelledby":"features-heading",children:[s.jsx("div",{className:"why-curtain-wave",children:s.jsx("svg",{"data-name":"Layer 1",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 1200 120",preserveAspectRatio:"none",children:s.jsx("path",{d:"M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z",className:"shape-fill"})})}),s.jsxs("div",{id:"why-bjcc-intro",className:"why-curtain-panel why-curtain-panel--intro",children:[s.jsx("div",{className:"why-curtain-glow-1"}),s.jsx("div",{className:"why-curtain-glow-2"}),s.jsx("div",{className:"why-curtain-inner scroll-fade-in",style:{display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"center",justifyContent:"space-between",gap:"4rem",width:"100%"},children:s.jsxs("div",{style:{flex:"1 1 60%",minWidth:"50%",animation:"phoneTiltFloat 12s ease-in-out infinite"},children:[s.jsx("p",{className:"why-curtain-label",children:fe("whyLabel")}),s.jsx("h2",{className:"why-curtain-title",id:"features-heading",children:fe("whyTitle")}),s.jsx("p",{className:"why-curtain-sub",children:(()=>{const v={en:"A full-stack multilingual legal platform bridging the gap between citizens and the Indian judicial system through ASR, AI translation, and voice synthesis. Users can speak their legal queries in any Indian language, which are automatically transcribed, translated, and converted back to speech, ensuring seamless two-way communication. The platform provides real-time access to legal documents, case updates, and court procedures in regional languages, empowering every citizen to navigate the legal system with confidence regardless of their linguistic background.",hi:"ASR, AI अनुवाद और वॉइस सिंथेसिस के माध्यम से नागरिकों और भारतीय न्यायिक प्रणाली के बीच की खाई को पाटने वाला एक पूर्ण बहुभाषी कानूनी मंच। उपयोगकर्ता किसी भी भारतीय भाषा में अपने कानूनी प्रश्न बोल सकते हैं, जो स्वचालित रूप से ट्रांसक्राइब, अनुवादित और वापस भाषण में परिवर्तित हो जाते हैं, जिससे निर्बाध दो-तरफा संचार सुनिश्चित होता है। यह मंच क्षेत्रीय भाषाओं में कानूनी दस्तावेजों, केस अपडेट और अदालती प्रक्रियाओं तक वास्तविक समय में पहुंच प्रदान करता है, जिससे प्रत्येक नागरिक को अपनी भाषाई पृष्ठभूमि की परवाह किए बिना आत्मविश्वास के साथ कानूनी प्रणाली का उपयोग करने में मदद मिलती है।",bn:"এএসআর, এআই অনুবাদ এবং ভয়েস সিন্থেসিসের মাধ্যমে নাগরিক এবং ভারতীয় বিচার ব্যবস্থার মধ্যে ব্যবধান দূর করার জন্য একটি সম্পূর্ণ বহুভাষিক আইনি প্ল্যাটফর্ম। ব্যবহারকারীরা যেকোনো ভারতীয় ভাষায় তাদের আইনি প্রশ্ন বলতে পারেন, যা স্বয়ংক্রিয়ভাবে প্রতিলিপি করা হয়, অনুবাদ করা হয় এবং আবার ভয়েসে রূপান্তরিত হয়, যা নির্বিঘ্ন দ্বিমুখী যোগাযোগ নিশ্চিত করে। প্ল্যাটফর্মটি আঞ্চলিক ভাষায় আইনি নথিপত্র, কেস আপডেট এবং আদালতের পদ্ধতিতে রিয়েল-টাইম অ্যাক্সেস প্রদান করে, যা প্রতিটি নাগরিককে তাদের ভাষাগত পটভূমি নির্বিশেষে আত্মবিশ্বাসের সাথে আইনি ব্যবস্থা পরিচালনা করতে সক্ষম করে।",te:"ASR, AI అనువాదం మరియు వాయిస్ సింథసిస్ ద్వారా పౌరులకు మరియు భారతీయ న్యాయ వ్యవస్థకు మధ్య ఉన్న అంతరాన్ని పూడ్చేందుకు ఒక పూర్తి బహుభాషా న్యాయ వేదిక. వినియోగదారులు తమ న్యాయపరమైన ప్రశ్నలను ఏ భారతీయ భాషలోనైనా మాట్లాడవచ్చు, ఇవి స్వయంచాలకంగా లిప్యంతరీకరించబడతాయి, అనువదించబడతాయి మరియు తిరిగి ప్రసంగంగా మార్చబడతాయి, ఇది అతుకులు లేని రెండు-మార్గం కమ్యూనికేషన్‌ను నిర్ధారిస్తుంది. ఈ ప్లాట్‌ఫారమ్ ప్రాంతీయ భాషలలో చట్టపరమైన పత్రాలు, కేసు నవీకరణలు మరియు కోర్టు విధానాలకు నిజ-సమయ ప్రాప్యతను అందిస్తుంది, ప్రతి పౌరుడు వారి భాషా నేపథ్యంతో సంబంధం లేకుండా నమ్మకంతో న్యాయ వ్యవస్థను నావిగేట్ చేయడానికి వీలు కల్పిస్తుంది.",mr:"एएसआर, एआय भाषांतर आणि व्हॉईस सिंथेसिसद्वारे नागरिक आणि भारतीय न्यायव्यवस्था यामधील अंतर कमी करण्यासाठी एक संपूर्ण बहुभाषिक कायदेशीर व्यासपीठ. वापरकर्ते कोणत्याही भारतीय भाषेत त्यांच्या कायदेशीर शंका बोलू शकतात, ज्या स्वयंचलितपणे लिप्यंतरित, भाषांतरित आणि पुन्हा भाषणात रूपांतरित केल्या जातात, ज्यामुळे अखंड द्वि-मार्गी संवाद सुनिश्चित होतो. हे व्यासपीठ प्रादेशिक भाषांमध्ये कायदेशीर दस्तऐवज, केस अपडेट्स आणि न्यायालयाच्या कार्यपद्धतींमध्ये रिअल-टाइम प्रवेश प्रदान करते, प्रत्येक नागरिकाला त्यांच्या भाषिक पार्श्वभूमीचा विचार न करता आत्मविश्वासाने कायदेशीर प्रणाली वापरण्यास सक्षम करते.",ta:"ASR, AI மொழிபெயர்ப்பு மற்றும் குரல் தொகுப்பு மூலம் குடிமக்களுக்கும் இந்திய நீதித்துறைக்கும் இடையிலான இடைவெளியைக் குறைப்பதற்கான ஒரு முழுமையான பன்மொழி சட்ட தளம். பயனர்கள் எந்தவொரு இந்திய மொழியிலும் தங்களது சட்டப்பூர்வ கேள்விகளைப் பேசலாம், அவை தானாகவே படியெடுக்கப்பட்டு, மொழிபெயர்க்கப்பட்டு, மீண்டும் உரையாக மாற்றப்பட்டு, தடையற்ற இருவழித் தொடர்பை உறுதி செய்கின்றன. இத்தளம் பிராந்திய மொழிகளில் சட்ட ஆவணங்கள், வழக்கு அறிவிப்புகள் மற்றும் நீதிமன்ற நடைமுறைகளுக்கான நிகழ்நேர அணுகலை வழங்குகிறது, மேலும் ஒவ்வொரு குடிமகனும் தங்களது மொழிப் பின்னணியைப் பொருட்படுத்தாமல் நம்பிக்கையுடன் நீதித்துறையைப் பயன்படுத்த உதவுகிறது.",gu:"ASR, AI અનુવાદ અને વૉઇસ સિન્થેસિસ દ્વારા નાગરಿಕો અને ભારતીય ન્યાય પ્રણાલી વચ્ચેના અંતરને દૂર કરવા માટેનું એક સંપૂર્ણ બહુભાષી કાનૂની પ્લેટફોર્મ. વપરાશકર્તાઓ કોઈપણ ભારતીય ભાષામાં તેમના કાનૂની પ્રશ્નો બોલી શકે છે, જે આપમેળે ટ્રાન્સક્રાઇબ, અનુવાદ અને ફરીથી ભાષણમાં રૂપાંતરિત થાય છે, જે સીમલેસ દ્વિ-માર્ગી સંચાર સુનિશ્ચિત કરે છે. આ પ્લેટફોર્મ પ્રદેશિક ભાષાઓમાં કાનૂની દસ્તાવેજો, કેસ અપડેટ્સ અને કોર્ટની પ્રક્રિયાઓ સુધી રીઅલ-ટાઇમ ઍક્સેસ પ્રદાન કરે છે, દરેક નાગરિકને તેમની ભાષાકીય પૃષ્ઠભૂમિને ધ્યાનમાં લીધા વિના આત્મવિશ્વાસ સાથે કાનૂની પ્રણાલીનો ઉપયોગ કરવા સક્ષમ બનાવે છે.",kn:"ASR, AI ಅನುವಾದ ಮತ್ತು ಧ್ವನಿ ಸಂಶ್ಲೇಷಣೆಯ ಮೂಲಕ ನಾಗರಿಕರು ಮತ್ತು ಭಾರತೀಯ ನ್ಯಾಯಾಂಗ ವ್ಯವಸ್ಥೆಯ ನಡುವಿನ ಅಂತರವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಒಂದು పೂರ್ಣ ಪ್ರಮಾಣದ ಬಹುಭಾಷಾ ಕಾನೂನು ವೇದಿಕೆ. ಬಳಕೆದಾರರು ಯಾವುದೇ ಭಾರತೀಯ ಭಾಷೆಯಲ್ಲಿ ತಮ್ಮ ಕಾನೂನು ಪ್ರಶ್ನೆಗಳನ್ನು ಮಾತನಾಡಬಹುದು, ಇವುಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಲಿಪ್ಯಂತರ ಮಾಡಲಾಗುತ್ತದೆ, ಭಾಷಾಂತರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಮರಳಿ ಭಾಷಣಕ್ಕೆ ಪರಿವರ್ತಿಸಲಾಗುತ್ತದೆ, ಇದು ತಡೆರಹಿತ ದ್ವಿಮುಖ ಸಂವಹನವನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ. ಈ ವೇದಿಕೆಯು ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳಲ್ಲಿ ಕಾನೂನು ದಾಖಲೆಗಳು, ಪ್ರಕರಣದ ನವೀಕರಣಗಳು ಮತ್ತು ನ್ಯಾಯಾಲಯದ ಕಾರ್ಯವಿಧಾನಗಳಿಗೆ ನೈಜ-ಸಮಯದ ಪ್ರವೇಶವನ್ನು ಒದಗಿಸುತ್ತದೆ, ಪ್ರತಿ ನಾಗರಿಕನು ತನ್ನ ಭಾಷಾ ಹಿನ್ನೆಲೆಯನ್ನು ಲೆಕ್ಕಿಸದೆ ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಕಾನೂನು ವ್ಯವಸ್ಥೆಯನ್ನು ನ್ಯಾವಿಗೇಟ್ ಮಾಡಲು ಅನುವು ಮಾಡಿಕೊಡುತ್ತದೆ.",ml:"ASR, AI വിവർത്തനം, വോയ്‌സ് സിന്തസിസ് എന്നിവയിലൂടെ പൗരന്മാരും ഇന്ത്യൻ നീതിന്യായ വ്യവസ്ഥയും തമ്മിലുള്ള അന്തരം കുറയ്ക്കുന്നതിനുള്ള ഒരു പൂർണ്ണ ബഹുഭാഷಾ നിയമ പ്ലാറ്റ്‌ഫോം. ഉപയോക്താക്കൾക്ക് ഏത് ഇന്ത്യൻ ഭാഷയിലും അവരുടെ നിയമപരമായ സംശയങ്ങൾ സംസാരിക്കാം, അവ സ്വയമേവ ട്രാൻസ്ക്രൈബ് ചെയ്യപ്പെടുകയും വിവർത്തനം ചെയ്യപ്പെടുകയും വീണ്ടും സംഭാഷണമാക്കി മാറ്റുകയും ചെയ്യുന്നു, ഇത് തടസ്സമില്ലാത്ത ഇരുവശങ്ങളിലുമുള്ള ആശയവിനിമയം ഉറപ്പാക്കുന്നു. ഈ പ്ലാറ്റ്‌ഫോം പ്രാദേശിക ഭാഷകളിൽ നിയമപരമായ രേഖകൾ, കേസ് അപ്‌ഡേറ്റുകൾ, കോടതി നടപടിക്രമങ്ങൾ എന്നിവയിലേക്ക് തത്സമയ ആക്‌സസ് നൽകുന്നു, ഓരോ പൗരനും അവരുടെ ഭാഷാ പശ്ചാത്തലം നോക്കാതെ ആത്മവിശ്വസത്തോടെ നിയമവ്യവസ്ഥ ഉപയോഗിക്കാൻ പ്രാപ്തരാക്കുന്നു.",pa:"ASR, AI ਅਨੁਵਾਦ ਅਤੇ ਵੌਇਸ ਸਿੰਥੇਸਿਸ ਦੁਆਰਾ ਨਾਗਰਿਕਾਂ ਅਤੇ ਭਾਰਤੀ ਨਿਆਇਕ ਪ੍ਰਣਾਲੀ ਵਿਚਕਾਰ ਪਾੜੇ ਨੂੰ ਪੂਰਾ ਕਰਨ ਲਈ ਇੱਕ ਸੰਪੂਰਨ ਬਹੁਭਾਸ਼ਾਈ ਕਾਨੂੰਨੀ ਪਲੇਟਫਾਰਮ। ਉਪਭੋਗਤਾ ਕਿਸੇ ਵੀ ਭਾਰਤੀ ਭਾਸ਼ਾ ਵਿੱਚ ਆਪਣੇ ਕਾਨੂੰਨੀ ਸਵਾਲ ਬੋਲਦੇ ਹਨ, ਜੋ ਕਿ ਸਵੈਚਲਿਤ ਤੌਰ 'ਤੇ ਟ੍ਰਾਂਸਕ੍ਰਾਈਬ, ਅਨੁਵਾਦ ਅਤੇ ਵਾਪਸ ਭਾਸ਼ਣ ਵਿੱਚ ਬਦਲ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ, ਜਿਸ ਨਾਲ ਨਿਰਵਿਘਨ ਦੋ-ਪੱਖੀ ਸੰਚਾਰ ਯਕੀਨੀ ਹੁੰਦਾ ਹੈ। ਇਹ ਪਲੇਟਫਾਰਮ ਖੇਤਰੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਕਾਨੂੰਨੀ ਦਸਤਾਵੇਜ਼ਾਂ, ਕੇਸ ਅਪਡੇਟਾਂ ਅਤੇ ਅਦਾਲਤੀ ਪ੍ਰਕਿਰਿਆਵਾਂ ਤੱਕ ਰੀਅਲ-ਟਾਈਮ ਪਹੁੰਚ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਹਰੇਕ ਨਾਗਰਿਕ ਨੂੰ ਉਹਨਾਂ ਦੇ ਭਾਸ਼ਾਈ ਪਿਛੋਕੜ ਦੀ ਪਰਵਾਹ ਕੀਤੇ ਬਿਨਾਂ ਆਤਮਵਿਸ਼ਵਾਸ ਨਾਲ ਕਾਨੂੰਨੀ ਪ੍ਰਣਾਲੀ ਦੀ ਵਰਤੋਂ ਕਰਨ ਦੇ ਯੋਗ ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ।",or:"ASR, AI ଅନୁବାଦ ଏବଂ ଭଏସ୍ ସିନ୍ଥେସିସ୍ ମାଧ୍ୟମରେ ନାଗରିକ ଏବଂ ଭାରତୀୟ ନ୍ୟାୟିକ ବ୍ୟବସ୍ଥା ମଧ୍ୟରେ ଥିବା ବ୍ୟବଧାନକୁ ଦୂର କରିବା ପାଇଁ ଏକ ସମ୍ପୂର୍ଣ୍ଣ ବହୁଭାଷୀ ଆଇନଗତ ପ୍ଲାଟଫର୍ମ। ବ୍ୟବହାରକାରୀମାନେ ଯେକୌଣସି ଭାରତୀୟ ଭାଷାରେ ସେମାନଙ୍କର ଆଇନଗତ ପ୍ରଶ୍ନ କହିପାରିବେ, ଯାହା ସ୍ୱୟଂଚାଳିତ ଭାବରେ ପ୍ରତିଲਿପିତ, ଅନୁବାଦିତ ଏବଂ ପୁନର୍ବାର ଭାଷଣରେ ପରିଣତ ହୋଇଥାଏ, ଯାହା ନିରବଚ୍ଛିନ୍ନ ଦ୍ୱିମୁଖୀ ଯୋଗାଯੋଗକୁ ସୁନିଶ୍ଚିତ କରେ। ଏହି ପ୍ଲାଟଫର୍ମ ଆଞ୍ଚଳിക ଭାଷାରେ ଆଇନଗତ ଦଲିଲ, କେସ୍ ଅପଡେଟ୍ ଏବଂ କୋର୍ଟ ପ୍ରକ୍ରିୟା ପାଇଁ ରିଅଲ-ଟାଇମ୍ ପ୍ରବେଶ ପ୍ରଦାନ କରିଥାଏ, ଯାହା ପ୍ରତ୍ୟେକ ନାଗରିକଙ୍କୁ ସେମାନଙ୍କର ଭାଷାଭିତ୍ତିକ ପୃଷ୍ଠଭૂମି ନିର୍ବିଶେଷରେ ଆତ୍ମବਿଶ୍ୱାସର ସହିତ ଆଇନଗତ ପ୍ରଣାଳୀର ବ୍ୟବହାର କରିବାକୁ ସକ୍ଷମ କରିଥାଏ।",as:"ASR, AI অনুবাদ আৰু ভইচ চিন্থেছিছৰ জৰিয়তে নাগৰিক আৰু ভাৰਤীয় ন্যায়িক ব্যৱস্থাৰ মাজৰ দূৰত্ব দূৰ কৰাৰ বাবে এটা সম্পূৰ্ণ বহুভাষিক আইনী মঞ্চ। ব্যৱহাৰকাৰীয়ে যিকোনো ভাৰতীয় ভাষাত নিজৰ আইনী প্ৰশ্নসমূহ ক’ব পাৰে, যিবোৰ স্বয়ংক্ৰিয়ভাৱে ট্ৰেন্সক্ৰাইৱ, অনুবাদ আৰু পুনৰ ভাষণলৈ ৰূপান্তৰিত হয়, যাৰ ফলত মসৃণ দ্বিমুখী যোগাযোগ নিশ্চিত হয়। এই মঞ্চই আঞ্চলিক ভাষাত আইনী নথি-পত্ৰ, কেছ আপডেট আৰু আদালতৰ প্ৰক্ৰিয়াত ৰিয়েল-টাইম প্ৰৱেশ প্ৰদান কৰে, যাৰ ফলত প্ৰতিগৰাকী নাগৰিকক তেওঁলোকৰ ভাষাগত পটভূমি নিৰ্বিশেষে আত্মবিশ্বাসেৰে আইনী ব্যৱস্থাটো ব্যৱহাਰ কৰিবলৈ সক্ষম কৰে।",ur:"ASR، AI ترجمہ اور آواز کی ترکیب کے ذریعے شہریوں اور بھارتی عدالتی نظام کے درمیان خلیج کو پاٹنے والا ایک مکمل کثیر لسانی قانونی پلیٹ فارم۔ صارفین کسی بھی ہندوستانی زبان میں اپنے قانونی سوالات بول سکتے ہیں، جنہیں خود بخود نقل، ترجمہ اور واپس تقریر میں تبدیل کیا جاتا ہے، جس سے ہموار دو طرفہ مواصلات کو یقینی بنایا جاتا ہے۔ یہ پلیٹ فارم علاقائی زبانوں میں قانونی دستاویزات، کیس اپ ڈیٹس اور عدالتی طریقہ کار تک حقیقی وقت تک رسائی فراہم کرتا ہے، جس سے ہر شہری کو اپنے لسانی پس منظر سے قطع نظر اعتماد کے ساتھ قانونی نظام کو نیویگیٹ کرنے کی ترغیب ملتی ہے۔",ks:"ASR، AI ترجمہ اور آواز کی ترکیب کے ذریعے شہریوں اور بھارتی عدالتی نظام کے درمیان خلیج کو پاٹنے والا ایک مکمل کثیر لسانی قانونی پلیٹ فارم۔ صارفین کسی بھی ہندوستانی زبان میں اپنے قانونی سوالات بول سکتے ہیں، جنہیں خود بخود نقل، ترجمہ اور واپس تقریر میں تبدیل کیا جاتا ہے، جس سے ہموار دو طرفہ مواصلات کو یقینی بنایا جاتا ہے۔ یہ پلیٹ فارم علاقائی زبانوں میں قانونی دستاویزات، کیس اپ ڈیٹس اور عدالتی طریقہ کار تک حقیقی وقت تک رسائی فراہم کرتا ہے، جس سے ہر شہری کو اپنے لسانی پس منظر سے قطع نظر اعتماد کے ساتھ قانونی نظام کو نیویگیٹ کرنے کی ترغیب ملتی ہے۔"};return v[l]||v.en})()})]})}),s.jsx("div",{style:{position:"absolute",right:"10%",top:"50%",transform:"translateY(-50%)",zIndex:10},children:s.jsx("img",{src:"/phone.jpeg",alt:"BJCC App on Phone",style:{width:"100%",maxWidth:"420px",maxHeight:"700px",objectFit:"contain",borderRadius:"40px",mixBlendMode:"multiply",animation:"phoneTiltFloat 12s ease-in-out infinite"}})})]}),s.jsxs("div",{id:"features-3d",ref:H,className:"why-bjcc-3d-track","aria-label":"Interactive 3D Features Carousel",children:[s.jsx("div",{className:"features-curtain-wave",children:s.jsx("svg",{"data-name":"Layer 1",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 1200 120",preserveAspectRatio:"none",children:s.jsx("path",{d:"M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z",className:"shape-fill"})})}),s.jsxs("div",{className:"features-sticky-viewport",style:{backgroundColor:oe===3?"#050b16":oe===1?"#092415":"#181717"},children:[s.jsx("canvas",{ref:Z,className:"features-triangle-canvas","aria-hidden":"true"}),s.jsx("div",{className:"features-ambient-glow features-glow-1"}),s.jsx("div",{className:"features-ambient-glow features-glow-2"}),s.jsxs("div",{className:"features-ikjunim-badge",children:[s.jsx("span",{className:"pill-dot"}),s.jsxs("span",{children:["FEATURE ",String(oe+1).padStart(2,"0")]})]},`badge-${oe}`),s.jsx("div",{className:"features-circular-bg","aria-hidden":"true",children:[{r:15,count:12,color:"#a7f3d0",opacity:1,size:"clamp(1.4rem, 2vw, 1.8rem)"},{r:25,count:18,color:"#34d399",opacity:.6,size:"clamp(1.1rem, 1.5vw, 1.4rem)"},{r:35,count:24,color:"#10b981",opacity:.3,size:"clamp(0.8rem, 1vw, 1rem)"}].map((v,b)=>Array.from({length:v.count}).map((F,W)=>{const K=360/v.count*W,re="abcdefghijklmnopqrstuvwxyz"[(b*7+W*5)%26];return s.jsx("div",{className:"char-container",style:{transform:`translate(-50%, -50%) rotate(${K}deg) translateY(calc(-80px - ${v.r}vmin)) rotate(-${K}deg)`},children:s.jsx("span",{className:"char",style:{color:v.color,opacity:v.opacity,fontSize:v.size,animationDelay:`${W%5*.5}s`},children:re})},`${b}-${W}`)}))}),s.jsx("div",{className:"features-3d-scene-container",children:s.jsx("div",{ref:G,className:"features-3d-ring",children:Vs.map((v,b)=>{const F=oe===b;return s.jsx("div",{className:`features-3d-card${F?" active":""}`,style:{transform:`rotateY(${b*90}deg) translateZ(var(--translate-z))`},onClick:()=>ke(b),children:s.jsxs("div",{className:"features-card-content",children:[s.jsx("span",{className:"features-card-number",children:b+1}),s.jsx("h3",{className:"features-card-title",children:v.title}),s.jsx("p",{className:"features-card-desc",children:v.desc})]})},b)})})}),s.jsx("button",{type:"button",className:"features-nav-arrow arrow-prev",onClick:()=>ke(Math.max(oe-1,0)),disabled:oe===0,"aria-label":"Previous Feature",children:"←"}),s.jsx("button",{type:"button",className:"features-nav-arrow arrow-next",onClick:()=>ke(Math.min(oe+1,3)),disabled:oe===3,"aria-label":"Next Feature",children:"→"}),s.jsx("div",{className:"features-indicator-dots",children:Vs.map((v,b)=>s.jsx("button",{type:"button",className:`features-dot${oe===b?" active":""}`,onClick:()=>ke(b),"aria-label":`Go to feature ${b+1}`},b))})]})]})]}),s.jsxs("section",{className:"ag-section scroll-fade-in page-up-animation",id:"about","aria-labelledby":"testimonials-heading",style:{position:"relative",overflow:"hidden",padding:"100px 24px 120px 24px",background:"#050b16",borderRadius:0,margin:0,width:"100%",boxSizing:"border-box"},children:[s.jsx("video",{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:"https://cdn.dribbble.com/userupload/47758546/file/f7ba3d13101419959e036a9826acc973.mp4",style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",objectFit:"cover",zIndex:0,pointerEvents:"none"}}),s.jsx("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",background:"linear-gradient(180deg, rgba(5, 11, 22, 0.4) 0%, rgba(5, 11, 22, 0.85) 100%)",zIndex:0,pointerEvents:"none"}}),s.jsxs("div",{style:{position:"relative",zIndex:1,maxWidth:1180,margin:"0 auto"},children:[s.jsx("h2",{className:"ag-section-title scroll-fade-in delay-1",style:{color:"#ffffff",textAlign:"left",paddingLeft:8,margin:0,textTransform:"uppercase"},children:fe("impactLabel")}),s.jsx("h2",{className:"ag-section-title scroll-fade-in delay-2",id:"testimonials-heading",style:{color:"#ffffff",textAlign:"left",paddingLeft:8,margin:"12px 0 0 0"},children:fe("impactTitle").split(`
`)[0]}),s.jsx("div",{className:"ag-testimonials-deck-container",children:Zd.map((v,b)=>{const F=(b-Vd+3)%3;let W="";return F===0?W="card-center":F===1?W="card-right":F===2&&(W="card-left"),s.jsxs("div",{className:`ag-testimonial-deck-card ${W}`,onClick:()=>$s(b),children:[s.jsx("div",{children:s.jsx("p",{className:"ag-testimonial-text",children:v.quote})}),s.jsxs("div",{children:[s.jsx("div",{className:"ag-testimonial-author",children:v.author}),s.jsx("div",{className:"ag-testimonial-role",children:v.role})]})]},b)})})]})]})]})]})}const Jh=["English","हिंदी","বাংলা","తెలుగు","मराठी","தமிழ்","ગુજરાતી","ಕನ್ನಡ","മലയാളം","ਪੰਜਾਬੀ","ଓଡ଼ିଆ","অসমীয়া","मैथिली","संस्कृत","سندھی","नेपाली","डोगरी","कोंकणी","बोडो","মৈতৈলোন্","اُردُو","کٲشُر"];function qh(e){const t=String(e||"");if(typeof document<"u"){const n=document.createElement("textarea");return n.innerHTML=t,n.value.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()}return t.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()}async function gu(e){const t=localStorage.getItem("isi_token")||"",n=await fetch(e,{headers:t?{Authorization:`Bearer ${t}`}:{}});return n.status===401?(localStorage.removeItem("isi_token"),window.location.href="/login?msg=Session+expired.+Please+login+again.",null):await n.json()}function Vh(){const e=zt(),[t,n]=p.useState(()=>{const A=sessionStorage.getItem("isi_search_q");return A!==null?A:"Aadhaar privacy"}),[r,a]=p.useState(()=>sessionStorage.getItem("isi_search_court")||""),[o,i]=p.useState(()=>localStorage.getItem("isi_lang")||"en"),[l,u]=p.useState(()=>localStorage.getItem("isi_lang_display")||"English"),[c,y]=p.useState(()=>{try{const A=sessionStorage.getItem("isi_search_hits");return A?JSON.parse(A):[]}catch{return[]}}),[d,g]=p.useState([]),[x,S]=p.useState(()=>{const A=sessionStorage.getItem("isi_search_results_empty");return A!==null?A==="true":!0}),[C,R]=p.useState(()=>sessionStorage.getItem("isi_search_results_message")||"Run a search to see results."),[h,f]=p.useState(!1),[m,w]=p.useState("Account"),[T,L]=p.useState({}),z=p.useRef(null),[B,X]=p.useState(!1);p.useEffect(()=>{sessionStorage.setItem("isi_search_q",t)},[t]),p.useEffect(()=>{sessionStorage.setItem("isi_search_court",r)},[r]),p.useEffect(()=>{sessionStorage.setItem("isi_search_hits",JSON.stringify(c))},[c]),p.useEffect(()=>{sessionStorage.setItem("isi_search_results_empty",String(x))},[x]),p.useEffect(()=>{sessionStorage.setItem("isi_search_results_message",C)},[C]),p.useEffect(()=>{if(!B)return;const A=k=>{z.current&&!z.current.contains(k.target)&&X(!1)};return document.addEventListener("mousedown",A),()=>document.removeEventListener("mousedown",A)},[B]),p.useEffect(()=>{const A=localStorage.getItem("isi_token")||"";(async()=>{var k,j;if(A)try{const P=await fetch("/api/innovation/auth/me",{headers:{Authorization:`Bearer ${A}`}});if(P.ok){const _=await P.json(),U=((k=_==null?void 0:_.user)==null?void 0:k.name)||((j=_==null?void 0:_.user)==null?void 0:j.email);U&&w(U)}else P.status===401&&localStorage.removeItem("isi_token")}catch{}sessionStorage.getItem("isi_search_results_message")||R("Type your query and click Search.")})()},[]);const $=A=>{u(A),X(!1);const k=Bh[A]||"en";i(k),localStorage.setItem("isi_lang",k),localStorage.setItem("isi_lang_display",A)};p.useEffect(()=>{(t||r)&&(c.length>0||x)&&Q(t,r,o)},[o]);const Q=p.useCallback(async(A,k,j,P=!1)=>{const _=`isi_search_cache_${A}|${k}|${j}`;f(!0);const U=Date.now(),V=async(N,M)=>{const E=Date.now()-U,H=Math.max(0,300-E);await new Promise(G=>setTimeout(G,H)),y(N),S(N.length===0),M&&R(M),f(!1)};if(!P){if(T[_]){const M=T[_].results||[];await V(M,null);return}const N=localStorage.getItem(_);if(N)try{const M=JSON.parse(N),E=M.results||[];L(H=>({...H,[_]:M})),await V(E,null);return}catch{}}const O=`/api/innovation/judicial/search?q=${encodeURIComponent(A)}&court=${encodeURIComponent(k)}&lang=${encodeURIComponent(j)}&limit=8`;try{const N=await gu(O);if(N!=null&&N.detail){await V([],"Error: "+N.detail);return}const M=N.results||[];L(E=>({...E,[_]:N})),localStorage.setItem(_,JSON.stringify(N)),await V(M,"No results. Try different keywords (Act name / section / parties).")}catch(N){await V([],"Request Failed: "+N.message),console.error(N)}},[T]),te=p.useCallback(()=>Q(t,r,o),[t,r,o,Q]),ce=p.useCallback(async(A="en")=>{try{const k=await gu(`/api/innovation/judicial/search?q=${encodeURIComponent("recent judgments india")}&limit=8&lang=${A}`),j=(k==null?void 0:k.results)||[],P=new Set,_=[],U=V=>(V||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().toLowerCase();for(const V of j){const O=`${U(V==null?void 0:V.title)}|${((V==null?void 0:V.date)||"0000").split("-")[0]}`;if(!P.has(O)&&(P.add(O),_.push(V),_.length>=8))break}g(_)}catch{g([])}},[]);p.useEffect(()=>{ce(o)},[o,ce]);const ge=p.useCallback(A=>{if(!localStorage.getItem("isi_token"))return;A.preventDefault();let j={};try{j=JSON.parse(localStorage.getItem("isi_user")||"{}")}catch{j={}}const P=((j==null?void 0:j.name)||(j==null?void 0:j.email)||"Account").toString();window.confirm(`Logged in as: ${P}

Press OK to logout.`)&&(localStorage.removeItem("isi_token"),localStorage.removeItem("isi_user"),e("/signup"))},[e]),Re=p.useCallback(A=>{if(A!=null&&A.id){try{sessionStorage.setItem(`isi_case_cache_${A.id}`,JSON.stringify(A))}catch{}e(`/case?id=${encodeURIComponent(A.id)}`)}},[e]);p.useCallback(A=>{A&&window.open(A,"_blank","noopener,noreferrer")},[]);const se=Md(o);return s.jsx(s.Fragment,{children:s.jsxs("div",{className:"bjcc-shell search-page-shell",id:"top",style:{position:"relative",minHeight:"100vh",display:"flex",flexDirection:"column",overflow:"hidden",background:"#0d0d10"},children:[s.jsx("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",backgroundImage:"url('https://cdn.svgator.com/images/2022/06/use-svg-as-background-image-particle-strokes.svg')",backgroundSize:"cover",backgroundPosition:"center top",backgroundRepeat:"no-repeat",opacity:.45,zIndex:0,pointerEvents:"none"}}),s.jsx("div",{style:{position:"absolute",top:"-10%",right:"-5%",width:"clamp(300px, 45vw, 600px)",height:"clamp(300px, 45vw, 600px)",background:"radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 70%)",pointerEvents:"none",zIndex:0}}),s.jsx("div",{style:{position:"absolute",bottom:"-15%",left:"10%",width:"clamp(250px, 35vw, 500px)",height:"clamp(250px, 35vw, 500px)",background:"radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 70%)",pointerEvents:"none",zIndex:0}}),s.jsxs("header",{className:"search-page-header ag-header",children:[s.jsx("div",{className:"header-left-split",children:s.jsx(Ge,{to:"/",onClick:ge,className:"nav-greeting-text",children:s.jsxs("span",{children:["HI, ",m]})})}),s.jsx("div",{className:"header-middle-split",children:s.jsx(Ge,{to:"/",className:"search-back-link",children:"Back to Explore"})}),s.jsx("div",{className:"header-right-split",children:s.jsxs("div",{className:"header-tools",children:[s.jsxs("div",{ref:z,className:"lang-picker-wrapper",children:[s.jsxs("button",{type:"button",className:"lang-picker-btn",onClick:()=>X(!B),"aria-expanded":B,"aria-haspopup":"listbox",children:[s.jsxs("span",{children:["🌐 ",l]}),s.jsx("span",{style:{transform:B?"rotate(180deg)":"rotate(0)",transition:"transform 0.2s",fontSize:"0.75rem"},children:"▼"})]}),B&&s.jsx("div",{className:"lang-dropdown-menu",role:"listbox",children:Jh.map(A=>s.jsxs("button",{type:"button",className:`lang-dropdown-item${l===A?" active":""}`,onClick:()=>$(A),role:"option","aria-selected":l===A,children:[s.jsx("span",{children:l===A?"🌐":"　"}),s.jsx("span",{children:A})]},A))})]}),m==="Account"?s.jsx(Ge,{to:"/login",className:"user-profile-btn",children:se.navSignIn||"Sign in"}):s.jsxs("button",{type:"button",className:"user-profile-btn",onClick:ge,children:["👤 ",m]})]})})]}),s.jsxs("main",{className:"search-page-main",style:{position:"relative",zIndex:2,padding:"16px clamp(20px, 5vw, 56px)"},children:[s.jsx("div",{className:"search-page-intro",style:{textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:0,marginBottom:20},children:s.jsx("h1",{className:"ag-section-title",style:{fontFamily:"'Space Grotesk', sans-serif",fontWeight:800,fontSize:"clamp(1.6rem, 3.2vw, 2.4rem)",color:"#ffffff",margin:0,letterSpacing:"0.03em",textTransform:"uppercase",textShadow:"-1.5px -1.5px 0 #000000, 1.5px -1.5px 0 #000000, -1.5px 1.5px 0 #000000, 1.5px 1.5px 0 #000000, 0px 2px 5px rgba(0,0,0,0.95)"},children:se.searchTitle||"Search case law and Precedents."})}),s.jsxs("div",{className:"ag-glass-card search-page-panel",style:{position:"relative"},children:[h&&s.jsxs("div",{style:{position:"absolute",inset:0,borderRadius:"inherit",background:"rgba(255, 255, 255, 0.92)",backdropFilter:"blur(8px)",zIndex:20,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:20},children:[s.jsx("div",{style:{width:56,height:56,borderRadius:"50%",border:"4px solid rgba(124, 58, 237, 0.15)",borderTopColor:"#7c3aed",animation:"bjcc-spin 0.8s linear infinite"}}),s.jsx("p",{style:{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:"1.05rem",color:"#0f172a",margin:0,letterSpacing:"0.02em"},children:"Searching judicial records…"}),s.jsx("p",{style:{fontSize:"0.82rem",color:"#64748b",margin:0},children:"Fetching relevant case law for you"}),s.jsx("style",{children:`
                  @keyframes bjcc-spin {
                    to { transform: rotate(360deg); }
                  }
                `})]}),s.jsxs("div",{className:"ag-search-panel",children:[s.jsxs("div",{className:"ag-search-box",style:{display:"grid",gridTemplateColumns:"1fr 300px",gap:24,marginBottom:16,alignItems:"end"},children:[s.jsxs("div",{children:[s.jsx("label",{htmlFor:"ii-q",className:"ag-field-label",style:{display:"block",fontSize:"0.78rem",fontWeight:800,color:"#ffffff",textTransform:"uppercase",letterSpacing:"0.12em",marginBottom:8},children:se.searchLabel||"Search"}),s.jsx("input",{id:"ii-q",className:"ag-input",value:t,onChange:A=>n(A.target.value),placeholder:se.askPlaceholder||"Ask: What are key points on Aadhaar privacy?",onKeyDown:A=>A.key==="Enter"&&void te(),style:{width:"100%",boxSizing:"border-box",color:"#000000",fontWeight:"600"}})]}),s.jsxs("div",{children:[s.jsx("label",{htmlFor:"ii-court",className:"ag-field-label",style:{display:"block",fontSize:"0.78rem",fontWeight:800,color:"#ffffff",textTransform:"uppercase",letterSpacing:"0.12em",marginBottom:8},children:se.courtCategory||"Select Legal Category"}),s.jsxs("select",{id:"ii-court",className:"ag-select",value:r,onChange:A=>{const k=A.target.value;a(k),k&&(n(""),Q("",k,o,!0))},style:{width:"100%",color:"#000000",fontWeight:"600"},children:[s.jsx("option",{value:"",children:se.allCourts||"All Category"}),s.jsx("option",{value:"Civil Dispute",children:"Civil Dispute"}),s.jsx("option",{value:"Criminal Offence",children:"Criminal Offence"}),s.jsx("option",{value:"PIL",children:"PIL"}),s.jsx("option",{value:"Fundamental Rights",children:"Fundamental Rights"}),s.jsx("option",{value:"Right to Privacy",children:"Right to Privacy"}),s.jsx("option",{value:"Taxation & GST",children:"Taxation & GST"}),s.jsx("option",{value:"Insolvency & Bankruptcy",children:"Insolvency & Bankruptcy"}),s.jsx("option",{value:"Arbitration & ADR",children:"Arbitration & ADR"}),s.jsx("option",{value:"Matrimonial & Divorce",children:"Matrimonial & Divorce"}),s.jsx("option",{value:"Succession & Wills",children:"Succession & Wills"}),s.jsx("option",{value:"Service & Pension",children:"Service & Pension"}),s.jsx("option",{value:"Land Acquisition",children:"Land Acquisition"}),s.jsx("option",{value:"Real Estate (RERA)",children:"Real Estate (RERA)"}),s.jsx("option",{value:"Cybercrime & IT Act",children:"Cybercrime & IT Act"}),s.jsx("option",{value:"Case File / FIR",children:"Case File / FIR"})]})]})]}),s.jsxs("div",{className:"ag-search-actions",style:{display:"flex",gap:16,marginBottom:16},children:[s.jsx("button",{id:"btn-search",className:"ag-btn-sm accent",style:{padding:"16px 36px",fontSize:"0.95rem",fontWeight:700,borderRadius:12,background:"#7c3aed",color:"#ffffff",border:"none",cursor:"pointer",transition:"all 0.2s ease",boxShadow:"0 4px 12px rgba(124, 58, 237, 0.3)"},onClick:()=>void te(),children:se.btnSearch||"Search"}),s.jsx("button",{id:"btn-examples",className:"ag-btn-sm",style:{padding:"16px 28px",fontSize:"0.95rem",fontWeight:700,borderRadius:12,background:"rgba(255, 255, 255, 0.12)",color:"#ffffff",border:"1px solid rgba(255, 255, 255, 0.2)",cursor:"pointer",transition:"all 0.2s ease"},onClick:()=>{n("Aadhaar privacy"),a("Right to Privacy"),Q("Aadhaar privacy","Right to Privacy",o)},children:se.btnExamples||"Load examples"})]}),!h&&s.jsxs("div",{children:[s.jsx("h3",{className:"search-results-heading",style:{color:"#ffffff",fontFamily:"'Space Grotesk', sans-serif",fontWeight:800,fontSize:"1rem",textTransform:"uppercase",letterSpacing:"0.03em",textShadow:"-1.5px -1.5px 0 #000000, 1.5px -1.5px 0 #000000, -1.5px 1.5px 0 #000000, 1.5px 1.5px 0 #000000, 0px 2px 5px rgba(0,0,0,0.95)"},children:se.resultsHdr||"Precedents"}),x?s.jsx("div",{className:"search-empty-state",style:{color:"#64748b",fontWeight:500},children:C}):s.jsx("div",{className:"ag-results-list search-results-list",children:c.map(A=>s.jsxs("div",{className:"ag-result-item search-result-card",onClick:()=>Re(A),style:{cursor:"pointer"},children:[s.jsx("div",{className:"ag-result-title",style:{color:"#0f172a",fontFamily:"'Space Grotesk', sans-serif",fontWeight:800,fontSize:"clamp(1rem, 2vw, 1.2rem)",letterSpacing:"0.03em",textTransform:"uppercase"},children:A.title}),s.jsxs("div",{className:"ag-result-summary",style:{color:"#334155",fontSize:"0.95rem",lineHeight:1.6,marginTop:8},children:[qh(A.summary||A.full_summary||"").slice(0,220),"..."]}),s.jsxs("div",{className:"ag-result-meta",style:{color:"#64748b",fontWeight:600,fontSize:"0.82rem",display:"flex",gap:"6px 12px",flexWrap:"wrap",marginTop:12},children:[s.jsxs("span",{children:["⚖️ ",A.court]}),s.jsx("span",{children:"•"}),s.jsxs("span",{children:["📅 ",A.date]}),s.jsx("span",{children:"•"}),s.jsxs("span",{children:["🔑 ",A.id]})]})]},A.id))})]})]})]})]}),s.jsxs("footer",{className:"ag-footer",style:{borderTop:"1px solid rgba(255,255,255,0.08)",padding:"40px 24px",marginTop:64,position:"relative",zIndex:2},children:[s.jsx("div",{className:"ag-footer-logo",style:{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"1.2rem",color:"#ffffff",marginBottom:12},children:"⚖️ Bharat Judicial Court Connect"}),s.jsxs("p",{className:"ag-footer-sub",style:{color:"#94a3b8",fontSize:"0.9rem",lineHeight:1.5},children:["A prototype under the Bhashini initiative — Government of India.",s.jsx("br",{}),"Multilingual legal access for every Indian citizen."]})]})]})})}const ae={page:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Inter', 'Space Grotesk', system-ui, sans-serif",padding:20,transition:"background 0.4s ease",position:"relative",overflow:"hidden"},themeBtn:{position:"fixed",top:18,right:18,zIndex:9999,width:40,height:40,borderRadius:"50%",border:"none",cursor:"pointer",fontSize:"1.1rem",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 12px rgba(0,0,0,0.18)",transition:"all 0.2s"},card:{width:"100%",maxWidth:1200,height:720,borderRadius:24,boxShadow:"0 24px 80px rgba(0,0,0,0.18)",position:"relative",overflow:"hidden"},panelBtn:{padding:"10px 32px",borderRadius:999,border:"2px solid rgba(255,255,255,0.85)",background:"transparent",color:"#fff",fontWeight:700,fontSize:"0.9rem",cursor:"pointer",letterSpacing:"0.04em",transition:"all 0.2s"},inputWrap:{position:"relative",width:"100%",marginBottom:13},input:{width:"100%",padding:"13px 44px 13px 18px",borderRadius:12,border:"none",outline:"none",fontSize:"0.93rem",fontFamily:"inherit",transition:"box-shadow 0.2s",boxSizing:"border-box"},inputIcon:{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",opacity:.4,fontSize:"1rem",pointerEvents:"none"},primaryBtn:{width:"100%",padding:"13px",borderRadius:12,border:"none",background:"linear-gradient(135deg, #7b8cde, #5c6bc0)",color:"#fff",fontWeight:800,fontSize:"1rem",cursor:"pointer",letterSpacing:"0.04em",transition:"opacity 0.2s",fontFamily:"inherit",marginBottom:16},dividerRow:{display:"flex",alignItems:"center",gap:12,width:"100%",marginBottom:16},msg:e=>({width:"100%",padding:"10px 14px",borderRadius:10,marginBottom:12,fontSize:"0.83rem",fontWeight:600,background:e?"rgba(239,68,68,0.1)":"rgba(34,197,94,0.1)",color:e?"#dc2626":"#16a34a",border:`1px solid ${e?"rgba(239,68,68,0.25)":"rgba(34,197,94,0.25)"}`,textAlign:"center"})},yu=({isDark:e,clientId:t,onCredential:n,id:r})=>(p.useEffect(()=>{var o,i;if(!t||!((i=(o=window.google)==null?void 0:o.accounts)!=null&&i.id))return;const a=document.getElementById(r);a&&(a.innerHTML="",window.google.accounts.id.renderButton(a,{theme:e?"filled_black":"outline",size:"large",shape:"pill",text:"signin_with",width:260}))},[t,e,r]),s.jsx("div",{id:r,style:{minHeight:44,display:"flex",justifyContent:"center",width:"100%"}}));function Gh(){var M;const e=zt(),t=kn(),{theme:n,toggleTheme:r}=rr(),[a,o]=p.useState(((M=t==null?void 0:t.state)==null?void 0:M.mode)==="register"?"register":"login"),[i,l]=p.useState(""),[u,c]=p.useState(""),[y,d]=p.useState(""),[g,x]=p.useState(""),[S,C]=p.useState(""),[R,h]=p.useState(""),[f,m]=p.useState({text:"",err:!0}),[w,T]=p.useState(!1),[L,z]=p.useState(null),[B,X]=p.useState(!1),$=p.useRef(!1),Q=n==="dark",te=Q?"linear-gradient(135deg,#0a0520,#1a1040)":"linear-gradient(135deg,#dce8f5,#e8effa,#d6e4f7)",ce=Q?"#18122b":"#ffffff",ge=Q?"rgba(255,255,255,0.07)":"#f1f3f9",Re=Q?"#fff":"#0d1f30",se=Q?"#fff":"#0d1f30",A=Q?"rgba(255,255,255,0.45)":"rgba(13,31,48,0.45)",k=Q?"#a78bfa":"#5c6bc0",j=Q?"rgba(255,255,255,0.12)":"rgba(13,31,48,0.12)";p.useEffect(()=>{localStorage.getItem("isi_token")&&e("/")},[e]),p.useEffect(()=>{$.current||($.current=!0,(async()=>{var E,H;try{const Z=await(await fetch("/api/innovation/auth/google/config")).json(),oe=((Z==null?void 0:Z.client_id)||"").trim();if(!oe)return;z(oe);const Be=()=>{var Lt,sn;(sn=(Lt=window.google)==null?void 0:Lt.accounts)!=null&&sn.id&&(window.google.accounts.id.initialize({client_id:oe,callback:Ze=>V(Ze==null?void 0:Ze.credential)}),X(!0))};if((H=(E=window.google)==null?void 0:E.accounts)!=null&&H.id){Be();return}const ke=document.createElement("script");ke.src="https://accounts.google.com/gsi/client",ke.async=!0,ke.defer=!0,ke.onload=Be,document.head.appendChild(ke)}catch{}})())},[]);const P=E=>{try{const H=(E||"").split(".");if(H.length!==3)return{};const G=H[1].replace(/-/g,"+").replace(/_/g,"/");return JSON.parse(window.atob(G+"=".repeat((4-G.length%4)%4)))}catch{return{}}},_=async E=>{if(E==null||E.preventDefault(),m({text:"",err:!0}),!i||!u){m({text:"Please enter email and password.",err:!0});return}T(!0);try{const H=await fetch("/api/innovation/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i,password:u})}),G=await H.json();if(!H.ok){m({text:(G==null?void 0:G.detail)||"Login failed.",err:!0});return}localStorage.setItem("isi_token",G.token),localStorage.setItem("isi_user",JSON.stringify(G.user||{})),m({text:"Login successful! Redirecting…",err:!1}),setTimeout(()=>e("/"),600)}catch{m({text:"Error connecting to server.",err:!0})}finally{T(!1)}},U=async E=>{if(E==null||E.preventDefault(),m({text:"",err:!0}),!y||!g||!S){m({text:"All fields are required.",err:!0});return}if(S!==R){m({text:"Passwords do not match.",err:!0});return}T(!0);try{const H=await fetch("/api/innovation/auth/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:y,email:g,password:S})}),G=await H.json();if(!H.ok){m({text:(G==null?void 0:G.detail)||"Sign-up failed.",err:!0});return}localStorage.setItem("isi_token",G.token),localStorage.setItem("isi_user",JSON.stringify(G.user||{})),m({text:"Account created! Redirecting…",err:!1}),setTimeout(()=>e("/"),600)}catch{m({text:"Error connecting to server.",err:!0})}finally{T(!1)}},V=async E=>{m({text:"Signing in with Google…",err:!1});try{const H=P(E),G=await fetch("/api/innovation/auth/google",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({credential:E,email:H.email,name:H.name,picture:H.picture,google_sub:H.sub,email_verified:H.email_verified})}),Z=await G.json();if(!G.ok){m({text:(Z==null?void 0:Z.detail)||"Google Sign-In failed.",err:!0});return}localStorage.setItem("isi_token",Z.token),localStorage.setItem("isi_user",JSON.stringify(Z.user||{})),m({text:"Signed in successfully! Redirecting…",err:!1}),setTimeout(()=>e("/"),600)}catch{m({text:"Error connecting to server.",err:!0})}},O=E=>{o(E),m({text:"",err:!0})},N=a==="register";return s.jsxs(s.Fragment,{children:[s.jsx("link",{href:"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",rel:"stylesheet"}),s.jsxs("div",{style:{...ae.page,background:te},children:[s.jsxs("div",{style:{...ae.card,background:ce},children:[s.jsxs("div",{style:{position:"absolute",top:0,bottom:0,left:N?"58%":"0%",width:"42%",zIndex:10,transition:"all 0.6s cubic-bezier(0.68, -0.15, 0.265, 1.15)",background:"linear-gradient(145deg, #7b8cde 0%, #5c6bc0 60%, #4a57b5 100%)",borderRadius:N?"120px 24px 24px 120px":"24px 120px 120px 24px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"48px 36px",textAlign:"center",overflow:"hidden"},children:[s.jsx("div",{style:{position:"absolute",top:-40,right:-40,width:180,height:180,borderRadius:"50%",background:"rgba(255,255,255,0.08)",pointerEvents:"none"}}),s.jsx("div",{style:{position:"absolute",bottom:-60,left:-30,width:220,height:220,borderRadius:"50%",background:"rgba(255,255,255,0.06)",pointerEvents:"none"}}),s.jsxs("div",{style:{position:"relative",zIndex:1,width:"100%",transition:"transform 0.5s ease",transform:"translateY(0)"},children:[s.jsx("div",{style:{width:106,height:106,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",boxShadow:"0 4px 20px rgba(0,0,0,0.2)",padding:6},children:s.jsx("img",{src:"/ashoka-emblem.png",alt:"Ashoka Emblem",style:{width:"100%",height:"100%",objectFit:"contain"}})}),s.jsx("p",{style:{color:"rgba(255,255,255,0.6)",fontSize:"0.72rem",fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",marginBottom:10},children:"BJCC Platform"}),s.jsxs("div",{style:{position:"relative",height:80,margin:"0 auto 10px"},children:[s.jsxs("div",{style:{position:"absolute",top:0,left:0,right:0,opacity:N?0:1,pointerEvents:N?"none":"auto",transition:"opacity 0.4s ease",transitionDelay:N?"0s":"0.2s"},children:[s.jsxs("h2",{style:{color:"#fff",fontSize:"clamp(1.4rem,3vw,1.9rem)",fontWeight:800,marginBottom:10,letterSpacing:"-0.5px",lineHeight:1.3},children:["Hello,",`
`,"Welcome!"]}),s.jsx("p",{style:{color:"rgba(255,255,255,0.7)",fontSize:"0.84rem"},children:"Don't have an account?"})]}),s.jsxs("div",{style:{position:"absolute",top:0,left:0,right:0,opacity:N?1:0,pointerEvents:N?"auto":"none",transition:"opacity 0.4s ease",transitionDelay:N?"0.2s":"0s"},children:[s.jsxs("h2",{style:{color:"#fff",fontSize:"clamp(1.4rem,3vw,1.9rem)",fontWeight:800,marginBottom:10,letterSpacing:"-0.5px",lineHeight:1.3},children:["Welcome",`
`,"Back!"]}),s.jsx("p",{style:{color:"rgba(255,255,255,0.7)",fontSize:"0.84rem"},children:"Already have an account?"})]})]}),s.jsx("button",{style:ae.panelBtn,onMouseOver:E=>E.currentTarget.style.background="rgba(255,255,255,0.15)",onMouseOut:E=>E.currentTarget.style.background="transparent",onClick:()=>O(N?"login":"register"),children:N?"Login":"Register"})]})]}),s.jsx("div",{style:{position:"absolute",top:0,bottom:0,left:N?"0%":"42%",width:"58%",zIndex:5,transition:"all 0.6s cubic-bezier(0.68, -0.15, 0.265, 1.15)",background:ce},children:s.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},children:[s.jsxs("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"30px 52px",opacity:N?0:1,pointerEvents:N?"none":"auto",transition:"opacity 0.4s ease",transitionDelay:N?"0s":"0.3s"},children:[s.jsx("h1",{style:{fontSize:"clamp(1.6rem,3vw,2rem)",fontWeight:800,color:se,marginBottom:22,letterSpacing:"-0.5px"},children:"Login"}),!N&&f.text&&s.jsx("div",{style:ae.msg(f.err),children:f.text}),s.jsxs("form",{onSubmit:_,style:{width:"100%"},children:[s.jsxs("div",{style:ae.inputWrap,children:[s.jsx("input",{id:"login-email",type:"email",placeholder:"Username or Email",autoComplete:"email",value:i,onChange:E=>l(E.target.value),style:{...ae.input,background:ge,color:Re},onFocus:E=>E.target.style.boxShadow="0 0 0 3px rgba(92,107,192,0.25)",onBlur:E=>E.target.style.boxShadow="none"}),s.jsx("span",{style:ae.inputIcon,children:"👤"})]}),s.jsxs("div",{style:ae.inputWrap,children:[s.jsx("input",{id:"login-password",type:"password",placeholder:"Password",autoComplete:"current-password",value:u,onChange:E=>c(E.target.value),style:{...ae.input,background:ge,color:Re},onFocus:E=>E.target.style.boxShadow="0 0 0 3px rgba(92,107,192,0.25)",onBlur:E=>E.target.style.boxShadow="none"}),s.jsx("span",{style:ae.inputIcon,children:"🔒"})]}),s.jsx("div",{style:{textAlign:"right",marginBottom:18,marginTop:-4},children:s.jsx("span",{style:{color:k,cursor:"pointer",fontWeight:600,fontSize:"0.8rem"},children:"Forgot Password?"})}),s.jsx("button",{id:"login-submit",type:"submit",disabled:w,style:{...ae.primaryBtn,opacity:w?.7:1},children:w?"Logging in…":"Login"}),s.jsxs("div",{style:ae.dividerRow,children:[s.jsx("div",{style:{flex:1,height:1,background:j}}),s.jsx("span",{style:{color:A,fontSize:"0.78rem"},children:"or login with"}),s.jsx("div",{style:{flex:1,height:1,background:j}})]}),s.jsx("div",{style:{display:"flex",justifyContent:"center",minHeight:44},children:B?s.jsx(yu,{isDark:Q,clientId:L,onCredential:V,id:"google-login-btn"}):s.jsx("span",{style:{color:A,fontSize:"0.82rem",alignSelf:"center"},children:"Loading Google Sign-In…"})})]})]}),s.jsxs("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"20px 44px",opacity:N?1:0,pointerEvents:N?"auto":"none",transition:"opacity 0.4s ease",transitionDelay:N?"0.3s":"0s"},children:[s.jsx("h1",{style:{fontSize:"clamp(1.6rem,3vw,2rem)",fontWeight:800,color:se,marginBottom:16,letterSpacing:"-0.5px"},children:"Create Account"}),N&&f.text&&s.jsx("div",{style:{...ae.msg(f.err),marginBottom:8},children:f.text}),s.jsxs("form",{onSubmit:U,style:{width:"100%"},children:[s.jsxs("div",{style:{display:"flex",gap:10},children:[s.jsxs("div",{style:{...ae.inputWrap,marginBottom:10,flex:1},children:[s.jsx("input",{id:"reg-name",type:"text",placeholder:"Full Name",autoComplete:"name",value:y,onChange:E=>d(E.target.value),style:{...ae.input,padding:"11px 36px 11px 16px",background:ge,color:Re},onFocus:E=>E.target.style.boxShadow="0 0 0 3px rgba(92,107,192,0.25)",onBlur:E=>E.target.style.boxShadow="none"}),s.jsx("span",{style:{...ae.inputIcon,right:12},children:"👤"})]}),s.jsxs("div",{style:{...ae.inputWrap,marginBottom:10,flex:1},children:[s.jsx("input",{id:"reg-email",type:"email",placeholder:"Email Address",autoComplete:"email",value:g,onChange:E=>x(E.target.value),style:{...ae.input,padding:"11px 36px 11px 16px",background:ge,color:Re},onFocus:E=>E.target.style.boxShadow="0 0 0 3px rgba(92,107,192,0.25)",onBlur:E=>E.target.style.boxShadow="none"}),s.jsx("span",{style:{...ae.inputIcon,right:12},children:"✉️"})]})]}),s.jsxs("div",{style:{...ae.inputWrap,marginBottom:10},children:[s.jsx("input",{id:"reg-password",type:"password",placeholder:"Password",autoComplete:"new-password",value:S,onChange:E=>C(E.target.value),style:{...ae.input,padding:"11px 36px 11px 16px",background:ge,color:Re},onFocus:E=>E.target.style.boxShadow="0 0 0 3px rgba(92,107,192,0.25)",onBlur:E=>E.target.style.boxShadow="none"}),s.jsx("span",{style:{...ae.inputIcon,right:12},children:"🔒"})]}),s.jsxs("div",{style:{...ae.inputWrap,marginBottom:12},children:[s.jsx("input",{id:"reg-confirm",type:"password",placeholder:"Confirm Password",autoComplete:"new-password",value:R,onChange:E=>h(E.target.value),style:{...ae.input,padding:"11px 36px 11px 16px",background:ge,color:Re},onFocus:E=>E.target.style.boxShadow="0 0 0 3px rgba(92,107,192,0.25)",onBlur:E=>E.target.style.boxShadow="none"}),s.jsx("span",{style:{...ae.inputIcon,right:12},children:"🔒"})]}),s.jsx("button",{id:"register-submit",type:"submit",disabled:w,style:{...ae.primaryBtn,padding:"11px",marginBottom:12,opacity:w?.7:1},children:w?"Creating account…":"Create Account"}),s.jsxs("div",{style:{...ae.dividerRow,marginBottom:12},children:[s.jsx("div",{style:{flex:1,height:1,background:j}}),s.jsx("span",{style:{color:A,fontSize:"0.78rem"},children:"or register with"}),s.jsx("div",{style:{flex:1,height:1,background:j}})]}),s.jsx("div",{style:{display:"flex",justifyContent:"center",minHeight:44},children:B?s.jsx(yu,{isDark:Q,clientId:L,onCredential:V,id:"google-register-btn"}):s.jsx("span",{style:{color:A,fontSize:"0.82rem",alignSelf:"center"},children:"Loading Google Sign-In…"})})]})]})]})})]}),s.jsx("div",{style:{position:"absolute",bottom:18,left:0,right:0,textAlign:"center",fontSize:"0.72rem",color:Q?"rgba(255,255,255,0.22)":"rgba(13,31,48,0.28)",letterSpacing:"0.06em"},children:"⚖ Bharat Judicial Court Connect · सत्यमेव जयते"})]})]})}function Yh(){const e=zt();return p.useEffect(()=>{e("/login",{replace:!0,state:{mode:"register"}})},[e]),null}function Se(e){const t=document.createElement("div");return t.textContent=String(e??""),t.innerHTML}function Qh(e){let t=e.replace(/\s+/g," ").trim();const n=["CASE CONTEXT & ASSESSMENT HISTORY","CORE LEGAL DISPUTE: THE FTS CHALLENGE","CORE LEGAL DISPUTE","TRIBUNAL'S ANALYSIS & DECISION","TRIBUNAL'S ANALYSIS","FINAL IMPACT & RULING","FINAL IMPACT","AUTHORITATIVE CITATIONS","FACTS OF THE CASE","ISSUES BEYOND THE ASSESSMENT","DECISION OF THE COURT","HELD","JUDGMENT","SUMMARY"],r=n.map(l=>l.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),a=new RegExp(`\\b(${r}|[A-Z][A-Z\\s&:'’/\\-,()]{8,}[A-Z])(?=\\s+[A-Z][a-z]|\\s+[a-z]|\\s+\\d{1,2}\\.\\s+|$)`,"g"),o=t.split(a);let i="";for(let l=0;l<o.length;l++){const u=o[l].trim();if(!u)continue;if(n.includes(u.toUpperCase())||u===u.toUpperCase()&&u.length>=8&&/[A-Z]{3}/.test(u))i+=`<h3 class="sumHeading">${Se(u)}</h3>`;else{const y=/(?=\b\d{1,2}\.\s+|[•\-\u2022]\s+)/g,d=u.split(y);for(const g of d){const x=g.trim();if(x)if(/^\d{1,2}\.\s+/.test(x)){const S=x.match(/^\d{1,2}\./)[0],C=x.replace(/^\d{1,2}\.\s+/,"");i+=`<div class="sumBullet"><span class="sumBulletDot">${Se(S)}</span><span>${Se(C)}</span></div>`}else if(/^[•\-\u2022]\s+/.test(x)){const S=x.replace(/^[•\-\u2022]\s+/,"");i+=`<div class="sumBullet"><span class="sumBulletDot">▸</span><span>${Se(S)}</span></div>`}else i+=`<p class="sumPara">${Se(x)}</p>`}}}return i||`<p class="sumPara">${Se(e)}</p>`}function Kh(e,t=180){const n=e.split(new RegExp("(?<=[.!?।])\\s+")),r=[];let a="";for(const o of n)if((a+" "+o).trim().length<=t)a=(a+" "+o).trim();else if(a&&r.push(a),o.length>t){const i=o.split(/\s+/);let l="";for(const u of i)(l+" "+u).trim().length<=t?l=(l+" "+u).trim():(l&&r.push(l),l=u);a=l}else a=o;return a&&r.push(a),r.filter(Boolean)}let cn=null;function vu(){if(cn){cn.onended=null,cn.onerror=null,cn.pause();try{cn.src=""}catch{}cn=null}}const Wo=["facts","issues","petitioner_arguments","respondent_arguments","analysis_of_law","precedent_analysis","court_reasoning","conclusion"],Ud={facts:"Facts",issues:"Issues",petitioner_arguments:"Petitioner's Arguments",respondent_arguments:"Respondent's Arguments",analysis_of_law:"Analysis of Law",precedent_analysis:"Precedent Analysis",court_reasoning:"Court Reasoning",conclusion:"Conclusion"},Jo={en:Ud,hi:{facts:"तथ्य",issues:"मुद्दे",petitioner_arguments:"याचिकाकर्ता के तर्क",respondent_arguments:"प्रतिवादी के तर्क",analysis_of_law:"कानून का विश्लेषण",precedent_analysis:"पूर्व-निर्णय विश्लेषण",court_reasoning:"न्यायालय का तर्क",conclusion:"निष्कर्ष"},bn:{facts:"তথ্য",issues:"বিষয়সমূহ",petitioner_arguments:"আবেদনকারীর যুক্তি",respondent_arguments:"প্রতিবাদীর যুক্তি",analysis_of_law:"আইনের বিশ্লেষণ",precedent_analysis:"নজির বিশ্লেষণ",court_reasoning:"আদালতের যুক্তি",conclusion:"উপসংহার"},te:{facts:"వాస్తవాలు",issues:"అంశాలు",petitioner_arguments:"పిటిషనర్ వాదనలు",respondent_arguments:"ప్రతివాది వాదనలు",analysis_of_law:"చట్ట విశ్లేషణ",precedent_analysis:"ముందస్తు విశ్లేషణ",court_reasoning:"న్యాయస్థానం తర్కం",conclusion:"తీర్మానం"},mr:{facts:"तथ्य",issues:"मुद्दे",petitioner_arguments:"याचिकाकर्त्याचे युक्तिवाद",respondent_arguments:"प्रतिवादीचे युक्तिवाद",analysis_of_law:"कायद्याचे विश्लेषण",precedent_analysis:"पूर्व-निर्णय विश्लेषण",court_reasoning:"न्यायालयाचे तर्कशास्त्र",conclusion:"निष्कर्ष"},ta:{facts:"உண்மைகள்",issues:"சிக்கல்கள்",petitioner_arguments:"மனுதாரர் வாதங்கள்",respondent_arguments:"பிரதிவாதி வாதங்கள்",analysis_of_law:"சட்ட பகுப்பாய்வு",precedent_analysis:"முன்னுதாரண பகுப்பாய்வு",court_reasoning:"நீதிமன்ற நியாயம்",conclusion:"முடிவு"},gu:{facts:"તથ્ય",issues:"મુદ્દા",petitioner_arguments:"અરજદારની દલીલો",respondent_arguments:"પ્રતિવાદીની દલીલો",analysis_of_law:"કાયદાનું વિશ્લેષણ",precedent_analysis:"દાખલા વિશ્લેષણ",court_reasoning:"અદાલતનું તર્ક",conclusion:"નિષ્કર્ષ"},kn:{facts:"ಸಂಗತಿಗಳು",issues:"ವಿಷಯಗಳು",petitioner_arguments:"ಅರ್ಜಿದಾರರ ವಾದಗಳು",respondent_arguments:"ಪ್ರತಿವಾದಿ ವಾದಗಳು",analysis_of_law:"ಕಾನೂನಿನ ವಿಶ್ಲೇಷಣೆ",precedent_analysis:"ಮುನ್ನಡೆ ವಿಶ್ಲೇಷಣೆ",court_reasoning:"ನ್ಯಾಯಾಲಯದ ತರ್ಕ",conclusion:"ತೀರ್ಮಾನ"},ml:{facts:"വസ്തുതകൾ",issues:"പ്രശ്നങ്ങൾ",petitioner_arguments:"ഹർജിക്കാരന്റെ വാദങ്ങൾ",respondent_arguments:"എതിർകക്ഷിയുടെ വാദങ്ങൾ",analysis_of_law:"നിയമ വിശകലനം",precedent_analysis:"മുൻമാതൃകാ വിശകലനം",court_reasoning:"കോടതി ന്യായം",conclusion:"നിഗമനം"},pa:{facts:"ਤੱਥ",issues:"ਮੁੱਦੇ",petitioner_arguments:"ਪਟੀਸ਼ਨਰ ਦੀਆਂ ਦਲੀਲਾਂ",respondent_arguments:"ਜਵਾਬਦੇਹ ਦੀਆਂ ਦਲੀਲਾਂ",analysis_of_law:"ਕਾਨੂੰਨ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ",precedent_analysis:"ਮਿਸਾਲ ਵਿਸ਼ਲੇਸ਼ਣ",court_reasoning:"ਅਦਾਲਤ ਦੀ ਦਲੀਲ",conclusion:"ਸਿੱਟਾ"},or:{facts:"ତଥ୍ୟ",issues:"ମୁଦ୍ଦା",petitioner_arguments:"ଆବେଦନକାରୀଙ୍କ ଯୁକ୍ତି",respondent_arguments:"ପ୍ରତିବାଦୀଙ୍କ ଯୁକ୍ତି",analysis_of_law:"ଆଇନର ବିଶ୍ଳେଷଣ",precedent_analysis:"ପୂର୍ବ ନଜୀର ବିଶ୍ଳେଷଣ",court_reasoning:"ଆଦାଲତର ଯୁକ୍ତି",conclusion:"ନିଷ୍କର୍ଷ"},as:{facts:"তথ্য",issues:"বিষয়সমূহ",petitioner_arguments:"আবেদনকাৰীৰ যুক্তি",respondent_arguments:"প্ৰতিবাদীৰ যুক্তি",analysis_of_law:"আইনৰ বিশ্লেষণ",precedent_analysis:"নজিৰ বিশ্লেষণ",court_reasoning:"আদালতৰ যুক্তি",conclusion:"সিদ্ধান্ত"},mai:{facts:"तथ्य",issues:"मुद्दा",petitioner_arguments:"याचिकाकर्ता केर तर्क",respondent_arguments:"प्रतिवादी केर तर्क",analysis_of_law:"कानून केर विश्लेषण",precedent_analysis:"पूर्व-निर्णय विश्लेषण",court_reasoning:"अदालत केर तर्क",conclusion:"निष्कर्ष"},sa:{facts:"तथ्यानि",issues:"विषयाः",petitioner_arguments:"अभियोक्तुः तर्काः",respondent_arguments:"प्रत्यर्थिनः तर्काः",analysis_of_law:"विधेः विश्लेषणम्",precedent_analysis:"पूर्वनिर्णय विश्लेषणम्",court_reasoning:"न्यायालयस्य तर्कः",conclusion:"निष्कर्षः"},sd:{facts:"حقيقتون",issues:"مسئلا",petitioner_arguments:"درخواست ڏيندڙ جا دلائل",respondent_arguments:"جواب ڏيندڙ جا دلائل",analysis_of_law:"قانون جو تجزيو",precedent_analysis:"نظير جو تجزيو",court_reasoning:"عدالت جو استدلال",conclusion:"نتيجو"},ne:{facts:"तथ्यहरू",issues:"मुद्दाहरू",petitioner_arguments:"निवेदकका तर्कहरू",respondent_arguments:"प्रतिवादीका तर्कहरू",analysis_of_law:"कानूनको विश्लेषण",precedent_analysis:"मिसाल विश्लेषण",court_reasoning:"अदालतको तर्क",conclusion:"निष्कर्ष"},doi:{facts:"तथ्य",issues:"मसले",petitioner_arguments:"याचिकाकर्ता दे तर्क",respondent_arguments:"प्रतिवादी दे तर्क",analysis_of_law:"कानून दा विश्लेषण",precedent_analysis:"पूर्व-निर्णय विश्लेषण",court_reasoning:"अदालत दा तर्क",conclusion:"निष्कर्ष"},kok:{facts:"तथ्य",issues:"मुद्दे",petitioner_arguments:"अर्जदाराचे युक्तिवाद",respondent_arguments:"प्रतिवादीचे युक्तिवाद",analysis_of_law:"कायद्याचे विश्लेषण",precedent_analysis:"पूर्वनिर्णय विश्लेषण",court_reasoning:"न्यायालयाचे तर्क",conclusion:"निष्कर्ष"},brx:{facts:"जानाय",issues:"सोमोन्दो",petitioner_arguments:"बिनायनायारिनि गोरोबथा",respondent_arguments:"फिनजाबनायारिनि गोरोबथा",analysis_of_law:"कानूनआ बिजिरनाय",precedent_analysis:"सिगांनि बिजिरनाय",court_reasoning:"बिसारसालिआ गोरोबथा",conclusion:"जोबथा"},mni:{facts:"ফেক্ট",issues:"ইসু",petitioner_arguments:"পিটিশনারগী ৱাফম",respondent_arguments:"রেস্পন্দেন্টকী ৱাফম",analysis_of_law:"আইনগী এনালিসিস",precedent_analysis:"প্রিসিডেন্ট এনালিসিস",court_reasoning:"কোর্টকী রিজনিং",conclusion:"কনক্লুজন"},ur:{facts:"حقائق",issues:"مسائل",petitioner_arguments:"درخواست گزار کے دلائل",respondent_arguments:"جواب دہندہ کے دلائل",analysis_of_law:"قانون کا تجزیہ",precedent_analysis:"نظیر کا تجزیہ",court_reasoning:"عدالت کی دلیل",conclusion:"نتیجہ"},ks:{facts:"حقیقت",issues:"مسئلہ",petitioner_arguments:"عرضی دارن ہند دلائل",respondent_arguments:"جواب دہندگان ہند دلائل",analysis_of_law:"قانونک تجزیہ",precedent_analysis:"اگوک تجزیہ",court_reasoning:"عدالتی استدلال",conclusion:"نتیجہ"}},Xh={facts:"rgba(59, 130, 246, 0.6)",issues:"rgba(168, 85, 247, 0.6)",petitioner_arguments:"rgba(236, 72, 153, 0.6)",respondent_arguments:"rgba(245, 158, 11, 0.6)",analysis_of_law:"rgba(16, 185, 129, 0.6)",precedent_analysis:"rgba(99, 102, 241, 0.6)",court_reasoning:"rgba(14, 165, 233, 0.6)",conclusion:"rgba(34, 197, 94, 0.6)"};function Wn(e){const t=String(e||"");let n=t;if(typeof document<"u"){const r=document.createElement("textarea");r.innerHTML=t,n=r.value}return n.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()}function $d(e,t=8){const n=Wn(e).split(new RegExp("(?<=[.!?])\\s+")).map(o=>o.trim()).filter(Boolean),r=new Set,a=[];for(const o of n){const i=o.toLowerCase();if(!(i.length<25||r.has(i))&&(r.add(i),a.push(o),a.length>=t))break}return a.join(" ")}function Zh(e){return $d(e,10).split(new RegExp("(?<=[.!?])\\s+")).map(n=>n.trim()).filter(n=>n.length>30).slice(0,6)}function eg(e){const t=Wn((e==null?void 0:e.full_summary)||(e==null?void 0:e.summary)||""),n=Array.isArray(e==null?void 0:e.key_points)?e.key_points.map(u=>Wn(u)).filter(Boolean):[],r=Array.isArray(e==null?void 0:e.acts)?e.acts.filter(Boolean):[],a=Array.isArray(e==null?void 0:e.sections)?e.sections.filter(Boolean):[],o=Array.isArray(e==null?void 0:e.citations)?e.citations.filter(Boolean):[],i=t.split(new RegExp("(?<=[.!?])\\s+")).filter(Boolean),l=(u,c)=>i.slice(Math.floor(i.length*u),Math.floor(i.length*c)).join(" ");return{facts:l(0,.25)||n[0]||t||"Facts extraction in progress.",issues:l(.25,.4)||n[1]||"Core legal issues inferred from text.",petitioner_arguments:n[2]||"Petitioner arguments discussed in judgment text.",respondent_arguments:n[3]||"Respondent arguments discussed in judgment text.",analysis_of_law:r.length||a.length?`Relevant Acts: ${r.join(", ")||"N/A"}. Sections: ${a.join(", ")||"N/A"}`:l(.4,.7)||"Legal analysis summarized from content.",precedent_analysis:o.length>0?`Citations: ${o.join(" · ")}`:n[4]||"Precedent discussion available in full text.",court_reasoning:l(.7,.9)||n.slice(1,4).join(" ")||t,conclusion:i.slice(-3).join(" ")||n[n.length-1]||t}}function $i(e,t){const n=e||{},r=Wn((n==null?void 0:n.summary)||""),a=Wn((n==null?void 0:n.full_summary)||(n==null?void 0:n.summary)||""),o=`${a} ${r}`.trim(),i=$d(o,10)||r||a,l=Zh(o),u=n!=null&&n.judgment_sections&&Object.keys(n.judgment_sections).length>0?n.judgment_sections:eg({...n,summary:i,full_summary:a});return{id:(n==null?void 0:n.id)||t||"UNKNOWN-DOC",title:(n==null?void 0:n.title)||"Judicial document",parties:(n==null?void 0:n.parties)||"",court:(n==null?void 0:n.court)||"Unknown Court",date:(n==null?void 0:n.date)||"N/A",summary:i,full_summary:a||i,key_points:Array.isArray(n==null?void 0:n.key_points)&&n.key_points.length?n.key_points.map(c=>Wn(c)).filter(Boolean):l,acts:Array.isArray(n==null?void 0:n.acts)?n.acts:[],sections:Array.isArray(n==null?void 0:n.sections)?n.sections:[],citations:Array.isArray(n==null?void 0:n.citations)?n.citations:[],publication_url:(n==null?void 0:n.publication_url)||"",official_source:(n==null?void 0:n.official_source)||"",judgment_sections:u||{}}}async function tg(e,t){const n=e||{},r=String(n.publication_url||""),a=(n==null?void 0:n.judgment_sections)&&Object.keys(n.judgment_sections||{}).length>0,o=String(n.summary||""),i=!o||o.length<260||o.includes("&#x")||o.toLowerCase().includes("recent judgment");if(!r.includes("indiankanoon.org")||a&&!i)return n;try{const l=await fetch(`/api/innovation/kanoon/extract?url=${encodeURIComponent(r)}`,{headers:t?{Authorization:`Bearer ${t}`}:{}});if(!l.ok)return n;const u=await l.json();return $i({...n,title:(u==null?void 0:u.title)||n.title,summary:(u==null?void 0:u.summary)||n.summary,full_summary:(u==null?void 0:u.full_summary)||n.full_summary||n.summary,key_points:Array.isArray(u==null?void 0:u.key_points)&&u.key_points.length?u.key_points:n.key_points,acts:Array.isArray(u==null?void 0:u.acts)&&u.acts.length?u.acts:n.acts,sections:Array.isArray(u==null?void 0:u.sections)&&u.sections.length?u.sections:n.sections,citations:Array.isArray(u==null?void 0:u.citations)&&u.citations.length?u.citations:n.citations,judgment_sections:u!=null&&u.judgment_sections&&Object.keys(u.judgment_sections).length?u.judgment_sections:n.judgment_sections,official_source:(u==null?void 0:u.official_source)||n.official_source},n.id)}catch{return n}}const Wd={viewerHdr:"Judicial Document Viewer",backBtn:"Back to Dashboard",summary:"Summary",keyPoints:"Key Points",legalActs:"Legal Acts",sections:"Key Sections",citations:"Citations",publication:"Official Publication",openPub:"Open publication",speakBtn:"Speak summary",stopBtn:"Stop speaking",loadingAudio:"Loading audio...",fetching:"Fetching Case Details...",back:"Go back",demo:"Use Demo Login",selectParts:"Select the following parts of the judgment",getPdf:"Get in PDF",showAll:"Show All",clearAll:"Clear All",noSections:"Judgment sections not available for this document.",chooseLang:"Choose Language:",caseStudy:"Case Study",navigation:"Navigation"},St={en:Wd,hi:{viewerHdr:"न्यायिक दस्तावेज दर्शक",backBtn:"डैशबोर्ड पर वापस जाएं",summary:"सारांश",keyPoints:"मुख्य बिंदु",legalActs:"कानूनी अधिनियम",sections:"मुख्य धाराएं",citations:"उद्धरण",publication:"आधिकारिक प्रकाशन",openPub:"प्रकाशन खोलें",speakBtn:"सारांश बोलें",stopBtn:"बोलना बंद करें",loadingAudio:"ऑडियो लोड हो रहा है...",fetching:"मामले के विवरण प्राप्त किए जा रहे हैं...",back:"वापस जाएं",demo:"डेमो लॉगिन",selectParts:"निर्णय के भागों का चयन करें",getPdf:"PDF में प्राप्त करें",showAll:"सभी दिखाएं",clearAll:"सभी हटाएं",noSections:"निर्णय अनुभाग उपलब्ध नहीं हैं।",chooseLang:"भाषा चुनें:",caseStudy:"केस अध्ययन",navigation:"नेविगेशन"},bn:{viewerHdr:"বিচারিক নথি দর্শক",backBtn:"ড্যাশবোর্ডে ফিরুন",summary:"সারসংক্ষেপ",keyPoints:"মূল বিষয়",legalActs:"আইনি অ্যাক্ট",sections:"মূল ধারা",citations:"উদ্ধৃতি",publication:"সরকারি প্রকাশনা",openPub:"প্রকাশনা খুলুন",speakBtn:"সারসংক্ষেপ বলুন",stopBtn:"বলা বন্ধ করুন",loadingAudio:"অডিও লোড হচ্ছে...",fetching:"মামলার বিবরণ আনা হচ্ছে...",back:"ফিরে যান",getPdf:"PDF পান",showAll:"সব দেখান",clearAll:"সব মুছুন",noSections:"এই নথির জন্য বিভাগ উপলব্ধ নেই।",chooseLang:"ভাষা চয়ন:",caseStudy:"কেস স্টাডি",navigation:"নেভিগেশন"},te:{viewerHdr:"న్యాయ పత్ర వీక్షకం",backBtn:"డాష్‌బోర్డ్‌కు తిరిగి",summary:"సారాంశం",keyPoints:"కీలక అంశాలు",legalActs:"న్యాయ చట్టాలు",sections:"కీలక సెక్షన్లు",citations:"ఉల్లేఖనలు",speakBtn:"సారాంశం చెప్పండి",stopBtn:"మాట్లాడడం ఆపు",fetching:"కేసు వివరాలు తెస్తోంది...",back:"వెనక్కి",getPdf:"PDF పొందండి",showAll:"అన్నీ చూపించు",clearAll:"అన్నీ తొలగించు",chooseLang:"భాష ఎంచుకోండి:",caseStudy:"కేస్ స్టడీ",navigation:"నావిగేషన్"},mr:{viewerHdr:"न्यायिक दस्तऐवज दर्शक",backBtn:"डॅशबोर्डवर परत",summary:"सारांश",keyPoints:"मुख्य मुद्दे",legalActs:"कायदेशीर कायदे",sections:"मुख्य कलम",citations:"उद्धरण",speakBtn:"सारांश बोला",stopBtn:"बोलणे थांबवा",fetching:"प्रकरण तपशील आणत आहे...",back:"परत जा",getPdf:"PDF मिळवा",showAll:"सर्व दर्शवा",clearAll:"सर्व हटवा",chooseLang:"भाषा निवडा:",caseStudy:"केस अभ्यास",navigation:"मार्गदर्शन"},ta:{viewerHdr:"நீதித்துறை ஆவண காட்சி",backBtn:"டாஷ்போர்டுக்கு",summary:"சுருக்கம்",keyPoints:"முக்கிய அம்சங்கள்",legalActs:"சட்ட நடவடிக்கைகள்",sections:"முக்கிய பிரிவுகள்",citations:"மேற்கோள்கள்",speakBtn:"சுருக்கம் பேசு",stopBtn:"பேச்சை நிறுத்து",fetching:"வழக்கு விவரங்கள் பெறப்படுகிறது...",back:"பின் செல்",getPdf:"PDF பெறு",showAll:"அனைத்தும் காட்டு",clearAll:"அனைத்தும் அழி",chooseLang:"மொழியைத் தேர்ந்தெடு:",caseStudy:"வழக்கு ஆய்வு",navigation:"வழிசெலுத்தல்"},gu:{viewerHdr:"ન્યાયિક દસ્તાવેજ દર્શક",backBtn:"ડેશબોર્ડ પર પાછા",summary:"સારાંશ",keyPoints:"મુખ્ય મુદ્દા",speakBtn:"સારાંશ બોલો",stopBtn:"બોલવાનું બંધ કરો",fetching:"કેસ વિગતો મેળવી રહ્યા છે...",back:"પાછા જાઓ",getPdf:"PDF મેળવો",showAll:"બધું જુઓ",clearAll:"બધું દૂર કરો",chooseLang:"ભાષા પસંદ કરો:",caseStudy:"કેસ અભ્યાસ",navigation:"નેવિગેશન"},kn:{viewerHdr:"ನ್ಯಾಯಾಂಗ ಡಾಕ್ಯುಮೆಂಟ್ ವೀವರ್",backBtn:"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",summary:"ಸಾರಾಂಶ",keyPoints:"ಪ್ರಮುಖ ಅಂಶಗಳು",speakBtn:"ಸಾರಾಂಶ ಹೇಳಿ",stopBtn:"ಮಾತನಾಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ",fetching:"ಪ್ರಕರಣ ವಿವರ ತರುತ್ತಿದೆ...",back:"ಹಿಂದೆ ಹೋಗಿ",getPdf:"PDF ಪಡೆಯಿರಿ",showAll:"ಎಲ್ಲಾ ತೋರಿಸಿ",clearAll:"ಎಲ್ಲಾ ತೆಗೆಯಿರಿ",chooseLang:"ಭಾಷೆ ಆಯ್ಕೆ:",caseStudy:"ಕೇಸ್ ಸ್ಟಡಿ",navigation:"ನ್ಯಾವಿಗೇಶನ್"},ml:{viewerHdr:"ജുഡീഷ്യർ ഡോക്യുമെന്റ് വ്യൂവർ",backBtn:"ഡാഷ്‌ബോർഡിലേക്ക്",summary:"സംഗ്രഹം",keyPoints:"പ്രധാന കാര്യങ്ങൾ",speakBtn:"സംഗ്രഹം സംസാരിക്കുക",stopBtn:"സംസാരം നിർത്തുക",fetching:"കേസ് വിവരങ്ങൾ...",back:"തിരിച്ചു പോകൂ",getPdf:"PDF ലഭിക്കുക",showAll:"എല്ലാം കാണിക്കുക",clearAll:"എല്ലാം മായ്‌ക്കുക",chooseLang:"ഭാഷ തിരഞ്ഞെടുക്കുക:",caseStudy:"കേസ് പഠനം",navigation:"നാവിഗേഷൻ"},pa:{viewerHdr:"ਨਿਆਂਇਕ ਦਸਤਾਵੇਜ਼ ਵਿਊਅਰ",backBtn:"ਡੈਸ਼ਬੋਰਡ ਤੇ ਵਾਪਸ",summary:"ਸਾਰ",keyPoints:"ਮੁੱਖ ਨੁਕਤੇ",speakBtn:"ਸਾਰ ਬੋਲੋ",stopBtn:"ਬੋਲਣਾ ਬੰਦ ਕਰੋ",fetching:"ਕੇਸ ਵੇਰਵੇ ਮਿਲ ਰਹੇ ਹਨ...",back:"ਵਾਪਸ ਜਾਓ",getPdf:"PDF ਪ੍ਰਾਪਤ ਕਰੋ",showAll:"ਸਭ ਦਿਖਾਓ",clearAll:"ਸਭ ਹਟਾਓ",chooseLang:"ਭਾਸ਼ਾ ਚੁਣੋ:",caseStudy:"ਕੇਸ ਅਧਿਐਨ",navigation:"ਨੈਵੀਗੇਸ਼ਨ"},or:{viewerHdr:"ନ୍ୟାୟିକ ଡକ୍ୟୁମେଣ୍ଟ ଭିୟୁଅର",backBtn:"ଡ୍ୟାସବୋର୍ଡକୁ ଫେରନ୍ତୁ",summary:"ସାରାଂଶ",keyPoints:"ମୁଖ୍ୟ ବିଷୟ",speakBtn:"ସାରାଂଶ କୁହନ୍ତୁ",stopBtn:"କହିବା ବନ୍ଦ କରନ୍ତୁ",fetching:"ମାମଲା ବିବରଣୀ ଆଣୁଛି...",back:"ପଛକୁ ଯାଆନ୍ତୁ",getPdf:"PDF ପାଆନ୍ତୁ",showAll:"ସବୁ ଦେଖନ୍ତୁ",clearAll:"ସବୁ ହଟାନ୍ତୁ",chooseLang:"ଭାଷା ବାଛନ୍ତୁ:",caseStudy:"କେସ ଅଧ୍ୟୟନ",navigation:"ନାବିଗେସନ"},as:{viewerHdr:"ন্যায়িক দস্তাবেজ দৰ্শক",backBtn:"ডেচব'ৰ্ডলৈ ঘূৰি যাওক",summary:"সাৰাংশ",speakBtn:"সাৰাংশ কওক",stopBtn:"ক'বলৈ বন্ধ কৰক",fetching:"গোচৰৰ বিৱৰণ আনি আছে...",back:"পুনৰ যাওক",getPdf:"PDF পাওক",showAll:"সকলো দেখুৱাওক",chooseLang:"ভাষা বাছনি কৰক:",caseStudy:"কেচ অধ্যয়ন",navigation:"নেভিগেশ্বন"},mai:{backBtn:"डैशबोर्ड पर वापस जाउ",summary:"सारांश",speakBtn:"सारांश बोलू",fetching:"मामला केर विवरण अनल जा रहल अछि...",back:"वापस जाउ",getPdf:"PDF मे लिअ",showAll:"सबटा देखाउ",chooseLang:"भाषा चुनू:",caseStudy:"केस अध्ययन",navigation:"नेविगेशन"},sa:{backBtn:"डैशबोर्ड् प्रति",summary:"सारांशम्",speakBtn:"सारांशं वदतु",fetching:"प्रकरणस्य विवरणं आनयति...",back:"पुनः गच्छतु",showAll:"सर्वं दर्शयतु",chooseLang:"भाषां वृणोतु:",caseStudy:"प्रकरण अध्ययनम्",navigation:"दिशानिर्देशः"},sd:{backBtn:"ڊيش بورڊ ڏانهن واپس وڃو",summary:"خلاصو",speakBtn:"خلاصو ٻڌايو",fetching:"ڪيس جا تفصيل آڻي پيا آهن...",back:"واپس وڃو",showAll:"سڀ ڏيکاريو",chooseLang:"ٻولي چونيو:",caseStudy:"ڪيس اسٽڊي"},ne:{backBtn:"ड्यासबोर्डमा फर्कनुहोस्",summary:"सारांश",speakBtn:"सारांश बोल्नुहोस्",fetching:"मुद्दा विवरण ल्याउँदैछ...",back:"पछाडि जानुहोस्",getPdf:"PDF पाउनुहोस्",showAll:"सबै देखाउनुहोस्",chooseLang:"भाषा छान्नुहोस्:",caseStudy:"केस अध्ययन",navigation:"नेभिगेसन"},doi:{viewerHdr:"न्यायिक दस्तावेज दर्शक",backBtn:"डैशबोर्ड पर वापस जाओ",summary:"सारांश",keyPoints:"खास नुक्ते",legalActs:"कानूनी नियम",sections:"मुख्य धाराएं",citations:"उद्धरण",publication:"आधिकारिक प्रकाशन",openPub:"प्रकाशन खोलो",speakBtn:"सारांश बोलो",stopBtn:"बोलना बंद करो",loadingAudio:"ऑडियो लोड होआ करा दा है...",fetching:"मामले दी जानकारी लीती जा करा दी है...",back:"वापस जाओ",selectParts:"निर्णय दे एह हिस्से चुणो",getPdf:"PDF च लओ",showAll:"सभैं दिखाओ",clearAll:"सभ हटाओ",noSections:"एस दस्तावेज लिए निर्णय अनुभाग उपलब्ध नै ने।",chooseLang:"बोली चुणो:",caseStudy:"केस अध्ययन",navigation:"नेविगेशन"},kok:{backBtn:"डॅशबोर्डाक परतात",summary:"सारांश",speakBtn:"सारांश सांगात",fetching:"प्रकरण तपशील हाडटा...",back:"परतात",showAll:"सगळें दाखयात",chooseLang:"भाशा वेंचात:",caseStudy:"केस अभ्यास"},brx:{backBtn:"डेसबर्डाव थांनाय",summary:"सारांश",speakBtn:"सारांश राव",fetching:"केस जानाय आबगासिनो दं...",back:"थांनाय",showAll:"गासैबो दिन्थि",chooseLang:"रावखौ सायख:",caseStudy:"केस बिजिरनाय"},mni:{backBtn:"ডেশবোর্দদা হনবিরক্কদবা",summary:"সংখ্যেপ",speakBtn:"সংখ্যেপ ৱাউ",fetching:"কেসকী তফসিল পুরকপা...",back:"হনবিরক্কউ",showAll:"পুম্নমক উৎপা",chooseLang:"লোলগী খনবা:",caseStudy:"কেস ষ্টদি"},ur:{viewerHdr:"عدالتی دستاویز دیکھنے والا",backBtn:"ڈیش بورڈ پر واپس جائیں",summary:"خلاصہ",keyPoints:"اہم نکات",legalActs:"قانونی ایکٹ",sections:"اہم دفعات",citations:"حوالہ جات",publication:"سرکاری اشاعت",openPub:"اشاعت کھولیں",speakBtn:"خلاصہ بولیں",stopBtn:"بولنا بند کریں",loadingAudio:"آڈیو لوڈ ہو رہا ہے...",fetching:"کیس کی تفصیلات لائی جا رہی ہیں...",back:"واپس جائیں",selectParts:"فیصلے کے حصوں کو منتخب کریں",getPdf:"پی ڈی ایف میں حاصل کریں",showAll:"سب دکھائیں",clearAll:"سب ہٹائیں",noSections:"فیصلے کے حصے دستیاب نہیں۔",chooseLang:"زبان منتخب کریں:",caseStudy:"کیس اسٹڈی",navigation:"نیویگیشن"},ks:{viewerHdr:"عدالتی دستاویز وچھن وٲل",backBtn:"ڈیش بورڈس پؠٹھ واپس",summary:"خلاصہ",keyPoints:"اہم نکتہٕ",legalActs:"قانونی ایکٹ",sections:"اہم دفعات",citations:"حوالہٕ",speakBtn:"خلاصہ بولیو",stopBtn:"بولن بند کریو",loadingAudio:"آڈیو لوڈ گژھان...",fetching:"کیسچ تفصیلات یوان...",back:"واپس گژھیو",selectParts:"فیصلک حصہٕ منتخب کریو",getPdf:"پی ڈی ایف منز حٲصل کریو",showAll:"سٲری دکھٲویو",clearAll:"سٲری ہٹٲویو",noSections:"حصہٕ دستیاب نہٕ.",chooseLang:"زوان ژارِو:",caseStudy:"کیس اسٹڈی",navigation:"نیویگیشن"}};function ng(){const[e]=Ph(),t=e.get("id"),n=zt(),{theme:r,toggleTheme:a}=rr(),[o,i]=p.useState(!0),[l,u]=p.useState(""),[c,y]=p.useState(null),[d,g]=p.useState("en"),[x,S]=p.useState(!1),C=p.useRef(!1),[R,h]=p.useState(null),f=p.useRef(null),[m,w]=p.useState("Speak summary"),T=p.useRef(null),L=p.useRef(null),[z,B]=p.useState("case-study"),X=p.useRef({}),[$,Q]=p.useState("Account"),[te,ce]=p.useState(!1),ge=p.useRef(null);p.useEffect(()=>{if(!te)return;const O=N=>{ge.current&&!ge.current.contains(N.target)&&ce(!1)};return document.addEventListener("mousedown",O),()=>document.removeEventListener("mousedown",O)},[te]),p.useEffect(()=>{const O=localStorage.getItem("isi_token")||"";(async()=>{var N,M;if(O)try{const E=await fetch("/api/innovation/auth/me",{headers:{Authorization:`Bearer ${O}`}});if(E.ok){const H=await E.json(),G=((N=H==null?void 0:H.user)==null?void 0:N.name)||((M=H==null?void 0:H.user)==null?void 0:M.email);G&&Q(G)}else E.status===401&&localStorage.removeItem("isi_token")}catch{}})()},[]);const Re=p.useCallback(O=>{if(!localStorage.getItem("isi_token"))return;O.preventDefault();let M={};try{M=JSON.parse(localStorage.getItem("isi_user")||"{}")}catch{M={}}const E=((M==null?void 0:M.name)||(M==null?void 0:M.email)||"Account").toString();window.confirm(`Logged in as: ${E}

Press OK to logout.`)&&(localStorage.removeItem("isi_token"),localStorage.removeItem("isi_user"),n("/signup"))},[n]);p.useEffect(()=>{var O;C.current&&(T.current&&T.current(),L.current&&(L.current.pause(),L.current.src="",L.current=null),C.current=!1,f.current=null,S(!1),h(null)),w(((O=St[d])==null?void 0:O.speakBtn)||St.en.speakBtn)},[d]),p.useEffect(()=>{if(!localStorage.getItem("isi_token")){n("/signup");return}j()},[t,d]),p.useEffect(()=>()=>{T.current&&T.current(),L.current&&(L.current.pause(),L.current.src="")},[]);const se={en:"English",hi:"हिंदी",bn:"বাংলা",te:"తెలుగు",mr:"मराठी",ta:"தமிழ்",gu:"ગુજરાતી",kn:"ಕನ್ನಡ",ml:"മലയാളം",pa:"ਪੰਜਾਬੀ",or:"ଓଡ଼ିଆ",as:"অসমীয়া",mai:"मैथिली",sa:"संस्कृत",sd:"سندھی",ne:"नेपाली",doi:"डोगरी",kok:"कोंकणी",brx:"बोडो",mni:"মৈতৈলোন্",ur:"اُردُو",ks:"کٲشُر"},[A,k]=p.useState(!1),j=async()=>{const O=d;if(!t){u("Error: No case ID provided."),i(!1);return}const N=`isi_case_${t}_${O}`,M=sessionStorage.getItem(N);if(M)try{y(JSON.parse(M)),u(""),i(!1),k(!1);return}catch{}c&&O!=="en"?k(!0):i(!0),u("");try{const E=localStorage.getItem("isi_token"),H=await fetch(`/api/innovation/judicial/${encodeURIComponent(t)}?lang=${encodeURIComponent(O)}`,{headers:E?{Authorization:`Bearer ${E}`}:{}});if(H.status===401){localStorage.removeItem("isi_token"),n("/login?msg=Session+expired.+Please+login+again.");return}const G=await H.json();if(G.detail){const Z=sessionStorage.getItem(`isi_case_${t}_en`);if(Z)try{y(JSON.parse(Z)),u("");return}catch{}u(G.detail)}else{const Z=$i(G,t),oe=O==="en"?await tg(Z,E||""):Z;try{sessionStorage.setItem(N,JSON.stringify(oe))}catch{}y(oe),O==="en"&&["hi","ur","bn"].forEach(Be=>{sessionStorage.getItem(`isi_case_${t}_${Be}`)||fetch(`/api/innovation/judicial/${encodeURIComponent(t)}?lang=${encodeURIComponent(Be)}`,{headers:E?{Authorization:`Bearer ${E}`}:{}}).then(ke=>ke.ok?ke.json():null).then(ke=>{if(ke&&!ke.detail)try{sessionStorage.setItem(`isi_case_${t}_${Be}`,JSON.stringify($i(ke,t)))}catch{}}).catch(()=>{})})}}catch(E){u(E.message)}finally{i(!1),k(!1)}};p.useCallback(()=>{window.scrollTo({top:0,behavior:"smooth"})},[]),p.useCallback(()=>{if(!c)return;const O=c.judgment_sections||{},N=Jo[d]||Jo.en,M=St[d]||St.en,E=z!=="all"&&z!=="case-study"?Wo.filter(Z=>Z===z&&O[Z]):Wo.filter(Z=>O[Z]);let H=`
      <div style="font-family:'Segoe UI','DM Sans',Arial,sans-serif; max-width:800px; margin:0 auto; padding:40px 30px; color:#1a1a2e;">
        <div style="text-align:center; border-bottom:3px double #1a1a2e; padding-bottom:20px; margin-bottom:30px;">
          <h1 style="margin:0; font-size:22px; color:#1a1a2e;">${Se(c.title)}</h1>
          <p style="margin:6px 0 0; font-size:14px; color:#555;">${Se(c.parties)}</p>
          <p style="margin:4px 0 0; font-size:13px; color:#777;">${Se(c.court)} · ${Se(c.date)} · ${Se(c.id)}</p>
        </div>
    `;H+=`
      <div style="margin-bottom:24px;">
        <h2 style="font-size:16px; color:#1a1a2e; border-bottom:1px solid #ddd; padding-bottom:6px;">${Se(M.summary)}</h2>
        <p style="font-size:13px; line-height:1.7; color:#333;">${Se(c.summary||"")}</p>
      </div>
    `,c.key_points&&c.key_points.length>0&&(H+=`<div style="margin-bottom:24px;"><h2 style="font-size:16px; color:#1a1a2e; border-bottom:1px solid #ddd; padding-bottom:6px;">${Se(M.keyPoints)}</h2><ul style="font-size:13px; line-height:1.7; color:#333; padding-left:20px;">`,c.key_points.forEach(Z=>{H+=`<li style="margin-bottom:6px;">${Se(Z)}</li>`}),H+="</ul></div>"),E.forEach(Z=>{const oe=N[Z]||Z,Be=O[Z];H+=`
        <div style="margin-bottom:24px; border-left:4px solid ${Xh[Z]||"#3d9fd9"}; padding-left:14px;">
          <h2 style="font-size:16px; color:#1a1a2e; margin:0 0 8px;">${Se(oe)}</h2>
          <p style="font-size:13px; line-height:1.7; color:#333; white-space:pre-wrap;">${Se(Be)}</p>
        </div>
      `}),c.citations&&c.citations.length>0&&(H+=`<div style="margin-top:30px; border-top:1px solid #ddd; padding-top:14px;"><h2 style="font-size:16px; color:#1a1a2e;">${Se(M.citations)}</h2><p style="font-size:12px; color:#555;">${Se(c.citations.join(" · "))}</p></div>`),H+=`
      <div style="margin-top:40px; border-top:2px solid #1a1a2e; padding-top:10px; text-align:center; font-size:11px; color:#999;">
        Generated by Bharat Judicial Court Connect · ${new Date().toLocaleDateString("en-IN")}
      </div>
    </div>`;const G=window.open("","_blank");if(!G){alert("Please allow pop-ups to generate PDF.");return}G.document.write(`<!DOCTYPE html><html><head><title>${Se(c.title)} - Judgment</title><style>@page{margin:20mm 15mm;}body{margin:0;}</style></head><body>${H}</body></html>`),G.document.close(),setTimeout(()=>{G.print()},400)},[c,z,d]);const P=p.useCallback((O,N="summary")=>{if(!c)return;const M=St[d]||St.en,E=()=>{vu(),L.current&&(L.current=null),C.current=!1,f.current=null,S(!1),h(null),w((St[d]||St.en).speakBtn||"Speak")};if(C.current&&f.current===N){T.current&&T.current(),E();return}C.current&&(T.current&&T.current(),E());const H=(O||"").replace(/[#*•▸◆→]/g,"").replace(/<[^>]*>/g,"").replace(/\n+/g,". ").replace(/\.{2,}/g,".").replace(/\s+/g," ").trim();if(!H)return;const G=Kh(H,180);if(!G.length)return;C.current=!0,f.current=N,S(!0),h(N),w(M.stopBtn||"Stop speaking");let Z=0,oe=!1;T.current=()=>{oe=!0};const Be=()=>{if(vu(),oe||Z>=G.length){oe||E();return}const ke=G[Z++],Lt=localStorage.getItem("isi_token")||"",sn=`/api/innovation/tts?lang=${encodeURIComponent(d)}&text=${encodeURIComponent(ke)}&token=${encodeURIComponent(Lt)}`,Ze=new Audio;cn=Ze,L.current=Ze,Ze.onended=()=>{oe||Be()},Ze.onerror=()=>{oe||Be()},Ze.src=sn,Ze.play().catch(()=>{oe||Be()})};Be()},[c,d]),_={...Wd,...St[d]||{}},U={...Ud,...Jo[d]||{}},V=(c==null?void 0:c.judgment_sections)||{};return Object.keys(V).length>0,s.jsxs(s.Fragment,{children:[s.jsx("style",{dangerouslySetInnerHTML:{__html:`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600&display=swap');
        
        /* Force SVG dark mode colors and font family globally on this page */
        body {
          background: #0A0A0A !important;
          color: #E5E5E5 !important;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          min-height: 100vh !important;
          overflow-x: hidden !important;
        }

        /* ══ NAVBAR ══ */
        .search-page-header {
          background: #121212 !important;
          border-bottom: 1px solid #2D2D2D !important;
          height: 64px !important;
          padding: 0 40px !important;
          pointer-events: auto !important;
          display: flex !important;
          justify-content: space-between !important;
          align-items: center !important;
          gap: 2rem !important;
          box-sizing: border-box !important;
        }

        .search-page-header .header-left-split {
          flex: 1 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: flex-start !important;
          min-width: max-content !important;
        }

        .search-page-header .nav-greeting-text {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 18px !important;
          font-weight: 500 !important;
          color: #FFFFFF !important;
          text-shadow: none !important;
          text-transform: uppercase !important;
          white-space: nowrap !important;
          text-decoration: none !important;
          background: transparent !important;
          border: none !important;
        }

        .search-page-header .header-middle-split {
          flex: 1 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 20px !important;
          min-width: max-content !important;
        }

        .search-page-header .header-middle-split .search-back-link {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 13px !important;
          font-weight: 500 !important;
          color: #E5E5E5 !important;
          background: transparent !important;
          border: 1px solid #374151 !important;
          border-radius: 6px !important;
          padding: 0 16px !important;
          text-shadow: none !important;
          text-transform: uppercase !important;
          text-decoration: none !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          height: 32px !important;
          box-sizing: border-box !important;
          transition: all 0.2s ease !important;
        }

        .search-page-header .header-middle-split .search-back-link:hover {
          background: rgba(255, 255, 255, 0.05) !important;
          border-color: #4b5563 !important;
          color: #ffffff !important;
        }

        .search-page-header .header-right-split {
          flex: 1 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: flex-end !important;
          min-width: max-content !important;
        }

        .search-page-header .header-tools {
          display: flex !important;
          align-items: center !important;
          gap: 12px !important;
        }

        .search-page-header .lang-picker-btn {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 13px !important;
          font-weight: 500 !important;
          color: #E5E5E5 !important;
          background: #1F1F1F !important;
          border: 1px solid #374151 !important;
          border-radius: 6px !important;
          padding: 0 16px !important;
          height: 32px !important;
          box-sizing: border-box !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 4px !important;
          text-shadow: none !important;
          box-shadow: none !important;
          cursor: pointer !important;
          transition: all 0.2s ease !important;
        }

        .search-page-header .lang-picker-btn:hover {
          background: #2D2D2D !important;
          border-color: #4b5563 !important;
          color: #ffffff !important;
        }

        .search-page-header .user-profile-btn {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 13px !important;
          font-weight: 500 !important;
          color: #FFFFFF !important;
          background: #7C3AED !important;
          border: none !important;
          border-radius: 20px !important;
          padding: 0 16px !important;
          height: 32px !important;
          box-sizing: border-box !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          box-shadow: none !important;
          text-decoration: none !important;
          cursor: pointer !important;
          transition: opacity 0.2s ease !important;
        }

        .search-page-header .user-profile-btn:hover {
          opacity: 0.9 !important;
        }

        /* ── SIDEBAR ── */
        .cd-sidebar-btn {
          display: flex !important;
          align-items: center !important;
          gap: 12px !important;
          width: 100% !important;
          height: 36px !important;
          padding: 0 16px !important;
          border-radius: 8px !important;
          border: none !important;
          background: transparent !important;
          color: #E5E5E5 !important;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 14px !important;
          font-weight: 400 !important;
          cursor: pointer !important;
          transition: all 0.2s ease !important;
          opacity: 0.7 !important;
          text-align: left !important;
        }

        .cd-sidebar-btn:hover {
          background: rgba(255, 255, 255, 0.05) !important;
          opacity: 1 !important;
        }

        .cd-sidebar-btn span {
          width: 6px !important;
          height: 6px !important;
          border-radius: 50% !important;
          background: #6366F1 !important;
          display: inline-block !important;
          flex-shrink: 0 !important;
        }

        .cd-sidebar-btn.active {
          background: #7C3AED !important;
          color: #FFFFFF !important;
          font-weight: 500 !important;
          opacity: 1 !important;
        }

        .cd-sidebar-btn.active span {
          background: #FFFFFF !important;
        }

        .cd-ctrl-btn {
          width: 100% !important;
          height: 32px !important;
          border-radius: 6px !important;
          background: #18181B !important;
          border: 1px solid #374151 !important;
          color: #E5E5E5 !important;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 13px !important;
          font-weight: 500 !important;
          cursor: pointer !important;
          transition: all 0.2s ease !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 0 !important;
          margin-bottom: 12px !important;
        }

        .cd-ctrl-btn.is-all {
          background: #7C3AED !important;
          border-color: #7C3AED !important;
          color: #FFFFFF !important;
        }

        .cd-ctrl-btn:hover {
          background: #2D2D2D !important;
          border-color: #4b5563 !important;
          color: #ffffff !important;
        }

        /* ── CONTENT CARD ── */
        .cd-section-card {
          background: #121212 !important;
          border: 1px solid #2D2D2D !important;
          border-radius: 12px !important;
          padding: 28px 32px !important;
          margin-bottom: 20px !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
        }

        .cd-section-title {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 15px !important;
          font-weight: 500 !important;
          color: #FFFFFF !important;
          margin: 0 !important;
          display: flex !important;
          align-items: center !important;
          gap: 10px !important;
        }

        .cd-section-dot {
          width: 8px !important;
          height: 8px !important;
          border-radius: 50% !important;
          display: inline-block !important;
          flex-shrink: 0 !important;
        }

        .cd-speak-btn {
          background: #18181B !important;
          border: 0.5px solid #374151 !important;
          border-radius: 6px !important;
          color: #9CA3AF !important;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 12px !important;
          font-weight: 500 !important;
          padding: 6px 12px !important;
          height: 28px !important;
          box-sizing: border-box !important;
          display: inline-flex !important;
          align-items: center !important;
          gap: 6px !important;
          cursor: pointer !important;
          box-shadow: none !important;
          transition: all 0.2s ease !important;
        }

        .cd-speak-btn:hover {
          background: #27272A !important;
          border-color: #4b5563 !important;
          color: #ffffff !important;
        }

        .cd-section-body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 14px !important;
          line-height: 1.75 !important;
          color: #E5E5E5 !important;
          white-space: pre-wrap !important;
        }

        .sumHeading {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 11px !important;
          font-weight: 600 !important;
          letter-spacing: 0.5px !important;
          text-transform: uppercase !important;
          color: #6B7280 !important;
          margin: 32px 0 12px !important;
          padding-bottom: 0 !important;
          border-bottom: none !important;
        }

        .sumHeading:first-child {
          margin-top: 0 !important;
        }

        .sumPara {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 14px !important;
          line-height: 1.75 !important;
          color: #E5E5E5 !important;
          margin: 0 0 24px !important;
          text-align: justify !important;
        }

        .sumBullet {
          display: flex !important;
          gap: 10px !important;
          margin: 12px 0 !important;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 14px !important;
          line-height: 1.75 !important;
          color: #E5E5E5 !important;
          text-align: justify !important;
        }

        .sumBulletDot {
          color: #7C3AED !important;
          flex-shrink: 0 !important;
          margin-top: 2px !important;
          font-size: 0.85rem !important;
        }

        .case-details-title {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
          font-size: 24px !important;
          font-weight: 700 !important;
          color: #FFFFFF !important;
          text-transform: uppercase !important;
          margin-bottom: 10px !important;
          line-height: 1.25 !important;
          letter-spacing: normal !important;
          text-shadow: none !important;
        }
      `}}),s.jsxs("div",{style:{minHeight:"100vh",position:"relative",zIndex:1},children:[s.jsxs("header",{className:"search-page-header ag-header",children:[s.jsx("div",{className:"header-left-split",children:s.jsx(Ge,{to:"/",onClick:Re,className:"nav-greeting-text",children:s.jsxs("span",{children:["HI, ",$]})})}),s.jsxs("div",{className:"header-middle-split",children:[s.jsx(Ge,{to:"/",className:"search-back-link",children:"BACK TO EXPLORE"}),s.jsx(Ge,{to:"/search",className:"search-back-link",children:"BACK TO SEARCH"})]}),s.jsx("div",{className:"header-right-split",children:s.jsxs("div",{className:"header-tools",children:[s.jsxs("div",{ref:ge,className:"lang-picker-wrapper",children:[s.jsxs("button",{type:"button",className:"lang-picker-btn",onClick:()=>ce(!te),"aria-expanded":te,"aria-haspopup":"listbox",children:[s.jsx("span",{children:se[d]||d}),s.jsx("span",{style:{transform:te?"rotate(180deg)":"rotate(0)",transition:"transform 0.2s",fontSize:"0.75rem",marginLeft:"0.25rem"},children:"▼"})]}),te&&s.jsx("div",{className:"lang-dropdown-menu",role:"listbox",style:{zIndex:1200},children:Object.entries(se).map(([O,N])=>s.jsxs("button",{type:"button",className:`lang-dropdown-item${d===O?" active":""}`,onClick:()=>{g(O),ce(!1)},role:"option","aria-selected":d===O,children:[s.jsx("span",{children:d===O?"🌐":"　"}),s.jsx("span",{children:N})]},O))})]}),$==="Account"?s.jsx(Ge,{to:"/login",className:"user-profile-btn",children:_.navSignIn||"Sign in"}):s.jsx("button",{type:"button",className:"user-profile-btn",onClick:Re,children:$})]})})]}),A&&s.jsx("div",{style:{position:"fixed",inset:0,zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(10,5,32,0.85)",backdropFilter:"blur(8px)"},children:s.jsxs("div",{style:{textAlign:"center",animation:"fadeSlideUp 0.4s ease"},children:[s.jsx("div",{style:{fontSize:"3rem",marginBottom:16,animation:"drift 2s ease-in-out infinite alternate"},children:"🌐"}),s.jsxs("p",{style:{color:"#c4b5fd",fontSize:"1.1rem",fontWeight:700,fontFamily:"'Syne', sans-serif"},children:["Translating to ",se[d]||d,"..."]}),s.jsx("p",{style:{color:"rgba(255,255,255,0.35)",fontSize:"0.82rem",marginTop:6},children:"Content is being translated via Bhashini"})]})}),o&&s.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"80vh"},children:s.jsxs("div",{style:{textAlign:"center"},children:[s.jsx("div",{style:{fontSize:"3rem",marginBottom:16},children:"⚖️"}),s.jsx("p",{style:{color:"rgba(255,255,255,0.5)",fontSize:"1rem"},children:_.fetching})]})}),!o&&l&&s.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"80vh"},children:s.jsxs("div",{style:{textAlign:"center",padding:40},children:[s.jsxs("p",{style:{color:"#f87171",fontSize:"1.1rem",marginBottom:16},children:["⚠ ",l]}),s.jsx("a",{href:"/",style:{color:"#a78bfa"},children:_.back})]})}),!o&&c&&!l&&(()=>{const O=Wo.filter(N=>V[N]);return s.jsxs("div",{style:{display:"flex",width:"100%",minHeight:"calc(100vh - 64px)",alignItems:"stretch"},children:[s.jsxs("aside",{style:{width:255,flexShrink:0,position:"sticky",top:64,height:"calc(100vh - 64px)",overflowY:"auto",borderRight:"1px solid #2D2D2D",background:"#0F0F0F",padding:"22px 14px"},children:[s.jsxs("div",{style:{marginBottom:18},children:[s.jsx("p",{style:{fontSize:"11px",fontWeight:600,letterSpacing:"0.5px",textTransform:"uppercase",color:"#6B7280",marginBottom:10,fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"},children:_.navigation||"Navigation"}),s.jsxs("p",{style:{fontSize:"12px",color:"#9CA3AF",lineHeight:1.4,fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"},children:[c.court," · ",c.date]})]}),s.jsx("button",{onClick:()=>B("all"),className:"cd-ctrl-btn"+(z==="all"?" is-all":""),style:{width:"100%",marginBottom:12},children:_.showAll}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[s.jsxs("button",{className:"cd-sidebar-btn"+(z==="case-study"?" active":""),onClick:()=>B("case-study"),children:[s.jsx("span",{}),_.caseStudy||"Case Study"]}),O.map(N=>{const M=z===N;return s.jsxs("button",{className:"cd-sidebar-btn"+(M?" active":""),onClick:()=>{B(N),setTimeout(()=>{window.scrollTo({top:0,behavior:"smooth"})},50)},children:[s.jsx("span",{}),U[N]||N]},N)})]})]}),s.jsxs("main",{style:{flex:1,minWidth:0,padding:"32px 44px 60px",background:"#0A0A0A"},children:[s.jsxs("div",{style:{marginBottom:32,animation:"fadeSlideUp 0.7s ease"},children:[s.jsx("h1",{className:"case-details-title",children:c.title}),c.parties&&s.jsx("p",{style:{fontSize:"16px",color:"#FFFFFF",marginBottom:5,fontWeight:500,fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"},children:c.parties}),s.jsxs("p",{style:{fontSize:"13px",color:"#9CA3AF",letterSpacing:"normal",fontWeight:400,fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"},children:[c.court," · ",c.date," · ",c.id]})]}),(z==="case-study"||z==="all")&&s.jsxs("div",{className:"cd-section-card",children:[s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:10},children:[s.jsxs("h2",{className:"cd-section-title",children:[s.jsx("span",{className:"cd-section-dot",style:{background:"#A78BFA"}}),_.caseStudy||"Case Study"]}),s.jsxs("button",{className:"cd-speak-btn",onClick:()=>P(c.full_summary||c.summary||c.title,"summary"),children:[R==="summary"?"🔊":"🔈"," ",R==="summary"?m:_.speakBtn]})]}),s.jsx("div",{className:"cd-section-body",dangerouslySetInnerHTML:{__html:Qh(c.full_summary||c.summary||"No case study available.")}})]}),O.length>0?O.map(N=>z==="all"||z===N?s.jsxs("div",{ref:E=>{X.current[N]=E},className:"cd-section-card",children:[s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:10},children:[s.jsxs("h2",{className:"cd-section-title",children:[s.jsx("span",{className:"cd-section-dot",style:{background:"#A78BFA"}}),U[N]||N]}),s.jsxs("button",{className:"cd-speak-btn",onClick:()=>P(V[N],N),children:[R===N?"🔊":"🔈"," ",R===N?m:_.speakBtn]})]}),s.jsx("div",{className:"cd-section-body",children:V[N]})]},N):null):z!=="case-study"&&s.jsx("div",{style:{textAlign:"center",padding:"60px 20px",color:"rgba(255,255,255,0.35)",border:"1px dashed rgba(255,255,255,0.1)",borderRadius:16},children:_.noSections})]})]})})()]})]})}function rg(e){return`INR ${((Number(e)||0)/100).toFixed(2)}`}function ag(){const e=zt(),{theme:t}=rr(),[n,r]=p.useState("merchant@upi"),[a,o]=p.useState(5),[i,l]=p.useState("Offline UPI soundwave demo"),[u,c]=p.useState(""),[y,d]=p.useState(""),[g,x]=p.useState("Create a token..."),[S,C]=p.useState("Start listening..."),[R,h]=p.useState(!1),[f,m]=p.useState("Account"),w=p.useRef(null),T=p.useRef(null),L=p.useRef(null),z=p.useRef(null);p.useEffect(()=>{const A=localStorage.getItem("isi_token");if(!A){e("/signup");return}return(async()=>{var k,j;try{const _=await(await fetch("/api/innovation/auth/me",{headers:{Authorization:`Bearer ${A}`}})).json(),U=((k=_==null?void 0:_.user)==null?void 0:k.name)||((j=_==null?void 0:_.user)==null?void 0:j.email);U&&m(U)}catch{}})(),()=>{ce()}},[e]);const B=A=>{const k=new TextEncoder().encode(A),j=[];for(const P of k)for(let _=7;_>=0;_--)j.push(P>>_&1);return j},X=A=>{const k=[];for(let j=0;j+7<A.length;j+=8){let P=0;for(let _=0;_<8;_++)P=P<<1|(A[j+_]?1:0);k.push(P)}return new TextDecoder().decode(new Uint8Array(k))},$=async A=>{w.current||(w.current=new(window.AudioContext||window.webkitAudioContext));const U=w.current;await U.resume();const V=U.createOscillator(),O=U.createGain();O.gain.value=1e-4,V.connect(O).connect(U.destination),V.start();const N=B(A),M=U.currentTime+.02;V.frequency.setValueAtTime(17500,M),O.gain.setValueAtTime(.35,M),O.gain.setValueAtTime(.35,M+.25);let E=M+.25;for(const H of N)V.frequency.setValueAtTime(H?19e3:18e3,E),E+=.035;O.gain.setValueAtTime(1e-4,E),V.stop(E+.05)},Q=A=>{const k=new Float32Array(A.frequencyBinCount);A.getFloatFrequencyData(k);let j=-1/0,P=0;for(let U=0;U<k.length;U++)k[U]>j&&(j=k[U],P=U);const _=w.current.sampleRate/2;return P/k.length*_},te=A=>Math.abs(A-19e3)<Math.abs(A-18e3)?1:0,ce=()=>{var A;h(!1),z.current&&(clearTimeout(z.current),z.current=null),(A=L.current)!=null&&A.mediaStream&&L.current.mediaStream.getTracks().forEach(k=>k.stop()),L.current=null},ge=async()=>{if(R)return;h(!0),d(""),C("Listening..."),w.current||(w.current=new(window.AudioContext||window.webkitAudioContext));const A=w.current;await A.resume();const k=await navigator.mediaDevices.getUserMedia({audio:!0});L.current=A.createMediaStreamSource(k),T.current=A.createAnalyser(),T.current.fftSize=2048,L.current.connect(T.current);const j=[],P=35,_=250+35*2200,U=performance.now();let V=!0;const O=()=>{if(!V)return;const N=Q(T.current);N>16e3&&j.push(te(N));const M=performance.now();if(M-U>250&&j.length>=8*40){const E=X(j);if(E.includes(".")&&E.length>30){const H=E.replace(/\u0000/g,"").trim();d(H),C(H),ce(),V=!1;return}}if(M-U>_){C("Timeout. Try again (speaker/mic closer, less noise)."),ce(),V=!1;return}z.current=window.setTimeout(O,P)};O()},Re=async()=>{const A=localStorage.getItem("isi_token"),k=Math.max(1,Math.round(Number(a)*100));try{const P=await(await fetch("/api/innovation/payments/create",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${A}`},body:JSON.stringify({payee_vpa:n,amount_paise:k,note:i})})).json(),_=(P==null?void 0:P.token)||"";c(_),x(_||JSON.stringify(P,null,2))}catch{x("Error creating payment.")}},se=async()=>{var k,j;if(!y)return;const A=localStorage.getItem("isi_token");try{const _=await(await fetch("/api/innovation/payments/confirm",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${A}`},body:JSON.stringify({token:y})})).json();C((_==null?void 0:_.status)==="confirmed"?`CONFIRMED: ${_.payment_id} · ${rg((k=_.payload)==null?void 0:k.amount_paise)} · ${(j=_.payload)==null?void 0:j.payee_vpa}

${JSON.stringify(_,null,2)}`:JSON.stringify(_,null,2))}catch{C("Error confirming decoded token.")}};return s.jsxs("div",{style:{minHeight:"100vh",backgroundColor:t==="light"?"#f0f4f8":"#0a192f",color:t==="light"?"#0d1f30":"#eaf4ff",fontFamily:"'DM Sans', sans-serif",transition:"background 0.3s ease, color 0.3s ease"},children:[s.jsx("div",{className:"bg"}),s.jsxs("div",{className:"wrap",style:{maxWidth:1200,margin:"0 auto",padding:"30px 18px",position:"relative",zIndex:1},children:[s.jsxs("header",{className:"top",style:{display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid rgba(255,255,255,0.1)",paddingBottom:16,marginBottom:24},children:[s.jsxs("div",{className:"brand",style:{display:"flex",alignItems:"center",gap:14},children:[s.jsx("div",{className:"logo",style:{width:46,height:46,borderRadius:16,background:"linear-gradient(135deg, #3d9fd9, #1a8f6e)",display:"grid",placeItems:"center",fontWeight:900,color:"#fff"},children:"IN"}),s.jsxs("div",{children:[s.jsx("h1",{style:{margin:0,fontSize:"1.5rem",fontFamily:"Fraunces, serif"},children:"Offline Micropayment via Sound Waves"}),s.jsx("p",{style:{margin:"4px 0 0",fontSize:"0.85rem",color:"var(--muted, #8fa3bb)"},children:"Standalone concept demo page"})]})]}),s.jsxs("div",{className:"links",style:{display:"flex",gap:8},children:[s.jsx(Ge,{className:"chip",to:"/",children:"Back to Judicial Assistant"}),s.jsx(Ge,{className:"chip",to:"/login",title:"Account",children:f})]})]}),s.jsx("section",{className:"grid",children:s.jsxs("div",{className:"card",style:{background:t==="light"?"rgba(255,255,255,0.85)":"linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.05) 100%)",borderRadius:18,border:t==="light"?"1px solid rgba(0,0,0,0.1)":"1px solid rgba(255,255,255,0.14)",padding:24},children:[s.jsx("h2",{style:{marginTop:0},children:"Offline micropayment via sound waves (concept demo)"}),s.jsxs("p",{className:"sub",style:{color:"#8fa3bb",marginBottom:20},children:["Token ","->"," audio ","->"," microphone decode ","->"," confirm. This demonstrates offline transfer via sound and is not production UPI."]}),s.jsxs("div",{className:"row",style:{display:"flex",gap:16,flexWrap:"wrap"},children:[s.jsxs("div",{className:"field",style:{flex:1,minWidth:200},children:[s.jsx("label",{style:{display:"block",fontSize:"0.75rem",textTransform:"uppercase",fontWeight:800,color:"#8fa3bb",marginBottom:6},children:"Payee VPA"}),s.jsx("input",{style:{width:"100%",padding:"10px 12px",borderRadius:10,border:t==="light"?"1px solid rgba(0,0,0,0.18)":"1px solid rgba(255,255,255,0.15)",background:t==="light"?"rgba(255,255,255,0.85)":"rgba(0,0,0,0.2)",color:t==="light"?"#0d1f30":"#fff"},value:n,onChange:A=>r(A.target.value)})]}),s.jsxs("div",{className:"field",style:{flex:1,minWidth:200},children:[s.jsx("label",{style:{display:"block",fontSize:"0.75rem",textTransform:"uppercase",fontWeight:800,color:"#8fa3bb",marginBottom:6},children:"Amount (INR)"}),s.jsx("input",{style:{width:"100%",padding:"10px 12px",borderRadius:10,border:t==="light"?"1px solid rgba(0,0,0,0.18)":"1px solid rgba(255,255,255,0.15)",background:t==="light"?"rgba(255,255,255,0.85)":"rgba(0,0,0,0.2)",color:t==="light"?"#0d1f30":"#fff"},type:"number",min:"1",step:"1",value:a,onChange:A=>o(A.target.value)})]}),s.jsxs("div",{className:"field",style:{flex:2,minWidth:200},children:[s.jsx("label",{style:{display:"block",fontSize:"0.75rem",textTransform:"uppercase",fontWeight:800,color:"#8fa3bb",marginBottom:6},children:"Note"}),s.jsx("input",{style:{width:"100%",padding:"10px 12px",borderRadius:10,border:t==="light"?"1px solid rgba(0,0,0,0.18)":"1px solid rgba(255,255,255,0.15)",background:t==="light"?"rgba(255,255,255,0.85)":"rgba(0,0,0,0.2)",color:t==="light"?"#0d1f30":"#fff"},value:i,onChange:A=>l(A.target.value)})]})]}),s.jsxs("div",{className:"row",style:{display:"flex",gap:16,marginTop:20,flexWrap:"wrap"},children:[s.jsx("button",{className:"btn primary",onClick:Re,style:{background:"linear-gradient(135deg, #3d9fd9, #2a8bc4)",padding:"12px 18px",border:"none",borderRadius:12,color:"#fff",fontWeight:800,cursor:"pointer"},children:"Create token"}),s.jsx("button",{className:"btn",disabled:!u,onClick:()=>$(u),style:{background:"rgba(255,255,255,0.08)",padding:"12px 18px",border:"1px solid rgba(255,255,255,0.2)",borderRadius:12,color:"#fff",fontWeight:800,cursor:u?"pointer":"not-allowed",opacity:u?1:.5},children:"Play sound token"}),s.jsx("button",{className:"btn",onClick:()=>R?ce():ge(),style:{background:"rgba(255,255,255,0.08)",padding:"12px 18px",border:"1px solid rgba(255,255,255,0.2)",borderRadius:12,color:"#fff",fontWeight:800,cursor:"pointer"},children:R?"Stop listening":"Listen (mic)"}),s.jsx("button",{className:"btn",disabled:!y,onClick:se,style:{background:"rgba(255,255,255,0.08)",padding:"12px 18px",border:"1px solid rgba(255,255,255,0.2)",borderRadius:12,color:"#fff",fontWeight:800,cursor:y?"pointer":"not-allowed",opacity:y?1:.5},children:"Confirm decoded token"})]}),s.jsxs("div",{className:"split",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginTop:30},children:[s.jsxs("div",{children:[s.jsx("h3",{style:{margin:"0 0 10px",fontSize:"1rem"},children:"Issued token"}),s.jsx("pre",{className:"pre small",style:{background:t==="light"?"rgba(0,0,0,0.04)":"rgba(0,0,0,0.25)",color:t==="light"?"#0d1f30":void 0,padding:16,borderRadius:12,border:t==="light"?"1px solid rgba(0,0,0,0.1)":"1px solid rgba(255,255,255,0.1)",fontSize:"0.8rem",whiteSpace:"pre-wrap",wordBreak:"break-all",minHeight:100},children:g})]}),s.jsxs("div",{children:[s.jsx("h3",{style:{margin:"0 0 10px",fontSize:"1rem"},children:"Decoded token"}),s.jsx("pre",{className:"pre small",style:{background:t==="light"?"rgba(0,0,0,0.04)":"rgba(0,0,0,0.25)",color:t==="light"?"#0d1f30":void 0,padding:16,borderRadius:12,border:t==="light"?"1px solid rgba(0,0,0,0.1)":"1px solid rgba(255,255,255,0.1)",fontSize:"0.8rem",whiteSpace:"pre-wrap",wordBreak:"break-all",minHeight:100},children:S})]})]}),s.jsx("div",{className:"row",style:{marginTop:20},children:s.jsx("div",{className:"hint",style:{fontSize:"0.85rem",color:t==="light"?"#4a6580":"#8fa3bb",padding:"12px",background:t==="light"?"rgba(0,0,0,0.04)":"rgba(0,0,0,0.2)",borderRadius:10},children:"For best results: keep speaker + mic close, reduce background noise, and do not set volume too low."})})]})})]})]})}const og=[{category:"Central Laws & International",items:["Union of India - Act","Constitution and Amendments","United Nations Conventions","International Treaty - Act"]},{category:"State & Union Territory Laws",items:["State of Andhra Pradesh - Act","State of Arunachal Pradesh - Act","State of Assam - Act","State of Bihar - Act","State of Chattisgarh - Act","State of Goa - Act","State of Gujarat - Act","State of Haryana - Act","State of Himachal Pradesh - Act","State of Jammu-Kashmir - Act","State of Jharkhand - Act","State of Karnataka - Act","State of Kerala - Act","State of Madhya Bharat - Act","State of Madhya Pradesh - Act","State of Maharashtra - Act","State of Manipur - Act","State of Meghalaya - Act","State of Mizoram - Act","State of Nagaland - Act","State of Odisha - Act","State of Puducherry - Act","State of Punjab - Act","State of Rajasthan - Act","State of Sikkim - Act","State of Tamilnadu- Act","State of Telangana - Act","State of Tripura - Act","State of Uttarakhand - Act","State of Uttar Pradesh - Act","State of West Bengal - Act","UT Chandigarh - Act","NCT Delhi - Act","UT Ladakh - Act","Lakshadweep - Act","Andaman and Nicobar Islands - Act","Daman and Diu - Act","Dadra And Nagar Haveli - Act","Greater Bengaluru City Corporation - Act"]},{category:"Historical & Province Laws",items:["British India - Act","Bhopal State - Act","Bombay Presidency - Act","Madras Presidency - Act","Central Provinces And Berar - Act","Bengal Presidency - Act","Chota Nagpur Division - Act","Mysore State - Act","Nagpur Province - Act","Punjab Province - Act","United Province - Act"]}],ig=e=>{const t=[],n=e.match(/(British|Presidency|Province|Mysore|Bhopal)/i)?1850:1950,r=e.match(/(British|Presidency|Province|Mysore|Bhopal)/i)?1950:2025;for(let a=n;a<=r;a++)t.push(a);return t},sg=()=>{const[e,t]=Ct.useState(null),[n,r]=Ct.useState(null),{theme:a,toggleTheme:o}=rr();return s.jsx("div",{style:{backgroundColor:a==="light"?"#f0f4f8":"#0b101e",minHeight:"100vh",padding:"40px 20px",width:"100%",transition:"background 0.3s ease"},children:s.jsxs("div",{style:{margin:"0 auto",width:"100%",maxWidth:"1200px",color:a==="light"?"rgba(13,31,48,0.9)":"rgba(255, 255, 255, 0.9)"},children:[s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"30px",borderBottom:`1px solid ${a==="light"?"rgba(0,0,0,0.1)":"rgba(255,255,255,0.1)"}`,paddingBottom:"20px"},children:[s.jsxs("div",{children:[s.jsx("h1",{style:{margin:"0",fontSize:"2.2rem",fontFamily:"'Times New Roman', Times, serif",background:a==="light"?"linear-gradient(90deg, #0d1f30 60%, #b45309)":"linear-gradient(90deg, #fff 60%, #f1c40f)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:"0.5px"},children:"Browse Laws"}),s.jsx("p",{style:{margin:"5px 0 0 0",color:a==="light"?"rgba(13,31,48,0.55)":"rgba(255, 255, 255, 0.5)",fontSize:"0.9rem"},children:"Explore Central, State, and Historical legislation"})]}),s.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center"},children:[s.jsx("button",{id:"laws-theme-toggle",className:"theme-toggle-btn",onClick:o,title:a==="dark"?"Switch to Light Mode":"Switch to Dark Mode","aria-label":a==="dark"?"Switch to Light Mode":"Switch to Dark Mode",children:a==="dark"?"☀️":"🌙"}),s.jsx("button",{onClick:()=>window.history.back(),style:{background:"transparent",border:`1px solid ${a==="light"?"rgba(0,0,0,0.3)":"rgba(255, 255, 255, 0.3)"}`,color:a==="light"?"#0d1f30":"#fff",padding:"8px 16px",borderRadius:"6px",cursor:"pointer",transition:"background 0.2s"},onMouseOver:i=>i.currentTarget.style.background=a==="light"?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.1)",onMouseOut:i=>i.currentTarget.style.background="transparent",children:"← Back"})]})]}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"40px"},children:og.map((i,l)=>s.jsxs("div",{children:[s.jsx("h2",{style:{fontSize:"1.4rem",color:a==="light"?"#1a2c42":"#e2e8f0",borderBottom:`2px solid ${a==="light"?"rgba(0,0,0,0.15)":"#2d3748"}`,paddingBottom:"10px",marginBottom:"16px",fontFamily:"'Times New Roman', Times, serif",letterSpacing:"0.5px"},children:i.category}),s.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:"8px 24px"},children:i.items.map((u,c)=>{const y=e===u;return s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px",gridColumn:y?"1 / -1":"auto"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center"},children:[s.jsx("span",{style:{color:"#f1c40f",marginRight:"8px",fontSize:"0.8rem",transform:y?"rotate(90deg)":"rotate(0deg)",transition:"transform 0.2s"},children:"▪"}),s.jsx("a",{href:"#",onClick:d=>{d.preventDefault(),t(y?null:u),r(null)},style:{color:y?"#90cdf4":"#63b3ed",textDecoration:"none",fontSize:"0.95rem",lineHeight:"1.5",transition:"color 0.1s",fontWeight:y?"bold":"normal"},onMouseOver:d=>{d.currentTarget.style.textDecoration="underline",d.currentTarget.style.color="#90cdf4"},onMouseOut:d=>{d.currentTarget.style.textDecoration="none",d.currentTarget.style.color=y?"#90cdf4":"#63b3ed"},children:u})]}),y&&s.jsxs("div",{style:{background:a==="light"?"rgba(0,0,0,0.04)":"rgba(0, 0, 0, 0.2)",border:`1px solid ${a==="light"?"rgba(0,0,0,0.1)":"rgba(255, 255, 255, 0.05)"}`,borderRadius:"8px",padding:"16px",marginTop:"8px",marginBottom:"16px"},children:[s.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",alignItems:"center"},children:ig(u).map(d=>{const g=n===d;return s.jsx("a",{href:"#",onClick:x=>{x.preventDefault(),r(g?null:d)},style:{background:g?"#f1c40f":a==="light"?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.05)",border:`1px solid ${g?"#f1c40f":a==="light"?"rgba(0,0,0,0.15)":"rgba(255,255,255,0.1)"}`,borderRadius:"4px",padding:"6px 12px",color:g?"#111":a==="light"?"rgba(13,31,48,0.8)":"rgba(255,255,255,0.8)",fontSize:"0.85rem",textDecoration:"none",transition:"all 0.2s"},onMouseOver:x=>{g||(x.currentTarget.style.background="rgba(255,255,255,0.15)",x.currentTarget.style.color="#fff")},onMouseOut:x=>{g||(x.currentTarget.style.background="rgba(255,255,255,0.05)",x.currentTarget.style.color="rgba(255,255,255,0.8)")},children:d},d)})}),n&&s.jsxs("div",{style:{marginTop:"20px",paddingTop:"20px",borderTop:`1px solid ${a==="light"?"rgba(0,0,0,0.1)":"rgba(255,255,255,0.1)"}`,animation:"fadeIn 0.3s ease"},children:[s.jsxs("h4",{style:{margin:"0 0 12px 0",color:a==="light"?"#1a2c42":"#e2e8f0",fontSize:"1rem"},children:["Browsing ",n]}),s.jsx("div",{children:s.jsx("a",{href:"#",onClick:d=>d.preventDefault(),style:{display:"inline-block",background:"rgba(99, 179, 237, 0.1)",color:"#90cdf4",border:"1px solid rgba(99, 179, 237, 0.2)",padding:"8px 24px",textAlign:"center",borderRadius:"6px",textDecoration:"none",fontSize:"0.9rem",transition:"all 0.2s"},onMouseOver:d=>{d.currentTarget.style.background="rgba(99, 179, 237, 0.2)",d.currentTarget.style.color="#fff"},onMouseOut:d=>{d.currentTarget.style.background="rgba(99, 179, 237, 0.1)",d.currentTarget.style.color="#90cdf4"},children:"Entire Year"})})]})]})]},c)})})]},l))})]})})},lg=[{category:"Supreme Court & High Courts",items:["Supreme Court of India","Supreme Court - Daily Orders","Allahabad High Court","Andhra Pradesh High Court - Amravati","Bombay High Court","Calcutta High Court","Chattisgarh High Court","Delhi High Court","Gauhati High Court","Gujarat High Court","Himachal Pradesh High Court","Jammu & Kashmir High Court","Jharkhand High Court","Karnataka High Court","Kerala High Court","Madhya Pradesh High Court","Manipur High Court","Meghalaya High Court","Madras High Court","Orissa High Court","Patna High Court","Punjab-Haryana High Court","Rajasthan High Court - Jaipur","Rajasthan High Court - Jodhpur","Sikkim High Court","Telangana High Court","Tripura High Court","Uttarakhand High Court"]},{category:"District Courts",items:["Bangalore District Court","Delhi District Court"]},{category:"Tribunals & Commissions",items:["Appellate Tribunal For Electricity","Central Administrative Tribunal","Central Electricity Regulatory Commission","Central Information Commission","Competition Commission of India","Consumer Disputes Redressal","Custom, Excise & Service Tax Tribunal","Debt Recovery Appellate Tribunal","Income Tax Appellate Tribunal","Intellectual Property Appellate Board","National Company Law Appellate Tribunal","National Green Tribunal","Securities Appellate Tribunal","Telecom Disputes Settlement Tribunal"]}],ug=e=>{const t=[];let n=1950;e.match(/(Allahabad|Bombay|Calcutta|Madras)/i)?n=1860:e.match(/(Tribunal|Commission|Board|Authority)/i)?n=1990:e.match(/District/i)&&(n=2e3);for(let r=n;r<=2025;r++)t.push(r);return t},cg=()=>{const[e,t]=Ct.useState(null),[n,r]=Ct.useState(null),a=Ct.useRef(null),{theme:o,toggleTheme:i}=rr();return Ct.useEffect(()=>{const l=u=>{if(a.current){const c=a.current.getBoundingClientRect(),y=u.clientX-c.left,d=u.clientY-c.top;a.current.style.setProperty("--mouse-x",`${y}px`),a.current.style.setProperty("--mouse-y",`${d}px`)}};return window.addEventListener("mousemove",l),()=>window.removeEventListener("mousemove",l)},[]),s.jsxs("div",{ref:a,style:{backgroundColor:o==="light"?"#f0f4f8":"#0b101e",minHeight:"100vh",padding:"40px 20px",width:"100%",position:"relative",overflow:"hidden",transition:"background 0.3s ease","--mouse-x":"50vw","--mouse-y":"50vh"},children:[s.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,bottom:0,background:"radial-gradient(circle 700px at var(--mouse-x) var(--mouse-y), rgba(99, 179, 237, 0.06), transparent 80%)",pointerEvents:"none",zIndex:0}}),s.jsxs("div",{style:{position:"relative",zIndex:1,margin:"0 auto",width:"100%",maxWidth:"1200px",color:o==="light"?"rgba(13,31,48,0.9)":"rgba(255, 255, 255, 0.9)"},children:[s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"30px",borderBottom:`1px solid ${o==="light"?"rgba(0,0,0,0.1)":"rgba(255,255,255,0.1)"}`,paddingBottom:"20px"},children:[s.jsxs("div",{children:[s.jsx("h1",{style:{margin:"0",fontSize:"2.2rem",fontFamily:"'Times New Roman', Times, serif",background:o==="light"?"linear-gradient(90deg, #0d1f30 60%, #b45309)":"linear-gradient(90deg, #fff 60%, #f1c40f)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:"0.5px"},children:"Browse Judgments"}),s.jsx("p",{style:{margin:"5px 0 0 0",color:o==="light"?"rgba(13,31,48,0.55)":"rgba(255, 255, 255, 0.5)",fontSize:"0.9rem"},children:"Explore judgments across High Courts, Supreme Court, and Tribunals"})]}),s.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center"},children:[s.jsx("button",{id:"judgments-theme-toggle",className:"theme-toggle-btn",onClick:i,title:o==="dark"?"Switch to Light Mode":"Switch to Dark Mode","aria-label":o==="dark"?"Switch to Light Mode":"Switch to Dark Mode",children:o==="dark"?"☀️":"🌙"}),s.jsx("button",{onClick:()=>window.history.back(),style:{background:"transparent",border:`1px solid ${o==="light"?"rgba(0,0,0,0.3)":"rgba(255, 255, 255, 0.3)"}`,color:o==="light"?"#0d1f30":"#fff",padding:"8px 16px",borderRadius:"6px",cursor:"pointer",transition:"background 0.2s"},onMouseOver:l=>l.currentTarget.style.background=o==="light"?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.1)",onMouseOut:l=>l.currentTarget.style.background="transparent",children:"← Back"})]})]}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"40px"},children:lg.map((l,u)=>s.jsxs("div",{children:[s.jsx("h2",{style:{fontSize:"1.4rem",color:o==="light"?"#1a2c42":"#e2e8f0",borderBottom:`2px solid ${o==="light"?"rgba(0,0,0,0.15)":"#2d3748"}`,paddingBottom:"10px",marginBottom:"16px",fontFamily:"'Times New Roman', Times, serif",letterSpacing:"0.5px"},children:l.category}),s.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:"8px 24px"},children:l.items.map((c,y)=>{const d=e===c;return s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px",gridColumn:d?"1 / -1":"auto"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center"},children:[s.jsx("span",{style:{color:"#f1c40f",marginRight:"8px",fontSize:"0.8rem",transform:d?"rotate(90deg)":"rotate(0deg)",transition:"transform 0.2s"},children:"▪"}),s.jsx("a",{href:"#",onClick:g=>{g.preventDefault(),t(d?null:c),r(null)},style:{color:d?"#90cdf4":"#63b3ed",textDecoration:"none",fontSize:"0.95rem",lineHeight:"1.5",transition:"color 0.1s",fontWeight:d?"bold":"normal"},onMouseOver:g=>{g.currentTarget.style.textDecoration="underline",g.currentTarget.style.color="#90cdf4"},onMouseOut:g=>{g.currentTarget.style.textDecoration="none",g.currentTarget.style.color=d?"#90cdf4":"#63b3ed"},children:c})]}),d&&s.jsxs("div",{style:{background:o==="light"?"rgba(0,0,0,0.04)":"rgba(0, 0, 0, 0.2)",border:`1px solid ${o==="light"?"rgba(0,0,0,0.1)":"rgba(255, 255, 255, 0.05)"}`,borderRadius:"8px",padding:"16px",marginTop:"8px",marginBottom:"16px"},children:[s.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",alignItems:"center"},children:ug(c).map(g=>{const x=n===g;return s.jsx("a",{href:"#",onClick:S=>{S.preventDefault(),r(x?null:g)},style:{background:x?"#f1c40f":o==="light"?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.05)",border:`1px solid ${x?"#f1c40f":o==="light"?"rgba(0,0,0,0.15)":"rgba(255,255,255,0.1)"}`,borderRadius:"4px",padding:"6px 12px",color:x?"#111":o==="light"?"rgba(13,31,48,0.8)":"rgba(255,255,255,0.8)",fontSize:"0.85rem",textDecoration:"none",transition:"all 0.2s"},onMouseOver:S=>{x||(S.currentTarget.style.background="rgba(255,255,255,0.15)",S.currentTarget.style.color="#fff")},onMouseOut:S=>{x||(S.currentTarget.style.background="rgba(255,255,255,0.05)",S.currentTarget.style.color="rgba(255,255,255,0.8)")},children:g},g)})}),n&&s.jsxs("div",{style:{marginTop:"20px",paddingTop:"20px",borderTop:`1px solid ${o==="light"?"rgba(0,0,0,0.1)":"rgba(255,255,255,0.1)"}`,animation:"fadeIn 0.3s ease"},children:[s.jsxs("h4",{style:{margin:"0 0 12px 0",color:o==="light"?"#1a2c42":"#e2e8f0",fontSize:"1rem"},children:["Browsing ",n]}),s.jsx("div",{children:s.jsx("a",{href:"#",onClick:g=>g.preventDefault(),style:{display:"inline-block",background:"rgba(99, 179, 237, 0.1)",color:"#90cdf4",border:"1px solid rgba(99, 179, 237, 0.2)",padding:"8px 24px",textAlign:"center",borderRadius:"6px",textDecoration:"none",fontSize:"0.9rem",transition:"all 0.2s"},onMouseOver:g=>{g.currentTarget.style.background="rgba(99, 179, 237, 0.2)",g.currentTarget.style.color="#fff"},onMouseOut:g=>{g.currentTarget.style.background="rgba(99, 179, 237, 0.1)",g.currentTarget.style.color="#90cdf4"},children:"Entire Year"})})]})]})]},y)})})]},u))})]})]})};function dg(){return s.jsx(Dh,{children:s.jsx(Rh,{children:s.jsxs(kh,{children:[s.jsx(st,{path:"/",element:s.jsx(hu,{})}),s.jsx(st,{path:"/innovation",element:s.jsx(Sh,{to:"/",replace:!0})}),s.jsx(st,{path:"/search",element:s.jsx(Vh,{})}),s.jsx(st,{path:"/login",element:s.jsx(Gh,{})}),s.jsx(st,{path:"/signup",element:s.jsx(Yh,{})}),s.jsx(st,{path:"/case",element:s.jsx(ng,{})}),s.jsx(st,{path:"/payment-demo",element:s.jsx(ag,{})}),s.jsx(st,{path:"/browse-laws",element:s.jsx(sg,{})}),s.jsx(st,{path:"/browse-judgments",element:s.jsx(cg,{})}),s.jsx(st,{path:"*",element:s.jsx(hu,{})})]})})})}class fg extends Ct.Component{constructor(t){super(t),this.state={hasError:!1,message:""}}static getDerivedStateFromError(t){return{hasError:!0,message:String((t==null?void 0:t.message)||t||"Unknown UI error")}}componentDidCatch(t,n){console.error("UI crash captured by boundary:",t,n)}render(){return this.state.hasError?s.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",background:"linear-gradient(to bottom right, #0a0520, #1a1040, #0a0520)",color:"#fff",fontFamily:"system-ui, sans-serif",padding:"24px"},children:s.jsxs("div",{style:{maxWidth:760,textAlign:"center"},children:[s.jsx("h1",{style:{marginBottom:12},children:"Something went wrong in the page UI."}),s.jsx("p",{style:{opacity:.85,marginBottom:18},children:"Refresh once. If it still fails, share this error text and I will fix it quickly."}),s.jsx("pre",{style:{textAlign:"left",whiteSpace:"pre-wrap",background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:12,padding:12},children:this.state.message})]})}):this.props.children}}qo.createRoot(document.getElementById("root")).render(s.jsx(Ct.StrictMode,{children:s.jsx(fg,{children:s.jsx(dg,{})})}));
