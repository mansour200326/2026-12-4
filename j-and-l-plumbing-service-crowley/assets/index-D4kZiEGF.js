var HS=Object.defineProperty;var US=(r,e,n)=>e in r?HS(r,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):r[e]=n;var ne=(r,e,n)=>US(r,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function $S(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Jd={exports:{}},Ua={},Zd={exports:{}},Oe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dy;function YS(){if(dy)return Oe;dy=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function x(L){return L===null||typeof L!="object"?null:(L=v&&L[v]||L["@@iterator"],typeof L=="function"?L:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,S={};function k(L,$,xe){this.props=L,this.context=$,this.refs=S,this.updater=xe||w}k.prototype.isReactComponent={},k.prototype.setState=function(L,$){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,$,"setState")},k.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function C(){}C.prototype=k.prototype;function j(L,$,xe){this.props=L,this.context=$,this.refs=S,this.updater=xe||w}var N=j.prototype=new C;N.constructor=j,b(N,k.prototype),N.isPureReactComponent=!0;var P=Array.isArray,A=Object.prototype.hasOwnProperty,z={current:null},R={key:!0,ref:!0,__self:!0,__source:!0};function I(L,$,xe){var fe,we={},_e=null,Se=null;if($!=null)for(fe in $.ref!==void 0&&(Se=$.ref),$.key!==void 0&&(_e=""+$.key),$)A.call($,fe)&&!R.hasOwnProperty(fe)&&(we[fe]=$[fe]);var Ce=arguments.length-2;if(Ce===1)we.children=xe;else if(1<Ce){for(var Pe=Array(Ce),pt=0;pt<Ce;pt++)Pe[pt]=arguments[pt+2];we.children=Pe}if(L&&L.defaultProps)for(fe in Ce=L.defaultProps,Ce)we[fe]===void 0&&(we[fe]=Ce[fe]);return{$$typeof:r,type:L,key:_e,ref:Se,props:we,_owner:z.current}}function W(L,$){return{$$typeof:r,type:L.type,key:$,ref:L.ref,props:L.props,_owner:L._owner}}function O(L){return typeof L=="object"&&L!==null&&L.$$typeof===r}function Z(L){var $={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(xe){return $[xe]})}var Y=/\/+/g;function he(L,$){return typeof L=="object"&&L!==null&&L.key!=null?Z(""+L.key):$.toString(36)}function se(L,$,xe,fe,we){var _e=typeof L;(_e==="undefined"||_e==="boolean")&&(L=null);var Se=!1;if(L===null)Se=!0;else switch(_e){case"string":case"number":Se=!0;break;case"object":switch(L.$$typeof){case r:case e:Se=!0}}if(Se)return Se=L,we=we(Se),L=fe===""?"."+he(Se,0):fe,P(we)?(xe="",L!=null&&(xe=L.replace(Y,"$&/")+"/"),se(we,$,xe,"",function(pt){return pt})):we!=null&&(O(we)&&(we=W(we,xe+(!we.key||Se&&Se.key===we.key?"":(""+we.key).replace(Y,"$&/")+"/")+L)),$.push(we)),1;if(Se=0,fe=fe===""?".":fe+":",P(L))for(var Ce=0;Ce<L.length;Ce++){_e=L[Ce];var Pe=fe+he(_e,Ce);Se+=se(_e,$,xe,Pe,we)}else if(Pe=x(L),typeof Pe=="function")for(L=Pe.call(L),Ce=0;!(_e=L.next()).done;)_e=_e.value,Pe=fe+he(_e,Ce++),Se+=se(_e,$,xe,Pe,we);else if(_e==="object")throw $=String(L),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return Se}function pe(L,$,xe){if(L==null)return L;var fe=[],we=0;return se(L,fe,"","",function(_e){return $.call(xe,_e,we++)}),fe}function ce(L){if(L._status===-1){var $=L._result;$=$(),$.then(function(xe){(L._status===0||L._status===-1)&&(L._status=1,L._result=xe)},function(xe){(L._status===0||L._status===-1)&&(L._status=2,L._result=xe)}),L._status===-1&&(L._status=0,L._result=$)}if(L._status===1)return L._result.default;throw L._result}var te={current:null},U={transition:null},Q={ReactCurrentDispatcher:te,ReactCurrentBatchConfig:U,ReactCurrentOwner:z};function T(){throw Error("act(...) is not supported in production builds of React.")}return Oe.Children={map:pe,forEach:function(L,$,xe){pe(L,function(){$.apply(this,arguments)},xe)},count:function(L){var $=0;return pe(L,function(){$++}),$},toArray:function(L){return pe(L,function($){return $})||[]},only:function(L){if(!O(L))throw Error("React.Children.only expected to receive a single React element child.");return L}},Oe.Component=k,Oe.Fragment=n,Oe.Profiler=o,Oe.PureComponent=j,Oe.StrictMode=i,Oe.Suspense=d,Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,Oe.act=T,Oe.cloneElement=function(L,$,xe){if(L==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+L+".");var fe=b({},L.props),we=L.key,_e=L.ref,Se=L._owner;if($!=null){if($.ref!==void 0&&(_e=$.ref,Se=z.current),$.key!==void 0&&(we=""+$.key),L.type&&L.type.defaultProps)var Ce=L.type.defaultProps;for(Pe in $)A.call($,Pe)&&!R.hasOwnProperty(Pe)&&(fe[Pe]=$[Pe]===void 0&&Ce!==void 0?Ce[Pe]:$[Pe])}var Pe=arguments.length-2;if(Pe===1)fe.children=xe;else if(1<Pe){Ce=Array(Pe);for(var pt=0;pt<Pe;pt++)Ce[pt]=arguments[pt+2];fe.children=Ce}return{$$typeof:r,type:L.type,key:we,ref:_e,props:fe,_owner:Se}},Oe.createContext=function(L){return L={$$typeof:u,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},L.Provider={$$typeof:l,_context:L},L.Consumer=L},Oe.createElement=I,Oe.createFactory=function(L){var $=I.bind(null,L);return $.type=L,$},Oe.createRef=function(){return{current:null}},Oe.forwardRef=function(L){return{$$typeof:c,render:L}},Oe.isValidElement=O,Oe.lazy=function(L){return{$$typeof:m,_payload:{_status:-1,_result:L},_init:ce}},Oe.memo=function(L,$){return{$$typeof:p,type:L,compare:$===void 0?null:$}},Oe.startTransition=function(L){var $=U.transition;U.transition={};try{L()}finally{U.transition=$}},Oe.unstable_act=T,Oe.useCallback=function(L,$){return te.current.useCallback(L,$)},Oe.useContext=function(L){return te.current.useContext(L)},Oe.useDebugValue=function(){},Oe.useDeferredValue=function(L){return te.current.useDeferredValue(L)},Oe.useEffect=function(L,$){return te.current.useEffect(L,$)},Oe.useId=function(){return te.current.useId()},Oe.useImperativeHandle=function(L,$,xe){return te.current.useImperativeHandle(L,$,xe)},Oe.useInsertionEffect=function(L,$){return te.current.useInsertionEffect(L,$)},Oe.useLayoutEffect=function(L,$){return te.current.useLayoutEffect(L,$)},Oe.useMemo=function(L,$){return te.current.useMemo(L,$)},Oe.useReducer=function(L,$,xe){return te.current.useReducer(L,$,xe)},Oe.useRef=function(L){return te.current.useRef(L)},Oe.useState=function(L){return te.current.useState(L)},Oe.useSyncExternalStore=function(L,$,xe){return te.current.useSyncExternalStore(L,$,xe)},Oe.useTransition=function(){return te.current.useTransition()},Oe.version="18.3.1",Oe}var hy;function Rp(){return hy||(hy=1,Zd.exports=YS()),Zd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var py;function XS(){if(py)return Ua;py=1;var r=Rp(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,p){var m,v={},x=null,w=null;p!==void 0&&(x=""+p),d.key!==void 0&&(x=""+d.key),d.ref!==void 0&&(w=d.ref);for(m in d)i.call(d,m)&&!l.hasOwnProperty(m)&&(v[m]=d[m]);if(c&&c.defaultProps)for(m in d=c.defaultProps,d)v[m]===void 0&&(v[m]=d[m]);return{$$typeof:e,type:c,key:x,ref:w,props:v,_owner:o.current}}return Ua.Fragment=n,Ua.jsx=u,Ua.jsxs=u,Ua}var my;function GS(){return my||(my=1,Jd.exports=XS()),Jd.exports}var y=GS(),G=Rp();const Bs=$S(G);var Ku={},eh={exports:{}},On={},th={exports:{}},nh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gy;function KS(){return gy||(gy=1,(function(r){function e(U,Q){var T=U.length;U.push(Q);e:for(;0<T;){var L=T-1>>>1,$=U[L];if(0<o($,Q))U[L]=Q,U[T]=$,T=L;else break e}}function n(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var Q=U[0],T=U.pop();if(T!==Q){U[0]=T;e:for(var L=0,$=U.length,xe=$>>>1;L<xe;){var fe=2*(L+1)-1,we=U[fe],_e=fe+1,Se=U[_e];if(0>o(we,T))_e<$&&0>o(Se,we)?(U[L]=Se,U[_e]=T,L=_e):(U[L]=we,U[fe]=T,L=fe);else if(_e<$&&0>o(Se,T))U[L]=Se,U[_e]=T,L=_e;else break e}}return Q}function o(U,Q){var T=U.sortIndex-Q.sortIndex;return T!==0?T:U.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();r.unstable_now=function(){return u.now()-c}}var d=[],p=[],m=1,v=null,x=3,w=!1,b=!1,S=!1,k=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,j=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(U){for(var Q=n(p);Q!==null;){if(Q.callback===null)i(p);else if(Q.startTime<=U)i(p),Q.sortIndex=Q.expirationTime,e(d,Q);else break;Q=n(p)}}function P(U){if(S=!1,N(U),!b)if(n(d)!==null)b=!0,ce(A);else{var Q=n(p);Q!==null&&te(P,Q.startTime-U)}}function A(U,Q){b=!1,S&&(S=!1,C(I),I=-1),w=!0;var T=x;try{for(N(Q),v=n(d);v!==null&&(!(v.expirationTime>Q)||U&&!Z());){var L=v.callback;if(typeof L=="function"){v.callback=null,x=v.priorityLevel;var $=L(v.expirationTime<=Q);Q=r.unstable_now(),typeof $=="function"?v.callback=$:v===n(d)&&i(d),N(Q)}else i(d);v=n(d)}if(v!==null)var xe=!0;else{var fe=n(p);fe!==null&&te(P,fe.startTime-Q),xe=!1}return xe}finally{v=null,x=T,w=!1}}var z=!1,R=null,I=-1,W=5,O=-1;function Z(){return!(r.unstable_now()-O<W)}function Y(){if(R!==null){var U=r.unstable_now();O=U;var Q=!0;try{Q=R(!0,U)}finally{Q?he():(z=!1,R=null)}}else z=!1}var he;if(typeof j=="function")he=function(){j(Y)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,pe=se.port2;se.port1.onmessage=Y,he=function(){pe.postMessage(null)}}else he=function(){k(Y,0)};function ce(U){R=U,z||(z=!0,he())}function te(U,Q){I=k(function(){U(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(U){U.callback=null},r.unstable_continueExecution=function(){b||w||(b=!0,ce(A))},r.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<U?Math.floor(1e3/U):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_getFirstCallbackNode=function(){return n(d)},r.unstable_next=function(U){switch(x){case 1:case 2:case 3:var Q=3;break;default:Q=x}var T=x;x=Q;try{return U()}finally{x=T}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(U,Q){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var T=x;x=U;try{return Q()}finally{x=T}},r.unstable_scheduleCallback=function(U,Q,T){var L=r.unstable_now();switch(typeof T=="object"&&T!==null?(T=T.delay,T=typeof T=="number"&&0<T?L+T:L):T=L,U){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=T+$,U={id:m++,callback:Q,priorityLevel:U,startTime:T,expirationTime:$,sortIndex:-1},T>L?(U.sortIndex=T,e(p,U),n(d)===null&&U===n(p)&&(S?(C(I),I=-1):S=!0,te(P,T-L))):(U.sortIndex=$,e(d,U),b||w||(b=!0,ce(A))),U},r.unstable_shouldYield=Z,r.unstable_wrapCallback=function(U){var Q=x;return function(){var T=x;x=Q;try{return U.apply(this,arguments)}finally{x=T}}}})(nh)),nh}var yy;function qS(){return yy||(yy=1,th.exports=KS()),th.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vy;function QS(){if(vy)return On;vy=1;var r=Rp(),e=qS();function n(t){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function l(t,s){u(t,s),u(t+"Capture",s)}function u(t,s){for(o[t]=s,t=0;t<s.length;t++)i.add(s[t])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function x(t){return d.call(v,t)?!0:d.call(m,t)?!1:p.test(t)?v[t]=!0:(m[t]=!0,!1)}function w(t,s,a,f){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function b(t,s,a,f){if(s===null||typeof s>"u"||w(t,s,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function S(t,s,a,f,h,g,_){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=t,this.type=s,this.sanitizeURL=g,this.removeEmptyString=_}var k={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){k[t]=new S(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var s=t[0];k[s]=new S(s,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){k[t]=new S(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){k[t]=new S(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){k[t]=new S(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){k[t]=new S(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){k[t]=new S(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){k[t]=new S(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){k[t]=new S(t,5,!1,t.toLowerCase(),null,!1,!1)});var C=/[\-:]([a-z])/g;function j(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var s=t.replace(C,j);k[s]=new S(s,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var s=t.replace(C,j);k[s]=new S(s,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var s=t.replace(C,j);k[s]=new S(s,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){k[t]=new S(t,1,!1,t.toLowerCase(),null,!1,!1)}),k.xlinkHref=new S("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){k[t]=new S(t,1,!1,t.toLowerCase(),null,!0,!0)});function N(t,s,a,f){var h=k.hasOwnProperty(s)?k[s]:null;(h!==null?h.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(b(s,a,h,f)&&(a=null),f||h===null?x(s)&&(a===null?t.removeAttribute(s):t.setAttribute(s,""+a)):h.mustUseProperty?t[h.propertyName]=a===null?h.type===3?!1:"":a:(s=h.attributeName,f=h.attributeNamespace,a===null?t.removeAttribute(s):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,f?t.setAttributeNS(f,s,a):t.setAttribute(s,a))))}var P=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,A=Symbol.for("react.element"),z=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),I=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),O=Symbol.for("react.provider"),Z=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),te=Symbol.for("react.offscreen"),U=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=U&&t[U]||t["@@iterator"],typeof t=="function"?t:null)}var T=Object.assign,L;function $(t){if(L===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);L=s&&s[1]||""}return`
`+L+t}var xe=!1;function fe(t,s){if(!t||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(B){var f=B}Reflect.construct(t,[],s)}else{try{s.call()}catch(B){f=B}t.call(s.prototype)}else{try{throw Error()}catch(B){f=B}t()}}catch(B){if(B&&f&&typeof B.stack=="string"){for(var h=B.stack.split(`
`),g=f.stack.split(`
`),_=h.length-1,E=g.length-1;1<=_&&0<=E&&h[_]!==g[E];)E--;for(;1<=_&&0<=E;_--,E--)if(h[_]!==g[E]){if(_!==1||E!==1)do if(_--,E--,0>E||h[_]!==g[E]){var F=`
`+h[_].replace(" at new "," at ");return t.displayName&&F.includes("<anonymous>")&&(F=F.replace("<anonymous>",t.displayName)),F}while(1<=_&&0<=E);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?$(t):""}function we(t){switch(t.tag){case 5:return $(t.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return t=fe(t.type,!1),t;case 11:return t=fe(t.type.render,!1),t;case 1:return t=fe(t.type,!0),t;default:return""}}function _e(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case R:return"Fragment";case z:return"Portal";case W:return"Profiler";case I:return"StrictMode";case he:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Z:return(t.displayName||"Context")+".Consumer";case O:return(t._context.displayName||"Context")+".Provider";case Y:var s=t.render;return t=t.displayName,t||(t=s.displayName||s.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return s=t.displayName||null,s!==null?s:_e(t.type)||"Memo";case ce:s=t._payload,t=t._init;try{return _e(t(s))}catch{}}return null}function Se(t){var s=t.type;switch(t.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=s.render,t=t.displayName||t.name||"",s.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _e(s);case 8:return s===I?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var s=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function pt(t){var s=Pe(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,s),f=""+t[s];if(!t.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,g=a.set;return Object.defineProperty(t,s,{configurable:!0,get:function(){return h.call(this)},set:function(_){f=""+_,g.call(this,_)}}),Object.defineProperty(t,s,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(_){f=""+_},stopTracking:function(){t._valueTracker=null,delete t[s]}}}}function xt(t){t._valueTracker||(t._valueTracker=pt(t))}function zt(t){if(!t)return!1;var s=t._valueTracker;if(!s)return!0;var a=s.getValue(),f="";return t&&(f=Pe(t)?t.checked?"true":"false":t.value),t=f,t!==a?(s.setValue(t),!0):!1}function Ae(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function et(t,s){var a=s.checked;return T({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function Kt(t,s){var a=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;a=Ce(s.value!=null?s.value:a),t._wrapperState={initialChecked:f,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function tn(t,s){s=s.checked,s!=null&&N(t,"checked",s,!1)}function H(t,s){tn(t,s);var a=Ce(s.value),f=s.type;if(a!=null)f==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(f==="submit"||f==="reset"){t.removeAttribute("value");return}s.hasOwnProperty("value")?Xn(t,s.type,a):s.hasOwnProperty("defaultValue")&&Xn(t,s.type,Ce(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(t.defaultChecked=!!s.defaultChecked)}function nn(t,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+t._wrapperState.initialValue,a||s===t.value||(t.value=s),t.defaultValue=s}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Xn(t,s,a){(s!=="number"||Ae(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var Pn=Array.isArray;function $e(t,s,a,f){if(t=t.options,s){s={};for(var h=0;h<a.length;h++)s["$"+a[h]]=!0;for(a=0;a<t.length;a++)h=s.hasOwnProperty("$"+t[a].value),t[a].selected!==h&&(t[a].selected=h),h&&f&&(t[a].defaultSelected=!0)}else{for(a=""+Ce(a),s=null,h=0;h<t.length;h++){if(t[h].value===a){t[h].selected=!0,f&&(t[h].defaultSelected=!0);return}s!==null||t[h].disabled||(s=t[h])}s!==null&&(s.selected=!0)}}function Gn(t,s){if(s.dangerouslySetInnerHTML!=null)throw Error(n(91));return T({},s,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jr(t,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(n(92));if(Pn(a)){if(1<a.length)throw Error(n(93));a=a[0]}s=a}s==null&&(s=""),a=s}t._wrapperState={initialValue:Ce(a)}}function Xr(t,s){var a=Ce(s.value),f=Ce(s.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),s.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),f!=null&&(t.defaultValue=""+f)}function wt(t){var s=t.textContent;s===t._wrapperState.initialValue&&s!==""&&s!==null&&(t.value=s)}function Nr(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function tt(t,s){return t==null||t==="http://www.w3.org/1999/xhtml"?Nr(s):t==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var rn,pn=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,f,h){MSApp.execUnsafeLocalFunction(function(){return t(s,a,f,h)})}:t})(function(t,s){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=s;else{for(rn=rn||document.createElement("div"),rn.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=rn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;s.firstChild;)t.appendChild(s.firstChild)}});function mn(t,s){if(s){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=s;return}}t.textContent=s}var Fr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},mt=["Webkit","ms","Moz","O"];Object.keys(Fr).forEach(function(t){mt.forEach(function(s){s=s+t.charAt(0).toUpperCase()+t.substring(1),Fr[s]=Fr[t]})});function xs(t,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||Fr.hasOwnProperty(t)&&Fr[t]?(""+s).trim():s+"px"}function dr(t,s){t=t.style;for(var a in s)if(s.hasOwnProperty(a)){var f=a.indexOf("--")===0,h=xs(a,s[a],f);a==="float"&&(a="cssFloat"),f?t.setProperty(a,h):t[a]=h}}var Li=T({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Gr(t,s){if(s){if(Li[t]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(n(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(n(61))}if(s.style!=null&&typeof s.style!="object")throw Error(n(62))}}function hr(t,s){if(t.indexOf("-")===-1)return typeof s.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lr=null;function je(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Mr=null,It=null,Vt=null;function jn(t){if(t=ja(t)){if(typeof Mr!="function")throw Error(n(280));var s=t.stateNode;s&&(s=cu(s),Mr(t.stateNode,t.type,s))}}function Kr(t){It?Vt?Vt.push(t):Vt=[t]:It=t}function di(){if(It){var t=It,s=Vt;if(Vt=It=null,jn(t),s)for(t=0;t<s.length;t++)jn(s[t])}}function pr(t,s){return t(s)}function Mi(){}var Te=!1;function ge(t,s,a){if(Te)return t(s,a);Te=!0;try{return pr(t,s,a)}finally{Te=!1,(It!==null||Vt!==null)&&(Mi(),di())}}function ze(t,s){var a=t.stateNode;if(a===null)return null;var f=cu(a);if(f===null)return null;a=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(t=t.type,f=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!f;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,s,typeof a));return a}var ee=!1;if(c)try{var be={};Object.defineProperty(be,"passive",{get:function(){ee=!0}}),window.addEventListener("test",be,be),window.removeEventListener("test",be,be)}catch{ee=!1}function me(t,s,a,f,h,g,_,E,F){var B=Array.prototype.slice.call(arguments,3);try{s.apply(a,B)}catch(K){this.onError(K)}}var ke=!1,lt=null,Fe=!1,nt=null,Bt={onError:function(t){ke=!0,lt=t}};function st(t,s,a,f,h,g,_,E,F){ke=!1,lt=null,me.apply(Bt,arguments)}function Qe(t,s,a,f,h,g,_,E,F){if(st.apply(this,arguments),ke){if(ke){var B=lt;ke=!1,lt=null}else throw Error(n(198));Fe||(Fe=!0,nt=B)}}function Ie(t){var s=t,a=t;if(t.alternate)for(;s.return;)s=s.return;else{t=s;do s=t,(s.flags&4098)!==0&&(a=s.return),t=s.return;while(t)}return s.tag===3?a:null}function Nn(t){if(t.tag===13){var s=t.memoizedState;if(s===null&&(t=t.alternate,t!==null&&(s=t.memoizedState)),s!==null)return s.dehydrated}return null}function Je(t){if(Ie(t)!==t)throw Error(n(188))}function gn(t){var s=t.alternate;if(!s){if(s=Ie(t),s===null)throw Error(n(188));return s!==t?null:t}for(var a=t,f=s;;){var h=a.return;if(h===null)break;var g=h.alternate;if(g===null){if(f=h.return,f!==null){a=f;continue}break}if(h.child===g.child){for(g=h.child;g;){if(g===a)return Je(h),t;if(g===f)return Je(h),s;g=g.sibling}throw Error(n(188))}if(a.return!==f.return)a=h,f=g;else{for(var _=!1,E=h.child;E;){if(E===a){_=!0,a=h,f=g;break}if(E===f){_=!0,f=h,a=g;break}E=E.sibling}if(!_){for(E=g.child;E;){if(E===a){_=!0,a=g,f=h;break}if(E===f){_=!0,f=g,a=h;break}E=E.sibling}if(!_)throw Error(n(189))}}if(a.alternate!==f)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:s}function Kn(t){return t=gn(t),t!==null?Tt(t):null}function Tt(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var s=Tt(t);if(s!==null)return s;t=t.sibling}return null}var Ct=e.unstable_scheduleCallback,Lt=e.unstable_cancelCallback,hi=e.unstable_shouldYield,so=e.unstable_requestPaint,De=e.unstable_now,_t=e.unstable_getCurrentPriorityLevel,Fn=e.unstable_ImmediatePriority,oo=e.unstable_UserBlockingPriority,ws=e.unstable_NormalPriority,_s=e.unstable_LowPriority,qn=e.unstable_IdlePriority,qr=null,yn=null;function Qr(t){if(yn&&typeof yn.onCommitFiberRoot=="function")try{yn.onCommitFiberRoot(qr,t,void 0,(t.current.flags&128)===128)}catch{}}var Rr=Math.clz32?Math.clz32:a2,s2=Math.log,o2=Math.LN2;function a2(t){return t>>>=0,t===0?32:31-(s2(t)/o2|0)|0}var Yl=64,Xl=4194304;function fa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Gl(t,s){var a=t.pendingLanes;if(a===0)return 0;var f=0,h=t.suspendedLanes,g=t.pingedLanes,_=a&268435455;if(_!==0){var E=_&~h;E!==0?f=fa(E):(g&=_,g!==0&&(f=fa(g)))}else _=a&~h,_!==0?f=fa(_):g!==0&&(f=fa(g));if(f===0)return 0;if(s!==0&&s!==f&&(s&h)===0&&(h=f&-f,g=s&-s,h>=g||h===16&&(g&4194240)!==0))return s;if((f&4)!==0&&(f|=a&16),s=t.entangledLanes,s!==0)for(t=t.entanglements,s&=f;0<s;)a=31-Rr(s),h=1<<a,f|=t[a],s&=~h;return f}function l2(t,s){switch(t){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function u2(t,s){for(var a=t.suspendedLanes,f=t.pingedLanes,h=t.expirationTimes,g=t.pendingLanes;0<g;){var _=31-Rr(g),E=1<<_,F=h[_];F===-1?((E&a)===0||(E&f)!==0)&&(h[_]=l2(E,s)):F<=s&&(t.expiredLanes|=E),g&=~E}}function xf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Hm(){var t=Yl;return Yl<<=1,(Yl&4194240)===0&&(Yl=64),t}function wf(t){for(var s=[],a=0;31>a;a++)s.push(t);return s}function da(t,s,a){t.pendingLanes|=s,s!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,s=31-Rr(s),t[s]=a}function c2(t,s){var a=t.pendingLanes&~s;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=s,t.mutableReadLanes&=s,t.entangledLanes&=s,s=t.entanglements;var f=t.eventTimes;for(t=t.expirationTimes;0<a;){var h=31-Rr(a),g=1<<h;s[h]=0,f[h]=-1,t[h]=-1,a&=~g}}function _f(t,s){var a=t.entangledLanes|=s;for(t=t.entanglements;a;){var f=31-Rr(a),h=1<<f;h&s|t[f]&s&&(t[f]|=s),a&=~h}}var Ye=0;function Um(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var $m,Sf,Ym,Xm,Gm,bf=!1,Kl=[],Ri=null,Ai=null,Di=null,ha=new Map,pa=new Map,Oi=[],f2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Km(t,s){switch(t){case"focusin":case"focusout":Ri=null;break;case"dragenter":case"dragleave":Ai=null;break;case"mouseover":case"mouseout":Di=null;break;case"pointerover":case"pointerout":ha.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":pa.delete(s.pointerId)}}function ma(t,s,a,f,h,g){return t===null||t.nativeEvent!==g?(t={blockedOn:s,domEventName:a,eventSystemFlags:f,nativeEvent:g,targetContainers:[h]},s!==null&&(s=ja(s),s!==null&&Sf(s)),t):(t.eventSystemFlags|=f,s=t.targetContainers,h!==null&&s.indexOf(h)===-1&&s.push(h),t)}function d2(t,s,a,f,h){switch(s){case"focusin":return Ri=ma(Ri,t,s,a,f,h),!0;case"dragenter":return Ai=ma(Ai,t,s,a,f,h),!0;case"mouseover":return Di=ma(Di,t,s,a,f,h),!0;case"pointerover":var g=h.pointerId;return ha.set(g,ma(ha.get(g)||null,t,s,a,f,h)),!0;case"gotpointercapture":return g=h.pointerId,pa.set(g,ma(pa.get(g)||null,t,s,a,f,h)),!0}return!1}function qm(t){var s=Ss(t.target);if(s!==null){var a=Ie(s);if(a!==null){if(s=a.tag,s===13){if(s=Nn(a),s!==null){t.blockedOn=s,Gm(t.priority,function(){Ym(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ql(t){if(t.blockedOn!==null)return!1;for(var s=t.targetContainers;0<s.length;){var a=Ef(t.domEventName,t.eventSystemFlags,s[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var f=new a.constructor(a.type,a);Lr=f,a.target.dispatchEvent(f),Lr=null}else return s=ja(a),s!==null&&Sf(s),t.blockedOn=a,!1;s.shift()}return!0}function Qm(t,s,a){ql(t)&&a.delete(s)}function h2(){bf=!1,Ri!==null&&ql(Ri)&&(Ri=null),Ai!==null&&ql(Ai)&&(Ai=null),Di!==null&&ql(Di)&&(Di=null),ha.forEach(Qm),pa.forEach(Qm)}function ga(t,s){t.blockedOn===s&&(t.blockedOn=null,bf||(bf=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,h2)))}function ya(t){function s(h){return ga(h,t)}if(0<Kl.length){ga(Kl[0],t);for(var a=1;a<Kl.length;a++){var f=Kl[a];f.blockedOn===t&&(f.blockedOn=null)}}for(Ri!==null&&ga(Ri,t),Ai!==null&&ga(Ai,t),Di!==null&&ga(Di,t),ha.forEach(s),pa.forEach(s),a=0;a<Oi.length;a++)f=Oi[a],f.blockedOn===t&&(f.blockedOn=null);for(;0<Oi.length&&(a=Oi[0],a.blockedOn===null);)qm(a),a.blockedOn===null&&Oi.shift()}var ao=P.ReactCurrentBatchConfig,Ql=!0;function p2(t,s,a,f){var h=Ye,g=ao.transition;ao.transition=null;try{Ye=1,kf(t,s,a,f)}finally{Ye=h,ao.transition=g}}function m2(t,s,a,f){var h=Ye,g=ao.transition;ao.transition=null;try{Ye=4,kf(t,s,a,f)}finally{Ye=h,ao.transition=g}}function kf(t,s,a,f){if(Ql){var h=Ef(t,s,a,f);if(h===null)Wf(t,s,f,Jl,a),Km(t,f);else if(d2(h,t,s,a,f))f.stopPropagation();else if(Km(t,f),s&4&&-1<f2.indexOf(t)){for(;h!==null;){var g=ja(h);if(g!==null&&$m(g),g=Ef(t,s,a,f),g===null&&Wf(t,s,f,Jl,a),g===h)break;h=g}h!==null&&f.stopPropagation()}else Wf(t,s,f,null,a)}}var Jl=null;function Ef(t,s,a,f){if(Jl=null,t=je(f),t=Ss(t),t!==null)if(s=Ie(t),s===null)t=null;else if(a=s.tag,a===13){if(t=Nn(s),t!==null)return t;t=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;t=null}else s!==t&&(t=null);return Jl=t,null}function Jm(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_t()){case Fn:return 1;case oo:return 4;case ws:case _s:return 16;case qn:return 536870912;default:return 16}default:return 16}}var zi=null,Tf=null,Zl=null;function Zm(){if(Zl)return Zl;var t,s=Tf,a=s.length,f,h="value"in zi?zi.value:zi.textContent,g=h.length;for(t=0;t<a&&s[t]===h[t];t++);var _=a-t;for(f=1;f<=_&&s[a-f]===h[g-f];f++);return Zl=h.slice(t,1<f?1-f:void 0)}function eu(t){var s=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&s===13&&(t=13)):t=s,t===10&&(t=13),32<=t||t===13?t:0}function tu(){return!0}function eg(){return!1}function Qn(t){function s(a,f,h,g,_){this._reactName=a,this._targetInst=h,this.type=f,this.nativeEvent=g,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(g):g[E]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?tu:eg,this.isPropagationStopped=eg,this}return T(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=tu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=tu)},persist:function(){},isPersistent:tu}),s}var lo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cf=Qn(lo),va=T({},lo,{view:0,detail:0}),g2=Qn(va),Pf,jf,xa,nu=T({},va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ff,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xa&&(xa&&t.type==="mousemove"?(Pf=t.screenX-xa.screenX,jf=t.screenY-xa.screenY):jf=Pf=0,xa=t),Pf)},movementY:function(t){return"movementY"in t?t.movementY:jf}}),tg=Qn(nu),y2=T({},nu,{dataTransfer:0}),v2=Qn(y2),x2=T({},va,{relatedTarget:0}),Nf=Qn(x2),w2=T({},lo,{animationName:0,elapsedTime:0,pseudoElement:0}),_2=Qn(w2),S2=T({},lo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),b2=Qn(S2),k2=T({},lo,{data:0}),ng=Qn(k2),E2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},T2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},C2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function P2(t){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(t):(t=C2[t])?!!s[t]:!1}function Ff(){return P2}var j2=T({},va,{key:function(t){if(t.key){var s=E2[t.key]||t.key;if(s!=="Unidentified")return s}return t.type==="keypress"?(t=eu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?T2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ff,charCode:function(t){return t.type==="keypress"?eu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?eu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),N2=Qn(j2),F2=T({},nu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rg=Qn(F2),L2=T({},va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ff}),M2=Qn(L2),R2=T({},lo,{propertyName:0,elapsedTime:0,pseudoElement:0}),A2=Qn(R2),D2=T({},nu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),O2=Qn(D2),z2=[9,13,27,32],Lf=c&&"CompositionEvent"in window,wa=null;c&&"documentMode"in document&&(wa=document.documentMode);var I2=c&&"TextEvent"in window&&!wa,ig=c&&(!Lf||wa&&8<wa&&11>=wa),sg=" ",og=!1;function ag(t,s){switch(t){case"keyup":return z2.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var uo=!1;function V2(t,s){switch(t){case"compositionend":return lg(s);case"keypress":return s.which!==32?null:(og=!0,sg);case"textInput":return t=s.data,t===sg&&og?null:t;default:return null}}function B2(t,s){if(uo)return t==="compositionend"||!Lf&&ag(t,s)?(t=Zm(),Zl=Tf=zi=null,uo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return ig&&s.locale!=="ko"?null:s.data;default:return null}}var W2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ug(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s==="input"?!!W2[t.type]:s==="textarea"}function cg(t,s,a,f){Kr(f),s=au(s,"onChange"),0<s.length&&(a=new Cf("onChange","change",null,a,f),t.push({event:a,listeners:s}))}var _a=null,Sa=null;function H2(t){Pg(t,0)}function ru(t){var s=mo(t);if(zt(s))return t}function U2(t,s){if(t==="change")return s}var fg=!1;if(c){var Mf;if(c){var Rf="oninput"in document;if(!Rf){var dg=document.createElement("div");dg.setAttribute("oninput","return;"),Rf=typeof dg.oninput=="function"}Mf=Rf}else Mf=!1;fg=Mf&&(!document.documentMode||9<document.documentMode)}function hg(){_a&&(_a.detachEvent("onpropertychange",pg),Sa=_a=null)}function pg(t){if(t.propertyName==="value"&&ru(Sa)){var s=[];cg(s,Sa,t,je(t)),ge(H2,s)}}function $2(t,s,a){t==="focusin"?(hg(),_a=s,Sa=a,_a.attachEvent("onpropertychange",pg)):t==="focusout"&&hg()}function Y2(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ru(Sa)}function X2(t,s){if(t==="click")return ru(s)}function G2(t,s){if(t==="input"||t==="change")return ru(s)}function K2(t,s){return t===s&&(t!==0||1/t===1/s)||t!==t&&s!==s}var Ar=typeof Object.is=="function"?Object.is:K2;function ba(t,s){if(Ar(t,s))return!0;if(typeof t!="object"||t===null||typeof s!="object"||s===null)return!1;var a=Object.keys(t),f=Object.keys(s);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var h=a[f];if(!d.call(s,h)||!Ar(t[h],s[h]))return!1}return!0}function mg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gg(t,s){var a=mg(t);t=0;for(var f;a;){if(a.nodeType===3){if(f=t+a.textContent.length,t<=s&&f>=s)return{node:a,offset:s-t};t=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=mg(a)}}function yg(t,s){return t&&s?t===s?!0:t&&t.nodeType===3?!1:s&&s.nodeType===3?yg(t,s.parentNode):"contains"in t?t.contains(s):t.compareDocumentPosition?!!(t.compareDocumentPosition(s)&16):!1:!1}function vg(){for(var t=window,s=Ae();s instanceof t.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)t=s.contentWindow;else break;s=Ae(t.document)}return s}function Af(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s&&(s==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||s==="textarea"||t.contentEditable==="true")}function q2(t){var s=vg(),a=t.focusedElem,f=t.selectionRange;if(s!==a&&a&&a.ownerDocument&&yg(a.ownerDocument.documentElement,a)){if(f!==null&&Af(a)){if(s=f.start,t=f.end,t===void 0&&(t=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(t,a.value.length);else if(t=(s=a.ownerDocument||document)&&s.defaultView||window,t.getSelection){t=t.getSelection();var h=a.textContent.length,g=Math.min(f.start,h);f=f.end===void 0?g:Math.min(f.end,h),!t.extend&&g>f&&(h=f,f=g,g=h),h=gg(a,g);var _=gg(a,f);h&&_&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==_.node||t.focusOffset!==_.offset)&&(s=s.createRange(),s.setStart(h.node,h.offset),t.removeAllRanges(),g>f?(t.addRange(s),t.extend(_.node,_.offset)):(s.setEnd(_.node,_.offset),t.addRange(s)))}}for(s=[],t=a;t=t.parentNode;)t.nodeType===1&&s.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)t=s[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Q2=c&&"documentMode"in document&&11>=document.documentMode,co=null,Df=null,ka=null,Of=!1;function xg(t,s,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Of||co==null||co!==Ae(f)||(f=co,"selectionStart"in f&&Af(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),ka&&ba(ka,f)||(ka=f,f=au(Df,"onSelect"),0<f.length&&(s=new Cf("onSelect","select",null,s,a),t.push({event:s,listeners:f}),s.target=co)))}function iu(t,s){var a={};return a[t.toLowerCase()]=s.toLowerCase(),a["Webkit"+t]="webkit"+s,a["Moz"+t]="moz"+s,a}var fo={animationend:iu("Animation","AnimationEnd"),animationiteration:iu("Animation","AnimationIteration"),animationstart:iu("Animation","AnimationStart"),transitionend:iu("Transition","TransitionEnd")},zf={},wg={};c&&(wg=document.createElement("div").style,"AnimationEvent"in window||(delete fo.animationend.animation,delete fo.animationiteration.animation,delete fo.animationstart.animation),"TransitionEvent"in window||delete fo.transitionend.transition);function su(t){if(zf[t])return zf[t];if(!fo[t])return t;var s=fo[t],a;for(a in s)if(s.hasOwnProperty(a)&&a in wg)return zf[t]=s[a];return t}var _g=su("animationend"),Sg=su("animationiteration"),bg=su("animationstart"),kg=su("transitionend"),Eg=new Map,Tg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ii(t,s){Eg.set(t,s),l(s,[t])}for(var If=0;If<Tg.length;If++){var Vf=Tg[If],J2=Vf.toLowerCase(),Z2=Vf[0].toUpperCase()+Vf.slice(1);Ii(J2,"on"+Z2)}Ii(_g,"onAnimationEnd"),Ii(Sg,"onAnimationIteration"),Ii(bg,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(kg,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ea="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ea));function Cg(t,s,a){var f=t.type||"unknown-event";t.currentTarget=a,Qe(f,s,void 0,t),t.currentTarget=null}function Pg(t,s){s=(s&4)!==0;for(var a=0;a<t.length;a++){var f=t[a],h=f.event;f=f.listeners;e:{var g=void 0;if(s)for(var _=f.length-1;0<=_;_--){var E=f[_],F=E.instance,B=E.currentTarget;if(E=E.listener,F!==g&&h.isPropagationStopped())break e;Cg(h,E,B),g=F}else for(_=0;_<f.length;_++){if(E=f[_],F=E.instance,B=E.currentTarget,E=E.listener,F!==g&&h.isPropagationStopped())break e;Cg(h,E,B),g=F}}}if(Fe)throw t=nt,Fe=!1,nt=null,t}function rt(t,s){var a=s[Gf];a===void 0&&(a=s[Gf]=new Set);var f=t+"__bubble";a.has(f)||(jg(s,t,2,!1),a.add(f))}function Bf(t,s,a){var f=0;s&&(f|=4),jg(a,t,f,s)}var ou="_reactListening"+Math.random().toString(36).slice(2);function Ta(t){if(!t[ou]){t[ou]=!0,i.forEach(function(a){a!=="selectionchange"&&(eS.has(a)||Bf(a,!1,t),Bf(a,!0,t))});var s=t.nodeType===9?t:t.ownerDocument;s===null||s[ou]||(s[ou]=!0,Bf("selectionchange",!1,s))}}function jg(t,s,a,f){switch(Jm(s)){case 1:var h=p2;break;case 4:h=m2;break;default:h=kf}a=h.bind(null,s,a,t),h=void 0,!ee||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(h=!0),f?h!==void 0?t.addEventListener(s,a,{capture:!0,passive:h}):t.addEventListener(s,a,!0):h!==void 0?t.addEventListener(s,a,{passive:h}):t.addEventListener(s,a,!1)}function Wf(t,s,a,f,h){var g=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var _=f.tag;if(_===3||_===4){var E=f.stateNode.containerInfo;if(E===h||E.nodeType===8&&E.parentNode===h)break;if(_===4)for(_=f.return;_!==null;){var F=_.tag;if((F===3||F===4)&&(F=_.stateNode.containerInfo,F===h||F.nodeType===8&&F.parentNode===h))return;_=_.return}for(;E!==null;){if(_=Ss(E),_===null)return;if(F=_.tag,F===5||F===6){f=g=_;continue e}E=E.parentNode}}f=f.return}ge(function(){var B=g,K=je(a),q=[];e:{var X=Eg.get(t);if(X!==void 0){var re=Cf,ae=t;switch(t){case"keypress":if(eu(a)===0)break e;case"keydown":case"keyup":re=N2;break;case"focusin":ae="focus",re=Nf;break;case"focusout":ae="blur",re=Nf;break;case"beforeblur":case"afterblur":re=Nf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":re=tg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":re=v2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":re=M2;break;case _g:case Sg:case bg:re=_2;break;case kg:re=A2;break;case"scroll":re=g2;break;case"wheel":re=O2;break;case"copy":case"cut":case"paste":re=b2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":re=rg}var ue=(s&4)!==0,St=!ue&&t==="scroll",D=ue?X!==null?X+"Capture":null:X;ue=[];for(var M=B,V;M!==null;){V=M;var J=V.stateNode;if(V.tag===5&&J!==null&&(V=J,D!==null&&(J=ze(M,D),J!=null&&ue.push(Ca(M,J,V)))),St)break;M=M.return}0<ue.length&&(X=new re(X,ae,null,a,K),q.push({event:X,listeners:ue}))}}if((s&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",re=t==="mouseout"||t==="pointerout",X&&a!==Lr&&(ae=a.relatedTarget||a.fromElement)&&(Ss(ae)||ae[pi]))break e;if((re||X)&&(X=K.window===K?K:(X=K.ownerDocument)?X.defaultView||X.parentWindow:window,re?(ae=a.relatedTarget||a.toElement,re=B,ae=ae?Ss(ae):null,ae!==null&&(St=Ie(ae),ae!==St||ae.tag!==5&&ae.tag!==6)&&(ae=null)):(re=null,ae=B),re!==ae)){if(ue=tg,J="onMouseLeave",D="onMouseEnter",M="mouse",(t==="pointerout"||t==="pointerover")&&(ue=rg,J="onPointerLeave",D="onPointerEnter",M="pointer"),St=re==null?X:mo(re),V=ae==null?X:mo(ae),X=new ue(J,M+"leave",re,a,K),X.target=St,X.relatedTarget=V,J=null,Ss(K)===B&&(ue=new ue(D,M+"enter",ae,a,K),ue.target=V,ue.relatedTarget=St,J=ue),St=J,re&&ae)t:{for(ue=re,D=ae,M=0,V=ue;V;V=ho(V))M++;for(V=0,J=D;J;J=ho(J))V++;for(;0<M-V;)ue=ho(ue),M--;for(;0<V-M;)D=ho(D),V--;for(;M--;){if(ue===D||D!==null&&ue===D.alternate)break t;ue=ho(ue),D=ho(D)}ue=null}else ue=null;re!==null&&Ng(q,X,re,ue,!1),ae!==null&&St!==null&&Ng(q,St,ae,ue,!0)}}e:{if(X=B?mo(B):window,re=X.nodeName&&X.nodeName.toLowerCase(),re==="select"||re==="input"&&X.type==="file")var de=U2;else if(ug(X))if(fg)de=G2;else{de=Y2;var ye=$2}else(re=X.nodeName)&&re.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(de=X2);if(de&&(de=de(t,B))){cg(q,de,a,K);break e}ye&&ye(t,X,B),t==="focusout"&&(ye=X._wrapperState)&&ye.controlled&&X.type==="number"&&Xn(X,"number",X.value)}switch(ye=B?mo(B):window,t){case"focusin":(ug(ye)||ye.contentEditable==="true")&&(co=ye,Df=B,ka=null);break;case"focusout":ka=Df=co=null;break;case"mousedown":Of=!0;break;case"contextmenu":case"mouseup":case"dragend":Of=!1,xg(q,a,K);break;case"selectionchange":if(Q2)break;case"keydown":case"keyup":xg(q,a,K)}var ve;if(Lf)e:{switch(t){case"compositionstart":var Ee="onCompositionStart";break e;case"compositionend":Ee="onCompositionEnd";break e;case"compositionupdate":Ee="onCompositionUpdate";break e}Ee=void 0}else uo?ag(t,a)&&(Ee="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Ee="onCompositionStart");Ee&&(ig&&a.locale!=="ko"&&(uo||Ee!=="onCompositionStart"?Ee==="onCompositionEnd"&&uo&&(ve=Zm()):(zi=K,Tf="value"in zi?zi.value:zi.textContent,uo=!0)),ye=au(B,Ee),0<ye.length&&(Ee=new ng(Ee,t,null,a,K),q.push({event:Ee,listeners:ye}),ve?Ee.data=ve:(ve=lg(a),ve!==null&&(Ee.data=ve)))),(ve=I2?V2(t,a):B2(t,a))&&(B=au(B,"onBeforeInput"),0<B.length&&(K=new ng("onBeforeInput","beforeinput",null,a,K),q.push({event:K,listeners:B}),K.data=ve))}Pg(q,s)})}function Ca(t,s,a){return{instance:t,listener:s,currentTarget:a}}function au(t,s){for(var a=s+"Capture",f=[];t!==null;){var h=t,g=h.stateNode;h.tag===5&&g!==null&&(h=g,g=ze(t,a),g!=null&&f.unshift(Ca(t,g,h)),g=ze(t,s),g!=null&&f.push(Ca(t,g,h))),t=t.return}return f}function ho(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ng(t,s,a,f,h){for(var g=s._reactName,_=[];a!==null&&a!==f;){var E=a,F=E.alternate,B=E.stateNode;if(F!==null&&F===f)break;E.tag===5&&B!==null&&(E=B,h?(F=ze(a,g),F!=null&&_.unshift(Ca(a,F,E))):h||(F=ze(a,g),F!=null&&_.push(Ca(a,F,E)))),a=a.return}_.length!==0&&t.push({event:s,listeners:_})}var tS=/\r\n?/g,nS=/\u0000|\uFFFD/g;function Fg(t){return(typeof t=="string"?t:""+t).replace(tS,`
`).replace(nS,"")}function lu(t,s,a){if(s=Fg(s),Fg(t)!==s&&a)throw Error(n(425))}function uu(){}var Hf=null,Uf=null;function $f(t,s){return t==="textarea"||t==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Yf=typeof setTimeout=="function"?setTimeout:void 0,rS=typeof clearTimeout=="function"?clearTimeout:void 0,Lg=typeof Promise=="function"?Promise:void 0,iS=typeof queueMicrotask=="function"?queueMicrotask:typeof Lg<"u"?function(t){return Lg.resolve(null).then(t).catch(sS)}:Yf;function sS(t){setTimeout(function(){throw t})}function Xf(t,s){var a=s,f=0;do{var h=a.nextSibling;if(t.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(f===0){t.removeChild(h),ya(s);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=h}while(a);ya(s)}function Vi(t){for(;t!=null;t=t.nextSibling){var s=t.nodeType;if(s===1||s===3)break;if(s===8){if(s=t.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return t}function Mg(t){t=t.previousSibling;for(var s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return t;s--}else a==="/$"&&s++}t=t.previousSibling}return null}var po=Math.random().toString(36).slice(2),Jr="__reactFiber$"+po,Pa="__reactProps$"+po,pi="__reactContainer$"+po,Gf="__reactEvents$"+po,oS="__reactListeners$"+po,aS="__reactHandles$"+po;function Ss(t){var s=t[Jr];if(s)return s;for(var a=t.parentNode;a;){if(s=a[pi]||a[Jr]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(t=Mg(t);t!==null;){if(a=t[Jr])return a;t=Mg(t)}return s}t=a,a=t.parentNode}return null}function ja(t){return t=t[Jr]||t[pi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function mo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function cu(t){return t[Pa]||null}var Kf=[],go=-1;function Bi(t){return{current:t}}function it(t){0>go||(t.current=Kf[go],Kf[go]=null,go--)}function Ze(t,s){go++,Kf[go]=t.current,t.current=s}var Wi={},sn=Bi(Wi),Ln=Bi(!1),bs=Wi;function yo(t,s){var a=t.type.contextTypes;if(!a)return Wi;var f=t.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var h={},g;for(g in a)h[g]=s[g];return f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=h),h}function Mn(t){return t=t.childContextTypes,t!=null}function fu(){it(Ln),it(sn)}function Rg(t,s,a){if(sn.current!==Wi)throw Error(n(168));Ze(sn,s),Ze(Ln,a)}function Ag(t,s,a){var f=t.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var h in f)if(!(h in s))throw Error(n(108,Se(t)||"Unknown",h));return T({},a,f)}function du(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wi,bs=sn.current,Ze(sn,t),Ze(Ln,Ln.current),!0}function Dg(t,s,a){var f=t.stateNode;if(!f)throw Error(n(169));a?(t=Ag(t,s,bs),f.__reactInternalMemoizedMergedChildContext=t,it(Ln),it(sn),Ze(sn,t)):it(Ln),Ze(Ln,a)}var mi=null,hu=!1,qf=!1;function Og(t){mi===null?mi=[t]:mi.push(t)}function lS(t){hu=!0,Og(t)}function Hi(){if(!qf&&mi!==null){qf=!0;var t=0,s=Ye;try{var a=mi;for(Ye=1;t<a.length;t++){var f=a[t];do f=f(!0);while(f!==null)}mi=null,hu=!1}catch(h){throw mi!==null&&(mi=mi.slice(t+1)),Ct(Fn,Hi),h}finally{Ye=s,qf=!1}}return null}var vo=[],xo=0,pu=null,mu=0,mr=[],gr=0,ks=null,gi=1,yi="";function Es(t,s){vo[xo++]=mu,vo[xo++]=pu,pu=t,mu=s}function zg(t,s,a){mr[gr++]=gi,mr[gr++]=yi,mr[gr++]=ks,ks=t;var f=gi;t=yi;var h=32-Rr(f)-1;f&=~(1<<h),a+=1;var g=32-Rr(s)+h;if(30<g){var _=h-h%5;g=(f&(1<<_)-1).toString(32),f>>=_,h-=_,gi=1<<32-Rr(s)+h|a<<h|f,yi=g+t}else gi=1<<g|a<<h|f,yi=t}function Qf(t){t.return!==null&&(Es(t,1),zg(t,1,0))}function Jf(t){for(;t===pu;)pu=vo[--xo],vo[xo]=null,mu=vo[--xo],vo[xo]=null;for(;t===ks;)ks=mr[--gr],mr[gr]=null,yi=mr[--gr],mr[gr]=null,gi=mr[--gr],mr[gr]=null}var Jn=null,Zn=null,ot=!1,Dr=null;function Ig(t,s){var a=wr(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=t,s=t.deletions,s===null?(t.deletions=[a],t.flags|=16):s.push(a)}function Vg(t,s){switch(t.tag){case 5:var a=t.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(t.stateNode=s,Jn=t,Zn=Vi(s.firstChild),!0):!1;case 6:return s=t.pendingProps===""||s.nodeType!==3?null:s,s!==null?(t.stateNode=s,Jn=t,Zn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=ks!==null?{id:gi,overflow:yi}:null,t.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=wr(18,null,null,0),a.stateNode=s,a.return=t,t.child=a,Jn=t,Zn=null,!0):!1;default:return!1}}function Zf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ed(t){if(ot){var s=Zn;if(s){var a=s;if(!Vg(t,s)){if(Zf(t))throw Error(n(418));s=Vi(a.nextSibling);var f=Jn;s&&Vg(t,s)?Ig(f,a):(t.flags=t.flags&-4097|2,ot=!1,Jn=t)}}else{if(Zf(t))throw Error(n(418));t.flags=t.flags&-4097|2,ot=!1,Jn=t}}}function Bg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Jn=t}function gu(t){if(t!==Jn)return!1;if(!ot)return Bg(t),ot=!0,!1;var s;if((s=t.tag!==3)&&!(s=t.tag!==5)&&(s=t.type,s=s!=="head"&&s!=="body"&&!$f(t.type,t.memoizedProps)),s&&(s=Zn)){if(Zf(t))throw Wg(),Error(n(418));for(;s;)Ig(t,s),s=Vi(s.nextSibling)}if(Bg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(s===0){Zn=Vi(t.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}t=t.nextSibling}Zn=null}}else Zn=Jn?Vi(t.stateNode.nextSibling):null;return!0}function Wg(){for(var t=Zn;t;)t=Vi(t.nextSibling)}function wo(){Zn=Jn=null,ot=!1}function td(t){Dr===null?Dr=[t]:Dr.push(t)}var uS=P.ReactCurrentBatchConfig;function Na(t,s,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var f=a.stateNode}if(!f)throw Error(n(147,t));var h=f,g=""+t;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===g?s.ref:(s=function(_){var E=h.refs;_===null?delete E[g]:E[g]=_},s._stringRef=g,s)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function yu(t,s){throw t=Object.prototype.toString.call(s),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":t))}function Hg(t){var s=t._init;return s(t._payload)}function Ug(t){function s(D,M){if(t){var V=D.deletions;V===null?(D.deletions=[M],D.flags|=16):V.push(M)}}function a(D,M){if(!t)return null;for(;M!==null;)s(D,M),M=M.sibling;return null}function f(D,M){for(D=new Map;M!==null;)M.key!==null?D.set(M.key,M):D.set(M.index,M),M=M.sibling;return D}function h(D,M){return D=Qi(D,M),D.index=0,D.sibling=null,D}function g(D,M,V){return D.index=V,t?(V=D.alternate,V!==null?(V=V.index,V<M?(D.flags|=2,M):V):(D.flags|=2,M)):(D.flags|=1048576,M)}function _(D){return t&&D.alternate===null&&(D.flags|=2),D}function E(D,M,V,J){return M===null||M.tag!==6?(M=Yd(V,D.mode,J),M.return=D,M):(M=h(M,V),M.return=D,M)}function F(D,M,V,J){var de=V.type;return de===R?K(D,M,V.props.children,J,V.key):M!==null&&(M.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&Hg(de)===M.type)?(J=h(M,V.props),J.ref=Na(D,M,V),J.return=D,J):(J=Bu(V.type,V.key,V.props,null,D.mode,J),J.ref=Na(D,M,V),J.return=D,J)}function B(D,M,V,J){return M===null||M.tag!==4||M.stateNode.containerInfo!==V.containerInfo||M.stateNode.implementation!==V.implementation?(M=Xd(V,D.mode,J),M.return=D,M):(M=h(M,V.children||[]),M.return=D,M)}function K(D,M,V,J,de){return M===null||M.tag!==7?(M=Ms(V,D.mode,J,de),M.return=D,M):(M=h(M,V),M.return=D,M)}function q(D,M,V){if(typeof M=="string"&&M!==""||typeof M=="number")return M=Yd(""+M,D.mode,V),M.return=D,M;if(typeof M=="object"&&M!==null){switch(M.$$typeof){case A:return V=Bu(M.type,M.key,M.props,null,D.mode,V),V.ref=Na(D,null,M),V.return=D,V;case z:return M=Xd(M,D.mode,V),M.return=D,M;case ce:var J=M._init;return q(D,J(M._payload),V)}if(Pn(M)||Q(M))return M=Ms(M,D.mode,V,null),M.return=D,M;yu(D,M)}return null}function X(D,M,V,J){var de=M!==null?M.key:null;if(typeof V=="string"&&V!==""||typeof V=="number")return de!==null?null:E(D,M,""+V,J);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case A:return V.key===de?F(D,M,V,J):null;case z:return V.key===de?B(D,M,V,J):null;case ce:return de=V._init,X(D,M,de(V._payload),J)}if(Pn(V)||Q(V))return de!==null?null:K(D,M,V,J,null);yu(D,V)}return null}function re(D,M,V,J,de){if(typeof J=="string"&&J!==""||typeof J=="number")return D=D.get(V)||null,E(M,D,""+J,de);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case A:return D=D.get(J.key===null?V:J.key)||null,F(M,D,J,de);case z:return D=D.get(J.key===null?V:J.key)||null,B(M,D,J,de);case ce:var ye=J._init;return re(D,M,V,ye(J._payload),de)}if(Pn(J)||Q(J))return D=D.get(V)||null,K(M,D,J,de,null);yu(M,J)}return null}function ae(D,M,V,J){for(var de=null,ye=null,ve=M,Ee=M=0,Ut=null;ve!==null&&Ee<V.length;Ee++){ve.index>Ee?(Ut=ve,ve=null):Ut=ve.sibling;var He=X(D,ve,V[Ee],J);if(He===null){ve===null&&(ve=Ut);break}t&&ve&&He.alternate===null&&s(D,ve),M=g(He,M,Ee),ye===null?de=He:ye.sibling=He,ye=He,ve=Ut}if(Ee===V.length)return a(D,ve),ot&&Es(D,Ee),de;if(ve===null){for(;Ee<V.length;Ee++)ve=q(D,V[Ee],J),ve!==null&&(M=g(ve,M,Ee),ye===null?de=ve:ye.sibling=ve,ye=ve);return ot&&Es(D,Ee),de}for(ve=f(D,ve);Ee<V.length;Ee++)Ut=re(ve,D,Ee,V[Ee],J),Ut!==null&&(t&&Ut.alternate!==null&&ve.delete(Ut.key===null?Ee:Ut.key),M=g(Ut,M,Ee),ye===null?de=Ut:ye.sibling=Ut,ye=Ut);return t&&ve.forEach(function(Ji){return s(D,Ji)}),ot&&Es(D,Ee),de}function ue(D,M,V,J){var de=Q(V);if(typeof de!="function")throw Error(n(150));if(V=de.call(V),V==null)throw Error(n(151));for(var ye=de=null,ve=M,Ee=M=0,Ut=null,He=V.next();ve!==null&&!He.done;Ee++,He=V.next()){ve.index>Ee?(Ut=ve,ve=null):Ut=ve.sibling;var Ji=X(D,ve,He.value,J);if(Ji===null){ve===null&&(ve=Ut);break}t&&ve&&Ji.alternate===null&&s(D,ve),M=g(Ji,M,Ee),ye===null?de=Ji:ye.sibling=Ji,ye=Ji,ve=Ut}if(He.done)return a(D,ve),ot&&Es(D,Ee),de;if(ve===null){for(;!He.done;Ee++,He=V.next())He=q(D,He.value,J),He!==null&&(M=g(He,M,Ee),ye===null?de=He:ye.sibling=He,ye=He);return ot&&Es(D,Ee),de}for(ve=f(D,ve);!He.done;Ee++,He=V.next())He=re(ve,D,Ee,He.value,J),He!==null&&(t&&He.alternate!==null&&ve.delete(He.key===null?Ee:He.key),M=g(He,M,Ee),ye===null?de=He:ye.sibling=He,ye=He);return t&&ve.forEach(function(WS){return s(D,WS)}),ot&&Es(D,Ee),de}function St(D,M,V,J){if(typeof V=="object"&&V!==null&&V.type===R&&V.key===null&&(V=V.props.children),typeof V=="object"&&V!==null){switch(V.$$typeof){case A:e:{for(var de=V.key,ye=M;ye!==null;){if(ye.key===de){if(de=V.type,de===R){if(ye.tag===7){a(D,ye.sibling),M=h(ye,V.props.children),M.return=D,D=M;break e}}else if(ye.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&Hg(de)===ye.type){a(D,ye.sibling),M=h(ye,V.props),M.ref=Na(D,ye,V),M.return=D,D=M;break e}a(D,ye);break}else s(D,ye);ye=ye.sibling}V.type===R?(M=Ms(V.props.children,D.mode,J,V.key),M.return=D,D=M):(J=Bu(V.type,V.key,V.props,null,D.mode,J),J.ref=Na(D,M,V),J.return=D,D=J)}return _(D);case z:e:{for(ye=V.key;M!==null;){if(M.key===ye)if(M.tag===4&&M.stateNode.containerInfo===V.containerInfo&&M.stateNode.implementation===V.implementation){a(D,M.sibling),M=h(M,V.children||[]),M.return=D,D=M;break e}else{a(D,M);break}else s(D,M);M=M.sibling}M=Xd(V,D.mode,J),M.return=D,D=M}return _(D);case ce:return ye=V._init,St(D,M,ye(V._payload),J)}if(Pn(V))return ae(D,M,V,J);if(Q(V))return ue(D,M,V,J);yu(D,V)}return typeof V=="string"&&V!==""||typeof V=="number"?(V=""+V,M!==null&&M.tag===6?(a(D,M.sibling),M=h(M,V),M.return=D,D=M):(a(D,M),M=Yd(V,D.mode,J),M.return=D,D=M),_(D)):a(D,M)}return St}var _o=Ug(!0),$g=Ug(!1),vu=Bi(null),xu=null,So=null,nd=null;function rd(){nd=So=xu=null}function id(t){var s=vu.current;it(vu),t._currentValue=s}function sd(t,s,a){for(;t!==null;){var f=t.alternate;if((t.childLanes&s)!==s?(t.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),t===a)break;t=t.return}}function bo(t,s){xu=t,nd=So=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&s)!==0&&(Rn=!0),t.firstContext=null)}function yr(t){var s=t._currentValue;if(nd!==t)if(t={context:t,memoizedValue:s,next:null},So===null){if(xu===null)throw Error(n(308));So=t,xu.dependencies={lanes:0,firstContext:t}}else So=So.next=t;return s}var Ts=null;function od(t){Ts===null?Ts=[t]:Ts.push(t)}function Yg(t,s,a,f){var h=s.interleaved;return h===null?(a.next=a,od(s)):(a.next=h.next,h.next=a),s.interleaved=a,vi(t,f)}function vi(t,s){t.lanes|=s;var a=t.alternate;for(a!==null&&(a.lanes|=s),a=t,t=t.return;t!==null;)t.childLanes|=s,a=t.alternate,a!==null&&(a.childLanes|=s),a=t,t=t.return;return a.tag===3?a.stateNode:null}var Ui=!1;function ad(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Xg(t,s){t=t.updateQueue,s.updateQueue===t&&(s.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function xi(t,s){return{eventTime:t,lane:s,tag:0,payload:null,callback:null,next:null}}function $i(t,s,a){var f=t.updateQueue;if(f===null)return null;if(f=f.shared,(Be&2)!==0){var h=f.pending;return h===null?s.next=s:(s.next=h.next,h.next=s),f.pending=s,vi(t,a)}return h=f.interleaved,h===null?(s.next=s,od(f)):(s.next=h.next,h.next=s),f.interleaved=s,vi(t,a)}function wu(t,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,_f(t,a)}}function Gg(t,s){var a=t.updateQueue,f=t.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var h=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var _={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?h=g=_:g=g.next=_,a=a.next}while(a!==null);g===null?h=g=s:g=g.next=s}else h=g=s;a={baseState:f.baseState,firstBaseUpdate:h,lastBaseUpdate:g,shared:f.shared,effects:f.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=s:t.next=s,a.lastBaseUpdate=s}function _u(t,s,a,f){var h=t.updateQueue;Ui=!1;var g=h.firstBaseUpdate,_=h.lastBaseUpdate,E=h.shared.pending;if(E!==null){h.shared.pending=null;var F=E,B=F.next;F.next=null,_===null?g=B:_.next=B,_=F;var K=t.alternate;K!==null&&(K=K.updateQueue,E=K.lastBaseUpdate,E!==_&&(E===null?K.firstBaseUpdate=B:E.next=B,K.lastBaseUpdate=F))}if(g!==null){var q=h.baseState;_=0,K=B=F=null,E=g;do{var X=E.lane,re=E.eventTime;if((f&X)===X){K!==null&&(K=K.next={eventTime:re,lane:0,tag:E.tag,payload:E.payload,callback:E.callback,next:null});e:{var ae=t,ue=E;switch(X=s,re=a,ue.tag){case 1:if(ae=ue.payload,typeof ae=="function"){q=ae.call(re,q,X);break e}q=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=ue.payload,X=typeof ae=="function"?ae.call(re,q,X):ae,X==null)break e;q=T({},q,X);break e;case 2:Ui=!0}}E.callback!==null&&E.lane!==0&&(t.flags|=64,X=h.effects,X===null?h.effects=[E]:X.push(E))}else re={eventTime:re,lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},K===null?(B=K=re,F=q):K=K.next=re,_|=X;if(E=E.next,E===null){if(E=h.shared.pending,E===null)break;X=E,E=X.next,X.next=null,h.lastBaseUpdate=X,h.shared.pending=null}}while(!0);if(K===null&&(F=q),h.baseState=F,h.firstBaseUpdate=B,h.lastBaseUpdate=K,s=h.shared.interleaved,s!==null){h=s;do _|=h.lane,h=h.next;while(h!==s)}else g===null&&(h.shared.lanes=0);js|=_,t.lanes=_,t.memoizedState=q}}function Kg(t,s,a){if(t=s.effects,s.effects=null,t!==null)for(s=0;s<t.length;s++){var f=t[s],h=f.callback;if(h!==null){if(f.callback=null,f=a,typeof h!="function")throw Error(n(191,h));h.call(f)}}}var Fa={},Zr=Bi(Fa),La=Bi(Fa),Ma=Bi(Fa);function Cs(t){if(t===Fa)throw Error(n(174));return t}function ld(t,s){switch(Ze(Ma,s),Ze(La,t),Ze(Zr,Fa),t=s.nodeType,t){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:tt(null,"");break;default:t=t===8?s.parentNode:s,s=t.namespaceURI||null,t=t.tagName,s=tt(s,t)}it(Zr),Ze(Zr,s)}function ko(){it(Zr),it(La),it(Ma)}function qg(t){Cs(Ma.current);var s=Cs(Zr.current),a=tt(s,t.type);s!==a&&(Ze(La,t),Ze(Zr,a))}function ud(t){La.current===t&&(it(Zr),it(La))}var ut=Bi(0);function Su(t){for(var s=t;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var cd=[];function fd(){for(var t=0;t<cd.length;t++)cd[t]._workInProgressVersionPrimary=null;cd.length=0}var bu=P.ReactCurrentDispatcher,dd=P.ReactCurrentBatchConfig,Ps=0,ct=null,Mt=null,Wt=null,ku=!1,Ra=!1,Aa=0,cS=0;function on(){throw Error(n(321))}function hd(t,s){if(s===null)return!1;for(var a=0;a<s.length&&a<t.length;a++)if(!Ar(t[a],s[a]))return!1;return!0}function pd(t,s,a,f,h,g){if(Ps=g,ct=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,bu.current=t===null||t.memoizedState===null?pS:mS,t=a(f,h),Ra){g=0;do{if(Ra=!1,Aa=0,25<=g)throw Error(n(301));g+=1,Wt=Mt=null,s.updateQueue=null,bu.current=gS,t=a(f,h)}while(Ra)}if(bu.current=Cu,s=Mt!==null&&Mt.next!==null,Ps=0,Wt=Mt=ct=null,ku=!1,s)throw Error(n(300));return t}function md(){var t=Aa!==0;return Aa=0,t}function ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wt===null?ct.memoizedState=Wt=t:Wt=Wt.next=t,Wt}function vr(){if(Mt===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=Mt.next;var s=Wt===null?ct.memoizedState:Wt.next;if(s!==null)Wt=s,Mt=t;else{if(t===null)throw Error(n(310));Mt=t,t={memoizedState:Mt.memoizedState,baseState:Mt.baseState,baseQueue:Mt.baseQueue,queue:Mt.queue,next:null},Wt===null?ct.memoizedState=Wt=t:Wt=Wt.next=t}return Wt}function Da(t,s){return typeof s=="function"?s(t):s}function gd(t){var s=vr(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=Mt,h=f.baseQueue,g=a.pending;if(g!==null){if(h!==null){var _=h.next;h.next=g.next,g.next=_}f.baseQueue=h=g,a.pending=null}if(h!==null){g=h.next,f=f.baseState;var E=_=null,F=null,B=g;do{var K=B.lane;if((Ps&K)===K)F!==null&&(F=F.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),f=B.hasEagerState?B.eagerState:t(f,B.action);else{var q={lane:K,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};F===null?(E=F=q,_=f):F=F.next=q,ct.lanes|=K,js|=K}B=B.next}while(B!==null&&B!==g);F===null?_=f:F.next=E,Ar(f,s.memoizedState)||(Rn=!0),s.memoizedState=f,s.baseState=_,s.baseQueue=F,a.lastRenderedState=f}if(t=a.interleaved,t!==null){h=t;do g=h.lane,ct.lanes|=g,js|=g,h=h.next;while(h!==t)}else h===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function yd(t){var s=vr(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=a.dispatch,h=a.pending,g=s.memoizedState;if(h!==null){a.pending=null;var _=h=h.next;do g=t(g,_.action),_=_.next;while(_!==h);Ar(g,s.memoizedState)||(Rn=!0),s.memoizedState=g,s.baseQueue===null&&(s.baseState=g),a.lastRenderedState=g}return[g,f]}function Qg(){}function Jg(t,s){var a=ct,f=vr(),h=s(),g=!Ar(f.memoizedState,h);if(g&&(f.memoizedState=h,Rn=!0),f=f.queue,vd(t0.bind(null,a,f,t),[t]),f.getSnapshot!==s||g||Wt!==null&&Wt.memoizedState.tag&1){if(a.flags|=2048,Oa(9,e0.bind(null,a,f,h,s),void 0,null),Ht===null)throw Error(n(349));(Ps&30)!==0||Zg(a,s,h)}return h}function Zg(t,s,a){t.flags|=16384,t={getSnapshot:s,value:a},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.stores=[t]):(a=s.stores,a===null?s.stores=[t]:a.push(t))}function e0(t,s,a,f){s.value=a,s.getSnapshot=f,n0(s)&&r0(t)}function t0(t,s,a){return a(function(){n0(s)&&r0(t)})}function n0(t){var s=t.getSnapshot;t=t.value;try{var a=s();return!Ar(t,a)}catch{return!0}}function r0(t){var s=vi(t,1);s!==null&&Vr(s,t,1,-1)}function i0(t){var s=ei();return typeof t=="function"&&(t=t()),s.memoizedState=s.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Da,lastRenderedState:t},s.queue=t,t=t.dispatch=hS.bind(null,ct,t),[s.memoizedState,t]}function Oa(t,s,a,f){return t={tag:t,create:s,destroy:a,deps:f,next:null},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.lastEffect=t.next=t):(a=s.lastEffect,a===null?s.lastEffect=t.next=t:(f=a.next,a.next=t,t.next=f,s.lastEffect=t)),t}function s0(){return vr().memoizedState}function Eu(t,s,a,f){var h=ei();ct.flags|=t,h.memoizedState=Oa(1|s,a,void 0,f===void 0?null:f)}function Tu(t,s,a,f){var h=vr();f=f===void 0?null:f;var g=void 0;if(Mt!==null){var _=Mt.memoizedState;if(g=_.destroy,f!==null&&hd(f,_.deps)){h.memoizedState=Oa(s,a,g,f);return}}ct.flags|=t,h.memoizedState=Oa(1|s,a,g,f)}function o0(t,s){return Eu(8390656,8,t,s)}function vd(t,s){return Tu(2048,8,t,s)}function a0(t,s){return Tu(4,2,t,s)}function l0(t,s){return Tu(4,4,t,s)}function u0(t,s){if(typeof s=="function")return t=t(),s(t),function(){s(null)};if(s!=null)return t=t(),s.current=t,function(){s.current=null}}function c0(t,s,a){return a=a!=null?a.concat([t]):null,Tu(4,4,u0.bind(null,s,t),a)}function xd(){}function f0(t,s){var a=vr();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&hd(s,f[1])?f[0]:(a.memoizedState=[t,s],t)}function d0(t,s){var a=vr();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&hd(s,f[1])?f[0]:(t=t(),a.memoizedState=[t,s],t)}function h0(t,s,a){return(Ps&21)===0?(t.baseState&&(t.baseState=!1,Rn=!0),t.memoizedState=a):(Ar(a,s)||(a=Hm(),ct.lanes|=a,js|=a,t.baseState=!0),s)}function fS(t,s){var a=Ye;Ye=a!==0&&4>a?a:4,t(!0);var f=dd.transition;dd.transition={};try{t(!1),s()}finally{Ye=a,dd.transition=f}}function p0(){return vr().memoizedState}function dS(t,s,a){var f=Ki(t);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},m0(t))g0(s,a);else if(a=Yg(t,s,a,f),a!==null){var h=xn();Vr(a,t,f,h),y0(a,s,f)}}function hS(t,s,a){var f=Ki(t),h={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if(m0(t))g0(s,h);else{var g=t.alternate;if(t.lanes===0&&(g===null||g.lanes===0)&&(g=s.lastRenderedReducer,g!==null))try{var _=s.lastRenderedState,E=g(_,a);if(h.hasEagerState=!0,h.eagerState=E,Ar(E,_)){var F=s.interleaved;F===null?(h.next=h,od(s)):(h.next=F.next,F.next=h),s.interleaved=h;return}}catch{}finally{}a=Yg(t,s,h,f),a!==null&&(h=xn(),Vr(a,t,f,h),y0(a,s,f))}}function m0(t){var s=t.alternate;return t===ct||s!==null&&s===ct}function g0(t,s){Ra=ku=!0;var a=t.pending;a===null?s.next=s:(s.next=a.next,a.next=s),t.pending=s}function y0(t,s,a){if((a&4194240)!==0){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,_f(t,a)}}var Cu={readContext:yr,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},pS={readContext:yr,useCallback:function(t,s){return ei().memoizedState=[t,s===void 0?null:s],t},useContext:yr,useEffect:o0,useImperativeHandle:function(t,s,a){return a=a!=null?a.concat([t]):null,Eu(4194308,4,u0.bind(null,s,t),a)},useLayoutEffect:function(t,s){return Eu(4194308,4,t,s)},useInsertionEffect:function(t,s){return Eu(4,2,t,s)},useMemo:function(t,s){var a=ei();return s=s===void 0?null:s,t=t(),a.memoizedState=[t,s],t},useReducer:function(t,s,a){var f=ei();return s=a!==void 0?a(s):s,f.memoizedState=f.baseState=s,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},f.queue=t,t=t.dispatch=dS.bind(null,ct,t),[f.memoizedState,t]},useRef:function(t){var s=ei();return t={current:t},s.memoizedState=t},useState:i0,useDebugValue:xd,useDeferredValue:function(t){return ei().memoizedState=t},useTransition:function(){var t=i0(!1),s=t[0];return t=fS.bind(null,t[1]),ei().memoizedState=t,[s,t]},useMutableSource:function(){},useSyncExternalStore:function(t,s,a){var f=ct,h=ei();if(ot){if(a===void 0)throw Error(n(407));a=a()}else{if(a=s(),Ht===null)throw Error(n(349));(Ps&30)!==0||Zg(f,s,a)}h.memoizedState=a;var g={value:a,getSnapshot:s};return h.queue=g,o0(t0.bind(null,f,g,t),[t]),f.flags|=2048,Oa(9,e0.bind(null,f,g,a,s),void 0,null),a},useId:function(){var t=ei(),s=Ht.identifierPrefix;if(ot){var a=yi,f=gi;a=(f&~(1<<32-Rr(f)-1)).toString(32)+a,s=":"+s+"R"+a,a=Aa++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=cS++,s=":"+s+"r"+a.toString(32)+":";return t.memoizedState=s},unstable_isNewReconciler:!1},mS={readContext:yr,useCallback:f0,useContext:yr,useEffect:vd,useImperativeHandle:c0,useInsertionEffect:a0,useLayoutEffect:l0,useMemo:d0,useReducer:gd,useRef:s0,useState:function(){return gd(Da)},useDebugValue:xd,useDeferredValue:function(t){var s=vr();return h0(s,Mt.memoizedState,t)},useTransition:function(){var t=gd(Da)[0],s=vr().memoizedState;return[t,s]},useMutableSource:Qg,useSyncExternalStore:Jg,useId:p0,unstable_isNewReconciler:!1},gS={readContext:yr,useCallback:f0,useContext:yr,useEffect:vd,useImperativeHandle:c0,useInsertionEffect:a0,useLayoutEffect:l0,useMemo:d0,useReducer:yd,useRef:s0,useState:function(){return yd(Da)},useDebugValue:xd,useDeferredValue:function(t){var s=vr();return Mt===null?s.memoizedState=t:h0(s,Mt.memoizedState,t)},useTransition:function(){var t=yd(Da)[0],s=vr().memoizedState;return[t,s]},useMutableSource:Qg,useSyncExternalStore:Jg,useId:p0,unstable_isNewReconciler:!1};function Or(t,s){if(t&&t.defaultProps){s=T({},s),t=t.defaultProps;for(var a in t)s[a]===void 0&&(s[a]=t[a]);return s}return s}function wd(t,s,a,f){s=t.memoizedState,a=a(f,s),a=a==null?s:T({},s,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Pu={isMounted:function(t){return(t=t._reactInternals)?Ie(t)===t:!1},enqueueSetState:function(t,s,a){t=t._reactInternals;var f=xn(),h=Ki(t),g=xi(f,h);g.payload=s,a!=null&&(g.callback=a),s=$i(t,g,h),s!==null&&(Vr(s,t,h,f),wu(s,t,h))},enqueueReplaceState:function(t,s,a){t=t._reactInternals;var f=xn(),h=Ki(t),g=xi(f,h);g.tag=1,g.payload=s,a!=null&&(g.callback=a),s=$i(t,g,h),s!==null&&(Vr(s,t,h,f),wu(s,t,h))},enqueueForceUpdate:function(t,s){t=t._reactInternals;var a=xn(),f=Ki(t),h=xi(a,f);h.tag=2,s!=null&&(h.callback=s),s=$i(t,h,f),s!==null&&(Vr(s,t,f,a),wu(s,t,f))}};function v0(t,s,a,f,h,g,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(f,g,_):s.prototype&&s.prototype.isPureReactComponent?!ba(a,f)||!ba(h,g):!0}function x0(t,s,a){var f=!1,h=Wi,g=s.contextType;return typeof g=="object"&&g!==null?g=yr(g):(h=Mn(s)?bs:sn.current,f=s.contextTypes,g=(f=f!=null)?yo(t,h):Wi),s=new s(a,g),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Pu,t.stateNode=s,s._reactInternals=t,f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=g),s}function w0(t,s,a,f){t=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,f),s.state!==t&&Pu.enqueueReplaceState(s,s.state,null)}function _d(t,s,a,f){var h=t.stateNode;h.props=a,h.state=t.memoizedState,h.refs={},ad(t);var g=s.contextType;typeof g=="object"&&g!==null?h.context=yr(g):(g=Mn(s)?bs:sn.current,h.context=yo(t,g)),h.state=t.memoizedState,g=s.getDerivedStateFromProps,typeof g=="function"&&(wd(t,s,g,a),h.state=t.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(s=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),s!==h.state&&Pu.enqueueReplaceState(h,h.state,null),_u(t,a,h,f),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function Eo(t,s){try{var a="",f=s;do a+=we(f),f=f.return;while(f);var h=a}catch(g){h=`
Error generating stack: `+g.message+`
`+g.stack}return{value:t,source:s,stack:h,digest:null}}function Sd(t,s,a){return{value:t,source:null,stack:a??null,digest:s??null}}function bd(t,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var yS=typeof WeakMap=="function"?WeakMap:Map;function _0(t,s,a){a=xi(-1,a),a.tag=3,a.payload={element:null};var f=s.value;return a.callback=function(){Au||(Au=!0,zd=f),bd(t,s)},a}function S0(t,s,a){a=xi(-1,a),a.tag=3;var f=t.type.getDerivedStateFromError;if(typeof f=="function"){var h=s.value;a.payload=function(){return f(h)},a.callback=function(){bd(t,s)}}var g=t.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){bd(t,s),typeof f!="function"&&(Xi===null?Xi=new Set([this]):Xi.add(this));var _=s.stack;this.componentDidCatch(s.value,{componentStack:_!==null?_:""})}),a}function b0(t,s,a){var f=t.pingCache;if(f===null){f=t.pingCache=new yS;var h=new Set;f.set(s,h)}else h=f.get(s),h===void 0&&(h=new Set,f.set(s,h));h.has(a)||(h.add(a),t=FS.bind(null,t,s,a),s.then(t,t))}function k0(t){do{var s;if((s=t.tag===13)&&(s=t.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return t;t=t.return}while(t!==null);return null}function E0(t,s,a,f,h){return(t.mode&1)===0?(t===s?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=xi(-1,1),s.tag=2,$i(a,s,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var vS=P.ReactCurrentOwner,Rn=!1;function vn(t,s,a,f){s.child=t===null?$g(s,null,a,f):_o(s,t.child,a,f)}function T0(t,s,a,f,h){a=a.render;var g=s.ref;return bo(s,h),f=pd(t,s,a,f,g,h),a=md(),t!==null&&!Rn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,wi(t,s,h)):(ot&&a&&Qf(s),s.flags|=1,vn(t,s,f,h),s.child)}function C0(t,s,a,f,h){if(t===null){var g=a.type;return typeof g=="function"&&!$d(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=g,P0(t,s,g,f,h)):(t=Bu(a.type,null,f,s,s.mode,h),t.ref=s.ref,t.return=s,s.child=t)}if(g=t.child,(t.lanes&h)===0){var _=g.memoizedProps;if(a=a.compare,a=a!==null?a:ba,a(_,f)&&t.ref===s.ref)return wi(t,s,h)}return s.flags|=1,t=Qi(g,f),t.ref=s.ref,t.return=s,s.child=t}function P0(t,s,a,f,h){if(t!==null){var g=t.memoizedProps;if(ba(g,f)&&t.ref===s.ref)if(Rn=!1,s.pendingProps=f=g,(t.lanes&h)!==0)(t.flags&131072)!==0&&(Rn=!0);else return s.lanes=t.lanes,wi(t,s,h)}return kd(t,s,a,f,h)}function j0(t,s,a){var f=s.pendingProps,h=f.children,g=t!==null?t.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ze(Co,er),er|=a;else{if((a&1073741824)===0)return t=g!==null?g.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:t,cachePool:null,transitions:null},s.updateQueue=null,Ze(Co,er),er|=t,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=g!==null?g.baseLanes:a,Ze(Co,er),er|=f}else g!==null?(f=g.baseLanes|a,s.memoizedState=null):f=a,Ze(Co,er),er|=f;return vn(t,s,h,a),s.child}function N0(t,s){var a=s.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function kd(t,s,a,f,h){var g=Mn(a)?bs:sn.current;return g=yo(s,g),bo(s,h),a=pd(t,s,a,f,g,h),f=md(),t!==null&&!Rn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,wi(t,s,h)):(ot&&f&&Qf(s),s.flags|=1,vn(t,s,a,h),s.child)}function F0(t,s,a,f,h){if(Mn(a)){var g=!0;du(s)}else g=!1;if(bo(s,h),s.stateNode===null)Nu(t,s),x0(s,a,f),_d(s,a,f,h),f=!0;else if(t===null){var _=s.stateNode,E=s.memoizedProps;_.props=E;var F=_.context,B=a.contextType;typeof B=="object"&&B!==null?B=yr(B):(B=Mn(a)?bs:sn.current,B=yo(s,B));var K=a.getDerivedStateFromProps,q=typeof K=="function"||typeof _.getSnapshotBeforeUpdate=="function";q||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(E!==f||F!==B)&&w0(s,_,f,B),Ui=!1;var X=s.memoizedState;_.state=X,_u(s,f,_,h),F=s.memoizedState,E!==f||X!==F||Ln.current||Ui?(typeof K=="function"&&(wd(s,a,K,f),F=s.memoizedState),(E=Ui||v0(s,a,E,f,X,F,B))?(q||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount()),typeof _.componentDidMount=="function"&&(s.flags|=4194308)):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=F),_.props=f,_.state=F,_.context=B,f=E):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{_=s.stateNode,Xg(t,s),E=s.memoizedProps,B=s.type===s.elementType?E:Or(s.type,E),_.props=B,q=s.pendingProps,X=_.context,F=a.contextType,typeof F=="object"&&F!==null?F=yr(F):(F=Mn(a)?bs:sn.current,F=yo(s,F));var re=a.getDerivedStateFromProps;(K=typeof re=="function"||typeof _.getSnapshotBeforeUpdate=="function")||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(E!==q||X!==F)&&w0(s,_,f,F),Ui=!1,X=s.memoizedState,_.state=X,_u(s,f,_,h);var ae=s.memoizedState;E!==q||X!==ae||Ln.current||Ui?(typeof re=="function"&&(wd(s,a,re,f),ae=s.memoizedState),(B=Ui||v0(s,a,B,f,X,ae,F)||!1)?(K||typeof _.UNSAFE_componentWillUpdate!="function"&&typeof _.componentWillUpdate!="function"||(typeof _.componentWillUpdate=="function"&&_.componentWillUpdate(f,ae,F),typeof _.UNSAFE_componentWillUpdate=="function"&&_.UNSAFE_componentWillUpdate(f,ae,F)),typeof _.componentDidUpdate=="function"&&(s.flags|=4),typeof _.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof _.componentDidUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=ae),_.props=f,_.state=ae,_.context=F,f=B):(typeof _.componentDidUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),f=!1)}return Ed(t,s,a,f,g,h)}function Ed(t,s,a,f,h,g){N0(t,s);var _=(s.flags&128)!==0;if(!f&&!_)return h&&Dg(s,a,!1),wi(t,s,g);f=s.stateNode,vS.current=s;var E=_&&typeof a.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,t!==null&&_?(s.child=_o(s,t.child,null,g),s.child=_o(s,null,E,g)):vn(t,s,E,g),s.memoizedState=f.state,h&&Dg(s,a,!0),s.child}function L0(t){var s=t.stateNode;s.pendingContext?Rg(t,s.pendingContext,s.pendingContext!==s.context):s.context&&Rg(t,s.context,!1),ld(t,s.containerInfo)}function M0(t,s,a,f,h){return wo(),td(h),s.flags|=256,vn(t,s,a,f),s.child}var Td={dehydrated:null,treeContext:null,retryLane:0};function Cd(t){return{baseLanes:t,cachePool:null,transitions:null}}function R0(t,s,a){var f=s.pendingProps,h=ut.current,g=!1,_=(s.flags&128)!==0,E;if((E=_)||(E=t!==null&&t.memoizedState===null?!1:(h&2)!==0),E?(g=!0,s.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),Ze(ut,h&1),t===null)return ed(s),t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((s.mode&1)===0?s.lanes=1:t.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(_=f.children,t=f.fallback,g?(f=s.mode,g=s.child,_={mode:"hidden",children:_},(f&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=_):g=Wu(_,f,0,null),t=Ms(t,f,a,null),g.return=s,t.return=s,g.sibling=t,s.child=g,s.child.memoizedState=Cd(a),s.memoizedState=Td,t):Pd(s,_));if(h=t.memoizedState,h!==null&&(E=h.dehydrated,E!==null))return xS(t,s,_,f,E,h,a);if(g){g=f.fallback,_=s.mode,h=t.child,E=h.sibling;var F={mode:"hidden",children:f.children};return(_&1)===0&&s.child!==h?(f=s.child,f.childLanes=0,f.pendingProps=F,s.deletions=null):(f=Qi(h,F),f.subtreeFlags=h.subtreeFlags&14680064),E!==null?g=Qi(E,g):(g=Ms(g,_,a,null),g.flags|=2),g.return=s,f.return=s,f.sibling=g,s.child=f,f=g,g=s.child,_=t.child.memoizedState,_=_===null?Cd(a):{baseLanes:_.baseLanes|a,cachePool:null,transitions:_.transitions},g.memoizedState=_,g.childLanes=t.childLanes&~a,s.memoizedState=Td,f}return g=t.child,t=g.sibling,f=Qi(g,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=a),f.return=s,f.sibling=null,t!==null&&(a=s.deletions,a===null?(s.deletions=[t],s.flags|=16):a.push(t)),s.child=f,s.memoizedState=null,f}function Pd(t,s){return s=Wu({mode:"visible",children:s},t.mode,0,null),s.return=t,t.child=s}function ju(t,s,a,f){return f!==null&&td(f),_o(s,t.child,null,a),t=Pd(s,s.pendingProps.children),t.flags|=2,s.memoizedState=null,t}function xS(t,s,a,f,h,g,_){if(a)return s.flags&256?(s.flags&=-257,f=Sd(Error(n(422))),ju(t,s,_,f)):s.memoizedState!==null?(s.child=t.child,s.flags|=128,null):(g=f.fallback,h=s.mode,f=Wu({mode:"visible",children:f.children},h,0,null),g=Ms(g,h,_,null),g.flags|=2,f.return=s,g.return=s,f.sibling=g,s.child=f,(s.mode&1)!==0&&_o(s,t.child,null,_),s.child.memoizedState=Cd(_),s.memoizedState=Td,g);if((s.mode&1)===0)return ju(t,s,_,null);if(h.data==="$!"){if(f=h.nextSibling&&h.nextSibling.dataset,f)var E=f.dgst;return f=E,g=Error(n(419)),f=Sd(g,f,void 0),ju(t,s,_,f)}if(E=(_&t.childLanes)!==0,Rn||E){if(f=Ht,f!==null){switch(_&-_){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(f.suspendedLanes|_))!==0?0:h,h!==0&&h!==g.retryLane&&(g.retryLane=h,vi(t,h),Vr(f,t,h,-1))}return Ud(),f=Sd(Error(n(421))),ju(t,s,_,f)}return h.data==="$?"?(s.flags|=128,s.child=t.child,s=LS.bind(null,t),h._reactRetry=s,null):(t=g.treeContext,Zn=Vi(h.nextSibling),Jn=s,ot=!0,Dr=null,t!==null&&(mr[gr++]=gi,mr[gr++]=yi,mr[gr++]=ks,gi=t.id,yi=t.overflow,ks=s),s=Pd(s,f.children),s.flags|=4096,s)}function A0(t,s,a){t.lanes|=s;var f=t.alternate;f!==null&&(f.lanes|=s),sd(t.return,s,a)}function jd(t,s,a,f,h){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:h}:(g.isBackwards=s,g.rendering=null,g.renderingStartTime=0,g.last=f,g.tail=a,g.tailMode=h)}function D0(t,s,a){var f=s.pendingProps,h=f.revealOrder,g=f.tail;if(vn(t,s,f.children,a),f=ut.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=s.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&A0(t,a,s);else if(t.tag===19)A0(t,a,s);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===s)break e;for(;t.sibling===null;){if(t.return===null||t.return===s)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}f&=1}if(Ze(ut,f),(s.mode&1)===0)s.memoizedState=null;else switch(h){case"forwards":for(a=s.child,h=null;a!==null;)t=a.alternate,t!==null&&Su(t)===null&&(h=a),a=a.sibling;a=h,a===null?(h=s.child,s.child=null):(h=a.sibling,a.sibling=null),jd(s,!1,h,a,g);break;case"backwards":for(a=null,h=s.child,s.child=null;h!==null;){if(t=h.alternate,t!==null&&Su(t)===null){s.child=h;break}t=h.sibling,h.sibling=a,a=h,h=t}jd(s,!0,a,null,g);break;case"together":jd(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Nu(t,s){(s.mode&1)===0&&t!==null&&(t.alternate=null,s.alternate=null,s.flags|=2)}function wi(t,s,a){if(t!==null&&(s.dependencies=t.dependencies),js|=s.lanes,(a&s.childLanes)===0)return null;if(t!==null&&s.child!==t.child)throw Error(n(153));if(s.child!==null){for(t=s.child,a=Qi(t,t.pendingProps),s.child=a,a.return=s;t.sibling!==null;)t=t.sibling,a=a.sibling=Qi(t,t.pendingProps),a.return=s;a.sibling=null}return s.child}function wS(t,s,a){switch(s.tag){case 3:L0(s),wo();break;case 5:qg(s);break;case 1:Mn(s.type)&&du(s);break;case 4:ld(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,h=s.memoizedProps.value;Ze(vu,f._currentValue),f._currentValue=h;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Ze(ut,ut.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?R0(t,s,a):(Ze(ut,ut.current&1),t=wi(t,s,a),t!==null?t.sibling:null);Ze(ut,ut.current&1);break;case 19:if(f=(a&s.childLanes)!==0,(t.flags&128)!==0){if(f)return D0(t,s,a);s.flags|=128}if(h=s.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ze(ut,ut.current),f)break;return null;case 22:case 23:return s.lanes=0,j0(t,s,a)}return wi(t,s,a)}var O0,Nd,z0,I0;O0=function(t,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Nd=function(){},z0=function(t,s,a,f){var h=t.memoizedProps;if(h!==f){t=s.stateNode,Cs(Zr.current);var g=null;switch(a){case"input":h=et(t,h),f=et(t,f),g=[];break;case"select":h=T({},h,{value:void 0}),f=T({},f,{value:void 0}),g=[];break;case"textarea":h=Gn(t,h),f=Gn(t,f),g=[];break;default:typeof h.onClick!="function"&&typeof f.onClick=="function"&&(t.onclick=uu)}Gr(a,f);var _;a=null;for(B in h)if(!f.hasOwnProperty(B)&&h.hasOwnProperty(B)&&h[B]!=null)if(B==="style"){var E=h[B];for(_ in E)E.hasOwnProperty(_)&&(a||(a={}),a[_]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(o.hasOwnProperty(B)?g||(g=[]):(g=g||[]).push(B,null));for(B in f){var F=f[B];if(E=h!=null?h[B]:void 0,f.hasOwnProperty(B)&&F!==E&&(F!=null||E!=null))if(B==="style")if(E){for(_ in E)!E.hasOwnProperty(_)||F&&F.hasOwnProperty(_)||(a||(a={}),a[_]="");for(_ in F)F.hasOwnProperty(_)&&E[_]!==F[_]&&(a||(a={}),a[_]=F[_])}else a||(g||(g=[]),g.push(B,a)),a=F;else B==="dangerouslySetInnerHTML"?(F=F?F.__html:void 0,E=E?E.__html:void 0,F!=null&&E!==F&&(g=g||[]).push(B,F)):B==="children"?typeof F!="string"&&typeof F!="number"||(g=g||[]).push(B,""+F):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(o.hasOwnProperty(B)?(F!=null&&B==="onScroll"&&rt("scroll",t),g||E===F||(g=[])):(g=g||[]).push(B,F))}a&&(g=g||[]).push("style",a);var B=g;(s.updateQueue=B)&&(s.flags|=4)}},I0=function(t,s,a,f){a!==f&&(s.flags|=4)};function za(t,s){if(!ot)switch(t.tailMode){case"hidden":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?s||t.tail===null?t.tail=null:t.tail.sibling=null:f.sibling=null}}function an(t){var s=t.alternate!==null&&t.alternate.child===t.child,a=0,f=0;if(s)for(var h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags&14680064,f|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags,f|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=f,t.childLanes=a,s}function _S(t,s,a){var f=s.pendingProps;switch(Jf(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(s),null;case 1:return Mn(s.type)&&fu(),an(s),null;case 3:return f=s.stateNode,ko(),it(Ln),it(sn),fd(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(t===null||t.child===null)&&(gu(s)?s.flags|=4:t===null||t.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Dr!==null&&(Bd(Dr),Dr=null))),Nd(t,s),an(s),null;case 5:ud(s);var h=Cs(Ma.current);if(a=s.type,t!==null&&s.stateNode!=null)z0(t,s,a,f,h),t.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(n(166));return an(s),null}if(t=Cs(Zr.current),gu(s)){f=s.stateNode,a=s.type;var g=s.memoizedProps;switch(f[Jr]=s,f[Pa]=g,t=(s.mode&1)!==0,a){case"dialog":rt("cancel",f),rt("close",f);break;case"iframe":case"object":case"embed":rt("load",f);break;case"video":case"audio":for(h=0;h<Ea.length;h++)rt(Ea[h],f);break;case"source":rt("error",f);break;case"img":case"image":case"link":rt("error",f),rt("load",f);break;case"details":rt("toggle",f);break;case"input":Kt(f,g),rt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!g.multiple},rt("invalid",f);break;case"textarea":jr(f,g),rt("invalid",f)}Gr(a,g),h=null;for(var _ in g)if(g.hasOwnProperty(_)){var E=g[_];_==="children"?typeof E=="string"?f.textContent!==E&&(g.suppressHydrationWarning!==!0&&lu(f.textContent,E,t),h=["children",E]):typeof E=="number"&&f.textContent!==""+E&&(g.suppressHydrationWarning!==!0&&lu(f.textContent,E,t),h=["children",""+E]):o.hasOwnProperty(_)&&E!=null&&_==="onScroll"&&rt("scroll",f)}switch(a){case"input":xt(f),nn(f,g,!0);break;case"textarea":xt(f),wt(f);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(f.onclick=uu)}f=h,s.updateQueue=f,f!==null&&(s.flags|=4)}else{_=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Nr(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=_.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof f.is=="string"?t=_.createElement(a,{is:f.is}):(t=_.createElement(a),a==="select"&&(_=t,f.multiple?_.multiple=!0:f.size&&(_.size=f.size))):t=_.createElementNS(t,a),t[Jr]=s,t[Pa]=f,O0(t,s,!1,!1),s.stateNode=t;e:{switch(_=hr(a,f),a){case"dialog":rt("cancel",t),rt("close",t),h=f;break;case"iframe":case"object":case"embed":rt("load",t),h=f;break;case"video":case"audio":for(h=0;h<Ea.length;h++)rt(Ea[h],t);h=f;break;case"source":rt("error",t),h=f;break;case"img":case"image":case"link":rt("error",t),rt("load",t),h=f;break;case"details":rt("toggle",t),h=f;break;case"input":Kt(t,f),h=et(t,f),rt("invalid",t);break;case"option":h=f;break;case"select":t._wrapperState={wasMultiple:!!f.multiple},h=T({},f,{value:void 0}),rt("invalid",t);break;case"textarea":jr(t,f),h=Gn(t,f),rt("invalid",t);break;default:h=f}Gr(a,h),E=h;for(g in E)if(E.hasOwnProperty(g)){var F=E[g];g==="style"?dr(t,F):g==="dangerouslySetInnerHTML"?(F=F?F.__html:void 0,F!=null&&pn(t,F)):g==="children"?typeof F=="string"?(a!=="textarea"||F!=="")&&mn(t,F):typeof F=="number"&&mn(t,""+F):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?F!=null&&g==="onScroll"&&rt("scroll",t):F!=null&&N(t,g,F,_))}switch(a){case"input":xt(t),nn(t,f,!1);break;case"textarea":xt(t),wt(t);break;case"option":f.value!=null&&t.setAttribute("value",""+Ce(f.value));break;case"select":t.multiple=!!f.multiple,g=f.value,g!=null?$e(t,!!f.multiple,g,!1):f.defaultValue!=null&&$e(t,!!f.multiple,f.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=uu)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return an(s),null;case 6:if(t&&s.stateNode!=null)I0(t,s,t.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(n(166));if(a=Cs(Ma.current),Cs(Zr.current),gu(s)){if(f=s.stateNode,a=s.memoizedProps,f[Jr]=s,(g=f.nodeValue!==a)&&(t=Jn,t!==null))switch(t.tag){case 3:lu(f.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&lu(f.nodeValue,a,(t.mode&1)!==0)}g&&(s.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[Jr]=s,s.stateNode=f}return an(s),null;case 13:if(it(ut),f=s.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ot&&Zn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Wg(),wo(),s.flags|=98560,g=!1;else if(g=gu(s),f!==null&&f.dehydrated!==null){if(t===null){if(!g)throw Error(n(318));if(g=s.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(n(317));g[Jr]=s}else wo(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;an(s),g=!1}else Dr!==null&&(Bd(Dr),Dr=null),g=!0;if(!g)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(f=f!==null,f!==(t!==null&&t.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(t===null||(ut.current&1)!==0?Rt===0&&(Rt=3):Ud())),s.updateQueue!==null&&(s.flags|=4),an(s),null);case 4:return ko(),Nd(t,s),t===null&&Ta(s.stateNode.containerInfo),an(s),null;case 10:return id(s.type._context),an(s),null;case 17:return Mn(s.type)&&fu(),an(s),null;case 19:if(it(ut),g=s.memoizedState,g===null)return an(s),null;if(f=(s.flags&128)!==0,_=g.rendering,_===null)if(f)za(g,!1);else{if(Rt!==0||t!==null&&(t.flags&128)!==0)for(t=s.child;t!==null;){if(_=Su(t),_!==null){for(s.flags|=128,za(g,!1),f=_.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=a,a=s.child;a!==null;)g=a,t=f,g.flags&=14680066,_=g.alternate,_===null?(g.childLanes=0,g.lanes=t,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=_.childLanes,g.lanes=_.lanes,g.child=_.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=_.memoizedProps,g.memoizedState=_.memoizedState,g.updateQueue=_.updateQueue,g.type=_.type,t=_.dependencies,g.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Ze(ut,ut.current&1|2),s.child}t=t.sibling}g.tail!==null&&De()>Po&&(s.flags|=128,f=!0,za(g,!1),s.lanes=4194304)}else{if(!f)if(t=Su(_),t!==null){if(s.flags|=128,f=!0,a=t.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),za(g,!0),g.tail===null&&g.tailMode==="hidden"&&!_.alternate&&!ot)return an(s),null}else 2*De()-g.renderingStartTime>Po&&a!==1073741824&&(s.flags|=128,f=!0,za(g,!1),s.lanes=4194304);g.isBackwards?(_.sibling=s.child,s.child=_):(a=g.last,a!==null?a.sibling=_:s.child=_,g.last=_)}return g.tail!==null?(s=g.tail,g.rendering=s,g.tail=s.sibling,g.renderingStartTime=De(),s.sibling=null,a=ut.current,Ze(ut,f?a&1|2:a&1),s):(an(s),null);case 22:case 23:return Hd(),f=s.memoizedState!==null,t!==null&&t.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(er&1073741824)!==0&&(an(s),s.subtreeFlags&6&&(s.flags|=8192)):an(s),null;case 24:return null;case 25:return null}throw Error(n(156,s.tag))}function SS(t,s){switch(Jf(s),s.tag){case 1:return Mn(s.type)&&fu(),t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 3:return ko(),it(Ln),it(sn),fd(),t=s.flags,(t&65536)!==0&&(t&128)===0?(s.flags=t&-65537|128,s):null;case 5:return ud(s),null;case 13:if(it(ut),t=s.memoizedState,t!==null&&t.dehydrated!==null){if(s.alternate===null)throw Error(n(340));wo()}return t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 19:return it(ut),null;case 4:return ko(),null;case 10:return id(s.type._context),null;case 22:case 23:return Hd(),null;case 24:return null;default:return null}}var Fu=!1,ln=!1,bS=typeof WeakSet=="function"?WeakSet:Set,ie=null;function To(t,s){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){gt(t,s,f)}else a.current=null}function Fd(t,s,a){try{a()}catch(f){gt(t,s,f)}}var V0=!1;function kS(t,s){if(Hf=Ql,t=vg(),Af(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var h=f.anchorOffset,g=f.focusNode;f=f.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var _=0,E=-1,F=-1,B=0,K=0,q=t,X=null;t:for(;;){for(var re;q!==a||h!==0&&q.nodeType!==3||(E=_+h),q!==g||f!==0&&q.nodeType!==3||(F=_+f),q.nodeType===3&&(_+=q.nodeValue.length),(re=q.firstChild)!==null;)X=q,q=re;for(;;){if(q===t)break t;if(X===a&&++B===h&&(E=_),X===g&&++K===f&&(F=_),(re=q.nextSibling)!==null)break;q=X,X=q.parentNode}q=re}a=E===-1||F===-1?null:{start:E,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(Uf={focusedElem:t,selectionRange:a},Ql=!1,ie=s;ie!==null;)if(s=ie,t=s.child,(s.subtreeFlags&1028)!==0&&t!==null)t.return=s,ie=t;else for(;ie!==null;){s=ie;try{var ae=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(ae!==null){var ue=ae.memoizedProps,St=ae.memoizedState,D=s.stateNode,M=D.getSnapshotBeforeUpdate(s.elementType===s.type?ue:Or(s.type,ue),St);D.__reactInternalSnapshotBeforeUpdate=M}break;case 3:var V=s.stateNode.containerInfo;V.nodeType===1?V.textContent="":V.nodeType===9&&V.documentElement&&V.removeChild(V.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(J){gt(s,s.return,J)}if(t=s.sibling,t!==null){t.return=s.return,ie=t;break}ie=s.return}return ae=V0,V0=!1,ae}function Ia(t,s,a){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var h=f=f.next;do{if((h.tag&t)===t){var g=h.destroy;h.destroy=void 0,g!==void 0&&Fd(s,a,g)}h=h.next}while(h!==f)}}function Lu(t,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&t)===t){var f=a.create;a.destroy=f()}a=a.next}while(a!==s)}}function Ld(t){var s=t.ref;if(s!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof s=="function"?s(t):s.current=t}}function B0(t){var s=t.alternate;s!==null&&(t.alternate=null,B0(s)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(s=t.stateNode,s!==null&&(delete s[Jr],delete s[Pa],delete s[Gf],delete s[oS],delete s[aS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function W0(t){return t.tag===5||t.tag===3||t.tag===4}function H0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||W0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Md(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(t,s):a.insertBefore(t,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(t,a)):(s=a,s.appendChild(t)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=uu));else if(f!==4&&(t=t.child,t!==null))for(Md(t,s,a),t=t.sibling;t!==null;)Md(t,s,a),t=t.sibling}function Rd(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.insertBefore(t,s):a.appendChild(t);else if(f!==4&&(t=t.child,t!==null))for(Rd(t,s,a),t=t.sibling;t!==null;)Rd(t,s,a),t=t.sibling}var qt=null,zr=!1;function Yi(t,s,a){for(a=a.child;a!==null;)U0(t,s,a),a=a.sibling}function U0(t,s,a){if(yn&&typeof yn.onCommitFiberUnmount=="function")try{yn.onCommitFiberUnmount(qr,a)}catch{}switch(a.tag){case 5:ln||To(a,s);case 6:var f=qt,h=zr;qt=null,Yi(t,s,a),qt=f,zr=h,qt!==null&&(zr?(t=qt,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):qt.removeChild(a.stateNode));break;case 18:qt!==null&&(zr?(t=qt,a=a.stateNode,t.nodeType===8?Xf(t.parentNode,a):t.nodeType===1&&Xf(t,a),ya(t)):Xf(qt,a.stateNode));break;case 4:f=qt,h=zr,qt=a.stateNode.containerInfo,zr=!0,Yi(t,s,a),qt=f,zr=h;break;case 0:case 11:case 14:case 15:if(!ln&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){h=f=f.next;do{var g=h,_=g.destroy;g=g.tag,_!==void 0&&((g&2)!==0||(g&4)!==0)&&Fd(a,s,_),h=h.next}while(h!==f)}Yi(t,s,a);break;case 1:if(!ln&&(To(a,s),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(E){gt(a,s,E)}Yi(t,s,a);break;case 21:Yi(t,s,a);break;case 22:a.mode&1?(ln=(f=ln)||a.memoizedState!==null,Yi(t,s,a),ln=f):Yi(t,s,a);break;default:Yi(t,s,a)}}function $0(t){var s=t.updateQueue;if(s!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new bS),s.forEach(function(f){var h=MS.bind(null,t,f);a.has(f)||(a.add(f),f.then(h,h))})}}function Ir(t,s){var a=s.deletions;if(a!==null)for(var f=0;f<a.length;f++){var h=a[f];try{var g=t,_=s,E=_;e:for(;E!==null;){switch(E.tag){case 5:qt=E.stateNode,zr=!1;break e;case 3:qt=E.stateNode.containerInfo,zr=!0;break e;case 4:qt=E.stateNode.containerInfo,zr=!0;break e}E=E.return}if(qt===null)throw Error(n(160));U0(g,_,h),qt=null,zr=!1;var F=h.alternate;F!==null&&(F.return=null),h.return=null}catch(B){gt(h,s,B)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)Y0(s,t),s=s.sibling}function Y0(t,s){var a=t.alternate,f=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ir(s,t),ti(t),f&4){try{Ia(3,t,t.return),Lu(3,t)}catch(ue){gt(t,t.return,ue)}try{Ia(5,t,t.return)}catch(ue){gt(t,t.return,ue)}}break;case 1:Ir(s,t),ti(t),f&512&&a!==null&&To(a,a.return);break;case 5:if(Ir(s,t),ti(t),f&512&&a!==null&&To(a,a.return),t.flags&32){var h=t.stateNode;try{mn(h,"")}catch(ue){gt(t,t.return,ue)}}if(f&4&&(h=t.stateNode,h!=null)){var g=t.memoizedProps,_=a!==null?a.memoizedProps:g,E=t.type,F=t.updateQueue;if(t.updateQueue=null,F!==null)try{E==="input"&&g.type==="radio"&&g.name!=null&&tn(h,g),hr(E,_);var B=hr(E,g);for(_=0;_<F.length;_+=2){var K=F[_],q=F[_+1];K==="style"?dr(h,q):K==="dangerouslySetInnerHTML"?pn(h,q):K==="children"?mn(h,q):N(h,K,q,B)}switch(E){case"input":H(h,g);break;case"textarea":Xr(h,g);break;case"select":var X=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!g.multiple;var re=g.value;re!=null?$e(h,!!g.multiple,re,!1):X!==!!g.multiple&&(g.defaultValue!=null?$e(h,!!g.multiple,g.defaultValue,!0):$e(h,!!g.multiple,g.multiple?[]:"",!1))}h[Pa]=g}catch(ue){gt(t,t.return,ue)}}break;case 6:if(Ir(s,t),ti(t),f&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,g=t.memoizedProps;try{h.nodeValue=g}catch(ue){gt(t,t.return,ue)}}break;case 3:if(Ir(s,t),ti(t),f&4&&a!==null&&a.memoizedState.isDehydrated)try{ya(s.containerInfo)}catch(ue){gt(t,t.return,ue)}break;case 4:Ir(s,t),ti(t);break;case 13:Ir(s,t),ti(t),h=t.child,h.flags&8192&&(g=h.memoizedState!==null,h.stateNode.isHidden=g,!g||h.alternate!==null&&h.alternate.memoizedState!==null||(Od=De())),f&4&&$0(t);break;case 22:if(K=a!==null&&a.memoizedState!==null,t.mode&1?(ln=(B=ln)||K,Ir(s,t),ln=B):Ir(s,t),ti(t),f&8192){if(B=t.memoizedState!==null,(t.stateNode.isHidden=B)&&!K&&(t.mode&1)!==0)for(ie=t,K=t.child;K!==null;){for(q=ie=K;ie!==null;){switch(X=ie,re=X.child,X.tag){case 0:case 11:case 14:case 15:Ia(4,X,X.return);break;case 1:To(X,X.return);var ae=X.stateNode;if(typeof ae.componentWillUnmount=="function"){f=X,a=X.return;try{s=f,ae.props=s.memoizedProps,ae.state=s.memoizedState,ae.componentWillUnmount()}catch(ue){gt(f,a,ue)}}break;case 5:To(X,X.return);break;case 22:if(X.memoizedState!==null){K0(q);continue}}re!==null?(re.return=X,ie=re):K0(q)}K=K.sibling}e:for(K=null,q=t;;){if(q.tag===5){if(K===null){K=q;try{h=q.stateNode,B?(g=h.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(E=q.stateNode,F=q.memoizedProps.style,_=F!=null&&F.hasOwnProperty("display")?F.display:null,E.style.display=xs("display",_))}catch(ue){gt(t,t.return,ue)}}}else if(q.tag===6){if(K===null)try{q.stateNode.nodeValue=B?"":q.memoizedProps}catch(ue){gt(t,t.return,ue)}}else if((q.tag!==22&&q.tag!==23||q.memoizedState===null||q===t)&&q.child!==null){q.child.return=q,q=q.child;continue}if(q===t)break e;for(;q.sibling===null;){if(q.return===null||q.return===t)break e;K===q&&(K=null),q=q.return}K===q&&(K=null),q.sibling.return=q.return,q=q.sibling}}break;case 19:Ir(s,t),ti(t),f&4&&$0(t);break;case 21:break;default:Ir(s,t),ti(t)}}function ti(t){var s=t.flags;if(s&2){try{e:{for(var a=t.return;a!==null;){if(W0(a)){var f=a;break e}a=a.return}throw Error(n(160))}switch(f.tag){case 5:var h=f.stateNode;f.flags&32&&(mn(h,""),f.flags&=-33);var g=H0(t);Rd(t,g,h);break;case 3:case 4:var _=f.stateNode.containerInfo,E=H0(t);Md(t,E,_);break;default:throw Error(n(161))}}catch(F){gt(t,t.return,F)}t.flags&=-3}s&4096&&(t.flags&=-4097)}function ES(t,s,a){ie=t,X0(t)}function X0(t,s,a){for(var f=(t.mode&1)!==0;ie!==null;){var h=ie,g=h.child;if(h.tag===22&&f){var _=h.memoizedState!==null||Fu;if(!_){var E=h.alternate,F=E!==null&&E.memoizedState!==null||ln;E=Fu;var B=ln;if(Fu=_,(ln=F)&&!B)for(ie=h;ie!==null;)_=ie,F=_.child,_.tag===22&&_.memoizedState!==null?q0(h):F!==null?(F.return=_,ie=F):q0(h);for(;g!==null;)ie=g,X0(g),g=g.sibling;ie=h,Fu=E,ln=B}G0(t)}else(h.subtreeFlags&8772)!==0&&g!==null?(g.return=h,ie=g):G0(t)}}function G0(t){for(;ie!==null;){var s=ie;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:ln||Lu(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!ln)if(a===null)f.componentDidMount();else{var h=s.elementType===s.type?a.memoizedProps:Or(s.type,a.memoizedProps);f.componentDidUpdate(h,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var g=s.updateQueue;g!==null&&Kg(s,g,f);break;case 3:var _=s.updateQueue;if(_!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}Kg(s,_,a)}break;case 5:var E=s.stateNode;if(a===null&&s.flags&4){a=E;var F=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":F.autoFocus&&a.focus();break;case"img":F.src&&(a.src=F.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var B=s.alternate;if(B!==null){var K=B.memoizedState;if(K!==null){var q=K.dehydrated;q!==null&&ya(q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}ln||s.flags&512&&Ld(s)}catch(X){gt(s,s.return,X)}}if(s===t){ie=null;break}if(a=s.sibling,a!==null){a.return=s.return,ie=a;break}ie=s.return}}function K0(t){for(;ie!==null;){var s=ie;if(s===t){ie=null;break}var a=s.sibling;if(a!==null){a.return=s.return,ie=a;break}ie=s.return}}function q0(t){for(;ie!==null;){var s=ie;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Lu(4,s)}catch(F){gt(s,a,F)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var h=s.return;try{f.componentDidMount()}catch(F){gt(s,h,F)}}var g=s.return;try{Ld(s)}catch(F){gt(s,g,F)}break;case 5:var _=s.return;try{Ld(s)}catch(F){gt(s,_,F)}}}catch(F){gt(s,s.return,F)}if(s===t){ie=null;break}var E=s.sibling;if(E!==null){E.return=s.return,ie=E;break}ie=s.return}}var TS=Math.ceil,Mu=P.ReactCurrentDispatcher,Ad=P.ReactCurrentOwner,xr=P.ReactCurrentBatchConfig,Be=0,Ht=null,Pt=null,Qt=0,er=0,Co=Bi(0),Rt=0,Va=null,js=0,Ru=0,Dd=0,Ba=null,An=null,Od=0,Po=1/0,_i=null,Au=!1,zd=null,Xi=null,Du=!1,Gi=null,Ou=0,Wa=0,Id=null,zu=-1,Iu=0;function xn(){return(Be&6)!==0?De():zu!==-1?zu:zu=De()}function Ki(t){return(t.mode&1)===0?1:(Be&2)!==0&&Qt!==0?Qt&-Qt:uS.transition!==null?(Iu===0&&(Iu=Hm()),Iu):(t=Ye,t!==0||(t=window.event,t=t===void 0?16:Jm(t.type)),t)}function Vr(t,s,a,f){if(50<Wa)throw Wa=0,Id=null,Error(n(185));da(t,a,f),((Be&2)===0||t!==Ht)&&(t===Ht&&((Be&2)===0&&(Ru|=a),Rt===4&&qi(t,Qt)),Dn(t,f),a===1&&Be===0&&(s.mode&1)===0&&(Po=De()+500,hu&&Hi()))}function Dn(t,s){var a=t.callbackNode;u2(t,s);var f=Gl(t,t===Ht?Qt:0);if(f===0)a!==null&&Lt(a),t.callbackNode=null,t.callbackPriority=0;else if(s=f&-f,t.callbackPriority!==s){if(a!=null&&Lt(a),s===1)t.tag===0?lS(J0.bind(null,t)):Og(J0.bind(null,t)),iS(function(){(Be&6)===0&&Hi()}),a=null;else{switch(Um(f)){case 1:a=Fn;break;case 4:a=oo;break;case 16:a=ws;break;case 536870912:a=qn;break;default:a=ws}a=oy(a,Q0.bind(null,t))}t.callbackPriority=s,t.callbackNode=a}}function Q0(t,s){if(zu=-1,Iu=0,(Be&6)!==0)throw Error(n(327));var a=t.callbackNode;if(jo()&&t.callbackNode!==a)return null;var f=Gl(t,t===Ht?Qt:0);if(f===0)return null;if((f&30)!==0||(f&t.expiredLanes)!==0||s)s=Vu(t,f);else{s=f;var h=Be;Be|=2;var g=ey();(Ht!==t||Qt!==s)&&(_i=null,Po=De()+500,Fs(t,s));do try{jS();break}catch(E){Z0(t,E)}while(!0);rd(),Mu.current=g,Be=h,Pt!==null?s=0:(Ht=null,Qt=0,s=Rt)}if(s!==0){if(s===2&&(h=xf(t),h!==0&&(f=h,s=Vd(t,h))),s===1)throw a=Va,Fs(t,0),qi(t,f),Dn(t,De()),a;if(s===6)qi(t,f);else{if(h=t.current.alternate,(f&30)===0&&!CS(h)&&(s=Vu(t,f),s===2&&(g=xf(t),g!==0&&(f=g,s=Vd(t,g))),s===1))throw a=Va,Fs(t,0),qi(t,f),Dn(t,De()),a;switch(t.finishedWork=h,t.finishedLanes=f,s){case 0:case 1:throw Error(n(345));case 2:Ls(t,An,_i);break;case 3:if(qi(t,f),(f&130023424)===f&&(s=Od+500-De(),10<s)){if(Gl(t,0)!==0)break;if(h=t.suspendedLanes,(h&f)!==f){xn(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=Yf(Ls.bind(null,t,An,_i),s);break}Ls(t,An,_i);break;case 4:if(qi(t,f),(f&4194240)===f)break;for(s=t.eventTimes,h=-1;0<f;){var _=31-Rr(f);g=1<<_,_=s[_],_>h&&(h=_),f&=~g}if(f=h,f=De()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*TS(f/1960))-f,10<f){t.timeoutHandle=Yf(Ls.bind(null,t,An,_i),f);break}Ls(t,An,_i);break;case 5:Ls(t,An,_i);break;default:throw Error(n(329))}}}return Dn(t,De()),t.callbackNode===a?Q0.bind(null,t):null}function Vd(t,s){var a=Ba;return t.current.memoizedState.isDehydrated&&(Fs(t,s).flags|=256),t=Vu(t,s),t!==2&&(s=An,An=a,s!==null&&Bd(s)),t}function Bd(t){An===null?An=t:An.push.apply(An,t)}function CS(t){for(var s=t;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var h=a[f],g=h.getSnapshot;h=h.value;try{if(!Ar(g(),h))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function qi(t,s){for(s&=~Dd,s&=~Ru,t.suspendedLanes|=s,t.pingedLanes&=~s,t=t.expirationTimes;0<s;){var a=31-Rr(s),f=1<<a;t[a]=-1,s&=~f}}function J0(t){if((Be&6)!==0)throw Error(n(327));jo();var s=Gl(t,0);if((s&1)===0)return Dn(t,De()),null;var a=Vu(t,s);if(t.tag!==0&&a===2){var f=xf(t);f!==0&&(s=f,a=Vd(t,f))}if(a===1)throw a=Va,Fs(t,0),qi(t,s),Dn(t,De()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=s,Ls(t,An,_i),Dn(t,De()),null}function Wd(t,s){var a=Be;Be|=1;try{return t(s)}finally{Be=a,Be===0&&(Po=De()+500,hu&&Hi())}}function Ns(t){Gi!==null&&Gi.tag===0&&(Be&6)===0&&jo();var s=Be;Be|=1;var a=xr.transition,f=Ye;try{if(xr.transition=null,Ye=1,t)return t()}finally{Ye=f,xr.transition=a,Be=s,(Be&6)===0&&Hi()}}function Hd(){er=Co.current,it(Co)}function Fs(t,s){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,rS(a)),Pt!==null)for(a=Pt.return;a!==null;){var f=a;switch(Jf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&fu();break;case 3:ko(),it(Ln),it(sn),fd();break;case 5:ud(f);break;case 4:ko();break;case 13:it(ut);break;case 19:it(ut);break;case 10:id(f.type._context);break;case 22:case 23:Hd()}a=a.return}if(Ht=t,Pt=t=Qi(t.current,null),Qt=er=s,Rt=0,Va=null,Dd=Ru=js=0,An=Ba=null,Ts!==null){for(s=0;s<Ts.length;s++)if(a=Ts[s],f=a.interleaved,f!==null){a.interleaved=null;var h=f.next,g=a.pending;if(g!==null){var _=g.next;g.next=h,f.next=_}a.pending=f}Ts=null}return t}function Z0(t,s){do{var a=Pt;try{if(rd(),bu.current=Cu,ku){for(var f=ct.memoizedState;f!==null;){var h=f.queue;h!==null&&(h.pending=null),f=f.next}ku=!1}if(Ps=0,Wt=Mt=ct=null,Ra=!1,Aa=0,Ad.current=null,a===null||a.return===null){Rt=1,Va=s,Pt=null;break}e:{var g=t,_=a.return,E=a,F=s;if(s=Qt,E.flags|=32768,F!==null&&typeof F=="object"&&typeof F.then=="function"){var B=F,K=E,q=K.tag;if((K.mode&1)===0&&(q===0||q===11||q===15)){var X=K.alternate;X?(K.updateQueue=X.updateQueue,K.memoizedState=X.memoizedState,K.lanes=X.lanes):(K.updateQueue=null,K.memoizedState=null)}var re=k0(_);if(re!==null){re.flags&=-257,E0(re,_,E,g,s),re.mode&1&&b0(g,B,s),s=re,F=B;var ae=s.updateQueue;if(ae===null){var ue=new Set;ue.add(F),s.updateQueue=ue}else ae.add(F);break e}else{if((s&1)===0){b0(g,B,s),Ud();break e}F=Error(n(426))}}else if(ot&&E.mode&1){var St=k0(_);if(St!==null){(St.flags&65536)===0&&(St.flags|=256),E0(St,_,E,g,s),td(Eo(F,E));break e}}g=F=Eo(F,E),Rt!==4&&(Rt=2),Ba===null?Ba=[g]:Ba.push(g),g=_;do{switch(g.tag){case 3:g.flags|=65536,s&=-s,g.lanes|=s;var D=_0(g,F,s);Gg(g,D);break e;case 1:E=F;var M=g.type,V=g.stateNode;if((g.flags&128)===0&&(typeof M.getDerivedStateFromError=="function"||V!==null&&typeof V.componentDidCatch=="function"&&(Xi===null||!Xi.has(V)))){g.flags|=65536,s&=-s,g.lanes|=s;var J=S0(g,E,s);Gg(g,J);break e}}g=g.return}while(g!==null)}ny(a)}catch(de){s=de,Pt===a&&a!==null&&(Pt=a=a.return);continue}break}while(!0)}function ey(){var t=Mu.current;return Mu.current=Cu,t===null?Cu:t}function Ud(){(Rt===0||Rt===3||Rt===2)&&(Rt=4),Ht===null||(js&268435455)===0&&(Ru&268435455)===0||qi(Ht,Qt)}function Vu(t,s){var a=Be;Be|=2;var f=ey();(Ht!==t||Qt!==s)&&(_i=null,Fs(t,s));do try{PS();break}catch(h){Z0(t,h)}while(!0);if(rd(),Be=a,Mu.current=f,Pt!==null)throw Error(n(261));return Ht=null,Qt=0,Rt}function PS(){for(;Pt!==null;)ty(Pt)}function jS(){for(;Pt!==null&&!hi();)ty(Pt)}function ty(t){var s=sy(t.alternate,t,er);t.memoizedProps=t.pendingProps,s===null?ny(t):Pt=s,Ad.current=null}function ny(t){var s=t;do{var a=s.alternate;if(t=s.return,(s.flags&32768)===0){if(a=_S(a,s,er),a!==null){Pt=a;return}}else{if(a=SS(a,s),a!==null){a.flags&=32767,Pt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Rt=6,Pt=null;return}}if(s=s.sibling,s!==null){Pt=s;return}Pt=s=t}while(s!==null);Rt===0&&(Rt=5)}function Ls(t,s,a){var f=Ye,h=xr.transition;try{xr.transition=null,Ye=1,NS(t,s,a,f)}finally{xr.transition=h,Ye=f}return null}function NS(t,s,a,f){do jo();while(Gi!==null);if((Be&6)!==0)throw Error(n(327));a=t.finishedWork;var h=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var g=a.lanes|a.childLanes;if(c2(t,g),t===Ht&&(Pt=Ht=null,Qt=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Du||(Du=!0,oy(ws,function(){return jo(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=xr.transition,xr.transition=null;var _=Ye;Ye=1;var E=Be;Be|=4,Ad.current=null,kS(t,a),Y0(a,t),q2(Uf),Ql=!!Hf,Uf=Hf=null,t.current=a,ES(a),so(),Be=E,Ye=_,xr.transition=g}else t.current=a;if(Du&&(Du=!1,Gi=t,Ou=h),g=t.pendingLanes,g===0&&(Xi=null),Qr(a.stateNode),Dn(t,De()),s!==null)for(f=t.onRecoverableError,a=0;a<s.length;a++)h=s[a],f(h.value,{componentStack:h.stack,digest:h.digest});if(Au)throw Au=!1,t=zd,zd=null,t;return(Ou&1)!==0&&t.tag!==0&&jo(),g=t.pendingLanes,(g&1)!==0?t===Id?Wa++:(Wa=0,Id=t):Wa=0,Hi(),null}function jo(){if(Gi!==null){var t=Um(Ou),s=xr.transition,a=Ye;try{if(xr.transition=null,Ye=16>t?16:t,Gi===null)var f=!1;else{if(t=Gi,Gi=null,Ou=0,(Be&6)!==0)throw Error(n(331));var h=Be;for(Be|=4,ie=t.current;ie!==null;){var g=ie,_=g.child;if((ie.flags&16)!==0){var E=g.deletions;if(E!==null){for(var F=0;F<E.length;F++){var B=E[F];for(ie=B;ie!==null;){var K=ie;switch(K.tag){case 0:case 11:case 15:Ia(8,K,g)}var q=K.child;if(q!==null)q.return=K,ie=q;else for(;ie!==null;){K=ie;var X=K.sibling,re=K.return;if(B0(K),K===B){ie=null;break}if(X!==null){X.return=re,ie=X;break}ie=re}}}var ae=g.alternate;if(ae!==null){var ue=ae.child;if(ue!==null){ae.child=null;do{var St=ue.sibling;ue.sibling=null,ue=St}while(ue!==null)}}ie=g}}if((g.subtreeFlags&2064)!==0&&_!==null)_.return=g,ie=_;else e:for(;ie!==null;){if(g=ie,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Ia(9,g,g.return)}var D=g.sibling;if(D!==null){D.return=g.return,ie=D;break e}ie=g.return}}var M=t.current;for(ie=M;ie!==null;){_=ie;var V=_.child;if((_.subtreeFlags&2064)!==0&&V!==null)V.return=_,ie=V;else e:for(_=M;ie!==null;){if(E=ie,(E.flags&2048)!==0)try{switch(E.tag){case 0:case 11:case 15:Lu(9,E)}}catch(de){gt(E,E.return,de)}if(E===_){ie=null;break e}var J=E.sibling;if(J!==null){J.return=E.return,ie=J;break e}ie=E.return}}if(Be=h,Hi(),yn&&typeof yn.onPostCommitFiberRoot=="function")try{yn.onPostCommitFiberRoot(qr,t)}catch{}f=!0}return f}finally{Ye=a,xr.transition=s}}return!1}function ry(t,s,a){s=Eo(a,s),s=_0(t,s,1),t=$i(t,s,1),s=xn(),t!==null&&(da(t,1,s),Dn(t,s))}function gt(t,s,a){if(t.tag===3)ry(t,t,a);else for(;s!==null;){if(s.tag===3){ry(s,t,a);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Xi===null||!Xi.has(f))){t=Eo(a,t),t=S0(s,t,1),s=$i(s,t,1),t=xn(),s!==null&&(da(s,1,t),Dn(s,t));break}}s=s.return}}function FS(t,s,a){var f=t.pingCache;f!==null&&f.delete(s),s=xn(),t.pingedLanes|=t.suspendedLanes&a,Ht===t&&(Qt&a)===a&&(Rt===4||Rt===3&&(Qt&130023424)===Qt&&500>De()-Od?Fs(t,0):Dd|=a),Dn(t,s)}function iy(t,s){s===0&&((t.mode&1)===0?s=1:(s=Xl,Xl<<=1,(Xl&130023424)===0&&(Xl=4194304)));var a=xn();t=vi(t,s),t!==null&&(da(t,s,a),Dn(t,a))}function LS(t){var s=t.memoizedState,a=0;s!==null&&(a=s.retryLane),iy(t,a)}function MS(t,s){var a=0;switch(t.tag){case 13:var f=t.stateNode,h=t.memoizedState;h!==null&&(a=h.retryLane);break;case 19:f=t.stateNode;break;default:throw Error(n(314))}f!==null&&f.delete(s),iy(t,a)}var sy;sy=function(t,s,a){if(t!==null)if(t.memoizedProps!==s.pendingProps||Ln.current)Rn=!0;else{if((t.lanes&a)===0&&(s.flags&128)===0)return Rn=!1,wS(t,s,a);Rn=(t.flags&131072)!==0}else Rn=!1,ot&&(s.flags&1048576)!==0&&zg(s,mu,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;Nu(t,s),t=s.pendingProps;var h=yo(s,sn.current);bo(s,a),h=pd(null,s,f,t,h,a);var g=md();return s.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Mn(f)?(g=!0,du(s)):g=!1,s.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,ad(s),h.updater=Pu,s.stateNode=h,h._reactInternals=s,_d(s,f,t,a),s=Ed(null,s,f,!0,g,a)):(s.tag=0,ot&&g&&Qf(s),vn(null,s,h,a),s=s.child),s;case 16:f=s.elementType;e:{switch(Nu(t,s),t=s.pendingProps,h=f._init,f=h(f._payload),s.type=f,h=s.tag=AS(f),t=Or(f,t),h){case 0:s=kd(null,s,f,t,a);break e;case 1:s=F0(null,s,f,t,a);break e;case 11:s=T0(null,s,f,t,a);break e;case 14:s=C0(null,s,f,Or(f.type,t),a);break e}throw Error(n(306,f,""))}return s;case 0:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),kd(t,s,f,h,a);case 1:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),F0(t,s,f,h,a);case 3:e:{if(L0(s),t===null)throw Error(n(387));f=s.pendingProps,g=s.memoizedState,h=g.element,Xg(t,s),_u(s,f,null,a);var _=s.memoizedState;if(f=_.element,g.isDehydrated)if(g={element:f,isDehydrated:!1,cache:_.cache,pendingSuspenseBoundaries:_.pendingSuspenseBoundaries,transitions:_.transitions},s.updateQueue.baseState=g,s.memoizedState=g,s.flags&256){h=Eo(Error(n(423)),s),s=M0(t,s,f,a,h);break e}else if(f!==h){h=Eo(Error(n(424)),s),s=M0(t,s,f,a,h);break e}else for(Zn=Vi(s.stateNode.containerInfo.firstChild),Jn=s,ot=!0,Dr=null,a=$g(s,null,f,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(wo(),f===h){s=wi(t,s,a);break e}vn(t,s,f,a)}s=s.child}return s;case 5:return qg(s),t===null&&ed(s),f=s.type,h=s.pendingProps,g=t!==null?t.memoizedProps:null,_=h.children,$f(f,h)?_=null:g!==null&&$f(f,g)&&(s.flags|=32),N0(t,s),vn(t,s,_,a),s.child;case 6:return t===null&&ed(s),null;case 13:return R0(t,s,a);case 4:return ld(s,s.stateNode.containerInfo),f=s.pendingProps,t===null?s.child=_o(s,null,f,a):vn(t,s,f,a),s.child;case 11:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),T0(t,s,f,h,a);case 7:return vn(t,s,s.pendingProps,a),s.child;case 8:return vn(t,s,s.pendingProps.children,a),s.child;case 12:return vn(t,s,s.pendingProps.children,a),s.child;case 10:e:{if(f=s.type._context,h=s.pendingProps,g=s.memoizedProps,_=h.value,Ze(vu,f._currentValue),f._currentValue=_,g!==null)if(Ar(g.value,_)){if(g.children===h.children&&!Ln.current){s=wi(t,s,a);break e}}else for(g=s.child,g!==null&&(g.return=s);g!==null;){var E=g.dependencies;if(E!==null){_=g.child;for(var F=E.firstContext;F!==null;){if(F.context===f){if(g.tag===1){F=xi(-1,a&-a),F.tag=2;var B=g.updateQueue;if(B!==null){B=B.shared;var K=B.pending;K===null?F.next=F:(F.next=K.next,K.next=F),B.pending=F}}g.lanes|=a,F=g.alternate,F!==null&&(F.lanes|=a),sd(g.return,a,s),E.lanes|=a;break}F=F.next}}else if(g.tag===10)_=g.type===s.type?null:g.child;else if(g.tag===18){if(_=g.return,_===null)throw Error(n(341));_.lanes|=a,E=_.alternate,E!==null&&(E.lanes|=a),sd(_,a,s),_=g.sibling}else _=g.child;if(_!==null)_.return=g;else for(_=g;_!==null;){if(_===s){_=null;break}if(g=_.sibling,g!==null){g.return=_.return,_=g;break}_=_.return}g=_}vn(t,s,h.children,a),s=s.child}return s;case 9:return h=s.type,f=s.pendingProps.children,bo(s,a),h=yr(h),f=f(h),s.flags|=1,vn(t,s,f,a),s.child;case 14:return f=s.type,h=Or(f,s.pendingProps),h=Or(f.type,h),C0(t,s,f,h,a);case 15:return P0(t,s,s.type,s.pendingProps,a);case 17:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),Nu(t,s),s.tag=1,Mn(f)?(t=!0,du(s)):t=!1,bo(s,a),x0(s,f,h),_d(s,f,h,a),Ed(null,s,f,!0,t,a);case 19:return D0(t,s,a);case 22:return j0(t,s,a)}throw Error(n(156,s.tag))};function oy(t,s){return Ct(t,s)}function RS(t,s,a,f){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wr(t,s,a,f){return new RS(t,s,a,f)}function $d(t){return t=t.prototype,!(!t||!t.isReactComponent)}function AS(t){if(typeof t=="function")return $d(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Y)return 11;if(t===pe)return 14}return 2}function Qi(t,s){var a=t.alternate;return a===null?(a=wr(t.tag,s,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=s,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,s=t.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function Bu(t,s,a,f,h,g){var _=2;if(f=t,typeof t=="function")$d(t)&&(_=1);else if(typeof t=="string")_=5;else e:switch(t){case R:return Ms(a.children,h,g,s);case I:_=8,h|=8;break;case W:return t=wr(12,a,s,h|2),t.elementType=W,t.lanes=g,t;case he:return t=wr(13,a,s,h),t.elementType=he,t.lanes=g,t;case se:return t=wr(19,a,s,h),t.elementType=se,t.lanes=g,t;case te:return Wu(a,h,g,s);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case O:_=10;break e;case Z:_=9;break e;case Y:_=11;break e;case pe:_=14;break e;case ce:_=16,f=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return s=wr(_,a,s,h),s.elementType=t,s.type=f,s.lanes=g,s}function Ms(t,s,a,f){return t=wr(7,t,f,s),t.lanes=a,t}function Wu(t,s,a,f){return t=wr(22,t,f,s),t.elementType=te,t.lanes=a,t.stateNode={isHidden:!1},t}function Yd(t,s,a){return t=wr(6,t,null,s),t.lanes=a,t}function Xd(t,s,a){return s=wr(4,t.children!==null?t.children:[],t.key,s),s.lanes=a,s.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},s}function DS(t,s,a,f,h){this.tag=s,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wf(0),this.expirationTimes=wf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wf(0),this.identifierPrefix=f,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Gd(t,s,a,f,h,g,_,E,F){return t=new DS(t,s,a,E,F),s===1?(s=1,g===!0&&(s|=8)):s=0,g=wr(3,null,null,s),t.current=g,g.stateNode=t,g.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ad(g),t}function OS(t,s,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:f==null?null:""+f,children:t,containerInfo:s,implementation:a}}function ay(t){if(!t)return Wi;t=t._reactInternals;e:{if(Ie(t)!==t||t.tag!==1)throw Error(n(170));var s=t;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Mn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Mn(a))return Ag(t,a,s)}return s}function ly(t,s,a,f,h,g,_,E,F){return t=Gd(a,f,!0,t,h,g,_,E,F),t.context=ay(null),a=t.current,f=xn(),h=Ki(a),g=xi(f,h),g.callback=s??null,$i(a,g,h),t.current.lanes=h,da(t,h,f),Dn(t,f),t}function Hu(t,s,a,f){var h=s.current,g=xn(),_=Ki(h);return a=ay(a),s.context===null?s.context=a:s.pendingContext=a,s=xi(g,_),s.payload={element:t},f=f===void 0?null:f,f!==null&&(s.callback=f),t=$i(h,s,_),t!==null&&(Vr(t,h,_,g),wu(t,h,_)),_}function Uu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function uy(t,s){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<s?a:s}}function Kd(t,s){uy(t,s),(t=t.alternate)&&uy(t,s)}function zS(){return null}var cy=typeof reportError=="function"?reportError:function(t){console.error(t)};function qd(t){this._internalRoot=t}$u.prototype.render=qd.prototype.render=function(t){var s=this._internalRoot;if(s===null)throw Error(n(409));Hu(t,s,null,null)},$u.prototype.unmount=qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var s=t.containerInfo;Ns(function(){Hu(null,t,null,null)}),s[pi]=null}};function $u(t){this._internalRoot=t}$u.prototype.unstable_scheduleHydration=function(t){if(t){var s=Xm();t={blockedOn:null,target:t,priority:s};for(var a=0;a<Oi.length&&s!==0&&s<Oi[a].priority;a++);Oi.splice(a,0,t),a===0&&qm(t)}};function Qd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Yu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function fy(){}function IS(t,s,a,f,h){if(h){if(typeof f=="function"){var g=f;f=function(){var B=Uu(_);g.call(B)}}var _=ly(s,f,t,0,null,!1,!1,"",fy);return t._reactRootContainer=_,t[pi]=_.current,Ta(t.nodeType===8?t.parentNode:t),Ns(),_}for(;h=t.lastChild;)t.removeChild(h);if(typeof f=="function"){var E=f;f=function(){var B=Uu(F);E.call(B)}}var F=Gd(t,0,!1,null,null,!1,!1,"",fy);return t._reactRootContainer=F,t[pi]=F.current,Ta(t.nodeType===8?t.parentNode:t),Ns(function(){Hu(s,F,a,f)}),F}function Xu(t,s,a,f,h){var g=a._reactRootContainer;if(g){var _=g;if(typeof h=="function"){var E=h;h=function(){var F=Uu(_);E.call(F)}}Hu(s,_,t,h)}else _=IS(a,s,t,h,f);return Uu(_)}$m=function(t){switch(t.tag){case 3:var s=t.stateNode;if(s.current.memoizedState.isDehydrated){var a=fa(s.pendingLanes);a!==0&&(_f(s,a|1),Dn(s,De()),(Be&6)===0&&(Po=De()+500,Hi()))}break;case 13:Ns(function(){var f=vi(t,1);if(f!==null){var h=xn();Vr(f,t,1,h)}}),Kd(t,1)}},Sf=function(t){if(t.tag===13){var s=vi(t,134217728);if(s!==null){var a=xn();Vr(s,t,134217728,a)}Kd(t,134217728)}},Ym=function(t){if(t.tag===13){var s=Ki(t),a=vi(t,s);if(a!==null){var f=xn();Vr(a,t,s,f)}Kd(t,s)}},Xm=function(){return Ye},Gm=function(t,s){var a=Ye;try{return Ye=t,s()}finally{Ye=a}},Mr=function(t,s,a){switch(s){case"input":if(H(t,a),s=a.name,a.type==="radio"&&s!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var f=a[s];if(f!==t&&f.form===t.form){var h=cu(f);if(!h)throw Error(n(90));zt(f),H(f,h)}}}break;case"textarea":Xr(t,a);break;case"select":s=a.value,s!=null&&$e(t,!!a.multiple,s,!1)}},pr=Wd,Mi=Ns;var VS={usingClientEntryPoint:!1,Events:[ja,mo,cu,Kr,di,Wd]},Ha={findFiberByHostInstance:Ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},BS={bundleType:Ha.bundleType,version:Ha.version,rendererPackageName:Ha.rendererPackageName,rendererConfig:Ha.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Kn(t),t===null?null:t.stateNode},findFiberByHostInstance:Ha.findFiberByHostInstance||zS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gu.isDisabled&&Gu.supportsFiber)try{qr=Gu.inject(BS),yn=Gu}catch{}}return On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=VS,On.createPortal=function(t,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qd(s))throw Error(n(200));return OS(t,s,null,a)},On.createRoot=function(t,s){if(!Qd(t))throw Error(n(299));var a=!1,f="",h=cy;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(h=s.onRecoverableError)),s=Gd(t,1,!1,null,null,a,!1,f,h),t[pi]=s.current,Ta(t.nodeType===8?t.parentNode:t),new qd(s)},On.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var s=t._reactInternals;if(s===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Kn(s),t=t===null?null:t.stateNode,t},On.flushSync=function(t){return Ns(t)},On.hydrate=function(t,s,a){if(!Yu(s))throw Error(n(200));return Xu(null,t,s,!0,a)},On.hydrateRoot=function(t,s,a){if(!Qd(t))throw Error(n(405));var f=a!=null&&a.hydratedSources||null,h=!1,g="",_=cy;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(_=a.onRecoverableError)),s=ly(s,null,t,1,a??null,h,!1,g,_),t[pi]=s.current,Ta(t),f)for(t=0;t<f.length;t++)a=f[t],h=a._getVersion,h=h(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,h]:s.mutableSourceEagerHydrationData.push(a,h);return new $u(s)},On.render=function(t,s,a){if(!Yu(s))throw Error(n(200));return Xu(null,t,s,!1,a)},On.unmountComponentAtNode=function(t){if(!Yu(t))throw Error(n(40));return t._reactRootContainer?(Ns(function(){Xu(null,null,t,!1,function(){t._reactRootContainer=null,t[pi]=null})}),!0):!1},On.unstable_batchedUpdates=Wd,On.unstable_renderSubtreeIntoContainer=function(t,s,a,f){if(!Yu(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Xu(t,s,a,!1,f)},On.version="18.3.1-next-f1338f8080-20240426",On}var xy;function JS(){if(xy)return eh.exports;xy=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),eh.exports=QS(),eh.exports}var wy;function ZS(){if(wy)return Ku;wy=1;var r=JS();return Ku.createRoot=r.createRoot,Ku.hydrateRoot=r.hydrateRoot,Ku}var eb=ZS();const Ap=G.createContext({});function ji(r){const e=G.useRef(null);return e.current===null&&(e.current=r()),e.current}const tb=typeof window<"u",Vl=tb?G.useLayoutEffect:G.useEffect,uf=G.createContext(null);function Dp(r,e){r.indexOf(e)===-1&&r.push(e)}function Oc(r,e){const n=r.indexOf(e);n>-1&&r.splice(n,1)}const Yr=(r,e,n)=>n>e?e:n<r?r:n;let cf=()=>{};const ds={},Wx=r=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(r),Hx=r=>typeof r=="object"&&r!==null,Ux=r=>/^0[^.\s]+$/u.test(r);function $x(r){let e;return()=>(e===void 0&&(e=r()),e)}const Bn=r=>r,Bl=(...r)=>r.reduce((e,n)=>i=>n(e(i))),Jo=(r,e,n)=>{const i=e-r;return i?(n-r)/i:1};class Op{constructor(){this.subscriptions=[]}add(e){return Dp(this.subscriptions,e),()=>Oc(this.subscriptions,e)}notify(e,n,i){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,n,i);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const lr=r=>r*1e3,kr=r=>r/1e3,zp=(r,e)=>e?r*(1e3/e):0,Yx=(r,e,n)=>(((1-3*n+3*e)*r+(3*n-6*e))*r+3*e)*r,nb=1e-7,rb=12;function ib(r,e,n,i,o){let l,u,c=0;do u=e+(n-e)/2,l=Yx(u,i,o)-r,l>0?n=u:e=u;while(Math.abs(l)>nb&&++c<rb);return u}function Wl(r,e,n,i){if(r===e&&n===i)return Bn;const o=l=>ib(l,0,1,r,n);return l=>l===0||l===1?l:Yx(o(l),e,i)}const Xx=r=>e=>e<=.5?r(2*e)/2:(2-r(2*(1-e)))/2,Gx=r=>e=>1-r(1-e),Kx=Wl(.33,1.53,.69,.99),Ip=Gx(Kx),qx=Xx(Ip),Qx=r=>r>=1?1:(r*=2)<1?.5*Ip(r):.5*(2-Math.pow(2,-10*(r-1))),Vp=r=>1-Math.sin(Math.acos(r)),Jx=Gx(Vp),Zx=Xx(Vp),sb=Wl(.42,0,1,1),ob=Wl(0,0,.58,1),e1=Wl(.42,0,.58,1),ab=r=>Array.isArray(r)&&typeof r[0]!="number",t1=r=>Array.isArray(r)&&typeof r[0]=="number",lb={linear:Bn,easeIn:sb,easeInOut:e1,easeOut:ob,circIn:Vp,circInOut:Zx,circOut:Jx,backIn:Ip,backInOut:qx,backOut:Kx,anticipate:Qx},ub=r=>typeof r=="string",_y=r=>{if(t1(r)){cf(r.length===4);const[e,n,i,o]=r;return Wl(e,n,i,o)}else if(ub(r))return lb[r];return r},qu=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function cb(r){let e=new Set,n=new Set,i=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(p){l.has(p)&&(d.schedule(p),r()),p(u)}const d={schedule:(p,m=!1,v=!1)=>{const w=v&&i?e:n;return m&&l.add(p),w.add(p),p},cancel:p=>{n.delete(p),l.delete(p)},process:p=>{if(u=p,i){o=!0;return}i=!0;const m=e;e=n,n=m,e.forEach(c),e.clear(),i=!1,o&&(o=!1,d.process(p))}};return d}const fb=40;function n1(r,e){let n=!1,i=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>n=!0,u=qu.reduce((N,P)=>(N[P]=cb(l),N),{}),{setup:c,read:d,resolveKeyframes:p,preUpdate:m,update:v,preRender:x,render:w,postRender:b}=u,S=()=>{const N=ds.useManualTiming,P=N?o.timestamp:performance.now();n=!1,N||(o.delta=i?1e3/60:Math.max(Math.min(P-o.timestamp,fb),1)),o.timestamp=P,o.isProcessing=!0,c.process(o),d.process(o),p.process(o),m.process(o),v.process(o),x.process(o),w.process(o),b.process(o),o.isProcessing=!1,n&&e&&(i=!1,r(S))},k=()=>{n=!0,i=!0,o.isProcessing||r(S)};return{schedule:qu.reduce((N,P)=>{const A=u[P];return N[P]=(z,R=!1,I=!1)=>(n||k(),A.schedule(z,R,I)),N},{}),cancel:N=>{for(let P=0;P<qu.length;P++)u[qu[P]].cancel(N)},state:o,steps:u}}const{schedule:We,cancel:Pr,state:Xt,steps:rh}=n1(typeof requestAnimationFrame<"u"?requestAnimationFrame:Bn,!0);let _c;function db(){_c=void 0}const Tn={now:()=>(_c===void 0&&Tn.set(Xt.isProcessing||ds.useManualTiming?Xt.timestamp:performance.now()),_c),set:r=>{_c=r,queueMicrotask(db)}},r1=r=>e=>typeof e=="string"&&e.startsWith(r),i1=r1("--"),hb=r1("var(--"),Bp=r=>hb(r)?pb.test(r.split("/*")[0].trim()):!1,pb=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Sy(r){return typeof r!="string"?!1:r.split("/*")[0].includes("var(--")}const la={test:r=>typeof r=="number",parse:parseFloat,transform:r=>r},Tl={...la,transform:r=>Yr(0,1,r)},Qu={...la,default:1},ul=r=>Math.round(r*1e5)/1e5,Wp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function mb(r){return r==null}const gb=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Hp=(r,e)=>n=>!!(typeof n=="string"&&gb.test(n)&&n.startsWith(r)||e&&!mb(n)&&Object.prototype.hasOwnProperty.call(n,e)),s1=(r,e,n)=>i=>{if(typeof i!="string")return i;const[o,l,u,c]=i.match(Wp);return{[r]:parseFloat(o),[e]:parseFloat(l),[n]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},yb=r=>Yr(0,255,r),ih={...la,transform:r=>Math.round(yb(r))},Ws={test:Hp("rgb","red"),parse:s1("red","green","blue"),transform:({red:r,green:e,blue:n,alpha:i=1})=>"rgba("+ih.transform(r)+", "+ih.transform(e)+", "+ih.transform(n)+", "+ul(Tl.transform(i))+")"};function vb(r){let e="",n="",i="",o="";return r.length>5?(e=r.substring(1,3),n=r.substring(3,5),i=r.substring(5,7),o=r.substring(7,9)):(e=r.substring(1,2),n=r.substring(2,3),i=r.substring(3,4),o=r.substring(4,5),e+=e,n+=n,i+=i,o+=o),{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(i,16),alpha:o?parseInt(o,16)/255:1}}const zh={test:Hp("#"),parse:vb,transform:Ws.transform},Hl=r=>({test:e=>typeof e=="string"&&e.endsWith(r)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${r}`}),Si=Hl("deg"),ui=Hl("%"),le=Hl("px"),xb=Hl("vh"),wb=Hl("vw"),by={...ui,parse:r=>ui.parse(r)/100,transform:r=>ui.transform(r*100)},zo={test:Hp("hsl","hue"),parse:s1("hue","saturation","lightness"),transform:({hue:r,saturation:e,lightness:n,alpha:i=1})=>"hsla("+Math.round(r)+", "+ui.transform(ul(e))+", "+ui.transform(ul(n))+", "+ul(Tl.transform(i))+")"},Nt={test:r=>Ws.test(r)||zh.test(r)||zo.test(r),parse:r=>Ws.test(r)?Ws.parse(r):zo.test(r)?zo.parse(r):zh.parse(r),transform:r=>typeof r=="string"?r:r.hasOwnProperty("red")?Ws.transform(r):zo.transform(r),getAnimatableNone:r=>{const e=Nt.parse(r);return e.alpha=0,Nt.transform(e)}},_b=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Sb(r){var e,n;return isNaN(r)&&typeof r=="string"&&(((e=r.match(Wp))==null?void 0:e.length)||0)+(((n=r.match(_b))==null?void 0:n.length)||0)>0}const o1="number",a1="color",bb="var",kb="var(",ky="${}",Eb=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Zo(r){const e=r.toString(),n=[],i={color:[],number:[],var:[]},o=[];let l=0;const c=e.replace(Eb,d=>(Nt.test(d)?(i.color.push(l),o.push(a1),n.push(Nt.parse(d))):d.startsWith(kb)?(i.var.push(l),o.push(bb),n.push(d)):(i.number.push(l),o.push(o1),n.push(parseFloat(d))),++l,ky)).split(ky);return{values:n,split:c,indexes:i,types:o}}function Tb(r){return Zo(r).values}function l1({split:r,types:e}){const n=r.length;return i=>{let o="";for(let l=0;l<n;l++)if(o+=r[l],i[l]!==void 0){const u=e[l];u===o1?o+=ul(i[l]):u===a1?o+=Nt.transform(i[l]):o+=i[l]}return o}}function Cb(r){return l1(Zo(r))}const Pb=r=>typeof r=="number"?0:Nt.test(r)?Nt.getAnimatableNone(r):r,jb=(r,e)=>typeof r=="number"?e!=null&&e.trim().endsWith("/")?r:0:Pb(r);function Nb(r){const e=Zo(r);return l1(e)(e.values.map((i,o)=>jb(i,e.split[o])))}const $r={test:Sb,parse:Tb,createTransformer:Cb,getAnimatableNone:Nb};function sh(r,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(e-r)*6*n:n<1/2?e:n<2/3?r+(e-r)*(2/3-n)*6:r}function Fb({hue:r,saturation:e,lightness:n,alpha:i}){r/=360,e/=100,n/=100;let o=0,l=0,u=0;if(!e)o=l=u=n;else{const c=n<.5?n*(1+e):n+e-n*e,d=2*n-c;o=sh(d,c,r+1/3),l=sh(d,c,r),u=sh(d,c,r-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:i}}function zc(r,e){return n=>n>0?e:r}const qe=(r,e,n)=>r+(e-r)*n,oh=(r,e,n)=>{const i=r*r,o=n*(e*e-i)+i;return o<0?0:Math.sqrt(o)},Lb=[zh,Ws,zo],Mb=r=>Lb.find(e=>e.test(r));function Ey(r){const e=Mb(r);if(!e)return!1;let n=e.parse(r);return e===zo&&(n=Fb(n)),n}const Ty=(r,e)=>{const n=Ey(r),i=Ey(e);if(!n||!i)return zc(r,e);const o={...n};return l=>(o.red=oh(n.red,i.red,l),o.green=oh(n.green,i.green,l),o.blue=oh(n.blue,i.blue,l),o.alpha=qe(n.alpha,i.alpha,l),Ws.transform(o))},Ih=new Set(["none","hidden"]);function Rb(r,e){return Ih.has(r)?n=>n<=0?r:e:n=>n>=1?e:r}function Ab(r,e){return n=>qe(r,e,n)}function Up(r){return typeof r=="number"?Ab:typeof r=="string"?Bp(r)?zc:Nt.test(r)?Ty:zb:Array.isArray(r)?u1:typeof r=="object"?Nt.test(r)?Ty:Db:zc}function u1(r,e){const n=[...r],i=n.length,o=r.map((l,u)=>Up(l)(l,e[u]));return l=>{for(let u=0;u<i;u++)n[u]=o[u](l);return n}}function Db(r,e){const n={...r,...e},i={};for(const o in n)r[o]!==void 0&&e[o]!==void 0&&(i[o]=Up(r[o])(r[o],e[o]));return o=>{for(const l in i)n[l]=i[l](o);return n}}function Ob(r,e){const n=[],i={color:0,var:0,number:0};for(let o=0;o<e.values.length;o++){const l=e.types[o],u=r.indexes[l][i[l]],c=r.values[u]??0;n[o]=c,i[l]++}return n}const zb=(r,e)=>{const n=$r.createTransformer(e),i=Zo(r),o=Zo(e);return i.indexes.var.length===o.indexes.var.length&&i.indexes.color.length===o.indexes.color.length&&i.indexes.number.length>=o.indexes.number.length?Ih.has(r)&&!o.values.length||Ih.has(e)&&!i.values.length?Rb(r,e):Bl(u1(Ob(i,o),o.values),n):zc(r,e)};function c1(r,e,n){return typeof r=="number"&&typeof e=="number"&&typeof n=="number"?qe(r,e,n):Up(r)(r,e)}const Ib=r=>{const e=({timestamp:n})=>r(n);return{start:(n=!0)=>We.update(e,n),stop:()=>Pr(e),now:()=>Xt.isProcessing?Xt.timestamp:Tn.now()}},f1=(r,e,n=10)=>{let i="";const o=Math.max(Math.round(e/n),2);for(let l=0;l<o;l++)i+=Math.round(r(l/(o-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`},Ic=2e4;function $p(r){let e=0;const n=50;let i=r.next(e);for(;!i.done&&e<Ic;)e+=n,i=r.next(e);return e>=Ic?1/0:e}function Vb(r,e=100,n){const i=n({...r,keyframes:[0,e]}),o=Math.min($p(i),Ic);return{type:"keyframes",ease:l=>i.next(o*l).value/e,duration:kr(o)}}const yt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Vh(r,e){return r*Math.sqrt(1-e*e)}const Bb=12;function Wb(r,e,n){let i=n;for(let o=1;o<Bb;o++)i=i-r(i)/e(i);return i}const ah=.001;function Hb({duration:r=yt.duration,bounce:e=yt.bounce,velocity:n=yt.velocity,mass:i=yt.mass}){let o,l,u=1-e;u=Yr(yt.minDamping,yt.maxDamping,u),r=Yr(yt.minDuration,yt.maxDuration,kr(r)),u<1?(o=p=>{const m=p*u,v=m*r,x=m-n,w=Vh(p,u),b=Math.exp(-v);return ah-x/w*b},l=p=>{const v=p*u*r,x=v*n+n,w=Math.pow(u,2)*Math.pow(p,2)*r,b=Math.exp(-v),S=Vh(Math.pow(p,2),u);return(-o(p)+ah>0?-1:1)*((x-w)*b)/S}):(o=p=>{const m=Math.exp(-p*r),v=(p-n)*r+1;return-ah+m*v},l=p=>{const m=Math.exp(-p*r),v=(n-p)*(r*r);return m*v});const c=5/r,d=Wb(o,l,c);if(r=lr(r),isNaN(d))return{stiffness:yt.stiffness,damping:yt.damping,duration:r};{const p=Math.pow(d,2)*i;return{stiffness:p,damping:u*2*Math.sqrt(i*p),duration:r}}}const Ub=["duration","bounce"],$b=["stiffness","damping","mass"];function Cy(r,e){return e.some(n=>r[n]!==void 0)}function Yb(r){let e={velocity:yt.velocity,stiffness:yt.stiffness,damping:yt.damping,mass:yt.mass,isResolvedFromDuration:!1,...r};if(!Cy(r,$b)&&Cy(r,Ub))if(e.velocity=0,r.visualDuration){const n=r.visualDuration,i=2*Math.PI/(n*1.2),o=i*i,l=2*Yr(.05,1,1-(r.bounce||0))*Math.sqrt(o);e={...e,mass:yt.mass,stiffness:o,damping:l}}else{const n=Hb({...r,velocity:0});e={...e,...n,mass:yt.mass},e.isResolvedFromDuration=!0}return e}function Vc(r=yt.visualDuration,e=yt.bounce){const n=typeof r!="object"?{visualDuration:r,keyframes:[0,1],bounce:e}:r;let{restSpeed:i,restDelta:o}=n;const l=n.keyframes[0],u=n.keyframes[n.keyframes.length-1],c={done:!1,value:l},{stiffness:d,damping:p,mass:m,duration:v,velocity:x,isResolvedFromDuration:w}=Yb({...n,velocity:-kr(n.velocity||0)}),b=x||0,S=p/(2*Math.sqrt(d*m)),k=u-l,C=kr(Math.sqrt(d/m)),j=Math.abs(k)<5;i||(i=j?yt.restSpeed.granular:yt.restSpeed.default),o||(o=j?yt.restDelta.granular:yt.restDelta.default);let N,P,A,z,R,I;if(S<1)A=Vh(C,S),z=(b+S*C*k)/A,N=O=>{const Z=Math.exp(-S*C*O);return u-Z*(z*Math.sin(A*O)+k*Math.cos(A*O))},R=S*C*z+k*A,I=S*C*k-z*A,P=O=>Math.exp(-S*C*O)*(R*Math.sin(A*O)+I*Math.cos(A*O));else if(S===1){N=Z=>u-Math.exp(-C*Z)*(k+(b+C*k)*Z);const O=b+C*k;P=Z=>Math.exp(-C*Z)*(C*O*Z-b)}else{const O=C*Math.sqrt(S*S-1);N=se=>{const pe=Math.exp(-S*C*se),ce=Math.min(O*se,300);return u-pe*((b+S*C*k)*Math.sinh(ce)+O*k*Math.cosh(ce))/O};const Z=(b+S*C*k)/O,Y=S*C*Z-k*O,he=S*C*k-Z*O;P=se=>{const pe=Math.exp(-S*C*se),ce=Math.min(O*se,300);return pe*(Y*Math.sinh(ce)+he*Math.cosh(ce))}}const W={calculatedDuration:w&&v||null,velocity:O=>lr(P(O)),next:O=>{if(!w&&S<1){const Y=Math.exp(-S*C*O),he=Math.sin(A*O),se=Math.cos(A*O),pe=u-Y*(z*he+k*se),ce=lr(Y*(R*he+I*se));return c.done=Math.abs(ce)<=i&&Math.abs(u-pe)<=o,c.value=c.done?u:pe,c}const Z=N(O);if(w)c.done=O>=v;else{const Y=lr(P(O));c.done=Math.abs(Y)<=i&&Math.abs(u-Z)<=o}return c.value=c.done?u:Z,c},toString:()=>{const O=Math.min($p(W),Ic),Z=f1(Y=>W.next(O*Y).value,O,30);return O+"ms "+Z},toTransition:()=>{}};return W}Vc.applyToOptions=r=>{const e=Vb(r,100,Vc);return r.ease=e.ease,r.duration=lr(e.duration),r.type="keyframes",r};const Xb=5;function d1(r,e,n){const i=Math.max(e-Xb,0);return zp(n-r(i),e-i)}function Bh({keyframes:r,velocity:e=0,power:n=.8,timeConstant:i=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:c,max:d,restDelta:p=.5,restSpeed:m}){const v=r[0],x={done:!1,value:v},w=I=>c!==void 0&&I<c||d!==void 0&&I>d,b=I=>c===void 0?d:d===void 0||Math.abs(c-I)<Math.abs(d-I)?c:d;let S=n*e;const k=v+S,C=u===void 0?k:u(k);C!==k&&(S=C-v);const j=I=>-S*Math.exp(-I/i),N=I=>C+j(I),P=I=>{const W=j(I),O=N(I);x.done=Math.abs(W)<=p,x.value=x.done?C:O};let A,z;const R=I=>{w(x.value)&&(A=I,z=Vc({keyframes:[x.value,b(x.value)],velocity:d1(N,I,x.value),damping:o,stiffness:l,restDelta:p,restSpeed:m}))};return R(0),{calculatedDuration:null,next:I=>{let W=!1;return!z&&A===void 0&&(W=!0,P(I),R(I)),A!==void 0&&I>=A?z.next(I-A):(!W&&P(I),x)}}}function Gb(r,e,n){const i=[],o=n||ds.mix||c1,l=r.length-1;for(let u=0;u<l;u++){let c=o(r[u],r[u+1]);if(e){const d=Array.isArray(e)?e[u]||Bn:e;c=Bl(d,c)}i.push(c)}return i}function Yp(r,e,{clamp:n=!0,ease:i,mixer:o}={}){const l=r.length;if(cf(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=r[0]===r[1];r[0]>r[l-1]&&(r=[...r].reverse(),e=[...e].reverse());const c=Gb(e,i,o),d=c.length,p=m=>{if(u&&m<r[0])return e[0];let v=0;if(d>1)for(;v<r.length-2&&!(m<r[v+1]);v++);const x=Jo(r[v],r[v+1],m);return c[v](x)};return n?m=>p(Yr(r[0],r[l-1],m)):p}function Kb(r,e){const n=r[r.length-1];for(let i=1;i<=e;i++){const o=Jo(0,e,i);r.push(qe(n,1,o))}}function h1(r){const e=[0];return Kb(e,r.length-1),e}function qb(r,e){return r.map(n=>n*e)}function Qb(r,e){return r.map(()=>e||e1).splice(0,r.length-1)}function cl({duration:r=300,keyframes:e,times:n,ease:i="easeInOut"}){const o=ab(i)?i.map(_y):_y(i),l={done:!1,value:e[0]},u=qb(n&&n.length===e.length?n:h1(e),r),c=Yp(u,e,{ease:Array.isArray(o)?o:Qb(e,o)});return{calculatedDuration:r,next:d=>(l.value=c(d),l.done=d>=r,l)}}const Jb=r=>r!==null;function ff(r,{repeat:e,repeatType:n="loop"},i,o=1){const l=r.filter(Jb),c=o<0||e&&n!=="loop"&&e%2===1?0:l.length-1;return!c||i===void 0?l[c]:i}const Zb={decay:Bh,inertia:Bh,tween:cl,keyframes:cl,spring:Vc};function p1(r){typeof r.type=="string"&&(r.type=Zb[r.type])}class Xp{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,n){return this.finished.then(e,n)}}const ek=r=>r/100;class Bc extends Xp{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var i,o;const{motionValue:n}=this.options;n&&n.updatedAt!==Tn.now()&&this.tick(Tn.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(o=(i=this.options).onStop)==null||o.call(i))},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){const{options:e}=this;p1(e);const{type:n=cl,repeat:i=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=e;let{keyframes:c}=e;const d=n||cl;d!==cl&&typeof c[0]!="number"&&(this.mixKeyframes=Bl(ek,c1(c[0],c[1])),c=[0,100]);const p=d({...e,keyframes:c});l==="mirror"&&(this.mirroredGenerator=d({...e,keyframes:[...c].reverse(),velocity:-u})),p.calculatedDuration===null&&(p.calculatedDuration=$p(p));const{calculatedDuration:m}=p;this.calculatedDuration=m,this.resolvedDuration=m+o,this.totalDuration=this.resolvedDuration*(i+1)-o,this.generator=p}updateTime(e){const n=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(e,n=!1){const{generator:i,totalDuration:o,mixKeyframes:l,mirroredGenerator:u,resolvedDuration:c,calculatedDuration:d}=this;if(this.startTime===null)return i.next(0);const{delay:p=0,keyframes:m,repeat:v,repeatType:x,repeatDelay:w,type:b,onUpdate:S,finalKeyframe:k}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-o/this.speed,this.startTime)),n?this.currentTime=e:this.updateTime(e);const C=this.currentTime-p*(this.playbackSpeed>=0?1:-1),j=this.playbackSpeed>=0?C<0:C>o;this.currentTime=Math.max(C,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let N=this.currentTime,P=i;if(v){const I=Math.min(this.currentTime,o)/c;let W=Math.floor(I),O=I%1;!O&&I>=1&&(O=1),O===1&&W--,W=Math.min(W,v+1),!!(W%2)&&(x==="reverse"?(O=1-O,w&&(O-=w/c)):x==="mirror"&&(P=u)),N=Yr(0,1,O)*c}let A;j?(this.delayState.value=m[0],A=this.delayState):A=P.next(N),l&&!j&&(A.value=l(A.value));let{done:z}=A;!j&&d!==null&&(z=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);const R=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&z);return R&&b!==Bh&&(A.value=ff(m,this.options,k,this.speed)),S&&S(A.value),R&&this.finish(),A}then(e,n){return this.finished.then(e,n)}get duration(){return kr(this.calculatedDuration)}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+kr(e)}get time(){return kr(this.currentTime)}set time(e){e=lr(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){const e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);const n=this.generator.next(e).value;return d1(i=>this.generator.next(i).value,e,n)}get speed(){return this.playbackSpeed}set speed(e){const n=this.playbackSpeed!==e;n&&this.driver&&this.updateTime(Tn.now()),this.playbackSpeed=e,n&&this.driver&&(this.time=kr(this.currentTime))}play(){var o,l;if(this.isStopped)return;const{driver:e=Ib,startTime:n}=this.options;this.driver||(this.driver=e(u=>this.tick(u))),(l=(o=this.options).onPlay)==null||l.call(o);const i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=n??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Tn.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,n;this.notifyFinished(),this.teardown(),this.state="finished",(n=(e=this.options).onComplete)==null||n.call(e)}cancel(){var e,n;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(n=(e=this.options).onCancel)==null||n.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var n;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(n=this.driver)==null||n.stop(),e.observe(this)}}function tk(r){for(let e=1;e<r.length;e++)r[e]??(r[e]=r[e-1])}const Hs=r=>r*180/Math.PI,Wh=r=>{const e=Hs(Math.atan2(r[1],r[0]));return Hh(e)},nk={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:r=>(Math.abs(r[0])+Math.abs(r[3]))/2,rotate:Wh,rotateZ:Wh,skewX:r=>Hs(Math.atan(r[1])),skewY:r=>Hs(Math.atan(r[2])),skew:r=>(Math.abs(r[1])+Math.abs(r[2]))/2},Hh=r=>(r=r%360,r<0&&(r+=360),r),Py=Wh,jy=r=>Math.sqrt(r[0]*r[0]+r[1]*r[1]),Ny=r=>Math.sqrt(r[4]*r[4]+r[5]*r[5]),rk={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:jy,scaleY:Ny,scale:r=>(jy(r)+Ny(r))/2,rotateX:r=>Hh(Hs(Math.atan2(r[6],r[5]))),rotateY:r=>Hh(Hs(Math.atan2(-r[2],r[0]))),rotateZ:Py,rotate:Py,skewX:r=>Hs(Math.atan(r[4])),skewY:r=>Hs(Math.atan(r[1])),skew:r=>(Math.abs(r[1])+Math.abs(r[4]))/2};function Uh(r){return r.includes("scale")?1:0}function $h(r,e){if(!r||r==="none")return Uh(e);const n=r.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let i,o;if(n)i=rk,o=n;else{const c=r.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=nk,o=c}if(!o)return Uh(e);const l=i[e],u=o[1].split(",").map(sk);return typeof l=="function"?l(u):u[l]}const ik=(r,e)=>{const{transform:n="none"}=getComputedStyle(r);return $h(n,e)};function sk(r){return parseFloat(r.trim())}const ua=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],ca=new Set([...ua,"pathRotation"]),Fy=r=>r===la||r===le,ok=new Set(["x","y","z"]),ak=ua.filter(r=>!ok.has(r));function lk(r){const e=[];return ak.forEach(n=>{const i=r.getValue(n);i!==void 0&&(e.push([n,i.get()]),i.set(n.startsWith("scale")?1:0))}),e}const ns={width:({x:r},{paddingLeft:e="0",paddingRight:n="0",boxSizing:i})=>{const o=r.max-r.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(n)},height:({y:r},{paddingTop:e="0",paddingBottom:n="0",boxSizing:i})=>{const o=r.max-r.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(n)},top:(r,{top:e})=>parseFloat(e),left:(r,{left:e})=>parseFloat(e),bottom:({y:r},{top:e})=>parseFloat(e)+(r.max-r.min),right:({x:r},{left:e})=>parseFloat(e)+(r.max-r.min),x:(r,{transform:e})=>$h(e,"x"),y:(r,{transform:e})=>$h(e,"y")};ns.translateX=ns.x;ns.translateY=ns.y;const Ys=new Set;let Yh=!1,Xh=!1,Gh=!1;function m1(){if(Xh){const r=Array.from(Ys).filter(i=>i.needsMeasurement),e=new Set(r.map(i=>i.element)),n=new Map;e.forEach(i=>{const o=lk(i);o.length&&(n.set(i,o),i.render())}),r.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();const o=n.get(i);o&&o.forEach(([l,u])=>{var c;(c=i.getValue(l))==null||c.set(u)})}),r.forEach(i=>i.measureEndState()),r.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Xh=!1,Yh=!1,Ys.forEach(r=>r.complete(Gh)),Ys.clear()}function g1(){Ys.forEach(r=>{r.readKeyframes(),r.needsMeasurement&&(Xh=!0)})}function uk(){Gh=!0,g1(),m1(),Gh=!1}class Gp{constructor(e,n,i,o,l,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=n,this.name=i,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(Ys.add(this),Yh||(Yh=!0,We.read(g1),We.resolveKeyframes(m1))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:n,element:i,motionValue:o}=this;if(e[0]===null){const l=o==null?void 0:o.get(),u=e[e.length-1];if(l!==void 0)e[0]=l;else if(i&&n){const c=i.readValue(n,u);c!=null&&(e[0]=c)}e[0]===void 0&&(e[0]=u),o&&l===void 0&&o.set(e[0])}tk(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Ys.delete(this)}cancel(){this.state==="scheduled"&&(Ys.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const ck=r=>r.startsWith("--");function y1(r,e,n){ck(e)?r.style.setProperty(e,n):r.style[e]=n}const fk={};function Kp(r,e){const n=$x(r);return()=>fk[e]??n()}const qp=Kp(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),v1=Kp(()=>window.ViewTimeline!==void 0,"viewTimeline"),x1=Kp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Ja=([r,e,n,i])=>`cubic-bezier(${r}, ${e}, ${n}, ${i})`,Ly={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Ja([0,.65,.55,1]),circOut:Ja([.55,0,1,.45]),backIn:Ja([.31,.01,.66,-.59]),backOut:Ja([.33,1.53,.69,.99])};function w1(r,e){if(r)return typeof r=="function"?x1()?f1(r,e):"ease-out":t1(r)?Ja(r):Array.isArray(r)?r.map(n=>w1(n,e)||Ly.easeOut):Ly[r]}function dk(r,e,n,{delay:i=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:c="easeOut",times:d}={},p=void 0){const m={[e]:n};d&&(m.offset=d);const v=w1(c,o);Array.isArray(v)&&(m.easing=v);const x={delay:i,duration:o,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"};return p&&(x.pseudoElement=p),r.animate(m,x)}function _1(r){return typeof r=="function"&&"applyToOptions"in r}function hk({type:r,...e}){return _1(r)&&x1()?r.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}class S1 extends Xp{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;const{element:n,name:i,keyframes:o,pseudoElement:l,allowFlatten:u=!1,finalKeyframe:c,onComplete:d}=e;this.isPseudoElement=!!l,this.allowFlatten=u,this.options=e,cf(typeof e.type!="string");const p=hk(e);this.animation=dk(n,i,o,p,l),p.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){const m=ff(o,this.options,c,this.speed);this.updateMotionValue&&this.updateMotionValue(m),y1(n,i,m),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,n;(n=(e=this.animation).finish)==null||n.call(e)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var n,i,o;const e=(n=this.options)==null?void 0:n.element;!this.isPseudoElement&&(e!=null&&e.isConnected)&&((o=(i=this.animation).commitStyles)==null||o.call(i))}get duration(){var n,i;const e=((i=(n=this.animation.effect)==null?void 0:n.getComputedTiming)==null?void 0:i.call(n).duration)||0;return kr(Number(e))}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+kr(e)}get time(){return kr(Number(this.animation.currentTime)||0)}set time(e){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=lr(e),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:n,rangeEnd:i,observe:o}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&qp()?(this.animation.timeline=e,n&&(this.animation.rangeStart=n),i&&(this.animation.rangeEnd=i),Bn):o(this)}}const b1={anticipate:Qx,backInOut:qx,circInOut:Zx};function pk(r){return r in b1}function mk(r){typeof r.ease=="string"&&pk(r.ease)&&(r.ease=b1[r.ease])}const lh=10;class gk extends S1{constructor(e){mk(e),p1(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:n,onUpdate:i,onComplete:o,element:l,...u}=this.options;if(!n)return;if(e!==void 0){n.set(e);return}const c=new Bc({...u,autoplay:!1}),d=Math.max(lh,Tn.now()-this.startTime),p=Yr(0,lh,d-lh),m=c.sample(d).value,{name:v}=this.options;l&&v&&y1(l,v,m),n.setWithVelocity(c.sample(Math.max(0,d-p)).value,m,p),c.stop()}}const My=(r,e)=>e==="zIndex"?!1:!!(typeof r=="number"||Array.isArray(r)||typeof r=="string"&&($r.test(r)||r==="0")&&!r.startsWith("url("));function yk(r){const e=r[0];if(r.length===1)return!0;for(let n=0;n<r.length;n++)if(r[n]!==e)return!0}function vk(r,e,n,i){const o=r[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=r[r.length-1],u=My(o,e),c=My(l,e);return!u||!c?!1:yk(r)||(n==="spring"||_1(n))&&i}function Kh(r){r.duration=0,r.type="keyframes"}const k1=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),xk=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function wk(r){for(let e=0;e<r.length;e++)if(typeof r[e]=="string"&&xk.test(r[e]))return!0;return!1}const _k=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Sk=$x(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function bk(r){var v;const{motionValue:e,name:n,repeatDelay:i,repeatType:o,damping:l,type:u,keyframes:c}=r,d=(v=e==null?void 0:e.owner)==null?void 0:v.current;if(!(d instanceof HTMLElement)&&!(d instanceof SVGElement))return!1;const{onUpdate:p,transformTemplate:m}=e.owner.getProps();return Sk()&&n&&(k1.has(n)||_k.has(n)&&wk(c))&&(n!=="transform"||!m)&&!p&&!i&&o!=="mirror"&&l!==0&&u!=="inertia"}const kk=40;class Ek extends Xp{constructor({autoplay:e=!0,delay:n=0,type:i="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",keyframes:c,name:d,motionValue:p,element:m,...v}){var b;super(),this.stop=()=>{var S,k;this._animation&&(this._animation.stop(),(S=this.stopTimeline)==null||S.call(this)),(k=this.keyframeResolver)==null||k.cancel()},this.createdAt=Tn.now();const x={autoplay:e,delay:n,type:i,repeat:o,repeatDelay:l,repeatType:u,name:d,motionValue:p,element:m,...v},w=(m==null?void 0:m.KeyframeResolver)||Gp;this.keyframeResolver=new w(c,(S,k,C)=>this.onKeyframesResolved(S,k,x,!C),d,p,m),(b=this.keyframeResolver)==null||b.scheduleResolve()}onKeyframesResolved(e,n,i,o){var C,j;this.keyframeResolver=void 0;const{name:l,type:u,velocity:c,delay:d,isHandoff:p,onUpdate:m}=i;this.resolvedAt=Tn.now();let v=!0;vk(e,l,u,c)||(v=!1,(ds.instantAnimations||!d)&&(m==null||m(ff(e,i,n))),e[0]=e[e.length-1],Kh(i),i.repeat=0);const w={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>kk?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...i,keyframes:e},b=v&&!p&&bk(w),S=(j=(C=w.motionValue)==null?void 0:C.owner)==null?void 0:j.current;let k;if(b)try{k=new gk({...w,element:S})}catch{k=new Bc(w)}else k=new Bc(w);k.finished.then(()=>{this.notifyFinished()}).catch(Bn),this.pendingTimeline&&(this.stopTimeline=k.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=k}get finished(){return this._animation?this.animation.finished:this._finished}then(e,n){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||((e=this.keyframeResolver)==null||e.resume(),uk()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),(e=this.keyframeResolver)==null||e.cancel()}}function E1(r,e,n,i=0,o=1){const l=Array.from(r).sort((p,m)=>p.sortNodePosition(m)).indexOf(e),u=r.size,c=(u-1)*i;return typeof n=="function"?n(l,u):o===1?l*i:c-l*i}const Ry=30,Tk=r=>!isNaN(parseFloat(r)),fl={current:void 0};class Ck{constructor(e,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{var l;const o=Tn.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&((l=this.events.change)==null||l.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=n.owner}setCurrent(e){this.current=e,this.updatedAt=Tn.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Tk(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,n){this.events[e]||(this.events[e]=new Op);const i=this.events[e].add(n);return e==="change"?()=>{i(),We.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,n){this.passiveEffect=e,this.stopPassiveEffect=n}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,n,i){this.set(n),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,n=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;(e=this.events.change)==null||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return fl.current&&fl.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=Tn.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Ry)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,Ry);return zp(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(e){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=e(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,n;(e=this.dependents)==null||e.clear(),(n=this.events.destroy)==null||n.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ur(r,e){return new Ck(r,e)}function Qp(r,e){if(r!=null&&r.inherit&&e){const{inherit:n,...i}=r;return{...e,...i}}return r}function Jp(r,e){const n=(r==null?void 0:r[e])??(r==null?void 0:r.default)??r;return n!==r?Qp(n,r):n}const Pk={type:"spring",stiffness:500,damping:25,restSpeed:10},jk=r=>({type:"spring",stiffness:550,damping:r===0?2*Math.sqrt(550):30,restSpeed:10}),Nk={type:"keyframes",duration:.8},Fk={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Lk=(r,{keyframes:e})=>e.length>2?Nk:ca.has(r)?r.startsWith("scale")?jk(e[1]):Pk:Fk,Mk=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Rk(r){for(const e in r)if(!Mk.has(e))return!0;return!1}const Zp=(r,e,n,i={},o,l)=>u=>{const c=Jp(i,r)||{},d=c.delay||i.delay||0;let{elapsed:p=0}=i;p=p-lr(d);const m={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-p,onUpdate:x=>{e.set(x),c.onUpdate&&c.onUpdate(x)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:r,motionValue:e,element:l?void 0:o};Rk(c)||Object.assign(m,Lk(r,m)),m.duration&&(m.duration=lr(m.duration)),m.repeatDelay&&(m.repeatDelay=lr(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let v=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(Kh(m),m.delay===0&&(v=!0)),(ds.instantAnimations||ds.skipAnimations||o!=null&&o.shouldSkipAnimations||c.skipAnimations)&&(v=!0,Kh(m),m.delay=0),m.allowFlatten=!c.type&&!c.ease,v&&!l&&e.get()!==void 0){const x=ff(m.keyframes,c);if(x!==void 0){We.update(()=>{m.onUpdate(x),m.onComplete()});return}}return c.isSync?new Bc(m):new Ek(m)},Ak=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Dk(r){const e=Ak.exec(r);if(!e)return[,];const[,n,i,o]=e;return[`--${n??i}`,o]}function T1(r,e,n=1){const[i,o]=Dk(r);if(!i)return;const l=window.getComputedStyle(e).getPropertyValue(i);if(l){const u=l.trim();return Wx(u)?parseFloat(u):u}return Bp(o)?T1(o,e,n+1):o}function Ay(r){const e=[{},{}];return r==null||r.values.forEach((n,i)=>{e[0][i]=n.get(),e[1][i]=n.getVelocity()}),e}function em(r,e,n,i){if(typeof e=="function"){const[o,l]=Ay(i);e=e(n!==void 0?n:r.custom,o,l)}if(typeof e=="string"&&(e=r.variants&&r.variants[e]),typeof e=="function"){const[o,l]=Ay(i);e=e(n!==void 0?n:r.custom,o,l)}return e}function Xs(r,e,n){const i=r.getProps();return em(i,e,n!==void 0?n:i.custom,r)}const C1=new Set(["width","height","top","left","right","bottom",...ua]),qh=r=>Array.isArray(r);function Ok(r,e,n){r.hasValue(e)?r.getValue(e).set(n):r.addValue(e,Ur(n))}function zk(r){return qh(r)?r[r.length-1]||0:r}function Ik(r,e){const n=Xs(r,e);let{transitionEnd:i={},transition:o={},...l}=n||{};l={...l,...i};for(const u in l){const c=zk(l[u]);Ok(r,u,c)}}const Jt=r=>!!(r&&r.getVelocity);function Vk(r){return!!(Jt(r)&&r.add)}function Qh(r,e){const n=r.getValue("willChange");if(Vk(n))return n.add(e);if(!n&&ds.WillChange){const i=new ds.WillChange("auto");r.addValue("willChange",i),i.add(e)}}function tm(r){return r.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}const Bk="framerAppearId",P1="data-"+tm(Bk);function j1(r){return r.props[P1]}function Wk({protectedKeys:r,needsAnimating:e},n){const i=r.hasOwnProperty(n)&&e[n]!==!0;return e[n]=!1,i}function N1(r,e,{delay:n=0,transitionOverride:i,type:o}={}){let{transition:l,transitionEnd:u,...c}=e;const d=r.getDefaultTransition();l=l?Qp(l,d):d;const p=l==null?void 0:l.reduceMotion,m=l==null?void 0:l.skipAnimations;i&&(l=i);const v=[],x=o&&r.animationState&&r.animationState.getState()[o],w=l==null?void 0:l.path;w&&w.animateVisualElement(r,c,l,n,v);for(const b in c){const S=r.getValue(b,r.latestValues[b]??null),k=c[b];if(k===void 0||x&&Wk(x,b))continue;const C={delay:n,...Jp(l||{},b)};m&&(C.skipAnimations=!0);const j=S.get();if(j!==void 0&&!S.isAnimating()&&!Array.isArray(k)&&k===j&&!C.velocity){We.update(()=>S.set(k));continue}let N=!1;if(window.MotionHandoffAnimation){const z=j1(r);if(z){const R=window.MotionHandoffAnimation(z,b,We);R!==null&&(C.startTime=R,N=!0)}}Qh(r,b);const P=p??r.shouldReduceMotion;S.start(Zp(b,S,k,P&&C1.has(b)?{type:!1}:C,r,N));const A=S.animation;A&&v.push(A)}if(u){const b=()=>We.update(()=>{u&&Ik(r,u)});v.length?Promise.all(v).then(b):b()}return v}function Jh(r,e,n={}){var d;const i=Xs(r,e,n.type==="exit"?(d=r.presenceContext)==null?void 0:d.custom:void 0);let{transition:o=r.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(o=n.transitionOverride);const l=i?()=>Promise.all(N1(r,i,n)):()=>Promise.resolve(),u=r.variantChildren&&r.variantChildren.size?(p=0)=>{const{delayChildren:m=0,staggerChildren:v,staggerDirection:x}=o;return Hk(r,e,p,m,v,x,n)}:()=>Promise.resolve(),{when:c}=o;if(c){const[p,m]=c==="beforeChildren"?[l,u]:[u,l];return p().then(()=>m())}else return Promise.all([l(),u(n.delay)])}function Hk(r,e,n=0,i=0,o=0,l=1,u){const c=[];for(const d of r.variantChildren)d.notify("AnimationStart",e),c.push(Jh(d,e,{...u,delay:n+(typeof i=="function"?0:i)+E1(r.variantChildren,d,i,o,l)}).then(()=>d.notify("AnimationComplete",e)));return Promise.all(c)}function Uk(r,e,n={}){r.notify("AnimationStart",e);let i;if(Array.isArray(e)){const o=e.map(l=>Jh(r,l,n));i=Promise.all(o)}else if(typeof e=="string")i=Jh(r,e,n);else{const o=typeof e=="function"?Xs(r,e,n.custom):e;i=Promise.all(N1(r,o,n))}return i.then(()=>{r.notify("AnimationComplete",e)})}const $k={test:r=>r==="auto",parse:r=>r},F1=r=>e=>e.test(r),L1=[la,le,ui,Si,wb,xb,$k],Dy=r=>L1.find(F1(r));function Yk(r){return typeof r=="number"?r===0:r!==null?r==="none"||r==="0"||Ux(r):!0}const Xk=new Set(["brightness","contrast","saturate","opacity"]);function Gk(r){const[e,n]=r.slice(0,-1).split("(");if(e==="drop-shadow")return r;const[i]=n.match(Wp)||[];if(!i)return r;const o=n.replace(i,"");let l=Xk.has(e)?1:0;return i!==n&&(l*=100),e+"("+l+o+")"}const Kk=/\b([a-z-]*)\(.*?\)/gu,Zh={...$r,getAnimatableNone:r=>{const e=r.match(Kk);return e?e.map(Gk).join(" "):r}},ep={...$r,getAnimatableNone:r=>{const e=$r.parse(r);return $r.createTransformer(r)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}},Oy={...la,transform:Math.round},qk={rotate:Si,pathRotation:Si,rotateX:Si,rotateY:Si,rotateZ:Si,scale:Qu,scaleX:Qu,scaleY:Qu,scaleZ:Qu,skew:Si,skewX:Si,skewY:Si,distance:le,translateX:le,translateY:le,translateZ:le,x:le,y:le,z:le,perspective:le,transformPerspective:le,opacity:Tl,originX:by,originY:by,originZ:le},Wc={borderWidth:le,borderTopWidth:le,borderRightWidth:le,borderBottomWidth:le,borderLeftWidth:le,borderRadius:le,borderTopLeftRadius:le,borderTopRightRadius:le,borderBottomRightRadius:le,borderBottomLeftRadius:le,width:le,maxWidth:le,height:le,maxHeight:le,top:le,right:le,bottom:le,left:le,inset:le,insetBlock:le,insetBlockStart:le,insetBlockEnd:le,insetInline:le,insetInlineStart:le,insetInlineEnd:le,padding:le,paddingTop:le,paddingRight:le,paddingBottom:le,paddingLeft:le,paddingBlock:le,paddingBlockStart:le,paddingBlockEnd:le,paddingInline:le,paddingInlineStart:le,paddingInlineEnd:le,margin:le,marginTop:le,marginRight:le,marginBottom:le,marginLeft:le,marginBlock:le,marginBlockStart:le,marginBlockEnd:le,marginInline:le,marginInlineStart:le,marginInlineEnd:le,fontSize:le,backgroundPositionX:le,backgroundPositionY:le,...qk,zIndex:Oy,fillOpacity:Tl,strokeOpacity:Tl,numOctaves:Oy},Qk={...Wc,color:Nt,backgroundColor:Nt,outlineColor:Nt,fill:Nt,stroke:Nt,borderColor:Nt,borderTopColor:Nt,borderRightColor:Nt,borderBottomColor:Nt,borderLeftColor:Nt,filter:Zh,WebkitFilter:Zh,mask:ep,WebkitMask:ep},M1=r=>Qk[r],Jk=new Set([Zh,ep]);function R1(r,e){let n=M1(r);return Jk.has(n)||(n=$r),n.getAnimatableNone?n.getAnimatableNone(e):void 0}const Zk=new Set(["auto","none","0"]);function eE(r,e,n){let i=0,o;for(;i<r.length&&!o;){const l=r[i];typeof l=="string"&&!Zk.has(l)&&Zo(l).values.length&&(o=r[i]),i++}if(o&&n)for(const l of e)r[l]=R1(n,o)}class tE extends Gp{constructor(e,n,i,o,l){super(e,n,i,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:n,name:i}=this;if(!n||!n.current)return;super.readKeyframes();for(let m=0;m<e.length;m++){let v=e[m];if(typeof v=="string"&&(v=v.trim(),Bp(v))){const x=T1(v,n.current);x!==void 0&&(e[m]=x),m===e.length-1&&(this.finalKeyframe=v)}}if(this.resolveNoneKeyframes(),!C1.has(i)||e.length!==2)return;const[o,l]=e,u=Dy(o),c=Dy(l),d=Sy(o),p=Sy(l);if(d!==p&&ns[i]){this.needsMeasurement=!0;return}if(u!==c)if(Fy(u)&&Fy(c))for(let m=0;m<e.length;m++){const v=e[m];typeof v=="string"&&(e[m]=parseFloat(v))}else ns[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:n}=this,i=[];for(let o=0;o<e.length;o++)(e[o]===null||Yk(e[o]))&&i.push(o);i.length&&eE(e,i,n)}measureInitialState(){const{element:e,unresolvedKeyframes:n,name:i}=this;if(!e||!e.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=ns[i](e.measureViewportBox(),window.getComputedStyle(e.current)),n[0]=this.measuredOrigin;const o=n[n.length-1];o!==void 0&&e.getValue(i,o).jump(o,!1)}measureEndState(){var c;const{element:e,name:n,unresolvedKeyframes:i}=this;if(!e||!e.current)return;const o=e.getValue(n);o&&o.jump(this.measuredOrigin,!1);const l=i.length-1,u=i[l];i[l]=ns[n](e.measureViewportBox(),window.getComputedStyle(e.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(c=this.removedTransforms)!=null&&c.length&&this.removedTransforms.forEach(([d,p])=>{e.getValue(d).set(p)}),this.resolveNoneKeyframes()}}const nm=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function A1(r,e,n){if(r==null)return[];if(r instanceof EventTarget)return[r];if(typeof r=="string"){const o=document.querySelectorAll(r);return o?Array.from(o):[]}return Array.from(r).filter(i=>i!=null)}const tp=(r,e)=>e&&typeof r=="number"?e.transform(r):r;function dl(r){return Hx(r)&&"offsetHeight"in r&&!("ownerSVGElement"in r)}const{schedule:ea,cancel:D1}=n1(queueMicrotask,!1),Hr={x:!1,y:!1};function O1(){return Hr.x||Hr.y}function nE(r){return r==="x"||r==="y"?Hr[r]?null:(Hr[r]=!0,()=>{Hr[r]=!1}):Hr.x||Hr.y?null:(Hr.x=Hr.y=!0,()=>{Hr.x=Hr.y=!1})}function z1(r,e){const n=A1(r),i=new AbortController,o={passive:!0,...e,signal:i.signal};return[n,o,()=>i.abort()]}function rE(r){return!(r.pointerType==="touch"||O1())}function iE(r,e,n={}){const[i,o,l]=z1(r,n);return i.forEach(u=>{let c=!1,d=!1,p;const m=()=>{u.removeEventListener("pointerleave",b)},v=k=>{p&&(p(k),p=void 0),m()},x=k=>{c=!1,window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",x),d&&(d=!1,v(k))},w=()=>{c=!0,window.addEventListener("pointerup",x,o),window.addEventListener("pointercancel",x,o)},b=k=>{if(k.pointerType!=="touch"){if(c){d=!0;return}v(k)}},S=k=>{if(!rE(k))return;d=!1;const C=e(u,k);typeof C=="function"&&(p=C,u.addEventListener("pointerleave",b,o))};u.addEventListener("pointerenter",S,o),u.addEventListener("pointerdown",w,o)}),l}const I1=(r,e)=>e?r===e?!0:I1(r,e.parentElement):!1,rm=r=>r.pointerType==="mouse"?typeof r.button!="number"||r.button<=0:r.isPrimary!==!1,sE=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function oE(r){return sE.has(r.tagName)||r.isContentEditable===!0}const aE=new Set(["INPUT","SELECT","TEXTAREA"]);function lE(r){return aE.has(r.tagName)||r.isContentEditable===!0}const Sc=new WeakSet;function zy(r){return e=>{e.key==="Enter"&&r(e)}}function uh(r,e){r.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const uE=(r,e)=>{const n=r.currentTarget;if(!n)return;const i=zy(()=>{if(Sc.has(n))return;uh(n,"down");const o=zy(()=>{uh(n,"up")}),l=()=>uh(n,"cancel");n.addEventListener("keyup",o,e),n.addEventListener("blur",l,e)});n.addEventListener("keydown",i,e),n.addEventListener("blur",()=>n.removeEventListener("keydown",i),e)};function Iy(r){return rm(r)&&!O1()}const Vy=new WeakSet;function cE(r,e,n={}){const[i,o,l]=z1(r,n),u=c=>{const d=c.currentTarget;if(!Iy(c)||Vy.has(c))return;Sc.add(d),n.stopPropagation&&Vy.add(c);const p=e(d,c),m={...o,capture:!0},v=(b,S)=>{window.removeEventListener("pointerup",x,m),window.removeEventListener("pointercancel",w,m),Sc.has(d)&&Sc.delete(d),Iy(b)&&typeof p=="function"&&p(b,{success:S})},x=b=>{v(b,d===window||d===document||n.useGlobalTarget||I1(d,b.target))},w=b=>{v(b,!1)};window.addEventListener("pointerup",x,m),window.addEventListener("pointercancel",w,m)};return i.forEach(c=>{(n.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),dl(c)&&(c.addEventListener("focus",p=>uE(p,o)),!oE(c)&&!c.hasAttribute("tabindex")&&(c.tabIndex=0))}),l}function im(r){return Hx(r)&&"ownerSVGElement"in r}const bc=new WeakMap;let es;const V1=(r,e,n)=>(i,o)=>o&&o[0]?o[0][r+"Size"]:im(i)&&"getBBox"in i?i.getBBox()[e]:i[n],fE=V1("inline","width","offsetWidth"),dE=V1("block","height","offsetHeight");function hE({target:r,borderBoxSize:e}){var n;(n=bc.get(r))==null||n.forEach(i=>{i(r,{get width(){return fE(r,e)},get height(){return dE(r,e)}})})}function pE(r){r.forEach(hE)}function mE(){typeof ResizeObserver>"u"||(es=new ResizeObserver(pE))}function gE(r,e){es||mE();const n=A1(r);return n.forEach(i=>{let o=bc.get(i);o||(o=new Set,bc.set(i,o)),o.add(e),es==null||es.observe(i)}),()=>{n.forEach(i=>{const o=bc.get(i);o==null||o.delete(e),o!=null&&o.size||es==null||es.unobserve(i)})}}const kc=new Set;let Io;function yE(){Io=()=>{const r={get width(){return window.innerWidth},get height(){return window.innerHeight}};kc.forEach(e=>e(r))},window.addEventListener("resize",Io)}function vE(r){return kc.add(r),Io||yE(),()=>{kc.delete(r),!kc.size&&typeof Io=="function"&&(window.removeEventListener("resize",Io),Io=void 0)}}function np(r,e){return typeof r=="function"?vE(r):gE(r,e)}function B1(r,e){let n;const i=()=>{const{currentTime:o}=e,u=(o===null?0:o.value)/100;n!==u&&r(u),n=u};return We.preUpdate(i,!0),()=>Pr(i)}function xE(r){return im(r)&&r.tagName==="svg"}function wE(...r){const e=!Array.isArray(r[0]),n=e?0:-1,i=r[0+n],o=r[1+n],l=r[2+n],u=r[3+n],c=Yp(o,l,u);return e?c(i):c}const _E=[...L1,Nt,$r],SE=r=>_E.find(F1(r)),By=()=>({translate:0,scale:1,origin:0,originPoint:0}),Vo=()=>({x:By(),y:By()}),Wy=()=>({min:0,max:0}),Dt=()=>({x:Wy(),y:Wy()}),bE=new WeakMap;function df(r){return r!==null&&typeof r=="object"&&typeof r.start=="function"}function Cl(r){return typeof r=="string"||Array.isArray(r)}const sm=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],om=["initial",...sm];function hf(r){return df(r.animate)||om.some(e=>Cl(r[e]))}function W1(r){return!!(hf(r)||r.variants)}function kE(r,e,n){for(const i in e){const o=e[i],l=n[i];if(Jt(o))r.addValue(i,o);else if(Jt(l))r.addValue(i,Ur(o,{owner:r}));else if(l!==o)if(r.hasValue(i)){const u=r.getValue(i);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=r.getStaticValue(i);r.addValue(i,Ur(u!==void 0?u:o,{owner:r}))}}for(const i in n)e[i]===void 0&&r.removeValue(i);return e}const Hc={current:null},am={current:!1},EE=typeof window<"u";function H1(){if(am.current=!0,!!EE)if(window.matchMedia){const r=window.matchMedia("(prefers-reduced-motion)"),e=()=>Hc.current=r.matches;r.addEventListener("change",e),e()}else Hc.current=!1}const Hy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Uc={};function U1(r){Uc=r}function TE(){return Uc}class CE{scrapeMotionValuesFromProps(e,n,i){return{}}constructor({parent:e,props:n,presenceContext:i,reducedMotionConfig:o,skipAnimations:l,blockInitialAnimation:u,visualState:c},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Gp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const w=Tn.now();this.renderScheduledAt<w&&(this.renderScheduledAt=w,We.render(this.render,!1,!0))};const{latestValues:p,renderState:m}=c;this.latestValues=p,this.baseTarget={...p},this.initialValues=n.initial?{...p}:{},this.renderState=m,this.parent=e,this.props=n,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.skipAnimationsConfig=l,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=hf(n),this.isVariantNode=W1(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:v,...x}=this.scrapeMotionValuesFromProps(n,{},this);for(const w in x){const b=x[w];p[w]!==void 0&&Jt(b)&&b.set(p[w])}}mount(e){var n,i;if(this.hasBeenMounted)for(const o in this.initialValues)(n=this.values.get(o))==null||n.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];this.current=e,bE.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((o,l)=>this.bindToMotionValue(l,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(am.current||H1(),this.shouldReduceMotion=Hc.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(i=this.parent)==null||i.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var e;this.projection&&this.projection.unmount(),Pr(this.notifyUpdate),Pr(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(e=this.parent)==null||e.removeChild(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const i=this.features[n];i&&(i.unmount(),i.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,n){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),n.accelerate&&k1.has(e)&&this.current instanceof HTMLElement){const{factory:u,keyframes:c,times:d,ease:p,duration:m}=n.accelerate,v=new S1({element:this.current,name:e,keyframes:c,times:d,ease:p,duration:lr(m)}),x=u(v);this.valueSubscriptions.set(e,()=>{x(),v.cancel()});return}const i=ca.has(e);i&&this.onBindTransform&&this.onBindTransform();const o=n.on("change",u=>{this.latestValues[e]=u,this.props.onUpdate&&We.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let l;typeof window<"u"&&window.MotionCheckAppearSync&&(l=window.MotionCheckAppearSync(this,e,n)),this.valueSubscriptions.set(e,()=>{o(),l&&l()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Uc){const n=Uc[e];if(!n)continue;const{isEnabled:i,Feature:o}=n;if(!this.features[e]&&o&&i(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Dt()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,n){this.latestValues[e]=n}update(e,n){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let i=0;i<Hy.length;i++){const o=Hy[i];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=kE(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(e),()=>n.variantChildren.delete(e)}addValue(e,n){const i=this.values.get(e);n!==i&&(i&&this.removeValue(e),this.bindToMotionValue(e,n),this.values.set(e,n),this.latestValues[e]=n.get())}removeValue(e){this.values.delete(e);const n=this.valueSubscriptions.get(e);n&&(n(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,n){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return i===void 0&&n!==void 0&&(i=Ur(n===null?void 0:n,{owner:this}),this.addValue(e,i)),i}readValue(e,n){let i=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return i!=null&&(typeof i=="string"&&(Wx(i)||Ux(i))?i=parseFloat(i):!SE(i)&&$r.test(n)&&(i=R1(e,n)),this.setBaseTarget(e,Jt(i)?i.get():i)),Jt(i)?i.get():i}setBaseTarget(e,n){this.baseTarget[e]=n}getBaseTarget(e){var l;const{initial:n}=this.props;let i;if(typeof n=="string"||typeof n=="object"){const u=em(this.props,n,(l=this.presenceContext)==null?void 0:l.custom);u&&(i=u[e])}if(n&&i!==void 0)return i;const o=this.getBaseTargetFromProps(this.props,e);return o!==void 0&&!Jt(o)?o:this.initialValues[e]!==void 0&&i===void 0?void 0:this.baseTarget[e]}on(e,n){return this.events[e]||(this.events[e]=new Op),this.events[e].add(n)}notify(e,...n){this.events[e]&&this.events[e].notify(...n)}scheduleRenderMicrotask(){ea.render(this.render)}}class $1 extends CE{constructor(){super(...arguments),this.KeyframeResolver=tE}sortInstanceNodePosition(e,n){return e.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(e,n){const i=e.style;return i?i[n]:void 0}removeValueFromRenderState(e,{vars:n,style:i}){delete n[e],delete i[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Jt(e)&&(this.childSubscription=e.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class ys{constructor(e){this.isMounted=!1,this.node=e}update(){}}function Y1({top:r,left:e,right:n,bottom:i}){return{x:{min:e,max:n},y:{min:r,max:i}}}function PE({x:r,y:e}){return{top:e.min,right:r.max,bottom:e.max,left:r.min}}function jE(r,e){if(!e)return r;const n=e({x:r.left,y:r.top}),i=e({x:r.right,y:r.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}function ch(r){return r===void 0||r===1}function rp({scale:r,scaleX:e,scaleY:n}){return!ch(r)||!ch(e)||!ch(n)}function Os(r){return rp(r)||X1(r)||r.z||r.rotate||r.rotateX||r.rotateY||r.skewX||r.skewY}function X1(r){return Uy(r.x)||Uy(r.y)}function Uy(r){return r&&r!=="0%"}function $c(r,e,n){const i=r-n,o=e*i;return n+o}function $y(r,e,n,i,o){return o!==void 0&&(r=$c(r,o,i)),$c(r,n,i)+e}function ip(r,e=0,n=1,i,o){r.min=$y(r.min,e,n,i,o),r.max=$y(r.max,e,n,i,o)}function G1(r,{x:e,y:n}){ip(r.x,e.translate,e.scale,e.originPoint),ip(r.y,n.translate,n.scale,n.originPoint)}const Yy=.999999999999,Xy=1.0000000000001;function NE(r,e,n,i=!1){var c;const o=n.length;if(!o)return;e.x=e.y=1;let l,u;for(let d=0;d<o;d++){l=n[d],u=l.projectionDelta;const{visualElement:p}=l.options;p&&p.props.style&&p.props.style.display==="contents"||(i&&l.options.layoutScroll&&l.scroll&&l!==l.root&&(si(r.x,-l.scroll.offset.x),si(r.y,-l.scroll.offset.y)),u&&(e.x*=u.x.scale,e.y*=u.y.scale,G1(r,u)),i&&Os(l.latestValues)&&Ec(r,l.latestValues,(c=l.layout)==null?void 0:c.layoutBox))}e.x<Xy&&e.x>Yy&&(e.x=1),e.y<Xy&&e.y>Yy&&(e.y=1)}function si(r,e){r.min+=e,r.max+=e}function Gy(r,e,n,i,o=.5){const l=qe(r.min,r.max,o);ip(r,e,n,l,i)}function Ky(r,e){return typeof r=="string"?parseFloat(r)/100*(e.max-e.min):r}function Ec(r,e,n){const i=n??r;Gy(r.x,Ky(e.x,i.x),e.scaleX,e.scale,e.originX),Gy(r.y,Ky(e.y,i.y),e.scaleY,e.scale,e.originY)}function K1(r,e){return Y1(jE(r.getBoundingClientRect(),e))}function FE(r,e,n){const i=K1(r,n),{scroll:o}=e;return o&&(si(i.x,o.offset.x),si(i.y,o.offset.y)),i}const LE={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},ME=ua.length;function RE(r,e,n){let i="",o=!0;for(let u=0;u<ME;u++){const c=ua[u],d=r[c];if(d===void 0)continue;let p=!0;if(typeof d=="number")p=d===(c.startsWith("scale")?1:0);else{const m=parseFloat(d);p=c.startsWith("scale")?m===1:m===0}if(!p||n){const m=tp(d,Wc[c]);if(!p){o=!1;const v=LE[c]||c;i+=`${v}(${m}) `}n&&(e[c]=m)}}const l=r.pathRotation;return l&&(o=!1,i+=`rotate(${tp(l,Wc.pathRotation)}) `),i=i.trim(),n?i=n(e,o?"":i):o&&(i="none"),i}function lm(r,e,n){const{style:i,vars:o,transformOrigin:l}=r;let u=!1,c=!1;for(const d in e){const p=e[d];if(ca.has(d)){u=!0;continue}else if(i1(d)){o[d]=p;continue}else{const m=tp(p,Wc[d]);d.startsWith("origin")?(c=!0,l[d]=m):i[d]=m}}if(e.transform||(u||n?i.transform=RE(e,r.transform,n):i.transform&&(i.transform="none")),c){const{originX:d="50%",originY:p="50%",originZ:m=0}=l;i.transformOrigin=`${d} ${p} ${m}`}}function q1(r,{style:e,vars:n},i,o){const l=r.style;let u;for(u in e)l[u]=e[u];o==null||o.applyProjectionStyles(l,i);for(u in n)l.setProperty(u,n[u])}function qy(r,e){return e.max===e.min?0:r/(e.max-e.min)*100}const $a={correct:(r,e)=>{if(!e.target)return r;if(typeof r=="string")if(le.test(r))r=parseFloat(r);else return r;const n=qy(r,e.target.x),i=qy(r,e.target.y);return`${n}% ${i}%`}},AE={correct:(r,{treeScale:e,projectionDelta:n})=>{const i=r,o=$r.parse(r);if(o.length>5)return i;const l=$r.createTransformer(r),u=typeof o[0]!="number"?1:0,c=n.x.scale*e.x,d=n.y.scale*e.y;o[0+u]/=c,o[1+u]/=d;const p=qe(c,d,.5);return typeof o[2+u]=="number"&&(o[2+u]/=p),typeof o[3+u]=="number"&&(o[3+u]/=p),l(o)}},sp={borderRadius:{...$a,applyTo:[...nm]},borderTopLeftRadius:$a,borderTopRightRadius:$a,borderBottomLeftRadius:$a,borderBottomRightRadius:$a,boxShadow:AE};function Q1(r,{layout:e,layoutId:n}){return ca.has(r)||r.startsWith("origin")||(e||n!==void 0)&&(!!sp[r]||r==="opacity")}function um(r,e,n){var u;const i=r.style,o=e==null?void 0:e.style,l={};if(!i)return l;for(const c in i)(Jt(i[c])||o&&Jt(o[c])||Q1(c,r)||((u=n==null?void 0:n.getValue(c))==null?void 0:u.liveStyle)!==void 0)&&(l[c]=i[c]);return l}function DE(r){return window.getComputedStyle(r)}class OE extends $1{constructor(){super(...arguments),this.type="html",this.renderInstance=q1}mount(e){cf(!!e.style),super.mount(e)}readValueFromInstance(e,n){var i;if(ca.has(n))return(i=this.projection)!=null&&i.isProjecting?Uh(n):ik(e,n);{const o=DE(e),l=(i1(n)?o.getPropertyValue(n):o[n])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(e,{transformPagePoint:n}){return K1(e,n)}build(e,n,i){lm(e,n,i.transformTemplate)}scrapeMotionValuesFromProps(e,n,i){return um(e,n,i)}}const zE={offset:"stroke-dashoffset",array:"stroke-dasharray"},IE={offset:"strokeDashoffset",array:"strokeDasharray"};function VE(r,e,n=1,i=0,o=!0){r.pathLength=1;const l=o?zE:IE;r[l.offset]=`${-i}`,r[l.array]=`${e} ${n}`}const BE=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function J1(r,{attrX:e,attrY:n,attrScale:i,pathLength:o,pathSpacing:l=1,pathOffset:u=0,...c},d,p,m){if(lm(r,c,p),d){r.style.viewBox&&(r.attrs.viewBox=r.style.viewBox);return}r.attrs=r.style,r.style={};const{attrs:v,style:x}=r;v.transform&&(x.transform=v.transform,delete v.transform),(x.transform||v.transformOrigin)&&(x.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),x.transform&&(x.transformBox=(m==null?void 0:m.transformBox)??"fill-box",delete v.transformBox);for(const w of BE)v[w]!==void 0&&(x[w]=v[w],delete v[w]);e!==void 0&&(v.x=e),n!==void 0&&(v.y=n),i!==void 0&&(v.scale=i),o!==void 0&&VE(v,o,l,u,!1)}const Z1=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),ew=r=>typeof r=="string"&&r.toLowerCase()==="svg";function WE(r,e,n,i){q1(r,e,void 0,i);for(const o in e.attrs)r.setAttribute(Z1.has(o)?o:tm(o),e.attrs[o])}function tw(r,e,n){const i=um(r,e,n);for(const o in r)if(Jt(r[o])||Jt(e[o])){const l=ua.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;i[l]=r[o]}return i}class HE extends $1{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Dt}getBaseTargetFromProps(e,n){return e[n]}readValueFromInstance(e,n){if(ca.has(n)){const i=M1(n);return i&&i.default||0}return n=Z1.has(n)?n:tm(n),e.getAttribute(n)}scrapeMotionValuesFromProps(e,n,i){return tw(e,n,i)}build(e,n,i){J1(e,n,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(e,n,i,o){WE(e,n,i,o)}mount(e){this.isSVGTag=ew(e.tagName),super.mount(e)}}const UE=om.length;function nw(r){if(!r)return;if(!r.isControllingVariants){const n=r.parent?nw(r.parent)||{}:{};return r.props.initial!==void 0&&(n.initial=r.props.initial),n}const e={};for(let n=0;n<UE;n++){const i=om[n],o=r.props[i];(Cl(o)||o===!1)&&(e[i]=o)}return e}function rw(r,e){if(!Array.isArray(e))return!1;const n=e.length;if(n!==r.length)return!1;for(let i=0;i<n;i++)if(e[i]!==r[i])return!1;return!0}const $E=[...sm].reverse(),YE=sm.length;function XE(r){return e=>Promise.all(e.map(({animation:n,options:i})=>Uk(r,n,i)))}function GE(r){let e=XE(r),n=Qy(),i=!0,o=!1;const l=p=>(m,v)=>{var w;const x=Xs(r,v,p==="exit"?(w=r.presenceContext)==null?void 0:w.custom:void 0);if(x){const{transition:b,transitionEnd:S,...k}=x;m={...m,...k,...S}}return m};function u(p){e=p(r)}function c(p){const{props:m}=r,v=nw(r.parent)||{},x=[],w=new Set;let b={},S=1/0;for(let C=0;C<YE;C++){const j=$E[C],N=n[j],P=m[j]!==void 0?m[j]:v[j],A=Cl(P),z=j===p?N.isActive:null;z===!1&&(S=C);let R=P===v[j]&&P!==m[j]&&A;if(R&&(i||o)&&r.manuallyAnimateOnMount&&(R=!1),N.protectedKeys={...b},!N.isActive&&z===null||!P&&!N.prevProp||df(P)||typeof P=="boolean")continue;if(j==="exit"&&N.isActive&&z!==!0){N.prevResolvedValues&&(b={...b,...N.prevResolvedValues});continue}const I=KE(N.prevProp,P);let W=I||j===p&&N.isActive&&!R&&A||C>S&&A,O=!1;const Z=Array.isArray(P)?P:[P];let Y=Z.reduce(l(j),{});z===!1&&(Y={});const{prevResolvedValues:he={}}=N,se={...he,...Y},pe=U=>{W=!0,w.has(U)&&(O=!0,w.delete(U)),N.needsAnimating[U]=!0;const Q=r.getValue(U);Q&&(Q.liveStyle=!1)};for(const U in se){const Q=Y[U],T=he[U];if(b.hasOwnProperty(U))continue;let L=!1;qh(Q)&&qh(T)?L=!rw(Q,T)||I:L=Q!==T,L?Q!=null?pe(U):w.add(U):Q!==void 0&&w.has(U)?pe(U):N.protectedKeys[U]=!0}N.prevProp=P,N.prevResolvedValues=Y,N.isActive&&(b={...b,...Y}),(i||o)&&r.blockInitialAnimation&&(W=!1);const ce=R&&I;W&&(!ce||O)&&x.push(...Z.map(U=>{const Q={type:j};if(typeof U=="string"&&(i||o)&&!ce&&r.manuallyAnimateOnMount&&r.parent){const{parent:T}=r,L=Xs(T,U);if(T.enteringChildren&&L){const{delayChildren:$}=L.transition||{};Q.delay=E1(T.enteringChildren,r,$)}}return{animation:U,options:Q}}))}if(w.size){const C={};if(typeof m.initial!="boolean"){const j=Xs(r,Array.isArray(m.initial)?m.initial[0]:m.initial);j&&j.transition&&(C.transition=j.transition)}w.forEach(j=>{const N=r.getBaseTarget(j),P=r.getValue(j);P&&(P.liveStyle=!0),C[j]=N??null}),x.push({animation:C})}let k=!!x.length;return i&&(m.initial===!1||m.initial===m.animate)&&!r.manuallyAnimateOnMount&&(k=!1),i=!1,o=!1,k?e(x):Promise.resolve()}function d(p,m){var x;if(n[p].isActive===m)return Promise.resolve();(x=r.variantChildren)==null||x.forEach(w=>{var b;return(b=w.animationState)==null?void 0:b.setActive(p,m)}),n[p].isActive=m;const v=c(p);for(const w in n)n[w].protectedKeys={};return v}return{animateChanges:c,setActive:d,setAnimateFunction:u,getState:()=>n,reset:()=>{n=Qy(),o=!0}}}function KE(r,e){return typeof e=="string"?e!==r:Array.isArray(e)?!rw(e,r):!1}function Rs(r=!1){return{isActive:r,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Qy(){return{animate:Rs(!0),whileInView:Rs(),whileHover:Rs(),whileTap:Rs(),whileDrag:Rs(),whileFocus:Rs(),exit:Rs()}}function op(r,e){r.min=e.min,r.max=e.max}function Br(r,e){op(r.x,e.x),op(r.y,e.y)}function Jy(r,e){r.translate=e.translate,r.scale=e.scale,r.originPoint=e.originPoint,r.origin=e.origin}const iw=1e-4,qE=1-iw,QE=1+iw,sw=.01,JE=0-sw,ZE=0+sw;function Cn(r){return r.max-r.min}function eT(r,e,n){return Math.abs(r-e)<=n}function Zy(r,e,n,i=.5){r.origin=i,r.originPoint=qe(e.min,e.max,r.origin),r.scale=Cn(n)/Cn(e),r.translate=qe(n.min,n.max,r.origin)-r.originPoint,(r.scale>=qE&&r.scale<=QE||isNaN(r.scale))&&(r.scale=1),(r.translate>=JE&&r.translate<=ZE||isNaN(r.translate))&&(r.translate=0)}function hl(r,e,n,i){Zy(r.x,e.x,n.x,i?i.originX:void 0),Zy(r.y,e.y,n.y,i?i.originY:void 0)}function ev(r,e,n,i=0){const o=i?qe(n.min,n.max,i):n.min;r.min=o+e.min,r.max=r.min+Cn(e)}function tT(r,e,n,i){ev(r.x,e.x,n.x,i==null?void 0:i.x),ev(r.y,e.y,n.y,i==null?void 0:i.y)}function tv(r,e,n,i=0){const o=i?qe(n.min,n.max,i):n.min;r.min=e.min-o,r.max=r.min+Cn(e)}function Yc(r,e,n,i){tv(r.x,e.x,n.x,i==null?void 0:i.x),tv(r.y,e.y,n.y,i==null?void 0:i.y)}function nv(r,e,n,i,o){return r-=e,r=$c(r,1/n,i),o!==void 0&&(r=$c(r,1/o,i)),r}function nT(r,e=0,n=1,i=.5,o,l=r,u=r){if(ui.test(e)&&(e=parseFloat(e),e=qe(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=qe(l.min,l.max,i);r===l&&(c-=e),r.min=nv(r.min,e,n,c,o),r.max=nv(r.max,e,n,c,o)}function rv(r,e,[n,i,o],l,u){nT(r,e[n],e[i],e[o],e.scale,l,u)}const rT=["x","scaleX","originX"],iT=["y","scaleY","originY"];function iv(r,e,n,i){rv(r.x,e,rT,n?n.x:void 0,i?i.x:void 0),rv(r.y,e,iT,n?n.y:void 0,i?i.y:void 0)}function sv(r){return r.translate===0&&r.scale===1}function ow(r){return sv(r.x)&&sv(r.y)}function ov(r,e){return r.min===e.min&&r.max===e.max}function sT(r,e){return ov(r.x,e.x)&&ov(r.y,e.y)}function av(r,e){return Math.round(r.min)===Math.round(e.min)&&Math.round(r.max)===Math.round(e.max)}function aw(r,e){return av(r.x,e.x)&&av(r.y,e.y)}function lv(r){return Cn(r.x)/Cn(r.y)}function uv(r,e){return r.translate===e.translate&&r.scale===e.scale&&r.originPoint===e.originPoint}function ni(r){return[r("x"),r("y")]}function oT(r,e,n){let i="";const o=r.x.translate/e.x,l=r.y.translate/e.y,u=(n==null?void 0:n.z)||0;if((o||l||u)&&(i=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(i+=`scale(${1/e.x}, ${1/e.y}) `),n){const{transformPerspective:p,rotate:m,pathRotation:v,rotateX:x,rotateY:w,skewX:b,skewY:S}=n;p&&(i=`perspective(${p}px) ${i}`),m&&(i+=`rotate(${m}deg) `),v&&(i+=`rotate(${v}deg) `),x&&(i+=`rotateX(${x}deg) `),w&&(i+=`rotateY(${w}deg) `),b&&(i+=`skewX(${b}deg) `),S&&(i+=`skewY(${S}deg) `)}const c=r.x.scale*e.x,d=r.y.scale*e.y;return(c!==1||d!==1)&&(i+=`scale(${c}, ${d})`),i||"none"}const aT=nm.length,cv=r=>typeof r=="string"?parseFloat(r):r,fv=r=>typeof r=="number"||le.test(r);function lT(r,e,n,i,o,l){o?(r.opacity=qe(0,n.opacity??1,uT(i)),r.opacityExit=qe(e.opacity??1,0,cT(i))):l&&(r.opacity=qe(e.opacity??1,n.opacity??1,i));for(let u=0;u<aT;u++){const c=nm[u];let d=dv(e,c),p=dv(n,c);if(d===void 0&&p===void 0)continue;d||(d=0),p||(p=0),d===0||p===0||fv(d)===fv(p)?(r[c]=Math.max(qe(cv(d),cv(p),i),0),(ui.test(p)||ui.test(d))&&(r[c]+="%")):r[c]=p}(e.rotate||n.rotate)&&(r.rotate=qe(e.rotate||0,n.rotate||0,i))}function dv(r,e){return r[e]!==void 0?r[e]:r.borderRadius}const uT=lw(0,.5,Jx),cT=lw(.5,.95,Bn);function lw(r,e,n){return i=>i<r?0:i>e?1:n(Jo(r,e,i))}function fT(r,e,n){const i=Jt(r)?r:Ur(r);return i.start(Zp("",i,e,n)),i.animation}function Pl(r,e,n,i={passive:!0}){return r.addEventListener(e,n,i),()=>r.removeEventListener(e,n,i)}const dT=(r,e)=>r.depth-e.depth;class hT{constructor(){this.children=[],this.isDirty=!1}add(e){Dp(this.children,e),this.isDirty=!0}remove(e){Oc(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(dT),this.isDirty=!1,this.children.forEach(e)}}function pT(r,e){const n=Tn.now(),i=({timestamp:o})=>{const l=o-n;l>=e&&(Pr(i),r(l-e))};return We.setup(i,!0),()=>Pr(i)}function Tc(r){return Jt(r)?r.get():r}class mT{constructor(){this.members=[]}add(e){Dp(this.members,e);for(let n=this.members.length-1;n>=0;n--){const i=this.members[n];if(i===e||i===this.lead||i===this.prevLead)continue;const o=i.instance;(!o||o.isConnected===!1)&&!i.snapshot&&(Oc(this.members,i),i.unmount())}e.scheduleRender()}remove(e){if(Oc(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(e){var n;for(let i=this.members.indexOf(e)-1;i>=0;i--){const o=this.members[i];if(o.isPresent!==!1&&((n=o.instance)==null?void 0:n.isConnected)!==!1)return this.promote(o),!0}return!1}promote(e,n){var o;const i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.updateSnapshot(),e.scheduleRender();const{layoutDependency:l}=i.options,{layoutDependency:u}=e.options;(l===void 0||l!==u)&&(e.resumeFrom=i,n&&(i.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),(o=e.root)!=null&&o.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{var n,i,o,l,u;(i=(n=e.options).onExitComplete)==null||i.call(n),(u=(o=e.resumingFrom)==null?void 0:(l=o.options).onExitComplete)==null||u.call(l)})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){var e;(e=this.lead)!=null&&e.snapshot&&(this.lead.snapshot=void 0)}}const Cc={hasAnimatedSinceResize:!0,hasEverUpdated:!1},fh=["","X","Y","Z"],gT=1e3;let yT=0;function dh(r,e,n,i){const{latestValues:o}=e;o[r]&&(n[r]=o[r],e.setStaticValue(r,0),i&&(i[r]=0))}function uw(r){if(r.hasCheckedOptimisedAppear=!0,r.root===r)return;const{visualElement:e}=r.options;if(!e)return;const n=j1(e);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:o,layoutId:l}=r.options;window.MotionCancelOptimisedAnimation(n,"transform",We,!(o||l))}const{parent:i}=r;i&&!i.hasCheckedOptimisedAppear&&uw(i)}function cw({attachResizeListener:r,defaultParent:e,measureScroll:n,checkIsScrollRoot:i,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=yT++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(wT),this.nodes.forEach(TT),this.nodes.forEach(CT),this.nodes.forEach(_T)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new hT)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Op),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const d=this.eventHandlers.get(u);d&&d.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=im(u)&&!xE(u),this.instance=u;const{layoutId:c,layout:d,visualElement:p}=this.options;if(p&&!p.current&&p.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||c)&&(this.isLayoutDirty=!0),r){let m,v=0;const x=()=>this.root.updateBlockedByResize=!1;We.read(()=>{v=window.innerWidth}),r(u,()=>{const w=window.innerWidth;w!==v&&(v=w,this.root.updateBlockedByResize=!0,m&&m(),m=pT(x,250),Cc.hasAnimatedSinceResize&&(Cc.hasAnimatedSinceResize=!1,this.nodes.forEach(mv)))})}c&&this.root.registerSharedNode(c,this),this.options.animate!==!1&&p&&(c||d)&&this.addEventListener("didUpdate",({delta:m,hasLayoutChanged:v,hasRelativeLayoutChanged:x,layout:w})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const b=this.options.transition||p.getDefaultTransition()||LT,{onLayoutAnimationStart:S,onLayoutAnimationComplete:k}=p.getProps(),C=!this.targetLayout||!aw(this.targetLayout,w),j=!v&&x;if(this.options.layoutRoot||this.resumeFrom||j||v&&(C||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const N={...Jp(b,"layout"),onPlay:S,onComplete:k};(p.shouldReduceMotion||this.options.layoutRoot)&&(N.delay=0,N.type=!1),this.startAnimation(N),this.setAnimationOrigin(m,j,N.path)}else v||mv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=w})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Pr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(PT),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&uw(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const v=this.path[m];v.shouldResetTransform=!0,(typeof v.latestValues.x=="string"||typeof v.latestValues.y=="string")&&(v.isLayoutDirty=!0),v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const p=this.getTransformTemplate();this.prevTransformTemplateValue=p?p(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(bT),this.nodes.forEach(hv);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(pv);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(kT),this.nodes.forEach(ET),this.nodes.forEach(vT),this.nodes.forEach(xT)):this.nodes.forEach(pv),this.clearAllSnapshots();const c=Tn.now();Xt.delta=Yr(0,1e3/60,c-Xt.timestamp),Xt.timestamp=c,Xt.isProcessing=!0,rh.update.process(Xt),rh.preRender.process(Xt),rh.render.process(Xt),Xt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,ea.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(ST),this.sharedNodes.forEach(jT)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,We.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){We.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Cn(this.snapshot.measuredBox.x)&&!Cn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=Dt()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c&&this.instance){const d=i(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!ow(this.projectionDelta),d=this.getTransformTemplate(),p=d?d(this.latestValues,""):void 0,m=p!==this.prevTransformTemplateValue;u&&this.instance&&(c||Os(this.latestValues)||m)&&(o(this.instance,p),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let d=this.removeElementScroll(c);return u&&(d=this.removeTransform(d)),MT(d),{animationId:this.root.animationId,measuredBox:c,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var p;const{visualElement:u}=this.options;if(!u)return Dt();const c=u.measureViewportBox();if(!(((p=this.scroll)==null?void 0:p.wasRoot)||this.path.some(RT))){const{scroll:m}=this.root;m&&(si(c.x,m.offset.x),si(c.y,m.offset.y))}return c}removeElementScroll(u){var d;const c=Dt();if(Br(c,u),(d=this.scroll)!=null&&d.wasRoot)return c;for(let p=0;p<this.path.length;p++){const m=this.path[p],{scroll:v,options:x}=m;m!==this.root&&v&&x.layoutScroll&&(v.wasRoot&&Br(c,u),si(c.x,v.offset.x),si(c.y,v.offset.y))}return c}applyTransform(u,c=!1,d){var m,v;const p=d||Dt();Br(p,u);for(let x=0;x<this.path.length;x++){const w=this.path[x];!c&&w.options.layoutScroll&&w.scroll&&w!==w.root&&(si(p.x,-w.scroll.offset.x),si(p.y,-w.scroll.offset.y)),Os(w.latestValues)&&Ec(p,w.latestValues,(m=w.layout)==null?void 0:m.layoutBox)}return Os(this.latestValues)&&Ec(p,this.latestValues,(v=this.layout)==null?void 0:v.layoutBox),p}removeTransform(u){var d;const c=Dt();Br(c,u);for(let p=0;p<this.path.length;p++){const m=this.path[p];if(!Os(m.latestValues))continue;let v;m.instance&&(rp(m.latestValues)&&m.updateSnapshot(),v=Dt(),Br(v,m.measurePageBox())),iv(c,m.latestValues,(d=m.snapshot)==null?void 0:d.layoutBox,v)}return Os(this.latestValues)&&iv(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Xt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var w;const c=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=c.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=c.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=c.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==c;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(w=this.parent)!=null&&w.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:m,layoutId:v}=this.options;if(!this.layout||!(m||v))return;this.resolvedRelativeTargetAt=Xt.timestamp;const x=this.getClosestProjectingParent();x&&this.linkedParentVersion!==x.layoutVersion&&!x.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&x&&x.layout?this.createRelativeTarget(x,this.layout.layoutBox,x.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Dt(),this.targetWithTransforms=Dt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),tT(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Br(this.target,this.layout.layoutBox),G1(this.target,this.targetDelta)):Br(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&x&&!!x.resumingFrom==!!this.resumingFrom&&!x.options.layoutScroll&&x.target&&this.animationProgress!==1?this.createRelativeTarget(x,this.target,x.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||rp(this.parent.latestValues)||X1(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,c,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Dt(),this.relativeTargetOrigin=Dt(),Yc(this.relativeTargetOrigin,c,d,this.options.layoutAnchor||void 0),Br(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var b;const u=this.getLead(),c=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(b=this.parent)!=null&&b.isProjectionDirty)&&(d=!1),c&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===Xt.timestamp&&(d=!1),d)return;const{layout:p,layoutId:m}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||m))return;Br(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,x=this.treeScale.y;NE(this.layoutCorrected,this.treeScale,this.path,c),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=Dt());const{target:w}=u;if(!w){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Jy(this.prevProjectionDelta.x,this.projectionDelta.x),Jy(this.prevProjectionDelta.y,this.projectionDelta.y)),hl(this.projectionDelta,this.layoutCorrected,w,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==x||!uv(this.projectionDelta.x,this.prevProjectionDelta.x)||!uv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",w))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)==null||c.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Vo(),this.projectionDelta=Vo(),this.projectionDeltaWithTransform=Vo()}setAnimationOrigin(u,c=!1,d){const p=this.snapshot,m=p?p.latestValues:{},v={...this.latestValues},x=Vo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const w=Dt(),b=p?p.source:void 0,S=this.layout?this.layout.source:void 0,k=b!==S,C=this.getStack(),j=!C||C.members.length<=1,N=!!(k&&!j&&this.options.crossfade===!0&&!this.path.some(FT));this.animationProgress=0;let P;const A=d==null?void 0:d.interpolateProjection(u);this.mixTargetDelta=z=>{const R=z/1e3,I=A==null?void 0:A(R);I?(x.x.translate=I.x,x.x.scale=qe(u.x.scale,1,R),x.x.origin=u.x.origin,x.x.originPoint=u.x.originPoint,x.y.translate=I.y,x.y.scale=qe(u.y.scale,1,R),x.y.origin=u.y.origin,x.y.originPoint=u.y.originPoint):(gv(x.x,u.x,R),gv(x.y,u.y,R)),this.setTargetDelta(x),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Yc(w,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),NT(this.relativeTarget,this.relativeTargetOrigin,w,R),P&&sT(this.relativeTarget,P)&&(this.isProjectionDirty=!1),P||(P=Dt()),Br(P,this.relativeTarget)),k&&(this.animationValues=v,lT(v,m,this.latestValues,R,N,j)),I&&I.rotate!==void 0&&(this.animationValues||(this.animationValues=v),this.animationValues.pathRotation=I.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=R},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var c,d,p;this.notifyListeners("animationStart"),(c=this.currentAnimation)==null||c.stop(),(p=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||p.stop(),this.pendingAnimation&&(Pr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=We.update(()=>{Cc.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Ur(0)),this.motionValue.jump(0,!1),this.currentAnimation=fT(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),u.onUpdate&&u.onUpdate(m)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(gT),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:d,layout:p,latestValues:m}=u;if(!(!c||!d||!p)){if(this!==u&&this.layout&&p&&fw(this.options.animationType,this.layout.layoutBox,p.layoutBox)){d=this.target||Dt();const v=Cn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+v;const x=Cn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+x}Br(c,d),Ec(c,m),hl(this.projectionDeltaWithTransform,this.layoutCorrected,c,m)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new mT),this.sharedNodes.get(u).add(c);const p=c.options.initialPromotionConfig;c.promote({transition:p?p.transition:void 0,preserveFollowOpacity:p&&p.shouldPreserveFollowOpacity?p.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var c;const{layoutId:u}=this.options;return u?((c=this.getStack())==null?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:u}=this.options;return u?(c=this.getStack())==null?void 0:c.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:d}={}){const p=this.getStack();p&&p.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(c=!0),!c)return;const p={};d.z&&dh("z",u,p,this.animationValues);for(let m=0;m<fh.length;m++)dh(`rotate${fh[m]}`,u,p,this.animationValues),dh(`skew${fh[m]}`,u,p,this.animationValues);u.render();for(const m in p)u.setStaticValue(m,p[m]),this.animationValues&&(this.animationValues[m]=p[m]);u.scheduleRender()}applyProjectionStyles(u,c){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=Tc(c==null?void 0:c.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=Tc(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!Os(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const m=p.animationValues||p.latestValues;this.applyTransformsToTarget();let v=oT(this.projectionDeltaWithTransform,this.treeScale,m);d&&(v=d(m,v)),u.transform=v;const{x,y:w}=this.projectionDelta;u.transformOrigin=`${x.origin*100}% ${w.origin*100}% 0`,p.animationValues?u.opacity=p===this?m.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:m.opacityExit:u.opacity=p===this?m.opacity!==void 0?m.opacity:"":m.opacityExit!==void 0?m.opacityExit:0;for(const b in sp){if(m[b]===void 0)continue;const{correct:S,applyTo:k,isCSSVariable:C}=sp[b],j=v==="none"?m[b]:S(m[b],p);if(k){const N=k.length;for(let P=0;P<N;P++)u[k[P]]=j}else C?this.options.visualElement.renderState.vars[b]=j:u[b]=j}this.options.layoutId&&(u.pointerEvents=p===this?Tc(c==null?void 0:c.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)==null?void 0:c.stop()}),this.root.nodes.forEach(hv),this.root.sharedNodes.clear()}}}function vT(r){r.updateLayout()}function xT(r){var n;const e=((n=r.resumeFrom)==null?void 0:n.snapshot)||r.snapshot;if(r.isLead()&&r.layout&&e&&r.hasListeners("didUpdate")){const{layoutBox:i,measuredBox:o}=r.layout,{animationType:l}=r.options,u=e.source!==r.layout.source;if(l==="size")ni(v=>{const x=u?e.measuredBox[v]:e.layoutBox[v],w=Cn(x);x.min=i[v].min,x.max=x.min+w});else if(l==="x"||l==="y"){const v=l==="x"?"y":"x";op(u?e.measuredBox[v]:e.layoutBox[v],i[v])}else fw(l,e.layoutBox,i)&&ni(v=>{const x=u?e.measuredBox[v]:e.layoutBox[v],w=Cn(i[v]);x.max=x.min+w,r.relativeTarget&&!r.currentAnimation&&(r.isProjectionDirty=!0,r.relativeTarget[v].max=r.relativeTarget[v].min+w)});const c=Vo();hl(c,i,e.layoutBox);const d=Vo();u?hl(d,r.applyTransform(o,!0),e.measuredBox):hl(d,i,e.layoutBox);const p=!ow(c);let m=!1;if(!r.resumeFrom){const v=r.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:x,layout:w}=v;if(x&&w){const b=r.options.layoutAnchor||void 0,S=Dt();Yc(S,e.layoutBox,x.layoutBox,b);const k=Dt();Yc(k,i,w.layoutBox,b),aw(S,k)||(m=!0),v.options.layoutRoot&&(r.relativeTarget=k,r.relativeTargetOrigin=S,r.relativeParent=v)}}}r.notifyListeners("didUpdate",{layout:i,snapshot:e,delta:d,layoutDelta:c,hasLayoutChanged:p,hasRelativeLayoutChanged:m})}else if(r.isLead()){const{onExitComplete:i}=r.options;i&&i()}r.options.transition=void 0}function wT(r){r.parent&&(r.isProjecting()||(r.isProjectionDirty=r.parent.isProjectionDirty),r.isSharedProjectionDirty||(r.isSharedProjectionDirty=!!(r.isProjectionDirty||r.parent.isProjectionDirty||r.parent.isSharedProjectionDirty)),r.isTransformDirty||(r.isTransformDirty=r.parent.isTransformDirty))}function _T(r){r.isProjectionDirty=r.isSharedProjectionDirty=r.isTransformDirty=!1}function ST(r){r.clearSnapshot()}function hv(r){r.clearMeasurements()}function bT(r){r.isLayoutDirty=!0,r.updateLayout()}function pv(r){r.isLayoutDirty=!1}function kT(r){r.isAnimationBlocked&&r.layout&&!r.isLayoutDirty&&(r.snapshot=r.layout,r.isLayoutDirty=!0)}function ET(r){const{visualElement:e}=r.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),r.resetTransform()}function mv(r){r.finishAnimation(),r.targetDelta=r.relativeTarget=r.target=void 0,r.isProjectionDirty=!0}function TT(r){r.resolveTargetDelta()}function CT(r){r.calcProjection()}function PT(r){r.resetSkewAndRotation()}function jT(r){r.removeLeadSnapshot()}function gv(r,e,n){r.translate=qe(e.translate,0,n),r.scale=qe(e.scale,1,n),r.origin=e.origin,r.originPoint=e.originPoint}function yv(r,e,n,i){r.min=qe(e.min,n.min,i),r.max=qe(e.max,n.max,i)}function NT(r,e,n,i){yv(r.x,e.x,n.x,i),yv(r.y,e.y,n.y,i)}function FT(r){return r.animationValues&&r.animationValues.opacityExit!==void 0}const LT={duration:.45,ease:[.4,0,.1,1]},vv=r=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(r),xv=vv("applewebkit/")&&!vv("chrome/")?Math.round:Bn;function wv(r){r.min=xv(r.min),r.max=xv(r.max)}function MT(r){wv(r.x),wv(r.y)}function fw(r,e,n){return r==="position"||r==="preserve-aspect"&&!eT(lv(e),lv(n),.2)}function RT(r){var e;return r!==r.root&&((e=r.scroll)==null?void 0:e.wasRoot)}const AT=cw({attachResizeListener:(r,e)=>Pl(r,"resize",e),measureScroll:()=>{var r,e;return{x:document.documentElement.scrollLeft||((r=document.body)==null?void 0:r.scrollLeft)||0,y:document.documentElement.scrollTop||((e=document.body)==null?void 0:e.scrollTop)||0}},checkIsScrollRoot:()=>!0}),hh={current:void 0},dw=cw({measureScroll:r=>({x:r.scrollLeft,y:r.scrollTop}),defaultParent:()=>{if(!hh.current){const r=new AT({});r.mount(window),r.setOptions({layoutScroll:!0}),hh.current=r}return hh.current},resetTransform:(r,e)=>{r.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:r=>window.getComputedStyle(r).position==="fixed"}),ta=G.createContext({transformPagePoint:r=>r,isStatic:!1,reducedMotion:"never"});function _v(r,e){if(typeof r=="function")return r(e);r!=null&&(r.current=e)}function DT(...r){return e=>{let n=!1;const i=r.map(o=>{const l=_v(o,e);return!n&&typeof l=="function"&&(n=!0),l});if(n)return()=>{for(let o=0;o<i.length;o++){const l=i[o];typeof l=="function"?l():_v(r[o],null)}}}}function OT(...r){return G.useCallback(DT(...r),r)}class zT extends G.Component{getSnapshotBeforeUpdate(e){const n=this.props.childRef.current;if(dl(n)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const i=n.offsetParent,o=dl(i)&&i.offsetWidth||0,l=dl(i)&&i.offsetHeight||0,u=getComputedStyle(n),c=this.props.sizeRef.current;c.height=parseFloat(u.height),c.width=parseFloat(u.width),c.top=n.offsetTop,c.left=n.offsetLeft,c.right=o-c.width-c.left,c.bottom=l-c.height-c.top,c.direction=u.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function IT({children:r,isPresent:e,anchorX:n,anchorY:i,root:o,pop:l}){var x;const u=G.useId(),c=G.useRef(null),d=G.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:p}=G.useContext(ta),m=l!==!1?((x=r.props)==null?void 0:x.ref)??(r==null?void 0:r.ref):void 0,v=OT(c,m);return G.useInsertionEffect(()=>{const{width:w,height:b,top:S,left:k,right:C,bottom:j,direction:N}=d.current;if(e||l===!1||!c.current||!w||!b)return;const P=N==="rtl",A=n==="left"?P?`right: ${C}`:`left: ${k}`:P?`left: ${k}`:`right: ${C}`,z=i==="bottom"?`bottom: ${j}`:`top: ${S}`;c.current.dataset.motionPopId=u;const R=document.createElement("style");p&&(R.nonce=p);const I=o??document.head;return I.appendChild(R),R.sheet&&R.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${w}px !important;
            height: ${b}px !important;
            ${A}px !important;
            ${z}px !important;
          }
        `),()=>{var W;(W=c.current)==null||W.removeAttribute("data-motion-pop-id"),I.contains(R)&&I.removeChild(R)}},[e]),y.jsx(zT,{isPresent:e,childRef:c,sizeRef:d,pop:l,children:l===!1?r:G.cloneElement(r,{ref:v})})}const VT=({children:r,initial:e,isPresent:n,onExitComplete:i,custom:o,presenceAffectsLayout:l,mode:u,anchorX:c,anchorY:d,root:p})=>{const m=ji(BT),v=G.useId(),x=G.useRef(n),w=G.useRef(i);Vl(()=>{x.current=n,w.current=i});let b=!0,S=G.useMemo(()=>(b=!1,{id:v,initial:e,isPresent:n,custom:o,onExitComplete:k=>{m.set(k,!0);for(const C of m.values())if(!C)return;i&&i()},register:k=>(m.set(k,!1),()=>{var C;m.delete(k),!x.current&&!m.size&&((C=w.current)==null||C.call(w))})}),[n,m,i]);return l&&b&&(S={...S}),G.useMemo(()=>{m.forEach((k,C)=>m.set(C,!1))},[n]),G.useEffect(()=>{!n&&!m.size&&i&&i()},[n]),r=y.jsx(IT,{pop:u==="popLayout",isPresent:n,anchorX:c,anchorY:d,root:p,children:r}),y.jsx(uf.Provider,{value:S,children:r})};function BT(){return new Map}function hw(r=!0){const e=G.useContext(uf);if(e===null)return[!0,null];const{isPresent:n,onExitComplete:i,register:o}=e,l=G.useId();G.useEffect(()=>{if(r)return o(l)},[r]);const u=G.useCallback(()=>r&&i&&i(l),[l,i,r]);return!n&&i?[!1,u]:[!0]}const Ju=r=>r.key||"";function Sv(r){const e=[];return G.Children.forEach(r,n=>{G.isValidElement(n)&&e.push(n)}),e}const Za=({children:r,custom:e,initial:n=!0,onExitComplete:i,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1,anchorX:c="left",anchorY:d="top",root:p})=>{const[m,v]=hw(u),x=G.useMemo(()=>Sv(r),[r]),w=u&&!m?[]:x.map(Ju),b=G.useRef(!0),S=G.useRef(x),k=ji(()=>new Map),C=G.useRef(new Set),[j,N]=G.useState(x),[P,A]=G.useState(x);Vl(()=>{b.current=!1,S.current=x;for(let I=0;I<P.length;I++){const W=Ju(P[I]);w.includes(W)?(k.delete(W),C.current.delete(W)):k.get(W)!==!0&&k.set(W,!1)}},[P,w.length,w.join("-")]);const z=[];if(x!==j){let I=[...x];for(let W=0;W<P.length;W++){const O=P[W],Z=Ju(O);w.includes(Z)||(I.splice(W,0,O),z.push(O))}return l==="wait"&&z.length&&(I=z),A(Sv(I)),N(x),null}const{forceRender:R}=G.useContext(Ap);return y.jsx(y.Fragment,{children:P.map(I=>{const W=Ju(I),O=u&&!m?!1:x===P||w.includes(W),Z=()=>{if(C.current.has(W))return;if(k.has(W))C.current.add(W),k.set(W,!0);else return;let Y=!0;k.forEach(he=>{he||(Y=!1)}),Y&&(R==null||R(),A(S.current),u&&(v==null||v()),i&&i())};return y.jsx(VT,{isPresent:O,initial:!b.current||n?void 0:!1,custom:e,presenceAffectsLayout:o,mode:l,root:p,onExitComplete:O?void 0:Z,anchorX:c,anchorY:d,children:I},W)})})},pw=G.createContext({strict:!1}),bv={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let kv=!1;function WT(){if(kv)return;const r={};for(const e in bv)r[e]={isEnabled:n=>bv[e].some(i=>!!n[i])};U1(r),kv=!0}function mw(){return WT(),TE()}function HT(r){const e=mw();for(const n in r)e[n]={...e[n],...r[n]};U1(e)}const UT=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Xc(r){return r.startsWith("while")||r.startsWith("drag")&&r!=="draggable"||r.startsWith("layout")||r.startsWith("onTap")||r.startsWith("onPan")||r.startsWith("onLayout")||UT.has(r)}let gw=r=>!Xc(r);function yw(r){typeof r=="function"&&(gw=e=>e.startsWith("on")?!Xc(e):r(e))}try{yw(require("@emotion/is-prop-valid").default)}catch{}function $T(r,e,n){const i={};for(const o in r)o==="values"&&typeof r.values=="object"||Jt(r[o])||(gw(o)||n===!0&&Xc(o)||!e&&!Xc(o)||r.draggable&&o.startsWith("onDrag"))&&(i[o]=r[o]);return i}function YT({children:r,isValidProp:e,...n}){e&&yw(e);const i=G.useContext(ta);n={...i,...n},n.transition=Qp(n.transition,i.transition),n.isStatic=ji(()=>n.isStatic);const o=G.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations]);return y.jsx(ta.Provider,{value:o,children:r})}const pf=G.createContext({});function XT(r,e){if(hf(r)){const{initial:n,animate:i}=r;return{initial:n===!1||Cl(n)?n:void 0,animate:Cl(i)?i:void 0}}return r.inherit!==!1?e:{}}function GT(r){const{initial:e,animate:n}=XT(r,G.useContext(pf));return G.useMemo(()=>({initial:e,animate:n}),[Ev(e),Ev(n)])}function Ev(r){return Array.isArray(r)?r.join(" "):r}const cm=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function vw(r,e,n){for(const i in e)!Jt(e[i])&&!Q1(i,n)&&(r[i]=e[i])}function KT({transformTemplate:r},e){return G.useMemo(()=>{const n=cm();return lm(n,e,r),Object.assign({},n.vars,n.style)},[e])}function qT(r,e){const n=r.style||{},i={};return vw(i,n,r),Object.assign(i,KT(r,e)),i}function QT(r,e){const n={},i=qT(r,e);return r.drag&&r.dragListener!==!1&&(n.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=r.drag===!0?"none":`pan-${r.drag==="x"?"y":"x"}`),r.tabIndex===void 0&&(r.onTap||r.onTapStart||r.whileTap)&&(n.tabIndex=0),n.style=i,n}const xw=()=>({...cm(),attrs:{}});function JT(r,e,n,i){const o=G.useMemo(()=>{const l=xw();return J1(l,e,ew(i),r.transformTemplate,r.style),{...l.attrs,style:{...l.style}}},[e]);if(r.style){const l={};vw(l,r.style,r),o.style={...l,...o.style}}return o}const ZT=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function fm(r){return typeof r!="string"||r.includes("-")?!1:!!(ZT.indexOf(r)>-1||/[A-Z]/u.test(r))}function eC(r,e,n,{latestValues:i},o,l=!1,u){const d=(u??fm(r)?JT:QT)(e,i,o,r),p=$T(e,typeof r=="string",l),m=r!==G.Fragment?{...p,...d,ref:n}:{},{children:v}=e,x=G.useMemo(()=>Jt(v)?v.get():v,[v]);return G.createElement(r,{...m,children:x})}function tC({scrapeMotionValuesFromProps:r,createRenderState:e},n,i,o){return{latestValues:nC(n,i,o,r),renderState:e()}}function nC(r,e,n,i){const o={},l=i(r,{});for(const x in l)o[x]=Tc(l[x]);let{initial:u,animate:c}=r;const d=hf(r),p=W1(r);e&&p&&!d&&r.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let m=n?n.initial===!1:!1;m=m||u===!1;const v=m?c:u;if(v&&typeof v!="boolean"&&!df(v)){const x=Array.isArray(v)?v:[v];for(let w=0;w<x.length;w++){const b=em(r,x[w]);if(b){const{transitionEnd:S,transition:k,...C}=b;for(const j in C){let N=C[j];if(Array.isArray(N)){const P=m?N.length-1:0;N=N[P]}N!==null&&(o[j]=N)}for(const j in S)o[j]=S[j]}}}return o}const ww=r=>(e,n)=>{const i=G.useContext(pf),o=G.useContext(uf),l=()=>tC(r,e,i,o);return n?l():ji(l)},rC=ww({scrapeMotionValuesFromProps:um,createRenderState:cm}),iC=ww({scrapeMotionValuesFromProps:tw,createRenderState:xw}),sC=Symbol.for("motionComponentSymbol");function oC(r,e,n){const i=G.useRef(n);G.useInsertionEffect(()=>{i.current=n});const o=G.useRef(null);return G.useCallback(l=>{var c;l&&((c=r.onMount)==null||c.call(r,l)),e&&(l?e.mount(l):e.unmount());const u=i.current;if(typeof u=="function")if(l){const d=u(l);typeof d=="function"&&(o.current=d)}else o.current?(o.current(),o.current=null):u(l);else u&&(u.current=l)},[e])}const _w=G.createContext({});function Ao(r){return r&&typeof r=="object"&&Object.prototype.hasOwnProperty.call(r,"current")}function aC(r,e,n,i,o,l){var N,P;const{visualElement:u}=G.useContext(pf),c=G.useContext(pw),d=G.useContext(uf),p=G.useContext(ta),m=p.reducedMotion,v=p.skipAnimations,x=G.useRef(null),w=G.useRef(!1);i=i||c.renderer,!x.current&&i&&(x.current=i(r,{visualState:e,parent:u,props:n,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m,skipAnimations:v,isSVG:l}),w.current&&x.current&&(x.current.manuallyAnimateOnMount=!0));const b=x.current,S=G.useContext(_w);b&&!b.projection&&o&&(b.type==="html"||b.type==="svg")&&lC(x.current,n,o,S);const k=G.useRef(!1);G.useInsertionEffect(()=>{b&&k.current&&b.update(n,d)});const C=n[P1],j=G.useRef(!!C&&typeof window<"u"&&!((N=window.MotionHandoffIsComplete)!=null&&N.call(window,C))&&((P=window.MotionHasOptimisedAnimation)==null?void 0:P.call(window,C)));return Vl(()=>{w.current=!0,b&&(k.current=!0,window.MotionIsMounted=!0,b.updateFeatures(),b.scheduleRenderMicrotask(),j.current&&b.animationState&&b.animationState.animateChanges())}),G.useEffect(()=>{b&&(!j.current&&b.animationState&&b.animationState.animateChanges(),j.current&&(queueMicrotask(()=>{var A;(A=window.MotionHandoffMarkAsComplete)==null||A.call(window,C)}),j.current=!1),b.enteringChildren=void 0)}),b}function lC(r,e,n,i){const{layoutId:o,layout:l,drag:u,dragConstraints:c,layoutScroll:d,layoutRoot:p,layoutAnchor:m,layoutCrossfade:v}=e;r.projection=new n(r.latestValues,e["data-framer-portal-id"]?void 0:Sw(r.parent)),r.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||c&&Ao(c),visualElement:r,animationType:typeof l=="string"?l:"both",initialPromotionConfig:i,crossfade:v,layoutScroll:d,layoutRoot:p,layoutAnchor:m})}function Sw(r){if(r)return r.options.allowProjection!==!1?r.projection:Sw(r.parent)}function ph(r,{forwardMotionProps:e=!1,type:n}={},i,o){i&&HT(i);const l=n?n==="svg":fm(r),u=l?iC:rC;function c(p,m){let v;const x={...G.useContext(ta),...p,layoutId:uC(p)},{isStatic:w}=x,b=GT(p),S=u(p,w);if(!w&&typeof window<"u"){cC();const k=fC(x);v=k.MeasureLayout,b.visualElement=aC(r,S,x,o,k.ProjectionNode,l)}return y.jsxs(pf.Provider,{value:b,children:[v&&b.visualElement?y.jsx(v,{visualElement:b.visualElement,...x}):null,eC(r,p,oC(S,b.visualElement,m),S,w,e,l)]})}c.displayName=`motion.${typeof r=="string"?r:`create(${r.displayName??r.name??""})`}`;const d=G.forwardRef(c);return d[sC]=r,d}function uC({layoutId:r}){const e=G.useContext(Ap).id;return e&&r!==void 0?e+"-"+r:r}function cC(r,e){G.useContext(pw).strict}function fC(r){const e=mw(),{drag:n,layout:i}=e;if(!n&&!i)return{};const o={...n,...i};return{MeasureLayout:n!=null&&n.isEnabled(r)||i!=null&&i.isEnabled(r)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}function dC(r,e){if(typeof Proxy>"u")return ph;const n=new Map,i=(l,u)=>ph(l,u,r,e),o=(l,u)=>i(l,u);return new Proxy(o,{get:(l,u)=>u==="create"?i:(n.has(u)||n.set(u,ph(u,void 0,r,e)),n.get(u))})}const hC=(r,e)=>e.isSVG??fm(r)?new HE(e):new OE(e,{allowProjection:r!==G.Fragment});class pC extends ys{constructor(e){super(e),e.animationState||(e.animationState=GE(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();df(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:n}=this.node.prevProps||{};e!==n&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}}let mC=0;class gC extends ys{constructor(){super(...arguments),this.id=mC++,this.isExitComplete=!1}update(){var l;if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:n}=this.node.presenceContext,{isPresent:i}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===i)return;if(e&&i===!1){if(this.isExitComplete){const{initial:u,custom:c}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const d=Xs(this.node,u,c);if(d){const{transition:p,transitionEnd:m,...v}=d;for(const x in v)(l=this.node.getValue(x))==null||l.jump(v[x])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const o=this.node.animationState.setActive("exit",!e);n&&!e&&o.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:e,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),e&&(this.unmount=e(this.id))}unmount(){}}const yC={animation:{Feature:pC},exit:{Feature:gC}};function Ul(r){return{point:{x:r.pageX,y:r.pageY}}}const vC=r=>e=>rm(e)&&r(e,Ul(e));function pl(r,e,n,i){return Pl(r,e,vC(n),i)}const bw=({current:r})=>r?r.ownerDocument.defaultView:null,Tv=(r,e)=>Math.abs(r-e);function xC(r,e){const n=Tv(r.x,e.x),i=Tv(r.y,e.y);return Math.sqrt(n**2+i**2)}const Cv=new Set(["auto","scroll"]);class kw{constructor(e,n,{transformPagePoint:i,contextWindow:o=window,dragSnapToOrigin:l=!1,distanceThreshold:u=3,element:c}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=b=>{this.handleScroll(b.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Zu(this.lastRawMoveEventInfo,this.transformPagePoint));const b=mh(this.lastMoveEventInfo,this.history),S=this.startEvent!==null,k=xC(b.offset,{x:0,y:0})>=this.distanceThreshold;if(!S&&!k)return;const{point:C}=b,{timestamp:j}=Xt;this.history.push({...C,timestamp:j});const{onStart:N,onMove:P}=this.handlers;S||(N&&N(this.lastMoveEvent,b),this.startEvent=this.lastMoveEvent),P&&P(this.lastMoveEvent,b)},this.handlePointerMove=(b,S)=>{this.lastMoveEvent=b,this.lastRawMoveEventInfo=S,this.lastMoveEventInfo=Zu(S,this.transformPagePoint),We.update(this.updatePoint,!0)},this.handlePointerUp=(b,S)=>{this.end();const{onEnd:k,onSessionEnd:C,resumeAnimation:j}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&j&&j(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const N=mh(b.type==="pointercancel"?this.lastMoveEventInfo:Zu(S,this.transformPagePoint),this.history);this.startEvent&&k&&k(b,N),C&&C(b,N)},!rm(e))return;this.dragSnapToOrigin=l,this.handlers=n,this.transformPagePoint=i,this.distanceThreshold=u,this.contextWindow=o||window;const d=Ul(e),p=Zu(d,this.transformPagePoint),{point:m}=p,{timestamp:v}=Xt;this.history=[{...m,timestamp:v}];const{onSessionStart:x}=n;x&&x(e,mh(p,this.history));const w={passive:!0,capture:!0};this.removeListeners=Bl(pl(this.contextWindow,"pointermove",this.handlePointerMove,w),pl(this.contextWindow,"pointerup",this.handlePointerUp,w),pl(this.contextWindow,"pointercancel",this.handlePointerUp,w)),c&&this.startScrollTracking(c)}startScrollTracking(e){let n=e.parentElement;for(;n;){const i=getComputedStyle(n);(Cv.has(i.overflowX)||Cv.has(i.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){const n=this.scrollPositions.get(e);if(!n)return;const i=e===window,o=i?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},l={x:o.x-n.x,y:o.y-n.y};l.x===0&&l.y===0||(i?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=l.x,this.lastMoveEventInfo.point.y+=l.y):this.history.length>0&&(this.history[0].x-=l.x,this.history[0].y-=l.y),this.scrollPositions.set(e,o),We.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Pr(this.updatePoint)}}function Zu(r,e){return e?{point:e(r.point)}:r}function Pv(r,e){return{x:r.x-e.x,y:r.y-e.y}}function mh({point:r},e){return{point:r,delta:Pv(r,Ew(e)),offset:Pv(r,wC(e)),velocity:_C(e,.1)}}function wC(r){return r[0]}function Ew(r){return r[r.length-1]}function _C(r,e){if(r.length<2)return{x:0,y:0};let n=r.length-1,i=null;const o=Ew(r);for(;n>=0&&(i=r[n],!(o.timestamp-i.timestamp>lr(e)));)n--;if(!i)return{x:0,y:0};i===r[0]&&r.length>2&&o.timestamp-i.timestamp>lr(e)*2&&(i=r[1]);const l=kr(o.timestamp-i.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-i.x)/l,y:(o.y-i.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function SC(r,{min:e,max:n},i){return e!==void 0&&r<e?r=i?qe(e,r,i.min):Math.max(r,e):n!==void 0&&r>n&&(r=i?qe(n,r,i.max):Math.min(r,n)),r}function jv(r,e,n){return{min:e!==void 0?r.min+e:void 0,max:n!==void 0?r.max+n-(r.max-r.min):void 0}}function bC(r,{top:e,left:n,bottom:i,right:o}){return{x:jv(r.x,n,o),y:jv(r.y,e,i)}}function Nv(r,e){let n=e.min-r.min,i=e.max-r.max;return e.max-e.min<r.max-r.min&&([n,i]=[i,n]),{min:n,max:i}}function kC(r,e){return{x:Nv(r.x,e.x),y:Nv(r.y,e.y)}}function EC(r,e){let n=.5;const i=Cn(r),o=Cn(e);return o>i?n=Jo(e.min,e.max-i,r.min):i>o&&(n=Jo(r.min,r.max-o,e.min)),Yr(0,1,n)}function TC(r,e){const n={};return e.min!==void 0&&(n.min=e.min-r.min),e.max!==void 0&&(n.max=e.max-r.min),n}const ap=.35;function CC(r=ap){return r===!1?r=0:r===!0&&(r=ap),{x:Fv(r,"left","right"),y:Fv(r,"top","bottom")}}function Fv(r,e,n){return{min:Lv(r,e),max:Lv(r,n)}}function Lv(r,e){return typeof r=="number"?r:r[e]||0}const PC=new WeakMap;class jC{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Dt(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:n=!1,distanceThreshold:i}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const l=v=>{n&&this.snapToCursor(Ul(v).point),this.stopAnimation()},u=(v,x)=>{const{drag:w,dragPropagation:b,onDragStart:S}=this.getProps();if(w&&!b&&(this.openDragLock&&this.openDragLock(),this.openDragLock=nE(w),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=x,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ni(C=>{let j=this.getAxisMotionValue(C).get()||0;if(ui.test(j)){const{projection:N}=this.visualElement;if(N&&N.layout){const P=N.layout.layoutBox[C];P&&(j=Cn(P)*(parseFloat(j)/100))}}this.originPoint[C]=j}),S&&We.update(()=>S(v,x),!1,!0),Qh(this.visualElement,"transform");const{animationState:k}=this.visualElement;k&&k.setActive("whileDrag",!0)},c=(v,x)=>{this.latestPointerEvent=v,this.latestPanInfo=x;const{dragPropagation:w,dragDirectionLock:b,onDirectionLock:S,onDrag:k}=this.getProps();if(!w&&!this.openDragLock)return;const{offset:C}=x;if(b&&this.currentDirection===null){this.currentDirection=FC(C),this.currentDirection!==null&&S&&S(this.currentDirection);return}this.updateAxis("x",x.point,C),this.updateAxis("y",x.point,C),this.visualElement.render(),k&&We.update(()=>k(v,x),!1,!0)},d=(v,x)=>{this.latestPointerEvent=v,this.latestPanInfo=x,this.stop(v,x),this.latestPointerEvent=null,this.latestPanInfo=null},p=()=>{const{dragSnapToOrigin:v}=this.getProps();(v||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:m}=this.getProps();this.panSession=new kw(e,{onSessionStart:l,onStart:u,onMove:c,onSessionEnd:d,resumeAnimation:p},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:m,distanceThreshold:i,contextWindow:bw(this.visualElement),element:this.visualElement.current})}stop(e,n){const i=e||this.latestPointerEvent,o=n||this.latestPanInfo,l=this.isDragging;if(this.cancel(),!l||!o||!i)return;const{velocity:u}=o;this.startAnimation(u);const{onDragEnd:c}=this.getProps();c&&We.postRender(()=>c(i,o))}cancel(){this.isDragging=!1;const{projection:e,animationState:n}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:i}=this.getProps();!i&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,n,i){const{drag:o}=this.getProps();if(!i||!ec(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+i[e];this.constraints&&this.constraints[e]&&(u=SC(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var l;const{dragConstraints:e,dragElastic:n}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(l=this.visualElement.projection)==null?void 0:l.layout,o=this.constraints;e&&Ao(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&i?this.constraints=bC(i.layoutBox,e):this.constraints=!1,this.elastic=CC(n),o!==this.constraints&&!Ao(e)&&i&&this.constraints&&!this.hasMutatedConstraints&&ni(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=TC(i.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:n}=this.getProps();if(!e||!Ao(e))return!1;const i=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;o.root&&(o.root.scroll=void 0,o.root.updateScroll());const l=FE(i,o.root,this.visualElement.getTransformPagePoint());let u=kC(o.layout.layoutBox,l);if(n){const c=n(PE(u));this.hasMutatedConstraints=!!c,c&&(u=Y1(c))}return u}startAnimation(e){const{drag:n,dragMomentum:i,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),d=this.constraints||{},p=ni(m=>{if(!ec(m,n,this.currentDirection))return;let v=d&&d[m]||{};(u===!0||u===m)&&(v={min:0,max:0});const x=o?200:1e6,w=o?40:1e7,b={type:"inertia",velocity:i?e[m]:0,bounceStiffness:x,bounceDamping:w,timeConstant:750,restDelta:1,restSpeed:10,...l,...v};return this.startAxisValueAnimation(m,b)});return Promise.all(p).then(c)}startAxisValueAnimation(e,n){const i=this.getAxisMotionValue(e);return Qh(this.visualElement,e),i.start(Zp(e,i,0,n,this.visualElement,!1))}stopAnimation(){ni(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){const n=`_drag${e.toUpperCase()}`,o=this.visualElement.getProps()[n];return o||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){ni(n=>{const{drag:i}=this.getProps();if(!ec(n,i,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(n);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[n],d=l.get()||0;l.set(e[n]-qe(u,c,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!Ao(n)||!i||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};ni(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const d=c.get();o[u]=EC({min:d,max:d},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.constraints=!1,this.resolveConstraints(),ni(u=>{if(!ec(u,e,null))return;const c=this.getAxisMotionValue(u),{min:d,max:p}=this.constraints[u];c.set(qe(d,p,o[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;PC.set(this.visualElement,this);const e=this.visualElement.current,n=pl(e,"pointerdown",p=>{const{drag:m,dragListener:v=!0}=this.getProps(),x=p.target,w=x!==e&&lE(x);m&&v&&!w&&this.start(p)});let i;const o=()=>{const{dragConstraints:p}=this.getProps();Ao(p)&&p.current&&(this.constraints=this.resolveRefConstraints(),i||(i=NC(e,p.current,()=>this.scalePositionWithinConstraints())))},{projection:l}=this.visualElement,u=l.addEventListener("measure",o);l&&!l.layout&&(l.root&&l.root.updateScroll(),l.updateLayout()),We.read(o);const c=Pl(window,"resize",()=>this.scalePositionWithinConstraints()),d=l.addEventListener("didUpdate",(({delta:p,hasLayoutChanged:m})=>{this.isDragging&&m&&(ni(v=>{const x=this.getAxisMotionValue(v);x&&(this.originPoint[v]+=p[v].translate,x.set(x.get()+p[v].translate))}),this.visualElement.render())}));return()=>{c(),n(),u(),d&&d(),i&&i()}}getProps(){const e=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:i=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=ap,dragMomentum:c=!0}=e;return{...e,drag:n,dragDirectionLock:i,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:c}}}function Mv(r){let e=!0;return()=>{if(e){e=!1;return}r()}}function NC(r,e,n){const i=np(r,Mv(n)),o=np(e,Mv(n));return()=>{i(),o()}}function ec(r,e,n){return(e===!0||e===r)&&(n===null||n===r)}function FC(r,e=10){let n=null;return Math.abs(r.y)>e?n="y":Math.abs(r.x)>e&&(n="x"),n}class LC extends ys{constructor(e){super(e),this.removeGroupControls=Bn,this.removeListeners=Bn,this.controls=new jC(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Bn}update(){const{dragControls:e}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};e!==n&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const gh=r=>(e,n)=>{r&&We.update(()=>r(e,n),!1,!0)};class MC extends ys{constructor(){super(...arguments),this.removePointerDownListener=Bn}onPointerDown(e){this.session=new kw(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:bw(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:n,onPan:i,onPanEnd:o}=this.node.getProps();return{onSessionStart:gh(e),onStart:gh(n),onMove:gh(i),onEnd:(l,u)=>{delete this.session,o&&We.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=pl(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let yh=!1;class RC extends G.Component{componentDidMount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i,layoutId:o}=this.props,{projection:l}=e;l&&(n.group&&n.group.add(l),i&&i.register&&o&&i.register(l),yh&&l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Cc.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:n,visualElement:i,drag:o,isPresent:l}=this.props,{projection:u}=i;return u&&(u.isPresent=l,e.layoutDependency!==n&&u.setOptions({...u.options,layoutDependency:n}),yh=!0,o||e.layoutDependency!==n||n===void 0||e.isPresent!==l?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||We.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:e,layoutAnchor:n}=this.props,{projection:i}=e;i&&(i.options.layoutAnchor=n,i.root.didUpdate(),ea.postRender(()=>{!i.currentAnimation&&i.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i}=this.props,{projection:o}=e;yh=!0,o&&(o.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(o),i&&i.deregister&&i.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function Tw(r){const[e,n]=hw(),i=G.useContext(Ap);return y.jsx(RC,{...r,layoutGroup:i,switchLayoutGroup:G.useContext(_w),isPresent:e,safeToRemove:n})}const AC={pan:{Feature:MC},drag:{Feature:LC,ProjectionNode:dw,MeasureLayout:Tw}};function Rv(r,e,n){const{props:i}=r;r.animationState&&i.whileHover&&r.animationState.setActive("whileHover",n==="Start");const o="onHover"+n,l=i[o];l&&We.postRender(()=>l(e,Ul(e)))}class DC extends ys{mount(){const{current:e}=this.node;e&&(this.unmount=iE(e,(n,i)=>(Rv(this.node,i,"Start"),o=>Rv(this.node,o,"End"))))}unmount(){}}class OC extends ys{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Bl(Pl(this.node.current,"focus",()=>this.onFocus()),Pl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Av(r,e,n){const{props:i}=r;if(r.current instanceof HTMLButtonElement&&r.current.disabled)return;r.animationState&&i.whileTap&&r.animationState.setActive("whileTap",n==="Start");const o="onTap"+(n==="End"?"":n),l=i[o];l&&We.postRender(()=>l(e,Ul(e)))}class zC extends ys{mount(){const{current:e}=this.node;if(!e)return;const{globalTapTarget:n,propagate:i}=this.node.props;this.unmount=cE(e,(o,l)=>(Av(this.node,l,"Start"),(u,{success:c})=>Av(this.node,u,c?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:(i==null?void 0:i.tap)===!1})}unmount(){}}const lp=new WeakMap,vh=new WeakMap,IC=r=>{const e=lp.get(r.target);e&&e(r)},VC=r=>{r.forEach(IC)};function BC({root:r,...e}){const n=r||document;vh.has(n)||vh.set(n,{});const i=vh.get(n),o=JSON.stringify(e);return i[o]||(i[o]=new IntersectionObserver(VC,{root:r,...e})),i[o]}function WC(r,e,n){const i=BC(e);return lp.set(r,n),i.observe(r),()=>{lp.delete(r),i.unobserve(r)}}const HC={some:0,all:1};class UC extends ys{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:e={}}=this.node.getProps(),{root:n,margin:i,amount:o="some",once:l}=e,u={root:n?n.current:void 0,rootMargin:i,threshold:typeof o=="number"?o:HC[o]},c=p=>{const{isIntersecting:m}=p;if(this.isInView===m||(this.isInView=m,l&&!m&&this.hasEnteredView))return;m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);const{onViewportEnter:v,onViewportLeave:x}=this.node.getProps(),w=m?v:x;w&&w(p)};this.stopObserver=WC(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:n}=this.node;["amount","margin","root"].some($C(e,n))&&this.startObserver()}unmount(){var e;(e=this.stopObserver)==null||e.call(this),this.hasEnteredView=!1,this.isInView=!1}}function $C({viewport:r={}},{viewport:e={}}={}){return n=>r[n]!==e[n]}const YC={inView:{Feature:UC},tap:{Feature:zC},focus:{Feature:OC},hover:{Feature:DC}},XC={layout:{ProjectionNode:dw,MeasureLayout:Tw}},GC={...yC,...YC,...AC,...XC},kt=dC(GC,hC);function KC(r,e,n){G.useInsertionEffect(()=>r.on(e,n),[r,e,n])}function Gc(r){return typeof window>"u"?!1:r?v1():qp()}const qC=50,Dv=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),QC=()=>({time:0,x:Dv(),y:Dv()}),JC={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function Ov(r,e,n,i){const o=n[e],{length:l,position:u}=JC[e],c=o.current,d=n.time;o.current=Math.abs(r[`scroll${u}`]),o.scrollLength=r[`scroll${l}`]-r[`client${l}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=Jo(0,o.scrollLength,o.current);const p=i-d;o.velocity=p>qC?0:zp(o.current-c,p)}function ZC(r,e,n){Ov(r,"x",e,n),Ov(r,"y",e,n),e.time=n}function e3(r,e){const n={x:0,y:0};let i=r;for(;i&&i!==e;)if(dl(i))n.x+=i.offsetLeft,n.y+=i.offsetTop,i=i.offsetParent;else if(i.tagName==="svg"){const o=i.getBoundingClientRect();i=i.parentElement;const l=i.getBoundingClientRect();n.x+=o.left-l.left,n.y+=o.top-l.top}else if(i instanceof SVGGraphicsElement){const{x:o,y:l}=i.getBBox();n.x+=o,n.y+=l;let u=null,c=i.parentNode;for(;!u;)c.tagName==="svg"&&(u=c),c=i.parentNode;i=u}else break;return n}const up={start:0,center:.5,end:1};function zv(r,e,n=0){let i=0;if(r in up&&(r=up[r]),typeof r=="string"){const o=parseFloat(r);r.endsWith("px")?i=o:r.endsWith("%")?r=o/100:r.endsWith("vw")?i=o/100*document.documentElement.clientWidth:r.endsWith("vh")?i=o/100*document.documentElement.clientHeight:r=o}return typeof r=="number"&&(i=e*r),n+i}const t3=[0,0];function n3(r,e,n,i){let o=Array.isArray(r)?r:t3,l=0,u=0;return typeof r=="number"?o=[r,r]:typeof r=="string"&&(r=r.trim(),r.includes(" ")?o=r.split(" "):o=[r,up[r]?r:"0"]),l=zv(o[0],n,i),u=zv(o[1],e),l-u}const el={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},r3={x:0,y:0};function i3(r){return"getBBox"in r&&r.tagName!=="svg"?r.getBBox():{width:r.clientWidth,height:r.clientHeight}}function s3(r,e,n){const{offset:i=el.All}=n,{target:o=r,axis:l="y"}=n,u=l==="y"?"height":"width",c=o!==r?e3(o,r):r3,d=o===r?{width:r.scrollWidth,height:r.scrollHeight}:i3(o),p={width:r.clientWidth,height:r.clientHeight};e[l].offset.length=0;let m=!e[l].interpolate;const v=i.length;for(let x=0;x<v;x++){const w=n3(i[x],p[u],d[u],c[l]);!m&&w!==e[l].interpolatorOffsets[x]&&(m=!0),e[l].offset[x]=w}m&&(e[l].interpolate=Yp(e[l].offset,h1(i),{clamp:!1}),e[l].interpolatorOffsets=[...e[l].offset]),e[l].progress=Yr(0,1,e[l].interpolate(e[l].current))}function o3(r,e=r,n){if(n.x.targetOffset=0,n.y.targetOffset=0,e!==r){let i=e;for(;i&&i!==r;)n.x.targetOffset+=i.offsetLeft,n.y.targetOffset+=i.offsetTop,i=i.offsetParent}n.x.targetLength=e===r?e.scrollWidth:e.clientWidth,n.y.targetLength=e===r?e.scrollHeight:e.clientHeight,n.x.containerLength=r.clientWidth,n.y.containerLength=r.clientHeight}function a3(r,e,n,i={}){return{measure:o=>{o3(r,i.target,n),ZC(r,n,o),(i.offset||i.target)&&s3(r,n,i)},notify:()=>e(n)}}const No=new WeakMap,Iv=new WeakMap,xh=new WeakMap,Vv=new WeakMap,tc=new WeakMap,Bv=r=>r===document.scrollingElement?window:r;function Cw(r,{container:e=document.scrollingElement,trackContentSize:n=!1,...i}={}){if(!e)return Bn;let o=xh.get(e);o||(o=new Set,xh.set(e,o));const l=QC(),u=a3(e,r,l,i);if(o.add(u),!No.has(e)){const d=()=>{for(const x of o)x.measure(Xt.timestamp);We.preUpdate(p)},p=()=>{for(const x of o)x.notify()},m=()=>We.read(d);No.set(e,m);const v=Bv(e);window.addEventListener("resize",m),e!==document.documentElement&&Iv.set(e,np(e,m)),v.addEventListener("scroll",m),m()}if(n&&!tc.has(e)){const d=No.get(e),p={width:e.scrollWidth,height:e.scrollHeight};Vv.set(e,p);const m=()=>{const x=e.scrollWidth,w=e.scrollHeight;(p.width!==x||p.height!==w)&&(d(),p.width=x,p.height=w)},v=We.read(m,!0);tc.set(e,v)}const c=No.get(e);return We.read(c,!1,!0),()=>{var v;Pr(c);const d=xh.get(e);if(!d||(d.delete(u),d.size))return;const p=No.get(e);No.delete(e),p&&(Bv(e).removeEventListener("scroll",p),(v=Iv.get(e))==null||v(),window.removeEventListener("resize",p));const m=tc.get(e);m&&(Pr(m),tc.delete(e)),Vv.delete(e)}}const l3=[[el.Enter,"entry"],[el.Exit,"exit"],[el.Any,"cover"],[el.All,"contain"]],Wv={start:0,end:1};function u3(r){const e=r.trim().split(/\s+/);if(e.length!==2)return;const n=Wv[e[0]],i=Wv[e[1]];if(!(n===void 0||i===void 0))return[n,i]}function c3(r){if(r.length!==2)return;const e=[];for(const n of r)if(Array.isArray(n))e.push(n);else if(typeof n=="string"){const i=u3(n);if(!i)return;e.push(i)}else return;return e}function f3(r,e){const n=c3(r);if(!n)return!1;for(let i=0;i<2;i++){const o=n[i],l=e[i];if(o[0]!==l[0]||o[1]!==l[1])return!1}return!0}function dm(r){if(!r)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[e,n]of l3)if(f3(r,e))return{rangeStart:`${n} 0%`,rangeEnd:`${n} 100%`}}const Hv=new Map;function Uv(r){const e={value:0},n=Cw(i=>{e.value=i[r.axis].progress*100},r);return{currentTime:e,cancel:n}}function Pw({source:r,container:e,...n}){const{axis:i}=n;r&&(e=r);let o=Hv.get(e);o||(o=new Map,Hv.set(e,o));const l=n.target??"self";let u=o.get(l);u||(u={},o.set(l,u));const c=i+(n.offset??[]).join(",");return u[c]||(n.target&&Gc(n.target)?dm(n.offset)?u[c]=new ViewTimeline({subject:n.target,axis:i}):u[c]=Uv({container:e,...n}):Gc()?u[c]=new ScrollTimeline({source:e,axis:i}):u[c]=Uv({container:e,...n})),u[c]}function d3(r,e){const n=Pw(e),i=e.target?dm(e.offset):void 0,o=e.target?Gc(e.target)&&!!i:Gc();return r.attachTimeline({timeline:o?n:void 0,...i&&o&&{rangeStart:i.rangeStart,rangeEnd:i.rangeEnd},observe:l=>(l.pause(),B1(u=>{l.time=l.iterationDuration*u},n))})}function h3(r){return r&&(r.target||r.offset)}function p3(r){return r.length===2}function m3(r,e){return p3(r)||h3(e)?Cw(n=>{r(n[e.axis].progress,n)},e):B1(r,Pw(e))}function jw(r,{axis:e="y",container:n=document.scrollingElement,...i}={}){if(!n)return Bn;const o={axis:e,container:n,...i};return typeof r=="function"?m3(r,o):d3(r,o)}const g3=()=>({scrollX:Ur(0),scrollY:Ur(0),scrollXProgress:Ur(0),scrollYProgress:Ur(0)}),Bo=r=>r?!r.current:!1;function $v(r,e,n,i){return{factory:o=>{let l;const u=()=>{if(Bo(n)||Bo(i)){ea.read(u);return}l=jw(o,{...e,axis:r,container:(n==null?void 0:n.current)||void 0,target:(i==null?void 0:i.current)||void 0})};return ea.read(u),()=>{D1(u),l==null||l()}},times:[0,1],keyframes:[0,1],ease:o=>o,duration:1}}function y3(r,e){return typeof window>"u"?!1:r?v1()&&!!dm(e):qp()}function v3({container:r,target:e,...n}={}){const i=ji(g3);y3(e,n.offset)&&(i.scrollXProgress.accelerate=$v("x",n,r,e),i.scrollYProgress.accelerate=$v("y",n,r,e));const o=G.useRef(null),l=G.useRef(!1),u=G.useCallback(()=>(o.current=jw((c,{x:d,y:p})=>{i.scrollX.set(d.current),i.scrollXProgress.set(d.progress),i.scrollY.set(p.current),i.scrollYProgress.set(p.progress)},{...n,container:(r==null?void 0:r.current)||void 0,target:(e==null?void 0:e.current)||void 0}),()=>{var c;(c=o.current)==null||c.call(o)}),[r,e,JSON.stringify(n.offset)]);return Vl(()=>{if(l.current=!1,Bo(r)||Bo(e)){l.current=!0;return}else return u()},[u]),G.useEffect(()=>{if(!l.current)return;let c;const d=()=>{const p=Bo(r),m=Bo(e);!p&&!m&&(c=u())};return ea.read(d),()=>{D1(d),c==null||c()}},[u]),i}function x3(r){const e=ji(()=>Ur(r)),{isStatic:n}=G.useContext(ta);if(n){const[,i]=G.useState(r);G.useEffect(()=>e.on("change",i),[])}return e}function Nw(r,e){const n=x3(e()),i=()=>n.set(e());return i(),Vl(()=>{const o=()=>We.preRender(i,!1,!0),l=r.map(u=>u.on("change",o));return()=>{l.forEach(u=>u()),Pr(i)}}),n}function w3(r){fl.current=[],r();const e=Nw(fl.current,r);return fl.current=void 0,e}function bi(r,e,n,i){if(typeof r=="function")return w3(r);if(n!==void 0&&!Array.isArray(n)&&typeof e!="function")return _3(r,e,n,i);const u=typeof e=="function"?e:wE(e,n,i),c=Array.isArray(r)?Yv(r,u):Yv([r],([p])=>u(p)),d=Array.isArray(r)?void 0:r.accelerate;return d&&!d.isTransformed&&typeof e!="function"&&Array.isArray(n)&&(i==null?void 0:i.clamp)!==!1&&(c.accelerate={...d,times:e,keyframes:n,isTransformed:!0,...i!=null&&i.ease?{ease:i.ease}:{}}),c}function Yv(r,e){const n=ji(()=>[]);return Nw(r,()=>{n.length=0;const i=r.length;for(let o=0;o<i;o++)n[o]=r[o].get();return e(n)})}function _3(r,e,n,i){const o=ji(()=>Object.keys(n)),l=ji(()=>({}));for(const u of o)l[u]=bi(r,e,n[u],i);return l}function Fw(){!am.current&&H1();const[r]=G.useState(Hc.current);return r}function S3(r,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function b3(r,e,n){return e&&S3(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Zt,Pc,In,rs,is,$o,Lw,zs,Yo,Mw,Ci,Wr,Rw,Aw=function(){return Zt||typeof window<"u"&&(Zt=window.gsap)&&Zt.registerPlugin&&Zt},Dw=1,Wo=[],Re=[],ci=[],ml=Date.now,cp=function(e,n){return n},k3=function(){var e=Yo.core,n=e.bridge||{},i=e._scrollers,o=e._proxies;i.push.apply(i,Re),o.push.apply(o,ci),Re=i,ci=o,cp=function(u,c){return n[u](c)}},ls=function(e,n){return~ci.indexOf(e)&&ci[ci.indexOf(e)+1][n]},gl=function(e){return!!~Mw.indexOf(e)},_n=function(e,n,i,o,l){return e.addEventListener(n,i,{passive:o!==!1,capture:!!l})},wn=function(e,n,i,o){return e.removeEventListener(n,i,!!o)},nc="scrollLeft",rc="scrollTop",fp=function(){return Ci&&Ci.isPressed||Re.cache++},Kc=function(e,n){var i=function o(l){if(l||l===0){Dw&&In.history.scrollRestoration!=="manual"&&(In.history.scrollRestoration="manual");var u=Ci&&Ci.isPressed;l=o.v=Math.round(l)||(Ci&&Ci.iOS?1:0),e(l),o.cacheID=Re.cache,u&&cp("ss",l)}else(n||Re.cache!==o.cacheID||cp("ref"))&&(o.cacheID=Re.cache,o.v=e());return o.v+o.offset};return i.offset=0,e&&i},En={s:nc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Kc(function(r){return arguments.length?In.scrollTo(r,Ot.sc()):In.pageXOffset||rs[nc]||is[nc]||$o[nc]||0})},Ot={s:rc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:En,sc:Kc(function(r){return arguments.length?In.scrollTo(En.sc(),r):In.pageYOffset||rs[rc]||is[rc]||$o[rc]||0})},zn=function(e,n){return(n&&n._ctx&&n._ctx.selector||Zt.utils.toArray)(e)[0]||(typeof e=="string"&&Zt.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},E3=function(e,n){for(var i=n.length;i--;)if(n[i]===e||n[i].contains(e))return!0;return!1},hs=function(e,n){var i=n.s,o=n.sc;gl(e)&&(e=rs.scrollingElement||is);var l=Re.indexOf(e),u=o===Ot.sc?1:2;!~l&&(l=Re.push(e)-1),Re[l+u]||_n(e,"scroll",fp);var c=Re[l+u],d=c||(Re[l+u]=Kc(ls(e,i),!0)||(gl(e)?o:Kc(function(p){return arguments.length?e[i]=p:e[i]})));return d.target=e,c||(d.smooth=Zt.getProperty(e,"scrollBehavior")==="smooth"),d},dp=function(e,n,i){var o=e,l=e,u=ml(),c=u,d=n||50,p=Math.max(500,d*3),m=function(b,S){var k=ml();S||k-u>d?(l=o,o=b,c=u,u=k):i?o+=b:o=l+(b-l)/(k-c)*(u-c)},v=function(){l=o=i?0:o,c=u=0},x=function(b){var S=c,k=l,C=ml();return(b||b===0)&&b!==o&&m(b),u===c||C-c>p?0:(o+(i?k:-k))/((i?C:u)-S)*1e3};return{update:m,reset:v,getVelocity:x}},Ya=function(e,n){return n&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Xv=function(e){var n=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(n)>=Math.abs(i)?n:i},Ow=function(){Yo=Zt.core.globals().ScrollTrigger,Yo&&Yo.core&&k3()},zw=function(e){return Zt=e||Aw(),!Pc&&Zt&&typeof document<"u"&&document.body&&(In=window,rs=document,is=rs.documentElement,$o=rs.body,Mw=[In,rs,is,$o],Zt.utils.clamp,Rw=Zt.core.context||function(){},zs="onpointerenter"in $o?"pointer":"mouse",Lw=Et.isTouch=In.matchMedia&&In.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in In||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Wr=Et.eventTypes=("ontouchstart"in is?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in is?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Dw=0},500),Pc=1),Yo||Ow(),Pc};En.op=Ot;Re.cache=0;var Et=(function(){function r(n){this.init(n)}var e=r.prototype;return e.init=function(i){Pc||zw(Zt)||console.warn("Please gsap.registerPlugin(Observer)"),Yo||Ow();var o=i.tolerance,l=i.dragMinimum,u=i.type,c=i.target,d=i.lineHeight,p=i.debounce,m=i.preventDefault,v=i.onStop,x=i.onStopDelay,w=i.ignore,b=i.wheelSpeed,S=i.event,k=i.onDragStart,C=i.onDragEnd,j=i.onDrag,N=i.onPress,P=i.onRelease,A=i.onRight,z=i.onLeft,R=i.onUp,I=i.onDown,W=i.onChangeX,O=i.onChangeY,Z=i.onChange,Y=i.onToggleX,he=i.onToggleY,se=i.onHover,pe=i.onHoverEnd,ce=i.onMove,te=i.ignoreCheck,U=i.isNormalizer,Q=i.onGestureStart,T=i.onGestureEnd,L=i.onWheel,$=i.onEnable,xe=i.onDisable,fe=i.onClick,we=i.scrollSpeed,_e=i.capture,Se=i.allowClicks,Ce=i.lockAxis,Pe=i.onLockAxis;this.target=c=zn(c)||is,this.vars=i,w&&(w=Zt.utils.toArray(w)),o=o||1e-9,l=l||0,b=b||1,we=we||1,u=u||"wheel,touch,pointer",p=p!==!1,d||(d=parseFloat(In.getComputedStyle($o).lineHeight)||22);var pt,xt,zt,Ae,et,Kt,tn,H=this,nn=0,Xn=0,Pn=i.passive||!m&&i.passive!==!1,$e=hs(c,En),Gn=hs(c,Ot),jr=$e(),Xr=Gn(),wt=~u.indexOf("touch")&&!~u.indexOf("pointer")&&Wr[0]==="pointerdown",Nr=gl(c),tt=c.ownerDocument||rs,rn=[0,0,0],pn=[0,0,0],mn=0,Fr=function(){return mn=ml()},mt=function(ge,ze){return(H.event=ge)&&w&&E3(ge.target,w)||ze&&wt&&ge.pointerType!=="touch"||te&&te(ge,ze)},xs=function(){H._vx.reset(),H._vy.reset(),xt.pause(),v&&v(H)},dr=function(){var ge=H.deltaX=Xv(rn),ze=H.deltaY=Xv(pn),ee=Math.abs(ge)>=o,be=Math.abs(ze)>=o;Z&&(ee||be)&&Z(H,ge,ze,rn,pn),ee&&(A&&H.deltaX>0&&A(H),z&&H.deltaX<0&&z(H),W&&W(H),Y&&H.deltaX<0!=nn<0&&Y(H),nn=H.deltaX,rn[0]=rn[1]=rn[2]=0),be&&(I&&H.deltaY>0&&I(H),R&&H.deltaY<0&&R(H),O&&O(H),he&&H.deltaY<0!=Xn<0&&he(H),Xn=H.deltaY,pn[0]=pn[1]=pn[2]=0),(Ae||zt)&&(ce&&ce(H),zt&&(k&&zt===1&&k(H),j&&j(H),zt=0),Ae=!1),Kt&&!(Kt=!1)&&Pe&&Pe(H),et&&(L(H),et=!1),pt=0},Li=function(ge,ze,ee){rn[ee]+=ge,pn[ee]+=ze,H._vx.update(ge),H._vy.update(ze),p?pt||(pt=requestAnimationFrame(dr)):dr()},Gr=function(ge,ze){Ce&&!tn&&(H.axis=tn=Math.abs(ge)>Math.abs(ze)?"x":"y",Kt=!0),tn!=="y"&&(rn[2]+=ge,H._vx.update(ge,!0)),tn!=="x"&&(pn[2]+=ze,H._vy.update(ze,!0)),p?pt||(pt=requestAnimationFrame(dr)):dr()},hr=function(ge){if(!mt(ge,1)){ge=Ya(ge,m);var ze=ge.clientX,ee=ge.clientY,be=ze-H.x,me=ee-H.y,ke=H.isDragging;H.x=ze,H.y=ee,(ke||(be||me)&&(Math.abs(H.startX-ze)>=l||Math.abs(H.startY-ee)>=l))&&(zt||(zt=ke?2:1),ke||(H.isDragging=!0),Gr(be,me))}},Lr=H.onPress=function(Te){mt(Te,1)||Te&&Te.button||(H.axis=tn=null,xt.pause(),H.isPressed=!0,Te=Ya(Te),nn=Xn=0,H.startX=H.x=Te.clientX,H.startY=H.y=Te.clientY,H._vx.reset(),H._vy.reset(),_n(U?c:tt,Wr[1],hr,Pn,!0),H.deltaX=H.deltaY=0,N&&N(H))},je=H.onRelease=function(Te){if(!mt(Te,1)){wn(U?c:tt,Wr[1],hr,!0);var ge=!isNaN(H.y-H.startY),ze=H.isDragging,ee=ze&&(Math.abs(H.x-H.startX)>3||Math.abs(H.y-H.startY)>3),be=Ya(Te);!ee&&ge&&(H._vx.reset(),H._vy.reset(),m&&Se&&Zt.delayedCall(.08,function(){if(ml()-mn>300&&!Te.defaultPrevented){if(Te.target.click)Te.target.click();else if(tt.createEvent){var me=tt.createEvent("MouseEvents");me.initMouseEvent("click",!0,!0,In,1,be.screenX,be.screenY,be.clientX,be.clientY,!1,!1,!1,!1,0,null),Te.target.dispatchEvent(me)}}})),H.isDragging=H.isGesturing=H.isPressed=!1,v&&ze&&!U&&xt.restart(!0),zt&&dr(),C&&ze&&C(H),P&&P(H,ee)}},Mr=function(ge){return ge.touches&&ge.touches.length>1&&(H.isGesturing=!0)&&Q(ge,H.isDragging)},It=function(){return(H.isGesturing=!1)||T(H)},Vt=function(ge){if(!mt(ge)){var ze=$e(),ee=Gn();Li((ze-jr)*we,(ee-Xr)*we,1),jr=ze,Xr=ee,v&&xt.restart(!0)}},jn=function(ge){if(!mt(ge)){ge=Ya(ge,m),L&&(et=!0);var ze=(ge.deltaMode===1?d:ge.deltaMode===2?In.innerHeight:1)*b;Li(ge.deltaX*ze,ge.deltaY*ze,0),v&&!U&&xt.restart(!0)}},Kr=function(ge){if(!mt(ge)){var ze=ge.clientX,ee=ge.clientY,be=ze-H.x,me=ee-H.y;H.x=ze,H.y=ee,Ae=!0,v&&xt.restart(!0),(be||me)&&Gr(be,me)}},di=function(ge){H.event=ge,se(H)},pr=function(ge){H.event=ge,pe(H)},Mi=function(ge){return mt(ge)||Ya(ge,m)&&fe(H)};xt=H._dc=Zt.delayedCall(x||.25,xs).pause(),H.deltaX=H.deltaY=0,H._vx=dp(0,50,!0),H._vy=dp(0,50,!0),H.scrollX=$e,H.scrollY=Gn,H.isDragging=H.isGesturing=H.isPressed=!1,Rw(this),H.enable=function(Te){return H.isEnabled||(_n(Nr?tt:c,"scroll",fp),u.indexOf("scroll")>=0&&_n(Nr?tt:c,"scroll",Vt,Pn,_e),u.indexOf("wheel")>=0&&_n(c,"wheel",jn,Pn,_e),(u.indexOf("touch")>=0&&Lw||u.indexOf("pointer")>=0)&&(_n(c,Wr[0],Lr,Pn,_e),_n(tt,Wr[2],je),_n(tt,Wr[3],je),Se&&_n(c,"click",Fr,!0,!0),fe&&_n(c,"click",Mi),Q&&_n(tt,"gesturestart",Mr),T&&_n(tt,"gestureend",It),se&&_n(c,zs+"enter",di),pe&&_n(c,zs+"leave",pr),ce&&_n(c,zs+"move",Kr)),H.isEnabled=!0,H.isDragging=H.isGesturing=H.isPressed=Ae=zt=!1,H._vx.reset(),H._vy.reset(),jr=$e(),Xr=Gn(),Te&&Te.type&&Lr(Te),$&&$(H)),H},H.disable=function(){H.isEnabled&&(Wo.filter(function(Te){return Te!==H&&gl(Te.target)}).length||wn(Nr?tt:c,"scroll",fp),H.isPressed&&(H._vx.reset(),H._vy.reset(),wn(U?c:tt,Wr[1],hr,!0)),wn(Nr?tt:c,"scroll",Vt,_e),wn(c,"wheel",jn,_e),wn(c,Wr[0],Lr,_e),wn(tt,Wr[2],je),wn(tt,Wr[3],je),wn(c,"click",Fr,!0),wn(c,"click",Mi),wn(tt,"gesturestart",Mr),wn(tt,"gestureend",It),wn(c,zs+"enter",di),wn(c,zs+"leave",pr),wn(c,zs+"move",Kr),H.isEnabled=H.isPressed=H.isDragging=!1,xe&&xe(H))},H.kill=H.revert=function(){H.disable();var Te=Wo.indexOf(H);Te>=0&&Wo.splice(Te,1),Ci===H&&(Ci=0)},Wo.push(H),U&&gl(c)&&(Ci=H),H.enable(S)},b3(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Et.version="3.15.1";Et.create=function(r){return new Et(r)};Et.register=zw;Et.getAll=function(){return Wo.slice()};Et.getById=function(r){return Wo.filter(function(e){return e.vars.id===r})[0]};Aw()&&Zt.registerPlugin(Et);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oe,Do,Me,Xe,ir,Ue,hm,qc,jl,yl,tl,ic,un,mf,hp,bn,Gv,Kv,Oo,Iw,wh,Vw,Sn,pp,Bw,Ww,ts,mp,pm,Xo,mm,us,gp,_h,sc=1,cn=Date.now,Sh=cn(),Cr=0,nl=0,qv=function(e,n,i){var o=nr(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+n+"Clamp"]=o,o?e.substr(6,e.length-7):e},Qv=function(e,n){return n&&(!nr(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},T3=function r(){return nl&&requestAnimationFrame(r)},Jv=function(){return mf=1},Zv=function(){return mf=0},ri=function(e){return e},rl=function(e){return Math.round(e*1e5)/1e5||0},Hw=function(){return typeof window<"u"},Uw=function(){return oe||Hw()&&(oe=window.gsap)&&oe.registerPlugin&&oe},to=function(e){return!!~hm.indexOf(e)},$w=function(e){return(e==="Height"?mm:Me["inner"+e])||ir["client"+e]||Ue["client"+e]},Yw=function(e){return ls(e,"getBoundingClientRect")||(to(e)?function(){return Mc.width=Me.innerWidth,Mc.height=mm,Mc}:function(){return Ti(e)})},C3=function(e,n,i){var o=i.d,l=i.d2,u=i.a;return(u=ls(e,"getBoundingClientRect"))?function(){return u()[o]}:function(){return(n?$w(l):e["client"+l])||0}},P3=function(e,n){return!n||~ci.indexOf(e)?Yw(e):function(){return Mc}},ai=function(e,n){var i=n.s,o=n.d2,l=n.d,u=n.a;return Math.max(0,(i="scroll"+o)&&(u=ls(e,i))?u()-Yw(e)()[l]:to(e)?(ir[i]||Ue[i])-$w(o):e[i]-e["offset"+o])},oc=function(e,n){for(var i=0;i<Oo.length;i+=3)(!n||~n.indexOf(Oo[i+1]))&&e(Oo[i],Oo[i+1],Oo[i+2])},nr=function(e){return typeof e=="string"},fn=function(e){return typeof e=="function"},il=function(e){return typeof e=="number"},Is=function(e){return typeof e=="object"},Xa=function(e,n,i){return e&&e.progress(n?0:1)&&i&&e.pause()},Fo=function(e,n,i){if(e.enabled){var o=e._ctx?e._ctx.add(function(){return n(e,i)}):n(e,i);o&&o.totalTime&&(e.callbackAnimation=o)}},Lo=Math.abs,Xw="left",Gw="top",gm="right",ym="bottom",Gs="width",Ks="height",vl="Right",xl="Left",wl="Top",_l="Bottom",jt="padding",Sr="margin",na="Width",vm="Height",At="px",br=function(e){return Me.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},j3=function(e){var n=br(e).position;e.style.position=n==="absolute"||n==="fixed"?n:"relative"},ex=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},Ti=function(e,n){var i=n&&br(e)[hp]!=="matrix(1, 0, 0, 1, 0, 0)"&&oe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),o=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),o},Qc=function(e,n){var i=n.d2;return e["offset"+i]||e["client"+i]||0},Kw=function(e){var n=[],i=e.labels,o=e.duration(),l;for(l in i)n.push(i[l]/o);return n},N3=function(e){return function(n){return oe.utils.snap(Kw(e),n)}},xm=function(e){var n=oe.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(o,l){return o-l});return i?function(o,l,u){u===void 0&&(u=.001);var c;if(!l)return n(o);if(l>0){for(o-=u,c=0;c<i.length;c++)if(i[c]>=o)return i[c];return i[c-1]}else for(c=i.length,o+=u;c--;)if(i[c]<=o)return i[c];return i[0]}:function(o,l,u){u===void 0&&(u=.001);var c=n(o);return!l||Math.abs(c-o)<u||c-o<0==l<0?c:n(l<0?o-e:o+e)}},F3=function(e){return function(n,i){return xm(Kw(e))(n,i.direction)}},ac=function(e,n,i,o){return i.split(",").forEach(function(l){return e(n,l,o)})},Yt=function(e,n,i,o,l){return e.addEventListener(n,i,{passive:!o,capture:!!l})},$t=function(e,n,i,o){return e.removeEventListener(n,i,!!o)},lc=function(e,n,i){i=i&&i.wheelHandler,i&&(e(n,"wheel",i),e(n,"touchmove",i))},tx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},uc={toggleActions:"play",anticipatePin:0},Jc={top:0,left:0,center:.5,bottom:1,right:1},jc=function(e,n){if(nr(e)){var i=e.indexOf("="),o=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(o*=n/100),e=e.substr(0,i-1)),e=o+(e in Jc?Jc[e]*n:~e.indexOf("%")?parseFloat(e)*n/100:parseFloat(e)||0)}return e},cc=function(e,n,i,o,l,u,c,d){var p=l.startColor,m=l.endColor,v=l.fontSize,x=l.indent,w=l.fontWeight,b=Xe.createElement("div"),S=to(i)||ls(i,"pinType")==="fixed",k=e.indexOf("scroller")!==-1,C=S?Ue:i.tagName==="IFRAME"?i.contentDocument.body:i,j=e.indexOf("start")!==-1,N=j?p:m,P="border-color:"+N+";font-size:"+v+";color:"+N+";font-weight:"+w+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return P+="position:"+((k||d)&&S?"fixed;":"absolute;"),(k||d||!S)&&(P+=(o===Ot?gm:ym)+":"+(u+parseFloat(x))+"px;"),c&&(P+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),b._isStart=j,b.setAttribute("class","gsap-marker-"+e+(n?" marker-"+n:"")),b.style.cssText=P,b.innerText=n||n===0?e+"-"+n:e,C.children[0]?C.insertBefore(b,C.children[0]):C.appendChild(b),b._offset=b["offset"+o.op.d2],Nc(b,0,o,j),b},Nc=function(e,n,i,o){var l={display:"block"},u=i[o?"os2":"p2"],c=i[o?"p2":"os2"];e._isFlipped=o,l[i.a+"Percent"]=o?-100:0,l[i.a]=o?"1px":0,l["border"+u+na]=1,l["border"+c+na]=0,l[i.p]=n+"px",oe.set(e,l)},Le=[],yp={},Nl,nx=function(){return cn()-Cr>34&&(Nl||(Nl=requestAnimationFrame(Pi)))},Mo=function(){(!Sn||!Sn.isPressed||Sn.startX>Ue.clientWidth)&&(Re.cache++,Sn?Nl||(Nl=requestAnimationFrame(Pi)):Pi(),Cr||ro("scrollStart"),Cr=cn())},bh=function(){Ww=Me.innerWidth,Bw=Me.innerHeight},sl=function(e){Re.cache++,(e===!0||!un&&!Vw&&!Xe.fullscreenElement&&!Xe.webkitFullscreenElement&&(!pp||Ww!==Me.innerWidth||Math.abs(Me.innerHeight-Bw)>Me.innerHeight*.25))&&qc.restart(!0)},no={},L3=[],qw=function r(){return $t(Ne,"scrollEnd",r)||Us(!0)},ro=function(e){return no[e]&&no[e].map(function(n){return n()})||L3},tr=[],Qw=function(e){for(var n=0;n<tr.length;n+=5)(!e||tr[n+4]&&tr[n+4].query===e)&&(tr[n].style.cssText=tr[n+1],tr[n].getBBox&&tr[n].setAttribute("transform",tr[n+2]||""),tr[n+3].uncache=1)},Jw=function(){Re.cache++,Re.forEach(function(e){return fn(e)&&(e.rec=e())})},wm=function(e,n){var i;for(bn=0;bn<Le.length;bn++)i=Le[bn],i&&(!n||i._ctx===n)&&(e?i.kill(1):i.revert(!0,!0));us=!0,n&&Qw(n),n||ro("revert")},Zw=function(e,n){Re.cache++,(n||!kn)&&Re.forEach(function(i){return fn(i)&&i.cacheID++&&(i.rec=0)}),nr(e)&&(pm=e,Me.history.scrollRestoration!==e&&(Me.history.scrollRestoration=e))},kn,qs=0,rx,M3=function(){if(rx!==qs){var e=rx=qs;requestAnimationFrame(function(){return e===qs&&Us(!0)})}},e_=function(){Ue.appendChild(Xo),mm=!Sn&&Xo.offsetHeight||Me.innerHeight,Ue.removeChild(Xo)},ix=function(e){return jl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=e?"none":"block"})},Us=function(e,n){if(ir=Xe.documentElement,Ue=Xe.body,hm=[Me,Xe,ir,Ue],Cr&&!e&&!us){Yt(Ne,"scrollEnd",qw);return}e_(),kn=Ne.isRefreshing=!0,us||Jw();var i=ro("refreshInit");Iw&&Ne.sort(),n||wm(),Re.forEach(function(o){fn(o)&&(o.smooth&&(o.target.style.scrollBehavior="auto"),o(0))}),Le.slice(0).forEach(function(o){return o.refresh()}),us=!1,Le.forEach(function(o){if(o._subPinOffset&&o.pin){var l=o.vars.horizontal?"offsetWidth":"offsetHeight",u=o.pin[l];o.revert(!0,1),o.adjustPinSpacing(o.pin[l]-u),o.refresh()}}),gp=1,ix(!0),Le.forEach(function(o){var l=ai(o.scroller,o._dir),u=o.vars.end==="max"||o._endClamp&&o.end>l,c=o._startClamp&&o.start>=l;(u||c)&&o.setPositions(c?l-1:o.start,u?Math.max(c?l:o.start+1,l):o.end,!0)}),ix(!1),gp=0,i.forEach(function(o){return o&&o.render&&o.render(-1)}),Re.forEach(function(o){fn(o)&&(o.smooth&&requestAnimationFrame(function(){return o.target.style.scrollBehavior="smooth"}),o.rec&&o(o.rec))}),Zw(pm,1),qc.pause(),qs++,kn=2,Pi(2),Le.forEach(function(o){return fn(o.vars.onRefresh)&&o.vars.onRefresh(o)}),kn=Ne.isRefreshing=!1,ro("refresh")},vp=0,Fc=1,Sl,Pi=function(e){if(e===2||!kn&&!us){Ne.isUpdating=!0,Sl&&Sl.update(0);var n=Le.length,i=cn(),o=i-Sh>=50,l=n&&Le[0].scroll();if(Fc=vp>l?-1:1,kn||(vp=l),o&&(Cr&&!mf&&i-Cr>200&&(Cr=0,ro("scrollEnd")),tl=Sh,Sh=i),Fc<0){for(bn=n;bn-- >0;)Le[bn]&&Le[bn].update(0,o);Fc=1}else for(bn=0;bn<n;bn++)Le[bn]&&Le[bn].update(0,o);Ne.isUpdating=!1}Nl=0},xp=[Xw,Gw,ym,gm,Sr+_l,Sr+vl,Sr+wl,Sr+xl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Lc=xp.concat([Gs,Ks,"boxSizing","max"+na,"max"+vm,"position",Sr,jt,jt+wl,jt+vl,jt+_l,jt+xl]),R3=function(e,n,i){Go(i);var o=e._gsap;if(o.spacerIsNative)Go(o.spacerState);else if(e._gsap.swappedIn){var l=n.parentNode;l&&(l.insertBefore(e,n),l.removeChild(n))}e._gsap.swappedIn=!1},kh=function(e,n,i,o){if(!e._gsap.swappedIn){for(var l=xp.length,u=n.style,c=e.style,d;l--;)d=xp[l],u[d]=i[d];u.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(u.display="inline-block"),c[ym]=c[gm]="auto",u.flexBasis=i.flexBasis||"auto",u.overflow="visible",u.boxSizing="border-box",u[Gs]=Qc(e,En)+At,u[Ks]=Qc(e,Ot)+At,u[jt]=c[Sr]=c[Gw]=c[Xw]="0",Go(o),c[Gs]=c["max"+na]=i[Gs],c[Ks]=c["max"+vm]=i[Ks],c[jt]=i[jt],e.parentNode!==n&&(e.parentNode.insertBefore(n,e),n.appendChild(e)),e._gsap.swappedIn=!0}},A3=/([A-Z])/g,Go=function(e){if(e){var n=e.t.style,i=e.length,o=0,l,u;for((e.t._gsap||oe.core.getCache(e.t)).uncache=1;o<i;o+=2)u=e[o+1],l=e[o],u?n[l]=u:n[l]&&n.removeProperty(l.replace(A3,"-$1").toLowerCase())}},fc=function(e){for(var n=Lc.length,i=e.style,o=[],l=0;l<n;l++)o.push(Lc[l],i[Lc[l]]);return o.t=e,o},D3=function(e,n,i){for(var o=[],l=e.length,u=i?8:0,c;u<l;u+=2)c=e[u],o.push(c,c in n?n[c]:e[u+1]);return o.t=e.t,o},Mc={left:0,top:0},sx=function(e,n,i,o,l,u,c,d,p,m,v,x,w,b){fn(e)&&(e=e(d)),nr(e)&&e.substr(0,3)==="max"&&(e=x+(e.charAt(4)==="="?jc("0"+e.substr(3),i):0));var S=w?w.time():0,k,C,j;if(w&&w.seek(0),isNaN(e)||(e=+e),il(e))w&&(e=oe.utils.mapRange(w.scrollTrigger.start,w.scrollTrigger.end,0,x,e)),c&&Nc(c,i,o,!0);else{fn(n)&&(n=n(d));var N=(e||"0").split(" "),P,A,z,R;j=zn(n,d)||Ue,P=Ti(j)||{},(!P||!P.left&&!P.top)&&br(j).display==="none"&&(R=j.style.display,j.style.display="block",P=Ti(j),R?j.style.display=R:j.style.removeProperty("display")),A=jc(N[0],P[o.d]),z=jc(N[1]||"0",i),e=P[o.p]-p[o.p]-m+A+l-z,c&&Nc(c,z,o,i-z<20||c._isStart&&z>20),i-=i-z}if(b&&(d[b]=e||-.001,e<0&&(e=0)),u){var I=e+i,W=u._isStart;k="scroll"+o.d2,Nc(u,I,o,W&&I>20||!W&&(v?Math.max(Ue[k],ir[k]):u.parentNode[k])<=I+1),v&&(p=Ti(c),v&&(u.style[o.op.p]=p[o.op.p]-o.op.m-u._offset+At))}return w&&j&&(k=Ti(j),w.seek(x),C=Ti(j),w._caScrollDist=k[o.p]-C[o.p],e=e/w._caScrollDist*x),w&&w.seek(S),w?e:Math.round(e)},O3=/(webkit|moz|length|cssText|inset)/i,ox=function(e,n,i,o){if(e.parentNode!==n){var l=e.style,u,c;if(n===Ue){e._stOrig=l.cssText,c=br(e);for(u in c)!+u&&!O3.test(u)&&c[u]&&typeof l[u]=="string"&&u!=="0"&&(l[u]=c[u]);l.top=i,l.left=o}else l.cssText=e._stOrig;oe.core.getCache(e).uncache=1,n.appendChild(e)}},t_=function(e,n,i){var o=n,l=o;return function(u){var c=Math.round(e());return c!==o&&c!==l&&Math.abs(c-o)>3&&Math.abs(c-l)>3&&(u=c,i&&i()),l=o,o=Math.round(u),o}},dc=function(e,n,i){var o={};o[n.p]="+="+i,oe.set(e,o)},ax=function(e,n){var i=hs(e,n),o="_scroll"+n.p2,l=function u(c,d,p,m,v){var x=u.tween,w=d.onComplete,b={};p=p||i();var S=t_(i,p,function(){x.kill(),u.tween=0});return v=m&&v||0,m=m||c-p,x&&x.kill(),d[o]=c,d.inherit=!1,d.modifiers=b,b[o]=function(){return S(p+m*x.ratio+v*x.ratio*x.ratio)},d.onUpdate=function(){Re.cache++,u.tween&&Pi()},d.onComplete=function(){u.tween=0,w&&w.call(x)},x=u.tween=oe.to(e,d),x};return e[o]=i,i.wheelHandler=function(){return l.tween&&l.tween.kill()&&(l.tween=0)},Yt(e,"wheel",i.wheelHandler),Ne.isTouch&&Yt(e,"touchmove",i.wheelHandler),l},Ne=(function(){function r(n,i){Do||r.register(oe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),mp(this),this.init(n,i)}var e=r.prototype;return e.init=function(i,o){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!nl){this.update=this.refresh=this.kill=ri;return}i=ex(nr(i)||il(i)||i.nodeType?{trigger:i}:i,uc);var l=i,u=l.onUpdate,c=l.toggleClass,d=l.id,p=l.onToggle,m=l.onRefresh,v=l.scrub,x=l.trigger,w=l.pin,b=l.pinSpacing,S=l.invalidateOnRefresh,k=l.anticipatePin,C=l.onScrubComplete,j=l.onSnapComplete,N=l.once,P=l.snap,A=l.pinReparent,z=l.pinSpacer,R=l.containerAnimation,I=l.fastScrollEnd,W=l.preventOverlaps,O=i.horizontal||i.containerAnimation&&i.horizontal!==!1?En:Ot,Z=!v&&v!==0,Y=zn(i.scroller||Me),he=oe.core.getCache(Y),se=to(Y),pe=("pinType"in i?i.pinType:ls(Y,"pinType")||se&&"fixed")==="fixed",ce=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],te=Z&&i.toggleActions.split(" "),U="markers"in i?i.markers:uc.markers,Q=se?0:parseFloat(br(Y)["border"+O.p2+na])||0,T=this,L=i.onRefreshInit&&function(){return i.onRefreshInit(T)},$=C3(Y,se,O),xe=P3(Y,se),fe=0,we=0,_e=0,Se=hs(Y,O),Ce,Pe,pt,xt,zt,Ae,et,Kt,tn,H,nn,Xn,Pn,$e,Gn,jr,Xr,wt,Nr,tt,rn,pn,mn,Fr,mt,xs,dr,Li,Gr,hr,Lr,je,Mr,It,Vt,jn,Kr,di,pr;if(T._startClamp=T._endClamp=!1,T._dir=O,k*=45,T.scroller=Y,T.scroll=R?R.time.bind(R):Se,xt=Se(),us&&Se.rec==null&&(Se.rec=xt),T.vars=i,o=o||i.animation,"refreshPriority"in i&&(Iw=1,i.refreshPriority===-9999&&(Sl=T)),he.tweenScroll=he.tweenScroll||{top:ax(Y,Ot),left:ax(Y,En)},T.tweenTo=Ce=he.tweenScroll[O.p],T.scrubDuration=function(ee){Mr=il(ee)&&ee,Mr?je?je.duration(ee):je=oe.to(o,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Mr,paused:!0,onComplete:function(){return C&&C(T)}}):(je&&je.progress(1).kill(),je=0)},o&&(o.vars.lazy=!1,o._initted&&!T.isReverted||o.vars.immediateRender!==!1&&i.immediateRender!==!1&&o.duration()&&o.render(0,!0,!0),T.animation=o.pause(),o.scrollTrigger=T,T.scrubDuration(v),hr=0,d||(d=o.vars.id)),P&&((!Is(P)||P.push)&&(P={snapTo:P}),"scrollBehavior"in Ue.style&&oe.set(se?[Ue,ir]:Y,{scrollBehavior:"auto"}),Re.forEach(function(ee){return fn(ee)&&ee.target===(se?Xe.scrollingElement||ir:Y)&&(ee.smooth=!1)}),pt=fn(P.snapTo)?P.snapTo:P.snapTo==="labels"?N3(o):P.snapTo==="labelsDirectional"?F3(o):P.directional!==!1?function(ee,be){return xm(P.snapTo)(ee,cn()-we<500?0:be.direction)}:oe.utils.snap(P.snapTo),It=P.duration||{min:.1,max:2},It=Is(It)?yl(It.min,It.max):yl(It,It),Vt=oe.delayedCall(P.delay||Mr/2||.1,function(){var ee=Se(),be=cn()-we<500,me=Ce.tween;if((be||Math.abs(T.getVelocity())<10)&&!me&&!mf&&fe!==ee){var ke=(ee-Ae)/$e,lt=o&&!Z?o.totalProgress():ke,Fe=be?0:(lt-Lr)/(cn()-tl)*1e3||0,nt=oe.utils.clamp(-ke,1-ke,Lo(Fe/2)*Fe/.185),Bt=ke+(P.inertia===!1?0:nt),st,Qe,Ie=P,Nn=Ie.onStart,Je=Ie.onInterrupt,gn=Ie.onComplete;if(st=pt(Bt,T),il(st)||(st=Bt),Qe=Math.max(0,Math.round(Ae+st*$e)),ee<=et&&ee>=Ae&&Qe!==ee){if(me&&!me._initted&&me.data<=Lo(Qe-ee))return;P.inertia===!1&&(nt=st-ke),Ce(Qe,{duration:It(Lo(Math.max(Lo(Bt-lt),Lo(st-lt))*.185/Fe/.05||0)),ease:P.ease||"power3",data:Lo(Qe-ee),onInterrupt:function(){return Vt.restart(!0)&&Je&&Fo(T,Je)},onComplete:function(){T.update(),fe=Se(),o&&!Z&&(je?je.resetTo("totalProgress",st,o._tTime/o._tDur):o.progress(st)),hr=Lr=o&&!Z?o.totalProgress():T.progress,j&&j(T),gn&&Fo(T,gn)}},ee,nt*$e,Qe-ee-nt*$e),Nn&&Fo(T,Nn,Ce.tween)}}else T.isActive&&fe!==ee&&Vt.restart(!0)}).pause()),d&&(yp[d]=T),x=T.trigger=zn(x||w!==!0&&w),pr=x&&x._gsap&&x._gsap.stRevert,pr&&(pr=pr(T)),w=w===!0?x:zn(w),nr(c)&&(c={targets:x,className:c}),w&&(b===!1||b===Sr||(b=!b&&w.parentNode&&w.parentNode.style&&br(w.parentNode).display==="flex"?!1:jt),T.pin=w,Pe=oe.core.getCache(w),Pe.spacer?Gn=Pe.pinState:(z&&(z=zn(z),z&&!z.nodeType&&(z=z.current||z.nativeElement),Pe.spacerIsNative=!!z,z&&(Pe.spacerState=fc(z))),Pe.spacer=wt=z||Xe.createElement("div"),wt.classList.add("pin-spacer"),d&&wt.classList.add("pin-spacer-"+d),Pe.pinState=Gn=fc(w)),i.force3D!==!1&&oe.set(w,{force3D:!0}),T.spacer=wt=Pe.spacer,Gr=br(w),Fr=Gr[b+O.os2],tt=oe.getProperty(w),rn=oe.quickSetter(w,O.a,At),kh(w,wt,Gr),Xr=fc(w)),U){Xn=Is(U)?ex(U,tx):tx,H=cc("scroller-start",d,Y,O,Xn,0),nn=cc("scroller-end",d,Y,O,Xn,0,H),Nr=H["offset"+O.op.d2];var Mi=zn(ls(Y,"content")||Y);Kt=this.markerStart=cc("start",d,Mi,O,Xn,Nr,0,R),tn=this.markerEnd=cc("end",d,Mi,O,Xn,Nr,0,R),R&&(di=oe.quickSetter([Kt,tn],O.a,At)),!pe&&!(ci.length&&ls(Y,"fixedMarkers")===!0)&&(j3(se?Ue:Y),oe.set([H,nn],{force3D:!0}),xs=oe.quickSetter(H,O.a,At),Li=oe.quickSetter(nn,O.a,At))}if(R){var Te=R.vars.onUpdate,ge=R.vars.onUpdateParams;R.eventCallback("onUpdate",function(){T.update(0,0,1),Te&&Te.apply(R,ge||[])})}if(T.previous=function(){return Le[Le.indexOf(T)-1]},T.next=function(){return Le[Le.indexOf(T)+1]},T.revert=function(ee,be){if(!be)return T.kill(!0);var me=ee!==!1||!T.enabled,ke=un;me!==T.isReverted&&(me&&(jn=Math.max(Se(),T.scroll.rec||0),_e=T.progress,Kr=o&&o.progress()),Kt&&[Kt,tn,H,nn].forEach(function(lt){return lt.style.display=me?"none":"block"}),me&&(un=T,T.update(me)),w&&(!A||!T.isActive)&&(me?R3(w,wt,Gn):kh(w,wt,br(w),mt)),me||T.update(me),un=ke,T.isReverted=me)},T.refresh=function(ee,be,me,ke){if(!((un||!T.enabled)&&!be)){if(w&&ee&&Cr){Yt(r,"scrollEnd",qw);return}!kn&&L&&L(T),un=T,Ce.tween&&!me&&(Ce.tween.kill(),Ce.tween=0),je&&je.pause(),S&&o&&(o.revert({kill:!1}).invalidate(),o.getChildren?o.getChildren(!0,!0,!1).forEach(function(Qr){return Qr.vars.immediateRender&&Qr.render(0,!0,!0)}):o.vars.immediateRender&&o.render(0,!0,!0)),T.isReverted||T.revert(!0,!0),T._subPinOffset=!1;var lt=$(),Fe=xe(),nt=R?R.duration():ai(Y,O),Bt=$e<=.01||!$e,st=0,Qe=ke||0,Ie=Is(me)?me.end:i.end,Nn=i.endTrigger||x,Je=Is(me)?me.start:i.start||(i.start===0||!x?0:w?"0 0":"0 100%"),gn=T.pinnedContainer=i.pinnedContainer&&zn(i.pinnedContainer,T),Kn=x&&Math.max(0,Le.indexOf(T))||0,Tt=Kn,Ct,Lt,hi,so,De,_t,Fn,oo,ws,_s,qn,qr,yn;for(U&&Is(me)&&(qr=oe.getProperty(H,O.p),yn=oe.getProperty(nn,O.p));Tt-- >0;)_t=Le[Tt],_t.end||_t.refresh(0,1)||(un=T),Fn=_t.pin,Fn&&(Fn===x||Fn===w||Fn===gn)&&!_t.isReverted&&(_s||(_s=[]),_s.unshift(_t),_t.revert(!0,!0)),_t!==Le[Tt]&&(Kn--,Tt--);for(fn(Je)&&(Je=Je(T)),Je=qv(Je,"start",T),Ae=sx(Je,x,lt,O,Se(),Kt,H,T,Fe,Q,pe,nt,R,T._startClamp&&"_startClamp")||(w?-.001:0),fn(Ie)&&(Ie=Ie(T)),nr(Ie)&&!Ie.indexOf("+=")&&(~Ie.indexOf(" ")?Ie=(nr(Je)?Je.split(" ")[0]:"")+Ie:(st=jc(Ie.substr(2),lt),Ie=nr(Je)?Je:(R?oe.utils.mapRange(0,R.duration(),R.scrollTrigger.start,R.scrollTrigger.end,Ae):Ae)+st,Nn=x)),Ie=qv(Ie,"end",T),et=Math.max(Ae,sx(Ie||(Nn?"100% 0":nt),Nn,lt,O,Se()+st,tn,nn,T,Fe,Q,pe,nt,R,T._endClamp&&"_endClamp"))||-.001,st=0,Tt=Kn;Tt--;)_t=Le[Tt]||{},Fn=_t.pin,Fn&&_t.start-_t._pinPush<=Ae&&!R&&_t.end>0&&(Ct=_t.end-(T._startClamp?Math.max(0,_t.start):_t.start),(Fn===x&&_t.start-_t._pinPush<Ae||Fn===gn)&&isNaN(Je)&&(st+=Ct*(1-_t.progress)),Fn===w&&(Qe+=Ct));if(Ae+=st,et+=st,T._startClamp&&(T._startClamp+=st),T._endClamp&&!kn&&(T._endClamp=et||-.001,et=Math.min(et,ai(Y,O))),$e=et-Ae||(Ae-=.01)&&.001,Bt&&(_e=oe.utils.clamp(0,1,oe.utils.normalize(Ae,et,jn))),T._pinPush=Qe,Kt&&st&&(Ct={},Ct[O.a]="+="+st,gn&&(Ct[O.p]="-="+Se()),oe.set([Kt,tn],Ct)),w&&!(gp&&T.end>=ai(Y,O)))Ct=br(w),so=O===Ot,hi=Se(),pn=parseFloat(tt(O.a))+Qe,!nt&&et>1&&(qn=(se?Xe.scrollingElement||ir:Y).style,qn={style:qn,value:qn["overflow"+O.a.toUpperCase()]},se&&br(Ue)["overflow"+O.a.toUpperCase()]!=="scroll"&&(qn.style["overflow"+O.a.toUpperCase()]="scroll")),kh(w,wt,Ct),Xr=fc(w),Lt=Ti(w,!0),oo=pe&&hs(Y,so?En:Ot)(),b?(mt=[b+O.os2,$e+Qe+At],mt.t=wt,Tt=b===jt?Qc(w,O)+$e+Qe:0,Tt&&(mt.push(O.d,Tt+At),wt.style.flexBasis!=="auto"&&(wt.style.flexBasis=Tt+At)),Go(mt),gn&&Le.forEach(function(Qr){Qr.pin===gn&&Qr.vars.pinSpacing!==!1&&(Qr._subPinOffset=!0)}),pe&&Se(jn)):(Tt=Qc(w,O),Tt&&wt.style.flexBasis!=="auto"&&(wt.style.flexBasis=Tt+At)),pe&&(De={top:Lt.top+(so?hi-Ae:oo)+At,left:Lt.left+(so?oo:hi-Ae)+At,boxSizing:"border-box",position:"fixed"},De[Gs]=De["max"+na]=Math.ceil(Lt.width)+At,De[Ks]=De["max"+vm]=Math.ceil(Lt.height)+At,De[Sr]=De[Sr+wl]=De[Sr+vl]=De[Sr+_l]=De[Sr+xl]="0",De[jt]=Ct[jt],De[jt+wl]=Ct[jt+wl],De[jt+vl]=Ct[jt+vl],De[jt+_l]=Ct[jt+_l],De[jt+xl]=Ct[jt+xl],jr=D3(Gn,De,A),kn&&Se(0)),o?(ws=o._initted,wh(1),o.render(o.duration(),!0,!0),mn=tt(O.a)-pn+$e+Qe,dr=Math.abs($e-mn)>1,pe&&dr&&jr.splice(jr.length-2,2),o.render(0,!0,!0),ws||o.invalidate(!0),o.parent||o.totalTime(o.totalTime()),wh(0)):mn=$e,qn&&(qn.value?qn.style["overflow"+O.a.toUpperCase()]=qn.value:qn.style.removeProperty("overflow-"+O.a));else if(x&&Se()&&!R)for(Lt=x.parentNode;Lt&&Lt!==Ue;)Lt._pinOffset&&(Ae-=Lt._pinOffset,et-=Lt._pinOffset),Lt=Lt.parentNode;_s&&_s.forEach(function(Qr){return Qr.revert(!1,!0)}),T.start=Ae,T.end=et,xt=zt=kn?jn:Se(),!R&&!kn&&!us&&(xt<jn&&Se(jn),T.scroll.rec=0),T.revert(!1,!0),we=cn(),Vt&&(fe=-1,Vt.restart(!0)),un=0,o&&Z&&(o._initted||Kr)&&o.progress()!==Kr&&o.progress(Kr||0,!0).render(o.time(),!0,!0),(Bt||_e!==T.progress||R||S||o&&!o._initted)&&(o&&!Z&&(o._initted||_e||o.vars.immediateRender!==!1)&&o.totalProgress(R&&Ae<-.001&&!_e?oe.utils.normalize(Ae,et,0):_e,!0),T.progress=Bt||(xt-Ae)/$e===_e?0:_e),w&&b&&(wt._pinOffset=Math.round(T.progress*mn)),je&&je.invalidate(),isNaN(qr)||(qr-=oe.getProperty(H,O.p),yn-=oe.getProperty(nn,O.p),dc(H,O,qr),dc(Kt,O,qr-(ke||0)),dc(nn,O,yn),dc(tn,O,yn-(ke||0))),Bt&&!kn&&T.update(),m&&!kn&&!Pn&&(Pn=!0,m(T),Pn=!1)}},T.getVelocity=function(){return(Se()-zt)/(cn()-tl)*1e3||0},T.endAnimation=function(){Xa(T.callbackAnimation),o&&(je?je.progress(1):o.paused()?Z||Xa(o,T.direction<0,1):Xa(o,o.reversed()))},T.labelToScroll=function(ee){return o&&o.labels&&(Ae||T.refresh()||Ae)+o.labels[ee]/o.duration()*$e||0},T.getTrailing=function(ee){var be=Le.indexOf(T),me=T.direction>0?Le.slice(0,be).reverse():Le.slice(be+1);return(nr(ee)?me.filter(function(ke){return ke.vars.preventOverlaps===ee}):me).filter(function(ke){return T.direction>0?ke.end<=Ae:ke.start>=et})},T.update=function(ee,be,me){if(!(R&&!me&&!ee)){var ke=kn===!0?jn:T.scroll(),lt=ee?0:(ke-Ae)/$e,Fe=lt<0?0:lt>1?1:lt||0,nt=T.progress,Bt,st,Qe,Ie,Nn,Je,gn,Kn;if(be&&(zt=xt,xt=R?Se():ke,P&&(Lr=hr,hr=o&&!Z?o.totalProgress():Fe)),k&&w&&!un&&!sc&&Cr&&(!Fe&&Ae<ke+(ke-zt)/(cn()-tl)*k?Fe=1e-4:Fe===1&&et>ke+(ke-zt)/(cn()-tl)*k&&(Fe=.9999)),Fe!==nt&&T.enabled){if(Bt=T.isActive=!!Fe&&Fe<1,st=!!nt&&nt<1,Je=Bt!==st,Nn=Je||!!Fe!=!!nt,T.direction=Fe>nt?1:-1,T.progress=Fe,Nn&&!un&&(Qe=Fe&&!nt?0:Fe===1?1:nt===1?2:3,Z&&(Ie=!Je&&te[Qe+1]!=="none"&&te[Qe+1]||te[Qe],Kn=o&&(Ie==="complete"||Ie==="reset"||Ie in o))),W&&(Je||Kn)&&(Kn||v||!o)&&(fn(W)?W(T):T.getTrailing(W).forEach(function(hi){return hi.endAnimation()})),Z||(je&&!un&&!sc?(je._dp._time-je._start!==je._time&&je.render(je._dp._time-je._start),je.resetTo?je.resetTo("totalProgress",Fe,o._tTime/o._tDur):(je.vars.totalProgress=Fe,je.invalidate().restart())):o&&o.totalProgress(Fe,!!(un&&(we||ee)))),w){if(ee&&b&&(wt.style[b+O.os2]=Fr),!pe)rn(rl(pn+mn*Fe));else if(Nn){if(gn=!ee&&Fe>nt&&et+1>ke&&ke+1>=ai(Y,O),A)if(!ee&&(Bt||gn)){var Tt=Ti(w,!0),Ct=ke-Ae;ox(w,Ue,Tt.top+(O===Ot?Ct:0)+At,Tt.left+(O===Ot?0:Ct)+At)}else ox(w,wt);Go(Bt||gn?jr:Xr),dr&&Fe<1&&Bt||rn(pn+(Fe===1&&!gn?mn:0))}}P&&!Ce.tween&&!un&&!sc&&Vt.restart(!0),c&&(Je||N&&Fe&&(Fe<1||!_h))&&jl(c.targets).forEach(function(hi){return hi.classList[Bt||N?"add":"remove"](c.className)}),u&&!Z&&!ee&&u(T),Nn&&!un?(Z&&(Kn&&(Ie==="complete"?o.pause().totalProgress(1):Ie==="reset"?o.restart(!0).pause():Ie==="restart"?o.restart(!0):o[Ie]()),u&&u(T)),(Je||!_h)&&(p&&Je&&Fo(T,p),ce[Qe]&&Fo(T,ce[Qe]),N&&(Fe===1?T.kill(!1,1):ce[Qe]=0),Je||(Qe=Fe===1?1:3,ce[Qe]&&Fo(T,ce[Qe]))),I&&!Bt&&Math.abs(T.getVelocity())>(il(I)?I:2500)&&(Xa(T.callbackAnimation),je?je.progress(1):Xa(o,Ie==="reverse"?1:!Fe,1))):Z&&u&&!un&&u(T)}if(Li){var Lt=R?ke/R.duration()*(R._caScrollDist||0):ke;xs(Lt+(H._isFlipped?1:0)),Li(Lt)}di&&di(-ke/R.duration()*(R._caScrollDist||0))}},T.enable=function(ee,be){T.enabled||(T.enabled=!0,Yt(Y,"resize",sl),se||Yt(Y,"scroll",Mo),L&&Yt(r,"refreshInit",L),ee!==!1&&(T.progress=_e=0,xt=zt=fe=Se()),be!==!1&&T.refresh())},T.getTween=function(ee){return ee&&Ce?Ce.tween:je},T.setPositions=function(ee,be,me,ke){if(R){var lt=R.scrollTrigger,Fe=R.duration(),nt=lt.end-lt.start;ee=lt.start+nt*ee/Fe,be=lt.start+nt*be/Fe}T.refresh(!1,!1,{start:Qv(ee,me&&!!T._startClamp),end:Qv(be,me&&!!T._endClamp)},ke),T.update()},T.adjustPinSpacing=function(ee){if(mt&&ee){var be=mt.indexOf(O.d)+1;mt[be]=parseFloat(mt[be])+ee+At,mt[1]=parseFloat(mt[1])+ee+At,Go(mt)}},T.disable=function(ee,be){if(ee!==!1&&T.revert(!0,!0),T.enabled&&(T.enabled=T.isActive=!1,be||je&&je.pause(),jn=0,Pe&&(Pe.uncache=1),L&&$t(r,"refreshInit",L),Vt&&(Vt.pause(),Ce.tween&&Ce.tween.kill()&&(Ce.tween=0)),!se)){for(var me=Le.length;me--;)if(Le[me].scroller===Y&&Le[me]!==T)return;$t(Y,"resize",sl),se||$t(Y,"scroll",Mo)}},T.kill=function(ee,be){T.disable(ee,be),je&&!be&&je.kill(),d&&delete yp[d];var me=Le.indexOf(T);me>=0&&Le.splice(me,1),me===bn&&Fc>0&&bn--,me=0,Le.forEach(function(ke){return ke.scroller===T.scroller&&(me=1)}),me||kn||us||(T.scroll.rec=0),o&&(o.scrollTrigger=null,ee&&o.revert({kill:!1}),be||o.kill()),Kt&&[Kt,tn,H,nn].forEach(function(ke){return ke.parentNode&&ke.parentNode.removeChild(ke)}),Sl===T&&(Sl=0),w&&(Pe&&(Pe.uncache=1),me=0,Le.forEach(function(ke){return ke.pin===w&&me++}),me||(Pe.spacer=0)),i.onKill&&i.onKill(T)},Le.push(T),T.enable(!1,!1),pr&&pr(T),o&&o.add&&!$e){var ze=T.update;T.update=function(){T.update=ze,Re.cache++,Ae||et||T.refresh()},oe.delayedCall(.01,T.update),$e=.01,Ae=et=0}else T.refresh();w&&M3()},r.register=function(i){return Do||(oe=i||Uw(),Hw()&&window.document&&r.enable(),Do=nl),Do},r.defaults=function(i){if(i)for(var o in i)uc[o]=i[o];return uc},r.disable=function(i,o){nl=0,Le.forEach(function(u){return u[o?"kill":"disable"](i)}),$t(Me,"wheel",Mo),$t(Xe,"scroll",Mo),clearInterval(ic),$t(Xe,"touchcancel",ri),$t(Ue,"touchstart",ri),ac($t,Xe,"pointerdown,touchstart,mousedown",Jv),ac($t,Xe,"pointerup,touchend,mouseup",Zv),qc.kill(),oc($t);for(var l=0;l<Re.length;l+=3)lc($t,Re[l],Re[l+1]),lc($t,Re[l],Re[l+2])},r.enable=function(){if(Me=window,Xe=document,ir=Xe.documentElement,Ue=Xe.body,oe){if(jl=oe.utils.toArray,yl=oe.utils.clamp,mp=oe.core.context||ri,wh=oe.core.suppressOverwrites||ri,pm=Me.history.scrollRestoration||"auto",vp=Me.pageYOffset||0,oe.core.globals("ScrollTrigger",r),Ue){nl=1,Xo=document.createElement("div"),Xo.style.height="100vh",Xo.style.position="absolute",e_(),T3(),Et.register(oe),r.isTouch=Et.isTouch,ts=Et.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),pp=Et.isTouch===1,Yt(Me,"wheel",Mo),hm=[Me,Xe,ir,Ue],oe.matchMedia?(r.matchMedia=function(m){var v=oe.matchMedia(),x;for(x in m)v.add(x,m[x]);return v},oe.addEventListener("matchMediaInit",function(){Jw(),wm()}),oe.addEventListener("matchMediaRevert",function(){return Qw()}),oe.addEventListener("matchMedia",function(){Us(0,1),ro("matchMedia")}),oe.matchMedia().add("(orientation: portrait)",function(){return bh(),bh})):console.warn("Requires GSAP 3.11.0 or later"),bh(),Yt(Xe,"scroll",Mo);var i=Ue.hasAttribute("style"),o=Ue.style,l=o.borderTopStyle,u=oe.core.Animation.prototype,c,d;for(u.revert||Object.defineProperty(u,"revert",{value:function(){return this.time(-.01,!0)}}),o.borderTopStyle="solid",c=Ti(Ue),Ot.m=Math.round(c.top+Ot.sc())||0,En.m=Math.round(c.left+En.sc())||0,l?o.borderTopStyle=l:o.removeProperty("border-top-style"),i||(Ue.setAttribute("style",""),Ue.removeAttribute("style")),ic=setInterval(nx,250),oe.delayedCall(.5,function(){return sc=0}),Yt(Xe,"touchcancel",ri),Yt(Ue,"touchstart",ri),ac(Yt,Xe,"pointerdown,touchstart,mousedown",Jv),ac(Yt,Xe,"pointerup,touchend,mouseup",Zv),hp=oe.utils.checkPrefix("transform"),Lc.push(hp),Do=cn(),qc=oe.delayedCall(.2,Us).pause(),Oo=[Xe,"visibilitychange",function(){var m=Me.innerWidth,v=Me.innerHeight;Xe.hidden?(Gv=m,Kv=v):(Gv!==m||Kv!==v)&&sl()},Xe,"DOMContentLoaded",Us,Me,"load",Us,Me,"resize",sl],oc(Yt),Le.forEach(function(m){return m.enable(0,1)}),d=0;d<Re.length;d+=3)lc($t,Re[d],Re[d+1]),lc($t,Re[d],Re[d+2])}else if(Xe){var p=function m(){r.enable(),Xe.removeEventListener("DOMContentLoaded",m)};Xe.addEventListener("DOMContentLoaded",p)}}},r.config=function(i){"limitCallbacks"in i&&(_h=!!i.limitCallbacks);var o=i.syncInterval;o&&clearInterval(ic)||(ic=o)&&setInterval(nx,o),"ignoreMobileResize"in i&&(pp=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(oc($t)||oc(Yt,i.autoRefreshEvents||"none"),Vw=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,o){var l=zn(i),u=Re.indexOf(l),c=to(l);~u&&Re.splice(u,c?6:2),o&&(c?ci.unshift(Me,o,Ue,o,ir,o):ci.unshift(l,o))},r.clearMatchMedia=function(i){Le.forEach(function(o){return o._ctx&&o._ctx.query===i&&o._ctx.kill(!0,!0)})},r.isInViewport=function(i,o,l){var u=(nr(i)?zn(i):i).getBoundingClientRect(),c=u[l?Gs:Ks]*o||0;return l?u.right-c>0&&u.left+c<Me.innerWidth:u.bottom-c>0&&u.top+c<Me.innerHeight},r.positionInViewport=function(i,o,l){nr(i)&&(i=zn(i));var u=i.getBoundingClientRect(),c=u[l?Gs:Ks],d=o==null?c/2:o in Jc?Jc[o]*c:~o.indexOf("%")?parseFloat(o)*c/100:parseFloat(o)||0;return l?(u.left+d)/Me.innerWidth:(u.top+d)/Me.innerHeight},r.killAll=function(i){if(Le.slice(0).forEach(function(l){return l.vars.id!=="ScrollSmoother"&&l.kill()}),i!==!0){var o=no.killAll||[];no={},o.forEach(function(l){return l()})}},r})();Ne.version="3.15.1";Ne.saveStyles=function(r){return r?jl(r).forEach(function(e){if(e&&e.style){var n=tr.indexOf(e);n>=0&&tr.splice(n,5),tr.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),oe.core.getCache(e),mp())}}):tr};Ne.revert=function(r,e){return wm(!r,e)};Ne.create=function(r,e){return new Ne(r,e)};Ne.refresh=function(r){return r?sl(!0):(Do||Ne.register())&&Us(!0)};Ne.update=function(r){return++Re.cache&&Pi(r===!0?2:0)};Ne.clearScrollMemory=Zw;Ne.maxScroll=function(r,e){return ai(r,e?En:Ot)};Ne.getScrollFunc=function(r,e){return hs(zn(r),e?En:Ot)};Ne.getById=function(r){return yp[r]};Ne.getAll=function(){return Le.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Ne.isScrolling=function(){return!!Cr};Ne.snapDirectional=xm;Ne.addEventListener=function(r,e){var n=no[r]||(no[r]=[]);~n.indexOf(e)||n.push(e)};Ne.removeEventListener=function(r,e){var n=no[r],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)};Ne.batch=function(r,e){var n=[],i={},o=e.interval||.016,l=e.batchMax||1e9,u=function(p,m){var v=[],x=[],w=oe.delayedCall(o,function(){m(v,x),v=[],x=[]}).pause();return function(b){v.length||w.restart(!0),v.push(b.trigger),x.push(b),l<=v.length&&w.progress(1)}},c;for(c in e)i[c]=c.substr(0,2)==="on"&&fn(e[c])&&c!=="onRefreshInit"?u(c,e[c]):e[c];return fn(l)&&(l=l(),Yt(Ne,"refresh",function(){return l=e.batchMax()})),jl(r).forEach(function(d){var p={};for(c in i)p[c]=i[c];p.trigger=d,n.push(Ne.create(p))}),n};var lx=function(e,n,i,o){return n>o?e(o):n<0&&e(0),i>o?(o-n)/(i-n):i<0?n/(n-i):1},Eh=function r(e,n){n===!0?e.style.removeProperty("touch-action"):e.style.touchAction=n===!0?"auto":n?"pan-"+n+(Et.isTouch?" pinch-zoom":""):"none",e===ir&&r(Ue,n)},hc={auto:1,scroll:1},z3=function(e){var n=e.event,i=e.target,o=e.axis,l=(n.changedTouches?n.changedTouches[0]:n).target,u=l._gsap||oe.core.getCache(l),c=cn(),d;if(!u._isScrollT||c-u._isScrollT>2e3){for(;l&&l!==Ue&&(l.scrollHeight<=l.clientHeight&&l.scrollWidth<=l.clientWidth||!(hc[(d=br(l)).overflowY]||hc[d.overflowX]));)l=l.parentNode;u._isScroll=l&&l!==i&&!to(l)&&(hc[(d=br(l)).overflowY]||hc[d.overflowX]),u._isScrollT=c}(u._isScroll||o==="x")&&(n.stopPropagation(),n._gsapAllow=!0)},n_=function(e,n,i,o){return Et.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:o=o&&z3,onPress:o,onDrag:o,onScroll:o,onEnable:function(){return i&&Yt(Xe,Et.eventTypes[0],cx,!1,!0)},onDisable:function(){return $t(Xe,Et.eventTypes[0],cx,!0)}})},I3=/(input|label|select|textarea)/i,ux,cx=function(e){var n=I3.test(e.target.tagName);(n||ux)&&(e._gsapAllow=!0,ux=n)},V3=function(e){Is(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var n=e,i=n.normalizeScrollX,o=n.momentum,l=n.allowNestedScroll,u=n.onRelease,c,d,p=zn(e.target)||ir,m=oe.core.globals().ScrollSmoother,v=m&&m.get(),x=ts&&(e.content&&zn(e.content)||v&&e.content!==!1&&!v.smooth()&&v.content()),w=hs(p,Ot),b=hs(p,En),S=1,k=(Et.isTouch&&Me.visualViewport?Me.visualViewport.scale*Me.visualViewport.width:Me.outerWidth)/Me.innerWidth,C=0,j=fn(o)?function(){return o(c)}:function(){return o||2.8},N,P,A=n_(p,e.type,!0,l),z=function(){return P=!1},R=ri,I=ri,W=function(){d=ai(p,Ot),I=yl(ts?1:0,d),i&&(R=yl(0,ai(p,En))),N=qs},O=function(){x._gsap.y=rl(parseFloat(x._gsap.y)+w.offset)+"px",x.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(x._gsap.y)+", 0, 1)",w.offset=w.cacheID=0},Z=function(){if(P){requestAnimationFrame(z);var U=rl(c.deltaY/2),Q=I(w.v-U);if(x&&Q!==w.v+w.offset){w.offset=Q-w.v;var T=rl((parseFloat(x&&x._gsap.y)||0)-w.offset);x.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+T+", 0, 1)",x._gsap.y=T+"px",w.cacheID=Re.cache,Pi()}return!0}w.offset&&O(),P=!0},Y,he,se,pe,ce=function(){W(),Y.isActive()&&Y.vars.scrollY>d&&(w()>d?Y.progress(1)&&w(d):Y.resetTo("scrollY",d))};return x&&oe.set(x,{y:"+=0"}),e.ignoreCheck=function(te){return ts&&te.type==="touchmove"&&Z()||S>1.05&&te.type!=="touchstart"||c.isGesturing||te.touches&&te.touches.length>1},e.onPress=function(){P=!1;var te=S;S=rl((Me.visualViewport&&Me.visualViewport.scale||1)/k),Y.pause(),te!==S&&Eh(p,S>1.01?!0:i?!1:"x"),he=b(),se=w(),W(),N=qs},e.onRelease=e.onGestureStart=function(te,U){if(w.offset&&O(),!U)pe.restart(!0);else{Re.cache++;var Q=j(),T,L;i&&(T=b(),L=T+Q*.05*-te.velocityX/.227,Q*=lx(b,T,L,ai(p,En)),Y.vars.scrollX=R(L)),T=w(),L=T+Q*.05*-te.velocityY/.227,Q*=lx(w,T,L,ai(p,Ot)),Y.vars.scrollY=I(L),Y.invalidate().duration(Q).play(.01),(ts&&Y.vars.scrollY>=d||T>=d-1)&&oe.to({},{onUpdate:ce,duration:Q})}u&&u(te)},e.onWheel=function(){Y._ts&&Y.pause(),cn()-C>1e3&&(N=0,C=cn())},e.onChange=function(te,U,Q,T,L){if(qs!==N&&W(),U&&i&&b(R(T[2]===U?he+(te.startX-te.x):b()+U-T[1])),Q){w.offset&&O();var $=L[2]===Q,xe=$?se+te.startY-te.y:w()+Q-L[1],fe=I(xe);$&&xe!==fe&&(se+=fe-xe),w(fe)}(Q||U)&&Pi()},e.onEnable=function(){Eh(p,i?!1:"x"),Ne.addEventListener("refresh",ce),Yt(Me,"resize",ce),w.smooth&&(w.target.style.scrollBehavior="auto",w.smooth=b.smooth=!1),A.enable()},e.onDisable=function(){Eh(p,!0),$t(Me,"resize",ce),Ne.removeEventListener("refresh",ce),A.kill()},e.lockAxis=e.lockAxis!==!1,c=new Et(e),c.iOS=ts,ts&&!w()&&w(1),ts&&oe.ticker.add(ri),pe=c._dc,Y=oe.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:t_(w,w(),function(){return Y.pause()})},onUpdate:Pi,onComplete:pe.vars.onComplete}),c};Ne.sort=function(r){if(fn(r))return Le.sort(r);var e=Me.pageYOffset||0;return Ne.getAll().forEach(function(n){return n._sortY=n.trigger?e+n.trigger.getBoundingClientRect().top:n.start+Me.innerHeight}),Le.sort(r||function(n,i){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};Ne.observe=function(r){return new Et(r)};Ne.normalizeScroll=function(r){if(typeof r>"u")return Sn;if(r===!0&&Sn)return Sn.enable();if(r===!1){Sn&&Sn.kill(),Sn=r;return}var e=r instanceof Et?r:V3(r);return Sn&&Sn.target===e.target&&Sn.kill(),to(e.target)&&(Sn=e),e};Ne.core={_getVelocityProp:dp,_inputObserver:n_,_scrollers:Re,_proxies:ci,bridge:{ss:function(){Cr||ro("scrollStart"),Cr=cn()},ref:function(){return un}}};Uw()&&oe.registerPlugin(Ne);const Ga=({text:r,delayOffset:e=0,color:n,budget:i=.25})=>{const o=r.split(" "),l=Math.min(.015,i/Math.max(1,r.length));let u=0;return y.jsx("span",{style:{color:n},children:o.map((c,d)=>{const p=y.jsxs("span",{style:{display:"inline-block"},children:[c.split("").map((m,v)=>{const x=e+u*l;return u++,y.jsx("span",{className:"char-reveal",style:{animationDelay:`${x}s`,display:"inline-block"},children:m},v)}),d<o.length-1&&y.jsx("span",{style:{display:"inline-block"},children:" "})]},d);return d<o.length-1&&u++,p})})},B3=["Licensed & Insured","Residential","Commercial","Sewer Line Repair","Sewer Line Cleaning","Since 1991"],Th=()=>y.jsx(y.Fragment,{children:B3.map(r=>y.jsxs("div",{className:"plumber-partner-logo",children:[y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[y.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5",fill:"#8E2B27"}),y.jsx("path",{d:"M8 12.5l2.6 2.6L16 9.5",stroke:"#FEFEFF",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})]}),y.jsx("span",{className:"plumber-partner-text",style:{color:"#312C2D"},children:r})]},r))}),fx={home:{a:"Fourth-Generation",aShort:"4th-Generation",b:"Plumbing For Acadiana.",sub:"Locally owned and family operated in Crowley, Louisiana. Lawney May, Jr. has handled commercial and residential plumbing across Acadiana since 1991."},services:{a:"Sewer & Drains,",b:"Home Or Business.",sub:"Commercial and residential plumbing: sewer line repair and cleaning, drain problems and pipe work, from Crowley to Jennings, Eunice and Church Point."},about:{a:"Four Generations",b:"Of Plumbers.",sub:'James "Lawney" May, Jr. leads a locally owned, family-operated business. Licensed and insured, and serving Acadiana since 1991.'},work:{a:"Real Jobs,",b:"Around Acadiana.",sub:"Straight from our Facebook page: sewer line digs, pipe runs along brick homes, a generator hookup and a pressure test."},contact:{a:"Need A Plumber?",b:"Call Or Text Lawney.",sub:"Cell (337) 789-6671, office (337) 783-9003, or email jlplumbing25@outlook.com. Tell us about the job."}},wp={src:"./img/hero-desk.webp",mob:"./img/hero-mob.webp",alt:"Pressure gauge on a test fitting in front of the J & L Plumbing Service van in Crowley",w:1236,h:1230,pos:"25% 0%"},W3={home:wp,about:wp,services:{src:"./img/sewer-trench.webp",alt:"Open trench with a new green sewer line laid by J & L Plumbing Service",w:1200,h:1200,pos:"35% 55%"},work:{src:"./img/generator-hookup.webp",alt:"Generator hookup with regulator and pipe run by J & L Plumbing Service",w:1200,h:1200,pos:"40% 45%"},contact:{src:"./img/house-run.webp",alt:"Pipe run along a brick home by J & L Plumbing Service",w:1e3,h:1e3,pos:"45% 60%"}},H3=[{label:"Home",href:"#/",key:"home"},{label:"Services",href:"#/services",key:"services"},{label:"About Us",href:"#/about",key:"about"},{label:"Our Work",href:"#/work",key:"work"},{label:"Contact",href:"#/contact",key:"contact"}],U3=({view:r="home"})=>{const e=fx[r]||fx.home,n=W3[r]||wp,[i,o]=Bs.useState(!1);return y.jsxs("header",{className:"plumber-header-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');

        .plumber-header-section {
          position: relative;
          width: 100%;
          height: 100vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #FEFEFF;
        }
        
        .plumber-header-video {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: cover;
          object-position: 0% 0%;
          z-index: 0;
        }
        /* R2 fix 1: photo (graded in the file: contrast 1.1, saturation 1.15, slight warmth) sits right of the text column,
           so the J & L van lettering and the gauge stay crisp; a short white fade blends its left edge into the page */
        .plumber-header-media { position: absolute; top: 0; bottom: 0; right: 0; left: 49%; z-index: 0; }
        .plumber-header-media::after {
          content: ''; position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(90deg, #FEFEFF 0%, rgba(254,254,255,.6) 5%, rgba(254,254,255,0) 14%);
        }
        @media (max-width: 1100px) { .plumber-header-media { left: 44%; } }
        @media (min-width: 769px) { .plumber-hero-title.title-contact { font-size: min(56px, 4vw); line-height: 1.1; } }
        
        .plumber-header-veil {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: linear-gradient(90deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 50%);
          pointer-events: none;
        }
        .plumber-wordmark {
          display: flex !important;
          flex-direction: column;
          justify-content: center;
          min-height: 44px;
          font-family: 'Hubot Sans', 'Inter', sans-serif;
          font-weight: 800;
          font-size: 20px;
          line-height: 1;
          letter-spacing: -0.02em;
          color: #010000;
          text-decoration: none;
        }
        .plumber-wordmark span {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 9.5px;
          letter-spacing: 0.02em;
          color: #8E2B27;
          margin-top: 3px;
          white-space: nowrap;
        }
        .plumber-nav-item.is-current::before,
        .plumber-nav-item.is-current::after { color: #8E2B27; }
        .plumber-nav-item { min-height: 44px; display: inline-flex !important; align-items: center; }
        .plumber-nav-item::before, .plumber-nav-item::after { top: 9px; }
        .plumber-nav-item::after { top: calc(100% + 9px); }
        a.plumber-book-btn, a.plumber-view-services-btn { text-decoration: none; }
        .plumber-header-content {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .plumber-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30px 80px;
          width: 100%;
        }

        .plumber-nav-links {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 8px 18px 8px 10px;
          background: #FEFEFF;
          border-radius: 14px;
        }

        .plumber-nav-items-container {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-left: 20px;
        }

        .mobile-call { display: none; }
        .mobile-hamburger {
          min-width: 44px; min-height: 44px;
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 5px;
        }

        .plumber-book-btn.desktop-only {
          display: flex;
        }

        .plumber-book-btn.mobile-only {
          display: none;
        }

        .plumber-logo-link { display: inline-flex; align-items: center; min-height: 44px; }
        .plumber-logo-icon {
          height: 44px;
          width: auto;
          display: block;
          object-fit: contain;
        }

        .plumber-nav-item {
          position: relative;
          overflow: hidden;
          display: inline-block;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: transparent;
          text-decoration: none;
          cursor: pointer;
        }
        
        .plumber-nav-item::before,
        .plumber-nav-item::after {
          content: attr(data-text);
          position: absolute;
          left: 0;
          top: 0;
          color: #312C2D;
          transition: transform 0.3s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .plumber-nav-item::after {
          top: 100%;
        }

        .plumber-nav-item:hover::before,
        .plumber-nav-item:hover::after {
          transform: translateY(-100%);
        }

        .plumber-book-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #FEFEFF;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          outline: none;
          transition: transform 0.2s;
          min-height: 49px;
        }
        
        .plumber-book-btn:hover {
          transform: scale(1.02);
        }

        .plumber-book-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #8E2B27;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .plumber-book-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }
        
        .plumber-book-text {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #312C2D;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .plumber-book-btn:hover .plumber-book-icon {
          width: calc(100% - 10px);
        }
        
        .plumber-book-btn:hover .plumber-book-icon svg {
          left: calc(100% - 27.5px);
        }

        .plumber-book-btn:hover .plumber-book-text {
          color: #FEFEFF;
          transform: translateX(-39px);
        }

        .plumber-hero-body {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 50px 80px 40px 80px;
          gap: 80px;
          flex: 1;
        }

        .plumber-hero-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          gap: 9px;
        }

        @keyframes plumber-reveal-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .char-reveal {
          opacity: 0;
          display: inline-block;
          animation: plumber-reveal-up 0.34s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        .hero-b-short { display: none; }
        .plumber-hero-title {
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 64px;
          line-height: 70px;
          color: #5E5B58; /* R2 fix 1: a touch darker than #74716E so line one holds 4.5:1 over the photo */
          margin: 0;
        }

        .plumber-hero-subtitle {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 20px;
          line-height: 30px;
          color: #373736;
          margin: 0;
          max-width: 537px;
        }

        .plumber-view-services-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #010000;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          outline: none;
          transition: transform 0.2s;
          align-self: flex-start;
          min-height: 49px;
        }
        
        .plumber-view-services-btn:hover {
          transform: scale(1.02);
        }

        .plumber-view-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #FEFEFF;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .plumber-view-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }

        .plumber-view-text {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .plumber-view-services-btn:hover .plumber-view-icon {
          width: calc(100% - 10px);
        }

        .plumber-view-services-btn:hover .plumber-view-icon svg {
          left: calc(100% - 27.5px);
        }

        .plumber-view-services-btn:hover .plumber-view-text {
          color: #010000;
          transform: translateX(-39px);
        }

        .plumber-partners-container {
          position: relative;
          margin-top: auto;
          overflow: hidden;
          width: fit-content;
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }

        .plumber-partners-container:hover .plumber-partners-track {
          animation-play-state: paused;
        }

        .plumber-partners-sizer {
          display: flex;
          gap: 15px;
          visibility: hidden;
          pointer-events: none;
        }

        .plumber-partners-track {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          display: flex;
          width: max-content;
          animation: slide-infinite 10s linear infinite;
        }

        .plumber-partners-group {
          display: flex;
          gap: 15px;
          padding-right: 15px;
        }

        @keyframes slide-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .plumber-partner-logo {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          padding: 14px 16px;
          gap: 6px;
          height: 48px;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(4.05px);
          border-radius: 10px;
        }

        .plumber-partner-text {
          font-family: 'Inter';
          font-weight: 700;
          font-size: 16px;
          letter-spacing: -0.5px;
        }

        @media (max-width: 1024px) {
          .plumber-nav {
            padding: 20px 40px;
          }
          .plumber-hero-body {
            padding: 40px 40px 30px 40px;
          }
          .plumber-hero-title {
            font-size: 56px;
            line-height: 64px;
          }
        }
        
        @media (max-width: 768px) {
          .plumber-header-section {
            height: auto;
            min-height: 100vh;
          }
          .plumber-nav {
            padding: 20px;
            position: relative;
          }
          .plumber-nav-links {
            width: 100%;
            justify-content: space-between;
            padding: 10px 20px;
          }
          .plumber-nav-items-container {
            display: none;
            margin-left: 0;
          }
          .plumber-nav-items-container.open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 20px;
            right: 20px;
            background: #FEFEFF;
            padding: 20px;
            border-radius: 14px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            z-index: 100;
            gap: 15px;
            align-items: center;
          }
          .mobile-call {
            display: inline-flex; align-items: center; gap: 6px; margin-left: auto; margin-right: 8px;
            min-height: 44px; padding: 0 14px; border-radius: 10px; background: #8E2B27; color: #FEFEFF;
            font-family: 'Inter', sans-serif; font-weight: 600; font-size: 16px; text-decoration: none;
          }
          .mobile-hamburger {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .plumber-book-btn.desktop-only {
            display: none;
          }
          .plumber-book-btn.mobile-only {
            display: flex;
            width: 100%;
            justify-content: center;
            margin-top: 10px;
          }
          .plumber-nav-item {
            font-size: 16px;
          }
          .plumber-hero-body {
            padding: 20px 20px 40px 20px;
            gap: 40px;
            align-items: center;
            text-align: center;
          }
          .plumber-hero-text {
            align-items: center;
            text-align: center;
          }
          /* R2 fix 2: mobile photo fills the lower part of the hero only, whole gauge dial in frame (~50% 70% of the screen),
             top-only white fade so everything below the CTA is sharp and saturated */
          .plumber-header-media { left: 0; top: calc(47% + 44px); }
          .plumber-header-media::after { background: linear-gradient(180deg, #FEFEFF 0%, rgba(254,254,255,.55) 8%, rgba(254,254,255,0) 20%); }
          .plumber-header-media .plumber-header-video { object-position: 50% 45% !important; }
          .plumber-header-veil { background: linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 100%); display: none; }
          .plumber-header-video { object-position: 50% 45%; }
          .plumber-hero-title {
            font-size: 42px;
            line-height: 50px;
            color: #5E5B58;
          }
          .hero-br { display: none; }
          .hero-b-long { display: none; }
          .hero-b-short { display: inline; }
          .plumber-hero-subtitle {
            font-size: 16px;
            line-height: 26px;
          }
          .plumber-view-services-btn {
            align-self: center;
          }
          .plumber-partners-container {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .plumber-nav {
            padding: 15px 10px;
          }
          .plumber-hero-title {
            font-size: 41px;
            line-height: 46px;
          }
          .plumber-hero-subtitle {
            font-size: 16px;
            line-height: 25px;
          }
          .plumber-nav-links {
            gap: 10px;
          }
          .plumber-nav-item {
            font-size: 16px;
          }
          .plumber-book-btn {
            width: 100%;
            justify-content: center;
          }
          .plumber-view-services-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}),y.jsxs("picture",{className:`plumber-header-media media-${r}`,children:[n.mob&&y.jsx("source",{media:"(max-width: 768px)",srcSet:n.mob,width:936,height:1206}),y.jsx("img",{className:"plumber-header-video",src:n.src,alt:n.alt,width:n.w,height:n.h,fetchPriority:"high",style:{objectPosition:n.pos}})]},n.src),y.jsx("div",{className:"plumber-header-veil","aria-hidden":"true"}),y.jsxs("div",{className:"plumber-header-content",children:[y.jsxs("nav",{className:"plumber-nav",children:[y.jsxs("div",{className:"plumber-nav-links",children:[y.jsx("a",{href:"#/",className:"plumber-logo-link","aria-label":"J & L Plumbing Service, home",children:y.jsx("img",{src:"./img/logo.webp",alt:"J & L Plumbing Service, LLC logo",className:"plumber-logo-icon",width:300,height:249})}),y.jsxs("div",{className:`plumber-nav-items-container ${i?"open":""}`,children:[H3.map(l=>y.jsx("a",{href:l.href,className:`plumber-nav-item${r===l.key?" is-current":""}`,"data-text":l.label,"aria-current":r===l.key?"page":void 0,onClick:()=>o(!1),children:l.label},l.key)),y.jsxs("a",{href:"tel:+13377896671",className:"plumber-book-btn mobile-only",children:[y.jsx("div",{className:"plumber-book-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"plumber-book-text",children:"Call 337-789-6671"})]})]}),y.jsxs("a",{href:"tel:+13377896671",className:"mobile-call","aria-label":"Call J & L Plumbing at 337-789-6671",children:[y.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:y.jsx("path",{d:"M22 16.92V21C22 21.55 21.55 22 21 22C10.5 22 2 13.49 2 3C2 2.45 2.45 2 3 2H7.08C7.59 2 8.02 2.38 8.07 2.88L8.53 6.9C8.57 7.28 8.42 7.65 8.14 7.92L5.81 10.06C7.39 13.42 10.58 16.61 13.94 18.19L16.08 15.86C16.35 15.58 16.72 15.43 17.1 15.47L21.12 15.93C21.62 15.98 22 16.41 22 16.92Z",fill:"#FEFEFF"})}),y.jsx("span",{children:"Call"})]}),y.jsx("button",{type:"button",className:"mobile-hamburger","aria-label":i?"Close menu":"Open menu","aria-expanded":i,onClick:()=>o(!i),children:y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M4 12H20M4 6H20M4 18H20",stroke:"#000",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),y.jsxs("a",{href:"tel:+13377896671",className:"plumber-book-btn desktop-only",children:[y.jsx("div",{className:"plumber-book-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"plumber-book-text",children:"Call 337-789-6671"})]})]}),y.jsxs("div",{className:"plumber-hero-body",children:[y.jsxs("div",{className:"plumber-hero-text",children:[y.jsxs("h1",{className:`plumber-hero-title title-${r}`,children:[y.jsx("span",{className:e.aShort?"hero-b-long":void 0,children:y.jsx(Ga,{text:e.a,delayOffset:0,budget:.14},r+"a")}),e.aShort&&y.jsx("span",{className:"hero-b-short",children:y.jsx(Ga,{text:e.aShort,delayOffset:0,budget:.14},r+"as")}),y.jsx("br",{className:"hero-br"})," ",y.jsx("span",{className:e.bShort?"hero-b-long":void 0,children:y.jsx(Ga,{text:e.b,delayOffset:.06,budget:.18,color:"#010000"},r+"b")}),e.bShort&&y.jsx("span",{className:"hero-b-short",children:y.jsx(Ga,{text:e.bShort,delayOffset:.06,budget:.18,color:"#010000"},r+"bs")})]}),y.jsx("p",{className:"plumber-hero-subtitle",children:y.jsx(Ga,{text:e.sub,delayOffset:.08,budget:.14},r+"s")})]}),y.jsxs("a",{href:r==="services"?"#/contact":"tel:+13377896671",className:"plumber-view-services-btn",children:[y.jsx("div",{className:"plumber-view-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"black",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"plumber-view-text",children:r==="services"?"Contact Lawney":"Call 337-789-6671"})]}),y.jsxs("div",{className:"plumber-partners-container",children:[y.jsx("div",{className:"plumber-partners-sizer",children:y.jsx(Th,{})}),y.jsxs("div",{className:"plumber-partners-track",children:[y.jsx("div",{className:"plumber-partners-group",children:y.jsx(Th,{})}),y.jsx("div",{className:"plumber-partners-group",children:y.jsx(Th,{})})]})]})]})]})]})},dx=({target:r,suffix:e=""})=>{const[n,i]=G.useState(0),[o,l]=G.useState(!1),u=G.useRef(null);return G.useEffect(()=>{const c=new IntersectionObserver(([d])=>{d.isIntersecting&&l(!0)},{threshold:.1});return u.current&&c.observe(u.current),()=>c.disconnect()},[]),G.useEffect(()=>{if(!o)return;let c=0;const p=r/(2e3/16),m=setInterval(()=>{c+=p,c>=r?(i(r),clearInterval(m)):i(Math.ceil(c))},16);return()=>clearInterval(m)},[o,r]),y.jsxs("span",{ref:u,children:[n,e]})},pc=({text:r,delayOffset:e=0,color:n})=>{const i=r.split(" ");let o=0;return y.jsx("span",{style:{color:n},children:i.map((l,u)=>{const c=y.jsxs("span",{style:{display:"inline-block"},children:[l.split("").map((d,p)=>{const m=e+o*.015;return o++,y.jsx("span",{className:"char-reveal",style:{animationDelay:`${m}s`,display:"inline-block"},children:d},p)}),u<i.length-1&&y.jsx("span",{style:{display:"inline-block"},children:" "})]},u);return u<i.length-1&&o++,c})})},hx=()=>{const[r,e]=G.useState(!1),n=G.useRef(null);return G.useEffect(()=>{const i=new IntersectionObserver(([o])=>{o.isIntersecting&&e(!0)},{threshold:.2});return n.current&&i.observe(n.current),()=>i.disconnect()},[]),y.jsxs("section",{ref:n,className:`about-us-section ${r?"is-visible":""}`,children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&display=swap');

        .about-us-section {
          position: relative;
          width: 100%;
          max-width: 1600px;
          height: auto;
          background: #FEFEFF;
          margin: 0 auto;
          overflow: hidden;
          padding-bottom: 80px;
        }

        .reveal-up {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .about-us-section.is-visible .reveal-up {
          opacity: 1;
          transform: translateY(0);
        }

        .char-reveal {
          opacity: 0;
          transform: translateY(20px);
        }

        .about-us-section.is-visible .char-reveal {
          animation: charRevealAnim 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        @keyframes charRevealAnim {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-frame-131 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 20px;
          gap: 20px;
          position: relative;
          width: 100%;
          max-width: 1400px;
          margin: 80px auto 0 auto;
          box-sizing: border-box;
        }

        .about-why-choose-us {
          width: 100%;
          height: auto;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 16px;
          line-height: 26px;
          text-align: center;
          text-transform: capitalize;
          color: #8E2B27;
        }

        .about-group-3 {
          width: 100%;
          text-align: center;
        }

        .about-main-text {
          width: 100%;
          font-family: 'Oswald', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: clamp(30px, 4.2vw, 70px);
          line-height: 1.2;
          text-align: center;
          color: #010000;
          margin: 0;
          white-space: nowrap;
        }

        .about-image-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 0 10px;
          vertical-align: middle;
          position: relative;
          top: -8px;
        }

        .about-rectangle-1, .about-rectangle-2 {
          box-sizing: border-box;
          display: inline-block;
          width: 68px;
          height: 68px;
          background-position: center;
          background-size: cover;
          border: 2px solid #FEFEFF;
          filter: drop-shadow(0px 4px 4px rgba(206, 206, 206, 0.25));
          border-radius: 12px;
          position: relative;
        }
        
        .about-rectangle-1 {
          background-image: url('./img/wall-run.webp');
          transform: rotate(-6deg);
          margin-right: -15px;
          z-index: 1;
        }
        
        .about-rectangle-2 {
          background-image: url('./img/van-gauge.webp');
          transform: rotate(4.67deg);
          z-index: 2;
        }

        .about-frame-183 {
          position: relative;
          width: 100%;
          max-width: 1600px;
          margin: 60px auto 0 auto;
          height: 689px;
          background: #8E2B27;
          border-radius: 32px;
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          gap: 20px;
          padding: 0 40px;
          box-sizing: border-box;
        }

        .about-card-1, .about-card-2, .about-card-3 {
          position: relative;
          width: 492px;
          height: 556px;
          background: #FEFEFF;
          border-radius: 24px;
          flex-shrink: 0;
        }

        .about-card-img-1, .about-card-img-2, .about-card-img-3 {
          position: absolute;
          width: 339px;
          height: 277px;
          left: 133px;
          top: 20px;
          background-position: center;
          background-size: cover;
          border-radius: 12px;
        }
        .about-card-img-1 { background-image: url('./img/generator-hookup.webp'); }
        .about-card-img-2 { background-image: url('./img/house-run.webp'); }
        .about-card-img-3 { background-image: url('./img/sewer-trench.webp'); }

        .about-card-content-1, .about-card-content-2, .about-card-content-3 {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 0px;
          gap: 8px;
          position: absolute;
          width: 229px;
          height: 131px;
          left: 30px;
          top: 395px;
        }

        .about-card-title-1, .about-card-title-2, .about-card-title-3 {
          width: 229px;
          height: 75px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 65px;
          line-height: 75px;
          text-transform: capitalize;
          color: #8E2B27;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .about-card-desc-1, .about-card-desc-2, .about-card-desc-3 {
          width: 229px;
          height: 48px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #393938;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        @media (max-width: 1600px) {
          .about-frame-183 {
            overflow-x: auto;
            justify-content: flex-start;
            padding: 0 40px;
          }
        }

        @media (max-width: 1024px) {
          .about-frame-183 {
            border-radius: 0;
          }
        }

        @media (max-width: 768px) {
          .about-main-text {
            font-size: 32px;
            white-space: normal;
          }
          .about-main-text br {
            display: none;
          }
          .about-rectangle-1, .about-rectangle-2 {
            width: 40px;
            height: 40px;
          }
          .about-image-wrapper {
            top: -4px;
          }
          .about-card-img-1, .about-card-img-2, .about-card-img-3 {
            height: 250px;
          }
          .about-card-title-1, .about-card-title-2, .about-card-title-3 {
            font-size: 50px;
            line-height: 60px;
          }
        }
      `}),y.jsxs("div",{className:"about-frame-131",children:[y.jsx("div",{className:"about-why-choose-us reveal-up",style:{transitionDelay:"0.1s"},children:"Why Choose Us"}),y.jsx("div",{className:"about-group-3",children:y.jsxs("div",{className:"about-main-text",children:[y.jsx(pc,{text:"More Than ",delayOffset:.3}),y.jsxs("span",{className:"about-image-wrapper",children:[y.jsx("span",{className:"about-rectangle-1 reveal-up",role:"img","aria-label":"Pipe run along a brick wall",style:{transitionDelay:"0.4s"}}),y.jsx("span",{className:"about-rectangle-2 reveal-up",role:"img","aria-label":"Pressure gauge in front of the J & L van",style:{transitionDelay:"0.5s"}})]}),y.jsx(pc,{text:" Just Plumbing. Four Generations",delayOffset:.45}),y.jsx("br",{}),y.jsx(pc,{text:" Of Plumbers Behind Every Job Around Crowley,",delayOffset:.84}),y.jsx("br",{}),y.jsx(pc,{text:" Licensed, Insured And Family Operated.",delayOffset:1.6})]})})]}),y.jsxs("div",{className:"about-frame-183 reveal-up",style:{transitionDelay:"0.5s"},children:[y.jsxs("div",{className:"about-card-1",children:[y.jsx("div",{className:"about-card-img-1",role:"img","aria-label":"Gas regulator and pipe hookup on a generator against a metal building"}),y.jsxs("div",{className:"about-card-content-1",children:[y.jsx("div",{className:"about-card-title-1",children:y.jsx(dx,{target:1991})}),y.jsx("div",{className:"about-card-desc-1",children:"Serving the Acadiana area since 1991"})]})]}),y.jsxs("div",{className:"about-card-2",children:[y.jsx("div",{className:"about-card-img-2",role:"img","aria-label":"New pipe run along the base of a brick house"}),y.jsxs("div",{className:"about-card-content-2",children:[y.jsx("div",{className:"about-card-title-2",children:"4th"}),y.jsx("div",{className:"about-card-desc-2",children:"Generation plumber, Lawney May, Jr."})]})]}),y.jsxs("div",{className:"about-card-3",children:[y.jsx("div",{className:"about-card-img-3",role:"img","aria-label":"Open trench with a new green sewer line"}),y.jsxs("div",{className:"about-card-content-3",children:[y.jsx("div",{className:"about-card-title-3",children:y.jsx(dx,{target:7})}),y.jsx("div",{className:"about-card-desc-3",children:"Towns in our service area, Crowley to Jennings"})]})]})]})]})};function $3(r="(max-width: 899px)"){const[e,n]=G.useState(()=>typeof window<"u"&&window.matchMedia(r).matches);return G.useEffect(()=>{const i=window.matchMedia(r),o=()=>n(i.matches);return o(),i.addEventListener("change",o),()=>i.removeEventListener("change",o)},[r]),e}const px=()=>{const r=G.useRef(null),{scrollYProgress:e}=v3({target:r,offset:["start start","end end"]}),n=$3(),i=bi(e,[0,.5],n?[0,-12]:[0,-1500],{clamp:!0}),o=bi(e,[0,.5],n?[0,12]:[0,1500],{clamp:!0}),l=b=>Math.min(1,Math.max(0,b)),u=bi(e,b=>n?1-l((b-.05)/.25):1),c=bi(e,[.1,.25],[1,0],{clamp:!0}),d=bi(e,[.1,.25],[0,50],{clamp:!0}),p=bi(e,b=>b>=.25?"none":"flex"),m=bi(e,n?[.05,.4]:[.15,.5],n?[.8,1]:[0,1],{clamp:!0}),v=bi(e,b=>n?l((b-.03)/.15):1),[x,w]=G.useState(!1);return KC(e,"change",b=>{b>=(n?.35:.55)&&!x&&w(!0)}),y.jsxs("section",{ref:r,className:"emergency-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:ital,wght@0,300..800;1,300..800&display=swap');

        .emergency-section {
          position: relative;
          width: 1600px;
          height: 200vh; /* Reduced height so it feels like a natural scroll */
          background: #FEFEFF;
          margin: 0 auto;
          flex: none;
          order: 2;
          flex-grow: 0;
        }

        .emergency-sticky-container {
          position: sticky;
          top: 0;
          width: 1600px;
          height: 100vh;
          overflow: hidden;
        }

        .emergency-frame-142 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 61px;
          position: absolute;
          width: 1092px;
          height: 399px;
          left: 254px;
          top: calc(50% - 399px/2 - 0.5px);
        }

        .emergency-frame-141 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 10px;
          width: 1092px;
          height: 250px;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-title-top {
          width: 1092px;
          height: 120px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 120px;
          text-align: center;
          text-transform: capitalize;
          color: #8E2B27;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-title-bottom {
          width: 1092px;
          height: 120px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 120px;
          text-align: center;
          text-transform: capitalize;
          white-space: nowrap;
          color: #010000;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-frame-140 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          width: 90px;
          height: 88px;
          position: absolute;
          bottom: 120px;
          left: calc(50% - 45px);
          z-index: 5;
        }

        .emergency-mouse-icon {
          width: 64px;
          height: 64px;
          flex: none;
          order: 0;
          flex-grow: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: scaleY(-1);
        }

        .emergency-scroll-text {
          width: 90px;
          height: 24px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-align: center;
          text-transform: capitalize;
          color: #393938;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        /* NEW CARD STYLES */
        .emergency-popup-card-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 30px;
          position: absolute;
          width: 563px;
          height: 650.34px;
          left: 519px;
          top: calc(50% - 650.34px/2 - 0.4px);
          z-index: 10;
        }

        .emergency-popup-card {
          width: 563px;
          height: 573px;
          background: #FEFEFF;
          border-radius: 25.7136px;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
          box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.1);
        }

        .emergency-popup-image {
          position: absolute;
          width: 563.29px;
          height: 380.08px;
          left: -0.14px;
          top: 0px;
          background-image: url('./img/sewer-dig.webp');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          border-radius: 25.7136px 25.7136px 0px 0px;
        }

        .emergency-popup-services {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 0px;
          position: absolute;
          width: 448.74px;
          height: 137.41px;
          left: calc(50% - 448.74px/2);
          top: 406.19px;
        }

        .emergency-service-row {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          padding: 0px;
          gap: 13.66px;
          height: 45.8px;
          flex: none;
          flex-grow: 0;
        }

        .emergency-light {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #ff3a31;
          box-shadow: 0 0 8px #ff3a31, 0 0 16px #ff3a31;
          animation: emergency-pulse 1s ease-in-out infinite alternate;
          flex: none;
        }

        @keyframes emergency-pulse {
          0% {
            transform: scale(0.8);
            box-shadow: 0 0 4px #ff3a31, 0 0 8px #ff3a31;
            opacity: 0.7;
          }
          100% {
            transform: scale(1.2);
            box-shadow: 0 0 12px #ff3a31, 0 0 24px #ff3a31;
            opacity: 1;
          }
        }

        .emergency-service-text {
          height: 34px;
          font-family: 'Host Grotesk';
          font-style: normal;
          font-weight: 300;
          font-size: 24px;
          line-height: 34px;
          text-align: center;
          text-transform: capitalize;
          color: #373637;
          flex: none;
          white-space: nowrap;
        }

        .emergency-btn-wrapper {
          text-decoration: none;
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 8px 18px 8px 47.34px;
          width: 383.37px;
          height: 47.34px;
          background: #8E2B27;
          border-radius: 8.03549px;
          flex: none;
          order: 1;
          flex-grow: 0;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .emergency-btn-wrapper:hover {
          transform: scale(1.02);
        }

        .emergency-btn-icon-bg {
          position: absolute;
          left: 8px;
          top: 8px;
          width: 31.34px;
          height: 31.34px;
          background: #FEFEFF;
          border-radius: 6.42839px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
          z-index: 1;
        }

        .emergency-btn-wrapper:hover .emergency-btn-icon-bg {
          width: calc(100% - 16px);
        }

        .emergency-btn-icon-bg svg {
          position: absolute;
          left: 5.67px;
          z-index: 2;
          transition: left 0.3s ease;
        }

        .emergency-btn-wrapper:hover .emergency-btn-icon-bg svg {
          left: calc(100% - 25.67px);
        }

        .emergency-btn-text {
          height: 21px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 20px;
          line-height: 21px;
          letter-spacing: -0.01em;
          text-transform: capitalize;
          color: #FEFEFF;
          white-space: nowrap;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .emergency-btn-wrapper:hover .emergency-btn-text {
          color: #8E2B27;
          transform: translateX(-31.34px);
        }
      `}),y.jsxs("div",{className:"emergency-sticky-container",children:[y.jsx(kt.div,{className:"emergency-frame-142",children:y.jsxs("div",{className:"emergency-frame-141",children:[y.jsx(kt.div,{className:"emergency-title-top",style:{x:i,opacity:u},children:"Sewer Or Drain Problem?"}),y.jsx(kt.div,{className:"emergency-title-bottom",style:{x:o,opacity:u},children:"Call Or Text Lawney."})]})}),y.jsxs(kt.div,{className:"emergency-frame-140",style:{opacity:c,y:d,display:p,pointerEvents:"none"},children:[y.jsx("div",{className:"emergency-mouse-icon",children:y.jsxs("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"14",y:"8",width:"36",height:"48",rx:"18",stroke:"black",strokeWidth:"1.5"}),y.jsx("path",{d:"M32 20.5V26",stroke:"black",strokeWidth:"1.5",strokeLinecap:"round"})]})}),y.jsx("div",{className:"emergency-scroll-text",children:"Scroll Down"})]}),y.jsxs(kt.div,{className:"emergency-popup-card-wrapper",style:{scale:m,opacity:v},children:[y.jsxs("div",{className:"emergency-popup-card",children:[y.jsx("div",{className:"emergency-popup-image",role:"img","aria-label":"Dug-out sewer line repair in Crowley, with the new green pipe exposed"}),y.jsxs("div",{className:"emergency-popup-services",children:[y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Sewer Line Repair"}),y.jsx("div",{className:"emergency-light"})]}),y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Sewer Line Cleaning"}),y.jsx("div",{className:"emergency-light"})]}),y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Drain Problems"}),y.jsx("div",{className:"emergency-light"})]})]})]}),y.jsxs(kt.a,{href:"tel:+13377896671","aria-label":"Call or text Lawney at 337-789-6671",className:"emergency-btn-wrapper",initial:{y:50,opacity:0},animate:x?{y:0,opacity:1}:{y:50,opacity:0},transition:{duration:.5,ease:"easeOut"},children:[y.jsx("div",{className:"emergency-btn-icon-bg",children:y.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M17.065 14.0733C16.89 14.0733 16.715 14.04 16.5483 13.9733L13.8817 12.9067C13.4317 12.7233 12.915 12.8483 12.59 13.2067L11.3733 14.54C9.17333 13.415 7.02333 11.3817 5.79 9.07333L6.965 7.69833C7.265 7.34 7.365 6.84833 7.20667 6.39833L6.14 3.73167C5.92333 3.19 5.39 2.83167 4.815 2.83167H3.94833C3.17333 2.83167 2.47333 3.42333 2.50667 4.215C2.69 8.78167 4.965 12.8983 8.32333 15.6567C11.165 17.9733 14.615 19.1483 18.1567 19.1483C18.2317 19.1483 18.315 19.1483 18.3983 19.14C19.165 19.0817 19.74 18.4233 19.74 17.64V16.69C19.74 15.2233 18.54 14.0733 17.065 14.0733Z",fill:"#8E2B27"})})}),y.jsx("div",{className:"emergency-btn-text",children:"Call Or Text 337-789-6671"})]})]})]})]})},Ch=()=>{const r=Fw();return y.jsxs("section",{className:"services-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap');

        .services-section {
          width: 1600px;
          height: 1384px;
          background: #FEFEFF;
          flex: none;
          order: 4;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
        }

        .services-header-frame {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          gap: 30px;
          position: absolute;
          width: 1440px;
          height: 302px;
          left: 80px;
          top: 42px;
        }

        .services-title-frame {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          gap: 9px;
          width: 464px;
          height: 207px;
          flex: none;
          order: 0;
          flex-grow: 0;
        }

        .services-title {
          width: 464px;
          height: 120px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #010000;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
          margin: 0;
        }

        .services-description {
          width: 464px;
          height: 78px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #010000;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
          margin: 0;
        }
        
        .services-highlight {
          color: #8E2B27;
        }

        .services-progress-group {
          width: 1440px;
          height: 65px;
          flex: none;
          order: 1;
          flex-grow: 0;
          position: relative;
        }

        .services-progress-bar {
          position: absolute;
          width: 1440px;
          height: 65px;
          left: 0px;
          top: 0px;
          background: #8E2B27;
          border-radius: 14px;
          transform-origin: left;
        }

        .services-progress-text-left {
          position: absolute;
          width: 135px;
          height: 26px;
          left: 27px;
          top: 19px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 300;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .services-progress-text-right {
          position: absolute;
          right: 27px;
          top: 19px;
          white-space: nowrap;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .services-dashed-line {
          position: absolute;
          width: 1440px;
          height: 0px;
          left: calc(50% - 1440px/2);
          top: 357px;
          border: 1px dashed #D6D7D7;
        }
        
        .services-number {
          position: absolute;
          height: 20px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 20px;
          text-transform: capitalize;
          color: #D4D5D4;
        }

        .services-cards-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 0px;
          position: absolute;
          width: 1439px;
          height: 771px;
          left: 80px;
          top: 437px;
          overflow: hidden;
          border-radius: 32px;
        }

        .services-cards-video {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: cover;
          z-index: 0;
        }

        .services-card {
          box-sizing: border-box;
          width: 360px;
          height: 771px;
          background: transparent;
          border: 1px solid #EAEBEB;
          flex: none;
          flex-grow: 0;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }
        
        .services-card-1 { order: 0; }
        .services-card-2 { order: 1; }
        .services-card-3 { order: 2; }
        .services-card-4 { order: 3; }

        .services-card-image {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }

        .services-card-gradient {
          position: absolute;
          width: 359px;
          height: 175px;
          left: 0px;
          bottom: 0px;
          background: linear-gradient(360deg, #FEFEFF 57.86%, rgba(255, 255, 255, 0) 100%);
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }

        .services-card:hover .services-card-image,
        .services-card:hover .services-card-gradient,
        .services-card:hover .services-hidden-text {
          opacity: 1;
        }

        .services-card-title {
          position: absolute;
          left: 30px;
          right: 30px;
          bottom: 30px;
          height: auto;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 32px;
          line-height: 38px;
          text-transform: capitalize;
          color: #242120;
        }
        
        .services-hidden-text {
          position: absolute;
          width: 282px;
          height: 72px;
          left: 30px;
          top: 30px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #FEFEFF;
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }
      `}),y.jsxs("div",{className:"services-header-frame",children:[y.jsxs(kt.div,{className:"services-title-frame",initial:r?!1:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{duration:.6},children:[y.jsx("h2",{className:"services-title",children:"Services"}),y.jsxs("p",{className:"services-description",children:["Commercial and residential plumbing, from ",y.jsx("span",{className:"services-highlight",children:"Sewer Line Repair And Cleaning"})," to drain problems, for homes and businesses across Acadiana."]})]}),y.jsxs("div",{className:"services-progress-group",children:[y.jsx(kt.div,{className:"services-progress-bar",initial:r?!1:{scaleX:0},whileInView:{scaleX:1},viewport:{once:!1,amount:.1},transition:{duration:1.2,ease:"easeInOut"}}),y.jsx(kt.div,{className:"services-progress-text-left",initial:r?!1:{opacity:0},whileInView:{opacity:1},viewport:{once:!1,amount:.1},transition:{delay:.8,duration:.5},children:"Since 1991"}),y.jsx(kt.div,{className:"services-progress-text-right",initial:r?!1:{opacity:0},whileInView:{opacity:1},viewport:{once:!1,amount:.1},transition:{delay:1,duration:.5},children:"Four generations of plumbing"})]})]}),y.jsx("div",{className:"services-dashed-line"}),y.jsxs("div",{className:"services-cards-container",children:[y.jsxs("div",{className:"services-card services-card-1",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/sewer-dig.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"We repaired and cleaned out this sewer line for a homeowner in Crowley."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Sewer Line Repair"})]}),y.jsxs("div",{className:"services-card services-card-2",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/sewer-trench.webp')"}}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Sewer Lines & Drains"})]}),y.jsxs("div",{className:"services-card services-card-3",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/generator-hookup.webp')"}}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Commercial Plumbing"})]}),y.jsxs("div",{className:"services-card services-card-4",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/house-run.webp')"}}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Residential Plumbing"})]})]})]})},Ph=()=>{const r=Fw();return y.jsxs("section",{className:"testimonial-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');

        .testimonial-section {
          width: 1600px;
          height: 1209px;
          background: #8E2B27;
          border-radius: 40px;
          overflow: hidden;
          flex: none;
          order: 5;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 30px 40px;
          box-sizing: border-box;
        }

        .testimonial-top-frame {
          position: absolute;
          width: 1520px;
          height: 652px;
          left: 40px;
          top: 40px;
          background: #FEFEFF;
          border-radius: 32px;
          overflow: hidden;
        }

        .testimonial-top-image {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          background: url('./img/house-run.webp');
          background-size: cover;
          background-position: center;
        }

        .testimonial-title {
          position: absolute;
          width: 447px;
          height: 120px;
          left: 60px;
          top: 59px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #FEFEFF;
          margin: 0;
        }

        .testimonial-floating-card {
          position: absolute;
          width: 347px;
          height: 411px;
          left: 56px;
          top: 196px; /* R2 fix 7: card starts below the 'Reviews' baseline */
          background: rgba(0, 0, 0, 0.5);
          border-radius: 24px;
          backdrop-filter: blur(10px);
        }

        .floating-card-quote-large {
          position: absolute;
          width: 287px;
          height: auto;
          left: 30px;
          top: 30px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 24px;
          line-height: 28px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .floating-card-line {
          position: absolute;
          width: 287px;
          height: 1px;
          left: 30px;
          top: 186px;
          background: #FEFEFF;
        }

        .floating-card-quote-small {
          position: absolute;
          width: 287px;
          height: 72px;
          left: 30px;
          top: 207px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .author-info-group {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          padding: 0px;
          gap: 12px;
          position: absolute;
          width: 194px;
          height: 45px;
          left: 30px;
        }
        
        .floating-card-author {
          top: 336px;
        }
        
        .review-card-author {
          top: 342px;
        }

        .testimonial-top-image::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 60%), linear-gradient(100deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.25) 62%, rgba(0,0,0,0.6) 100%); pointer-events: none; }
        /* R2 fix 7 (J&L): left dark gradient behind 'Reviews' + pull quote; fix 4: customers' words keep their own casing */
        .floating-card-quote-large, .floating-card-quote-small, .review-card-quote { text-transform: none !important; }
        .floating-card-quote-large, .floating-card-quote-small { color: rgba(254,254,255,0.95) !important; }
        .testimonial-floating-card { background: rgba(0,0,0,0.6) !important; }
        .rating-group { z-index: 1; text-shadow: 0 2px 16px rgba(0,0,0,0.45); }
        .fb-link { color: inherit; text-decoration: underline; text-underline-offset: 3px; display: inline-flex; min-height: 44px; align-items: center; }
        .fb-rec { gap: 8px !important; align-items: center; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 500; color: #8E2B27; width: auto !important; }
        .author-avatar {
          display: flex; align-items: center; justify-content: center;
          color: #FEFEFF; font-family: 'Hubot Sans', sans-serif; font-weight: 700; font-size: 15px;
          width: 45px;
          height: 45px;
          background: #8E2B27;
          background-size: cover;
          background-position: center;
          border-radius: 50%;
          flex: none;
          order: 0;
          flex-grow: 0;
        }

        .author-text-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          width: 137px;
          height: 42px;
          flex: none;
          order: 1;
          flex-grow: 0;
        }

        .author-name {
          width: 137px;
          height: 24px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 18px;
          line-height: 24px;
          text-transform: capitalize;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }
        
        .author-name-light { color: #FEFEFF; }
        .author-name-dark { color: #4D3130; }

        .author-role {
          width: 137px;
          height: 20px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 20px;
          text-transform: capitalize;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }
        
        .author-role-light { color: #FEFEFF; }
        .author-role-dark { color: #4D3130; }

        .rating-group {
          position: absolute;
          height: 146px;
          right: 60px;
          bottom: 60px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: flex-end;
        }

        .rating-score-row {
          display: flex;
          flex-direction: row;
          align-items: baseline;
        }

        .rating-score-large {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .rating-score-small {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 26px;
          line-height: 30px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .rating-text {
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
          margin-top: 0px;
        }

        .review-card {
          position: absolute;
          width: 490px;
          height: 417px;
          top: 723px;
          background: #FEFEFF;
          border-radius: 16px;
        }
        
        .review-card-1 { left: 40px; }
        .review-card-2 { left: 555px; }
        .review-card-3 { left: 1070px; }

        .review-card-quote {
          position: absolute;
          width: 411px;
          height: 144px;
          left: 30px;
          top: 62px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 24px;
          text-transform: capitalize;
          color: #4D3130;
        }

        .stars-group {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 0px;
          gap: 2px;
          position: absolute;
          width: 68px;
          height: 12px;
          left: 30px;
          top: 30px;
        }

        .star-ellipse {
          width: 12px;
          height: 12px;
          background: #8E2B27;
          border-radius: 50%;
          flex: none;
          flex-grow: 0;
        }

        .review-card-line {
          position: absolute;
          width: 404px;
          height: 1px;
          left: 30px;
          top: 276px;
          background: #FFF0EB;
        }
      `}),y.jsxs(kt.div,{className:"testimonial-top-frame",initial:r?!1:{opacity:0,y:60},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{duration:.8,ease:"easeOut"},children:[y.jsx("div",{className:"testimonial-top-image"}),y.jsx("h2",{className:"testimonial-title",children:"Reviews"}),y.jsxs(kt.div,{className:"testimonial-floating-card",initial:r?!1:{opacity:0,x:-40},whileInView:{opacity:1,x:0},viewport:{once:!1,amount:.1},transition:{delay:.5,duration:.6,ease:"easeOut"},children:[y.jsx("div",{className:"floating-card-quote-large",children:"“I can not recommend Mr May enough.”"}),y.jsx("div",{className:"floating-card-line"}),y.jsx("div",{className:"floating-card-quote-small",children:"“He was wiling to come to my home on a Friday afternoon after hours to fix a busted pipe. And he stayed and finished well into the dark. Great guy!”"}),y.jsxs("div",{className:"author-info-group floating-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"HB"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name",style:{color:"#FEFEFF"},children:"Hannah B."}),y.jsx("div",{className:"author-role",style:{color:"#FEFEFF"},children:"Facebook recommendation, Oct 2026"})]})]})]}),y.jsxs("div",{className:"rating-group",children:[y.jsxs("div",{className:"rating-score-row",children:[y.jsx("div",{className:"rating-score-large",children:"4th"}),y.jsx("div",{className:"rating-score-small",children:"gen"})]}),y.jsx("div",{className:"rating-text",children:"Fourth-generation plumber"})]})]}),y.jsxs(kt.div,{className:"review-card review-card-1",initial:r?!1:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{delay:.3,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group fb-rec",children:[y.jsx("span",{className:"star-ellipse"}),"Recommends on Facebook"]}),y.jsx("div",{className:"review-card-quote",children:"“Always reliable, timely and provides great advice for maintenance of work completed. We have used their professional services for many years - excellent choice for all plumbing needs. I highly recommend J & L.”"}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"JD"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"Jean D., Crowley LA"}),y.jsx("div",{className:"author-role author-role-dark",children:"Facebook recommendation, July 2026"})]})]})]}),y.jsxs(kt.div,{className:"review-card review-card-2",initial:r?!1:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{delay:.5,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group fb-rec",children:[y.jsx("span",{className:"star-ellipse"}),"On our Facebook page"]}),y.jsx("div",{className:"review-card-quote",children:'“J & L Plumbing Service, LLC is a locally owned, family-operated business led by James "Lawney" May, Jr. As a fourth-generation plumber, Lawney has been serving the Acadiana area since 1991.”'}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"JL"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"J & L Plumbing Service"}),y.jsx("div",{className:"author-role author-role-dark",children:"Our own words, Facebook intro"})]})]})]}),y.jsxs(kt.div,{className:"review-card review-card-3",initial:r?!1:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{delay:.7,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group fb-rec",children:[y.jsx("span",{className:"star-ellipse"}),"More on Facebook"]}),y.jsx("div",{className:"review-card-quote",children:"Sewer line jobs, pipe runs, hookups and frozen-pipe tips. Lawney posts recent work on our Facebook page."}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"f"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:y.jsx("a",{className:"fb-link",href:"https://www.facebook.com/jlplumbingcrowley",target:"_blank",rel:"noopener noreferrer",children:"Facebook page"})}),y.jsx("div",{className:"author-role author-role-dark",children:"Photos, posts and updates"})]})]})]})]})},_m="./img/sewer-dig.webp",r_="./img/wall-run.webp",i_="./img/van-gauge.webp",Sm="./img/house-run.webp",bm="./img/meter-riser.webp",s_="./img/generator-hookup.webp",o_="./img/sewer-trench.webp",km="./img/slab-run.webp",mc=[_m,bm,Sm],gc=[r_,s_,_m],yc=[i_,o_,km],vc=[Sm,km,bm],xc={[_m]:"Sewer line repair dug out in Crowley, with the new green pipe exposed",[r_]:"New pipe run along the base of a brick wall",[i_]:"Pressure gauge on a test fitting in front of the J & L Plumbing van",[Sm]:"Pipe run along the side of a brick house",[bm]:"Pipe riser beside a meter at a brick home",[s_]:"Regulator and pipe hookup on a red generator against a metal building",[o_]:"Open trench with a new green sewer line",[km]:"Long pipe run across a concrete slab by a metal building"},Y3={enter:{y:"100%"},center:{y:0},exit:{y:"-100%"}},X3={enter:{y:"-100%"},center:{y:0},exit:{y:"100%"}},G3={enter:{x:"100%"},center:{x:0},exit:{x:"-100%"}},K3={enter:{x:"-100%"},center:{x:0},exit:{x:"100%"}},mx=()=>{const[r,e]=G.useState(!1),[n,i]=G.useState(0);return G.useEffect(()=>{let o;return r&&(o=setInterval(()=>{i(l=>l+1)},3e3)),()=>clearInterval(o)},[r]),y.jsxs(kt.section,{className:"projects-section",onViewportEnter:()=>e(!0),onViewportLeave:()=>e(!1),viewport:{amount:.3},children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');

        .projects-section {
          width: 1600px;
          height: 1168px;
          background: #FEFEFF;
          flex: none;
          order: 6;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          overflow: hidden;
        }

        .projects-title {
          position: absolute;
          width: 1000px;
          height: 160px;
          left: calc(50% - 1000px/2);
          top: 80px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          text-align: center;
          text-transform: capitalize;
          color: #010000;
          margin: 0;
        }

        /* Center Cross Images */
        .project-frame-top {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 130px);
          top: 260px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-right {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% + 150px);
          top: 540px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-left {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 410px);
          top: 540px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-bottom {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 130px);
          top: 820px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-img {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          left: 0;
          top: 0;
        }

        /* Center Badge Group */
        .project-badge-group {
          position: absolute;
          width: 207px;
          height: 153px;
          left: calc(50% - 103.5px);
          top: 593.5px;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .badge-svg {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: contain;
        }

        .badge-text {
          position: relative;
          z-index: 4;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 13px;
          line-height: 21px;
          text-transform: capitalize;
          color: #181819;
          background: #FEFEFF;
          padding: 8px 16px;
          border-radius: 20px;
        }
      `}),y.jsxs("h2",{className:"projects-title",children:["Fresh Off",y.jsx("br",{}),"Our Job Sites"]}),y.jsx("div",{className:"project-frame-top",children:y.jsx(Za,{initial:!1,children:y.jsx(kt.img,{className:"project-img",src:mc[n%mc.length],alt:xc[mc[n%mc.length]],width:340,height:340,variants:Y3,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-right",children:y.jsx(Za,{initial:!1,children:y.jsx(kt.img,{className:"project-img",src:gc[n%gc.length],alt:xc[gc[n%gc.length]],width:340,height:340,variants:K3,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-left",children:y.jsx(Za,{initial:!1,children:y.jsx(kt.img,{className:"project-img",src:yc[n%yc.length],alt:xc[yc[n%yc.length]],width:340,height:340,variants:G3,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-bottom",children:y.jsx(Za,{initial:!1,children:y.jsx(kt.img,{className:"project-img",src:vc[n%vc.length],alt:xc[vc[n%vc.length]],width:340,height:340,variants:X3,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsxs("div",{className:"project-badge-group",children:[y.jsx("img",{className:"badge-svg",src:"./img/badge.svg",alt:"","aria-hidden":"true",width:208,height:154}),y.jsx("span",{className:"badge-text",children:"Crowley, LA"})]})]})},gx=[{id:"emergency",tabTitle:"Sewer Lines",tabSub:"Repair & cleaning",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[y.jsx("path",{d:"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"}),y.jsx("path",{d:"M12 8V12L15 15"})]}),priceAmount:"Sewer Lines",priceMo:"",desc:"When a sewer line breaks or backs up, we dig down to it, repair it and clean the line out, like the job we did for a homeowner in Crowley. Got a sewer line or drain problem? Call or text Lawney.",features:["Sewer Line Repair","Sewer Line Cleaning","Drain Problems","Dig-Outs To The Line","Crowley & Acadiana"]},{id:"home",tabTitle:"Residential",tabSub:"Homes across Acadiana",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsx("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:y.jsx("path",{d:"M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"})}),priceAmount:"Homes",priceMo:"",desc:"Plumbing for homes from Crowley to Rayne, Jennings, Eunice and Church Point: from a busted pipe to a new pipe run along the house, with good advice on keeping the work in shape afterwards.",features:["Busted Pipes","Pipe Runs","Maintenance Advice","Licensed & Insured","Family Operated"]},{id:"custom",tabTitle:"Commercial",tabSub:"Businesses & buildings",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[y.jsx("path",{d:"M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"}),y.jsx("path",{d:"M14 2V8H20"})]}),priceAmount:"Commercial",priceMo:"",desc:"Commercial plumbing for businesses around Acadiana: long pipe runs across the slab, hookups at the equipment, and a pressure test with the gauge before the job is signed off.",features:["Commercial Plumbing","Equipment Hookups","Pipe Runs","Pressure Testing","Licensed & Insured"]}],yx=()=>{const[r,e]=G.useState(0),n=gx[r];return y.jsxs("section",{className:"pricing-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .pricing-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 7;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 80px 0;
          display: flex;
          justify-content: center;
        }

        .pricing-container {
          width: 1440px;
          background: #242524;
          border-radius: 32px;
          padding: 80px;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          position: relative;
        }

        .pricing-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
        }

        .pricing-title-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .pricing-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          letter-spacing: -2px;
          color: #FEFEFF;
          margin: 0;
        }

        .pricing-title-gray {
          color: #8D8D8C;
        }

        .pricing-trusted {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 20px;
        }

        .trusted-avatars {
          display: flex;
          flex-direction: row;
        }

        .trusted-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid #242524;
          margin-left: -12px;
          background-size: cover;
          background-position: center;
        }
        
        .trusted-avatar:first-child {
          margin-left: 0;
        }

        .trusted-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .trusted-stars {
          display: flex;
          gap: 4px;
        }

        .trusted-star {
          width: 10px;
          height: 10px;
          background: #25C898;
          border-radius: 50%;
        }

        .trusted-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #FEFEFF;
          font-weight: 500;
        }

        .pricing-content {
          display: flex;
          flex-direction: row;
          gap: 30px;
        }

        /* Left Column */
        .pricing-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .pricing-options-card {
          background: #F7F5EA;
          border-radius: 24px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pricing-option {
          background: #FEFEFF;
          border-radius: 16px;
          padding: 20px 24px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: box-shadow 0.2s ease;
        }

        .pricing-option-active {
          box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.05);
        }

        .option-left {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
        }

        .option-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease;
        }

        .option-text-col {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .option-title-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .option-title {
          font-family: 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: #1B1A1B;
        }

        .option-badge {
          background: #25C898;
          border-radius: 20px;
          padding: 4px 10px;
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: #FEFEFF;
        }

        .option-price {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #676667;
        }

        .option-radio {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #EBEAEB;
        }

        .option-radio-active {
          background: #1B1A1B;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .discovery-call-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 0 10px;
        }

        .discovery-text {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 24px;
          color: #FEFEFF;
          max-width: 350px;
        }

        .discovery-text span {
          color: #25C898;
        }

        .discovery-author {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 12px;
        }

        .pricing-author-pic {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #8E2B27;
          color: #FEFEFF;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Hubot Sans', sans-serif; font-weight: 800; font-size: 20px;
          background-size: cover;
          position: relative;
        }
        
        .author-badge {
          position: absolute;
          width: 16px;
          height: 16px;
          background: #25C898;
          border-radius: 50%;
          border: 2px solid #242524;
          bottom: -2px;
          right: -2px;
        }

        .pricing-author-details {
          display: flex;
          flex-direction: column;
        }

        .pricing-author-name {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #FEFEFF;
        }

        .pricing-author-role {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #8D8D8C;
        }

        /* Right Column */
        .pricing-right {
          flex: 1.2;
          background: #373637;
          border-radius: 24px;
          padding: 50px;
          display: flex;
          flex-direction: column;
        }
        
        .right-top-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 30px;
        }

        .price-display {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .starts-at {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #E0E1E1;
        }

        .price-amount {
          font-family: 'Hubot Sans', sans-serif;
          font-size: 64px;
          font-weight: 600;
          color: #FEFEFF;
          display: flex;
          align-items: baseline;
          line-height: 1;
        }

        .price-mo {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          color: #E0E1E1;
          font-weight: 400;
          margin-left: 5px;
        }

        .pricing-get-started-btn {
          text-decoration: none;
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #F7F5EA;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          outline: none;
          transition: transform 0.2s;
          min-height: 49px;
        }
        
        .pricing-get-started-btn:hover {
          transform: scale(1.02);
        }

        .pricing-btn-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #8E2B27;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .pricing-btn-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }
        
        .pricing-btn-text {
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 600;
          font-size: 16px;
          color: #1B1A1B;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
        }

        .pricing-get-started-btn:hover .pricing-btn-icon {
          width: calc(100% - 10px);
        }
        
        .pricing-get-started-btn:hover .pricing-btn-icon svg {
          left: calc(100% - 27.5px);
        }
        
        .pricing-get-started-btn:hover .pricing-btn-text {
          color: #FEFEFF;
        }

        .pricing-desc {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 24px;
          color: #FEFEFF;
          max-width: 450px;
          margin-bottom: 50px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .feature-icon {
          width: 20px;
          height: 20px;
          background: #FEFEFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: none;
        }

        .feature-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #FEFEFF;
          line-height: 20px;
        }
      `}),y.jsxs("div",{className:"pricing-container",children:[y.jsxs("div",{className:"pricing-header",children:[y.jsxs("div",{className:"pricing-title-col",children:[y.jsx("h2",{className:"pricing-title",children:"What Do You"}),y.jsx("h2",{className:"pricing-title pricing-title-gray",children:"Need Plumbed?"})]}),y.jsxs("div",{className:"pricing-trusted",children:[y.jsxs("div",{className:"trusted-avatars",children:[y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/sewer-dig.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/wall-run.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/van-gauge.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/generator-hookup.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/sewer-trench.webp')"}})]}),y.jsx("div",{className:"trusted-info",children:y.jsx("div",{className:"trusted-text",children:"Licensed & insured · Serving Acadiana since 1991"})})]})]}),y.jsxs("div",{className:"pricing-content",children:[y.jsxs("div",{className:"pricing-left",children:[y.jsx("div",{className:"pricing-options-card",children:gx.map((i,o)=>{const l=r===o;return y.jsxs("div",{className:`pricing-option ${l?"pricing-option-active":""}`,role:"button",tabIndex:0,"aria-pressed":l,onKeyDown:u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),e(o))},onClick:()=>e(o),onMouseEnter:()=>e(o),children:[y.jsxs("div",{className:"option-left",children:[y.jsx("div",{className:"option-icon",style:{background:l?"#E0F5EE":i.iconBg},children:y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:Bs.cloneElement(i.iconPath,{stroke:l?"#25C898":i.iconStroke})})}),y.jsxs("div",{className:"option-text-col",children:[y.jsxs("div",{className:"option-title-row",children:[y.jsx("span",{className:"option-title",children:i.tabTitle}),i.badge&&y.jsx("span",{className:"option-badge",children:i.badge})]}),y.jsx("span",{className:"option-price",children:i.tabSub})]})]}),y.jsx("div",{className:l?"option-radio-active":"option-radio",style:l?{width:"24px",height:"24px",borderRadius:"50%"}:{},children:l&&y.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]},i.id)})}),y.jsxs("div",{className:"discovery-call-info",children:[y.jsxs("p",{className:"discovery-text",children:["Every job starts with a ",y.jsx("span",{children:"call or text"}),". Tell Lawney what is going on and where you are."]}),y.jsxs("div",{className:"discovery-author",children:[y.jsxs("div",{className:"pricing-author-pic","aria-hidden":"true",children:["JL",y.jsx("div",{className:"author-badge"})]}),y.jsxs("div",{className:"pricing-author-details",children:[y.jsx("span",{className:"pricing-author-name",children:'James "Lawney" May, Jr.'}),y.jsx("span",{className:"pricing-author-role",children:"Owner · (337) 789-6671"})]})]})]})]}),y.jsx("div",{className:"pricing-right",children:y.jsx(Za,{mode:"wait",children:y.jsxs(kt.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.3,ease:"easeInOut"},style:{display:"flex",flexDirection:"column"},children:[y.jsxs("div",{className:"right-top-row",children:[y.jsxs("div",{className:"price-display",children:[y.jsx("span",{className:"starts-at",children:"Service"}),y.jsxs("div",{className:"price-amount",children:[n.priceAmount,y.jsx("span",{className:"price-mo",children:n.priceMo})]})]}),y.jsxs("a",{href:"tel:+13377896671",className:"pricing-get-started-btn",children:[y.jsx("div",{className:"pricing-btn-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"pricing-btn-text",children:"Call Us"})]})]}),y.jsx("p",{className:"pricing-desc",children:n.desc}),y.jsx("div",{className:"features-grid",children:n.features.map((i,o)=>y.jsxs("div",{className:"feature-item",children:[y.jsx("div",{className:"feature-icon",children:y.jsx("svg",{width:"10",height:"10",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"#373637",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),y.jsx("span",{className:"feature-text",children:i})]},o))})]},r)})})]})]})]})},q3=[{question:"What kind of plumbing do you do?",answer:"Commercial and residential plumbing. Sewer line repair and cleaning and drain problems are a big part of it, along with pipe runs, hookups and pressure-tested work you can see on our Facebook page."},{question:"Which towns do you cover?",answer:"Our listed service area is Crowley, Rayne, Jennings, Eunice, Iota, Egan and Church Point, Louisiana. Near one of those? Call (337) 789-6671 and ask."},{question:"Who runs J & L?",answer:'James "Lawney" May, Jr. J & L is locally owned and family operated, and Lawney is a fourth-generation plumber who has served Acadiana since 1991. Call or text him directly at (337) 789-6671.'},{question:"Are you licensed and insured?",answer:"Yes. J & L Plumbing Service, LLC is licensed and insured for commercial and residential plumbing."},{question:"What is the best way to reach you?",answer:"Call or text Lawney on his cell at (337) 789-6671, call the office at (337) 783-9003, or email jlplumbing25@outlook.com."}],jh=()=>{const[r,e]=G.useState(0);return y.jsxs("section",{className:"faq-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .faq-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 8;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 100px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .faq-title {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          text-align: center;
          text-transform: capitalize;
          color: #010000;
          margin: 0 0 60px 0;
        }

        .faq-container {
          width: 800px;
          background: #F4F3EB;
          border-radius: 40px;
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }


        /* FAQ Items */
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background: #FEFEFF;
          border-radius: 20px;
          padding: 24px 32px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .faq-question-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .faq-question {
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 500;
          color: #1B1A1B;
          margin: 0;
        }

        .faq-icon {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .faq-icon-active {
          background: #F0F1F0;
        }

        .faq-answer {
          margin-top: 16px;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          line-height: 24px;
          color: #676667;
          display: none;
        }

        .faq-answer-active {
          display: block;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Bottom Banner */
        .faq-bottom-banner {
          background: #EBEBE0;
          border-radius: 30px;
          padding: 24px 32px;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          margin-top: 16px;
        }

        .banner-avatars {
          display: flex;
          flex-direction: row;
        }

        .banner-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 3px solid #EBEBE0;
          margin-left: -16px;
          background-size: cover;
          background-position: center;
        }
        
        .banner-avatar:first-child {
          margin-left: 0;
        }

        .banner-contact {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }

        .banner-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #676667;
        }

        .banner-email-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .banner-email {
          text-decoration: none; color: inherit; min-height: 44px; display: inline-flex; align-items: center;
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 500;
          color: #1B1A1B;
        }
      `}),y.jsx("h2",{className:"faq-title",children:"FAQ"}),y.jsxs("div",{className:"faq-container",children:[y.jsx("div",{className:"faq-list",children:q3.map((n,i)=>{const o=r===i;return y.jsxs("div",{className:"faq-item",role:"button",tabIndex:0,"aria-expanded":o,onKeyDown:l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),e(o?null:i))},onClick:()=>e(o?null:i),children:[y.jsxs("div",{className:"faq-question-row",children:[y.jsx("h3",{className:"faq-question",children:n.question}),y.jsx("div",{className:`faq-icon ${o?"faq-icon-active":""}`,children:o?y.jsx("svg",{width:"12",height:"2",viewBox:"0 0 12 2",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("rect",{width:"12",height:"2",fill:"#676667"})}):y.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M5 5V0H7V5H12V7H7V12H5V7H0V5H5Z",fill:"#1B1A1B"})})})]}),y.jsx("div",{className:`faq-answer ${o?"faq-answer-active":""}`,children:n.answer})]},i)})}),y.jsxs("div",{className:"faq-bottom-banner",children:[y.jsxs("div",{className:"banner-avatars",children:[y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/sewer-dig.webp')"}}),y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/van-gauge.webp')"}}),y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/house-run.webp')"}})]}),y.jsxs("div",{className:"banner-contact",children:[y.jsx("span",{className:"banner-text",children:"More questions? Call or text (337) 789-6671, or email us."}),y.jsxs("div",{className:"banner-email-row",children:[y.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#25C898",strokeWidth:"2"}),y.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#25C898",strokeWidth:"2"})]}),y.jsx("a",{className:"banner-email",href:"mailto:jlplumbing25@outlook.com",children:"jlplumbing25@outlook.com"})]})]})]})]})]})},Ka=()=>{const[r,e]=Bs.useState(""),[n,i]=Bs.useState(""),[o,l]=Bs.useState(""),[u,c]=Bs.useState(""),[d,p]=Bs.useState(""),m=`Plumbing job${u?": "+u:""}${n?" in "+n:""}`,v=[`Name: ${r}`,`Phone: ${o}`,`Town: ${n}`,`Service: ${u}`,"",d].join(`
`),x=`mailto:jlplumbing25@outlook.com?subject=${encodeURIComponent(m)}&body=${encodeURIComponent(v)}`;return y.jsxs("section",{className:"cta-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .cta-section {
          width: 1600px;
          height: auto;
          flex: none;
          order: 9;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 60px 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: url('./img/sewer-trench.webp');
          background-size: cover;
          background-position: center;
          box-sizing: border-box;
          border-radius: 32px;
          overflow: hidden;
        }

        .cta-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.6) 50%, rgba(10, 10, 10, 0.2) 100%);
          z-index: 1;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          width: 1440px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          gap: 60px;
        }

        /* Left Column */
        .cta-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          max-width: 900px;
        }

        .cta-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 70px;
          line-height: 90px;
          color: #FEFEFF;
          margin: 0 0 24px 0;
          letter-spacing: -1px;
        }

        .cta-title span {
          color: rgba(255, 255, 255, 0.5);
        }

        .cta-desc {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 18px;
          line-height: 28px;
          color: rgba(255, 255, 255, 0.8);
          margin: 0 0 40px 0;
          max-width: 500px;
        }

        .cta-call-btn {
          text-decoration: none;
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #8E2B27;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          outline: none;
          transition: transform 0.2s;
          margin-bottom: 120px;
          min-height: 49px;
        }
        
        .cta-call-btn:hover {
          transform: scale(1.02);
        }

        .call-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #FEFEFF;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .call-icon svg {
          position: absolute;
          left: 12.5px;
          transition: left 0.3s ease;
        }

        .call-text {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 18px;
          color: #FEFEFF;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .cta-call-btn:hover .call-icon {
          width: calc(100% - 10px);
        }
        
        .cta-call-btn:hover .call-icon svg {
          left: calc(100% - 26.5px);
        }

        .cta-call-btn:hover .call-text {
          color: #8E2B27;
          transform: translateX(-39px);
        }

        .cta-trusted {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
        }

        .trusted-avatars {
          display: flex;
          flex-direction: row;
        }

        .trusted-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid transparent;
          margin-left: -10px;
          background-size: cover;
          background-position: center;
        }
        
        .trusted-avatar:first-child {
          margin-left: 0;
        }

        .trusted-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .trusted-stars {
          display: flex;
          gap: 3px;
        }

        .trusted-star {
          width: 8px;
          height: 8px;
          background: #25C898;
          border-radius: 50%;
        }

        .trusted-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #FEFEFF;
          font-weight: 500;
        }

        /* Right Column (Form) */
        .cta-right {
          flex: 1;
          display: flex;
          justify-content: flex-end;
        }

        .glass-form {
          width: 100%;
          max-width: 480px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 32px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          box-sizing: border-box;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
        }

        .form-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 8px;
        }

        .form-header-icon {
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: none;
        }

        .form-header-text {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-title {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 22px;
          color: #FEFEFF;
          margin: 0;
        }

        .form-subtitle {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }

        .form-row {
          display: flex;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }

        .form-label {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 13px;
          color: #FEFEFF;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.7;
        }
        
        .input-icon-right {
          left: auto;
          right: 14px;
        }

        .glass-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 12px 12px 12px 40px;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: #FEFEFF;
          box-sizing: border-box;
          outline: none;
          transition: background 0.2s, border 0.2s;
        }
        
        .glass-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .glass-input:focus {
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }

        .glass-select {
          appearance: none;
          cursor: pointer;
        }
        
        .glass-select option {
          background: #2B2A2B;
          color: #FEFEFF;
        }

        .glass-textarea {
          padding-top: 12px;
          resize: vertical;
          min-height: 80px;
        }

        .form-checkbox {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: -4px;
        }

        .checkbox-custom {
          width: 16px;
          height: 16px;
          background: #FEFEFF;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .checkbox-text {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.7);
        }

        .submit-btn {
          text-decoration: none;
          width: 100%;
          background: #FEFEFF;
          border: none;
          border-radius: 8px;
          padding: 14px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 15px;
          color: #3B5ADB;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: background 0.2s;
          margin-top: 4px;
        }

        .submit-btn:hover {
          background: #F0F1F0;
        }

        .secure-info {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-top: 4px;
        }

        .secure-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }
      `}),y.jsx("div",{className:"cta-overlay"}),y.jsxs("div",{className:"cta-content",children:[y.jsxs("div",{className:"cta-left",children:[y.jsxs("h2",{className:"cta-title",children:["Need A Plumber?",y.jsx("br",{}),y.jsx("span",{children:"Call Lawney."})]}),y.jsx("p",{className:"cta-desc",children:"Sewer Line, Drain, Busted Pipe Or A New Run. Home Or Business, Call, Text Or Email And Tell Us About The Job."}),y.jsxs("a",{href:"tel:+13377896671",className:"cta-call-btn",children:[y.jsx("div",{className:"call-icon",children:y.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",fill:"#8E2B27"})})}),y.jsx("span",{className:"call-text",children:"Call (337) 789-6671"})]}),y.jsxs("div",{className:"cta-trusted",children:[y.jsxs("div",{className:"trusted-avatars",children:[y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/sewer-dig.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/wall-run.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/van-gauge.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/generator-hookup.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/house-run.webp')"}})]}),y.jsx("div",{className:"trusted-info",children:y.jsx("div",{className:"trusted-text",children:"Licensed & insured · Serving Acadiana since 1991"})})]})]}),y.jsx("div",{className:"cta-right",children:y.jsxs("div",{className:"glass-form",children:[y.jsxs("div",{className:"form-header",children:[y.jsx("div",{className:"form-header-icon",children:y.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M14.7 6.3L16.1 7.7L9.4 14.4C9.1 14.7 8.6 14.7 8.3 14.4L7.6 13.7C7.3 13.4 7.3 12.9 7.6 12.6L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M14.7 6.3L18.4 2.6C18.8 2.2 19.4 2.2 19.8 2.6L21.4 4.2C21.8 4.6 21.8 5.2 21.4 5.6L17.7 9.3L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M9.4 14.4L2.6 21.2C2.2 21.6 2.2 22.2 2.6 22.6L4.2 24.2C4.6 24.6 5.2 24.6 5.6 24.2L12.4 17.4L9.4 14.4Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsxs("div",{className:"form-header-text",children:[y.jsx("h3",{className:"form-title",children:"Email us about the job"}),y.jsx("p",{className:"form-subtitle",children:"Fill this in and it opens your email app, addressed to jlplumbing25@outlook.com."})]})]}),y.jsxs("div",{className:"form-row",children:[y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-name",children:"Full Name"}),y.jsxs("div",{className:"input-wrapper",children:[y.jsx("div",{className:"input-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsx("input",{id:"f-name",type:"text",className:"glass-input",placeholder:"Your full name",value:r,onChange:w=>e(w.target.value)})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-town",children:"Town"}),y.jsxs("div",{className:"input-wrapper",children:[y.jsx("div",{className:"input-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M22 6L12 13L2 6",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsx("input",{id:"f-town",type:"text",className:"glass-input",placeholder:"e.g. Rayne",value:n,onChange:w=>i(w.target.value)})]})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-phone",children:"Phone Number"}),y.jsxs("div",{className:"input-wrapper",children:[y.jsx("div",{className:"input-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),y.jsx("input",{id:"f-phone",type:"tel",className:"glass-input",placeholder:"Your phone number",value:o,onChange:w=>l(w.target.value)})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-service",children:"Service Needed"}),y.jsxs("div",{className:"input-wrapper",children:[y.jsx("div",{className:"input-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M14.7 6.3L16.1 7.7L9.4 14.4C9.1 14.7 8.6 14.7 8.3 14.4L7.6 13.7C7.3 13.4 7.3 12.9 7.6 12.6L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M14.7 6.3L18.4 2.6C18.8 2.2 19.4 2.2 19.8 2.6L21.4 4.2C21.8 4.6 21.8 5.2 21.4 5.6L17.7 9.3L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M9.4 14.4L2.6 21.2C2.2 21.6 2.2 22.2 2.6 22.6L4.2 24.2C4.6 24.6 5.2 24.6 5.6 24.2L12.4 17.4L9.4 14.4Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsxs("select",{id:"f-service",className:"glass-input glass-select",value:u,onChange:w=>c(w.target.value),children:[y.jsx("option",{value:"",disabled:!0,children:"Select a service"}),y.jsx("option",{children:"Sewer line repair"}),y.jsx("option",{children:"Sewer line cleaning"}),y.jsx("option",{children:"Drain problem"}),y.jsx("option",{children:"Residential plumbing"}),y.jsx("option",{children:"Commercial plumbing"}),y.jsx("option",{children:"Other"})]}),y.jsx("div",{className:"input-icon input-icon-right",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M6 9L12 15L18 9",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-msg",children:"Message (Optional)"}),y.jsxs("div",{className:"input-wrapper",style:{alignItems:"flex-start"},children:[y.jsx("div",{className:"input-icon",style:{top:"14px"},children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M21 11.5C21 16.1944 16.9706 20 12 20C10.7441 20 9.54924 19.761 8.46162 19.3361C7.81724 19.0843 7.08581 19.1416 6.48627 19.4891L4.85503 20.4354C4.30058 20.7573 3.65595 20.183 3.88219 19.5694C4.05315 19.1056 4.12076 18.6655 4.09579 18.1963C4.05389 17.4093 3.75438 16.666 3.32785 16.0029C2.47402 14.675 2 13.136 2 11.5C2 6.80558 6.02944 3 11 3C15.9706 3 20 6.80558 20 11.5Z",stroke:"#FEFEFF",strokeWidth:"2"})})}),y.jsx("textarea",{id:"f-msg",className:"glass-input glass-textarea",placeholder:"Tell us about the job...",value:d,onChange:w=>p(w.target.value)})]})]}),y.jsxs("div",{className:"form-checkbox",children:[y.jsx("div",{className:"checkbox-custom"}),y.jsx("span",{className:"checkbox-text",children:"Nothing is sent from this page; you send it from your own email."})]}),y.jsxs("a",{className:"submit-btn",href:x,children:["Open In Email",y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M5 12H19",stroke:"#3B5ADB",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M12 5L19 12L12 19",stroke:"#3B5ADB",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),y.jsxs("div",{className:"secure-info",children:[y.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]}),y.jsx("span",{className:"secure-text",children:"Rather talk? Call the office at (337) 783-9003."})]})]})})]})]})},Q3=()=>y.jsxs("footer",{className:"footer-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .footer-wordmark { margin-bottom: 14px; display: inline-flex; flex-direction: column; text-decoration: none; color: #1B1A1B; font-family: 'Hubot Sans', sans-serif; font-weight: 800; font-size: 34px; line-height: 1; letter-spacing: -0.02em; min-height: 44px; }
        .footer-wordmark span { font-family: 'Inter', sans-serif; font-weight: 500; font-size: 13px; letter-spacing: 0.02em; color: #8E2B27; margin-top: 6px; }
        .footer-concept-note { max-width: 320px; margin: 0; line-height: 1.5; }
        a.newsletter-input, a.newsletter-btn, a.contact-phone, a.contact-email { text-decoration: none; display: inline-flex; align-items: center; min-height: 44px; }
        a.newsletter-input { color: #1B1A1B; }
        .footer-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 10;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 100px 80px 60px 80px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          box-sizing: border-box;
          border-top: 1px solid #EBEAEB;
        }

        /* Left Column */
        .footer-left {
          display: flex;
          flex-direction: column;
          max-width: 500px;
        }

        .footer-logo-area {
          margin-bottom: 60px;
        }

        .footer-logo-img {
          height: 32px;
          width: auto;
          margin-bottom: 16px;
          display: block;
        }

        .footer-address {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 14px;
          line-height: 22px;
          color: #676667;
        }

        .newsletter-section {
          margin-bottom: 80px;
        }

        .newsletter-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 48px;
          line-height: 52px;
          color: #1B1A1B;
          margin: 0 0 24px 0;
          letter-spacing: -1px;
        }

        .newsletter-form {
          position: relative;
          display: flex;
          align-items: center;
          background: #F4F2ED;
          border-radius: 40px;
          padding: 6px;
          margin-bottom: 16px;
        }

        .newsletter-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 12px 20px;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          color: #1B1A1B;
          outline: none;
        }

        .newsletter-input::placeholder {
          color: #8D8D8C;
        }

        .newsletter-btn {
          background: #8E2B27;
          border: none;
          border-radius: 30px;
          padding: 12px 24px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 14px;
          color: #FEFEFF;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s;
        }
        
        .newsletter-btn:hover {
          background: #B54217;
        }

        .newsletter-dot {
          width: 6px;
          height: 6px;
          background: #FEFEFF;
          border-radius: 50%;
        }

        .newsletter-agreement {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .agreement-checkbox {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #F4F2ED;
          border: 1px solid #E0E1E1;
        }

        .agreement-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #676667;
        }
        
        .agreement-text a {
          color: #8E2B27;
          text-decoration: underline;
        }

        .footer-bottom-left {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        
        .footer-bottom-group {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .group-title {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: #8D8D8C;
          text-transform: capitalize;
        }

        .social-icons {
          display: flex;
          gap: 12px;
        }

        .social-icon {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #F4F2ED;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1B1A1B;
          text-decoration: none;
          transition: background 0.2s, color 0.2s;
        }
        
        .social-icon:hover {
          background: #8E2B27;
          color: #FEFEFF;
        }

        .legal-links {
          display: flex;
          gap: 24px;
        }

        .legal-link {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #1B1A1B;
          text-decoration: none;
          font-weight: 500;
        }

        /* Right Column */
        .footer-right {
          display: flex;
          flex-direction: column;
          max-width: 500px;
          padding-top: 10px;
        }

        .footer-quote {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 400;
          font-size: 32px;
          line-height: 40px;
          color: #676667;
          margin: 0 0 40px 0;
          letter-spacing: -0.5px;
        }

        .footer-quote strong {
          color: #1B1A1B;
          font-weight: 500;
        }

        .footer-author {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 60px;
        }

        .author-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #8E2B27;
          color: #FEFEFF; display: flex; align-items: center; justify-content: center;
          font-family: 'Hubot Sans', sans-serif; font-weight: 800; font-size: 16px;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .author-badge {
          position: absolute;
          width: 14px;
          height: 14px;
          background: #8E2B27;
          border-radius: 50%;
          border: 2px solid #FEFEFF;
          bottom: -2px;
          right: -2px;
        }

        .author-info {
          display: flex;
          flex-direction: column;
        }

        .author-name {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #1B1A1B;
        }

        .author-role {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #8D8D8C;
        }

        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 80px;
        }

        /* R2 fix 10: the footer number reads as a real tel: link (44 px tap area, icon, underline) */
        .contact-phone {
          font-family: 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: #1B1A1B;
          gap: 10px;
          min-height: 44px;
          padding: 4px 0;
          text-decoration: underline !important;
          text-decoration-color: rgba(142,43,39,.45) !important;
          text-underline-offset: 5px;
          transition: color .2s ease;
        }
        .contact-phone:hover { color: #8E2B27; }
        .contact-phone-icon { width: 32px; height: 32px; border-radius: 8px; background: #8E2B27; display: inline-flex; align-items: center; justify-content: center; flex: none; }

        .contact-email-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .email-icon {
          width: 32px;
          height: 32px;
          background: #8E2B27;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-email {
          font-family: 'Hubot Sans', sans-serif;
          font-size: 24px;
          font-weight: 500;
          color: #1B1A1B;
        }

        .nav-list {
          display: flex;
          flex-direction: column;
          gap: 6px; /* R2 fix 12: 44px links, same visual rhythm */
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-bullet {
          width: 6px;
          height: 6px;
          background: #1B1A1B;
          border-radius: 50%;
        }

        .nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 24px;
          font-weight: 500;
          color: #1B1A1B;
          text-decoration: none;
          letter-spacing: -0.5px;
          transition: color 0.2s;
          display: inline-flex;
          align-items: center;
          min-height: 44px;
        }
        
        .nav-link:hover {
          color: #8E2B27;
        }
      `}),y.jsxs("div",{className:"footer-left",children:[y.jsxs("div",{className:"footer-logo-area",children:[y.jsx("a",{href:"#/",className:"footer-wordmark","aria-label":"J & L Plumbing Service, home",children:y.jsx("img",{src:"./img/logo.webp",alt:"J & L Plumbing Service, LLC logo",width:300,height:249,style:{height:96,width:"auto"}})}),y.jsxs("div",{className:"footer-address",children:["P.O. Box 485, Crowley, LA 70527",y.jsx("br",{}),"Commercial & Residential Plumbing"]})]}),y.jsxs("div",{className:"newsletter-section",children:[y.jsxs("h2",{className:"newsletter-title",children:["Got a job",y.jsx("br",{}),"for us?"]}),y.jsxs("div",{className:"newsletter-form",children:[y.jsx("a",{className:"newsletter-input",href:"mailto:jlplumbing25@outlook.com",children:"Write to Lawney"}),y.jsxs("a",{className:"newsletter-btn",href:"mailto:jlplumbing25@outlook.com",children:["Email ",y.jsx("span",{className:"newsletter-dot"})]})]}),y.jsxs("div",{className:"newsletter-agreement",children:[y.jsx("div",{className:"agreement-checkbox"}),y.jsx("span",{className:"agreement-text",children:"Locally owned, family operated, licensed and insured."})]})]}),y.jsxs("div",{className:"footer-bottom-left",children:[y.jsxs("div",{className:"footer-bottom-group",children:[y.jsx("span",{className:"group-title",children:"Socials"}),y.jsx("div",{className:"social-icons",children:y.jsx("a",{href:"https://www.facebook.com/jlplumbingcrowley",className:"social-icon",target:"_blank",rel:"noopener noreferrer","aria-label":"J & L Plumbing Service on Facebook",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 16.991 5.657 21.128 10.438 21.881V14.89H7.898V12H10.438V9.797C10.438 7.274 11.984 5.922 14.125 5.922C15.195 5.922 16.32 6.117 16.32 6.117V8.531H15.086C13.875 8.531 13.5 9.281 13.5 10.039V12H16.203L15.773 14.89H13.5V21.881C18.343 21.128 22 16.991 22 12Z",fill:"currentColor"})})})})]}),y.jsxs("div",{className:"footer-bottom-group",children:[y.jsx("span",{className:"group-title",children:"Note"}),y.jsx("div",{className:"legal-links",children:y.jsx("p",{className:"legal-link footer-concept-note",children:"Design concept by Websmith for J & L Plumbing Service, LLC. Not the official site."})})]})]})]}),y.jsxs("div",{className:"footer-right",children:[y.jsxs("h3",{className:"footer-quote",children:["Sewer lines, drains and pipe work for homes and businesses. ",y.jsx("strong",{children:"Proudly serving Acadiana since 1991."})]}),y.jsxs("div",{className:"footer-author",children:[y.jsxs("div",{className:"author-avatar","aria-hidden":"true",children:["JL",y.jsx("div",{className:"author-badge"})]}),y.jsxs("div",{className:"author-info",children:[y.jsx("span",{className:"author-name",children:"Lawney May, Jr."}),y.jsx("span",{className:"author-role",children:"Owner"})]})]}),y.jsxs("div",{className:"footer-contact",children:[y.jsxs("a",{className:"contact-phone",href:"tel:+13377896671","aria-label":"Call J & L Plumbing at (337) 789-6671",children:[y.jsx("span",{className:"contact-phone-icon","aria-hidden":"true",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",children:y.jsx("path",{d:"M22 16.92V21C22 21.55 21.55 22 21 22C10.5 22 2 13.49 2 3C2 2.45 2.45 2 3 2H7.08C7.59 2 8.02 2.38 8.070 2.88L8.53 6.9C8.57 7.28 8.42 7.65 8.14 7.92L5.81 10.06C7.39 13.42 10.58 16.61 13.94 18.19L16.08 15.86C16.35 15.58 16.72 15.43 17.1 15.47L21.12 15.93C21.62 15.98 22 16.41 22 16.92Z",fill:"#FEFEFF"})})}),"(337) 789-6671"]}),y.jsxs("div",{className:"contact-email-row",children:[y.jsx("div",{className:"email-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#FEFEFF",strokeWidth:"2"}),y.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#FEFEFF",strokeWidth:"2"})]})}),y.jsx("a",{className:"contact-email",href:"mailto:jlplumbing25@outlook.com",children:"Write to Lawney"})]})]}),y.jsxs("div",{className:"footer-nav",children:[y.jsx("span",{className:"group-title",style:{marginBottom:"16px",display:"block"},children:"Navigation"}),y.jsxs("ul",{className:"nav-list",children:[y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:"#/services",className:"nav-link",children:"Services"})]}),y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:"#/work",className:"nav-link",children:"Our Work"})]}),y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:"#/about",className:"nav-link",children:"About us"})]}),y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:"#/contact",className:"nav-link",children:"Contact"})]})]})]})]})]});var vx="1.3.32";function a_(r,e,n){return Math.max(r,Math.min(e,n))}function J3(r,e,n){return(1-n)*r+n*e}function Z3(r,e,n,i){return J3(r,e,1-Math.exp(-n*i))}function xx(r,e){return(r%e+e)%e}const e4=.05;var t4=class{constructor(){ne(this,"isRunning",!1);ne(this,"value",0);ne(this,"from",0);ne(this,"to",0);ne(this,"currentTime",0);ne(this,"lerp");ne(this,"duration");ne(this,"easing");ne(this,"onUpdate")}advance(r){var n;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const i=a_(0,this.currentTime/this.duration,1);e=i>=1;const o=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=Z3(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<e4&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(n=this.onUpdate)==null||n.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:n,duration:i,easing:o,onStart:l,onUpdate:u}){this.from=this.value=r,this.to=e,this.lerp=n,this.duration=i,this.easing=o,this.currentTime=0,this.isRunning=!0,l==null||l(),this.onUpdate=u}};function n4(r,e){let n;return function(...i){clearTimeout(n),n=setTimeout(()=>{n=void 0,r.apply(this,i)},e)}}var r4=class{constructor(r,e,{autoResize:n=!0,debounce:i=250}={}){ne(this,"wrapper");ne(this,"content");ne(this,"width",0);ne(this,"height",0);ne(this,"scrollHeight",0);ne(this,"scrollWidth",0);ne(this,"debouncedResize");ne(this,"wrapperResizeObserver");ne(this,"contentResizeObserver");ne(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ne(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ne(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,n&&(this.debouncedResize=n4(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},l_=class{constructor(){ne(this,"events",{})}emit(r,...e){var i;const n=this.events[r]||[];for(let o=0,l=n.length;o<l;o++)(i=n[o])==null||i.call(n,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}}off(r,e){var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}destroy(){this.events={}}};const wx=40,i4=.875,s4=new Set(["button","checkbox","image","reset","submit"]);function o4(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&s4.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function a4({key:r,shiftKey:e},n,i,o){if(e&&r!==" ")return;const l=n*i4;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:wx};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:wx,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-l};if(r==="PageDown")return{deltaX:0,deltaY:l};if(r===" ")return{deltaX:0,deltaY:e?-l:l};if(r==="Home")return{deltaX:0,deltaY:-i};if(r==="End")return{deltaX:0,deltaY:o-i}}const l4=100/6,Zi={passive:!1};function _x(r,e){return r===1?l4:r===2?e:1}var u4=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){ne(this,"element");ne(this,"options");ne(this,"touchStart",{x:0,y:0});ne(this,"lastDelta",{x:0,y:0});ne(this,"window",{width:0,height:0});ne(this,"emitter",new l_);ne(this,"onTouchStart",r=>{const{clientX:e,clientY:n}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});ne(this,"onTouchMove",r=>{const{clientX:e,clientY:n}=r.targetTouches?r.targetTouches[0]:r,i=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:i,y:o},this.emitter.emit("scroll",{deltaX:i,deltaY:o,event:r})});ne(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});ne(this,"onWheel",r=>{const{deltaMode:e}=r;let{deltaX:n,deltaY:i}=r;const o=_x(e,this.window.width),l=_x(e,this.window.height);n*=o,i*=l,n*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});ne(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Zi),this.element.addEventListener("touchstart",this.onTouchStart,Zi),this.element.addEventListener("touchmove",this.onTouchMove,Zi),this.element.addEventListener("touchend",this.onTouchEnd,Zi)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Zi),this.element.removeEventListener("touchstart",this.onTouchStart,Zi),this.element.removeEventListener("touchmove",this.onTouchMove,Zi),this.element.removeEventListener("touchend",this.onTouchEnd,Zi)}};const Sx=r=>Math.min(1,1.001-2**(-10*r)),qa=new WeakMap;var c4=class u_{constructor({wrapper:e=window,content:n=document.documentElement,eventsTarget:i=e,smoothWheel:o=!0,syncTouch:l=!1,syncTouchLerp:u=.075,touchInertiaExponent:c=1.7,duration:d,easing:p,lerp:m=.1,infinite:v=!1,orientation:x="vertical",gestureOrientation:w=x==="horizontal"?"both":"vertical",touchMultiplier:b=1,wheelMultiplier:S=1,autoResize:k=!0,prevent:C,virtualScroll:j,overscroll:N=!0,autoRaf:P=!1,anchors:A=!1,autoToggle:z=!1,allowNestedScroll:R=!1,__experimental__naiveDimensions:I=!1,naiveDimensions:W=I,stopInertiaOnNavigate:O=!1,respectReducedMotion:Z=!0,smoothKeyboard:Y=!1}={}){ne(this,"_isScrolling",!1);ne(this,"_isStopped",!1);ne(this,"_isLocked",!1);ne(this,"_isManuallyLocked",!1);ne(this,"_preventNextNativeScrollEvent",!1);ne(this,"_resetVelocityTimeout",null);ne(this,"_rafId",null);ne(this,"_isDraggingSelection",!1);ne(this,"_pressedNode",null);ne(this,"nestedInstances",new Set);ne(this,"_nestedSweepFrame",0);ne(this,"_adopter",null);ne(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));ne(this,"isTouching");ne(this,"isIos");ne(this,"time",0);ne(this,"userData",{});ne(this,"lastVelocity",0);ne(this,"velocity",0);ne(this,"direction",0);ne(this,"options");ne(this,"targetScroll");ne(this,"animatedScroll");ne(this,"animate",new t4);ne(this,"emitter",new l_);ne(this,"dimensions");ne(this,"virtualScroll");ne(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});ne(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});ne(this,"onTransitionEnd",e=>{var n;(n=e.propertyName)!=null&&n.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});ne(this,"onClick",e=>{const n=e.composedPath().flatMap(o=>{if(!(o instanceof HTMLAnchorElement&&o.href))return[];try{return[new URL(o.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){const o=n.find(l=>i.host===l.host&&i.pathname===l.pathname&&l.hash);if(o){const l=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:u}=o,c=document.getElementById(u.slice(1))?u:u.replace(/(?:%[\da-f]{2})+/gi,d=>{try{return decodeURIComponent(d)}catch{return d}});this.scrollTo(c,l);return}}if(this.options.stopInertiaOnNavigate&&n.some(o=>i.host===o.host&&i.pathname!==o.pathname)){this.internalReset();return}});ne(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});ne(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});ne(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});ne(this,"onKeyDown",e=>{var l;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let n=e.composedPath();if(o4(n[0],e.key))return;const i=(l=this._pressedNode)==null?void 0:l.deref();if(n[0]===document.body&&(i!=null&&i.isConnected)){n=[];for(let u=i;u;u=u.parentNode??u.host??null)n.push(u)}if(!n.includes(this.rootElement)||this.prefersReducedMotion)return;const o=a4(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?xx(this.targetScroll,this.limit):this.targetScroll,this.limit);o&&this.onVirtualScroll({...o,event:e},n)});ne(this,"onVirtualScroll",(e,n=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:i,deltaY:o,event:l}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:o,event:l}),l.ctrlKey||l.lenisStopPropagation)return;const u=l.type.includes("touch"),c=l.type.includes("wheel"),d=l.type==="keydown";if(u&&this.isIos&&(l.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(l)),this._isDraggingSelection)){l.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=l.type==="touchstart"||l.type==="touchmove";const p=i===0&&o===0;if(this.options.syncTouch&&u&&l.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const m=this.options.gestureOrientation==="vertical"&&o===0||this.options.gestureOrientation==="horizontal"&&i===0,v=this.options.allowNestedScroll==="smooth";if(p||m&&!v)return;const x=Math.abs(i)>=Math.abs(o)?"horizontal":"vertical";if(this._adopter&&x!==(this.isHorizontal?"horizontal":"vertical"))return;const w=n.slice(0,n.indexOf(this.rootElement)),b=this.options.prevent,S=z=>{var R,I,W,O,Z,Y;return typeof b=="function"&&(b==null?void 0:b(z))||((R=z.hasAttribute)==null?void 0:R.call(z,"data-lenis-prevent"))||x==="vertical"&&((I=z.hasAttribute)==null?void 0:I.call(z,"data-lenis-prevent-vertical"))||x==="horizontal"&&((W=z.hasAttribute)==null?void 0:W.call(z,"data-lenis-prevent-horizontal"))||u&&((O=z.hasAttribute)==null?void 0:O.call(z,"data-lenis-prevent-touch"))||c&&((Z=z.hasAttribute)==null?void 0:Z.call(z,"data-lenis-prevent-wheel"))||d&&((Y=z.hasAttribute)==null?void 0:Y.call(z,"data-lenis-prevent-keyboard"))},k=w.find(z=>z instanceof HTMLElement&&(S(z)||(this.options.allowNestedScroll||d)&&this.hasNestedScroll(z,{deltaX:i,deltaY:o})));if(k){v&&(c&&this.options.smoothWheel||u&&this.options.syncTouch)&&!w.slice(w.indexOf(k)).some(z=>z instanceof HTMLElement&&S(z))&&this.isNestedAdoptable(k)&&this.adoptNestedScroller(k,e);return}if(m)return;const C=this.options.syncTouch&&u||this.options.smoothWheel&&c||d,j=!C&&l.type==="touchmove"&&!l.cancelable;if(this.isStopped||this.isLocked&&!j){l.cancelable&&l.preventDefault();return}if(!C){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),l.lenisStopPropagation=!0;return}let N=o;this.options.gestureOrientation==="both"?N=Math.abs(o)>Math.abs(i)?o:i:this.options.gestureOrientation==="horizontal"&&(N=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?N:o)>0||this.animatedScroll===this.limit&&(this._adopter?N:o)<0))&&(l.lenisStopPropagation=!0),l.cancelable&&l.preventDefault();const P=u&&this.options.syncTouch,A=u&&l.type==="touchend";A&&(N=Math.sign(N)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+N,{programmatic:!1,...P?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});ne(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});ne(this,"raf",e=>{const n=this.time||e;if(this.time=e,this.animate.advance((e-n)*.001),this.nestedInstances.size>0){for(const i of this.nestedInstances)i.time=n,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=vx,window.lenis||(window.lenis={}),window.lenis.version=vx,x==="horizontal"&&(window.lenis.horizontal=!0),l===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof d=="number"&&typeof p!="function"?p=Sx:typeof p=="function"&&typeof d!="number"&&(d=1),this.options={wrapper:e,content:n,eventsTarget:i,smoothWheel:o,syncTouch:l,syncTouchLerp:u,touchInertiaExponent:c,duration:d,easing:p,lerp:m,infinite:v,gestureOrientation:w,orientation:x,touchMultiplier:b,wheelMultiplier:S,autoResize:k,prevent:C,virtualScroll:j,overscroll:N,autoRaf:P,anchors:A,autoToggle:z,allowNestedScroll:R,naiveDimensions:W,stopInertiaOnNavigate:O,respectReducedMotion:Z,smoothKeyboard:Y},this.dimensions=new r4(e,n,{autoResize:k}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new u4(i,{touchMultiplier:b,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),qa.set(this.rootElement,this)}static get(e){return qa.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),qa.get(this.rootElement)===this&&qa.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,n){return this.emitter.on(e,n)}off(e,n){return this.emitter.off(e,n)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const n=window.getSelection();if(!n||n.isCollapsed||n.rangeCount===0)return!1;const i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;const o=n.getRangeAt(0).getClientRects();if(o.length===0)return!1;const l=o[0],u=o[o.length-1],c=40,d=Math.hypot(i.clientX-l.left,i.clientY-l.top)<=c,p=Math.hypot(i.clientX-u.right,i.clientY-u.bottom)<=c;return d||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:n=0,immediate:i=!1,lock:o=!1,programmatic:l=!0,lerp:u=l?this.options.lerp:void 0,duration:c=l?this.options.duration:void 0,easing:d=l?this.options.easing:void 0,onStart:p,onComplete:m,force:v=!1,userData:x}={}){if(this.prefersReducedMotion&&(l?i=!0:(u=1,c=void 0,d=void 0)),(this.isStopped||this._isLocked)&&!v)return;let w=e,b=n;if(typeof w=="string"&&["top","left","start","#"].includes(w))w=0;else if(typeof w=="string"&&["bottom","right","end"].includes(w))w=this.limit;else{let S=null;if(typeof w=="string"?(S=w.startsWith("#")?document.getElementById(w.slice(1)):document.querySelector(w),S||(w==="#top"?w=0:console.warn("Lenis: Target not found",w))):w instanceof Element&&(S=w),S){if(this.options.wrapper!==window){const A=this.rootElement.getBoundingClientRect();b-=this.isHorizontal?A.left:A.top}const k=S.getBoundingClientRect(),C=getComputedStyle(S),j=this.isHorizontal?Number.parseFloat(C.scrollMarginLeft):Number.parseFloat(C.scrollMarginTop),N=getComputedStyle(this.rootElement),P=this.isHorizontal?Number.parseFloat(N.scrollPaddingLeft):Number.parseFloat(N.scrollPaddingTop);w=(this.isHorizontal?k.left:k.top)+this.animatedScroll-(Number.isNaN(j)?0:j)-(Number.isNaN(P)?0:P)}}if(typeof w=="number"){if(w+=b,this.options.infinite){if(l){this.targetScroll=this.animatedScroll=this.scroll;const S=w-this.animatedScroll;S>this.limit/2?w-=this.limit:S<-this.limit/2&&(w+=this.limit)}}else w=a_(0,w,this.limit);if(w===this.targetScroll){p==null||p(this),m==null||m(this);return}if(this.userData=x??{},i){this.animatedScroll=this.targetScroll=w,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}l||(this.targetScroll=w),typeof c=="number"&&typeof d!="function"?d=Sx:typeof d=="function"&&typeof c!="number"&&(c=1),this.animate.fromTo(this.animatedScroll,w,{duration:c,easing:d,lerp:u,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",p==null||p(this)},onUpdate:(S,k)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=S-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=S,this.setScroll(this.scroll),l&&(this.targetScroll=S),k||this.emit(),k&&(this.internalReset(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(qa.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,n){var p;const i=getComputedStyle(e),o=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,l=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,u=o&&!l?"horizontal":"vertical",c=(p=window.lenis)==null?void 0:p.horizontal,d=new u_({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:u,gestureOrientation:u,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});d._adopter=this,window.lenis&&(window.lenis.horizontal=c),this.nestedInstances.add(d),n.event.type.includes("touch")&&(d.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,d.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,d.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,d.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),d.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:n,deltaY:i}){const o=Date.now();e._lenis||(e._lenis={});const l=e._lenis;let u,c,d,p,m,v,x,w,b,S;if(o-(l.time??0)>2e3){l.time=Date.now();const R=window.getComputedStyle(e);if(l.computedStyle=R,u=["auto","overlay","scroll"].includes(R.overflowX),c=["auto","overlay","scroll"].includes(R.overflowY),m=["auto"].includes(R.overscrollBehaviorX),v=["auto"].includes(R.overscrollBehaviorY),l.hasOverflowX=u,l.hasOverflowY=c,!(u||c))return!1;x=e.scrollWidth,w=e.scrollHeight,b=e.clientWidth,S=e.clientHeight,d=x>b,p=w>S,l.isScrollableX=d,l.isScrollableY=p,l.scrollWidth=x,l.scrollHeight=w,l.clientWidth=b,l.clientHeight=S,l.hasOverscrollBehaviorX=m,l.hasOverscrollBehaviorY=v}else d=l.isScrollableX,p=l.isScrollableY,u=l.hasOverflowX,c=l.hasOverflowY,x=l.scrollWidth,w=l.scrollHeight,b=l.clientWidth,S=l.clientHeight,m=l.hasOverscrollBehaviorX,v=l.hasOverscrollBehaviorY;if(!(u&&d||c&&p))return!1;const k=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";let C,j,N,P,A,z;if(k==="horizontal")C=Math.round(e.scrollLeft),j=x-b,N=n,P=u,A=d,z=m;else if(k==="vertical")C=Math.round(e.scrollTop),j=w-S,N=i,P=c,A=p,z=v;else return!1;return!z&&(C>=j||C<=0)?!0:(N>0?C<j:C>0)&&P&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?xx(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function ki(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function c_(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ur={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Fl={duration:.5,overwrite:!1,delay:0},Em,en,at,Er=1e8,Ge=1/Er,_p=Math.PI*2,f4=_p/4,d4=0,f_=Math.sqrt,h4=Math.cos,p4=Math.sin,Gt=function(e){return typeof e=="string"},vt=function(e){return typeof e=="function"},Ni=function(e){return typeof e=="number"},Tm=function(e){return typeof e>"u"},fi=function(e){return typeof e=="object"},Wn=function(e){return e!==!1},Cm=function(){return typeof window<"u"},wc=function(e){return vt(e)||Gt(e)},d_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},hn=Array.isArray,m4=/random\([^)]+\)/g,g4=/,\s*/g,bx=/(?:-?\.?\d|\.)+/gi,h_=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ho=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Nh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,p_=/[+-]=-?[.\d]+/,y4=/[^,'"\[\]\s]+/gi,v4=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,dt,ii,Sp,Pm,cr={},Zc={},m_,g_=function(e){return(Zc=ra(e,cr))&&Yn},jm=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},Ll=function(e,n){return!n&&console.warn(e)},y_=function(e,n){return e&&(cr[e]=n)&&Zc&&(Zc[e]=n)||cr},Ml=function(){return 0},x4={suppressEvents:!0,isStart:!0,kill:!1},Rc={suppressEvents:!0,kill:!1},w4={suppressEvents:!0},Nm={},cs=[],bp={},v_,rr={},Fh={},kx=30,Ac=[],Fm="",Lm=function(e){var n=e[0],i,o;if(fi(n)||vt(n)||(e=[e]),!(i=(n._gsap||{}).harness)){for(o=Ac.length;o--&&!Ac[o].targetTest(n););i=Ac[o]}for(o=e.length;o--;)e[o]&&(e[o]._gsap||(e[o]._gsap=new V_(e[o],i)))||e.splice(o,1);return e},Qs=function(e){return e._gsap||Lm(Tr(e))[0]._gsap},x_=function(e,n,i){return(i=e[n])&&vt(i)?e[n]():Tm(i)&&e.getAttribute&&e.getAttribute(n)||i},Hn=function(e,n){return(e=e.split(",")).forEach(n)||e},bt=function(e){return Math.round(e*1e5)/1e5||0},ft=function(e){return Math.round(e*1e7)/1e7||0},Ko=function(e,n){var i=n.charAt(0),o=parseFloat(n.substr(2));return e=parseFloat(e),i==="+"?e+o:i==="-"?e-o:i==="*"?e*o:e/o},_4=function(e,n){for(var i=n.length,o=0;e.indexOf(n[o])<0&&++o<i;);return o<i},ef=function(){var e=cs.length,n=cs.slice(0),i,o;for(bp={},cs.length=0,i=0;i<e;i++)o=n[i],o&&o._lazy&&(o.render(o._lazy[0],o._lazy[1],!0)._lazy=0)},Mm=function(e){return!!(e._initted||e._startAt||e.add)},w_=function(e,n,i,o){cs.length&&!en&&ef(),e.render(n,i,!!(en&&n<0&&Mm(e))),cs.length&&!en&&ef()},__=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match(y4).length<2?n:Gt(e)?e.trim():e},S_=function(e){return e},fr=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},S4=function(e){return function(n,i){for(var o in i)o in n||o==="duration"&&e||o==="ease"||(n[o]=i[o])}},ra=function(e,n){for(var i in n)e[i]=n[i];return e},Ex=function r(e,n){for(var i in n)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=fi(n[i])?r(e[i]||(e[i]={}),n[i]):n[i]);return e},tf=function(e,n){var i={},o;for(o in e)o in n||(i[o]=e[o]);return i},bl=function(e){var n=e.parent||dt,i=e.keyframes?S4(hn(e.keyframes)):fr;if(Wn(e.inherit))for(;n;)i(e,n.vars.defaults),n=n.parent||n._dp;return e},b4=function(e,n){for(var i=e.length,o=i===n.length;o&&i--&&e[i]===n[i];);return i<0},b_=function(e,n,i,o,l){var u=e[o],c;if(l)for(c=n[l];u&&u[l]>c;)u=u._prev;return u?(n._next=u._next,u._next=n):(n._next=e[i],e[i]=n),n._next?n._next._prev=n:e[o]=n,n._prev=u,n.parent=n._dp=e,n},gf=function(e,n,i,o){i===void 0&&(i="_first"),o===void 0&&(o="_last");var l=n._prev,u=n._next;l?l._next=u:e[i]===n&&(e[i]=u),u?u._prev=l:e[o]===n&&(e[o]=l),n._next=n._prev=n.parent=null},ps=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Js=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},k4=function(e){for(var n=e.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return e},kp=function(e,n,i,o){return e._startAt&&(en?e._startAt.revert(Rc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,o))},E4=function r(e){return!e||e._ts&&r(e.parent)},Tx=function(e){return e._repeat?ia(e._tTime,e=e.duration()+e._rDelay)*e:0},ia=function(e,n){var i=Math.floor(e=ft(e/n));return e&&i===e?i-1:i},nf=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},yf=function(e){return e._end=ft(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ge)||0))},vf=function(e,n){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=ft(i._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),yf(e),i._dirty||Js(i,e)),e},k_=function(e,n){var i;if((n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add))&&(i=nf(e.rawTime(),n),(!n._dur||$l(0,n.totalDuration(),i)-n._tTime>Ge)&&n.render(i,!0)),Js(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Ge}},oi=function(e,n,i,o){return n.parent&&ps(n),n._start=ft((Ni(i)?i:!i&&rf(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==dt?_r(e,i,n):e._time)+n._delay),n._end=ft(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),b_(e,n,"_first","_last",e._sort?"_start":0),rf(n)||(e._recent=n),o||k_(e,n),e._ts<0&&vf(e,e._tTime),e},E_=function(e,n){return(cr.ScrollTrigger||jm("scrollTrigger",n))&&cr.ScrollTrigger.create(n,e)},T_=function(e,n,i,o,l){if(Am(e,n,l),!e._initted)return 1;if(!i&&e._pt&&!en&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&v_!==sr.frame)return cs.push(e),e._lazy=[l,o],1},T4=function r(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||r(n))},rf=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},C4=function(e,n,i,o){var l=e.ratio,u=n<0||!n&&(!e._start&&T4(e)&&!(!e._initted&&rf(e))||(e._ts<0||e._dp._ts<0)&&!rf(e))?0:1,c=e._rDelay,d=0,p,m,v;if(c&&e._repeat&&(d=$l(0,e._tDur,n),m=ia(d,c),e._yoyo&&m&1&&(u=1-u),m!==ia(e._tTime,c)&&(l=1-u,e.vars.repeatRefresh&&e._initted&&e.invalidate())),u!==l||en||o||e._zTime===Ge||!n&&e._zTime){if(!e._initted&&T_(e,n,o,i,d))return;for(v=e._zTime,e._zTime=n||(i?Ge:0),i||(i=n&&!v),e.ratio=u,e._from&&(u=1-u),e._time=0,e._tTime=d,p=e._pt;p;)p.r(u,p.d),p=p._next;n<0&&kp(e,n,i,!0),e._onUpdate&&!i&&or(e,"onUpdate"),d&&e._repeat&&!i&&e.parent&&or(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===u&&(u&&ps(e,1),!i&&!en&&(or(e,u?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=n)},P4=function(e,n,i){var o;if(i>n)for(o=e._first;o&&o._start<=i;){if(o.data==="isPause"&&o._start>n)return o;o=o._next}else for(o=e._last;o&&o._start>=i;){if(o.data==="isPause"&&o._start<n)return o;o=o._prev}},sa=function(e,n,i,o){var l=e._repeat,u=ft(n)||0,c=e._tTime/e._tDur;return c&&!o&&(e._time*=u/e._dur),e._dur=u,e._tDur=l?l<0?1e10:ft(u*(l+1)+e._rDelay*l):u,c>0&&!o&&vf(e,e._tTime=e._tDur*c),e.parent&&yf(e),i||Js(e.parent,e),e},Cx=function(e){return e instanceof Vn?Js(e):sa(e,e._dur)},j4={_start:0,endTime:Ml,totalDuration:Ml},_r=function r(e,n,i){var o=e.labels,l=e._recent||j4,u=e.duration()>=Er?l.endTime(!1):e._dur,c,d,p;return Gt(n)&&(isNaN(n)||n in o)?(d=n.charAt(0),p=n.substr(-1)==="%",c=n.indexOf("="),d==="<"||d===">"?(c>=0&&(n=n.replace(/=/,"")),(d==="<"?l._start:l.endTime(l._repeat>=0))+(parseFloat(n.substr(1))||0)*(p?(c<0?l:i).totalDuration()/100:1)):c<0?(n in o||(o[n]=u),o[n]):(d=parseFloat(n.charAt(c-1)+n.substr(c+1)),p&&i&&(d=d/100*(hn(i)?i[0]:i).totalDuration()),c>1?r(e,n.substr(0,c-1),i)+d:u+d)):n==null?u:+n},kl=function(e,n,i){var o=Ni(n[1]),l=(o?2:1)+(e<2?0:1),u=n[l],c,d;if(o&&(u.duration=n[1]),u.parent=i,e){for(c=u,d=i;d&&!("immediateRender"in c);)c=d.vars.defaults||{},d=Wn(d.vars.inherit)&&d.parent;u.immediateRender=Wn(c.immediateRender),e<2?u.runBackwards=1:u.startAt=n[l-1]}return new Ft(n[0],u,n[l+1])},vs=function(e,n){return e||e===0?n(e):n},$l=function(e,n,i){return i<e?e:i>n?n:i},dn=function(e,n){return!Gt(e)||!(n=v4.exec(e))?"":n[1]},N4=function(e,n,i){return vs(i,function(o){return $l(e,n,o)})},Ep=[].slice,C_=function(e,n){return e&&fi(e)&&"length"in e&&(!n&&!e.length||e.length-1 in e&&fi(e[0]))&&!e.nodeType&&e!==ii},F4=function(e,n,i){return i===void 0&&(i=[]),e.forEach(function(o){var l;return Gt(o)&&!n||C_(o,1)?(l=i).push.apply(l,Tr(o)):i.push(o)})||i},Tr=function(e,n,i){return at&&!n&&at.selector?at.selector(e):Gt(e)&&!i&&(Sp||!oa())?Ep.call((n||Pm).querySelectorAll(e),0):hn(e)?F4(e,i):C_(e)?Ep.call(e,0):e?[e]:[]},Tp=function(e){return e=Tr(e)[0]||Ll("Invalid scope")||{},function(n){var i=e.current||e.nativeElement||e;return Tr(n,i.querySelectorAll?i:i===e?Ll("Invalid scope")||Pm.createElement("div"):e)}},P_=function(e){return e.sort(function(){return .5-Math.random()})},j_=function(e){if(vt(e))return e;var n=fi(e)?e:{each:e},i=Zs(n.ease),o=n.from||0,l=parseFloat(n.base)||0,u={},c=o>0&&o<1,d=isNaN(o)||c,p=n.axis,m=o,v=o;return Gt(o)?m=v={center:.5,edges:.5,end:1}[o]||0:!c&&d&&(m=o[0],v=o[1]),function(x,w,b){var S=(b||n).length,k=u[S],C,j,N,P,A,z,R,I,W;if(!k){if(W=n.grid==="auto"?0:(n.grid||[1,Er])[1],!W){for(R=-Er;R<(R=b[W++].getBoundingClientRect().left)&&W<S;);W<S&&W--}for(k=u[S]=[],C=d?Math.min(W,S)*m-.5:o%W,j=W===Er?0:d?S*v/W-.5:o/W|0,R=0,I=Er,z=0;z<S;z++)N=z%W-C,P=j-(z/W|0),k[z]=A=p?Math.abs(p==="y"?P:N):f_(N*N+P*P),A>R&&(R=A),A<I&&(I=A);o==="random"&&P_(k),k.max=R-I,k.min=I,k.v=S=(parseFloat(n.amount)||parseFloat(n.each)*(W>S?S-1:p?p==="y"?S/W:W:Math.max(W,S/W))||0)*(o==="edges"?-1:1),k.b=S<0?l-S:l,k.u=dn(n.amount||n.each)||0,i=i&&S<0?U4(i):i}return S=(k[x]-k.min)/k.max||0,ft(k.b+(i?i(S):S)*k.v)+k.u}},Cp=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var o=ft(Math.round(parseFloat(i)/e)*e*n);return(o-o%1)/n+(Ni(i)?0:dn(i))}},N_=function(e,n){var i=hn(e),o,l;return!i&&fi(e)&&(o=i=e.radius||Er,e.values?(e=Tr(e.values),(l=!Ni(e[0]))&&(o*=o)):e=Cp(e.increment)),vs(n,i?vt(e)?function(u){return l=e(u),Math.abs(l-u)<=o?l:u}:function(u){for(var c=parseFloat(l?u.x:u),d=parseFloat(l?u.y:0),p=Er,m=0,v=e.length,x,w;v--;)l?(x=e[v].x-c,w=e[v].y-d,x=x*x+w*w):x=Math.abs(e[v]-c),x<p&&(p=x,m=v);return m=!o||p<=o?e[m]:u,l||m===u||Ni(u)?m:m+dn(u)}:Cp(e))},F_=function(e,n,i,o){return vs(hn(e)?!n:i===!0?!!(i=0):!o,function(){return hn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(o=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(n-e+i*.99))/i)*i*o)/o})},L4=function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];return function(o){return n.reduce(function(l,u){return u(l)},o)}},M4=function(e,n){return function(i){return e(parseFloat(i))+(n||dn(i))}},R4=function(e,n,i){return M_(e,n,0,1,i)},L_=function(e,n,i){return vs(i,function(o){return e[~~n(o)]})},A4=function r(e,n,i){var o=n-e;return hn(e)?L_(e,r(0,e.length),n):vs(i,function(l){return(o+(l-e)%o)%o+e})},D4=function r(e,n,i){var o=n-e,l=o*2;return hn(e)?L_(e,r(0,e.length-1),n):vs(i,function(u){return u=(l+(u-e)%l)%l||0,e+(u>o?l-u:u)})},Rl=function(e){return e.replace(m4,function(n){var i=n.indexOf("[")+1,o=n.substring(i||7,i?n.indexOf("]"):n.length-1).split(g4);return F_(i?o:+o[0],i?0:+o[1],+o[2]||1e-5)})},M_=function(e,n,i,o,l){var u=n-e,c=o-i;return vs(l,function(d){return i+((d-e)/u*c||0)})},O4=function r(e,n,i,o){var l=isNaN(e+n)?0:function(w){return(1-w)*e+w*n};if(!l){var u=Gt(e),c={},d,p,m,v,x;if(i===!0&&(o=1)&&(i=null),u)e={p:e},n={p:n};else if(hn(e)&&!hn(n)){for(m=[],v=e.length,x=v-2,p=1;p<v;p++)m.push(r(e[p-1],e[p]));v--,l=function(b){b*=v;var S=Math.min(x,~~b);return m[S](b-S)},i=n}else o||(e=ra(hn(e)?[]:{},e));if(!m){for(d in n)Rm.call(c,e,d,"get",n[d]);l=function(b){return zm(b,c)||(u?e.p:e)}}}return vs(i,l)},Px=function(e,n,i){var o=e.labels,l=Er,u,c,d;for(u in o)c=o[u]-n,c<0==!!i&&c&&l>(c=Math.abs(c))&&(d=u,l=c);return d},or=function(e,n,i){var o=e.vars,l=o[n],u=at,c=e._ctx,d,p,m;if(l)return d=o[n+"Params"],p=o.callbackScope||e,i&&cs.length&&ef(),c&&(at=c),m=d?l.apply(p,d):l.call(p),at=u,m},ol=function(e){return ps(e),e.scrollTrigger&&e.scrollTrigger.kill(!!en),e.progress()<1&&or(e,"onInterrupt"),e},Uo,R_=[],A_=function(e){if(e)if(e=!e.name&&e.default||e,Cm()||e.headless){var n=e.name,i=vt(e),o=n&&!i&&e.init?function(){this._props=[]}:e,l={init:Ml,render:zm,add:Rm,kill:eP,modifier:Z4,rawVars:0},u={targetTest:0,get:0,getSetter:Om,aliases:{},register:0};if(oa(),e!==o){if(rr[n])return;fr(o,fr(tf(e,l),u)),ra(o.prototype,ra(l,tf(e,u))),rr[o.prop=n]=o,e.targetTest&&(Ac.push(o),Nm[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}y_(n,o),e.register&&e.register(Yn,o,Un)}else R_.push(e)},Ke=255,al={aqua:[0,Ke,Ke],lime:[0,Ke,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ke],navy:[0,0,128],white:[Ke,Ke,Ke],olive:[128,128,0],yellow:[Ke,Ke,0],orange:[Ke,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ke,0,0],pink:[Ke,192,203],cyan:[0,Ke,Ke],transparent:[Ke,Ke,Ke,0]},Lh=function(e,n,i){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(i-n)*e*6:e<.5?i:e*3<2?n+(i-n)*(2/3-e)*6:n)*Ke+.5|0},D_=function(e,n,i){var o=e?Ni(e)?[e>>16,e>>8&Ke,e&Ke]:0:al.black,l,u,c,d,p,m,v,x,w,b;if(!o){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),al[e])o=al[e];else if(e.charAt(0)==="#"){if(e.length<6&&(l=e.charAt(1),u=e.charAt(2),c=e.charAt(3),e="#"+l+l+u+u+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return o=parseInt(e.substr(1,6),16),[o>>16,o>>8&Ke,o&Ke,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),o=[e>>16,e>>8&Ke,e&Ke]}else if(e.substr(0,3)==="hsl"){if(o=b=e.match(bx),!n)d=+o[0]%360/360,p=+o[1]/100,m=+o[2]/100,u=m<=.5?m*(p+1):m+p-m*p,l=m*2-u,o.length>3&&(o[3]*=1),o[0]=Lh(d+1/3,l,u),o[1]=Lh(d,l,u),o[2]=Lh(d-1/3,l,u);else if(~e.indexOf("="))return o=e.match(h_),i&&o.length<4&&(o[3]=1),o}else o=e.match(bx)||al.transparent;o=o.map(Number)}return n&&!b&&(l=o[0]/Ke,u=o[1]/Ke,c=o[2]/Ke,v=Math.max(l,u,c),x=Math.min(l,u,c),m=(v+x)/2,v===x?d=p=0:(w=v-x,p=m>.5?w/(2-v-x):w/(v+x),d=v===l?(u-c)/w+(u<c?6:0):v===u?(c-l)/w+2:(l-u)/w+4,d*=60),o[0]=~~(d+.5),o[1]=~~(p*100+.5),o[2]=~~(m*100+.5)),i&&o.length<4&&(o[3]=1),o},O_=function(e){var n=[],i=[],o=-1;return e.split(fs).forEach(function(l){var u=l.match(Ho)||[];n.push.apply(n,u),i.push(o+=u.length+1)}),n.c=i,n},jx=function(e,n,i){var o="",l=(e+o).match(fs),u=n?"hsla(":"rgba(",c=0,d,p,m,v;if(!l)return e;if(l=l.map(function(x){return(x=D_(x,n,1))&&u+(n?x[0]+","+x[1]+"%,"+x[2]+"%,"+x[3]:x.join(","))+")"}),i&&(m=O_(e),d=i.c,d.join(o)!==m.c.join(o)))for(p=e.replace(fs,"1").split(Ho),v=p.length-1;c<v;c++)o+=p[c]+(~d.indexOf(c)?l.shift()||u+"0,0,0,0)":(m.length?m:l.length?l:i).shift());if(!p)for(p=e.split(fs),v=p.length-1;c<v;c++)o+=p[c]+l[c];return o+p[v]},fs=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in al)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),z4=/hsl[a]?\(/,z_=function(e){var n=e.join(" "),i;if(fs.lastIndex=0,fs.test(n))return i=z4.test(n),e[1]=jx(e[1],i),e[0]=jx(e[0],i,O_(e[1])),!0},Al,sr=(function(){var r=Date.now,e=500,n=33,i=r(),o=i,l=1e3/240,u=l,c=[],d,p,m,v,x,w,b=function S(k){var C=r()-o,j=k===!0,N,P,A,z;if((C>e||C<0)&&(i+=C-n),o+=C,A=o-i,N=A-u,(N>0||j)&&(z=++v.frame,x=A-v.time*1e3,v.time=A=A/1e3,u+=N+(N>=l?0:l-N),P=1),j||(d=p(S)),P)for(w=0;w<c.length;w++)c[w](A,x,z,k)};return v={time:0,frame:0,tick:function(){b(!0)},deltaRatio:function(k){return x/(1e3/(k||60))},wake:function(){m_&&(!Sp&&Cm()&&(ii=Sp=window,Pm=ii.document||{},cr.gsap=Yn,(ii.gsapVersions||(ii.gsapVersions=[])).push(Yn.version),g_(Zc||ii.GreenSockGlobals||!ii.gsap&&ii||{}),R_.forEach(A_)),m=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&v.sleep(),p=m||function(k){return setTimeout(k,u-v.time*1e3+1|0)},Al=1,b(2))},sleep:function(){(m?cancelAnimationFrame:clearTimeout)(d),Al=0,p=Ml},lagSmoothing:function(k,C){e=k||1/0,n=Math.min(C||33,e)},fps:function(k){l=1e3/(k||240),u=v.time*1e3+l},add:function(k,C,j){var N=C?function(P,A,z,R){k(P,A,z,R),v.remove(N)}:k;return v.remove(k),c[j?"unshift":"push"](N),oa(),N},remove:function(k,C){~(C=c.indexOf(k))&&c.splice(C,1)&&w>=C&&w--},_listeners:c},v})(),oa=function(){return!Al&&sr.wake()},Ve={},I4=/^[\d.\-M][\d.\-,\s]/,V4=/["']/g,B4=function(e){for(var n={},i=e.substr(1,e.length-3).split(":"),o=i[0],l=1,u=i.length,c,d,p;l<u;l++)d=i[l],c=l!==u-1?d.lastIndexOf(","):d.length,p=d.substr(0,c),n[o]=isNaN(p)?p.replace(V4,"").trim():+p,o=d.substr(c+1).trim();return n},W4=function(e){var n=e.indexOf("(")+1,i=e.indexOf(")"),o=e.indexOf("(",n);return e.substring(n,~o&&o<i?e.indexOf(")",i+1):i)},H4=function(e){var n=(e+"").split("("),i=Ve[n[0]];return i&&n.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[B4(n[1])]:W4(e).split(",").map(__)):Ve._CE&&I4.test(e)?Ve._CE("",e):i},U4=function(e){return function(n){return 1-e(1-n)}},Zs=function(e,n){return e&&(vt(e)?e:Ve[e]||H4(e))||n},io=function(e,n,i,o){i===void 0&&(i=function(d){return 1-n(1-d)}),o===void 0&&(o=function(d){return d<.5?n(d*2)/2:1-n((1-d)*2)/2});var l={easeIn:n,easeOut:i,easeInOut:o},u;return Hn(e,function(c){Ve[c]=cr[c]=l,Ve[u=c.toLowerCase()]=i;for(var d in l)Ve[u+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=Ve[c+"."+d]=l[d]}),l},I_=function(e){return function(n){return n<.5?(1-e(1-n*2))/2:.5+e((n-.5)*2)/2}},Mh=function r(e,n,i){var o=n>=1?n:1,l=(i||(e?.3:.45))/(n<1?n:1),u=l/_p*(Math.asin(1/o)||0),c=function(m){return m===1?1:o*Math.pow(2,-10*m)*p4((m-u)*l)+1},d=e==="out"?c:e==="in"?function(p){return 1-c(1-p)}:I_(c);return l=_p/l,d.config=function(p,m){return r(e,p,m)},d},Rh=function r(e,n){n===void 0&&(n=1.70158);var i=function(u){return u?--u*u*((n+1)*u+n)+1:0},o=e==="out"?i:e==="in"?function(l){return 1-i(1-l)}:I_(i);return o.config=function(l){return r(e,l)},o};Hn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var n=e<5?e+1:e;io(r+",Power"+(n-1),e?function(i){return Math.pow(i,n)}:function(i){return i},function(i){return 1-Math.pow(1-i,n)},function(i){return i<.5?Math.pow(i*2,n)/2:1-Math.pow((1-i)*2,n)/2})});Ve.Linear.easeNone=Ve.none=Ve.Linear.easeIn;io("Elastic",Mh("in"),Mh("out"),Mh());(function(r,e){var n=1/e,i=2*n,o=2.5*n,l=function(c){return c<n?r*c*c:c<i?r*Math.pow(c-1.5/e,2)+.75:c<o?r*(c-=2.25/e)*c+.9375:r*Math.pow(c-2.625/e,2)+.984375};io("Bounce",function(u){return 1-l(1-u)},l)})(7.5625,2.75);io("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});io("Circ",function(r){return-(f_(1-r*r)-1)});io("Sine",function(r){return r===1?1:-h4(r*f4)+1});io("Back",Rh("in"),Rh("out"),Rh());Ve.SteppedEase=Ve.steps=cr.SteppedEase={config:function(e,n){e===void 0&&(e=1);var i=1/e,o=e+(n?0:1),l=n?1:0,u=1-Ge;return function(c){return((o*$l(0,u,c)|0)+l)*i}}};Fl.ease=Ve["quad.out"];Hn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Fm+=r+","+r+"Params,"});var V_=function(e,n){this.id=d4++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:x_,this.set=n?n.getSetter:Om},Dl=(function(){function r(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,sa(this,+n.duration,1,1),this.data=n.data,at&&(this._ctx=at,at.data.push(this)),Al||sr.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,sa(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,o){if(oa(),!arguments.length)return this._tTime;var l=this._dp;if(l&&l.smoothChildTiming&&this._ts){for(vf(this,i),!l._dp||l.parent||k_(l,this);l&&l.parent;)l.parent._time!==l._start+(l._ts>=0?l._tTime/l._ts:(l.totalDuration()-l._tTime)/-l._ts)&&l.totalTime(l._tTime,!0),l=l.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&oi(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!o||this._initted&&Math.abs(this._zTime)===Ge||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),w_(this,i,o)),this},e.time=function(i,o){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Tx(this))%(this._dur+this._rDelay)||(i?this._dur:0),o):this._time},e.totalProgress=function(i,o){return arguments.length?this.totalTime(this.totalDuration()*i,o):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,o){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Tx(this),o):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,o){var l=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*l,o):this._repeat?ia(this._tTime,l)+1:1},e.timeScale=function(i,o){if(!arguments.length)return this._rts===-Ge?0:this._rts;if(this._rts===i)return this;var l=this.parent&&this._ts?nf(this.parent._time,this):this._tTime,u=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ge?0:this._rts;var c=this.totalDuration();return(u!==this._rts<0||l>0&&l<c)&&this.totalTime($l(-Math.abs(this._delay),c,l),o!==!1),yf(this),k4(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{oa(),this._ts=this._rts;var o=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,l=this.progress()===1&&Math.abs(this._zTime)!==Ge,u;if(l)for(this._tTime-=Ge,u=this._first;u;){if(!u._dur&&u._zTime<0&&u._ts&&u._start<=o+Ge){l=!1;break}u=u._next}this.totalTime(o,l)}return this},e.startTime=function(i){if(arguments.length){this._start=ft(i);var o=this.parent||this._dp;return o&&(o._sort||!this.parent)&&oi(o,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Wn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var o=this.parent||this._dp;return o?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?nf(o.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=w4);var o=en;return en=i,Mm(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),en=o,this},e.globalTime=function(i){for(var o=this,l=arguments.length?i:o.rawTime();o;)l=o._start+l/(Math.abs(o._ts)||1),o=o._dp;return!this.parent&&this._sat?this._sat.globalTime(i):l},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Cx(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var o=this._time;return this._rDelay=i,Cx(this),o?this.time(o):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,o){return this.totalTime(_r(this,i),Wn(o))},e.restart=function(i,o){return this.play().totalTime(i?-this._delay:0,Wn(o)),this._dur||(this._zTime=-Ge),this},e.play=function(i,o){return i!=null&&this.seek(i,o),this.reversed(!1).paused(!1)},e.reverse=function(i,o){return i!=null&&this.seek(i||this.totalDuration(),o),this.reversed(!0).paused(!1)},e.pause=function(i,o){return i!=null&&this.seek(i,o),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ge:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ge,this},e.isActive=function(){var i=this.parent||this._dp,o=this._start,l;return!!(!i||this._ts&&this._initted&&i.isActive()&&(l=i.rawTime(!0))>=o&&l<this.endTime(!0)-Ge)},e.eventCallback=function(i,o,l){var u=this.vars;return arguments.length>1?(o?(u[i]=o,l&&(u[i+"Params"]=l),i==="onUpdate"&&(this._onUpdate=o)):delete u[i],this):u[i]},e.then=function(i){var o=this,l=o._prom;return new Promise(function(u){var c=vt(i)?i:S_,d=function(){var m=o.then;o.then=null,l&&l(),vt(c)&&(c=c(o))&&(c.then||c===o)&&(o.then=m),u(c),o.then=m};o._initted&&o.totalProgress()===1&&o._ts>=0||!o._tTime&&o._ts<0?d():o._prom=d})},e.kill=function(){ol(this)},r})();fr(Dl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ge,_prom:0,_ps:!1,_rts:1});var Vn=(function(r){c_(e,r);function e(i,o){var l;return i===void 0&&(i={}),l=r.call(this,i)||this,l.labels={},l.smoothChildTiming=!!i.smoothChildTiming,l.autoRemoveChildren=!!i.autoRemoveChildren,l._sort=Wn(i.sortChildren),dt&&oi(i.parent||dt,ki(l),o),i.reversed&&l.reverse(),i.paused&&l.paused(!0),i.scrollTrigger&&E_(ki(l),i.scrollTrigger),l}var n=e.prototype;return n.to=function(o,l,u){return kl(0,arguments,this),this},n.from=function(o,l,u){return kl(1,arguments,this),this},n.fromTo=function(o,l,u,c){return kl(2,arguments,this),this},n.set=function(o,l,u){return l.duration=0,l.parent=this,bl(l).repeatDelay||(l.repeat=0),l.immediateRender=!!l.immediateRender,new Ft(o,l,_r(this,u),1),this},n.call=function(o,l,u){return oi(this,Ft.delayedCall(0,o,l),u)},n.staggerTo=function(o,l,u,c,d,p,m){return u.duration=l,u.stagger=u.stagger||c,u.onComplete=p,u.onCompleteParams=m,u.parent=this,new Ft(o,u,_r(this,d)),this},n.staggerFrom=function(o,l,u,c,d,p,m){return u.runBackwards=1,bl(u).immediateRender=Wn(u.immediateRender),this.staggerTo(o,l,u,c,d,p,m)},n.staggerFromTo=function(o,l,u,c,d,p,m,v){return c.startAt=u,bl(c).immediateRender=Wn(c.immediateRender),this.staggerTo(o,l,c,d,p,m,v)},n.render=function(o,l,u){var c=this._time,d=this._dirty?this.totalDuration():this._tDur,p=this._dur,m=o<=0?0:ft(o),v=this._zTime<0!=o<0&&(this._initted||!p),x,w,b,S,k,C,j,N,P,A,z,R;if(this!==dt&&m>d&&o>=0&&(m=d),m!==this._tTime||u||v){if(c!==this._time&&p&&(m+=this._time-c,o+=this._time-c),x=m,P=this._start,N=this._ts,C=!N,v&&(p||(c=this._zTime),(o||!l)&&(this._zTime=o)),this._repeat){if(z=this._yoyo,k=p+this._rDelay,this._repeat<-1&&o<0)return this.totalTime(k*100+o,l,u);if(x=ft(m%k),m===d?(S=this._repeat,x=p):(A=ft(m/k),S=~~A,S&&S===A&&(x=p,S--),x>p&&(x=p)),A=ia(this._tTime,k),!c&&this._tTime&&A!==S&&this._tTime-A*k-this._dur<=0&&(A=S),z&&S&1&&(x=p-x,R=1),S!==A&&!this._lock){var I=z&&A&1,W=I===(z&&S&1);if(S<A&&(I=!I),c=I?0:m%p?p:m,this._lock=1,this.render(c||(R?0:ft(S*k)),l,!p)._lock=0,this._tTime=m,!l&&this.parent&&or(this,"onRepeat"),this.vars.repeatRefresh&&!R&&(this.invalidate()._lock=1,A=S),c&&c!==this._time||C!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(p=this._dur,d=this._tDur,W&&(this._lock=2,c=I?p:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!R&&this.invalidate()),this._lock=0,!this._ts&&!C)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(j=P4(this,ft(c),ft(x)),j&&(m-=x-(x=j._start))),this._tTime=m,this._time=x,this._act=!!N,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=o,c=0),!c&&m&&p&&!l&&!A&&(or(this,"onStart"),this._tTime!==m))return this;if(x>=c&&o>=0)for(w=this._first;w;){if(b=w._next,(w._act||x>=w._start)&&w._ts&&j!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(x-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(x-w._start)*w._ts,l,u),x!==this._time||!this._ts&&!C){j=0,b&&(m+=this._zTime=-Ge);break}}w=b}else{w=this._last;for(var O=o<0?o:x;w;){if(b=w._prev,(w._act||O<=w._end)&&w._ts&&j!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(O-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(O-w._start)*w._ts,l,u||en&&Mm(w)),x!==this._time||!this._ts&&!C){j=0,b&&(m+=this._zTime=O?-Ge:Ge);break}}w=b}}if(j&&!l&&(this.pause(),j.render(x>=c?0:-Ge)._zTime=x>=c?1:-1,this._ts))return this._start=P,yf(this),this.render(o,l,u);this._onUpdate&&!l&&or(this,"onUpdate",!0),(m===d&&this._tTime>=this.totalDuration()||!m&&c)&&(P===this._start||Math.abs(N)!==Math.abs(this._ts))&&(this._lock||((o||!p)&&(m===d&&this._ts>0||!m&&this._ts<0)&&ps(this,1),!l&&!(o<0&&!c)&&(m||c||!d)&&(or(this,m===d&&o>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(m<d&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(o,l){var u=this;if(Ni(l)||(l=_r(this,l,o)),!(o instanceof Dl)){if(hn(o))return o.forEach(function(c){return u.add(c,l)}),this;if(Gt(o))return this.addLabel(o,l);if(vt(o))o=Ft.delayedCall(0,o);else return this}return this!==o?oi(this,o,l):this},n.getChildren=function(o,l,u,c){o===void 0&&(o=!0),l===void 0&&(l=!0),u===void 0&&(u=!0),c===void 0&&(c=-Er);for(var d=[],p=this._first;p;)p._start>=c&&(p instanceof Ft?l&&d.push(p):(u&&d.push(p),o&&d.push.apply(d,p.getChildren(!0,l,u)))),p=p._next;return d},n.getById=function(o){for(var l=this.getChildren(1,1,1),u=l.length;u--;)if(l[u].vars.id===o)return l[u]},n.remove=function(o){return Gt(o)?this.removeLabel(o):vt(o)?this.killTweensOf(o):(o.parent===this&&gf(this,o),o===this._recent&&(this._recent=this._last),Js(this))},n.totalTime=function(o,l){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ft(sr.time-(this._ts>0?o/this._ts:(this.totalDuration()-o)/-this._ts))),r.prototype.totalTime.call(this,o,l),this._forcing=0,this):this._tTime},n.addLabel=function(o,l){return this.labels[o]=_r(this,l),this},n.removeLabel=function(o){return delete this.labels[o],this},n.addPause=function(o,l,u){var c=Ft.delayedCall(0,l||Ml,u);return c.data="isPause",this._hasPause=1,oi(this,c,_r(this,o))},n.removePause=function(o){var l=this._first;for(o=_r(this,o);l;)l._start===o&&l.data==="isPause"&&ps(l),l=l._next},n.killTweensOf=function(o,l,u){for(var c=this.getTweensOf(o,u),d=c.length;d--;)ss!==c[d]&&c[d].kill(o,l);return this},n.getTweensOf=function(o,l){for(var u=[],c=Tr(o),d=this._first,p=Ni(l),m;d;)d instanceof Ft?_4(d._targets,c)&&(p?(!ss||d._initted&&d._ts)&&d.globalTime(0)<=l&&d.globalTime(d.totalDuration())>l:!l||d.isActive())&&u.push(d):(m=d.getTweensOf(c,l)).length&&u.push.apply(u,m),d=d._next;return u},n.tweenTo=function(o,l){l=l||{};var u=this,c=_r(u,o),d=l,p=d.startAt,m=d.onStart,v=d.onStartParams,x=d.immediateRender,w,b=Ft.to(u,fr({ease:l.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale())||Ge,onStart:function(){if(u.pause(),!w){var k=l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale());b._dur!==k&&sa(b,k,0,1).render(b._time,!0,!0),w=1}m&&m.apply(b,v||[])}},l));return x?b.render(0):b},n.tweenFromTo=function(o,l,u){return this.tweenTo(l,fr({startAt:{time:_r(this,o)}},u))},n.recent=function(){return this._recent},n.nextLabel=function(o){return o===void 0&&(o=this._time),Px(this,_r(this,o))},n.previousLabel=function(o){return o===void 0&&(o=this._time),Px(this,_r(this,o),1)},n.currentLabel=function(o){return arguments.length?this.seek(o,!0):this.previousLabel(this._time+Ge)},n.shiftChildren=function(o,l,u){u===void 0&&(u=0);var c=this._first,d=this.labels,p;for(o=ft(o);c;)c._start>=u&&(c._start+=o,c._end+=o),c=c._next;if(l)for(p in d)d[p]>=u&&(d[p]+=o);return Js(this)},n.invalidate=function(o){var l=this._first;for(this._lock=0;l;)l.invalidate(o),l=l._next;return r.prototype.invalidate.call(this,o)},n.clear=function(o){o===void 0&&(o=!0);for(var l=this._first,u;l;)u=l._next,this.remove(l),l=u;return this._dp&&(this._time=this._tTime=this._pTime=0),o&&(this.labels={}),Js(this)},n.totalDuration=function(o){var l=0,u=this,c=u._last,d=Er,p,m,v;if(arguments.length)return u.timeScale((u._repeat<0?u.duration():u.totalDuration())/(u.reversed()?-o:o));if(u._dirty){for(v=u.parent;c;)p=c._prev,c._dirty&&c.totalDuration(),m=c._start,m>d&&u._sort&&c._ts&&!u._lock?(u._lock=1,oi(u,c,m-c._delay,1)._lock=0):d=m,m<0&&c._ts&&(l-=m,(!v&&!u._dp||v&&v.smoothChildTiming)&&(u._start+=ft(m/u._ts),u._time-=m,u._tTime-=m),u.shiftChildren(-m,!1,-1/0),d=0),c._end>l&&c._ts&&(l=c._end),c=p;sa(u,u===dt&&u._time>l?u._time:l,1,1),u._dirty=0}return u._tDur},e.updateRoot=function(o){if(dt._ts&&(w_(dt,nf(o,dt)),v_=sr.frame),sr.frame>=kx){kx+=ur.autoSleep||120;var l=dt._first;if((!l||!l._ts)&&ur.autoSleep&&sr._listeners.length<2){for(;l&&!l._ts;)l=l._next;l||sr.sleep()}}},e})(Dl);fr(Vn.prototype,{_lock:0,_hasPause:0,_forcing:0});var $4=function(e,n,i,o,l,u,c){var d=new Un(this._pt,e,n,0,1,$_,null,l),p=0,m=0,v,x,w,b,S,k,C,j;for(d.b=i,d.e=o,i+="",o+="",(C=~o.indexOf("random("))&&(o=Rl(o)),u&&(j=[i,o],u(j,e,n),i=j[0],o=j[1]),x=i.match(Nh)||[];v=Nh.exec(o);)b=v[0],S=o.substring(p,v.index),w?w=(w+1)%5:S.substr(-5)==="rgba("&&(w=1),b!==x[m++]&&(k=parseFloat(x[m-1])||0,d._pt={_next:d._pt,p:S||m===1?S:",",s:k,c:b.charAt(1)==="="?Ko(k,b)-k:parseFloat(b)-k,m:w&&w<4?Math.round:0},p=Nh.lastIndex);return d.c=p<o.length?o.substring(p,o.length):"",d.fp=c,(p_.test(o)||C)&&(d.e=0),this._pt=d,d},Rm=function(e,n,i,o,l,u,c,d,p,m){vt(o)&&(o=o(l||0,e,u));var v=e[n],x=i!=="get"?i:vt(v)?p?e[n.indexOf("set")||!vt(e["get"+n.substr(3)])?n:"get"+n.substr(3)](p):e[n]():v,w=vt(v)?p?q4:H_:Dm,b;if(Gt(o)&&(~o.indexOf("random(")&&(o=Rl(o)),o.charAt(1)==="="&&(b=Ko(x,o)+(dn(x)||0),(b||b===0)&&(o=b))),!m||x!==o||Pp)return!isNaN(x*o)&&o!==""?(b=new Un(this._pt,e,n,+x||0,o-(x||0),typeof v=="boolean"?J4:U_,0,w),p&&(b.fp=p),c&&b.modifier(c,this,e),this._pt=b):(!v&&!(n in e)&&jm(n,o),$4.call(this,e,n,x,o,w,d||ur.stringFilter,p))},Y4=function(e,n,i,o,l){if(vt(e)&&(e=El(e,l,n,i,o)),!fi(e)||e.style&&e.nodeType||hn(e)||d_(e))return Gt(e)?El(e,l,n,i,o):e;var u={},c;for(c in e)u[c]=El(e[c],l,n,i,o);return u},B_=function(e,n,i,o,l,u){var c,d,p,m;if(rr[e]&&(c=new rr[e]).init(l,c.rawVars?n[e]:Y4(n[e],o,l,u,i),i,o,u)!==!1&&(i._pt=d=new Un(i._pt,l,e,0,1,c.render,c,0,c.priority),i!==Uo))for(p=i._ptLookup[i._targets.indexOf(l)],m=c._props.length;m--;)p[c._props[m]]=d;return c},ss,Pp,Am=function r(e,n,i){var o=e.vars,l=o.ease,u=o.startAt,c=o.immediateRender,d=o.lazy,p=o.onUpdate,m=o.runBackwards,v=o.yoyoEase,x=o.keyframes,w=o.autoRevert,b=e._dur,S=e._startAt,k=e._targets,C=e.parent,j=C&&C.data==="nested"?C.vars.targets:k,N=e._overwrite==="auto"&&!Em,P=e.timeline,A=o.easeReverse||v,z,R,I,W,O,Z,Y,he,se,pe,ce,te,U;if(P&&(!x||!l)&&(l="none"),e._ease=Zs(l,Fl.ease),e._rEase=A&&(Zs(A)||e._ease),e._from=!P&&!!o.runBackwards,e._from&&(e.ratio=1),!P||x&&!o.stagger){if(he=k[0]?Qs(k[0]).harness:0,te=he&&o[he.prop],z=tf(o,Nm),S&&(S._zTime<0&&S.progress(1),n<0&&m&&c&&!w?S.render(-1,!0):S.revert(m&&b?Rc:x4),S._lazy=0),u){if(ps(e._startAt=Ft.set(k,fr({data:"isStart",overwrite:!1,parent:C,immediateRender:!0,lazy:!S&&Wn(d),startAt:null,delay:0,onUpdate:p&&function(){return or(e,"onUpdate")},stagger:0},u))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en||!c&&!w)&&e._startAt.revert(Rc),c&&b&&n<=0&&i<=0){n&&(e._zTime=n);return}}else if(m&&b&&!S){if(n&&(c=!1),I=fr({overwrite:!1,data:"isFromStart",lazy:c&&!S&&Wn(d),immediateRender:c,stagger:0,parent:C},z),te&&(I[he.prop]=te),ps(e._startAt=Ft.set(k,I)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en?e._startAt.revert(Rc):e._startAt.render(-1,!0)),e._zTime=n,!c)r(e._startAt,Ge,Ge);else if(!n)return}for(e._pt=e._ptCache=0,d=b&&Wn(d)||d&&!b,R=0;R<k.length;R++){if(O=k[R],Y=O._gsap||Lm(k)[R]._gsap,e._ptLookup[R]=pe={},bp[Y.id]&&cs.length&&ef(),ce=j===k?R:j.indexOf(O),he&&(se=new he).init(O,te||z,e,ce,j)!==!1&&(e._pt=W=new Un(e._pt,O,se.name,0,1,se.render,se,0,se.priority),se._props.forEach(function(Q){pe[Q]=W}),se.priority&&(Z=1)),!he||te)for(I in z)rr[I]&&(se=B_(I,z,e,ce,O,j))?se.priority&&(Z=1):pe[I]=W=Rm.call(e,O,I,"get",z[I],ce,j,0,o.stringFilter);e._op&&e._op[R]&&e.kill(O,e._op[R]),N&&e._pt&&(ss=e,dt.killTweensOf(O,pe,e.globalTime(n)),U=!e.parent,ss=0),e._pt&&d&&(bp[Y.id]=1)}Z&&Y_(e),e._onInit&&e._onInit(e)}e._onUpdate=p,e._initted=(!e._op||e._pt)&&!U,x&&n<=0&&P.render(Er,!0,!0)},X4=function(e,n,i,o,l,u,c,d){var p=(e._pt&&e._ptCache||(e._ptCache={}))[n],m,v,x,w;if(!p)for(p=e._ptCache[n]=[],x=e._ptLookup,w=e._targets.length;w--;){if(m=x[w][n],m&&m.d&&m.d._pt)for(m=m.d._pt;m&&m.p!==n&&m.fp!==n;)m=m._next;if(!m)return Pp=1,e.vars[n]="+=0",Am(e,c),Pp=0,d?Ll(n+" not eligible for reset. Try splitting into individual properties"):1;p.push(m)}for(w=p.length;w--;)v=p[w],m=v._pt||v,m.s=(o||o===0)&&!l?o:m.s+(o||0)+u*m.c,m.c=i-m.s,v.e&&(v.e=bt(i)+dn(v.e)),v.b&&(v.b=m.s+dn(v.b))},G4=function(e,n){var i=e[0]?Qs(e[0]).harness:0,o=i&&i.aliases,l,u,c,d;if(!o)return n;l=ra({},n);for(u in o)if(u in l)for(d=o[u].split(","),c=d.length;c--;)l[d[c]]=l[u];return l},K4=function(e,n,i,o){var l=n.ease||o||"power1.inOut",u,c;if(hn(n))c=i[e]||(i[e]=[]),n.forEach(function(d,p){return c.push({t:p/(n.length-1)*100,v:d,e:l})});else for(u in n)c=i[u]||(i[u]=[]),u==="ease"||c.push({t:parseFloat(e),v:n[u],e:l})},El=function(e,n,i,o,l){return vt(e)?e.call(n,i,o,l):Gt(e)&&~e.indexOf("random(")?Rl(e):e},sf=Fm+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",W_={};Hn(sf+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return W_[r]=1});sf=sf.split(",");var Ft=(function(r){c_(e,r);function e(i,o,l,u){var c;typeof o=="number"&&(l.duration=o,o=l,l=null),c=r.call(this,u?o:bl(o))||this;var d=c.vars,p=d.duration,m=d.delay,v=d.immediateRender,x=d.stagger,w=d.overwrite,b=d.keyframes,S=d.defaults,k=d.scrollTrigger,C=o.parent||dt,j=(hn(i)||d_(i)?Ni(i[0]):"length"in o)?[i]:Tr(i),N,P,A,z,R,I,W,O;if(c._targets=j.length?Lm(j):Ll("GSAP target "+i+" not found. https://gsap.com",!ur.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=w,b||x||wc(p)||wc(m)){o=c.vars;var Z=o.easeReverse||o.yoyoEase;if(N=c.timeline=new Vn({data:"nested",defaults:S||{},targets:C&&C.data==="nested"?C.vars.targets:j}),N.kill(),N.parent=N._dp=ki(c),N._start=0,x||wc(p)||wc(m)){if(z=j.length,W=x&&j_(x),fi(x))for(R in x)~sf.indexOf(R)&&(O||(O={}),O[R]=x[R]);for(P=0;P<z;P++)A=tf(o,W_),A.stagger=0,Z&&(A.easeReverse=Z),O&&ra(A,O),I=j[P],A.duration=+El(p,ki(c),P,I,j),A.delay=(+El(m,ki(c),P,I,j)||0)-c._delay,!x&&z===1&&A.delay&&(c._delay=m=A.delay,c._start+=m,A.delay=0),N.to(I,A,W?W(P,I,j):0),N._ease=Ve.none;N.duration()?p=m=0:c.timeline=0}else if(b){bl(fr(N.vars.defaults,{ease:"none"})),N._ease=Zs(b.ease||o.ease||"none");var Y=0,he,se,pe;if(hn(b))b.forEach(function(ce){return N.to(j,ce,">")}),N.duration();else{A={};for(R in b)R==="ease"||R==="easeEach"||K4(R,b[R],A,b.easeEach);for(R in A)for(he=A[R].sort(function(ce,te){return ce.t-te.t}),Y=0,P=0;P<he.length;P++)se=he[P],pe={ease:se.e,duration:(se.t-(P?he[P-1].t:0))/100*p},pe[R]=se.v,N.to(j,pe,Y),Y+=pe.duration;N.duration()<p&&N.to({},{duration:p-N.duration()})}}p||c.duration(p=N.duration())}else c.timeline=0;return w===!0&&!Em&&(ss=ki(c),dt.killTweensOf(j),ss=0),oi(C,ki(c),l),o.reversed&&c.reverse(),o.paused&&c.paused(!0),(v||!p&&!b&&c._start===ft(C._time)&&Wn(v)&&E4(ki(c))&&C.data!=="nested")&&(c._tTime=-Ge,c.render(Math.max(0,-m)||0)),k&&E_(ki(c),k),c}var n=e.prototype;return n.render=function(o,l,u){var c=this._time,d=this._tDur,p=this._dur,m=o<0,v=o>d-Ge&&!m?d:o<Ge?0:o,x,w,b,S,k,C,j,N;if(!p)C4(this,o,l,u);else if(v!==this._tTime||!o||u||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==m||this._lazy){if(x=v,N=this.timeline,this._repeat){if(S=p+this._rDelay,this._repeat<-1&&m)return this.totalTime(S*100+o,l,u);if(x=ft(v%S),v===d?(b=this._repeat,x=p):(k=ft(v/S),b=~~k,b&&b===k?(x=p,b--):x>p&&(x=p)),C=this._yoyo&&b&1,C&&(x=p-x),k=ia(this._tTime,S),x===c&&!u&&this._initted&&b===k)return this._tTime=v,this;b!==k&&this.vars.repeatRefresh&&!C&&!this._lock&&x!==S&&this._initted&&(this._lock=u=1,this.render(ft(S*b),!0).invalidate()._lock=0)}if(!this._initted){if(T_(this,m?o:x,u,l,v))return this._tTime=0,this;if(c!==this._time&&!(u&&this.vars.repeatRefresh&&b!==k))return this;if(p!==this._dur)return this.render(o,l,u)}if(this._rEase){var P=x<c;if(P!==this._inv){var A=P?c:p-c;this._inv=P,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=A?(P?-1:1)/A:0,this._invScale=P?-this.ratio:1-this.ratio,this._invEase=P?this._rEase:this._ease}this.ratio=j=this._invRatio+this._invScale*this._invEase((x-this._invTime)*this._invRecip)}else this.ratio=j=this._ease(x/p);if(this._from&&(this.ratio=j=1-j),this._tTime=v,this._time=x,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&v&&!l&&!k&&(or(this,"onStart"),this._tTime!==v))return this;for(w=this._pt;w;)w.r(j,w.d),w=w._next;N&&N.render(o<0?o:N._dur*N._ease(x/this._dur),l,u)||this._startAt&&(this._zTime=o),this._onUpdate&&!l&&(m&&kp(this,o,l,u),or(this,"onUpdate")),this._repeat&&b!==k&&this.vars.onRepeat&&!l&&this.parent&&or(this,"onRepeat"),(v===this._tDur||!v)&&this._tTime===v&&(m&&!this._onUpdate&&kp(this,o,!0,!0),(o||!p)&&(v===this._tDur&&this._ts>0||!v&&this._ts<0)&&ps(this,1),!l&&!(m&&!c)&&(v||c||C)&&(or(this,v===d?"onComplete":"onReverseComplete",!0),this._prom&&!(v<d&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(o){return(!o||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(o),r.prototype.invalidate.call(this,o)},n.resetTo=function(o,l,u,c,d){Al||sr.wake(),this._ts||this.play();var p=Math.min(this._dur,(this._dp._time-this._start)*this._ts),m;return this._initted||Am(this,p),m=this._ease(p/this._dur),X4(this,o,l,u,c,m,p,d)?this.resetTo(o,l,u,c,1):(vf(this,0),this.parent||b_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(o,l){if(l===void 0&&(l="all"),!o&&(!l||l==="all"))return this._lazy=this._pt=0,this.parent?ol(this):this.scrollTrigger&&this.scrollTrigger.kill(!!en),this;if(this.timeline){var u=this.timeline.totalDuration();return this.timeline.killTweensOf(o,l,ss&&ss.vars.overwrite!==!0)._first||ol(this),this.parent&&u!==this.timeline.totalDuration()&&sa(this,this._dur*this.timeline._tDur/u,0,1),this}var c=this._targets,d=o?Tr(o):c,p=this._ptLookup,m=this._pt,v,x,w,b,S,k,C;if((!l||l==="all")&&b4(c,d))return l==="all"&&(this._pt=0),ol(this);for(v=this._op=this._op||[],l!=="all"&&(Gt(l)&&(S={},Hn(l,function(j){return S[j]=1}),l=S),l=G4(c,l)),C=c.length;C--;)if(~d.indexOf(c[C])){x=p[C],l==="all"?(v[C]=l,b=x,w={}):(w=v[C]=v[C]||{},b=l);for(S in b)k=x&&x[S],k&&((!("kill"in k.d)||k.d.kill(S)===!0)&&gf(this,k,"_pt"),delete x[S]),w!=="all"&&(w[S]=1)}return this._initted&&!this._pt&&m&&ol(this),this},e.to=function(o,l){return new e(o,l,arguments[2])},e.from=function(o,l){return kl(1,arguments)},e.delayedCall=function(o,l,u,c){return new e(l,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:o,onComplete:l,onReverseComplete:l,onCompleteParams:u,onReverseCompleteParams:u,callbackScope:c})},e.fromTo=function(o,l,u){return kl(2,arguments)},e.set=function(o,l){return l.duration=0,l.repeatDelay||(l.repeat=0),new e(o,l)},e.killTweensOf=function(o,l,u){return dt.killTweensOf(o,l,u)},e})(Dl);fr(Ft.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Hn("staggerTo,staggerFrom,staggerFromTo",function(r){Ft[r]=function(){var e=new Vn,n=Ep.call(arguments,0);return n.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,n)}});var Dm=function(e,n,i){return e[n]=i},H_=function(e,n,i){return e[n](i)},q4=function(e,n,i,o){return e[n](o.fp,i)},Q4=function(e,n,i){return e.setAttribute(n,i)},Om=function(e,n){return vt(e[n])?H_:Tm(e[n])&&e.setAttribute?Q4:Dm},U_=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},J4=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},$_=function(e,n){var i=n._pt,o="";if(!e&&n.b)o=n.b;else if(e===1&&n.e)o=n.e;else{for(;i;)o=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+o,i=i._next;o+=n.c}n.set(n.t,n.p,o,n)},zm=function(e,n){for(var i=n._pt;i;)i.r(e,i.d),i=i._next},Z4=function(e,n,i,o){for(var l=this._pt,u;l;)u=l._next,l.p===o&&l.modifier(e,n,i),l=u},eP=function(e){for(var n=this._pt,i,o;n;)o=n._next,n.p===e&&!n.op||n.op===e?gf(this,n,"_pt"):n.dep||(i=1),n=o;return!i},tP=function(e,n,i,o){o.mSet(e,n,o.m.call(o.tween,i,o.mt),o)},Y_=function(e){for(var n=e._pt,i,o,l,u;n;){for(i=n._next,o=l;o&&o.pr>n.pr;)o=o._next;(n._prev=o?o._prev:u)?n._prev._next=n:l=n,(n._next=o)?o._prev=n:u=n,n=i}e._pt=l},Un=(function(){function r(n,i,o,l,u,c,d,p,m){this.t=i,this.s=l,this.c=u,this.p=o,this.r=c||U_,this.d=d||this,this.set=p||Dm,this.pr=m||0,this._next=n,n&&(n._prev=this)}var e=r.prototype;return e.modifier=function(i,o,l){this.mSet=this.mSet||this.set,this.set=tP,this.m=i,this.mt=l,this.tween=o},r})();Hn(Fm+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Nm[r]=1});cr.TweenMax=cr.TweenLite=Ft;cr.TimelineLite=cr.TimelineMax=Vn;dt=new Vn({sortChildren:!1,defaults:Fl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ur.stringFilter=z_;var eo=[],Dc={},nP=[],Nx=0,rP=0,Ah=function(e){return(Dc[e]||nP).map(function(n){return n()})},Ol=function(){var e=Date.now(),n=[];e-Nx>2&&(Ah("matchMediaInit"),eo.forEach(function(i){var o=i.queries,l=i.conditions,u,c,d,p;for(c in o)u=ii.matchMedia(o[c]).matches,u&&(d=1),u!==l[c]&&(l[c]=u,p=1);p&&(i.revert(),d&&n.push(i))}),Ah("matchMediaRevert"),n.forEach(function(i){return i.onMatch(i,function(o){return i.add(null,o)})}),Nx=e,Ah("matchMedia"))},X_=(function(){function r(n,i){this.selector=i&&Tp(i),this.data=[],this._r=[],this.isReverted=!1,this.id=rP++,n&&this.add(n)}var e=r.prototype;return e.add=function(i,o,l){vt(i)&&(l=o,o=i,i=vt);var u=this,c=function(){var p=at,m=u.selector,v;return p&&p!==u&&p.data.push(u),l&&(u.selector=Tp(l)),at=u,v=o.apply(u,arguments),vt(v)&&u._r.push(v),at=p,u.selector=m,u.isReverted=!1,v};return u.last=c,i===vt?c(u,function(d){return u.add(null,d)}):i?u[i]=c:c},e.ignore=function(i){var o=at;at=null,i(this),at=o},e.getTweens=function(){var i=[];return this.data.forEach(function(o){return o instanceof r?i.push.apply(i,o.getTweens()):o instanceof Ft&&!(o.parent&&o.parent.data==="nested")&&i.push(o)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,o){var l=this;if(i?(function(){for(var c=l.getTweens(),d=l.data.length,p;d--;)p=l.data[d],p.data==="isFlip"&&(p.revert(),p.getChildren(!0,!0,!1).forEach(function(m){return c.splice(c.indexOf(m),1)}));for(c.map(function(m){return{g:m._dur||m._delay||m._sat&&!m._sat.vars.immediateRender?m.globalTime(0):-1/0,t:m}}).sort(function(m,v){return v.g-m.g||-1/0}).forEach(function(m){return m.t.revert(i)}),d=l.data.length;d--;)p=l.data[d],p instanceof Vn?p.data!=="nested"&&(p.scrollTrigger&&p.scrollTrigger.revert(),p.kill()):!(p instanceof Ft)&&p.revert&&p.revert(i);l._r.forEach(function(m){return m(i,l)}),l.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),o){for(var u=eo.length;u--;)eo[u].id===this.id&&eo.splice(u,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(Ol):c.removeEventListener("change",Ol)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),iP=(function(){function r(n){this.contexts=[],this.scope=n,at&&at.data.push(this)}var e=r.prototype;return e.add=function(i,o,l){fi(i)||(i={matches:i});var u=new X_(0,l||this.scope),c=u.conditions={},d,p,m;at&&!u.selector&&(u.selector=at.selector),this.contexts.push(u),o=u.add("onMatch",o),u.queries=i;for(p in i)p==="all"?m=1:(d=ii.matchMedia(i[p]),d&&(eo.indexOf(u)<0&&eo.push(u),(c[p]=d.matches)&&(m=1),d.addListener?d.addListener(Ol):d.addEventListener("change",Ol),(u._mqs||(u._mqs=[])).push(d)));return m&&o(u,function(v){return u.add(null,v)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(o){return o.kill(i,!0)})},r})(),of={registerPlugin:function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];n.forEach(function(o){return A_(o)})},timeline:function(e){return new Vn(e)},getTweensOf:function(e,n){return dt.getTweensOf(e,n)},getProperty:function(e,n,i,o){Gt(e)&&(e=Tr(e)[0]);var l=Qs(e||{}).get,u=i?S_:__;return i==="native"&&(i=""),e&&(n?u((rr[n]&&rr[n].get||l)(e,n,i,o)):function(c,d,p){return u((rr[c]&&rr[c].get||l)(e,c,d,p))})},quickSetter:function(e,n,i){if(e=Tr(e),e.length>1){var o=e.map(function(m){return Yn.quickSetter(m,n,i)}),l=o.length;return function(m){for(var v=l;v--;)o[v](m)}}e=e[0]||{};var u=rr[n],c=Qs(e),d=c.harness&&(c.harness.aliases||{})[n]||n,p=u?function(m){var v=new u;Uo._pt=0,v.init(e,i?m+i:m,Uo,0,[e]),v.render(1,v),Uo._pt&&zm(1,Uo)}:c.set(e,d);return u?p:function(m){return p(e,d,i?m+i:m,c,1)}},quickTo:function(e,n,i){var o,l=Yn.to(e,fr((o={},o[n]="+=0.1",o.paused=!0,o.stagger=0,o),i||{})),u=function(d,p,m){return l.resetTo(n,d,p,m)};return u.tween=l,u},isTweening:function(e){return dt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Zs(e.ease,Fl.ease)),Ex(Fl,e||{})},config:function(e){return Ex(ur,e||{})},registerEffect:function(e){var n=e.name,i=e.effect,o=e.plugins,l=e.defaults,u=e.extendTimeline;(o||"").split(",").forEach(function(c){return c&&!rr[c]&&!cr[c]&&Ll(n+" effect requires "+c+" plugin.")}),Fh[n]=function(c,d,p){return i(Tr(c),fr(d||{},l),p)},u&&(Vn.prototype[n]=function(c,d,p){return this.add(Fh[n](c,fi(d)?d:(p=d)&&{},this),p)})},registerEase:function(e,n){Ve[e]=Zs(n)},parseEase:function(e,n){return arguments.length?Zs(e,n):Ve},getById:function(e){return dt.getById(e)},exportRoot:function(e,n){e===void 0&&(e={});var i=new Vn(e),o,l;for(i.smoothChildTiming=Wn(e.smoothChildTiming),dt.remove(i),i._dp=0,i._time=i._tTime=dt._time,o=dt._first;o;)l=o._next,(n||!(!o._dur&&o instanceof Ft&&o.vars.onComplete===o._targets[0]))&&oi(i,o,o._start-o._delay),o=l;return oi(dt,i,0),i},context:function(e,n){return e?new X_(e,n):at},matchMedia:function(e){return new iP(e)},matchMediaRefresh:function(){return eo.forEach(function(e){var n=e.conditions,i,o;for(o in n)n[o]&&(n[o]=!1,i=1);i&&e.revert()})||Ol()},addEventListener:function(e,n){var i=Dc[e]||(Dc[e]=[]);~i.indexOf(n)||i.push(n)},removeEventListener:function(e,n){var i=Dc[e],o=i&&i.indexOf(n);o>=0&&i.splice(o,1)},utils:{wrap:A4,wrapYoyo:D4,distribute:j_,random:F_,snap:N_,normalize:R4,getUnit:dn,clamp:N4,splitColor:D_,toArray:Tr,selector:Tp,mapRange:M_,pipe:L4,unitize:M4,interpolate:O4,shuffle:P_},install:g_,effects:Fh,ticker:sr,updateRoot:Vn.updateRoot,plugins:rr,globalTimeline:dt,core:{PropTween:Un,globals:y_,Tween:Ft,Timeline:Vn,Animation:Dl,getCache:Qs,_removeLinkedListItem:gf,reverting:function(){return en},context:function(e){return e&&at&&(at.data.push(e),e._ctx=at),at},suppressOverwrites:function(e){return Em=e}}};Hn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return of[r]=Ft[r]});sr.add(Vn.updateRoot);Uo=of.to({},{duration:0});var sP=function(e,n){for(var i=e._pt;i&&i.p!==n&&i.op!==n&&i.fp!==n;)i=i._next;return i},oP=function(e,n){var i=e._targets,o,l,u;for(o in n)for(l=i.length;l--;)u=e._ptLookup[l][o],u&&(u=u.d)&&(u._pt&&(u=sP(u,o)),u&&u.modifier&&u.modifier(n[o],e,i[l],o))},Dh=function(e,n){return{name:e,headless:1,rawVars:1,init:function(o,l,u){u._onInit=function(c){var d,p;if(Gt(l)&&(d={},Hn(l,function(m){return d[m]=1}),l=d),n){d={};for(p in l)d[p]=n(l[p]);l=d}oP(c,l)}}}},Yn=of.registerPlugin({name:"attr",init:function(e,n,i,o,l){var u,c,d;this.tween=i;for(u in n)d=e.getAttribute(u)||"",c=this.add(e,"setAttribute",(d||0)+"",n[u],o,l,0,0,u),c.op=u,c.b=d,this._props.push(u)},render:function(e,n){for(var i=n._pt;i;)en?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,n){for(var i=n.length;i--;)this.add(e,i,e[i]||0,n[i],0,0,0,0,0,1)}},Dh("roundProps",Cp),Dh("modifiers"),Dh("snap",N_))||of;Ft.version=Vn.version=Yn.version="3.15.1";m_=1;Cm()&&oa();Ve.Power0;Ve.Power1;Ve.Power2;Ve.Power3;Ve.Power4;Ve.Linear;Ve.Quad;Ve.Cubic;Ve.Quart;Ve.Quint;Ve.Strong;Ve.Elastic;Ve.Back;Ve.SteppedEase;Ve.Bounce;Ve.Sine;Ve.Expo;Ve.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fx,os,qo,Im,$s,Lx,Vm,aP=function(){return typeof window<"u"},Fi={},Vs=180/Math.PI,Qo=Math.PI/180,Ro=Math.atan2,Mx=1e8,Bm=/([A-Z])/g,lP=/(left|right|width|margin|padding|x)/i,uP=/[\s,\(]\S/,li={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},jp=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},cP=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},fP=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},dP=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},hP=function(e,n){var i=n.s+n.c*e;n.set(n.t,n.p,~~(i+(i<0?-.5:.5))+n.u,n)},G_=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},K_=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},pP=function(e,n,i){return e.style[n]=i},mP=function(e,n,i){return e.style.setProperty(n,i)},gP=function(e,n,i){return e._gsap[n]=i},yP=function(e,n,i){return e._gsap.scaleX=e._gsap.scaleY=i},vP=function(e,n,i,o,l){var u=e._gsap;u.scaleX=u.scaleY=i,u.renderTransform(l,u)},xP=function(e,n,i,o,l){var u=e._gsap;u[n]=i,u.renderTransform(l,u)},ht="transform",$n=ht+"Origin",wP=function r(e,n){var i=this,o=this.target,l=o.style,u=o._gsap;if(e in Fi&&l){if(this.tfm=this.tfm||{},e!=="transform")e=li[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return i.tfm[c]=Ei(o,c)}):this.tfm[e]=u.x?u[e]:Ei(o,e),e===$n&&(this.tfm.zOrigin=u.zOrigin);else return li.transform.split(",").forEach(function(c){return r.call(i,c,n)});if(this.props.indexOf(ht)>=0)return;u.svg&&(this.svgo=o.getAttribute("data-svg-origin"),this.props.push($n,n,"")),e=ht}(l||n)&&this.props.push(e,n,l[e])},q_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},_P=function(){var e=this.props,n=this.target,i=n.style,o=n._gsap,l,u;for(l=0;l<e.length;l+=3)e[l+1]?e[l+1]===2?n[e[l]](e[l+2]):n[e[l]]=e[l+2]:e[l+2]?i[e[l]]=e[l+2]:i.removeProperty(e[l].substr(0,2)==="--"?e[l]:e[l].replace(Bm,"-$1").toLowerCase());if(this.tfm){for(u in this.tfm)o[u]=this.tfm[u];o.svg&&(o.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),l=Vm(),(!l||!l.isStart)&&!i[ht]&&(q_(i),o.zOrigin&&i[$n]&&(i[$n]+=" "+o.zOrigin+"px",o.zOrigin=0,o.renderTransform()),o.uncache=1)}},Q_=function(e,n){var i={target:e,props:[],revert:_P,save:wP};return e._gsap||Yn.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(o){return i.save(o)}),i},J_,Np=function(e,n){var i=os.createElementNS?os.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):os.createElement(e);return i&&i.style?i:os.createElement(e)},ar=function r(e,n,i){var o=getComputedStyle(e);return o[n]||o.getPropertyValue(n.replace(Bm,"-$1").toLowerCase())||o.getPropertyValue(n)||!i&&r(e,aa(n)||n,1)||""},Rx="O,Moz,ms,Ms,Webkit".split(","),aa=function(e,n,i){var o=n||$s,l=o.style,u=5;if(e in l&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);u--&&!(Rx[u]+e in l););return u<0?null:(u===3?"ms":u>=0?Rx[u]:"")+e},Fp=function(){aP()&&window.document&&(Fx=window,os=Fx.document,qo=os.documentElement,$s=Np("div")||{style:{}},Np("div"),ht=aa(ht),$n=ht+"Origin",$s.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",J_=!!aa("perspective"),Vm=Yn.core.reverting,Im=1)},Ax=function(e){var n=e.ownerSVGElement,i=Np("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),o=e.cloneNode(!0),l;o.style.display="block",i.appendChild(o),qo.appendChild(i);try{l=o.getBBox()}catch{}return i.removeChild(o),qo.removeChild(i),l},Dx=function(e,n){for(var i=n.length;i--;)if(e.hasAttribute(n[i]))return e.getAttribute(n[i])},Z_=function(e){var n,i;try{n=e.getBBox()}catch{n=Ax(e),i=1}return n&&(n.width||n.height)||i||(n=Ax(e)),n&&!n.width&&!n.x&&!n.y?{x:+Dx(e,["x","cx","x1"])||0,y:+Dx(e,["y","cy","y1"])||0,width:0,height:0}:n},e2=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Z_(e))},ms=function(e,n){if(n){var i=e.style,o;n in Fi&&n!==$n&&(n=ht),i.removeProperty?(o=n.substr(0,2),(o==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),i.removeProperty(o==="--"?n:n.replace(Bm,"-$1").toLowerCase())):i.removeAttribute(n)}},as=function(e,n,i,o,l,u){var c=new Un(e._pt,n,i,0,1,u?K_:G_);return e._pt=c,c.b=o,c.e=l,e._props.push(i),c},Ox={deg:1,rad:1,turn:1},SP={grid:1,flex:1},gs=function r(e,n,i,o){var l=parseFloat(i)||0,u=(i+"").trim().substr((l+"").length)||"px",c=$s.style,d=lP.test(n),p=e.tagName.toLowerCase()==="svg",m=(p?"client":"offset")+(d?"Width":"Height"),v=100,x=o==="px",w=o==="%",b,S,k,C;if(o===u||!l||Ox[o]||Ox[u])return l;if(u!=="px"&&!x&&(l=r(e,n,i,"px")),C=e.getCTM&&e2(e),(w||u==="%")&&(Fi[n]||~n.indexOf("adius")))return b=C?e.getBBox()[d?"width":"height"]:e[m],bt(w?l/b*v:l/100*b);if(c[d?"width":"height"]=v+(x?u:o),S=o!=="rem"&&~n.indexOf("adius")||o==="em"&&e.appendChild&&!p?e:e.parentNode,C&&(S=(e.ownerSVGElement||{}).parentNode),(!S||S===os||!S.appendChild)&&(S=os.body),k=S._gsap,k&&w&&k.width&&d&&k.time===sr.time&&!k.uncache)return bt(l/k.width*v);if(w&&(n==="height"||n==="width")){var j=e.style[n];e.style[n]=v+o,b=e[m],j?e.style[n]=j:ms(e,n)}else(w||u==="%")&&!SP[ar(S,"display")]&&(c.position=ar(e,"position")),S===e&&(c.position="static"),S.appendChild($s),b=$s[m],S.removeChild($s),c.position="absolute";return d&&w&&(k=Qs(S),k.time=sr.time,k.width=S[m]),bt(x?b*l/v:b&&l?v/b*l:0)},Ei=function(e,n,i,o){var l;return Im||Fp(),n in li&&n!=="transform"&&(n=li[n],~n.indexOf(",")&&(n=n.split(",")[0])),Fi[n]&&n!=="transform"?(l=Il(e,o),l=n!=="transformOrigin"?l[n]:l.svg?l.origin:lf(ar(e,$n))+" "+l.zOrigin+"px"):(l=e.style[n],(!l||l==="auto"||o||~(l+"").indexOf("calc("))&&(l=af[n]&&af[n](e,n,i)||ar(e,n)||x_(e,n)||(n==="opacity"?1:0))),i&&!~(l+"").trim().indexOf(" ")?gs(e,n,l,i)+i:l},bP=function(e,n,i,o){if(!i||i==="none"){var l=aa(n,e,1),u=l&&ar(e,l,1);u&&u!==i?(n=l,i=u):n==="borderColor"&&(i=ar(e,"borderTopColor"))}var c=new Un(this._pt,e.style,n,0,1,$_),d=0,p=0,m,v,x,w,b,S,k,C,j,N,P,A;if(c.b=i,c.e=o,i+="",o+="",o.substring(0,6)==="var(--"&&(o=ar(e,o.substring(4,o.indexOf(")")))),o==="auto"&&(S=e.style[n],e.style[n]=o,o=ar(e,n)||o,S?e.style[n]=S:ms(e,n)),m=[i,o],z_(m),i=m[0],o=m[1],x=i.match(Ho)||[],A=o.match(Ho)||[],A.length){for(;v=Ho.exec(o);)k=v[0],j=o.substring(d,v.index),b?b=(b+1)%5:(j.substr(-5)==="rgba("||j.substr(-5)==="hsla(")&&(b=1),k!==(S=x[p++]||"")&&(w=parseFloat(S)||0,P=S.substr((w+"").length),k.charAt(1)==="="&&(k=Ko(w,k)+P),C=parseFloat(k),N=k.substr((C+"").length),d=Ho.lastIndex-N.length,N||(N=N||ur.units[n]||P,d===o.length&&(o+=N,c.e+=N)),P!==N&&(w=gs(e,n,S,N)||0),c._pt={_next:c._pt,p:j||p===1?j:",",s:w,c:C-w,m:b&&b<4||n==="zIndex"?Math.round:0});c.c=d<o.length?o.substring(d,o.length):""}else c.r=n==="display"&&o==="none"?K_:G_;return p_.test(o)&&(c.e=0),this._pt=c,c},zx={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},kP=function(e){var n=e.split(" "),i=n[0],o=n[1]||"50%";return(i==="top"||i==="bottom"||o==="left"||o==="right")&&(e=i,i=o,o=e),n[0]=zx[i]||i,n[1]=zx[o]||o,n.join(" ")},EP=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var i=n.t,o=i.style,l=n.u,u=i._gsap,c,d,p;if(l==="all"||l===!0)o.cssText="",d=1;else for(l=l.split(","),p=l.length;--p>-1;)c=l[p],Fi[c]&&(d=1,c=c==="transformOrigin"?$n:ht),ms(i,c);d&&(ms(i,ht),u&&(u.svg&&i.removeAttribute("transform"),o.scale=o.rotate=o.translate="none",Il(i,1),u.uncache=1,q_(o)))}},af={clearProps:function(e,n,i,o,l){if(l.data!=="isFromStart"){var u=e._pt=new Un(e._pt,n,i,0,0,EP);return u.u=o,u.pr=-10,u.tween=l,e._props.push(i),1}}},zl=[1,0,0,1,0,0],t2={},n2=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ix=function(e){var n=ar(e,ht);return n2(n)?zl:n.substr(7).match(h_).map(bt)},Wm=function(e,n){var i=e._gsap||Qs(e),o=e.style,l=Ix(e),u,c,d,p;return i.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,l=[d.a,d.b,d.c,d.d,d.e,d.f],l.join(",")==="1,0,0,1,0,0"?zl:l):(l===zl&&!e.offsetParent&&e!==qo&&!i.svg&&(d=o.display,o.display="block",u=e.parentNode,(!u||!e.offsetParent&&!e.getBoundingClientRect().width)&&(p=1,c=e.nextElementSibling,qo.appendChild(e)),l=Ix(e),d?o.display=d:ms(e,"display"),p&&(c?u.insertBefore(e,c):u?u.appendChild(e):qo.removeChild(e))),n&&l.length>6?[l[0],l[1],l[4],l[5],l[12],l[13]]:l)},Lp=function(e,n,i,o,l,u){var c=e._gsap,d=l||Wm(e,!0),p=c.xOrigin||0,m=c.yOrigin||0,v=c.xOffset||0,x=c.yOffset||0,w=d[0],b=d[1],S=d[2],k=d[3],C=d[4],j=d[5],N=n.split(" "),P=parseFloat(N[0])||0,A=parseFloat(N[1])||0,z,R,I,W;i?d!==zl&&(R=w*k-b*S)&&(I=P*(k/R)+A*(-S/R)+(S*j-k*C)/R,W=P*(-b/R)+A*(w/R)-(w*j-b*C)/R,P=I,A=W):(z=Z_(e),P=z.x+(~N[0].indexOf("%")?P/100*z.width:P),A=z.y+(~(N[1]||N[0]).indexOf("%")?A/100*z.height:A)),o||o!==!1&&c.smooth?(C=P-p,j=A-m,c.xOffset=v+(C*w+j*S)-C,c.yOffset=x+(C*b+j*k)-j):c.xOffset=c.yOffset=0,c.xOrigin=P,c.yOrigin=A,c.smooth=!!o,c.origin=n,c.originIsAbsolute=!!i,e.style[$n]="0px 0px",u&&(as(u,c,"xOrigin",p,P),as(u,c,"yOrigin",m,A),as(u,c,"xOffset",v,c.xOffset),as(u,c,"yOffset",x,c.yOffset)),e.setAttribute("data-svg-origin",P+" "+A)},Il=function(e,n){var i=e._gsap||new V_(e);if("x"in i&&!n&&!i.uncache)return i;var o=e.style,l=i.scaleX<0,u="px",c="deg",d=getComputedStyle(e),p=ar(e,$n)||"0",m,v,x,w,b,S,k,C,j,N,P,A,z,R,I,W,O,Z,Y,he,se,pe,ce,te,U,Q,T,L,$,xe,fe,we;return m=v=x=S=k=C=j=N=P=0,w=b=1,i.svg=!!(e.getCTM&&e2(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(o[ht]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[ht]!=="none"?d[ht]:"")),o.scale=o.rotate=o.translate="none"),R=Wm(e,i.svg),i.svg&&(i.uncache?(U=e.getBBox(),p=i.xOrigin-U.x+"px "+(i.yOrigin-U.y)+"px",te=""):te=!n&&e.getAttribute("data-svg-origin"),Lp(e,te||p,!!te||i.originIsAbsolute,i.smooth!==!1,R)),A=i.xOrigin||0,z=i.yOrigin||0,R!==zl&&(Z=R[0],Y=R[1],he=R[2],se=R[3],m=pe=R[4],v=ce=R[5],R.length===6?(w=Math.sqrt(Z*Z+Y*Y),b=Math.sqrt(se*se+he*he),S=Z||Y?Ro(Y,Z)*Vs:0,j=he||se?Ro(he,se)*Vs+S:0,j&&(b*=Math.abs(Math.cos(j*Qo))),i.svg&&(m-=A-(A*Z+z*he),v-=z-(A*Y+z*se))):(we=R[6],xe=R[7],T=R[8],L=R[9],$=R[10],fe=R[11],m=R[12],v=R[13],x=R[14],I=Ro(we,$),k=I*Vs,I&&(W=Math.cos(-I),O=Math.sin(-I),te=pe*W+T*O,U=ce*W+L*O,Q=we*W+$*O,T=pe*-O+T*W,L=ce*-O+L*W,$=we*-O+$*W,fe=xe*-O+fe*W,pe=te,ce=U,we=Q),I=Ro(-he,$),C=I*Vs,I&&(W=Math.cos(-I),O=Math.sin(-I),te=Z*W-T*O,U=Y*W-L*O,Q=he*W-$*O,fe=se*O+fe*W,Z=te,Y=U,he=Q),I=Ro(Y,Z),S=I*Vs,I&&(W=Math.cos(I),O=Math.sin(I),te=Z*W+Y*O,U=pe*W+ce*O,Y=Y*W-Z*O,ce=ce*W-pe*O,Z=te,pe=U),k&&Math.abs(k)+Math.abs(S)>359.9&&(k=S=0,C=180-C),w=bt(Math.sqrt(Z*Z+Y*Y+he*he)),b=bt(Math.sqrt(ce*ce+we*we)),I=Ro(pe,ce),j=Math.abs(I)>2e-4?I*Vs:0,P=fe?1/(fe<0?-fe:fe):0),i.svg&&(te=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!n2(ar(e,ht)),te&&e.setAttribute("transform",te))),Math.abs(j)>90&&Math.abs(j)<270&&(l?(w*=-1,j+=S<=0?180:-180,S+=S<=0?180:-180):(b*=-1,j+=j<=0?180:-180)),n=n||i.uncache,i.x=m-((i.xPercent=m&&(!n&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-m)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+u,i.y=v-((i.yPercent=v&&(!n&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-v)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+u,i.z=x+u,i.scaleX=bt(w),i.scaleY=bt(b),i.rotation=bt(S)+c,i.rotationX=bt(k)+c,i.rotationY=bt(C)+c,i.skewX=j+c,i.skewY=N+c,i.transformPerspective=P+u,(i.zOrigin=parseFloat(p.split(" ")[2])||!n&&i.zOrigin||0)&&(o[$n]=lf(p)),i.xOffset=i.yOffset=0,i.force3D=ur.force3D,i.renderTransform=i.svg?CP:J_?r2:TP,i.uncache=0,i},lf=function(e){return(e=e.split(" "))[0]+" "+e[1]},Oh=function(e,n,i){var o=dn(n);return bt(parseFloat(n)+parseFloat(gs(e,"x",i+"px",o)))+o},TP=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,r2(e,n)},As="0deg",Qa="0px",Ds=") ",r2=function(e,n){var i=n||this,o=i.xPercent,l=i.yPercent,u=i.x,c=i.y,d=i.z,p=i.rotation,m=i.rotationY,v=i.rotationX,x=i.skewX,w=i.skewY,b=i.scaleX,S=i.scaleY,k=i.transformPerspective,C=i.force3D,j=i.target,N=i.zOrigin,P="",A=C==="auto"&&e&&e!==1||C===!0;if(N&&(v!==As||m!==As)){var z=parseFloat(m)*Qo,R=Math.sin(z),I=Math.cos(z),W;z=parseFloat(v)*Qo,W=Math.cos(z),u=Oh(j,u,R*W*-N),c=Oh(j,c,-Math.sin(z)*-N),d=Oh(j,d,I*W*-N+N)}k!==Qa&&(P+="perspective("+k+Ds),(o||l)&&(P+="translate("+o+"%, "+l+"%) "),(A||u!==Qa||c!==Qa||d!==Qa)&&(P+=d!==Qa||A?"translate3d("+u+", "+c+", "+d+") ":"translate("+u+", "+c+Ds),p!==As&&(P+="rotate("+p+Ds),m!==As&&(P+="rotateY("+m+Ds),v!==As&&(P+="rotateX("+v+Ds),(x!==As||w!==As)&&(P+="skew("+x+", "+w+Ds),(b!==1||S!==1)&&(P+="scale("+b+", "+S+Ds),j.style[ht]=P||"translate(0, 0)"},CP=function(e,n){var i=n||this,o=i.xPercent,l=i.yPercent,u=i.x,c=i.y,d=i.rotation,p=i.skewX,m=i.skewY,v=i.scaleX,x=i.scaleY,w=i.target,b=i.xOrigin,S=i.yOrigin,k=i.xOffset,C=i.yOffset,j=i.forceCSS,N=parseFloat(u),P=parseFloat(c),A,z,R,I,W;d=parseFloat(d),p=parseFloat(p),m=parseFloat(m),m&&(m=parseFloat(m),p+=m,d+=m),d||p?(d*=Qo,p*=Qo,A=Math.cos(d)*v,z=Math.sin(d)*v,R=Math.sin(d-p)*-x,I=Math.cos(d-p)*x,p&&(m*=Qo,W=Math.tan(p-m),W=Math.sqrt(1+W*W),R*=W,I*=W,m&&(W=Math.tan(m),W=Math.sqrt(1+W*W),A*=W,z*=W)),A=bt(A),z=bt(z),R=bt(R),I=bt(I)):(A=v,I=x,z=R=0),(N&&!~(u+"").indexOf("px")||P&&!~(c+"").indexOf("px"))&&(N=gs(w,"x",u,"px"),P=gs(w,"y",c,"px")),(b||S||k||C)&&(N=bt(N+b-(b*A+S*R)+k),P=bt(P+S-(b*z+S*I)+C)),(o||l)&&(W=w.getBBox(),N=bt(N+o/100*W.width),P=bt(P+l/100*W.height)),W="matrix("+A+","+z+","+R+","+I+","+N+","+P+")",w.setAttribute("transform",W),j&&(w.style[ht]=W)},PP=function(e,n,i,o,l){var u=360,c=Gt(l),d=parseFloat(l)*(c&&~l.indexOf("rad")?Vs:1),p=d-o,m=o+p+"deg",v,x;return c&&(v=l.split("_")[1],v==="short"&&(p%=u,p!==p%(u/2)&&(p+=p<0?u:-u)),v==="cw"&&p<0?p=(p+u*Mx)%u-~~(p/u)*u:v==="ccw"&&p>0&&(p=(p-u*Mx)%u-~~(p/u)*u)),e._pt=x=new Un(e._pt,n,i,o,p,cP),x.e=m,x.u="deg",e._props.push(i),x},Vx=function(e,n){for(var i in n)e[i]=n[i];return e},jP=function(e,n,i){var o=Vx({},i._gsap),l="perspective,force3D,transformOrigin,svgOrigin",u=i.style,c,d,p,m,v,x,w,b;o.svg?(p=i.getAttribute("transform"),i.setAttribute("transform",""),u[ht]=n,c=Il(i,1),ms(i,ht),i.setAttribute("transform",p)):(p=getComputedStyle(i)[ht],u[ht]=n,c=Il(i,1),u[ht]=p);for(d in Fi)p=o[d],m=c[d],p!==m&&l.indexOf(d)<0&&(w=dn(p),b=dn(m),v=w!==b?gs(i,d,p,b):parseFloat(p),x=parseFloat(m),e._pt=new Un(e._pt,c,d,v,x-v,jp),e._pt.u=b||0,e._props.push(d));Vx(c,o)};Hn("padding,margin,Width,Radius",function(r,e){var n="Top",i="Right",o="Bottom",l="Left",u=(e<3?[n,i,o,l]:[n+l,n+i,o+i,o+l]).map(function(c){return e<2?r+c:"border"+c+r});af[e>1?"border"+r:r]=function(c,d,p,m,v){var x,w;if(arguments.length<4)return x=u.map(function(b){return Ei(c,b,p)}),w=x.join(" "),w.split(x[0]).length===5?x[0]:w;x=(m+"").split(" "),w={},u.forEach(function(b,S){return w[b]=x[S]=x[S]||x[(S-1)/2|0]}),c.init(d,w,v)}});var i2={name:"css",register:Fp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,i,o,l){var u=this._props,c=e.style,d=i.vars.startAt,p,m,v,x,w,b,S,k,C,j,N,P,A,z,R,I,W;Im||Fp(),this.styles=this.styles||Q_(e),I=this.styles.props,this.tween=i;for(S in n)if(S!=="autoRound"&&(m=n[S],!(rr[S]&&B_(S,n,i,o,e,l)))){if(w=typeof m,b=af[S],w==="function"&&(m=m.call(i,o,e,l),w=typeof m),w==="string"&&~m.indexOf("random(")&&(m=Rl(m)),b)b(this,e,S,m,i)&&(R=1);else if(S.substr(0,2)==="--")p=(getComputedStyle(e).getPropertyValue(S)+"").trim(),m+="",fs.lastIndex=0,fs.test(p)||(k=dn(p),C=dn(m),C?k!==C&&(p=gs(e,S,p,C)+C):k&&(m+=k)),this.add(c,"setProperty",p,m,o,l,0,0,S),u.push(S),I.push(S,0,c[S]);else if(w!=="undefined"){if(d&&S in d?(p=typeof d[S]=="function"?d[S].call(i,o,e,l):d[S],Gt(p)&&~p.indexOf("random(")&&(p=Rl(p)),dn(p+"")||p==="auto"||(p+=ur.units[S]||dn(Ei(e,S))||""),(p+"").charAt(1)==="="&&(p=Ei(e,S))):p=Ei(e,S),x=parseFloat(p),j=w==="string"&&m.charAt(1)==="="&&m.substr(0,2),j&&(m=m.substr(2)),v=parseFloat(m),S in li&&(S==="autoAlpha"&&(x===1&&Ei(e,"visibility")==="hidden"&&v&&(x=0),I.push("visibility",0,c.visibility),as(this,c,"visibility",x?"inherit":"hidden",v?"inherit":"hidden",!v)),S!=="scale"&&S!=="transform"&&(S=li[S],~S.indexOf(",")&&(S=S.split(",")[0]))),N=S in Fi,N){if(this.styles.save(S),W=m,w==="string"&&m.substring(0,6)==="var(--"){if(m=ar(e,m.substring(4,m.indexOf(")"))),m.substring(0,5)==="calc("){var O=e.style.perspective;e.style.perspective=m,m=ar(e,"perspective"),O?e.style.perspective=O:ms(e,"perspective")}v=parseFloat(m)}if(P||(A=e._gsap,A.renderTransform&&!n.parseTransform||Il(e,n.parseTransform),z=n.smoothOrigin!==!1&&A.smooth,P=this._pt=new Un(this._pt,c,ht,0,1,A.renderTransform,A,0,-1),P.dep=1),S==="scale")this._pt=new Un(this._pt,A,"scaleY",A.scaleY,(j?Ko(A.scaleY,j+v):v)-A.scaleY||0,jp),this._pt.u=0,u.push("scaleY",S),S+="X";else if(S==="transformOrigin"){I.push($n,0,c[$n]),m=kP(m),A.svg?Lp(e,m,0,z,0,this):(C=parseFloat(m.split(" ")[2])||0,C!==A.zOrigin&&as(this,A,"zOrigin",A.zOrigin,C),as(this,c,S,lf(p),lf(m)));continue}else if(S==="svgOrigin"){Lp(e,m,1,z,0,this);continue}else if(S in t2){PP(this,A,S,x,j?Ko(x,j+m):m);continue}else if(S==="smoothOrigin"){as(this,A,"smooth",A.smooth,m);continue}else if(S==="force3D"){A[S]=m;continue}else if(S==="transform"){jP(this,m,e);continue}}else S in c||(S=aa(S)||S);if(N||(v||v===0)&&(x||x===0)&&!uP.test(m)&&S in c)k=(p+"").substr((x+"").length),v||(v=0),C=dn(m)||(S in ur.units?ur.units[S]:k),k!==C&&(x=gs(e,S,p,C)),this._pt=new Un(this._pt,N?A:c,S,x,(j?Ko(x,j+v):v)-x,!N&&(C==="px"||S==="zIndex")&&n.autoRound!==!1?hP:jp),this._pt.u=C||0,N&&W!==m?(this._pt.b=p,this._pt.e=W,this._pt.r=dP):k!==C&&C!=="%"&&(this._pt.b=p,this._pt.r=fP);else if(S in c)bP.call(this,e,S,p,j?j+m:m);else if(S in e)this.add(e,S,p||e[S],j?j+m:m,o,l);else if(S!=="parseTransform"){jm(S,m);continue}N||(S in c?I.push(S,0,c[S]):typeof e[S]=="function"?I.push(S,2,e[S]()):I.push(S,1,p||e[S])),u.push(S)}}R&&Y_(this)},render:function(e,n){if(n.tween._time||!Vm())for(var i=n._pt;i;)i.r(e,i.d),i=i._next;else n.styles.revert()},get:Ei,aliases:li,getSetter:function(e,n,i){var o=li[n];return o&&o.indexOf(",")<0&&(n=o),n in Fi&&n!==$n&&(e._gsap.x||Ei(e,"x"))?i&&Lx===i?n==="scale"?yP:gP:(Lx=i||{})&&(n==="scale"?vP:xP):e.style&&!Tm(e.style[n])?pP:~n.indexOf("-")?mP:Om(e,n)},core:{_removeProperty:ms,_getMatrix:Wm}};Yn.utils.checkPrefix=aa;Yn.core.getStyleSaver=Q_;(function(r,e,n,i){var o=Hn(r+","+e+","+n,function(l){Fi[l]=1});Hn(e,function(l){ur.units[l]="deg",t2[l]=1}),li[o[13]]=r+","+e,Hn(i,function(l){var u=l.split(":");li[u[1]]=o[u[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Hn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ur.units[r]="px"});Yn.registerPlugin(i2);var ll=Yn.registerPlugin(i2)||Yn;ll.core.Tween;function NP(){return typeof window>"u"?void 0:window.__lenis}function FP(r=!0){const e=NP();e?e.scrollTo(0,{immediate:r,force:!0}):window.scrollTo({top:0,behavior:"auto"})}function LP(){G.useEffect(()=>{ll.registerPlugin(Ne);const r=window.matchMedia("(prefers-reduced-motion: reduce)");let e=null,n=null;const i=()=>{if(e||r.matches)return;e=new c4({autoRaf:!1,smoothWheel:!0,lerp:.1,anchors:!1});const u=e;window.__lenis=u,window.__kxLenis=u,u.on("scroll",Ne.update),n=c=>u.raf(c*1e3),ll.ticker.add(n),ll.ticker.lagSmoothing(0),Ne.refresh()},o=()=>{n&&ll.ticker.remove(n),n=null,e&&e.destroy(),e=null,delete window.__lenis,delete window.__kxLenis},l=()=>{r.matches?o():i(),Ne.refresh()};return i(),r.addEventListener("change",l),()=>{r.removeEventListener("change",l),o()}},[])}const Mp={"#/":{view:"home",title:"J & L Plumbing Service, LLC · Fourth-Generation Plumber · Crowley, LA"},"#/services":{view:"services",title:"Services · J & L Plumbing Service · Crowley, LA"},"#/about":{view:"about",title:"About · J & L Plumbing Service · Crowley, LA"},"#/work":{view:"work",title:"Our Work · J & L Plumbing Service · Crowley, LA"},"#/contact":{view:"contact",title:"Contact · J & L Plumbing Service · Crowley, LA"}};function Bx(){const r=window.location.hash||"#/";return Mp[r]?r:"#/"}function MP(){const[r,e]=G.useState(Bx);G.useEffect(()=>{const i=()=>{e(Bx()),FP(!0)};return window.addEventListener("hashchange",i),()=>window.removeEventListener("hashchange",i)},[]),G.useEffect(()=>{document.title=Mp[r].title;const i=window.setTimeout(()=>Ne.refresh(),400);return()=>window.clearTimeout(i)},[r]);const n=Mp[r].view;return y.jsxs("div",{className:"pp-root",children:[y.jsx(U3,{view:n}),y.jsxs("main",{children:[n==="home"&&y.jsxs(y.Fragment,{children:[y.jsx(hx,{}),y.jsx(px,{}),y.jsx(Ch,{}),y.jsx(Ph,{}),y.jsx(mx,{}),y.jsx(yx,{}),y.jsx(jh,{}),y.jsx(Ka,{})]}),n==="services"&&y.jsxs(y.Fragment,{children:[y.jsx(Ch,{}),y.jsx(yx,{}),y.jsx(px,{}),y.jsx(jh,{}),y.jsx(Ka,{})]}),n==="about"&&y.jsxs(y.Fragment,{children:[y.jsx(hx,{}),y.jsx(Ph,{}),y.jsx(Ka,{})]}),n==="work"&&y.jsxs(y.Fragment,{children:[y.jsx(mx,{}),y.jsx(Ch,{}),y.jsx(Ph,{}),y.jsx(Ka,{})]}),n==="contact"&&y.jsxs(y.Fragment,{children:[y.jsx(Ka,{}),y.jsx(jh,{})]})]},r),y.jsx(Q3,{})]})}function RP(){return LP(),y.jsx(YT,{reducedMotion:"user",children:y.jsx(MP,{})})}eb.createRoot(document.getElementById("root")).render(y.jsx(G.StrictMode,{children:y.jsx(RP,{})}));
