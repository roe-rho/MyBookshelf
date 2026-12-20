(function(){var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var ee=Array.isArray;function te(){}var C={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function w(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e,t){return w(e.type,t,e.props)}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ae(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var T=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?ae(``+e.key):t.toString(36)}function E(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(T,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=re(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(T,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=se(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(E(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function de(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,ue)}catch(e){ue(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function fe(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else de(fe.bind(null,e))}var pe={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=pe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=fe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ne.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return w(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ne.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return w(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=de,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,re());else{var t=n(l);t!==null&&T(x,t.startTime-e)}}}var S=!1,ee=-1,te=5,C=-1;function ne(){return g?!0:!(e.unstable_now()-C<te)}function w(){if(g=!1,S){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ee),ee=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ne());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&T(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?re():S=!1}}}var re;if(typeof y==`function`)re=function(){y(w)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=w,re=function(){ae.postMessage(null)}}else re=function(){_(w,0)};function T(t,n){ee=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ee),ee=-1):h=!0,T(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,re()))),r},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return l(e,t,null,n)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,S=null;function ee(e,t,n){return e===n||e===t&&(x=e,!0)}function te(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ne(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),T=Symbol.for(`react.fragment`),oe=Symbol.for(`react.strict_mode`),E=Symbol.for(`react.profiler`),se=Symbol.for(`react.consumer`),ce=Symbol.for(`react.context`),le=Symbol.for(`react.forward_ref`),ue=Symbol.for(`react.suspense`),de=Symbol.for(`react.suspense_list`),fe=Symbol.for(`react.memo`),pe=Symbol.for(`react.lazy`),me=Symbol.for(`react.activity`),he=Symbol.for(`react.legacy_hidden`),ge=Symbol.for(`react.memo_cache_sentinel`),_e=Symbol.for(`react.view_transition`),D=Symbol.for(`react.recoverable`),ve=Symbol.iterator;function ye(e){return typeof e!=`object`||!e?null:(e=ve&&e[ve]||e[`@@iterator`],typeof e==`function`?e:null)}var be=Symbol.for(`react.client.reference`);function xe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case T:return`Fragment`;case E:return`Profiler`;case oe:return`StrictMode`;case ue:return`Suspense`;case de:return`SuspenseList`;case me:return`Activity`;case _e:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ce:return e.displayName||`Context`;case se:return(e._context.displayName||`Context`)+`.Consumer`;case le:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case fe:return t=e.displayName||null,t===null?xe(e.type)||`Memo`:t;case pe:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}var Se=Array.isArray,O=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},Te=[],Ee=-1;function De(e){return{current:e}}function Oe(e){0>Ee||(e.current=Te[Ee],Te[Ee]=null,Ee--)}function ke(e,t){Ee++,Te[Ee]=e.current,e.current=t}var Ae=De(null),je=De(null),Me=De(null),Ne=De(null);function Pe(e,t){switch(ke(Me,t),ke(je,e),ke(Ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Oe(Ae),ke(Ae,e)}function Fe(){Oe(Ae),Oe(je),Oe(Me)}function Ie(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,ke(Ne,e)),t=Ae.current;var n=dp(t,e.type);t!==n&&(ke(je,e),ke(Ae,n))}function Le(e){je.current===e&&(Oe(Ae),Oe(je)),Ne.current===e&&(Oe(Ne),sh._currentValue=we)}var Re,ze;function k(e){if(Re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Re=t&&t[1]||``,ze=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Re+e+ze}var Be=!1;function Ve(e,t){if(!e||Be)return``;Be=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Be=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?k(n):``}function He(e,t){switch(e.tag){case 26:case 27:case 5:return k(e.type);case 16:return k(`Lazy`);case 13:return e.child!==t&&t!==null?k(`Suspense Fallback`):k(`Suspense`);case 19:return k(`SuspenseList`);case 0:case 15:return Ve(e.type,!1);case 11:return Ve(e.type.render,!1);case 1:return Ve(e.type,!0);case 31:return k(`Activity`);case 30:return k(`ViewTransition`);default:return``}}function Ue(e){try{var t=``,n=null;do t+=He(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var We=Object.prototype.hasOwnProperty,Ge=t.unstable_scheduleCallback,Ke=t.unstable_cancelCallback,qe=t.unstable_shouldYield,Je=t.unstable_requestPaint,Ye=t.unstable_now,Xe=t.unstable_getCurrentPriorityLevel,Ze=t.unstable_ImmediatePriority,Qe=t.unstable_UserBlockingPriority,$e=t.unstable_NormalPriority,et=t.unstable_LowPriority,tt=t.unstable_IdlePriority,nt=t.log,rt=t.unstable_setDisableYieldValue,it=null,at=null;function ot(e){if(typeof nt==`function`&&rt(e),at&&typeof at.setStrictMode==`function`)try{at.setStrictMode(it,e)}catch{}}var st=Math.clz32?Math.clz32:ut,ct=Math.log,lt=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(ct(e)/lt|0)|0}var A=256,j=262144,M=4194304;function N(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function P(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=N(n))):i=N(o):i=N(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=N(n))):i=N(o)):i=N(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function dt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function F(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-st(n),i=1<<r;t|=e[r],n&=~i}return t}function ft(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function pt(){var e=M;return M<<=1,!(M&62914560)&&(M=4194304),e}function I(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function mt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ht(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-st(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&gt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function gt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-st(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function L(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-st(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function _t(e,t){var n=t&-t;return n=n&42?1:R(n),(n&(e.suspendedLanes|t))===0?n:0}function R(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function vt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function yt(){var e=Ce.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function bt(e,t){var n=Ce.p;try{return Ce.p=e,t()}finally{Ce.p=n}}var xt=Math.random().toString(36).slice(2),St=`__reactFiber$`+xt,Ct=`__reactProps$`+xt,wt=`__reactContainer$`+xt,Tt=`__reactEvents$`+xt,Et=`__reactListeners$`+xt,Dt=`__reactHandles$`+xt,z=`__reactResources$`+xt,Ot=`__reactMarker$`+xt,kt=`__reactLoad$`+xt;function At(e){delete e[St],delete e[Ct],delete e[Et],delete e[Dt]}function jt(e){var t;if(t=e[St])return t;for(var n=e.parentNode;n;){if(t=n[wt]||n[St]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[St])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Mt(e){if(e=e[St]||e[wt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Nt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Pt(e){var t=e[z];return t||=e[z]={hoistableStyles:new Map,hoistableScripts:new Map}}function Ft(e){e[Ot]=!0}function It(e){e[kt]=void 0}var Lt=new Set,Rt={};function zt(e,t){Bt(e,t),Bt(e+`Capture`,t)}function Bt(e,t){for(Rt[e]=t,e=0;e<t.length;e++)Lt.add(t[e])}var Vt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ht={},Ut={};function Wt(e){return We.call(Ut,e)?!0:We.call(Ht,e)?!1:Vt.test(e)?Ut[e]=!0:(Ht[e]=!0,!1)}var Gt=!1;function Kt(){var e=Gt;return Gt=!1,e}function qt(e,t,n){if(Wt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Jt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Yt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Xt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Zt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Qt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function $t(e){if(!e._valueTracker){var t=Zt(e)?`checked`:`value`;e._valueTracker=Qt(e,t,``+e[t])}}function en(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Zt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var tn=/[\n"\\]/g;function nn(e){return e.replace(tn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function rn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Xt(t)):e.value!==``+Xt(t)&&(e.value=``+Xt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):B(e,Xt(n)):o===`number`&&e.value==t?B(e,Xt(e.value)):B(e,Xt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Xt(s):e.removeAttribute(`name`)}function an(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){$t(e);return}n=n==null?``:``+Xt(n),t=t==null?n:``+Xt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),$t(e)}function B(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function on(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Xt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function sn(e,t,n){t!=null&&(t=``+Xt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Xt(n)}function cn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Se(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=Xt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),$t(e)}function ln(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var un=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function dn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||un.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function fn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,Gt=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(dn(e,i,r),Gt=!0)}else for(var a in t)t.hasOwnProperty(a)&&dn(e,a,t[a])}function pn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var mn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),hn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gn(e){return hn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function _n(){}var vn=null;function yn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bn=null,xn=null;function Sn(e){var t=Mt(e);if(t&&(e=t.stateNode)){var n=e[Ct]||null;switch(e=t.stateNode,t.type){case`input`:if(rn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+nn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Ct]||null;if(!i)throw Error(s(90));rn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&en(r)}break;case`textarea`:sn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&on(e,!!n.multiple,t,!1)}}}var Cn=!1;function wn(e,t,n){if(Cn)return e(t,n);Cn=!0;try{return e(t)}finally{if(Cn=!1,(bn!==null||xn!==null)&&(Id(),bn&&(t=bn,e=xn,xn=bn=null,Sn(t),e)))for(t=0;t<e.length;t++)Sn(e[t])}}function Tn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ct]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var V=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,En=!1;if(V)try{var Dn={};Object.defineProperty(Dn,"passive",{get:function(){En=!0}}),window.addEventListener(`test`,Dn,Dn),window.removeEventListener(`test`,Dn,Dn)}catch{En=!1}var On=null,kn=null,An=null;function jn(){if(An)return An;var e,t=kn,n=t.length,r,i=`value`in On?On.value:On.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return An=i.slice(e,1<r?1-r:void 0)}function Mn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Nn(){return!0}function Pn(){return!1}function Fn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Nn:Pn,this.isPropagationStopped=Pn,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Nn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Nn)},persist:function(){},isPersistent:Nn}),t}var In={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ln=Fn(In),Rn=w({},In,{view:0,detail:0}),zn=Fn(Rn),Bn,Vn,Hn,H=w({},Rn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$n,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Hn&&(Hn&&e.type===`mousemove`?(Bn=e.screenX-Hn.screenX,Vn=e.screenY-Hn.screenY):Vn=Bn=0,Hn=e),Bn)},movementY:function(e){return`movementY`in e?e.movementY:Vn}}),Un=Fn(H),Wn=Fn(w({},H,{dataTransfer:0})),Gn=Fn(w({},Rn,{relatedTarget:0})),Kn=Fn(w({},In,{animationName:0,elapsedTime:0,pseudoElement:0})),qn=Fn(w({},In,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Jn=Fn(w({},In,{data:0})),Yn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Xn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Zn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Zn[e])?!!t[e]:!1}function $n(){return Qn}var er=Fn(w({},Rn,{key:function(e){if(e.key){var t=Yn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Mn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Xn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$n,charCode:function(e){return e.type===`keypress`?Mn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Mn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),tr=Fn(w({},H,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),nr=Fn(w({},In,{submitter:0})),rr=Fn(w({},Rn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$n})),ir=Fn(w({},In,{propertyName:0,elapsedTime:0,pseudoElement:0})),ar=Fn(w({},H,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),or=Fn(w({},In,{newState:0,oldState:0,source:0})),sr=[9,13,27,32],cr=V&&`CompositionEvent`in window,lr=null;V&&`documentMode`in document&&(lr=document.documentMode);var ur=V&&`TextEvent`in window&&!lr,dr=V&&(!cr||lr&&8<lr&&11>=lr),fr=` `,pr=!1;function mr(e,t){switch(e){case`keyup`:return sr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function hr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var gr=!1;function _r(e,t){switch(e){case`compositionend`:return hr(t);case`keypress`:return t.which===32?(pr=!0,fr):null;case`textInput`:return e=t.data,e===fr&&pr?null:e;default:return null}}function vr(e,t){if(gr)return e===`compositionend`||!cr&&mr(e,t)?(e=jn(),An=kn=On=null,gr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return dr&&t.locale!==`ko`?null:t.data;default:return null}}var yr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function br(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!yr[e.type]:t===`textarea`}function U(e,t,n,r){bn?xn?xn.push(r):xn=[r]:bn=r,t=qf(t,`onChange`),0<t.length&&(n=new Ln(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var xr=null,Sr=null;function Cr(e){zf(e,0)}function wr(e){if(en(Nt(e)))return e}function Tr(e,t){if(e===`change`)return t}var Er=!1;if(V){var Dr;if(V){var Or=`oninput`in document;if(!Or){var kr=document.createElement(`div`);kr.setAttribute(`oninput`,`return;`),Or=typeof kr.oninput==`function`}Dr=Or}else Dr=!1;Er=Dr&&(!document.documentMode||9<document.documentMode)}function Ar(){xr&&(xr.detachEvent(`onpropertychange`,jr),Sr=xr=null)}function jr(e){if(e.propertyName===`value`&&wr(Sr)){var t=[];U(t,Sr,e,yn(e)),wn(Cr,t)}}function Mr(e,t,n){e===`focusin`?(Ar(),xr=t,Sr=n,xr.attachEvent(`onpropertychange`,jr)):e===`focusout`&&Ar()}function Nr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return wr(Sr)}function Pr(e,t){if(e===`click`)return wr(t)}function Fr(e,t){if(e===`input`||e===`change`)return wr(t)}function Ir(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Lr=typeof Object.is==`function`?Object.is:Ir;function Rr(e,t){if(Lr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!We.call(t,i)||!Lr(e[i],t[i]))return!1}return!0}function zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Br(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vr(e,t){var n=Br(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Br(n)}}function Hr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ur(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=zr(e.document)}return t}function Wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Gr=V&&`documentMode`in document&&11>=document.documentMode,Kr=null,qr=null,Jr=null,Yr=!1;function Xr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Yr||Kr==null||Kr!==zr(r)||(r=Kr,`selectionStart`in r&&Wr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Jr&&Rr(Jr,r)||(Jr=r,r=qf(qr,`onSelect`),0<r.length&&(t=new Ln(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Kr)))}function Zr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Qr={animationend:Zr(`Animation`,`AnimationEnd`),animationiteration:Zr(`Animation`,`AnimationIteration`),animationstart:Zr(`Animation`,`AnimationStart`),transitionrun:Zr(`Transition`,`TransitionRun`),transitionstart:Zr(`Transition`,`TransitionStart`),transitioncancel:Zr(`Transition`,`TransitionCancel`),transitionend:Zr(`Transition`,`TransitionEnd`)},$r={},ei={};V&&(ei=document.createElement(`div`).style,`AnimationEvent`in window||(delete Qr.animationend.animation,delete Qr.animationiteration.animation,delete Qr.animationstart.animation),`TransitionEvent`in window||delete Qr.transitionend.transition);function ti(e){if($r[e])return $r[e];if(!Qr[e])return e;var t=Qr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ei)return $r[e]=t[n];return e}var ni=ti(`animationend`),ri=ti(`animationiteration`),ii=ti(`animationstart`),ai=ti(`transitionrun`),oi=ti(`transitionstart`),si=ti(`transitioncancel`),ci=ti(`transitionend`),li=new Map,ui=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ui.push(`scrollEnd`);function di(e,t){li.set(e,t),zt(t,[e])}var fi=0;function pi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_d.identifierPrefix;var n=fi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function mi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Td;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function hi(e,t){return e=mi(e),t=mi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var gi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},_i=[],vi=0,yi=0;function bi(){for(var e=vi,t=yi=vi=0;t<e;){var n=_i[t];_i[t++]=null;var r=_i[t];_i[t++]=null;var i=_i[t];_i[t++]=null;var a=_i[t];if(_i[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&wi(n,i,a)}}function xi(e,t,n,r){_i[vi++]=e,_i[vi++]=t,_i[vi++]=n,_i[vi++]=r,yi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Si(e,t,n,r){return xi(e,t,n,r),W(e)}function Ci(e,t){return xi(e,null,null,t),W(e)}function wi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-st(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function W(e){if(50<Ed)throw Ed=0,Dd=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ti={};function Ei(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Di(e,t,n,r){return new Ei(e,t,n,r)}function Oi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ki(e,t){var n=e.alternate;return n===null?(n=Di(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ai(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ji(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Oi(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,Ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case me:return e=Di(31,n,t,i),e.elementType=me,e.lanes=a,e;case T:return Mi(n.children,i,a,t);case oe:o=8,i|=24;break;case E:return e=Di(12,n,t,i|2),e.elementType=E,e.lanes=a,e;case ue:return e=Di(13,n,t,i),e.elementType=ue,e.lanes=a,e;case de:return e=Di(19,n,t,i),e.elementType=de,e.lanes=a,e;case he:case _e:return e=i|32,e=Di(30,n,t,e),e.elementType=_e,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ce:o=10;break e;case se:o=9;break e;case le:o=11;break e;case fe:o=14;break e;case pe:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Di(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Mi(e,t,n,r){return e=Di(7,e,r,t),e.lanes=n,e}function Ni(e,t,n){return e=Di(6,e,null,t),e.lanes=n,e}function Pi(e){var t=Di(18,null,null,0);return t.stateNode=e,t}function Fi(e,t,n){return t=Di(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ii=new WeakMap;function Li(e,t){if(typeof e==`object`&&e){var n=Ii.get(e);return n===void 0?(t={value:e,source:t,stack:Ue(t)},Ii.set(e,t),t):n}return{value:e,source:t,stack:Ue(t)}}var Ri=[],zi=0,Bi=null,Vi=0,Hi=[],Ui=0,Wi=null,Gi=1,Ki=``;function qi(e,t){Ri[zi++]=Vi,Ri[zi++]=Bi,Bi=e,Vi=t}function Ji(e,t,n){Hi[Ui++]=Gi,Hi[Ui++]=Ki,Hi[Ui++]=Wi,Wi=e;var r=Gi;e=Ki;var i=32-st(r)-1;r&=~(1<<i),n+=1;var a=32-st(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Gi=1<<32-st(t)+i|n<<i|r,Ki=a+e}else Gi=1<<a|n<<i|r,Ki=e}function Yi(e){e.return!==null&&(qi(e,1),Ji(e,1,0))}function Xi(e){for(;e===Bi;)Bi=Ri[--zi],Ri[zi]=null,Vi=Ri[--zi],Ri[zi]=null;for(;e===Wi;)Wi=Hi[--Ui],Hi[Ui]=null,Ki=Hi[--Ui],Hi[Ui]=null,Gi=Hi[--Ui],Hi[Ui]=null}function Zi(e,t){Hi[Ui++]=Gi,Hi[Ui++]=Ki,Hi[Ui++]=Wi,Gi=t.id,Ki=t.overflow,Wi=e}var Qi=null,$i=null,G=!1,ea=null,ta=!1,na=Error(s(519));function ra(e){throw la(Li(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),na}function ia(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[St]=e,t[Ct]=r,n){case`dialog`:Bf(`cancel`,t),Bf(`close`,t);break;case`iframe`:case`object`:case`embed`:Bf(`load`,t);break;case`video`:case`audio`:for(n=0;n<Lf.length;n++)Bf(Lf[n],t);break;case`source`:Bf(`error`,t);break;case`img`:case`image`:case`link`:Bf(`error`,t),Bf(`load`,t);break;case`details`:Bf(`toggle`,t);break;case`input`:Bf(`invalid`,t),an(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Bf(`invalid`,t);break;case`textarea`:Bf(`invalid`,t),cn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||$f(t.textContent,n)?(r.popover!=null&&(Bf(`beforetoggle`,t),Bf(`toggle`,t)),r.onScroll!=null&&Bf(`scroll`,t),r.onScrollEnd!=null&&Bf(`scrollend`,t),r.onClick!=null&&(t.onclick=_n),t=!0):t=!1,t||ra(e,!0)}function aa(e){for(Qi=e.return;Qi;)switch(Qi.tag){case 5:case 31:case 13:ta=!1;return;case 27:case 3:ta=!0;return;default:Qi=Qi.return}}function oa(e){if(e!==Qi)return!1;if(!G)return aa(e),G=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&$i&&ra(e),aa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));$i=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));$i=dm(e)}else t===27?(t=$i,Sp(e.type)?(e=um,um=null,$i=e):$i=t):$i=Qi?lm(e.stateNode.nextSibling):null;return!0}function sa(){$i=Qi=null,G=!1}function ca(){var e=ea;return e!==null&&(ld===null?ld=e:ld.push.apply(ld,e),ea=null),e}function la(e){ea===null?ea=[e]:ea.push(e)}var ua=De(null),da=null,fa=null;function pa(e,t,n){ke(ua,t._currentValue),t._currentValue=n}function ma(e){e._currentValue=ua.current,Oe(ua)}function ha(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ga(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),ha(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ha(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),ha(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function _a(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Lr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Ne.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&ga(t,e,n,r),t.flags|=262144,e!==null}function va(e){for(e=e.firstContext;e!==null;){if(!Lr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ya(e){da=e,fa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ba(e){return Sa(da,e)}function xa(e,t){return da===null&&ya(e),Sa(e,t)}function Sa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},fa===null){if(e===null)throw Error(s(308));fa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else fa=fa.next=t;return n}var Ca=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},wa=t.unstable_scheduleCallback,Ta=t.unstable_NormalPriority,Ea={$$typeof:ce,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Da(){return{controller:new Ca,data:new Map,refCount:0}}function Oa(e){e.refCount--,e.refCount===0&&wa(Ta,function(){e.controller.abort()})}function ka(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Aa=null;function ja(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ma=null,Na=0,Pa=0,Fa=null;function Ia(e,t){if(Ma===null){var n=Ma=[];Na=0,Pa=Mf(),Fa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Na++,t.then(La,La),t}function La(){if(--Na===0&&(Aa=null,Ma!==null)){Fa!==null&&(Fa.status=`fulfilled`);var e=Ma;Ma=null,Pa=0,Fa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ra(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var za=O.S;O.S=function(e,t){if(fd=Ye(),typeof t==`object`&&t&&typeof t.then==`function`&&Ia(e,t),Aa!==null)for(var n=vf;n!==null;)ka(n,Aa),n=n.next;if(n=e.types,n!==null){for(var r=vf;r!==null;)ka(r,n),r=r.next;if(Pa!==0){r=Aa,r===null&&(r=Aa=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}za!==null&&za(e,t)};var Ba=De(null);function Va(){var e=Ba.current;return e===null?qu.pooledCache:e}function Ha(e,t){t===null?ke(Ba,Ba.current):ke(Ba,t.pool)}function Ua(){var e=Va();return e===null?null:{parent:Ea._currentValue,pool:e}}var Wa=Error(s(460)),Ga=Error(s(474)),Ka=Error(s(542)),qa={then:function(){}};function Ja(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ya(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(_n,_n),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Qa(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(_n,_n);else{if(e=qu,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Qa(e),e}throw Xa=t,Wa}}function K(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Xa=e,Wa):e}}var Xa=null;function Za(){if(Xa===null)throw Error(s(459));var e=Xa;return Xa=null,e}function Qa(e){if(e===Wa||e===Ka)throw Error(s(483))}var $a=null,eo=0;function to(e){var t=eo;return eo+=1,$a===null&&($a=[]),Ya($a,e,t)}function no(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ro(e,t){throw t.$$typeof===re?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function io(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=ki(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ni(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===T?(e=d(e,t,n.props.children,r,n.key),no(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===pe&&K(a)===t.type)?(t=i(t,n.props),no(t,n),t.return=e,t):(t=ji(n.type,n.key,n.props,null,e.mode,r),no(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Fi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Mi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ni(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=ji(t.type,t.key,t.props,null,e.mode,n),no(n,t),n.return=e,n;case ae:return t=Fi(t,e.mode,n),t.return=e,t;case pe:return t=K(t),f(e,t,n)}if(Se(t)||ye(t))return t=Mi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,to(t),n);if(t.$$typeof===ce)return f(e,xa(e,t),n);ro(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case pe:return n=K(n),p(e,t,n,r)}if(Se(n)||ye(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,to(n),r);if(n.$$typeof===ce)return p(e,t,xa(e,n),r);ro(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case pe:return r=K(r),m(e,t,n,r,i)}if(Se(r)||ye(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,to(r),i);if(r.$$typeof===ce)return m(e,t,n,xa(t,r),i);ro(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),G&&qi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return G&&qi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),G&&qi(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),G&&qi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return G&&qi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),G&&qi(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===T&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case ie:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===T){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),no(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===pe&&K(l)===r.type){n(e,r.sibling),c=i(r,a.props),no(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===T?(c=Mi(a.props.children,e.mode,c,a.key),no(c,a),c.return=e,e=c):(c=ji(a.type,a.key,a.props,null,e.mode,c),no(c,a),c.return=e,e=c)}return o(e);case ae:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Fi(a,e.mode,c),c.return=e,e=c}return o(e);case pe:return a=K(a),_(e,r,a,c)}if(Se(a))return h(e,r,a,c);if(ye(a)){if(l=ye(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,to(a),c);if(a.$$typeof===ce)return _(e,r,xa(e,a),c);ro(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Ni(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{eo=0;var i=_(e,t,n,r);return $a=null,i}catch(t){if(t===Wa||t===Ka)throw t;var a=Di(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ao=io(!0),oo=io(!1),so=!1;function co(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function uo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function fo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Ku&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=W(e),wi(e,null,n),t}return xi(e,r,t,n),W(e)}function po(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,L(e,n)}}function mo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ho=!1;function go(){if(ho){var e=Fa;if(e!==null)throw e}}function _o(e,t,n,r){ho=!1;var i=e.updateQueue;so=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Yu&f)===f:(r&f)===f){f!==0&&f===Pa&&(ho=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=w({},d,f);break e;case 2:so=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),rd|=o,e.lanes=o,e.memoizedState=d}}function vo(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function yo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)vo(n[e],t)}var bo=De(null),xo=De(0);function So(e,t){e=td,ke(xo,e),ke(bo,t),td=e|t.baseLanes}function Co(){ke(xo,td),ke(bo,bo.current)}function q(){td=xo.current,Oe(bo),Oe(xo)}var wo=De(null),To=null;function Eo(e){var t=e.alternate;ke(Ao,Ao.current&1),ke(wo,e),To===null&&(t===null||bo.current!==null||t.memoizedState!==null)&&(To=e)}function J(e){ke(Ao,Ao.current),ke(wo,e),To===null&&(To=e)}function Do(e){e.tag===22?(ke(Ao,Ao.current),ke(wo,e),To===null&&(To=e)):Oo()}function Oo(){ke(Ao,Ao.current),ke(wo,wo.current)}function ko(e){Oe(wo),To===e&&(To=null),Oe(Ao)}var Ao=De(0);function jo(e,t){ke(wo,wo.current),ke(Ao,t)}function Mo(e){Oe(Ao),Oe(wo),To===e&&(To=null)}function No(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Po=0,Y=null,Fo=null,Io=null,X=!1,Lo=!1,Ro=!1,zo=0,Bo=0,Vo=null,Ho=0;function Uo(){throw Error(s(321))}function Wo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Lr(e[n],t[n]))return!1;return!0}function Go(e,t,n,r,i,a){return Po=a,Y=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?ac:oc,Ro=!1,a=n(r,i),Ro=!1,Lo&&(a=Z(t,n,r,i)),Ko(e),a}function Ko(e){O.H=ic;var t=Fo!==null&&Fo.next!==null;if(Po=0,Io=Fo=Y=null,X=!1,Bo=0,Vo=null,t)throw Error(s(300));e===null||Cc||(e=e.dependencies,e!==null&&va(e)&&(Cc=!0))}function Z(e,t,n,r){Y=e;var i=0;do{if(Lo&&(Vo=null),Bo=0,Lo=!1,25<=i)throw Error(s(301));if(i+=1,Io=Fo=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}O.H=sc,a=t(n,r)}while(Lo);return a}function qo(){var e=O.H,t=e.useState()[0];return t=typeof t.then==`function`?Q(t):t,e=e.useState()[0],(Fo===null?null:Fo.memoizedState)!==e&&(Y.flags|=1024),t}function Jo(){var e=zo!==0;return zo=0,e}function Yo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Xo(e){if(X){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}X=!1}Po=0,Io=Fo=Y=null,Lo=!1,Bo=zo=0,Vo=null}function Zo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Io===null?Y.memoizedState=Io=e:Io=Io.next=e,Io}function Qo(){if(Fo===null){var e=Y.alternate;e=e===null?null:e.memoizedState}else e=Fo.next;var t=Io===null?Y.memoizedState:Io.next;if(t!==null)Io=t,Fo=e;else{if(e===null)throw Y.alternate===null?Error(s(467)):Error(s(310));Fo=e,e={memoizedState:Fo.memoizedState,baseState:Fo.baseState,baseQueue:Fo.baseQueue,queue:Fo.queue,next:null},Io===null?Y.memoizedState=Io=e:Io=Io.next=e}return Io}function $o(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Q(e){var t=Bo;return Bo+=1,Vo===null&&(Vo=[]),e=Ya(Vo,e,t),t=Y,(Io===null?t.memoizedState:Io.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?ac:oc),e}function es(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Q(e);if(e.$$typeof===D)return;if(e.$$typeof===ce)return ba(e)}throw Error(s(438,String(e)))}function ts(e){var t=null,n=Y.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=Y.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=$o(),Y.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ge;return t.index++,n}function ns(e,t){return typeof t==`function`?t(e):t}function rs(e){return is(Qo(),Fo,e)}function is(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Po&f)===f:(Yu&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Pa&&(d=!0);else if((Po&p)===p){u=u.next,p===Pa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,Y.lanes|=p,rd|=p;f=u.action,Ro&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,Y.lanes|=f,rd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Lr(a,e.memoizedState)&&(Cc=!0,d&&(n=Fa,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function as(e){var t=Qo(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Lr(a,t.memoizedState)||(Cc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function os(e,t,n){var r=Y,i=Qo(),a=G;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Lr((Fo||i).memoizedState,n);if(o&&(i.memoizedState=n,Cc=!0),i=i.queue,As(ls.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||Io!==null&&!!(Io.memoizedState.tag&1),Ts(e?9:8,{destroy:void 0},cs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,qu===null)throw Error(s(349));a||Po&127||ss(r,t,n)}return n}function ss(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Y.updateQueue,t===null?(t=$o(),Y.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function cs(e,t,n,r){t.value=n,t.getSnapshot=r,us(t)&&ds(e)}function ls(e,t,n){return n(function(){us(t)&&ds(e)})}function us(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Lr(e,n)}catch{return!0}}function ds(e){var t=Ci(e,2);t!==null&&jd(t,e,2)}function fs(e){var t=Zo();if(typeof e==`function`){var n=e;if(e=n(),Ro){ot(!0);try{n()}finally{ot(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:e},t}function ps(e,t,n,r){return e.baseState=n,is(e,Fo,typeof r==`function`?r:ns)}function ms(e,t,n,r,i){if(tc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};O.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,$(t,a)):(a.next=n.next,t.pending=n.next=a)}}function $(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=O.T,o={};o.types=a===null?null:a.types,O.T=o;try{var s=n(i,r),c=O.S;c!==null&&c(o,s),hs(e,t,s)}catch(n){_s(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),O.T=a}}else try{a=n(i,r),hs(e,t,a)}catch(n){_s(e,t,n)}}function hs(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){gs(e,t,n)},function(n){return _s(e,t,n)}):gs(e,t,n)}function gs(e,t,n){t.status=`fulfilled`,t.value=n,vs(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,$(e,n)))}function _s(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,vs(t),t=t.next;while(t!==r)}e.action=null}function vs(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ys(e,t){return t}function bs(e,t){if(G){var n=qu.formState;if(n!==null){e:{var r=Y;if(G){if($i){t:{for(var i=$i,a=ta;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){$i=lm(i.nextSibling),r=i.data===`F!`;break e}}ra(r)}r=!1}r&&(t=n[0])}}return n=Zo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ys,lastRenderedState:t},n.queue=r,n=Qs.bind(null,Y,r),r.dispatch=n,r=fs(!1),a=ec.bind(null,Y,!1,r.queue),r=Zo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ms.bind(null,Y,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function xs(e){return Ss(Qo(),Fo,e)}function Ss(e,t,n){if(t=is(e,t,ys)[0],e=rs(ns)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Q(t)}catch(e){throw e===Wa?Ka:e}else r=t;t=Qo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(Y.flags|=2048,Ts(9,{destroy:void 0},Cs.bind(null,i,n),null)),[r,a,e]}function Cs(e,t){e.action=t}function ws(e){var t=Qo(),n=Fo;if(n!==null)return Ss(t,n,e);Qo(),t=t.memoizedState,n=Qo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ts(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=Y.updateQueue,t===null&&(t=$o(),Y.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Es(){return Qo().memoizedState}function Ds(e,t,n,r){var i=Zo();Y.flags|=e,i.memoizedState=Ts(1|t,{destroy:void 0},n,r===void 0?null:r)}function Os(e,t,n,r){var i=Qo();r=r===void 0?null:r;var a=i.memoizedState.inst;Fo!==null&&r!==null&&Wo(r,Fo.memoizedState.deps)?i.memoizedState=Ts(t,a,n,r):(Y.flags|=e,i.memoizedState=Ts(1|t,a,n,r))}function ks(e,t){Ds(8390656,8,e,t)}function As(e,t){Os(2048,8,e,t)}function js(e){Y.flags|=4;var t=Y.updateQueue;if(t===null)t=$o(),Y.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ms(e){var t=Qo().memoizedState;return js({ref:t,nextImpl:e}),function(){if(Ku&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Ns(e,t){return Os(4,2,e,t)}function Ps(e,t){return Os(4,4,e,t)}function Fs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Is(e,t,n){n=n==null?null:n.concat([e]),Os(4,4,Fs.bind(null,t,e),n)}function Ls(){}function Rs(e,t){var n=Qo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Wo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function zs(e,t){var n=Qo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Wo(t,r[1]))return r[0];if(r=e(),Ro){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r}function Bs(e,t,n){return n===void 0||Po&0x40000000&&!(Yu&261930)?e.memoizedState=t:(e.memoizedState=n,e=kd(),Y.lanes|=e,rd|=e,n)}function Vs(e,t,n,r){return Lr(n,t)?n:bo.current===null?!(Po&106)||Po&0x40000000&&!(Yu&261930)?(Cc=!0,e.memoizedState=n):(e=kd(),Y.lanes|=e,rd|=e,t):(e=Bs(e,n,r),Lr(e,t)||(Cc=!0),e)}function Hs(e,t,n,r,i){var a=Ce.p;Ce.p=a!==0&&8>a?a:8;var o=O.T,s={};s.types=o===null?null:o.types,O.T=s,ec(e,!1,t,n);try{var c=i(),l=O.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?$s(e,t,Ra(c,r),Od(e)):$s(e,t,r,Od(e))}catch(n){$s(e,t,{then:function(){},status:`rejected`,reason:n},Od())}finally{Ce.p=a,o!==null&&s.types!==null&&(o.types=s.types),O.T=o}}function Us(){}function Ws(e,t,n,r){if(e.tag!==5)throw Error(s(476));Hs(e,Gs(e).queue,t,we,n===null?Us:function(){return Ks(e),n(r)})}function Gs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:we},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ks(e){var t=Gs(e);t.next===null&&(t=e.alternate.memoizedState),$s(e,t.next.queue,{},Od())}function qs(){return ba(sh)}function Js(){return Qo().memoizedState}function Ys(){return Qo().memoizedState}function Xs(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Od();e=uo(n);var r=fo(t,e,n);r!==null&&(jd(r,t,n),po(r,t,n)),t={cache:Da()},e.payload=t;return}t=t.return}}function Zs(e,t,n){var r=Od();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},tc(e)?nc(t,n):(n=Si(e,t,n,r),n!==null&&(jd(n,e,r),rc(n,t,r)))}function Qs(e,t,n){$s(e,t,n,Od())}function $s(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(tc(e))nc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Lr(s,o))return xi(e,t,i,0),qu===null&&bi(),!1}catch{}if(n=Si(e,t,i,r),n!==null)return jd(n,e,r),rc(n,t,r),!0}return!1}function ec(e,t,n,r){if(r={lane:2,revertLane:Mf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},tc(e)){if(t)throw Error(s(479))}else t=Si(e,n,r,2),t!==null&&jd(t,e,2)}function tc(e){var t=e.alternate;return e===Y||t!==null&&t===Y}function nc(e,t){Lo=X=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function rc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,L(e,n)}}var ic={readContext:ba,use:es,useCallback:Uo,useContext:Uo,useEffect:Uo,useImperativeHandle:Uo,useLayoutEffect:Uo,useInsertionEffect:Uo,useMemo:Uo,useReducer:Uo,useRef:Uo,useState:Uo,useDebugValue:Uo,useDeferredValue:Uo,useTransition:Uo,useSyncExternalStore:Uo,useId:Uo,useHostTransitionStatus:Uo,useFormState:Uo,useActionState:Uo,useOptimistic:Uo,useMemoCache:Uo,useCacheRefresh:Uo,useEffectEvent:Uo},ac={readContext:ba,use:es,useCallback:function(e,t){return Zo().memoizedState=[e,t===void 0?null:t],e},useContext:ba,useEffect:ks,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Ds(4194308,4,Fs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ds(4194308,4,e,t)},useInsertionEffect:function(e,t){Ds(4,2,e,t)},useMemo:function(e,t){var n=Zo();t=t===void 0?null:t;var r=e();if(Ro){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Zo();if(n!==void 0){var i=n(t);if(Ro){ot(!0);try{n(t)}finally{ot(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Zs.bind(null,Y,e),[r.memoizedState,e]},useRef:function(e){var t=Zo();return e={current:e},t.memoizedState=e},useState:function(e){e=fs(e);var t=e.queue,n=Qs.bind(null,Y,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ls,useDeferredValue:function(e,t){return Bs(Zo(),e,t)},useTransition:function(){var e=fs(!1);return e=Hs.bind(null,Y,e.queue,!0,!1),Zo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=Y,i=Zo();if(G){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),qu===null)throw Error(s(349));Yu&127||ss(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,ks(ls.bind(null,r,a,e),[e]),r.flags|=2048,Ts(9,{destroy:void 0},cs.bind(null,r,a,n,t),null),n},useId:function(){var e=Zo(),t=qu.identifierPrefix;if(G){var n=Ki,r=Gi;n=(r&~(1<<32-st(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=zo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Ho++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:qs,useFormState:bs,useActionState:bs,useOptimistic:function(e){var t=Zo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ec.bind(null,Y,!0,n),n.dispatch=t,[e,t]},useMemoCache:ts,useCacheRefresh:function(){return Zo().memoizedState=Xs.bind(null,Y)},useEffectEvent:function(e){var t=Zo(),n={impl:e};return t.memoizedState=n,function(){if(Ku&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},oc={readContext:ba,use:es,useCallback:Rs,useContext:ba,useEffect:As,useImperativeHandle:Is,useInsertionEffect:Ns,useLayoutEffect:Ps,useMemo:zs,useReducer:rs,useRef:Es,useState:function(){return rs(ns)},useDebugValue:Ls,useDeferredValue:function(e,t){return Vs(Qo(),Fo.memoizedState,e,t)},useTransition:function(){var e=rs(ns)[0],t=Qo().memoizedState;return[typeof e==`boolean`?e:Q(e),t]},useSyncExternalStore:os,useId:Js,useHostTransitionStatus:qs,useFormState:xs,useActionState:xs,useOptimistic:function(e,t){return ps(Qo(),Fo,e,t)},useMemoCache:ts,useCacheRefresh:Ys,useEffectEvent:Ms},sc={readContext:ba,use:es,useCallback:Rs,useContext:ba,useEffect:As,useImperativeHandle:Is,useInsertionEffect:Ns,useLayoutEffect:Ps,useMemo:zs,useReducer:as,useRef:Es,useState:function(){return as(ns)},useDebugValue:Ls,useDeferredValue:function(e,t){var n=Qo();return Fo===null?Bs(n,e,t):Vs(n,Fo.memoizedState,e,t)},useTransition:function(){var e=as(ns)[0],t=Qo().memoizedState;return[typeof e==`boolean`?e:Q(e),t]},useSyncExternalStore:os,useId:Js,useHostTransitionStatus:qs,useFormState:ws,useActionState:ws,useOptimistic:function(e,t){var n=Qo();return Fo===null?(n.baseState=e,[e,n.queue.dispatch]):ps(n,Fo,e,t)},useMemoCache:ts,useCacheRefresh:Ys,useEffectEvent:Ms};function cc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var lc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Od(),i=uo(r);i.payload=t,n!=null&&(i.callback=n),t=fo(e,i,r),t!==null&&(jd(t,e,r),po(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Od(),i=uo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=fo(e,i,r),t!==null&&(jd(t,e,r),po(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Od(),r=uo(n);r.tag=2,t!=null&&(r.callback=t),t=fo(e,r,n),t!==null&&(jd(t,e,n),po(t,e,n))}};function uc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Rr(n,r)||!Rr(i,a):!0}function dc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&lc.enqueueReplaceState(t,t.state,null)}function fc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=w({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function pc(e){gi(e)}function mc(e){console.error(e)}function hc(e){gi(e)}function gc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function _c(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function vc(e,t,n){return n=uo(n),n.tag=3,n.payload={element:null},n.callback=function(){gc(e,t)},n}function yc(e){return e=uo(e),e.tag=3,e}function bc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){_c(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){_c(t,n,r),typeof i!=`function`&&(hd===null?hd=new Set([this]):hd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function xc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&_a(t,n,i,!0),n=wo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return To===null?Ud():n.alternate===null&&nd===0&&(nd=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===qa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),ff(e,r,i)),!1;case 22:return n.flags|=65536,r===qa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),ff(e,r,i)),!1}throw Error(s(435,n.tag))}return ff(e,r,i),Ud(),!1}if(G)return t=wo.current,t===null?(r!==na&&(t=Error(s(423),{cause:r}),la(Li(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Li(r,n),i=vc(e.stateNode,r,i),mo(e,i),nd!==4&&(nd=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==na&&(e=Error(s(422),{cause:r}),la(Li(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Li(a,n),cd===null?cd=[a]:cd.push(a),nd!==4&&(nd=2),t===null)return!0;r=Li(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=vc(n.stateNode,r,e),mo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(hd===null||!hd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=yc(i),bc(i,e,n,r),mo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Sc=Error(s(461)),Cc=!1;function wc(e,t,n,r){t.child=e===null?oo(t,null,n,r):ao(t,e.child,n,r)}function Tc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ya(t),r=Go(e,t,n,o,a,i),s=Jo(),e!==null&&!Cc?(Yo(e,t,i),$c(e,t,i)):(G&&s&&Yi(t),t.flags|=1,wc(e,t,r,i),t.child)}function Ec(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Oi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Dc(e,t,a,r,i)):(e=ji(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!el(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Rr:n,n(o,r)&&e.ref===t.ref)return $c(e,t,i)}return t.flags|=1,e=ki(a,r),e.ref=t.ref,e.return=t,t.child=e}function Dc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Rr(a,r)&&e.ref===t.ref){if(Cc=!1,t.pendingProps=r=a,el(e,i))e.flags&131072&&(Cc=!0);else return t.lanes=e.lanes,$c(e,t,i)}}return Fc(e,t,n,r,i)}function Oc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Ac(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ha(t,a===null?null:a.cachePool),a===null?Co():So(t,a),Do(t);else return r=t.lanes=536870912,Ac(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ha(t,null),Co(),Oo()):(Ha(t,a.cachePool),So(t,a),Oo(),t.memoizedState=null);return wc(e,t,i,n),t.child}function kc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Ac(e,t,n,r,i){var a=Va();return a=a===null?null:{parent:Ea._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ha(t,null),Co(),Do(t),e!==null&&_a(e,t,r,!0),t.childLanes=i,null}function jc(e,t){return t=Wc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Mc(e,t,n){return ao(t,e.child,null,n),e=jc(t,t.pendingProps),e.flags|=2,ko(t),t.memoizedState=null,e}function Nc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(G){if(r.mode===`hidden`)return e=jc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},kc(null,e);if(J(t),(e=$i)?(e=am(e,ta),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Wi===null?null:{id:Gi,overflow:Ki},retryLane:536870912,hydrationErrors:null},n=Pi(e),n.return=t,t.child=n,Qi=t,$i=null)):e=null,e===null)throw ra(t);return t.lanes=536870912,null}return jc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(J(t),i){if(t.flags&256)t.flags&=-257,t=Mc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Cc||_a(e,t,n,!1),i=(n&e.childLanes)!==0,Cc||i){if(bo.current===null){if(r=qu,r!==null&&(o=_t(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Ci(e,o),jd(r,e,o),Sc;Ud()}t=Mc(e,t,n)}else e=a.treeContext,$i=lm(o.nextSibling),Qi=t,G=!0,ea=null,ta=!1,e!==null&&Zi(t,e),t=jc(t,r),t.flags|=0x8001000;return t}return e=ki(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Pc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Fc(e,t,n,r,i){return ya(t),n=Go(e,t,n,r,void 0,i),r=Jo(),e!==null&&!Cc?(Yo(e,t,i),$c(e,t,i)):(G&&r&&Yi(t),t.flags|=1,wc(e,t,n,i),t.child)}function Ic(e,t,n,r,i,a){return ya(t),t.updateQueue=null,n=Z(t,r,n,i),Ko(e),r=Jo(),e!==null&&!Cc?(Yo(e,t,a),$c(e,t,a)):(G&&r&&Yi(t),t.flags|=1,wc(e,t,n,a),t.child)}function Lc(e,t,n,r,i){if(ya(t),t.stateNode===null){var a=Ti,o=n.contextType;typeof o==`object`&&o&&(a=ba(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=lc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},co(t),o=n.contextType,a.context=typeof o==`object`&&o?ba(o):Ti,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(cc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&lc.enqueueReplaceState(a,a.state,null),_o(t,r,a,i),go(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=fc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ti,typeof u==`object`&&u&&(o=ba(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&dc(t,a,r,o),so=!1;var f=t.memoizedState;a.state=f,_o(t,r,a,i),go(),l=t.memoizedState,s||f!==l||so?(typeof d==`function`&&(cc(t,n,d,r),l=t.memoizedState),(c=so||uc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,lo(e,t),o=t.memoizedProps,u=fc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ti,typeof l==`object`&&l&&(c=ba(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&dc(t,a,r,c),so=!1,f=t.memoizedState,a.state=f,_o(t,r,a,i),go();var p=t.memoizedState;o!==d||f!==p||so||e!==null&&e.dependencies!==null&&va(e.dependencies)?(typeof s==`function`&&(cc(t,n,s,r),p=t.memoizedState),(u=so||uc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&va(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Pc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ao(t,e.child,null,i),t.child=ao(t,null,n,i)):wc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=$c(e,t,i),e}function Rc(e,t,n,r){return sa(),t.flags|=256,wc(e,t,n,r),t.child}var zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Bc(e){return{baseLanes:e,cachePool:Ua()}}function Vc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=od),e}function Hc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ao.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(G){if(i?Eo(t):Oo(),(e=$i)?(e=am(e,ta),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Wi===null?null:{id:Gi,overflow:Ki},retryLane:536870912,hydrationErrors:null},n=Pi(e),n.return=t,t.child=n,Qi=t,$i=null)):e=null,e===null)throw ra(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Oo(),i=t.mode,a=Wc({mode:`hidden`,children:a},i),r=Mi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Bc(n),r.childLanes=Vc(e,o,n),t.memoizedState=zc,kc(null,r)):(Eo(t),Uc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return Kc(e,t,a,o,r,c,s,n)}return i?(Oo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=ki(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Mi(i,a,n,null),i.flags|=2):i=ki(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,kc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Bc(n):(a=i.cachePool,a===null?a=Ua():(s=Ea._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Vc(e,o,n),t.memoizedState=zc,kc(e.child,r)):(Eo(t),n=e.child,e=n.sibling,n=ki(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Uc(e,t){return t=Wc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Wc(e,t){return e=Di(22,e,null,t),e.lanes=0,e}function Gc(e,t,n){return ao(t,e.child,null,n),e=Uc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Kc(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Eo(t),t.flags&=-257,Gc(e,t,c)):t.memoizedState===null?(Oo(),a=i.fallback,o=t.mode,i=Wc({mode:`visible`,children:i.children},o),a=Mi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,ao(t,e.child,null,c),i=t.child,i.memoizedState=Bc(c),i.childLanes=Vc(e,r,c),t.memoizedState=zc,kc(null,i)):(Oo(),t.child=e.child,t.flags|=128,null);if(Eo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,la({value:i,source:null,stack:null})),Gc(e,t,c)}if(Cc||_a(e,t,c,!1),r=(c&e.childLanes)!==0,Cc||r){if(bo.current!==null)return Gc(e,t,c);if(r=qu,r!==null&&(i=_t(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Ci(e,i),jd(r,e,i),Sc;return om(a)||Ud(),Gc(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,$i=lm(a.nextSibling),Qi=t,G=!0,ea=null,ta=!1,e!==null&&Zi(t,e),t=Uc(t,i.children),t.flags|=0x8001000,t)}function qc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ha(e.return,t,n)}function Jc(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&No(n)===null&&(t=e),e=e.sibling}return t}function Yc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Xc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Zc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ao.current;if(t.flags&128)return jo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,jo(t,o),i===`backwards`&&e!==null?(Xc(e),wc(e,t,r,n),Xc(e)):wc(e,t,r,n),r=G?Vi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&qc(e,n,t);else if(e.tag===19)qc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=Jc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Xc(t)),Yc(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&No(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Yc(t,!0,n,null,a,r);break;case`together`:Yc(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=Jc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Yc(t,!1,i,n,a,r)}return t.child}function Qc(e,t,n){var r=t.pendingProps;return pa(t,t.type,r.value),wc(e,t,r.children,n),t.child}function $c(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),rd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(_a(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=ki(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ki(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function el(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&va(e)))}function tl(e,t,n){switch(t.tag){case 3:Pe(t,t.stateNode.containerInfo),pa(t,Ea,e.memoizedState.cache),sa();break;case 27:case 5:Ie(t);break;case 4:Pe(t,t.stateNode.containerInfo);break;case 10:pa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,J(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Eo(t),t.flags|=128,null;r=_a(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Hc(e,t,n):(Eo(t),e=$c(e,t,n),e===null?null:e.sibling)}Eo(t);break;case 19:if(t.flags&128)return Zc(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(_a(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Zc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),jo(t,Ao.current),r)break;return null;case 22:return t.lanes=0,Oc(e,t,n,t.pendingProps);case 24:pa(t,Ea,e.memoizedState.cache)}return $c(e,t,n)}function nl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Cc=!0;else{if(!el(e,n)&&!(t.flags&128))return Cc=!1,tl(e,t,n);Cc=!!(e.flags&131072)}}else Cc=!1,G&&t.flags&1048576&&Ji(t,Vi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=K(t.elementType),t.type=e,typeof e==`function`)Oi(e)?(r=fc(e,r),t.tag=1,t=Lc(null,t,e,r,n)):(t.tag=0,t=Fc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===le){t.tag=11,t=Tc(null,t,e,r,n);break e}if(i===fe){t.tag=14,t=Ec(null,t,e,r,n);break e}if(i===ce){t.tag=10,t.type=e,t=Qc(null,t,n);break e}}throw t=xe(e)||e,Error(s(306,t,``))}}return t;case 0:return Fc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=fc(r,t.pendingProps),Lc(e,t,r,i,n);case 3:e:{if(Pe(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,lo(e,t),_o(t,r,null,n);var o=t.memoizedState;if(r=o.cache,pa(t,Ea,r),r!==a.cache&&ga(t,[Ea],n,!0),go(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Rc(e,t,r,n);break e}if(r!==i){i=Li(Error(s(424)),t),la(i),t=Rc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,$i=lm(e.firstChild),Qi=t,G=!0,ea=null,ta=!0,n=oo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(sa(),r===i){t=$c(e,t,n);break e}wc(e,t,r,n)}t=t.child}return t;case 26:return Pc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:G||(t.stateNode=fp(t.type,t.pendingProps,Me.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ie(t),e===null&&G&&(r=t.stateNode=hm(t.type,t.pendingProps,Me.current),Qi=t,ta=!0,i=$i,Sp(t.type)?(um=i,$i=lm(r.firstChild)):$i=i),wc(e,t,t.pendingProps.children,n),Pc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&G&&((i=r=$i)&&(r=rm(r,t.type,t.pendingProps,ta),r===null?i=!1:(t.stateNode=r,Qi=t,$i=lm(r.firstChild),ta=!1,i=!0)),i||ra(t)),Ie(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=Go(e,t,qo,null,null,n),sh._currentValue=i),Pc(e,t),wc(e,t,r,n),t.child;case 6:return e===null&&G&&((e=n=$i)&&(n=im(n,t.pendingProps,ta),n===null?e=!1:(t.stateNode=n,Qi=t,$i=null,e=!0)),e||ra(t)),null;case 13:return Hc(e,t,n);case 4:return Pe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ao(t,null,r,n):wc(e,t,r,n),t.child;case 11:return Tc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Pc(e,t),wc(e,t,r,n),t.child;case 8:case 12:return wc(e,t,t.pendingProps.children,n),t.child;case 10:return Qc(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ya(t),i=ba(i),r=r(i),t.flags|=1,wc(e,t,r,n),t.child;case 14:return Ec(e,t,t.type,t.pendingProps,n);case 15:return Dc(e,t,t.type,t.pendingProps,n);case 19:return Zc(e,t,n);case 31:return Nc(e,t,n);case 22:return Oc(e,t,n,t.pendingProps);case 24:return ya(t),r=ba(Ea),e===null?(i=Va(),i===null&&(i=qu,a=Da(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},co(t),pa(t,Ea,i)):((e.lanes&n)!==0&&(lo(e,t),_o(t,null,null,n),go()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,pa(t,Ea,r),r!==i.cache&&ga(t,[Ea],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),pa(t,Ea,r))),wc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:G&&Yi(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Pc(e,t),wc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function rl(e){e.flags|=4}function il(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Bd())e.flags|=8192;else throw Xa=qa,Ga}}else e.flags&=-16777217}function al(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Bd())e.flags|=8192;else throw Xa=qa,Ga}}function ol(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:pt(),e.lanes|=t,sd|=t)}function sl(e,t){if(!G)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function cl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function ll(e,t,n){var r=t.pendingProps;switch(Xi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return cl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ma(Ea),Fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(oa(t)?rl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ca())),cl(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(rl(t),a===null?(cl(t),il(t,i,null,r,n)):(cl(t),al(t,a))):a?a===e.memoizedState?(cl(t),t.flags&=-16777217):(rl(t),cl(t),al(t,a)):(e=e.memoizedProps,e!==r&&rl(t),cl(t),il(t,i,e,r,n)),null;case 27:if(Le(t),n=Me.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&rl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return cl(t),t.subtreeFlags&=-33554433,null}e=Ae.current,oa(t)?ia(t,e):(e=hm(i,r,n),t.stateNode=e,rl(t))}return cl(t),t.subtreeFlags&=-33554433,null;case 5:if(Le(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&rl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return cl(t),t.subtreeFlags&=-33554433,null}if(a=Ae.current,oa(t))ia(t,a);else{var o=lp(Me.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[St]=t,a[Ct]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&rl(t)}}return cl(t),t.subtreeFlags&=-33554433,il(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&rl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Me.current,oa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=Qi,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[St]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||$f(e.nodeValue,n)),e||ra(t,!0)}else e=lp(e).createTextNode(r),e[St]=t,t.stateNode=e}return cl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=oa(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[St]=t}else sa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;cl(t),e=!1}else n=ca(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ko(t),t):(ko(t),null);if(t.flags&128)throw Error(s(558))}return cl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=oa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[St]=t}else sa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;cl(t),i=!1}else i=ca(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(ko(t),t):(ko(t),null)}return ko(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ol(t,t.updateQueue),cl(t),null);case 4:return Fe(),e===null&&Uf(t.stateNode.containerInfo),t.flags|=67108864,cl(t),null;case 10:return ma(t.type),cl(t),null;case 19:if(Mo(t),r=t.memoizedState,r===null)return cl(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)sl(r,!1);else{if(nd!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=No(e),a!==null){for(t.flags|=128,sl(r,!1),e=a.updateQueue,t.updateQueue=e,ol(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ai(n,e),n=n.sibling;return jo(t,Ao.current&1|2),G&&qi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ye()>pd&&(t.flags|=128,i=!0,sl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=No(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,ol(t,e),sl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!G)return cl(t),null}else 2*Ye()-r.renderingStartTime>pd&&n!==536870912&&(t.flags|=128,i=!0,sl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ye(),e.sibling=null,a=Ao.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||G?jo(t,a):(n=a,ke(wo,t),ke(Ao,n),To===null&&(To=t)),G&&qi(t,r.treeForkCount),e}return cl(t),null;case 22:case 23:return ko(t),q(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(cl(t),t.subtreeFlags&6&&(t.flags|=8192)):cl(t),n=t.updateQueue,n!==null&&ol(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Oe(Ba),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ma(Ea),cl(t),null;case 25:return null;case 30:return t.flags|=33554432,cl(t),null}throw Error(s(156,t.tag))}function ul(e,t){switch(Xi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ma(Ea),Fe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Le(t),null;case 31:if(t.memoizedState!==null){if(ko(t),t.alternate===null)throw Error(s(340));sa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ko(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));sa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Mo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fe(),null;case 10:return ma(t.type),null;case 22:case 23:return ko(t),q(),e!==null&&Oe(Ba),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ma(Ea),null;default:return null}}function dl(e,t){switch(Xi(t),t.tag){case 3:ma(Ea),Fe();break;case 26:case 27:case 5:Le(t);break;case 4:Fe();break;case 31:t.memoizedState!==null&&ko(t);break;case 13:ko(t);break;case 19:Mo(t);break;case 10:ma(t.type);break;case 22:case 23:ko(t),q(),e!==null&&Oe(Ba);break;case 24:ma(Ea)}}function fl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){df(t,t.return,e)}}function pl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){df(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){df(t,t.return,e)}}function ml(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{yo(t,n)}catch(t){df(e,e.return,t)}}}function hl(e,t,n){n.props=fc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){df(e,t,n)}}function gl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=pi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){df(e,t,n)}}function _l(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){df(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){df(e,t,n)}else n.current=null}}function vl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function yl(e){for(var t=e.return;t!==null&&(Sl(t)&&em(e.stateNode,t.stateNode),!xl(t));)t=t.return}function bl(e){for(var t=e.return;t!==null&&(Sl(t)&&tm(e.stateNode,t.stateNode),!xl(t));)t=t.return}function xl(e){return e.tag===5||e.tag===3||e.tag===27}function Sl(e){return e&&e.tag===7&&e.stateNode!==null}function Cl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){df(e,e.return,t)}}function wl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Ct]=t}catch(t){df(e,e.return,t)}}function Tl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function El(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Tl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Dl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=_n)),vl(e,r),Gt=!0;else if(i!==4&&(i===27&&(vl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Dl(e,t,n,r),e=e.sibling;e!==null;)Dl(e,t,n,r),e=e.sibling}function Ol(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),vl(e,r),Gt=!0;else if(i!==4&&(i===27&&(vl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ol(e,t,n,r),e=e.sibling;e!==null;)Ol(e,t,n,r),e=e.sibling}function kl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[St]=e,t[Ct]=n}catch(t){df(e,e.return,t)}}var Al=!1,jl=null;function Ml(e){(e.tag===30||e.subtreeFlags&33554432)&&(Al=!0)}var Nl=null;function Pl(){var e=Nl;return Nl=null,e}var Fl=0;function Il(e,t,n,r,i){return Fl=0,Ll(e.child,t,n,r,i)}function Ll(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Al=!0,Tp(o,Fl===0?t:t+`_`+Fl,n),Fl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Ll(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Rl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Rl(e.child,t),e=e.sibling}function zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=hi(t.default,t.share),t!==`none`&&(Il(e,n,t,null,!1)||Rl(e.child,!1))}e=e.sibling}}function Bl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=pi(r,n),a=hi(r.default,n.paired?r.share:r.enter);a===`none`?zl(e):Il(e,i,a,null,!1)?(zl(e),n.paired||t||Ad(e,r.onEnter)):Rl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Bl(e,t),e=e.sibling;else zl(e)}function Vl(e){if(jl!==null&&jl.size!==0){var t=jl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=hi(n.default,n.share);if(a!==`none`&&(Il(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Ad(e,n.onShare)):Rl(e.child,!1)),t.delete(r),t.size===0)break}}}Vl(e)}e=e.sibling}}}function Hl(e){if(e.tag===30){var t=e.memoizedProps,n=pi(t,e.stateNode),r=jl===null?void 0:jl.get(n),i=hi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Il(e,n,i,null,!1)?r===void 0?Ad(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,jl.delete(n),Ad(e,t.onShare)):Rl(e.child,!1)),jl!==null&&Vl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Hl(e),e=e.sibling;else jl!==null&&Vl(e)}function Ul(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=pi(t,e.stateNode);t=hi(t.default,t.update),e.flags&=-5,t!==`none`&&Il(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ul(e);e=e.sibling}}function Wl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Rl(e.child,!1))}Wl(e)}e=e.sibling}}function Gl(e){if(e.tag===30)e.stateNode.paired=null,Rl(e.child,!1),Wl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Gl(e),e=e.sibling;else Wl(e)}function Kl(e){for(e=e.child;e!==null;)e.tag===30?Rl(e.child,!1):e.subtreeFlags&33554432&&Kl(e),e=e.sibling}function ql(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Fl<a.length){var l=a[Fl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Fl===0?n:n+`_`+Fl,i),s&&e.flags&4||(Nl===null&&(Nl=[]),Nl.push(c,Fl===0?r:r+`_`+Fl,t.memoizedProps)),Fl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:ql(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function Jl(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=pi(n,r),a=hi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Fl=0,i=ql(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Ad(e,n.onUpdate))}else e.subtreeFlags&33554432&&Jl(e,t);e=e.sibling}}var Yl=!1,Xl=!1,Zl=!1,Ql=!1,$l=typeof WeakSet==`function`?WeakSet:Set,eu=null,tu=!1,nu=!1,ru=!1,iu=!1;function au(e,t,n){if(e=e.containerInfo,sp=gh,e=Ur(e),Wr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,eu=t,t=n?9270:1024;eu!==null;){if(e=eu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Hl(r[a]);if(e.alternate===null&&e.flags&2)n&&Ml(e),ou(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Hl(r),ou(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ml(e),ou(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,eu=r):(n&&Ul(e),ou(n))}}jl=null}function ou(e){for(;eu!==null;){var t=eu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=fc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){df(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=pi(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=hi(i.default,i.update),i!==`none`&&Il(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,eu=r;break}eu=t.return}}function su(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Du(e,n),r&4&&fl(5,n);break;case 1:if(Du(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){df(n,n.return,e)}else{var i=fc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){df(n,n.return,e)}}}r&64&&ml(n),r&512&&gl(n,n.return);break;case 3:if(Du(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{yo(e,t)}catch(e){df(n,n.return,e)}}break;case 27:t===null&&r&4&&kl(n);case 26:case 5:Du(e,n),t===null&&r&4&&Cl(n),r&512&&gl(n,n.return);break;case 12:Du(e,n);break;case 31:Du(e,n),r&4&&gu(e,n);break;case 13:Du(e,n),r&4&&_u(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=hf.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||Yl,!r){var a=t!==null&&t.memoizedState!==null||Xl;t=Yl,i=Xl,Yl=r,(Xl=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ku(e,n,r)):Du(e,n),Yl=t,Xl=i}break;case 30:Du(e,n),r&512&&gl(n,n.return);break;case 7:r&512&&gl(n,n.return);default:Du(e,n)}}function cu(e,t){for(e=e.child;e!==null;)lu(e,t),e=e.sibling}function lu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){df(e,e.return,t)}uu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,Gt=!0}catch(t){df(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){df(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&cu(e,t);break;default:cu(e,t)}}function uu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:lu(n,r);break e;case 22:n.memoizedState===null&&uu(n,r);break e;default:uu(n,r)}}e=e.sibling}}function du(e){var t=e.alternate;t!==null&&(e.alternate=null,du(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&At(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var fu=null,pu=!1;function mu(e,t,n){for(n=n.child;n!==null;)hu(e,t,n),n=n.sibling}function hu(e,t,n){if(at&&typeof at.onCommitFiberUnmount==`function`)try{at.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:Xl||_l(n,t),mu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Xl&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Xl||_l(n,t),bl(n);var r=fu,i=pu;Sp(n.type)&&(fu=n.stateNode,pu=!1),mu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),fu=r,pu=i;break;case 5:Xl||_l(n,t),bl(n);case 6:if(n.tag===6&&bl(n),r=fu,i=pu,fu=null,mu(e,t,n),fu=r,pu=i,fu!==null){if(pu)try{(fu.nodeType===9?fu.body:fu.nodeName===`HTML`?fu.ownerDocument.body:fu).removeChild(n.stateNode),Gt=!0}catch(e){df(n,t,e)}else try{fu.removeChild(n.stateNode),Gt=!0}catch(e){df(n,t,e)}}break;case 18:fu!==null&&(pu?(e=fu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(fu,n.stateNode));break;case 4:r=fu,i=pu,fu=n.stateNode.containerInfo,pu=!0,mu(e,t,n),fu=r,pu=i;break;case 0:case 11:case 14:case 15:pl(2,n,t),Xl||pl(4,n,t),mu(e,t,n);break;case 1:Xl||(_l(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&hl(n,t,r)),mu(e,t,n);break;case 21:mu(e,t,n);break;case 22:Xl=(r=Xl)||n.memoizedState!==null,mu(e,t,n),Xl=r;break;case 30:_l(n,t),mu(e,t,n);break;case 7:Xl||_l(n,t),mu(e,t,n);break;default:mu(e,t,n)}}function gu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){df(t,t.return,e)}}}function _u(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){df(t,t.return,e)}}function vu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new $l),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new $l),t;default:throw Error(s(435,e.tag))}}function yu(e,t){var n=vu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=gf.bind(null,e,t);t.then(r,r)}})}function bu(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){fu=l.stateNode,pu=!1;break e}break;case 5:fu=l.stateNode,pu=!1;break e;case 3:case 4:fu=l.stateNode.containerInfo,pu=!0;break e}l=l.return}if(fu===null)throw Error(s(160));hu(o,c,a),fu=null,pu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Su(t,e,n),t=t.sibling}var xu=null;function Su(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}bu(t,e,n),Cu(e),i&4&&(pl(3,e,e.return),fl(3,e),pl(5,e,e.return));break;case 1:bu(t,e,n),Cu(e),i&512&&(Xl||r===null||_l(r,r.return)),i&64&&Yl&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=xu,bu(t,e,n),Cu(e),i&512&&(Xl||r===null||_l(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(Yl)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Ot]||r[St]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[St]=e,Ft(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[St]=e,Ft(r),t=r}e.stateNode=t}}else Yl||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&wl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||Xl||t.parentNode.removeChild(t)):i.count--,n===null?Yl||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:bu(t,e,n),Cu(e),i&512&&(Xl||r===null||_l(r,r.return)),r!==null&&i&4&&wl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=Zl,Zl=!1,bu(t,e,n),Zl=a,Cu(e),i&512&&(Xl||r===null||_l(r,r.return)),e.flags&32){t=e.stateNode;try{ln(t,``),Gt=!0}catch(t){df(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,wl(e,t,r===null?t:r.memoizedProps)),i&1024&&(Ql=!0);break;case 6:if(bu(t,e,n),Cu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Gt=!0}catch(t){df(e,e.return,t)}}break;case 3:if(Gt=!1,Wm=null,a=xu,xu=bm(t.containerInfo),bu(t,e,n),xu=a,Cu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){df(e,e.return,t)}Ql&&(Ql=!1,wu(e)),Gt=!1;break;case 4:i=Zl,Zl=Yl,r=Kt(),a=xu,xu=bm(e.stateNode.containerInfo),bu(t,e,n),Cu(e),xu=a,Gt&&nu&&(ru=!0),Gt=r,Zl=i;break;case 12:bu(t,e,n),Cu(e);break;case 31:bu(t,e,n),Cu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,yu(e,t)));break;case 13:bu(t,e,n),Cu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(dd=Ye()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,yu(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=Yl,l=Xl,u=Zl;Yl=c||a,Zl=u||a,Xl=l||o,bu(t,e,n),Xl=l,Zl=u,Yl=c,Cu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||Yl||Xl||(t=o||Xl,n=Yl,r=Xl,Yl=a||Yl,Xl=t,Ou(e,2),Yl=n,Xl=r),!a&&Zl||cu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,yu(e,n))));break;case 19:bu(t,e,n),Cu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,yu(e,t)));break;case 30:i&512&&(Xl||r===null||_l(r,r.return)),i=Kt(),a=nu,o=(n&335544064)===n,c=e.memoizedProps,nu=o&&hi(c.default,c.update)!==`none`,bu(t,e,n),Cu(e),o&&r!==null&&Gt&&(e.flags|=4),nu=a,Gt=i;break;case 21:break;case 7:i&512&&(Xl||r===null||_l(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:bu(t,e,n),Cu(e)}}function Cu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Tl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Sl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(xl(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Ol(e,El(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(ln(l,``),n.flags&=-33),Ol(e,El(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;Dl(e,El(e),u,o);break;default:throw Error(s(161))}}catch(t){df(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function wu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;wu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Tu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Eu(t,e),t=t.sibling;else Jl(t,!1)}function Eu(e,t){var n=e.alternate;if(n===null)Bl(e,!1);else switch(e.tag){case 3:if(iu=tu=!1,Pl(),Tu(t,e),!tu&&!ru){if(e=Nl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),iu=!0}Nl=null;break;case 5:Tu(t,e);break;case 4:r=tu,tu=!1,Tu(t,e),tu&&(ru=!0),tu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Tu(t,e):Bl(e,!1));break;case 30:r=tu,i=Pl(),tu=!1,Tu(t,e),tu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=pi(a,o),o=pi(n.memoizedProps,o);var s=hi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Fl=0,t=ql(e,n,t,o,s,a,!0),Fl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Ad(e,e.memoizedProps.onUpdate),Nl=i):i!==null&&(i.push.apply(i,Nl),Nl=i),tu=e.flags&32?!0:r;break;default:Tu(t,e)}}function Du(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)su(e,t.alternate,t),t=t.sibling}function Ou(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:pl(4,n,n.return),Ou(n,r);break;case 1:_l(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&hl(n,n.return,i),Ou(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:_l(n,n.return),n.tag!==5&&n.tag!==27||bl(n),Ou(n,r);break;case 6:bl(n);break;case 26:_l(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Xl||i.parentNode.removeChild(i),Ou(n,r);break;case 22:n.memoizedState===null&&Ou(n,r);break;case 30:_l(n,n.return),Ou(n,r);break;case 7:_l(n,n.return);default:Ou(n,r)}e=e.sibling}}function ku(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ku(i,a,n),fl(4,a);break;case 1:if(ku(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){df(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)vo(l[i],c)}catch(e){df(r,r.return,e)}}s&&o&64&&ml(a),gl(a,a.return);break;case 27:n&2&&kl(a);case 5:a.tag!==5&&a.tag!==27||yl(a),ku(i,a,n),s&&r===null&&o&4&&Cl(a),gl(a,a.return);break;case 6:yl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||Yl||Km(bm(c.ownerDocument),a.type,c),ku(i,a,n),s&&r===null&&o&4&&Cl(a),gl(a,a.return);break;case 12:ku(i,a,n);break;case 31:ku(i,a,n),s&&o&4&&gu(i,a);break;case 13:ku(i,a,n),s&&o&4&&_u(i,a);break;case 22:a.memoizedState===null&&ku(i,a,n),gl(a,a.return);break;case 30:ku(i,a,n),gl(a,a.return);break;case 7:gl(a,a.return);default:ku(i,a,n)}t=t.sibling}}function Au(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Oa(n))}function ju(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Oa(e))}function Mu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Nu(e,t,n,r),t=t.sibling;else i&&Kl(t)}function Nu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Gl(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Mu(e,t,n,r),a&2048&&fl(9,t);break;case 1:Mu(e,t,n,r);break;case 3:Mu(e,t,n,r),i&&iu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Oa(a)));break;case 12:if(a&2048){Mu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){df(t,t.return,e)}}else Mu(e,t,n,r);break;case 31:case 13:Mu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&Gl(t),o._visibility&2?Mu(e,t,n,r):(o._visibility|=2,Pu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&Gl(s),o._visibility&2?Mu(e,t,n,r):Fu(e,t)),a&2048&&Au(s,t);break;case 24:Mu(e,t,n,r),a&2048&&ju(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Rl(a.child,!0),Rl(t.child,!0))),Mu(e,t,n,r);break;default:Mu(e,t,n,r)}}function Pu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Pu(a,o,s,c,i),fl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Pu(a,o,s,c,i)):u._visibility&2?Pu(a,o,s,c,i):Fu(a,o),i&&l&2048&&Au(o.alternate,o);break;case 24:Pu(a,o,s,c,i),i&&l&2048&&ju(o.alternate,o);break;default:Pu(a,o,s,c,i)}t=t.sibling}}function Fu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Fu(n,r),i&2048&&Au(r.alternate,r);break;case 24:Fu(n,r),i&2048&&ju(r.alternate,r);break;default:Fu(n,r)}t=t.sibling}}var Iu=8192;function Lu(e,t,n){if(e.subtreeFlags&Iu)for(e=e.child;e!==null;)Ru(e,t,n),e=e.sibling}function Ru(e,t,n){switch(e.tag){case 26:Lu(e,t,n),e.flags&Iu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,xu,e.memoizedState,e.memoizedProps));break;case 5:Lu(e,t,n),e.flags&Iu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=xu;xu=bm(e.stateNode.containerInfo),Lu(e,t,n),xu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Iu,Iu=16777216,Lu(e,t,n),Iu=r):Lu(e,t,n));break;case 30:if((e.flags&Iu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,jl===null&&(jl=new Map),jl.set(r,i)}Lu(e,t,n);break;default:Lu(e,t,n)}}function zu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Bu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];eu=r,Uu(r,e)}zu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Vu(e),e=e.sibling}function Vu(e){switch(e.tag){case 0:case 11:case 15:Bu(e),e.flags&2048&&pl(9,e,e.return);break;case 3:case 12:Bu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Hu(e)):Bu(e);break;default:Bu(e)}}function Hu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];eu=r,Uu(r,e)}zu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:pl(8,t,t.return),Hu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Hu(t));break;default:Hu(t)}e=e.sibling}}function Uu(e,t){for(;eu!==null;){var n=eu;switch(n.tag){case 0:case 11:case 15:pl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Oa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,eu=r;else for(n=e;eu!==null;){r=eu;var i=r.sibling,a=r.return;if(du(r),r===n){eu=null;break}if(i!==null){i.return=a,eu=i;break}eu=a}}}var Wu={getCacheForType:function(e){var t=ba(Ea),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ba(Ea).controller.signal}},Gu=typeof WeakMap==`function`?WeakMap:Map,Ku=0,qu=null,Ju=null,Yu=0,Xu=0,Zu=null,Qu=!1,$u=!1,ed=!1,td=0,nd=0,rd=0,id=0,ad=0,od=0,sd=0,cd=null,ld=null,ud=!1,dd=0,fd=0,pd=1/0,md=null,hd=null,gd=0,_d=null,vd=null,yd=0,bd=0,xd=null,Sd=null,Cd=null,wd=null,Td=null,Ed=0,Dd=null;function Od(){return Ku&2&&Yu!==0?Yu&-Yu:O.T===null?yt():Mf()}function kd(){if(od===0){if(!(Yu&536870912)||G){var e=j;j<<=1,!(j&3932160)&&(j=262144),od=e}else od=536870912}return e=wo.current,e!==null&&(e.flags|=32),od}function Ad(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(pi(e.memoizedProps,n))),wd===null&&(wd=[]),wd.push(t.bind(null,r))}}function jd(e,t,n){(e===qu&&(Xu===2||Xu===9)||e.cancelPendingCommit!==null)&&(Rd(e,0),Fd(e,Yu,od,!1)),mt(e,n),Ku&2&&e===qu||(e===qu&&(!(Ku&2)&&(id|=n),nd===4&&Fd(e,Yu,od,!1)),wf(e))}function Md(e,t,n){if(Ku&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||dt(e,t),i=r?Kd(e,t):Wd(e,t,!0),a=r;do{if(i===0){$u&&!r&&Fd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Pd(n))i=Wd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=cd;var l=c.current.memoizedState.isDehydrated;if(l&&(Rd(c,o).flags|=256),o=Wd(c,o,!1),o!==2&&o!==6){if(ed&&!l){c.errorRecoveryDisabledLanes|=a,id|=a,i=4;break e}a=ld,ld=i,a!==null&&(ld===null?ld=a:ld.push.apply(ld,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Rd(e,0),Fd(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Fd(r,t,od,!Qu);break e;case 2:ld=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=dd+300-Ye(),10<i)){if(Fd(r,t,od,!Qu),P(r,0,!0)!==0)break e;yd=t,r.timeoutHandle=gp(Nd.bind(null,r,n,ld,md,ud,t,od,id,sd,Qu,a,`Throttled`,-0,0),i);break e}Nd(r,n,ld,md,ud,t,od,id,sd,Qu,a,null,-0,0)}break}}while(1);wf(e)}function Nd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:_n},jl=null,Ru(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?dd-Ye():(a&4194048)===a?fd-Ye():0,m=eh(d,m),m!==null)?(yd=a,e.cancelPendingCommit=m($d.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Fd(e,a,o,!l)):$d(e,t,a,n,r,i,o,s,c,l,u,d)}function Pd(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Lr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Fd(e,t,n,r){t=F(e,t),t&=~ad,t&=~id,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-st(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&gt(e,n,t)}function Id(){return Ku&6?!0:(Tf(0,!1),!1)}function Ld(){if(Ju!==null){if(Xu===0)var e=Ju.return;else e=Ju,fa=da=null,Xo(e),$a=null,eo=0,e=Ju;for(;e!==null;)dl(e.alternate,e),e=e.return;Ju=null}}function Rd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),yd=0,Ld(),qu=e,Ju=n=ki(e.current,null),Yu=t,Xu=0,Zu=null,Qu=!1,$u=dt(e,t),ed=!1,sd=od=ad=id=rd=nd=0,ld=cd=null,ud=!1,td=F(e,t),bi(),n}function zd(e,t){Y=null,O.H=ic,t===Wa||t===Ka?(t=Za(),Xu=3):t===Ga?(t=Za(),Xu=4):Xu=t===Sc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Zu=t,Ju===null&&(nd=1,gc(e,Li(t,e.current)))}function Bd(){var e=wo.current;return e===null?!0:(Yu&4194048)===Yu?To===null:(Yu&62914560)===Yu||Yu&536870912?e===To:!1}function Vd(){var e=O.H;return O.H=ic,e===null?ic:e}function Hd(){var e=O.A;return O.A=Wu,e}function Ud(){nd=4,Qu||(Yu&4194048)!==Yu&&wo.current!==null||($u=!0),!(rd&0x7ffffff)&&!(id&0x7ffffff)||qu===null||Fd(qu,Yu,od,!1)}function Wd(e,t,n){var r=Ku;Ku|=2;var i=Vd(),a=Hd();(qu!==e||Yu!==t)&&(md=null,Rd(e,t)),t=!1;var o=nd;e:do try{if(Xu!==0&&Ju!==null){var s=Ju,c=Zu;switch(Xu){case 8:Ld(),o=6;break e;case 3:case 2:case 9:case 6:wo.current===null&&(t=!0);var l=Xu;if(Xu=0,Zu=null,Xd(e,s,c,l),n&&$u){o=0;break e}break;default:l=Xu,Xu=0,Zu=null,Xd(e,s,c,l)}}Gd(),o=nd;break}catch(t){zd(e,t)}while(1);return t&&e.shellSuspendCounter++,fa=da=null,Ku=r,O.H=i,O.A=a,Ju===null&&(qu=null,Yu=0,bi()),o}function Gd(){for(;Ju!==null;)Jd(Ju)}function Kd(e,t){var n=Ku;Ku|=2;var r=Vd(),i=Hd();qu!==e||Yu!==t?(md=null,pd=Ye()+500,Rd(e,t)):$u=dt(e,t);e:do try{if(Xu!==0&&Ju!==null){t=Ju;var a=Zu;t:switch(Xu){case 1:Xu=0,Zu=null,Xd(e,t,a,1);break;case 2:case 9:if(Ja(a)){Xu=0,Zu=null,Yd(t);break}t=function(){Xu!==2&&Xu!==9||qu!==e||(Xu=7),wf(e)},a.then(t,t);break e;case 3:Xu=7;break e;case 4:Xu=5;break e;case 7:Ja(a)?(Xu=0,Zu=null,Yd(t)):(Xu=0,Zu=null,Xd(e,t,a,7));break;case 5:var o=null;switch(Ju.tag){case 26:o=Ju.memoizedState;case 5:case 27:var c=Ju;if(o?Ym(o):c.stateNode.complete){Xu=0,Zu=null;var l=c.sibling;if(l!==null)Ju=l;else{var u=c.return;u===null?Ju=null:(Ju=u,Zd(u))}break t}}Xu=0,Zu=null,Xd(e,t,a,5);break;case 6:Xu=0,Zu=null,Xd(e,t,a,6);break;case 8:Ld(),nd=6;break e;default:throw Error(s(462))}}qd();break}catch(t){zd(e,t)}while(1);return fa=da=null,O.H=r,O.A=i,Ku=n,Ju===null?(qu=null,Yu=0,bi(),nd):0}function qd(){for(;Ju!==null&&!qe();)Jd(Ju)}function Jd(e){var t=nl(e.alternate,e,td);e.memoizedProps=e.pendingProps,t===null?Zd(e):Ju=t}function Yd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Ic(n,t,t.pendingProps,t.type,void 0,Yu);break;case 11:t=Ic(n,t,t.pendingProps,t.type.render,t.ref,Yu);break;case 5:Xo(t);var r=t;r===Qi&&(G?(aa(r),r.tag===5&&r.stateNode!=null&&($i=r.stateNode)):(aa(r),G=!0));default:dl(n,t),t=Ju=Ai(t,td),t=nl(n,t,td)}e.memoizedProps=e.pendingProps,t===null?Zd(e):Ju=t}function Xd(e,t,n,r){fa=da=null,Xo(t),$a=null,eo=0;var i=t.return;try{if(xc(e,i,t,n,Yu)){nd=1,gc(e,Li(n,e.current)),Ju=null;return}}catch(t){if(i!==null)throw Ju=i,t;nd=1,gc(e,Li(n,e.current)),Ju=null;return}t.flags&32768?(G||r===1?e=!0:$u||Yu&536870912?e=!1:(Qu=e=!0,(r===2||r===9||r===3||r===6)&&(r=wo.current,r!==null&&r.tag===13&&(r.flags|=16384))),Qd(t,e)):Zd(t)}function Zd(e){var t=e;do{if(t.flags&32768){Qd(t,Qu);return}e=t.return;var n=ll(t.alternate,t,td);if(n!==null){Ju=n;return}if(t=t.sibling,t!==null){Ju=t;return}Ju=t=e}while(t!==null);nd===0&&(nd=5)}function Qd(e,t){do{var n=ul(e.alternate,e);if(n!==null){n.flags&=32767,Ju=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Ju=e;return}Ju=e=n}while(e!==null);nd=6,Ju=null}function $d(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do cf();while(gd!==0);if(Ku&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===qu&&(Ju=qu=null,Yu=0),vd=t,_d=e,yd=n,xd=i,Sd=r,ef(e,t,n,o,c,l,f)}}function ef(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(bd=s,s|=yi,ht(e,n,s,r,i,a),wd=null,(n&335544064)===n?(Td=ja(e),r=10262):(Td=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,_f($e,function(){return lf(),null})):(e.callbackNode=null,e.callbackPriority=0),Al=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=O.T,O.T=null,i=Ce.p,Ce.p=2,a=Ku,Ku|=4;try{au(e,t,n)}finally{Ku=a,Ce.p=i,O.T=r}}gd=1,Al?Cd=Mp(o,e.containerInfo,Td,rf,af,nf,of,lf,tf,null,null):(rf(),af(),of())}function tf(e){gd!==0&&(0,_d.onRecoverableError)(e,{componentStack:null})}function nf(){gd===3&&(gd=0,Eu(vd,_d),gd=4)}function rf(){if(gd===1){gd=0;var e=_d,t=vd,n=yd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=O.T,O.T=null;var i=Ce.p;Ce.p=2;var a=Ku;Ku|=4;try{nu=ru=!1,Su(t,e,n),n=cp;var o=Ur(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Hr(s.ownerDocument.documentElement,s)){if(c!==null&&Wr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Vr(s,h),v=Vr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{Ku=a,Ce.p=i,O.T=r}}e.current=t,gd=2}}function af(){if(gd===2){gd=0;var e=_d,t=vd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=O.T,O.T=null;var r=Ce.p;Ce.p=2;var i=Ku;Ku|=4;try{su(e,t.alternate,t)}finally{Ku=i,Ce.p=r,O.T=n}}gd=3}}function of(){if(gd===4||gd===3){gd=0;var e=Cd;Cd=null,Je();var t=_d,n=vd,r=yd,i=Sd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?gd=5:(gd=0,vd=_d=null,sf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(hd=null),vt(r),n=n.stateNode,at&&typeof at.onCommitFiberRoot==`function`)try{at.onCommitFiberRoot(it,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=O.T,a=Ce.p,Ce.p=2,O.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{O.T=n,Ce.p=a}}if(i=wd,o=Td,Td=null,i!==null&&(wd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);yd&3&&cf(),wf(t),a=t.pendingLanes,r&261930&&a&42?t===Dd?Ed++:(Ed=0,Dd=t):(Ed=0,Dd=null),Tf(0,!1)}}function sf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Oa(t)))}function cf(){return Cd!==null&&(Cd.skipTransition(),Cd=null),rf(),af(),of(),lf()}function lf(){if(gd!==5)return!1;var e=_d,t=bd;bd=0;var n=vt(yd),r=O.T,i=Ce.p;try{Ce.p=32>n?32:n,O.T=null,n=xd,xd=null;var a=_d,o=yd;if(gd=0,vd=_d=null,yd=0,Ku&6)throw Error(s(331));var c=Ku;if(Ku|=4,Vu(a.current),Nu(a,a.current,o,n),Ku=c,Tf(0,!1),at&&typeof at.onPostCommitFiberRoot==`function`)try{at.onPostCommitFiberRoot(it,a)}catch{}return!0}finally{Ce.p=i,O.T=r,sf(e,t)}}function uf(e,t,n){t=Li(n,t),t=vc(e.stateNode,t,2),e=fo(e,t,2),e!==null&&(mt(e,2),wf(e))}function df(e,t,n){if(e.tag===3)uf(e,e,n);else for(;t!==null;){if(t.tag===3){uf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(hd===null||!hd.has(r))){e=Li(n,e),n=yc(2),r=fo(t,n,2),r!==null&&(bc(n,r,t,e),mt(r,2),wf(r));break}}t=t.return}}function ff(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Gu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ed=!0,i.add(n),e=pf.bind(null,e,t,n),t.then(e,e))}function pf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,qu===e&&(Yu&n)===n&&(nd===4||nd===3&&(Yu&62914560)===Yu&&300>Ye()-dd?Ku&2?ad|=n:Rd(e,0):ad|=n,sd===Yu&&(sd=0)),wf(e)}function mf(e,t){t===0&&(t=pt()),e=Ci(e,t),e!==null&&(mt(e,t),wf(e))}function hf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),mf(e,n)}function gf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),mf(e,n)}function _f(e,t){return Ge(e,t)}var vf=null,yf=null,bf=!1,xf=!1,Sf=!1,Cf=0;function wf(e){e!==yf&&e.next===null&&(yf===null?vf=yf=e:yf=yf.next=e),xf=!0,bf||(bf=!0,jf())}function Tf(e,t){if(!Sf&&xf){Sf=!0;do for(var n=!1,r=vf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-st(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Af(r,a))}else a=Yu,a=P(r,r===qu?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||dt(r,a)||(n=!0,Af(r,a))}r=r.next}while(n);Sf=!1}}function Ef(){Df()}function Df(){xf=bf=!1;var e=0;Cf!==0&&hp()&&(e=Cf);for(var t=Ye(),n=null,r=vf;r!==null;){var i=r.next,a=Of(r,t);a===0?(r.next=null,n===null?vf=i:n.next=i,i===null&&(yf=n)):(n=r,(e!==0||a&3)&&(xf=!0)),r=i}gd!==0&&gd!==5||Tf(e,!1),Cf!==0&&(Cf=0)}function Of(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-st(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ft(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=qu,n=Yu,n=P(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Xu===2||Xu===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ke(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||dt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ke(r),vt(n)){case 2:case 8:n=Qe;break;case 32:n=$e;break;case 268435456:n=tt;break;default:n=$e}return r=kf.bind(null,e),n=Ge(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ke(r),e.callbackPriority=2,e.callbackNode=null,2}function kf(e,t){if(gd!==0&&gd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(cf()&&e.callbackNode!==n)return null;var r=Yu;return r=P(e,e===qu?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Md(e,r,t),Of(e,Ye()),e.callbackNode!=null&&e.callbackNode===n?kf.bind(null,e):null)}function Af(e,t){if(cf())return null;Md(e,t,!0)}function jf(){bp(function(){Ku&6?Ge(Ze,Ef):Df()})}function Mf(){if(Cf===0){var e=Pa;e===0&&(e=A,A<<=1,!(A&261888)&&(A=256)),Cf=e}return Cf}function Nf(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:gn(e)}function Pf(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Nf((i[Ct]||null).action),o=r.submitter;o&&(t=(t=o[Ct]||null)?Nf(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Ln(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Cf!==0){var e=new FormData(i,o);Ws(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Ws(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Ff=0;Ff<ui.length;Ff++){var If=ui[Ff];di(If.toLowerCase(),`on`+(If[0].toUpperCase()+If.slice(1)))}di(ni,`onAnimationEnd`),di(ri,`onAnimationIteration`),di(ii,`onAnimationStart`),di(`dblclick`,`onDoubleClick`),di(`focusin`,`onFocus`),di(`focusout`,`onBlur`),di(ai,`onTransitionRun`),di(oi,`onTransitionStart`),di(si,`onTransitionCancel`),di(ci,`onTransitionEnd`),Bt(`onMouseEnter`,[`mouseout`,`mouseover`]),Bt(`onMouseLeave`,[`mouseout`,`mouseover`]),Bt(`onPointerEnter`,[`pointerout`,`pointerover`]),Bt(`onPointerLeave`,[`pointerout`,`pointerover`]),zt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),zt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),zt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),zt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),zt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),zt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Lf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Rf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Lf));function zf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){gi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){gi(e)}i.currentTarget=null,a=c}}}}function Bf(e,t){var n=t[Tt];n===void 0&&(n=t[Tt]=new Set);var r=e+`__bubble`;n.has(r)||(Wf(t,e,2,!1),n.add(r))}function Vf(e,t,n){var r=0;t&&(r|=4),Wf(n,e,r,t)}var Hf=`_reactListening`+Math.random().toString(36).slice(2);function Uf(e){if(!e[Hf]){e[Hf]=!0,Lt.forEach(function(t){t!==`selectionchange`&&(Rf.has(t)||Vf(t,!1,e),Vf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hf]||(t[Hf]=!0,Vf(`selectionchange`,!1,t))}}function Wf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!En||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Gf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=jt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}wn(function(){var r=a,i=yn(n),o=[];e:{var s=li.get(e);if(s!==void 0){var c=Ln,u=e;switch(e){case`keypress`:if(Mn(n)===0)break e;case`keydown`:case`keyup`:c=er;break;case`focusin`:u=`focus`,c=Gn;break;case`focusout`:u=`blur`,c=Gn;break;case`beforeblur`:case`afterblur`:c=Gn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Un;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Wn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=rr;break;case ni:case ri:case ii:c=Kn;break;case ci:c=ir;break;case`scroll`:case`scrollend`:c=zn;break;case`wheel`:c=ar;break;case`copy`:case`cut`:case`paste`:c=qn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=tr;break;case`submit`:c=nr;break;case`toggle`:case`beforetoggle`:c=or}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Tn(m,p),g!=null&&d.push(Kf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==vn&&(u=n.relatedTarget||n.fromElement)&&(jt(u)||u[wt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?jt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Un,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=tr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Nt(s),h=c==null?u:Nt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,jt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?ne(s,c,Jf):null,s!==null&&Yf(o,u,s,d,!1),c!==null&&f!==null&&Yf(o,f,c,d,!0)))}e:{if(s=r?Nt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Tr;else if(br(s)){if(Er)_=Fr;else{_=Nr;var v=Mr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&pn(r.elementType)&&(_=Tr):_=Pr;if(_&&=_(e,r)){U(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Nt(r):window,e){case`focusin`:(br(v)||v.contentEditable===`true`)&&(Kr=v,qr=r,Jr=null);break;case`focusout`:Jr=qr=Kr=null;break;case`mousedown`:Yr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Yr=!1,Xr(o,n,i);break;case`selectionchange`:if(Gr)break;case`keydown`:case`keyup`:Xr(o,n,i)}var y;if(cr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else gr?mr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(dr&&n.locale!==`ko`&&(gr||b!==`onCompositionStart`?b===`onCompositionEnd`&&gr&&(y=jn()):(On=i,kn=`value`in On?On.value:On.textContent,gr=!0)),v=qf(r,b),0<v.length&&(b=new Jn(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=hr(n),y!==null&&(b.data=y)))),(y=ur?_r(e,n):vr(e,n))&&(b=qf(r,`onBeforeInput`),0<b.length&&(v=new Jn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),Pf(o,e,r,n,i)}zf(o,t)})}function Kf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Tn(e,n),i!=null&&r.unshift(Kf(e,i,a)),i=Tn(e,t),i!=null&&r.push(Kf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Jf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Yf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Tn(n,a),l!=null&&o.unshift(Kf(n,l,c))):i||(l=Tn(n,a),l!=null&&o.push(Kf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Xf=/\r\n?/g,Zf=/\u0000|\uFFFD/g;function Qf(e){return(typeof e==`string`?e:``+e).replace(Xf,`
`).replace(Zf,``)}function $f(e,t){return t=Qf(t),Qf(e)===t}function ep(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ln(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ln(e,``+r);else return;break;case`className`:Jt(e,`class`,r);break;case`tabIndex`:Jt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Jt(e,n,r);break;case`style`:fn(e,r,a);return;case`data`:if(t!==`object`){Jt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=gn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&ep(e,t,`name`,i.name,i,null),ep(e,t,`formEncType`,i.formEncType,i,null),ep(e,t,`formMethod`,i.formMethod,i,null),ep(e,t,`formTarget`,i.formTarget,i,null)):(ep(e,t,`encType`,i.encType,i,null),ep(e,t,`method`,i.method,i,null),ep(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=gn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=_n);return;case`onScroll`:r!=null&&Bf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Bf(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=gn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Bf(`beforetoggle`,e),Bf(`toggle`,e),qt(e,`popover`,r);break;case`xlinkActuate`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Yt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Yt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Yt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:qt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=mn.get(n)||n,qt(e,n,r);else return}Gt=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:fn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ln(e,r);else if(typeof r==`number`||typeof r==`bigint`)ln(e,``+r);else return;break;case`onScroll`:r!=null&&Bf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Bf(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=_n);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Rt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Ct]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}Gt=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):qt(e,n,r)}return}Gt=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Bf(`error`,e),Bf(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:ep(e,t,a,o,n,null)}}i&&ep(e,t,`srcSet`,n.srcSet,n,null),r&&ep(e,t,`src`,n.src,n,null);return;case`input`:Bf(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:ep(e,t,r,d,n,null)}}an(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Bf(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:ep(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&on(e,!!r,n,!0):on(e,!!r,t,!1);return;case`textarea`:for(o in Bf(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:ep(e,t,o,c,n,null)}cn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:ep(e,t,l,r,n,null));return;case`dialog`:Bf(`beforetoggle`,e),Bf(`toggle`,e),Bf(`cancel`,e),Bf(`close`,e);break;case`iframe`:case`object`:Bf(`load`,e);break;case`video`:case`audio`:for(r=0;r<Lf.length;r++)Bf(Lf[r],e);break;case`image`:Bf(`error`,e),Bf(`load`,e);break;case`details`:Bf(`toggle`,e);break;case`embed`:case`source`:case`link`:Bf(`error`,e),Bf(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:ep(e,t,u,r,n,null)}return;default:if(pn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&ep(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||ep(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(Gt=!0),a=m;break;case`name`:m!==f&&(Gt=!0),i=m;break;case`checked`:m!==f&&(Gt=!0),u=m;break;case`defaultChecked`:m!==f&&(Gt=!0),d=m;break;case`value`:m!==f&&(Gt=!0),o=m;break;case`defaultValue`:m!==f&&(Gt=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&ep(e,t,p,m,r,f)}}rn(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||ep(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(Gt=!0),p=a;break;case`defaultValue`:a!==l&&(Gt=!0),c=a;break;case`multiple`:a!==l&&(Gt=!0),o=a;default:a!==l&&ep(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?on(e,!!n,n?[]:``,!1):on(e,!!n,t,!0)):on(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:ep(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(Gt=!0),p=i;break;case`defaultValue`:i!==a&&(Gt=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&ep(e,t,o,i,r,a)}sn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:ep(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(Gt=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):ep(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&ep(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:ep(e,t,u,p,r,m)}return;default:if(pn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&ep(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||ep(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[St]=r,n[Ct]=t,np(n,e,t),Ft(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ot]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=jt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ne(n,a,C),t===null?t=!1:(h(t,!0,ee,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ne(r,a,C),t===null?t=!1:(h(t,!0,te,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),At(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ot])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&ep(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===_n&&(e.onclick=null),At(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);At(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=Ce.d;Ce.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=Id();return e||t}function Cm(e){var t=Mt(e);t!==null&&t.tag===5&&t.type===`form`?Ks(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=nn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Ft(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+nn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+nn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+nn(n.imageSizes)+`"]`)):i+=`[href="`+nn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=w({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[kt]=!0,o.onload=o.onerror=function(){It(o)}),Ft(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+nn(r)+`"][href="`+nn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=w({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Ft(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Pt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=w({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Ft(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Pt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ft(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Pt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ft(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Me.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Pt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Pt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Pt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+nn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[kt]){r.loading=1;return}}else t=e.createElement(`link`),t[kt]=!0,t.onload=t.onerror=It.bind(null,t),np(t,`link`,n),Ft(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+nn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+nn(n.href)+`"]`);if(r)return t.instance=r,Ft(r),r;var i=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ft(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,Ft(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),Ft(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,Ft(i),i):(r=n,(i=vm.get(a))&&(r=w({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),Ft(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ot]||a[St]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ft(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Ft(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ce,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=I(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=I(0),this.hiddenUpdates=I(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Di(3,null,null,t),e.current=a,a.stateNode=e,t=Da(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},co(a),e}function uh(e){return e?e=Ti:Ti}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=uo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=fo(e,r,t),n!==null&&(jd(n,e,t),po(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ci(e,67108864);t!==null&&jd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=Od();t=R(t);var n=Ci(e,t);n!==null&&jd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=O.T;O.T=null;var a=Ce.p;try{Ce.p=2,yh(e,t,n,r)}finally{Ce.p=a,O.T=i}}function vh(e,t,n,r){var i=O.T;O.T=null;var a=Ce.p;try{Ce.p=8,yh(e,t,n,r)}finally{Ce.p=a,O.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Gf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Mt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=N(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-st(o);s.entanglements[1]|=c,o&=~c}wf(a),!(Ku&6)&&(pd=Ye()+500,Tf(0,!1))}}break;case 31:case 13:s=Ci(a,2),s!==null&&jd(s,a,2),Id(),ph(a,2)}if(a=bh(r),a===null&&Gf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Gf(e,t,r,null,n)}}function bh(e){return e=yn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=jt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Xe()){case Ze:return 2;case Qe:return 8;case $e:case et:return 32;case tt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Mt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=jt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,bt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,bt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);vn=r,n.target.dispatchEvent(r),vn=null}else return t=Mt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Mt(n);a!==null&&(e.splice(t,3),t-=3,Ws(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ct]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ct]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,Od(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),Id(),t[wt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=yt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));Ce.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:O,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{it=Jh.inject(qh),at=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=pc,a=mc,o=hc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[wt]=t.current,Uf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=n(),u=c(),d=[{id:`1`,title:`1 · What is computer science? Computers & Von Neumann`,de:`Einführung in die Informatik`,slides:`Folien 22–51`,gist:`A computer is a machine that stores a program and data in the SAME memory and executes the instructions one after another: fetch → decode → execute. This is the Von Neumann architecture – it is in almost every exam.`,blocks:[{h:`Informatik in one sentence`},{p:`**Informatik** (computer science) is the science of *systematically processing information*, especially automatically with computers. The word combines *Information* + *Automatik*. The lecture names four directions: **theoretical** (what can be computed at all), **technical** (hardware: processors, circuits), **practical** (software: programming languages, operating systems, compilers) and **applied** computer science (using computers in other fields, e.g. engineering).`},{terms:[[`Computer / Rechner`,`computer`,`a machine that processes data according to a stored program`],[`Algorithmus`,`algorithm`,`a finite, unambiguous step-by-step procedure that solves a problem`],[`Programm`,`program`,`an algorithm written in a language a computer understands`],[`Prozess`,`process`,`a program while it is running (with its own memory and state)`],[`Prozessor (CPU)`,`processor`,`the part of the computer that executes the instructions`],[`Datenverarbeitungssystem`,`data processing system`,`hardware + software that together process data`]]},{h:`A computer in layers`},{p:`A data processing system (DV-System) consists of three parts: **hardware**, **operating system** (system software) and **application software**. The user only talks to the top layer; every layer uses the one below it:`},{table:[[`Layer`,`Example`],[`User (Benutzer)`,`you`],[`Application software`,`Word, a game, your C program`],[`Operating system`,`Windows, Linux – manages memory, files, processes`],[`Machine language`,`binary instructions the CPU understands (e.g. 10110000 01100001)`],[`Hardware`,`CPU, memory, buses, I/O devices`]]},{h:`The Von Neumann architecture (1945)`},{p:`John von Neumann described in 1945 (Princeton) the structure that almost every computer still uses. It has **four functional units**, connected by a **bus system**:`},{list:[`**Central unit (CPU)** = **Steuerwerk** (control unit: fetches and decodes instructions, controls everything, contains the program counter PC and instruction register IR) + **Rechenwerk** (arithmetic logic unit ALU: computes +, −, AND, OR, compares; contains the accumulator ACC).`,`**Hauptspeicher** (main memory): stores **programs and data together**. Every cell has an **address** (its number) and a **content**.`,`**Ein-/Ausgabewerk** (input/output unit): connects keyboard, screen, printer, network …`,`**Bus system**: **address bus** (which cell?), **data bus** (the value itself), **control bus** (read or write? when?).`]},{analogy:`Think of a cook (CPU) with a recipe book and the ingredients on the SAME shelf (memory). The cook's assistant (control unit) reads the next recipe line, understands it, and tells the cook's hands (ALU) what to do. There is only one door to the shelf (the bus) – recipe lines and ingredients must both pass through it, one at a time. That door is the famous **Von Neumann bottleneck**.`},{h:`Principles (Merkmale) of the Von Neumann computer`},{list:[`The structure of the computer does not depend on the problem: it is **universal**. A different problem only needs a different **program**.`,`**Programs and data are stored in the same memory** (and look the same: just bits). The memory is divided into cells of equal size, numbered by **addresses**.`,`The instructions are executed **sequentially** – one after another, in the order in which they are stored.`,`**Jump instructions** can change this order (that's how if and loops are built).`,`Everything is coded in **binary** (0 and 1).`]},{h:`How one instruction runs: the instruction cycle`},{steps:[`**FETCH** – the control unit sends the address in the program counter (PC) over the address bus; memory sends the instruction over the data bus into the instruction register (IR). The PC is increased by one.`,`**DECODE** – the control unit decodes the instruction: what operation? which operand/address?`,`**EXECUTE** – the operand is fetched if needed (address bus → data bus), the ALU computes, the result goes into the accumulator or back into memory.`,`**STOP?** – if the instruction was not HALT, start again with FETCH.`]},{tip:`Try it yourself: the simulator below runs a tiny machine with exactly these units. Watch the buses light up and count how often the single bus is used.`},{widget:`vonneumann`},{h:`Bus widths, memory and speed`},{list:[`**Bus width** = number of parallel lines: 16, 32 or 64 bit. A 32-bit address bus can address 2³² bytes = 4 GiB.`,`**ROM** (read only memory) keeps its contents without power (e.g. the boot program/BIOS). **RAM** (random access memory) is read-write but loses everything when switched off.`,`**Clock frequency** (Taktfrequenz) in GHz: how many basic steps per second. **MIPS** (million instructions per second) and **FLOPS** (floating-point operations per second) measure performance.`,`**CISC** (complex instruction set computer, e.g. x86): many powerful instructions of different length. **RISC** (reduced instruction set computer, e.g. ARM): few simple instructions, each in one clock cycle, more registers.`]},{h:`Operating system (Betriebssystem)`},{p:`The operating system manages the hardware for the programs: it starts and stops **processes**, distributes the **processor time**, manages **memory** and **files**, and controls the **devices**.`},{list:[`**Single-tasking**: one program at a time (MS-DOS).`,`**Cooperative multitasking**: programs give the CPU back voluntarily – one hanging program blocks all (Windows 3.x).`,`**Preemptive multitasking**: the OS takes the CPU away after a time slice – today's standard (Windows, Linux, macOS).`,`Memory management: **segmentation** (memory divided into segments like code, data, stack) and **virtual memory** (programs see a big private address space; the OS maps it to RAM and swaps to disk).`]},{h:`From high-level language to machine code`},{p:`The CPU only understands **machine language** (binary). Humans write in a **high-level language** like C. A **compiler** translates the whole program in advance; an **interpreter** (like this website!) executes it statement by statement.`},{widget:`compile`},{h:`Codes: bits, bytes, ASCII, Unicode`},{list:[`**Bit** = binary digit, 0 or 1. **Byte** = 8 bits = 256 possible values (0…255).`,"**ASCII** is a 7-bit code (128 characters): 'A' = 65, 'a' = 97, '0' = 48, space = 32, newline = 10. In C a `char` is exactly such a number.",`**Unicode** (e.g. UTF-8) extends this to all characters of the world (ä, €, 中, emoji).`]},{widget:`ascii`},{qa:[[`Was ist Informatik?`,`The science of systematic, automatic processing of information (with computers). Directions: theoretical, technical, practical, applied.`],[`Was ist ein Programm?`,`An algorithm formulated in a programming language so that a computer can execute it.`],[`Was ist ein Algorithmus?`,`A finite, unambiguous sequence of instructions (Handlungsvorschrift) that solves a problem or a class of problems.`],[`Was ist ein Prozessor?`,`The central unit (CPU) that executes the instructions of a program: control unit (Steuerwerk) + arithmetic logic unit (Rechenwerk).`],[`Aus welchen drei Teilen besteht ein Datenverarbeitungssystem?`,`Hardware, operating system (system software) and application software.`],[`Wie (mit welchen Schritten) löst man eine Programmieraufgabe?`,`Problem → analyse/specify → design an algorithm (e.g. Struktogramm) → write the program → compile → test/debug → document/maintain.`],[`Aus welchen Einheiten besteht ein Von-Neumann-Rechner?`,`Control unit (Steuerwerk) and arithmetic unit (Rechenwerk) = CPU, main memory (programs AND data), input/output unit, connected by a bus system (address, data, control bus).`],[`Was ist der Von-Neumann-Flaschenhals?`,`Instructions and data share one memory and one bus, so the CPU must wait for memory transfers one at a time; the bus limits the speed.`]]}]},{id:`tools`,title:`1b · From source code to a running program`,de:`Programmentwicklung mit Cygwin/gcc`,slides:`Folien 52–61`,gist:`You write a .c text file; gcc turns it into an executable in four stages: preprocessor → compiler → assembler → linker. Errors stop the build; warnings don't, but you should still fix them.`,blocks:[{p:`In the lecture you use **Cygwin** (a Linux-like environment for Windows) and the compiler **gcc**. A typical session:`},{code:`$ gcc -Wall -o hello hello.c     # compile (with all warnings)
$ ./hello                        # run
Hello World!`},{widget:`compile`},{list:["**Preprocessor**: handles lines starting with `#`: inserts header files (`#include`), replaces macros (`#define`), removes comments.",`**Compiler**: checks the syntax and translates C into assembly language for the CPU.`,`**Assembler**: turns assembly into machine code (an *object file*, .o).`,"**Linker**: joins your object file with the library code (e.g. the real `printf` from the C library) into one executable (.exe)."]},{h:`Errors vs. warnings`},{list:["**Syntax error** (compile error): the program is not valid C – e.g. a missing `;`. No program is produced. This website shows them with a red line.",'**Warning**: valid C, but probably a mistake – e.g. `printf("%d", 3.5)`. The program is built anyway.',`**Runtime error**: the program compiles but crashes or computes nonsense while running – e.g. division by zero, NULL pointer. The visualizer stops and explains.`,`**Logic error**: the program runs but does the wrong thing. Only testing and tracing (like here) find it.`]},{tip:`Programming is iterative: edit → compile → read the FIRST error message → fix → repeat. Later errors are often caused by the first one.`}]},{id:`2.1`,title:`2.1 · Algorithms and a first C program`,de:`Einführung in C`,slides:`Folien 62–104`,gist:`An algorithm has six properties (finite, executable, …). A C program is a set of functions; execution starts in main(). Variables are named drawers for values; printf writes, scanf reads (and needs the address &x).`,blocks:[{h:`From problem to program`},{p:`**Problem → Algorithm → Program.** The word *algorithm* comes from the Persian mathematician **al-Chwarizmi** (around 825). **Ada Lovelace** wrote the first computer program (1843, for Babbage's Analytical Engine).`},{h:`Six properties of an algorithm`},{table:[[`German`,`English`,`Meaning`],[`Finitheit (statisch)`,`finiteness`,`the description has a finite length`],[`Ausführbarkeit`,`executability`,`every step can actually be carried out`],[`Dynamische Finitheit`,`finite resources`,`it needs only finite memory while running`],[`Terminierung`,`termination`,`it stops after finitely many steps`],[`Determiniertheit`,`determinacy`,`same input → always the same result`],[`Determinismus`,`determinism`,`at every moment the next step is uniquely defined`]]},{analogy:`The lecture's example is a recipe for a **Radler** (beer + lemonade): finite description, every step doable, ends when the glass is full, and the same ingredients always give the same drink.`},{p:`There are usually **many** algorithms for one problem. Choose by **efficiency** (time and memory), **maintainability** (readable, changeable) and **robustness** (handles wrong input).`},{h:`A short history of C`},{p:`BCPL (1965) → B (1970, Ken Thompson) → **C (1972–74, Dennis Ritchie, Bell Labs)**, invented to write the UNIX operating system. **Kernighan & Ritchie** published *The C Programming Language* in 1978 ("K&R C"). Standardised as **ANSI C (C89/C90)**, later C99, C11. C is small, fast, close to the hardware – that's why microcontrollers, operating systems and drivers are written in it.`},{h:`Hello World`},{ex:`hello`},{list:["`#include <stdio.h>` – the preprocessor inserts the declarations of the standard input/output functions (printf, scanf …).",'`main()` – the **main function**: every C program starts here. `int main(void)` is the modern form; `return 0;` tells the operating system "everything OK".',"`{ … }` – a **block**: groups statements.",'`printf("Hello World!\\n");` – a function call; `\\n` is the **escape sequence** for a new line. Every statement ends with `;`.',"`/* … */` – a comment, ignored by the compiler (the preprocessor removes it)."]},{table:[[`Escape sequence`,`Meaning`],[`\\n`,`new line`],[`\\t`,`tab`],[`\\\\`,`a backslash`],[`\\"`,`a double quote inside a string`],[`\\'`,`a single quote`],[`\\0`,`the null character (end of a string)`],[`\\a`,`bell (beep)`]]},{h:`Variables: the drawer model (Schubladenmodell)`},{analogy:"A variable is a **drawer** in a big cabinet (the memory). It has a **name** (label on the drawer), a **type** (what fits in: whole numbers, decimals, characters), an **address** (position of the drawer in the cabinet) and a **value** (what's inside right now). `int zahl1;` builds the drawer – but it is not empty: it still contains whatever junk was in it before!"},{p:"`=` in C is **not** the mathematical equals sign. `x = x + 1;` means: *take the value of x, add 1, put the result back into x*. It is an **assignment** (Zuweisung). Comparison is `==`."},{ex:`mittelwert`},{h:`Reading and writing: printf and scanf`},{table:[[`Format`,`Type`,`Example`],[`%d / %i`,`int`,`printf("%d", 42) → 42`],[`%ld, %lld`,`long, long long`,``],[`%c`,`char`,`printf("%c", 65) → A`],[`%f`,`float/double (printf)`,`3.141593`],[`%lf`,`double (scanf!)`,`scanf("%lf", &x)`],[`%e`,`exponential`,`3.141593e+00`],[`%o / %x`,`octal / hexadecimal`,`15 → 17 / f`],[`%s`,`string (char array)`,`"Hallo"`],[`%p`,`pointer (address)`,`0xffffcc3c`],[`%%`,`a percent sign`,`%`]]},{warn:'scanf needs the **address** of the variable: `scanf("%d", &zahl);`. Without `&` scanf gets the (garbage) value and writes somewhere random → crash. Exception: char arrays (`scanf("%s", name);`), because an array name already is an address.'},{h:`More first programs`},{ex:`wurzel`},{ex:`zaehlschleife`},{h:`Character set, keywords, identifiers`},{p:"C has **32 keywords** that you cannot use as names: `auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while`."},{list:["An **identifier** (Bezeichner, name) consists of letters, digits and `_`, and **must not start with a digit**.","C is **case-sensitive**: `Zahl` and `zahl` are different names.","Valid: `LKW`, `hilf`, `_namen`, `zahl_1`. Invalid: `2hilf` (digit first), `i(2b)` (parentheses), `void` (keyword), `mein name` (space), `größe` (umlaut)."]},{qa:[[`Wie nennt man eine aus endlich vielen Schritten bestehende eindeutige Handlungsvorschrift zur Lösung eines Problems?`,`Algorithmus.`],[`Welches sind die drei wichtigsten Kriterien zur Auswahl des geeignetsten Algorithmus?`,`Efficiency (Effizienz: time & memory), maintainability (Wartbarkeit), robustness (Robustheit).`],[`Wie heißen die beiden „Erfinder“ von C?`,`Brian Kernighan and Dennis Ritchie (Ritchie developed C at Bell Labs; K&R wrote the book).`],[`Mit welchem „Befehl“ beginnt in C das Hauptprogramm?`,`main() – e.g. int main(void) { … }`],[`Mit welchen „Befehlen“ kann man in C von der Tastatur lesen und auf den Bildschirm schreiben?`,`scanf() reads from the keyboard, printf() writes to the screen (both from stdio.h).`],[`Welche sind die wichtigsten Datentypen in C?`,`char, int, float, double (plus modifiers short, long, unsigned) and void.`]]}]},{id:`2.2`,title:`2.2 · Data types, arrays and strings`,de:`Daten und Datentypen`,slides:`Folien 105–128`,gist:`The type decides how many bytes a variable gets and how the bits are interpreted. An array is a row of equal drawers, numbered from 0. A string is a char array that ends with '\\0'. C never checks array bounds!`,blocks:[{h:`The simple data types`},{table:[[`Type`,`Bytes (64-bit)`,`Range / precision`,`Example`],[`char`,`1`,`−128 … 127 (one character)`,`char c = 'A';`],[`short`,`2`,`−32 768 … 32 767`,`short s = 1000;`],[`int`,`4`,`−2 147 483 648 … 2 147 483 647`,`int n = 42;`],[`long`,`8`,`±9.2·10¹⁸`,`long l = 5L;`],[`long long`,`8`,`±9.2·10¹⁸`,``],[`unsigned int`,`4`,`0 … 4 294 967 295`,`unsigned u = 7u;`],[`float`,`4`,`~7 significant digits`,`float f = 1.5f;`],[`double`,`8`,`~15 significant digits`,`double d = 3.14;`],[`long double`,`16`,`~18 digits`,``],[`void`,`–`,`"nothing" (no value)`,`void f(void)`]]},{ex:`sizeof`},{warn:`C has **no boolean type** (in C90). Any int works: **0 means false, everything else means true**. Comparisons return 1 or 0.`},{h:`Integers and overflow`},{p:`An integer of n bits can store 2ⁿ different values. Signed types use the **two's complement** (Zweierkomplement): the highest bit means −2ⁿ⁻¹. If a result is too big it silently **wraps around** – the car's odometer from 99999 back to 00000.`},{ex:`overflow`},{widget:`base`},{h:`Floating-point numbers (IEEE 754)`},{p:`float and double store a number as **sign · mantissa · 2^exponent** (like scientific notation 1.5·10³, but in binary). Many decimal fractions like 0.1 cannot be stored exactly – there are small rounding errors.`},{ex:`float-precision`},{widget:`ieee`},{h:`Characters are numbers`},{p:"A `char` stores the **ASCII code** of a character. `'A'` is just another way to write 65. So you can calculate with characters: `'9' - '0'` = 57 − 48 = 9 (digit character → number), `'a' - 'A'` = 32 (lower ↔ upper case)."},{ex:`zeichen`},{h:`Arrays (Vektoren / Felder)`},{analogy:"An array is a **row of houses** of the same size, built right next to each other. The whole row has one street name (`a`), each house has a number: **a[0], a[1], …** The first house is number **0**, so in `int a[4]` the last one is **a[3]**."},{ex:`array-basics`},{list:["Definition: `type name[number];` – e.g. `float b[2][5];` is a 2D array (2 rows, 5 columns).","The size must be a constant in C90: `#define N 10` … `int v[N];`",`Memory: the elements lie **directly next to each other**; 2D arrays **row by row** (zeilenweise).`,"**No bounds check**: `a[4]` in an `int a[4]` compiles and runs – it overwrites whatever lies behind the array. Classic bug and security hole.","Arrays cannot be assigned as a whole (`a = b;` is an error) – copy element by element in a loop."]},{h:`Initialisation`},{ex:`array-init`},{list:["`int a[3] = {1, 2, 3};` – all values given.","`int c[5] = {0};` – missing values become 0 → whole array is 0.","`int d[] = {0,1,2,3};` – the compiler counts: size 4.","`int e[2] = {1,2,3};` – **error**: too many values.",`Without initialiser, local arrays contain **garbage**.`]},{h:`Strings (Zeichenketten)`},{p:`C has no string type. A string is a **char array** whose end is marked by the **null character \`'\\0'\`** (the byte 0). "Hallo" needs **6** bytes: H a l l o \\0. Functions like printf("%s") and strlen walk along the array until they find the 0.`},{ex:`string`},{warn:'`char s[5] = "Hallo";` has no room for the `\\0` – printing it runs past the end. Always reserve one extra char.'},{h:`Constants`},{ex:`const-define`},{list:["`#define PI 3.1415` – **symbolic constant**: the preprocessor replaces the text PI everywhere before compiling. No type, no memory. Convention: UPPERCASE names.","`const int kilo = 1000;` – a **read-only variable**: has a type and an address, but assigning to it is an error.","Literal forms: `012` octal (= 10), `0xA` hexadecimal (= 10), `10L` long, `10u` unsigned, `1.5f` float, `1.5e3` = 1500.0, `'A'` char."]},{qa:[[`Wie heißen die 4 einfachen Datentypen in C?`,`char, int, float, double.`],[`Wie definiert man eine Integer-Variable mit dem Namen „flaeche“?`,`int flaeche;`],[`Wie definiert man eine Gleitkomma-Variable mit dem Namen „speed“?`,`float speed;  (or double speed;)`],[`Wie definiert man einen Vektor (Array) von Character-Variablen mit dem Namen „stadt“ und der Länge 16?`,`char stadt[16];`],[`Wie schreibt man das „D“ von „Düsseldorf“ in das erste Feld von „stadt“?`,`stadt[0] = 'D';`],[`Wie definiert man eine logische Variable in C?`,`There is no bool type in C90 – use an int: int ok = 1; (0 = false, ≠ 0 = true).`]]}]},{id:`2.3`,title:`2.3 · Expressions, operators and bit manipulation`,de:`Ausdrücke, Zuweisungen und Operatoren`,slides:`Folien 129–158`,gist:`Integer division cuts off; % gives the remainder. Comparisons give 1/0, && and || stop early. Bit operators work on every single bit: & masks, | sets, ^ toggles, << multiplies by 2, >> divides by 2.`,blocks:[{h:`Expression, assignment, statement`},{list:["**Expression** (Ausdruck): anything that has a value – `3`, `x`, `a + b * 2`, `x = 5` (yes, an assignment has a value too).","**Assignment** (Zuweisung): `variable = expression;` – the right side is computed first, then stored on the left.","**Statement** (Anweisung): an expression followed by `;` – that is how an expression becomes a statement (Übung 7.7)."]},{h:`Arithmetic operators`},{table:[[`Operator`,`Meaning`,`Example`],[`+  -`,`add, subtract`,`7 - 2 = 5`],[`*`,`multiply`,`7 * 2 = 14`],[`/`,`divide – integer division if both are integers!`,`7 / 2 = 3,  7.0 / 2 = 3.5`],[`%`,`remainder (modulo), integers only`,`31 % 7 = 3`]]},{ex:`arith`},{tip:"The sign of `%` follows the left operand: `-30 % -4 = -2`, `-7 % 2 = -1`. And `(3+4) % 5 / 6` = `2 / 6` = 0. Step through Übung 7 to see the order."},{ex:`ub7`},{h:`Comparison and logical operators`},{table:[[`Operator`,`Meaning`],[`<  <=  >  >=`,`less, less-or-equal, greater, greater-or-equal`],[`==`,`equal (two = !)`],[`!=`,`not equal`],[`&&`,`AND – true if both are true`],[`||`,`OR – true if at least one is true`],[`!`,`NOT`]]},{warn:"`if (x = 5)` is an **assignment**, not a comparison: x becomes 5 and the condition is always true. Write `if (x == 5)`."},{p:"**Short-circuit evaluation** (Kurzschlussauswertung): in `a && b` b is only evaluated if a is true; in `a || b` only if a is false. Useful: `if (p != NULL && *p > 0)` never dereferences NULL."},{ex:`logic`},{h:`Type conversion and casts`},{list:['**Implicit conversion**: in `a + b` the "smaller" type is converted to the bigger one (char/short → int → long → float → double).',"On assignment the value is converted to the type of the left side: `int i = 3.9;` gives 3 (cut off, not rounded!).","**Explicit cast**: `(type) expression`, e.g. `(float) a / c` – converts a first, so the division is done in floating point."]},{ex:`casts`},{h:`Bit operators – working on single bits`},{analogy:"Imagine a row of 8 light switches (one byte). `&`, `|`, `^` combine two rows switch by switch. `<<` slides all switches one place to the left (a new 0 enters on the right, the leftmost falls off), which doubles the number."},{table:[[`Operator`,`Name`,`Rule per bit`,`Example (slides)`],[`&`,`AND (UND)`,`1 if both are 1`,`10 & 12 = 1010 & 1100 = 1000 = 8`],[`|`,`OR (ODER)`,`1 if at least one is 1`,`10 | 12 = 1110 = 14`],[`^`,`XOR (exklusives ODER)`,`1 if they are different`,`10 ^ 12 = 0110 = 6`],[`~`,`NOT (Komplement)`,`flip every bit`,`~9 = −10 (two's complement)`],[`<<`,`shift left`,`move left, fill 0 → ×2ⁿ`,`8 << 3 = 64`],[`>>`,`shift right`,`move right → ÷2ⁿ`,`8 >> 3 = 1`]]},{widget:`bits`},{ex:`bitops`},{ex:`ub8`},{p:"Bit masks are everyday work on microcontrollers: **test** a bit with `x & (1<<n)`, **set** with `x |= (1<<n)`, **clear** with `x &= ~(1<<n)`, **toggle** with `x ^= (1<<n)`."},{ex:`bitmask`},{warn:'Do not confuse `&` (bit AND) with `&&` (logical AND): `2 & 1` = 0 but `2 && 1` = 1. And `^` is NOT "to the power of" – use `pow(x, y)`.'},{h:`Compound assignment, increment and decrement`},{table:[[`Short form`,`Means`],[`x += 3`,`x = x + 3`],[`x *= y + 1`,`x = x * (y + 1)  ← the whole right side!`],[`x %= 4`,`x = x % 4`],[`x <<= 1`,`x = x << 1`],[`i++ / i--`,`postfix: use the old value, then change i`],[`++i / --i`,`prefix: change i first, then use the new value`]]},{ex:`incdec`},{h:`Precedence (Rangfolge)`},{p:`"Punkt vor Strich" – and many more levels. When in doubt, use parentheses. Type any expression below to see how C groups it.`},{widget:`precedence`},{qa:[[`Wie heißen die 5 arithmetischen Operatoren in C?`,`+  −  *  /  %`],[`Wie schreibt man (2 + 4) / (2 + 1) in C?`,`(2 + 4) / (2 + 1)  – with parentheses; careful: with ints the result is 2, with 2.0 it is 2.0.`],[`int zahl = 5; if (zahl < 3) – true oder false?`,`false (the comparison gives 0).`],[`Wann ist if ((b == 5) || (b < -2)) true?`,`When b is 5 or b is smaller than −2 (…, −4, −3, and 5).`],[`Was ergibt int x = 7, y = 13; z = x ^ y;?`,`z = 10, because 0111 ^ 1101 = 1010.`]]}]},{id:`2.4`,title:`2.4 · Control structures, Struktogramm and flowchart`,de:`Algorithmen und strukturierte Programmierung`,slides:`Folien 159–220`,gist:`Every algorithm can be built from three structures: sequence, selection (if/switch) and repetition (while/do-while/for). They can be drawn as a flowchart (PAP, DIN 66001) or a Nassi–Shneiderman Struktogramm (DIN 66261).`,blocks:[{h:`The structure theorem (Böhm & Jacopini)`},{list:[`**Sequence** (Folge): statements one after another.`,"**Selection** (Auswahl): `if`, `if-else`, `else if`, `switch`.","**Repetition** (Wiederholung): `while`, `do … while`, `for`."]},{p:`Goto is not needed – programs without goto are "structured" and much easier to read.`},{h:`Three ways to describe an algorithm`},{p:`The lecture uses **Euclid's GCD (ggT)** as example: informal text, flowchart and Struktogramm. In this app **both diagrams are generated from your code** – open the visualizer and switch to the diagram tab.`},{ex:`ggt`},{table:[[`Struktogramm element`,`C construct`],[`rectangle`,`a statement`],[`triangle with true/false columns`,`if / else`],[`triangle with several columns`,`switch / case`],[`head bar, body indented to the right`,`while / for (kopfgesteuert – test first)`],[`body, bar at the bottom`,`do … while (fußgesteuert – test last)`],[`rectangle with double side lines`,`function call (Unterprogramm)`],[`block with a notch`,`break / return (Abbruch)`]]},{table:[[`Flowchart symbol (DIN 66001)`,`Meaning`],[`rounded rectangle (oval)`,`start / end`],[`rectangle`,`action / statement`],[`parallelogram`,`input / output`],[`diamond`,`decision (yes/no)`],[`rectangle with double side lines`,`subroutine`],[`arrow`,`flow direction`]]},{h:`Selection: if / else`},{ex:`ifelse`},{warn:"An `else` always belongs to the **nearest** `if` without else – regardless of indentation. Use braces `{ }` to make it unambiguous. And: `if (x > 0);` – the `;` is an empty statement, the following block always runs!"},{ex:`max3`},{h:`Multiple selection: switch`},{list:["`switch (expression)` jumps to the `case` with the matching **constant** (int or char only – no float, no strings, no ranges).","Execution continues **until `break`** – without break it falls through into the next case (sometimes useful: several cases with the same code).","`default:` catches every other value."]},{ex:`switch-tag`},{ex:`switch-fall`},{h:`Loops`},{table:[[`Loop`,`Test`,`Runs at least …`,`Typical use`],[`while (cond) { … }`,`before the body (abweisend)`,`0 times`,`number of passes unknown`],[`do { … } while (cond);`,`after the body (nicht abweisend)`,`1 time`,`input validation, menus`],[`for (init; cond; step) { … }`,`before the body`,`0 times`,`counting loops`]]},{ex:`loops3`},{p:"`for (i = 1; i <= 10; i++) body;` is exactly the same as `i = 1; while (i <= 10) { body; i++; }`."},{ex:`summe`},{h:`Typical loop mistakes`},{list:[`**Endless loop** (Dauerschleife): the condition never becomes false (forgot i++).`,"Semicolon after the head: `for (i=0; i<10; i++);` – the body is empty, the block runs once afterwards.","Off-by-one: `i <= 10` vs `i < 10` – for an array of 10 the last index is 9.","Comparing floats with `==` – use `fabs(a - b) < 0.001`."]},{h:`Jumps: break, continue, goto`},{list:["`break` – leave the innermost loop or switch immediately.","`continue` – skip the rest of this pass and go to the next test (in for: to the step).","`goto label;` – jump anywhere in the function. Avoid it; the only accepted use is leaving deeply nested loops on an error."]},{ex:`break`},{ex:`continue`},{h:`Bigger examples from the lecture`},{ex:`taschenrechner`},{ex:`einmaleins`},{ex:`teiler`},{ex:`reihe`},{ex:`heron`},{qa:[[`Wie heißen die 3 elementaren Grundstrukturen jedes Algorithmus?`,`Sequence (Folge), selection (Auswahl), repetition (Wiederholung).`],[`Wie heißen die verschiedenen Befehle für Auswahl in C?`,`if, if-else, else-if chains, switch-case (and the ?: operator).`],[`Wie heißen die verschiedenen Befehle für Wiederholung in C?`,`while, do-while, for.`],[`Was gibt for (a = -4; a < 5; a = a+2) printf("a = %d\\n", a); aus?`,`a = -4, a = -2, a = 0, a = 2, a = 4 (each on its own line).`]]}]},{id:`2.5`,title:`2.5 · Functions and recursion`,de:`Funktionen`,slides:`Folien 221–246`,gist:`A function is a named sub-program with parameters and one return value. Arguments are COPIED into the parameters (call by value). Every call gets its own stack frame – that's what makes recursion work.`,blocks:[{h:`Why functions?`},{list:[`Split a big problem into small, understandable parts (divide and conquer).`,`Reuse code instead of copying it.`,`Test and fix each part separately.`,`Hide details: the caller only needs the head (interface).`]},{h:`Definition`},{code:`rückgabetyp name(typ1 parameter1, typ2 parameter2)   /* head (Funktionskopf) */
{                                                    /* body (Funktionsrumpf) */
    lokale Variablen;
    Anweisungen;
    return ausdruck;
}`},{list:["**Return type**: `int`, `float`, … or `void` (no value).",`**Parameters** are local variables that receive copies of the **arguments** at the call.`,"`return x;` ends the function immediately and gives x back. A function may contain several returns.","A function must be **declared** before its first use: either define it above main, or write a **prototype** `float sum(float, float);` at the top."]},{ex:`sum-dif`},{ex:`max-func`},{h:`Call by value`},{analogy:`Calling a function is like sending a **photocopy** of your notes to a colleague. They can scribble on the copy as much as they want – your original stays unchanged. To let them change the original you must give them your **address** (a pointer) – see chapter 2.7.`},{ex:`malzwei`},{h:`What happens on the stack`},{steps:[`The arguments are evaluated.`,`A new **stack frame** is created with room for the parameters and local variables.`,`The values are copied into the parameters.`,`The function body runs.`,"`return` puts the result where the caller can pick it up; the frame is destroyed – all locals vanish.",`The caller continues after the call.`]},{tip:`In the visualizer every call adds a frame on top of the stack; the caller's frame below is greyed out ("waiting"). That is exactly the Speicherbelegungsplan of Folie 240.`},{h:`Recursion`},{p:`A function that calls **itself** is recursive. It needs (1) a **base case** that stops without recursion and (2) a recursive case that makes the problem **smaller**. Example: n! = n · (n−1)!, 0! = 1.`},{ex:`fakultaet`},{ex:`rek-summe`},{warn:`Without base case the recursion never ends: the stack fills up with frames until the program crashes (stack overflow).`},{h:`Macros with parameters`},{p:"`#define SQUARE(x) x*x` looks like a function but is pure **text replacement** before compiling. `SQUARE(b+1)` becomes `b+1*b+1`. Always put parentheses around parameters and the whole body: `#define SQUARE(x) ((x)*(x))`."},{ex:`makro`},{qa:[[`Aus welchen 2 Teilen besteht eine Funktion?`,`Head (Funktionskopf: return type, name, parameter list) and body (Funktionsrumpf: block with statements).`],[`Wie viele return-Befehle kann eine Funktion in C beinhalten?`,`Any number – but only one is executed per call; it ends the function.`],[`Welche 2 Möglichkeiten gibt es eine Funktion zu deklarieren?`,`Define it before it is used (above main), or write a prototype (declaration) at the top and define it later.`],[`Wie werden die Argumente an die Parameter einer Funktion übergeben?`,`By value (call by value): the values are copied. To change the caller's variables pass their addresses (pointers) – call by reference.`],[`Was ist Rekursion?`,`A function calls itself (directly or indirectly); it needs a termination condition (base case).`]]}]},{id:`2.6`,title:`2.6 · Storage classes: lifetime, scope, visibility`,de:`Speicherklassen`,slides:`Folien 247–262`,gist:`auto (default, local, dies at block end), static (lives for the whole program), extern (refers to a global from another file), register (hint: keep in a CPU register). Lifetime = WHEN it exists, validity/scope = WHERE its name is known, visibility = WHERE it is not covered by another variable of the same name.`,blocks:[{h:`Three criteria`},{table:[[`Criterion`,`German`,`Question`],[`lifetime`,`Lebensdauer`,`From when to when does the memory exist?`],[`scope`,`Gültigkeit(sbereich)`,`In which part of the code is the name known?`],[`visibility`,`Sichtbarkeit`,`Where can it actually be used – not covered by an inner variable with the same name?`]]},{h:`The four storage classes`},{table:[[`Class`,`Where`,`Lifetime`,`Initial value`],[`auto (default for locals)`,`stack`,`from definition to the end of the block`,`garbage!`],[`static (local)`,`data segment`,`whole program run – keeps its value between calls`,`0 (or the given value, set once)`],[`global (outside every function)`,`data segment`,`whole program run`,`0`],[`extern`,`–`,`declares a global defined elsewhere (another file)`,`–`],[`register`,`CPU register (hint)`,`like auto; no & allowed`,`garbage`]]},{ex:`lokal-global`},{h:`Covering (Überdeckung)`},{p:`If an inner block defines a variable with the **same name** as an outer or global one, the inner one **covers** the outer one inside the block. The outer variable is still **alive** (lifetime) but not **visible**.`},{ex:`ueberdeckt`},{ex:`static`},{ex:`ub21`},{tip:`Rule of thumb from the lecture: use **local (auto) variables** whenever possible. Globals can be changed from anywhere, which makes bugs hard to find.`},{qa:[[`Welche 4 verschiedenen Speicherklassen gibt es in C?`,`auto, static, extern, register.`],[`Welche davon ist der „default“?`,`auto (for variables inside a block).`],[`Bezüglich welcher 3 Kriterien unterscheidet man die Speicherklassen?`,`Lebensdauer (lifetime), Gültigkeit (scope), Sichtbarkeit (visibility).`],[`Welche Speicherklasse sollten Sie in der Regel verwenden?`,`auto – local variables.`],[`Wo definieren Sie eine globale und wo eine lokale Variable?`,`Global: outside of all functions (e.g. above main). Local: inside a function/block, after the opening {.`]]}]},{id:`2.7`,title:`2.7 · Pointers – houses and house numbers`,de:`Zeiger`,slides:`Folien 263–293`,gist:`Every variable lives in a house with a house number (address). A pointer is a note on which a house number is written. &x = "what is the house number of x?", *p = "go to the house written on note p".`,blocks:[{h:`The house analogy`},{analogy:"Memory is a long **street of houses**. Every house has a **house number** (the address, e.g. 0xffffcc3c) and something inside (the value). `int zahl = 73;` – a house named zahl, with 73 inside. A **pointer** `int *p;` is another house, but what's inside is not a number to calculate with – it is a **note with a house number**. `p = &zahl;` writes zahl's house number on the note. `*p = 45;` means: read the note, walk to that house, put 45 inside. zahl now contains 45 – although we never wrote `zahl = …`!"},{widget:`pointer`},{ex:`zeiger-haus`},{h:`The two pointer operators`},{table:[[`Operator`,`Name`,`Read as`,`Example`],[`&x`,`address operator (Referenzierung)`,`the house number of x`,`p = &zahl;`],[`*p`,`content / dereference operator (Dereferenzierung)`,`the house p points to`,`*p = 45;  y = *p;`],[`int *p;`,`(in a definition) declares a pointer`,`p is a note for an int house`,``],[`NULL`,`the null pointer`,`an empty note – points nowhere`,`p = NULL;`]]},{tip:'`*` has two meanings: in a **definition** (`int *p;`) it says "p is a pointer". In an **expression** (`*p = 5`) it means "go to the house". `&*p` and `*&x` cancel each other out.'},{ex:`ub22`},{ex:`ub25`},{ex:`ub23`},{h:`Pointer arithmetic`},{p:"Adding 1 to a pointer moves it to the **next element**, not the next byte: for an `int *` the address grows by 4, for a `char *` by 1, for a `double *` by 8. Subtracting two pointers into the same array gives the **number of elements** between them."},{ex:`zeiger-arith`},{ex:`array-copy`},{h:`Arrays and pointers`},{list:["The name of an array **is** the address of its first element: `x == &x[0]`.","`x[i]` is the same as `*(x + i)` – the compiler turns one into the other.","But the array name is a **constant**: `x = …;` and `x++` are not allowed; a pointer variable `p = x;` can move.","2D arrays lie row by row in memory: `b[1][0]` comes directly after `b[0][N-1]`."]},{ex:`matrix-ptr`},{h:`Call by reference`},{p:"To let a function change the caller's variables, pass their **addresses**. The function receives copies of the house numbers – and with `*` it can walk to the original houses. That's also why scanf needs `&x`."},{ex:`swap`},{ex:`array-param`},{ex:`scat`},{h:`Pointers to functions`},{p:"Functions also live at an address (in the code segment). `float (*f)(float)` is a pointer to a function that takes a float and returns a float. Calling `(*f)(x)` or simply `f(x)` runs whichever function the pointer currently holds – e.g. one integration routine works for any function."},{ex:`fptr`},{h:`Danger zone`},{ex:`bad-pointer`},{list:["Uninitialised pointer: contains a random address → writing through it destroys random data or crashes. Always initialise: `int *p = NULL;`.","NULL pointer: dereferencing gives a segmentation fault – check `if (p != NULL)` first.",`Dangling pointer: points to a local variable of a function that has returned, or to freed heap memory.`]},{qa:[[`Was ist ein Zeiger?`,`A variable that stores the address of another variable (or object/function).`],[`Wie definiert man einen Zeiger?`,`datentyp *name;  e.g. int *p;`],[`Wie definieren Sie einen Zeiger mit dem Namen „pfeil“ auf den Datentyp Character?`,`char *pfeil;`],[`Wie lautet der Referenzierungsoperator?`,`& (address operator): &x is the address of x.`],[`Wie lautet der Dereferenzierungsoperator?`,`* (content operator): *p is the object p points to.`],[`Wie können von einer Funktion Variablen des aufrufenden Programms verändert werden?`,`Pass their addresses (call by reference): void f(int *x) { *x = …; } called as f(&a);  – or use global variables (bad style).`]]}]},{id:`2.8`,title:`2.8 · Input and output`,de:`Ein- und Ausgabe`,slides:`Folien 294–317`,gist:`Characters: getchar/putchar. Lines: gets(fgets)/puts. Formatted: scanf/printf with % formats. Width and precision: %8.2f = 8 characters in total, 2 after the point. sprintf/sscanf do the same with a string instead of the screen/keyboard.`,blocks:[{h:`Three levels of I/O (all in stdio.h)`},{table:[[`Level`,`Input`,`Output`],[`single characters`,`c = getchar();`,`putchar(c);`],[`whole lines (strings)`,`gets(s);  fgets(s, n, stdin);`,`puts(s);`],[`formatted`,`scanf("%d", &x);`,`printf("%d", x);`],[`into/from a string`,`sscanf(str, "%d", &x);`,`sprintf(str, "%d", x);`]]},{ex:`getchar`},{ex:`gets-puts`},{warn:"gets() does not know how big the array is – long input overflows it. It was removed in C11. Use `fgets(s, sizeof s, stdin)`."},{h:`printf format: %[flags][width][.precision]type`},{list:["**width**: minimum number of characters; padded with spaces (right-aligned). `%5d` → `   42`.","**-** flag: left-aligned. `%-5d|` → `42   |`.","**0** flag: pad with zeros. `%05d` → `00042`.",`**.precision**: digits after the point for %f/%e; maximum characters for %s.`,"`%e` / `%E` exponential, `%g` chooses the shorter of %f/%e."]},{ex:`printf-formats`},{widget:`printf`},{h:`scanf in detail`},{list:[`scanf stops at the first character that does not fit the format and returns the **number of values read**.`,`Whitespace in the format skips any amount of whitespace (including Enter).`,"A width limits the characters read: `%2d` reads at most 2 digits.","`%*d` reads a number and throws it away (assignment suppression).","`%lf` for double! `%f` is for float in scanf (but printf uses %f for both)."]},{ex:`scanf-width`},{warn:'Never write `scanf("%d\\n", &x)`: the `\\n` tells scanf to skip whitespace until a non-space character arrives – the program seems to hang after Enter (Folie 314).'},{qa:[[`Mit welchen beiden Funktionen können einzelne Zeichen gelesen und geschrieben werden?`,`getchar() and putchar().`],[`Mit welchen beiden Funktionen können Zeichenketten gelesen und geschrieben werden?`,`gets() (better fgets()) and puts().`],[`Mit welchen beiden Funktionen können Zeichenketten formatiert gelesen und geschrieben werden?`,`scanf() and printf()  (with strings as source/target: sscanf, sprintf).`],[`Wie wird mit printf() eine Integerzahl „volumen“ ausgegeben?`,`printf("%d", volumen);`],[`Wie wird mit scanf() eine Gleitkommazahl in der Variable „radius“ gespeichert?`,`scanf("%f", &radius);  (float)  or scanf("%lf", &radius);  (double)`],[`Wie wird die Gleitkommazahl „wert“ im Exponentialformat mit 4 Nachkommastellen ausgegeben?`,`printf("%.4e", wert);`]]}]},{id:`2.9`,title:`2.9 · Dynamic memory (heap)`,de:`Dynamischer Speicherplatz`,slides:`Folien 318–332`,gist:`malloc(n) reserves n bytes on the heap and returns their address (or NULL). calloc(k, size) does the same and fills with 0. realloc changes the size. free(p) gives it back. Heap blocks have no names – you reach them only through pointers.`,blocks:[{h:`Static vs dynamic`},{p:"Static arrays need their size **when you write the program**: `int v[100];` – too big wastes memory, too small overflows. **Dynamic** memory is requested **while the program runs**, in exactly the needed size, from the **heap**."},{analogy:`The stack is like your desk: things appear and disappear automatically when you start/finish a task (function). The heap is a **storage warehouse**: you rent a unit (malloc), get a receipt with its number (the pointer), and it stays yours until you return it (free). Lose the receipt and the unit stays rented forever – a **memory leak**.`},{table:[[`Function (stdlib.h)`,`What it does`],[`void *malloc(size_t n)`,`reserve n bytes, contents undefined (garbage); returns the address or NULL`],[`void *calloc(size_t k, size_t s)`,`reserve k elements of s bytes each and set all to 0`],[`void *realloc(void *p, size_t n)`,`change the size of the block to n bytes; may move it to a new address (contents copied)`],[`void free(void *p)`,`give the block back; p is then a dangling pointer`]]},{ex:`malloc`},{ex:`calloc-vektor`},{list:["Always use `sizeof`: `malloc(n * sizeof(double))` – never guess sizes.",`Always check for NULL: memory can run out.`,"Cast the result for the reader: `(int *) malloc(…)` (required in C++, optional in C).","After `free(p)` set `p = NULL;`."]},{ex:`leak`},{ex:`ub31`},{qa:[[`Mit welcher Funktion allokiert man einen Speicherbereich der Größe „menge“ byte?`,`malloc(menge);`],[`Was liefert diese Funktion als return-Wert zurück?`,`A void pointer to the start of the reserved block – or NULL if there is not enough memory.`],[`Mit welchem Befehl allokiert man 5 float-Objekte, lässt „finger“ darauf zeigen und initialisiert den Bereich?`,`finger = (float *) calloc(5, sizeof(float));`],[`Wie fügt man dem Speicherbereich, auf den „finger“ zeigt, noch 16 Byte hinzu?`,`finger = (float *) realloc(finger, 5 * sizeof(float) + 16);`],[`Mit welchem Befehl wird der Speicherbereich, auf den „finger“ zeigt, wieder freigegeben?`,`free(finger);`]]}]},{id:`2.10`,title:`2.10 · Structs, linked lists and trees`,de:`Strukturierte Datentypen`,slides:`Folien 333–349`,gist:`A struct groups variables of different types into one object (a house with rooms). Access with s.x, or through a pointer with p->x (= (*p).x). A struct may contain a pointer to its own type – that's how lists and trees are built.`,blocks:[{h:`struct`},{p:`Arrays group many values of the **same** type. A **struct** groups values of **different** types that belong together – e.g. an employee: name (char[]), age (int), salary (float).`},{code:`struct datum {          /* the type: a blueprint */
    int tag;
    int monat;
    int jahr;
};

struct datum geburtstag = {4, 7, 1776};   /* a variable of that type */`},{ex:`struct-datum`},{list:["Access a component (Komponente) with the **dot**: `geburtstag.jahr = 1777;`","Through a pointer with the **arrow**: `p->jahr` is short for `(*p).jahr` (the parentheses are needed because `.` binds stronger than `*`).","Structs can be assigned as a whole (`a = b;` copies all components) and passed to / returned from functions – but not compared with `==`.",`Structs can be nested (a date inside an animal) and put into arrays.`,"`union` (the second structured type) puts all components on the **same** address – rarely used."]},{ex:`complex`},{ex:`zoo`},{h:`Self-referencing structs: lists`},{p:"A struct cannot contain itself (infinite size) – but it can contain a **pointer** to its own type. Each element points to the next one; the last has `next = NULL`. The list grows on the heap one element at a time."},{ex:`liste`},{h:`Binary trees`},{p:"Each node has two pointers: `left` (smaller values) and `right` (bigger values). Searching only follows one path from the top (Anker/root), so it is very fast. Printing left – node – right gives the sorted order (in-order traversal)."},{ex:`baum`},{qa:[[`Welche beiden strukturierten Datentypen gibt es in C?`,`struct and union.`],[`Welche von beiden wird mit Abstand am häufigsten benutzt?`,`struct.`],[`Wofür verwendet man strukturierte Datentypen?`,`To group data of different types that belong together into one unit (record), e.g. a person, a date, a complex number; also to build lists and trees.`],[`Welche zwei grundsätzlich verschiedenen Zugriffsarten gibt es bei Strukturen?`,`Direct with the dot operator (variable.komponente) and via pointer with the arrow operator (zeiger->komponente).`]]}]},{id:`extras`,title:`Exam extras · beyond the slides`,de:`Prüfungswissen`,slides:`not on the slides`,gist:`Topics that often come up in GIT exams although the slides only touch them: number systems and two's complement, IEEE 754, Harvard vs Von Neumann, memory hierarchy, endianness, stack vs heap, Boolean algebra/truth tables, sorting/searching and O-notation.`,blocks:[{h:`Number systems`},{p:`A number in base b: each digit is multiplied by a power of b. 1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 11. Hexadecimal (base 16) uses 0–9, A–F; **one hex digit = 4 bits**, so 0xA5 = 1010 0101. Octal: one digit = 3 bits.`},{steps:[`Decimal → binary: divide by 2 repeatedly, write the remainders from bottom to top (13 → 6 r1 → 3 r0 → 1 r1 → 0 r1 → 1101).`,`Binary → hex: group 4 bits from the right (1101 0110 → D6).`,`Hex → decimal: 0x2F = 2·16 + 15 = 47.`]},{widget:`base`},{h:`Two's complement (Zweierkomplement)`},{p:"How negative integers are stored: **invert all bits and add 1**. In 8 bits: 5 = 0000 0101 → invert 1111 1010 → +1 → 1111 1011 = −5. The highest bit is the sign (1 = negative). Range of n bits: −2ⁿ⁻¹ … 2ⁿ⁻¹−1 (8 bit: −128 … 127). That's why `~x = −x − 1` (e.g. ~9 = −10)."},{h:`IEEE 754 floating point`},{p:`float (32 bit) = 1 sign bit, 8 exponent bits (bias 127), 23 mantissa bits with a hidden leading 1. Value = (−1)^s · 1.m · 2^(e−127). double: 1 + 11 (bias 1023) + 52 bits.`},{widget:`ieee`},{h:`Von Neumann vs Harvard architecture`},{table:[[``,`Von Neumann`,`Harvard`],[`Memory`,`one memory for program AND data`,`separate program memory and data memory`],[`Buses`,`one shared bus system`,`separate buses → instruction and data can be fetched at the same time`],[`Pro`,`simple, flexible, memory can be divided freely`,`faster (no bottleneck), program protected from data`],[`Con`,`Von Neumann bottleneck; a program can overwrite itself`,`more hardware, fixed split`],[`Used in`,`PCs (logically)`,`microcontrollers (AVR/Arduino, PIC), DSPs, CPU caches (split L1)`]]},{h:`Memory hierarchy`},{widget:`hierarchy`},{p:`The closer to the CPU, the faster, smaller and more expensive per byte. Caches exploit **locality**: programs use the same and neighbouring addresses again soon (loops, arrays).`},{h:`Endianness`},{p:"A multi-byte value can be stored with its lowest byte first (**little-endian**: x86, ARM usually) or highest byte first (**big-endian**: network byte order, Motorola). `int x = 0x12345678` in little-endian: bytes 78 56 34 12 at increasing addresses."},{ex:`bytes`},{h:`Memory segments of a C program`},{table:[[`Segment`,`Contains`,`Lifetime`],[`code (text)`,`machine instructions of the functions`,`whole run, read-only`],[`rodata`,`string literals, constants`,`whole run, read-only`],[`data / bss`,`global and static variables`,`whole run, start at 0`],[`heap`,`malloc/calloc blocks`,`until free()`],[`stack`,`local variables, parameters, return addresses`,`until the function/block ends`]]},{h:`Boolean algebra and truth tables`},{p:"Logic in C: `&&` = AND (·), `||` = OR (+), `!` = NOT (overbar). A truth table lists all 2ⁿ input combinations. De Morgan: ¬(a·b) = ¬a + ¬b and ¬(a+b) = ¬a · ¬b. Übung 9 asks you to print a truth table with four nested loops – see the Exercises tab."},{code:`/* y = NOT( a·¬b·c + a·¬d + ¬c·d ) */
y = !((a && !b && c) || (a && !d) || (!c && d));`},{h:`Sorting, searching and O-notation`},{p:`O-notation describes how the run time grows with the input size n. Linear search O(n): look at every element. Binary search O(log n): only works on sorted data, halves the range each step (1 000 000 elements → about 20 steps). Bubble/selection sort O(n²): fine for small arrays; good algorithms (quicksort, mergesort) need O(n log n).`},{ex:`bubble`},{ex:`selection`},{ex:`binsearch`},{ex:`minmax`},{qa:[[`Unterschied Von-Neumann- und Harvard-Architektur?`,`Von Neumann: one memory and bus for program and data (bottleneck). Harvard: separate memories/buses for program and data, so both can be accessed in parallel.`],[`Was ist das Zweierkomplement von 6 in 8 Bit?`,`0000 0110 → invert 1111 1001 → +1 → 1111 1010 (= −6).`],[`Wie viele Werte kann man mit n Bit darstellen?`,`2ⁿ (8 bit = 256, 16 bit = 65 536, 32 bit ≈ 4.29·10⁹).`],[`Was ist Little-Endian?`,`The least significant byte is stored at the lowest address (x86).`],[`Was ist der Unterschied zwischen Stack und Heap?`,`Stack: automatic, local variables, freed at function end, fast, small. Heap: manual with malloc/free, lives until free, any size, reachable only via pointers.`],[`Was ist Cache-Speicher?`,`Small fast memory between CPU and RAM that keeps recently used data; exploits temporal and spatial locality.`]]}]}],f=[[`1`,`Welche drei Busse gibt es beim Von-Neumann-Rechner und wofür?`,`Address bus (which memory cell / device), data bus (the value being transferred), control bus (read/write, clock, interrupts).`],[`1`,`Welche Phasen hat der Befehlszyklus?`,`Fetch (load instruction from memory at PC into IR, PC++), decode (control unit interprets the opcode), execute (fetch operands, ALU computes, store result) – then repeat until HALT.`],[`1`,`Was macht das Steuerwerk, was das Rechenwerk?`,`Steuerwerk (control unit): fetches and decodes instructions, controls the sequence (PC, IR). Rechenwerk (ALU): performs arithmetic and logic operations (accumulator).`],[`1`,`Was bedeutet CISC und RISC?`,`Complex vs. reduced instruction set computer: many complex instructions of variable length (x86) vs. few simple fixed-length instructions, one per clock (ARM).`],[`1`,`Was ist der Unterschied zwischen ROM und RAM?`,`ROM: read-only, keeps its content without power (firmware/BIOS). RAM: read-write working memory, volatile (content lost without power).`],[`1`,`Was ist der Unterschied zwischen Compiler und Interpreter?`,`A compiler translates the whole program into machine code before running; an interpreter executes the source statement by statement.`],[`1`,`Wie viele Zeichen umfasst der ASCII-Code?`,`128 (7 bits). 'A' = 65, 'a' = 97, '0' = 48, space = 32.`],[`1`,`Was ist präemptives Multitasking?`,`The operating system takes the CPU away from a process after its time slice and gives it to another – one hanging program cannot block the others.`],[`tools`,`Welche Stufen durchläuft ein C-Programm beim Übersetzen?`,`Preprocessor (#include/#define, comments) → compiler (C → assembly) → assembler (→ object code) → linker (+ libraries → executable).`],[`2.2`,`Wie viele Bytes belegt ein String "Hallo"?`,`6 – five characters plus the terminating '\\0'.`],[`2.2`,`Was gibt printf("%d", '9' - '0'); aus?`,`9 (57 − 48).`],[`2.2`,`Welchen Wert hat die Konstante 012 und 0x1F?`,`012 is octal = 10; 0x1F is hexadecimal = 31.`],[`2.2`,`Was passiert bei int a[5]; a[5] = 1; ?`,`Index 5 is outside (valid 0…4). C does not check: the value is written behind the array and may overwrite another variable (undefined behaviour).`],[`2.2`,`Was ist der Unterschied zwischen #define PI 3.14 und const float PI = 3.14; ?`,`#define is text replacement by the preprocessor (no type, no memory); const defines a typed read-only variable in memory.`],[`2.3`,`Was ergibt 7 / 2 und 7.0 / 2 in C?`,`3 (integer division) and 3.5.`],[`2.3`,`Was ist der Unterschied zwischen = und ==?`,`= assigns a value, == compares and yields 1 or 0.`],[`2.3`,`Was ergibt 5 & 3, 5 | 3, 5 ^ 3?`,`101 & 011 = 001 = 1; 101 | 011 = 111 = 7; 101 ^ 011 = 110 = 6.`],[`2.3`,`Was ergibt 1 << 4 und 100 >> 2?`,`16 (1·2⁴) and 25 (100/4).`],[`2.3`,`Wie setzt, löscht und testet man Bit 3 einer Variablen x?`,`Set: x |= (1<<3); clear: x &= ~(1<<3); test: if (x & (1<<3)) …`],[`2.3`,`Nach int i = 5, k; k = i++; welche Werte haben i und k?`,`k = 5, i = 6 (postfix: old value is used, then incremented).`],[`2.3`,`Was bedeutet Kurzschlussauswertung?`,`In a && b the right side is not evaluated if a is false; in a || b not if a is true.`],[`2.3`,`Was ergibt (int) 3.99?`,`3 – the cast cuts off the decimal places (no rounding).`],[`2.4`,`Was ist der Unterschied zwischen while und do-while?`,`while tests before the body (may run 0 times, kopfgesteuert/abweisend); do-while tests after the body (runs at least once, fußgesteuert).`],[`2.4`,`Was passiert in switch ohne break?`,`Execution falls through into the following cases until a break or the end of the switch.`],[`2.4`,`Was bewirken break und continue in einer Schleife?`,`break leaves the loop immediately; continue skips the rest of the current pass and continues with the next test.`],[`2.4`,`Wie stellt man eine if-else-Anweisung im Struktogramm dar?`,`A block with a triangle on top (condition), divided into a true column and a false column.`],[`2.4`,`Welches Symbol hat eine Verzweigung im Programmablaufplan?`,`A diamond (Raute) with yes/no outputs.`],[`2.4`,`Welcher Datentyp ist im switch-Ausdruck erlaubt?`,`Integer types and char (constant case labels) – no float, no strings.`],[`2.5`,`Was ist ein Funktionsprototyp?`,`A declaration of the function head ending with ; (e.g. float sum(float, float);) so the function can be called before its definition.`],[`2.5`,`Was passiert bei call by value?`,`The argument values are copied into the parameters; changes inside the function do not affect the caller's variables.`],[`2.5`,`Was gibt SQUARE(b+1) mit #define SQUARE(x) x*x für b = 3?`,`7 – the macro expands to b+1*b+1. Use #define SQUARE(x) ((x)*(x)).`],[`2.6`,`Mit welchem Wert werden globale und static Variablen initialisiert?`,`With 0 (if not explicitly initialised). Local auto variables contain garbage.`],[`2.6`,`Was ist eine static-Variable in einer Funktion?`,`A local variable that is created only once and keeps its value between calls (lifetime = whole program, visibility = the function).`],[`2.7`,`Was ist der Unterschied zwischen p, *p und &p?`,`p = the address stored in the pointer; *p = the value at that address; &p = the address of the pointer variable itself.`],[`2.7`,`Um wie viele Bytes erhöht p++ die Adresse bei int *p und char *p?`,`int *: by sizeof(int) = 4; char *: by 1.`],[`2.7`,`Warum braucht scanf den Adressoperator &?`,`scanf must store the value in the caller's variable, so it needs its address (call by reference).`],[`2.7`,`Was ist der Zusammenhang zwischen Arrays und Zeigern?`,`The array name is a constant pointer to the first element: a == &a[0] and a[i] == *(a+i).`],[`2.7`,`Was ist ein NULL-Zeiger?`,`A pointer with the value 0 that points to no object; dereferencing it crashes (segmentation fault).`],[`2.7`,`Wie deklariert man einen Zeiger auf eine Funktion, die float nimmt und float zurückgibt?`,`float (*f)(float);`],[`2.8`,`Warum sollte man gets() nicht benutzen?`,`It does not know the size of the target array; longer input overflows it. Use fgets(s, size, stdin).`],[`2.8`,`Was bedeutet %-10.3f?`,`Floating-point number, 3 decimals, at least 10 characters wide, left-aligned.`],[`2.8`,`Was liefert scanf() zurück?`,`The number of successfully read and assigned values (EOF = −1 at end of input).`],[`2.9`,`Was ist ein Speicherleck (memory leak)?`,`Dynamically allocated memory that is never freed because the pointer to it was lost/overwritten.`],[`2.10`,`Was bedeutet p->x?`,`Access to component x of the struct p points to; short for (*p).x.`],[`2.10`,`Wie erkennt man das Ende einer verketteten Liste?`,`The next pointer of the last element is NULL.`],[`extras`,`Wie wird -1 als 8-Bit-Zweierkomplement dargestellt?`,`1111 1111 (0xFF).`],[`extras`,`Welcher Wertebereich hat signed char und unsigned char?`,`−128 … 127 and 0 … 255.`],[`extras`,`Rechne 0x3F in Dezimal und Binär um.`,`63 = 0011 1111.`],[`extras`,`Wie ist eine float-Zahl nach IEEE 754 aufgebaut?`,`1 sign bit, 8 exponent bits (bias 127), 23 mantissa bits; value = (−1)^s · 1.m · 2^(e−127).`],[`extras`,`Welche Laufzeit hat die binäre Suche?`,`O(log n) – the range is halved in each step (requires sorted data).`]],p=(()=>{let e=[];for(let t of d)for(let n of t.blocks)`qa`in n&&n.qa.forEach(([n,r],i)=>e.push({id:`${t.id}-${i}`,chapter:t.id,q:n,a:r}));return f.forEach(([t,n,r],i)=>e.push({id:`x-${i}`,chapter:t,q:n,a:r})),e})(),m=class e extends Error{constructor(t,n){var r=`KaTeX parse error: `+t,i,a,o=n&&n.loc;if(o&&o.start<=o.end){var s=o.lexer.input;i=o.start,a=o.end,i===s.length?r+=` at end of input: `:r+=` at position `+(i+1)+`: `;var c=s.slice(i,a).replace(/[^]/g,`$&̲`),l=i>15?`…`+s.slice(i-15,i):s.slice(0,i),u=a+15<s.length?s.slice(a,a+15)+`…`:s.slice(a);r+=l+c+u}super(r),this.name=`ParseError`,this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,e.prototype),this.position=i,i!=null&&a!=null&&(this.length=a-i),this.rawMessage=t}},h=/([A-Z])/g,g=e=>e.replace(h,`-$1`).toLowerCase(),_={"&":`&amp;`,">":`&gt;`,"<":`&lt;`,'"':`&quot;`,"'":`&#x27;`},v=/[&><"']/g,y=e=>String(e).replace(v,e=>_[e]),b=e=>e.type===`ordgroup`||e.type===`color`?e.body.length===1?b(e.body[0]):e:e.type===`font`?b(e.body):e,x=new Set([`mathord`,`textord`,`atom`]),S=e=>x.has(b(e).type),ee=e=>{var t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?t[2]!==`:`||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?null:t[1].toLowerCase():`_relative`},te={displayMode:{type:`boolean`,description:`Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.`,cli:`-d, --display-mode`},output:{type:{enum:[`htmlAndMathml`,`html`,`mathml`]},description:`Determines the markup language of the output.`,cli:`-F, --format <type>`},leqno:{type:`boolean`,description:`Render display math in leqno style (left-justified tags).`},fleqn:{type:`boolean`,description:`Render display math flush left.`},throwOnError:{type:`boolean`,default:!0,cli:`-t, --no-throw-on-error`,cliDescription:`Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error.`},errorColor:{type:`string`,default:`#cc0000`,cli:`-c, --error-color <color>`,cliDescription:`A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.`,cliProcessor:e=>`#`+e},macros:{type:`object`,cli:`-m, --macro <def>`,cliDescription:`Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).`,cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:`number`,description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:`--min-rule-thickness <size>`,cliProcessor:parseFloat},colorIsTextColor:{type:`boolean`,description:`Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.`,cli:`-b, --color-is-text-color`},strict:{type:[{enum:[`warn`,`ignore`,`error`]},`boolean`,`function`],description:`Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.`,cli:`-S, --strict`,cliDefault:!1},trust:{type:[`boolean`,`function`],description:`Trust the input, enabling all HTML features such as \\url.`,cli:`-T, --trust`},maxSize:{type:`number`,default:1/0,description:`If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large`,processor:e=>Math.max(0,e),cli:`-s, --max-size <n>`,cliProcessor:parseInt},maxExpand:{type:`number`,default:1e3,description:`Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.`,processor:e=>Math.max(0,e),cli:`-e, --max-expand <n>`,cliProcessor:e=>e===`Infinity`?1/0:parseInt(e)},globalGroup:{type:`boolean`,cli:!1}};function C(e){if(typeof e!=`string`)return e.enum[0];switch(e){case`boolean`:return!1;case`string`:return``;case`number`:return 0;case`object`:return{};default:throw Error(`Unexpected schema type; settings must declare an explicit default.`)}}function ne(e){return Object.prototype.hasOwnProperty.call(e,`default`)&&e.default!==void 0?e.default:C(Array.isArray(e.type)?e.type[0]:e.type)}function w(e,t,n,r){var i=Object.prototype.hasOwnProperty.call(n,t)?n[t]:void 0,a=Object.prototype.hasOwnProperty.call(r,`processor`)?r.processor:void 0;e[t]=i===void 0?ne(r):a?a(i):i}var re=class{constructor(e){e===void 0&&(e={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e||={};for(var t of Object.keys(te)){var n=te[t];n&&w(this,t,e,n)}}isTrusted(e){if(`url`in e&&e.url&&!e.protocol){var t=ee(e.url);if(t==null)return!1;e.protocol=t}return!!(typeof this.trust==`function`?this.trust(e):this.trust)}},ie=class{constructor(e,t,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=t,this.cramped=n}sup(){return de[fe[this.id]]}sub(){return de[pe[this.id]]}fracNum(){return de[me[this.id]]}fracDen(){return de[he[this.id]]}cramp(){return de[ge[this.id]]}text(){return de[_e[this.id]]}isTight(){return this.size>=2}},ae=0,T=1,oe=2,E=3,se=4,ce=5,le=6,ue=7,de=[new ie(ae,0,!1),new ie(T,0,!0),new ie(oe,1,!1),new ie(E,1,!0),new ie(se,2,!1),new ie(ce,2,!0),new ie(le,3,!1),new ie(ue,3,!0)],fe=[se,ce,se,ce,le,ue,le,ue],pe=[ce,ce,ce,ce,ue,ue,ue,ue],me=[oe,E,se,ce,le,ue,le,ue],he=[E,E,ce,ce,ue,ue,ue,ue],ge=[T,T,E,E,ce,ce,ue,ue],_e=[ae,T,oe,E,oe,E,oe,E],D={DISPLAY:de[ae],TEXT:de[oe],SCRIPT:de[se],SCRIPTSCRIPT:de[le]},ve=[{name:`latin`,blocks:[[256,591],[768,879]]},{name:`cyrillic`,blocks:[[1024,1279]]},{name:`armenian`,blocks:[[1328,1423]]},{name:`brahmic`,blocks:[[2304,4255]]},{name:`georgian`,blocks:[[4256,4351]]},{name:`cjk`,blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:`hangul`,blocks:[[44032,55215]]}];function ye(e){for(var t=0;t<ve.length;t++)for(var n=ve[t],r=0;r<n.blocks.length;r++){var i=n.blocks[r];if(e>=i[0]&&e<=i[1])return n.name}return null}var be=[];ve.forEach(e=>e.blocks.forEach(e=>be.push(...e)));function xe(e){for(var t=0;t<be.length;t+=2)if(e>=be[t]&&e<=be[t+1])return!0;return!1}var Se=e=>e+` `+e,O=80,Ce=function(e,t){return`M95,`+(622+e+t)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+e/2.075+` -`+e+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+e)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},we=function(e,t){return`M263,`+(601+e+t)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+` -`+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},Te=function(e,t){return`M983 `+(10+e+t)+`
l`+e/3.13+` -`+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+` `+t+`h400000v`+(40+e)+`h-400000z`},Ee=function(e,t){return`M424,`+(2398+e+t)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+` -`+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+` `+t+`
h400000v`+(40+e)+`h-400000z`},De=function(e,t){return`M473,`+(2713+e+t)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+` -`+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+` `+t+`h400000v`+(40+e)+`H1017.7z`},Oe=function(e){var t=e/2;return`M400000 `+e+` H0 L`+t+` 0 l65 45 L145 `+(e-80)+` H400000z`},ke=function(e,t,n){var r=n-54-t-e;return`M702 `+(e+t)+`H400000`+(40+e)+`
H742v`+r+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+t+`H400000v`+(40+e)+`H742z`},Ae=function(e,t,n){t=1e3*t;var r=``;switch(e){case`sqrtMain`:r=Ce(t,O);break;case`sqrtSize1`:r=we(t,O);break;case`sqrtSize2`:r=Te(t,O);break;case`sqrtSize3`:r=Ee(t,O);break;case`sqrtSize4`:r=De(t,O);break;case`sqrtTall`:r=ke(t,O,n)}return r},je=function(e,t){switch(e){case`⎜`:return Se(`M291 0 H417 V`+t+` H291z`);case`∣`:return Se(`M145 0 H188 V`+t+` H145z`);case`∥`:return Se(`M145 0 H188 V`+t+` H145z`)+Se(`M367 0 H410 V`+t+` H367z`);case`⎟`:return Se(`M457 0 H583 V`+t+` H457z`);case`⎢`:return Se(`M319 0 H403 V`+t+` H319z`);case`⎥`:return Se(`M263 0 H347 V`+t+` H263z`);case`⎪`:return Se(`M384 0 H504 V`+t+` H384z`);case`⏐`:return Se(`M312 0 H355 V`+t+` H312z`);case`‖`:return Se(`M257 0 H300 V`+t+` H257z`)+Se(`M478 0 H521 V`+t+` H478z`);default:return``}},Me={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:Se(`M40 281 V428 H0 V94 H40 V241 H400000 v40z`),leftbracketunder:Se(`M0 0 h120 V290 H399995 v120 H0z`),leftbracketover:Se(`M0 440 h120 V150 H399995 v-120 H0z`),leftmapsto:Se(`M40 281 V448H0V74H40V241H400000v40z`),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:Se(`M0 50 h400000 v40H0z m0 194h40000v40H0z`),midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:Se(`M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`),rightbracketunder:Se(`M399995 0 h-120 V290 H0 v120 H400000z`),rightbracketover:Se(`M399995 440 h-120 V150 H0 v-120 H399995z`),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},Ne=function(e,t){switch(e){case`lbrack`:return`M403 1759 V84 H666 V0 H319 V1759 v`+t+` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+t+` v1759 v84 h84z`;case`rbrack`:return`M347 1759 V0 H0 V84 H263 V1759 v`+t+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+t+` v1759 h84z`;case`vert`:return`M145 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+` v585 h43z`;case`doublevert`:return`M145 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+` v585 h43z
M367 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+t+` v585 h43z`;case`lfloor`:return`M319 602 V0 H403 V602 v`+t+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+t+` v1715 H319z`;case`rfloor`:return`M319 602 V0 H403 V602 v`+t+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+t+` v1715 H319z`;case`lceil`:return`M403 1759 V84 H666 V0 H319 V1759 v`+t+` v602 h84z
M403 1759 V0 H319 V1759 v`+t+` v602 h84z`;case`rceil`:return`M347 1759 V0 H0 V84 H263 V1759 v`+t+` v602 h84z
M347 1759 V0 h-84 V1759 v`+t+` v602 h84z`;case`lparen`:return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(t+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(t+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case`rparen`:return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(t+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(t+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw Error(`Unknown stretchy delimiter.`)}};function Pe(e){return`toText`in e}var Fe=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return this.classes.includes(e)}toNode(){for(var e=document.createDocumentFragment(),t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){for(var e=``,t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e}toText(){return this.children.map(e=>{if(Pe(e))return e.toText();throw Error(`Expected MathDomNode with toText, got `+e.constructor.name)}).join(``)}},Ie={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:1.00375,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:1.00375},Le={ex:!0,em:!0,mu:!0},Re=function(e){return typeof e!=`string`&&(e=e.unit),e in Ie||e in Le||e===`ex`},ze=function(e,t){var n;if(e.unit in Ie)n=Ie[e.unit]/t.fontMetrics().ptPerEm/t.sizeMultiplier;else if(e.unit===`mu`)n=t.fontMetrics().cssEmPerMu;else{var r=t.style.isTight()?t.havingStyle(t.style.text()):t;if(e.unit===`ex`)n=r.fontMetrics().xHeight;else if(e.unit===`em`)n=r.fontMetrics().quad;else throw new m(`Invalid unit: '`+e.unit+`'`);r!==t&&(n*=r.sizeMultiplier/t.sizeMultiplier)}return Math.min(e.number*n,t.maxSize)},k=function(e){return+e.toFixed(4)+`em`},Be=function(e){return e.filter(e=>e).join(` `)},Ve=function(e){var t=``;for(var n of Object.keys(e)){var r=e[n];r!==void 0&&(t+=g(n)+`:`+r+`;`)}return t},He=function(e,t,n){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},t){t.style.isTight()&&this.classes.push(`mtight`);var r=t.getColor();r&&(this.style.color=r)}},Ue=function(e){var t=document.createElement(e);t.className=Be(this.classes),Object.assign(t.style,this.style);for(var n of Object.keys(this.attributes))t.setAttribute(n,this.attributes[n]);for(var r=0;r<this.children.length;r++)t.appendChild(this.children[r].toNode());return t},We=/[\s"'>/=\x00-\x1f]/,Ge=function(e){var t=`<`+e;this.classes.length&&(t+=` class="`+y(Be(this.classes))+`"`);var n=Ve(this.style);n&&(t+=` style="`+y(n)+`"`);for(var r of Object.keys(this.attributes)){if(We.test(r))throw new m(`Invalid attribute name '`+r+`'`);t+=` `+r+`="`+y(this.attributes[r])+`"`}t+=`>`;for(var i=0;i<this.children.length;i++)t+=this.children[i].toMarkup();return t+=`</`+e+`>`},Ke=class{constructor(e,t,n,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,He.call(this,e,n,r),this.children=t||[]}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return this.classes.includes(e)}toNode(){return Ue.call(this,`span`)}toMarkup(){return Ge.call(this,`span`)}},qe=class{constructor(e,t,n,r){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,He.call(this,t,r),this.children=n||[],this.setAttribute(`href`,e)}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return this.classes.includes(e)}toNode(){return Ue.call(this,`a`)}toMarkup(){return Ge.call(this,`a`)}},Je=class{constructor(e,t,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=t,this.src=e,this.classes=[`mord`],this.height=0,this.depth=0,this.maxFontSize=0,this.style=n}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createElement(`img`);return e.src=this.src,e.alt=this.alt,e.className=`mord`,Object.assign(e.style,this.style),e}toMarkup(){var e=`<img src="`+y(this.src)+`" alt="`+y(this.alt)+`"`,t=Ve(this.style);return t&&(e+=` style="`+y(t)+`"`),e+=`'/>`}},Ye={î:`ı̂`,ï:`ı̈`,í:`ı́`,ì:`ı̀`},Xe=class{constructor(e,t,n,r,i,a,o,s){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=t||0,this.depth=n||0,this.italic=r||0,this.skew=i||0,this.width=a||0,this.classes=o||[],this.style=s||{},this.maxFontSize=0;var c=ye(this.text.charCodeAt(0));c&&this.classes.push(c+`_fallback`),/[îïíì]/.test(this.text)&&(this.text=Ye[this.text])}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createTextNode(this.text),t=null;return this.italic>0&&(t=document.createElement(`span`),t.style.marginRight=k(this.italic)),this.classes.length>0&&(t||=document.createElement(`span`),t.className=Be(this.classes)),Object.keys(this.style).length>0&&(t||=document.createElement(`span`),Object.assign(t.style,this.style)),t?(t.appendChild(e),t):e}toMarkup(){var e=!1,t=`<span`;this.classes.length&&(e=!0,t+=` class="`,t+=y(Be(this.classes)),t+=`"`);var n=``;this.italic>0&&(n+=`margin-right:`+k(this.italic)+`;`),n+=Ve(this.style),n&&(e=!0,t+=` style="`+y(n)+`"`);var r=y(this.text);return e?(t+=`>`,t+=r,t+=`</span>`):r}},Ze=class{constructor(e,t){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=t||{}}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);for(var t of Object.keys(this.attributes))e.setAttribute(t,this.attributes[t]);for(var n=0;n<this.children.length;n++)e.appendChild(this.children[n].toNode());return e}toMarkup(){var e=`<svg xmlns="http://www.w3.org/2000/svg"`;for(var t of Object.keys(this.attributes))e+=` `+t+`="`+y(this.attributes[t])+`"`;e+=`>`;for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+=`</svg>`}},Qe=class{constructor(e,t){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=t}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return this.alternate?e.setAttribute(`d`,this.alternate):e.setAttribute(`d`,Me[this.pathName]),e}toMarkup(){return this.alternate?`<path d="`+y(this.alternate)+`"/>`:`<path d="`+y(Me[this.pathName])+`"/>`}},$e=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e=document.createElementNS(`http://www.w3.org/2000/svg`,`line`);for(var t of Object.keys(this.attributes))e.setAttribute(t,this.attributes[t]);return e}toMarkup(){var e=`<line`;for(var t of Object.keys(this.attributes))e+=` `+t+`="`+y(this.attributes[t])+`"`;return e+=`/>`}};function et(e){if(e instanceof Xe)return e;throw Error(`Expected symbolNode but got `+String(e)+`.`)}function tt(e){if(e instanceof Ke)return e;throw Error(`Expected span<HtmlDomNode> but got `+String(e)+`.`)}var nt=e=>e instanceof Ke||e instanceof qe||e instanceof Fe,rt={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},it={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},at={Å:`A`,Ð:`D`,Þ:`o`,å:`a`,ð:`d`,þ:`o`,А:`A`,Б:`B`,В:`B`,Г:`F`,Д:`A`,Е:`E`,Ж:`K`,З:`3`,И:`N`,Й:`N`,К:`K`,Л:`N`,М:`M`,Н:`H`,О:`O`,П:`N`,Р:`P`,С:`C`,Т:`T`,У:`y`,Ф:`O`,Х:`X`,Ц:`U`,Ч:`h`,Ш:`W`,Щ:`W`,Ъ:`B`,Ы:`X`,Ь:`B`,Э:`3`,Ю:`X`,Я:`R`,а:`a`,б:`b`,в:`a`,г:`r`,д:`y`,е:`e`,ж:`m`,з:`e`,и:`n`,й:`n`,к:`n`,л:`n`,м:`m`,н:`n`,о:`o`,п:`n`,р:`p`,с:`c`,т:`o`,у:`y`,ф:`b`,х:`x`,ц:`n`,ч:`n`,ш:`w`,щ:`w`,ъ:`a`,ы:`m`,ь:`a`,э:`e`,ю:`m`,я:`r`};function ot(e,t){rt[e]=t}function st(e,t,n){if(!rt[t])throw Error(`Font metrics not found for font: `+t+`.`);var r=e.charCodeAt(0),i=rt[t][r];if(!i&&e[0]in at&&(r=at[e[0]].charCodeAt(0),i=rt[t][r]),!i&&n===`text`&&xe(r)&&(i=rt[t][77]),i)return{depth:i[0],height:i[1],italic:i[2],skew:i[3],width:i[4]}}var ct={};function lt(e){var t=e>=5?0:e>=3?1:2;if(!ct[t]){var n=ct[t]={cssEmPerMu:it.quad[t]/18};for(var r of Object.keys(it))n[r]=it[r][t]}return ct[t]}var ut={math:{},text:{}};function A(e,t,n,r,i,a){ut[e][i]={font:t,group:n,replace:r},a&&r&&(ut[e][r]=ut[e][i])}var j=`math`,M=`text`,N=`main`,P=`ams`,dt=`accent-token`,F=`bin`,ft=`close`,pt=`inner`,I=`mathord`,mt=`op-token`,ht=`open`,gt=`punct`,L=`rel`,_t=`spacing`,R=`textord`;A(j,N,L,`≡`,`\\equiv`,!0),A(j,N,L,`≺`,`\\prec`,!0),A(j,N,L,`≻`,`\\succ`,!0),A(j,N,L,`∼`,`\\sim`,!0),A(j,N,L,`⊥`,`\\perp`),A(j,N,L,`⪯`,`\\preceq`,!0),A(j,N,L,`⪰`,`\\succeq`,!0),A(j,N,L,`≃`,`\\simeq`,!0),A(j,N,L,`∣`,`\\mid`,!0),A(j,N,L,`≪`,`\\ll`,!0),A(j,N,L,`≫`,`\\gg`,!0),A(j,N,L,`≍`,`\\asymp`,!0),A(j,N,L,`∥`,`\\parallel`),A(j,N,L,`⋈`,`\\bowtie`,!0),A(j,N,L,`⌣`,`\\smile`,!0),A(j,N,L,`⊑`,`\\sqsubseteq`,!0),A(j,N,L,`⊒`,`\\sqsupseteq`,!0),A(j,N,L,`≐`,`\\doteq`,!0),A(j,N,L,`⌢`,`\\frown`,!0),A(j,N,L,`∋`,`\\ni`,!0),A(j,N,L,`∝`,`\\propto`,!0),A(j,N,L,`⊢`,`\\vdash`,!0),A(j,N,L,`⊣`,`\\dashv`,!0),A(j,N,L,`∋`,`\\owns`),A(j,N,gt,`.`,`\\ldotp`),A(j,N,gt,`⋅`,`\\cdotp`),A(j,N,gt,`⋅`,`·`),A(M,N,R,`⋅`,`·`),A(j,N,R,`#`,`\\#`),A(M,N,R,`#`,`\\#`),A(j,N,R,`&`,`\\&`),A(M,N,R,`&`,`\\&`),A(j,N,R,`ℵ`,`\\aleph`,!0),A(j,N,R,`∀`,`\\forall`,!0),A(j,N,R,`ℏ`,`\\hbar`,!0),A(j,N,R,`∃`,`\\exists`,!0),A(j,N,R,`∇`,`\\nabla`,!0),A(j,N,R,`♭`,`\\flat`,!0),A(j,N,R,`ℓ`,`\\ell`,!0),A(j,N,R,`♮`,`\\natural`,!0),A(j,N,R,`♣`,`\\clubsuit`,!0),A(j,N,R,`℘`,`\\wp`,!0),A(j,N,R,`♯`,`\\sharp`,!0),A(j,N,R,`♢`,`\\diamondsuit`,!0),A(j,N,R,`ℜ`,`\\Re`,!0),A(j,N,R,`♡`,`\\heartsuit`,!0),A(j,N,R,`ℑ`,`\\Im`,!0),A(j,N,R,`♠`,`\\spadesuit`,!0),A(j,N,R,`§`,`\\S`,!0),A(M,N,R,`§`,`\\S`),A(j,N,R,`¶`,`\\P`,!0),A(M,N,R,`¶`,`\\P`),A(j,N,R,`†`,`\\dag`),A(M,N,R,`†`,`\\dag`),A(M,N,R,`†`,`\\textdagger`),A(j,N,R,`‡`,`\\ddag`),A(M,N,R,`‡`,`\\ddag`),A(M,N,R,`‡`,`\\textdaggerdbl`),A(j,N,ft,`⎱`,`\\rmoustache`,!0),A(j,N,ht,`⎰`,`\\lmoustache`,!0),A(j,N,ft,`⟯`,`\\rgroup`,!0),A(j,N,ht,`⟮`,`\\lgroup`,!0),A(j,N,F,`∓`,`\\mp`,!0),A(j,N,F,`⊖`,`\\ominus`,!0),A(j,N,F,`⊎`,`\\uplus`,!0),A(j,N,F,`⊓`,`\\sqcap`,!0),A(j,N,F,`∗`,`\\ast`),A(j,N,F,`⊔`,`\\sqcup`,!0),A(j,N,F,`◯`,`\\bigcirc`,!0),A(j,N,F,`∙`,`\\bullet`,!0),A(j,N,F,`‡`,`\\ddagger`),A(j,N,F,`≀`,`\\wr`,!0),A(j,N,F,`⨿`,`\\amalg`),A(j,N,F,`&`,`\\And`),A(j,N,L,`⟵`,`\\longleftarrow`,!0),A(j,N,L,`⇐`,`\\Leftarrow`,!0),A(j,N,L,`⟸`,`\\Longleftarrow`,!0),A(j,N,L,`⟶`,`\\longrightarrow`,!0),A(j,N,L,`⇒`,`\\Rightarrow`,!0),A(j,N,L,`⟹`,`\\Longrightarrow`,!0),A(j,N,L,`↔`,`\\leftrightarrow`,!0),A(j,N,L,`⟷`,`\\longleftrightarrow`,!0),A(j,N,L,`⇔`,`\\Leftrightarrow`,!0),A(j,N,L,`⟺`,`\\Longleftrightarrow`,!0),A(j,N,L,`↦`,`\\mapsto`,!0),A(j,N,L,`⟼`,`\\longmapsto`,!0),A(j,N,L,`↗`,`\\nearrow`,!0),A(j,N,L,`↩`,`\\hookleftarrow`,!0),A(j,N,L,`↪`,`\\hookrightarrow`,!0),A(j,N,L,`↘`,`\\searrow`,!0),A(j,N,L,`↼`,`\\leftharpoonup`,!0),A(j,N,L,`⇀`,`\\rightharpoonup`,!0),A(j,N,L,`↙`,`\\swarrow`,!0),A(j,N,L,`↽`,`\\leftharpoondown`,!0),A(j,N,L,`⇁`,`\\rightharpoondown`,!0),A(j,N,L,`↖`,`\\nwarrow`,!0),A(j,N,L,`⇌`,`\\rightleftharpoons`,!0),A(j,P,L,`≮`,`\\nless`,!0),A(j,P,L,``,`\\@nleqslant`),A(j,P,L,``,`\\@nleqq`),A(j,P,L,`⪇`,`\\lneq`,!0),A(j,P,L,`≨`,`\\lneqq`,!0),A(j,P,L,``,`\\@lvertneqq`),A(j,P,L,`⋦`,`\\lnsim`,!0),A(j,P,L,`⪉`,`\\lnapprox`,!0),A(j,P,L,`⊀`,`\\nprec`,!0),A(j,P,L,`⋠`,`\\npreceq`,!0),A(j,P,L,`⋨`,`\\precnsim`,!0),A(j,P,L,`⪹`,`\\precnapprox`,!0),A(j,P,L,`≁`,`\\nsim`,!0),A(j,P,L,``,`\\@nshortmid`),A(j,P,L,`∤`,`\\nmid`,!0),A(j,P,L,`⊬`,`\\nvdash`,!0),A(j,P,L,`⊭`,`\\nvDash`,!0),A(j,P,L,`⋪`,`\\ntriangleleft`),A(j,P,L,`⋬`,`\\ntrianglelefteq`,!0),A(j,P,L,`⊊`,`\\subsetneq`,!0),A(j,P,L,``,`\\@varsubsetneq`),A(j,P,L,`⫋`,`\\subsetneqq`,!0),A(j,P,L,``,`\\@varsubsetneqq`),A(j,P,L,`≯`,`\\ngtr`,!0),A(j,P,L,``,`\\@ngeqslant`),A(j,P,L,``,`\\@ngeqq`),A(j,P,L,`⪈`,`\\gneq`,!0),A(j,P,L,`≩`,`\\gneqq`,!0),A(j,P,L,``,`\\@gvertneqq`),A(j,P,L,`⋧`,`\\gnsim`,!0),A(j,P,L,`⪊`,`\\gnapprox`,!0),A(j,P,L,`⊁`,`\\nsucc`,!0),A(j,P,L,`⋡`,`\\nsucceq`,!0),A(j,P,L,`⋩`,`\\succnsim`,!0),A(j,P,L,`⪺`,`\\succnapprox`,!0),A(j,P,L,`≆`,`\\ncong`,!0),A(j,P,L,``,`\\@nshortparallel`),A(j,P,L,`∦`,`\\nparallel`,!0),A(j,P,L,`⊯`,`\\nVDash`,!0),A(j,P,L,`⋫`,`\\ntriangleright`),A(j,P,L,`⋭`,`\\ntrianglerighteq`,!0),A(j,P,L,``,`\\@nsupseteqq`),A(j,P,L,`⊋`,`\\supsetneq`,!0),A(j,P,L,``,`\\@varsupsetneq`),A(j,P,L,`⫌`,`\\supsetneqq`,!0),A(j,P,L,``,`\\@varsupsetneqq`),A(j,P,L,`⊮`,`\\nVdash`,!0),A(j,P,L,`⪵`,`\\precneqq`,!0),A(j,P,L,`⪶`,`\\succneqq`,!0),A(j,P,L,``,`\\@nsubseteqq`),A(j,P,F,`⊴`,`\\unlhd`),A(j,P,F,`⊵`,`\\unrhd`),A(j,P,L,`↚`,`\\nleftarrow`,!0),A(j,P,L,`↛`,`\\nrightarrow`,!0),A(j,P,L,`⇍`,`\\nLeftarrow`,!0),A(j,P,L,`⇏`,`\\nRightarrow`,!0),A(j,P,L,`↮`,`\\nleftrightarrow`,!0),A(j,P,L,`⇎`,`\\nLeftrightarrow`,!0),A(j,P,L,`△`,`\\vartriangle`),A(j,P,R,`ℏ`,`\\hslash`),A(j,P,R,`▽`,`\\triangledown`),A(j,P,R,`◊`,`\\lozenge`),A(j,P,R,`Ⓢ`,`\\circledS`),A(j,P,R,`®`,`\\circledR`),A(M,P,R,`®`,`\\circledR`),A(j,P,R,`∡`,`\\measuredangle`,!0),A(j,P,R,`∄`,`\\nexists`),A(j,P,R,`℧`,`\\mho`),A(j,P,R,`Ⅎ`,`\\Finv`,!0),A(j,P,R,`⅁`,`\\Game`,!0),A(j,P,R,`‵`,`\\backprime`),A(j,P,R,`▲`,`\\blacktriangle`),A(j,P,R,`▼`,`\\blacktriangledown`),A(j,P,R,`■`,`\\blacksquare`),A(j,P,R,`⧫`,`\\blacklozenge`),A(j,P,R,`★`,`\\bigstar`),A(j,P,R,`∢`,`\\sphericalangle`,!0),A(j,P,R,`∁`,`\\complement`,!0),A(j,P,R,`ð`,`\\eth`,!0),A(M,N,R,`ð`,`ð`),A(j,P,R,`╱`,`\\diagup`),A(j,P,R,`╲`,`\\diagdown`),A(j,P,R,`□`,`\\square`),A(j,P,R,`□`,`\\Box`),A(j,P,R,`◊`,`\\Diamond`),A(j,P,R,`¥`,`\\yen`,!0),A(M,P,R,`¥`,`\\yen`,!0),A(j,P,R,`✓`,`\\checkmark`,!0),A(M,P,R,`✓`,`\\checkmark`),A(j,P,R,`ℶ`,`\\beth`,!0),A(j,P,R,`ℸ`,`\\daleth`,!0),A(j,P,R,`ℷ`,`\\gimel`,!0),A(j,P,R,`ϝ`,`\\digamma`,!0),A(j,P,R,`ϰ`,`\\varkappa`),A(j,P,ht,`┌`,`\\@ulcorner`,!0),A(j,P,ft,`┐`,`\\@urcorner`,!0),A(j,P,ht,`└`,`\\@llcorner`,!0),A(j,P,ft,`┘`,`\\@lrcorner`,!0),A(j,P,L,`≦`,`\\leqq`,!0),A(j,P,L,`⩽`,`\\leqslant`,!0),A(j,P,L,`⪕`,`\\eqslantless`,!0),A(j,P,L,`≲`,`\\lesssim`,!0),A(j,P,L,`⪅`,`\\lessapprox`,!0),A(j,P,L,`≊`,`\\approxeq`,!0),A(j,P,F,`⋖`,`\\lessdot`),A(j,P,L,`⋘`,`\\lll`,!0),A(j,P,L,`≶`,`\\lessgtr`,!0),A(j,P,L,`⋚`,`\\lesseqgtr`,!0),A(j,P,L,`⪋`,`\\lesseqqgtr`,!0),A(j,P,L,`≑`,`\\doteqdot`),A(j,P,L,`≓`,`\\risingdotseq`,!0),A(j,P,L,`≒`,`\\fallingdotseq`,!0),A(j,P,L,`∽`,`\\backsim`,!0),A(j,P,L,`⋍`,`\\backsimeq`,!0),A(j,P,L,`⫅`,`\\subseteqq`,!0),A(j,P,L,`⋐`,`\\Subset`,!0),A(j,P,L,`⊏`,`\\sqsubset`,!0),A(j,P,L,`≼`,`\\preccurlyeq`,!0),A(j,P,L,`⋞`,`\\curlyeqprec`,!0),A(j,P,L,`≾`,`\\precsim`,!0),A(j,P,L,`⪷`,`\\precapprox`,!0),A(j,P,L,`⊲`,`\\vartriangleleft`),A(j,P,L,`⊴`,`\\trianglelefteq`),A(j,P,L,`⊨`,`\\vDash`,!0),A(j,P,L,`⊪`,`\\Vvdash`,!0),A(j,P,L,`⌣`,`\\smallsmile`),A(j,P,L,`⌢`,`\\smallfrown`),A(j,P,L,`≏`,`\\bumpeq`,!0),A(j,P,L,`≎`,`\\Bumpeq`,!0),A(j,P,L,`≧`,`\\geqq`,!0),A(j,P,L,`⩾`,`\\geqslant`,!0),A(j,P,L,`⪖`,`\\eqslantgtr`,!0),A(j,P,L,`≳`,`\\gtrsim`,!0),A(j,P,L,`⪆`,`\\gtrapprox`,!0),A(j,P,F,`⋗`,`\\gtrdot`),A(j,P,L,`⋙`,`\\ggg`,!0),A(j,P,L,`≷`,`\\gtrless`,!0),A(j,P,L,`⋛`,`\\gtreqless`,!0),A(j,P,L,`⪌`,`\\gtreqqless`,!0),A(j,P,L,`≖`,`\\eqcirc`,!0),A(j,P,L,`≗`,`\\circeq`,!0),A(j,P,L,`≜`,`\\triangleq`,!0),A(j,P,L,`∼`,`\\thicksim`),A(j,P,L,`≈`,`\\thickapprox`),A(j,P,L,`⫆`,`\\supseteqq`,!0),A(j,P,L,`⋑`,`\\Supset`,!0),A(j,P,L,`⊐`,`\\sqsupset`,!0),A(j,P,L,`≽`,`\\succcurlyeq`,!0),A(j,P,L,`⋟`,`\\curlyeqsucc`,!0),A(j,P,L,`≿`,`\\succsim`,!0),A(j,P,L,`⪸`,`\\succapprox`,!0),A(j,P,L,`⊳`,`\\vartriangleright`),A(j,P,L,`⊵`,`\\trianglerighteq`),A(j,P,L,`⊩`,`\\Vdash`,!0),A(j,P,L,`∣`,`\\shortmid`),A(j,P,L,`∥`,`\\shortparallel`),A(j,P,L,`≬`,`\\between`,!0),A(j,P,L,`⋔`,`\\pitchfork`,!0),A(j,P,L,`∝`,`\\varpropto`),A(j,P,L,`◀`,`\\blacktriangleleft`),A(j,P,L,`∴`,`\\therefore`,!0),A(j,P,L,`∍`,`\\backepsilon`),A(j,P,L,`▶`,`\\blacktriangleright`),A(j,P,L,`∵`,`\\because`,!0),A(j,P,L,`⋘`,`\\llless`),A(j,P,L,`⋙`,`\\gggtr`),A(j,P,F,`⊲`,`\\lhd`),A(j,P,F,`⊳`,`\\rhd`),A(j,P,L,`≂`,`\\eqsim`,!0),A(j,N,L,`⋈`,`\\Join`),A(j,P,L,`≑`,`\\Doteq`,!0),A(j,P,F,`∔`,`\\dotplus`,!0),A(j,P,F,`∖`,`\\smallsetminus`),A(j,P,F,`⋒`,`\\Cap`,!0),A(j,P,F,`⋓`,`\\Cup`,!0),A(j,P,F,`⩞`,`\\doublebarwedge`,!0),A(j,P,F,`⊟`,`\\boxminus`,!0),A(j,P,F,`⊞`,`\\boxplus`,!0),A(j,P,F,`⋇`,`\\divideontimes`,!0),A(j,P,F,`⋉`,`\\ltimes`,!0),A(j,P,F,`⋊`,`\\rtimes`,!0),A(j,P,F,`⋋`,`\\leftthreetimes`,!0),A(j,P,F,`⋌`,`\\rightthreetimes`,!0),A(j,P,F,`⋏`,`\\curlywedge`,!0),A(j,P,F,`⋎`,`\\curlyvee`,!0),A(j,P,F,`⊝`,`\\circleddash`,!0),A(j,P,F,`⊛`,`\\circledast`,!0),A(j,P,F,`⋅`,`\\centerdot`),A(j,P,F,`⊺`,`\\intercal`,!0),A(j,P,F,`⋒`,`\\doublecap`),A(j,P,F,`⋓`,`\\doublecup`),A(j,P,F,`⊠`,`\\boxtimes`,!0),A(j,P,L,`⇢`,`\\dashrightarrow`,!0),A(j,P,L,`⇠`,`\\dashleftarrow`,!0),A(j,P,L,`⇇`,`\\leftleftarrows`,!0),A(j,P,L,`⇆`,`\\leftrightarrows`,!0),A(j,P,L,`⇚`,`\\Lleftarrow`,!0),A(j,P,L,`↞`,`\\twoheadleftarrow`,!0),A(j,P,L,`↢`,`\\leftarrowtail`,!0),A(j,P,L,`↫`,`\\looparrowleft`,!0),A(j,P,L,`⇋`,`\\leftrightharpoons`,!0),A(j,P,L,`↶`,`\\curvearrowleft`,!0),A(j,P,L,`↺`,`\\circlearrowleft`,!0),A(j,P,L,`↰`,`\\Lsh`,!0),A(j,P,L,`⇈`,`\\upuparrows`,!0),A(j,P,L,`↿`,`\\upharpoonleft`,!0),A(j,P,L,`⇃`,`\\downharpoonleft`,!0),A(j,N,L,`⊶`,`\\origof`,!0),A(j,N,L,`⊷`,`\\imageof`,!0),A(j,P,L,`⊸`,`\\multimap`,!0),A(j,P,L,`↭`,`\\leftrightsquigarrow`,!0),A(j,P,L,`⇉`,`\\rightrightarrows`,!0),A(j,P,L,`⇄`,`\\rightleftarrows`,!0),A(j,P,L,`↠`,`\\twoheadrightarrow`,!0),A(j,P,L,`↣`,`\\rightarrowtail`,!0),A(j,P,L,`↬`,`\\looparrowright`,!0),A(j,P,L,`↷`,`\\curvearrowright`,!0),A(j,P,L,`↻`,`\\circlearrowright`,!0),A(j,P,L,`↱`,`\\Rsh`,!0),A(j,P,L,`⇊`,`\\downdownarrows`,!0),A(j,P,L,`↾`,`\\upharpoonright`,!0),A(j,P,L,`⇂`,`\\downharpoonright`,!0),A(j,P,L,`⇝`,`\\rightsquigarrow`,!0),A(j,P,L,`⇝`,`\\leadsto`),A(j,P,L,`⇛`,`\\Rrightarrow`,!0),A(j,P,L,`↾`,`\\restriction`),A(j,N,R,`‘`,"`"),A(j,N,R,`$`,`\\$`),A(M,N,R,`$`,`\\$`),A(M,N,R,`$`,`\\textdollar`),A(j,N,R,`%`,`\\%`),A(M,N,R,`%`,`\\%`),A(j,N,R,`_`,`\\_`),A(M,N,R,`_`,`\\_`),A(M,N,R,`_`,`\\textunderscore`),A(j,N,R,`∠`,`\\angle`,!0),A(j,N,R,`∞`,`\\infty`,!0),A(j,N,R,`′`,`\\prime`),A(j,N,R,`△`,`\\triangle`),A(j,N,R,`Γ`,`\\Gamma`,!0),A(j,N,R,`Δ`,`\\Delta`,!0),A(j,N,R,`Θ`,`\\Theta`,!0),A(j,N,R,`Λ`,`\\Lambda`,!0),A(j,N,R,`Ξ`,`\\Xi`,!0),A(j,N,R,`Π`,`\\Pi`,!0),A(j,N,R,`Σ`,`\\Sigma`,!0),A(j,N,R,`Υ`,`\\Upsilon`,!0),A(j,N,R,`Φ`,`\\Phi`,!0),A(j,N,R,`Ψ`,`\\Psi`,!0),A(j,N,R,`Ω`,`\\Omega`,!0),A(j,N,R,`A`,`Α`),A(j,N,R,`B`,`Β`),A(j,N,R,`E`,`Ε`),A(j,N,R,`Z`,`Ζ`),A(j,N,R,`H`,`Η`),A(j,N,R,`I`,`Ι`),A(j,N,R,`K`,`Κ`),A(j,N,R,`M`,`Μ`),A(j,N,R,`N`,`Ν`),A(j,N,R,`O`,`Ο`),A(j,N,R,`P`,`Ρ`),A(j,N,R,`T`,`Τ`),A(j,N,R,`X`,`Χ`),A(j,N,R,`¬`,`\\neg`,!0),A(j,N,R,`¬`,`\\lnot`),A(j,N,R,`⊤`,`\\top`),A(j,N,R,`⊥`,`\\bot`),A(j,N,R,`∅`,`\\emptyset`),A(j,P,R,`∅`,`\\varnothing`),A(j,N,I,`α`,`\\alpha`,!0),A(j,N,I,`β`,`\\beta`,!0),A(j,N,I,`γ`,`\\gamma`,!0),A(j,N,I,`δ`,`\\delta`,!0),A(j,N,I,`ϵ`,`\\epsilon`,!0),A(j,N,I,`ζ`,`\\zeta`,!0),A(j,N,I,`η`,`\\eta`,!0),A(j,N,I,`θ`,`\\theta`,!0),A(j,N,I,`ι`,`\\iota`,!0),A(j,N,I,`κ`,`\\kappa`,!0),A(j,N,I,`λ`,`\\lambda`,!0),A(j,N,I,`μ`,`\\mu`,!0),A(j,N,I,`ν`,`\\nu`,!0),A(j,N,I,`ξ`,`\\xi`,!0),A(j,N,I,`ο`,`\\omicron`,!0),A(j,N,I,`π`,`\\pi`,!0),A(j,N,I,`ρ`,`\\rho`,!0),A(j,N,I,`σ`,`\\sigma`,!0),A(j,N,I,`τ`,`\\tau`,!0),A(j,N,I,`υ`,`\\upsilon`,!0),A(j,N,I,`ϕ`,`\\phi`,!0),A(j,N,I,`χ`,`\\chi`,!0),A(j,N,I,`ψ`,`\\psi`,!0),A(j,N,I,`ω`,`\\omega`,!0),A(j,N,I,`ε`,`\\varepsilon`,!0),A(j,N,I,`ϑ`,`\\vartheta`,!0),A(j,N,I,`ϖ`,`\\varpi`,!0),A(j,N,I,`ϱ`,`\\varrho`,!0),A(j,N,I,`ς`,`\\varsigma`,!0),A(j,N,I,`φ`,`\\varphi`,!0),A(j,N,F,`∗`,`*`,!0),A(j,N,F,`+`,`+`),A(j,N,F,`−`,`-`,!0),A(j,N,F,`⋅`,`\\cdot`,!0),A(j,N,F,`∘`,`\\circ`,!0),A(j,N,F,`÷`,`\\div`,!0),A(j,N,F,`±`,`\\pm`,!0),A(j,N,F,`×`,`\\times`,!0),A(j,N,F,`∩`,`\\cap`,!0),A(j,N,F,`∪`,`\\cup`,!0),A(j,N,F,`∖`,`\\setminus`,!0),A(j,N,F,`∧`,`\\land`),A(j,N,F,`∨`,`\\lor`),A(j,N,F,`∧`,`\\wedge`,!0),A(j,N,F,`∨`,`\\vee`,!0),A(j,N,R,`√`,`\\surd`),A(j,N,ht,`⟨`,`\\langle`,!0),A(j,N,ht,`∣`,`\\lvert`),A(j,N,ht,`∥`,`\\lVert`),A(j,N,ft,`?`,`?`),A(j,N,ft,`!`,`!`),A(j,N,ft,`⟩`,`\\rangle`,!0),A(j,N,ft,`∣`,`\\rvert`),A(j,N,ft,`∥`,`\\rVert`),A(j,N,L,`=`,`=`),A(j,N,L,`:`,`:`),A(j,N,L,`≈`,`\\approx`,!0),A(j,N,L,`≅`,`\\cong`,!0),A(j,N,L,`≥`,`\\ge`),A(j,N,L,`≥`,`\\geq`,!0),A(j,N,L,`←`,`\\gets`),A(j,N,L,`>`,`\\gt`,!0),A(j,N,L,`∈`,`\\in`,!0),A(j,N,L,``,`\\@not`),A(j,N,L,`⊂`,`\\subset`,!0),A(j,N,L,`⊃`,`\\supset`,!0),A(j,N,L,`⊆`,`\\subseteq`,!0),A(j,N,L,`⊇`,`\\supseteq`,!0),A(j,P,L,`⊈`,`\\nsubseteq`,!0),A(j,P,L,`⊉`,`\\nsupseteq`,!0),A(j,N,L,`⊨`,`\\models`),A(j,N,L,`←`,`\\leftarrow`,!0),A(j,N,L,`≤`,`\\le`),A(j,N,L,`≤`,`\\leq`,!0),A(j,N,L,`<`,`\\lt`,!0),A(j,N,L,`→`,`\\rightarrow`,!0),A(j,N,L,`→`,`\\to`),A(j,P,L,`≱`,`\\ngeq`,!0),A(j,P,L,`≰`,`\\nleq`,!0),A(j,N,_t,`\xA0`,`\\ `),A(j,N,_t,`\xA0`,`\\space`),A(j,N,_t,`\xA0`,`\\nobreakspace`),A(M,N,_t,`\xA0`,`\\ `),A(M,N,_t,`\xA0`,` `),A(M,N,_t,`\xA0`,`\\space`),A(M,N,_t,`\xA0`,`\\nobreakspace`),A(j,N,_t,``,`\\nobreak`),A(j,N,_t,``,`\\allowbreak`),A(j,N,gt,`,`,`,`),A(j,N,gt,`;`,`;`),A(j,P,F,`⊼`,`\\barwedge`,!0),A(j,P,F,`⊻`,`\\veebar`,!0),A(j,N,F,`⊙`,`\\odot`,!0),A(j,N,F,`⊕`,`\\oplus`,!0),A(j,N,F,`⊗`,`\\otimes`,!0),A(j,N,R,`∂`,`\\partial`,!0),A(j,N,F,`⊘`,`\\oslash`,!0),A(j,P,F,`⊚`,`\\circledcirc`,!0),A(j,P,F,`⊡`,`\\boxdot`,!0),A(j,N,F,`△`,`\\bigtriangleup`),A(j,N,F,`▽`,`\\bigtriangledown`),A(j,N,F,`†`,`\\dagger`),A(j,N,F,`⋄`,`\\diamond`),A(j,N,F,`⋆`,`\\star`),A(j,N,F,`◃`,`\\triangleleft`),A(j,N,F,`▹`,`\\triangleright`),A(j,N,ht,`{`,`\\{`),A(M,N,R,`{`,`\\{`),A(M,N,R,`{`,`\\textbraceleft`),A(j,N,ft,`}`,`\\}`),A(M,N,R,`}`,`\\}`),A(M,N,R,`}`,`\\textbraceright`),A(j,N,ht,`{`,`\\lbrace`),A(j,N,ft,`}`,`\\rbrace`),A(j,N,ht,`[`,`\\lbrack`,!0),A(M,N,R,`[`,`\\lbrack`,!0),A(j,N,ft,`]`,`\\rbrack`,!0),A(M,N,R,`]`,`\\rbrack`,!0),A(j,N,ht,`(`,`\\lparen`,!0),A(j,N,ft,`)`,`\\rparen`,!0),A(M,N,R,`<`,`\\textless`,!0),A(M,N,R,`>`,`\\textgreater`,!0),A(j,N,ht,`⌊`,`\\lfloor`,!0),A(j,N,ft,`⌋`,`\\rfloor`,!0),A(j,N,ht,`⌈`,`\\lceil`,!0),A(j,N,ft,`⌉`,`\\rceil`,!0),A(j,N,R,`\\`,`\\backslash`),A(j,N,R,`∣`,`|`),A(j,N,R,`∣`,`\\vert`),A(M,N,R,`|`,`\\textbar`,!0),A(j,N,R,`∥`,`\\|`),A(j,N,R,`∥`,`\\Vert`),A(M,N,R,`∥`,`\\textbardbl`),A(M,N,R,`~`,`\\textasciitilde`),A(M,N,R,`\\`,`\\textbackslash`),A(M,N,R,`^`,`\\textasciicircum`),A(j,N,L,`↑`,`\\uparrow`,!0),A(j,N,L,`⇑`,`\\Uparrow`,!0),A(j,N,L,`↓`,`\\downarrow`,!0),A(j,N,L,`⇓`,`\\Downarrow`,!0),A(j,N,L,`↕`,`\\updownarrow`,!0),A(j,N,L,`⇕`,`\\Updownarrow`,!0),A(j,N,mt,`∐`,`\\coprod`),A(j,N,mt,`⋁`,`\\bigvee`),A(j,N,mt,`⋀`,`\\bigwedge`),A(j,N,mt,`⨄`,`\\biguplus`),A(j,N,mt,`⋂`,`\\bigcap`),A(j,N,mt,`⋃`,`\\bigcup`),A(j,N,mt,`∫`,`\\int`),A(j,N,mt,`∫`,`\\intop`),A(j,N,mt,`∬`,`\\iint`),A(j,N,mt,`∭`,`\\iiint`),A(j,N,mt,`∏`,`\\prod`),A(j,N,mt,`∑`,`\\sum`),A(j,N,mt,`⨂`,`\\bigotimes`),A(j,N,mt,`⨁`,`\\bigoplus`),A(j,N,mt,`⨀`,`\\bigodot`),A(j,N,mt,`∮`,`\\oint`),A(j,N,mt,`∯`,`\\oiint`),A(j,N,mt,`∰`,`\\oiiint`),A(j,N,mt,`⨆`,`\\bigsqcup`),A(j,N,mt,`∫`,`\\smallint`),A(M,N,pt,`…`,`\\textellipsis`),A(j,N,pt,`…`,`\\mathellipsis`),A(M,N,pt,`…`,`\\ldots`,!0),A(j,N,pt,`…`,`\\ldots`,!0),A(j,N,pt,`⋯`,`\\@cdots`,!0),A(j,N,pt,`⋱`,`\\ddots`,!0),A(j,N,R,`⋮`,`\\varvdots`),A(M,N,R,`⋮`,`\\varvdots`),A(j,N,dt,`ˊ`,`\\acute`),A(j,N,dt,`ˋ`,`\\grave`),A(j,N,dt,`¨`,`\\ddot`),A(j,N,dt,`~`,`\\tilde`),A(j,N,dt,`ˉ`,`\\bar`),A(j,N,dt,`˘`,`\\breve`),A(j,N,dt,`ˇ`,`\\check`),A(j,N,dt,`^`,`\\hat`),A(j,N,dt,`⃗`,`\\vec`),A(j,N,dt,`˙`,`\\dot`),A(j,N,dt,`˚`,`\\mathring`),A(j,N,I,``,`\\@imath`),A(j,N,I,``,`\\@jmath`),A(j,N,R,`ı`,`ı`),A(j,N,R,`ȷ`,`ȷ`),A(M,N,R,`ı`,`\\i`,!0),A(M,N,R,`ȷ`,`\\j`,!0),A(M,N,R,`ß`,`\\ss`,!0),A(M,N,R,`æ`,`\\ae`,!0),A(M,N,R,`œ`,`\\oe`,!0),A(M,N,R,`ø`,`\\o`,!0),A(M,N,R,`Æ`,`\\AE`,!0),A(M,N,R,`Œ`,`\\OE`,!0),A(M,N,R,`Ø`,`\\O`,!0),A(M,N,dt,`ˊ`,`\\'`),A(M,N,dt,`ˋ`,"\\`"),A(M,N,dt,`ˆ`,`\\^`),A(M,N,dt,`˜`,`\\~`),A(M,N,dt,`ˉ`,`\\=`),A(M,N,dt,`˘`,`\\u`),A(M,N,dt,`˙`,`\\.`),A(M,N,dt,`¸`,`\\c`),A(M,N,dt,`˚`,`\\r`),A(M,N,dt,`ˇ`,`\\v`),A(M,N,dt,`¨`,`\\"`),A(M,N,dt,`˝`,`\\H`),A(M,N,dt,`◯`,`\\textcircled`);var vt={"--":!0,"---":!0,"``":!0,"''":!0};A(M,N,R,`–`,`--`,!0),A(M,N,R,`–`,`\\textendash`),A(M,N,R,`—`,`---`,!0),A(M,N,R,`—`,`\\textemdash`),A(M,N,R,`‘`,"`",!0),A(M,N,R,`‘`,`\\textquoteleft`),A(M,N,R,`’`,`'`,!0),A(M,N,R,`’`,`\\textquoteright`),A(M,N,R,`“`,"``",!0),A(M,N,R,`“`,`\\textquotedblleft`),A(M,N,R,`”`,`''`,!0),A(M,N,R,`”`,`\\textquotedblright`),A(j,N,R,`°`,`\\degree`,!0),A(M,N,R,`°`,`\\degree`),A(M,N,R,`°`,`\\textdegree`,!0),A(j,N,R,`£`,`\\pounds`),A(j,N,R,`£`,`\\mathsterling`,!0),A(M,N,R,`£`,`\\pounds`),A(M,N,R,`£`,`\\textsterling`,!0),A(j,P,R,`✠`,`\\maltese`),A(M,P,R,`✠`,`\\maltese`);for(var yt=`0123456789/@."`,bt=0;bt<yt.length;bt++){var xt=yt.charAt(bt);A(j,N,R,xt,xt)}for(var St=`0123456789!@*()-=+";:?/.,`,Ct=0;Ct<St.length;Ct++){var wt=St.charAt(Ct);A(M,N,R,wt,wt)}for(var Tt=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`,Et=0;Et<Tt.length;Et++){var Dt=Tt.charAt(Et);A(j,N,I,Dt,Dt),A(M,N,R,Dt,Dt)}A(j,P,R,`C`,`ℂ`),A(M,P,R,`C`,`ℂ`),A(j,P,R,`H`,`ℍ`),A(M,P,R,`H`,`ℍ`),A(j,P,R,`N`,`ℕ`),A(M,P,R,`N`,`ℕ`),A(j,P,R,`P`,`ℙ`),A(M,P,R,`P`,`ℙ`),A(j,P,R,`Q`,`ℚ`),A(M,P,R,`Q`,`ℚ`),A(j,P,R,`R`,`ℝ`),A(M,P,R,`R`,`ℝ`),A(j,P,R,`Z`,`ℤ`),A(M,P,R,`Z`,`ℤ`),A(j,N,I,`h`,`ℎ`),A(M,N,I,`h`,`ℎ`);for(var z,Ot=0;Ot<Tt.length;Ot++){var kt=Tt.charAt(Ot);z=String.fromCharCode(55349,56320+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56372+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56424+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56580+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56684+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56736+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56788+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56840+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56944+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),Ot<26&&(z=String.fromCharCode(55349,56632+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z),z=String.fromCharCode(55349,56476+Ot),A(j,N,I,kt,z),A(M,N,R,kt,z))}z=`𝕜`,A(j,N,I,`k`,z),A(M,N,R,`k`,z);for(var At=0;At<10;At++){var jt=At.toString();z=String.fromCharCode(55349,57294+At),A(j,N,I,jt,z),A(M,N,R,jt,z),z=String.fromCharCode(55349,57314+At),A(j,N,I,jt,z),A(M,N,R,jt,z),z=String.fromCharCode(55349,57324+At),A(j,N,I,jt,z),A(M,N,R,jt,z),z=String.fromCharCode(55349,57334+At),A(j,N,I,jt,z),A(M,N,R,jt,z)}for(var Mt=`ÐÞþ`,Nt=0;Nt<Mt.length;Nt++){var Pt=Mt.charAt(Nt);A(j,N,I,Pt,Pt),A(M,N,R,Pt,Pt)}var Ft={mathClass:`mathbf`,textClass:`textbf`,font:`Main-Bold`},It={mathClass:`mathnormal`,textClass:`textit`,font:`Math-Italic`},Lt={mathClass:`boldsymbol`,textClass:`boldsymbol`,font:`Main-BoldItalic`},Rt={mathClass:`mathscr`,textClass:`textscr`,font:`Script-Regular`},zt={mathClass:``,textClass:``,font:``},Bt={mathClass:`mathfrak`,textClass:`textfrak`,font:`Fraktur-Regular`},Vt={mathClass:`mathbb`,textClass:`textbb`,font:`AMS-Regular`},Ht={mathClass:`mathboldfrak`,textClass:`textboldfrak`,font:`Fraktur-Regular`},Ut={mathClass:`mathsf`,textClass:`textsf`,font:`SansSerif-Regular`},Wt={mathClass:`mathboldsf`,textClass:`textboldsf`,font:`SansSerif-Bold`},Gt={mathClass:`mathitsf`,textClass:`textitsf`,font:`SansSerif-Italic`},Kt={mathClass:`mathtt`,textClass:`texttt`,font:`Typewriter-Regular`},qt=[Ft,Ft,It,It,Lt,Lt,Rt,zt,zt,zt,Bt,Bt,Vt,Vt,Ht,Ht,Ut,Ut,Wt,Wt,Gt,Gt,zt,zt,Kt,Kt],Jt=[Ft,zt,Ut,Wt,Kt],Yt=e=>{var t=e.charCodeAt(0),n=e.charCodeAt(1),r=(t-55296)*1024+(n-56320)+65536;if(119808<=r&&r<120484)return qt[Math.floor((r-119808)/26)];if(120782<=r&&r<=120831)return Jt[Math.floor((r-120782)/10)];if(r===120485||r===120486)return qt[0];if(120486<r&&r<120782)return zt;throw new m(`Unsupported character: `+e)};function Xt(e){var t=e.strict,n=e.errorCode,r=e.errorMsg,i=e.token,a=e.report,o=t;if(typeof t==`function`){if(a)o=t(n,r,i);else try{o=t(n,r,i)}catch{o=`error`}}switch(o){case!0:case`error`:if(a)throw new m(`LaTeX-incompatible input and strict mode is set to 'error': `+(r+` [`)+n+`]`,i);return!0;case!1:case`ignore`:if(!a)return!1;break;default:if(typeof console<`u`&&console.warn(`LaTeX-incompatible input and strict mode is set to 'warn': `+(r+` [`)+n+`]`),!a)return!1}}var Zt=function(e,t,n){if(ut[n][e]){var r=ut[n][e].replace;r&&(e=r)}return{value:e,metrics:st(e,t,n)}},Qt=function(e,t,n,r,i){var a=Zt(e,t,n),o=a.metrics;e=a.value;var s;if(o){var c=o.italic;(n===`text`||r&&r.font===`mathit`)&&(c=0),s=new Xe(e,o.height,o.depth,c,o.skew,o.width,i)}else Xt({strict:r.strict,errorCode:`symbolNotInFont`,errorMsg:`No character metrics for '`+e+`' in style '`+t+`' and mode '`+n+`'`,report:!0}),s=new Xe(e,0,0,0,0,0,i);s.maxFontSize=r.sizeMultiplier,r.style.isTight()&&s.classes.push(`mtight`);var l=r.getColor();return l&&(s.style.color=l),s},$t=function(e,t,n,r){return r===void 0&&(r=[]),n.font===`boldsymbol`&&Zt(e,`Main-Bold`,t).metrics?Qt(e,`Main-Bold`,t,n,r.concat([`mathbf`])):e===`\\`||ut[t][e].font===`main`?Qt(e,`Main-Regular`,t,n,r):Qt(e,`AMS-Regular`,t,n,r.concat([`amsrm`]))},en=function(e,t,n){return n!==`textord`&&Zt(e,`Math-BoldItalic`,t).metrics?{fontName:`Math-BoldItalic`,fontClass:`boldsymbol`}:{fontName:`Main-Bold`,fontClass:`mathbf`}},tn=function(e,t){var n=e.type===`mathord`?`mathord`:`textord`,r=e.mode,i=e.text,a=[`mord`],o=t.font,s=t.fontFamily,c=t.fontWeight,l=t.fontShape,u=r===`math`||r===`text`&&!!o,d=u?o:s,f=``,p=``;if(i.charCodeAt(0)===55349){var m=Yt(i);f=m.font,p=m[r+`Class`]}if(f)return Qt(i,f,r,t,a.concat(p));if(d){var h,g;if(d===`boldsymbol`){var _=en(i,r,n);h=_.fontName,g=[_.fontClass]}else u?(h=hn[o].fontName,g=[o]):(h=mn(s,c,l),g=[s,c,l]);if(Zt(i,h,r).metrics)return Qt(i,h,r,t,a.concat(g));if(Object.prototype.hasOwnProperty.call(vt,i)&&h.slice(0,10)===`Typewriter`){for(var v=[],y=0;y<i.length;y++)v.push(Qt(i[y],h,r,t,a.concat(g)));return ln(v)}}if(n===`mathord`)return Qt(i,`Math-Italic`,r,t,a.concat([`mathnormal`]));if(n===`textord`){var b=ut[r][i]&&ut[r][i].font;if(b===`ams`)return Qt(i,mn(`amsrm`,c,l),r,t,a.concat(`amsrm`,c,l));if(b===`main`||!b)return Qt(i,mn(`textrm`,c,l),r,t,a.concat(c,l));var x=mn(b,c,l);return Qt(i,x,r,t,a.concat(x,c,l))}throw Error(`unexpected type: `+n+` in makeOrd`)},nn=(e,t)=>{if(Be(e.classes)!==Be(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize||e.italic!==0&&e.hasClass(`mathnormal`))return!1;if(e.classes.length===1){var n=e.classes[0];if(n===`mbin`||n===`mord`)return!1}for(var r of Object.keys(e.style))if(e.style[r]!==t.style[r])return!1;for(var i of Object.keys(t.style))if(e.style[i]!==t.style[i])return!1;return!0},rn=e=>{for(var t=0;t<e.length-1;t++){var n=e[t],r=e[t+1];n instanceof Xe&&r instanceof Xe&&nn(n,r)&&(n.text+=r.text,n.height=Math.max(n.height,r.height),n.depth=Math.max(n.depth,r.depth),n.italic=r.italic,e.splice(t+1,1),t--)}return e},an=function(e){for(var t=0,n=0,r=0,i=0;i<e.children.length;i++){var a=e.children[i];a.height>t&&(t=a.height),a.depth>n&&(n=a.depth),a.maxFontSize>r&&(r=a.maxFontSize)}e.height=t,e.depth=n,e.maxFontSize=r},B=function(e,t,n,r){var i=new Ke(e,t,n,r);return an(i),i},on=(e,t,n,r)=>new Ke(e,t,n,r),sn=function(e,t,n){var r=B([e],[],t);return r.height=Math.max(n||t.fontMetrics().defaultRuleThickness,t.minRuleThickness),r.style.borderBottomWidth=k(r.height),r.maxFontSize=1,r},cn=function(e,t,n,r){var i=new qe(e,t,n,r);return an(i),i},ln=function(e){var t=new Fe(e);return an(t),t},un=function(e,t){return e instanceof Fe?B([],[e],t):e},dn=function(e){if(e.positionType===`individualShift`){for(var t=e.children,n=[t[0]],r=-t[0].shift-t[0].elem.depth,i=r,a=1;a<t.length;a++){var o=-t[a].shift-i-t[a].elem.depth,s=o-(t[a-1].elem.height+t[a-1].elem.depth);i+=o,n.push({type:`kern`,size:s}),n.push(t[a])}return{children:n,depth:r}}var c;if(e.positionType===`top`){for(var l=e.positionData,u=0;u<e.children.length;u++){var d=e.children[u];l-=d.type===`kern`?d.size:d.elem.height+d.elem.depth}c=l}else if(e.positionType===`bottom`)c=-e.positionData;else{var f=e.children[0];if(f.type!==`elem`)throw Error(`First child must have type "elem".`);if(e.positionType===`shift`)c=-f.elem.depth-e.positionData;else if(e.positionType===`firstBaseline`)c=-f.elem.depth;else throw Error(`Invalid positionType `+e.positionType+`.`)}return{children:e.children,depth:c}},fn=function(e,t){for(var n=dn(e),r=n.children,i=n.depth,a=0,o=0;o<r.length;o++){var s=r[o];if(s.type===`elem`){var c=s.elem;a=Math.max(a,c.maxFontSize,c.height)}}a+=2;var l=B([`pstrut`],[]);l.style.height=k(a);for(var u=[],d=i,f=i,p=i,m=0;m<r.length;m++){var h=r[m];if(h.type===`kern`)p+=h.size;else{var g=h.elem,_=h.wrapperClasses||[],v=h.wrapperStyle||{},y=B(_,[l,g],void 0,v);y.style.top=k(-a-p-g.depth),h.marginLeft&&(y.style.marginLeft=h.marginLeft),h.marginRight&&(y.style.marginRight=h.marginRight),u.push(y),p+=g.height+g.depth}d=Math.min(d,p),f=Math.max(f,p)}var b=B([`vlist`],u);b.style.height=k(f);var x;if(d<0){var S=B([`vlist`],[B([],[])]);S.style.height=k(-d),x=[B([`vlist-r`],[b,B([`vlist-s`],[new Xe(`​`)])]),B([`vlist-r`],[S])]}else x=[B([`vlist-r`],[b])];var ee=B([`vlist-t`],x);return x.length===2&&ee.classes.push(`vlist-t2`),ee.height=f,ee.depth=-d,ee},pn=(e,t)=>{var n=B([`mspace`],[],t),r=ze(e,t);return n.style.marginRight=k(r),n},mn=(e,t,n)=>{var r,i;switch(e){case`amsrm`:r=`AMS`;break;case`textrm`:r=`Main`;break;case`textsf`:r=`SansSerif`;break;case`texttt`:r=`Typewriter`;break;default:r=e}return i=t===`textbf`&&n===`textit`?`BoldItalic`:t===`textbf`?`Bold`:n===`textit`?`Italic`:`Regular`,r+`-`+i},hn={mathbf:{variant:`bold`,fontName:`Main-Bold`},mathrm:{variant:`normal`,fontName:`Main-Regular`},textit:{variant:`italic`,fontName:`Main-Italic`},mathit:{variant:`italic`,fontName:`Main-Italic`},mathnormal:{variant:`italic`,fontName:`Math-Italic`},mathsfit:{variant:`sans-serif-italic`,fontName:`SansSerif-Italic`},mathbb:{variant:`double-struck`,fontName:`AMS-Regular`},mathcal:{variant:`script`,fontName:`Caligraphic-Regular`},mathfrak:{variant:`fraktur`,fontName:`Fraktur-Regular`},mathscr:{variant:`script`,fontName:`Script-Regular`},mathsf:{variant:`sans-serif`,fontName:`SansSerif-Regular`},mathtt:{variant:`monospace`,fontName:`Typewriter-Regular`}},gn={vec:[`vec`,.471,.714],oiintSize1:[`oiintSize1`,.957,.499],oiintSize2:[`oiintSize2`,1.472,.659],oiiintSize1:[`oiiintSize1`,1.304,.499],oiiintSize2:[`oiiintSize2`,1.98,.659]},_n=function(e,t){var n=gn[e],r=n[0],i=n[1],a=n[2],o=on([`katex-overlay`],[new Ze([new Qe(r)],{width:k(i),height:k(a),style:`width:`+k(i),viewBox:`0 0 `+1e3*i+` `+1e3*a,preserveAspectRatio:`xMinYMin`})],t);return o.height=a,o.style.height=k(a),o.style.width=k(i),o},vn={number:3,unit:`mu`},yn={number:4,unit:`mu`},bn={number:5,unit:`mu`},xn={mord:{mop:vn,mbin:yn,mrel:bn,minner:vn},mop:{mord:vn,mop:vn,mrel:bn,minner:vn},mbin:{mord:yn,mop:yn,mopen:yn,minner:yn},mrel:{mord:bn,mop:bn,mopen:bn,minner:bn},mopen:{},mclose:{mop:vn,mbin:yn,mrel:bn,minner:vn},mpunct:{mord:vn,mop:vn,mrel:bn,mopen:vn,mclose:vn,mpunct:vn,minner:vn},minner:{mord:vn,mop:vn,mbin:yn,mrel:bn,mopen:vn,mpunct:vn,minner:vn}},Sn={mord:{mop:vn},mop:{mord:vn,mop:vn},mbin:{},mrel:{},mopen:{},mclose:{mop:vn},mpunct:{},minner:{mop:vn}},Cn={},wn={},Tn={};function V(e){for(var t=e.type,n=e.names,r=e.htmlBuilder,i=e.mathmlBuilder,a=0;a<n.length;++a)Cn[n[a]]=e;t&&(r&&(wn[t]=r),i&&(Tn[t]=i))}function En(e){var t=e.type,n=e.htmlBuilder,r=e.mathmlBuilder;n&&(wn[t]=n),r&&(Tn[t]=r)}var Dn=function(e){return e.type===`ordgroup`&&e.body.length===1?e.body[0]:e},On=function(e){return e.type===`ordgroup`?e.body:[e]},kn=new Set([`leftmost`,`mbin`,`mopen`,`mrel`,`mop`,`mpunct`]),An=new Set([`rightmost`,`mrel`,`mclose`,`mpunct`]),jn={display:D.DISPLAY,text:D.TEXT,script:D.SCRIPT,scriptscript:D.SCRIPTSCRIPT},Mn={mord:`mord`,mop:`mop`,mbin:`mbin`,mrel:`mrel`,mopen:`mopen`,mclose:`mclose`,mpunct:`mpunct`,minner:`minner`},Nn=function(e,t,n,r){r===void 0&&(r=[null,null]);for(var i=[],a=0;a<e.length;a++){var o=zn(e[a],t);if(o instanceof Fe){var s=o.children;i.push(...s)}else i.push(o)}if(rn(i),!n)return i;var c=t;if(e.length===1){var l=e[0];l.type===`sizing`?c=t.havingSize(l.size):l.type===`styling`&&(c=t.havingStyle(jn[l.style]))}var u=B([r[0]||`leftmost`],[],t),d=B([r[1]||`rightmost`],[],t),f=n===`root`;return Pn(i,(e,t)=>{var n=t.classes[0],r=e.classes[0];n===`mbin`&&An.has(r)?t.classes[0]=`mord`:r===`mbin`&&kn.has(n)&&(e.classes[0]=`mord`)},{node:u},d,f),Pn(i,(e,t)=>{var n=Ln(t),r=Ln(e),i=n&&r?e.hasClass(`mtight`)?Sn[n]?.[r]:xn[n]?.[r]:null;if(i)return pn(i,c)},{node:u},d,f),i},Pn=function(e,t,n,r,i){r&&e.push(r);for(var a=0;a<e.length;a++){var o=e[a],s=Fn(o);if(s)Pn(s.children,t,n,null,i);else{var c=!o.hasClass(`mspace`);if(c){var l=t(o,n.node);l&&(n.insertAfter?n.insertAfter(l):(e.unshift(l),a++))}c?n.node=o:i&&o.hasClass(`katex-newline`)&&(n.node=B([`leftmost`])),n.insertAfter=(t=>n=>{e.splice(t+1,0,n),a++})(a)}}r&&e.pop()},Fn=function(e){return e instanceof Fe||e instanceof qe||e instanceof Ke&&e.hasClass(`enclosing`)?e:null},In=function(e,t){var n=Fn(e);if(n){var r=n.children;if(r.length){if(t===`right`)return In(r[r.length-1],`right`);if(t===`left`)return In(r[0],`left`)}}return e},Ln=function(e,t){return e?(t&&(e=In(e,t)),Mn[e.classes[0]]||null):null},Rn=function(e,t){var n=[`nulldelimiter`].concat(e.baseSizingClasses());return B(t.concat(n))},zn=function(e,t,n){if(!e)return B();if(wn[e.type]){var r=wn[e.type](e,t);if(n&&t.size!==n.size){r=B(t.sizingClasses(n),[r],t);var i=t.sizeMultiplier/n.sizeMultiplier;r.height*=i,r.depth*=i}return r}throw new m(`Got group of unknown type: '`+e.type+`'`)};function Bn(e,t){var n=B([`katex-base`],e,t),r=B([`katex-strut`]);return r.style.height=k(n.height+n.depth),n.depth&&(r.style.verticalAlign=k(-n.depth)),n.children.unshift(r),n}function Vn(e,t){var n=null;e.length===1&&e[0].type===`tag`&&(n=e[0].tag,e=e[0].body);var r=Nn(e,t,`root`),i;r.length===2&&r[1].hasClass(`katex-tag`)&&(i=r.pop());for(var a=[],o=[],s=0;s<r.length;s++)if(o.push(r[s]),r[s].hasClass(`mbin`)||r[s].hasClass(`mrel`)||r[s].hasClass(`allowbreak`)){for(var c=!1;s<r.length-1&&r[s+1].hasClass(`mspace`)&&!r[s+1].hasClass(`katex-newline`);)s++,o.push(r[s]),r[s].hasClass(`nobreak`)&&(c=!0);c||(a.push(Bn(o,t)),o=[])}else r[s].hasClass(`katex-newline`)&&(o.pop(),o.length>0&&(a.push(Bn(o,t)),o=[]),a.push(r[s]));o.length>0&&a.push(Bn(o,t));var l;n?(l=Bn(Nn(n,t,!0),t),l.classes=[`katex-tag`],a.push(l)):i&&a.push(i);var u=B([`katex-html`],a);if(u.setAttribute(`aria-hidden`,`true`),l){var d=l.children[0];d.style.height=k(u.height+u.depth),u.depth&&(d.style.verticalAlign=k(-u.depth))}return u}function Hn(e){return new Fe(e)}var H=class{constructor(e,t,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=t||[],this.classes=n||[]}setAttribute(e,t){this.attributes[e]=t}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS(`http://www.w3.org/1998/Math/MathML`,this.type);for(var t of Object.entries(this.attributes)){var n=t[0],r=t[1];e.setAttribute(n,r)}this.classes.length>0&&(e.className=Be(this.classes));for(var i=0;i<this.children.length;i++)if(this.children[i]instanceof Un&&this.children[i+1]instanceof Un){for(var a=this.children[i].toText()+this.children[++i].toText();this.children[i+1]instanceof Un;)a+=this.children[++i].toText();e.appendChild(new Un(a).toNode())}else e.appendChild(this.children[i].toNode());return e}toMarkup(){var e=`<`+this.type;for(var t of Object.entries(this.attributes)){var n=t[0],r=t[1];e+=` `+n+`="`,e+=y(r),e+=`"`}this.classes.length>0&&(e+=` class ="`+y(Be(this.classes))+`"`),e+=`>`;for(var i=0;i<this.children.length;i++)e+=this.children[i].toMarkup();return e+=`</`+this.type+`>`}toText(){return this.children.map(e=>e.toText()).join(``)}},Un=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return y(this.toText())}toText(){return this.text}},Wn=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,this.character=e>=.05555&&e<=.05556?` `:e>=.1666&&e<=.1667?` `:e>=.2222&&e<=.2223?` `:e>=.2777&&e<=.2778?`  `:e>=-.05556&&e<=-.05555?` ⁣`:e>=-.1667&&e<=-.1666?` ⁣`:e>=-.2223&&e<=-.2222?` ⁣`:e>=-.2778&&e<=-.2777?` ⁣`:null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS(`http://www.w3.org/1998/Math/MathML`,`mspace`);return e.setAttribute(`width`,k(this.width)),e}toMarkup(){return this.character?`<mtext>`+this.character+`</mtext>`:`<mspace width="`+k(this.width)+`"/>`}toText(){return this.character?this.character:` `}},Gn=new Set([`\\imath`,`\\jmath`]),Kn=new Set([`mrow`,`mtable`]),qn=function(e,t,n){var r,i;return ut[t][e]&&ut[t][e].replace&&e.charCodeAt(0)!==55349&&(!Object.prototype.hasOwnProperty.call(vt,e)||(n==null||(r=n.fontFamily)==null?void 0:r.slice(4,6))!==`tt`&&(n==null||(i=n.font)==null?void 0:i.slice(4,6))!==`tt`)&&(e=ut[t][e].replace),new Un(e)},Jn=function(e){return e.length===1?e[0]:new H(`mrow`,e)},Yn={mathit:`italic`,boldsymbol:e=>e.type===`textord`?`bold`:`bold-italic`,mathbf:`bold`,mathbb:`double-struck`,mathsfit:`sans-serif-italic`,mathfrak:`fraktur`,mathscr:`script`,mathcal:`script`,mathsf:`sans-serif`,mathtt:`monospace`},Xn=(e,t)=>{if(e.mode===`text`){if(t.fontFamily===`texttt`)return`monospace`;if(t.fontFamily===`textsf`)return t.fontShape===`textit`&&t.fontWeight===`textbf`?`sans-serif-bold-italic`:t.fontShape===`textit`?`sans-serif-italic`:t.fontWeight===`textbf`?`bold-sans-serif`:`sans-serif`;if(t.fontShape===`textit`&&t.fontWeight===`textbf`)return`bold-italic`;if(t.fontShape===`textit`)return`italic`;if(t.fontWeight===`textbf`)return`bold`}var n=t.font;if(!n||n===`mathnormal`)return null;var r=e.mode,i=Yn[n];if(i)return typeof i==`function`?i(e):i;var a=e.text;if(Gn.has(a))return null;if(ut[r][a]){var o=ut[r][a].replace;o&&(a=o)}var s=hn[n].fontName;return st(a,s,r)?hn[n].variant:null};function Zn(e){if(!e)return!1;if(e.type===`mi`&&e.children.length===1){var t=e.children[0];return t instanceof Un&&t.text===`.`}if(e.type===`mo`&&e.children.length===1&&e.getAttribute(`separator`)===`true`&&e.getAttribute(`lspace`)===`0em`&&e.getAttribute(`rspace`)===`0em`){var n=e.children[0];return n instanceof Un&&n.text===`,`}return!1}var Qn=function(e,t,n){if(e.length===1){var r=er(e[0],t);return n&&r instanceof H&&r.type===`mo`&&(r.setAttribute(`lspace`,`0em`),r.setAttribute(`rspace`,`0em`)),[r]}for(var i=[],a,o=0;o<e.length;o++){var s=er(e[o],t);if(s instanceof H&&a instanceof H){if(s.type===`mtext`&&a.type===`mtext`&&s.getAttribute(`mathvariant`)===a.getAttribute(`mathvariant`)||s.type===`mn`&&a.type===`mn`||Zn(s)&&a.type===`mn`){a.children.push(...s.children);continue}if(s.type===`mn`&&Zn(a))s.children=[...a.children,...s.children],i.pop();else if((s.type===`msup`||s.type===`msub`)&&s.children.length>=1&&(a.type===`mn`||Zn(a))){var c=s.children[0];c instanceof H&&c.type===`mn`&&(c.children=[...a.children,...c.children],i.pop())}else if(a.type===`mi`&&a.children.length===1){var l=a.children[0];if(l instanceof Un&&l.text===`̸`&&(s.type===`mo`||s.type===`mi`||s.type===`mn`)){var u=s.children[0];u instanceof Un&&u.text.length>0&&(u.text=u.text.slice(0,1)+`̸`+u.text.slice(1),i.pop())}}}i.push(s),a=s}return i},$n=function(e,t,n){return Jn(Qn(e,t,n))},er=function(e,t){if(!e)return new H(`mrow`);if(Tn[e.type])return Tn[e.type](e,t);throw new m(`Got group of unknown type: '`+e.type+`'`)};function tr(e,t,n,r,i){var a=Qn(e,n),o=a.length===1&&a[0]instanceof H&&Kn.has(a[0].type)?a[0]:new H(`mrow`,a),s=new H(`annotation`,[new Un(t)]);s.setAttribute(`encoding`,`application/x-tex`);var c=new H(`math`,[new H(`semantics`,[o,s])]);return c.setAttribute(`xmlns`,`http://www.w3.org/1998/Math/MathML`),r&&c.setAttribute(`display`,`block`),B([i?`katex`:`katex-mathml`],[c])}var nr=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],rr=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],ir=function(e,t){return t.size<2?e:nr[e-1][t.size-1]},ar=class e{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.strict=void 0,this.style=t.style,this.color=t.color,this.size=t.size||e.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||``,this.fontFamily=t.fontFamily||``,this.fontWeight=t.fontWeight||``,this.fontShape=t.fontShape||``,this.sizeMultiplier=rr[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this.strict=t.strict,this._fontMetrics=void 0}extend(t){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness,strict:this.strict};return Object.assign(n,t),new e(n)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:ir(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:rr[e-1]})}havingBaseStyle(t){t||=this.style.text();var n=ir(e.BASESIZE,t);return this.size===n&&this.textSize===e.BASESIZE&&this.style===t?this:this.extend({style:t,size:n})}havingBaseSizing(){var e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:``})}withTextFontWeight(e){return this.extend({fontWeight:e,font:``})}withTextFontShape(e){return this.extend({fontShape:e,font:``})}sizingClasses(e){return e.size===this.size?[]:[`katex-sizing`,`reset-size`+e.size,`size`+this.size]}baseSizingClasses(){return this.size===e.BASESIZE?[]:[`katex-sizing`,`reset-size`+this.size,`size`+e.BASESIZE]}fontMetrics(){return this._fontMetrics||=lt(this.size),this._fontMetrics}getColor(){return this.phantom?`transparent`:this.color}};ar.BASESIZE=6;var or=e=>new ar({style:e.displayMode?D.DISPLAY:D.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness,strict:e.strict}),sr=function(e,t){if(t.displayMode){var n=[`katex-display`];t.leqno&&n.push(`leqno`),t.fleqn&&n.push(`fleqn`),e=B(n,[e])}return e},cr=function(e,t,n){var r=or(n),i;return n.output===`mathml`?tr(e,t,r,n.displayMode,!0):(i=n.output===`html`?B([`katex`],[Vn(e,r)]):B([`katex`],[tr(e,t,r,n.displayMode,!1),Vn(e,r)]),sr(i,n))},lr=function(e,t){return sr(B([`katex`],[Vn(e,or(t))]),t)},ur={widehat:`^`,widecheck:`ˇ`,widetilde:`~`,utilde:`~`,overleftarrow:`←`,underleftarrow:`←`,xleftarrow:`←`,overrightarrow:`→`,underrightarrow:`→`,xrightarrow:`→`,underbrace:`⏟`,overbrace:`⏞`,underbracket:`⎵`,overbracket:`⎴`,overgroup:`⏠`,undergroup:`⏡`,overleftrightarrow:`↔`,underleftrightarrow:`↔`,xleftrightarrow:`↔`,Overrightarrow:`⇒`,xRightarrow:`⇒`,overleftharpoon:`↼`,xleftharpoonup:`↼`,overrightharpoon:`⇀`,xrightharpoonup:`⇀`,xLeftarrow:`⇐`,xLeftrightarrow:`⇔`,xhookleftarrow:`↩`,xhookrightarrow:`↪`,xmapsto:`↦`,xrightharpoondown:`⇁`,xleftharpoondown:`↽`,xrightleftharpoons:`⇌`,xleftrightharpoons:`⇋`,xtwoheadleftarrow:`↞`,xtwoheadrightarrow:`↠`,xlongequal:`=`,xtofrom:`⇄`,xrightleftarrows:`⇄`,xrightequilibrium:`⇌`,xleftequilibrium:`⇋`,"\\cdrightarrow":`→`,"\\cdleftarrow":`←`,"\\cdlongequal":`=`},dr=function(e){var t=new H(`mo`,[new Un(ur[e.replace(/^\\/,``)])]);return t.setAttribute(`stretchy`,`true`),t},fr={overrightarrow:[[`rightarrow`],.888,522,`xMaxYMin`],overleftarrow:[[`leftarrow`],.888,522,`xMinYMin`],underrightarrow:[[`rightarrow`],.888,522,`xMaxYMin`],underleftarrow:[[`leftarrow`],.888,522,`xMinYMin`],xrightarrow:[[`rightarrow`],1.469,522,`xMaxYMin`],"\\cdrightarrow":[[`rightarrow`],3,522,`xMaxYMin`],xleftarrow:[[`leftarrow`],1.469,522,`xMinYMin`],"\\cdleftarrow":[[`leftarrow`],3,522,`xMinYMin`],Overrightarrow:[[`doublerightarrow`],.888,560,`xMaxYMin`],xRightarrow:[[`doublerightarrow`],1.526,560,`xMaxYMin`],xLeftarrow:[[`doubleleftarrow`],1.526,560,`xMinYMin`],overleftharpoon:[[`leftharpoon`],.888,522,`xMinYMin`],xleftharpoonup:[[`leftharpoon`],.888,522,`xMinYMin`],xleftharpoondown:[[`leftharpoondown`],.888,522,`xMinYMin`],overrightharpoon:[[`rightharpoon`],.888,522,`xMaxYMin`],xrightharpoonup:[[`rightharpoon`],.888,522,`xMaxYMin`],xrightharpoondown:[[`rightharpoondown`],.888,522,`xMaxYMin`],xlongequal:[[`longequal`],.888,334,`xMinYMin`],"\\cdlongequal":[[`longequal`],3,334,`xMinYMin`],xtwoheadleftarrow:[[`twoheadleftarrow`],.888,334,`xMinYMin`],xtwoheadrightarrow:[[`twoheadrightarrow`],.888,334,`xMaxYMin`],overleftrightarrow:[[`leftarrow`,`rightarrow`],.888,522],overbrace:[[`leftbrace`,`midbrace`,`rightbrace`],1.6,548],underbrace:[[`leftbraceunder`,`midbraceunder`,`rightbraceunder`],1.6,548],underleftrightarrow:[[`leftarrow`,`rightarrow`],.888,522],xleftrightarrow:[[`leftarrow`,`rightarrow`],1.75,522],xLeftrightarrow:[[`doubleleftarrow`,`doublerightarrow`],1.75,560],xrightleftharpoons:[[`leftharpoondownplus`,`rightharpoonplus`],1.75,716],xleftrightharpoons:[[`leftharpoonplus`,`rightharpoondownplus`],1.75,716],xhookleftarrow:[[`leftarrow`,`righthook`],1.08,522],xhookrightarrow:[[`lefthook`,`rightarrow`],1.08,522],overlinesegment:[[`leftlinesegment`,`rightlinesegment`],.888,522],underlinesegment:[[`leftlinesegment`,`rightlinesegment`],.888,522],overbracket:[[`leftbracketover`,`rightbracketover`],1.6,440],underbracket:[[`leftbracketunder`,`rightbracketunder`],1.6,410],overgroup:[[`leftgroup`,`rightgroup`],.888,342],undergroup:[[`leftgroupunder`,`rightgroupunder`],.888,342],xmapsto:[[`leftmapsto`,`rightarrow`],1.5,522],xtofrom:[[`leftToFrom`,`rightToFrom`],1.75,528],xrightleftarrows:[[`baraboveleftarrow`,`rightarrowabovebar`],1.75,901],xrightequilibrium:[[`baraboveshortleftharpoon`,`rightharpoonaboveshortbar`],1.75,716],xleftequilibrium:[[`shortbaraboveleftharpoon`,`shortrightharpoonabovebar`],1.75,716]},pr=new Set([`widehat`,`widecheck`,`widetilde`,`utilde`]),mr=function(e,t){function n(){var n=4e5,r=e.label.slice(1);if(pr.has(r)&&`base`in e){var i=e.base.type===`ordgroup`?e.base.body.length:1,a,o,s;if(i>5)r===`widehat`||r===`widecheck`?(a=420,n=2364,s=.42,o=r+`4`):(a=312,n=2340,s=.34,o=`tilde4`);else{var c=[1,1,2,2,3,3][i];r===`widehat`||r===`widecheck`?(n=[0,1062,2364,2364,2364][c],a=[0,239,300,360,420][c],s=[0,.24,.3,.3,.36,.42][c],o=r+c):(n=[0,600,1033,2339,2340][c],a=[0,260,286,306,312][c],s=[0,.26,.286,.3,.306,.34][c],o=`tilde`+c)}return{span:on([],[new Ze([new Qe(o)],{width:`100%`,height:k(s),viewBox:`0 0 `+n+` `+a,preserveAspectRatio:`none`})],t),minWidth:0,height:s}}var l=[],u=fr[r];if(!u)throw Error(`No SVG data for "`+r+`".`);var d=u[0],f=u[1],p=u[2],m=p/1e3,h=d.length,g,_;if(h===1){if(u.length!==4)throw Error(`Expected 4-tuple for single-path SVG data "`+r+`".`);g=[`hide-tail`],_=[u[3]]}else if(h===2)g=[`halfarrow-left`,`halfarrow-right`],_=[`xMinYMin`,`xMaxYMin`];else if(h===3)g=[`brace-left`,`brace-center`,`brace-right`],_=[`xMinYMin`,`xMidYMin`,`xMaxYMin`];else throw Error(`Correct katexImagesData or update code here to support
                    `+h+` children.`);for(var v=0;v<h;v++){var y=new Ze([new Qe(d[v])],{width:`400em`,height:k(m),viewBox:`0 0 `+n+` `+p,preserveAspectRatio:_[v]+` slice`}),b=on([g[v]],[y],t);if(h===1)return{span:b,minWidth:f,height:m};b.style.height=k(m),l.push(b)}return{span:B([`katex-stretchy`],l,t),minWidth:f,height:m}}var r=n(),i=r.span,a=r.minWidth,o=r.height;return i.height=o,i.style.height=k(o),a>0&&(i.style.minWidth=k(a)),i},hr=function(e,t,n,r,i){var a,o=e.height+e.depth+n+r;if(/fbox|color|angl/.test(t)){if(a=B([`katex-stretchy`,t],[],i),t===`fbox`){var s=i.color&&i.getColor();s&&(a.style.borderColor=s)}}else{var c=[];/^[bx]cancel$/.test(t)&&c.push(new $e({x1:`0`,y1:`0`,x2:`100%`,y2:`100%`,"stroke-width":`0.046em`})),/^x?cancel$/.test(t)&&c.push(new $e({x1:`0`,y1:`100%`,x2:`100%`,y2:`0`,"stroke-width":`0.046em`})),a=on([],[new Ze(c,{width:`100%`,height:k(o)})],i)}return a.height=o,a.style.height=k(o),a},gr=[`bin`,`close`,`inner`,`open`,`punct`,`rel`],_r=[`accent-token`,`mathord`,`op-token`,`spacing`,`textord`],vr=new Set(gr),yr=new Set(_r);function br(e){return vr.has(e)}function U(e,t){if(!e||e.type!==t)throw Error(`Expected node of type `+t+`, but got `+(e?`node of type `+e.type:String(e)));return e}function xr(e){var t=Sr(e);if(!t)throw Error(`Expected node of symbol group type, but got `+(e?`node of type `+e.type:String(e)));return t}function Sr(e){return e.type===`atom`||yr.has(e.type)?e:null}function Cr(e,t,n){var r=``;for(var i of e.body)if(i.type===`textord`)r+=i.text;else if(n&&i.type===`spacing`&&i.text===` `)r+=` `;else throw new m(t,e);return r}var wr=e=>{if(e instanceof Xe)return e;if(nt(e)&&e.children.length===1)return wr(e.children[0])},Tr=(e,t)=>{var n,r,i;e&&e.type===`supsub`?(r=U(e.base,`accent`),n=r.base,e.base=n,i=tt(zn(e,t)),e.base=r):(r=U(e,`accent`),n=r.base);var a=zn(n,t.havingCrampedStyle()),o=r.isShifty&&S(n),s=0;o&&(s=wr(a)?.skew??0);var c=r.label===`\\c`,l=c?a.height+a.depth:Math.min(a.height,t.fontMetrics().xHeight),u;if(r.isStretchy)u=mr(r,t),u=fn({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`elem`,elem:u,wrapperClasses:[`svg-align`],wrapperStyle:s>0?{width:`calc(100% - `+k(2*s)+`)`,marginLeft:k(2*s)}:void 0}]});else{var d,f;r.label===`\\vec`?(d=_n(`vec`,t),f=gn.vec[1]):(d=tn({type:`textord`,mode:r.mode,text:r.label},t),d=et(d),d.italic=0,f=d.width,c&&(l+=d.depth)),u=B([`accent-body`],[d]);var p=r.label===`\\textcircled`;p&&(u.classes.push(`accent-full`),l=a.height);var m=s;p||(m-=f/2),u.style.left=k(m),r.label===`\\textcircled`&&(u.style.top=`.2em`),u=fn({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`kern`,size:-l},{type:`elem`,elem:u}]})}var h=B([`mord`,`katex-accent`],[u],t);return i?(i.children[0]=h,i.height=Math.max(h.height,i.height),i.classes[0]=`mord`,i):h},Er=(e,t)=>{var n=e.isStretchy?dr(e.label):new H(`mo`,[qn(e.label,e.mode)]),r=new H(`mover`,[er(e.base,t),n]);return r.setAttribute(`accent`,`true`),r},Dr=new RegExp([`\\acute`,`\\grave`,`\\ddot`,`\\tilde`,`\\bar`,`\\breve`,`\\check`,`\\hat`,`\\vec`,`\\dot`,`\\mathring`].map(e=>`\\`+e).join(`|`));V({type:`accent`,names:[`\\acute`,`\\grave`,`\\ddot`,`\\tilde`,`\\bar`,`\\breve`,`\\check`,`\\hat`,`\\vec`,`\\dot`,`\\mathring`,`\\widecheck`,`\\widehat`,`\\widetilde`,`\\overrightarrow`,`\\overleftarrow`,`\\Overrightarrow`,`\\overleftrightarrow`,`\\overgroup`,`\\overlinesegment`,`\\overleftharpoon`,`\\overrightharpoon`],numArgs:1,handler:(e,t)=>{var n=Dn(t[0]),r=!Dr.test(e.funcName),i=!r||e.funcName===`\\widehat`||e.funcName===`\\widetilde`||e.funcName===`\\widecheck`;return{type:`accent`,mode:e.parser.mode,label:e.funcName,isStretchy:r,isShifty:i,base:n}},htmlBuilder:Tr,mathmlBuilder:Er}),V({type:`accent`,names:[`\\'`,"\\`",`\\^`,`\\~`,`\\=`,`\\u`,`\\.`,`\\"`,`\\c`,`\\r`,`\\H`,`\\v`,`\\textcircled`],numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:[`primitive`],handler:(e,t)=>{var n=t[0],r=e.parser.mode;return r===`math`&&(Xt({strict:e.parser.settings.strict,errorCode:`mathVsTextAccents`,errorMsg:`LaTeX's accent `+e.funcName+` works only in text mode`,report:!0}),r=`text`),{type:`accent`,mode:r,label:e.funcName,isStretchy:!1,isShifty:!0,base:n}}}),V({type:`accentUnder`,names:[`\\underleftarrow`,`\\underrightarrow`,`\\underleftrightarrow`,`\\undergroup`,`\\underlinesegment`,`\\utilde`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`accentUnder`,mode:n.mode,label:r,base:i}},htmlBuilder:(e,t)=>{var n=zn(e.base,t),r=mr(e,t),i=e.label===`\\utilde`?.12:0;return B([`mord`,`accentunder`],[fn({positionType:`top`,positionData:n.height,children:[{type:`elem`,elem:r,wrapperClasses:[`svg-align`]},{type:`kern`,size:i},{type:`elem`,elem:n}]})],t)},mathmlBuilder:(e,t)=>{var n=dr(e.label),r=new H(`munder`,[er(e.base,t),n]);return r.setAttribute(`accentunder`,`true`),r}});var Or=e=>{var t=new H(`mpadded`,e?[e]:[]);return t.setAttribute(`width`,`+0.6em`),t.setAttribute(`lspace`,`0.3em`),t};V({type:`xArrow`,names:[`\\xleftarrow`,`\\xrightarrow`,`\\xLeftarrow`,`\\xRightarrow`,`\\xleftrightarrow`,`\\xLeftrightarrow`,`\\xhookleftarrow`,`\\xhookrightarrow`,`\\xmapsto`,`\\xrightharpoondown`,`\\xrightharpoonup`,`\\xleftharpoondown`,`\\xleftharpoonup`,`\\xrightleftharpoons`,`\\xleftrightharpoons`,`\\xlongequal`,`\\xtwoheadrightarrow`,`\\xtwoheadleftarrow`,`\\xtofrom`,`\\xrightleftarrows`,`\\xrightequilibrium`,`\\xleftequilibrium`,`\\\\cdrightarrow`,`\\\\cdleftarrow`,`\\\\cdlongequal`],numArgs:1,numOptionalArgs:1,handler(e,t,n){var r=e.parser,i=e.funcName;return{type:`xArrow`,mode:r.mode,label:i,body:t[0],below:n[0]}},htmlBuilder(e,t){var n=t.style,r=t.havingStyle(n.sup()),i=un(zn(e.body,r,t),t),a=e.label.slice(0,2)===`\\x`?`x`:`cd`;i.classes.push(a+`-arrow-pad`);var o;e.below&&(r=t.havingStyle(n.sub()),o=un(zn(e.below,r,t),t),o.classes.push(a+`-arrow-pad`));var s=mr(e,t),c=-t.fontMetrics().axisHeight+.5*s.height,l=-t.fontMetrics().axisHeight-.5*s.height-.111;(i.depth>.25||e.label===`\\xleftequilibrium`)&&(l-=i.depth);var u;if(o){var d=-t.fontMetrics().axisHeight+o.height+.5*s.height+.111;u=fn({positionType:`individualShift`,children:[{type:`elem`,elem:i,shift:l},{type:`elem`,elem:s,shift:c,wrapperClasses:[`svg-align`]},{type:`elem`,elem:o,shift:d}]})}else u=fn({positionType:`individualShift`,children:[{type:`elem`,elem:i,shift:l},{type:`elem`,elem:s,shift:c,wrapperClasses:[`svg-align`]}]});return B([`mrel`,`x-arrow`],[u],t)},mathmlBuilder(e,t){var n=dr(e.label);n.setAttribute(`minsize`,e.label.charAt(0)===`x`?`1.75em`:`3.0em`);var r;if(e.body){var i=Or(er(e.body,t));r=e.below?new H(`munderover`,[n,Or(er(e.below,t)),i]):new H(`mover`,[n,i])}else e.below?r=new H(`munder`,[n,Or(er(e.below,t))]):(r=Or(),r=new H(`mover`,[n,r]));return r}});function kr(e,t){var n=Nn(e.body,t,!0);return B([e.mclass],n,t)}function Ar(e,t){var n,r=Qn(e.body,t);return e.mclass===`minner`?n=new H(`mpadded`,r):e.mclass===`mord`?e.isCharacterBox?(n=r[0],n.type=`mi`):n=new H(`mi`,r):(e.isCharacterBox?(n=r[0],n.type=`mo`):n=new H(`mo`,r),e.mclass===`mbin`?(n.attributes.lspace=`0.22em`,n.attributes.rspace=`0.22em`):e.mclass===`mpunct`?(n.attributes.lspace=`0em`,n.attributes.rspace=`0.17em`):(e.mclass===`mopen`||e.mclass===`mclose`)&&(n.attributes.lspace=`0em`,n.attributes.rspace=`0em`)),n}V({type:`mclass`,names:[`\\mathord`,`\\mathbin`,`\\mathrel`,`\\mathopen`,`\\mathclose`,`\\mathpunct`,`\\mathinner`],numArgs:1,primitive:!0,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`mclass`,mode:n.mode,mclass:`m`+r.slice(5),body:On(i),isCharacterBox:S(i)}},htmlBuilder:kr,mathmlBuilder:Ar});var jr=e=>{var t=e.type===`ordgroup`&&e.body.length?e.body[0]:e;return t.type===`atom`&&(t.family===`bin`||t.family===`rel`)?`m`+t.family:`mord`};V({type:`mclass`,names:[`\\@binrel`],numArgs:2,handler(e,t){return{type:`mclass`,mode:e.parser.mode,mclass:jr(t[0]),body:On(t[1]),isCharacterBox:S(t[1])}}}),V({type:`mclass`,names:[`\\stackrel`,`\\overset`,`\\underset`],numArgs:2,handler(e,t){var n=e.parser,r=e.funcName,i=t[1],a=t[0],o=r===`\\stackrel`?`mrel`:jr(i),s={type:`op`,mode:i.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:r!==`\\stackrel`,body:On(i)},c=r===`\\underset`?{type:`supsub`,mode:a.mode,base:s,sub:a}:{type:`supsub`,mode:a.mode,base:s,sup:a};return{type:`mclass`,mode:n.mode,mclass:o,body:[c],isCharacterBox:S(c)}}}),V({type:`pmb`,names:[`\\pmb`],numArgs:1,allowedInText:!0,handler(e,t){return{type:`pmb`,mode:e.parser.mode,mclass:jr(t[0]),body:On(t[0])}},htmlBuilder(e,t){var n=Nn(e.body,t,!0),r=B([e.mclass],n,t);return r.style.textShadow=`0.02em 0.01em 0.04px`,r},mathmlBuilder(e,t){var n=new H(`mstyle`,Qn(e.body,t));return n.setAttribute(`style`,`text-shadow: 0.02em 0.01em 0.04px`),n}});var Mr={">":`\\\\cdrightarrow`,"<":`\\\\cdleftarrow`,"=":`\\\\cdlongequal`,A:`\\uparrow`,V:`\\downarrow`,"|":`\\Vert`,".":`no arrow`},Nr=()=>({type:`styling`,body:[],mode:`math`,style:`display`,resetFont:!0}),Pr=e=>e.type===`textord`&&e.text===`@`,Fr=(e,t)=>(e.type===`mathord`||e.type===`atom`)&&e.text===t;function Ir(e,t,n){var r=Mr[e];switch(r){case`\\\\cdrightarrow`:case`\\\\cdleftarrow`:return n.callFunction(r,[t[0]],[t[1]]);case`\\uparrow`:case`\\downarrow`:var i=n.callFunction(`\\\\cdleft`,[t[0]],[]),a={type:`atom`,text:r,mode:`math`,family:`rel`},o={type:`ordgroup`,mode:`math`,body:[i,n.callFunction(`\\Big`,[a],[]),n.callFunction(`\\\\cdright`,[t[1]],[])]};return n.callFunction(`\\\\cdparent`,[o],[]);case`\\\\cdlongequal`:return n.callFunction(`\\\\cdlongequal`,[],[]);case`\\Vert`:return n.callFunction(`\\Big`,[{type:`textord`,text:`\\Vert`,mode:`math`}],[]);default:return{type:`textord`,text:` `,mode:`math`}}}function Lr(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set(`\\cr`,`\\\\\\relax`),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,`\\\\`)),e.gullet.endGroup(),e.gullet.beginGroup();var n=e.fetch().text;if(n===`&`||n===`\\\\`)e.consume();else if(n===`\\end`){t[t.length-1].length===0&&t.pop();break}else throw new m(`Expected \\\\ or \\cr or \\end`,e.nextToken)}for(var r=[],i=[r],a=0;a<t.length;a++){for(var o=t[a],s=Nr(),c=0;c<o.length;c++)if(!Pr(o[c]))s.body.push(o[c]);else{r.push(s),c+=1;var l=xr(o[c]).text,u=[,,];if(u[0]={type:`ordgroup`,mode:`math`,body:[]},u[1]={type:`ordgroup`,mode:`math`,body:[]},!`=|.`.includes(l)){if(`<>AV`.includes(l))for(var d=0;d<2;d++){for(var f=!0,p=c+1;p<o.length;p++){if(Fr(o[p],l)){f=!1,c=p;break}if(Pr(o[p]))throw new m(`Missing a `+l+` character to complete a CD arrow.`,o[p]);u[d].body.push(o[p])}if(f)throw new m(`Missing a `+l+` character to complete a CD arrow.`,o[c])}else throw new m(`Expected one of "<>AV=|." after @`,o[c])}var h={type:`styling`,body:[Ir(l,u,e)],mode:`math`,style:`display`,resetFont:!0};r.push(h),s=Nr()}a%2==0?r.push(s):r.shift(),r=[],i.push(r)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:`array`,mode:`math`,body:i,arraystretch:1,addJot:!0,rowGaps:[null],cols:Array(i[0].length).fill({type:`align`,align:`c`,pregap:.25,postgap:.25}),colSeparationType:`CD`,hLinesBeforeRow:Array(i.length+1).fill([])}}V({type:`cdlabel`,names:[`\\\\cdleft`,`\\\\cdright`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName;return{type:`cdlabel`,mode:n.mode,side:r.slice(4),label:t[0]}},htmlBuilder(e,t){var n=t.havingStyle(t.style.sup()),r=un(zn(e.label,n,t),t);return r.classes.push(`cd-label-`+e.side),r.style.bottom=k(.8-r.depth),r.height=0,r.depth=0,r},mathmlBuilder(e,t){var n=new H(`mrow`,[er(e.label,t)]);return n=new H(`mpadded`,[n]),n.setAttribute(`width`,`0`),e.side===`left`&&n.setAttribute(`lspace`,`-1width`),n.setAttribute(`voffset`,`0.7em`),n=new H(`mstyle`,[n]),n.setAttribute(`displaystyle`,`false`),n.setAttribute(`scriptlevel`,`1`),n}}),V({type:`cdlabelparent`,names:[`\\\\cdparent`],numArgs:1,handler(e,t){return{type:`cdlabelparent`,mode:e.parser.mode,fragment:t[0]}},htmlBuilder(e,t){var n=un(zn(e.fragment,t),t);return n.classes.push(`cd-vert-arrow`),n},mathmlBuilder(e,t){return new H(`mrow`,[er(e.fragment,t)])}}),V({type:`textord`,names:[`\\@char`],numArgs:1,allowedInText:!0,handler(e,t){var n=e.parser,r=Cr(U(t[0],`ordgroup`),`\\@char has non-numeric argument`),i=parseInt(r),a;if(isNaN(i))throw new m(`\\@char has non-numeric argument `+r);if(i<0||i>1114111)throw new m(`\\@char with invalid code point `+r);return i<=65535?a=String.fromCharCode(i):(i-=65536,a=String.fromCharCode((i>>10)+55296,(i&1023)+56320)),{type:`textord`,mode:n.mode,text:a}}}),V({type:`color`,names:[`\\textcolor`],numArgs:2,allowedInText:!0,argTypes:[`color`,`original`],handler(e,t){var n=e.parser,r=U(t[0],`color-token`).color,i=t[1];return{type:`color`,mode:n.mode,color:r,body:On(i)}},htmlBuilder:(e,t)=>ln(Nn(e.body,t.withColor(e.color),!1)),mathmlBuilder:(e,t)=>{var n=new H(`mstyle`,Qn(e.body,t.withColor(e.color)));return n.setAttribute(`mathcolor`,e.color),n}}),V({type:`color`,names:[`\\color`],numArgs:1,allowedInText:!0,argTypes:[`color`],handler(e,t){var n=e.parser,r=e.breakOnTokenText,i=U(t[0],`color-token`).color;n.gullet.macros.set(`\\current@color`,i);var a=n.parseExpression(!0,r);return{type:`color`,mode:n.mode,color:i,body:a}}}),V({type:`cr`,names:[`\\\\`],numArgs:0,numOptionalArgs:0,allowedInText:!0,handler(e){var t=e.parser,n=t.gullet.future().text===`[`?t.parseSizeGroup(!0):null,r=!t.settings.displayMode||!Xt({strict:t.settings.strict,errorCode:`newLineInDisplayMode`,errorMsg:`In LaTeX, \\\\ or \\newline does nothing in display mode`,report:!1});return{type:`cr`,mode:t.mode,newLine:r,size:n&&U(n,`size`).value}},htmlBuilder(e,t){var n=B([`mspace`],[],t);return e.newLine&&(n.classes.push(`katex-newline`),e.size&&(n.style.marginTop=k(ze(e.size,t)))),n},mathmlBuilder(e,t){var n=new H(`mspace`);return e.newLine&&(n.setAttribute(`linebreak`,`newline`),e.size&&n.setAttribute(`height`,k(ze(e.size,t)))),n}});var Rr={"\\global":`\\global`,"\\long":`\\\\globallong`,"\\\\globallong":`\\\\globallong`,"\\def":`\\gdef`,"\\gdef":`\\gdef`,"\\edef":`\\xdef`,"\\xdef":`\\xdef`,"\\let":`\\\\globallet`,"\\futurelet":`\\\\globalfuture`},zr=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new m(`Expected a control sequence`,e);return t},Br=e=>{var t=e.gullet.popToken();return t.text===`=`&&(t=e.gullet.popToken(),t.text===` `&&(t=e.gullet.popToken())),t},Vr=(e,t,n,r)=>{var i=e.gullet.macros.get(n.text);i??=(n.noexpand=!0,{tokens:[n],numArgs:0,unexpandable:!e.gullet.isExpandable(n.text)}),e.gullet.macros.set(t,i,r)};V({type:`internal`,names:[`\\global`,`\\long`,`\\\\globallong`],numArgs:0,allowedInText:!0,handler(e){var t=e.parser,n=e.funcName;t.consumeSpaces();var r=t.fetch();if(Rr[r.text])return(n===`\\global`||n===`\\\\globallong`)&&(r.text=Rr[r.text]),U(t.parseFunction(),`internal`);throw new m(`Invalid token after macro prefix`,r)}}),V({type:`internal`,names:[`\\def`,`\\gdef`,`\\edef`,`\\xdef`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=t.gullet.popToken(),i=r.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(i))throw new m(`Expected a control sequence`,r);for(var a=0,o,s=[[]];t.gullet.future().text!==`{`;)if(r=t.gullet.popToken(),r.text===`#`){if(t.gullet.future().text===`{`){o=t.gullet.future(),s[a].push(`{`);break}if(r=t.gullet.popToken(),!/^[1-9]$/.test(r.text))throw new m(`Invalid argument number "`+r.text+`"`);if(parseInt(r.text)!==a+1)throw new m(`Argument number "`+r.text+`" out of order`);a++,s.push([])}else if(r.text===`EOF`)throw new m(`Expected a macro definition`);else s[a].push(r.text);var c=t.gullet.consumeArg().tokens;return o&&c.unshift(o),(n===`\\edef`||n===`\\xdef`)&&(c=t.gullet.expandTokens(c),c.reverse()),t.gullet.macros.set(i,{tokens:c,numArgs:a,delimiters:s},n===Rr[n]),{type:`internal`,mode:t.mode}}}),V({type:`internal`,names:[`\\let`,`\\\\globallet`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=zr(t.gullet.popToken());return t.gullet.consumeSpaces(),Vr(t,r,Br(t),n===`\\\\globallet`),{type:`internal`,mode:t.mode}}}),V({type:`internal`,names:[`\\futurelet`,`\\\\globalfuture`],numArgs:0,allowedInText:!0,primitive:!0,handler(e){var t=e.parser,n=e.funcName,r=zr(t.gullet.popToken()),i=t.gullet.popToken(),a=t.gullet.popToken();return Vr(t,r,a,n===`\\\\globalfuture`),t.gullet.pushToken(a),t.gullet.pushToken(i),{type:`internal`,mode:t.mode}}});var Hr=function(e,t,n){var r=st(ut.math[e]&&ut.math[e].replace||e,t,n);if(!r)throw Error(`Unsupported symbol `+e+` and font size `+t+`.`);return r},Ur=function(e,t,n,r){var i=n.havingBaseStyle(t),a=B(r.concat(i.sizingClasses(n)),[e],n),o=i.sizeMultiplier/n.sizeMultiplier;return a.height*=o,a.depth*=o,a.maxFontSize=i.sizeMultiplier,a},Wr=function(e,t,n){var r=t.havingBaseStyle(n),i=(1-t.sizeMultiplier/r.sizeMultiplier)*t.fontMetrics().axisHeight;e.classes.push(`delimcenter`),e.style.top=k(i),e.height-=i,e.depth+=i},Gr=function(e,t,n,r,i,a){var o=Ur(Qt(e,`Main-Regular`,i,r),t,r,a);return n&&Wr(o,r,t),o},Kr=function(e,t,n,r){return Qt(e,`Size`+t+`-Regular`,n,r)},qr=function(e,t,n,r,i,a){var o=Kr(e,t,i,r),s=Ur(B([`delimsizing`,`size`+t],[o],r),D.TEXT,r,a);return n&&Wr(s,r,D.TEXT),s},Jr=function(e,t,n,r){return{type:`elem`,elem:B([`delimsizinginner`,t===`Size1-Regular`?`delim-size1`:`delim-size4`],[B([],[Qt(e,t,n,r)])])}},Yr=function(e,t,n){var r=rt[`Size4-Regular`][e.charCodeAt(0)]?rt[`Size4-Regular`][e.charCodeAt(0)][4]:rt[`Size1-Regular`][e.charCodeAt(0)][4],i=on([],[new Ze([new Qe(`inner`,je(e,Math.round(1e3*t)))],{width:k(r),height:k(t),style:`width:`+k(r),viewBox:`0 0 `+1e3*r+` `+Math.round(1e3*t),preserveAspectRatio:`xMinYMin`})],n);return i.height=t,i.style.height=k(t),i.style.width=k(r),{type:`elem`,elem:i}},Xr=.008,Zr={type:`kern`,size:-1*Xr},Qr=new Set([`|`,`\\lvert`,`\\rvert`,`\\vert`]),$r=new Set([`\\|`,`\\lVert`,`\\rVert`,`\\Vert`]),ei=function(e,t,n,r,i,a){var o,s,c,l,u=``,d=0;o=c=l=e,s=null;var f=`Size1-Regular`;e===`\\uparrow`?c=l=`⏐`:e===`\\Uparrow`?c=l=`‖`:e===`\\downarrow`?o=c=`⏐`:e===`\\Downarrow`?o=c=`‖`:e===`\\updownarrow`?(o=`\\uparrow`,c=`⏐`,l=`\\downarrow`):e===`\\Updownarrow`?(o=`\\Uparrow`,c=`‖`,l=`\\Downarrow`):Qr.has(e)?(c=`∣`,u=`vert`,d=333):$r.has(e)?(c=`∥`,u=`doublevert`,d=556):e===`[`||e===`\\lbrack`?(o=`⎡`,c=`⎢`,l=`⎣`,f=`Size4-Regular`,u=`lbrack`,d=667):e===`]`||e===`\\rbrack`?(o=`⎤`,c=`⎥`,l=`⎦`,f=`Size4-Regular`,u=`rbrack`,d=667):e===`\\lfloor`||e===`⌊`?(c=o=`⎢`,l=`⎣`,f=`Size4-Regular`,u=`lfloor`,d=667):e===`\\lceil`||e===`⌈`?(o=`⎡`,c=l=`⎢`,f=`Size4-Regular`,u=`lceil`,d=667):e===`\\rfloor`||e===`⌋`?(c=o=`⎥`,l=`⎦`,f=`Size4-Regular`,u=`rfloor`,d=667):e===`\\rceil`||e===`⌉`?(o=`⎤`,c=l=`⎥`,f=`Size4-Regular`,u=`rceil`,d=667):e===`(`||e===`\\lparen`?(o=`⎛`,c=`⎜`,l=`⎝`,f=`Size4-Regular`,u=`lparen`,d=875):e===`)`||e===`\\rparen`?(o=`⎞`,c=`⎟`,l=`⎠`,f=`Size4-Regular`,u=`rparen`,d=875):e===`\\{`||e===`\\lbrace`?(o=`⎧`,s=`⎨`,l=`⎩`,c=`⎪`,f=`Size4-Regular`):e===`\\}`||e===`\\rbrace`?(o=`⎫`,s=`⎬`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):e===`\\lgroup`||e===`⟮`?(o=`⎧`,l=`⎩`,c=`⎪`,f=`Size4-Regular`):e===`\\rgroup`||e===`⟯`?(o=`⎫`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):e===`\\lmoustache`||e===`⎰`?(o=`⎧`,l=`⎭`,c=`⎪`,f=`Size4-Regular`):(e===`\\rmoustache`||e===`⎱`)&&(o=`⎫`,l=`⎩`,c=`⎪`,f=`Size4-Regular`);var p=Hr(o,f,i),m=p.height+p.depth,h=Hr(c,f,i),g=h.height+h.depth,_=Hr(l,f,i),v=_.height+_.depth,y=0,b=1;if(s!==null){var x=Hr(s,f,i);y=x.height+x.depth,b=2}var S=m+v+y,ee=S+Math.max(0,Math.ceil((t-S)/(b*g)))*b*g,te=r.fontMetrics().axisHeight;n&&(te*=r.sizeMultiplier);var C=ee/2-te,ne=[];if(u.length>0){var w=ee-m-v,re=Math.round(ee*1e3),ie=Ne(u,Math.round(w*1e3)),ae=new Qe(u,ie),T=k(d/1e3),oe=k(re/1e3),E=on([],[new Ze([ae],{width:T,height:oe,viewBox:`0 0 `+d+` `+re})],r);E.height=re/1e3,E.style.width=T,E.style.height=oe,ne.push({type:`elem`,elem:E})}else{if(ne.push(Jr(l,f,i,r)),ne.push(Zr),s===null){var se=ee-m-v+2*Xr;ne.push(Yr(c,se,r))}else{var ce=(ee-m-v-y)/2+2*Xr;ne.push(Yr(c,ce,r)),ne.push(Zr),ne.push(Jr(s,f,i,r)),ne.push(Zr),ne.push(Yr(c,ce,r))}ne.push(Zr),ne.push(Jr(o,f,i,r))}var le=r.havingBaseStyle(D.TEXT);return Ur(B([`delimsizing`,`mult`],[fn({positionType:`bottom`,positionData:C,children:ne})],le),D.TEXT,r,a)},ti=80,ni=.08,ri=function(e,t,n,r,i){return on([`hide-tail`],[new Ze([new Qe(e,Ae(e,r,n))],{width:`400em`,height:k(t),viewBox:`0 0 400000 `+n,preserveAspectRatio:`xMinYMin slice`})],i)},ii=function(e,t){var n=t.havingBaseSizing(),r=mi(`\\surd`,e*n.sizeMultiplier,fi,n),i=n.sizeMultiplier,a=Math.max(0,t.minRuleThickness-t.fontMetrics().sqrtRuleThickness),o,s,c,l,u;return r.type===`small`?(l=1e3+1e3*a+ti,e<1?i=1:e<1.4&&(i=.7),s=(1+a+ni)/i,c=(1+a)/i,o=ri(`sqrtMain`,s,l,a,t),o.style.minWidth=`0.853em`,u=.833/i):r.type===`large`?(l=(1e3+ti)*ci[r.size],c=(ci[r.size]+a)/i,s=(ci[r.size]+a+ni)/i,o=ri(`sqrtSize`+r.size,s,l,a,t),o.style.minWidth=`1.02em`,u=1/i):(s=e+a+ni,c=e+a,l=Math.floor(1e3*e+a)+ti,o=ri(`sqrtTall`,s,l,a,t),o.style.minWidth=`0.742em`,u=1.056),o.height=c,o.style.height=k(s),{span:o,advanceWidth:u,ruleWidth:(t.fontMetrics().sqrtRuleThickness+a)*i}},ai=new Set([`(`,`\\lparen`,`)`,`\\rparen`,`[`,`\\lbrack`,`]`,`\\rbrack`,`\\{`,`\\lbrace`,`\\}`,`\\rbrace`,`\\lfloor`,`\\rfloor`,`⌊`,`⌋`,`\\lceil`,`\\rceil`,`⌈`,`⌉`,`\\surd`]),oi=new Set([`\\uparrow`,`\\downarrow`,`\\updownarrow`,`\\Uparrow`,`\\Downarrow`,`\\Updownarrow`,`|`,`\\|`,`\\vert`,`\\Vert`,`\\lvert`,`\\rvert`,`\\lVert`,`\\rVert`,`\\lgroup`,`\\rgroup`,`⟮`,`⟯`,`\\lmoustache`,`\\rmoustache`,`⎰`,`⎱`]),si=new Set([`<`,`>`,`\\langle`,`\\rangle`,`/`,`\\backslash`,`\\lt`,`\\gt`]),ci=[0,1.2,1.8,2.4,3],li=function(e,t,n,r,i){if(e===`<`||e===`\\lt`||e===`⟨`?e=`\\langle`:(e===`>`||e===`\\gt`||e===`⟩`)&&(e=`\\rangle`),ai.has(e)||si.has(e))return qr(e,t,!1,n,r,i);if(oi.has(e))return ei(e,ci[t],!1,n,r,i);throw new m(`Illegal delimiter: '`+e+`'`)},ui=[{type:`small`,style:D.SCRIPTSCRIPT},{type:`small`,style:D.SCRIPT},{type:`small`,style:D.TEXT},{type:`large`,size:1},{type:`large`,size:2},{type:`large`,size:3},{type:`large`,size:4}],di=[{type:`small`,style:D.SCRIPTSCRIPT},{type:`small`,style:D.SCRIPT},{type:`small`,style:D.TEXT},{type:`stack`}],fi=[{type:`small`,style:D.SCRIPTSCRIPT},{type:`small`,style:D.SCRIPT},{type:`small`,style:D.TEXT},{type:`large`,size:1},{type:`large`,size:2},{type:`large`,size:3},{type:`large`,size:4},{type:`stack`}],pi=function(e){if(e.type===`small`)return`Main-Regular`;if(e.type===`large`)return`Size`+e.size+`-Regular`;if(e.type===`stack`)return`Size4-Regular`;var t=e.type;throw Error(`Add support for delim type '`+t+`' here.`)},mi=function(e,t,n,r){for(var i=Math.min(2,3-r.style.size);i<n.length;i++){var a=n[i];if(a.type===`stack`)break;var o=Hr(e,pi(a),`math`),s=o.height+o.depth;if(a.type===`small`){var c=r.havingBaseStyle(a.style);s*=c.sizeMultiplier}if(s>t)return a}return n[n.length-1]},hi=function(e,t,n,r,i,a){e===`<`||e===`\\lt`||e===`⟨`?e=`\\langle`:(e===`>`||e===`\\gt`||e===`⟩`)&&(e=`\\rangle`);var o=si.has(e)?ui:ai.has(e)?fi:di,s=mi(e,t,o,r);return s.type===`small`?Gr(e,s.style,n,r,i,a):s.type===`large`?qr(e,s.size,n,r,i,a):ei(e,t,n,r,i,a)},gi=function(e,t,n,r,i,a){var o=r.fontMetrics().axisHeight*r.sizeMultiplier,s=901,c=5/r.fontMetrics().ptPerEm,l=Math.max(t-o,n+o);return hi(e,Math.max(l/500*s,2*l-c),!0,r,i,a)},_i={"\\bigl":{mclass:`mopen`,size:1},"\\Bigl":{mclass:`mopen`,size:2},"\\biggl":{mclass:`mopen`,size:3},"\\Biggl":{mclass:`mopen`,size:4},"\\bigr":{mclass:`mclose`,size:1},"\\Bigr":{mclass:`mclose`,size:2},"\\biggr":{mclass:`mclose`,size:3},"\\Biggr":{mclass:`mclose`,size:4},"\\bigm":{mclass:`mrel`,size:1},"\\Bigm":{mclass:`mrel`,size:2},"\\biggm":{mclass:`mrel`,size:3},"\\Biggm":{mclass:`mrel`,size:4},"\\big":{mclass:`mord`,size:1},"\\Big":{mclass:`mord`,size:2},"\\bigg":{mclass:`mord`,size:3},"\\Bigg":{mclass:`mord`,size:4}},vi=new Set(`(,\\lparen,),\\rparen,[,\\lbrack,],\\rbrack,\\{,\\lbrace,\\},\\rbrace,\\lfloor,\\rfloor,⌊,⌋,\\lceil,\\rceil,⌈,⌉,<,>,\\langle,⟨,\\rangle,⟩,\\lt,\\gt,\\lvert,\\rvert,\\lVert,\\rVert,\\lgroup,\\rgroup,⟮,⟯,\\lmoustache,\\rmoustache,⎰,⎱,/,\\backslash,|,\\vert,\\|,\\Vert,\\uparrow,\\Uparrow,\\downarrow,\\Downarrow,\\updownarrow,\\Updownarrow,.`.split(`,`));function yi(e){return`isMiddle`in e}function bi(e,t){var n=Sr(e);if(n&&vi.has(n.text))return n;throw n?new m(`Invalid delimiter '`+n.text+`' after '`+t.funcName+`'`,e):new m(`Invalid delimiter type '`+e.type+`'`,e)}V({type:`delimsizing`,names:[`\\bigl`,`\\Bigl`,`\\biggl`,`\\Biggl`,`\\bigr`,`\\Bigr`,`\\biggr`,`\\Biggr`,`\\bigm`,`\\Bigm`,`\\biggm`,`\\Biggm`,`\\big`,`\\Big`,`\\bigg`,`\\Bigg`],numArgs:1,argTypes:[`primitive`],handler:(e,t)=>{var n=bi(Dn(t[0]),e);return{type:`delimsizing`,mode:e.parser.mode,size:_i[e.funcName].size,mclass:_i[e.funcName].mclass,delim:n.text}},htmlBuilder:(e,t)=>e.delim===`.`?B([e.mclass]):li(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!==`.`&&t.push(qn(e.delim,e.mode));var n=new H(`mo`,t);e.mclass===`mopen`||e.mclass===`mclose`?n.setAttribute(`fence`,`true`):n.setAttribute(`fence`,`false`),n.setAttribute(`stretchy`,`true`);var r=k(ci[e.size]);return n.setAttribute(`minsize`,r),n.setAttribute(`maxsize`,r),n}});function xi(e){if(!e.body)throw Error(`Bug: The leftright ParseNode wasn't fully parsed.`)}V({type:`leftright-right`,names:[`\\right`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=e.parser.gullet.macros.get(`\\current@color`);if(n&&typeof n!=`string`)throw new m(`\\current@color set to non-string in \\right`);return{type:`leftright-right`,mode:e.parser.mode,delim:bi(t[0],e).text,color:n}}}),V({type:`leftright`,names:[`\\left`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=bi(t[0],e),r=e.parser;++r.leftrightDepth;var i=r.parseExpression(!1);--r.leftrightDepth,r.expect(`\\right`,!1);var a=U(r.parseFunction(),`leftright-right`);return{type:`leftright`,mode:r.mode,body:i,left:n.text,right:a.delim,rightColor:a.color}},htmlBuilder:(e,t)=>{xi(e);for(var n=Nn(e.body,t,!0,[`mopen`,`mclose`]),r=0,i=0,a=!1,o=0;o<n.length;o++)yi(n[o])?a=!0:(r=Math.max(n[o].height,r),i=Math.max(n[o].depth,i));r*=t.sizeMultiplier,i*=t.sizeMultiplier;var s=e.left===`.`?Rn(t,[`mopen`]):gi(e.left,r,i,t,e.mode,[`mopen`]);if(n.unshift(s),a)for(var c=1;c<n.length;c++){var l=n[c];if(yi(l)){var u=l.isMiddle;n[c]=gi(u.delim,r,i,u.options,e.mode,[])}}var d;if(e.right===`.`)d=Rn(t,[`mclose`]);else{var f=e.rightColor?t.withColor(e.rightColor):t;d=gi(e.right,r,i,f,e.mode,[`mclose`])}return n.push(d),B([`minner`],n,t)},mathmlBuilder:(e,t)=>{xi(e);var n=Qn(e.body,t);if(e.left!==`.`){var r=new H(`mo`,[qn(e.left,e.mode)]);r.setAttribute(`fence`,`true`),n.unshift(r)}if(e.right!==`.`){var i=new H(`mo`,[qn(e.right,e.mode)]);i.setAttribute(`fence`,`true`),e.rightColor&&i.setAttribute(`mathcolor`,e.rightColor),n.push(i)}return Jn(n)}}),V({type:`middle`,names:[`\\middle`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=bi(t[0],e);if(!e.parser.leftrightDepth)throw new m(`\\middle without preceding \\left`,n);return{type:`middle`,mode:e.parser.mode,delim:n.text}},htmlBuilder:(e,t)=>{var n;return e.delim===`.`?n=Rn(t,[]):(n=li(e.delim,1,t,e.mode,[]),n.isMiddle={delim:e.delim,options:t}),n},mathmlBuilder:(e,t)=>{var n=new H(`mo`,[e.delim===`\\vert`||e.delim===`|`?qn(`|`,`text`):qn(e.delim,e.mode)]);return n.setAttribute(`fence`,`true`),n.setAttribute(`lspace`,`0.05em`),n.setAttribute(`rspace`,`0.05em`),n}}),V({type:`enclose`,names:[`\\colorbox`],numArgs:2,allowedInText:!0,argTypes:[`color`,`hbox`],handler(e,t,n){var r=e.parser,i=e.funcName,a=U(t[0],`color-token`).color,o=t[1];return{type:`enclose`,mode:r.mode,label:i,backgroundColor:a,body:o}},htmlBuilder:(e,t)=>{var n=un(zn(e.body,t),t),r=e.label.slice(1),i=t.sizeMultiplier,a,o,s=S(e.body);if(r===`sout`)a=B([`katex-stretchy`,`katex-sout`]),a.height=t.fontMetrics().defaultRuleThickness/i,o=-.5*t.fontMetrics().xHeight;else if(r===`phase`){var c=ze({number:.6,unit:`pt`},t),l=ze({number:.35,unit:`ex`},t),u=t.havingBaseSizing();i/=u.sizeMultiplier;var d=n.height+n.depth+c+l;n.style.paddingLeft=k(d/2+c);var f=Math.floor(1e3*d*i);a=on([`hide-tail`],[new Ze([new Qe(`phase`,Oe(f))],{width:`400em`,height:k(f/1e3),viewBox:`0 0 400000 `+f,preserveAspectRatio:`xMinYMin slice`})],t),a.style.height=k(d),o=n.depth+c+l}else{/cancel/.test(r)?s||n.classes.push(`cancel-pad`):r===`angl`?n.classes.push(`anglpad`):n.classes.push(`boxpad`);var p,m,h=0;/box/.test(r)?(h=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),p=t.fontMetrics().fboxsep+(r===`colorbox`?0:h),m=p):r===`angl`?(h=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),p=4*h,m=Math.max(0,.25-n.depth)):(p=s?.2:0,m=p),a=hr(n,r,p,m,t),/fbox|boxed|fcolorbox/.test(r)?(a.style.borderStyle=`solid`,a.style.borderWidth=k(h)):r===`angl`&&h!==.049&&(a.style.borderTopWidth=k(h),a.style.borderRightWidth=k(h)),o=n.depth+m,e.backgroundColor&&(a.style.backgroundColor=e.backgroundColor,e.borderColor&&(a.style.borderColor=e.borderColor))}var g;if(e.backgroundColor)g=fn({positionType:`individualShift`,children:[{type:`elem`,elem:a,shift:o},{type:`elem`,elem:n,shift:0}]});else{var _=/cancel|phase/.test(r)?[`svg-align`]:[];g=fn({positionType:`individualShift`,children:[{type:`elem`,elem:n,shift:0},{type:`elem`,elem:a,shift:o,wrapperClasses:_}]})}return/cancel/.test(r)&&(g.height=n.height,g.depth=n.depth),/cancel/.test(r)&&!s?B([`mord`,`cancel-lap`],[g],t):B([`mord`],[g],t)},mathmlBuilder:(e,t)=>{var n,r=new H(e.label.includes(`colorbox`)?`mpadded`:`menclose`,[er(e.body,t)]);switch(e.label){case`\\cancel`:r.setAttribute(`notation`,`updiagonalstrike`);break;case`\\bcancel`:r.setAttribute(`notation`,`downdiagonalstrike`);break;case`\\phase`:r.setAttribute(`notation`,`phasorangle`);break;case`\\sout`:r.setAttribute(`notation`,`horizontalstrike`);break;case`\\fbox`:r.setAttribute(`notation`,`box`);break;case`\\angl`:r.setAttribute(`notation`,`actuarial`);break;case`\\fcolorbox`:case`\\colorbox`:if(n=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,r.setAttribute(`width`,`+`+2*n+`pt`),r.setAttribute(`height`,`+`+2*n+`pt`),r.setAttribute(`lspace`,n+`pt`),r.setAttribute(`voffset`,n+`pt`),e.label===`\\fcolorbox`){var i=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);r.setAttribute(`style`,`border: `+k(i)+` solid `+e.borderColor)}break;case`\\xcancel`:r.setAttribute(`notation`,`updiagonalstrike downdiagonalstrike`)}return e.backgroundColor&&r.setAttribute(`mathbackground`,e.backgroundColor),r}}),V({type:`enclose`,names:[`\\fcolorbox`],numArgs:3,allowedInText:!0,argTypes:[`color`,`color`,`hbox`],handler(e,t,n){var r=e.parser,i=e.funcName,a=U(t[0],`color-token`).color,o=U(t[1],`color-token`).color,s=t[2];return{type:`enclose`,mode:r.mode,label:i,backgroundColor:o,borderColor:a,body:s}}}),V({type:`enclose`,names:[`\\fbox`],numArgs:1,argTypes:[`hbox`],allowedInText:!0,handler(e,t){return{type:`enclose`,mode:e.parser.mode,label:`\\fbox`,body:t[0]}}}),V({type:`enclose`,names:[`\\cancel`,`\\bcancel`,`\\xcancel`,`\\phase`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`enclose`,mode:n.mode,label:r,body:i}}}),V({type:`enclose`,names:[`\\sout`],numArgs:1,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName;n.mode===`math`&&Xt({strict:n.settings.strict,errorCode:`mathVsSout`,errorMsg:`LaTeX's \\sout works only in text mode`,report:!0});var i=t[0];return{type:`enclose`,mode:n.mode,label:r,body:i}}}),V({type:`enclose`,names:[`\\angl`],numArgs:1,argTypes:[`hbox`],allowedInText:!1,handler(e,t){return{type:`enclose`,mode:e.parser.mode,label:`\\angl`,body:t[0]}}});var Si={};function Ci(e){for(var t=e.type,n=e.names,r=e.props,i=e.handler,a=e.htmlBuilder,o=e.mathmlBuilder,s={type:t,numArgs:r.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:i},c=0;c<n.length;++c)Si[n[c]]=s;a&&(wn[t]=a),o&&(Tn[t]=o)}var wi={};function W(e,t){wi[e]=t}var Ti=class e{constructor(e,t,n){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=t,this.end=n}static range(t,n){return n?!t||!t.loc||!n.loc||t.loc.lexer!==n.loc.lexer?null:new e(t.loc.lexer,t.loc.start,n.loc.end):t&&t.loc}},Ei=class e{constructor(e,t){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=t}range(t,n){return new e(n,Ti.range(this,t))}};function Di(e){var t=[];e.consumeSpaces();var n=e.fetch().text;for(n===`\\relax`&&(e.consume(),e.consumeSpaces(),n=e.fetch().text);n===`\\hline`||n===`\\hdashline`;)e.consume(),t.push(n===`\\hdashline`),e.consumeSpaces(),n=e.fetch().text;return t}var Oi=e=>{if(!e.parser.settings.displayMode)throw new m(`{`+e.envName+`} can be used only in display mode.`)},ki=new Set([`gather`,`gather*`]);function Ai(e){if(!e.includes(`ed`))return!e.includes(`*`)}function ji(e,t,n){var r=t.hskipBeforeAndAfter,i=t.addJot,a=t.cols,o=t.arraystretch,s=t.colSeparationType,c=t.autoTag,l=t.singleRow,u=t.emptySingleRow,d=t.maxNumCols,f=t.leqno;if(e.gullet.beginGroup(),l||e.gullet.macros.set(`\\cr`,`\\\\\\relax`),!o){var p=e.gullet.expandMacroAsText(`\\arraystretch`);if(p==null)o=1;else if(o=parseFloat(p),!o||o<0)throw new m(`Invalid \\arraystretch: `+p)}e.gullet.beginGroup();var h=[],g=[h],_=[],v=[],y=c==null?void 0:[];function b(){c&&e.gullet.macros.set(`\\@eqnsw`,`1`,!0)}function x(){y&&(e.gullet.macros.get(`\\df@tag`)?(y.push(e.subparse([new Ei(`\\df@tag`)])),e.gullet.macros.set(`\\df@tag`,void 0,!0)):y.push(!!c&&e.gullet.macros.get(`\\@eqnsw`)===`1`))}for(b(),v.push(Di(e));;){var S=e.parseExpression(!1,l?`\\end`:`\\\\`);e.gullet.endGroup(),e.gullet.beginGroup();var ee={type:`ordgroup`,mode:e.mode,body:S};n&&(ee={type:`styling`,mode:e.mode,style:n,resetFont:!0,body:[ee]}),h.push(ee);var te=e.fetch().text;if(te===`&`){if(d&&h.length===d){if(l||s)throw new m(`Too many tab characters: &`,e.nextToken);Xt({strict:e.settings.strict,errorCode:`textEnv`,errorMsg:`Too few columns specified in the {array} column argument.`,report:!0})}e.consume()}else if(te===`\\end`){x(),h.length===1&&ee.type===`styling`&&ee.body.length===1&&ee.body[0].type===`ordgroup`&&ee.body[0].body.length===0&&(g.length>1||!u)&&!Array.isArray(y?.[y.length-1])&&!(c&&y?.[y.length-1]===!0)&&g.pop(),v.length<g.length+1&&v.push([]);break}else if(te===`\\\\`){e.consume();var C=void 0;e.gullet.future().text!==` `&&(C=e.parseSizeGroup(!0)),_.push(C?C.value:null),x(),v.push(Di(e)),h=[],g.push(h),b()}else throw new m(`Expected & or \\\\ or \\cr or \\end`,e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:`array`,mode:e.mode,addJot:i,arraystretch:o,body:g,cols:a,rowGaps:_,hskipBeforeAndAfter:r,hLinesBeforeRow:v,colSeparationType:s,tags:y,leqno:f}}function Mi(e){return e.slice(0,1)===`d`?`display`:`text`}var Ni=function(e,t){var n,r,i=e.body.length,a=e.hLinesBeforeRow,o=0,s=Array(i),c=[],l=Math.max(t.fontMetrics().arrayRuleWidth,t.minRuleThickness),u=1/t.fontMetrics().ptPerEm,d=5*u;e.colSeparationType&&e.colSeparationType===`small`&&(d=.2778*(t.havingStyle(D.SCRIPT).sizeMultiplier/t.sizeMultiplier));var f=e.colSeparationType===`CD`?ze({number:3,unit:`ex`},t):12*u,p=3*u,h=e.arraystretch*f,g=.7*h,_=.3*h,v=0;function y(e){for(var t=0;t<e.length;++t)t>0&&(v+=.25),c.push({pos:v,isDashed:e[t]})}for(y(a[0]),n=0;n<e.body.length;++n){var b=e.body[n],x=g,S=_;o<b.length&&(o=b.length);var ee={cells:Array(b.length),height:0,depth:0,pos:0};for(r=0;r<b.length;++r){var te=zn(b[r],t);S<te.depth&&(S=te.depth),x<te.height&&(x=te.height),ee.cells[r]=te}var C=e.rowGaps[n],ne=0;C&&(ne=ze(C,t),ne>0&&(ne+=_,S<ne&&(S=ne),ne=0)),e.addJot&&n<e.body.length-1&&(S+=p),ee.height=x,ee.depth=S,v+=x,ee.pos=v,v+=S+ne,s[n]=ee,y(a[n+1])}var w=v/2+t.fontMetrics().axisHeight,re=e.cols||[],ie=[],ae,T,oe=[];if(e.tags&&e.tags.some(e=>e))for(n=0;n<i;++n){var E=s[n],se=E.pos-w,ce=e.tags[n],le=void 0;le=ce===!0?B([`eqn-num`],[],t):ce===!1?B([],[],t):B([],Nn(ce,t,!0),t),le.depth=E.depth,le.height=E.height,oe.push({type:`elem`,elem:le,shift:se})}for(r=0,T=0;r<o||T<re.length;++r,++T){for(var ue=re[T],de=!0;(fe=ue)?.type===`separator`;){var fe;if(de||(ae=B([`arraycolsep`],[]),ae.style.width=k(t.fontMetrics().doubleRuleSep),ie.push(ae)),ue.separator===`|`||ue.separator===`:`){var pe=ue.separator===`|`?`solid`:`dashed`,me=B([`vertical-separator`],[],t);me.style.height=k(v),me.style.borderRightWidth=k(l),me.style.borderRightStyle=pe,me.style.margin=`0 `+k(-l/2);var he=v-w;he&&(me.style.verticalAlign=k(-he)),ie.push(me)}else throw new m(`Invalid separator type: `+ue.separator);T++,ue=re[T],de=!1}if(!(r>=o)){var ge=void 0;(r>0||e.hskipBeforeAndAfter)&&(ge=ue?.pregap??d,ge!==0&&(ae=B([`arraycolsep`],[]),ae.style.width=k(ge),ie.push(ae)));var _e=[];for(n=0;n<i;++n){var ve=s[n],ye=ve.cells[r];if(ye){var be=ve.pos-w;ye.depth=ve.depth,ye.height=ve.height,_e.push({type:`elem`,elem:ye,shift:be})}}var xe=fn({positionType:`individualShift`,children:_e}),Se=B([`col-align-`+(ue?.align||`c`)],[xe]);ie.push(Se),(r<o-1||e.hskipBeforeAndAfter)&&(ge=ue?.postgap??d,ge!==0&&(ae=B([`arraycolsep`],[]),ae.style.width=k(ge),ie.push(ae)))}}var O=B([`mtable`],ie);if(c.length>0){for(var Ce=sn(`katex-hline`,t,l),we=sn(`katex-hdashline`,t,l),Te=[{type:`elem`,elem:O,shift:0}];c.length>0;){var Ee=c.pop(),De=Ee.pos-w;Ee.isDashed?Te.push({type:`elem`,elem:we,shift:De}):Te.push({type:`elem`,elem:Ce,shift:De})}O=fn({positionType:`individualShift`,children:Te})}if(oe.length===0)return B([`mord`],[O],t);var Oe=B([`katex-tag`],[fn({positionType:`individualShift`,children:oe})],t);return ln([O,Oe])},Pi={c:`center `,l:`left `,r:`right `},Fi=function(e,t){for(var n=[],r=new H(`mtd`,[],[`mtr-glue`]),i=new H(`mtd`,[],[`mml-eqn-num`]),a=0;a<e.body.length;a++){for(var o=e.body[a],s=[],c=0;c<o.length;c++)s.push(new H(`mtd`,[er(o[c],t)]));e.tags&&e.tags[a]&&(s.unshift(r),s.push(r),e.leqno?s.unshift(i):s.push(i)),n.push(new H(`mtr`,s))}var l=new H(`mtable`,n),u=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);l.setAttribute(`rowspacing`,k(u));var d=``,f=``;if(e.cols&&e.cols.length>0){var p=e.cols,m=``,h=!1,g=0,_=p.length;p[0].type===`separator`&&(d+=`top `,g=1),p[p.length-1].type===`separator`&&(d+=`bottom `,--_);for(var v=g;v<_;v++){var y=p[v];y.type===`align`?(f+=Pi[y.align],h&&(m+=`none `),h=!0):y.type===`separator`&&(h&&=(m+=y.separator===`|`?`solid `:`dashed `,!1))}l.setAttribute(`columnalign`,f.trim()),/[sd]/.test(m)&&l.setAttribute(`columnlines`,m.trim())}if(e.colSeparationType===`align`){for(var b=e.cols||[],x=``,S=1;S<b.length;S++)x+=S%2?`0em `:`1em `;l.setAttribute(`columnspacing`,x.trim())}else e.colSeparationType===`alignat`||e.colSeparationType===`gather`?l.setAttribute(`columnspacing`,`0em`):e.colSeparationType===`small`?l.setAttribute(`columnspacing`,`0.2778em`):e.colSeparationType===`CD`?l.setAttribute(`columnspacing`,`0.5em`):l.setAttribute(`columnspacing`,`1em`);var ee=``,te=e.hLinesBeforeRow;d+=te[0].length>0?`left `:``,d+=te[te.length-1].length>0?`right `:``;for(var C=1;C<te.length-1;C++)ee+=te[C].length===0?`none `:te[C][0]?`dashed `:`solid `;return/[sd]/.test(ee)&&l.setAttribute(`rowlines`,ee.trim()),d!==``&&(l=new H(`menclose`,[l]),l.setAttribute(`notation`,d.trim())),e.arraystretch&&e.arraystretch<1&&(l=new H(`mstyle`,[l]),l.setAttribute(`scriptlevel`,`1`)),l},Ii=function(e,t){e.envName.includes(`ed`)||Oi(e);var n=[],r=e.envName===`split`,i=ji(e.parser,{cols:n,addJot:!0,autoTag:r?void 0:Ai(e.envName),emptySingleRow:!0,colSeparationType:e.envName.includes(`at`)?`alignat`:`align`,maxNumCols:r?2:void 0,leqno:e.parser.settings.leqno},`display`),a=0,o=0,s={type:`ordgroup`,mode:e.mode,body:[]};if(t[0]&&t[0].type===`ordgroup`){var c=`Number of columns should be a positive integer`,l=Cr(t[0],c);if(!/^[0-9]+$/.test(l)||Number(l)<1)throw new m(c,t[0]);a=Number(l),o=a*2}var u=!o;i.body.forEach(function(e){for(var t=1;t<e.length;t+=2)U(U(e[t],`styling`).body[0],`ordgroup`).body.unshift(s);if(u)o<e.length&&(o=e.length);else{var n=e.length/2;if(a<n)throw new m(`Too many math in a row: expected `+a+`, but got `+n,e[0])}});for(var d=0;d<o;++d){var f=`r`,p=0;d%2==1?f=`l`:d>0&&u&&(p=1),n[d]={type:`align`,align:f,pregap:p,postgap:0}}return i.colSeparationType=u?`align`:`alignat`,i};Ci({type:`array`,names:[`array`,`darray`],props:{numArgs:1},handler(e,t){var n=(Sr(t[0])?[t[0]]:U(t[0],`ordgroup`).body).map(function(e){var t=xr(e).text;if(`lcr`.includes(t))return{type:`align`,align:t};if(t===`|`)return{type:`separator`,separator:`|`};if(t===`:`)return{type:`separator`,separator:`:`};throw new m(`Unknown column alignment: `+t,e)}),r={cols:n,hskipBeforeAndAfter:!0,maxNumCols:n.length};return ji(e.parser,r,Mi(e.envName))},htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`matrix`,`pmatrix`,`bmatrix`,`Bmatrix`,`vmatrix`,`Vmatrix`,`matrix*`,`pmatrix*`,`bmatrix*`,`Bmatrix*`,`vmatrix*`,`Vmatrix*`],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:[`(`,`)`],bmatrix:[`[`,`]`],Bmatrix:[`\\{`,`\\}`],vmatrix:[`|`,`|`],Vmatrix:[`\\Vert`,`\\Vert`]}[e.envName.replace(`*`,``)],n=`c`,r={hskipBeforeAndAfter:!1,cols:[{type:`align`,align:n}]};if(e.envName.charAt(e.envName.length-1)===`*`){var i=e.parser;if(i.consumeSpaces(),i.fetch().text===`[`){if(i.consume(),i.consumeSpaces(),n=i.fetch().text,!`lcr`.includes(n))throw new m(`Expected l or c or r`,i.nextToken);i.consume(),i.consumeSpaces(),i.expect(`]`),i.consume(),r.cols=[{type:`align`,align:n}]}}var a=ji(e.parser,r,Mi(e.envName)),o=Math.max(0,...a.body.map(e=>e.length));return a.cols=Array(o).fill({type:`align`,align:n}),t?{type:`leftright`,mode:e.mode,body:[a],left:t[0],right:t[1],rightColor:void 0}:a},htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`smallmatrix`],props:{numArgs:0},handler(e){var t=ji(e.parser,{arraystretch:.5},`script`);return t.colSeparationType=`small`,t},htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`subarray`],props:{numArgs:1},handler(e,t){var n=(Sr(t[0])?[t[0]]:U(t[0],`ordgroup`).body).map(function(e){var t=xr(e).text;if(`lc`.includes(t))return{type:`align`,align:t};throw new m(`Unknown column alignment: `+t,e)});if(n.length>1)throw new m(`{subarray} can contain only one column`);var r={cols:n,hskipBeforeAndAfter:!1,arraystretch:.5},i=ji(e.parser,r,`script`);if(i.body.length>0&&i.body[0].length>1)throw new m(`{subarray} can contain only one column`);return i},htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`cases`,`dcases`,`rcases`,`drcases`],props:{numArgs:0},handler(e){var t=ji(e.parser,{arraystretch:1.2,cols:[{type:`align`,align:`l`,pregap:0,postgap:1},{type:`align`,align:`l`,pregap:0,postgap:0}]},Mi(e.envName));return{type:`leftright`,mode:e.mode,body:[t],left:e.envName.includes(`r`)?`.`:`\\{`,right:e.envName.includes(`r`)?`\\}`:`.`,rightColor:void 0}},htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`align`,`align*`,`aligned`,`split`],props:{numArgs:0},handler:Ii,htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`gathered`,`gather`,`gather*`],props:{numArgs:0},handler(e){ki.has(e.envName)&&Oi(e);var t={cols:[{type:`align`,align:`c`}],addJot:!0,colSeparationType:`gather`,autoTag:Ai(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return ji(e.parser,t,`display`)},htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`alignat`,`alignat*`,`alignedat`],props:{numArgs:1},handler:Ii,htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`equation`,`equation*`],props:{numArgs:0},handler(e){Oi(e);var t={autoTag:Ai(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return ji(e.parser,t,`display`)},htmlBuilder:Ni,mathmlBuilder:Fi}),Ci({type:`array`,names:[`CD`],props:{numArgs:0},handler(e){return Oi(e),Lr(e.parser)},htmlBuilder:Ni,mathmlBuilder:Fi}),W(`\\nonumber`,`\\gdef\\@eqnsw{0}`),W(`\\notag`,`\\nonumber`),V({type:`text`,names:[`\\hline`,`\\hdashline`],numArgs:0,allowedInText:!0,allowedInMath:!0,handler(e,t){throw new m(e.funcName+` valid only within array environment`)}});var Li=Si;V({type:`environment`,names:[`\\begin`,`\\end`],numArgs:1,argTypes:[`text`],handler(e,t){var n=e.parser,r=e.funcName,i=t[0];if(i.type!==`ordgroup`)throw new m(`Invalid environment name`,i);var a=Cr(i,`Environment name should contain only text characters and spaces`,!0);if(r===`\\begin`){if(!Object.prototype.hasOwnProperty.call(Li,a))throw new m(`No such environment: `+a,i);var o=Li[a],s=n.parseArguments(`\\begin{`+a+`}`,o),c=s.args,l=s.optArgs,u={mode:n.mode,envName:a,parser:n},d=o.handler(u,c,l);n.expect(`\\end`,!1);var f=n.nextToken,p=U(n.parseFunction(),`environment`);if(p.name!==a)throw new m(`Mismatch: \\begin{`+a+`} matched by \\end{`+p.name+`}`,f);return d}return{type:`environment`,mode:n.mode,name:a,nameGroup:i}}});var Ri=(e,t)=>{var n=e.font,r=t.withFont(n);return zn(e.body,r)},zi=(e,t)=>{var n=e.font,r=t.withFont(n);return er(e.body,r)},Bi={"\\Bbb":`\\mathbb`,"\\bold":`\\mathbf`,"\\frak":`\\mathfrak`};V({type:`font`,names:[`\\mathrm`,`\\mathit`,`\\mathbf`,`\\mathnormal`,`\\mathsfit`,`\\mathbb`,`\\mathcal`,`\\mathfrak`,`\\mathscr`,`\\mathsf`,`\\mathtt`,`\\Bbb`,`\\bold`,`\\frak`],numArgs:1,allowedInArgument:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=Dn(t[0]),a=r in Bi?Bi[r]:r;return{type:`font`,mode:n.mode,font:a.slice(1),body:i}},htmlBuilder:Ri,mathmlBuilder:zi}),V({type:`mclass`,names:[`\\boldsymbol`,`\\bm`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`mclass`,mode:n.mode,mclass:jr(r),body:[{type:`font`,mode:n.mode,font:`boldsymbol`,body:r}],isCharacterBox:S(r)}}}),V({type:`font`,names:[`\\rm`,`\\sf`,`\\tt`,`\\bf`,`\\it`,`\\cal`],numArgs:0,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=e.breakOnTokenText,a=n.mode,o=n.parseExpression(!0,i);return{type:`font`,mode:a,font:`math`+r.slice(1),body:{type:`ordgroup`,mode:n.mode,body:o}}}});var Vi=(e,t)=>{var n=t.style,r=n.fracNum(),i=n.fracDen(),a=t.havingStyle(r),o=zn(e.numer,a,t);if(e.continued){var s=8.5/t.fontMetrics().ptPerEm,c=3.5/t.fontMetrics().ptPerEm;o.height=o.height<s?s:o.height,o.depth=o.depth<c?c:o.depth}a=t.havingStyle(i);var l=zn(e.denom,a,t),u,d,f;e.hasBarLine?(e.barSize?(d=ze(e.barSize,t),u=sn(`frac-line`,t,d)):u=sn(`frac-line`,t),d=u.height,f=u.height):(u=null,d=0,f=t.fontMetrics().defaultRuleThickness);var p,m,h;n.size===D.DISPLAY.size?(p=t.fontMetrics().num1,m=d>0?3*f:7*f,h=t.fontMetrics().denom1):(d>0?(p=t.fontMetrics().num2,m=f):(p=t.fontMetrics().num3,m=3*f),h=t.fontMetrics().denom2);var g;if(u){var _=t.fontMetrics().axisHeight;p-o.depth-(_+.5*d)<m&&(p+=m-(p-o.depth-(_+.5*d))),_-.5*d-(l.height-h)<m&&(h+=m-(_-.5*d-(l.height-h)));var v=-(_-.5*d);g=fn({positionType:`individualShift`,children:[{type:`elem`,elem:l,shift:h},{type:`elem`,elem:u,shift:v},{type:`elem`,elem:o,shift:-p}]})}else{var y=p-o.depth-(l.height-h);y<m&&(p+=.5*(m-y),h+=.5*(m-y)),g=fn({positionType:`individualShift`,children:[{type:`elem`,elem:l,shift:h},{type:`elem`,elem:o,shift:-p}]})}a=t.havingStyle(n),g.height*=a.sizeMultiplier/t.sizeMultiplier,g.depth*=a.sizeMultiplier/t.sizeMultiplier;var b=n.size===D.DISPLAY.size?t.fontMetrics().delim1:n.size===D.SCRIPTSCRIPT.size?t.havingStyle(D.SCRIPT).fontMetrics().delim2:t.fontMetrics().delim2,x=e.leftDelim==null?Rn(t,[`mopen`]):hi(e.leftDelim,b,!0,t.havingStyle(n),e.mode,[`mopen`]),S=e.continued?B([]):e.rightDelim==null?Rn(t,[`mclose`]):hi(e.rightDelim,b,!0,t.havingStyle(n),e.mode,[`mclose`]);return B([`mord`].concat(a.sizingClasses(t)),[x,B([`mfrac`],[g]),S],t)},Hi=(e,t)=>{var n=new H(`mfrac`,[er(e.numer,t),er(e.denom,t)]);if(!e.hasBarLine)n.setAttribute(`linethickness`,`0px`);else if(e.barSize){var r=ze(e.barSize,t);n.setAttribute(`linethickness`,k(r))}if(e.leftDelim!=null||e.rightDelim!=null){var i=[];if(e.leftDelim!=null){var a=new H(`mo`,[new Un(e.leftDelim.replace(`\\`,``))]);a.setAttribute(`fence`,`true`),i.push(a)}if(i.push(n),e.rightDelim!=null){var o=new H(`mo`,[new Un(e.rightDelim.replace(`\\`,``))]);o.setAttribute(`fence`,`true`),i.push(o)}return Jn(i)}return n},Ui=(e,t)=>t?{type:`styling`,mode:e.mode,style:t,body:[e]}:e;V({type:`genfrac`,names:[`\\cfrac`,`\\dfrac`,`\\frac`,`\\tfrac`,`\\dbinom`,`\\binom`,`\\tbinom`,`\\\\atopfrac`,`\\\\bracefrac`,`\\\\brackfrac`],numArgs:2,allowedInArgument:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0],a=t[1],o,s=null,c=null;switch(r){case`\\cfrac`:case`\\dfrac`:case`\\frac`:case`\\tfrac`:o=!0;break;case`\\\\atopfrac`:o=!1;break;case`\\dbinom`:case`\\binom`:case`\\tbinom`:o=!1,s=`(`,c=`)`;break;case`\\\\bracefrac`:o=!1,s=`\\{`,c=`\\}`;break;case`\\\\brackfrac`:o=!1,s=`[`,c=`]`;break;default:throw Error(`Unrecognized genfrac command`)}var l=r===`\\cfrac`,u=null;return l||r.startsWith(`\\d`)?u=`display`:r.startsWith(`\\t`)&&(u=`text`),Ui({type:`genfrac`,mode:n.mode,numer:i,denom:a,continued:l,hasBarLine:o,leftDelim:s,rightDelim:c,barSize:null},u)},htmlBuilder:Vi,mathmlBuilder:Hi}),V({type:`infix`,names:[`\\over`,`\\choose`,`\\atop`,`\\brace`,`\\brack`],numArgs:0,infix:!0,handler(e){var t=e.parser,n=e.funcName,r=e.token,i;switch(n){case`\\over`:i=`\\frac`;break;case`\\choose`:i=`\\binom`;break;case`\\atop`:i=`\\\\atopfrac`;break;case`\\brace`:i=`\\\\bracefrac`;break;case`\\brack`:i=`\\\\brackfrac`;break;default:throw Error(`Unrecognized infix genfrac command`)}return{type:`infix`,mode:t.mode,replaceWith:i,token:r}}});var Wi=[`display`,`text`,`script`,`scriptscript`],Gi=function(e){var t=null;return e.length>0&&(t=e,t=t===`.`?null:t),t};V({type:`genfrac`,names:[`\\genfrac`],numArgs:6,allowedInArgument:!0,argTypes:[`math`,`math`,`size`,`text`,`math`,`math`],handler(e,t){var n=e.parser,r=t[4],i=t[5],a=Dn(t[0]),o=a.type===`atom`&&a.family===`open`?Gi(a.text):null,s=Dn(t[1]),c=s.type===`atom`&&s.family===`close`?Gi(s.text):null,l=U(t[2],`size`),u,d=null;l.isBlank?u=!0:(d=l.value,u=d.number>0);var f=null,p=t[3];if(p.type===`ordgroup`){if(p.body.length>0){var m=U(p.body[0],`textord`);f=Wi[Number(m.text)]}}else p=U(p,`textord`),f=Wi[Number(p.text)];return Ui({type:`genfrac`,mode:n.mode,numer:r,denom:i,continued:!1,hasBarLine:u,barSize:d,leftDelim:o,rightDelim:c},f)}}),V({type:`infix`,names:[`\\above`],numArgs:1,argTypes:[`size`],infix:!0,handler(e,t){var n=e.parser;e.funcName;var r=e.token;return{type:`infix`,mode:n.mode,replaceWith:`\\\\abovefrac`,size:U(t[0],`size`).value,token:r}}}),V({type:`genfrac`,names:[`\\\\abovefrac`],numArgs:3,argTypes:[`math`,`size`,`math`],handler:(e,t)=>{var n=e.parser;e.funcName;var r=t[0],i=U(t[1],`infix`).size;if(!i)throw Error(`\\\\abovefrac expected size, but got `+String(i));var a=t[2],o=i.number>0;return{type:`genfrac`,mode:n.mode,numer:r,denom:a,continued:!1,hasBarLine:o,barSize:i,leftDelim:null,rightDelim:null}}});var Ki=(e,t)=>{var n=t.style,r,i;e.type===`supsub`?(r=e.sup?zn(e.sup,t.havingStyle(n.sup()),t):zn(e.sub,t.havingStyle(n.sub()),t),i=U(e.base,`horizBrace`)):i=U(e,`horizBrace`);var a=zn(i.base,t.havingBaseStyle(D.DISPLAY)),o=mr(i,t),s=i.isOver?fn({positionType:`firstBaseline`,children:[{type:`elem`,elem:a},{type:`kern`,size:.1},{type:`elem`,elem:o,wrapperClasses:[`svg-align`]}]}):fn({positionType:`bottom`,positionData:a.depth+.1+o.height,children:[{type:`elem`,elem:o,wrapperClasses:[`svg-align`]},{type:`kern`,size:.1},{type:`elem`,elem:a}]});if(r){var c=B([`minner`,i.isOver?`mover`:`munder`],[s],t);s=i.isOver?fn({positionType:`firstBaseline`,children:[{type:`elem`,elem:c},{type:`kern`,size:.2},{type:`elem`,elem:r}]}):fn({positionType:`bottom`,positionData:c.depth+.2+r.height+r.depth,children:[{type:`elem`,elem:r},{type:`kern`,size:.2},{type:`elem`,elem:c}]})}return B([`minner`,i.isOver?`mover`:`munder`],[s],t)};V({type:`horizBrace`,names:[`\\overbrace`,`\\underbrace`,`\\overbracket`,`\\underbracket`],numArgs:1,handler(e,t){var n=e.parser,r=e.funcName;return{type:`horizBrace`,mode:n.mode,label:r,isOver:r.includes(`\\over`),base:t[0]}},htmlBuilder:Ki,mathmlBuilder:(e,t)=>{var n=dr(e.label);return new H(e.isOver?`mover`:`munder`,[er(e.base,t),n])}}),V({type:`href`,names:[`\\href`],numArgs:2,argTypes:[`url`,`original`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[1],i=U(t[0],`url`).url;return n.settings.isTrusted({command:`\\href`,url:i})?{type:`href`,mode:n.mode,href:i,body:On(r)}:n.formatUnsupportedCmd(`\\href`)},htmlBuilder:(e,t)=>{var n=Nn(e.body,t,!1);return cn(e.href,[],n,t)},mathmlBuilder:(e,t)=>{var n=$n(e.body,t);return n instanceof H||(n=new H(`mrow`,[n])),n.setAttribute(`href`,e.href),n}}),V({type:`href`,names:[`\\url`],numArgs:1,argTypes:[`url`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=U(t[0],`url`).url;if(!n.settings.isTrusted({command:`\\url`,url:r}))return n.formatUnsupportedCmd(`\\url`);for(var i=[],a=0;a<r.length;a++){var o=r[a];o===`~`&&(o=`\\textasciitilde`),i.push({type:`textord`,mode:`text`,text:o})}var s={type:`text`,mode:n.mode,font:`\\texttt`,body:i};return{type:`href`,mode:n.mode,href:r,body:On(s)}}}),V({type:`hbox`,names:[`\\hbox`],numArgs:1,argTypes:[`text`],allowedInText:!0,primitive:!0,handler(e,t){return{type:`hbox`,mode:e.parser.mode,body:On(t[0])}},htmlBuilder(e,t){return ln(Nn(e.body,t.withFont(``),!1))},mathmlBuilder(e,t){return new H(`mrow`,Qn(e.body,t.withFont(``)))}}),V({type:`html`,names:[`\\htmlClass`,`\\htmlId`,`\\htmlStyle`,`\\htmlData`],numArgs:2,argTypes:[`raw`,`original`],allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName;e.token;var i=U(t[0],`raw`).string,a=t[1];n.settings.strict&&Xt({strict:n.settings.strict,errorCode:`htmlExtension`,errorMsg:`HTML extension is disabled on strict mode`,report:!0});var o,s={};switch(r){case`\\htmlClass`:s.class=i,o={command:`\\htmlClass`,class:i};break;case`\\htmlId`:s.id=i,o={command:`\\htmlId`,id:i};break;case`\\htmlStyle`:s.style=i,o={command:`\\htmlStyle`,style:i};break;case`\\htmlData`:for(var c=`{,}`,l=[],u=``,d=0;d<i.length;d++)i.startsWith(c,d)?(u+=`,`,d+=c.length-1):i[d]===`,`?(l.push(u),u=``):u+=i[d];l.push(u);for(var f=0;f<l.length;f++){var p=l[f],h=p.indexOf(`=`);if(h<0)throw new m(`\\htmlData key/value '`+p+`' missing equals sign`);var g=p.slice(0,h),_=p.slice(h+1);s[`data-`+g.trim()]=_}o={command:`\\htmlData`,attributes:s};break;default:throw Error(`Unrecognized html command`)}return n.settings.isTrusted(o)?{type:`html`,mode:n.mode,attributes:s,body:On(a)}:n.formatUnsupportedCmd(r)},htmlBuilder:(e,t)=>{var n=Nn(e.body,t,!1),r=[`enclosing`];e.attributes.class&&r.push(...e.attributes.class.trim().split(/\s+/));var i=B(r,n,t);for(var a of Object.entries(e.attributes)){var o=a[0],s=a[1];o!==`class`&&i.setAttribute(o,s)}return i},mathmlBuilder:(e,t)=>$n(e.body,t)}),V({type:`htmlmathml`,names:[`\\html@mathml`],numArgs:2,allowedInArgument:!0,allowedInText:!0,handler:(e,t)=>({type:`htmlmathml`,mode:e.parser.mode,html:On(t[0]),mathml:On(t[1])}),htmlBuilder:(e,t)=>ln(Nn(e.html,t,!1)),mathmlBuilder:(e,t)=>$n(e.mathml,t)});var qi=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:`bp`};var t=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!t)throw new m(`Invalid size: '`+e+`' in \\includegraphics`);var n={number:+(t[1]+t[2]),unit:t[3]};if(!Re(n))throw new m(`Invalid unit: '`+n.unit+`' in \\includegraphics.`);return n};V({type:`includegraphics`,names:[`\\includegraphics`],numArgs:1,numOptionalArgs:1,argTypes:[`raw`,`url`],allowedInText:!1,handler:(e,t,n)=>{var r=e.parser,i={number:0,unit:`em`},a={number:.9,unit:`em`},o={number:0,unit:`em`},s=``;if(n[0])for(var c=U(n[0],`raw`).string.split(`,`),l=0;l<c.length;l++){var u=c[l].split(`=`);if(u.length===2){var d=u[1].trim();switch(u[0].trim()){case`alt`:s=d;break;case`width`:i=qi(d);break;case`height`:a=qi(d);break;case`totalheight`:o=qi(d);break;default:throw new m(`Invalid key: '`+u[0]+`' in \\includegraphics.`)}}}var f=U(t[0],`url`).url;return s===``&&(s=f,s=s.replace(/^.*[\\/]/,``),s=s.substring(0,s.lastIndexOf(`.`))),r.settings.isTrusted({command:`\\includegraphics`,url:f})?{type:`includegraphics`,mode:r.mode,alt:s,width:i,height:a,totalheight:o,src:f}:r.formatUnsupportedCmd(`\\includegraphics`)},htmlBuilder:(e,t)=>{var n=ze(e.height,t),r=0;e.totalheight.number>0&&(r=ze(e.totalheight,t)-n);var i=0;e.width.number>0&&(i=ze(e.width,t));var a={height:k(n+r)};i>0&&(a.width=k(i)),r>0&&(a.verticalAlign=k(-r));var o=new Je(e.src,e.alt,a);return o.height=n,o.depth=r,o},mathmlBuilder:(e,t)=>{var n=new H(`mglyph`,[]);n.setAttribute(`alt`,e.alt);var r=ze(e.height,t),i=0;if(e.totalheight.number>0&&(i=ze(e.totalheight,t)-r,n.setAttribute(`valign`,k(-i))),n.setAttribute(`height`,k(r+i)),e.width.number>0){var a=ze(e.width,t);n.setAttribute(`width`,k(a))}return n.setAttribute(`src`,e.src),n}}),V({type:`kern`,names:[`\\kern`,`\\mkern`,`\\hskip`,`\\mskip`],numArgs:1,argTypes:[`size`],primitive:!0,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName,i=U(t[0],`size`);if(n.settings.strict){var a=r[1]===`m`,o=i.value.unit===`mu`;a?(o||Xt({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` supports only mu units, not `+i.value.unit+` units`,report:!0}),n.mode!==`math`&&Xt({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` works only in math mode`,report:!0})):o&&Xt({strict:n.settings.strict,errorCode:`mathVsTextUnits`,errorMsg:`LaTeX's `+r+` doesn't support mu units`,report:!0})}return{type:`kern`,mode:n.mode,dimension:i.value}},htmlBuilder(e,t){return pn(e.dimension,t)},mathmlBuilder(e,t){return new Wn(ze(e.dimension,t))}}),V({type:`lap`,names:[`\\mathllap`,`\\mathrlap`,`\\mathclap`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`lap`,mode:n.mode,alignment:r.slice(5),body:i}},htmlBuilder:(e,t)=>{var n;e.alignment===`clap`?(n=B([],[zn(e.body,t)]),n=B([`katex-inner`],[n],t)):n=B([`katex-inner`],[zn(e.body,t)]);var r=B([`katex-fix`],[]),i=B([e.alignment],[n,r],t),a=B([`katex-strut`]);return a.style.height=k(i.height+i.depth),i.depth&&(a.style.verticalAlign=k(-i.depth)),i.children.unshift(a),i=B([`katex-thinbox`],[i],t),B([`mord`,`katex-vbox`],[i],t)},mathmlBuilder:(e,t)=>{var n=new H(`mpadded`,[er(e.body,t)]);if(e.alignment!==`rlap`){var r=e.alignment===`llap`?`-1`:`-0.5`;n.setAttribute(`lspace`,r+`width`)}return n.setAttribute(`width`,`0px`),n}}),V({type:`styling`,names:[`\\(`,`$`],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(e,t){var n=e.funcName,r=e.parser,i=r.mode;r.switchMode(`math`);var a=n===`\\(`?`\\)`:`$`,o=r.parseExpression(!1,a);return r.expect(a),r.switchMode(i),{type:`styling`,mode:r.mode,style:`text`,resetFont:!0,body:o}}}),V({type:`text`,names:[`\\)`,`\\]`],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(e,t){throw new m(`Mismatched `+e.funcName)}});var Ji=(e,t)=>{switch(t.style.size){case D.DISPLAY.size:return e.display;case D.TEXT.size:return e.text;case D.SCRIPT.size:return e.script;case D.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};V({type:`mathchoice`,names:[`\\mathchoice`],numArgs:4,primitive:!0,handler:(e,t)=>({type:`mathchoice`,mode:e.parser.mode,display:On(t[0]),text:On(t[1]),script:On(t[2]),scriptscript:On(t[3])}),htmlBuilder:(e,t)=>ln(Nn(Ji(e,t),t,!1)),mathmlBuilder:(e,t)=>$n(Ji(e,t),t)});var Yi=(e,t,n,r,i,a,o)=>{e=B([],[e]);var s=n&&S(n),c,l;if(t){var u=zn(t,r.havingStyle(i.sup()),r);l={elem:u,kern:Math.max(r.fontMetrics().bigOpSpacing1,r.fontMetrics().bigOpSpacing3-u.depth)}}if(n){var d=zn(n,r.havingStyle(i.sub()),r);c={elem:d,kern:Math.max(r.fontMetrics().bigOpSpacing2,r.fontMetrics().bigOpSpacing4-d.height)}}var f;if(l&&c)f=fn({positionType:`bottom`,positionData:r.fontMetrics().bigOpSpacing5+c.elem.height+c.elem.depth+c.kern+e.depth+o,children:[{type:`kern`,size:r.fontMetrics().bigOpSpacing5},{type:`elem`,elem:c.elem,marginLeft:k(-a)},{type:`kern`,size:c.kern},{type:`elem`,elem:e},{type:`kern`,size:l.kern},{type:`elem`,elem:l.elem,marginLeft:k(a)},{type:`kern`,size:r.fontMetrics().bigOpSpacing5}]});else if(c)f=fn({positionType:`top`,positionData:e.height-o,children:[{type:`kern`,size:r.fontMetrics().bigOpSpacing5},{type:`elem`,elem:c.elem,marginLeft:k(-a)},{type:`kern`,size:c.kern},{type:`elem`,elem:e}]});else if(l)f=fn({positionType:`bottom`,positionData:e.depth+o,children:[{type:`elem`,elem:e},{type:`kern`,size:l.kern},{type:`elem`,elem:l.elem,marginLeft:k(a)},{type:`kern`,size:r.fontMetrics().bigOpSpacing5}]});else return e;var p=[f];if(c&&a!==0&&!s){var m=B([`mspace`],[],r);m.style.marginRight=k(a),p.unshift(m)}return B([`mop`,`op-limits`],p,r)},Xi=new Set([`\\smallint`]),Zi=(e,t)=>{var n,r,i=!1,a;e.type===`supsub`?(n=e.sup,r=e.sub,a=U(e.base,`op`),i=!0):a=U(e,`op`);var o=t.style,s=!1;o.size===D.DISPLAY.size&&a.symbol&&!Xi.has(a.name)&&(s=!0);var c,l;if(a.symbol){var u=s?`Size2-Regular`:`Size1-Regular`,d=``;if((a.name===`\\oiint`||a.name===`\\oiiint`)&&(d=a.name.slice(1),a.name=d===`oiint`?`\\iint`:`\\iiint`),c=Qt(a.name,u,`math`,t,[`mop`,`op-symbol`,s?`large-op`:`small-op`]),l=c.italic,d.length>0){var f=_n(d+`Size`+(s?`2`:`1`),t);c=fn({positionType:`individualShift`,children:[{type:`elem`,elem:c,shift:0},{type:`elem`,elem:f,shift:s?.08:0}]}),a.name=`\\`+d,c.classes.unshift(`mop`),c.italic=l}}else if(a.body){var p=Nn(a.body,t,!0);p.length===1&&p[0]instanceof Xe?(c=p[0],c.classes[0]=`mop`):c=B([`mop`],p,t)}else{for(var m=[],h=1;h<a.name.length;h++)m.push($t(a.name[h],a.mode,t));c=B([`mop`],m,t)}var g=0,_=0;return(c instanceof Xe||a.name===`\\oiint`||a.name===`\\oiiint`)&&!a.suppressBaseShift&&(g=(c.height-c.depth)/2-t.fontMetrics().axisHeight,_=c.italic??0),i?Yi(c,n,r,t,o,_,g):(g&&(c.style.position=`relative`,c.style.top=k(g)),c)},Qi=(e,t)=>{var n;if(e.symbol)n=new H(`mo`,[qn(e.name,e.mode)]),Xi.has(e.name)&&n.setAttribute(`largeop`,`false`);else if(e.body)n=new H(`mo`,Qn(e.body,t));else{n=new H(`mi`,[new Un(e.name.slice(1))]);var r=new H(`mo`,[qn(`⁡`,`text`)]);n=e.parentIsSupSub?new H(`mrow`,[n,r]):Hn([n,r])}return n},$i={"∏":`\\prod`,"∐":`\\coprod`,"∑":`\\sum`,"⋀":`\\bigwedge`,"⋁":`\\bigvee`,"⋂":`\\bigcap`,"⋃":`\\bigcup`,"⨀":`\\bigodot`,"⨁":`\\bigoplus`,"⨂":`\\bigotimes`,"⨄":`\\biguplus`,"⨆":`\\bigsqcup`};V({type:`op`,names:`\\coprod.\\bigvee.\\bigwedge.\\biguplus.\\bigcap.\\bigcup.\\intop.\\prod.\\sum.\\bigotimes.\\bigoplus.\\bigodot.\\bigsqcup.\\smallint.∏.∐.∑.⋀.⋁.⋂.⋃.⨀.⨁.⨂.⨄.⨆`.split(`.`),numArgs:0,handler:(e,t)=>{var n=e.parser,r=e.funcName;return r.length===1&&(r=$i[r]),{type:`op`,mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:r}},htmlBuilder:Zi,mathmlBuilder:Qi}),V({type:`op`,names:[`\\mathop`],numArgs:1,primitive:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`op`,mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:On(r)}}});var G={"∫":`\\int`,"∬":`\\iint`,"∭":`\\iiint`,"∮":`\\oint`,"∯":`\\oiint`,"∰":`\\oiiint`};V({type:`op`,names:`\\arcsin.\\arccos.\\arctan.\\arctg.\\arcctg.\\arg.\\ch.\\cos.\\cosec.\\cosh.\\cot.\\cotg.\\coth.\\csc.\\ctg.\\cth.\\deg.\\dim.\\exp.\\hom.\\ker.\\lg.\\ln.\\log.\\sec.\\sin.\\sinh.\\sh.\\tan.\\tanh.\\tg.\\th`.split(`.`),numArgs:0,handler(e){var t=e.parser,n=e.funcName;return{type:`op`,mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}}}),V({type:`op`,names:[`\\det`,`\\gcd`,`\\inf`,`\\lim`,`\\max`,`\\min`,`\\Pr`,`\\sup`],numArgs:0,handler(e){var t=e.parser,n=e.funcName;return{type:`op`,mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}}}),V({type:`op`,names:[`\\int`,`\\iint`,`\\iiint`,`\\oint`,`\\oiint`,`\\oiiint`,`∫`,`∬`,`∭`,`∮`,`∯`,`∰`],numArgs:0,allowedInArgument:!0,handler(e){var t=e.parser,n=e.funcName;return n.length===1&&(n=G[n]),{type:`op`,mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:n}}});var ea=(e,t)=>{var n,r,i=!1,a;e.type===`supsub`?(n=e.sup,r=e.sub,a=U(e.base,`operatorname`),i=!0):a=U(e,`operatorname`);var o;if(a.body.length>0){for(var s=Nn(a.body.map(e=>{var t=`text`in e?e.text:void 0;return typeof t==`string`?{type:`textord`,mode:e.mode,text:t}:e}),t.withFont(`mathrm`),!0),c=0;c<s.length;c++){var l=s[c];l instanceof Xe&&(l.text=l.text.replace(/\u2212/,`-`).replace(/\u2217/,`*`))}o=B([`mop`],s,t)}else o=B([`mop`],[],t);return i?Yi(o,n,r,t,t.style,0,0):o};V({type:`operatorname`,names:[`\\operatorname@`,`\\operatornamewithlimits`],numArgs:1,handler:(e,t)=>{var n=e.parser,r=e.funcName,i=t[0];return{type:`operatorname`,mode:n.mode,body:On(i),alwaysHandleSupSub:r===`\\operatornamewithlimits`,limits:!1,parentIsSupSub:!1}},htmlBuilder:ea,mathmlBuilder:(e,t)=>{for(var n=Qn(e.body,t.withFont(`mathrm`)),r=!0,i=0;i<n.length;i++){var a=n[i];if(!(a instanceof Wn)){if(a instanceof H)switch(a.type){case`mi`:case`mn`:case`mspace`:case`mtext`:break;case`mo`:var o=a.children[0];a.children.length===1&&o instanceof Un?o.text=o.text.replace(/\u2212/,`-`).replace(/\u2217/,`*`):r=!1;break;default:r=!1}else r=!1}}r&&(n=[new Un(n.map(e=>e.toText()).join(``))]);var s=new H(`mi`,n);s.setAttribute(`mathvariant`,`normal`);var c=new H(`mo`,[qn(`⁡`,`text`)]);return e.parentIsSupSub?new H(`mrow`,[s,c]):Hn([s,c])}}),W(`\\operatorname`,`\\@ifstar\\operatornamewithlimits\\operatorname@`),En({type:`ordgroup`,htmlBuilder(e,t){return e.semisimple?ln(Nn(e.body,t,!1)):B([`mord`],Nn(e.body,t,!0),t)},mathmlBuilder(e,t){return $n(e.body,t,!0)}}),V({type:`overline`,names:[`\\overline`],numArgs:1,handler(e,t){var n=e.parser,r=t[0];return{type:`overline`,mode:n.mode,body:r}},htmlBuilder(e,t){var n=zn(e.body,t.havingCrampedStyle()),r=sn(`overline-line`,t),i=t.fontMetrics().defaultRuleThickness;return B([`mord`,`katex-overline`],[fn({positionType:`firstBaseline`,children:[{type:`elem`,elem:n},{type:`kern`,size:3*i},{type:`elem`,elem:r},{type:`kern`,size:i}]})],t)},mathmlBuilder(e,t){var n=new H(`mo`,[new Un(`‾`)]);n.setAttribute(`stretchy`,`true`);var r=new H(`mover`,[er(e.body,t),n]);return r.setAttribute(`accent`,`true`),r}}),V({type:`phantom`,names:[`\\phantom`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`phantom`,mode:n.mode,body:On(r)}},htmlBuilder:(e,t)=>ln(Nn(e.body,t.withPhantom(),!1)),mathmlBuilder:(e,t)=>new H(`mphantom`,Qn(e.body,t))}),W(`\\hphantom`,`\\smash{\\phantom{#1}}`),V({type:`vphantom`,names:[`\\vphantom`],numArgs:1,allowedInText:!0,handler:(e,t)=>{var n=e.parser,r=t[0];return{type:`vphantom`,mode:n.mode,body:r}},htmlBuilder:(e,t)=>B([`mord`,`rlap`],[B([`katex-inner`],[zn(e.body,t.withPhantom())]),B([`katex-fix`],[])],t),mathmlBuilder:(e,t)=>{var n=new H(`mpadded`,[new H(`mphantom`,Qn(On(e.body),t))]);return n.setAttribute(`width`,`0px`),n}}),V({type:`raisebox`,names:[`\\raisebox`],numArgs:2,argTypes:[`size`,`hbox`],allowedInText:!0,handler(e,t){var n=e.parser,r=U(t[0],`size`).value,i=t[1];return{type:`raisebox`,mode:n.mode,dy:r,body:i}},htmlBuilder(e,t){var n=zn(e.body,t);return fn({positionType:`shift`,positionData:-ze(e.dy,t),children:[{type:`elem`,elem:n}]})},mathmlBuilder(e,t){var n=new H(`mpadded`,[er(e.body,t)]),r=e.dy.number+e.dy.unit;return n.setAttribute(`voffset`,r),n}});var ta=(e,t)=>({type:`reflectbox`,mode:e.parser.mode,body:t[0]});V({type:`reflectbox`,names:[`\\reflectbox`],numArgs:1,argTypes:[`hbox`],allowedInText:!0,handler:ta,htmlBuilder(e,t){return B([`mord`,`reflectbox`],[zn(e.body,t)],t)},mathmlBuilder(e,t){return er(e.body,t)}}),V({type:`reflectbox`,names:[`\\mathreflectbox`],numArgs:1,argTypes:[`math`],handler:ta}),V({type:`internal`,names:[`\\relax`],numArgs:0,allowedInText:!0,allowedInArgument:!0,handler(e){return{type:`internal`,mode:e.parser.mode}}}),V({type:`rule`,names:[`\\rule`],numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:[`size`,`size`,`size`],handler(e,t,n){var r=e.parser,i=n[0],a=U(t[0],`size`),o=U(t[1],`size`);return{type:`rule`,mode:r.mode,shift:i&&U(i,`size`).value,width:a.value,height:o.value}},htmlBuilder(e,t){var n=B([`mord`,`katex-rule`],[],t),r=ze(e.width,t),i=ze(e.height,t),a=e.shift?ze(e.shift,t):0;return n.style.borderRightWidth=k(r),n.style.borderTopWidth=k(i),n.style.bottom=k(a),n.width=r,n.height=i+a,n.depth=-a,n.maxFontSize=i*1.125*t.sizeMultiplier,n},mathmlBuilder(e,t){var n=ze(e.width,t),r=ze(e.height,t),i=e.shift?ze(e.shift,t):0,a=t.color&&t.getColor()||`black`,o=new H(`mspace`);o.setAttribute(`mathbackground`,a),o.setAttribute(`width`,k(n)),o.setAttribute(`height`,k(r));var s=new H(`mpadded`,[o]);return i>=0?s.setAttribute(`height`,k(i)):(s.setAttribute(`height`,k(i)),s.setAttribute(`depth`,k(-i))),s.setAttribute(`voffset`,k(i)),s}});function na(e,t,n){for(var r=Nn(e,t,!1),i=t.sizeMultiplier/n.sizeMultiplier,a=0;a<r.length;a++){var o=r[a].classes.indexOf(`katex-sizing`);o<0?Array.prototype.push.apply(r[a].classes,t.sizingClasses(n)):r[a].classes[o+1]===`reset-size`+t.size&&(r[a].classes[o+1]=`reset-size`+n.size),r[a].height*=i,r[a].depth*=i}return ln(r)}var ra=[`\\tiny`,`\\sixptsize`,`\\scriptsize`,`\\footnotesize`,`\\small`,`\\normalsize`,`\\large`,`\\Large`,`\\LARGE`,`\\huge`,`\\Huge`];V({type:`sizing`,names:ra,numArgs:0,allowedInText:!0,handler:(e,t)=>{var n=e.breakOnTokenText,r=e.funcName,i=e.parser,a=i.parseExpression(!1,n);return{type:`sizing`,mode:i.mode,size:ra.indexOf(r)+1,body:a}},htmlBuilder:(e,t)=>{var n=t.havingSize(e.size);return na(e.body,n,t)},mathmlBuilder:(e,t)=>{var n=t.havingSize(e.size),r=new H(`mstyle`,Qn(e.body,n));return r.setAttribute(`mathsize`,k(n.sizeMultiplier)),r}}),V({type:`smash`,names:[`\\smash`],numArgs:1,numOptionalArgs:1,allowedInText:!0,handler:(e,t,n)=>{var r=e.parser,i=!1,a=!1,o=n[0]&&U(n[0],`ordgroup`);if(o)for(var s,c=0;c<o.body.length;++c)if(s=xr(o.body[c]).text,s===`t`)i=!0;else if(s===`b`)a=!0;else{i=!1,a=!1;break}else i=!0,a=!0;var l=t[0];return{type:`smash`,mode:r.mode,body:l,smashHeight:i,smashDepth:a}},htmlBuilder:(e,t)=>{var n=B([],[zn(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return n;if(e.smashHeight&&(n.height=0),e.smashDepth&&(n.depth=0),e.smashHeight&&e.smashDepth)return B([`mord`,`katex-smash`],[n],t);if(n.children)for(var r=0;r<n.children.length;r++)e.smashHeight&&(n.children[r].height=0),e.smashDepth&&(n.children[r].depth=0);return B([`mord`],[fn({positionType:`firstBaseline`,children:[{type:`elem`,elem:n}]})],t)},mathmlBuilder:(e,t)=>{var n=new H(`mpadded`,[er(e.body,t)]);return e.smashHeight&&n.setAttribute(`height`,`0px`),e.smashDepth&&n.setAttribute(`depth`,`0px`),n}}),V({type:`sqrt`,names:[`\\sqrt`],numArgs:1,numOptionalArgs:1,handler(e,t,n){var r=e.parser,i=n[0],a=t[0];return{type:`sqrt`,mode:r.mode,body:a,index:i}},htmlBuilder(e,t){var n=zn(e.body,t.havingCrampedStyle());n.height===0&&(n.height=t.fontMetrics().xHeight),n=un(n,t);var r=t.fontMetrics().defaultRuleThickness,i=r;t.style.id<D.TEXT.id&&(i=t.fontMetrics().xHeight);var a=r+i/4,o=ii(n.height+n.depth+a+r,t),s=o.span,c=o.ruleWidth,l=o.advanceWidth,u=s.height-c;u>n.height+n.depth+a&&(a=(a+u-n.height-n.depth)/2);var d=s.height-n.height-a-c;n.style.paddingLeft=k(l);var f=fn({positionType:`firstBaseline`,children:[{type:`elem`,elem:n,wrapperClasses:[`svg-align`]},{type:`kern`,size:-(n.height+d)},{type:`elem`,elem:s},{type:`kern`,size:c}]});if(e.index){var p=t.havingStyle(D.SCRIPTSCRIPT),m=zn(e.index,p,t);return B([`mord`,`sqrt`],[B([`katex-root`],[fn({positionType:`shift`,positionData:-(.6*(f.height-f.depth)),children:[{type:`elem`,elem:m}]})]),f],t)}return B([`mord`,`sqrt`],[f],t)},mathmlBuilder(e,t){var n=e.body,r=e.index;return r?new H(`mroot`,[er(n,t),er(r,t)]):new H(`msqrt`,[er(n,t)])}});var ia={display:D.DISPLAY,text:D.TEXT,script:D.SCRIPT,scriptscript:D.SCRIPTSCRIPT};function aa(e){return e in ia}V({type:`styling`,names:[`\\displaystyle`,`\\textstyle`,`\\scriptstyle`,`\\scriptscriptstyle`],numArgs:0,allowedInText:!0,primitive:!0,handler(e,t){var n=e.breakOnTokenText,r=e.funcName,i=e.parser,a=i.parseExpression(!0,n),o=r.slice(1,r.length-5);if(!aa(o))throw Error(`Unknown style: `+o);return{type:`styling`,mode:i.mode,style:o,body:a}},htmlBuilder(e,t){var n=ia[e.style],r=t.havingStyle(n);return e.resetFont&&(r=r.withFont(``)),na(e.body,r,t)},mathmlBuilder(e,t){var n=ia[e.style],r=t.havingStyle(n);e.resetFont&&(r=r.withFont(``));var i=new H(`mstyle`,Qn(e.body,r)),a={display:[`0`,`true`],text:[`0`,`false`],script:[`1`,`false`],scriptscript:[`2`,`false`]}[e.style];return i.setAttribute(`scriptlevel`,a[0]),i.setAttribute(`displaystyle`,a[1]),i}});var oa=function(e,t){var n=e.base;return n?n.type===`op`?n.limits&&(t.style.size===D.DISPLAY.size||n.alwaysHandleSupSub)?Zi:null:n.type===`operatorname`?n.alwaysHandleSupSub&&(t.style.size===D.DISPLAY.size||n.limits)?ea:null:n.type===`accent`?S(n.base)?Tr:null:n.type===`horizBrace`&&!e.sub===n.isOver?Ki:null:null};En({type:`supsub`,htmlBuilder(e,t){var n=oa(e,t);if(n)return n(e,t);var r=e.base,i=e.sup,a=e.sub,o=zn(r,t),s,c,l=t.fontMetrics(),u=0,d=0,f=r&&S(r);if(i){var p=t.havingStyle(t.style.sup());s=zn(i,p,t),f||(u=o.height-p.fontMetrics().supDrop*p.sizeMultiplier/t.sizeMultiplier)}if(a){var m=t.havingStyle(t.style.sub());c=zn(a,m,t),f||(d=o.depth+m.fontMetrics().subDrop*m.sizeMultiplier/t.sizeMultiplier)}var h=t.style===D.DISPLAY?l.sup1:t.style.cramped?l.sup3:l.sup2,g=t.sizeMultiplier,_=k(.5/l.ptPerEm/g),v=null;if(c){var y=e.base&&e.base.type===`op`&&e.base.name&&(e.base.name===`\\oiint`||e.base.name===`\\oiiint`);(o instanceof Xe||y)&&(v=k(-(o.italic??0)))}var b;if(s&&c){u=Math.max(u,h,s.depth+.25*l.xHeight),d=Math.max(d,l.sub2);var x=4*l.defaultRuleThickness;if(u-s.depth-(c.height-d)<x){d=x-(u-s.depth)+c.height;var ee=.8*l.xHeight-(u-s.depth);ee>0&&(u+=ee,d-=ee)}b=fn({positionType:`individualShift`,children:[{type:`elem`,elem:c,shift:d,marginRight:_,marginLeft:v},{type:`elem`,elem:s,shift:-u,marginRight:_}]})}else if(c)d=Math.max(d,l.sub1,c.height-.8*l.xHeight),b=fn({positionType:`shift`,positionData:d,children:[{type:`elem`,elem:c,marginLeft:v,marginRight:_}]});else if(s)u=Math.max(u,h,s.depth+.25*l.xHeight),b=fn({positionType:`shift`,positionData:-u,children:[{type:`elem`,elem:s,marginRight:_}]});else throw Error(`supsub must have either sup or sub.`);return B([Ln(o,`right`)||`mord`],[o,B([`msupsub`],[b])],t)},mathmlBuilder(e,t){var n=!1,r,i;e.base&&e.base.type===`horizBrace`&&(i=!!e.sup,i===e.base.isOver&&(n=!0,r=e.base.isOver)),e.base&&(e.base.type===`op`||e.base.type===`operatorname`)&&(e.base.parentIsSupSub=!0);var a=[er(e.base,t)];e.sub&&a.push(er(e.sub,t)),e.sup&&a.push(er(e.sup,t));var o;if(n)o=r?`mover`:`munder`;else if(!e.sub){var s=e.base;o=s&&s.type===`op`&&s.limits&&(t.style===D.DISPLAY||s.alwaysHandleSupSub)||s&&s.type===`operatorname`&&s.alwaysHandleSupSub&&(s.limits||t.style===D.DISPLAY)?`mover`:`msup`}else if(e.sup){var c=e.base;o=c&&c.type===`op`&&c.limits&&t.style===D.DISPLAY||c&&c.type===`operatorname`&&c.alwaysHandleSupSub&&(t.style===D.DISPLAY||c.limits)?`munderover`:`msubsup`}else{var l=e.base;o=l&&l.type===`op`&&l.limits&&(t.style===D.DISPLAY||l.alwaysHandleSupSub)||l&&l.type===`operatorname`&&l.alwaysHandleSupSub&&(l.limits||t.style===D.DISPLAY)?`munder`:`msub`}return new H(o,a)}}),En({type:`atom`,htmlBuilder(e,t){return $t(e.text,e.mode,t,[`m`+e.family])},mathmlBuilder(e,t){var n=new H(`mo`,[qn(e.text,e.mode)]);if(e.family===`bin`){var r=Xn(e,t);r===`bold-italic`&&n.setAttribute(`mathvariant`,r)}else e.family===`punct`?n.setAttribute(`separator`,`true`):(e.family===`open`||e.family===`close`)&&n.setAttribute(`stretchy`,`false`);return n}});var sa={mi:`italic`,mn:`normal`,mtext:`normal`};En({type:`mathord`,htmlBuilder(e,t){return tn(e,t)},mathmlBuilder(e,t){var n=new H(`mi`,[qn(e.text,e.mode,t)]),r=Xn(e,t)||`italic`;return r!==sa[n.type]&&n.setAttribute(`mathvariant`,r),n}}),En({type:`textord`,htmlBuilder(e,t){return tn(e,t)},mathmlBuilder(e,t){var n=qn(e.text,e.mode,t),r=Xn(e,t)||`normal`,i=e.mode===`text`?new H(`mtext`,[n]):/[0-9]/.test(e.text)?new H(`mn`,[n]):e.text===`\\prime`?new H(`mo`,[n]):new H(`mi`,[n]);return r!==sa[i.type]&&i.setAttribute(`mathvariant`,r),i}});var ca=new Map([[`\\nobreak`,`nobreak`],[`\\allowbreak`,`allowbreak`]]),la=new Map([[` `,{}],[`\\ `,{}],[`~`,{className:`nobreak`}],[`\\space`,{}],[`\\nobreakspace`,{className:`nobreak`}]]);En({type:`spacing`,htmlBuilder(e,t){var n=la.get(e.text),r=ca.get(e.text);if(n){var i=n.className||``;if(e.mode===`text`){var a=tn(e,t);return a.classes.push(i),a}return B([`mspace`,i],[$t(e.text,e.mode,t)],t)}if(r)return B([`mspace`,r],[],t);throw new m(`Unknown type of space "`+e.text+`"`)},mathmlBuilder(e,t){var n;if(la.has(e.text))n=new H(`mtext`,[new Un(`\xA0`)]);else if(ca.has(e.text))return new H(`mspace`);else throw new m(`Unknown type of space "`+e.text+`"`);return n}});var ua=()=>{var e=new H(`mtd`,[]);return e.setAttribute(`width`,`50%`),e};En({type:`tag`,mathmlBuilder(e,t){var n=new H(`mtable`,[new H(`mtr`,[ua(),new H(`mtd`,[$n(e.body,t)]),ua(),new H(`mtd`,[$n(e.tag,t)])])]);return n.setAttribute(`width`,`100%`),n}});var da={"\\text":void 0,"\\textrm":`textrm`,"\\textsf":`textsf`,"\\texttt":`texttt`,"\\textnormal":`textrm`},fa={"\\textbf":`textbf`,"\\textmd":`textmd`},pa={"\\textit":`textit`,"\\textup":`textup`},ma=(e,t)=>{var n=e.font;return n?da[n]?t.withTextFontFamily(da[n]):fa[n]?t.withTextFontWeight(fa[n]):n===`\\emph`?t.fontShape===`textit`?t.withTextFontShape(`textup`):t.withTextFontShape(`textit`):t.withTextFontShape(pa[n]):t};V({type:`text`,names:[`\\text`,`\\textrm`,`\\textsf`,`\\texttt`,`\\textnormal`,`\\textbf`,`\\textmd`,`\\textit`,`\\textup`,`\\emph`],numArgs:1,argTypes:[`text`],allowedInArgument:!0,allowedInText:!0,handler(e,t){var n=e.parser,r=e.funcName,i=t[0];return{type:`text`,mode:n.mode,body:On(i),font:r}},htmlBuilder(e,t){var n=ma(e,t);return B([`mord`,`text`],Nn(e.body,n,!0),n)},mathmlBuilder(e,t){var n=ma(e,t);return $n(e.body,n)}}),V({type:`underline`,names:[`\\underline`],numArgs:1,allowedInText:!0,handler(e,t){return{type:`underline`,mode:e.parser.mode,body:t[0]}},htmlBuilder(e,t){var n=zn(e.body,t),r=sn(`underline-line`,t),i=t.fontMetrics().defaultRuleThickness;return B([`mord`,`katex-underline`],[fn({positionType:`top`,positionData:n.height,children:[{type:`kern`,size:i},{type:`elem`,elem:r},{type:`kern`,size:3*i},{type:`elem`,elem:n}]})],t)},mathmlBuilder(e,t){var n=new H(`mo`,[new Un(`‾`)]);n.setAttribute(`stretchy`,`true`);var r=new H(`munder`,[er(e.body,t),n]);return r.setAttribute(`accentunder`,`true`),r}}),V({type:`vcenter`,names:[`\\vcenter`],numArgs:1,argTypes:[`original`],allowedInText:!1,handler(e,t){return{type:`vcenter`,mode:e.parser.mode,body:t[0]}},htmlBuilder(e,t){var n=zn(e.body,t),r=t.fontMetrics().axisHeight;return fn({positionType:`shift`,positionData:.5*(n.height-r-(n.depth+r)),children:[{type:`elem`,elem:n}]})},mathmlBuilder(e,t){return new H(`mrow`,[new H(`mpadded`,[er(e.body,t)],[`vcenter`])])}}),V({type:`verb`,names:[`\\verb`],numArgs:0,allowedInText:!0,handler(e,t,n){throw new m(`\\verb ended by end of line instead of matching delimiter`)},htmlBuilder(e,t){for(var n=ha(e),r=[],i=t.havingStyle(t.style.text()),a=0;a<n.length;a++){var o=n[a];o===`~`&&(o=`\\textasciitilde`),r.push(Qt(o,`Typewriter-Regular`,e.mode,i,[`mord`,`texttt`]))}return B([`mord`,`text`].concat(i.sizingClasses(t)),rn(r),i)},mathmlBuilder(e,t){var n=new H(`mtext`,[new Un(ha(e))]);return n.setAttribute(`mathvariant`,`monospace`),n}});var ha=e=>e.body.replace(/ /g,e.star?`␣`:`\xA0`),ga=Cn,_a=`[ \r
	]`,va=`\\\\[a-zA-Z@]+`,ya=`\\\\[^\ud800-\udfff]`,ba=`(`+va+`)`+_a+`*`,xa=`\\\\(
|[ \r	]+
?)[ \r	]*`,Sa=`[̀-ͯ]`,Ca=RegExp(Sa+`+$`),wa=`(`+_a+`+)|`+(xa+`|`)+`([!-\\[\\]-‧‪-퟿豈-￿]`+(Sa+`*`)+`|[\ud800-\udbff][\udc00-\udfff]`+(Sa+`*`)+`|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5|`+ba+`|`+ya+`)`,Ta=class{constructor(e,t){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=t,this.tokenRegex=new RegExp(wa,`g`),this.catcodes={"%":14,"~":13}}setCatcode(e,t){this.catcodes[e]=t}lex(){var e=this.input,t=this.tokenRegex.lastIndex;if(t===e.length)return new Ei(`EOF`,new Ti(this,t,t));var n=this.tokenRegex.exec(e);if(n===null||n.index!==t)throw new m(`Unexpected character: '`+e[t]+`'`,new Ei(e[t],new Ti(this,t,t+1)));var r=n[6]||n[3]||(n[2]?`\\ `:` `);if(this.catcodes[r]===14){var i=e.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=e.length,Xt({strict:this.settings.strict,errorCode:`commentAtEnd`,errorMsg:`% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)`,report:!0})):this.tokenRegex.lastIndex=i+1,this.lex()}return new Ei(r,new Ti(this,t,this.tokenRegex.lastIndex))}},Ea=class{constructor(e,t){e===void 0&&(e={}),t===void 0&&(t={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=t,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new m(`Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug`);var e=this.undefStack.pop();for(var t of Object.keys(e))e[t]===void 0?delete this.current[t]:this.current[t]=e[t]}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return Object.prototype.hasOwnProperty.call(this.current,e)||Object.prototype.hasOwnProperty.call(this.builtins,e)}get(e){if(Object.prototype.hasOwnProperty.call(this.current,e))return this.current[e];if(Object.prototype.hasOwnProperty.call(this.builtins,e))return this.builtins[e]}set(e,t,n){if(n===void 0&&(n=!1),n){for(var r=0;r<this.undefStack.length;r++)delete this.undefStack[r][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=t)}else{var i=this.undefStack[this.undefStack.length-1];i&&!Object.prototype.hasOwnProperty.call(i,e)&&(i[e]=Object.prototype.hasOwnProperty.call(this.current,e)?this.current[e]:void 0)}t==null?delete this.current[e]:this.current[e]=t}},Da=wi;W(`\\noexpand`,function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}}),W(`\\expandafter`,function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}}),W(`\\@firstoftwo`,function(e){return{tokens:e.consumeArgs(2)[0],numArgs:0}}),W(`\\@secondoftwo`,function(e){return{tokens:e.consumeArgs(2)[1],numArgs:0}}),W(`\\@ifnextchar`,function(e){var t=e.consumeArgs(3);e.consumeSpaces();var n=e.future();return t[0].length===1&&t[0][0].text===n.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}}),W(`\\@ifstar`,`\\@ifnextchar *{\\@firstoftwo{#1}}`),W(`\\TextOrMath`,function(e){var t=e.consumeArgs(2);return e.mode===`text`?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});var Oa={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};W(`\\char`,function(e){var t=e.popToken(),n,r=0;if(t.text===`'`)n=8,t=e.popToken();else if(t.text===`"`)n=16,t=e.popToken();else if(t.text==="`"){if(t=e.popToken(),t.text[0]===`\\`)r=t.text.charCodeAt(1);else if(t.text===`EOF`)throw new m("\\char` missing argument");else r=t.text.charCodeAt(0)}else n=10;if(n){if(r=Oa[t.text],r==null||r>=n)throw new m(`Invalid base-`+n+` digit `+t.text);for(var i;(i=Oa[e.future().text])!=null&&i<n;)r*=n,r+=i,e.popToken()}return`\\@char{`+r+`}`});var ka=(e,t,n,r)=>{var i=e.consumeArg().tokens;if(i.length!==1)throw new m(`\\newcommand's first argument must be a macro name`);var a=i[0].text,o=e.isDefined(a);if(o&&!t)throw new m(`\\newcommand{`+a+`} attempting to redefine `+(a+`; use \\renewcommand`));if(!o&&!n)throw new m(`\\renewcommand{`+a+`} when command `+a+` does not yet exist; use \\newcommand`);var s=0;if(i=e.consumeArg().tokens,i.length===1&&i[0].text===`[`){for(var c=``,l=e.expandNextToken();l.text!==`]`&&l.text!==`EOF`;)c+=l.text,l=e.expandNextToken();if(!c.match(/^\s*[0-9]+\s*$/))throw new m(`Invalid number of arguments: `+c);s=parseInt(c),i=e.consumeArg().tokens}return o&&r||e.macros.set(a,{tokens:i,numArgs:s}),``};W(`\\newcommand`,e=>ka(e,!1,!0,!1)),W(`\\renewcommand`,e=>ka(e,!0,!1,!1)),W(`\\providecommand`,e=>ka(e,!0,!0,!0)),W(`\\message`,e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(e=>e.text).join(``)),``}),W(`\\errmessage`,e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(e=>e.text).join(``)),``}),W(`\\show`,e=>{var t=e.popToken(),n=t.text;return console.log(t,e.macros.get(n),ga[n],ut.math[n],ut.text[n]),``}),W(`\\bgroup`,`{`),W(`\\egroup`,`}`),W(`~`,`\\nobreakspace`),W(`\\lq`,"`"),W(`\\rq`,`'`),W(`\\aa`,`\\r a`),W(`\\AA`,`\\r A`),W(`\\textcopyright`,"\\html@mathml{\\textcircled{c}}{\\char`©}"),W(`\\copyright`,`\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}`),W(`\\textregistered`,"\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}"),W(`ℬ`,`\\mathscr{B}`),W(`ℰ`,`\\mathscr{E}`),W(`ℱ`,`\\mathscr{F}`),W(`ℋ`,`\\mathscr{H}`),W(`ℐ`,`\\mathscr{I}`),W(`ℒ`,`\\mathscr{L}`),W(`ℳ`,`\\mathscr{M}`),W(`ℛ`,`\\mathscr{R}`),W(`ℭ`,`\\mathfrak{C}`),W(`ℌ`,`\\mathfrak{H}`),W(`ℨ`,`\\mathfrak{Z}`),W(`\\Bbbk`,`\\Bbb{k}`),W(`\\llap`,`\\mathllap{\\textrm{#1}}`),W(`\\rlap`,`\\mathrlap{\\textrm{#1}}`),W(`\\clap`,`\\mathclap{\\textrm{#1}}`),W(`\\mathstrut`,`\\vphantom{(}`),W(`\\underbar`,`\\underline{\\text{#1}}`),W(`\\not`,`\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}`),W(`\\neq`,"\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}"),W(`\\ne`,`\\neq`),W(`≠`,`\\neq`),W(`\\notin`,"\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}"),W(`∉`,`\\notin`),W(`≘`,"\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}"),W(`≙`,"\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}"),W(`≚`,"\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}"),W(`≛`,"\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}"),W(`≝`,"\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}"),W(`≞`,"\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}"),W(`≟`,"\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}"),W(`⟂`,`\\perp`),W(`‼`,`\\mathclose{!\\mkern-0.8mu!}`),W(`∌`,`\\notni`),W(`⌜`,`\\ulcorner`),W(`⌝`,`\\urcorner`),W(`⌞`,`\\llcorner`),W(`⌟`,`\\lrcorner`),W(`©`,`\\copyright`),W(`®`,`\\textregistered`),W(`\\ulcorner`,`\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}`),W(`\\urcorner`,`\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}`),W(`\\llcorner`,`\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}`),W(`\\lrcorner`,`\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}`),W(`\\vdots`,`{\\varvdots\\rule{0pt}{15pt}}`),W(`⋮`,`\\vdots`),W(`\\varGamma`,`\\mathit{\\Gamma}`),W(`\\varDelta`,`\\mathit{\\Delta}`),W(`\\varTheta`,`\\mathit{\\Theta}`),W(`\\varLambda`,`\\mathit{\\Lambda}`),W(`\\varXi`,`\\mathit{\\Xi}`),W(`\\varPi`,`\\mathit{\\Pi}`),W(`\\varSigma`,`\\mathit{\\Sigma}`),W(`\\varUpsilon`,`\\mathit{\\Upsilon}`),W(`\\varPhi`,`\\mathit{\\Phi}`),W(`\\varPsi`,`\\mathit{\\Psi}`),W(`\\varOmega`,`\\mathit{\\Omega}`),W(`\\substack`,`\\begin{subarray}{c}#1\\end{subarray}`),W(`\\colon`,`\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax`),W(`\\boxed`,`\\fbox{$\\displaystyle{#1}$}`),W(`\\iff`,`\\DOTSB\\;\\Longleftrightarrow\\;`),W(`\\implies`,`\\DOTSB\\;\\Longrightarrow\\;`),W(`\\impliedby`,`\\DOTSB\\;\\Longleftarrow\\;`),W(`\\dddot`,`{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}`),W(`\\ddddot`,`{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}`);var Aa={",":`\\dotsc`,"\\not":`\\dotsb`,"+":`\\dotsb`,"=":`\\dotsb`,"<":`\\dotsb`,">":`\\dotsb`,"-":`\\dotsb`,"*":`\\dotsb`,":":`\\dotsb`,"\\DOTSB":`\\dotsb`,"\\coprod":`\\dotsb`,"\\bigvee":`\\dotsb`,"\\bigwedge":`\\dotsb`,"\\biguplus":`\\dotsb`,"\\bigcap":`\\dotsb`,"\\bigcup":`\\dotsb`,"\\prod":`\\dotsb`,"\\sum":`\\dotsb`,"\\bigotimes":`\\dotsb`,"\\bigoplus":`\\dotsb`,"\\bigodot":`\\dotsb`,"\\bigsqcup":`\\dotsb`,"\\And":`\\dotsb`,"\\longrightarrow":`\\dotsb`,"\\Longrightarrow":`\\dotsb`,"\\longleftarrow":`\\dotsb`,"\\Longleftarrow":`\\dotsb`,"\\longleftrightarrow":`\\dotsb`,"\\Longleftrightarrow":`\\dotsb`,"\\mapsto":`\\dotsb`,"\\longmapsto":`\\dotsb`,"\\hookrightarrow":`\\dotsb`,"\\doteq":`\\dotsb`,"\\mathbin":`\\dotsb`,"\\mathrel":`\\dotsb`,"\\relbar":`\\dotsb`,"\\Relbar":`\\dotsb`,"\\xrightarrow":`\\dotsb`,"\\xleftarrow":`\\dotsb`,"\\DOTSI":`\\dotsi`,"\\int":`\\dotsi`,"\\oint":`\\dotsi`,"\\iint":`\\dotsi`,"\\iiint":`\\dotsi`,"\\iiiint":`\\dotsi`,"\\idotsint":`\\dotsi`,"\\DOTSX":`\\dotsx`},ja=new Set([`bin`,`rel`]);W(`\\dots`,function(e){var t=`\\dotso`,n=e.expandAfterFuture().text;return n in Aa?t=Aa[n]:(n.slice(0,4)===`\\not`||n in ut.math&&ja.has(ut.math[n].group))&&(t=`\\dotsb`),t});var Ma={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};W(`\\dotso`,function(e){return e.future().text in Ma?`\\ldots\\,`:`\\ldots`}),W(`\\dotsc`,function(e){var t=e.future().text;return t in Ma&&t!==`,`?`\\ldots\\,`:`\\ldots`}),W(`\\cdots`,function(e){return e.future().text in Ma?`\\@cdots\\,`:`\\@cdots`}),W(`\\dotsb`,`\\cdots`),W(`\\dotsm`,`\\cdots`),W(`\\dotsi`,`\\!\\cdots`),W(`\\dotsx`,`\\ldots\\,`),W(`\\DOTSI`,`\\relax`),W(`\\DOTSB`,`\\relax`),W(`\\DOTSX`,`\\relax`),W(`\\tmspace`,`\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax`),W(`\\,`,`\\tmspace+{3mu}{.1667em}`),W(`\\thinspace`,`\\,`),W(`\\>`,`\\mskip{4mu}`),W(`\\:`,`\\tmspace+{4mu}{.2222em}`),W(`\\medspace`,`\\:`),W(`\\;`,`\\tmspace+{5mu}{.2777em}`),W(`\\thickspace`,`\\;`),W(`\\!`,`\\tmspace-{3mu}{.1667em}`),W(`\\negthinspace`,`\\!`),W(`\\negmedspace`,`\\tmspace-{4mu}{.2222em}`),W(`\\negthickspace`,`\\tmspace-{5mu}{.277em}`),W(`\\enspace`,`\\kern.5em `),W(`\\enskip`,`\\hskip.5em\\relax`),W(`\\quad`,`\\hskip1em\\relax`),W(`\\qquad`,`\\hskip2em\\relax`),W(`\\tag`,`\\@ifstar\\tag@literal\\tag@paren`),W(`\\tag@paren`,`\\tag@literal{({#1})}`),W(`\\tag@literal`,e=>{if(e.macros.get(`\\df@tag`))throw new m(`Multiple \\tag`);return`\\gdef\\df@tag{\\text{#1}}`}),W(`\\bmod`,`\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}`),W(`\\pod`,`\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)`),W(`\\pmod`,`\\pod{{\\rm mod}\\mkern6mu#1}`),W(`\\mod`,`\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1`),W(`\\newline`,`\\\\\\relax`),W(`\\TeX`,`\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}`);var Na=k(rt[`Main-Regular`][84][1]-.7*rt[`Main-Regular`][65][1]);W(`\\LaTeX`,`\\textrm{\\html@mathml{L\\kern-.36em\\raisebox{`+Na+`}{\\scriptstyle A}\\kern-.15em\\TeX}{LaTeX}}`),W(`\\KaTeX`,`\\textrm{\\html@mathml{K\\kern-.17em\\raisebox{`+Na+`}{\\scriptstyle A}\\kern-.15em\\TeX}{KaTeX}}`),W(`\\hspace`,`\\@ifstar\\@hspacer\\@hspace`),W(`\\@hspace`,`\\hskip #1\\relax`),W(`\\@hspacer`,`\\rule{0pt}{0pt}\\hskip #1\\relax`),W(`\\ordinarycolon`,`:`),W(`\\vcentcolon`,`\\mathrel{\\mathop\\ordinarycolon}`),W(`\\dblcolon`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}`),W(`\\coloneqq`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}`),W(`\\Coloneqq`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}`),W(`\\coloneq`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}`),W(`\\Coloneq`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}`),W(`\\eqqcolon`,`\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}`),W(`\\Eqqcolon`,`\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}`),W(`\\eqcolon`,`\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}`),W(`\\Eqcolon`,`\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}`),W(`\\colonapprox`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}`),W(`\\Colonapprox`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}`),W(`\\colonsim`,`\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}`),W(`\\Colonsim`,`\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}`),W(`∷`,`\\dblcolon`),W(`∹`,`\\eqcolon`),W(`≔`,`\\coloneqq`),W(`≕`,`\\eqqcolon`),W(`⩴`,`\\Coloneqq`),W(`\\ratio`,`\\vcentcolon`),W(`\\coloncolon`,`\\dblcolon`),W(`\\colonequals`,`\\coloneqq`),W(`\\coloncolonequals`,`\\Coloneqq`),W(`\\equalscolon`,`\\eqqcolon`),W(`\\equalscoloncolon`,`\\Eqqcolon`),W(`\\colonminus`,`\\coloneq`),W(`\\coloncolonminus`,`\\Coloneq`),W(`\\minuscolon`,`\\eqcolon`),W(`\\minuscoloncolon`,`\\Eqcolon`),W(`\\coloncolonapprox`,`\\Colonapprox`),W(`\\coloncolonsim`,`\\Colonsim`),W(`\\simcolon`,`\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}`),W(`\\simcoloncolon`,`\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}`),W(`\\approxcolon`,`\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}`),W(`\\approxcoloncolon`,`\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}`),W(`\\notni`,"\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}"),W(`\\limsup`,`\\DOTSB\\operatorname*{lim\\,sup}`),W(`\\liminf`,`\\DOTSB\\operatorname*{lim\\,inf}`),W(`\\injlim`,`\\DOTSB\\operatorname*{inj\\,lim}`),W(`\\projlim`,`\\DOTSB\\operatorname*{proj\\,lim}`),W(`\\varlimsup`,`\\DOTSB\\operatorname*{\\overline{lim}}`),W(`\\varliminf`,`\\DOTSB\\operatorname*{\\underline{lim}}`),W(`\\varinjlim`,`\\DOTSB\\operatorname*{\\underrightarrow{lim}}`),W(`\\varprojlim`,`\\DOTSB\\operatorname*{\\underleftarrow{lim}}`),W(`\\gvertneqq`,`\\html@mathml{\\@gvertneqq}{≩}`),W(`\\lvertneqq`,`\\html@mathml{\\@lvertneqq}{≨}`),W(`\\ngeqq`,`\\html@mathml{\\@ngeqq}{≱}`),W(`\\ngeqslant`,`\\html@mathml{\\@ngeqslant}{≱}`),W(`\\nleqq`,`\\html@mathml{\\@nleqq}{≰}`),W(`\\nleqslant`,`\\html@mathml{\\@nleqslant}{≰}`),W(`\\nshortmid`,`\\html@mathml{\\@nshortmid}{∤}`),W(`\\nshortparallel`,`\\html@mathml{\\@nshortparallel}{∦}`),W(`\\nsubseteqq`,`\\html@mathml{\\@nsubseteqq}{⊈}`),W(`\\nsupseteqq`,`\\html@mathml{\\@nsupseteqq}{⊉}`),W(`\\varsubsetneq`,`\\html@mathml{\\@varsubsetneq}{⊊}`),W(`\\varsubsetneqq`,`\\html@mathml{\\@varsubsetneqq}{⫋}`),W(`\\varsupsetneq`,`\\html@mathml{\\@varsupsetneq}{⊋}`),W(`\\varsupsetneqq`,`\\html@mathml{\\@varsupsetneqq}{⫌}`),W(`\\imath`,`\\html@mathml{\\@imath}{ı}`),W(`\\jmath`,`\\html@mathml{\\@jmath}{ȷ}`),W(`\\llbracket`,"\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}"),W(`\\rrbracket`,"\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}"),W(`⟦`,`\\llbracket`),W(`⟧`,`\\rrbracket`),W(`\\lBrace`,"\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}"),W(`\\rBrace`,"\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}"),W(`↤`,`\\mapsfrom`),W(`\\mapsfrom`,"\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`↤}}"),W(`⦃`,`\\lBrace`),W(`⦄`,`\\rBrace`),W(`\\minuso`,"\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}"),W(`⦵`,`\\minuso`),W(`\\darr`,`\\downarrow`),W(`\\dArr`,`\\Downarrow`),W(`\\Darr`,`\\Downarrow`),W(`\\lang`,`\\langle`),W(`\\rang`,`\\rangle`),W(`\\uarr`,`\\uparrow`),W(`\\uArr`,`\\Uparrow`),W(`\\Uarr`,`\\Uparrow`),W(`\\N`,`\\mathbb{N}`),W(`\\R`,`\\mathbb{R}`),W(`\\Z`,`\\mathbb{Z}`),W(`\\alef`,`\\aleph`),W(`\\alefsym`,`\\aleph`),W(`\\Alpha`,`\\mathrm{A}`),W(`\\Beta`,`\\mathrm{B}`),W(`\\bull`,`\\bullet`),W(`\\Chi`,`\\mathrm{X}`),W(`\\clubs`,`\\clubsuit`),W(`\\cnums`,`\\mathbb{C}`),W(`\\Complex`,`\\mathbb{C}`),W(`\\Dagger`,`\\ddagger`),W(`\\diamonds`,`\\diamondsuit`),W(`\\empty`,`\\emptyset`),W(`\\Epsilon`,`\\mathrm{E}`),W(`\\Eta`,`\\mathrm{H}`),W(`\\exist`,`\\exists`),W(`\\harr`,`\\leftrightarrow`),W(`\\hArr`,`\\Leftrightarrow`),W(`\\Harr`,`\\Leftrightarrow`),W(`\\hearts`,`\\heartsuit`),W(`\\image`,`\\Im`),W(`\\infin`,`\\infty`),W(`\\Iota`,`\\mathrm{I}`),W(`\\isin`,`\\in`),W(`\\Kappa`,`\\mathrm{K}`),W(`\\larr`,`\\leftarrow`),W(`\\lArr`,`\\Leftarrow`),W(`\\Larr`,`\\Leftarrow`),W(`\\lrarr`,`\\leftrightarrow`),W(`\\lrArr`,`\\Leftrightarrow`),W(`\\Lrarr`,`\\Leftrightarrow`),W(`\\Mu`,`\\mathrm{M}`),W(`\\natnums`,`\\mathbb{N}`),W(`\\Nu`,`\\mathrm{N}`),W(`\\Omicron`,`\\mathrm{O}`),W(`\\plusmn`,`\\pm`),W(`\\rarr`,`\\rightarrow`),W(`\\rArr`,`\\Rightarrow`),W(`\\Rarr`,`\\Rightarrow`),W(`\\real`,`\\Re`),W(`\\reals`,`\\mathbb{R}`),W(`\\Reals`,`\\mathbb{R}`),W(`\\Rho`,`\\mathrm{P}`),W(`\\sdot`,`\\cdot`),W(`\\sect`,`\\S`),W(`\\spades`,`\\spadesuit`),W(`\\sub`,`\\subset`),W(`\\sube`,`\\subseteq`),W(`\\supe`,`\\supseteq`),W(`\\Tau`,`\\mathrm{T}`),W(`\\thetasym`,`\\vartheta`),W(`\\weierp`,`\\wp`),W(`\\Zeta`,`\\mathrm{Z}`),W(`\\argmin`,`\\DOTSB\\operatorname*{arg\\,min}`),W(`\\argmax`,`\\DOTSB\\operatorname*{arg\\,max}`),W(`\\plim`,`\\DOTSB\\mathop{\\operatorname{plim}}\\limits`),W(`\\bra`,`\\mathinner{\\langle{#1}|}`),W(`\\ket`,`\\mathinner{|{#1}\\rangle}`),W(`\\braket`,`\\mathinner{\\langle{#1}\\rangle}`),W(`\\Bra`,`\\left\\langle#1\\right|`),W(`\\Ket`,`\\left|#1\\right\\rangle`);var Pa=e=>t=>{var n=t.consumeArg().tokens,r=t.consumeArg().tokens,i=t.consumeArg().tokens,a=t.consumeArg().tokens,o=t.macros.get(`|`),s=t.macros.get(`\\|`);t.macros.beginGroup();var c=t=>n=>{e&&(n.macros.set(`|`,o),i.length&&n.macros.set(`\\|`,s));var a=t;return!t&&i.length&&n.future().text===`|`&&(n.popToken(),a=!0),{tokens:a?i:r,numArgs:0}};t.macros.set(`|`,c(!1)),i.length&&t.macros.set(`\\|`,c(!0));var l=t.consumeArg().tokens,u=t.expandTokens([...a,...l,...n]);return t.macros.endGroup(),{tokens:u.reverse(),numArgs:0}};W(`\\bra@ket`,Pa(!1)),W(`\\bra@set`,Pa(!0)),W(`\\Braket`,`\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}`),W(`\\Set`,`\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}`),W(`\\set`,`\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}`),W(`\\angln`,`{\\angl n}`),W(`\\blue`,`\\textcolor{##6495ed}{#1}`),W(`\\orange`,`\\textcolor{##ffa500}{#1}`),W(`\\pink`,`\\textcolor{##ff00af}{#1}`),W(`\\red`,`\\textcolor{##df0030}{#1}`),W(`\\green`,`\\textcolor{##28ae7b}{#1}`),W(`\\gray`,`\\textcolor{gray}{#1}`),W(`\\purple`,`\\textcolor{##9d38bd}{#1}`),W(`\\blueA`,`\\textcolor{##ccfaff}{#1}`),W(`\\blueB`,`\\textcolor{##80f6ff}{#1}`),W(`\\blueC`,`\\textcolor{##63d9ea}{#1}`),W(`\\blueD`,`\\textcolor{##11accd}{#1}`),W(`\\blueE`,`\\textcolor{##0c7f99}{#1}`),W(`\\tealA`,`\\textcolor{##94fff5}{#1}`),W(`\\tealB`,`\\textcolor{##26edd5}{#1}`),W(`\\tealC`,`\\textcolor{##01d1c1}{#1}`),W(`\\tealD`,`\\textcolor{##01a995}{#1}`),W(`\\tealE`,`\\textcolor{##208170}{#1}`),W(`\\greenA`,`\\textcolor{##b6ffb0}{#1}`),W(`\\greenB`,`\\textcolor{##8af281}{#1}`),W(`\\greenC`,`\\textcolor{##74cf70}{#1}`),W(`\\greenD`,`\\textcolor{##1fab54}{#1}`),W(`\\greenE`,`\\textcolor{##0d923f}{#1}`),W(`\\goldA`,`\\textcolor{##ffd0a9}{#1}`),W(`\\goldB`,`\\textcolor{##ffbb71}{#1}`),W(`\\goldC`,`\\textcolor{##ff9c39}{#1}`),W(`\\goldD`,`\\textcolor{##e07d10}{#1}`),W(`\\goldE`,`\\textcolor{##a75a05}{#1}`),W(`\\redA`,`\\textcolor{##fca9a9}{#1}`),W(`\\redB`,`\\textcolor{##ff8482}{#1}`),W(`\\redC`,`\\textcolor{##f9685d}{#1}`),W(`\\redD`,`\\textcolor{##e84d39}{#1}`),W(`\\redE`,`\\textcolor{##bc2612}{#1}`),W(`\\maroonA`,`\\textcolor{##ffbde0}{#1}`),W(`\\maroonB`,`\\textcolor{##ff92c6}{#1}`),W(`\\maroonC`,`\\textcolor{##ed5fa6}{#1}`),W(`\\maroonD`,`\\textcolor{##ca337c}{#1}`),W(`\\maroonE`,`\\textcolor{##9e034e}{#1}`),W(`\\purpleA`,`\\textcolor{##ddd7ff}{#1}`),W(`\\purpleB`,`\\textcolor{##c6b9fc}{#1}`),W(`\\purpleC`,`\\textcolor{##aa87ff}{#1}`),W(`\\purpleD`,`\\textcolor{##7854ab}{#1}`),W(`\\purpleE`,`\\textcolor{##543b78}{#1}`),W(`\\mintA`,`\\textcolor{##f5f9e8}{#1}`),W(`\\mintB`,`\\textcolor{##edf2df}{#1}`),W(`\\mintC`,`\\textcolor{##e0e5cc}{#1}`),W(`\\grayA`,`\\textcolor{##f6f7f7}{#1}`),W(`\\grayB`,`\\textcolor{##f0f1f2}{#1}`),W(`\\grayC`,`\\textcolor{##e3e5e6}{#1}`),W(`\\grayD`,`\\textcolor{##d6d8da}{#1}`),W(`\\grayE`,`\\textcolor{##babec2}{#1}`),W(`\\grayF`,`\\textcolor{##888d93}{#1}`),W(`\\grayG`,`\\textcolor{##626569}{#1}`),W(`\\grayH`,`\\textcolor{##3b3e40}{#1}`),W(`\\grayI`,`\\textcolor{##21242c}{#1}`),W(`\\kaBlue`,`\\textcolor{##314453}{#1}`),W(`\\kaGreen`,`\\textcolor{##71B307}{#1}`);var Fa={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},Ia=class{constructor(e,t,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=t,this.expansionCount=0,this.feed(e),this.macros=new Ea(Da,t.macros),this.mode=n,this.stack=[]}feed(e){this.lexer=new Ta(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var t,n,r;if(e){if(this.consumeSpaces(),this.future().text!==`[`)return null;t=this.popToken();var i=this.consumeArg([`]`]);r=i.tokens,n=i.end}else{var a=this.consumeArg();r=a.tokens,t=a.start,n=a.end}return this.pushToken(new Ei(`EOF`,n.loc)),this.pushTokens(r),new Ei(``,Ti.range(t,n))}consumeSpaces(){for(;this.future().text===` `;)this.stack.pop()}consumeArg(e){var t=[],n=e&&e.length>0;n||this.consumeSpaces();var r=this.future(),i,a=0,o=0;do{if(i=this.popToken(),t.push(i),i.text===`{`)++a;else if(i.text===`}`){if(--a,a===-1)throw new m(`Extra }`,i)}else if(i.text===`EOF`)throw new m(`Unexpected end of input in a macro argument, expected '`+(e&&n?e[o]:`}`)+`'`,i);if(e&&n){if((a===0||a===1&&e[o]===`{`)&&i.text===e[o]){if(++o,o===e.length){t.splice(-o,o);break}}else o=0}}while(a!==0||n);return r.text===`{`&&t[t.length-1].text===`}`&&(t.pop(),t.shift()),t.reverse(),{tokens:t,start:r,end:i}}consumeArgs(e,t){if(t){if(t.length!==e+1)throw new m(`The length of delimiters doesn't match the number of args!`);for(var n=t[0],r=0;r<n.length;r++){var i=this.popToken();if(n[r]!==i.text)throw new m(`Use of the macro doesn't match its definition`,i)}}for(var a=[],o=0;o<e;o++)a.push(this.consumeArg(t&&t[o+1]).tokens);return a}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new m(`Too many expansions: infinite loop or need to increase maxExpand setting`)}expandOnce(e){var t=this.popToken(),n=t.text,r=t.noexpand?null:this._getExpansion(n);if(r==null||e&&r.unexpandable){if(e&&r==null&&n[0]===`\\`&&!this.isDefined(n))throw new m(`Undefined control sequence: `+n);return this.pushToken(t),!1}this.countExpansion(1);var i=r.tokens,a=this.consumeArgs(r.numArgs,r.delimiters);if(r.numArgs){i=i.slice();for(var o=i.length-1;o>=0;--o){var s=i[o];if(s.text===`#`){if(o===0)throw new m(`Incomplete placeholder at end of macro body`,s);if(s=i[--o],s.text===`#`)i.splice(o+1,1);else if(/^[1-9]$/.test(s.text))i.splice(o,2,...a[s.text-1]);else throw new m(`Not a valid argument number`,s)}}}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text=`\\relax`),e}}expandMacro(e){return this.macros.has(e)?this.expandTokens([new Ei(e)]):void 0}expandTokens(e){var t=[],n=this.stack.length;for(this.pushTokens(e);this.stack.length>n;)if(this.expandOnce(!0)===!1){var r=this.stack.pop();r.treatAsRelax&&=(r.noexpand=!1,!1),t.push(r)}return this.countExpansion(t.length),t}expandMacroAsText(e){var t=this.expandMacro(e);return t&&t.map(e=>e.text).join(``)}_getExpansion(e){var t=this.macros.get(e);if(t==null)return t;if(e.length===1){var n=this.lexer.catcodes[e];if(n!=null&&n!==13)return}var r=typeof t==`function`?t(this):t;if(typeof r==`string`){var i=0;if(r.includes(`#`))for(var a=r.replace(/##/g,``);a.includes(`#`+(i+1));)++i;for(var o=new Ta(r,this.settings),s=[],c=o.lex();c.text!==`EOF`;)s.push(c),c=o.lex();return s.reverse(),{tokens:s,numArgs:i}}return r}isDefined(e){return this.macros.has(e)||Object.prototype.hasOwnProperty.call(ga,e)||Object.prototype.hasOwnProperty.call(ut.math,e)||Object.prototype.hasOwnProperty.call(ut.text,e)||Object.prototype.hasOwnProperty.call(Fa,e)}isExpandable(e){var t=this.macros.get(e);return t==null?Object.prototype.hasOwnProperty.call(ga,e)&&!ga[e].primitive:typeof t==`string`||typeof t==`function`||!t.unexpandable}},La=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,Ra=Object.freeze({"₊":`+`,"₋":`-`,"₌":`=`,"₍":`(`,"₎":`)`,"₀":`0`,"₁":`1`,"₂":`2`,"₃":`3`,"₄":`4`,"₅":`5`,"₆":`6`,"₇":`7`,"₈":`8`,"₉":`9`,ₐ:`a`,ₑ:`e`,ₕ:`h`,ᵢ:`i`,ⱼ:`j`,ₖ:`k`,ₗ:`l`,ₘ:`m`,ₙ:`n`,ₒ:`o`,ₚ:`p`,ᵣ:`r`,ₛ:`s`,ₜ:`t`,ᵤ:`u`,ᵥ:`v`,ₓ:`x`,ᵦ:`β`,ᵧ:`γ`,ᵨ:`ρ`,ᵩ:`ϕ`,ᵪ:`χ`,"⁺":`+`,"⁻":`-`,"⁼":`=`,"⁽":`(`,"⁾":`)`,"⁰":`0`,"¹":`1`,"²":`2`,"³":`3`,"⁴":`4`,"⁵":`5`,"⁶":`6`,"⁷":`7`,"⁸":`8`,"⁹":`9`,ᴬ:`A`,ᴮ:`B`,ᴰ:`D`,ᴱ:`E`,ᴳ:`G`,ᴴ:`H`,ᴵ:`I`,ᴶ:`J`,ᴷ:`K`,ᴸ:`L`,ᴹ:`M`,ᴺ:`N`,ᴼ:`O`,ᴾ:`P`,ᴿ:`R`,ᵀ:`T`,ᵁ:`U`,ⱽ:`V`,ᵂ:`W`,ᵃ:`a`,ᵇ:`b`,ᶜ:`c`,ᵈ:`d`,ᵉ:`e`,ᶠ:`f`,ᵍ:`g`,ʰ:`h`,ⁱ:`i`,ʲ:`j`,ᵏ:`k`,ˡ:`l`,ᵐ:`m`,ⁿ:`n`,ᵒ:`o`,ᵖ:`p`,ʳ:`r`,ˢ:`s`,ᵗ:`t`,ᵘ:`u`,ᵛ:`v`,ʷ:`w`,ˣ:`x`,ʸ:`y`,ᶻ:`z`,ᵝ:`β`,ᵞ:`γ`,ᵟ:`δ`,ᵠ:`ϕ`,ᵡ:`χ`,ᶿ:`θ`}),za={"́":{text:`\\'`,math:`\\acute`},"̀":{text:"\\`",math:`\\grave`},"̈":{text:`\\"`,math:`\\ddot`},"̃":{text:`\\~`,math:`\\tilde`},"̄":{text:`\\=`,math:`\\bar`},"̆":{text:`\\u`,math:`\\breve`},"̌":{text:`\\v`,math:`\\check`},"̂":{text:`\\^`,math:`\\hat`},"̇":{text:`\\.`,math:`\\dot`},"̊":{text:`\\r`,math:`\\mathring`},"̋":{text:`\\H`},"̧":{text:`\\c`}},Ba={á:`á`,à:`à`,ä:`ä`,ǟ:`ǟ`,ã:`ã`,ā:`ā`,ă:`ă`,ắ:`ắ`,ằ:`ằ`,ẵ:`ẵ`,ǎ:`ǎ`,â:`â`,ấ:`ấ`,ầ:`ầ`,ẫ:`ẫ`,ȧ:`ȧ`,ǡ:`ǡ`,å:`å`,ǻ:`ǻ`,ḃ:`ḃ`,ć:`ć`,ḉ:`ḉ`,č:`č`,ĉ:`ĉ`,ċ:`ċ`,ç:`ç`,ď:`ď`,ḋ:`ḋ`,ḑ:`ḑ`,é:`é`,è:`è`,ë:`ë`,ẽ:`ẽ`,ē:`ē`,ḗ:`ḗ`,ḕ:`ḕ`,ĕ:`ĕ`,ḝ:`ḝ`,ě:`ě`,ê:`ê`,ế:`ế`,ề:`ề`,ễ:`ễ`,ė:`ė`,ȩ:`ȩ`,ḟ:`ḟ`,ǵ:`ǵ`,ḡ:`ḡ`,ğ:`ğ`,ǧ:`ǧ`,ĝ:`ĝ`,ġ:`ġ`,ģ:`ģ`,ḧ:`ḧ`,ȟ:`ȟ`,ĥ:`ĥ`,ḣ:`ḣ`,ḩ:`ḩ`,í:`í`,ì:`ì`,ï:`ï`,ḯ:`ḯ`,ĩ:`ĩ`,ī:`ī`,ĭ:`ĭ`,ǐ:`ǐ`,î:`î`,ǰ:`ǰ`,ĵ:`ĵ`,ḱ:`ḱ`,ǩ:`ǩ`,ķ:`ķ`,ĺ:`ĺ`,ľ:`ľ`,ļ:`ļ`,ḿ:`ḿ`,ṁ:`ṁ`,ń:`ń`,ǹ:`ǹ`,ñ:`ñ`,ň:`ň`,ṅ:`ṅ`,ņ:`ņ`,ó:`ó`,ò:`ò`,ö:`ö`,ȫ:`ȫ`,õ:`õ`,ṍ:`ṍ`,ṏ:`ṏ`,ȭ:`ȭ`,ō:`ō`,ṓ:`ṓ`,ṑ:`ṑ`,ŏ:`ŏ`,ǒ:`ǒ`,ô:`ô`,ố:`ố`,ồ:`ồ`,ỗ:`ỗ`,ȯ:`ȯ`,ȱ:`ȱ`,ő:`ő`,ṕ:`ṕ`,ṗ:`ṗ`,ŕ:`ŕ`,ř:`ř`,ṙ:`ṙ`,ŗ:`ŗ`,ś:`ś`,ṥ:`ṥ`,š:`š`,ṧ:`ṧ`,ŝ:`ŝ`,ṡ:`ṡ`,ş:`ş`,ẗ:`ẗ`,ť:`ť`,ṫ:`ṫ`,ţ:`ţ`,ú:`ú`,ù:`ù`,ü:`ü`,ǘ:`ǘ`,ǜ:`ǜ`,ǖ:`ǖ`,ǚ:`ǚ`,ũ:`ũ`,ṹ:`ṹ`,ū:`ū`,ṻ:`ṻ`,ŭ:`ŭ`,ǔ:`ǔ`,û:`û`,ů:`ů`,ű:`ű`,ṽ:`ṽ`,ẃ:`ẃ`,ẁ:`ẁ`,ẅ:`ẅ`,ŵ:`ŵ`,ẇ:`ẇ`,ẘ:`ẘ`,ẍ:`ẍ`,ẋ:`ẋ`,ý:`ý`,ỳ:`ỳ`,ÿ:`ÿ`,ỹ:`ỹ`,ȳ:`ȳ`,ŷ:`ŷ`,ẏ:`ẏ`,ẙ:`ẙ`,ź:`ź`,ž:`ž`,ẑ:`ẑ`,ż:`ż`,Á:`Á`,À:`À`,Ä:`Ä`,Ǟ:`Ǟ`,Ã:`Ã`,Ā:`Ā`,Ă:`Ă`,Ắ:`Ắ`,Ằ:`Ằ`,Ẵ:`Ẵ`,Ǎ:`Ǎ`,Â:`Â`,Ấ:`Ấ`,Ầ:`Ầ`,Ẫ:`Ẫ`,Ȧ:`Ȧ`,Ǡ:`Ǡ`,Å:`Å`,Ǻ:`Ǻ`,Ḃ:`Ḃ`,Ć:`Ć`,Ḉ:`Ḉ`,Č:`Č`,Ĉ:`Ĉ`,Ċ:`Ċ`,Ç:`Ç`,Ď:`Ď`,Ḋ:`Ḋ`,Ḑ:`Ḑ`,É:`É`,È:`È`,Ë:`Ë`,Ẽ:`Ẽ`,Ē:`Ē`,Ḗ:`Ḗ`,Ḕ:`Ḕ`,Ĕ:`Ĕ`,Ḝ:`Ḝ`,Ě:`Ě`,Ê:`Ê`,Ế:`Ế`,Ề:`Ề`,Ễ:`Ễ`,Ė:`Ė`,Ȩ:`Ȩ`,Ḟ:`Ḟ`,Ǵ:`Ǵ`,Ḡ:`Ḡ`,Ğ:`Ğ`,Ǧ:`Ǧ`,Ĝ:`Ĝ`,Ġ:`Ġ`,Ģ:`Ģ`,Ḧ:`Ḧ`,Ȟ:`Ȟ`,Ĥ:`Ĥ`,Ḣ:`Ḣ`,Ḩ:`Ḩ`,Í:`Í`,Ì:`Ì`,Ï:`Ï`,Ḯ:`Ḯ`,Ĩ:`Ĩ`,Ī:`Ī`,Ĭ:`Ĭ`,Ǐ:`Ǐ`,Î:`Î`,İ:`İ`,Ĵ:`Ĵ`,Ḱ:`Ḱ`,Ǩ:`Ǩ`,Ķ:`Ķ`,Ĺ:`Ĺ`,Ľ:`Ľ`,Ļ:`Ļ`,Ḿ:`Ḿ`,Ṁ:`Ṁ`,Ń:`Ń`,Ǹ:`Ǹ`,Ñ:`Ñ`,Ň:`Ň`,Ṅ:`Ṅ`,Ņ:`Ņ`,Ó:`Ó`,Ò:`Ò`,Ö:`Ö`,Ȫ:`Ȫ`,Õ:`Õ`,Ṍ:`Ṍ`,Ṏ:`Ṏ`,Ȭ:`Ȭ`,Ō:`Ō`,Ṓ:`Ṓ`,Ṑ:`Ṑ`,Ŏ:`Ŏ`,Ǒ:`Ǒ`,Ô:`Ô`,Ố:`Ố`,Ồ:`Ồ`,Ỗ:`Ỗ`,Ȯ:`Ȯ`,Ȱ:`Ȱ`,Ő:`Ő`,Ṕ:`Ṕ`,Ṗ:`Ṗ`,Ŕ:`Ŕ`,Ř:`Ř`,Ṙ:`Ṙ`,Ŗ:`Ŗ`,Ś:`Ś`,Ṥ:`Ṥ`,Š:`Š`,Ṧ:`Ṧ`,Ŝ:`Ŝ`,Ṡ:`Ṡ`,Ş:`Ş`,Ť:`Ť`,Ṫ:`Ṫ`,Ţ:`Ţ`,Ú:`Ú`,Ù:`Ù`,Ü:`Ü`,Ǘ:`Ǘ`,Ǜ:`Ǜ`,Ǖ:`Ǖ`,Ǚ:`Ǚ`,Ũ:`Ũ`,Ṹ:`Ṹ`,Ū:`Ū`,Ṻ:`Ṻ`,Ŭ:`Ŭ`,Ǔ:`Ǔ`,Û:`Û`,Ů:`Ů`,Ű:`Ű`,Ṽ:`Ṽ`,Ẃ:`Ẃ`,Ẁ:`Ẁ`,Ẅ:`Ẅ`,Ŵ:`Ŵ`,Ẇ:`Ẇ`,Ẍ:`Ẍ`,Ẋ:`Ẋ`,Ý:`Ý`,Ỳ:`Ỳ`,Ÿ:`Ÿ`,Ỹ:`Ỹ`,Ȳ:`Ȳ`,Ŷ:`Ŷ`,Ẏ:`Ẏ`,Ź:`Ź`,Ž:`Ž`,Ẑ:`Ẑ`,Ż:`Ż`,ά:`ά`,ὰ:`ὰ`,ᾱ:`ᾱ`,ᾰ:`ᾰ`,έ:`έ`,ὲ:`ὲ`,ή:`ή`,ὴ:`ὴ`,ί:`ί`,ὶ:`ὶ`,ϊ:`ϊ`,ΐ:`ΐ`,ῒ:`ῒ`,ῑ:`ῑ`,ῐ:`ῐ`,ό:`ό`,ὸ:`ὸ`,ύ:`ύ`,ὺ:`ὺ`,ϋ:`ϋ`,ΰ:`ΰ`,ῢ:`ῢ`,ῡ:`ῡ`,ῠ:`ῠ`,ώ:`ώ`,ὼ:`ὼ`,Ύ:`Ύ`,Ὺ:`Ὺ`,Ϋ:`Ϋ`,Ῡ:`Ῡ`,Ῠ:`Ῠ`,Ώ:`Ώ`,Ὼ:`Ὼ`},Va=class e{constructor(e,t){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode=`math`,this.gullet=new Ia(e,t,this.mode),this.settings=t,this.leftrightDepth=0,this.nextToken=null}expect(e,t){if(t===void 0&&(t=!0),this.fetch().text!==e)throw new m(`Expected '`+e+`', got '`+this.fetch().text+`'`,this.fetch());t&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken??=this.gullet.expandNextToken(),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set(`\\color`,`\\textcolor`);try{var e=this.parseExpression(!1);return this.expect(`EOF`),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){var t=this.nextToken;this.consume(),this.gullet.pushToken(new Ei(`}`)),this.gullet.pushTokens(e);var n=this.parseExpression(!1);return this.expect(`}`),this.nextToken=t,n}parseExpression(t,n){for(var r=[];;){this.mode===`math`&&this.consumeSpaces();var i=this.fetch();if(e.endOfExpression.has(i.text)||n&&i.text===n||t&&ga[i.text]&&ga[i.text].infix)break;var a=this.parseAtom(n);if(!a)break;a.type!==`internal`&&r.push(a)}return this.mode===`text`&&this.formLigatures(r),this.handleInfixNodes(r)}handleInfixNodes(e){for(var t=-1,n,r=0;r<e.length;r++){var i=e[r];if(i.type===`infix`){if(t!==-1)throw new m(`only one infix operator per group`,i.token);t=r,n=i.replaceWith}}if(t!==-1&&n){var a,o,s=e.slice(0,t),c=e.slice(t+1);return a=s.length===1&&s[0].type===`ordgroup`?s[0]:{type:`ordgroup`,mode:this.mode,body:s},o=c.length===1&&c[0].type===`ordgroup`?c[0]:{type:`ordgroup`,mode:this.mode,body:c},[n===`\\\\abovefrac`?this.callFunction(n,[a,e[t],o],[]):this.callFunction(n,[a,o],[])]}return e}handleSupSubscript(e){var t=this.fetch(),n=t.text;this.consume(),this.consumeSpaces();var r;do r=this.parseGroup(e);while(r?.type===`internal`);if(!r)throw new m(`Expected group after '`+n+`'`,t);return r}formatUnsupportedCmd(e){for(var t=[],n=0;n<e.length;n++)t.push({type:`textord`,mode:`text`,text:e[n]});var r={type:`text`,mode:this.mode,body:t};return{type:`color`,mode:this.mode,color:this.settings.errorColor,body:[r]}}parseAtom(e){var t=this.parseGroup(`atom`,e);if(t?.type===`internal`||this.mode===`text`)return t;for(var n,r;;){this.consumeSpaces();var i=this.fetch();if(i.text===`\\limits`||i.text===`\\nolimits`){if(t&&t.type===`op`)t.limits=i.text===`\\limits`,t.alwaysHandleSupSub=!0;else if(t&&t.type===`operatorname`)t.alwaysHandleSupSub&&(t.limits=i.text===`\\limits`);else throw new m(`Limit controls must follow a math operator`,i);this.consume()}else if(i.text===`^`){if(n)throw new m(`Double superscript`,i);n=this.handleSupSubscript(`superscript`)}else if(i.text===`_`){if(r)throw new m(`Double subscript`,i);r=this.handleSupSubscript(`subscript`)}else if(i.text===`'`){if(n)throw new m(`Double superscript`,i);var a={type:`textord`,mode:this.mode,text:`\\prime`},o=[a];for(this.consume();this.fetch().text===`'`;)o.push(a),this.consume();this.fetch().text===`^`&&o.push(this.handleSupSubscript(`superscript`)),n={type:`ordgroup`,mode:this.mode,body:o}}else if(Ra[i.text]){var s=La.test(i.text),c=[];for(c.push(new Ei(Ra[i.text])),this.consume();;){var l=this.fetch().text;if(!Ra[l]||La.test(l)!==s)break;c.unshift(new Ei(Ra[l])),this.consume()}var u=this.subparse(c);s?r={type:`ordgroup`,mode:`math`,body:u}:n={type:`ordgroup`,mode:`math`,body:u}}else break}return n&&r?{type:`supsub`,mode:this.mode,base:t,sup:n,sub:r}:n?{type:`supsub`,mode:this.mode,base:t,sup:n}:r?{type:`supsub`,mode:this.mode,base:t,sub:r}:t}parseFunction(e,t){var n=this.fetch(),r=n.text,i=ga[r];if(!i)return null;if(this.consume(),t&&t!==`atom`&&!i.allowedInArgument)throw new m(`Got function '`+r+`' with no arguments`+(t?` as `+t:``),n);if(this.mode===`text`&&!i.allowedInText)throw new m(`Can't use function '`+r+`' in text mode`,n);if(this.mode===`math`&&i.allowedInMath===!1)throw new m(`Can't use function '`+r+`' in math mode`,n);var a=this.parseArguments(r,i),o=a.args,s=a.optArgs;return this.callFunction(r,o,s,n,e)}callFunction(e,t,n,r,i){var a={funcName:e,parser:this,token:r,breakOnTokenText:i},o=ga[e];if(o&&o.handler)return o.handler(a,t,n);throw new m(`No function handler for `+e)}parseArguments(e,t){var n=t.numOptionalArgs??0,r=t.numArgs+n;if(r===0)return{args:[],optArgs:[]};for(var i=[],a=[],o=0;o<r;o++){var s=t.argTypes?.[o],c=o<n;(`primitive`in t&&t.primitive&&s==null||t.type===`sqrt`&&o===1&&a[0]==null)&&(s=`primitive`);var l=this.parseGroupOfType(`argument to '`+e+`'`,s,c);if(c)a.push(l);else if(l!=null)i.push(l);else throw new m(`Null argument, please report this as a bug`)}return{args:i,optArgs:a}}parseGroupOfType(e,t,n){switch(t){case`color`:return this.parseColorGroup(n);case`size`:return this.parseSizeGroup(n);case`url`:return this.parseUrlGroup(n);case`math`:case`text`:return this.parseArgumentGroup(n,t);case`hbox`:var r=this.parseArgumentGroup(n,`text`);return r==null?null:{type:`styling`,mode:r.mode,body:[r],style:`text`,resetFont:!0};case`raw`:this.gullet.consumeSpaces();var i=this.gullet.lexer.catcodes[`%`];this.gullet.lexer.setCatcode(`%`,12);var a=this.parseStringGroup(n);return this.gullet.lexer.setCatcode(`%`,i),a==null?null:{type:`raw`,mode:`text`,string:a.text};case`primitive`:if(n)throw new m(`A primitive argument cannot be optional`);var o=this.parseGroup(e);if(o==null)throw new m(`Expected group as `+e,this.fetch());return o;case`original`:case void 0:return this.parseArgumentGroup(n);default:throw new m(`Unknown group type as `+e,this.fetch())}}consumeSpaces(){for(;this.fetch().text===` `;)this.consume()}parseStringGroup(e){var t=this.gullet.scanArgument(e);if(t==null)return null;for(var n=``,r;(r=this.fetch()).text!==`EOF`;)n+=r.text,this.consume();return this.consume(),t.text=n,t}parseRegexGroup(e,t){for(var n=this.fetch(),r=n,i=``,a;(a=this.fetch()).text!==`EOF`&&e.test(i+a.text);)r=a,i+=r.text,this.consume();if(i===``)throw new m(`Invalid `+t+`: '`+n.text+`'`,n);return n.range(r,i)}parseColorGroup(e){var t=this.parseStringGroup(e);if(t==null)return null;var n=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(t.text);if(!n)throw new m(`Invalid color: '`+t.text+`'`,t);var r=n[0];return/^[0-9a-f]{6}$/i.test(r)&&(r=`#`+r),{type:`color-token`,mode:this.mode,color:r}}parseSizeGroup(e){var t,n=!1;if(this.gullet.consumeSpaces(),t=!e&&this.gullet.future().text!==`{`?this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,`size`):this.parseStringGroup(e),!t)return null;!e&&t.text.length===0&&(t.text=`0pt`,n=!0);var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t.text);if(!r)throw new m(`Invalid size: '`+t.text+`'`,t);var i={number:+(r[1]+r[2]),unit:r[3]};if(!Re(i))throw new m(`Invalid unit: '`+i.unit+`'`,t);return{type:`size`,mode:this.mode,value:i,isBlank:n}}parseUrlGroup(e){var t=this.gullet.lexer.catcodes[`%`],n=this.gullet.lexer.catcodes[`~`];this.gullet.lexer.setCatcode(`%`,13),this.gullet.lexer.setCatcode(`~`,12);var r=this.parseStringGroup(e);if(this.gullet.lexer.setCatcode(`%`,t),this.gullet.lexer.setCatcode(`~`,n),r==null)return null;var i=r.text.replace(/\\([#$%&~_^{}])/g,`$1`);return{type:`url`,mode:this.mode,url:i}}parseArgumentGroup(e,t){var n=this.gullet.scanArgument(e);if(n==null)return null;var r=this.mode;t&&this.switchMode(t),this.gullet.beginGroup();var i=this.parseExpression(!1,`EOF`);this.expect(`EOF`),this.gullet.endGroup();var a={type:`ordgroup`,mode:this.mode,loc:n.loc,body:i};return t&&this.switchMode(r),a}parseGroup(e,t){var n=this.fetch(),r=n.text,i;if(r===`{`||r===`\\begingroup`){this.consume();var a=r===`{`?`}`:`\\endgroup`;this.gullet.beginGroup();var o=this.parseExpression(!1,a),s=this.fetch();this.expect(a),this.gullet.endGroup(),i={type:`ordgroup`,mode:this.mode,loc:Ti.range(n,s),body:o,semisimple:r===`\\begingroup`||void 0}}else if(i=this.parseFunction(t,e)||this.parseSymbol(),i==null&&r[0]===`\\`&&!Object.prototype.hasOwnProperty.call(Fa,r)){if(this.settings.throwOnError)throw new m(`Undefined control sequence: `+r,n);i=this.formatUnsupportedCmd(r),this.consume()}return i}formLigatures(e){for(var t=e.length-1,n=0;n<t;++n){var r=e[n];if(r.type===`textord`){var i=r.text,a=e[n+1];if(a&&a.type===`textord`){if(i===`-`&&a.text===`-`){var o=e[n+2];n+1<t&&o&&o.type===`textord`&&o.text===`-`?(e.splice(n,3,{type:`textord`,mode:`text`,loc:Ti.range(r,o),text:`---`}),t-=2):(e.splice(n,2,{type:`textord`,mode:`text`,loc:Ti.range(r,a),text:`--`}),--t)}(i===`'`||i==="`")&&a.text===i&&(e.splice(n,2,{type:`textord`,mode:`text`,loc:Ti.range(r,a),text:i+i}),--t)}}}}parseSymbol(){var e=this.fetch(),t=e.text;if(/^\\verb[^a-zA-Z]/.test(t)){this.consume();var n=t.slice(5),r=n.charAt(0)===`*`;if(r&&(n=n.slice(1)),n.length<2||n.charAt(0)!==n.slice(-1))throw new m(`\\verb assertion failed --
                    please report what input caused this bug`);return n=n.slice(1,-1),{type:`verb`,mode:`text`,body:n,star:r}}Object.prototype.hasOwnProperty.call(Ba,t[0])&&!ut[this.mode][t[0]]&&(this.settings.strict&&this.mode===`math`&&Xt({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Accented Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e}),t=Ba[t[0]]+t.slice(1));var i=Ca.exec(t);i&&(t=t.substring(0,i.index),t===`i`?t=`ı`:t===`j`&&(t=`ȷ`));var a;if(ut[this.mode][t]){this.settings.strict&&this.mode===`math`&&Mt.includes(t)&&Xt({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Latin-1/Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e});var o=ut[this.mode][t].group,s=Ti.range(e);a=br(o)?{type:`atom`,mode:this.mode,family:o,loc:s,text:t}:{type:o,mode:this.mode,loc:s,text:t}}else if(t.charCodeAt(0)>=128)this.settings.strict&&(xe(t.charCodeAt(0))?this.mode===`math`&&Xt({strict:this.settings.strict,errorCode:`unicodeTextInMathMode`,errorMsg:`Unicode text character "`+t[0]+`" used in math mode`,report:!0,token:e}):Xt({strict:this.settings.strict,errorCode:`unknownSymbol`,errorMsg:`Unrecognized Unicode character "`+t[0]+`" (`+t.charCodeAt(0)+`)`,report:!0,token:e})),a={type:`textord`,mode:`text`,loc:Ti.range(e),text:t};else return null;if(this.consume(),i)for(var c=0;c<i[0].length;c++){var l=i[0][c];if(!za[l])throw new m(`Unknown accent ' `+l+`'`,e);var u=za[l][this.mode]||za[l].text;if(!u)throw new m(`Accent `+l+` unsupported in `+this.mode+` mode`,e);a={type:`accent`,mode:this.mode,loc:Ti.range(e),label:u,isStretchy:!1,isShifty:!0,base:a}}return a}};Va.endOfExpression=new Set([`}`,`\\endgroup`,`\\end`,`\\right`,`&`]);var Ha=function(e,t){if(!(typeof e==`string`||e instanceof String))throw TypeError(`KaTeX can only parse string typed expression`);var n=new Va(e,t);delete n.gullet.macros.current[`\\df@tag`];var r=n.parse();if(delete n.gullet.macros.current[`\\current@color`],delete n.gullet.macros.current[`\\color`],n.gullet.macros.get(`\\df@tag`)){if(!t.displayMode)throw new m(`\\tag works only in display equations`);r=[{type:`tag`,mode:`text`,body:r,tag:n.subparse([new Ei(`\\df@tag`)])}]}return r},Ua=function(e,t,n){t.textContent=``;var r=qa(e,n).toNode();t.appendChild(r)};typeof document<`u`&&document.compatMode!==`CSS1Compat`&&(typeof console<`u`&&console.warn(`Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype.`),Ua=function(){throw new m(`KaTeX doesn't work in quirks mode.`)});var Wa=function(e,t){return qa(e,t).toMarkup()},Ga=function(e,t){return Ha(e,new re(t))},Ka=function(e,t,n){if(n.throwOnError||!(e instanceof m))throw e;var r=B([`katex-error`],[new Xe(t)]);return r.setAttribute(`title`,e.toString()),r.setAttribute(`style`,`color:`+n.errorColor),r},qa=function(e,t){var n=new re(t);try{return cr(Ha(e,n),e,n)}catch(t){return Ka(t,e,n)}},Ja={version:`0.19.1`,render:Ua,renderToString:Wa,ParseError:m,SETTINGS_SCHEMA:te,__parse:Ga,__renderToDomTree:qa,__renderToHTMLTree:function(e,t){var n=new re(t);try{return lr(Ha(e,n),n)}catch(t){return Ka(t,e,n)}},__setFontMetrics:ot,__defineSymbol:A,__defineFunction:V,__defineMacro:W,__domTree:{Span:Ke,Anchor:qe,SymbolNode:Xe,SvgNode:Ze,PathNode:Qe,LineNode:$e}},Ya=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),K=e(((e,t)=>{t.exports=Ya()}))(),Xa=new Map;function Za(e,t){let n=(t?`D`:`I`)+e,r=Xa.get(n);return r===void 0&&(r=Ja.renderToString(t?`\\displaystyle `+e:e,{output:`mathml`,throwOnError:!1,strict:`ignore`}),Xa.set(n,r)),r}function Qa({tex:e,display:t=!1}){let n=(0,l.useMemo)(()=>Za(e,t),[e,t]);return(0,K.jsx)(`span`,{className:t?`tex tex-display`:`tex`,dangerouslySetInnerHTML:{__html:n}})}function $a({text:e}){let t=[],n=/`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\$([^$\s](?:[^$]*[^$\s])?)\$/g,r=0,i,a=0;for(;i=n.exec(e);)i.index>r&&t.push(e.slice(r,i.index)),i[1]===void 0?i[2]===void 0?i[3]===void 0?t.push((0,K.jsx)(Qa,{tex:i[4]},a++)):t.push((0,K.jsx)(`i`,{children:i[3]},a++)):t.push((0,K.jsx)(`b`,{children:i[2]},a++)):t.push((0,K.jsx)(`code`,{children:i[1]},a++)),r=n.lastIndex;return r<e.length&&t.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:t})}var eo=`clab.cards`;function to(){try{return JSON.parse(localStorage.getItem(eo)??`{}`)}catch{return{}}}function no(e){let t=e.slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function ro(){let[e,t]=(0,l.useState)(to),[n,r]=(0,l.useState)(`all`),[i,a]=(0,l.useState)(`all`),[o,s]=(0,l.useState)(0),c=(0,l.useMemo)(()=>{let t=p.filter(e=>n===`all`||e.chapter===n);return i===`weak`&&(t=t.filter(t=>!e[t.id]||e[t.id].ok<=e[t.id].bad)),no(t)},[n,i,o]),[u,f]=(0,l.useState)(0),[m,h]=(0,l.useState)(!1),g=c[u%Math.max(1,c.length)],_=n=>{if(!g)return;let r={...e,[g.id]:{ok:(e[g.id]?.ok??0)+ +!!n,bad:(e[g.id]?.bad??0)+ +!n}};t(r),localStorage.setItem(eo,JSON.stringify(r)),h(!1),f(e=>e+1)};(0,l.useEffect)(()=>{let e=e=>{e.target.tagName!==`SELECT`&&(e.key===` `&&!m?(e.preventDefault(),h(!0)):m&&(e.key===`1`||e.key===`ArrowLeft`)?_(!1):m&&(e.key===`2`||e.key===`ArrowRight`)&&_(!0))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)});let v=p.filter(t=>e[t.id]&&e[t.id].ok>e[t.id].bad).length,y=[...new Set(p.map(e=>e.chapter))];return(0,K.jsxs)(`div`,{className:`exam`,children:[(0,K.jsxs)(`div`,{className:`exam-bar`,children:[(0,K.jsxs)(`label`,{children:[`chapter`,` `,(0,K.jsxs)(`select`,{value:n,onChange:e=>{r(e.target.value),f(0),h(!1)},children:[(0,K.jsxs)(`option`,{value:`all`,children:[`all chapters (`,p.length,` cards)`]}),y.map(e=>(0,K.jsx)(`option`,{value:e,children:d.find(t=>t.id===e)?.title??e},e))]})]}),(0,K.jsxs)(`div`,{className:`seg-btns`,children:[(0,K.jsx)(`button`,{className:i===`all`?`on`:``,onClick:()=>a(`all`),children:`all cards`}),(0,K.jsx)(`button`,{className:i===`weak`?`on`:``,onClick:()=>a(`weak`),children:`only cards I don't know yet`})]}),(0,K.jsx)(`button`,{onClick:()=>{s(e=>e+1),f(0),h(!1)},children:`⤮ Shuffle`}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsxs)(`span`,{children:[`known: `,(0,K.jsx)(`b`,{children:v}),` / `,p.length]}),(0,K.jsx)(`button`,{className:`small`,onClick:()=>{window.confirm(`Reset all flashcard progress?`)&&(t({}),localStorage.removeItem(eo))},children:`reset`})]}),g?(0,K.jsxs)(`div`,{className:`card-wrap`,children:[(0,K.jsxs)(`div`,{className:`card-meta`,children:[`card `,u%c.length+1,` / `,c.length,` · `,d.find(e=>e.id===g.chapter)?.title??g.chapter]}),(0,K.jsxs)(`div`,{className:`flashcard${m?` flipped`:``}`,onClick:()=>h(!0),children:[(0,K.jsx)(`div`,{className:`fc-q`,children:(0,K.jsx)($a,{text:g.q})}),m?(0,K.jsx)(`div`,{className:`fc-a`,children:(0,K.jsx)($a,{text:g.a})}):(0,K.jsx)(`div`,{className:`fc-hint`,children:`Think of the answer, then click (or press Space)`})]}),m?(0,K.jsxs)(`div`,{className:`fc-btns`,children:[(0,K.jsx)(`button`,{className:`bad`,onClick:()=>_(!1),children:`✗ Didn't know it`}),(0,K.jsx)(`button`,{className:`ok primary`,onClick:()=>_(!0),children:`✓ Knew it`})]}):(0,K.jsx)(`div`,{className:`fc-btns`,children:(0,K.jsx)(`button`,{className:`primary`,onClick:()=>h(!0),autoFocus:!0,children:`Show answer`})})]}):(0,K.jsx)(`div`,{className:`empty pad`,children:`🎉 No cards left in this selection – you know them all. Switch to "all cards" or another chapter.`}),(0,K.jsxs)(`details`,{className:`legend exam-tips`,children:[(0,K.jsx)(`summary`,{children:`Typical exam task types (GIT)`}),(0,K.jsxs)(`ul`,{children:[(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Predict the output`}),` of a short program (loops, ++/--, pointers, shadowing) – practise with the Exercises marked "predict" and step through them.`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Draw a Struktogramm / flowchart`}),` for given code or describe an algorithm – write the code here and compare with the generated diagram.`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Compute by hand`}),`: operators, bit operations, number conversions, two's complement – use the Tools tab to check.`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Write a small program`}),`: arrays (min/max, sorting, sums), functions with pointers, malloc, structs.`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Theory`}),`: Von Neumann architecture and instruction cycle, algorithm properties, storage classes, malloc/calloc/realloc/free.`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Memory table`}),` (Speicherbelegungsplan): which variable has which value after each line – the ☷ tab in the visualizer draws exactly this.`]})]})]})]})}function io(e){let t=[],n=``,r=0;for(;r<e.length;){let i=e[r];if(i!==`%`){n+=i,r++;continue}if(e[r+1]===`%`){n+=`%`,r+=2;continue}let a=/^%([-+ #0]*)(\*|\d+)?(?:\.(\*|\d*))?(hh|h|ll|l|L|z|j|t)?([diouxXcsfFeEgGpn])/.exec(e.slice(r));a?(n&&t.push({lit:n}),n=``,t.push({spec:{flags:a[1],width:a[2]===void 0?null:a[2]===`*`?-1:parseInt(a[2],10),prec:a[3]===void 0?null:a[3]===`*`?-1:a[3]===``?0:parseInt(a[3],10),len:a[4]??``,conv:a[5],text:a[0]}}),r+=a[0].length):(n+=i,r++)}return n&&t.push({lit:n}),t}function ao(e,t,n){let r=t.width??0;if(e.length>=r)return e;if(t.flags.includes(`-`))return e+` `.repeat(r-e.length);if(n&&t.flags.includes(`0`)&&!(t.prec!==null&&`diouxX`.includes(t.conv))){let t=/^([+\- ]|0[xX])?(.*)$/.exec(e);return(t[1]??``)+`0`.repeat(r-e.length)+t[2]}return` `.repeat(r-e.length)+e}function oo(e){let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getUint32(0),r=t.getUint32(4),i=n>>>20&2047,a=BigInt(n&0xfffff)<<32n|BigInt(r);return i===0?[a,-1074]:(a|=1n<<52n,[a,i-1075])}function so(e,t){let[n,r]=oo(e),i=n,a=1n;r>=0?i<<=BigInt(r):a<<=BigInt(-r),t>=0?i*=10n**BigInt(t):a*=10n**BigInt(-t);let o=i/a,s=i%a*2n;return s>a||s===a&&(o&1n)==1n?o+1n:o}function co(e,t){let n=so(Math.abs(e),t).toString().padStart(t+1,`0`);return t===0?n:n.slice(0,-t)+`.`+n.slice(-t)}function lo(e,t){e=Math.abs(e);let n=Math.floor(Math.log10(e)),r=so(e,t-n);return r>=10n**BigInt(t+1)?(n++,r=so(e,t-n)):r<10n**BigInt(t)&&(n--,r=so(e,t-n)),[r.toString(),n]}function uo(e,t,n){if(!isFinite(e))return fo(e,n);let r,i;e===0?(r=`0`.repeat(t+1),i=0):[r,i]=lo(e,t);let a=(e<0?`-`:``)+r[0]+(t>0?`.`+r.slice(1):``)+`e`+(i<0?`-`:`+`)+String(Math.abs(i)).padStart(2,`0`);return n?a.toUpperCase():a}function fo(e,t){let n=isNaN(e)?`nan`:e>0?`inf`:`-inf`;return t?n.toUpperCase():n}function po(e,t,n,r){if(!isFinite(e))return fo(e,n);let i=t===0?1:t;if(e===0)return r?co(0,i-1):`0`;let a=lo(e,i-1)[1],o;return o=i>a&&a>=-4?(e<0?`-`:``)+co(e,i-1-a):uo(e,i-1,n),r||(o.includes(`e`)||o.includes(`E`)?o=o.replace(/\.?0+([eE])/,`$1`):o.includes(`.`)&&(o=o.replace(/\.?0+$/,``))),o}function mo(e,t){let n=e.prec,r=t=>t?`-`:e.flags.includes(`+`)?`+`:e.flags.includes(` `)?` `:``;switch(e.conv){case`d`:case`i`:{let i=BigInt(typeof t.num==`number`?Math.trunc(t.num):t.num??0n),a=i<0n,o=(a?-i:i).toString();return n!==null&&(o=n===0&&i===0n?``:o.padStart(n,`0`)),ao(r(a)+o,e,!0)}case`u`:case`o`:case`x`:case`X`:{let r=BigInt(typeof t.num==`number`?Math.trunc(t.num):t.num??0n),i=(t.size??4)*8;r<0n&&(r=BigInt.asUintN(i,r));let a=e.conv===`u`?10:e.conv===`o`?8:16,o=r.toString(a);e.conv===`X`&&(o=o.toUpperCase()),n!==null&&(o=n===0&&r===0n?``:o.padStart(n,`0`));let s=``;return e.flags.includes(`#`)&&r!==0n&&(e.conv===`o`&&!o.startsWith(`0`)&&(s=`0`),e.conv===`x`&&(s=`0x`),e.conv===`X`&&(s=`0X`)),ao(s+o,e,!0)}case`c`:return ao(String.fromCharCode(Number(t.num??0)&255),e,!1);case`s`:{let r=t.str??`(null)`;return n!==null&&(r=r.slice(0,n)),ao(r,e,!1)}case`p`:{let n=Number(t.num??0);return ao(n===0?`0x0`:`0x`+(n>>>0).toString(16),e,!1)}case`f`:case`F`:{let i=Number(t.num??0);if(!isFinite(i))return ao(fo(i,e.conv===`F`),e,!1);let a=n??6,o=co(i,Math.min(a,400));return a===0&&e.flags.includes(`#`)&&(o+=`.`),ao(r(i<0||Object.is(i,-0))+o,e,!0)}case`e`:case`E`:{let i=Number(t.num??0);return ao(r(i<0||Object.is(i,-0))+uo(Math.abs(i),n??6,e.conv===`E`),e,!0)}case`g`:case`G`:{let i=Number(t.num??0);return ao(r(i<0||Object.is(i,-0))+po(Math.abs(i),n??6,e.conv===`G`,e.flags.includes(`#`)),e,!0)}}return e.text}function ho(e){return`di`.includes(e.conv)||`ouxX`.includes(e.conv)?`int`:`fFeEgG`.includes(e.conv)?`float`:e.conv===`s`?`str`:e.conv===`p`?`ptr`:e.conv===`c`?`char`:`none`}var go=class extends Error{line;col;constructor(e,t,n=0){super(e),this.line=t,this.col=n}},_o=new Set(`auto.break.case.char.const.continue.default.do.double.else.enum.extern.float.for.goto.if.int.long.register.return.short.signed.sizeof.static.struct.switch.typedef.union.unsigned.void.volatile.while`.split(`.`)),vo=`<<= >>= ... -> ++ -- << >> <= >= == != && || += -= *= /= %= &= ^= |= ( ) [ ] { } . , ; : ? + - * / % & | ^ ~ ! < > = #`.split(` `);function yo(e,t,n){let r=e[t],i={n:10,t:9,r:13,b:8,f:12,v:11,a:7,"\\":92,"'":39,'"':34,"?":63,"`":39};if(r in i)return[i[r],1];if(r>=`0`&&r<=`7`){let n=t,r=0;for(;n<t+3&&e[n]>=`0`&&e[n]<=`7`;)r=r*8+(e.charCodeAt(n++)-48);return[r&255,n-t]}if(r===`x`){let r=t+1,i=0;for(;/[0-9a-fA-F]/.test(e[r]??``);)i=i*16+parseInt(e[r++],16);if(r===t+1)throw new go(`invalid escape sequence \\x`,n);return[i&255,r-t]}throw new go(`unknown escape sequence \\${r}`,n)}function bo(e){let t=[],n=0,r=1,i=0,a=!0,o=e.length;for(;n<o;){let s=e[n];if(s===`
`){t.push({k:`punct`,v:`
`,line:r,col:n-i+1,start:n,end:n+1}),r++,n++,i=n,a=!0;continue}if(s===` `||s===`	`||s===`\r`||s===`\f`||s===`\v`){n++;continue}if(s===`\\`&&e[n+1]===`
`){n+=2,r++,i=n;continue}if(s===`/`&&e[n+1]===`*`){let t=r;for(n+=2;n<o&&(e[n]!==`*`||e[n+1]!==`/`);)e[n]===`
`&&(r++,i=n+1),n++;if(n>=o)throw new go(`comment /* is never closed with */`,t);n+=2;continue}if(s===`/`&&e[n+1]===`/`){for(;n<o&&e[n]!==`
`;)n++;continue}let c=n-i+1,l=n;if(/[A-Za-z_]/.test(s)){let i=n+1;for(;i<o&&/[A-Za-z0-9_]/.test(e[i]);)i++;let s=e.slice(n,i);t.push({k:_o.has(s)?`kw`:`id`,v:s,line:r,col:c,start:l,end:i}),n=i,a=!1;continue}if(/[0-9]/.test(s)||s===`.`&&/[0-9]/.test(e[n+1]??``)){let i=n,o=!1;if(s===`0`&&(e[n+1]===`x`||e[n+1]===`X`))for(i=n+2;/[0-9a-fA-F]/.test(e[i]??``);)i++;else{for(;/[0-9]/.test(e[i]??``);)i++;if(e[i]===`.`)for(o=!0,i++;/[0-9]/.test(e[i]??``);)i++;if(e[i]===`e`||e[i]===`E`){let t=i+1;if((e[t]===`+`||e[t]===`-`)&&t++,/[0-9]/.test(e[t]??``))for(o=!0,i=t;/[0-9]/.test(e[i]??``);)i++}}let u=e.slice(n,i),d=``;for(;/[uUlLfF]/.test(e[i]??``);)d+=e[i++];if(/[A-Za-z0-9_]/.test(e[i]??``))throw new go(`invalid number "${e.slice(n,i+1)}"`,r,c);if(o||/[fF]/.test(d)){if(/[fF]/.test(d)&&!o&&!u.startsWith(`0x`))throw new go(`invalid suffix "${d}" on integer ${u}`,r,c);t.push({k:`float`,v:e.slice(n,i),num:parseFloat(u),suffix:d.toLowerCase(),line:r,col:c,start:l,end:i})}else{let a;if(u.startsWith(`0x`)||u.startsWith(`0X`))a=BigInt(u);else if(u.length>1&&u[0]===`0`){if(/[89]/.test(u))throw new go(`"${u}" is not a valid octal number – a leading 0 means octal, and octal has no digits 8 or 9`,r,c);a=BigInt(`0o`+u.slice(1))}else a=BigInt(u);t.push({k:`int`,v:e.slice(n,i),num:a,suffix:d.toLowerCase(),line:r,col:c,start:l,end:i})}n=i,a=!1;continue}if(s===`'`||s==="`"&&e.indexOf("`",n+1)>n&&e.indexOf("`",n+1)-n<=4||s===`‘`||s===`’`){let i=s===`'`?`'`:s==="`"?"[`'‘’]":"[‘’'`]",o=n+1,u;if(e[o]===`\\`){let[t,n]=yo(e,o+1,r);u=t,o+=1+n}else u=e.charCodeAt(o),u>255&&(u=63),o++;if(!new RegExp(i).test(e[o]??``))throw new go(`a character constant must contain exactly one character, e.g. 'a'`,r,c);o++;let d=u>127?u-256:u;t.push({k:`char`,v:e.slice(n,o),num:d,line:r,col:c,start:l,end:o}),n=o,a=!1;continue}if(s===`"`||s===`“`||s===`„`||s===`”`){let i=n+1,s=``;for(;i<o&&e[i]!==`"`&&e[i]!==`“`&&e[i]!==`”`;){if(e[i]===`
`)throw new go(`string is not closed (missing ")`,r,c);if(e[i]===`\\`){if(e[i+1]===`
`){i+=2;continue}let[t,n]=yo(e,i+1,r);s+=String.fromCharCode(t),i+=1+n}else s+=e[i],i++}if(i>=o)throw new go(`string is not closed (missing ")`,r,c);i++,t.push({k:`str`,v:e.slice(n,i),str:s,line:r,col:c,start:l,end:i}),n=i,a=!1;continue}let u=vo.find(t=>e.startsWith(t,n));if(!u)throw new go(`unexpected character "${s}"`,r,c);if(u===`#`&&!a)throw new go(`"#" is only allowed at the start of a line (preprocessor)`,r,c);t.push({k:`punct`,v:u,line:r,col:c,start:l,end:n+u.length}),n+=u.length,a=!1}return t.push({k:`eof`,v:`<end of file>`,line:r,col:1,start:o,end:o}),t}var xo={NULL:`((void*)0)`,EOF:`(-1)`,RAND_MAX:`32767`,INT_MAX:`2147483647`,INT_MIN:`(-2147483647-1)`,UINT_MAX:`4294967295u`,CHAR_MAX:`127`,CHAR_MIN:`(-128)`,SHRT_MAX:`32767`,SHRT_MIN:`(-32768)`,LONG_MAX:`9223372036854775807L`,LONG_MIN:`(-9223372036854775807L-1)`,EXIT_SUCCESS:`0`,EXIT_FAILURE:`1`,M_PI:`3.14159265358979323846`,stdin:`((void*)1)`,stdout:`((void*)2)`,M_E:`2.7182818284590452354`,true:`1`,false:`0`};function So(e){let t=bo(e),n=new Map,r=[];for(let[e,t]of Object.entries(xo))n.set(e,{params:null,body:bo(t).filter(e=>e.k!==`eof`&&e.v!==`
`)});let i=[],a=0;for(;a<t.length;){let o=t[a];if(o.k===`punct`&&o.v===`#`){let i=[];for(a++;a<t.length&&(t[a].k!==`punct`||t[a].v!==`
`)&&t[a].k!==`eof`;)i.push(t[a++]);let o=i[0];if(!o)continue;if(o.v===`include`){let t=e.slice(i[1]?.start??o.end,i[i.length-1]?.end??o.end).trim();r.push(t.replace(/[<>"]/g,``).trim())}else if(o.v===`define`){let e=i[1];if(!e||e.k!==`id`&&e.k!==`kw`)throw new go(`#define needs a name`,o.line);let t=null,r=2,a=i[2];if(a&&a.v===`(`&&a.start===e.end){t=[];let e=3;for(;e<i.length&&i[e].v!==`)`;)i[e].k===`id`&&t.push(i[e].v),e++;r=e+1}n.set(e.v,{params:t,body:i.slice(r)})}else if(o.v===`undef`)i[1]&&n.delete(i[1].v);else if(o.v!==`pragma`&&o.v!==`ifndef`&&o.v!==`ifdef`&&o.v!==`endif`&&o.v!==`if`&&o.v!==`else`)throw new go(`unknown preprocessor directive #${o.v}`,o.line)}else o.k===`punct`&&o.v===`
`||i.push(o),a++}return{tokens:Co(i,n,new Set),includes:r}}function Co(e,t,n){let r=[];for(let i=0;i<e.length;i++){let a=e[i],o=a.k===`id`||a.k===`kw`?t.get(a.v):void 0;if(!o||n.has(a.v)){r.push(a);continue}let s=e=>({...e,line:a.line,col:a.col,start:a.start,end:a.end,macro:a.macro??a.v});if(o.params===null){let e=new Set(n);e.add(a.v),r.push(...Co(o.body.map(s),t,e));continue}if(e[i+1]?.v!==`(`){r.push(a);continue}let c=[[]],l=0,u=i+2;for(;u<e.length;u++){let t=e[u];if(t.k===`eof`)throw new go(`macro ${a.v}(...) is not closed`,a.line);if(t.v===`(`&&l++,t.v===`)`){if(l===0)break;l--}t.v===`,`&&l===0?c.push([]):c[c.length-1].push(t)}let d=e[u];if(c.length===1&&c[0].length===0&&o.params.length===0&&(c.length=0),c.length!==o.params.length)throw new go(`macro ${a.v} expects ${o.params.length} argument(s) but got ${c.length}`,a.line);let f=[];for(let e of o.body){let t=e.k===`id`?o.params.indexOf(e.v):-1;t>=0?f.push(...c[t].map(e=>({...e,macro:a.v}))):f.push(s(e))}let p=new Set(n);p.add(a.v),r.push(...Co(f.map(e=>({...e,line:a.line,col:a.col,start:a.start,end:d.end})),t,p)),i=u}return r}var q={void:{k:`void`},char:{k:`int`,name:`char`,unsigned:!1},uchar:{k:`int`,name:`char`,unsigned:!0},short:{k:`int`,name:`short`,unsigned:!1},int:{k:`int`,name:`int`,unsigned:!1},uint:{k:`int`,name:`int`,unsigned:!0},long:{k:`int`,name:`long`,unsigned:!1},ulong:{k:`int`,name:`long`,unsigned:!0},llong:{k:`int`,name:`long long`,unsigned:!1},float:{k:`float`,name:`float`},double:{k:`float`,name:`double`},ldouble:{k:`float`,name:`long double`}},wo={char:1,short:2,int:4,long:8,"long long":8},To={float:4,double:8,"long double":16};function Eo(e){return{k:`ptr`,to:e}}function J(e){switch(e.k){case`void`:return 1;case`int`:return wo[e.name];case`float`:return To[e.name];case`ptr`:return 8;case`arr`:return e.n===null?0:e.n*J(e.of);case`struct`:return e.info.size;case`func`:return 1}}function Do(e){switch(e.k){case`arr`:return Do(e.of);case`struct`:return e.info.align;case`float`:return e.name===`long double`?16:J(e);case`void`:case`func`:return 1;default:return J(e)}}var Oo=e=>e.k===`int`,ko=e=>e.k===`float`,Ao=e=>e.k===`int`||e.k===`float`;function jo(e){return e.k===`int`?{char:1,short:2,int:3,long:4,"long long":5}[e.name]:0}function Mo(e){return e.k===`int`&&(e.name===`char`||e.name===`short`)?q.int:e}function No(e,t){if(e.k===`float`||t.k===`float`){let n=e=>e.k===`float`?{float:1,double:2,"long double":3}[e.name]:0;return n(e)>=n(t)?Po(e):Po(t)}let n=Mo(e),r=Mo(t);if(n.k!==`int`||r.k!==`int`)return q.int;let i=jo(n),a=jo(r);if(i===a)return n.unsigned||r.unsigned?{...Po(n),unsigned:!0}:Po(n);let o=i>a?n:r,s=i>a?r:n;return o.unsigned?Po(o):s.unsigned&&J(s)===J(o)?{...Po(o),unsigned:!0}:Po(o)}function Po(e){if(!e.const)return e;let t={...e};return delete t.const,t}function Y(e){return{...e,const:!0}}function Fo(e){return e.k===`arr`?Eo(e.of):e.k===`func`?Eo(e):e}function Io(e,t){if(e.k!==t.k)return!1;switch(e.k){case`int`:return t.k===`int`&&e.name===t.name&&e.unsigned===t.unsigned;case`float`:return t.k===`float`&&e.name===t.name;case`ptr`:return t.k===`ptr`&&Io(e.to,t.to);case`arr`:return t.k===`arr`&&e.n===t.n&&Io(e.of,t.of);case`struct`:return t.k===`struct`&&e.info===t.info;default:return!0}}function X(e,t=``){let n=e.const?`const `:``;switch(e.k){case`void`:return(n+`void `+t).trim();case`int`:return(n+(e.unsigned?`unsigned `:``)+e.name+` `+t).trim();case`float`:return(n+e.name+` `+t).trim();case`struct`:return(n+`struct `+e.info.tag+` `+t).trim();case`ptr`:{let n=e.const?` const`:``,r=e.to.k===`arr`||e.to.k===`func`,i=`*`+n+(t?(n?` `:``)+t:``);return X(Po((e.to.const,e.to)),r?`(`+i+`)`:i)}case`arr`:return X(e.of,t+`[`+(e.n??``)+`]`);case`func`:return X(e.ret,t+`(`+(e.params.length?e.params.map(e=>X(e)).join(`, `):`void`)+(e.variadic?`, ...`:``)+`)`)}}var Lo=4198400,Ro=4202496,zo=4210688,Bo=8388624,Vo=0xffff8000,Ho=0xffffcc80,Uo=class{regions;sp=Ho;heapTop=Bo;dataTop=zo;roTop=Ro;dirty=new Set([`rodata`,`data`,`heap`,`stack`]);last=new Map;constructor(e=12345){let t=(e,t,n,r=!1)=>({name:e,base:t,size:n,bytes:new Uint8Array(n),init:new Uint8Array(n),readonly:r});this.regions=[t(`rodata`,Ro,8192,!0),t(`data`,zo,16384),t(`heap`,Bo,262144),t(`stack`,Vo,19712)];let n=e>>>0,r=()=>(n=Math.imul(n,0x41c64e6d)+12345>>>0,n>>>16);for(let e of[this.region(`stack`),this.region(`heap`)])for(let t=0;t<e.size;t++){let n=r();e.bytes[t]=t%4==0?n&63:n%7==0?n&255:0}}region(e){return this.regions.find(t=>t.name===e)}find(e){for(let t of this.regions)if(e>=t.base&&e<t.base+t.size)return t}snapshot(){let e=[];for(let t of this.regions){let n=t.base,r=t.base;t.name===`stack`?(n=Math.max(Vo,this.sp-64),r=Ho):r=t.name===`heap`?this.heapTop:t.name===`data`?this.dataTop:this.roTop;let i=this.last.get(t.name);if(!this.dirty.has(t.name)&&i&&i.from===n&&i.from+i.bytes.length===r){e.push(i);continue}let a={name:t.name,from:n,bytes:t.bytes.slice(n-t.base,r-t.base),init:t.init.slice(n-t.base,r-t.base)};this.last.set(t.name,a),e.push(a)}return this.dirty.clear(),e}},Wo=class{snaps;constructor(e){this.snaps=e}loc(e,t){for(let n of this.snaps)if(e>=n.from&&e+t<=n.from+n.bytes.length)return{s:n,o:e-n.from};return null}bytes(e,t){let n=this.loc(e,t);return n?n.s.bytes.subarray(n.o,n.o+t):null}isInit(e,t){let n=this.loc(e,t);if(!n)return!1;for(let e=0;e<t;e++)if(!n.s.init[n.o+e])return!1;return!0}scalar(e,t){let n=J(t),r=this.bytes(e,n);return r?Go(r,t):null}cstring(e,t=256){let n=``;for(let r=0;r<t;r++){let t=this.bytes(e+r,1);if(!t)return null;if(t[0]===0)return n;n+=String.fromCharCode(t[0])}return n+`…`}};function Go(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength);if(t.k===`int`)switch(J(t)){case 1:return t.unsigned?n.getUint8(0):n.getInt8(0);case 2:return t.unsigned?n.getUint16(0,!0):n.getInt16(0,!0);case 4:return t.unsigned?n.getUint32(0,!0):n.getInt32(0,!0);default:return t.unsigned?n.getBigUint64(0,!0):n.getBigInt64(0,!0)}return t.k===`float`?t.name===`float`?n.getFloat32(0,!0):n.getFloat64(0,!0):t.k===`ptr`?Number(n.getBigUint64(0,!0)):0}function Ko(e,t){let n=J(e),r=new Uint8Array(n),i=new DataView(r.buffer);if(e.k===`int`)switch(n){case 1:i.setUint8(0,Number(t)&255);break;case 2:i.setUint16(0,Number(t)&65535,!0);break;case 4:i.setUint32(0,Number(t)>>>0,!0);break;default:i.setBigUint64(0,BigInt.asUintN(64,BigInt(t)),!0)}else e.k===`float`?e.name===`float`?i.setFloat32(0,Number(t),!0):i.setFloat64(0,Number(t),!0):e.k===`ptr`&&i.setBigUint64(0,BigInt(Number(t)>>>0),!0);return r}var Z=(e,t=8)=>`0x`+(e>>>0).toString(16).padStart(t,`0`),qo=new Set([`void`,`char`,`short`,`int`,`long`,`float`,`double`,`signed`,`unsigned`,`struct`,`union`,`enum`,`const`,`volatile`]),Jo=new Set([`auto`,`static`,`extern`,`register`,`typedef`]);function Yo(e){return new Xo(e).program()}var Xo=class e{toks;p=0;nid=1;src;includes;structs=new Map;typedefs=new Map;enums=new Map;warnings=[];constructor(e){let t=So(e);this.toks=t.tokens,this.includes=t.includes,this.src=e}get t(){return this.toks[this.p]}peek(e=1){return this.toks[Math.min(this.p+e,this.toks.length-1)]}is(e){let t=this.t;return(t.k===`punct`||t.k===`kw`)&&t.v===e}eat(e){return this.is(e)?(this.p++,!0):!1}expect(e,t){if(!this.is(e)){let n=this.toks[this.p-1],r=e===`;`?` – did you forget the ";" at the end of line ${n?.line??this.t.line}?`:``;throw new go(`expected "${e}"${t?` `+t:``} but found "${this.t.v}"${r}`,e===`;`&&n?n.line:this.t.line,this.t.col)}return this.toks[this.p++]}pos(e){let t=this.toks[this.p-1]??e;return{id:this.nid++,line:e.line,start:e.start,end:Math.max(t.end,e.end)}}err(e,t=this.t){throw new go(e,t.line,t.col)}isTypeStart(e=this.t){return e.k===`kw`&&(qo.has(e.v)||Jo.has(e.v))?!0:e.k===`id`&&this.typedefs.has(e.v)}program(){let e=new Map,t=new Map,n=[],r=[];for(;this.t.k!==`eof`;){if(this.eat(`;`))continue;let i=this.t,a;if(this.t.k===`id`&&!this.typedefs.has(this.t.v)&&this.peek().v===`(`)a={type:q.int,storage:`extern`,implicit:!0};else if(this.isTypeStart()||this.err(`unexpected "${this.t.v}" – expected a declaration or a function`),a=this.declSpecs(),this.eat(`;`))continue;let o=!0;for(;;){let s=this.declarator(!1),c=s.wrap(a.type);if(s.name||this.err(`a name is missing in this declaration`),c.k===`func`){if(o&&this.is(`{`)){let t=(s.params??[]).map(e=>({...e,type:Zo(e.type)}));t.some(e=>!e.name)&&this.err(`parameter name missing in definition of ${s.name}()`,s.tok);let n={...c,params:t.map(e=>e.type)},o=e.get(s.name);o&&this.err(`function ${s.name}() is defined twice (first in line ${o.line})`,s.tok);let l=this.block(),u={name:s.name,type:n,params:t,body:l,line:i.line,endLine:l.endLine,implicitInt:a.implicit,isStatic:a.storage===`static`};e.set(s.name,u),r.push({kind:`func`,name:s.name,line:i.line});break}t.set(s.name,c)}else if(a.storage===`typedef`)this.typedefs.set(s.name,c);else{let e={name:s.name,type:c,storage:a.storage,line:s.tok.line,pos:this.pos(s.tok)};this.eat(`=`)&&(e.init=this.initializer()),s.vla&&this.err(`global arrays need a constant size`,s.tok),e.type=Qo(e.type,e.init),e.pos=this.pos(s.tok),n.push(e),r.push({kind:`var`,name:s.name,line:s.tok.line})}if(o=!1,!this.eat(`,`)){this.expect(`;`);break}}}if(!e.has(`main`))throw new go(`there is no main() function – every C program starts in main() (Folie 96)`,this.t.line);return{funcs:e,protos:t,globals:n,order:r,includes:this.includes,src:this.src,warnings:this.warnings,nodeCount:this.nid}}declSpecs(){let e=`auto`,t=!1,n=null,r=0,i=null,a=null,o=this.t,s=!1;for(;;){let o=this.t;if(o.k===`kw`&&Jo.has(o.v))e=o.v,this.p++;else if(this.is(`const`)||this.is(`volatile`))o.v===`const`&&(t=!0),this.p++;else if(this.is(`unsigned`)||this.is(`signed`))n=o.v===`unsigned`,this.p++;else if(this.is(`long`))r++,this.p++;else if(this.is(`short`)||this.is(`int`)||this.is(`char`)||this.is(`float`)||this.is(`double`)||this.is(`void`))i&&i!==`int`&&o.v!==`int`&&this.err(`two types in one declaration: "${i}" and "${o.v}"`),i&&i!==`int`||(i=o.v),this.p++;else if(this.is(`struct`)||this.is(`union`))a=this.structSpec();else if(this.is(`enum`))this.enumSpec(),a=q.int;else if(o.k===`id`&&this.typedefs.has(o.v)&&!i&&!a&&n===null&&r===0)a=this.typedefs.get(o.v),this.p++;else break;s=!0}return s||this.err(`expected a type but found "${o.v}"`,o),a||=i===`char`?n?q.uchar:q.char:i===`short`?{k:`int`,name:`short`,unsigned:!!n}:i===`float`?q.float:i===`double`?r?q.ldouble:q.double:i===`void`?q.void:r>=2?{k:`int`,name:`long long`,unsigned:!!n}:r===1?{k:`int`,name:`long`,unsigned:!!n}:{k:`int`,name:`int`,unsigned:!!n},t&&(a=Y(a)),{type:a,storage:e,implicit:!1}}structSpec(){let e=this.t,t=e.v===`union`;this.p++;let n=``;this.t.k===`id`&&(n=this.t.v,this.p++),n||=`<anonym ${this.nid++}>`;let r=this.structs.get(n);if(r||(r={tag:n,fields:[],size:0,align:1,complete:!1},this.structs.set(n,r)),this.eat(`{`)){r.complete&&this.err(`struct ${n} is declared twice`,e);let i=[],a=0,o=1,s=0;for(;!this.eat(`}`);){let e=this.declSpecs();for(;;){let c=this.declarator(!1);c.name||this.err(`component name missing in struct`);let l=c.wrap(e.type);l.k===`struct`&&!l.info.complete&&this.err(l.info===r?`struct ${n} cannot contain itself – use a pointer: struct ${n} *${c.name}; (Folie 342)`:`struct ${l.info.tag} is not declared yet`,c.tok);let u=Do(l);if(o=Math.max(o,u),t?(i.push({name:c.name,type:l,offset:0}),s=Math.max(s,J(l))):(a=Math.ceil(a/u)*u,i.push({name:c.name,type:l,offset:a}),a+=J(l)),!this.eat(`,`)){this.expect(`;`,`after the struct component`);break}}}r.fields=i,r.align=o,r.size=Math.ceil((t?s:a)/o)*o||0,r.complete=!0}return{k:`struct`,info:r}}enumSpec(){if(this.p++,this.t.k===`id`&&this.p++,!this.eat(`{`))return;let e=0;for(;!this.eat(`}`);){let t=this.t;if(t.k!==`id`&&this.err(`enum constant name expected`),this.p++,this.eat(`=`)&&(e=Number(this.constEval(this.assignment()))),this.enums.set(t.v,e++),!this.eat(`,`)){this.expect(`}`);break}}}declarator(e){let t=this.t,n=[];for(;this.is(`*`);){this.p++;let e=!1;for(;this.is(`const`)||this.is(`volatile`);)this.t.v===`const`&&(e=!0),this.p++;n.push(e)}let r=null,i=null,a=this.t;this.is(`(`)&&(this.peek().v===`*`||this.peek().v===`(`&&e||this.peek().v===`[`)?(this.p++,i=this.declarator(e),this.expect(`)`),r=i.name,a=i.tok):this.t.k===`id`?(r=this.t.v,a=this.t,this.p++):!e&&this.t.k===`kw`?this.err(`"${this.t.v}" is a reserved keyword (Schlüsselwort) and cannot be used as a name (Folie 102)`):e||this.err(`expected a name but found "${this.t.v}"`);let o=[],s=null,c=null;for(;;)if(this.eat(`[`)){if(this.eat(`]`)){o.push({arr:null,expr:null});continue}let e=this.expr();this.expect(`]`);let n=this.tryConst(e);n===null?(o.push({arr:1,expr:e}),c??=[]):(n<=0n&&this.err(`array size must be at least 1`,t),o.push({arr:Number(n),expr:null}))}else if(this.is(`(`)){this.p++;let e=[],t=!1;if(this.is(`void`)&&this.peek().v===`)`)this.p++;else if(!this.is(`)`))for(;;){if(this.eat(`...`)){t=!0;break}let n=this.declSpecs(),r=this.declarator(!0);if(e.push({name:r.name,type:r.wrap(n.type)}),!this.eat(`,`))break}this.expect(`)`),o.push({params:e,variadic:t}),!s&&!i&&(s=e)}else break;return c&&=o.filter(e=>`arr`in e).map(e=>e.expr),{name:r,wrap:e=>{let t=e;for(let e of n)t=e?Y(Eo(t)):Eo(t);for(let e=o.length-1;e>=0;e--){let n=o[e];t=`params`in n?{k:`func`,ret:t,params:n.params.map(e=>Zo(e.type)),variadic:n.variadic}:{k:`arr`,of:t,n:n.arr}}return i?i.wrap(t):t},params:i?i.params:s,vla:i?.vla??c,tok:a}}initializer(){let e=this.t;if(this.eat(`{`)){let t=[];for(;!this.eat(`}`);)if(t.push(this.initializer()),!this.eat(`,`)){this.expect(`}`,`at the end of the initializer list`);break}return{...this.pos(e),k:`list`,items:t}}return this.assignment()}block(){let e=this.expect(`{`),t=[];for(;!this.is(`}`);)this.t.k===`eof`&&this.err(`the block opened in line ${e.line} with "{" is never closed with "}"`,e),t.push(this.stmt());let n=this.expect(`}`);return{...this.pos(e),k:`block`,body:t,endLine:n.line}}localDecl(){let e=this.t,t=this.declSpecs(),n=[];if(this.eat(`;`))return{...this.pos(e),k:`empty`};for(;;){let e=this.declarator(!1);e.name||this.err(`name missing in declaration`);let r=e.wrap(t.type);if(t.storage===`typedef`)this.typedefs.set(e.name,r);else if(r.k!==`func`){let i={name:e.name,type:r,storage:t.storage,line:e.tok.line,pos:this.pos(e.tok)};this.eat(`=`)&&(i.init=this.initializer()),r=Qo(r,i.init),i.type=r,e.vla&&(i.vla=e.vla),i.pos=this.pos(e.tok),n.push(i)}if(!this.eat(`,`)){this.expect(`;`);break}}return{...this.pos(e),k:`decl`,decls:n}}stmt(){let e=this.t;if(this.is(`{`))return this.block();if(this.isTypeStart()&&(e.k!==`id`||this.peek().v!==`:`))return this.localDecl();if(this.eat(`;`))return{...this.pos(e),k:`empty`};if(e.k===`kw`)switch(e.v){case`if`:{this.p++,this.expect(`(`,`after if`);let t=this.expr();this.expect(`)`,`after the if condition`),this.warnSemicolonBody(`if`);let n=this.stmt(),r;return this.eat(`else`)&&(r=this.stmt()),{...this.pos(e),k:`if`,c:t,then:n,else:r}}case`while`:{this.p++,this.expect(`(`,`after while`);let t=this.expr();this.expect(`)`,`after the while condition`),this.warnSemicolonBody(`while`);let n=this.stmt();return{...this.pos(e),k:`while`,c:t,body:n}}case`do`:{this.p++;let t=this.stmt(),n=this.expect(`while`,`after the do { ... } body`);this.expect(`(`);let r=this.expr();return this.expect(`)`),this.expect(`;`,`after do ... while(...)`),{...this.pos(e),k:`do`,body:t,c:r,condLine:n.line}}case`for`:{this.p++,this.expect(`(`,`after for`);let t;if(!this.eat(`;`)){if(this.isTypeStart())t=this.localDecl();else{let e=this.t,n=this.expr();this.expect(`;`,`after the for initialisation`),t={...this.pos(e),k:`expr`,e:n}}}let n=this.is(`;`)?void 0:this.expr();this.expect(`;`,`after the for condition`);let r=this.is(`)`)?void 0:this.expr();this.expect(`)`,`at the end of the for header`),this.warnSemicolonBody(`for`);let i=this.stmt();return{...this.pos(e),k:`for`,init:t,c:n,step:r,body:i}}case`switch`:{this.p++,this.expect(`(`);let t=this.expr();this.expect(`)`);let n=this.stmt();return{...this.pos(e),k:`switch`,e:t,body:n}}case`case`:{this.p++;let t=this.conditional(),n=this.tryConst(t);return n===null&&this.err(`case needs a constant (no variables, no comparisons – Folie 186)`,e),this.expect(`:`,`after the case constant`),{...this.pos(e),k:`case`,e:t,value:n}}case`default`:return this.p++,this.expect(`:`,`after default`),{...this.pos(e),k:`default`};case`break`:return this.p++,this.expect(`;`),{...this.pos(e),k:`break`};case`continue`:return this.p++,this.expect(`;`),{...this.pos(e),k:`continue`};case`return`:{this.p++;let t=this.is(`;`)?void 0:this.expr();return this.expect(`;`,`after return`),{...this.pos(e),k:`return`,e:t}}case`goto`:{this.p++;let t=this.t;return t.k!==`id`&&this.err(`goto needs a label name`),this.p++,this.expect(`;`),{...this.pos(e),k:`goto`,label:t.v}}case`else`:this.err(`"else" without a matching "if" – check the braces { } before it`)}if(e.k===`id`&&this.peek().v===`:`){this.p+=2;let t=this.is(`}`)?{...this.pos(e),k:`empty`}:this.stmt();return{...this.pos(e),k:`label`,name:e.v,s:t}}let t=this.expr();return this.expect(`;`),{...this.pos(e),k:`expr`,e:t}}warnSemicolonBody(e){this.is(`;`)&&this.warnings.push({line:this.t.line,msg:`";" directly after ${e}(...) – the body is empty! (one of the most common mistakes, Folie 202)`})}expr(){let e=this.t,t=this.assignment();for(;this.is(`,`);){this.p++;let n=this.assignment();t={...this.pos(e),k:`comma`,l:t,r:n}}return t}assignment(){let e=this.t,t=this.conditional();if(this.t.k===`punct`&&[`=`,`+=`,`-=`,`*=`,`/=`,`%=`,`<<=`,`>>=`,`&=`,`^=`,`|=`].includes(this.t.v)){let n=this.t.v;this.p++;let r=this.assignment();return{...this.pos(e),k:`assign`,op:n,l:t,r}}return t}conditional(){let e=this.t,t=this.binary(0);if(this.eat(`?`)){let n=this.expr();this.expect(`:`,`in the ?: operator`);let r=this.conditional();return{...this.pos(e),k:`cond`,c:t,a:n,b:r}}return t}static LEVELS=[[`||`],[`&&`],[`|`],[`^`],[`&`],[`==`,`!=`],[`<`,`>`,`<=`,`>=`],[`<<`,`>>`],[`+`,`-`],[`*`,`/`,`%`]];binary(t){if(t>=e.LEVELS.length)return this.castExpr();let n=this.t,r=this.binary(t+1);for(;this.t.k===`punct`&&e.LEVELS[t].includes(this.t.v);){let e=this.t.v;this.p++;let i=this.binary(t+1);r={...this.pos(n),k:`bin`,op:e,l:r,r:i}}return r}typeName(){let e=this.declSpecs(),t=this.declarator(!0);return t.name&&this.err(`unexpected name "${t.name}" in a type`),t.wrap(e.type)}castExpr(){let e=this.t;if(this.is(`(`)&&this.isTypeStart(this.peek())){this.p++;let t=this.typeName();this.expect(`)`,`after the cast type`);let n=this.castExpr();return{...this.pos(e),k:`cast`,t,e:n}}return this.unary()}unary(){let e=this.t;if(this.t.k===`punct`&&[`++`,`--`].includes(this.t.v)){let t=this.t.v;this.p++;let n=this.unary();return{...this.pos(e),k:`un`,op:`pre`+t,e:n}}if(this.t.k===`punct`&&[`-`,`+`,`!`,`~`,`*`,`&`].includes(this.t.v)){let t=this.t.v;this.p++;let n=this.castExpr();return{...this.pos(e),k:`un`,op:t,e:n}}if(this.is(`sizeof`)){if(this.p++,this.is(`(`)&&this.isTypeStart(this.peek())){this.p++;let t=this.typeName();return this.expect(`)`),{...this.pos(e),k:`sizeof`,t}}let t=this.unary();return{...this.pos(e),k:`sizeof`,e:t}}return this.postfix()}postfix(){let e=this.t,t=this.primary();for(;;)if(this.eat(`[`)){let n=this.expr();this.expect(`]`),t={...this.pos(e),k:`index`,a:t,i:n}}else if(this.is(`(`)){this.p++;let n=[];if(!this.is(`)`))for(;n.push(this.assignment()),this.eat(`,`););this.expect(`)`,`at the end of the argument list`),t={...this.pos(e),k:`call`,f:t,args:n}}else if(this.is(`.`)||this.is(`->`)){let n=this.t.v===`->`;this.p++;let r=this.t;r.k!==`id`&&this.err(`component name expected after "${n?`->`:`.`}"`),this.p++,t={...this.pos(e),k:`member`,e:t,name:r.v,arrow:n}}else if(this.is(`++`)||this.is(`--`)){let n=this.t.v;this.p++,t.k!==`id`&&t.k!==`index`&&t.k!==`member`&&(t.k!==`un`||t.op!==`*`)&&this.err(`${n} needs a variable – "(i+j)${n}" is not allowed (Folie 155)`,e),t={...this.pos(e),k:`post`,op:n,e:t}}else break;return t}primary(){let e=this.t;switch(e.k){case`int`:{this.p++;let t=e.num,n=e.suffix??``,r=n.includes(`u`),i=(n.match(/l/g)??[]).length,a=/^0/.test(e.v)&&e.v.length>1,o;o=i>=1?{k:`int`,name:i===2?`long long`:`long`,unsigned:r}:r?t<=4294967295n?q.uint:q.ulong:t<=2147483647n?q.int:a&&t<=4294967295n?q.uint:q.long;let s=o.k===`int`&&(o.name===`long`||o.name===`long long`)?BigInt.asIntN(64,t):Number(t);return{...this.pos(e),k:`num`,v:s,t:o}}case`float`:return this.p++,{...this.pos(e),k:`num`,v:e.num,t:e.suffix?.includes(`f`)?q.float:q.double};case`char`:return this.p++,{...this.pos(e),k:`num`,v:e.num,t:q.int};case`str`:{this.p++;let t=e.str;for(;this.t.k===`str`;)t+=this.t.str,this.p++;return{...this.pos(e),k:`str`,v:t}}case`id`:return this.p++,this.enums.has(e.v)?{...this.pos(e),k:`num`,v:this.enums.get(e.v),t:q.int}:{...this.pos(e),k:`id`,name:e.v};case`punct`:if(e.v===`(`){this.p++;let t=this.expr();return this.expect(`)`,`(closing parenthesis)`),{...t,start:e.start,end:this.toks[this.p-1].end}}break;case`eof`:this.err(`the program ends unexpectedly – is a } or ; missing?`)}this.err(`unexpected "${e.v}" in an expression`)}tryConst(e){try{return this.constEval(e)}catch{return null}}constEval(e){switch(e.k){case`num`:if(typeof e.v==`number`&&!Number.isInteger(e.v))throw Error(`float`);return BigInt(e.v);case`un`:{let t=this.constEval(e.e);if(e.op===`-`)return-t;if(e.op===`+`)return t;if(e.op===`~`)return~t;if(e.op===`!`)return t?0n:1n;throw Error(`not const`)}case`bin`:{let t=this.constEval(e.l),n=this.constEval(e.r);switch(e.op){case`+`:return t+n;case`-`:return t-n;case`*`:return t*n;case`/`:if(!n)throw Error(`div0`);return t/n;case`%`:if(!n)throw Error(`div0`);return t%n;case`<<`:return t<<n;case`>>`:return t>>n;case`&`:return t&n;case`|`:return t|n;case`^`:return t^n;case`==`:return t===n?1n:0n;case`!=`:return t===n?0n:1n;case`<`:return t<n?1n:0n;case`>`:return t>n?1n:0n;case`<=`:return t<=n?1n:0n;case`>=`:return t>=n?1n:0n;case`&&`:return t&&n?1n:0n;case`||`:return t||n?1n:0n}throw Error(`not const`)}case`cond`:return this.constEval(e.c)?this.constEval(e.a):this.constEval(e.b);case`cast`:return this.constEval(e.e);case`sizeof`:if(e.t)return BigInt(J(e.t));throw Error(`not const`)}throw Error(`not const`)}};function Zo(e){return e.k===`arr`?Eo(e.of):e.k===`func`?Eo(e):e}function Qo(e,t){if(e.k!==`arr`||e.n!==null||!t)return e;if(t.k===`str`)return{...e,n:t.v.length+1};if(t.k===`list`){let n=e.of;if(n.k===`arr`&&t.items.length&&t.items.every(e=>e.k!==`list`)){let r=$o(n);return{...e,n:Math.ceil(t.items.length/r)}}return{...e,n:t.items.length}}return e}function $o(e){return e.k===`arr`?(e.n??1)*$o(e.of):1}var Q=class extends Error{line;constructor(e,t){super(e),this.line=t}},es=class extends Error{},ts=class extends Error{},ns=class extends Error{code;constructor(e){super(`exit`),this.code=e}},rs={printf:q.int,scanf:q.int,sprintf:q.int,sscanf:q.int,putchar:q.int,getchar:q.int,puts:q.int,gets:Eo(q.char),fgets:Eo(q.char),strlen:q.ulong,strcpy:Eo(q.char),strncpy:Eo(q.char),strcat:Eo(q.char),strcmp:q.int,strncmp:q.int,strchr:Eo(q.char),memset:Eo(q.void),memcpy:Eo(q.void),malloc:Eo(q.void),calloc:Eo(q.void),realloc:Eo(q.void),free:q.void,exit:q.void,abs:q.int,labs:q.long,sqrt:q.double,pow:q.double,fabs:q.double,sin:q.double,cos:q.double,tan:q.double,atan:q.double,atan2:q.double,exp:q.double,log:q.double,log10:q.double,floor:q.double,ceil:q.double,fmod:q.double,round:q.double,rand:q.int,srand:q.void,time:q.long,isupper:q.int,islower:q.int,isdigit:q.int,isalpha:q.int,isalnum:q.int,isspace:q.int,toupper:q.int,tolower:q.int,atoi:q.int,atof:q.double,fflush:q.int,getch:q.int,system:q.int},is=new Set(Object.keys(rs));function as(e){return e.replace(/\\/g,`\\\\`).replace(/\n/g,`\\n`).replace(/\t/g,`\\t`).replace(/"/g,`\\"`)}function os(e,t){if(t.k===`float`){let n=Number(e);if(!isFinite(n))return isNaN(n)?`nan`:n>0?`inf`:`-inf`;if(n===0)return`0.0`;let r=t.name===`float`?Number(n.toPrecision(7)):Number(n.toPrecision(15)),i=String(r);return!i.includes(`.`)&&!i.includes(`e`)&&(i+=`.0`),i}if(t.k===`ptr`)return Number(e)===0?`NULL`:Z(Number(e));if(t.k===`int`&&t.name===`char`){let t=Number(e);return`${t}${t>=32&&t<127?` '${String.fromCharCode(t)}'`:t===10?` '\\n'`:t===0?` '\\0'`:``}`}return String(e)}var ss=class{prog;mem=new Uo;steps=[];out=``;input;inPos=0;eof;maxSteps;light;stepCount=0;frames=[];globals=new Map;statics=new Map;heap=[];heapId=1;strings=new Map;stringList=[];funcAddr=new Map;addrFunc=new Map;evals=[];warns=[];notes=[];writes=[];reads=[];curLine=0;rand=1;warnedOnce=new Set;constructor(e,t){this.prog=e,this.input=t.input??``,this.eof=!!t.eof,this.maxSteps=t.maxSteps??8e3,this.light=!!t.light;let n=0;for(let t of[...e.funcs.keys(),...is]){let e=Lo+n++*64;this.funcAddr.set(t,e),this.addrFunc.set(e,t)}}rec(e,t,n,r,i){if(this.stepCount>=this.maxSteps)throw new ts;if(this.stepCount++,this.light){this.evals=[],this.warns=[],this.notes=[],this.writes=[],this.reads=[];return}let a=this.frames.map((e,t)=>{let n=[],r=new Map;for(let t=e.scopes.length-1;t>=0;t--)for(let i of e.scopes[t].values()){let e={...i};r.has(i.name)?e.hidden=!0:r.set(i.name,e),n.push(e)}n.sort((e,t)=>e.depth-t.depth||t.addr-e.addr);let i=t+1<this.frames.length?this.frames[t+1].top:this.mem.sp;return{fn:e.fn.name,line:e.line,vars:n,depth:t,ret:e.ret,top:e.top,bottom:i}}),o=this.frames[this.frames.length-1],s=new Set;if(o)for(let e of o.scopes)for(let t of e.keys())s.add(t);let c=[...this.globals.values()].map(e=>s.has(e.name)?{...e,hidden:!0}:e);for(let e of this.statics.values())c.push(e);this.steps.push({line:t,node:n,fn:o?.fn.name??``,kind:e,desc:r,branch:i,evals:this.evals,warn:this.warns,mem:this.mem.snapshot(),frames:a,globals:c,heap:this.heap.map(e=>({...e})),strings:this.stringList.slice(),out:this.out.length,writes:this.writes,reads:this.reads,sp:this.mem.sp,funcAddrs:[...this.funcAddr.entries()].filter(([e])=>this.prog.funcs.has(e)).map(([e,t])=>({name:e,addr:t}))}),this.evals=[],this.warns=[],this.notes=[],this.writes=[],this.reads=[]}warn(e,t){if(t){if(this.warnedOnce.has(t))return;this.warnedOnce.add(t)}this.warns.includes(e)||this.warns.push(e)}src(e){return this.prog.src.slice(e.start,e.end).replace(/\s+/g,` `).trim()}ev(e,t,n){this.evals.length<60&&this.evals.push({src:this.src(e),val:t,bits:n})}fmt(e){if(e.t.k===`struct`)return`{struct ${e.t.info.tag}}`;if(e.t.k===`ptr`){let t=Number(e.v);if(t===0)return`NULL`;let n=this.nameOf(t,e.t.to);return n?`${Z(t)} (= ${n})`:Z(t)}return os(e.v,e.t)}nameOf(e,t){let n=this.addrFunc.get(e);if(n)return`function ${n}`;let r=[...this.globals.values(),...this.statics.values()];for(let e of this.frames)for(let t of e.scopes)r.push(...t.values());for(let n of r){let r=J(n.type);if(e>=n.addr&&e<n.addr+Math.max(r,1))return`&`+this.pathIn(n.name,n.type,e-n.addr,t);if(e===n.addr+r&&n.type.k===`arr`)return`&${n.name}[${n.type.n}] (one past the end)`}for(let n of this.heap)if(e>=n.addr&&e<n.addr+Math.max(n.size,1)){let r=n.elem??t,i=e-n.addr,a=`heap block #${n.id}${n.freed?` (freed!)`:``}`;return r&&r.k!==`void`&&J(r)>0&&i%J(r)===0?`${a}[${i/J(r)}]`:i?`${a} + ${i} bytes`:a}for(let t of this.stringList)if(e>=t.addr&&e<=t.addr+t.len)return`string literal${e>t.addr?` + `+(e-t.addr):``}`;return null}pathIn(e,t,n,r){if(n===0&&(!r||Io(Po(r),Po(t))||t.k===`int`||t.k===`float`||t.k===`ptr`))return e;if(t.k===`arr`){let i=J(t.of),a=Math.floor(n/i);return this.pathIn(`${e}[${a}]`,t.of,n-a*i,r)}if(t.k===`struct`){for(let i of t.info.fields)if(n>=i.offset&&n<i.offset+J(i.type))return this.pathIn(`${e}.${i.name}`,i.type,n-i.offset,r)}return n?`${e} + ${n} bytes`:e}check(e,t,n,r){if(e>=0&&e<4096)throw new Q(`Segmentation fault: ${r} uses address ${Z(e)}${e===0?` – that is a NULL pointer`:` (near NULL)`}. A pointer must point to a real variable before you use * or -> on it.`,this.curLine);let i=this.mem.find(e);if(!i||e+t>i.base+i.size)throw e>=4198400&&e<4202496?new Q(`${r}: ${Z(e)} is the address of a function, not of data.`,this.curLine):new Q(`Segmentation fault: ${r} uses address ${Z(e)}, which does not belong to the program. Typical cause: an uninitialised pointer (it contains random garbage) – e.g. "int *pt; *pt = 5;" (Übung 24).`,this.curLine);if(n&&i.readonly)throw new Q(`${r}: you are writing into a string literal (read-only memory). Use a char array instead: char s[] = "…";`,this.curLine);if(i.name===`stack`&&e<this.mem.sp&&this.warn(`${r}: ${Z(e)} belongs to a function that has already returned (dangling pointer) – the value there is no longer valid.`,`dangling`+e),i.name===`heap`){let n=this.heap.find(t=>e>=t.addr&&e<t.addr+Math.max(t.size,1));n?n.freed?this.warn(`${r}: heap block #${n.id} was already freed with free() – "use after free" (Folie 329: the value is meaningless).`,`uaf`+e):e+t>n.addr+n.size&&this.warn(`${r}: access runs past the end of heap block #${n.id} (${n.size} bytes).`,`heapend`+e):this.warn(`${r}: ${Z(e)} is outside every block you got from malloc/calloc – heap overflow!`,`heapout`+e)}}readBytes(e,t,n){this.check(e,t,!1,n);let r=this.mem.find(e),i=e-r.base;return this.reads.push([e,t]),r.bytes.slice(i,i+t)}isInit(e,t){let n=this.mem.find(e);if(!n)return!0;let r=e-n.base;for(let e=0;e<t;e++)if(!n.init[r+e])return!1;return!0}writeBytes(e,t,n){this.check(e,t.length,!0,n);let r=this.mem.find(e),i=e-r.base;r.bytes.set(t,i),r.init.fill(1,i,i+t.length),this.mem.dirty.add(r.name),this.writes.push([e,t.length])}load(e){let t=e.t;if(t.k===`arr`)return{t:Eo(t.of),v:e.addr};if(t.k===`func`)return{t:Eo(t),v:e.addr};if(t.k===`void`)throw new Q(`cannot read a value of type void (${e.name})`,this.curLine);let n=J(t),r=this.readBytes(e.addr,n,`reading ${e.name}`);return this.isInit(e.addr,n)||this.warn(`${e.name} is read but was never given a value – it contains random leftover bits ("garbage"). Initialise it first (local variables are not set to 0 automatically, Folie 249).`,`uninit`+e.addr+e.name),t.k===`struct`?{t,v:0,bytes:r}:{t:Po(t),v:Go(r,t)}}store(e,t){if(e.t.k===`arr`)throw new Q(`${e.name} is an array: an array name is a constant address and cannot be assigned (Folie 281). Copy element by element or use strcpy().`,this.curLine);if(e.t.k===`struct`){if(t.t.k!==`struct`||t.t.info!==e.t.info)throw new Q(`cannot assign ${X(t.t)} to struct ${e.t.info.tag}`,this.curLine);this.writeBytes(e.addr,t.bytes,`writing ${e.name}`);return}let n=this.convert(t,e.t,e.name);this.writeBytes(e.addr,Ko(e.t,n.v),`writing ${e.name}`)}normInt(e,t){let n=J(e),r=e.k===`int`&&e.unsigned,i=typeof t==`bigint`?t:BigInt(Math.trunc(t));if(n===8)return r?BigInt.asUintN(64,i):BigInt.asIntN(64,i);let a=r?BigInt.asUintN(n*8,i):BigInt.asIntN(n*8,i);return Number(a)}convert(e,t,n=`value`){let r=Po(t);if(r.k===`void`)return{t:r,v:0};if(r.k===`struct`)return e;if(r.k===`int`){if(e.t.k===`float`){let t=Number(e.v);return isFinite(t)?{t:r,v:this.normInt(r,Math.trunc(t))}:(this.warn(`${n}: converting ${t} to an integer is undefined behaviour`),{t:r,v:this.normInt(r,0)})}if(e.t.k===`struct`)throw new Q(`cannot convert a struct to ${X(r)}`,this.curLine);return{t:r,v:this.normInt(r,e.v)}}if(r.k===`float`){if(e.t.k===`struct`||e.t.k===`ptr`)throw new Q(`cannot convert ${X(e.t)} to ${X(r)}`,this.curLine);let t=Number(e.v);return{t:r,v:r.name===`float`?Math.fround(t):t}}if(r.k===`ptr`){if(e.t.k===`float`)throw new Q(`cannot convert a floating-point number to a pointer`,this.curLine);let t=Number(typeof e.v==`bigint`?BigInt.asUintN(64,e.v):e.v),n=this.heap.find(e=>e.addr===t&&!e.freed);return n&&r.to.k!==`void`&&(n.elem=Po(r.to)),{t:r,v:t}}return{t:r,v:e.v}}truthy(e){if(e.t.k===`struct`)throw new Q(`a struct cannot be used as a condition`,this.curLine);return typeof e.v==`bigint`?e.v!==0n:e.v!==0}intVal(e){return{t:q.int,v:e}}arith(e,t,n,r){if(t.t.k===`ptr`||n.t.k===`ptr`){if(e===`+`||e===`-`){if(t.t.k===`ptr`&&n.t.k===`ptr`){if(e===`+`)throw new Q(`two pointers cannot be added (only subtracted)`,this.curLine);let i=Math.max(1,J(t.t.to)),a={t:q.long,v:BigInt(Math.trunc((Number(t.v)-Number(n.v))/i))};return this.ev(r,`(${Z(Number(t.v))} − ${Z(Number(n.v))}) / sizeof(${X(t.t.to)}) = ${a.v} elements`),a}let[i,a]=t.t.k===`ptr`?[t,n]:[n,t];if(e===`-`&&n.t.k===`ptr`)throw new Q(`integer − pointer is not allowed`,this.curLine);if(!Oo(a.t))throw new Q(`only integers can be added to a pointer`,this.curLine);let o=i.t,s=o.to.k===`void`?1:J(o.to),c=Number(a.v)*(e===`-`?-1:1),l={t:o,v:Number(i.v)+c*s>>>0};return this.ev(r,`${Z(Number(i.v))} ${c<0?`−`:`+`} ${Math.abs(c)}·${s} bytes (sizeof ${X(o.to)}) = ${this.fmt(l)}`),l}if([`==`,`!=`,`<`,`>`,`<=`,`>=`].includes(e)){let i=us(e,Number(t.v),Number(n.v)),a=this.intVal(+!!i);return this.ev(r,`${this.fmt(t)} ${e} ${this.fmt(n)} → ${i?`true (1)`:`false (0)`}`),a}throw new Q(`operator ${e} is not allowed on pointers`,this.curLine)}if(t.t.k===`struct`||n.t.k===`struct`)throw new Q(`operator ${e} cannot be used with a struct`,this.curLine);let i=e===`<<`||e===`>>`,a=i?Mo(t.t):No(t.t,n.t);if([`%`,`<<`,`>>`,`&`,`|`,`^`].includes(e)&&(ko(t.t)||ko(n.t)))throw new Q(`operator ${e} only works with integers (int, char, long …), not with float/double${e===`%`?` – use fmod() for floating-point remainders`:``}`,this.curLine);if([`==`,`!=`,`<`,`>`,`<=`,`>=`].includes(e)){let i=this.convert(t,a).v,o=this.convert(n,a).v,s=typeof i==`bigint`||typeof o==`bigint`?us(e,BigInt(i),BigInt(o)):us(e,i,o);return a.k===`int`&&a.unsigned&&(Number(t.v)<0&&!(t.t.k===`int`&&t.t.unsigned)||Number(n.v)<0&&!(n.t.k===`int`&&n.t.unsigned))&&this.warn(`comparison mixes signed and unsigned: the negative value is converted to a huge unsigned number`,`sgn`+r.id),this.ev(r,`${this.fmt(t)} ${e} ${this.fmt(n)} → ${s?`true (1)`:`false (0)`}`),this.intVal(+!!s)}if(a.k===`float`){let i=Number(t.v),o=Number(n.v),s;switch(e){case`+`:s=i+o;break;case`-`:s=i-o;break;case`*`:s=i*o;break;case`/`:o===0&&this.warn(`floating-point division by 0 gives inf or nan`,`fdiv`+r.id),s=i/o;break;default:throw new Q(`operator ${e} is not defined for floating-point numbers`,this.curLine)}let c={t:a,v:a.name===`float`?Math.fround(s):s};return this.ev(r,`${this.fmt(t)} ${e} ${this.fmt(n)} = ${this.fmt(c)}`),c}let o=BigInt(this.convert(t,a).v),s=BigInt(i?this.convert(n,Mo(n.t)).v:this.convert(n,a).v),c=J(a)*8,l;switch(e){case`+`:l=o+s;break;case`-`:l=o-s;break;case`*`:l=o*s;break;case`/`:case`%`:if(s===0n)throw new Q(`division by zero (${this.src(r)}) – the program crashes`,this.curLine);l=e===`/`?o/s:o%s;break;case`&`:l=o&s;break;case`|`:l=o|s;break;case`^`:l=o^s;break;case`<<`:case`>>`:(s<0n||s>=BigInt(c))&&this.warn(`shifting a ${c}-bit value by ${s} is undefined behaviour (only 0 … ${c-1} is allowed)`,`shift`+r.id),l=e===`<<`?o<<(s&BigInt(c-1)):o>>(s&BigInt(c-1));break;default:throw new Q(`unknown operator ${e}`,this.curLine)}let u=this.normInt(a,l);BigInt(u)!==l&&[`+`,`-`,`*`,`<<`].includes(e)&&this.warn(`overflow: the exact result ${l} does not fit into ${X(a)} (${c} bits) – it wraps around to ${u} (modulo arithmetic${a.k===`int`&&!a.unsigned?`; for signed types this is officially undefined`:``})`,`ovf`+r.id);let d={t:a,v:u};if([`&`,`|`,`^`,`<<`,`>>`].includes(e)){let i=Math.min(c,Math.max(8,ls([o,s,BigInt(u)])));this.ev(r,`${this.fmt(t)} ${e} ${this.fmt(n)} = ${this.fmt(d)}`,{op:e,a:o,b:s,r:BigInt(u),width:i})}else e===`/`&&a.k===`int`?this.ev(r,`${o} / ${s} = ${u}${o%s===0n?``:` (integer division: the remainder is cut off!)`}`):e===`%`?this.ev(r,`${o} % ${s} = ${u} (remainder: ${o} = ${o/s}·${s} + ${u})`):this.ev(r,`${this.fmt(t)} ${e} ${this.fmt(n)} = ${this.fmt(d)}`);return d}lookup(e){let t=this.frames[this.frames.length-1];if(t)for(let n=t.scopes.length-1;n>=0;n--){let r=t.scopes[n].get(e);if(r)return r}return this.globals.get(e)}allocStack(e,t){let n=Math.max(1,J(e)),r=Math.max(1,Math.min(16,Do(e))),i=this.mem.sp-n;if(i=Math.floor(i/r)*r,i<0xffff8040)throw new Q(`stack overflow while creating ${t} – too many nested calls (endless recursion?) or a huge local array`,this.curLine);this.mem.sp=i;let a=this.mem.region(`stack`);return a.init.fill(0,i-a.base,i-a.base+n),this.mem.dirty.add(`stack`),i}allocData(e){let t=Math.max(1,Do(e)),n=Math.ceil(this.mem.dataTop/t)*t,r=Math.max(1,J(e));this.mem.dataTop=n+r;let i=this.mem.region(`data`);return i.bytes.fill(0,n-i.base,n-i.base+r),i.init.fill(1,n-i.base,n-i.base+r),this.mem.dirty.add(`data`),n}stringLit(e){let t=this.strings.get(e);if(t!==void 0)return t;let n=this.mem.region(`rodata`),r=this.mem.roTop;for(let t=0;t<e.length;t++)n.bytes[r-n.base+t]=e.charCodeAt(t)&255;return n.bytes[r-n.base+e.length]=0,n.init.fill(1,r-n.base,r-n.base+e.length+1),this.mem.roTop=r+e.length+1,this.mem.dirty.add(`rodata`),this.strings.set(e,r),this.stringList.push({addr:r,len:e.length}),r}initObject(e,t,n,r){if(n.k===`list`){let i=n.items;if(t.k!==`arr`&&t.k!==`struct`){if(i.length===0)throw new Q(`empty initializer for ${r}`,this.curLine);this.initObject(e,t,i[0],r);return}if(this.zero(e,J(t)),this.fill(e,t,i,0,r,!0)<i.length)throw new Q(`too many initial values for ${r} (Folie 121: "Eine Initialisierung mit zu vielen Werten führt zu einem Fehler")`,this.curLine);return}if(n.k===`str`&&t.k===`arr`&&t.of.k===`int`&&t.of.name===`char`){let i=t.n??n.v.length+1;if(n.v.length>i)throw new Q(`the string "${as(n.v)}" (${n.v.length} characters + \\0) does not fit into ${r}[${i}]`,this.curLine);n.v.length===i&&this.warn(`${r}[${i}] has no room for the terminating '\\0' – it is not a valid string`);let a=new Uint8Array(i);for(let e=0;e<n.v.length;e++)a[e]=n.v.charCodeAt(e)&255;this.writeBytes(e,a,`initialising ${r}`);return}if(t.k===`arr`)throw new Q(`an array (${r}) must be initialised with { … } (Folie 121)`,this.curLine);let i=this.eval(n);this.store({t,addr:e,name:r},i)}zero(e,t){this.writeBytes(e,new Uint8Array(t),`initialising`)}fill(e,t,n,r,i,a){if(t.k===`arr`){let a=t.n??0;for(let o=0;o<a&&r<n.length;o++){let a=n[r],s=e+o*J(t.of);(t.of.k===`arr`||t.of.k===`struct`)&&a.k!==`list`&&(a.k!==`str`||t.of.k!==`arr`)?r=this.fill(s,t.of,n,r,`${i}[${o}]`,!1):(this.initObject(s,t.of,a,`${i}[${o}]`),r++)}return r}if(t.k===`struct`){for(let a of t.info.fields){if(r>=n.length)break;let t=n[r],o=e+a.offset;(a.type.k===`arr`||a.type.k===`struct`)&&t.k!==`list`&&(t.k!==`str`||a.type.k!==`arr`)?r=this.fill(o,a.type,n,r,`${i}.${a.name}`,!1):(this.initObject(o,a.type,t,`${i}.${a.name}`),r++)}return r}return a&&n.length,this.initObject(e,t,n[r],i),r+1}start(){this.curLine=1;for(let e of this.prog.globals){if(e.storage===`extern`&&!e.init&&this.globals.has(e.name))continue;if(e.type.k===`arr`&&e.type.n===null)throw new Q(`size of array ${e.name} is unknown`,e.line);let t=this.allocData(e.type),n={name:e.name,addr:t,type:e.type,line:e.line,kind:`global`,fn:``,key:`g:`+e.name,depth:0};this.globals.set(e.name,n),e.init&&(this.curLine=e.line,this.initObject(t,e.type,e.init,e.name))}for(let e of this.prog.funcs.values())ds(e.body,t=>{if(t.k===`decl`)for(let n of t.decls){if(n.storage!==`static`)continue;let t=this.allocData(n.type),r={name:n.name,addr:t,type:n.type,line:n.line,kind:`static`,fn:e.name,key:`s:${e.name}:${n.name}:${n.pos.id}`,depth:1};this.statics.set(n.pos.id,r),n.init&&(this.curLine=n.line,this.initObject(t,n.type,n.init,n.name))}});let e=this.prog.funcs.get(`main`);this.rec(`start`,e.line,e.body.id,this.globals.size?`Program starts. Global variables are created first (they are set to 0 automatically) – then main() is called.`:`Program starts: the operating system calls main() (Folie 96).`);let t=this.call(e,[],e.line),n=0;return t&&t.t.k===`int`&&(n=Number(t.v)),n}call(e,t,n){if(this.frames.length>400)throw new Q(`too many nested calls (${this.frames.length}) – endless recursion? Every recursion needs a base case (Folie 242)`,n);let r={fn:e,scopes:[new Map],line:e.line,top:this.mem.sp};this.frames.push(r),this.curLine=e.line;let i=[];if(e.params.forEach((n,a)=>{let o=this.allocStack(n.type,n.name),s={name:n.name,addr:o,type:n.type,line:e.line,kind:`param`,fn:e.name,key:`p:${e.name}:${this.frames.length}:${n.name}`,depth:0};r.scopes[0].set(n.name,s);let c=t[a];if(c){let e=c.t.k===`struct`?c:this.convert(c,n.type,n.name);this.store({t:n.type,addr:o,name:n.name},e),i.push(`${n.name} = ${this.fmt(e.t.k===`struct`?e:{t:Po(n.type),v:e.v})}`)}}),e.name===`main`)this.rec(`call`,e.line,e.body.id,`main() starts – this is where every C program begins.`);else{let t=e.params.some(e=>e.type.k===`ptr`);this.rec(`call`,e.line,e.body.id,`Call ${e.name}(): a new stack frame is created${i.length?` and the arguments are COPIED into the parameters: ${i.join(`, `)}`:``}. ${t?`Pointer parameters receive addresses – through them the function can change the caller's variables (call by reference, Folie 285).`:i.length?`Changing the parameters here does not change the caller's variables (call by value, Folie 238).`:``}`)}r.scopes.push(new Map);let a=this.execBlockBody(e.body.body,e.body,!1);if(a&&a.k===`goto`)throw new Q(`label ${a.label} not found in ${e.name}()`,this.curLine);let o;a&&a.k===`return`&&a.v&&(o=a.v),!o&&e.type.ret.k!==`void`&&(e.name===`main`?o=this.intVal(0):this.warn(`${e.name}() reached the end without return – its result is undefined (Folie 229)`)),r.ret=o?this.fmt(o):void 0,this.curLine=e.endLine;let s=this.frames[this.frames.length-2];return e.name===`main`?this.rec(`return`,e.endLine,e.body.id,`main() is finished and returns ${o?this.fmt(o):`0`} to the operating system (0 = "everything went well", Folie 97).`):this.rec(`return`,e.endLine,e.body.id,`${e.name}() returns${o?` `+this.fmt(o):``} → back to ${s?.fn.name??`?`}() (line ${n}). Its stack frame – all its local variables and parameters – is destroyed.`),this.frames.pop(),this.mem.sp=r.top,s&&(this.curLine=s.line),o}callValue(e,t,n){let r=Number(e.v),i=this.addrFunc.get(r);if(!i)throw new Q(`call through a pointer that does not point to a function (${Z(r)})`,this.curLine);return this.callNamed(i,t,n)}callNamed(e,t,n){let r=this.prog.funcs.get(e);if(r){if(t.length!==r.params.length&&r.params.length+t.length>0){let n=this.prog.protos.get(e);if(!n||!n.variadic)throw new Q(`${e}() expects ${r.params.length} argument(s) but gets ${t.length}`,this.curLine)}let i=t.map(e=>this.eval(e)),a=this.curLine,o=this.frames[this.frames.length-1],s=this.call(r,i,a);o&&(o.line=a),this.curLine=a;let c=s??{t:q.void,v:0};return r.type.ret.k!==`void`&&this.ev(n,`${e}(…) returned ${this.fmt(c)}`),c}if(is.has(e))return this.builtin(e,t,n);throw new Q(`function ${e}() is not defined`,this.curLine)}execBlockBody(e,t,n=!0){let r=this.frames[this.frames.length-1];n&&r.scopes.push(new Map);let i=this.mem.sp;try{let t=0;for(;t<e.length;){let n=this.exec(e[t]);if(n){if(n.k===`goto`){let r=e.findIndex(e=>e.k===`label`&&e.name===n.label);if(r>=0){t=r;continue}}return n}t++}return}finally{n&&(r.scopes.pop(),this.mem.sp=i)}}setLine(e){this.curLine=e;let t=this.frames[this.frames.length-1];t&&(t.line=e)}exec(e){switch(this.setLine(e.line),e.k){case`block`:return this.execBlockBody(e.body,e);case`empty`:return;case`decl`:for(let t of e.decls)this.declare(t);return;case`expr`:{let t=this.eval(e.e);this.rec(`stmt`,e.line,e.id,this.describeExpr(e.e,t));return}case`if`:{let t=this.truthy(this.eval(e.c));return this.rec(`cond`,e.line,e.id,`if (${this.src(e.c)}) is ${t?`TRUE (≠ 0) → the if branch runs`:e.else?`FALSE (= 0) → the else branch runs`:`FALSE (= 0) → the if branch is skipped`}`,t),t?this.exec(e.then):e.else?this.exec(e.else):void 0}case`while`:{let t=0;for(;;){this.setLine(e.line);let n=this.truthy(this.eval(e.c));if(this.rec(`cond`,e.line,e.id,`while (${this.src(e.c)}) is ${n?`TRUE → ${t===0?`enter`:`repeat`} the loop body (pass ${t+1})`:`FALSE → leave the loop${t===0?` (the body never ran: rejecting loop / abweisende Schleife)`:` after ${t} pass(es)`}`}`,n),!n)break;t++;let r=this.exec(e.body);if(r?.k===`break`){this.rec(`jump`,e.line,e.id,`break → the loop is left immediately (Folie 204)`);break}if(r?.k!==`continue`&&r)return r}return}case`do`:{let t=0;for(;;){t++;let n=this.exec(e.body);if(n?.k===`break`){this.rec(`jump`,e.condLine,e.id,`break → the loop is left immediately`);break}if(n&&n.k!==`continue`)return n;this.setLine(e.condLine);let r=this.truthy(this.eval(e.c));if(this.rec(`cond`,e.condLine,e.id,`while (${this.src(e.c)}) is ${r?`TRUE → run the body again`:`FALSE → leave the loop after ${t} pass(es). A do…while body always runs at least once (Folie 194).`}`,r),!r)break}return}case`for`:{let t=this.frames[this.frames.length-1];t.scopes.push(new Map);let n=this.mem.sp;try{if(e.init){if(e.init.k===`decl`)this.exec(e.init);else if(e.init.k===`expr`){let t=this.eval(e.init.e);this.rec(`stmt`,e.line,e.id,`for – initialisation: ${this.describeExpr(e.init.e,t)}`)}}let t=0;for(;;){this.setLine(e.line);let n=!0;if(e.c&&(n=this.truthy(this.eval(e.c)),this.rec(`cond`,e.line,e.id,`for – condition ${this.src(e.c)} is ${n?`TRUE → run the body (pass ${t+1})`:`FALSE → leave the loop after ${t} pass(es)`}`,n)),!n)break;t++;let r=this.exec(e.body);if(r?.k===`break`){this.rec(`jump`,e.line,e.id,`break → the loop is left immediately`);break}if(r&&r.k!==`continue`)return r;if(e.step){this.setLine(e.line);let t=this.eval(e.step);this.rec(`stmt`,e.line,e.id,`for – step: ${this.describeExpr(e.step,t)}`)}}return}finally{t.scopes.pop(),this.mem.sp=n}}case`switch`:{let t=this.eval(e.e);if(!Oo(t.t))throw new Q(`switch only works with integer values or characters (Folie 190)`,e.line);let n=BigInt(t.v),r=e.body.k===`block`?e.body.body:[e.body],i=r.findIndex(e=>e.k===`case`&&e.value===n),a=i>=0;if(i<0&&(i=r.findIndex(e=>e.k==="default")),this.rec(`cond`,e.line,e.id,`switch (${this.src(e.e)}) = ${os(t.v,t.t)} → ${a?`jump to "case ${this.src(r[i].e)}:"`:i>=0?`no case matches → jump to "default:"`:`no case matches and there is no default → nothing happens`}`),i<0)return;let o=this.frames[this.frames.length-1];o.scopes.push(new Map);let s=this.mem.sp;try{for(let t=i;t<r.length;t++){let n=r[t];(n.k===`case`||n.k==="default")&&t>i&&(this.setLine(n.line),this.rec(`jump`,n.line,n.id,`no break before this label → execution "falls through" into ${n.k===`case`?`case ${this.src(n.e)}`:`default`} (Folie 187)`));let a=this.exec(n);if(a?.k===`break`){this.rec(`jump`,n.line,e.id,`break → leave the switch`);return}if(a)return a}return}finally{o.scopes.pop(),this.mem.sp=s}}case`case`:case`default`:return;case`break`:return{k:`break`};case`continue`:return this.rec(`jump`,e.line,e.id,`continue → skip the rest of the body and start the next pass (Folie 205)`),{k:`continue`};case`return`:{if(!e.e)return this.rec(`stmt`,e.line,e.id,`return – leave the function`),{k:`return`};let t=this.frames[this.frames.length-1],n=this.eval(e.e);if(t.fn.type.ret.k===`void`)throw new Q(`${t.fn.name}() is void – it cannot return a value`,e.line);return n=n.t.k===`struct`?n:this.convert(n,t.fn.type.ret,`return value`),this.rec(`stmt`,e.line,e.id,`return ${this.src(e.e)} → the result is ${this.fmt(n)}`),{k:`return`,v:n}}case`goto`:return this.rec(`jump`,e.line,e.id,`goto ${e.label} → jump to the label (avoid goto – it makes programs hard to follow, Folie 207)`),{k:`goto`,label:e.label};case`label`:return this.exec(e.s)}}declare(e){this.setLine(e.line);let t=this.frames[this.frames.length-1],n=t.scopes[t.scopes.length-1];if(e.storage===`static`){let t=this.statics.get(e.pos.id);n.set(e.name,t),this.rec(`decl`,e.line,e.pos.id,`static ${e.name}: created only ONCE (at program start) and keeps its value between calls – lifetime = whole program run (Folie 261). Value now: ${this.fmtVar(t)}`);return}if(e.storage===`extern`){let t=this.globals.get(e.name);t&&n.set(e.name,t);return}let r=e.type;if(e.vla){let t=e.vla.map(e=>e?Number(this.convert(this.eval(e),q.long).v):0),n=(e,r)=>e.k===`arr`?{...e,n:t[r]||e.n,of:n(e.of,r+1)}:e;if(r=n(r,0),t.some(e=>e<=0))throw new Q(`array size of ${e.name} must be positive`,e.line)}if(r.k===`arr`&&r.n===null)throw new Q(`size of array ${e.name} is unknown – write a number in [ ] or initialise it`,e.line);if(r.k===`struct`&&!r.info.complete)throw new Q(`struct ${r.info.tag} is not fully declared`,e.line);if(r.k===`void`)throw new Q(`a variable cannot have type void`,e.line);if(n.has(e.name))throw new Q(`${e.name} is declared twice in the same block`,e.line);let i=this.allocStack(r,e.name),a={name:e.name,addr:i,type:r,line:e.line,kind:`local`,fn:t.fn.name,key:`l:${t.fn.name}:${this.frames.length}:${e.name}:${e.pos.id}`,depth:t.scopes.length-1};e.init&&this.initObject(i,r,e.init,e.name),n.set(e.name,a);let o=this.shadowNote(e.name,t,n),s=J(r),c;c=r.k===`arr`?`reserves ${s} bytes for ${r.n} elements of ${X(r.of)} (${r.n} × ${J(r.of)} bytes) starting at ${Z(i)}. Indices go from 0 to ${(r.n??1)-1}.`:`creates variable ${e.name} (${X(r)}, ${s} byte${s===1?``:`s`}) at address ${Z(i)}.`;let l=e.init?` Initial value: ${this.fmtVar(a)}.`:r.k===`arr`||r.k===`struct`?` No initial values → the contents are random garbage.`:` No initial value → it contains random garbage until you assign something (Folie 249)!`;this.rec(`decl`,e.line,e.pos.id,`${X(r,e.name)}${e.init?` = …`:``} → ${c}${l}${o}`)}shadowNote(e,t,n){for(let r of t.scopes)if(r!==n&&r.has(e))return` It covers ("überdeckt") the outer ${e} of this function – inside this block only the new one is visible (Folie 254).`;return this.globals.has(e)?` It covers the global variable ${e}: inside ${t.fn.name}() the name ${e} now means this local variable (Folie 257).`:``}fmtVar(e){let t=e.type;if(t.k===`arr`){if(t.of.k===`int`&&t.of.name===`char`){let n=this.mem.find(e.addr),r=``;for(let i=0;i<(t.n??0);i++){let t=n.bytes[e.addr-n.base+i];if(t===0)break;r+=String.fromCharCode(t)}return`"${as(r)}"`}let n=Math.min(t.n??0,12),r=[];for(let i=0;i<n;i++){let n=e.addr+i*J(t.of);if(t.of.k===`arr`||t.of.k===`struct`)r.push(`…`);else{let e=this.mem.find(n);r.push(os(Go(e.bytes.subarray(n-e.base,n-e.base+J(t.of)),t.of),t.of).replace(/ '.*'$/,``))}}return`{${r.join(`, `)}${(t.n??0)>n?`, …`:``}}`}if(t.k===`struct`)return`{${t.info.fields.map(e=>e.name).join(`, `)}}`;let n=this.mem.find(e.addr),r=Go(n.bytes.subarray(e.addr-n.base,e.addr-n.base+J(t)),t);return this.fmt({t:Po(t),v:r})}describeExpr(e,t){let n=this.notes.length?this.notes.join(` `):``;if(e.k===`assign`){let r=this.lvName(e.l),i=this.fmt(t);return`${this.src(e)} → ${r} is now ${i}.${n?` `+n:``}`}if(e.k===`post`||e.k===`un`&&(e.op===`pre++`||e.op===`pre--`)){let t=(e.k,e.e);return`${this.src(e)} → ${this.lvName(t)} is now ${this.fmtCurrent(t)}.${n?` `+n:``}`}return e.k===`comma`?`${this.src(e)}${n?` → `+n:``}`:n||(e.k===`call`?`${this.src(e)}${t.t.k===`void`?``:` → result ${this.fmt(t)} (not used)`}`:`${this.src(e)} evaluated → ${this.fmt(t)} (the result is not stored anywhere)`)}lvName(e){return this.src(e)}fmtCurrent(e){try{let t=this.evals,n=this.reads,r=this.warns;this.evals=[],this.reads=[],this.warns=[];let i=this.lvalue(e),a=this.load(i);return this.evals=t,this.reads=n,this.warns=r,this.fmt(a)}catch{return`?`}}lvalue(e){switch(e.k){case`id`:{let t=this.lookup(e.name);if(t)return{t:t.type,addr:t.addr,name:e.name,isConst:!!t.type.const};let n=this.funcAddr.get(e.name);if(n!==void 0){let t=this.prog.funcs.get(e.name);return{t:t?t.type:{k:`func`,ret:rs[e.name]??q.int,params:[],variadic:!0},addr:n,name:e.name}}throw new Q(`"${e.name}" is not declared – every variable must be defined before it is used (Folie 84). Check the spelling (C is case-sensitive).`,this.curLine)}case`str`:return{t:{k:`arr`,of:q.char,n:e.v.length+1},addr:this.stringLit(e.v),name:`"${as(e.v)}"`};case`index`:{let t,n,r=null,i=``;if(this.staticType(e.a).k===`arr`){let a=this.lvalue(e.a);t=a.addr,n=a.t.of,r=a.t.n,i=this.src(e.a)}else{let r=this.eval(e.a);if(r.t.k!==`ptr`){let t=this.staticType(e.i);if(Oo(r.t)&&(t.k===`ptr`||t.k===`arr`)){let t=this.eval(e.i),n=t.t;return{t:n.to,addr:Number(t.v)+Number(r.v)*J(n.to),name:this.src(e)}}throw new Q(`${this.src(e.a)} is not an array or pointer – [ ] cannot be used on it`,this.curLine)}if(t=Number(r.v),n=r.t.to,n.k===`void`)throw new Q(`cannot index a void* pointer – cast it first, e.g. (int *)p`,this.curLine)}let a=this.eval(e.i);if(!Oo(a.t))throw new Q(`array index must be an integer, not ${X(a.t)}`,this.curLine);let o=Number(a.v);r!==null&&(o<0||o>=r)&&this.warn(`${i}[${o}] is OUTSIDE the array – valid indices are 0 … ${r-1}. C does not check this (Folie 123): the program silently uses someone else's memory at ${Z(t+o*J(n))}.`,`oob`+e.id+`:`+o);let s=t+o*J(n);return this.ev(e,`address ${Z(t)} + ${o}·${J(n)} = ${Z(s)}`),{t:n,addr:s,name:this.src(e)}}case`member`:{let t,n;if(e.arrow){let r=this.eval(e.e);if(r.t.k!==`ptr`||r.t.to.k!==`struct`)throw new Q(`-> needs a pointer to a struct, but ${this.src(e.e)} is ${X(r.t)}${r.t.k===`struct`?` – use "." instead`:``}`,this.curLine);if(Number(r.v)===0)throw new Q(`Segmentation fault: ${this.src(e.e)} is NULL – "${this.src(e)}" has no struct to point into (Folie 340: "Zeiger muss auf ein gültiges Speicherobjekt zeigen")`,this.curLine);t=Number(r.v),n=r.t.to}else{let r=this.lvalue(e.e);if(r.t.k!==`struct`)throw new Q(`"." needs a struct, but ${this.src(e.e)} is ${X(r.t)}${r.t.k===`ptr`?` – for a pointer use "->"`:``}`,this.curLine);t=r.addr,n=r.t}let r=n,i=r.info.fields.find(t=>t.name===e.name);if(!i)throw new Q(`struct ${r.info.tag} has no component "${e.name}" (it has: ${r.info.fields.map(e=>e.name).join(`, `)})`,this.curLine);return{t:i.type,addr:t+i.offset,name:this.src(e)}}case`un`:if(e.op===`*`){let t=this.eval(e.e);if(t.t.k!==`ptr`)throw new Q(`* (dereference) needs a pointer, but ${this.src(e.e)} is ${X(t.t)}`,this.curLine);if(t.t.to.k===`func`)return{t:t.t.to,addr:Number(t.v),name:this.src(e)};if(t.t.to.k===`void`)throw new Q(`a void* pointer cannot be dereferenced – cast it to a real type first`,this.curLine);let n=Number(t.v);return this.ev(e,`follow the pointer to ${Z(n)}${this.nameOf(n,t.t.to)?` = `+this.nameOf(n,t.t.to):``}`),{t:t.t.to,addr:n,name:this.src(e)}}}throw new Q(`"${this.src(e)}" is not a variable (no l-value) – you cannot assign to it or take its address`,this.curLine)}staticType(e){switch(e.k){case`num`:return e.t;case`str`:return{k:`arr`,of:q.char,n:e.v.length+1};case`id`:{let t=this.lookup(e.name);if(t)return t.type;let n=this.prog.funcs.get(e.name);if(n)return n.type;if(is.has(e.name))return{k:`func`,ret:rs[e.name],params:[],variadic:!0};throw new Q(`"${e.name}" is not declared`,this.curLine)}case`index`:{let t=Fo(this.staticType(e.a));if(t.k===`ptr`)return t.to;let n=Fo(this.staticType(e.i));return n.k===`ptr`?n.to:q.int}case`member`:{let t=this.staticType(e.e);return e.arrow&&(t=t.k===`ptr`?t.to:t),t.k===`struct`?t.info.fields.find(t=>t.name===e.name)?.type??q.int:q.int}case`un`:{if(e.op===`*`){let t=Fo(this.staticType(e.e));return t.k===`ptr`?t.to:q.int}if(e.op===`&`)return Eo(this.staticType(e.e));if(e.op===`!`)return q.int;let t=this.staticType(e.e);return e.op===`pre++`||e.op===`pre--`?t:Mo(t)}case`post`:return this.staticType(e.e);case`cast`:return e.t;case`sizeof`:return q.ulong;case`assign`:return this.staticType(e.l);case`comma`:return this.staticType(e.r);case`cond`:return Fo(this.staticType(e.a));case`call`:{if(e.f.k===`id`){let t=this.prog.funcs.get(e.f.name);if(t)return t.type.ret;if(is.has(e.f.name))return rs[e.f.name]}let t=Fo(this.staticType(e.f));return t.k===`ptr`&&t.to.k===`func`?t.to.ret:q.int}case`bin`:{if([`==`,`!=`,`<`,`>`,`<=`,`>=`,`&&`,`||`].includes(e.op))return q.int;let t=Fo(this.staticType(e.l)),n=Fo(this.staticType(e.r));return t.k===`ptr`&&n.k===`ptr`?q.long:t.k===`ptr`?t:n.k===`ptr`?n:e.op===`<<`||e.op===`>>`?Mo(t):No(t,n)}}}eval(e){switch(e.k){case`num`:return{t:e.t,v:e.v};case`str`:{let t=this.stringLit(e.v);return{t:Eo(q.char),v:t}}case`id`:case`index`:case`member`:{let t=this.lvalue(e),n=this.load(t);return e.k!==`id`&&n.t.k!==`struct`&&this.ev(e,this.fmt(n)),n}case`un`:return this.unary(e);case`post`:{let t=this.lvalue(e.e);if(t.isConst)throw new Q(`${t.name} is const (read-only) and cannot be changed (Folie 125)`,this.curLine);let n=this.load(t),r={t:q.int,v:1},i=this.arithQuiet(e.op===`++`?`+`:`-`,n,r);return this.store(t,i),this.ev(e,`uses the OLD value ${this.fmt(n)}, then ${t.name} becomes ${this.fmt(this.convert(i,t.t))} (postfix, Folie 155)`),n}case`bin`:return this.binary(e);case`assign`:{let t=this.lvalue(e.l);if(t.isConst)throw new Q(`${t.name} is const (read-only) and cannot be changed after initialisation (Folie 125)`,this.curLine);if(t.t.k===`arr`)throw new Q(`${t.name} is an array – an array name is a constant address and cannot be assigned (Folie 281)`,this.curLine);let n;if(e.op===`=`){if(n=this.eval(e.r),t.t.k===`ptr`&&Oo(n.t)&&Number(n.v)!==0&&e.r.k!==`cast`&&this.warn(`assigning the integer ${n.v} to the pointer ${t.name} – did you forget the & (address operator)?`,`intptr`+e.id),t.t.k!==`ptr`&&t.t.k!==`struct`&&n.t.k===`ptr`&&this.warn(`assigning an address to the non-pointer ${t.name} – did you forget the * (dereference)?`,`ptrint`+e.id),Oo(t.t)&&ko(n.t)){let r=Number(n.v);r!==Math.trunc(r)&&this.ev(e,`${os(r,n.t)} → ${X(t.t)}: the fractional part is cut off → ${Math.trunc(r)} (implicit conversion, Folie 140)`)}}else{let r=e.op.slice(0,-1),i=this.load(t),a=this.eval(e.r);n=this.arith(r,i,a,e)}let r=n.t.k===`struct`?n:this.convert(n,t.t,t.name);return this.store(t,r),this.ev(e,`${t.name} ← ${this.fmt(r.t.k===`struct`?r:{t:Po(t.t),v:r.v})}`),r}case`cond`:{let t=this.truthy(this.eval(e.c)),n=this.eval(t?e.a:e.b);return this.ev(e,`condition is ${t?`true → first`:`false → second`} value: ${this.fmt(n)}`),n}case`call`:{if(e.f.k===`id`&&!this.lookup(e.f.name)){if(this.prog.funcs.has(e.f.name)||is.has(e.f.name))return this.callNamed(e.f.name,e.args,e);throw new Q(`function ${e.f.name}() is not defined${/^[A-Z]/.test(e.f.name)?``:` (spelling? missing #include?)`}`,this.curLine)}let t=this.eval(e.f),n=(t.t.k,t);return this.callValue(n,e.args,e)}case`cast`:{let t=this.eval(e.e),n=Po(e.t);if(n.k===`void`)return{t:n,v:0};let r=this.convert(t,n,`cast`);return(t.t.k!==n.k||t.t.k===`float`&&n.k===`float`&&t.t.name!==n.name||Oo(t.t)&&Oo(n)&&J(t.t)!==J(n))&&this.ev(e,`cast (${X(n)}) ${this.fmt(t)} → ${this.fmt(r)}${ko(t.t)&&Oo(n)&&Number(t.v)!==Math.trunc(Number(t.v))?` (decimal places are cut off, Folie 142)`:``}`),r}case`sizeof`:{let t=e.t??this.staticType(e.e),n=J(t);return this.ev(e,`${n} bytes (${X(t)})`),{t:q.ulong,v:BigInt(n)}}case`comma`:return this.eval(e.l),this.eval(e.r)}}arithQuiet(e,t,n){let r=this.evals;this.evals=[];let i={id:-1,line:this.curLine,start:0,end:0,k:`num`,v:0,t:q.int},a=this.arith(e,t,n,i);return this.evals=r,a}unary(e){switch(e.op){case`&`:{if(e.e.k===`un`&&e.e.op===`*`){let t=this.eval(e.e.e);return this.ev(e,`&* cancel each other out → ${this.fmt(t)}`),t}let t=this.lvalue(e.e),n={t:Eo(t.t),v:t.addr};return this.ev(e,`address of ${t.name} = ${Z(t.addr)}`),n}case`*`:{let t=this.lvalue(e),n=this.load(t);return n.t.k!==`struct`&&this.ev(e,`value at ${Z(t.addr)} = ${this.fmt(n)}`),n}case`pre++`:case`pre--`:{let t=this.lvalue(e.e);if(t.isConst)throw new Q(`${t.name} is const (read-only)`,this.curLine);let n=this.load(t),r=this.convert(this.arithQuiet(e.op===`pre++`?`+`:`-`,n,{t:q.int,v:1}),t.t);return this.store(t,r),this.ev(e,`${t.name} becomes ${this.fmt(r)} FIRST, then this new value is used (prefix, Folie 155)`),r}case`!`:{let t=this.eval(e.e),n=this.intVal(+!this.truthy(t));return this.ev(e,`!${this.fmt(t)} = ${n.v}`),n}case`-`:case`+`:case`~`:{let t=this.eval(e.e);if(!Ao(t.t))throw new Q(`operator ${e.op} needs a number`,this.curLine);if(e.op===`~`&&!Oo(t.t))throw new Q(`~ only works with integers`,this.curLine);let n=Mo(t.t),r=this.convert(t,n);if(e.op===`+`)return r;if(n.k===`float`)return{t:n,v:-Number(r.v)};let i=BigInt(r.v),a=this.normInt(n,e.op===`-`?-i:~i),o={t:n,v:a};return e.op===`~`&&this.ev(e,`~${this.fmt(t)} = ${this.fmt(o)} (every bit flipped)`,{op:`~`,a:i,r:BigInt(a),width:Math.max(8,Math.min(J(n)*8,ls([i,BigInt(a)])))}),o}}throw new Q(`unknown operator ${e.op}`,this.curLine)}binary(e){if(e.op===`&&`||e.op===`||`){let t=this.truthy(this.eval(e.l));if(e.op===`&&`&&!t)return this.ev(e,`left side is false → result 0 (right side is NOT evaluated – short-circuit, Folie 138)`),this.intVal(0);if(e.op===`||`&&t)return this.ev(e,`left side is true → result 1 (right side is NOT evaluated – short-circuit, Folie 138)`),this.intVal(1);let n=this.truthy(this.eval(e.r));return this.ev(e,`${t?`true`:`false`} ${e.op} ${n?`true`:`false`} → ${+!!n}`),this.intVal(+!!n)}let t=this.eval(e.l),n=this.eval(e.r);return this.arith(e.op,t,n,e)}argStr(e,t){if(e.t.k!==`ptr`)throw new Q(`${t} needs a string (char *), not ${X(e.t)}`,this.curLine);let n=Number(e.v);if(n===0)return null;let r=``;for(let e=0;e<1e5;e++){let i=this.readBytes(n+e,1,t);if(i[0]===0)return r;r+=String.fromCharCode(i[0])}throw new Q(`${t}: the string has no terminating '\\0'`,this.curLine)}writeStr(e,t,n){let r=new Uint8Array(t.length+1);for(let e=0;e<t.length;e++)r[e]=t.charCodeAt(e)&255;this.checkDestSize(e,r.length,n),this.writeBytes(e,r,n)}checkDestSize(e,t,n){let r=[...this.globals.values()];for(let e of this.frames)for(let t of e.scopes)r.push(...t.values());for(let i of r){let r=J(i.type);e>=i.addr&&e<i.addr+r&&e+t>i.addr+r&&this.warn(`${n} writes ${t} bytes but ${i.name} only has room for ${i.addr+r-e} – buffer overflow! (the bytes after ${i.name} are overwritten)`,`bof`+e)}}format(e,t,n){let r=``,i=0;for(let a of io(e)){if(`lit`in a){r+=a.lit;continue}let e={...a.spec};if(e.width===-1&&(e.width=Number(t[i++]?.v??0)),e.prec===-1&&(e.prec=Number(t[i++]?.v??0)),e.conv===`n`){i++;continue}let o=t[i++];if(!o){this.warn(`${n}: "${e.text}" has no matching argument – prints garbage (Folie 302: every format needs its own argument)`,`fmtmiss`+e.text),r+=mo(e,{num:0,str:``});continue}let s=ho(e),c={size:o.t.k===`int`?J(o.t):4};if(s===`str`){if(o.t.k!==`ptr`)throw this.warn(`${n}: %s expects a string (char *) but got ${X(o.t)} – the program would crash`,`fmts`),new Q(`${n}: %s was given ${X(o.t)} instead of a string – a real program crashes here (Segmentation fault)`,this.curLine);c.str=this.argStr(o,n)}else if(s===`float`)o.t.k===`float`?c.num=Number(o.v):(this.warn(`${n}: "${e.text}" expects a double/float but got ${X(o.t)} – the output is wrong! Use %d for integers or cast: (double)x (Folie 140: no type check in printf)`,`fmtf`+e.text),c.num=0);else if(s===`int`||s===`char`){if(o.t.k===`float`){this.warn(`${n}: "${e.text}" expects an integer but got ${X(o.t)} – the output is garbage! Use %f for floating-point numbers.`,`fmti`+e.text);let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,Number(o.v),!0),c.num=t.getInt32(0,!0)}else c.num=o.v;o.t.k===`ptr`&&s===`int`&&this.warn(`${n}: "${e.text}" prints an address as a number – use %p for pointers`,`fmtp`)}else s===`ptr`&&(c.num=o.v);r+=mo(e,c)}return i<t.length&&this.warn(`${n}: more arguments than % conversions – the extra ones are ignored`,`fmtextra`),r}promoteArg(e){return e.t.k===`float`&&e.t.name===`float`?{t:q.double,v:e.v}:e.t.k===`int`&&J(e.t)<4?this.convert(e,q.int):e}peekCh(){if(this.inPos<this.input.length)return this.input[this.inPos];if(this.eof)return null;throw new es}scan(e,t,n){let r=0,i=0,a=[],o=e,s=0,c=()=>{for(;;){let e=this.peekCh();if(e===null||!/\s/.test(e))return;this.inPos++}};for(;s<o.length;){let e=o[s];if(/\s/.test(e)){c(),s++;continue}if(e!==`%`){let t=this.peekCh();if(t===null)return r===0?-1:r;if(t!==e)return r;this.inPos++,s++;continue}let l=/^%(\*)?(\d+)?(hh|h|ll|l|L)?([diouxXfeEgGcs%])/.exec(o.slice(s));if(!l)throw new Q(`${n}: unsupported format "${o.slice(s,s+4)}"`,this.curLine);s+=l[0].length;let u=!!l[1],d=l[2]?parseInt(l[2],10):1/0,f=l[3]??``,p=l[4];if(p===`%`){c(),this.peekCh()===`%`&&this.inPos++;continue}if(p!==`c`&&c(),this.peekCh()===null)return r===0?-1:r;let m=``,h=e=>{for(;;){if(m.length>=d)return;let t=this.peekCh();if(t===null||!e.test(m+t))return;m+=t,this.inPos++}};if(p===`c`){let e=d===1/0?1:d;for(let t=0;t<e;t++){let e=this.peekCh();if(e===null)break;m+=e,this.inPos++}}else if(p===`s`)for(;!(m.length>=d);){let e=this.peekCh();if(e===null||/\s/.test(e))break;m+=e,this.inPos++}else`diu`.includes(p)?h(/^[+-]?\d*$/):p===`o`?h(/^[+-]?[0-7]*$/):`xX`.includes(p)?h(/^[+-]?(0[xX]?)?[0-9a-fA-F]*$/):h(/^[+-]?(\d+\.?\d*|\.\d*)?([eE][+-]?\d*)?$|^[+-]?$/);if(!m||p!==`c`&&p!==`s`&&!/\d/.test(m))return u||this.notes.push(`${n}: the input "${(this.input.slice(this.inPos,this.inPos+10)||``).replace(/\n/g,`⏎`)}" does not match "%${p}" → reading stops, the variable keeps its old value.`),r;if(u)continue;let g=t[i++];if(!g||g.t.k!==`ptr`)throw new Q(`${n}: argument for "%${p}" must be an ADDRESS – write &variable (Folie 92: scanf needs the address to know where to store the value)`,this.curLine);let _=Number(g.v),v=g.t.to,y=this.nameOf(_,v)??Z(_);if(p===`s`||p===`c`&&v.k===`int`&&v.name===`char`)p===`s`?this.writeStr(_,m,n):this.writeBytes(_,new Uint8Array([...m].map(e=>e.charCodeAt(0)&255)),n),a.push(`${y.replace(/^&/,``)} ← "${as(m)}"`);else if(`fFeEgG`.includes(p)){let e=f===`l`||f===`L`?q.double:q.float;(v.k!==`float`||J(v)!==J(e))&&this.warn(`${n}: "%${f}${p}" writes a ${X(e)} but ${y.replace(/^&/,``)} is ${X(v)}${v.k===`float`&&v.name===`double`?` – use %lf for double!`:``} – the stored value is wrong`,`scanft`);let t=parseFloat(m);this.writeBytes(_,Ko(e,t),n),a.push(`${y.replace(/^&/,``)} ← ${m}`)}else{let e=f===`l`?q.long:f===`ll`?q.llong:f===`h`?q.short:f===`hh`?q.char:q.int;(v.k!==`int`||J(v)!==J(e))&&this.warn(`${n}: "%${f}${p}" writes a ${X(e)} but the target is ${X(v)} – type mismatch${v.k===`float`?` (use %f for float, %lf for double)`:``}`,`scanfi`);let t=p===`o`?8:`xX`.includes(p)?16:10,r;try{let e=m.startsWith(`-`),n=m.replace(/^[+-]/,``).replace(/^0[xX]/,``);r=BigInt(parseInt(n||`0`,t)),/^\d{16,}$/.test(n)&&t===10&&(r=BigInt(n)),e&&(r=-r)}catch{r=0n}let i=v.k===`int`?v:e;this.writeBytes(_,Ko(i,this.normInt(i,r)),n),a.push(`${y.replace(/^&/,``)} ← ${m}`)}r++}return a.length&&this.notes.push(`${n} read from the keyboard: ${a.join(`, `)}.`),r}heapAlloc(e,t,n){let r=Math.max(0,e),i=-1;for(let e of this.heap)if(e.freed&&!this.heap.some(t=>!t.freed&&t.addr===e.addr)&&cs(e.size)>=r){i=e.addr,this.heap=this.heap.filter(t=>t!==e);break}if(i<0&&(i=this.mem.heapTop,this.mem.heapTop=i+cs(r)+16,this.mem.heapTop>8650512))return 0;let a=this.mem.region(`heap`);return a.init.fill(0,i-a.base,i-a.base+r),n&&(a.bytes.fill(0,i-a.base,i-a.base+r),a.init.fill(1,i-a.base,i-a.base+r)),this.mem.dirty.add(`heap`),this.heap.push({id:this.heapId++,addr:i,size:r,freed:!1,line:this.curLine,how:t}),this.writes.push([i,r]),i}builtin(e,t,n){let r=()=>t.map(e=>this.eval(e)),i=e=>e?Number(e.v):0,a=e=>({t:q.double,v:e}),o=e=>({t:q.int,v:e|0}),s=n=>{if(t.length<n)throw new Q(`${e}() needs ${n} argument(s)`,this.curLine)},c=t=>{s(1);let[i]=r();if(!Ao(i.t))throw new Q(`${e}() needs a number`,this.curLine);let o=t(Number(i.v));return this.ev(n,`${e}(${this.fmt(i)}) = ${os(o,q.double)}`),a(o)};switch(e){case`printf`:case`sprintf`:{let t=r(),n=e===`sprintf`?t.shift():void 0;if(!t.length)throw new Q(`${e} needs a format string`,this.curLine);let i=this.argStr(t[0],e);if(i===null)throw new Q(`${e}: the format string is NULL`,this.curLine);let a=this.format(i,t.slice(1).map(e=>this.promoteArg(e)),e);return n?(this.writeStr(Number(n.v),a,`sprintf`),this.notes.push(`sprintf wrote "${as(a)}" into memory (not on the screen).`)):(this.out+=a,this.notes.push(`printf prints: "${as(a)}"`)),o(a.length)}case`puts`:{s(1);let e=this.argStr(r()[0],`puts`)??`(null)`;return this.out+=e+`
`,this.notes.push(`puts prints "${as(e)}" plus a newline.`),o(0)}case`putchar`:{s(1);let e=i(r()[0])&255;return this.out+=String.fromCharCode(e),this.notes.push(`putchar prints '${as(String.fromCharCode(e))}'.`),o(e)}case`scanf`:case`sscanf`:{let t=r();if(e===`sscanf`){let n=this.argStr(t.shift(),`sscanf`)??``,r=this.argStr(t[0],e)??``,i={input:this.input,pos:this.inPos,eof:this.eof};this.input=n,this.inPos=0,this.eof=!0;try{return o(this.scan(r,t.slice(1),e))}finally{this.input=i.input,this.inPos=i.pos,this.eof=i.eof}}let n=this.argStr(t[0],e)??``,i=this.scan(n,t.slice(1),e);return i===-1&&this.notes.push(`scanf: end of input (EOF) – nothing was read, it returns -1 (EOF).`),o(i)}case`getchar`:case`getch`:{let e=this.peekCh();return e===null?(this.notes.push(`getchar: end of input → returns EOF (-1).`),o(-1)):(this.inPos++,this.notes.push(`getchar read '${as(e)}' (ASCII ${e.charCodeAt(0)}).`),o(e.charCodeAt(0)&255))}case`gets`:case`fgets`:{let t=r(),n=t[0],a=1/0;if(e===`fgets`&&(a=i(t[1])-1),this.peekCh()===null)return{t:Eo(q.char),v:0};let o=``;for(;!(o.length>=a);){let t=this.peekCh();if(t===null)break;if(this.inPos++,t===`
`){e===`fgets`&&(o+=t);break}o+=t}return e===`gets`&&this.warn(`gets() does not know how big the array is – a long input overflows it. Prefer fgets(str, size, stdin).`,`gets`),this.writeStr(Number(n.v),o,e),this.notes.push(`${e} read the line "${as(o)}"${e===`gets`?` (the Enter key becomes \\0, Folie 298)`:``}.`),n}case`strlen`:{s(1);let e=this.argStr(r()[0],`strlen`);if(e===null)throw new Q(`strlen(NULL) crashes`,this.curLine);return this.ev(n,`strlen = ${e.length} (characters before the '\\0')`),{t:q.ulong,v:BigInt(e.length)}}case`strcpy`:case`strncpy`:{let t=r(),n=this.argStr(t[1],e)??``,a=e===`strncpy`?i(t[2]):1/0,o=n.slice(0,a);if(e===`strncpy`&&o.length>=a){let n=new Uint8Array(a);for(let e=0;e<a;e++)n[e]=o.charCodeAt(e)&255;this.checkDestSize(Number(t[0].v),a,e),this.writeBytes(Number(t[0].v),n,e)}else this.writeStr(Number(t[0].v),o,e);return this.notes.push(`${e} copied "${as(o)}" into ${this.nameOf(Number(t[0].v))?.replace(/^&/,``)??Z(Number(t[0].v))}.`),t[0]}case`strcat`:{let t=r(),n=this.argStr(t[0],e)??``,i=this.argStr(t[1],e)??``;return this.writeStr(Number(t[0].v)+n.length,i,e),this.notes.push(`strcat appended "${as(i)}" → "${as(n+i)}".`),t[0]}case`strcmp`:case`strncmp`:{let t=r(),a=this.argStr(t[0],e)??``,s=this.argStr(t[1],e)??``;e===`strncmp`&&(a=a.slice(0,i(t[2])),s=s.slice(0,i(t[2])));let c=0;for(let e=0;e<=Math.max(a.length,s.length);e++){let t=e<a.length?a.charCodeAt(e):0,n=e<s.length?s.charCodeAt(e):0;if(t!==n){c=t<n?-1:1;break}}return this.ev(n,`${e}("${as(a)}", "${as(s)}") = ${c} (${c===0?`equal`:c<0?`first is smaller`:`first is bigger`})`),o(c)}case`strchr`:{let t=r(),n=(this.argStr(t[0],e)??``).indexOf(String.fromCharCode(i(t[1])));return{t:Eo(q.char),v:n<0?0:Number(t[0].v)+n}}case`memset`:{let t=r(),n=i(t[2]);return this.checkDestSize(Number(t[0].v),n,e),this.writeBytes(Number(t[0].v),new Uint8Array(n).fill(i(t[1])&255),e),t[0]}case`memcpy`:{let t=r(),n=i(t[2]),a=this.readBytes(Number(t[1].v),n,e);return this.checkDestSize(Number(t[0].v),n,e),this.writeBytes(Number(t[0].v),a,e),t[0]}case`malloc`:case`calloc`:{let t=r(),n=e===`malloc`?i(t[0]):i(t[0])*i(t[1]),a=this.heapAlloc(n,e,e===`calloc`);return a?(this.notes.push(`${e} reserves ${n} bytes on the HEAP at ${Z(a)}. The block has no name – you can only reach it through the returned pointer (Folie 320). ${e===`malloc`?`The contents are NOT initialised (random).`:`calloc sets every byte to 0.`}`),{t:Eo(q.void),v:a}):(this.notes.push(`${e}: not enough memory → returns NULL. Always check the result (Folie 330)!`),{t:Eo(q.void),v:0})}case`realloc`:{let e=r(),t=Number(e[0].v),n=i(e[1]);if(t===0)return{t:Eo(q.void),v:this.heapAlloc(n,`realloc`,!1)};let a=this.heap.find(e=>e.addr===t&&!e.freed);if(!a)throw new Q(`realloc: the pointer does not come from malloc/calloc (or was already freed)`,this.curLine);let o=a.elem;if(n<=cs(a.size)&&!this.heap.some(e=>e!==a&&!e.freed&&e.addr>a.addr&&e.addr<a.addr+n)){let e=this.mem.region(`heap`);return n>a.size&&e.init.fill(0,a.addr+a.size-e.base,a.addr+n-e.base),a.size=n,this.notes.push(`realloc: the block at ${Z(t)} is resized to ${n} bytes in place (same address).`),{t:Eo(q.void),v:t}}let s=this.readBytes(t,Math.min(a.size,n),`realloc`),c=this.mem.region(`heap`).init.slice(t-Bo,t-Bo+s.length);a.freed=!0;let l=this.heapAlloc(n,`realloc`,!1),u=this.mem.region(`heap`);u.bytes.set(s,l-u.base),u.init.set(c,l-u.base);let d=this.heap.find(e=>e.addr===l&&!e.freed);return d&&(d.elem=o),this.notes.push(`realloc: no room to grow at ${Z(t)} → a new block of ${n} bytes is reserved at ${Z(l)}, the old contents are copied over and the old block is freed (Folie 325). Old pointers to ${Z(t)} are now invalid!`),{t:Eo(q.void),v:l}}case`free`:{s(1);let e=i(r()[0]);if(e===0)return this.notes.push(`free(NULL) does nothing.`),{t:q.void,v:0};let t=this.heap.find(t=>t.addr===e);if(!t)throw new Q(`free(${Z(e)}): this address was not returned by malloc/calloc/realloc – free() only works on heap blocks`,this.curLine);if(t.freed)throw new Q(`double free: heap block #${t.id} at ${Z(e)} was already freed – the program crashes`,this.curLine);return t.freed=!0,this.mem.dirty.add(`heap`),this.notes.push(`free gives heap block #${t.id} (${t.size} bytes at ${Z(e)}) back to the system. The pointer variable still holds the old address – it is now a "dangling pointer"; set it to NULL to be safe.`),{t:q.void,v:0}}case`exit`:{let e=i(r()[0]);throw this.notes.push(`exit(${e}) ends the program immediately.`),new ns(e)}case`abs`:case`labs`:{let[t]=r(),a=Math.abs(i(t));return this.ev(n,`${e}(${this.fmt(t)}) = ${a}`),e===`abs`?o(a):{t:q.long,v:BigInt(a)}}case`sqrt`:return c(e=>(e<0&&this.warn(`sqrt of a negative number → nan (not a number)`),Math.sqrt(e)));case`fabs`:return c(Math.abs);case`sin`:return c(Math.sin);case`cos`:return c(Math.cos);case`tan`:return c(Math.tan);case`atan`:return c(Math.atan);case`exp`:return c(Math.exp);case`log`:return c(Math.log);case`log10`:return c(Math.log10);case`floor`:return c(Math.floor);case`ceil`:return c(Math.ceil);case`round`:return c(e=>e<0?-Math.round(-e):Math.round(e));case`pow`:case`atan2`:case`fmod`:{s(2);let[t,i]=r(),o=Number(t.v),c=Number(i.v),l=e===`pow`?o**+c:e===`atan2`?Math.atan2(o,c):o%c;return this.ev(n,`${e}(${this.fmt(t)}, ${this.fmt(i)}) = ${os(l,q.double)}`),a(l)}case`rand`:{this.rand=Math.imul(this.rand,0x41c64e6d)+12345>>>0;let e=this.rand>>>16&32767;return this.ev(n,`rand() = ${e} (pseudo-random, 0 … 32767)`),o(e)}case`srand`:return this.rand=i(r()[0])>>>0,{t:q.void,v:0};case`time`:return r(),{t:q.long,v:1700000000n};case`isupper`:case`islower`:case`isdigit`:case`isalpha`:case`isalnum`:case`isspace`:{let t=String.fromCharCode(i(r()[0])&255);return o(+!!{isupper:/[A-Z]/,islower:/[a-z]/,isdigit:/[0-9]/,isalpha:/[A-Za-z]/,isalnum:/[A-Za-z0-9]/,isspace:/\s/}[e].test(t))}case`toupper`:case`tolower`:{let t=i(r()[0]),n=String.fromCharCode(t&255),a=e===`toupper`?n.toUpperCase():n.toLowerCase();return o(a.length===1?a.charCodeAt(0):t)}case`atoi`:return o(parseInt(this.argStr(r()[0],e)??`0`,10)||0);case`atof`:return a(parseFloat(this.argStr(r()[0],e)??`0`)||0);case`fflush`:case`system`:return r(),o(0)}throw new Q(`${e}() is not supported in this simulator`,this.curLine)}};function cs(e){return Math.max(16,Math.ceil(e/16)*16)}function ls(e){let t=8;for(let n of e){let e=(n<0n?-n:n).toString(2).length+ +(n<0n);e=e<=8?8:e<=16?16:e<=32?32:64,t=Math.max(t,e)}return t}function us(e,t,n){switch(e){case`==`:return t===n||typeof t!=typeof n&&BigInt(t)===BigInt(n);case`!=`:return!(t===n||typeof t!=typeof n&&BigInt(t)===BigInt(n));case`<`:return t<n;case`>`:return t>n;case`<=`:return t<=n;case`>=`:return t>=n}return!1}function ds(e,t){switch(t(e),e.k){case`block`:e.body.forEach(e=>ds(e,t));break;case`if`:ds(e.then,t),e.else&&ds(e.else,t);break;case`while`:case`do`:case`switch`:ds(e.body,t);break;case`for`:e.init&&ds(e.init,t),ds(e.body,t);break;case`label`:ds(e.s,t)}}function fs(e,t={}){let n;try{n=Yo(e)}catch(e){if(e instanceof go)return{steps:[],stdout:``,status:`compile`,error:{msg:e.message,line:e.line,col:e.col},inputUsed:0,warnings:[]};throw e}let r=t.input&&!t.input.endsWith(`
`)?t.input+`
`:t.input,i=new ss(n,{...t,input:r}),a=`done`,o,s;try{s=i.start();let e=i.heap.filter(e=>!e.freed);i.rec(`end`,n.funcs.get(`main`).endLine,-1,`Program finished (exit code ${s}).${e.length?` Memory leak: ${e.length} heap block(s) were never released with free() – the operating system cleans up at the end, but in long-running programs this wastes memory (Folie 328).`:``}`)}catch(e){if(e instanceof ns)s=e.code,i.rec(`end`,i.curLine,-1,`exit(${e.code}) – the program ends immediately.`);else if(e instanceof es)a=`input`,i.rec(`input`,i.curLine,-1,`⌨ The program is waiting for keyboard input (scanf/getchar). Type into the input box and press Enter.`);else if(e instanceof ts)a=`limit`,i.steps.pop(),i.stepCount--,i.warns=[],i.rec(`error`,i.curLine,-1,`Stopped after ${i.maxSteps} steps – is this an endless loop (Dauerschleife, Folie 191)? Check that the loop condition can become false.`),o={msg:`step limit (${i.maxSteps}) reached – endless loop?`,line:i.curLine};else if(e instanceof Q){a=`error`,o={msg:e.message,line:e.line};try{i.rec(`error`,e.line,-1,`💥 Runtime error: `+e.message)}catch{}}else throw e}return{steps:i.steps,stdout:i.out,status:a,error:o,exitCode:s,program:n,inputUsed:i.inPos,warnings:n.warnings}}var ps=String.raw,ms=[{n:1,chapter:`2.1`,title:`Fragen (questions on 2.1)`,de:`Beantworten Sie die Fragen: gültige Bezeichner (LKW, hilf, _namen, 2hilf, i(2b), void); Header-Dateien; Bestandteile von scanf("%d", &zahl1); Bedeutung von &; Kommentare; Kriterien und Eigenschaften von Algorithmen; Datentypen.`,en:`Answer the nine theory questions about chapter 2.1.`,answer:["**1. Valid identifiers:** `LKW`, `hilf`, `_namen`. Invalid: `2hilf` (starts with a digit), `i(2b)` (parentheses not allowed), `void` (keyword).","**2. Header files:** `math.h` for mathematical functions, `stdio.h` for input/output.",'**3. scanf("%d", &zahl1);** – `scanf` = function name (formatted input), `"%d"` = format string: read a decimal integer, `&zahl1` = address of the variable where the value is stored, `;` = end of statement.',"**4. &** is the address operator: `&zahl1` is the memory address of zahl1 (scanf needs to know WHERE to write).","**5. Comments** `/* … */` are removed by the preprocessor before compiling – they produce no code.",`**6. Selection criteria:** efficiency (run time, memory), maintainability, robustness.`,`**7.** There are usually **infinitely many / many different** algorithms for one problem.`,`**8. Properties:** finiteness (static), executability, dynamic finiteness, termination, determinacy (Determiniertheit), determinism.`,'**9. Types:** `char` one character / small integer (1 byte), `int` integer (4 bytes), `float` floating-point number single precision (4 bytes), `double` double precision (8 bytes), `void` "no type" – e.g. a function without return value or parameters.']},{n:2,chapter:`2.1`,title:`Satz des Pythagoras`,de:`Programm, das die Katheten a und b als Gleitkommazahlen einliest und die Hypotenuse berechnet und ausgibt.`,en:`Read the two legs a and b as floating-point numbers, compute and print the hypotenuse c = √(a² + b²).`,input:`3
4
`,code:ps`#include <stdio.h>
#include <math.h>

main()
{
    float a, b, c;
    printf("Kathete a: ");
    scanf("%f", &a);
    printf("Kathete b: ");
    scanf("%f", &b);
    c = sqrt(a * a + b * b);
    printf("\nDie Hypotenuse ist c = %f\n", c);
}
`,answer:["With a = 3 and b = 4 the program prints c = 5.000000. Note `#include <math.h>` for `sqrt` and `&` in scanf."]},{n:3,chapter:`2.1`,title:`Schachbrett (chessboard coordinates)`,de:`Programm, das die Koordinaten aller Felder eines Schachbretts in acht Zeilen und Spalten ausgibt. Die Perspektive (Weiß oder Schwarz) wird vorher mit scanf abgefragt.`,en:`Print all 64 field names (a1 … h8) as an 8×8 board, seen from white or from black.`,input:`w
`,code:ps`#include <stdio.h>

main()
{
    char seite;
    int zeile, spalte;
    printf("Perspektive (w = Weiss, s = Schwarz): ");
    scanf("%c", &seite);
    printf("\n");
    for (zeile = 0; zeile < 8; zeile++)
    {
        for (spalte = 0; spalte < 8; spalte++)
        {
            if (seite == 'w')
                printf("%c%d ", 'a' + spalte, 8 - zeile);
            else
                printf("%c%d ", 'h' - spalte, 1 + zeile);
        }
        printf("\n");
    }
}
`,answer:["White sees rank 8 at the top and file a on the left; black sees rank 1 at the top and file h on the left. The trick: `'a' + spalte` computes the letter from its ASCII code. Change the input to `s` to see black's view."]},{n:4,chapter:`2.2`,title:`Kugelberechnung (sphere)`,de:`Durchmesser, Oberfläche und Volumen einer Kugel aus dem eingelesenen Radius berechnen, in dieser Reihenfolge in einem Array speichern; PI als Konstante; am Schluss ausgeben.`,en:`Read the radius, store diameter, surface and volume in an array, use a constant PI, then print them.`,input:`2.5
`,code:ps`#include <stdio.h>

main()
{
    const float PI = 3.14159;
    float radius;
    float ergebnis[3];   /* [0] Durchmesser, [1] Oberflaeche, [2] Volumen */

    printf("Radius: ");
    scanf("%f", &radius);
    ergebnis[0] = 2 * radius;
    ergebnis[1] = 4 * PI * radius * radius;
    ergebnis[2] = 4.0 / 3.0 * PI * radius * radius * radius;
    printf("\nDurchmesser: %f\n", ergebnis[0]);
    printf("Oberflaeche: %f\n", ergebnis[1]);
    printf("Volumen:     %f\n", ergebnis[2]);
}
`,answer:[`d = 2r, O = 4πr², V = 4/3 πr³. For r = 2.5: 5.000000, 78.5397…, 65.4497…`,"Careful: `4/3` in C is the integer division = 1! Write `4.0/3.0`."]},{n:5,chapter:`2.2`,title:`Pyramidenberechnung (fill in the gaps)`,de:`Lückentext: Volumen einer Pyramide mit konstanter Breite b = 5. Länge und Breite ganzzahlig, Höhe und Volumen Gleitkomma.`,en:`Fill in the gaps: l and b are integers (b constant 5), h and volume are floats.`,input:`4
2.5
`,code:ps`#include <stdio.h>

main()
{
    int l = 0;
    const int b = 5;
    float h = 0.0, volumen = 0.0;
    printf("Bitte geben Sie die Laenge l ein: ");
    scanf("%d", &l);
    printf("\nBitte geben Sie die Hoehe h ein: ");
    scanf("%f", &h);
    volumen = l * b * h / 3;
    printf("\nDas Volumen betraegt: %f", volumen);
}
`,answer:['Gaps: `int` l = 0; `const int` b = 5; `float` h = 0.0, volumen = 0.0; scanf(`"%d"`, &l); scanf(`"%f"`, &h); printf(…, `volumen`).',"Because h is a float, `l*b*h/3` is computed in floating point: 4·5·2.5/3 = 16.666667."]},{n:6,chapter:`2.2`,title:`Goldener Schnitt (Fibonacci)`,de:`Fibonacci-Folge bis n = 100 (f1 = f2 = 1, fn = fn-1 + fn-2) ausgeben und den Goldenen Schnitt fn/fn-1 berechnen.`,en:`Print the Fibonacci numbers up to n = 100 and the ratio fn / fn−1 → golden ratio 1.618034…`,code:ps`#include <stdio.h>

main()
{
    double f_alt = 1, f = 1, f_neu;   /* f100 has 21 digits: too big even for long long */
    int n;
    printf("f1 = 1\nf2 = 1\n");
    for (n = 3; n <= 100; n++)
    {
        f_neu = f + f_alt;
        f_alt = f;
        f = f_neu;
        printf("f%d = %.0f\n", n, f);
    }
    printf("Goldener Schnitt: %.10f\n", f / f_alt);
}
`,answer:[`The ratio converges quickly to Φ = (1 + √5)/2 = 1.6180339887…`,"f100 = 354 224 848 179 261 915 075 does not fit into a 64-bit integer (max ≈ 9.2·10¹⁸) – that is why the solution uses `double` (the last digits are then rounded)."]},{n:7,chapter:`2.3`,title:`Kurzaufgaben (operators)`,de:`1. Werte von x nach x = -5 + 5 * 4 - 2; x = 6 + 5 % 3 - 3; x = (-(6 * 5) % -4) / 2; x = (3 + 4) % 5 / 6;  2. a = 34, b = 65 vergleichen  3. explizite Umwandlung von 95.2166  4. 23 und 19 mit & | ^  5. Shiften  6. ++/--  7. Ausdruck → Anweisung`,en:`Short questions on operators – step through the program to check every value.`,code:ps`#include <stdio.h>

main()
{
    int x, a = 34, b = 65, ib;
    float fa = 95.2166, c;

    x = -5 + 5 * 4 - 2;          /* 13 */
    x = 6 + 5 % 3 - 3;           /* 5  */
    x = (-(6 * 5) % -4) / 2;     /* -1 */
    x = (3 + 4) % 5 / 6;         /* 0  */

    printf("a < b: %d, a >= b: %d, a == b: %d\n", a < b, a >= b, a == b);

    ib = (int) fa;               /* 95 */
    c = (float) ib;              /* 95.000000 */
    printf("b = %d, c = %f\n", ib, c);

    printf("23 & 19 = %d\n", 23 & 19);
    printf("23 | 19 = %d\n", 23 | 19);
    printf("23 ^ 19 = %d\n", 23 ^ 19);
}
`,answer:[`**1.** 13 · 5 · −1 (−30 % −4 = −2, −2/2 = −1) · 0 (7 % 5 = 2, 2/6 = 0).`,`**2.** a < b → 1 (true), a >= b → 0, a == b → 0.`,"**3.** `int b = (int) a;` → 95, `float c = (float) b;` → 95.000000 (the decimals are lost).",`**4.** 10111 & 10011 = 10011 = **19**; 10111 | 10011 = 10111 = **23**; 10111 ^ 10011 = 00100 = **4**.`,`**5.** Shift left by one = multiply by 2, shift right by one = (integer) divide by 2.`,"**6.** `++i` / `--i` prefix: change first, then use; `i++` / `i--` postfix: use the old value, then change.","**7.** By appending a semicolon: `x = 5` is an expression, `x = 5;` a statement."]},{n:8,chapter:`2.3`,title:`ALU`,de:`a = 4; b = 9; c = 5; d = 16 (jede Teilaufgabe mit diesen Startwerten): e = b+a; f = d/a; b *= c-a; g = b&c; h = a|c; i = a<<c; j = c>>b;`,en:`Each line starts again with a = 4, b = 9, c = 5, d = 16. Which value is correct?`,code:ps`#include <stdio.h>

main()
{
    int a = 4, b = 9, c = 5, d = 16;
    int e, f, g, h, i, j;
    e = b + a;      /* 13 */
    f = d / a;      /* 4 */
    b *= c - a;     /* 9 * (5-4) = 9 */
    b = 9;
    g = b & c;      /* 1001 & 0101 = 0001 = 1 */
    h = a | c;      /* 0100 | 0101 = 0101 = 5 */
    i = a << c;     /* 4 * 2^5 = 128 */
    j = c >> b;     /* 5 >> 9 = 0 */
    printf("e=%d f=%d b=%d g=%d h=%d i=%d j=%d\n", e, f, b, g, h, i, j);
}
`,answer:["e = 13 (a), f = 4 (d), b = 9 (c – `*=` multiplies by the WHOLE right side), g = 1 (b), h = 5 (a), i = 128 (none of the offered values: 4·2⁵), j = 0 (c)."]},{n:9,chapter:`2.3`,title:`Wahrheitstabelle (truth table)`,de:`Gegeben y = NOT( a·¬b·c + a·¬d + ¬c·d ). Berechnen Sie y für alle Kombinationen von a, b, c, d und geben Sie die Wahrheitstabelle aus.`,en:`Print the truth table of y = ¬(a·b̄·c + a·d̄ + c̄·d) for all 16 combinations.`,code:ps`#include <stdio.h>

main()
{
    int a, b, c, d, y;
    printf(" a b c d | y\n---------+--\n");
    for (a = 0; a <= 1; a++)
        for (b = 0; b <= 1; b++)
            for (c = 0; c <= 1; c++)
                for (d = 0; d <= 1; d++)
                {
                    y = !((a && !b && c) || (a && !d) || (!c && d));
                    printf(" %d %d %d %d | %d\n", a, b, c, d, y);
                }
}
`,answer:["`·` = `&&`, `+` = `||`, overbar = `!`. Four nested loops produce all 2⁴ = 16 rows.",`y = 1 for: 0000, 0010, 0011, 0100, 0110, 0111, 1111 – everything else 0.`]},{n:10,chapter:`2.4`,title:`Minimum und Maximum`,de:`Einen beliebig langen Vektor von Integerzahlen mit einer Schleife auf sein größtes und kleinstes Element untersuchen.`,en:`Find the smallest and the largest element of an int array with one loop.`,code:ps`#include <stdio.h>

main()
{
    int v[] = {17, -4, 23, 8, 42, 0, 15};
    int n = sizeof(v) / sizeof(v[0]);   /* number of elements */
    int i, min, max;
    min = v[0];
    max = v[0];
    for (i = 1; i < n; i++)
    {
        if (v[i] < min)
            min = v[i];
        if (v[i] > max)
            max = v[i];
    }
    printf("Minimum: %d, Maximum: %d\n", min, max);
}
`,answer:["Start with the first element as min AND max (not with 0 – the array could contain only negative numbers). `sizeof(v)/sizeof(v[0])` gives the element count."]},{n:11,chapter:`2.4`,title:`Struktogramm (switch with fall-through)`,de:`Zeichnen Sie zu dem Codestück ein Struktogramm: switch(x) { case 1: [Anweisung 1]  case 2: printf(…); scanf("%d",&y); if (y+x > 5) {[Anweisung 2]} else {[Anweisung 3]}  case 3: [Anweisung 4] }`,en:`Draw the Nassi–Shneiderman diagram. Open this in the visualizer and switch to the Struktogramm tab – it is generated from the code. Note the missing breaks!`,input:`2
4
`,code:ps`#include <stdio.h>

main()
{
    int x, y;
    scanf("%d", &x);
    switch (x)
    {
        case 1: printf("Anweisung 1\n");
        case 2: printf("Bitte eine weitere Zahl eingeben.\n");
                scanf("%d", &y);
                if (y + x > 5)
                {
                    printf("Anweisung 2\n");
                }
                else
                {
                    printf("Anweisung 3\n");
                }
        case 3: printf("Anweisung 4\n");
    }
}
`,answer:[`Struktogramm: a switch block with three columns (1, 2, 3). Because there is **no break**, case 1 continues into case 2 and case 2 into case 3 – the generated diagram marks this with "↓ no break".`,`Column 1: Anweisung 1 → continues. Column 2: output, input y, if-triangle (y+x > 5: Anweisung 2 | Anweisung 3) → continues. Column 3: Anweisung 4.`]},{n:12,chapter:`2.4`,title:`Bildschirmausgabe (nested loops)`,de:`Geben Sie an, was der Code auf den Bildschirm ausgibt.`,en:`What does this program print? Write your prediction, then check.`,predict:!0,code:ps`#include <stdio.h>
main()
{
int count1, count2;
int value;
for (count1 = 1; count1 <= 12; count1++)
    {
    for(count2 = 1; count2 <= 4; count2++)
        {
        value = count1 + count2;
        printf("%d ", value);
        }
    printf("\n");
    }
}
`,answer:["12 lines; line k contains k+1 … k+4: `2 3 4 5`, `3 4 5 6`, …, `13 14 15 16`."]},{n:13,chapter:`2.4`,title:`Schaltjahre (leap years)`,de:`Durch 4 teilbar → Schaltjahr; Ausnahme: durch 100 teilbar → kein Schaltjahr; Ausnahme der Ausnahme: durch 400 teilbar → doch Schaltjahr.`,en:`Decide whether an entered year is a leap year.`,input:`1900
`,code:ps`#include <stdio.h>

main()
{
    int jahr;
    printf("Jahreszahl: ");
    scanf("%d", &jahr);
    if ((jahr % 4 == 0 && jahr % 100 != 0) || jahr % 400 == 0)
        printf("\n%d ist ein Schaltjahr.\n", jahr);
    else
        printf("\n%d ist kein Schaltjahr.\n", jahr);
}
`,answer:["One condition: `(j % 4 == 0 && j % 100 != 0) || j % 400 == 0`. Test with 2024 (yes), 1900 (no), 2000 (yes), 2023 (no)."]},{n:14,chapter:`2.4`,title:`Quersumme (digit sum with input check)`,de:`Zahl zwischen 1 und 10000 einlesen; solange sie außerhalb liegt Fehlermeldung und erneute Eingabe; dann Quersumme berechnen und ausgeben. Struktogramm + Programm.`,en:`Read a number until it is in 1…10000, then print its digit sum. Look at the generated Struktogramm: a do-while (foot-controlled) for the input, a while for the digits.`,input:`0
20000
1234
`,code:ps`#include <stdio.h>

main()
{
    int zahl, summe = 0;
    do
    {
        printf("Bitte eine Zahl zwischen 1 und 10000 eingeben: ");
        scanf("%d", &zahl);
        if (zahl < 1 || zahl > 10000)
            printf("Fehler: Zahl ausserhalb des Bereichs!\n");
    } while (zahl < 1 || zahl > 10000);

    while (zahl > 0)
    {
        summe = summe + zahl % 10;   /* last digit */
        zahl = zahl / 10;            /* remove last digit */
    }
    printf("Quersumme: %d\n", summe);
}
`,answer:["`zahl % 10` is the last digit, `zahl / 10` cuts it off. 1234 → 4 + 3 + 2 + 1 = 10.",`The input check is a do-while: the user must enter at least once (non-rejecting loop).`]},{n:15,chapter:`2.4`,title:`Primfaktorzerlegung (prime factors)`,de:`Ganze Zahl zwischen 2 und 100 einlesen und als Produkt ihrer Primfaktoren ausgeben. Primzahlen 2 bis 47 in einem Vektor speichern. Beispiel: 12 = 2 * 2 * 3`,en:`Print a number 2…100 as product of its prime factors, using an array of the primes up to 47.`,input:`12
`,code:ps`#include <stdio.h>

main()
{
    int prim[15] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47};
    int zahl, rest, i = 0, erster = 1;
    printf("Zahl (2..100): ");
    scanf("%d", &zahl);
    rest = zahl;
    printf("\n%d = ", zahl);
    while (rest > 1 && i < 15)
    {
        if (rest % prim[i] == 0)
        {
            if (!erster)
                printf(" * ");
            printf("%d", prim[i]);
            erster = 0;
            rest = rest / prim[i];
        }
        else
            i++;
    }
    if (rest > 1)                 /* a prime > 47, e.g. 53 or 97 */
    {
        if (!erster)
            printf(" * ");
        printf("%d", rest);
    }
    printf("\n");
}
`,answer:["Divide by the same prime as long as possible, then go to the next prime. Primes > 47 (53 … 97) remain as `rest` – √100 = 10 means every number ≤ 100 has at most one such factor."]},{n:16,chapter:`2.5`,title:`Funktionen (questions + recursive sum)`,de:`1. Vier Vorteile von Funktionen  2. Drei Beispiele  3. Aufbau einer Funktion  4. Wozu return?  5. Rekursion vs. normale Aufrufe  6. Rekursive Funktion, die alle Zahlen von 0–100 addiert.`,en:`Theory questions and a recursive sum 0 + 1 + … + 100.`,code:ps`#include <stdio.h>

int summe(int n)
{
    if (n == 0)                /* base case */
        return 0;
    return n + summe(n - 1);   /* recursive case */
}

main()
{
    printf("Summe 0..100 = %d\n", summe(100));
}
`,answer:[`**1.** Clear structure, reuse (write once, call often), easier testing/debugging, smaller programs, teamwork (split the work), hide details.`,`**2.** Input of values with checking, output of a table/result, a calculation (e.g. factorial, average, sorting).`,"**3.** `rückgabetyp name(parameterliste) { lokale Variablen; Anweisungen; return wert; }`","**4.** `return` ends the function and passes a value back to the caller.",`**5.** A recursive function calls **itself**; every call gets its own stack frame with its own local variables; it needs a termination condition.`,`**6.** summe(100) = **5050** (watch 101 stack frames pile up in the visualizer).`]},{n:17,chapter:`2.5`,title:`Benzinverbrauch (fuel consumption)`,de:`Funktion Spritverbrauch(km, verbrauch/100km) → verbrauchte Liter. Funktion Tankinhalt(km, verbrauch, maxTank) → Restmenge. Hauptprogramm ruft beide auf. Alle Variablen double.`,en:`Two functions with double parameters and a main program that calls them.`,input:`450
6.5
50
`,code:ps`#include <stdio.h>
double Spritverbrauch(double, double);
double Tankinhalt(double, double, double);

main()
{
    double km, verbrauch, tank;
    printf("Gefahrene km: ");
    scanf("%lf", &km);
    printf("Normverbrauch (l/100 km): ");
    scanf("%lf", &verbrauch);
    printf("Maximaler Tankinhalt (l): ");
    scanf("%lf", &tank);
    printf("\nVerbraucht: %.2f l\n", Spritverbrauch(km, verbrauch));
    printf("Rest im Tank: %.2f l\n", Tankinhalt(km, verbrauch, tank));
}

double Spritverbrauch(double km, double verbrauch)
{
    return km * verbrauch / 100.0;
}

double Tankinhalt(double km, double verbrauch, double tank)
{
    return tank - Spritverbrauch(km, verbrauch);
}
`,answer:["450 km at 6.5 l/100 km → 29.25 l used; with a 50 l tank 20.75 l remain. Note `%lf` for double in scanf. Tankinhalt reuses Spritverbrauch."]},{n:18,chapter:`2.5`,title:`Potenzreihe (sine series)`,de:`Winkel zwischen −90° und +90° einlesen, sin(α) über die Potenzreihe Σ (−1)ⁿ x^(2n+1)/(2n+1)! bis n = 5 berechnen – mit eigenen Funktionen für Fakultät und Potenz, nur lokale Variablen.`,en:`Compute sin(α) with the Taylor series up to n = 5, using your own factorial and power functions.`,input:`30
`,code:ps`#include <stdio.h>

double fakultaet(int n)
{
    double f = 1;
    int i;
    for (i = 2; i <= n; i++)
        f = f * i;
    return f;
}

double potenz(double x, int n)
{
    double p = 1;
    int i;
    for (i = 0; i < n; i++)
        p = p * x;
    return p;
}

double sinus(double x)
{
    double summe = 0;
    int n;
    for (n = 0; n <= 5; n++)
        summe = summe + potenz(-1, n) * potenz(x, 2 * n + 1) / fakultaet(2 * n + 1);
    return summe;
}

main()
{
    double winkel, x;
    printf("Winkel in Grad (-90..90): ");
    scanf("%lf", &winkel);
    x = winkel * 3.14159265358979 / 180.0;    /* degrees -> radians */
    printf("\nsin(%.1f) = %f\n", winkel, sinus(x));
}
`,answer:[`The series needs the angle in **radians**: x = α·π/180. sin(30°) = 0.500000, sin(90°) = 1.000000, sin(−45°) = −0.707107 (6 terms are already very precise for |x| ≤ π/2).`]},{n:19,chapter:`2.6`,title:`Lebensdauer und Sichtbarkeit`,de:`a) Lebensdauer und Sichtbarkeit der Variablen markieren. b) Was gibt Zeile 28 aus, wenn l = 5 und b = 9 eingegeben werden?`,en:`Which value does line 28 print for l = 5, b = 9? Predict, then step through and watch the two variables named Flaeche.`,predict:!0,input:`5
9
`,code:ps`#include <stdio.h>
/* Beispielprogramm lokale/globale Variablen */

int Flaeche = 0;
int quadrat(int x)
{
    int Flaeche = x * x;
    return Flaeche;
}

int rechteck(int x, int y)
{
    Flaeche = x * y;
    return Flaeche;
}

int main()
{
int l = 0, b = 0;
printf("Bitte geben Sie die Kantenlaenge des Quadrats ein: \n");
scanf ("%d",&l);
printf("Bitte geben Sie die Breite des Rechtecks ein\n");
printf("(die Laenge entspricht der Kantenlaenge des Quadrats): \n");
scanf ("%d",&b);

printf("\nFlaeche des Rechtecks: %d \n", rechteck(l,b));
printf("Flaeche des Quadrats: %d \n", quadrat(l));
printf("Die Variable Flaeche hat den Wert: %d \n", Flaeche);
return 0;
}
`,answer:[`**Line 28 prints 45.** rechteck() writes the GLOBAL Flaeche (5·9 = 45). quadrat() has its own LOCAL Flaeche (25) that covers the global one and dies when quadrat returns.`,`Lifetime: global Flaeche – whole program; local Flaeche – during quadrat(); x, y – during their function call; l, b – during main().`,`Visibility: the global Flaeche is not visible inside quadrat() (covered).`]},{n:20,chapter:`2.6`,title:`lokal und global`,de:`Lebensdauer der Variablen markieren und angeben, ob lokal oder global.`,en:`Mark lifetime and local/global for every variable.`,input:`1
3
4
`,code:ps`#include <stdio.h>
int x;
int add(int a, int b)
{
    int c;
    c = a + b;
    return (c);
}
int sub(int a, int b)
{
    int c;
    c = a - b;
    return (c);
}
main()
{
int zahl1,zahl2;
printf("Bitte eine Zahl eingeben 1: Addition 2: Subtraktion:\n");
scanf ("%d",&x);
switch (x)
{
case 1:
    {
    printf("Bitte zwei Zahlen eingeben:\n");
    scanf ("%d",&zahl1);
    scanf ("%d",&zahl2);
    printf("Die Summe beider Zahlen ist: %d\n", add(zahl1, zahl2));
    break;
    }
case 2:
    {
    printf("Bitte zwei Zahlen eingeben:\n");
    scanf ("%d",&zahl1);
    scanf ("%d",&zahl2);
    printf("Die Differenz beider Zahlen ist: %d\n", sub(zahl1, zahl2));
    break;
    }
}
}
`,answer:["`x` – **global**, lives during the whole program (data segment, starts as 0).","`a`, `b`, `c` in add() – **local** (parameters/local variable), live only during a call of add(). The `a`, `b`, `c` of sub() are different variables with the same names.","`zahl1`, `zahl2` – **local** in main(), live as long as main runs (the whole program, but visible only in main).",`In the Speicherbelegungsplan tab you can see exactly when each variable exists.`]},{n:21,chapter:`2.6`,title:`Überlagerung (which a?)`,de:`a) Welche Ausgabe erfolgt? b) Welche Variable a wird jeweils ausgegeben?`,en:`Predict the six output lines and say which a is printed each time.`,predict:!0,code:ps`#include<stdio.h>
void func1(void);
void func2(void);
void func3(int);
int a=3;
void main(void)
{
    int a=2;
    func1();
    func2();
    func3(a);
    func1();
    func2();
    func3(a);
}
void func1(void) {
    printf("\nfunc1: a=%d", a);
    a++;
}
void func2(void) {
    int a=0;
    printf("\nfunc2: a=%d", a++);
    printf("\nfunc2: a=%d", ++a);
}
void func3(int a) {
    printf("\nfunc3: a=%d", a);
    a += 10;
}
`,answer:[`func1: a=3 – the **global** a (main's a is not visible in func1); afterwards the global a is 4.`,`func2: a=0, func2: a=2 – func2's **own local** a, created anew with 0 on every call (postfix prints 0, then a is 1; prefix makes it 2 and prints 2).`,"func3: a=2 – the **parameter** a, a copy of main's a (2). `a += 10` changes only the copy.",`func1: a=4 – global a again (now 4, then 5). func2: a=0 / a=2 again. func3: a=2 again.`]},{n:22,chapter:`2.7`,title:`Zeiger (pointers)`,de:`1. Zeiger m auf int definieren  2. Array n mit zehn Zeigern auf int  3. Ausgabe des Programms?`,en:`Define pointers and predict the output of the small program.`,predict:!0,code:ps`#include <stdio.h>
main()
{
    int *x;
    int a=4, b=450, c=7;
    c = a+b;
    x = &a;
    *x = 17;
    b = a+c;
    printf("b = %d \n", b);
}
`,answer:["**1.** `int *m;`","**2.** `int *n[10];`","**3.** `b = 471` – c = 4 + 450 = 454; x points to a, so `*x = 17` sets a to 17; b = 17 + 454 = 471."]},{n:23,chapter:`2.7`,title:`Ausgaben mit Zeigern`,de:`a) Ausgabe mit Zeiger auf Zeiger (Wert = 1234). b) Ausgabe von ip, &*ip, *&ip, &*&*ip, *&*&ip – was bedeutet sie?`,en:`Predict both outputs. In part b every line prints the same address – why?`,predict:!0,code:ps`#include <stdio.h>

int main()
{
    int Wert = 1234;
    int *Zeiger_auf_Wert = &Wert;
    int **Zeiger_auf_Zeiger = &Zeiger_auf_Wert;

    printf(" Wert = %i\n", Wert);
    printf(" *Zeiger_auf_Wert = %i\n", *Zeiger_auf_Wert);
    printf("**Zeiger_auf_Zeiger = %i\n", **Zeiger_auf_Zeiger);
    return 0;
}
`,answer:["a) All three lines print **1234**: `*Zeiger_auf_Wert` follows one arrow, `**Zeiger_auf_Zeiger` follows two arrows.",'b) All five lines print the **address of i** (e.g. 0xAAAA): `&` and `*` are inverse operations and cancel each other out – `&*ip` = ip, `*&ip` = ip. (Run the example "Übung 23: pointer to pointer, &* and *&" in the visualizer.)']},{n:24,chapter:`2.7`,title:`Fragen zu Zeigern`,de:`1. Wann inkrementiert/dekrementiert man Zeiger?  2. Beispiel, wo ein Zeiger unerlässlich ist  3. Was wurde deklariert: int *b[4][3]; int **a[4] = {b[0],b[1],b[2],b[3]};  4. Warum ist int *pt; *pt = 5; gefährlich?`,en:`Pointer theory. The program shows question 4 – it crashes.`,code:ps`#include <stdio.h>

main()
{
    int *pt;        /* contains a random address! */
    *pt = 5;        /* writes 5 to that random address */
    printf("never reached\n");
}
`,answer:[`**1.** When the pointer walks through an **array** (or a string) – p++ moves to the next element.`,`**2.** Call by reference (a function must change variables of the caller, e.g. swap, scanf), passing arrays, dynamic memory (malloc), linked lists/trees.`,"**3.** `b` is a 4×3 array of pointers to int; `a` is an array of 4 pointers to pointer to int, initialised with the addresses of the 4 rows of b (each `b[i]` is an array of 3 `int*` and decays to `int**`).","**4.** `pt` is not initialised – it contains a random address. `*pt = 5` writes into an unknown memory location: it can overwrite other data or crash the program (segmentation fault). Always initialise: `int x; int *pt = &x;` or `pt = NULL;`."]},{n:25,chapter:`2.7`,title:`Rechnen mit Zeigern`,de:`Berechnen Sie per Hand die Werte der Variablen und Zeiger, die sich verändern.`,en:`Compute by hand. The printf at the end is added so you can check: predict "a=? b=?".`,predict:!0,code:ps`#include <stdio.h>
main()
{
int a=2, b=5, *c, *d;
c=&a;
d=&b;
a = *c * *d;
*d -= 3;
b = a * b;
c = d;
b = 7;
a = *c + *d;
printf("a=%d b=%d\n", a, b);
}
`,answer:[`c → a, d → b. a = 2·5 = **10**; *d −= 3 → b = **2**; b = 10·2 = **20**; c = d → both point to b; b = **7**; a = 7 + 7 = **14**.`,`End: a = 14, b = 7, c and d both hold the address of b.`]},{n:26,chapter:`2.7`,title:`Zeiger auf Vektoren`,de:`Vektor mit 12 float-Werten; Ausgabefunktion; Funktion für Mittelwerte benachbarter Paare in einen zweiten Vektor (Vector2[0] = 0, Vector2[n] = (V1[n] + V1[n−1]) / 2.0); beide Vektoren nur in main, Funktionen per call by reference.`,en:`Print a float array with a function, compute neighbour averages into a second array – both arrays are passed by reference.`,code:ps`#include <stdio.h>
#define N 12

void ausgabe(float *v, int n)
{
    int i;
    for (i = 0; i < n; i++)
        printf("%6.3f\n", v[i]);
    printf("\n");
}

void mittelwerte(float *v1, float *v2, int n)
{
    int i;
    v2[0] = 0;
    for (i = 1; i < n; i++)
        v2[i] = (v1[i] + v1[i - 1]) / 2.0;
}

main()
{
    float Vector1[N] = {1.01, -3.0, 2.2, 5.12, 6.9, 2.43, 1.21, 5.9, 2.0, -4.0, 6.9, -2.24};
    float Vector2[N];
    ausgabe(Vector1, N);
    mittelwerte(Vector1, Vector2, N);
    ausgabe(Vector2, N);
}
`,answer:["The array name is the address of the first element, so `ausgabe(Vector1, N)` passes only an address – the function works on the original (call by reference).",`Vector2 = 0, −0.995, −0.400, 3.660, 6.010, 4.665, 1.820, 3.555, 3.950, −1.000, 1.450, 2.330.`]},{n:27,chapter:`2.8`,title:`Ein- und Ausgaben`,de:`1. Bibliothek für Ein-/Ausgabe  2. Je ein Befehl  3. "Gebaeude A: --, Gebaeude B: --" mit int hoehe_1 und double hoehe_2  4. %f für 8 Stellen mit 2 Nachkommastellen / 10 Stellen ohne Nachkommastellen  5. printf/scanf vs. sprintf/sscanf`,en:`I/O theory with a demo program.`,code:ps`#include <stdio.h>

main()
{
    int hoehe_1 = 120;
    double hoehe_2 = 87.456;
    char puffer[60];
    int zahl;

    printf("Gebaeude A: %d, Gebaeude B: %f\n", hoehe_1, hoehe_2);
    printf("[%8.2f]\n", hoehe_2);
    printf("[%10.0f]\n", hoehe_2);

    sprintf(puffer, "A=%d", hoehe_1);   /* writes into a string */
    printf("puffer enthaelt: %s\n", puffer);
    sscanf(puffer, "A=%d", &zahl);      /* reads from a string */
    printf("zahl = %d\n", zahl);
}
`,answer:["**1.** `stdio.h` (standard input/output).","**2.** Input: `scanf()`, `getchar()`, `gets()`; output: `printf()`, `putchar()`, `puts()`.",'**3.** `printf("Gebaeude A: %d, Gebaeude B: %f", hoehe_1, hoehe_2);`',"**4.** `%8.2f` (8 characters in total including the point, 2 decimals); `%10.0f` (10 characters, no decimals).",`**5.** printf/scanf write to the screen / read from the keyboard; sprintf/sscanf write into / read from a **string** (char array) in memory – e.g. to build text or convert text into numbers.`]},{n:28,chapter:`2.8`,title:`Formatierte Ausgaben`,de:`Fall 1: :Softwaretechnik: / :Software: / : Softwaretechnik: / :Software :   Fall 2: Pi = 3.141592 / Pi = 3.142 / Pi = 3`,en:`Produce exactly these outputs with width and precision.`,code:ps`#include <stdio.h>

main()
{
    char s[] = "Softwaretechnik";
    float pi = 3.141592;

    printf(":%s:\n", s);
    printf(":%.8s:\n", s);
    printf(":%16s:\n", s);
    printf(":%-9.8s:\n", s);

    printf("Pi = %f\n", pi);
    printf("Pi = %.3f\n", pi);
    printf("Pi = %.0f\n", pi);
}
`,answer:["`%.8s` prints at most 8 characters; `%16s` uses 16 positions (1 space + 15 letters, right-aligned); `%-9.8s` 8 characters left-aligned in 9 positions.","`%f` gives 6 decimals by default; `%.3f` rounds to 3.142; `%.0f` to 3."]},{n:29,chapter:`2.8`,title:`Formatierte Ausgabefunktion (sort prices)`,de:`Vektor [12.99, 11.95, 2.50, 99.95, 1.95, 2.5, 10.2] in main; Funktion sortiert von groß nach klein und gibt im Format XX.XX EURO untereinander aus (keine führenden Nullen, immer zwei Nachkommastellen).`,en:`Sort descending in a function and print each price as XX.XX EURO.`,code:ps`#include <stdio.h>

void sortiereUndGibAus(float *v, int n)
{
    int i, j;
    float h;
    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (v[j] < v[j + 1])        /* descending: bigger to the front */
            {
                h = v[j];
                v[j] = v[j + 1];
                v[j + 1] = h;
            }
    for (i = 0; i < n; i++)
        printf("%5.2f EURO\n", v[i]);
}

main()
{
    float preise[] = {12.99, 11.95, 2.50, 99.95, 1.95, 2.5, 10.2};
    sortiereUndGibAus(preise, 7);
}
`,answer:['Bubble sort with `<` sorts descending. `%5.2f` = 5 characters with 2 decimals: "99.95", " 2.50" (a space instead of a leading zero).']},{n:30,chapter:`2.9`,title:`malloc & co.`,de:`Beschreiben Sie malloc(), calloc(), realloc(), free() und was ihnen übergeben wird.`,en:`Explain the four functions of dynamic memory.`,code:ps`#include <stdio.h>
#include <stdlib.h>

main()
{
    int *p = (int *) malloc(3 * sizeof(int));    /* 12 bytes, garbage */
    int *q = (int *) calloc(3, sizeof(int));     /* 3 ints, all 0 */
    p[0] = 1; p[1] = 2; p[2] = 3;
    p = (int *) realloc(p, 5 * sizeof(int));     /* now 5 ints, first 3 kept */
    p[4] = 5;
    printf("%d %d %d\n", p[0], q[2], p[4]);
    free(p);
    free(q);
}
`,answer:["**malloc(size)** – reserves `size` bytes on the heap, contents undefined; returns a void pointer to the block or NULL.","**calloc(n, size)** – reserves n elements of `size` bytes each and sets all bytes to 0.","**realloc(ptr, newsize)** – changes the size of an existing block to `newsize` bytes; the contents are kept, the block may move (returns the new address).",`**free(ptr)** – releases a block obtained from malloc/calloc/realloc; afterwards ptr must not be used.`]},{n:31,chapter:`2.9`,title:`Dynamisch Speicherplatz anfordern`,de:`Zwei ganze Zahlen einlesen und den Mittelwert ausgeben. Nur int-Variablen, ausschließlich dynamisch angelegt; Mittelwert evtl. mit Nachkommastelle – ohne float! Speicher am Ende freigeben.`,en:`Average of two integers with only dynamically allocated ints and no float.`,input:`7
4
`,code:ps`#include <stdio.h>
#include <stdlib.h>

int main()
{
    int *a = (int *) malloc(sizeof(int));
    int *b = (int *) malloc(sizeof(int));
    int *summe = (int *) malloc(sizeof(int));
    if (a == NULL || b == NULL || summe == NULL)
        return 1;
    printf("Erste Zahl: ");
    scanf("%d", a);              /* a already IS an address - no & */
    printf("Zweite Zahl: ");
    scanf("%d", b);
    *summe = *a + *b;
    printf("\nMittelwert: %d.%d\n", *summe / 2, (*summe % 2) * 5);
    free(a);
    free(b);
    free(summe);
    return 0;
}
`,answer:["The mean of two integers is either whole or ends in .5. Integer part: `summe / 2`, decimal: `(summe % 2) * 5`. 7 and 4 → 5.5.",`(For negative sums the sign of the remainder needs extra care – a nice exam follow-up question.)`]},{n:32,chapter:`2.10`,title:`Zoo`,de:`Datenstruktur für die Tiere eines Zoos: Name, Geburtstag, Ankunftsdatum, Art, Rasse, ID. Zwei Datensätze füllen (strcpy). Vom ersten Tier Name, Geburtstag und Art, vom zweiten Name und Rasse ausgeben.`,en:`Design a struct (with a nested date struct), fill two animals and print selected fields.`,code:ps`#include <stdio.h>
#include <string.h>

struct datum {
    int tag, monat, jahr;
};

struct tier {
    int id;
    char name[20];
    char art[20];
    char rasse[20];
    struct datum geburtstag;
    struct datum ankunft;
};

main()
{
    struct tier zoo[2];

    zoo[0].id = 1;
    strcpy(zoo[0].name, "Leo");
    strcpy(zoo[0].art, "Loewe");
    strcpy(zoo[0].rasse, "Berberloewe");
    zoo[0].geburtstag.tag = 3;
    zoo[0].geburtstag.monat = 4;
    zoo[0].geburtstag.jahr = 2018;
    zoo[0].ankunft.tag = 1;
    zoo[0].ankunft.monat = 9;
    zoo[0].ankunft.jahr = 2019;

    zoo[1].id = 2;
    strcpy(zoo[1].name, "Rex");
    strcpy(zoo[1].art, "Hund");
    strcpy(zoo[1].rasse, "Dackel");
    zoo[1].geburtstag.tag = 15;
    zoo[1].geburtstag.monat = 1;
    zoo[1].geburtstag.jahr = 2021;
    zoo[1].ankunft = zoo[1].geburtstag;

    printf("%s, geboren am %d.%d.%d, Art: %s\n", zoo[0].name, zoo[0].geburtstag.tag, zoo[0].geburtstag.monat, zoo[0].geburtstag.jahr, zoo[0].art);
    printf("%s, Rasse: %s\n", zoo[1].name, zoo[1].rasse);
}
`,answer:["Strings in structs are char arrays – they cannot be assigned with `=`, use `strcpy`. Nested access: `zoo[0].geburtstag.jahr`. A whole struct CAN be assigned: `zoo[1].ankunft = zoo[1].geburtstag;`."]},{n:33,chapter:`2.10`,title:`Primfaktorzerlegung mit dynamischer Liste`,de:`Wie Aufgabe 15, aber die Primfaktoren in einer dynamisch erzeugten Liste speichern; eigene Funktionen zum Hinzufügen und zur Ausgabe; Primzahlen 2 bis 97 im Vektor. Beispiel: 84 = 2 * 2 * 3 * 7`,en:`Store the prime factors in a linked list on the heap; one function appends, one prints.`,input:`84
`,code:ps`#include <stdio.h>
#include <stdlib.h>

struct element {
    int faktor;
    struct element *next;
};

struct element *anfuegen(struct element *anker, int f)
{
    struct element *neu, *p;
    neu = (struct element *) malloc(sizeof(struct element));
    neu->faktor = f;
    neu->next = NULL;
    if (anker == NULL)
        return neu;
    p = anker;
    while (p->next != NULL)
        p = p->next;
    p->next = neu;
    return anker;
}

void ausgeben(int zahl, struct element *p)
{
    printf("%d = ", zahl);
    while (p != NULL)
    {
        printf("%d", p->faktor);
        if (p->next != NULL)
            printf(" * ");
        p = p->next;
    }
    printf("\n");
}

main()
{
    int prim[] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
                  53, 59, 61, 67, 71, 73, 79, 83, 89, 97};
    int anzahl = sizeof(prim) / sizeof(prim[0]);
    int zahl, rest, i = 0;
    struct element *anker = NULL;
    printf("Zahl (2..100): ");
    scanf("%d", &zahl);
    rest = zahl;
    while (rest > 1 && i < anzahl)
    {
        if (rest % prim[i] == 0)
        {
            anker = anfuegen(anker, prim[i]);
            rest = rest / prim[i];
        }
        else
            i++;
    }
    ausgeben(zahl, anker);
}
`,answer:["Each factor is a heap block `{faktor, next}`; `anker` points to the first one, the last has `next = NULL`. In the memory view you can follow the arrows from block to block.",`The list uses exactly as much memory as there are factors.`]},{n:34,chapter:`2.10`,title:`Baumstruktur (binary tree)`,de:`Neun ganze Zahlen einlesen und dynamisch in einem Binärbaum speichern (Zeiger "Anker", left/right; kleinere links, größere rechts, gleiche ignorieren). Rekursive Funktion zur Ausgabe.`,en:`Insert 9 numbers into a binary search tree and print it recursively.`,input:`50 30 70 20 40 60 80 30 65
`,code:ps`#include <stdio.h>
#include <stdlib.h>

struct knoten {
    int zahl;
    struct knoten *left;
    struct knoten *right;
};

struct knoten *einfuegen(struct knoten *k, int z)
{
    if (k == NULL)
    {
        k = (struct knoten *) malloc(sizeof(struct knoten));
        k->zahl = z;
        k->left = NULL;
        k->right = NULL;
    }
    else if (z < k->zahl)
        k->left = einfuegen(k->left, z);
    else if (z > k->zahl)
        k->right = einfuegen(k->right, z);
    /* equal: ignore */
    return k;
}

void ausgabe(struct knoten *k)
{
    if (k == NULL)
        return;
    ausgabe(k->left);
    printf("%d\n", k->zahl);
    ausgabe(k->right);
}

main()
{
    struct knoten *Anker = NULL;
    int i, z;
    for (i = 0; i < 9; i++)
    {
        scanf("%d", &z);
        Anker = einfuegen(Anker, z);
    }
    ausgabe(Anker);
}
`,answer:[`Insertion walks down from the Anker: smaller → left, bigger → right, until a NULL place is found. The duplicate 30 is ignored, so 8 nodes exist.`,`Printing left subtree – node – right subtree gives the numbers sorted: 20 30 40 50 60 65 70 80.`]}],$=String.raw,hs=[{id:`2.1`,title:`2.1 First programs`},{id:`2.2`,title:`2.2 Data types & arrays`},{id:`2.3`,title:`2.3 Operators & bit operations`},{id:`2.4`,title:`2.4 Control structures`},{id:`2.5`,title:`2.5 Functions & recursion`},{id:`2.6`,title:`2.6 Storage classes & scope`},{id:`2.7`,title:`2.7 Pointers`},{id:`2.8`,title:`2.8 Input / output`},{id:`2.9`,title:`2.9 Dynamic memory`},{id:`2.10`,title:`2.10 Structs, lists, trees`},{id:`algo`,title:`Algorithms on arrays (sort, search)`}],gs=[{id:`hello`,chapter:`2.1`,title:`Hello World`,slides:`Folie 78`,watch:`main() is called by the operating system; printf writes to the output; \\n starts a new line.`,code:$`/* Mein erstes Programm */
#include <stdio.h>

main()
{
    printf("Hello World!\n");
}
`},{id:`mittelwert`,chapter:`2.1`,title:`Average of two numbers (Beispiel 2)`,slides:`Folien 82–92`,input:`7
4
`,watch:`Each variable is a drawer (Schublade) with a name, a type and an address. scanf needs the ADDRESS &zahl1 to know which drawer to fill. Note 2.0 – with /2 the result would be cut to an integer!`,code:$`/* Berechnung des Mittelwerts zweier Zahlen */
#include <stdio.h>

main()
{
    int zahl1, zahl2;
    float mittelwert;

    printf("Bitte geben Sie die erste Zahl ein: ");
    scanf("%d", &zahl1);
    printf("Bitte geben Sie die zweite Zahl ein: ");
    scanf("%d", &zahl2);

    mittelwert = (zahl1 + zahl2) / 2.0;
    printf("Der Mittelwert ist: %f\n", mittelwert);
}
`},{id:`wurzel`,chapter:`2.1`,title:`Square root with if/else (Beispiel 3)`,slides:`Folien 93–94`,input:`-9
`,watch:`The if condition decides which branch runs. Try a positive number in the input box.`,code:$`/* Programm: Quadratwurzel und Ausgabe */
#include <stdio.h>
#include <math.h>

main()
{
    double x;
    printf("Zahl: ");
    scanf("%lf", &x);
    if (x >= 0)
        printf("Wurzel von %f ist %f\n", x, sqrt(x));
    else
        printf("Keine Wurzel aus negativen Zahlen!\n");
}
`},{id:`zaehlschleife`,chapter:`2.1`,title:`Counting loop (Beispiel 4)`,slides:`Folie 95`,watch:`i changes every pass – watch its box update and the condition step before every pass.`,code:$`/* Programm: Zaehlschleife und Ausgabe */
#include <stdio.h>

main()
{
    int i;
    for (i = 1; i <= 10; i++)
    {
        printf("i = %d\n", i);
    }
}
`},{id:`sizeof`,chapter:`2.2`,title:`How many bytes does each type need?`,slides:`Folien 108–115`,watch:`The sizes match the lecture's 64-bit machine (Folie 115). In the memory view each house is as wide as its type.`,code:$`#include <stdio.h>

main()
{
    char c = 'A';
    short s = 1;
    int i = 2;
    long l = 3;
    float f = 4.5;
    double d = 6.25;

    printf("Anzahl Bytes char: %d\n", (int) sizeof(char));
    printf("Anzahl Bytes short: %d\n", (int) sizeof(short));
    printf("Anzahl Bytes int: %d\n", (int) sizeof(int));
    printf("Anzahl Bytes long: %d\n", (int) sizeof(long));
    printf("Anzahl Bytes long long: %d\n", (int) sizeof(long long));
    printf("Anzahl Bytes float: %d\n", (int) sizeof(float));
    printf("Anzahl Bytes double: %d\n", (int) sizeof(double));
    printf("Anzahl Bytes long double: %d\n", (int) sizeof(long double));
}
`},{id:`zeichen`,chapter:`2.2`,title:`Characters are numbers (ASCII)`,slides:`Folien 116–117`,watch:`'9' is stored as 57, '0' as 48 – so '9' - '0' = 9. %c and %d print the SAME bits differently.`,code:$`#include <stdio.h>

main()
{
    char s = '9';   /* s ist ein Zeichen, gespeichert wird 57 */
    int z;
    int i;

    z = s - '0';    /* z bekommt den Wert 57 - 48 = 9 */
    printf("%d\n", z);

    i = 49;
    printf("%d\n", i);
    printf("%c\n", i);
    printf("%c\n", '1');
    printf("%c%c%c\n", 72, 105, 33);
}
`},{id:`overflow`,chapter:`2.2`,title:`Value ranges & overflow`,slides:`Folien 108–109`,watch:`A short has 16 bits: 32767 + 1 wraps around to -32768. unsigned char: 255 + 1 = 0. Switch on 'binary' in the memory view to see the bits.`,code:$`#include <stdio.h>

main()
{
    short s = 32767;
    unsigned char u = 255;
    int big = 2147483647;

    s = s + 1;
    u = u + 1;
    big = big + 1;
    printf("short: %d\n", s);
    printf("unsigned char: %d\n", u);
    printf("int: %d\n", big);
}
`},{id:`float-precision`,chapter:`2.2`,title:`Floating point is not exact (IEEE 754)`,slides:`Folien 111–113`,watch:`0.1 has no exact binary representation. float keeps ~7 digits, double ~15. Never compare floats with ==.`,code:$`#include <stdio.h>

main()
{
    float f = 0.1;
    double d = 0.1;
    float summe = 0.0;
    int i;

    printf("float  0.1 = %.20f\n", f);
    printf("double 0.1 = %.20f\n", d);
    for (i = 0; i < 10; i++)
        summe = summe + 0.1;
    printf("10 x 0.1 = %.10f\n", summe);
    if (summe == 1.0)
        printf("gleich 1\n");
    else
        printf("NICHT gleich 1!\n");
}
`},{id:`array-basics`,chapter:`2.2`,title:`Arrays: a row of houses`,slides:`Folien 118–123`,watch:`int a[4] reserves 4 neighbouring ints. Indices run from 0 to 3; the addresses grow by 4 (sizeof int). a[4] does not exist – C does not check that!`,code:$`#include <stdio.h>

main()
{
    int a[4];
    int i;

    a[0] = 4;
    a[1] = 7;
    a[2] = 3;
    a[3] = 12;

    for (i = 0; i < 4; i++)
    {
        printf("a[%d] = %d\n", i, a[i]);
    }
}
`},{id:`array-init`,chapter:`2.2`,title:`Initialising arrays & 2D arrays`,slides:`Folien 120–121`,watch:`Missing values become 0; int d[] gets its size from the list. A 2D array is stored row by row (zeilenweise) – look at the addresses.`,code:$`#include <stdio.h>

main()
{
    int a[3] = {1, 2, 3};
    int b[2][3] = { {1, 2, 3}, {4, 5, 6} };
    int c[5] = {0};
    int d[] = {0, 1, 2, 3};
    int i, j;

    for (i = 0; i < 2; i++)
    {
        for (j = 0; j < 3; j++)
            printf("%d ", b[i][j]);
        printf("\n");
    }
    printf("sizeof(d) = %d bytes\n", (int) sizeof(d));
}
`},{id:`string`,chapter:`2.2`,title:`Strings are char arrays with \\0`,slides:`Folien 118, 122`,watch:`Every character is one byte; the string ends with '\\0' (the byte 0). strasse[15] is the space.`,code:$`#include <stdio.h>

main()
{
    char strasse[30] = "Muensterstrasse 156";
    char name[8] = "hallo";

    printf("\nStrasse: %s\n", strasse);
    printf("strasse[0]: %c\n", strasse[0]);
    printf("strasse[1]: %c\n", strasse[1]);
    printf("strasse[15]: %c\n", strasse[15]);
    printf("strasse[16]: %c\n", strasse[16]);
    name[0] = 'H';
    printf("%s\n", name);
}
`},{id:`const-define`,chapter:`2.2`,title:`Constants: const and #define`,slides:`Folien 125–127`,watch:`#define is replaced by the preprocessor BEFORE compiling (no memory). const variables live in memory but are read-only. 012 is octal (= 10), 0xA is hex (= 10).`,code:$`#include <stdio.h>
#define PI 3.1415

main()
{
    const int kilo = 1000;
    const int zahl_zehn_oktal = 012;
    const int zahl_zehn_hex = 0xA;
    float r = 2.0;

    printf("Umfang: %f\n", 2 * PI * r);
    printf("%d %d %d\n", kilo, zahl_zehn_oktal, zahl_zehn_hex);
    /* kilo = 5;   <- remove the comment: error, kilo is read-only */
}
`},{id:`arith`,chapter:`2.3`,title:`Arithmetic: / and % with integers`,slides:`Folien 133–134`,watch:`Integer division cuts off the remainder (7/2 = 3). % gives the remainder: 31 % 7 = 3 because 31 = 4·7 + 3.`,code:$`#include <stdio.h>

main()
{
    int a = 31, b = 7;
    float x;

    printf("%d / %d = %d\n", a, b, a / b);
    printf("%d %% %d = %d\n", a, b, a % b);
    x = 7 / 2;
    printf("7 / 2   = %f\n", x);
    x = 7 / 2.0;
    printf("7 / 2.0 = %f\n", x);
}
`},{id:`ub7`,chapter:`2.3`,title:`Übung 7: precedence (Punkt vor Strich)`,slides:`Folien 133–157`,watch:`Step through and read the evaluation list: it shows in which ORDER the operators are applied.`,code:$`#include <stdio.h>

main()
{
    int x;
    x = -5 + 5 * 4 - 2;
    printf("%d\n", x);
    x = 6 + 5 % 3 - 3;
    printf("%d\n", x);
    x = (-(6 * 5) % -4) / 2;
    printf("%d\n", x);
    x = (3 + 4) % 5 / 6;
    printf("%d\n", x);
}
`},{id:`ub8`,chapter:`2.3`,title:`Übung 8: ALU – arithmetic & bit operators`,slides:`Folien 144–154`,watch:`Every bit operation is shown as a column calculation in binary. a<<c shifts 4 by 5 places: 4·2⁵ = 128.`,code:$`#include <stdio.h>

main()
{
    int a = 4, b = 9, c = 5, d = 16;
    int e, f, g, h, i, j;

    e = b + a;
    f = d / a;
    b *= c - a;
    g = b & c;
    h = a | c;
    i = a << c;
    j = c >> b;
    printf("e=%d f=%d b=%d g=%d h=%d i=%d j=%d\n", e, f, b, g, h, i, j);
}
`},{id:`bitops`,chapter:`2.3`,title:`Bit operators & | ^ ~ << >>`,slides:`Folien 144–153`,watch:`Read the bit tables in the explanation panel: & keeps a 1 only where BOTH have 1, | where at least one has 1, ^ where exactly one has 1. Shifting left by 1 = ×2, right by 1 = ÷2.`,code:$`#include <stdio.h>

main()
{
    int a = 10, b = 12, c;
    unsigned char u;

    c = a & b;      /* 1010 & 1100 = 1000 */
    c = a | b;      /* 1010 | 1100 = 1110 */
    c = a ^ b;      /* 1010 ^ 1100 = 0110 */
    c = ~9;         /* every bit flipped */
    c = 14 ^ 3;

    u = 8;          /* 0000 1000 */
    u = u << 3;     /* 0100 0000 = 64 */
    u = 128;        /* 1000 0000 */
    u = u << 1;     /* overflow: 0000 0000 */
    u = 8;
    u = u >> 3;     /* 0000 0001 */
    printf("%d %d\n", c, u);
}
`},{id:`bitmask`,chapter:`2.3`,title:`Bit masks: test, set, clear, toggle`,slides:`Folien 146–151`,watch:`x & 1 tests the lowest bit (even/odd). OR sets bits, AND with ~mask clears, XOR toggles. This is how microcontroller registers are programmed.`,code:$`#include <stdio.h>

main()
{
    unsigned char reg = 0x12;   /* 0001 0010 */
    unsigned char mask = 1 << 3; /* 0000 1000 */
    int x = 7;

    if (x & 1)
        printf("%d ist ungerade\n", x);
    reg = reg | mask;     /* set bit 3   */
    reg = reg & ~mask;    /* clear bit 3 */
    reg = reg ^ 0xFF;     /* toggle all  */
    printf("reg = %d (hex %x)\n", reg, reg);
}
`},{id:`logic`,chapter:`2.3`,title:`Comparisons, && || ! and short-circuit`,slides:`Folien 135–139`,watch:`A comparison gives 1 (true) or 0 (false). With && / || the right side is NOT evaluated when the result is already clear – watch b stay unchanged.`,code:$`#include <stdio.h>

main()
{
    int a = 34, b = 65, r;

    r = a < b;
    r = a >= b;
    r = a == b;
    r = !5;
    r = !(!5);
    r = (a > 100) && (b++ > 0);   /* b++ is never executed */
    r = (a == 34) || (b++ > 0);   /* b++ is never executed */
    printf("b = %d\n", b);
}
`},{id:`casts`,chapter:`2.3`,title:`Type conversions & casts`,slides:`Folien 140–143`,watch:`b = a/c computes with integers FIRST (3/2 = 1) and only then converts to float. A cast (int) cuts off the decimals.`,code:$`#include <stdio.h>

main()
{
    int a;
    float b;
    long c;
    float x, y;
    int i;

    a = 3;
    c = 2;
    b = a / c;                 /* 1.000000 – bad style */
    b = (float) a / c;         /* 1.500000 */
    y = 2.9;
    x = (int) y;               /* 2.000000 */
    i = 3;
    x = (float) (i + 5);
    printf("%f %f\n", b, x);
}
`},{id:`incdec`,chapter:`2.3`,title:`++i vs i++ and compound assignment`,slides:`Folien 154–155`,watch:`Postfix i++ uses the OLD value, then increments. Prefix ++i increments FIRST. x *= y+1 means x = x * (y+1).`,code:$`#include <stdio.h>

main()
{
    int i = 1, k;
    int x = 3, y = 2;

    k = i++;     /* k=1; i=2 */
    k = ++i;     /* k=3; i=3 */
    x *= y + 1;  /* x = 3 * (2+1) = 9 */
    x += 1;
    x %= 4;
    printf("i=%d k=%d x=%d\n", i, k, x);
}
`},{id:`ifelse`,chapter:`2.4`,title:`if / else if / else`,slides:`Folien 166, 183`,input:`-3
`,watch:`Conditions are checked from top to bottom; the first true one wins. Look at the Struktogramm: nested if blocks.`,code:$`#include <stdio.h>

main()
{
    int a;
    scanf("%d", &a);
    if (a == 0)
    {
        printf("a ist 0\n");
    }
    else if (a < 0)
    {
        printf("a ist kleiner als 0\n");
    }
    else
    {
        printf("a ist groesser als 0\n");
    }
}
`},{id:`max3`,chapter:`2.4`,title:`Maximum of three numbers (nested if)`,slides:`Folie 182`,input:`4 9 2
`,watch:`else always belongs to the nearest if (Folie 181).`,code:$`#include <stdio.h>

main()
{
    int a, b, c, max;
    scanf("%d %d %d", &a, &b, &c);
    if (a > b)
    {
        if (a > c)
            max = a;
        else
            max = c;
    }
    else
    {
        if (b > c)
            max = b;
        else
            max = c;
    }
    printf("Maximum: %d\n", max);
}
`},{id:`switch-tag`,chapter:`2.4`,title:`switch: day of the week`,slides:`Folie 188`,input:`3
`,watch:`switch jumps directly to the matching case; break leaves the switch. Change the input to 9 → default.`,code:$`#include <stdio.h>

main()
{
    int n;
    printf("Bitte geben Sie die Tageszahl ein [1 ... 7]: ");
    scanf("%d", &n);
    printf("\n");
    switch (n)
    {
        case 1: printf("Montag\n"); break;
        case 2: printf("Dienstag\n"); break;
        case 3: printf("Mittwoch\n"); break;
        case 4: printf("Donnerstag\n"); break;
        case 5: printf("Freitag\n"); break;
        case 6: printf("Samstag\n"); break;
        case 7: printf("Sonntag\n"); break;
        default: printf("Falsche Eingabe\n");
    }
}
`},{id:`switch-fall`,chapter:`2.4`,title:`switch fall-through (Übung 11 style)`,slides:`Folien 187, 189`,input:`1
`,watch:`Without break, execution falls through into the next cases! With input 1 all three printfs run.`,code:$`#include <stdio.h>

main()
{
    int x;
    scanf("%d", &x);
    switch (x)
    {
        case 1: printf("Anweisung 1\n");
        case 2: printf("Anweisung 2\n");
        case 3: printf("Anweisung 3\n");
                break;
        default: printf("default\n");
    }
}
`},{id:`loops3`,chapter:`2.4`,title:`while vs do…while vs for`,slides:`Folien 191–201`,watch:`All three print 1…4. Then i = 10: the while body never runs (rejecting loop), the do…while body runs once (non-rejecting).`,code:$`#include <stdio.h>

main()
{
    int i;

    i = 1;
    while (i <= 4)
    {
        printf("while i = %d\n", i);
        i = i + 1;
    }

    i = 1;
    do
    {
        printf("do i = %d\n", i);
        i = i + 1;
    } while (i <= 4);

    for (i = 1; i <= 4; i++)
        printf("for i = %d\n", i);

    i = 10;
    while (i <= 4)
        printf("never\n");
    do
        printf("once!\n");
    while (i <= 4);
}
`},{id:`summe`,chapter:`2.4`,title:`Sum from imin to imax`,slides:`Folien 196, 200`,input:`1
5
`,watch:`summe grows each pass: 0 → 1 → 3 → 6 → 10 → 15. Open the memory table to see the whole history at once.`,code:$`#include <stdio.h>

main()
{
    int i, imin, imax, summe;
    printf("\nKleinste Zahl: ");
    scanf("%d", &imin);
    printf("\nGroesste Zahl: ");
    scanf("%d", &imax);
    summe = 0;
    for (i = imin; i <= imax; i++)
    {
        summe = summe + i;
    }
    printf("Summe: %d\n", summe);
}
`},{id:`continue`,chapter:`2.4`,title:`continue: sum of odd numbers`,slides:`Folie 206`,input:`1
9
`,watch:`For even i, continue jumps straight back to the condition.`,code:$`#include <stdio.h>

main()
{
    int i, imin, imax, summe;
    scanf("%d", &imin);
    scanf("%d", &imax);
    i = imin;
    summe = 0;
    while (i <= imax)
    {
        if ( !(i % 2) )
        {
            i++;
            continue;
        }
        summe = summe + i;
        i++;
    }
    printf("Summe: %d\n", summe);
}
`},{id:`break`,chapter:`2.4`,title:`break: read characters until 'Q'`,slides:`Folie 204`,input:`abcQxyz
`,watch:`for ( ; ; ) is an endless loop – only break can leave it.`,code:$`#include <stdio.h>

main()
{
    char eingabe;
    int anzahl = 0;
    for ( ; ; )
    {
        eingabe = getchar();
        if (eingabe == 'Q')
        {
            break;
        }
        anzahl++;
    }
    printf("%d Zeichen vor Q\n", anzahl);
}
`},{id:`ggt`,chapter:`2.4`,title:`Euclid's GCD (ggT) – informal, flowchart, Struktogramm`,slides:`Folien 169–171`,input:`16 12
`,watch:`Compare with the table on Folie 169: a, b, c per pass. Switch the right panel to Flowchart and Struktogramm – they are generated from this code.`,code:$`#include <stdio.h>

main()
{
    int a, b, c, h;
    scanf("%d %d", &a, &b);
    if (a < b)
    {
        h = a;
        a = b;
        b = h;
    }
    do
    {
        c = a % b;
        a = b;
        b = c;
    } while (c != 0);
    printf("ggT = %d\n", a);
}
`},{id:`taschenrechner`,chapter:`2.4`,title:`Calculator (switch + break)`,slides:`Folien 210–212`,input:`/
7 0
`,watch:`The division case checks for 0 first. Change the input to * 3 4.`,code:$`#include <stdio.h>

int main(void)
{
    float z1, z2, res;
    char op;
    printf("Geben Sie die Operation [+-*/] ein: ");
    scanf("%c", &op);
    printf("Geben Sie zwei Zahlen ein: ");
    scanf("%f %f", &z1, &z2);
    switch (op)
    {
        case '+':
            res = z1 + z2;
            printf("\nDie Summe ist: %f\n", res);
            break;
        case '-':
            res = z1 - z2;
            printf("\nDie Differenz ist: %f\n", res);
            break;
        case '*':
            res = z1 * z2;
            printf("\nDas Produkt ist: %f\n", res);
            break;
        case '/':
            if (z2 == 0.0)
            {
                printf("\nNenner ist Null!");
            }
            else
            {
                res = z1 / z2;
                printf("\nDer Quotient ist: %f\n", res);
            }
            break;
        default:
            printf("\nUngueltiger Operator!");
    }
    return 0;
}
`},{id:`einmaleins`,chapter:`2.4`,title:`Multiplication table into a 2D array`,slides:`Folie 213`,watch:`Nested loops fill result[i-1][j-1]. Watch the 2D array (matrix) fill row by row. (5×5 here to keep it short.)`,code:$`#include <stdio.h>

main()
{
    int result[5][5];
    int i, j;
    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= 5; j++)
        {
            result[i-1][j-1] = i * j;
            printf("%3d", result[i-1][j-1]);
        }
        printf("\n");
    }
}
`},{id:`teiler`,chapter:`2.4`,title:`All divisors of a number`,slides:`Folie 214`,input:`36
`,watch:`zahl % i == 0 means i divides zahl without remainder.`,code:$`#include <stdio.h>

main()
{
    int zahl, i;
    printf("Zahl: ");
    scanf("%d", &zahl);
    for (i = 1; i <= zahl; i++)
    {
        if (zahl % i == 0)
            printf("%d ", i);
    }
    printf("\n");
}
`},{id:`reihe`,chapter:`2.4`,title:`Harmonic series 1 + 1/2 + 1/3 + … (while)`,slides:`Folien 215–216`,input:`3
`,watch:`The number of passes is not known in advance → while loop. 1.0/zaehler forces floating-point division.`,code:$`#include <stdio.h>

int main(void)
{
    float f, grenze;
    unsigned long int zaehler;
    printf("Grenze: ");
    scanf("%f", &grenze);
    zaehler = 0;
    f = 0.0;
    while (f < grenze)
    {
        zaehler++;
        f = f + 1.0 / zaehler;
    }
    printf("Die Grenze %f wurde mit %ld Summanden erreicht!\n", grenze, zaehler);
    return 0;
}
`},{id:`heron`,chapter:`2.4`,title:`Babylonian square root (Heron, do…while)`,slides:`Folien 217–219`,input:`2
`,watch:`x_neu approaches √2 = 1.41421…; the loop stops when two guesses differ by less than 0.001.`,code:$`#include <stdio.h>
#include <math.h>

int main(void)
{
    float a, x_alt, x_neu;
    int n_iter;
    printf("Von welcher Zahl soll die Quadratwurzel berechnet werden? ");
    scanf("%f", &a);
    x_neu = 1.0;
    n_iter = 0;
    do
    {
        x_alt = x_neu;
        x_neu = (x_alt + (a / x_alt)) / 2.0;
        n_iter++;
    } while (fabs(x_neu - x_alt) > 0.001);
    printf("\nDie Quadratwurzel der Zahl %f ist: %f\n", a, x_neu);
    printf("Die Anzahl der Iterationen ist: %d\n", n_iter);
    return 0;
}
`},{id:`malzwei`,chapter:`2.5`,title:`Function call: malzwei (call by value)`,slides:`Folie 235`,watch:`On the call a NEW stack frame appears. x is a COPY of a – doubling x does not change a.`,code:$`#include <stdio.h>
int malzwei(int);

main()
{
    int a, b;
    a = 5;
    b = malzwei(a);
    printf("%d mal 2 = %d\n", a, b);
}

int malzwei(int x)
{
    x = x * 2;
    return (x);
}
`},{id:`sum-dif`,chapter:`2.5`,title:`sum() with return, dif() without return value`,slides:`Folien 231–240`,input:`10.2
5.7
`,watch:`Compare with the Speicherbelegungsplan on Folie 240 – open the memory table (right panel).`,code:$`#include <stdio.h>
float sum(float, float);
void dif(float, float);

main()
{
    float zahl1, zahl2, summe;
    printf("\nErste Zahl?: ");
    scanf("%f", &zahl1);
    printf("\nZweite Zahl?: ");
    scanf("%f", &zahl2);
    summe = sum(zahl1, zahl2);   /* zahl1, zahl2 sind Argumente */
    printf("%f + %f = %f\n", zahl1, zahl2, summe);
    dif(zahl1, zahl2);
}

float sum(float a, float b)    /* a, b sind Parameter */
{
    float c;
    c = a + b;
    return (c);
}

void dif(float a, float b)
{
    float c;
    c = a - b;
    printf("%f - %f = %f", a, b, c);
    return;
}
`},{id:`max-func`,chapter:`2.5`,title:`Several return statements`,slides:`Folie 232`,watch:`return ends the function immediately – the remaining lines are skipped.`,code:$`#include <stdio.h>

float max(float a, float b, float c)
{
    if (a > b && a > c)
        return a;
    if (b > a && b > c)
        return b;
    return c;
}

void printGestrichelteLinie(void)
{
    printf("------------------------\n");
}

main()
{
    printGestrichelteLinie();
    printf("max = %f\n", max(3.5, 9.25, 1.0));
    printGestrichelteLinie();
}
`},{id:`fakultaet`,chapter:`2.5`,title:`Recursion: factorial`,slides:`Folien 241–244`,watch:`Every call of fakultaet gets its OWN frame with its own n. The stack grows to 4 frames, then the returns come back: 1, 1, 2, 6.`,code:$`#include <stdio.h>
int fakultaet(int);

main()
{
    int n = 3;
    int ergebnis;
    ergebnis = fakultaet(n);
    printf("%d Fakultaet ist %d\n", n, ergebnis);
}

int fakultaet(int n)
{
    if (n == 0)
    {
        return 1;
    }
    else
    {
        return (n * fakultaet(n - 1));
    }
}
`},{id:`rek-summe`,chapter:`2.5`,title:`Übung 16.6: recursive sum 0…n`,slides:`Übung 16`,watch:`summe(5) = 5 + summe(4) = … – the base case n == 0 stops the recursion (here 5 instead of 100 to keep it short).`,code:$`#include <stdio.h>

int summe(int n)
{
    if (n == 0)
        return 0;
    return n + summe(n - 1);
}

main()
{
    printf("Summe 0..5 = %d\n", summe(5));
}
`},{id:`makro`,chapter:`2.5`,title:`Macros are text replacement (SQUARE trap)`,slides:`Folie 245`,watch:`SQUARE(b+1) becomes b+1*b+1 = 2*b+1 – NOT (b+1)². With parentheses in the macro it works.`,code:$`#include <stdio.h>
#define SQUARE(x) x*x
#define SQUARE2(x) ( (x) * (x) )

main()
{
    int b = 3, a;
    a = SQUARE(b);
    a = SQUARE(b + 1);
    a = SQUARE2(b + 1);
    printf("%d\n", a);
}
`},{id:`lokal-global`,chapter:`2.6`,title:`Local vs. global (Großes Beispiel)`,slides:`Folien 259–260`,watch:`There are TWO different variables named a. In modul1 the a of main is still alive (lifetime) but not visible (visibility).`,code:$`#include <stdio.h>
void modul1(void);

main()
{
    int a = 1;
    printf("%d\n", a);
    modul1();
    printf("%d\n", a);
}

void modul1(void)
{
    int a = 5;
    a = a + 1;
    printf("%d\n", a);
}
`},{id:`ueberdeckt`,chapter:`2.6`,title:`Covering a global variable`,slides:`Folie 257`,watch:`The local i = 0 covers (überdeckt) the global i = 3 – the global one is greyed out in the memory view.`,code:$`#include <stdio.h>
int i = 3;

main()
{
    int i = 0;
    i++;
    printf("i = %d\n", i);
    {
        int i = 100;     /* yet another i, only inside this block */
        printf("inner i = %d\n", i);
    }
    printf("i = %d\n", i);
}
`},{id:`static`,chapter:`2.6`,title:`static local variable keeps its value`,slides:`Folie 261`,watch:`zaehler (static) lives in the data segment and survives between calls; normal is re-created every call.`,code:$`#include <stdio.h>

void zaehle(void)
{
    static int zaehler = 0;
    int normal = 0;
    zaehler++;
    normal++;
    printf("static: %d, auto: %d\n", zaehler, normal);
}

main()
{
    zaehle();
    zaehle();
    zaehle();
}
`},{id:`ub19`,chapter:`2.6`,title:`Übung 19: lifetime & visibility`,slides:`Übung 19`,input:`5
9
`,watch:`quadrat() has its own local Flaeche that covers the global one; rechteck() writes the GLOBAL Flaeche. What does line 28 print?`,code:$`#include <stdio.h>
/* Beispielprogramm lokale/globale Variablen */

int Flaeche = 0;
int quadrat(int x)
{
    int Flaeche = x * x;
    return Flaeche;
}

int rechteck(int x, int y)
{
    Flaeche = x * y;
    return Flaeche;
}

int main()
{
int l = 0, b = 0;
printf("Bitte geben Sie die Kantenlaenge des Quadrats ein: \n");
scanf ("%d",&l);
printf("Bitte geben Sie die Breite des Rechtecks ein\n");
printf("(die Laenge entspricht der Kantenlaenge des Quadrats): \n");
scanf ("%d",&b);

printf("\nFlaeche des Rechtecks: %d \n", rechteck(l,b));
printf("Flaeche des Quadrats: %d \n", quadrat(l));
printf("Die Variable Flaeche hat den Wert: %d \n", Flaeche);
return 0;
}
`},{id:`ub21`,chapter:`2.6`,title:`Übung 21: Überlagerung (which a?)`,slides:`Übung 21`,watch:`func1 uses the GLOBAL a, func2 its own local a, func3 its parameter a (a copy). Predict each line before stepping!`,code:$`#include<stdio.h>
void func1(void);
void func2(void);
void func3(int);
int a=3;
void main(void)
{
    int a=2;
    func1();
    func2();
    func3(a);
    func1();
    func2();
    func3(a);
}
void func1(void) {
    printf("\nfunc1: a=%d", a);
    a++;
}
void func2(void) {
    int a=0;
    printf("\nfunc2: a=%d", a++);
    printf("\nfunc2: a=%d", ++a);
}
void func3(int a) {
    printf("\nfunc3: a=%d", a);
    a += 10;
}
`},{id:`zeiger-haus`,chapter:`2.7`,title:`Pointer basics: the house and the note`,slides:`Folien 264–273`,watch:`zahl is a house with a house number (address). p is a note that holds that house number – the arrow. *p = 45 means: go to the house written on the note and put 45 inside.`,code:$`#include <stdio.h>

main()
{
    int zahl;
    int *p;

    zahl = 73;
    p = &zahl;      /* p remembers the house number of zahl */
    *p = 45;        /* go to that house and put 45 in */
    printf("zahl = %d\n", zahl);
    printf("*p   = %d\n", *p);
    printf("p    = %p (Adresse von zahl)\n", p);
    printf("&p   = %p (Adresse der Zeigervariablen)\n", &p);
}
`},{id:`ub22`,chapter:`2.7`,title:`Übung 22.3: what is printed?`,slides:`Übung 22`,watch:`*x = 17 changes a – because x points to a. Then b = a + c uses the NEW a.`,code:$`#include <stdio.h>
main()
{
    int *x;
    int a=4, b=450, c=7;
    c = a+b;
    x = &a;
    *x = 17;
    b = a+c;
    printf("b = %d \n", b);
}
`},{id:`ub23`,chapter:`2.7`,title:`Übung 23: pointer to pointer, &* and *&`,slides:`Übung 23`,watch:`Zeiger_auf_Zeiger → Zeiger_auf_Wert → Wert: two arrows in a chain. &* and *& cancel each other out.`,code:$`#include <stdio.h>

int main()
{
    int Wert = 1234;
    int *Zeiger_auf_Wert = &Wert;
    int **Zeiger_auf_Zeiger = &Zeiger_auf_Wert;
    int i = 5;
    int *ip = &i;

    printf(" Wert                = %i\n", Wert);
    printf(" *Zeiger_auf_Wert    = %i\n", *Zeiger_auf_Wert);
    printf("**Zeiger_auf_Zeiger  = %i\n", **Zeiger_auf_Zeiger);

    printf(" ip     = %p\n", ip);
    printf(" &*ip   = %p\n", &*ip);
    printf(" *&ip   = %p\n", *&ip);
    printf("&*&*ip  = %p\n", &*&*ip);
    printf("*&*&ip  = %p\n", *&*&ip);
    return 0;
}
`},{id:`ub25`,chapter:`2.7`,title:`Übung 25: computing with pointers`,slides:`Übung 25`,watch:`After c = d BOTH notes hold the house number of b. Solve it on paper first, then step through.`,code:$`#include <stdio.h>
main()
{
    int a=2, b=5, *c, *d;
    c=&a;
    d=&b;
    a = *c * *d;
    *d -= 3;
    b = a * b;
    c = d;
    b = 7;
    a = *c + *d;
    printf("a=%d b=%d\n", a, b);
}
`},{id:`zeiger-arith`,chapter:`2.7`,title:`Pointer arithmetic: p+1 jumps one ELEMENT`,slides:`Folien 274–278`,watch:`p+1 for an int* adds 4 bytes (sizeof int), for a char* only 1 byte. p2 - p1 counts elements, not bytes.`,code:$`#include <stdio.h>

main()
{
    int x[4] = {10, 20, 30, 40};
    char c[] = "abcdef";
    int *p;
    char *c1, *c2;

    p = x;          /* same as p = &x[0] */
    p = p + 1;      /* now points to x[1] */
    *p = 99;
    p++;
    printf("%d\n", *p);
    c1 = &c[0];
    c2 = &c[3];
    printf("Zahl der Elemente zwischen c1 und c2: %d\n", (int)(c2 - c1));
    printf("%d %d\n", *(x + 3), x[3]);   /* identical */
}
`},{id:`array-copy`,chapter:`2.7`,title:`Copying an array with pointers`,slides:`Folien 276–277`,watch:`Both pointers walk along their arrays; *(pdest++) = *(p++) copies one element and moves both arrows.`,code:$`#include <stdio.h>

main()
{
    int i;
    char *psource, *pdest, *p;
    const int N = 4;
    char a[N];
    char b[N];

    psource = &a[0];
    pdest = &b[0];
    a[0] = 'a';
    a[1] = 'b';
    a[2] = 'c';
    a[3] = 'd';
    for (p = psource; p < psource + N; *(pdest++) = *(p++));
    for (i = 0; i < N; i++)
        printf("a[%d] = %c, b[%d] = %c\n", i, a[i], i, b[i]);
}
`},{id:`swap`,chapter:`2.7`,title:`swap: call by value vs. call by reference`,slides:`Folien 283–285`,watch:`swapWert only swaps its COPIES. swapZeiger receives the house numbers of a and b and swaps the originals.`,code:$`#include <stdio.h>
void swapWert(float, float);
void swapZeiger(float *, float *);

main()
{
    float a = 10.2, b = 9.7;
    printf("\nDie Zahlen lauten: %f und %f\n", a, b);
    swapWert(a, b);
    printf("nach swapWert:   %f und %f\n", a, b);
    swapZeiger(&a, &b);
    printf("nach swapZeiger: %f und %f\n", a, b);
}

void swapWert(float zahl1, float zahl2)
{
    float f;
    f = zahl1;
    zahl1 = zahl2;
    zahl2 = f;
}

void swapZeiger(float *zahl1, float *zahl2)
{
    float f;
    f = *zahl1;
    *zahl1 = *zahl2;
    *zahl2 = f;
}
`},{id:`array-param`,chapter:`2.7`,title:`Passing an array to a function`,slides:`Folien 286–287`,watch:`Only the ADDRESS of v[0] is passed (8 bytes), not the whole array. That's why the function can change the caller's array.`,code:$`#include <stdio.h>

int summe(int *v, int n)
{
    int i, s = 0;
    for (i = 0; i < n; i++)
        s = s + v[i];
    return s;
}

void verdopple(int v[], int n)
{
    int i;
    for (i = 0; i < n; i++)
        v[i] = 2 * v[i];
}

main()
{
    int zahlen[5] = {3, 1, 4, 1, 5};
    printf("Summe: %d\n", summe(zahlen, 5));
    verdopple(zahlen, 5);
    printf("zahlen[2] = %d\n", zahlen[2]);
}
`},{id:`scat`,chapter:`2.7`,title:`scat: appending strings with pointers`,slides:`Folien 286–287`,watch:`s1 and s2 point into the two char arrays; i and j walk along them until '\\0'.`,code:$`#include <stdio.h>
#define MAXSTRING 20
void scat(char *, char *);

main()
{
    char string1[MAXSTRING] = {'V','O','R','N','A','M','E','\0'};
    char string2[] = "NACHNAME";
    scat(string1, string2);
    printf("\nString1 nach anfuegen:\n%s\n", string1);
}

void scat(char *s1, char *s2)
{
    int i = 0;
    int j = 0;
    while (*(s1 + i) != '\0')    /* Ende von String1 suchen */
    {
        i++;
    }
    while ((*(s1 + (i++)) = *(s2 + (j++))) != '\0');   /* Kopieren */
    return;
}
`},{id:`matrix-ptr`,chapter:`2.7`,title:`2D array and a pointer array`,slides:`Folie 282`,watch:`matrix is stored row by row. pmatrix[0] and pmatrix[1] point to the start of each row.`,code:$`#include <stdio.h>

main()
{
    int matrix[2][3] = { {1, 2, 3}, {4, 5, 6} };
    int *pmatrix[2];
    pmatrix[0] = &matrix[0][0];
    pmatrix[1] = &matrix[1][0];
    printf("%d %d\n", pmatrix[1][2], *(pmatrix[0] + 1));
}
`},{id:`fptr`,chapter:`2.7`,title:`Pointers to functions: trapezoidal rule`,slides:`Folien 288–292`,watch:`f holds the address of g or h (shown in the code segment). (*f)(x) calls whatever function f points to. n is small here to keep the step count low.`,code:$`#include <stdio.h>

float g(float x)
{
    return (1.0 / x);
}

float h(float x)
{
    return (x * x);
}

float trapez(float a, float b, int n, float (*f)(float))
{
    float res;
    int i;
    res = (*f)(a) + (*f)(b);
    for (i = 1; i < n; i++)
    {
        res += 2 * (*f)(a + i * (b - a) / n);
    }
    return ((b - a) / (2 * n) * res);
}

main()
{
    float i1, i2;
    i1 = trapez(1.0, 2.0, 4, g);
    i2 = trapez(0.0, 1.0, 4, h);
    printf("Integral 1: %f\nIntegral 2: %f\n", i1, i2);
}
`},{id:`bad-pointer`,chapter:`2.7`,title:`Übung 24.4: why int *pt; *pt = 5; is dangerous`,slides:`Übung 24`,watch:`pt was never given an address – it contains random garbage. Writing through it crashes (or worse: silently destroys other data).`,code:$`#include <stdio.h>

main()
{
    int *pt;
    *pt = 5;
    printf("never reached\n");
}
`},{id:`printf-formats`,chapter:`2.8`,title:`printf: width, precision, %e %g %o %x`,slides:`Folien 300–310`,watch:`%5.2f = at least 5 characters, 2 after the point. %-10s = left-aligned. %.10s = at most 10 characters.`,code:$`#include <stdio.h>

main()
{
    float zahl = 12.3456;
    double a = 0.000006;
    char str[] = "Hello, World";
    int z = 255;

    printf("zahl = %f\n", zahl);
    printf("zahl = %5.2f\n", zahl);
    printf("zahl = %5.0f\n", zahl);
    printf("zahl = %.3f\n", zahl);
    printf("%e | %E | %f | %g\n", a, a, a, a);
    printf("%d | %o | %x | %X | %8d | %-8d| %08d\n", z, z, z, z, z, z, z);
    printf(":%20s:\n", str);
    printf(":%-20s:\n", str);
    printf(":%20.10s:\n", str);
    printf(":%.10s:\n", str);
}
`},{id:`scanf-width`,chapter:`2.8`,title:`scanf with field width and %*d`,slides:`Folie 316`,input:`56789 0123 45a72
`,watch:`%2d takes only 2 digits (56), %f continues with 789, %*d reads 0123 but throws it away, %3s takes 45a.`,code:$`#include <stdio.h>

main()
{
    int i;
    float x;
    char name[50];
    scanf("%2d %f %*d %3s", &i, &x, name);
    printf("i = %d\n", i);
    printf("x = %f\n", x);
    printf("name = %s\n", name);
}
`},{id:`getchar`,chapter:`2.8`,title:`getchar / putchar: to lower case`,slides:`Folie 297`,input:`Hallo WELT
`,watch:`getchar returns one character at a time (as int) – EOF at the end. The program runs until the input ends: press 'Send EOF' if it waits.`,code:$`#include <stdio.h>
#include <ctype.h>

int main()
{
    int c;
    while ((c = getchar()) != EOF)
    {
        if (isupper(c))
            putchar(tolower(c));
        else
            putchar(c);
    }
    return 0;
}
`},{id:`gets-puts`,chapter:`2.8`,title:`Reading a whole line (gets/fgets, puts)`,slides:`Folien 298–299`,input:`Duesseldorf ist SCHOEN
`,watch:`fgets reads the whole line including spaces (scanf %s would stop at the first space).`,code:$`#include <stdio.h>
#include <ctype.h>

int main()
{
    char str[40];
    int i = 0;
    fgets(str, 40, stdin);
    while (str[i])
    {
        if (isupper(str[i]))
            str[i] = tolower(str[i]);
        i++;
    }
    puts(str);
    return 0;
}
`},{id:`malloc`,chapter:`2.9`,title:`malloc, realloc, free`,slides:`Folien 321–329`,watch:`The heap block has NO name – only the pointer leads to it. malloc'ed memory is uninitialised; after free() the pointer still holds the old address (dangling).`,code:$`#include <stdio.h>
#include <stdlib.h>

main()
{
    int *pointer;
    pointer = (int *) malloc(sizeof(int));
    *pointer = 3;
    printf("pointer zeigt auf eine int-zahl mit dem Wert %d\n", *pointer);
    pointer = (int *) realloc(pointer, 2 * (sizeof(int)));
    pointer[1] = 5;
    printf("Das erste Element hat den Wert %d\n", pointer[0]);
    printf("Das zweite Element hat den Wert %d\n", pointer[1]);
    free(pointer);
    pointer = NULL;
}
`},{id:`calloc-vektor`,chapter:`2.9`,title:`calloc: a vector whose size is read at run time`,slides:`Folien 323–331`,input:`4
`,watch:`The size n is only known while the program runs → dynamic memory. calloc sets everything to 0. Always check for NULL.`,code:$`#include <stdio.h>
#include <stdlib.h>

int main()
{
    double *adr;
    int n, i;
    printf("Geben Sie die Anzahl der Komponenten des Vektors ein: \n");
    scanf("%d", &n);
    adr = (double *) calloc(n, sizeof(double));
    if (adr == NULL)
    {
        printf("\nSpeicher nicht verfuegbar!!\n");
        exit(1);
    }
    for (i = 0; i < n; i++)
        adr[i] = i * 1.5;
    printf("letzte Komponente: %f\n", adr[n - 1]);
    free(adr);
    return 0;
}
`},{id:`ub31`,chapter:`2.9`,title:`Übung 31: average with only dynamic ints`,slides:`Übung 31`,input:`7
4
`,watch:`Without float: print the integer part with / and the decimal with % (the remainder of an average of 2 numbers is 0 or 1 → .0 or .5).`,code:$`#include <stdio.h>
#include <stdlib.h>

int main()
{
    int *a = (int *) malloc(sizeof(int));
    int *b = (int *) malloc(sizeof(int));
    scanf("%d", a);
    scanf("%d", b);
    printf("Mittelwert: %d.%d\n", (*a + *b) / 2, ((*a + *b) % 2) * 5);
    free(a);
    free(b);
    return 0;
}
`},{id:`leak`,chapter:`2.9`,title:`Mistakes: use after free and memory leak`,slides:`Folien 328–329`,watch:`Reading *p after free() gives a meaningless value. q is never freed → memory leak (reported at the end).`,code:$`#include <stdio.h>
#include <stdlib.h>

main()
{
    int *p, *q;
    p = (int *) malloc(sizeof(int));
    *p = 3;
    free(p);
    printf("%d\n", *p);       /* use after free! */
    q = (int *) malloc(4 * sizeof(int));
    q = NULL;                 /* the block is lost: memory leak */
}
`},{id:`struct-datum`,chapter:`2.10`,title:`struct datum: dot and arrow`,slides:`Folien 334–341`,watch:`A struct is one house with several rooms (components). zeiger->jahr is the same as (*zeiger).jahr.`,code:$`#include <stdio.h>

struct datum {
    int tag;
    int monat;
    int jahr;
};

main()
{
    struct datum geburtstag = {4, 7, 1776};
    struct datum hochzeit;
    struct datum *pointer_auf_geburtstag;

    hochzeit.tag = 12;
    hochzeit.monat = 5;
    hochzeit.jahr = 2024;
    pointer_auf_geburtstag = &geburtstag;
    pointer_auf_geburtstag->jahr = 1777;
    (*pointer_auf_geburtstag).monat = 8;
    hochzeit = geburtstag;    /* copies ALL components */
    printf("%d.%d.%d\n", hochzeit.tag, hochzeit.monat, hochzeit.jahr);
}
`},{id:`complex`,chapter:`2.10`,title:`Complex numbers: struct as parameter`,slides:`Folien 343–348`,watch:`cadd gets COPIES of the structs (call by value); cmult gets addresses and uses ->.`,code:$`#include <stdio.h>

struct complex {
    double re;
    double im;
};

struct complex cadd(struct complex a, struct complex b)
{
    struct complex c;
    c.re = a.re + b.re;
    c.im = a.im + b.im;
    return c;
}

struct complex cmult(struct complex *a, struct complex *b)
{
    struct complex c;
    c.re = a->re * b->re - a->im * b->im;
    c.im = a->im * b->re + a->re * b->im;
    return c;
}

int main()
{
    struct complex x1, res1, res2;
    struct complex x2 = {1, 2};
    x1.re = 2;
    x1.im = 1;
    res1 = cadd(x1, x2);
    res2 = cmult(&x1, &x2);
    printf("Addition: %lf + %lf i\n", res1.re, res1.im);
    printf("Multiplikation: %lf + %lf i\n", res2.re, res2.im);
    return 0;
}
`},{id:`zoo`,chapter:`2.10`,title:`Übung 32: Zoo – array of structs, nested struct`,slides:`Übung 32`,watch:`Each animal is a struct; the dates are nested structs. strcpy copies text into the char arrays.`,code:$`#include <stdio.h>
#include <string.h>

struct datum {
    int tag, monat, jahr;
};

struct tier {
    int id;
    char name[12];
    char art[10];
    char rasse[12];
    struct datum geburt;
    struct datum ankunft;
};

main()
{
    struct tier zoo[2];

    zoo[0].id = 1;
    strcpy(zoo[0].name, "Leo");
    strcpy(zoo[0].art, "Loewe");
    strcpy(zoo[0].rasse, "Berber");
    zoo[0].geburt.tag = 3; zoo[0].geburt.monat = 4; zoo[0].geburt.jahr = 2018;
    zoo[0].ankunft.tag = 1; zoo[0].ankunft.monat = 9; zoo[0].ankunft.jahr = 2019;

    zoo[1].id = 2;
    strcpy(zoo[1].name, "Rex");
    strcpy(zoo[1].art, "Hund");
    strcpy(zoo[1].rasse, "Dackel");
    zoo[1].geburt.tag = 15; zoo[1].geburt.monat = 1; zoo[1].geburt.jahr = 2021;
    zoo[1].ankunft = zoo[1].geburt;

    printf("%s, geboren %d.%d.%d, %s\n", zoo[0].name, zoo[0].geburt.tag, zoo[0].geburt.monat, zoo[0].geburt.jahr, zoo[0].art);
    printf("%s, %s\n", zoo[1].name, zoo[1].rasse);
}
`},{id:`liste`,chapter:`2.10`,title:`Übung 33: prime factors in a linked list`,slides:`Übung 33`,input:`84
`,watch:`Every factor gets its own heap block; next points to the following block. The list grows only as long as needed.`,code:$`#include <stdio.h>
#include <stdlib.h>

struct element {
    int faktor;
    struct element *next;
};

struct element *anfuegen(struct element *anker, int f)
{
    struct element *neu, *p;
    neu = (struct element *) malloc(sizeof(struct element));
    neu->faktor = f;
    neu->next = NULL;
    if (anker == NULL)
        return neu;
    p = anker;
    while (p->next != NULL)
        p = p->next;
    p->next = neu;
    return anker;
}

void ausgeben(int zahl, struct element *p)
{
    printf("%d = ", zahl);
    while (p != NULL)
    {
        printf("%d", p->faktor);
        if (p->next != NULL)
            printf(" * ");
        p = p->next;
    }
    printf("\n");
}

main()
{
    int prim[] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47};
    int zahl, rest, i;
    struct element *anker = NULL;
    scanf("%d", &zahl);
    rest = zahl;
    i = 0;
    while (rest > 1 && i < 15)
    {
        if (rest % prim[i] == 0)
        {
            anker = anfuegen(anker, prim[i]);
            rest = rest / prim[i];
        }
        else
            i++;
    }
    if (rest > 1)
        anker = anfuegen(anker, rest);
    ausgeben(zahl, anker);
}
`},{id:`baum`,chapter:`2.10`,title:`Übung 34: binary search tree (recursive)`,slides:`Übung 34`,input:`50 30 70 20 40 60 80 30 65
`,watch:`Smaller numbers go left, bigger go right, duplicates are ignored. The recursive print visits the tree in sorted order.`,code:$`#include <stdio.h>
#include <stdlib.h>

struct knoten {
    int wert;
    struct knoten *left;
    struct knoten *right;
};

struct knoten *einfuegen(struct knoten *k, int w)
{
    if (k == NULL)
    {
        k = (struct knoten *) malloc(sizeof(struct knoten));
        k->wert = w;
        k->left = NULL;
        k->right = NULL;
    }
    else if (w < k->wert)
        k->left = einfuegen(k->left, w);
    else if (w > k->wert)
        k->right = einfuegen(k->right, w);
    return k;
}

void ausgabe(struct knoten *k)
{
    if (k == NULL)
        return;
    ausgabe(k->left);
    printf("%d\n", k->wert);
    ausgabe(k->right);
}

main()
{
    struct knoten *Anker = NULL;
    int i, z;
    for (i = 0; i < 9; i++)
    {
        scanf("%d", &z);
        Anker = einfuegen(Anker, z);
    }
    ausgabe(Anker);
}
`},{id:`minmax`,chapter:`algo`,title:`Übung 10: minimum and maximum of an array`,slides:`Übung 10`,watch:`min and max start with the first element; every later element is compared once.`,code:$`#include <stdio.h>

main()
{
    int v[] = {17, -4, 23, 8, 42, 0, 15};
    int n = sizeof(v) / sizeof(v[0]);
    int i, min, max;
    min = v[0];
    max = v[0];
    for (i = 1; i < n; i++)
    {
        if (v[i] < min)
            min = v[i];
        if (v[i] > max)
            max = v[i];
    }
    printf("Minimum: %d, Maximum: %d\n", min, max);
}
`},{id:`bubble`,chapter:`algo`,title:`Bubble sort`,watch:`Neighbours are compared and swapped – after each pass the biggest remaining value has 'bubbled' to the end. Watch the array cells change.`,code:$`#include <stdio.h>

main()
{
    int a[6] = {5, 2, 9, 1, 7, 3};
    int n = 6;
    int i, j, h;
    for (i = 0; i < n - 1; i++)
    {
        for (j = 0; j < n - 1 - i; j++)
        {
            if (a[j] > a[j + 1])
            {
                h = a[j];
                a[j] = a[j + 1];
                a[j + 1] = h;
            }
        }
    }
    for (i = 0; i < n; i++)
        printf("%d ", a[i]);
    printf("\n");
}
`},{id:`selection`,chapter:`algo`,title:`Selection sort (Übung 29 style, descending)`,slides:`Übung 29`,watch:`Find the largest of the remaining elements and swap it to the front. Prices are printed as XX.XX EURO.`,code:$`#include <stdio.h>

void sortiere(float *v, int n)
{
    int i, j, imax;
    float h;
    for (i = 0; i < n - 1; i++)
    {
        imax = i;
        for (j = i + 1; j < n; j++)
            if (v[j] > v[imax])
                imax = j;
        h = v[i];
        v[i] = v[imax];
        v[imax] = h;
    }
    for (i = 0; i < n; i++)
        printf("%5.2f EURO\n", v[i]);
}

main()
{
    float preise[] = {12.99, 11.95, 2.50, 99.95, 1.95, 2.5, 10.2};
    sortiere(preise, 7);
}
`},{id:`binsearch`,chapter:`algo`,title:`Binary search in a sorted array`,input:`23
`,watch:`Each step halves the search range [links, rechts] – 8 elements need at most 4 comparisons.`,code:$`#include <stdio.h>

main()
{
    int a[8] = {2, 5, 8, 12, 16, 23, 38, 56};
    int gesucht, links = 0, rechts = 7, mitte, pos = -1;
    scanf("%d", &gesucht);
    while (links <= rechts)
    {
        mitte = (links + rechts) / 2;
        if (a[mitte] == gesucht)
        {
            pos = mitte;
            break;
        }
        else if (a[mitte] < gesucht)
            links = mitte + 1;
        else
            rechts = mitte - 1;
    }
    printf("Position: %d\n", pos);
}
`},{id:`bytes`,chapter:`algo`,title:`How an int really sits in memory (bytes, little-endian)`,watch:`An unsigned char* looks at the 4 bytes of x one by one. On x86 the LOWEST byte comes first (little-endian). Open 'Raw bytes' on the right.`,code:$`#include <stdio.h>

main()
{
    int x = 0x12345678;
    int neg = -1;
    unsigned char *b;
    int i;
    b = (unsigned char *) &x;
    for (i = 0; i < 4; i++)
        printf("Byte %d: %x\n", i, b[i]);
    b = (unsigned char *) &neg;
    printf("-1 als Bytes: %x %x %x %x\n", b[0], b[1], b[2], b[3]);
}
`}],_s=e=>gs.find(t=>t.id===e),vs=new Set(`auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while`.split(` `)),ys=new Set([`char`,`int`,`float`,`double`,`void`,`long`,`short`,`unsigned`,`signed`,`struct`,`const`,`static`,`extern`,`register`,`auto`,`union`,`enum`,`typedef`]),bs=new Set(`printf scanf sprintf sscanf putchar getchar puts gets fgets strlen strcpy strncpy strcat strcmp strncmp memset memcpy malloc calloc realloc free exit sqrt pow fabs sin cos tan atan exp log log10 floor ceil fmod round abs rand srand isupper islower isdigit isalpha isspace toupper tolower atoi atof main`.split(` `)),xs=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),Ss=/(\/\*[\s\S]*?(?:\*\/|$))|(\/\/[^\n]*)|(^[ \t]*#[^\n]*)|("(?:\\.|[^"\\\n])*"?)|('(?:\\.|[^'\\\n])*'?)|(\b0[xX][0-9a-fA-F]+[uUlL]*\b|\b\d+\.?\d*(?:[eE][+-]?\d+)?[fFlLuU]*\b|\.\d+(?:[eE][+-]?\d+)?[fF]?\b)|([A-Za-z_]\w*)|(\s+)|([^\sA-Za-z_0-9"'/#]+|\/|#)/gm;function Cs(e){let t=``;Ss.lastIndex=0;let n,r=0;for(;n=Ss.exec(e);){n.index>r&&(t+=xs(e.slice(r,n.index))),r=Ss.lastIndex;let[i,a,o,s,c,l,u,d]=n;a||o?t+=`<span class="tk-com">${xs(i)}</span>`:s?t+=`<span class="tk-pre">${xs(i)}</span>`:c?t+=`<span class="tk-str">${ws(xs(i))}</span>`:l?t+=`<span class="tk-chr">${xs(i)}</span>`:u?t+=`<span class="tk-num">${xs(i)}</span>`:d?ys.has(d)?t+=`<span class="tk-type">${d}</span>`:vs.has(d)?t+=`<span class="tk-kw">${d}</span>`:bs.has(d)?t+=`<span class="tk-lib">${d}</span>`:d===`NULL`||d===`EOF`||/^[A-Z][A-Z0-9_]+$/.test(d)?t+=`<span class="tk-const">${d}</span>`:t+=d:/[^\s]/.test(i)?t+=`<span class="tk-op">${xs(i)}</span>`:t+=i,i===``&&Ss.lastIndex++}return r<e.length&&(t+=xs(e.slice(r))),t}function ws(e){return e.replace(/(%[-+ #0]*(?:\d+|\*)?(?:\.(?:\d+|\*))?(?:hh|h|ll|l|L)?[diouxXfFeEgGcsp%])|(\\[ntr0\\"'ab])/g,e=>`<span class="tk-fmt">${e}</span>`)}var Ts=20;function Es({value:e,onChange:t,line:n,errorLine:r,errorMsg:i,breakpoints:a,onToggleBreakpoint:o,visited:s,readOnly:c}){let u=(0,l.useRef)(null),d=(0,l.useRef)(null),f=(0,l.useMemo)(()=>Cs(e)+`
`,[e]),p=e.split(`
`).length;return(0,l.useEffect)(()=>{let e=d.current;if(!e||!n)return;let t=(n-1)*Ts;(t<e.scrollTop+10||t>e.scrollTop+e.clientHeight-50)&&e.scrollTo({top:Math.max(0,t-e.clientHeight/3),behavior:`smooth`})},[n]),(0,K.jsx)(`div`,{className:`editor`,ref:d,children:(0,K.jsxs)(`div`,{className:`ed-inner`,style:{height:p*Ts+24},children:[(0,K.jsx)(`div`,{className:`ed-gutter`,"aria-hidden":!0,children:Array.from({length:p},(e,t)=>{let i=t+1;return(0,K.jsx)(`div`,{className:`ed-ln${i===n?` cur`:``}${i===r?` err`:``}${a.has(i)?` bp`:``}${s?.has(i)?` vis`:``}`,onClick:()=>o(i),title:a.has(i)?`Remove breakpoint`:`Set a breakpoint: ▶▶ (Run) stops here`,children:i},i)})}),(0,K.jsxs)(`div`,{className:`ed-code`,children:[n?(0,K.jsx)(`div`,{className:`ed-curline`,style:{top:(n-1)*Ts+8}}):null,r?(0,K.jsx)(`div`,{className:`ed-errline`,style:{top:(r-1)*Ts+8},children:(0,K.jsx)(`span`,{className:`ed-errmsg`,children:i})}):null,(0,K.jsx)(`pre`,{className:`ed-pre`,"aria-hidden":!0,dangerouslySetInnerHTML:{__html:f}}),(0,K.jsx)(`textarea`,{ref:u,className:`ed-ta`,value:e,readOnly:c,spellCheck:!1,autoCapitalize:`off`,autoComplete:`off`,autoCorrect:`off`,"aria-label":`C source code`,onChange:e=>t(e.target.value),onKeyDown:n=>{let r=n.currentTarget;if(n.key===`Tab`&&!n.ctrlKey&&!n.altKey){n.preventDefault();let{selectionStart:i,selectionEnd:a}=r;if(n.shiftKey){let n=e.lastIndexOf(`
`,i-1)+1,o=e.slice(n,n+4).match(/^ {1,4}/)?.[0].length??0;o&&(t(e.slice(0,n)+e.slice(n+o)),requestAnimationFrame(()=>r.setSelectionRange(i-o,a-o)));return}t(e.slice(0,i)+`    `+e.slice(a)),requestAnimationFrame(()=>r.setSelectionRange(i+4,i+4))}else if(n.key===`Enter`&&!n.ctrlKey&&!n.shiftKey&&!n.altKey){n.preventDefault();let i=r.selectionStart,a=e.lastIndexOf(`
`,i-1)+1,o=e.slice(a,i).match(/^[ \t]*/)[0];/\{\s*$/.test(e.slice(a,i))&&(o+=`    `);let s=`
`+o;t(e.slice(0,i)+s+e.slice(r.selectionEnd)),requestAnimationFrame(()=>r.setSelectionRange(i+s.length,i+s.length))}else if(n.key===`}`){let i=r.selectionStart,a=e.lastIndexOf(`
`,i-1)+1,o=e.slice(a,i);/^ {4,}$/.test(o)&&(n.preventDefault(),t(e.slice(0,i-4)+`}`+e.slice(r.selectionEnd)),requestAnimationFrame(()=>r.setSelectionRange(i-3,i-3)))}}})]})]})})}function Ds({code:e}){return(0,K.jsx)(`pre`,{className:`codeblock`,dangerouslySetInnerHTML:{__html:Cs(e.replace(/\n$/,``))}})}var Os=`clab.exercises`;function ks(){try{return JSON.parse(localStorage.getItem(Os)??`{}`)}catch{return{}}}var As=e=>e.replace(/\r/g,``).split(`
`).map(e=>e.trim().replace(/\s+/g,` `)).filter(e=>e).join(`
`);function js({n:e,onNavigate:t,open:n}){let r=ms.find(t=>t.n===e)??ms[0],[i,a]=(0,l.useState)(ks),[o,s]=(0,l.useState)(!1),[c,u]=(0,l.useState)(``),[d,f]=(0,l.useState)(null);(0,l.useEffect)(()=>{s(!1),u(``),f(null)},[r.n]);let p=(0,l.useMemo)(()=>r.code?fs(r.code,{input:r.input??``,eof:!0}).stdout:``,[r]),m=()=>{let e={...i,[r.n]:!i[r.n]};a(e),localStorage.setItem(Os,JSON.stringify(e))},h=hs.find(e=>e.id===r.chapter),g=Object.values(i).filter(Boolean).length;return(0,K.jsxs)(`div`,{className:`lessons`,children:[(0,K.jsxs)(`nav`,{className:`side`,"aria-label":`Exercises`,children:[(0,K.jsxs)(`div`,{className:`side-progress`,children:[g,` / `,ms.length,` done`,(0,K.jsx)(`div`,{className:`bar`,children:(0,K.jsx)(`div`,{style:{width:`${g/ms.length*100}%`}})})]}),ms.map(e=>(0,K.jsxs)(`button`,{className:e.n===r.n?`on`:``,onClick:()=>t(e.n),children:[(0,K.jsx)(`span`,{className:`dot${i[e.n]?` done`:``}`,children:i[e.n]?`✓`:e.n}),` `,e.title,e.predict&&(0,K.jsx)(`span`,{className:`badge b-param`,children:`predict`})]},e.n))]}),(0,K.jsxs)(`article`,{className:`lesson`,children:[(0,K.jsxs)(`header`,{children:[(0,K.jsxs)(`div`,{className:`crumb`,children:[`Übungssammlung GIT · `,h?.title??r.chapter]}),(0,K.jsxs)(`h2`,{children:[`Aufgabe `,r.n,`: `,r.title]})]}),(0,K.jsxs)(`div`,{className:`task`,children:[(0,K.jsxs)(`p`,{lang:`de`,children:[(0,K.jsx)(`b`,{children:`Aufgabe:`}),` `,r.de]}),(0,K.jsxs)(`p`,{children:[(0,K.jsx)(`b`,{children:`In English:`}),` `,r.en]})]}),r.predict&&r.code?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Ds,{code:r.code}),r.input&&(0,K.jsxs)(`div`,{className:`note`,children:[`keyboard input: `,(0,K.jsx)(`code`,{children:r.input.trim().replace(/\n/g,` ⏎ `)})]}),(0,K.jsxs)(`div`,{className:`predict`,children:[(0,K.jsxs)(`label`,{htmlFor:`guess`,children:[(0,K.jsx)(`b`,{children:`Your prediction`}),` – what appears on the screen?`]}),(0,K.jsx)(`textarea`,{id:`guess`,rows:6,value:c,onChange:e=>u(e.target.value),spellCheck:!1}),(0,K.jsxs)(`div`,{className:`row`,children:[(0,K.jsx)(`button`,{className:`primary`,onClick:()=>f(As(c)===As(p)),disabled:!c.trim(),children:`Check`}),(0,K.jsx)(`button`,{onClick:()=>n(r.code,r.input,`Aufgabe ${r.n}: ${r.title}`),children:`▶ Step through it in the visualizer`})]}),d!==null&&(0,K.jsxs)(`div`,{className:`result ${d?`ok`:`bad`}`,children:[d?`✓ Correct!`:`✗ Not quite. Compare below, then step through the program to find where your thinking differed.`,!d&&(0,K.jsxs)(`div`,{className:`compare`,children:[(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`small`,{children:`yours`}),(0,K.jsx)(`pre`,{children:c})]}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`small`,{children:`actual`}),(0,K.jsx)(`pre`,{children:p})]})]})]}),(0,K.jsx)(`p`,{className:`note`,children:`Whitespace at line ends and empty lines are ignored when checking.`})]})]}):null,(0,K.jsxs)(`div`,{className:`solution`,children:[(0,K.jsx)(`button`,{className:o?``:`primary`,onClick:()=>s(e=>!e),"aria-expanded":o,children:o?`Hide solution`:`Show solution`}),o&&(0,K.jsxs)(K.Fragment,{children:[r.answer.map((e,t)=>(0,K.jsx)(`p`,{children:(0,K.jsx)($a,{text:e})},t)),r.code&&!r.predict&&(0,K.jsxs)(`div`,{className:`lesson-ex`,children:[(0,K.jsxs)(`div`,{className:`lesson-ex-head`,children:[(0,K.jsx)(`b`,{children:`Solution program`}),(0,K.jsx)(`button`,{className:`primary small`,onClick:()=>n(r.code,r.input,`Aufgabe ${r.n}: ${r.title}`),children:`▶ Open in visualizer`})]}),(0,K.jsx)(Ds,{code:r.code}),r.input&&(0,K.jsxs)(`div`,{className:`note`,children:[`sample input: `,(0,K.jsx)(`code`,{children:r.input.trim().replace(/\n/g,` ⏎ `)})]}),(0,K.jsx)(`div`,{className:`io-title`,children:`Output`}),(0,K.jsx)(`pre`,{className:`console`,children:p})]}),r.predict&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`div`,{className:`io-title`,children:`Actual output`}),(0,K.jsx)(`pre`,{className:`console`,children:p})]})]})]}),(0,K.jsxs)(`footer`,{className:`lesson-nav`,children:[(0,K.jsxs)(`label`,{className:`donebox`,children:[(0,K.jsx)(`input`,{type:`checkbox`,checked:!!i[r.n],onChange:m}),` I've done this one`]}),(0,K.jsx)(`span`,{className:`grow`}),r.n>1&&(0,K.jsxs)(`button`,{onClick:()=>t(r.n-1),children:[`← Aufgabe `,r.n-1]}),r.n<ms.length&&(0,K.jsxs)(`button`,{className:`primary`,onClick:()=>t(r.n+1),children:[`Aufgabe `,r.n+1,` →`]})]})]})]})}function Ms(e){let t=e.trim().replace(/_/g,``).replace(/\s+/g,``);try{if(/^-?0b[01]+$/i.test(t)||/^-?0x[0-9a-f]+$/i.test(t))return t.startsWith(`-`)?-BigInt(t.slice(1)):BigInt(t);if(/^-?\d+$/.test(t))return BigInt(t)}catch{}return null}var Ns=(e,t,n)=>n?BigInt.asIntN(t,e):BigInt.asUintN(t,e),Ps=(e,t)=>BigInt.asUintN(t,e).toString(2).padStart(t,`0`);function Fs({v:e,w:t,onFlip:n,cls:r}){let i=Ps(e,t);return(0,K.jsx)(`span`,{className:`bp-bits`,children:i.split(``).map((e,i)=>(0,K.jsx)(`button`,{type:`button`,className:`bp-bit b${e}${i%4==0&&i?` nib`:``} ${r?.(i)??``}`,onClick:n?()=>n(t-1-i):void 0,disabled:!n,title:`bit ${t-1-i} (value 2^${t-1-i} = ${2n**BigInt(t-1-i)})`,children:e},i))})}function Is(){let[e,t]=(0,l.useState)(8),[n,r]=(0,l.useState)(!1),[i,a]=(0,l.useState)(`10`),[o,s]=(0,l.useState)(`12`),[c,u]=(0,l.useState)(`&`),[d,f]=(0,l.useState)(3),p=Ns(Ms(i)??0n,e,n),m=Ns(Ms(o)??0n,e,n),h=c===`<<`||c===`>>`,g=c===`&`?p&m:c===`|`?p|m:c===`^`?p^m:c===`~`?~p:c===`<<`?p<<BigInt(d):p>>BigInt(d),_=Ns(g,e,n),v=Ps(p,e),y=Ps(m,e),b=Ps(_,e),x=t=>a(String(Ns(t,e,n))),S=t=>s(String(Ns(t,e,n))),ee=(e,t)=>e^1n<<BigInt(t),[te,C]=(0,l.useState)([]),ne=(0,l.useRef)(0),[w,re]=(0,l.useState)([]);(0,l.useEffect)(()=>{C(Ps(p,e).split(``).map(e=>({id:ne.current++,v:e}))),re([])},[i,e,n]);let ie=e=>{C(t=>{if(e===`<<`)return re(e=>[...e,t[0].v].slice(-6)),[...t.slice(1),{id:ne.current++,v:`0`}];let r=n&&t[0].v===`1`?`1`:`0`;return re(e=>[...e,t[t.length-1].v].slice(-6)),[{id:ne.current++,v:r},...t.slice(0,-1)]})},ae=Ns(BigInt(`0b`+(te.map(e=>e.v).join(``)||`0`)),e,n),T=e>16?15:24;return(0,K.jsxs)(`div`,{className:`bp`,children:[(0,K.jsxs)(`div`,{className:`bp-bar`,children:[(0,K.jsxs)(`label`,{children:[`width`,` `,(0,K.jsxs)(`select`,{value:e,onChange:e=>t(Number(e.target.value)),children:[(0,K.jsx)(`option`,{value:8,children:`8 bit (char)`}),(0,K.jsx)(`option`,{value:16,children:`16 bit (short)`}),(0,K.jsx)(`option`,{value:32,children:`32 bit (int)`})]})]}),(0,K.jsxs)(`label`,{children:[(0,K.jsx)(`input`,{type:`checkbox`,checked:n,onChange:e=>r(e.target.checked)}),` signed (two's complement)`]}),(0,K.jsx)(`div`,{className:`seg-btns`,children:[`&`,`|`,`^`,`~`,`<<`,`>>`].map(e=>(0,K.jsx)(`button`,{className:c===e?`on`:``,onClick:()=>u(e),children:e},e))})]}),(0,K.jsxs)(`div`,{className:`bp-rows`,children:[(0,K.jsxs)(`div`,{className:`bp-row`,children:[(0,K.jsx)(`span`,{className:`bp-lbl`,children:`a`}),(0,K.jsx)(`input`,{value:i,onChange:e=>a(e.target.value),"aria-label":`a (decimal, 0x… or 0b…)`}),(0,K.jsx)(Fs,{v:p,w:e,onFlip:e=>x(ee(p,e)),cls:h?t=>c===`<<`&&t<d||c===`>>`&&t>=e-d?`lost`:``:void 0}),(0,K.jsxs)(`span`,{className:`bp-dec`,children:[String(p),` `,(0,K.jsxs)(`small`,{children:[`0x`,BigInt.asUintN(e,p).toString(16).toUpperCase()]})]})]}),!h&&c!==`~`&&(0,K.jsxs)(`div`,{className:`bp-row`,children:[(0,K.jsxs)(`span`,{className:`bp-lbl`,children:[c,` b`]}),(0,K.jsx)(`input`,{value:o,onChange:e=>s(e.target.value),"aria-label":`b`}),(0,K.jsx)(Fs,{v:m,w:e,onFlip:e=>S(ee(m,e))}),(0,K.jsxs)(`span`,{className:`bp-dec`,children:[String(m),` `,(0,K.jsxs)(`small`,{children:[`0x`,BigInt.asUintN(e,m).toString(16).toUpperCase()]})]})]}),h&&(0,K.jsxs)(`div`,{className:`bp-row`,children:[(0,K.jsx)(`span`,{className:`bp-lbl`,children:c}),(0,K.jsx)(`input`,{type:`number`,min:0,max:e-1,value:d,onChange:t=>f(Math.max(0,Math.min(e-1,Number(t.target.value)))),"aria-label":`shift amount`}),(0,K.jsx)(`span`,{className:`bp-expl`,children:c===`<<`?`shift left by ${d} = multiply by 2^${d} = ${2**d}`:`shift right by ${d} = divide by 2^${d} = ${2**d} (rest is lost)`})]}),(0,K.jsxs)(`div`,{className:`bp-row res`,children:[(0,K.jsx)(`span`,{className:`bp-lbl`,children:`=`}),(0,K.jsx)(`code`,{className:`bp-c`,children:c===`~`?`~a`:h?`a ${c} ${d}`:`a ${c} b`}),(0,K.jsx)(Fs,{v:_,w:e,cls:t=>c===`&`?v[t]===`1`&&y[t]===`1`?`hit`:``:c===`|`||c===`^`?b[t]===`1`?`hit`:``:c===`<<`?t>=e-d?`newz`:``:c===`>>`&&t<d?`newz`:``}),(0,K.jsxs)(`span`,{className:`bp-dec`,children:[(0,K.jsx)(`b`,{children:String(_)}),` `,(0,K.jsxs)(`small`,{children:[`0x`,BigInt.asUintN(e,_).toString(16).toUpperCase()]}),g!==_&&(0,K.jsxs)(`span`,{className:`warn-inline`,children:[` overflow: exact result `,String(g),` does not fit in `,e,` bits`]})]})]})]}),(0,K.jsxs)(`p`,{className:`note`,children:[c===`&`&&`AND: a result bit is 1 only where BOTH a and b have a 1 (yellow). Use it to TEST or CLEAR bits with a mask.`,c===`|`&&`OR: a result bit is 1 where at least one of a, b has a 1. Use it to SET bits.`,c===`^`&&`XOR: a result bit is 1 where a and b are DIFFERENT. Use it to TOGGLE bits. a ^ a = 0.`,c===`~`&&`NOT: every bit is flipped. For signed numbers ~a = −a − 1 (two's complement), e.g. ~9 = −10.`,c===`<<`&&`Shift left: every bit moves one place to the left per step; zeros enter on the right; bits that leave on the left are lost (red).`,c===`>>`&&`Shift right: every bit moves right; for unsigned numbers zeros enter on the left (for negative signed numbers usually 1s – arithmetic shift).`,` Click any bit of a or b to flip it.`]}),(0,K.jsxs)(`div`,{className:`bp-anim`,children:[(0,K.jsxs)(`div`,{className:`bp-anim-head`,children:[(0,K.jsx)(`b`,{children:`Shift animation`}),` (on a):`,(0,K.jsx)(`button`,{onClick:()=>ie(`<<`),children:`<< 1`}),(0,K.jsx)(`button`,{onClick:()=>ie(`>>`),children:`>> 1`}),(0,K.jsx)(`button`,{onClick:()=>a(String(p)),children:`reset`}),(0,K.jsxs)(`span`,{children:[`value now: `,(0,K.jsx)(`b`,{children:String(ae)})]}),w.length>0&&(0,K.jsxs)(`span`,{className:`lostbits`,children:[`fell out: `,w.join(` `)]})]}),(0,K.jsx)(`div`,{className:`bp-track`,style:{width:e*T+4,height:30},children:te.map((e,t)=>(0,K.jsx)(`span`,{className:`bp-abit b${e.v}`,style:{left:t*T,width:T-3},children:e.v},e.id))})]}),(0,K.jsxs)(`details`,{className:`legend`,open:!0,children:[(0,K.jsx)(`summary`,{children:`Bit-mask recipes (k = bit number, 0 = rightmost)`}),(0,K.jsx)(`table`,{className:`simple`,children:(0,K.jsxs)(`tbody`,{children:[(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:(0,K.jsx)(`code`,{children:`x & (1 << k)`})}),(0,K.jsx)(`td`,{children:`test bit k (≠ 0 → set)`}),(0,K.jsxs)(`td`,{children:[(0,K.jsx)(`code`,{children:`x & 1`}),` is 1 for odd numbers`]})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:(0,K.jsx)(`code`,{children:`x |= (1 << k)`})}),(0,K.jsx)(`td`,{children:`set bit k to 1`}),(0,K.jsx)(`td`,{})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:(0,K.jsx)(`code`,{children:`x &= ~(1 << k)`})}),(0,K.jsx)(`td`,{children:`clear bit k to 0`}),(0,K.jsx)(`td`,{})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:(0,K.jsx)(`code`,{children:`x ^= (1 << k)`})}),(0,K.jsx)(`td`,{children:`toggle bit k`}),(0,K.jsx)(`td`,{})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:(0,K.jsx)(`code`,{children:`(x >> k) & 1`})}),(0,K.jsx)(`td`,{children:`read bit k as 0/1`}),(0,K.jsx)(`td`,{})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:(0,K.jsx)(`code`,{children:`x & 0x0F`})}),(0,K.jsx)(`td`,{children:`keep the lower 4 bits (lower nibble)`}),(0,K.jsx)(`td`,{})]})]})}),(0,K.jsxs)(`div`,{className:`bp-quick`,children:[`k =`,` `,Array.from({length:Math.min(e,8)},(e,t)=>(0,K.jsxs)(`span`,{className:`bp-k`,children:[t,`: `,(0,K.jsx)(`button`,{onClick:()=>x(p|1n<<BigInt(t)),children:`set`}),(0,K.jsx)(`button`,{onClick:()=>x(p&~(1n<<BigInt(t))),children:`clear`}),(0,K.jsx)(`button`,{onClick:()=>x(p^1n<<BigInt(t)),children:`toggle`})]},t))]})]})]})}var Ls=[[`1`,`()  []  ->  .  x++  x--`,`left → right`],[`2`,`!  ~  ++x  --x  -x  +x  *p  &x  (type)  sizeof`,`right → left`],[`3`,`*  /  %`,`left → right`],[`4`,`+  -`,`left → right`],[`5`,`<<  >>`,`left → right`],[`6`,`<  <=  >  >=`,`left → right`],[`7`,`==  !=`,`left → right`],[`8`,`&`,`left → right`],[`9`,`^`,`left → right`],[`10`,`|`,`left → right`],[`11`,`&&`,`left → right`],[`12`,`||`,`left → right`],[`13`,`?:`,`right → left`],[`14`,`=  +=  -=  *=  /=  %=  &=  ^=  |=  <<=  >>=`,`right → left`],[`15`,`,`,`left → right`]];function Rs(e,t,n=!0){let r=e=>n?e:`(${e})`;switch(e.k){case`num`:case`str`:case`id`:return t.slice(e.start,e.end);case`bin`:case`assign`:return r(`${Rs(e.l,t,!1)} ${e.op} ${Rs(e.r,t,!1)}`);case`un`:return r(`${e.op===`pre++`?`++`:e.op===`pre--`?`--`:e.op}${Rs(e.e,t,!1)}`);case`post`:return r(`${Rs(e.e,t,!1)}${e.op}`);case`cond`:return r(`${Rs(e.c,t,!1)} ? ${Rs(e.a,t,!1)} : ${Rs(e.b,t,!1)}`);case`call`:return`${Rs(e.f,t,!1)}(${e.args.map(e=>Rs(e,t,!0)).join(`, `)})`;case`index`:return`${Rs(e.a,t,!1)}[${Rs(e.i,t,!0)}]`;case`member`:return`${Rs(e.e,t,!1)}${e.arrow?`->`:`.`}${e.name}`;case`cast`:return r(`(${X(e.t)})${Rs(e.e,t,!1)}`);case`sizeof`:return e.t?`sizeof(${X(e.t)})`:`sizeof ${Rs(e.e,t,!1)}`;case`comma`:return r(`${Rs(e.l,t,!1)}, ${Rs(e.r,t,!1)}`)}}function zs(){let[e,t]=(0,l.useState)(`x = a + b * c << 2 > 5 && !d || e`),n=(0,l.useMemo)(()=>{let t=`int main(void) {\n${e};\n}`;try{let e=Yo(t).funcs.get(`main`).body,n=e.k===`block`?e.body[0]:void 0;return!n||n.k!==`expr`?{err:`Please enter one expression.`}:{ok:Rs(n.e,t)}}catch(e){return{err:e.message}}},[e]);return(0,K.jsxs)(`div`,{className:`prec`,children:[(0,K.jsx)(`div`,{className:`bp-bar`,children:(0,K.jsx)(`input`,{className:`wide mono`,value:e,onChange:e=>t(e.target.value),"aria-label":`C expression`})}),(0,K.jsx)(`div`,{className:`prec-out`,children:n.ok?(0,K.jsx)(`code`,{children:n.ok}):(0,K.jsx)(`span`,{className:`ex-warn`,children:n.err})}),(0,K.jsxs)(`p`,{className:`note`,children:[`The parentheses show how C groups your expression (operators higher in the table bind stronger). Try: `,(0,K.jsx)(`code`,{children:`*p++`}),`, `,(0,K.jsx)(`code`,{children:`a = b = 3`}),`, `,(0,K.jsx)(`code`,{children:`x & 1 == 0`}),` (a classic bug!), `,(0,K.jsx)(`code`,{children:`-6*5%-4/2`}),`.`]}),(0,K.jsxs)(`table`,{className:`simple prec-t`,children:[(0,K.jsx)(`thead`,{children:(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`th`,{children:`rank`}),(0,K.jsx)(`th`,{children:`operators`}),(0,K.jsx)(`th`,{children:`associativity`})]})}),(0,K.jsx)(`tbody`,{children:Ls.map(e=>(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:e[0]}),(0,K.jsx)(`td`,{className:`mono`,children:e[1]}),(0,K.jsx)(`td`,{children:e[2]})]},e[0]))})]})]})}var Bs=[[`%f|%5.2f|%5.0f|%.3f`,`12.3456, 12.3456, 12.3456, 12.3456`],[`:%10s:%-10s:%.10s:`,`"Hello, World", "Hello, World", "Hello, World"`],[`%d %o %x %X %c`,`255, 255, 255, 255, 65`],[`%8.2f|%10.0f|%-8d|%08d`,`3.14159, 1234.5, 42, 42`],[`%e %E %g`,`0.000006, 0.000006, 0.000006`],[`Pi = %f / %.3f / %.0f`,`3.141592, 3.141592, 3.141592`],[`%d %f`,`3.5, 7`]];function Vs(){let[e,t]=(0,l.useState)(Bs[0][0]),[n,r]=(0,l.useState)(Bs[0][1]),i=(0,l.useMemo)(()=>fs(`int main(void) {\n  printf("${e.replace(/(^|[^\\])"/g,`$1\\"`)}"${n.trim()?`, `+n:``});\n  return 0;\n}`,{eof:!0}),[e,n]),a=i.steps.flatMap(e=>e.warn);return(0,K.jsxs)(`div`,{className:`pf`,children:[(0,K.jsxs)(`div`,{className:`pf-row`,children:[(0,K.jsx)(`code`,{children:`printf("`}),(0,K.jsx)(`input`,{className:`mono`,value:e,onChange:e=>t(e.target.value),"aria-label":`format string`}),(0,K.jsx)(`code`,{children:`",`}),(0,K.jsx)(`input`,{className:`mono`,value:n,onChange:e=>r(e.target.value),"aria-label":`arguments`}),(0,K.jsx)(`code`,{children:`);`})]}),(0,K.jsx)(`div`,{className:`pf-presets`,children:Bs.map((e,n)=>(0,K.jsx)(`button`,{className:`small`,onClick:()=>{t(e[0]),r(e[1])},children:e[0]},n))}),(0,K.jsx)(`pre`,{className:`console pf-out`,children:i.status===`done`?i.stdout.replace(/ /g,`·`):i.error?.msg}),a.map((e,t)=>(0,K.jsxs)(`div`,{className:`ex-warn`,children:[`⚠ `,e]},t)),(0,K.jsx)(`p`,{className:`note`,children:`Spaces are shown as · so you can count the field width. Format: %[flags][width][.precision]type – flags: - left-align, 0 zero-pad, + always sign.`})]})}function Hs(){let e=[[`hello.c`,`source code (text)`,`#include <stdio.h>
int main(void) {
  printf("Hi\\n");
}`],[`Preprocessor`,`#include, #define, comments removed`,`…800 lines of stdio.h…
int main(void) {
  printf("Hi\\n");
}`],[`Compiler`,`C → assembly, syntax check`,`main:
  lea rcx, .LC0
  call puts
  xor eax, eax
  ret`],[`Assembler`,`assembly → machine code`,`hello.o
48 8d 0d 00 00 00 00
e8 00 00 00 00 …`],[`Linker`,`+ C library (printf) → executable`,`hello.exe`]];return(0,K.jsx)(`div`,{className:`chain`,children:e.map((t,n)=>(0,K.jsxs)(`div`,{className:`chain-step`,children:[(0,K.jsxs)(`div`,{className:`chain-box`,children:[(0,K.jsx)(`b`,{children:t[0]}),(0,K.jsx)(`small`,{children:t[1]}),(0,K.jsx)(`pre`,{children:t[2]})]}),n<e.length-1&&(0,K.jsx)(`div`,{className:`chain-arrow`,children:`→`})]},n))})}function Us(){return(0,K.jsxs)(`div`,{className:`hier`,children:[[[`CPU registers`,`~100 bytes`,`< 1 ns`,18],[`L1 cache`,`32–64 KiB`,`~1 ns`,30],[`L2 / L3 cache`,`0.5–64 MiB`,`3–15 ns`,44],[`Main memory (RAM)`,`8–64 GiB`,`~70 ns`,60],[`SSD`,`0.5–4 TB`,`~0.1 ms`,78],[`Hard disk / network`,`TBs`,`~10 ms`,96]].map(e=>(0,K.jsxs)(`div`,{className:`hier-row`,style:{width:`${e[3]}%`},children:[(0,K.jsx)(`b`,{children:e[0]}),(0,K.jsx)(`span`,{children:e[1]}),(0,K.jsx)(`span`,{children:e[2]})]},e[0])),(0,K.jsx)(`div`,{className:`note`,children:`↑ faster, smaller, more expensive per byte · ↓ slower, bigger, cheaper. Registers and RAM are volatile (lost without power); SSD/disk are persistent.`})]})}function Ws(e,t){let n=e.trim().replace(/[\s_]/g,``);if(!n)return null;let r=n.startsWith(`-`),i=n.replace(/^[-+]/,``).replace(/^0[xX]/,t===16?``:`0x`).replace(/^0[bB]/,t===2?``:`0b`),a=`0123456789abcdef`.slice(0,t);if(!RegExp(`^[${a}]+$`,`i`).test(i))return null;let o=0n;for(let e of i.toLowerCase())o=o*BigInt(t)+BigInt(a.indexOf(e));return r?-o:o}function Gs(){let[e,t]=(0,l.useState)(`156`),[n,r]=(0,l.useState)(10),[i,a]=(0,l.useState)(8),o=Ws(e,n),s=[];if(o!==null&&o>0n&&o<1n<<32n){let e=o;for(;e>0n;)s.push({q:e/2n,r:e%2n}),e/=2n}let c=-(1n<<BigInt(i-1)),u=(1n<<BigInt(i))-1n,d=o!==null&&o>=c&&o<=u,f=o===null?0n:BigInt.asUintN(i,o),p=(e,t)=>e.replace(RegExp(`(?=(.{${t}})+$)`,`g`),` `).trim();return(0,K.jsxs)(`div`,{className:`nb`,children:[(0,K.jsxs)(`div`,{className:`bp-bar`,children:[(0,K.jsx)(`input`,{value:e,onChange:e=>t(e.target.value),"aria-label":`number`}),(0,K.jsx)(`div`,{className:`seg-btns`,children:[10,2,8,16].map(e=>(0,K.jsxs)(`button`,{className:n===e?`on`:``,onClick:()=>r(e),children:[`base `,e]},e))}),(0,K.jsxs)(`label`,{children:[`stored in`,` `,(0,K.jsxs)(`select`,{value:i,onChange:e=>a(Number(e.target.value)),children:[(0,K.jsx)(`option`,{value:8,children:`8 bit`}),(0,K.jsx)(`option`,{value:16,children:`16 bit`}),(0,K.jsx)(`option`,{value:32,children:`32 bit`})]})]})]}),o===null?(0,K.jsxs)(`p`,{className:`ex-warn`,children:[`Not a valid base-`,n,` number.`]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`table`,{className:`simple nb-t`,children:(0,K.jsxs)(`tbody`,{children:[(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`decimal`}),(0,K.jsx)(`td`,{className:`mono`,children:String(o)})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`binary`}),(0,K.jsxs)(`td`,{className:`mono`,children:[o<0n?`-`:``,p((o<0n?-o:o).toString(2),4)]})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`octal (C: 0…)`}),(0,K.jsxs)(`td`,{className:`mono`,children:[o<0n?`-`:``,`0`,(o<0n?-o:o).toString(8)]})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`hexadecimal (C: 0x…)`}),(0,K.jsxs)(`td`,{className:`mono`,children:[o<0n?`-`:``,`0x`,(o<0n?-o:o).toString(16).toUpperCase()]})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsxs)(`td`,{children:[i,` bits in memory`]}),(0,K.jsxs)(`td`,{className:`mono`,children:[d?p(f.toString(2).padStart(i,`0`),4):`does not fit!`,d&&(0,K.jsxs)(`small`,{children:[` `,`= `,String(BigInt.asIntN(i,o)),` as signed, `,String(f),` as unsigned`]})]})]})]})}),o<0n&&d&&(0,K.jsxs)(`div`,{className:`nb-tc`,children:[(0,K.jsxs)(`b`,{children:[`Two's complement of `,String(o),`:`]}),` `,String(-o),` = `,(0,K.jsx)(`code`,{children:(-o).toString(2).padStart(i,`0`)}),` → invert every bit `,(0,K.jsx)(`code`,{children:BigInt.asUintN(i,~-o).toString(2).padStart(i,`0`)}),` → add 1 `,(0,K.jsx)(`code`,{children:f.toString(2).padStart(i,`0`)})]}),s.length>0&&s.length<=16&&(0,K.jsxs)(`details`,{className:`legend`,children:[(0,K.jsx)(`summary`,{children:`Decimal → binary by repeated division by 2`}),(0,K.jsx)(`table`,{className:`simple`,children:(0,K.jsx)(`tbody`,{children:s.map((e,t)=>(0,K.jsxs)(`tr`,{children:[(0,K.jsxs)(`td`,{className:`mono`,children:[String(t===0?o:s[t-1].q),` : 2 = `,String(e.q)]}),(0,K.jsxs)(`td`,{children:[`remainder `,String(e.r)]})]},t))})}),(0,K.jsxs)(`p`,{className:`note`,children:[`Read the remainders from bottom to top: `,s.map(e=>String(e.r)).reverse().join(``)]})]}),(0,K.jsxs)(`p`,{className:`note`,children:[`Range of `,i,` bits: unsigned 0 … `,String(u),`, signed (two's complement) `,String(c),` … `,String((1n<<BigInt(i-1))-1n),`.`]})]})]})}var Ks={0:`\\0 NUL`,7:`\\a BEL`,8:`\\b BS`,9:`\\t TAB`,10:`\\n LF`,13:`\\r CR`,27:`ESC`,32:`space`,127:`DEL`};function qs(){let[e,t]=(0,l.useState)(65);return(0,K.jsxs)(`div`,{className:`ascii`,children:[(0,K.jsx)(`div`,{className:`ascii-grid`,children:Array.from({length:128},(n,r)=>(0,K.jsxs)(`button`,{className:`ac${e===r?` on`:``}${r<32||r===127?` ctrl`:``}${[48,65,97].includes(r)?` key`:``}`,onClick:()=>t(r),title:`${r} = 0x${r.toString(16)}`,children:[(0,K.jsx)(`span`,{className:`ac-c`,children:r<32||r===127?Ks[r]?.split(` `)[0]??`·`:r===32?`␣`:String.fromCharCode(r)}),(0,K.jsx)(`span`,{className:`ac-n`,children:r})]},r))}),(0,K.jsxs)(`div`,{className:`ascii-info`,children:[(0,K.jsx)(`b`,{className:`big`,children:e<32||e===127?Ks[e]??`control char`:e===32?`space`:`'${String.fromCharCode(e)}'`}),(0,K.jsxs)(`span`,{children:[`decimal `,(0,K.jsx)(`b`,{children:e}),` · hex `,(0,K.jsxs)(`b`,{children:[`0x`,e.toString(16).toUpperCase()]}),` · octal `,(0,K.jsxs)(`b`,{children:[`0`,e.toString(8)]}),` · binary `,(0,K.jsx)(`b`,{children:e.toString(2).padStart(8,`0`)})]}),(0,K.jsxs)(`span`,{className:`note`,children:[e>=48&&e<=57&&`digit: '${String.fromCharCode(e)}' - '0' = ${e-48}`,e>=65&&e<=90&&`upper case: + 32 → '${String.fromCharCode(e+32)}' (only bit 5 differs!)`,e>=97&&e<=122&&`lower case: − 32 → '${String.fromCharCode(e-32)}'`]}),(0,K.jsx)(`span`,{className:`note`,children:`Remember: '0' = 48, 'A' = 65, 'a' = 97, ' ' = 32, '\\n' = 10, '\\0' = 0.`})]})]})}function Js(){let[e,t]=(0,l.useState)(`0.1`),[n,r]=(0,l.useState)(!1),[i,a]=(0,l.useState)(null),o=n?64:32,s=n?11:8,c=n?1023:127,u=new DataView(new ArrayBuffer(8)),d;if(i&&i.length===o)d=i;else{let t=Number(e);n?(u.setFloat64(0,t),d=u.getBigUint64(0).toString(2).padStart(64,`0`)):(u.setFloat32(0,t),d=u.getUint32(0).toString(2).padStart(32,`0`))}let f;n?(u.setBigUint64(0,BigInt(`0b`+d)),f=u.getFloat64(0)):(u.setUint32(0,parseInt(d,2)>>>0),f=u.getFloat32(0));let p=d[0],m=d.slice(1,1+s),h=d.slice(1+s),g=parseInt(m,2),_=h.split(``).reduce((e,t,n)=>e+(t===`1`?2**-(n+1):0),0),v=g===0?_===0?`zero`:`subnormal`:g===2**s-1?_===0?`infinity`:`NaN`:`normal`,y=e=>a(d.slice(0,e)+(d[e]===`1`?`0`:`1`)+d.slice(e+1));return(0,K.jsxs)(`div`,{className:`ieee`,children:[(0,K.jsxs)(`div`,{className:`bp-bar`,children:[(0,K.jsx)(`input`,{value:i?String(f):e,onChange:e=>{t(e.target.value),a(null)},"aria-label":`number`}),(0,K.jsxs)(`div`,{className:`seg-btns`,children:[(0,K.jsx)(`button`,{className:n?``:`on`,onClick:()=>{r(!1),a(null)},children:`float (32 bit)`}),(0,K.jsx)(`button`,{className:n?`on`:``,onClick:()=>{r(!0),a(null)},children:`double (64 bit)`})]}),[`0.1`,`1`,`-6.25`,`3.14159`,`1e38`,`0`].map(e=>(0,K.jsx)(`button`,{className:`small`,onClick:()=>{t(e),a(null)},children:e},e))]}),(0,K.jsx)(`div`,{className:`ieee-bits`,style:{fontSize:n?11:14},children:d.split(``).map((e,t)=>(0,K.jsx)(`button`,{className:`ib b${e} ${t===0?`sgn`:t<=s?`exp`:`man`}`,onClick:()=>y(t),title:t===0?`sign bit`:t<=s?`exponent bit`:`mantissa (fraction) bit`,children:e},t))}),(0,K.jsxs)(`div`,{className:`ieee-legend`,children:[(0,K.jsx)(`span`,{className:`sgn`,children:`sign 1 bit`}),(0,K.jsxs)(`span`,{className:`exp`,children:[`exponent `,s,` bits (bias `,c,`)`]}),(0,K.jsxs)(`span`,{className:`man`,children:[`mantissa `,o-1-s,` bits`]})]}),(0,K.jsx)(`table`,{className:`simple`,children:(0,K.jsxs)(`tbody`,{children:[(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`sign`}),(0,K.jsxs)(`td`,{children:[p,` → `,p===`1`?`negative`:`positive`]})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`exponent`}),(0,K.jsxs)(`td`,{children:[m,` = `,g,` → `,v===`normal`?`${g} − ${c} = ${g-c}`:v]})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`mantissa`}),(0,K.jsxs)(`td`,{children:[`1.`,h.replace(/0+$/,``)||`0`,`₂ = `,v===`normal`?1+_:_]})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`value`}),(0,K.jsx)(`td`,{children:v===`normal`?(0,K.jsxs)(K.Fragment,{children:[`(−1)^`,p,` × `,1+_,` × 2^`,g-c,` = `,(0,K.jsx)(`b`,{children:String(f)})]}):(0,K.jsx)(`b`,{children:String(f)})})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`exactly stored`}),(0,K.jsx)(`td`,{className:`mono`,children:isFinite(f)?f.toPrecision(n?25:20):String(f)})]})]})}),(0,K.jsx)(`p`,{className:`note`,children:`Click bits to flip them. Notice that 0.1 is stored as 0.100000001490116… in a float – that's why floats should never be compared with ==.`})]})}function Ys(e){return e===0?`\\0`:e===10?`\\n`:e===9?`\\t`:e===32?`␣`:e>=33&&e<127?String.fromCharCode(e):``}function Xs(e,t,n){let r=J(n),i=e.scalar(t,n),a=e.isInit(t,r);if(i===null)return{text:`—`,init:!1,raw:null};if(n.k===`ptr`)return{text:Number(i)===0?`NULL`:Z(Number(i)),init:a,raw:i};if(n.k===`int`&&n.name===`char`){let e=Ys(Number(i)&255);return{text:e?`'${e}'`:String(i),init:a,raw:i}}return{text:os(i,n),init:a,raw:i}}function Zs(e,t,n,r=0){if(n.k===`arr`){if(n.of.k===`int`&&n.of.name===`char`){let r=e.cstring(t,Math.min(n.n??0,40));return r===null?`?`:`"${r.replace(/\n/g,`\\n`)}"`}let i=Math.min(n.n??0,r?4:8),a=[];for(let o=0;o<i;o++)a.push(Zs(e,t+o*J(n.of),n.of,r+1));return`{${a.join(`,`)}${(n.n??0)>i?`,…`:``}}`}if(n.k===`struct`)return r>1?`{…}`:`{${n.info.fields.map(n=>Zs(e,t+n.offset,n.type,r+1)).join(`, `)}}`;let i=Xs(e,t,n);return i.init?n.k===`int`&&n.name===`char`?String(i.raw):n.k===`ptr`?i.text===`NULL`?`NULL`:`→`+i.text.slice(-4):i.text:`?`}function Qs(e,t){let n=t*8;return BigInt.asUintN(n,BigInt(e)).toString(2).padStart(n,`0`).replace(/(.{4})(?=.)/g,`$1 `)}function $s(e,t){let n=new DataView(new ArrayBuffer(8));if(t){n.setFloat32(0,e);let t=n.getUint32(0).toString(2).padStart(32,`0`);return`${t[0]} ${t.slice(1,9)} ${t.slice(9)}`}n.setFloat64(0,e);let r=n.getBigUint64(0).toString(2).padStart(64,`0`);return`${r[0]} ${r.slice(1,12)} ${r.slice(12)}`}function ec(e){return e.k===`ptr`?`t-ptr`:e.k===`float`?`t-float`:e.k===`int`?e.name===`char`?`t-char`:`t-int`:e.k===`struct`?`t-struct`:`t-other`}var tc=e=>`…`+(e>>>0).toString(16).slice(-4),nc=[{id:`basic`,title:`1 · & and * – a note with a house number`,code:`#include <stdio.h>

int main(void)
{
    int x = 5;                          @@x
    int *p;                             @@p
    p = &x;                             @@pa
    *p = 7;                             @@ps
    printf("x = %d, *p = %d\\n", x, *p);  @@pr
    return 0;
}
`,notes:{x:`A house is built for **x**. Its roof shows the **house number** (the address). Inside lies the value **5**.`,p:`**p** gets a house of its own (8 bytes – an address is 8 bytes on a 64-bit PC). Nothing has been written inside yet, so it holds **??? = old garbage**. Following p now would crash the program.`,pa:`**&x** asks: *what is the house number of x?* That number is written **inside p's house** as a note. The arrow shows the result: **p points to x**.`,ps:`**\\*p** means: *read the number inside p and walk to that house*. It is x's house, so the 7 goes **into x** – although this line never mentions x!`,pr:`**x** and **\\*p** are the same house, so both print 7.`}},{id:`array`,title:`2 · Array street and p++`,code:`#include <stdio.h>

int main(void)
{
    int a[4] = {10, 20, 30, 40};        @@a
    int *p = a;                         @@p
    p++;                                @@inc
    *p = 25;                            @@w
    *(p + 2) = 45;                      @@w2
    p = &a[0];                          @@back
    printf("%d %d %d %d\\n", a[0], a[1], a[2], a[3]);
    return 0;
}
`,notes:{a:`An array is **4 houses side by side**. Their house numbers grow by **4**, because every int house is 4 bytes wide.`,p:`The array name **a** means *the house number of the first house* (a == &a[0]). So p now contains the number of a[0].`,inc:`**p++** does not add 1 to the number – it moves to the **next house**: + sizeof(int) = **+4**. Compare the note inside p before and after.`,w:`**\\*p = 25**: walk to the house written in p – that is now **a[1]** – and put 25 inside.`,w2:`**p + 2** = the house number two houses further (+2 × 4 = +8). **\\*(p + 2)** writes into **a[3]**. p itself does **not** move.`,back:`**&a[0]** is the same number as **a**: p points to the first house again.`}},{id:`byref`,title:`3 · A function gets a house number (call by reference)`,code:`#include <stdio.h>

void verdopple(int *z)                  @@fn
{
    *z = *z * 2;                        @@body
}                                       @@ret

int main(void)
{
    int n = 4;                          @@n
    verdopple(&n);                      @@call
    printf("n = %d\\n", n);
    return 0;
}
`,notes:{n:`**n** lives in main's street, with 4 inside.`,fn:`Calling verdopple opens a **new street** (stack frame). Its parameter **z** is a **new house**. The argument **&n** – n's house number – is **copied** inside it.`,body:`**\\*z**: walk to the house whose number is written in z. That is **n in main's street**, so n becomes 8.`,ret:`verdopple ends: its street, including the house z, is **torn down**.`,call:`Back in main: **n stays 8**, because the function changed n's house directly. Without the pointer (void verdopple(int z)) only a copy would have changed.`}},{id:`swap`,title:`4 · Swapping two houses`,code:`#include <stdio.h>

void tausche(int *a, int *b)            @@fn
{
    int hilf;
    hilf = *a;                          @@h
    *a = *b;                            @@a
    *b = hilf;                          @@b
}

int main(void)
{
    int x = 3, y = 9;
    tausche(&x, &y);                    @@call
    printf("x = %d, y = %d\\n", x, y);
    return 0;
}
`,notes:{fn:`tausche gets two notes: **a** contains x's house number, **b** contains y's house number.`,h:`**hilf = \\*a**: walk to x's house, read 3, put a copy into hilf.`,a:`**\\*a = \\*b**: read what is in y's house (9) and put it into x's house.`,b:`**\\*b = hilf**: put the saved 3 into y's house. The swap happened in **main's** houses.`,call:`x and y are swapped. This is why **scanf needs &**: it must know which house to put the value into.`}},{id:`exam`,title:`5 · Exam style: *(b + i) and *(b++)`,code:`#include <stdio.h>
#define N 3

void skaliere(const double *a, double *b, int n)   @@fn
{
    int i;
    for (i = 0; i < n; ++i)
        *(b + i) = a[i] * 2.0;          @@cp
    for (i = 0; i < n; ++i)
        *(b++) /= 4.0;                  @@div
}                                       @@ret

int main(void)
{
    double A[N] = {1.0, 2.0, 3.0}, B[N];
    skaliere(A, B, N);                  @@call
    printf("%.2f %.2f %.2f\\n", B[0], B[1], B[2]);
    return 0;
}
`,notes:{fn:`The arrays are **not** copied. a and b only get **house numbers**: a = number of A[0], b = number of B[0]. n is an ordinary copy of 3.`,cp:`**\\*(b + i)**: start at the house number in b and go **i houses** further (each double house is **8 bytes**, so + i × 8). That is **B[i]** in main's street – the same as b[i].`,div:`**\\*(b++) /= 4.0**: first use the house that b shows now (divide its content by 4), **then** move the note in b one house further (+8). Watch the number inside b grow.`,ret:`Only the **local copy b** was moved. Its street is torn down now.`,call:`B in main was never moved – it still starts at the same house. Its contents were changed through the pointer: 0.50 1.00 1.50.`}}];function rc(e){let t=[];for(let n of e)if(!n.hidden){if(n.type.k===`arr`){let e=n.type.n??0,r=J(n.type.of);for(let i=0;i<e;i++)t.push({name:`${n.name}[${i}]`,addr:n.addr+i*r,t:n.type.of})}else t.push({name:n.name,addr:n.addr,t:n.type})}return t.sort((e,t)=>e.addr-t.addr)}var ic=(e,t,n)=>e.some(([e,r])=>e<t+n&&t<e+r);function ac({text:e}){let t=e.replace(/\\\*/g,``).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/);return(0,K.jsx)(K.Fragment,{children:t.map((e,t)=>{let n=e=>e.replace(/\u0001/g,`*`);return e.startsWith(`**`)?(0,K.jsx)(`b`,{children:n(e.slice(2,-2))},t):e.startsWith(`*`)&&e.length>2?(0,K.jsx)(`i`,{children:n(e.slice(1,-1))},t):(0,K.jsx)(`span`,{children:n(e)},t)})})}function oc(){let[e,t]=(0,l.useState)(nc[0].id),n=nc.find(t=>t.id===e),{code:r,keyOfLine:i}=(0,l.useMemo)(()=>{let e=new Map;return{code:n.code.split(`
`).map((t,n)=>{let r=/\s*@@(\w+)\s*$/.exec(t);return r&&e.set(n+1,r[1]),r?t.slice(0,r.index):t}).join(`
`),keyOfLine:e}},[n]),a=(0,l.useMemo)(()=>fs(r).steps.filter(e=>e.kind!==`start`),[r]),[o,s]=(0,l.useState)(0),c=Math.min(o,a.length-1),u=a[c],d=e=>{t(e),s(0)},f=new Wo(u.mem),p=u.frames.map(e=>({fn:e.fn,houses:rc(e.vars)})),m=p.flatMap(e=>e.houses),h=new Map(m.map(e=>[e.addr,e])),g=32+Math.max(1,...p.map(e=>e.houses.length))*150,_=56+p.length*190,v=new Map;p.forEach((e,t)=>e.houses.forEach((e,n)=>v.set(e.addr,{x:16+n*150,y:56+t*190})));let y=n.notes[i.get(u.line)??``]??``,b=m.filter(e=>e.t.k===`ptr`),x=Cs(r.replace(/\n$/,``)).split(`
`);return(0,K.jsxs)(`div`,{className:`ph`,children:[(0,K.jsx)(`div`,{className:`seg-btns ph-scen`,children:nc.map(t=>(0,K.jsx)(`button`,{className:t.id===e?`on`:``,onClick:()=>d(t.id),children:t.title},t.id))}),(0,K.jsxs)(`div`,{className:`ph-main`,children:[(0,K.jsxs)(`div`,{className:`ph-code`,children:[(0,K.jsx)(`pre`,{className:`codeblock`,children:x.map((e,t)=>(0,K.jsxs)(`div`,{className:`ph-line${t+1===u.line?` cur`:``}`,children:[(0,K.jsx)(`span`,{className:`ph-ln`,children:t+1}),(0,K.jsx)(`span`,{dangerouslySetInnerHTML:{__html:e||` `}})]},t))}),(0,K.jsxs)(`div`,{className:`ph-nav`,children:[(0,K.jsx)(`button`,{onClick:()=>s(0),disabled:c===0,title:`Start (Home)`,children:`⏮`}),(0,K.jsx)(`button`,{onClick:()=>s(c-1),disabled:c===0,children:`◀ Back`}),(0,K.jsxs)(`span`,{children:[`step `,c+1,` / `,a.length]}),(0,K.jsx)(`button`,{className:`primary`,onClick:()=>s(c+1),disabled:c>=a.length-1,children:`Next ▶`})]})]}),(0,K.jsx)(`div`,{className:`ph-side`,children:(0,K.jsxs)(`div`,{className:`ph-explain`,children:[(0,K.jsxs)(`div`,{className:`ph-what`,children:[`line `,u.line,`: `,y?(0,K.jsx)(ac,{text:y}):u.desc]}),y&&(0,K.jsx)(`div`,{className:`ph-desc`,children:u.desc})]})}),(0,K.jsxs)(`div`,{className:`ph-street`,children:[(0,K.jsxs)(`svg`,{viewBox:`0 0 ${g} ${_}`,width:`100%`,style:{maxWidth:g},role:`img`,"aria-label":`memory as houses`,children:[(0,K.jsx)(`defs`,{children:(0,K.jsx)(`marker`,{id:`ph-ah`,viewBox:`0 0 10 10`,refX:`8`,refY:`5`,markerWidth:`7`,markerHeight:`7`,orient:`auto-start-reverse`,children:(0,K.jsx)(`path`,{d:`M0,0 L10,5 L0,10 z`,className:`ph-ahead`})})}),p.map((e,t)=>(0,K.jsx)(`text`,{x:16,y:56+t*190-34,className:`ph-rowname`,children:e.fn===`main`?`main() – main's street`:`${e.fn}() – a new street, only while the function runs`},e.fn+t)),m.map(e=>{let t=v.get(e.addr),n=J(e.t),r=Xs(f,e.addr,e.t),i=ic(u.writes,e.addr,n),a=!i&&ic(u.reads,e.addr,n),o=e.t.k===`ptr`,s=o&&r.raw!==null?Number(r.raw):0,c=r.init?o?s===0?`NULL`:Z(s):r.text:`???`;return(0,K.jsxs)(`g`,{className:`ph-house${i?` w`:a?` r`:``}${o?` ptr`:``}`,children:[(0,K.jsx)(`title`,{children:`${e.name}: ${X(e.t)}, ${n} bytes, house number ${Z(e.addr)}${r.init?``:` – not initialised (garbage)`}`}),(0,K.jsx)(`polygon`,{points:`${t.x-6},${t.y} ${t.x+66},${t.y-30} ${t.x+132+6},${t.y}`,className:`ph-roof`}),(0,K.jsx)(`rect`,{x:t.x+14,y:t.y-15,width:104,height:14,rx:3,className:`ph-plate`}),(0,K.jsx)(`text`,{x:t.x+66,y:t.y-4.5,textAnchor:`middle`,className:`ph-addr`,children:Z(e.addr)}),(0,K.jsx)(`rect`,{x:t.x,y:t.y,width:132,height:64,className:`ph-wall`}),o&&r.init?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`rect`,{x:t.x+10,y:t.y+14,width:112,height:34,rx:2,className:`ph-note`,transform:`rotate(-2 ${t.x+66} ${t.y+31})`}),(0,K.jsx)(`text`,{x:t.x+66,y:t.y+36,textAnchor:`middle`,className:`ph-val ptr`,children:c})]}):(0,K.jsx)(`text`,{x:t.x+66,y:t.y+41,textAnchor:`middle`,className:`ph-val${r.init?``:` garbage`}`,children:c}),(0,K.jsx)(`text`,{x:t.x+66,y:t.y+82,textAnchor:`middle`,className:`ph-name`,children:e.name}),(0,K.jsxs)(`text`,{x:t.x+66,y:t.y+97,textAnchor:`middle`,className:`ph-type`,children:[X(e.t),` · `,n,` B`]})]},e.addr)}),b.map(e=>{let t=Xs(f,e.addr,e.t);if(!t.init||t.raw===null)return null;let n=h.get(Number(t.raw));if(!n)return null;let r=v.get(e.addr),i=v.get(n.addr),a=r.x+66,o=i.x+66,s;if(r.y===i.y){let e=70+Math.abs(a-o)*.08;s=`M${a},${r.y-30} C${a},${r.y-e} ${o},${i.y-e} ${o},${i.y-32}`}else s=r.y>i.y?`M${a},${r.y-30} C${a},${r.y-80} ${o},${i.y+150} ${o},${i.y+102}`:`M${a},${r.y+102} C${a},${r.y+150} ${o},${i.y-80} ${o},${i.y-32}`;return(0,K.jsx)(`path`,{d:s,className:`ph-arrow`,markerEnd:`url(#ph-ah)`},e.addr)})]}),b.length>0&&(0,K.jsxs)(`table`,{className:`ph-read`,children:[(0,K.jsx)(`thead`,{children:(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`th`,{children:`pointer`}),(0,K.jsx)(`th`,{children:`p – the note (number inside)`}),(0,K.jsx)(`th`,{children:`*p – look inside that house`}),(0,K.jsx)(`th`,{children:`&p – p's own house number`})]})}),(0,K.jsx)(`tbody`,{children:b.map(e=>{let t=Xs(f,e.addr,e.t),n=t.init&&t.raw!==null?h.get(Number(t.raw)):void 0,r=n?Xs(f,n.addr,n.t):null;return(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:(0,K.jsx)(`code`,{children:e.name})}),(0,K.jsxs)(`td`,{children:[(0,K.jsx)(`code`,{children:t.init?Number(t.raw)===0?`NULL`:Z(Number(t.raw)):`??? (garbage)`}),n&&(0,K.jsxs)(`span`,{className:`muted`,children:[` = &`,n.name]})]}),(0,K.jsx)(`td`,{children:n&&r?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`code`,{children:r.init?r.text:`???`}),` `,(0,K.jsxs)(`span`,{className:`muted`,children:[`(the house `,n.name,`)`]})]}):(0,K.jsx)(`span`,{className:`muted`,children:t.init?`– no house of this street`:`crash: no valid house`})}),(0,K.jsx)(`td`,{children:(0,K.jsx)(`code`,{children:Z(e.addr)})})]},e.addr)})})]}),(0,K.jsx)(`p`,{className:`note`,children:`Roof = house number (address) · inside = value · a note inside = a pointer · yellow = written in this step, blue = read · hover a house for type and size. Addresses are real ones from running the program.`})]})]})]})}var sc=[`HALT`,`LOAD`,`STORE`,`ADD`,`SUB`,`JMP`,`JZ`,`OUT`,`LOADI`],cc={HALT:`stop the machine`,LOAD:`ACC ← memory[a]`,STORE:`memory[a] ← ACC`,ADD:`ACC ← ACC + memory[a]`,SUB:`ACC ← ACC − memory[a]`,JMP:`PC ← a (jump)`,JZ:`if ACC = 0 then PC ← a`,OUT:`send ACC to the output unit`,LOADI:`ACC ← a (the number itself, 0–15)`};function lc(e){let t=e>>4;return{op:sc[t]??`???`,a:e&15,valid:t<sc.length}}function uc(e){let t=e.trim().toUpperCase();if(/^-?\d+$/.test(t)){let e=Number(t);return e>=0&&e<=255?e:null}let n=/^([A-Z]+)\s*(\d+)?$/.exec(t);if(!n)return null;let r=sc.indexOf(n[1]);if(r<0)return null;let i=Number(n[2]??0);return i>15?null:r<<4|i}var dc=(e,t=0)=>uc(`${e} ${t}`),fc=[{name:`Add two numbers`,desc:`7 + 5: load cell 14, add cell 15, store the result in 13 and output it.`,mem:[dc(`LOAD`,14),dc(`ADD`,15),dc(`STORE`,13),dc(`OUT`),dc(`HALT`),0,0,0,0,0,0,0,0,0,7,5],kinds:[`code`,`code`,`code`,`code`,`code`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`]},{name:`Count down (loop with jump)`,desc:`Outputs 3, 2, 1. A loop is just a jump back (JMP); the exit is a conditional jump (JZ).`,mem:[dc(`LOAD`,15),dc(`OUT`),dc(`SUB`,14),dc(`JZ`,5),dc(`JMP`,1),dc(`HALT`),0,0,0,0,0,0,0,0,1,3],kinds:[`code`,`code`,`code`,`code`,`code`,`code`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`]},{name:`Multiply 4 × 3 (repeated addition)`,desc:`The ALU can only add – multiplication is a loop: result += 4, three times.`,mem:[dc(`LOAD`,13),dc(`ADD`,15),dc(`STORE`,13),dc(`LOAD`,14),dc(`SUB`,12),dc(`STORE`,14),dc(`JZ`,8),dc(`JMP`,0),dc(`LOAD`,13),dc(`OUT`),dc(`HALT`),0,1,0,3,4],kinds:[`code`,`code`,`code`,`code`,`code`,`code`,`code`,`code`,`code`,`code`,`code`,`data`,`data`,`data`,`data`,`data`]},{name:`Program = data (self-modifying)`,desc:`Cell 15 holds the number 112 – which is the bit pattern of the instruction OUT. The program copies it over its own HALT in cell 3. Possible only because code and data share one memory!`,mem:[dc(`LOAD`,15),dc(`STORE`,3),dc(`LOAD`,14),dc(`HALT`),dc(`HALT`),0,0,0,0,0,0,0,0,0,42,dc(`OUT`)],kinds:[`code`,`code`,`code`,`code`,`code`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`,`data`]}];function pc(e){return{mem:e.mem.slice(),pc:0,ir:0,acc:0,phase:`fetch`,out:[],bus:{},note:`Ready. Press “Next phase”. The program counter PC = 0 points at the first instruction.`,cycles:0,transfers:0}}function mc(e){let t={...e,mem:e.mem.slice(),out:e.out.slice(),bus:{},alu:void 0,hiMem:void 0};if(e.phase===`halted`)return e;if(e.phase===`fetch`){let n=e.mem[e.pc];return t.ir=n,t.bus={addr:e.pc,data:n,ctrl:`READ`,dir:`toCpu`},t.hiMem=e.pc,t.note=`FETCH: the control unit puts PC = ${e.pc} on the ADDRESS bus and signals READ on the CONTROL bus. Memory cell ${e.pc} sends ${n} (${hc(n)}) over the DATA bus into the instruction register IR. Then PC := PC + 1 = ${e.pc+1&15}.`,t.pc=e.pc+1&15,t.phase=`decode`,t.transfers++,t}if(e.phase===`decode`){let n=lc(e.ir);return t.note=n.valid?`DECODE: IR = ${hc(e.ir)}. The upper 4 bits ${hc(e.ir).slice(0,4)} are the operation code → ${n.op}; the lower 4 bits ${hc(e.ir).slice(4)} are the address ${n.a}. Meaning: ${cc[n.op]}.`:`DECODE: ${hc(e.ir)} is not a valid instruction – the machine stops (this cell probably contained data, not code!).`,t.phase=n.valid?`execute`:`halted`,t}let n=lc(e.ir);switch(t.cycles++,t.phase=`fetch`,n.op){case`HALT`:t.phase=`halted`,t.note=`EXECUTE: HALT – the machine stops.`;break;case`LOAD`:t.acc=e.mem[n.a],t.bus={addr:n.a,data:t.acc,ctrl:`READ`,dir:`toCpu`},t.hiMem=n.a,t.transfers++,t.note=`EXECUTE: LOAD ${n.a} – address ${n.a} goes over the address bus, memory sends ${t.acc} over the data bus into the accumulator ACC.`;break;case`STORE`:t.mem[n.a]=e.acc,t.bus={addr:n.a,data:e.acc,ctrl:`WRITE`,dir:`toMem`},t.hiMem=n.a,t.transfers++,t.note=`EXECUTE: STORE ${n.a} – ACC = ${e.acc} travels over the data bus into memory cell ${n.a} (control bus: WRITE).`;break;case`ADD`:case`SUB`:{let r=e.mem[n.a],i=n.op===`ADD`?e.acc+r:e.acc-r;t.acc=i&255,t.bus={addr:n.a,data:r,ctrl:`READ`,dir:`toCpu`},t.hiMem=n.a,t.transfers++,t.alu=`${e.acc} ${n.op===`ADD`?`+`:`−`} ${r} = ${t.acc}${i===t.acc?``:` (overflow, 8 bit)`}`,t.note=`EXECUTE: ${n.op} ${n.a} – the operand ${r} is read from cell ${n.a}; the ALU (Rechenwerk) computes ${t.alu} and puts it into ACC.`;break}case`JMP`:t.pc=n.a,t.note=`EXECUTE: JMP ${n.a} – the program counter is set to ${n.a}. No memory access needed. This is how loops are made.`;break;case`JZ`:e.acc===0?(t.pc=n.a,t.note=`EXECUTE: JZ ${n.a} – ACC is 0, so PC := ${n.a} (jump taken).`):t.note=`EXECUTE: JZ ${n.a} – ACC = ${e.acc} ≠ 0, so no jump: continue with PC = ${e.pc}.`;break;case`OUT`:t.out.push(e.acc),t.bus={data:e.acc,ctrl:`OUTPUT`,dir:`toMem`},t.transfers++,t.note=`EXECUTE: OUT – ACC = ${e.acc} is sent over the data bus to the output unit (Ausgabewerk).`;break;case`LOADI`:t.acc=n.a,t.note=`EXECUTE: LOADI ${n.a} – the number ${n.a} from the instruction itself goes into ACC.`}return t}var hc=e=>(e&255).toString(2).padStart(8,`0`);function gc(){let[e,t]=(0,l.useState)(0),[n,r]=(0,l.useState)(()=>pc(fc[0])),[i,a]=(0,l.useState)(!1),[o,s]=(0,l.useState)(null),[c,u]=(0,l.useState)(``),d=fc[e];(0,l.useEffect)(()=>{if(!i)return;if(n.phase===`halted`||n.cycles>200){a(!1);return}let e=setTimeout(()=>r(mc),650);return()=>clearTimeout(e)},[i,n]);let f=e=>{t(e),r(pc(fc[e])),a(!1)},p=()=>{r(e=>{let t=mc(e);for(;t.phase!==`fetch`&&t.phase!==`halted`;)t=mc(t);return t})},m=lc(n.ir),h=e=>n.bus[e]===void 0?``:` active`;return(0,K.jsxs)(`div`,{className:`vn`,children:[(0,K.jsxs)(`div`,{className:`vn-bar`,children:[(0,K.jsx)(`select`,{value:e,onChange:e=>f(Number(e.target.value)),"aria-label":`Program`,children:fc.map((e,t)=>(0,K.jsx)(`option`,{value:t,children:e.name},t))}),(0,K.jsx)(`button`,{className:`primary`,onClick:()=>r(mc),disabled:n.phase===`halted`,children:`Next phase ▶`}),(0,K.jsx)(`button`,{onClick:p,disabled:n.phase===`halted`,children:`Whole instruction ⏭`}),(0,K.jsx)(`button`,{onClick:()=>a(e=>!e),disabled:n.phase===`halted`,children:i?`⏸ Pause`:`⏵ Run`}),(0,K.jsx)(`button`,{onClick:()=>f(e),children:`↺ Reset`})]}),(0,K.jsx)(`p`,{className:`note`,children:d.desc}),(0,K.jsxs)(`div`,{className:`vn-grid`,children:[(0,K.jsxs)(`div`,{className:`vn-cpu`,children:[(0,K.jsx)(`div`,{className:`vn-title`,children:`CPU (Zentraleinheit)`}),(0,K.jsxs)(`div`,{className:`vn-unit${n.phase===`fetch`||n.phase===`decode`?` on`:``}`,children:[(0,K.jsx)(`div`,{className:`vn-sub`,children:`Steuerwerk (control unit)`}),(0,K.jsxs)(`div`,{className:`reg`,children:[(0,K.jsx)(`span`,{children:`PC`}),(0,K.jsx)(`b`,{children:n.pc}),(0,K.jsx)(`small`,{children:`program counter – address of the next instruction`})]}),(0,K.jsxs)(`div`,{className:`reg`,children:[(0,K.jsx)(`span`,{children:`IR`}),(0,K.jsx)(`b`,{children:hc(n.ir)}),(0,K.jsxs)(`small`,{children:[`instruction register: `,m.valid?`${m.op}${[`HALT`,`OUT`].includes(m.op)?``:` `+m.a}`:`?`]})]}),(0,K.jsxs)(`div`,{className:`vn-phase`,children:[[`fetch`,`decode`,`execute`].map(e=>(0,K.jsx)(`span`,{className:n.phase===e?`cur`:``,children:e===`fetch`?`1 FETCH`:e===`decode`?`2 DECODE`:`3 EXECUTE`},e)),(0,K.jsx)(`span`,{className:n.phase===`halted`?`cur stop`:`stop`,children:`STOP?`})]})]}),(0,K.jsxs)(`div`,{className:`vn-unit${n.alu||n.phase===`fetch`&&n.cycles>0&&[`LOAD`,`LOADI`].includes(m.op)?` on`:``}`,children:[(0,K.jsx)(`div`,{className:`vn-sub`,children:`Rechenwerk (ALU)`}),(0,K.jsx)(`div`,{className:`alu`,children:n.alu??`—`}),(0,K.jsxs)(`div`,{className:`reg`,children:[(0,K.jsx)(`span`,{children:`ACC`}),(0,K.jsx)(`b`,{children:n.acc}),(0,K.jsxs)(`small`,{children:[`accumulator = `,hc(n.acc)]})]})]})]}),(0,K.jsxs)(`div`,{className:`vn-bus`,children:[(0,K.jsxs)(`div`,{className:`bus`+h(`addr`),children:[(0,K.jsx)(`span`,{className:`bus-name`,children:`address bus`}),(0,K.jsx)(`span`,{className:`bus-val`,children:n.bus.addr??``}),(0,K.jsx)(`span`,{className:`bus-dir`,children:`→`})]}),(0,K.jsxs)(`div`,{className:`bus`+h(`data`),children:[(0,K.jsx)(`span`,{className:`bus-name`,children:`data bus`}),(0,K.jsx)(`span`,{className:`bus-val`,children:n.bus.data===void 0?``:`${n.bus.data} (${hc(n.bus.data)})`}),(0,K.jsx)(`span`,{className:`bus-dir`,children:n.bus.dir===`toCpu`?`←`:n.bus.dir?`→`:`↔`})]}),(0,K.jsxs)(`div`,{className:`bus`+h(`ctrl`),children:[(0,K.jsx)(`span`,{className:`bus-name`,children:`control bus`}),(0,K.jsx)(`span`,{className:`bus-val`,children:n.bus.ctrl??``}),(0,K.jsx)(`span`,{className:`bus-dir`,children:`→`})]}),(0,K.jsxs)(`div`,{className:`vn-count`,children:[`bus transfers: `,(0,K.jsx)(`b`,{children:n.transfers}),` · instructions: `,(0,K.jsx)(`b`,{children:n.cycles}),(0,K.jsx)(`br`,{}),(0,K.jsx)(`small`,{children:`Every instruction AND every operand must pass the same bus – the Von Neumann bottleneck.`})]}),(0,K.jsxs)(`div`,{className:`vn-io`,children:[(0,K.jsx)(`div`,{className:`vn-sub`,children:`Ein-/Ausgabewerk (I/O)`}),(0,K.jsxs)(`div`,{className:`vn-out`,children:[`output: `,n.out.length?n.out.join(`, `):`—`]})]})]}),(0,K.jsxs)(`div`,{className:`vn-mem`,children:[(0,K.jsx)(`div`,{className:`vn-title`,children:`Hauptspeicher (memory) – programs AND data`}),(0,K.jsxs)(`table`,{children:[(0,K.jsx)(`thead`,{children:(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`th`,{children:`addr`}),(0,K.jsx)(`th`,{children:`bits`}),(0,K.jsx)(`th`,{children:`as instruction`}),(0,K.jsx)(`th`,{children:`as number`})]})}),(0,K.jsx)(`tbody`,{children:n.mem.map((e,t)=>{let r=lc(e),i=d.kinds[t]===`code`;return(0,K.jsxs)(`tr`,{className:`${t===n.pc&&n.phase===`fetch`?`pc`:``}${n.hiMem===t?` hit`:``} ${i?`code`:`data`}`,onClick:()=>{s(t),u(i?`${r.op}${[`HALT`,`OUT`].includes(r.op)?``:` `+r.a}`:String(e))},title:`Click to change this cell`,children:[(0,K.jsx)(`td`,{children:t}),(0,K.jsx)(`td`,{className:`mono`,children:hc(e)}),(0,K.jsx)(`td`,{className:i?`strong`:`dim`,children:r.valid?`${r.op}${[`HALT`,`OUT`].includes(r.op)?``:` `+r.a}`:`—`}),(0,K.jsx)(`td`,{className:i?`dim`:`strong`,children:e})]},t)})})]}),o!==null&&(0,K.jsxs)(`form`,{className:`vn-edit`,onSubmit:e=>{e.preventDefault();let t=uc(c);t!==null&&(r(e=>({...e,mem:e.mem.map((e,n)=>n===o?t:e)})),s(null))},children:[`cell `,o,`:`,` `,(0,K.jsx)(`input`,{autoFocus:!0,value:c,onChange:e=>u(e.target.value),onKeyDown:e=>e.key===`Escape`&&s(null),"aria-label":`New cell content`}),(0,K.jsx)(`button`,{type:`submit`,children:`Set`}),(0,K.jsx)(`small`,{children:`a number 0–255 or an instruction like ADD 14`})]})]})]}),(0,K.jsx)(`div`,{className:`vn-note`,children:n.note}),(0,K.jsxs)(`details`,{className:`legend`,children:[(0,K.jsx)(`summary`,{children:`Instruction set of this mini machine`}),(0,K.jsx)(`table`,{className:`simple`,children:(0,K.jsx)(`tbody`,{children:sc.map((e,t)=>(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{className:`mono`,children:t.toString(2).padStart(4,`0`)}),(0,K.jsxs)(`td`,{children:[(0,K.jsx)(`b`,{children:e}),` `,[`HALT`,`OUT`].includes(e)?``:`a`]}),(0,K.jsx)(`td`,{children:cc[e]})]},e))})})]})]})}function _c({id:e}){switch(e){case`vonneumann`:return(0,K.jsx)(gc,{});case`bits`:return(0,K.jsx)(Is,{});case`base`:return(0,K.jsx)(Gs,{});case`ascii`:return(0,K.jsx)(qs,{});case`ieee`:return(0,K.jsx)(Js,{});case`precedence`:return(0,K.jsx)(zs,{});case`printf`:return(0,K.jsx)(Vs,{});case`pointer`:return(0,K.jsx)(oc,{});case`compile`:return(0,K.jsx)(Hs,{});case`hierarchy`:return(0,K.jsx)(Us,{})}}function vc({q:e,a:t}){let[n,r]=(0,l.useState)(!1);return(0,K.jsxs)(`div`,{className:`qa${n?` open`:``}`,children:[(0,K.jsxs)(`button`,{className:`qa-q`,onClick:()=>r(e=>!e),"aria-expanded":n,children:[(0,K.jsxs)(`span`,{children:[`F: `,e]}),(0,K.jsx)(`span`,{className:`qa-tog`,children:n?`hide`:`show answer`})]}),n&&(0,K.jsx)(`div`,{className:`qa-a`,children:(0,K.jsx)($a,{text:t})})]})}function yc({b:e,open:t}){if(`h`in e)return(0,K.jsx)(`h3`,{children:e.h});if(`p`in e)return(0,K.jsx)(`p`,{children:(0,K.jsx)($a,{text:e.p})});if(`list`in e)return(0,K.jsx)(`ul`,{children:e.list.map((e,t)=>(0,K.jsx)(`li`,{children:(0,K.jsx)($a,{text:e})},t))});if(`steps`in e)return(0,K.jsx)(`ol`,{className:`steps`,children:e.steps.map((e,t)=>(0,K.jsx)(`li`,{children:(0,K.jsx)($a,{text:e})},t))});if(`code`in e)return(0,K.jsx)(Ds,{code:e.code});if(`ex`in e){let n=_s(e.ex);return(0,K.jsxs)(`div`,{className:`lesson-ex`,children:[(0,K.jsxs)(`div`,{className:`lesson-ex-head`,children:[(0,K.jsx)(`b`,{children:n.title}),n.slides&&(0,K.jsx)(`span`,{className:`slides`,children:n.slides}),(0,K.jsx)(`button`,{className:`primary small`,onClick:()=>t(n.code,n.input,n.title),children:`▶ Open in visualizer`})]}),(0,K.jsx)(Ds,{code:n.code}),n.input&&(0,K.jsxs)(`div`,{className:`note`,children:[`keyboard input: `,(0,K.jsx)(`code`,{children:n.input.trim().replace(/\n/g,` ⏎ `)})]}),(0,K.jsxs)(`div`,{className:`watch`,children:[`💡 `,n.watch]})]})}return`widget`in e?(0,K.jsx)(`div`,{className:`widget-box`,children:(0,K.jsx)(_c,{id:e.widget})}):`table`in e?(0,K.jsx)(`div`,{className:`tablewrap`,children:(0,K.jsxs)(`table`,{className:`simple`,children:[(0,K.jsx)(`thead`,{children:(0,K.jsx)(`tr`,{children:e.table[0].map((e,t)=>(0,K.jsx)(`th`,{children:e},t))})}),(0,K.jsx)(`tbody`,{children:e.table.slice(1).map((e,t)=>(0,K.jsx)(`tr`,{children:e.map((e,t)=>(0,K.jsx)(`td`,{children:(0,K.jsx)($a,{text:e})},t))},t))})]})}):`tip`in e?(0,K.jsxs)(`div`,{className:`callout tip`,children:[(0,K.jsx)(`b`,{children:`Tip`}),` `,(0,K.jsx)($a,{text:e.tip})]}):`warn`in e?(0,K.jsxs)(`div`,{className:`callout warn`,children:[(0,K.jsx)(`b`,{children:`Pitfall`}),` `,(0,K.jsx)($a,{text:e.warn})]}):`analogy`in e?(0,K.jsxs)(`div`,{className:`callout analogy`,children:[(0,K.jsx)(`b`,{children:`Picture it`}),` `,(0,K.jsx)($a,{text:e.analogy})]}):`terms`in e?(0,K.jsxs)(`table`,{className:`simple terms`,children:[(0,K.jsx)(`thead`,{children:(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`th`,{children:`German`}),(0,K.jsx)(`th`,{children:`English`}),(0,K.jsx)(`th`,{children:`Meaning`})]})}),(0,K.jsx)(`tbody`,{children:e.terms.map(e=>(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:(0,K.jsx)(`b`,{children:e[0]})}),(0,K.jsx)(`td`,{children:e[1]}),(0,K.jsx)(`td`,{children:e[2]})]},e[0]))})]}):`qa`in e?(0,K.jsxs)(`div`,{className:`qas`,children:[(0,K.jsx)(`h3`,{children:`Zusammenfassung – check yourself`}),e.qa.map(([e,t])=>(0,K.jsx)(vc,{q:e,a:t},e))]}):null}function bc({id:e,onNavigate:t,open:n}){let r=d.find(t=>t.id===e)??d[0],i=d.indexOf(r),a=(0,l.useRef)(null);return(0,l.useEffect)(()=>{a.current?.scrollTo({top:0})},[r.id]),(0,K.jsxs)(`div`,{className:`lessons`,children:[(0,K.jsx)(`nav`,{className:`side`,"aria-label":`Chapters`,children:d.map(e=>(0,K.jsx)(`button`,{className:e.id===r.id?`on`:``,onClick:()=>t(e.id),children:e.title},e.id))}),(0,K.jsxs)(`article`,{className:`lesson`,ref:a,children:[(0,K.jsxs)(`header`,{children:[(0,K.jsxs)(`div`,{className:`crumb`,children:[r.de,` · `,r.slides]}),(0,K.jsx)(`h2`,{children:r.title}),(0,K.jsxs)(`div`,{className:`gist`,children:[(0,K.jsx)(`b`,{children:`In short:`}),` `,(0,K.jsx)($a,{text:r.gist})]})]}),r.blocks.map((e,t)=>(0,K.jsx)(yc,{b:e,open:n},t)),(0,K.jsxs)(`footer`,{className:`lesson-nav`,children:[i>0&&(0,K.jsxs)(`button`,{onClick:()=>t(d[i-1].id),children:[`← `,d[i-1].title]}),(0,K.jsx)(`span`,{className:`grow`}),i<d.length-1&&(0,K.jsxs)(`button`,{className:`primary`,onClick:()=>t(d[i+1].id),children:[d[i+1].title,` →`]})]})]})]})}var xc=3e6,Sc=new Map;function Cc(e,t){let n=e.id+`|`+t,r=Sc.get(n);if(r)return r;let i=fs(e.solution,{input:t,eof:!0,light:!0,maxSteps:xc}),a=/(-?\d+\.\d{30})/.exec(i.stdout),o=/Iterationen: (\d+)/.exec(i.stdout);if(i.status!==`done`||!a||!o)throw Error(`model solution of ${e.id} failed: ${i.status} ${i.stdout}`);let s={value:Number(a[1]),count:Number(o[1])};return Sc.set(n,s),s}function wc(e){let t=e.trim().split(/\s+/);return Math.abs(Number(t[t.length-1]))}function Tc(e){return e.replace(/\/\*[\s\S]*?\*\//g,` `).replace(/\/\/[^\n]*/g,` `).replace(/"(?:\\.|[^"\\\n])*"/g,`""`).replace(/'(?:\\.|[^'\\\n])*'/g,`' '`)}function Ec(e,t){let n=[],r=[],i=[],a=(e,t,r,i)=>n.push({label:e,max:t,pts:Math.round(r*2)/2,detail:i}),o=Tc(t);/\/\/[^\n]*/.test(t.replace(/"(?:\\.|[^"\\\n])*"/g,`""`).replace(/\/\*[\s\S]*?\*\//g,``))&&r.push(`// comments are not ANSI C90 – use /* … */ (gcc -ansi refuses them).`),/\bfor\s*\(\s*(int|long|double|float|unsigned|short|char)\b/.test(o)&&r.push(`for (int i = …) is C99 – in C90 declare the variable at the top of the block.`),/\bvoid\s+main\s*\(/.test(o)&&r.push(`Use int main(void) with return 0; – void main is not standard C.`),/\bmalloc\s*\(/.test(o)&&r.push(`No malloc is needed here: a few double variables are enough.`),/\bfloat\b/.test(o)&&r.push(`float has only ~7 significant digits – use double for “möglichst hohe Genauigkeit”.`);let s=e.tests.map(n=>{let r=Cc(e,n),a=fs(t,{input:n,eof:!0,light:!0,maxSteps:xc});return i.push({input:n,stdout:a.stdout,status:a.status,error:a.error?`line ${a.error.line}: ${a.error.msg}`:void 0,ref:r}),{r:a,ref:r,eps:wc(n)}}),c=s[0].r;if(c.status===`compile`){a(`Kompilierbar, läuft fehlerfrei`,5,0,`does not compile: line ${c.error?.line}: ${c.error?.msg}`);for(let[e,t]of[[`Eingabeaufforderung + scanf`,3],[`Ergebnis korrekt`,8],[`Iterationen gezählt und ausgegeben`,5],[`Ausgabe mit 30 Nachkommastellen`,3],[`Keine globalen Variablen`,2],[`Genau eine eigene Funktion`,2],[`Hauptprogramm vor der Funktion`,2]])a(e,t,0,`not checked – the code does not compile`);return Dc(n,r,i)}let l=s.filter(e=>e.r.status===`done`).length,u=s.find(e=>e.r.status!==`done`);a(`Kompilierbar, läuft fehlerfrei`,5,5*l/s.length,u?u.r.status===`limit`?`the program did not finish (endless loop? check the stop condition and that the input is read)`:u.r.status===`input`?`the program wants more input than the task gives – read exactly: `+e.inputs:`runtime error: line ${u.r.error?.line}: ${u.r.error?.msg}`:`runs and ends for every test input`);let d=/\bscanf\s*\(/.test(o),f=s.every(e=>/[A-Za-zÄÖÜäöü]{3,}/.test(e.r.stdout.split(/-?\d+\.\d{6,}/)[0]??``));a(`Eingabeaufforderung + scanf`,3,(d?2:0)+(d&&f?1:0),d?f?`reads with scanf after a prompt`:`print a prompt text (printf) before scanf`:`no scanf – the user must type the inputs`);let p=0,m=0,h=[],g=[];for(let{r:t,ref:n,eps:r}of s){let i=(t.stdout.match(/-?\d+\.\d+(?:[eE][+-]?\d+)?/g)??[]).map(Number),a=10*r+1e-12,o=i.some(e=>Math.abs(e-n.value)<=a*Math.max(1,Math.abs(n.value)));o&&(p+=8/s.length),h.push(`${o?`✓`:`✗`} ε=${r}: expected ≈ ${n.value.toPrecision(16)}`);let c=(t.stdout.match(/(?<![\d.])\d+(?![\d.])/g)??[]).map(Number).some(t=>Math.abs(t-n.count)<=e.countTol);c&&(m+=5/s.length),g.push(`${c?`✓`:`✗`} ε=${r}: expected ${n.count} iterations (±${e.countTol})`)}a(`Ergebnis korrekt`,8,p,h.join(` · `)),a(`Iterationen gezählt und ausgegeben`,5,m,g.join(` · `));let _=/%\.30L?l?[fF]/.test(t),v=s.some(e=>/\d\.\d{30}(?!\d)/.test(e.r.stdout));a(`Ausgabe mit 30 Nachkommastellen`,3,_&&v?3:_||v?1.5:0,_?`printf with %.30f`:`use printf("%.30f", …)`);let y=c.program;if(y){let e=y.globals.length;a(`Keine globalen Variablen`,2,e===0?2:0,e===0?`none`:`global: `+y.globals.map(e=>e.name).join(`, `));let t=[...y.funcs.values()].filter(e=>e.name!==`main`);a(`Genau eine eigene Funktion`,2,t.length===1?2:0,t.length===1?`${t[0].name}()`:t.length===0?`everything is in main – the task wants the calculation in one function`:`${t.length} functions: ${t.map(e=>e.name).join(`, `)} – only one is allowed`);let n=y.funcs.get(`main`),r=!!n&&t.length>0&&t.every(e=>e.line>n.line);a(`Hauptprogramm vor der Funktion`,2,r?2:0,r?`main first, function below (with a prototype above main)`:`write main first and the function below it – put a prototype before main`)}return Dc(n,r,i)}function Dc(e,t,n){return{items:e,hints:t,runs:n,total:e.reduce((e,t)=>e+t.pts,0),max:e.reduce((e,t)=>e+t.max,0)}}var Oc=String.raw,kc=e=>[`Die Eingaben (${e.inputs}) sollen vom Nutzer über die Tastatur eingebbar sein. Dazu soll auch eine geeignete Eingabeaufforderung auf dem Bildschirm erscheinen.`,`Die Iteration soll so lange fortgesetzt werden, bis der Betrag der Differenz zweier aufeinanderfolgender Näherungswerte den vom Nutzer eingegebenen Wert unterschreitet.`,`Verwenden Sie geeignete Datentypen, so dass das Ergebnis mit einer möglichst hohen Genauigkeit berechnet werden kann.`,`Die Anzahl der durchgeführten Iterationen soll gezählt werden.`,`${e.fn} Weitere eigene Funktionen neben dieser Funktion und dem Hauptprogramm sind nicht erlaubt.`,`Implementieren Sie zuerst das Hauptprogramm und darunter die Funktion wie in einer „Datei“, die kompilierbar sein sollte.`,`Nach Ende der Iteration soll der berechnete Näherungswert mit 30 Stellen nach dem Punkt auf dem Bildschirm ausgegeben werden.`,`Zusätzlich soll die Anzahl der dafür benötigten Iterationen auf dem Bildschirm ausgegeben werden.`,`Globale Variablen sind nicht erlaubt.`],Ac=[{id:`heron`,title:`Heron-Verfahren (Quadratwurzel)`,intro:`Das Heron-Verfahren berechnet die Quadratwurzel einer positiven Zahl a iterativ. Startwert ist $x_{0}$ = a.`,formulas:[String.raw`x_0 = a`,String.raw`x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)`,String.raw`\sqrt{a} \approx x_n`],fn:`Die Berechnung eines neuen Näherungswerts $x_{n+1}$ aus $x_{n}$ soll in einer Funktion erfolgen.`,inputs:`die Zahl a und die gewünschte Genauigkeit`,en:`Heron's method for $\\sqrt{a}$: start with $x_{0}$ = a and repeat $x_{n+1}$ = ($x_{n}$ + a/$x_{n}$)/2.`,tests:[`2
1e-12
`,`10
1e-9
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double heron(double x, double a);

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = a;                      /* Startwert x0 = a */
    do {
        alt = neu;
        neu = heron(alt, a);      /* x(n+1) aus x(n) */
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Wurzel: %.30f\n", neu);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double heron(double x, double a)
{
    return (x + a / x) / 2.0;
}
`},{id:`leibniz`,title:`Leibniz-Reihe für π`,intro:`Die Leibniz-Reihe ist eine (langsam konvergierende) Reihe für die Kreiszahl $\\pi$.`,formulas:[String.raw`\pi = 4\left(1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots\right)`,String.raw`s_k = \frac{4\,(-1)^k}{2k+1},\quad k = 0, 1, 2, \dots`,String.raw`P_n = s_0 + s_1 + \dots + s_n`],fn:`Die Berechnung eines Summanden $s_{k}$ soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`Leibniz series $\\pi$ = 4(1 − 1/3 + 1/5 − …). Add terms until two successive partial sums differ by less than ε.`,tests:[`1e-3
`,`1e-4
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double summand(int k);

int main(void)
{
    double eps, alt, summe = 0.0;
    int k = 0, anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = summe;
        summe = summe + summand(k);
        k++;
        anzahl++;
    } while (fabs(summe - alt) >= eps);

    printf("Pi: %.30f\n", summe);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double summand(int k)
{
    double vorzeichen = (k % 2 == 0) ? 1.0 : -1.0;
    return 4.0 * vorzeichen / (2 * k + 1);
}
`},{id:`nilakantha`,title:`Nilakantha-Reihe für π`,intro:`Die Nilakantha-Reihe konvergiert deutlich schneller als die Leibniz-Reihe.`,formulas:[String.raw`\pi = 3 + \frac{4}{2\cdot3\cdot4} - \frac{4}{4\cdot5\cdot6} + \frac{4}{6\cdot7\cdot8} - \dots`,String.raw`s_k = \frac{(-1)^{k+1}\cdot 4}{2k\,(2k+1)\,(2k+2)},\quad k = 1, 2, 3, \dots`,String.raw`P_0 = 3,\qquad P_n = P_{n-1} + s_n`],fn:`Die Berechnung eines Summanden $s_{k}$ soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`Nilakantha series $\\pi$ = 3 + 4/(2·3·4) − 4/(4·5·6) + …, starting from $P_{0}$ = 3.`,tests:[`1e-10
`,`1e-6
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double glied(int k);

int main(void)
{
    double eps, alt, pi = 3.0;
    int k = 1, anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = pi;
        pi = pi + glied(k);
        k++;
        anzahl++;
    } while (fabs(pi - alt) >= eps);

    printf("Pi: %.30f\n", pi);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double glied(int k)
{
    double n = 2.0 * k;
    double vorzeichen = (k % 2 == 1) ? 1.0 : -1.0;
    return vorzeichen * 4.0 / (n * (n + 1.0) * (n + 2.0));
}
`},{id:`euler`,title:`Eulersche Zahl e als Reihe`,intro:`Die Eulersche Zahl e lässt sich als Summe der Kehrwerte der Fakultäten berechnen.`,formulas:[String.raw`e = \frac{1}{0!} + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!} + \dots`,String.raw`s_k = \frac{1}{k!}`,String.raw`E_n = s_0 + s_1 + \dots + s_n`],fn:`Die Berechnung eines Summanden $s_{k}$ = 1/k! (einschließlich der Fakultät) soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`e = Σ 1/k!. The function computes 1/k! (with its own loop for k!).`,tests:[`1e-15
`,`1e-8
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double summand(int k);

int main(void)
{
    double eps, alt, e = 0.0;
    int k = 0, anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = e;
        e = e + summand(k);
        k++;
        anzahl++;
    } while (fabs(e - alt) >= eps);

    printf("e: %.30f\n", e);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double summand(int k)
{
    double fak = 1.0;
    int i;
    for (i = 2; i <= k; i++)
        fak = fak * i;
    return 1.0 / fak;
}
`},{id:`kubik`,title:`Newton-Verfahren für die Kubikwurzel`,intro:`Mit dem Newton-Verfahren für f(x) = x³ − a erhält man eine Iteration für die Kubikwurzel einer Zahl a > 0. Startwert ist $x_{0}$ = a.`,formulas:[String.raw`x_0 = a`,String.raw`x_{n+1} = \frac{1}{3}\left(2x_n + \frac{a}{x_n^2}\right)`,String.raw`\sqrt[3]{a} \approx x_n`],fn:`Die Berechnung eines neuen Näherungswerts $x_{n+1}$ aus $x_{n}$ soll in einer Funktion erfolgen.`,inputs:`die Zahl a und die gewünschte Genauigkeit`,en:`Newton's method for the cube root: $x_{n+1}$ = (2$x_{n}$ + a/$x_{n}$²)/3, $x_{0}$ = a.`,tests:[`27
1e-12
`,`2
1e-10
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double schritt(double x, double a);

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = a;
    do {
        alt = neu;
        neu = schritt(alt, a);
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Kubikwurzel: %.30f\n", neu);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double schritt(double x, double a)
{
    return (2.0 * x + a / (x * x)) / 3.0;
}
`},{id:`wallis`,title:`Wallis-Produkt für π`,intro:`Das Wallis-Produkt stellt $\\pi$/2 als unendliches Produkt dar.`,formulas:[String.raw`\frac{\pi}{2} = \frac{2\cdot2}{1\cdot3}\cdot\frac{4\cdot4}{3\cdot5}\cdot\frac{6\cdot6}{5\cdot7}\cdots`,String.raw`f_k = \frac{4k^2}{4k^2-1},\quad k = 1, 2, 3, \dots`,String.raw`P_0 = 2,\qquad P_n = P_{n-1}\cdot f_n`],fn:`Die Berechnung eines Faktors $f_{k}$ soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`Wallis product: start with $P_{0}$ = 2 and multiply by 4k²/(4k² − 1) for k = 1, 2, …`,tests:[`1e-5
`,`1e-6
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double faktor(int k);

int main(void)
{
    double eps, alt, pi = 2.0;
    int k = 1, anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = pi;
        pi = pi * faktor(k);
        k++;
        anzahl++;
    } while (fabs(pi - alt) >= eps);

    printf("Pi: %.30f\n", pi);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double faktor(int k)
{
    double q = 4.0 * k * k;
    return q / (q - 1.0);
}
`},{id:`ln2`,title:`Alternierende harmonische Reihe für ln 2`,intro:`Die alternierende harmonische Reihe konvergiert gegen den natürlichen Logarithmus von 2.`,formulas:[String.raw`\ln 2 = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots`,String.raw`s_k = \frac{(-1)^{k+1}}{k},\quad k = 1, 2, 3, \dots`,String.raw`L_n = s_1 + \dots + s_n`],fn:`Die Berechnung eines Summanden $s_{k}$ soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`ln 2 = 1 − 1/2 + 1/3 − …: add terms until two successive partial sums differ by less than ε.`,tests:[`1e-3
`,`1e-4
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double summand(int k);

int main(void)
{
    double eps, alt, summe = 0.0;
    int k = 1, anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = summe;
        summe = summe + summand(k);
        k++;
        anzahl++;
    } while (fabs(summe - alt) >= eps);

    printf("ln 2: %.30f\n", summe);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double summand(int k)
{
    if (k % 2 == 1)
        return 1.0 / k;
    else
        return -1.0 / k;
}
`},{id:`bisektion`,title:`Bisektionsverfahren (Nullstelle)`,intro:`Gesucht ist die Nullstelle von f(x) = x³ − x − 2 im Intervall [a, b]. Das Intervall wird in jedem Schritt halbiert: der Mittelpunkt m ist der neue Näherungswert. Haben f(a) und f(m) verschiedene Vorzeichen (oder ist f(m) = 0), wird b = m gesetzt, sonst a = m. Vor dem ersten Schritt gilt als vorheriger Näherungswert die linke Intervallgrenze a.`,formulas:[String.raw`f(x) = x^3 - x - 2`,String.raw`m = \frac{a+b}{2}`,String.raw`f(a)\cdot f(m) \le 0 \;\Rightarrow\; b = m,\qquad \text{sonst } a = m`],fn:`Die Berechnung des Funktionswerts f(x) soll in einer Funktion erfolgen.`,inputs:`die Intervallgrenzen a und b sowie die gewünschte Genauigkeit`,en:`Bisection for the root of f(x) = x³ − x − 2: halve [a, b] until two successive midpoints differ by less than ε.`,tests:[`1
2
1e-10
`,`0
3
1e-6
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double f(double x);

int main(void)
{
    double a, b, eps, m, alt;
    int anzahl = 0;

    printf("Linke Intervallgrenze a: ");
    scanf("%lf", &a);
    printf("Rechte Intervallgrenze b: ");
    scanf("%lf", &b);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    m = a;
    do {
        alt = m;
        m = (a + b) / 2.0;
        if (f(a) * f(m) <= 0.0)
            b = m;
        else
            a = m;
        anzahl++;
    } while (fabs(m - alt) >= eps);

    printf("Nullstelle: %.30f\n", m);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double f(double x)
{
    return x * x * x - x - 2.0;
}
`},{id:`dottie`,title:`Fixpunktiteration x = cos(x)`,intro:`Die Gleichung x = cos(x) hat genau eine Lösung (die „Dottie-Zahl“). Sie wird durch eine Fixpunktiteration mit einem vom Nutzer eingegebenen Startwert $x_{0}$ berechnet.`,formulas:[String.raw`x_{n+1} = \cos(x_n)`,String.raw`x_0 = \text{Startwert (Eingabe)}`],fn:`Die Berechnung eines neuen Näherungswerts $x_{n+1}$ aus $x_{n}$ soll in einer Funktion erfolgen.`,inputs:`den Startwert $x_{0}$ und die gewünschte Genauigkeit`,en:`Fixed-point iteration $x_{n+1}$ = cos($x_{n}$) from a start value $x_{0}$ typed in by the user.`,tests:[`1
1e-12
`,`0
1e-8
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double iteration(double x);

int main(void)
{
    double eps, alt, neu;
    int anzahl = 0;

    printf("Startwert x0 eingeben: ");
    scanf("%lf", &neu);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = neu;
        neu = iteration(alt);
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Fixpunkt: %.30f\n", neu);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double iteration(double x)
{
    return cos(x);
}
`},{id:`goldener`,title:`Goldener Schnitt als Kettenbruch`,intro:`Der goldene Schnitt $\\varphi$ = (1 + $\\sqrt{5}$)/2 ist der Grenzwert des Kettenbruchs 1 + 1/(1 + 1/(1 + …)).`,formulas:[String.raw`\varphi_0 = 1`,String.raw`\varphi_{n+1} = 1 + \frac{1}{\varphi_n}`],fn:`Die Berechnung eines neuen Näherungswerts $\\varphi_{n+1}$ aus $\\varphi_{n}$ soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`Golden ratio from the continued fraction $\\varphi_{n+1}$ = 1 + 1/$\\varphi_{n}$, $\\varphi_{0}$ = 1.`,tests:[`1e-12
`,`1e-6
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double schritt(double phi);

int main(void)
{
    double eps, alt, phi = 1.0;
    int anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = phi;
        phi = schritt(alt);
        anzahl++;
    } while (fabs(phi - alt) >= eps);

    printf("Goldener Schnitt: %.30f\n", phi);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double schritt(double phi)
{
    return 1.0 + 1.0 / phi;
}
`},{id:`sinus`,title:`Taylorreihe für sin(x)`,intro:`Der Sinus lässt sich durch seine Taylorreihe berechnen. Jeder Summand entsteht aus dem vorherigen.`,formulas:[String.raw`\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots`,String.raw`t_0 = x,\qquad t_k = -t_{k-1}\cdot\frac{x^2}{2k\,(2k+1)},\quad k = 1, 2, \dots`,String.raw`S_n = t_0 + t_1 + \dots + t_n`],fn:`Die Berechnung des nächsten Summanden $t_{k}$ aus $t_{k-1}$ soll in einer Funktion erfolgen.`,inputs:`den Wert x und die gewünschte Genauigkeit`,en:`Taylor series of sin x; every term is computed from the previous one: $t_{k}$ = −$t_{k-1}$·x²/(2k(2k+1)).`,tests:[`1
1e-12
`,`3
1e-10
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double naechstes_glied(double glied, double x, int k);

int main(void)
{
    double x, eps, alt, summe, glied;
    int k = 0, anzahl = 0;

    printf("x eingeben: ");
    scanf("%lf", &x);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    glied = x;
    summe = x;
    do {
        alt = summe;
        k++;
        glied = naechstes_glied(glied, x, k);
        summe = summe + glied;
        anzahl++;
    } while (fabs(summe - alt) >= eps);

    printf("sin(x): %.30f\n", summe);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double naechstes_glied(double glied, double x, int k)
{
    return -glied * x * x / ((2.0 * k) * (2.0 * k + 1.0));
}
`},{id:`exp`,title:`Taylorreihe für eˣ`,intro:`Die Exponentialfunktion lässt sich durch ihre Taylorreihe berechnen. Jeder Summand entsteht aus dem vorherigen.`,formulas:[String.raw`e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots`,String.raw`t_0 = 1,\qquad t_k = t_{k-1}\cdot\frac{x}{k},\quad k = 1, 2, \dots`,String.raw`E_n = t_0 + t_1 + \dots + t_n`],fn:`Die Berechnung des nächsten Summanden $t_{k}$ aus $t_{k-1}$ soll in einer Funktion erfolgen.`,inputs:`den Wert x und die gewünschte Genauigkeit`,en:`Taylor series of $e^{x}$ with $t_{k}$ = $t_{k-1}$·x/k.`,tests:[`2
1e-12
`,`-1
1e-10
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double naechstes_glied(double glied, double x, int k);

int main(void)
{
    double x, eps, alt, summe = 1.0, glied = 1.0;
    int k = 0, anzahl = 0;

    printf("x eingeben: ");
    scanf("%lf", &x);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = summe;
        k++;
        glied = naechstes_glied(glied, x, k);
        summe = summe + glied;
        anzahl++;
    } while (fabs(summe - alt) >= eps);

    printf("exp(x): %.30f\n", summe);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double naechstes_glied(double glied, double x, int k)
{
    return glied * x / k;
}
`},{id:`machin`,title:`Machin-Formel für π`,intro:`John Machin berechnete $\\pi$ 1706 auf 100 Stellen mit einer Kombination zweier Arcustangens-Reihen.`,formulas:[String.raw`\pi = 16\arctan\frac{1}{5} - 4\arctan\frac{1}{239}`,String.raw`\arctan y = y - \frac{y^3}{3} + \frac{y^5}{5} - \dots,\qquad a_k(y) = \frac{(-1)^k\, y^{2k+1}}{2k+1}`,String.raw`P_n = \sum_{k=0}^{n}\left[16\,a_k\!\left(\tfrac{1}{5}\right) - 4\,a_k\!\left(\tfrac{1}{239}\right)\right]`],fn:`Die Berechnung eines Summanden $a_{k}$(y) der Arcustangens-Reihe soll in einer Funktion erfolgen (sie wird pro Iteration zweimal aufgerufen).`,inputs:`die gewünschte Genauigkeit`,en:`Machin's formula $\\pi$ = 16·arctan(1/5) − 4·arctan(1/239) with the arctan series; one iteration adds the k-th term of both series.`,tests:[`1e-15
`,`1e-8
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double arctan_glied(double y, int k);

int main(void)
{
    double eps, alt, pi = 0.0;
    int k = 0, anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = pi;
        pi = pi + 16.0 * arctan_glied(1.0 / 5.0, k) - 4.0 * arctan_glied(1.0 / 239.0, k);
        k++;
        anzahl++;
    } while (fabs(pi - alt) >= eps);

    printf("Pi: %.30f\n", pi);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double arctan_glied(double y, int k)
{
    double vorzeichen = (k % 2 == 0) ? 1.0 : -1.0;
    return vorzeichen * pow(y, 2 * k + 1) / (2 * k + 1);
}
`},{id:`kehrwert`,title:`Kehrwert ohne Division (Newton)`,intro:`Prozessoren ohne Dividierwerk berechnen 1/a mit dem Newton-Verfahren, das nur Multiplikationen braucht. Der Startwert $x_{0}$ wird eingegeben; das Verfahren konvergiert für 0 < a·$x_{0}$ < 2.`,formulas:[String.raw`x_{n+1} = x_n\,(2 - a\,x_n)`,String.raw`\frac{1}{a} \approx x_n`],fn:`Die Berechnung eines neuen Näherungswerts $x_{n+1}$ aus $x_{n}$ soll in einer Funktion erfolgen.`,inputs:`die Zahl a, den Startwert $x_{0}$ und die gewünschte Genauigkeit`,en:`Reciprocal 1/a without division: $x_{n+1}$ = $x_{n}$(2 − a·$x_{n}$), start value typed in.`,tests:[`7
0.1
1e-14
`,`3
0.5
1e-10
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double newton(double x, double a);

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Startwert x0 eingeben: ");
    scanf("%lf", &neu);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = neu;
        neu = newton(alt, a);
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("1/a: %.30f\n", neu);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double newton(double x, double a)
{
    return x * (2.0 - a * x);
}
`},{id:`wurzel2`,title:`Kettenbruch für √2`,intro:`Die Wurzel aus 2 ist der Grenzwert des Kettenbruchs 1 + 1/(2 + 1/(2 + …)). Daraus ergibt sich die folgende Iteration.`,formulas:[String.raw`x_0 = 1`,String.raw`x_{n+1} = 1 + \frac{1}{1 + x_n}`],fn:`Die Berechnung eines neuen Näherungswerts $x_{n+1}$ aus $x_{n}$ soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`$\\sqrt{2}$ from the continued fraction $x_{n+1}$ = 1 + 1/(1 + $x_{n}$), $x_{0}$ = 1.`,tests:[`1e-12
`,`1e-6
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double schritt(double x);

int main(void)
{
    double eps, alt, x = 1.0;
    int anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = x;
        x = schritt(alt);
        anzahl++;
    } while (fabs(x - alt) >= eps);

    printf("Wurzel 2: %.30f\n", x);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double schritt(double x)
{
    return 1.0 + 1.0 / (1.0 + x);
}
`},{id:`basel`,title:`Basler Problem: π aus Σ 1/k²`,intro:`Euler zeigte 1735, dass die Summe der Kehrwerte der Quadratzahlen π²/6 ergibt. Damit lässt sich $\\pi$ berechnen.`,formulas:[String.raw`\frac{1}{1^2} + \frac{1}{2^2} + \frac{1}{3^2} + \dots = \frac{\pi^2}{6}`,String.raw`S_n = \sum_{k=1}^{n}\frac{1}{k^2}`,String.raw`P_n = \sqrt{6\,S_n}`],fn:`Die Berechnung eines Summanden 1/k² soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`$\\pi$ from Euler's sum: $P_{n}$ = √(6·Σ 1/k²). Stop when two successive values of $P_{n}$ differ by less than ε.`,tests:[`1e-5
`,`1e-6
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double summand(int k);

int main(void)
{
    double eps, summe = 0.0, alt, pi = 0.0;
    int k = 1, anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = pi;
        summe = summe + summand(k);
        pi = sqrt(6.0 * summe);
        k++;
        anzahl++;
    } while (fabs(pi - alt) >= eps);

    printf("Pi: %.30f\n", pi);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double summand(int k)
{
    return 1.0 / ((double) k * k);
}
`},{id:`omega`,title:`Newton-Verfahren für x · eˣ = 1`,intro:`Die Lösung von x · $e^{x}$ = 1 heißt Omega-Konstante. Sie wird mit dem Newton-Verfahren für f(x) = x·$e^{x}$ − 1 und einem eingegebenen Startwert $x_{0}$ berechnet.`,formulas:[String.raw`f(x) = x\,e^x - 1,\qquad f'(x) = e^x\,(x+1)`,String.raw`x_{n+1} = x_n - \frac{x_n\,e^{x_n} - 1}{e^{x_n}\,(x_n + 1)}`],fn:`Die Berechnung eines Newton-Schritts ($x_{n+1}$ aus $x_{n}$) soll in einer Funktion erfolgen.`,inputs:`den Startwert $x_{0}$ und die gewünschte Genauigkeit`,en:`Newton's method for x·$e^{x}$ = 1 (omega constant ≈ 0.567) from a typed-in start value.`,tests:[`1
1e-14
`,`0
1e-10
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double newton_schritt(double x);

int main(void)
{
    double eps, alt, neu;
    int anzahl = 0;

    printf("Startwert x0 eingeben: ");
    scanf("%lf", &neu);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = neu;
        neu = newton_schritt(alt);
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Omega: %.30f\n", neu);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double newton_schritt(double x)
{
    double ex = exp(x);
    return x - (x * ex - 1.0) / (ex * (x + 1.0));
}
`},{id:`agm`,title:`Arithmetisch-geometrisches Mittel`,intro:`Das arithmetisch-geometrische Mittel zweier positiver Zahlen $a_{0}$ und $b_{0}$ entsteht, indem man immer wieder gleichzeitig das arithmetische und das geometrische Mittel bildet. Beide Folgen laufen sehr schnell zusammen. Als Näherungswert gilt $a_{n}$.`,formulas:[String.raw`a_{n+1} = \frac{a_n + b_n}{2}`,String.raw`b_{n+1} = \sqrt{a_n\, b_n}`],fn:`Ein Iterationsschritt (Berechnung von $a_{n+1}$ und $b_{n+1}$) soll in einer Funktion void schritt(double *a, double *b) erfolgen, die beide Werte über Zeiger verändert.`,inputs:`die Startwerte $a_{0}$ und $b_{0}$ sowie die gewünschte Genauigkeit`,en:`Arithmetic-geometric mean: a step replaces a and b at the same time; the function changes both through pointers.`,tests:[`1
2
1e-14
`,`24
6
1e-10
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

void schritt(double *a, double *b);

int main(void)
{
    double a, b, eps, alt;
    int anzahl = 0;

    printf("Startwert a0 eingeben: ");
    scanf("%lf", &a);
    printf("Startwert b0 eingeben: ");
    scanf("%lf", &b);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = a;
        schritt(&a, &b);
        anzahl++;
    } while (fabs(a - alt) >= eps);

    printf("AGM: %.30f\n", a);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

void schritt(double *a, double *b)
{
    double a_alt = *a;
    *a = (*a + *b) / 2.0;
    *b = sqrt(a_alt * *b);
}
`},{id:`viete`,title:`Formel von Viète für π`,intro:`François Viète fand 1593 das erste unendliche Produkt für $\\pi$.`,formulas:[String.raw`\frac{2}{\pi} = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{2+\sqrt{2}}}{2}\cdot\frac{\sqrt{2+\sqrt{2+\sqrt{2}}}}{2}\cdots`,String.raw`w_1 = \sqrt{2},\qquad w_{n+1} = \sqrt{2 + w_n}`,String.raw`Q_1 = \frac{w_1}{2},\qquad Q_{n+1} = Q_n\cdot\frac{w_{n+1}}{2},\qquad P_n = \frac{2}{Q_n}`],fn:`Die Berechnung von $w_{n+1}$ aus $w_{n}$ soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`Viète's product for $\\pi$: $w_{n+1}$ = √(2 + $w_{n}$), $Q_{n+1}$ = $Q_{n}$·$w_{n+1}$/2, $\\pi$ ≈ 2/$Q_{n}$. The start $P_{1}$ = 2/$Q_{1}$ is not counted.`,tests:[`1e-12
`,`1e-6
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double naechstes_w(double w);

int main(void)
{
    double eps, w, q, alt, pi;
    int anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    w = sqrt(2.0);
    q = w / 2.0;
    pi = 2.0 / q;
    do {
        alt = pi;
        w = naechstes_w(w);
        q = q * w / 2.0;
        pi = 2.0 / q;
        anzahl++;
    } while (fabs(pi - alt) >= eps);

    printf("Pi: %.30f\n", pi);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double naechstes_w(double w)
{
    return sqrt(2.0 + w);
}
`},{id:`archimedes`,title:`Archimedes: Vielecke im Einheitskreis`,intro:`Archimedes näherte $\\pi$ durch regelmäßige Vielecke im Kreis mit Radius 1 an. Man beginnt mit dem Sechseck (n = 6, Seitenlänge s = 1) und verdoppelt in jedem Schritt die Eckenzahl. Die halbe Umfangslänge ist die Näherung für $\\pi$. (Die angegebene Form der Verdopplungsformel vermeidet Rundungsfehler.)`,formulas:[String.raw`n_0 = 6,\quad s_0 = 1,\quad P_0 = \frac{n_0\, s_0}{2} = 3`,String.raw`s_{2n} = \frac{s_n}{\sqrt{2 + \sqrt{4 - s_n^2}}}`,String.raw`\text{nach jedem Schritt: } n \to 2n,\qquad P = \frac{n\, s}{2}`],fn:`Die Berechnung der neuen Seitenlänge $s_{2n}$ aus $s_{n}$ soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`Archimedes' polygons: start with the hexagon, double the number of corners, $\\pi$ ≈ n·s/2.`,tests:[`1e-12
`,`1e-6
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double verdopple(double s);

int main(void)
{
    double eps, s = 1.0, alt, pi;
    double n = 6.0;
    int anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    pi = n * s / 2.0;
    do {
        alt = pi;
        s = verdopple(s);
        n = 2.0 * n;
        pi = n * s / 2.0;
        anzahl++;
    } while (fabs(pi - alt) >= eps);

    printf("Pi: %.30f\n", pi);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double verdopple(double s)
{
    return s / sqrt(2.0 + sqrt(4.0 - s * s));
}
`}],jc={id:`gauss-legendre`,title:`Gauss-Legendre-Algorithmus für π`,intro:`Der Gauss-Legendre-Algorithmus ist ein moderner Hochleistungsalgorithmus zur iterativen Berechnung der Kreiszahl $\\pi$. Er konvergiert extrem schnell.`,formulas:[String.raw`a_0 = 1,\quad b_0 = \frac{1}{\sqrt{2}},\quad t_0 = \frac{1}{4},\quad p_0 = 1`,String.raw`a_{n+1} = \frac{a_n + b_n}{2},\qquad b_{n+1} = \sqrt{a_n\, b_n}`,String.raw`t_{n+1} = t_n - p_n\,(a_n - a_{n+1})^2,\qquad p_{n+1} = 2p_n`,String.raw`\pi \approx \frac{(a_n + b_n)^2}{4\,t_n}\quad\text{(Näherung 1)}`],fn:`Die Berechnung der jeweiligen Näherungen für $\\pi$ – also nur die Berechnung von $\\pi$ selbst (Näherung 1) – soll in einer Funktion erfolgen.`,inputs:`die gewünschte Genauigkeit`,en:`Your real exam task: Gauss-Legendre. Note: a, b, t, p are plain double variables – no arrays and no malloc are needed.`,tests:[`1e-10
`,`1e-15
`],countTol:1,oneFunction:!0,solution:Oc`#include <stdio.h>
#include <math.h>

double naeherung(double a, double b, double t);

int main(void)
{
    double a = 1.0, b = 1.0 / sqrt(2.0), t = 0.25, p = 1.0;
    double a_neu, eps, alt, pi;
    int anzahl = 0;

    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    pi = naeherung(a, b, t);          /* Naeherung mit den Startwerten */
    do {
        alt = pi;
        a_neu = (a + b) / 2.0;
        b = sqrt(a * b);              /* braucht noch das alte a */
        t = t - p * (a - a_neu) * (a - a_neu);
        p = 2.0 * p;
        a = a_neu;
        pi = naeherung(a, b, t);
        anzahl++;
    } while (fabs(pi - alt) >= eps);

    printf("Pi: %.30f\n", pi);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double naeherung(double a, double b, double t)
{
    return (a + b) * (a + b) / (4.0 * t);
}
`},Mc=[`für alle Werte von a`,`für keinen Wert von a`,`nur für a = 0`,`für alle a ≠ 0`],Nc=[-1e3,-7,-3,-2,-1,0,1,2,3,7,1e3],Pc=(e,t=``)=>`#include <stdio.h>\n${t}int main(void)\n{\n${e}\n    return 0;\n}\n`,Fc=[{kind:`keys`,pts:2,need:4,q:`Nennen Sie die 4 Eigenschaften, durch die ein Datenobjekt gekennzeichnet ist.`,groups:[[`name`,`bezeichner`],[`datentyp`,`typ`],[`wert`],[`adresse`]],model:`Name, Datentyp, Wert, Adresse.`,src:`Folie 106`},{kind:`keys`,pts:2,need:4,q:`Welche 4 verschiedenen Speicherklassen gibt es in C?`,groups:[[`auto`],[`static`],[`extern`],[`register`]],model:`auto, static, extern, register (Standard: auto).`,src:`Folie 262`},{kind:`keys`,pts:2,need:4,q:`Wie heißen die 4 einfachen Datentypen in C?`,groups:[[`char`],[`int`],[`float`],[`double`]],model:`char, int, float, double.`,src:`Folie 128`},{kind:`keys`,pts:2,need:3,q:`Welche Arten von Betriebssystemen unterscheidet man nach der Art, wie Anwendungen abgearbeitet werden? Nennen Sie alle drei.`,groups:[[`singletask`,`single-task`,`single task`],[`kooperativ`],[`preemptiv`,`präemptiv`,`praeemptiv`,`preemptive`]],model:`Singletasking (eine Anwendung nach der anderen), kooperatives Multitasking (jede Anwendung unterbricht sich selbst), präemptives Multitasking (ein Scheduler teilt Rechenzeit zu, Prioritäten möglich).`,src:`Folie 43`},{kind:`keys`,pts:2,need:4,q:`Nennen Sie vier der sechs Eigenschaften, die ein Algorithmus erfüllen muss.`,groups:[[`finitheit`,`endlich beschrieb`,`endliche beschreibung`],[`ausführbar`,`ausfuehrbar`],[`dynamische finitheit`,`endlich viel speicher`],[`terminier`,`endlich viele schritte`],[`determiniertheit`,`gleiche ergebnis`,`gleiches ergebnis`],[`determinismus`,`eindeutig`]],model:`Finitheit, Ausführbarkeit, dynamische Finitheit, Terminierung, Determiniertheit, Determinismus.`,src:`Folie 67`},{kind:`keys`,pts:2,need:5,q:`Wie heißen die 5 arithmetischen Operatoren in C?`,groups:[[`+`],[`-`,`−`],[`*`],[`/`],[`%`,`modulo`]],model:`+  −  *  /  %`,src:`Folie 158`},{kind:`keys`,pts:2,need:4,q:`Nennen Sie vier Bitoperatoren in C.`,groups:[[`&`],[`|`],[`^`],[`~`],[`<<`],[`>>`]],model:`& (UND), | (ODER), ^ (XOR), ~ (Negation), << (links schieben), >> (rechts schieben).`,src:`Folie 144`},{kind:`keys`,pts:2,need:3,q:`Wie heißen die 3 elementaren Grundstrukturen jedes Algorithmus?`,groups:[[`sequenz`,`folge`,`reihung`],[`auswahl`,`verzweigung`,`selektion`],[`wiederholung`,`schleife`,`iteration`]],model:`Folge (Sequenz), Auswahl (Verzweigung), Wiederholung (Schleife).`,src:`Folie 220`},{kind:`keys`,pts:2,need:3,q:`Wie heißen die Befehle für Wiederholung in C?`,groups:[[`while`],[`do`],[`for`]],model:`while, do … while, for.`,src:`Folie 220`},{kind:`keys`,pts:2,need:3,q:`Wie heißen die verschiedenen Befehle für Auswahl in C?`,groups:[[`if`],[`else`],[`switch`]],model:`if, if … else (else if), switch … case.`,src:`Folie 220`},{kind:`keys`,pts:2,need:3,q:`Welches sind die drei wichtigsten Kriterien zur Auswahl des geeignetsten Algorithmus?`,groups:[[`effizien`,`laufzeit`,`schnell`],[`wartbar`],[`robust`]],model:`Effizienz (Zeit und Speicher), Wartbarkeit, Robustheit.`,src:`Folie 104`},{kind:`keys`,pts:2,need:3,q:`Aus welchen drei Teilen besteht ein Datenverarbeitungssystem?`,groups:[[`hardware`],[`betriebssystem`,`systemsoftware`],[`anwendung`,`applikation`]],model:`Hardware, Betriebssystem (Systemsoftware), Anwendungssoftware.`,src:`Folie 51`},{kind:`keys`,pts:2,need:4,q:`Aus welchen 4 Grundkomponenten besteht ein von-Neumann-Rechner?`,groups:[[`zentraleinheit`,`cpu`,`prozessor`],[`eingabe`],[`ausgabe`],[`speicher`]],model:`Zentraleinheit (Steuerwerk + Rechenwerk), Eingabeeinheiten, Ausgabeeinheiten, (peripherer) Speicher.`,src:`Folie 31`},{kind:`keys`,pts:2,need:4,q:`Mit welchen Funktionen reserviert, vergrößert und gibt man dynamischen Speicher frei? Nennen Sie vier.`,groups:[[`malloc`],[`calloc`],[`realloc`],[`free`]],model:`malloc, calloc (mit Initialisierung), realloc (Größe ändern), free (freigeben).`,src:`Folie 321–332`},{kind:`keys`,pts:2,need:4,q:`Nennen Sie vier Aufgaben eines Betriebssystems.`,groups:[[`start`,`beend`],[`prozessor`,`rechenzeit`],[`datei`],[`shell`,`dienstprogramm`],[`speicher`],[`gerät`,`geraet`,`hardware`,`schnittstelle`]],model:`Starten und Beenden von Programmen, Verteilung der Prozessorleistung, Verwaltung des Dateisystems, grundlegende Dienstprogramme (Shell), komfortable Schnittstelle zur Hardware.`,src:`Folie 42`},{kind:`keys`,pts:2,need:4,q:`Nennen Sie je zwei Funktionen zum Lesen und Schreiben einzelner Zeichen und von Zeichenketten.`,groups:[[`getchar`],[`putchar`],[`gets`,`fgets`],[`puts`]],model:`Zeichen: getchar(), putchar(). Zeichenketten: gets() (besser fgets()), puts().`,src:`Folie 317`},{kind:`keys`,pts:2,need:2,q:`Aus welchen 2 Teilen besteht eine Funktion und was steht jeweils darin?`,groups:[[`kopf`],[`rumpf`,`körper`,`koerper`]],model:`Funktionskopf (Rückgabetyp, Name, Parameterliste) und Funktionsrumpf (Block mit Vereinbarungen und Anweisungen).`,src:`Folie 241–246`},{kind:`keys`,pts:2,need:2,q:`Welche zwei grundsätzlich verschiedenen Zugriffsarten gibt es bei Strukturen? Geben Sie je ein Beispiel.`,groups:[[`.`,`punkt`],[`->`,`pfeil`]],model:`Direkt mit dem Punktoperator (punkt.x) und über einen Zeiger mit dem Pfeiloperator (zeiger->x, gleich (*zeiger).x).`,src:`Folie 349`},{kind:`keys`,pts:2,need:4,q:`Nennen Sie die Schritte, mit denen man eine Programmieraufgabe löst (mindestens vier).`,groups:[[`analys`,`spezifi`,`problem`],[`algorithm`,`struktogramm`,`entwurf`,`entwerf`],[`programm schreib`,`codier`,`implement`,`programmier`],[`compil`,`kompil`,`übersetz`,`uebersetz`],[`test`,`debug`],[`dokument`,`wart`]],model:`Problem analysieren/spezifizieren → Algorithmus entwerfen (z.B. Struktogramm) → Programm schreiben → übersetzen (compilieren) → testen/debuggen → dokumentieren/warten.`,src:`Folie 51`},{kind:`keys`,pts:2,need:2,q:`Welche beiden strukturierten Datentypen gibt es in C und wofür verwendet man sie?`,groups:[[`struct`,`struktur`],[`union`]],model:`struct und union (struct wird mit Abstand am häufigsten benutzt). Man fasst zusammengehörige Daten verschiedener Typen zu einer Einheit zusammen (z.B. Person, Datum, Punkt).`,src:`Folie 349`}],Ic=[{kind:`keys`,pts:1,need:3,q:`Bezüglich welcher 3 Kriterien unterscheidet man die Speicherklassen?`,groups:[[`lebensdauer`],[`gültigkeit`,`gueltigkeit`],[`sichtbarkeit`]],model:`Lebensdauer, Gültigkeit, Sichtbarkeit.`,src:`Folie 262`},{kind:`keys`,pts:1,need:3,q:`Über welche drei Busse kommunizieren die Einheiten eines von-Neumann-Rechners?`,groups:[[`adress`],[`daten`],[`steuer`,`kontroll`]],model:`Adressbus, Datenbus, Steuerbus.`,src:`Folie 32`},{kind:`keys`,pts:1,need:2,q:`Wie heißen die beiden „Erfinder“ von C?`,groups:[[`kernighan`],[`ritchie`]],model:`Brian Kernighan und Dennis Ritchie.`,src:`Folie 104`},{kind:`keys`,pts:1,need:2,q:`Mit welchen „Befehlen“ kann man in C von der Tastatur lesen und auf den Bildschirm schreiben?`,groups:[[`scanf`],[`printf`]],model:`scanf() liest von der Tastatur, printf() schreibt auf den Bildschirm.`,src:`Folie 104`},{kind:`keys`,pts:1,need:2,q:`Wie lauten der Referenzierungs- und der Dereferenzierungsoperator?`,groups:[[`&`],[`*`]],model:`& (Adressoperator, Referenzierung) und * (Inhaltsoperator, Dereferenzierung).`,src:`Folie 293`},{kind:`keys`,pts:1,need:2,q:`Welche 2 Möglichkeiten gibt es, eine Funktion zu deklarieren?`,groups:[[`vor`,`oberhalb`,`davor`],[`prototyp`,`deklaration`]],model:`Die Funktion vor ihrer ersten Verwendung definieren oder oben einen Prototyp angeben und sie später definieren.`,src:`Folie 241–246`},{kind:`keys`,pts:1,need:2,q:`Aus welchen zwei Werken besteht die Zentraleinheit (der Prozessor)?`,groups:[[`steuerwerk`,`leitwerk`],[`rechenwerk`,`alu`]],model:`Steuerwerk und Rechenwerk.`,src:`Folie 28–31`},{kind:`keys`,pts:1,need:1,q:`Welche Speicherklasse ist der „default“ für Variablen innerhalb eines Blocks?`,groups:[[`auto`]],model:`auto.`,src:`Folie 262`},{kind:`keys`,pts:1,need:2,q:`Mit welchen beiden Funktionen können Zeichenketten formatiert gelesen und geschrieben werden?`,groups:[[`scanf`],[`printf`]],model:`scanf() und printf().`,src:`Folie 317`},{kind:`keys`,pts:1,need:2,q:`Was liefert malloc() als return-Wert zurück?`,groups:[[`zeiger`,`pointer`,`adresse`],[`null`]],model:`Einen (void-)Zeiger auf den Anfang des reservierten Speicherbereichs, oder NULL, wenn nicht genug Speicher frei ist.`,src:`Folie 321–332`},{kind:`keys`,pts:1,need:1,q:`Wie definiert man einen Zeiger mit dem Namen „pfeil“ auf den Datentyp Character?`,groups:[[`char *pfeil`,`char* pfeil`,`char*pfeil`,`char * pfeil`]],model:`char *pfeil;`,src:`Folie 293`},{kind:`keys`,pts:1,need:1,q:`Wie wird mit scanf() eine Gleitkommazahl (double) in der Variable „radius“ gespeichert?`,groups:[[`&radius`]],model:`scanf("%lf", &radius);  (bei float: "%f")`,src:`Folie 317`},{kind:`keys`,pts:1,need:1,q:`Wie wird die Gleitkommazahl „wert“ im Exponentialformat mit 4 Nachkommastellen ausgegeben?`,groups:[[`%.4e`]],model:`printf("%.4e", wert);`,src:`Folie 317`},{kind:`keys`,pts:1,need:1,q:`Mit welchem Befehl wird der Speicherbereich, auf den der Zeiger „finger“ zeigt, wieder freigegeben?`,groups:[[`free(finger)`,`free (finger)`]],model:`free(finger);`,src:`Folie 321–332`},{kind:`keys`,pts:1,need:1,q:`Wie definiert man einen Vektor (Array) von Character-Variablen mit dem Namen „stadt“ und der Länge 16?`,groups:[[`char stadt[16]`]],model:`char stadt[16];`,src:`Folie 128`},{kind:`keys`,pts:1,need:2,q:`Wo definieren Sie eine globale und wo eine lokale Variable?`,groups:[[`außerhalb`,`ausserhalb`,`vor main`,`oberhalb`],[`innerhalb`,`im block`,`in der funktion`,`in einer funktion`,`im rumpf`]],model:`Global: außerhalb aller Funktionen (z.B. vor main). Lokal: innerhalb einer Funktion bzw. eines Blocks.`,src:`Folie 262`},{kind:`keys`,pts:1,need:1,q:`Wie nennt man eine aus endlich vielen Schritten bestehende eindeutige Handlungsvorschrift zur Lösung eines Problems?`,groups:[[`algorithmus`]],model:`Algorithmus.`,src:`Folie 104`},{kind:`keys`,pts:1,need:2,q:`Wie definiert man eine logische Variable in C (C90) und welche Werte bedeuten wahr und falsch?`,groups:[[`int`],[`0`,`null`]],model:`Es gibt in C90 keinen Typ bool – man nimmt int: 0 bedeutet falsch, jeder Wert ≠ 0 bedeutet wahr.`,src:`Folie 128`},{kind:`keys`,pts:1,need:2,q:`Wie viele return-Befehle kann eine Funktion beinhalten und wie viele werden pro Aufruf ausgeführt?`,groups:[[`beliebig`,`mehrere`,`viele`],[`einer`,`eins`,`1`]],model:`Beliebig viele, aber pro Aufruf wird genau einer ausgeführt – er beendet die Funktion.`,src:`Folie 241–246`},{kind:`keys`,pts:1,need:2,q:`Wie werden in C die Argumente an die Parameter einer Funktion übergeben und wie kann eine Funktion Variablen des Aufrufers ändern?`,groups:[[`call by value`,`kopie`,`wert`],[`adresse`,`zeiger`,`call by reference`]],model:`Als Kopie (call by value). Um Variablen des Aufrufers zu ändern, übergibt man ihre Adressen (Zeiger, call by reference).`,src:`Folie 246 / 293`}],Lc=[{kind:`values`,pts:2,q:`Gegeben ist folgende Definition. Welchen Wert besitzen die Elemente B[0][1] und B[1][2]?`,code:`int B[2][3] = {{1, 2, 3}, {4, 5, 6}};`,probe:Pc(`    int B[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%d %d\\n", B[0][1], B[1][2]);`),labels:[`B[0][1]`,`B[1][2]`],src:`Folie 282 (Original 21.08.2026)`},{kind:`values`,pts:2,q:`Gegeben ist folgende Definition. Welchen Wert besitzen M[1][0] und M[2][1]?`,code:`int M[3][2] = {{7, 8}, {9, 10}, {11, 12}};`,probe:Pc(`    int M[3][2] = {{7, 8}, {9, 10}, {11, 12}};
    printf("%d %d\\n", M[1][0], M[2][1]);`),labels:[`M[1][0]`,`M[2][1]`],src:`Folie 282`},{kind:`values`,pts:2,q:`Welchen Wert hat die Variable int x nach der jeweiligen Programmzeile?`,code:`x = -5 + 5 * 4 - 2;
x = 6 + 5 % 3 - 3;`,probe:Pc(`    int x, y;
    x = -5 + 5 * 4 - 2;
    y = 6 + 5 % 3 - 3;
    printf("%d %d\\n", x, y);`),labels:[`Zeile 1`,`Zeile 2`],src:`Übung 7`},{kind:`values`,pts:2,q:`Welchen Wert hat die Variable int x nach der jeweiligen Programmzeile?`,code:`x = (3 + 4) % 5 / 6;
x = 17 / 5 * 5 + 17 % 5;`,probe:Pc(`    int x, y;
    x = (3 + 4) % 5 / 6;
    y = 17 / 5 * 5 + 17 % 5;
    printf("%d %d\\n", x, y);`),labels:[`Zeile 1`,`Zeile 2`],src:`Übung 7`},{kind:`values`,pts:2,q:`Was ergibt int x = 7, y = 13;  z1 = x ^ y;  z2 = x & y; ?`,code:`int x = 7, y = 13, z1, z2;
z1 = x ^ y;
z2 = x & y;`,probe:Pc(`    int x = 7, y = 13;
    printf("%d %d\\n", x ^ y, x & y);`),labels:[`z1`,`z2`],src:`Folie 158`},{kind:`values`,pts:2,q:`Verknüpfen Sie bitweise 23 und 19. Welche Werte ergeben 23 | 19 und 23 ^ 19?`,code:`int a = 23, b = 19;
int o = a | b;
int x = a ^ b;`,probe:Pc(`    int a = 23, b = 19;
    printf("%d %d\\n", a | b, a ^ b);`),labels:[`23 | 19`,`23 ^ 19`],src:`Übung 7`},{kind:`values`,pts:2,q:`Welche Werte haben i und k nach diesen Anweisungen?`,code:`int i = 5, k;
k = i++ + 2;
k = k * i--;`,probe:Pc(`    int i = 5, k;
    k = i++ + 2;
    k = k * i--;
    printf("%d %d\\n", i, k);`),labels:[`i`,`k`],src:`Folie 155–156 / Übung 7`},{kind:`values`,pts:2,q:`Welche Werte ergeben die beiden Schiebeoperationen?`,code:`int a = 3 << 4;
int b = 100 >> 3;`,probe:Pc(`    printf("%d %d\\n", 3 << 4, 100 >> 3);`),labels:[`a`,`b`],src:`Folie 144`},{kind:`values`,pts:2,q:`Explizite Typumwandlung: welche Werte haben b und c?`,code:`float a = 95.2166;
int b;
float c;
b = (int) a;
c = (float) b / 2;`,probe:Pc(`    float a = 95.2166f, c;
    int b;
    b = (int) a;
    c = (float) b / 2;
    printf("%d %.1f\\n", b, c);`),labels:[`b`,`c (1 Nachkommastelle)`],src:`Übung 7`},{kind:`values`,pts:2,q:`Welche Werte haben a und b am Ende? (Berechnen Sie per Hand.)`,code:`int a = 2, b = 5, *c, *d;
c = &a;
d = &b;
a = *c * *d;
*d -= 3;
b = a * b;
c = d;
b = 7;
a = *c + *d;`,probe:Pc(`    int a = 2, b = 5, *c, *d;
    c = &a;
    d = &b;
    a = *c * *d;
    *d -= 3;
    b = a * b;
    c = d;
    b = 7;
    a = *c + *d;
    printf("%d %d\\n", a, b);`),labels:[`a`,`b`],src:`Übung 25`},{kind:`values`,pts:2,q:`Welche Werte haben b und c nach diesem Programmstück?`,code:`int *x;
int a = 4, b = 450, c = 7;
c = a + b;
x = &a;
*x = 17;
b = a + c;`,probe:Pc(`    int *x;
    int a = 4, b = 450, c = 7;
    c = a + b;
    x = &a;
    *x = 17;
    b = a + c;
    printf("%d %d\\n", b, c);`),labels:[`b`,`c`],src:`Übung 22`},{kind:`values`,pts:2,q:`Welchen Wert liefern *(p + 2) und p[-1]?`,code:`int v[5] = {10, 20, 30, 40, 50};
int *p = v + 1;`,probe:Pc(`    int v[5] = {10, 20, 30, 40, 50};
    int *p = v + 1;
    printf("%d %d\\n", *(p + 2), p[-1]);`),labels:[`*(p + 2)`,`p[-1]`],src:`Folie 293 / Übung 26`},{kind:`values`,pts:2,q:`Welche Werte werden ausgegeben?`,code:`char s[] = "Informatik";
printf("%c %d", s[4], (int) sizeof(s));`,probe:Pc(`    char s[] = "Informatik";
    printf("%c %d\\n", s[4], (int) sizeof(s));`),labels:[`s[4]`,`sizeof(s)`],src:`Folie 128`},{kind:`values`,pts:2,q:`Welche Werte ergeben die beiden Ausdrücke?`,code:`int a = 7 / 2;
double d = 7.0 / 2;   /* mit %.1f ausgegeben */`,probe:Pc(`    printf("%d %.1f\\n", 7 / 2, 7.0 / 2);`),labels:[`7 / 2`,`7.0 / 2`],src:`Folie 158`},{kind:`values`,pts:2,q:`Welche Werte besitzen die Konstanten (dezimal)?`,code:`int a = 012;
int b = 0x1F;`,probe:Pc(`    printf("%d %d\\n", 012, 0x1F);`),labels:[`012`,`0x1F`],src:`Folie 125–126`},{kind:`values`,pts:2,q:`Welche Werte haben n und z nach der Schleife?`,code:`int n = 0, z;
for (z = -4; z < 5; z = z + 2)
    n++;`,probe:Pc(`    int n = 0, z;
    for (z = -4; z < 5; z = z + 2)
        n++;
    printf("%d %d\\n", n, z);`),labels:[`n`,`z`],src:`Folie 220`},{kind:`values`,pts:2,q:`Welche Werte haben i und j nach der if-Anweisung? (Kurzschlussauswertung!)`,code:`int i = 0, j = 5;
if (i != 0 && ++j > 5)
    i = 10;
if (i == 0 || ++j > 5)
    i = 20;`,probe:Pc(`    int i = 0, j = 5;
    if (i != 0 && ++j > 5)
        i = 10;
    if (i == 0 || ++j > 5)
        i = 20;
    printf("%d %d\\n", i, j);`),labels:[`i`,`j`],src:`Folie 138`},{kind:`values`,pts:2,q:`Welche Werte ergeben *(*(m + 1)) und *(&m[0][0] + 4)?`,code:`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};`,probe:Pc(`    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%d %d\\n", *(*(m + 1)), *(&m[0][0] + 4));`),labels:[`*(*(m + 1))`,`*(&m[0][0] + 4)`],src:`Folie 282`},{kind:`values`,pts:2,q:`Welche Werte hat x nach jeder Zeile?`,code:`unsigned char x = 0x0F;
x = x | (1 << 6);   /* Zeile 1 */
x = x & ~(1 << 1);  /* Zeile 2 */`,probe:Pc(`    unsigned char x = 0x0F;
    int z1;
    x = x | (1 << 6);
    z1 = x;
    x = x & ~(1 << 1);
    printf("%d %d\\n", z1, x);`),labels:[`nach Zeile 1`,`nach Zeile 2`],src:`Folie 144`},{kind:`values`,pts:2,q:`Welche Werte haben a und b nach dem Aufruf?`,code:`void f(int x, int *y) { x = x * 2; *y = *y * 2; }
...
int a = 3, b = 4;
f(a, &b);`,probe:Pc(`    int a = 3, b = 4;
    f(a, &b);
    printf("%d %d\\n", a, b);`,`void f(int x, int *y) { x = x * 2; *y = *y * 2; }
`),labels:[`a`,`b`],src:`Folie 246 / 293`}],Rc=[{kind:`keys`,pts:2,need:2,q:`Welche Arten von Multitasking gibt es? Erklären Sie den Unterschied.`,groups:[[`kooperativ`],[`preemptiv`,`präemptiv`,`praeemptiv`,`preemptive`],[`selbst`,`freiwillig`],[`scheduler`,`betriebssystem`,`zeitscheibe`,`priorit`]],model:`Kooperatives Multitasking: jede Anwendung unterbricht sich selbst, um anderen Rechenzeit zu geben. Präemptives Multitasking: ein Scheduler (das Betriebssystem) teilt die Rechenzeit zu, Prioritäten sind möglich.`,src:`Folie 43 (Original 21.08.2026)`},{kind:`keys`,pts:2,need:2,q:`Erklären Sie den Unterschied zwischen call by value und call by reference.`,groups:[[`kopie`,`kopiert`],[`adresse`,`zeiger`],[`nicht verändert`,`nicht veraendert`,`keine auswirkung`,`ändern`,`aendern`,`veränder`,`veraender`]],model:`Call by value: der Wert wird in den Parameter kopiert, Änderungen in der Funktion wirken nicht nach außen. Call by reference: die Adresse wird übergeben, über den Zeiger kann die Funktion die Variable des Aufrufers verändern.`,src:`Folie 246 / 293`},{kind:`keys`,pts:2,need:2,q:`Worin unterscheiden sich while- und do-while-Schleife?`,groups:[[`vor`,`kopfgesteuert`,`abweisend`,`anfang`],[`nach`,`fußgesteuert`,`fussgesteuert`,`ende`],[`mindestens einmal`,`mindestens 1`,`einmal`]],model:`while prüft die Bedingung vor dem Rumpf (kopfgesteuert, läuft eventuell 0-mal), do-while danach (fußgesteuert, läuft mindestens einmal).`,src:`Folie 201`},{kind:`keys`,pts:2,need:2,q:`Was ist ein Zeiger und was bedeuten p, *p und &p bei int *p = &x; ?`,groups:[[`adresse`],[`*p`,`inhalt`,`wert von x`],[`&p`,`eigene adresse`,`adresse von p`,`adresse des zeigers`]],model:`Ein Zeiger ist eine Variable, die die Adresse einer anderen Variablen speichert. p = die gespeicherte Adresse (&x), *p = der Wert an dieser Adresse (x), &p = die Adresse der Zeigervariablen selbst.`,src:`Folie 293`},{kind:`keys`,pts:2,need:2,q:`Was ist eine static-Variable innerhalb einer Funktion? Wie unterscheidet sie sich von einer auto-Variablen?`,groups:[[`behält`,`behaelt`,`zwischen`,`bleibt erhalten`,`erhalten`],[`einmal`,`lebensdauer`,`programmende`,`ganze programm`],[`auto`,`neu angelegt`,`jedes mal`,`zerstört`,`zerstoert`]],model:`Eine static-Variable wird nur einmal angelegt (und mit 0 initialisiert) und behält ihren Wert zwischen den Aufrufen – Lebensdauer: ganzes Programm, sichtbar nur in der Funktion. Eine auto-Variable wird bei jedem Aufruf neu angelegt und am Blockende zerstört.`,src:`Folie 248 / 253 / 261`},{kind:`keys`,pts:2,need:2,q:`Erklären Sie die Begriffe Lebensdauer, Gültigkeit und Sichtbarkeit einer Variablen.`,groups:[[`zeitspanne`,`speicherplatz`,`platz im speicher`],[`bekannt`,`vereinbarung`,`deklar`],[`sieht`,`zugreif`,`verdeckt`,`überdeckt`,`ueberdeckt`]],model:`Lebensdauer: Zeitspanne, in der die Variable Speicherplatz hat. Gültigkeit: der Name ist dem Compiler an dieser Stelle durch eine Vereinbarung bekannt. Sichtbarkeit: man kann von dieser Stelle aus auf die Variable zugreifen (sie ist nicht von einer gleichnamigen verdeckt).`,src:`Folie 253`},{kind:`keys`,pts:2,need:2,q:`Was bedeutet Kurzschlussauswertung bei && und || ?`,groups:[[`links nach rechts`],[`nicht ausgewertet`,`nicht mehr`,`abgebrochen`,`nur solange`,`bricht ab`],[`falsch`,`false`,`0`]],model:`&& und || werden von links nach rechts nur so lange ausgewertet, bis das Ergebnis feststeht: bei a && b wird b nicht ausgewertet, wenn a falsch ist; bei a || b nicht, wenn a wahr ist.`,src:`Folie 138`},{kind:`keys`,pts:2,need:2,q:`Was ist der Unterschied zwischen = und == ? Was passiert bei if (a = 0) ?`,groups:[[`zuweis`],[`vergleich`],[`immer falsch`,`nie`,`nicht ausgeführt`,`nicht ausgefuehrt`,`0 zugewiesen`,`a wird 0`]],model:`= weist einen Wert zu, == vergleicht und liefert 1 oder 0. if (a = 0) weist a den Wert 0 zu; der Ausdruck hat den Wert 0 – die Bedingung ist also immer falsch.`,src:`Folie 138`},{kind:`keys`,pts:2,need:2,q:`Was bewirken break und continue in einer Schleife?`,groups:[[`break`],[`verlässt`,`verlaesst`,`beendet`,`abbruch`,`sofort`],[`continue`],[`nächste`,`naechste`,`überspringt`,`ueberspringt`,`rest`]],model:`break verlässt die Schleife (oder den switch) sofort. continue überspringt den Rest des aktuellen Durchlaufs und macht mit dem nächsten Durchlauf (Bedingungsprüfung) weiter.`,src:`Folie 203–206`},{kind:`keys`,pts:2,need:2,q:`Was passiert in einer switch-Anweisung, wenn ein break fehlt?`,groups:[[`durchfall`,`fall through`,`fällt`,`faellt`,`weiter`],[`nächsten`,`naechsten`,`folgenden`,`alle`],[`break`]],model:`Die Ausführung läuft nach der passenden case-Marke in die folgenden case-Zweige weiter (fall-through), bis ein break oder das Ende des switch kommt.`,src:`Folie 184–190`},{kind:`keys`,pts:2,need:2,q:`Was ist der Zusammenhang zwischen Vektoren (Arrays) und Zeigern? Was bedeutet a[i] für den Compiler?`,groups:[[`anfang`,`erste element`,`erstes element`,`&a[0]`],[`*(a + i)`,`*(a+i)`],[`konstant`,`feldname`,`arrayname`]],model:`Der Feldname ist ein konstanter Zeiger auf das erste Element: a == &a[0]. a[i] bedeutet *(a + i): i Elemente hinter dem Anfang.`,src:`Folie 281 / 287`},{kind:`keys`,pts:2,need:2,q:`Was ist der von-Neumann-Flaschenhals?`,groups:[[`selbe`,`gemeinsam`,`ein speicher`,`ein bus`,`einen bus`],[`programm`,`befehl`],[`daten`],[`warten`,`nacheinander`,`begrenzt`,`engpass`]],model:`Befehle und Daten liegen im selben Speicher und laufen über denselben Bus; die CPU muss nacheinander auf die Speicherzugriffe warten – der Bus begrenzt die Geschwindigkeit.`,src:`Folie 32`},{kind:`keys`,pts:2,need:2,q:`Was ist Rekursion und was braucht jede rekursive Funktion?`,groups:[[`selbst auf`,`ruft sich`,`sich selbst`],[`abbruch`,`basisfall`,`ende`,`terminier`]],model:`Eine Funktion ruft sich selbst (direkt oder indirekt) auf. Sie braucht eine Abbruchbedingung (Basisfall), sonst ruft sie sich endlos auf.`,src:`Folie 241–246`},{kind:`keys`,pts:2,need:2,q:`Beschreiben Sie, weshalb folgende Reihenfolge gefährlich ist:  int *pt;  *pt = 5;`,groups:[[`nicht initialisiert`,`uninitialisiert`,`kein wert`,`zufällig`,`zufaellig`,`irgendwohin`,`unbekannt`],[`überschr`,`ueberschr`,`fremd`,`absturz`,`undefin`,`beliebig`]],model:`pt ist nicht initialisiert und enthält eine zufällige Adresse. *pt = 5 schreibt an diese unbekannte Stelle – es kann fremde Daten überschreiben oder abstürzen (undefiniertes Verhalten). Erst pt = &x; dann *pt = 5;`,src:`Übung 24`},{kind:`keys`,pts:2,need:2,q:`Was ist ein Speicherleck und wie vermeidet man es?`,groups:[[`malloc`,`dynamisch`,`reserviert`],[`nicht freigegeben`,`nie freigegeben`,`free`,`verloren`]],model:`Mit malloc reservierter Speicher, der nie mit free freigegeben wird (z.B. weil der Zeiger darauf überschrieben wurde). Vermeiden: zu jedem malloc ein free, Zeiger nicht verlieren.`,src:`Folie 321–332`},{kind:`keys`,pts:2,need:2,q:`Welche Aufgabe haben Steuerwerk und Rechenwerk?`,groups:[[`steuerwerk`],[`holt`,`decod`,`dekod`,`steuert`,`befehl`],[`rechenwerk`],[`arithmet`,`logisch`,`rechnet`,`alu`]],model:`Steuerwerk: holt und decodiert die Befehle und steuert den Ablauf. Rechenwerk (ALU): führt die arithmetischen und logischen Operationen aus.`,src:`Folie 28–31`},{kind:`keys`,pts:2,need:2,q:`Wann macht es Sinn, einen Zeiger zu inkrementieren oder zu dekrementieren? Um wie viele Bytes ändert sich die Adresse bei int *p; p++; ?`,groups:[[`vektor`,`array`,`feld`,`element`],[`sizeof`,`4`]],model:`Wenn er über die Elemente eines Vektors (Arrays) läuft. p++ erhöht die Adresse um sizeof(int) = 4 Bytes – also genau ein Element weiter.`,src:`Übung 24`},{kind:`keys`,pts:2,need:2,q:`Warum braucht scanf den Adressoperator &, printf aber nicht?`,groups:[[`adresse`],[`speicher`,`schreib`,`ändern`,`aendern`,`ablegen`],[`wert`,`kopie`,`nur lesen`,`liest nur`]],model:`scanf muss den eingelesenen Wert in die Variable des Aufrufers schreiben und braucht dazu ihre Adresse (call by reference). printf liest die Werte nur, ihm genügt eine Kopie (call by value).`,src:`Folie 317`},{kind:`keys`,pts:2,need:2,q:`Was ist der Unterschied zwischen einer globalen und einer lokalen Variablen (Ort, Lebensdauer, Sichtbarkeit)?`,groups:[[`außerhalb`,`ausserhalb`],[`innerhalb`,`block`,`funktion`],[`ganze programm`,`programmende`,`gesamte`,`während des ganzen`],[`blockende`,`funktionsende`,`ende des blocks`,`nur im`]],model:`Global: außerhalb aller Funktionen definiert, lebt während des ganzen Programms, überall (danach) sichtbar. Lokal: innerhalb eines Blocks definiert, lebt nur bis zum Blockende und ist nur dort sichtbar.`,src:`Folie 262`},{kind:`keys`,pts:2,need:2,q:`Wie werden zweidimensionale Vektoren im Speicher abgelegt? An welcher Stelle (Index ab dem Anfang) liegt m[i][j] bei int m[Z][S]?`,groups:[[`zeilenweise`,`zeile für zeile`,`zeile nach zeile`],[`i * s + j`,`i*s+j`,`i·s + j`,`i*S+j`]],model:`Zeilenweise, Zeile für Zeile direkt hintereinander. m[i][j] ist das Element Nr. i·S + j ab m[0][0].`,src:`Folie 282`}],zc=`auto.break.case.char.const.continue.default.do.double.else.enum.extern.float.for.goto.if.int.long.register.return.short.signed.sizeof.static.struct.switch.typedef.union.unsigned.void.volatile.while`.split(`.`),Bc=[`character`,`integer`,`boolean`,`string`,`then`,`function`,`real`,`main`,`printf`,`include`,`define`,`begin`,`procedure`,`true`,`elif`,`repeat`,`scanf`,`byte`,`NULL`,`var`];function Vc(e){let t=Bc[e%Bc.length],n=[];for(let t=0;n.length<4;t++){let r=zc[(e*7+t*11)%zc.length];n.includes(r)||n.push(r)}let r=e*3%5;return{kind:`choice`,pts:1,q:`Welches der folgenden Wörter ist KEIN C-Schlüsselwort?`,options:[...n.slice(0,r),t,...n.slice(r)],correct:r,why:[`main`,`printf`,`scanf`,`include`,`define`,`NULL`].includes(t)?`„${t}“ ist ein Bezeichner (Funktion, Makro oder Präprozessor-Wort), kein Schlüsselwort.`:`„${t}“ gibt es in C nicht als Schlüsselwort (C90 hat genau 32 Schlüsselwörter).`,src:`Folie 102`}}var Hc=[`((a != 0) || (a == 0))`,`((a != 0) && (a == 0))`,`(!a)`,`(a)`,`(a && !a)`,`(!(a > 0) && !(a < 0))`,`(a * a > 0)`,`(a || !a)`,`((a > 0) || (a < 0))`,`(!!a)`,`((a >= 0) && (a <= 0))`,`(a != a)`,`((a < 0) == (a > 0))`,`(a - a)`,`(a & 0)`,`(a | 1)`,`(a = 0)`,`(a = 5)`,`(!(a == 0) || (a != 0))`,`((a == a) && (a + 1 > a - 1))`];function Uc(e,t=Hc[e%Hc.length]){return{kind:`truth`,pts:1,expr:t,q:`Für welche Werte von a ist der Ausdruck  ${t}  wahr (true)?`,src:`Folie 138 / 158`}}var Wc=[Fc[0],Ic[0],Lc[0],Rc[0],Ic[1],{kind:`choice`,pts:1,q:`Welches der folgenden Wörter ist KEIN C-Schlüsselwort?`,options:[`break`,`union`,`character`,`goto`,`long`],correct:2,why:`„character“ ist kein Schlüsselwort – der Typ heißt char.`,src:`Folie 102`},Uc(0,`((a != 0) || (a == 0))`)],Gc=String.raw,Kc=[{id:`summe-normieren`,title:`Normierung auf die Summe`,code:Gc`#include <stdio.h>
#define N 4

void normiere(const double *a, double *b, int n)   @@f1
{
    double summe = 0.0;
    int i;

    for (i = 0; i < n; i++) {           @@s1
        *(b + i) = a[i];
        summe += *(a + i);
        printf("%.1f ", summe);
    }                                   @@s2

    if (summe == 0.0) return;

    for (i = 0; ; i++) {                @@l1
        if (i == n) break;
        *b++ /= summe;
    }                                   @@l2
    printf("\nSumme: %.2f\n", summe);
}                                       @@f2

int main(void)
{
    double A[N] = {2.0, 1.0, 4.0, 3.0}, B[N];
    int i;

    A[1] = A[3];
    normiere(A, B, N);                  @@call
    for (i = 0; i < N; i++) {           @@o1
        printf("b[%d] = %.3f\n", i, B[i]);
    }                                   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`a wird elementweise nach b kopiert und die Summe aller Elemente von a gebildet. Nach jedem Element wird die bisherige Zwischensumme ausgegeben.`,keys:[[`kopier`,`copy`,`b + i) = a`,`übertragen`],[`summe`,`sum`,`addier`]]},{kind:`text`,pts:2,q:`Welche Art von Skalierung führt die Funktion normiere() durch?`,model:`Normierung auf die Summe 1: jedes Element wird durch die Summe aller Elemente geteilt, danach ergeben die Elemente von b zusammen 1 (Anteile / relative Häufigkeiten).`,keys:[[`summe`,`sum`],[`geteilt`,`teil`,`divid`,`/`],[`1`,`eins`,`anteil`]]},{kind:`text`,pts:2,q:`Erklären Sie ausführlich, was in den Zeilen {l1} bis {l2} passiert.`,model:`Eine for-Schleife ohne Bedingung (Endlosschleife), die mit break verlassen wird, sobald i == n ist. *b++ /= summe teilt das Element, auf das b gerade zeigt, durch summe; danach (Postinkrement) zeigt der Zeiger b auf das nächste Element. Nur die lokale Kopie b wird verschoben.`,keys:[[`break`,`abbruch`,`verlass`],[`teil`,`divid`,`/=`],[`nächste`,`naechste`,`next`,`weiter`,`inkrement`,`erhöh`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`max-normieren`,title:`Normierung auf das Maximum`,code:Gc`#include <stdio.h>
#include <math.h>
#define N 5

void skaliere(const double *a, double *b, int n)   @@f1
{
    const double *p = a;
    double max = 0.0;
    int i;

    for (i = 0; i < n; i++, p++) {      @@s1
        if (fabs(*p) > max)
            max = fabs(*p);
    }                                   @@s2
    printf("max = %.1f\n", max);

    for (i = 0; i < n; ++i)             @@l1
        *(b + i) = *(a + i) / max;      @@l2
}                                       @@f2

int main(void)
{
    double A[N] = {1.0, -4.0, 2.0, 0.6, 3.0}, B[N];
    int i;

    A[4] = -A[1] * 2.0;
    skaliere(A, B, N);                  @@call
    for (i = 0; i < N; i++)             @@o1
        printf("%.3f ", B[i]);          @@o2
    printf("\n");
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`Der größte Betrag aller Elemente von a (Maximum von |a[i]|). Der Zeiger p läuft dabei mit p++ von Element zu Element.`,keys:[[`max`,`größt`,`groesst`,`largest`],[`betrag`,`fabs`,`absolut`]]},{kind:`text`,pts:2,q:`Welche Art von Skalierung führt die Funktion skaliere() durch?`,model:`Normierung auf das Betragsmaximum: alle Elemente werden durch den größten Betrag geteilt, das Ergebnis liegt zwischen −1 und 1 (Maximum-Norm).`,keys:[[`max`,`größt`,`groesst`],[`teil`,`divid`,`/`],[`-1`,`−1`,`zwischen`,`1`]]},{kind:`text`,pts:2,q:`Erklären Sie ausführlich, was in den Zeilen {l1} bis {l2} passiert.`,model:`Für i = 0 … n−1 wird das i-te Element von a gelesen (*(a + i) = a[i]), durch max geteilt und in das i-te Element von b geschrieben (*(b + i) = b[i]). Die Zeiger a und b selbst werden nicht verändert.`,keys:[[`*(a + i)`,`a[i]`,`i-te`,`element`],[`teil`,`divid`,`/`],[`b[i]`,`*(b + i)`,`schreib`,`speicher`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`umkehren`,title:`Feld umkehren mit zwei Zeigern`,code:Gc`#include <stdio.h>
#define N 6

void umkehren(int *anfang, int n)       @@f1
{
    int *ende = anfang + n - 1;         @@e1
    int hilf, schritte = 0;

    while (anfang < ende) {             @@s1
        hilf = *anfang;
        *anfang = *ende;
        *ende = hilf;
        anfang++;
        ende--;
        schritte++;
    }                                   @@s2
    printf("Tauschvorgaenge: %d\n", schritte);
}                                       @@f2

int main(void)
{
    int a[N] = {3, 8, 1, 9, 4, 7};
    int i;

    a[2] = a[0] + a[5];
    umkehren(a + 1, N - 1);             @@call
    for (i = 0; i < N; i++)             @@o1
        printf("a[%d] = %d\n", i, a[i]); @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Worauf zeigt der Zeiger ende nach Zeile {e1}?`,model:`Auf das letzte Element des übergebenen Bereichs: anfang + n − 1, also n − 1 Elemente (je sizeof(int) Bytes) hinter anfang. Beim Aufruf mit a + 1 und N − 1 = 5 ist das a[5].`,keys:[[`letzte`,`last`,`ende`],[`n - 1`,`n−1`,`n-1`,`a[5]`]]},{kind:`text`,pts:2,q:`Was macht die Funktion umkehren()?`,model:`Sie kehrt die Reihenfolge der n Elemente ab anfang um (spiegelt den Bereich), indem sie von außen nach innen jeweils das erste und letzte Element vertauscht.`,keys:[[`umkehr`,`umgedreht`,`spiegel`,`revers`,`reihenfolge`],[`tausch`,`swap`,`vertausch`]]},{kind:`text`,pts:2,q:`Erklären Sie ausführlich, was in den Zeilen {s1} bis {s2} passiert.`,model:`Solange anfang vor ende liegt (Adressvergleich), werden die beiden Elemente, auf die die Zeiger zeigen, über die Hilfsvariable hilf vertauscht. Danach rückt anfang ein Element nach rechts, ende ein Element nach links; die Tauschvorgänge werden gezählt.`,keys:[[`solange`,`while`,`anfang < ende`],[`tausch`,`hilf`,`swap`],[`anfang++`,`rechts`,`weiter`,`ende--`,`links`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`kumulieren`,title:`Kumulierte Summe`,code:Gc`#include <stdio.h>
#define N 5

int kumuliere(const int *a, int *b, int n)   @@f1
{
    int i;

    *b = *a;                            @@k1
    for (i = 1; i < n; ++i) {           @@s1
        *(b + i) = *(b + i - 1) + a[i];
        printf("%d ", *(b + i));
    }                                   @@s2
    printf("\n");
    return *(b + n - 1);                @@ret
}                                       @@f2

int main(void)
{
    int A[N] = {4, 2, 7, 1, 5}, B[N];
    int gesamt, i;

    A[3] = A[1] * A[1];
    gesamt = kumuliere(A, B, N);        @@call
    printf("gesamt = %d\n", gesamt);    @@o1
    for (i = 0; i < N; i++)
        printf("%d ", B[i] - A[i]);     @@o2
    printf("\n");
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`Die laufende (kumulierte) Summe: b[i] = b[i−1] + a[i], also die Summe a[0] + … + a[i]. Jede neue Teilsumme wird ausgegeben.`,keys:[[`kumul`,`laufend`,`teilsumme`,`zwischensumme`,`prefix`,`aufsumm`],[`b[i-1]`,`b + i - 1`,`vorherig`,`vorig`]]},{kind:`text`,pts:2,q:`Was gibt die Funktion in Zeile {ret} zurück und warum ist Zeile {k1} nötig?`,model:`Zurückgegeben wird das letzte Element von b, also die Summe aller Elemente von a. Zeile {k1} setzt b[0] = a[0] als Startwert, weil die Schleife erst bei i = 1 beginnt und immer auf b[i−1] zugreift.`,keys:[[`letzte`,`summe aller`,`gesamtsumme`,`b[n-1]`,`b + n - 1`],[`start`,`b[0]`,`anfangswert`,`i = 1`,`i=1`]]},{kind:`text`,pts:2,q:`Warum darf a als const int * übergeben werden, b aber nicht?`,model:`Die Funktion liest a nur (const verhindert versehentliches Schreiben über den Zeiger), in b schreibt sie dagegen die Ergebnisse. Ein const-Zeiger würde *(b + i) = … verbieten.`,keys:[[`lies`,`lesen`,`nur`,`read`],[`schreib`,`änder`,`aender`,`write`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`minmax`,title:`Minimum und Maximum über Zeigerparameter`,code:Gc`#include <stdio.h>
#define N 6

void minmax(const int *a, int n, int *min, int *max)   @@f1
{
    const int *p;

    *min = *max = a[0];                 @@k1
    for (p = a + 1; p < a + n; p++) {   @@s1
        if (*p < *min) *min = *p;
        if (*p > *max) *max = *p;
    }                                   @@s2
    printf("Spanne: %d\n", *max - *min);
}                                       @@f2

int main(void)
{
    int werte[N] = {12, -3, 25, 7, -8, 19};
    int klein = 0, gross = 0;

    werte[5] = werte[2] + 1;
    minmax(werte, N, &klein, &gross);   @@call
    printf("klein = %d, gross = %d\n", klein, gross);   @@o1
    minmax(werte + 2, 3, &gross, &klein);
    printf("klein = %d, gross = %d\n", klein, gross);   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Warum werden min und max als Zeiger (int *) übergeben?`,model:`Eine Funktion kann nur einen Wert mit return zurückgeben und erhält Kopien der Argumente (call by value). Über die Adressen &klein und &gross kann sie zwei Ergebnisse direkt in die Variablen von main schreiben (call by reference).`,keys:[[`adresse`,`zeiger`,`pointer`,`&`],[`zwei`,`mehrere`,`beide`,`return`],[`main`,`aufrufer`,`aufrufend`,`call by reference`,`verändern`,`veraendern`]]},{kind:`text`,pts:2,q:`Was passiert in den Zeilen {s1} bis {s2}?`,model:`Der Zeiger p läuft vom zweiten Element (a + 1) bis vor das Ende des Felds (a + n). Ist das Element, auf das p zeigt, kleiner als das bisherige Minimum bzw. größer als das bisherige Maximum, wird es über *min bzw. *max in die Variable des Aufrufers geschrieben.`,keys:[[`p++`,`läuft`,`laeuft`,`durchl`,`jedes element`],[`kleiner`,`minimum`,`<`],[`größer`,`groesser`,`maximum`,`>`]]},{kind:`text`,pts:2,q:`Was bewirkt Zeile {k1}?`,model:`*min = *max = a[0]: Die Zuweisung wird von rechts nach links ausgewertet – a[0] wird zuerst in *max und dann in *min geschrieben. Das erste Element ist der Startwert für Minimum und Maximum.`,keys:[[`a[0]`,`erste`],[`start`,`anfangs`,`beide`,`rechts nach links`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die die Zeilen {o1} bis {o2} erzeugen (einschließlich des zweiten Funktionsaufrufs)?`,from:`o1`,to:`o2`}]},{id:`mittelwert`,title:`Gleitender Mittelwert`,code:Gc`#include <stdio.h>
#define N 6

int glaette(const double *x, double *y, int n)   @@f1
{
    int i;
    double *start = y;

    for (i = 0; i < n - 1; i++) {       @@s1
        *y = (x[i] + *(x + i + 1)) / 2.0;
        y++;
    }                                   @@s2
    printf("%d Werte\n", (int)(y - start));   @@d
    return n - 1;
}                                       @@f2

int main(void)
{
    double mess[N] = {2.0, 4.0, 3.0, 9.0, 5.0, 1.0}, glatt[N];
    int m, i;

    mess[0] = mess[3] - mess[4];
    m = glaette(mess, glatt, N);        @@call
    for (i = 0; i < m; i++)             @@o1
        printf("%.2f\n", glatt[i]);     @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`Der Mittelwert von je zwei benachbarten Messwerten (gleitender Mittelwert mit Fensterbreite 2). Er wird in das Element geschrieben, auf das y zeigt; danach rückt y ein Element weiter.`,keys:[[`mittel`,`durchschnitt`,`average`],[`benachbart`,`nachbar`,`zwei`,`x[i]`,`i + 1`]]},{kind:`text`,pts:2,q:`Was gibt die Zeile {d} aus und warum?`,model:`y − start ist die Differenz zweier Zeiger in dasselbe Feld: die Anzahl der Elemente (nicht Bytes!) zwischen ihnen. y wurde n − 1 mal erhöht, also wird n − 1 = 5 ausgegeben.`,keys:[[`differenz`,`abstand`,`y - start`,`subtrak`],[`element`,`anzahl`],[`5`,`n - 1`,`n-1`]]},{kind:`text`,pts:2,q:`Warum liefert das geglättete Feld nur n − 1 Werte?`,model:`Aus n Werten lassen sich nur n − 1 Paare benachbarter Werte bilden; das letzte Element hat keinen rechten Nachbarn (x[n] existiert nicht).`,keys:[[`paar`,`nachbar`,`benachbart`],[`letzte`,`x[n]`,`kein`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`skalarprodukt`,title:`Skalarprodukt und Betrag`,code:Gc`#include <stdio.h>
#include <math.h>
#define N 3

double skalar(const double *u, const double *v, int n)   @@f1
{
    double s = 0.0;

    while (n-- > 0)                     @@s1
        s += *u++ * *v++;               @@s2
    printf("s = %.2f\n", s);
    return s;
}                                       @@f2

int main(void)
{
    double a[N] = {1.0, 2.0, 2.0};
    double b[N] = {3.0, 0.0, 4.0};
    double laenge_a, laenge_b, sp;

    b[1] = a[2] - a[0];
    sp = skalar(a, b, N);               @@call
    laenge_a = sqrt(skalar(a, a, N));   @@o1
    laenge_b = sqrt(skalar(b, b, N));
    printf("|a| = %.3f, |b| = %.3f\n", laenge_a, laenge_b);
    printf("cos = %.4f\n", sp / (laenge_a * laenge_b));   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`Das Skalarprodukt Σ u[i]·v[i]: in jedem Durchlauf wird das Produkt der Elemente, auf die u und v zeigen, zu s addiert.`,keys:[[`skalar`,`produkt`,`dot`,`u[i]·v[i]`,`u[i]*v[i]`],[`summ`,`addier`,`+=`]]},{kind:`text`,pts:2,q:`Erklären Sie den Ausdruck *u++ * *v++ und die Bedingung n-- > 0.`,model:`*u++: erst wird der Wert an der Stelle u gelesen, danach zeigt u auf das nächste Element (Postinkrement hat Vorrang vor *, wirkt aber erst nach dem Lesen). Die beiden Werte werden multipliziert. n-- > 0 vergleicht den alten Wert von n mit 0 und verringert n danach – die Schleife läuft genau n-mal.`,keys:[[`lies`,`lesen`,`wert`,`inhalt`],[`nächste`,`naechste`,`danach`,`weiter`,`post`],[`n-mal`,`n mal`,`verringer`,`dekrement`,`n--`]]},{kind:`text`,pts:2,q:`Warum ändern sich die Felder a und b in main nicht, obwohl u++ und v++ ausgeführt werden?`,model:`u und v sind lokale Kopien der Adressen (call by value). Nur diese Kopien werden verschoben; die Feldnamen a und b in main zeigen weiter auf den Anfang. Die Werte werden nur gelesen (const).`,keys:[[`kopie`,`lokal`,`call by value`],[`nur gelesen`,`lesen`,`const`,`anfang`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die gesamte Bildschirmausgabe der Zeilen {o1} bis {o2} (einschließlich der Ausgaben aus skalar())?`,from:`o1`,to:`o2`}]},{id:`horner`,title:`Horner-Schema`,code:Gc`#include <stdio.h>
#define GRAD 3

double horner(const double *k, int grad, double x)   @@f1
{
    double y = *k;
    int i;

    for (i = 1; i <= grad; i++)         @@s1
        y = y * x + *(k + i);           @@s2
    return y;
}                                       @@f2

int main(void)
{
    /* Koeffizienten, hoechste Potenz zuerst */
    double koeff[GRAD + 1] = {2.0, -3.0, 0.0, 5.0};
    double x;

    koeff[2] = koeff[0] - koeff[1];     @@k2
    for (x = -1.0; x <= 2.0; x += 1.0)  @@o1
        printf("p(%.0f) = %.1f\n", x, horner(koeff, GRAD, x));   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Welches Polynom p(x) wird nach Zeile {k2} ausgewertet?`,model:`Nach koeff[2] = 2 − (−3) = 5 sind die Koeffizienten {2, −3, 5, 5}: p(x) = 2x³ − 3x² + 5x + 5.`,keys:[[`2x³`,`2x^3`,`2*x*x*x`,`2 x^3`],[`5x`,`5*x`,`+ 5x`]]},{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`Der Wert des Polynoms an der Stelle x nach dem Horner-Schema: das bisherige Ergebnis wird mit x multipliziert und der nächste Koeffizient addiert – ((a₃x + a₂)x + a₁)x + a₀, ohne Potenzen.`,keys:[[`horner`,`polynom`],[`multipl`,`* x`,`mal x`],[`koeffizient`,`addier`,`k + i`]]},{kind:`text`,pts:2,q:`Was bedeutet *(k + i) und warum steht in der Parameterliste const?`,model:`*(k + i) ist dasselbe wie k[i]: das Element i Positionen hinter dem Anfang (Adresse + i·sizeof(double)). const sagt, dass die Funktion die Koeffizienten nur liest und nicht verändern darf.`,keys:[[`k[i]`,`i-te`,`element`],[`nur lesen`,`nicht verändern`,`nicht veraendern`,`lies`,`schreibgesch`]]},{kind:`probe`,pts:2,q:`Welchen Wert liefert der Aufruf horner(koeff, GRAD, 2.0)? (Die Zahl mit einer Nachkommastelle.)`,after:`k2`,print:`printf("%.1f\\n", horner(koeff, GRAD, 2.0));`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`rotieren`,title:`Feld nach links rotieren`,code:Gc`#include <stdio.h>
#define N 5

void rotiere(int *a, int n, int mal)    @@f1
{
    int erstes, *p;

    while (mal > 0) {                   @@s1
        erstes = *a;
        for (p = a; p < a + n - 1; p++)
            *p = *(p + 1);
        *p = erstes;
        mal--;
    }                                   @@s2
    printf("p zeigt auf Index %d\n", (int)(p - a));   @@d
}                                       @@f2

int main(void)
{
    int z[N] = {1, 2, 3, 4, 5};
    int i;

    z[0] = z[4] * 2;
    rotiere(z, N, 2);                   @@call
    for (i = 0; i < N; i++)             @@o1
        printf("%d ", z[i]);            @@o2
    printf("\n");
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was macht die Funktion rotiere()?`,model:`Sie verschiebt alle Elemente mal-mal um eine Position nach links (zyklisch): das erste Element wird gemerkt, alle anderen rücken nach vorn, das gemerkte kommt ans Ende.`,keys:[[`links`,`nach vorn`,`verschieb`],[`erste`,`ende`,`zyklisch`,`rotat`,`rotier`]]},{kind:`text`,pts:2,q:`Erklären Sie ausführlich, was in den Zeilen {s1} bis {s2} bei einem Durchlauf passiert.`,model:`erstes = *a merkt a[0]. Der Zeiger p läuft von a bis a + n − 2 und kopiert jeweils das rechte Nachbarelement *(p + 1) nach *p. Nach der Schleife zeigt p auf das letzte Element; dort wird erstes hineingeschrieben. mal wird um 1 verringert.`,keys:[[`merk`,`erstes = *a`,`a[0]`,`speicher`],[`*(p + 1)`,`nachbar`,`rechts`,`kopier`],[`letzte`,`ende`]]},{kind:`text`,pts:2,q:`Was gibt Zeile {d} aus und warum?`,model:`p − a = 4: Nach der inneren Schleife zeigt p auf das letzte Element a + n − 1 = a + 4; die Differenz zweier Zeiger zählt Elemente.`,keys:[[`4`,`vier`],[`letzte`,`a + n - 1`,`differenz`,`element`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`ableitung`,title:`Numerische Ableitung`,code:Gc`#include <stdio.h>
#define N 5

void ableitung(const double *f, double *df, int n, double h)   @@f1
{
    const double *ende = f + n - 1;

    while (f < ende) {                  @@s1
        *df = (*(f + 1) - *f) / h;
        printf("%.1f ", *df);
        f++;
        df++;
    }                                   @@s2
    printf("\n");
}                                       @@f2

int main(void)
{
    double h = 0.5;
    double y[N], dy[N - 1];
    double x;
    int i;

    for (i = 0; i < N; i++) {           @@w1
        x = i * h;
        y[i] = x * x;
    }                                   @@w2
    ableitung(y, dy, N, h);             @@call
    for (i = 0; i < N - 1; i++)         @@o1
        printf("dy[%d] = %.2f\n", i, dy[i]);   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Welche Werte stehen nach den Zeilen {w1} bis {w2} im Feld y?`,model:`y[i] = (i·0,5)²: die Funktion x² an den Stellen 0; 0,5; 1; 1,5; 2 – also 0; 0,25; 1; 2,25; 4.`,keys:[[`0.25`,`0,25`],[`2.25`,`2,25`],[`4`]]},{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`Der Vorwärts-Differenzenquotient (f[i+1] − f[i]) / h – eine Näherung der Ableitung zwischen zwei Stützstellen. Danach rücken beide Zeiger f und df ein Element weiter.`,keys:[[`differenzenquotient`,`ableitung`,`steigung`,`derivat`],[`f + 1`,`f[i+1]`,`nächst`,`naechst`,`nachbar`],[`/ h`,`geteilt durch h`,`durch h`]]},{kind:`text`,pts:2,q:`Warum läuft die Schleife nur, solange f < ende gilt?`,model:`ende zeigt auf das letzte Element. Für jeden Quotienten braucht man das Element danach (*(f + 1)); beim letzten Element gäbe es keins mehr, man würde hinter das Feld lesen.`,keys:[[`letzte`,`ende`],[`f + 1`,`danach`,`nachbar`,`hinter`,`außerhalb`,`ausserhalb`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`ueber-mittel`,title:`Werte über dem Mittelwert`,code:Gc`#include <stdio.h>
#define N 7

int ueber_mittel(const int *a, int n, int *treffer)   @@f1
{
    const int *p;
    int summe = 0, anzahl = 0;
    double mittel;

    for (p = a; p != a + n; p++)        @@s1
        summe += *p;                    @@s2
    mittel = (double) summe / n;        @@m
    printf("Mittelwert: %.2f\n", mittel);

    for (p = a; p != a + n; p++)        @@l1
        if (*p > mittel)
            treffer[anzahl++] = *p;     @@l2
    return anzahl;
}                                       @@f2

int main(void)
{
    int daten[N] = {4, 9, 1, 7, 3, 8, 2};
    int gross[N];
    int k, i;

    daten[2] = daten[1] + daten[6];
    k = ueber_mittel(daten, N, gross);  @@call
    printf("%d Werte:", k);             @@o1
    for (i = 0; i < k; i++)
        printf(" %d", gross[i]);        @@o2
    printf("\n");
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Warum steht in Zeile {m} der cast (double)?`,model:`summe und n sind int; ohne cast wäre summe / n eine Ganzzahldivision, die Nachkommastellen würden abgeschnitten. Mit (double) wird summe vorher in eine Gleitkommazahl umgewandelt.`,keys:[[`ganzzahl`,`integer`,`int`],[`abgeschnitten`,`nachkomma`,`rest`,`gleitkomma`,`double`]]},{kind:`text`,pts:2,q:`Was passiert in den Zeilen {l1} bis {l2}?`,model:`p läuft durch alle Elemente. Ist ein Element größer als der Mittelwert, wird es in treffer[anzahl] gespeichert und anzahl danach (Postinkrement) um 1 erhöht. So werden alle überdurchschnittlichen Werte der Reihe nach gesammelt und gezählt.`,keys:[[`größer`,`groesser`,`> mittel`,`über`,`ueber`],[`treffer`,`speicher`,`kopier`,`sammel`],[`anzahl++`,`zähl`,`zaehl`,`erhöh`]]},{kind:`text`,pts:2,q:`Was gibt die Funktion zurück und wie kommen die Treffer zu main?`,model:`return liefert die Anzahl der Werte über dem Mittelwert. Die Werte selbst werden über den Zeiger treffer direkt in das Feld gross von main geschrieben (ein Feldname wird als Adresse übergeben).`,keys:[[`anzahl`,`zahl der`],[`zeiger`,`adresse`,`gross`,`feld`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},{id:`vokale`,title:`Zeichen in einer Zeichenkette zählen`,code:Gc`#include <stdio.h>

int zaehle(const char *s, int *gross)   @@f1
{
    int vokale = 0;

    *gross = 0;
    while (*s != '\0') {                @@s1
        if (*s >= 'A' && *s <= 'Z')
            (*gross)++;
        switch (*s) {
            case 'a': case 'e': case 'i': case 'o': case 'u':
            case 'A': case 'E': case 'I': case 'O': case 'U':
                vokale++;
        }
        s++;
    }                                   @@s2
    return vokale;
}                                       @@f2

int main(void)
{
    char text[] = "Hochschule Duesseldorf EI";
    int v, g;

    text[0] = 'h';
    v = zaehle(text, &g);               @@call
    printf("Vokale: %d, Grossbuchstaben: %d\n", v, g);   @@o1
    v = zaehle(text + 11, &g);
    printf("Vokale: %d, Grossbuchstaben: %d\n", v, g);   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} gemacht?`,model:`Der Zeiger s läuft Zeichen für Zeichen durch die Zeichenkette bis zum Endezeichen '\\0'. Großbuchstaben (A…Z) werden über *gross gezählt, Vokale (groß oder klein) in vokale.`,keys:[[`'\\0'`,`\\0`,`ende`,`endezeichen`,`nullzeichen`],[`groß`,`gross`,`a…z`,`'a'`],[`vokal`]]},{kind:`text`,pts:2,q:`Warum steht (*gross)++ in Klammern? Was würde *gross++ tun?`,model:`(*gross)++ erhöht den Wert, auf den gross zeigt (die Variable g in main). *gross++ würde wegen der Rangfolge (++ vor *) den Zeiger gross selbst weiterschieben und nur den alten Wert lesen – g würde nicht gezählt.`,keys:[[`wert`,`inhalt`,`variable`],[`zeiger`,`adresse`,`verschieb`,`weiter`],[`rangfolge`,`vorrang`,`priorität`,`prioritaet`,`klammer`]]},{kind:`text`,pts:2,q:`Was passiert im switch, wenn *s ein Vokal ist, und warum fehlt das break?`,model:`Alle Vokal-case-Marken stehen untereinander; ohne break fällt die Ausführung von der passenden Marke bis zu vokale++ durch (fall-through). So genügt eine Anweisung für alle zehn Fälle; nach vokale++ endet der switch sowieso.`,keys:[[`fall`,`durchfall`,`durchlauf`,`weiter`],[`vokale++`,`zähl`,`zaehl`,`eine anweisung`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe von Zeile {o1}?`,from:`o1`,to:`o1`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe von Zeile {o2}? (text + 11 zeigt auf das 12. Zeichen.)`,from:`o2`,to:`o2`}]},{id:`string-umkehren`,title:`Zeichenkette umkehren`,code:Gc`#include <stdio.h>
#include <string.h>

void spiegle(char *s)                   @@f1
{
    char *a = s;
    char *e = s + strlen(s) - 1;        @@e1
    char c;

    while (a < e) {                     @@s1
        c = *a;
        *a++ = *e;
        *e-- = c;
    }                                   @@s2
    printf("[%s]\n", s);
}                                       @@f2

int main(void)
{
    char wort[] = "Zeiger";
    char satz[20] = "abc";

    wort[0] = 'z';
    spiegle(wort);                      @@call
    spiegle(satz);                      @@o1
    printf("%s %s %c\n", wort, satz, *(wort + 2));   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Worauf zeigt e nach Zeile {e1}? Warum − 1?`,model:`Auf das letzte sichtbare Zeichen der Zeichenkette. strlen(s) zählt die Zeichen ohne '\\0'; s + strlen(s) zeigt auf das Endezeichen '\\0', das an seiner Stelle bleiben muss – deshalb − 1.`,keys:[[`letzte`,`last`],[`\\0`,`endezeichen`,`nullzeichen`,`strlen`]]},{kind:`text`,pts:2,q:`Erklären Sie *a++ = *e; und *e-- = c;`,model:`*a++ = *e: das Zeichen bei e wird an die Stelle a geschrieben, danach rückt a um ein Zeichen nach rechts. *e-- = c: das gemerkte Zeichen c wird an die Stelle e geschrieben, danach rückt e um ein Zeichen nach links. Zusammen mit c = *a ein Tausch.`,keys:[[`schreib`,`kopier`,`an die stelle`,`zuweis`],[`rechts`,`a++`,`danach`,`weiter`],[`links`,`e--`,`tausch`]]},{kind:`text`,pts:2,q:`Warum ist das Ergebnis dasselbe, wenn man wort statt mit [] mit char *wort = "Zeiger"; definieren würde? (Achtung – stimmt das?)`,model:`Es stimmt NICHT: char *wort = "Zeiger" zeigt auf eine Zeichenkettenkonstante, die nicht verändert werden darf (undefiniertes Verhalten, oft Absturz). char wort[] = "Zeiger" legt dagegen ein eigenes, veränderbares Feld an.`,keys:[[`nicht`,`falsch`,`stimmt nicht`],[`konstant`,`literal`,`schreibgesch`,`nicht verändert`,`nicht veraendert`,`absturz`,`undefin`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe der Zeilen {o1} bis {o2} (einschließlich der Ausgabe aus spiegle)?`,from:`o1`,to:`o2`}]},{id:`matrix`,title:`Zeilensummen einer Matrix über einen Zeiger`,code:Gc`#include <stdio.h>
#define Z 3
#define S 4

void zeilensummen(const int *m, int *summe)   @@f1
{
    int i, j;

    for (i = 0; i < Z; i++) {           @@s1
        summe[i] = 0;
        for (j = 0; j < S; j++)
            summe[i] += *(m + i * S + j);
    }                                   @@s2
}                                       @@f2

int main(void)
{
    int mat[Z][S] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
    int sum[Z];
    int *p = &mat[0][0];
    int i;

    *(p + 5) = 0;                       @@w
    mat[2][0] = mat[0][3] * 2;
    zeilensummen(&mat[0][0], sum);      @@call
    for (i = 0; i < Z; i++)             @@o1
        printf("Zeile %d: %d\n", i, sum[i]);   @@o1b
    printf("%d %d\n", *(p + S), p[2 * S + 3]);   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Welches Element von mat wird in Zeile {w} verändert? Begründen Sie.`,model:`mat[1][1]: Ein 2D-Feld liegt zeilenweise im Speicher. p + 5 ist das sechste int ab mat[0][0]; nach den 4 Elementen der Zeile 0 ist das Element 1 der Zeile 1 (Index 1·4 + 1 = 5).`,keys:[[`mat[1][1]`,`[1][1]`,`zeile 1`],[`zeilenweise`,`hintereinander`,`1·4 + 1`,`1*4+1`,`i * s + j`]]},{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`Für jede Zeile i die Summe ihrer S Elemente. Das Element mat[i][j] wird über den Zeiger als *(m + i·S + j) angesprochen, weil die Zeilen direkt hintereinander liegen.`,keys:[[`zeilensumme`,`summe jeder zeile`,`summe der zeile`,`pro zeile`],[`i * s + j`,`i*s+j`,`zeilenweise`,`mat[i][j]`]]},{kind:`text`,pts:2,q:`Welchen Wert besitzen mat[0][2] und mat[2][3] nach der Initialisierung (vor den Änderungen)?`,model:`mat[0][2] = 3 (Zeile 0, Spalte 2) und mat[2][3] = 12 (Zeile 2, Spalte 3).`,keys:[[`3`],[`12`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe der Schleife ab Zeile {o1} (drei Zeilen)?`,from:`o1`,to:`o1b`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe von Zeile {o2}?`,from:`o2`,to:`o2`}]},{id:`bubblesort`,title:`Sortieren mit Zeigern (Bubblesort)`,code:Gc`#include <stdio.h>
#define N 5

void sortiere(int *a, int n)            @@f1
{
    int *p, hilf, getauscht, runde = 0;

    do {                                @@s1
        getauscht = 0;
        for (p = a; p < a + n - 1; p++) {
            if (*p > *(p + 1)) {
                hilf = *p;
                *p = *(p + 1);
                *(p + 1) = hilf;
                getauscht = 1;
            }
        }
        runde++;
        printf("Runde %d: %d %d %d %d %d\n", runde, a[0], a[1], a[2], a[3], a[4]);
    } while (getauscht);                @@s2
}                                       @@f2

int main(void)
{
    int z[N] = {5, 1, 4, 2, 8};

    z[4] = z[0] - z[1];
    sortiere(z, N);                     @@call
    printf("kleinstes: %d, groesstes: %d\n", *z, *(z + N - 1));   @@o1
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Welches Verfahren wird in sortiere() verwendet? Beschreiben Sie es.`,model:`Bubblesort: benachbarte Elemente werden verglichen und vertauscht, wenn das linke größer ist. Nach jeder Runde steht das größte noch unsortierte Element am Ende. Es wird wiederholt, bis in einer Runde nichts mehr getauscht wurde.`,keys:[[`bubble`,`blasen`,`austausch`],[`benachbart`,`nachbar`,`p + 1`],[`tausch`,`vertausch`]]},{kind:`text`,pts:2,q:`Welche Aufgabe hat die Variable getauscht und warum ist die Schleife fußgesteuert?`,model:`getauscht merkt sich, ob in der Runde mindestens ein Tausch stattfand; ist sie 0, ist das Feld sortiert und die Schleife endet. do-while (fußgesteuert), weil mindestens eine Runde durchlaufen werden muss, bevor man weiß, ob schon sortiert ist.`,keys:[[`sortiert`,`kein tausch`,`nichts getauscht`,`fertig`],[`mindestens`,`einmal`,`do`,`fußgesteuert`,`fussgesteuert`]]},{kind:`text`,pts:2,q:`Welche Werte stehen vor dem Aufruf in Zeile {call} im Feld z?`,model:`z[4] = 5 − 1 = 4, also {5, 1, 4, 2, 4}.`,keys:[[`5, 1, 4, 2, 4`,`5 1 4 2 4`,`5,1,4,2,4`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe von Zeile {o1}?`,from:`o1`,to:`o1`}]},{id:`zeiger-zeiger`,title:`Zeiger auf Zeiger`,code:Gc`#include <stdio.h>

void waehle(int **ziel, int *a, int *b) @@f1
{
    if (*a >= *b)
        *ziel = a;
    else
        *ziel = b;
    **ziel += 10;                       @@z
}                                       @@f2

int main(void)
{
    int x = 7, y = 12;
    int *p = &x;
    int **pp = &p;                      @@pp

    **pp = 9;                           @@w
    waehle(&p, &x, &y);                 @@call
    printf("x = %d, y = %d, *p = %d\n", x, y, *p);   @@o1
    waehle(pp, &y, &x);
    *p = *p - 1;
    printf("x = %d, y = %d, *p = %d\n", x, y, *p);   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was ist pp nach Zeile {pp} und was bewirkt Zeile {w}?`,model:`pp ist ein Zeiger auf einen Zeiger (int **): er enthält die Adresse von p. **pp: erst zu p gehen (*pp = p), dann dahin, wohin p zeigt (x). Zeile {w} setzt also x auf 9.`,keys:[[`zeiger auf`,`adresse von p`,`int **`,`doppelzeiger`],[`x`,`9`]]},{kind:`text`,pts:2,q:`Warum bekommt waehle() die Adresse von p (int **) und nicht p selbst?`,model:`Die Funktion soll den Zeiger p in main verändern (ihn auf a oder b zeigen lassen). Mit einer Kopie von p (int *) würde nur die Kopie umgebogen. Wer eine Variable ändern will, braucht ihre Adresse – hier die Adresse eines Zeigers.`,keys:[[`veränder`,`veraender`,`ändern`,`aendern`,`umbieg`,`zeigen lassen`],[`kopie`,`call by value`,`adresse`]]},{kind:`text`,pts:2,q:`Was bewirkt Zeile {z}?`,model:`*ziel ist jetzt der Zeiger auf die größere der beiden Variablen; **ziel ist diese Variable selbst. Sie wird um 10 erhöht.`,keys:[[`größer`,`groesser`,`max`],[`10`,`erhöht`,`erhoeht`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe von Zeile {o1}?`,from:`o1`,to:`o1`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe von Zeile {o2}?`,from:`o2`,to:`o2`}]},{id:`malloc-quadrate`,title:`Dynamisches Feld mit malloc`,code:Gc`#include <stdio.h>
#include <stdlib.h>

int *quadrate(int n)                    @@f1
{
    int *feld, i;

    feld = (int *) malloc(n * sizeof(int));   @@m
    if (feld == NULL)
        return NULL;
    for (i = 0; i < n; i++)             @@s1
        *(feld + i) = (i + 1) * (i + 1); @@s2
    return feld;
}                                       @@f2

int main(void)
{
    int *q, *p, summe = 0;
    int n = 5;

    q = quadrate(n);                    @@call
    if (q == NULL) return 1;
    for (p = q; p < q + n; p++) {       @@o1
        summe += *p;
        printf("%d ", *p);
    }
    printf("\nSumme: %d, q[3] - q[1] = %d\n", summe, q[3] - q[1]);   @@o2
    free(q);                            @@fr
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was bewirkt Zeile {m}? Wie viele Bytes werden reserviert?`,model:`malloc reserviert auf dem Heap einen zusammenhängenden Speicherbereich für n int-Werte: n·sizeof(int) = 5·4 = 20 Bytes. Es liefert einen void-Zeiger auf den Anfang (oder NULL), der mit (int *) umgewandelt wird. Der Inhalt ist nicht initialisiert.`,keys:[[`heap`,`reserv`,`allokier`,`speicher`],[`20`],[`null`,`void`,`anfang`]]},{kind:`text`,pts:2,q:`Warum darf quadrate() die Adresse feld zurückgeben, obwohl feld eine lokale Variable ist?`,model:`Die lokale Zeigervariable feld verschwindet zwar am Funktionsende, aber zurückgegeben wird nur ihr Inhalt – die Adresse des Heap-Bereichs. Dieser Bereich lebt weiter, bis free() aufgerufen wird. (Die Adresse eines lokalen Felds dürfte man nicht zurückgeben.)`,keys:[[`heap`],[`free`,`bis`,`lebt`,`bleibt`],[`inhalt`,`adresse`,`wert`]]},{kind:`text`,pts:2,q:`Was passiert in Zeile {fr} und was wäre ohne diese Zeile?`,model:`free(q) gibt den mit malloc reservierten Speicher wieder frei. Ohne free entstünde ein Speicherleck (memory leak): der Bereich bliebe bis zum Programmende belegt.`,keys:[[`frei`,`free`,`freigeb`],[`leck`,`leak`]]},{kind:`probe`,pts:2,q:`Welche Werte stehen nach Zeile {call} im Speicherbereich, auf den q zeigt? (Durch Leerzeichen getrennt.)`,after:`call`,print:`printf("%d %d %d %d %d\\n", q[0], q[1], q[2], q[3], q[4]);`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe der Zeilen {o1} bis {o2}?`,from:`o1`,to:`o2`}]},{id:`struct-punkt`,title:`Strukturen und der Pfeiloperator`,code:Gc`#include <stdio.h>

struct punkt {
    double x;
    double y;
};

void verschiebe(struct punkt *p, double dx, double dy)   @@f1
{
    p->x += dx;                         @@s1
    (*p).y += dy;                       @@s2
}                                       @@f2

int main(void)
{
    struct punkt feld[3] = {{0.0, 0.0}, {1.0, 2.0}, {3.0, -1.0}};
    struct punkt *z = feld;
    int i;

    z++;                                @@zp
    verschiebe(z, 2.0, 0.5);            @@call
    verschiebe(&feld[0], z->x, z->y);
    for (i = 0; i < 3; i++)             @@o1
        printf("(%.1f|%.1f)\n", feld[i].x, feld[i].y);   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Was ist der Unterschied zwischen den Zeilen {s1} und {s2}?`,model:`Keiner in der Wirkung: p->x ist die Kurzschreibweise für (*p).x – Zugriff auf eine Komponente der Struktur, auf die p zeigt. Die Klammern bei (*p).y sind nötig, weil . stärker bindet als *.`,keys:[[`kurz`,`gleich`,`dasselbe`,`kein unterschied`,`keiner`],[`(*p).x`,`->`,`komponente`,`struktur`]]},{kind:`text`,pts:2,q:`Worauf zeigt z nach Zeile {zp}?`,model:`Auf feld[1]: z++ erhöht die Adresse um sizeof(struct punkt) = 16 Bytes, also genau um ein Strukturelement.`,keys:[[`feld[1]`,`zweite`,`[1]`],[`16`,`sizeof`,`ein element`,`eine struktur`]]},{kind:`text`,pts:2,q:`Warum wird verschiebe() ein Zeiger übergeben und nicht die Struktur selbst?`,model:`Eine Struktur würde als Kopie übergeben (call by value); die Verschiebung ginge nach dem Funktionsende verloren. Über den Zeiger ändert die Funktion die Struktur in main direkt (und muss keine 16 Bytes kopieren).`,keys:[[`kopie`,`call by value`],[`direkt`,`original`,`main`,`verändert`,`veraendert`]]},{kind:`probe`,pts:2,q:`Welche Werte haben feld[1].x und feld[1].y nach Zeile {call}? (Zwei Zahlen mit einer Nachkommastelle.)`,after:`call`,print:`printf("%.1f %.1f\\n", feld[1].x, feld[1].y);`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe der Zeilen {o1} bis {o2}?`,from:`o1`,to:`o2`}]},{id:`histogramm`,title:`Häufigkeiten zählen`,code:Gc`#include <stdio.h>
#define N 10
#define K 5

void zaehle(const int *noten, int n, int *anz)   @@f1
{
    const int *p = noten;
    int i;

    for (i = 0; i < K; i++)             @@s1
        *(anz + i) = 0;                 @@s2
    while (p < noten + n) {             @@l1
        anz[*p - 1]++;
        p++;
    }                                   @@l2
}                                       @@f2

int main(void)
{
    int noten[N] = {2, 1, 3, 2, 5, 4, 2, 1, 3, 2};
    int anz[K];
    int i, j;

    noten[4] = noten[0] + noten[2];     @@n4
    zaehle(noten, N, anz);              @@call
    for (i = 0; i < K; i++) {           @@o1
        printf("Note %d: ", i + 1);
        for (j = 0; j < anz[i]; j++)
            printf("*");
        printf("\n");
    }                                   @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Warum sind die Zeilen {s1} bis {s2} nötig?`,model:`Lokale Felder (auto) werden nicht automatisch mit 0 initialisiert, sie enthalten zufällige Restwerte. Die Zähler müssen vor dem Zählen auf 0 gesetzt werden.`,keys:[[`0`,`null`],[`initialis`,`zufällig`,`zufaellig`,`garbage`,`müll`,`muell`,`restwert`]]},{kind:`text`,pts:2,q:`Erklären Sie die Anweisung anz[*p - 1]++.`,model:`*p ist die Note, auf die p gerade zeigt (1…5). Note 1 gehört zum Zähler anz[0], deshalb − 1. Dieser Zähler wird um 1 erhöht. So wird gezählt, wie oft jede Note vorkommt.`,keys:[[`note`,`*p`,`wert`],[`- 1`,`−1`,`index`,`anz[0]`],[`erhöh`,`erhoeh`,`zähl`,`zaehl`,`++`]]},{kind:`text`,pts:2,q:`Welcher Wert steht nach Zeile {n4} in noten[4] und was würde passieren, wenn eine Note 7 im Feld stünde?`,model:`noten[4] = 2 + 3 = 5. Eine 7 würde anz[6] erhöhen – hinter dem Ende des Felds anz (Index 0…4). C prüft das nicht: fremder Speicher wird überschrieben (undefiniertes Verhalten).`,keys:[[`5`],[`außerhalb`,`ausserhalb`,`hinter`,`anz[6]`,`überschr`,`ueberschr`,`undefin`]]},{kind:`probe`,pts:2,q:`Welche Werte stehen nach Zeile {call} im Feld anz? (Fünf Zahlen, durch Leerzeichen getrennt.)`,after:`call`,print:`printf("%d %d %d %d %d\\n", anz[0], anz[1], anz[2], anz[3], anz[4]);`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe der Zeilen {o1} bis {o2}?`,from:`o1`,to:`o2`}]},{id:`begrenzen`,title:`Werte begrenzen bis zur Endmarke`,code:Gc`#include <stdio.h>

int begrenze(int *p, int max)           @@f1
{
    int geaendert = 0;
    int *start = p;

    while (*p != -1) {                  @@s1
        if (*p > max) {
            *p = max;
            geaendert++;
        }
        p++;
    }                                   @@s2
    printf("%d Elemente, %d geaendert\n", (int)(p - start), geaendert);
    return geaendert;
}                                       @@f2

int main(void)
{
    int werte[] = {12, 40, 7, 55, 30, 99, -1, 80};
    int k, i;

    werte[2] = werte[1] + werte[0];
    k = begrenze(werte, 35);            @@call
    printf("k = %d\n", k);              @@o1
    for (i = 0; werte[i] != -1; i++)
        printf("%d ", werte[i]);
    printf("| %d\n", werte[7]);         @@o2
    return 0;
}
`,parts:[{kind:`text`,pts:2,q:`Woran erkennt die Funktion das Ende der Daten?`,model:`An der Endmarke (Sentinel) −1: die Schleife läuft, solange das Element, auf das p zeigt, nicht −1 ist. Die Länge des Felds wird nicht übergeben.`,keys:[[`-1`,`−1`,`endmarke`,`sentinel`,`endezeichen`],[`nicht übergeben`,`keine länge`,`keine laenge`,`solange`,`while`]]},{kind:`text`,pts:2,q:`Was passiert in den Zeilen {s1} bis {s2}?`,model:`p läuft Element für Element bis zur −1. Ist ein Wert größer als max, wird er über *p auf max gesetzt (in main!) und die Änderungen werden gezählt.`,keys:[[`größer`,`groesser`,`> max`],[`auf max`,`begrenz`,`= max`,`gesetzt`],[`zähl`,`zaehl`,`geaendert++`]]},{kind:`text`,pts:2,q:`Warum wird werte[7] = 80 nicht verändert?`,model:`Es steht hinter der Endmarke −1 (Index 6). Die Schleife endet bei der −1, das Element danach wird nicht mehr betrachtet.`,keys:[[`hinter`,`nach`,`danach`],[`-1`,`−1`,`endmarke`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe der Zeilen {o1} bis {o2}?`,from:`o1`,to:`o2`}]}],qc={id:`vector-skalierung`,title:`vector_skalierung (Original 21.08.2026)`,code:Gc`#include <stdio.h>
#include <math.h>
#define N 5

void vector_skalierung(const double *a, double *b, int n) {   @@f1
    double len = 0.0;
    int i;

    for (i = 0; i < n; ++i) {           @@s1
        *(b+i)=a[i];
        len += a[i] * a[i];
        printf("%.4f ",*(a+i)*a[i]);
    }                                   @@s2

    if (len == 0.0)  return;  else  len=sqrt(len);

    for (i = 0; ; ++i) {                @@l1
        if(i>=n) break;
        *(b++) /= len;
    }                                   @@l2
    printf("\nLaenge: %.2f\n",len);
}                                       @@f2

void main(void) {
    double A[N] = {1.0, 2.0, 3.0, 4.0, 5.0}, B[N];
    int i;

    A[3]=A[4];

    vector_skalierung(A, B, N);         @@call

    for (i = 0; i < N; i++) {           @@o1
        printf("b[%d] = %.3f\n", i, B[i]);
    }                                   @@o2
}
`,parts:[{kind:`text`,pts:2,q:`Was wird in den Zeilen {s1} bis {s2} berechnet?`,model:`a wird elementweise nach b kopiert, und len wird die Summe der Quadrate aller Elemente (Σ a[i]²). Jedes Quadrat a[i]² wird mit 4 Nachkommastellen ausgegeben.`,keys:[[`kopier`,`copy`,`b+i)=a`],[`quadrat`,`a[i] * a[i]`,`a[i]*a[i]`,`²`],[`summe`,`sum`,`addier`]]},{kind:`text`,pts:2,q:`Welche Art von Skalierung führt die Funktion „vector_skalierung()“ durch?`,model:`Normierung auf die Länge (euklidische Norm) 1: len = √(Σ a[i]²) ist der Betrag des Vektors, jedes Element wird durch len geteilt. b ist der Einheitsvektor in Richtung a.`,keys:[[`länge`,`laenge`,`betrag`,`norm`,`euklid`],[`1`,`einheitsvektor`,`einheits`],[`teil`,`divid`,`/`]]},{kind:`text`,pts:2,q:`Erklären Sie ausführlich, was in den Zeilen {l1} bis {l2} passiert.`,model:`Eine for-Schleife ohne Bedingung (Endlosschleife), die mit break verlassen wird, sobald i >= n ist – sie läuft also n-mal. *(b++) /= len teilt das Element, auf das b gerade zeigt, durch len; danach (Postinkrement) zeigt b auf das nächste Element. Nur die lokale Kopie b wird verschoben, B in main bleibt am Anfang.`,keys:[[`break`,`abbruch`,`verlass`,`i>=n`],[`teil`,`divid`,`/=`],[`nächste`,`naechste`,`next`,`weiter`,`inkrement`]]},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die durch die Ausführung von Zeile {call} erzeugt wird?`,from:`call`,to:`call`},{kind:`output`,pts:2,q:`Wie lautet die Bildschirmausgabe, die in den Zeilen {o1} bis {o2} erzeugt wird?`,from:`o1`,to:`o2`}]},Jc=Ac.map((e,t)=>({id:`p${t+1}`,title:`Probeklausur ${t+1}`,prog:e,trace:Kc[t],theory:[Fc[(t+1)%20],Ic[(t+3)%20],Lc[(t+7)%20],Rc[(t+5)%20],Ic[(t+13)%20],Vc(t+1),Uc(t+11)]})),Yc=[{id:`orig`,title:`Originalklausur 21.08.2026`,prog:jc,trace:qc,theory:Wc},...Jc],Xc=e=>e.toLowerCase().replace(/ä/g,`ae`).replace(/ö/g,`oe`).replace(/ü/g,`ue`).replace(/ß/g,`ss`).replace(/−/g,`-`).replace(/\s+/g,` `);function Zc(e,t){let n=Xc(e),r=n.replace(/\s/g,``);return t.map(e=>e.some(e=>{let t=Xc(e);return/^[^a-z0-9]+$/.test(t)?r.includes(t.replace(/\s/g,``)):n.includes(t)||r.includes(t.replace(/\s/g,``))}))}function Qc(e,t,n,r){let i=Zc(e,t).filter(Boolean).length;return Math.floor(r*Math.min(i,n)/n*2)/2}var $c=new Map;function el(e){let t=$c.get(e);if(t!==void 0)return t;let n=fs(`#include <stdio.h>\nint main(void)\n{\n    int v[${Nc.length}] = {${Nc.join(`, `)}};\n    int i, a;\n    for (i = 0; i < ${Nc.length}; i++) {\n        a = v[i];\n        printf("%d", ${e} ? 1 : 0);\n    }\n    return 0;\n}\n`,{light:!0});if(n.status!==`done`)throw Error(`truth ${e}: ${n.status} ${n.error?.msg}`);let r=n.stdout.split(``).map(Number),i=Nc.indexOf(0),a=[r.every(e=>e===1),r.every(e=>e===0),r.every((e,t)=>e===+(t===i)),r.every((e,t)=>e===(t===i?0:1))];if(a.filter(Boolean).length!==1)throw Error(`truth ${e}: no single matching option (${n.stdout})`);let o=a.indexOf(!0);return $c.set(e,o),o}var tl=new Map;function nl(e){let t=tl.get(e);if(t)return t;let n=fs(e,{light:!0});if(n.status!==`done`)throw Error(`probe: ${n.status} ${n.error?.msg}`);let r=n.stdout.trim().split(/\s+/);return tl.set(e,r),r}function rl(e,t,n){let r=e.replace(/(\d),(\d)/g,`$1.$2`).split(/[\s;]+|,\s+/).map(e=>e.trim()).filter(Boolean),i=(e,t)=>{if(e===void 0)return!1;if(e===t)return!0;let n=Number(e),r=Number(t);return!isNaN(n)&&!isNaN(r)&&Math.abs(n-r)<1e-9&&/^-?[\d.]+$/.test(e)===/^-?[\d.]+$/.test(t)},a=t.map((e,t)=>i(r[t],e)||i(r[t]?.replace(/^'(.)'$/,`$1`),e)),o=n*a.filter(Boolean).length/t.length;return{pts:Math.floor(o*2)/2,ok:a}}var il=/\s*@@([\w-]+)\s*$/;function al(e){let t={};return{code:e.split(`
`).map((e,n)=>{let r=il.exec(e);if(!r)return e.replace(/\s+$/,``);if(r[1]in t)throw Error(`tag @@${r[1]} used twice`);return t[r[1]]=n+1,e.slice(0,r.index).replace(/\s+$/,``)}).join(`
`),tags:t}}function ol(e,t){return e.replace(/\{([\w-]+)\}/g,(e,n)=>n in t?String(t[n]):e)}var sl=`#~#`;function cl(e,t,n){return e.split(`
`).map((e,r)=>`${t[r+1]?t[r+1]+` `:``}${e}${n[r+1]?` `+n[r+1]:``}`).join(`
`)}function ll(e){let t=e.split(sl);if(t.length!==3)throw Error(`expected exactly 2 markers, got ${t.length-1}`);return t[1]}function ul(e){let{code:t,tags:n}=al(e.code),r=`printf("${sl}");`;return e.parts.map(i=>{if(i.kind===`text`)return null;let a;if(i.kind===`output`){let o=n[i.from],s=n[i.to];if(!o||!s)throw Error(`${e.id}: unknown tag ${i.from}/${i.to}`);a=cl(t,{[o]:r},{[s]:r})}else{let o=n[i.after];if(!o)throw Error(`${e.id}: unknown tag ${i.after}`);a=cl(t,{},{[o]:`${r} ${i.print} ${r}`})}let o=fs(a,{eof:!0,light:!0,maxSteps:2e5});if(o.status!==`done`)throw Error(`${e.id}: ${o.status} ${o.error?.msg??``} (line ${o.error?.line})`);return ll(o.stdout)})}function dl(e){return e.replace(/(\d),(\d)/g,`$1.$2`).trim().split(/\s+/).filter(Boolean)}function fl(e,t,n){let r=dl(e),i=dl(t);if(i.length===0)return r.length===0?n:0;let a=0;for(let e=0;e<Math.min(r.length,i.length);e++)r[e]===i[e]&&a++;let o=a/Math.max(r.length,i.length);return o===1?n:o>=.5?n/2:0}var pl=e=>`clab.mock.${e}`,ml=()=>({answers:{},pts:{},self:{}});function hl(e){try{return{...ml(),...JSON.parse(localStorage.getItem(pl(e))??`{}`)}}catch{return ml()}}var gl=`#include <stdio.h>
#include <math.h>

`,_l=e=>(Number.isInteger(e)?String(e):e.toFixed(1)).replace(`.`,`,`);function vl(e){return Object.entries(e.pts).reduce((t,[n,r])=>t+(n in e.self?e.self[n]:r),0)}function yl({sub:e,onOpen:t}){let n=Yc.find(t=>t.id===e);return n?(0,K.jsx)(xl,{paper:n,onOpen:t},n.id):(0,K.jsx)(bl,{})}function bl(){return(0,K.jsxs)(`div`,{className:`mock`,children:[(0,K.jsx)(`h2`,{children:`Probeklausuren – GIT 3`}),(0,K.jsxs)(`p`,{className:`muted`,children:[`Each paper is built like the exam of 21.08.2026: `,(0,K.jsx)(`b`,{children:`Aufgabe 1`}),` write an iteration program (30 P), `,(0,K.jsx)(`b`,{children:`Aufgabe 2`}),` read a program with pointers (10 P), `,(0,K.jsx)(`b`,{children:`Aufgabe 3`}),` theory (10 P). 60 minutes, 50 points. Every question is taken from the lecture slides or the Übungssammlung – the slide number is shown next to it. Program output and values are computed by running the code, so the answers are exact.`]}),(0,K.jsx)(`div`,{className:`mock-grid`,children:Yc.map(e=>{let t=hl(e.id),n=Object.keys(t.pts).length;return(0,K.jsxs)(`a`,{className:`mock-card${e.id===`orig`?` orig`:``}`,href:`#/mock/${e.id}`,children:[(0,K.jsx)(`b`,{children:e.title}),(0,K.jsxs)(`span`,{children:[`Aufgabe 1: `,e.prog.title]}),(0,K.jsxs)(`span`,{children:[`Aufgabe 2: `,e.trace.title]}),(0,K.jsx)(`span`,{className:`mock-score`,children:n?`${_l(vl(t))} / 50 P · ${n} of 13 checked`:`not started`})]},e.id)})})]})}function xl({paper:e,onOpen:t}){let[n,r]=(0,l.useState)(()=>hl(e.id));(0,l.useEffect)(()=>localStorage.setItem(pl(e.id),JSON.stringify(n)),[e.id,n]);let i=(e,t)=>r(n=>({...n,answers:{...n.answers,[e]:t}})),a=(e,t)=>r(n=>{let r={...n.self};return delete r[e],{...n,pts:{...n.pts,[e]:t},self:r}}),o=(e,t)=>r(n=>({...n,self:{...n.self,[e]:t}})),[s,c]=(0,l.useState)(null),[u,d]=(0,l.useState)(Date.now());(0,l.useEffect)(()=>{if(!s)return;let e=setInterval(()=>d(Date.now()),1e3);return()=>clearInterval(e)},[s]);let f=s?Math.max(0,3600-Math.floor((u-s)/1e3)):3600,p=Yc.indexOf(e),m=vl(n);return(0,K.jsxs)(`div`,{className:`mock`,children:[(0,K.jsxs)(`div`,{className:`mock-bar`,children:[(0,K.jsx)(`a`,{href:`#/mock`,children:`← all papers`}),(0,K.jsx)(`b`,{children:e.title}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsx)(`button`,{onClick:()=>c(s?null:Date.now()),title:`60 minutes, like the real exam`,children:s?`⏱ ${Math.floor(f/60)}:${String(f%60).padStart(2,`0`)} – stop`:`⏱ start 60 min`}),(0,K.jsxs)(`span`,{className:`mock-total`,children:[_l(m),` / 50 P`]}),(0,K.jsx)(`button`,{className:`small`,onClick:()=>{window.confirm(`Delete all answers of ${e.title}?`)&&r(ml())},children:`reset`}),p<Yc.length-1&&(0,K.jsx)(`a`,{href:`#/mock/${Yc[p+1].id}`,children:`next paper →`})]}),(0,K.jsx)(wl,{paper:e,saved:n,set:i,grade:a,onOpen:t}),(0,K.jsx)(Tl,{paper:e,saved:n,set:i,grade:a,selfMark:o}),(0,K.jsx)(Ol,{paper:e,saved:n,set:i,grade:a,selfMark:o}),(0,K.jsxs)(`div`,{className:`mock-end`,children:[`Total: `,(0,K.jsxs)(`b`,{children:[_l(m),` / 50 points`]}),` `,m>=25?`– passed (≥ 50 %)`:``]})]})}function Sl({saved:e,k:t,max:n}){if(!(t in e.pts))return(0,K.jsxs)(`span`,{className:`pts`,children:[_l(n),` P`]});let r=t in e.self?e.self[t]:e.pts[t];return(0,K.jsxs)(`span`,{className:`pts ${r===n?`full`:r===0?`zero`:`half`}`,children:[_l(r),` / `,_l(n),` P`]})}var Cl=e=>t=>{t.key===`Enter`&&(t.ctrlKey||t.metaKey)&&(t.preventDefault(),e())};function wl({paper:e,saved:t,set:n,grade:r,onOpen:i}){let a=e.prog,o=t.answers.a1??gl,[s,c]=(0,l.useState)(null),[u,d]=(0,l.useState)(!1),[f,p]=(0,l.useState)(!1),m=()=>{d(!0),setTimeout(()=>{try{let e=Ec(a,o);c(e),r(`a1`,e.total)}finally{d(!1)}},30)};return(0,K.jsxs)(`section`,{className:`mock-task`,children:[(0,K.jsxs)(`h3`,{children:[`Aufgabe 1: `,a.title,` `,(0,K.jsx)(Sl,{saved:t,k:`a1`,max:30})]}),(0,K.jsx)(`p`,{children:(0,K.jsx)($a,{text:a.intro})}),(0,K.jsx)(`div`,{className:`mock-formulas`,children:a.formulas.map(e=>(0,K.jsx)(Qa,{tex:e,display:!0},e))}),(0,K.jsx)(`p`,{children:`Schreiben Sie ein C-Programm, das unter folgenden Randbedingungen die Berechnung durchführt:`}),(0,K.jsxs)(`ul`,{className:`mock-reqs`,children:[kc(a).map(e=>(0,K.jsx)(`li`,{children:(0,K.jsx)($a,{text:e})},e)),(0,K.jsx)(`li`,{children:`Es soll ANSI-C (C90) verwendet werden (gcc -ansi).`})]}),(0,K.jsx)(`p`,{className:`muted small`,children:(0,K.jsx)($a,{text:a.en})}),(0,K.jsx)(`div`,{className:`mock-editor`,onKeyDown:Cl(m),children:(0,K.jsx)(Es,{value:o,onChange:e=>n(`a1`,e),breakpoints:new Set,onToggleBreakpoint:()=>{}})}),(0,K.jsxs)(`div`,{className:`row`,children:[(0,K.jsx)(`button`,{className:`primary`,onClick:m,disabled:u,children:u?`checking…`:`Check my program (Ctrl+Enter)`}),(0,K.jsx)(`button`,{onClick:()=>i(o,a.tests[0],a.title),title:`Step through it with the test input`,children:`Open in Visualizer`}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsx)(`button`,{onClick:()=>p(e=>!e),children:f?`Hide model solution`:`Show model solution`})]}),s&&(0,K.jsxs)(`div`,{className:`mock-result`,children:[(0,K.jsx)(`table`,{children:(0,K.jsx)(`tbody`,{children:s.items.map(e=>(0,K.jsxs)(`tr`,{className:e.pts===e.max?`ok`:e.pts===0?`bad`:`half`,children:[(0,K.jsx)(`td`,{children:e.pts===e.max?`✓`:e.pts===0?`✗`:`½`}),(0,K.jsx)(`td`,{children:e.label}),(0,K.jsxs)(`td`,{className:`num`,children:[_l(e.pts),` / `,e.max]}),(0,K.jsx)(`td`,{className:`muted`,children:e.detail})]},e.label))})}),s.hints.length>0&&(0,K.jsx)(`ul`,{className:`mock-hints`,children:s.hints.map(e=>(0,K.jsxs)(`li`,{children:[`⚠ `,e]},e))}),s.runs.map(e=>(0,K.jsxs)(`details`,{children:[(0,K.jsxs)(`summary`,{children:[`Input `,(0,K.jsx)(`code`,{children:e.input.trim().replace(/\n/g,` ⏎ `)}),` – `,e.status===`done`?`finished`:e.status,e.error?` (${e.error})`:``]}),(0,K.jsx)(`pre`,{className:`console`,children:e.stdout||`(no output)`}),(0,K.jsxs)(`div`,{className:`muted small`,children:[`model solution: value `,e.ref.value.toPrecision(17),`, `,e.ref.count,` iterations`]})]},e.input)),(0,K.jsx)(`p`,{className:`muted small`,children:`The points are an estimate from running your program like a grader would. A human grader may also deduct for style or give partial credit for a nearly right idea.`})]}),f&&(0,K.jsx)(`div`,{className:`solution`,children:(0,K.jsx)(Ds,{code:a.solution})})]})}function Tl({paper:e,saved:t,set:n,grade:r,selfMark:i}){let a=e.trace,{code:o,tags:s}=(0,l.useMemo)(()=>al(a.code),[a]),c=(0,l.useMemo)(()=>ul(a),[a]);return(0,K.jsxs)(`section`,{className:`mock-task`,children:[(0,K.jsxs)(`h3`,{children:[`Aufgabe 2: `,a.title,` `,(0,K.jsx)(`span`,{className:`pts`,children:`10 P`})]}),(0,K.jsx)(`p`,{children:`Gegeben ist folgendes Programm:`}),(0,K.jsx)(`div`,{className:`mock-code`,style:{height:o.split(`
`).length*21+30},children:(0,K.jsx)(Es,{value:o,onChange:()=>{},breakpoints:new Set,onToggleBreakpoint:()=>{},readOnly:!0})}),(0,K.jsx)(`ol`,{className:`mock-parts`,children:a.parts.map((e,a)=>(0,K.jsx)(El,{k:`a2.${a}`,part:e,q:ol(e.q,s),expected:c[a],saved:t,set:n,grade:r,selfMark:i},a))})]})}function El({k:e,part:t,q:n,expected:r,saved:i,set:a,grade:o,selfMark:s}){let c=i.answers[e]??``,l=e in i.pts,u=()=>{t.kind===`text`?o(e,Qc(c,t.keys,Math.min(t.keys.length,2),t.pts)):o(e,fl(c,r??``,t.pts))};return(0,K.jsxs)(`li`,{children:[(0,K.jsxs)(`div`,{className:`mock-q`,children:[n,` `,(0,K.jsx)(Sl,{saved:i,k:e,max:t.pts})]}),(0,K.jsx)(`textarea`,{className:t.kind===`text`?``:`mono`,rows:t.kind===`text`?3:4,value:c,placeholder:t.kind===`text`?`Ihre Antwort …`:`exact screen output, line by line …`,onChange:t=>a(e,t.target.value),onKeyDown:Cl(u)}),(0,K.jsx)(`div`,{className:`row`,children:(0,K.jsxs)(`button`,{className:`small primary`,onClick:u,children:[`Check `,(0,K.jsx)(`span`,{className:`kbd-hint`,children:`Ctrl+Enter`})]})}),l&&t.kind===`text`&&(0,K.jsx)(Dl,{k:e,answer:c,groups:t.keys,model:t.model,pts:t.pts,saved:i,selfMark:s}),l&&t.kind!==`text`&&(0,K.jsxs)(`div`,{className:`mock-fb`,children:[(0,K.jsx)(`div`,{className:`io-title`,children:`Correct output (computed by running the program):`}),(0,K.jsx)(`pre`,{className:`console`,children:r}),t.kind===`output`&&(0,K.jsx)(`div`,{className:`muted small`,children:`Blanks and line breaks are not counted; “0,5” counts as “0.5”.`})]})]})}function Dl({k:e,answer:t,groups:n,model:r,pts:i,saved:a,selfMark:o}){let s=Zc(t,n),c=e in a.self?a.self[e]:a.pts[e];return(0,K.jsxs)(`div`,{className:`mock-fb`,children:[(0,K.jsx)(`div`,{className:`io-title`,children:`Model answer:`}),(0,K.jsx)(`div`,{children:r}),(0,K.jsx)(`div`,{className:`mock-keys`,children:n.map((e,t)=>(0,K.jsxs)(`span`,{className:s[t]?`hit`:`miss`,title:e.join(` / `),children:[s[t]?`✓`:`○`,` `,e[0]]},t))}),(0,K.jsxs)(`div`,{className:`row small`,children:[(0,K.jsx)(`span`,{className:`muted`,children:`Estimated from key words. Your own mark:`}),[0,i/2,i].map(t=>(0,K.jsxs)(`button`,{className:`small${c===t?` on`:``}`,onClick:()=>o(e,t),children:[_l(t),` P`]},t))]})]})}function Ol({paper:e,saved:t,set:n,grade:r,selfMark:i}){return(0,K.jsxs)(`section`,{className:`mock-task`,children:[(0,K.jsxs)(`h3`,{children:[`Aufgabe 3: Theorie `,(0,K.jsx)(`span`,{className:`pts`,children:`10 P`})]}),(0,K.jsx)(`ol`,{className:`mock-parts`,children:e.theory.map((e,a)=>(0,K.jsx)(kl,{k:`a3.${a}`,item:e,saved:t,set:n,grade:r,selfMark:i},a))})]})}function kl({k:e,item:t,saved:n,set:r,grade:i,selfMark:a}){let o=n.answers[e]??``,s=e in n.pts,c=(0,l.useRef)(null),u=(0,K.jsxs)(`div`,{className:`mock-q`,children:[t.q,` `,(0,K.jsx)(Sl,{saved:n,k:e,max:t.pts}),` `,(0,K.jsx)(`span`,{className:`mock-src`,children:t.src})]});if(t.kind===`keys`){let c=()=>i(e,Qc(o,t.groups,t.need,t.pts));return(0,K.jsxs)(`li`,{children:[u,(0,K.jsx)(`textarea`,{rows:2,value:o,placeholder:`Ihre Antwort …`,onChange:t=>r(e,t.target.value),onKeyDown:Cl(c)}),(0,K.jsx)(`div`,{className:`row`,children:(0,K.jsxs)(`button`,{className:`small primary`,onClick:c,children:[`Check `,(0,K.jsx)(`span`,{className:`kbd-hint`,children:`Ctrl+Enter`})]})}),s&&(0,K.jsx)(Dl,{k:e,answer:o,groups:t.groups,model:t.model,pts:t.pts,saved:n,selfMark:a})]})}if(t.kind===`values`){let n=nl(t.probe),a=o.split(``),l=()=>i(e,rl(t.labels.map((e,t)=>a[t]?.trim()||`?`).join(` `),n,t.pts).pts),d=s?rl(t.labels.map((e,t)=>a[t]?.trim()||`?`).join(` `),n,t.pts).ok:[];return(0,K.jsxs)(`li`,{children:[u,(0,K.jsx)(Ds,{code:t.code}),(0,K.jsxs)(`div`,{className:`mock-values`,children:[t.labels.map((i,o)=>(0,K.jsxs)(`label`,{className:s?d[o]?`ok`:`bad`:``,children:[i,` =`,` `,(0,K.jsx)(`input`,{ref:o===0?c:void 0,value:a[o]??``,onChange:n=>{r(e,t.labels.map((e,t)=>t===o?n.target.value:a[t]??``).join(``))},onKeyDown:e=>e.key===`Enter`&&l()}),s&&!d[o]&&(0,K.jsxs)(`span`,{className:`mock-exp`,children:[` → `,n[o]]})]},i)),(0,K.jsxs)(`button`,{className:`small primary`,onClick:l,children:[`Check `,(0,K.jsx)(`span`,{className:`kbd-hint`,children:`Enter`})]})]})]})}let d=t.kind===`choice`?t.options:Mc,f=t.kind===`choice`?t.correct:el(t.expr),p=t.kind===`choice`?t.why:t.expr.includes(`= 0)`)||t.expr.includes(`= 5)`)?`Achtung: das ist eine Zuweisung (=), kein Vergleich (==). Der Ausdruck hat den zugewiesenen Wert.`:`Berechnet, indem der Ausdruck für viele Werte von a ausgewertet wurde (… −3, −1, 0, 1, 2 …).`;return(0,K.jsxs)(`li`,{children:[u,(0,K.jsx)(`div`,{className:`mock-choice`,children:d.map((n,a)=>(0,K.jsxs)(`label`,{className:s?a===f?`ok`:String(a)===o?`bad`:``:``,children:[(0,K.jsx)(`input`,{type:`radio`,name:e,checked:String(a)===o,onChange:()=>{r(e,String(a)),i(e,a===f?t.pts:0)}}),` `,t.kind===`choice`?(0,K.jsx)(`code`,{children:n}):n]},n))}),s&&(0,K.jsx)(`div`,{className:`mock-fb small`,children:p})]})}var Al=[{id:`pointer`,title:`Pointer street`,desc:`Houses, house numbers and a note: &, *, p++ and NULL with int, char and double.`},{id:`bits`,title:`Bit operations`,desc:`& | ^ ~ << >> on clickable bits, shift animation, mask recipes.`},{id:`vonneumann`,title:`Von Neumann computer`,desc:`Fetch – decode – execute on a 16-cell machine; buses, PC, IR, ACC.`},{id:`base`,title:`Number systems`,desc:`Decimal, binary, octal, hex and two's complement.`},{id:`ieee`,title:`IEEE 754 floats`,desc:`Sign, exponent and mantissa of float and double.`},{id:`ascii`,title:`ASCII table`,desc:`All 128 characters with codes.`},{id:`precedence`,title:`Operator precedence`,desc:`See how C puts parentheses into your expression.`},{id:`printf`,title:`printf playground`,desc:`Try format strings with width and precision.`},{id:`compile`,title:`Compile chain`,desc:`Preprocessor → compiler → assembler → linker.`},{id:`hierarchy`,title:`Memory hierarchy`,desc:`Registers, caches, RAM, SSD.`}];function jl({id:e,onNavigate:t}){let n=Al.find(t=>t.id===e)??Al[0];return(0,K.jsxs)(`div`,{className:`lessons`,children:[(0,K.jsx)(`nav`,{className:`side`,"aria-label":`Tools`,children:Al.map(e=>(0,K.jsxs)(`button`,{className:e.id===n.id?`on`:``,onClick:()=>t(e.id),children:[(0,K.jsx)(`b`,{children:e.title}),(0,K.jsx)(`small`,{children:e.desc})]},e.id))}),(0,K.jsxs)(`article`,{className:`lesson wide`,children:[(0,K.jsxs)(`header`,{children:[(0,K.jsx)(`h2`,{children:n.title}),(0,K.jsx)(`p`,{className:`crumb`,children:n.desc})]}),(0,K.jsx)(`div`,{className:`widget-box`,children:(0,K.jsx)(_c,{id:n.id})})]})]})}var Ml=String.raw,Nl={id:`train-ln`,title:`Natürlicher Logarithmus mit dem Newton-Verfahren`,intro:`Der natürliche Logarithmus $y = \\ln x$ ist die Lösung der Gleichung $e^{y} = x$. Mit dem Newton-Verfahren für $f(y) = e^{y} - x$ erhält man eine Iteration, die nur die Exponentialfunktion braucht. Startwert ist $y_{0} = 1$.`,formulas:[Ml`y_0 = 1`,Ml`y_{n+1} = y_n - 1 + x\,e^{-y_n}`,Ml`\ln x \approx y_n`],fn:`Die Berechnung eines neuen Näherungswerts $y_{n+1}$ aus $y_{n}$ soll in einer Funktion erfolgen.`,inputs:`die Zahl x > 0 und die gewünschte Genauigkeit`,en:`Newton's method for $e^{y} = x$. Use exp() from math.h.`,tests:[`2
1e-12
`,`10
1e-10
`],countTol:1,oneFunction:!0,solution:Ml`#include <stdio.h>
#include <math.h>

double newton_schritt(double y, double x);

int main(void)
{
    double x, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl x eingeben: ");
    scanf("%lf", &x);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = 1.0;
    do {
        alt = neu;
        neu = newton_schritt(alt, x);
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("ln(x): %.30f\n", neu);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double newton_schritt(double y, double x)
{
    return y - 1.0 + x * exp(-y);
}
`},Pl={id:`train-halley`,title:`Quadratwurzel nach Halley`,intro:`Das Halley-Verfahren berechnet die Quadratwurzel einer positiven Zahl $a$ schneller als Heron (kubische Konvergenz). Startwert ist $x_{0} = a$.`,formulas:[Ml`x_0 = a`,Ml`x_{n+1} = x_n \cdot \frac{x_n^2 + 3a}{3x_n^2 + a}`,Ml`\sqrt{a} \approx x_n`],fn:`Die Berechnung eines neuen Näherungswerts $x_{n+1}$ aus $x_{n}$ soll in einer Funktion erfolgen.`,inputs:`die Zahl a und die gewünschte Genauigkeit`,en:`Halley's method for $\\sqrt{a}$ – the same program shape as Heron, only the formula changes.`,tests:[`2
1e-12
`,`50
1e-10
`],countTol:1,oneFunction:!0,solution:Ml`#include <stdio.h>
#include <math.h>

double halley(double x, double a);

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = a;
    do {
        alt = neu;
        neu = halley(alt, a);
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Wurzel: %.30f\n", neu);
    printf("Iterationen: %d\n", anzahl);
    return 0;
}

double halley(double x, double a)
{
    return x * (x * x + 3.0 * a) / (3.0 * x * x + a);
}
`},Fl=(e,t=``)=>`#include <stdio.h>\n${t}\nint main(void)\n{\n${e}\n    return 0;\n}\n`,Il=[{id:`io`,title:`1 · Eingabe und Ausgabe wie in der Klausur`,exam:`Aufgabe 1`,goal:`Read values with a prompt, print with exactly the format the exam asks for.`,steps:[{kind:`code`,id:`io-1`,title:`Eine Zahl mit Eingabeaufforderung einlesen`,text:["Every Aufgabe 1 starts the same way: the user types the inputs, and **before** each `scanf` a prompt appears (*„geeignete Eingabeaufforderung“*). A prompt is just a `printf` without `\\n`, so the cursor stays on the same line.","`scanf` must store the value in your variable, so it needs the variable's **address**: `&a`. For a `double` the format is `%lf` in `scanf` – but `%f` in `printf`."],task:["Print the prompt `Zahl eingeben: `, read a `double` into `a`, then print `a = ` followed by the value with **3** decimals, e.g. `a = 2.500`."],starter:Fl(`    double a;

    /* 1. prompt */

    /* 2. read a */

    /* 3. print a with 3 decimals */
`),solution:Fl(`    double a;

    printf("Zahl eingeben: ");
    scanf("%lf", &a);
    printf("a = %.3f\\n", a);`),input:`2.5`,checks:[{kind:`src`,label:`uses scanf`,re:Ml`\bscanf\s*\(`,must:!0,fail:`There is no scanf – the value has to come from the keyboard.`},{kind:`src`,label:`scanf gets the address &a`,re:Ml`scanf\s*\([^;]*&\s*a\b`,must:!0,fail:`scanf needs the address of a: &a`},{kind:`src`,label:`%lf for a double in scanf`,re:Ml`scanf\s*\(\s*"%lf"`,must:!0,fail:`Read a double with %lf (with %f scanf writes a float into a double – wrong value).`,strings:!0},{kind:`contains`,label:`prompt is shown`,input:`2.5`,text:`Zahl`},{kind:`contains`,label:`prints a = 2.500 for input 2.5`,input:`2.5`,text:`a = 2.500`},{kind:`contains`,label:`prints a = -0.125 for input -0.125`,input:`-0.125`,text:`a = -0.125`}],hints:["Three lines: `printf(...)`, `scanf(...)`, `printf(...)`.",'The prompt: `printf("Zahl eingeben: ");`  Reading: `scanf("%lf", &a);`','Three decimals: `%.3f` – the number after the dot is the number of decimals: `printf("a = %.3f\\n", a);`']},{kind:`code`,id:`io-2`,title:`Mit 30 Stellen nach dem Punkt ausgeben`,text:["The exam wants the result *„mit 30 Stellen nach dem Punkt“*: that is `%.30f`. Try it with 0.1 – you will see that a `double` stores only the nearest binary number, about 15–16 digits are right, the rest is the exact value of that binary number.","The format `%e` prints the exponential form, e.g. `1.000000e-01`. Use it to print small numbers like ε."],task:["Read a `double x` (with a prompt), print it once with `%.30f` and once with `%e` – each on its own line."],starter:Fl(`    double x;

`),solution:Fl(`    double x;

    printf("x eingeben: ");
    scanf("%lf", &x);
    printf("%.30f\\n", x);
    printf("%e\\n", x);`),input:`0.1`,checks:[{kind:`src`,label:`prints with %.30f`,re:Ml`%\.30l?f`,must:!0,fail:`Use the format %.30f.`,strings:!0},{kind:`numbers`,label:`correct output for 0.1`,input:`0.1`},{kind:`numbers`,label:`correct output for 1e-12`,input:`1e-12`}],hints:['`printf("%.30f\\n", x);` prints 30 decimals.','Second line: `printf("%e\\n", x);`','Do not forget the prompt and `scanf("%lf", &x);` first.']},{kind:`code`,id:`io-3`,title:`Zahl und Genauigkeit einlesen`,text:["Most exam tasks read **two** inputs: the number and *„die gewünschte Genauigkeit“* ε. The user may type ε as `1e-10` – `%lf` understands that notation.","Declare all variables at the **top of the block** – C90 (`gcc -ansi`) does not allow declarations after statements."],task:["Read `a` and `eps` (each with its own prompt). Then print `a = <a mit 4 Stellen>, eps = <eps im Exponentialformat>`, e.g. `a = 2.0000, eps = 1.000000e-10`."],starter:Fl(`    /* declare a and eps here */

`),solution:Fl(`    double a, eps;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);
    printf("a = %.4f, eps = %e\\n", a, eps);`),input:`2
1e-10`,checks:[{kind:`src`,label:`two scanf calls (or one with two values)`,re:Ml`scanf[\s\S]*(scanf|%lf[^"]*%lf)`,must:!0,fail:`Read both values a and eps.`,strings:!0},{kind:`contains`,label:`prints a = 2.0000 for input 2`,input:`2
1e-10`,text:`a = 2.0000`},{kind:`contains`,label:`prints eps = 1.000000e-10`,input:`2
1e-10`,text:`eps = 1.000000e-10`},{kind:`contains`,label:`works with other values (3.25 / 0.001)`,input:`3.25
0.001`,text:`a = 3.2500, eps = 1.000000e-03`}],hints:["`double a, eps;` at the top of main.",'Two prompts and two `scanf("%lf", &…)`.','`printf("a = %.4f, eps = %e\\n", a, eps);`']},{kind:`code`,id:`io-4`,title:`Der Betrag einer Differenz: fabs`,text:["Every exam iteration stops when *„der Betrag der Differenz zweier aufeinanderfolgender Näherungswerte“* is smaller than ε. In C: `fabs(neu - alt) < eps`. `fabs` is in `<math.h>` and works on `double`.","**Careful:** `abs()` is for `int` only – `abs(0.5)` would give 0."],task:["Read `x`, `y` and `eps`. Print `nah` if $|x - y| < \\varepsilon$, otherwise `weit`."],starter:`#include <stdio.h>

int main(void)
{
    double x, y, eps;

    printf("x: ");
    scanf("%lf", &x);
    printf("y: ");
    scanf("%lf", &y);
    printf("eps: ");
    scanf("%lf", &eps);

    /* compare here */

    return 0;
}
`,solution:`#include <stdio.h>
#include <math.h>

int main(void)
{
    double x, y, eps;

    printf("x: ");
    scanf("%lf", &x);
    printf("y: ");
    scanf("%lf", &y);
    printf("eps: ");
    scanf("%lf", &eps);

    if (fabs(x - y) < eps)
        printf("nah\\n");
    else
        printf("weit\\n");
    return 0;
}
`,input:`1
1.0005
0.001`,checks:[{kind:`src`,label:`uses fabs`,re:Ml`\bfabs\s*\(`,must:!0,fail:`Use fabs(x - y) for the absolute value.`},{kind:`src`,label:`includes <math.h>`,re:Ml`#include\s*<math\.h>`,must:!0,fail:`fabs needs #include <math.h>.`},{kind:`contains`,label:`1 and 1.0005 with ε = 0.001 → nah`,input:`1
1.0005
0.001`,text:`nah`},{kind:`contains`,label:`1.0005 and 1 → also nah (absolute value!)`,input:`1.0005
1
0.001`,text:`nah`},{kind:`contains`,label:`1 and 1.1 → weit`,input:`1
1.1
0.001`,text:`weit`},{kind:`contains`,label:`1 and 1.1 → not nah`,input:`1
1.1
0.001`,text:`nah`,not:!0}],hints:["Add `#include <math.h>` at the top.","`if (fabs(x - y) < eps) … else …`",'`if (fabs(x - y) < eps) printf("nah\\n"); else printf("weit\\n");`']}]},{id:`loop`,title:`2 · Die Iterationsschleife`,exam:`Aufgabe 1`,goal:`Write the do-while loop with alt/neu, the stop test and the counter – the heart of every Aufgabe 1.`,steps:[{kind:`code`,id:`loop-1`,title:`Wiederholen, bis es klein genug ist`,text:["A loop that runs **at least once** and tests at the end is a `do { … } while (bedingung);` (fußgesteuert). The loop **continues while the condition is true** – so you write the opposite of the stop rule: stop when `x < eps` ⇒ continue `while (x >= eps)`.","Count the passes with an `int` that starts at 0 and gets `anzahl++` in every pass."],task:["Read `eps`. Start with `x = 1.0` and halve `x` until `x < eps`. Print `x` with `%e` and the number of halvings, e.g. for ε = 0.001: `x = 9.765625e-04` and `Schritte: 10`."],starter:Fl(`    double x = 1.0, eps;
    int anzahl = 0;

    printf("eps: ");
    scanf("%lf", &eps);

    /* loop here */

`),solution:Fl(`    double x = 1.0, eps;
    int anzahl = 0;

    printf("eps: ");
    scanf("%lf", &eps);

    do {
        x = x / 2.0;
        anzahl++;
    } while (x >= eps);

    printf("x = %e\\n", x);
    printf("Schritte: %d\\n", anzahl);`),input:`0.001`,checks:[{kind:`src`,label:`uses a loop`,re:Ml`\b(while|for)\b`,must:!0,fail:`You need a loop (do-while, while or for).`},{kind:`numbers`,label:`ε = 0.001 → 10 halvings`,input:`0.001`},{kind:`numbers`,label:`ε = 1e-6 → 20 halvings`,input:`1e-6`},{kind:`numbers`,label:`ε = 0.3 → 2 halvings`,input:`0.3`}],hints:["Shape: `do { … } while (…);` – the semicolon after `while (…)` is required.","In the body: `x = x / 2.0;` and `anzahl++;`","The condition says when to go on: `} while (x >= eps);`"]},{kind:`code`,id:`loop-2`,title:`Heron: alt und neu`,text:["For an iteration you need **two** values: the previous approximation `alt` and the new one `neu`. At the start of each pass the new value becomes the old one:","`alt = neu;  neu = <Formel mit alt>;  anzahl++;`  and the loop goes on while `fabs(neu - alt) >= eps`.",`Heron's formula: $x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{a}{x_n}\\right)$ with $x_0 = a$.`],task:["Complete the loop: compute $\\sqrt{a}$ with Heron until two successive values differ by less than ε. Print `Wurzel: ` with **30 decimals** and `Iterationen: ` with the count."],starter:`#include <stdio.h>
#include <math.h>

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = a;
    /* the do-while loop */

    /* the two outputs */

    return 0;
}
`,solution:`#include <stdio.h>
#include <math.h>

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = a;
    do {
        alt = neu;
        neu = (alt + a / alt) / 2.0;
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Wurzel: %.30f\\n", neu);
    printf("Iterationen: %d\\n", anzahl);
    return 0;
}
`,input:`2
1e-12`,checks:[{kind:`src`,label:`stop test with fabs`,re:Ml`fabs\s*\(`,must:!0,fail:`The loop must test fabs(neu - alt).`},{kind:`iter`,label:`√2 with ε = 1e-12: value and count`,input:`2
1e-12`},{kind:`iter`,label:`√10 with ε = 1e-9: value and count`,input:`10
1e-9`},{kind:`src`,label:`prints with %.30f`,re:Ml`%\.30l?f`,must:!0,fail:`Print the result with %.30f.`,strings:!0}],hints:["Inside the loop, the first line is `alt = neu;`","Then `neu = (alt + a / alt) / 2.0;` and `anzahl++;`",'End: `} while (fabs(neu - alt) >= eps);` then `printf("Wurzel: %.30f\\n", neu);` and `printf("Iterationen: %d\\n", anzahl);`']},{kind:`code`,id:`loop-3`,title:`Eine Reihe aufsummieren`,text:[`With a **series** the approximation is the partial sum $S_n = s_0 + s_1 + \\dots + s_n$. Two successive partial sums differ by exactly the new summand – so the loop adds summands until the change is smaller than ε.`,"Here: the geometric series $\\sum_{k=0}^{\\infty} q^k = \\frac{1}{1-q}$ for $|q| < 1$. Each summand is the previous one times $q$ – no `pow` needed."],task:["Read `q` and `eps`. Sum $1 + q + q^2 + \\dots$ (start: sum 0, summand 1) until two successive sums differ by less than ε. Print the sum with `%.30f` and `Iterationen: ` (number of summands added)."],starter:`#include <stdio.h>
#include <math.h>

int main(void)
{
    double q, eps, alt, neu = 0.0, summand = 1.0;
    int anzahl = 0;

    printf("q eingeben: ");
    scanf("%lf", &q);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    /* loop */

    return 0;
}
`,solution:`#include <stdio.h>
#include <math.h>

int main(void)
{
    double q, eps, alt, neu = 0.0, summand = 1.0;
    int anzahl = 0;

    printf("q eingeben: ");
    scanf("%lf", &q);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = neu;
        neu = alt + summand;
        summand = summand * q;
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Summe: %.30f\\n", neu);
    printf("Iterationen: %d\\n", anzahl);
    return 0;
}
`,input:`0.5
1e-10`,checks:[{kind:`iter`,label:`q = 0.5, ε = 1e-10 (sum → 2)`,input:`0.5
1e-10`},{kind:`iter`,label:`q = −0.8, ε = 1e-8 (sum → 0.5555…)`,input:`-0.8
1e-8`},{kind:`src`,label:`no pow() needed`,re:Ml`\bpow\s*\(`,must:!1,fail:`Multiply the summand by q instead of calling pow – shorter and exact enough.`}],hints:["Pattern: `alt = neu; neu = alt + summand; summand = summand * q; anzahl++;`","Condition: `while (fabs(neu - alt) >= eps);`",'Output: `printf("Summe: %.30f\\n", neu); printf("Iterationen: %d\\n", anzahl);`']},{kind:`code`,id:`loop-4`,title:`Summand aus dem vorigen Summanden (Taylor)`,text:["Taylor series contain factorials and powers. Computing $k!$ separately overflows quickly (13! does not fit into an `int`) and is slow. The trick of nearly every exam series: compute each summand **from the previous one**.",`For the cosine $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$ the step from summand $t_{k-1}$ to $t_k$ is $t_k = -t_{k-1}\\cdot\\frac{x^2}{(2k-1)\\,(2k)}$ with $t_0 = 1$.`],task:["Read `x` and `eps`. Compute $\\cos x$ with this series until two successive partial sums differ by less than ε. Print `cos(x): ` with `%.30f` and `Iterationen: ` (number of summands added after $t_0$)."],starter:`#include <stdio.h>
#include <math.h>

int main(void)
{
    double x, eps, alt, neu, t;
    int k = 0;

    printf("x eingeben: ");
    scanf("%lf", &x);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    t = 1.0;
    neu = t;
    /* loop: k++, new t from old t, add it */

    return 0;
}
`,solution:`#include <stdio.h>
#include <math.h>

int main(void)
{
    double x, eps, alt, neu, t;
    int k = 0;

    printf("x eingeben: ");
    scanf("%lf", &x);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    t = 1.0;
    neu = t;
    do {
        alt = neu;
        k++;
        t = -t * x * x / ((2.0 * k - 1.0) * (2.0 * k));
        neu = alt + t;
    } while (fabs(neu - alt) >= eps);

    printf("cos(x): %.30f\\n", neu);
    printf("Iterationen: %d\\n", k);
    return 0;
}
`,input:`1
1e-12`,checks:[{kind:`iter`,label:`x = 1, ε = 1e-12 (cos 1 = 0.5403…)`,input:`1
1e-12`},{kind:`iter`,label:`x = 3, ε = 1e-10`,input:`3
1e-10`},{kind:`src`,label:`does not call cos()`,re:Ml`\bcos\s*\(`,must:!1,fail:`The point is to compute it with the series – do not call cos().`}],hints:["Inside the loop: `alt = neu; k++;` then the new summand, then `neu = alt + t;`","Use doubles for the denominator so nothing is cut off: `(2.0 * k - 1.0) * (2.0 * k)`","`t = -t * x * x / ((2.0 * k - 1.0) * (2.0 * k));`"]},{kind:`code`,id:`loop-5`,title:`Fehlersuche: typische Klausurfehler`,text:[`This program is meant to compute $\\sqrt{a}$ with Heron, but it contains **five** typical exam mistakes. It compiles – but the results are wrong or it never stops.`,"Look for: a wrong data type, a wrong `scanf` format, a wrong loop condition, a missing counter, and a global variable (not allowed)."],task:[`Fix the program so that it prints the correct root with 30 decimals and the iteration count – without global variables.`],starter:`#include <stdio.h>
#include <math.h>

int anzahl = 0;

int main(void)
{
    float a;
    double eps, alt, neu;

    printf("Zahl a eingeben: ");
    scanf("%f", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%f", &eps);

    neu = a;
    do {
        alt = neu;
        neu = (alt + a / alt) / 2.0;
    } while (fabs(neu - alt) < eps);

    printf("Wurzel: %.30f\\n", neu);
    printf("Iterationen: %d\\n", anzahl);
    return 0;
}
`,solution:`#include <stdio.h>
#include <math.h>

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = a;
    do {
        alt = neu;
        neu = (alt + a / alt) / 2.0;
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Wurzel: %.30f\\n", neu);
    printf("Iterationen: %d\\n", anzahl);
    return 0;
}
`,input:`2
1e-12`,checks:[{kind:`noGlobals`,label:`no global variables`},{kind:`src`,label:`no float (not precise enough)`,re:Ml`\bfloat\b`,must:!1,fail:`float has only ~7 digits – use double.`},{kind:`src`,label:`scanf reads doubles with %lf`,re:Ml`scanf\s*\(\s*"%f"`,must:!1,fail:`scanf("%f", …) into a double stores garbage – use %lf.`,strings:!0},{kind:`iter`,label:`√2 with ε = 1e-12`,input:`2
1e-12`},{kind:`iter`,label:`√7 with ε = 1e-8`,input:`7
1e-8`}],hints:["Move `int anzahl = 0;` into main and change `float a` to `double a`.","Both scanf need `%lf`. The loop must go on while the difference is still **large**: `>=`.","And the counter never increases: add `anzahl++;` in the loop."]}]},{id:`func`,title:`3 · Eine Funktion – Hauptprogramm zuerst`,exam:`Aufgabe 1`,goal:`Put exactly one calculation into a function below main, with a prototype – then solve two complete exam tasks.`,steps:[{kind:`code`,id:`func-1`,title:`Prototyp oben, Funktion unter main`,text:["The exam says: *„Implementieren Sie zuerst das Hauptprogramm und darunter die Funktion“*. The compiler reads from top to bottom – so it must know the function before main calls it. That is what the **prototype** is for: the function head with a `;` above main.","`double heron_schritt(double x, double a);`  ← prototype  …  `int main(void) { … }`  …  `double heron_schritt(double x, double a) { return …; }`",`Only one own function is allowed besides main – and **no global variables**: everything the function needs comes in as parameters.`],task:["Rewrite the Heron program: one Heron step goes into `double heron_schritt(double x, double a)` **below** main; main calls it in the loop."],starter:`#include <stdio.h>
#include <math.h>

/* prototype here */

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = a;
    do {
        alt = neu;
        neu = (alt + a / alt) / 2.0;   /* <- call your function instead */
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Wurzel: %.30f\\n", neu);
    printf("Iterationen: %d\\n", anzahl);
    return 0;
}

/* the function here */
`,solution:`#include <stdio.h>
#include <math.h>

double heron_schritt(double x, double a);

int main(void)
{
    double a, eps, alt, neu;
    int anzahl = 0;

    printf("Zahl a eingeben: ");
    scanf("%lf", &a);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    neu = a;
    do {
        alt = neu;
        neu = heron_schritt(alt, a);
        anzahl++;
    } while (fabs(neu - alt) >= eps);

    printf("Wurzel: %.30f\\n", neu);
    printf("Iterationen: %d\\n", anzahl);
    return 0;
}

double heron_schritt(double x, double a)
{
    return (x + a / x) / 2.0;
}
`,input:`2
1e-12`,checks:[{kind:`oneFunction`,label:`exactly one own function`},{kind:`mainFirst`,label:`main above the function`},{kind:`src`,label:`main calls heron_schritt`,re:Ml`heron_schritt\s*\(\s*\w+\s*,\s*\w+\s*\)\s*;`,must:!0,fail:`Call the function in the loop: neu = heron_schritt(alt, a);`},{kind:`noGlobals`,label:`no global variables`},{kind:`iter`,label:`√2 with ε = 1e-12`,input:`2
1e-12`}],hints:["Prototype above main: `double heron_schritt(double x, double a);`","In the loop: `neu = heron_schritt(alt, a);`","Below main: `double heron_schritt(double x, double a) { return (x + a / x) / 2.0; }`"]},{kind:`code`,id:`func-2`,title:`Zwei Werte ändern: Zeigerparameter`,text:["A function can `return` only **one** value. Some iterations update two values at once – then the function gets their **addresses** and changes them through pointers (call by reference): `void schritt(double *a, double *b)` and in main `schritt(&a, &b);`.","Inside: read the old values **first** into local variables, then write: `alt_a = *a; alt_b = *b; *a = …; *b = …;` – otherwise the second formula already sees the new `*a`.",`Here: the arithmetic-harmonic mean. $a_{n+1} = \\frac{a_n + b_n}{2}$, $b_{n+1} = \\frac{2\\,a_n b_n}{a_n + b_n}$ – both converge to $\\sqrt{a_0 b_0}$.`],task:["Write `void schritt(double *a, double *b)` below main. main reads $a_0$, $b_0$ and ε, calls `schritt(&a, &b)` until two successive values of $a$ differ by less than ε, prints `Mittel: ` (value of a, 30 decimals) and `Iterationen: `."],starter:`#include <stdio.h>
#include <math.h>

void schritt(double *a, double *b);

int main(void)
{
    double a, b, eps, alt;
    int anzahl = 0;

    printf("a0 eingeben: ");
    scanf("%lf", &a);
    printf("b0 eingeben: ");
    scanf("%lf", &b);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    /* loop: alt = a; schritt(...); anzahl++; */

    return 0;
}

void schritt(double *a, double *b)
{
    /* read the old values first, then write both */
}
`,solution:`#include <stdio.h>
#include <math.h>

void schritt(double *a, double *b);

int main(void)
{
    double a, b, eps, alt;
    int anzahl = 0;

    printf("a0 eingeben: ");
    scanf("%lf", &a);
    printf("b0 eingeben: ");
    scanf("%lf", &b);
    printf("Gewuenschte Genauigkeit eingeben: ");
    scanf("%lf", &eps);

    do {
        alt = a;
        schritt(&a, &b);
        anzahl++;
    } while (fabs(a - alt) >= eps);

    printf("Mittel: %.30f\\n", a);
    printf("Iterationen: %d\\n", anzahl);
    return 0;
}

void schritt(double *a, double *b)
{
    double alt_a = *a, alt_b = *b;

    *a = (alt_a + alt_b) / 2.0;
    *b = 2.0 * alt_a * alt_b / (alt_a + alt_b);
}
`,input:`1
4
1e-12`,checks:[{kind:`src`,label:`calls schritt(&a, &b)`,re:Ml`schritt\s*\(\s*&\s*a\s*,\s*&\s*b\s*\)`,must:!0,fail:`Pass the addresses: schritt(&a, &b);`},{kind:`src`,label:`the function writes through the pointers`,re:Ml`\*\s*a\s*=[^=]`,must:!0,fail:`Write the new value through the pointer: *a = …`},{kind:`iter`,label:`a0 = 1, b0 = 4 → √4 = 2`,input:`1
4
1e-12`},{kind:`iter`,label:`a0 = 2, b0 = 8 → 4`,input:`2
8
1e-10`},{kind:`oneFunction`,label:`exactly one own function`},{kind:`noGlobals`,label:`no global variables`}],hints:["In main: `do { alt = a; schritt(&a, &b); anzahl++; } while (fabs(a - alt) >= eps);`","In the function, first: `double alt_a = *a, alt_b = *b;`","Then `*a = (alt_a + alt_b) / 2.0;` and `*b = 2.0 * alt_a * alt_b / (alt_a + alt_b);`"]},{kind:`code`,id:`func-3`,title:`Klausuraufgabe: ln(x) mit Newton`,text:[`Now a **complete exam task** – graded like Aufgabe 1 (30 points). All requirements: prompts, iteration until $|y_{n+1} - y_n| < \\varepsilon$, double, count, one function below main, 30 decimals, iteration count, no globals, C90.`,Nl.intro,`$y_0 = 1$,  $y_{n+1} = y_n - 1 + x\\,e^{-y_n}$,  $\\ln x \\approx y_n$`,Nl.fn],task:["Write the whole program. Inputs: the number x > 0 and the accuracy (in this order). Use `exp()` from `<math.h>`."],starter:`#include <stdio.h>
#include <math.h>

`,solution:Nl.solution,input:`2
1e-12`,checks:[{kind:`exam`,label:`Aufgabe 1 grading (30 P)`,task:Nl}],hints:[`Copy the shape of your Heron program: prototype, main with two prompts and the do-while, function below.`,"Start with `neu = 1.0;` – in the loop `neu = newton_schritt(alt, x);`","The function: `double newton_schritt(double y, double x) { return y - 1.0 + x * exp(-y); }`"]},{kind:`code`,id:`func-4`,title:`Klausuraufgabe: Wurzel nach Halley`,text:[`The second complete exam task – same shape, different formula. Try to write it **without** looking at your earlier steps: you have about 25 minutes for this in the exam.`,Pl.intro,`$x_0 = a$,  $x_{n+1} = x_n \\cdot \\frac{x_n^2 + 3a}{3x_n^2 + a}$`,Pl.fn],task:[`Write the whole program. Inputs: the number a and the accuracy.`],starter:`#include <stdio.h>
#include <math.h>

`,solution:Pl.solution,input:`2
1e-12`,checks:[{kind:`exam`,label:`Aufgabe 1 grading (30 P)`,task:Pl}],hints:[`Same skeleton as Heron – only the function body changes.`,"Use `x * x` instead of pow, and `3.0 * a` so nothing is computed as int.","`return x * (x * x + 3.0 * a) / (3.0 * x * x + a);`"]}]},{id:`read`,title:`4 · Zeiger lesen (Aufgabe 2)`,exam:`Aufgabe 2`,goal:`Predict exactly what pointer code prints – the skill that Aufgabe 2 tests.`,steps:[{kind:`predict`,id:`read-1`,title:`& und *`,text:["`p = &x` writes the house number of x on the note p. `*p` means: go to the house written on the note. So `*p = …` changes **x**."],code:Fl(`    int x = 5, y = 2;
    int *p = &x;

    *p = *p + 3;
    p = &y;
    *p = *p * x;
    printf("%d %d %d\\n", x, y, *p);`),question:`Was gibt das Programm aus?`,hints:["After `*p = *p + 3;` x is 8.","Now p points to y: `*p = *p * x` means y = 2 · 8.",`So x = 8, y = 16 and *p is y.`],explain:["`*p` is always the variable p currently points to: first x, after `p = &y` it is y."]},{kind:`predict`,id:`read-2`,title:`Zeigerarithmetik im Feld`,text:["`p + 2` is the address **two elements** further (not two bytes). `*(p + 2)` is the same as `p[2]`; `p[-1]` is the element before p."],code:Fl(`    int a[5] = {2, 4, 6, 8, 10};
    int *p = a + 1;

    printf("%d %d %d\\n", *p, *(p + 2), p[-1]);
    p++;
    printf("%d %d\\n", *p * 2, (int)(p - a));`),question:`Was gibt das Programm aus?`,hints:["`a + 1` points to a[1] = 4.","`*(p + 2)` = a[3] = 8, `p[-1]` = a[0] = 2.","After `p++` p points to a[2] = 6; `p - a` counts elements: 2."],explain:[`Pointer + n moves by n elements (n · sizeof(int) bytes). The difference of two pointers is the number of elements between them.`]},{kind:`predict`,id:`read-3`,title:`*(b++) /= … – das Klausurmuster`,text:["The exam's line `*(b++) /= len;` does two things: divide the element b points to, then move b one element on. `for (i = 0; ; ++i) { if (i >= n) break; … }` is a loop without condition that is left with `break` – it runs n times."],code:Fl(`    double B[4] = {2.0, 6.0, 1.0, 5.0};
    double *b = B;
    int i;

    for (i = 0; ; ++i) {
        if (i >= 4) break;
        *(b++) /= 4.0;
    }
    printf("%.2f %.2f %.2f %.2f\\n", B[0], B[1], B[2], B[3]);
    printf("%d\\n", (int)(b - B));`),question:`Was gibt das Programm aus?`,hints:[`The loop runs for i = 0, 1, 2, 3 and stops at i = 4.`,`Every element is divided by 4: 2/4, 6/4, 1/4, 5/4.`,"b moved 4 times, so `b - B` = 4 (it points just behind the array)."],explain:["`*(b++)` uses the old address, then b++ moves on – so each pass divides the next element. Only the local pointer b moves; the array name B still points to the start."]},{kind:`predict`,id:`read-4`,title:`*p++ oder (*p)++?`,text:["`*p++` reads the value, then moves the **pointer** (++ binds stronger than *, but as postfix it acts after the read). `(*p)++` increases the **value** p points to."],code:Fl(`    int a[3] = {1, 5, 9};
    int *p = a;
    int x, y;

    x = *p++;
    y = (*p)++;
    printf("%d %d %d %d\\n", x, y, a[1], *p);`),question:`Was gibt das Programm aus?`,hints:["`x = *p++`: x = a[0] = 1, then p points to a[1].","`y = (*p)++`: y gets the old a[1] = 5, then a[1] becomes 6.",`p still points to a[1], so *p = 6.`],explain:[`Postfix ++ always gives the old value and changes afterwards – once the pointer (*p++), once the value ((*p)++).`]},{kind:`predict`,id:`read-5`,title:`call by value und call by reference`,text:[`A normal parameter is a **copy**. A pointer parameter carries a house number – through it the function changes the caller's variable.`],code:`#include <stdio.h>

void f(int a, int *b)
{
    a = a + 10;
    *b = *b + a;
    printf("in f: %d %d\\n", a, *b);
}

int main(void)
{
    int x = 1, y = 2;

    f(x, &y);
    printf("main: %d %d\\n", x, y);
    f(y, &x);
    printf("main: %d %d\\n", x, y);
    return 0;
}
`,question:`Was gibt das Programm aus?`,hints:[`First call: a is a copy of x (1) → 11; *b is y: 2 + 11 = 13. x stays 1.`,`Second call: a is a copy of y (13) → 23; *b is x: 1 + 23 = 24.`,`Four lines: in f, main, in f, main.`],explain:[`Only the variable passed with & can change: first y, then x. The copies a never affect main.`]},{kind:`predict`,id:`read-6`,title:`const double *a und *(a + i) * a[i]`,text:["This is the first loop of the exam's `vector_skalierung`: `*(a + i)` and `a[i]` are the same element – the product is its square. `const` means the function only reads through a."],code:`#include <stdio.h>
#include <math.h>

double laenge(const double *a, double *b, int n)
{
    double len = 0.0;
    int i;

    for (i = 0; i < n; ++i) {
        *(b + i) = a[i];
        len += a[i] * a[i];
        printf("%.4f ", *(a + i) * a[i]);
    }
    printf("\\n");
    return sqrt(len);
}

int main(void)
{
    double A[3] = {2.0, 1.0, 2.0}, B[3];

    A[1] = A[0] + A[2];
    printf("%.2f\\n", laenge(A, B, 3));
    printf("%.1f\\n", B[1]);
    return 0;
}
`,question:`Was gibt das Programm aus?`,hints:[`First A[1] = 2 + 2 = 4, so A = {2, 4, 2}.`,`The loop prints the squares 4, 16, 4 with 4 decimals and adds them: 24.`,`√24 ≈ 4.90; B is a copy of A, so B[1] = 4.0.`],explain:["Lines with `printf` inside the function print **before** main's printf finishes – the call is evaluated first."]},{kind:`predict`,id:`read-7`,title:`Zeiger auf Zeiger`,text:["`int **pp = &p;` – pp holds the address of the pointer p. `*pp` is p, `**pp` is what p points to (Übung 23)."],code:Fl(`    int wert = 1234, ander = 7;
    int *p = &wert;
    int **pp = &p;

    **pp = 99;
    *pp = &ander;
    **pp = **pp + 1;
    printf("%d %d %d\\n", wert, ander, *p);`),question:`Was gibt das Programm aus?`,hints:["`**pp = 99` changes wert (pp → p → wert).","`*pp = &ander` changes p itself: now p points to ander.","`**pp = **pp + 1` is ander = 8; *p is ander."],explain:[`Each * goes one note further: pp → p → variable. Changing *pp bends the pointer p.`]},{kind:`predict`,id:`read-8`,title:`Strukturen über Zeiger`,text:["`z->x` is the component x of the struct z points to – short for `(*z).x`. `z++` moves by a whole struct."],code:`#include <stdio.h>

struct punkt {
    int x;
    int y;
};

int main(void)
{
    struct punkt feld[3] = {{1, 2}, {3, 4}, {5, 6}};
    struct punkt *z = feld;

    z->x = 10;
    z++;
    (*z).y = z->x * 2;
    z++;
    printf("%d %d %d %d\\n", feld[0].x, feld[1].y, z->x, (int)(z - feld));
    return 0;
}
`,question:`Was gibt das Programm aus?`,hints:["`z->x = 10` changes feld[0].x.","After `z++` z is at feld[1]: y = 3 · 2 = 6.","After the second `z++` z is at feld[2] (x = 5), two elements from the start."],explain:["Pointer arithmetic counts whole structs; `->` and `(*z).` are the same access."]}]},{id:`write`,title:`5 · Zeiger schreiben`,exam:`Aufgabe 1 & 2`,goal:`Write small functions that work on arrays and variables through pointers.`,steps:[{kind:`code`,id:`write-1`,title:`Feld mit Zeigerarithmetik skalieren`,text:["An array is passed as the address of its first element: `double *v`. Element i is `*(v + i)` (the same as `v[i]`). The function works directly on the caller's array – nothing is returned."],task:["Write `void skaliere(double *v, int n, double f)` that multiplies every element by f. Use `*(v + i)` (pointer notation)."],starter:`#include <stdio.h>

void skaliere(double *v, int n, double f);

int main(void)
{
    double a[4] = {1.0, -2.0, 0.5, 4.0};
    int i;

    skaliere(a, 4, 3.0);
    for (i = 0; i < 4; i++)
        printf("%.2f ", a[i]);
    printf("\\n");
    skaliere(a + 2, 2, -1.0);
    for (i = 0; i < 4; i++)
        printf("%.2f ", a[i]);
    printf("\\n");
    return 0;
}

void skaliere(double *v, int n, double f)
{
    /* your loop */
}
`,solution:`#include <stdio.h>

void skaliere(double *v, int n, double f);

int main(void)
{
    double a[4] = {1.0, -2.0, 0.5, 4.0};
    int i;

    skaliere(a, 4, 3.0);
    for (i = 0; i < 4; i++)
        printf("%.2f ", a[i]);
    printf("\\n");
    skaliere(a + 2, 2, -1.0);
    for (i = 0; i < 4; i++)
        printf("%.2f ", a[i]);
    printf("\\n");
    return 0;
}

void skaliere(double *v, int n, double f)
{
    int i;

    for (i = 0; i < n; i++)
        *(v + i) = *(v + i) * f;
}
`,checks:[{kind:`output`,label:`correct array after both calls`},{kind:`src`,label:`uses pointer notation *(v + i) or *v`,re:Ml`\*\s*\(\s*v\s*\+|\*\s*v\b`,must:!0,fail:`Use *(v + i) instead of v[i] – that is what the exam trains.`}],hints:["You need `int i;` and a for loop from 0 to n − 1.","Element i: `*(v + i)`","`for (i = 0; i < n; i++) *(v + i) = *(v + i) * f;`"]},{kind:`code`,id:`write-2`,title:`Auf Länge 1 normieren`,text:["The exam's `vector_skalierung` normalises a vector: divide every element by the length $|a| = \\sqrt{\\sum a_i^2}$. Afterwards the vector has length 1.","The input `const double *a` is only read; the result goes into `double *b`. If the length is 0, nothing can be divided – return early."],task:["Write `double normiere(const double *a, double *b, int n)`: compute the length, store `a[i] / len` in `b[i]`, return the length (return 0 and leave b untouched if the length is 0)."],starter:`#include <stdio.h>
#include <math.h>

double normiere(const double *a, double *b, int n);

int main(void)
{
    double A[3] = {3.0, 0.0, 4.0}, B[3] = {0.0, 0.0, 0.0};
    double C[2] = {0.0, 0.0}, D[2] = {9.0, 9.0};
    int i;

    printf("len = %.3f\\n", normiere(A, B, 3));
    for (i = 0; i < 3; i++)
        printf("%.3f ", B[i]);
    printf("\\nlen = %.3f\\n", normiere(C, D, 2));
    printf("%.1f %.1f\\n", D[0], D[1]);
    return 0;
}

double normiere(const double *a, double *b, int n)
{
    /* 1. length  2. if 0: return 0  3. divide */
}
`,solution:`#include <stdio.h>
#include <math.h>

double normiere(const double *a, double *b, int n);

int main(void)
{
    double A[3] = {3.0, 0.0, 4.0}, B[3] = {0.0, 0.0, 0.0};
    double C[2] = {0.0, 0.0}, D[2] = {9.0, 9.0};
    int i;

    printf("len = %.3f\\n", normiere(A, B, 3));
    for (i = 0; i < 3; i++)
        printf("%.3f ", B[i]);
    printf("\\nlen = %.3f\\n", normiere(C, D, 2));
    printf("%.1f %.1f\\n", D[0], D[1]);
    return 0;
}

double normiere(const double *a, double *b, int n)
{
    double len = 0.0;
    int i;

    for (i = 0; i < n; i++)
        len += *(a + i) * *(a + i);
    len = sqrt(len);
    if (len == 0.0)
        return 0.0;
    for (i = 0; i < n; i++)
        *(b + i) = *(a + i) / len;
    return len;
}
`,checks:[{kind:`output`,label:`(3, 0, 4) → length 5 and (0.6, 0, 0.8); zero vector left alone`},{kind:`src`,label:`uses sqrt`,re:Ml`\bsqrt\s*\(`,must:!0,fail:`The length is sqrt of the sum of squares.`}],hints:["First loop: `len += *(a + i) * *(a + i);` then `len = sqrt(len);`","`if (len == 0.0) return 0.0;` before dividing.","Second loop: `*(b + i) = *(a + i) / len;` – and finally `return len;`"]},{kind:`code`,id:`write-3`,title:`Zwei Variablen tauschen`,text:["To swap the caller's variables the function needs their addresses. The swap itself needs a helper variable: `h = *a; *a = *b; *b = h;`."],task:["Write `void tausche(int *a, int *b)` and complete main so that it calls it with `x` and `y`."],starter:`#include <stdio.h>

void tausche(int *a, int *b);

int main(void)
{
    int x = 3, y = 8;

    /* call tausche here */

    printf("x = %d, y = %d\\n", x, y);
    return 0;
}

void tausche(int *a, int *b)
{
}
`,solution:`#include <stdio.h>

void tausche(int *a, int *b);

int main(void)
{
    int x = 3, y = 8;

    tausche(&x, &y);

    printf("x = %d, y = %d\\n", x, y);
    return 0;
}

void tausche(int *a, int *b)
{
    int h;

    h = *a;
    *a = *b;
    *b = h;
}
`,checks:[{kind:`output`,label:`prints x = 8, y = 3`},{kind:`src`,label:`called with addresses &x, &y`,re:Ml`tausche\s*\(\s*&\s*x\s*,\s*&\s*y\s*\)`,must:!0,fail:`Call tausche(&x, &y) – with the addresses.`}],hints:["In main: `tausche(&x, &y);`","In the function: `int h;` as helper.","`h = *a; *a = *b; *b = h;`"]},{kind:`code`,id:`write-4`,title:`Minimum und Maximum über Zeiger zurückgeben`,text:[`Two results at once: the function writes them through two pointer parameters. Start both with the first element, then compare every other one.`],task:["Write `void minmax(const int *a, int n, int *min, int *max)` – walk through the array with a pointer `p` from `a + 1` to `a + n`."],starter:`#include <stdio.h>

void minmax(const int *a, int n, int *min, int *max);

int main(void)
{
    int w[6] = {12, -3, 25, 7, -8, 19};
    int klein, gross;

    minmax(w, 6, &klein, &gross);
    printf("min = %d, max = %d\\n", klein, gross);
    minmax(w + 2, 2, &klein, &gross);
    printf("min = %d, max = %d\\n", klein, gross);
    return 0;
}

void minmax(const int *a, int n, int *min, int *max)
{
}
`,solution:`#include <stdio.h>

void minmax(const int *a, int n, int *min, int *max);

int main(void)
{
    int w[6] = {12, -3, 25, 7, -8, 19};
    int klein, gross;

    minmax(w, 6, &klein, &gross);
    printf("min = %d, max = %d\\n", klein, gross);
    minmax(w + 2, 2, &klein, &gross);
    printf("min = %d, max = %d\\n", klein, gross);
    return 0;
}

void minmax(const int *a, int n, int *min, int *max)
{
    const int *p;

    *min = *max = *a;
    for (p = a + 1; p < a + n; p++) {
        if (*p < *min) *min = *p;
        if (*p > *max) *max = *p;
    }
}
`,checks:[{kind:`output`,label:`min/max of the whole array and of w[2], w[3]`},{kind:`src`,label:`writes through *min and *max`,re:Ml`\*\s*min\s*=`,must:!0,fail:`Store the result with *min = … (through the pointer).`}],hints:["Start: `*min = *max = *a;`","Loop: `const int *p; for (p = a + 1; p < a + n; p++)`","In the loop: `if (*p < *min) *min = *p; if (*p > *max) *max = *p;`"]},{kind:`code`,id:`write-5`,title:`Zeichen zählen bis '\\0'`,text:["A string ends with the character `'\\0'`. A pointer walks through it: `while (*s != '\\0') { …; s++; }` – no length needed."],task:["Write `int zaehle(const char *s, char c)` that returns how often c occurs in s."],starter:`#include <stdio.h>

int zaehle(const char *s, char c);

int main(void)
{
    char text[] = "Duesseldorf ist eine Stadt";

    printf("%d\\n", zaehle(text, 's'));
    printf("%d\\n", zaehle(text, 'e'));
    printf("%d\\n", zaehle(text + 12, 't'));
    printf("%d\\n", zaehle("", 'x'));
    return 0;
}

int zaehle(const char *s, char c)
{
    return 0;
}
`,solution:`#include <stdio.h>

int zaehle(const char *s, char c);

int main(void)
{
    char text[] = "Duesseldorf ist eine Stadt";

    printf("%d\\n", zaehle(text, 's'));
    printf("%d\\n", zaehle(text, 'e'));
    printf("%d\\n", zaehle(text + 12, 't'));
    printf("%d\\n", zaehle("", 'x'));
    return 0;
}

int zaehle(const char *s, char c)
{
    int n = 0;

    while (*s != '\\0') {
        if (*s == c)
            n++;
        s++;
    }
    return n;
}
`,checks:[{kind:`output`,label:`counts s, e, t (from index 12) and the empty string`},{kind:`src`,label:`loops until '\\0' with the pointer`,re:Ml`\*\s*s\b`,must:!0,fail:`Walk with the pointer: while (*s != '\\0') … s++;`}],hints:["`int n = 0;` as counter.","`while (*s != '\\0') { … s++; }`","In the loop: `if (*s == c) n++;` and finally `return n;`"]}]},{id:`theory`,title:`6 · Werte bestimmen (Aufgabe 3)`,exam:`Aufgabe 3`,goal:`The value questions of Aufgabe 3: arrays, integer arithmetic, bit operations, ++ and logic.`,steps:[{kind:`predict`,id:`th-1`,title:`2D-Feld: Zeile und Spalte`,text:["`int B[2][3]` has **2 rows** with **3 columns**. B[i][j] is row i, column j – both start at 0. In memory the rows lie one after another (row-major)."],code:Fl(`    int B[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int *p = &B[0][0];

    printf("%d %d\\n", B[0][1], B[1][2]);
    printf("%d %d\\n", *(p + 4), B[1][0] + B[0][2]);`),question:`Was gibt das Programm aus?`,hints:[`B[0][1] is row 0, column 1 → 2. B[1][2] is the last element → 6.`,`p + 4 is the fifth int from the start: 1 2 3 4 **5**.`,`B[1][0] + B[0][2] = 4 + 3.`],explain:[`Element B[i][j] is number i·3 + j from the start – that is why *(p + 4) = B[1][1].`]},{kind:`predict`,id:`th-2`,title:`Ganzzahldivision, Modulo und Cast`,text:["With two `int`s, `/` cuts off the decimals: `7 / 2 = 3`. `%` is the remainder. `(int) 3.99` cuts off too (no rounding). Precedence: `* / %` before `+ -`, left to right."],code:Fl(`    int a = -5 + 5 * 4 - 2;
    int b = 6 + 5 % 3 - 3;
    int c = (3 + 4) % 5 / 6;
    double d = 7 / 2;
    double e = (double) 7 / 2;

    printf("%d %d %d %.1f %.1f %d\\n", a, b, c, d, e, (int) 3.99);`),question:`Was gibt das Programm aus?`,hints:[`a = −5 + 20 − 2; b = 6 + 2 − 3.`,`c = 7 % 5 / 6 = 2 / 6 = 0 (integer).`,`d: 7 / 2 is computed as int (3) before it is stored; e: 7.0 / 2 = 3.5.`],explain:["Assigning to a double does not help – the division `7 / 2` is already done with ints. Cast one operand first."]},{kind:`predict`,id:`th-3`,title:`Bitoperationen`,text:["Write the numbers in binary and combine bit by bit: `&` both 1, `|` at least one 1, `^` exactly one 1. `<< n` multiplies by $2^n$, `>> n` divides."],code:Fl(`    int x = 7, y = 13;

    printf("%d %d %d\\n", x & y, x | y, x ^ y);
    printf("%d %d %d\\n", 23 & 19, 3 << 4, 100 >> 2);`),question:`Was gibt das Programm aus?`,hints:[`7 = 0111, 13 = 1101.`,`0111 & 1101 = 0101 = 5;  | = 1111 = 15;  ^ = 1010 = 10.`,`23 = 10111, 19 = 10011 → & = 10011 = 19. 3 · 16 = 48, 100 / 4 = 25.`],explain:[`The lecture's own question: 7 ^ 13 = 10 (Folie 158).`]},{kind:`predict`,id:`th-4`,title:`Vor- und Nachinkrement`,text:["`i++` gives the old value, then increments; `++i` increments first. Each line is evaluated completely before the next one."],code:Fl(`    int i = 5, j = 5, k, m;

    k = i++ * 2;
    m = ++j * 2;
    printf("%d %d %d %d\\n", i, j, k, m);
    k = i-- - --j;
    printf("%d %d %d\\n", i, j, k);`),question:`Was gibt das Programm aus?`,hints:[`k = 5 · 2 = 10, i becomes 6.  j becomes 6, m = 12.`,"Second part: `i--` gives 6 (i becomes 5), `--j` gives 5 (j becomes 5).",`k = 6 − 5 = 1.`],explain:[`Postfix: use, then change. Prefix: change, then use.`]},{kind:`predict`,id:`th-5`,title:`Logik und Kurzschlussauswertung`,text:["`&&` and `||` give 1 or 0 and are evaluated left to right **only as far as needed**: in `a && b`, b is skipped when a is 0; in `a || b`, b is skipped when a is ≠ 0 – so a `++` inside b may not happen."],code:Fl(`    int a = 0, b = 5, c;

    c = (a != 0) && (++b > 5);
    printf("%d %d\\n", c, b);
    c = (a == 0) || (++b > 5);
    printf("%d %d\\n", c, b);
    c = (a != 0) || (b++ > 5);
    printf("%d %d %d\\n", c, b, !a);`),question:`Was gibt das Programm aus?`,hints:[`Line 1: a != 0 is false → the right side is skipped, b stays 5.`,"Line 2: a == 0 is true → `||` is already true, ++b is skipped again.","Line 3: left is false, so `b++ > 5` runs: 5 > 5 is false (c = 0), then b = 6. !a = 1."],explain:["This is why `((a != 0) || (a == 0))` is true for every a – one side is always true."]},{kind:`predict`,id:`th-6`,title:`sizeof und Zeichenketten`,text:["On the lecture's machine: char 1, int 4, double 8, pointer 8 Bytes. `sizeof` of an array is all elements; a string literal also stores the closing `'\\0'`."],code:Fl(`    char s[] = "Hallo";
    int a[10];
    double d[3];
    double *p = d;

    printf("%d %d %d\\n", (int) sizeof(s), (int) sizeof(a), (int) sizeof(d));
    printf("%d %d %c\\n", (int) sizeof(p), (int) sizeof(char), s[1]);`),question:`Was gibt das Programm aus?`,hints:[`"Hallo" has 5 letters + '\\0' = 6 Bytes.`,`10 ints · 4 = 40, 3 doubles · 8 = 24.`,`A pointer is 8 Bytes (here), sizeof(char) is always 1, s[1] = 'a'.`],explain:[`sizeof(p) is the size of the pointer, not of the array it points to.`]}]}],Ll=Il.flatMap(e=>e.steps.map((t,n)=>({module:e,step:t,index:n}))),Rl=2e6,zl=/-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,Bl=new Map;function Vl(e,t=``){let n=e.id+`|`+t,r=Bl.get(n);if(r===void 0){let i=fs(e.solution,{input:t,eof:!0,light:!0,maxSteps:Rl});if(i.status!==`done`)throw Error(`solution of ${e.id} failed: ${i.status} ${i.error?.msg??``}`);r=i.stdout,Bl.set(n,r)}return r}var Hl=e=>/\.(\d+)/.exec(e)?.[1].length??0;function Ul(e,t){let n=e.match(zl)??[],r=t.match(zl)??[],i=0;for(let e of r){let t=Number(e),r=!1;for(;i<n.length;){let a=Number(n[i]),o=Math.min(Hl(e),Hl(n[i])),s=(/[eE]/.test(e)||/[eE]/.test(n[i])?Math.abs(t)*1e-6:.5*10**-o)+1e-12*Math.abs(t);if(i++,Math.abs(a-t)<=s){r=!0;break}}if(!r)return{ok:!1,missing:e}}return{ok:!0}}var Wl=e=>e.trim().split(/\s+/).filter(Boolean);function Gl(e,t){let n=[],r=new Map,i=(e=``)=>{let n=r.get(e);return n||(n=fs(t,{input:e,eof:!0,light:!0,maxSteps:Rl}),r.set(e,n)),n},a=e=>e.status===`compile`?`does not compile – line ${e.error?.line}: ${e.error?.msg}`:e.status===`error`?`runtime error in line ${e.error?.line}: ${e.error?.msg}`:e.status===`limit`?`the program did not finish – is the loop condition right?`:e.status===`input`?`the program waits for more input than the task gives`:void 0,o=Tc(t),s=t.replace(/\/\*[\s\S]*?\*\//g,` `).replace(/\/\/[^\n]*/g,` `),c=i(e.input??``);for(let t of e.checks)n.push(l(t));function l(n){switch(n.kind){case`src`:{let e=new RegExp(n.re).test(n.strings?s:o);return{label:n.label,ok:e===n.must,msg:e===n.must?void 0:n.fail}}case`noGlobals`:{let e=c.program;return e?{label:n.label,ok:e.globals.length===0,msg:e.globals.length?`global: `+e.globals.map(e=>e.name).join(`, `)+` – declare it inside main`:void 0}:{label:n.label,ok:!1,msg:a(c)}}case`oneFunction`:{let e=c.program;if(!e)return{label:n.label,ok:!1,msg:a(c)};let t=[...e.funcs.values()].filter(e=>e.name!==`main`);return{label:n.label,ok:t.length===1,msg:t.length===1?void 0:t.length===0?`there is no function besides main`:`${t.length} functions – only one is allowed`}}case`mainFirst`:{let e=c.program;if(!e)return{label:n.label,ok:!1,msg:a(c)};let t=e.funcs.get(`main`),r=[...e.funcs.values()].filter(e=>e.name!==`main`),i=!!t&&r.length>0&&r.every(e=>e.line>t.line);return{label:n.label,ok:i,msg:i?void 0:`write main first and the function below it (with a prototype above main)`}}case`exam`:{let e=Ec(n.task,t),r=e.items.filter(e=>e.pts<e.max);return{label:`${n.label}: ${e.total} / ${e.max}`,ok:e.total===e.max,msg:r.length?r.map(e=>`${e.label} (${e.pts}/${e.max}): ${e.detail??``}`).join(` · `):void 0}}default:{let t=n.input??e.input??``,r=i(t),o=a(r);if(o)return{label:n.label,ok:!1,msg:o};let s=Vl(e,t);if(n.kind===`contains`){let e=r.stdout.toLowerCase().includes(n.text.toLowerCase()),t=n.not?!e:e;return{label:n.label,ok:t,msg:t?void 0:n.not?`the output should not contain “${n.text}”`:`expected “${n.text}” in the output, got: ${r.stdout.trim().slice(-120)||`(nothing)`}`}}if(n.kind===`output`){let e=Wl(r.stdout).join(` `)===Wl(s).join(` `);return{label:n.label,ok:e,msg:e?void 0:`expected:\n${s.trim()}\n\nyour program printed:\n${r.stdout.trim()||`(nothing)`}`}}if(n.kind===`numbers`){let e=Ul(r.stdout,s);return{label:n.label,ok:e.ok,msg:e.ok?void 0:`expected the number ${e.missing} (solution prints: ${s.trim().replace(/\s+/g,` `)})`}}let c=/(-?\d+\.\d{30})/.exec(s),l=/Iterationen: (\d+)/.exec(s);if(!c||!l)throw Error(`solution of ${e.id} prints no 30-decimal value / Iterationen`);let u=Math.abs(Number(t.trim().split(/\s+/).pop())),d=(r.stdout.match(/-?\d+\.\d+(?:[eE][+-]?\d+)?/g)??[]).map(Number).some(e=>Math.abs(e-Number(c[1]))<=(10*u+1e-12)*Math.max(1,Math.abs(Number(c[1])))),f=(r.stdout.match(/(?<![\d.])\d+(?![\d.])/g)??[]).map(Number).some(e=>Math.abs(e-Number(l[1]))<=1),p=/\d\.\d{30}(?!\d)/.test(r.stdout),m=d&&f&&p,h=[!d&&`value should be ≈ ${Number(c[1]).toPrecision(16)}`,!f&&`about ${l[1]} iterations expected`,!p&&`print the value with %.30f`].filter(Boolean);return{label:n.label,ok:m,msg:m?void 0:h.join(` · `)}}}}return{lines:n,passed:n.every(e=>e.ok),stdout:c.stdout,error:a(c)}}var Kl=new Map;function ql(e){let t=Kl.get(e);if(t===void 0){let n=fs(e,{light:!0,maxSteps:Rl});if(n.status!==`done`)throw Error(`predict program failed: ${n.status} ${n.error?.msg??``}`);t=n.stdout,Kl.set(e,t)}return t}var Jl=`clab.train`;function Yl(){try{return{done:{},code:{},hints:{},...JSON.parse(localStorage.getItem(Jl)??`{}`)}}catch{return{done:{},code:{},hints:{}}}}function Xl({sub:e,onNavigate:t,onOpen:n}){let[r,i]=(0,l.useState)(Yl);(0,l.useEffect)(()=>localStorage.setItem(Jl,JSON.stringify(r)),[r]);let a=Math.max(0,Ll.findIndex(t=>t.step.id===e)),{module:o,step:s,index:c}=Ll[a],u=Ll.length,d=Ll.filter(e=>r.done[e.step.id]).length,f=()=>i(e=>({...e,done:{...e.done,[s.id]:!0}})),p=Ll[a+1],m=Ll[a-1];return(0,K.jsxs)(`div`,{className:`train`,children:[(0,K.jsxs)(`nav`,{className:`train-side`,"aria-label":`Training modules`,children:[(0,K.jsxs)(`div`,{className:`train-progress`,children:[(0,K.jsx)(`div`,{className:`bar`,children:(0,K.jsx)(`span`,{style:{width:`${100*d/u}%`}})}),d,` / `,u,` tasks done`]}),Il.map(e=>{let n=e.steps.filter(e=>r.done[e.id]).length;return(0,K.jsxs)(`div`,{className:`train-mod${e.id===o.id?` on`:``}`,children:[(0,K.jsxs)(`button`,{className:`train-mod-title`,onClick:()=>t(e.steps[0].id),children:[(0,K.jsx)(`span`,{children:e.title}),(0,K.jsxs)(`small`,{children:[e.exam,` · `,n,`/`,e.steps.length]})]}),e.id===o.id&&(0,K.jsx)(`ol`,{children:e.steps.map(e=>(0,K.jsx)(`li`,{children:(0,K.jsxs)(`button`,{className:e.id===s.id?`on`:``,onClick:()=>t(e.id),children:[(0,K.jsx)(`span`,{className:r.done[e.id]?`tick done`:`tick`,children:r.done[e.id]?`✓`:`○`}),` `,e.title]})},e.id))})]},e.id)})]}),(0,K.jsxs)(`article`,{className:`train-main`,children:[(0,K.jsxs)(`div`,{className:`crumb`,children:[o.title,` · Task `,c+1,` of `,o.steps.length,` · trains `,(0,K.jsx)(`b`,{children:o.exam})]}),(0,K.jsx)(`h2`,{children:s.title}),c===0&&(0,K.jsxs)(`p`,{className:`train-goal`,children:[(0,K.jsx)(`b`,{children:`Goal of this module:`}),` `,o.goal]}),s.text.map((e,t)=>(0,K.jsx)(`p`,{children:(0,K.jsx)($a,{text:e})},t)),s.kind===`code`?(0,K.jsx)(Ql,{step:s,prog:r,setProg:i,onPass:f,onOpen:n},s.id):(0,K.jsx)($l,{step:s,prog:r,setProg:i,onPass:f,onOpen:n},s.id),(0,K.jsxs)(`div`,{className:`train-nav`,children:[m?(0,K.jsx)(`button`,{onClick:()=>t(m.step.id),children:`◀ Previous`}):(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{className:`grow`}),p&&(0,K.jsx)(`button`,{className:r.done[s.id]?`primary`:``,onClick:()=>t(p.step.id),children:`Next task ▶`})]})]})]})}function Zl({id:e,hints:t,prog:n,setProg:r}){let i=n.hints[e]??0;return(0,K.jsxs)(K.Fragment,{children:[i>0&&(0,K.jsx)(`ol`,{className:`train-hints`,children:t.slice(0,i).map((e,t)=>(0,K.jsxs)(`li`,{children:[(0,K.jsxs)(`b`,{children:[`Hint `,t+1,`:`]}),` `,(0,K.jsx)($a,{text:e})]},t))}),i<t.length&&(0,K.jsxs)(`button`,{onClick:()=>r(t=>({...t,hints:{...t.hints,[e]:i+1}})),children:[`💡 `,i===0?`I'm stuck – show a hint`:`Next hint (${i+1} / ${t.length})`]})]})}function Ql({step:e,prog:t,setProg:n,onPass:r,onOpen:i}){let a=t.code[e.id]??e.starter,o=t=>n(n=>({...n,code:{...n.code,[e.id]:t}})),[s,c]=(0,l.useState)(e.input??``),[u,d]=(0,l.useState)(null),[f,p]=(0,l.useState)(null),[m,h]=(0,l.useState)(!1),[g,_]=(0,l.useState)(!1),v=()=>{let e=fs(a,{input:s,eof:!0,light:!0,maxSteps:2e6});d({text:e.stdout,err:e.error?`${e.status===`compile`?`Compile error`:`Error`} in line ${e.error.line}: ${e.error.msg}`:e.status===`limit`?`Stopped: the program ran too long (endless loop?)`:void 0})},y=()=>{h(!0),setTimeout(()=>{try{let t=Gl(e,a);p(t),d({text:t.stdout,err:t.error}),t.passed&&r()}finally{h(!1)}},20)},b=a.split(`
`).length;return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(`div`,{className:`train-task`,children:[(0,K.jsx)(`div`,{className:`train-task-head`,children:`Task`}),e.task.map((e,t)=>(0,K.jsx)(`p`,{children:(0,K.jsx)($a,{text:e})},t))]}),(0,K.jsx)(`div`,{className:`train-editor`,style:{height:Math.min(560,Math.max(220,b*21+30))},onKeyDown:e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),y())},children:(0,K.jsx)(Es,{value:a,onChange:o,breakpoints:new Set,onToggleBreakpoint:()=>{}})}),(0,K.jsxs)(`div`,{className:`row`,children:[(0,K.jsxs)(`button`,{className:`primary`,onClick:y,disabled:m,children:[m?`checking…`:`Submit`,` `,(0,K.jsx)(`span`,{className:`kbd-hint`,children:`Ctrl+Enter`})]}),(0,K.jsx)(`button`,{onClick:v,children:`▶ Run`}),(0,K.jsxs)(`label`,{className:`train-input`,children:[`input`,` `,(0,K.jsx)(`textarea`,{rows:1,value:s,onChange:e=>c(e.target.value),placeholder:`keyboard input, one value per line`})]}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsx)(`button`,{onClick:()=>i(a,s,e.title),children:`Step through in Visualizer`}),(0,K.jsx)(`button`,{className:`small`,onClick:()=>{window.confirm(`Reset the code of this task to the start?`)&&(o(e.starter),p(null),d(null))},children:`Reset`})]}),u&&(0,K.jsxs)(`div`,{className:`train-out`,children:[(0,K.jsx)(`div`,{className:`io-title`,children:`Output`}),(0,K.jsx)(`pre`,{className:`console`,children:u.text||`(no output)`}),u.err&&(0,K.jsx)(`div`,{className:`train-err`,children:u.err})]}),f&&(0,K.jsxs)(`div`,{className:`train-result ${f.passed?`pass`:`fail`}`,children:[(0,K.jsx)(`div`,{className:`train-result-head`,children:f.passed?`✓ Correct – well done!`:`Not yet – see what is missing:`}),(0,K.jsx)(`ul`,{children:f.lines.map((e,t)=>(0,K.jsxs)(`li`,{className:e.ok?`ok`:`bad`,children:[(0,K.jsx)(`span`,{children:e.ok?`✓`:`✗`}),` `,e.label,!e.ok&&e.msg&&(0,K.jsx)(`pre`,{className:`train-msg`,children:e.msg})]},t))})]}),(0,K.jsxs)(`div`,{className:`row train-help`,children:[(0,K.jsx)(Zl,{id:e.id,hints:e.hints,prog:t,setProg:n}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsx)(`button`,{onClick:()=>_(e=>!e),children:g?`Hide solution`:`See solution`})]}),g&&(0,K.jsxs)(`div`,{className:`solution`,children:[(0,K.jsxs)(`div`,{className:`row`,children:[(0,K.jsx)(`b`,{children:`Solution`}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsx)(`button`,{className:`small`,onClick:()=>o(e.solution),children:`Copy into my editor`})]}),(0,K.jsx)(`div`,{className:`train-editor`,style:{height:e.solution.split(`
`).length*21+30},children:(0,K.jsx)(Es,{value:e.solution,onChange:()=>{},breakpoints:new Set,onToggleBreakpoint:()=>{},readOnly:!0})})]})]})}function $l({step:e,prog:t,setProg:n,onPass:r,onOpen:i}){let a=`predict:`+e.id,o=t.code[a]??``,s=e=>n(t=>({...t,code:{...t.code,[a]:e}})),c=(0,l.useMemo)(()=>ql(e.code),[e.code]),[u,d]=(0,l.useState)(null),[f,p]=(0,l.useState)(!1),m=()=>{let e=fl(o,c,2);d(e),e===2&&r()};return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`div`,{className:`train-editor`,style:{height:e.code.split(`
`).length*21+30},children:(0,K.jsx)(Es,{value:e.code,onChange:()=>{},breakpoints:new Set,onToggleBreakpoint:()=>{},readOnly:!0})}),(0,K.jsxs)(`div`,{className:`train-task`,children:[(0,K.jsx)(`div`,{className:`train-task-head`,children:`Task`}),(0,K.jsxs)(`p`,{children:[e.question,` Type the exact screen output (line breaks and blanks do not matter).`]})]}),(0,K.jsx)(`textarea`,{className:`train-answer mono`,rows:Math.max(2,c.split(`
`).length),value:o,placeholder:`screen output …`,onChange:e=>{s(e.target.value),d(null)},onKeyDown:e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),m())}}),(0,K.jsxs)(`div`,{className:`row`,children:[(0,K.jsxs)(`button`,{className:`primary`,onClick:m,children:[`Submit `,(0,K.jsx)(`span`,{className:`kbd-hint`,children:`Ctrl+Enter`})]}),(0,K.jsx)(`button`,{onClick:()=>i(e.code,``,e.title),children:`Step through in Visualizer`})]}),u!==null&&(0,K.jsx)(`div`,{className:`train-result ${u===2?`pass`:`fail`}`,children:(0,K.jsx)(`div`,{className:`train-result-head`,children:u===2?`✓ Correct!`:u>0?`Partly right – about half of the values match.`:`Not yet – try again or take a hint.`})}),(u===2||f)&&(0,K.jsxs)(`div`,{className:`mock-fb`,children:[(0,K.jsx)(`div`,{className:`io-title`,children:`Screen output (computed by running the program):`}),(0,K.jsx)(`pre`,{className:`console`,children:c}),e.explain.map((e,t)=>(0,K.jsx)(`p`,{children:(0,K.jsx)($a,{text:e})},t))]}),(0,K.jsxs)(`div`,{className:`row train-help`,children:[(0,K.jsx)(Zl,{id:e.id,hints:e.hints,prog:t,setProg:n}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsx)(`button`,{onClick:()=>p(e=>!e),children:f?`Hide solution`:`See solution`})]})]})}var eu=/^(printf|scanf|puts|gets|fgets|putchar|getchar|getch|sprintf|sscanf)\b/,tu=/^(scanf|gets|fgets|getchar|getch)\b|=\s*(getchar|getch)\(/;function nu(e){return tu.test(e)||/\bscanf\s*\(/.test(e)}function ru(e,t){return e.slice(t.start,t.end).replace(/\s+/g,` `).trim().replace(/;$/,``)}function iu(e,t){let n=ru(e,t);return eu.test(n)||/=\s*(getchar|getch)\(/.test(n)||/\bscanf\s*\(/.test(n)?`io`:t.k===`call`||t.k===`assign`&&t.r.k===`call`?`call`:`stmt`}function au(e,t){return su(e.src,t.body)}function ou(e){let t=[];for(let n of e)n.k===`seq`?t.push(...n.items):t.push(n);return{k:`seq`,items:t}}function su(e,t){switch(t.k){case`block`:return ou(t.body.map(t=>su(e,t)));case`empty`:return ou([]);case`decl`:{let n=t.decls.map(t=>t.init?`${X(t.type,t.name)} = ${ru(e,t.init)}`:X(t.type,t.name));return n.length?{k:`act`,ids:[t.id,...t.decls.map(e=>e.pos.id)],text:n.join(`, `),kind:`decl`}:ou([])}case`expr`:return{k:`act`,ids:[t.id],text:ru(e,t.e),kind:iu(e,t.e)};case`if`:return{k:`if`,ids:[t.id],cond:ru(e,t.c),yes:su(e,t.then),no:t.else?su(e,t.else):ou([])};case`while`:return{k:`loop`,ids:[t.id],kind:`while`,head:ru(e,t.c),body:su(e,t.body)};case`do`:return{k:`loop`,ids:[t.id],kind:`do`,head:ru(e,t.c),body:su(e,t.body)};case`for`:{let n=t.init?t.init.k===`decl`?t.init.decls.map(t=>`${X(t.type,t.name)}${t.init?` = `+ru(e,t.init):``}`).join(`, `):ru(e,t.init):``,r=[t.id];return t.init?.k===`decl`&&r.push(...t.init.decls.map(e=>e.pos.id)),{k:`loop`,ids:r,kind:`for`,head:t.c?ru(e,t.c):``,init:n,step:t.step?ru(e,t.step):``,body:su(e,t.body)}}case`switch`:{let n=t.body.k===`block`?t.body.body:[t.body],r=[],i=[],a=[],o=[],s=t=>{if(!i.length)return;let n=o.map(t=>su(e,t)),s=o[o.length-1];s&&s.k===`break`?n.pop():t&&n.push({k:`act`,ids:[],text:`↓ no break: continues in the next case`,kind:`fall`}),r.push({label:i.join(`, `),body:ou(n),ids:a}),i=[],a=[],o=[]};for(let t of n)t.k===`case`||t.k==="default"?(o.length&&s(!0),i.push(t.k===`case`?ru(e,t.e):`default`),a.push(t.id)):o.push(t);return s(!1),{k:`switch`,ids:[t.id],expr:ru(e,t.e),cases:r}}case`case`:case`default`:return ou([]);case`break`:return{k:`act`,ids:[t.id],text:`break`,kind:`break`};case`continue`:return{k:`act`,ids:[t.id],text:`continue`,kind:`continue`};case`return`:return{k:`act`,ids:[t.id],text:t.e?`return ${ru(e,t.e)}`:`return`,kind:`return`};case`goto`:return{k:`act`,ids:[t.id],text:`goto ${t.label}`,kind:`jump`};case`label`:{let n=su(e,t.s);return ou([{k:`act`,ids:[t.id],text:`${t.name}:`,kind:`jump`},n])}}}function cu(e){let t=e.params.length?e.params.map(e=>X(e.type,e.name??``)).join(`, `):`void`;return`${X(e.type.ret)} ${e.name}(${t})`}var lu=7,uu=15,du=6;function fu(e,t){let n=Math.max(4,Math.floor(t/lu)),r=[];for(let t of e.split(`
`)){let e=``;for(let i of t.split(/(?<=[ ,;])/)){(e+i).length>n&&e&&(r.push(e.trimEnd()),e=``);let t=i;for(;t.length>n;)r.push(t.slice(0,n)),t=t.slice(n);e+=t}r.push(e.trimEnd())}return r}var pu=0;function mu(e,t,n,r=`start`,i=`ns-text`){return(0,K.jsx)(`text`,{x:t,y:n,textAnchor:r,className:i,children:e.map((e,n)=>(0,K.jsx)(`tspan`,{x:t,dy:n===0?0:uu,children:e},n))},pu++)}function hu(e,t){return e.some(e=>t.active.has(e))}function gu(e,t,n){switch(e.k){case`seq`:{if(!e.items.length)return{h:25,draw:(e,n,r)=>[(0,K.jsx)(`rect`,{x:e,y:n,width:t,height:r,className:`ns-box ns-empty`},pu++),(0,K.jsx)(`text`,{x:e+t/2,y:n+r/2+4,textAnchor:`middle`,className:`ns-muted`,children:`∅`},pu++)]};let r=e.items.map(e=>gu(e,t,n)),i=r.reduce((e,t)=>e+t.h,0);return{h:i,draw:(e,t,n)=>{let a=[],o=t;return r.forEach((t,s)=>{let c=s===r.length-1?t.h+(n-i):t.h;a.push(...t.draw(e,o,c)),o+=c}),a}}}case`act`:{let r=e.kind===`call`?10:e.kind===`break`||e.kind===`return`||e.kind===`continue`?16:0,i=fu(e.text,t-12-r-(e.kind===`call`?10:0));return{h:i.length*uu+10,draw:(a,o,s)=>{let c=hu(e.ids,n),l=[(0,K.jsx)(`rect`,{x:a,y:o,width:t,height:s,className:`ns-box ns-${e.kind}${c?` ns-on`:``}`,onClick:()=>n.onPick?.(e.ids)},pu++)];return e.kind===`call`&&(l.push((0,K.jsx)(`line`,{x1:a+8,y1:o,x2:a+8,y2:o+s,className:`ns-line`},pu++)),l.push((0,K.jsx)(`line`,{x1:a+t-8,y1:o,x2:a+t-8,y2:o+s,className:`ns-line`},pu++))),(e.kind===`break`||e.kind===`return`||e.kind===`continue`)&&l.push((0,K.jsx)(`polyline`,{points:`${a+14},${o} ${a+3},${o+s/2} ${a+14},${o+s}`,className:`ns-line`,fill:`none`},pu++)),l.push(mu(i,a+du+r+(e.kind===`call`?6:0),o+15)),l}}}case`if`:{let r=e.no.k===`seq`&&e.no.items.length===0,i=e.yes.k===`seq`&&e.yes.items.length===0,a=Math.round(t*(r?.72:i?.28:.5)),o=t-a,s=fu(e.cond,t*.62),c=s.length*uu+24,l=gu(e.yes,a,n),u=gu(e.no,o,n);return{h:c+Math.max(l.h,u.h),draw:(r,i,o)=>{let d=hu(e.ids,n),f=r+a,p=[(0,K.jsx)(`rect`,{x:r,y:i,width:t,height:c,className:`ns-box ns-cond${d?` ns-on`:``}`,onClick:()=>n.onPick?.(e.ids)},pu++),(0,K.jsx)(`line`,{x1:r,y1:i,x2:f,y2:i+c,className:`ns-line`},pu++),(0,K.jsx)(`line`,{x1:r+t,y1:i,x2:f,y2:i+c,className:`ns-line`},pu++),mu(s,f,i+14,`middle`,`ns-text ns-strong`),(0,K.jsx)(`text`,{x:r+5,y:i+c-5,className:`ns-label${d&&n.branch===!0?` ns-taken`:``}`,children:`true`},pu++),(0,K.jsx)(`text`,{x:r+t-5,y:i+c-5,textAnchor:`end`,className:`ns-label${d&&n.branch===!1?` ns-taken`:``}`,children:`false`},pu++)];return p.push(...l.draw(r,i+c,o-c)),p.push(...u.draw(f,i+c,o-c)),p}}}case`loop`:{let r=e.kind===`for`?`for (${e.init??``}; ${e.head}; ${e.step??``})`:`while (${e.head})`,i=e.kind===`do`?`do … while: test at the END (runs at least once)`:e.kind===`for`?`counting loop – test at the start`:`test at the start (may run 0 times)`,a=fu(r,t-12),o=a.length*uu+22,s=gu(e.body,t-22,n);return{h:o+s.h,draw:(r,c,l)=>{let u=hu(e.ids,n),d=[],f=l-o;return e.kind===`do`?(d.push((0,K.jsx)(`rect`,{x:r,y:c,width:t,height:l,className:`ns-box ns-loop${u?` ns-on`:``}`,onClick:()=>n.onPick?.(e.ids)},pu++)),d.push(...s.draw(r+22,c,f)),d.push(mu(a,r+du,c+f+15,`start`,`ns-text ns-strong`)),d.push((0,K.jsx)(`text`,{x:r+du,y:c+l-5,className:`ns-sub`,children:i},pu++))):(d.push((0,K.jsx)(`rect`,{x:r,y:c,width:t,height:l,className:`ns-box ns-loop${u?` ns-on`:``}`,onClick:()=>n.onPick?.(e.ids)},pu++)),d.push(mu(a,r+du,c+15,`start`,`ns-text ns-strong`)),d.push((0,K.jsx)(`text`,{x:r+du,y:c+o-6,className:`ns-sub`,children:i},pu++)),d.push(...s.draw(r+22,c+o,f))),d}}}case`switch`:{let r=Math.max(1,e.cases.length),i=t/r,a=e.cases.map(e=>gu(e.body,i,n)),o=fu(`switch (${e.expr})`,t*.6),s=o.length*uu+30;return{h:s+Math.max(25,...a.map(e=>e.h)),draw:(c,l,u)=>{let d=hu(e.ids,n),f=c+i*(r-1),p=[(0,K.jsx)(`rect`,{x:c,y:l,width:t,height:s,className:`ns-box ns-cond${d?` ns-on`:``}`,onClick:()=>n.onPick?.(e.ids)},pu++),(0,K.jsx)(`line`,{x1:c,y1:l,x2:f,y2:l+s,className:`ns-line`},pu++),(0,K.jsx)(`line`,{x1:c+t,y1:l,x2:f,y2:l+s,className:`ns-line`},pu++),mu(o,f,l+14,`middle`,`ns-text ns-strong`)];return e.cases.forEach((e,t)=>{let r=c+t*i,o=hu(e.ids,n);t>0&&p.push((0,K.jsx)(`line`,{x1:r,y1:l+s-16,x2:r,y2:l+s,className:`ns-line`},pu++)),p.push((0,K.jsx)(`text`,{x:r+i/2,y:l+s-4,textAnchor:`middle`,className:`ns-label${o?` ns-taken`:``}`,children:e.label.length*lu>i-4?e.label.slice(0,Math.max(1,Math.floor((i-8)/lu)-1))+`…`:e.label},pu++)),p.push(...a[t].draw(r,l+s,u-s))}),p}}}}}function _u({node:e,title:t,width:n=560,active:r,branch:i,onPick:a}){pu=0;let o={active:r,branch:i,onPick:a},s=fu(t,n-12),c=s.length*uu+10,l=gu(e,n,o),u=c+l.h;return(0,K.jsxs)(`svg`,{className:`ns`,viewBox:`-1 -1 ${n+2} ${u+2}`,width:n+2,height:u+2,role:`img`,"aria-label":`Nassi–Shneiderman diagram of ${t}`,children:[(0,K.jsx)(`rect`,{x:0,y:0,width:n,height:c,className:`ns-box ns-title`}),mu(s,6,15,`start`,`ns-text ns-strong`),l.draw(0,c,l.h)]})}var vu=14,yu=22,bu=200,xu=0,Su=(e,t)=>e.some(e=>t.active.has(e));function Cu(e,t,n,r,i=!0){return(0,K.jsx)(`line`,{x1:e,y1:t,x2:n,y2:r,className:`pap-line`,markerEnd:i?`url(#pap-arrow)`:void 0},xu++)}function wu(e,t=!0){return(0,K.jsx)(`polyline`,{points:e.map(e=>e.join(`,`)).join(` `),className:`pap-line`,fill:`none`,markerEnd:t?`url(#pap-arrow)`:void 0},xu++)}function Tu(e,t,n,r=`start`,i=!1){return(0,K.jsx)(`text`,{x:e,y:t,textAnchor:r,className:`pap-label${i?` pap-taken`:``}`,children:n},xu++)}function Eu(e,t,n){return(0,K.jsx)(`text`,{x:t,y:n,textAnchor:`middle`,className:`pap-text`,children:e.map((e,n)=>(0,K.jsx)(`tspan`,{x:t,dy:n?vu:0,children:e},n))},xu++)}function Du(e,t,n,r){let i=fu(e,176),a=Math.max(...i.map(e=>e.length))*6.6+28,o=Math.max(70,Math.min(bu,a)),s=i.length*vu+14;return{w:o,h:s,l:o/2,r:o/2,draw:(e,a)=>{let c=`pap-shape${Su(n,r)?` pap-on`:``}`,l=e-o/2,u=[];return t===`io`?u.push((0,K.jsx)(`polygon`,{points:`${l+10},${a} ${l+o},${a} ${l+o-10},${a+s} ${l},${a+s}`,className:c+` pap-io`,onClick:()=>r.onPick?.(n)},xu++)):t===`oval`?u.push((0,K.jsx)(`rect`,{x:l,y:a,width:o,height:s,rx:s/2,className:c+` pap-term`},xu++)):(u.push((0,K.jsx)(`rect`,{x:l,y:a,width:o,height:s,className:c+(t===`exit`?` pap-exit`:``),onClick:()=>r.onPick?.(n)},xu++)),t===`call`&&(u.push((0,K.jsx)(`line`,{x1:l+7,y1:a,x2:l+7,y2:a+s,className:`pap-line`},xu++)),u.push((0,K.jsx)(`line`,{x1:l+o-7,y1:a,x2:l+o-7,y2:a+s,className:`pap-line`},xu++)))),u.push(Eu(i,e,a+16)),u}}}function Ou(e){let t=fu(e,150),n=Math.max(...t.map(e=>e.length))*6.6;return{lines:t,w:Math.max(90,n+50),h:Math.max(44,t.length*vu+30)}}function ku(e,t,n,r,i,a,o){return[(0,K.jsx)(`polygon`,{points:`${r},${i} ${r+t/2},${i+n/2} ${r},${i+n} ${r-t/2},${i+n/2}`,className:`pap-shape pap-dec${Su(a,o)?` pap-on`:``}`,onClick:()=>o.onPick?.(a)},xu++),Eu(e,r,i+n/2-(e.length-1)*vu/2+4)]}function Au(e){if(!e.length)return{w:0,h:0,l:0,r:0,draw:()=>[]};let t=Math.max(...e.map(e=>e.l)),n=Math.max(...e.map(e=>e.r)),r=e.reduce((e,t)=>e+t.h,0)+yu*(e.length-1);return{w:t+n,h:r,l:t,r:n,draw:(t,n)=>{let r=[],i=n;return e.forEach((n,a)=>{r.push(...n.draw(t,i)),i+=n.h,a<e.length-1&&(r.push(Cu(t,i,t,i+yu)),i+=yu)}),r}}}function ju(e,t){switch(e.k){case`seq`:return Au(e.items.map(e=>ju(e,t)));case`act`:{if(e.kind===`fall`)return Du(`↓ falls through`,`rect`,e.ids,t);let n=e.kind===`io`?`io`:e.kind===`call`?`call`:e.kind===`break`||e.kind===`return`||e.kind===`continue`||e.kind===`jump`?`exit`:`rect`;return Du(e.kind===`io`?(nu(e.text)?`Input: `:`Output: `)+e.text:e.text,n,e.ids,t)}case`if`:{let n=Ou(e.cond+` ?`),r=ju(e.yes,t),i=ju(e.no,t),a=Math.min(-n.w/2,-15-Math.max(r.r,20)),o=Math.max(n.w/2,15+Math.max(i.l,20)),s=Math.max(r.h,i.h),c=n.h+18+s+24,l=-a+Math.max(r.l,20),u=o+Math.max(i.r,20);return{w:l+u,h:c,l,r:u,draw:(s,l)=>{let u=Su(e.ids,t),d=ku(n.lines,n.w,n.h,s,l,e.ids,t),f=l+n.h/2,p=l+n.h+18,m=l+c-10;return d.push(wu([[s-n.w/2,f],[s+a,f],[s+a,p]],r.h>0)),d.push(wu([[s+n.w/2,f],[s+o,f],[s+o,p]],i.h>0)),d.push(Tu(s-n.w/2-4,f-5,`true`,`end`,u&&t.branch===!0)),d.push(Tu(s+n.w/2+4,f-5,`false`,`start`,u&&t.branch===!1)),d.push(...r.draw(s+a,p)),d.push(...i.draw(s+o,p)),d.push(wu([[s+a,p+r.h],[s+a,m],[s-4,m]],!1)),d.push(wu([[s+o,p+i.h],[s+o,m],[s+4,m]],!1)),d.push((0,K.jsx)(`circle`,{cx:s,cy:m,r:3.5,className:`pap-join`},xu++)),d.push(Cu(s,m,s,l+c,!1)),d}}}case`loop`:{let n=ju(e.body,t),r=Ou(e.head?e.head+` ?`:`(always) ?`),i=e.kind===`for`&&e.init?Du(e.init,`rect`,e.ids,t):null,a=e.kind===`for`&&e.step?Du(e.step,`rect`,e.ids,t):null,o=a?Au([n,a]):n,s=Math.max(r.w/2,o.l)+26,c=Math.max(r.w/2,o.r)+26;if(e.kind===`do`){let n=14+o.h+yu+r.h+22;return{w:s+c,h:n,l:s,r:c,draw:(i,a)=>{let c=Su(e.ids,t),l=[],u=a+14;l.push(Cu(i,a,i,u)),l.push(...o.draw(i,u));let d=u+o.h+yu;l.push(Cu(i,u+o.h,i,d)),l.push(...ku(r.lines,r.w,r.h,i,d,e.ids,t));let f=d+r.h/2;return l.push(wu([[i-r.w/2,f],[i-s+6,f],[i-s+6,a+7],[i-3,a+7]])),l.push(Tu(i-r.w/2-4,f-5,`true`,`end`,c&&t.branch===!0)),l.push(Cu(i,d+r.h,i,a+n)),l.push(Tu(i+5,d+r.h+13,`false`,`start`,c&&t.branch===!1)),l}}}let l=(i?i.h+yu:0)+14+r.h+18+o.h+22+16;return{w:s+c,h:l,l:Math.max(s,i?.l??0),r:Math.max(c,i?.r??0),draw:(n,a)=>{let u=Su(e.ids,t),d=[],f=a;i&&(d.push(...i.draw(n,f)),f+=i.h,d.push(Cu(n,f,n,f+yu)),f+=yu);let p=f+7;d.push(Cu(n,f,n,f+14));let m=f+14;d.push(...ku(r.lines,r.w,r.h,n,m,e.ids,t));let h=m+r.h+18;d.push(Cu(n,m+r.h,n,h)),d.push(Tu(n+5,m+r.h+13,`true`,`start`,u&&t.branch===!0)),d.push(...o.draw(n,h));let g=h+o.h+12;d.push(wu([[n,h+o.h],[n,g],[n-s+6,g],[n-s+6,p],[n-3,p]]));let _=m+r.h/2,v=a+l-8;return d.push(wu([[n+r.w/2,_],[n+c-6,_],[n+c-6,v],[n+4,v]],!1)),d.push(Tu(n+r.w/2+4,_-5,`false`,`start`,u&&t.branch===!1)),d.push(Cu(n,v,n,a+l,!1)),d.push((0,K.jsx)(`circle`,{cx:n,cy:v,r:3.5,className:`pap-join`},xu++)),d}}}case`switch`:{let n=Ou(e.expr+` = ?`),r=e.cases.map(e=>({cs:e,l:ju(e.body,t)})),i=r.map(e=>Math.max(e.l.w,60)+24),a=i.reduce((e,t)=>e+t,0),o=Math.max(0,...r.map(e=>e.l.h)),s=n.h+40+o+26,c=Math.max(a/2,n.w/2);return{w:c*2,h:s,l:c,r:c,draw:(o,c)=>{let l=ku(n.lines,n.w,n.h,o,c,e.ids,t),u=c+n.h+12,d=u+28,f=c+s-10;l.push(Cu(o,c+n.h,o,u,!1));let p=o-a/2,m=[];return r.forEach((e,n)=>{let r=p+i[n]/2;m.push(r),l.push(wu([[r,u],[r,d]])),l.push(Tu(r+4,u+18,e.cs.label,`start`,Su(e.cs.ids,t))),l.push(...e.l.draw(r,d)),l.push(wu([[r,d+e.l.h],[r,f]],!1)),p+=i[n]}),m.length&&(l.push(wu([[m[0],u],[m[m.length-1],u]],!1)),l.push(wu([[m[0],f],[m[m.length-1],f]],!1))),l.push(Cu(o,f,o,c+s,!1)),l}}}}}function Mu({node:e,title:t,active:n,branch:r,onPick:i}){xu=0;let a={active:n,branch:r,onPick:i},o=Du(`Start `+t,`oval`,[],a),s=Du(`End`,`oval`,[],a),c=ju(e,a),l=Au([o,...c.h?[c]:[],s]),u=l.l+l.r+24,d=l.h+24;return(0,K.jsxs)(`svg`,{className:`pap`,viewBox:`0 0 ${u} ${d}`,width:u,height:d,role:`img`,"aria-label":`Flowchart of ${t}`,children:[(0,K.jsx)(`defs`,{children:(0,K.jsx)(`marker`,{id:`pap-arrow`,viewBox:`0 0 10 10`,refX:`9`,refY:`5`,markerWidth:`7`,markerHeight:`7`,orient:`auto-start-reverse`,children:(0,K.jsx)(`path`,{d:`M0,0 L10,5 L0,10 z`,className:`pap-head`})})}),l.draw(12+l.l,12)]})}var Nu=`
.ns,.pap{font-family:Consolas,"Cascadia Mono",Menlo,monospace;font-size:12px;background:#fff}
.ns-box{fill:#fff;stroke:#222;stroke-width:1}
.ns-title{fill:#eef2f7}
.ns-cond{fill:#fff8e6}
.ns-loop{fill:#eef6ff}
.ns-io{fill:#f2fbf3}
.ns-call{fill:#f6f0ff}
.ns-decl{fill:#fafafa}
.ns-break,.ns-return,.ns-continue,.ns-jump{fill:#fff0f0}
.ns-fall{fill:#fff;stroke-dasharray:3 2}
.ns-empty{fill:#fff}
.ns-on{fill:#ffe27a !important;stroke:#b45309;stroke-width:2.5}
.ns-line{stroke:#222;stroke-width:1}
.ns-text{fill:#111}
.ns-strong{font-weight:600}
.ns-muted{fill:#999}
.ns-sub{fill:#6b7280;font-size:10px;font-style:italic}
.ns-label{fill:#444;font-size:11px}
.ns-taken{fill:#b45309;font-weight:700}
.pap-shape{fill:#fff;stroke:#222;stroke-width:1.2}
.pap-term{fill:#e8f0fe}
.pap-io{fill:#f2fbf3}
.pap-dec{fill:#fff8e6}
.pap-exit{fill:#fff0f0}
.pap-on{fill:#ffe27a !important;stroke:#b45309;stroke-width:2.5}
.pap-line{stroke:#333;stroke-width:1.2}
.pap-head{fill:#333}
.pap-join{fill:#333}
.pap-text{fill:#111}
.pap-label{fill:#555;font-size:11px}
.pap-taken{fill:#b45309;font-weight:700}
.ns [class*="ns-box"],.pap .pap-shape{cursor:pointer}
`;function Pu({program:e,fn:t,activeNode:n,branch:r,onPickNode:i}){let[a,o]=(0,l.useState)(()=>localStorage.getItem(`clab.diagram`)||`ns`),[s,c]=(0,l.useState)(`follow`),[u,d]=(0,l.useState)(1),f=(0,l.useRef)(null),p=[...e.funcs.keys()],m=s===`follow`?e.funcs.has(t)?t:`main`:s,h=e.funcs.get(m)??e.funcs.get(`main`),g=(0,l.useMemo)(()=>au(e,h),[e,h]),_=(0,l.useMemo)(()=>new Set([n]),[n]),v=cu(h),y=e=>{o(e),localStorage.setItem(`clab.diagram`,e)},b=()=>{let e=f.current?.querySelector(`svg`);if(!e)return``;let t=e.cloneNode(!0);t.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`),t.querySelectorAll(`.ns-on,.pap-on`).forEach(e=>e.classList.remove(`ns-on`,`pap-on`));let n=document.createElementNS(`http://www.w3.org/2000/svg`,`style`);return n.textContent=Nu,t.insertBefore(n,t.firstChild),new XMLSerializer().serializeToString(t)},x=(e,t)=>{let n=document.createElement(`a`);n.href=URL.createObjectURL(e),n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),2e3)};return(0,K.jsxs)(`div`,{className:`diagram-panel`,children:[(0,K.jsx)(`style`,{children:Nu}),(0,K.jsxs)(`div`,{className:`dp-bar`,children:[(0,K.jsxs)(`div`,{className:`seg-btns`,role:`tablist`,children:[(0,K.jsx)(`button`,{className:a===`ns`?`on`:``,onClick:()=>y(`ns`),title:`Nassi–Shneiderman diagram (Struktogramm, DIN 66261)`,children:`Struktogramm`}),(0,K.jsx)(`button`,{className:a===`pap`?`on`:``,onClick:()=>y(`pap`),title:`Programmablaufplan (flowchart, DIN 66001)`,children:`Flowchart (PAP)`})]}),(0,K.jsxs)(`label`,{children:[`function`,` `,(0,K.jsxs)(`select`,{value:s,onChange:e=>c(e.target.value),children:[(0,K.jsxs)(`option`,{value:`follow`,children:[`follow the current step (`,m,`)`]}),p.map(e=>(0,K.jsxs)(`option`,{value:e,children:[e,`()`]},e))]})]}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsx)(`button`,{className:`small`,onClick:()=>d(e=>Math.max(.5,e-.15)),title:`Zoom out`,children:`−`}),(0,K.jsxs)(`button`,{className:`small`,onClick:()=>d(1),title:`Reset zoom`,children:[Math.round(u*100),`%`]}),(0,K.jsx)(`button`,{className:`small`,onClick:()=>d(e=>Math.min(2,e+.15)),title:`Zoom in`,children:`+`}),(0,K.jsx)(`button`,{className:`small`,onClick:()=>x(new Blob([b()],{type:`image/svg+xml`}),`${a===`ns`?`struktogramm`:`flowchart`}-${m}.svg`),title:`Save the diagram as an SVG file`,children:`⤓ SVG`}),(0,K.jsx)(`button`,{className:`small`,onClick:()=>{let e=f.current?.querySelector(`svg`);if(!e)return;let t=Number(e.getAttribute(`width`)),n=Number(e.getAttribute(`height`)),r=new Image;r.onload=()=>{let e=document.createElement(`canvas`);e.width=t*2,e.height=n*2;let i=e.getContext(`2d`);i.fillStyle=`#fff`,i.fillRect(0,0,e.width,e.height),i.scale(2,2),i.drawImage(r,0,0),e.toBlob(e=>e&&x(e,`${a===`ns`?`struktogramm`:`flowchart`}-${m}.png`))},r.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(b())},title:`Save the diagram as a PNG image`,children:`⤓ PNG`})]}),(0,K.jsx)(`p`,{className:`note`,children:`Generated from your code – edit the code and the diagram changes. The highlighted block is the current step. Click a block to jump to the next time it runs.`}),(0,K.jsx)(`div`,{className:`dp-canvas`,ref:f,style:{zoom:u},children:a===`ns`?(0,K.jsx)(_u,{node:g,title:v,active:_,branch:r,onPick:i}):(0,K.jsx)(Mu,{node:g,title:m+`()`,active:_,branch:r,onPick:i})}),a===`ns`&&(0,K.jsxs)(`details`,{className:`legend`,children:[(0,K.jsx)(`summary`,{children:`Symbols of the Struktogramm`}),(0,K.jsxs)(`ul`,{children:[(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Rectangle`}),` – a statement (Anweisung). Blocks below each other = sequence (Folge).`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Triangle with true / false`}),` – if/else (Auswahl). Each column is one branch; an empty column means "do nothing".`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Switch triangle with several columns`}),` – switch/case (Mehrfachauswahl).`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Head bar on top, body indented`}),` – while / for: the test comes FIRST (kopfgesteuert, may run 0 times).`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Bar at the bottom`}),` – do…while: the test comes LAST (fußgesteuert, runs at least once).`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Block with double side lines`}),` – calls a function (Unterprogramm).`]}),(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`b`,{children:`Block with a left notch`}),` – break / return / continue (Abbruch).`]})]})]})]})}function Fu({step:e}){let t=(0,l.useMemo)(()=>new Wo(e.mem),[e]),n=[...e.globals,...e.frames.flatMap(e=>e.vars)],r=e=>n.find(t=>e>=t.addr&&e<t.addr+J(t.type)),i=new Map;n.forEach((e,t)=>i.set(e.key,t*67%360));let a=t=>e.writes.some(([e,n])=>t>=e&&t<e+n),o=[],s=Math.min(...n.filter(e=>e.addr>=0xffff0000).map(e=>e.addr),Ho);o.push({title:`Stack (low addresses at the top – the stack grows towards them)`,from:Math.floor(s/8)*8,to:Ho});let c=n.filter(e=>e.kind===`global`||e.kind===`static`);if(c.length){let e=Math.min(...c.map(e=>e.addr)),t=Math.max(...c.map(e=>e.addr+J(e.type)));o.push({title:`Data segment (globals / static)`,from:Math.floor(e/8)*8,to:t})}if(e.heap.length){let t=Math.min(...e.heap.map(e=>e.addr)),n=Math.max(...e.heap.map(e=>e.addr+e.size));o.push({title:`Heap`,from:Math.floor(t/8)*8,to:n})}return(0,K.jsxs)(`div`,{className:`bytesview`,children:[(0,K.jsxs)(`p`,{className:`note`,children:[`Every box is one byte (two hex digits). The machine is `,(0,K.jsx)(`b`,{children:`little-endian`}),`: the lowest byte of an int is stored first. Example: `,(0,K.jsx)(`code`,{children:`int x = 0x12345678`}),` is stored as `,(0,K.jsx)(`code`,{children:`78 56 34 12`}),`. Grey italic = never written (garbage).`]}),o.map(e=>{let o=[];for(let t=e.from;t<Math.min(e.to,e.from+768);t+=8)o.push(t);return(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`h4`,{children:e.title}),(0,K.jsx)(`table`,{className:`bytes`,children:(0,K.jsx)(`tbody`,{children:o.map(e=>(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{className:`ad`,children:Z(e)}),Array.from({length:8},(n,o)=>{let s=e+o,c=t.bytes(s,1),l=r(s),u=t.isInit(s,1);return(0,K.jsx)(`td`,{className:`by${u?``:` garbage`}${a(s)?` wrote`:``}${l&&s===l.addr?` start`:``}`,style:l?{background:`hsl(${i.get(l.key)} 70% 88%)`}:void 0,title:`${Z(s)}${l?` – ${l.name} (byte ${s-l.addr})`:``}`,children:c?c[0].toString(16).padStart(2,`0`):`··`},o)}),(0,K.jsx)(`td`,{className:`own`,children:n.filter(t=>t.addr>=e&&t.addr<e+8).map(e=>e.name).join(`, `)})]},e))})})]},e.title)})]})}var Iu={"&":`AND: 1 only where BOTH bits are 1`,"|":`OR: 1 where AT LEAST ONE bit is 1`,"^":`XOR: 1 where the bits are DIFFERENT`,"~":`NOT: every bit is flipped`,"<<":`shift left: bits move left, zeros come in on the right (×2 per step)`,">>":`shift right: bits move right (÷2 per step, remainder lost)`};function Lu(e,t){return BigInt.asUintN(t,e).toString(2).padStart(t,`0`)}function Ru({b:e}){let t=e.width,n=Lu(e.a??0n,t),r=Lu(e.r,t),i=e.op===`<<`||e.op===`>>`,a=e.b!==void 0&&!i?Lu(e.b,t):``,o=(e,t=()=>``)=>e.split(``).map((e,n)=>(0,K.jsx)(`span`,{className:`bit b${e} ${t(n)}${n%4==0&&n?` nib`:``}`,children:e},n)),s=i?Number(e.b??0n):0;return(0,K.jsxs)(`div`,{className:`bittable`,"aria-label":`bit table`,children:[(0,K.jsxs)(`div`,{className:`bt-row`,children:[(0,K.jsx)(`span`,{className:`bt-op`}),(0,K.jsx)(`span`,{className:`bt-bits`,children:o(n,n=>i&&(e.op===`<<`&&n<s||e.op===`>>`&&n>=t-s)?`lost`:``)}),(0,K.jsx)(`span`,{className:`bt-dec`,children:String((e.op,e.a))})]}),!i&&e.op!==`~`&&(0,K.jsxs)(`div`,{className:`bt-row`,children:[(0,K.jsx)(`span`,{className:`bt-op`,children:e.op}),(0,K.jsx)(`span`,{className:`bt-bits`,children:o(a)}),(0,K.jsx)(`span`,{className:`bt-dec`,children:String(e.b)})]}),i&&(0,K.jsxs)(`div`,{className:`bt-row`,children:[(0,K.jsx)(`span`,{className:`bt-op`,children:e.op}),(0,K.jsxs)(`span`,{className:`bt-bits bt-shift`,children:[`by `,s,` place`,s===1?``:`s`,` `,e.op===`<<`?`= × 2^${s} = × ${2**s}`:`= ÷ 2^${s} = ÷ ${2**s} (integer)`]}),(0,K.jsx)(`span`,{className:`bt-dec`})]}),(0,K.jsxs)(`div`,{className:`bt-row bt-res`,children:[(0,K.jsx)(`span`,{className:`bt-op`,children:`=`}),(0,K.jsx)(`span`,{className:`bt-bits`,children:o(r,o=>!i&&e.op!==`~`?e.op===`&`&&n[o]===`1`&&a[o]===`1`||e.op===`|`&&r[o]===`1`||e.op===`^`&&r[o]===`1`?`hit`:``:i&&(e.op===`<<`&&o>=t-s||e.op===`>>`&&o<s)?`newz`:``)}),(0,K.jsx)(`span`,{className:`bt-dec`,children:String(e.r)})]}),(0,K.jsx)(`div`,{className:`bt-note`,children:Iu[e.op]})]})}var zu={start:`start`,decl:`definition`,stmt:`statement`,cond:`decision`,call:`function call`,return:`return`,end:`end`,error:`error`,input:`waiting for input`,jump:`jump`};function Bu({step:e,prevOut:t,out:n,idx:r,total:i}){let a=n.slice(t,e.out);return(0,K.jsxs)(`div`,{className:`explain k-${e.kind}`,children:[(0,K.jsxs)(`div`,{className:`ex-head`,children:[(0,K.jsx)(`span`,{className:`kind kind-${e.kind}`,children:zu[e.kind]}),e.branch!==void 0&&(0,K.jsx)(`span`,{className:`branch ${e.branch?`yes`:`no`}`,children:e.branch?`true`:`false`}),(0,K.jsxs)(`span`,{className:`ex-pos`,children:[`step `,r+1,` / `,i,` · line `,e.line,e.fn?` · in ${e.fn}()`:``]})]}),(0,K.jsx)(`p`,{className:`ex-desc`,children:e.desc}),a&&(0,K.jsxs)(`div`,{className:`ex-printed`,children:[`screen output: `,(0,K.jsx)(`code`,{children:a.replace(/\n/g,`⏎
`)})]}),e.warn.map((e,t)=>(0,K.jsxs)(`div`,{className:`ex-warn`,children:[`⚠ `,e]},t)),e.evals.length>0&&(0,K.jsxs)(`details`,{className:`ex-evals`,open:!0,children:[(0,K.jsxs)(`summary`,{children:[`How the expression was evaluated (`,e.evals.length,` part`,e.evals.length>1?`s`:``,`, inner first)`]}),(0,K.jsx)(`ol`,{children:e.evals.map((e,t)=>(0,K.jsxs)(`li`,{children:[(0,K.jsx)(`code`,{children:e.src}),` `,(0,K.jsx)(`span`,{className:`arrow`,children:`⇒`}),` `,(0,K.jsx)(`span`,{className:`evval`,children:e.val}),e.bits&&(0,K.jsx)(Ru,{b:e.bits})]},t))})]})]})}function Vu({steps:e,idx:t,onPick:n}){let{cols:r,rows:i,lo:a}=(0,l.useMemo)(()=>{let n=[],r=new Set,i=Math.max(0,Math.min(t-300,e.length-600)),a=Math.min(e.length,i+600);for(let t=0;t<e.length;t++){let i=e[t];for(let e of[...i.globals,...i.frames.flatMap(e=>e.vars)]){let t=e.key;r.has(t)||(r.add(t),n.push(e))}}let o=[];for(let t=i;t<a;t++){let r=e[t],i=new Wo(r.mem),a=new Map;for(let e of[...r.globals,...r.frames.flatMap(e=>e.vars)])a.set(e.key,e);o.push({i:t,s:r,cells:n.map(e=>a.has(e.key)?Zs(i,a.get(e.key).addr,a.get(e.key).type):null)})}return{cols:n,rows:o,lo:i}},[e,t]),o=(0,l.useRef)(null);if((0,l.useEffect)(()=>{o.current?.scrollIntoView({block:`nearest`})},[t]),!r.length)return(0,K.jsx)(`div`,{className:`empty pad`,children:`No variables yet.`});let s=new Map;for(let e of r)s.set(e.name,(s.get(e.name)??0)+1);return(0,K.jsxs)(`div`,{className:`memtable-wrap`,children:[(0,K.jsxs)(`table`,{className:`memtable`,children:[(0,K.jsx)(`thead`,{children:(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`th`,{children:`step`}),(0,K.jsx)(`th`,{children:`line`}),r.map(e=>(0,K.jsxs)(`th`,{title:`${X(e.type,e.name)} – ${e.kind}${e.fn?` in `+e.fn+`()`:``}`,children:[e.name,(0,K.jsx)(`small`,{children:(s.get(e.name)??0)>1||e.kind!==`local`?e.fn?e.fn:`global`:``})]},e.key))]})}),(0,K.jsx)(`tbody`,{children:i.map((e,r)=>{let a=r>0?i[r-1].cells:null;return(0,K.jsxs)(`tr`,{ref:e.i===t?o:void 0,className:e.i===t?`cur`:e.i>t?`future`:``,onClick:()=>n(e.i),children:[(0,K.jsx)(`td`,{children:e.i+1}),(0,K.jsx)(`td`,{children:e.s.line}),e.cells.map((e,t)=>{let n=e!==null&&(!a||a[t]!==e);return(0,K.jsx)(`td`,{className:e===null?`dead`:n?`chg`:`same`,children:e===null?``:n?e:`〃`},t)})]},e.i)})})]}),a>0&&(0,K.jsxs)(`div`,{className:`note`,children:[`showing steps `,a+1,`… (window around the current step)`]})]})}var Hu=(e,t,n)=>e.some(([e,r])=>e<t+n&&t<e+r),Uu=64;function Wu({addr:e,t,ctx:n,label:r,sub:i}){let a=J(t),o=Xs(n.mv,e,t),s=Hu(n.writes,e,a),c=!s&&Hu(n.reads,e,a),l=t.k===`ptr`,u=l&&o.raw!==null?Number(o.raw):0,d=o.text,f=`${X(t)} at ${Z(e)} (${a} byte${a>1?`s`:``})`;if(o.init||(f+=` – NOT initialised: contains leftover garbage`),l){if(u===0&&o.init)d=(0,K.jsx)(`span`,{className:`nullptr`,children:`NULL ⏚`});else{let e=n.funcs.get(u),r=e?`function ${e}`:n.describe(u,t.to);d=(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`span`,{className:`ptr-addr`,children:tc(u)}),(0,K.jsx)(`span`,{className:`ptr-to`,children:o.init&&r?`→ ${r.replace(/^&/,``)}`:`→ ???`})]}),f+=`\nholds the address ${Z(u)}${r?` = `+r:` – points nowhere useful!`}`}}else if(t.k===`int`&&t.name===`char`&&o.raw!==null){let e=Number(o.raw),t=Ys(e&255);d=(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`span`,{className:`ch`,children:t?`'${t}'`:`·`}),(0,K.jsx)(`span`,{className:`ch-code`,children:e})]})}return(0,K.jsxs)(`div`,{className:`house ${ec(t)}${s?` wrote`:``}${c?` read`:``}${o.init?``:` garbage`}`,"data-a":e,"data-n":a,"data-ptr":l&&o.init&&u?u:void 0,"data-ptrn":l?J(t.to):void 0,title:f,children:[(0,K.jsx)(`div`,{className:`roof`,children:(0,K.jsx)(`span`,{children:tc(e)})}),(0,K.jsxs)(`div`,{className:`walls`,children:[(0,K.jsx)(`div`,{className:`val`,children:d}),n.binary&&o.raw!==null&&(t.k===`int`?(0,K.jsx)(`div`,{className:`bits`,children:Qs(o.raw,a)}):t.k===`float`?(0,K.jsx)(`div`,{className:`bits`,children:$s(Number(o.raw),t.name===`float`)}):null),!o.init&&(0,K.jsx)(`div`,{className:`garbage-tag`,children:`garbage`})]}),r!==void 0&&(0,K.jsx)(`div`,{className:`hname`,children:r}),i&&(0,K.jsx)(`div`,{className:`htype`,children:i})]})}function Gu({addr:e,t,ctx:n,label:r,sub:i}){if(t.k===`arr`){let a=t.n??0,o=J(t.of),s=Math.min(a,Uu);return t.of.k===`arr`?(0,K.jsxs)(`div`,{className:`arr2d`,"data-a":e,"data-n":J(t),children:[r!==void 0&&(0,K.jsxs)(`div`,{className:`arr-label`,children:[r,` `,(0,K.jsx)(`span`,{className:`htype`,children:i})]}),Array.from({length:Math.min(a,16)},(r,i)=>(0,K.jsxs)(`div`,{className:`arr2d-row`,children:[(0,K.jsxs)(`span`,{className:`rowidx`,children:[`[`,i,`]`]}),(0,K.jsx)(Gu,{addr:e+i*o,t:t.of,ctx:n})]},i))]}):(0,K.jsxs)(`div`,{className:`street`,"data-a":e,"data-n":J(t),children:[r!==void 0&&(0,K.jsxs)(`div`,{className:`arr-label`,children:[r,` `,(0,K.jsx)(`span`,{className:`htype`,children:i})]}),(0,K.jsxs)(`div`,{className:`street-row`,children:[Array.from({length:s},(r,i)=>t.of.k===`struct`?(0,K.jsx)(Gu,{addr:e+i*o,t:t.of,ctx:n,label:`[${i}]`},i):(0,K.jsx)(Wu,{addr:e+i*o,t:t.of,ctx:n,label:(0,K.jsxs)(`span`,{className:`idx`,children:[`[`,i,`]`]})},i)),a>s&&(0,K.jsxs)(`div`,{className:`more`,children:[`… `,a-s,` more`]})]})]})}return t.k===`struct`?(0,K.jsxs)(`div`,{className:`struct-house${Hu(n.writes,e,J(t))?` wrote`:``}`,"data-a":e,"data-n":J(t),title:`struct ${t.info.tag} at ${Z(e)} (${J(t)} bytes)`,children:[(0,K.jsx)(`div`,{className:`roof wide`,children:(0,K.jsx)(`span`,{children:tc(e)})}),(0,K.jsx)(`div`,{className:`rooms`,children:t.info.fields.map(t=>(0,K.jsx)(`div`,{className:`room`,children:(0,K.jsx)(Gu,{addr:e+t.offset,t:t.type,ctx:n,label:(0,K.jsxs)(`span`,{className:`field`,children:[`.`,t.name]}),sub:X(t.type)})},t.name))}),r!==void 0&&(0,K.jsx)(`div`,{className:`hname`,children:r}),i&&(0,K.jsx)(`div`,{className:`htype`,children:i})]}):(0,K.jsx)(Wu,{addr:e,t,ctx:n,label:r,sub:i})}function Ku({v:e,ctx:t}){let n=e.kind===`param`?`param`:e.kind===`static`?`static`:null;return(0,K.jsx)(`div`,{className:`var${e.hidden?` hidden-var`:``}`,title:e.hidden?`${e.name} is covered (überdeckt) by an inner variable with the same name – alive, but not visible here`:void 0,children:(0,K.jsx)(Gu,{addr:e.addr,t:e.type,ctx:t,label:(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`b`,{children:e.name}),n&&(0,K.jsx)(`span`,{className:`badge b-${n}`,children:n}),e.hidden&&(0,K.jsx)(`span`,{className:`badge b-hidden`,children:`covered`})]}),sub:X(e.type)})})}function qu({b:e,ctx:t}){let n=e.elem&&e.elem.k!==`void`&&J(e.elem)>0?e.elem:void 0,r=n?Math.floor(e.size/J(n)):0;return(0,K.jsxs)(`div`,{className:`heap-block${e.freed?` freed`:``}`,children:[(0,K.jsxs)(`div`,{className:`hb-head`,children:[(0,K.jsxs)(`b`,{children:[`block #`,e.id]}),` `,e.how,`(`,e.size,` bytes) · line `,e.line,` `,e.freed&&(0,K.jsx)(`span`,{className:`badge b-freed`,children:`freed`})]}),(0,K.jsx)(`div`,{className:`hb-body`,"data-a":e.addr,"data-n":Math.max(1,e.size),children:n&&r>0?r===1?(0,K.jsx)(Gu,{addr:e.addr,t:n,ctx:t,label:(0,K.jsx)(`span`,{className:`idx`,children:`*p`}),sub:X(n)}):(0,K.jsx)(Gu,{addr:e.addr,t:{k:`arr`,of:n,n:r},ctx:t,label:(0,K.jsx)(`span`,{className:`idx`,children:`no name – reachable only by pointer`}),sub:`${r} × ${X(n)}`}):(0,K.jsx)(Ju,{addr:e.addr,n:Math.min(e.size,32),ctx:t})})]})}function Ju({addr:e,n:t,ctx:n}){let r=n.mv.bytes(e,t);return r?(0,K.jsx)(`div`,{className:`rawbytes`,"data-a":e,"data-n":t,children:Array.from(r,(t,r)=>(0,K.jsx)(`span`,{className:n.mv.isInit(e+r,1)?``:`garbage`,children:t.toString(16).padStart(2,`0`)},r))}):null}function Yu(e){let t=[...e.globals];for(let n of e.frames)t.push(...n.vars);let n=(e,t,r,i)=>{if(r===0&&(!i||t.k!==`arr`||J(t)===J(i))&&(!i||t.k!==`struct`||J(i)===J(t)))return e;if(t.k===`arr`){let a=J(t.of),o=Math.floor(r/a);return n(`${e}[${o}]`,t.of,r-o*a,i)}if(t.k===`struct`){let a=t.info.fields.find(e=>r>=e.offset&&r<e.offset+J(e.type));if(a)return n(`${e}.${a.name}`,a.type,r-a.offset,i)}return r?`${e}+${r}`:e};return(r,i)=>{for(let e of t){let t=J(e.type);if(r>=e.addr&&r<e.addr+Math.max(1,t))return n(e.name,e.type,r-e.addr,i);if(e.type.k===`arr`&&r===e.addr+t)return`${e.name}[${e.type.n}] (past the end)`}for(let t of e.heap)if(r>=t.addr&&r<t.addr+Math.max(1,t.size)){let e=t.elem??i,n=r-t.addr,a=`block #${t.id}${t.freed?` (freed!)`:``}`;return e&&J(e)&&n%J(e)===0&&t.size>J(e)?`${a}[${n/J(e)}]`:n?`${a}+${n}`:a}for(let t of e.strings)if(r>=t.addr&&r<=t.addr+t.len)return`"string"${r>t.addr?`+`+(r-t.addr):``}`;return r>=0xffff7c80&&r<0xffffcc80&&r<e.sp?`dead stack memory`:``}}var Xu=[`#7c3aed`,`#db2777`,`#0891b2`,`#ea580c`,`#16a34a`,`#2563eb`,`#9333ea`,`#ca8a04`];function Zu({step:e,binary:t}){let n=(0,l.useMemo)(()=>new Wo(e.mem),[e]),r=(0,l.useMemo)(()=>new Map(e.funcAddrs.map(e=>[e.addr,e.name])),[e]),i=(0,l.useMemo)(()=>Yu(e),[e]),a={mv:n,writes:e.writes,reads:e.reads,binary:t,describe:i,funcs:r},o=(0,l.useRef)(null),[s,c]=(0,l.useState)([]),[u,d]=(0,l.useState)({w:0,h:0}),[f,p]=(0,l.useState)(null);(0,l.useLayoutEffect)(()=>{let t=o.current;if(!t)return;let n=()=>{let n=t.getBoundingClientRect(),r=[...t.querySelectorAll(`[data-a]`)].map(e=>({e,a:Number(e.dataset.a),n:Number(e.dataset.n)})),i=[];t.querySelectorAll(`[data-ptr]`).forEach((a,o)=>{let s=Number(a.dataset.ptr),c=Number(a.dataset.ptrn),l;for(let e of r)if(e.e!==a&&s>=e.a&&s<e.a+Math.max(1,e.n)){let t=e.a===s&&e.n===c,n=l&&l.a===s&&l.n===c;(!l||t&&!n||!n&&!t&&e.n<l.n)&&(l=e)}if(!l)return;let u=a.querySelector(`.walls`).getBoundingClientRect(),d=(l.e.querySelector(`:scope > .roof, :scope > .walls`)??l.e).getBoundingClientRect(),f=u.right-n.left+t.scrollLeft-4,p=u.top+u.height/2-n.top+t.scrollTop,m=d.left+d.width/2-n.left+t.scrollLeft,h=d.top-n.top+t.scrollTop+2,g=Math.max(40,Math.abs(m-f)*.4),_=h<p?`M${f},${p} C${f+g},${p} ${m},${h-40} ${m},${h}`:`M${f},${p} C${f+g},${p} ${m},${h-Math.max(30,(h-p)*.5)} ${m},${h}`,v=Hu(e.writes,Number(a.dataset.a),8);i.push({d:_,c:Xu[o%Xu.length],w:v,key:a.dataset.a})}),c(i),d({w:t.scrollWidth,h:t.scrollHeight})};n();let r=new ResizeObserver(n);return r.observe(t),()=>r.disconnect()},[e,t]);let m=[...e.frames].reverse(),h=e.frames.some(e=>e.vars.some(e=>Qu(e.type)))||e.globals.some(e=>Qu(e.type)),g=new Set;for(let t of[...e.globals,...e.frames.flatMap(e=>e.vars)])if(t.type.k===`ptr`){let e=n.scalar(t.addr,t.type);e!==null&&g.add(Number(e))}let _=e.strings.filter(e=>[...g].some(t=>t>=e.addr&&t<=e.addr+e.len));return(0,K.jsxs)(`div`,{className:`memview`,ref:o,onMouseOver:e=>p(e.target.closest(`[data-ptr]`)?.dataset.a??null),onMouseLeave:()=>p(null),children:[(0,K.jsxs)(`svg`,{className:`arrows`,width:u.w,height:u.h,children:[(0,K.jsx)(`defs`,{children:Xu.map((e,t)=>(0,K.jsx)(`marker`,{id:`ah${t}`,viewBox:`0 0 10 10`,refX:`8`,refY:`5`,markerWidth:`7`,markerHeight:`7`,orient:`auto-start-reverse`,children:(0,K.jsx)(`path`,{d:`M0,0 L10,5 L0,10 z`,fill:e})},t))}),s.map(e=>(0,K.jsx)(`path`,{d:e.d,stroke:e.c,strokeWidth:e.w||f===e.key?3.2:2,fill:`none`,opacity:f&&f!==e.key?.25:.9,markerEnd:`url(#ah${Xu.indexOf(e.c)})`,className:e.w?`arrow-new`:void 0},e.key))]}),(0,K.jsxs)(`section`,{className:`seg seg-stack`,children:[(0,K.jsxs)(`h4`,{children:[`Stack `,(0,K.jsx)(`small`,{children:`local variables & parameters · newest call on top · each call gets its own frame`})]}),m.length===0&&(0,K.jsx)(`div`,{className:`empty`,children:`No function is running.`}),m.map((e,t)=>(0,K.jsxs)(`div`,{className:`frame${t===0?` active`:` waiting`}`,children:[(0,K.jsxs)(`div`,{className:`frame-head`,children:[(0,K.jsxs)(`b`,{children:[e.fn,`()`]}),(0,K.jsx)(`span`,{children:t===0?`running · line ${e.line}`:`waiting at line ${e.line} for ${m[t-1].fn}() to return`}),e.ret!==void 0&&(0,K.jsxs)(`span`,{className:`ret`,children:[`returns `,e.ret]})]}),(0,K.jsxs)(`div`,{className:`frame-vars`,children:[e.vars.length===0&&(0,K.jsx)(`div`,{className:`empty`,children:`no local variables yet`}),e.vars.map(e=>(0,K.jsx)(Ku,{v:e,ctx:a},e.key))]})]},e.depth+e.fn))]}),e.globals.length>0&&(0,K.jsxs)(`section`,{className:`seg seg-data`,children:[(0,K.jsxs)(`h4`,{children:[`Global & static variables `,(0,K.jsx)(`small`,{children:`data segment · exist for the whole program · start as 0`})]}),(0,K.jsx)(`div`,{className:`frame-vars`,children:e.globals.map(e=>(0,K.jsx)(Ku,{v:e,ctx:a},e.key))})]}),e.heap.length>0&&(0,K.jsxs)(`section`,{className:`seg seg-heap`,children:[(0,K.jsxs)(`h4`,{children:[`Heap `,(0,K.jsx)(`small`,{children:`malloc / calloc / realloc · lives until free() · blocks have no names`})]}),(0,K.jsx)(`div`,{className:`heap`,children:e.heap.map(e=>(0,K.jsx)(qu,{b:e,ctx:a},e.id))})]}),_.length>0&&(0,K.jsxs)(`section`,{className:`seg seg-ro`,children:[(0,K.jsxs)(`h4`,{children:[`String literals `,(0,K.jsx)(`small`,{children:`read-only memory`})]}),_.map(e=>(0,K.jsx)(`div`,{className:`frame-vars`,children:(0,K.jsx)(Gu,{addr:e.addr,t:{k:`arr`,of:{k:`int`,name:`char`,unsigned:!1},n:e.len+1},ctx:a,label:(0,K.jsxs)(`span`,{className:`idx`,children:[`"`,n.cstring(e.addr),`"`]})})},e.addr))]}),h&&(0,K.jsxs)(`section`,{className:`seg seg-code`,children:[(0,K.jsxs)(`h4`,{children:[`Code segment `,(0,K.jsx)(`small`,{children:`machine code of the functions · a function pointer holds such an address`})]}),(0,K.jsx)(`div`,{className:`frame-vars`,children:e.funcAddrs.map(e=>(0,K.jsxs)(`div`,{className:`house t-code`,"data-a":e.addr,"data-n":1,title:`machine code of ${e.name}() starts at ${Z(e.addr)}`,children:[(0,K.jsx)(`div`,{className:`roof`,children:(0,K.jsx)(`span`,{children:tc(e.addr)})}),(0,K.jsx)(`div`,{className:`walls`,children:(0,K.jsxs)(`div`,{className:`val`,children:[e.name,`()`]})})]},e.name))})]}),(0,K.jsxs)(`div`,{className:`addr-note`,children:[`Addresses look like the lecture's 64-bit Cygwin machine: stack near `,Z(Ho),` (grows downward), code near `,Z(Lo),`. Hover a house for its full address.`]})]})}function Qu(e){return e.k===`ptr`?e.to.k===`func`:e.k===`arr`?Qu(e.of):e.k===`struct`&&e.info.fields.some(e=>Qu(e.type))}var $u=`clab.visualizer`;function ed(){try{let e=JSON.parse(localStorage.getItem($u)??`null`);if(e&&typeof e.code==`string`)return{code:e.code,input:String(e.input??``),title:String(e.title??``)}}catch{}let e=_s(`zeiger-haus`);return{code:e.code,input:e.input??``,title:e.title}}function td({load:e,active:t=!0}){let n=(0,l.useMemo)(ed,[]),[r,i]=(0,l.useState)(n.code),[a,o]=(0,l.useState)(n.input),[s,c]=(0,l.useState)(n.title),[u,d]=(0,l.useState)(!1),[f,p]=(0,l.useState)(()=>fs(n.code,{input:n.input})),[m,h]=(0,l.useState)(0),[g,_]=(0,l.useState)(!1),[v,y]=(0,l.useState)(()=>Number(localStorage.getItem(`clab.speed`)??500)),[b,x]=(0,l.useState)(()=>localStorage.getItem(`clab.panel`)||`memory`),[S,ee]=(0,l.useState)(!1),[te,C]=(0,l.useState)(new Set),[ne,w]=(0,l.useState)(``),re=(0,l.useRef)(!0),ie=(0,l.useRef)(-1);(0,l.useEffect)(()=>{e&&e.nonce!==ie.current&&(ie.current=e.nonce,i(e.code),o(e.input??``),c(e.title??``),d(!1),h(0),_(!1))},[e]),(0,l.useEffect)(()=>{let e=setTimeout(()=>{let e=fs(r,{input:a,eof:u});p(e),h(t=>re.current?0:Math.min(t,Math.max(0,e.steps.length-1))),re.current=!1,localStorage.setItem($u,JSON.stringify({code:r,input:a,title:s}))},re.current?0:350);return()=>clearTimeout(e)},[r,a,u,s]);let ae=f.steps,T=ae.length,oe=T?ae[Math.min(m,T-1)]:void 0,E=Math.min(m,Math.max(0,T-1)),se=(0,l.useCallback)(e=>h(Math.max(0,Math.min(T-1,e))),[T]);(0,l.useEffect)(()=>{if(!g)return;if(E>=T-1){_(!1);return}let e=setTimeout(()=>{let e=E+1;h(e),te.has(ae[e].line)&&ae[e].line!==ae[E].line&&_(!1)},v);return()=>clearTimeout(e)},[g,E,T,v,te,ae]);let ce=()=>{for(let e=E+1;e<T;e++)if(te.has(ae[e].line)&&ae[e].line!==ae[E].line)return se(e);se(T-1)},le=()=>{let e=ae[E].frames.length;for(let t=E+1;t<T;t++)if(ae[t].frames.length<=e&&ae[t].line!==ae[E].line)return se(t);se(T-1)};(0,l.useEffect)(()=>{if(!t)return;let e=e=>{let t=e.target.tagName,n=t===`TEXTAREA`||t===`INPUT`||t===`SELECT`;e.key===`F10`||e.key===`F11`?(e.preventDefault(),e.shiftKey?se(E-1):e.key===`F10`?le():se(E+1)):e.key===`F5`?(e.preventDefault(),e.shiftKey?se(0):ce()):n||e.ctrlKey||e.metaKey||e.altKey||(e.key===`ArrowRight`?(e.preventDefault(),se(E+1)):e.key===`ArrowLeft`?(e.preventDefault(),se(E-1)):e.key===`Home`?se(0):e.key===`End`?se(T-1):e.key===` `&&(e.preventDefault(),_(e=>!e)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)});let ue=e=>{x(e),localStorage.setItem(`clab.panel`,e)},de=(0,l.useMemo)(()=>{let e=new Set;for(let t=0;t<=E&&t<T;t++)e.add(ae[t].line);return e},[ae,E,T]),fe=e=>{let t=_s(e);t&&(i(t.code),o(t.input??``),c(t.title),d(!1),h(0),_(!1))},pe=gs.find(e=>e.title===s),me=()=>{o(e=>e+ne+`
`),w(``)},he=E>0?ae[E-1].out:0,ge=f.status===`compile`?f.error?.line:void 0;return(0,K.jsxs)(`div`,{className:`viz`,children:[(0,K.jsxs)(`div`,{className:`viz-bar`,children:[(0,K.jsxs)(`select`,{className:`ex-pick`,value:pe?.id??``,onChange:e=>fe(e.target.value),"aria-label":`Load an example program`,children:[(0,K.jsx)(`option`,{value:``,children:pe?``:s?`✎ ${s} (edited)`:`✎ your own program`}),hs.map(e=>(0,K.jsx)(`optgroup`,{label:e.title,children:gs.filter(t=>t.chapter===e.id).map(e=>(0,K.jsx)(`option`,{value:e.id,children:e.title},e.id))},e.id))]}),(0,K.jsxs)(`div`,{className:`controls`,role:`toolbar`,"aria-label":`Step controls`,children:[(0,K.jsx)(`button`,{onClick:()=>se(0),disabled:E===0,title:`To the start (Home / Shift+F5)`,children:`⏮`}),(0,K.jsx)(`button`,{onClick:()=>se(E-1),disabled:E===0,title:`One step back (← / Shift+F10)`,children:`◀ Back`}),(0,K.jsx)(`button`,{className:`primary`,onClick:()=>se(E+1),disabled:E>=T-1,title:`Next step (→ / F11)`,children:`Step ▶`}),(0,K.jsx)(`button`,{onClick:le,disabled:E>=T-1,title:`Next line – steps over function calls (F10)`,children:`Over ⤼`}),(0,K.jsx)(`button`,{onClick:()=>_(e=>!e),disabled:E>=T-1&&!g,title:`Play / pause (Space)`,children:g?`⏸ Pause`:`⏵ Play`}),(0,K.jsx)(`button`,{onClick:ce,disabled:E>=T-1,title:`Run to the next breakpoint or to the end (F5). Click a line number to set a breakpoint.`,children:`⏭ Run`}),(0,K.jsx)(`label`,{className:`speed`,title:`Playback speed`,children:(0,K.jsx)(`input`,{type:`range`,min:60,max:1500,step:20,value:1560-v,onChange:e=>{let t=1560-Number(e.target.value);y(t),localStorage.setItem(`clab.speed`,String(t))}})})]}),(0,K.jsx)(`input`,{className:`scrub`,type:`range`,min:0,max:Math.max(0,T-1),value:E,onChange:e=>se(Number(e.target.value)),"aria-label":`Step slider`}),(0,K.jsxs)(`span`,{className:`stepcount`,children:[T?E+1:0,`/`,T]})]}),(0,K.jsxs)(`div`,{className:`viz-main`,children:[(0,K.jsxs)(`div`,{className:`viz-left`,children:[pe&&(0,K.jsxs)(`div`,{className:`watch`,children:[`💡 `,pe.watch]}),(0,K.jsx)(Es,{value:r,onChange:e=>{i(e),pe&&c(pe.title+` `)},line:f.status===`compile`?void 0:oe?.line,errorLine:ge,errorMsg:f.status===`compile`?f.error?.msg:void 0,breakpoints:te,visited:de,onToggleBreakpoint:e=>C(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}),(0,K.jsxs)(`div`,{className:`io`,children:[(0,K.jsxs)(`div`,{className:`io-in`,children:[(0,K.jsxs)(`label`,{htmlFor:`stdin`,children:[`Keyboard input (stdin) `,(0,K.jsx)(`small`,{children:`one value per line – used by scanf / getchar`})]}),(0,K.jsx)(`textarea`,{id:`stdin`,value:a,onChange:e=>o(e.target.value),rows:2,spellCheck:!1}),(0,K.jsxs)(`label`,{className:`eof`,children:[(0,K.jsx)(`input`,{type:`checkbox`,checked:u,onChange:e=>d(e.target.checked)}),` end of input (EOF, like Ctrl+Z)`]})]}),(0,K.jsxs)(`div`,{className:`io-out`,children:[(0,K.jsx)(`div`,{className:`io-title`,children:`Screen output`}),(0,K.jsxs)(`pre`,{className:`console`,children:[f.stdout.slice(0,he),(0,K.jsx)(`mark`,{children:f.stdout.slice(he,oe?.out??0)}),f.status===`input`&&E===T-1&&(0,K.jsx)(`span`,{className:`prompt-line`,children:(0,K.jsx)(`input`,{autoFocus:!0,value:ne,placeholder:`type, then Enter`,onChange:e=>w(e.target.value),onKeyDown:e=>{e.key===`Enter`&&me()},"aria-label":`Program input`})}),(0,K.jsx)(`span`,{className:`future`,children:f.stdout.slice(oe?.out??0)})]})]})]})]}),(0,K.jsxs)(`div`,{className:`viz-right`,children:[f.status===`compile`?(0,K.jsxs)(`div`,{className:`explain k-error`,children:[(0,K.jsxs)(`div`,{className:`ex-head`,children:[(0,K.jsx)(`span`,{className:`kind kind-error`,children:`compile error`}),(0,K.jsxs)(`span`,{className:`ex-pos`,children:[`line `,f.error?.line]})]}),(0,K.jsx)(`p`,{className:`ex-desc`,children:f.error?.msg}),(0,K.jsx)(`p`,{className:`note`,children:`The compiler stops before the program can run. Fix the marked line – the program re-runs automatically.`})]}):oe?(0,K.jsx)(Bu,{step:oe,prevOut:he,out:f.stdout,idx:E,total:T}):null,f.status===`input`&&E===T-1&&(0,K.jsxs)(`div`,{className:`need-input`,children:[`⌨ The program waits for keyboard input. Type it in the console on the left and press Enter, or into the stdin box.`,` `,(0,K.jsx)(`button`,{className:`small`,onClick:()=>d(!0),children:`send EOF`})]}),f.status===`limit`&&(0,K.jsxs)(`div`,{className:`ex-warn`,children:[`The program was stopped after `,T,` steps. Is the loop condition ever false?`]}),(0,K.jsxs)(`div`,{className:`tabs`,role:`tablist`,children:[(0,K.jsx)(`button`,{className:b===`memory`?`on`:``,onClick:()=>ue(`memory`),children:`🏠 Memory street`}),(0,K.jsx)(`button`,{className:b===`diagram`?`on`:``,onClick:()=>ue(`diagram`),children:`▦ Struktogramm / flowchart`}),(0,K.jsx)(`button`,{className:b===`table`?`on`:``,onClick:()=>ue(`table`),children:`☷ Speicherbelegungsplan`}),(0,K.jsx)(`button`,{className:b===`bytes`?`on`:``,onClick:()=>ue(`bytes`),children:`01 Raw bytes`}),b===`memory`&&(0,K.jsxs)(`label`,{className:`bin-toggle`,children:[(0,K.jsx)(`input`,{type:`checkbox`,checked:S,onChange:e=>ee(e.target.checked)}),` show bits`]})]}),(0,K.jsx)(`div`,{className:`panel`,children:f.status===`compile`||!oe?(0,K.jsx)(`div`,{className:`empty pad`,children:`Nothing to show until the program compiles.`}):b===`memory`?(0,K.jsx)(Zu,{step:oe,binary:S}):b===`diagram`?(0,K.jsx)(Pu,{program:f.program,fn:oe.fn||`main`,activeNode:oe.node,branch:oe.branch,onPickNode:e=>{let t=new Set(e);for(let e=E+1;e<T;e++)if(t.has(ae[e].node))return se(e);for(let e=0;e<=E;e++)if(t.has(ae[e].node))return se(e)}}):b===`table`?(0,K.jsx)(Vu,{steps:ae,idx:E,onPick:se}):(0,K.jsx)(Fu,{step:oe})})]})]})]})}var nd=[{id:`viz`,label:`Visualizer`,key:`1`},{id:`lessons`,label:`Lessons`,key:`2`},{id:`exercises`,label:`Übungen`,key:`3`},{id:`tools`,label:`Tools`,key:`4`},{id:`exam`,label:`Exam prep`,key:`5`},{id:`mock`,label:`Probeklausuren`,key:`6`},{id:`train`,label:`Prüfungstraining`,key:`7`}];function rd(){let[,e,t]=location.hash.replace(/^#/,``).split(`/`);return{tab:nd.find(t=>t.id===e)?.id??`viz`,sub:t?decodeURIComponent(t):void 0}}function id(){let[e,t]=(0,l.useState)(rd),[n,r]=(0,l.useState)(),[i,a]=(0,l.useState)(!1),[o,s]=(0,l.useState)(()=>localStorage.getItem(`clab.theme`)||(matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`));(0,l.useEffect)(()=>{let e=()=>t(rd());return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),(0,l.useEffect)(()=>{document.documentElement.dataset.theme=o,localStorage.setItem(`clab.theme`,o)},[o]);let c=(0,l.useCallback)((e,t)=>{location.hash=`/${e}${t?`/`+encodeURIComponent(t):``}`},[]),u=(0,l.useCallback)((e,t,n)=>{r({code:e,input:t,title:n,nonce:Date.now()}),c(`viz`)},[c]);return(0,l.useEffect)(()=>{let e=e=>{e.key===`Escape`&&a(!1),e.altKey&&!e.ctrlKey&&/^[1-7]$/.test(e.key)&&(e.preventDefault(),c(nd[Number(e.key)-1].id)),e.key===`F1`&&(e.preventDefault(),a(e=>!e))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[c]),(0,K.jsxs)(`div`,{className:`app`,children:[(0,K.jsxs)(`header`,{className:`topbar`,children:[(0,K.jsxs)(`a`,{className:`logo`,href:`#/viz`,title:`C-Lab – Grundlagen der Informatik`,children:[(0,K.jsx)(`span`,{className:`logo-c`,children:`C`}),`-Lab `,(0,K.jsx)(`small`,{children:`GIT · HSD`})]}),(0,K.jsx)(`nav`,{className:`tabsnav`,"aria-label":`Main`,children:nd.map(t=>(0,K.jsx)(`a`,{href:`#/${t.id}`,className:e.tab===t.id?`on`:``,title:`Alt+${t.key}`,children:t.label},t.id))}),(0,K.jsx)(`span`,{className:`grow`}),(0,K.jsx)(`button`,{className:`icon`,onClick:()=>s(e=>e===`light`?`dark`:`light`),title:`Switch light / dark theme`,"aria-label":`Switch theme`,children:o===`light`?`☾`:`☀`}),(0,K.jsx)(`button`,{className:`icon`,onClick:()=>a(!0),title:`Help and keyboard shortcuts (F1)`,"aria-label":`Help`,children:`?`})]}),(0,K.jsxs)(`main`,{children:[(0,K.jsx)(`div`,{hidden:e.tab!==`viz`,className:`tabpane`,children:(0,K.jsx)(td,{load:n,active:e.tab===`viz`&&!i})}),e.tab===`lessons`&&(0,K.jsx)(bc,{id:e.sub,onNavigate:e=>c(`lessons`,e),open:u}),e.tab===`exercises`&&(0,K.jsx)(js,{n:e.sub?Number(e.sub):void 0,onNavigate:e=>c(`exercises`,String(e)),open:u}),e.tab===`tools`&&(0,K.jsx)(jl,{id:e.sub,onNavigate:e=>c(`tools`,e)}),e.tab===`exam`&&(0,K.jsx)(ro,{}),e.tab===`mock`&&(0,K.jsx)(yl,{sub:e.sub,onOpen:u}),e.tab===`train`&&(0,K.jsx)(Xl,{sub:e.sub,onNavigate:e=>c(`train`,e),onOpen:u})]}),i&&(0,K.jsx)(`div`,{className:`modal-bg`,onClick:()=>a(!1),children:(0,K.jsxs)(`div`,{className:`modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`help-title`,onClick:e=>e.stopPropagation(),children:[(0,K.jsx)(`h2`,{id:`help-title`,children:`How to use C-Lab`}),(0,K.jsxs)(`p`,{children:[`Write or load a C program in the `,(0,K.jsx)(`b`,{children:`Visualizer`}),`. It runs automatically after every change; then you walk through it step by step and see what happens in memory. Everything runs inside this page – no compiler, no internet needed.`]}),(0,K.jsx)(`table`,{className:`simple`,children:(0,K.jsxs)(`tbody`,{children:[(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`→ / F11`}),(0,K.jsx)(`td`,{children:`next step`})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`← / Shift+F10`}),(0,K.jsx)(`td`,{children:`previous step`})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`F10`}),(0,K.jsx)(`td`,{children:`next line, stepping over function calls`})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`F5`}),(0,K.jsx)(`td`,{children:`run to the next breakpoint (click a line number to set one)`})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`Space`}),(0,K.jsx)(`td`,{children:`play / pause`})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`Home / End`}),(0,K.jsx)(`td`,{children:`first / last step`})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`Alt+1 … Alt+7`}),(0,K.jsx)(`td`,{children:`switch between the main tabs`})]}),(0,K.jsxs)(`tr`,{children:[(0,K.jsx)(`td`,{children:`Esc`}),(0,K.jsx)(`td`,{children:`close this dialog`})]})]})}),(0,K.jsx)(`p`,{className:`note`,children:`The arrow keys and Space only step when the cursor is not inside the code editor. The simulated machine matches the lecture's 64-bit Cygwin system: int 4 bytes, long and pointers 8 bytes, little-endian, the stack grows downward. Your program, input and progress are saved in this browser.`}),(0,K.jsx)(`button`,{className:`primary`,onClick:()=>a(!1),autoFocus:!0,children:`Close`})]})})]})}(0,u.createRoot)(document.getElementById(`root`)).render((0,K.jsx)(l.StrictMode,{children:(0,K.jsx)(id,{})}))})();