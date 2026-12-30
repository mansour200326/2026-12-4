var LS=Object.defineProperty;var DS=(r,e,n)=>e in r?LS(r,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):r[e]=n;var ne=(r,e,n)=>DS(r,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function RS(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Zd={exports:{}},Ua={},Jd={exports:{}},Oe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ay;function AS(){if(ay)return Oe;ay=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function x(M){return M===null||typeof M!="object"?null:(M=v&&M[v]||M["@@iterator"],typeof M=="function"?M:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,S={};function k(M,$,xe){this.props=M,this.context=$,this.refs=S,this.updater=xe||w}k.prototype.isReactComponent={},k.prototype.setState=function(M,$){if(typeof M!="object"&&typeof M!="function"&&M!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,M,$,"setState")},k.prototype.forceUpdate=function(M){this.updater.enqueueForceUpdate(this,M,"forceUpdate")};function C(){}C.prototype=k.prototype;function j(M,$,xe){this.props=M,this.context=$,this.refs=S,this.updater=xe||w}var F=j.prototype=new C;F.constructor=j,b(F,k.prototype),F.isPureReactComponent=!0;var P=Array.isArray,R=Object.prototype.hasOwnProperty,z={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function I(M,$,xe){var fe,we={},_e=null,Se=null;if($!=null)for(fe in $.ref!==void 0&&(Se=$.ref),$.key!==void 0&&(_e=""+$.key),$)R.call($,fe)&&!D.hasOwnProperty(fe)&&(we[fe]=$[fe]);var Ce=arguments.length-2;if(Ce===1)we.children=xe;else if(1<Ce){for(var Pe=Array(Ce),pt=0;pt<Ce;pt++)Pe[pt]=arguments[pt+2];we.children=Pe}if(M&&M.defaultProps)for(fe in Ce=M.defaultProps,Ce)we[fe]===void 0&&(we[fe]=Ce[fe]);return{$$typeof:r,type:M,key:_e,ref:Se,props:we,_owner:z.current}}function H(M,$){return{$$typeof:r,type:M.type,key:$,ref:M.ref,props:M.props,_owner:M._owner}}function O(M){return typeof M=="object"&&M!==null&&M.$$typeof===r}function J(M){var $={"=":"=0",":":"=2"};return"$"+M.replace(/[=:]/g,function(xe){return $[xe]})}var Y=/\/+/g;function he(M,$){return typeof M=="object"&&M!==null&&M.key!=null?J(""+M.key):$.toString(36)}function se(M,$,xe,fe,we){var _e=typeof M;(_e==="undefined"||_e==="boolean")&&(M=null);var Se=!1;if(M===null)Se=!0;else switch(_e){case"string":case"number":Se=!0;break;case"object":switch(M.$$typeof){case r:case e:Se=!0}}if(Se)return Se=M,we=we(Se),M=fe===""?"."+he(Se,0):fe,P(we)?(xe="",M!=null&&(xe=M.replace(Y,"$&/")+"/"),se(we,$,xe,"",function(pt){return pt})):we!=null&&(O(we)&&(we=H(we,xe+(!we.key||Se&&Se.key===we.key?"":(""+we.key).replace(Y,"$&/")+"/")+M)),$.push(we)),1;if(Se=0,fe=fe===""?".":fe+":",P(M))for(var Ce=0;Ce<M.length;Ce++){_e=M[Ce];var Pe=fe+he(_e,Ce);Se+=se(_e,$,xe,Pe,we)}else if(Pe=x(M),typeof Pe=="function")for(M=Pe.call(M),Ce=0;!(_e=M.next()).done;)_e=_e.value,Pe=fe+he(_e,Ce++),Se+=se(_e,$,xe,Pe,we);else if(_e==="object")throw $=String(M),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(M).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return Se}function pe(M,$,xe){if(M==null)return M;var fe=[],we=0;return se(M,fe,"","",function(_e){return $.call(xe,_e,we++)}),fe}function ce(M){if(M._status===-1){var $=M._result;$=$(),$.then(function(xe){(M._status===0||M._status===-1)&&(M._status=1,M._result=xe)},function(xe){(M._status===0||M._status===-1)&&(M._status=2,M._result=xe)}),M._status===-1&&(M._status=0,M._result=$)}if(M._status===1)return M._result.default;throw M._result}var te={current:null},U={transition:null},Q={ReactCurrentDispatcher:te,ReactCurrentBatchConfig:U,ReactCurrentOwner:z};function E(){throw Error("act(...) is not supported in production builds of React.")}return Oe.Children={map:pe,forEach:function(M,$,xe){pe(M,function(){$.apply(this,arguments)},xe)},count:function(M){var $=0;return pe(M,function(){$++}),$},toArray:function(M){return pe(M,function($){return $})||[]},only:function(M){if(!O(M))throw Error("React.Children.only expected to receive a single React element child.");return M}},Oe.Component=k,Oe.Fragment=n,Oe.Profiler=o,Oe.PureComponent=j,Oe.StrictMode=i,Oe.Suspense=d,Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,Oe.act=E,Oe.cloneElement=function(M,$,xe){if(M==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+M+".");var fe=b({},M.props),we=M.key,_e=M.ref,Se=M._owner;if($!=null){if($.ref!==void 0&&(_e=$.ref,Se=z.current),$.key!==void 0&&(we=""+$.key),M.type&&M.type.defaultProps)var Ce=M.type.defaultProps;for(Pe in $)R.call($,Pe)&&!D.hasOwnProperty(Pe)&&(fe[Pe]=$[Pe]===void 0&&Ce!==void 0?Ce[Pe]:$[Pe])}var Pe=arguments.length-2;if(Pe===1)fe.children=xe;else if(1<Pe){Ce=Array(Pe);for(var pt=0;pt<Pe;pt++)Ce[pt]=arguments[pt+2];fe.children=Ce}return{$$typeof:r,type:M.type,key:we,ref:_e,props:fe,_owner:Se}},Oe.createContext=function(M){return M={$$typeof:u,_currentValue:M,_currentValue2:M,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},M.Provider={$$typeof:l,_context:M},M.Consumer=M},Oe.createElement=I,Oe.createFactory=function(M){var $=I.bind(null,M);return $.type=M,$},Oe.createRef=function(){return{current:null}},Oe.forwardRef=function(M){return{$$typeof:c,render:M}},Oe.isValidElement=O,Oe.lazy=function(M){return{$$typeof:m,_payload:{_status:-1,_result:M},_init:ce}},Oe.memo=function(M,$){return{$$typeof:p,type:M,compare:$===void 0?null:$}},Oe.startTransition=function(M){var $=U.transition;U.transition={};try{M()}finally{U.transition=$}},Oe.unstable_act=E,Oe.useCallback=function(M,$){return te.current.useCallback(M,$)},Oe.useContext=function(M){return te.current.useContext(M)},Oe.useDebugValue=function(){},Oe.useDeferredValue=function(M){return te.current.useDeferredValue(M)},Oe.useEffect=function(M,$){return te.current.useEffect(M,$)},Oe.useId=function(){return te.current.useId()},Oe.useImperativeHandle=function(M,$,xe){return te.current.useImperativeHandle(M,$,xe)},Oe.useInsertionEffect=function(M,$){return te.current.useInsertionEffect(M,$)},Oe.useLayoutEffect=function(M,$){return te.current.useLayoutEffect(M,$)},Oe.useMemo=function(M,$){return te.current.useMemo(M,$)},Oe.useReducer=function(M,$,xe){return te.current.useReducer(M,$,xe)},Oe.useRef=function(M){return te.current.useRef(M)},Oe.useState=function(M){return te.current.useState(M)},Oe.useSyncExternalStore=function(M,$,xe){return te.current.useSyncExternalStore(M,$,xe)},Oe.useTransition=function(){return te.current.useTransition()},Oe.version="18.3.1",Oe}var ly;function Lp(){return ly||(ly=1,Jd.exports=AS()),Jd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uy;function OS(){if(uy)return Ua;uy=1;var r=Lp(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,p){var m,v={},x=null,w=null;p!==void 0&&(x=""+p),d.key!==void 0&&(x=""+d.key),d.ref!==void 0&&(w=d.ref);for(m in d)i.call(d,m)&&!l.hasOwnProperty(m)&&(v[m]=d[m]);if(c&&c.defaultProps)for(m in d=c.defaultProps,d)v[m]===void 0&&(v[m]=d[m]);return{$$typeof:e,type:c,key:x,ref:w,props:v,_owner:o.current}}return Ua.Fragment=n,Ua.jsx=u,Ua.jsxs=u,Ua}var cy;function zS(){return cy||(cy=1,Zd.exports=OS()),Zd.exports}var y=zS(),G=Lp();const Bs=RS(G);var Gu={},eh={exports:{}},On={},th={exports:{}},nh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fy;function IS(){return fy||(fy=1,(function(r){function e(U,Q){var E=U.length;U.push(Q);e:for(;0<E;){var M=E-1>>>1,$=U[M];if(0<o($,Q))U[M]=Q,U[E]=$,E=M;else break e}}function n(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var Q=U[0],E=U.pop();if(E!==Q){U[0]=E;e:for(var M=0,$=U.length,xe=$>>>1;M<xe;){var fe=2*(M+1)-1,we=U[fe],_e=fe+1,Se=U[_e];if(0>o(we,E))_e<$&&0>o(Se,we)?(U[M]=Se,U[_e]=E,M=_e):(U[M]=we,U[fe]=E,M=fe);else if(_e<$&&0>o(Se,E))U[M]=Se,U[_e]=E,M=_e;else break e}}return Q}function o(U,Q){var E=U.sortIndex-Q.sortIndex;return E!==0?E:U.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();r.unstable_now=function(){return u.now()-c}}var d=[],p=[],m=1,v=null,x=3,w=!1,b=!1,S=!1,k=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,j=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function F(U){for(var Q=n(p);Q!==null;){if(Q.callback===null)i(p);else if(Q.startTime<=U)i(p),Q.sortIndex=Q.expirationTime,e(d,Q);else break;Q=n(p)}}function P(U){if(S=!1,F(U),!b)if(n(d)!==null)b=!0,ce(R);else{var Q=n(p);Q!==null&&te(P,Q.startTime-U)}}function R(U,Q){b=!1,S&&(S=!1,C(I),I=-1),w=!0;var E=x;try{for(F(Q),v=n(d);v!==null&&(!(v.expirationTime>Q)||U&&!J());){var M=v.callback;if(typeof M=="function"){v.callback=null,x=v.priorityLevel;var $=M(v.expirationTime<=Q);Q=r.unstable_now(),typeof $=="function"?v.callback=$:v===n(d)&&i(d),F(Q)}else i(d);v=n(d)}if(v!==null)var xe=!0;else{var fe=n(p);fe!==null&&te(P,fe.startTime-Q),xe=!1}return xe}finally{v=null,x=E,w=!1}}var z=!1,D=null,I=-1,H=5,O=-1;function J(){return!(r.unstable_now()-O<H)}function Y(){if(D!==null){var U=r.unstable_now();O=U;var Q=!0;try{Q=D(!0,U)}finally{Q?he():(z=!1,D=null)}}else z=!1}var he;if(typeof j=="function")he=function(){j(Y)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,pe=se.port2;se.port1.onmessage=Y,he=function(){pe.postMessage(null)}}else he=function(){k(Y,0)};function ce(U){D=U,z||(z=!0,he())}function te(U,Q){I=k(function(){U(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(U){U.callback=null},r.unstable_continueExecution=function(){b||w||(b=!0,ce(R))},r.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<U?Math.floor(1e3/U):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_getFirstCallbackNode=function(){return n(d)},r.unstable_next=function(U){switch(x){case 1:case 2:case 3:var Q=3;break;default:Q=x}var E=x;x=Q;try{return U()}finally{x=E}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(U,Q){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var E=x;x=U;try{return Q()}finally{x=E}},r.unstable_scheduleCallback=function(U,Q,E){var M=r.unstable_now();switch(typeof E=="object"&&E!==null?(E=E.delay,E=typeof E=="number"&&0<E?M+E:M):E=M,U){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=E+$,U={id:m++,callback:Q,priorityLevel:U,startTime:E,expirationTime:$,sortIndex:-1},E>M?(U.sortIndex=E,e(p,U),n(d)===null&&U===n(p)&&(S?(C(I),I=-1):S=!0,te(P,E-M))):(U.sortIndex=$,e(d,U),b||w||(b=!0,ce(R))),U},r.unstable_shouldYield=J,r.unstable_wrapCallback=function(U){var Q=x;return function(){var E=x;x=Q;try{return U.apply(this,arguments)}finally{x=E}}}})(nh)),nh}var dy;function VS(){return dy||(dy=1,th.exports=IS()),th.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hy;function BS(){if(hy)return On;hy=1;var r=Lp(),e=VS();function n(t){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function l(t,s){u(t,s),u(t+"Capture",s)}function u(t,s){for(o[t]=s,t=0;t<s.length;t++)i.add(s[t])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function x(t){return d.call(v,t)?!0:d.call(m,t)?!1:p.test(t)?v[t]=!0:(m[t]=!0,!1)}function w(t,s,a,f){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function b(t,s,a,f){if(s===null||typeof s>"u"||w(t,s,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function S(t,s,a,f,h,g,_){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=t,this.type=s,this.sanitizeURL=g,this.removeEmptyString=_}var k={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){k[t]=new S(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var s=t[0];k[s]=new S(s,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){k[t]=new S(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){k[t]=new S(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){k[t]=new S(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){k[t]=new S(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){k[t]=new S(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){k[t]=new S(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){k[t]=new S(t,5,!1,t.toLowerCase(),null,!1,!1)});var C=/[\-:]([a-z])/g;function j(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var s=t.replace(C,j);k[s]=new S(s,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var s=t.replace(C,j);k[s]=new S(s,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var s=t.replace(C,j);k[s]=new S(s,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){k[t]=new S(t,1,!1,t.toLowerCase(),null,!1,!1)}),k.xlinkHref=new S("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){k[t]=new S(t,1,!1,t.toLowerCase(),null,!0,!0)});function F(t,s,a,f){var h=k.hasOwnProperty(s)?k[s]:null;(h!==null?h.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(b(s,a,h,f)&&(a=null),f||h===null?x(s)&&(a===null?t.removeAttribute(s):t.setAttribute(s,""+a)):h.mustUseProperty?t[h.propertyName]=a===null?h.type===3?!1:"":a:(s=h.attributeName,f=h.attributeNamespace,a===null?t.removeAttribute(s):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,f?t.setAttributeNS(f,s,a):t.setAttribute(s,a))))}var P=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,R=Symbol.for("react.element"),z=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),I=Symbol.for("react.strict_mode"),H=Symbol.for("react.profiler"),O=Symbol.for("react.provider"),J=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),te=Symbol.for("react.offscreen"),U=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=U&&t[U]||t["@@iterator"],typeof t=="function"?t:null)}var E=Object.assign,M;function $(t){if(M===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);M=s&&s[1]||""}return`
`+M+t}var xe=!1;function fe(t,s){if(!t||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(B){var f=B}Reflect.construct(t,[],s)}else{try{s.call()}catch(B){f=B}t.call(s.prototype)}else{try{throw Error()}catch(B){f=B}t()}}catch(B){if(B&&f&&typeof B.stack=="string"){for(var h=B.stack.split(`
`),g=f.stack.split(`
`),_=h.length-1,T=g.length-1;1<=_&&0<=T&&h[_]!==g[T];)T--;for(;1<=_&&0<=T;_--,T--)if(h[_]!==g[T]){if(_!==1||T!==1)do if(_--,T--,0>T||h[_]!==g[T]){var N=`
`+h[_].replace(" at new "," at ");return t.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",t.displayName)),N}while(1<=_&&0<=T);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?$(t):""}function we(t){switch(t.tag){case 5:return $(t.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return t=fe(t.type,!1),t;case 11:return t=fe(t.type.render,!1),t;case 1:return t=fe(t.type,!0),t;default:return""}}function _e(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case D:return"Fragment";case z:return"Portal";case H:return"Profiler";case I:return"StrictMode";case he:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case J:return(t.displayName||"Context")+".Consumer";case O:return(t._context.displayName||"Context")+".Provider";case Y:var s=t.render;return t=t.displayName,t||(t=s.displayName||s.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return s=t.displayName||null,s!==null?s:_e(t.type)||"Memo";case ce:s=t._payload,t=t._init;try{return _e(t(s))}catch{}}return null}function Se(t){var s=t.type;switch(t.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=s.render,t=t.displayName||t.name||"",s.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _e(s);case 8:return s===I?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var s=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function pt(t){var s=Pe(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,s),f=""+t[s];if(!t.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,g=a.set;return Object.defineProperty(t,s,{configurable:!0,get:function(){return h.call(this)},set:function(_){f=""+_,g.call(this,_)}}),Object.defineProperty(t,s,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(_){f=""+_},stopTracking:function(){t._valueTracker=null,delete t[s]}}}}function wt(t){t._valueTracker||(t._valueTracker=pt(t))}function zt(t){if(!t)return!1;var s=t._valueTracker;if(!s)return!0;var a=s.getValue(),f="";return t&&(f=Pe(t)?t.checked?"true":"false":t.value),t=f,t!==a?(s.setValue(t),!0):!1}function Re(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function et(t,s){var a=s.checked;return E({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function Kt(t,s){var a=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;a=Ce(s.value!=null?s.value:a),t._wrapperState={initialChecked:f,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function tn(t,s){s=s.checked,s!=null&&F(t,"checked",s,!1)}function W(t,s){tn(t,s);var a=Ce(s.value),f=s.type;if(a!=null)f==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(f==="submit"||f==="reset"){t.removeAttribute("value");return}s.hasOwnProperty("value")?Xn(t,s.type,a):s.hasOwnProperty("defaultValue")&&Xn(t,s.type,Ce(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(t.defaultChecked=!!s.defaultChecked)}function nn(t,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+t._wrapperState.initialValue,a||s===t.value||(t.value=s),t.defaultValue=s}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Xn(t,s,a){(s!=="number"||Re(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var Pn=Array.isArray;function $e(t,s,a,f){if(t=t.options,s){s={};for(var h=0;h<a.length;h++)s["$"+a[h]]=!0;for(a=0;a<t.length;a++)h=s.hasOwnProperty("$"+t[a].value),t[a].selected!==h&&(t[a].selected=h),h&&f&&(t[a].defaultSelected=!0)}else{for(a=""+Ce(a),s=null,h=0;h<t.length;h++){if(t[h].value===a){t[h].selected=!0,f&&(t[h].defaultSelected=!0);return}s!==null||t[h].disabled||(s=t[h])}s!==null&&(s.selected=!0)}}function Gn(t,s){if(s.dangerouslySetInnerHTML!=null)throw Error(n(91));return E({},s,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jr(t,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(n(92));if(Pn(a)){if(1<a.length)throw Error(n(93));a=a[0]}s=a}s==null&&(s=""),a=s}t._wrapperState={initialValue:Ce(a)}}function Xr(t,s){var a=Ce(s.value),f=Ce(s.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),s.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),f!=null&&(t.defaultValue=""+f)}function _t(t){var s=t.textContent;s===t._wrapperState.initialValue&&s!==""&&s!==null&&(t.value=s)}function Fr(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function tt(t,s){return t==null||t==="http://www.w3.org/1999/xhtml"?Fr(s):t==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var rn,pn=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,f,h){MSApp.execUnsafeLocalFunction(function(){return t(s,a,f,h)})}:t})(function(t,s){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=s;else{for(rn=rn||document.createElement("div"),rn.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=rn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;s.firstChild;)t.appendChild(s.firstChild)}});function mn(t,s){if(s){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=s;return}}t.textContent=s}var Nr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},mt=["Webkit","ms","Moz","O"];Object.keys(Nr).forEach(function(t){mt.forEach(function(s){s=s+t.charAt(0).toUpperCase()+t.substring(1),Nr[s]=Nr[t]})});function xs(t,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||Nr.hasOwnProperty(t)&&Nr[t]?(""+s).trim():s+"px"}function dr(t,s){t=t.style;for(var a in s)if(s.hasOwnProperty(a)){var f=a.indexOf("--")===0,h=xs(a,s[a],f);a==="float"&&(a="cssFloat"),f?t.setProperty(a,h):t[a]=h}}var Mi=E({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Gr(t,s){if(s){if(Mi[t]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(n(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(n(61))}if(s.style!=null&&typeof s.style!="object")throw Error(n(62))}}function hr(t,s){if(t.indexOf("-")===-1)return typeof s.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mr=null;function je(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Lr=null,It=null,Vt=null;function jn(t){if(t=ja(t)){if(typeof Lr!="function")throw Error(n(280));var s=t.stateNode;s&&(s=uu(s),Lr(t.stateNode,t.type,s))}}function Kr(t){It?Vt?Vt.push(t):Vt=[t]:It=t}function di(){if(It){var t=It,s=Vt;if(Vt=It=null,jn(t),s)for(t=0;t<s.length;t++)jn(s[t])}}function pr(t,s){return t(s)}function Li(){}var Ee=!1;function ge(t,s,a){if(Ee)return t(s,a);Ee=!0;try{return pr(t,s,a)}finally{Ee=!1,(It!==null||Vt!==null)&&(Li(),di())}}function ze(t,s){var a=t.stateNode;if(a===null)return null;var f=uu(a);if(f===null)return null;a=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(t=t.type,f=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!f;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,s,typeof a));return a}var ee=!1;if(c)try{var be={};Object.defineProperty(be,"passive",{get:function(){ee=!0}}),window.addEventListener("test",be,be),window.removeEventListener("test",be,be)}catch{ee=!1}function me(t,s,a,f,h,g,_,T,N){var B=Array.prototype.slice.call(arguments,3);try{s.apply(a,B)}catch(K){this.onError(K)}}var ke=!1,lt=null,Ne=!1,nt=null,Bt={onError:function(t){ke=!0,lt=t}};function st(t,s,a,f,h,g,_,T,N){ke=!1,lt=null,me.apply(Bt,arguments)}function Qe(t,s,a,f,h,g,_,T,N){if(st.apply(this,arguments),ke){if(ke){var B=lt;ke=!1,lt=null}else throw Error(n(198));Ne||(Ne=!0,nt=B)}}function Ie(t){var s=t,a=t;if(t.alternate)for(;s.return;)s=s.return;else{t=s;do s=t,(s.flags&4098)!==0&&(a=s.return),t=s.return;while(t)}return s.tag===3?a:null}function Fn(t){if(t.tag===13){var s=t.memoizedState;if(s===null&&(t=t.alternate,t!==null&&(s=t.memoizedState)),s!==null)return s.dehydrated}return null}function Ze(t){if(Ie(t)!==t)throw Error(n(188))}function gn(t){var s=t.alternate;if(!s){if(s=Ie(t),s===null)throw Error(n(188));return s!==t?null:t}for(var a=t,f=s;;){var h=a.return;if(h===null)break;var g=h.alternate;if(g===null){if(f=h.return,f!==null){a=f;continue}break}if(h.child===g.child){for(g=h.child;g;){if(g===a)return Ze(h),t;if(g===f)return Ze(h),s;g=g.sibling}throw Error(n(188))}if(a.return!==f.return)a=h,f=g;else{for(var _=!1,T=h.child;T;){if(T===a){_=!0,a=h,f=g;break}if(T===f){_=!0,f=h,a=g;break}T=T.sibling}if(!_){for(T=g.child;T;){if(T===a){_=!0,a=g,f=h;break}if(T===f){_=!0,f=g,a=h;break}T=T.sibling}if(!_)throw Error(n(189))}}if(a.alternate!==f)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:s}function Kn(t){return t=gn(t),t!==null?Et(t):null}function Et(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var s=Et(t);if(s!==null)return s;t=t.sibling}return null}var Ct=e.unstable_scheduleCallback,Mt=e.unstable_cancelCallback,hi=e.unstable_shouldYield,so=e.unstable_requestPaint,Ae=e.unstable_now,St=e.unstable_getCurrentPriorityLevel,Nn=e.unstable_ImmediatePriority,oo=e.unstable_UserBlockingPriority,ws=e.unstable_NormalPriority,_s=e.unstable_LowPriority,qn=e.unstable_IdlePriority,qr=null,yn=null;function Qr(t){if(yn&&typeof yn.onCommitFiberRoot=="function")try{yn.onCommitFiberRoot(qr,t,void 0,(t.current.flags&128)===128)}catch{}}var Dr=Math.clz32?Math.clz32:Q_,K_=Math.log,q_=Math.LN2;function Q_(t){return t>>>=0,t===0?32:31-(K_(t)/q_|0)|0}var $l=64,Yl=4194304;function fa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Xl(t,s){var a=t.pendingLanes;if(a===0)return 0;var f=0,h=t.suspendedLanes,g=t.pingedLanes,_=a&268435455;if(_!==0){var T=_&~h;T!==0?f=fa(T):(g&=_,g!==0&&(f=fa(g)))}else _=a&~h,_!==0?f=fa(_):g!==0&&(f=fa(g));if(f===0)return 0;if(s!==0&&s!==f&&(s&h)===0&&(h=f&-f,g=s&-s,h>=g||h===16&&(g&4194240)!==0))return s;if((f&4)!==0&&(f|=a&16),s=t.entangledLanes,s!==0)for(t=t.entanglements,s&=f;0<s;)a=31-Dr(s),h=1<<a,f|=t[a],s&=~h;return f}function Z_(t,s){switch(t){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function J_(t,s){for(var a=t.suspendedLanes,f=t.pingedLanes,h=t.expirationTimes,g=t.pendingLanes;0<g;){var _=31-Dr(g),T=1<<_,N=h[_];N===-1?((T&a)===0||(T&f)!==0)&&(h[_]=Z_(T,s)):N<=s&&(t.expiredLanes|=T),g&=~T}}function xf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function zm(){var t=$l;return $l<<=1,($l&4194240)===0&&($l=64),t}function wf(t){for(var s=[],a=0;31>a;a++)s.push(t);return s}function da(t,s,a){t.pendingLanes|=s,s!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,s=31-Dr(s),t[s]=a}function e2(t,s){var a=t.pendingLanes&~s;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=s,t.mutableReadLanes&=s,t.entangledLanes&=s,s=t.entanglements;var f=t.eventTimes;for(t=t.expirationTimes;0<a;){var h=31-Dr(a),g=1<<h;s[h]=0,f[h]=-1,t[h]=-1,a&=~g}}function _f(t,s){var a=t.entangledLanes|=s;for(t=t.entanglements;a;){var f=31-Dr(a),h=1<<f;h&s|t[f]&s&&(t[f]|=s),a&=~h}}var Ye=0;function Im(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Vm,Sf,Bm,Hm,Wm,bf=!1,Gl=[],Di=null,Ri=null,Ai=null,ha=new Map,pa=new Map,Oi=[],t2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Um(t,s){switch(t){case"focusin":case"focusout":Di=null;break;case"dragenter":case"dragleave":Ri=null;break;case"mouseover":case"mouseout":Ai=null;break;case"pointerover":case"pointerout":ha.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":pa.delete(s.pointerId)}}function ma(t,s,a,f,h,g){return t===null||t.nativeEvent!==g?(t={blockedOn:s,domEventName:a,eventSystemFlags:f,nativeEvent:g,targetContainers:[h]},s!==null&&(s=ja(s),s!==null&&Sf(s)),t):(t.eventSystemFlags|=f,s=t.targetContainers,h!==null&&s.indexOf(h)===-1&&s.push(h),t)}function n2(t,s,a,f,h){switch(s){case"focusin":return Di=ma(Di,t,s,a,f,h),!0;case"dragenter":return Ri=ma(Ri,t,s,a,f,h),!0;case"mouseover":return Ai=ma(Ai,t,s,a,f,h),!0;case"pointerover":var g=h.pointerId;return ha.set(g,ma(ha.get(g)||null,t,s,a,f,h)),!0;case"gotpointercapture":return g=h.pointerId,pa.set(g,ma(pa.get(g)||null,t,s,a,f,h)),!0}return!1}function $m(t){var s=Ss(t.target);if(s!==null){var a=Ie(s);if(a!==null){if(s=a.tag,s===13){if(s=Fn(a),s!==null){t.blockedOn=s,Wm(t.priority,function(){Bm(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kl(t){if(t.blockedOn!==null)return!1;for(var s=t.targetContainers;0<s.length;){var a=Tf(t.domEventName,t.eventSystemFlags,s[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var f=new a.constructor(a.type,a);Mr=f,a.target.dispatchEvent(f),Mr=null}else return s=ja(a),s!==null&&Sf(s),t.blockedOn=a,!1;s.shift()}return!0}function Ym(t,s,a){Kl(t)&&a.delete(s)}function r2(){bf=!1,Di!==null&&Kl(Di)&&(Di=null),Ri!==null&&Kl(Ri)&&(Ri=null),Ai!==null&&Kl(Ai)&&(Ai=null),ha.forEach(Ym),pa.forEach(Ym)}function ga(t,s){t.blockedOn===s&&(t.blockedOn=null,bf||(bf=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,r2)))}function ya(t){function s(h){return ga(h,t)}if(0<Gl.length){ga(Gl[0],t);for(var a=1;a<Gl.length;a++){var f=Gl[a];f.blockedOn===t&&(f.blockedOn=null)}}for(Di!==null&&ga(Di,t),Ri!==null&&ga(Ri,t),Ai!==null&&ga(Ai,t),ha.forEach(s),pa.forEach(s),a=0;a<Oi.length;a++)f=Oi[a],f.blockedOn===t&&(f.blockedOn=null);for(;0<Oi.length&&(a=Oi[0],a.blockedOn===null);)$m(a),a.blockedOn===null&&Oi.shift()}var ao=P.ReactCurrentBatchConfig,ql=!0;function i2(t,s,a,f){var h=Ye,g=ao.transition;ao.transition=null;try{Ye=1,kf(t,s,a,f)}finally{Ye=h,ao.transition=g}}function s2(t,s,a,f){var h=Ye,g=ao.transition;ao.transition=null;try{Ye=4,kf(t,s,a,f)}finally{Ye=h,ao.transition=g}}function kf(t,s,a,f){if(ql){var h=Tf(t,s,a,f);if(h===null)Hf(t,s,f,Ql,a),Um(t,f);else if(n2(h,t,s,a,f))f.stopPropagation();else if(Um(t,f),s&4&&-1<t2.indexOf(t)){for(;h!==null;){var g=ja(h);if(g!==null&&Vm(g),g=Tf(t,s,a,f),g===null&&Hf(t,s,f,Ql,a),g===h)break;h=g}h!==null&&f.stopPropagation()}else Hf(t,s,f,null,a)}}var Ql=null;function Tf(t,s,a,f){if(Ql=null,t=je(f),t=Ss(t),t!==null)if(s=Ie(t),s===null)t=null;else if(a=s.tag,a===13){if(t=Fn(s),t!==null)return t;t=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;t=null}else s!==t&&(t=null);return Ql=t,null}function Xm(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(St()){case Nn:return 1;case oo:return 4;case ws:case _s:return 16;case qn:return 536870912;default:return 16}default:return 16}}var zi=null,Ef=null,Zl=null;function Gm(){if(Zl)return Zl;var t,s=Ef,a=s.length,f,h="value"in zi?zi.value:zi.textContent,g=h.length;for(t=0;t<a&&s[t]===h[t];t++);var _=a-t;for(f=1;f<=_&&s[a-f]===h[g-f];f++);return Zl=h.slice(t,1<f?1-f:void 0)}function Jl(t){var s=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&s===13&&(t=13)):t=s,t===10&&(t=13),32<=t||t===13?t:0}function eu(){return!0}function Km(){return!1}function Qn(t){function s(a,f,h,g,_){this._reactName=a,this._targetInst=h,this.type=f,this.nativeEvent=g,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(g):g[T]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?eu:Km,this.isPropagationStopped=Km,this}return E(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=eu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=eu)},persist:function(){},isPersistent:eu}),s}var lo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cf=Qn(lo),va=E({},lo,{view:0,detail:0}),o2=Qn(va),Pf,jf,xa,tu=E({},va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xa&&(xa&&t.type==="mousemove"?(Pf=t.screenX-xa.screenX,jf=t.screenY-xa.screenY):jf=Pf=0,xa=t),Pf)},movementY:function(t){return"movementY"in t?t.movementY:jf}}),qm=Qn(tu),a2=E({},tu,{dataTransfer:0}),l2=Qn(a2),u2=E({},va,{relatedTarget:0}),Ff=Qn(u2),c2=E({},lo,{animationName:0,elapsedTime:0,pseudoElement:0}),f2=Qn(c2),d2=E({},lo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),h2=Qn(d2),p2=E({},lo,{data:0}),Qm=Qn(p2),m2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},g2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},y2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function v2(t){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(t):(t=y2[t])?!!s[t]:!1}function Nf(){return v2}var x2=E({},va,{key:function(t){if(t.key){var s=m2[t.key]||t.key;if(s!=="Unidentified")return s}return t.type==="keypress"?(t=Jl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?g2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nf,charCode:function(t){return t.type==="keypress"?Jl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Jl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),w2=Qn(x2),_2=E({},tu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zm=Qn(_2),S2=E({},va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nf}),b2=Qn(S2),k2=E({},lo,{propertyName:0,elapsedTime:0,pseudoElement:0}),T2=Qn(k2),E2=E({},tu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),C2=Qn(E2),P2=[9,13,27,32],Mf=c&&"CompositionEvent"in window,wa=null;c&&"documentMode"in document&&(wa=document.documentMode);var j2=c&&"TextEvent"in window&&!wa,Jm=c&&(!Mf||wa&&8<wa&&11>=wa),eg=" ",tg=!1;function ng(t,s){switch(t){case"keyup":return P2.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var uo=!1;function F2(t,s){switch(t){case"compositionend":return rg(s);case"keypress":return s.which!==32?null:(tg=!0,eg);case"textInput":return t=s.data,t===eg&&tg?null:t;default:return null}}function N2(t,s){if(uo)return t==="compositionend"||!Mf&&ng(t,s)?(t=Gm(),Zl=Ef=zi=null,uo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return Jm&&s.locale!=="ko"?null:s.data;default:return null}}var M2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ig(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s==="input"?!!M2[t.type]:s==="textarea"}function sg(t,s,a,f){Kr(f),s=ou(s,"onChange"),0<s.length&&(a=new Cf("onChange","change",null,a,f),t.push({event:a,listeners:s}))}var _a=null,Sa=null;function L2(t){bg(t,0)}function nu(t){var s=mo(t);if(zt(s))return t}function D2(t,s){if(t==="change")return s}var og=!1;if(c){var Lf;if(c){var Df="oninput"in document;if(!Df){var ag=document.createElement("div");ag.setAttribute("oninput","return;"),Df=typeof ag.oninput=="function"}Lf=Df}else Lf=!1;og=Lf&&(!document.documentMode||9<document.documentMode)}function lg(){_a&&(_a.detachEvent("onpropertychange",ug),Sa=_a=null)}function ug(t){if(t.propertyName==="value"&&nu(Sa)){var s=[];sg(s,Sa,t,je(t)),ge(L2,s)}}function R2(t,s,a){t==="focusin"?(lg(),_a=s,Sa=a,_a.attachEvent("onpropertychange",ug)):t==="focusout"&&lg()}function A2(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return nu(Sa)}function O2(t,s){if(t==="click")return nu(s)}function z2(t,s){if(t==="input"||t==="change")return nu(s)}function I2(t,s){return t===s&&(t!==0||1/t===1/s)||t!==t&&s!==s}var Rr=typeof Object.is=="function"?Object.is:I2;function ba(t,s){if(Rr(t,s))return!0;if(typeof t!="object"||t===null||typeof s!="object"||s===null)return!1;var a=Object.keys(t),f=Object.keys(s);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var h=a[f];if(!d.call(s,h)||!Rr(t[h],s[h]))return!1}return!0}function cg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function fg(t,s){var a=cg(t);t=0;for(var f;a;){if(a.nodeType===3){if(f=t+a.textContent.length,t<=s&&f>=s)return{node:a,offset:s-t};t=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=cg(a)}}function dg(t,s){return t&&s?t===s?!0:t&&t.nodeType===3?!1:s&&s.nodeType===3?dg(t,s.parentNode):"contains"in t?t.contains(s):t.compareDocumentPosition?!!(t.compareDocumentPosition(s)&16):!1:!1}function hg(){for(var t=window,s=Re();s instanceof t.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)t=s.contentWindow;else break;s=Re(t.document)}return s}function Rf(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s&&(s==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||s==="textarea"||t.contentEditable==="true")}function V2(t){var s=hg(),a=t.focusedElem,f=t.selectionRange;if(s!==a&&a&&a.ownerDocument&&dg(a.ownerDocument.documentElement,a)){if(f!==null&&Rf(a)){if(s=f.start,t=f.end,t===void 0&&(t=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(t,a.value.length);else if(t=(s=a.ownerDocument||document)&&s.defaultView||window,t.getSelection){t=t.getSelection();var h=a.textContent.length,g=Math.min(f.start,h);f=f.end===void 0?g:Math.min(f.end,h),!t.extend&&g>f&&(h=f,f=g,g=h),h=fg(a,g);var _=fg(a,f);h&&_&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==_.node||t.focusOffset!==_.offset)&&(s=s.createRange(),s.setStart(h.node,h.offset),t.removeAllRanges(),g>f?(t.addRange(s),t.extend(_.node,_.offset)):(s.setEnd(_.node,_.offset),t.addRange(s)))}}for(s=[],t=a;t=t.parentNode;)t.nodeType===1&&s.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)t=s[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var B2=c&&"documentMode"in document&&11>=document.documentMode,co=null,Af=null,ka=null,Of=!1;function pg(t,s,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Of||co==null||co!==Re(f)||(f=co,"selectionStart"in f&&Rf(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),ka&&ba(ka,f)||(ka=f,f=ou(Af,"onSelect"),0<f.length&&(s=new Cf("onSelect","select",null,s,a),t.push({event:s,listeners:f}),s.target=co)))}function ru(t,s){var a={};return a[t.toLowerCase()]=s.toLowerCase(),a["Webkit"+t]="webkit"+s,a["Moz"+t]="moz"+s,a}var fo={animationend:ru("Animation","AnimationEnd"),animationiteration:ru("Animation","AnimationIteration"),animationstart:ru("Animation","AnimationStart"),transitionend:ru("Transition","TransitionEnd")},zf={},mg={};c&&(mg=document.createElement("div").style,"AnimationEvent"in window||(delete fo.animationend.animation,delete fo.animationiteration.animation,delete fo.animationstart.animation),"TransitionEvent"in window||delete fo.transitionend.transition);function iu(t){if(zf[t])return zf[t];if(!fo[t])return t;var s=fo[t],a;for(a in s)if(s.hasOwnProperty(a)&&a in mg)return zf[t]=s[a];return t}var gg=iu("animationend"),yg=iu("animationiteration"),vg=iu("animationstart"),xg=iu("transitionend"),wg=new Map,_g="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ii(t,s){wg.set(t,s),l(s,[t])}for(var If=0;If<_g.length;If++){var Vf=_g[If],H2=Vf.toLowerCase(),W2=Vf[0].toUpperCase()+Vf.slice(1);Ii(H2,"on"+W2)}Ii(gg,"onAnimationEnd"),Ii(yg,"onAnimationIteration"),Ii(vg,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(xg,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),U2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ta));function Sg(t,s,a){var f=t.type||"unknown-event";t.currentTarget=a,Qe(f,s,void 0,t),t.currentTarget=null}function bg(t,s){s=(s&4)!==0;for(var a=0;a<t.length;a++){var f=t[a],h=f.event;f=f.listeners;e:{var g=void 0;if(s)for(var _=f.length-1;0<=_;_--){var T=f[_],N=T.instance,B=T.currentTarget;if(T=T.listener,N!==g&&h.isPropagationStopped())break e;Sg(h,T,B),g=N}else for(_=0;_<f.length;_++){if(T=f[_],N=T.instance,B=T.currentTarget,T=T.listener,N!==g&&h.isPropagationStopped())break e;Sg(h,T,B),g=N}}}if(Ne)throw t=nt,Ne=!1,nt=null,t}function rt(t,s){var a=s[Gf];a===void 0&&(a=s[Gf]=new Set);var f=t+"__bubble";a.has(f)||(kg(s,t,2,!1),a.add(f))}function Bf(t,s,a){var f=0;s&&(f|=4),kg(a,t,f,s)}var su="_reactListening"+Math.random().toString(36).slice(2);function Ea(t){if(!t[su]){t[su]=!0,i.forEach(function(a){a!=="selectionchange"&&(U2.has(a)||Bf(a,!1,t),Bf(a,!0,t))});var s=t.nodeType===9?t:t.ownerDocument;s===null||s[su]||(s[su]=!0,Bf("selectionchange",!1,s))}}function kg(t,s,a,f){switch(Xm(s)){case 1:var h=i2;break;case 4:h=s2;break;default:h=kf}a=h.bind(null,s,a,t),h=void 0,!ee||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(h=!0),f?h!==void 0?t.addEventListener(s,a,{capture:!0,passive:h}):t.addEventListener(s,a,!0):h!==void 0?t.addEventListener(s,a,{passive:h}):t.addEventListener(s,a,!1)}function Hf(t,s,a,f,h){var g=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var _=f.tag;if(_===3||_===4){var T=f.stateNode.containerInfo;if(T===h||T.nodeType===8&&T.parentNode===h)break;if(_===4)for(_=f.return;_!==null;){var N=_.tag;if((N===3||N===4)&&(N=_.stateNode.containerInfo,N===h||N.nodeType===8&&N.parentNode===h))return;_=_.return}for(;T!==null;){if(_=Ss(T),_===null)return;if(N=_.tag,N===5||N===6){f=g=_;continue e}T=T.parentNode}}f=f.return}ge(function(){var B=g,K=je(a),q=[];e:{var X=wg.get(t);if(X!==void 0){var re=Cf,ae=t;switch(t){case"keypress":if(Jl(a)===0)break e;case"keydown":case"keyup":re=w2;break;case"focusin":ae="focus",re=Ff;break;case"focusout":ae="blur",re=Ff;break;case"beforeblur":case"afterblur":re=Ff;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":re=qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":re=l2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":re=b2;break;case gg:case yg:case vg:re=f2;break;case xg:re=T2;break;case"scroll":re=o2;break;case"wheel":re=C2;break;case"copy":case"cut":case"paste":re=h2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":re=Zm}var ue=(s&4)!==0,bt=!ue&&t==="scroll",A=ue?X!==null?X+"Capture":null:X;ue=[];for(var L=B,V;L!==null;){V=L;var Z=V.stateNode;if(V.tag===5&&Z!==null&&(V=Z,A!==null&&(Z=ze(L,A),Z!=null&&ue.push(Ca(L,Z,V)))),bt)break;L=L.return}0<ue.length&&(X=new re(X,ae,null,a,K),q.push({event:X,listeners:ue}))}}if((s&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",re=t==="mouseout"||t==="pointerout",X&&a!==Mr&&(ae=a.relatedTarget||a.fromElement)&&(Ss(ae)||ae[pi]))break e;if((re||X)&&(X=K.window===K?K:(X=K.ownerDocument)?X.defaultView||X.parentWindow:window,re?(ae=a.relatedTarget||a.toElement,re=B,ae=ae?Ss(ae):null,ae!==null&&(bt=Ie(ae),ae!==bt||ae.tag!==5&&ae.tag!==6)&&(ae=null)):(re=null,ae=B),re!==ae)){if(ue=qm,Z="onMouseLeave",A="onMouseEnter",L="mouse",(t==="pointerout"||t==="pointerover")&&(ue=Zm,Z="onPointerLeave",A="onPointerEnter",L="pointer"),bt=re==null?X:mo(re),V=ae==null?X:mo(ae),X=new ue(Z,L+"leave",re,a,K),X.target=bt,X.relatedTarget=V,Z=null,Ss(K)===B&&(ue=new ue(A,L+"enter",ae,a,K),ue.target=V,ue.relatedTarget=bt,Z=ue),bt=Z,re&&ae)t:{for(ue=re,A=ae,L=0,V=ue;V;V=ho(V))L++;for(V=0,Z=A;Z;Z=ho(Z))V++;for(;0<L-V;)ue=ho(ue),L--;for(;0<V-L;)A=ho(A),V--;for(;L--;){if(ue===A||A!==null&&ue===A.alternate)break t;ue=ho(ue),A=ho(A)}ue=null}else ue=null;re!==null&&Tg(q,X,re,ue,!1),ae!==null&&bt!==null&&Tg(q,bt,ae,ue,!0)}}e:{if(X=B?mo(B):window,re=X.nodeName&&X.nodeName.toLowerCase(),re==="select"||re==="input"&&X.type==="file")var de=D2;else if(ig(X))if(og)de=z2;else{de=A2;var ye=R2}else(re=X.nodeName)&&re.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(de=O2);if(de&&(de=de(t,B))){sg(q,de,a,K);break e}ye&&ye(t,X,B),t==="focusout"&&(ye=X._wrapperState)&&ye.controlled&&X.type==="number"&&Xn(X,"number",X.value)}switch(ye=B?mo(B):window,t){case"focusin":(ig(ye)||ye.contentEditable==="true")&&(co=ye,Af=B,ka=null);break;case"focusout":ka=Af=co=null;break;case"mousedown":Of=!0;break;case"contextmenu":case"mouseup":case"dragend":Of=!1,pg(q,a,K);break;case"selectionchange":if(B2)break;case"keydown":case"keyup":pg(q,a,K)}var ve;if(Mf)e:{switch(t){case"compositionstart":var Te="onCompositionStart";break e;case"compositionend":Te="onCompositionEnd";break e;case"compositionupdate":Te="onCompositionUpdate";break e}Te=void 0}else uo?ng(t,a)&&(Te="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Te="onCompositionStart");Te&&(Jm&&a.locale!=="ko"&&(uo||Te!=="onCompositionStart"?Te==="onCompositionEnd"&&uo&&(ve=Gm()):(zi=K,Ef="value"in zi?zi.value:zi.textContent,uo=!0)),ye=ou(B,Te),0<ye.length&&(Te=new Qm(Te,t,null,a,K),q.push({event:Te,listeners:ye}),ve?Te.data=ve:(ve=rg(a),ve!==null&&(Te.data=ve)))),(ve=j2?F2(t,a):N2(t,a))&&(B=ou(B,"onBeforeInput"),0<B.length&&(K=new Qm("onBeforeInput","beforeinput",null,a,K),q.push({event:K,listeners:B}),K.data=ve))}bg(q,s)})}function Ca(t,s,a){return{instance:t,listener:s,currentTarget:a}}function ou(t,s){for(var a=s+"Capture",f=[];t!==null;){var h=t,g=h.stateNode;h.tag===5&&g!==null&&(h=g,g=ze(t,a),g!=null&&f.unshift(Ca(t,g,h)),g=ze(t,s),g!=null&&f.push(Ca(t,g,h))),t=t.return}return f}function ho(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Tg(t,s,a,f,h){for(var g=s._reactName,_=[];a!==null&&a!==f;){var T=a,N=T.alternate,B=T.stateNode;if(N!==null&&N===f)break;T.tag===5&&B!==null&&(T=B,h?(N=ze(a,g),N!=null&&_.unshift(Ca(a,N,T))):h||(N=ze(a,g),N!=null&&_.push(Ca(a,N,T)))),a=a.return}_.length!==0&&t.push({event:s,listeners:_})}var $2=/\r\n?/g,Y2=/\u0000|\uFFFD/g;function Eg(t){return(typeof t=="string"?t:""+t).replace($2,`
`).replace(Y2,"")}function au(t,s,a){if(s=Eg(s),Eg(t)!==s&&a)throw Error(n(425))}function lu(){}var Wf=null,Uf=null;function $f(t,s){return t==="textarea"||t==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Yf=typeof setTimeout=="function"?setTimeout:void 0,X2=typeof clearTimeout=="function"?clearTimeout:void 0,Cg=typeof Promise=="function"?Promise:void 0,G2=typeof queueMicrotask=="function"?queueMicrotask:typeof Cg<"u"?function(t){return Cg.resolve(null).then(t).catch(K2)}:Yf;function K2(t){setTimeout(function(){throw t})}function Xf(t,s){var a=s,f=0;do{var h=a.nextSibling;if(t.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(f===0){t.removeChild(h),ya(s);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=h}while(a);ya(s)}function Vi(t){for(;t!=null;t=t.nextSibling){var s=t.nodeType;if(s===1||s===3)break;if(s===8){if(s=t.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return t}function Pg(t){t=t.previousSibling;for(var s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return t;s--}else a==="/$"&&s++}t=t.previousSibling}return null}var po=Math.random().toString(36).slice(2),Zr="__reactFiber$"+po,Pa="__reactProps$"+po,pi="__reactContainer$"+po,Gf="__reactEvents$"+po,q2="__reactListeners$"+po,Q2="__reactHandles$"+po;function Ss(t){var s=t[Zr];if(s)return s;for(var a=t.parentNode;a;){if(s=a[pi]||a[Zr]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(t=Pg(t);t!==null;){if(a=t[Zr])return a;t=Pg(t)}return s}t=a,a=t.parentNode}return null}function ja(t){return t=t[Zr]||t[pi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function mo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function uu(t){return t[Pa]||null}var Kf=[],go=-1;function Bi(t){return{current:t}}function it(t){0>go||(t.current=Kf[go],Kf[go]=null,go--)}function Je(t,s){go++,Kf[go]=t.current,t.current=s}var Hi={},sn=Bi(Hi),Mn=Bi(!1),bs=Hi;function yo(t,s){var a=t.type.contextTypes;if(!a)return Hi;var f=t.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var h={},g;for(g in a)h[g]=s[g];return f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=h),h}function Ln(t){return t=t.childContextTypes,t!=null}function cu(){it(Mn),it(sn)}function jg(t,s,a){if(sn.current!==Hi)throw Error(n(168));Je(sn,s),Je(Mn,a)}function Fg(t,s,a){var f=t.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var h in f)if(!(h in s))throw Error(n(108,Se(t)||"Unknown",h));return E({},a,f)}function fu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Hi,bs=sn.current,Je(sn,t),Je(Mn,Mn.current),!0}function Ng(t,s,a){var f=t.stateNode;if(!f)throw Error(n(169));a?(t=Fg(t,s,bs),f.__reactInternalMemoizedMergedChildContext=t,it(Mn),it(sn),Je(sn,t)):it(Mn),Je(Mn,a)}var mi=null,du=!1,qf=!1;function Mg(t){mi===null?mi=[t]:mi.push(t)}function Z2(t){du=!0,Mg(t)}function Wi(){if(!qf&&mi!==null){qf=!0;var t=0,s=Ye;try{var a=mi;for(Ye=1;t<a.length;t++){var f=a[t];do f=f(!0);while(f!==null)}mi=null,du=!1}catch(h){throw mi!==null&&(mi=mi.slice(t+1)),Ct(Nn,Wi),h}finally{Ye=s,qf=!1}}return null}var vo=[],xo=0,hu=null,pu=0,mr=[],gr=0,ks=null,gi=1,yi="";function Ts(t,s){vo[xo++]=pu,vo[xo++]=hu,hu=t,pu=s}function Lg(t,s,a){mr[gr++]=gi,mr[gr++]=yi,mr[gr++]=ks,ks=t;var f=gi;t=yi;var h=32-Dr(f)-1;f&=~(1<<h),a+=1;var g=32-Dr(s)+h;if(30<g){var _=h-h%5;g=(f&(1<<_)-1).toString(32),f>>=_,h-=_,gi=1<<32-Dr(s)+h|a<<h|f,yi=g+t}else gi=1<<g|a<<h|f,yi=t}function Qf(t){t.return!==null&&(Ts(t,1),Lg(t,1,0))}function Zf(t){for(;t===hu;)hu=vo[--xo],vo[xo]=null,pu=vo[--xo],vo[xo]=null;for(;t===ks;)ks=mr[--gr],mr[gr]=null,yi=mr[--gr],mr[gr]=null,gi=mr[--gr],mr[gr]=null}var Zn=null,Jn=null,ot=!1,Ar=null;function Dg(t,s){var a=wr(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=t,s=t.deletions,s===null?(t.deletions=[a],t.flags|=16):s.push(a)}function Rg(t,s){switch(t.tag){case 5:var a=t.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(t.stateNode=s,Zn=t,Jn=Vi(s.firstChild),!0):!1;case 6:return s=t.pendingProps===""||s.nodeType!==3?null:s,s!==null?(t.stateNode=s,Zn=t,Jn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=ks!==null?{id:gi,overflow:yi}:null,t.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=wr(18,null,null,0),a.stateNode=s,a.return=t,t.child=a,Zn=t,Jn=null,!0):!1;default:return!1}}function Jf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ed(t){if(ot){var s=Jn;if(s){var a=s;if(!Rg(t,s)){if(Jf(t))throw Error(n(418));s=Vi(a.nextSibling);var f=Zn;s&&Rg(t,s)?Dg(f,a):(t.flags=t.flags&-4097|2,ot=!1,Zn=t)}}else{if(Jf(t))throw Error(n(418));t.flags=t.flags&-4097|2,ot=!1,Zn=t}}}function Ag(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Zn=t}function mu(t){if(t!==Zn)return!1;if(!ot)return Ag(t),ot=!0,!1;var s;if((s=t.tag!==3)&&!(s=t.tag!==5)&&(s=t.type,s=s!=="head"&&s!=="body"&&!$f(t.type,t.memoizedProps)),s&&(s=Jn)){if(Jf(t))throw Og(),Error(n(418));for(;s;)Dg(t,s),s=Vi(s.nextSibling)}if(Ag(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(s===0){Jn=Vi(t.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}t=t.nextSibling}Jn=null}}else Jn=Zn?Vi(t.stateNode.nextSibling):null;return!0}function Og(){for(var t=Jn;t;)t=Vi(t.nextSibling)}function wo(){Jn=Zn=null,ot=!1}function td(t){Ar===null?Ar=[t]:Ar.push(t)}var J2=P.ReactCurrentBatchConfig;function Fa(t,s,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var f=a.stateNode}if(!f)throw Error(n(147,t));var h=f,g=""+t;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===g?s.ref:(s=function(_){var T=h.refs;_===null?delete T[g]:T[g]=_},s._stringRef=g,s)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function gu(t,s){throw t=Object.prototype.toString.call(s),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":t))}function zg(t){var s=t._init;return s(t._payload)}function Ig(t){function s(A,L){if(t){var V=A.deletions;V===null?(A.deletions=[L],A.flags|=16):V.push(L)}}function a(A,L){if(!t)return null;for(;L!==null;)s(A,L),L=L.sibling;return null}function f(A,L){for(A=new Map;L!==null;)L.key!==null?A.set(L.key,L):A.set(L.index,L),L=L.sibling;return A}function h(A,L){return A=Qi(A,L),A.index=0,A.sibling=null,A}function g(A,L,V){return A.index=V,t?(V=A.alternate,V!==null?(V=V.index,V<L?(A.flags|=2,L):V):(A.flags|=2,L)):(A.flags|=1048576,L)}function _(A){return t&&A.alternate===null&&(A.flags|=2),A}function T(A,L,V,Z){return L===null||L.tag!==6?(L=Yd(V,A.mode,Z),L.return=A,L):(L=h(L,V),L.return=A,L)}function N(A,L,V,Z){var de=V.type;return de===D?K(A,L,V.props.children,Z,V.key):L!==null&&(L.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&zg(de)===L.type)?(Z=h(L,V.props),Z.ref=Fa(A,L,V),Z.return=A,Z):(Z=Vu(V.type,V.key,V.props,null,A.mode,Z),Z.ref=Fa(A,L,V),Z.return=A,Z)}function B(A,L,V,Z){return L===null||L.tag!==4||L.stateNode.containerInfo!==V.containerInfo||L.stateNode.implementation!==V.implementation?(L=Xd(V,A.mode,Z),L.return=A,L):(L=h(L,V.children||[]),L.return=A,L)}function K(A,L,V,Z,de){return L===null||L.tag!==7?(L=Ls(V,A.mode,Z,de),L.return=A,L):(L=h(L,V),L.return=A,L)}function q(A,L,V){if(typeof L=="string"&&L!==""||typeof L=="number")return L=Yd(""+L,A.mode,V),L.return=A,L;if(typeof L=="object"&&L!==null){switch(L.$$typeof){case R:return V=Vu(L.type,L.key,L.props,null,A.mode,V),V.ref=Fa(A,null,L),V.return=A,V;case z:return L=Xd(L,A.mode,V),L.return=A,L;case ce:var Z=L._init;return q(A,Z(L._payload),V)}if(Pn(L)||Q(L))return L=Ls(L,A.mode,V,null),L.return=A,L;gu(A,L)}return null}function X(A,L,V,Z){var de=L!==null?L.key:null;if(typeof V=="string"&&V!==""||typeof V=="number")return de!==null?null:T(A,L,""+V,Z);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case R:return V.key===de?N(A,L,V,Z):null;case z:return V.key===de?B(A,L,V,Z):null;case ce:return de=V._init,X(A,L,de(V._payload),Z)}if(Pn(V)||Q(V))return de!==null?null:K(A,L,V,Z,null);gu(A,V)}return null}function re(A,L,V,Z,de){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return A=A.get(V)||null,T(L,A,""+Z,de);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case R:return A=A.get(Z.key===null?V:Z.key)||null,N(L,A,Z,de);case z:return A=A.get(Z.key===null?V:Z.key)||null,B(L,A,Z,de);case ce:var ye=Z._init;return re(A,L,V,ye(Z._payload),de)}if(Pn(Z)||Q(Z))return A=A.get(V)||null,K(L,A,Z,de,null);gu(L,Z)}return null}function ae(A,L,V,Z){for(var de=null,ye=null,ve=L,Te=L=0,Ut=null;ve!==null&&Te<V.length;Te++){ve.index>Te?(Ut=ve,ve=null):Ut=ve.sibling;var We=X(A,ve,V[Te],Z);if(We===null){ve===null&&(ve=Ut);break}t&&ve&&We.alternate===null&&s(A,ve),L=g(We,L,Te),ye===null?de=We:ye.sibling=We,ye=We,ve=Ut}if(Te===V.length)return a(A,ve),ot&&Ts(A,Te),de;if(ve===null){for(;Te<V.length;Te++)ve=q(A,V[Te],Z),ve!==null&&(L=g(ve,L,Te),ye===null?de=ve:ye.sibling=ve,ye=ve);return ot&&Ts(A,Te),de}for(ve=f(A,ve);Te<V.length;Te++)Ut=re(ve,A,Te,V[Te],Z),Ut!==null&&(t&&Ut.alternate!==null&&ve.delete(Ut.key===null?Te:Ut.key),L=g(Ut,L,Te),ye===null?de=Ut:ye.sibling=Ut,ye=Ut);return t&&ve.forEach(function(Zi){return s(A,Zi)}),ot&&Ts(A,Te),de}function ue(A,L,V,Z){var de=Q(V);if(typeof de!="function")throw Error(n(150));if(V=de.call(V),V==null)throw Error(n(151));for(var ye=de=null,ve=L,Te=L=0,Ut=null,We=V.next();ve!==null&&!We.done;Te++,We=V.next()){ve.index>Te?(Ut=ve,ve=null):Ut=ve.sibling;var Zi=X(A,ve,We.value,Z);if(Zi===null){ve===null&&(ve=Ut);break}t&&ve&&Zi.alternate===null&&s(A,ve),L=g(Zi,L,Te),ye===null?de=Zi:ye.sibling=Zi,ye=Zi,ve=Ut}if(We.done)return a(A,ve),ot&&Ts(A,Te),de;if(ve===null){for(;!We.done;Te++,We=V.next())We=q(A,We.value,Z),We!==null&&(L=g(We,L,Te),ye===null?de=We:ye.sibling=We,ye=We);return ot&&Ts(A,Te),de}for(ve=f(A,ve);!We.done;Te++,We=V.next())We=re(ve,A,Te,We.value,Z),We!==null&&(t&&We.alternate!==null&&ve.delete(We.key===null?Te:We.key),L=g(We,L,Te),ye===null?de=We:ye.sibling=We,ye=We);return t&&ve.forEach(function(MS){return s(A,MS)}),ot&&Ts(A,Te),de}function bt(A,L,V,Z){if(typeof V=="object"&&V!==null&&V.type===D&&V.key===null&&(V=V.props.children),typeof V=="object"&&V!==null){switch(V.$$typeof){case R:e:{for(var de=V.key,ye=L;ye!==null;){if(ye.key===de){if(de=V.type,de===D){if(ye.tag===7){a(A,ye.sibling),L=h(ye,V.props.children),L.return=A,A=L;break e}}else if(ye.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&zg(de)===ye.type){a(A,ye.sibling),L=h(ye,V.props),L.ref=Fa(A,ye,V),L.return=A,A=L;break e}a(A,ye);break}else s(A,ye);ye=ye.sibling}V.type===D?(L=Ls(V.props.children,A.mode,Z,V.key),L.return=A,A=L):(Z=Vu(V.type,V.key,V.props,null,A.mode,Z),Z.ref=Fa(A,L,V),Z.return=A,A=Z)}return _(A);case z:e:{for(ye=V.key;L!==null;){if(L.key===ye)if(L.tag===4&&L.stateNode.containerInfo===V.containerInfo&&L.stateNode.implementation===V.implementation){a(A,L.sibling),L=h(L,V.children||[]),L.return=A,A=L;break e}else{a(A,L);break}else s(A,L);L=L.sibling}L=Xd(V,A.mode,Z),L.return=A,A=L}return _(A);case ce:return ye=V._init,bt(A,L,ye(V._payload),Z)}if(Pn(V))return ae(A,L,V,Z);if(Q(V))return ue(A,L,V,Z);gu(A,V)}return typeof V=="string"&&V!==""||typeof V=="number"?(V=""+V,L!==null&&L.tag===6?(a(A,L.sibling),L=h(L,V),L.return=A,A=L):(a(A,L),L=Yd(V,A.mode,Z),L.return=A,A=L),_(A)):a(A,L)}return bt}var _o=Ig(!0),Vg=Ig(!1),yu=Bi(null),vu=null,So=null,nd=null;function rd(){nd=So=vu=null}function id(t){var s=yu.current;it(yu),t._currentValue=s}function sd(t,s,a){for(;t!==null;){var f=t.alternate;if((t.childLanes&s)!==s?(t.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),t===a)break;t=t.return}}function bo(t,s){vu=t,nd=So=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&s)!==0&&(Dn=!0),t.firstContext=null)}function yr(t){var s=t._currentValue;if(nd!==t)if(t={context:t,memoizedValue:s,next:null},So===null){if(vu===null)throw Error(n(308));So=t,vu.dependencies={lanes:0,firstContext:t}}else So=So.next=t;return s}var Es=null;function od(t){Es===null?Es=[t]:Es.push(t)}function Bg(t,s,a,f){var h=s.interleaved;return h===null?(a.next=a,od(s)):(a.next=h.next,h.next=a),s.interleaved=a,vi(t,f)}function vi(t,s){t.lanes|=s;var a=t.alternate;for(a!==null&&(a.lanes|=s),a=t,t=t.return;t!==null;)t.childLanes|=s,a=t.alternate,a!==null&&(a.childLanes|=s),a=t,t=t.return;return a.tag===3?a.stateNode:null}var Ui=!1;function ad(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Hg(t,s){t=t.updateQueue,s.updateQueue===t&&(s.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function xi(t,s){return{eventTime:t,lane:s,tag:0,payload:null,callback:null,next:null}}function $i(t,s,a){var f=t.updateQueue;if(f===null)return null;if(f=f.shared,(Be&2)!==0){var h=f.pending;return h===null?s.next=s:(s.next=h.next,h.next=s),f.pending=s,vi(t,a)}return h=f.interleaved,h===null?(s.next=s,od(f)):(s.next=h.next,h.next=s),f.interleaved=s,vi(t,a)}function xu(t,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,_f(t,a)}}function Wg(t,s){var a=t.updateQueue,f=t.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var h=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var _={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?h=g=_:g=g.next=_,a=a.next}while(a!==null);g===null?h=g=s:g=g.next=s}else h=g=s;a={baseState:f.baseState,firstBaseUpdate:h,lastBaseUpdate:g,shared:f.shared,effects:f.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=s:t.next=s,a.lastBaseUpdate=s}function wu(t,s,a,f){var h=t.updateQueue;Ui=!1;var g=h.firstBaseUpdate,_=h.lastBaseUpdate,T=h.shared.pending;if(T!==null){h.shared.pending=null;var N=T,B=N.next;N.next=null,_===null?g=B:_.next=B,_=N;var K=t.alternate;K!==null&&(K=K.updateQueue,T=K.lastBaseUpdate,T!==_&&(T===null?K.firstBaseUpdate=B:T.next=B,K.lastBaseUpdate=N))}if(g!==null){var q=h.baseState;_=0,K=B=N=null,T=g;do{var X=T.lane,re=T.eventTime;if((f&X)===X){K!==null&&(K=K.next={eventTime:re,lane:0,tag:T.tag,payload:T.payload,callback:T.callback,next:null});e:{var ae=t,ue=T;switch(X=s,re=a,ue.tag){case 1:if(ae=ue.payload,typeof ae=="function"){q=ae.call(re,q,X);break e}q=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=ue.payload,X=typeof ae=="function"?ae.call(re,q,X):ae,X==null)break e;q=E({},q,X);break e;case 2:Ui=!0}}T.callback!==null&&T.lane!==0&&(t.flags|=64,X=h.effects,X===null?h.effects=[T]:X.push(T))}else re={eventTime:re,lane:X,tag:T.tag,payload:T.payload,callback:T.callback,next:null},K===null?(B=K=re,N=q):K=K.next=re,_|=X;if(T=T.next,T===null){if(T=h.shared.pending,T===null)break;X=T,T=X.next,X.next=null,h.lastBaseUpdate=X,h.shared.pending=null}}while(!0);if(K===null&&(N=q),h.baseState=N,h.firstBaseUpdate=B,h.lastBaseUpdate=K,s=h.shared.interleaved,s!==null){h=s;do _|=h.lane,h=h.next;while(h!==s)}else g===null&&(h.shared.lanes=0);js|=_,t.lanes=_,t.memoizedState=q}}function Ug(t,s,a){if(t=s.effects,s.effects=null,t!==null)for(s=0;s<t.length;s++){var f=t[s],h=f.callback;if(h!==null){if(f.callback=null,f=a,typeof h!="function")throw Error(n(191,h));h.call(f)}}}var Na={},Jr=Bi(Na),Ma=Bi(Na),La=Bi(Na);function Cs(t){if(t===Na)throw Error(n(174));return t}function ld(t,s){switch(Je(La,s),Je(Ma,t),Je(Jr,Na),t=s.nodeType,t){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:tt(null,"");break;default:t=t===8?s.parentNode:s,s=t.namespaceURI||null,t=t.tagName,s=tt(s,t)}it(Jr),Je(Jr,s)}function ko(){it(Jr),it(Ma),it(La)}function $g(t){Cs(La.current);var s=Cs(Jr.current),a=tt(s,t.type);s!==a&&(Je(Ma,t),Je(Jr,a))}function ud(t){Ma.current===t&&(it(Jr),it(Ma))}var ut=Bi(0);function _u(t){for(var s=t;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var cd=[];function fd(){for(var t=0;t<cd.length;t++)cd[t]._workInProgressVersionPrimary=null;cd.length=0}var Su=P.ReactCurrentDispatcher,dd=P.ReactCurrentBatchConfig,Ps=0,ct=null,Lt=null,Ht=null,bu=!1,Da=!1,Ra=0,eS=0;function on(){throw Error(n(321))}function hd(t,s){if(s===null)return!1;for(var a=0;a<s.length&&a<t.length;a++)if(!Rr(t[a],s[a]))return!1;return!0}function pd(t,s,a,f,h,g){if(Ps=g,ct=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Su.current=t===null||t.memoizedState===null?iS:sS,t=a(f,h),Da){g=0;do{if(Da=!1,Ra=0,25<=g)throw Error(n(301));g+=1,Ht=Lt=null,s.updateQueue=null,Su.current=oS,t=a(f,h)}while(Da)}if(Su.current=Eu,s=Lt!==null&&Lt.next!==null,Ps=0,Ht=Lt=ct=null,bu=!1,s)throw Error(n(300));return t}function md(){var t=Ra!==0;return Ra=0,t}function ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ht===null?ct.memoizedState=Ht=t:Ht=Ht.next=t,Ht}function vr(){if(Lt===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=Lt.next;var s=Ht===null?ct.memoizedState:Ht.next;if(s!==null)Ht=s,Lt=t;else{if(t===null)throw Error(n(310));Lt=t,t={memoizedState:Lt.memoizedState,baseState:Lt.baseState,baseQueue:Lt.baseQueue,queue:Lt.queue,next:null},Ht===null?ct.memoizedState=Ht=t:Ht=Ht.next=t}return Ht}function Aa(t,s){return typeof s=="function"?s(t):s}function gd(t){var s=vr(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=Lt,h=f.baseQueue,g=a.pending;if(g!==null){if(h!==null){var _=h.next;h.next=g.next,g.next=_}f.baseQueue=h=g,a.pending=null}if(h!==null){g=h.next,f=f.baseState;var T=_=null,N=null,B=g;do{var K=B.lane;if((Ps&K)===K)N!==null&&(N=N.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),f=B.hasEagerState?B.eagerState:t(f,B.action);else{var q={lane:K,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};N===null?(T=N=q,_=f):N=N.next=q,ct.lanes|=K,js|=K}B=B.next}while(B!==null&&B!==g);N===null?_=f:N.next=T,Rr(f,s.memoizedState)||(Dn=!0),s.memoizedState=f,s.baseState=_,s.baseQueue=N,a.lastRenderedState=f}if(t=a.interleaved,t!==null){h=t;do g=h.lane,ct.lanes|=g,js|=g,h=h.next;while(h!==t)}else h===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function yd(t){var s=vr(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=a.dispatch,h=a.pending,g=s.memoizedState;if(h!==null){a.pending=null;var _=h=h.next;do g=t(g,_.action),_=_.next;while(_!==h);Rr(g,s.memoizedState)||(Dn=!0),s.memoizedState=g,s.baseQueue===null&&(s.baseState=g),a.lastRenderedState=g}return[g,f]}function Yg(){}function Xg(t,s){var a=ct,f=vr(),h=s(),g=!Rr(f.memoizedState,h);if(g&&(f.memoizedState=h,Dn=!0),f=f.queue,vd(qg.bind(null,a,f,t),[t]),f.getSnapshot!==s||g||Ht!==null&&Ht.memoizedState.tag&1){if(a.flags|=2048,Oa(9,Kg.bind(null,a,f,h,s),void 0,null),Wt===null)throw Error(n(349));(Ps&30)!==0||Gg(a,s,h)}return h}function Gg(t,s,a){t.flags|=16384,t={getSnapshot:s,value:a},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.stores=[t]):(a=s.stores,a===null?s.stores=[t]:a.push(t))}function Kg(t,s,a,f){s.value=a,s.getSnapshot=f,Qg(s)&&Zg(t)}function qg(t,s,a){return a(function(){Qg(s)&&Zg(t)})}function Qg(t){var s=t.getSnapshot;t=t.value;try{var a=s();return!Rr(t,a)}catch{return!0}}function Zg(t){var s=vi(t,1);s!==null&&Vr(s,t,1,-1)}function Jg(t){var s=ei();return typeof t=="function"&&(t=t()),s.memoizedState=s.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},s.queue=t,t=t.dispatch=rS.bind(null,ct,t),[s.memoizedState,t]}function Oa(t,s,a,f){return t={tag:t,create:s,destroy:a,deps:f,next:null},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.lastEffect=t.next=t):(a=s.lastEffect,a===null?s.lastEffect=t.next=t:(f=a.next,a.next=t,t.next=f,s.lastEffect=t)),t}function e0(){return vr().memoizedState}function ku(t,s,a,f){var h=ei();ct.flags|=t,h.memoizedState=Oa(1|s,a,void 0,f===void 0?null:f)}function Tu(t,s,a,f){var h=vr();f=f===void 0?null:f;var g=void 0;if(Lt!==null){var _=Lt.memoizedState;if(g=_.destroy,f!==null&&hd(f,_.deps)){h.memoizedState=Oa(s,a,g,f);return}}ct.flags|=t,h.memoizedState=Oa(1|s,a,g,f)}function t0(t,s){return ku(8390656,8,t,s)}function vd(t,s){return Tu(2048,8,t,s)}function n0(t,s){return Tu(4,2,t,s)}function r0(t,s){return Tu(4,4,t,s)}function i0(t,s){if(typeof s=="function")return t=t(),s(t),function(){s(null)};if(s!=null)return t=t(),s.current=t,function(){s.current=null}}function s0(t,s,a){return a=a!=null?a.concat([t]):null,Tu(4,4,i0.bind(null,s,t),a)}function xd(){}function o0(t,s){var a=vr();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&hd(s,f[1])?f[0]:(a.memoizedState=[t,s],t)}function a0(t,s){var a=vr();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&hd(s,f[1])?f[0]:(t=t(),a.memoizedState=[t,s],t)}function l0(t,s,a){return(Ps&21)===0?(t.baseState&&(t.baseState=!1,Dn=!0),t.memoizedState=a):(Rr(a,s)||(a=zm(),ct.lanes|=a,js|=a,t.baseState=!0),s)}function tS(t,s){var a=Ye;Ye=a!==0&&4>a?a:4,t(!0);var f=dd.transition;dd.transition={};try{t(!1),s()}finally{Ye=a,dd.transition=f}}function u0(){return vr().memoizedState}function nS(t,s,a){var f=Ki(t);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},c0(t))f0(s,a);else if(a=Bg(t,s,a,f),a!==null){var h=xn();Vr(a,t,f,h),d0(a,s,f)}}function rS(t,s,a){var f=Ki(t),h={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if(c0(t))f0(s,h);else{var g=t.alternate;if(t.lanes===0&&(g===null||g.lanes===0)&&(g=s.lastRenderedReducer,g!==null))try{var _=s.lastRenderedState,T=g(_,a);if(h.hasEagerState=!0,h.eagerState=T,Rr(T,_)){var N=s.interleaved;N===null?(h.next=h,od(s)):(h.next=N.next,N.next=h),s.interleaved=h;return}}catch{}finally{}a=Bg(t,s,h,f),a!==null&&(h=xn(),Vr(a,t,f,h),d0(a,s,f))}}function c0(t){var s=t.alternate;return t===ct||s!==null&&s===ct}function f0(t,s){Da=bu=!0;var a=t.pending;a===null?s.next=s:(s.next=a.next,a.next=s),t.pending=s}function d0(t,s,a){if((a&4194240)!==0){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,_f(t,a)}}var Eu={readContext:yr,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},iS={readContext:yr,useCallback:function(t,s){return ei().memoizedState=[t,s===void 0?null:s],t},useContext:yr,useEffect:t0,useImperativeHandle:function(t,s,a){return a=a!=null?a.concat([t]):null,ku(4194308,4,i0.bind(null,s,t),a)},useLayoutEffect:function(t,s){return ku(4194308,4,t,s)},useInsertionEffect:function(t,s){return ku(4,2,t,s)},useMemo:function(t,s){var a=ei();return s=s===void 0?null:s,t=t(),a.memoizedState=[t,s],t},useReducer:function(t,s,a){var f=ei();return s=a!==void 0?a(s):s,f.memoizedState=f.baseState=s,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},f.queue=t,t=t.dispatch=nS.bind(null,ct,t),[f.memoizedState,t]},useRef:function(t){var s=ei();return t={current:t},s.memoizedState=t},useState:Jg,useDebugValue:xd,useDeferredValue:function(t){return ei().memoizedState=t},useTransition:function(){var t=Jg(!1),s=t[0];return t=tS.bind(null,t[1]),ei().memoizedState=t,[s,t]},useMutableSource:function(){},useSyncExternalStore:function(t,s,a){var f=ct,h=ei();if(ot){if(a===void 0)throw Error(n(407));a=a()}else{if(a=s(),Wt===null)throw Error(n(349));(Ps&30)!==0||Gg(f,s,a)}h.memoizedState=a;var g={value:a,getSnapshot:s};return h.queue=g,t0(qg.bind(null,f,g,t),[t]),f.flags|=2048,Oa(9,Kg.bind(null,f,g,a,s),void 0,null),a},useId:function(){var t=ei(),s=Wt.identifierPrefix;if(ot){var a=yi,f=gi;a=(f&~(1<<32-Dr(f)-1)).toString(32)+a,s=":"+s+"R"+a,a=Ra++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=eS++,s=":"+s+"r"+a.toString(32)+":";return t.memoizedState=s},unstable_isNewReconciler:!1},sS={readContext:yr,useCallback:o0,useContext:yr,useEffect:vd,useImperativeHandle:s0,useInsertionEffect:n0,useLayoutEffect:r0,useMemo:a0,useReducer:gd,useRef:e0,useState:function(){return gd(Aa)},useDebugValue:xd,useDeferredValue:function(t){var s=vr();return l0(s,Lt.memoizedState,t)},useTransition:function(){var t=gd(Aa)[0],s=vr().memoizedState;return[t,s]},useMutableSource:Yg,useSyncExternalStore:Xg,useId:u0,unstable_isNewReconciler:!1},oS={readContext:yr,useCallback:o0,useContext:yr,useEffect:vd,useImperativeHandle:s0,useInsertionEffect:n0,useLayoutEffect:r0,useMemo:a0,useReducer:yd,useRef:e0,useState:function(){return yd(Aa)},useDebugValue:xd,useDeferredValue:function(t){var s=vr();return Lt===null?s.memoizedState=t:l0(s,Lt.memoizedState,t)},useTransition:function(){var t=yd(Aa)[0],s=vr().memoizedState;return[t,s]},useMutableSource:Yg,useSyncExternalStore:Xg,useId:u0,unstable_isNewReconciler:!1};function Or(t,s){if(t&&t.defaultProps){s=E({},s),t=t.defaultProps;for(var a in t)s[a]===void 0&&(s[a]=t[a]);return s}return s}function wd(t,s,a,f){s=t.memoizedState,a=a(f,s),a=a==null?s:E({},s,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Cu={isMounted:function(t){return(t=t._reactInternals)?Ie(t)===t:!1},enqueueSetState:function(t,s,a){t=t._reactInternals;var f=xn(),h=Ki(t),g=xi(f,h);g.payload=s,a!=null&&(g.callback=a),s=$i(t,g,h),s!==null&&(Vr(s,t,h,f),xu(s,t,h))},enqueueReplaceState:function(t,s,a){t=t._reactInternals;var f=xn(),h=Ki(t),g=xi(f,h);g.tag=1,g.payload=s,a!=null&&(g.callback=a),s=$i(t,g,h),s!==null&&(Vr(s,t,h,f),xu(s,t,h))},enqueueForceUpdate:function(t,s){t=t._reactInternals;var a=xn(),f=Ki(t),h=xi(a,f);h.tag=2,s!=null&&(h.callback=s),s=$i(t,h,f),s!==null&&(Vr(s,t,f,a),xu(s,t,f))}};function h0(t,s,a,f,h,g,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(f,g,_):s.prototype&&s.prototype.isPureReactComponent?!ba(a,f)||!ba(h,g):!0}function p0(t,s,a){var f=!1,h=Hi,g=s.contextType;return typeof g=="object"&&g!==null?g=yr(g):(h=Ln(s)?bs:sn.current,f=s.contextTypes,g=(f=f!=null)?yo(t,h):Hi),s=new s(a,g),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Cu,t.stateNode=s,s._reactInternals=t,f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=g),s}function m0(t,s,a,f){t=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,f),s.state!==t&&Cu.enqueueReplaceState(s,s.state,null)}function _d(t,s,a,f){var h=t.stateNode;h.props=a,h.state=t.memoizedState,h.refs={},ad(t);var g=s.contextType;typeof g=="object"&&g!==null?h.context=yr(g):(g=Ln(s)?bs:sn.current,h.context=yo(t,g)),h.state=t.memoizedState,g=s.getDerivedStateFromProps,typeof g=="function"&&(wd(t,s,g,a),h.state=t.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(s=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),s!==h.state&&Cu.enqueueReplaceState(h,h.state,null),wu(t,a,h,f),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function To(t,s){try{var a="",f=s;do a+=we(f),f=f.return;while(f);var h=a}catch(g){h=`
Error generating stack: `+g.message+`
`+g.stack}return{value:t,source:s,stack:h,digest:null}}function Sd(t,s,a){return{value:t,source:null,stack:a??null,digest:s??null}}function bd(t,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var aS=typeof WeakMap=="function"?WeakMap:Map;function g0(t,s,a){a=xi(-1,a),a.tag=3,a.payload={element:null};var f=s.value;return a.callback=function(){Du||(Du=!0,zd=f),bd(t,s)},a}function y0(t,s,a){a=xi(-1,a),a.tag=3;var f=t.type.getDerivedStateFromError;if(typeof f=="function"){var h=s.value;a.payload=function(){return f(h)},a.callback=function(){bd(t,s)}}var g=t.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){bd(t,s),typeof f!="function"&&(Xi===null?Xi=new Set([this]):Xi.add(this));var _=s.stack;this.componentDidCatch(s.value,{componentStack:_!==null?_:""})}),a}function v0(t,s,a){var f=t.pingCache;if(f===null){f=t.pingCache=new aS;var h=new Set;f.set(s,h)}else h=f.get(s),h===void 0&&(h=new Set,f.set(s,h));h.has(a)||(h.add(a),t=_S.bind(null,t,s,a),s.then(t,t))}function x0(t){do{var s;if((s=t.tag===13)&&(s=t.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return t;t=t.return}while(t!==null);return null}function w0(t,s,a,f,h){return(t.mode&1)===0?(t===s?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=xi(-1,1),s.tag=2,$i(a,s,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var lS=P.ReactCurrentOwner,Dn=!1;function vn(t,s,a,f){s.child=t===null?Vg(s,null,a,f):_o(s,t.child,a,f)}function _0(t,s,a,f,h){a=a.render;var g=s.ref;return bo(s,h),f=pd(t,s,a,f,g,h),a=md(),t!==null&&!Dn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,wi(t,s,h)):(ot&&a&&Qf(s),s.flags|=1,vn(t,s,f,h),s.child)}function S0(t,s,a,f,h){if(t===null){var g=a.type;return typeof g=="function"&&!$d(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=g,b0(t,s,g,f,h)):(t=Vu(a.type,null,f,s,s.mode,h),t.ref=s.ref,t.return=s,s.child=t)}if(g=t.child,(t.lanes&h)===0){var _=g.memoizedProps;if(a=a.compare,a=a!==null?a:ba,a(_,f)&&t.ref===s.ref)return wi(t,s,h)}return s.flags|=1,t=Qi(g,f),t.ref=s.ref,t.return=s,s.child=t}function b0(t,s,a,f,h){if(t!==null){var g=t.memoizedProps;if(ba(g,f)&&t.ref===s.ref)if(Dn=!1,s.pendingProps=f=g,(t.lanes&h)!==0)(t.flags&131072)!==0&&(Dn=!0);else return s.lanes=t.lanes,wi(t,s,h)}return kd(t,s,a,f,h)}function k0(t,s,a){var f=s.pendingProps,h=f.children,g=t!==null?t.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(Co,er),er|=a;else{if((a&1073741824)===0)return t=g!==null?g.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:t,cachePool:null,transitions:null},s.updateQueue=null,Je(Co,er),er|=t,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=g!==null?g.baseLanes:a,Je(Co,er),er|=f}else g!==null?(f=g.baseLanes|a,s.memoizedState=null):f=a,Je(Co,er),er|=f;return vn(t,s,h,a),s.child}function T0(t,s){var a=s.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function kd(t,s,a,f,h){var g=Ln(a)?bs:sn.current;return g=yo(s,g),bo(s,h),a=pd(t,s,a,f,g,h),f=md(),t!==null&&!Dn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,wi(t,s,h)):(ot&&f&&Qf(s),s.flags|=1,vn(t,s,a,h),s.child)}function E0(t,s,a,f,h){if(Ln(a)){var g=!0;fu(s)}else g=!1;if(bo(s,h),s.stateNode===null)ju(t,s),p0(s,a,f),_d(s,a,f,h),f=!0;else if(t===null){var _=s.stateNode,T=s.memoizedProps;_.props=T;var N=_.context,B=a.contextType;typeof B=="object"&&B!==null?B=yr(B):(B=Ln(a)?bs:sn.current,B=yo(s,B));var K=a.getDerivedStateFromProps,q=typeof K=="function"||typeof _.getSnapshotBeforeUpdate=="function";q||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(T!==f||N!==B)&&m0(s,_,f,B),Ui=!1;var X=s.memoizedState;_.state=X,wu(s,f,_,h),N=s.memoizedState,T!==f||X!==N||Mn.current||Ui?(typeof K=="function"&&(wd(s,a,K,f),N=s.memoizedState),(T=Ui||h0(s,a,T,f,X,N,B))?(q||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount()),typeof _.componentDidMount=="function"&&(s.flags|=4194308)):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=N),_.props=f,_.state=N,_.context=B,f=T):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{_=s.stateNode,Hg(t,s),T=s.memoizedProps,B=s.type===s.elementType?T:Or(s.type,T),_.props=B,q=s.pendingProps,X=_.context,N=a.contextType,typeof N=="object"&&N!==null?N=yr(N):(N=Ln(a)?bs:sn.current,N=yo(s,N));var re=a.getDerivedStateFromProps;(K=typeof re=="function"||typeof _.getSnapshotBeforeUpdate=="function")||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(T!==q||X!==N)&&m0(s,_,f,N),Ui=!1,X=s.memoizedState,_.state=X,wu(s,f,_,h);var ae=s.memoizedState;T!==q||X!==ae||Mn.current||Ui?(typeof re=="function"&&(wd(s,a,re,f),ae=s.memoizedState),(B=Ui||h0(s,a,B,f,X,ae,N)||!1)?(K||typeof _.UNSAFE_componentWillUpdate!="function"&&typeof _.componentWillUpdate!="function"||(typeof _.componentWillUpdate=="function"&&_.componentWillUpdate(f,ae,N),typeof _.UNSAFE_componentWillUpdate=="function"&&_.UNSAFE_componentWillUpdate(f,ae,N)),typeof _.componentDidUpdate=="function"&&(s.flags|=4),typeof _.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof _.componentDidUpdate!="function"||T===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||T===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=ae),_.props=f,_.state=ae,_.context=N,f=B):(typeof _.componentDidUpdate!="function"||T===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||T===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),f=!1)}return Td(t,s,a,f,g,h)}function Td(t,s,a,f,h,g){T0(t,s);var _=(s.flags&128)!==0;if(!f&&!_)return h&&Ng(s,a,!1),wi(t,s,g);f=s.stateNode,lS.current=s;var T=_&&typeof a.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,t!==null&&_?(s.child=_o(s,t.child,null,g),s.child=_o(s,null,T,g)):vn(t,s,T,g),s.memoizedState=f.state,h&&Ng(s,a,!0),s.child}function C0(t){var s=t.stateNode;s.pendingContext?jg(t,s.pendingContext,s.pendingContext!==s.context):s.context&&jg(t,s.context,!1),ld(t,s.containerInfo)}function P0(t,s,a,f,h){return wo(),td(h),s.flags|=256,vn(t,s,a,f),s.child}var Ed={dehydrated:null,treeContext:null,retryLane:0};function Cd(t){return{baseLanes:t,cachePool:null,transitions:null}}function j0(t,s,a){var f=s.pendingProps,h=ut.current,g=!1,_=(s.flags&128)!==0,T;if((T=_)||(T=t!==null&&t.memoizedState===null?!1:(h&2)!==0),T?(g=!0,s.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),Je(ut,h&1),t===null)return ed(s),t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((s.mode&1)===0?s.lanes=1:t.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(_=f.children,t=f.fallback,g?(f=s.mode,g=s.child,_={mode:"hidden",children:_},(f&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=_):g=Bu(_,f,0,null),t=Ls(t,f,a,null),g.return=s,t.return=s,g.sibling=t,s.child=g,s.child.memoizedState=Cd(a),s.memoizedState=Ed,t):Pd(s,_));if(h=t.memoizedState,h!==null&&(T=h.dehydrated,T!==null))return uS(t,s,_,f,T,h,a);if(g){g=f.fallback,_=s.mode,h=t.child,T=h.sibling;var N={mode:"hidden",children:f.children};return(_&1)===0&&s.child!==h?(f=s.child,f.childLanes=0,f.pendingProps=N,s.deletions=null):(f=Qi(h,N),f.subtreeFlags=h.subtreeFlags&14680064),T!==null?g=Qi(T,g):(g=Ls(g,_,a,null),g.flags|=2),g.return=s,f.return=s,f.sibling=g,s.child=f,f=g,g=s.child,_=t.child.memoizedState,_=_===null?Cd(a):{baseLanes:_.baseLanes|a,cachePool:null,transitions:_.transitions},g.memoizedState=_,g.childLanes=t.childLanes&~a,s.memoizedState=Ed,f}return g=t.child,t=g.sibling,f=Qi(g,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=a),f.return=s,f.sibling=null,t!==null&&(a=s.deletions,a===null?(s.deletions=[t],s.flags|=16):a.push(t)),s.child=f,s.memoizedState=null,f}function Pd(t,s){return s=Bu({mode:"visible",children:s},t.mode,0,null),s.return=t,t.child=s}function Pu(t,s,a,f){return f!==null&&td(f),_o(s,t.child,null,a),t=Pd(s,s.pendingProps.children),t.flags|=2,s.memoizedState=null,t}function uS(t,s,a,f,h,g,_){if(a)return s.flags&256?(s.flags&=-257,f=Sd(Error(n(422))),Pu(t,s,_,f)):s.memoizedState!==null?(s.child=t.child,s.flags|=128,null):(g=f.fallback,h=s.mode,f=Bu({mode:"visible",children:f.children},h,0,null),g=Ls(g,h,_,null),g.flags|=2,f.return=s,g.return=s,f.sibling=g,s.child=f,(s.mode&1)!==0&&_o(s,t.child,null,_),s.child.memoizedState=Cd(_),s.memoizedState=Ed,g);if((s.mode&1)===0)return Pu(t,s,_,null);if(h.data==="$!"){if(f=h.nextSibling&&h.nextSibling.dataset,f)var T=f.dgst;return f=T,g=Error(n(419)),f=Sd(g,f,void 0),Pu(t,s,_,f)}if(T=(_&t.childLanes)!==0,Dn||T){if(f=Wt,f!==null){switch(_&-_){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(f.suspendedLanes|_))!==0?0:h,h!==0&&h!==g.retryLane&&(g.retryLane=h,vi(t,h),Vr(f,t,h,-1))}return Ud(),f=Sd(Error(n(421))),Pu(t,s,_,f)}return h.data==="$?"?(s.flags|=128,s.child=t.child,s=SS.bind(null,t),h._reactRetry=s,null):(t=g.treeContext,Jn=Vi(h.nextSibling),Zn=s,ot=!0,Ar=null,t!==null&&(mr[gr++]=gi,mr[gr++]=yi,mr[gr++]=ks,gi=t.id,yi=t.overflow,ks=s),s=Pd(s,f.children),s.flags|=4096,s)}function F0(t,s,a){t.lanes|=s;var f=t.alternate;f!==null&&(f.lanes|=s),sd(t.return,s,a)}function jd(t,s,a,f,h){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:h}:(g.isBackwards=s,g.rendering=null,g.renderingStartTime=0,g.last=f,g.tail=a,g.tailMode=h)}function N0(t,s,a){var f=s.pendingProps,h=f.revealOrder,g=f.tail;if(vn(t,s,f.children,a),f=ut.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=s.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&F0(t,a,s);else if(t.tag===19)F0(t,a,s);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===s)break e;for(;t.sibling===null;){if(t.return===null||t.return===s)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}f&=1}if(Je(ut,f),(s.mode&1)===0)s.memoizedState=null;else switch(h){case"forwards":for(a=s.child,h=null;a!==null;)t=a.alternate,t!==null&&_u(t)===null&&(h=a),a=a.sibling;a=h,a===null?(h=s.child,s.child=null):(h=a.sibling,a.sibling=null),jd(s,!1,h,a,g);break;case"backwards":for(a=null,h=s.child,s.child=null;h!==null;){if(t=h.alternate,t!==null&&_u(t)===null){s.child=h;break}t=h.sibling,h.sibling=a,a=h,h=t}jd(s,!0,a,null,g);break;case"together":jd(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function ju(t,s){(s.mode&1)===0&&t!==null&&(t.alternate=null,s.alternate=null,s.flags|=2)}function wi(t,s,a){if(t!==null&&(s.dependencies=t.dependencies),js|=s.lanes,(a&s.childLanes)===0)return null;if(t!==null&&s.child!==t.child)throw Error(n(153));if(s.child!==null){for(t=s.child,a=Qi(t,t.pendingProps),s.child=a,a.return=s;t.sibling!==null;)t=t.sibling,a=a.sibling=Qi(t,t.pendingProps),a.return=s;a.sibling=null}return s.child}function cS(t,s,a){switch(s.tag){case 3:C0(s),wo();break;case 5:$g(s);break;case 1:Ln(s.type)&&fu(s);break;case 4:ld(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,h=s.memoizedProps.value;Je(yu,f._currentValue),f._currentValue=h;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Je(ut,ut.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?j0(t,s,a):(Je(ut,ut.current&1),t=wi(t,s,a),t!==null?t.sibling:null);Je(ut,ut.current&1);break;case 19:if(f=(a&s.childLanes)!==0,(t.flags&128)!==0){if(f)return N0(t,s,a);s.flags|=128}if(h=s.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Je(ut,ut.current),f)break;return null;case 22:case 23:return s.lanes=0,k0(t,s,a)}return wi(t,s,a)}var M0,Fd,L0,D0;M0=function(t,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Fd=function(){},L0=function(t,s,a,f){var h=t.memoizedProps;if(h!==f){t=s.stateNode,Cs(Jr.current);var g=null;switch(a){case"input":h=et(t,h),f=et(t,f),g=[];break;case"select":h=E({},h,{value:void 0}),f=E({},f,{value:void 0}),g=[];break;case"textarea":h=Gn(t,h),f=Gn(t,f),g=[];break;default:typeof h.onClick!="function"&&typeof f.onClick=="function"&&(t.onclick=lu)}Gr(a,f);var _;a=null;for(B in h)if(!f.hasOwnProperty(B)&&h.hasOwnProperty(B)&&h[B]!=null)if(B==="style"){var T=h[B];for(_ in T)T.hasOwnProperty(_)&&(a||(a={}),a[_]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(o.hasOwnProperty(B)?g||(g=[]):(g=g||[]).push(B,null));for(B in f){var N=f[B];if(T=h!=null?h[B]:void 0,f.hasOwnProperty(B)&&N!==T&&(N!=null||T!=null))if(B==="style")if(T){for(_ in T)!T.hasOwnProperty(_)||N&&N.hasOwnProperty(_)||(a||(a={}),a[_]="");for(_ in N)N.hasOwnProperty(_)&&T[_]!==N[_]&&(a||(a={}),a[_]=N[_])}else a||(g||(g=[]),g.push(B,a)),a=N;else B==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,T=T?T.__html:void 0,N!=null&&T!==N&&(g=g||[]).push(B,N)):B==="children"?typeof N!="string"&&typeof N!="number"||(g=g||[]).push(B,""+N):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(o.hasOwnProperty(B)?(N!=null&&B==="onScroll"&&rt("scroll",t),g||T===N||(g=[])):(g=g||[]).push(B,N))}a&&(g=g||[]).push("style",a);var B=g;(s.updateQueue=B)&&(s.flags|=4)}},D0=function(t,s,a,f){a!==f&&(s.flags|=4)};function za(t,s){if(!ot)switch(t.tailMode){case"hidden":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?s||t.tail===null?t.tail=null:t.tail.sibling=null:f.sibling=null}}function an(t){var s=t.alternate!==null&&t.alternate.child===t.child,a=0,f=0;if(s)for(var h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags&14680064,f|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags,f|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=f,t.childLanes=a,s}function fS(t,s,a){var f=s.pendingProps;switch(Zf(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(s),null;case 1:return Ln(s.type)&&cu(),an(s),null;case 3:return f=s.stateNode,ko(),it(Mn),it(sn),fd(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(t===null||t.child===null)&&(mu(s)?s.flags|=4:t===null||t.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Ar!==null&&(Bd(Ar),Ar=null))),Fd(t,s),an(s),null;case 5:ud(s);var h=Cs(La.current);if(a=s.type,t!==null&&s.stateNode!=null)L0(t,s,a,f,h),t.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(n(166));return an(s),null}if(t=Cs(Jr.current),mu(s)){f=s.stateNode,a=s.type;var g=s.memoizedProps;switch(f[Zr]=s,f[Pa]=g,t=(s.mode&1)!==0,a){case"dialog":rt("cancel",f),rt("close",f);break;case"iframe":case"object":case"embed":rt("load",f);break;case"video":case"audio":for(h=0;h<Ta.length;h++)rt(Ta[h],f);break;case"source":rt("error",f);break;case"img":case"image":case"link":rt("error",f),rt("load",f);break;case"details":rt("toggle",f);break;case"input":Kt(f,g),rt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!g.multiple},rt("invalid",f);break;case"textarea":jr(f,g),rt("invalid",f)}Gr(a,g),h=null;for(var _ in g)if(g.hasOwnProperty(_)){var T=g[_];_==="children"?typeof T=="string"?f.textContent!==T&&(g.suppressHydrationWarning!==!0&&au(f.textContent,T,t),h=["children",T]):typeof T=="number"&&f.textContent!==""+T&&(g.suppressHydrationWarning!==!0&&au(f.textContent,T,t),h=["children",""+T]):o.hasOwnProperty(_)&&T!=null&&_==="onScroll"&&rt("scroll",f)}switch(a){case"input":wt(f),nn(f,g,!0);break;case"textarea":wt(f),_t(f);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(f.onclick=lu)}f=h,s.updateQueue=f,f!==null&&(s.flags|=4)}else{_=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Fr(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=_.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof f.is=="string"?t=_.createElement(a,{is:f.is}):(t=_.createElement(a),a==="select"&&(_=t,f.multiple?_.multiple=!0:f.size&&(_.size=f.size))):t=_.createElementNS(t,a),t[Zr]=s,t[Pa]=f,M0(t,s,!1,!1),s.stateNode=t;e:{switch(_=hr(a,f),a){case"dialog":rt("cancel",t),rt("close",t),h=f;break;case"iframe":case"object":case"embed":rt("load",t),h=f;break;case"video":case"audio":for(h=0;h<Ta.length;h++)rt(Ta[h],t);h=f;break;case"source":rt("error",t),h=f;break;case"img":case"image":case"link":rt("error",t),rt("load",t),h=f;break;case"details":rt("toggle",t),h=f;break;case"input":Kt(t,f),h=et(t,f),rt("invalid",t);break;case"option":h=f;break;case"select":t._wrapperState={wasMultiple:!!f.multiple},h=E({},f,{value:void 0}),rt("invalid",t);break;case"textarea":jr(t,f),h=Gn(t,f),rt("invalid",t);break;default:h=f}Gr(a,h),T=h;for(g in T)if(T.hasOwnProperty(g)){var N=T[g];g==="style"?dr(t,N):g==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,N!=null&&pn(t,N)):g==="children"?typeof N=="string"?(a!=="textarea"||N!=="")&&mn(t,N):typeof N=="number"&&mn(t,""+N):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?N!=null&&g==="onScroll"&&rt("scroll",t):N!=null&&F(t,g,N,_))}switch(a){case"input":wt(t),nn(t,f,!1);break;case"textarea":wt(t),_t(t);break;case"option":f.value!=null&&t.setAttribute("value",""+Ce(f.value));break;case"select":t.multiple=!!f.multiple,g=f.value,g!=null?$e(t,!!f.multiple,g,!1):f.defaultValue!=null&&$e(t,!!f.multiple,f.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=lu)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return an(s),null;case 6:if(t&&s.stateNode!=null)D0(t,s,t.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(n(166));if(a=Cs(La.current),Cs(Jr.current),mu(s)){if(f=s.stateNode,a=s.memoizedProps,f[Zr]=s,(g=f.nodeValue!==a)&&(t=Zn,t!==null))switch(t.tag){case 3:au(f.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&au(f.nodeValue,a,(t.mode&1)!==0)}g&&(s.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[Zr]=s,s.stateNode=f}return an(s),null;case 13:if(it(ut),f=s.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ot&&Jn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Og(),wo(),s.flags|=98560,g=!1;else if(g=mu(s),f!==null&&f.dehydrated!==null){if(t===null){if(!g)throw Error(n(318));if(g=s.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(n(317));g[Zr]=s}else wo(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;an(s),g=!1}else Ar!==null&&(Bd(Ar),Ar=null),g=!0;if(!g)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(f=f!==null,f!==(t!==null&&t.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(t===null||(ut.current&1)!==0?Dt===0&&(Dt=3):Ud())),s.updateQueue!==null&&(s.flags|=4),an(s),null);case 4:return ko(),Fd(t,s),t===null&&Ea(s.stateNode.containerInfo),an(s),null;case 10:return id(s.type._context),an(s),null;case 17:return Ln(s.type)&&cu(),an(s),null;case 19:if(it(ut),g=s.memoizedState,g===null)return an(s),null;if(f=(s.flags&128)!==0,_=g.rendering,_===null)if(f)za(g,!1);else{if(Dt!==0||t!==null&&(t.flags&128)!==0)for(t=s.child;t!==null;){if(_=_u(t),_!==null){for(s.flags|=128,za(g,!1),f=_.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=a,a=s.child;a!==null;)g=a,t=f,g.flags&=14680066,_=g.alternate,_===null?(g.childLanes=0,g.lanes=t,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=_.childLanes,g.lanes=_.lanes,g.child=_.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=_.memoizedProps,g.memoizedState=_.memoizedState,g.updateQueue=_.updateQueue,g.type=_.type,t=_.dependencies,g.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Je(ut,ut.current&1|2),s.child}t=t.sibling}g.tail!==null&&Ae()>Po&&(s.flags|=128,f=!0,za(g,!1),s.lanes=4194304)}else{if(!f)if(t=_u(_),t!==null){if(s.flags|=128,f=!0,a=t.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),za(g,!0),g.tail===null&&g.tailMode==="hidden"&&!_.alternate&&!ot)return an(s),null}else 2*Ae()-g.renderingStartTime>Po&&a!==1073741824&&(s.flags|=128,f=!0,za(g,!1),s.lanes=4194304);g.isBackwards?(_.sibling=s.child,s.child=_):(a=g.last,a!==null?a.sibling=_:s.child=_,g.last=_)}return g.tail!==null?(s=g.tail,g.rendering=s,g.tail=s.sibling,g.renderingStartTime=Ae(),s.sibling=null,a=ut.current,Je(ut,f?a&1|2:a&1),s):(an(s),null);case 22:case 23:return Wd(),f=s.memoizedState!==null,t!==null&&t.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(er&1073741824)!==0&&(an(s),s.subtreeFlags&6&&(s.flags|=8192)):an(s),null;case 24:return null;case 25:return null}throw Error(n(156,s.tag))}function dS(t,s){switch(Zf(s),s.tag){case 1:return Ln(s.type)&&cu(),t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 3:return ko(),it(Mn),it(sn),fd(),t=s.flags,(t&65536)!==0&&(t&128)===0?(s.flags=t&-65537|128,s):null;case 5:return ud(s),null;case 13:if(it(ut),t=s.memoizedState,t!==null&&t.dehydrated!==null){if(s.alternate===null)throw Error(n(340));wo()}return t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 19:return it(ut),null;case 4:return ko(),null;case 10:return id(s.type._context),null;case 22:case 23:return Wd(),null;case 24:return null;default:return null}}var Fu=!1,ln=!1,hS=typeof WeakSet=="function"?WeakSet:Set,ie=null;function Eo(t,s){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){gt(t,s,f)}else a.current=null}function Nd(t,s,a){try{a()}catch(f){gt(t,s,f)}}var R0=!1;function pS(t,s){if(Wf=ql,t=hg(),Rf(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var h=f.anchorOffset,g=f.focusNode;f=f.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var _=0,T=-1,N=-1,B=0,K=0,q=t,X=null;t:for(;;){for(var re;q!==a||h!==0&&q.nodeType!==3||(T=_+h),q!==g||f!==0&&q.nodeType!==3||(N=_+f),q.nodeType===3&&(_+=q.nodeValue.length),(re=q.firstChild)!==null;)X=q,q=re;for(;;){if(q===t)break t;if(X===a&&++B===h&&(T=_),X===g&&++K===f&&(N=_),(re=q.nextSibling)!==null)break;q=X,X=q.parentNode}q=re}a=T===-1||N===-1?null:{start:T,end:N}}else a=null}a=a||{start:0,end:0}}else a=null;for(Uf={focusedElem:t,selectionRange:a},ql=!1,ie=s;ie!==null;)if(s=ie,t=s.child,(s.subtreeFlags&1028)!==0&&t!==null)t.return=s,ie=t;else for(;ie!==null;){s=ie;try{var ae=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(ae!==null){var ue=ae.memoizedProps,bt=ae.memoizedState,A=s.stateNode,L=A.getSnapshotBeforeUpdate(s.elementType===s.type?ue:Or(s.type,ue),bt);A.__reactInternalSnapshotBeforeUpdate=L}break;case 3:var V=s.stateNode.containerInfo;V.nodeType===1?V.textContent="":V.nodeType===9&&V.documentElement&&V.removeChild(V.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Z){gt(s,s.return,Z)}if(t=s.sibling,t!==null){t.return=s.return,ie=t;break}ie=s.return}return ae=R0,R0=!1,ae}function Ia(t,s,a){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var h=f=f.next;do{if((h.tag&t)===t){var g=h.destroy;h.destroy=void 0,g!==void 0&&Nd(s,a,g)}h=h.next}while(h!==f)}}function Nu(t,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&t)===t){var f=a.create;a.destroy=f()}a=a.next}while(a!==s)}}function Md(t){var s=t.ref;if(s!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof s=="function"?s(t):s.current=t}}function A0(t){var s=t.alternate;s!==null&&(t.alternate=null,A0(s)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(s=t.stateNode,s!==null&&(delete s[Zr],delete s[Pa],delete s[Gf],delete s[q2],delete s[Q2])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function O0(t){return t.tag===5||t.tag===3||t.tag===4}function z0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||O0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ld(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(t,s):a.insertBefore(t,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(t,a)):(s=a,s.appendChild(t)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=lu));else if(f!==4&&(t=t.child,t!==null))for(Ld(t,s,a),t=t.sibling;t!==null;)Ld(t,s,a),t=t.sibling}function Dd(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.insertBefore(t,s):a.appendChild(t);else if(f!==4&&(t=t.child,t!==null))for(Dd(t,s,a),t=t.sibling;t!==null;)Dd(t,s,a),t=t.sibling}var qt=null,zr=!1;function Yi(t,s,a){for(a=a.child;a!==null;)I0(t,s,a),a=a.sibling}function I0(t,s,a){if(yn&&typeof yn.onCommitFiberUnmount=="function")try{yn.onCommitFiberUnmount(qr,a)}catch{}switch(a.tag){case 5:ln||Eo(a,s);case 6:var f=qt,h=zr;qt=null,Yi(t,s,a),qt=f,zr=h,qt!==null&&(zr?(t=qt,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):qt.removeChild(a.stateNode));break;case 18:qt!==null&&(zr?(t=qt,a=a.stateNode,t.nodeType===8?Xf(t.parentNode,a):t.nodeType===1&&Xf(t,a),ya(t)):Xf(qt,a.stateNode));break;case 4:f=qt,h=zr,qt=a.stateNode.containerInfo,zr=!0,Yi(t,s,a),qt=f,zr=h;break;case 0:case 11:case 14:case 15:if(!ln&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){h=f=f.next;do{var g=h,_=g.destroy;g=g.tag,_!==void 0&&((g&2)!==0||(g&4)!==0)&&Nd(a,s,_),h=h.next}while(h!==f)}Yi(t,s,a);break;case 1:if(!ln&&(Eo(a,s),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(T){gt(a,s,T)}Yi(t,s,a);break;case 21:Yi(t,s,a);break;case 22:a.mode&1?(ln=(f=ln)||a.memoizedState!==null,Yi(t,s,a),ln=f):Yi(t,s,a);break;default:Yi(t,s,a)}}function V0(t){var s=t.updateQueue;if(s!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new hS),s.forEach(function(f){var h=bS.bind(null,t,f);a.has(f)||(a.add(f),f.then(h,h))})}}function Ir(t,s){var a=s.deletions;if(a!==null)for(var f=0;f<a.length;f++){var h=a[f];try{var g=t,_=s,T=_;e:for(;T!==null;){switch(T.tag){case 5:qt=T.stateNode,zr=!1;break e;case 3:qt=T.stateNode.containerInfo,zr=!0;break e;case 4:qt=T.stateNode.containerInfo,zr=!0;break e}T=T.return}if(qt===null)throw Error(n(160));I0(g,_,h),qt=null,zr=!1;var N=h.alternate;N!==null&&(N.return=null),h.return=null}catch(B){gt(h,s,B)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)B0(s,t),s=s.sibling}function B0(t,s){var a=t.alternate,f=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ir(s,t),ti(t),f&4){try{Ia(3,t,t.return),Nu(3,t)}catch(ue){gt(t,t.return,ue)}try{Ia(5,t,t.return)}catch(ue){gt(t,t.return,ue)}}break;case 1:Ir(s,t),ti(t),f&512&&a!==null&&Eo(a,a.return);break;case 5:if(Ir(s,t),ti(t),f&512&&a!==null&&Eo(a,a.return),t.flags&32){var h=t.stateNode;try{mn(h,"")}catch(ue){gt(t,t.return,ue)}}if(f&4&&(h=t.stateNode,h!=null)){var g=t.memoizedProps,_=a!==null?a.memoizedProps:g,T=t.type,N=t.updateQueue;if(t.updateQueue=null,N!==null)try{T==="input"&&g.type==="radio"&&g.name!=null&&tn(h,g),hr(T,_);var B=hr(T,g);for(_=0;_<N.length;_+=2){var K=N[_],q=N[_+1];K==="style"?dr(h,q):K==="dangerouslySetInnerHTML"?pn(h,q):K==="children"?mn(h,q):F(h,K,q,B)}switch(T){case"input":W(h,g);break;case"textarea":Xr(h,g);break;case"select":var X=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!g.multiple;var re=g.value;re!=null?$e(h,!!g.multiple,re,!1):X!==!!g.multiple&&(g.defaultValue!=null?$e(h,!!g.multiple,g.defaultValue,!0):$e(h,!!g.multiple,g.multiple?[]:"",!1))}h[Pa]=g}catch(ue){gt(t,t.return,ue)}}break;case 6:if(Ir(s,t),ti(t),f&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,g=t.memoizedProps;try{h.nodeValue=g}catch(ue){gt(t,t.return,ue)}}break;case 3:if(Ir(s,t),ti(t),f&4&&a!==null&&a.memoizedState.isDehydrated)try{ya(s.containerInfo)}catch(ue){gt(t,t.return,ue)}break;case 4:Ir(s,t),ti(t);break;case 13:Ir(s,t),ti(t),h=t.child,h.flags&8192&&(g=h.memoizedState!==null,h.stateNode.isHidden=g,!g||h.alternate!==null&&h.alternate.memoizedState!==null||(Od=Ae())),f&4&&V0(t);break;case 22:if(K=a!==null&&a.memoizedState!==null,t.mode&1?(ln=(B=ln)||K,Ir(s,t),ln=B):Ir(s,t),ti(t),f&8192){if(B=t.memoizedState!==null,(t.stateNode.isHidden=B)&&!K&&(t.mode&1)!==0)for(ie=t,K=t.child;K!==null;){for(q=ie=K;ie!==null;){switch(X=ie,re=X.child,X.tag){case 0:case 11:case 14:case 15:Ia(4,X,X.return);break;case 1:Eo(X,X.return);var ae=X.stateNode;if(typeof ae.componentWillUnmount=="function"){f=X,a=X.return;try{s=f,ae.props=s.memoizedProps,ae.state=s.memoizedState,ae.componentWillUnmount()}catch(ue){gt(f,a,ue)}}break;case 5:Eo(X,X.return);break;case 22:if(X.memoizedState!==null){U0(q);continue}}re!==null?(re.return=X,ie=re):U0(q)}K=K.sibling}e:for(K=null,q=t;;){if(q.tag===5){if(K===null){K=q;try{h=q.stateNode,B?(g=h.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(T=q.stateNode,N=q.memoizedProps.style,_=N!=null&&N.hasOwnProperty("display")?N.display:null,T.style.display=xs("display",_))}catch(ue){gt(t,t.return,ue)}}}else if(q.tag===6){if(K===null)try{q.stateNode.nodeValue=B?"":q.memoizedProps}catch(ue){gt(t,t.return,ue)}}else if((q.tag!==22&&q.tag!==23||q.memoizedState===null||q===t)&&q.child!==null){q.child.return=q,q=q.child;continue}if(q===t)break e;for(;q.sibling===null;){if(q.return===null||q.return===t)break e;K===q&&(K=null),q=q.return}K===q&&(K=null),q.sibling.return=q.return,q=q.sibling}}break;case 19:Ir(s,t),ti(t),f&4&&V0(t);break;case 21:break;default:Ir(s,t),ti(t)}}function ti(t){var s=t.flags;if(s&2){try{e:{for(var a=t.return;a!==null;){if(O0(a)){var f=a;break e}a=a.return}throw Error(n(160))}switch(f.tag){case 5:var h=f.stateNode;f.flags&32&&(mn(h,""),f.flags&=-33);var g=z0(t);Dd(t,g,h);break;case 3:case 4:var _=f.stateNode.containerInfo,T=z0(t);Ld(t,T,_);break;default:throw Error(n(161))}}catch(N){gt(t,t.return,N)}t.flags&=-3}s&4096&&(t.flags&=-4097)}function mS(t,s,a){ie=t,H0(t)}function H0(t,s,a){for(var f=(t.mode&1)!==0;ie!==null;){var h=ie,g=h.child;if(h.tag===22&&f){var _=h.memoizedState!==null||Fu;if(!_){var T=h.alternate,N=T!==null&&T.memoizedState!==null||ln;T=Fu;var B=ln;if(Fu=_,(ln=N)&&!B)for(ie=h;ie!==null;)_=ie,N=_.child,_.tag===22&&_.memoizedState!==null?$0(h):N!==null?(N.return=_,ie=N):$0(h);for(;g!==null;)ie=g,H0(g),g=g.sibling;ie=h,Fu=T,ln=B}W0(t)}else(h.subtreeFlags&8772)!==0&&g!==null?(g.return=h,ie=g):W0(t)}}function W0(t){for(;ie!==null;){var s=ie;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:ln||Nu(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!ln)if(a===null)f.componentDidMount();else{var h=s.elementType===s.type?a.memoizedProps:Or(s.type,a.memoizedProps);f.componentDidUpdate(h,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var g=s.updateQueue;g!==null&&Ug(s,g,f);break;case 3:var _=s.updateQueue;if(_!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}Ug(s,_,a)}break;case 5:var T=s.stateNode;if(a===null&&s.flags&4){a=T;var N=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":N.autoFocus&&a.focus();break;case"img":N.src&&(a.src=N.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var B=s.alternate;if(B!==null){var K=B.memoizedState;if(K!==null){var q=K.dehydrated;q!==null&&ya(q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}ln||s.flags&512&&Md(s)}catch(X){gt(s,s.return,X)}}if(s===t){ie=null;break}if(a=s.sibling,a!==null){a.return=s.return,ie=a;break}ie=s.return}}function U0(t){for(;ie!==null;){var s=ie;if(s===t){ie=null;break}var a=s.sibling;if(a!==null){a.return=s.return,ie=a;break}ie=s.return}}function $0(t){for(;ie!==null;){var s=ie;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Nu(4,s)}catch(N){gt(s,a,N)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var h=s.return;try{f.componentDidMount()}catch(N){gt(s,h,N)}}var g=s.return;try{Md(s)}catch(N){gt(s,g,N)}break;case 5:var _=s.return;try{Md(s)}catch(N){gt(s,_,N)}}}catch(N){gt(s,s.return,N)}if(s===t){ie=null;break}var T=s.sibling;if(T!==null){T.return=s.return,ie=T;break}ie=s.return}}var gS=Math.ceil,Mu=P.ReactCurrentDispatcher,Rd=P.ReactCurrentOwner,xr=P.ReactCurrentBatchConfig,Be=0,Wt=null,Pt=null,Qt=0,er=0,Co=Bi(0),Dt=0,Va=null,js=0,Lu=0,Ad=0,Ba=null,Rn=null,Od=0,Po=1/0,_i=null,Du=!1,zd=null,Xi=null,Ru=!1,Gi=null,Au=0,Ha=0,Id=null,Ou=-1,zu=0;function xn(){return(Be&6)!==0?Ae():Ou!==-1?Ou:Ou=Ae()}function Ki(t){return(t.mode&1)===0?1:(Be&2)!==0&&Qt!==0?Qt&-Qt:J2.transition!==null?(zu===0&&(zu=zm()),zu):(t=Ye,t!==0||(t=window.event,t=t===void 0?16:Xm(t.type)),t)}function Vr(t,s,a,f){if(50<Ha)throw Ha=0,Id=null,Error(n(185));da(t,a,f),((Be&2)===0||t!==Wt)&&(t===Wt&&((Be&2)===0&&(Lu|=a),Dt===4&&qi(t,Qt)),An(t,f),a===1&&Be===0&&(s.mode&1)===0&&(Po=Ae()+500,du&&Wi()))}function An(t,s){var a=t.callbackNode;J_(t,s);var f=Xl(t,t===Wt?Qt:0);if(f===0)a!==null&&Mt(a),t.callbackNode=null,t.callbackPriority=0;else if(s=f&-f,t.callbackPriority!==s){if(a!=null&&Mt(a),s===1)t.tag===0?Z2(X0.bind(null,t)):Mg(X0.bind(null,t)),G2(function(){(Be&6)===0&&Wi()}),a=null;else{switch(Im(f)){case 1:a=Nn;break;case 4:a=oo;break;case 16:a=ws;break;case 536870912:a=qn;break;default:a=ws}a=ty(a,Y0.bind(null,t))}t.callbackPriority=s,t.callbackNode=a}}function Y0(t,s){if(Ou=-1,zu=0,(Be&6)!==0)throw Error(n(327));var a=t.callbackNode;if(jo()&&t.callbackNode!==a)return null;var f=Xl(t,t===Wt?Qt:0);if(f===0)return null;if((f&30)!==0||(f&t.expiredLanes)!==0||s)s=Iu(t,f);else{s=f;var h=Be;Be|=2;var g=K0();(Wt!==t||Qt!==s)&&(_i=null,Po=Ae()+500,Ns(t,s));do try{xS();break}catch(T){G0(t,T)}while(!0);rd(),Mu.current=g,Be=h,Pt!==null?s=0:(Wt=null,Qt=0,s=Dt)}if(s!==0){if(s===2&&(h=xf(t),h!==0&&(f=h,s=Vd(t,h))),s===1)throw a=Va,Ns(t,0),qi(t,f),An(t,Ae()),a;if(s===6)qi(t,f);else{if(h=t.current.alternate,(f&30)===0&&!yS(h)&&(s=Iu(t,f),s===2&&(g=xf(t),g!==0&&(f=g,s=Vd(t,g))),s===1))throw a=Va,Ns(t,0),qi(t,f),An(t,Ae()),a;switch(t.finishedWork=h,t.finishedLanes=f,s){case 0:case 1:throw Error(n(345));case 2:Ms(t,Rn,_i);break;case 3:if(qi(t,f),(f&130023424)===f&&(s=Od+500-Ae(),10<s)){if(Xl(t,0)!==0)break;if(h=t.suspendedLanes,(h&f)!==f){xn(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=Yf(Ms.bind(null,t,Rn,_i),s);break}Ms(t,Rn,_i);break;case 4:if(qi(t,f),(f&4194240)===f)break;for(s=t.eventTimes,h=-1;0<f;){var _=31-Dr(f);g=1<<_,_=s[_],_>h&&(h=_),f&=~g}if(f=h,f=Ae()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*gS(f/1960))-f,10<f){t.timeoutHandle=Yf(Ms.bind(null,t,Rn,_i),f);break}Ms(t,Rn,_i);break;case 5:Ms(t,Rn,_i);break;default:throw Error(n(329))}}}return An(t,Ae()),t.callbackNode===a?Y0.bind(null,t):null}function Vd(t,s){var a=Ba;return t.current.memoizedState.isDehydrated&&(Ns(t,s).flags|=256),t=Iu(t,s),t!==2&&(s=Rn,Rn=a,s!==null&&Bd(s)),t}function Bd(t){Rn===null?Rn=t:Rn.push.apply(Rn,t)}function yS(t){for(var s=t;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var h=a[f],g=h.getSnapshot;h=h.value;try{if(!Rr(g(),h))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function qi(t,s){for(s&=~Ad,s&=~Lu,t.suspendedLanes|=s,t.pingedLanes&=~s,t=t.expirationTimes;0<s;){var a=31-Dr(s),f=1<<a;t[a]=-1,s&=~f}}function X0(t){if((Be&6)!==0)throw Error(n(327));jo();var s=Xl(t,0);if((s&1)===0)return An(t,Ae()),null;var a=Iu(t,s);if(t.tag!==0&&a===2){var f=xf(t);f!==0&&(s=f,a=Vd(t,f))}if(a===1)throw a=Va,Ns(t,0),qi(t,s),An(t,Ae()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=s,Ms(t,Rn,_i),An(t,Ae()),null}function Hd(t,s){var a=Be;Be|=1;try{return t(s)}finally{Be=a,Be===0&&(Po=Ae()+500,du&&Wi())}}function Fs(t){Gi!==null&&Gi.tag===0&&(Be&6)===0&&jo();var s=Be;Be|=1;var a=xr.transition,f=Ye;try{if(xr.transition=null,Ye=1,t)return t()}finally{Ye=f,xr.transition=a,Be=s,(Be&6)===0&&Wi()}}function Wd(){er=Co.current,it(Co)}function Ns(t,s){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,X2(a)),Pt!==null)for(a=Pt.return;a!==null;){var f=a;switch(Zf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&cu();break;case 3:ko(),it(Mn),it(sn),fd();break;case 5:ud(f);break;case 4:ko();break;case 13:it(ut);break;case 19:it(ut);break;case 10:id(f.type._context);break;case 22:case 23:Wd()}a=a.return}if(Wt=t,Pt=t=Qi(t.current,null),Qt=er=s,Dt=0,Va=null,Ad=Lu=js=0,Rn=Ba=null,Es!==null){for(s=0;s<Es.length;s++)if(a=Es[s],f=a.interleaved,f!==null){a.interleaved=null;var h=f.next,g=a.pending;if(g!==null){var _=g.next;g.next=h,f.next=_}a.pending=f}Es=null}return t}function G0(t,s){do{var a=Pt;try{if(rd(),Su.current=Eu,bu){for(var f=ct.memoizedState;f!==null;){var h=f.queue;h!==null&&(h.pending=null),f=f.next}bu=!1}if(Ps=0,Ht=Lt=ct=null,Da=!1,Ra=0,Rd.current=null,a===null||a.return===null){Dt=1,Va=s,Pt=null;break}e:{var g=t,_=a.return,T=a,N=s;if(s=Qt,T.flags|=32768,N!==null&&typeof N=="object"&&typeof N.then=="function"){var B=N,K=T,q=K.tag;if((K.mode&1)===0&&(q===0||q===11||q===15)){var X=K.alternate;X?(K.updateQueue=X.updateQueue,K.memoizedState=X.memoizedState,K.lanes=X.lanes):(K.updateQueue=null,K.memoizedState=null)}var re=x0(_);if(re!==null){re.flags&=-257,w0(re,_,T,g,s),re.mode&1&&v0(g,B,s),s=re,N=B;var ae=s.updateQueue;if(ae===null){var ue=new Set;ue.add(N),s.updateQueue=ue}else ae.add(N);break e}else{if((s&1)===0){v0(g,B,s),Ud();break e}N=Error(n(426))}}else if(ot&&T.mode&1){var bt=x0(_);if(bt!==null){(bt.flags&65536)===0&&(bt.flags|=256),w0(bt,_,T,g,s),td(To(N,T));break e}}g=N=To(N,T),Dt!==4&&(Dt=2),Ba===null?Ba=[g]:Ba.push(g),g=_;do{switch(g.tag){case 3:g.flags|=65536,s&=-s,g.lanes|=s;var A=g0(g,N,s);Wg(g,A);break e;case 1:T=N;var L=g.type,V=g.stateNode;if((g.flags&128)===0&&(typeof L.getDerivedStateFromError=="function"||V!==null&&typeof V.componentDidCatch=="function"&&(Xi===null||!Xi.has(V)))){g.flags|=65536,s&=-s,g.lanes|=s;var Z=y0(g,T,s);Wg(g,Z);break e}}g=g.return}while(g!==null)}Q0(a)}catch(de){s=de,Pt===a&&a!==null&&(Pt=a=a.return);continue}break}while(!0)}function K0(){var t=Mu.current;return Mu.current=Eu,t===null?Eu:t}function Ud(){(Dt===0||Dt===3||Dt===2)&&(Dt=4),Wt===null||(js&268435455)===0&&(Lu&268435455)===0||qi(Wt,Qt)}function Iu(t,s){var a=Be;Be|=2;var f=K0();(Wt!==t||Qt!==s)&&(_i=null,Ns(t,s));do try{vS();break}catch(h){G0(t,h)}while(!0);if(rd(),Be=a,Mu.current=f,Pt!==null)throw Error(n(261));return Wt=null,Qt=0,Dt}function vS(){for(;Pt!==null;)q0(Pt)}function xS(){for(;Pt!==null&&!hi();)q0(Pt)}function q0(t){var s=ey(t.alternate,t,er);t.memoizedProps=t.pendingProps,s===null?Q0(t):Pt=s,Rd.current=null}function Q0(t){var s=t;do{var a=s.alternate;if(t=s.return,(s.flags&32768)===0){if(a=fS(a,s,er),a!==null){Pt=a;return}}else{if(a=dS(a,s),a!==null){a.flags&=32767,Pt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Dt=6,Pt=null;return}}if(s=s.sibling,s!==null){Pt=s;return}Pt=s=t}while(s!==null);Dt===0&&(Dt=5)}function Ms(t,s,a){var f=Ye,h=xr.transition;try{xr.transition=null,Ye=1,wS(t,s,a,f)}finally{xr.transition=h,Ye=f}return null}function wS(t,s,a,f){do jo();while(Gi!==null);if((Be&6)!==0)throw Error(n(327));a=t.finishedWork;var h=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var g=a.lanes|a.childLanes;if(e2(t,g),t===Wt&&(Pt=Wt=null,Qt=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ru||(Ru=!0,ty(ws,function(){return jo(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=xr.transition,xr.transition=null;var _=Ye;Ye=1;var T=Be;Be|=4,Rd.current=null,pS(t,a),B0(a,t),V2(Uf),ql=!!Wf,Uf=Wf=null,t.current=a,mS(a),so(),Be=T,Ye=_,xr.transition=g}else t.current=a;if(Ru&&(Ru=!1,Gi=t,Au=h),g=t.pendingLanes,g===0&&(Xi=null),Qr(a.stateNode),An(t,Ae()),s!==null)for(f=t.onRecoverableError,a=0;a<s.length;a++)h=s[a],f(h.value,{componentStack:h.stack,digest:h.digest});if(Du)throw Du=!1,t=zd,zd=null,t;return(Au&1)!==0&&t.tag!==0&&jo(),g=t.pendingLanes,(g&1)!==0?t===Id?Ha++:(Ha=0,Id=t):Ha=0,Wi(),null}function jo(){if(Gi!==null){var t=Im(Au),s=xr.transition,a=Ye;try{if(xr.transition=null,Ye=16>t?16:t,Gi===null)var f=!1;else{if(t=Gi,Gi=null,Au=0,(Be&6)!==0)throw Error(n(331));var h=Be;for(Be|=4,ie=t.current;ie!==null;){var g=ie,_=g.child;if((ie.flags&16)!==0){var T=g.deletions;if(T!==null){for(var N=0;N<T.length;N++){var B=T[N];for(ie=B;ie!==null;){var K=ie;switch(K.tag){case 0:case 11:case 15:Ia(8,K,g)}var q=K.child;if(q!==null)q.return=K,ie=q;else for(;ie!==null;){K=ie;var X=K.sibling,re=K.return;if(A0(K),K===B){ie=null;break}if(X!==null){X.return=re,ie=X;break}ie=re}}}var ae=g.alternate;if(ae!==null){var ue=ae.child;if(ue!==null){ae.child=null;do{var bt=ue.sibling;ue.sibling=null,ue=bt}while(ue!==null)}}ie=g}}if((g.subtreeFlags&2064)!==0&&_!==null)_.return=g,ie=_;else e:for(;ie!==null;){if(g=ie,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Ia(9,g,g.return)}var A=g.sibling;if(A!==null){A.return=g.return,ie=A;break e}ie=g.return}}var L=t.current;for(ie=L;ie!==null;){_=ie;var V=_.child;if((_.subtreeFlags&2064)!==0&&V!==null)V.return=_,ie=V;else e:for(_=L;ie!==null;){if(T=ie,(T.flags&2048)!==0)try{switch(T.tag){case 0:case 11:case 15:Nu(9,T)}}catch(de){gt(T,T.return,de)}if(T===_){ie=null;break e}var Z=T.sibling;if(Z!==null){Z.return=T.return,ie=Z;break e}ie=T.return}}if(Be=h,Wi(),yn&&typeof yn.onPostCommitFiberRoot=="function")try{yn.onPostCommitFiberRoot(qr,t)}catch{}f=!0}return f}finally{Ye=a,xr.transition=s}}return!1}function Z0(t,s,a){s=To(a,s),s=g0(t,s,1),t=$i(t,s,1),s=xn(),t!==null&&(da(t,1,s),An(t,s))}function gt(t,s,a){if(t.tag===3)Z0(t,t,a);else for(;s!==null;){if(s.tag===3){Z0(s,t,a);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Xi===null||!Xi.has(f))){t=To(a,t),t=y0(s,t,1),s=$i(s,t,1),t=xn(),s!==null&&(da(s,1,t),An(s,t));break}}s=s.return}}function _S(t,s,a){var f=t.pingCache;f!==null&&f.delete(s),s=xn(),t.pingedLanes|=t.suspendedLanes&a,Wt===t&&(Qt&a)===a&&(Dt===4||Dt===3&&(Qt&130023424)===Qt&&500>Ae()-Od?Ns(t,0):Ad|=a),An(t,s)}function J0(t,s){s===0&&((t.mode&1)===0?s=1:(s=Yl,Yl<<=1,(Yl&130023424)===0&&(Yl=4194304)));var a=xn();t=vi(t,s),t!==null&&(da(t,s,a),An(t,a))}function SS(t){var s=t.memoizedState,a=0;s!==null&&(a=s.retryLane),J0(t,a)}function bS(t,s){var a=0;switch(t.tag){case 13:var f=t.stateNode,h=t.memoizedState;h!==null&&(a=h.retryLane);break;case 19:f=t.stateNode;break;default:throw Error(n(314))}f!==null&&f.delete(s),J0(t,a)}var ey;ey=function(t,s,a){if(t!==null)if(t.memoizedProps!==s.pendingProps||Mn.current)Dn=!0;else{if((t.lanes&a)===0&&(s.flags&128)===0)return Dn=!1,cS(t,s,a);Dn=(t.flags&131072)!==0}else Dn=!1,ot&&(s.flags&1048576)!==0&&Lg(s,pu,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;ju(t,s),t=s.pendingProps;var h=yo(s,sn.current);bo(s,a),h=pd(null,s,f,t,h,a);var g=md();return s.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Ln(f)?(g=!0,fu(s)):g=!1,s.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,ad(s),h.updater=Cu,s.stateNode=h,h._reactInternals=s,_d(s,f,t,a),s=Td(null,s,f,!0,g,a)):(s.tag=0,ot&&g&&Qf(s),vn(null,s,h,a),s=s.child),s;case 16:f=s.elementType;e:{switch(ju(t,s),t=s.pendingProps,h=f._init,f=h(f._payload),s.type=f,h=s.tag=TS(f),t=Or(f,t),h){case 0:s=kd(null,s,f,t,a);break e;case 1:s=E0(null,s,f,t,a);break e;case 11:s=_0(null,s,f,t,a);break e;case 14:s=S0(null,s,f,Or(f.type,t),a);break e}throw Error(n(306,f,""))}return s;case 0:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),kd(t,s,f,h,a);case 1:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),E0(t,s,f,h,a);case 3:e:{if(C0(s),t===null)throw Error(n(387));f=s.pendingProps,g=s.memoizedState,h=g.element,Hg(t,s),wu(s,f,null,a);var _=s.memoizedState;if(f=_.element,g.isDehydrated)if(g={element:f,isDehydrated:!1,cache:_.cache,pendingSuspenseBoundaries:_.pendingSuspenseBoundaries,transitions:_.transitions},s.updateQueue.baseState=g,s.memoizedState=g,s.flags&256){h=To(Error(n(423)),s),s=P0(t,s,f,a,h);break e}else if(f!==h){h=To(Error(n(424)),s),s=P0(t,s,f,a,h);break e}else for(Jn=Vi(s.stateNode.containerInfo.firstChild),Zn=s,ot=!0,Ar=null,a=Vg(s,null,f,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(wo(),f===h){s=wi(t,s,a);break e}vn(t,s,f,a)}s=s.child}return s;case 5:return $g(s),t===null&&ed(s),f=s.type,h=s.pendingProps,g=t!==null?t.memoizedProps:null,_=h.children,$f(f,h)?_=null:g!==null&&$f(f,g)&&(s.flags|=32),T0(t,s),vn(t,s,_,a),s.child;case 6:return t===null&&ed(s),null;case 13:return j0(t,s,a);case 4:return ld(s,s.stateNode.containerInfo),f=s.pendingProps,t===null?s.child=_o(s,null,f,a):vn(t,s,f,a),s.child;case 11:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),_0(t,s,f,h,a);case 7:return vn(t,s,s.pendingProps,a),s.child;case 8:return vn(t,s,s.pendingProps.children,a),s.child;case 12:return vn(t,s,s.pendingProps.children,a),s.child;case 10:e:{if(f=s.type._context,h=s.pendingProps,g=s.memoizedProps,_=h.value,Je(yu,f._currentValue),f._currentValue=_,g!==null)if(Rr(g.value,_)){if(g.children===h.children&&!Mn.current){s=wi(t,s,a);break e}}else for(g=s.child,g!==null&&(g.return=s);g!==null;){var T=g.dependencies;if(T!==null){_=g.child;for(var N=T.firstContext;N!==null;){if(N.context===f){if(g.tag===1){N=xi(-1,a&-a),N.tag=2;var B=g.updateQueue;if(B!==null){B=B.shared;var K=B.pending;K===null?N.next=N:(N.next=K.next,K.next=N),B.pending=N}}g.lanes|=a,N=g.alternate,N!==null&&(N.lanes|=a),sd(g.return,a,s),T.lanes|=a;break}N=N.next}}else if(g.tag===10)_=g.type===s.type?null:g.child;else if(g.tag===18){if(_=g.return,_===null)throw Error(n(341));_.lanes|=a,T=_.alternate,T!==null&&(T.lanes|=a),sd(_,a,s),_=g.sibling}else _=g.child;if(_!==null)_.return=g;else for(_=g;_!==null;){if(_===s){_=null;break}if(g=_.sibling,g!==null){g.return=_.return,_=g;break}_=_.return}g=_}vn(t,s,h.children,a),s=s.child}return s;case 9:return h=s.type,f=s.pendingProps.children,bo(s,a),h=yr(h),f=f(h),s.flags|=1,vn(t,s,f,a),s.child;case 14:return f=s.type,h=Or(f,s.pendingProps),h=Or(f.type,h),S0(t,s,f,h,a);case 15:return b0(t,s,s.type,s.pendingProps,a);case 17:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),ju(t,s),s.tag=1,Ln(f)?(t=!0,fu(s)):t=!1,bo(s,a),p0(s,f,h),_d(s,f,h,a),Td(null,s,f,!0,t,a);case 19:return N0(t,s,a);case 22:return k0(t,s,a)}throw Error(n(156,s.tag))};function ty(t,s){return Ct(t,s)}function kS(t,s,a,f){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wr(t,s,a,f){return new kS(t,s,a,f)}function $d(t){return t=t.prototype,!(!t||!t.isReactComponent)}function TS(t){if(typeof t=="function")return $d(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Y)return 11;if(t===pe)return 14}return 2}function Qi(t,s){var a=t.alternate;return a===null?(a=wr(t.tag,s,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=s,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,s=t.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function Vu(t,s,a,f,h,g){var _=2;if(f=t,typeof t=="function")$d(t)&&(_=1);else if(typeof t=="string")_=5;else e:switch(t){case D:return Ls(a.children,h,g,s);case I:_=8,h|=8;break;case H:return t=wr(12,a,s,h|2),t.elementType=H,t.lanes=g,t;case he:return t=wr(13,a,s,h),t.elementType=he,t.lanes=g,t;case se:return t=wr(19,a,s,h),t.elementType=se,t.lanes=g,t;case te:return Bu(a,h,g,s);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case O:_=10;break e;case J:_=9;break e;case Y:_=11;break e;case pe:_=14;break e;case ce:_=16,f=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return s=wr(_,a,s,h),s.elementType=t,s.type=f,s.lanes=g,s}function Ls(t,s,a,f){return t=wr(7,t,f,s),t.lanes=a,t}function Bu(t,s,a,f){return t=wr(22,t,f,s),t.elementType=te,t.lanes=a,t.stateNode={isHidden:!1},t}function Yd(t,s,a){return t=wr(6,t,null,s),t.lanes=a,t}function Xd(t,s,a){return s=wr(4,t.children!==null?t.children:[],t.key,s),s.lanes=a,s.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},s}function ES(t,s,a,f,h){this.tag=s,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wf(0),this.expirationTimes=wf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wf(0),this.identifierPrefix=f,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Gd(t,s,a,f,h,g,_,T,N){return t=new ES(t,s,a,T,N),s===1?(s=1,g===!0&&(s|=8)):s=0,g=wr(3,null,null,s),t.current=g,g.stateNode=t,g.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ad(g),t}function CS(t,s,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:f==null?null:""+f,children:t,containerInfo:s,implementation:a}}function ny(t){if(!t)return Hi;t=t._reactInternals;e:{if(Ie(t)!==t||t.tag!==1)throw Error(n(170));var s=t;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Ln(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Ln(a))return Fg(t,a,s)}return s}function ry(t,s,a,f,h,g,_,T,N){return t=Gd(a,f,!0,t,h,g,_,T,N),t.context=ny(null),a=t.current,f=xn(),h=Ki(a),g=xi(f,h),g.callback=s??null,$i(a,g,h),t.current.lanes=h,da(t,h,f),An(t,f),t}function Hu(t,s,a,f){var h=s.current,g=xn(),_=Ki(h);return a=ny(a),s.context===null?s.context=a:s.pendingContext=a,s=xi(g,_),s.payload={element:t},f=f===void 0?null:f,f!==null&&(s.callback=f),t=$i(h,s,_),t!==null&&(Vr(t,h,_,g),xu(t,h,_)),_}function Wu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function iy(t,s){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<s?a:s}}function Kd(t,s){iy(t,s),(t=t.alternate)&&iy(t,s)}function PS(){return null}var sy=typeof reportError=="function"?reportError:function(t){console.error(t)};function qd(t){this._internalRoot=t}Uu.prototype.render=qd.prototype.render=function(t){var s=this._internalRoot;if(s===null)throw Error(n(409));Hu(t,s,null,null)},Uu.prototype.unmount=qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var s=t.containerInfo;Fs(function(){Hu(null,t,null,null)}),s[pi]=null}};function Uu(t){this._internalRoot=t}Uu.prototype.unstable_scheduleHydration=function(t){if(t){var s=Hm();t={blockedOn:null,target:t,priority:s};for(var a=0;a<Oi.length&&s!==0&&s<Oi[a].priority;a++);Oi.splice(a,0,t),a===0&&$m(t)}};function Qd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function $u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function oy(){}function jS(t,s,a,f,h){if(h){if(typeof f=="function"){var g=f;f=function(){var B=Wu(_);g.call(B)}}var _=ry(s,f,t,0,null,!1,!1,"",oy);return t._reactRootContainer=_,t[pi]=_.current,Ea(t.nodeType===8?t.parentNode:t),Fs(),_}for(;h=t.lastChild;)t.removeChild(h);if(typeof f=="function"){var T=f;f=function(){var B=Wu(N);T.call(B)}}var N=Gd(t,0,!1,null,null,!1,!1,"",oy);return t._reactRootContainer=N,t[pi]=N.current,Ea(t.nodeType===8?t.parentNode:t),Fs(function(){Hu(s,N,a,f)}),N}function Yu(t,s,a,f,h){var g=a._reactRootContainer;if(g){var _=g;if(typeof h=="function"){var T=h;h=function(){var N=Wu(_);T.call(N)}}Hu(s,_,t,h)}else _=jS(a,s,t,h,f);return Wu(_)}Vm=function(t){switch(t.tag){case 3:var s=t.stateNode;if(s.current.memoizedState.isDehydrated){var a=fa(s.pendingLanes);a!==0&&(_f(s,a|1),An(s,Ae()),(Be&6)===0&&(Po=Ae()+500,Wi()))}break;case 13:Fs(function(){var f=vi(t,1);if(f!==null){var h=xn();Vr(f,t,1,h)}}),Kd(t,1)}},Sf=function(t){if(t.tag===13){var s=vi(t,134217728);if(s!==null){var a=xn();Vr(s,t,134217728,a)}Kd(t,134217728)}},Bm=function(t){if(t.tag===13){var s=Ki(t),a=vi(t,s);if(a!==null){var f=xn();Vr(a,t,s,f)}Kd(t,s)}},Hm=function(){return Ye},Wm=function(t,s){var a=Ye;try{return Ye=t,s()}finally{Ye=a}},Lr=function(t,s,a){switch(s){case"input":if(W(t,a),s=a.name,a.type==="radio"&&s!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var f=a[s];if(f!==t&&f.form===t.form){var h=uu(f);if(!h)throw Error(n(90));zt(f),W(f,h)}}}break;case"textarea":Xr(t,a);break;case"select":s=a.value,s!=null&&$e(t,!!a.multiple,s,!1)}},pr=Hd,Li=Fs;var FS={usingClientEntryPoint:!1,Events:[ja,mo,uu,Kr,di,Hd]},Wa={findFiberByHostInstance:Ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},NS={bundleType:Wa.bundleType,version:Wa.version,rendererPackageName:Wa.rendererPackageName,rendererConfig:Wa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Kn(t),t===null?null:t.stateNode},findFiberByHostInstance:Wa.findFiberByHostInstance||PS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xu.isDisabled&&Xu.supportsFiber)try{qr=Xu.inject(NS),yn=Xu}catch{}}return On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=FS,On.createPortal=function(t,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qd(s))throw Error(n(200));return CS(t,s,null,a)},On.createRoot=function(t,s){if(!Qd(t))throw Error(n(299));var a=!1,f="",h=sy;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(h=s.onRecoverableError)),s=Gd(t,1,!1,null,null,a,!1,f,h),t[pi]=s.current,Ea(t.nodeType===8?t.parentNode:t),new qd(s)},On.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var s=t._reactInternals;if(s===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Kn(s),t=t===null?null:t.stateNode,t},On.flushSync=function(t){return Fs(t)},On.hydrate=function(t,s,a){if(!$u(s))throw Error(n(200));return Yu(null,t,s,!0,a)},On.hydrateRoot=function(t,s,a){if(!Qd(t))throw Error(n(405));var f=a!=null&&a.hydratedSources||null,h=!1,g="",_=sy;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(_=a.onRecoverableError)),s=ry(s,null,t,1,a??null,h,!1,g,_),t[pi]=s.current,Ea(t),f)for(t=0;t<f.length;t++)a=f[t],h=a._getVersion,h=h(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,h]:s.mutableSourceEagerHydrationData.push(a,h);return new Uu(s)},On.render=function(t,s,a){if(!$u(s))throw Error(n(200));return Yu(null,t,s,!1,a)},On.unmountComponentAtNode=function(t){if(!$u(t))throw Error(n(40));return t._reactRootContainer?(Fs(function(){Yu(null,null,t,!1,function(){t._reactRootContainer=null,t[pi]=null})}),!0):!1},On.unstable_batchedUpdates=Hd,On.unstable_renderSubtreeIntoContainer=function(t,s,a,f){if(!$u(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Yu(t,s,a,!1,f)},On.version="18.3.1-next-f1338f8080-20240426",On}var py;function HS(){if(py)return eh.exports;py=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),eh.exports=BS(),eh.exports}var my;function WS(){if(my)return Gu;my=1;var r=HS();return Gu.createRoot=r.createRoot,Gu.hydrateRoot=r.hydrateRoot,Gu}var US=WS();const Dp=G.createContext({});function ji(r){const e=G.useRef(null);return e.current===null&&(e.current=r()),e.current}const $S=typeof window<"u",Il=$S?G.useLayoutEffect:G.useEffect,uf=G.createContext(null);function Rp(r,e){r.indexOf(e)===-1&&r.push(e)}function Oc(r,e){const n=r.indexOf(e);n>-1&&r.splice(n,1)}const Yr=(r,e,n)=>n>e?e:n<r?r:n;let cf=()=>{};const ds={},Ax=r=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(r),Ox=r=>typeof r=="object"&&r!==null,zx=r=>/^0[^.\s]+$/u.test(r);function Ix(r){let e;return()=>(e===void 0&&(e=r()),e)}const Bn=r=>r,Vl=(...r)=>r.reduce((e,n)=>i=>n(e(i))),Zo=(r,e,n)=>{const i=e-r;return i?(n-r)/i:1};class Ap{constructor(){this.subscriptions=[]}add(e){return Rp(this.subscriptions,e),()=>Oc(this.subscriptions,e)}notify(e,n,i){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,n,i);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const lr=r=>r*1e3,kr=r=>r/1e3,Op=(r,e)=>e?r*(1e3/e):0,Vx=(r,e,n)=>(((1-3*n+3*e)*r+(3*n-6*e))*r+3*e)*r,YS=1e-7,XS=12;function GS(r,e,n,i,o){let l,u,c=0;do u=e+(n-e)/2,l=Vx(u,i,o)-r,l>0?n=u:e=u;while(Math.abs(l)>YS&&++c<XS);return u}function Bl(r,e,n,i){if(r===e&&n===i)return Bn;const o=l=>GS(l,0,1,r,n);return l=>l===0||l===1?l:Vx(o(l),e,i)}const Bx=r=>e=>e<=.5?r(2*e)/2:(2-r(2*(1-e)))/2,Hx=r=>e=>1-r(1-e),Wx=Bl(.33,1.53,.69,.99),zp=Hx(Wx),Ux=Bx(zp),$x=r=>r>=1?1:(r*=2)<1?.5*zp(r):.5*(2-Math.pow(2,-10*(r-1))),Ip=r=>1-Math.sin(Math.acos(r)),Yx=Hx(Ip),Xx=Bx(Ip),KS=Bl(.42,0,1,1),qS=Bl(0,0,.58,1),Gx=Bl(.42,0,.58,1),QS=r=>Array.isArray(r)&&typeof r[0]!="number",Kx=r=>Array.isArray(r)&&typeof r[0]=="number",ZS={linear:Bn,easeIn:KS,easeInOut:Gx,easeOut:qS,circIn:Ip,circInOut:Xx,circOut:Yx,backIn:zp,backInOut:Ux,backOut:Wx,anticipate:$x},JS=r=>typeof r=="string",gy=r=>{if(Kx(r)){cf(r.length===4);const[e,n,i,o]=r;return Bl(e,n,i,o)}else if(JS(r))return ZS[r];return r},Ku=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function eb(r){let e=new Set,n=new Set,i=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(p){l.has(p)&&(d.schedule(p),r()),p(u)}const d={schedule:(p,m=!1,v=!1)=>{const w=v&&i?e:n;return m&&l.add(p),w.add(p),p},cancel:p=>{n.delete(p),l.delete(p)},process:p=>{if(u=p,i){o=!0;return}i=!0;const m=e;e=n,n=m,e.forEach(c),e.clear(),i=!1,o&&(o=!1,d.process(p))}};return d}const tb=40;function qx(r,e){let n=!1,i=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>n=!0,u=Ku.reduce((F,P)=>(F[P]=eb(l),F),{}),{setup:c,read:d,resolveKeyframes:p,preUpdate:m,update:v,preRender:x,render:w,postRender:b}=u,S=()=>{const F=ds.useManualTiming,P=F?o.timestamp:performance.now();n=!1,F||(o.delta=i?1e3/60:Math.max(Math.min(P-o.timestamp,tb),1)),o.timestamp=P,o.isProcessing=!0,c.process(o),d.process(o),p.process(o),m.process(o),v.process(o),x.process(o),w.process(o),b.process(o),o.isProcessing=!1,n&&e&&(i=!1,r(S))},k=()=>{n=!0,i=!0,o.isProcessing||r(S)};return{schedule:Ku.reduce((F,P)=>{const R=u[P];return F[P]=(z,D=!1,I=!1)=>(n||k(),R.schedule(z,D,I)),F},{}),cancel:F=>{for(let P=0;P<Ku.length;P++)u[Ku[P]].cancel(F)},state:o,steps:u}}const{schedule:He,cancel:Pr,state:Xt,steps:rh}=qx(typeof requestAnimationFrame<"u"?requestAnimationFrame:Bn,!0);let _c;function nb(){_c=void 0}const En={now:()=>(_c===void 0&&En.set(Xt.isProcessing||ds.useManualTiming?Xt.timestamp:performance.now()),_c),set:r=>{_c=r,queueMicrotask(nb)}},Qx=r=>e=>typeof e=="string"&&e.startsWith(r),Zx=Qx("--"),rb=Qx("var(--"),Vp=r=>rb(r)?ib.test(r.split("/*")[0].trim()):!1,ib=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function yy(r){return typeof r!="string"?!1:r.split("/*")[0].includes("var(--")}const la={test:r=>typeof r=="number",parse:parseFloat,transform:r=>r},Tl={...la,transform:r=>Yr(0,1,r)},qu={...la,default:1},ll=r=>Math.round(r*1e5)/1e5,Bp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function sb(r){return r==null}const ob=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Hp=(r,e)=>n=>!!(typeof n=="string"&&ob.test(n)&&n.startsWith(r)||e&&!sb(n)&&Object.prototype.hasOwnProperty.call(n,e)),Jx=(r,e,n)=>i=>{if(typeof i!="string")return i;const[o,l,u,c]=i.match(Bp);return{[r]:parseFloat(o),[e]:parseFloat(l),[n]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},ab=r=>Yr(0,255,r),ih={...la,transform:r=>Math.round(ab(r))},Hs={test:Hp("rgb","red"),parse:Jx("red","green","blue"),transform:({red:r,green:e,blue:n,alpha:i=1})=>"rgba("+ih.transform(r)+", "+ih.transform(e)+", "+ih.transform(n)+", "+ll(Tl.transform(i))+")"};function lb(r){let e="",n="",i="",o="";return r.length>5?(e=r.substring(1,3),n=r.substring(3,5),i=r.substring(5,7),o=r.substring(7,9)):(e=r.substring(1,2),n=r.substring(2,3),i=r.substring(3,4),o=r.substring(4,5),e+=e,n+=n,i+=i,o+=o),{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(i,16),alpha:o?parseInt(o,16)/255:1}}const zh={test:Hp("#"),parse:lb,transform:Hs.transform},Hl=r=>({test:e=>typeof e=="string"&&e.endsWith(r)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${r}`}),Si=Hl("deg"),ui=Hl("%"),le=Hl("px"),ub=Hl("vh"),cb=Hl("vw"),vy={...ui,parse:r=>ui.parse(r)/100,transform:r=>ui.transform(r*100)},zo={test:Hp("hsl","hue"),parse:Jx("hue","saturation","lightness"),transform:({hue:r,saturation:e,lightness:n,alpha:i=1})=>"hsla("+Math.round(r)+", "+ui.transform(ll(e))+", "+ui.transform(ll(n))+", "+ll(Tl.transform(i))+")"},Ft={test:r=>Hs.test(r)||zh.test(r)||zo.test(r),parse:r=>Hs.test(r)?Hs.parse(r):zo.test(r)?zo.parse(r):zh.parse(r),transform:r=>typeof r=="string"?r:r.hasOwnProperty("red")?Hs.transform(r):zo.transform(r),getAnimatableNone:r=>{const e=Ft.parse(r);return e.alpha=0,Ft.transform(e)}},fb=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function db(r){var e,n;return isNaN(r)&&typeof r=="string"&&(((e=r.match(Bp))==null?void 0:e.length)||0)+(((n=r.match(fb))==null?void 0:n.length)||0)>0}const e1="number",t1="color",hb="var",pb="var(",xy="${}",mb=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Jo(r){const e=r.toString(),n=[],i={color:[],number:[],var:[]},o=[];let l=0;const c=e.replace(mb,d=>(Ft.test(d)?(i.color.push(l),o.push(t1),n.push(Ft.parse(d))):d.startsWith(pb)?(i.var.push(l),o.push(hb),n.push(d)):(i.number.push(l),o.push(e1),n.push(parseFloat(d))),++l,xy)).split(xy);return{values:n,split:c,indexes:i,types:o}}function gb(r){return Jo(r).values}function n1({split:r,types:e}){const n=r.length;return i=>{let o="";for(let l=0;l<n;l++)if(o+=r[l],i[l]!==void 0){const u=e[l];u===e1?o+=ll(i[l]):u===t1?o+=Ft.transform(i[l]):o+=i[l]}return o}}function yb(r){return n1(Jo(r))}const vb=r=>typeof r=="number"?0:Ft.test(r)?Ft.getAnimatableNone(r):r,xb=(r,e)=>typeof r=="number"?e!=null&&e.trim().endsWith("/")?r:0:vb(r);function wb(r){const e=Jo(r);return n1(e)(e.values.map((i,o)=>xb(i,e.split[o])))}const $r={test:db,parse:gb,createTransformer:yb,getAnimatableNone:wb};function sh(r,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(e-r)*6*n:n<1/2?e:n<2/3?r+(e-r)*(2/3-n)*6:r}function _b({hue:r,saturation:e,lightness:n,alpha:i}){r/=360,e/=100,n/=100;let o=0,l=0,u=0;if(!e)o=l=u=n;else{const c=n<.5?n*(1+e):n+e-n*e,d=2*n-c;o=sh(d,c,r+1/3),l=sh(d,c,r),u=sh(d,c,r-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:i}}function zc(r,e){return n=>n>0?e:r}const qe=(r,e,n)=>r+(e-r)*n,oh=(r,e,n)=>{const i=r*r,o=n*(e*e-i)+i;return o<0?0:Math.sqrt(o)},Sb=[zh,Hs,zo],bb=r=>Sb.find(e=>e.test(r));function wy(r){const e=bb(r);if(!e)return!1;let n=e.parse(r);return e===zo&&(n=_b(n)),n}const _y=(r,e)=>{const n=wy(r),i=wy(e);if(!n||!i)return zc(r,e);const o={...n};return l=>(o.red=oh(n.red,i.red,l),o.green=oh(n.green,i.green,l),o.blue=oh(n.blue,i.blue,l),o.alpha=qe(n.alpha,i.alpha,l),Hs.transform(o))},Ih=new Set(["none","hidden"]);function kb(r,e){return Ih.has(r)?n=>n<=0?r:e:n=>n>=1?e:r}function Tb(r,e){return n=>qe(r,e,n)}function Wp(r){return typeof r=="number"?Tb:typeof r=="string"?Vp(r)?zc:Ft.test(r)?_y:Pb:Array.isArray(r)?r1:typeof r=="object"?Ft.test(r)?_y:Eb:zc}function r1(r,e){const n=[...r],i=n.length,o=r.map((l,u)=>Wp(l)(l,e[u]));return l=>{for(let u=0;u<i;u++)n[u]=o[u](l);return n}}function Eb(r,e){const n={...r,...e},i={};for(const o in n)r[o]!==void 0&&e[o]!==void 0&&(i[o]=Wp(r[o])(r[o],e[o]));return o=>{for(const l in i)n[l]=i[l](o);return n}}function Cb(r,e){const n=[],i={color:0,var:0,number:0};for(let o=0;o<e.values.length;o++){const l=e.types[o],u=r.indexes[l][i[l]],c=r.values[u]??0;n[o]=c,i[l]++}return n}const Pb=(r,e)=>{const n=$r.createTransformer(e),i=Jo(r),o=Jo(e);return i.indexes.var.length===o.indexes.var.length&&i.indexes.color.length===o.indexes.color.length&&i.indexes.number.length>=o.indexes.number.length?Ih.has(r)&&!o.values.length||Ih.has(e)&&!i.values.length?kb(r,e):Vl(r1(Cb(i,o),o.values),n):zc(r,e)};function i1(r,e,n){return typeof r=="number"&&typeof e=="number"&&typeof n=="number"?qe(r,e,n):Wp(r)(r,e)}const jb=r=>{const e=({timestamp:n})=>r(n);return{start:(n=!0)=>He.update(e,n),stop:()=>Pr(e),now:()=>Xt.isProcessing?Xt.timestamp:En.now()}},s1=(r,e,n=10)=>{let i="";const o=Math.max(Math.round(e/n),2);for(let l=0;l<o;l++)i+=Math.round(r(l/(o-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`},Ic=2e4;function Up(r){let e=0;const n=50;let i=r.next(e);for(;!i.done&&e<Ic;)e+=n,i=r.next(e);return e>=Ic?1/0:e}function Fb(r,e=100,n){const i=n({...r,keyframes:[0,e]}),o=Math.min(Up(i),Ic);return{type:"keyframes",ease:l=>i.next(o*l).value/e,duration:kr(o)}}const yt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Vh(r,e){return r*Math.sqrt(1-e*e)}const Nb=12;function Mb(r,e,n){let i=n;for(let o=1;o<Nb;o++)i=i-r(i)/e(i);return i}const ah=.001;function Lb({duration:r=yt.duration,bounce:e=yt.bounce,velocity:n=yt.velocity,mass:i=yt.mass}){let o,l,u=1-e;u=Yr(yt.minDamping,yt.maxDamping,u),r=Yr(yt.minDuration,yt.maxDuration,kr(r)),u<1?(o=p=>{const m=p*u,v=m*r,x=m-n,w=Vh(p,u),b=Math.exp(-v);return ah-x/w*b},l=p=>{const v=p*u*r,x=v*n+n,w=Math.pow(u,2)*Math.pow(p,2)*r,b=Math.exp(-v),S=Vh(Math.pow(p,2),u);return(-o(p)+ah>0?-1:1)*((x-w)*b)/S}):(o=p=>{const m=Math.exp(-p*r),v=(p-n)*r+1;return-ah+m*v},l=p=>{const m=Math.exp(-p*r),v=(n-p)*(r*r);return m*v});const c=5/r,d=Mb(o,l,c);if(r=lr(r),isNaN(d))return{stiffness:yt.stiffness,damping:yt.damping,duration:r};{const p=Math.pow(d,2)*i;return{stiffness:p,damping:u*2*Math.sqrt(i*p),duration:r}}}const Db=["duration","bounce"],Rb=["stiffness","damping","mass"];function Sy(r,e){return e.some(n=>r[n]!==void 0)}function Ab(r){let e={velocity:yt.velocity,stiffness:yt.stiffness,damping:yt.damping,mass:yt.mass,isResolvedFromDuration:!1,...r};if(!Sy(r,Rb)&&Sy(r,Db))if(e.velocity=0,r.visualDuration){const n=r.visualDuration,i=2*Math.PI/(n*1.2),o=i*i,l=2*Yr(.05,1,1-(r.bounce||0))*Math.sqrt(o);e={...e,mass:yt.mass,stiffness:o,damping:l}}else{const n=Lb({...r,velocity:0});e={...e,...n,mass:yt.mass},e.isResolvedFromDuration=!0}return e}function Vc(r=yt.visualDuration,e=yt.bounce){const n=typeof r!="object"?{visualDuration:r,keyframes:[0,1],bounce:e}:r;let{restSpeed:i,restDelta:o}=n;const l=n.keyframes[0],u=n.keyframes[n.keyframes.length-1],c={done:!1,value:l},{stiffness:d,damping:p,mass:m,duration:v,velocity:x,isResolvedFromDuration:w}=Ab({...n,velocity:-kr(n.velocity||0)}),b=x||0,S=p/(2*Math.sqrt(d*m)),k=u-l,C=kr(Math.sqrt(d/m)),j=Math.abs(k)<5;i||(i=j?yt.restSpeed.granular:yt.restSpeed.default),o||(o=j?yt.restDelta.granular:yt.restDelta.default);let F,P,R,z,D,I;if(S<1)R=Vh(C,S),z=(b+S*C*k)/R,F=O=>{const J=Math.exp(-S*C*O);return u-J*(z*Math.sin(R*O)+k*Math.cos(R*O))},D=S*C*z+k*R,I=S*C*k-z*R,P=O=>Math.exp(-S*C*O)*(D*Math.sin(R*O)+I*Math.cos(R*O));else if(S===1){F=J=>u-Math.exp(-C*J)*(k+(b+C*k)*J);const O=b+C*k;P=J=>Math.exp(-C*J)*(C*O*J-b)}else{const O=C*Math.sqrt(S*S-1);F=se=>{const pe=Math.exp(-S*C*se),ce=Math.min(O*se,300);return u-pe*((b+S*C*k)*Math.sinh(ce)+O*k*Math.cosh(ce))/O};const J=(b+S*C*k)/O,Y=S*C*J-k*O,he=S*C*k-J*O;P=se=>{const pe=Math.exp(-S*C*se),ce=Math.min(O*se,300);return pe*(Y*Math.sinh(ce)+he*Math.cosh(ce))}}const H={calculatedDuration:w&&v||null,velocity:O=>lr(P(O)),next:O=>{if(!w&&S<1){const Y=Math.exp(-S*C*O),he=Math.sin(R*O),se=Math.cos(R*O),pe=u-Y*(z*he+k*se),ce=lr(Y*(D*he+I*se));return c.done=Math.abs(ce)<=i&&Math.abs(u-pe)<=o,c.value=c.done?u:pe,c}const J=F(O);if(w)c.done=O>=v;else{const Y=lr(P(O));c.done=Math.abs(Y)<=i&&Math.abs(u-J)<=o}return c.value=c.done?u:J,c},toString:()=>{const O=Math.min(Up(H),Ic),J=s1(Y=>H.next(O*Y).value,O,30);return O+"ms "+J},toTransition:()=>{}};return H}Vc.applyToOptions=r=>{const e=Fb(r,100,Vc);return r.ease=e.ease,r.duration=lr(e.duration),r.type="keyframes",r};const Ob=5;function o1(r,e,n){const i=Math.max(e-Ob,0);return Op(n-r(i),e-i)}function Bh({keyframes:r,velocity:e=0,power:n=.8,timeConstant:i=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:c,max:d,restDelta:p=.5,restSpeed:m}){const v=r[0],x={done:!1,value:v},w=I=>c!==void 0&&I<c||d!==void 0&&I>d,b=I=>c===void 0?d:d===void 0||Math.abs(c-I)<Math.abs(d-I)?c:d;let S=n*e;const k=v+S,C=u===void 0?k:u(k);C!==k&&(S=C-v);const j=I=>-S*Math.exp(-I/i),F=I=>C+j(I),P=I=>{const H=j(I),O=F(I);x.done=Math.abs(H)<=p,x.value=x.done?C:O};let R,z;const D=I=>{w(x.value)&&(R=I,z=Vc({keyframes:[x.value,b(x.value)],velocity:o1(F,I,x.value),damping:o,stiffness:l,restDelta:p,restSpeed:m}))};return D(0),{calculatedDuration:null,next:I=>{let H=!1;return!z&&R===void 0&&(H=!0,P(I),D(I)),R!==void 0&&I>=R?z.next(I-R):(!H&&P(I),x)}}}function zb(r,e,n){const i=[],o=n||ds.mix||i1,l=r.length-1;for(let u=0;u<l;u++){let c=o(r[u],r[u+1]);if(e){const d=Array.isArray(e)?e[u]||Bn:e;c=Vl(d,c)}i.push(c)}return i}function $p(r,e,{clamp:n=!0,ease:i,mixer:o}={}){const l=r.length;if(cf(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=r[0]===r[1];r[0]>r[l-1]&&(r=[...r].reverse(),e=[...e].reverse());const c=zb(e,i,o),d=c.length,p=m=>{if(u&&m<r[0])return e[0];let v=0;if(d>1)for(;v<r.length-2&&!(m<r[v+1]);v++);const x=Zo(r[v],r[v+1],m);return c[v](x)};return n?m=>p(Yr(r[0],r[l-1],m)):p}function Ib(r,e){const n=r[r.length-1];for(let i=1;i<=e;i++){const o=Zo(0,e,i);r.push(qe(n,1,o))}}function a1(r){const e=[0];return Ib(e,r.length-1),e}function Vb(r,e){return r.map(n=>n*e)}function Bb(r,e){return r.map(()=>e||Gx).splice(0,r.length-1)}function ul({duration:r=300,keyframes:e,times:n,ease:i="easeInOut"}){const o=QS(i)?i.map(gy):gy(i),l={done:!1,value:e[0]},u=Vb(n&&n.length===e.length?n:a1(e),r),c=$p(u,e,{ease:Array.isArray(o)?o:Bb(e,o)});return{calculatedDuration:r,next:d=>(l.value=c(d),l.done=d>=r,l)}}const Hb=r=>r!==null;function ff(r,{repeat:e,repeatType:n="loop"},i,o=1){const l=r.filter(Hb),c=o<0||e&&n!=="loop"&&e%2===1?0:l.length-1;return!c||i===void 0?l[c]:i}const Wb={decay:Bh,inertia:Bh,tween:ul,keyframes:ul,spring:Vc};function l1(r){typeof r.type=="string"&&(r.type=Wb[r.type])}class Yp{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,n){return this.finished.then(e,n)}}const Ub=r=>r/100;class Bc extends Yp{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var i,o;const{motionValue:n}=this.options;n&&n.updatedAt!==En.now()&&this.tick(En.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(o=(i=this.options).onStop)==null||o.call(i))},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){const{options:e}=this;l1(e);const{type:n=ul,repeat:i=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=e;let{keyframes:c}=e;const d=n||ul;d!==ul&&typeof c[0]!="number"&&(this.mixKeyframes=Vl(Ub,i1(c[0],c[1])),c=[0,100]);const p=d({...e,keyframes:c});l==="mirror"&&(this.mirroredGenerator=d({...e,keyframes:[...c].reverse(),velocity:-u})),p.calculatedDuration===null&&(p.calculatedDuration=Up(p));const{calculatedDuration:m}=p;this.calculatedDuration=m,this.resolvedDuration=m+o,this.totalDuration=this.resolvedDuration*(i+1)-o,this.generator=p}updateTime(e){const n=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(e,n=!1){const{generator:i,totalDuration:o,mixKeyframes:l,mirroredGenerator:u,resolvedDuration:c,calculatedDuration:d}=this;if(this.startTime===null)return i.next(0);const{delay:p=0,keyframes:m,repeat:v,repeatType:x,repeatDelay:w,type:b,onUpdate:S,finalKeyframe:k}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-o/this.speed,this.startTime)),n?this.currentTime=e:this.updateTime(e);const C=this.currentTime-p*(this.playbackSpeed>=0?1:-1),j=this.playbackSpeed>=0?C<0:C>o;this.currentTime=Math.max(C,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let F=this.currentTime,P=i;if(v){const I=Math.min(this.currentTime,o)/c;let H=Math.floor(I),O=I%1;!O&&I>=1&&(O=1),O===1&&H--,H=Math.min(H,v+1),!!(H%2)&&(x==="reverse"?(O=1-O,w&&(O-=w/c)):x==="mirror"&&(P=u)),F=Yr(0,1,O)*c}let R;j?(this.delayState.value=m[0],R=this.delayState):R=P.next(F),l&&!j&&(R.value=l(R.value));let{done:z}=R;!j&&d!==null&&(z=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);const D=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&z);return D&&b!==Bh&&(R.value=ff(m,this.options,k,this.speed)),S&&S(R.value),D&&this.finish(),R}then(e,n){return this.finished.then(e,n)}get duration(){return kr(this.calculatedDuration)}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+kr(e)}get time(){return kr(this.currentTime)}set time(e){e=lr(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){const e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);const n=this.generator.next(e).value;return o1(i=>this.generator.next(i).value,e,n)}get speed(){return this.playbackSpeed}set speed(e){const n=this.playbackSpeed!==e;n&&this.driver&&this.updateTime(En.now()),this.playbackSpeed=e,n&&this.driver&&(this.time=kr(this.currentTime))}play(){var o,l;if(this.isStopped)return;const{driver:e=jb,startTime:n}=this.options;this.driver||(this.driver=e(u=>this.tick(u))),(l=(o=this.options).onPlay)==null||l.call(o);const i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=n??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(En.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,n;this.notifyFinished(),this.teardown(),this.state="finished",(n=(e=this.options).onComplete)==null||n.call(e)}cancel(){var e,n;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(n=(e=this.options).onCancel)==null||n.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var n;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(n=this.driver)==null||n.stop(),e.observe(this)}}function $b(r){for(let e=1;e<r.length;e++)r[e]??(r[e]=r[e-1])}const Ws=r=>r*180/Math.PI,Hh=r=>{const e=Ws(Math.atan2(r[1],r[0]));return Wh(e)},Yb={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:r=>(Math.abs(r[0])+Math.abs(r[3]))/2,rotate:Hh,rotateZ:Hh,skewX:r=>Ws(Math.atan(r[1])),skewY:r=>Ws(Math.atan(r[2])),skew:r=>(Math.abs(r[1])+Math.abs(r[2]))/2},Wh=r=>(r=r%360,r<0&&(r+=360),r),by=Hh,ky=r=>Math.sqrt(r[0]*r[0]+r[1]*r[1]),Ty=r=>Math.sqrt(r[4]*r[4]+r[5]*r[5]),Xb={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:ky,scaleY:Ty,scale:r=>(ky(r)+Ty(r))/2,rotateX:r=>Wh(Ws(Math.atan2(r[6],r[5]))),rotateY:r=>Wh(Ws(Math.atan2(-r[2],r[0]))),rotateZ:by,rotate:by,skewX:r=>Ws(Math.atan(r[4])),skewY:r=>Ws(Math.atan(r[1])),skew:r=>(Math.abs(r[1])+Math.abs(r[4]))/2};function Uh(r){return r.includes("scale")?1:0}function $h(r,e){if(!r||r==="none")return Uh(e);const n=r.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let i,o;if(n)i=Xb,o=n;else{const c=r.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=Yb,o=c}if(!o)return Uh(e);const l=i[e],u=o[1].split(",").map(Kb);return typeof l=="function"?l(u):u[l]}const Gb=(r,e)=>{const{transform:n="none"}=getComputedStyle(r);return $h(n,e)};function Kb(r){return parseFloat(r.trim())}const ua=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],ca=new Set([...ua,"pathRotation"]),Ey=r=>r===la||r===le,qb=new Set(["x","y","z"]),Qb=ua.filter(r=>!qb.has(r));function Zb(r){const e=[];return Qb.forEach(n=>{const i=r.getValue(n);i!==void 0&&(e.push([n,i.get()]),i.set(n.startsWith("scale")?1:0))}),e}const ns={width:({x:r},{paddingLeft:e="0",paddingRight:n="0",boxSizing:i})=>{const o=r.max-r.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(n)},height:({y:r},{paddingTop:e="0",paddingBottom:n="0",boxSizing:i})=>{const o=r.max-r.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(n)},top:(r,{top:e})=>parseFloat(e),left:(r,{left:e})=>parseFloat(e),bottom:({y:r},{top:e})=>parseFloat(e)+(r.max-r.min),right:({x:r},{left:e})=>parseFloat(e)+(r.max-r.min),x:(r,{transform:e})=>$h(e,"x"),y:(r,{transform:e})=>$h(e,"y")};ns.translateX=ns.x;ns.translateY=ns.y;const Ys=new Set;let Yh=!1,Xh=!1,Gh=!1;function u1(){if(Xh){const r=Array.from(Ys).filter(i=>i.needsMeasurement),e=new Set(r.map(i=>i.element)),n=new Map;e.forEach(i=>{const o=Zb(i);o.length&&(n.set(i,o),i.render())}),r.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();const o=n.get(i);o&&o.forEach(([l,u])=>{var c;(c=i.getValue(l))==null||c.set(u)})}),r.forEach(i=>i.measureEndState()),r.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Xh=!1,Yh=!1,Ys.forEach(r=>r.complete(Gh)),Ys.clear()}function c1(){Ys.forEach(r=>{r.readKeyframes(),r.needsMeasurement&&(Xh=!0)})}function Jb(){Gh=!0,c1(),u1(),Gh=!1}class Xp{constructor(e,n,i,o,l,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=n,this.name=i,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(Ys.add(this),Yh||(Yh=!0,He.read(c1),He.resolveKeyframes(u1))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:n,element:i,motionValue:o}=this;if(e[0]===null){const l=o==null?void 0:o.get(),u=e[e.length-1];if(l!==void 0)e[0]=l;else if(i&&n){const c=i.readValue(n,u);c!=null&&(e[0]=c)}e[0]===void 0&&(e[0]=u),o&&l===void 0&&o.set(e[0])}$b(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Ys.delete(this)}cancel(){this.state==="scheduled"&&(Ys.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const ek=r=>r.startsWith("--");function f1(r,e,n){ek(e)?r.style.setProperty(e,n):r.style[e]=n}const tk={};function Gp(r,e){const n=Ix(r);return()=>tk[e]??n()}const Kp=Gp(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),d1=Gp(()=>window.ViewTimeline!==void 0,"viewTimeline"),h1=Gp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Qa=([r,e,n,i])=>`cubic-bezier(${r}, ${e}, ${n}, ${i})`,Cy={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Qa([0,.65,.55,1]),circOut:Qa([.55,0,1,.45]),backIn:Qa([.31,.01,.66,-.59]),backOut:Qa([.33,1.53,.69,.99])};function p1(r,e){if(r)return typeof r=="function"?h1()?s1(r,e):"ease-out":Kx(r)?Qa(r):Array.isArray(r)?r.map(n=>p1(n,e)||Cy.easeOut):Cy[r]}function nk(r,e,n,{delay:i=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:c="easeOut",times:d}={},p=void 0){const m={[e]:n};d&&(m.offset=d);const v=p1(c,o);Array.isArray(v)&&(m.easing=v);const x={delay:i,duration:o,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"};return p&&(x.pseudoElement=p),r.animate(m,x)}function m1(r){return typeof r=="function"&&"applyToOptions"in r}function rk({type:r,...e}){return m1(r)&&h1()?r.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}class g1 extends Yp{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;const{element:n,name:i,keyframes:o,pseudoElement:l,allowFlatten:u=!1,finalKeyframe:c,onComplete:d}=e;this.isPseudoElement=!!l,this.allowFlatten=u,this.options=e,cf(typeof e.type!="string");const p=rk(e);this.animation=nk(n,i,o,p,l),p.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){const m=ff(o,this.options,c,this.speed);this.updateMotionValue&&this.updateMotionValue(m),f1(n,i,m),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,n;(n=(e=this.animation).finish)==null||n.call(e)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var n,i,o;const e=(n=this.options)==null?void 0:n.element;!this.isPseudoElement&&(e!=null&&e.isConnected)&&((o=(i=this.animation).commitStyles)==null||o.call(i))}get duration(){var n,i;const e=((i=(n=this.animation.effect)==null?void 0:n.getComputedTiming)==null?void 0:i.call(n).duration)||0;return kr(Number(e))}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+kr(e)}get time(){return kr(Number(this.animation.currentTime)||0)}set time(e){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=lr(e),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:n,rangeEnd:i,observe:o}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&Kp()?(this.animation.timeline=e,n&&(this.animation.rangeStart=n),i&&(this.animation.rangeEnd=i),Bn):o(this)}}const y1={anticipate:$x,backInOut:Ux,circInOut:Xx};function ik(r){return r in y1}function sk(r){typeof r.ease=="string"&&ik(r.ease)&&(r.ease=y1[r.ease])}const lh=10;class ok extends g1{constructor(e){sk(e),l1(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:n,onUpdate:i,onComplete:o,element:l,...u}=this.options;if(!n)return;if(e!==void 0){n.set(e);return}const c=new Bc({...u,autoplay:!1}),d=Math.max(lh,En.now()-this.startTime),p=Yr(0,lh,d-lh),m=c.sample(d).value,{name:v}=this.options;l&&v&&f1(l,v,m),n.setWithVelocity(c.sample(Math.max(0,d-p)).value,m,p),c.stop()}}const Py=(r,e)=>e==="zIndex"?!1:!!(typeof r=="number"||Array.isArray(r)||typeof r=="string"&&($r.test(r)||r==="0")&&!r.startsWith("url("));function ak(r){const e=r[0];if(r.length===1)return!0;for(let n=0;n<r.length;n++)if(r[n]!==e)return!0}function lk(r,e,n,i){const o=r[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=r[r.length-1],u=Py(o,e),c=Py(l,e);return!u||!c?!1:ak(r)||(n==="spring"||m1(n))&&i}function Kh(r){r.duration=0,r.type="keyframes"}const v1=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),uk=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function ck(r){for(let e=0;e<r.length;e++)if(typeof r[e]=="string"&&uk.test(r[e]))return!0;return!1}const fk=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),dk=Ix(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function hk(r){var v;const{motionValue:e,name:n,repeatDelay:i,repeatType:o,damping:l,type:u,keyframes:c}=r,d=(v=e==null?void 0:e.owner)==null?void 0:v.current;if(!(d instanceof HTMLElement)&&!(d instanceof SVGElement))return!1;const{onUpdate:p,transformTemplate:m}=e.owner.getProps();return dk()&&n&&(v1.has(n)||fk.has(n)&&ck(c))&&(n!=="transform"||!m)&&!p&&!i&&o!=="mirror"&&l!==0&&u!=="inertia"}const pk=40;class mk extends Yp{constructor({autoplay:e=!0,delay:n=0,type:i="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",keyframes:c,name:d,motionValue:p,element:m,...v}){var b;super(),this.stop=()=>{var S,k;this._animation&&(this._animation.stop(),(S=this.stopTimeline)==null||S.call(this)),(k=this.keyframeResolver)==null||k.cancel()},this.createdAt=En.now();const x={autoplay:e,delay:n,type:i,repeat:o,repeatDelay:l,repeatType:u,name:d,motionValue:p,element:m,...v},w=(m==null?void 0:m.KeyframeResolver)||Xp;this.keyframeResolver=new w(c,(S,k,C)=>this.onKeyframesResolved(S,k,x,!C),d,p,m),(b=this.keyframeResolver)==null||b.scheduleResolve()}onKeyframesResolved(e,n,i,o){var C,j;this.keyframeResolver=void 0;const{name:l,type:u,velocity:c,delay:d,isHandoff:p,onUpdate:m}=i;this.resolvedAt=En.now();let v=!0;lk(e,l,u,c)||(v=!1,(ds.instantAnimations||!d)&&(m==null||m(ff(e,i,n))),e[0]=e[e.length-1],Kh(i),i.repeat=0);const w={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>pk?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...i,keyframes:e},b=v&&!p&&hk(w),S=(j=(C=w.motionValue)==null?void 0:C.owner)==null?void 0:j.current;let k;if(b)try{k=new ok({...w,element:S})}catch{k=new Bc(w)}else k=new Bc(w);k.finished.then(()=>{this.notifyFinished()}).catch(Bn),this.pendingTimeline&&(this.stopTimeline=k.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=k}get finished(){return this._animation?this.animation.finished:this._finished}then(e,n){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||((e=this.keyframeResolver)==null||e.resume(),Jb()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),(e=this.keyframeResolver)==null||e.cancel()}}function x1(r,e,n,i=0,o=1){const l=Array.from(r).sort((p,m)=>p.sortNodePosition(m)).indexOf(e),u=r.size,c=(u-1)*i;return typeof n=="function"?n(l,u):o===1?l*i:c-l*i}const jy=30,gk=r=>!isNaN(parseFloat(r)),cl={current:void 0};class yk{constructor(e,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{var l;const o=En.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&((l=this.events.change)==null||l.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=n.owner}setCurrent(e){this.current=e,this.updatedAt=En.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=gk(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,n){this.events[e]||(this.events[e]=new Ap);const i=this.events[e].add(n);return e==="change"?()=>{i(),He.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,n){this.passiveEffect=e,this.stopPassiveEffect=n}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,n,i){this.set(n),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,n=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;(e=this.events.change)==null||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return cl.current&&cl.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=En.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>jy)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,jy);return Op(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(e){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=e(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,n;(e=this.dependents)==null||e.clear(),(n=this.events.destroy)==null||n.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ur(r,e){return new yk(r,e)}function qp(r,e){if(r!=null&&r.inherit&&e){const{inherit:n,...i}=r;return{...e,...i}}return r}function Qp(r,e){const n=(r==null?void 0:r[e])??(r==null?void 0:r.default)??r;return n!==r?qp(n,r):n}const vk={type:"spring",stiffness:500,damping:25,restSpeed:10},xk=r=>({type:"spring",stiffness:550,damping:r===0?2*Math.sqrt(550):30,restSpeed:10}),wk={type:"keyframes",duration:.8},_k={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Sk=(r,{keyframes:e})=>e.length>2?wk:ca.has(r)?r.startsWith("scale")?xk(e[1]):vk:_k,bk=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function kk(r){for(const e in r)if(!bk.has(e))return!0;return!1}const Zp=(r,e,n,i={},o,l)=>u=>{const c=Qp(i,r)||{},d=c.delay||i.delay||0;let{elapsed:p=0}=i;p=p-lr(d);const m={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-p,onUpdate:x=>{e.set(x),c.onUpdate&&c.onUpdate(x)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:r,motionValue:e,element:l?void 0:o};kk(c)||Object.assign(m,Sk(r,m)),m.duration&&(m.duration=lr(m.duration)),m.repeatDelay&&(m.repeatDelay=lr(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let v=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(Kh(m),m.delay===0&&(v=!0)),(ds.instantAnimations||ds.skipAnimations||o!=null&&o.shouldSkipAnimations||c.skipAnimations)&&(v=!0,Kh(m),m.delay=0),m.allowFlatten=!c.type&&!c.ease,v&&!l&&e.get()!==void 0){const x=ff(m.keyframes,c);if(x!==void 0){He.update(()=>{m.onUpdate(x),m.onComplete()});return}}return c.isSync?new Bc(m):new mk(m)},Tk=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Ek(r){const e=Tk.exec(r);if(!e)return[,];const[,n,i,o]=e;return[`--${n??i}`,o]}function w1(r,e,n=1){const[i,o]=Ek(r);if(!i)return;const l=window.getComputedStyle(e).getPropertyValue(i);if(l){const u=l.trim();return Ax(u)?parseFloat(u):u}return Vp(o)?w1(o,e,n+1):o}function Fy(r){const e=[{},{}];return r==null||r.values.forEach((n,i)=>{e[0][i]=n.get(),e[1][i]=n.getVelocity()}),e}function Jp(r,e,n,i){if(typeof e=="function"){const[o,l]=Fy(i);e=e(n!==void 0?n:r.custom,o,l)}if(typeof e=="string"&&(e=r.variants&&r.variants[e]),typeof e=="function"){const[o,l]=Fy(i);e=e(n!==void 0?n:r.custom,o,l)}return e}function Xs(r,e,n){const i=r.getProps();return Jp(i,e,n!==void 0?n:i.custom,r)}const _1=new Set(["width","height","top","left","right","bottom",...ua]),qh=r=>Array.isArray(r);function Ck(r,e,n){r.hasValue(e)?r.getValue(e).set(n):r.addValue(e,Ur(n))}function Pk(r){return qh(r)?r[r.length-1]||0:r}function jk(r,e){const n=Xs(r,e);let{transitionEnd:i={},transition:o={},...l}=n||{};l={...l,...i};for(const u in l){const c=Pk(l[u]);Ck(r,u,c)}}const Zt=r=>!!(r&&r.getVelocity);function Fk(r){return!!(Zt(r)&&r.add)}function Qh(r,e){const n=r.getValue("willChange");if(Fk(n))return n.add(e);if(!n&&ds.WillChange){const i=new ds.WillChange("auto");r.addValue("willChange",i),i.add(e)}}function em(r){return r.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}const Nk="framerAppearId",S1="data-"+em(Nk);function b1(r){return r.props[S1]}function Mk({protectedKeys:r,needsAnimating:e},n){const i=r.hasOwnProperty(n)&&e[n]!==!0;return e[n]=!1,i}function k1(r,e,{delay:n=0,transitionOverride:i,type:o}={}){let{transition:l,transitionEnd:u,...c}=e;const d=r.getDefaultTransition();l=l?qp(l,d):d;const p=l==null?void 0:l.reduceMotion,m=l==null?void 0:l.skipAnimations;i&&(l=i);const v=[],x=o&&r.animationState&&r.animationState.getState()[o],w=l==null?void 0:l.path;w&&w.animateVisualElement(r,c,l,n,v);for(const b in c){const S=r.getValue(b,r.latestValues[b]??null),k=c[b];if(k===void 0||x&&Mk(x,b))continue;const C={delay:n,...Qp(l||{},b)};m&&(C.skipAnimations=!0);const j=S.get();if(j!==void 0&&!S.isAnimating()&&!Array.isArray(k)&&k===j&&!C.velocity){He.update(()=>S.set(k));continue}let F=!1;if(window.MotionHandoffAnimation){const z=b1(r);if(z){const D=window.MotionHandoffAnimation(z,b,He);D!==null&&(C.startTime=D,F=!0)}}Qh(r,b);const P=p??r.shouldReduceMotion;S.start(Zp(b,S,k,P&&_1.has(b)?{type:!1}:C,r,F));const R=S.animation;R&&v.push(R)}if(u){const b=()=>He.update(()=>{u&&jk(r,u)});v.length?Promise.all(v).then(b):b()}return v}function Zh(r,e,n={}){var d;const i=Xs(r,e,n.type==="exit"?(d=r.presenceContext)==null?void 0:d.custom:void 0);let{transition:o=r.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(o=n.transitionOverride);const l=i?()=>Promise.all(k1(r,i,n)):()=>Promise.resolve(),u=r.variantChildren&&r.variantChildren.size?(p=0)=>{const{delayChildren:m=0,staggerChildren:v,staggerDirection:x}=o;return Lk(r,e,p,m,v,x,n)}:()=>Promise.resolve(),{when:c}=o;if(c){const[p,m]=c==="beforeChildren"?[l,u]:[u,l];return p().then(()=>m())}else return Promise.all([l(),u(n.delay)])}function Lk(r,e,n=0,i=0,o=0,l=1,u){const c=[];for(const d of r.variantChildren)d.notify("AnimationStart",e),c.push(Zh(d,e,{...u,delay:n+(typeof i=="function"?0:i)+x1(r.variantChildren,d,i,o,l)}).then(()=>d.notify("AnimationComplete",e)));return Promise.all(c)}function Dk(r,e,n={}){r.notify("AnimationStart",e);let i;if(Array.isArray(e)){const o=e.map(l=>Zh(r,l,n));i=Promise.all(o)}else if(typeof e=="string")i=Zh(r,e,n);else{const o=typeof e=="function"?Xs(r,e,n.custom):e;i=Promise.all(k1(r,o,n))}return i.then(()=>{r.notify("AnimationComplete",e)})}const Rk={test:r=>r==="auto",parse:r=>r},T1=r=>e=>e.test(r),E1=[la,le,ui,Si,cb,ub,Rk],Ny=r=>E1.find(T1(r));function Ak(r){return typeof r=="number"?r===0:r!==null?r==="none"||r==="0"||zx(r):!0}const Ok=new Set(["brightness","contrast","saturate","opacity"]);function zk(r){const[e,n]=r.slice(0,-1).split("(");if(e==="drop-shadow")return r;const[i]=n.match(Bp)||[];if(!i)return r;const o=n.replace(i,"");let l=Ok.has(e)?1:0;return i!==n&&(l*=100),e+"("+l+o+")"}const Ik=/\b([a-z-]*)\(.*?\)/gu,Jh={...$r,getAnimatableNone:r=>{const e=r.match(Ik);return e?e.map(zk).join(" "):r}},ep={...$r,getAnimatableNone:r=>{const e=$r.parse(r);return $r.createTransformer(r)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}},My={...la,transform:Math.round},Vk={rotate:Si,pathRotation:Si,rotateX:Si,rotateY:Si,rotateZ:Si,scale:qu,scaleX:qu,scaleY:qu,scaleZ:qu,skew:Si,skewX:Si,skewY:Si,distance:le,translateX:le,translateY:le,translateZ:le,x:le,y:le,z:le,perspective:le,transformPerspective:le,opacity:Tl,originX:vy,originY:vy,originZ:le},Hc={borderWidth:le,borderTopWidth:le,borderRightWidth:le,borderBottomWidth:le,borderLeftWidth:le,borderRadius:le,borderTopLeftRadius:le,borderTopRightRadius:le,borderBottomRightRadius:le,borderBottomLeftRadius:le,width:le,maxWidth:le,height:le,maxHeight:le,top:le,right:le,bottom:le,left:le,inset:le,insetBlock:le,insetBlockStart:le,insetBlockEnd:le,insetInline:le,insetInlineStart:le,insetInlineEnd:le,padding:le,paddingTop:le,paddingRight:le,paddingBottom:le,paddingLeft:le,paddingBlock:le,paddingBlockStart:le,paddingBlockEnd:le,paddingInline:le,paddingInlineStart:le,paddingInlineEnd:le,margin:le,marginTop:le,marginRight:le,marginBottom:le,marginLeft:le,marginBlock:le,marginBlockStart:le,marginBlockEnd:le,marginInline:le,marginInlineStart:le,marginInlineEnd:le,fontSize:le,backgroundPositionX:le,backgroundPositionY:le,...Vk,zIndex:My,fillOpacity:Tl,strokeOpacity:Tl,numOctaves:My},Bk={...Hc,color:Ft,backgroundColor:Ft,outlineColor:Ft,fill:Ft,stroke:Ft,borderColor:Ft,borderTopColor:Ft,borderRightColor:Ft,borderBottomColor:Ft,borderLeftColor:Ft,filter:Jh,WebkitFilter:Jh,mask:ep,WebkitMask:ep},C1=r=>Bk[r],Hk=new Set([Jh,ep]);function P1(r,e){let n=C1(r);return Hk.has(n)||(n=$r),n.getAnimatableNone?n.getAnimatableNone(e):void 0}const Wk=new Set(["auto","none","0"]);function Uk(r,e,n){let i=0,o;for(;i<r.length&&!o;){const l=r[i];typeof l=="string"&&!Wk.has(l)&&Jo(l).values.length&&(o=r[i]),i++}if(o&&n)for(const l of e)r[l]=P1(n,o)}class $k extends Xp{constructor(e,n,i,o,l){super(e,n,i,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:n,name:i}=this;if(!n||!n.current)return;super.readKeyframes();for(let m=0;m<e.length;m++){let v=e[m];if(typeof v=="string"&&(v=v.trim(),Vp(v))){const x=w1(v,n.current);x!==void 0&&(e[m]=x),m===e.length-1&&(this.finalKeyframe=v)}}if(this.resolveNoneKeyframes(),!_1.has(i)||e.length!==2)return;const[o,l]=e,u=Ny(o),c=Ny(l),d=yy(o),p=yy(l);if(d!==p&&ns[i]){this.needsMeasurement=!0;return}if(u!==c)if(Ey(u)&&Ey(c))for(let m=0;m<e.length;m++){const v=e[m];typeof v=="string"&&(e[m]=parseFloat(v))}else ns[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:n}=this,i=[];for(let o=0;o<e.length;o++)(e[o]===null||Ak(e[o]))&&i.push(o);i.length&&Uk(e,i,n)}measureInitialState(){const{element:e,unresolvedKeyframes:n,name:i}=this;if(!e||!e.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=ns[i](e.measureViewportBox(),window.getComputedStyle(e.current)),n[0]=this.measuredOrigin;const o=n[n.length-1];o!==void 0&&e.getValue(i,o).jump(o,!1)}measureEndState(){var c;const{element:e,name:n,unresolvedKeyframes:i}=this;if(!e||!e.current)return;const o=e.getValue(n);o&&o.jump(this.measuredOrigin,!1);const l=i.length-1,u=i[l];i[l]=ns[n](e.measureViewportBox(),window.getComputedStyle(e.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(c=this.removedTransforms)!=null&&c.length&&this.removedTransforms.forEach(([d,p])=>{e.getValue(d).set(p)}),this.resolveNoneKeyframes()}}const tm=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function j1(r,e,n){if(r==null)return[];if(r instanceof EventTarget)return[r];if(typeof r=="string"){const o=document.querySelectorAll(r);return o?Array.from(o):[]}return Array.from(r).filter(i=>i!=null)}const tp=(r,e)=>e&&typeof r=="number"?e.transform(r):r;function fl(r){return Ox(r)&&"offsetHeight"in r&&!("ownerSVGElement"in r)}const{schedule:ea,cancel:F1}=qx(queueMicrotask,!1),Wr={x:!1,y:!1};function N1(){return Wr.x||Wr.y}function Yk(r){return r==="x"||r==="y"?Wr[r]?null:(Wr[r]=!0,()=>{Wr[r]=!1}):Wr.x||Wr.y?null:(Wr.x=Wr.y=!0,()=>{Wr.x=Wr.y=!1})}function M1(r,e){const n=j1(r),i=new AbortController,o={passive:!0,...e,signal:i.signal};return[n,o,()=>i.abort()]}function Xk(r){return!(r.pointerType==="touch"||N1())}function Gk(r,e,n={}){const[i,o,l]=M1(r,n);return i.forEach(u=>{let c=!1,d=!1,p;const m=()=>{u.removeEventListener("pointerleave",b)},v=k=>{p&&(p(k),p=void 0),m()},x=k=>{c=!1,window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",x),d&&(d=!1,v(k))},w=()=>{c=!0,window.addEventListener("pointerup",x,o),window.addEventListener("pointercancel",x,o)},b=k=>{if(k.pointerType!=="touch"){if(c){d=!0;return}v(k)}},S=k=>{if(!Xk(k))return;d=!1;const C=e(u,k);typeof C=="function"&&(p=C,u.addEventListener("pointerleave",b,o))};u.addEventListener("pointerenter",S,o),u.addEventListener("pointerdown",w,o)}),l}const L1=(r,e)=>e?r===e?!0:L1(r,e.parentElement):!1,nm=r=>r.pointerType==="mouse"?typeof r.button!="number"||r.button<=0:r.isPrimary!==!1,Kk=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function qk(r){return Kk.has(r.tagName)||r.isContentEditable===!0}const Qk=new Set(["INPUT","SELECT","TEXTAREA"]);function Zk(r){return Qk.has(r.tagName)||r.isContentEditable===!0}const Sc=new WeakSet;function Ly(r){return e=>{e.key==="Enter"&&r(e)}}function uh(r,e){r.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const Jk=(r,e)=>{const n=r.currentTarget;if(!n)return;const i=Ly(()=>{if(Sc.has(n))return;uh(n,"down");const o=Ly(()=>{uh(n,"up")}),l=()=>uh(n,"cancel");n.addEventListener("keyup",o,e),n.addEventListener("blur",l,e)});n.addEventListener("keydown",i,e),n.addEventListener("blur",()=>n.removeEventListener("keydown",i),e)};function Dy(r){return nm(r)&&!N1()}const Ry=new WeakSet;function eT(r,e,n={}){const[i,o,l]=M1(r,n),u=c=>{const d=c.currentTarget;if(!Dy(c)||Ry.has(c))return;Sc.add(d),n.stopPropagation&&Ry.add(c);const p=e(d,c),m={...o,capture:!0},v=(b,S)=>{window.removeEventListener("pointerup",x,m),window.removeEventListener("pointercancel",w,m),Sc.has(d)&&Sc.delete(d),Dy(b)&&typeof p=="function"&&p(b,{success:S})},x=b=>{v(b,d===window||d===document||n.useGlobalTarget||L1(d,b.target))},w=b=>{v(b,!1)};window.addEventListener("pointerup",x,m),window.addEventListener("pointercancel",w,m)};return i.forEach(c=>{(n.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),fl(c)&&(c.addEventListener("focus",p=>Jk(p,o)),!qk(c)&&!c.hasAttribute("tabindex")&&(c.tabIndex=0))}),l}function rm(r){return Ox(r)&&"ownerSVGElement"in r}const bc=new WeakMap;let es;const D1=(r,e,n)=>(i,o)=>o&&o[0]?o[0][r+"Size"]:rm(i)&&"getBBox"in i?i.getBBox()[e]:i[n],tT=D1("inline","width","offsetWidth"),nT=D1("block","height","offsetHeight");function rT({target:r,borderBoxSize:e}){var n;(n=bc.get(r))==null||n.forEach(i=>{i(r,{get width(){return tT(r,e)},get height(){return nT(r,e)}})})}function iT(r){r.forEach(rT)}function sT(){typeof ResizeObserver>"u"||(es=new ResizeObserver(iT))}function oT(r,e){es||sT();const n=j1(r);return n.forEach(i=>{let o=bc.get(i);o||(o=new Set,bc.set(i,o)),o.add(e),es==null||es.observe(i)}),()=>{n.forEach(i=>{const o=bc.get(i);o==null||o.delete(e),o!=null&&o.size||es==null||es.unobserve(i)})}}const kc=new Set;let Io;function aT(){Io=()=>{const r={get width(){return window.innerWidth},get height(){return window.innerHeight}};kc.forEach(e=>e(r))},window.addEventListener("resize",Io)}function lT(r){return kc.add(r),Io||aT(),()=>{kc.delete(r),!kc.size&&typeof Io=="function"&&(window.removeEventListener("resize",Io),Io=void 0)}}function np(r,e){return typeof r=="function"?lT(r):oT(r,e)}function R1(r,e){let n;const i=()=>{const{currentTime:o}=e,u=(o===null?0:o.value)/100;n!==u&&r(u),n=u};return He.preUpdate(i,!0),()=>Pr(i)}function uT(r){return rm(r)&&r.tagName==="svg"}function cT(...r){const e=!Array.isArray(r[0]),n=e?0:-1,i=r[0+n],o=r[1+n],l=r[2+n],u=r[3+n],c=$p(o,l,u);return e?c(i):c}const fT=[...E1,Ft,$r],dT=r=>fT.find(T1(r)),Ay=()=>({translate:0,scale:1,origin:0,originPoint:0}),Vo=()=>({x:Ay(),y:Ay()}),Oy=()=>({min:0,max:0}),At=()=>({x:Oy(),y:Oy()}),hT=new WeakMap;function df(r){return r!==null&&typeof r=="object"&&typeof r.start=="function"}function El(r){return typeof r=="string"||Array.isArray(r)}const im=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],sm=["initial",...im];function hf(r){return df(r.animate)||sm.some(e=>El(r[e]))}function A1(r){return!!(hf(r)||r.variants)}function pT(r,e,n){for(const i in e){const o=e[i],l=n[i];if(Zt(o))r.addValue(i,o);else if(Zt(l))r.addValue(i,Ur(o,{owner:r}));else if(l!==o)if(r.hasValue(i)){const u=r.getValue(i);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=r.getStaticValue(i);r.addValue(i,Ur(u!==void 0?u:o,{owner:r}))}}for(const i in n)e[i]===void 0&&r.removeValue(i);return e}const Wc={current:null},om={current:!1},mT=typeof window<"u";function O1(){if(om.current=!0,!!mT)if(window.matchMedia){const r=window.matchMedia("(prefers-reduced-motion)"),e=()=>Wc.current=r.matches;r.addEventListener("change",e),e()}else Wc.current=!1}const zy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Uc={};function z1(r){Uc=r}function gT(){return Uc}class yT{scrapeMotionValuesFromProps(e,n,i){return{}}constructor({parent:e,props:n,presenceContext:i,reducedMotionConfig:o,skipAnimations:l,blockInitialAnimation:u,visualState:c},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Xp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const w=En.now();this.renderScheduledAt<w&&(this.renderScheduledAt=w,He.render(this.render,!1,!0))};const{latestValues:p,renderState:m}=c;this.latestValues=p,this.baseTarget={...p},this.initialValues=n.initial?{...p}:{},this.renderState=m,this.parent=e,this.props=n,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.skipAnimationsConfig=l,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=hf(n),this.isVariantNode=A1(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:v,...x}=this.scrapeMotionValuesFromProps(n,{},this);for(const w in x){const b=x[w];p[w]!==void 0&&Zt(b)&&b.set(p[w])}}mount(e){var n,i;if(this.hasBeenMounted)for(const o in this.initialValues)(n=this.values.get(o))==null||n.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];this.current=e,hT.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((o,l)=>this.bindToMotionValue(l,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(om.current||O1(),this.shouldReduceMotion=Wc.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(i=this.parent)==null||i.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var e;this.projection&&this.projection.unmount(),Pr(this.notifyUpdate),Pr(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(e=this.parent)==null||e.removeChild(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const i=this.features[n];i&&(i.unmount(),i.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,n){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),n.accelerate&&v1.has(e)&&this.current instanceof HTMLElement){const{factory:u,keyframes:c,times:d,ease:p,duration:m}=n.accelerate,v=new g1({element:this.current,name:e,keyframes:c,times:d,ease:p,duration:lr(m)}),x=u(v);this.valueSubscriptions.set(e,()=>{x(),v.cancel()});return}const i=ca.has(e);i&&this.onBindTransform&&this.onBindTransform();const o=n.on("change",u=>{this.latestValues[e]=u,this.props.onUpdate&&He.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let l;typeof window<"u"&&window.MotionCheckAppearSync&&(l=window.MotionCheckAppearSync(this,e,n)),this.valueSubscriptions.set(e,()=>{o(),l&&l()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Uc){const n=Uc[e];if(!n)continue;const{isEnabled:i,Feature:o}=n;if(!this.features[e]&&o&&i(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):At()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,n){this.latestValues[e]=n}update(e,n){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let i=0;i<zy.length;i++){const o=zy[i];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=pT(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(e),()=>n.variantChildren.delete(e)}addValue(e,n){const i=this.values.get(e);n!==i&&(i&&this.removeValue(e),this.bindToMotionValue(e,n),this.values.set(e,n),this.latestValues[e]=n.get())}removeValue(e){this.values.delete(e);const n=this.valueSubscriptions.get(e);n&&(n(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,n){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return i===void 0&&n!==void 0&&(i=Ur(n===null?void 0:n,{owner:this}),this.addValue(e,i)),i}readValue(e,n){let i=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return i!=null&&(typeof i=="string"&&(Ax(i)||zx(i))?i=parseFloat(i):!dT(i)&&$r.test(n)&&(i=P1(e,n)),this.setBaseTarget(e,Zt(i)?i.get():i)),Zt(i)?i.get():i}setBaseTarget(e,n){this.baseTarget[e]=n}getBaseTarget(e){var l;const{initial:n}=this.props;let i;if(typeof n=="string"||typeof n=="object"){const u=Jp(this.props,n,(l=this.presenceContext)==null?void 0:l.custom);u&&(i=u[e])}if(n&&i!==void 0)return i;const o=this.getBaseTargetFromProps(this.props,e);return o!==void 0&&!Zt(o)?o:this.initialValues[e]!==void 0&&i===void 0?void 0:this.baseTarget[e]}on(e,n){return this.events[e]||(this.events[e]=new Ap),this.events[e].add(n)}notify(e,...n){this.events[e]&&this.events[e].notify(...n)}scheduleRenderMicrotask(){ea.render(this.render)}}class I1 extends yT{constructor(){super(...arguments),this.KeyframeResolver=$k}sortInstanceNodePosition(e,n){return e.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(e,n){const i=e.style;return i?i[n]:void 0}removeValueFromRenderState(e,{vars:n,style:i}){delete n[e],delete i[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Zt(e)&&(this.childSubscription=e.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class ys{constructor(e){this.isMounted=!1,this.node=e}update(){}}function V1({top:r,left:e,right:n,bottom:i}){return{x:{min:e,max:n},y:{min:r,max:i}}}function vT({x:r,y:e}){return{top:e.min,right:r.max,bottom:e.max,left:r.min}}function xT(r,e){if(!e)return r;const n=e({x:r.left,y:r.top}),i=e({x:r.right,y:r.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}function ch(r){return r===void 0||r===1}function rp({scale:r,scaleX:e,scaleY:n}){return!ch(r)||!ch(e)||!ch(n)}function Os(r){return rp(r)||B1(r)||r.z||r.rotate||r.rotateX||r.rotateY||r.skewX||r.skewY}function B1(r){return Iy(r.x)||Iy(r.y)}function Iy(r){return r&&r!=="0%"}function $c(r,e,n){const i=r-n,o=e*i;return n+o}function Vy(r,e,n,i,o){return o!==void 0&&(r=$c(r,o,i)),$c(r,n,i)+e}function ip(r,e=0,n=1,i,o){r.min=Vy(r.min,e,n,i,o),r.max=Vy(r.max,e,n,i,o)}function H1(r,{x:e,y:n}){ip(r.x,e.translate,e.scale,e.originPoint),ip(r.y,n.translate,n.scale,n.originPoint)}const By=.999999999999,Hy=1.0000000000001;function wT(r,e,n,i=!1){var c;const o=n.length;if(!o)return;e.x=e.y=1;let l,u;for(let d=0;d<o;d++){l=n[d],u=l.projectionDelta;const{visualElement:p}=l.options;p&&p.props.style&&p.props.style.display==="contents"||(i&&l.options.layoutScroll&&l.scroll&&l!==l.root&&(si(r.x,-l.scroll.offset.x),si(r.y,-l.scroll.offset.y)),u&&(e.x*=u.x.scale,e.y*=u.y.scale,H1(r,u)),i&&Os(l.latestValues)&&Tc(r,l.latestValues,(c=l.layout)==null?void 0:c.layoutBox))}e.x<Hy&&e.x>By&&(e.x=1),e.y<Hy&&e.y>By&&(e.y=1)}function si(r,e){r.min+=e,r.max+=e}function Wy(r,e,n,i,o=.5){const l=qe(r.min,r.max,o);ip(r,e,n,l,i)}function Uy(r,e){return typeof r=="string"?parseFloat(r)/100*(e.max-e.min):r}function Tc(r,e,n){const i=n??r;Wy(r.x,Uy(e.x,i.x),e.scaleX,e.scale,e.originX),Wy(r.y,Uy(e.y,i.y),e.scaleY,e.scale,e.originY)}function W1(r,e){return V1(xT(r.getBoundingClientRect(),e))}function _T(r,e,n){const i=W1(r,n),{scroll:o}=e;return o&&(si(i.x,o.offset.x),si(i.y,o.offset.y)),i}const ST={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},bT=ua.length;function kT(r,e,n){let i="",o=!0;for(let u=0;u<bT;u++){const c=ua[u],d=r[c];if(d===void 0)continue;let p=!0;if(typeof d=="number")p=d===(c.startsWith("scale")?1:0);else{const m=parseFloat(d);p=c.startsWith("scale")?m===1:m===0}if(!p||n){const m=tp(d,Hc[c]);if(!p){o=!1;const v=ST[c]||c;i+=`${v}(${m}) `}n&&(e[c]=m)}}const l=r.pathRotation;return l&&(o=!1,i+=`rotate(${tp(l,Hc.pathRotation)}) `),i=i.trim(),n?i=n(e,o?"":i):o&&(i="none"),i}function am(r,e,n){const{style:i,vars:o,transformOrigin:l}=r;let u=!1,c=!1;for(const d in e){const p=e[d];if(ca.has(d)){u=!0;continue}else if(Zx(d)){o[d]=p;continue}else{const m=tp(p,Hc[d]);d.startsWith("origin")?(c=!0,l[d]=m):i[d]=m}}if(e.transform||(u||n?i.transform=kT(e,r.transform,n):i.transform&&(i.transform="none")),c){const{originX:d="50%",originY:p="50%",originZ:m=0}=l;i.transformOrigin=`${d} ${p} ${m}`}}function U1(r,{style:e,vars:n},i,o){const l=r.style;let u;for(u in e)l[u]=e[u];o==null||o.applyProjectionStyles(l,i);for(u in n)l.setProperty(u,n[u])}function $y(r,e){return e.max===e.min?0:r/(e.max-e.min)*100}const $a={correct:(r,e)=>{if(!e.target)return r;if(typeof r=="string")if(le.test(r))r=parseFloat(r);else return r;const n=$y(r,e.target.x),i=$y(r,e.target.y);return`${n}% ${i}%`}},TT={correct:(r,{treeScale:e,projectionDelta:n})=>{const i=r,o=$r.parse(r);if(o.length>5)return i;const l=$r.createTransformer(r),u=typeof o[0]!="number"?1:0,c=n.x.scale*e.x,d=n.y.scale*e.y;o[0+u]/=c,o[1+u]/=d;const p=qe(c,d,.5);return typeof o[2+u]=="number"&&(o[2+u]/=p),typeof o[3+u]=="number"&&(o[3+u]/=p),l(o)}},sp={borderRadius:{...$a,applyTo:[...tm]},borderTopLeftRadius:$a,borderTopRightRadius:$a,borderBottomLeftRadius:$a,borderBottomRightRadius:$a,boxShadow:TT};function $1(r,{layout:e,layoutId:n}){return ca.has(r)||r.startsWith("origin")||(e||n!==void 0)&&(!!sp[r]||r==="opacity")}function lm(r,e,n){var u;const i=r.style,o=e==null?void 0:e.style,l={};if(!i)return l;for(const c in i)(Zt(i[c])||o&&Zt(o[c])||$1(c,r)||((u=n==null?void 0:n.getValue(c))==null?void 0:u.liveStyle)!==void 0)&&(l[c]=i[c]);return l}function ET(r){return window.getComputedStyle(r)}class CT extends I1{constructor(){super(...arguments),this.type="html",this.renderInstance=U1}mount(e){cf(!!e.style),super.mount(e)}readValueFromInstance(e,n){var i;if(ca.has(n))return(i=this.projection)!=null&&i.isProjecting?Uh(n):Gb(e,n);{const o=ET(e),l=(Zx(n)?o.getPropertyValue(n):o[n])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(e,{transformPagePoint:n}){return W1(e,n)}build(e,n,i){am(e,n,i.transformTemplate)}scrapeMotionValuesFromProps(e,n,i){return lm(e,n,i)}}const PT={offset:"stroke-dashoffset",array:"stroke-dasharray"},jT={offset:"strokeDashoffset",array:"strokeDasharray"};function FT(r,e,n=1,i=0,o=!0){r.pathLength=1;const l=o?PT:jT;r[l.offset]=`${-i}`,r[l.array]=`${e} ${n}`}const NT=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Y1(r,{attrX:e,attrY:n,attrScale:i,pathLength:o,pathSpacing:l=1,pathOffset:u=0,...c},d,p,m){if(am(r,c,p),d){r.style.viewBox&&(r.attrs.viewBox=r.style.viewBox);return}r.attrs=r.style,r.style={};const{attrs:v,style:x}=r;v.transform&&(x.transform=v.transform,delete v.transform),(x.transform||v.transformOrigin)&&(x.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),x.transform&&(x.transformBox=(m==null?void 0:m.transformBox)??"fill-box",delete v.transformBox);for(const w of NT)v[w]!==void 0&&(x[w]=v[w],delete v[w]);e!==void 0&&(v.x=e),n!==void 0&&(v.y=n),i!==void 0&&(v.scale=i),o!==void 0&&FT(v,o,l,u,!1)}const X1=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),G1=r=>typeof r=="string"&&r.toLowerCase()==="svg";function MT(r,e,n,i){U1(r,e,void 0,i);for(const o in e.attrs)r.setAttribute(X1.has(o)?o:em(o),e.attrs[o])}function K1(r,e,n){const i=lm(r,e,n);for(const o in r)if(Zt(r[o])||Zt(e[o])){const l=ua.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;i[l]=r[o]}return i}class LT extends I1{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=At}getBaseTargetFromProps(e,n){return e[n]}readValueFromInstance(e,n){if(ca.has(n)){const i=C1(n);return i&&i.default||0}return n=X1.has(n)?n:em(n),e.getAttribute(n)}scrapeMotionValuesFromProps(e,n,i){return K1(e,n,i)}build(e,n,i){Y1(e,n,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(e,n,i,o){MT(e,n,i,o)}mount(e){this.isSVGTag=G1(e.tagName),super.mount(e)}}const DT=sm.length;function q1(r){if(!r)return;if(!r.isControllingVariants){const n=r.parent?q1(r.parent)||{}:{};return r.props.initial!==void 0&&(n.initial=r.props.initial),n}const e={};for(let n=0;n<DT;n++){const i=sm[n],o=r.props[i];(El(o)||o===!1)&&(e[i]=o)}return e}function Q1(r,e){if(!Array.isArray(e))return!1;const n=e.length;if(n!==r.length)return!1;for(let i=0;i<n;i++)if(e[i]!==r[i])return!1;return!0}const RT=[...im].reverse(),AT=im.length;function OT(r){return e=>Promise.all(e.map(({animation:n,options:i})=>Dk(r,n,i)))}function zT(r){let e=OT(r),n=Yy(),i=!0,o=!1;const l=p=>(m,v)=>{var w;const x=Xs(r,v,p==="exit"?(w=r.presenceContext)==null?void 0:w.custom:void 0);if(x){const{transition:b,transitionEnd:S,...k}=x;m={...m,...k,...S}}return m};function u(p){e=p(r)}function c(p){const{props:m}=r,v=q1(r.parent)||{},x=[],w=new Set;let b={},S=1/0;for(let C=0;C<AT;C++){const j=RT[C],F=n[j],P=m[j]!==void 0?m[j]:v[j],R=El(P),z=j===p?F.isActive:null;z===!1&&(S=C);let D=P===v[j]&&P!==m[j]&&R;if(D&&(i||o)&&r.manuallyAnimateOnMount&&(D=!1),F.protectedKeys={...b},!F.isActive&&z===null||!P&&!F.prevProp||df(P)||typeof P=="boolean")continue;if(j==="exit"&&F.isActive&&z!==!0){F.prevResolvedValues&&(b={...b,...F.prevResolvedValues});continue}const I=IT(F.prevProp,P);let H=I||j===p&&F.isActive&&!D&&R||C>S&&R,O=!1;const J=Array.isArray(P)?P:[P];let Y=J.reduce(l(j),{});z===!1&&(Y={});const{prevResolvedValues:he={}}=F,se={...he,...Y},pe=U=>{H=!0,w.has(U)&&(O=!0,w.delete(U)),F.needsAnimating[U]=!0;const Q=r.getValue(U);Q&&(Q.liveStyle=!1)};for(const U in se){const Q=Y[U],E=he[U];if(b.hasOwnProperty(U))continue;let M=!1;qh(Q)&&qh(E)?M=!Q1(Q,E)||I:M=Q!==E,M?Q!=null?pe(U):w.add(U):Q!==void 0&&w.has(U)?pe(U):F.protectedKeys[U]=!0}F.prevProp=P,F.prevResolvedValues=Y,F.isActive&&(b={...b,...Y}),(i||o)&&r.blockInitialAnimation&&(H=!1);const ce=D&&I;H&&(!ce||O)&&x.push(...J.map(U=>{const Q={type:j};if(typeof U=="string"&&(i||o)&&!ce&&r.manuallyAnimateOnMount&&r.parent){const{parent:E}=r,M=Xs(E,U);if(E.enteringChildren&&M){const{delayChildren:$}=M.transition||{};Q.delay=x1(E.enteringChildren,r,$)}}return{animation:U,options:Q}}))}if(w.size){const C={};if(typeof m.initial!="boolean"){const j=Xs(r,Array.isArray(m.initial)?m.initial[0]:m.initial);j&&j.transition&&(C.transition=j.transition)}w.forEach(j=>{const F=r.getBaseTarget(j),P=r.getValue(j);P&&(P.liveStyle=!0),C[j]=F??null}),x.push({animation:C})}let k=!!x.length;return i&&(m.initial===!1||m.initial===m.animate)&&!r.manuallyAnimateOnMount&&(k=!1),i=!1,o=!1,k?e(x):Promise.resolve()}function d(p,m){var x;if(n[p].isActive===m)return Promise.resolve();(x=r.variantChildren)==null||x.forEach(w=>{var b;return(b=w.animationState)==null?void 0:b.setActive(p,m)}),n[p].isActive=m;const v=c(p);for(const w in n)n[w].protectedKeys={};return v}return{animateChanges:c,setActive:d,setAnimateFunction:u,getState:()=>n,reset:()=>{n=Yy(),o=!0}}}function IT(r,e){return typeof e=="string"?e!==r:Array.isArray(e)?!Q1(e,r):!1}function Ds(r=!1){return{isActive:r,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Yy(){return{animate:Ds(!0),whileInView:Ds(),whileHover:Ds(),whileTap:Ds(),whileDrag:Ds(),whileFocus:Ds(),exit:Ds()}}function op(r,e){r.min=e.min,r.max=e.max}function Br(r,e){op(r.x,e.x),op(r.y,e.y)}function Xy(r,e){r.translate=e.translate,r.scale=e.scale,r.originPoint=e.originPoint,r.origin=e.origin}const Z1=1e-4,VT=1-Z1,BT=1+Z1,J1=.01,HT=0-J1,WT=0+J1;function Cn(r){return r.max-r.min}function UT(r,e,n){return Math.abs(r-e)<=n}function Gy(r,e,n,i=.5){r.origin=i,r.originPoint=qe(e.min,e.max,r.origin),r.scale=Cn(n)/Cn(e),r.translate=qe(n.min,n.max,r.origin)-r.originPoint,(r.scale>=VT&&r.scale<=BT||isNaN(r.scale))&&(r.scale=1),(r.translate>=HT&&r.translate<=WT||isNaN(r.translate))&&(r.translate=0)}function dl(r,e,n,i){Gy(r.x,e.x,n.x,i?i.originX:void 0),Gy(r.y,e.y,n.y,i?i.originY:void 0)}function Ky(r,e,n,i=0){const o=i?qe(n.min,n.max,i):n.min;r.min=o+e.min,r.max=r.min+Cn(e)}function $T(r,e,n,i){Ky(r.x,e.x,n.x,i==null?void 0:i.x),Ky(r.y,e.y,n.y,i==null?void 0:i.y)}function qy(r,e,n,i=0){const o=i?qe(n.min,n.max,i):n.min;r.min=e.min-o,r.max=r.min+Cn(e)}function Yc(r,e,n,i){qy(r.x,e.x,n.x,i==null?void 0:i.x),qy(r.y,e.y,n.y,i==null?void 0:i.y)}function Qy(r,e,n,i,o){return r-=e,r=$c(r,1/n,i),o!==void 0&&(r=$c(r,1/o,i)),r}function YT(r,e=0,n=1,i=.5,o,l=r,u=r){if(ui.test(e)&&(e=parseFloat(e),e=qe(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=qe(l.min,l.max,i);r===l&&(c-=e),r.min=Qy(r.min,e,n,c,o),r.max=Qy(r.max,e,n,c,o)}function Zy(r,e,[n,i,o],l,u){YT(r,e[n],e[i],e[o],e.scale,l,u)}const XT=["x","scaleX","originX"],GT=["y","scaleY","originY"];function Jy(r,e,n,i){Zy(r.x,e,XT,n?n.x:void 0,i?i.x:void 0),Zy(r.y,e,GT,n?n.y:void 0,i?i.y:void 0)}function ev(r){return r.translate===0&&r.scale===1}function ew(r){return ev(r.x)&&ev(r.y)}function tv(r,e){return r.min===e.min&&r.max===e.max}function KT(r,e){return tv(r.x,e.x)&&tv(r.y,e.y)}function nv(r,e){return Math.round(r.min)===Math.round(e.min)&&Math.round(r.max)===Math.round(e.max)}function tw(r,e){return nv(r.x,e.x)&&nv(r.y,e.y)}function rv(r){return Cn(r.x)/Cn(r.y)}function iv(r,e){return r.translate===e.translate&&r.scale===e.scale&&r.originPoint===e.originPoint}function ni(r){return[r("x"),r("y")]}function qT(r,e,n){let i="";const o=r.x.translate/e.x,l=r.y.translate/e.y,u=(n==null?void 0:n.z)||0;if((o||l||u)&&(i=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(i+=`scale(${1/e.x}, ${1/e.y}) `),n){const{transformPerspective:p,rotate:m,pathRotation:v,rotateX:x,rotateY:w,skewX:b,skewY:S}=n;p&&(i=`perspective(${p}px) ${i}`),m&&(i+=`rotate(${m}deg) `),v&&(i+=`rotate(${v}deg) `),x&&(i+=`rotateX(${x}deg) `),w&&(i+=`rotateY(${w}deg) `),b&&(i+=`skewX(${b}deg) `),S&&(i+=`skewY(${S}deg) `)}const c=r.x.scale*e.x,d=r.y.scale*e.y;return(c!==1||d!==1)&&(i+=`scale(${c}, ${d})`),i||"none"}const QT=tm.length,sv=r=>typeof r=="string"?parseFloat(r):r,ov=r=>typeof r=="number"||le.test(r);function ZT(r,e,n,i,o,l){o?(r.opacity=qe(0,n.opacity??1,JT(i)),r.opacityExit=qe(e.opacity??1,0,eE(i))):l&&(r.opacity=qe(e.opacity??1,n.opacity??1,i));for(let u=0;u<QT;u++){const c=tm[u];let d=av(e,c),p=av(n,c);if(d===void 0&&p===void 0)continue;d||(d=0),p||(p=0),d===0||p===0||ov(d)===ov(p)?(r[c]=Math.max(qe(sv(d),sv(p),i),0),(ui.test(p)||ui.test(d))&&(r[c]+="%")):r[c]=p}(e.rotate||n.rotate)&&(r.rotate=qe(e.rotate||0,n.rotate||0,i))}function av(r,e){return r[e]!==void 0?r[e]:r.borderRadius}const JT=nw(0,.5,Yx),eE=nw(.5,.95,Bn);function nw(r,e,n){return i=>i<r?0:i>e?1:n(Zo(r,e,i))}function tE(r,e,n){const i=Zt(r)?r:Ur(r);return i.start(Zp("",i,e,n)),i.animation}function Cl(r,e,n,i={passive:!0}){return r.addEventListener(e,n,i),()=>r.removeEventListener(e,n,i)}const nE=(r,e)=>r.depth-e.depth;class rE{constructor(){this.children=[],this.isDirty=!1}add(e){Rp(this.children,e),this.isDirty=!0}remove(e){Oc(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(nE),this.isDirty=!1,this.children.forEach(e)}}function iE(r,e){const n=En.now(),i=({timestamp:o})=>{const l=o-n;l>=e&&(Pr(i),r(l-e))};return He.setup(i,!0),()=>Pr(i)}function Ec(r){return Zt(r)?r.get():r}class sE{constructor(){this.members=[]}add(e){Rp(this.members,e);for(let n=this.members.length-1;n>=0;n--){const i=this.members[n];if(i===e||i===this.lead||i===this.prevLead)continue;const o=i.instance;(!o||o.isConnected===!1)&&!i.snapshot&&(Oc(this.members,i),i.unmount())}e.scheduleRender()}remove(e){if(Oc(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(e){var n;for(let i=this.members.indexOf(e)-1;i>=0;i--){const o=this.members[i];if(o.isPresent!==!1&&((n=o.instance)==null?void 0:n.isConnected)!==!1)return this.promote(o),!0}return!1}promote(e,n){var o;const i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.updateSnapshot(),e.scheduleRender();const{layoutDependency:l}=i.options,{layoutDependency:u}=e.options;(l===void 0||l!==u)&&(e.resumeFrom=i,n&&(i.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),(o=e.root)!=null&&o.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{var n,i,o,l,u;(i=(n=e.options).onExitComplete)==null||i.call(n),(u=(o=e.resumingFrom)==null?void 0:(l=o.options).onExitComplete)==null||u.call(l)})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){var e;(e=this.lead)!=null&&e.snapshot&&(this.lead.snapshot=void 0)}}const Cc={hasAnimatedSinceResize:!0,hasEverUpdated:!1},fh=["","X","Y","Z"],oE=1e3;let aE=0;function dh(r,e,n,i){const{latestValues:o}=e;o[r]&&(n[r]=o[r],e.setStaticValue(r,0),i&&(i[r]=0))}function rw(r){if(r.hasCheckedOptimisedAppear=!0,r.root===r)return;const{visualElement:e}=r.options;if(!e)return;const n=b1(e);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:o,layoutId:l}=r.options;window.MotionCancelOptimisedAnimation(n,"transform",He,!(o||l))}const{parent:i}=r;i&&!i.hasCheckedOptimisedAppear&&rw(i)}function iw({attachResizeListener:r,defaultParent:e,measureScroll:n,checkIsScrollRoot:i,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=aE++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(cE),this.nodes.forEach(gE),this.nodes.forEach(yE),this.nodes.forEach(fE)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new rE)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Ap),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const d=this.eventHandlers.get(u);d&&d.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=rm(u)&&!uT(u),this.instance=u;const{layoutId:c,layout:d,visualElement:p}=this.options;if(p&&!p.current&&p.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||c)&&(this.isLayoutDirty=!0),r){let m,v=0;const x=()=>this.root.updateBlockedByResize=!1;He.read(()=>{v=window.innerWidth}),r(u,()=>{const w=window.innerWidth;w!==v&&(v=w,this.root.updateBlockedByResize=!0,m&&m(),m=iE(x,250),Cc.hasAnimatedSinceResize&&(Cc.hasAnimatedSinceResize=!1,this.nodes.forEach(cv)))})}c&&this.root.registerSharedNode(c,this),this.options.animate!==!1&&p&&(c||d)&&this.addEventListener("didUpdate",({delta:m,hasLayoutChanged:v,hasRelativeLayoutChanged:x,layout:w})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const b=this.options.transition||p.getDefaultTransition()||SE,{onLayoutAnimationStart:S,onLayoutAnimationComplete:k}=p.getProps(),C=!this.targetLayout||!tw(this.targetLayout,w),j=!v&&x;if(this.options.layoutRoot||this.resumeFrom||j||v&&(C||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const F={...Qp(b,"layout"),onPlay:S,onComplete:k};(p.shouldReduceMotion||this.options.layoutRoot)&&(F.delay=0,F.type=!1),this.startAnimation(F),this.setAnimationOrigin(m,j,F.path)}else v||cv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=w})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Pr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(vE),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&rw(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const v=this.path[m];v.shouldResetTransform=!0,(typeof v.latestValues.x=="string"||typeof v.latestValues.y=="string")&&(v.isLayoutDirty=!0),v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const p=this.getTransformTemplate();this.prevTransformTemplateValue=p?p(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(hE),this.nodes.forEach(lv);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(uv);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(pE),this.nodes.forEach(mE),this.nodes.forEach(lE),this.nodes.forEach(uE)):this.nodes.forEach(uv),this.clearAllSnapshots();const c=En.now();Xt.delta=Yr(0,1e3/60,c-Xt.timestamp),Xt.timestamp=c,Xt.isProcessing=!0,rh.update.process(Xt),rh.preRender.process(Xt),rh.render.process(Xt),Xt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,ea.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(dE),this.sharedNodes.forEach(xE)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,He.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){He.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Cn(this.snapshot.measuredBox.x)&&!Cn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=At()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c&&this.instance){const d=i(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!ew(this.projectionDelta),d=this.getTransformTemplate(),p=d?d(this.latestValues,""):void 0,m=p!==this.prevTransformTemplateValue;u&&this.instance&&(c||Os(this.latestValues)||m)&&(o(this.instance,p),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let d=this.removeElementScroll(c);return u&&(d=this.removeTransform(d)),bE(d),{animationId:this.root.animationId,measuredBox:c,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var p;const{visualElement:u}=this.options;if(!u)return At();const c=u.measureViewportBox();if(!(((p=this.scroll)==null?void 0:p.wasRoot)||this.path.some(kE))){const{scroll:m}=this.root;m&&(si(c.x,m.offset.x),si(c.y,m.offset.y))}return c}removeElementScroll(u){var d;const c=At();if(Br(c,u),(d=this.scroll)!=null&&d.wasRoot)return c;for(let p=0;p<this.path.length;p++){const m=this.path[p],{scroll:v,options:x}=m;m!==this.root&&v&&x.layoutScroll&&(v.wasRoot&&Br(c,u),si(c.x,v.offset.x),si(c.y,v.offset.y))}return c}applyTransform(u,c=!1,d){var m,v;const p=d||At();Br(p,u);for(let x=0;x<this.path.length;x++){const w=this.path[x];!c&&w.options.layoutScroll&&w.scroll&&w!==w.root&&(si(p.x,-w.scroll.offset.x),si(p.y,-w.scroll.offset.y)),Os(w.latestValues)&&Tc(p,w.latestValues,(m=w.layout)==null?void 0:m.layoutBox)}return Os(this.latestValues)&&Tc(p,this.latestValues,(v=this.layout)==null?void 0:v.layoutBox),p}removeTransform(u){var d;const c=At();Br(c,u);for(let p=0;p<this.path.length;p++){const m=this.path[p];if(!Os(m.latestValues))continue;let v;m.instance&&(rp(m.latestValues)&&m.updateSnapshot(),v=At(),Br(v,m.measurePageBox())),Jy(c,m.latestValues,(d=m.snapshot)==null?void 0:d.layoutBox,v)}return Os(this.latestValues)&&Jy(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Xt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var w;const c=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=c.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=c.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=c.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==c;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(w=this.parent)!=null&&w.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:m,layoutId:v}=this.options;if(!this.layout||!(m||v))return;this.resolvedRelativeTargetAt=Xt.timestamp;const x=this.getClosestProjectingParent();x&&this.linkedParentVersion!==x.layoutVersion&&!x.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&x&&x.layout?this.createRelativeTarget(x,this.layout.layoutBox,x.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=At(),this.targetWithTransforms=At()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),$T(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Br(this.target,this.layout.layoutBox),H1(this.target,this.targetDelta)):Br(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&x&&!!x.resumingFrom==!!this.resumingFrom&&!x.options.layoutScroll&&x.target&&this.animationProgress!==1?this.createRelativeTarget(x,this.target,x.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||rp(this.parent.latestValues)||B1(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,c,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=At(),this.relativeTargetOrigin=At(),Yc(this.relativeTargetOrigin,c,d,this.options.layoutAnchor||void 0),Br(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var b;const u=this.getLead(),c=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(b=this.parent)!=null&&b.isProjectionDirty)&&(d=!1),c&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===Xt.timestamp&&(d=!1),d)return;const{layout:p,layoutId:m}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||m))return;Br(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,x=this.treeScale.y;wT(this.layoutCorrected,this.treeScale,this.path,c),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=At());const{target:w}=u;if(!w){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Xy(this.prevProjectionDelta.x,this.projectionDelta.x),Xy(this.prevProjectionDelta.y,this.projectionDelta.y)),dl(this.projectionDelta,this.layoutCorrected,w,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==x||!iv(this.projectionDelta.x,this.prevProjectionDelta.x)||!iv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",w))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)==null||c.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Vo(),this.projectionDelta=Vo(),this.projectionDeltaWithTransform=Vo()}setAnimationOrigin(u,c=!1,d){const p=this.snapshot,m=p?p.latestValues:{},v={...this.latestValues},x=Vo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const w=At(),b=p?p.source:void 0,S=this.layout?this.layout.source:void 0,k=b!==S,C=this.getStack(),j=!C||C.members.length<=1,F=!!(k&&!j&&this.options.crossfade===!0&&!this.path.some(_E));this.animationProgress=0;let P;const R=d==null?void 0:d.interpolateProjection(u);this.mixTargetDelta=z=>{const D=z/1e3,I=R==null?void 0:R(D);I?(x.x.translate=I.x,x.x.scale=qe(u.x.scale,1,D),x.x.origin=u.x.origin,x.x.originPoint=u.x.originPoint,x.y.translate=I.y,x.y.scale=qe(u.y.scale,1,D),x.y.origin=u.y.origin,x.y.originPoint=u.y.originPoint):(fv(x.x,u.x,D),fv(x.y,u.y,D)),this.setTargetDelta(x),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Yc(w,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),wE(this.relativeTarget,this.relativeTargetOrigin,w,D),P&&KT(this.relativeTarget,P)&&(this.isProjectionDirty=!1),P||(P=At()),Br(P,this.relativeTarget)),k&&(this.animationValues=v,ZT(v,m,this.latestValues,D,F,j)),I&&I.rotate!==void 0&&(this.animationValues||(this.animationValues=v),this.animationValues.pathRotation=I.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=D},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var c,d,p;this.notifyListeners("animationStart"),(c=this.currentAnimation)==null||c.stop(),(p=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||p.stop(),this.pendingAnimation&&(Pr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=He.update(()=>{Cc.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Ur(0)),this.motionValue.jump(0,!1),this.currentAnimation=tE(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),u.onUpdate&&u.onUpdate(m)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(oE),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:d,layout:p,latestValues:m}=u;if(!(!c||!d||!p)){if(this!==u&&this.layout&&p&&sw(this.options.animationType,this.layout.layoutBox,p.layoutBox)){d=this.target||At();const v=Cn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+v;const x=Cn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+x}Br(c,d),Tc(c,m),dl(this.projectionDeltaWithTransform,this.layoutCorrected,c,m)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new sE),this.sharedNodes.get(u).add(c);const p=c.options.initialPromotionConfig;c.promote({transition:p?p.transition:void 0,preserveFollowOpacity:p&&p.shouldPreserveFollowOpacity?p.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var c;const{layoutId:u}=this.options;return u?((c=this.getStack())==null?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:u}=this.options;return u?(c=this.getStack())==null?void 0:c.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:d}={}){const p=this.getStack();p&&p.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(c=!0),!c)return;const p={};d.z&&dh("z",u,p,this.animationValues);for(let m=0;m<fh.length;m++)dh(`rotate${fh[m]}`,u,p,this.animationValues),dh(`skew${fh[m]}`,u,p,this.animationValues);u.render();for(const m in p)u.setStaticValue(m,p[m]),this.animationValues&&(this.animationValues[m]=p[m]);u.scheduleRender()}applyProjectionStyles(u,c){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=Ec(c==null?void 0:c.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=Ec(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!Os(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const m=p.animationValues||p.latestValues;this.applyTransformsToTarget();let v=qT(this.projectionDeltaWithTransform,this.treeScale,m);d&&(v=d(m,v)),u.transform=v;const{x,y:w}=this.projectionDelta;u.transformOrigin=`${x.origin*100}% ${w.origin*100}% 0`,p.animationValues?u.opacity=p===this?m.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:m.opacityExit:u.opacity=p===this?m.opacity!==void 0?m.opacity:"":m.opacityExit!==void 0?m.opacityExit:0;for(const b in sp){if(m[b]===void 0)continue;const{correct:S,applyTo:k,isCSSVariable:C}=sp[b],j=v==="none"?m[b]:S(m[b],p);if(k){const F=k.length;for(let P=0;P<F;P++)u[k[P]]=j}else C?this.options.visualElement.renderState.vars[b]=j:u[b]=j}this.options.layoutId&&(u.pointerEvents=p===this?Ec(c==null?void 0:c.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)==null?void 0:c.stop()}),this.root.nodes.forEach(lv),this.root.sharedNodes.clear()}}}function lE(r){r.updateLayout()}function uE(r){var n;const e=((n=r.resumeFrom)==null?void 0:n.snapshot)||r.snapshot;if(r.isLead()&&r.layout&&e&&r.hasListeners("didUpdate")){const{layoutBox:i,measuredBox:o}=r.layout,{animationType:l}=r.options,u=e.source!==r.layout.source;if(l==="size")ni(v=>{const x=u?e.measuredBox[v]:e.layoutBox[v],w=Cn(x);x.min=i[v].min,x.max=x.min+w});else if(l==="x"||l==="y"){const v=l==="x"?"y":"x";op(u?e.measuredBox[v]:e.layoutBox[v],i[v])}else sw(l,e.layoutBox,i)&&ni(v=>{const x=u?e.measuredBox[v]:e.layoutBox[v],w=Cn(i[v]);x.max=x.min+w,r.relativeTarget&&!r.currentAnimation&&(r.isProjectionDirty=!0,r.relativeTarget[v].max=r.relativeTarget[v].min+w)});const c=Vo();dl(c,i,e.layoutBox);const d=Vo();u?dl(d,r.applyTransform(o,!0),e.measuredBox):dl(d,i,e.layoutBox);const p=!ew(c);let m=!1;if(!r.resumeFrom){const v=r.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:x,layout:w}=v;if(x&&w){const b=r.options.layoutAnchor||void 0,S=At();Yc(S,e.layoutBox,x.layoutBox,b);const k=At();Yc(k,i,w.layoutBox,b),tw(S,k)||(m=!0),v.options.layoutRoot&&(r.relativeTarget=k,r.relativeTargetOrigin=S,r.relativeParent=v)}}}r.notifyListeners("didUpdate",{layout:i,snapshot:e,delta:d,layoutDelta:c,hasLayoutChanged:p,hasRelativeLayoutChanged:m})}else if(r.isLead()){const{onExitComplete:i}=r.options;i&&i()}r.options.transition=void 0}function cE(r){r.parent&&(r.isProjecting()||(r.isProjectionDirty=r.parent.isProjectionDirty),r.isSharedProjectionDirty||(r.isSharedProjectionDirty=!!(r.isProjectionDirty||r.parent.isProjectionDirty||r.parent.isSharedProjectionDirty)),r.isTransformDirty||(r.isTransformDirty=r.parent.isTransformDirty))}function fE(r){r.isProjectionDirty=r.isSharedProjectionDirty=r.isTransformDirty=!1}function dE(r){r.clearSnapshot()}function lv(r){r.clearMeasurements()}function hE(r){r.isLayoutDirty=!0,r.updateLayout()}function uv(r){r.isLayoutDirty=!1}function pE(r){r.isAnimationBlocked&&r.layout&&!r.isLayoutDirty&&(r.snapshot=r.layout,r.isLayoutDirty=!0)}function mE(r){const{visualElement:e}=r.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),r.resetTransform()}function cv(r){r.finishAnimation(),r.targetDelta=r.relativeTarget=r.target=void 0,r.isProjectionDirty=!0}function gE(r){r.resolveTargetDelta()}function yE(r){r.calcProjection()}function vE(r){r.resetSkewAndRotation()}function xE(r){r.removeLeadSnapshot()}function fv(r,e,n){r.translate=qe(e.translate,0,n),r.scale=qe(e.scale,1,n),r.origin=e.origin,r.originPoint=e.originPoint}function dv(r,e,n,i){r.min=qe(e.min,n.min,i),r.max=qe(e.max,n.max,i)}function wE(r,e,n,i){dv(r.x,e.x,n.x,i),dv(r.y,e.y,n.y,i)}function _E(r){return r.animationValues&&r.animationValues.opacityExit!==void 0}const SE={duration:.45,ease:[.4,0,.1,1]},hv=r=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(r),pv=hv("applewebkit/")&&!hv("chrome/")?Math.round:Bn;function mv(r){r.min=pv(r.min),r.max=pv(r.max)}function bE(r){mv(r.x),mv(r.y)}function sw(r,e,n){return r==="position"||r==="preserve-aspect"&&!UT(rv(e),rv(n),.2)}function kE(r){var e;return r!==r.root&&((e=r.scroll)==null?void 0:e.wasRoot)}const TE=iw({attachResizeListener:(r,e)=>Cl(r,"resize",e),measureScroll:()=>{var r,e;return{x:document.documentElement.scrollLeft||((r=document.body)==null?void 0:r.scrollLeft)||0,y:document.documentElement.scrollTop||((e=document.body)==null?void 0:e.scrollTop)||0}},checkIsScrollRoot:()=>!0}),hh={current:void 0},ow=iw({measureScroll:r=>({x:r.scrollLeft,y:r.scrollTop}),defaultParent:()=>{if(!hh.current){const r=new TE({});r.mount(window),r.setOptions({layoutScroll:!0}),hh.current=r}return hh.current},resetTransform:(r,e)=>{r.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:r=>window.getComputedStyle(r).position==="fixed"}),ta=G.createContext({transformPagePoint:r=>r,isStatic:!1,reducedMotion:"never"});function gv(r,e){if(typeof r=="function")return r(e);r!=null&&(r.current=e)}function EE(...r){return e=>{let n=!1;const i=r.map(o=>{const l=gv(o,e);return!n&&typeof l=="function"&&(n=!0),l});if(n)return()=>{for(let o=0;o<i.length;o++){const l=i[o];typeof l=="function"?l():gv(r[o],null)}}}}function CE(...r){return G.useCallback(EE(...r),r)}class PE extends G.Component{getSnapshotBeforeUpdate(e){const n=this.props.childRef.current;if(fl(n)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const i=n.offsetParent,o=fl(i)&&i.offsetWidth||0,l=fl(i)&&i.offsetHeight||0,u=getComputedStyle(n),c=this.props.sizeRef.current;c.height=parseFloat(u.height),c.width=parseFloat(u.width),c.top=n.offsetTop,c.left=n.offsetLeft,c.right=o-c.width-c.left,c.bottom=l-c.height-c.top,c.direction=u.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function jE({children:r,isPresent:e,anchorX:n,anchorY:i,root:o,pop:l}){var x;const u=G.useId(),c=G.useRef(null),d=G.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:p}=G.useContext(ta),m=l!==!1?((x=r.props)==null?void 0:x.ref)??(r==null?void 0:r.ref):void 0,v=CE(c,m);return G.useInsertionEffect(()=>{const{width:w,height:b,top:S,left:k,right:C,bottom:j,direction:F}=d.current;if(e||l===!1||!c.current||!w||!b)return;const P=F==="rtl",R=n==="left"?P?`right: ${C}`:`left: ${k}`:P?`left: ${k}`:`right: ${C}`,z=i==="bottom"?`bottom: ${j}`:`top: ${S}`;c.current.dataset.motionPopId=u;const D=document.createElement("style");p&&(D.nonce=p);const I=o??document.head;return I.appendChild(D),D.sheet&&D.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${w}px !important;
            height: ${b}px !important;
            ${R}px !important;
            ${z}px !important;
          }
        `),()=>{var H;(H=c.current)==null||H.removeAttribute("data-motion-pop-id"),I.contains(D)&&I.removeChild(D)}},[e]),y.jsx(PE,{isPresent:e,childRef:c,sizeRef:d,pop:l,children:l===!1?r:G.cloneElement(r,{ref:v})})}const FE=({children:r,initial:e,isPresent:n,onExitComplete:i,custom:o,presenceAffectsLayout:l,mode:u,anchorX:c,anchorY:d,root:p})=>{const m=ji(NE),v=G.useId(),x=G.useRef(n),w=G.useRef(i);Il(()=>{x.current=n,w.current=i});let b=!0,S=G.useMemo(()=>(b=!1,{id:v,initial:e,isPresent:n,custom:o,onExitComplete:k=>{m.set(k,!0);for(const C of m.values())if(!C)return;i&&i()},register:k=>(m.set(k,!1),()=>{var C;m.delete(k),!x.current&&!m.size&&((C=w.current)==null||C.call(w))})}),[n,m,i]);return l&&b&&(S={...S}),G.useMemo(()=>{m.forEach((k,C)=>m.set(C,!1))},[n]),G.useEffect(()=>{!n&&!m.size&&i&&i()},[n]),r=y.jsx(jE,{pop:u==="popLayout",isPresent:n,anchorX:c,anchorY:d,root:p,children:r}),y.jsx(uf.Provider,{value:S,children:r})};function NE(){return new Map}function aw(r=!0){const e=G.useContext(uf);if(e===null)return[!0,null];const{isPresent:n,onExitComplete:i,register:o}=e,l=G.useId();G.useEffect(()=>{if(r)return o(l)},[r]);const u=G.useCallback(()=>r&&i&&i(l),[l,i,r]);return!n&&i?[!1,u]:[!0]}const Qu=r=>r.key||"";function yv(r){const e=[];return G.Children.forEach(r,n=>{G.isValidElement(n)&&e.push(n)}),e}const Za=({children:r,custom:e,initial:n=!0,onExitComplete:i,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1,anchorX:c="left",anchorY:d="top",root:p})=>{const[m,v]=aw(u),x=G.useMemo(()=>yv(r),[r]),w=u&&!m?[]:x.map(Qu),b=G.useRef(!0),S=G.useRef(x),k=ji(()=>new Map),C=G.useRef(new Set),[j,F]=G.useState(x),[P,R]=G.useState(x);Il(()=>{b.current=!1,S.current=x;for(let I=0;I<P.length;I++){const H=Qu(P[I]);w.includes(H)?(k.delete(H),C.current.delete(H)):k.get(H)!==!0&&k.set(H,!1)}},[P,w.length,w.join("-")]);const z=[];if(x!==j){let I=[...x];for(let H=0;H<P.length;H++){const O=P[H],J=Qu(O);w.includes(J)||(I.splice(H,0,O),z.push(O))}return l==="wait"&&z.length&&(I=z),R(yv(I)),F(x),null}const{forceRender:D}=G.useContext(Dp);return y.jsx(y.Fragment,{children:P.map(I=>{const H=Qu(I),O=u&&!m?!1:x===P||w.includes(H),J=()=>{if(C.current.has(H))return;if(k.has(H))C.current.add(H),k.set(H,!0);else return;let Y=!0;k.forEach(he=>{he||(Y=!1)}),Y&&(D==null||D(),R(S.current),u&&(v==null||v()),i&&i())};return y.jsx(FE,{isPresent:O,initial:!b.current||n?void 0:!1,custom:e,presenceAffectsLayout:o,mode:l,root:p,onExitComplete:O?void 0:J,anchorX:c,anchorY:d,children:I},H)})})},lw=G.createContext({strict:!1}),vv={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let xv=!1;function ME(){if(xv)return;const r={};for(const e in vv)r[e]={isEnabled:n=>vv[e].some(i=>!!n[i])};z1(r),xv=!0}function uw(){return ME(),gT()}function LE(r){const e=uw();for(const n in r)e[n]={...e[n],...r[n]};z1(e)}const DE=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Xc(r){return r.startsWith("while")||r.startsWith("drag")&&r!=="draggable"||r.startsWith("layout")||r.startsWith("onTap")||r.startsWith("onPan")||r.startsWith("onLayout")||DE.has(r)}let cw=r=>!Xc(r);function fw(r){typeof r=="function"&&(cw=e=>e.startsWith("on")?!Xc(e):r(e))}try{fw(require("@emotion/is-prop-valid").default)}catch{}function RE(r,e,n){const i={};for(const o in r)o==="values"&&typeof r.values=="object"||Zt(r[o])||(cw(o)||n===!0&&Xc(o)||!e&&!Xc(o)||r.draggable&&o.startsWith("onDrag"))&&(i[o]=r[o]);return i}function AE({children:r,isValidProp:e,...n}){e&&fw(e);const i=G.useContext(ta);n={...i,...n},n.transition=qp(n.transition,i.transition),n.isStatic=ji(()=>n.isStatic);const o=G.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations]);return y.jsx(ta.Provider,{value:o,children:r})}const pf=G.createContext({});function OE(r,e){if(hf(r)){const{initial:n,animate:i}=r;return{initial:n===!1||El(n)?n:void 0,animate:El(i)?i:void 0}}return r.inherit!==!1?e:{}}function zE(r){const{initial:e,animate:n}=OE(r,G.useContext(pf));return G.useMemo(()=>({initial:e,animate:n}),[wv(e),wv(n)])}function wv(r){return Array.isArray(r)?r.join(" "):r}const um=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function dw(r,e,n){for(const i in e)!Zt(e[i])&&!$1(i,n)&&(r[i]=e[i])}function IE({transformTemplate:r},e){return G.useMemo(()=>{const n=um();return am(n,e,r),Object.assign({},n.vars,n.style)},[e])}function VE(r,e){const n=r.style||{},i={};return dw(i,n,r),Object.assign(i,IE(r,e)),i}function BE(r,e){const n={},i=VE(r,e);return r.drag&&r.dragListener!==!1&&(n.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=r.drag===!0?"none":`pan-${r.drag==="x"?"y":"x"}`),r.tabIndex===void 0&&(r.onTap||r.onTapStart||r.whileTap)&&(n.tabIndex=0),n.style=i,n}const hw=()=>({...um(),attrs:{}});function HE(r,e,n,i){const o=G.useMemo(()=>{const l=hw();return Y1(l,e,G1(i),r.transformTemplate,r.style),{...l.attrs,style:{...l.style}}},[e]);if(r.style){const l={};dw(l,r.style,r),o.style={...l,...o.style}}return o}const WE=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function cm(r){return typeof r!="string"||r.includes("-")?!1:!!(WE.indexOf(r)>-1||/[A-Z]/u.test(r))}function UE(r,e,n,{latestValues:i},o,l=!1,u){const d=(u??cm(r)?HE:BE)(e,i,o,r),p=RE(e,typeof r=="string",l),m=r!==G.Fragment?{...p,...d,ref:n}:{},{children:v}=e,x=G.useMemo(()=>Zt(v)?v.get():v,[v]);return G.createElement(r,{...m,children:x})}function $E({scrapeMotionValuesFromProps:r,createRenderState:e},n,i,o){return{latestValues:YE(n,i,o,r),renderState:e()}}function YE(r,e,n,i){const o={},l=i(r,{});for(const x in l)o[x]=Ec(l[x]);let{initial:u,animate:c}=r;const d=hf(r),p=A1(r);e&&p&&!d&&r.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let m=n?n.initial===!1:!1;m=m||u===!1;const v=m?c:u;if(v&&typeof v!="boolean"&&!df(v)){const x=Array.isArray(v)?v:[v];for(let w=0;w<x.length;w++){const b=Jp(r,x[w]);if(b){const{transitionEnd:S,transition:k,...C}=b;for(const j in C){let F=C[j];if(Array.isArray(F)){const P=m?F.length-1:0;F=F[P]}F!==null&&(o[j]=F)}for(const j in S)o[j]=S[j]}}}return o}const pw=r=>(e,n)=>{const i=G.useContext(pf),o=G.useContext(uf),l=()=>$E(r,e,i,o);return n?l():ji(l)},XE=pw({scrapeMotionValuesFromProps:lm,createRenderState:um}),GE=pw({scrapeMotionValuesFromProps:K1,createRenderState:hw}),KE=Symbol.for("motionComponentSymbol");function qE(r,e,n){const i=G.useRef(n);G.useInsertionEffect(()=>{i.current=n});const o=G.useRef(null);return G.useCallback(l=>{var c;l&&((c=r.onMount)==null||c.call(r,l)),e&&(l?e.mount(l):e.unmount());const u=i.current;if(typeof u=="function")if(l){const d=u(l);typeof d=="function"&&(o.current=d)}else o.current?(o.current(),o.current=null):u(l);else u&&(u.current=l)},[e])}const mw=G.createContext({});function Ro(r){return r&&typeof r=="object"&&Object.prototype.hasOwnProperty.call(r,"current")}function QE(r,e,n,i,o,l){var F,P;const{visualElement:u}=G.useContext(pf),c=G.useContext(lw),d=G.useContext(uf),p=G.useContext(ta),m=p.reducedMotion,v=p.skipAnimations,x=G.useRef(null),w=G.useRef(!1);i=i||c.renderer,!x.current&&i&&(x.current=i(r,{visualState:e,parent:u,props:n,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m,skipAnimations:v,isSVG:l}),w.current&&x.current&&(x.current.manuallyAnimateOnMount=!0));const b=x.current,S=G.useContext(mw);b&&!b.projection&&o&&(b.type==="html"||b.type==="svg")&&ZE(x.current,n,o,S);const k=G.useRef(!1);G.useInsertionEffect(()=>{b&&k.current&&b.update(n,d)});const C=n[S1],j=G.useRef(!!C&&typeof window<"u"&&!((F=window.MotionHandoffIsComplete)!=null&&F.call(window,C))&&((P=window.MotionHasOptimisedAnimation)==null?void 0:P.call(window,C)));return Il(()=>{w.current=!0,b&&(k.current=!0,window.MotionIsMounted=!0,b.updateFeatures(),b.scheduleRenderMicrotask(),j.current&&b.animationState&&b.animationState.animateChanges())}),G.useEffect(()=>{b&&(!j.current&&b.animationState&&b.animationState.animateChanges(),j.current&&(queueMicrotask(()=>{var R;(R=window.MotionHandoffMarkAsComplete)==null||R.call(window,C)}),j.current=!1),b.enteringChildren=void 0)}),b}function ZE(r,e,n,i){const{layoutId:o,layout:l,drag:u,dragConstraints:c,layoutScroll:d,layoutRoot:p,layoutAnchor:m,layoutCrossfade:v}=e;r.projection=new n(r.latestValues,e["data-framer-portal-id"]?void 0:gw(r.parent)),r.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||c&&Ro(c),visualElement:r,animationType:typeof l=="string"?l:"both",initialPromotionConfig:i,crossfade:v,layoutScroll:d,layoutRoot:p,layoutAnchor:m})}function gw(r){if(r)return r.options.allowProjection!==!1?r.projection:gw(r.parent)}function ph(r,{forwardMotionProps:e=!1,type:n}={},i,o){i&&LE(i);const l=n?n==="svg":cm(r),u=l?GE:XE;function c(p,m){let v;const x={...G.useContext(ta),...p,layoutId:JE(p)},{isStatic:w}=x,b=zE(p),S=u(p,w);if(!w&&typeof window<"u"){eC();const k=tC(x);v=k.MeasureLayout,b.visualElement=QE(r,S,x,o,k.ProjectionNode,l)}return y.jsxs(pf.Provider,{value:b,children:[v&&b.visualElement?y.jsx(v,{visualElement:b.visualElement,...x}):null,UE(r,p,qE(S,b.visualElement,m),S,w,e,l)]})}c.displayName=`motion.${typeof r=="string"?r:`create(${r.displayName??r.name??""})`}`;const d=G.forwardRef(c);return d[KE]=r,d}function JE({layoutId:r}){const e=G.useContext(Dp).id;return e&&r!==void 0?e+"-"+r:r}function eC(r,e){G.useContext(lw).strict}function tC(r){const e=uw(),{drag:n,layout:i}=e;if(!n&&!i)return{};const o={...n,...i};return{MeasureLayout:n!=null&&n.isEnabled(r)||i!=null&&i.isEnabled(r)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}function nC(r,e){if(typeof Proxy>"u")return ph;const n=new Map,i=(l,u)=>ph(l,u,r,e),o=(l,u)=>i(l,u);return new Proxy(o,{get:(l,u)=>u==="create"?i:(n.has(u)||n.set(u,ph(u,void 0,r,e)),n.get(u))})}const rC=(r,e)=>e.isSVG??cm(r)?new LT(e):new CT(e,{allowProjection:r!==G.Fragment});class iC extends ys{constructor(e){super(e),e.animationState||(e.animationState=zT(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();df(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:n}=this.node.prevProps||{};e!==n&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}}let sC=0;class oC extends ys{constructor(){super(...arguments),this.id=sC++,this.isExitComplete=!1}update(){var l;if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:n}=this.node.presenceContext,{isPresent:i}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===i)return;if(e&&i===!1){if(this.isExitComplete){const{initial:u,custom:c}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const d=Xs(this.node,u,c);if(d){const{transition:p,transitionEnd:m,...v}=d;for(const x in v)(l=this.node.getValue(x))==null||l.jump(v[x])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const o=this.node.animationState.setActive("exit",!e);n&&!e&&o.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:e,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),e&&(this.unmount=e(this.id))}unmount(){}}const aC={animation:{Feature:iC},exit:{Feature:oC}};function Wl(r){return{point:{x:r.pageX,y:r.pageY}}}const lC=r=>e=>nm(e)&&r(e,Wl(e));function hl(r,e,n,i){return Cl(r,e,lC(n),i)}const yw=({current:r})=>r?r.ownerDocument.defaultView:null,_v=(r,e)=>Math.abs(r-e);function uC(r,e){const n=_v(r.x,e.x),i=_v(r.y,e.y);return Math.sqrt(n**2+i**2)}const Sv=new Set(["auto","scroll"]);class vw{constructor(e,n,{transformPagePoint:i,contextWindow:o=window,dragSnapToOrigin:l=!1,distanceThreshold:u=3,element:c}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=b=>{this.handleScroll(b.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Zu(this.lastRawMoveEventInfo,this.transformPagePoint));const b=mh(this.lastMoveEventInfo,this.history),S=this.startEvent!==null,k=uC(b.offset,{x:0,y:0})>=this.distanceThreshold;if(!S&&!k)return;const{point:C}=b,{timestamp:j}=Xt;this.history.push({...C,timestamp:j});const{onStart:F,onMove:P}=this.handlers;S||(F&&F(this.lastMoveEvent,b),this.startEvent=this.lastMoveEvent),P&&P(this.lastMoveEvent,b)},this.handlePointerMove=(b,S)=>{this.lastMoveEvent=b,this.lastRawMoveEventInfo=S,this.lastMoveEventInfo=Zu(S,this.transformPagePoint),He.update(this.updatePoint,!0)},this.handlePointerUp=(b,S)=>{this.end();const{onEnd:k,onSessionEnd:C,resumeAnimation:j}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&j&&j(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const F=mh(b.type==="pointercancel"?this.lastMoveEventInfo:Zu(S,this.transformPagePoint),this.history);this.startEvent&&k&&k(b,F),C&&C(b,F)},!nm(e))return;this.dragSnapToOrigin=l,this.handlers=n,this.transformPagePoint=i,this.distanceThreshold=u,this.contextWindow=o||window;const d=Wl(e),p=Zu(d,this.transformPagePoint),{point:m}=p,{timestamp:v}=Xt;this.history=[{...m,timestamp:v}];const{onSessionStart:x}=n;x&&x(e,mh(p,this.history));const w={passive:!0,capture:!0};this.removeListeners=Vl(hl(this.contextWindow,"pointermove",this.handlePointerMove,w),hl(this.contextWindow,"pointerup",this.handlePointerUp,w),hl(this.contextWindow,"pointercancel",this.handlePointerUp,w)),c&&this.startScrollTracking(c)}startScrollTracking(e){let n=e.parentElement;for(;n;){const i=getComputedStyle(n);(Sv.has(i.overflowX)||Sv.has(i.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){const n=this.scrollPositions.get(e);if(!n)return;const i=e===window,o=i?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},l={x:o.x-n.x,y:o.y-n.y};l.x===0&&l.y===0||(i?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=l.x,this.lastMoveEventInfo.point.y+=l.y):this.history.length>0&&(this.history[0].x-=l.x,this.history[0].y-=l.y),this.scrollPositions.set(e,o),He.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Pr(this.updatePoint)}}function Zu(r,e){return e?{point:e(r.point)}:r}function bv(r,e){return{x:r.x-e.x,y:r.y-e.y}}function mh({point:r},e){return{point:r,delta:bv(r,xw(e)),offset:bv(r,cC(e)),velocity:fC(e,.1)}}function cC(r){return r[0]}function xw(r){return r[r.length-1]}function fC(r,e){if(r.length<2)return{x:0,y:0};let n=r.length-1,i=null;const o=xw(r);for(;n>=0&&(i=r[n],!(o.timestamp-i.timestamp>lr(e)));)n--;if(!i)return{x:0,y:0};i===r[0]&&r.length>2&&o.timestamp-i.timestamp>lr(e)*2&&(i=r[1]);const l=kr(o.timestamp-i.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-i.x)/l,y:(o.y-i.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function dC(r,{min:e,max:n},i){return e!==void 0&&r<e?r=i?qe(e,r,i.min):Math.max(r,e):n!==void 0&&r>n&&(r=i?qe(n,r,i.max):Math.min(r,n)),r}function kv(r,e,n){return{min:e!==void 0?r.min+e:void 0,max:n!==void 0?r.max+n-(r.max-r.min):void 0}}function hC(r,{top:e,left:n,bottom:i,right:o}){return{x:kv(r.x,n,o),y:kv(r.y,e,i)}}function Tv(r,e){let n=e.min-r.min,i=e.max-r.max;return e.max-e.min<r.max-r.min&&([n,i]=[i,n]),{min:n,max:i}}function pC(r,e){return{x:Tv(r.x,e.x),y:Tv(r.y,e.y)}}function mC(r,e){let n=.5;const i=Cn(r),o=Cn(e);return o>i?n=Zo(e.min,e.max-i,r.min):i>o&&(n=Zo(r.min,r.max-o,e.min)),Yr(0,1,n)}function gC(r,e){const n={};return e.min!==void 0&&(n.min=e.min-r.min),e.max!==void 0&&(n.max=e.max-r.min),n}const ap=.35;function yC(r=ap){return r===!1?r=0:r===!0&&(r=ap),{x:Ev(r,"left","right"),y:Ev(r,"top","bottom")}}function Ev(r,e,n){return{min:Cv(r,e),max:Cv(r,n)}}function Cv(r,e){return typeof r=="number"?r:r[e]||0}const vC=new WeakMap;class xC{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=At(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:n=!1,distanceThreshold:i}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const l=v=>{n&&this.snapToCursor(Wl(v).point),this.stopAnimation()},u=(v,x)=>{const{drag:w,dragPropagation:b,onDragStart:S}=this.getProps();if(w&&!b&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Yk(w),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=x,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ni(C=>{let j=this.getAxisMotionValue(C).get()||0;if(ui.test(j)){const{projection:F}=this.visualElement;if(F&&F.layout){const P=F.layout.layoutBox[C];P&&(j=Cn(P)*(parseFloat(j)/100))}}this.originPoint[C]=j}),S&&He.update(()=>S(v,x),!1,!0),Qh(this.visualElement,"transform");const{animationState:k}=this.visualElement;k&&k.setActive("whileDrag",!0)},c=(v,x)=>{this.latestPointerEvent=v,this.latestPanInfo=x;const{dragPropagation:w,dragDirectionLock:b,onDirectionLock:S,onDrag:k}=this.getProps();if(!w&&!this.openDragLock)return;const{offset:C}=x;if(b&&this.currentDirection===null){this.currentDirection=_C(C),this.currentDirection!==null&&S&&S(this.currentDirection);return}this.updateAxis("x",x.point,C),this.updateAxis("y",x.point,C),this.visualElement.render(),k&&He.update(()=>k(v,x),!1,!0)},d=(v,x)=>{this.latestPointerEvent=v,this.latestPanInfo=x,this.stop(v,x),this.latestPointerEvent=null,this.latestPanInfo=null},p=()=>{const{dragSnapToOrigin:v}=this.getProps();(v||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:m}=this.getProps();this.panSession=new vw(e,{onSessionStart:l,onStart:u,onMove:c,onSessionEnd:d,resumeAnimation:p},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:m,distanceThreshold:i,contextWindow:yw(this.visualElement),element:this.visualElement.current})}stop(e,n){const i=e||this.latestPointerEvent,o=n||this.latestPanInfo,l=this.isDragging;if(this.cancel(),!l||!o||!i)return;const{velocity:u}=o;this.startAnimation(u);const{onDragEnd:c}=this.getProps();c&&He.postRender(()=>c(i,o))}cancel(){this.isDragging=!1;const{projection:e,animationState:n}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:i}=this.getProps();!i&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,n,i){const{drag:o}=this.getProps();if(!i||!Ju(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+i[e];this.constraints&&this.constraints[e]&&(u=dC(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var l;const{dragConstraints:e,dragElastic:n}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(l=this.visualElement.projection)==null?void 0:l.layout,o=this.constraints;e&&Ro(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&i?this.constraints=hC(i.layoutBox,e):this.constraints=!1,this.elastic=yC(n),o!==this.constraints&&!Ro(e)&&i&&this.constraints&&!this.hasMutatedConstraints&&ni(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=gC(i.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:n}=this.getProps();if(!e||!Ro(e))return!1;const i=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;o.root&&(o.root.scroll=void 0,o.root.updateScroll());const l=_T(i,o.root,this.visualElement.getTransformPagePoint());let u=pC(o.layout.layoutBox,l);if(n){const c=n(vT(u));this.hasMutatedConstraints=!!c,c&&(u=V1(c))}return u}startAnimation(e){const{drag:n,dragMomentum:i,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),d=this.constraints||{},p=ni(m=>{if(!Ju(m,n,this.currentDirection))return;let v=d&&d[m]||{};(u===!0||u===m)&&(v={min:0,max:0});const x=o?200:1e6,w=o?40:1e7,b={type:"inertia",velocity:i?e[m]:0,bounceStiffness:x,bounceDamping:w,timeConstant:750,restDelta:1,restSpeed:10,...l,...v};return this.startAxisValueAnimation(m,b)});return Promise.all(p).then(c)}startAxisValueAnimation(e,n){const i=this.getAxisMotionValue(e);return Qh(this.visualElement,e),i.start(Zp(e,i,0,n,this.visualElement,!1))}stopAnimation(){ni(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){const n=`_drag${e.toUpperCase()}`,o=this.visualElement.getProps()[n];return o||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){ni(n=>{const{drag:i}=this.getProps();if(!Ju(n,i,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(n);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[n],d=l.get()||0;l.set(e[n]-qe(u,c,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!Ro(n)||!i||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};ni(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const d=c.get();o[u]=mC({min:d,max:d},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.constraints=!1,this.resolveConstraints(),ni(u=>{if(!Ju(u,e,null))return;const c=this.getAxisMotionValue(u),{min:d,max:p}=this.constraints[u];c.set(qe(d,p,o[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;vC.set(this.visualElement,this);const e=this.visualElement.current,n=hl(e,"pointerdown",p=>{const{drag:m,dragListener:v=!0}=this.getProps(),x=p.target,w=x!==e&&Zk(x);m&&v&&!w&&this.start(p)});let i;const o=()=>{const{dragConstraints:p}=this.getProps();Ro(p)&&p.current&&(this.constraints=this.resolveRefConstraints(),i||(i=wC(e,p.current,()=>this.scalePositionWithinConstraints())))},{projection:l}=this.visualElement,u=l.addEventListener("measure",o);l&&!l.layout&&(l.root&&l.root.updateScroll(),l.updateLayout()),He.read(o);const c=Cl(window,"resize",()=>this.scalePositionWithinConstraints()),d=l.addEventListener("didUpdate",(({delta:p,hasLayoutChanged:m})=>{this.isDragging&&m&&(ni(v=>{const x=this.getAxisMotionValue(v);x&&(this.originPoint[v]+=p[v].translate,x.set(x.get()+p[v].translate))}),this.visualElement.render())}));return()=>{c(),n(),u(),d&&d(),i&&i()}}getProps(){const e=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:i=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=ap,dragMomentum:c=!0}=e;return{...e,drag:n,dragDirectionLock:i,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:c}}}function Pv(r){let e=!0;return()=>{if(e){e=!1;return}r()}}function wC(r,e,n){const i=np(r,Pv(n)),o=np(e,Pv(n));return()=>{i(),o()}}function Ju(r,e,n){return(e===!0||e===r)&&(n===null||n===r)}function _C(r,e=10){let n=null;return Math.abs(r.y)>e?n="y":Math.abs(r.x)>e&&(n="x"),n}class SC extends ys{constructor(e){super(e),this.removeGroupControls=Bn,this.removeListeners=Bn,this.controls=new xC(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Bn}update(){const{dragControls:e}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};e!==n&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const gh=r=>(e,n)=>{r&&He.update(()=>r(e,n),!1,!0)};class bC extends ys{constructor(){super(...arguments),this.removePointerDownListener=Bn}onPointerDown(e){this.session=new vw(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:yw(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:n,onPan:i,onPanEnd:o}=this.node.getProps();return{onSessionStart:gh(e),onStart:gh(n),onMove:gh(i),onEnd:(l,u)=>{delete this.session,o&&He.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=hl(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let yh=!1;class kC extends G.Component{componentDidMount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i,layoutId:o}=this.props,{projection:l}=e;l&&(n.group&&n.group.add(l),i&&i.register&&o&&i.register(l),yh&&l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Cc.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:n,visualElement:i,drag:o,isPresent:l}=this.props,{projection:u}=i;return u&&(u.isPresent=l,e.layoutDependency!==n&&u.setOptions({...u.options,layoutDependency:n}),yh=!0,o||e.layoutDependency!==n||n===void 0||e.isPresent!==l?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||He.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:e,layoutAnchor:n}=this.props,{projection:i}=e;i&&(i.options.layoutAnchor=n,i.root.didUpdate(),ea.postRender(()=>{!i.currentAnimation&&i.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i}=this.props,{projection:o}=e;yh=!0,o&&(o.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(o),i&&i.deregister&&i.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function ww(r){const[e,n]=aw(),i=G.useContext(Dp);return y.jsx(kC,{...r,layoutGroup:i,switchLayoutGroup:G.useContext(mw),isPresent:e,safeToRemove:n})}const TC={pan:{Feature:bC},drag:{Feature:SC,ProjectionNode:ow,MeasureLayout:ww}};function jv(r,e,n){const{props:i}=r;r.animationState&&i.whileHover&&r.animationState.setActive("whileHover",n==="Start");const o="onHover"+n,l=i[o];l&&He.postRender(()=>l(e,Wl(e)))}class EC extends ys{mount(){const{current:e}=this.node;e&&(this.unmount=Gk(e,(n,i)=>(jv(this.node,i,"Start"),o=>jv(this.node,o,"End"))))}unmount(){}}class CC extends ys{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Vl(Cl(this.node.current,"focus",()=>this.onFocus()),Cl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Fv(r,e,n){const{props:i}=r;if(r.current instanceof HTMLButtonElement&&r.current.disabled)return;r.animationState&&i.whileTap&&r.animationState.setActive("whileTap",n==="Start");const o="onTap"+(n==="End"?"":n),l=i[o];l&&He.postRender(()=>l(e,Wl(e)))}class PC extends ys{mount(){const{current:e}=this.node;if(!e)return;const{globalTapTarget:n,propagate:i}=this.node.props;this.unmount=eT(e,(o,l)=>(Fv(this.node,l,"Start"),(u,{success:c})=>Fv(this.node,u,c?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:(i==null?void 0:i.tap)===!1})}unmount(){}}const lp=new WeakMap,vh=new WeakMap,jC=r=>{const e=lp.get(r.target);e&&e(r)},FC=r=>{r.forEach(jC)};function NC({root:r,...e}){const n=r||document;vh.has(n)||vh.set(n,{});const i=vh.get(n),o=JSON.stringify(e);return i[o]||(i[o]=new IntersectionObserver(FC,{root:r,...e})),i[o]}function MC(r,e,n){const i=NC(e);return lp.set(r,n),i.observe(r),()=>{lp.delete(r),i.unobserve(r)}}const LC={some:0,all:1};class DC extends ys{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:e={}}=this.node.getProps(),{root:n,margin:i,amount:o="some",once:l}=e,u={root:n?n.current:void 0,rootMargin:i,threshold:typeof o=="number"?o:LC[o]},c=p=>{const{isIntersecting:m}=p;if(this.isInView===m||(this.isInView=m,l&&!m&&this.hasEnteredView))return;m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);const{onViewportEnter:v,onViewportLeave:x}=this.node.getProps(),w=m?v:x;w&&w(p)};this.stopObserver=MC(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:n}=this.node;["amount","margin","root"].some(RC(e,n))&&this.startObserver()}unmount(){var e;(e=this.stopObserver)==null||e.call(this),this.hasEnteredView=!1,this.isInView=!1}}function RC({viewport:r={}},{viewport:e={}}={}){return n=>r[n]!==e[n]}const AC={inView:{Feature:DC},tap:{Feature:PC},focus:{Feature:CC},hover:{Feature:EC}},OC={layout:{ProjectionNode:ow,MeasureLayout:ww}},zC={...aC,...AC,...TC,...OC},vt=nC(zC,rC);function IC(r,e,n){G.useInsertionEffect(()=>r.on(e,n),[r,e,n])}function Gc(r){return typeof window>"u"?!1:r?d1():Kp()}const VC=50,Nv=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),BC=()=>({time:0,x:Nv(),y:Nv()}),HC={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function Mv(r,e,n,i){const o=n[e],{length:l,position:u}=HC[e],c=o.current,d=n.time;o.current=Math.abs(r[`scroll${u}`]),o.scrollLength=r[`scroll${l}`]-r[`client${l}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=Zo(0,o.scrollLength,o.current);const p=i-d;o.velocity=p>VC?0:Op(o.current-c,p)}function WC(r,e,n){Mv(r,"x",e,n),Mv(r,"y",e,n),e.time=n}function UC(r,e){const n={x:0,y:0};let i=r;for(;i&&i!==e;)if(fl(i))n.x+=i.offsetLeft,n.y+=i.offsetTop,i=i.offsetParent;else if(i.tagName==="svg"){const o=i.getBoundingClientRect();i=i.parentElement;const l=i.getBoundingClientRect();n.x+=o.left-l.left,n.y+=o.top-l.top}else if(i instanceof SVGGraphicsElement){const{x:o,y:l}=i.getBBox();n.x+=o,n.y+=l;let u=null,c=i.parentNode;for(;!u;)c.tagName==="svg"&&(u=c),c=i.parentNode;i=u}else break;return n}const up={start:0,center:.5,end:1};function Lv(r,e,n=0){let i=0;if(r in up&&(r=up[r]),typeof r=="string"){const o=parseFloat(r);r.endsWith("px")?i=o:r.endsWith("%")?r=o/100:r.endsWith("vw")?i=o/100*document.documentElement.clientWidth:r.endsWith("vh")?i=o/100*document.documentElement.clientHeight:r=o}return typeof r=="number"&&(i=e*r),n+i}const $C=[0,0];function YC(r,e,n,i){let o=Array.isArray(r)?r:$C,l=0,u=0;return typeof r=="number"?o=[r,r]:typeof r=="string"&&(r=r.trim(),r.includes(" ")?o=r.split(" "):o=[r,up[r]?r:"0"]),l=Lv(o[0],n,i),u=Lv(o[1],e),l-u}const Ja={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},XC={x:0,y:0};function GC(r){return"getBBox"in r&&r.tagName!=="svg"?r.getBBox():{width:r.clientWidth,height:r.clientHeight}}function KC(r,e,n){const{offset:i=Ja.All}=n,{target:o=r,axis:l="y"}=n,u=l==="y"?"height":"width",c=o!==r?UC(o,r):XC,d=o===r?{width:r.scrollWidth,height:r.scrollHeight}:GC(o),p={width:r.clientWidth,height:r.clientHeight};e[l].offset.length=0;let m=!e[l].interpolate;const v=i.length;for(let x=0;x<v;x++){const w=YC(i[x],p[u],d[u],c[l]);!m&&w!==e[l].interpolatorOffsets[x]&&(m=!0),e[l].offset[x]=w}m&&(e[l].interpolate=$p(e[l].offset,a1(i),{clamp:!1}),e[l].interpolatorOffsets=[...e[l].offset]),e[l].progress=Yr(0,1,e[l].interpolate(e[l].current))}function qC(r,e=r,n){if(n.x.targetOffset=0,n.y.targetOffset=0,e!==r){let i=e;for(;i&&i!==r;)n.x.targetOffset+=i.offsetLeft,n.y.targetOffset+=i.offsetTop,i=i.offsetParent}n.x.targetLength=e===r?e.scrollWidth:e.clientWidth,n.y.targetLength=e===r?e.scrollHeight:e.clientHeight,n.x.containerLength=r.clientWidth,n.y.containerLength=r.clientHeight}function QC(r,e,n,i={}){return{measure:o=>{qC(r,i.target,n),WC(r,n,o),(i.offset||i.target)&&KC(r,n,i)},notify:()=>e(n)}}const Fo=new WeakMap,Dv=new WeakMap,xh=new WeakMap,Rv=new WeakMap,ec=new WeakMap,Av=r=>r===document.scrollingElement?window:r;function _w(r,{container:e=document.scrollingElement,trackContentSize:n=!1,...i}={}){if(!e)return Bn;let o=xh.get(e);o||(o=new Set,xh.set(e,o));const l=BC(),u=QC(e,r,l,i);if(o.add(u),!Fo.has(e)){const d=()=>{for(const x of o)x.measure(Xt.timestamp);He.preUpdate(p)},p=()=>{for(const x of o)x.notify()},m=()=>He.read(d);Fo.set(e,m);const v=Av(e);window.addEventListener("resize",m),e!==document.documentElement&&Dv.set(e,np(e,m)),v.addEventListener("scroll",m),m()}if(n&&!ec.has(e)){const d=Fo.get(e),p={width:e.scrollWidth,height:e.scrollHeight};Rv.set(e,p);const m=()=>{const x=e.scrollWidth,w=e.scrollHeight;(p.width!==x||p.height!==w)&&(d(),p.width=x,p.height=w)},v=He.read(m,!0);ec.set(e,v)}const c=Fo.get(e);return He.read(c,!1,!0),()=>{var v;Pr(c);const d=xh.get(e);if(!d||(d.delete(u),d.size))return;const p=Fo.get(e);Fo.delete(e),p&&(Av(e).removeEventListener("scroll",p),(v=Dv.get(e))==null||v(),window.removeEventListener("resize",p));const m=ec.get(e);m&&(Pr(m),ec.delete(e)),Rv.delete(e)}}const ZC=[[Ja.Enter,"entry"],[Ja.Exit,"exit"],[Ja.Any,"cover"],[Ja.All,"contain"]],Ov={start:0,end:1};function JC(r){const e=r.trim().split(/\s+/);if(e.length!==2)return;const n=Ov[e[0]],i=Ov[e[1]];if(!(n===void 0||i===void 0))return[n,i]}function e4(r){if(r.length!==2)return;const e=[];for(const n of r)if(Array.isArray(n))e.push(n);else if(typeof n=="string"){const i=JC(n);if(!i)return;e.push(i)}else return;return e}function t4(r,e){const n=e4(r);if(!n)return!1;for(let i=0;i<2;i++){const o=n[i],l=e[i];if(o[0]!==l[0]||o[1]!==l[1])return!1}return!0}function fm(r){if(!r)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[e,n]of ZC)if(t4(r,e))return{rangeStart:`${n} 0%`,rangeEnd:`${n} 100%`}}const zv=new Map;function Iv(r){const e={value:0},n=_w(i=>{e.value=i[r.axis].progress*100},r);return{currentTime:e,cancel:n}}function Sw({source:r,container:e,...n}){const{axis:i}=n;r&&(e=r);let o=zv.get(e);o||(o=new Map,zv.set(e,o));const l=n.target??"self";let u=o.get(l);u||(u={},o.set(l,u));const c=i+(n.offset??[]).join(",");return u[c]||(n.target&&Gc(n.target)?fm(n.offset)?u[c]=new ViewTimeline({subject:n.target,axis:i}):u[c]=Iv({container:e,...n}):Gc()?u[c]=new ScrollTimeline({source:e,axis:i}):u[c]=Iv({container:e,...n})),u[c]}function n4(r,e){const n=Sw(e),i=e.target?fm(e.offset):void 0,o=e.target?Gc(e.target)&&!!i:Gc();return r.attachTimeline({timeline:o?n:void 0,...i&&o&&{rangeStart:i.rangeStart,rangeEnd:i.rangeEnd},observe:l=>(l.pause(),R1(u=>{l.time=l.iterationDuration*u},n))})}function r4(r){return r&&(r.target||r.offset)}function i4(r){return r.length===2}function s4(r,e){return i4(r)||r4(e)?_w(n=>{r(n[e.axis].progress,n)},e):R1(r,Sw(e))}function bw(r,{axis:e="y",container:n=document.scrollingElement,...i}={}){if(!n)return Bn;const o={axis:e,container:n,...i};return typeof r=="function"?s4(r,o):n4(r,o)}const o4=()=>({scrollX:Ur(0),scrollY:Ur(0),scrollXProgress:Ur(0),scrollYProgress:Ur(0)}),Bo=r=>r?!r.current:!1;function Vv(r,e,n,i){return{factory:o=>{let l;const u=()=>{if(Bo(n)||Bo(i)){ea.read(u);return}l=bw(o,{...e,axis:r,container:(n==null?void 0:n.current)||void 0,target:(i==null?void 0:i.current)||void 0})};return ea.read(u),()=>{F1(u),l==null||l()}},times:[0,1],keyframes:[0,1],ease:o=>o,duration:1}}function a4(r,e){return typeof window>"u"?!1:r?d1()&&!!fm(e):Kp()}function l4({container:r,target:e,...n}={}){const i=ji(o4);a4(e,n.offset)&&(i.scrollXProgress.accelerate=Vv("x",n,r,e),i.scrollYProgress.accelerate=Vv("y",n,r,e));const o=G.useRef(null),l=G.useRef(!1),u=G.useCallback(()=>(o.current=bw((c,{x:d,y:p})=>{i.scrollX.set(d.current),i.scrollXProgress.set(d.progress),i.scrollY.set(p.current),i.scrollYProgress.set(p.progress)},{...n,container:(r==null?void 0:r.current)||void 0,target:(e==null?void 0:e.current)||void 0}),()=>{var c;(c=o.current)==null||c.call(o)}),[r,e,JSON.stringify(n.offset)]);return Il(()=>{if(l.current=!1,Bo(r)||Bo(e)){l.current=!0;return}else return u()},[u]),G.useEffect(()=>{if(!l.current)return;let c;const d=()=>{const p=Bo(r),m=Bo(e);!p&&!m&&(c=u())};return ea.read(d),()=>{F1(d),c==null||c()}},[u]),i}function u4(r){const e=ji(()=>Ur(r)),{isStatic:n}=G.useContext(ta);if(n){const[,i]=G.useState(r);G.useEffect(()=>e.on("change",i),[])}return e}function kw(r,e){const n=u4(e()),i=()=>n.set(e());return i(),Il(()=>{const o=()=>He.preRender(i,!1,!0),l=r.map(u=>u.on("change",o));return()=>{l.forEach(u=>u()),Pr(i)}}),n}function c4(r){cl.current=[],r();const e=kw(cl.current,r);return cl.current=void 0,e}function bi(r,e,n,i){if(typeof r=="function")return c4(r);if(n!==void 0&&!Array.isArray(n)&&typeof e!="function")return f4(r,e,n,i);const u=typeof e=="function"?e:cT(e,n,i),c=Array.isArray(r)?Bv(r,u):Bv([r],([p])=>u(p)),d=Array.isArray(r)?void 0:r.accelerate;return d&&!d.isTransformed&&typeof e!="function"&&Array.isArray(n)&&(i==null?void 0:i.clamp)!==!1&&(c.accelerate={...d,times:e,keyframes:n,isTransformed:!0,...i!=null&&i.ease?{ease:i.ease}:{}}),c}function Bv(r,e){const n=ji(()=>[]);return kw(r,()=>{n.length=0;const i=r.length;for(let o=0;o<i;o++)n[o]=r[o].get();return e(n)})}function f4(r,e,n,i){const o=ji(()=>Object.keys(n)),l=ji(()=>({}));for(const u of o)l[u]=bi(r,e,n[u],i);return l}function Tw(){!om.current&&O1();const[r]=G.useState(Wc.current);return r}function d4(r,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function h4(r,e,n){return e&&d4(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Jt,Pc,In,rs,is,$o,Ew,zs,Yo,Cw,Ci,Hr,Pw,jw=function(){return Jt||typeof window<"u"&&(Jt=window.gsap)&&Jt.registerPlugin&&Jt},Fw=1,Ho=[],De=[],ci=[],pl=Date.now,cp=function(e,n){return n},p4=function(){var e=Yo.core,n=e.bridge||{},i=e._scrollers,o=e._proxies;i.push.apply(i,De),o.push.apply(o,ci),De=i,ci=o,cp=function(u,c){return n[u](c)}},ls=function(e,n){return~ci.indexOf(e)&&ci[ci.indexOf(e)+1][n]},ml=function(e){return!!~Cw.indexOf(e)},_n=function(e,n,i,o,l){return e.addEventListener(n,i,{passive:o!==!1,capture:!!l})},wn=function(e,n,i,o){return e.removeEventListener(n,i,!!o)},tc="scrollLeft",nc="scrollTop",fp=function(){return Ci&&Ci.isPressed||De.cache++},Kc=function(e,n){var i=function o(l){if(l||l===0){Fw&&In.history.scrollRestoration!=="manual"&&(In.history.scrollRestoration="manual");var u=Ci&&Ci.isPressed;l=o.v=Math.round(l)||(Ci&&Ci.iOS?1:0),e(l),o.cacheID=De.cache,u&&cp("ss",l)}else(n||De.cache!==o.cacheID||cp("ref"))&&(o.cacheID=De.cache,o.v=e());return o.v+o.offset};return i.offset=0,e&&i},Tn={s:tc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Kc(function(r){return arguments.length?In.scrollTo(r,Ot.sc()):In.pageXOffset||rs[tc]||is[tc]||$o[tc]||0})},Ot={s:nc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Tn,sc:Kc(function(r){return arguments.length?In.scrollTo(Tn.sc(),r):In.pageYOffset||rs[nc]||is[nc]||$o[nc]||0})},zn=function(e,n){return(n&&n._ctx&&n._ctx.selector||Jt.utils.toArray)(e)[0]||(typeof e=="string"&&Jt.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},m4=function(e,n){for(var i=n.length;i--;)if(n[i]===e||n[i].contains(e))return!0;return!1},hs=function(e,n){var i=n.s,o=n.sc;ml(e)&&(e=rs.scrollingElement||is);var l=De.indexOf(e),u=o===Ot.sc?1:2;!~l&&(l=De.push(e)-1),De[l+u]||_n(e,"scroll",fp);var c=De[l+u],d=c||(De[l+u]=Kc(ls(e,i),!0)||(ml(e)?o:Kc(function(p){return arguments.length?e[i]=p:e[i]})));return d.target=e,c||(d.smooth=Jt.getProperty(e,"scrollBehavior")==="smooth"),d},dp=function(e,n,i){var o=e,l=e,u=pl(),c=u,d=n||50,p=Math.max(500,d*3),m=function(b,S){var k=pl();S||k-u>d?(l=o,o=b,c=u,u=k):i?o+=b:o=l+(b-l)/(k-c)*(u-c)},v=function(){l=o=i?0:o,c=u=0},x=function(b){var S=c,k=l,C=pl();return(b||b===0)&&b!==o&&m(b),u===c||C-c>p?0:(o+(i?k:-k))/((i?C:u)-S)*1e3};return{update:m,reset:v,getVelocity:x}},Ya=function(e,n){return n&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Hv=function(e){var n=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(n)>=Math.abs(i)?n:i},Nw=function(){Yo=Jt.core.globals().ScrollTrigger,Yo&&Yo.core&&p4()},Mw=function(e){return Jt=e||jw(),!Pc&&Jt&&typeof document<"u"&&document.body&&(In=window,rs=document,is=rs.documentElement,$o=rs.body,Cw=[In,rs,is,$o],Jt.utils.clamp,Pw=Jt.core.context||function(){},zs="onpointerenter"in $o?"pointer":"mouse",Ew=Tt.isTouch=In.matchMedia&&In.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in In||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Hr=Tt.eventTypes=("ontouchstart"in is?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in is?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Fw=0},500),Pc=1),Yo||Nw(),Pc};Tn.op=Ot;De.cache=0;var Tt=(function(){function r(n){this.init(n)}var e=r.prototype;return e.init=function(i){Pc||Mw(Jt)||console.warn("Please gsap.registerPlugin(Observer)"),Yo||Nw();var o=i.tolerance,l=i.dragMinimum,u=i.type,c=i.target,d=i.lineHeight,p=i.debounce,m=i.preventDefault,v=i.onStop,x=i.onStopDelay,w=i.ignore,b=i.wheelSpeed,S=i.event,k=i.onDragStart,C=i.onDragEnd,j=i.onDrag,F=i.onPress,P=i.onRelease,R=i.onRight,z=i.onLeft,D=i.onUp,I=i.onDown,H=i.onChangeX,O=i.onChangeY,J=i.onChange,Y=i.onToggleX,he=i.onToggleY,se=i.onHover,pe=i.onHoverEnd,ce=i.onMove,te=i.ignoreCheck,U=i.isNormalizer,Q=i.onGestureStart,E=i.onGestureEnd,M=i.onWheel,$=i.onEnable,xe=i.onDisable,fe=i.onClick,we=i.scrollSpeed,_e=i.capture,Se=i.allowClicks,Ce=i.lockAxis,Pe=i.onLockAxis;this.target=c=zn(c)||is,this.vars=i,w&&(w=Jt.utils.toArray(w)),o=o||1e-9,l=l||0,b=b||1,we=we||1,u=u||"wheel,touch,pointer",p=p!==!1,d||(d=parseFloat(In.getComputedStyle($o).lineHeight)||22);var pt,wt,zt,Re,et,Kt,tn,W=this,nn=0,Xn=0,Pn=i.passive||!m&&i.passive!==!1,$e=hs(c,Tn),Gn=hs(c,Ot),jr=$e(),Xr=Gn(),_t=~u.indexOf("touch")&&!~u.indexOf("pointer")&&Hr[0]==="pointerdown",Fr=ml(c),tt=c.ownerDocument||rs,rn=[0,0,0],pn=[0,0,0],mn=0,Nr=function(){return mn=pl()},mt=function(ge,ze){return(W.event=ge)&&w&&m4(ge.target,w)||ze&&_t&&ge.pointerType!=="touch"||te&&te(ge,ze)},xs=function(){W._vx.reset(),W._vy.reset(),wt.pause(),v&&v(W)},dr=function(){var ge=W.deltaX=Hv(rn),ze=W.deltaY=Hv(pn),ee=Math.abs(ge)>=o,be=Math.abs(ze)>=o;J&&(ee||be)&&J(W,ge,ze,rn,pn),ee&&(R&&W.deltaX>0&&R(W),z&&W.deltaX<0&&z(W),H&&H(W),Y&&W.deltaX<0!=nn<0&&Y(W),nn=W.deltaX,rn[0]=rn[1]=rn[2]=0),be&&(I&&W.deltaY>0&&I(W),D&&W.deltaY<0&&D(W),O&&O(W),he&&W.deltaY<0!=Xn<0&&he(W),Xn=W.deltaY,pn[0]=pn[1]=pn[2]=0),(Re||zt)&&(ce&&ce(W),zt&&(k&&zt===1&&k(W),j&&j(W),zt=0),Re=!1),Kt&&!(Kt=!1)&&Pe&&Pe(W),et&&(M(W),et=!1),pt=0},Mi=function(ge,ze,ee){rn[ee]+=ge,pn[ee]+=ze,W._vx.update(ge),W._vy.update(ze),p?pt||(pt=requestAnimationFrame(dr)):dr()},Gr=function(ge,ze){Ce&&!tn&&(W.axis=tn=Math.abs(ge)>Math.abs(ze)?"x":"y",Kt=!0),tn!=="y"&&(rn[2]+=ge,W._vx.update(ge,!0)),tn!=="x"&&(pn[2]+=ze,W._vy.update(ze,!0)),p?pt||(pt=requestAnimationFrame(dr)):dr()},hr=function(ge){if(!mt(ge,1)){ge=Ya(ge,m);var ze=ge.clientX,ee=ge.clientY,be=ze-W.x,me=ee-W.y,ke=W.isDragging;W.x=ze,W.y=ee,(ke||(be||me)&&(Math.abs(W.startX-ze)>=l||Math.abs(W.startY-ee)>=l))&&(zt||(zt=ke?2:1),ke||(W.isDragging=!0),Gr(be,me))}},Mr=W.onPress=function(Ee){mt(Ee,1)||Ee&&Ee.button||(W.axis=tn=null,wt.pause(),W.isPressed=!0,Ee=Ya(Ee),nn=Xn=0,W.startX=W.x=Ee.clientX,W.startY=W.y=Ee.clientY,W._vx.reset(),W._vy.reset(),_n(U?c:tt,Hr[1],hr,Pn,!0),W.deltaX=W.deltaY=0,F&&F(W))},je=W.onRelease=function(Ee){if(!mt(Ee,1)){wn(U?c:tt,Hr[1],hr,!0);var ge=!isNaN(W.y-W.startY),ze=W.isDragging,ee=ze&&(Math.abs(W.x-W.startX)>3||Math.abs(W.y-W.startY)>3),be=Ya(Ee);!ee&&ge&&(W._vx.reset(),W._vy.reset(),m&&Se&&Jt.delayedCall(.08,function(){if(pl()-mn>300&&!Ee.defaultPrevented){if(Ee.target.click)Ee.target.click();else if(tt.createEvent){var me=tt.createEvent("MouseEvents");me.initMouseEvent("click",!0,!0,In,1,be.screenX,be.screenY,be.clientX,be.clientY,!1,!1,!1,!1,0,null),Ee.target.dispatchEvent(me)}}})),W.isDragging=W.isGesturing=W.isPressed=!1,v&&ze&&!U&&wt.restart(!0),zt&&dr(),C&&ze&&C(W),P&&P(W,ee)}},Lr=function(ge){return ge.touches&&ge.touches.length>1&&(W.isGesturing=!0)&&Q(ge,W.isDragging)},It=function(){return(W.isGesturing=!1)||E(W)},Vt=function(ge){if(!mt(ge)){var ze=$e(),ee=Gn();Mi((ze-jr)*we,(ee-Xr)*we,1),jr=ze,Xr=ee,v&&wt.restart(!0)}},jn=function(ge){if(!mt(ge)){ge=Ya(ge,m),M&&(et=!0);var ze=(ge.deltaMode===1?d:ge.deltaMode===2?In.innerHeight:1)*b;Mi(ge.deltaX*ze,ge.deltaY*ze,0),v&&!U&&wt.restart(!0)}},Kr=function(ge){if(!mt(ge)){var ze=ge.clientX,ee=ge.clientY,be=ze-W.x,me=ee-W.y;W.x=ze,W.y=ee,Re=!0,v&&wt.restart(!0),(be||me)&&Gr(be,me)}},di=function(ge){W.event=ge,se(W)},pr=function(ge){W.event=ge,pe(W)},Li=function(ge){return mt(ge)||Ya(ge,m)&&fe(W)};wt=W._dc=Jt.delayedCall(x||.25,xs).pause(),W.deltaX=W.deltaY=0,W._vx=dp(0,50,!0),W._vy=dp(0,50,!0),W.scrollX=$e,W.scrollY=Gn,W.isDragging=W.isGesturing=W.isPressed=!1,Pw(this),W.enable=function(Ee){return W.isEnabled||(_n(Fr?tt:c,"scroll",fp),u.indexOf("scroll")>=0&&_n(Fr?tt:c,"scroll",Vt,Pn,_e),u.indexOf("wheel")>=0&&_n(c,"wheel",jn,Pn,_e),(u.indexOf("touch")>=0&&Ew||u.indexOf("pointer")>=0)&&(_n(c,Hr[0],Mr,Pn,_e),_n(tt,Hr[2],je),_n(tt,Hr[3],je),Se&&_n(c,"click",Nr,!0,!0),fe&&_n(c,"click",Li),Q&&_n(tt,"gesturestart",Lr),E&&_n(tt,"gestureend",It),se&&_n(c,zs+"enter",di),pe&&_n(c,zs+"leave",pr),ce&&_n(c,zs+"move",Kr)),W.isEnabled=!0,W.isDragging=W.isGesturing=W.isPressed=Re=zt=!1,W._vx.reset(),W._vy.reset(),jr=$e(),Xr=Gn(),Ee&&Ee.type&&Mr(Ee),$&&$(W)),W},W.disable=function(){W.isEnabled&&(Ho.filter(function(Ee){return Ee!==W&&ml(Ee.target)}).length||wn(Fr?tt:c,"scroll",fp),W.isPressed&&(W._vx.reset(),W._vy.reset(),wn(U?c:tt,Hr[1],hr,!0)),wn(Fr?tt:c,"scroll",Vt,_e),wn(c,"wheel",jn,_e),wn(c,Hr[0],Mr,_e),wn(tt,Hr[2],je),wn(tt,Hr[3],je),wn(c,"click",Nr,!0),wn(c,"click",Li),wn(tt,"gesturestart",Lr),wn(tt,"gestureend",It),wn(c,zs+"enter",di),wn(c,zs+"leave",pr),wn(c,zs+"move",Kr),W.isEnabled=W.isPressed=W.isDragging=!1,xe&&xe(W))},W.kill=W.revert=function(){W.disable();var Ee=Ho.indexOf(W);Ee>=0&&Ho.splice(Ee,1),Ci===W&&(Ci=0)},Ho.push(W),U&&ml(c)&&(Ci=W),W.enable(S)},h4(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Tt.version="3.15.1";Tt.create=function(r){return new Tt(r)};Tt.register=Mw;Tt.getAll=function(){return Ho.slice()};Tt.getById=function(r){return Ho.filter(function(e){return e.vars.id===r})[0]};jw()&&Jt.registerPlugin(Tt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oe,Ao,Le,Xe,ir,Ue,dm,qc,Pl,gl,el,rc,un,mf,hp,bn,Wv,Uv,Oo,Lw,wh,Dw,Sn,pp,Rw,Aw,ts,mp,hm,Xo,pm,us,gp,_h,ic=1,cn=Date.now,Sh=cn(),Cr=0,tl=0,$v=function(e,n,i){var o=nr(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+n+"Clamp"]=o,o?e.substr(6,e.length-7):e},Yv=function(e,n){return n&&(!nr(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},g4=function r(){return tl&&requestAnimationFrame(r)},Xv=function(){return mf=1},Gv=function(){return mf=0},ri=function(e){return e},nl=function(e){return Math.round(e*1e5)/1e5||0},Ow=function(){return typeof window<"u"},zw=function(){return oe||Ow()&&(oe=window.gsap)&&oe.registerPlugin&&oe},to=function(e){return!!~dm.indexOf(e)},Iw=function(e){return(e==="Height"?pm:Le["inner"+e])||ir["client"+e]||Ue["client"+e]},Vw=function(e){return ls(e,"getBoundingClientRect")||(to(e)?function(){return Lc.width=Le.innerWidth,Lc.height=pm,Lc}:function(){return Ei(e)})},y4=function(e,n,i){var o=i.d,l=i.d2,u=i.a;return(u=ls(e,"getBoundingClientRect"))?function(){return u()[o]}:function(){return(n?Iw(l):e["client"+l])||0}},v4=function(e,n){return!n||~ci.indexOf(e)?Vw(e):function(){return Lc}},ai=function(e,n){var i=n.s,o=n.d2,l=n.d,u=n.a;return Math.max(0,(i="scroll"+o)&&(u=ls(e,i))?u()-Vw(e)()[l]:to(e)?(ir[i]||Ue[i])-Iw(o):e[i]-e["offset"+o])},sc=function(e,n){for(var i=0;i<Oo.length;i+=3)(!n||~n.indexOf(Oo[i+1]))&&e(Oo[i],Oo[i+1],Oo[i+2])},nr=function(e){return typeof e=="string"},fn=function(e){return typeof e=="function"},rl=function(e){return typeof e=="number"},Is=function(e){return typeof e=="object"},Xa=function(e,n,i){return e&&e.progress(n?0:1)&&i&&e.pause()},No=function(e,n,i){if(e.enabled){var o=e._ctx?e._ctx.add(function(){return n(e,i)}):n(e,i);o&&o.totalTime&&(e.callbackAnimation=o)}},Mo=Math.abs,Bw="left",Hw="top",mm="right",gm="bottom",Gs="width",Ks="height",yl="Right",vl="Left",xl="Top",wl="Bottom",jt="padding",Sr="margin",na="Width",ym="Height",Rt="px",br=function(e){return Le.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},x4=function(e){var n=br(e).position;e.style.position=n==="absolute"||n==="fixed"?n:"relative"},Kv=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},Ei=function(e,n){var i=n&&br(e)[hp]!=="matrix(1, 0, 0, 1, 0, 0)"&&oe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),o=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),o},Qc=function(e,n){var i=n.d2;return e["offset"+i]||e["client"+i]||0},Ww=function(e){var n=[],i=e.labels,o=e.duration(),l;for(l in i)n.push(i[l]/o);return n},w4=function(e){return function(n){return oe.utils.snap(Ww(e),n)}},vm=function(e){var n=oe.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(o,l){return o-l});return i?function(o,l,u){u===void 0&&(u=.001);var c;if(!l)return n(o);if(l>0){for(o-=u,c=0;c<i.length;c++)if(i[c]>=o)return i[c];return i[c-1]}else for(c=i.length,o+=u;c--;)if(i[c]<=o)return i[c];return i[0]}:function(o,l,u){u===void 0&&(u=.001);var c=n(o);return!l||Math.abs(c-o)<u||c-o<0==l<0?c:n(l<0?o-e:o+e)}},_4=function(e){return function(n,i){return vm(Ww(e))(n,i.direction)}},oc=function(e,n,i,o){return i.split(",").forEach(function(l){return e(n,l,o)})},Yt=function(e,n,i,o,l){return e.addEventListener(n,i,{passive:!o,capture:!!l})},$t=function(e,n,i,o){return e.removeEventListener(n,i,!!o)},ac=function(e,n,i){i=i&&i.wheelHandler,i&&(e(n,"wheel",i),e(n,"touchmove",i))},qv={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},lc={toggleActions:"play",anticipatePin:0},Zc={top:0,left:0,center:.5,bottom:1,right:1},jc=function(e,n){if(nr(e)){var i=e.indexOf("="),o=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(o*=n/100),e=e.substr(0,i-1)),e=o+(e in Zc?Zc[e]*n:~e.indexOf("%")?parseFloat(e)*n/100:parseFloat(e)||0)}return e},uc=function(e,n,i,o,l,u,c,d){var p=l.startColor,m=l.endColor,v=l.fontSize,x=l.indent,w=l.fontWeight,b=Xe.createElement("div"),S=to(i)||ls(i,"pinType")==="fixed",k=e.indexOf("scroller")!==-1,C=S?Ue:i.tagName==="IFRAME"?i.contentDocument.body:i,j=e.indexOf("start")!==-1,F=j?p:m,P="border-color:"+F+";font-size:"+v+";color:"+F+";font-weight:"+w+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return P+="position:"+((k||d)&&S?"fixed;":"absolute;"),(k||d||!S)&&(P+=(o===Ot?mm:gm)+":"+(u+parseFloat(x))+"px;"),c&&(P+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),b._isStart=j,b.setAttribute("class","gsap-marker-"+e+(n?" marker-"+n:"")),b.style.cssText=P,b.innerText=n||n===0?e+"-"+n:e,C.children[0]?C.insertBefore(b,C.children[0]):C.appendChild(b),b._offset=b["offset"+o.op.d2],Fc(b,0,o,j),b},Fc=function(e,n,i,o){var l={display:"block"},u=i[o?"os2":"p2"],c=i[o?"p2":"os2"];e._isFlipped=o,l[i.a+"Percent"]=o?-100:0,l[i.a]=o?"1px":0,l["border"+u+na]=1,l["border"+c+na]=0,l[i.p]=n+"px",oe.set(e,l)},Me=[],yp={},jl,Qv=function(){return cn()-Cr>34&&(jl||(jl=requestAnimationFrame(Pi)))},Lo=function(){(!Sn||!Sn.isPressed||Sn.startX>Ue.clientWidth)&&(De.cache++,Sn?jl||(jl=requestAnimationFrame(Pi)):Pi(),Cr||ro("scrollStart"),Cr=cn())},bh=function(){Aw=Le.innerWidth,Rw=Le.innerHeight},il=function(e){De.cache++,(e===!0||!un&&!Dw&&!Xe.fullscreenElement&&!Xe.webkitFullscreenElement&&(!pp||Aw!==Le.innerWidth||Math.abs(Le.innerHeight-Rw)>Le.innerHeight*.25))&&qc.restart(!0)},no={},S4=[],Uw=function r(){return $t(Fe,"scrollEnd",r)||Us(!0)},ro=function(e){return no[e]&&no[e].map(function(n){return n()})||S4},tr=[],$w=function(e){for(var n=0;n<tr.length;n+=5)(!e||tr[n+4]&&tr[n+4].query===e)&&(tr[n].style.cssText=tr[n+1],tr[n].getBBox&&tr[n].setAttribute("transform",tr[n+2]||""),tr[n+3].uncache=1)},Yw=function(){De.cache++,De.forEach(function(e){return fn(e)&&(e.rec=e())})},xm=function(e,n){var i;for(bn=0;bn<Me.length;bn++)i=Me[bn],i&&(!n||i._ctx===n)&&(e?i.kill(1):i.revert(!0,!0));us=!0,n&&$w(n),n||ro("revert")},Xw=function(e,n){De.cache++,(n||!kn)&&De.forEach(function(i){return fn(i)&&i.cacheID++&&(i.rec=0)}),nr(e)&&(hm=e,Le.history.scrollRestoration!==e&&(Le.history.scrollRestoration=e))},kn,qs=0,Zv,b4=function(){if(Zv!==qs){var e=Zv=qs;requestAnimationFrame(function(){return e===qs&&Us(!0)})}},Gw=function(){Ue.appendChild(Xo),pm=!Sn&&Xo.offsetHeight||Le.innerHeight,Ue.removeChild(Xo)},Jv=function(e){return Pl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=e?"none":"block"})},Us=function(e,n){if(ir=Xe.documentElement,Ue=Xe.body,dm=[Le,Xe,ir,Ue],Cr&&!e&&!us){Yt(Fe,"scrollEnd",Uw);return}Gw(),kn=Fe.isRefreshing=!0,us||Yw();var i=ro("refreshInit");Lw&&Fe.sort(),n||xm(),De.forEach(function(o){fn(o)&&(o.smooth&&(o.target.style.scrollBehavior="auto"),o(0))}),Me.slice(0).forEach(function(o){return o.refresh()}),us=!1,Me.forEach(function(o){if(o._subPinOffset&&o.pin){var l=o.vars.horizontal?"offsetWidth":"offsetHeight",u=o.pin[l];o.revert(!0,1),o.adjustPinSpacing(o.pin[l]-u),o.refresh()}}),gp=1,Jv(!0),Me.forEach(function(o){var l=ai(o.scroller,o._dir),u=o.vars.end==="max"||o._endClamp&&o.end>l,c=o._startClamp&&o.start>=l;(u||c)&&o.setPositions(c?l-1:o.start,u?Math.max(c?l:o.start+1,l):o.end,!0)}),Jv(!1),gp=0,i.forEach(function(o){return o&&o.render&&o.render(-1)}),De.forEach(function(o){fn(o)&&(o.smooth&&requestAnimationFrame(function(){return o.target.style.scrollBehavior="smooth"}),o.rec&&o(o.rec))}),Xw(hm,1),qc.pause(),qs++,kn=2,Pi(2),Me.forEach(function(o){return fn(o.vars.onRefresh)&&o.vars.onRefresh(o)}),kn=Fe.isRefreshing=!1,ro("refresh")},vp=0,Nc=1,_l,Pi=function(e){if(e===2||!kn&&!us){Fe.isUpdating=!0,_l&&_l.update(0);var n=Me.length,i=cn(),o=i-Sh>=50,l=n&&Me[0].scroll();if(Nc=vp>l?-1:1,kn||(vp=l),o&&(Cr&&!mf&&i-Cr>200&&(Cr=0,ro("scrollEnd")),el=Sh,Sh=i),Nc<0){for(bn=n;bn-- >0;)Me[bn]&&Me[bn].update(0,o);Nc=1}else for(bn=0;bn<n;bn++)Me[bn]&&Me[bn].update(0,o);Fe.isUpdating=!1}jl=0},xp=[Bw,Hw,gm,mm,Sr+wl,Sr+yl,Sr+xl,Sr+vl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Mc=xp.concat([Gs,Ks,"boxSizing","max"+na,"max"+ym,"position",Sr,jt,jt+xl,jt+yl,jt+wl,jt+vl]),k4=function(e,n,i){Go(i);var o=e._gsap;if(o.spacerIsNative)Go(o.spacerState);else if(e._gsap.swappedIn){var l=n.parentNode;l&&(l.insertBefore(e,n),l.removeChild(n))}e._gsap.swappedIn=!1},kh=function(e,n,i,o){if(!e._gsap.swappedIn){for(var l=xp.length,u=n.style,c=e.style,d;l--;)d=xp[l],u[d]=i[d];u.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(u.display="inline-block"),c[gm]=c[mm]="auto",u.flexBasis=i.flexBasis||"auto",u.overflow="visible",u.boxSizing="border-box",u[Gs]=Qc(e,Tn)+Rt,u[Ks]=Qc(e,Ot)+Rt,u[jt]=c[Sr]=c[Hw]=c[Bw]="0",Go(o),c[Gs]=c["max"+na]=i[Gs],c[Ks]=c["max"+ym]=i[Ks],c[jt]=i[jt],e.parentNode!==n&&(e.parentNode.insertBefore(n,e),n.appendChild(e)),e._gsap.swappedIn=!0}},T4=/([A-Z])/g,Go=function(e){if(e){var n=e.t.style,i=e.length,o=0,l,u;for((e.t._gsap||oe.core.getCache(e.t)).uncache=1;o<i;o+=2)u=e[o+1],l=e[o],u?n[l]=u:n[l]&&n.removeProperty(l.replace(T4,"-$1").toLowerCase())}},cc=function(e){for(var n=Mc.length,i=e.style,o=[],l=0;l<n;l++)o.push(Mc[l],i[Mc[l]]);return o.t=e,o},E4=function(e,n,i){for(var o=[],l=e.length,u=i?8:0,c;u<l;u+=2)c=e[u],o.push(c,c in n?n[c]:e[u+1]);return o.t=e.t,o},Lc={left:0,top:0},ex=function(e,n,i,o,l,u,c,d,p,m,v,x,w,b){fn(e)&&(e=e(d)),nr(e)&&e.substr(0,3)==="max"&&(e=x+(e.charAt(4)==="="?jc("0"+e.substr(3),i):0));var S=w?w.time():0,k,C,j;if(w&&w.seek(0),isNaN(e)||(e=+e),rl(e))w&&(e=oe.utils.mapRange(w.scrollTrigger.start,w.scrollTrigger.end,0,x,e)),c&&Fc(c,i,o,!0);else{fn(n)&&(n=n(d));var F=(e||"0").split(" "),P,R,z,D;j=zn(n,d)||Ue,P=Ei(j)||{},(!P||!P.left&&!P.top)&&br(j).display==="none"&&(D=j.style.display,j.style.display="block",P=Ei(j),D?j.style.display=D:j.style.removeProperty("display")),R=jc(F[0],P[o.d]),z=jc(F[1]||"0",i),e=P[o.p]-p[o.p]-m+R+l-z,c&&Fc(c,z,o,i-z<20||c._isStart&&z>20),i-=i-z}if(b&&(d[b]=e||-.001,e<0&&(e=0)),u){var I=e+i,H=u._isStart;k="scroll"+o.d2,Fc(u,I,o,H&&I>20||!H&&(v?Math.max(Ue[k],ir[k]):u.parentNode[k])<=I+1),v&&(p=Ei(c),v&&(u.style[o.op.p]=p[o.op.p]-o.op.m-u._offset+Rt))}return w&&j&&(k=Ei(j),w.seek(x),C=Ei(j),w._caScrollDist=k[o.p]-C[o.p],e=e/w._caScrollDist*x),w&&w.seek(S),w?e:Math.round(e)},C4=/(webkit|moz|length|cssText|inset)/i,tx=function(e,n,i,o){if(e.parentNode!==n){var l=e.style,u,c;if(n===Ue){e._stOrig=l.cssText,c=br(e);for(u in c)!+u&&!C4.test(u)&&c[u]&&typeof l[u]=="string"&&u!=="0"&&(l[u]=c[u]);l.top=i,l.left=o}else l.cssText=e._stOrig;oe.core.getCache(e).uncache=1,n.appendChild(e)}},Kw=function(e,n,i){var o=n,l=o;return function(u){var c=Math.round(e());return c!==o&&c!==l&&Math.abs(c-o)>3&&Math.abs(c-l)>3&&(u=c,i&&i()),l=o,o=Math.round(u),o}},fc=function(e,n,i){var o={};o[n.p]="+="+i,oe.set(e,o)},nx=function(e,n){var i=hs(e,n),o="_scroll"+n.p2,l=function u(c,d,p,m,v){var x=u.tween,w=d.onComplete,b={};p=p||i();var S=Kw(i,p,function(){x.kill(),u.tween=0});return v=m&&v||0,m=m||c-p,x&&x.kill(),d[o]=c,d.inherit=!1,d.modifiers=b,b[o]=function(){return S(p+m*x.ratio+v*x.ratio*x.ratio)},d.onUpdate=function(){De.cache++,u.tween&&Pi()},d.onComplete=function(){u.tween=0,w&&w.call(x)},x=u.tween=oe.to(e,d),x};return e[o]=i,i.wheelHandler=function(){return l.tween&&l.tween.kill()&&(l.tween=0)},Yt(e,"wheel",i.wheelHandler),Fe.isTouch&&Yt(e,"touchmove",i.wheelHandler),l},Fe=(function(){function r(n,i){Ao||r.register(oe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),mp(this),this.init(n,i)}var e=r.prototype;return e.init=function(i,o){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!tl){this.update=this.refresh=this.kill=ri;return}i=Kv(nr(i)||rl(i)||i.nodeType?{trigger:i}:i,lc);var l=i,u=l.onUpdate,c=l.toggleClass,d=l.id,p=l.onToggle,m=l.onRefresh,v=l.scrub,x=l.trigger,w=l.pin,b=l.pinSpacing,S=l.invalidateOnRefresh,k=l.anticipatePin,C=l.onScrubComplete,j=l.onSnapComplete,F=l.once,P=l.snap,R=l.pinReparent,z=l.pinSpacer,D=l.containerAnimation,I=l.fastScrollEnd,H=l.preventOverlaps,O=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Tn:Ot,J=!v&&v!==0,Y=zn(i.scroller||Le),he=oe.core.getCache(Y),se=to(Y),pe=("pinType"in i?i.pinType:ls(Y,"pinType")||se&&"fixed")==="fixed",ce=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],te=J&&i.toggleActions.split(" "),U="markers"in i?i.markers:lc.markers,Q=se?0:parseFloat(br(Y)["border"+O.p2+na])||0,E=this,M=i.onRefreshInit&&function(){return i.onRefreshInit(E)},$=y4(Y,se,O),xe=v4(Y,se),fe=0,we=0,_e=0,Se=hs(Y,O),Ce,Pe,pt,wt,zt,Re,et,Kt,tn,W,nn,Xn,Pn,$e,Gn,jr,Xr,_t,Fr,tt,rn,pn,mn,Nr,mt,xs,dr,Mi,Gr,hr,Mr,je,Lr,It,Vt,jn,Kr,di,pr;if(E._startClamp=E._endClamp=!1,E._dir=O,k*=45,E.scroller=Y,E.scroll=D?D.time.bind(D):Se,wt=Se(),us&&Se.rec==null&&(Se.rec=wt),E.vars=i,o=o||i.animation,"refreshPriority"in i&&(Lw=1,i.refreshPriority===-9999&&(_l=E)),he.tweenScroll=he.tweenScroll||{top:nx(Y,Ot),left:nx(Y,Tn)},E.tweenTo=Ce=he.tweenScroll[O.p],E.scrubDuration=function(ee){Lr=rl(ee)&&ee,Lr?je?je.duration(ee):je=oe.to(o,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Lr,paused:!0,onComplete:function(){return C&&C(E)}}):(je&&je.progress(1).kill(),je=0)},o&&(o.vars.lazy=!1,o._initted&&!E.isReverted||o.vars.immediateRender!==!1&&i.immediateRender!==!1&&o.duration()&&o.render(0,!0,!0),E.animation=o.pause(),o.scrollTrigger=E,E.scrubDuration(v),hr=0,d||(d=o.vars.id)),P&&((!Is(P)||P.push)&&(P={snapTo:P}),"scrollBehavior"in Ue.style&&oe.set(se?[Ue,ir]:Y,{scrollBehavior:"auto"}),De.forEach(function(ee){return fn(ee)&&ee.target===(se?Xe.scrollingElement||ir:Y)&&(ee.smooth=!1)}),pt=fn(P.snapTo)?P.snapTo:P.snapTo==="labels"?w4(o):P.snapTo==="labelsDirectional"?_4(o):P.directional!==!1?function(ee,be){return vm(P.snapTo)(ee,cn()-we<500?0:be.direction)}:oe.utils.snap(P.snapTo),It=P.duration||{min:.1,max:2},It=Is(It)?gl(It.min,It.max):gl(It,It),Vt=oe.delayedCall(P.delay||Lr/2||.1,function(){var ee=Se(),be=cn()-we<500,me=Ce.tween;if((be||Math.abs(E.getVelocity())<10)&&!me&&!mf&&fe!==ee){var ke=(ee-Re)/$e,lt=o&&!J?o.totalProgress():ke,Ne=be?0:(lt-Mr)/(cn()-el)*1e3||0,nt=oe.utils.clamp(-ke,1-ke,Mo(Ne/2)*Ne/.185),Bt=ke+(P.inertia===!1?0:nt),st,Qe,Ie=P,Fn=Ie.onStart,Ze=Ie.onInterrupt,gn=Ie.onComplete;if(st=pt(Bt,E),rl(st)||(st=Bt),Qe=Math.max(0,Math.round(Re+st*$e)),ee<=et&&ee>=Re&&Qe!==ee){if(me&&!me._initted&&me.data<=Mo(Qe-ee))return;P.inertia===!1&&(nt=st-ke),Ce(Qe,{duration:It(Mo(Math.max(Mo(Bt-lt),Mo(st-lt))*.185/Ne/.05||0)),ease:P.ease||"power3",data:Mo(Qe-ee),onInterrupt:function(){return Vt.restart(!0)&&Ze&&No(E,Ze)},onComplete:function(){E.update(),fe=Se(),o&&!J&&(je?je.resetTo("totalProgress",st,o._tTime/o._tDur):o.progress(st)),hr=Mr=o&&!J?o.totalProgress():E.progress,j&&j(E),gn&&No(E,gn)}},ee,nt*$e,Qe-ee-nt*$e),Fn&&No(E,Fn,Ce.tween)}}else E.isActive&&fe!==ee&&Vt.restart(!0)}).pause()),d&&(yp[d]=E),x=E.trigger=zn(x||w!==!0&&w),pr=x&&x._gsap&&x._gsap.stRevert,pr&&(pr=pr(E)),w=w===!0?x:zn(w),nr(c)&&(c={targets:x,className:c}),w&&(b===!1||b===Sr||(b=!b&&w.parentNode&&w.parentNode.style&&br(w.parentNode).display==="flex"?!1:jt),E.pin=w,Pe=oe.core.getCache(w),Pe.spacer?Gn=Pe.pinState:(z&&(z=zn(z),z&&!z.nodeType&&(z=z.current||z.nativeElement),Pe.spacerIsNative=!!z,z&&(Pe.spacerState=cc(z))),Pe.spacer=_t=z||Xe.createElement("div"),_t.classList.add("pin-spacer"),d&&_t.classList.add("pin-spacer-"+d),Pe.pinState=Gn=cc(w)),i.force3D!==!1&&oe.set(w,{force3D:!0}),E.spacer=_t=Pe.spacer,Gr=br(w),Nr=Gr[b+O.os2],tt=oe.getProperty(w),rn=oe.quickSetter(w,O.a,Rt),kh(w,_t,Gr),Xr=cc(w)),U){Xn=Is(U)?Kv(U,qv):qv,W=uc("scroller-start",d,Y,O,Xn,0),nn=uc("scroller-end",d,Y,O,Xn,0,W),Fr=W["offset"+O.op.d2];var Li=zn(ls(Y,"content")||Y);Kt=this.markerStart=uc("start",d,Li,O,Xn,Fr,0,D),tn=this.markerEnd=uc("end",d,Li,O,Xn,Fr,0,D),D&&(di=oe.quickSetter([Kt,tn],O.a,Rt)),!pe&&!(ci.length&&ls(Y,"fixedMarkers")===!0)&&(x4(se?Ue:Y),oe.set([W,nn],{force3D:!0}),xs=oe.quickSetter(W,O.a,Rt),Mi=oe.quickSetter(nn,O.a,Rt))}if(D){var Ee=D.vars.onUpdate,ge=D.vars.onUpdateParams;D.eventCallback("onUpdate",function(){E.update(0,0,1),Ee&&Ee.apply(D,ge||[])})}if(E.previous=function(){return Me[Me.indexOf(E)-1]},E.next=function(){return Me[Me.indexOf(E)+1]},E.revert=function(ee,be){if(!be)return E.kill(!0);var me=ee!==!1||!E.enabled,ke=un;me!==E.isReverted&&(me&&(jn=Math.max(Se(),E.scroll.rec||0),_e=E.progress,Kr=o&&o.progress()),Kt&&[Kt,tn,W,nn].forEach(function(lt){return lt.style.display=me?"none":"block"}),me&&(un=E,E.update(me)),w&&(!R||!E.isActive)&&(me?k4(w,_t,Gn):kh(w,_t,br(w),mt)),me||E.update(me),un=ke,E.isReverted=me)},E.refresh=function(ee,be,me,ke){if(!((un||!E.enabled)&&!be)){if(w&&ee&&Cr){Yt(r,"scrollEnd",Uw);return}!kn&&M&&M(E),un=E,Ce.tween&&!me&&(Ce.tween.kill(),Ce.tween=0),je&&je.pause(),S&&o&&(o.revert({kill:!1}).invalidate(),o.getChildren?o.getChildren(!0,!0,!1).forEach(function(Qr){return Qr.vars.immediateRender&&Qr.render(0,!0,!0)}):o.vars.immediateRender&&o.render(0,!0,!0)),E.isReverted||E.revert(!0,!0),E._subPinOffset=!1;var lt=$(),Ne=xe(),nt=D?D.duration():ai(Y,O),Bt=$e<=.01||!$e,st=0,Qe=ke||0,Ie=Is(me)?me.end:i.end,Fn=i.endTrigger||x,Ze=Is(me)?me.start:i.start||(i.start===0||!x?0:w?"0 0":"0 100%"),gn=E.pinnedContainer=i.pinnedContainer&&zn(i.pinnedContainer,E),Kn=x&&Math.max(0,Me.indexOf(E))||0,Et=Kn,Ct,Mt,hi,so,Ae,St,Nn,oo,ws,_s,qn,qr,yn;for(U&&Is(me)&&(qr=oe.getProperty(W,O.p),yn=oe.getProperty(nn,O.p));Et-- >0;)St=Me[Et],St.end||St.refresh(0,1)||(un=E),Nn=St.pin,Nn&&(Nn===x||Nn===w||Nn===gn)&&!St.isReverted&&(_s||(_s=[]),_s.unshift(St),St.revert(!0,!0)),St!==Me[Et]&&(Kn--,Et--);for(fn(Ze)&&(Ze=Ze(E)),Ze=$v(Ze,"start",E),Re=ex(Ze,x,lt,O,Se(),Kt,W,E,Ne,Q,pe,nt,D,E._startClamp&&"_startClamp")||(w?-.001:0),fn(Ie)&&(Ie=Ie(E)),nr(Ie)&&!Ie.indexOf("+=")&&(~Ie.indexOf(" ")?Ie=(nr(Ze)?Ze.split(" ")[0]:"")+Ie:(st=jc(Ie.substr(2),lt),Ie=nr(Ze)?Ze:(D?oe.utils.mapRange(0,D.duration(),D.scrollTrigger.start,D.scrollTrigger.end,Re):Re)+st,Fn=x)),Ie=$v(Ie,"end",E),et=Math.max(Re,ex(Ie||(Fn?"100% 0":nt),Fn,lt,O,Se()+st,tn,nn,E,Ne,Q,pe,nt,D,E._endClamp&&"_endClamp"))||-.001,st=0,Et=Kn;Et--;)St=Me[Et]||{},Nn=St.pin,Nn&&St.start-St._pinPush<=Re&&!D&&St.end>0&&(Ct=St.end-(E._startClamp?Math.max(0,St.start):St.start),(Nn===x&&St.start-St._pinPush<Re||Nn===gn)&&isNaN(Ze)&&(st+=Ct*(1-St.progress)),Nn===w&&(Qe+=Ct));if(Re+=st,et+=st,E._startClamp&&(E._startClamp+=st),E._endClamp&&!kn&&(E._endClamp=et||-.001,et=Math.min(et,ai(Y,O))),$e=et-Re||(Re-=.01)&&.001,Bt&&(_e=oe.utils.clamp(0,1,oe.utils.normalize(Re,et,jn))),E._pinPush=Qe,Kt&&st&&(Ct={},Ct[O.a]="+="+st,gn&&(Ct[O.p]="-="+Se()),oe.set([Kt,tn],Ct)),w&&!(gp&&E.end>=ai(Y,O)))Ct=br(w),so=O===Ot,hi=Se(),pn=parseFloat(tt(O.a))+Qe,!nt&&et>1&&(qn=(se?Xe.scrollingElement||ir:Y).style,qn={style:qn,value:qn["overflow"+O.a.toUpperCase()]},se&&br(Ue)["overflow"+O.a.toUpperCase()]!=="scroll"&&(qn.style["overflow"+O.a.toUpperCase()]="scroll")),kh(w,_t,Ct),Xr=cc(w),Mt=Ei(w,!0),oo=pe&&hs(Y,so?Tn:Ot)(),b?(mt=[b+O.os2,$e+Qe+Rt],mt.t=_t,Et=b===jt?Qc(w,O)+$e+Qe:0,Et&&(mt.push(O.d,Et+Rt),_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=Et+Rt)),Go(mt),gn&&Me.forEach(function(Qr){Qr.pin===gn&&Qr.vars.pinSpacing!==!1&&(Qr._subPinOffset=!0)}),pe&&Se(jn)):(Et=Qc(w,O),Et&&_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=Et+Rt)),pe&&(Ae={top:Mt.top+(so?hi-Re:oo)+Rt,left:Mt.left+(so?oo:hi-Re)+Rt,boxSizing:"border-box",position:"fixed"},Ae[Gs]=Ae["max"+na]=Math.ceil(Mt.width)+Rt,Ae[Ks]=Ae["max"+ym]=Math.ceil(Mt.height)+Rt,Ae[Sr]=Ae[Sr+xl]=Ae[Sr+yl]=Ae[Sr+wl]=Ae[Sr+vl]="0",Ae[jt]=Ct[jt],Ae[jt+xl]=Ct[jt+xl],Ae[jt+yl]=Ct[jt+yl],Ae[jt+wl]=Ct[jt+wl],Ae[jt+vl]=Ct[jt+vl],jr=E4(Gn,Ae,R),kn&&Se(0)),o?(ws=o._initted,wh(1),o.render(o.duration(),!0,!0),mn=tt(O.a)-pn+$e+Qe,dr=Math.abs($e-mn)>1,pe&&dr&&jr.splice(jr.length-2,2),o.render(0,!0,!0),ws||o.invalidate(!0),o.parent||o.totalTime(o.totalTime()),wh(0)):mn=$e,qn&&(qn.value?qn.style["overflow"+O.a.toUpperCase()]=qn.value:qn.style.removeProperty("overflow-"+O.a));else if(x&&Se()&&!D)for(Mt=x.parentNode;Mt&&Mt!==Ue;)Mt._pinOffset&&(Re-=Mt._pinOffset,et-=Mt._pinOffset),Mt=Mt.parentNode;_s&&_s.forEach(function(Qr){return Qr.revert(!1,!0)}),E.start=Re,E.end=et,wt=zt=kn?jn:Se(),!D&&!kn&&!us&&(wt<jn&&Se(jn),E.scroll.rec=0),E.revert(!1,!0),we=cn(),Vt&&(fe=-1,Vt.restart(!0)),un=0,o&&J&&(o._initted||Kr)&&o.progress()!==Kr&&o.progress(Kr||0,!0).render(o.time(),!0,!0),(Bt||_e!==E.progress||D||S||o&&!o._initted)&&(o&&!J&&(o._initted||_e||o.vars.immediateRender!==!1)&&o.totalProgress(D&&Re<-.001&&!_e?oe.utils.normalize(Re,et,0):_e,!0),E.progress=Bt||(wt-Re)/$e===_e?0:_e),w&&b&&(_t._pinOffset=Math.round(E.progress*mn)),je&&je.invalidate(),isNaN(qr)||(qr-=oe.getProperty(W,O.p),yn-=oe.getProperty(nn,O.p),fc(W,O,qr),fc(Kt,O,qr-(ke||0)),fc(nn,O,yn),fc(tn,O,yn-(ke||0))),Bt&&!kn&&E.update(),m&&!kn&&!Pn&&(Pn=!0,m(E),Pn=!1)}},E.getVelocity=function(){return(Se()-zt)/(cn()-el)*1e3||0},E.endAnimation=function(){Xa(E.callbackAnimation),o&&(je?je.progress(1):o.paused()?J||Xa(o,E.direction<0,1):Xa(o,o.reversed()))},E.labelToScroll=function(ee){return o&&o.labels&&(Re||E.refresh()||Re)+o.labels[ee]/o.duration()*$e||0},E.getTrailing=function(ee){var be=Me.indexOf(E),me=E.direction>0?Me.slice(0,be).reverse():Me.slice(be+1);return(nr(ee)?me.filter(function(ke){return ke.vars.preventOverlaps===ee}):me).filter(function(ke){return E.direction>0?ke.end<=Re:ke.start>=et})},E.update=function(ee,be,me){if(!(D&&!me&&!ee)){var ke=kn===!0?jn:E.scroll(),lt=ee?0:(ke-Re)/$e,Ne=lt<0?0:lt>1?1:lt||0,nt=E.progress,Bt,st,Qe,Ie,Fn,Ze,gn,Kn;if(be&&(zt=wt,wt=D?Se():ke,P&&(Mr=hr,hr=o&&!J?o.totalProgress():Ne)),k&&w&&!un&&!ic&&Cr&&(!Ne&&Re<ke+(ke-zt)/(cn()-el)*k?Ne=1e-4:Ne===1&&et>ke+(ke-zt)/(cn()-el)*k&&(Ne=.9999)),Ne!==nt&&E.enabled){if(Bt=E.isActive=!!Ne&&Ne<1,st=!!nt&&nt<1,Ze=Bt!==st,Fn=Ze||!!Ne!=!!nt,E.direction=Ne>nt?1:-1,E.progress=Ne,Fn&&!un&&(Qe=Ne&&!nt?0:Ne===1?1:nt===1?2:3,J&&(Ie=!Ze&&te[Qe+1]!=="none"&&te[Qe+1]||te[Qe],Kn=o&&(Ie==="complete"||Ie==="reset"||Ie in o))),H&&(Ze||Kn)&&(Kn||v||!o)&&(fn(H)?H(E):E.getTrailing(H).forEach(function(hi){return hi.endAnimation()})),J||(je&&!un&&!ic?(je._dp._time-je._start!==je._time&&je.render(je._dp._time-je._start),je.resetTo?je.resetTo("totalProgress",Ne,o._tTime/o._tDur):(je.vars.totalProgress=Ne,je.invalidate().restart())):o&&o.totalProgress(Ne,!!(un&&(we||ee)))),w){if(ee&&b&&(_t.style[b+O.os2]=Nr),!pe)rn(nl(pn+mn*Ne));else if(Fn){if(gn=!ee&&Ne>nt&&et+1>ke&&ke+1>=ai(Y,O),R)if(!ee&&(Bt||gn)){var Et=Ei(w,!0),Ct=ke-Re;tx(w,Ue,Et.top+(O===Ot?Ct:0)+Rt,Et.left+(O===Ot?0:Ct)+Rt)}else tx(w,_t);Go(Bt||gn?jr:Xr),dr&&Ne<1&&Bt||rn(pn+(Ne===1&&!gn?mn:0))}}P&&!Ce.tween&&!un&&!ic&&Vt.restart(!0),c&&(Ze||F&&Ne&&(Ne<1||!_h))&&Pl(c.targets).forEach(function(hi){return hi.classList[Bt||F?"add":"remove"](c.className)}),u&&!J&&!ee&&u(E),Fn&&!un?(J&&(Kn&&(Ie==="complete"?o.pause().totalProgress(1):Ie==="reset"?o.restart(!0).pause():Ie==="restart"?o.restart(!0):o[Ie]()),u&&u(E)),(Ze||!_h)&&(p&&Ze&&No(E,p),ce[Qe]&&No(E,ce[Qe]),F&&(Ne===1?E.kill(!1,1):ce[Qe]=0),Ze||(Qe=Ne===1?1:3,ce[Qe]&&No(E,ce[Qe]))),I&&!Bt&&Math.abs(E.getVelocity())>(rl(I)?I:2500)&&(Xa(E.callbackAnimation),je?je.progress(1):Xa(o,Ie==="reverse"?1:!Ne,1))):J&&u&&!un&&u(E)}if(Mi){var Mt=D?ke/D.duration()*(D._caScrollDist||0):ke;xs(Mt+(W._isFlipped?1:0)),Mi(Mt)}di&&di(-ke/D.duration()*(D._caScrollDist||0))}},E.enable=function(ee,be){E.enabled||(E.enabled=!0,Yt(Y,"resize",il),se||Yt(Y,"scroll",Lo),M&&Yt(r,"refreshInit",M),ee!==!1&&(E.progress=_e=0,wt=zt=fe=Se()),be!==!1&&E.refresh())},E.getTween=function(ee){return ee&&Ce?Ce.tween:je},E.setPositions=function(ee,be,me,ke){if(D){var lt=D.scrollTrigger,Ne=D.duration(),nt=lt.end-lt.start;ee=lt.start+nt*ee/Ne,be=lt.start+nt*be/Ne}E.refresh(!1,!1,{start:Yv(ee,me&&!!E._startClamp),end:Yv(be,me&&!!E._endClamp)},ke),E.update()},E.adjustPinSpacing=function(ee){if(mt&&ee){var be=mt.indexOf(O.d)+1;mt[be]=parseFloat(mt[be])+ee+Rt,mt[1]=parseFloat(mt[1])+ee+Rt,Go(mt)}},E.disable=function(ee,be){if(ee!==!1&&E.revert(!0,!0),E.enabled&&(E.enabled=E.isActive=!1,be||je&&je.pause(),jn=0,Pe&&(Pe.uncache=1),M&&$t(r,"refreshInit",M),Vt&&(Vt.pause(),Ce.tween&&Ce.tween.kill()&&(Ce.tween=0)),!se)){for(var me=Me.length;me--;)if(Me[me].scroller===Y&&Me[me]!==E)return;$t(Y,"resize",il),se||$t(Y,"scroll",Lo)}},E.kill=function(ee,be){E.disable(ee,be),je&&!be&&je.kill(),d&&delete yp[d];var me=Me.indexOf(E);me>=0&&Me.splice(me,1),me===bn&&Nc>0&&bn--,me=0,Me.forEach(function(ke){return ke.scroller===E.scroller&&(me=1)}),me||kn||us||(E.scroll.rec=0),o&&(o.scrollTrigger=null,ee&&o.revert({kill:!1}),be||o.kill()),Kt&&[Kt,tn,W,nn].forEach(function(ke){return ke.parentNode&&ke.parentNode.removeChild(ke)}),_l===E&&(_l=0),w&&(Pe&&(Pe.uncache=1),me=0,Me.forEach(function(ke){return ke.pin===w&&me++}),me||(Pe.spacer=0)),i.onKill&&i.onKill(E)},Me.push(E),E.enable(!1,!1),pr&&pr(E),o&&o.add&&!$e){var ze=E.update;E.update=function(){E.update=ze,De.cache++,Re||et||E.refresh()},oe.delayedCall(.01,E.update),$e=.01,Re=et=0}else E.refresh();w&&b4()},r.register=function(i){return Ao||(oe=i||zw(),Ow()&&window.document&&r.enable(),Ao=tl),Ao},r.defaults=function(i){if(i)for(var o in i)lc[o]=i[o];return lc},r.disable=function(i,o){tl=0,Me.forEach(function(u){return u[o?"kill":"disable"](i)}),$t(Le,"wheel",Lo),$t(Xe,"scroll",Lo),clearInterval(rc),$t(Xe,"touchcancel",ri),$t(Ue,"touchstart",ri),oc($t,Xe,"pointerdown,touchstart,mousedown",Xv),oc($t,Xe,"pointerup,touchend,mouseup",Gv),qc.kill(),sc($t);for(var l=0;l<De.length;l+=3)ac($t,De[l],De[l+1]),ac($t,De[l],De[l+2])},r.enable=function(){if(Le=window,Xe=document,ir=Xe.documentElement,Ue=Xe.body,oe){if(Pl=oe.utils.toArray,gl=oe.utils.clamp,mp=oe.core.context||ri,wh=oe.core.suppressOverwrites||ri,hm=Le.history.scrollRestoration||"auto",vp=Le.pageYOffset||0,oe.core.globals("ScrollTrigger",r),Ue){tl=1,Xo=document.createElement("div"),Xo.style.height="100vh",Xo.style.position="absolute",Gw(),g4(),Tt.register(oe),r.isTouch=Tt.isTouch,ts=Tt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),pp=Tt.isTouch===1,Yt(Le,"wheel",Lo),dm=[Le,Xe,ir,Ue],oe.matchMedia?(r.matchMedia=function(m){var v=oe.matchMedia(),x;for(x in m)v.add(x,m[x]);return v},oe.addEventListener("matchMediaInit",function(){Yw(),xm()}),oe.addEventListener("matchMediaRevert",function(){return $w()}),oe.addEventListener("matchMedia",function(){Us(0,1),ro("matchMedia")}),oe.matchMedia().add("(orientation: portrait)",function(){return bh(),bh})):console.warn("Requires GSAP 3.11.0 or later"),bh(),Yt(Xe,"scroll",Lo);var i=Ue.hasAttribute("style"),o=Ue.style,l=o.borderTopStyle,u=oe.core.Animation.prototype,c,d;for(u.revert||Object.defineProperty(u,"revert",{value:function(){return this.time(-.01,!0)}}),o.borderTopStyle="solid",c=Ei(Ue),Ot.m=Math.round(c.top+Ot.sc())||0,Tn.m=Math.round(c.left+Tn.sc())||0,l?o.borderTopStyle=l:o.removeProperty("border-top-style"),i||(Ue.setAttribute("style",""),Ue.removeAttribute("style")),rc=setInterval(Qv,250),oe.delayedCall(.5,function(){return ic=0}),Yt(Xe,"touchcancel",ri),Yt(Ue,"touchstart",ri),oc(Yt,Xe,"pointerdown,touchstart,mousedown",Xv),oc(Yt,Xe,"pointerup,touchend,mouseup",Gv),hp=oe.utils.checkPrefix("transform"),Mc.push(hp),Ao=cn(),qc=oe.delayedCall(.2,Us).pause(),Oo=[Xe,"visibilitychange",function(){var m=Le.innerWidth,v=Le.innerHeight;Xe.hidden?(Wv=m,Uv=v):(Wv!==m||Uv!==v)&&il()},Xe,"DOMContentLoaded",Us,Le,"load",Us,Le,"resize",il],sc(Yt),Me.forEach(function(m){return m.enable(0,1)}),d=0;d<De.length;d+=3)ac($t,De[d],De[d+1]),ac($t,De[d],De[d+2])}else if(Xe){var p=function m(){r.enable(),Xe.removeEventListener("DOMContentLoaded",m)};Xe.addEventListener("DOMContentLoaded",p)}}},r.config=function(i){"limitCallbacks"in i&&(_h=!!i.limitCallbacks);var o=i.syncInterval;o&&clearInterval(rc)||(rc=o)&&setInterval(Qv,o),"ignoreMobileResize"in i&&(pp=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(sc($t)||sc(Yt,i.autoRefreshEvents||"none"),Dw=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,o){var l=zn(i),u=De.indexOf(l),c=to(l);~u&&De.splice(u,c?6:2),o&&(c?ci.unshift(Le,o,Ue,o,ir,o):ci.unshift(l,o))},r.clearMatchMedia=function(i){Me.forEach(function(o){return o._ctx&&o._ctx.query===i&&o._ctx.kill(!0,!0)})},r.isInViewport=function(i,o,l){var u=(nr(i)?zn(i):i).getBoundingClientRect(),c=u[l?Gs:Ks]*o||0;return l?u.right-c>0&&u.left+c<Le.innerWidth:u.bottom-c>0&&u.top+c<Le.innerHeight},r.positionInViewport=function(i,o,l){nr(i)&&(i=zn(i));var u=i.getBoundingClientRect(),c=u[l?Gs:Ks],d=o==null?c/2:o in Zc?Zc[o]*c:~o.indexOf("%")?parseFloat(o)*c/100:parseFloat(o)||0;return l?(u.left+d)/Le.innerWidth:(u.top+d)/Le.innerHeight},r.killAll=function(i){if(Me.slice(0).forEach(function(l){return l.vars.id!=="ScrollSmoother"&&l.kill()}),i!==!0){var o=no.killAll||[];no={},o.forEach(function(l){return l()})}},r})();Fe.version="3.15.1";Fe.saveStyles=function(r){return r?Pl(r).forEach(function(e){if(e&&e.style){var n=tr.indexOf(e);n>=0&&tr.splice(n,5),tr.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),oe.core.getCache(e),mp())}}):tr};Fe.revert=function(r,e){return xm(!r,e)};Fe.create=function(r,e){return new Fe(r,e)};Fe.refresh=function(r){return r?il(!0):(Ao||Fe.register())&&Us(!0)};Fe.update=function(r){return++De.cache&&Pi(r===!0?2:0)};Fe.clearScrollMemory=Xw;Fe.maxScroll=function(r,e){return ai(r,e?Tn:Ot)};Fe.getScrollFunc=function(r,e){return hs(zn(r),e?Tn:Ot)};Fe.getById=function(r){return yp[r]};Fe.getAll=function(){return Me.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Fe.isScrolling=function(){return!!Cr};Fe.snapDirectional=vm;Fe.addEventListener=function(r,e){var n=no[r]||(no[r]=[]);~n.indexOf(e)||n.push(e)};Fe.removeEventListener=function(r,e){var n=no[r],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)};Fe.batch=function(r,e){var n=[],i={},o=e.interval||.016,l=e.batchMax||1e9,u=function(p,m){var v=[],x=[],w=oe.delayedCall(o,function(){m(v,x),v=[],x=[]}).pause();return function(b){v.length||w.restart(!0),v.push(b.trigger),x.push(b),l<=v.length&&w.progress(1)}},c;for(c in e)i[c]=c.substr(0,2)==="on"&&fn(e[c])&&c!=="onRefreshInit"?u(c,e[c]):e[c];return fn(l)&&(l=l(),Yt(Fe,"refresh",function(){return l=e.batchMax()})),Pl(r).forEach(function(d){var p={};for(c in i)p[c]=i[c];p.trigger=d,n.push(Fe.create(p))}),n};var rx=function(e,n,i,o){return n>o?e(o):n<0&&e(0),i>o?(o-n)/(i-n):i<0?n/(n-i):1},Th=function r(e,n){n===!0?e.style.removeProperty("touch-action"):e.style.touchAction=n===!0?"auto":n?"pan-"+n+(Tt.isTouch?" pinch-zoom":""):"none",e===ir&&r(Ue,n)},dc={auto:1,scroll:1},P4=function(e){var n=e.event,i=e.target,o=e.axis,l=(n.changedTouches?n.changedTouches[0]:n).target,u=l._gsap||oe.core.getCache(l),c=cn(),d;if(!u._isScrollT||c-u._isScrollT>2e3){for(;l&&l!==Ue&&(l.scrollHeight<=l.clientHeight&&l.scrollWidth<=l.clientWidth||!(dc[(d=br(l)).overflowY]||dc[d.overflowX]));)l=l.parentNode;u._isScroll=l&&l!==i&&!to(l)&&(dc[(d=br(l)).overflowY]||dc[d.overflowX]),u._isScrollT=c}(u._isScroll||o==="x")&&(n.stopPropagation(),n._gsapAllow=!0)},qw=function(e,n,i,o){return Tt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:o=o&&P4,onPress:o,onDrag:o,onScroll:o,onEnable:function(){return i&&Yt(Xe,Tt.eventTypes[0],sx,!1,!0)},onDisable:function(){return $t(Xe,Tt.eventTypes[0],sx,!0)}})},j4=/(input|label|select|textarea)/i,ix,sx=function(e){var n=j4.test(e.target.tagName);(n||ix)&&(e._gsapAllow=!0,ix=n)},F4=function(e){Is(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var n=e,i=n.normalizeScrollX,o=n.momentum,l=n.allowNestedScroll,u=n.onRelease,c,d,p=zn(e.target)||ir,m=oe.core.globals().ScrollSmoother,v=m&&m.get(),x=ts&&(e.content&&zn(e.content)||v&&e.content!==!1&&!v.smooth()&&v.content()),w=hs(p,Ot),b=hs(p,Tn),S=1,k=(Tt.isTouch&&Le.visualViewport?Le.visualViewport.scale*Le.visualViewport.width:Le.outerWidth)/Le.innerWidth,C=0,j=fn(o)?function(){return o(c)}:function(){return o||2.8},F,P,R=qw(p,e.type,!0,l),z=function(){return P=!1},D=ri,I=ri,H=function(){d=ai(p,Ot),I=gl(ts?1:0,d),i&&(D=gl(0,ai(p,Tn))),F=qs},O=function(){x._gsap.y=nl(parseFloat(x._gsap.y)+w.offset)+"px",x.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(x._gsap.y)+", 0, 1)",w.offset=w.cacheID=0},J=function(){if(P){requestAnimationFrame(z);var U=nl(c.deltaY/2),Q=I(w.v-U);if(x&&Q!==w.v+w.offset){w.offset=Q-w.v;var E=nl((parseFloat(x&&x._gsap.y)||0)-w.offset);x.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+E+", 0, 1)",x._gsap.y=E+"px",w.cacheID=De.cache,Pi()}return!0}w.offset&&O(),P=!0},Y,he,se,pe,ce=function(){H(),Y.isActive()&&Y.vars.scrollY>d&&(w()>d?Y.progress(1)&&w(d):Y.resetTo("scrollY",d))};return x&&oe.set(x,{y:"+=0"}),e.ignoreCheck=function(te){return ts&&te.type==="touchmove"&&J()||S>1.05&&te.type!=="touchstart"||c.isGesturing||te.touches&&te.touches.length>1},e.onPress=function(){P=!1;var te=S;S=nl((Le.visualViewport&&Le.visualViewport.scale||1)/k),Y.pause(),te!==S&&Th(p,S>1.01?!0:i?!1:"x"),he=b(),se=w(),H(),F=qs},e.onRelease=e.onGestureStart=function(te,U){if(w.offset&&O(),!U)pe.restart(!0);else{De.cache++;var Q=j(),E,M;i&&(E=b(),M=E+Q*.05*-te.velocityX/.227,Q*=rx(b,E,M,ai(p,Tn)),Y.vars.scrollX=D(M)),E=w(),M=E+Q*.05*-te.velocityY/.227,Q*=rx(w,E,M,ai(p,Ot)),Y.vars.scrollY=I(M),Y.invalidate().duration(Q).play(.01),(ts&&Y.vars.scrollY>=d||E>=d-1)&&oe.to({},{onUpdate:ce,duration:Q})}u&&u(te)},e.onWheel=function(){Y._ts&&Y.pause(),cn()-C>1e3&&(F=0,C=cn())},e.onChange=function(te,U,Q,E,M){if(qs!==F&&H(),U&&i&&b(D(E[2]===U?he+(te.startX-te.x):b()+U-E[1])),Q){w.offset&&O();var $=M[2]===Q,xe=$?se+te.startY-te.y:w()+Q-M[1],fe=I(xe);$&&xe!==fe&&(se+=fe-xe),w(fe)}(Q||U)&&Pi()},e.onEnable=function(){Th(p,i?!1:"x"),Fe.addEventListener("refresh",ce),Yt(Le,"resize",ce),w.smooth&&(w.target.style.scrollBehavior="auto",w.smooth=b.smooth=!1),R.enable()},e.onDisable=function(){Th(p,!0),$t(Le,"resize",ce),Fe.removeEventListener("refresh",ce),R.kill()},e.lockAxis=e.lockAxis!==!1,c=new Tt(e),c.iOS=ts,ts&&!w()&&w(1),ts&&oe.ticker.add(ri),pe=c._dc,Y=oe.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Kw(w,w(),function(){return Y.pause()})},onUpdate:Pi,onComplete:pe.vars.onComplete}),c};Fe.sort=function(r){if(fn(r))return Me.sort(r);var e=Le.pageYOffset||0;return Fe.getAll().forEach(function(n){return n._sortY=n.trigger?e+n.trigger.getBoundingClientRect().top:n.start+Le.innerHeight}),Me.sort(r||function(n,i){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};Fe.observe=function(r){return new Tt(r)};Fe.normalizeScroll=function(r){if(typeof r>"u")return Sn;if(r===!0&&Sn)return Sn.enable();if(r===!1){Sn&&Sn.kill(),Sn=r;return}var e=r instanceof Tt?r:F4(r);return Sn&&Sn.target===e.target&&Sn.kill(),to(e.target)&&(Sn=e),e};Fe.core={_getVelocityProp:dp,_inputObserver:qw,_scrollers:De,_proxies:ci,bridge:{ss:function(){Cr||ro("scrollStart"),Cr=cn()},ref:function(){return un}}};zw()&&oe.registerPlugin(Fe);const hc=({text:r,delayOffset:e=0,color:n,budget:i=.25})=>{const o=r.split(" "),l=Math.min(.015,i/Math.max(1,r.length));let u=0;return y.jsx("span",{style:{color:n},children:o.map((c,d)=>{const p=y.jsxs("span",{style:{display:"inline-block"},children:[c.split("").map((m,v)=>{const x=e+u*l;return u++,y.jsx("span",{className:"char-reveal",style:{animationDelay:`${x}s`,display:"inline-block"},children:m},v)}),d<o.length-1&&y.jsx("span",{style:{display:"inline-block"},children:" "})]},d);return d<o.length-1&&u++,p})})},N4=["Residential","New Construction","Remodels","Service Calls","Gas Lines","Septic Systems"],Eh=()=>y.jsx(y.Fragment,{children:N4.map(r=>y.jsxs("div",{className:"plumber-partner-logo",children:[y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[y.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5",fill:"#D65521"}),y.jsx("path",{d:"M8 12.5l2.6 2.6L16 9.5",stroke:"#FEFEFF",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})]}),y.jsx("span",{className:"plumber-partner-text",style:{color:"#312C2D"},children:r})]},r))}),ox={home:{a:"Family Owned Plumbing,",b:"Stephenville, Texas.",bShort:"Stephenville, TX.",sub:"Residential, new construction, remodels, service, gas lines and septic system installation. Over 20 years of experience behind every job."},services:{a:"From The Slab Up,",b:"Plumbing Done Right.",sub:"Under-slab rough-in, top-out, gas lines, septic systems, remodels and service calls for homes around Stephenville."},about:{a:"Family Owned",b:"And Operated.",sub:"Reliable service and quality work, from a family with over 20 years in the plumbing trade."},work:{a:"Another Slab",b:"Ready For Concrete.",sub:"Real jobs from our own Facebook page: slabs, rough-ins, trenches and finished bathrooms around Stephenville."},contact:{a:"Need A Plumber?",b:"Give Us A Call.",sub:"Call +1 254-964-8034 or email alphaplumbingservicellc@gmail.com and tell us about the job."}},M4=[{label:"Home",href:"#/",key:"home"},{label:"Services",href:"#/services",key:"services"},{label:"About Us",href:"#/about",key:"about"},{label:"Our Work",href:"#/work",key:"work"},{label:"Contact",href:"#/contact",key:"contact"}],L4=({view:r="home"})=>{const e=ox[r]||ox.home,[n,i]=Bs.useState(!1);return y.jsxs("header",{className:"plumber-header-section",children:[y.jsx("style",{children:`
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
          object-position: 0% 55%;
          filter: contrast(1.08) saturate(1.1);
          z-index: 0;
        }
        .plumber-header-media { position: absolute; inset: 0; z-index: 0; }
        
        .plumber-header-veil {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: linear-gradient(90deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.6) 30%, rgba(255,255,255,0) 55%);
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
          color: #D65521;
          margin-top: 3px;
          white-space: nowrap;
        }
        .plumber-nav-item.is-current::before,
        .plumber-nav-item.is-current::after { color: #D65521; }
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

        .plumber-logo-icon {
          height: 32px;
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
          background: #D65521;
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
            min-height: 44px; padding: 0 14px; border-radius: 10px; background: #D65521; color: #FEFEFF;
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
          .plumber-header-veil {
            background: linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.6) 22%, rgba(255,255,255,0) 40%);
          }
          .plumber-header-video { object-position: 50% 70%; }
          .plumber-hero-text { text-shadow: 0 0 18px rgba(255,255,255,0.9), 0 0 4px rgba(255,255,255,0.8);
          }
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
      `}),y.jsxs("picture",{className:"plumber-header-media",children:[y.jsx("source",{media:"(max-width: 768px)",srcSet:"./img/bath-suite.webp",width:1600,height:1200}),y.jsx("img",{className:"plumber-header-video",src:"./img/bath-hero.webp",alt:"Finished walk-in wet room with a freestanding tub and rain shower, plumbed by ALPHA Plumbing & Service",width:1200,height:1200,fetchPriority:"high"})]}),y.jsx("div",{className:"plumber-header-veil","aria-hidden":"true"}),y.jsxs("div",{className:"plumber-header-content",children:[y.jsxs("nav",{className:"plumber-nav",children:[y.jsxs("div",{className:"plumber-nav-links",children:[y.jsxs("a",{href:"#/",className:"plumber-logo-icon plumber-wordmark","aria-label":"ALPHA Plumbing & Service, home",children:["ALPHA",y.jsx("span",{children:"Plumbing & Service"})]}),y.jsxs("div",{className:`plumber-nav-items-container ${n?"open":""}`,children:[M4.map(o=>y.jsx("a",{href:o.href,className:`plumber-nav-item${r===o.key?" is-current":""}`,"data-text":o.label,"aria-current":r===o.key?"page":void 0,onClick:()=>i(!1),children:o.label},o.key)),y.jsxs("a",{href:"tel:+12549648034",className:"plumber-book-btn mobile-only",children:[y.jsx("div",{className:"plumber-book-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"plumber-book-text",children:"Call 254-964-8034"})]})]}),y.jsxs("a",{href:"tel:+12549648034",className:"mobile-call","aria-label":"Call ALPHA Plumbing at 254-964-8034",children:[y.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:y.jsx("path",{d:"M22 16.92V21C22 21.55 21.55 22 21 22C10.5 22 2 13.49 2 3C2 2.45 2.45 2 3 2H7.08C7.59 2 8.02 2.38 8.07 2.88L8.53 6.9C8.57 7.28 8.42 7.65 8.14 7.92L5.81 10.06C7.39 13.42 10.58 16.61 13.94 18.19L16.08 15.86C16.35 15.58 16.72 15.43 17.1 15.47L21.12 15.93C21.62 15.98 22 16.41 22 16.92Z",fill:"#FEFEFF"})}),y.jsx("span",{children:"Call"})]}),y.jsx("button",{type:"button",className:"mobile-hamburger","aria-label":n?"Close menu":"Open menu","aria-expanded":n,onClick:()=>i(!n),children:y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M4 12H20M4 6H20M4 18H20",stroke:"#000",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),y.jsxs("a",{href:"tel:+12549648034",className:"plumber-book-btn desktop-only",children:[y.jsx("div",{className:"plumber-book-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"plumber-book-text",children:"Call 254-964-8034"})]})]}),y.jsxs("div",{className:"plumber-hero-body",children:[y.jsxs("div",{className:"plumber-hero-text",children:[y.jsxs("h1",{className:"plumber-hero-title",children:[y.jsx(hc,{text:e.a,delayOffset:0,budget:.14},r+"a"),y.jsx("br",{className:"hero-br"})," ",y.jsx("span",{className:e.bShort?"hero-b-long":void 0,children:y.jsx(hc,{text:e.b,delayOffset:.06,budget:.18,color:"#010000"},r+"b")}),e.bShort&&y.jsx("span",{className:"hero-b-short",children:y.jsx(hc,{text:e.bShort,delayOffset:.06,budget:.18,color:"#010000"},r+"bs")})]}),y.jsx("p",{className:"plumber-hero-subtitle",children:y.jsx(hc,{text:e.sub,delayOffset:.08,budget:.14},r+"s")})]}),y.jsxs("a",{href:r==="contact"?"tel:+12549648034":r==="services"?"#/contact":"#/services",className:"plumber-view-services-btn",children:[y.jsx("div",{className:"plumber-view-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"black",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"plumber-view-text",children:r==="contact"?"Call (254) 964-8034":r==="services"?"Get In Touch":"View Services"})]}),y.jsxs("div",{className:"plumber-partners-container",children:[y.jsx("div",{className:"plumber-partners-sizer",children:y.jsx(Eh,{})}),y.jsxs("div",{className:"plumber-partners-track",children:[y.jsx("div",{className:"plumber-partners-group",children:y.jsx(Eh,{})}),y.jsx("div",{className:"plumber-partners-group",children:y.jsx(Eh,{})})]})]})]})]})]})},D4=({target:r,suffix:e=""})=>{const[n,i]=G.useState(0),[o,l]=G.useState(!1),u=G.useRef(null);return G.useEffect(()=>{const c=new IntersectionObserver(([d])=>{d.isIntersecting&&l(!0)},{threshold:.1});return u.current&&c.observe(u.current),()=>c.disconnect()},[]),G.useEffect(()=>{if(!o)return;let c=0;const p=r/(2e3/16),m=setInterval(()=>{c+=p,c>=r?(i(r),clearInterval(m)):i(Math.ceil(c))},16);return()=>clearInterval(m)},[o,r]),y.jsxs("span",{ref:u,children:[n,e]})},pc=({text:r,delayOffset:e=0,color:n})=>{const i=r.split(" ");let o=0;return y.jsx("span",{style:{color:n},children:i.map((l,u)=>{const c=y.jsxs("span",{style:{display:"inline-block"},children:[l.split("").map((d,p)=>{const m=e+o*.015;return o++,y.jsx("span",{className:"char-reveal",style:{animationDelay:`${m}s`,display:"inline-block"},children:d},p)}),u<i.length-1&&y.jsx("span",{style:{display:"inline-block"},children:" "})]},u);return u<i.length-1&&o++,c})})},ax=()=>{const[r,e]=G.useState(!1),n=G.useRef(null);return G.useEffect(()=>{const i=new IntersectionObserver(([o])=>{o.isIntersecting&&e(!0)},{threshold:.2});return n.current&&i.observe(n.current),()=>i.disconnect()},[]),y.jsxs("section",{ref:n,className:`about-us-section ${r?"is-visible":""}`,children:[y.jsx("style",{children:`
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
          color: #D65521;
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
          background-image: url('./img/roughin-pex.webp');
          transform: rotate(-6deg);
          margin-right: -15px;
          z-index: 1;
        }
        
        .about-rectangle-2 {
          background-image: url('./img/bath-tub.webp');
          transform: rotate(4.67deg);
          z-index: 2;
        }

        .about-frame-183 {
          position: relative;
          width: 100%;
          max-width: 1600px;
          margin: 60px auto 0 auto;
          height: 689px;
          background: #D65521;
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
        .about-card-img-1 { background-image: url('./img/rig-sunset.webp'); }
        .about-card-img-2 { background-image: url('./img/roughin-drain.webp'); }
        .about-card-img-3 { background-image: url('./img/trench-line.webp'); }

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
          color: #D65521;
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
      `}),y.jsxs("div",{className:"about-frame-131",children:[y.jsx("div",{className:"about-why-choose-us reveal-up",style:{transitionDelay:"0.1s"},children:"Why Choose Us"}),y.jsx("div",{className:"about-group-3",children:y.jsxs("div",{className:"about-main-text",children:[y.jsx(pc,{text:"More Than ",delayOffset:.3}),y.jsxs("span",{className:"about-image-wrapper",children:[y.jsx("span",{className:"about-rectangle-1 reveal-up",role:"img","aria-label":"PEX rough-in",style:{transitionDelay:"0.4s"}}),y.jsx("span",{className:"about-rectangle-2 reveal-up",style:{transitionDelay:"0.5s"}})]}),y.jsx(pc,{text:" Just Plumbing. From The Slab",delayOffset:.45}),y.jsx("br",{}),y.jsx(pc,{text:" Rough-In To The Last Fixture, Gas Line And Septic",delayOffset:.84}),y.jsx("br",{}),y.jsx(pc,{text:" System, Family Owned And Operated.",delayOffset:1.6})]})})]}),y.jsxs("div",{className:"about-frame-183 reveal-up",style:{transitionDelay:"0.5s"},children:[y.jsxs("div",{className:"about-card-1",children:[y.jsx("div",{className:"about-card-img-1",role:"img","aria-label":"ALPHA excavator on its trailer at sunset"}),y.jsxs("div",{className:"about-card-content-1",children:[y.jsx("div",{className:"about-card-title-1",children:y.jsx(D4,{target:20,suffix:"+"})}),y.jsx("div",{className:"about-card-desc-1",children:"Years of experience in the plumbing trade"})]})]}),y.jsxs("div",{className:"about-card-2",children:[y.jsx("div",{className:"about-card-img-2",role:"img","aria-label":"Drain and vent rough-in inside a framed house"}),y.jsxs("div",{className:"about-card-content-2",children:[y.jsx("div",{className:"about-card-title-2",children:"Family"}),y.jsx("div",{className:"about-card-desc-2",children:"Owned and operated, reliable service"})]})]}),y.jsxs("div",{className:"about-card-3",children:[y.jsx("div",{className:"about-card-img-3",role:"img","aria-label":"Open trench with a new sewer line"}),y.jsxs("div",{className:"about-card-content-3",children:[y.jsx("div",{className:"about-card-title-3",children:"Septic"}),y.jsx("div",{className:"about-card-desc-3",children:"Septic system and gas line installation"})]})]})]})]})};function R4(r="(max-width: 899px)"){const[e,n]=G.useState(()=>typeof window<"u"&&window.matchMedia(r).matches);return G.useEffect(()=>{const i=window.matchMedia(r),o=()=>n(i.matches);return o(),i.addEventListener("change",o),()=>i.removeEventListener("change",o)},[r]),e}const lx=()=>{const r=G.useRef(null),{scrollYProgress:e}=l4({target:r,offset:["start start","end end"]}),n=R4(),i=bi(e,[0,.5],n?[0,-12]:[0,-1500],{clamp:!0}),o=bi(e,[0,.5],n?[0,12]:[0,1500],{clamp:!0}),l=b=>Math.min(1,Math.max(0,b)),u=bi(e,b=>n?1-l((b-.05)/.25):1),c=bi(e,[.1,.25],[1,0],{clamp:!0}),d=bi(e,[.1,.25],[0,50],{clamp:!0}),p=bi(e,b=>b>=.25?"none":"flex"),m=bi(e,n?[.05,.4]:[.15,.5],n?[.8,1]:[0,1],{clamp:!0}),v=bi(e,b=>n?l((b-.03)/.15):1),[x,w]=G.useState(!1);return IC(e,"change",b=>{b>=(n?.35:.55)&&!x&&w(!0)}),y.jsxs("section",{ref:r,className:"emergency-section",children:[y.jsx("style",{children:`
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
          color: #D65521;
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
          background-image: url('./img/slab-vapor.webp');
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
          background: #D65521;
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
          color: #D65521;
          transform: translateX(-31.34px);
        }
      `}),y.jsxs("div",{className:"emergency-sticky-container",children:[y.jsx(vt.div,{className:"emergency-frame-142",children:y.jsxs("div",{className:"emergency-frame-141",children:[y.jsx(vt.div,{className:"emergency-title-top",style:{x:i,opacity:u},children:"Building A New Home?"}),y.jsx(vt.div,{className:"emergency-title-bottom",style:{x:o,opacity:u},children:"We Plumb It From The Ground Up."})]})}),y.jsxs(vt.div,{className:"emergency-frame-140",style:{opacity:c,y:d,display:p,pointerEvents:"none"},children:[y.jsx("div",{className:"emergency-mouse-icon",children:y.jsxs("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"14",y:"8",width:"36",height:"48",rx:"18",stroke:"black",strokeWidth:"1.5"}),y.jsx("path",{d:"M32 20.5V26",stroke:"black",strokeWidth:"1.5",strokeLinecap:"round"})]})}),y.jsx("div",{className:"emergency-scroll-text",children:"Scroll Down"})]}),y.jsxs(vt.div,{className:"emergency-popup-card-wrapper",style:{scale:m,opacity:v},children:[y.jsxs("div",{className:"emergency-popup-card",children:[y.jsx("div",{className:"emergency-popup-image",role:"img","aria-label":"Post-tension slab with plumbing stubbed up, ready for concrete"}),y.jsxs("div",{className:"emergency-popup-services",children:[y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Under-Slab Rough-In"}),y.jsx("div",{className:"emergency-light"})]}),y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Top-Out & Gas Lines"}),y.jsx("div",{className:"emergency-light"})]}),y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Septic System Installation"}),y.jsx("div",{className:"emergency-light"})]})]})]}),y.jsxs(vt.a,{href:"tel:+12549648034","aria-label":"Call ALPHA Plumbing at 254-964-8034",className:"emergency-btn-wrapper",initial:{y:50,opacity:0},animate:x?{y:0,opacity:1}:{y:50,opacity:0},transition:{duration:.5,ease:"easeOut"},children:[y.jsx("div",{className:"emergency-btn-icon-bg",children:y.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M17.065 14.0733C16.89 14.0733 16.715 14.04 16.5483 13.9733L13.8817 12.9067C13.4317 12.7233 12.915 12.8483 12.59 13.2067L11.3733 14.54C9.17333 13.415 7.02333 11.3817 5.79 9.07333L6.965 7.69833C7.265 7.34 7.365 6.84833 7.20667 6.39833L6.14 3.73167C5.92333 3.19 5.39 2.83167 4.815 2.83167H3.94833C3.17333 2.83167 2.47333 3.42333 2.50667 4.215C2.69 8.78167 4.965 12.8983 8.32333 15.6567C11.165 17.9733 14.615 19.1483 18.1567 19.1483C18.2317 19.1483 18.315 19.1483 18.3983 19.14C19.165 19.0817 19.74 18.4233 19.74 17.64V16.69C19.74 15.2233 18.54 14.0733 17.065 14.0733Z",fill:"#D65521"})})}),y.jsx("div",{className:"emergency-btn-text",children:"Call 254-964-8034"})]})]})]})]})},Ch=()=>{const r=Tw();return y.jsxs("section",{className:"services-section",children:[y.jsx("style",{children:`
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
          color: #D65521;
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
          background: #D65521;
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
      `}),y.jsxs("div",{className:"services-header-frame",children:[y.jsxs(vt.div,{className:"services-title-frame",initial:r?!1:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{duration:.6},children:[y.jsx("h2",{className:"services-title",children:"Services"}),y.jsxs("p",{className:"services-description",children:["Residential, new construction, remodels and service work, plus ",y.jsx("span",{className:"services-highlight",children:"Gas Lines And Septic System Installation,"})," for homes around Stephenville, Texas."]})]}),y.jsxs("div",{className:"services-progress-group",children:[y.jsx(vt.div,{className:"services-progress-bar",initial:r?!1:{scaleX:0},whileInView:{scaleX:1},viewport:{once:!1,amount:.1},transition:{duration:1.2,ease:"easeInOut"}}),y.jsx(vt.div,{className:"services-progress-text-left",initial:r?!1:{opacity:0},whileInView:{opacity:1},viewport:{once:!1,amount:.1},transition:{delay:.8,duration:.5},children:"From the slab"}),y.jsx(vt.div,{className:"services-progress-text-right",initial:r?!1:{opacity:0},whileInView:{opacity:1},viewport:{once:!1,amount:.1},transition:{delay:1,duration:.5},children:"To the final fixture"})]})]}),y.jsx("div",{className:"services-dashed-line"}),[{val:"01",left:"80px",width:"16px"},{val:"30",left:"324px",width:"18px"},{val:"50",left:"568px",width:"18px"},{val:"60",left:"812px",width:"18px"},{val:"85",left:"1056px",width:"18px"},{val:"95",left:"1300px",width:"18px"},{val:"100",left:"1496px",width:"25px"}].map((e,n)=>y.jsx(vt.div,{className:"services-number",style:{width:e.width,left:e.left,top:"363px"},initial:r?!1:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!1},transition:{delay:.2+n*.1,duration:.4},children:e.val},e.val)),y.jsxs("div",{className:"services-cards-container",children:[y.jsx("img",{className:"services-cards-video",src:"./img/bath-suite.webp",alt:"","aria-hidden":"true",width:1600,height:1200,loading:"lazy"}),y.jsxs("div",{className:"services-card services-card-1",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/slab-red.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"Drain and water lines set in the ground and stubbed up before the concrete is poured."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"New Construction & Slab Rough-In"})]}),y.jsxs("div",{className:"services-card services-card-2",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/roughin-drain.webp')"}}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Top-Out & Gas Lines"})]}),y.jsxs("div",{className:"services-card services-card-3",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/bath-tub.webp')"}}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Remodels & Fixtures"})]}),y.jsxs("div",{className:"services-card services-card-4",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/trench-pipe.webp')"}}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Septic Systems & Service"})]})]})]})},Ph=()=>{const r=Tw();return y.jsxs("section",{className:"testimonial-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');

        .testimonial-section {
          width: 1600px;
          height: 1209px;
          background: #D65521;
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
          background: url('./img/bath-tub.webp');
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

        .testimonial-top-image::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.25) 62%, rgba(0,0,0,0.6) 100%); pointer-events: none; }
        .rating-group { z-index: 1; text-shadow: 0 2px 16px rgba(0,0,0,0.45); }
        .fb-link { color: inherit; text-decoration: underline; text-underline-offset: 3px; display: inline-flex; min-height: 44px; align-items: center; }
        .fb-rec { gap: 8px !important; align-items: center; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 500; color: #D65521; width: auto !important; }
        .author-avatar {
          display: flex; align-items: center; justify-content: center;
          color: #FEFEFF; font-family: 'Hubot Sans', sans-serif; font-weight: 700; font-size: 15px;
          width: 45px;
          height: 45px;
          background: #D65521;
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
          background: #D65521;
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
      `}),y.jsxs(vt.div,{className:"testimonial-top-frame",initial:r?!1:{opacity:0,y:60},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{duration:.8,ease:"easeOut"},children:[y.jsx("div",{className:"testimonial-top-image"}),y.jsx("h2",{className:"testimonial-title",children:"Reviews"}),y.jsxs(vt.div,{className:"testimonial-floating-card",initial:r?!1:{opacity:0,x:-40},whileInView:{opacity:1,x:0},viewport:{once:!1,amount:.1},transition:{delay:.5,duration:.6,ease:"easeOut"},children:[y.jsx("div",{className:"floating-card-quote-large",children:"“Mike did a great job plumbing both of our bathroom remodels.”"}),y.jsx("div",{className:"floating-card-line"}),y.jsx("div",{className:"floating-card-quote-small",children:"“He even came out on a weekend when we had dishwasher problems and fixed it quickly! I high recommend him!”"}),y.jsxs("div",{className:"author-info-group floating-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"KC"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name",style:{color:"#FEFEFF"},children:"Kim C."}),y.jsx("div",{className:"author-role",style:{color:"#FEFEFF"},children:"Facebook recommendation, May 2019"})]})]})]}),y.jsxs("div",{className:"rating-group",children:[y.jsxs("div",{className:"rating-score-row",children:[y.jsx("div",{className:"rating-score-large",children:"20+"}),y.jsx("div",{className:"rating-score-small",children:"yrs"})]}),y.jsx("div",{className:"rating-text",children:"Family owned and operated"})]})]}),y.jsxs(vt.div,{className:"review-card review-card-1",initial:r?!1:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{delay:.3,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group fb-rec",children:[y.jsx("span",{className:"star-ellipse"}),"Recommends on Facebook"]}),y.jsx("div",{className:"review-card-quote",children:"“Honest, reliable, and hard working people. Michael will always go the extra mile to do a great job and the job that needs to be done.”"}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"JD"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"Jenna D."}),y.jsx("div",{className:"author-role author-role-dark",children:"Facebook recommendation, May 2019"})]})]})]}),y.jsxs(vt.div,{className:"review-card review-card-2",initial:r?!1:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{delay:.5,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group fb-rec",children:[y.jsx("span",{className:"star-ellipse"}),"On our Facebook page"]}),y.jsx("div",{className:"review-card-quote",children:"“Family owned and operated. Reliable service and quality work. With over 20 years of experience we perform residential, new construction, remodels, service, gas line, and septic system installation.”"}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"A"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"ALPHA Plumbing & Service"}),y.jsx("div",{className:"author-role author-role-dark",children:"Our own words, Facebook intro"})]})]})]}),y.jsxs(vt.div,{className:"review-card review-card-3",initial:r?!1:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.1},transition:{delay:.7,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group fb-rec",children:[y.jsx("span",{className:"star-ellipse"}),"More on Facebook"]}),y.jsx("div",{className:"review-card-quote",children:"Job photos going back to 2020: slabs ready for concrete, rough-in in Morgan Mill, trenches, top-outs and finished bathrooms. They are all on our Facebook page."}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"f"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:y.jsx("a",{className:"fb-link",href:"https://www.facebook.com/alphaplumbingservicellc",target:"_blank",rel:"noopener noreferrer",children:"Facebook page"})}),y.jsx("div",{className:"author-role author-role-dark",children:"Photos, posts and updates"})]})]})]})]})},mc=["./img/slab-truck.webp","./img/roughin-pex.webp","./img/bath-suite.webp"],gc=["./img/roughin-stack.webp","./img/excavator-jcb.webp","./img/slab-sky.webp"],yc=["./img/trench-line.webp","./img/bath-tub.webp","./img/roughin-frame.webp"],vc=["./img/rig-trailer.webp","./img/morgan-mill.webp","./img/slab-tapper.webp"],xc={"./img/slab-truck.webp":"Post-tension slab with plumbing stubbed up beside the work truck","./img/roughin-pex.webp":"PEX supply lines and shower valve roughed in","./img/bath-suite.webp":"Finished wet room with freestanding tub","./img/roughin-stack.webp":"Drain stack and PEX lines inside a framed house","./img/excavator-jcb.webp":"JCB mini excavator on the trailer","./img/slab-sky.webp":"Slab plumbing set in the ground before concrete","./img/trench-line.webp":"Open trench with a new sewer line","./img/bath-tub.webp":"Freestanding tub with wall-mounted black tapware","./img/roughin-frame.webp":"Drain and vent piping through new framing","./img/rig-trailer.webp":"Mini excavator and pickup ready to head out","./img/morgan-mill.webp":"Rough-in plumbing in Morgan Mill, TX","./img/slab-tapper.webp":"Pipes stubbed up in a slab form"},A4={enter:{y:"100%"},center:{y:0},exit:{y:"-100%"}},O4={enter:{y:"-100%"},center:{y:0},exit:{y:"100%"}},z4={enter:{x:"100%"},center:{x:0},exit:{x:"-100%"}},I4={enter:{x:"-100%"},center:{x:0},exit:{x:"100%"}},ux=()=>{const[r,e]=G.useState(!1),[n,i]=G.useState(0);return G.useEffect(()=>{let o;return r&&(o=setInterval(()=>{i(l=>l+1)},3e3)),()=>clearInterval(o)},[r]),y.jsxs(vt.section,{className:"projects-section",onViewportEnter:()=>e(!0),onViewportLeave:()=>e(!1),viewport:{amount:.3},children:[y.jsx("style",{children:`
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
      `}),y.jsxs("h2",{className:"projects-title",children:["Fresh Off",y.jsx("br",{}),"Our Job Sites"]}),y.jsx("div",{className:"project-frame-top",children:y.jsx(Za,{initial:!1,children:y.jsx(vt.img,{className:"project-img",src:mc[n%mc.length],alt:xc[mc[n%mc.length]],width:340,height:340,variants:A4,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-right",children:y.jsx(Za,{initial:!1,children:y.jsx(vt.img,{className:"project-img",src:gc[n%gc.length],alt:xc[gc[n%gc.length]],width:340,height:340,variants:I4,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-left",children:y.jsx(Za,{initial:!1,children:y.jsx(vt.img,{className:"project-img",src:yc[n%yc.length],alt:xc[yc[n%yc.length]],width:340,height:340,variants:z4,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-bottom",children:y.jsx(Za,{initial:!1,children:y.jsx(vt.img,{className:"project-img",src:vc[n%vc.length],alt:xc[vc[n%vc.length]],width:340,height:340,variants:O4,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsxs("div",{className:"project-badge-group",children:[y.jsx("img",{className:"badge-svg",src:"./img/badge.svg",alt:"","aria-hidden":"true",width:208,height:154}),y.jsx("span",{className:"badge-text",children:"Stephenville, TX"})]})]})},cx=[{id:"emergency",tabTitle:"New Construction",tabSub:"Slab rough-in, top-out, final",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[y.jsx("path",{d:"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"}),y.jsx("path",{d:"M12 8V12L15 15"})]}),priceAmount:"New Builds",priceMo:"",desc:"We plumb new homes from the ground up: drain and water lines set in the ground and stubbed up so the slab is ready for concrete, then the top-out through the framing and the fixtures at the end.",features:["Under-Slab Rough-In","Top-Out Through The Framing","Water & Drain Lines","PEX Supply Lines","Final Fixtures"]},{id:"home",tabTitle:"Remodels & Service",tabSub:"Bathrooms, fixtures, repairs",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsx("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:y.jsx("path",{d:"M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"})}),priceAmount:"Remodels",priceMo:"",desc:"Bathroom remodels and service work for homes that are already lived in: freestanding tubs, walk-in showers with body sprays, wall-mounted tapware and the everyday repairs in between.",features:["Bathroom Remodels","Freestanding Tubs","Showers & Body Sprays","Fixture Installs","Service Calls"]},{id:"custom",tabTitle:"Gas Lines & Septic",tabSub:"Gas line and septic installs",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[y.jsx("path",{d:"M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"}),y.jsx("path",{d:"M14 2V8H20"})]}),priceAmount:"Gas & Septic",priceMo:"",desc:"Gas line installation and septic system installation alongside the plumbing, with the trenches dug and the lines laid for homes in town and out in the country around Stephenville.",features:["Gas Line Installation","Septic System Installation","Trenching","Sewer Lines","Town & Country Homes"]}],fx=()=>{const[r,e]=G.useState(0),n=cx[r];return y.jsxs("section",{className:"pricing-section",children:[y.jsx("style",{children:`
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
          background: #D65521;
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
          background: #D65521;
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
      `}),y.jsxs("div",{className:"pricing-container",children:[y.jsxs("div",{className:"pricing-header",children:[y.jsxs("div",{className:"pricing-title-col",children:[y.jsx("h2",{className:"pricing-title",children:"What Do You"}),y.jsx("h2",{className:"pricing-title pricing-title-gray",children:"Need Plumbed?"})]}),y.jsxs("div",{className:"pricing-trusted",children:[y.jsxs("div",{className:"trusted-avatars",children:[y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/bath-tub.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/roughin-pex.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/slab-truck.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/excavator-jcb.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/trench-line.webp')"}})]}),y.jsx("div",{className:"trusted-info",children:y.jsx("div",{className:"trusted-text",children:"Family owned & operated"})})]})]}),y.jsxs("div",{className:"pricing-content",children:[y.jsxs("div",{className:"pricing-left",children:[y.jsx("div",{className:"pricing-options-card",children:cx.map((i,o)=>{const l=r===o;return y.jsxs("div",{className:`pricing-option ${l?"pricing-option-active":""}`,role:"button",tabIndex:0,"aria-pressed":l,onKeyDown:u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),e(o))},onClick:()=>e(o),onMouseEnter:()=>e(o),children:[y.jsxs("div",{className:"option-left",children:[y.jsx("div",{className:"option-icon",style:{background:l?"#E0F5EE":i.iconBg},children:y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:Bs.cloneElement(i.iconPath,{stroke:l?"#25C898":i.iconStroke})})}),y.jsxs("div",{className:"option-text-col",children:[y.jsxs("div",{className:"option-title-row",children:[y.jsx("span",{className:"option-title",children:i.tabTitle}),i.badge&&y.jsx("span",{className:"option-badge",children:i.badge})]}),y.jsx("span",{className:"option-price",children:i.tabSub})]})]}),y.jsx("div",{className:l?"option-radio-active":"option-radio",style:l?{width:"24px",height:"24px",borderRadius:"50%"}:{},children:l&&y.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]},i.id)})}),y.jsxs("div",{className:"discovery-call-info",children:[y.jsxs("p",{className:"discovery-text",children:["Every job starts with a ",y.jsx("span",{children:"phone call"}),". Tell us what you are building or fixing and where."]}),y.jsxs("div",{className:"discovery-author",children:[y.jsxs("div",{className:"pricing-author-pic","aria-hidden":"true",children:["A",y.jsx("div",{className:"author-badge"})]}),y.jsxs("div",{className:"pricing-author-details",children:[y.jsx("span",{className:"pricing-author-name",children:"ALPHA Plumbing & Service LLC."}),y.jsx("span",{className:"pricing-author-role",children:"Stephenville, TX · (254) 964-8034"})]})]})]})]}),y.jsx("div",{className:"pricing-right",children:y.jsx(Za,{mode:"wait",children:y.jsxs(vt.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.3,ease:"easeInOut"},style:{display:"flex",flexDirection:"column"},children:[y.jsxs("div",{className:"right-top-row",children:[y.jsxs("div",{className:"price-display",children:[y.jsx("span",{className:"starts-at",children:"Service"}),y.jsxs("div",{className:"price-amount",children:[n.priceAmount,y.jsx("span",{className:"price-mo",children:n.priceMo})]})]}),y.jsxs("a",{href:"tel:+12549648034",className:"pricing-get-started-btn",children:[y.jsx("div",{className:"pricing-btn-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"pricing-btn-text",children:"Call Us"})]})]}),y.jsx("p",{className:"pricing-desc",children:n.desc}),y.jsx("div",{className:"features-grid",children:n.features.map((i,o)=>y.jsxs("div",{className:"feature-item",children:[y.jsx("div",{className:"feature-icon",children:y.jsx("svg",{width:"10",height:"10",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"#373637",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),y.jsx("span",{className:"feature-text",children:i})]},o))})]},r)})})]})]})]})},V4=[{question:"What kind of plumbing do you do?",answer:"Residential, new construction, remodels, service, gas lines and septic system installation. Our Facebook page has the photos: slabs ready for concrete, rough-ins, trenches and finished bathrooms."},{question:"Do you plumb new homes from the slab up?",answer:"Yes. Most of the jobs we post are new builds: drain and water lines set in the ground and stubbed up so the slab is ready for concrete, then the top-out through the framing."},{question:"Can you plumb a bathroom remodel?",answer:"Yes. One customer wrote that Mike “did a great job plumbing both of our bathroom remodels.” We also post finished bathrooms with freestanding tubs and walk-in showers."},{question:"Do you install gas lines and septic systems?",answer:"Yes, both. Gas line installation and septic system installation are part of what we do, alongside the plumbing itself."},{question:"Where are you based?",answer:"Stephenville, Texas. Our posted jobs include a rough-in in Morgan Mill. Call (254) 964-8034 to check whether we cover your address."}],jh=()=>{const[r,e]=G.useState(0);return y.jsxs("section",{className:"faq-section",children:[y.jsx("style",{children:`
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
      `}),y.jsx("h2",{className:"faq-title",children:"FAQ"}),y.jsxs("div",{className:"faq-container",children:[y.jsx("div",{className:"faq-list",children:V4.map((n,i)=>{const o=r===i;return y.jsxs("div",{className:"faq-item",role:"button",tabIndex:0,"aria-expanded":o,onKeyDown:l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),e(o?null:i))},onClick:()=>e(o?null:i),children:[y.jsxs("div",{className:"faq-question-row",children:[y.jsx("h3",{className:"faq-question",children:n.question}),y.jsx("div",{className:`faq-icon ${o?"faq-icon-active":""}`,children:o?y.jsx("svg",{width:"12",height:"2",viewBox:"0 0 12 2",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("rect",{width:"12",height:"2",fill:"#676667"})}):y.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M5 5V0H7V5H12V7H7V12H5V7H0V5H5Z",fill:"#1B1A1B"})})})]}),y.jsx("div",{className:`faq-answer ${o?"faq-answer-active":""}`,children:n.answer})]},i)})}),y.jsxs("div",{className:"faq-bottom-banner",children:[y.jsxs("div",{className:"banner-avatars",children:[y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/roughin-drain.webp')"}}),y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/bath-tub.webp')"}}),y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/rig-sunset.webp')"}})]}),y.jsxs("div",{className:"banner-contact",children:[y.jsx("span",{className:"banner-text",children:"More questions? Call (254) 964-8034 or email us."}),y.jsxs("div",{className:"banner-email-row",children:[y.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#25C898",strokeWidth:"2"}),y.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#25C898",strokeWidth:"2"})]}),y.jsx("a",{className:"banner-email",href:"mailto:alphaplumbingservicellc@gmail.com",children:"alphaplumbingservicellc@gmail.com"})]})]})]})]})]})},Ga=()=>{const[r,e]=Bs.useState(""),[n,i]=Bs.useState(""),[o,l]=Bs.useState(""),[u,c]=Bs.useState(""),[d,p]=Bs.useState(""),m=`Plumbing job${u?": "+u:""}${n?" in "+n:""}`,v=[`Name: ${r}`,`Phone: ${o}`,`Town: ${n}`,`Service: ${u}`,"",d].join(`
`),x=`mailto:alphaplumbingservicellc@gmail.com?subject=${encodeURIComponent(m)}&body=${encodeURIComponent(v)}`;return y.jsxs("section",{className:"cta-section",children:[y.jsx("style",{children:`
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
          background: url('./img/rig-sunset.webp');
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
          background: #D65521;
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
          color: #D65521;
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
      `}),y.jsx("div",{className:"cta-overlay"}),y.jsxs("div",{className:"cta-content",children:[y.jsxs("div",{className:"cta-left",children:[y.jsxs("h2",{className:"cta-title",children:["Need A Plumber?",y.jsx("br",{}),y.jsx("span",{children:"Give Us A Call."})]}),y.jsx("p",{className:"cta-desc",children:"New Build, Remodel, Gas Line Or Septic System. Call Or Email And Tell Us About The Job."}),y.jsxs("a",{href:"tel:+12549648034",className:"cta-call-btn",children:[y.jsx("div",{className:"call-icon",children:y.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",fill:"#D65521"})})}),y.jsx("span",{className:"call-text",children:"Call (254) 964-8034"})]}),y.jsxs("div",{className:"cta-trusted",children:[y.jsxs("div",{className:"trusted-avatars",children:[y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/bath-tub.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/roughin-pex.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/slab-truck.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/excavator-jcb.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/trench-line.webp')"}})]}),y.jsx("div",{className:"trusted-info",children:y.jsx("div",{className:"trusted-text",children:"Family owned & operated · 20+ years"})})]})]}),y.jsx("div",{className:"cta-right",children:y.jsxs("div",{className:"glass-form",children:[y.jsxs("div",{className:"form-header",children:[y.jsx("div",{className:"form-header-icon",children:y.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M14.7 6.3L16.1 7.7L9.4 14.4C9.1 14.7 8.6 14.7 8.3 14.4L7.6 13.7C7.3 13.4 7.3 12.9 7.6 12.6L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M14.7 6.3L18.4 2.6C18.8 2.2 19.4 2.2 19.8 2.6L21.4 4.2C21.8 4.6 21.8 5.2 21.4 5.6L17.7 9.3L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M9.4 14.4L2.6 21.2C2.2 21.6 2.2 22.2 2.6 22.6L4.2 24.2C4.6 24.6 5.2 24.6 5.6 24.2L12.4 17.4L9.4 14.4Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsxs("div",{className:"form-header-text",children:[y.jsx("h3",{className:"form-title",children:"Email us about the job"}),y.jsx("p",{className:"form-subtitle",children:"Fill this in and it opens your email app, addressed to alphaplumbingservicellc@gmail.com."})]})]}),y.jsxs("div",{className:"form-row",children:[y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-name",children:"Full Name"}),y.jsxs("div",{className:"input-wrapper",children:[y.jsx("div",{className:"input-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsx("input",{id:"f-name",type:"text",className:"glass-input",placeholder:"Your full name",value:r,onChange:w=>e(w.target.value)})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-town",children:"Town"}),y.jsxs("div",{className:"input-wrapper",children:[y.jsx("div",{className:"input-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M22 6L12 13L2 6",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsx("input",{id:"f-town",type:"text",className:"glass-input",placeholder:"e.g. Stephenville",value:n,onChange:w=>i(w.target.value)})]})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-phone",children:"Phone Number"}),y.jsxs("div",{className:"input-wrapper",children:[y.jsx("div",{className:"input-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),y.jsx("input",{id:"f-phone",type:"tel",className:"glass-input",placeholder:"Your phone number",value:o,onChange:w=>l(w.target.value)})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-service",children:"Service Needed"}),y.jsxs("div",{className:"input-wrapper",children:[y.jsx("div",{className:"input-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M14.7 6.3L16.1 7.7L9.4 14.4C9.1 14.7 8.6 14.7 8.3 14.4L7.6 13.7C7.3 13.4 7.3 12.9 7.6 12.6L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M14.7 6.3L18.4 2.6C18.8 2.2 19.4 2.2 19.8 2.6L21.4 4.2C21.8 4.6 21.8 5.2 21.4 5.6L17.7 9.3L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M9.4 14.4L2.6 21.2C2.2 21.6 2.2 22.2 2.6 22.6L4.2 24.2C4.6 24.6 5.2 24.6 5.6 24.2L12.4 17.4L9.4 14.4Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsxs("select",{id:"f-service",className:"glass-input glass-select",value:u,onChange:w=>c(w.target.value),children:[y.jsx("option",{value:"",disabled:!0,children:"Select a service"}),y.jsx("option",{children:"New construction plumbing"}),y.jsx("option",{children:"Remodel"}),y.jsx("option",{children:"Service call"}),y.jsx("option",{children:"Gas line"}),y.jsx("option",{children:"Septic system"}),y.jsx("option",{children:"Other"})]}),y.jsx("div",{className:"input-icon input-icon-right",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M6 9L12 15L18 9",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{className:"form-label",htmlFor:"f-msg",children:"Message (Optional)"}),y.jsxs("div",{className:"input-wrapper",style:{alignItems:"flex-start"},children:[y.jsx("div",{className:"input-icon",style:{top:"14px"},children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M21 11.5C21 16.1944 16.9706 20 12 20C10.7441 20 9.54924 19.761 8.46162 19.3361C7.81724 19.0843 7.08581 19.1416 6.48627 19.4891L4.85503 20.4354C4.30058 20.7573 3.65595 20.183 3.88219 19.5694C4.05315 19.1056 4.12076 18.6655 4.09579 18.1963C4.05389 17.4093 3.75438 16.666 3.32785 16.0029C2.47402 14.675 2 13.136 2 11.5C2 6.80558 6.02944 3 11 3C15.9706 3 20 6.80558 20 11.5Z",stroke:"#FEFEFF",strokeWidth:"2"})})}),y.jsx("textarea",{id:"f-msg",className:"glass-input glass-textarea",placeholder:"Tell us about the job...",value:d,onChange:w=>p(w.target.value)})]})]}),y.jsxs("div",{className:"form-checkbox",children:[y.jsx("div",{className:"checkbox-custom"}),y.jsx("span",{className:"checkbox-text",children:"Nothing is sent from this page; you send it from your own email."})]}),y.jsxs("a",{className:"submit-btn",href:x,children:["Open In Email",y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M5 12H19",stroke:"#3B5ADB",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M12 5L19 12L12 19",stroke:"#3B5ADB",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),y.jsxs("div",{className:"secure-info",children:[y.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]}),y.jsx("span",{className:"secure-text",children:"Rather talk? Call (254) 964-8034."})]})]})})]})]})},B4=()=>y.jsxs("footer",{className:"footer-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .footer-wordmark { margin-bottom: 14px; display: inline-flex; flex-direction: column; text-decoration: none; color: #1B1A1B; font-family: 'Hubot Sans', sans-serif; font-weight: 800; font-size: 34px; line-height: 1; letter-spacing: -0.02em; min-height: 44px; }
        .footer-wordmark span { font-family: 'Inter', sans-serif; font-weight: 500; font-size: 13px; letter-spacing: 0.02em; color: #D65521; margin-top: 6px; }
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
          background: #D65521;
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
          color: #D65521;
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
          background: #D65521;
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
          background: #D65521;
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
          background: #D65521;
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

        .contact-phone {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #676667;
        }

        .contact-email-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .email-icon {
          width: 32px;
          height: 32px;
          background: #D65521;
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
          color: #D65521;
        }
      `}),y.jsxs("div",{className:"footer-left",children:[y.jsxs("div",{className:"footer-logo-area",children:[y.jsxs("a",{href:"#/",className:"footer-wordmark","aria-label":"ALPHA Plumbing & Service, home",children:["ALPHA",y.jsx("span",{children:"Plumbing & Service LLC."})]}),y.jsxs("div",{className:"footer-address",children:["Stephenville, Texas",y.jsx("br",{}),"Residential · New Construction · Remodels"]})]}),y.jsxs("div",{className:"newsletter-section",children:[y.jsxs("h2",{className:"newsletter-title",children:["Got a job",y.jsx("br",{}),"for us?"]}),y.jsxs("div",{className:"newsletter-form",children:[y.jsx("a",{className:"newsletter-input",href:"mailto:alphaplumbingservicellc@gmail.com",children:"Email us"}),y.jsxs("a",{className:"newsletter-btn",href:"tel:+12549648034",children:["Call ",y.jsx("span",{className:"newsletter-dot"})]})]}),y.jsxs("div",{className:"newsletter-agreement",children:[y.jsx("div",{className:"agreement-checkbox"}),y.jsx("span",{className:"agreement-text",children:"Family owned and operated, with over 20 years of experience."})]})]}),y.jsxs("div",{className:"footer-bottom-left",children:[y.jsxs("div",{className:"footer-bottom-group",children:[y.jsx("span",{className:"group-title",children:"Socials"}),y.jsx("div",{className:"social-icons",children:y.jsx("a",{href:"https://www.facebook.com/alphaplumbingservicellc",className:"social-icon",target:"_blank",rel:"noopener noreferrer","aria-label":"ALPHA Plumbing & Service on Facebook",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 16.991 5.657 21.128 10.438 21.881V14.89H7.898V12H10.438V9.797C10.438 7.274 11.984 5.922 14.125 5.922C15.195 5.922 16.32 6.117 16.32 6.117V8.531H15.086C13.875 8.531 13.5 9.281 13.5 10.039V12H16.203L15.773 14.89H13.5V21.881C18.343 21.128 22 16.991 22 12Z",fill:"currentColor"})})})})]}),y.jsxs("div",{className:"footer-bottom-group",children:[y.jsx("span",{className:"group-title",children:"Note"}),y.jsx("div",{className:"legal-links",children:y.jsx("p",{className:"legal-link footer-concept-note",children:"Design concept by Websmith for ALPHA Plumbing & Service LLC. Not the official site."})})]})]})]}),y.jsxs("div",{className:"footer-right",children:[y.jsxs("h3",{className:"footer-quote",children:["Slabs, rough-ins, remodels, gas lines and septic systems. ",y.jsx("strong",{children:"Reliable service and quality work."})]}),y.jsxs("div",{className:"footer-author",children:[y.jsxs("div",{className:"author-avatar","aria-hidden":"true",children:["A",y.jsx("div",{className:"author-badge"})]}),y.jsxs("div",{className:"author-info",children:[y.jsx("span",{className:"author-name",children:"ALPHA Plumbing"}),y.jsx("span",{className:"author-role",children:"Family owned & operated"})]})]}),y.jsxs("div",{className:"footer-contact",children:[y.jsx("a",{className:"contact-phone",href:"tel:+12549648034",children:"(254) 964-8034"}),y.jsxs("div",{className:"contact-email-row",children:[y.jsx("div",{className:"email-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#FEFEFF",strokeWidth:"2"}),y.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#FEFEFF",strokeWidth:"2"})]})}),y.jsx("a",{className:"contact-email",href:"mailto:alphaplumbingservicellc@gmail.com",children:"alphaplumbingservicellc@gmail.com"})]})]}),y.jsxs("div",{className:"footer-nav",children:[y.jsx("span",{className:"group-title",style:{marginBottom:"16px",display:"block"},children:"Navigation"}),y.jsxs("ul",{className:"nav-list",children:[y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:"#/services",className:"nav-link",children:"Services"})]}),y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:"#/work",className:"nav-link",children:"Our Work"})]}),y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:"#/about",className:"nav-link",children:"About us"})]}),y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:"#/contact",className:"nav-link",children:"Contact"})]})]})]})]})]});var dx="1.3.32";function Qw(r,e,n){return Math.max(r,Math.min(e,n))}function H4(r,e,n){return(1-n)*r+n*e}function W4(r,e,n,i){return H4(r,e,1-Math.exp(-n*i))}function hx(r,e){return(r%e+e)%e}const U4=.05;var $4=class{constructor(){ne(this,"isRunning",!1);ne(this,"value",0);ne(this,"from",0);ne(this,"to",0);ne(this,"currentTime",0);ne(this,"lerp");ne(this,"duration");ne(this,"easing");ne(this,"onUpdate")}advance(r){var n;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const i=Qw(0,this.currentTime/this.duration,1);e=i>=1;const o=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=W4(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<U4&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(n=this.onUpdate)==null||n.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:n,duration:i,easing:o,onStart:l,onUpdate:u}){this.from=this.value=r,this.to=e,this.lerp=n,this.duration=i,this.easing=o,this.currentTime=0,this.isRunning=!0,l==null||l(),this.onUpdate=u}};function Y4(r,e){let n;return function(...i){clearTimeout(n),n=setTimeout(()=>{n=void 0,r.apply(this,i)},e)}}var X4=class{constructor(r,e,{autoResize:n=!0,debounce:i=250}={}){ne(this,"wrapper");ne(this,"content");ne(this,"width",0);ne(this,"height",0);ne(this,"scrollHeight",0);ne(this,"scrollWidth",0);ne(this,"debouncedResize");ne(this,"wrapperResizeObserver");ne(this,"contentResizeObserver");ne(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ne(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ne(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,n&&(this.debouncedResize=Y4(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Zw=class{constructor(){ne(this,"events",{})}emit(r,...e){var i;const n=this.events[r]||[];for(let o=0,l=n.length;o<l;o++)(i=n[o])==null||i.call(n,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}}off(r,e){var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}destroy(){this.events={}}};const px=40,G4=.875,K4=new Set(["button","checkbox","image","reset","submit"]);function q4(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&K4.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function Q4({key:r,shiftKey:e},n,i,o){if(e&&r!==" ")return;const l=n*G4;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:px};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:px,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-l};if(r==="PageDown")return{deltaX:0,deltaY:l};if(r===" ")return{deltaX:0,deltaY:e?-l:l};if(r==="Home")return{deltaX:0,deltaY:-i};if(r==="End")return{deltaX:0,deltaY:o-i}}const Z4=100/6,Ji={passive:!1};function mx(r,e){return r===1?Z4:r===2?e:1}var J4=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){ne(this,"element");ne(this,"options");ne(this,"touchStart",{x:0,y:0});ne(this,"lastDelta",{x:0,y:0});ne(this,"window",{width:0,height:0});ne(this,"emitter",new Zw);ne(this,"onTouchStart",r=>{const{clientX:e,clientY:n}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});ne(this,"onTouchMove",r=>{const{clientX:e,clientY:n}=r.targetTouches?r.targetTouches[0]:r,i=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:i,y:o},this.emitter.emit("scroll",{deltaX:i,deltaY:o,event:r})});ne(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});ne(this,"onWheel",r=>{const{deltaMode:e}=r;let{deltaX:n,deltaY:i}=r;const o=mx(e,this.window.width),l=mx(e,this.window.height);n*=o,i*=l,n*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});ne(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ji),this.element.addEventListener("touchstart",this.onTouchStart,Ji),this.element.addEventListener("touchmove",this.onTouchMove,Ji),this.element.addEventListener("touchend",this.onTouchEnd,Ji)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ji),this.element.removeEventListener("touchstart",this.onTouchStart,Ji),this.element.removeEventListener("touchmove",this.onTouchMove,Ji),this.element.removeEventListener("touchend",this.onTouchEnd,Ji)}};const gx=r=>Math.min(1,1.001-2**(-10*r)),Ka=new WeakMap;var e5=class Jw{constructor({wrapper:e=window,content:n=document.documentElement,eventsTarget:i=e,smoothWheel:o=!0,syncTouch:l=!1,syncTouchLerp:u=.075,touchInertiaExponent:c=1.7,duration:d,easing:p,lerp:m=.1,infinite:v=!1,orientation:x="vertical",gestureOrientation:w=x==="horizontal"?"both":"vertical",touchMultiplier:b=1,wheelMultiplier:S=1,autoResize:k=!0,prevent:C,virtualScroll:j,overscroll:F=!0,autoRaf:P=!1,anchors:R=!1,autoToggle:z=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:I=!1,naiveDimensions:H=I,stopInertiaOnNavigate:O=!1,respectReducedMotion:J=!0,smoothKeyboard:Y=!1}={}){ne(this,"_isScrolling",!1);ne(this,"_isStopped",!1);ne(this,"_isLocked",!1);ne(this,"_isManuallyLocked",!1);ne(this,"_preventNextNativeScrollEvent",!1);ne(this,"_resetVelocityTimeout",null);ne(this,"_rafId",null);ne(this,"_isDraggingSelection",!1);ne(this,"_pressedNode",null);ne(this,"nestedInstances",new Set);ne(this,"_nestedSweepFrame",0);ne(this,"_adopter",null);ne(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));ne(this,"isTouching");ne(this,"isIos");ne(this,"time",0);ne(this,"userData",{});ne(this,"lastVelocity",0);ne(this,"velocity",0);ne(this,"direction",0);ne(this,"options");ne(this,"targetScroll");ne(this,"animatedScroll");ne(this,"animate",new $4);ne(this,"emitter",new Zw);ne(this,"dimensions");ne(this,"virtualScroll");ne(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});ne(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});ne(this,"onTransitionEnd",e=>{var n;(n=e.propertyName)!=null&&n.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});ne(this,"onClick",e=>{const n=e.composedPath().flatMap(o=>{if(!(o instanceof HTMLAnchorElement&&o.href))return[];try{return[new URL(o.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){const o=n.find(l=>i.host===l.host&&i.pathname===l.pathname&&l.hash);if(o){const l=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:u}=o,c=document.getElementById(u.slice(1))?u:u.replace(/(?:%[\da-f]{2})+/gi,d=>{try{return decodeURIComponent(d)}catch{return d}});this.scrollTo(c,l);return}}if(this.options.stopInertiaOnNavigate&&n.some(o=>i.host===o.host&&i.pathname!==o.pathname)){this.internalReset();return}});ne(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});ne(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});ne(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});ne(this,"onKeyDown",e=>{var l;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let n=e.composedPath();if(q4(n[0],e.key))return;const i=(l=this._pressedNode)==null?void 0:l.deref();if(n[0]===document.body&&(i!=null&&i.isConnected)){n=[];for(let u=i;u;u=u.parentNode??u.host??null)n.push(u)}if(!n.includes(this.rootElement)||this.prefersReducedMotion)return;const o=Q4(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?hx(this.targetScroll,this.limit):this.targetScroll,this.limit);o&&this.onVirtualScroll({...o,event:e},n)});ne(this,"onVirtualScroll",(e,n=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:i,deltaY:o,event:l}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:o,event:l}),l.ctrlKey||l.lenisStopPropagation)return;const u=l.type.includes("touch"),c=l.type.includes("wheel"),d=l.type==="keydown";if(u&&this.isIos&&(l.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(l)),this._isDraggingSelection)){l.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=l.type==="touchstart"||l.type==="touchmove";const p=i===0&&o===0;if(this.options.syncTouch&&u&&l.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const m=this.options.gestureOrientation==="vertical"&&o===0||this.options.gestureOrientation==="horizontal"&&i===0,v=this.options.allowNestedScroll==="smooth";if(p||m&&!v)return;const x=Math.abs(i)>=Math.abs(o)?"horizontal":"vertical";if(this._adopter&&x!==(this.isHorizontal?"horizontal":"vertical"))return;const w=n.slice(0,n.indexOf(this.rootElement)),b=this.options.prevent,S=z=>{var D,I,H,O,J,Y;return typeof b=="function"&&(b==null?void 0:b(z))||((D=z.hasAttribute)==null?void 0:D.call(z,"data-lenis-prevent"))||x==="vertical"&&((I=z.hasAttribute)==null?void 0:I.call(z,"data-lenis-prevent-vertical"))||x==="horizontal"&&((H=z.hasAttribute)==null?void 0:H.call(z,"data-lenis-prevent-horizontal"))||u&&((O=z.hasAttribute)==null?void 0:O.call(z,"data-lenis-prevent-touch"))||c&&((J=z.hasAttribute)==null?void 0:J.call(z,"data-lenis-prevent-wheel"))||d&&((Y=z.hasAttribute)==null?void 0:Y.call(z,"data-lenis-prevent-keyboard"))},k=w.find(z=>z instanceof HTMLElement&&(S(z)||(this.options.allowNestedScroll||d)&&this.hasNestedScroll(z,{deltaX:i,deltaY:o})));if(k){v&&(c&&this.options.smoothWheel||u&&this.options.syncTouch)&&!w.slice(w.indexOf(k)).some(z=>z instanceof HTMLElement&&S(z))&&this.isNestedAdoptable(k)&&this.adoptNestedScroller(k,e);return}if(m)return;const C=this.options.syncTouch&&u||this.options.smoothWheel&&c||d,j=!C&&l.type==="touchmove"&&!l.cancelable;if(this.isStopped||this.isLocked&&!j){l.cancelable&&l.preventDefault();return}if(!C){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),l.lenisStopPropagation=!0;return}let F=o;this.options.gestureOrientation==="both"?F=Math.abs(o)>Math.abs(i)?o:i:this.options.gestureOrientation==="horizontal"&&(F=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?F:o)>0||this.animatedScroll===this.limit&&(this._adopter?F:o)<0))&&(l.lenisStopPropagation=!0),l.cancelable&&l.preventDefault();const P=u&&this.options.syncTouch,R=u&&l.type==="touchend";R&&(F=Math.sign(F)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+F,{programmatic:!1,...P?{lerp:R?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});ne(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});ne(this,"raf",e=>{const n=this.time||e;if(this.time=e,this.animate.advance((e-n)*.001),this.nestedInstances.size>0){for(const i of this.nestedInstances)i.time=n,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=dx,window.lenis||(window.lenis={}),window.lenis.version=dx,x==="horizontal"&&(window.lenis.horizontal=!0),l===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof d=="number"&&typeof p!="function"?p=gx:typeof p=="function"&&typeof d!="number"&&(d=1),this.options={wrapper:e,content:n,eventsTarget:i,smoothWheel:o,syncTouch:l,syncTouchLerp:u,touchInertiaExponent:c,duration:d,easing:p,lerp:m,infinite:v,gestureOrientation:w,orientation:x,touchMultiplier:b,wheelMultiplier:S,autoResize:k,prevent:C,virtualScroll:j,overscroll:F,autoRaf:P,anchors:R,autoToggle:z,allowNestedScroll:D,naiveDimensions:H,stopInertiaOnNavigate:O,respectReducedMotion:J,smoothKeyboard:Y},this.dimensions=new X4(e,n,{autoResize:k}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new J4(i,{touchMultiplier:b,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ka.set(this.rootElement,this)}static get(e){return Ka.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ka.get(this.rootElement)===this&&Ka.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,n){return this.emitter.on(e,n)}off(e,n){return this.emitter.off(e,n)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const n=window.getSelection();if(!n||n.isCollapsed||n.rangeCount===0)return!1;const i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;const o=n.getRangeAt(0).getClientRects();if(o.length===0)return!1;const l=o[0],u=o[o.length-1],c=40,d=Math.hypot(i.clientX-l.left,i.clientY-l.top)<=c,p=Math.hypot(i.clientX-u.right,i.clientY-u.bottom)<=c;return d||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:n=0,immediate:i=!1,lock:o=!1,programmatic:l=!0,lerp:u=l?this.options.lerp:void 0,duration:c=l?this.options.duration:void 0,easing:d=l?this.options.easing:void 0,onStart:p,onComplete:m,force:v=!1,userData:x}={}){if(this.prefersReducedMotion&&(l?i=!0:(u=1,c=void 0,d=void 0)),(this.isStopped||this._isLocked)&&!v)return;let w=e,b=n;if(typeof w=="string"&&["top","left","start","#"].includes(w))w=0;else if(typeof w=="string"&&["bottom","right","end"].includes(w))w=this.limit;else{let S=null;if(typeof w=="string"?(S=w.startsWith("#")?document.getElementById(w.slice(1)):document.querySelector(w),S||(w==="#top"?w=0:console.warn("Lenis: Target not found",w))):w instanceof Element&&(S=w),S){if(this.options.wrapper!==window){const R=this.rootElement.getBoundingClientRect();b-=this.isHorizontal?R.left:R.top}const k=S.getBoundingClientRect(),C=getComputedStyle(S),j=this.isHorizontal?Number.parseFloat(C.scrollMarginLeft):Number.parseFloat(C.scrollMarginTop),F=getComputedStyle(this.rootElement),P=this.isHorizontal?Number.parseFloat(F.scrollPaddingLeft):Number.parseFloat(F.scrollPaddingTop);w=(this.isHorizontal?k.left:k.top)+this.animatedScroll-(Number.isNaN(j)?0:j)-(Number.isNaN(P)?0:P)}}if(typeof w=="number"){if(w+=b,this.options.infinite){if(l){this.targetScroll=this.animatedScroll=this.scroll;const S=w-this.animatedScroll;S>this.limit/2?w-=this.limit:S<-this.limit/2&&(w+=this.limit)}}else w=Qw(0,w,this.limit);if(w===this.targetScroll){p==null||p(this),m==null||m(this);return}if(this.userData=x??{},i){this.animatedScroll=this.targetScroll=w,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}l||(this.targetScroll=w),typeof c=="number"&&typeof d!="function"?d=gx:typeof d=="function"&&typeof c!="number"&&(c=1),this.animate.fromTo(this.animatedScroll,w,{duration:c,easing:d,lerp:u,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",p==null||p(this)},onUpdate:(S,k)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=S-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=S,this.setScroll(this.scroll),l&&(this.targetScroll=S),k||this.emit(),k&&(this.internalReset(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ka.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,n){var p;const i=getComputedStyle(e),o=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,l=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,u=o&&!l?"horizontal":"vertical",c=(p=window.lenis)==null?void 0:p.horizontal,d=new Jw({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:u,gestureOrientation:u,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});d._adopter=this,window.lenis&&(window.lenis.horizontal=c),this.nestedInstances.add(d),n.event.type.includes("touch")&&(d.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,d.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,d.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,d.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),d.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:n,deltaY:i}){const o=Date.now();e._lenis||(e._lenis={});const l=e._lenis;let u,c,d,p,m,v,x,w,b,S;if(o-(l.time??0)>2e3){l.time=Date.now();const D=window.getComputedStyle(e);if(l.computedStyle=D,u=["auto","overlay","scroll"].includes(D.overflowX),c=["auto","overlay","scroll"].includes(D.overflowY),m=["auto"].includes(D.overscrollBehaviorX),v=["auto"].includes(D.overscrollBehaviorY),l.hasOverflowX=u,l.hasOverflowY=c,!(u||c))return!1;x=e.scrollWidth,w=e.scrollHeight,b=e.clientWidth,S=e.clientHeight,d=x>b,p=w>S,l.isScrollableX=d,l.isScrollableY=p,l.scrollWidth=x,l.scrollHeight=w,l.clientWidth=b,l.clientHeight=S,l.hasOverscrollBehaviorX=m,l.hasOverscrollBehaviorY=v}else d=l.isScrollableX,p=l.isScrollableY,u=l.hasOverflowX,c=l.hasOverflowY,x=l.scrollWidth,w=l.scrollHeight,b=l.clientWidth,S=l.clientHeight,m=l.hasOverscrollBehaviorX,v=l.hasOverscrollBehaviorY;if(!(u&&d||c&&p))return!1;const k=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";let C,j,F,P,R,z;if(k==="horizontal")C=Math.round(e.scrollLeft),j=x-b,F=n,P=u,R=d,z=m;else if(k==="vertical")C=Math.round(e.scrollTop),j=w-S,F=i,P=c,R=p,z=v;else return!1;return!z&&(C>=j||C<=0)?!0:(F>0?C<j:C>0)&&P&&R}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?hx(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function ki(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function e_(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ur={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Fl={duration:.5,overwrite:!1,delay:0},wm,en,at,Tr=1e8,Ge=1/Tr,wp=Math.PI*2,t5=wp/4,n5=0,t_=Math.sqrt,r5=Math.cos,i5=Math.sin,Gt=function(e){return typeof e=="string"},xt=function(e){return typeof e=="function"},Fi=function(e){return typeof e=="number"},_m=function(e){return typeof e>"u"},fi=function(e){return typeof e=="object"},Hn=function(e){return e!==!1},Sm=function(){return typeof window<"u"},wc=function(e){return xt(e)||Gt(e)},n_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},hn=Array.isArray,s5=/random\([^)]+\)/g,o5=/,\s*/g,yx=/(?:-?\.?\d|\.)+/gi,r_=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Wo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Fh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,i_=/[+-]=-?[.\d]+/,a5=/[^,'"\[\]\s]+/gi,l5=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,dt,ii,_p,bm,cr={},Jc={},s_,o_=function(e){return(Jc=ra(e,cr))&&Yn},km=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},Nl=function(e,n){return!n&&console.warn(e)},a_=function(e,n){return e&&(cr[e]=n)&&Jc&&(Jc[e]=n)||cr},Ml=function(){return 0},u5={suppressEvents:!0,isStart:!0,kill:!1},Dc={suppressEvents:!0,kill:!1},c5={suppressEvents:!0},Tm={},cs=[],Sp={},l_,rr={},Nh={},vx=30,Rc=[],Em="",Cm=function(e){var n=e[0],i,o;if(fi(n)||xt(n)||(e=[e]),!(i=(n._gsap||{}).harness)){for(o=Rc.length;o--&&!Rc[o].targetTest(n););i=Rc[o]}for(o=e.length;o--;)e[o]&&(e[o]._gsap||(e[o]._gsap=new F_(e[o],i)))||e.splice(o,1);return e},Qs=function(e){return e._gsap||Cm(Er(e))[0]._gsap},u_=function(e,n,i){return(i=e[n])&&xt(i)?e[n]():_m(i)&&e.getAttribute&&e.getAttribute(n)||i},Wn=function(e,n){return(e=e.split(",")).forEach(n)||e},kt=function(e){return Math.round(e*1e5)/1e5||0},ft=function(e){return Math.round(e*1e7)/1e7||0},Ko=function(e,n){var i=n.charAt(0),o=parseFloat(n.substr(2));return e=parseFloat(e),i==="+"?e+o:i==="-"?e-o:i==="*"?e*o:e/o},f5=function(e,n){for(var i=n.length,o=0;e.indexOf(n[o])<0&&++o<i;);return o<i},ef=function(){var e=cs.length,n=cs.slice(0),i,o;for(Sp={},cs.length=0,i=0;i<e;i++)o=n[i],o&&o._lazy&&(o.render(o._lazy[0],o._lazy[1],!0)._lazy=0)},Pm=function(e){return!!(e._initted||e._startAt||e.add)},c_=function(e,n,i,o){cs.length&&!en&&ef(),e.render(n,i,!!(en&&n<0&&Pm(e))),cs.length&&!en&&ef()},f_=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match(a5).length<2?n:Gt(e)?e.trim():e},d_=function(e){return e},fr=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},d5=function(e){return function(n,i){for(var o in i)o in n||o==="duration"&&e||o==="ease"||(n[o]=i[o])}},ra=function(e,n){for(var i in n)e[i]=n[i];return e},xx=function r(e,n){for(var i in n)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=fi(n[i])?r(e[i]||(e[i]={}),n[i]):n[i]);return e},tf=function(e,n){var i={},o;for(o in e)o in n||(i[o]=e[o]);return i},Sl=function(e){var n=e.parent||dt,i=e.keyframes?d5(hn(e.keyframes)):fr;if(Hn(e.inherit))for(;n;)i(e,n.vars.defaults),n=n.parent||n._dp;return e},h5=function(e,n){for(var i=e.length,o=i===n.length;o&&i--&&e[i]===n[i];);return i<0},h_=function(e,n,i,o,l){var u=e[o],c;if(l)for(c=n[l];u&&u[l]>c;)u=u._prev;return u?(n._next=u._next,u._next=n):(n._next=e[i],e[i]=n),n._next?n._next._prev=n:e[o]=n,n._prev=u,n.parent=n._dp=e,n},gf=function(e,n,i,o){i===void 0&&(i="_first"),o===void 0&&(o="_last");var l=n._prev,u=n._next;l?l._next=u:e[i]===n&&(e[i]=u),u?u._prev=l:e[o]===n&&(e[o]=l),n._next=n._prev=n.parent=null},ps=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Zs=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},p5=function(e){for(var n=e.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return e},bp=function(e,n,i,o){return e._startAt&&(en?e._startAt.revert(Dc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,o))},m5=function r(e){return!e||e._ts&&r(e.parent)},wx=function(e){return e._repeat?ia(e._tTime,e=e.duration()+e._rDelay)*e:0},ia=function(e,n){var i=Math.floor(e=ft(e/n));return e&&i===e?i-1:i},nf=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},yf=function(e){return e._end=ft(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ge)||0))},vf=function(e,n){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=ft(i._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),yf(e),i._dirty||Zs(i,e)),e},p_=function(e,n){var i;if((n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add))&&(i=nf(e.rawTime(),n),(!n._dur||Ul(0,n.totalDuration(),i)-n._tTime>Ge)&&n.render(i,!0)),Zs(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Ge}},oi=function(e,n,i,o){return n.parent&&ps(n),n._start=ft((Fi(i)?i:!i&&rf(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==dt?_r(e,i,n):e._time)+n._delay),n._end=ft(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),h_(e,n,"_first","_last",e._sort?"_start":0),rf(n)||(e._recent=n),o||p_(e,n),e._ts<0&&vf(e,e._tTime),e},m_=function(e,n){return(cr.ScrollTrigger||km("scrollTrigger",n))&&cr.ScrollTrigger.create(n,e)},g_=function(e,n,i,o,l){if(Fm(e,n,l),!e._initted)return 1;if(!i&&e._pt&&!en&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&l_!==sr.frame)return cs.push(e),e._lazy=[l,o],1},g5=function r(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||r(n))},rf=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},y5=function(e,n,i,o){var l=e.ratio,u=n<0||!n&&(!e._start&&g5(e)&&!(!e._initted&&rf(e))||(e._ts<0||e._dp._ts<0)&&!rf(e))?0:1,c=e._rDelay,d=0,p,m,v;if(c&&e._repeat&&(d=Ul(0,e._tDur,n),m=ia(d,c),e._yoyo&&m&1&&(u=1-u),m!==ia(e._tTime,c)&&(l=1-u,e.vars.repeatRefresh&&e._initted&&e.invalidate())),u!==l||en||o||e._zTime===Ge||!n&&e._zTime){if(!e._initted&&g_(e,n,o,i,d))return;for(v=e._zTime,e._zTime=n||(i?Ge:0),i||(i=n&&!v),e.ratio=u,e._from&&(u=1-u),e._time=0,e._tTime=d,p=e._pt;p;)p.r(u,p.d),p=p._next;n<0&&bp(e,n,i,!0),e._onUpdate&&!i&&or(e,"onUpdate"),d&&e._repeat&&!i&&e.parent&&or(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===u&&(u&&ps(e,1),!i&&!en&&(or(e,u?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=n)},v5=function(e,n,i){var o;if(i>n)for(o=e._first;o&&o._start<=i;){if(o.data==="isPause"&&o._start>n)return o;o=o._next}else for(o=e._last;o&&o._start>=i;){if(o.data==="isPause"&&o._start<n)return o;o=o._prev}},sa=function(e,n,i,o){var l=e._repeat,u=ft(n)||0,c=e._tTime/e._tDur;return c&&!o&&(e._time*=u/e._dur),e._dur=u,e._tDur=l?l<0?1e10:ft(u*(l+1)+e._rDelay*l):u,c>0&&!o&&vf(e,e._tTime=e._tDur*c),e.parent&&yf(e),i||Zs(e.parent,e),e},_x=function(e){return e instanceof Vn?Zs(e):sa(e,e._dur)},x5={_start:0,endTime:Ml,totalDuration:Ml},_r=function r(e,n,i){var o=e.labels,l=e._recent||x5,u=e.duration()>=Tr?l.endTime(!1):e._dur,c,d,p;return Gt(n)&&(isNaN(n)||n in o)?(d=n.charAt(0),p=n.substr(-1)==="%",c=n.indexOf("="),d==="<"||d===">"?(c>=0&&(n=n.replace(/=/,"")),(d==="<"?l._start:l.endTime(l._repeat>=0))+(parseFloat(n.substr(1))||0)*(p?(c<0?l:i).totalDuration()/100:1)):c<0?(n in o||(o[n]=u),o[n]):(d=parseFloat(n.charAt(c-1)+n.substr(c+1)),p&&i&&(d=d/100*(hn(i)?i[0]:i).totalDuration()),c>1?r(e,n.substr(0,c-1),i)+d:u+d)):n==null?u:+n},bl=function(e,n,i){var o=Fi(n[1]),l=(o?2:1)+(e<2?0:1),u=n[l],c,d;if(o&&(u.duration=n[1]),u.parent=i,e){for(c=u,d=i;d&&!("immediateRender"in c);)c=d.vars.defaults||{},d=Hn(d.vars.inherit)&&d.parent;u.immediateRender=Hn(c.immediateRender),e<2?u.runBackwards=1:u.startAt=n[l-1]}return new Nt(n[0],u,n[l+1])},vs=function(e,n){return e||e===0?n(e):n},Ul=function(e,n,i){return i<e?e:i>n?n:i},dn=function(e,n){return!Gt(e)||!(n=l5.exec(e))?"":n[1]},w5=function(e,n,i){return vs(i,function(o){return Ul(e,n,o)})},kp=[].slice,y_=function(e,n){return e&&fi(e)&&"length"in e&&(!n&&!e.length||e.length-1 in e&&fi(e[0]))&&!e.nodeType&&e!==ii},_5=function(e,n,i){return i===void 0&&(i=[]),e.forEach(function(o){var l;return Gt(o)&&!n||y_(o,1)?(l=i).push.apply(l,Er(o)):i.push(o)})||i},Er=function(e,n,i){return at&&!n&&at.selector?at.selector(e):Gt(e)&&!i&&(_p||!oa())?kp.call((n||bm).querySelectorAll(e),0):hn(e)?_5(e,i):y_(e)?kp.call(e,0):e?[e]:[]},Tp=function(e){return e=Er(e)[0]||Nl("Invalid scope")||{},function(n){var i=e.current||e.nativeElement||e;return Er(n,i.querySelectorAll?i:i===e?Nl("Invalid scope")||bm.createElement("div"):e)}},v_=function(e){return e.sort(function(){return .5-Math.random()})},x_=function(e){if(xt(e))return e;var n=fi(e)?e:{each:e},i=Js(n.ease),o=n.from||0,l=parseFloat(n.base)||0,u={},c=o>0&&o<1,d=isNaN(o)||c,p=n.axis,m=o,v=o;return Gt(o)?m=v={center:.5,edges:.5,end:1}[o]||0:!c&&d&&(m=o[0],v=o[1]),function(x,w,b){var S=(b||n).length,k=u[S],C,j,F,P,R,z,D,I,H;if(!k){if(H=n.grid==="auto"?0:(n.grid||[1,Tr])[1],!H){for(D=-Tr;D<(D=b[H++].getBoundingClientRect().left)&&H<S;);H<S&&H--}for(k=u[S]=[],C=d?Math.min(H,S)*m-.5:o%H,j=H===Tr?0:d?S*v/H-.5:o/H|0,D=0,I=Tr,z=0;z<S;z++)F=z%H-C,P=j-(z/H|0),k[z]=R=p?Math.abs(p==="y"?P:F):t_(F*F+P*P),R>D&&(D=R),R<I&&(I=R);o==="random"&&v_(k),k.max=D-I,k.min=I,k.v=S=(parseFloat(n.amount)||parseFloat(n.each)*(H>S?S-1:p?p==="y"?S/H:H:Math.max(H,S/H))||0)*(o==="edges"?-1:1),k.b=S<0?l-S:l,k.u=dn(n.amount||n.each)||0,i=i&&S<0?D5(i):i}return S=(k[x]-k.min)/k.max||0,ft(k.b+(i?i(S):S)*k.v)+k.u}},Ep=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var o=ft(Math.round(parseFloat(i)/e)*e*n);return(o-o%1)/n+(Fi(i)?0:dn(i))}},w_=function(e,n){var i=hn(e),o,l;return!i&&fi(e)&&(o=i=e.radius||Tr,e.values?(e=Er(e.values),(l=!Fi(e[0]))&&(o*=o)):e=Ep(e.increment)),vs(n,i?xt(e)?function(u){return l=e(u),Math.abs(l-u)<=o?l:u}:function(u){for(var c=parseFloat(l?u.x:u),d=parseFloat(l?u.y:0),p=Tr,m=0,v=e.length,x,w;v--;)l?(x=e[v].x-c,w=e[v].y-d,x=x*x+w*w):x=Math.abs(e[v]-c),x<p&&(p=x,m=v);return m=!o||p<=o?e[m]:u,l||m===u||Fi(u)?m:m+dn(u)}:Ep(e))},__=function(e,n,i,o){return vs(hn(e)?!n:i===!0?!!(i=0):!o,function(){return hn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(o=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(n-e+i*.99))/i)*i*o)/o})},S5=function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];return function(o){return n.reduce(function(l,u){return u(l)},o)}},b5=function(e,n){return function(i){return e(parseFloat(i))+(n||dn(i))}},k5=function(e,n,i){return b_(e,n,0,1,i)},S_=function(e,n,i){return vs(i,function(o){return e[~~n(o)]})},T5=function r(e,n,i){var o=n-e;return hn(e)?S_(e,r(0,e.length),n):vs(i,function(l){return(o+(l-e)%o)%o+e})},E5=function r(e,n,i){var o=n-e,l=o*2;return hn(e)?S_(e,r(0,e.length-1),n):vs(i,function(u){return u=(l+(u-e)%l)%l||0,e+(u>o?l-u:u)})},Ll=function(e){return e.replace(s5,function(n){var i=n.indexOf("[")+1,o=n.substring(i||7,i?n.indexOf("]"):n.length-1).split(o5);return __(i?o:+o[0],i?0:+o[1],+o[2]||1e-5)})},b_=function(e,n,i,o,l){var u=n-e,c=o-i;return vs(l,function(d){return i+((d-e)/u*c||0)})},C5=function r(e,n,i,o){var l=isNaN(e+n)?0:function(w){return(1-w)*e+w*n};if(!l){var u=Gt(e),c={},d,p,m,v,x;if(i===!0&&(o=1)&&(i=null),u)e={p:e},n={p:n};else if(hn(e)&&!hn(n)){for(m=[],v=e.length,x=v-2,p=1;p<v;p++)m.push(r(e[p-1],e[p]));v--,l=function(b){b*=v;var S=Math.min(x,~~b);return m[S](b-S)},i=n}else o||(e=ra(hn(e)?[]:{},e));if(!m){for(d in n)jm.call(c,e,d,"get",n[d]);l=function(b){return Lm(b,c)||(u?e.p:e)}}}return vs(i,l)},Sx=function(e,n,i){var o=e.labels,l=Tr,u,c,d;for(u in o)c=o[u]-n,c<0==!!i&&c&&l>(c=Math.abs(c))&&(d=u,l=c);return d},or=function(e,n,i){var o=e.vars,l=o[n],u=at,c=e._ctx,d,p,m;if(l)return d=o[n+"Params"],p=o.callbackScope||e,i&&cs.length&&ef(),c&&(at=c),m=d?l.apply(p,d):l.call(p),at=u,m},sl=function(e){return ps(e),e.scrollTrigger&&e.scrollTrigger.kill(!!en),e.progress()<1&&or(e,"onInterrupt"),e},Uo,k_=[],T_=function(e){if(e)if(e=!e.name&&e.default||e,Sm()||e.headless){var n=e.name,i=xt(e),o=n&&!i&&e.init?function(){this._props=[]}:e,l={init:Ml,render:Lm,add:jm,kill:U5,modifier:W5,rawVars:0},u={targetTest:0,get:0,getSetter:Mm,aliases:{},register:0};if(oa(),e!==o){if(rr[n])return;fr(o,fr(tf(e,l),u)),ra(o.prototype,ra(l,tf(e,u))),rr[o.prop=n]=o,e.targetTest&&(Rc.push(o),Tm[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}a_(n,o),e.register&&e.register(Yn,o,Un)}else k_.push(e)},Ke=255,ol={aqua:[0,Ke,Ke],lime:[0,Ke,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ke],navy:[0,0,128],white:[Ke,Ke,Ke],olive:[128,128,0],yellow:[Ke,Ke,0],orange:[Ke,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ke,0,0],pink:[Ke,192,203],cyan:[0,Ke,Ke],transparent:[Ke,Ke,Ke,0]},Mh=function(e,n,i){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(i-n)*e*6:e<.5?i:e*3<2?n+(i-n)*(2/3-e)*6:n)*Ke+.5|0},E_=function(e,n,i){var o=e?Fi(e)?[e>>16,e>>8&Ke,e&Ke]:0:ol.black,l,u,c,d,p,m,v,x,w,b;if(!o){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ol[e])o=ol[e];else if(e.charAt(0)==="#"){if(e.length<6&&(l=e.charAt(1),u=e.charAt(2),c=e.charAt(3),e="#"+l+l+u+u+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return o=parseInt(e.substr(1,6),16),[o>>16,o>>8&Ke,o&Ke,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),o=[e>>16,e>>8&Ke,e&Ke]}else if(e.substr(0,3)==="hsl"){if(o=b=e.match(yx),!n)d=+o[0]%360/360,p=+o[1]/100,m=+o[2]/100,u=m<=.5?m*(p+1):m+p-m*p,l=m*2-u,o.length>3&&(o[3]*=1),o[0]=Mh(d+1/3,l,u),o[1]=Mh(d,l,u),o[2]=Mh(d-1/3,l,u);else if(~e.indexOf("="))return o=e.match(r_),i&&o.length<4&&(o[3]=1),o}else o=e.match(yx)||ol.transparent;o=o.map(Number)}return n&&!b&&(l=o[0]/Ke,u=o[1]/Ke,c=o[2]/Ke,v=Math.max(l,u,c),x=Math.min(l,u,c),m=(v+x)/2,v===x?d=p=0:(w=v-x,p=m>.5?w/(2-v-x):w/(v+x),d=v===l?(u-c)/w+(u<c?6:0):v===u?(c-l)/w+2:(l-u)/w+4,d*=60),o[0]=~~(d+.5),o[1]=~~(p*100+.5),o[2]=~~(m*100+.5)),i&&o.length<4&&(o[3]=1),o},C_=function(e){var n=[],i=[],o=-1;return e.split(fs).forEach(function(l){var u=l.match(Wo)||[];n.push.apply(n,u),i.push(o+=u.length+1)}),n.c=i,n},bx=function(e,n,i){var o="",l=(e+o).match(fs),u=n?"hsla(":"rgba(",c=0,d,p,m,v;if(!l)return e;if(l=l.map(function(x){return(x=E_(x,n,1))&&u+(n?x[0]+","+x[1]+"%,"+x[2]+"%,"+x[3]:x.join(","))+")"}),i&&(m=C_(e),d=i.c,d.join(o)!==m.c.join(o)))for(p=e.replace(fs,"1").split(Wo),v=p.length-1;c<v;c++)o+=p[c]+(~d.indexOf(c)?l.shift()||u+"0,0,0,0)":(m.length?m:l.length?l:i).shift());if(!p)for(p=e.split(fs),v=p.length-1;c<v;c++)o+=p[c]+l[c];return o+p[v]},fs=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ol)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),P5=/hsl[a]?\(/,P_=function(e){var n=e.join(" "),i;if(fs.lastIndex=0,fs.test(n))return i=P5.test(n),e[1]=bx(e[1],i),e[0]=bx(e[0],i,C_(e[1])),!0},Dl,sr=(function(){var r=Date.now,e=500,n=33,i=r(),o=i,l=1e3/240,u=l,c=[],d,p,m,v,x,w,b=function S(k){var C=r()-o,j=k===!0,F,P,R,z;if((C>e||C<0)&&(i+=C-n),o+=C,R=o-i,F=R-u,(F>0||j)&&(z=++v.frame,x=R-v.time*1e3,v.time=R=R/1e3,u+=F+(F>=l?0:l-F),P=1),j||(d=p(S)),P)for(w=0;w<c.length;w++)c[w](R,x,z,k)};return v={time:0,frame:0,tick:function(){b(!0)},deltaRatio:function(k){return x/(1e3/(k||60))},wake:function(){s_&&(!_p&&Sm()&&(ii=_p=window,bm=ii.document||{},cr.gsap=Yn,(ii.gsapVersions||(ii.gsapVersions=[])).push(Yn.version),o_(Jc||ii.GreenSockGlobals||!ii.gsap&&ii||{}),k_.forEach(T_)),m=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&v.sleep(),p=m||function(k){return setTimeout(k,u-v.time*1e3+1|0)},Dl=1,b(2))},sleep:function(){(m?cancelAnimationFrame:clearTimeout)(d),Dl=0,p=Ml},lagSmoothing:function(k,C){e=k||1/0,n=Math.min(C||33,e)},fps:function(k){l=1e3/(k||240),u=v.time*1e3+l},add:function(k,C,j){var F=C?function(P,R,z,D){k(P,R,z,D),v.remove(F)}:k;return v.remove(k),c[j?"unshift":"push"](F),oa(),F},remove:function(k,C){~(C=c.indexOf(k))&&c.splice(C,1)&&w>=C&&w--},_listeners:c},v})(),oa=function(){return!Dl&&sr.wake()},Ve={},j5=/^[\d.\-M][\d.\-,\s]/,F5=/["']/g,N5=function(e){for(var n={},i=e.substr(1,e.length-3).split(":"),o=i[0],l=1,u=i.length,c,d,p;l<u;l++)d=i[l],c=l!==u-1?d.lastIndexOf(","):d.length,p=d.substr(0,c),n[o]=isNaN(p)?p.replace(F5,"").trim():+p,o=d.substr(c+1).trim();return n},M5=function(e){var n=e.indexOf("(")+1,i=e.indexOf(")"),o=e.indexOf("(",n);return e.substring(n,~o&&o<i?e.indexOf(")",i+1):i)},L5=function(e){var n=(e+"").split("("),i=Ve[n[0]];return i&&n.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[N5(n[1])]:M5(e).split(",").map(f_)):Ve._CE&&j5.test(e)?Ve._CE("",e):i},D5=function(e){return function(n){return 1-e(1-n)}},Js=function(e,n){return e&&(xt(e)?e:Ve[e]||L5(e))||n},io=function(e,n,i,o){i===void 0&&(i=function(d){return 1-n(1-d)}),o===void 0&&(o=function(d){return d<.5?n(d*2)/2:1-n((1-d)*2)/2});var l={easeIn:n,easeOut:i,easeInOut:o},u;return Wn(e,function(c){Ve[c]=cr[c]=l,Ve[u=c.toLowerCase()]=i;for(var d in l)Ve[u+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=Ve[c+"."+d]=l[d]}),l},j_=function(e){return function(n){return n<.5?(1-e(1-n*2))/2:.5+e((n-.5)*2)/2}},Lh=function r(e,n,i){var o=n>=1?n:1,l=(i||(e?.3:.45))/(n<1?n:1),u=l/wp*(Math.asin(1/o)||0),c=function(m){return m===1?1:o*Math.pow(2,-10*m)*i5((m-u)*l)+1},d=e==="out"?c:e==="in"?function(p){return 1-c(1-p)}:j_(c);return l=wp/l,d.config=function(p,m){return r(e,p,m)},d},Dh=function r(e,n){n===void 0&&(n=1.70158);var i=function(u){return u?--u*u*((n+1)*u+n)+1:0},o=e==="out"?i:e==="in"?function(l){return 1-i(1-l)}:j_(i);return o.config=function(l){return r(e,l)},o};Wn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var n=e<5?e+1:e;io(r+",Power"+(n-1),e?function(i){return Math.pow(i,n)}:function(i){return i},function(i){return 1-Math.pow(1-i,n)},function(i){return i<.5?Math.pow(i*2,n)/2:1-Math.pow((1-i)*2,n)/2})});Ve.Linear.easeNone=Ve.none=Ve.Linear.easeIn;io("Elastic",Lh("in"),Lh("out"),Lh());(function(r,e){var n=1/e,i=2*n,o=2.5*n,l=function(c){return c<n?r*c*c:c<i?r*Math.pow(c-1.5/e,2)+.75:c<o?r*(c-=2.25/e)*c+.9375:r*Math.pow(c-2.625/e,2)+.984375};io("Bounce",function(u){return 1-l(1-u)},l)})(7.5625,2.75);io("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});io("Circ",function(r){return-(t_(1-r*r)-1)});io("Sine",function(r){return r===1?1:-r5(r*t5)+1});io("Back",Dh("in"),Dh("out"),Dh());Ve.SteppedEase=Ve.steps=cr.SteppedEase={config:function(e,n){e===void 0&&(e=1);var i=1/e,o=e+(n?0:1),l=n?1:0,u=1-Ge;return function(c){return((o*Ul(0,u,c)|0)+l)*i}}};Fl.ease=Ve["quad.out"];Wn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Em+=r+","+r+"Params,"});var F_=function(e,n){this.id=n5++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:u_,this.set=n?n.getSetter:Mm},Rl=(function(){function r(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,sa(this,+n.duration,1,1),this.data=n.data,at&&(this._ctx=at,at.data.push(this)),Dl||sr.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,sa(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,o){if(oa(),!arguments.length)return this._tTime;var l=this._dp;if(l&&l.smoothChildTiming&&this._ts){for(vf(this,i),!l._dp||l.parent||p_(l,this);l&&l.parent;)l.parent._time!==l._start+(l._ts>=0?l._tTime/l._ts:(l.totalDuration()-l._tTime)/-l._ts)&&l.totalTime(l._tTime,!0),l=l.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&oi(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!o||this._initted&&Math.abs(this._zTime)===Ge||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),c_(this,i,o)),this},e.time=function(i,o){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+wx(this))%(this._dur+this._rDelay)||(i?this._dur:0),o):this._time},e.totalProgress=function(i,o){return arguments.length?this.totalTime(this.totalDuration()*i,o):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,o){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+wx(this),o):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,o){var l=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*l,o):this._repeat?ia(this._tTime,l)+1:1},e.timeScale=function(i,o){if(!arguments.length)return this._rts===-Ge?0:this._rts;if(this._rts===i)return this;var l=this.parent&&this._ts?nf(this.parent._time,this):this._tTime,u=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ge?0:this._rts;var c=this.totalDuration();return(u!==this._rts<0||l>0&&l<c)&&this.totalTime(Ul(-Math.abs(this._delay),c,l),o!==!1),yf(this),p5(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{oa(),this._ts=this._rts;var o=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,l=this.progress()===1&&Math.abs(this._zTime)!==Ge,u;if(l)for(this._tTime-=Ge,u=this._first;u;){if(!u._dur&&u._zTime<0&&u._ts&&u._start<=o+Ge){l=!1;break}u=u._next}this.totalTime(o,l)}return this},e.startTime=function(i){if(arguments.length){this._start=ft(i);var o=this.parent||this._dp;return o&&(o._sort||!this.parent)&&oi(o,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Hn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var o=this.parent||this._dp;return o?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?nf(o.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=c5);var o=en;return en=i,Pm(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),en=o,this},e.globalTime=function(i){for(var o=this,l=arguments.length?i:o.rawTime();o;)l=o._start+l/(Math.abs(o._ts)||1),o=o._dp;return!this.parent&&this._sat?this._sat.globalTime(i):l},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,_x(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var o=this._time;return this._rDelay=i,_x(this),o?this.time(o):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,o){return this.totalTime(_r(this,i),Hn(o))},e.restart=function(i,o){return this.play().totalTime(i?-this._delay:0,Hn(o)),this._dur||(this._zTime=-Ge),this},e.play=function(i,o){return i!=null&&this.seek(i,o),this.reversed(!1).paused(!1)},e.reverse=function(i,o){return i!=null&&this.seek(i||this.totalDuration(),o),this.reversed(!0).paused(!1)},e.pause=function(i,o){return i!=null&&this.seek(i,o),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ge:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ge,this},e.isActive=function(){var i=this.parent||this._dp,o=this._start,l;return!!(!i||this._ts&&this._initted&&i.isActive()&&(l=i.rawTime(!0))>=o&&l<this.endTime(!0)-Ge)},e.eventCallback=function(i,o,l){var u=this.vars;return arguments.length>1?(o?(u[i]=o,l&&(u[i+"Params"]=l),i==="onUpdate"&&(this._onUpdate=o)):delete u[i],this):u[i]},e.then=function(i){var o=this,l=o._prom;return new Promise(function(u){var c=xt(i)?i:d_,d=function(){var m=o.then;o.then=null,l&&l(),xt(c)&&(c=c(o))&&(c.then||c===o)&&(o.then=m),u(c),o.then=m};o._initted&&o.totalProgress()===1&&o._ts>=0||!o._tTime&&o._ts<0?d():o._prom=d})},e.kill=function(){sl(this)},r})();fr(Rl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ge,_prom:0,_ps:!1,_rts:1});var Vn=(function(r){e_(e,r);function e(i,o){var l;return i===void 0&&(i={}),l=r.call(this,i)||this,l.labels={},l.smoothChildTiming=!!i.smoothChildTiming,l.autoRemoveChildren=!!i.autoRemoveChildren,l._sort=Hn(i.sortChildren),dt&&oi(i.parent||dt,ki(l),o),i.reversed&&l.reverse(),i.paused&&l.paused(!0),i.scrollTrigger&&m_(ki(l),i.scrollTrigger),l}var n=e.prototype;return n.to=function(o,l,u){return bl(0,arguments,this),this},n.from=function(o,l,u){return bl(1,arguments,this),this},n.fromTo=function(o,l,u,c){return bl(2,arguments,this),this},n.set=function(o,l,u){return l.duration=0,l.parent=this,Sl(l).repeatDelay||(l.repeat=0),l.immediateRender=!!l.immediateRender,new Nt(o,l,_r(this,u),1),this},n.call=function(o,l,u){return oi(this,Nt.delayedCall(0,o,l),u)},n.staggerTo=function(o,l,u,c,d,p,m){return u.duration=l,u.stagger=u.stagger||c,u.onComplete=p,u.onCompleteParams=m,u.parent=this,new Nt(o,u,_r(this,d)),this},n.staggerFrom=function(o,l,u,c,d,p,m){return u.runBackwards=1,Sl(u).immediateRender=Hn(u.immediateRender),this.staggerTo(o,l,u,c,d,p,m)},n.staggerFromTo=function(o,l,u,c,d,p,m,v){return c.startAt=u,Sl(c).immediateRender=Hn(c.immediateRender),this.staggerTo(o,l,c,d,p,m,v)},n.render=function(o,l,u){var c=this._time,d=this._dirty?this.totalDuration():this._tDur,p=this._dur,m=o<=0?0:ft(o),v=this._zTime<0!=o<0&&(this._initted||!p),x,w,b,S,k,C,j,F,P,R,z,D;if(this!==dt&&m>d&&o>=0&&(m=d),m!==this._tTime||u||v){if(c!==this._time&&p&&(m+=this._time-c,o+=this._time-c),x=m,P=this._start,F=this._ts,C=!F,v&&(p||(c=this._zTime),(o||!l)&&(this._zTime=o)),this._repeat){if(z=this._yoyo,k=p+this._rDelay,this._repeat<-1&&o<0)return this.totalTime(k*100+o,l,u);if(x=ft(m%k),m===d?(S=this._repeat,x=p):(R=ft(m/k),S=~~R,S&&S===R&&(x=p,S--),x>p&&(x=p)),R=ia(this._tTime,k),!c&&this._tTime&&R!==S&&this._tTime-R*k-this._dur<=0&&(R=S),z&&S&1&&(x=p-x,D=1),S!==R&&!this._lock){var I=z&&R&1,H=I===(z&&S&1);if(S<R&&(I=!I),c=I?0:m%p?p:m,this._lock=1,this.render(c||(D?0:ft(S*k)),l,!p)._lock=0,this._tTime=m,!l&&this.parent&&or(this,"onRepeat"),this.vars.repeatRefresh&&!D&&(this.invalidate()._lock=1,R=S),c&&c!==this._time||C!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(p=this._dur,d=this._tDur,H&&(this._lock=2,c=I?p:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!D&&this.invalidate()),this._lock=0,!this._ts&&!C)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(j=v5(this,ft(c),ft(x)),j&&(m-=x-(x=j._start))),this._tTime=m,this._time=x,this._act=!!F,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=o,c=0),!c&&m&&p&&!l&&!R&&(or(this,"onStart"),this._tTime!==m))return this;if(x>=c&&o>=0)for(w=this._first;w;){if(b=w._next,(w._act||x>=w._start)&&w._ts&&j!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(x-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(x-w._start)*w._ts,l,u),x!==this._time||!this._ts&&!C){j=0,b&&(m+=this._zTime=-Ge);break}}w=b}else{w=this._last;for(var O=o<0?o:x;w;){if(b=w._prev,(w._act||O<=w._end)&&w._ts&&j!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(O-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(O-w._start)*w._ts,l,u||en&&Pm(w)),x!==this._time||!this._ts&&!C){j=0,b&&(m+=this._zTime=O?-Ge:Ge);break}}w=b}}if(j&&!l&&(this.pause(),j.render(x>=c?0:-Ge)._zTime=x>=c?1:-1,this._ts))return this._start=P,yf(this),this.render(o,l,u);this._onUpdate&&!l&&or(this,"onUpdate",!0),(m===d&&this._tTime>=this.totalDuration()||!m&&c)&&(P===this._start||Math.abs(F)!==Math.abs(this._ts))&&(this._lock||((o||!p)&&(m===d&&this._ts>0||!m&&this._ts<0)&&ps(this,1),!l&&!(o<0&&!c)&&(m||c||!d)&&(or(this,m===d&&o>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(m<d&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(o,l){var u=this;if(Fi(l)||(l=_r(this,l,o)),!(o instanceof Rl)){if(hn(o))return o.forEach(function(c){return u.add(c,l)}),this;if(Gt(o))return this.addLabel(o,l);if(xt(o))o=Nt.delayedCall(0,o);else return this}return this!==o?oi(this,o,l):this},n.getChildren=function(o,l,u,c){o===void 0&&(o=!0),l===void 0&&(l=!0),u===void 0&&(u=!0),c===void 0&&(c=-Tr);for(var d=[],p=this._first;p;)p._start>=c&&(p instanceof Nt?l&&d.push(p):(u&&d.push(p),o&&d.push.apply(d,p.getChildren(!0,l,u)))),p=p._next;return d},n.getById=function(o){for(var l=this.getChildren(1,1,1),u=l.length;u--;)if(l[u].vars.id===o)return l[u]},n.remove=function(o){return Gt(o)?this.removeLabel(o):xt(o)?this.killTweensOf(o):(o.parent===this&&gf(this,o),o===this._recent&&(this._recent=this._last),Zs(this))},n.totalTime=function(o,l){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ft(sr.time-(this._ts>0?o/this._ts:(this.totalDuration()-o)/-this._ts))),r.prototype.totalTime.call(this,o,l),this._forcing=0,this):this._tTime},n.addLabel=function(o,l){return this.labels[o]=_r(this,l),this},n.removeLabel=function(o){return delete this.labels[o],this},n.addPause=function(o,l,u){var c=Nt.delayedCall(0,l||Ml,u);return c.data="isPause",this._hasPause=1,oi(this,c,_r(this,o))},n.removePause=function(o){var l=this._first;for(o=_r(this,o);l;)l._start===o&&l.data==="isPause"&&ps(l),l=l._next},n.killTweensOf=function(o,l,u){for(var c=this.getTweensOf(o,u),d=c.length;d--;)ss!==c[d]&&c[d].kill(o,l);return this},n.getTweensOf=function(o,l){for(var u=[],c=Er(o),d=this._first,p=Fi(l),m;d;)d instanceof Nt?f5(d._targets,c)&&(p?(!ss||d._initted&&d._ts)&&d.globalTime(0)<=l&&d.globalTime(d.totalDuration())>l:!l||d.isActive())&&u.push(d):(m=d.getTweensOf(c,l)).length&&u.push.apply(u,m),d=d._next;return u},n.tweenTo=function(o,l){l=l||{};var u=this,c=_r(u,o),d=l,p=d.startAt,m=d.onStart,v=d.onStartParams,x=d.immediateRender,w,b=Nt.to(u,fr({ease:l.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale())||Ge,onStart:function(){if(u.pause(),!w){var k=l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale());b._dur!==k&&sa(b,k,0,1).render(b._time,!0,!0),w=1}m&&m.apply(b,v||[])}},l));return x?b.render(0):b},n.tweenFromTo=function(o,l,u){return this.tweenTo(l,fr({startAt:{time:_r(this,o)}},u))},n.recent=function(){return this._recent},n.nextLabel=function(o){return o===void 0&&(o=this._time),Sx(this,_r(this,o))},n.previousLabel=function(o){return o===void 0&&(o=this._time),Sx(this,_r(this,o),1)},n.currentLabel=function(o){return arguments.length?this.seek(o,!0):this.previousLabel(this._time+Ge)},n.shiftChildren=function(o,l,u){u===void 0&&(u=0);var c=this._first,d=this.labels,p;for(o=ft(o);c;)c._start>=u&&(c._start+=o,c._end+=o),c=c._next;if(l)for(p in d)d[p]>=u&&(d[p]+=o);return Zs(this)},n.invalidate=function(o){var l=this._first;for(this._lock=0;l;)l.invalidate(o),l=l._next;return r.prototype.invalidate.call(this,o)},n.clear=function(o){o===void 0&&(o=!0);for(var l=this._first,u;l;)u=l._next,this.remove(l),l=u;return this._dp&&(this._time=this._tTime=this._pTime=0),o&&(this.labels={}),Zs(this)},n.totalDuration=function(o){var l=0,u=this,c=u._last,d=Tr,p,m,v;if(arguments.length)return u.timeScale((u._repeat<0?u.duration():u.totalDuration())/(u.reversed()?-o:o));if(u._dirty){for(v=u.parent;c;)p=c._prev,c._dirty&&c.totalDuration(),m=c._start,m>d&&u._sort&&c._ts&&!u._lock?(u._lock=1,oi(u,c,m-c._delay,1)._lock=0):d=m,m<0&&c._ts&&(l-=m,(!v&&!u._dp||v&&v.smoothChildTiming)&&(u._start+=ft(m/u._ts),u._time-=m,u._tTime-=m),u.shiftChildren(-m,!1,-1/0),d=0),c._end>l&&c._ts&&(l=c._end),c=p;sa(u,u===dt&&u._time>l?u._time:l,1,1),u._dirty=0}return u._tDur},e.updateRoot=function(o){if(dt._ts&&(c_(dt,nf(o,dt)),l_=sr.frame),sr.frame>=vx){vx+=ur.autoSleep||120;var l=dt._first;if((!l||!l._ts)&&ur.autoSleep&&sr._listeners.length<2){for(;l&&!l._ts;)l=l._next;l||sr.sleep()}}},e})(Rl);fr(Vn.prototype,{_lock:0,_hasPause:0,_forcing:0});var R5=function(e,n,i,o,l,u,c){var d=new Un(this._pt,e,n,0,1,R_,null,l),p=0,m=0,v,x,w,b,S,k,C,j;for(d.b=i,d.e=o,i+="",o+="",(C=~o.indexOf("random("))&&(o=Ll(o)),u&&(j=[i,o],u(j,e,n),i=j[0],o=j[1]),x=i.match(Fh)||[];v=Fh.exec(o);)b=v[0],S=o.substring(p,v.index),w?w=(w+1)%5:S.substr(-5)==="rgba("&&(w=1),b!==x[m++]&&(k=parseFloat(x[m-1])||0,d._pt={_next:d._pt,p:S||m===1?S:",",s:k,c:b.charAt(1)==="="?Ko(k,b)-k:parseFloat(b)-k,m:w&&w<4?Math.round:0},p=Fh.lastIndex);return d.c=p<o.length?o.substring(p,o.length):"",d.fp=c,(i_.test(o)||C)&&(d.e=0),this._pt=d,d},jm=function(e,n,i,o,l,u,c,d,p,m){xt(o)&&(o=o(l||0,e,u));var v=e[n],x=i!=="get"?i:xt(v)?p?e[n.indexOf("set")||!xt(e["get"+n.substr(3)])?n:"get"+n.substr(3)](p):e[n]():v,w=xt(v)?p?V5:L_:Nm,b;if(Gt(o)&&(~o.indexOf("random(")&&(o=Ll(o)),o.charAt(1)==="="&&(b=Ko(x,o)+(dn(x)||0),(b||b===0)&&(o=b))),!m||x!==o||Cp)return!isNaN(x*o)&&o!==""?(b=new Un(this._pt,e,n,+x||0,o-(x||0),typeof v=="boolean"?H5:D_,0,w),p&&(b.fp=p),c&&b.modifier(c,this,e),this._pt=b):(!v&&!(n in e)&&km(n,o),R5.call(this,e,n,x,o,w,d||ur.stringFilter,p))},A5=function(e,n,i,o,l){if(xt(e)&&(e=kl(e,l,n,i,o)),!fi(e)||e.style&&e.nodeType||hn(e)||n_(e))return Gt(e)?kl(e,l,n,i,o):e;var u={},c;for(c in e)u[c]=kl(e[c],l,n,i,o);return u},N_=function(e,n,i,o,l,u){var c,d,p,m;if(rr[e]&&(c=new rr[e]).init(l,c.rawVars?n[e]:A5(n[e],o,l,u,i),i,o,u)!==!1&&(i._pt=d=new Un(i._pt,l,e,0,1,c.render,c,0,c.priority),i!==Uo))for(p=i._ptLookup[i._targets.indexOf(l)],m=c._props.length;m--;)p[c._props[m]]=d;return c},ss,Cp,Fm=function r(e,n,i){var o=e.vars,l=o.ease,u=o.startAt,c=o.immediateRender,d=o.lazy,p=o.onUpdate,m=o.runBackwards,v=o.yoyoEase,x=o.keyframes,w=o.autoRevert,b=e._dur,S=e._startAt,k=e._targets,C=e.parent,j=C&&C.data==="nested"?C.vars.targets:k,F=e._overwrite==="auto"&&!wm,P=e.timeline,R=o.easeReverse||v,z,D,I,H,O,J,Y,he,se,pe,ce,te,U;if(P&&(!x||!l)&&(l="none"),e._ease=Js(l,Fl.ease),e._rEase=R&&(Js(R)||e._ease),e._from=!P&&!!o.runBackwards,e._from&&(e.ratio=1),!P||x&&!o.stagger){if(he=k[0]?Qs(k[0]).harness:0,te=he&&o[he.prop],z=tf(o,Tm),S&&(S._zTime<0&&S.progress(1),n<0&&m&&c&&!w?S.render(-1,!0):S.revert(m&&b?Dc:u5),S._lazy=0),u){if(ps(e._startAt=Nt.set(k,fr({data:"isStart",overwrite:!1,parent:C,immediateRender:!0,lazy:!S&&Hn(d),startAt:null,delay:0,onUpdate:p&&function(){return or(e,"onUpdate")},stagger:0},u))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en||!c&&!w)&&e._startAt.revert(Dc),c&&b&&n<=0&&i<=0){n&&(e._zTime=n);return}}else if(m&&b&&!S){if(n&&(c=!1),I=fr({overwrite:!1,data:"isFromStart",lazy:c&&!S&&Hn(d),immediateRender:c,stagger:0,parent:C},z),te&&(I[he.prop]=te),ps(e._startAt=Nt.set(k,I)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en?e._startAt.revert(Dc):e._startAt.render(-1,!0)),e._zTime=n,!c)r(e._startAt,Ge,Ge);else if(!n)return}for(e._pt=e._ptCache=0,d=b&&Hn(d)||d&&!b,D=0;D<k.length;D++){if(O=k[D],Y=O._gsap||Cm(k)[D]._gsap,e._ptLookup[D]=pe={},Sp[Y.id]&&cs.length&&ef(),ce=j===k?D:j.indexOf(O),he&&(se=new he).init(O,te||z,e,ce,j)!==!1&&(e._pt=H=new Un(e._pt,O,se.name,0,1,se.render,se,0,se.priority),se._props.forEach(function(Q){pe[Q]=H}),se.priority&&(J=1)),!he||te)for(I in z)rr[I]&&(se=N_(I,z,e,ce,O,j))?se.priority&&(J=1):pe[I]=H=jm.call(e,O,I,"get",z[I],ce,j,0,o.stringFilter);e._op&&e._op[D]&&e.kill(O,e._op[D]),F&&e._pt&&(ss=e,dt.killTweensOf(O,pe,e.globalTime(n)),U=!e.parent,ss=0),e._pt&&d&&(Sp[Y.id]=1)}J&&A_(e),e._onInit&&e._onInit(e)}e._onUpdate=p,e._initted=(!e._op||e._pt)&&!U,x&&n<=0&&P.render(Tr,!0,!0)},O5=function(e,n,i,o,l,u,c,d){var p=(e._pt&&e._ptCache||(e._ptCache={}))[n],m,v,x,w;if(!p)for(p=e._ptCache[n]=[],x=e._ptLookup,w=e._targets.length;w--;){if(m=x[w][n],m&&m.d&&m.d._pt)for(m=m.d._pt;m&&m.p!==n&&m.fp!==n;)m=m._next;if(!m)return Cp=1,e.vars[n]="+=0",Fm(e,c),Cp=0,d?Nl(n+" not eligible for reset. Try splitting into individual properties"):1;p.push(m)}for(w=p.length;w--;)v=p[w],m=v._pt||v,m.s=(o||o===0)&&!l?o:m.s+(o||0)+u*m.c,m.c=i-m.s,v.e&&(v.e=kt(i)+dn(v.e)),v.b&&(v.b=m.s+dn(v.b))},z5=function(e,n){var i=e[0]?Qs(e[0]).harness:0,o=i&&i.aliases,l,u,c,d;if(!o)return n;l=ra({},n);for(u in o)if(u in l)for(d=o[u].split(","),c=d.length;c--;)l[d[c]]=l[u];return l},I5=function(e,n,i,o){var l=n.ease||o||"power1.inOut",u,c;if(hn(n))c=i[e]||(i[e]=[]),n.forEach(function(d,p){return c.push({t:p/(n.length-1)*100,v:d,e:l})});else for(u in n)c=i[u]||(i[u]=[]),u==="ease"||c.push({t:parseFloat(e),v:n[u],e:l})},kl=function(e,n,i,o,l){return xt(e)?e.call(n,i,o,l):Gt(e)&&~e.indexOf("random(")?Ll(e):e},sf=Em+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",M_={};Wn(sf+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return M_[r]=1});sf=sf.split(",");var Nt=(function(r){e_(e,r);function e(i,o,l,u){var c;typeof o=="number"&&(l.duration=o,o=l,l=null),c=r.call(this,u?o:Sl(o))||this;var d=c.vars,p=d.duration,m=d.delay,v=d.immediateRender,x=d.stagger,w=d.overwrite,b=d.keyframes,S=d.defaults,k=d.scrollTrigger,C=o.parent||dt,j=(hn(i)||n_(i)?Fi(i[0]):"length"in o)?[i]:Er(i),F,P,R,z,D,I,H,O;if(c._targets=j.length?Cm(j):Nl("GSAP target "+i+" not found. https://gsap.com",!ur.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=w,b||x||wc(p)||wc(m)){o=c.vars;var J=o.easeReverse||o.yoyoEase;if(F=c.timeline=new Vn({data:"nested",defaults:S||{},targets:C&&C.data==="nested"?C.vars.targets:j}),F.kill(),F.parent=F._dp=ki(c),F._start=0,x||wc(p)||wc(m)){if(z=j.length,H=x&&x_(x),fi(x))for(D in x)~sf.indexOf(D)&&(O||(O={}),O[D]=x[D]);for(P=0;P<z;P++)R=tf(o,M_),R.stagger=0,J&&(R.easeReverse=J),O&&ra(R,O),I=j[P],R.duration=+kl(p,ki(c),P,I,j),R.delay=(+kl(m,ki(c),P,I,j)||0)-c._delay,!x&&z===1&&R.delay&&(c._delay=m=R.delay,c._start+=m,R.delay=0),F.to(I,R,H?H(P,I,j):0),F._ease=Ve.none;F.duration()?p=m=0:c.timeline=0}else if(b){Sl(fr(F.vars.defaults,{ease:"none"})),F._ease=Js(b.ease||o.ease||"none");var Y=0,he,se,pe;if(hn(b))b.forEach(function(ce){return F.to(j,ce,">")}),F.duration();else{R={};for(D in b)D==="ease"||D==="easeEach"||I5(D,b[D],R,b.easeEach);for(D in R)for(he=R[D].sort(function(ce,te){return ce.t-te.t}),Y=0,P=0;P<he.length;P++)se=he[P],pe={ease:se.e,duration:(se.t-(P?he[P-1].t:0))/100*p},pe[D]=se.v,F.to(j,pe,Y),Y+=pe.duration;F.duration()<p&&F.to({},{duration:p-F.duration()})}}p||c.duration(p=F.duration())}else c.timeline=0;return w===!0&&!wm&&(ss=ki(c),dt.killTweensOf(j),ss=0),oi(C,ki(c),l),o.reversed&&c.reverse(),o.paused&&c.paused(!0),(v||!p&&!b&&c._start===ft(C._time)&&Hn(v)&&m5(ki(c))&&C.data!=="nested")&&(c._tTime=-Ge,c.render(Math.max(0,-m)||0)),k&&m_(ki(c),k),c}var n=e.prototype;return n.render=function(o,l,u){var c=this._time,d=this._tDur,p=this._dur,m=o<0,v=o>d-Ge&&!m?d:o<Ge?0:o,x,w,b,S,k,C,j,F;if(!p)y5(this,o,l,u);else if(v!==this._tTime||!o||u||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==m||this._lazy){if(x=v,F=this.timeline,this._repeat){if(S=p+this._rDelay,this._repeat<-1&&m)return this.totalTime(S*100+o,l,u);if(x=ft(v%S),v===d?(b=this._repeat,x=p):(k=ft(v/S),b=~~k,b&&b===k?(x=p,b--):x>p&&(x=p)),C=this._yoyo&&b&1,C&&(x=p-x),k=ia(this._tTime,S),x===c&&!u&&this._initted&&b===k)return this._tTime=v,this;b!==k&&this.vars.repeatRefresh&&!C&&!this._lock&&x!==S&&this._initted&&(this._lock=u=1,this.render(ft(S*b),!0).invalidate()._lock=0)}if(!this._initted){if(g_(this,m?o:x,u,l,v))return this._tTime=0,this;if(c!==this._time&&!(u&&this.vars.repeatRefresh&&b!==k))return this;if(p!==this._dur)return this.render(o,l,u)}if(this._rEase){var P=x<c;if(P!==this._inv){var R=P?c:p-c;this._inv=P,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=R?(P?-1:1)/R:0,this._invScale=P?-this.ratio:1-this.ratio,this._invEase=P?this._rEase:this._ease}this.ratio=j=this._invRatio+this._invScale*this._invEase((x-this._invTime)*this._invRecip)}else this.ratio=j=this._ease(x/p);if(this._from&&(this.ratio=j=1-j),this._tTime=v,this._time=x,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&v&&!l&&!k&&(or(this,"onStart"),this._tTime!==v))return this;for(w=this._pt;w;)w.r(j,w.d),w=w._next;F&&F.render(o<0?o:F._dur*F._ease(x/this._dur),l,u)||this._startAt&&(this._zTime=o),this._onUpdate&&!l&&(m&&bp(this,o,l,u),or(this,"onUpdate")),this._repeat&&b!==k&&this.vars.onRepeat&&!l&&this.parent&&or(this,"onRepeat"),(v===this._tDur||!v)&&this._tTime===v&&(m&&!this._onUpdate&&bp(this,o,!0,!0),(o||!p)&&(v===this._tDur&&this._ts>0||!v&&this._ts<0)&&ps(this,1),!l&&!(m&&!c)&&(v||c||C)&&(or(this,v===d?"onComplete":"onReverseComplete",!0),this._prom&&!(v<d&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(o){return(!o||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(o),r.prototype.invalidate.call(this,o)},n.resetTo=function(o,l,u,c,d){Dl||sr.wake(),this._ts||this.play();var p=Math.min(this._dur,(this._dp._time-this._start)*this._ts),m;return this._initted||Fm(this,p),m=this._ease(p/this._dur),O5(this,o,l,u,c,m,p,d)?this.resetTo(o,l,u,c,1):(vf(this,0),this.parent||h_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(o,l){if(l===void 0&&(l="all"),!o&&(!l||l==="all"))return this._lazy=this._pt=0,this.parent?sl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!en),this;if(this.timeline){var u=this.timeline.totalDuration();return this.timeline.killTweensOf(o,l,ss&&ss.vars.overwrite!==!0)._first||sl(this),this.parent&&u!==this.timeline.totalDuration()&&sa(this,this._dur*this.timeline._tDur/u,0,1),this}var c=this._targets,d=o?Er(o):c,p=this._ptLookup,m=this._pt,v,x,w,b,S,k,C;if((!l||l==="all")&&h5(c,d))return l==="all"&&(this._pt=0),sl(this);for(v=this._op=this._op||[],l!=="all"&&(Gt(l)&&(S={},Wn(l,function(j){return S[j]=1}),l=S),l=z5(c,l)),C=c.length;C--;)if(~d.indexOf(c[C])){x=p[C],l==="all"?(v[C]=l,b=x,w={}):(w=v[C]=v[C]||{},b=l);for(S in b)k=x&&x[S],k&&((!("kill"in k.d)||k.d.kill(S)===!0)&&gf(this,k,"_pt"),delete x[S]),w!=="all"&&(w[S]=1)}return this._initted&&!this._pt&&m&&sl(this),this},e.to=function(o,l){return new e(o,l,arguments[2])},e.from=function(o,l){return bl(1,arguments)},e.delayedCall=function(o,l,u,c){return new e(l,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:o,onComplete:l,onReverseComplete:l,onCompleteParams:u,onReverseCompleteParams:u,callbackScope:c})},e.fromTo=function(o,l,u){return bl(2,arguments)},e.set=function(o,l){return l.duration=0,l.repeatDelay||(l.repeat=0),new e(o,l)},e.killTweensOf=function(o,l,u){return dt.killTweensOf(o,l,u)},e})(Rl);fr(Nt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Wn("staggerTo,staggerFrom,staggerFromTo",function(r){Nt[r]=function(){var e=new Vn,n=kp.call(arguments,0);return n.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,n)}});var Nm=function(e,n,i){return e[n]=i},L_=function(e,n,i){return e[n](i)},V5=function(e,n,i,o){return e[n](o.fp,i)},B5=function(e,n,i){return e.setAttribute(n,i)},Mm=function(e,n){return xt(e[n])?L_:_m(e[n])&&e.setAttribute?B5:Nm},D_=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},H5=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},R_=function(e,n){var i=n._pt,o="";if(!e&&n.b)o=n.b;else if(e===1&&n.e)o=n.e;else{for(;i;)o=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+o,i=i._next;o+=n.c}n.set(n.t,n.p,o,n)},Lm=function(e,n){for(var i=n._pt;i;)i.r(e,i.d),i=i._next},W5=function(e,n,i,o){for(var l=this._pt,u;l;)u=l._next,l.p===o&&l.modifier(e,n,i),l=u},U5=function(e){for(var n=this._pt,i,o;n;)o=n._next,n.p===e&&!n.op||n.op===e?gf(this,n,"_pt"):n.dep||(i=1),n=o;return!i},$5=function(e,n,i,o){o.mSet(e,n,o.m.call(o.tween,i,o.mt),o)},A_=function(e){for(var n=e._pt,i,o,l,u;n;){for(i=n._next,o=l;o&&o.pr>n.pr;)o=o._next;(n._prev=o?o._prev:u)?n._prev._next=n:l=n,(n._next=o)?o._prev=n:u=n,n=i}e._pt=l},Un=(function(){function r(n,i,o,l,u,c,d,p,m){this.t=i,this.s=l,this.c=u,this.p=o,this.r=c||D_,this.d=d||this,this.set=p||Nm,this.pr=m||0,this._next=n,n&&(n._prev=this)}var e=r.prototype;return e.modifier=function(i,o,l){this.mSet=this.mSet||this.set,this.set=$5,this.m=i,this.mt=l,this.tween=o},r})();Wn(Em+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Tm[r]=1});cr.TweenMax=cr.TweenLite=Nt;cr.TimelineLite=cr.TimelineMax=Vn;dt=new Vn({sortChildren:!1,defaults:Fl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ur.stringFilter=P_;var eo=[],Ac={},Y5=[],kx=0,X5=0,Rh=function(e){return(Ac[e]||Y5).map(function(n){return n()})},Al=function(){var e=Date.now(),n=[];e-kx>2&&(Rh("matchMediaInit"),eo.forEach(function(i){var o=i.queries,l=i.conditions,u,c,d,p;for(c in o)u=ii.matchMedia(o[c]).matches,u&&(d=1),u!==l[c]&&(l[c]=u,p=1);p&&(i.revert(),d&&n.push(i))}),Rh("matchMediaRevert"),n.forEach(function(i){return i.onMatch(i,function(o){return i.add(null,o)})}),kx=e,Rh("matchMedia"))},O_=(function(){function r(n,i){this.selector=i&&Tp(i),this.data=[],this._r=[],this.isReverted=!1,this.id=X5++,n&&this.add(n)}var e=r.prototype;return e.add=function(i,o,l){xt(i)&&(l=o,o=i,i=xt);var u=this,c=function(){var p=at,m=u.selector,v;return p&&p!==u&&p.data.push(u),l&&(u.selector=Tp(l)),at=u,v=o.apply(u,arguments),xt(v)&&u._r.push(v),at=p,u.selector=m,u.isReverted=!1,v};return u.last=c,i===xt?c(u,function(d){return u.add(null,d)}):i?u[i]=c:c},e.ignore=function(i){var o=at;at=null,i(this),at=o},e.getTweens=function(){var i=[];return this.data.forEach(function(o){return o instanceof r?i.push.apply(i,o.getTweens()):o instanceof Nt&&!(o.parent&&o.parent.data==="nested")&&i.push(o)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,o){var l=this;if(i?(function(){for(var c=l.getTweens(),d=l.data.length,p;d--;)p=l.data[d],p.data==="isFlip"&&(p.revert(),p.getChildren(!0,!0,!1).forEach(function(m){return c.splice(c.indexOf(m),1)}));for(c.map(function(m){return{g:m._dur||m._delay||m._sat&&!m._sat.vars.immediateRender?m.globalTime(0):-1/0,t:m}}).sort(function(m,v){return v.g-m.g||-1/0}).forEach(function(m){return m.t.revert(i)}),d=l.data.length;d--;)p=l.data[d],p instanceof Vn?p.data!=="nested"&&(p.scrollTrigger&&p.scrollTrigger.revert(),p.kill()):!(p instanceof Nt)&&p.revert&&p.revert(i);l._r.forEach(function(m){return m(i,l)}),l.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),o){for(var u=eo.length;u--;)eo[u].id===this.id&&eo.splice(u,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(Al):c.removeEventListener("change",Al)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),G5=(function(){function r(n){this.contexts=[],this.scope=n,at&&at.data.push(this)}var e=r.prototype;return e.add=function(i,o,l){fi(i)||(i={matches:i});var u=new O_(0,l||this.scope),c=u.conditions={},d,p,m;at&&!u.selector&&(u.selector=at.selector),this.contexts.push(u),o=u.add("onMatch",o),u.queries=i;for(p in i)p==="all"?m=1:(d=ii.matchMedia(i[p]),d&&(eo.indexOf(u)<0&&eo.push(u),(c[p]=d.matches)&&(m=1),d.addListener?d.addListener(Al):d.addEventListener("change",Al),(u._mqs||(u._mqs=[])).push(d)));return m&&o(u,function(v){return u.add(null,v)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(o){return o.kill(i,!0)})},r})(),of={registerPlugin:function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];n.forEach(function(o){return T_(o)})},timeline:function(e){return new Vn(e)},getTweensOf:function(e,n){return dt.getTweensOf(e,n)},getProperty:function(e,n,i,o){Gt(e)&&(e=Er(e)[0]);var l=Qs(e||{}).get,u=i?d_:f_;return i==="native"&&(i=""),e&&(n?u((rr[n]&&rr[n].get||l)(e,n,i,o)):function(c,d,p){return u((rr[c]&&rr[c].get||l)(e,c,d,p))})},quickSetter:function(e,n,i){if(e=Er(e),e.length>1){var o=e.map(function(m){return Yn.quickSetter(m,n,i)}),l=o.length;return function(m){for(var v=l;v--;)o[v](m)}}e=e[0]||{};var u=rr[n],c=Qs(e),d=c.harness&&(c.harness.aliases||{})[n]||n,p=u?function(m){var v=new u;Uo._pt=0,v.init(e,i?m+i:m,Uo,0,[e]),v.render(1,v),Uo._pt&&Lm(1,Uo)}:c.set(e,d);return u?p:function(m){return p(e,d,i?m+i:m,c,1)}},quickTo:function(e,n,i){var o,l=Yn.to(e,fr((o={},o[n]="+=0.1",o.paused=!0,o.stagger=0,o),i||{})),u=function(d,p,m){return l.resetTo(n,d,p,m)};return u.tween=l,u},isTweening:function(e){return dt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Js(e.ease,Fl.ease)),xx(Fl,e||{})},config:function(e){return xx(ur,e||{})},registerEffect:function(e){var n=e.name,i=e.effect,o=e.plugins,l=e.defaults,u=e.extendTimeline;(o||"").split(",").forEach(function(c){return c&&!rr[c]&&!cr[c]&&Nl(n+" effect requires "+c+" plugin.")}),Nh[n]=function(c,d,p){return i(Er(c),fr(d||{},l),p)},u&&(Vn.prototype[n]=function(c,d,p){return this.add(Nh[n](c,fi(d)?d:(p=d)&&{},this),p)})},registerEase:function(e,n){Ve[e]=Js(n)},parseEase:function(e,n){return arguments.length?Js(e,n):Ve},getById:function(e){return dt.getById(e)},exportRoot:function(e,n){e===void 0&&(e={});var i=new Vn(e),o,l;for(i.smoothChildTiming=Hn(e.smoothChildTiming),dt.remove(i),i._dp=0,i._time=i._tTime=dt._time,o=dt._first;o;)l=o._next,(n||!(!o._dur&&o instanceof Nt&&o.vars.onComplete===o._targets[0]))&&oi(i,o,o._start-o._delay),o=l;return oi(dt,i,0),i},context:function(e,n){return e?new O_(e,n):at},matchMedia:function(e){return new G5(e)},matchMediaRefresh:function(){return eo.forEach(function(e){var n=e.conditions,i,o;for(o in n)n[o]&&(n[o]=!1,i=1);i&&e.revert()})||Al()},addEventListener:function(e,n){var i=Ac[e]||(Ac[e]=[]);~i.indexOf(n)||i.push(n)},removeEventListener:function(e,n){var i=Ac[e],o=i&&i.indexOf(n);o>=0&&i.splice(o,1)},utils:{wrap:T5,wrapYoyo:E5,distribute:x_,random:__,snap:w_,normalize:k5,getUnit:dn,clamp:w5,splitColor:E_,toArray:Er,selector:Tp,mapRange:b_,pipe:S5,unitize:b5,interpolate:C5,shuffle:v_},install:o_,effects:Nh,ticker:sr,updateRoot:Vn.updateRoot,plugins:rr,globalTimeline:dt,core:{PropTween:Un,globals:a_,Tween:Nt,Timeline:Vn,Animation:Rl,getCache:Qs,_removeLinkedListItem:gf,reverting:function(){return en},context:function(e){return e&&at&&(at.data.push(e),e._ctx=at),at},suppressOverwrites:function(e){return wm=e}}};Wn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return of[r]=Nt[r]});sr.add(Vn.updateRoot);Uo=of.to({},{duration:0});var K5=function(e,n){for(var i=e._pt;i&&i.p!==n&&i.op!==n&&i.fp!==n;)i=i._next;return i},q5=function(e,n){var i=e._targets,o,l,u;for(o in n)for(l=i.length;l--;)u=e._ptLookup[l][o],u&&(u=u.d)&&(u._pt&&(u=K5(u,o)),u&&u.modifier&&u.modifier(n[o],e,i[l],o))},Ah=function(e,n){return{name:e,headless:1,rawVars:1,init:function(o,l,u){u._onInit=function(c){var d,p;if(Gt(l)&&(d={},Wn(l,function(m){return d[m]=1}),l=d),n){d={};for(p in l)d[p]=n(l[p]);l=d}q5(c,l)}}}},Yn=of.registerPlugin({name:"attr",init:function(e,n,i,o,l){var u,c,d;this.tween=i;for(u in n)d=e.getAttribute(u)||"",c=this.add(e,"setAttribute",(d||0)+"",n[u],o,l,0,0,u),c.op=u,c.b=d,this._props.push(u)},render:function(e,n){for(var i=n._pt;i;)en?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,n){for(var i=n.length;i--;)this.add(e,i,e[i]||0,n[i],0,0,0,0,0,1)}},Ah("roundProps",Ep),Ah("modifiers"),Ah("snap",w_))||of;Nt.version=Vn.version=Yn.version="3.15.1";s_=1;Sm()&&oa();Ve.Power0;Ve.Power1;Ve.Power2;Ve.Power3;Ve.Power4;Ve.Linear;Ve.Quad;Ve.Cubic;Ve.Quart;Ve.Quint;Ve.Strong;Ve.Elastic;Ve.Back;Ve.SteppedEase;Ve.Bounce;Ve.Sine;Ve.Expo;Ve.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Tx,os,qo,Dm,$s,Ex,Rm,Q5=function(){return typeof window<"u"},Ni={},Vs=180/Math.PI,Qo=Math.PI/180,Do=Math.atan2,Cx=1e8,Am=/([A-Z])/g,Z5=/(left|right|width|margin|padding|x)/i,J5=/[\s,\(]\S/,li={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Pp=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},eP=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},tP=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},nP=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},rP=function(e,n){var i=n.s+n.c*e;n.set(n.t,n.p,~~(i+(i<0?-.5:.5))+n.u,n)},z_=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},I_=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},iP=function(e,n,i){return e.style[n]=i},sP=function(e,n,i){return e.style.setProperty(n,i)},oP=function(e,n,i){return e._gsap[n]=i},aP=function(e,n,i){return e._gsap.scaleX=e._gsap.scaleY=i},lP=function(e,n,i,o,l){var u=e._gsap;u.scaleX=u.scaleY=i,u.renderTransform(l,u)},uP=function(e,n,i,o,l){var u=e._gsap;u[n]=i,u.renderTransform(l,u)},ht="transform",$n=ht+"Origin",cP=function r(e,n){var i=this,o=this.target,l=o.style,u=o._gsap;if(e in Ni&&l){if(this.tfm=this.tfm||{},e!=="transform")e=li[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return i.tfm[c]=Ti(o,c)}):this.tfm[e]=u.x?u[e]:Ti(o,e),e===$n&&(this.tfm.zOrigin=u.zOrigin);else return li.transform.split(",").forEach(function(c){return r.call(i,c,n)});if(this.props.indexOf(ht)>=0)return;u.svg&&(this.svgo=o.getAttribute("data-svg-origin"),this.props.push($n,n,"")),e=ht}(l||n)&&this.props.push(e,n,l[e])},V_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},fP=function(){var e=this.props,n=this.target,i=n.style,o=n._gsap,l,u;for(l=0;l<e.length;l+=3)e[l+1]?e[l+1]===2?n[e[l]](e[l+2]):n[e[l]]=e[l+2]:e[l+2]?i[e[l]]=e[l+2]:i.removeProperty(e[l].substr(0,2)==="--"?e[l]:e[l].replace(Am,"-$1").toLowerCase());if(this.tfm){for(u in this.tfm)o[u]=this.tfm[u];o.svg&&(o.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),l=Rm(),(!l||!l.isStart)&&!i[ht]&&(V_(i),o.zOrigin&&i[$n]&&(i[$n]+=" "+o.zOrigin+"px",o.zOrigin=0,o.renderTransform()),o.uncache=1)}},B_=function(e,n){var i={target:e,props:[],revert:fP,save:cP};return e._gsap||Yn.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(o){return i.save(o)}),i},H_,jp=function(e,n){var i=os.createElementNS?os.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):os.createElement(e);return i&&i.style?i:os.createElement(e)},ar=function r(e,n,i){var o=getComputedStyle(e);return o[n]||o.getPropertyValue(n.replace(Am,"-$1").toLowerCase())||o.getPropertyValue(n)||!i&&r(e,aa(n)||n,1)||""},Px="O,Moz,ms,Ms,Webkit".split(","),aa=function(e,n,i){var o=n||$s,l=o.style,u=5;if(e in l&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);u--&&!(Px[u]+e in l););return u<0?null:(u===3?"ms":u>=0?Px[u]:"")+e},Fp=function(){Q5()&&window.document&&(Tx=window,os=Tx.document,qo=os.documentElement,$s=jp("div")||{style:{}},jp("div"),ht=aa(ht),$n=ht+"Origin",$s.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",H_=!!aa("perspective"),Rm=Yn.core.reverting,Dm=1)},jx=function(e){var n=e.ownerSVGElement,i=jp("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),o=e.cloneNode(!0),l;o.style.display="block",i.appendChild(o),qo.appendChild(i);try{l=o.getBBox()}catch{}return i.removeChild(o),qo.removeChild(i),l},Fx=function(e,n){for(var i=n.length;i--;)if(e.hasAttribute(n[i]))return e.getAttribute(n[i])},W_=function(e){var n,i;try{n=e.getBBox()}catch{n=jx(e),i=1}return n&&(n.width||n.height)||i||(n=jx(e)),n&&!n.width&&!n.x&&!n.y?{x:+Fx(e,["x","cx","x1"])||0,y:+Fx(e,["y","cy","y1"])||0,width:0,height:0}:n},U_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&W_(e))},ms=function(e,n){if(n){var i=e.style,o;n in Ni&&n!==$n&&(n=ht),i.removeProperty?(o=n.substr(0,2),(o==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),i.removeProperty(o==="--"?n:n.replace(Am,"-$1").toLowerCase())):i.removeAttribute(n)}},as=function(e,n,i,o,l,u){var c=new Un(e._pt,n,i,0,1,u?I_:z_);return e._pt=c,c.b=o,c.e=l,e._props.push(i),c},Nx={deg:1,rad:1,turn:1},dP={grid:1,flex:1},gs=function r(e,n,i,o){var l=parseFloat(i)||0,u=(i+"").trim().substr((l+"").length)||"px",c=$s.style,d=Z5.test(n),p=e.tagName.toLowerCase()==="svg",m=(p?"client":"offset")+(d?"Width":"Height"),v=100,x=o==="px",w=o==="%",b,S,k,C;if(o===u||!l||Nx[o]||Nx[u])return l;if(u!=="px"&&!x&&(l=r(e,n,i,"px")),C=e.getCTM&&U_(e),(w||u==="%")&&(Ni[n]||~n.indexOf("adius")))return b=C?e.getBBox()[d?"width":"height"]:e[m],kt(w?l/b*v:l/100*b);if(c[d?"width":"height"]=v+(x?u:o),S=o!=="rem"&&~n.indexOf("adius")||o==="em"&&e.appendChild&&!p?e:e.parentNode,C&&(S=(e.ownerSVGElement||{}).parentNode),(!S||S===os||!S.appendChild)&&(S=os.body),k=S._gsap,k&&w&&k.width&&d&&k.time===sr.time&&!k.uncache)return kt(l/k.width*v);if(w&&(n==="height"||n==="width")){var j=e.style[n];e.style[n]=v+o,b=e[m],j?e.style[n]=j:ms(e,n)}else(w||u==="%")&&!dP[ar(S,"display")]&&(c.position=ar(e,"position")),S===e&&(c.position="static"),S.appendChild($s),b=$s[m],S.removeChild($s),c.position="absolute";return d&&w&&(k=Qs(S),k.time=sr.time,k.width=S[m]),kt(x?b*l/v:b&&l?v/b*l:0)},Ti=function(e,n,i,o){var l;return Dm||Fp(),n in li&&n!=="transform"&&(n=li[n],~n.indexOf(",")&&(n=n.split(",")[0])),Ni[n]&&n!=="transform"?(l=zl(e,o),l=n!=="transformOrigin"?l[n]:l.svg?l.origin:lf(ar(e,$n))+" "+l.zOrigin+"px"):(l=e.style[n],(!l||l==="auto"||o||~(l+"").indexOf("calc("))&&(l=af[n]&&af[n](e,n,i)||ar(e,n)||u_(e,n)||(n==="opacity"?1:0))),i&&!~(l+"").trim().indexOf(" ")?gs(e,n,l,i)+i:l},hP=function(e,n,i,o){if(!i||i==="none"){var l=aa(n,e,1),u=l&&ar(e,l,1);u&&u!==i?(n=l,i=u):n==="borderColor"&&(i=ar(e,"borderTopColor"))}var c=new Un(this._pt,e.style,n,0,1,R_),d=0,p=0,m,v,x,w,b,S,k,C,j,F,P,R;if(c.b=i,c.e=o,i+="",o+="",o.substring(0,6)==="var(--"&&(o=ar(e,o.substring(4,o.indexOf(")")))),o==="auto"&&(S=e.style[n],e.style[n]=o,o=ar(e,n)||o,S?e.style[n]=S:ms(e,n)),m=[i,o],P_(m),i=m[0],o=m[1],x=i.match(Wo)||[],R=o.match(Wo)||[],R.length){for(;v=Wo.exec(o);)k=v[0],j=o.substring(d,v.index),b?b=(b+1)%5:(j.substr(-5)==="rgba("||j.substr(-5)==="hsla(")&&(b=1),k!==(S=x[p++]||"")&&(w=parseFloat(S)||0,P=S.substr((w+"").length),k.charAt(1)==="="&&(k=Ko(w,k)+P),C=parseFloat(k),F=k.substr((C+"").length),d=Wo.lastIndex-F.length,F||(F=F||ur.units[n]||P,d===o.length&&(o+=F,c.e+=F)),P!==F&&(w=gs(e,n,S,F)||0),c._pt={_next:c._pt,p:j||p===1?j:",",s:w,c:C-w,m:b&&b<4||n==="zIndex"?Math.round:0});c.c=d<o.length?o.substring(d,o.length):""}else c.r=n==="display"&&o==="none"?I_:z_;return i_.test(o)&&(c.e=0),this._pt=c,c},Mx={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},pP=function(e){var n=e.split(" "),i=n[0],o=n[1]||"50%";return(i==="top"||i==="bottom"||o==="left"||o==="right")&&(e=i,i=o,o=e),n[0]=Mx[i]||i,n[1]=Mx[o]||o,n.join(" ")},mP=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var i=n.t,o=i.style,l=n.u,u=i._gsap,c,d,p;if(l==="all"||l===!0)o.cssText="",d=1;else for(l=l.split(","),p=l.length;--p>-1;)c=l[p],Ni[c]&&(d=1,c=c==="transformOrigin"?$n:ht),ms(i,c);d&&(ms(i,ht),u&&(u.svg&&i.removeAttribute("transform"),o.scale=o.rotate=o.translate="none",zl(i,1),u.uncache=1,V_(o)))}},af={clearProps:function(e,n,i,o,l){if(l.data!=="isFromStart"){var u=e._pt=new Un(e._pt,n,i,0,0,mP);return u.u=o,u.pr=-10,u.tween=l,e._props.push(i),1}}},Ol=[1,0,0,1,0,0],$_={},Y_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Lx=function(e){var n=ar(e,ht);return Y_(n)?Ol:n.substr(7).match(r_).map(kt)},Om=function(e,n){var i=e._gsap||Qs(e),o=e.style,l=Lx(e),u,c,d,p;return i.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,l=[d.a,d.b,d.c,d.d,d.e,d.f],l.join(",")==="1,0,0,1,0,0"?Ol:l):(l===Ol&&!e.offsetParent&&e!==qo&&!i.svg&&(d=o.display,o.display="block",u=e.parentNode,(!u||!e.offsetParent&&!e.getBoundingClientRect().width)&&(p=1,c=e.nextElementSibling,qo.appendChild(e)),l=Lx(e),d?o.display=d:ms(e,"display"),p&&(c?u.insertBefore(e,c):u?u.appendChild(e):qo.removeChild(e))),n&&l.length>6?[l[0],l[1],l[4],l[5],l[12],l[13]]:l)},Np=function(e,n,i,o,l,u){var c=e._gsap,d=l||Om(e,!0),p=c.xOrigin||0,m=c.yOrigin||0,v=c.xOffset||0,x=c.yOffset||0,w=d[0],b=d[1],S=d[2],k=d[3],C=d[4],j=d[5],F=n.split(" "),P=parseFloat(F[0])||0,R=parseFloat(F[1])||0,z,D,I,H;i?d!==Ol&&(D=w*k-b*S)&&(I=P*(k/D)+R*(-S/D)+(S*j-k*C)/D,H=P*(-b/D)+R*(w/D)-(w*j-b*C)/D,P=I,R=H):(z=W_(e),P=z.x+(~F[0].indexOf("%")?P/100*z.width:P),R=z.y+(~(F[1]||F[0]).indexOf("%")?R/100*z.height:R)),o||o!==!1&&c.smooth?(C=P-p,j=R-m,c.xOffset=v+(C*w+j*S)-C,c.yOffset=x+(C*b+j*k)-j):c.xOffset=c.yOffset=0,c.xOrigin=P,c.yOrigin=R,c.smooth=!!o,c.origin=n,c.originIsAbsolute=!!i,e.style[$n]="0px 0px",u&&(as(u,c,"xOrigin",p,P),as(u,c,"yOrigin",m,R),as(u,c,"xOffset",v,c.xOffset),as(u,c,"yOffset",x,c.yOffset)),e.setAttribute("data-svg-origin",P+" "+R)},zl=function(e,n){var i=e._gsap||new F_(e);if("x"in i&&!n&&!i.uncache)return i;var o=e.style,l=i.scaleX<0,u="px",c="deg",d=getComputedStyle(e),p=ar(e,$n)||"0",m,v,x,w,b,S,k,C,j,F,P,R,z,D,I,H,O,J,Y,he,se,pe,ce,te,U,Q,E,M,$,xe,fe,we;return m=v=x=S=k=C=j=F=P=0,w=b=1,i.svg=!!(e.getCTM&&U_(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(o[ht]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[ht]!=="none"?d[ht]:"")),o.scale=o.rotate=o.translate="none"),D=Om(e,i.svg),i.svg&&(i.uncache?(U=e.getBBox(),p=i.xOrigin-U.x+"px "+(i.yOrigin-U.y)+"px",te=""):te=!n&&e.getAttribute("data-svg-origin"),Np(e,te||p,!!te||i.originIsAbsolute,i.smooth!==!1,D)),R=i.xOrigin||0,z=i.yOrigin||0,D!==Ol&&(J=D[0],Y=D[1],he=D[2],se=D[3],m=pe=D[4],v=ce=D[5],D.length===6?(w=Math.sqrt(J*J+Y*Y),b=Math.sqrt(se*se+he*he),S=J||Y?Do(Y,J)*Vs:0,j=he||se?Do(he,se)*Vs+S:0,j&&(b*=Math.abs(Math.cos(j*Qo))),i.svg&&(m-=R-(R*J+z*he),v-=z-(R*Y+z*se))):(we=D[6],xe=D[7],E=D[8],M=D[9],$=D[10],fe=D[11],m=D[12],v=D[13],x=D[14],I=Do(we,$),k=I*Vs,I&&(H=Math.cos(-I),O=Math.sin(-I),te=pe*H+E*O,U=ce*H+M*O,Q=we*H+$*O,E=pe*-O+E*H,M=ce*-O+M*H,$=we*-O+$*H,fe=xe*-O+fe*H,pe=te,ce=U,we=Q),I=Do(-he,$),C=I*Vs,I&&(H=Math.cos(-I),O=Math.sin(-I),te=J*H-E*O,U=Y*H-M*O,Q=he*H-$*O,fe=se*O+fe*H,J=te,Y=U,he=Q),I=Do(Y,J),S=I*Vs,I&&(H=Math.cos(I),O=Math.sin(I),te=J*H+Y*O,U=pe*H+ce*O,Y=Y*H-J*O,ce=ce*H-pe*O,J=te,pe=U),k&&Math.abs(k)+Math.abs(S)>359.9&&(k=S=0,C=180-C),w=kt(Math.sqrt(J*J+Y*Y+he*he)),b=kt(Math.sqrt(ce*ce+we*we)),I=Do(pe,ce),j=Math.abs(I)>2e-4?I*Vs:0,P=fe?1/(fe<0?-fe:fe):0),i.svg&&(te=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Y_(ar(e,ht)),te&&e.setAttribute("transform",te))),Math.abs(j)>90&&Math.abs(j)<270&&(l?(w*=-1,j+=S<=0?180:-180,S+=S<=0?180:-180):(b*=-1,j+=j<=0?180:-180)),n=n||i.uncache,i.x=m-((i.xPercent=m&&(!n&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-m)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+u,i.y=v-((i.yPercent=v&&(!n&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-v)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+u,i.z=x+u,i.scaleX=kt(w),i.scaleY=kt(b),i.rotation=kt(S)+c,i.rotationX=kt(k)+c,i.rotationY=kt(C)+c,i.skewX=j+c,i.skewY=F+c,i.transformPerspective=P+u,(i.zOrigin=parseFloat(p.split(" ")[2])||!n&&i.zOrigin||0)&&(o[$n]=lf(p)),i.xOffset=i.yOffset=0,i.force3D=ur.force3D,i.renderTransform=i.svg?yP:H_?X_:gP,i.uncache=0,i},lf=function(e){return(e=e.split(" "))[0]+" "+e[1]},Oh=function(e,n,i){var o=dn(n);return kt(parseFloat(n)+parseFloat(gs(e,"x",i+"px",o)))+o},gP=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,X_(e,n)},Rs="0deg",qa="0px",As=") ",X_=function(e,n){var i=n||this,o=i.xPercent,l=i.yPercent,u=i.x,c=i.y,d=i.z,p=i.rotation,m=i.rotationY,v=i.rotationX,x=i.skewX,w=i.skewY,b=i.scaleX,S=i.scaleY,k=i.transformPerspective,C=i.force3D,j=i.target,F=i.zOrigin,P="",R=C==="auto"&&e&&e!==1||C===!0;if(F&&(v!==Rs||m!==Rs)){var z=parseFloat(m)*Qo,D=Math.sin(z),I=Math.cos(z),H;z=parseFloat(v)*Qo,H=Math.cos(z),u=Oh(j,u,D*H*-F),c=Oh(j,c,-Math.sin(z)*-F),d=Oh(j,d,I*H*-F+F)}k!==qa&&(P+="perspective("+k+As),(o||l)&&(P+="translate("+o+"%, "+l+"%) "),(R||u!==qa||c!==qa||d!==qa)&&(P+=d!==qa||R?"translate3d("+u+", "+c+", "+d+") ":"translate("+u+", "+c+As),p!==Rs&&(P+="rotate("+p+As),m!==Rs&&(P+="rotateY("+m+As),v!==Rs&&(P+="rotateX("+v+As),(x!==Rs||w!==Rs)&&(P+="skew("+x+", "+w+As),(b!==1||S!==1)&&(P+="scale("+b+", "+S+As),j.style[ht]=P||"translate(0, 0)"},yP=function(e,n){var i=n||this,o=i.xPercent,l=i.yPercent,u=i.x,c=i.y,d=i.rotation,p=i.skewX,m=i.skewY,v=i.scaleX,x=i.scaleY,w=i.target,b=i.xOrigin,S=i.yOrigin,k=i.xOffset,C=i.yOffset,j=i.forceCSS,F=parseFloat(u),P=parseFloat(c),R,z,D,I,H;d=parseFloat(d),p=parseFloat(p),m=parseFloat(m),m&&(m=parseFloat(m),p+=m,d+=m),d||p?(d*=Qo,p*=Qo,R=Math.cos(d)*v,z=Math.sin(d)*v,D=Math.sin(d-p)*-x,I=Math.cos(d-p)*x,p&&(m*=Qo,H=Math.tan(p-m),H=Math.sqrt(1+H*H),D*=H,I*=H,m&&(H=Math.tan(m),H=Math.sqrt(1+H*H),R*=H,z*=H)),R=kt(R),z=kt(z),D=kt(D),I=kt(I)):(R=v,I=x,z=D=0),(F&&!~(u+"").indexOf("px")||P&&!~(c+"").indexOf("px"))&&(F=gs(w,"x",u,"px"),P=gs(w,"y",c,"px")),(b||S||k||C)&&(F=kt(F+b-(b*R+S*D)+k),P=kt(P+S-(b*z+S*I)+C)),(o||l)&&(H=w.getBBox(),F=kt(F+o/100*H.width),P=kt(P+l/100*H.height)),H="matrix("+R+","+z+","+D+","+I+","+F+","+P+")",w.setAttribute("transform",H),j&&(w.style[ht]=H)},vP=function(e,n,i,o,l){var u=360,c=Gt(l),d=parseFloat(l)*(c&&~l.indexOf("rad")?Vs:1),p=d-o,m=o+p+"deg",v,x;return c&&(v=l.split("_")[1],v==="short"&&(p%=u,p!==p%(u/2)&&(p+=p<0?u:-u)),v==="cw"&&p<0?p=(p+u*Cx)%u-~~(p/u)*u:v==="ccw"&&p>0&&(p=(p-u*Cx)%u-~~(p/u)*u)),e._pt=x=new Un(e._pt,n,i,o,p,eP),x.e=m,x.u="deg",e._props.push(i),x},Dx=function(e,n){for(var i in n)e[i]=n[i];return e},xP=function(e,n,i){var o=Dx({},i._gsap),l="perspective,force3D,transformOrigin,svgOrigin",u=i.style,c,d,p,m,v,x,w,b;o.svg?(p=i.getAttribute("transform"),i.setAttribute("transform",""),u[ht]=n,c=zl(i,1),ms(i,ht),i.setAttribute("transform",p)):(p=getComputedStyle(i)[ht],u[ht]=n,c=zl(i,1),u[ht]=p);for(d in Ni)p=o[d],m=c[d],p!==m&&l.indexOf(d)<0&&(w=dn(p),b=dn(m),v=w!==b?gs(i,d,p,b):parseFloat(p),x=parseFloat(m),e._pt=new Un(e._pt,c,d,v,x-v,Pp),e._pt.u=b||0,e._props.push(d));Dx(c,o)};Wn("padding,margin,Width,Radius",function(r,e){var n="Top",i="Right",o="Bottom",l="Left",u=(e<3?[n,i,o,l]:[n+l,n+i,o+i,o+l]).map(function(c){return e<2?r+c:"border"+c+r});af[e>1?"border"+r:r]=function(c,d,p,m,v){var x,w;if(arguments.length<4)return x=u.map(function(b){return Ti(c,b,p)}),w=x.join(" "),w.split(x[0]).length===5?x[0]:w;x=(m+"").split(" "),w={},u.forEach(function(b,S){return w[b]=x[S]=x[S]||x[(S-1)/2|0]}),c.init(d,w,v)}});var G_={name:"css",register:Fp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,i,o,l){var u=this._props,c=e.style,d=i.vars.startAt,p,m,v,x,w,b,S,k,C,j,F,P,R,z,D,I,H;Dm||Fp(),this.styles=this.styles||B_(e),I=this.styles.props,this.tween=i;for(S in n)if(S!=="autoRound"&&(m=n[S],!(rr[S]&&N_(S,n,i,o,e,l)))){if(w=typeof m,b=af[S],w==="function"&&(m=m.call(i,o,e,l),w=typeof m),w==="string"&&~m.indexOf("random(")&&(m=Ll(m)),b)b(this,e,S,m,i)&&(D=1);else if(S.substr(0,2)==="--")p=(getComputedStyle(e).getPropertyValue(S)+"").trim(),m+="",fs.lastIndex=0,fs.test(p)||(k=dn(p),C=dn(m),C?k!==C&&(p=gs(e,S,p,C)+C):k&&(m+=k)),this.add(c,"setProperty",p,m,o,l,0,0,S),u.push(S),I.push(S,0,c[S]);else if(w!=="undefined"){if(d&&S in d?(p=typeof d[S]=="function"?d[S].call(i,o,e,l):d[S],Gt(p)&&~p.indexOf("random(")&&(p=Ll(p)),dn(p+"")||p==="auto"||(p+=ur.units[S]||dn(Ti(e,S))||""),(p+"").charAt(1)==="="&&(p=Ti(e,S))):p=Ti(e,S),x=parseFloat(p),j=w==="string"&&m.charAt(1)==="="&&m.substr(0,2),j&&(m=m.substr(2)),v=parseFloat(m),S in li&&(S==="autoAlpha"&&(x===1&&Ti(e,"visibility")==="hidden"&&v&&(x=0),I.push("visibility",0,c.visibility),as(this,c,"visibility",x?"inherit":"hidden",v?"inherit":"hidden",!v)),S!=="scale"&&S!=="transform"&&(S=li[S],~S.indexOf(",")&&(S=S.split(",")[0]))),F=S in Ni,F){if(this.styles.save(S),H=m,w==="string"&&m.substring(0,6)==="var(--"){if(m=ar(e,m.substring(4,m.indexOf(")"))),m.substring(0,5)==="calc("){var O=e.style.perspective;e.style.perspective=m,m=ar(e,"perspective"),O?e.style.perspective=O:ms(e,"perspective")}v=parseFloat(m)}if(P||(R=e._gsap,R.renderTransform&&!n.parseTransform||zl(e,n.parseTransform),z=n.smoothOrigin!==!1&&R.smooth,P=this._pt=new Un(this._pt,c,ht,0,1,R.renderTransform,R,0,-1),P.dep=1),S==="scale")this._pt=new Un(this._pt,R,"scaleY",R.scaleY,(j?Ko(R.scaleY,j+v):v)-R.scaleY||0,Pp),this._pt.u=0,u.push("scaleY",S),S+="X";else if(S==="transformOrigin"){I.push($n,0,c[$n]),m=pP(m),R.svg?Np(e,m,0,z,0,this):(C=parseFloat(m.split(" ")[2])||0,C!==R.zOrigin&&as(this,R,"zOrigin",R.zOrigin,C),as(this,c,S,lf(p),lf(m)));continue}else if(S==="svgOrigin"){Np(e,m,1,z,0,this);continue}else if(S in $_){vP(this,R,S,x,j?Ko(x,j+m):m);continue}else if(S==="smoothOrigin"){as(this,R,"smooth",R.smooth,m);continue}else if(S==="force3D"){R[S]=m;continue}else if(S==="transform"){xP(this,m,e);continue}}else S in c||(S=aa(S)||S);if(F||(v||v===0)&&(x||x===0)&&!J5.test(m)&&S in c)k=(p+"").substr((x+"").length),v||(v=0),C=dn(m)||(S in ur.units?ur.units[S]:k),k!==C&&(x=gs(e,S,p,C)),this._pt=new Un(this._pt,F?R:c,S,x,(j?Ko(x,j+v):v)-x,!F&&(C==="px"||S==="zIndex")&&n.autoRound!==!1?rP:Pp),this._pt.u=C||0,F&&H!==m?(this._pt.b=p,this._pt.e=H,this._pt.r=nP):k!==C&&C!=="%"&&(this._pt.b=p,this._pt.r=tP);else if(S in c)hP.call(this,e,S,p,j?j+m:m);else if(S in e)this.add(e,S,p||e[S],j?j+m:m,o,l);else if(S!=="parseTransform"){km(S,m);continue}F||(S in c?I.push(S,0,c[S]):typeof e[S]=="function"?I.push(S,2,e[S]()):I.push(S,1,p||e[S])),u.push(S)}}D&&A_(this)},render:function(e,n){if(n.tween._time||!Rm())for(var i=n._pt;i;)i.r(e,i.d),i=i._next;else n.styles.revert()},get:Ti,aliases:li,getSetter:function(e,n,i){var o=li[n];return o&&o.indexOf(",")<0&&(n=o),n in Ni&&n!==$n&&(e._gsap.x||Ti(e,"x"))?i&&Ex===i?n==="scale"?aP:oP:(Ex=i||{})&&(n==="scale"?lP:uP):e.style&&!_m(e.style[n])?iP:~n.indexOf("-")?sP:Mm(e,n)},core:{_removeProperty:ms,_getMatrix:Om}};Yn.utils.checkPrefix=aa;Yn.core.getStyleSaver=B_;(function(r,e,n,i){var o=Wn(r+","+e+","+n,function(l){Ni[l]=1});Wn(e,function(l){ur.units[l]="deg",$_[l]=1}),li[o[13]]=r+","+e,Wn(i,function(l){var u=l.split(":");li[u[1]]=o[u[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Wn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ur.units[r]="px"});Yn.registerPlugin(G_);var al=Yn.registerPlugin(G_)||Yn;al.core.Tween;function wP(){return typeof window>"u"?void 0:window.__lenis}function _P(r=!0){const e=wP();e?e.scrollTo(0,{immediate:r,force:!0}):window.scrollTo({top:0,behavior:"auto"})}function SP(){G.useEffect(()=>{al.registerPlugin(Fe);const r=window.matchMedia("(prefers-reduced-motion: reduce)");let e=null,n=null;const i=()=>{if(e||r.matches)return;e=new e5({autoRaf:!1,smoothWheel:!0,lerp:.1,anchors:!1});const u=e;window.__lenis=u,window.__kxLenis=u,u.on("scroll",Fe.update),n=c=>u.raf(c*1e3),al.ticker.add(n),al.ticker.lagSmoothing(0),Fe.refresh()},o=()=>{n&&al.ticker.remove(n),n=null,e&&e.destroy(),e=null,delete window.__lenis,delete window.__kxLenis},l=()=>{r.matches?o():i(),Fe.refresh()};return i(),r.addEventListener("change",l),()=>{r.removeEventListener("change",l),o()}},[])}const Mp={"#/":{view:"home",title:"ALPHA Plumbing & Service LLC · Family Owned Plumbing · Stephenville, TX"},"#/services":{view:"services",title:"Services · ALPHA Plumbing & Service · Stephenville, TX"},"#/about":{view:"about",title:"About · ALPHA Plumbing & Service · Stephenville, TX"},"#/work":{view:"work",title:"Our Work · ALPHA Plumbing & Service · Stephenville, TX"},"#/contact":{view:"contact",title:"Contact · ALPHA Plumbing & Service · Stephenville, TX"}};function Rx(){const r=window.location.hash||"#/";return Mp[r]?r:"#/"}function bP(){const[r,e]=G.useState(Rx);G.useEffect(()=>{const i=()=>{e(Rx()),_P(!0)};return window.addEventListener("hashchange",i),()=>window.removeEventListener("hashchange",i)},[]),G.useEffect(()=>{document.title=Mp[r].title;const i=window.setTimeout(()=>Fe.refresh(),400);return()=>window.clearTimeout(i)},[r]);const n=Mp[r].view;return y.jsxs("div",{className:"pp-root",children:[y.jsx(L4,{view:n}),y.jsxs("main",{children:[n==="home"&&y.jsxs(y.Fragment,{children:[y.jsx(ax,{}),y.jsx(lx,{}),y.jsx(Ch,{}),y.jsx(Ph,{}),y.jsx(ux,{}),y.jsx(fx,{}),y.jsx(jh,{}),y.jsx(Ga,{})]}),n==="services"&&y.jsxs(y.Fragment,{children:[y.jsx(Ch,{}),y.jsx(fx,{}),y.jsx(lx,{}),y.jsx(jh,{}),y.jsx(Ga,{})]}),n==="about"&&y.jsxs(y.Fragment,{children:[y.jsx(ax,{}),y.jsx(Ph,{}),y.jsx(Ga,{})]}),n==="work"&&y.jsxs(y.Fragment,{children:[y.jsx(ux,{}),y.jsx(Ch,{}),y.jsx(Ph,{}),y.jsx(Ga,{})]}),n==="contact"&&y.jsxs(y.Fragment,{children:[y.jsx(Ga,{}),y.jsx(jh,{})]})]},r),y.jsx(B4,{})]})}function kP(){return SP(),y.jsx(AE,{reducedMotion:"user",children:y.jsx(bP,{})})}US.createRoot(document.getElementById("root")).render(y.jsx(G.StrictMode,{children:y.jsx(kP,{})}));
