function ST(n,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const r in i)if(r!=="default"&&!(r in n)){const s=Object.getOwnPropertyDescriptor(i,r);s&&Object.defineProperty(n,r,s.get?s:{enumerable:!0,get:()=>i[r]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function yT(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var bS={exports:{}},Jd={},PS={exports:{}},tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hc=Symbol.for("react.element"),MT=Symbol.for("react.portal"),ET=Symbol.for("react.fragment"),TT=Symbol.for("react.strict_mode"),wT=Symbol.for("react.profiler"),AT=Symbol.for("react.provider"),RT=Symbol.for("react.context"),CT=Symbol.for("react.forward_ref"),bT=Symbol.for("react.suspense"),PT=Symbol.for("react.memo"),LT=Symbol.for("react.lazy"),I0=Symbol.iterator;function NT(n){return n===null||typeof n!="object"?null:(n=I0&&n[I0]||n["@@iterator"],typeof n=="function"?n:null)}var LS={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},NS=Object.assign,DS={};function Ll(n,e,t){this.props=n,this.context=e,this.refs=DS,this.updater=t||LS}Ll.prototype.isReactComponent={};Ll.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ll.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function IS(){}IS.prototype=Ll.prototype;function Kg(n,e,t){this.props=n,this.context=e,this.refs=DS,this.updater=t||LS}var Zg=Kg.prototype=new IS;Zg.constructor=Kg;NS(Zg,Ll.prototype);Zg.isPureReactComponent=!0;var U0=Array.isArray,US=Object.prototype.hasOwnProperty,Qg={current:null},FS={key:!0,ref:!0,__self:!0,__source:!0};function OS(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)US.call(e,i)&&!FS.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:hc,type:n,key:s,ref:a,props:r,_owner:Qg.current}}function DT(n,e){return{$$typeof:hc,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Jg(n){return typeof n=="object"&&n!==null&&n.$$typeof===hc}function IT(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var F0=/\/+/g;function Rh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?IT(""+n.key):e.toString(36)}function bf(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case hc:case MT:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+Rh(a,0):i,U0(r)?(t="",n!=null&&(t=n.replace(F0,"$&/")+"/"),bf(r,e,t,"",function(u){return u})):r!=null&&(Jg(r)&&(r=DT(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(F0,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",U0(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+Rh(s,o);a+=bf(s,e,t,l,r)}else if(l=NT(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+Rh(s,o++),a+=bf(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Cc(n,e,t){if(n==null)return n;var i=[],r=0;return bf(n,i,"","",function(s){return e.call(t,s,r++)}),i}function UT(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ci={current:null},Pf={transition:null},FT={ReactCurrentDispatcher:ci,ReactCurrentBatchConfig:Pf,ReactCurrentOwner:Qg};function kS(){throw Error("act(...) is not supported in production builds of React.")}tt.Children={map:Cc,forEach:function(n,e,t){Cc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Cc(n,function(){e++}),e},toArray:function(n){return Cc(n,function(e){return e})||[]},only:function(n){if(!Jg(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};tt.Component=Ll;tt.Fragment=ET;tt.Profiler=wT;tt.PureComponent=Kg;tt.StrictMode=TT;tt.Suspense=bT;tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=FT;tt.act=kS;tt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=NS({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Qg.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)US.call(e,l)&&!FS.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:hc,type:n.type,key:r,ref:s,props:i,_owner:a}};tt.createContext=function(n){return n={$$typeof:RT,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:AT,_context:n},n.Consumer=n};tt.createElement=OS;tt.createFactory=function(n){var e=OS.bind(null,n);return e.type=n,e};tt.createRef=function(){return{current:null}};tt.forwardRef=function(n){return{$$typeof:CT,render:n}};tt.isValidElement=Jg;tt.lazy=function(n){return{$$typeof:LT,_payload:{_status:-1,_result:n},_init:UT}};tt.memo=function(n,e){return{$$typeof:PT,type:n,compare:e===void 0?null:e}};tt.startTransition=function(n){var e=Pf.transition;Pf.transition={};try{n()}finally{Pf.transition=e}};tt.unstable_act=kS;tt.useCallback=function(n,e){return ci.current.useCallback(n,e)};tt.useContext=function(n){return ci.current.useContext(n)};tt.useDebugValue=function(){};tt.useDeferredValue=function(n){return ci.current.useDeferredValue(n)};tt.useEffect=function(n,e){return ci.current.useEffect(n,e)};tt.useId=function(){return ci.current.useId()};tt.useImperativeHandle=function(n,e,t){return ci.current.useImperativeHandle(n,e,t)};tt.useInsertionEffect=function(n,e){return ci.current.useInsertionEffect(n,e)};tt.useLayoutEffect=function(n,e){return ci.current.useLayoutEffect(n,e)};tt.useMemo=function(n,e){return ci.current.useMemo(n,e)};tt.useReducer=function(n,e,t){return ci.current.useReducer(n,e,t)};tt.useRef=function(n){return ci.current.useRef(n)};tt.useState=function(n){return ci.current.useState(n)};tt.useSyncExternalStore=function(n,e,t){return ci.current.useSyncExternalStore(n,e,t)};tt.useTransition=function(){return ci.current.useTransition()};tt.version="18.3.1";PS.exports=tt;var de=PS.exports;const OT=yT(de),kT=ST({__proto__:null,default:OT},[de]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var BT=de,zT=Symbol.for("react.element"),HT=Symbol.for("react.fragment"),GT=Object.prototype.hasOwnProperty,VT=BT.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,WT={key:!0,ref:!0,__self:!0,__source:!0};function BS(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)GT.call(e,i)&&!WT.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:zT,type:n,key:s,ref:a,props:r,_owner:VT.current}}Jd.Fragment=HT;Jd.jsx=BS;Jd.jsxs=BS;bS.exports=Jd;var C=bS.exports,zS={exports:{}},Yi={},HS={exports:{}},GS={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(z,k){var b=z.length;z.push(k);e:for(;0<b;){var K=b-1>>>1,ce=z[K];if(0<r(ce,k))z[K]=k,z[b]=ce,b=K;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var k=z[0],b=z.pop();if(b!==k){z[0]=b;e:for(var K=0,ce=z.length,Ue=ce>>>1;K<Ue;){var q=2*(K+1)-1,ue=z[q],ye=q+1,we=z[ye];if(0>r(ue,b))ye<ce&&0>r(we,ue)?(z[K]=we,z[ye]=b,K=ye):(z[K]=ue,z[q]=b,K=q);else if(ye<ce&&0>r(we,b))z[K]=we,z[ye]=b,K=ye;else break e}}return k}function r(z,k){var b=z.sortIndex-k.sortIndex;return b!==0?b:z.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],u=[],c=1,d=null,f=3,h=!1,_=!1,x=!1,m=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(z){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=z)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function y(z){if(x=!1,S(z),!_)if(t(l)!==null)_=!0,Y(E);else{var k=t(u);k!==null&&O(y,k.startTime-z)}}function E(z,k){_=!1,x&&(x=!1,p(M),M=-1),h=!0;var b=f;try{for(S(k),d=t(l);d!==null&&(!(d.expirationTime>k)||z&&!I());){var K=d.callback;if(typeof K=="function"){d.callback=null,f=d.priorityLevel;var ce=K(d.expirationTime<=k);k=n.unstable_now(),typeof ce=="function"?d.callback=ce:d===t(l)&&i(l),S(k)}else i(l);d=t(l)}if(d!==null)var Ue=!0;else{var q=t(u);q!==null&&O(y,q.startTime-k),Ue=!1}return Ue}finally{d=null,f=b,h=!1}}var w=!1,v=null,M=-1,L=5,R=-1;function I(){return!(n.unstable_now()-R<L)}function U(){if(v!==null){var z=n.unstable_now();R=z;var k=!0;try{k=v(!0,z)}finally{k?W():(w=!1,v=null)}}else w=!1}var W;if(typeof g=="function")W=function(){g(U)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,H=D.port2;D.port1.onmessage=U,W=function(){H.postMessage(null)}}else W=function(){m(U,0)};function Y(z){v=z,w||(w=!0,W())}function O(z,k){M=m(function(){z(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){_||h||(_=!0,Y(E))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(z){switch(f){case 1:case 2:case 3:var k=3;break;default:k=f}var b=f;f=k;try{return z()}finally{f=b}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,k){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var b=f;f=z;try{return k()}finally{f=b}},n.unstable_scheduleCallback=function(z,k,b){var K=n.unstable_now();switch(typeof b=="object"&&b!==null?(b=b.delay,b=typeof b=="number"&&0<b?K+b:K):b=K,z){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=b+ce,z={id:c++,callback:k,priorityLevel:z,startTime:b,expirationTime:ce,sortIndex:-1},b>K?(z.sortIndex=b,e(u,z),t(l)===null&&z===t(u)&&(x?(p(M),M=-1):x=!0,O(y,b-K))):(z.sortIndex=ce,e(l,z),_||h||(_=!0,Y(E))),z},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(z){var k=f;return function(){var b=f;f=k;try{return z.apply(this,arguments)}finally{f=b}}}})(GS);HS.exports=GS;var XT=HS.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $T=de,Wi=XT;function pe(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var VS=new Set,Iu={};function uo(n,e){hl(n,e),hl(n+"Capture",e)}function hl(n,e){for(Iu[n]=e,n=0;n<e.length;n++)VS.add(e[n])}var ms=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wp=Object.prototype.hasOwnProperty,YT=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,O0={},k0={};function qT(n){return Wp.call(k0,n)?!0:Wp.call(O0,n)?!1:YT.test(n)?k0[n]=!0:(O0[n]=!0,!1)}function jT(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function KT(n,e,t,i){if(e===null||typeof e>"u"||jT(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function fi(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var On={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){On[n]=new fi(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];On[e]=new fi(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){On[n]=new fi(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){On[n]=new fi(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){On[n]=new fi(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){On[n]=new fi(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){On[n]=new fi(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){On[n]=new fi(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){On[n]=new fi(n,5,!1,n.toLowerCase(),null,!1,!1)});var e_=/[\-:]([a-z])/g;function t_(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(e_,t_);On[e]=new fi(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(e_,t_);On[e]=new fi(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(e_,t_);On[e]=new fi(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){On[n]=new fi(n,1,!1,n.toLowerCase(),null,!1,!1)});On.xlinkHref=new fi("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){On[n]=new fi(n,1,!1,n.toLowerCase(),null,!0,!0)});function n_(n,e,t,i){var r=On.hasOwnProperty(e)?On[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(KT(e,t,r,i)&&(t=null),i||r===null?qT(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var ys=$T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,bc=Symbol.for("react.element"),Oo=Symbol.for("react.portal"),ko=Symbol.for("react.fragment"),i_=Symbol.for("react.strict_mode"),Xp=Symbol.for("react.profiler"),WS=Symbol.for("react.provider"),XS=Symbol.for("react.context"),r_=Symbol.for("react.forward_ref"),$p=Symbol.for("react.suspense"),Yp=Symbol.for("react.suspense_list"),s_=Symbol.for("react.memo"),Ns=Symbol.for("react.lazy"),$S=Symbol.for("react.offscreen"),B0=Symbol.iterator;function kl(n){return n===null||typeof n!="object"?null:(n=B0&&n[B0]||n["@@iterator"],typeof n=="function"?n:null)}var $t=Object.assign,Ch;function eu(n){if(Ch===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Ch=e&&e[1]||""}return`
`+Ch+n}var bh=!1;function Ph(n,e){if(!n||bh)return"";bh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{bh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?eu(n):""}function ZT(n){switch(n.tag){case 5:return eu(n.type);case 16:return eu("Lazy");case 13:return eu("Suspense");case 19:return eu("SuspenseList");case 0:case 2:case 15:return n=Ph(n.type,!1),n;case 11:return n=Ph(n.type.render,!1),n;case 1:return n=Ph(n.type,!0),n;default:return""}}function qp(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ko:return"Fragment";case Oo:return"Portal";case Xp:return"Profiler";case i_:return"StrictMode";case $p:return"Suspense";case Yp:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case XS:return(n.displayName||"Context")+".Consumer";case WS:return(n._context.displayName||"Context")+".Provider";case r_:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case s_:return e=n.displayName||null,e!==null?e:qp(n.type)||"Memo";case Ns:e=n._payload,n=n._init;try{return qp(n(e))}catch{}}return null}function QT(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return qp(e);case 8:return e===i_?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function oa(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function YS(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function JT(n){var e=YS(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Pc(n){n._valueTracker||(n._valueTracker=JT(n))}function qS(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=YS(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function id(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function jp(n,e){var t=e.checked;return $t({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function z0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=oa(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function jS(n,e){e=e.checked,e!=null&&n_(n,"checked",e,!1)}function Kp(n,e){jS(n,e);var t=oa(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Zp(n,e.type,t):e.hasOwnProperty("defaultValue")&&Zp(n,e.type,oa(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function H0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Zp(n,e,t){(e!=="number"||id(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var tu=Array.isArray;function Qo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+oa(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Qp(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(pe(91));return $t({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function G0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(pe(92));if(tu(t)){if(1<t.length)throw Error(pe(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:oa(t)}}function KS(n,e){var t=oa(e.value),i=oa(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function V0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function ZS(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Jp(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?ZS(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Lc,QS=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Lc=Lc||document.createElement("div"),Lc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Lc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Uu(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var hu={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ew=["Webkit","ms","Moz","O"];Object.keys(hu).forEach(function(n){ew.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),hu[e]=hu[n]})});function JS(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||hu.hasOwnProperty(n)&&hu[n]?(""+e).trim():e+"px"}function ey(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=JS(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var tw=$t({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function em(n,e){if(e){if(tw[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(pe(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(pe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(pe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(pe(62))}}function tm(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nm=null;function a_(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var im=null,Jo=null,el=null;function W0(n){if(n=gc(n)){if(typeof im!="function")throw Error(pe(280));var e=n.stateNode;e&&(e=rh(e),im(n.stateNode,n.type,e))}}function ty(n){Jo?el?el.push(n):el=[n]:Jo=n}function ny(){if(Jo){var n=Jo,e=el;if(el=Jo=null,W0(n),e)for(n=0;n<e.length;n++)W0(e[n])}}function iy(n,e){return n(e)}function ry(){}var Lh=!1;function sy(n,e,t){if(Lh)return n(e,t);Lh=!0;try{return iy(n,e,t)}finally{Lh=!1,(Jo!==null||el!==null)&&(ry(),ny())}}function Fu(n,e){var t=n.stateNode;if(t===null)return null;var i=rh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(pe(231,e,typeof t));return t}var rm=!1;if(ms)try{var Bl={};Object.defineProperty(Bl,"passive",{get:function(){rm=!0}}),window.addEventListener("test",Bl,Bl),window.removeEventListener("test",Bl,Bl)}catch{rm=!1}function nw(n,e,t,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var pu=!1,rd=null,sd=!1,sm=null,iw={onError:function(n){pu=!0,rd=n}};function rw(n,e,t,i,r,s,a,o,l){pu=!1,rd=null,nw.apply(iw,arguments)}function sw(n,e,t,i,r,s,a,o,l){if(rw.apply(this,arguments),pu){if(pu){var u=rd;pu=!1,rd=null}else throw Error(pe(198));sd||(sd=!0,sm=u)}}function co(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function ay(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function X0(n){if(co(n)!==n)throw Error(pe(188))}function aw(n){var e=n.alternate;if(!e){if(e=co(n),e===null)throw Error(pe(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return X0(r),n;if(s===i)return X0(r),e;s=s.sibling}throw Error(pe(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(pe(189))}}if(t.alternate!==i)throw Error(pe(190))}if(t.tag!==3)throw Error(pe(188));return t.stateNode.current===t?n:e}function oy(n){return n=aw(n),n!==null?ly(n):null}function ly(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=ly(n);if(e!==null)return e;n=n.sibling}return null}var uy=Wi.unstable_scheduleCallback,$0=Wi.unstable_cancelCallback,ow=Wi.unstable_shouldYield,lw=Wi.unstable_requestPaint,rn=Wi.unstable_now,uw=Wi.unstable_getCurrentPriorityLevel,o_=Wi.unstable_ImmediatePriority,cy=Wi.unstable_UserBlockingPriority,ad=Wi.unstable_NormalPriority,cw=Wi.unstable_LowPriority,fy=Wi.unstable_IdlePriority,eh=null,zr=null;function fw(n){if(zr&&typeof zr.onCommitFiberRoot=="function")try{zr.onCommitFiberRoot(eh,n,void 0,(n.current.flags&128)===128)}catch{}}var Mr=Math.clz32?Math.clz32:pw,dw=Math.log,hw=Math.LN2;function pw(n){return n>>>=0,n===0?32:31-(dw(n)/hw|0)|0}var Nc=64,Dc=4194304;function nu(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function od(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=nu(o):(s&=a,s!==0&&(i=nu(s)))}else a=t&~r,a!==0?i=nu(a):s!==0&&(i=nu(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Mr(e),r=1<<t,i|=n[t],e&=~r;return i}function mw(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gw(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Mr(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=mw(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function am(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function dy(){var n=Nc;return Nc<<=1,!(Nc&4194240)&&(Nc=64),n}function Nh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function pc(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Mr(e),n[e]=t}function _w(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Mr(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function l_(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Mr(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var wt=0;function hy(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var py,u_,my,gy,_y,om=!1,Ic=[],qs=null,js=null,Ks=null,Ou=new Map,ku=new Map,Us=[],vw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Y0(n,e){switch(n){case"focusin":case"focusout":qs=null;break;case"dragenter":case"dragleave":js=null;break;case"mouseover":case"mouseout":Ks=null;break;case"pointerover":case"pointerout":Ou.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ku.delete(e.pointerId)}}function zl(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=gc(e),e!==null&&u_(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function xw(n,e,t,i,r){switch(e){case"focusin":return qs=zl(qs,n,e,t,i,r),!0;case"dragenter":return js=zl(js,n,e,t,i,r),!0;case"mouseover":return Ks=zl(Ks,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ou.set(s,zl(Ou.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ku.set(s,zl(ku.get(s)||null,n,e,t,i,r)),!0}return!1}function vy(n){var e=Oa(n.target);if(e!==null){var t=co(e);if(t!==null){if(e=t.tag,e===13){if(e=ay(t),e!==null){n.blockedOn=e,_y(n.priority,function(){my(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Lf(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=lm(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);nm=i,t.target.dispatchEvent(i),nm=null}else return e=gc(t),e!==null&&u_(e),n.blockedOn=t,!1;e.shift()}return!0}function q0(n,e,t){Lf(n)&&t.delete(e)}function Sw(){om=!1,qs!==null&&Lf(qs)&&(qs=null),js!==null&&Lf(js)&&(js=null),Ks!==null&&Lf(Ks)&&(Ks=null),Ou.forEach(q0),ku.forEach(q0)}function Hl(n,e){n.blockedOn===e&&(n.blockedOn=null,om||(om=!0,Wi.unstable_scheduleCallback(Wi.unstable_NormalPriority,Sw)))}function Bu(n){function e(r){return Hl(r,n)}if(0<Ic.length){Hl(Ic[0],n);for(var t=1;t<Ic.length;t++){var i=Ic[t];i.blockedOn===n&&(i.blockedOn=null)}}for(qs!==null&&Hl(qs,n),js!==null&&Hl(js,n),Ks!==null&&Hl(Ks,n),Ou.forEach(e),ku.forEach(e),t=0;t<Us.length;t++)i=Us[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Us.length&&(t=Us[0],t.blockedOn===null);)vy(t),t.blockedOn===null&&Us.shift()}var tl=ys.ReactCurrentBatchConfig,ld=!0;function yw(n,e,t,i){var r=wt,s=tl.transition;tl.transition=null;try{wt=1,c_(n,e,t,i)}finally{wt=r,tl.transition=s}}function Mw(n,e,t,i){var r=wt,s=tl.transition;tl.transition=null;try{wt=4,c_(n,e,t,i)}finally{wt=r,tl.transition=s}}function c_(n,e,t,i){if(ld){var r=lm(n,e,t,i);if(r===null)Gh(n,e,i,ud,t),Y0(n,i);else if(xw(r,n,e,t,i))i.stopPropagation();else if(Y0(n,i),e&4&&-1<vw.indexOf(n)){for(;r!==null;){var s=gc(r);if(s!==null&&py(s),s=lm(n,e,t,i),s===null&&Gh(n,e,i,ud,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Gh(n,e,i,null,t)}}var ud=null;function lm(n,e,t,i){if(ud=null,n=a_(i),n=Oa(n),n!==null)if(e=co(n),e===null)n=null;else if(t=e.tag,t===13){if(n=ay(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return ud=n,null}function xy(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uw()){case o_:return 1;case cy:return 4;case ad:case cw:return 16;case fy:return 536870912;default:return 16}default:return 16}}var ks=null,f_=null,Nf=null;function Sy(){if(Nf)return Nf;var n,e=f_,t=e.length,i,r="value"in ks?ks.value:ks.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Nf=r.slice(n,1<i?1-i:void 0)}function Df(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Uc(){return!0}function j0(){return!1}function qi(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Uc:j0,this.isPropagationStopped=j0,this}return $t(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Uc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Uc)},persist:function(){},isPersistent:Uc}),e}var Nl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},d_=qi(Nl),mc=$t({},Nl,{view:0,detail:0}),Ew=qi(mc),Dh,Ih,Gl,th=$t({},mc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:h_,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Gl&&(Gl&&n.type==="mousemove"?(Dh=n.screenX-Gl.screenX,Ih=n.screenY-Gl.screenY):Ih=Dh=0,Gl=n),Dh)},movementY:function(n){return"movementY"in n?n.movementY:Ih}}),K0=qi(th),Tw=$t({},th,{dataTransfer:0}),ww=qi(Tw),Aw=$t({},mc,{relatedTarget:0}),Uh=qi(Aw),Rw=$t({},Nl,{animationName:0,elapsedTime:0,pseudoElement:0}),Cw=qi(Rw),bw=$t({},Nl,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Pw=qi(bw),Lw=$t({},Nl,{data:0}),Z0=qi(Lw),Nw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Iw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Uw(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Iw[n])?!!e[n]:!1}function h_(){return Uw}var Fw=$t({},mc,{key:function(n){if(n.key){var e=Nw[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Df(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Dw[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:h_,charCode:function(n){return n.type==="keypress"?Df(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Df(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Ow=qi(Fw),kw=$t({},th,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Q0=qi(kw),Bw=$t({},mc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:h_}),zw=qi(Bw),Hw=$t({},Nl,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gw=qi(Hw),Vw=$t({},th,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Ww=qi(Vw),Xw=[9,13,27,32],p_=ms&&"CompositionEvent"in window,mu=null;ms&&"documentMode"in document&&(mu=document.documentMode);var $w=ms&&"TextEvent"in window&&!mu,yy=ms&&(!p_||mu&&8<mu&&11>=mu),J0=" ",ev=!1;function My(n,e){switch(n){case"keyup":return Xw.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ey(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Bo=!1;function Yw(n,e){switch(n){case"compositionend":return Ey(e);case"keypress":return e.which!==32?null:(ev=!0,J0);case"textInput":return n=e.data,n===J0&&ev?null:n;default:return null}}function qw(n,e){if(Bo)return n==="compositionend"||!p_&&My(n,e)?(n=Sy(),Nf=f_=ks=null,Bo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return yy&&e.locale!=="ko"?null:e.data;default:return null}}var jw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tv(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!jw[n.type]:e==="textarea"}function Ty(n,e,t,i){ty(i),e=cd(e,"onChange"),0<e.length&&(t=new d_("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var gu=null,zu=null;function Kw(n){Uy(n,0)}function nh(n){var e=Go(n);if(qS(e))return n}function Zw(n,e){if(n==="change")return e}var wy=!1;if(ms){var Fh;if(ms){var Oh="oninput"in document;if(!Oh){var nv=document.createElement("div");nv.setAttribute("oninput","return;"),Oh=typeof nv.oninput=="function"}Fh=Oh}else Fh=!1;wy=Fh&&(!document.documentMode||9<document.documentMode)}function iv(){gu&&(gu.detachEvent("onpropertychange",Ay),zu=gu=null)}function Ay(n){if(n.propertyName==="value"&&nh(zu)){var e=[];Ty(e,zu,n,a_(n)),sy(Kw,e)}}function Qw(n,e,t){n==="focusin"?(iv(),gu=e,zu=t,gu.attachEvent("onpropertychange",Ay)):n==="focusout"&&iv()}function Jw(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return nh(zu)}function eA(n,e){if(n==="click")return nh(e)}function tA(n,e){if(n==="input"||n==="change")return nh(e)}function nA(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Tr=typeof Object.is=="function"?Object.is:nA;function Hu(n,e){if(Tr(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Wp.call(e,r)||!Tr(n[r],e[r]))return!1}return!0}function rv(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function sv(n,e){var t=rv(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=rv(t)}}function Ry(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Ry(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Cy(){for(var n=window,e=id();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=id(n.document)}return e}function m_(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function iA(n){var e=Cy(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Ry(t.ownerDocument.documentElement,t)){if(i!==null&&m_(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=sv(t,s);var a=sv(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var rA=ms&&"documentMode"in document&&11>=document.documentMode,zo=null,um=null,_u=null,cm=!1;function av(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;cm||zo==null||zo!==id(i)||(i=zo,"selectionStart"in i&&m_(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),_u&&Hu(_u,i)||(_u=i,i=cd(um,"onSelect"),0<i.length&&(e=new d_("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=zo)))}function Fc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ho={animationend:Fc("Animation","AnimationEnd"),animationiteration:Fc("Animation","AnimationIteration"),animationstart:Fc("Animation","AnimationStart"),transitionend:Fc("Transition","TransitionEnd")},kh={},by={};ms&&(by=document.createElement("div").style,"AnimationEvent"in window||(delete Ho.animationend.animation,delete Ho.animationiteration.animation,delete Ho.animationstart.animation),"TransitionEvent"in window||delete Ho.transitionend.transition);function ih(n){if(kh[n])return kh[n];if(!Ho[n])return n;var e=Ho[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in by)return kh[n]=e[t];return n}var Py=ih("animationend"),Ly=ih("animationiteration"),Ny=ih("animationstart"),Dy=ih("transitionend"),Iy=new Map,ov="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _a(n,e){Iy.set(n,e),uo(e,[n])}for(var Bh=0;Bh<ov.length;Bh++){var zh=ov[Bh],sA=zh.toLowerCase(),aA=zh[0].toUpperCase()+zh.slice(1);_a(sA,"on"+aA)}_a(Py,"onAnimationEnd");_a(Ly,"onAnimationIteration");_a(Ny,"onAnimationStart");_a("dblclick","onDoubleClick");_a("focusin","onFocus");_a("focusout","onBlur");_a(Dy,"onTransitionEnd");hl("onMouseEnter",["mouseout","mouseover"]);hl("onMouseLeave",["mouseout","mouseover"]);hl("onPointerEnter",["pointerout","pointerover"]);hl("onPointerLeave",["pointerout","pointerover"]);uo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));uo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));uo("onBeforeInput",["compositionend","keypress","textInput","paste"]);uo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var iu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oA=new Set("cancel close invalid load scroll toggle".split(" ").concat(iu));function lv(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,sw(i,e,void 0,n),n.currentTarget=null}function Uy(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;lv(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;lv(r,o,u),s=l}}}if(sd)throw n=sm,sd=!1,sm=null,n}function It(n,e){var t=e[mm];t===void 0&&(t=e[mm]=new Set);var i=n+"__bubble";t.has(i)||(Fy(e,n,2,!1),t.add(i))}function Hh(n,e,t){var i=0;e&&(i|=4),Fy(t,n,i,e)}var Oc="_reactListening"+Math.random().toString(36).slice(2);function Gu(n){if(!n[Oc]){n[Oc]=!0,VS.forEach(function(t){t!=="selectionchange"&&(oA.has(t)||Hh(t,!1,n),Hh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Oc]||(e[Oc]=!0,Hh("selectionchange",!1,e))}}function Fy(n,e,t,i){switch(xy(e)){case 1:var r=yw;break;case 4:r=Mw;break;default:r=c_}t=r.bind(null,e,t,n),r=void 0,!rm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Gh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Oa(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}sy(function(){var u=s,c=a_(t),d=[];e:{var f=Iy.get(n);if(f!==void 0){var h=d_,_=n;switch(n){case"keypress":if(Df(t)===0)break e;case"keydown":case"keyup":h=Ow;break;case"focusin":_="focus",h=Uh;break;case"focusout":_="blur",h=Uh;break;case"beforeblur":case"afterblur":h=Uh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=K0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=ww;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=zw;break;case Py:case Ly:case Ny:h=Cw;break;case Dy:h=Gw;break;case"scroll":h=Ew;break;case"wheel":h=Ww;break;case"copy":case"cut":case"paste":h=Pw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Q0}var x=(e&4)!==0,m=!x&&n==="scroll",p=x?f!==null?f+"Capture":null:f;x=[];for(var g=u,S;g!==null;){S=g;var y=S.stateNode;if(S.tag===5&&y!==null&&(S=y,p!==null&&(y=Fu(g,p),y!=null&&x.push(Vu(g,y,S)))),m)break;g=g.return}0<x.length&&(f=new h(f,_,null,t,c),d.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",h=n==="mouseout"||n==="pointerout",f&&t!==nm&&(_=t.relatedTarget||t.fromElement)&&(Oa(_)||_[gs]))break e;if((h||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,h?(_=t.relatedTarget||t.toElement,h=u,_=_?Oa(_):null,_!==null&&(m=co(_),_!==m||_.tag!==5&&_.tag!==6)&&(_=null)):(h=null,_=u),h!==_)){if(x=K0,y="onMouseLeave",p="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(x=Q0,y="onPointerLeave",p="onPointerEnter",g="pointer"),m=h==null?f:Go(h),S=_==null?f:Go(_),f=new x(y,g+"leave",h,t,c),f.target=m,f.relatedTarget=S,y=null,Oa(c)===u&&(x=new x(p,g+"enter",_,t,c),x.target=S,x.relatedTarget=m,y=x),m=y,h&&_)t:{for(x=h,p=_,g=0,S=x;S;S=_o(S))g++;for(S=0,y=p;y;y=_o(y))S++;for(;0<g-S;)x=_o(x),g--;for(;0<S-g;)p=_o(p),S--;for(;g--;){if(x===p||p!==null&&x===p.alternate)break t;x=_o(x),p=_o(p)}x=null}else x=null;h!==null&&uv(d,f,h,x,!1),_!==null&&m!==null&&uv(d,m,_,x,!0)}}e:{if(f=u?Go(u):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var E=Zw;else if(tv(f))if(wy)E=tA;else{E=Jw;var w=Qw}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=eA);if(E&&(E=E(n,u))){Ty(d,E,t,c);break e}w&&w(n,f,u),n==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&Zp(f,"number",f.value)}switch(w=u?Go(u):window,n){case"focusin":(tv(w)||w.contentEditable==="true")&&(zo=w,um=u,_u=null);break;case"focusout":_u=um=zo=null;break;case"mousedown":cm=!0;break;case"contextmenu":case"mouseup":case"dragend":cm=!1,av(d,t,c);break;case"selectionchange":if(rA)break;case"keydown":case"keyup":av(d,t,c)}var v;if(p_)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Bo?My(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(yy&&t.locale!=="ko"&&(Bo||M!=="onCompositionStart"?M==="onCompositionEnd"&&Bo&&(v=Sy()):(ks=c,f_="value"in ks?ks.value:ks.textContent,Bo=!0)),w=cd(u,M),0<w.length&&(M=new Z0(M,n,null,t,c),d.push({event:M,listeners:w}),v?M.data=v:(v=Ey(t),v!==null&&(M.data=v)))),(v=$w?Yw(n,t):qw(n,t))&&(u=cd(u,"onBeforeInput"),0<u.length&&(c=new Z0("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=v))}Uy(d,e)})}function Vu(n,e,t){return{instance:n,listener:e,currentTarget:t}}function cd(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Fu(n,t),s!=null&&i.unshift(Vu(n,s,r)),s=Fu(n,e),s!=null&&i.push(Vu(n,s,r))),n=n.return}return i}function _o(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function uv(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Fu(t,s),l!=null&&a.unshift(Vu(t,l,o))):r||(l=Fu(t,s),l!=null&&a.push(Vu(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var lA=/\r\n?/g,uA=/\u0000|\uFFFD/g;function cv(n){return(typeof n=="string"?n:""+n).replace(lA,`
`).replace(uA,"")}function kc(n,e,t){if(e=cv(e),cv(n)!==e&&t)throw Error(pe(425))}function fd(){}var fm=null,dm=null;function hm(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var pm=typeof setTimeout=="function"?setTimeout:void 0,cA=typeof clearTimeout=="function"?clearTimeout:void 0,fv=typeof Promise=="function"?Promise:void 0,fA=typeof queueMicrotask=="function"?queueMicrotask:typeof fv<"u"?function(n){return fv.resolve(null).then(n).catch(dA)}:pm;function dA(n){setTimeout(function(){throw n})}function Vh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Bu(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Bu(e)}function Zs(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function dv(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Dl=Math.random().toString(36).slice(2),Ir="__reactFiber$"+Dl,Wu="__reactProps$"+Dl,gs="__reactContainer$"+Dl,mm="__reactEvents$"+Dl,hA="__reactListeners$"+Dl,pA="__reactHandles$"+Dl;function Oa(n){var e=n[Ir];if(e)return e;for(var t=n.parentNode;t;){if(e=t[gs]||t[Ir]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=dv(n);n!==null;){if(t=n[Ir])return t;n=dv(n)}return e}n=t,t=n.parentNode}return null}function gc(n){return n=n[Ir]||n[gs],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Go(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(pe(33))}function rh(n){return n[Wu]||null}var gm=[],Vo=-1;function va(n){return{current:n}}function Ut(n){0>Vo||(n.current=gm[Vo],gm[Vo]=null,Vo--)}function Dt(n,e){Vo++,gm[Vo]=n.current,n.current=e}var la={},Qn=va(la),vi=va(!1),Qa=la;function pl(n,e){var t=n.type.contextTypes;if(!t)return la;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function xi(n){return n=n.childContextTypes,n!=null}function dd(){Ut(vi),Ut(Qn)}function hv(n,e,t){if(Qn.current!==la)throw Error(pe(168));Dt(Qn,e),Dt(vi,t)}function Oy(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(pe(108,QT(n)||"Unknown",r));return $t({},t,i)}function hd(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||la,Qa=Qn.current,Dt(Qn,n),Dt(vi,vi.current),!0}function pv(n,e,t){var i=n.stateNode;if(!i)throw Error(pe(169));t?(n=Oy(n,e,Qa),i.__reactInternalMemoizedMergedChildContext=n,Ut(vi),Ut(Qn),Dt(Qn,n)):Ut(vi),Dt(vi,t)}var ns=null,sh=!1,Wh=!1;function ky(n){ns===null?ns=[n]:ns.push(n)}function mA(n){sh=!0,ky(n)}function xa(){if(!Wh&&ns!==null){Wh=!0;var n=0,e=wt;try{var t=ns;for(wt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}ns=null,sh=!1}catch(r){throw ns!==null&&(ns=ns.slice(n+1)),uy(o_,xa),r}finally{wt=e,Wh=!1}}return null}var Wo=[],Xo=0,pd=null,md=0,Ji=[],er=0,Ja=null,as=1,os="";function La(n,e){Wo[Xo++]=md,Wo[Xo++]=pd,pd=n,md=e}function By(n,e,t){Ji[er++]=as,Ji[er++]=os,Ji[er++]=Ja,Ja=n;var i=as;n=os;var r=32-Mr(i)-1;i&=~(1<<r),t+=1;var s=32-Mr(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,as=1<<32-Mr(e)+r|t<<r|i,os=s+n}else as=1<<s|t<<r|i,os=n}function g_(n){n.return!==null&&(La(n,1),By(n,1,0))}function __(n){for(;n===pd;)pd=Wo[--Xo],Wo[Xo]=null,md=Wo[--Xo],Wo[Xo]=null;for(;n===Ja;)Ja=Ji[--er],Ji[er]=null,os=Ji[--er],Ji[er]=null,as=Ji[--er],Ji[er]=null}var Hi=null,ki=null,kt=!1,xr=null;function zy(n,e){var t=rr(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function mv(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Hi=n,ki=Zs(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Hi=n,ki=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ja!==null?{id:as,overflow:os}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=rr(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Hi=n,ki=null,!0):!1;default:return!1}}function _m(n){return(n.mode&1)!==0&&(n.flags&128)===0}function vm(n){if(kt){var e=ki;if(e){var t=e;if(!mv(n,e)){if(_m(n))throw Error(pe(418));e=Zs(t.nextSibling);var i=Hi;e&&mv(n,e)?zy(i,t):(n.flags=n.flags&-4097|2,kt=!1,Hi=n)}}else{if(_m(n))throw Error(pe(418));n.flags=n.flags&-4097|2,kt=!1,Hi=n}}}function gv(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Hi=n}function Bc(n){if(n!==Hi)return!1;if(!kt)return gv(n),kt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!hm(n.type,n.memoizedProps)),e&&(e=ki)){if(_m(n))throw Hy(),Error(pe(418));for(;e;)zy(n,e),e=Zs(e.nextSibling)}if(gv(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(pe(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ki=Zs(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ki=null}}else ki=Hi?Zs(n.stateNode.nextSibling):null;return!0}function Hy(){for(var n=ki;n;)n=Zs(n.nextSibling)}function ml(){ki=Hi=null,kt=!1}function v_(n){xr===null?xr=[n]:xr.push(n)}var gA=ys.ReactCurrentBatchConfig;function Vl(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(pe(309));var i=t.stateNode}if(!i)throw Error(pe(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(pe(284));if(!t._owner)throw Error(pe(290,n))}return n}function zc(n,e){throw n=Object.prototype.toString.call(e),Error(pe(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function _v(n){var e=n._init;return e(n._payload)}function Gy(n){function e(p,g){if(n){var S=p.deletions;S===null?(p.deletions=[g],p.flags|=16):S.push(g)}}function t(p,g){if(!n)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=ta(p,g),p.index=0,p.sibling=null,p}function s(p,g,S){return p.index=S,n?(S=p.alternate,S!==null?(S=S.index,S<g?(p.flags|=2,g):S):(p.flags|=2,g)):(p.flags|=1048576,g)}function a(p){return n&&p.alternate===null&&(p.flags|=2),p}function o(p,g,S,y){return g===null||g.tag!==6?(g=Zh(S,p.mode,y),g.return=p,g):(g=r(g,S),g.return=p,g)}function l(p,g,S,y){var E=S.type;return E===ko?c(p,g,S.props.children,y,S.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ns&&_v(E)===g.type)?(y=r(g,S.props),y.ref=Vl(p,g,S),y.return=p,y):(y=zf(S.type,S.key,S.props,null,p.mode,y),y.ref=Vl(p,g,S),y.return=p,y)}function u(p,g,S,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==S.containerInfo||g.stateNode.implementation!==S.implementation?(g=Qh(S,p.mode,y),g.return=p,g):(g=r(g,S.children||[]),g.return=p,g)}function c(p,g,S,y,E){return g===null||g.tag!==7?(g=Va(S,p.mode,y,E),g.return=p,g):(g=r(g,S),g.return=p,g)}function d(p,g,S){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Zh(""+g,p.mode,S),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case bc:return S=zf(g.type,g.key,g.props,null,p.mode,S),S.ref=Vl(p,null,g),S.return=p,S;case Oo:return g=Qh(g,p.mode,S),g.return=p,g;case Ns:var y=g._init;return d(p,y(g._payload),S)}if(tu(g)||kl(g))return g=Va(g,p.mode,S,null),g.return=p,g;zc(p,g)}return null}function f(p,g,S,y){var E=g!==null?g.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return E!==null?null:o(p,g,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case bc:return S.key===E?l(p,g,S,y):null;case Oo:return S.key===E?u(p,g,S,y):null;case Ns:return E=S._init,f(p,g,E(S._payload),y)}if(tu(S)||kl(S))return E!==null?null:c(p,g,S,y,null);zc(p,S)}return null}function h(p,g,S,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(S)||null,o(g,p,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case bc:return p=p.get(y.key===null?S:y.key)||null,l(g,p,y,E);case Oo:return p=p.get(y.key===null?S:y.key)||null,u(g,p,y,E);case Ns:var w=y._init;return h(p,g,S,w(y._payload),E)}if(tu(y)||kl(y))return p=p.get(S)||null,c(g,p,y,E,null);zc(g,y)}return null}function _(p,g,S,y){for(var E=null,w=null,v=g,M=g=0,L=null;v!==null&&M<S.length;M++){v.index>M?(L=v,v=null):L=v.sibling;var R=f(p,v,S[M],y);if(R===null){v===null&&(v=L);break}n&&v&&R.alternate===null&&e(p,v),g=s(R,g,M),w===null?E=R:w.sibling=R,w=R,v=L}if(M===S.length)return t(p,v),kt&&La(p,M),E;if(v===null){for(;M<S.length;M++)v=d(p,S[M],y),v!==null&&(g=s(v,g,M),w===null?E=v:w.sibling=v,w=v);return kt&&La(p,M),E}for(v=i(p,v);M<S.length;M++)L=h(v,p,M,S[M],y),L!==null&&(n&&L.alternate!==null&&v.delete(L.key===null?M:L.key),g=s(L,g,M),w===null?E=L:w.sibling=L,w=L);return n&&v.forEach(function(I){return e(p,I)}),kt&&La(p,M),E}function x(p,g,S,y){var E=kl(S);if(typeof E!="function")throw Error(pe(150));if(S=E.call(S),S==null)throw Error(pe(151));for(var w=E=null,v=g,M=g=0,L=null,R=S.next();v!==null&&!R.done;M++,R=S.next()){v.index>M?(L=v,v=null):L=v.sibling;var I=f(p,v,R.value,y);if(I===null){v===null&&(v=L);break}n&&v&&I.alternate===null&&e(p,v),g=s(I,g,M),w===null?E=I:w.sibling=I,w=I,v=L}if(R.done)return t(p,v),kt&&La(p,M),E;if(v===null){for(;!R.done;M++,R=S.next())R=d(p,R.value,y),R!==null&&(g=s(R,g,M),w===null?E=R:w.sibling=R,w=R);return kt&&La(p,M),E}for(v=i(p,v);!R.done;M++,R=S.next())R=h(v,p,M,R.value,y),R!==null&&(n&&R.alternate!==null&&v.delete(R.key===null?M:R.key),g=s(R,g,M),w===null?E=R:w.sibling=R,w=R);return n&&v.forEach(function(U){return e(p,U)}),kt&&La(p,M),E}function m(p,g,S,y){if(typeof S=="object"&&S!==null&&S.type===ko&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case bc:e:{for(var E=S.key,w=g;w!==null;){if(w.key===E){if(E=S.type,E===ko){if(w.tag===7){t(p,w.sibling),g=r(w,S.props.children),g.return=p,p=g;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ns&&_v(E)===w.type){t(p,w.sibling),g=r(w,S.props),g.ref=Vl(p,w,S),g.return=p,p=g;break e}t(p,w);break}else e(p,w);w=w.sibling}S.type===ko?(g=Va(S.props.children,p.mode,y,S.key),g.return=p,p=g):(y=zf(S.type,S.key,S.props,null,p.mode,y),y.ref=Vl(p,g,S),y.return=p,p=y)}return a(p);case Oo:e:{for(w=S.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===S.containerInfo&&g.stateNode.implementation===S.implementation){t(p,g.sibling),g=r(g,S.children||[]),g.return=p,p=g;break e}else{t(p,g);break}else e(p,g);g=g.sibling}g=Qh(S,p.mode,y),g.return=p,p=g}return a(p);case Ns:return w=S._init,m(p,g,w(S._payload),y)}if(tu(S))return _(p,g,S,y);if(kl(S))return x(p,g,S,y);zc(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,g!==null&&g.tag===6?(t(p,g.sibling),g=r(g,S),g.return=p,p=g):(t(p,g),g=Zh(S,p.mode,y),g.return=p,p=g),a(p)):t(p,g)}return m}var gl=Gy(!0),Vy=Gy(!1),gd=va(null),_d=null,$o=null,x_=null;function S_(){x_=$o=_d=null}function y_(n){var e=gd.current;Ut(gd),n._currentValue=e}function xm(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function nl(n,e){_d=n,x_=$o=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(_i=!0),n.firstContext=null)}function ur(n){var e=n._currentValue;if(x_!==n)if(n={context:n,memoizedValue:e,next:null},$o===null){if(_d===null)throw Error(pe(308));$o=n,_d.dependencies={lanes:0,firstContext:n}}else $o=$o.next=n;return e}var ka=null;function M_(n){ka===null?ka=[n]:ka.push(n)}function Wy(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,M_(e)):(t.next=r.next,r.next=t),e.interleaved=t,_s(n,i)}function _s(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Ds=!1;function E_(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Xy(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function cs(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Qs(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,_s(n,t)}return r=i.interleaved,r===null?(e.next=e,M_(i)):(e.next=r.next,r.next=e),i.interleaved=e,_s(n,t)}function If(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,l_(n,t)}}function vv(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function vd(n,e,t,i){var r=n.updateQueue;Ds=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var c=n.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,c=u=l=null,o=s;do{var f=o.lane,h=o.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var _=n,x=o;switch(f=e,h=t,x.tag){case 1:if(_=x.payload,typeof _=="function"){d=_.call(h,d,f);break e}d=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=x.payload,f=typeof _=="function"?_.call(h,d,f):_,f==null)break e;d=$t({},d,f);break e;case 2:Ds=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else h={eventTime:h,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=h,l=d):c=c.next=h,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);to|=a,n.lanes=a,n.memoizedState=d}}function xv(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(pe(191,r));r.call(i)}}}var _c={},Hr=va(_c),Xu=va(_c),$u=va(_c);function Ba(n){if(n===_c)throw Error(pe(174));return n}function T_(n,e){switch(Dt($u,e),Dt(Xu,n),Dt(Hr,_c),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Jp(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Jp(e,n)}Ut(Hr),Dt(Hr,e)}function _l(){Ut(Hr),Ut(Xu),Ut($u)}function $y(n){Ba($u.current);var e=Ba(Hr.current),t=Jp(e,n.type);e!==t&&(Dt(Xu,n),Dt(Hr,t))}function w_(n){Xu.current===n&&(Ut(Hr),Ut(Xu))}var Gt=va(0);function xd(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Xh=[];function A_(){for(var n=0;n<Xh.length;n++)Xh[n]._workInProgressVersionPrimary=null;Xh.length=0}var Uf=ys.ReactCurrentDispatcher,$h=ys.ReactCurrentBatchConfig,eo=0,Xt=null,xn=null,Cn=null,Sd=!1,vu=!1,Yu=0,_A=0;function Hn(){throw Error(pe(321))}function R_(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Tr(n[t],e[t]))return!1;return!0}function C_(n,e,t,i,r,s){if(eo=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Uf.current=n===null||n.memoizedState===null?yA:MA,n=t(i,r),vu){s=0;do{if(vu=!1,Yu=0,25<=s)throw Error(pe(301));s+=1,Cn=xn=null,e.updateQueue=null,Uf.current=EA,n=t(i,r)}while(vu)}if(Uf.current=yd,e=xn!==null&&xn.next!==null,eo=0,Cn=xn=Xt=null,Sd=!1,e)throw Error(pe(300));return n}function b_(){var n=Yu!==0;return Yu=0,n}function br(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?Xt.memoizedState=Cn=n:Cn=Cn.next=n,Cn}function cr(){if(xn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=xn.next;var e=Cn===null?Xt.memoizedState:Cn.next;if(e!==null)Cn=e,xn=n;else{if(n===null)throw Error(pe(310));xn=n,n={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},Cn===null?Xt.memoizedState=Cn=n:Cn=Cn.next=n}return Cn}function qu(n,e){return typeof e=="function"?e(n):e}function Yh(n){var e=cr(),t=e.queue;if(t===null)throw Error(pe(311));t.lastRenderedReducer=n;var i=xn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var c=u.lane;if((eo&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,Xt.lanes|=c,to|=c}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Tr(i,e.memoizedState)||(_i=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Xt.lanes|=s,to|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function qh(n){var e=cr(),t=e.queue;if(t===null)throw Error(pe(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);Tr(s,e.memoizedState)||(_i=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Yy(){}function qy(n,e){var t=Xt,i=cr(),r=e(),s=!Tr(i.memoizedState,r);if(s&&(i.memoizedState=r,_i=!0),i=i.queue,P_(Zy.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Cn!==null&&Cn.memoizedState.tag&1){if(t.flags|=2048,ju(9,Ky.bind(null,t,i,r,e),void 0,null),bn===null)throw Error(pe(349));eo&30||jy(t,e,r)}return r}function jy(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Ky(n,e,t,i){e.value=t,e.getSnapshot=i,Qy(e)&&Jy(n)}function Zy(n,e,t){return t(function(){Qy(e)&&Jy(n)})}function Qy(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Tr(n,t)}catch{return!0}}function Jy(n){var e=_s(n,1);e!==null&&Er(e,n,1,-1)}function Sv(n){var e=br();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:qu,lastRenderedState:n},e.queue=n,n=n.dispatch=SA.bind(null,Xt,n),[e.memoizedState,n]}function ju(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function eM(){return cr().memoizedState}function Ff(n,e,t,i){var r=br();Xt.flags|=n,r.memoizedState=ju(1|e,t,void 0,i===void 0?null:i)}function ah(n,e,t,i){var r=cr();i=i===void 0?null:i;var s=void 0;if(xn!==null){var a=xn.memoizedState;if(s=a.destroy,i!==null&&R_(i,a.deps)){r.memoizedState=ju(e,t,s,i);return}}Xt.flags|=n,r.memoizedState=ju(1|e,t,s,i)}function yv(n,e){return Ff(8390656,8,n,e)}function P_(n,e){return ah(2048,8,n,e)}function tM(n,e){return ah(4,2,n,e)}function nM(n,e){return ah(4,4,n,e)}function iM(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function rM(n,e,t){return t=t!=null?t.concat([n]):null,ah(4,4,iM.bind(null,e,n),t)}function L_(){}function sM(n,e){var t=cr();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&R_(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function aM(n,e){var t=cr();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&R_(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function oM(n,e,t){return eo&21?(Tr(t,e)||(t=dy(),Xt.lanes|=t,to|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,_i=!0),n.memoizedState=t)}function vA(n,e){var t=wt;wt=t!==0&&4>t?t:4,n(!0);var i=$h.transition;$h.transition={};try{n(!1),e()}finally{wt=t,$h.transition=i}}function lM(){return cr().memoizedState}function xA(n,e,t){var i=ea(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},uM(n))cM(e,t);else if(t=Wy(n,e,t,i),t!==null){var r=ui();Er(t,n,i,r),fM(t,e,i)}}function SA(n,e,t){var i=ea(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(uM(n))cM(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,Tr(o,a)){var l=e.interleaved;l===null?(r.next=r,M_(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Wy(n,e,r,i),t!==null&&(r=ui(),Er(t,n,i,r),fM(t,e,i))}}function uM(n){var e=n.alternate;return n===Xt||e!==null&&e===Xt}function cM(n,e){vu=Sd=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function fM(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,l_(n,t)}}var yd={readContext:ur,useCallback:Hn,useContext:Hn,useEffect:Hn,useImperativeHandle:Hn,useInsertionEffect:Hn,useLayoutEffect:Hn,useMemo:Hn,useReducer:Hn,useRef:Hn,useState:Hn,useDebugValue:Hn,useDeferredValue:Hn,useTransition:Hn,useMutableSource:Hn,useSyncExternalStore:Hn,useId:Hn,unstable_isNewReconciler:!1},yA={readContext:ur,useCallback:function(n,e){return br().memoizedState=[n,e===void 0?null:e],n},useContext:ur,useEffect:yv,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Ff(4194308,4,iM.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Ff(4194308,4,n,e)},useInsertionEffect:function(n,e){return Ff(4,2,n,e)},useMemo:function(n,e){var t=br();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=br();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=xA.bind(null,Xt,n),[i.memoizedState,n]},useRef:function(n){var e=br();return n={current:n},e.memoizedState=n},useState:Sv,useDebugValue:L_,useDeferredValue:function(n){return br().memoizedState=n},useTransition:function(){var n=Sv(!1),e=n[0];return n=vA.bind(null,n[1]),br().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Xt,r=br();if(kt){if(t===void 0)throw Error(pe(407));t=t()}else{if(t=e(),bn===null)throw Error(pe(349));eo&30||jy(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,yv(Zy.bind(null,i,s,n),[n]),i.flags|=2048,ju(9,Ky.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=br(),e=bn.identifierPrefix;if(kt){var t=os,i=as;t=(i&~(1<<32-Mr(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Yu++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=_A++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},MA={readContext:ur,useCallback:sM,useContext:ur,useEffect:P_,useImperativeHandle:rM,useInsertionEffect:tM,useLayoutEffect:nM,useMemo:aM,useReducer:Yh,useRef:eM,useState:function(){return Yh(qu)},useDebugValue:L_,useDeferredValue:function(n){var e=cr();return oM(e,xn.memoizedState,n)},useTransition:function(){var n=Yh(qu)[0],e=cr().memoizedState;return[n,e]},useMutableSource:Yy,useSyncExternalStore:qy,useId:lM,unstable_isNewReconciler:!1},EA={readContext:ur,useCallback:sM,useContext:ur,useEffect:P_,useImperativeHandle:rM,useInsertionEffect:tM,useLayoutEffect:nM,useMemo:aM,useReducer:qh,useRef:eM,useState:function(){return qh(qu)},useDebugValue:L_,useDeferredValue:function(n){var e=cr();return xn===null?e.memoizedState=n:oM(e,xn.memoizedState,n)},useTransition:function(){var n=qh(qu)[0],e=cr().memoizedState;return[n,e]},useMutableSource:Yy,useSyncExternalStore:qy,useId:lM,unstable_isNewReconciler:!1};function _r(n,e){if(n&&n.defaultProps){e=$t({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Sm(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:$t({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var oh={isMounted:function(n){return(n=n._reactInternals)?co(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=ui(),r=ea(n),s=cs(i,r);s.payload=e,t!=null&&(s.callback=t),e=Qs(n,s,r),e!==null&&(Er(e,n,r,i),If(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=ui(),r=ea(n),s=cs(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Qs(n,s,r),e!==null&&(Er(e,n,r,i),If(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=ui(),i=ea(n),r=cs(t,i);r.tag=2,e!=null&&(r.callback=e),e=Qs(n,r,i),e!==null&&(Er(e,n,i,t),If(e,n,i))}};function Mv(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Hu(t,i)||!Hu(r,s):!0}function dM(n,e,t){var i=!1,r=la,s=e.contextType;return typeof s=="object"&&s!==null?s=ur(s):(r=xi(e)?Qa:Qn.current,i=e.contextTypes,s=(i=i!=null)?pl(n,r):la),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=oh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Ev(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&oh.enqueueReplaceState(e,e.state,null)}function ym(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},E_(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ur(s):(s=xi(e)?Qa:Qn.current,r.context=pl(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Sm(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&oh.enqueueReplaceState(r,r.state,null),vd(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function vl(n,e){try{var t="",i=e;do t+=ZT(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function jh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Mm(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var TA=typeof WeakMap=="function"?WeakMap:Map;function hM(n,e,t){t=cs(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ed||(Ed=!0,Nm=i),Mm(n,e)},t}function pM(n,e,t){t=cs(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Mm(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Mm(n,e),typeof i!="function"&&(Js===null?Js=new Set([this]):Js.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Tv(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new TA;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=kA.bind(null,n,e,t),e.then(n,n))}function wv(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Av(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=cs(-1,1),e.tag=2,Qs(t,e,1))),t.lanes|=1),n)}var wA=ys.ReactCurrentOwner,_i=!1;function ri(n,e,t,i){e.child=n===null?Vy(e,null,t,i):gl(e,n.child,t,i)}function Rv(n,e,t,i,r){t=t.render;var s=e.ref;return nl(e,r),i=C_(n,e,t,i,s,r),t=b_(),n!==null&&!_i?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,vs(n,e,r)):(kt&&t&&g_(e),e.flags|=1,ri(n,e,i,r),e.child)}function Cv(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!B_(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,mM(n,e,s,i,r)):(n=zf(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Hu,t(a,i)&&n.ref===e.ref)return vs(n,e,r)}return e.flags|=1,n=ta(s,i),n.ref=e.ref,n.return=e,e.child=n}function mM(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Hu(s,i)&&n.ref===e.ref)if(_i=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(_i=!0);else return e.lanes=n.lanes,vs(n,e,r)}return Em(n,e,t,i,r)}function gM(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(qo,Ni),Ni|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Dt(qo,Ni),Ni|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Dt(qo,Ni),Ni|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Dt(qo,Ni),Ni|=i;return ri(n,e,r,t),e.child}function _M(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Em(n,e,t,i,r){var s=xi(t)?Qa:Qn.current;return s=pl(e,s),nl(e,r),t=C_(n,e,t,i,s,r),i=b_(),n!==null&&!_i?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,vs(n,e,r)):(kt&&i&&g_(e),e.flags|=1,ri(n,e,t,r),e.child)}function bv(n,e,t,i,r){if(xi(t)){var s=!0;hd(e)}else s=!1;if(nl(e,r),e.stateNode===null)Of(n,e),dM(e,t,i),ym(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=t.contextType;typeof u=="object"&&u!==null?u=ur(u):(u=xi(t)?Qa:Qn.current,u=pl(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&Ev(e,a,i,u),Ds=!1;var f=e.memoizedState;a.state=f,vd(e,i,a,r),l=e.memoizedState,o!==i||f!==l||vi.current||Ds?(typeof c=="function"&&(Sm(e,t,c,i),l=e.memoizedState),(o=Ds||Mv(e,t,o,i,f,l,u))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Xy(n,e),o=e.memoizedProps,u=e.type===e.elementType?o:_r(e.type,o),a.props=u,d=e.pendingProps,f=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=ur(l):(l=xi(t)?Qa:Qn.current,l=pl(e,l));var h=t.getDerivedStateFromProps;(c=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||f!==l)&&Ev(e,a,i,l),Ds=!1,f=e.memoizedState,a.state=f,vd(e,i,a,r);var _=e.memoizedState;o!==d||f!==_||vi.current||Ds?(typeof h=="function"&&(Sm(e,t,h,i),_=e.memoizedState),(u=Ds||Mv(e,t,u,i,f,_,l)||!1)?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,_,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,_,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),a.props=i,a.state=_,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Tm(n,e,t,i,s,r)}function Tm(n,e,t,i,r,s){_M(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&pv(e,t,!1),vs(n,e,s);i=e.stateNode,wA.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=gl(e,n.child,null,s),e.child=gl(e,null,o,s)):ri(n,e,o,s),e.memoizedState=i.state,r&&pv(e,t,!0),e.child}function vM(n){var e=n.stateNode;e.pendingContext?hv(n,e.pendingContext,e.pendingContext!==e.context):e.context&&hv(n,e.context,!1),T_(n,e.containerInfo)}function Pv(n,e,t,i,r){return ml(),v_(r),e.flags|=256,ri(n,e,t,i),e.child}var wm={dehydrated:null,treeContext:null,retryLane:0};function Am(n){return{baseLanes:n,cachePool:null,transitions:null}}function xM(n,e,t){var i=e.pendingProps,r=Gt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Dt(Gt,r&1),n===null)return vm(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=ch(a,i,0,null),n=Va(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Am(t),e.memoizedState=wm,n):N_(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return AA(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ta(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=ta(o,s):(s=Va(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?Am(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=wm,i}return s=n.child,n=s.sibling,i=ta(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function N_(n,e){return e=ch({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Hc(n,e,t,i){return i!==null&&v_(i),gl(e,n.child,null,t),n=N_(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function AA(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=jh(Error(pe(422))),Hc(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ch({mode:"visible",children:i.children},r,0,null),s=Va(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&gl(e,n.child,null,a),e.child.memoizedState=Am(a),e.memoizedState=wm,s);if(!(e.mode&1))return Hc(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(pe(419)),i=jh(s,i,void 0),Hc(n,e,a,i)}if(o=(a&n.childLanes)!==0,_i||o){if(i=bn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,_s(n,r),Er(i,n,r,-1))}return k_(),i=jh(Error(pe(421))),Hc(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=BA.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ki=Zs(r.nextSibling),Hi=e,kt=!0,xr=null,n!==null&&(Ji[er++]=as,Ji[er++]=os,Ji[er++]=Ja,as=n.id,os=n.overflow,Ja=e),e=N_(e,i.children),e.flags|=4096,e)}function Lv(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),xm(n.return,e,t)}function Kh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function SM(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(ri(n,e,i.children,t),i=Gt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Lv(n,t,e);else if(n.tag===19)Lv(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Dt(Gt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&xd(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Kh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&xd(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Kh(e,!0,t,null,s);break;case"together":Kh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Of(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function vs(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),to|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(pe(153));if(e.child!==null){for(n=e.child,t=ta(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ta(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function RA(n,e,t){switch(e.tag){case 3:vM(e),ml();break;case 5:$y(e);break;case 1:xi(e.type)&&hd(e);break;case 4:T_(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Dt(gd,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Dt(Gt,Gt.current&1),e.flags|=128,null):t&e.child.childLanes?xM(n,e,t):(Dt(Gt,Gt.current&1),n=vs(n,e,t),n!==null?n.sibling:null);Dt(Gt,Gt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return SM(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Dt(Gt,Gt.current),i)break;return null;case 22:case 23:return e.lanes=0,gM(n,e,t)}return vs(n,e,t)}var yM,Rm,MM,EM;yM=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Rm=function(){};MM=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Ba(Hr.current);var s=null;switch(t){case"input":r=jp(n,r),i=jp(n,i),s=[];break;case"select":r=$t({},r,{value:void 0}),i=$t({},i,{value:void 0}),s=[];break;case"textarea":r=Qp(n,r),i=Qp(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=fd)}em(t,i);var a;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Iu.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Iu.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&It("scroll",n),s||o===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};EM=function(n,e,t,i){t!==i&&(e.flags|=4)};function Wl(n,e){if(!kt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Gn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function CA(n,e,t){var i=e.pendingProps;switch(__(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gn(e),null;case 1:return xi(e.type)&&dd(),Gn(e),null;case 3:return i=e.stateNode,_l(),Ut(vi),Ut(Qn),A_(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Bc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,xr!==null&&(Um(xr),xr=null))),Rm(n,e),Gn(e),null;case 5:w_(e);var r=Ba($u.current);if(t=e.type,n!==null&&e.stateNode!=null)MM(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(pe(166));return Gn(e),null}if(n=Ba(Hr.current),Bc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ir]=e,i[Wu]=s,n=(e.mode&1)!==0,t){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(r=0;r<iu.length;r++)It(iu[r],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":z0(i,s),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},It("invalid",i);break;case"textarea":G0(i,s),It("invalid",i)}em(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&kc(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&kc(i.textContent,o,n),r=["children",""+o]):Iu.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&It("scroll",i)}switch(t){case"input":Pc(i),H0(i,s,!0);break;case"textarea":Pc(i),V0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=fd)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ZS(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Ir]=e,n[Wu]=i,yM(n,e,!1,!1),e.stateNode=n;e:{switch(a=tm(t,i),t){case"dialog":It("cancel",n),It("close",n),r=i;break;case"iframe":case"object":case"embed":It("load",n),r=i;break;case"video":case"audio":for(r=0;r<iu.length;r++)It(iu[r],n);r=i;break;case"source":It("error",n),r=i;break;case"img":case"image":case"link":It("error",n),It("load",n),r=i;break;case"details":It("toggle",n),r=i;break;case"input":z0(n,i),r=jp(n,i),It("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=$t({},i,{value:void 0}),It("invalid",n);break;case"textarea":G0(n,i),r=Qp(n,i),It("invalid",n);break;default:r=i}em(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?ey(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&QS(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Uu(n,l):typeof l=="number"&&Uu(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Iu.hasOwnProperty(s)?l!=null&&s==="onScroll"&&It("scroll",n):l!=null&&n_(n,s,l,a))}switch(t){case"input":Pc(n),H0(n,i,!1);break;case"textarea":Pc(n),V0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+oa(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Qo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Qo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=fd)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Gn(e),null;case 6:if(n&&e.stateNode!=null)EM(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(pe(166));if(t=Ba($u.current),Ba(Hr.current),Bc(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ir]=e,(s=i.nodeValue!==t)&&(n=Hi,n!==null))switch(n.tag){case 3:kc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&kc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ir]=e,e.stateNode=i}return Gn(e),null;case 13:if(Ut(Gt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kt&&ki!==null&&e.mode&1&&!(e.flags&128))Hy(),ml(),e.flags|=98560,s=!1;else if(s=Bc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(pe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(pe(317));s[Ir]=e}else ml(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Gn(e),s=!1}else xr!==null&&(Um(xr),xr=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Gt.current&1?yn===0&&(yn=3):k_())),e.updateQueue!==null&&(e.flags|=4),Gn(e),null);case 4:return _l(),Rm(n,e),n===null&&Gu(e.stateNode.containerInfo),Gn(e),null;case 10:return y_(e.type._context),Gn(e),null;case 17:return xi(e.type)&&dd(),Gn(e),null;case 19:if(Ut(Gt),s=e.memoizedState,s===null)return Gn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Wl(s,!1);else{if(yn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=xd(n),a!==null){for(e.flags|=128,Wl(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Dt(Gt,Gt.current&1|2),e.child}n=n.sibling}s.tail!==null&&rn()>xl&&(e.flags|=128,i=!0,Wl(s,!1),e.lanes=4194304)}else{if(!i)if(n=xd(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Wl(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!kt)return Gn(e),null}else 2*rn()-s.renderingStartTime>xl&&t!==1073741824&&(e.flags|=128,i=!0,Wl(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=rn(),e.sibling=null,t=Gt.current,Dt(Gt,i?t&1|2:t&1),e):(Gn(e),null);case 22:case 23:return O_(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Ni&1073741824&&(Gn(e),e.subtreeFlags&6&&(e.flags|=8192)):Gn(e),null;case 24:return null;case 25:return null}throw Error(pe(156,e.tag))}function bA(n,e){switch(__(e),e.tag){case 1:return xi(e.type)&&dd(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return _l(),Ut(vi),Ut(Qn),A_(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return w_(e),null;case 13:if(Ut(Gt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(pe(340));ml()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ut(Gt),null;case 4:return _l(),null;case 10:return y_(e.type._context),null;case 22:case 23:return O_(),null;case 24:return null;default:return null}}var Gc=!1,Yn=!1,PA=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function Yo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Kt(n,e,i)}else t.current=null}function Cm(n,e,t){try{t()}catch(i){Kt(n,e,i)}}var Nv=!1;function LA(n,e){if(fm=ld,n=Cy(),m_(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,u=0,c=0,d=n,f=null;t:for(;;){for(var h;d!==t||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(h=d.firstChild)!==null;)f=d,d=h;for(;;){if(d===n)break t;if(f===t&&++u===r&&(o=a),f===s&&++c===i&&(l=a),(h=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=h}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(dm={focusedElem:n,selectionRange:t},ld=!1,Pe=e;Pe!==null;)if(e=Pe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Pe=n;else for(;Pe!==null;){e=Pe;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var x=_.memoizedProps,m=_.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?x:_r(e.type,x),m);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(pe(163))}}catch(y){Kt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Pe=n;break}Pe=e.return}return _=Nv,Nv=!1,_}function xu(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Cm(e,t,s)}r=r.next}while(r!==i)}}function lh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function bm(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function TM(n){var e=n.alternate;e!==null&&(n.alternate=null,TM(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ir],delete e[Wu],delete e[mm],delete e[hA],delete e[pA])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function wM(n){return n.tag===5||n.tag===3||n.tag===4}function Dv(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||wM(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Pm(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=fd));else if(i!==4&&(n=n.child,n!==null))for(Pm(n,e,t),n=n.sibling;n!==null;)Pm(n,e,t),n=n.sibling}function Lm(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Lm(n,e,t),n=n.sibling;n!==null;)Lm(n,e,t),n=n.sibling}var Nn=null,vr=!1;function Ts(n,e,t){for(t=t.child;t!==null;)AM(n,e,t),t=t.sibling}function AM(n,e,t){if(zr&&typeof zr.onCommitFiberUnmount=="function")try{zr.onCommitFiberUnmount(eh,t)}catch{}switch(t.tag){case 5:Yn||Yo(t,e);case 6:var i=Nn,r=vr;Nn=null,Ts(n,e,t),Nn=i,vr=r,Nn!==null&&(vr?(n=Nn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Nn.removeChild(t.stateNode));break;case 18:Nn!==null&&(vr?(n=Nn,t=t.stateNode,n.nodeType===8?Vh(n.parentNode,t):n.nodeType===1&&Vh(n,t),Bu(n)):Vh(Nn,t.stateNode));break;case 4:i=Nn,r=vr,Nn=t.stateNode.containerInfo,vr=!0,Ts(n,e,t),Nn=i,vr=r;break;case 0:case 11:case 14:case 15:if(!Yn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Cm(t,e,a),r=r.next}while(r!==i)}Ts(n,e,t);break;case 1:if(!Yn&&(Yo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Kt(t,e,o)}Ts(n,e,t);break;case 21:Ts(n,e,t);break;case 22:t.mode&1?(Yn=(i=Yn)||t.memoizedState!==null,Ts(n,e,t),Yn=i):Ts(n,e,t);break;default:Ts(n,e,t)}}function Iv(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new PA),e.forEach(function(i){var r=zA.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function dr(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Nn=o.stateNode,vr=!1;break e;case 3:Nn=o.stateNode.containerInfo,vr=!0;break e;case 4:Nn=o.stateNode.containerInfo,vr=!0;break e}o=o.return}if(Nn===null)throw Error(pe(160));AM(s,a,r),Nn=null,vr=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)RM(e,n),e=e.sibling}function RM(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(dr(e,n),Ar(n),i&4){try{xu(3,n,n.return),lh(3,n)}catch(x){Kt(n,n.return,x)}try{xu(5,n,n.return)}catch(x){Kt(n,n.return,x)}}break;case 1:dr(e,n),Ar(n),i&512&&t!==null&&Yo(t,t.return);break;case 5:if(dr(e,n),Ar(n),i&512&&t!==null&&Yo(t,t.return),n.flags&32){var r=n.stateNode;try{Uu(r,"")}catch(x){Kt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&jS(r,s),tm(o,a);var u=tm(o,s);for(a=0;a<l.length;a+=2){var c=l[a],d=l[a+1];c==="style"?ey(r,d):c==="dangerouslySetInnerHTML"?QS(r,d):c==="children"?Uu(r,d):n_(r,c,d,u)}switch(o){case"input":Kp(r,s);break;case"textarea":KS(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var h=s.value;h!=null?Qo(r,!!s.multiple,h,!1):f!==!!s.multiple&&(s.defaultValue!=null?Qo(r,!!s.multiple,s.defaultValue,!0):Qo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Wu]=s}catch(x){Kt(n,n.return,x)}}break;case 6:if(dr(e,n),Ar(n),i&4){if(n.stateNode===null)throw Error(pe(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Kt(n,n.return,x)}}break;case 3:if(dr(e,n),Ar(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Bu(e.containerInfo)}catch(x){Kt(n,n.return,x)}break;case 4:dr(e,n),Ar(n);break;case 13:dr(e,n),Ar(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(U_=rn())),i&4&&Iv(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Yn=(u=Yn)||c,dr(e,n),Yn=u):dr(e,n),Ar(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Pe=n,c=n.child;c!==null;){for(d=Pe=c;Pe!==null;){switch(f=Pe,h=f.child,f.tag){case 0:case 11:case 14:case 15:xu(4,f,f.return);break;case 1:Yo(f,f.return);var _=f.stateNode;if(typeof _.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(x){Kt(i,t,x)}}break;case 5:Yo(f,f.return);break;case 22:if(f.memoizedState!==null){Fv(d);continue}}h!==null?(h.return=f,Pe=h):Fv(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=JS("display",a))}catch(x){Kt(n,n.return,x)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(x){Kt(n,n.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:dr(e,n),Ar(n),i&4&&Iv(n);break;case 21:break;default:dr(e,n),Ar(n)}}function Ar(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(wM(t)){var i=t;break e}t=t.return}throw Error(pe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Uu(r,""),i.flags&=-33);var s=Dv(n);Lm(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Dv(n);Pm(n,o,a);break;default:throw Error(pe(161))}}catch(l){Kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function NA(n,e,t){Pe=n,CM(n)}function CM(n,e,t){for(var i=(n.mode&1)!==0;Pe!==null;){var r=Pe,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Gc;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Yn;o=Gc;var u=Yn;if(Gc=a,(Yn=l)&&!u)for(Pe=r;Pe!==null;)a=Pe,l=a.child,a.tag===22&&a.memoizedState!==null?Ov(r):l!==null?(l.return=a,Pe=l):Ov(r);for(;s!==null;)Pe=s,CM(s),s=s.sibling;Pe=r,Gc=o,Yn=u}Uv(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Pe=s):Uv(n)}}function Uv(n){for(;Pe!==null;){var e=Pe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Yn||lh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Yn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:_r(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&xv(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}xv(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&Bu(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(pe(163))}Yn||e.flags&512&&bm(e)}catch(f){Kt(e,e.return,f)}}if(e===n){Pe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Pe=t;break}Pe=e.return}}function Fv(n){for(;Pe!==null;){var e=Pe;if(e===n){Pe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Pe=t;break}Pe=e.return}}function Ov(n){for(;Pe!==null;){var e=Pe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{lh(4,e)}catch(l){Kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Kt(e,r,l)}}var s=e.return;try{bm(e)}catch(l){Kt(e,s,l)}break;case 5:var a=e.return;try{bm(e)}catch(l){Kt(e,a,l)}}}catch(l){Kt(e,e.return,l)}if(e===n){Pe=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Pe=o;break}Pe=e.return}}var DA=Math.ceil,Md=ys.ReactCurrentDispatcher,D_=ys.ReactCurrentOwner,or=ys.ReactCurrentBatchConfig,dt=0,bn=null,pn=null,Un=0,Ni=0,qo=va(0),yn=0,Ku=null,to=0,uh=0,I_=0,Su=null,hi=null,U_=0,xl=1/0,es=null,Ed=!1,Nm=null,Js=null,Vc=!1,Bs=null,Td=0,yu=0,Dm=null,kf=-1,Bf=0;function ui(){return dt&6?rn():kf!==-1?kf:kf=rn()}function ea(n){return n.mode&1?dt&2&&Un!==0?Un&-Un:gA.transition!==null?(Bf===0&&(Bf=dy()),Bf):(n=wt,n!==0||(n=window.event,n=n===void 0?16:xy(n.type)),n):1}function Er(n,e,t,i){if(50<yu)throw yu=0,Dm=null,Error(pe(185));pc(n,t,i),(!(dt&2)||n!==bn)&&(n===bn&&(!(dt&2)&&(uh|=t),yn===4&&Fs(n,Un)),Si(n,i),t===1&&dt===0&&!(e.mode&1)&&(xl=rn()+500,sh&&xa()))}function Si(n,e){var t=n.callbackNode;gw(n,e);var i=od(n,n===bn?Un:0);if(i===0)t!==null&&$0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&$0(t),e===1)n.tag===0?mA(kv.bind(null,n)):ky(kv.bind(null,n)),fA(function(){!(dt&6)&&xa()}),t=null;else{switch(hy(i)){case 1:t=o_;break;case 4:t=cy;break;case 16:t=ad;break;case 536870912:t=fy;break;default:t=ad}t=FM(t,bM.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function bM(n,e){if(kf=-1,Bf=0,dt&6)throw Error(pe(327));var t=n.callbackNode;if(il()&&n.callbackNode!==t)return null;var i=od(n,n===bn?Un:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=wd(n,i);else{e=i;var r=dt;dt|=2;var s=LM();(bn!==n||Un!==e)&&(es=null,xl=rn()+500,Ga(n,e));do try{FA();break}catch(o){PM(n,o)}while(!0);S_(),Md.current=s,dt=r,pn!==null?e=0:(bn=null,Un=0,e=yn)}if(e!==0){if(e===2&&(r=am(n),r!==0&&(i=r,e=Im(n,r))),e===1)throw t=Ku,Ga(n,0),Fs(n,i),Si(n,rn()),t;if(e===6)Fs(n,i);else{if(r=n.current.alternate,!(i&30)&&!IA(r)&&(e=wd(n,i),e===2&&(s=am(n),s!==0&&(i=s,e=Im(n,s))),e===1))throw t=Ku,Ga(n,0),Fs(n,i),Si(n,rn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(pe(345));case 2:Na(n,hi,es);break;case 3:if(Fs(n,i),(i&130023424)===i&&(e=U_+500-rn(),10<e)){if(od(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){ui(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=pm(Na.bind(null,n,hi,es),e);break}Na(n,hi,es);break;case 4:if(Fs(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Mr(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=rn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*DA(i/1960))-i,10<i){n.timeoutHandle=pm(Na.bind(null,n,hi,es),i);break}Na(n,hi,es);break;case 5:Na(n,hi,es);break;default:throw Error(pe(329))}}}return Si(n,rn()),n.callbackNode===t?bM.bind(null,n):null}function Im(n,e){var t=Su;return n.current.memoizedState.isDehydrated&&(Ga(n,e).flags|=256),n=wd(n,e),n!==2&&(e=hi,hi=t,e!==null&&Um(e)),n}function Um(n){hi===null?hi=n:hi.push.apply(hi,n)}function IA(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Tr(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Fs(n,e){for(e&=~I_,e&=~uh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Mr(e),i=1<<t;n[t]=-1,e&=~i}}function kv(n){if(dt&6)throw Error(pe(327));il();var e=od(n,0);if(!(e&1))return Si(n,rn()),null;var t=wd(n,e);if(n.tag!==0&&t===2){var i=am(n);i!==0&&(e=i,t=Im(n,i))}if(t===1)throw t=Ku,Ga(n,0),Fs(n,e),Si(n,rn()),t;if(t===6)throw Error(pe(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Na(n,hi,es),Si(n,rn()),null}function F_(n,e){var t=dt;dt|=1;try{return n(e)}finally{dt=t,dt===0&&(xl=rn()+500,sh&&xa())}}function no(n){Bs!==null&&Bs.tag===0&&!(dt&6)&&il();var e=dt;dt|=1;var t=or.transition,i=wt;try{if(or.transition=null,wt=1,n)return n()}finally{wt=i,or.transition=t,dt=e,!(dt&6)&&xa()}}function O_(){Ni=qo.current,Ut(qo)}function Ga(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,cA(t)),pn!==null)for(t=pn.return;t!==null;){var i=t;switch(__(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&dd();break;case 3:_l(),Ut(vi),Ut(Qn),A_();break;case 5:w_(i);break;case 4:_l();break;case 13:Ut(Gt);break;case 19:Ut(Gt);break;case 10:y_(i.type._context);break;case 22:case 23:O_()}t=t.return}if(bn=n,pn=n=ta(n.current,null),Un=Ni=e,yn=0,Ku=null,I_=uh=to=0,hi=Su=null,ka!==null){for(e=0;e<ka.length;e++)if(t=ka[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}ka=null}return n}function PM(n,e){do{var t=pn;try{if(S_(),Uf.current=yd,Sd){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Sd=!1}if(eo=0,Cn=xn=Xt=null,vu=!1,Yu=0,D_.current=null,t===null||t.return===null){yn=1,Ku=e,pn=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=Un,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var h=wv(a);if(h!==null){h.flags&=-257,Av(h,a,o,s,e),h.mode&1&&Tv(s,u,e),e=h,l=u;var _=e.updateQueue;if(_===null){var x=new Set;x.add(l),e.updateQueue=x}else _.add(l);break e}else{if(!(e&1)){Tv(s,u,e),k_();break e}l=Error(pe(426))}}else if(kt&&o.mode&1){var m=wv(a);if(m!==null){!(m.flags&65536)&&(m.flags|=256),Av(m,a,o,s,e),v_(vl(l,o));break e}}s=l=vl(l,o),yn!==4&&(yn=2),Su===null?Su=[s]:Su.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=hM(s,l,e);vv(s,p);break e;case 1:o=l;var g=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Js===null||!Js.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=pM(s,o,e);vv(s,y);break e}}s=s.return}while(s!==null)}DM(t)}catch(E){e=E,pn===t&&t!==null&&(pn=t=t.return);continue}break}while(!0)}function LM(){var n=Md.current;return Md.current=yd,n===null?yd:n}function k_(){(yn===0||yn===3||yn===2)&&(yn=4),bn===null||!(to&268435455)&&!(uh&268435455)||Fs(bn,Un)}function wd(n,e){var t=dt;dt|=2;var i=LM();(bn!==n||Un!==e)&&(es=null,Ga(n,e));do try{UA();break}catch(r){PM(n,r)}while(!0);if(S_(),dt=t,Md.current=i,pn!==null)throw Error(pe(261));return bn=null,Un=0,yn}function UA(){for(;pn!==null;)NM(pn)}function FA(){for(;pn!==null&&!ow();)NM(pn)}function NM(n){var e=UM(n.alternate,n,Ni);n.memoizedProps=n.pendingProps,e===null?DM(n):pn=e,D_.current=null}function DM(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=bA(t,e),t!==null){t.flags&=32767,pn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,pn=null;return}}else if(t=CA(t,e,Ni),t!==null){pn=t;return}if(e=e.sibling,e!==null){pn=e;return}pn=e=n}while(e!==null);yn===0&&(yn=5)}function Na(n,e,t){var i=wt,r=or.transition;try{or.transition=null,wt=1,OA(n,e,t,i)}finally{or.transition=r,wt=i}return null}function OA(n,e,t,i){do il();while(Bs!==null);if(dt&6)throw Error(pe(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(pe(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(_w(n,s),n===bn&&(pn=bn=null,Un=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Vc||(Vc=!0,FM(ad,function(){return il(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=or.transition,or.transition=null;var a=wt;wt=1;var o=dt;dt|=4,D_.current=null,LA(n,t),RM(t,n),iA(dm),ld=!!fm,dm=fm=null,n.current=t,NA(t),lw(),dt=o,wt=a,or.transition=s}else n.current=t;if(Vc&&(Vc=!1,Bs=n,Td=r),s=n.pendingLanes,s===0&&(Js=null),fw(t.stateNode),Si(n,rn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ed)throw Ed=!1,n=Nm,Nm=null,n;return Td&1&&n.tag!==0&&il(),s=n.pendingLanes,s&1?n===Dm?yu++:(yu=0,Dm=n):yu=0,xa(),null}function il(){if(Bs!==null){var n=hy(Td),e=or.transition,t=wt;try{if(or.transition=null,wt=16>n?16:n,Bs===null)var i=!1;else{if(n=Bs,Bs=null,Td=0,dt&6)throw Error(pe(331));var r=dt;for(dt|=4,Pe=n.current;Pe!==null;){var s=Pe,a=s.child;if(Pe.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Pe=u;Pe!==null;){var c=Pe;switch(c.tag){case 0:case 11:case 15:xu(8,c,s)}var d=c.child;if(d!==null)d.return=c,Pe=d;else for(;Pe!==null;){c=Pe;var f=c.sibling,h=c.return;if(TM(c),c===u){Pe=null;break}if(f!==null){f.return=h,Pe=f;break}Pe=h}}}var _=s.alternate;if(_!==null){var x=_.child;if(x!==null){_.child=null;do{var m=x.sibling;x.sibling=null,x=m}while(x!==null)}}Pe=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Pe=a;else e:for(;Pe!==null;){if(s=Pe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:xu(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Pe=p;break e}Pe=s.return}}var g=n.current;for(Pe=g;Pe!==null;){a=Pe;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Pe=S;else e:for(a=g;Pe!==null;){if(o=Pe,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:lh(9,o)}}catch(E){Kt(o,o.return,E)}if(o===a){Pe=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Pe=y;break e}Pe=o.return}}if(dt=r,xa(),zr&&typeof zr.onPostCommitFiberRoot=="function")try{zr.onPostCommitFiberRoot(eh,n)}catch{}i=!0}return i}finally{wt=t,or.transition=e}}return!1}function Bv(n,e,t){e=vl(t,e),e=hM(n,e,1),n=Qs(n,e,1),e=ui(),n!==null&&(pc(n,1,e),Si(n,e))}function Kt(n,e,t){if(n.tag===3)Bv(n,n,t);else for(;e!==null;){if(e.tag===3){Bv(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Js===null||!Js.has(i))){n=vl(t,n),n=pM(e,n,1),e=Qs(e,n,1),n=ui(),e!==null&&(pc(e,1,n),Si(e,n));break}}e=e.return}}function kA(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=ui(),n.pingedLanes|=n.suspendedLanes&t,bn===n&&(Un&t)===t&&(yn===4||yn===3&&(Un&130023424)===Un&&500>rn()-U_?Ga(n,0):I_|=t),Si(n,e)}function IM(n,e){e===0&&(n.mode&1?(e=Dc,Dc<<=1,!(Dc&130023424)&&(Dc=4194304)):e=1);var t=ui();n=_s(n,e),n!==null&&(pc(n,e,t),Si(n,t))}function BA(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),IM(n,t)}function zA(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(pe(314))}i!==null&&i.delete(e),IM(n,t)}var UM;UM=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||vi.current)_i=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return _i=!1,RA(n,e,t);_i=!!(n.flags&131072)}else _i=!1,kt&&e.flags&1048576&&By(e,md,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Of(n,e),n=e.pendingProps;var r=pl(e,Qn.current);nl(e,t),r=C_(null,e,i,n,r,t);var s=b_();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,xi(i)?(s=!0,hd(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,E_(e),r.updater=oh,e.stateNode=r,r._reactInternals=e,ym(e,i,n,t),e=Tm(null,e,i,!0,s,t)):(e.tag=0,kt&&s&&g_(e),ri(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Of(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=GA(i),n=_r(i,n),r){case 0:e=Em(null,e,i,n,t);break e;case 1:e=bv(null,e,i,n,t);break e;case 11:e=Rv(null,e,i,n,t);break e;case 14:e=Cv(null,e,i,_r(i.type,n),t);break e}throw Error(pe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_r(i,r),Em(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_r(i,r),bv(n,e,i,r,t);case 3:e:{if(vM(e),n===null)throw Error(pe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Xy(n,e),vd(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=vl(Error(pe(423)),e),e=Pv(n,e,i,t,r);break e}else if(i!==r){r=vl(Error(pe(424)),e),e=Pv(n,e,i,t,r);break e}else for(ki=Zs(e.stateNode.containerInfo.firstChild),Hi=e,kt=!0,xr=null,t=Vy(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(ml(),i===r){e=vs(n,e,t);break e}ri(n,e,i,t)}e=e.child}return e;case 5:return $y(e),n===null&&vm(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,hm(i,r)?a=null:s!==null&&hm(i,s)&&(e.flags|=32),_M(n,e),ri(n,e,a,t),e.child;case 6:return n===null&&vm(e),null;case 13:return xM(n,e,t);case 4:return T_(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=gl(e,null,i,t):ri(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_r(i,r),Rv(n,e,i,r,t);case 7:return ri(n,e,e.pendingProps,t),e.child;case 8:return ri(n,e,e.pendingProps.children,t),e.child;case 12:return ri(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Dt(gd,i._currentValue),i._currentValue=a,s!==null)if(Tr(s.value,a)){if(s.children===r.children&&!vi.current){e=vs(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cs(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),xm(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(pe(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),xm(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}ri(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,nl(e,t),r=ur(r),i=i(r),e.flags|=1,ri(n,e,i,t),e.child;case 14:return i=e.type,r=_r(i,e.pendingProps),r=_r(i.type,r),Cv(n,e,i,r,t);case 15:return mM(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_r(i,r),Of(n,e),e.tag=1,xi(i)?(n=!0,hd(e)):n=!1,nl(e,t),dM(e,i,r),ym(e,i,r,t),Tm(null,e,i,!0,n,t);case 19:return SM(n,e,t);case 22:return gM(n,e,t)}throw Error(pe(156,e.tag))};function FM(n,e){return uy(n,e)}function HA(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rr(n,e,t,i){return new HA(n,e,t,i)}function B_(n){return n=n.prototype,!(!n||!n.isReactComponent)}function GA(n){if(typeof n=="function")return B_(n)?1:0;if(n!=null){if(n=n.$$typeof,n===r_)return 11;if(n===s_)return 14}return 2}function ta(n,e){var t=n.alternate;return t===null?(t=rr(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function zf(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")B_(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ko:return Va(t.children,r,s,e);case i_:a=8,r|=8;break;case Xp:return n=rr(12,t,e,r|2),n.elementType=Xp,n.lanes=s,n;case $p:return n=rr(13,t,e,r),n.elementType=$p,n.lanes=s,n;case Yp:return n=rr(19,t,e,r),n.elementType=Yp,n.lanes=s,n;case $S:return ch(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case WS:a=10;break e;case XS:a=9;break e;case r_:a=11;break e;case s_:a=14;break e;case Ns:a=16,i=null;break e}throw Error(pe(130,n==null?n:typeof n,""))}return e=rr(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Va(n,e,t,i){return n=rr(7,n,i,e),n.lanes=t,n}function ch(n,e,t,i){return n=rr(22,n,i,e),n.elementType=$S,n.lanes=t,n.stateNode={isHidden:!1},n}function Zh(n,e,t){return n=rr(6,n,null,e),n.lanes=t,n}function Qh(n,e,t){return e=rr(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function VA(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Nh(0),this.expirationTimes=Nh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function z_(n,e,t,i,r,s,a,o,l){return n=new VA(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=rr(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},E_(s),n}function WA(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Oo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function OM(n){if(!n)return la;n=n._reactInternals;e:{if(co(n)!==n||n.tag!==1)throw Error(pe(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(xi(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(pe(171))}if(n.tag===1){var t=n.type;if(xi(t))return Oy(n,t,e)}return e}function kM(n,e,t,i,r,s,a,o,l){return n=z_(t,i,!0,n,r,s,a,o,l),n.context=OM(null),t=n.current,i=ui(),r=ea(t),s=cs(i,r),s.callback=e??null,Qs(t,s,r),n.current.lanes=r,pc(n,r,i),Si(n,i),n}function fh(n,e,t,i){var r=e.current,s=ui(),a=ea(r);return t=OM(t),e.context===null?e.context=t:e.pendingContext=t,e=cs(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Qs(r,e,a),n!==null&&(Er(n,r,a,s),If(n,r,a)),a}function Ad(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function zv(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function H_(n,e){zv(n,e),(n=n.alternate)&&zv(n,e)}function XA(){return null}var BM=typeof reportError=="function"?reportError:function(n){console.error(n)};function G_(n){this._internalRoot=n}dh.prototype.render=G_.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(pe(409));fh(n,e,null,null)};dh.prototype.unmount=G_.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;no(function(){fh(null,n,null,null)}),e[gs]=null}};function dh(n){this._internalRoot=n}dh.prototype.unstable_scheduleHydration=function(n){if(n){var e=gy();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Us.length&&e!==0&&e<Us[t].priority;t++);Us.splice(t,0,n),t===0&&vy(n)}};function V_(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function hh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Hv(){}function $A(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ad(a);s.call(u)}}var a=kM(e,i,n,0,null,!1,!1,"",Hv);return n._reactRootContainer=a,n[gs]=a.current,Gu(n.nodeType===8?n.parentNode:n),no(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Ad(l);o.call(u)}}var l=z_(n,0,!1,null,null,!1,!1,"",Hv);return n._reactRootContainer=l,n[gs]=l.current,Gu(n.nodeType===8?n.parentNode:n),no(function(){fh(e,l,t,i)}),l}function ph(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Ad(a);o.call(l)}}fh(e,a,n,r)}else a=$A(t,e,n,r,i);return Ad(a)}py=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=nu(e.pendingLanes);t!==0&&(l_(e,t|1),Si(e,rn()),!(dt&6)&&(xl=rn()+500,xa()))}break;case 13:no(function(){var i=_s(n,1);if(i!==null){var r=ui();Er(i,n,1,r)}}),H_(n,1)}};u_=function(n){if(n.tag===13){var e=_s(n,134217728);if(e!==null){var t=ui();Er(e,n,134217728,t)}H_(n,134217728)}};my=function(n){if(n.tag===13){var e=ea(n),t=_s(n,e);if(t!==null){var i=ui();Er(t,n,e,i)}H_(n,e)}};gy=function(){return wt};_y=function(n,e){var t=wt;try{return wt=n,e()}finally{wt=t}};im=function(n,e,t){switch(e){case"input":if(Kp(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=rh(i);if(!r)throw Error(pe(90));qS(i),Kp(i,r)}}}break;case"textarea":KS(n,t);break;case"select":e=t.value,e!=null&&Qo(n,!!t.multiple,e,!1)}};iy=F_;ry=no;var YA={usingClientEntryPoint:!1,Events:[gc,Go,rh,ty,ny,F_]},Xl={findFiberByHostInstance:Oa,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qA={bundleType:Xl.bundleType,version:Xl.version,rendererPackageName:Xl.rendererPackageName,rendererConfig:Xl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ys.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=oy(n),n===null?null:n.stateNode},findFiberByHostInstance:Xl.findFiberByHostInstance||XA,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wc.isDisabled&&Wc.supportsFiber)try{eh=Wc.inject(qA),zr=Wc}catch{}}Yi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=YA;Yi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!V_(e))throw Error(pe(200));return WA(n,e,null,t)};Yi.createRoot=function(n,e){if(!V_(n))throw Error(pe(299));var t=!1,i="",r=BM;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=z_(n,1,!1,null,null,t,!1,i,r),n[gs]=e.current,Gu(n.nodeType===8?n.parentNode:n),new G_(e)};Yi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(pe(188)):(n=Object.keys(n).join(","),Error(pe(268,n)));return n=oy(e),n=n===null?null:n.stateNode,n};Yi.flushSync=function(n){return no(n)};Yi.hydrate=function(n,e,t){if(!hh(e))throw Error(pe(200));return ph(null,n,e,!0,t)};Yi.hydrateRoot=function(n,e,t){if(!V_(n))throw Error(pe(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=BM;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=kM(e,null,n,1,t??null,r,!1,s,a),n[gs]=e.current,Gu(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new dh(e)};Yi.render=function(n,e,t){if(!hh(e))throw Error(pe(200));return ph(null,n,e,!1,t)};Yi.unmountComponentAtNode=function(n){if(!hh(n))throw Error(pe(40));return n._reactRootContainer?(no(function(){ph(null,null,n,!1,function(){n._reactRootContainer=null,n[gs]=null})}),!0):!1};Yi.unstable_batchedUpdates=F_;Yi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!hh(t))throw Error(pe(200));if(n==null||n._reactInternals===void 0)throw Error(pe(38));return ph(n,e,t,!1,i)};Yi.version="18.3.1-next-f1338f8080-20240426";function zM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zM)}catch(n){console.error(n)}}zM(),zS.exports=Yi;var HM=zS.exports,GM,Gv=HM;GM=Gv.createRoot,Gv.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Zu(){return Zu=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},Zu.apply(null,arguments)}var zs;(function(n){n.Pop="POP",n.Push="PUSH",n.Replace="REPLACE"})(zs||(zs={}));const Vv="popstate";function jA(n){n===void 0&&(n={});function e(i,r){let{pathname:s,search:a,hash:o}=i.location;return Fm("",{pathname:s,search:a,hash:o},r.state&&r.state.usr||null,r.state&&r.state.key||"default")}function t(i,r){return typeof r=="string"?r:Rd(r)}return ZA(e,t,null,n)}function en(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function VM(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function KA(){return Math.random().toString(36).substr(2,8)}function Wv(n,e){return{usr:n.state,key:n.key,idx:e}}function Fm(n,e,t,i){return t===void 0&&(t=null),Zu({pathname:typeof n=="string"?n:n.pathname,search:"",hash:""},typeof e=="string"?Il(e):e,{state:t,key:e&&e.key||i||KA()})}function Rd(n){let{pathname:e="/",search:t="",hash:i=""}=n;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),i&&i!=="#"&&(e+=i.charAt(0)==="#"?i:"#"+i),e}function Il(n){let e={};if(n){let t=n.indexOf("#");t>=0&&(e.hash=n.substr(t),n=n.substr(0,t));let i=n.indexOf("?");i>=0&&(e.search=n.substr(i),n=n.substr(0,i)),n&&(e.pathname=n)}return e}function ZA(n,e,t,i){i===void 0&&(i={});let{window:r=document.defaultView,v5Compat:s=!1}=i,a=r.history,o=zs.Pop,l=null,u=c();u==null&&(u=0,a.replaceState(Zu({},a.state,{idx:u}),""));function c(){return(a.state||{idx:null}).idx}function d(){o=zs.Pop;let m=c(),p=m==null?null:m-u;u=m,l&&l({action:o,location:x.location,delta:p})}function f(m,p){o=zs.Push;let g=Fm(x.location,m,p);u=c()+1;let S=Wv(g,u),y=x.createHref(g);try{a.pushState(S,"",y)}catch(E){if(E instanceof DOMException&&E.name==="DataCloneError")throw E;r.location.assign(y)}s&&l&&l({action:o,location:x.location,delta:1})}function h(m,p){o=zs.Replace;let g=Fm(x.location,m,p);u=c();let S=Wv(g,u),y=x.createHref(g);a.replaceState(S,"",y),s&&l&&l({action:o,location:x.location,delta:0})}function _(m){let p=r.location.origin!=="null"?r.location.origin:r.location.href,g=typeof m=="string"?m:Rd(m);return g=g.replace(/ $/,"%20"),en(p,"No window.location.(origin|href) available to create URL for href: "+g),new URL(g,p)}let x={get action(){return o},get location(){return n(r,a)},listen(m){if(l)throw new Error("A history only accepts one active listener");return r.addEventListener(Vv,d),l=m,()=>{r.removeEventListener(Vv,d),l=null}},createHref(m){return e(r,m)},createURL:_,encodeLocation(m){let p=_(m);return{pathname:p.pathname,search:p.search,hash:p.hash}},push:f,replace:h,go(m){return a.go(m)}};return x}var Xv;(function(n){n.data="data",n.deferred="deferred",n.redirect="redirect",n.error="error"})(Xv||(Xv={}));function QA(n,e,t){return t===void 0&&(t="/"),JA(n,e,t)}function JA(n,e,t,i){let r=typeof e=="string"?Il(e):e,s=Sl(r.pathname||"/",t);if(s==null)return null;let a=WM(n);eR(a);let o=null,l=fR(s);for(let u=0;o==null&&u<a.length;++u)o=uR(a[u],l);return o}function WM(n,e,t,i){e===void 0&&(e=[]),t===void 0&&(t=[]),i===void 0&&(i="");let r=(s,a,o)=>{let l={relativePath:o===void 0?s.path||"":o,caseSensitive:s.caseSensitive===!0,childrenIndex:a,route:s};l.relativePath.startsWith("/")&&(en(l.relativePath.startsWith(i),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(i.length));let u=na([i,l.relativePath]),c=t.concat(l);s.children&&s.children.length>0&&(en(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),WM(s.children,e,c,u)),!(s.path==null&&!s.index)&&e.push({path:u,score:oR(u,s.index),routesMeta:c})};return n.forEach((s,a)=>{var o;if(s.path===""||!((o=s.path)!=null&&o.includes("?")))r(s,a);else for(let l of XM(s.path))r(s,a,l)}),e}function XM(n){let e=n.split("/");if(e.length===0)return[];let[t,...i]=e,r=t.endsWith("?"),s=t.replace(/\?$/,"");if(i.length===0)return r?[s,""]:[s];let a=XM(i.join("/")),o=[];return o.push(...a.map(l=>l===""?s:[s,l].join("/"))),r&&o.push(...a),o.map(l=>n.startsWith("/")&&l===""?"/":l)}function eR(n){n.sort((e,t)=>e.score!==t.score?t.score-e.score:lR(e.routesMeta.map(i=>i.childrenIndex),t.routesMeta.map(i=>i.childrenIndex)))}const tR=/^:[\w-]+$/,nR=3,iR=2,rR=1,sR=10,aR=-2,$v=n=>n==="*";function oR(n,e){let t=n.split("/"),i=t.length;return t.some($v)&&(i+=aR),e&&(i+=iR),t.filter(r=>!$v(r)).reduce((r,s)=>r+(tR.test(s)?nR:s===""?rR:sR),i)}function lR(n,e){return n.length===e.length&&n.slice(0,-1).every((i,r)=>i===e[r])?n[n.length-1]-e[e.length-1]:0}function uR(n,e,t){let{routesMeta:i}=n,r={},s="/",a=[];for(let o=0;o<i.length;++o){let l=i[o],u=o===i.length-1,c=s==="/"?e:e.slice(s.length)||"/",d=Om({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},c),f=l.route;if(!d)return null;Object.assign(r,d.params),a.push({params:r,pathname:na([s,d.pathname]),pathnameBase:pR(na([s,d.pathnameBase])),route:f}),d.pathnameBase!=="/"&&(s=na([s,d.pathnameBase]))}return a}function Om(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[t,i]=cR(n.path,n.caseSensitive,n.end),r=e.match(t);if(!r)return null;let s=r[0],a=s.replace(/(.)\/+$/,"$1"),o=r.slice(1);return{params:i.reduce((u,c,d)=>{let{paramName:f,isOptional:h}=c;if(f==="*"){let x=o[d]||"";a=s.slice(0,s.length-x.length).replace(/(.)\/+$/,"$1")}const _=o[d];return h&&!_?u[f]=void 0:u[f]=(_||"").replace(/%2F/g,"/"),u},{}),pathname:s,pathnameBase:a,pattern:n}}function cR(n,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),VM(n==="*"||!n.endsWith("*")||n.endsWith("/*"),'Route path "'+n+'" will be treated as if it were '+('"'+n.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+n.replace(/\*$/,"/*")+'".'));let i=[],r="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(a,o,l)=>(i.push({paramName:o,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(i.push({paramName:"*"}),r+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?r+="\\/*$":n!==""&&n!=="/"&&(r+="(?:(?=\\/|$))"),[new RegExp(r,e?void 0:"i"),i]}function fR(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return VM(!1,'The URL path "'+n+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),n}}function Sl(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,i=n.charAt(t);return i&&i!=="/"?null:n.slice(t)||"/"}function dR(n,e){e===void 0&&(e="/");let{pathname:t,search:i="",hash:r=""}=typeof n=="string"?Il(n):n,s;return t?(t=qM(t),t.startsWith("/")?s=Yv(t.substring(1),"/"):s=Yv(t,e)):s=e,{pathname:s,search:mR(i),hash:gR(r)}}function Yv(n,e){let t=e.replace(/\/+$/,"").split("/");return n.split("/").forEach(r=>{r===".."?t.length>1&&t.pop():r!=="."&&t.push(r)}),t.length>1?t.join("/"):"/"}function Jh(n,e,t,i){return"Cannot include a '"+n+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(i)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function hR(n){return n.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function $M(n,e){let t=hR(n);return e?t.map((i,r)=>r===t.length-1?i.pathname:i.pathnameBase):t.map(i=>i.pathnameBase)}function YM(n,e,t,i){i===void 0&&(i=!1);let r;typeof n=="string"?r=Il(n):(r=Zu({},n),en(!r.pathname||!r.pathname.includes("?"),Jh("?","pathname","search",r)),en(!r.pathname||!r.pathname.includes("#"),Jh("#","pathname","hash",r)),en(!r.search||!r.search.includes("#"),Jh("#","search","hash",r)));let s=n===""||r.pathname==="",a=s?"/":r.pathname,o;if(a==null)o=t;else{let d=e.length-1;if(!i&&a.startsWith("..")){let f=a.split("/");for(;f[0]==="..";)f.shift(),d-=1;r.pathname=f.join("/")}o=d>=0?e[d]:"/"}let l=dR(r,o),u=a&&a!=="/"&&a.endsWith("/"),c=(s||a===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(u||c)&&(l.pathname+="/"),l}const qM=n=>n.replace(/\/\/+/g,"/"),na=n=>qM(n.join("/")),pR=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),mR=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,gR=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function _R(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}const jM=["post","put","patch","delete"];new Set(jM);const vR=["get",...jM];new Set(vR);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Qu(){return Qu=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},Qu.apply(null,arguments)}const mh=de.createContext(null),KM=de.createContext(null),Sa=de.createContext(null),gh=de.createContext(null),ya=de.createContext({outlet:null,matches:[],isDataRoute:!1}),ZM=de.createContext(null);function xR(n,e){let{relative:t}=e===void 0?{}:e;vc()||en(!1);let{basename:i,navigator:r}=de.useContext(Sa),{hash:s,pathname:a,search:o}=_h(n,{relative:t}),l=a;return i!=="/"&&(l=a==="/"?i:na([i,a])),r.createHref({pathname:l,search:o,hash:s})}function vc(){return de.useContext(gh)!=null}function fo(){return vc()||en(!1),de.useContext(gh).location}function QM(n){de.useContext(Sa).static||de.useLayoutEffect(n)}function SR(){let{isDataRoute:n}=de.useContext(ya);return n?IR():yR()}function yR(){vc()||en(!1);let n=de.useContext(mh),{basename:e,future:t,navigator:i}=de.useContext(Sa),{matches:r}=de.useContext(ya),{pathname:s}=fo(),a=JSON.stringify($M(r,t.v7_relativeSplatPath)),o=de.useRef(!1);return QM(()=>{o.current=!0}),de.useCallback(function(u,c){if(c===void 0&&(c={}),!o.current)return;if(typeof u=="number"){i.go(u);return}let d=YM(u,JSON.parse(a),s,c.relative==="path");n==null&&e!=="/"&&(d.pathname=d.pathname==="/"?e:na([e,d.pathname])),(c.replace?i.replace:i.push)(d,c.state,c)},[e,i,a,s,n])}function MR(){let{matches:n}=de.useContext(ya),e=n[n.length-1];return e?e.params:{}}function _h(n,e){let{relative:t}=e===void 0?{}:e,{future:i}=de.useContext(Sa),{matches:r}=de.useContext(ya),{pathname:s}=fo(),a=JSON.stringify($M(r,i.v7_relativeSplatPath));return de.useMemo(()=>YM(n,JSON.parse(a),s,t==="path"),[n,a,s,t])}function ER(n,e){return TR(n,e)}function TR(n,e,t,i){vc()||en(!1);let{navigator:r}=de.useContext(Sa),{matches:s}=de.useContext(ya),a=s[s.length-1],o=a?a.params:{};a&&a.pathname;let l=a?a.pathnameBase:"/";a&&a.route;let u=fo(),c;if(e){var d;let m=typeof e=="string"?Il(e):e;l==="/"||(d=m.pathname)!=null&&d.startsWith(l)||en(!1),c=m}else c=u;let f=c.pathname||"/",h=f;if(l!=="/"){let m=l.replace(/^\//,"").split("/");h="/"+f.replace(/^\//,"").split("/").slice(m.length).join("/")}let _=QA(n,{pathname:h}),x=bR(_&&_.map(m=>Object.assign({},m,{params:Object.assign({},o,m.params),pathname:na([l,r.encodeLocation?r.encodeLocation(m.pathname).pathname:m.pathname]),pathnameBase:m.pathnameBase==="/"?l:na([l,r.encodeLocation?r.encodeLocation(m.pathnameBase).pathname:m.pathnameBase])})),s,t,i);return e&&x?de.createElement(gh.Provider,{value:{location:Qu({pathname:"/",search:"",hash:"",state:null,key:"default"},c),navigationType:zs.Pop}},x):x}function wR(){let n=DR(),e=_R(n)?n.status+" "+n.statusText:n instanceof Error?n.message:JSON.stringify(n),t=n instanceof Error?n.stack:null,r={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return de.createElement(de.Fragment,null,de.createElement("h2",null,"Unexpected Application Error!"),de.createElement("h3",{style:{fontStyle:"italic"}},e),t?de.createElement("pre",{style:r},t):null,null)}const AR=de.createElement(wR,null);class RR extends de.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?de.createElement(ya.Provider,{value:this.props.routeContext},de.createElement(ZM.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function CR(n){let{routeContext:e,match:t,children:i}=n,r=de.useContext(mh);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),de.createElement(ya.Provider,{value:e},i)}function bR(n,e,t,i){var r;if(e===void 0&&(e=[]),t===void 0&&(t=null),i===void 0&&(i=null),n==null){var s;if(!t)return null;if(t.errors)n=t.matches;else if((s=i)!=null&&s.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)n=t.matches;else return null}let a=n,o=(r=t)==null?void 0:r.errors;if(o!=null){let c=a.findIndex(d=>d.route.id&&(o==null?void 0:o[d.route.id])!==void 0);c>=0||en(!1),a=a.slice(0,Math.min(a.length,c+1))}let l=!1,u=-1;if(t&&i&&i.v7_partialHydration)for(let c=0;c<a.length;c++){let d=a[c];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(u=c),d.route.id){let{loaderData:f,errors:h}=t,_=d.route.loader&&f[d.route.id]===void 0&&(!h||h[d.route.id]===void 0);if(d.route.lazy||_){l=!0,u>=0?a=a.slice(0,u+1):a=[a[0]];break}}}return a.reduceRight((c,d,f)=>{let h,_=!1,x=null,m=null;t&&(h=o&&d.route.id?o[d.route.id]:void 0,x=d.route.errorElement||AR,l&&(u<0&&f===0?(UR("route-fallback"),_=!0,m=null):u===f&&(_=!0,m=d.route.hydrateFallbackElement||null)));let p=e.concat(a.slice(0,f+1)),g=()=>{let S;return h?S=x:_?S=m:d.route.Component?S=de.createElement(d.route.Component,null):d.route.element?S=d.route.element:S=c,de.createElement(CR,{match:d,routeContext:{outlet:c,matches:p,isDataRoute:t!=null},children:S})};return t&&(d.route.ErrorBoundary||d.route.errorElement||f===0)?de.createElement(RR,{location:t.location,revalidation:t.revalidation,component:x,error:h,children:g(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):g()},null)}var JM=function(n){return n.UseBlocker="useBlocker",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n}(JM||{}),eE=function(n){return n.UseBlocker="useBlocker",n.UseLoaderData="useLoaderData",n.UseActionData="useActionData",n.UseRouteError="useRouteError",n.UseNavigation="useNavigation",n.UseRouteLoaderData="useRouteLoaderData",n.UseMatches="useMatches",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n.UseRouteId="useRouteId",n}(eE||{});function PR(n){let e=de.useContext(mh);return e||en(!1),e}function LR(n){let e=de.useContext(KM);return e||en(!1),e}function NR(n){let e=de.useContext(ya);return e||en(!1),e}function tE(n){let e=NR(),t=e.matches[e.matches.length-1];return t.route.id||en(!1),t.route.id}function DR(){var n;let e=de.useContext(ZM),t=LR(),i=tE();return e!==void 0?e:(n=t.errors)==null?void 0:n[i]}function IR(){let{router:n}=PR(JM.UseNavigateStable),e=tE(eE.UseNavigateStable),t=de.useRef(!1);return QM(()=>{t.current=!0}),de.useCallback(function(r,s){s===void 0&&(s={}),t.current&&(typeof r=="number"?n.navigate(r):n.navigate(r,Qu({fromRouteId:e},s)))},[n,e])}const qv={};function UR(n,e,t){qv[n]||(qv[n]=!0)}function FR(n,e){n==null||n.v7_startTransition,n==null||n.v7_relativeSplatPath}function Da(n){en(!1)}function OR(n){let{basename:e="/",children:t=null,location:i,navigationType:r=zs.Pop,navigator:s,static:a=!1,future:o}=n;vc()&&en(!1);let l=e.replace(/^\/*/,"/"),u=de.useMemo(()=>({basename:l,navigator:s,static:a,future:Qu({v7_relativeSplatPath:!1},o)}),[l,o,s,a]);typeof i=="string"&&(i=Il(i));let{pathname:c="/",search:d="",hash:f="",state:h=null,key:_="default"}=i,x=de.useMemo(()=>{let m=Sl(c,l);return m==null?null:{location:{pathname:m,search:d,hash:f,state:h,key:_},navigationType:r}},[l,c,d,f,h,_,r]);return x==null?null:de.createElement(Sa.Provider,{value:u},de.createElement(gh.Provider,{children:t,value:x}))}function kR(n){let{children:e,location:t}=n;return ER(km(e),t)}new Promise(()=>{});function km(n,e){e===void 0&&(e=[]);let t=[];return de.Children.forEach(n,(i,r)=>{if(!de.isValidElement(i))return;let s=[...e,r];if(i.type===de.Fragment){t.push.apply(t,km(i.props.children,s));return}i.type!==Da&&en(!1),!i.props.index||!i.props.children||en(!1);let a={id:i.props.id||s.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(a.children=km(i.props.children,s)),t.push(a)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Cd(){return Cd=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},Cd.apply(null,arguments)}function nE(n,e){if(n==null)return{};var t={};for(var i in n)if({}.hasOwnProperty.call(n,i)){if(e.indexOf(i)!==-1)continue;t[i]=n[i]}return t}function BR(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function zR(n,e){return n.button===0&&(!e||e==="_self")&&!BR(n)}const HR=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],GR=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],VR="6";try{window.__reactRouterVersion=VR}catch{}const WR=de.createContext({isTransitioning:!1}),XR="startTransition",jv=kT[XR];function $R(n){let{basename:e,children:t,future:i,window:r}=n,s=de.useRef();s.current==null&&(s.current=jA({window:r,v5Compat:!0}));let a=s.current,[o,l]=de.useState({action:a.action,location:a.location}),{v7_startTransition:u}=i||{},c=de.useCallback(d=>{u&&jv?jv(()=>l(d)):l(d)},[l,u]);return de.useLayoutEffect(()=>a.listen(c),[a,c]),de.useEffect(()=>FR(i),[i]),de.createElement(OR,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,future:i})}const YR=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",qR=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,wr=de.forwardRef(function(e,t){let{onClick:i,relative:r,reloadDocument:s,replace:a,state:o,target:l,to:u,preventScrollReset:c,viewTransition:d}=e,f=nE(e,HR),{basename:h}=de.useContext(Sa),_,x=!1;if(typeof u=="string"&&qR.test(u)&&(_=u,YR))try{let S=new URL(window.location.href),y=u.startsWith("//")?new URL(S.protocol+u):new URL(u),E=Sl(y.pathname,h);y.origin===S.origin&&E!=null?u=E+y.search+y.hash:x=!0}catch{}let m=xR(u,{relative:r}),p=ZR(u,{replace:a,state:o,target:l,preventScrollReset:c,relative:r,viewTransition:d});function g(S){i&&i(S),S.defaultPrevented||p(S)}return de.createElement("a",Cd({},f,{href:_||m,onClick:x||s?i:g,ref:t,target:l}))}),jR=de.forwardRef(function(e,t){let{"aria-current":i="page",caseSensitive:r=!1,className:s="",end:a=!1,style:o,to:l,viewTransition:u,children:c}=e,d=nE(e,GR),f=_h(l,{relative:d.relative}),h=fo(),_=de.useContext(KM),{navigator:x,basename:m}=de.useContext(Sa),p=_!=null&&QR(f)&&u===!0,g=x.encodeLocation?x.encodeLocation(f).pathname:f.pathname,S=h.pathname,y=_&&_.navigation&&_.navigation.location?_.navigation.location.pathname:null;r||(S=S.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Sl(y,m)||y);const E=g!=="/"&&g.endsWith("/")?g.length-1:g.length;let w=S===g||!a&&S.startsWith(g)&&S.charAt(E)==="/",v=y!=null&&(y===g||!a&&y.startsWith(g)&&y.charAt(g.length)==="/"),M={isActive:w,isPending:v,isTransitioning:p},L=w?i:void 0,R;typeof s=="function"?R=s(M):R=[s,w?"active":null,v?"pending":null,p?"transitioning":null].filter(Boolean).join(" ");let I=typeof o=="function"?o(M):o;return de.createElement(wr,Cd({},d,{"aria-current":L,className:R,ref:t,style:I,to:l,viewTransition:u}),typeof c=="function"?c(M):c)});var Bm;(function(n){n.UseScrollRestoration="useScrollRestoration",n.UseSubmit="useSubmit",n.UseSubmitFetcher="useSubmitFetcher",n.UseFetcher="useFetcher",n.useViewTransitionState="useViewTransitionState"})(Bm||(Bm={}));var Kv;(function(n){n.UseFetcher="useFetcher",n.UseFetchers="useFetchers",n.UseScrollRestoration="useScrollRestoration"})(Kv||(Kv={}));function KR(n){let e=de.useContext(mh);return e||en(!1),e}function ZR(n,e){let{target:t,replace:i,state:r,preventScrollReset:s,relative:a,viewTransition:o}=e===void 0?{}:e,l=SR(),u=fo(),c=_h(n,{relative:a});return de.useCallback(d=>{if(zR(d,t)){d.preventDefault();let f=i!==void 0?i:Rd(u)===Rd(c);l(n,{replace:f,state:r,preventScrollReset:s,relative:a,viewTransition:o})}},[u,l,c,i,r,t,n,s,a,o])}function QR(n,e){e===void 0&&(e={});let t=de.useContext(WR);t==null&&en(!1);let{basename:i}=KR(Bm.useViewTransitionState),r=_h(n,{relative:e.relative});if(!t.isTransitioning)return!1;let s=Sl(t.currentLocation.pathname,i)||t.currentLocation.pathname,a=Sl(t.nextLocation.pathname,i)||t.nextLocation.pathname;return Om(r.pathname,a)!=null||Om(r.pathname,s)!=null}function ts(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function iE(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Gi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ju={duration:.5,overwrite:!1,delay:0},W_,Fn,Bt,sr=1e8,At=1/sr,zm=Math.PI*2,JR=zm/4,eC=0,rE=Math.sqrt,tC=Math.cos,nC=Math.sin,Pn=function(e){return typeof e=="string"},Jt=function(e){return typeof e=="function"},xs=function(e){return typeof e=="number"},X_=function(e){return typeof e>"u"},Wr=function(e){return typeof e=="object"},yi=function(e){return e!==!1},$_=function(){return typeof window<"u"},Xc=function(e){return Jt(e)||Pn(e)},sE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Kn=Array.isArray,iC=/random\([^)]+\)/g,rC=/,\s*/g,Zv=/(?:-?\.?\d|\.)+/gi,aE=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,jo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ep=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,oE=/[+-]=-?[.\d]+/,sC=/[^,'"\[\]\s]+/gi,aC=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Vt,Pr,Hm,Y_,Xi={},bd={},lE,uE=function(e){return(bd=yl(e,Xi))&&Ai},q_=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ec=function(e,t){return!t&&console.warn(e)},cE=function(e,t){return e&&(Xi[e]=t)&&bd&&(bd[e]=t)||Xi},tc=function(){return 0},oC={suppressEvents:!0,isStart:!0,kill:!1},Hf={suppressEvents:!0,kill:!1},lC={suppressEvents:!0},j_={},ia=[],Gm={},fE,Ii={},tp={},Qv=30,Gf=[],K_="",Z_=function(e){var t=e[0],i,r;if(Wr(t)||Jt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Gf.length;r--&&!Gf[r].targetTest(t););i=Gf[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new DE(e[r],i)))||e.splice(r,1);return e},Wa=function(e){return e._gsap||Z_(ar(e))[0]._gsap},dE=function(e,t,i){return(i=e[t])&&Jt(i)?e[t]():X_(i)&&e.getAttribute&&e.getAttribute(t)||i},Mi=function(e,t){return(e=e.split(",")).forEach(t)||e},nn=function(e){return Math.round(e*1e5)/1e5||0},Ht=function(e){return Math.round(e*1e7)/1e7||0},rl=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},uC=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Pd=function(){var e=ia.length,t=ia.slice(0),i,r;for(Gm={},ia.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Q_=function(e){return!!(e._initted||e._startAt||e.add)},hE=function(e,t,i,r){ia.length&&!Fn&&Pd(),e.render(t,i,!!(Fn&&t<0&&Q_(e))),ia.length&&!Fn&&Pd()},pE=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(sC).length<2?t:Pn(e)?e.trim():e},mE=function(e){return e},$i=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},cC=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},yl=function(e,t){for(var i in t)e[i]=t[i];return e},Jv=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Wr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},Ld=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Mu=function(e){var t=e.parent||Vt,i=e.keyframes?cC(Kn(e.keyframes)):$i;if(yi(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},fC=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},gE=function(e,t,i,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},vh=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},ua=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Xa=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},dC=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Vm=function(e,t,i,r){return e._startAt&&(Fn?e._startAt.revert(Hf):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},hC=function n(e){return!e||e._ts&&n(e.parent)},ex=function(e){return e._repeat?Ml(e._tTime,e=e.duration()+e._rDelay)*e:0},Ml=function(e,t){var i=Math.floor(e=Ht(e/t));return e&&i===e?i-1:i},Nd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},xh=function(e){return e._end=Ht(e._start+(e._tDur/Math.abs(e._ts||e._rts||At)||0))},Sh=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ht(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),xh(e),i._dirty||Xa(i,e)),e},_E=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Nd(e.rawTime(),t),(!t._dur||xc(0,t.totalDuration(),i)-t._tTime>At)&&t.render(i,!0)),Xa(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-At}},Ur=function(e,t,i,r){return t.parent&&ua(t),t._start=Ht((xs(i)?i:!i&&Dd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Vt?Zi(e,i,t):e._time)+t._delay),t._end=Ht(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),gE(e,t,"_first","_last",e._sort?"_start":0),Dd(t)||(e._recent=t),r||_E(e,t),e._ts<0&&Sh(e,e._tTime),e},vE=function(e,t){return(Xi.ScrollTrigger||q_("scrollTrigger",t))&&Xi.ScrollTrigger.create(t,e)},xE=function(e,t,i,r,s){if(e0(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!Fn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&fE!==Oi.frame)return ia.push(e),e._lazy=[s,r],1},pC=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Dd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},mC=function(e,t,i,r){var s=e.ratio,a=t<0||!t&&(!e._start&&pC(e)&&!(!e._initted&&Dd(e))||(e._ts<0||e._dp._ts<0)&&!Dd(e))?0:1,o=e._rDelay,l=0,u,c,d;if(o&&e._repeat&&(l=xc(0,e._tDur,t),c=Ml(l,o),e._yoyo&&c&1&&(a=1-a),c!==Ml(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||Fn||r||e._zTime===At||!t&&e._zTime){if(!e._initted&&xE(e,t,r,i,l))return;for(d=e._zTime,e._zTime=t||(i?At:0),i||(i=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,u=e._pt;u;)u.r(a,u.d),u=u._next;t<0&&Vm(e,t,i,!0),e._onUpdate&&!i&&Bi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Bi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&ua(e,1),!i&&!Fn&&(Bi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},gC=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},El=function(e,t,i,r){var s=e._repeat,a=Ht(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Ht(a*(s+1)+e._rDelay*s):a,o>0&&!r&&Sh(e,e._tTime=e._tDur*o),e.parent&&xh(e),i||Xa(e.parent,e),e},tx=function(e){return e instanceof mi?Xa(e):El(e,e._dur)},_C={_start:0,endTime:tc,totalDuration:tc},Zi=function n(e,t,i){var r=e.labels,s=e._recent||_C,a=e.duration()>=sr?s.endTime(!1):e._dur,o,l,u;return Pn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),u=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(u?(o<0?s:i).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),u&&i&&(l=l/100*(Kn(i)?i[0]:i).totalDuration()),o>1?n(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},Eu=function(e,t,i){var r=xs(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=yi(l.vars.inherit)&&l.parent;a.immediateRender=yi(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new hn(t[0],a,t[s+1])},Ma=function(e,t){return e||e===0?t(e):t},xc=function(e,t,i){return i<e?e:i>t?t:i},qn=function(e,t){return!Pn(e)||!(t=aC.exec(e))?"":t[1]},vC=function(e,t,i){return Ma(i,function(r){return xc(e,t,r)})},Wm=[].slice,SE=function(e,t){return e&&Wr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Wr(e[0]))&&!e.nodeType&&e!==Pr},xC=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Pn(r)&&!t||SE(r,1)?(s=i).push.apply(s,ar(r)):i.push(r)})||i},ar=function(e,t,i){return Bt&&!t&&Bt.selector?Bt.selector(e):Pn(e)&&!i&&(Hm||!Tl())?Wm.call((t||Y_).querySelectorAll(e),0):Kn(e)?xC(e,i):SE(e)?Wm.call(e,0):e?[e]:[]},Xm=function(e){return e=ar(e)[0]||ec("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return ar(t,i.querySelectorAll?i:i===e?ec("Invalid scope")||Y_.createElement("div"):e)}},yE=function(e){return e.sort(function(){return .5-Math.random()})},ME=function(e){if(Jt(e))return e;var t=Wr(e)?e:{each:e},i=$a(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,u=t.axis,c=r,d=r;return Pn(r)?c=d={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(c=r[0],d=r[1]),function(f,h,_){var x=(_||t).length,m=a[x],p,g,S,y,E,w,v,M,L;if(!m){if(L=t.grid==="auto"?0:(t.grid||[1,sr])[1],!L){for(v=-sr;v<(v=_[L++].getBoundingClientRect().left)&&L<x;);L<x&&L--}for(m=a[x]=[],p=l?Math.min(L,x)*c-.5:r%L,g=L===sr?0:l?x*d/L-.5:r/L|0,v=0,M=sr,w=0;w<x;w++)S=w%L-p,y=g-(w/L|0),m[w]=E=u?Math.abs(u==="y"?y:S):rE(S*S+y*y),E>v&&(v=E),E<M&&(M=E);r==="random"&&yE(m),m.max=v-M,m.min=M,m.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(L>x?x-1:u?u==="y"?x/L:L:Math.max(L,x/L))||0)*(r==="edges"?-1:1),m.b=x<0?s-x:s,m.u=qn(t.amount||t.each)||0,i=i&&x<0?NC(i):i}return x=(m[f]-m.min)/m.max||0,Ht(m.b+(i?i(x):x)*m.v)+m.u}},$m=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Ht(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(xs(i)?0:qn(i))}},EE=function(e,t){var i=Kn(e),r,s;return!i&&Wr(e)&&(r=i=e.radius||sr,e.values?(e=ar(e.values),(s=!xs(e[0]))&&(r*=r)):e=$m(e.increment)),Ma(t,i?Jt(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),u=sr,c=0,d=e.length,f,h;d--;)s?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<u&&(u=f,c=d);return c=!r||u<=r?e[c]:a,s||c===a||xs(a)?c:c+qn(a)}:$m(e))},TE=function(e,t,i,r){return Ma(Kn(e)?!t:i===!0?!!(i=0):!r,function(){return Kn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},SC=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,a){return a(s)},r)}},yC=function(e,t){return function(i){return e(parseFloat(i))+(t||qn(i))}},MC=function(e,t,i){return AE(e,t,0,1,i)},wE=function(e,t,i){return Ma(i,function(r){return e[~~t(r)]})},EC=function n(e,t,i){var r=t-e;return Kn(e)?wE(e,n(0,e.length),t):Ma(i,function(s){return(r+(s-e)%r)%r+e})},TC=function n(e,t,i){var r=t-e,s=r*2;return Kn(e)?wE(e,n(0,e.length-1),t):Ma(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},nc=function(e){return e.replace(iC,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(rC);return TE(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},AE=function(e,t,i,r,s){var a=t-e,o=r-i;return Ma(s,function(l){return i+((l-e)/a*o||0)})},wC=function n(e,t,i,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=Pn(e),o={},l,u,c,d,f;if(i===!0&&(r=1)&&(i=null),a)e={p:e},t={p:t};else if(Kn(e)&&!Kn(t)){for(c=[],d=e.length,f=d-2,u=1;u<d;u++)c.push(n(e[u-1],e[u]));d--,s=function(_){_*=d;var x=Math.min(f,~~_);return c[x](_-x)},i=t}else r||(e=yl(Kn(e)?[]:{},e));if(!c){for(l in t)J_.call(o,e,l,"get",t[l]);s=function(_){return i0(_,o)||(a?e.p:e)}}}return Ma(i,s)},nx=function(e,t,i){var r=e.labels,s=sr,a,o,l;for(a in r)o=r[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Bi=function(e,t,i){var r=e.vars,s=r[t],a=Bt,o=e._ctx,l,u,c;if(s)return l=r[t+"Params"],u=r.callbackScope||e,i&&ia.length&&Pd(),o&&(Bt=o),c=l?s.apply(u,l):s.call(u),Bt=a,c},ru=function(e){return ua(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Fn),e.progress()<1&&Bi(e,"onInterrupt"),e},Ko,RE=[],CE=function(e){if(e)if(e=!e.name&&e.default||e,$_()||e.headless){var t=e.name,i=Jt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:tc,render:i0,add:J_,kill:GC,modifier:HC,rawVars:0},a={targetTest:0,get:0,getSetter:n0,aliases:{},register:0};if(Tl(),e!==r){if(Ii[t])return;$i(r,$i(Ld(e,s),a)),yl(r.prototype,yl(s,Ld(e,a))),Ii[r.prop=t]=r,e.targetTest&&(Gf.push(r),j_[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}cE(t,r),e.register&&e.register(Ai,r,Ei)}else RE.push(e)},Lt=255,su={aqua:[0,Lt,Lt],lime:[0,Lt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Lt],navy:[0,0,128],white:[Lt,Lt,Lt],olive:[128,128,0],yellow:[Lt,Lt,0],orange:[Lt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Lt,0,0],pink:[Lt,192,203],cyan:[0,Lt,Lt],transparent:[Lt,Lt,Lt,0]},np=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Lt+.5|0},bE=function(e,t,i){var r=e?xs(e)?[e>>16,e>>8&Lt,e&Lt]:0:su.black,s,a,o,l,u,c,d,f,h,_;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),su[e])r=su[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Lt,r&Lt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Lt,e&Lt]}else if(e.substr(0,3)==="hsl"){if(r=_=e.match(Zv),!t)l=+r[0]%360/360,u=+r[1]/100,c=+r[2]/100,a=c<=.5?c*(u+1):c+u-c*u,s=c*2-a,r.length>3&&(r[3]*=1),r[0]=np(l+1/3,s,a),r[1]=np(l,s,a),r[2]=np(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(aE),i&&r.length<4&&(r[3]=1),r}else r=e.match(Zv)||su.transparent;r=r.map(Number)}return t&&!_&&(s=r[0]/Lt,a=r[1]/Lt,o=r[2]/Lt,d=Math.max(s,a,o),f=Math.min(s,a,o),c=(d+f)/2,d===f?l=u=0:(h=d-f,u=c>.5?h/(2-d-f):h/(d+f),l=d===s?(a-o)/h+(a<o?6:0):d===a?(o-s)/h+2:(s-a)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(c*100+.5)),i&&r.length<4&&(r[3]=1),r},PE=function(e){var t=[],i=[],r=-1;return e.split(ra).forEach(function(s){var a=s.match(jo)||[];t.push.apply(t,a),i.push(r+=a.length+1)}),t.c=i,t},ix=function(e,t,i){var r="",s=(e+r).match(ra),a=t?"hsla(":"rgba(",o=0,l,u,c,d;if(!s)return e;if(s=s.map(function(f){return(f=bE(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(c=PE(e),l=i.c,l.join(r)!==c.c.join(r)))for(u=e.replace(ra,"1").split(jo),d=u.length-1;o<d;o++)r+=u[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(c.length?c:s.length?s:i).shift());if(!u)for(u=e.split(ra),d=u.length-1;o<d;o++)r+=u[o]+s[o];return r+u[d]},ra=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in su)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),AC=/hsl[a]?\(/,LE=function(e){var t=e.join(" "),i;if(ra.lastIndex=0,ra.test(t))return i=AC.test(t),e[1]=ix(e[1],i),e[0]=ix(e[0],i,PE(e[1])),!0},ic,Oi=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,a=s,o=[],l,u,c,d,f,h,_=function x(m){var p=n()-r,g=m===!0,S,y,E,w;if((p>e||p<0)&&(i+=p-t),r+=p,E=r-i,S=E-a,(S>0||g)&&(w=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,a+=S+(S>=s?0:s-S),y=1),g||(l=u(x)),y)for(h=0;h<o.length;h++)o[h](E,f,w,m)};return d={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){lE&&(!Hm&&$_()&&(Pr=Hm=window,Y_=Pr.document||{},Xi.gsap=Ai,(Pr.gsapVersions||(Pr.gsapVersions=[])).push(Ai.version),uE(bd||Pr.GreenSockGlobals||!Pr.gsap&&Pr||{}),RE.forEach(CE)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),u=c||function(m){return setTimeout(m,a-d.time*1e3+1|0)},ic=1,_(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),ic=0,u=tc},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),a=d.time*1e3+s},add:function(m,p,g){var S=p?function(y,E,w,v){m(y,E,w,v),d.remove(S)}:m;return d.remove(m),o[g?"unshift":"push"](S),Tl(),S},remove:function(m,p){~(p=o.indexOf(m))&&o.splice(p,1)&&h>=p&&h--},_listeners:o},d}(),Tl=function(){return!ic&&Oi.wake()},ot={},RC=/^[\d.\-M][\d.\-,\s]/,CC=/["']/g,bC=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,a=i.length,o,l,u;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,u=l.substr(0,o),t[r]=isNaN(u)?u.replace(CC,"").trim():+u,r=l.substr(o+1).trim();return t},PC=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},LC=function(e){var t=(e+"").split("("),i=ot[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[bC(t[1])]:PC(e).split(",").map(pE)):ot._CE&&RC.test(e)?ot._CE("",e):i},NC=function(e){return function(t){return 1-e(1-t)}},$a=function(e,t){return e&&(Jt(e)?e:ot[e]||LC(e))||t},ho=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},a;return Mi(e,function(o){ot[o]=Xi[o]=s,ot[a=o.toLowerCase()]=i;for(var l in s)ot[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ot[o+"."+l]=s[l]}),s},NE=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ip=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/zm*(Math.asin(1/r)||0),o=function(c){return c===1?1:r*Math.pow(2,-10*c)*nC((c-a)*s)+1},l=e==="out"?o:e==="in"?function(u){return 1-o(1-u)}:NE(o);return s=zm/s,l.config=function(u,c){return n(e,u,c)},l},rp=function n(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:NE(i);return r.config=function(s){return n(e,s)},r};Mi("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;ho(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});ot.Linear.easeNone=ot.none=ot.Linear.easeIn;ho("Elastic",ip("in"),ip("out"),ip());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(o){return o<t?n*o*o:o<i?n*Math.pow(o-1.5/e,2)+.75:o<r?n*(o-=2.25/e)*o+.9375:n*Math.pow(o-2.625/e,2)+.984375};ho("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);ho("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});ho("Circ",function(n){return-(rE(1-n*n)-1)});ho("Sine",function(n){return n===1?1:-tC(n*JR)+1});ho("Back",rp("in"),rp("out"),rp());ot.SteppedEase=ot.steps=Xi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,a=1-At;return function(o){return((r*xc(0,a,o)|0)+s)*i}}};Ju.ease=ot["quad.out"];Mi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return K_+=n+","+n+"Params,"});var DE=function(e,t){this.id=eC++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:dE,this.set=t?t.getSetter:n0},rc=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,El(this,+t.duration,1,1),this.data=t.data,Bt&&(this._ctx=Bt,Bt.data.push(this)),ic||Oi.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,El(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(Tl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Sh(this,i),!s._dp||s.parent||_E(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Ur(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===At||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),hE(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+ex(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+ex(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?Ml(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-At?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Nd(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-At?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(xc(-Math.abs(this._delay),o,s),r!==!1),xh(this),dC(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Tl(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==At,a;if(s)for(this._tTime-=At,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+At){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Ht(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Ur(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(yi(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Nd(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=lC);var r=Fn;return Fn=i,Q_(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Fn=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,tx(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,tx(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(Zi(this,i),yi(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,yi(r)),this._dur||(this._zTime=-At),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-At:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-At,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-At)},e.eventCallback=function(i,r,s){var a=this.vars;return arguments.length>1?(r?(a[i]=r,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete a[i],this):a[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(a){var o=Jt(i)?i:mE,l=function(){var c=r.then;r.then=null,s&&s(),Jt(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),a(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){ru(this)},n}();$i(rc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-At,_prom:0,_ps:!1,_rts:1});var mi=function(n){iE(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=yi(i.sortChildren),Vt&&Ur(i.parent||Vt,ts(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&vE(ts(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return Eu(0,arguments,this),this},t.from=function(r,s,a){return Eu(1,arguments,this),this},t.fromTo=function(r,s,a,o){return Eu(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,Mu(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new hn(r,s,Zi(this,a),1),this},t.call=function(r,s,a){return Ur(this,hn.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,u,c){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=u,a.onCompleteParams=c,a.parent=this,new hn(r,a,Zi(this,l)),this},t.staggerFrom=function(r,s,a,o,l,u,c){return a.runBackwards=1,Mu(a).immediateRender=yi(a.immediateRender),this.staggerTo(r,s,a,o,l,u,c)},t.staggerFromTo=function(r,s,a,o,l,u,c,d){return o.startAt=a,Mu(o).immediateRender=yi(o.immediateRender),this.staggerTo(r,s,o,l,u,c,d)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=r<=0?0:Ht(r),d=this._zTime<0!=r<0&&(this._initted||!u),f,h,_,x,m,p,g,S,y,E,w,v;if(this!==Vt&&c>l&&r>=0&&(c=l),c!==this._tTime||a||d){if(o!==this._time&&u&&(c+=this._time-o,r+=this._time-o),f=c,y=this._start,S=this._ts,p=!S,d&&(u||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,m=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,a);if(f=Ht(c%m),c===l?(x=this._repeat,f=u):(E=Ht(c/m),x=~~E,x&&x===E&&(f=u,x--),f>u&&(f=u)),E=Ml(this._tTime,m),!o&&this._tTime&&E!==x&&this._tTime-E*m-this._dur<=0&&(E=x),w&&x&1&&(f=u-f,v=1),x!==E&&!this._lock){var M=w&&E&1,L=M===(w&&x&1);if(x<E&&(M=!M),o=M?0:c%u?u:c,this._lock=1,this.render(o||(v?0:Ht(x*m)),s,!u)._lock=0,this._tTime=c,!s&&this.parent&&Bi(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,E=x),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,L&&(this._lock=2,o=M?u:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(g=gC(this,Ht(o),Ht(f)),g&&(c-=f-(f=g._start))),this._tTime=c,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&c&&u&&!s&&!E&&(Bi(this,"onStart"),this._tTime!==c))return this;if(f>=o&&r>=0)for(h=this._first;h;){if(_=h._next,(h._act||f>=h._start)&&h._ts&&g!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,a),f!==this._time||!this._ts&&!p){g=0,_&&(c+=this._zTime=-At);break}}h=_}else{h=this._last;for(var R=r<0?r:f;h;){if(_=h._prev,(h._act||R<=h._end)&&h._ts&&g!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(R-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(R-h._start)*h._ts,s,a||Fn&&Q_(h)),f!==this._time||!this._ts&&!p){g=0,_&&(c+=this._zTime=R?-At:At);break}}h=_}}if(g&&!s&&(this.pause(),g.render(f>=o?0:-At)._zTime=f>=o?1:-1,this._ts))return this._start=y,xh(this),this.render(r,s,a);this._onUpdate&&!s&&Bi(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&o)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&ua(this,1),!s&&!(r<0&&!o)&&(c||o||!l)&&(Bi(this,c===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(xs(s)||(s=Zi(this,s,r)),!(r instanceof rc)){if(Kn(r))return r.forEach(function(o){return a.add(o,s)}),this;if(Pn(r))return this.addLabel(r,s);if(Jt(r))r=hn.delayedCall(0,r);else return this}return this!==r?Ur(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-sr);for(var l=[],u=this._first;u;)u._start>=o&&(u instanceof hn?s&&l.push(u):(a&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,a)))),u=u._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return Pn(r)?this.removeLabel(r):Jt(r)?this.killTweensOf(r):(r.parent===this&&vh(this,r),r===this._recent&&(this._recent=this._last),Xa(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ht(Oi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Zi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=hn.delayedCall(0,s||tc,a);return o.data="isPause",this._hasPause=1,Ur(this,o,Zi(this,r))},t.removePause=function(r){var s=this._first;for(r=Zi(this,r);s;)s._start===r&&s.data==="isPause"&&ua(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)Hs!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=ar(r),l=this._first,u=xs(s),c;l;)l instanceof hn?uC(l._targets,o)&&(u?(!Hs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(c=l.getTweensOf(o,s)).length&&a.push.apply(a,c),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=Zi(a,r),l=s,u=l.startAt,c=l.onStart,d=l.onStartParams,f=l.immediateRender,h,_=hn.to(a,$i({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale())||At,onStart:function(){if(a.pause(),!h){var m=s.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale());_._dur!==m&&El(_,m,0,1).render(_._time,!0,!0),h=1}c&&c.apply(_,d||[])}},s));return f?_.render(0):_},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,$i({startAt:{time:Zi(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),nx(this,Zi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),nx(this,Zi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+At)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,u;for(r=Ht(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(u in l)l[u]>=a&&(l[u]+=r);return Xa(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Xa(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=sr,u,c,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(d=a.parent;o;)u=o._prev,o._dirty&&o.totalDuration(),c=o._start,c>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ur(a,o,c-o._delay,1)._lock=0):l=c,c<0&&o._ts&&(s-=c,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Ht(c/a._ts),a._time-=c,a._tTime-=c),a.shiftChildren(-c,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=u;El(a,a===Vt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(Vt._ts&&(hE(Vt,Nd(r,Vt)),fE=Oi.frame),Oi.frame>=Qv){Qv+=Gi.autoSleep||120;var s=Vt._first;if((!s||!s._ts)&&Gi.autoSleep&&Oi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Oi.sleep()}}},e}(rc);$i(mi.prototype,{_lock:0,_hasPause:0,_forcing:0});var DC=function(e,t,i,r,s,a,o){var l=new Ei(this._pt,e,t,0,1,kE,null,s),u=0,c=0,d,f,h,_,x,m,p,g;for(l.b=i,l.e=r,i+="",r+="",(p=~r.indexOf("random("))&&(r=nc(r)),a&&(g=[i,r],a(g,e,t),i=g[0],r=g[1]),f=i.match(ep)||[];d=ep.exec(r);)_=d[0],x=r.substring(u,d.index),h?h=(h+1)%5:x.substr(-5)==="rgba("&&(h=1),_!==f[c++]&&(m=parseFloat(f[c-1])||0,l._pt={_next:l._pt,p:x||c===1?x:",",s:m,c:_.charAt(1)==="="?rl(m,_)-m:parseFloat(_)-m,m:h&&h<4?Math.round:0},u=ep.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=o,(oE.test(r)||p)&&(l.e=0),this._pt=l,l},J_=function(e,t,i,r,s,a,o,l,u,c){Jt(r)&&(r=r(s||0,e,a));var d=e[t],f=i!=="get"?i:Jt(d)?u?e[t.indexOf("set")||!Jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](u):e[t]():d,h=Jt(d)?u?kC:FE:t0,_;if(Pn(r)&&(~r.indexOf("random(")&&(r=nc(r)),r.charAt(1)==="="&&(_=rl(f,r)+(qn(f)||0),(_||_===0)&&(r=_))),!c||f!==r||Ym)return!isNaN(f*r)&&r!==""?(_=new Ei(this._pt,e,t,+f||0,r-(f||0),typeof d=="boolean"?zC:OE,0,h),u&&(_.fp=u),o&&_.modifier(o,this,e),this._pt=_):(!d&&!(t in e)&&q_(t,r),DC.call(this,e,t,f,r,h,l||Gi.stringFilter,u))},IC=function(e,t,i,r,s){if(Jt(e)&&(e=Tu(e,s,t,i,r)),!Wr(e)||e.style&&e.nodeType||Kn(e)||sE(e))return Pn(e)?Tu(e,s,t,i,r):e;var a={},o;for(o in e)a[o]=Tu(e[o],s,t,i,r);return a},IE=function(e,t,i,r,s,a){var o,l,u,c;if(Ii[e]&&(o=new Ii[e]).init(s,o.rawVars?t[e]:IC(t[e],r,s,a,i),i,r,a)!==!1&&(i._pt=l=new Ei(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==Ko))for(u=i._ptLookup[i._targets.indexOf(s)],c=o._props.length;c--;)u[o._props[c]]=l;return o},Hs,Ym,e0=function n(e,t,i){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,u=r.onUpdate,c=r.runBackwards,d=r.yoyoEase,f=r.keyframes,h=r.autoRevert,_=e._dur,x=e._startAt,m=e._targets,p=e.parent,g=p&&p.data==="nested"?p.vars.targets:m,S=e._overwrite==="auto"&&!W_,y=e.timeline,E=r.easeReverse||d,w,v,M,L,R,I,U,W,D,H,Y,O,z;if(y&&(!f||!s)&&(s="none"),e._ease=$a(s,Ju.ease),e._rEase=E&&($a(E)||e._ease),e._from=!y&&!!r.runBackwards,e._from&&(e.ratio=1),!y||f&&!r.stagger){if(W=m[0]?Wa(m[0]).harness:0,O=W&&r[W.prop],w=Ld(r,j_),x&&(x._zTime<0&&x.progress(1),t<0&&c&&o&&!h?x.render(-1,!0):x.revert(c&&_?Hf:oC),x._lazy=0),a){if(ua(e._startAt=hn.set(m,$i({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!x&&yi(l),startAt:null,delay:0,onUpdate:u&&function(){return Bi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Fn||!o&&!h)&&e._startAt.revert(Hf),o&&_&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(c&&_&&!x){if(t&&(o=!1),M=$i({overwrite:!1,data:"isFromStart",lazy:o&&!x&&yi(l),immediateRender:o,stagger:0,parent:p},w),O&&(M[W.prop]=O),ua(e._startAt=hn.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Fn?e._startAt.revert(Hf):e._startAt.render(-1,!0)),e._zTime=t,!o)n(e._startAt,At,At);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&yi(l)||l&&!_,v=0;v<m.length;v++){if(R=m[v],U=R._gsap||Z_(m)[v]._gsap,e._ptLookup[v]=H={},Gm[U.id]&&ia.length&&Pd(),Y=g===m?v:g.indexOf(R),W&&(D=new W).init(R,O||w,e,Y,g)!==!1&&(e._pt=L=new Ei(e._pt,R,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(k){H[k]=L}),D.priority&&(I=1)),!W||O)for(M in w)Ii[M]&&(D=IE(M,w,e,Y,R,g))?D.priority&&(I=1):H[M]=L=J_.call(e,R,M,"get",w[M],Y,g,0,r.stringFilter);e._op&&e._op[v]&&e.kill(R,e._op[v]),S&&e._pt&&(Hs=e,Vt.killTweensOf(R,H,e.globalTime(t)),z=!e.parent,Hs=0),e._pt&&l&&(Gm[U.id]=1)}I&&BE(e),e._onInit&&e._onInit(e)}e._onUpdate=u,e._initted=(!e._op||e._pt)&&!z,f&&t<=0&&y.render(sr,!0,!0)},UC=function(e,t,i,r,s,a,o,l){var u=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,d,f,h;if(!u)for(u=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(c=f[h][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return Ym=1,e.vars[t]="+=0",e0(e,o),Ym=0,l?ec(t+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(h=u.length;h--;)d=u[h],c=d._pt||d,c.s=(r||r===0)&&!s?r:c.s+(r||0)+a*c.c,c.c=i-c.s,d.e&&(d.e=nn(i)+qn(d.e)),d.b&&(d.b=c.s+qn(d.b))},FC=function(e,t){var i=e[0]?Wa(e[0]).harness:0,r=i&&i.aliases,s,a,o,l;if(!r)return t;s=yl({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},OC=function(e,t,i,r){var s=t.ease||r||"power1.inOut",a,o;if(Kn(t))o=i[e]||(i[e]=[]),t.forEach(function(l,u){return o.push({t:u/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Tu=function(e,t,i,r,s){return Jt(e)?e.call(t,i,r,s):Pn(e)&&~e.indexOf("random(")?nc(e):e},Id=K_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",UE={};Mi(Id+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return UE[n]=1});Id=Id.split(",");var hn=function(n){iE(e,n);function e(i,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=n.call(this,a?r:Mu(r))||this;var l=o.vars,u=l.duration,c=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,_=l.keyframes,x=l.defaults,m=l.scrollTrigger,p=r.parent||Vt,g=(Kn(i)||sE(i)?xs(i[0]):"length"in r)?[i]:ar(i),S,y,E,w,v,M,L,R;if(o._targets=g.length?Z_(g):ec("GSAP target "+i+" not found. https://gsap.com",!Gi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,_||f||Xc(u)||Xc(c)){r=o.vars;var I=r.easeReverse||r.yoyoEase;if(S=o.timeline=new mi({data:"nested",defaults:x||{},targets:p&&p.data==="nested"?p.vars.targets:g}),S.kill(),S.parent=S._dp=ts(o),S._start=0,f||Xc(u)||Xc(c)){if(w=g.length,L=f&&ME(f),Wr(f))for(v in f)~Id.indexOf(v)&&(R||(R={}),R[v]=f[v]);for(y=0;y<w;y++)E=Ld(r,UE),E.stagger=0,I&&(E.easeReverse=I),R&&yl(E,R),M=g[y],E.duration=+Tu(u,ts(o),y,M,g),E.delay=(+Tu(c,ts(o),y,M,g)||0)-o._delay,!f&&w===1&&E.delay&&(o._delay=c=E.delay,o._start+=c,E.delay=0),S.to(M,E,L?L(y,M,g):0),S._ease=ot.none;S.duration()?u=c=0:o.timeline=0}else if(_){Mu($i(S.vars.defaults,{ease:"none"})),S._ease=$a(_.ease||r.ease||"none");var U=0,W,D,H;if(Kn(_))_.forEach(function(Y){return S.to(g,Y,">")}),S.duration();else{E={};for(v in _)v==="ease"||v==="easeEach"||OC(v,_[v],E,_.easeEach);for(v in E)for(W=E[v].sort(function(Y,O){return Y.t-O.t}),U=0,y=0;y<W.length;y++)D=W[y],H={ease:D.e,duration:(D.t-(y?W[y-1].t:0))/100*u},H[v]=D.v,S.to(g,H,U),U+=H.duration;S.duration()<u&&S.to({},{duration:u-S.duration()})}}u||o.duration(u=S.duration())}else o.timeline=0;return h===!0&&!W_&&(Hs=ts(o),Vt.killTweensOf(g),Hs=0),Ur(p,ts(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(d||!u&&!_&&o._start===Ht(p._time)&&yi(d)&&hC(ts(o))&&p.data!=="nested")&&(o._tTime=-At,o.render(Math.max(0,-c)||0)),m&&vE(ts(o),m),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,u=this._dur,c=r<0,d=r>l-At&&!c?l:r<At?0:r,f,h,_,x,m,p,g,S;if(!u)mC(this,r,s,a);else if(d!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(f=d,S=this.timeline,this._repeat){if(x=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(x*100+r,s,a);if(f=Ht(d%x),d===l?(_=this._repeat,f=u):(m=Ht(d/x),_=~~m,_&&_===m?(f=u,_--):f>u&&(f=u)),p=this._yoyo&&_&1,p&&(f=u-f),m=Ml(this._tTime,x),f===o&&!a&&this._initted&&_===m)return this._tTime=d,this;_!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==x&&this._initted&&(this._lock=a=1,this.render(Ht(x*_),!0).invalidate()._lock=0)}if(!this._initted){if(xE(this,c?r:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==m))return this;if(u!==this._dur)return this.render(r,s,a)}if(this._rEase){var y=f<o;if(y!==this._inv){var E=y?o:u-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(y?-1:1)/E:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=g=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=g=this._ease(f/u);if(this._from&&(this.ratio=g=1-g),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!m&&(Bi(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(g,h.d),h=h._next;S&&S.render(r<0?r:S._dur*S._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(c&&Vm(this,r,s,a),Bi(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&Bi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(c&&!this._onUpdate&&Vm(this,r,!0,!0),(r||!u)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&ua(this,1),!s&&!(c&&!o)&&(d||o||p)&&(Bi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){ic||Oi.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||e0(this,u),c=this._ease(u/this._dur),UC(this,r,s,a,o,c,u,l)?this.resetTo(r,s,a,o,1):(Sh(this,0),this.parent||gE(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ru(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Fn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Hs&&Hs.vars.overwrite!==!0)._first||ru(this),this.parent&&a!==this.timeline.totalDuration()&&El(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?ar(r):o,u=this._ptLookup,c=this._pt,d,f,h,_,x,m,p;if((!s||s==="all")&&fC(o,l))return s==="all"&&(this._pt=0),ru(this);for(d=this._op=this._op||[],s!=="all"&&(Pn(s)&&(x={},Mi(s,function(g){return x[g]=1}),s=x),s=FC(o,s)),p=o.length;p--;)if(~l.indexOf(o[p])){f=u[p],s==="all"?(d[p]=s,_=f,h={}):(h=d[p]=d[p]||{},_=s);for(x in _)m=f&&f[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&vh(this,m,"_pt"),delete f[x]),h!=="all"&&(h[x]=1)}return this._initted&&!this._pt&&c&&ru(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Eu(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return Eu(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return Vt.killTweensOf(r,s,a)},e}(rc);$i(hn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Mi("staggerTo,staggerFrom,staggerFromTo",function(n){hn[n]=function(){var e=new mi,t=Wm.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var t0=function(e,t,i){return e[t]=i},FE=function(e,t,i){return e[t](i)},kC=function(e,t,i,r){return e[t](r.fp,i)},BC=function(e,t,i){return e.setAttribute(t,i)},n0=function(e,t){return Jt(e[t])?FE:X_(e[t])&&e.setAttribute?BC:t0},OE=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},zC=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},kE=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},i0=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},HC=function(e,t,i,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,i),s=a},GC=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?vh(this,t,"_pt"):t.dep||(i=1),t=r;return!i},VC=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},BE=function(e){for(var t=e._pt,i,r,s,a;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=i}e._pt=s},Ei=function(){function n(t,i,r,s,a,o,l,u,c){this.t=i,this.s=s,this.c=a,this.p=r,this.r=o||OE,this.d=l||this,this.set=u||t0,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=VC,this.m=i,this.mt=s,this.tween=r},n}();Mi(K_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return j_[n]=1});Xi.TweenMax=Xi.TweenLite=hn;Xi.TimelineLite=Xi.TimelineMax=mi;Vt=new mi({sortChildren:!1,defaults:Ju,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Gi.stringFilter=LE;var Ya=[],Vf={},WC=[],rx=0,XC=0,sp=function(e){return(Vf[e]||WC).map(function(t){return t()})},sc=function(){var e=Date.now(),t=[];e-rx>2&&(sp("matchMediaInit"),Ya.forEach(function(i){var r=i.queries,s=i.conditions,a,o,l,u;for(o in r)a=Pr.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,u=1);u&&(i.revert(),l&&t.push(i))}),sp("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),rx=e,sp("matchMedia"))},zE=function(){function n(t,i){this.selector=i&&Xm(i),this.data=[],this._r=[],this.isReverted=!1,this.id=XC++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){Jt(i)&&(s=r,r=i,i=Jt);var a=this,o=function(){var u=Bt,c=a.selector,d;return u&&u!==a&&u.data.push(a),s&&(a.selector=Xm(s)),Bt=a,d=r.apply(a,arguments),Jt(d)&&a._r.push(d),Bt=u,a.selector=c,a.isReverted=!1,d};return a.last=o,i===Jt?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var r=Bt;Bt=null,i(this),Bt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof hn&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var o=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return o.splice(o.indexOf(c),1)}));for(o.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,d){return d.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),l=s.data.length;l--;)u=s.data[l],u instanceof mi?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof hn)&&u.revert&&u.revert(i);s._r.forEach(function(c){return c(i,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=Ya.length;a--;)Ya[a].id===this.id&&Ya.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(sc):o.removeEventListener("change",sc)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),$C=function(){function n(t){this.contexts=[],this.scope=t,Bt&&Bt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Wr(i)||(i={matches:i});var a=new zE(0,s||this.scope),o=a.conditions={},l,u,c;Bt&&!a.selector&&(a.selector=Bt.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=i;for(u in i)u==="all"?c=1:(l=Pr.matchMedia(i[u]),l&&(Ya.indexOf(a)<0&&Ya.push(a),(o[u]=l.matches)&&(c=1),l.addListener?l.addListener(sc):l.addEventListener("change",sc),(a._mqs||(a._mqs=[])).push(l)));return c&&r(a,function(d){return a.add(null,d)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),Ud={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return CE(r)})},timeline:function(e){return new mi(e)},getTweensOf:function(e,t){return Vt.getTweensOf(e,t)},getProperty:function(e,t,i,r){Pn(e)&&(e=ar(e)[0]);var s=Wa(e||{}).get,a=i?mE:pE;return i==="native"&&(i=""),e&&(t?a((Ii[t]&&Ii[t].get||s)(e,t,i,r)):function(o,l,u){return a((Ii[o]&&Ii[o].get||s)(e,o,l,u))})},quickSetter:function(e,t,i){if(e=ar(e),e.length>1){var r=e.map(function(c){return Ai.quickSetter(c,t,i)}),s=r.length;return function(c){for(var d=s;d--;)r[d](c)}}e=e[0]||{};var a=Ii[t],o=Wa(e),l=o.harness&&(o.harness.aliases||{})[t]||t,u=a?function(c){var d=new a;Ko._pt=0,d.init(e,i?c+i:c,Ko,0,[e]),d.render(1,d),Ko._pt&&i0(1,Ko)}:o.set(e,l);return a?u:function(c){return u(e,l,i?c+i:c,o,1)}},quickTo:function(e,t,i){var r,s=Ai.to(e,$i((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),a=function(l,u,c){return s.resetTo(t,l,u,c)};return a.tween=s,a},isTweening:function(e){return Vt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=$a(e.ease,Ju.ease)),Jv(Ju,e||{})},config:function(e){return Jv(Gi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!Ii[o]&&!Xi[o]&&ec(t+" effect requires "+o+" plugin.")}),tp[t]=function(o,l,u){return i(ar(o),$i(l||{},s),u)},a&&(mi.prototype[t]=function(o,l,u){return this.add(tp[t](o,Wr(l)?l:(u=l)&&{},this),u)})},registerEase:function(e,t){ot[e]=$a(t)},parseEase:function(e,t){return arguments.length?$a(e,t):ot},getById:function(e){return Vt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new mi(e),r,s;for(i.smoothChildTiming=yi(e.smoothChildTiming),Vt.remove(i),i._dp=0,i._time=i._tTime=Vt._time,r=Vt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof hn&&r.vars.onComplete===r._targets[0]))&&Ur(i,r,r._start-r._delay),r=s;return Ur(Vt,i,0),i},context:function(e,t){return e?new zE(e,t):Bt},matchMedia:function(e){return new $C(e)},matchMediaRefresh:function(){return Ya.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||sc()},addEventListener:function(e,t){var i=Vf[e]||(Vf[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Vf[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:EC,wrapYoyo:TC,distribute:ME,random:TE,snap:EE,normalize:MC,getUnit:qn,clamp:vC,splitColor:bE,toArray:ar,selector:Xm,mapRange:AE,pipe:SC,unitize:yC,interpolate:wC,shuffle:yE},install:uE,effects:tp,ticker:Oi,updateRoot:mi.updateRoot,plugins:Ii,globalTimeline:Vt,core:{PropTween:Ei,globals:cE,Tween:hn,Timeline:mi,Animation:rc,getCache:Wa,_removeLinkedListItem:vh,reverting:function(){return Fn},context:function(e){return e&&Bt&&(Bt.data.push(e),e._ctx=Bt),Bt},suppressOverwrites:function(e){return W_=e}}};Mi("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Ud[n]=hn[n]});Oi.add(mi.updateRoot);Ko=Ud.to({},{duration:0});var YC=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},qC=function(e,t){var i=e._targets,r,s,a;for(r in t)for(s=i.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=YC(a,r)),a&&a.modifier&&a.modifier(t[r],e,i[s],r))},ap=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,u;if(Pn(s)&&(l={},Mi(s,function(c){return l[c]=1}),s=l),t){l={};for(u in s)l[u]=t(s[u]);s=l}qC(o,s)}}}},Ai=Ud.registerPlugin({name:"attr",init:function(e,t,i,r,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)Fn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},ap("roundProps",$m),ap("modifiers"),ap("snap",EE))||Ud;hn.version=mi.version=Ai.version="3.15.1";lE=1;$_()&&Tl();ot.Power0;ot.Power1;ot.Power2;ot.Power3;ot.Power4;ot.Linear;ot.Quad;ot.Cubic;ot.Quart;ot.Quint;ot.Strong;ot.Elastic;ot.Back;ot.SteppedEase;ot.Bounce;ot.Sine;ot.Expo;ot.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var sx,Gs,sl,r0,za,ax,s0,jC=function(){return typeof window<"u"},Ss={},Ia=180/Math.PI,al=Math.PI/180,vo=Math.atan2,ox=1e8,a0=/([A-Z])/g,KC=/(left|right|width|margin|padding|x)/i,ZC=/[\s,\(]\S/,Fr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},qm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},QC=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},JC=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},eb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},tb=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},HE=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},GE=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},nb=function(e,t,i){return e.style[t]=i},ib=function(e,t,i){return e.style.setProperty(t,i)},rb=function(e,t,i){return e._gsap[t]=i},sb=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},ab=function(e,t,i,r,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},ob=function(e,t,i,r,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},Wt="transform",Ti=Wt+"Origin",lb=function n(e,t){var i=this,r=this.target,s=r.style,a=r._gsap;if(e in Ss&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Fr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=is(r,o)}):this.tfm[e]=a.x?a[e]:is(r,e),e===Ti&&(this.tfm.zOrigin=a.zOrigin);else return Fr.transform.split(",").forEach(function(o){return n.call(i,o,t)});if(this.props.indexOf(Wt)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ti,t,"")),e=Wt}(s||t)&&this.props.push(e,t,s[e])},VE=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},ub=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(a0,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=s0(),(!s||!s.isStart)&&!i[Wt]&&(VE(i),r.zOrigin&&i[Ti]&&(i[Ti]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},WE=function(e,t){var i={target:e,props:[],revert:ub,save:lb};return e._gsap||Ai.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},XE,jm=function(e,t){var i=Gs.createElementNS?Gs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Gs.createElement(e);return i&&i.style?i:Gs.createElement(e)},zi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(a0,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,wl(t)||t,1)||""},lx="O,Moz,ms,Ms,Webkit".split(","),wl=function(e,t,i){var r=t||za,s=r.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(lx[a]+e in s););return a<0?null:(a===3?"ms":a>=0?lx[a]:"")+e},Km=function(){jC()&&window.document&&(sx=window,Gs=sx.document,sl=Gs.documentElement,za=jm("div")||{style:{}},jm("div"),Wt=wl(Wt),Ti=Wt+"Origin",za.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",XE=!!wl("perspective"),s0=Ai.core.reverting,r0=1)},ux=function(e){var t=e.ownerSVGElement,i=jm("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),sl.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),sl.removeChild(i),s},cx=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},$E=function(e){var t,i;try{t=e.getBBox()}catch{t=ux(e),i=1}return t&&(t.width||t.height)||i||(t=ux(e)),t&&!t.width&&!t.x&&!t.y?{x:+cx(e,["x","cx","x1"])||0,y:+cx(e,["y","cy","y1"])||0,width:0,height:0}:t},YE=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&$E(e))},ca=function(e,t){if(t){var i=e.style,r;t in Ss&&t!==Ti&&(t=Wt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(a0,"-$1").toLowerCase())):i.removeAttribute(t)}},Vs=function(e,t,i,r,s,a){var o=new Ei(e._pt,t,i,0,1,a?GE:HE);return e._pt=o,o.b=r,o.e=s,e._props.push(i),o},fx={deg:1,rad:1,turn:1},cb={grid:1,flex:1},fa=function n(e,t,i,r){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=za.style,l=KC.test(t),u=e.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),d=100,f=r==="px",h=r==="%",_,x,m,p;if(r===a||!s||fx[r]||fx[a])return s;if(a!=="px"&&!f&&(s=n(e,t,i,"px")),p=e.getCTM&&YE(e),(h||a==="%")&&(Ss[t]||~t.indexOf("adius")))return _=p?e.getBBox()[l?"width":"height"]:e[c],nn(h?s/_*d:s/100*_);if(o[l?"width":"height"]=d+(f?a:r),x=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!u?e:e.parentNode,p&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Gs||!x.appendChild)&&(x=Gs.body),m=x._gsap,m&&h&&m.width&&l&&m.time===Oi.time&&!m.uncache)return nn(s/m.width*d);if(h&&(t==="height"||t==="width")){var g=e.style[t];e.style[t]=d+r,_=e[c],g?e.style[t]=g:ca(e,t)}else(h||a==="%")&&!cb[zi(x,"display")]&&(o.position=zi(e,"position")),x===e&&(o.position="static"),x.appendChild(za),_=za[c],x.removeChild(za),o.position="absolute";return l&&h&&(m=Wa(x),m.time=Oi.time,m.width=x[c]),nn(f?_*s/d:_&&s?d/_*s:0)},is=function(e,t,i,r){var s;return r0||Km(),t in Fr&&t!=="transform"&&(t=Fr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ss[t]&&t!=="transform"?(s=oc(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Od(zi(e,Ti))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Fd[t]&&Fd[t](e,t,i)||zi(e,t)||dE(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?fa(e,t,s,i)+i:s},fb=function(e,t,i,r){if(!i||i==="none"){var s=wl(t,e,1),a=s&&zi(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=zi(e,"borderTopColor"))}var o=new Ei(this._pt,e.style,t,0,1,kE),l=0,u=0,c,d,f,h,_,x,m,p,g,S,y,E;if(o.b=i,o.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=zi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=e.style[t],e.style[t]=r,r=zi(e,t)||r,x?e.style[t]=x:ca(e,t)),c=[i,r],LE(c),i=c[0],r=c[1],f=i.match(jo)||[],E=r.match(jo)||[],E.length){for(;d=jo.exec(r);)m=d[0],g=r.substring(l,d.index),_?_=(_+1)%5:(g.substr(-5)==="rgba("||g.substr(-5)==="hsla(")&&(_=1),m!==(x=f[u++]||"")&&(h=parseFloat(x)||0,y=x.substr((h+"").length),m.charAt(1)==="="&&(m=rl(h,m)+y),p=parseFloat(m),S=m.substr((p+"").length),l=jo.lastIndex-S.length,S||(S=S||Gi.units[t]||y,l===r.length&&(r+=S,o.e+=S)),y!==S&&(h=fa(e,t,x,S)||0),o._pt={_next:o._pt,p:g||u===1?g:",",s:h,c:p-h,m:_&&_<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?GE:HE;return oE.test(r)&&(o.e=0),this._pt=o,o},dx={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},db=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=dx[i]||i,t[1]=dx[r]||r,t.join(" ")},hb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,a=i._gsap,o,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)o=s[u],Ss[o]&&(l=1,o=o==="transformOrigin"?Ti:Wt),ca(i,o);l&&(ca(i,Wt),a&&(a.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",oc(i,1),a.uncache=1,VE(r)))}},Fd={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var a=e._pt=new Ei(e._pt,t,i,0,0,hb);return a.u=r,a.pr=-10,a.tween=s,e._props.push(i),1}}},ac=[1,0,0,1,0,0],qE={},jE=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},hx=function(e){var t=zi(e,Wt);return jE(t)?ac:t.substr(7).match(aE).map(nn)},o0=function(e,t){var i=e._gsap||Wa(e),r=e.style,s=hx(e),a,o,l,u;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?ac:s):(s===ac&&!e.offsetParent&&e!==sl&&!i.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(u=1,o=e.nextElementSibling,sl.appendChild(e)),s=hx(e),l?r.display=l:ca(e,"display"),u&&(o?a.insertBefore(e,o):a?a.appendChild(e):sl.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Zm=function(e,t,i,r,s,a){var o=e._gsap,l=s||o0(e,!0),u=o.xOrigin||0,c=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],_=l[1],x=l[2],m=l[3],p=l[4],g=l[5],S=t.split(" "),y=parseFloat(S[0])||0,E=parseFloat(S[1])||0,w,v,M,L;i?l!==ac&&(v=h*m-_*x)&&(M=y*(m/v)+E*(-x/v)+(x*g-m*p)/v,L=y*(-_/v)+E*(h/v)-(h*g-_*p)/v,y=M,E=L):(w=$E(e),y=w.x+(~S[0].indexOf("%")?y/100*w.width:y),E=w.y+(~(S[1]||S[0]).indexOf("%")?E/100*w.height:E)),r||r!==!1&&o.smooth?(p=y-u,g=E-c,o.xOffset=d+(p*h+g*x)-p,o.yOffset=f+(p*_+g*m)-g):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=E,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!i,e.style[Ti]="0px 0px",a&&(Vs(a,o,"xOrigin",u,y),Vs(a,o,"yOrigin",c,E),Vs(a,o,"xOffset",d,o.xOffset),Vs(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+E)},oc=function(e,t){var i=e._gsap||new DE(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),u=zi(e,Ti)||"0",c,d,f,h,_,x,m,p,g,S,y,E,w,v,M,L,R,I,U,W,D,H,Y,O,z,k,b,K,ce,Ue,q,ue;return c=d=f=x=m=p=g=S=y=0,h=_=1,i.svg=!!(e.getCTM&&YE(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Wt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Wt]!=="none"?l[Wt]:"")),r.scale=r.rotate=r.translate="none"),v=o0(e,i.svg),i.svg&&(i.uncache?(z=e.getBBox(),u=i.xOrigin-z.x+"px "+(i.yOrigin-z.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Zm(e,O||u,!!O||i.originIsAbsolute,i.smooth!==!1,v)),E=i.xOrigin||0,w=i.yOrigin||0,v!==ac&&(I=v[0],U=v[1],W=v[2],D=v[3],c=H=v[4],d=Y=v[5],v.length===6?(h=Math.sqrt(I*I+U*U),_=Math.sqrt(D*D+W*W),x=I||U?vo(U,I)*Ia:0,g=W||D?vo(W,D)*Ia+x:0,g&&(_*=Math.abs(Math.cos(g*al))),i.svg&&(c-=E-(E*I+w*W),d-=w-(E*U+w*D))):(ue=v[6],Ue=v[7],b=v[8],K=v[9],ce=v[10],q=v[11],c=v[12],d=v[13],f=v[14],M=vo(ue,ce),m=M*Ia,M&&(L=Math.cos(-M),R=Math.sin(-M),O=H*L+b*R,z=Y*L+K*R,k=ue*L+ce*R,b=H*-R+b*L,K=Y*-R+K*L,ce=ue*-R+ce*L,q=Ue*-R+q*L,H=O,Y=z,ue=k),M=vo(-W,ce),p=M*Ia,M&&(L=Math.cos(-M),R=Math.sin(-M),O=I*L-b*R,z=U*L-K*R,k=W*L-ce*R,q=D*R+q*L,I=O,U=z,W=k),M=vo(U,I),x=M*Ia,M&&(L=Math.cos(M),R=Math.sin(M),O=I*L+U*R,z=H*L+Y*R,U=U*L-I*R,Y=Y*L-H*R,I=O,H=z),m&&Math.abs(m)+Math.abs(x)>359.9&&(m=x=0,p=180-p),h=nn(Math.sqrt(I*I+U*U+W*W)),_=nn(Math.sqrt(Y*Y+ue*ue)),M=vo(H,Y),g=Math.abs(M)>2e-4?M*Ia:0,y=q?1/(q<0?-q:q):0),i.svg&&(O=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!jE(zi(e,Wt)),O&&e.setAttribute("transform",O))),Math.abs(g)>90&&Math.abs(g)<270&&(s?(h*=-1,g+=x<=0?180:-180,x+=x<=0?180:-180):(_*=-1,g+=g<=0?180:-180)),t=t||i.uncache,i.x=c-((i.xPercent=c&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=d-((i.yPercent=d&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=f+a,i.scaleX=nn(h),i.scaleY=nn(_),i.rotation=nn(x)+o,i.rotationX=nn(m)+o,i.rotationY=nn(p)+o,i.skewX=g+o,i.skewY=S+o,i.transformPerspective=y+a,(i.zOrigin=parseFloat(u.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Ti]=Od(u)),i.xOffset=i.yOffset=0,i.force3D=Gi.force3D,i.renderTransform=i.svg?mb:XE?KE:pb,i.uncache=0,i},Od=function(e){return(e=e.split(" "))[0]+" "+e[1]},op=function(e,t,i){var r=qn(t);return nn(parseFloat(t)+parseFloat(fa(e,"x",i+"px",r)))+r},pb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,KE(e,t)},wa="0deg",$l="0px",Aa=") ",KE=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,u=i.rotation,c=i.rotationY,d=i.rotationX,f=i.skewX,h=i.skewY,_=i.scaleX,x=i.scaleY,m=i.transformPerspective,p=i.force3D,g=i.target,S=i.zOrigin,y="",E=p==="auto"&&e&&e!==1||p===!0;if(S&&(d!==wa||c!==wa)){var w=parseFloat(c)*al,v=Math.sin(w),M=Math.cos(w),L;w=parseFloat(d)*al,L=Math.cos(w),a=op(g,a,v*L*-S),o=op(g,o,-Math.sin(w)*-S),l=op(g,l,M*L*-S+S)}m!==$l&&(y+="perspective("+m+Aa),(r||s)&&(y+="translate("+r+"%, "+s+"%) "),(E||a!==$l||o!==$l||l!==$l)&&(y+=l!==$l||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Aa),u!==wa&&(y+="rotate("+u+Aa),c!==wa&&(y+="rotateY("+c+Aa),d!==wa&&(y+="rotateX("+d+Aa),(f!==wa||h!==wa)&&(y+="skew("+f+", "+h+Aa),(_!==1||x!==1)&&(y+="scale("+_+", "+x+Aa),g.style[Wt]=y||"translate(0, 0)"},mb=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,u=i.skewX,c=i.skewY,d=i.scaleX,f=i.scaleY,h=i.target,_=i.xOrigin,x=i.yOrigin,m=i.xOffset,p=i.yOffset,g=i.forceCSS,S=parseFloat(a),y=parseFloat(o),E,w,v,M,L;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=al,u*=al,E=Math.cos(l)*d,w=Math.sin(l)*d,v=Math.sin(l-u)*-f,M=Math.cos(l-u)*f,u&&(c*=al,L=Math.tan(u-c),L=Math.sqrt(1+L*L),v*=L,M*=L,c&&(L=Math.tan(c),L=Math.sqrt(1+L*L),E*=L,w*=L)),E=nn(E),w=nn(w),v=nn(v),M=nn(M)):(E=d,M=f,w=v=0),(S&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(S=fa(h,"x",a,"px"),y=fa(h,"y",o,"px")),(_||x||m||p)&&(S=nn(S+_-(_*E+x*v)+m),y=nn(y+x-(_*w+x*M)+p)),(r||s)&&(L=h.getBBox(),S=nn(S+r/100*L.width),y=nn(y+s/100*L.height)),L="matrix("+E+","+w+","+v+","+M+","+S+","+y+")",h.setAttribute("transform",L),g&&(h.style[Wt]=L)},gb=function(e,t,i,r,s){var a=360,o=Pn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Ia:1),u=l-r,c=r+u+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(u%=a,u!==u%(a/2)&&(u+=u<0?a:-a)),d==="cw"&&u<0?u=(u+a*ox)%a-~~(u/a)*a:d==="ccw"&&u>0&&(u=(u-a*ox)%a-~~(u/a)*a)),e._pt=f=new Ei(e._pt,t,i,r,u,QC),f.e=c,f.u="deg",e._props.push(i),f},px=function(e,t){for(var i in t)e[i]=t[i];return e},_b=function(e,t,i){var r=px({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,u,c,d,f,h,_;r.svg?(u=i.getAttribute("transform"),i.setAttribute("transform",""),a[Wt]=t,o=oc(i,1),ca(i,Wt),i.setAttribute("transform",u)):(u=getComputedStyle(i)[Wt],a[Wt]=t,o=oc(i,1),a[Wt]=u);for(l in Ss)u=r[l],c=o[l],u!==c&&s.indexOf(l)<0&&(h=qn(u),_=qn(c),d=h!==_?fa(i,l,u,_):parseFloat(u),f=parseFloat(c),e._pt=new Ei(e._pt,o,l,d,f-d,qm),e._pt.u=_||0,e._props.push(l));px(o,r)};Mi("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",a=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(o){return e<2?n+o:"border"+o+n});Fd[e>1?"border"+n:n]=function(o,l,u,c,d){var f,h;if(arguments.length<4)return f=a.map(function(_){return is(o,_,u)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(c+"").split(" "),h={},a.forEach(function(_,x){return h[_]=f[x]=f[x]||f[(x-1)/2|0]}),o.init(l,h,d)}});var ZE={name:"css",register:Km,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var a=this._props,o=e.style,l=i.vars.startAt,u,c,d,f,h,_,x,m,p,g,S,y,E,w,v,M,L;r0||Km(),this.styles=this.styles||WE(e),M=this.styles.props,this.tween=i;for(x in t)if(x!=="autoRound"&&(c=t[x],!(Ii[x]&&IE(x,t,i,r,e,s)))){if(h=typeof c,_=Fd[x],h==="function"&&(c=c.call(i,r,e,s),h=typeof c),h==="string"&&~c.indexOf("random(")&&(c=nc(c)),_)_(this,e,x,c,i)&&(v=1);else if(x.substr(0,2)==="--")u=(getComputedStyle(e).getPropertyValue(x)+"").trim(),c+="",ra.lastIndex=0,ra.test(u)||(m=qn(u),p=qn(c),p?m!==p&&(u=fa(e,x,u,p)+p):m&&(c+=m)),this.add(o,"setProperty",u,c,r,s,0,0,x),a.push(x),M.push(x,0,o[x]);else if(h!=="undefined"){if(l&&x in l?(u=typeof l[x]=="function"?l[x].call(i,r,e,s):l[x],Pn(u)&&~u.indexOf("random(")&&(u=nc(u)),qn(u+"")||u==="auto"||(u+=Gi.units[x]||qn(is(e,x))||""),(u+"").charAt(1)==="="&&(u=is(e,x))):u=is(e,x),f=parseFloat(u),g=h==="string"&&c.charAt(1)==="="&&c.substr(0,2),g&&(c=c.substr(2)),d=parseFloat(c),x in Fr&&(x==="autoAlpha"&&(f===1&&is(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,o.visibility),Vs(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),x!=="scale"&&x!=="transform"&&(x=Fr[x],~x.indexOf(",")&&(x=x.split(",")[0]))),S=x in Ss,S){if(this.styles.save(x),L=c,h==="string"&&c.substring(0,6)==="var(--"){if(c=zi(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=c,c=zi(e,"perspective"),R?e.style.perspective=R:ca(e,"perspective")}d=parseFloat(c)}if(y||(E=e._gsap,E.renderTransform&&!t.parseTransform||oc(e,t.parseTransform),w=t.smoothOrigin!==!1&&E.smooth,y=this._pt=new Ei(this._pt,o,Wt,0,1,E.renderTransform,E,0,-1),y.dep=1),x==="scale")this._pt=new Ei(this._pt,E,"scaleY",E.scaleY,(g?rl(E.scaleY,g+d):d)-E.scaleY||0,qm),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){M.push(Ti,0,o[Ti]),c=db(c),E.svg?Zm(e,c,0,w,0,this):(p=parseFloat(c.split(" ")[2])||0,p!==E.zOrigin&&Vs(this,E,"zOrigin",E.zOrigin,p),Vs(this,o,x,Od(u),Od(c)));continue}else if(x==="svgOrigin"){Zm(e,c,1,w,0,this);continue}else if(x in qE){gb(this,E,x,f,g?rl(f,g+c):c);continue}else if(x==="smoothOrigin"){Vs(this,E,"smooth",E.smooth,c);continue}else if(x==="force3D"){E[x]=c;continue}else if(x==="transform"){_b(this,c,e);continue}}else x in o||(x=wl(x)||x);if(S||(d||d===0)&&(f||f===0)&&!ZC.test(c)&&x in o)m=(u+"").substr((f+"").length),d||(d=0),p=qn(c)||(x in Gi.units?Gi.units[x]:m),m!==p&&(f=fa(e,x,u,p)),this._pt=new Ei(this._pt,S?E:o,x,f,(g?rl(f,g+d):d)-f,!S&&(p==="px"||x==="zIndex")&&t.autoRound!==!1?tb:qm),this._pt.u=p||0,S&&L!==c?(this._pt.b=u,this._pt.e=L,this._pt.r=eb):m!==p&&p!=="%"&&(this._pt.b=u,this._pt.r=JC);else if(x in o)fb.call(this,e,x,u,g?g+c:c);else if(x in e)this.add(e,x,u||e[x],g?g+c:c,r,s);else if(x!=="parseTransform"){q_(x,c);continue}S||(x in o?M.push(x,0,o[x]):typeof e[x]=="function"?M.push(x,2,e[x]()):M.push(x,1,u||e[x])),a.push(x)}}v&&BE(this)},render:function(e,t){if(t.tween._time||!s0())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:is,aliases:Fr,getSetter:function(e,t,i){var r=Fr[t];return r&&r.indexOf(",")<0&&(t=r),t in Ss&&t!==Ti&&(e._gsap.x||is(e,"x"))?i&&ax===i?t==="scale"?sb:rb:(ax=i||{})&&(t==="scale"?ab:ob):e.style&&!X_(e.style[t])?nb:~t.indexOf("-")?ib:n0(e,t)},core:{_removeProperty:ca,_getMatrix:o0}};Ai.utils.checkPrefix=wl;Ai.core.getStyleSaver=WE;(function(n,e,t,i){var r=Mi(n+","+e+","+t,function(s){Ss[s]=1});Mi(e,function(s){Gi.units[s]="deg",qE[s]=1}),Fr[r[13]]=n+","+e,Mi(i,function(s){var a=s.split(":");Fr[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Mi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Gi.units[n]="px"});Ai.registerPlugin(ZE);var da=Ai.registerPlugin(ZE)||Ai;da.core.Tween;function vb(n,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(n,i.key,i)}}function xb(n,e,t){return e&&vb(n.prototype,e),n}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Dn,Wf,gi,Ws,Xs,ol,QE,Ua,ll,JE,ls,gr,e1,t1=function(){return Dn||typeof window<"u"&&(Dn=window.gsap)&&Dn.registerPlugin&&Dn},n1=1,Zo=[],Ze=[],Gr=[],wu=Date.now,Qm=function(e,t){return t},Sb=function(){var e=ll.core,t=e.bridge||{},i=e._scrollers,r=e._proxies;i.push.apply(i,Ze),r.push.apply(r,Gr),Ze=i,Gr=r,Qm=function(a,o){return t[a](o)}},sa=function(e,t){return~Gr.indexOf(e)&&Gr[Gr.indexOf(e)+1][t]},Au=function(e){return!!~JE.indexOf(e)},ti=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:r!==!1,capture:!!s})},ei=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},$c="scrollLeft",Yc="scrollTop",Jm=function(){return ls&&ls.isPressed||Ze.cache++},kd=function(e,t){var i=function r(s){if(s||s===0){n1&&gi.history.scrollRestoration!=="manual"&&(gi.history.scrollRestoration="manual");var a=ls&&ls.isPressed;s=r.v=Math.round(s)||(ls&&ls.iOS?1:0),e(s),r.cacheID=Ze.cache,a&&Qm("ss",s)}else(t||Ze.cache!==r.cacheID||Qm("ref"))&&(r.cacheID=Ze.cache,r.v=e());return r.v+r.offset};return i.offset=0,e&&i},oi={s:$c,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:kd(function(n){return arguments.length?gi.scrollTo(n,Sn.sc()):gi.pageXOffset||Ws[$c]||Xs[$c]||ol[$c]||0})},Sn={s:Yc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:oi,sc:kd(function(n){return arguments.length?gi.scrollTo(oi.sc(),n):gi.pageYOffset||Ws[Yc]||Xs[Yc]||ol[Yc]||0})},di=function(e,t){return(t&&t._ctx&&t._ctx.selector||Dn.utils.toArray)(e)[0]||(typeof e=="string"&&Dn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},yb=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},ha=function(e,t){var i=t.s,r=t.sc;Au(e)&&(e=Ws.scrollingElement||Xs);var s=Ze.indexOf(e),a=r===Sn.sc?1:2;!~s&&(s=Ze.push(e)-1),Ze[s+a]||ti(e,"scroll",Jm);var o=Ze[s+a],l=o||(Ze[s+a]=kd(sa(e,i),!0)||(Au(e)?r:kd(function(u){return arguments.length?e[i]=u:e[i]})));return l.target=e,o||(l.smooth=Dn.getProperty(e,"scrollBehavior")==="smooth"),l},eg=function(e,t,i){var r=e,s=e,a=wu(),o=a,l=t||50,u=Math.max(500,l*3),c=function(_,x){var m=wu();x||m-a>l?(s=r,r=_,o=a,a=m):i?r+=_:r=s+(_-s)/(m-o)*(a-o)},d=function(){s=r=i?0:r,o=a=0},f=function(_){var x=o,m=s,p=wu();return(_||_===0)&&_!==r&&c(_),a===o||p-o>u?0:(r+(i?m:-m))/((i?p:a)-x)*1e3};return{update:c,reset:d,getVelocity:f}},Yl=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},mx=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},i1=function(){ll=Dn.core.globals().ScrollTrigger,ll&&ll.core&&Sb()},r1=function(e){return Dn=e||t1(),!Wf&&Dn&&typeof document<"u"&&document.body&&(gi=window,Ws=document,Xs=Ws.documentElement,ol=Ws.body,JE=[gi,Ws,Xs,ol],Dn.utils.clamp,e1=Dn.core.context||function(){},Ua="onpointerenter"in ol?"pointer":"mouse",QE=sn.isTouch=gi.matchMedia&&gi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in gi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,gr=sn.eventTypes=("ontouchstart"in Xs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Xs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return n1=0},500),Wf=1),ll||i1(),Wf};oi.op=Sn;Ze.cache=0;var sn=function(){function n(t){this.init(t)}var e=n.prototype;return e.init=function(i){Wf||r1(Dn)||console.warn("Please gsap.registerPlugin(Observer)"),ll||i1();var r=i.tolerance,s=i.dragMinimum,a=i.type,o=i.target,l=i.lineHeight,u=i.debounce,c=i.preventDefault,d=i.onStop,f=i.onStopDelay,h=i.ignore,_=i.wheelSpeed,x=i.event,m=i.onDragStart,p=i.onDragEnd,g=i.onDrag,S=i.onPress,y=i.onRelease,E=i.onRight,w=i.onLeft,v=i.onUp,M=i.onDown,L=i.onChangeX,R=i.onChangeY,I=i.onChange,U=i.onToggleX,W=i.onToggleY,D=i.onHover,H=i.onHoverEnd,Y=i.onMove,O=i.ignoreCheck,z=i.isNormalizer,k=i.onGestureStart,b=i.onGestureEnd,K=i.onWheel,ce=i.onEnable,Ue=i.onDisable,q=i.onClick,ue=i.scrollSpeed,ye=i.capture,we=i.allowClicks,xe=i.lockAxis,ke=i.onLockAxis;this.target=o=di(o)||Xs,this.vars=i,h&&(h=Dn.utils.toArray(h)),r=r||1e-9,s=s||0,_=_||1,ue=ue||1,a=a||"wheel,touch,pointer",u=u!==!1,l||(l=parseFloat(gi.getComputedStyle(ol).lineHeight)||22);var Mt,be,We,Fe,ze,pt,ut,Z=this,Je=0,on=0,Rt=i.passive||!c&&i.passive!==!1,rt=ha(o,oi),Yt=ha(o,Sn),tn=rt(),B=Yt(),gt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&gr[0]==="pointerdown",ct=Au(o),Ge=o.ownerDocument||Ws,me=[0,0,0],mt=[0,0,0],Oe=0,He=function(){return Oe=wu()},P=function(ve,se){return(Z.event=ve)&&h&&yb(ve.target,h)||se&&gt&&ve.pointerType!=="touch"||O&&O(ve,se)},T=function(){Z._vx.reset(),Z._vy.reset(),be.pause(),d&&d(Z)},V=function(){var ve=Z.deltaX=mx(me),se=Z.deltaY=mx(mt),ne=Math.abs(ve)>=r,Me=Math.abs(se)>=r;I&&(ne||Me)&&I(Z,ve,se,me,mt),ne&&(E&&Z.deltaX>0&&E(Z),w&&Z.deltaX<0&&w(Z),L&&L(Z),U&&Z.deltaX<0!=Je<0&&U(Z),Je=Z.deltaX,me[0]=me[1]=me[2]=0),Me&&(M&&Z.deltaY>0&&M(Z),v&&Z.deltaY<0&&v(Z),R&&R(Z),W&&Z.deltaY<0!=on<0&&W(Z),on=Z.deltaY,mt[0]=mt[1]=mt[2]=0),(Fe||We)&&(Y&&Y(Z),We&&(m&&We===1&&m(Z),g&&g(Z),We=0),Fe=!1),pt&&!(pt=!1)&&ke&&ke(Z),ze&&(K(Z),ze=!1),Mt=0},ae=function(ve,se,ne){me[ne]+=ve,mt[ne]+=se,Z._vx.update(ve),Z._vy.update(se),u?Mt||(Mt=requestAnimationFrame(V)):V()},re=function(ve,se){xe&&!ut&&(Z.axis=ut=Math.abs(ve)>Math.abs(se)?"x":"y",pt=!0),ut!=="y"&&(me[2]+=ve,Z._vx.update(ve,!0)),ut!=="x"&&(mt[2]+=se,Z._vy.update(se,!0)),u?Mt||(Mt=requestAnimationFrame(V)):V()},he=function(ve){if(!P(ve,1)){ve=Yl(ve,c);var se=ve.clientX,ne=ve.clientY,Me=se-Z.x,ie=ne-Z.y,Re=Z.isDragging;Z.x=se,Z.y=ne,(Re||(Me||ie)&&(Math.abs(Z.startX-se)>=s||Math.abs(Z.startY-ne)>=s))&&(We||(We=Re?2:1),Re||(Z.isDragging=!0),re(Me,ie))}},Se=Z.onPress=function(oe){P(oe,1)||oe&&oe.button||(Z.axis=ut=null,be.pause(),Z.isPressed=!0,oe=Yl(oe),Je=on=0,Z.startX=Z.x=oe.clientX,Z.startY=Z.y=oe.clientY,Z._vx.reset(),Z._vy.reset(),ti(z?o:Ge,gr[1],he,Rt,!0),Z.deltaX=Z.deltaY=0,S&&S(Z))},X=Z.onRelease=function(oe){if(!P(oe,1)){ei(z?o:Ge,gr[1],he,!0);var ve=!isNaN(Z.y-Z.startY),se=Z.isDragging,ne=se&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),Me=Yl(oe);!ne&&ve&&(Z._vx.reset(),Z._vy.reset(),c&&we&&Dn.delayedCall(.08,function(){if(wu()-Oe>300&&!oe.defaultPrevented){if(oe.target.click)oe.target.click();else if(Ge.createEvent){var ie=Ge.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,gi,1,Me.screenX,Me.screenY,Me.clientX,Me.clientY,!1,!1,!1,!1,0,null),oe.target.dispatchEvent(ie)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,d&&se&&!z&&be.restart(!0),We&&V(),p&&se&&p(Z),y&&y(Z,ne)}},te=function(ve){return ve.touches&&ve.touches.length>1&&(Z.isGesturing=!0)&&k(ve,Z.isDragging)},fe=function(){return(Z.isGesturing=!1)||b(Z)},N=function(ve){if(!P(ve)){var se=rt(),ne=Yt();ae((se-tn)*ue,(ne-B)*ue,1),tn=se,B=ne,d&&be.restart(!0)}},ee=function(ve){if(!P(ve)){ve=Yl(ve,c),K&&(ze=!0);var se=(ve.deltaMode===1?l:ve.deltaMode===2?gi.innerHeight:1)*_;ae(ve.deltaX*se,ve.deltaY*se,0),d&&!z&&be.restart(!0)}},Q=function(ve){if(!P(ve)){var se=ve.clientX,ne=ve.clientY,Me=se-Z.x,ie=ne-Z.y;Z.x=se,Z.y=ne,Fe=!0,d&&be.restart(!0),(Me||ie)&&re(Me,ie)}},ge=function(ve){Z.event=ve,D(Z)},le=function(ve){Z.event=ve,H(Z)},_e=function(ve){return P(ve)||Yl(ve,c)&&q(Z)};be=Z._dc=Dn.delayedCall(f||.25,T).pause(),Z.deltaX=Z.deltaY=0,Z._vx=eg(0,50,!0),Z._vy=eg(0,50,!0),Z.scrollX=rt,Z.scrollY=Yt,Z.isDragging=Z.isGesturing=Z.isPressed=!1,e1(this),Z.enable=function(oe){return Z.isEnabled||(ti(ct?Ge:o,"scroll",Jm),a.indexOf("scroll")>=0&&ti(ct?Ge:o,"scroll",N,Rt,ye),a.indexOf("wheel")>=0&&ti(o,"wheel",ee,Rt,ye),(a.indexOf("touch")>=0&&QE||a.indexOf("pointer")>=0)&&(ti(o,gr[0],Se,Rt,ye),ti(Ge,gr[2],X),ti(Ge,gr[3],X),we&&ti(o,"click",He,!0,!0),q&&ti(o,"click",_e),k&&ti(Ge,"gesturestart",te),b&&ti(Ge,"gestureend",fe),D&&ti(o,Ua+"enter",ge),H&&ti(o,Ua+"leave",le),Y&&ti(o,Ua+"move",Q)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=Fe=We=!1,Z._vx.reset(),Z._vy.reset(),tn=rt(),B=Yt(),oe&&oe.type&&Se(oe),ce&&ce(Z)),Z},Z.disable=function(){Z.isEnabled&&(Zo.filter(function(oe){return oe!==Z&&Au(oe.target)}).length||ei(ct?Ge:o,"scroll",Jm),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),ei(z?o:Ge,gr[1],he,!0)),ei(ct?Ge:o,"scroll",N,ye),ei(o,"wheel",ee,ye),ei(o,gr[0],Se,ye),ei(Ge,gr[2],X),ei(Ge,gr[3],X),ei(o,"click",He,!0),ei(o,"click",_e),ei(Ge,"gesturestart",te),ei(Ge,"gestureend",fe),ei(o,Ua+"enter",ge),ei(o,Ua+"leave",le),ei(o,Ua+"move",Q),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Ue&&Ue(Z))},Z.kill=Z.revert=function(){Z.disable();var oe=Zo.indexOf(Z);oe>=0&&Zo.splice(oe,1),ls===Z&&(ls=0)},Zo.push(Z),z&&Au(o)&&(ls=Z),Z.enable(x)},xb(n,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),n}();sn.version="3.15.1";sn.create=function(n){return new sn(n)};sn.register=r1;sn.getAll=function(){return Zo.slice()};sn.getById=function(n){return Zo.filter(function(e){return e.vars.id===n})[0]};t1()&&Dn.registerPlugin(sn);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Le,Io,Ke,Et,Fi,St,l0,Bd,lc,Ru,au,qc,Xn,yh,tg,si,gx,_x,Uo,s1,lp,a1,ii,ng,o1,l1,Ls,ig,u0,ul,c0,aa,rg,up,jc=1,$n=Date.now,cp=$n(),lr=0,ou=0,vx=function(e,t,i){var r=Di(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},xx=function(e,t){return t&&(!Di(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Mb=function n(){return ou&&requestAnimationFrame(n)},Sx=function(){return yh=1},yx=function(){return yh=0},Lr=function(e){return e},lu=function(e){return Math.round(e*1e5)/1e5||0},u1=function(){return typeof window<"u"},c1=function(){return Le||u1()&&(Le=window.gsap)&&Le.registerPlugin&&Le},io=function(e){return!!~l0.indexOf(e)},f1=function(e){return(e==="Height"?c0:Ke["inner"+e])||Fi["client"+e]||St["client"+e]},d1=function(e){return sa(e,"getBoundingClientRect")||(io(e)?function(){return jf.width=Ke.innerWidth,jf.height=c0,jf}:function(){return rs(e)})},Eb=function(e,t,i){var r=i.d,s=i.d2,a=i.a;return(a=sa(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?f1(s):e["client"+s])||0}},Tb=function(e,t){return!t||~Gr.indexOf(e)?d1(e):function(){return jf}},Or=function(e,t){var i=t.s,r=t.d2,s=t.d,a=t.a;return Math.max(0,(i="scroll"+r)&&(a=sa(e,i))?a()-d1(e)()[s]:io(e)?(Fi[i]||St[i])-f1(r):e[i]-e["offset"+r])},Kc=function(e,t){for(var i=0;i<Uo.length;i+=3)(!t||~t.indexOf(Uo[i+1]))&&e(Uo[i],Uo[i+1],Uo[i+2])},Di=function(e){return typeof e=="string"},jn=function(e){return typeof e=="function"},uu=function(e){return typeof e=="number"},Fa=function(e){return typeof e=="object"},ql=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},xo=function(e,t,i){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);r&&r.totalTime&&(e.callbackAnimation=r)}},So=Math.abs,h1="left",p1="top",f0="right",d0="bottom",qa="width",ja="height",Cu="Right",bu="Left",Pu="Top",Lu="Bottom",dn="padding",tr="margin",Al="Width",h0="Height",vn="px",nr=function(e){return Ke.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},wb=function(e){var t=nr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Mx=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},rs=function(e,t){var i=t&&nr(e)[tg]!=="matrix(1, 0, 0, 1, 0, 0)"&&Le.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),r},zd=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},m1=function(e){var t=[],i=e.labels,r=e.duration(),s;for(s in i)t.push(i[s]/r);return t},Ab=function(e){return function(t){return Le.utils.snap(m1(e),t)}},p0=function(e){var t=Le.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return i?function(r,s,a){a===void 0&&(a=.001);var o;if(!s)return t(r);if(s>0){for(r-=a,o=0;o<i.length;o++)if(i[o]>=r)return i[o];return i[o-1]}else for(o=i.length,r+=a;o--;)if(i[o]<=r)return i[o];return i[0]}:function(r,s,a){a===void 0&&(a=.001);var o=t(r);return!s||Math.abs(o-r)<a||o-r<0==s<0?o:t(s<0?r-e:r+e)}},Rb=function(e){return function(t,i){return p0(m1(e))(t,i.direction)}},Zc=function(e,t,i,r){return i.split(",").forEach(function(s){return e(t,s,r)})},Rn=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:!r,capture:!!s})},An=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},Qc=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},Ex={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Jc={toggleActions:"play",anticipatePin:0},Hd={top:0,left:0,center:.5,bottom:1,right:1},Xf=function(e,t){if(Di(e)){var i=e.indexOf("="),r=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(r*=t/100),e=e.substr(0,i-1)),e=r+(e in Hd?Hd[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},ef=function(e,t,i,r,s,a,o,l){var u=s.startColor,c=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,_=Et.createElement("div"),x=io(i)||sa(i,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,p=x?St:i.tagName==="IFRAME"?i.contentDocument.body:i,g=e.indexOf("start")!==-1,S=g?u:c,y="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&x?"fixed;":"absolute;"),(m||l||!x)&&(y+=(r===Sn?f0:d0)+":"+(a+parseFloat(f))+"px;"),o&&(y+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),_._isStart=g,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=y,_.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(_,p.children[0]):p.appendChild(_),_._offset=_["offset"+r.op.d2],$f(_,0,r,g),_},$f=function(e,t,i,r){var s={display:"block"},a=i[r?"os2":"p2"],o=i[r?"p2":"os2"];e._isFlipped=r,s[i.a+"Percent"]=r?-100:0,s[i.a]=r?"1px":0,s["border"+a+Al]=1,s["border"+o+Al]=0,s[i.p]=t+"px",Le.set(e,s)},je=[],sg={},uc,Tx=function(){return $n()-lr>34&&(uc||(uc=requestAnimationFrame(fs)))},yo=function(){(!ii||!ii.isPressed||ii.startX>St.clientWidth)&&(Ze.cache++,ii?uc||(uc=requestAnimationFrame(fs)):fs(),lr||so("scrollStart"),lr=$n())},fp=function(){l1=Ke.innerWidth,o1=Ke.innerHeight},cu=function(e){Ze.cache++,(e===!0||!Xn&&!a1&&!Et.fullscreenElement&&!Et.webkitFullscreenElement&&(!ng||l1!==Ke.innerWidth||Math.abs(Ke.innerHeight-o1)>Ke.innerHeight*.25))&&Bd.restart(!0)},ro={},Cb=[],g1=function n(){return An(Qe,"scrollEnd",n)||Ha(!0)},so=function(e){return ro[e]&&ro[e].map(function(t){return t()})||Cb},Li=[],_1=function(e){for(var t=0;t<Li.length;t+=5)(!e||Li[t+4]&&Li[t+4].query===e)&&(Li[t].style.cssText=Li[t+1],Li[t].getBBox&&Li[t].setAttribute("transform",Li[t+2]||""),Li[t+3].uncache=1)},v1=function(){Ze.cache++,Ze.forEach(function(e){return jn(e)&&(e.rec=e())})},m0=function(e,t){var i;for(si=0;si<je.length;si++)i=je[si],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));aa=!0,t&&_1(t),t||so("revert")},x1=function(e,t){Ze.cache++,(t||!ai)&&Ze.forEach(function(i){return jn(i)&&i.cacheID++&&(i.rec=0)}),Di(e)&&(u0=e,Ke.history.scrollRestoration!==e&&(Ke.history.scrollRestoration=e))},ai,Ka=0,wx,bb=function(){if(wx!==Ka){var e=wx=Ka;requestAnimationFrame(function(){return e===Ka&&Ha(!0)})}},S1=function(){St.appendChild(ul),c0=!ii&&ul.offsetHeight||Ke.innerHeight,St.removeChild(ul)},Ax=function(e){return lc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ha=function(e,t){if(Fi=Et.documentElement,St=Et.body,l0=[Ke,Et,Fi,St],lr&&!e&&!aa){Rn(Qe,"scrollEnd",g1);return}S1(),ai=Qe.isRefreshing=!0,aa||v1();var i=so("refreshInit");s1&&Qe.sort(),t||m0(),Ze.forEach(function(r){jn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),je.slice(0).forEach(function(r){return r.refresh()}),aa=!1,je.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-a),r.refresh()}}),rg=1,Ax(!0),je.forEach(function(r){var s=Or(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>s,o=r._startClamp&&r.start>=s;(a||o)&&r.setPositions(o?s-1:r.start,a?Math.max(o?s:r.start+1,s):r.end,!0)}),Ax(!1),rg=0,i.forEach(function(r){return r&&r.render&&r.render(-1)}),Ze.forEach(function(r){jn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),x1(u0,1),Bd.pause(),Ka++,ai=2,fs(2),je.forEach(function(r){return jn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),ai=Qe.isRefreshing=!1,so("refresh")},ag=0,Yf=1,Nu,fs=function(e){if(e===2||!ai&&!aa){Qe.isUpdating=!0,Nu&&Nu.update(0);var t=je.length,i=$n(),r=i-cp>=50,s=t&&je[0].scroll();if(Yf=ag>s?-1:1,ai||(ag=s),r&&(lr&&!yh&&i-lr>200&&(lr=0,so("scrollEnd")),au=cp,cp=i),Yf<0){for(si=t;si-- >0;)je[si]&&je[si].update(0,r);Yf=1}else for(si=0;si<t;si++)je[si]&&je[si].update(0,r);Qe.isUpdating=!1}uc=0},og=[h1,p1,d0,f0,tr+Lu,tr+Cu,tr+Pu,tr+bu,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],qf=og.concat([qa,ja,"boxSizing","max"+Al,"max"+h0,"position",tr,dn,dn+Pu,dn+Cu,dn+Lu,dn+bu]),Pb=function(e,t,i){cl(i);var r=e._gsap;if(r.spacerIsNative)cl(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},dp=function(e,t,i,r){if(!e._gsap.swappedIn){for(var s=og.length,a=t.style,o=e.style,l;s--;)l=og[s],a[l]=i[l];a.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(a.display="inline-block"),o[d0]=o[f0]="auto",a.flexBasis=i.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[qa]=zd(e,oi)+vn,a[ja]=zd(e,Sn)+vn,a[dn]=o[tr]=o[p1]=o[h1]="0",cl(r),o[qa]=o["max"+Al]=i[qa],o[ja]=o["max"+h0]=i[ja],o[dn]=i[dn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Lb=/([A-Z])/g,cl=function(e){if(e){var t=e.t.style,i=e.length,r=0,s,a;for((e.t._gsap||Le.core.getCache(e.t)).uncache=1;r<i;r+=2)a=e[r+1],s=e[r],a?t[s]=a:t[s]&&t.removeProperty(s.replace(Lb,"-$1").toLowerCase())}},tf=function(e){for(var t=qf.length,i=e.style,r=[],s=0;s<t;s++)r.push(qf[s],i[qf[s]]);return r.t=e,r},Nb=function(e,t,i){for(var r=[],s=e.length,a=i?8:0,o;a<s;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},jf={left:0,top:0},Rx=function(e,t,i,r,s,a,o,l,u,c,d,f,h,_){jn(e)&&(e=e(l)),Di(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Xf("0"+e.substr(3),i):0));var x=h?h.time():0,m,p,g;if(h&&h.seek(0),isNaN(e)||(e=+e),uu(e))h&&(e=Le.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&$f(o,i,r,!0);else{jn(t)&&(t=t(l));var S=(e||"0").split(" "),y,E,w,v;g=di(t,l)||St,y=rs(g)||{},(!y||!y.left&&!y.top)&&nr(g).display==="none"&&(v=g.style.display,g.style.display="block",y=rs(g),v?g.style.display=v:g.style.removeProperty("display")),E=Xf(S[0],y[r.d]),w=Xf(S[1]||"0",i),e=y[r.p]-u[r.p]-c+E+s-w,o&&$f(o,w,r,i-w<20||o._isStart&&w>20),i-=i-w}if(_&&(l[_]=e||-.001,e<0&&(e=0)),a){var M=e+i,L=a._isStart;m="scroll"+r.d2,$f(a,M,r,L&&M>20||!L&&(d?Math.max(St[m],Fi[m]):a.parentNode[m])<=M+1),d&&(u=rs(o),d&&(a.style[r.op.p]=u[r.op.p]-r.op.m-a._offset+vn))}return h&&g&&(m=rs(g),h.seek(f),p=rs(g),h._caScrollDist=m[r.p]-p[r.p],e=e/h._caScrollDist*f),h&&h.seek(x),h?e:Math.round(e)},Db=/(webkit|moz|length|cssText|inset)/i,Cx=function(e,t,i,r){if(e.parentNode!==t){var s=e.style,a,o;if(t===St){e._stOrig=s.cssText,o=nr(e);for(a in o)!+a&&!Db.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=i,s.left=r}else s.cssText=e._stOrig;Le.core.getCache(e).uncache=1,t.appendChild(e)}},y1=function(e,t,i){var r=t,s=r;return function(a){var o=Math.round(e());return o!==r&&o!==s&&Math.abs(o-r)>3&&Math.abs(o-s)>3&&(a=o,i&&i()),s=r,r=Math.round(a),r}},nf=function(e,t,i){var r={};r[t.p]="+="+i,Le.set(e,r)},bx=function(e,t){var i=ha(e,t),r="_scroll"+t.p2,s=function a(o,l,u,c,d){var f=a.tween,h=l.onComplete,_={};u=u||i();var x=y1(i,u,function(){f.kill(),a.tween=0});return d=c&&d||0,c=c||o-u,f&&f.kill(),l[r]=o,l.inherit=!1,l.modifiers=_,_[r]=function(){return x(u+c*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){Ze.cache++,a.tween&&fs()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Le.to(e,l),f};return e[r]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Rn(e,"wheel",i.wheelHandler),Qe.isTouch&&Rn(e,"touchmove",i.wheelHandler),s},Qe=function(){function n(t,i){Io||n.register(Le)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ig(this),this.init(t,i)}var e=n.prototype;return e.init=function(i,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ou){this.update=this.refresh=this.kill=Lr;return}i=Mx(Di(i)||uu(i)||i.nodeType?{trigger:i}:i,Jc);var s=i,a=s.onUpdate,o=s.toggleClass,l=s.id,u=s.onToggle,c=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,_=s.pinSpacing,x=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,g=s.onSnapComplete,S=s.once,y=s.snap,E=s.pinReparent,w=s.pinSpacer,v=s.containerAnimation,M=s.fastScrollEnd,L=s.preventOverlaps,R=i.horizontal||i.containerAnimation&&i.horizontal!==!1?oi:Sn,I=!d&&d!==0,U=di(i.scroller||Ke),W=Le.core.getCache(U),D=io(U),H=("pinType"in i?i.pinType:sa(U,"pinType")||D&&"fixed")==="fixed",Y=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],O=I&&i.toggleActions.split(" "),z="markers"in i?i.markers:Jc.markers,k=D?0:parseFloat(nr(U)["border"+R.p2+Al])||0,b=this,K=i.onRefreshInit&&function(){return i.onRefreshInit(b)},ce=Eb(U,D,R),Ue=Tb(U,D),q=0,ue=0,ye=0,we=ha(U,R),xe,ke,Mt,be,We,Fe,ze,pt,ut,Z,Je,on,Rt,rt,Yt,tn,B,gt,ct,Ge,me,mt,Oe,He,P,T,V,ae,re,he,Se,X,te,fe,N,ee,Q,ge,le;if(b._startClamp=b._endClamp=!1,b._dir=R,m*=45,b.scroller=U,b.scroll=v?v.time.bind(v):we,be=we(),aa&&we.rec==null&&(we.rec=be),b.vars=i,r=r||i.animation,"refreshPriority"in i&&(s1=1,i.refreshPriority===-9999&&(Nu=b)),W.tweenScroll=W.tweenScroll||{top:bx(U,Sn),left:bx(U,oi)},b.tweenTo=xe=W.tweenScroll[R.p],b.scrubDuration=function(ne){te=uu(ne)&&ne,te?X?X.duration(ne):X=Le.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return p&&p(b)}}):(X&&X.progress(1).kill(),X=0)},r&&(r.vars.lazy=!1,r._initted&&!b.isReverted||r.vars.immediateRender!==!1&&i.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),b.animation=r.pause(),r.scrollTrigger=b,b.scrubDuration(d),he=0,l||(l=r.vars.id)),y&&((!Fa(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in St.style&&Le.set(D?[St,Fi]:U,{scrollBehavior:"auto"}),Ze.forEach(function(ne){return jn(ne)&&ne.target===(D?Et.scrollingElement||Fi:U)&&(ne.smooth=!1)}),Mt=jn(y.snapTo)?y.snapTo:y.snapTo==="labels"?Ab(r):y.snapTo==="labelsDirectional"?Rb(r):y.directional!==!1?function(ne,Me){return p0(y.snapTo)(ne,$n()-ue<500?0:Me.direction)}:Le.utils.snap(y.snapTo),fe=y.duration||{min:.1,max:2},fe=Fa(fe)?Ru(fe.min,fe.max):Ru(fe,fe),N=Le.delayedCall(y.delay||te/2||.1,function(){var ne=we(),Me=$n()-ue<500,ie=xe.tween;if((Me||Math.abs(b.getVelocity())<10)&&!ie&&!yh&&q!==ne){var Re=(ne-Fe)/rt,et=r&&!I?r.totalProgress():Re,$e=Me?0:(et-Se)/($n()-au)*1e3||0,Ft=Le.utils.clamp(-Re,1-Re,So($e/2)*$e/.185),ln=Re+(y.inertia===!1?0:Ft),Ot,Ct,xt=y,mn=xt.onStart,bt=xt.onInterrupt,kn=xt.onComplete;if(Ot=Mt(ln,b),uu(Ot)||(Ot=ln),Ct=Math.max(0,Math.round(Fe+Ot*rt)),ne<=ze&&ne>=Fe&&Ct!==ne){if(ie&&!ie._initted&&ie.data<=So(Ct-ne))return;y.inertia===!1&&(Ft=Ot-Re),xe(Ct,{duration:fe(So(Math.max(So(ln-et),So(Ot-et))*.185/$e/.05||0)),ease:y.ease||"power3",data:So(Ct-ne),onInterrupt:function(){return N.restart(!0)&&bt&&xo(b,bt)},onComplete:function(){b.update(),q=we(),r&&!I&&(X?X.resetTo("totalProgress",Ot,r._tTime/r._tDur):r.progress(Ot)),he=Se=r&&!I?r.totalProgress():b.progress,g&&g(b),kn&&xo(b,kn)}},ne,Ft*rt,Ct-ne-Ft*rt),mn&&xo(b,mn,xe.tween)}}else b.isActive&&q!==ne&&N.restart(!0)}).pause()),l&&(sg[l]=b),f=b.trigger=di(f||h!==!0&&h),le=f&&f._gsap&&f._gsap.stRevert,le&&(le=le(b)),h=h===!0?f:di(h),Di(o)&&(o={targets:f,className:o}),h&&(_===!1||_===tr||(_=!_&&h.parentNode&&h.parentNode.style&&nr(h.parentNode).display==="flex"?!1:dn),b.pin=h,ke=Le.core.getCache(h),ke.spacer?Yt=ke.pinState:(w&&(w=di(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),ke.spacerIsNative=!!w,w&&(ke.spacerState=tf(w))),ke.spacer=gt=w||Et.createElement("div"),gt.classList.add("pin-spacer"),l&&gt.classList.add("pin-spacer-"+l),ke.pinState=Yt=tf(h)),i.force3D!==!1&&Le.set(h,{force3D:!0}),b.spacer=gt=ke.spacer,re=nr(h),He=re[_+R.os2],Ge=Le.getProperty(h),me=Le.quickSetter(h,R.a,vn),dp(h,gt,re),B=tf(h)),z){on=Fa(z)?Mx(z,Ex):Ex,Z=ef("scroller-start",l,U,R,on,0),Je=ef("scroller-end",l,U,R,on,0,Z),ct=Z["offset"+R.op.d2];var _e=di(sa(U,"content")||U);pt=this.markerStart=ef("start",l,_e,R,on,ct,0,v),ut=this.markerEnd=ef("end",l,_e,R,on,ct,0,v),v&&(ge=Le.quickSetter([pt,ut],R.a,vn)),!H&&!(Gr.length&&sa(U,"fixedMarkers")===!0)&&(wb(D?St:U),Le.set([Z,Je],{force3D:!0}),T=Le.quickSetter(Z,R.a,vn),ae=Le.quickSetter(Je,R.a,vn))}if(v){var oe=v.vars.onUpdate,ve=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){b.update(0,0,1),oe&&oe.apply(v,ve||[])})}if(b.previous=function(){return je[je.indexOf(b)-1]},b.next=function(){return je[je.indexOf(b)+1]},b.revert=function(ne,Me){if(!Me)return b.kill(!0);var ie=ne!==!1||!b.enabled,Re=Xn;ie!==b.isReverted&&(ie&&(ee=Math.max(we(),b.scroll.rec||0),ye=b.progress,Q=r&&r.progress()),pt&&[pt,ut,Z,Je].forEach(function(et){return et.style.display=ie?"none":"block"}),ie&&(Xn=b,b.update(ie)),h&&(!E||!b.isActive)&&(ie?Pb(h,gt,Yt):dp(h,gt,nr(h),P)),ie||b.update(ie),Xn=Re,b.isReverted=ie)},b.refresh=function(ne,Me,ie,Re){if(!((Xn||!b.enabled)&&!Me)){if(h&&ne&&lr){Rn(n,"scrollEnd",g1);return}!ai&&K&&K(b),Xn=b,xe.tween&&!ie&&(xe.tween.kill(),xe.tween=0),X&&X.pause(),x&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(G){return G.vars.immediateRender&&G.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),b.isReverted||b.revert(!0,!0),b._subPinOffset=!1;var et=ce(),$e=Ue(),Ft=v?v.duration():Or(U,R),ln=rt<=.01||!rt,Ot=0,Ct=Re||0,xt=Fa(ie)?ie.end:i.end,mn=i.endTrigger||f,bt=Fa(ie)?ie.start:i.start||(i.start===0||!f?0:h?"0 0":"0 100%"),kn=b.pinnedContainer=i.pinnedContainer&&di(i.pinnedContainer,b),Ri=f&&Math.max(0,je.indexOf(b))||0,qt=Ri,un,gn,Ci,go,_n,jt,ji,Ol,Ac,Ms,A,F,j;for(z&&Fa(ie)&&(F=Le.getProperty(Z,R.p),j=Le.getProperty(Je,R.p));qt-- >0;)jt=je[qt],jt.end||jt.refresh(0,1)||(Xn=b),ji=jt.pin,ji&&(ji===f||ji===h||ji===kn)&&!jt.isReverted&&(Ms||(Ms=[]),Ms.unshift(jt),jt.revert(!0,!0)),jt!==je[qt]&&(Ri--,qt--);for(jn(bt)&&(bt=bt(b)),bt=vx(bt,"start",b),Fe=Rx(bt,f,et,R,we(),pt,Z,b,$e,k,H,Ft,v,b._startClamp&&"_startClamp")||(h?-.001:0),jn(xt)&&(xt=xt(b)),Di(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(Di(bt)?bt.split(" ")[0]:"")+xt:(Ot=Xf(xt.substr(2),et),xt=Di(bt)?bt:(v?Le.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Fe):Fe)+Ot,mn=f)),xt=vx(xt,"end",b),ze=Math.max(Fe,Rx(xt||(mn?"100% 0":Ft),mn,et,R,we()+Ot,ut,Je,b,$e,k,H,Ft,v,b._endClamp&&"_endClamp"))||-.001,Ot=0,qt=Ri;qt--;)jt=je[qt]||{},ji=jt.pin,ji&&jt.start-jt._pinPush<=Fe&&!v&&jt.end>0&&(un=jt.end-(b._startClamp?Math.max(0,jt.start):jt.start),(ji===f&&jt.start-jt._pinPush<Fe||ji===kn)&&isNaN(bt)&&(Ot+=un*(1-jt.progress)),ji===h&&(Ct+=un));if(Fe+=Ot,ze+=Ot,b._startClamp&&(b._startClamp+=Ot),b._endClamp&&!ai&&(b._endClamp=ze||-.001,ze=Math.min(ze,Or(U,R))),rt=ze-Fe||(Fe-=.01)&&.001,ln&&(ye=Le.utils.clamp(0,1,Le.utils.normalize(Fe,ze,ee))),b._pinPush=Ct,pt&&Ot&&(un={},un[R.a]="+="+Ot,kn&&(un[R.p]="-="+we()),Le.set([pt,ut],un)),h&&!(rg&&b.end>=Or(U,R)))un=nr(h),go=R===Sn,Ci=we(),mt=parseFloat(Ge(R.a))+Ct,!Ft&&ze>1&&(A=(D?Et.scrollingElement||Fi:U).style,A={style:A,value:A["overflow"+R.a.toUpperCase()]},D&&nr(St)["overflow"+R.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+R.a.toUpperCase()]="scroll")),dp(h,gt,un),B=tf(h),gn=rs(h,!0),Ol=H&&ha(U,go?oi:Sn)(),_?(P=[_+R.os2,rt+Ct+vn],P.t=gt,qt=_===dn?zd(h,R)+rt+Ct:0,qt&&(P.push(R.d,qt+vn),gt.style.flexBasis!=="auto"&&(gt.style.flexBasis=qt+vn)),cl(P),kn&&je.forEach(function(G){G.pin===kn&&G.vars.pinSpacing!==!1&&(G._subPinOffset=!0)}),H&&we(ee)):(qt=zd(h,R),qt&&gt.style.flexBasis!=="auto"&&(gt.style.flexBasis=qt+vn)),H&&(_n={top:gn.top+(go?Ci-Fe:Ol)+vn,left:gn.left+(go?Ol:Ci-Fe)+vn,boxSizing:"border-box",position:"fixed"},_n[qa]=_n["max"+Al]=Math.ceil(gn.width)+vn,_n[ja]=_n["max"+h0]=Math.ceil(gn.height)+vn,_n[tr]=_n[tr+Pu]=_n[tr+Cu]=_n[tr+Lu]=_n[tr+bu]="0",_n[dn]=un[dn],_n[dn+Pu]=un[dn+Pu],_n[dn+Cu]=un[dn+Cu],_n[dn+Lu]=un[dn+Lu],_n[dn+bu]=un[dn+bu],tn=Nb(Yt,_n,E),ai&&we(0)),r?(Ac=r._initted,lp(1),r.render(r.duration(),!0,!0),Oe=Ge(R.a)-mt+rt+Ct,V=Math.abs(rt-Oe)>1,H&&V&&tn.splice(tn.length-2,2),r.render(0,!0,!0),Ac||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),lp(0)):Oe=rt,A&&(A.value?A.style["overflow"+R.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+R.a));else if(f&&we()&&!v)for(gn=f.parentNode;gn&&gn!==St;)gn._pinOffset&&(Fe-=gn._pinOffset,ze-=gn._pinOffset),gn=gn.parentNode;Ms&&Ms.forEach(function(G){return G.revert(!1,!0)}),b.start=Fe,b.end=ze,be=We=ai?ee:we(),!v&&!ai&&!aa&&(be<ee&&we(ee),b.scroll.rec=0),b.revert(!1,!0),ue=$n(),N&&(q=-1,N.restart(!0)),Xn=0,r&&I&&(r._initted||Q)&&r.progress()!==Q&&r.progress(Q||0,!0).render(r.time(),!0,!0),(ln||ye!==b.progress||v||x||r&&!r._initted)&&(r&&!I&&(r._initted||ye||r.vars.immediateRender!==!1)&&r.totalProgress(v&&Fe<-.001&&!ye?Le.utils.normalize(Fe,ze,0):ye,!0),b.progress=ln||(be-Fe)/rt===ye?0:ye),h&&_&&(gt._pinOffset=Math.round(b.progress*Oe)),X&&X.invalidate(),isNaN(F)||(F-=Le.getProperty(Z,R.p),j-=Le.getProperty(Je,R.p),nf(Z,R,F),nf(pt,R,F-(Re||0)),nf(Je,R,j),nf(ut,R,j-(Re||0))),ln&&!ai&&b.update(),c&&!ai&&!Rt&&(Rt=!0,c(b),Rt=!1)}},b.getVelocity=function(){return(we()-We)/($n()-au)*1e3||0},b.endAnimation=function(){ql(b.callbackAnimation),r&&(X?X.progress(1):r.paused()?I||ql(r,b.direction<0,1):ql(r,r.reversed()))},b.labelToScroll=function(ne){return r&&r.labels&&(Fe||b.refresh()||Fe)+r.labels[ne]/r.duration()*rt||0},b.getTrailing=function(ne){var Me=je.indexOf(b),ie=b.direction>0?je.slice(0,Me).reverse():je.slice(Me+1);return(Di(ne)?ie.filter(function(Re){return Re.vars.preventOverlaps===ne}):ie).filter(function(Re){return b.direction>0?Re.end<=Fe:Re.start>=ze})},b.update=function(ne,Me,ie){if(!(v&&!ie&&!ne)){var Re=ai===!0?ee:b.scroll(),et=ne?0:(Re-Fe)/rt,$e=et<0?0:et>1?1:et||0,Ft=b.progress,ln,Ot,Ct,xt,mn,bt,kn,Ri;if(Me&&(We=be,be=v?we():Re,y&&(Se=he,he=r&&!I?r.totalProgress():$e)),m&&h&&!Xn&&!jc&&lr&&(!$e&&Fe<Re+(Re-We)/($n()-au)*m?$e=1e-4:$e===1&&ze>Re+(Re-We)/($n()-au)*m&&($e=.9999)),$e!==Ft&&b.enabled){if(ln=b.isActive=!!$e&&$e<1,Ot=!!Ft&&Ft<1,bt=ln!==Ot,mn=bt||!!$e!=!!Ft,b.direction=$e>Ft?1:-1,b.progress=$e,mn&&!Xn&&(Ct=$e&&!Ft?0:$e===1?1:Ft===1?2:3,I&&(xt=!bt&&O[Ct+1]!=="none"&&O[Ct+1]||O[Ct],Ri=r&&(xt==="complete"||xt==="reset"||xt in r))),L&&(bt||Ri)&&(Ri||d||!r)&&(jn(L)?L(b):b.getTrailing(L).forEach(function(Ci){return Ci.endAnimation()})),I||(X&&!Xn&&!jc?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",$e,r._tTime/r._tDur):(X.vars.totalProgress=$e,X.invalidate().restart())):r&&r.totalProgress($e,!!(Xn&&(ue||ne)))),h){if(ne&&_&&(gt.style[_+R.os2]=He),!H)me(lu(mt+Oe*$e));else if(mn){if(kn=!ne&&$e>Ft&&ze+1>Re&&Re+1>=Or(U,R),E)if(!ne&&(ln||kn)){var qt=rs(h,!0),un=Re-Fe;Cx(h,St,qt.top+(R===Sn?un:0)+vn,qt.left+(R===Sn?0:un)+vn)}else Cx(h,gt);cl(ln||kn?tn:B),V&&$e<1&&ln||me(mt+($e===1&&!kn?Oe:0))}}y&&!xe.tween&&!Xn&&!jc&&N.restart(!0),o&&(bt||S&&$e&&($e<1||!up))&&lc(o.targets).forEach(function(Ci){return Ci.classList[ln||S?"add":"remove"](o.className)}),a&&!I&&!ne&&a(b),mn&&!Xn?(I&&(Ri&&(xt==="complete"?r.pause().totalProgress(1):xt==="reset"?r.restart(!0).pause():xt==="restart"?r.restart(!0):r[xt]()),a&&a(b)),(bt||!up)&&(u&&bt&&xo(b,u),Y[Ct]&&xo(b,Y[Ct]),S&&($e===1?b.kill(!1,1):Y[Ct]=0),bt||(Ct=$e===1?1:3,Y[Ct]&&xo(b,Y[Ct]))),M&&!ln&&Math.abs(b.getVelocity())>(uu(M)?M:2500)&&(ql(b.callbackAnimation),X?X.progress(1):ql(r,xt==="reverse"?1:!$e,1))):I&&a&&!Xn&&a(b)}if(ae){var gn=v?Re/v.duration()*(v._caScrollDist||0):Re;T(gn+(Z._isFlipped?1:0)),ae(gn)}ge&&ge(-Re/v.duration()*(v._caScrollDist||0))}},b.enable=function(ne,Me){b.enabled||(b.enabled=!0,Rn(U,"resize",cu),D||Rn(U,"scroll",yo),K&&Rn(n,"refreshInit",K),ne!==!1&&(b.progress=ye=0,be=We=q=we()),Me!==!1&&b.refresh())},b.getTween=function(ne){return ne&&xe?xe.tween:X},b.setPositions=function(ne,Me,ie,Re){if(v){var et=v.scrollTrigger,$e=v.duration(),Ft=et.end-et.start;ne=et.start+Ft*ne/$e,Me=et.start+Ft*Me/$e}b.refresh(!1,!1,{start:xx(ne,ie&&!!b._startClamp),end:xx(Me,ie&&!!b._endClamp)},Re),b.update()},b.adjustPinSpacing=function(ne){if(P&&ne){var Me=P.indexOf(R.d)+1;P[Me]=parseFloat(P[Me])+ne+vn,P[1]=parseFloat(P[1])+ne+vn,cl(P)}},b.disable=function(ne,Me){if(ne!==!1&&b.revert(!0,!0),b.enabled&&(b.enabled=b.isActive=!1,Me||X&&X.pause(),ee=0,ke&&(ke.uncache=1),K&&An(n,"refreshInit",K),N&&(N.pause(),xe.tween&&xe.tween.kill()&&(xe.tween=0)),!D)){for(var ie=je.length;ie--;)if(je[ie].scroller===U&&je[ie]!==b)return;An(U,"resize",cu),D||An(U,"scroll",yo)}},b.kill=function(ne,Me){b.disable(ne,Me),X&&!Me&&X.kill(),l&&delete sg[l];var ie=je.indexOf(b);ie>=0&&je.splice(ie,1),ie===si&&Yf>0&&si--,ie=0,je.forEach(function(Re){return Re.scroller===b.scroller&&(ie=1)}),ie||ai||aa||(b.scroll.rec=0),r&&(r.scrollTrigger=null,ne&&r.revert({kill:!1}),Me||r.kill()),pt&&[pt,ut,Z,Je].forEach(function(Re){return Re.parentNode&&Re.parentNode.removeChild(Re)}),Nu===b&&(Nu=0),h&&(ke&&(ke.uncache=1),ie=0,je.forEach(function(Re){return Re.pin===h&&ie++}),ie||(ke.spacer=0)),i.onKill&&i.onKill(b)},je.push(b),b.enable(!1,!1),le&&le(b),r&&r.add&&!rt){var se=b.update;b.update=function(){b.update=se,Ze.cache++,Fe||ze||b.refresh()},Le.delayedCall(.01,b.update),rt=.01,Fe=ze=0}else b.refresh();h&&bb()},n.register=function(i){return Io||(Le=i||c1(),u1()&&window.document&&n.enable(),Io=ou),Io},n.defaults=function(i){if(i)for(var r in i)Jc[r]=i[r];return Jc},n.disable=function(i,r){ou=0,je.forEach(function(a){return a[r?"kill":"disable"](i)}),An(Ke,"wheel",yo),An(Et,"scroll",yo),clearInterval(qc),An(Et,"touchcancel",Lr),An(St,"touchstart",Lr),Zc(An,Et,"pointerdown,touchstart,mousedown",Sx),Zc(An,Et,"pointerup,touchend,mouseup",yx),Bd.kill(),Kc(An);for(var s=0;s<Ze.length;s+=3)Qc(An,Ze[s],Ze[s+1]),Qc(An,Ze[s],Ze[s+2])},n.enable=function(){if(Ke=window,Et=document,Fi=Et.documentElement,St=Et.body,Le){if(lc=Le.utils.toArray,Ru=Le.utils.clamp,ig=Le.core.context||Lr,lp=Le.core.suppressOverwrites||Lr,u0=Ke.history.scrollRestoration||"auto",ag=Ke.pageYOffset||0,Le.core.globals("ScrollTrigger",n),St){ou=1,ul=document.createElement("div"),ul.style.height="100vh",ul.style.position="absolute",S1(),Mb(),sn.register(Le),n.isTouch=sn.isTouch,Ls=sn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),ng=sn.isTouch===1,Rn(Ke,"wheel",yo),l0=[Ke,Et,Fi,St],Le.matchMedia?(n.matchMedia=function(c){var d=Le.matchMedia(),f;for(f in c)d.add(f,c[f]);return d},Le.addEventListener("matchMediaInit",function(){v1(),m0()}),Le.addEventListener("matchMediaRevert",function(){return _1()}),Le.addEventListener("matchMedia",function(){Ha(0,1),so("matchMedia")}),Le.matchMedia().add("(orientation: portrait)",function(){return fp(),fp})):console.warn("Requires GSAP 3.11.0 or later"),fp(),Rn(Et,"scroll",yo);var i=St.hasAttribute("style"),r=St.style,s=r.borderTopStyle,a=Le.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=rs(St),Sn.m=Math.round(o.top+Sn.sc())||0,oi.m=Math.round(o.left+oi.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),i||(St.setAttribute("style",""),St.removeAttribute("style")),qc=setInterval(Tx,250),Le.delayedCall(.5,function(){return jc=0}),Rn(Et,"touchcancel",Lr),Rn(St,"touchstart",Lr),Zc(Rn,Et,"pointerdown,touchstart,mousedown",Sx),Zc(Rn,Et,"pointerup,touchend,mouseup",yx),tg=Le.utils.checkPrefix("transform"),qf.push(tg),Io=$n(),Bd=Le.delayedCall(.2,Ha).pause(),Uo=[Et,"visibilitychange",function(){var c=Ke.innerWidth,d=Ke.innerHeight;Et.hidden?(gx=c,_x=d):(gx!==c||_x!==d)&&cu()},Et,"DOMContentLoaded",Ha,Ke,"load",Ha,Ke,"resize",cu],Kc(Rn),je.forEach(function(c){return c.enable(0,1)}),l=0;l<Ze.length;l+=3)Qc(An,Ze[l],Ze[l+1]),Qc(An,Ze[l],Ze[l+2])}else if(Et){var u=function c(){n.enable(),Et.removeEventListener("DOMContentLoaded",c)};Et.addEventListener("DOMContentLoaded",u)}}},n.config=function(i){"limitCallbacks"in i&&(up=!!i.limitCallbacks);var r=i.syncInterval;r&&clearInterval(qc)||(qc=r)&&setInterval(Tx,r),"ignoreMobileResize"in i&&(ng=n.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(Kc(An)||Kc(Rn,i.autoRefreshEvents||"none"),a1=(i.autoRefreshEvents+"").indexOf("resize")===-1)},n.scrollerProxy=function(i,r){var s=di(i),a=Ze.indexOf(s),o=io(s);~a&&Ze.splice(a,o?6:2),r&&(o?Gr.unshift(Ke,r,St,r,Fi,r):Gr.unshift(s,r))},n.clearMatchMedia=function(i){je.forEach(function(r){return r._ctx&&r._ctx.query===i&&r._ctx.kill(!0,!0)})},n.isInViewport=function(i,r,s){var a=(Di(i)?di(i):i).getBoundingClientRect(),o=a[s?qa:ja]*r||0;return s?a.right-o>0&&a.left+o<Ke.innerWidth:a.bottom-o>0&&a.top+o<Ke.innerHeight},n.positionInViewport=function(i,r,s){Di(i)&&(i=di(i));var a=i.getBoundingClientRect(),o=a[s?qa:ja],l=r==null?o/2:r in Hd?Hd[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return s?(a.left+l)/Ke.innerWidth:(a.top+l)/Ke.innerHeight},n.killAll=function(i){if(je.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var r=ro.killAll||[];ro={},r.forEach(function(s){return s()})}},n}();Qe.version="3.15.1";Qe.saveStyles=function(n){return n?lc(n).forEach(function(e){if(e&&e.style){var t=Li.indexOf(e);t>=0&&Li.splice(t,5),Li.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Le.core.getCache(e),ig())}}):Li};Qe.revert=function(n,e){return m0(!n,e)};Qe.create=function(n,e){return new Qe(n,e)};Qe.refresh=function(n){return n?cu(!0):(Io||Qe.register())&&Ha(!0)};Qe.update=function(n){return++Ze.cache&&fs(n===!0?2:0)};Qe.clearScrollMemory=x1;Qe.maxScroll=function(n,e){return Or(n,e?oi:Sn)};Qe.getScrollFunc=function(n,e){return ha(di(n),e?oi:Sn)};Qe.getById=function(n){return sg[n]};Qe.getAll=function(){return je.filter(function(n){return n.vars.id!=="ScrollSmoother"})};Qe.isScrolling=function(){return!!lr};Qe.snapDirectional=p0;Qe.addEventListener=function(n,e){var t=ro[n]||(ro[n]=[]);~t.indexOf(e)||t.push(e)};Qe.removeEventListener=function(n,e){var t=ro[n],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};Qe.batch=function(n,e){var t=[],i={},r=e.interval||.016,s=e.batchMax||1e9,a=function(u,c){var d=[],f=[],h=Le.delayedCall(r,function(){c(d,f),d=[],f=[]}).pause();return function(_){d.length||h.restart(!0),d.push(_.trigger),f.push(_),s<=d.length&&h.progress(1)}},o;for(o in e)i[o]=o.substr(0,2)==="on"&&jn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return jn(s)&&(s=s(),Rn(Qe,"refresh",function(){return s=e.batchMax()})),lc(n).forEach(function(l){var u={};for(o in i)u[o]=i[o];u.trigger=l,t.push(Qe.create(u))}),t};var Px=function(e,t,i,r){return t>r?e(r):t<0&&e(0),i>r?(r-t)/(i-t):i<0?t/(t-i):1},hp=function n(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(sn.isTouch?" pinch-zoom":""):"none",e===Fi&&n(St,t)},rf={auto:1,scroll:1},Ib=function(e){var t=e.event,i=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Le.core.getCache(s),o=$n(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==St&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(rf[(l=nr(s)).overflowY]||rf[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==i&&!io(s)&&(rf[(l=nr(s)).overflowY]||rf[l.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},M1=function(e,t,i,r){return sn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&Ib,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return i&&Rn(Et,sn.eventTypes[0],Nx,!1,!0)},onDisable:function(){return An(Et,sn.eventTypes[0],Nx,!0)}})},Ub=/(input|label|select|textarea)/i,Lx,Nx=function(e){var t=Ub.test(e.target.tagName);(t||Lx)&&(e._gsapAllow=!0,Lx=t)},Fb=function(e){Fa(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,u=di(e.target)||Fi,c=Le.core.globals().ScrollSmoother,d=c&&c.get(),f=Ls&&(e.content&&di(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=ha(u,Sn),_=ha(u,oi),x=1,m=(sn.isTouch&&Ke.visualViewport?Ke.visualViewport.scale*Ke.visualViewport.width:Ke.outerWidth)/Ke.innerWidth,p=0,g=jn(r)?function(){return r(o)}:function(){return r||2.8},S,y,E=M1(u,e.type,!0,s),w=function(){return y=!1},v=Lr,M=Lr,L=function(){l=Or(u,Sn),M=Ru(Ls?1:0,l),i&&(v=Ru(0,Or(u,oi))),S=Ka},R=function(){f._gsap.y=lu(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},I=function(){if(y){requestAnimationFrame(w);var z=lu(o.deltaY/2),k=M(h.v-z);if(f&&k!==h.v+h.offset){h.offset=k-h.v;var b=lu((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+b+", 0, 1)",f._gsap.y=b+"px",h.cacheID=Ze.cache,fs()}return!0}h.offset&&R(),y=!0},U,W,D,H,Y=function(){L(),U.isActive()&&U.vars.scrollY>l&&(h()>l?U.progress(1)&&h(l):U.resetTo("scrollY",l))};return f&&Le.set(f,{y:"+=0"}),e.ignoreCheck=function(O){return Ls&&O.type==="touchmove"&&I()||x>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){y=!1;var O=x;x=lu((Ke.visualViewport&&Ke.visualViewport.scale||1)/m),U.pause(),O!==x&&hp(u,x>1.01?!0:i?!1:"x"),W=_(),D=h(),L(),S=Ka},e.onRelease=e.onGestureStart=function(O,z){if(h.offset&&R(),!z)H.restart(!0);else{Ze.cache++;var k=g(),b,K;i&&(b=_(),K=b+k*.05*-O.velocityX/.227,k*=Px(_,b,K,Or(u,oi)),U.vars.scrollX=v(K)),b=h(),K=b+k*.05*-O.velocityY/.227,k*=Px(h,b,K,Or(u,Sn)),U.vars.scrollY=M(K),U.invalidate().duration(k).play(.01),(Ls&&U.vars.scrollY>=l||b>=l-1)&&Le.to({},{onUpdate:Y,duration:k})}a&&a(O)},e.onWheel=function(){U._ts&&U.pause(),$n()-p>1e3&&(S=0,p=$n())},e.onChange=function(O,z,k,b,K){if(Ka!==S&&L(),z&&i&&_(v(b[2]===z?W+(O.startX-O.x):_()+z-b[1])),k){h.offset&&R();var ce=K[2]===k,Ue=ce?D+O.startY-O.y:h()+k-K[1],q=M(Ue);ce&&Ue!==q&&(D+=q-Ue),h(q)}(k||z)&&fs()},e.onEnable=function(){hp(u,i?!1:"x"),Qe.addEventListener("refresh",Y),Rn(Ke,"resize",Y),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=_.smooth=!1),E.enable()},e.onDisable=function(){hp(u,!0),An(Ke,"resize",Y),Qe.removeEventListener("refresh",Y),E.kill()},e.lockAxis=e.lockAxis!==!1,o=new sn(e),o.iOS=Ls,Ls&&!h()&&h(1),Ls&&Le.ticker.add(Lr),H=o._dc,U=Le.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:y1(h,h(),function(){return U.pause()})},onUpdate:fs,onComplete:H.vars.onComplete}),o};Qe.sort=function(n){if(jn(n))return je.sort(n);var e=Ke.pageYOffset||0;return Qe.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Ke.innerHeight}),je.sort(n||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};Qe.observe=function(n){return new sn(n)};Qe.normalizeScroll=function(n){if(typeof n>"u")return ii;if(n===!0&&ii)return ii.enable();if(n===!1){ii&&ii.kill(),ii=n;return}var e=n instanceof sn?n:Fb(n);return ii&&ii.target===e.target&&ii.kill(),io(e.target)&&(ii=e),e};Qe.core={_getVelocityProp:eg,_inputObserver:M1,_scrollers:Ze,_proxies:Gr,bridge:{ss:function(){lr||so("scrollStart"),lr=$n()},ref:function(){return Xn}}};c1()&&Le.registerPlugin(Qe);da.registerPlugin(Qe);const Gd=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Mh(n,e,t=[]){de.useLayoutEffect(()=>{if(!n.current||Gd())return;const i=da.context(()=>e(n.current),n);return()=>i.revert()},t)}function E1({className:n="",light:e=!1}){return C.jsxs("span",{className:`logo ${e?"logo--light":""} ${n}`,children:[C.jsxs("svg",{viewBox:"0 0 32 40",width:"22",height:"28",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:[C.jsx("path",{d:"M3 39V16a13 13 0 0 1 26 0v23"}),C.jsx("path",{d:"M16 36V18M16 26c-5-1-8-5-8-10 5 1 8 4 8 10zM16 23c4-1 7-4 7-9-4 1-7 4-7 9z"})]}),C.jsx("span",{className:"logo__word",children:"Kaanan"})]})}const Zt={nav:[{label:"Home",to:"/"},{label:"Our Story",to:"/about"},{label:"Residences",to:"/projects"},{label:"Visit",to:"/contact"}],email:"hello@kaanan.example",phone:"+91 40 0000 0000",address:"Kaanan Living Pvt. Ltd. (placeholder), Studio 4, Lakeview Arcade, West Hyderabad 500000.",socials:[{label:"Instagram",href:"https://instagram.com"},{label:"Pinterest",href:"https://pinterest.com"},{label:"LinkedIn",href:"https://linkedin.com"}],copyright:"© 2026 Kaanan Living. A concept project.",credit:"Renders and plans shown for illustration only.",gateway:{title:"Close to the city, far from its noise",body:"Kaanan Grove sits on the quiet western edge of Hyderabad. Schools, hospitals, the tech corridor and the airport road are a short drive away, yet the lane outside your gate stays green and still.",mapImg:"/assets/img/StaticMapService.GetMapImage.png",mapHref:"https://maps.google.com/?q=Hyderabad"},cta:{title:"Walk the grove with us",body:"Spend an unhurried hour on site. See the light move through the courtyards, touch the stone and timber, and ask our architects anything.",button:"Book a site walk"}},Ob=Zt.nav.map(n=>[n.label,n.to]);function kb({onClose:n}){const e=de.useRef(null);return de.useEffect(()=>{var r;const t=document.activeElement;document.body.style.overflow="hidden",(r=e.current.querySelector("a,button"))==null||r.focus();const i=s=>{if(s.key==="Escape"&&n(),s.key!=="Tab")return;const a=[...e.current.querySelectorAll("a,button")],o=a[0],l=a[a.length-1];s.shiftKey&&document.activeElement===o?(s.preventDefault(),l.focus()):!s.shiftKey&&document.activeElement===l&&(s.preventDefault(),o.focus())};return document.addEventListener("keydown",i),()=>{var s;document.body.style.overflow="",document.removeEventListener("keydown",i),(s=t==null?void 0:t.focus)==null||s.call(t)}},[n]),HM.createPortal(C.jsxs("div",{className:"menu",role:"dialog","aria-modal":"true","aria-label":"Site menu",ref:e,children:[C.jsx("div",{className:"menu__media",children:C.jsx("img",{src:"/assets/img/menu-image.jpg",alt:""})}),C.jsxs("div",{className:"menu__panel",children:[C.jsx("button",{className:"menu__close",onClick:n,children:"Close"}),C.jsx(E1,{className:"menu__logo"}),C.jsx("nav",{className:"menu__nav","aria-label":"Primary",children:Ob.map(([t,i])=>C.jsx(jR,{to:i,end:!0,onClick:n,children:t},i))}),C.jsxs("div",{className:"menu__info",children:[C.jsxs("div",{children:[C.jsx("h3",{children:"Need support?"}),C.jsx("a",{href:`mailto:${Zt.email}`,children:Zt.email}),C.jsx("h3",{children:"Socials"}),Zt.socials.map(t=>C.jsx("a",{href:t.href,target:"_blank",rel:"noreferrer",children:t.label},t.label))]}),C.jsxs("div",{children:[C.jsx("h3",{children:"Address"}),C.jsx("p",{children:Zt.address}),C.jsx("h3",{children:"Customer care"}),C.jsx("a",{href:`tel:${Zt.phone.replace(/\s/g,"")}`,children:Zt.phone})]})]})]})]}),document.body)}function Bb(){const[n,e]=de.useState(!1),[t,i]=de.useState(!1),[r,s]=de.useState(!1),{pathname:a}=fo();return de.useEffect(()=>{let o=window.scrollY;const l=()=>{const u=window.scrollY,c=document.querySelector(".hero"),d=c?c.offsetHeight-window.innerHeight:120;i(u>d&&u>o),s(u>d),o=u};return l(),window.addEventListener("scroll",l,{passive:!0}),()=>window.removeEventListener("scroll",l)},[a]),C.jsxs("header",{className:`header ${t?"header--hidden":""} ${r?"header--solid":""} ${a==="/"&&!r?"header--onhero":""}`,children:[C.jsx(wr,{to:"/",className:"header__logo","aria-label":"Kaanan home",children:C.jsx(E1,{})}),C.jsxs("button",{className:"burger","aria-label":"Open menu","aria-expanded":n,onClick:()=>e(!0),children:[C.jsx("span",{className:"burger__text",children:"Menu"}),C.jsxs("span",{className:"burger__lines",children:[C.jsx("span",{}),C.jsx("span",{})]})]}),n&&C.jsx(kb,{onClose:()=>e(!1)})]})}function zb(){return C.jsxs("footer",{className:"footer",children:[C.jsx("nav",{className:"footer__nav","aria-label":"Footer",children:Zt.nav.map(n=>C.jsx(wr,{to:n.to,children:n.label},n.to))}),C.jsx("p",{className:"footer__big","aria-hidden":"true",children:"Kaanan"}),C.jsxs("div",{className:"footer__contact",children:[C.jsxs("div",{children:[C.jsx("span",{children:"Need support?"}),C.jsx("a",{href:`mailto:${Zt.email}`,children:Zt.email})]}),C.jsxs("div",{children:[C.jsx("span",{children:"Customer care"}),C.jsx("a",{href:`tel:${Zt.phone.replace(/\s/g,"")}`,children:Zt.phone})]})]}),C.jsxs("div",{className:"footer__base",children:[C.jsx("span",{children:Zt.copyright}),C.jsx("span",{children:Zt.credit})]})]})}function Hb(n,e){const t=Number.isFinite(n)?Math.min(1,Math.max(0,n)):0;return Math.round(t*(e-1))}function Gb(n,e,t,i){const r=n/e,s=t/i;if(r<s){const a=r/s;return{sx:a,sy:1,ox:(1-a)/2,oy:0}}if(r>s){const a=s/r;return{sx:1,sy:a,ox:0,oy:(1-a)/2}}return{sx:1,sy:1,ox:0,oy:0}}function Vb(n,e){for(let t=0;t<e.length;t++){if(e[n-t])return n-t;if(e[n+t])return n+t}return-1}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const g0="187",Wb=0,Dx=1,Xb=2,Kf=1,$b=2,fu=3,ao=0,wi=1,ss=2,fl=0,Du=1,Ix=2,Ux=3,Fx=4,Yb=5,Fo=100,qb=101,jb=102,Kb=103,Zb=104,Qb=200,Jb=201,eP=202,tP=203,T1=204,w1=205,nP=206,iP=207,rP=208,sP=209,aP=210,oP=211,lP=212,uP=213,cP=214,lg=0,ug=1,cg=2,cc=3,fg=4,dg=5,hg=6,pg=7,A1=0,fP=1,dP=2,ds=0,R1=1,C1=2,b1=3,P1=4,L1=5,N1=6,D1=7,I1=300,Rl=301,fc=302,pp=303,mp=304,mg=1e3,us=1001,gg=1002,In=1003,hP=1004,sf=1005,li=1006,gp=1007,$s=1008,ir=1009,U1=1010,F1=1011,dc=1012,_0=1013,Xr=1014,kr=1015,$r=1016,v0=1017,x0=1018,Cl=1020,O1=35902,k1=35899,B1=1021,z1=1022,Br=1023,pa=1026,Ys=1027,H1=1028,S0=1029,oo=1030,y0=1031,M0=1033,Zf=33776,Qf=33777,Jf=33778,ed=33779,_g=35840,vg=35841,xg=35842,Sg=35843,yg=36196,Mg=37492,Eg=37496,Tg=37488,wg=37489,Vd=37490,Ag=37491,Rg=37808,Cg=37809,bg=37810,Pg=37811,Lg=37812,Ng=37813,Dg=37814,Ig=37815,Ug=37816,Fg=37817,Og=37818,kg=37819,Bg=37820,zg=37821,Hg=36492,Gg=36494,Vg=36495,Wg=36283,Xg=36284,Wd=36285,$g=36286,pP=3200,Ox=0,mP=1,Os="",Qi="srgb",Xd="srgb-linear",$d="linear",Tt="srgb",_p=7680,gP=519,_P=512,vP=513,xP=514,G1=515,SP=516,yP=517,V1=518,W1=519,MP=35044,kx="300 es",yr=2e3,Yd=2001;function EP(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qd(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function TP(){const n=qd("canvas");return n.style.display="block",n}const Bx={};function zx(...n){const e="THREE."+n.shift();console.log(e,...n)}function X1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=X1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function vt(...n){n=X1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function td(...n){const e=n.join(" ");e in Bx||(Bx[e]=!0,Ve(...n))}function wP(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const AP={[lg]:lg,[cg]:hg,[fg]:fg,[cc]:dg,[ug]:ug,[hg]:cg,[pg]:pg,[dg]:cc};class po{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vp=Math.PI/180,Yg=180/Math.PI;function Sc(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function RP(n,e){return(n%e+e)%e}function xp(n,e,t){return(1-t)*n+t*e}function CP(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function E0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bP(n,e){if(e.constructor===Float32Array)return n;const t=E0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function PP(n,e){if(e.constructor===Float32Array)return n;const t=E0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const b0=class b0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};b0.prototype.isVector2=!0;let ht=b0;class Ul{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],f=s[a+0],h=s[a+1],_=s[a+2],x=s[a+3];if(d!==x||l!==f||u!==h||c!==_){let m=l*f+u*h+c*_+d*x;m<0&&(f=-f,h=-h,_=-_,x=-x,m=-m);let p=1-o;if(m<.9995){const g=Math.acos(m),S=Math.sin(g);p=Math.sin(p*g)/S,o=Math.sin(o*g)/S,l=l*p+f*o,u=u*p+h*o,c=c*p+_*o,d=d*p+x*o}else{l=l*p+f*o,u=u*p+h*o,c=c*p+_*o,d=d*p+x*o;const g=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=g,u*=g,c*=g,d*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[a],f=s[a+1],h=s[a+2],_=s[a+3];return e[t]=o*_+c*d+l*h-u*f,e[t+1]=l*_+c*f+u*d-o*h,e[t+2]=u*_+c*h+o*f-l*d,e[t+3]=c*_-o*d-l*f-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),d=o(s/2),f=l(i/2),h=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=f*c*d+u*h*_,this._y=u*h*d-f*c*_,this._z=u*c*_+f*h*d,this._w=u*c*d-f*h*_;break;case"YXZ":this._x=f*c*d+u*h*_,this._y=u*h*d-f*c*_,this._z=u*c*_-f*h*d,this._w=u*c*d+f*h*_;break;case"ZXY":this._x=f*c*d-u*h*_,this._y=u*h*d+f*c*_,this._z=u*c*_+f*h*d,this._w=u*c*d-f*h*_;break;case"ZYX":this._x=f*c*d-u*h*_,this._y=u*h*d+f*c*_,this._z=u*c*_-f*h*d,this._w=u*c*d+f*h*_;break;case"YZX":this._x=f*c*d+u*h*_,this._y=u*h*d+f*c*_,this._z=u*c*_-f*h*d,this._w=u*c*d-f*h*_;break;case"XZY":this._x=f*c*d-u*h*_,this._y=u*h*d-f*c*_,this._z=u*c*_+f*h*d,this._w=u*c*d+f*h*_;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],d=t[10],f=i+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(c-l)*h,this._y=(s-u)*h,this._z=(a-r)*h}else if(i>o&&i>d){const h=2*Math.sqrt(1+i-o-d);this._w=(c-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+u)/h}else if(o>d){const h=2*Math.sqrt(1+o-i-d);this._w=(s-u)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+c)/h}else{const h=2*Math.sqrt(1+d-i-o);this._w=(a-r)/h,this._x=(s+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const P0=class P0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hx.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*u+a*d-o*c,this.y=i+l*c+o*u-s*d,this.z=r+l*d+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sp.copy(this).projectOnVector(e),this.sub(Sp)}reflect(e){return this.sub(Sp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};P0.prototype.isVector3=!0;let J=P0;const Sp=new J,Hx=new Ul,L0=class L0{constructor(e,t,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u)}set(e,t,i,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],d=i[7],f=i[2],h=i[5],_=i[8],x=r[0],m=r[3],p=r[6],g=r[1],S=r[4],y=r[7],E=r[2],w=r[5],v=r[8];return s[0]=a*x+o*g+l*E,s[3]=a*m+o*S+l*w,s[6]=a*p+o*y+l*v,s[1]=u*x+c*g+d*E,s[4]=u*m+c*S+d*w,s[7]=u*p+c*y+d*v,s[2]=f*x+h*g+_*E,s[5]=f*m+h*S+_*w,s[8]=f*p+h*y+_*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=c*a-o*u,f=o*l-c*s,h=u*s-a*l,_=t*d+i*f+r*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(r*u-c*i)*x,e[2]=(o*i-r*a)*x,e[3]=f*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=h*x,e[7]=(i*l-u*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return td("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yp.makeScale(e,t)),this}rotate(e){return td("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yp.makeRotation(-e)),this}translate(e,t){return td("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};L0.prototype.isMatrix3=!0;let Xe=L0;const yp=new Xe,Gx=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vx=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LP(){const n={enabled:!0,workingColorSpace:Xd,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Tt&&(r.r=hs(r.r),r.g=hs(r.g),r.b=hs(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(r.r=dl(r.r),r.g=dl(r.g),r.b=dl(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Os?$d:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xd]:{primaries:e,whitePoint:i,transfer:$d,toXYZ:Gx,fromXYZ:Vx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qi},outputColorSpaceConfig:{drawingBufferColorSpace:Qi}},[Qi]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Gx,fromXYZ:Vx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qi}}}),n}const st=LP();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Mo;class NP{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mo===void 0&&(Mo=qd("canvas")),Mo.width=e.width,Mo.height=e.height;const r=Mo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Mo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qd("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=hs(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let DP=0;class T0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DP++}),this.uuid=Sc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Mp(r[a].image)):s.push(Mp(r[a]))}else s=Mp(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Mp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?NP.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let IP=0;const Ep=new J;class Zn extends po{constructor(e=Zn.DEFAULT_IMAGE,t=Zn.DEFAULT_MAPPING,i=us,r=us,s=li,a=$s,o=Br,l=ir,u=Zn.DEFAULT_ANISOTROPY,c=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:IP++}),this.uuid=Sc(),this.name="",this.source=new T0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ep).x}get height(){return this.source.getSize(Ep).y}get depth(){return this.source.getSize(Ep).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==I1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mg:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case gg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mg:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case gg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=I1;Zn.DEFAULT_ANISOTROPY=1;const N0=class N0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],f=l[1],h=l[5],_=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+m)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(u+1)/2,y=(h+1)/2,E=(p+1)/2,w=(c+f)/4,v=(d+x)/4,M=(_+m)/4;return S>y&&S>E?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=v/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=v/s,r=M/s),this.set(i,r,s,t),this}let g=Math.sqrt((m-_)*(m-_)+(d-x)*(d-x)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(d-x)/g,this.z=(f-c)/g,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};N0.prototype.isVector4=!0;let Qt=N0;class UP extends po{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Zn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new T0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vr extends UP{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class $1 extends Zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class FP extends Zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Qd=class Qd{constructor(e,t,i,r,s,a,o,l,u,c,d,f,h,_,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u,c,d,f,h,_,x,m)}set(e,t,i,r,s,a,o,l,u,c,d,f,h,_,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=d,p[14]=f,p[3]=h,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qd().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Eo.setFromMatrixColumn(e,0).length(),s=1/Eo.setFromMatrixColumn(e,1).length(),a=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*c,h=a*d,_=o*c,x=o*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=h+_*u,t[5]=f-x*u,t[9]=-o*l,t[2]=x-f*u,t[6]=_+h*u,t[10]=a*l}else if(e.order==="YXZ"){const f=l*c,h=l*d,_=u*c,x=u*d;t[0]=f+x*o,t[4]=_*o-h,t[8]=a*u,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=h*o-_,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*c,h=l*d,_=u*c,x=u*d;t[0]=f-x*o,t[4]=-a*d,t[8]=_+h*o,t[1]=h+_*o,t[5]=a*c,t[9]=x-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*c,h=a*d,_=o*c,x=o*d;t[0]=l*c,t[4]=_*u-h,t[8]=f*u+x,t[1]=l*d,t[5]=x*u+f,t[9]=h*u-_,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*u,_=o*l,x=o*u;t[0]=l*c,t[4]=x-f*d,t[8]=_*d+h,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=h*d+_,t[10]=f-x*d}else if(e.order==="XZY"){const f=a*l,h=a*u,_=o*l,x=o*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=f*d+x,t[5]=a*c,t[9]=h*d-_,t[2]=_*d-h,t[6]=o*c,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OP,e,kP)}lookAt(e,t,i){const r=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),ws.crossVectors(i,bi),ws.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),ws.crossVectors(i,bi)),ws.normalize(),af.crossVectors(bi,ws),r[0]=ws.x,r[4]=af.x,r[8]=bi.x,r[1]=ws.y,r[5]=af.y,r[9]=bi.y,r[2]=ws.z,r[6]=af.z,r[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],d=i[5],f=i[9],h=i[13],_=i[2],x=i[6],m=i[10],p=i[14],g=i[3],S=i[7],y=i[11],E=i[15],w=r[0],v=r[4],M=r[8],L=r[12],R=r[1],I=r[5],U=r[9],W=r[13],D=r[2],H=r[6],Y=r[10],O=r[14],z=r[3],k=r[7],b=r[11],K=r[15];return s[0]=a*w+o*R+l*D+u*z,s[4]=a*v+o*I+l*H+u*k,s[8]=a*M+o*U+l*Y+u*b,s[12]=a*L+o*W+l*O+u*K,s[1]=c*w+d*R+f*D+h*z,s[5]=c*v+d*I+f*H+h*k,s[9]=c*M+d*U+f*Y+h*b,s[13]=c*L+d*W+f*O+h*K,s[2]=_*w+x*R+m*D+p*z,s[6]=_*v+x*I+m*H+p*k,s[10]=_*M+x*U+m*Y+p*b,s[14]=_*L+x*W+m*O+p*K,s[3]=g*w+S*R+y*D+E*z,s[7]=g*v+S*I+y*H+E*k,s[11]=g*M+S*U+y*Y+E*b,s[15]=g*L+S*W+y*O+E*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],d=e[6],f=e[10],h=e[14],_=e[3],x=e[7],m=e[11],p=e[15],g=l*h-u*f,S=o*h-u*d,y=o*f-l*d,E=a*h-u*c,w=a*f-l*c,v=a*d-o*c;return t*(x*g-m*S+p*y)-i*(_*g-m*E+p*w)+r*(_*S-x*E+p*v)-s*(_*y-x*w+m*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return t*(a*c-o*u)-i*(s*c-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=e[9],f=e[10],h=e[11],_=e[12],x=e[13],m=e[14],p=e[15],g=t*o-i*a,S=t*l-r*a,y=t*u-s*a,E=i*l-r*o,w=i*u-s*o,v=r*u-s*l,M=c*x-d*_,L=c*m-f*_,R=c*p-h*_,I=d*m-f*x,U=d*p-h*x,W=f*p-h*m,D=g*W-S*U+y*I+E*R-w*L+v*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/D;return e[0]=(o*W-l*U+u*I)*H,e[1]=(r*U-i*W-s*I)*H,e[2]=(x*v-m*w+p*E)*H,e[3]=(f*w-d*v-h*E)*H,e[4]=(l*R-a*W-u*L)*H,e[5]=(t*W-r*R+s*L)*H,e[6]=(m*y-_*v-p*S)*H,e[7]=(c*v-f*y+h*S)*H,e[8]=(a*U-o*R+u*M)*H,e[9]=(i*R-t*U-s*M)*H,e[10]=(_*w-x*y+p*g)*H,e[11]=(d*y-c*w-h*g)*H,e[12]=(o*L-a*I-l*M)*H,e[13]=(t*I-i*L+r*M)*H,e[14]=(x*S-_*E-m*g)*H,e[15]=(c*E-d*S+f*g)*H,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,c=a+a,d=o+o,f=s*u,h=s*c,_=s*d,x=a*c,m=a*d,p=o*d,g=l*u,S=l*c,y=l*d,E=i.x,w=i.y,v=i.z;return r[0]=(1-(x+p))*E,r[1]=(h+y)*E,r[2]=(_-S)*E,r[3]=0,r[4]=(h-y)*w,r[5]=(1-(f+p))*w,r[6]=(m+g)*w,r[7]=0,r[8]=(_+S)*v,r[9]=(m-g)*v,r[10]=(1-(f+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Eo.set(r[0],r[1],r[2]).length();const o=Eo.set(r[4],r[5],r[6]).length(),l=Eo.set(r[8],r[9],r[10]).length();s<0&&(a=-a),hr.copy(this);const u=1/a,c=1/o,d=1/l;return hr.elements[0]*=u,hr.elements[1]*=u,hr.elements[2]*=u,hr.elements[4]*=c,hr.elements[5]*=c,hr.elements[6]*=c,hr.elements[8]*=d,hr.elements[9]*=d,hr.elements[10]*=d,t.setFromRotationMatrix(hr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=yr,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let _,x;if(l)_=s/(a-s),x=a*s/(a-s);else if(o===yr)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Yd)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=d,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=yr,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r);let _,x;if(l)_=1/(a-s),x=a/(a-s);else if(o===yr)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===Yd)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=d,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=_,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qd.prototype.isMatrix4=!0;let an=Qd;const Eo=new J,hr=new an,OP=new J(0,0,0),kP=new J(1,1,1),ws=new J,af=new J,bi=new J,Wx=new an,Xx=new Ul;class lo{constructor(e=0,t=0,i=0,r=lo.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xx.setFromEuler(this),this.setFromQuaternion(Xx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}lo.DEFAULT_ORDER="XYZ";class Y1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let BP=0;const $x=new J,To=new Ul,qr=new an,of=new J,jl=new J,zP=new J,HP=new Ul,Yx=new J(1,0,0),qx=new J(0,1,0),jx=new J(0,0,1),Kx={type:"added"},GP={type:"removed"},wo={type:"childadded",child:null},Tp={type:"childremoved",child:null};class Vi extends po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BP++}),this.uuid=Sc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vi.DEFAULT_UP.clone();const e=new J,t=new lo,i=new Ul,r=new J(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new an},normalMatrix:{value:new Xe}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=Vi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Y1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.multiply(To),this}rotateOnWorldAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.premultiply(To),this}rotateX(e){return this.rotateOnAxis(Yx,e)}rotateY(e){return this.rotateOnAxis(qx,e)}rotateZ(e){return this.rotateOnAxis(jx,e)}translateOnAxis(e,t){return $x.copy(e).applyQuaternion(this.quaternion),this.position.add($x.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yx,e)}translateY(e){return this.translateOnAxis(qx,e)}translateZ(e){return this.translateOnAxis(jx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?of.copy(e):of.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qr.lookAt(jl,of,this.up):qr.lookAt(of,jl,this.up),this.quaternion.setFromRotationMatrix(qr),r&&(qr.extractRotation(r.matrixWorld),To.setFromRotationMatrix(qr),this.quaternion.premultiply(To.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kx),wo.child=e,this.dispatchEvent(wo),wo.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(GP),Tp.child=e,this.dispatchEvent(Tp),Tp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qr.multiply(e.parent.matrixWorld)),e.applyMatrix4(qr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kx),wo.child=e,this.dispatchEvent(wo),wo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,e,zP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,HP,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vi.DEFAULT_UP=new J(0,1,0);Vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class lf extends Vi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VP={type:"move"};class wp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),p=this._getHandJoint(u,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],f=c.position.distanceTo(d.position),h=.02,_=.005;u.inputState.pinching&&f>h+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=h-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(VP)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new lf;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const q1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},uf={h:0,s:0,l:0};function Ap(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class yt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=RP(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ap(a,s,e+1/3),this.g=Ap(a,s,e),this.b=Ap(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Qi){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qi){const i=q1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=dl(e.r),this.g=dl(e.g),this.b=dl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qi){return st.workingToColorSpace(Wn.copy(this),e),Math.round(at(Wn.r*255,0,255))*65536+Math.round(at(Wn.g*255,0,255))*256+Math.round(at(Wn.b*255,0,255))}getHexString(e=Qi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Wn.copy(this),t);const i=Wn.r,r=Wn.g,s=Wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const d=a-o;switch(u=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Qi){st.workingToColorSpace(Wn.copy(this),e);const t=Wn.r,i=Wn.g,r=Wn.b;return e!==Qi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(uf);const i=xp(As.h,uf.h,t),r=xp(As.s,uf.s,t),s=xp(As.l,uf.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new yt;yt.NAMES=q1;class WP extends Vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lo,this.environmentIntensity=1,this.environmentRotation=new lo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pr=new J,jr=new J,Rp=new J,Kr=new J,Ao=new J,Ro=new J,Zx=new J,Cp=new J,bp=new J,Pp=new J,Lp=new Qt,Np=new Qt,Dp=new Qt;class Sr{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pr.subVectors(e,t),r.cross(pr);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pr.subVectors(r,t),jr.subVectors(i,t),Rp.subVectors(e,t);const a=pr.dot(pr),o=pr.dot(jr),l=pr.dot(Rp),u=jr.dot(jr),c=jr.dot(Rp),d=a*u-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(u*l-o*c)*f,_=(a*c-o*l)*f;return s.set(1-h-_,_,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Kr)===null?!1:Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kr.x),l.addScaledVector(a,Kr.y),l.addScaledVector(o,Kr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Lp.setScalar(0),Np.setScalar(0),Dp.setScalar(0),Lp.fromBufferAttribute(e,t),Np.fromBufferAttribute(e,i),Dp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Lp,s.x),a.addScaledVector(Np,s.y),a.addScaledVector(Dp,s.z),a}static isFrontFacing(e,t,i,r){return pr.subVectors(i,t),jr.subVectors(e,t),pr.cross(jr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pr.subVectors(this.c,this.b),jr.subVectors(this.a,this.b),pr.cross(jr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Sr.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Sr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ao.subVectors(r,i),Ro.subVectors(s,i),Cp.subVectors(e,i);const l=Ao.dot(Cp),u=Ro.dot(Cp);if(l<=0&&u<=0)return t.copy(i);bp.subVectors(e,r);const c=Ao.dot(bp),d=Ro.dot(bp);if(c>=0&&d<=c)return t.copy(r);const f=l*d-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(Ao,a);Pp.subVectors(e,s);const h=Ao.dot(Pp),_=Ro.dot(Pp);if(_>=0&&h<=_)return t.copy(s);const x=h*u-l*_;if(x<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(i).addScaledVector(Ro,o);const m=c*_-h*d;if(m<=0&&d-c>=0&&h-_>=0)return Zx.subVectors(s,r),o=(d-c)/(d-c+(h-_)),t.copy(r).addScaledVector(Zx,o);const p=1/(m+x+f);return a=x*p,o=f*p,t.copy(i).addScaledVector(Ao,a).addScaledVector(Ro,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yc{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mr):mr.fromBufferAttribute(s,a),mr.applyMatrix4(e.matrixWorld),this.expandByPoint(mr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cf.copy(i.boundingBox)),cf.applyMatrix4(e.matrixWorld),this.union(cf)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kl),ff.subVectors(this.max,Kl),Co.subVectors(e.a,Kl),bo.subVectors(e.b,Kl),Po.subVectors(e.c,Kl),Rs.subVectors(bo,Co),Cs.subVectors(Po,bo),Ra.subVectors(Co,Po);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Ra.z,Ra.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Ra.z,0,-Ra.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Ra.y,Ra.x,0];return!Ip(t,Co,bo,Po,ff)||(t=[1,0,0,0,1,0,0,0,1],!Ip(t,Co,bo,Po,ff))?!1:(df.crossVectors(Rs,Cs),t=[df.x,df.y,df.z],Ip(t,Co,bo,Po,ff))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zr=[new J,new J,new J,new J,new J,new J,new J,new J],mr=new J,cf=new yc,Co=new J,bo=new J,Po=new J,Rs=new J,Cs=new J,Ra=new J,Kl=new J,ff=new J,df=new J,Ca=new J;function Ip(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ca.fromArray(n,s);const o=r.x*Math.abs(Ca.x)+r.y*Math.abs(Ca.y)+r.z*Math.abs(Ca.z),l=e.dot(Ca),u=t.dot(Ca),c=i.dot(Ca);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const fn=new J,hf=new ht;let XP=0;class Za extends po{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XP++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=MP,this.updateRanges=[],this.gpuType=kr,this.version=0,this._normalizationScale=e!==void 0?E0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hf.fromBufferAttribute(this,t),hf.applyMatrix3(e),this.setXY(t,hf.x,hf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bP(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):PP(e,this.array)}}class j1 extends Za{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class K1 extends Za{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ps extends Za{constructor(e,t,i){super(new Float32Array(e),t,i)}}const $P=new yc,Zl=new J,Up=new J;class w0{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):$P.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zl.subVectors(e,this.center);const t=Zl.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Up.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zl.copy(e.center).add(Up)),this.expandByPoint(Zl.copy(e.center).sub(Up))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let YP=0;const Ki=new an,Fp=new Vi,Lo=new J,Pi=new yc,Ql=new yc,wn=new J;class mo extends po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YP++}),this.uuid=Sc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(EP(e)?K1:j1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ki.makeRotationFromQuaternion(e),this.applyMatrix4(Ki),this}rotateX(e){return Ki.makeRotationX(e),this.applyMatrix4(Ki),this}rotateY(e){return Ki.makeRotationY(e),this.applyMatrix4(Ki),this}rotateZ(e){return Ki.makeRotationZ(e),this.applyMatrix4(Ki),this}translate(e,t,i){return Ki.makeTranslation(e,t,i),this.applyMatrix4(Ki),this}scale(e,t,i){return Ki.makeScale(e,t,i),this.applyMatrix4(Ki),this}lookAt(e){return Fp.lookAt(e),Fp.updateMatrix(),this.applyMatrix4(Fp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ps(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new w0);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ql.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(Pi.min,Ql.min),Pi.expandByPoint(wn),wn.addVectors(Pi.max,Ql.max),Pi.expandByPoint(wn)):(Pi.expandByPoint(Ql.min),Pi.expandByPoint(Ql.max))}Pi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)wn.fromBufferAttribute(o,u),l&&(Lo.fromBufferAttribute(e,u),wn.add(Lo)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Za(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new J,l[L]=new J;const c=new J,d=new J,f=new J,h=new ht,_=new ht,x=new ht,m=new J,p=new J;function g(L,R,I){u[L]=u[R]=u[I]=1,c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,I),h.fromBufferAttribute(s,L),_.fromBufferAttribute(s,R),x.fromBufferAttribute(s,I),d.sub(c),f.sub(c),_.sub(h),x.sub(h);const U=1/(_.x*x.y-x.x*_.y);isFinite(U)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-_.y).multiplyScalar(U),p.copy(f).multiplyScalar(_.x).addScaledVector(d,-x.x).multiplyScalar(U),o[L].add(m),o[R].add(m),o[I].add(m),l[L].add(p),l[R].add(p),l[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,R=S.length;L<R;++L){const I=S[L],U=I.start,W=I.count;for(let D=U,H=U+W;D<H;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new J,E=new J,w=new J,v=new J;function M(L){w.fromBufferAttribute(r,L),v.copy(w);const R=o[L];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(v,R);const U=E.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,R=i.count;L<R;++L)u[L]&&M(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Za(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new J,s=new J,a=new J,o=new J,l=new J,u=new J,c=new J,d=new J;if(e)for(let f=0,h=e.count;f<h;f+=3){const _=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,m),o.add(c),l.add(c),u.add(c),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,d=o.normalized,f=new u.constructor(l.length*c);let h=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*c;for(let p=0;p<c;p++)f[_++]=u[h++]}return new Za(f,c,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mo,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,d=u.length;c<d;c++){const f=u[c],h=e(f,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,f=u.length;d<f;d++){const h=u[d];c.push(h.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let f=0,h=d.length;f<h;f++)c.push(d[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Op=new J,qP=new J,jP=new Xe;class Is{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Op.subVectors(i,t).cross(qP.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Op),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||jP.getNormalMatrix(e),r=this.coplanarPoint(Op).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let KP=0;class Eh extends po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:KP++}),this.uuid=Sc(),this.name="",this.type="Material",this.blending=Du,this.side=ao,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=T1,this.blendDst=w1,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=cc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gP,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_p,this.stencilZFail=_p,this.stencilZPass=_p,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Is().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qr=new J,kp=new J,pf=new J,mf=new J;class ZP{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qr.copy(this.origin).addScaledVector(this.direction,t),Qr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kp.copy(e).add(t).multiplyScalar(.5),pf.copy(t).sub(e).normalize(),mf.copy(this.origin).sub(kp);const s=e.distanceTo(t)*.5,a=-this.direction.dot(pf),o=mf.dot(this.direction),l=-mf.dot(pf),u=mf.lengthSq(),c=Math.abs(1-a*a);let d,f,h,_;if(c>0)if(d=a*l-o,f=a*o-l,_=s*c,d>=0)if(f>=-_)if(f<=_){const x=1/c;d*=x,f*=x,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+u}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;else f<=-_?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+u):f<=_?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+u):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+u);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(kp).addScaledVector(pf,f),h}intersectSphere(e,t){if(e.radius<0)return null;Qr.subVectors(e.center,this.origin);const i=Qr.dot(this.direction),r=Qr.dot(Qr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,_=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=i.x-a.x,g=i.y-a.y,S=i.z-a.z,y=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let v,M,L,R,I,U,W,D,H,Y,O,z;if(y>=E&&y>=w?(L=l,U=d,H=_,z=p,l>=0?(v=u,M=c,R=f,I=h,W=x,D=m,Y=g,O=S):(v=c,M=u,R=h,I=f,W=m,D=x,Y=S,O=g)):E>=w?(L=u,U=f,H=x,z=g,u>=0?(v=c,M=l,R=h,I=d,W=m,D=_,Y=S,O=p):(v=l,M=c,R=d,I=h,W=_,D=m,Y=p,O=S)):(L=c,U=h,H=m,z=S,c>=0?(v=l,M=u,R=d,I=f,W=_,D=x,Y=p,O=g):(v=u,M=l,R=f,I=d,W=x,D=_,Y=g,O=p)),L===0)return null;const k=v/L,b=M/L,K=1/L,ce=R-k*U,Ue=I-b*U,q=W-k*H,ue=D-b*H,ye=Y-k*z,we=O-b*z,xe=ye*ue-we*q,ke=ce*we-Ue*ye,Mt=q*Ue-ue*ce;if(r){if(xe<0||ke<0||Mt<0)return null}else if((xe<0||ke<0||Mt<0)&&(xe>0||ke>0||Mt>0))return null;const be=xe+ke+Mt;if(be===0)return null;const We=K*(xe*U+ke*H+Mt*z);return(be>0?We<0:We>0)?null:this.at(We/be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class QP extends Eh{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lo,this.combine=A1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qx=new an,ba=new ZP,gf=new w0,Jx=new J,_f=new J,vf=new J,xf=new J,Bp=new J,Sf=new J,eS=new J,yf=new J;class ma extends Vi{constructor(e=new mo,t=new QP){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Sf.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=o[l],d=s[l];c!==0&&(Bp.fromBufferAttribute(d,e),a?Sf.addScaledVector(Bp,c):Sf.addScaledVector(Bp.sub(t),c))}t.add(Sf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gf.copy(i.boundingSphere),gf.applyMatrix4(s),ba.copy(e.ray).recast(e.near),!(gf.containsPoint(ba.origin)===!1&&(ba.intersectSphere(gf,Jx)===null||ba.origin.distanceToSquared(Jx)>(e.far-e.near)**2))&&(Qx.copy(s).invert(),ba.copy(e.ray).applyMatrix4(Qx),!(i.boundingBox!==null&&ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ba)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const m=f[_],p=a[m.materialIndex],g=Math.max(m.start,h.start),S=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=g,E=S;y<E;y+=3){const w=o.getX(y),v=o.getX(y+1),M=o.getX(y+2);r=Mf(this,p,e,i,u,c,d,w,v,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=_,p=x;m<p;m+=3){const g=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);r=Mf(this,a,e,i,u,c,d,g,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const m=f[_],p=a[m.materialIndex],g=Math.max(m.start,h.start),S=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=g,E=S;y<E;y+=3){const w=y,v=y+1,M=y+2;r=Mf(this,p,e,i,u,c,d,w,v,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=_,p=x;m<p;m+=3){const g=m,S=m+1,y=m+2;r=Mf(this,a,e,i,u,c,d,g,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function JP(n,e,t,i,r,s,a,o){let l;if(e.side===wi?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ao,o),l===null)return null;yf.copy(o),yf.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(yf);return u<t.near||u>t.far?null:{distance:u,point:yf.clone(),object:n}}function Mf(n,e,t,i,r,s,a,o,l,u){n.getVertexPosition(o,_f),n.getVertexPosition(l,vf),n.getVertexPosition(u,xf);const c=JP(n,e,t,i,_f,vf,xf,eS);if(c){const d=new J;Sr.getBarycoord(eS,_f,vf,xf,d),r&&(c.uv=Sr.getInterpolatedAttribute(r,o,l,u,d,new ht)),s&&(c.uv1=Sr.getInterpolatedAttribute(s,o,l,u,d,new ht)),a&&(c.normal=Sr.getInterpolatedAttribute(a,o,l,u,d,new J),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new J,materialIndex:0};Sr.getNormal(_f,vf,xf,f.normal),c.face=f,c.barycoord=d}return c}class e3 extends Zn{constructor(e=null,t=1,i=1,r,s,a,o,l,u=In,c=In,d,f){super(null,a,o,l,u,c,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Pa=new w0,t3=new ht(.5,.5),Ef=new J;class jd{constructor(e=new Is,t=new Is,i=new Is,r=new Is,s=new Is,a=new Is){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yr,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],c=s[4],d=s[5],f=s[6],h=s[7],_=s[8],x=s[9],m=s[10],p=s[11],g=s[12],S=s[13],y=s[14],E=s[15];if(r[0].setComponents(u-a,h-c,p-_,E-g).normalize(),r[1].setComponents(u+a,h+c,p+_,E+g).normalize(),r[2].setComponents(u+o,h+d,p+x,E+S).normalize(),r[3].setComponents(u-o,h-d,p-x,E-S).normalize(),i)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(u-l,h-f,p-m,E-y).normalize();else if(r[4].setComponents(u-l,h-f,p-m,E-y).normalize(),t===yr)r[5].setComponents(u+l,h+f,p+m,E+y).normalize();else if(t===Yd)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pa)}intersectsSprite(e){Pa.center.set(0,0,0);const t=t3.distanceTo(e.center);return Pa.radius=.7071067811865476+t,Pa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pa)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ef.x=r.normal.x>0?e.max.x:e.min.x,Ef.y=r.normal.y>0?e.max.y:e.min.y,Ef.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ef)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tS=new an;class A0{constructor(){this.coordinateSystem=yr,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];tS.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new jd),i[r].setFromProjectionMatrix(tS,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new jd),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new A0().copy(this)}}class Z1 extends Zn{constructor(e=[],t=Rl,i,r,s,a,o,l,u,c){super(e,t,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bl extends Zn{constructor(e,t,i=Xr,r,s,a,o=In,l=In,u,c=pa,d=1){if(c!==pa&&c!==Ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new T0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Q1 extends bl{constructor(e,t=Xr,i=Rl,r,s,a=In,o=In,l,u=pa){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class J1 extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mc extends mo{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],d=[];let f=0,h=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ps(u,3)),this.setAttribute("normal",new ps(c,3)),this.setAttribute("uv",new ps(d,2));function _(x,m,p,g,S,y,E,w,v,M,L){const R=y/v,I=E/M,U=y/2,W=E/2,D=w/2,H=v+1,Y=M+1;let O=0,z=0;const k=new J;for(let b=0;b<Y;b++){const K=b*I-W;for(let ce=0;ce<H;ce++){const Ue=ce*R-U;k[x]=Ue*g,k[m]=K*S,k[p]=D,u.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=w>0?1:-1,c.push(k.x,k.y,k.z),d.push(ce/v),d.push(1-b/M),O+=1}}for(let b=0;b<M;b++)for(let K=0;K<v;K++){const ce=f+K+H*b,Ue=f+K+H*(b+1),q=f+(K+1)+H*(b+1),ue=f+(K+1)+H*b;l.push(ce,Ue,ue),l.push(Ue,q,ue),z+=6}o.addGroup(h,z,L),h+=z,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ec extends mo{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,d=e/o,f=t/l,h=[],_=[],x=[],m=[];for(let p=0;p<c;p++){const g=p*f-a;for(let S=0;S<u;S++){const y=S*d-s;_.push(y,-g,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<o;g++){const S=g+u*p,y=g+u*(p+1),E=g+1+u*(p+1),w=g+1+u*p;h.push(S,y,w),h.push(y,E,w)}this.setIndex(h),this.setAttribute("position",new ps(_,3)),this.setAttribute("normal",new ps(x,3)),this.setAttribute("uv",new ps(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ec(e.width,e.height,e.widthSegments,e.heightSegments)}}function Pl(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(nS(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(nS(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ni(n){const e={};for(let t=0;t<n.length;t++){const i=Pl(n[t]);for(const r in i)e[r]=i[r]}return e}function nS(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function n3(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function eT(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const i3={clone:Pl,merge:ni};var r3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ga extends Eh{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r3,this.fragmentShader=s3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pl(e.uniforms),this.uniformsGroups=n3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(r.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(r.value);break;case"v3":this.uniforms[i].value=new J().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new an().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class a3 extends ga{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class o3 extends Eh{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pP,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class l3 extends Eh{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Tf=new J,wf=new Ul,Rr=new J;class tT extends Vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=yr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tf,wf,Rr),Rr.x===1&&Rr.y===1&&Rr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tf,wf,Rr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Tf,wf,Rr),Rr.x===1&&Rr.y===1&&Rr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tf,wf,Rr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bs=new J,iS=new ht,rS=new ht;class Nr extends tT{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Yg*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yg*2*Math.atan(Math.tan(vp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,iS,rS),t.subVectors(rS,iS)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vp*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class nT extends tT{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const No=-90,Do=1;class qg extends Vi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Nr(No,Do,e,t);r.layers=this.layers,this.add(r);const s=new Nr(No,Do,e,t);s.layers=this.layers,this.add(s);const a=new Nr(No,Do,e,t);a.layers=this.layers,this.add(a);const o=new Nr(No,Do,e,t);o.layers=this.layers,this.add(o);const l=new Nr(No,Do,e,t);l.layers=this.layers,this.add(l);const u=new Nr(No,Do,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===yr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yd)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,f,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class u3 extends Nr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function sS(n,e,t,i){const r=c3(i);switch(t){case B1:return n*e;case H1:return n*e/r.components*r.byteLength;case S0:return n*e/r.components*r.byteLength;case oo:return n*e*2/r.components*r.byteLength;case y0:return n*e*2/r.components*r.byteLength;case z1:return n*e*3/r.components*r.byteLength;case Br:return n*e*4/r.components*r.byteLength;case M0:return n*e*4/r.components*r.byteLength;case Zf:case Qf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jf:case ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vg:case Sg:return Math.max(n,16)*Math.max(e,8)/4;case _g:case xg:return Math.max(n,8)*Math.max(e,8)/2;case yg:case Mg:case Tg:case wg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eg:case Vd:case Ag:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cg:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bg:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pg:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lg:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ng:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dg:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ig:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ug:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fg:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Og:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kg:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bg:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zg:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hg:case Gg:case Vg:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wg:case Xg:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wd:case $g:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c3(n){switch(n){case ir:case U1:return{byteLength:1,components:1};case dc:case F1:case $r:return{byteLength:2,components:1};case v0:case x0:return{byteLength:2,components:4};case Xr:case _0:case kr:return{byteLength:4,components:1};case O1:case k1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:g0}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=g0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function iT(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function f3(n){const e=new WeakMap;function t(o,l){const u=o.array,c=o.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,c);else{d.sort((h,_)=>h.start-_.start);let f=0;for(let h=1;h<d.length;h++){const _=d[f],x=d[h];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,_=d.length;h<_;h++){const x=d[h];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var d3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h3=`#ifdef USE_ALPHAHASH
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
#endif`,p3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,x3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S3=`#ifdef USE_BATCHING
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
#endif`,y3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w3=`#ifdef USE_IRIDESCENCE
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
#endif`,A3=`#ifdef USE_BUMPMAP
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
#endif`,R3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U3=`#define PI 3.141592653589793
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
} // validated`,F3=`vec3 transformedNormal = objectNormal;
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
#endif`,O3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H3="gl_FragColor = linearToOutputTexel( gl_FragColor );",G3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V3=`#ifdef USE_ENVMAP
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
#endif`,W3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X3=`#ifdef USE_ENVMAP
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
#endif`,$3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y3=`#ifdef USE_ENVMAP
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
#endif`,q3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,i2=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,r2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l2=`PhysicalMaterial material;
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
#endif`,u2=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,c2=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,f2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,d2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,p2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y2=`#if defined( USE_POINTS_UV )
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
#endif`,M2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w2=`#if defined( USE_MORPHCOLORS )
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
#endif`,A2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R2=`#ifdef USE_MORPHTARGETS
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
#endif`,C2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I2=`#ifdef USE_NORMALMAP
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
#endif`,U2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K2=`float getShadowMask() {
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
}`,Z2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q2=`#ifdef USE_SKINNING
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
#endif`,J2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eL=`#ifdef USE_SKINNING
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
#endif`,tL=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rL=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sL=`#ifdef USE_TRANSMISSION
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
#endif`,aL=`#ifdef USE_TRANSMISSION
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
#endif`,oL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dL=`uniform sampler2D t2D;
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
}`,hL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pL=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_L=`#include <common>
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
}`,vL=`#if DEPTH_PACKING == 3200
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
}`,xL=`#define DISTANCE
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
}`,SL=`#define DISTANCE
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
}`,yL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ML=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EL=`uniform float scale;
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
}`,TL=`uniform vec3 diffuse;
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
}`,wL=`#include <common>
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
}`,AL=`uniform vec3 diffuse;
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
}`,RL=`#define LAMBERT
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
}`,CL=`#define LAMBERT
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
}`,bL=`#define MATCAP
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
}`,PL=`#define MATCAP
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
}`,LL=`#define NORMAL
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
}`,NL=`#define NORMAL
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
}`,DL=`#define PHONG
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
}`,IL=`#define PHONG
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
}`,UL=`#define STANDARD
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
}`,FL=`#define STANDARD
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
}`,OL=`#define TOON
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
}`,kL=`#define TOON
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
}`,BL=`uniform float size;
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
}`,zL=`uniform vec3 diffuse;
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
}`,HL=`#include <common>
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
}`,GL=`uniform vec3 color;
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
}`,VL=`uniform float rotation;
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
}`,WL=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:d3,alphahash_pars_fragment:h3,alphamap_fragment:p3,alphamap_pars_fragment:m3,alphatest_fragment:g3,alphatest_pars_fragment:_3,aomap_fragment:v3,aomap_pars_fragment:x3,batching_pars_vertex:S3,batching_vertex:y3,begin_vertex:M3,beginnormal_vertex:E3,bsdfs:T3,iridescence_fragment:w3,bumpmap_pars_fragment:A3,clipping_planes_fragment:R3,clipping_planes_pars_fragment:C3,clipping_planes_pars_vertex:b3,clipping_planes_vertex:P3,color_fragment:L3,color_pars_fragment:N3,color_pars_vertex:D3,color_vertex:I3,common:U3,defaultnormal_vertex:F3,displacementmap_pars_vertex:O3,displacementmap_vertex:k3,emissivemap_fragment:B3,emissivemap_pars_fragment:z3,colorspace_fragment:H3,colorspace_pars_fragment:G3,envmap_fragment:V3,envmap_common_pars_fragment:W3,envmap_pars_fragment:X3,envmap_pars_vertex:$3,envmap_physical_pars_fragment:i2,envmap_vertex:Y3,fog_vertex:q3,fog_pars_vertex:j3,fog_fragment:K3,fog_pars_fragment:Z3,gradientmap_pars_fragment:Q3,lightmap_pars_fragment:J3,lights_lambert_fragment:e2,lights_lambert_pars_fragment:t2,lights_pars_begin:n2,lights_toon_fragment:r2,lights_toon_pars_fragment:s2,lights_phong_fragment:a2,lights_phong_pars_fragment:o2,lights_physical_fragment:l2,lights_physical_pars_fragment:u2,lights_fragment_begin:c2,lights_fragment_maps:f2,lights_fragment_end:d2,lightprobes_pars_fragment:h2,logdepthbuf_fragment:p2,logdepthbuf_pars_fragment:m2,logdepthbuf_pars_vertex:g2,logdepthbuf_vertex:_2,map_fragment:v2,map_pars_fragment:x2,map_particle_fragment:S2,map_particle_pars_fragment:y2,metalnessmap_fragment:M2,metalnessmap_pars_fragment:E2,morphinstance_vertex:T2,morphcolor_vertex:w2,morphnormal_vertex:A2,morphtarget_pars_vertex:R2,morphtarget_vertex:C2,normal_fragment_begin:b2,normal_fragment_maps:P2,normal_pars_fragment:L2,normal_pars_vertex:N2,normal_vertex:D2,normalmap_pars_fragment:I2,clearcoat_normal_fragment_begin:U2,clearcoat_normal_fragment_maps:F2,clearcoat_pars_fragment:O2,iridescence_pars_fragment:k2,opaque_fragment:B2,packing:z2,premultiplied_alpha_fragment:H2,project_vertex:G2,dithering_fragment:V2,dithering_pars_fragment:W2,roughnessmap_fragment:X2,roughnessmap_pars_fragment:$2,shadowmap_pars_fragment:Y2,shadowmap_pars_vertex:q2,shadowmap_vertex:j2,shadowmask_pars_fragment:K2,skinbase_vertex:Z2,skinning_pars_vertex:Q2,skinning_vertex:J2,skinnormal_vertex:eL,specularmap_fragment:tL,specularmap_pars_fragment:nL,tonemapping_fragment:iL,tonemapping_pars_fragment:rL,transmission_fragment:sL,transmission_pars_fragment:aL,uv_pars_fragment:oL,uv_pars_vertex:lL,uv_vertex:uL,worldpos_vertex:cL,background_vert:fL,background_frag:dL,backgroundCube_vert:hL,backgroundCube_frag:pL,cube_vert:mL,cube_frag:gL,depth_vert:_L,depth_frag:vL,distance_vert:xL,distance_frag:SL,equirect_vert:yL,equirect_frag:ML,linedashed_vert:EL,linedashed_frag:TL,meshbasic_vert:wL,meshbasic_frag:AL,meshlambert_vert:RL,meshlambert_frag:CL,meshmatcap_vert:bL,meshmatcap_frag:PL,meshnormal_vert:LL,meshnormal_frag:NL,meshphong_vert:DL,meshphong_frag:IL,meshphysical_vert:UL,meshphysical_frag:FL,meshtoon_vert:OL,meshtoon_frag:kL,points_vert:BL,points_frag:zL,shadow_vert:HL,shadow_frag:GL,sprite_vert:VL,sprite_frag:WL},Ae={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Dr={basic:{uniforms:ni([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:ni([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:ni([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:ni([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:ni([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new yt(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:ni([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:ni([Ae.points,Ae.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:ni([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:ni([Ae.common,Ae.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:ni([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:ni([Ae.sprite,Ae.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:ni([Ae.common,Ae.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:ni([Ae.lights,Ae.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Dr.physical={uniforms:ni([Dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Af={r:0,b:0,g:0},XL=new an,rT=new Xe;rT.set(-1,0,0,0,1,0,0,0,1);function $L(n,e,t,i,r,s){const a=new yt(0);let o=r===!0?0:1,l,u,c=null,d=0,f=null;function h(g){let S=g.isScene===!0?g.background:null;if(S&&S.isTexture){const y=g.backgroundBlurriness>0;S=e.get(S,y)}return S}function _(g){let S=!1;const y=h(g);y===null?m(a,o):y&&y.isColor&&(m(y,1),S=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(g,S){const y=h(S);y&&y.isCubeTexture?(u===void 0&&(u=new ma(new Mc(1,1,1),new ga({name:"BackgroundCubeMaterial",uniforms:Pl(Dr.backgroundCube.uniforms),vertexShader:Dr.backgroundCube.vertexShader,fragmentShader:Dr.backgroundCube.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(XL.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(rT),u.material.toneMapped=st.getTransfer(y.colorSpace)!==Tt,(c!==y||d!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,d=y.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ma(new Ec(2,2),new ga({name:"BackgroundMaterial",uniforms:Pl(Dr.background.uniforms),vertexShader:Dr.background.vertexShader,fragmentShader:Dr.background.fragmentShader,side:ao,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function m(g,S){g.getRGB(Af,eT(n)),t.buffers.color.setClear(Af.r,Af.g,Af.b,S,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,S=1){a.set(g),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,m(a,o)},render:_,addToRenderList:x,dispose:p}}function YL(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(I,U,W,D,H){let Y=!1;const O=d(I,D,W,U);s!==O&&(s=O,u(s.object)),Y=h(I,D,W,H),Y&&_(I,D,W,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(I,U,W,D),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function d(I,U,W,D){const H=D.wireframe===!0;let Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);const O=I.isInstancedMesh===!0?I.id:0;let z=Y[O];z===void 0&&(z={},Y[O]=z);let k=z[W.id];k===void 0&&(k={},z[W.id]=k);let b=k[H];return b===void 0&&(b=f(l()),k[H]=b),b}function f(I){const U=[],W=[],D=[];for(let H=0;H<t;H++)U[H]=0,W[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:D,object:I,attributes:{},index:null}}function h(I,U,W,D){const H=s.attributes,Y=U.attributes;let O=0;const z=W.getAttributes();for(const k in z)if(z[k].location>=0){const K=H[k];let ce=Y[k];if(ce===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor)),K===void 0||K.attribute!==ce||ce&&K.data!==ce.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function _(I,U,W,D){const H={},Y=U.attributes;let O=0;const z=W.getAttributes();for(const k in z)if(z[k].location>=0){let K=Y[k];K===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));const ce={};ce.attribute=K,K&&K.data&&(ce.data=K.data),H[k]=ce,O++}s.attributes=H,s.attributesNum=O,s.index=D}function x(){const I=s.newAttributes;for(let U=0,W=I.length;U<W;U++)I[U]=0}function m(I){p(I,0)}function p(I,U){const W=s.newAttributes,D=s.enabledAttributes,H=s.attributeDivisors;W[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),H[I]!==U&&(n.vertexAttribDivisor(I,U),H[I]=U)}function g(){const I=s.newAttributes,U=s.enabledAttributes;for(let W=0,D=U.length;W<D;W++)U[W]!==I[W]&&(n.disableVertexAttribArray(W),U[W]=0)}function S(I,U,W,D,H,Y,O){O===!0?n.vertexAttribIPointer(I,U,W,H,Y):n.vertexAttribPointer(I,U,W,D,H,Y)}function y(I,U,W,D){x();const H=D.attributes,Y=W.getAttributes(),O=U.defaultAttributeValues;for(const z in Y){const k=Y[z];if(k.location>=0){let b=H[z];if(b===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(b=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(b=I.instanceColor)),b!==void 0){const K=b.normalized,ce=b.itemSize,Ue=e.get(b);if(Ue===void 0)continue;const q=Ue.buffer,ue=Ue.type,ye=Ue.bytesPerElement,we=ue===n.INT||ue===n.UNSIGNED_INT||b.gpuType===_0;if(b.isInterleavedBufferAttribute){const xe=b.data,ke=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Mt=b.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let be=0;be<k.locationSize;be++)p(k.location+be,xe.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let be=0;be<k.locationSize;be++)m(k.location+be);n.bindBuffer(n.ARRAY_BUFFER,q);for(let be=0;be<k.locationSize;be++)S(k.location+be,ce/k.locationSize,ue,K,ke*ye,(Mt+ce/k.locationSize*be)*ye,we)}else{if(b.isInstancedBufferAttribute){for(let xe=0;xe<k.locationSize;xe++)p(k.location+xe,b.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let xe=0;xe<k.locationSize;xe++)m(k.location+xe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let xe=0;xe<k.locationSize;xe++)S(k.location+xe,ce/k.locationSize,ue,K,ce*ye,ce/k.locationSize*xe*ye,we)}}else if(O!==void 0){const K=O[z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(k.location,K);break;case 3:n.vertexAttrib3fv(k.location,K);break;case 4:n.vertexAttrib4fv(k.location,K);break;default:n.vertexAttrib1fv(k.location,K)}}}}g()}function E(){L();for(const I in i){const U=i[I];for(const W in U){const D=U[W];for(const H in D){const Y=D[H];for(const O in Y)c(Y[O].object),delete Y[O];delete D[H]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;const U=i[I.id];for(const W in U){const D=U[W];for(const H in D){const Y=D[H];for(const O in Y)c(Y[O].object),delete Y[O];delete D[H]}}delete i[I.id]}function v(I){for(const U in i){const W=i[U];for(const D in W){const H=W[D];if(H[I.id]===void 0)continue;const Y=H[I.id];for(const O in Y)c(Y[O].object),delete Y[O];delete H[I.id]}}}function M(I){for(const U in i){const W=i[U],D=I.isInstancedMesh===!0?I.id:0,H=W[D];if(H!==void 0){for(const Y in H){const O=H[Y];for(const z in O)c(O[z].object),delete O[z];delete H[Y]}delete W[D],Object.keys(W).length===0&&delete i[U]}}}function L(){R(),a=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:g}}function qL(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let h=0;h<c;h++)f+=u[h];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function jL(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Br&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const M=v===$r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ir&&v!==kr&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ve("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:w}}function KL(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Is,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=c(d,f,0)},this.setState=function(d,f,h){const _=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||_===null||_.length===0||s&&!m)s?c(null):u();else{const g=s?0:i,S=g*4;let y=p.clippingState||null;l.value=y,y=c(_,f,S,h);for(let E=0;E!==S;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,f,h,_){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const p=h+x*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=h;S!==x;++S,y+=4)a.copy(d[S]).applyMatrix4(g,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class R0 extends Vr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Z1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mc(5,5,5),s=new ga({name:"CubemapFromEquirect",uniforms:Pl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wi,blending:fl});s.uniforms.tEquirect.value=t;const a=new ma(r,s),o=t.minFilter;return t.minFilter===$s&&(t.minFilter=li),new qg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const aS=256,ZL=3,QL=20,sT=256,aT=16,JL=3,eN=new J,tN=new yt;class Kd{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qg(1,10,null),this._boxMesh=new ma(new Mc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=eN}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(tN));const m=new qg(i,r,c);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=_,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(aS,CP(e))}_fromTexture(e,t){e.mapping===Rl||e.mapping===fc?this._setSize(e.image.length===0?aS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=oS(e,!1,!1),i=Math.log2(e)-ZL;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=oS(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rl||e.mapping===fc?(this._cubemapMaterial===null&&(this._cubemapMaterial=uS()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lS()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nN(),this._integrationMaterial=iN());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/aT);for(let a=0;a<=i;a++){const o=Kd.lodToRoughness(a,i);if(a>i-JL)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(sT*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rN());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function oS(n,e,t){return new R0(n,{minFilter:$s,generateMipmaps:e,type:$r,colorSpace:Xd,depthBuffer:t})}function Tc(n,e,t){return new ga({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:wi,blending:fl,depthTest:!1,depthWrite:!1})}function nN(){return Tc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sT}u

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
	`)}function iN(){return Tc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:aT}},`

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
	`)}function rN(){return Tc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${QL}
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
	`)}function lS(){return Tc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uS(){return Tc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sN(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===pp||h===mp)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const x=new R0(_.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,_=h===pp||h===mp,x=h===Rl||h===fc;if(_||x){let m=t.get(f);const p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Kd(n)),m=_?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const g=f.image;return _&&g&&g.height>0||x&&g&&l(g)?(i===null&&(i=new Kd(n)),m=_?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",c),m.texture):null}}}return f}function o(f,h){return h===pp?f.mapping=Rl:h===mp&&(f.mapping=fc),f}function l(f){let h=0;const _=6;for(let x=0;x<_;x++)f[x]!==void 0&&h++;return h===_}function u(f){const h=f.target;h.removeEventListener("dispose",u);const _=e.get(h);_!==void 0&&(e.delete(h),_.dispose())}function c(f){const h=f.target;h.removeEventListener("dispose",c);const _=t.get(h);_!==void 0&&(t.delete(h),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function aN(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&td("WebGLRenderer: "+i+" extension not supported."),r}}}function oN(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const x=s.get(_);x&&(e.remove(x),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function c(_){const x=_.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(_){const x=_.index,m=_.attributes.position;let p=0;if(m===void 0)return;const g=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?K1:j1,y=new S(Math.ceil(g/3)*6,1),E=y.array;if(x!==null){const v=x.array;p=x.version;for(let M=0,L=0;M<g;M+=3){const R=v[M+0],I=v[M+1],U=v[M+2];E[L++]=R,E[L++]=I,E[L++]=I,E[L++]=U,E[L++]=U,E[L++]=R}}else{p=m.version;for(let v=0,M=0;v<g;v+=3){const L=v+0,R=v+1,I=v+2;E[M++]=L,E[M++]=R,E[M++]=R,E[M++]=I,E[M++]=I,E[M++]=L}}y.version=p;const w=s.get(_);w&&e.remove(w),s.set(_,y)}function f(_){const x=s.get(_);if(x){const m=_.index;m!==null&&x.version<m.version&&d(_)}else d(_);return s.get(_)}function h(){for(const _ in r){const x=r[_].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:f,dispose:h}}function lN(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function u(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*a,h),t.update(f,i,h))}function c(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let x=0;for(let m=0;m<h;m++)x+=f[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function uN(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:vt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cN(n,e,t){const i=new WeakMap,r=new Qt;function s(a,o,l){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let R=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var h=R;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;_===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let E=o.attributes.position.count*y,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*w*4*d),M=new $1(v,E,w,d);M.type=kr,M.needsUpdate=!0;const L=y*4;for(let I=0;I<d;I++){const U=p[I],W=g[I],D=S[I],H=E*w*4*I;for(let Y=0;Y<U.count;Y++){const O=Y*L;_===!0&&(r.fromBufferAttribute(U,Y),v[H+O+0]=r.x,v[H+O+1]=r.y,v[H+O+2]=r.z,v[H+O+3]=0),x===!0&&(r.fromBufferAttribute(W,Y),v[H+O+4]=r.x,v[H+O+5]=r.y,v[H+O+6]=r.z,v[H+O+7]=0),m===!0&&(r.fromBufferAttribute(D,Y),v[H+O+8]=r.x,v[H+O+9]=r.y,v[H+O+10]=r.z,v[H+O+11]=D.itemSize===4?r.w:1)}}f={count:d,texture:M,size:new ht(E,w)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<u.length;m++)_+=u[m];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function fN(n,e,t,i,r){let s=new WeakMap;function a(u){const c=r.render.frame,d=u.geometry,f=e.get(u,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const h=u.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const dN={[R1]:"LINEAR_TONE_MAPPING",[C1]:"REINHARD_TONE_MAPPING",[b1]:"CINEON_TONE_MAPPING",[P1]:"ACES_FILMIC_TONE_MAPPING",[N1]:"AGX_TONE_MAPPING",[D1]:"NEUTRAL_TONE_MAPPING",[L1]:"CUSTOM_TONE_MAPPING"};function hN(n,e,t,i,r,s){const a=new Vr(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const c=new mo;c.setAttribute("position",new ps([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ps([0,2,0,0,2,0],2));const d=new a3({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ma(c,d),h=new nT(-1,1,1,-1,0,1);let _=null,x=null,m=!1,p,g=null,S=[],y=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let v=0;v<S.length;v++){const M=S[v];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){S=E,y=S.length>0&&S[0].isRenderPass===!0;const w=a.width,v=a.height;S.length>0&&o===null&&(o=new Vr(w,v,{type:$r,depthBuffer:!1,stencilBuffer:!1}),l=new Vr(w,v,{type:$r,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&S.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&u===null&&(u=new bl(w,v),s===!0&&(u.format=Ys,u.type=Cl)),a.dispose(),a.depthTexture=M?u:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<S.length;L++){const R=S[L];R.setSize&&R.setSize(w,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,w){if(m||E.toneMapping===ds&&S.length===0)return!1;if(g=w,w!==null){const v=w.width,M=w.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=ds,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=p,m=!0;let v=a,M=o;for(let L=0;L<S.length;L++){const R=S[L];R.enabled!==!1&&(R.render(E,M,v,w),R.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(_!==E.outputColorSpace||x!==E.toneMapping){_=E.outputColorSpace,x=E.toneMapping,d.defines={},st.getTransfer(_)===Tt&&(d.defines.SRGB_TRANSFER="");const L=dN[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(g),E.render(f,h),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const oT=new Zn,lT=new bl(1,1),uT=new Q1(1),cT=new $1,fT=new FP,dT=new Z1,cS=[],fS=[],dS=new Float32Array(16),hS=new Float32Array(9),pS=new Float32Array(4);function Fl(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=cS[r];if(s===void 0&&(s=new Float32Array(r),cS[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Th(n,e){let t=fS[e];t===void 0&&(t=new Int32Array(e),fS[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pN(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function gN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function _N(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function vN(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;pS.set(i),n.uniformMatrix2fv(this.addr,!1,pS),En(t,i)}}function xN(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;hS.set(i),n.uniformMatrix3fv(this.addr,!1,hS),En(t,i)}}function SN(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;dS.set(i),n.uniformMatrix4fv(this.addr,!1,dS),En(t,i)}}function yN(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function MN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function EN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function TN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function wN(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function AN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function RN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function CN(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function wh(n){return n.version===0&&(n.compareFunction=W1,n.needsUpdate=!0),n}function bN(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=wh(lT):s=oT,t.setTexture2D(e||s,r)}function PN(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fT,r)}function LN(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=wh(uT):s=dT,t.setTextureCube(e||s,r)}function NN(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cT,r)}function DN(n){switch(n){case 5126:return pN;case 35664:return mN;case 35665:return gN;case 35666:return _N;case 35674:return vN;case 35675:return xN;case 35676:return SN;case 5124:case 35670:return yN;case 35667:case 35671:return MN;case 35668:case 35672:return EN;case 35669:case 35673:return TN;case 5125:return wN;case 36294:return AN;case 36295:return RN;case 36296:return CN;case 35678:case 36198:case 36298:case 36306:case 35682:return bN;case 35679:case 36299:case 36307:return PN;case 35680:case 36300:case 36308:case 36293:return LN;case 36289:case 36303:case 36311:case 36292:return NN}}function IN(n,e){n.uniform1fv(this.addr,e)}function UN(n,e){const t=Fl(e,this.size,2);n.uniform2fv(this.addr,t)}function FN(n,e){const t=Fl(e,this.size,3);n.uniform3fv(this.addr,t)}function ON(n,e){const t=Fl(e,this.size,4);n.uniform4fv(this.addr,t)}function kN(n,e){const t=Fl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function BN(n,e){const t=Fl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zN(n,e){const t=Fl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function HN(n,e){n.uniform1iv(this.addr,e)}function GN(n,e){n.uniform2iv(this.addr,e)}function VN(n,e){n.uniform3iv(this.addr,e)}function WN(n,e){n.uniform4iv(this.addr,e)}function XN(n,e){n.uniform1uiv(this.addr,e)}function $N(n,e){n.uniform2uiv(this.addr,e)}function YN(n,e){n.uniform3uiv(this.addr,e)}function qN(n,e){n.uniform4uiv(this.addr,e)}function jN(n,e,t){const i=this.cache,r=e.length,s=Th(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=wh(lT):a=oT;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function KN(n,e,t){const i=this.cache,r=e.length,s=Th(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||fT,s[a])}function ZN(n,e,t){const i=this.cache,r=e.length,s=Th(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wh(uT):a=dT;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function QN(n,e,t){const i=this.cache,r=e.length,s=Th(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||cT,s[a])}function JN(n){switch(n){case 5126:return IN;case 35664:return UN;case 35665:return FN;case 35666:return ON;case 35674:return kN;case 35675:return BN;case 35676:return zN;case 5124:case 35670:return HN;case 35667:case 35671:return GN;case 35668:case 35672:return VN;case 35669:case 35673:return WN;case 5125:return XN;case 36294:return $N;case 36295:return YN;case 36296:return qN;case 35678:case 36198:case 36298:case 36306:case 35682:return jN;case 35679:case 36299:case 36307:return KN;case 35680:case 36300:case 36308:case 36293:return ZN;case 36289:case 36303:case 36311:case 36292:return QN}}class eD{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=DN(t.type)}}class tD{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=JN(t.type)}}class nD{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const zp=/(\w+)(\])?(\[|\.)?/g;function mS(n,e){n.seq.push(e),n.map[e.id]=e}function iD(n,e,t){const i=n.name,r=i.length;for(zp.lastIndex=0;;){const s=zp.exec(i),a=zp.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){mS(t,u===void 0?new eD(o,n,e):new tD(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new nD(o),mS(t,d)),t=d}}}class nd{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);iD(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function gS(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const rD=37297;let sD=0;function aD(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const _S=new Xe;function oD(n){st._getMatrix(_S,st.workingColorSpace,n);const e=`mat3( ${_S.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case $d:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vS(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+aD(n.getShaderSource(e),o)}else return s}function lD(n,e){const t=oD(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const uD={[R1]:"Linear",[C1]:"Reinhard",[b1]:"Cineon",[P1]:"ACESFilmic",[N1]:"AgX",[D1]:"Neutral",[L1]:"Custom"};function cD(n,e){const t=uD[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rf=new J;function fD(){st.getLuminanceCoefficients(Rf);const n=Rf.x.toFixed(4),e=Rf.y.toFixed(4),t=Rf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dD(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(du).join(`
`)}function hD(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pD(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function du(n){return n!==""}function xS(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function SS(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mD=/^[ \t]*#include +<([\w\d./]+)>/gm;function jg(n){return n.replace(mD,gD)}function gD(n,e){const t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jg(t)}const _D=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yS(n){return n.replace(_D,vD)}function vD(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function MS(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const xD={[Kf]:"SHADOWMAP_TYPE_PCF",[fu]:"SHADOWMAP_TYPE_VSM"};function SD(n){return xD[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yD={[fc]:"ENVMAP_MODE_REFRACTION"};function MD(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yD[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ED={[A1]:"ENVMAP_BLENDING_MULTIPLY",[fP]:"ENVMAP_BLENDING_MIX",[dP]:"ENVMAP_BLENDING_ADD"};function TD(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ED[n.combine]||"ENVMAP_BLENDING_NONE"}function wD(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=SD(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=MD(t),d=TD(t),f=dD(t),h=hD(s),_=r.createProgram();let x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(du).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(du).join(`
`),m.length>0&&(m+=`
`)):(x=[MS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(du).join(`
`),m=[MS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?qe.tonemapping_pars_fragment:"",t.toneMapping!==ds?cD("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,lD("linearToOutputTexel",t.outputColorSpace),fD(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(du).join(`
`)),a=jg(a),a=xS(a,t),a=SS(a,t),o=jg(o),o=xS(o,t),o=SS(o,t),a=yS(a),o=yS(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===kx?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const g=p+x+a,S=p+m+o,y=gS(r,r.VERTEX_SHADER,g),E=gS(r,r.FRAGMENT_SHADER,S);r.attachShader(_,y),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(R){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",U=r.getShaderInfoLog(y)||"",W=r.getShaderInfoLog(E)||"",D=I.trim(),H=U.trim(),Y=W.trim();let O=!0,z=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,y,E);else{const k=vS(r,y,"vertex"),b=vS(r,E,"fragment");vt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+k+`
`+b)}else D!==""?Ve("WebGLProgram: Program Info Log:",D):(H===""||Y==="")&&(z=!1);z&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:H,prefix:x},fragmentShader:{log:Y,prefix:m}})}r.deleteShader(y),r.deleteShader(E),v=new nd(r,_),M=pD(r,_)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(_,rD)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sD++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=E,this}let AD=0;class RD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new CD(e),t.set(e,i)),i}}class CD{constructor(e){this.id=AD++,this.code=e,this.usedTimes=0}}function bD(n){return n===oo||n===Vd||n===Wd}function PD(n,e,t,i,r,s){const a=new Y1,o=new RD,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,M,L,R,I,U){const W=R.fog,D=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||H,Y),z=f[v.type];let k=i.precision;v.precision!==null&&(k=i.getMaxPrecision(v.precision),k!==v.precision&&Ve("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));const b=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=b!==void 0?b.length:0;let ce=0;D.morphAttributes.position!==void 0&&(ce=1),D.morphAttributes.normal!==void 0&&(ce=2),D.morphAttributes.color!==void 0&&(ce=3);let Ue,q,ue,ye;if(z){const ie=Dr[z];Ue=ie.vertexShader,q=ie.fragmentShader}else{Ue=v.vertexShader,q=v.fragmentShader;const ie=o.getVertexShaderStage(v),Re=o.getFragmentShaderStage(v);o.update(v,ie,Re),ue=ie.id,ye=Re.id}const we=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),ke=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,be=!!v.map,We=!!v.matcap,Fe=!!O,ze=Fe&&O.isPMREMTexture===!0,pt=!!v.aoMap,ut=!!v.lightMap,Z=!!v.bumpMap&&v.wireframe===!1,Je=!!v.normalMap,on=!!v.displacementMap,Rt=!!v.emissiveMap,rt=!!v.metalnessMap,Yt=!!v.roughnessMap,tn=v.anisotropy>0,B=v.clearcoat>0,gt=v.diffuseRoughness>0,ct=v.dispersion>0,Ge=v.retroreflectivity>0,me=v.iridescence>0,mt=v.sheen>0,Oe=v.transmission>0,He=tn&&!!v.anisotropyMap,P=B&&!!v.clearcoatMap,T=B&&!!v.clearcoatNormalMap,V=B&&!!v.clearcoatRoughnessMap,ae=gt&&!!v.diffuseRoughnessMap,re=me&&!!v.iridescenceMap,he=me&&!!v.iridescenceThicknessMap,Se=mt&&!!v.sheenColorMap,X=mt&&!!v.sheenRoughnessMap,te=!!v.specularMap,fe=!!v.specularColorMap,N=!!v.specularIntensityMap,ee=Oe&&!!v.transmissionMap,Q=Oe&&!!v.thicknessMap,ge=!!v.gradientMap,le=!!v.alphaMap,_e=v.alphaTest>0,oe=!!v.alphaHash,ve=!!v.extensions;let se=ds;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(se=n.toneMapping);const ne=ze?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Me={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Ue,fragmentShader:q,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:ke,instancingColor:ke&&I.instanceColor!==null,instancingMorph:ke&&I.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:be,matcap:We,envMap:Fe,envMapMode:Fe&&O.mapping,envMapPMREM:ze,envMapMaxLod:ze?ne.length-1:null,envMapSize:ze?ne[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Z,normalMap:Je,displacementMap:on,emissiveMap:Rt,normalMapObjectSpace:Je&&v.normalMapType===mP,normalMapTangentSpace:Je&&v.normalMapType===Ox,packedNormalMap:Je&&v.normalMapType===Ox&&bD(v.normalMap.format),metalnessMap:rt,roughnessMap:Yt,anisotropy:tn,anisotropyMap:He,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:gt,diffuseRoughnessMap:ae,dispersion:ct,retroreflection:Ge,iridescence:me,iridescenceMap:re,iridescenceThicknessMap:he,sheen:mt,sheenColorMap:Se,sheenRoughnessMap:X,specularMap:te,specularColorMap:fe,specularIntensityMap:N,transmission:Oe,transmissionMap:ee,thicknessMap:Q,gradientMap:ge,opaque:v.transparent===!1&&v.blending===Du&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:_e,alphaHash:oe,combine:v.combine,mapUv:be&&h(v.map.channel),aoMapUv:pt&&h(v.aoMap.channel),lightMapUv:ut&&h(v.lightMap.channel),bumpMapUv:Z&&h(v.bumpMap.channel),normalMapUv:Je&&h(v.normalMap.channel),displacementMapUv:on&&h(v.displacementMap.channel),emissiveMapUv:Rt&&h(v.emissiveMap.channel),metalnessMapUv:rt&&h(v.metalnessMap.channel),roughnessMapUv:Yt&&h(v.roughnessMap.channel),anisotropyMapUv:He&&h(v.anisotropyMap.channel),clearcoatMapUv:P&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:X&&h(v.sheenRoughnessMap.channel),specularMapUv:te&&h(v.specularMap.channel),specularColorMapUv:fe&&h(v.specularColorMap.channel),specularIntensityMapUv:N&&h(v.specularIntensityMap.channel),transmissionMapUv:ee&&h(v.transmissionMap.channel),thicknessMapUv:Q&&h(v.thicknessMap.channel),alphaMapUv:le&&h(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Je||tn),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(be||le),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Je===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:be&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:Rt&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ss,flipSided:v.side===wi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ve&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&v.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function x(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(M,v),p(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function g(v){const M=f[v.type];let L;if(M){const R=Dr[M];L=i3.clone(R.uniforms)}else L=v.uniforms;return L}function S(v,M){let L=c.get(M);return L!==void 0?++L.usedTimes:(L=new wD(n,M,v,r),u.push(L),c.set(M,L)),L}function y(v){if(--v.usedTimes===0){const M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:g,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:w}}function LD(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ND(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ES(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function TS(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,_,x,m,p){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:h,material:_,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},n[e]=g):(g.id=f.id,g.object=f,g.geometry=h,g.material=_,g.materialVariant=a(f),g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=m,g.group=p),e++,g}function l(f,h,_,x,m,p,g){g.reversedDepth===!0&&(m=-m);const S=o(f,h,_,x,m,p);_.transmission>0?i.push(S):_.transparent===!0?r.push(S):t.push(S)}function u(f,h,_,x,m,p){const g=o(f,h,_,x,m,p);_.transmission>0?i.unshift(g):_.transparent===!0?r.unshift(g):t.unshift(g)}function c(f,h){t.length>1&&t.sort(f||ND),i.length>1&&i.sort(h||ES),r.length>1&&r.sort(h||ES)}function d(){for(let f=e,h=n.length;f<h;f++){const _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function DD(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new TS,n.set(i,[a])):r>=s.length?(a=new TS,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ID(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new yt};break;case"SpotLight":t={position:new J,direction:new J,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function UD(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let FD=0;function OD(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kD(n){const e=new ID,t=UD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new J);const r=new J,s=new an,a=new an;function o(u){let c=0,d=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let h=0,_=0,x=0,m=0,p=0,g=0,S=0,y=0,E=0,w=0,v=0,M=0,L=0,R=0;u.sort(OD);for(let U=0,W=u.length;U<W;U++){const D=u[U],H=D.color,Y=D.intensity,O=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===oo?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=H.r*Y,d+=H.g*Y,f+=H.b*Y;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],Y);R++}else if(D.isSunLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const b=D.shadow,K=t.get(D);K.shadowIntensity=b.intensity,K.shadowBias=b.bias,K.shadowNormalBias=b.normalBias,K.shadowRadius=b.radius,K.shadowMapSize.copy(b.mapSize).multiply(b.getFrameExtents()),i.sunShadow[_]=K,i.sunShadowMap[_]=z;const ce=b.getViewportCount();for(let Ue=0;Ue<ce;Ue++)i.sunShadowMatrix[x+Ue]=b.getMatrix(Ue),i.sunShadowCascade[x+Ue]=b._cascadeData[Ue];x+=ce,_++}i.sun[h]=k,h++}else if(D.isDirectionalLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const b=D.shadow,K=t.get(D);K.shadowIntensity=b.intensity,K.shadowBias=b.bias,K.shadowNormalBias=b.normalBias,K.shadowRadius=b.radius,K.shadowMapSize=b.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=D.shadow.matrix,E++}i.directional[m]=k,m++}else if(D.isSpotLight){const k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(H).multiplyScalar(Y),k.distance=O,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[g]=k;const b=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,b.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[g]=b.matrix,D.castShadow){const K=t.get(D);K.shadowIntensity=b.intensity,K.shadowBias=b.bias,K.shadowNormalBias=b.normalBias,K.shadowRadius=b.radius,K.shadowMapSize=b.mapSize,i.spotShadow[g]=K,i.spotShadowMap[g]=z,v++}g++}else if(D.isRectAreaLight){const k=e.get(D);k.color.copy(H).multiplyScalar(Y),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=k,S++}else if(D.isPointLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const b=D.shadow,K=t.get(D);K.shadowIntensity=b.intensity,K.shadowBias=b.bias,K.shadowNormalBias=b.normalBias,K.shadowRadius=b.radius,K.shadowMapSize=b.mapSize,K.shadowCameraNear=b.camera.near,K.shadowCameraFar=b.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=D.shadow.matrix,w++}i.point[p]=k,p++}else if(D.isHemisphereLight){const k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(Y),k.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[y]=k,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=f;const I=i.hash;(I.sunLength!==h||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==g||I.rectAreaLength!==S||I.hemiLength!==y||I.numSunShadows!==_||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==M||I.numLightProbes!==R)&&(i.sun.length=h,i.directional.length=m,i.spot.length=g,i.rectArea.length=S,i.point.length=p,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,I.sunLength=h,I.directionalLength=m,I.pointLength=p,I.spotLength=g,I.rectAreaLength=S,I.hemiLength=y,I.numSunShadows=_,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=M,I.numLightProbes=R,i.version=FD++)}function l(u,c){let d=0,f=0,h=0,_=0,x=0,m=0;const p=c.matrixWorldInverse;for(let g=0,S=u.length;g<S;g++){const y=u[g];if(y.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(y.isSpotLight){const E=i.spot[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),_++}else if(y.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){const E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function wS(n){const e=new kD(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function BD(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new wS(n),e.set(r,[o])):s>=a.length?(o=new wS(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const zD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HD=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,GD=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],VD=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],AS=new an,Jl=new J,Hp=new J;function WD(n,e,t){let i=new jd;const r=new ht,s=new ht,a=new Qt,o=new o3,l=new l3,u={},c=t.maxTextureSize,d={[ao]:wi,[wi]:ao,[ss]:ss},f=new ga({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:zD,fragmentShader:HD}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const _=new mo;_.setAttribute("position",new Za(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ma(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kf;let p=this.type;this.render=function(w,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===$b&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kf);const L=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(fl),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const W=p!==this.type;W&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=w.length;D<H;D++){const Y=w[D],O=Y.shadow;if(O===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const z=O.getFrameExtents();r.multiply(z),s.copy(O.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/z.x),r.x=s.x*z.x,O.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/z.y),r.y=s.y*z.y,O.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||W===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===fu){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vr(r.x,r.y,{format:oo,type:$r,minFilter:li,magFilter:li,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new bl(r.x,r.y,kr),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=pa,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=In,O.map.depthTexture.magFilter=In}else Y.isPointLight?(O.map=new R0(r.x),O.map.depthTexture=new Q1(r.x,Xr)):(O.map=new Vr(r.x,r.y),O.map.depthTexture=new bl(r.x,r.y,Xr)),O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=pa,this.type===Kf?(O.map.depthTexture.compareFunction=k?V1:G1,O.map.depthTexture.minFilter=li,O.map.depthTexture.magFilter=li):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=In,O.map.depthTexture.magFilter=In);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const b=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Y.isPointLight!==!0&&O.updateMatrices(Y,M);const K=O.camera.layers.mask&4294967294?O.camera.layers:M.layers;for(let ce=0;ce<b;ce++){const Ue=O.getCamera(ce);if(Y.isPointLight){const q=O.camera,ue=O.matrix,ye=Y.distance||q.far;ye!==q.far&&(q.far=ye,q.updateProjectionMatrix()),Jl.setFromMatrixPosition(Y.matrixWorld),q.position.copy(Jl),Hp.copy(q.position),Hp.add(GD[ce]),q.up.copy(VD[ce]),q.lookAt(Hp),q.updateMatrixWorld(),ue.makeTranslation(-Jl.x,-Jl.y,-Jl.z),AS.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(AS,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(O.map),n.clear());const q=O.getViewport(ce);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),U.viewport(a)}i=O.getFrustum(ce),y(v,M,Ue,Y,K,this.type)}O.isPointLightShadow!==!0&&this.type===fu&&g(O,M),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,I)};function g(w,v){const M=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vr(r.x,r.y,{format:oo,type:$r}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,M,f,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,M,h,x,null)}function S(w,v,M,L){let R=null;const I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const U=R.uuid,W=v.uuid;let D=u[U];D===void 0&&(D={},u[U]=D);let H=D[W];H===void 0&&(H=R.clone(),D[W]=H,v.addEventListener("dispose",E)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,L===fu?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=M}return R}function y(w,v,M,L,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===fu)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const D=e.update(w),H=w.material;if(Array.isArray(H)){const Y=D.groups;for(let O=0,z=Y.length;O<z;O++){const k=Y[O],b=H[k.materialIndex];if(b&&b.visible){const K=S(w,b,L,I);w.onBeforeShadow(n,w,v,M,D,K,k),n.renderBufferDirect(M,null,D,K,w,k),w.onAfterShadow(n,w,v,M,D,K,k)}}}else if(H.visible){const Y=S(w,H,L,I);w.onBeforeShadow(n,w,v,M,D,Y,null),n.renderBufferDirect(M,null,D,Y,w,null),w.onAfterShadow(n,w,v,M,D,Y,null)}}const W=w.children;for(let D=0,H=W.length;D<H;D++)y(W[D],v,M,L,R,I)}function E(w){w.target.removeEventListener("dispose",E);for(const M in u){const L=u[M],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function XD(n,e){function t(){let N=!1;const ee=new Qt;let Q=null;const ge=new Qt(0,0,0,0);return{setMask:function(le){Q!==le&&!N&&(n.colorMask(le,le,le,le),Q=le)},setLocked:function(le){N=le},setClear:function(le,_e,oe,ve,se){se===!0&&(le*=ve,_e*=ve,oe*=ve),ee.set(le,_e,oe,ve),ge.equals(ee)===!1&&(n.clearColor(le,_e,oe,ve),ge.copy(ee))},reset:function(){N=!1,Q=null,ge.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,Q=null,ge=null,le=null;return{setReversed:function(_e){if(ee!==_e){const oe=e.get("EXT_clip_control");_e?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),ee=_e;const ve=le;le=null,this.setClear(ve)}},getReversed:function(){return ee},setTest:function(_e){_e?xe(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(_e){Q!==_e&&!N&&(n.depthMask(_e),Q=_e)},setFunc:function(_e){if(ee&&(_e=AP[_e]),ge!==_e){switch(_e){case lg:n.depthFunc(n.NEVER);break;case ug:n.depthFunc(n.ALWAYS);break;case cg:n.depthFunc(n.LESS);break;case cc:n.depthFunc(n.LEQUAL);break;case fg:n.depthFunc(n.EQUAL);break;case dg:n.depthFunc(n.GEQUAL);break;case hg:n.depthFunc(n.GREATER);break;case pg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=_e}},setLocked:function(_e){N=_e},setClear:function(_e){le!==_e&&(le=_e,ee&&(_e=1-_e),n.clearDepth(_e))},reset:function(){N=!1,Q=null,ge=null,le=null,ee=!1}}}function r(){let N=!1,ee=null,Q=null,ge=null,le=null,_e=null,oe=null,ve=null,se=null;return{setTest:function(ne){N||(ne?xe(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!N&&(n.stencilMask(ne),ee=ne)},setFunc:function(ne,Me,ie){(Q!==ne||ge!==Me||le!==ie)&&(n.stencilFunc(ne,Me,ie),Q=ne,ge=Me,le=ie)},setOp:function(ne,Me,ie){(_e!==ne||oe!==Me||ve!==ie)&&(n.stencilOp(ne,Me,ie),_e=ne,oe=Me,ve=ie)},setLocked:function(ne){N=ne},setClear:function(ne){se!==ne&&(n.clearStencil(ne),se=ne)},reset:function(){N=!1,ee=null,Q=null,ge=null,le=null,_e=null,oe=null,ve=null,se=null}}}const s=new t,a=new i,o=new r;let l={};const u=new WeakMap;let c={},d={},f={},h=new WeakMap,_=[],x=null,m=!1,p=null,g=null,S=null,y=null,E=null,w=null,v=null,M=new yt(0,0,0),L=0,R=!1,I=null,U=null,W=null,D=null,H=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=z>=2);let b=null,K={};const ce=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),q=new Qt().fromArray(ce),ue=new Qt().fromArray(Ue);function ye(N,ee,Q,ge){const le=new Uint8Array(4),_e=n.createTexture();n.bindTexture(N,_e),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let oe=0;oe<Q;oe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(ee+oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return _e}const we={};we[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),a.setFunc(cc),Z(!1),Je(Dx),xe(n.CULL_FACE),pt(fl);function xe(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function ke(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Mt(N,ee){return f[N]!==ee?(n.bindFramebuffer(N,ee),f[N]=ee,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ee),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function be(N,ee){let Q=_,ge=!1;if(N){Q=h.get(ee),Q===void 0&&(Q=[],h.set(ee,Q));const le=N.textures;if(Q.length!==le.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,oe=le.length;_e<oe;_e++)Q[_e]=n.COLOR_ATTACHMENT0+_e;Q.length=le.length,ge=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ge=!0);ge&&n.drawBuffers(Q)}function We(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Fe={[Fo]:n.FUNC_ADD,[qb]:n.FUNC_SUBTRACT,[jb]:n.FUNC_REVERSE_SUBTRACT};Fe[Kb]=n.MIN,Fe[Zb]=n.MAX;const ze={[Qb]:n.ZERO,[Jb]:n.ONE,[eP]:n.SRC_COLOR,[T1]:n.SRC_ALPHA,[aP]:n.SRC_ALPHA_SATURATE,[rP]:n.DST_COLOR,[nP]:n.DST_ALPHA,[tP]:n.ONE_MINUS_SRC_COLOR,[w1]:n.ONE_MINUS_SRC_ALPHA,[sP]:n.ONE_MINUS_DST_COLOR,[iP]:n.ONE_MINUS_DST_ALPHA,[oP]:n.CONSTANT_COLOR,[lP]:n.ONE_MINUS_CONSTANT_COLOR,[uP]:n.CONSTANT_ALPHA,[cP]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(N,ee,Q,ge,le,_e,oe,ve,se,ne){if(N===fl){m===!0&&(ke(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),N!==Yb){if(N!==p||ne!==R){if((g!==Fo||E!==Fo)&&(n.blendEquation(n.FUNC_ADD),g=Fo,E=Fo),ne)switch(N){case Du:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ix:n.blendFunc(n.ONE,n.ONE);break;case Ux:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fx:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:vt("WebGLState: Invalid blending: ",N);break}else switch(N){case Du:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ix:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ux:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fx:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",N);break}S=null,y=null,w=null,v=null,M.set(0,0,0),L=0,p=N,R=ne}return}le=le||ee,_e=_e||Q,oe=oe||ge,(ee!==g||le!==E)&&(n.blendEquationSeparate(Fe[ee],Fe[le]),g=ee,E=le),(Q!==S||ge!==y||_e!==w||oe!==v)&&(n.blendFuncSeparate(ze[Q],ze[ge],ze[_e],ze[oe]),S=Q,y=ge,w=_e,v=oe),(ve.equals(M)===!1||se!==L)&&(n.blendColor(ve.r,ve.g,ve.b,se),M.copy(ve),L=se),p=N,R=!1}function ut(N,ee){N.side===ss?ke(n.CULL_FACE):xe(n.CULL_FACE);let Q=N.side===wi;ee&&(Q=!Q),Z(Q),N.blending===Du&&N.transparent===!1?pt(fl):pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const ge=N.stencilWrite;o.setTest(ge),ge&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(N){I!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),I=N)}function Je(N){N!==Wb?(xe(n.CULL_FACE),N!==U&&(N===Dx?n.cullFace(n.BACK):N===Xb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),U=N}function on(N){N!==W&&(O&&n.lineWidth(N),W=N)}function Rt(N,ee,Q){N?(xe(n.POLYGON_OFFSET_FILL),(D!==ee||H!==Q)&&(D=ee,H=Q,a.getReversed()&&(ee=-ee,Q=-Q),n.polygonOffset(ee,Q))):ke(n.POLYGON_OFFSET_FILL)}function rt(N){N?xe(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function Yt(N){N===void 0&&(N=n.TEXTURE0+Y-1),b!==N&&(n.activeTexture(N),b=N)}function tn(N,ee,Q){Q===void 0&&(b===null?Q=n.TEXTURE0+Y-1:Q=b);let ge=K[Q];ge===void 0&&(ge={type:void 0,texture:void 0},K[Q]=ge),(ge.type!==N||ge.texture!==ee)&&(b!==Q&&(n.activeTexture(Q),b=Q),n.bindTexture(N,ee||we[N]),ge.type=N,ge.texture=ee)}function B(){const N=K[b];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function gt(){try{n.compressedTexImage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function Ge(){try{n.texSubImage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function me(){try{n.texSubImage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function He(){try{n.texStorage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function P(){try{n.texStorage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function T(){try{n.texImage2D(...arguments)}catch(N){vt("WebGLState:",N)}}function V(){try{n.texImage3D(...arguments)}catch(N){vt("WebGLState:",N)}}function ae(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function re(N,ee){d[N]!==ee&&(n.pixelStorei(N,ee),d[N]=ee)}function he(N){q.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function Se(N){ue.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function X(N,ee){let Q=u.get(ee);Q===void 0&&(Q=new WeakMap,u.set(ee,Q));let ge=Q.get(N);ge===void 0&&(ge=n.getUniformBlockIndex(ee,N.name),n.uniformBlockBinding(ee,ge,ge),Q.set(N,ge))}function te(N,ee,Q){const le=u.get(ee).get(N);l[le]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,Q),l[le]=Q)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},b=null,K={},f={},l={},h=new WeakMap,_=[],x=null,m=!1,p=null,g=null,S=null,y=null,E=null,w=null,v=null,M=new yt(0,0,0),L=0,R=!1,I=null,U=null,W=null,D=null,H=null,q.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:ke,bindFramebuffer:Mt,drawBuffers:be,useProgram:We,setBlending:pt,setMaterial:ut,setFlipSided:Z,setCullFace:Je,setLineWidth:on,setPolygonOffset:Rt,setScissorTest:rt,activeTexture:Yt,bindTexture:tn,unbindTexture:B,compressedTexImage2D:gt,compressedTexImage3D:ct,texImage2D:T,texImage3D:V,pixelStorei:re,getParameter:ae,updateUBOMapping:X,uniformBlockBinding:te,texStorage2D:He,texStorage3D:P,texSubImage2D:Ge,texSubImage3D:me,compressedTexSubImage2D:mt,compressedTexSubImage3D:Oe,scissor:he,viewport:Se,reset:fe}}function $D(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ht,c=new WeakMap,d=new Set;let f;const h=new WeakMap,_=new Set,x=new FinalizationRegistry(P=>_.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return m?new OffscreenCanvas(P,T):qd("canvas")}function g(P,T,V){let ae=1;const re=He(P);if((re.width>V||re.height>V)&&(ae=V/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const he=Math.floor(ae*re.width),Se=Math.floor(ae*re.height);f===void 0&&(f=p(he,Se));const X=T?p(he,Se):f;return X.width=he,X.height=Se,X.getContext("2d").drawImage(P,0,0,he,Se),Ve("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+he+"x"+Se+")."),X}else return"data"in P&&Ve("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function S(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,V,ae,re,he=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se;ae&&(Se=e.get("EXT_texture_norm16"),Se||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===n.RED&&(V===n.FLOAT&&(X=n.R32F),V===n.HALF_FLOAT&&(X=n.R16F),V===n.UNSIGNED_BYTE&&(X=n.R8),V===n.UNSIGNED_SHORT&&Se&&(X=Se.R16_EXT),V===n.SHORT&&Se&&(X=Se.R16_SNORM_EXT)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.R8UI),V===n.UNSIGNED_SHORT&&(X=n.R16UI),V===n.UNSIGNED_INT&&(X=n.R32UI),V===n.BYTE&&(X=n.R8I),V===n.SHORT&&(X=n.R16I),V===n.INT&&(X=n.R32I)),T===n.RG&&(V===n.FLOAT&&(X=n.RG32F),V===n.HALF_FLOAT&&(X=n.RG16F),V===n.UNSIGNED_BYTE&&(X=n.RG8),V===n.UNSIGNED_SHORT&&Se&&(X=Se.RG16_EXT),V===n.SHORT&&Se&&(X=Se.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RG8UI),V===n.UNSIGNED_SHORT&&(X=n.RG16UI),V===n.UNSIGNED_INT&&(X=n.RG32UI),V===n.BYTE&&(X=n.RG8I),V===n.SHORT&&(X=n.RG16I),V===n.INT&&(X=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RGB8UI),V===n.UNSIGNED_SHORT&&(X=n.RGB16UI),V===n.UNSIGNED_INT&&(X=n.RGB32UI),V===n.BYTE&&(X=n.RGB8I),V===n.SHORT&&(X=n.RGB16I),V===n.INT&&(X=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),V===n.UNSIGNED_INT&&(X=n.RGBA32UI),V===n.BYTE&&(X=n.RGBA8I),V===n.SHORT&&(X=n.RGBA16I),V===n.INT&&(X=n.RGBA32I)),T===n.RGB&&(V===n.UNSIGNED_SHORT&&Se&&(X=Se.RGB16_EXT),V===n.SHORT&&Se&&(X=Se.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),T===n.RGBA){const te=he?$d:st.getTransfer(re);V===n.FLOAT&&(X=n.RGBA32F),V===n.HALF_FLOAT&&(X=n.RGBA16F),V===n.UNSIGNED_BYTE&&(X=te===Tt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&Se&&(X=Se.RGBA16_EXT),V===n.SHORT&&Se&&(X=Se.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(P,T){let V;return P?T===null||T===Xr||T===Cl?V=n.DEPTH24_STENCIL8:T===kr?V=n.DEPTH32F_STENCIL8:T===dc&&(V=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xr||T===Cl?V=n.DEPTH_COMPONENT24:T===kr?V=n.DEPTH_COMPONENT32F:T===dc&&(V=n.DEPTH_COMPONENT16),V}function M(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==In&&P.minFilter!==li?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){const T=new WeakRef(P);i.get(P).__ref=T,_.add(T),x.register(P,T,T)}function R(P){const T=i.get(P).__ref;T!==void 0&&(_.delete(T),x.unregister(T))}function I(P){W(P.target)}function U(P){D(P.target)}function W(P){P.removeEventListener("dispose",I),R(P),Y(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",U),R(P),z(P)}function H(){for(const P of _){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):W(T))}_.clear(),d.clear()}function Y(P){const T=i.get(P);if(T.__webglInit===void 0)return;const V=P.source,ae=h.get(V);if(ae){const re=ae[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(P),Object.keys(ae).length===0&&h.delete(V)}i.remove(P)}function O(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const V=P.source,ae=h.get(V);delete ae[T.__cacheKey],a.memory.textures--}function z(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const V=P.depthTexture;if(V&&V.renderTarget===P&&W(V),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let he=0;he<T.__webglFramebuffer[re].length;he++)n.deleteFramebuffer(T.__webglFramebuffer[re][he]);else n.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)n.deleteFramebuffer(T.__webglFramebuffer[re]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ae=P.textures;for(let re=0,he=ae.length;re<he;re++){const Se=i.get(ae[re]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(ae[re])}i.remove(P)}let k=0;function b(){k=0}function K(){return k}function ce(P){k=P}function Ue(){const P=k;return P>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,P}function q(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ue(P,T){const V=i.get(P);if(P.isVideoTexture&&mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const ae=P.image;if(ae===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function ye(P,T){const V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ut(V,P,T);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function we(P,T){const V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ut(V,P,T);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function xe(P,T){const V=i.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}const ke={[mg]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[gg]:n.MIRRORED_REPEAT},Mt={[In]:n.NEAREST,[hP]:n.NEAREST_MIPMAP_NEAREST,[sf]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[gp]:n.LINEAR_MIPMAP_NEAREST,[$s]:n.LINEAR_MIPMAP_LINEAR},be={[_P]:n.NEVER,[W1]:n.ALWAYS,[vP]:n.LESS,[G1]:n.LEQUAL,[xP]:n.EQUAL,[V1]:n.GEQUAL,[SP]:n.GREATER,[yP]:n.NOTEQUAL};function We(P,T){if(T.type===kr&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===li||T.magFilter===gp||T.magFilter===sf||T.magFilter===$s||T.minFilter===li||T.minFilter===gp||T.minFilter===sf||T.minFilter===$s)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ke[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ke[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ke[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Mt[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Mt[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===In||T.minFilter!==sf&&T.minFilter!==$s||T.type===kr&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Fe(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),L(T));const ae=T.source;let re=h.get(ae);re===void 0&&(re={},h.set(ae,re));const he=q(T);if(he!==P.__cacheKey){re[he]===void 0&&(re[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[he].usedTimes++;const Se=re[P.__cacheKey];Se!==void 0&&(re[P.__cacheKey].usedTimes--,Se.usedTimes===0&&O(T)),P.__cacheKey=he,P.__webglTexture=re[he].texture}return V}function ze(P,T,V){return Math.floor(Math.floor(P/V)/T)}function pt(P,T,V,ae){const he=P.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,V,ae,T.data);else{he.sort((N,ee)=>N.start-ee.start);let Se=0;for(let N=1;N<he.length;N++){const ee=he[Se],Q=he[N],ge=ee.start+ee.count,le=ze(Q.start,T.width,4),_e=ze(ee.start,T.width,4);Q.start<=ge+1&&le===_e&&ze(Q.start+Q.count-1,T.width,4)===le?ee.count=Math.max(ee.count,Q.start+Q.count-ee.start):(++Se,he[Se]=Q)}he.length=Se+1;const X=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let N=0,ee=he.length;N<ee;N++){const Q=he[N],ge=Math.floor(Q.start/4),le=Math.ceil(Q.count/4),_e=ge%T.width,oe=Math.floor(ge/T.width),ve=le,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(n.TEXTURE_2D,0,_e,oe,ve,se,V,ae,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,X),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function ut(P,T,V){let ae=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ae=n.TEXTURE_3D);const re=Fe(P,T),he=T.source;t.bindTexture(ae,P.__webglTexture,n.TEXTURE0+V);const Se=i.get(he);if(he.version!==Se.__version||re===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const se=st.getPrimaries(st.workingColorSpace),ne=T.colorSpace===Os?null:st.getPrimaries(T.colorSpace),Me=T.colorSpace===Os||se===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let te=g(T.image,!1,r.maxTextureSize);te=Oe(T,te);const fe=s.convert(T.format,T.colorSpace),N=s.convert(T.type);let ee=w(T.internalFormat,fe,N,T.normalized,T.colorSpace,T.isVideoTexture);We(ae,T);let Q;const ge=T.mipmaps,le=T.isVideoTexture!==!0,_e=Se.__version===void 0||re===!0,oe=he.dataReady,ve=M(T,te);if(T.isDepthTexture)ee=v(T.format===Ys,T.type),_e&&(le?t.texStorage2D(n.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ee,te.width,te.height,0,fe,N,null));else if(T.isDataTexture)if(ge.length>0){le&&_e&&t.texStorage2D(n.TEXTURE_2D,ve,ee,ge[0].width,ge[0].height);for(let se=0,ne=ge.length;se<ne;se++)Q=ge[se],le?oe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Q.width,Q.height,fe,N,Q.data):t.texImage2D(n.TEXTURE_2D,se,ee,Q.width,Q.height,0,fe,N,Q.data);T.generateMipmaps=!1}else le?(_e&&t.texStorage2D(n.TEXTURE_2D,ve,ee,te.width,te.height),oe&&pt(T,te,fe,N)):t.texImage2D(n.TEXTURE_2D,0,ee,te.width,te.height,0,fe,N,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){le&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,ee,ge[0].width,ge[0].height,te.depth);for(let se=0,ne=ge.length;se<ne;se++)if(Q=ge[se],T.format!==Br)if(fe!==null)if(le){if(oe)if(T.layerUpdates.size>0){const Me=sS(Q.width,Q.height,T.format,T.type);for(const ie of T.layerUpdates){const Re=Q.data.subarray(ie*Me/Q.data.BYTES_PER_ELEMENT,(ie+1)*Me/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ie,Q.width,Q.height,1,fe,Re)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Q.width,Q.height,te.depth,fe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,ee,Q.width,Q.height,te.depth,0,Q.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Q.width,Q.height,te.depth,fe,N,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,ee,Q.width,Q.height,te.depth,0,fe,N,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{le&&_e&&t.texStorage2D(n.TEXTURE_2D,ve,ee,ge[0].width,ge[0].height);for(let se=0,ne=ge.length;se<ne;se++)Q=ge[se],T.format!==Br?fe!==null?le?oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Q.width,Q.height,fe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,se,ee,Q.width,Q.height,0,Q.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?oe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Q.width,Q.height,fe,N,Q.data):t.texImage2D(n.TEXTURE_2D,se,ee,Q.width,Q.height,0,fe,N,Q.data)}else if(T.isDataArrayTexture)if(le){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,ee,te.width,te.height,te.depth),oe)if(T.layerUpdates.size>0){const se=sS(te.width,te.height,T.format,T.type);for(const ne of T.layerUpdates){const Me=te.data.subarray(ne*se/te.data.BYTES_PER_ELEMENT,(ne+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,fe,N,Me)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,N,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,fe,N,te.data);else if(T.isData3DTexture)le?(_e&&t.texStorage3D(n.TEXTURE_3D,ve,ee,te.width,te.height,te.depth),oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,N,te.data)):t.texImage3D(n.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,fe,N,te.data);else if(T.isFramebufferTexture){if(_e)if(le)t.texStorage2D(n.TEXTURE_2D,ve,ee,te.width,te.height);else{let se=te.width,ne=te.height;for(let Me=0;Me<ve;Me++)t.texImage2D(n.TEXTURE_2D,Me,ee,se,ne,0,fe,N,null),se>>=1,ne>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),te.parentNode!==se){se.appendChild(te),d.add(T),se.onpaint=ne=>{const Me=ne.changedElements;for(const ie of d)Me.includes(ie.image)&&(ie.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{const Me=n.RGBA,ie=n.RGBA,Re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,ie,Re,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(le&&_e){const se=He(ge[0]);t.texStorage2D(n.TEXTURE_2D,ve,ee,se.width,se.height)}for(let se=0,ne=ge.length;se<ne;se++)Q=ge[se],le?oe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,fe,N,Q):t.texImage2D(n.TEXTURE_2D,se,ee,fe,N,Q);T.generateMipmaps=!1}else if(le){if(_e){const se=He(te);t.texStorage2D(n.TEXTURE_2D,ve,ee,se.width,se.height)}oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,N,te)}else t.texImage2D(n.TEXTURE_2D,0,ee,fe,N,te);S(T)&&T.mipmapsAutoUpdate===!0&&y(ae),Se.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Z(P,T,V){if(T.image.length!==6)return;const ae=Fe(P,T),re=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);const he=i.get(re);if(re.version!==he.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);const Se=st.getPrimaries(st.workingColorSpace),X=T.colorSpace===Os?null:st.getPrimaries(T.colorSpace),te=T.colorSpace===Os||Se===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const fe=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!fe&&!N?ee[ie]=g(T.image[ie],!0,r.maxCubemapSize):ee[ie]=N?T.image[ie].image:T.image[ie],ee[ie]=Oe(T,ee[ie]);const Q=ee[0],ge=s.convert(T.format,T.colorSpace),le=s.convert(T.type);let _e=w(T.internalFormat,ge,le,T.normalized,T.colorSpace);const oe=T.isVideoTexture!==!0,ve=he.__version===void 0||ae===!0,se=re.dataReady;let ne=M(T,Q);We(n.TEXTURE_CUBE_MAP,T);let Me;if(T.isDepthTexture){if(_e=v(T.format===Ys,T.type),ve)if(oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,Q.width,Q.height);else for(let ie=0;ie<6;ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,_e,Q.width,Q.height,0,ge,le,null)}else if(fe){oe&&ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,_e,Q.width,Q.height);for(let ie=0;ie<6;ie++){Me=ee[ie].mipmaps;for(let Re=0;Re<Me.length;Re++){const et=Me[Re];T.format!==Br?ge!==null?oe?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,et.width,et.height,ge,et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,_e,et.width,et.height,0,et.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,et.width,et.height,ge,le,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,_e,et.width,et.height,0,ge,le,et.data)}}}else{if(Me=T.mipmaps,oe&&ve){Me.length>0&&ne++;const ie=He(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,_e,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(N){oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,ge,le,ee[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,_e,ee[ie].width,ee[ie].height,0,ge,le,ee[ie].data);for(let Re=0;Re<Me.length;Re++){const $e=Me[Re].image[ie].image;oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,$e.width,$e.height,ge,le,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,_e,$e.width,$e.height,0,ge,le,$e.data)}}else{oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ge,le,ee[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,_e,ge,le,ee[ie]);for(let Re=0;Re<Me.length;Re++){const et=Me[Re];oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,ge,le,et.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,_e,ge,le,et.image[ie])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),he.__version=re.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Je(P,T,V,ae,re,he){const Se=s.convert(V.format,V.colorSpace),X=s.convert(V.type),te=w(V.internalFormat,Se,X,V.normalized,V.colorSpace),fe=i.get(T),N=i.get(V);if(N.__renderTarget=T,!fe.__hasExternalTextures){const ee=Math.max(1,T.width>>he),Q=Math.max(1,T.height>>he);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,he,te,ee,Q,T.depth,0,Se,X,null):t.texImage2D(re,he,te,ee,Q,0,Se,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,re,N.__webglTexture,0,Ge(T)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,re,N.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function on(P,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const ae=T.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,he=v(T.stencilBuffer,re),Se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(T),he,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(T),he,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,he,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,P)}else{const ae=T.textures;for(let re=0;re<ae.length;re++){const he=ae[re],Se=s.convert(he.format,he.colorSpace),X=s.convert(he.type),te=w(he.internalFormat,Se,X,he.normalized,he.colorSpace);me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(T),te,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(T),te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(P,T,V){const ae=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(T.depthTexture);re.__renderTarget=T;const he=ae?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),ae?xe(T.depthTexture,0):ue(T.depthTexture,0);const Se=re.__webglTexture,X=Ge(T),te=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,fe=T.depthTexture.format===Ys?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===pa)me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,te,Se,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,fe,te,Se,0);else if(T.depthTexture.format===Ys)me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,te,Se,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,fe,te,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(P){const T=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ae=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ae){const re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ae}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)Rt(T.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?Rt(T.__webglFramebuffer[0],P,0):Rt(T.__webglFramebuffer,P,0);else if(V){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]===void 0)T.__webglDepthbuffer[ae]=n.createRenderbuffer(),on(T.__webglDepthbuffer[ae],P,!1);else{const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),on(T.__webglDepthbuffer,P,!1);else{const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(P,T,V){const ae=i.get(P);T!==void 0&&Je(ae.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&rt(P)}function tn(P){const T=P.texture,V=i.get(P),ae=i.get(T);P.addEventListener("dispose",U),L(P);const re=P.textures,he=P.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=T.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){V.__webglFramebuffer[X]=[];for(let te=0;te<T.mipmaps.length;te++)V.__webglFramebuffer[X][te]=n.createFramebuffer()}else V.__webglFramebuffer[X]=n.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)V.__webglFramebuffer[X]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Se)for(let X=0,te=re.length;X<te;X++){const fe=i.get(re[X]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&me(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let X=0;X<re.length;X++){const te=re[X];V.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[X]);const fe=s.convert(te.format,te.colorSpace),N=s.convert(te.type),ee=w(te.internalFormat,fe,N,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),Q=Ge(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ee,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,V.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),on(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),We(n.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Je(V.__webglFramebuffer[X][te],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,te);else Je(V.__webglFramebuffer[X],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);S(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let X=0,te=re.length;X<te;X++){const fe=re[X],N=i.get(fe);let ee=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,N.__webglTexture),We(ee,fe),Je(V.__webglFramebuffer,P,fe,n.COLOR_ATTACHMENT0+X,ee,0),S(fe)&&y(ee)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(X=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,ae.__webglTexture),We(X,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Je(V.__webglFramebuffer[te],P,T,n.COLOR_ATTACHMENT0,X,te);else Je(V.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,X,0);S(T)?y(X):T.mipmaps.length>0&&n.texParameteri(X,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&rt(P)}function B(P){const T=P.textures;for(let V=0,ae=T.length;V<ae;V++){const re=T[V];if(S(re)&&re.mipmapsAutoUpdate===!0){const he=E(P),Se=i.get(re).__webglTexture;t.bindTexture(he,Se),y(he),t.unbindTexture()}}}const gt=[];function ct(P){if(P.samples>0){if(me(P)===!1){const T=P.textures,V=P.width,ae=P.height;let re=n.COLOR_BUFFER_BIT;const he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(P),X=T.length>1;if(X)for(let fe=0;fe<T.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[fe]);const N=i.get(T[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,V,ae,0,0,V,ae,re,n.NEAREST),l===!0&&(gt.length=0,gt.push(n.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&gt.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let fe=0;fe<T.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,Se.__webglColorRenderbuffer[fe]);const N=i.get(T[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ge(P){return Math.min(r.maxSamples,P.samples)}function me(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(P){const T=a.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function Oe(P,T){const V=P.colorSpace,ae=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Xd&&V!==Os&&(st.getTransfer(V)===Tt?(ae!==Br||re!==ir)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",V)),T}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Ue,this.resetTextureUnits=b,this.getTextureUnits=K,this.setTextureUnits=ce,this.setTexture2D=ue,this.setTexture2DArray=ye,this.setTexture3D=we,this.setTextureCube=xe,this.rebindTextures=Yt,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=me,this.dispose=H}function YD(n,e){function t(i,r=Os){let s;const a=st.getTransfer(r);if(i===ir)return n.UNSIGNED_BYTE;if(i===v0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===x0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===O1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===k1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===U1)return n.BYTE;if(i===F1)return n.SHORT;if(i===dc)return n.UNSIGNED_SHORT;if(i===_0)return n.INT;if(i===Xr)return n.UNSIGNED_INT;if(i===kr)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===B1)return n.ALPHA;if(i===z1)return n.RGB;if(i===Br)return n.RGBA;if(i===pa)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===H1)return n.RED;if(i===S0)return n.RED_INTEGER;if(i===oo)return n.RG;if(i===y0)return n.RG_INTEGER;if(i===M0)return n.RGBA_INTEGER;if(i===Zf||i===Qf||i===Jf||i===ed)if(a===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Zf)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ed)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Zf)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qf)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jf)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ed)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_g||i===vg||i===xg||i===Sg)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_g)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vg)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xg)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sg)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yg||i===Mg||i===Eg||i===Tg||i===wg||i===Vd||i===Ag)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yg||i===Mg)return a===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Eg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tg)return s.COMPRESSED_R11_EAC;if(i===wg)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vd)return s.COMPRESSED_RG11_EAC;if(i===Ag)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rg||i===Cg||i===bg||i===Pg||i===Lg||i===Ng||i===Dg||i===Ig||i===Ug||i===Fg||i===Og||i===kg||i===Bg||i===zg)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ng)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ig)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ug)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Og)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zg)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hg||i===Gg||i===Vg)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hg)return a===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gg)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vg)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wg||i===Xg||i===Wd||i===$g)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wg)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xg)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$g)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const qD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jD=`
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

}`;class KD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new J1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ga({vertexShader:qD,fragmentShader:jD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ma(new Ec(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZD extends po{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,d=null,f=null,h=null,_=null;const x=typeof XRWebGLBinding<"u",m=new KD,p={},g=t.getContextAttributes();let S=null,y=null;const E=[],w=[],v=new ht;let M=null,L=null;const R=new Nr;R.viewport=new Qt;const I=new Nr;I.viewport=new Qt;const U=[R,I],W=new u3;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=E[q];return ue===void 0&&(ue=new wp,E[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=E[q];return ue===void 0&&(ue=new wp,E[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=E[q];return ue===void 0&&(ue=new wp,E[q]=ue),ue.getHandSpace()};function Y(q){const ue=w.indexOf(q.inputSource);if(ue===-1)return;const ye=E[ue];ye!==void 0&&(ye.update(q.inputSource,q.frame,u||a),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",z);for(let q=0;q<E.length;q++){const ue=w[q];ue!==null&&(w[q]=null,E[q].disconnect(ue))}D=null,H=null,m.reset();for(const q in p)delete p[q];if(e.setRenderTarget(S),h=null,f=null,d=null,r=null,y=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),L!==null){const q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",O),r.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,we=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=g.stencil?Ys:pa,we=g.stencil?Cl:Xr);const ke={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Vr(f.textureWidth,f.textureHeight,{format:Br,type:ir,depthTexture:new bl(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Vr(h.framebufferWidth,h.framebufferHeight,{format:Br,type:ir,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(q){for(let ue=0;ue<q.removed.length;ue++){const ye=q.removed[ue],we=w.indexOf(ye);we>=0&&(w[we]=null,E[we].disconnect(ye))}for(let ue=0;ue<q.added.length;ue++){const ye=q.added[ue];let we=w.indexOf(ye);if(we===-1){for(let ke=0;ke<E.length;ke++)if(ke>=w.length){w.push(ye),we=ke;break}else if(w[ke]===null){w[ke]=ye,we=ke;break}if(we===-1)break}const xe=E[we];xe&&xe.connect(ye)}}function k(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ue=q.near,ye=q.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),W.near=I.near=R.near=ue,W.far=I.far=R.far=ye,(D!==W.near||H!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),D=W.near,H=W.far),W.layers.mask=q.layers.mask|6,R.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;const we=q.parent,xe=W.cameras;k(W,we);for(let ke=0;ke<xe.length;ke++)k(xe[ke],we);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),b(q,W,we)};function b(q,ue,ye){ye===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Yg*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(q){return p[q]};let K=null;function ce(q,ue){if(c=ue.getViewerPose(u||a),_=ue,c!==null){const ye=c.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let we=!1;ye.length!==W.cameras.length&&(W.cameras.length=0,we=!0);for(let be=0;be<ye.length;be++){const We=ye[be];let Fe=null;if(h!==null)Fe=h.getViewport(We);else{const pt=d.getViewSubImage(f,We);Fe=pt.viewport,be===0&&(e.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(y))}let ze=U[be];ze===void 0&&(ze=new Nr,ze.layers.enable(be),ze.viewport=new Qt,U[be]=ze),ze.matrix.fromArray(We.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(We.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),be===0&&(W.matrix.copy(ze.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),we===!0&&W.cameras.push(ze)}const xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const be=d.getDepthInformation(ye[0]);be&&be.isValid&&be.texture&&m.init(be,r.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let be=0;be<ye.length;be++){const We=ye[be].camera;if(We){let Fe=p[We];Fe||(Fe=new J1,p[We]=Fe);const ze=d.getCameraImage(We);Fe.sourceTexture=ze}}}}for(let ye=0;ye<E.length;ye++){const we=w[ye],xe=E[ye];we!==null&&xe!==void 0&&xe.update(we,ue,u||a)}K&&K(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),_=null}const Ue=new iT;Ue.setAnimationLoop(ce),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const QD=new an,hT=new Xe;hT.set(-1,0,0,0,1,0,0,0,1);function JD(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,eT(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,g,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,g,S):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const g=e.get(p),S=g.envMap,y=g.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(QD.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hT),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,g,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*g,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,g){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const g=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function eI(n,e,t,i){let r={},s={};function a(g,S){const y=S.program;i.uniformBlockBinding(g,y,r[g.id])}function o(g,S){let y=r[g.id];y===void 0&&(_(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",m));const E=S.program;i.updateUBOMapping(g,E);const w=e.render.frame;s[g.id]!==w&&(u(g),s[g.id]=w)}function l(g){const S=n.createBuffer(),y=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(g){const S=r[g.id],y=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,v=y.length;w<v;w++){const M=y[w];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)c(M[L],w,L,E);else c(M,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,S,y,E){if(f(g,S,y,E)===!0){const w=g.__offset,v=g.value;if(Array.isArray(v)){let M=0;for(let L=0;L<v.length;L++){const R=v[L],I=x(R,!0);d(R,g.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,g.__data)}}function d(g,S,y){typeof g=="number"||typeof g=="boolean"?S[y]=g:g.isMatrix3?(S[y]=g.elements[0],S[y+1]=g.elements[1],S[y+2]=g.elements[2],S[y+3]=0,S[y+4]=g.elements[3],S[y+5]=g.elements[4],S[y+6]=g.elements[5],S[y+7]=0,S[y+8]=g.elements[6],S[y+9]=g.elements[7],S[y+10]=g.elements[8],S[y+11]=0):ArrayBuffer.isView(g)?S.set(g.subarray(0,S.length-y),y):g.toArray(S,y)}function f(g,S,y,E){const w=g.value,v=S+"_"+y;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);const M=E[v];let L=!1;for(let R=0;R<w.length;R++)h(w[R],M,R)===!0&&(L=!0);return L}return h(w,E,v)}function h(g,S,y){if(S[y]===void 0)return typeof g=="number"||typeof g=="boolean"?S[y]=g:ArrayBuffer.isView(g)?S[y]=g.slice():S[y]=g.clone(),!0;{const E=S[y];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return S[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function _(g){const S=g.uniforms;let y=0;const E=16;for(let v=0,M=S.length;v<M;v++){const L=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,I=L.length;R<I;R++){const U=L[R],W=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(S[v])||Array.isArray(U.value);let H=y;for(let O=0,z=W.length;O<z;O++){const k=W[O],b=x(k,D),K=y%E,ce=K%b.boundary,Ue=K+ce;y+=ce,Ue!==0&&E-Ue<b.storage&&(y+=E-Ue),O===0&&(H=y),y+=b.storage}const Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((y-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const w=y%E;return w>0&&(y+=E-w),g.__size=y,g.__cache={},this}function x(g,S){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",g),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(g){const S=g.target;S.removeEventListener("dispose",m),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:p}}const tI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cr=null;function nI(){return Cr===null&&(Cr=new e3(tI,16,16,oo,$r),Cr.name="DFG_LUT",Cr.minFilter=li,Cr.magFilter=li,Cr.wrapS=us,Cr.wrapT=us,Cr.generateMipmaps=!1,Cr.needsUpdate=!0),Cr}class iI{constructor(e={}){const{canvas:t=TP(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=ir}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const x=h,m=new Set([M0,y0,S0]),p=new Set([ir,Xr,dc,Cl,v0,x0]),g=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const v=[],M=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,U=null,W=null,D=null,H=null;this._outputColorSpace=Qi;let Y=0,O=0,z=null,k=-1,b=null;const K=new Qt,ce=new Qt;let Ue=null;const q=new yt(0);let ue=0,ye=t.width,we=t.height,xe=1,ke=null,Mt=null;const be=new Qt(0,0,ye,we),We=new Qt(0,0,ye,we);let Fe=!1;const ze=new jd,pt=new A0;let ut=!1,Z=!1;const Je=new an,on=new J,Rt=new Qt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function tn(){return z===null?xe:1}let B=i;function gt(A,F){return t.getContext(A,F)}let ct,Ge,me,mt,Oe,He,P,T,V,ae,re,he,Se,X,te,fe,N,ee,Q,ge,le,_e,oe;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${g0}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ie,!1),B===null){const F="webgl2";if(B=gt(F,A),B===null)throw gt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(A){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),vt("WebGLRenderer: "+A.message),A}function ve(){ct=new aN(B),ct.init(),le=new YD(B,ct),Ge=new jL(B,ct,e,le),me=new XD(B,ct),Ge.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),W=B.createFramebuffer(),D=B.createFramebuffer(),H=B.createFramebuffer(),mt=new uN(B),Oe=new LD,He=new $D(B,ct,me,Oe,Ge,le,mt),P=new sN(R),T=new f3(B),_e=new YL(B,T),V=new oN(B,T,mt,_e),ae=new fN(B,V,T,_e,mt),ee=new cN(B,Ge,He),te=new KL(Oe),re=new PD(R,P,ct,Ge,_e,te),he=new JD(R,Oe),Se=new DD,X=new BD(ct),N=new $L(R,P,me,ae,_,l),fe=new WD(R,ae,Ge),oe=new eI(B,mt,Ge,me),Q=new qL(B,ct,mt),ge=new lN(B,ct,mt),mt.programs=re.programs,R.capabilities=Ge,R.extensions=ct,R.properties=Oe,R.renderLists=Se,R.shadowMap=fe,R.state=me,R.info=mt}x!==ir&&(L=new hN(x,t.width,t.height,o,r,s));const se=new ZD(R,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A!==void 0&&(xe=A,this.setSize(ye,we,!1))},this.getSize=function(A){return A.set(ye,we)},this.setSize=function(A,F,j=!0){if(se.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=A,we=F,t.width=Math.floor(A*xe),t.height=Math.floor(F*xe),j===!0&&(t.style.width=A+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(ye*xe,we*xe).floor()},this.setDrawingBufferSize=function(A,F,j){ye=A,we=F,xe=j,t.width=Math.floor(A*j),t.height=Math.floor(F*j),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(x===ir){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,F,j,G){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,F,j,G),me.viewport(K.copy(be).multiplyScalar(tn()).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,F,j,G){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,F,j,G),me.scissor(ce.copy(We).multiplyScalar(tn()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){me.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){Mt=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,j=!0){let G=0;if(A){let $=!1;if(z!==null){const Te=z.texture.format;$=m.has(Te)}if($){const Te=z.texture.type,Ne=p.has(Te),Ee=N.getClearColor(),Ce=N.getClearAlpha(),Be=Ee.r,Ye=Ee.g,nt=Ee.b;Ne?(g[0]=Be,g[1]=Ye,g[2]=nt,g[3]=Ce,B.clearBufferuiv(B.COLOR,0,g)):(S[0]=Be,S[1]=Ye,S[2]=nt,S[3]=Ce,B.clearBufferiv(B.COLOR,0,S))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),N.dispose(),Se.dispose(),X.dispose(),He.dispose(),Oe.dispose(),P.dispose(),ae.dispose(),V.dispose(),_e.dispose(),oe.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ct),se.removeEventListener("sessionend",xt),mn.stop()};function ne(A){A.preventDefault(),zx("WebGLRenderer: Context Lost."),I=!0}function Me(){zx("WebGLRenderer: Context Restored."),I=!1;const A=mt.autoReset,F=fe.enabled,j=fe.autoUpdate,G=fe.needsUpdate,$=fe.type;ve(),mt.autoReset=A,fe.enabled=F,fe.autoUpdate=j,fe.needsUpdate=G,fe.type=$}function ie(A){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Re(A){const F=A.target;F.removeEventListener("dispose",Re),et(F)}function et(A){$e(A),Oe.remove(A)}function $e(A){const F=Oe.get(A).programs;F!==void 0&&(F.forEach(function(j){re.releaseProgram(j)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,j,G,$,Te){F===null&&(F=rt);const Ne=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=ji(A,F,j,G,$);me.setMaterial(G,Ne);let Ce=j.index,Be=1;if(G.wireframe===!0){if(Ce=V.getWireframeAttribute(j),Ce===void 0)return;Be=2}const Ye=j.drawRange,nt=j.attributes.position;let De=Ye.start*Be,it=(Ye.start+Ye.count)*Be;Te!==null&&(De=Math.max(De,Te.start*Be),it=Math.min(it,(Te.start+Te.count)*Be)),Ce!==null?(De=Math.max(De,0),it=Math.min(it,Ce.count)):nt!=null&&(De=Math.max(De,0),it=Math.min(it,nt.count));const cn=it-De;if(cn<0||cn===1/0)return;_e.setup($,G,Ee,j,Ce);let Nt,Pt=Q;if(Ce!==null&&(Nt=T.get(Ce),Pt=ge,Pt.setIndex(Nt)),$.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*tn()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if($.isLine){let Bn=G.linewidth;Bn===void 0&&(Bn=1),me.setLineWidth(Bn*tn()),$.isLineSegments?Pt.setMode(B.LINES):$.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else $.isPoints?Pt.setMode(B.POINTS):$.isSprite&&Pt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Bn=$._multiDrawStarts,Ie=$._multiDrawCounts,Jn=$._multiDrawCount,_t=Ce?T.get(Ce).bytesPerElement:1,Ea=Oe.get(G).currentProgram.getUniforms();for(let zn=0;zn<Jn;zn++)Ea.setValue(B,"_gl_DrawID",zn),Pt.render(Bn[zn]/_t,Ie[zn])}else if($.isInstancedMesh)Pt.renderInstances(De,cn,$.count);else if(j.isInstancedBufferGeometry){const Bn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ie=Math.min(j.instanceCount,Bn);Pt.renderInstances(De,cn,Ie)}else Pt.render(De,cn)};function Ft(A,F,j,G){U!==null&&A.isNodeMaterial&&U.setObject(G,A),ut===!0&&te.setState(A,j,!1),A.transparent===!0&&A.side===ss&&A.forceSinglePass===!1?(A.side=wi,A.needsUpdate=!0,Ci(A,F,G),A.side=ao,A.needsUpdate=!0,Ci(A,F,G),A.side=ss):Ci(A,F,G)}this.compile=function(A,F,j=null){j===null&&(j=A),U!==null&&U.renderStart(A,F,j),w=X.get(j),w.init(F),M.push(w),j.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),A!==j&&A.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Z=this.localClippingEnabled,ut=te.init(this.clippingPlanes,Z),ut===!0&&te.setGlobalState(this.clippingPlanes,F),U!==null&&fe.render(w.state.shadowsArray,j,F);const G=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Te=$.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){const Ee=Te[Ne];Ft(Ee,j,F,$),G.add(Ee)}else Ft(Te,j,F,$),G.add(Te)}),w=M.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(A,F,j=null){const G=this.compile(A,F,j);return new Promise($=>{function Te(){if(G.forEach(function(Ne){const Ce=Oe.get(Ne).currentProgram;(Ce===void 0||Ce.isReady())&&G.delete(Ne)}),G.size===0){$(A);return}setTimeout(Te,10)}ct.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ln=null;function Ot(A){ln&&ln(A)}function Ct(){mn.stop()}function xt(){mn.start()}const mn=new iT;mn.setAnimationLoop(Ot),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(A){ln=A,se.setAnimationLoop(A),A===null?mn.stop():mn.start()},se.addEventListener("sessionstart",Ct),se.addEventListener("sessionend",xt),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,F);const j=se.enabled===!0&&se.isPresenting===!0,G=L!==null&&(z===null||j)&&L.begin(R,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,z),w=X.get(A,M.length),w.init(F),w.state.textureUnits=He.getTextureUnits(),M.push(w),Je.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?pt.setFromArrayCamera(F):ze.setFromProjectionMatrix(Je,yr,F.reversedDepth),Z=this.localClippingEnabled,ut=te.init(this.clippingPlanes,Z),E=Se.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ne=R.xr.getDepthSensingMesh();Ne!==null&&bt(Ne,F,-1/0,R.sortObjects)}bt(A,F,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(ke,Mt),Yt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Yt&&N.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ut===!0&&te.beginShadows();const $=w.state.shadowsArray;if(fe.render($,A,F),ut===!0&&te.endShadows(),(G&&L.hasRenderPass())===!1){const Ne=E.opaque,Ee=E.transmissive;if(w.setupLights(),F.isArrayCamera){const Ce=F.cameras;if(Ee.length>0)for(let Be=0,Ye=Ce.length;Be<Ye;Be++){const nt=Ce[Be];Ri(Ne,Ee,A,nt)}Yt&&N.render(A);for(let Be=0,Ye=Ce.length;Be<Ye;Be++){const nt=Ce[Be];kn(E,A,nt,nt.viewport)}}else Ee.length>0&&Ri(Ne,Ee,A,F),Yt&&N.render(A),kn(E,A,F)}z!==null&&O===0&&(He.updateMultisampleRenderTarget(z),He.updateRenderTargetMipmap(z)),G&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),_e.resetDefaultState(),k=-1,b=null,M.pop(),M.length>0?(w=M[M.length-1],He.setTextureUnits(w.state.textureUnits),ut===!0&&te.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,U!==null&&U.renderEnd()};function bt(A,F,j,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Ne=F.isArrayCamera?pt:ze;if(!A.frustumCulled||A.intersectsFrustum(Ne)){G&&Rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Je);const Ee=ae.update(A),Ce=A.material;Ce.visible&&E.push(A,Ee,Ce,j,Rt.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){const Ne=F.isArrayCamera?pt:ze;if(!A.frustumCulled||A.intersectsFrustum(Ne)){const Ee=ae.update(A),Ce=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rt.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Rt.copy(Ee.boundingSphere.center)),Rt.applyMatrix4(A.matrixWorld).applyMatrix4(Je)),Array.isArray(Ce)){const Be=Ee.groups;for(let Ye=0,nt=Be.length;Ye<nt;Ye++){const De=Be[Ye],it=Ce[De.materialIndex];it&&it.visible&&E.push(A,Ee,it,j,Rt.z,De,F)}}else Ce.visible&&E.push(A,Ee,Ce,j,Rt.z,null,F)}}}const Te=A.children;for(let Ne=0,Ee=Te.length;Ne<Ee;Ne++)bt(Te[Ne],F,j,G)}function kn(A,F,j,G){const{opaque:$,transmissive:Te,transparent:Ne}=A;w.setupLightsView(j),ut===!0&&te.setGlobalState(R.clippingPlanes,j),G&&me.viewport(K.copy(G)),$.length>0&&qt($,F,j),Te.length>0&&qt(Te,F,j),Ne.length>0&&qt(Ne,F,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ri(A,F,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){const De=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Vr(1,1,{generateMipmaps:!0,type:De?$r:ir,minFilter:$s,samples:Math.max(4,Ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const Te=w.state.transmissionRenderTarget[G.id],Ne=G.viewport||K;Te.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);const Ee=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(q),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),Yt&&N.render(j);const Ye=R.toneMapping;R.toneMapping=ds;const nt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ut===!0&&te.setGlobalState(R.clippingPlanes,G),qt(A,j,G),He.updateMultisampleRenderTarget(Te),He.updateRenderTargetMipmap(Te),ct.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let it=0,cn=F.length;it<cn;it++){const Nt=F[it],{object:Pt,geometry:Bn,material:Ie,group:Jn}=Nt;if(Ie.side===ss&&Pt.layers.test(G.layers)){const _t=Ie.side;Ie.side=wi,Ie.needsUpdate=!0,un(Pt,j,G,Bn,Ie,Jn),Ie.side=_t,Ie.needsUpdate=!0,De=!0}}De===!0&&(He.updateMultisampleRenderTarget(Te),He.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ee,Ce,Be),R.setClearColor(q,ue),nt!==void 0&&(G.viewport=nt),R.toneMapping=Ye}function qt(A,F,j){const G=F.isScene===!0?F.overrideMaterial:null;for(let $=0,Te=A.length;$<Te;$++){const Ne=A[$],{object:Ee,geometry:Ce,group:Be}=Ne;let Ye=Ne.material;Ye.allowOverride===!0&&G!==null&&(Ye=G),Ee.layers.test(j.layers)&&un(Ee,F,j,Ce,Ye,Be)}}function un(A,F,j,G,$,Te){U!==null&&$.isNodeMaterial&&U.setObject(A,$),A.onBeforeRender(R,F,j,G,$,Te),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(R,F,j,G,A,Te),$.transparent===!0&&$.side===ss&&$.forceSinglePass===!1?($.side=wi,$.needsUpdate=!0,R.renderBufferDirect(j,F,G,$,A,Te),$.side=ao,$.needsUpdate=!0,R.renderBufferDirect(j,F,G,$,A,Te),$.side=ss):R.renderBufferDirect(j,F,G,$,A,Te),A.onAfterRender(R,F,j,G,$,Te)}function gn(A){let F=0;for(const j of A)j.texture!==null&&F++;return F}function Ci(A,F,j){F.isScene!==!0&&(F=rt);const G=Oe.get(A),$=w.state.lights,Te=w.state.shadowsArray,Ne=$.state.version,Ee=re.getParameters(A,$.state,Te,F,j,w.state.lightProbeGridArray),Ce=re.getProgramCacheKey(Ee);let Be=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;const Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=P.get(A.envMap||G.environment,Ye),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Re),Be=new Map,G.programs=Be,G.programVariants=new Map);let nt=Be.get(Ce);if(nt!==void 0){if(G.currentProgram===nt&&G.lightsStateVersion===Ne)return jt(A,Ee),nt}else Ee.uniforms=re.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,j,Ee),A.onBeforeCompile(Ee,R),nt=re.acquireProgram(Ee,Ce),Be.set(Ce,nt),G.uniforms=Ee.uniforms;const De=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=te.uniform),jt(A,Ee),G.needsLights=Ac(A),G.lightsStateVersion=Ne,G.needsLights&&(De.ambientLightColor.value=$.state.ambient,De.lightProbe.value=$.state.probe,De.sunLights.value=$.state.sun,De.sunLightShadows.value=$.state.sunShadow,De.directionalLights.value=$.state.directional,De.directionalLightShadows.value=$.state.directionalShadow,De.spotLights.value=$.state.spot,De.spotLightShadows.value=$.state.spotShadow,De.rectAreaLights.value=$.state.rectArea,De.ltc_1.value=$.state.rectAreaLTC1,De.ltc_2.value=$.state.rectAreaLTC2,De.pointLights.value=$.state.point,De.pointLightShadows.value=$.state.pointShadow,De.hemisphereLights.value=$.state.hemi,De.sunShadowMatrix.value=$.state.sunShadowMatrix,De.sunShadowCascade.value=$.state.sunShadowCascade,De.directionalShadowMatrix.value=$.state.directionalShadowMatrix,De.spotLightMatrix.value=$.state.spotLightMatrix,De.spotLightMap.value=$.state.spotLightMap,De.pointShadowMatrix.value=$.state.pointShadowMatrix),G.numLightProbeGrids=gn(w.state.lightProbeGridArray),G.currentProgram=nt,G.uniformsList=null,nt}function go(A,F,j,G,$){const Te=Oe.get(A),Ne=Te.currentProgram.id+","+G+","+$;let Ee=Te.programVariants.get(Ne);return Ee===void 0?(Ee=Ci(A,F,j),Te.programVariants.set(Ne,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=G,Te.toneMapping=$),Ee}function _n(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=nd.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function jt(A,F){const j=Oe.get(A);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function ji(A,F,j,G,$){F.isScene!==!0&&(F=rt),He.resetTextureUnits();const Te=F.fog,Ne=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,Ee=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:st.workingColorSpace,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Be=P.get(G.envMap||Ne,Ce),Ye=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,nt=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!j.morphAttributes.position,it=!!j.morphAttributes.normal,cn=!!j.morphAttributes.color;let Nt=ds;G.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Nt=R.toneMapping);const Pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Bn=Pt!==void 0?Pt.length:0,Ie=Oe.get(G),Jn=w.state.lights;if(ut===!0&&(Z===!0||A!==b)){const zt=A===b&&G.id===k;te.setState(G,A,zt)}let _t=!1,Ea=!1;G.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Jn.state.version||$.isBatchedMesh&&Ie.batching===!1||!$.isBatchedMesh&&Ie.batching===!0||$.isBatchedMesh&&Ie.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ie.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ie.instancing===!1||!$.isInstancedMesh&&Ie.instancing===!0||$.isSkinnedMesh&&Ie.skinning===!1||!$.isSkinnedMesh&&Ie.skinning===!0||$.isInstancedMesh&&Ie.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ie.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ie.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ie.instancingMorph===!1&&$.morphTexture!==null||Ie.envMap!==Be||G.fog===!0&&Ie.fog!==Te||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==Ye||Ie.vertexTangents!==nt||Ie.morphTargets!==De||Ie.morphNormals!==it||Ie.morphColors!==cn||Ie.morphTargetsCount!==Bn||Ie.numLightProbeGrids!==gn(w.state.lightProbeGridArray)?_t=!0:(Ie.outputColorSpace!==Ee||Ie.toneMapping!==Nt)&&(Ea=!0):(_t=!0,Ie.__version=G.version);let zn=Ie.currentProgram;(_t===!0||Ea===!0)&&(zn=Ea===!0?go(G,F,$,Ee,Nt):Ci(G,F,$),U&&G.isNodeMaterial&&U.onUpdateProgram(G,zn,Ie));let Rc=!1,Es=!1,Ta=!1;const ft=zn.getUniforms(),Ln=Ie.uniforms;if(me.useProgram(zn.program)&&(Rc=!0,Es=!0,Ta=!0),G.id!==k&&(k=G.id,Es=!0),Rc||b!==A){me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ft.setValue(B,"projectionMatrix",A.projectionMatrix),ft.setValue(B,"viewMatrix",A.matrixWorldInverse);const Tn=ft.map.cameraPosition;Tn!==void 0&&Tn.setValue(B,on.setFromMatrixPosition(A.matrixWorld)),Ge.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ft.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Es=!0,Ta=!0)}if(Ie.needsLights&&(Jn.state.sunShadowMap.length>0&&ft.setValue(B,"sunShadowMap",Jn.state.sunShadowMap,He),Jn.state.directionalShadowMap.length>0&&ft.setValue(B,"directionalShadowMap",Jn.state.directionalShadowMap,He),Jn.state.spotShadowMap.length>0&&ft.setValue(B,"spotShadowMap",Jn.state.spotShadowMap,He),Jn.state.pointShadowMap.length>0&&ft.setValue(B,"pointShadowMap",Jn.state.pointShadowMap,He)),$.isSkinnedMesh){ft.setOptional(B,$,"bindMatrix"),ft.setOptional(B,$,"bindMatrixInverse");const zt=$.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ft.setValue(B,"boneTexture",zt.boneTexture,He))}$.isBatchedMesh&&(ft.setOptional(B,$,"batchingTexture"),ft.setValue(B,"batchingTexture",$._matricesTexture,He),ft.setOptional(B,$,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",$._indirectTexture,He),ft.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",$._colorsTexture,He));const fr=j.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0)&&ee.update($,j,zn),(Es||Ie.receiveShadow!==$.receiveShadow)&&(Ie.receiveShadow=$.receiveShadow,ft.setValue(B,"receiveShadow",$.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=nI()),Es){if(ft.setValue(B,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&Ol(Ln,Ta),Te&&G.fog===!0&&he.refreshFogUniforms(Ln,Te),he.refreshMaterialUniforms(Ln,G,xe,we,w.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const zt=y;let Tn=0;for(const Yr of w.state.lightProbeGridArray)Yr.texture!==null&&(zt.textures[Tn]=Yr.texture,zt.min[Tn]=Yr.boundingBox.min,zt.max[Tn]=Yr.boundingBox.max,zt.resolution[Tn]=Yr.resolution,Tn++);for(const Yr in zt)zt[Yr].length=Tn;Ln.probesSH.value=zt.textures,Ln.probesMin.value=zt.min,Ln.probesMax.value=zt.max,Ln.probesResolution.value=zt.resolution}nd.upload(B,_n(Ie),Ln,He)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(nd.upload(B,_n(Ie),Ln,He),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ft.setValue(B,"center",$.center),ft.setValue(B,"modelViewMatrix",$.modelViewMatrix),ft.setValue(B,"normalMatrix",$.normalMatrix),ft.setValue(B,"modelMatrix",$.matrixWorld),G.uniformsGroups!==void 0){const zt=G.uniformsGroups;for(let Tn=0,Yr=zt.length;Tn<Yr;Tn++){const D0=zt[Tn];oe.update(D0,zn),oe.bind(D0,zn)}}return zn}function Ol(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ac(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,F,j){const G=Oe.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=F,Oe.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const j=Oe.get(A);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,j=0){z=A,Y=F,O=j;let G=null,$=!1,Te=!1;if(A){const Ee=Oe.get(A);if(Ee.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(B.FRAMEBUFFER,Ee.__webglFramebuffer),K.copy(A.viewport),ce.copy(A.scissor),Ue=A.scissorTest,me.viewport(K),me.scissor(ce),me.setScissorTest(Ue),k=-1;return}else if(Ee.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(Ee.__hasExternalTextures)He.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ye=A.depthTexture;if(Ee.__boundDepthTexture!==Ye){if(Ye!==null&&Oe.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}const Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);const Be=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?G=Be[F][j]:G=Be[F],$=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?G=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?G=Be[j]:G=Be,K.copy(A.viewport),ce.copy(A.scissor),Ue=A.scissorTest}else K.copy(be).multiplyScalar(xe).floor(),ce.copy(We).multiplyScalar(xe).floor(),Ue=Fe;if(j!==0&&(G=W),me.bindFramebuffer(B.FRAMEBUFFER,G)&&me.drawBuffers(A,G),me.viewport(K),me.scissor(ce),me.setScissorTest(Ue),$){const Ee=Oe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,j)}else if(Te){const Ee=F;for(let Ce=0;Ce<A.textures.length;Ce++){const Be=Oe.get(A.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,Be.__webglTexture,j,Ee)}}else if(A!==null&&j!==0){const Ee=Oe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,j)}k=-1};function Ms(A){const F=Oe.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ge.textureFormatReadable(A.format),F.__typeReadable=Ge.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,j,G,$,Te,Ne,Ee=0){if(!(A&&A.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){me.bindFramebuffer(B.FRAMEBUFFER,Ce);try{const Be=A.textures[Ee],Ye=Be.format,nt=Be.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const De=Ms(Be);if(De.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&j>=0&&j<=A.height-$&&B.readPixels(F,j,G,$,le.convert(Ye),le.convert(nt),Te)}finally{const Be=z!==null?Oe.get(z).__webglFramebuffer:null;me.bindFramebuffer(B.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,F,j,G,$,Te,Ne,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(F>=0&&F<=A.width-G&&j>=0&&j<=A.height-$){me.bindFramebuffer(B.FRAMEBUFFER,Ce);const Be=A.textures[Ee],Ye=Be.format,nt=Be.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const De=Ms(Be);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(F,j,G,$,le.convert(Ye),le.convert(nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const cn=z!==null?Oe.get(z).__webglFramebuffer:null;me.bindFramebuffer(B.FRAMEBUFFER,cn);const Nt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wP(B,Nt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(it),B.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,j=0){const G=Math.pow(2,-j),$=Math.floor(A.image.width*G),Te=Math.floor(A.image.height*G),Ne=F!==null?F.x:0,Ee=F!==null?F.y:0;He.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ne,Ee,$,Te),me.unbindTexture()},this.copyTextureToTexture=function(A,F,j=null,G=null,$=0,Te=0){let Ne,Ee,Ce,Be,Ye,nt,De,it,cn;const Nt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(j!==null)Ne=j.max.x-j.min.x,Ee=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,Ye=j.min.y,nt=j.isBox3?j.min.z:0;else{const ft=Math.pow(2,-$);Ne=Math.floor(Nt.width*ft),Ee=Math.floor(Nt.height*ft),A.isDataArrayTexture?Ce=Nt.depth:A.isData3DTexture?Ce=Math.floor(Nt.depth*ft):Ce=1,Be=0,Ye=0,nt=0}G!==null?(De=G.x,it=G.y,cn=G.z):(De=0,it=0,cn=0);const Pt=le.convert(F.format),Bn=le.convert(F.type);let Ie;F.isData3DTexture?(He.setTexture3D(F,0),Ie=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(He.setTexture2DArray(F,0),Ie=B.TEXTURE_2D_ARRAY):(He.setTexture2D(F,0),Ie=B.TEXTURE_2D),me.activeTexture(B.TEXTURE0),me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const Jn=me.getParameter(B.UNPACK_ROW_LENGTH),_t=me.getParameter(B.UNPACK_IMAGE_HEIGHT),Ea=me.getParameter(B.UNPACK_SKIP_PIXELS),zn=me.getParameter(B.UNPACK_SKIP_ROWS),Rc=me.getParameter(B.UNPACK_SKIP_IMAGES);me.pixelStorei(B.UNPACK_ROW_LENGTH,Nt.width),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt.height),me.pixelStorei(B.UNPACK_SKIP_PIXELS,Be),me.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),me.pixelStorei(B.UNPACK_SKIP_IMAGES,nt);const Es=A.isDataArrayTexture||A.isData3DTexture,Ta=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const ft=Oe.get(A),Ln=Oe.get(F),fr=Oe.get(ft.__renderTarget),zt=Oe.get(Ln.__renderTarget);me.bindFramebuffer(B.READ_FRAMEBUFFER,fr.__webglFramebuffer),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Tn=0;Tn<Ce;Tn++)Es&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,$,nt+Tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(F).__webglTexture,Te,cn+Tn)),B.blitFramebuffer(Be,Ye,Be+Ne,Ye+Ee,De,it,De+Ne,it+Ee,B.DEPTH_BUFFER_BIT,B.NEAREST);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Oe.has(A)){const ft=Oe.get(A),Ln=Oe.get(F);me.bindFramebuffer(B.READ_FRAMEBUFFER,D),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let fr=0;fr<Ce;fr++)Es?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.__webglTexture,$,nt+fr):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,$),Ta?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ln.__webglTexture,Te,cn+fr):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ln.__webglTexture,Te),$!==0?B.blitFramebuffer(Be,Ye,Be+Ne,Ye+Ee,De,it,De+Ne,it+Ee,B.COLOR_BUFFER_BIT,B.NEAREST):Ta?B.copyTexSubImage3D(Ie,Te,De,it,cn+fr,Be,Ye,Ne,Ee):B.copyTexSubImage2D(Ie,Te,De,it,Be,Ye,Ne,Ee);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ta?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ie,Te,De,it,cn,Ne,Ee,Ce,Pt,Bn,Nt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,Te,De,it,cn,Ne,Ee,Ce,Pt,Nt.data):B.texSubImage3D(Ie,Te,De,it,cn,Ne,Ee,Ce,Pt,Bn,Nt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,De,it,Ne,Ee,Pt,Bn,Nt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,De,it,Nt.width,Nt.height,Pt,Nt.data):B.texSubImage2D(B.TEXTURE_2D,Te,De,it,Ne,Ee,Pt,Bn,Nt);me.pixelStorei(B.UNPACK_ROW_LENGTH,Jn),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t),me.pixelStorei(B.UNPACK_SKIP_PIXELS,Ea),me.pixelStorei(B.UNPACK_SKIP_ROWS,zn),me.pixelStorei(B.UNPACK_SKIP_IMAGES,Rc),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ie),me.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){Y=0,O=0,z=null,me.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const rI="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",sI=`
  uniform sampler2D uTex; uniform vec2 uScale; uniform vec2 uOffset; varying vec2 vUv;
  void main(){ gl_FragColor = texture2D(uTex, vUv * uScale + uOffset); }`;function aI(n,e,t,i){const r=new iI({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const s=new WP,a=new nT(-1,1,1,-1,0,1),o={uTex:{value:null},uScale:{value:new ht(1,1)},uOffset:{value:new ht(0,0)}},l=new Ec(2,2),u=new ga({uniforms:o,vertexShader:rI,fragmentShader:sI,depthTest:!1});s.add(new ma(l,u));const c=new Map,d=m=>{m.preventDefault(),i==null||i()};n.addEventListener("webglcontextlost",d);function f(){const m=n.clientWidth,p=n.clientHeight;if(!m||!p)return;r.setSize(m,p,!1);const g=Gb(m,p,e,t);o.uScale.value.set(g.sx,g.sy),o.uOffset.value.set(g.ox,g.oy)}function h(m,p){let g=c.get(m);return g||(g=new Zn(p),g.flipY=!(p instanceof ImageBitmap),g.minFilter=li,g.generateMipmaps=!1,g.needsUpdate=!0,c.set(m,g)),g}function _(m,p){o.uTex.value=h(m,p),r.render(s,a)}function x(){n.removeEventListener("webglcontextlost",d),c.forEach(m=>m.dispose()),l.dispose(),u.dispose(),r.dispose()}return f(),{draw:_,resize:f,dispose:x}}const Jr=80,oI=1920,lI=1080,RS=n=>`/assets/frames/${String(n+1).padStart(4,"0")}.webp`;async function uI(n){const e=await(await fetch(n)).blob();if("createImageBitmap"in window)return createImageBitmap(e,{imageOrientation:"flipY"});const t=new Image;return t.src=URL.createObjectURL(e),await t.decode(),t}function cI(n){const e=Math.round(990+n*165),t=Math.floor(e/60)-12,i=String(e%60).padStart(2,"0");return`${t}:${i} pm`}function fI(){const n=de.useRef(null),e=de.useRef(null),[t,i]=de.useState(!1),[r,s]=de.useState(0),[a,o]=de.useState(0);de.useEffect(()=>{const u=Gd();let c=null;if(u)i(!0);else try{c=aI(e.current,oI,lI,()=>i(!0))}catch{i(!0)}const d=new Array(Jr).fill(null),f=new Array(Jr).fill(!1);let h=-1,_=0,x=0,m=!0;o(0);const p=()=>{x=0;const E=Vb(_,f);E<0||E===h||!c||(c.draw(E,d[E]),h=E)},g=()=>{x||(x=requestAnimationFrame(p))},S=()=>{const E=n.current;if(!E)return;const w=E.getBoundingClientRect(),v=E.offsetHeight-window.innerHeight;_=Hb(-w.top/v,Jr),s(_),g()},y=()=>{c==null||c.resize(),h=-1,g()};return(async()=>{const E=[0,...Array.from({length:Jr-1},(w,v)=>v+1)];for(const w of E){if(!m)return;try{d[w]=await uI(RS(w)),f[w]=!0,g()}catch{}m&&o(v=>v+1)}})(),u||(window.addEventListener("scroll",S,{passive:!0}),window.addEventListener("resize",y),S()),()=>{m=!1,cancelAnimationFrame(x),window.removeEventListener("scroll",S),window.removeEventListener("resize",y),c==null||c.dispose(),d.forEach(E=>{var w;return(w=E==null?void 0:E.close)==null?void 0:w.call(E)})}},[]);const l=typeof window<"u"&&Gd();return C.jsx("section",{ref:n,className:`hero ${l?"hero--still":""}`,"aria-label":"A Kaanan villa from late afternoon to dusk",children:C.jsxs("div",{className:"hero__stage",children:[t?C.jsx("img",{className:"hero__img",src:RS(l?Jr-1:r),alt:"Kaanan villa facade with hanging gardens, lit at dusk"}):C.jsx("canvas",{ref:e,className:"hero__canvas","aria-hidden":"true"}),C.jsxs("div",{className:"hero__intro",children:[C.jsx("h1",{className:"hero__title",children:"Kaanan Grove"}),C.jsx("p",{className:"hero__line",children:"Twenty-two courtyard villas in a planted grove, west Hyderabad. Scroll, and the afternoon turns to dusk."}),C.jsx(wr,{className:"btn btn--sun",to:"/contact",children:"Book a site walk"})]}),C.jsxs("div",{className:"clock","aria-hidden":"true",children:[C.jsx("span",{children:"4:30 pm"}),C.jsx("span",{className:"clock__bar",children:C.jsx("span",{style:{transform:`scaleX(${r/(Jr-1)})`}})}),C.jsx("span",{children:"7:15 pm"}),C.jsx("span",{className:"clock__now",children:a<Jr&&!l?`Loading ${Math.round(a/Jr*100)}%`:cI(l?1:r/(Jr-1))})]})]})})}function pi({as:n="h2",children:e,mode:t="blur",className:i="",...r}){const s=de.useRef(null),a=String(e);return Mh(s,o=>{const l=o.querySelectorAll(".ch"),u=t==="ink"?{opacity:.12}:{opacity:0,filter:"blur(10px)"};if(o.getBoundingClientRect().top+window.scrollY<window.innerHeight*.85){da.fromTo(l,u,{opacity:1,filter:"blur(0px)",duration:.9,stagger:.025,ease:"power2.out",delay:.15});return}da.fromTo(l,u,{opacity:1,filter:"blur(0px)",ease:"none",stagger:.04,scrollTrigger:{trigger:o,start:"top 88%",end:t==="ink"?"bottom 45%":"top 45%",scrub:!0}})},[a,t]),C.jsx(n,{ref:s,className:i,"aria-label":a,...r,children:a.split(" ").map((o,l)=>C.jsxs("span",{children:[C.jsx("span",{className:"wd","aria-hidden":"true",children:[...o].map((u,c)=>C.jsx("span",{className:"ch",children:u},c))})," "]},l))})}function CS({webm:n,mov:e,className:t="",loop:i=!1}){const r=de.useRef(null);return de.useEffect(()=>{const s=r.current;if(Gd()){s.addEventListener("loadedmetadata",()=>{s.currentTime=s.duration-.05},{once:!0});return}const a=new IntersectionObserver(([o])=>{o.isIntersecting?(s.play().catch(()=>{}),i||a.disconnect()):i&&s.pause()},{threshold:.35});return a.observe(s),()=>a.disconnect()},[i]),C.jsxs("video",{ref:r,className:t,muted:!0,playsInline:!0,preload:"metadata",loop:i,"aria-hidden":"true",children:[n&&C.jsx("source",{src:n,type:"video/webm"}),e&&C.jsx("source",{src:e,type:"video/quicktime"})]})}function pT(){const n=Zt.gateway;return C.jsx("section",{className:"gateway",children:C.jsxs("div",{className:"gateway__card",children:[C.jsxs("div",{children:[C.jsx(pi,{as:"h2",className:"h2",children:n.title}),C.jsx("p",{className:"body-lg muted",children:n.body})]}),C.jsx("a",{className:"gateway__map",href:n.mapHref,target:"_blank",rel:"noreferrer","aria-label":"Open location in Google Maps",children:C.jsx("img",{src:n.mapImg,alt:"Map of west Hyderabad showing the Kaanan Grove site",loading:"lazy"})})]})})}function Ah({dark:n=!1}){const e=Zt.cta,t=C.jsxs("section",{className:"cta",children:[C.jsx("img",{src:"/assets/rec/cta-banner.webp",alt:"",loading:"lazy"}),C.jsxs("div",{className:"cta__copy",children:[C.jsx("h2",{children:e.title}),C.jsx("p",{children:e.body}),C.jsx(wr,{className:"btn btn--glass",to:"/contact",children:e.button})]})]});return n?C.jsx("div",{className:"cta-band",children:t}):t}function wc({src:n,alt:e,video:t,className:i=""}){const r=de.useRef(null);return Mh(r,s=>{da.fromTo(s,{clipPath:"inset(0% 18% 0% 18%)"},{clipPath:"inset(0% 0% 0% 0%)",ease:"none",scrollTrigger:{trigger:s,start:"top 95%",end:"top 25%",scrub:!0}})}),C.jsx("div",{ref:r,className:`widen ${i}`,children:t?C.jsx("video",{src:t,muted:!0,playsInline:!0,autoPlay:!0,loop:!0,"aria-label":e}):C.jsx("img",{src:n,alt:e,loading:"lazy"})})}const Gp={pillars:["Shade","Stillness","Light","Craft","Belonging"],pillarsSub:"Five things we never trade away",about:{title:"A grove first, a neighbourhood second",body:["Kaanan means grove. We plant before we pour: mature trees, shaded walks and water come first, and the homes are placed among them.","The result is a gated enclave of courtyard villas that feels decades older than it is, and quieter than its address suggests."]},nature:{title:"Every window frames something green.",cards:[{title:"A planted canopy",body:"Full-grown native trees, a seasonal stream and timber bridges stitched through the grove.",img:"/assets/img/lushsurrounding.jpg"},{title:"Only 22 homes",body:"Generous plots and a deliberately small community, so neighbours become friends, not traffic.",img:"/assets/img/limitededitionvilla.jpg"},{title:"Rest, built in",body:"A clubhouse, lap pool, reading room and yoga lawn, a short walk from every door.",img:"/assets/img/resort.jpg"}]},why:{lead:"We build slowly, in brick, stone and teak, around courtyards that pull light and air through the house. Each villa is designed to age well, not just photograph well.",body:"Passive cooling, deep overhangs and cross-ventilation keep rooms calm through the Hyderabad summer, while solar, rainwater harvesting and greywater reuse quietly cut running costs.",icons:[{label:"Considered",webm:"innovation",mov:"building_small"},{label:"Low-impact",webm:"sustainable",mov:"eco_building_small"},{label:"Built to last",webm:"highstrength",mov:"block_small"},{label:"Refined",webm:"luxury",mov:"big_b_small"},{label:"Restful",webm:"serenity",mov:"serenity_small"}]},engineering:{title:"Quiet engineering behind the calm: structure, services and systems planned before the first wall goes up",body:"Framed structures with generous spans, fully planned MEP routes, membrane waterproofing and rooftop solar mean fewer surprises in year one and far less upkeep in year twenty.",img:"/assets/rec/engineering.webp"},series:{label:"The residences",title:"Three houses, each tuned to the sun",items:[{slug:"north",title:"Northlight House",img:"/assets/img/mainvilla.jpg",body:"Even, glare-free light all day. Northlight House suits studios, libraries and anyone who works from home and wants rooms that stay cool and calm."},{slug:"east",title:"Sunrise House",img:"/assets/img/limitededitionvilla.jpg",body:"Morning sun in the kitchen and breakfast courtyard, shaded bedrooms by afternoon. Planned around a busy family day."},{slug:"west",title:"Sunset House",img:"/assets/img/resort.jpg",body:"Long evening views from a west-facing terrace and an open living floor that steps straight out to the garden."}]},convenience:{title:"Small luxuries, close at hand",cards:[{title:"The sculpted stair",body:"A timber-and-steel spiral that turns circulation into the centrepiece of the house.",img:"/assets/img/staircase.png"},{title:"Children’s garden",body:"A shaded, fenced play garden within sight of the clubhouse verandah.",img:"/assets/img/totlotgarden.png"},{title:"The clubhouse",body:"Lounges, a plunge pool and quiet rooms for gathering or for being alone.",img:"/assets/img/clubhouse.png"},{title:"Open, column-free rooms",body:"Wide-span beams give tall, uninterrupted living spaces with clean ceilings.",img:"/assets/img/menu-image.jpg"}]}},Cf="/assets/video/";function dI(){const{about:n,nature:e,why:t,engineering:i,series:r,convenience:s}=Gp;return C.jsxs(C.Fragment,{children:[C.jsx(fI,{}),C.jsxs("section",{className:"pillars",children:[C.jsx("h2",{className:"pillars__sub",children:Gp.pillarsSub}),C.jsx("ul",{className:"pillars__list",children:Gp.pillars.map(a=>C.jsx("li",{children:C.jsx(pi,{as:"span",className:"pillars__word",children:a})},a))})]}),C.jsxs("section",{className:"about-band",children:[C.jsx(CS,{className:"about-band__art",webm:`${Cf}livingroom_1.webm`,mov:`${Cf}leavingroom_15mb.mov`}),C.jsxs("div",{className:"about-band__copy",children:[C.jsx(pi,{className:"h2",children:n.title}),C.jsx("div",{className:"small muted",children:n.body.map(a=>C.jsx("p",{children:a},a))}),C.jsx(wr,{className:"link-more",to:"/about",children:"Know more"})]})]}),C.jsxs("section",{className:"sec",children:[C.jsx(pi,{className:"h2 h2--narrow",children:e.title}),C.jsx("div",{className:"grid3",children:e.cards.map(a=>C.jsxs("article",{className:"ncard",children:[C.jsx("h3",{children:a.title}),C.jsx("p",{className:"muted",children:a.body}),C.jsx("div",{className:"ncard__img",children:C.jsx("img",{src:a.img,alt:a.title,loading:"lazy"})})]},a.title))})]}),C.jsxs("section",{className:"sec",children:[C.jsx(pi,{as:"p",className:"lead",children:t.lead}),C.jsx("p",{className:"small muted why__body",children:t.body}),C.jsx("ul",{className:"icons",children:t.icons.map(a=>C.jsxs("li",{children:[C.jsx(CS,{className:"icons__vid",webm:`${Cf}${a.webm}.webm`,mov:`${Cf}${a.mov}.mov`}),C.jsx("span",{children:a.label})]},a.label))})]}),C.jsxs("section",{className:"sec",children:[C.jsxs("div",{className:"split",children:[C.jsx(pi,{className:"h3x",children:i.title}),C.jsx("p",{className:"muted body-lg",children:i.body})]}),C.jsx(wc,{src:i.img,alt:"Villa street frontage with layered planting"})]}),C.jsx(hI,{series:r}),C.jsxs("section",{className:"sec",children:[C.jsx(pi,{className:"h3x center",children:s.title}),C.jsx("div",{className:"grid4",children:s.cards.map(a=>C.jsxs("article",{className:"ccard",children:[C.jsx("div",{className:"ccard__img",children:C.jsx("img",{src:a.img,alt:a.title,loading:"lazy"})}),C.jsx("h3",{children:a.title}),C.jsx("p",{children:a.body})]},a.title))})]}),C.jsx(pT,{}),C.jsx(Ah,{dark:!0})]})}function hI({series:n}){const[e,t]=de.useState(0),i=n.items[e];return C.jsxs("section",{className:"series",children:[C.jsx(pi,{className:"h3x",children:n.title}),C.jsxs("div",{className:"series__body",children:[C.jsx("div",{className:"series__img",children:n.items.map((r,s)=>C.jsx("img",{src:r.img,alt:r.title,className:s===e?"on":"",loading:"lazy"},r.slug))}),C.jsx("div",{className:"series__list",children:n.items.map((r,s)=>C.jsxs("div",{className:`acc ${s===e?"acc--on":""}`,children:[C.jsxs("button",{className:"acc__head","aria-expanded":s===e,onClick:()=>t(s),children:[C.jsx("span",{children:r.title}),C.jsx("span",{className:"acc__plus","aria-hidden":"true",children:"+"})]}),C.jsxs("div",{className:"acc__panel",hidden:s!==e,children:[C.jsx("p",{className:"muted",children:r.body}),C.jsx(wr,{className:"link-more",to:`/villas/${r.slug}`,children:"View villa"})]})]},r.slug))})]}),C.jsx("span",{className:"sr-only","aria-live":"polite",children:i.title})]})}const lt="/assets/rec/",Ui={heroImg:`${lt}about-hero.webp`,label:"Our story",title:"Builders who started as gardeners",aside:"We began by restoring old courtyard houses. Kaanan is what we learned about shade, material and time, built new.",qualityTitle:"Small by design, careful by habit",qualityBody:"One enclave at a time, with the same team from first sketch to handover.",stats:[{from:1,to:4,suffix:" Acres",label:"of planted grove",foot:"over half the site left open and green"},{from:8,to:22,suffix:"",label:"Courtyard villas",foot:"each on its own walled plot"},{from:5,to:18,suffix:"k Sqft",label:"Clubhouse and amenities",foot:"pool, reading room, gym and yoga lawn"}],quote:"A good house should feel like it was always there: shaped by the trees it stands beside, the sun it turns from, and the people who will grow old in it. We design for the hundredth afternoon, not the first photograph.",quoteBy:"The Kaanan design principle",commitTitle:"Three promises we make to every family before they sign anything.",commitments:[{title:"Open books",body:"One price, one schedule, shared in writing, with progress photos every fortnight.",img:`${lt}commit-2.webp`},{title:"Hand-finished details",body:"Joinery, stone and plaster finished on site by the same craftspeople, room by room.",img:`${lt}commit-1.webp`},{title:"Designed around you",body:"Layouts adjusted to how your family actually lives, before construction begins.",img:`${lt}commit-3.webp`}]},Zd=[{slug:"west",name:"Sunset House",project:"Sunset House",facing:"West facing · Kaanan Grove",card:`${lt}card-1.webp`,hero:`${lt}card-1.webp`,sizes:[{size:653,built:"9,450",plan:`${lt}north-plans-915.webp`}],gallery:["/assets/img/resort.jpg",`${lt}north-g1.webp`,`${lt}east-g2.webp`,`${lt}north-g3.webp`,`${lt}east-g4.webp`]},{slug:"east",name:"Sunrise House",project:"Sunrise House",facing:"East facing · Kaanan Grove",card:`${lt}card-2.webp`,hero:`${lt}east-hero.webp`,sizes:[{size:500,built:"7,950",plan:`${lt}east-plans.webp`}],gallery:[`${lt}east-g1.webp`,`${lt}east-g2.webp`,`${lt}east-g3.webp`,`${lt}east-g4.webp`,`${lt}north-g4.webp`]},{slug:"north",name:"Northlight House",project:"Northlight House",facing:"North facing · Kaanan Grove",card:`${lt}card-3.webp`,hero:`${lt}north-hero.webp`,sizes:[{size:563,built:"8,105",plan:`${lt}north-plans-563.webp`},{size:670,built:"9,300",plan:`${lt}north-plans-563.webp`},{size:915,built:"10,200",plan:`${lt}north-plans-915.webp`}],gallery:[`${lt}north-g1.webp`,`${lt}north-g2.webp`,`${lt}east-g3.webp`,`${lt}north-g4.webp`,`${lt}north-g3.webp`]}],pI={label:"Residences",title:"Kaanan Grove, west Hyderabad",aside:"Twenty-two courtyard villas set inside a four-acre planted grove. Three house types, each oriented to make the most of its light.",heroImg:`${lt}contact-top.webp`,whyTitle:"Light, shade and material, in that order",whyBody:"We study where the sun falls before drawing a single room, then choose materials that improve with age: handmade brick, honed stone, oiled teak.",descTitle:"The enclave",descBody:"Kaanan Grove is planned as a walkable enclave: cars stay at the edge, shaded lanes lead to every gate, and shared spaces sit at the centre of the grove. Each villa has its own courtyard, roof terrace and planted boundary for privacy.",backdrop:`${lt}projects-backdrop.webp`,amenities:["Clubhouse","Badminton Court","Half Court","Play Garden"]},Vp={title:"A second grove is taking root.",body:"Our next enclave follows the same rules: trees first, fewer homes, honest materials. Register early to see plans before they are public.",img:`${lt}arriving.webp`},Ps={heroImg:`${lt}contact-top.webp`,label:"Visit",title:"Come and see the grove",aside:"Tell us a little about your family and when suits you. An architect, not a salesperson, will call back within a day.",darkImg:`${lt}contact-dark.webp`,card:"Book a site walk",city:"Hyderabad",country:"Kaanan Living"};function C0({label:n,title:e,aside:t,top:i=!0}){return C.jsxs("div",{className:`intro ${i?"intro--top":""}`,children:[C.jsx("div",{children:C.jsx(pi,{as:i?"h1":"h2",className:"h3x intro__title",children:e})}),t&&C.jsx("p",{className:"intro__aside",children:t})]})}function mT({size:n}){const e=[["Property size",`${n} sq yds`],["Year of build","2024"],["Property status","Ongoing"],["Property type","Villa"]];return C.jsx("dl",{className:"specs",children:e.map(([t,i])=>C.jsxs("div",{children:[C.jsxs("dt",{children:[t,":"]}),C.jsx("dd",{children:i})]},t))})}function gT({children:n}){return C.jsxs("p",{className:"pin",children:[C.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":"true",children:[C.jsx("path",{d:"M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"}),C.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n]})}function _T(){return C.jsxs("section",{className:"sec upcoming",children:[C.jsxs("div",{className:"intro",children:[C.jsx("div",{children:C.jsx(pi,{className:"h3x intro__title",children:Vp.title})}),C.jsx("p",{className:"intro__aside intro__aside--plain",children:Vp.body})]}),C.jsxs("div",{className:"arriving",children:[C.jsx("span",{"aria-hidden":"true",children:"Arriving"}),C.jsx(wc,{className:"arriving__img",src:Vp.img,alt:"Upcoming Kaanan villa with pool courtyard"}),C.jsx("span",{"aria-hidden":"true",children:"Shortly"}),C.jsx("h2",{className:"sr-only",children:"Arriving shortly"})]})]})}function vT({v:n,cta:e="Explore villa"}){return C.jsxs("article",{className:"vcard",children:[C.jsxs("div",{className:"vcard__head",children:[C.jsxs("div",{children:[C.jsx("h3",{children:n.name}),C.jsx(gT,{children:n.facing})]}),C.jsxs(wr,{className:"btn",to:`/villas/${n.slug}`,children:[e," ",C.jsx("span",{"aria-hidden":"true",children:"→"})]})]}),C.jsx(wr,{to:`/villas/${n.slug}`,className:"vcard__img",tabIndex:-1,"aria-hidden":"true",children:C.jsx("img",{src:n.card,alt:"",loading:"lazy"})})]})}function mI(){return C.jsxs(C.Fragment,{children:[C.jsxs("section",{className:"sec page-top",children:[C.jsx(wc,{src:Ui.heroImg,alt:"Double-height living room with a library wall",className:"widen--hero"}),C.jsx(C0,{label:Ui.label,title:Ui.title,aside:Ui.aside})]}),C.jsx(gI,{}),C.jsxs("section",{className:"quote",children:[C.jsx(pi,{as:"blockquote",mode:"ink",className:"quote__text",children:Ui.quote}),C.jsx("p",{className:"quote__by",children:Ui.quoteBy})]}),C.jsx("section",{className:"sec",children:C.jsx(pi,{className:"h3x commit__title",children:Ui.commitTitle})}),C.jsx(_I,{}),C.jsx(Ah,{})]})}function gI(){const n=de.useRef(null);return Mh(n,e=>{e.querySelectorAll("[data-to]").forEach(t=>{const i={v:+t.dataset.from};da.to(i,{v:+t.dataset.to,duration:1.6,ease:"power2.out",onUpdate:()=>{t.textContent=Math.round(i.v)},scrollTrigger:{trigger:e,start:"top 70%",once:!0}})})}),C.jsxs("section",{className:"sec stats",ref:n,children:[C.jsxs("div",{className:"stats__intro",children:[C.jsx("h2",{children:Ui.qualityTitle}),C.jsx("p",{className:"muted body-lg",children:Ui.qualityBody})]}),Ui.stats.map(e=>C.jsxs("div",{className:"stat",children:[C.jsxs("p",{className:"stat__num",children:[C.jsx("span",{"data-from":e.from,"data-to":e.to,children:e.to}),e.suffix]}),C.jsx("p",{className:"stat__label",children:e.label}),C.jsx("p",{className:"stat__foot",children:e.foot})]},e.label))]})}function _I(){const n=[...Ui.commitments,...Ui.commitments];return C.jsx("div",{className:"marquee",role:"list",children:C.jsx("div",{className:"marquee__track",children:n.map((e,t)=>C.jsxs("article",{className:"commit",role:"listitem","aria-hidden":t>=Ui.commitments.length||void 0,children:[C.jsx("div",{className:"commit__img",children:C.jsx("img",{src:e.img,alt:"",loading:"lazy"})}),C.jsx("h3",{children:e.title}),C.jsx("p",{children:e.body})]},t))})})}const vI=["M0 70 C120 70 200 66 250 70 C300 74 330 60 330 90 L330 240","M330 240 C330 262 300 262 300 290 C300 320 360 320 360 290 C360 262 330 262 330 240","M250 70 C430 70 470 64 520 70 C560 74 560 90 560 150 L560 200","M560 200 C560 222 530 222 530 250 C530 280 590 280 590 250 C590 222 560 222 560 200","M520 70 C640 70 700 70 730 90 L730 180 C730 200 700 200 700 228 C700 258 760 258 760 228 C760 200 730 200 730 180","M180 560 L180 470 C180 430 230 430 240 470 C250 520 260 520 300 500 C360 470 600 470 660 500 C700 520 720 520 730 470 C740 430 790 430 790 470 L790 560","M210 560 L210 600 M760 560 L760 600 M180 560 C300 590 680 590 790 560","M240 470 C300 440 420 440 480 470 C540 440 660 440 730 470","M0 600 C150 600 300 606 900 600"];function xI({className:n=""}){const e=de.useRef(null);return Mh(e,t=>{const i=t.querySelectorAll("path");i.forEach(r=>{const s=r.getTotalLength();r.style.strokeDasharray=s,r.style.strokeDashoffset=s}),da.to(i,{strokeDashoffset:0,ease:"none",stagger:.08,scrollTrigger:{trigger:t,start:"top 85%",end:"bottom 55%",scrub:!0}})}),C.jsx("svg",{ref:e,className:n,viewBox:"0 0 900 640",fill:"none",stroke:"#6f6f6a",strokeWidth:"2.4",strokeLinecap:"round","aria-hidden":"true",children:vI.map((t,i)=>C.jsx("path",{d:t},i))})}const SI={Clubhouse:"M8 40h32M12 40V22h24v18M10 22l14-10 14 10M20 40v-9h8v9M16 28h3M29 28h3","Badminton Court":"M30 10a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM24 24 10 38M8 36l4 4M33 14l-6 6M36 18l-6 6","Half Court":"M12 10h24v14H12zM18 24h12l-2 14h-8zM20 28h8M19 33h10M24 10v6","Play Garden":"M10 40V16l8-6 8 6v24M10 22h16M26 24l12 16M14 30h8M34 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"};function yI(){const n=pI;return C.jsxs(C.Fragment,{children:[C.jsxs("section",{className:"sec page-top",children:[C.jsx(C0,{label:n.label,title:n.title,aside:n.aside}),C.jsx(wc,{src:n.heroImg,alt:"Kaanan Grove street frontage"})]}),C.jsxs("section",{className:"why-choose",children:[C.jsx(xI,{className:"why-choose__art"}),C.jsxs("div",{children:[C.jsx(pi,{className:"h2",children:n.whyTitle}),C.jsx("p",{className:"muted small why-choose__body",children:n.whyBody})]})]}),C.jsx("section",{className:"desc",style:{backgroundImage:`url(${n.backdrop})`},children:C.jsxs("div",{className:"desc__copy",children:[C.jsx("h2",{children:n.descTitle}),C.jsx("p",{children:n.descBody}),C.jsx(wr,{to:"/contact",className:"link-arrow",children:"Schedule a visit →"}),C.jsx("ul",{className:"amen",children:n.amenities.map(e=>C.jsxs("li",{children:[C.jsx("svg",{viewBox:"0 0 48 48",width:"64",height:"64",fill:"none",stroke:"#7c7c76",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:C.jsx("path",{d:SI[e]})}),C.jsx("span",{children:e})]},e))})]})}),C.jsx("section",{className:"sec plist",children:Zd.map(e=>C.jsxs("div",{className:"plist__item",children:[C.jsx(vT,{v:{...e,name:e.project}}),C.jsx(mT,{size:e.sizes[e.sizes.length-1].size})]},e.slug))}),C.jsx(_T,{}),C.jsx(Ah,{})]})}function xT(){return C.jsxs("section",{className:"sec page-top notfound",children:[C.jsx("h1",{className:"h2",children:"This path leads nowhere, yet."}),C.jsx("p",{className:"muted body-lg",children:"The page you were looking for has moved or never existed."}),C.jsx(wr,{className:"btn",to:"/",children:"Back to home"})]})}function MI(){const{slug:n}=MR(),e=Zd.find(a=>a.slug===n),[t,i]=de.useState(0);if(!e)return C.jsx(xT,{});const r=e.sizes[Math.min(t,e.sizes.length-1)],s=Zd.filter(a=>a.slug!==e.slug);return C.jsxs(C.Fragment,{children:[C.jsxs("section",{className:"sec page-top villa-head",children:[C.jsxs("div",{children:[C.jsx("h1",{className:"h3x",children:e.name}),C.jsx(gT,{children:e.facing})]}),e.sizes.length>1&&C.jsx("div",{className:"tabs",role:"tablist","aria-label":"Plot size",children:e.sizes.map((a,o)=>C.jsxs("button",{role:"tab","aria-selected":o===t,className:o===t?"on":"",onClick:()=>i(o),children:[a.size," sq yds"]},a.size))})]}),C.jsx("div",{className:"sec villa-hero",children:C.jsx("img",{src:e.hero,alt:`${e.name} facade`})}),C.jsx("div",{className:"sec",children:C.jsx(mT,{size:r.size})}),C.jsxs("section",{className:"sec",children:[C.jsx("h2",{className:"h3x sub",children:"Floor plans"}),C.jsx("figure",{className:"plans",children:C.jsx("img",{src:r.plan,alt:`${e.name} ${r.size} sq yds: ground, first and second floor plans, ${r.built} sq ft built-up`,loading:"lazy"},r.plan)})]}),C.jsxs("section",{className:"sec",children:[C.jsx("h2",{className:"h3x sub",children:"Inside the villa"}),C.jsx("div",{className:"mosaic",children:e.gallery.map((a,o)=>C.jsx("div",{className:`mosaic__i mosaic__i--${o}`,children:C.jsx("img",{src:a,alt:"",loading:"lazy"})},o))})]}),C.jsxs("section",{className:"sec",children:[C.jsx(pi,{className:"h3x sub",children:"The other houses in the grove"}),C.jsx("div",{className:"grid2",children:s.map(a=>C.jsx(vT,{v:a,cta:"View details"},a.slug))})]}),C.jsx(_T,{}),C.jsx(Ah,{})]})}const EI=[{name:"name",label:"Your name",required:!0,type:"text",auto:"name"},{name:"email",label:"Your email address",required:!0,type:"email",auto:"email"},{name:"phone",label:"Your phone",type:"tel",auto:"tel"}];function TI(){const[n,e]=de.useState({status:"idle",errors:{}});async function t(r){var l;r.preventDefault();const s=r.currentTarget,a=Object.fromEntries(new FormData(s)),o={};if(String(a.name||"").trim()||(o.name="Please tell us your name."),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(a.email||"").trim())||(o.email="Please enter a valid email address."),Object.keys(o).length){e({status:"error",errors:o}),(l=s.querySelector(`[name="${Object.keys(o)[0]}"]`))==null||l.focus();return}e({status:"sending",errors:{}});try{const u=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),c=await u.json().catch(()=>({}));u.ok?(r.target.reset(),e({status:"sent",errors:{}})):e({status:"error",errors:c.errors||{}})}catch{e({status:"error",errors:{form:`Could not send. Email us at ${Zt.email}.`}})}}const i=n.errors;return C.jsxs(C.Fragment,{children:[C.jsxs("section",{className:"sec page-top",children:[C.jsx(wc,{src:Ps.heroImg,alt:"Kaanan villas behind their planted frontage",className:"widen--hero"}),C.jsx(C0,{label:Ps.label,title:Ps.title,aside:Ps.aside})]}),C.jsxs("section",{className:"contact",children:[C.jsx("div",{className:"contact__media",children:C.jsx("img",{src:Ps.darkImg,alt:"",loading:"lazy"})}),C.jsxs("div",{className:"contact__grid",children:[C.jsxs("div",{className:"contact__info",children:[C.jsx("h2",{children:Ps.city}),C.jsxs("div",{className:"contact__cols",children:[C.jsxs("div",{children:[C.jsx("h3",{children:Ps.country}),C.jsx("p",{children:Zt.address})]}),C.jsxs("div",{children:[C.jsx("h3",{children:"Get in touch"}),C.jsx("p",{children:C.jsx("a",{href:`tel:${Zt.phone.replace(/\s/g,"")}`,children:Zt.phone})}),C.jsx("p",{children:C.jsx("a",{className:"u",href:`mailto:${Zt.email}`,children:Zt.email})})]})]})]}),C.jsxs("form",{className:"form",onSubmit:t,noValidate:!0,children:[C.jsx("p",{className:"form__card",children:Ps.card}),EI.map(r=>C.jsxs("label",{className:"field",children:[C.jsxs("span",{className:"sr-only",children:[r.label,r.required?" (required)":""]}),C.jsx("input",{name:r.name,type:r.type,autoComplete:r.auto,placeholder:`${r.label}${r.required?" *":""}`,required:r.required,"aria-invalid":!!i[r.name],"aria-describedby":i[r.name]?`${r.name}-err`:void 0}),i[r.name]&&C.jsx("em",{id:`${r.name}-err`,children:i[r.name]})]},r.name)),C.jsxs("label",{className:"field",children:[C.jsx("span",{className:"sr-only",children:"Your message"}),C.jsx("textarea",{name:"message",rows:"3",placeholder:"Your message","aria-invalid":!!i.message}),i.message&&C.jsx("em",{children:i.message})]}),C.jsx("button",{className:"btn btn--send",disabled:n.status==="sending",children:n.status==="sending"?"Sending…":"Send inquiry"}),C.jsxs("p",{className:"form__status",role:"status",children:[n.status==="sent"&&"Thank you. An architect will call you within a day.",i.form]})]})]})]}),C.jsx(pT,{})]})}function wI(){const{pathname:n}=fo();return de.useEffect(()=>{var a;const e="Kaanan — Courtyard Villas in a Planted Grove",t=n.match(/^\/villas\/([^/]+)/),r=t?(a=Zd.find(o=>o.slug===t[1]))==null?void 0:a.name:{"/about":"Our Story","/projects":"Residences","/contact":"Visit"}[n];document.title=n==="/"?e:r?`${r} — Kaanan`:"Page not found — Kaanan",window.scrollTo(0,0);const s=setTimeout(()=>Qe.refresh(),300);return()=>clearTimeout(s)},[n]),C.jsxs(C.Fragment,{children:[C.jsx("a",{className:"skip",href:"#main",children:"Skip to content"}),C.jsx(Bb,{}),C.jsx("main",{id:"main",children:C.jsxs(kR,{children:[C.jsx(Da,{path:"/",element:C.jsx(dI,{})}),C.jsx(Da,{path:"/about",element:C.jsx(mI,{})}),C.jsx(Da,{path:"/projects",element:C.jsx(yI,{})}),C.jsx(Da,{path:"/villas/:slug",element:C.jsx(MI,{})}),C.jsx(Da,{path:"/contact",element:C.jsx(TI,{})}),C.jsx(Da,{path:"*",element:C.jsx(xT,{})})]})}),C.jsx(zb,{})]})}GM(document.getElementById("root")).render(C.jsx($R,{children:C.jsx(wI,{})}));
