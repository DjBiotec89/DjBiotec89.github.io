(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const io="186",wc=0,Lo=1,Ac=2,os=1,kl=2,hr=3,Si=0,rn=1,Yn=2,Jn=0,mr=1,ha=2,Po=3,Do=4,Rc=5,Wi=100,Cc=101,Lc=102,Pc=103,Dc=104,Ic=200,Uc=201,Nc=202,Fc=203,Gl=204,Hl=205,Oc=206,zc=207,Bc=208,kc=209,Gc=210,Hc=211,Vc=212,Wc=213,Xc=214,pa=0,ma=1,ga=2,vr=3,xa=4,_a=5,va=6,Ma=7,ro=0,qc=1,$c=2,Fn=0,Vl=1,Wl=2,Xl=3,so=4,ql=5,$l=6,Yl=7,Kl=300,bi=301,Ki=302,Is=303,Us=304,Es=306,Sa=1e3,Kn=1001,ba=1002,Wt=1003,Yc=1004,Ur=1005,Zt=1006,Ns=1007,_i=1008,fn=1009,Zl=1010,Jl=1011,Mr=1012,ao=1013,zn=1014,En=1015,Bn=1016,oo=1017,lo=1018,Sr=1020,Ql=35902,jl=35899,ec=1021,tc=1022,Tn=1023,jn=1026,vi=1027,co=1028,fo=1029,yi=1030,uo=1031,ho=1033,ls=33776,cs=33777,fs=33778,ds=33779,ya=35840,Ea=35841,Ta=35842,wa=35843,Aa=36196,Ra=37492,Ca=37496,La=37488,Pa=37489,ms=37490,Da=37491,Ia=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,za=37813,Ba=37814,ka=37815,Ga=37816,Ha=37817,Va=37818,Wa=37819,Xa=37820,qa=37821,$a=36492,Ya=36494,Ka=36495,Za=36283,Ja=36284,gs=36285,Qa=36286,Kc=3200,xs=0,Zc=1,li="",cn="srgb",_s="srgb-linear",vs="linear",xt="srgb",Fs=7680,Jc=519,Qc=512,jc=513,ef=514,po=515,tf=516,nf=517,mo=518,rf=519,sf=35044,Io="300 es",Nn=2e3,br=2001;function af(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ms(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function of(){const n=Ms("canvas");return n.style.display="block",n}const Uo={};function No(...n){const e="THREE."+n.shift();console.log(e,...n)}function nc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=nc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=nc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $i(...n){const e=n.join(" ");e in Uo||(Uo[e]=!0,Xe(...n))}function lf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const cf={[pa]:ma,[ga]:va,[xa]:Ma,[vr]:_a,[ma]:pa,[va]:ga,[Ma]:xa,[_a]:vr};class Ei{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fo=1234567;const gr=Math.PI/180,yr=180/Math.PI;function Qi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function go(n,e){return(n%e+e)%e}function ff(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function df(n,e,t){return n!==e?(t-n)/(e-n):0}function xr(n,e,t){return(1-t)*n+t*e}function uf(n,e,t,i){return xr(n,e,1-Math.exp(-t*i))}function hf(n,e=1){return e-Math.abs(go(n,e*2)-e)}function pf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function mf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function gf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xf(n,e){return n+Math.random()*(e-n)}function _f(n){return n*(.5-Math.random())}function vf(n){n!==void 0&&(Fo=n);let e=Fo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mf(n){return n*gr}function Sf(n){return n*yr}function bf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function yf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tf(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),f=a(t/2),c=s((e+i)/2),x=a((e+i)/2),m=s((e-i)/2),h=a((e-i)/2),p=s((i-e)/2),S=a((i-e)/2);switch(r){case"XYX":n.set(o*x,f*m,f*h,o*c);break;case"YZY":n.set(f*h,o*x,f*m,o*c);break;case"ZXZ":n.set(f*m,f*h,o*x,o*c);break;case"XZX":n.set(o*x,f*S,f*p,o*c);break;case"YXY":n.set(f*p,o*x,f*S,o*c);break;case"ZYZ":n.set(f*S,f*p,o*x,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const wf={DEG2RAD:gr,RAD2DEG:yr,generateUUID:Qi,clamp:at,euclideanModulo:go,mapLinear:ff,inverseLerp:df,lerp:xr,damp:uf,pingpong:hf,smoothstep:pf,smootherstep:mf,randInt:gf,randFloat:xf,randFloatSpread:_f,seededRandom:vf,degToRad:Mf,radToDeg:Sf,isPowerOfTwo:bf,ceilPowerOfTwo:yf,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Tf,normalize:Qt,denormalize:Xi},Eo=class Eo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eo.prototype.isVector2=!0;let nt=Eo;class ci{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let f=i[r+0],c=i[r+1],x=i[r+2],m=i[r+3],h=s[a+0],p=s[a+1],S=s[a+2],E=s[a+3];if(m!==E||f!==h||c!==p||x!==S){let _=f*h+c*p+x*S+m*E;_<0&&(h=-h,p=-p,S=-S,E=-E,_=-_);let g=1-o;if(_<.9995){const R=Math.acos(_),k=Math.sin(R);g=Math.sin(g*R)/k,o=Math.sin(o*R)/k,f=f*g+h*o,c=c*g+p*o,x=x*g+S*o,m=m*g+E*o}else{f=f*g+h*o,c=c*g+p*o,x=x*g+S*o,m=m*g+E*o;const R=1/Math.sqrt(f*f+c*c+x*x+m*m);f*=R,c*=R,x*=R,m*=R}}e[t]=f,e[t+1]=c,e[t+2]=x,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],f=i[r+1],c=i[r+2],x=i[r+3],m=s[a],h=s[a+1],p=s[a+2],S=s[a+3];return e[t]=o*S+x*m+f*p-c*h,e[t+1]=f*S+x*h+c*m-o*p,e[t+2]=c*S+x*p+o*h-f*m,e[t+3]=x*S-o*m-f*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,f=Math.sin,c=o(i/2),x=o(r/2),m=o(s/2),h=f(i/2),p=f(r/2),S=f(s/2);switch(a){case"XYZ":this._x=h*x*m+c*p*S,this._y=c*p*m-h*x*S,this._z=c*x*S+h*p*m,this._w=c*x*m-h*p*S;break;case"YXZ":this._x=h*x*m+c*p*S,this._y=c*p*m-h*x*S,this._z=c*x*S-h*p*m,this._w=c*x*m+h*p*S;break;case"ZXY":this._x=h*x*m-c*p*S,this._y=c*p*m+h*x*S,this._z=c*x*S+h*p*m,this._w=c*x*m-h*p*S;break;case"ZYX":this._x=h*x*m-c*p*S,this._y=c*p*m+h*x*S,this._z=c*x*S-h*p*m,this._w=c*x*m+h*p*S;break;case"YZX":this._x=h*x*m+c*p*S,this._y=c*p*m+h*x*S,this._z=c*x*S-h*p*m,this._w=c*x*m-h*p*S;break;case"XZY":this._x=h*x*m-c*p*S,this._y=c*p*m-h*x*S,this._z=c*x*S+h*p*m,this._w=c*x*m+h*p*S;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],f=t[9],c=t[2],x=t[6],m=t[10],h=i+o+m;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(x-f)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>m){const p=2*Math.sqrt(1+i-o-m);this._w=(x-f)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>m){const p=2*Math.sqrt(1+o-i-m);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(f+x)/p}else{const p=2*Math.sqrt(1+m-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(f+x)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,f=t._y,c=t._z,x=t._w;return this._x=i*x+a*o+r*c-s*f,this._y=r*x+a*f+s*o-i*c,this._z=s*x+a*c+i*f-r*o,this._w=a*x-i*o-r*f-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let f=1-t;if(o<.9995){const c=Math.acos(o),x=Math.sin(c);f=Math.sin(f*c)/x,t=Math.sin(t*c)/x,this._x=this._x*f+i*t,this._y=this._y*f+r*t,this._z=this._z*f+s*t,this._w=this._w*f+a*t,this._onChangeCallback()}else this._x=this._x*f+i*t,this._y=this._y*f+r*t,this._z=this._z*f+s*t,this._w=this._w*f+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const To=class To{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,f=e.w,c=2*(a*r-o*i),x=2*(o*t-s*r),m=2*(s*i-a*t);return this.x=t+f*c+a*m-o*x,this.y=i+f*x+o*c-s*m,this.z=r+f*m+s*x-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,f=t.z;return this.x=r*f-s*o,this.y=s*a-i*f,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Os.copy(this).projectOnVector(e),this.sub(Os)}reflect(e){return this.sub(Os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};To.prototype.isVector3=!0;let J=To;const Os=new J,Oo=new ci,wo=class wo{constructor(e,t,i,r,s,a,o,f,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,f,c)}set(e,t,i,r,s,a,o,f,c){const x=this.elements;return x[0]=e,x[1]=r,x[2]=o,x[3]=t,x[4]=s,x[5]=f,x[6]=i,x[7]=a,x[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],f=i[6],c=i[1],x=i[4],m=i[7],h=i[2],p=i[5],S=i[8],E=r[0],_=r[3],g=r[6],R=r[1],k=r[4],w=r[7],U=r[2],C=r[5],z=r[8];return s[0]=a*E+o*R+f*U,s[3]=a*_+o*k+f*C,s[6]=a*g+o*w+f*z,s[1]=c*E+x*R+m*U,s[4]=c*_+x*k+m*C,s[7]=c*g+x*w+m*z,s[2]=h*E+p*R+S*U,s[5]=h*_+p*k+S*C,s[8]=h*g+p*w+S*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],c=e[7],x=e[8];return t*a*x-t*o*c-i*s*x+i*o*f+r*s*c-r*a*f}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],c=e[7],x=e[8],m=x*a-o*c,h=o*f-x*s,p=c*s-a*f,S=t*m+i*h+r*p;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=m*E,e[1]=(r*c-x*i)*E,e[2]=(o*i-r*a)*E,e[3]=h*E,e[4]=(x*t-r*f)*E,e[5]=(r*s-o*t)*E,e[6]=p*E,e[7]=(i*f-c*t)*E,e[8]=(a*t-i*s)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const f=Math.cos(s),c=Math.sin(s);return this.set(i*f,i*c,-i*(f*a+c*o)+a+e,-r*c,r*f,-r*(-c*a+f*o)+o+t,0,0,1),this}scale(e,t){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zs.makeScale(e,t)),this}rotate(e){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zs.makeRotation(-e)),this}translate(e,t){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wo.prototype.isMatrix3=!0;let Ze=wo;const zs=new Ze,zo=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bo=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){const n={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===li?vs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return $i("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return $i("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_s]:{primaries:e,whitePoint:i,transfer:vs,toXYZ:zo,fromXYZ:Bo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:zo,fromXYZ:Bo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const ct=Af();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ri;class Rf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ri===void 0&&(Ri=Ms("canvas")),Ri.width=e.width,Ri.height=e.height;const r=Ri.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ri}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ms("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qn(t[i]/255)*255):t[i]=Qn(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cf=0;class xo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bs(r[a].image)):s.push(Bs(r[a]))}else s=Bs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Bs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let Lf=0;const ks=new J;class tn extends Ei{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,i=Kn,r=Kn,s=Zt,a=_i,o=Tn,f=fn,c=tn.DEFAULT_ANISOTROPY,x=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Qi(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=f,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ks).x}get height(){return this.source.getSize(ks).y}get depth(){return this.source.getSize(ks).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sa:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sa:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Kl;tn.DEFAULT_ANISOTROPY=1;const Ao=class Ao{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const f=e.elements,c=f[0],x=f[4],m=f[8],h=f[1],p=f[5],S=f[9],E=f[2],_=f[6],g=f[10];if(Math.abs(x-h)<.01&&Math.abs(m-E)<.01&&Math.abs(S-_)<.01){if(Math.abs(x+h)<.1&&Math.abs(m+E)<.1&&Math.abs(S+_)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const k=(c+1)/2,w=(p+1)/2,U=(g+1)/2,C=(x+h)/4,z=(m+E)/4,b=(S+_)/4;return k>w&&k>U?k<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(k),r=C/i,s=z/i):w>U?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=C/r,s=b/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=z/s,r=b/s),this.set(i,r,s,t),this}let R=Math.sqrt((_-S)*(_-S)+(m-E)*(m-E)+(h-x)*(h-x));return Math.abs(R)<.001&&(R=1),this.x=(_-S)/R,this.y=(m-E)/R,this.z=(h-x)/R,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ao.prototype.isVector4=!0;let Dt=Ao;class Pf extends Ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new tn(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends Pf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ic extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Df extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ys=class ys{constructor(e,t,i,r,s,a,o,f,c,x,m,h,p,S,E,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,f,c,x,m,h,p,S,E,_)}set(e,t,i,r,s,a,o,f,c,x,m,h,p,S,E,_){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=f,g[2]=c,g[6]=x,g[10]=m,g[14]=h,g[3]=p,g[7]=S,g[11]=E,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ys().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ci.setFromMatrixColumn(e,0).length(),s=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),f=Math.cos(r),c=Math.sin(r),x=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const h=a*x,p=a*m,S=o*x,E=o*m;t[0]=f*x,t[4]=-f*m,t[8]=c,t[1]=p+S*c,t[5]=h-E*c,t[9]=-o*f,t[2]=E-h*c,t[6]=S+p*c,t[10]=a*f}else if(e.order==="YXZ"){const h=f*x,p=f*m,S=c*x,E=c*m;t[0]=h+E*o,t[4]=S*o-p,t[8]=a*c,t[1]=a*m,t[5]=a*x,t[9]=-o,t[2]=p*o-S,t[6]=E+h*o,t[10]=a*f}else if(e.order==="ZXY"){const h=f*x,p=f*m,S=c*x,E=c*m;t[0]=h-E*o,t[4]=-a*m,t[8]=S+p*o,t[1]=p+S*o,t[5]=a*x,t[9]=E-h*o,t[2]=-a*c,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){const h=a*x,p=a*m,S=o*x,E=o*m;t[0]=f*x,t[4]=S*c-p,t[8]=h*c+E,t[1]=f*m,t[5]=E*c+h,t[9]=p*c-S,t[2]=-c,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){const h=a*f,p=a*c,S=o*f,E=o*c;t[0]=f*x,t[4]=E-h*m,t[8]=S*m+p,t[1]=m,t[5]=a*x,t[9]=-o*x,t[2]=-c*x,t[6]=p*m+S,t[10]=h-E*m}else if(e.order==="XZY"){const h=a*f,p=a*c,S=o*f,E=o*c;t[0]=f*x,t[4]=-m,t[8]=c*x,t[1]=h*m+E,t[5]=a*x,t[9]=p*m-S,t[2]=S*m-p,t[6]=o*x,t[10]=E*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,Uf)}lookAt(e,t,i){const r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ti.crossVectors(i,on),ti.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ti.crossVectors(i,on)),ti.normalize(),Nr.crossVectors(on,ti),r[0]=ti.x,r[4]=Nr.x,r[8]=on.x,r[1]=ti.y,r[5]=Nr.y,r[9]=on.y,r[2]=ti.z,r[6]=Nr.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],f=i[8],c=i[12],x=i[1],m=i[5],h=i[9],p=i[13],S=i[2],E=i[6],_=i[10],g=i[14],R=i[3],k=i[7],w=i[11],U=i[15],C=r[0],z=r[4],b=r[8],D=r[12],P=r[1],B=r[5],H=r[9],K=r[13],A=r[2],F=r[6],X=r[10],W=r[14],T=r[3],V=r[7],I=r[11],ee=r[15];return s[0]=a*C+o*P+f*A+c*T,s[4]=a*z+o*B+f*F+c*V,s[8]=a*b+o*H+f*X+c*I,s[12]=a*D+o*K+f*W+c*ee,s[1]=x*C+m*P+h*A+p*T,s[5]=x*z+m*B+h*F+p*V,s[9]=x*b+m*H+h*X+p*I,s[13]=x*D+m*K+h*W+p*ee,s[2]=S*C+E*P+_*A+g*T,s[6]=S*z+E*B+_*F+g*V,s[10]=S*b+E*H+_*X+g*I,s[14]=S*D+E*K+_*W+g*ee,s[3]=R*C+k*P+w*A+U*T,s[7]=R*z+k*B+w*F+U*V,s[11]=R*b+k*H+w*X+U*I,s[15]=R*D+k*K+w*W+U*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],f=e[9],c=e[13],x=e[2],m=e[6],h=e[10],p=e[14],S=e[3],E=e[7],_=e[11],g=e[15],R=f*p-c*h,k=o*p-c*m,w=o*h-f*m,U=a*p-c*x,C=a*h-f*x,z=a*m-o*x;return t*(E*R-_*k+g*w)-i*(S*R-_*U+g*C)+r*(S*k-E*U+g*z)-s*(S*w-E*C+_*z)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],f=e[2],c=e[6],x=e[10];return t*(a*x-o*c)-i*(s*x-o*f)+r*(s*c-a*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],c=e[7],x=e[8],m=e[9],h=e[10],p=e[11],S=e[12],E=e[13],_=e[14],g=e[15],R=t*o-i*a,k=t*f-r*a,w=t*c-s*a,U=i*f-r*o,C=i*c-s*o,z=r*c-s*f,b=x*E-m*S,D=x*_-h*S,P=x*g-p*S,B=m*_-h*E,H=m*g-p*E,K=h*g-p*_,A=R*K-k*H+w*B+U*P-C*D+z*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/A;return e[0]=(o*K-f*H+c*B)*F,e[1]=(r*H-i*K-s*B)*F,e[2]=(E*z-_*C+g*U)*F,e[3]=(h*C-m*z-p*U)*F,e[4]=(f*P-a*K-c*D)*F,e[5]=(t*K-r*P+s*D)*F,e[6]=(_*w-S*z-g*k)*F,e[7]=(x*z-h*w+p*k)*F,e[8]=(a*H-o*P+c*b)*F,e[9]=(i*P-t*H-s*b)*F,e[10]=(S*C-E*w+g*R)*F,e[11]=(m*w-x*C-p*R)*F,e[12]=(o*D-a*B-f*b)*F,e[13]=(t*B-i*D+r*b)*F,e[14]=(E*k-S*U-_*R)*F,e[15]=(x*U-m*k+h*R)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,f=e.z,c=s*a,x=s*o;return this.set(c*a+i,c*o-r*f,c*f+r*o,0,c*o+r*f,x*o+i,x*f-r*a,0,c*f-r*o,x*f+r*a,s*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,f=t._w,c=s+s,x=a+a,m=o+o,h=s*c,p=s*x,S=s*m,E=a*x,_=a*m,g=o*m,R=f*c,k=f*x,w=f*m,U=i.x,C=i.y,z=i.z;return r[0]=(1-(E+g))*U,r[1]=(p+w)*U,r[2]=(S-k)*U,r[3]=0,r[4]=(p-w)*C,r[5]=(1-(h+g))*C,r[6]=(_+R)*C,r[7]=0,r[8]=(S+k)*z,r[9]=(_-R)*z,r[10]=(1-(h+E))*z,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Ci.set(r[0],r[1],r[2]).length();const o=Ci.set(r[4],r[5],r[6]).length(),f=Ci.set(r[8],r[9],r[10]).length();s<0&&(a=-a),xn.copy(this);const c=1/a,x=1/o,m=1/f;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=x,xn.elements[5]*=x,xn.elements[6]*=x,xn.elements[8]*=m,xn.elements[9]*=m,xn.elements[10]*=m,t.setFromRotationMatrix(xn),i.x=a,i.y=o,i.z=f,this}makePerspective(e,t,i,r,s,a,o=Nn,f=!1){const c=this.elements,x=2*s/(t-e),m=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let S,E;if(f)S=s/(a-s),E=a*s/(a-s);else if(o===Nn)S=-(a+s)/(a-s),E=-2*a*s/(a-s);else if(o===br)S=-a/(a-s),E=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=x,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=S,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Nn,f=!1){const c=this.elements,x=2/(t-e),m=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let S,E;if(f)S=1/(a-s),E=a/(a-s);else if(o===Nn)S=-2/(a-s),E=-(a+s)/(a-s);else if(o===br)S=-1/(a-s),E=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=x,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=S,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ys.prototype.isMatrix4=!0;let bt=ys;const Ci=new J,xn=new bt,If=new J(0,0,0),Uf=new J(1,1,1),ti=new J,Nr=new J,on=new J,ko=new bt,Go=new ci;class An{constructor(e=0,t=0,i=0,r=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],f=r[1],c=r[5],x=r[9],m=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-x,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(f,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-at(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-x,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-x,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ko.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ko,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Go.setFromEuler(this),this.setFromQuaternion(Go,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class rc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nf=0;const Ho=new J,Li=new ci,Hn=new bt,Fr=new J,sr=new J,Ff=new J,Of=new ci,Vo=new J(1,0,0),Wo=new J(0,1,0),Xo=new J(0,0,1),qo={type:"added"},zf={type:"removed"},Pi={type:"childadded",child:null},Gs={type:"childremoved",child:null};class Xt extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new J,t=new An,i=new ci,r=new J(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ze}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Vo,e)}rotateY(e){return this.rotateOnAxis(Wo,e)}rotateZ(e){return this.rotateOnAxis(Xo,e)}translateOnAxis(e,t){return Ho.copy(e).applyQuaternion(this.quaternion),this.position.add(Ho.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vo,e)}translateY(e){return this.translateOnAxis(Wo,e)}translateZ(e){return this.translateOnAxis(Xo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fr.copy(e):Fr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(sr,Fr,this.up):Hn.lookAt(Fr,sr,this.up),this.quaternion.setFromRotationMatrix(Hn),r&&(Hn.extractRotation(r.matrixWorld),Li.setFromRotationMatrix(Hn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qo),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qo),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,Ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const f=o.shapes;if(Array.isArray(f))for(let c=0,x=f.length;c<x;c++){const m=f[c];s(e.shapes,m)}else s(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let f=0,c=this.material.length;f<c;f++)o.push(s(e.materials,this.material[f]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const f=this.animations[o];r.animations.push(s(e.animations,f))}}if(t){const o=a(e.geometries),f=a(e.materials),c=a(e.textures),x=a(e.images),m=a(e.shapes),h=a(e.skeletons),p=a(e.animations),S=a(e.nodes);o.length>0&&(i.geometries=o),f.length>0&&(i.materials=f),c.length>0&&(i.textures=c),x.length>0&&(i.images=x),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),S.length>0&&(i.nodes=S)}return i.object=r,i;function a(o){const f=[];for(const c in o){const x=o[c];delete x.metadata,f.push(x)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xt.DEFAULT_UP=new J(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gn extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bf={type:"move"};class Hs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,f=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const E of e.hand.values()){const _=t.getJointPose(E,i),g=this._getHandJoint(c,E);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}const x=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=x.position.distanceTo(m.position),p=.02,S=.005;c.inputState.pinching&&h>p+S?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-S&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(f.matrix.fromArray(s.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,s.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(s.linearVelocity)):f.hasLinearVelocity=!1,s.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(s.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const sc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Vs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=go(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Vs(a,s,e+1/3),this.g=Vs(a,s,e),this.b=Vs(a,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=cn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){const i=sc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return ct.workingToColorSpace(Yt.copy(this),e),Math.round(at(Yt.r*255,0,255))*65536+Math.round(at(Yt.g*255,0,255))*256+Math.round(at(Yt.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Yt.copy(this),t);const i=Yt.r,r=Yt.g,s=Yt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let f,c;const x=(o+a)/2;if(o===a)f=0,c=0;else{const m=a-o;switch(c=x<=.5?m/(a+o):m/(2-a-o),a){case i:f=(r-s)/m+(r<s?6:0);break;case r:f=(s-i)/m+2;break;case s:f=(i-r)/m+4;break}f/=6}return e.h=f,e.s=c,e.l=x,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=cn){ct.workingToColorSpace(Yt.copy(this),e);const t=Yt.r,i=Yt.g,r=Yt.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Or);const i=xr(ni.h,Or.h,t),r=xr(ni.s,Or.s,t),s=xr(ni.l,Or.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new Ve;Ve.NAMES=sc;class _o{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new _o(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kf extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _n=new J,Vn=new J,Ws=new J,Wn=new J,Di=new J,Ii=new J,$o=new J,Xs=new J,qs=new J,$s=new J,Ys=new Dt,Ks=new Dt,Zs=new Dt;class bn{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_n.subVectors(e,t),r.cross(_n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_n.subVectors(r,t),Vn.subVectors(i,t),Ws.subVectors(e,t);const a=_n.dot(_n),o=_n.dot(Vn),f=_n.dot(Ws),c=Vn.dot(Vn),x=Vn.dot(Ws),m=a*c-o*o;if(m===0)return s.set(0,0,0),null;const h=1/m,p=(c*f-o*x)*h,S=(a*x-o*f)*h;return s.set(1-p-S,S,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,i,r,s,a,o,f){return this.getBarycoord(e,t,i,r,Wn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,Wn.x),f.addScaledVector(a,Wn.y),f.addScaledVector(o,Wn.z),f)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ys.setScalar(0),Ks.setScalar(0),Zs.setScalar(0),Ys.fromBufferAttribute(e,t),Ks.fromBufferAttribute(e,i),Zs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ys,s.x),a.addScaledVector(Ks,s.y),a.addScaledVector(Zs,s.z),a}static isFrontFacing(e,t,i,r){return _n.subVectors(i,t),Vn.subVectors(e,t),_n.cross(Vn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),_n.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return bn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Di.subVectors(r,i),Ii.subVectors(s,i),Xs.subVectors(e,i);const f=Di.dot(Xs),c=Ii.dot(Xs);if(f<=0&&c<=0)return t.copy(i);qs.subVectors(e,r);const x=Di.dot(qs),m=Ii.dot(qs);if(x>=0&&m<=x)return t.copy(r);const h=f*m-x*c;if(h<=0&&f>=0&&x<=0)return a=f/(f-x),t.copy(i).addScaledVector(Di,a);$s.subVectors(e,s);const p=Di.dot($s),S=Ii.dot($s);if(S>=0&&p<=S)return t.copy(s);const E=p*c-f*S;if(E<=0&&c>=0&&S<=0)return o=c/(c-S),t.copy(i).addScaledVector(Ii,o);const _=x*S-p*m;if(_<=0&&m-x>=0&&p-S>=0)return $o.subVectors(s,r),o=(m-x)/(m-x+(p-S)),t.copy(r).addScaledVector($o,o);const g=1/(_+E+h);return a=E*g,o=h*g,t.copy(i).addScaledVector(Di,a).addScaledVector(Ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ti{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(s,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zr.copy(i.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),Br.subVectors(this.max,ar),Ui.subVectors(e.a,ar),Ni.subVectors(e.b,ar),Fi.subVectors(e.c,ar),ii.subVectors(Ni,Ui),ri.subVectors(Fi,Ni),di.subVectors(Ui,Fi);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-di.z,di.y,ii.z,0,-ii.x,ri.z,0,-ri.x,di.z,0,-di.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-di.y,di.x,0];return!Js(t,Ui,Ni,Fi,Br)||(t=[1,0,0,0,1,0,0,0,1],!Js(t,Ui,Ni,Fi,Br))?!1:(kr.crossVectors(ii,ri),t=[kr.x,kr.y,kr.z],Js(t,Ui,Ni,Fi,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new J,new J,new J,new J,new J,new J,new J,new J],vn=new J,zr=new Ti,Ui=new J,Ni=new J,Fi=new J,ii=new J,ri=new J,di=new J,ar=new J,Br=new J,kr=new J,ui=new J;function Js(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ui.fromArray(n,s);const o=r.x*Math.abs(ui.x)+r.y*Math.abs(ui.y)+r.z*Math.abs(ui.z),f=e.dot(ui),c=t.dot(ui),x=i.dot(ui);if(Math.max(-Math.max(f,c,x),Math.min(f,c,x))>o)return!1}return!0}const Ot=new J,Gr=new nt;let Gf=0;class On extends Ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class ac extends On{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class oc extends On{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends On{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Hf=new Ti,or=new J,Qs=new J;class Tr{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);const t=or.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(or,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(Qs)),this.expandByPoint(or.copy(e.center).sub(Qs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vf=0;const un=new bt,js=new Xt,Oi=new J,ln=new Ti,lr=new Ti,Ht=new J;class dn extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(af(e)?oc:ac)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return js.lookAt(e),js.updateMatrix(),this.applyMatrix4(js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(ln.min,lr.min),ln.expandByPoint(Ht),Ht.addVectors(ln.max,lr.max),ln.expandByPoint(Ht)):(ln.expandByPoint(lr.min),ln.expandByPoint(lr.max))}ln.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ht));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],f=this.morphTargetsRelative;for(let c=0,x=o.count;c<x;c++)Ht.fromBufferAttribute(o,c),f&&(Oi.fromBufferAttribute(e,c),Ht.add(Oi)),r=Math.max(r,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],f=[];for(let b=0;b<i.count;b++)o[b]=new J,f[b]=new J;const c=new J,x=new J,m=new J,h=new nt,p=new nt,S=new nt,E=new J,_=new J;function g(b,D,P){c.fromBufferAttribute(i,b),x.fromBufferAttribute(i,D),m.fromBufferAttribute(i,P),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,D),S.fromBufferAttribute(s,P),x.sub(c),m.sub(c),p.sub(h),S.sub(h);const B=1/(p.x*S.y-S.x*p.y);isFinite(B)&&(E.copy(x).multiplyScalar(S.y).addScaledVector(m,-p.y).multiplyScalar(B),_.copy(m).multiplyScalar(p.x).addScaledVector(x,-S.x).multiplyScalar(B),o[b].add(E),o[D].add(E),o[P].add(E),f[b].add(_),f[D].add(_),f[P].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let b=0,D=R.length;b<D;++b){const P=R[b],B=P.start,H=P.count;for(let K=B,A=B+H;K<A;K+=3)g(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const k=new J,w=new J,U=new J,C=new J;function z(b){U.fromBufferAttribute(r,b),C.copy(U);const D=o[b];k.copy(D),k.sub(U.multiplyScalar(U.dot(D))).normalize(),w.crossVectors(C,D);const B=w.dot(f[b])<0?-1:1;a.setXYZW(b,k.x,k.y,k.z,B)}for(let b=0,D=R.length;b<D;++b){const P=R[b],B=P.start,H=P.count;for(let K=B,A=B+H;K<A;K+=3)z(e.getX(K+0)),z(e.getX(K+1)),z(e.getX(K+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new On(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new J,s=new J,a=new J,o=new J,f=new J,c=new J,x=new J,m=new J;if(e)for(let h=0,p=e.count;h<p;h+=3){const S=e.getX(h+0),E=e.getX(h+1),_=e.getX(h+2);r.fromBufferAttribute(t,S),s.fromBufferAttribute(t,E),a.fromBufferAttribute(t,_),x.subVectors(a,s),m.subVectors(r,s),x.cross(m),o.fromBufferAttribute(i,S),f.fromBufferAttribute(i,E),c.fromBufferAttribute(i,_),o.add(x),f.add(x),c.add(x),i.setXYZ(S,o.x,o.y,o.z),i.setXYZ(E,f.x,f.y,f.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),x.subVectors(a,s),m.subVectors(r,s),x.cross(m),i.setXYZ(h+0,x.x,x.y,x.z),i.setXYZ(h+1,x.x,x.y,x.z),i.setXYZ(h+2,x.x,x.y,x.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,f){const c=o.array,x=o.itemSize,m=o.normalized,h=new c.constructor(f.length*x);let p=0,S=0;for(let E=0,_=f.length;E<_;E++){o.isInterleavedBufferAttribute?p=f[E]*o.data.stride+o.offset:p=f[E]*x;for(let g=0;g<x;g++)h[S++]=c[p++]}return new On(h,x,m)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,i=this.index.array,r=this.attributes;for(const o in r){const f=r[o],c=e(f,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const f=[],c=s[o];for(let x=0,m=c.length;x<m;x++){const h=c[x],p=e(h,i);f.push(p)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,f=a.length;o<f;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const c in f)f[c]!==void 0&&(e[c]=f[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const f in i){const c=i[f];e.data.attributes[f]=c.toJSON(e.data)}const r={};let s=!1;for(const f in this.morphAttributes){const c=this.morphAttributes[f],x=[];for(let m=0,h=c.length;m<h;m++){const p=c[m];x.push(p.toJSON(e.data))}x.length>0&&(r[f]=x,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const x=r[c];this.setAttribute(c,x.clone(t))}const s=e.morphAttributes;for(const c in s){const x=[],m=s[c];for(let h=0,p=m.length;h<p;h++)x.push(m[h].clone(t));this.morphAttributes[c]=x}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,x=a.length;c<x;c++){const m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ea=new J,Wf=new J,Xf=new Ze;class ai{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ea.subVectors(i,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(ea),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Xf.getNormalMatrix(e),r=this.coplanarPoint(ea).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let qf=0;class ji extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=mr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Hl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const f=s[o];delete f.metadata,a.push(f)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qn=new J,ta=new J,Hr=new J,Vr=new J;class $f{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ta.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(ta);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Vr.dot(this.direction),f=-Vr.dot(Hr),c=Vr.lengthSq(),x=Math.abs(1-a*a);let m,h,p,S;if(x>0)if(m=a*f-o,h=a*o-f,S=s*x,m>=0)if(h>=-S)if(h<=S){const E=1/x;m*=E,h*=E,p=m*(m+a*h+2*o)+h*(a*m+h+2*f)+c}else h=s,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*f)+c;else h=-s,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*f)+c;else h<=-S?(m=Math.max(0,-(-a*s+o)),h=m>0?-s:Math.min(Math.max(-s,-f),s),p=-m*m+h*(h+2*f)+c):h<=S?(m=0,h=Math.min(Math.max(-s,-f),s),p=h*(h+2*f)+c):(m=Math.max(0,-(a*s+o)),h=m>0?s:Math.min(Math.max(-s,-f),s),p=-m*m+h*(h+2*f)+c);else h=a>0?-s:s,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*f)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(ta).addScaledVector(Hr,h),p}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);const i=qn.dot(this.direction),r=qn.dot(qn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,f=i+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,f;const c=1/this.direction.x,x=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),x>=0?(s=(e.min.y-h.y)*x,a=(e.max.y-h.y)*x):(s=(e.max.y-h.y)*x,a=(e.min.y-h.y)*x),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),m>=0?(o=(e.min.z-h.z)*m,f=(e.max.z-h.z)*m):(o=(e.max.z-h.z)*m,f=(e.min.z-h.z)*m),i>f||o>r)||((o>i||i!==i)&&(i=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,f=o.x,c=o.y,x=o.z,m=e.x-a.x,h=e.y-a.y,p=e.z-a.z,S=t.x-a.x,E=t.y-a.y,_=t.z-a.z,g=i.x-a.x,R=i.y-a.y,k=i.z-a.z,w=Math.abs(f),U=Math.abs(c),C=Math.abs(x);let z,b,D,P,B,H,K,A,F,X,W,T;if(w>=U&&w>=C?(D=f,H=m,F=S,T=g,f>=0?(z=c,b=x,P=h,B=p,K=E,A=_,X=R,W=k):(z=x,b=c,P=p,B=h,K=_,A=E,X=k,W=R)):U>=C?(D=c,H=h,F=E,T=R,c>=0?(z=x,b=f,P=p,B=m,K=_,A=S,X=k,W=g):(z=f,b=x,P=m,B=p,K=S,A=_,X=g,W=k)):(D=x,H=p,F=_,T=k,x>=0?(z=f,b=c,P=m,B=h,K=S,A=E,X=g,W=R):(z=c,b=f,P=h,B=m,K=E,A=S,X=R,W=g)),D===0)return null;const V=z/D,I=b/D,ee=1/D,pe=P-V*H,Te=B-I*H,je=K-V*F,Je=A-I*F,qe=X-V*T,re=W-I*T,de=qe*Je-re*je,De=pe*re-Te*qe,He=je*Te-Je*pe;if(r){if(de<0||De<0||He<0)return null}else if((de<0||De<0||He<0)&&(de>0||De>0||He>0))return null;const Pe=de+De+He;if(Pe===0)return null;const $e=ee*(de*H+De*F+He*T);return(Pe>0?$e<0:$e>0)?null:this.at($e/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mn extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yo=new bt,hi=new $f,Wr=new Tr,Ko=new J,Xr=new J,qr=new J,$r=new J,na=new J,Yr=new J,Zo=new J,Kr=new J;class Tt extends Xt{constructor(e=new dn,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Yr.set(0,0,0);for(let f=0,c=s.length;f<c;f++){const x=o[f],m=s[f];x!==0&&(na.fromBufferAttribute(m,e),a?Yr.addScaledVector(na,x):Yr.addScaledVector(na.sub(t),x))}t.add(Yr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(s),hi.copy(e.ray).recast(e.near),!(Wr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Wr,Ko)===null||hi.origin.distanceToSquared(Ko)>(e.far-e.near)**2))&&(Yo.copy(s).invert(),hi.copy(e.ray).applyMatrix4(Yo),!(i.boundingBox!==null&&hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,f=s.attributes.position,c=s.attributes.uv,x=s.attributes.uv1,m=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,E=h.length;S<E;S++){const _=h[S],g=a[_.materialIndex],R=Math.max(_.start,p.start),k=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let w=R,U=k;w<U;w+=3){const C=o.getX(w),z=o.getX(w+1),b=o.getX(w+2);r=Zr(this,g,e,i,c,x,m,C,z,b),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const S=Math.max(0,p.start),E=Math.min(o.count,p.start+p.count);for(let _=S,g=E;_<g;_+=3){const R=o.getX(_),k=o.getX(_+1),w=o.getX(_+2);r=Zr(this,a,e,i,c,x,m,R,k,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let S=0,E=h.length;S<E;S++){const _=h[S],g=a[_.materialIndex],R=Math.max(_.start,p.start),k=Math.min(f.count,Math.min(_.start+_.count,p.start+p.count));for(let w=R,U=k;w<U;w+=3){const C=w,z=w+1,b=w+2;r=Zr(this,g,e,i,c,x,m,C,z,b),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const S=Math.max(0,p.start),E=Math.min(f.count,p.start+p.count);for(let _=S,g=E;_<g;_+=3){const R=_,k=_+1,w=_+2;r=Zr(this,a,e,i,c,x,m,R,k,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function Yf(n,e,t,i,r,s,a,o){let f;if(e.side===rn?f=i.intersectTriangle(a,s,r,!0,o):f=i.intersectTriangle(r,s,a,e.side===Si,o),f===null)return null;Kr.copy(o),Kr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:n}}function Zr(n,e,t,i,r,s,a,o,f,c){n.getVertexPosition(o,Xr),n.getVertexPosition(f,qr),n.getVertexPosition(c,$r);const x=Yf(n,e,t,i,Xr,qr,$r,Zo);if(x){const m=new J;bn.getBarycoord(Zo,Xr,qr,$r,m),r&&(x.uv=bn.getInterpolatedAttribute(r,o,f,c,m,new nt)),s&&(x.uv1=bn.getInterpolatedAttribute(s,o,f,c,m,new nt)),a&&(x.normal=bn.getInterpolatedAttribute(a,o,f,c,m,new J),x.normal.dot(i.direction)>0&&x.normal.multiplyScalar(-1));const h={a:o,b:f,c,normal:new J,materialIndex:0};bn.getNormal(Xr,qr,$r,h.normal),x.face=h,x.barycoord=m}return x}class lc extends tn{constructor(e=null,t=1,i=1,r,s,a,o,f,c=Wt,x=Wt,m,h){super(null,a,o,f,c,x,r,s,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _r extends On{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zi=new bt,Jo=new bt,Jr=[],Qo=new Ti,Kf=new bt,cr=new Tt,fr=new Tr;class gi extends Tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Kf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zi),Qo.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(Qo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zi),fr.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(i),e.ray.intersectsSphere(fr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zi),Jo.multiplyMatrices(i,zi),cr.matrixWorld=Jo,cr.raycast(e,Jr);for(let a=0,o=Jr.length;a<o;a++){const f=Jr[a];f.instanceId=s,f.object=this,t.push(f)}Jr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new lc(new Float32Array(r*this.count),r,this.count,co,En));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,f=r*e;return s[f]=o,s.set(i,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pi=new Tr,Zf=new nt(.5,.5),Qr=new J;class vo{constructor(e=new ai,t=new ai,i=new ai,r=new ai,s=new ai,a=new ai){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Nn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],f=s[2],c=s[3],x=s[4],m=s[5],h=s[6],p=s[7],S=s[8],E=s[9],_=s[10],g=s[11],R=s[12],k=s[13],w=s[14],U=s[15];if(r[0].setComponents(c-a,p-x,g-S,U-R).normalize(),r[1].setComponents(c+a,p+x,g+S,U+R).normalize(),r[2].setComponents(c+o,p+m,g+E,U+k).normalize(),r[3].setComponents(c-o,p-m,g-E,U-k).normalize(),i)r[4].setComponents(f,h,_,w).normalize(),r[5].setComponents(c-f,p-h,g-_,U-w).normalize();else if(r[4].setComponents(c-f,p-h,g-_,U-w).normalize(),t===Nn)r[5].setComponents(c+f,p+h,g+_,U+w).normalize();else if(t===br)r[5].setComponents(f,h,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);const t=Zf.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Qr.x=r.normal.x>0?e.max.x:e.min.x,Qr.y=r.normal.y>0?e.max.y:e.min.y,Qr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cc extends tn{constructor(e=[],t=bi,i,r,s,a,o,f,c,x){super(e,t,i,r,s,a,o,f,c,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Er extends tn{constructor(e,t,i=zn,r,s,a,o=Wt,f=Wt,c,x=jn,m=1){if(x!==jn&&x!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:m};super(h,r,s,a,o,f,x,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jf extends Er{constructor(e,t=zn,i=bi,r,s,a=Wt,o=Wt,f,c=jn){const x={width:e,height:e,depth:1},m=[x,x,x,x,x,x];super(e,e,t,i,r,s,a,o,f,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class fc extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class er extends dn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const f=[],c=[],x=[],m=[];let h=0,p=0;S("z","y","x",-1,-1,i,t,e,a,s,0),S("z","y","x",1,-1,i,t,-e,a,s,1),S("x","z","y",1,1,e,i,t,r,a,2),S("x","z","y",1,-1,e,i,-t,r,a,3),S("x","y","z",1,-1,e,t,i,r,s,4),S("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(f),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2));function S(E,_,g,R,k,w,U,C,z,b,D){const P=w/z,B=U/b,H=w/2,K=U/2,A=C/2,F=z+1,X=b+1;let W=0,T=0;const V=new J;for(let I=0;I<X;I++){const ee=I*B-K;for(let pe=0;pe<F;pe++){const Te=pe*P-H;V[E]=Te*R,V[_]=ee*k,V[g]=A,c.push(V.x,V.y,V.z),V[E]=0,V[_]=0,V[g]=C>0?1:-1,x.push(V.x,V.y,V.z),m.push(pe/z),m.push(1-I/b),W+=1}}for(let I=0;I<b;I++)for(let ee=0;ee<z;ee++){const pe=h+ee+F*I,Te=h+ee+F*(I+1),je=h+(ee+1)+F*(I+1),Je=h+(ee+1)+F*I;f.push(pe,Te,Je),f.push(Te,je,Je),T+=6}o.addGroup(p,T,D),p+=T,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ss extends dn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],f=[],c=new J,x=new nt;a.push(0,0,0),o.push(0,0,1),f.push(.5,.5);for(let m=0,h=3;m<=t;m++,h+=3){const p=i+m/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),x.x=(a[h]/e+1)/2,x.y=(a[h+1]/e+1)/2,f.push(x.x,x.y)}for(let m=1;m<=t;m++)s.push(m,m+1,0);this.setIndex(s),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mo extends dn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),x(),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(s.slice(),3)),this.setAttribute("uv",new Nt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(R){const k=new J,w=new J,U=new J;for(let C=0;C<t.length;C+=3)p(t[C+0],k),p(t[C+1],w),p(t[C+2],U),f(k,w,U,R)}function f(R,k,w,U){const C=U+1,z=[];for(let b=0;b<=C;b++){z[b]=[];const D=R.clone().lerp(w,b/C),P=k.clone().lerp(w,b/C),B=C-b;for(let H=0;H<=B;H++)H===0&&b===C?z[b][H]=D:z[b][H]=D.clone().lerp(P,H/B)}for(let b=0;b<C;b++)for(let D=0;D<2*(C-b)-1;D++){const P=Math.floor(D/2);D%2===0?(h(z[b][P+1]),h(z[b+1][P]),h(z[b][P])):(h(z[b][P+1]),h(z[b+1][P+1]),h(z[b+1][P]))}}function c(R){const k=new J;for(let w=0;w<s.length;w+=3)k.x=s[w+0],k.y=s[w+1],k.z=s[w+2],k.normalize().multiplyScalar(R),s[w+0]=k.x,s[w+1]=k.y,s[w+2]=k.z}function x(){const R=new J;for(let k=0;k<s.length;k+=3){R.x=s[k+0],R.y=s[k+1],R.z=s[k+2];const w=_(R)/2/Math.PI+.5,U=g(R)/Math.PI+.5;a.push(w,1-U)}S(),m()}function m(){for(let R=0;R<a.length;R+=6){const k=a[R+0],w=a[R+2],U=a[R+4],C=Math.max(k,w,U),z=Math.min(k,w,U);C>.9&&z<.1&&(k<.2&&(a[R+0]+=1),w<.2&&(a[R+2]+=1),U<.2&&(a[R+4]+=1))}}function h(R){s.push(R.x,R.y,R.z)}function p(R,k){const w=R*3;k.x=e[w+0],k.y=e[w+1],k.z=e[w+2]}function S(){const R=new J,k=new J,w=new J,U=new J,C=new nt,z=new nt,b=new nt;for(let D=0,P=0;D<s.length;D+=9,P+=6){R.set(s[D+0],s[D+1],s[D+2]),k.set(s[D+3],s[D+4],s[D+5]),w.set(s[D+6],s[D+7],s[D+8]),C.set(a[P+0],a[P+1]),z.set(a[P+2],a[P+3]),b.set(a[P+4],a[P+5]),U.copy(R).add(k).add(w).divideScalar(3);const B=_(U);E(C,P+0,R,B),E(z,P+2,k,B),E(b,P+4,w,B)}}function E(R,k,w,U){U<0&&R.x===1&&(a[k]=R.x-1),w.x===0&&w.z===0&&(a[k]=U/2/Math.PI+.5)}function _(R){return Math.atan2(R.z,-R.x)}function g(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.vertices,e.indices,e.radius,e.detail)}}class bs extends Mo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bs(e.radius,e.detail)}}class Zi extends dn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),f=Math.floor(r),c=o+1,x=f+1,m=e/o,h=t/f,p=[],S=[],E=[],_=[];for(let g=0;g<x;g++){const R=g*h-a;for(let k=0;k<c;k++){const w=k*m-s;S.push(w,-R,0),E.push(0,0,1),_.push(k/o),_.push(1-g/f)}}for(let g=0;g<f;g++)for(let R=0;R<o;R++){const k=R+c*g,w=R+c*(g+1),U=R+1+c*(g+1),C=R+1+c*g;p.push(k,w,C),p.push(w,U,C)}this.setIndex(p),this.setAttribute("position",new Nt(S,3)),this.setAttribute("normal",new Nt(E,3)),this.setAttribute("uv",new Nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class So extends dn{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],f=[],c=[],x=[];let m=e;const h=(t-e)/r,p=new J,S=new nt;for(let E=0;E<=r;E++){for(let _=0;_<=i;_++){const g=s+_/i*a;p.x=m*Math.cos(g),p.y=m*Math.sin(g),f.push(p.x,p.y,p.z),c.push(0,0,1),S.x=(p.x/t+1)/2,S.y=(p.y/t+1)/2,x.push(S.x,S.y)}m+=h}for(let E=0;E<r;E++){const _=E*(i+1);for(let g=0;g<i;g++){const R=g+_,k=R,w=R+i+1,U=R+i+2,C=R+1;o.push(k,w,C),o.push(w,U,C)}}this.setIndex(o),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}function Ji(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(jo(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(jo(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=Ji(n[t]);for(const r in i)e[r]=i[r]}return e}function jo(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const jf={clone:Ji,merge:jt};var ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(r.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new J().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class nd extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class us extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class el extends ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class id extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rd extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uc extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class sd extends uc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ia=new bt,tl=new J,nl=new J;class ad{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;tl.setFromMatrixPosition(e.matrixWorld),t.position.copy(tl),nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ia,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,f=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*a,0,0,.5*a+f,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+f,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ia)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jr=new J,es=new ci,Cn=new J;class hc extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jr,es,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,es,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jr,es,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,es,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const si=new J,il=new nt,rl=new nt;class mn extends hc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,il,rl),t.subVectors(rl,il)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(gr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const f=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/f,t-=a.offsetY*i/c,r*=a.width/f,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class bo extends hc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=x*this.view.offsetY,f=o-x*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class od extends ad{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ld extends uc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new od}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Bi=-90,ki=1;class cd extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new mn(Bi,ki,e,t);r.layers=this.layers,this.add(r);const s=new mn(Bi,ki,e,t);s.layers=this.layers,this.add(s);const a=new mn(Bi,ki,e,t);a.layers=this.layers,this.add(a);const o=new mn(Bi,ki,e,t);o.layers=this.layers,this.add(o);const f=new mn(Bi,ki,e,t);f.layers=this.layers,this.add(f);const c=new mn(Bi,ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,f]=t;for(const c of t)this.remove(c);if(e===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,f,c,x]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,x),e.setRenderTarget(m,h,p),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}}class fd extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Ro=class Ro{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Ro.prototype.isMatrix2=!0;let sl=Ro;function al(n,e,t,i){const r=dd(i);switch(t){case ec:return n*e;case co:return n*e/r.components*r.byteLength;case fo:return n*e/r.components*r.byteLength;case yi:return n*e*2/r.components*r.byteLength;case uo:return n*e*2/r.components*r.byteLength;case tc:return n*e*3/r.components*r.byteLength;case Tn:return n*e*4/r.components*r.byteLength;case ho:return n*e*4/r.components*r.byteLength;case ls:case cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fs:case ds:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ea:case wa:return Math.max(n,16)*Math.max(e,8)/4;case ya:case Ta:return Math.max(n,8)*Math.max(e,8)/2;case Aa:case Ra:case La:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ca:case ms:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case za:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $a:case Ya:case Ka:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Za:case Ja:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gs:case Qa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dd(n){switch(n){case fn:case Zl:return{byteLength:1,components:1};case Mr:case Jl:case Bn:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case zn:case ao:case En:return{byteLength:4,components:1};case Ql:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:io}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=io);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pc(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ud(n){const e=new WeakMap;function t(o,f){const c=o.array,x=o.usage,m=c.byteLength,h=n.createBuffer();n.bindBuffer(f,h),n.bufferData(f,c,x),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function i(o,f,c){const x=f.array,m=f.updateRanges;if(n.bindBuffer(c,o),m.length===0)n.bufferSubData(c,0,x);else{m.sort((p,S)=>p.start-S.start);let h=0;for(let p=1;p<m.length;p++){const S=m[h],E=m[p];E.start<=S.start+S.count+1?S.count=Math.max(S.count,E.start+E.count-S.start):(++h,m[h]=E)}m.length=h+1;for(let p=0,S=m.length;p<S;p++){const E=m[p];n.bufferSubData(c,E.start*x.BYTES_PER_ELEMENT,x,E.start,E.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const f=e.get(o);f&&(n.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const x=e.get(o);(!x||x.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,f));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,f),c.version=o.version}}return{get:r,remove:s,update:a}}var hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Od=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zd=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eu=`#ifdef USE_GRADIENTMAP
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
}`,tu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ru=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,su=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,au=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,du=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,uu=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,pu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mu=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,gu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_u=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yu=`#if defined( USE_POINTS_UV )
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
#endif`,Eu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Au=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ru=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cu=`#ifdef USE_MORPHTARGETS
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
#endif`,Lu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Du=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fu=`#ifdef USE_NORMALMAP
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
#endif`,Ou=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ku=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$u=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Zu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ju=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qu=`float getShadowMask() {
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
}`,ju=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eh=`#ifdef USE_SKINNING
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
#endif`,th=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nh=`#ifdef USE_SKINNING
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
#endif`,ih=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ah=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oh=`#ifdef USE_TRANSMISSION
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
#endif`,lh=`#ifdef USE_TRANSMISSION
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
#endif`,ch=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ph=`uniform sampler2D t2D;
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
}`,mh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_h=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vh=`#include <common>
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
}`,Mh=`#if DEPTH_PACKING == 3200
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
}`,Sh=`#define DISTANCE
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
}`,bh=`#define DISTANCE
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
}`,yh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Th=`uniform float scale;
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
}`,wh=`uniform vec3 diffuse;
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
}`,Ah=`#include <common>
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
}`,Rh=`uniform vec3 diffuse;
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
}`,Ch=`#define LAMBERT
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
}`,Lh=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Ph=`#define MATCAP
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
}`,Dh=`#define MATCAP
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
}`,Ih=`#define NORMAL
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
}`,Uh=`#define NORMAL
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
}`,Nh=`#define PHONG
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
}`,Fh=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Oh=`#define STANDARD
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
}`,zh=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Bh=`#define TOON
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
}`,kh=`#define TOON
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
}`,Gh=`uniform float size;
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
}`,Hh=`uniform vec3 diffuse;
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
}`,Vh=`#include <common>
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
}`,Wh=`uniform vec3 color;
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
}`,Xh=`uniform float rotation;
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
}`,qh=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:hd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:xd,alphatest_pars_fragment:_d,aomap_fragment:vd,aomap_pars_fragment:Md,batching_pars_vertex:Sd,batching_vertex:bd,begin_vertex:yd,beginnormal_vertex:Ed,bsdfs:Td,iridescence_fragment:wd,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Pd,color_fragment:Dd,color_pars_fragment:Id,color_pars_vertex:Ud,color_vertex:Nd,common:Fd,cube_uv_reflection_fragment:Od,defaultnormal_vertex:zd,displacementmap_pars_vertex:Bd,displacementmap_vertex:kd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Hd,colorspace_fragment:Vd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:$d,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:su,envmap_vertex:Kd,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:Qd,fog_pars_fragment:jd,gradientmap_pars_fragment:eu,lightmap_pars_fragment:tu,lights_lambert_fragment:nu,lights_lambert_pars_fragment:iu,lights_pars_begin:ru,lights_toon_fragment:au,lights_toon_pars_fragment:ou,lights_phong_fragment:lu,lights_phong_pars_fragment:cu,lights_physical_fragment:fu,lights_physical_pars_fragment:du,lights_fragment_begin:uu,lights_fragment_maps:hu,lights_fragment_end:pu,lightprobes_pars_fragment:mu,logdepthbuf_fragment:gu,logdepthbuf_pars_fragment:xu,logdepthbuf_pars_vertex:_u,logdepthbuf_vertex:vu,map_fragment:Mu,map_pars_fragment:Su,map_particle_fragment:bu,map_particle_pars_fragment:yu,metalnessmap_fragment:Eu,metalnessmap_pars_fragment:Tu,morphinstance_vertex:wu,morphcolor_vertex:Au,morphnormal_vertex:Ru,morphtarget_pars_vertex:Cu,morphtarget_vertex:Lu,normal_fragment_begin:Pu,normal_fragment_maps:Du,normal_pars_fragment:Iu,normal_pars_vertex:Uu,normal_vertex:Nu,normalmap_pars_fragment:Fu,clearcoat_normal_fragment_begin:Ou,clearcoat_normal_fragment_maps:zu,clearcoat_pars_fragment:Bu,iridescence_pars_fragment:ku,opaque_fragment:Gu,packing:Hu,premultiplied_alpha_fragment:Vu,project_vertex:Wu,dithering_fragment:Xu,dithering_pars_fragment:qu,roughnessmap_fragment:$u,roughnessmap_pars_fragment:Yu,shadowmap_pars_fragment:Ku,shadowmap_pars_vertex:Zu,shadowmap_vertex:Ju,shadowmask_pars_fragment:Qu,skinbase_vertex:ju,skinning_pars_vertex:eh,skinning_vertex:th,skinnormal_vertex:nh,specularmap_fragment:ih,specularmap_pars_fragment:rh,tonemapping_fragment:sh,tonemapping_pars_fragment:ah,transmission_fragment:oh,transmission_pars_fragment:lh,uv_pars_fragment:ch,uv_pars_vertex:fh,uv_vertex:dh,worldpos_vertex:uh,background_vert:hh,background_frag:ph,backgroundCube_vert:mh,backgroundCube_frag:gh,cube_vert:xh,cube_frag:_h,depth_vert:vh,depth_frag:Mh,distance_vert:Sh,distance_frag:bh,equirect_vert:yh,equirect_frag:Eh,linedashed_vert:Th,linedashed_frag:wh,meshbasic_vert:Ah,meshbasic_frag:Rh,meshlambert_vert:Ch,meshlambert_frag:Lh,meshmatcap_vert:Ph,meshmatcap_frag:Dh,meshnormal_vert:Ih,meshnormal_frag:Uh,meshphong_vert:Nh,meshphong_frag:Fh,meshphysical_vert:Oh,meshphysical_frag:zh,meshtoon_vert:Bh,meshtoon_frag:kh,points_vert:Gh,points_frag:Hh,shadow_vert:Vh,shadow_frag:Wh,sprite_vert:Xh,sprite_frag:qh},Ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Un={basic:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:jt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:jt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:jt([Ce.points,Ce.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:jt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:jt([Ce.common,Ce.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:jt([Ce.sprite,Ce.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:jt([Ce.common,Ce.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:jt([Ce.lights,Ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Un.physical={uniforms:jt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const ts={r:0,b:0,g:0},$h=new bt,mc=new Ze;mc.set(-1,0,0,0,1,0,0,0,1);function Yh(n,e,t,i,r,s){const a=new Ve(0);let o=r===!0?0:1,f,c,x=null,m=0,h=null;function p(R){let k=R.isScene===!0?R.background:null;if(k&&k.isTexture){const w=R.backgroundBlurriness>0;k=e.get(k,w)}return k}function S(R){let k=!1;const w=p(R);w===null?_(a,o):w&&w.isColor&&(_(w,1),k=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,s):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||k)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(R,k){const w=p(k);w&&(w.isCubeTexture||w.mapping===Es)?(c===void 0&&(c=new Tt(new er(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ji(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,C,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($h.makeRotationFromEuler(k.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mc),c.material.toneMapped=ct.getTransfer(w.colorSpace)!==xt,(x!==w||m!==w.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,x=w,m=w.version,h=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(f===void 0&&(f=new Tt(new Zi(2,2),new kn({name:"BackgroundMaterial",uniforms:Ji(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,f.material.toneMapped=ct.getTransfer(w.colorSpace)!==xt,w.matrixAutoUpdate===!0&&w.updateMatrix(),f.material.uniforms.uvTransform.value.copy(w.matrix),(x!==w||m!==w.version||h!==n.toneMapping)&&(f.material.needsUpdate=!0,x=w,m=w.version,h=n.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null))}function _(R,k){R.getRGB(ts,dc(n)),t.buffers.color.setClear(ts.r,ts.g,ts.b,k,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,k=1){a.set(R),o=k,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,_(a,o)},render:S,addToRenderList:E,dispose:g}}function Kh(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(B,H,K,A,F){let X=!1;const W=m(B,A,K,H);s!==W&&(s=W,c(s.object)),X=p(B,A,K,F),X&&S(B,A,K,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,w(B,H,K,A),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function f(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function x(B){return n.deleteVertexArray(B)}function m(B,H,K,A){const F=A.wireframe===!0;let X=i[H.id];X===void 0&&(X={},i[H.id]=X);const W=B.isInstancedMesh===!0?B.id:0;let T=X[W];T===void 0&&(T={},X[W]=T);let V=T[K.id];V===void 0&&(V={},T[K.id]=V);let I=V[F];return I===void 0&&(I=h(f()),V[F]=I),I}function h(B){const H=[],K=[],A=[];for(let F=0;F<t;F++)H[F]=0,K[F]=0,A[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:K,attributeDivisors:A,object:B,attributes:{},index:null}}function p(B,H,K,A){const F=s.attributes,X=H.attributes;let W=0;const T=K.getAttributes();for(const V in T)if(T[V].location>=0){const ee=F[V];let pe=X[V];if(pe===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(pe=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(pe=B.instanceColor)),ee===void 0||ee.attribute!==pe||pe&&ee.data!==pe.data)return!0;W++}return s.attributesNum!==W||s.index!==A}function S(B,H,K,A){const F={},X=H.attributes;let W=0;const T=K.getAttributes();for(const V in T)if(T[V].location>=0){let ee=X[V];ee===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor));const pe={};pe.attribute=ee,ee&&ee.data&&(pe.data=ee.data),F[V]=pe,W++}s.attributes=F,s.attributesNum=W,s.index=A}function E(){const B=s.newAttributes;for(let H=0,K=B.length;H<K;H++)B[H]=0}function _(B){g(B,0)}function g(B,H){const K=s.newAttributes,A=s.enabledAttributes,F=s.attributeDivisors;K[B]=1,A[B]===0&&(n.enableVertexAttribArray(B),A[B]=1),F[B]!==H&&(n.vertexAttribDivisor(B,H),F[B]=H)}function R(){const B=s.newAttributes,H=s.enabledAttributes;for(let K=0,A=H.length;K<A;K++)H[K]!==B[K]&&(n.disableVertexAttribArray(K),H[K]=0)}function k(B,H,K,A,F,X,W){W===!0?n.vertexAttribIPointer(B,H,K,F,X):n.vertexAttribPointer(B,H,K,A,F,X)}function w(B,H,K,A){E();const F=A.attributes,X=K.getAttributes(),W=H.defaultAttributeValues;for(const T in X){const V=X[T];if(V.location>=0){let I=F[T];if(I===void 0&&(T==="instanceMatrix"&&B.instanceMatrix&&(I=B.instanceMatrix),T==="instanceColor"&&B.instanceColor&&(I=B.instanceColor)),I!==void 0){const ee=I.normalized,pe=I.itemSize,Te=e.get(I);if(Te===void 0)continue;const je=Te.buffer,Je=Te.type,qe=Te.bytesPerElement,re=Je===n.INT||Je===n.UNSIGNED_INT||I.gpuType===ao;if(I.isInterleavedBufferAttribute){const de=I.data,De=de.stride,He=I.offset;if(de.isInstancedInterleavedBuffer){for(let Pe=0;Pe<V.locationSize;Pe++)g(V.location+Pe,de.meshPerAttribute);B.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)_(V.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,je);for(let Pe=0;Pe<V.locationSize;Pe++)k(V.location+Pe,pe/V.locationSize,Je,ee,De*qe,(He+pe/V.locationSize*Pe)*qe,re)}else{if(I.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)g(V.location+de,I.meshPerAttribute);B.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let de=0;de<V.locationSize;de++)_(V.location+de);n.bindBuffer(n.ARRAY_BUFFER,je);for(let de=0;de<V.locationSize;de++)k(V.location+de,pe/V.locationSize,Je,ee,pe*qe,pe/V.locationSize*de*qe,re)}}else if(W!==void 0){const ee=W[T];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(V.location,ee);break;case 3:n.vertexAttrib3fv(V.location,ee);break;case 4:n.vertexAttrib4fv(V.location,ee);break;default:n.vertexAttrib1fv(V.location,ee)}}}}R()}function U(){D();for(const B in i){const H=i[B];for(const K in H){const A=H[K];for(const F in A){const X=A[F];for(const W in X)x(X[W].object),delete X[W];delete A[F]}}delete i[B]}}function C(B){if(i[B.id]===void 0)return;const H=i[B.id];for(const K in H){const A=H[K];for(const F in A){const X=A[F];for(const W in X)x(X[W].object),delete X[W];delete A[F]}}delete i[B.id]}function z(B){for(const H in i){const K=i[H];for(const A in K){const F=K[A];if(F[B.id]===void 0)continue;const X=F[B.id];for(const W in X)x(X[W].object),delete X[W];delete F[B.id]}}}function b(B){for(const H in i){const K=i[H],A=B.isInstancedMesh===!0?B.id:0,F=K[A];if(F!==void 0){for(const X in F){const W=F[X];for(const T in W)x(W[T].object),delete W[T];delete F[X]}delete K[A],Object.keys(K).length===0&&delete i[H]}}}function D(){P(),a=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:z,initAttributes:E,enableAttribute:_,disableUnusedAttributes:R}}function Zh(n,e,t){let i;function r(f){i=f}function s(f,c){n.drawArrays(i,f,c),t.update(c,i,1)}function a(f,c,x){x!==0&&(n.drawArraysInstanced(i,f,c,x),t.update(c,i,x))}function o(f,c,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,c,0,x);let h=0;for(let p=0;p<x;p++)h+=c[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Jh(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(z){return!(z!==Tn&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){const b=z===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==fn&&z!==En&&!b&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function f(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const x=f(c);x!==c&&(Xe("WebGLRenderer:",c,"not supported, using",x,"instead."),c=x);const m=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),k=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:R,maxVaryings:k,maxFragmentUniforms:w,maxSamples:U,samples:C}}function Qh(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ai,o=new Ze,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){const p=m.length!==0||h||i!==0||r;return r=h,i=m.length,p},this.beginShadows=function(){s=!0,x(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,h){t=x(m,h,0)},this.setState=function(m,h,p){const S=m.clippingPlanes,E=m.clipIntersection,_=m.clipShadows,g=n.get(m);if(!r||S===null||S.length===0||s&&!_)s?x(null):c();else{const R=s?0:i,k=R*4;let w=g.clippingState||null;f.value=w,w=x(S,h,k,p);for(let U=0;U!==k;++U)w[U]=t[U];g.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function c(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function x(m,h,p,S){const E=m!==null?m.length:0;let _=null;if(E!==0){if(_=f.value,S!==!0||_===null){const g=p+E*4,R=h.matrixWorldInverse;o.getNormalMatrix(R),(_===null||_.length<g)&&(_=new Float32Array(g));for(let k=0,w=p;k!==E;++k,w+=4)a.copy(m[k]).applyMatrix4(R,o),a.normal.toArray(_,w),_[w+3]=a.constant}f.value=_,f.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,_}}const qi=4,jh=6,ep=20,tp=256,dr=new bo,ol=new Ve;let ra=null,sa=0,aa=0,oa=!1;const np=new J,mi=new J;class ll{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=np}=s;ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,i,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ra,sa,aa),this._renderer.xr.enabled=oa,e.scissorTest=!1,Gi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bi||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Bn,format:Tn,colorSpace:_s,depthBuffer:!1},r=cl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ip(s)),this._blurMaterial=sp(s,e,t),this._ggxMaterial=rp(s,e,t)}return r}_compileMaterial(e){const t=new Tt(new dn,e);this._renderer.compile(t,dr)}_sceneToCubeUV(e,t,i,r,s){const f=new mn(90,1,t,i),c=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],m=this._renderer,h=m.autoClear,p=m.toneMapping;m.getClearColor(ol),m.toneMapping=Fn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Tt(new er,new Mn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1})));const E=this._backgroundBox,_=E.material;let g=!1;const R=e.background;R?R.isColor&&(_.color.copy(R),e.background=null,g=!0):(_.color.copy(ol),g=!0);for(let k=0;k<6;k++){const w=k%3;w===0?(f.up.set(0,c[k],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x+x[k],s.y,s.z)):w===1?(f.up.set(0,0,c[k]),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y+x[k],s.z)):(f.up.set(0,c[k],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y,s.z+x[k]));const U=this._cubeSize;Gi(r,w*U,k>2?U:0,U,U),m.setRenderTarget(r),g&&m.render(E,f),m.render(e,f)}m.toneMapping=p,m.autoClear=h,e.background=R}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===bi||e.mapping===Ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const f=this._cubeSize;Gi(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(a,dr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const f=a.uniforms,c=i/(this._lodMeshes.length-1),x=t/(this._lodMeshes.length-1),m=Math.sqrt(c*c-x*x),h=c*1.25,p=m*h,{_lodMax:S}=this,E=this._sizeLods[i],_=3*E*(i>S-qi?i-S+qi:0),g=4*(this._cubeSize-E);f.envMap.value=e.texture,f.roughness.value=p,f.mipInt.value=S-t,Gi(s,_,g,3*E,2*E),r.setRenderTarget(s),r.render(o,dr),f.envMap.value=s.texture,f.roughness.value=0,f.mipInt.value=S-i,Gi(e,_,g,3*E,2*E),r.setRenderTarget(e),r.render(o,dr)}_blur(e,t,i,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,a),this._blurPass(s,e,i,i,a)}_blurPass(e,t,i,r,s){const a=this._renderer,o=this._blurMaterial,f=this._lodMeshes[r];f.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;const x=this._sizeLods[r],m=3*x*(r>this._lodMax-qi?r-this._lodMax+qi:0),h=4*(this._cubeSize-x);Gi(t,m,h,3*x,2*x),a.setRenderTarget(t),a.render(f,dr)}}function ip(n){const e=[],t=[];let i=n;const r=n-qi+1+jh;for(let s=0;s<r;s++){const a=Math.pow(2,i);e.push(a);const o=1/(a-2),f=-o,c=1+o,x=[f,f,c,f,c,c,f,f,c,c,f,c],m=6,h=6,p=3,S=new Float32Array(p*h*m),E=new Float32Array(p*h*m);for(let g=0;g<m;g++){const R=g%3*2/3-1,k=g>2?0:-1,w=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];S.set(w,p*h*g);for(let U=0;U<h;U++){const C=x[U*2]*2-1,z=x[U*2+1]*2-1;g===0?mi.set(1,z,C):g===1?mi.set(-C,1,-z):g===2?mi.set(-C,z,1):g===3?mi.set(-1,z,-C):g===4?mi.set(-C,-1,z):mi.set(C,z,-1),mi.toArray(E,(g*h+U)*p)}}const _=new dn;_.setAttribute("position",new On(S,p)),_.setAttribute("outputDirection",new On(E,p)),t.push(new Tt(_,null)),i>qi&&i--}return{lodMeshes:t,sizeLods:e}}function cl(n,e,t){const i=new wn(n,e,t);return i.texture.mapping=Es,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gi(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function rp(n,e,t){return new kn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:tp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ts(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function sp(n,e,t){return new kn({name:"SphericalGaussianBlur",defines:{SAMPLES:ep,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ts(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function fl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ts(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function dl(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ts(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ts(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class gc extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new er(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Jn});s.uniforms.tEquirect.value=t;const a=new Tt(r,s),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=Zt),new cd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function ap(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?a(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===Is||p===Us)if(e.has(h)){const S=e.get(h).texture;return o(S,h.mapping)}else{const S=h.image;if(S&&S.height>0){const E=new gc(S.height);return E.fromEquirectangularTexture(n,h),e.set(h,E),h.addEventListener("dispose",c),o(E.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const p=h.mapping,S=p===Is||p===Us,E=p===bi||p===Ki;if(S||E){let _=t.get(h);const g=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new ll(n)),_=S?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),_.texture;if(_!==void 0)return _.texture;{const R=h.image;return S&&R&&R.height>0||E&&R&&f(R)?(i===null&&(i=new ll(n)),_=S?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),h.addEventListener("dispose",x),_.texture):null}}}return h}function o(h,p){return p===Is?h.mapping=bi:p===Us&&(h.mapping=Ki),h}function f(h){let p=0;const S=6;for(let E=0;E<S;E++)h[E]!==void 0&&p++;return p===S}function c(h){const p=h.target;p.removeEventListener("dispose",c);const S=e.get(p);S!==void 0&&(e.delete(p),S.dispose())}function x(h){const p=h.target;p.removeEventListener("dispose",x);const S=t.get(p);S!==void 0&&(t.delete(p),S.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function op(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&$i("WebGLRenderer: "+i+" extension not supported."),r}}}function lp(n,e,t,i){const r={},s=new WeakMap;function a(m){const h=m.target;h.index!==null&&e.remove(h.index);for(const S in h.attributes)e.remove(h.attributes[S]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(m,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function f(m){const h=m.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(m){const h=[],p=m.index,S=m.attributes.position;let E=0;if(S===void 0)return;if(p!==null){const R=p.array;E=p.version;for(let k=0,w=R.length;k<w;k+=3){const U=R[k+0],C=R[k+1],z=R[k+2];h.push(U,C,C,z,z,U)}}else{const R=S.array;E=S.version;for(let k=0,w=R.length/3-1;k<w;k+=3){const U=k+0,C=k+1,z=k+2;h.push(U,C,C,z,z,U)}}const _=new(S.count>=65535?oc:ac)(h,1);_.version=E;const g=s.get(m);g&&e.remove(g),s.set(m,_)}function x(m){const h=s.get(m);if(h){const p=m.index;p!==null&&h.version<p.version&&c(m)}else c(m);return s.get(m)}return{get:o,update:f,getWireframeAttribute:x}}function cp(n,e,t){let i;function r(m){i=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function f(m,h){n.drawElements(i,h,s,m*a),t.update(h,i,1)}function c(m,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,m*a,p),t.update(h,i,p))}function x(m,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,m,0,p);let E=0;for(let _=0;_<p;_++)E+=h[_];t.update(E,i,1)}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=c,this.renderMultiDraw=x}function fp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function dp(n,e,t){const i=new WeakMap,r=new Dt;function s(a,o,f){const c=a.morphTargetInfluences,x=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=x!==void 0?x.length:0;let h=i.get(o);if(h===void 0||h.count!==m){let P=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",P)};var p=P;h!==void 0&&h.texture.dispose();const S=o.morphAttributes.position!==void 0,E=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],R=o.morphAttributes.normal||[],k=o.morphAttributes.color||[];let w=0;S===!0&&(w=1),E===!0&&(w=2),_===!0&&(w=3);let U=o.attributes.position.count*w,C=1;U>e.maxTextureSize&&(C=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const z=new Float32Array(U*C*4*m),b=new ic(z,U,C,m);b.type=En,b.needsUpdate=!0;const D=w*4;for(let B=0;B<m;B++){const H=g[B],K=R[B],A=k[B],F=U*C*4*B;for(let X=0;X<H.count;X++){const W=X*D;S===!0&&(r.fromBufferAttribute(H,X),z[F+W+0]=r.x,z[F+W+1]=r.y,z[F+W+2]=r.z,z[F+W+3]=0),E===!0&&(r.fromBufferAttribute(K,X),z[F+W+4]=r.x,z[F+W+5]=r.y,z[F+W+6]=r.z,z[F+W+7]=0),_===!0&&(r.fromBufferAttribute(A,X),z[F+W+8]=r.x,z[F+W+9]=r.y,z[F+W+10]=r.z,z[F+W+11]=A.itemSize===4?r.w:1)}}h={count:m,texture:b,size:new nt(U,C)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let S=0;for(let _=0;_<c.length;_++)S+=c[_];const E=o.morphTargetsRelative?1:1-S;f.getUniforms().setValue(n,"morphTargetBaseInfluence",E),f.getUniforms().setValue(n,"morphTargetInfluences",c)}f.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function up(n,e,t,i,r){let s=new WeakMap;function a(c){const x=r.render.frame,m=c.geometry,h=e.get(c,m);if(s.get(h)!==x&&(e.update(h),s.set(h,x)),c.isInstancedMesh&&(c.hasEventListener("dispose",f)===!1&&c.addEventListener("dispose",f),s.get(c)!==x&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,x))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==x&&(p.update(),s.set(p,x))}return h}function o(){s=new WeakMap}function f(c){const x=c.target;x.removeEventListener("dispose",f),i.releaseStatesOfObject(x),t.remove(x.instanceMatrix),x.instanceColor!==null&&t.remove(x.instanceColor)}return{update:a,dispose:o}}const hp={[Vl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[Xl]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function pp(n,e,t,i,r,s){const a=new wn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,f=null;const c=new dn;c.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const x=new nd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Tt(c,x),h=new bo(-1,1,1,-1,0,1);let p=null,S=null,E=!1,_,g=null,R=[],k=!1;this.setSize=function(w,U){a.setSize(w,U),o!==null&&o.setSize(w,U),f!==null&&f.setSize(w,U);for(let C=0;C<R.length;C++){const z=R[C];z.setSize&&z.setSize(w,U)}},this.setEffects=function(w){R=w,k=R.length>0&&R[0].isRenderPass===!0;const U=a.width,C=a.height;R.length>0&&o===null&&(o=new wn(U,C,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),f=new wn(U,C,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let z=0;z<R.length;z++){const b=R[z];b.setSize&&b.setSize(U,C)}},this.begin=function(w,U){if(E||w.toneMapping===Fn&&R.length===0)return!1;if(g=U,U!==null){const C=U.width,z=U.height;(a.width!==C||a.height!==z)&&this.setSize(C,z)}return k===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=Fn,!0},this.hasRenderPass=function(){return k},this.end=function(w,U){w.toneMapping=_,E=!0;let C=a,z=o;for(let b=0;b<R.length;b++){const D=R[b];D.enabled!==!1&&(D.render(w,z,C,U),D.needsSwap!==!1&&(C=z,z=z===o?f:o))}if(p!==w.outputColorSpace||S!==w.toneMapping){p=w.outputColorSpace,S=w.toneMapping,x.defines={},ct.getTransfer(p)===xt&&(x.defines.SRGB_TRANSFER="");const b=hp[S];b&&(x.defines[b]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(g),w.render(m,h),g=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),f!==null&&f.dispose(),c.dispose(),x.dispose()}}const xc=new tn,ja=new Er(1,1),_c=new ic,vc=new Df,Mc=new cc,ul=[],hl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function tr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=ul[r];if(s===void 0&&(s=new Float32Array(r),ul[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ws(n,e){let t=hl[e];t===void 0&&(t=new Int32Array(e),hl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function xp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function _p(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function vp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;gl.set(i),n.uniformMatrix2fv(this.addr,!1,gl),Gt(t,i)}}function Mp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;ml.set(i),n.uniformMatrix3fv(this.addr,!1,ml),Gt(t,i)}}function Sp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;pl.set(i),n.uniformMatrix4fv(this.addr,!1,pl),Gt(t,i)}}function bp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Ep(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Tp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function wp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ap(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Rp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function Cp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Lp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ja.compareFunction=t.isReversedDepthBuffer()?mo:po,s=ja):s=xc,t.setTexture2D(e||s,r)}function Pp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vc,r)}function Dp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Mc,r)}function Ip(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_c,r)}function Up(n){switch(n){case 5126:return mp;case 35664:return gp;case 35665:return xp;case 35666:return _p;case 35674:return vp;case 35675:return Mp;case 35676:return Sp;case 5124:case 35670:return bp;case 35667:case 35671:return yp;case 35668:case 35672:return Ep;case 35669:case 35673:return Tp;case 5125:return wp;case 36294:return Ap;case 36295:return Rp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Ip}}function Np(n,e){n.uniform1fv(this.addr,e)}function Fp(n,e){const t=tr(e,this.size,2);n.uniform2fv(this.addr,t)}function Op(n,e){const t=tr(e,this.size,3);n.uniform3fv(this.addr,t)}function zp(n,e){const t=tr(e,this.size,4);n.uniform4fv(this.addr,t)}function Bp(n,e){const t=tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kp(n,e){const t=tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gp(n,e){const t=tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hp(n,e){n.uniform1iv(this.addr,e)}function Vp(n,e){n.uniform2iv(this.addr,e)}function Wp(n,e){n.uniform3iv(this.addr,e)}function Xp(n,e){n.uniform4iv(this.addr,e)}function qp(n,e){n.uniform1uiv(this.addr,e)}function $p(n,e){n.uniform2uiv(this.addr,e)}function Yp(n,e){n.uniform3uiv(this.addr,e)}function Kp(n,e){n.uniform4uiv(this.addr,e)}function Zp(n,e,t){const i=this.cache,r=e.length,s=ws(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ja:a=xc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Jp(n,e,t){const i=this.cache,r=e.length,s=ws(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||vc,s[a])}function Qp(n,e,t){const i=this.cache,r=e.length,s=ws(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Mc,s[a])}function jp(n,e,t){const i=this.cache,r=e.length,s=ws(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||_c,s[a])}function em(n){switch(n){case 5126:return Np;case 35664:return Fp;case 35665:return Op;case 35666:return zp;case 35674:return Bp;case 35675:return kp;case 35676:return Gp;case 5124:case 35670:return Hp;case 35667:case 35671:return Vp;case 35668:case 35672:return Wp;case 35669:case 35673:return Xp;case 5125:return qp;case 36294:return $p;case 36295:return Yp;case 36296:return Kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return jp}}class tm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Up(t.type)}}class nm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=em(t.type)}}class im{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const la=/(\w+)(\])?(\[|\.)?/g;function xl(n,e){n.seq.push(e),n.map[e.id]=e}function rm(n,e,t){const i=n.name,r=i.length;for(la.lastIndex=0;;){const s=la.exec(i),a=la.lastIndex;let o=s[1];const f=s[2]==="]",c=s[3];if(f&&(o=o|0),c===void 0||c==="["&&a+2===r){xl(t,c===void 0?new tm(o,n,e):new nm(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new im(o),xl(t,m)),t=m}}}class hs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),f=e.getUniformLocation(t,o.name);rm(o,f,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],f=i[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function _l(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const sm=37297;let am=0;function om(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const vl=new Ze;function lm(n){ct._getMatrix(vl,ct.workingColorSpace,n);const e=`mat3( ${vl.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case vs:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ml(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+om(n.getShaderSource(e),o)}else return s}function cm(n,e){const t=lm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const fm={[Vl]:"Linear",[Wl]:"Reinhard",[Xl]:"Cineon",[so]:"ACESFilmic",[$l]:"AgX",[Yl]:"Neutral",[ql]:"Custom"};function dm(n,e){const t=fm[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ns=new J;function um(){ct.getLuminanceCoefficients(ns);const n=ns.x.toFixed(4),e=ns.y.toFixed(4),t=ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function pm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function pr(n){return n!==""}function Sl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function eo(n){return n.replace(gm,_m)}const xm=new Map;function _m(n,e){let t=tt[e];if(t===void 0){const i=xm.get(e);if(i!==void 0)t=tt[i],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return eo(t)}const vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(n){return n.replace(vm,Mm)}function Mm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function El(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Sm={[os]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function bm(n){return Sm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ym={[bi]:"ENVMAP_TYPE_CUBE",[Ki]:"ENVMAP_TYPE_CUBE",[Es]:"ENVMAP_TYPE_CUBE_UV"};function Em(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":ym[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Tm={[Ki]:"ENVMAP_MODE_REFRACTION"};function wm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Am={[ro]:"ENVMAP_BLENDING_MULTIPLY",[qc]:"ENVMAP_BLENDING_MIX",[$c]:"ENVMAP_BLENDING_ADD"};function Rm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Am[n.combine]||"ENVMAP_BLENDING_NONE"}function Cm(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Lm(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const f=bm(t),c=Em(t),x=wm(t),m=Rm(t),h=Cm(t),p=hm(t),S=pm(s),E=r.createProgram();let _,g,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(pr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(pr).join(`
`),g.length>0&&(g+=`
`)):(_=[El(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),g=[El(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+x:"",t.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Fn?dm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,cm("linearToOutputTexel",t.outputColorSpace),um(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),a=eo(a),a=Sl(a,t),a=bl(a,t),o=eo(o),o=Sl(o,t),o=bl(o,t),a=yl(a),o=yl(o),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const k=R+_+a,w=R+g+o,U=_l(r,r.VERTEX_SHADER,k),C=_l(r,r.FRAGMENT_SHADER,w);r.attachShader(E,U),r.attachShader(E,C),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function z(B){if(n.debug.checkShaderErrors){const H=r.getProgramInfoLog(E)||"",K=r.getShaderInfoLog(U)||"",A=r.getShaderInfoLog(C)||"",F=H.trim(),X=K.trim(),W=A.trim();let T=!0,V=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(T=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,E,U,C);else{const I=Ml(r,U,"vertex"),ee=Ml(r,C,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+F+`
`+I+`
`+ee)}else F!==""?Xe("WebGLProgram: Program Info Log:",F):(X===""||W==="")&&(V=!1);V&&(B.diagnostics={runnable:T,programLog:F,vertexShader:{log:X,prefix:_},fragmentShader:{log:W,prefix:g}})}r.deleteShader(U),r.deleteShader(C),b=new hs(r,E),D=mm(r,E)}let b;this.getUniforms=function(){return b===void 0&&z(this),b};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(E,sm)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=am++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=U,this.fragmentShader=C,this}let Pm=0;class Dm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Im(e),t.set(e,i)),i}}class Im{constructor(e){this.id=Pm++,this.code=e,this.usedTimes=0}}function Um(n){return n===yi||n===ms||n===gs}function Nm(n,e,t,i,r,s){const a=new rc,o=new Dm,f=new Set,c=[],x=new Map,m=i.logarithmicDepthBuffer;let h=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(b){return f.add(b),b===0?"uv":`uv${b}`}function E(b,D,P,B,H,K){const A=B.fog,F=H.geometry,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,T=e.get(b.envMap||X,W),V=T&&T.mapping===Es?T.image.height:null,I=p[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&Xe("WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=ee!==void 0?ee.length:0;let Te=0;F.morphAttributes.position!==void 0&&(Te=1),F.morphAttributes.normal!==void 0&&(Te=2),F.morphAttributes.color!==void 0&&(Te=3);let je,Je,qe,re;if(I){const _t=Un[I];je=_t.vertexShader,Je=_t.fragmentShader}else{je=b.vertexShader,Je=b.fragmentShader;const _t=o.getVertexShaderStage(b),dt=o.getFragmentShaderStage(b);o.update(b,_t,dt),qe=_t.id,re=dt.id}const de=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),He=H.isInstancedMesh===!0,Pe=H.isBatchedMesh===!0,$e=!!b.map,At=!!b.matcap,We=!!T,ot=!!b.aoMap,rt=!!b.lightMap,Qe=!!b.bumpMap&&b.wireframe===!1,ht=!!b.normalMap,gt=!!b.displacementMap,yt=!!b.emissiveMap,Et=!!b.metalnessMap,Rt=!!b.roughnessMap,Y=b.anisotropy>0,zt=b.clearcoat>0,ft=b.dispersion>0,N=b.retroreflectivity>0,M=b.iridescence>0,Z=b.sheen>0,te=b.transmission>0,ae=Y&&!!b.anisotropyMap,me=zt&&!!b.clearcoatMap,_e=zt&&!!b.clearcoatNormalMap,oe=zt&&!!b.clearcoatRoughnessMap,ce=M&&!!b.iridescenceMap,Se=M&&!!b.iridescenceThicknessMap,ze=Z&&!!b.sheenColorMap,Ee=Z&&!!b.sheenRoughnessMap,xe=!!b.specularMap,Ue=!!b.specularColorMap,Ge=!!b.specularIntensityMap,Ye=te&&!!b.transmissionMap,$=te&&!!b.thicknessMap,ve=!!b.gradientMap,fe=!!b.alphaMap,be=b.alphaTest>0,Re=!!b.alphaHash,he=!!b.extensions;let ke=Fn;b.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ke=n.toneMapping);const Ne={shaderID:I,shaderType:b.type,shaderName:b.name,vertexShader:je,fragmentShader:Je,defines:b.defines,customVertexShaderID:qe,customFragmentShaderID:re,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Pe,batchingColor:Pe&&H._colorsTexture!==null,instancing:He,instancingColor:He&&H.instanceColor!==null,instancingMorph:He&&H.morphTexture!==null,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:$e,matcap:At,envMap:We,envMapMode:We&&T.mapping,envMapCubeUVHeight:V,aoMap:ot,lightMap:rt,bumpMap:Qe,normalMap:ht,displacementMap:gt,emissiveMap:yt,normalMapObjectSpace:ht&&b.normalMapType===Zc,normalMapTangentSpace:ht&&b.normalMapType===xs,packedNormalMap:ht&&b.normalMapType===xs&&Um(b.normalMap.format),metalnessMap:Et,roughnessMap:Rt,anisotropy:Y,anisotropyMap:ae,clearcoat:zt,clearcoatMap:me,clearcoatNormalMap:_e,clearcoatRoughnessMap:oe,dispersion:ft,retroreflection:N,iridescence:M,iridescenceMap:ce,iridescenceThicknessMap:Se,sheen:Z,sheenColorMap:ze,sheenRoughnessMap:Ee,specularMap:xe,specularColorMap:Ue,specularIntensityMap:Ge,transmission:te,transmissionMap:Ye,thicknessMap:$,gradientMap:ve,opaque:b.transparent===!1&&b.blending===mr&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:be,alphaHash:Re,combine:b.combine,mapUv:$e&&S(b.map.channel),aoMapUv:ot&&S(b.aoMap.channel),lightMapUv:rt&&S(b.lightMap.channel),bumpMapUv:Qe&&S(b.bumpMap.channel),normalMapUv:ht&&S(b.normalMap.channel),displacementMapUv:gt&&S(b.displacementMap.channel),emissiveMapUv:yt&&S(b.emissiveMap.channel),metalnessMapUv:Et&&S(b.metalnessMap.channel),roughnessMapUv:Rt&&S(b.roughnessMap.channel),anisotropyMapUv:ae&&S(b.anisotropyMap.channel),clearcoatMapUv:me&&S(b.clearcoatMap.channel),clearcoatNormalMapUv:_e&&S(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&S(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&S(b.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&S(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&S(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&S(b.sheenRoughnessMap.channel),specularMapUv:xe&&S(b.specularMap.channel),specularColorMapUv:Ue&&S(b.specularColorMap.channel),specularIntensityMapUv:Ge&&S(b.specularIntensityMap.channel),transmissionMapUv:Ye&&S(b.transmissionMap.channel),thicknessMapUv:$&&S(b.thicknessMap.channel),alphaMapUv:fe&&S(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ht||Y),vertexNormals:!!F.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!F.attributes.uv&&($e||fe),fog:!!A,useFog:b.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||F.attributes.normal===void 0&&ht===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:De,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Te,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:K.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:$e&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===xt,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yn,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:he&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&b.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=f.has(1),Ne.vertexUv2s=f.has(2),Ne.vertexUv3s=f.has(3),f.clear(),Ne}function _(b){const D=[];if(b.shaderID?D.push(b.shaderID):(D.push(b.customVertexShaderID),D.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)D.push(P),D.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(g(D,b),R(D,b),D.push(n.outputColorSpace)),D.push(b.customProgramCacheKey),D.join()}function g(b,D){b.push(D.precision),b.push(D.outputColorSpace),b.push(D.envMapMode),b.push(D.envMapCubeUVHeight),b.push(D.mapUv),b.push(D.alphaMapUv),b.push(D.lightMapUv),b.push(D.aoMapUv),b.push(D.bumpMapUv),b.push(D.normalMapUv),b.push(D.displacementMapUv),b.push(D.emissiveMapUv),b.push(D.metalnessMapUv),b.push(D.roughnessMapUv),b.push(D.anisotropyMapUv),b.push(D.clearcoatMapUv),b.push(D.clearcoatNormalMapUv),b.push(D.clearcoatRoughnessMapUv),b.push(D.iridescenceMapUv),b.push(D.iridescenceThicknessMapUv),b.push(D.sheenColorMapUv),b.push(D.sheenRoughnessMapUv),b.push(D.specularMapUv),b.push(D.specularColorMapUv),b.push(D.specularIntensityMapUv),b.push(D.transmissionMapUv),b.push(D.thicknessMapUv),b.push(D.combine),b.push(D.fogExp2),b.push(D.sizeAttenuation),b.push(D.morphTargetsCount),b.push(D.morphAttributeCount),b.push(D.numSunLights),b.push(D.numDirLights),b.push(D.numPointLights),b.push(D.numSpotLights),b.push(D.numSpotLightMaps),b.push(D.numHemiLights),b.push(D.numRectAreaLights),b.push(D.numSunLightShadows),b.push(D.numDirLightShadows),b.push(D.numPointLightShadows),b.push(D.numSpotLightShadows),b.push(D.numSpotLightShadowsWithMaps),b.push(D.numLightProbes),b.push(D.shadowMapType),b.push(D.toneMapping),b.push(D.numClippingPlanes),b.push(D.numClipIntersection),b.push(D.depthPacking)}function R(b,D){a.disableAll(),D.instancing&&a.enable(0),D.instancingColor&&a.enable(1),D.instancingMorph&&a.enable(2),D.matcap&&a.enable(3),D.envMap&&a.enable(4),D.normalMapObjectSpace&&a.enable(5),D.normalMapTangentSpace&&a.enable(6),D.clearcoat&&a.enable(7),D.iridescence&&a.enable(8),D.alphaTest&&a.enable(9),D.vertexColors&&a.enable(10),D.vertexAlphas&&a.enable(11),D.vertexUv1s&&a.enable(12),D.vertexUv2s&&a.enable(13),D.vertexUv3s&&a.enable(14),D.vertexTangents&&a.enable(15),D.anisotropy&&a.enable(16),D.alphaHash&&a.enable(17),D.batching&&a.enable(18),D.dispersion&&a.enable(19),D.retroreflection&&a.enable(24),D.batchingColor&&a.enable(20),D.gradientMap&&a.enable(21),D.packedNormalMap&&a.enable(22),D.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),D.fog&&a.enable(0),D.useFog&&a.enable(1),D.flatShading&&a.enable(2),D.logarithmicDepthBuffer&&a.enable(3),D.reversedDepthBuffer&&a.enable(4),D.skinning&&a.enable(5),D.morphTargets&&a.enable(6),D.morphNormals&&a.enable(7),D.morphColors&&a.enable(8),D.premultipliedAlpha&&a.enable(9),D.shadowMapEnabled&&a.enable(10),D.doubleSided&&a.enable(11),D.flipSided&&a.enable(12),D.useDepthPacking&&a.enable(13),D.dithering&&a.enable(14),D.transmission&&a.enable(15),D.sheen&&a.enable(16),D.opaque&&a.enable(17),D.pointsUvs&&a.enable(18),D.decodeVideoTexture&&a.enable(19),D.decodeVideoTextureEmissive&&a.enable(20),D.alphaToCoverage&&a.enable(21),D.numLightProbeGrids>0&&a.enable(22),D.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function k(b){const D=p[b.type];let P;if(D){const B=Un[D];P=jf.clone(B.uniforms)}else P=b.uniforms;return P}function w(b,D){let P=x.get(D);return P!==void 0?++P.usedTimes:(P=new Lm(n,D,b,r),c.push(P),x.set(D,P)),P}function U(b){if(--b.usedTimes===0){const D=c.indexOf(b);c[D]=c[c.length-1],c.pop(),x.delete(b.cacheKey),b.destroy()}}function C(b){o.remove(b)}function z(){o.dispose()}return{getParameters:E,getProgramCacheKey:_,getUniforms:k,acquireProgram:w,releaseProgram:U,releaseShaderCache:C,programs:c,dispose:z}}function Fm(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,f){n.get(a)[o]=f}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Om(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,S,E,_,g){let R=n[e];return R===void 0?(R={id:h.id,object:h,geometry:p,material:S,materialVariant:a(h),groupOrder:E,renderOrder:h.renderOrder,z:_,group:g},n[e]=R):(R.id=h.id,R.object=h,R.geometry=p,R.material=S,R.materialVariant=a(h),R.groupOrder=E,R.renderOrder=h.renderOrder,R.z=_,R.group=g),e++,R}function f(h,p,S,E,_,g,R){R.reversedDepth===!0&&(_=-_);const k=o(h,p,S,E,_,g);S.transmission>0?i.push(k):S.transparent===!0?r.push(k):t.push(k)}function c(h,p,S,E,_,g){const R=o(h,p,S,E,_,g);S.transmission>0?i.unshift(R):S.transparent===!0?r.unshift(R):t.unshift(R)}function x(h,p){t.length>1&&t.sort(h||Om),i.length>1&&i.sort(p||Tl),r.length>1&&r.sort(p||Tl)}function m(){for(let h=e,p=n.length;h<p;h++){const S=n[h];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:f,unshift:c,finish:m,sort:x}}function zm(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new wl,n.set(i,[a])):r>=s.length?(a=new wl,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Ve};break;case"SpotLight":t={position:new J,direction:new J,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function km(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Gm=0;function Hm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vm(n){const e=new Bm,t=km(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);const r=new J,s=new bt,a=new bt;function o(c){let x=0,m=0,h=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,S=0,E=0,_=0,g=0,R=0,k=0,w=0,U=0,C=0,z=0,b=0,D=0,P=0;c.sort(Hm);for(let H=0,K=c.length;H<K;H++){const A=c[H],F=A.color,X=A.intensity,W=A.distance;let T=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===yi?T=A.shadow.map.texture:T=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)x+=F.r*X,m+=F.g*X,h+=F.b*X;else if(A.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(A.sh.coefficients[V],X);P++}else if(A.isSunLight){const V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const I=A.shadow,ee=t.get(A);ee.shadowIntensity=I.intensity,ee.shadowBias=I.bias,ee.shadowNormalBias=I.normalBias,ee.shadowRadius=I.radius,ee.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[S]=ee,i.sunShadowMap[S]=T;const pe=I.getViewportCount();for(let Te=0;Te<pe;Te++)i.sunShadowMatrix[E+Te]=I.getMatrix(Te),i.sunShadowCascade[E+Te]=I._cascadeData[Te];E+=pe,S++}i.sun[p]=V,p++}else if(A.isDirectionalLight){const V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const I=A.shadow,ee=t.get(A);ee.shadowIntensity=I.intensity,ee.shadowBias=I.bias,ee.shadowNormalBias=I.normalBias,ee.shadowRadius=I.radius,ee.shadowMapSize=I.mapSize,i.directionalShadow[_]=ee,i.directionalShadowMap[_]=T,i.directionalShadowMatrix[_]=A.shadow.matrix,U++}i.directional[_]=V,_++}else if(A.isSpotLight){const V=e.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(F).multiplyScalar(X),V.distance=W,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,i.spot[R]=V;const I=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,I.updateMatrices(A),A.castShadow&&D++),i.spotLightMatrix[R]=I.matrix,A.castShadow){const ee=t.get(A);ee.shadowIntensity=I.intensity,ee.shadowBias=I.bias,ee.shadowNormalBias=I.normalBias,ee.shadowRadius=I.radius,ee.shadowMapSize=I.mapSize,i.spotShadow[R]=ee,i.spotShadowMap[R]=T,z++}R++}else if(A.isRectAreaLight){const V=e.get(A);V.color.copy(F).multiplyScalar(X),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),i.rectArea[k]=V,k++}else if(A.isPointLight){const V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){const I=A.shadow,ee=t.get(A);ee.shadowIntensity=I.intensity,ee.shadowBias=I.bias,ee.shadowNormalBias=I.normalBias,ee.shadowRadius=I.radius,ee.shadowMapSize=I.mapSize,ee.shadowCameraNear=I.camera.near,ee.shadowCameraFar=I.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=T,i.pointShadowMatrix[g]=A.shadow.matrix,C++}i.point[g]=V,g++}else if(A.isHemisphereLight){const V=e.get(A);V.skyColor.copy(A.color).multiplyScalar(X),V.groundColor.copy(A.groundColor).multiplyScalar(X),i.hemi[w]=V,w++}}k>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=x,i.ambient[1]=m,i.ambient[2]=h;const B=i.hash;(B.sunLength!==p||B.directionalLength!==_||B.pointLength!==g||B.spotLength!==R||B.rectAreaLength!==k||B.hemiLength!==w||B.numSunShadows!==S||B.numDirectionalShadows!==U||B.numPointShadows!==C||B.numSpotShadows!==z||B.numSpotMaps!==b||B.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=_,i.spot.length=R,i.rectArea.length=k,i.point.length=g,i.hemi.length=w,i.sunShadow.length=S,i.sunShadowMap.length=S,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.directionalShadowMatrix.length=U,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=z,i.spotShadowMap.length=z,i.spotLightMatrix.length=z+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=P,B.sunLength=p,B.directionalLength=_,B.pointLength=g,B.spotLength=R,B.rectAreaLength=k,B.hemiLength=w,B.numSunShadows=S,B.numDirectionalShadows=U,B.numPointShadows=C,B.numSpotShadows=z,B.numSpotMaps=b,B.numLightProbes=P,i.version=Gm++)}function f(c,x){let m=0,h=0,p=0,S=0,E=0,_=0;const g=x.matrixWorldInverse;for(let R=0,k=c.length;R<k;R++){const w=c[R];if(w.isSunLight){const U=i.sun[m];U.direction.setFromMatrixPosition(w.matrixWorld),U.direction.transformDirection(g),m++}else if(w.isDirectionalLight){const U=i.directional[h];U.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(g),h++}else if(w.isSpotLight){const U=i.spot[S];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(g),U.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(g),S++}else if(w.isRectAreaLight){const U=i.rectArea[E];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(g),a.identity(),s.copy(w.matrixWorld),s.premultiply(g),a.extractRotation(s),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),E++}else if(w.isPointLight){const U=i.point[p];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){const U=i.hemi[_];U.direction.setFromMatrixPosition(w.matrixWorld),U.direction.transformDirection(g),_++}}}return{setup:o,setupView:f,state:i}}function Al(n){const e=new Vm(n),t=[],i=[],r=[];function s(h){m.camera=h,t.length=0,i.length=0,r.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function f(h){r.push(h)}function c(){e.setup(t)}function x(h){e.setupView(t,h)}const m={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:m,setupLights:c,setupLightsView:x,pushLight:a,pushShadow:o,pushLightProbeGrid:f}}function Wm(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Al(n),e.set(r,[o])):s>=a.length?(o=new Al(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qm=`uniform sampler2D shadow_pass;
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
}`,$m=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Ym=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Rl=new bt,ur=new J,ca=new J;function Km(n,e,t){let i=new vo;const r=new nt,s=new nt,a=new Dt,o=new id,f=new rd,c={},x=t.maxTextureSize,m={[Si]:rn,[rn]:Si,[Yn]:Yn},h=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Xm,fragmentShader:qm}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const S=new dn;S.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Tt(S,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let g=this.type;this.render=function(C,z,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||C.length===0)return;this.type===kl&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);const D=n.getRenderTarget(),P=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Jn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const K=g!==this.type;K&&z.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(F=>F.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,F=C.length;A<F;A++){const X=C[A],W=X.shadow;if(W===void 0){Xe("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const T=W.getFrameExtents();r.multiply(T),s.copy(W.mapSize),(r.x>x||r.y>x)&&(r.x>x&&(s.x=Math.floor(x/T.x),r.x=s.x*T.x,W.mapSize.x=s.x),r.y>x&&(s.y=Math.floor(x/T.y),r.y=s.y*T.y,W.mapSize.y=s.y));const V=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||K===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===hr){if(X.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new wn(r.x,r.y,{format:yi,type:Bn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new Er(r.x,r.y,En),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=jn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Wt,W.map.depthTexture.magFilter=Wt}else X.isPointLight?(W.map=new gc(r.x),W.map.depthTexture=new Jf(r.x,zn)):(W.map=new wn(r.x,r.y),W.map.depthTexture=new Er(r.x,r.y,zn)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=jn,this.type===os?(W.map.depthTexture.compareFunction=V?mo:po,W.map.depthTexture.minFilter=Zt,W.map.depthTexture.magFilter=Zt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Wt,W.map.depthTexture.magFilter=Wt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);const I=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,b);for(let ee=0;ee<I;ee++){const pe=W.getCamera(ee);if(X.isPointLight){const Te=W.camera,je=W.matrix,Je=X.distance||Te.far;Je!==Te.far&&(Te.far=Je,Te.updateProjectionMatrix()),ur.setFromMatrixPosition(X.matrixWorld),Te.position.copy(ur),ca.copy(Te.position),ca.add($m[ee]),Te.up.copy(Ym[ee]),Te.lookAt(ca),Te.updateMatrixWorld(),je.makeTranslation(-ur.x,-ur.y,-ur.z),Rl.multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Rl,Te.coordinateSystem,Te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,ee),n.clear();else{ee===0&&(n.setRenderTarget(W.map),n.clear());const Te=W.getViewport(ee);a.set(s.x*Te.x,s.y*Te.y,s.x*Te.z,s.y*Te.w),H.viewport(a)}i=W.getFrustum(ee),w(z,b,pe,X,this.type)}W.isPointLightShadow!==!0&&this.type===hr&&R(W,b),W.needsUpdate=!1}g=this.type,_.needsUpdate=!1,n.setRenderTarget(D,P,B)};function R(C,z){const b=e.update(E);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new wn(r.x,r.y,{format:yi,type:Bn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(z,null,b,h,E,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(z,null,b,p,E,null)}function k(C,z,b,D){let P=null;const B=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)P=B;else if(P=b.isPointLight===!0?f:o,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const H=P.uuid,K=z.uuid;let A=c[H];A===void 0&&(A={},c[H]=A);let F=A[K];F===void 0&&(F=P.clone(),A[K]=F,z.addEventListener("dispose",U)),P=F}if(P.visible=z.visible,P.wireframe=z.wireframe,D===hr?P.side=z.shadowSide!==null?z.shadowSide:z.side:P.side=z.shadowSide!==null?z.shadowSide:m[z.side],P.alphaMap=z.alphaMap,P.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,P.map=z.map,P.clipShadows=z.clipShadows,P.clippingPlanes=z.clippingPlanes,P.clipIntersection=z.clipIntersection,P.displacementMap=z.displacementMap,P.displacementScale=z.displacementScale,P.displacementBias=z.displacementBias,P.wireframeLinewidth=z.wireframeLinewidth,P.linewidth=z.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const H=n.properties.get(P);H.light=b}return P}function w(C,z,b,D,P){if(C.visible===!1)return;if(C.layers.test(z.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&P===hr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);const K=e.update(C),A=C.material;if(Array.isArray(A)){const F=K.groups;for(let X=0,W=F.length;X<W;X++){const T=F[X],V=A[T.materialIndex];if(V&&V.visible){const I=k(C,V,D,P);C.onBeforeShadow(n,C,z,b,K,I,T),n.renderBufferDirect(b,null,K,I,C,T),C.onAfterShadow(n,C,z,b,K,I,T)}}}else if(A.visible){const F=k(C,A,D,P);C.onBeforeShadow(n,C,z,b,K,F,null),n.renderBufferDirect(b,null,K,F,C,null),C.onAfterShadow(n,C,z,b,K,F,null)}}const H=C.children;for(let K=0,A=H.length;K<A;K++)w(H[K],z,b,D,P)}function U(C){C.target.removeEventListener("dispose",U);for(const b in c){const D=c[b],P=C.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Zm(n,e){function t(){let $=!1;const ve=new Dt;let fe=null;const be=new Dt(0,0,0,0);return{setMask:function(Re){fe!==Re&&!$&&(n.colorMask(Re,Re,Re,Re),fe=Re)},setLocked:function(Re){$=Re},setClear:function(Re,he,ke,Ne,_t){_t===!0&&(Re*=Ne,he*=Ne,ke*=Ne),ve.set(Re,he,ke,Ne),be.equals(ve)===!1&&(n.clearColor(Re,he,ke,Ne),be.copy(ve))},reset:function(){$=!1,fe=null,be.set(-1,0,0,0)}}}function i(){let $=!1,ve=!1,fe=null,be=null,Re=null;return{setReversed:function(he){if(ve!==he){const ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ve=he;const Ne=Re;Re=null,this.setClear(Ne)}},getReversed:function(){return ve},setTest:function(he){he?de(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(he){fe!==he&&!$&&(n.depthMask(he),fe=he)},setFunc:function(he){if(ve&&(he=cf[he]),be!==he){switch(he){case pa:n.depthFunc(n.NEVER);break;case ma:n.depthFunc(n.ALWAYS);break;case ga:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case xa:n.depthFunc(n.EQUAL);break;case _a:n.depthFunc(n.GEQUAL);break;case va:n.depthFunc(n.GREATER);break;case Ma:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=he}},setLocked:function(he){$=he},setClear:function(he){Re!==he&&(Re=he,ve&&(he=1-he),n.clearDepth(he))},reset:function(){$=!1,fe=null,be=null,Re=null,ve=!1}}}function r(){let $=!1,ve=null,fe=null,be=null,Re=null,he=null,ke=null,Ne=null,_t=null;return{setTest:function(dt){$||(dt?de(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(dt){ve!==dt&&!$&&(n.stencilMask(dt),ve=dt)},setFunc:function(dt,an,nn){(fe!==dt||be!==an||Re!==nn)&&(n.stencilFunc(dt,an,nn),fe=dt,be=an,Re=nn)},setOp:function(dt,an,nn){(he!==dt||ke!==an||Ne!==nn)&&(n.stencilOp(dt,an,nn),he=dt,ke=an,Ne=nn)},setLocked:function(dt){$=dt},setClear:function(dt){_t!==dt&&(n.clearStencil(dt),_t=dt)},reset:function(){$=!1,ve=null,fe=null,be=null,Re=null,he=null,ke=null,Ne=null,_t=null}}}const s=new t,a=new i,o=new r,f=new WeakMap,c=new WeakMap;let x={},m={},h={},p=new WeakMap,S=[],E=null,_=!1,g=null,R=null,k=null,w=null,U=null,C=null,z=null,b=new Ve(0,0,0),D=0,P=!1,B=null,H=null,K=null,A=null,F=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,T=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=T>=1):V.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=T>=2);let I=null,ee={};const pe=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),je=new Dt().fromArray(pe),Je=new Dt().fromArray(Te);function qe($,ve,fe,be){const Re=new Uint8Array(4),he=n.createTexture();n.bindTexture($,he),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<fe;ke++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(ve+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return he}const re={};re[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(vr),Qe(!1),ht(Lo),de(n.CULL_FACE),ot(Jn);function de($){x[$]!==!0&&(n.enable($),x[$]=!0)}function De($){x[$]!==!1&&(n.disable($),x[$]=!1)}function He($,ve){return h[$]!==ve?(n.bindFramebuffer($,ve),h[$]=ve,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ve),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function Pe($,ve){let fe=S,be=!1;if($){fe=p.get(ve),fe===void 0&&(fe=[],p.set(ve,fe));const Re=$.textures;if(fe.length!==Re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let he=0,ke=Re.length;he<ke;he++)fe[he]=n.COLOR_ATTACHMENT0+he;fe.length=Re.length,be=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,be=!0);be&&n.drawBuffers(fe)}function $e($){return E!==$?(n.useProgram($),E=$,!0):!1}const At={[Wi]:n.FUNC_ADD,[Cc]:n.FUNC_SUBTRACT,[Lc]:n.FUNC_REVERSE_SUBTRACT};At[Pc]=n.MIN,At[Dc]=n.MAX;const We={[Ic]:n.ZERO,[Uc]:n.ONE,[Nc]:n.SRC_COLOR,[Gl]:n.SRC_ALPHA,[Gc]:n.SRC_ALPHA_SATURATE,[Bc]:n.DST_COLOR,[Oc]:n.DST_ALPHA,[Fc]:n.ONE_MINUS_SRC_COLOR,[Hl]:n.ONE_MINUS_SRC_ALPHA,[kc]:n.ONE_MINUS_DST_COLOR,[zc]:n.ONE_MINUS_DST_ALPHA,[Hc]:n.CONSTANT_COLOR,[Vc]:n.ONE_MINUS_CONSTANT_COLOR,[Wc]:n.CONSTANT_ALPHA,[Xc]:n.ONE_MINUS_CONSTANT_ALPHA};function ot($,ve,fe,be,Re,he,ke,Ne,_t,dt){if($===Jn){_===!0&&(De(n.BLEND),_=!1);return}if(_===!1&&(de(n.BLEND),_=!0),$!==Rc){if($!==g||dt!==P){if((R!==Wi||U!==Wi)&&(n.blendEquation(n.FUNC_ADD),R=Wi,U=Wi),dt)switch($){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ha:n.blendFunc(n.ONE,n.ONE);break;case Po:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Do:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",$);break}else switch($){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Po:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",$);break}k=null,w=null,C=null,z=null,b.set(0,0,0),D=0,g=$,P=dt}return}Re=Re||ve,he=he||fe,ke=ke||be,(ve!==R||Re!==U)&&(n.blendEquationSeparate(At[ve],At[Re]),R=ve,U=Re),(fe!==k||be!==w||he!==C||ke!==z)&&(n.blendFuncSeparate(We[fe],We[be],We[he],We[ke]),k=fe,w=be,C=he,z=ke),(Ne.equals(b)===!1||_t!==D)&&(n.blendColor(Ne.r,Ne.g,Ne.b,_t),b.copy(Ne),D=_t),g=$,P=!1}function rt($,ve){$.side===Yn?De(n.CULL_FACE):de(n.CULL_FACE);let fe=$.side===rn;ve&&(fe=!fe),Qe(fe),$.blending===mr&&$.transparent===!1?ot(Jn):ot($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),s.setMask($.colorWrite);const be=$.stencilWrite;o.setTest(be),be&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),yt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qe($){B!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),B=$)}function ht($){$!==wc?(de(n.CULL_FACE),$!==H&&($===Lo?n.cullFace(n.BACK):$===Ac?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),H=$}function gt($){$!==K&&(W&&n.lineWidth($),K=$)}function yt($,ve,fe){$?(de(n.POLYGON_OFFSET_FILL),(A!==ve||F!==fe)&&(A=ve,F=fe,a.getReversed()&&(ve=-ve),n.polygonOffset(ve,fe))):De(n.POLYGON_OFFSET_FILL)}function Et($){$?de(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function Rt($){$===void 0&&($=n.TEXTURE0+X-1),I!==$&&(n.activeTexture($),I=$)}function Y($,ve,fe){fe===void 0&&(I===null?fe=n.TEXTURE0+X-1:fe=I);let be=ee[fe];be===void 0&&(be={type:void 0,texture:void 0},ee[fe]=be),(be.type!==$||be.texture!==ve)&&(I!==fe&&(n.activeTexture(fe),I=fe),n.bindTexture($,ve||re[$]),be.type=$,be.texture=ve)}function zt(){const $=ee[I];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ft(){try{n.compressedTexImage2D(...arguments)}catch($){pt("WebGLState:",$)}}function N(){try{n.compressedTexImage3D(...arguments)}catch($){pt("WebGLState:",$)}}function M(){try{n.texSubImage2D(...arguments)}catch($){pt("WebGLState:",$)}}function Z(){try{n.texSubImage3D(...arguments)}catch($){pt("WebGLState:",$)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch($){pt("WebGLState:",$)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch($){pt("WebGLState:",$)}}function me(){try{n.texStorage2D(...arguments)}catch($){pt("WebGLState:",$)}}function _e(){try{n.texStorage3D(...arguments)}catch($){pt("WebGLState:",$)}}function oe(){try{n.texImage2D(...arguments)}catch($){pt("WebGLState:",$)}}function ce(){try{n.texImage3D(...arguments)}catch($){pt("WebGLState:",$)}}function Se($){return m[$]!==void 0?m[$]:n.getParameter($)}function ze($,ve){m[$]!==ve&&(n.pixelStorei($,ve),m[$]=ve)}function Ee($){je.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),je.copy($))}function xe($){Je.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),Je.copy($))}function Ue($,ve){let fe=c.get(ve);fe===void 0&&(fe=new WeakMap,c.set(ve,fe));let be=fe.get($);be===void 0&&(be=n.getUniformBlockIndex(ve,$.name),fe.set($,be))}function Ge($,ve){const be=c.get(ve).get($);f.get(ve)!==be&&(n.uniformBlockBinding(ve,be,$.__bindingPointIndex),f.set(ve,be))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),x={},m={},I=null,ee={},h={},p=new WeakMap,S=[],E=null,_=!1,g=null,R=null,k=null,w=null,U=null,C=null,z=null,b=new Ve(0,0,0),D=0,P=!1,B=null,H=null,K=null,A=null,F=null,je.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:De,bindFramebuffer:He,drawBuffers:Pe,useProgram:$e,setBlending:ot,setMaterial:rt,setFlipSided:Qe,setCullFace:ht,setLineWidth:gt,setPolygonOffset:yt,setScissorTest:Et,activeTexture:Rt,bindTexture:Y,unbindTexture:zt,compressedTexImage2D:ft,compressedTexImage3D:N,texImage2D:oe,texImage3D:ce,pixelStorei:ze,getParameter:Se,updateUBOMapping:Ue,uniformBlockBinding:Ge,texStorage2D:me,texStorage3D:_e,texSubImage2D:M,texSubImage3D:Z,compressedTexSubImage2D:te,compressedTexSubImage3D:ae,scissor:Ee,viewport:xe,reset:Ye}}function Jm(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,x=new WeakMap,m=new Set;let h;const p=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,M){return S?new OffscreenCanvas(N,M):Ms("canvas")}function _(N,M,Z){let te=1;const ae=ft(N);if((ae.width>Z||ae.height>Z)&&(te=Z/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const me=Math.floor(te*ae.width),_e=Math.floor(te*ae.height);h===void 0&&(h=E(me,_e));const oe=M?E(me,_e):h;return oe.width=me,oe.height=_e,oe.getContext("2d").drawImage(N,0,0,me,_e),Xe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+me+"x"+_e+")."),oe}else return"data"in N&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),N;return N}function g(N){return N.generateMipmaps}function R(N){n.generateMipmap(N)}function k(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(N,M,Z,te,ae,me=!1){if(N!==null){if(n[N]!==void 0)return n[N];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _e;te&&(_e=e.get("EXT_texture_norm16"),_e||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=M;if(M===n.RED&&(Z===n.FLOAT&&(oe=n.R32F),Z===n.HALF_FLOAT&&(oe=n.R16F),Z===n.UNSIGNED_BYTE&&(oe=n.R8),Z===n.UNSIGNED_SHORT&&_e&&(oe=_e.R16_EXT),Z===n.SHORT&&_e&&(oe=_e.R16_SNORM_EXT)),M===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.R8UI),Z===n.UNSIGNED_SHORT&&(oe=n.R16UI),Z===n.UNSIGNED_INT&&(oe=n.R32UI),Z===n.BYTE&&(oe=n.R8I),Z===n.SHORT&&(oe=n.R16I),Z===n.INT&&(oe=n.R32I)),M===n.RG&&(Z===n.FLOAT&&(oe=n.RG32F),Z===n.HALF_FLOAT&&(oe=n.RG16F),Z===n.UNSIGNED_BYTE&&(oe=n.RG8),Z===n.UNSIGNED_SHORT&&_e&&(oe=_e.RG16_EXT),Z===n.SHORT&&_e&&(oe=_e.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RG8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RG16UI),Z===n.UNSIGNED_INT&&(oe=n.RG32UI),Z===n.BYTE&&(oe=n.RG8I),Z===n.SHORT&&(oe=n.RG16I),Z===n.INT&&(oe=n.RG32I)),M===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),Z===n.UNSIGNED_INT&&(oe=n.RGB32UI),Z===n.BYTE&&(oe=n.RGB8I),Z===n.SHORT&&(oe=n.RGB16I),Z===n.INT&&(oe=n.RGB32I)),M===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),Z===n.UNSIGNED_INT&&(oe=n.RGBA32UI),Z===n.BYTE&&(oe=n.RGBA8I),Z===n.SHORT&&(oe=n.RGBA16I),Z===n.INT&&(oe=n.RGBA32I)),M===n.RGB&&(Z===n.UNSIGNED_SHORT&&_e&&(oe=_e.RGB16_EXT),Z===n.SHORT&&_e&&(oe=_e.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),M===n.RGBA){const ce=me?vs:ct.getTransfer(ae);Z===n.FLOAT&&(oe=n.RGBA32F),Z===n.HALF_FLOAT&&(oe=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(oe=ce===xt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&_e&&(oe=_e.RGBA16_EXT),Z===n.SHORT&&_e&&(oe=_e.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function U(N,M){let Z;return N?M===null||M===zn||M===Sr?Z=n.DEPTH24_STENCIL8:M===En?Z=n.DEPTH32F_STENCIL8:M===Mr&&(Z=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zn||M===Sr?Z=n.DEPTH_COMPONENT24:M===En?Z=n.DEPTH_COMPONENT32F:M===Mr&&(Z=n.DEPTH_COMPONENT16),Z}function C(N,M){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Wt&&N.minFilter!==Zt?Math.log2(Math.max(M.width,M.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?M.mipmaps.length:1}function z(N){const M=N.target;M.removeEventListener("dispose",z),D(M),M.isVideoTexture&&x.delete(M),M.isHTMLTexture&&m.delete(M)}function b(N){const M=N.target;M.removeEventListener("dispose",b),B(M)}function D(N){const M=i.get(N);if(M.__webglInit===void 0)return;const Z=N.source,te=p.get(Z);if(te){const ae=te[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&P(N),Object.keys(te).length===0&&p.delete(Z)}i.remove(N)}function P(N){const M=i.get(N);n.deleteTexture(M.__webglTexture);const Z=N.source,te=p.get(Z);delete te[M.__cacheKey],a.memory.textures--}function B(N){const M=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let ae=0;ae<M.__webglFramebuffer[te].length;ae++)n.deleteFramebuffer(M.__webglFramebuffer[te][ae]);else n.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)n.deleteFramebuffer(M.__webglFramebuffer[te]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const Z=N.textures;for(let te=0,ae=Z.length;te<ae;te++){const me=i.get(Z[te]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(Z[te])}i.remove(N)}let H=0;function K(){H=0}function A(){return H}function F(N){H=N}function X(){const N=H;return N>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,N}function W(N){const M=[];return M.push(N.wrapS),M.push(N.wrapT),M.push(N.wrapR||0),M.push(N.magFilter),M.push(N.minFilter),M.push(N.anisotropy),M.push(N.internalFormat),M.push(N.format),M.push(N.type),M.push(N.generateMipmaps),M.push(N.premultiplyAlpha),M.push(N.flipY),M.push(N.unpackAlignment),M.push(N.colorSpace),M.join()}function T(N,M){const Z=i.get(N);if(N.isVideoTexture&&Y(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){const te=N.image;if(te===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{De(Z,N,M);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+M)}function V(N,M){const Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){De(Z,N,M);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+M)}function I(N,M){const Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){De(Z,N,M);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+M)}function ee(N,M){const Z=i.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Z.__version!==N.version){He(Z,N,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+M)}const pe={[Sa]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[ba]:n.MIRRORED_REPEAT},Te={[Wt]:n.NEAREST,[Yc]:n.NEAREST_MIPMAP_NEAREST,[Ur]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[Ns]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},je={[Qc]:n.NEVER,[rf]:n.ALWAYS,[jc]:n.LESS,[po]:n.LEQUAL,[ef]:n.EQUAL,[mo]:n.GEQUAL,[tf]:n.GREATER,[nf]:n.NOTEQUAL};function Je(N,M){if(M.type===En&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Zt||M.magFilter===Ns||M.magFilter===Ur||M.magFilter===_i||M.minFilter===Zt||M.minFilter===Ns||M.minFilter===Ur||M.minFilter===_i)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,pe[M.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,pe[M.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,pe[M.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Te[M.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Te[M.minFilter]),M.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,je[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Wt||M.minFilter!==Ur&&M.minFilter!==_i||M.type===En&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function qe(N,M){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,M.addEventListener("dispose",z));const te=M.source;let ae=p.get(te);ae===void 0&&(ae={},p.set(te,ae));const me=W(M);if(me!==N.__cacheKey){ae[me]===void 0&&(ae[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ae[me].usedTimes++;const _e=ae[N.__cacheKey];_e!==void 0&&(ae[N.__cacheKey].usedTimes--,_e.usedTimes===0&&P(M)),N.__cacheKey=me,N.__webglTexture=ae[me].texture}return Z}function re(N,M,Z){return Math.floor(Math.floor(N/Z)/M)}function de(N,M,Z,te){const me=N.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,Z,te,M.data);else{me.sort((ze,Ee)=>ze.start-Ee.start);let _e=0;for(let ze=1;ze<me.length;ze++){const Ee=me[_e],xe=me[ze],Ue=Ee.start+Ee.count,Ge=re(xe.start,M.width,4),Ye=re(Ee.start,M.width,4);xe.start<=Ue+1&&Ge===Ye&&re(xe.start+xe.count-1,M.width,4)===Ge?Ee.count=Math.max(Ee.count,xe.start+xe.count-Ee.start):(++_e,me[_e]=xe)}me.length=_e+1;const oe=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ze=0,Ee=me.length;ze<Ee;ze++){const xe=me[ze],Ue=Math.floor(xe.start/4),Ge=Math.ceil(xe.count/4),Ye=Ue%M.width,$=Math.floor(Ue/M.width),ve=Ge,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,Ye,$,ve,fe,Z,te,M.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function De(N,M,Z){let te=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=n.TEXTURE_3D);const ae=qe(N,M),me=M.source;t.bindTexture(te,N.__webglTexture,n.TEXTURE0+Z);const _e=i.get(me);if(me.version!==_e.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const fe=ct.getPrimaries(ct.workingColorSpace),be=M.colorSpace===li?null:ct.getPrimaries(M.colorSpace),Re=M.colorSpace===li||fe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ce=_(M.image,!1,r.maxTextureSize);ce=zt(M,ce);const Se=s.convert(M.format,M.colorSpace),ze=s.convert(M.type);let Ee=w(M.internalFormat,Se,ze,M.normalized,M.colorSpace,M.isVideoTexture);Je(te,M);let xe;const Ue=M.mipmaps,Ge=M.isVideoTexture!==!0,Ye=_e.__version===void 0||ae===!0,$=me.dataReady,ve=C(M,ce);if(M.isDepthTexture)Ee=U(M.format===vi,M.type),Ye&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,Ee,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Ee,ce.width,ce.height,0,Se,ze,null));else if(M.isDataTexture)if(Ue.length>0){Ge&&Ye&&t.texStorage2D(n.TEXTURE_2D,ve,Ee,Ue[0].width,Ue[0].height);for(let fe=0,be=Ue.length;fe<be;fe++)xe=Ue[fe],Ge?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,xe.width,xe.height,Se,ze,xe.data):t.texImage2D(n.TEXTURE_2D,fe,Ee,xe.width,xe.height,0,Se,ze,xe.data);M.generateMipmaps=!1}else Ge?(Ye&&t.texStorage2D(n.TEXTURE_2D,ve,Ee,ce.width,ce.height),$&&de(M,ce,Se,ze)):t.texImage2D(n.TEXTURE_2D,0,Ee,ce.width,ce.height,0,Se,ze,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ge&&Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ee,Ue[0].width,Ue[0].height,ce.depth);for(let fe=0,be=Ue.length;fe<be;fe++)if(xe=Ue[fe],M.format!==Tn)if(Se!==null)if(Ge){if($)if(M.layerUpdates.size>0){const Re=al(xe.width,xe.height,M.format,M.type);for(const he of M.layerUpdates){const ke=xe.data.subarray(he*Re/xe.data.BYTES_PER_ELEMENT,(he+1)*Re/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,he,xe.width,xe.height,1,Se,ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,xe.width,xe.height,ce.depth,Se,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ee,xe.width,xe.height,ce.depth,0,xe.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,xe.width,xe.height,ce.depth,Se,ze,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ee,xe.width,xe.height,ce.depth,0,Se,ze,xe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ge&&Ye&&t.texStorage2D(n.TEXTURE_2D,ve,Ee,Ue[0].width,Ue[0].height);for(let fe=0,be=Ue.length;fe<be;fe++)xe=Ue[fe],M.format!==Tn?Se!==null?Ge?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,xe.width,xe.height,Se,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ee,xe.width,xe.height,0,xe.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,xe.width,xe.height,Se,ze,xe.data):t.texImage2D(n.TEXTURE_2D,fe,Ee,xe.width,xe.height,0,Se,ze,xe.data)}else if(M.isDataArrayTexture)if(Ge){if(Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ee,ce.width,ce.height,ce.depth),$)if(M.layerUpdates.size>0){const fe=al(ce.width,ce.height,M.format,M.type);for(const be of M.layerUpdates){const Re=ce.data.subarray(be*fe/ce.data.BYTES_PER_ELEMENT,(be+1)*fe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,ce.width,ce.height,1,Se,ze,Re)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,ze,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,ce.width,ce.height,ce.depth,0,Se,ze,ce.data);else if(M.isData3DTexture)Ge?(Ye&&t.texStorage3D(n.TEXTURE_3D,ve,Ee,ce.width,ce.height,ce.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,ze,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,ce.width,ce.height,ce.depth,0,Se,ze,ce.data);else if(M.isFramebufferTexture){if(Ye)if(Ge)t.texStorage2D(n.TEXTURE_2D,ve,Ee,ce.width,ce.height);else{let fe=ce.width,be=ce.height;for(let Re=0;Re<ve;Re++)t.texImage2D(n.TEXTURE_2D,Re,Ee,fe,be,0,Se,ze,null),fe>>=1,be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){const fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ce.parentNode!==fe){fe.appendChild(ce),m.add(M),fe.onpaint=be=>{const Re=be.changedElements;for(const he of m)Re.includes(he.image)&&(he.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ce);else{const Re=n.RGBA,he=n.RGBA,ke=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Re,he,ke,ce)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ge&&Ye){const fe=ft(Ue[0]);t.texStorage2D(n.TEXTURE_2D,ve,Ee,fe.width,fe.height)}for(let fe=0,be=Ue.length;fe<be;fe++)xe=Ue[fe],Ge?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se,ze,xe):t.texImage2D(n.TEXTURE_2D,fe,Ee,Se,ze,xe);M.generateMipmaps=!1}else if(Ge){if(Ye){const fe=ft(ce);t.texStorage2D(n.TEXTURE_2D,ve,Ee,fe.width,fe.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,ze,ce)}else t.texImage2D(n.TEXTURE_2D,0,Ee,Se,ze,ce);g(M)&&R(te),_e.__version=me.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function He(N,M,Z){if(M.image.length!==6)return;const te=qe(N,M),ae=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Z);const me=i.get(ae);if(ae.version!==me.__version||te===!0){t.activeTexture(n.TEXTURE0+Z);const _e=ct.getPrimaries(ct.workingColorSpace),oe=M.colorSpace===li?null:ct.getPrimaries(M.colorSpace),ce=M.colorSpace===li||_e===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Se=M.isCompressedTexture||M.image[0].isCompressedTexture,ze=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let he=0;he<6;he++)!Se&&!ze?Ee[he]=_(M.image[he],!0,r.maxCubemapSize):Ee[he]=ze?M.image[he].image:M.image[he],Ee[he]=zt(M,Ee[he]);const xe=Ee[0],Ue=s.convert(M.format,M.colorSpace),Ge=s.convert(M.type),Ye=w(M.internalFormat,Ue,Ge,M.normalized,M.colorSpace),$=M.isVideoTexture!==!0,ve=me.__version===void 0||te===!0,fe=ae.dataReady;let be=C(M,xe);Je(n.TEXTURE_CUBE_MAP,M);let Re;if(Se){$&&ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ye,xe.width,xe.height);for(let he=0;he<6;he++){Re=Ee[he].mipmaps;for(let ke=0;ke<Re.length;ke++){const Ne=Re[ke];M.format!==Tn?Ue!==null?$?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,Ne.width,Ne.height,Ue,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,Ye,Ne.width,Ne.height,0,Ne.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,Ne.width,Ne.height,Ue,Ge,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,Ye,Ne.width,Ne.height,0,Ue,Ge,Ne.data)}}}else{if(Re=M.mipmaps,$&&ve){Re.length>0&&be++;const he=ft(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ye,he.width,he.height)}for(let he=0;he<6;he++)if(ze){$?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ee[he].width,Ee[he].height,Ue,Ge,Ee[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,Ee[he].width,Ee[he].height,0,Ue,Ge,Ee[he].data);for(let ke=0;ke<Re.length;ke++){const _t=Re[ke].image[he].image;$?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,_t.width,_t.height,Ue,Ge,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,Ye,_t.width,_t.height,0,Ue,Ge,_t.data)}}else{$?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ue,Ge,Ee[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,Ue,Ge,Ee[he]);for(let ke=0;ke<Re.length;ke++){const Ne=Re[ke];$?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,Ue,Ge,Ne.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,Ye,Ue,Ge,Ne.image[he])}}}g(M)&&R(n.TEXTURE_CUBE_MAP),me.__version=ae.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function Pe(N,M,Z,te,ae,me){const _e=s.convert(Z.format,Z.colorSpace),oe=s.convert(Z.type),ce=w(Z.internalFormat,_e,oe,Z.normalized,Z.colorSpace),Se=i.get(M),ze=i.get(Z);if(ze.__renderTarget=M,!Se.__hasExternalTextures){const Ee=Math.max(1,M.width>>me),xe=Math.max(1,M.height>>me);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,me,ce,Ee,xe,M.depth,0,_e,oe,null):t.texImage2D(ae,me,ce,Ee,xe,0,_e,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Rt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ae,ze.__webglTexture,0,Et(M)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ae,ze.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(N,M,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,N),M.depthBuffer){const te=M.depthTexture,ae=te&&te.isDepthTexture?te.type:null,me=U(M.stencilBuffer,ae),_e=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(M),me,M.width,M.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(M),me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,me,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,N)}else{const te=M.textures;for(let ae=0;ae<te.length;ae++){const me=te[ae],_e=s.convert(me.format,me.colorSpace),oe=s.convert(me.type),ce=w(me.internalFormat,_e,oe,me.normalized,me.colorSpace);Rt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(M),ce,M.width,M.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(M),ce,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ce,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(N,M,Z){const te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(M.depthTexture);if(ae.__renderTarget=M,(!ae.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),te){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,M.depthTexture.addEventListener("dispose",z)),ae.__webglTexture===void 0){ae.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Je(n.TEXTURE_CUBE_MAP,M.depthTexture);const Se=s.convert(M.depthTexture.format),ze=s.convert(M.depthTexture.type);let Ee;M.depthTexture.format===jn?Ee=n.DEPTH_COMPONENT24:M.depthTexture.format===vi&&(Ee=n.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ee,M.width,M.height,0,Se,ze,null)}}else T(M.depthTexture,0);const me=ae.__webglTexture,_e=Et(M),oe=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,ce=M.depthTexture.format===vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===jn)Rt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,oe,me,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,ce,oe,me,0);else if(M.depthTexture.format===vi)Rt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,oe,me,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,ce,oe,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(N){const M=i.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==N.depthTexture){const te=N.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){const ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=te}if(N.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let te=0;te<6;te++)At(M.__webglFramebuffer[te],N,te);else{const te=N.texture.mipmaps;te&&te.length>0?At(M.__webglFramebuffer[0],N,0):At(M.__webglFramebuffer,N,0)}else if(Z){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=n.createRenderbuffer(),$e(M.__webglDepthbuffer[te],N,!1);else{const ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,me)}}else{const te=N.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),$e(M.__webglDepthbuffer,N,!1);else{const ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(N,M,Z){const te=i.get(N);M!==void 0&&Pe(te.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&We(N)}function rt(N){const M=N.texture,Z=i.get(N),te=i.get(M);N.addEventListener("dispose",b);const ae=N.textures,me=N.isWebGLCubeRenderTarget===!0,_e=ae.length>1;if(_e||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=M.version,a.memory.textures++),me){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let ce=0;ce<M.mipmaps.length;ce++)Z.__webglFramebuffer[oe][ce]=n.createFramebuffer()}else Z.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(_e)for(let oe=0,ce=ae.length;oe<ce;oe++){const Se=i.get(ae[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Rt(N)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<ae.length;oe++){const ce=ae[oe];Z.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);const Se=s.convert(ce.format,ce.colorSpace),ze=s.convert(ce.type),Ee=w(ce.internalFormat,Se,ze,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),xe=Et(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,Ee,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Je(n.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Pe(Z.__webglFramebuffer[oe][ce],N,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else Pe(Z.__webglFramebuffer[oe],N,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(M)&&R(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let oe=0,ce=ae.length;oe<ce;oe++){const Se=ae[oe],ze=i.get(Se);let Ee=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ee=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ze.__webglTexture),Je(Ee,Se),Pe(Z.__webglFramebuffer,N,Se,n.COLOR_ATTACHMENT0+oe,Ee,0),g(Se)&&R(Ee)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,te.__webglTexture),Je(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Pe(Z.__webglFramebuffer[ce],N,M,n.COLOR_ATTACHMENT0,oe,ce);else Pe(Z.__webglFramebuffer,N,M,n.COLOR_ATTACHMENT0,oe,0);g(M)&&R(oe),t.unbindTexture()}N.depthBuffer&&We(N)}function Qe(N){const M=N.textures;for(let Z=0,te=M.length;Z<te;Z++){const ae=M[Z];if(g(ae)){const me=k(N),_e=i.get(ae).__webglTexture;t.bindTexture(me,_e),R(me),t.unbindTexture()}}}const ht=[],gt=[];function yt(N){if(N.samples>0){if(Rt(N)===!1){const M=N.textures,Z=N.width,te=N.height;let ae=n.COLOR_BUFFER_BIT;const me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(N),oe=M.length>1;if(oe)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const ce=N.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Se]);const ze=i.get(M[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ze,0)}n.blitFramebuffer(0,0,Z,te,0,0,Z,te,ae,n.NEAREST),f===!0&&(ht.length=0,gt.length=0,ht.push(n.COLOR_ATTACHMENT0+Se),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(ht.push(me),gt.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Se]);const ze=i.get(M[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&f){const M=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Et(N){return Math.min(r.maxSamples,N.samples)}function Rt(N){const M=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Y(N){const M=a.render.frame;x.get(N)!==M&&(x.set(N,M),N.update())}function zt(N,M){const Z=N.colorSpace,te=N.format,ae=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==_s&&Z!==li&&(ct.getTransfer(Z)===xt?(te!==Tn||ae!==fn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",Z)),M}function ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=K,this.getTextureUnits=A,this.setTextureUnits=F,this.setTexture2D=T,this.setTexture2DArray=V,this.setTexture3D=I,this.setTextureCube=ee,this.rebindTextures=ot,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Qm(n,e){function t(i,r=li){let s;const a=ct.getTransfer(r);if(i===fn)return n.UNSIGNED_BYTE;if(i===oo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ql)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zl)return n.BYTE;if(i===Jl)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===ao)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===ec)return n.ALPHA;if(i===tc)return n.RGB;if(i===Tn)return n.RGBA;if(i===jn)return n.DEPTH_COMPONENT;if(i===vi)return n.DEPTH_STENCIL;if(i===co)return n.RED;if(i===fo)return n.RED_INTEGER;if(i===yi)return n.RG;if(i===uo)return n.RG_INTEGER;if(i===ho)return n.RGBA_INTEGER;if(i===ls||i===cs||i===fs||i===ds)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ls)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ls)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ds)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ya||i===Ea||i===Ta||i===wa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ea)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ta)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Aa||i===Ra||i===Ca||i===La||i===Pa||i===ms||i===Da)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Aa||i===Ra)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ca)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===La)return s.COMPRESSED_R11_EAC;if(i===Pa)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ms)return s.COMPRESSED_RG11_EAC;if(i===Da)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ia||i===Ua||i===Na||i===Fa||i===Oa||i===za||i===Ba||i===ka||i===Ga||i===Ha||i===Va||i===Wa||i===Xa||i===qa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ia)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ua)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Na)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===za)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ba)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ka)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ga)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ha)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Va)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$a||i===Ya||i===Ka)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$a)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ka)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Za||i===Ja||i===gs||i===Qa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Za)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ja)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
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

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new fc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new kn({vertexShader:jm,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n0 extends Ei{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",f=1,c=null,x=null,m=null,h=null,p=null,S=null;const E=typeof XRWebGLBinding<"u",_=new t0,g={},R=t.getContextAttributes();let k=null,w=null;const U=[],C=[],z=new nt;let b=null,D=null;const P=new mn;P.viewport=new Dt;const B=new mn;B.viewport=new Dt;const H=[P,B],K=new fd;let A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let de=U[re];return de===void 0&&(de=new Hs,U[re]=de),de.getTargetRaySpace()},this.getControllerGrip=function(re){let de=U[re];return de===void 0&&(de=new Hs,U[re]=de),de.getGripSpace()},this.getHand=function(re){let de=U[re];return de===void 0&&(de=new Hs,U[re]=de),de.getHandSpace()};function X(re){const de=C.indexOf(re.inputSource);if(de===-1)return;const De=U[de];De!==void 0&&(De.update(re.inputSource,re.frame,c||a),De.dispatchEvent({type:re.type,data:re.inputSource}))}function W(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",T);for(let re=0;re<U.length;re++){const de=C[re];de!==null&&(C[re]=null,U[re].disconnect(de))}A=null,F=null,_.reset();for(const re in g)delete g[re];if(e.setRenderTarget(k),p=null,h=null,m=null,r=null,w=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(z.width,z.height,!1),D!==null){const re=D.camera;re.fov=D.fov,re.zoom=D.zoom,re.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(k=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",W),r.addEventListener("inputsourceschange",T),R.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(z),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,He=null,Pe=null;R.depth&&(Pe=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=R.stencil?vi:jn,He=R.stencil?Sr:zn);const $e={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};m=this.getBinding(),h=m.createProjectionLayer($e),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new wn(h.textureWidth,h.textureHeight,{format:Tn,type:fn,depthTexture:new Er(h.textureWidth,h.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const De={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,De),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new wn(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(f),c=null,a=await r.requestReferenceSpace(o),qe.setContext(r),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function T(re){for(let de=0;de<re.removed.length;de++){const De=re.removed[de],He=C.indexOf(De);He>=0&&(C[He]=null,U[He].disconnect(De))}for(let de=0;de<re.added.length;de++){const De=re.added[de];let He=C.indexOf(De);if(He===-1){for(let $e=0;$e<U.length;$e++)if($e>=C.length){C.push(De),He=$e;break}else if(C[$e]===null){C[$e]=De,He=$e;break}if(He===-1)break}const Pe=U[He];Pe&&Pe.connect(De)}}const V=new J,I=new J;function ee(re,de,De){V.setFromMatrixPosition(de.matrixWorld),I.setFromMatrixPosition(De.matrixWorld);const He=V.distanceTo(I),Pe=de.projectionMatrix.elements,$e=De.projectionMatrix.elements,At=Pe[14]/(Pe[10]-1),We=Pe[14]/(Pe[10]+1),ot=(Pe[9]+1)/Pe[5],rt=(Pe[9]-1)/Pe[5],Qe=(Pe[8]-1)/Pe[0],ht=($e[8]+1)/$e[0],gt=At*Qe,yt=At*ht,Et=He/(-Qe+ht),Rt=Et*-Qe;if(de.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Rt),re.translateZ(Et),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Pe[10]===-1)re.projectionMatrix.copy(de.projectionMatrix),re.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Y=At+Et,zt=We+Et,ft=gt-Rt,N=yt+(He-Rt),M=ot*We/zt*Y,Z=rt*We/zt*Y;re.projectionMatrix.makePerspective(ft,N,M,Z,Y,zt),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function pe(re,de){de===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(de.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let de=re.near,De=re.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(De=_.depthFar)),K.near=B.near=P.near=de,K.far=B.far=P.far=De,(A!==K.near||F!==K.far)&&(r.updateRenderState({depthNear:K.near,depthFar:K.far}),A=K.near,F=K.far),K.layers.mask=re.layers.mask|6,P.layers.mask=K.layers.mask&-5,B.layers.mask=K.layers.mask&-3;const He=re.parent,Pe=K.cameras;pe(K,He);for(let $e=0;$e<Pe.length;$e++)pe(Pe[$e],He);Pe.length===2?ee(K,P,B):K.projectionMatrix.copy(P.projectionMatrix),D===null&&re.isPerspectiveCamera&&(D={camera:re,fov:re.fov,zoom:re.zoom}),Te(re,K,He)};function Te(re,de,De){De===null?re.matrix.copy(de.matrixWorld):(re.matrix.copy(De.matrixWorld),re.matrix.invert(),re.matrix.multiply(de.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(de.projectionMatrix),re.projectionMatrixInverse.copy(de.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=yr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(h===null&&p===null))return f},this.setFoveation=function(re){f=re,h!==null&&(h.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(K)},this.getCameraTexture=function(re){return g[re]};let je=null;function Je(re,de){if(x=de.getViewerPose(c||a),S=de,x!==null){const De=x.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let He=!1;De.length!==K.cameras.length&&(K.cameras.length=0,He=!0);for(let We=0;We<De.length;We++){const ot=De[We];let rt=null;if(p!==null)rt=p.getViewport(ot);else{const ht=m.getViewSubImage(h,ot);rt=ht.viewport,We===0&&(e.setRenderTargetTextures(w,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(w))}let Qe=H[We];Qe===void 0&&(Qe=new mn,Qe.layers.enable(We),Qe.viewport=new Dt,H[We]=Qe),Qe.matrix.fromArray(ot.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ot.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(rt.x,rt.y,rt.width,rt.height),We===0&&(K.matrix.copy(Qe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),He===!0&&K.cameras.push(Qe)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){m=i.getBinding();const We=m.getDepthInformation(De[0]);We&&We.isValid&&We.texture&&_.init(We,r.renderState)}if(Pe&&Pe.includes("camera-access")&&E){e.state.unbindTexture(),m=i.getBinding();for(let We=0;We<De.length;We++){const ot=De[We].camera;if(ot){let rt=g[ot];rt||(rt=new fc,g[ot]=rt);const Qe=m.getCameraImage(ot);rt.sourceTexture=Qe}}}}for(let De=0;De<U.length;De++){const He=C[De],Pe=U[De];He!==null&&Pe!==void 0&&Pe.update(He,de,c||a)}je&&je(re,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),S=null}const qe=new pc;qe.setAnimationLoop(Je),this.setAnimationLoop=function(re){je=re},this.dispose=function(){}}}const i0=new bt,Sc=new Ze;Sc.set(-1,0,0,0,1,0,0,0,1);function r0(n,e){function t(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function i(_,g){g.color.getRGB(_.fogColor.value,dc(n)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function r(_,g,R,k,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(_,g):g.isMeshLambertMaterial?(s(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(_,g),m(_,g)):g.isMeshPhongMaterial?(s(_,g),x(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(_,g),h(_,g),g.isMeshPhysicalMaterial&&p(_,g,w)):g.isMeshMatcapMaterial?(s(_,g),S(_,g)):g.isMeshDepthMaterial?s(_,g):g.isMeshDistanceMaterial?(s(_,g),E(_,g)):g.isMeshNormalMaterial?s(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&o(_,g)):g.isPointsMaterial?f(_,g,R,k):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,t(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===rn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,t(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===rn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,t(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,t(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);const R=e.get(g),k=R.envMap,w=R.envMapRotation;k&&(_.envMap.value=k,_.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(w)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Sc),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform))}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function f(_,g,R,k){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*R,_.scale.value=k*.5,g.map&&(_.map.value=g.map,t(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function x(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function m(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function h(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function p(_,g,R){_.ior.value=g.ior,g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,_.specularIntensityMapTransform))}function S(_,g){g.matcap&&(_.matcap.value=g.matcap)}function E(_,g){const R=e.get(g).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function s0(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function f(w,U){const C=U.program;i.uniformBlockBinding(w,C)}function c(w,U){let C=r[w.id];C===void 0&&(_(w),C=x(w),r[w.id]=C,w.addEventListener("dispose",R));const z=U.program;i.updateUBOMapping(w,z);const b=e.render.frame;s[w.id]!==b&&(h(w),s[w.id]=b)}function x(w){const U=m();w.__bindingPointIndex=U;const C=n.createBuffer(),z=w.__size,b=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,z,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,U,C),C}function m(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const U=r[w.id],C=w.uniforms,z=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,U);for(let b=0,D=C.length;b<D;b++){const P=C[b];if(Array.isArray(P))for(let B=0,H=P.length;B<H;B++)p(P[B],b,B,z);else p(P,b,0,z)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,U,C,z){if(E(w,U,C,z)===!0){const b=w.__offset,D=w.value;if(Array.isArray(D)){let P=0;for(let B=0;B<D.length;B++){const H=D[B],K=g(H);S(H,w.__data,P),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(P+=K.storage/Float32Array.BYTES_PER_ELEMENT)}}else S(D,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,w.__data)}}function S(w,U,C){typeof w=="number"||typeof w=="boolean"?U[0]=w:w.isMatrix3?(U[0]=w.elements[0],U[1]=w.elements[1],U[2]=w.elements[2],U[3]=0,U[4]=w.elements[3],U[5]=w.elements[4],U[6]=w.elements[5],U[7]=0,U[8]=w.elements[6],U[9]=w.elements[7],U[10]=w.elements[8],U[11]=0):ArrayBuffer.isView(w)?U.set(new w.constructor(w.buffer,w.byteOffset,U.length)):w.toArray(U,C)}function E(w,U,C,z){const b=w.value,D=U+"_"+C;if(z[D]===void 0)return typeof b=="number"||typeof b=="boolean"?z[D]=b:ArrayBuffer.isView(b)?z[D]=b.slice():z[D]=b.clone(),!0;{const P=z[D];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return z[D]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function _(w){const U=w.uniforms;let C=0;const z=16;for(let D=0,P=U.length;D<P;D++){const B=Array.isArray(U[D])?U[D]:[U[D]];for(let H=0,K=B.length;H<K;H++){const A=B[H],F=Array.isArray(A.value)?A.value:[A.value];for(let X=0,W=F.length;X<W;X++){const T=F[X],V=g(T),I=C%z,ee=I%V.boundary,pe=I+ee;C+=ee,pe!==0&&z-pe<V.storage&&(C+=z-pe),A.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=C,C+=V.storage}}}const b=C%z;return b>0&&(C+=z-b),w.__size=C,w.__cache={},this}function g(w){const U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=48,U.storage=48):w.isMatrix4?(U.boundary=64,U.storage=64):w.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(U.boundary=16,U.storage=w.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",w),U}function R(w){const U=w.target;U.removeEventListener("dispose",R);const C=a.indexOf(U.__bindingPointIndex);a.splice(C,1),n.deleteBuffer(r[U.id]),delete r[U.id],delete s[U.id]}function k(){for(const w in r)n.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:f,update:c,dispose:k}}const a0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function o0(){return Ln===null&&(Ln=new lc(a0,16,16,yi,Bn),Ln.name="DFG_LUT",Ln.minFilter=Zt,Ln.magFilter=Zt,Ln.wrapS=Kn,Ln.wrapT=Kn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class l0{constructor(e={}){const{canvas:t=of(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:c=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:p=fn}=e;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=a;const E=p,_=new Set([ho,uo,fo]),g=new Set([fn,zn,Mr,Sr,oo,lo]),R=new Uint32Array(4),k=new Int32Array(4),w=new J;let U=null,C=null;const z=[],b=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let B=!1,H=null,K=null,A=null,F=null;this._outputColorSpace=cn;let X=0,W=0,T=null,V=-1,I=null;const ee=new Dt,pe=new Dt;let Te=null;const je=new Ve(0);let Je=0,qe=t.width,re=t.height,de=1,De=null,He=null;const Pe=new Dt(0,0,qe,re),$e=new Dt(0,0,qe,re);let At=!1;const We=new vo;let ot=!1,rt=!1;const Qe=new bt,ht=new J,gt=new Dt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Rt(){return T===null?de:1}let Y=i;function zt(y,q){return t.getContext(y,q)}let ft,N,M,Z,te,ae,me,_e,oe,ce,Se,ze,Ee,xe,Ue,Ge,Ye,$,ve,fe,be,Re,he;try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:c,powerPreference:x,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${io}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",an,!1),Y===null){const q="webgl2";if(Y=zt(q,y),Y===null)throw zt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(y){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),pt("WebGLRenderer: "+y.message),y}function ke(){ft=new op(Y),ft.init(),be=new Qm(Y,ft),N=new Jh(Y,ft,e,be),M=new Zm(Y,ft),N.reversedDepthBuffer&&h&&M.buffers.depth.setReversed(!0),K=Y.createFramebuffer(),A=Y.createFramebuffer(),F=Y.createFramebuffer(),Z=new fp(Y),te=new Fm,ae=new Jm(Y,ft,M,te,N,be,Z),me=new ap(P),_e=new ud(Y),Re=new Kh(Y,_e),oe=new lp(Y,_e,Z,Re),ce=new up(Y,oe,_e,Re,Z),$=new dp(Y,N,ae),Ue=new Qh(te),Se=new Nm(P,me,ft,N,Re,Ue),ze=new r0(P,te),Ee=new zm,xe=new Wm(ft),Ye=new Yh(P,me,M,ce,S,f),Ge=new Km(P,ce,N),he=new s0(Y,Z,N,M),ve=new Zh(Y,ft,Z),fe=new cp(Y,ft,Z),Z.programs=Se.programs,P.capabilities=N,P.extensions=ft,P.properties=te,P.renderLists=Ee,P.shadowMap=Ge,P.state=M,P.info=Z}E!==fn&&(D=new pp(E,t.width,t.height,o,r,s));const Ne=new n0(P,Y);this.xr=Ne,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const y=ft.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ft.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(y){y!==void 0&&(de=y,this.setSize(qe,re,!1))},this.getSize=function(y){return y.set(qe,re)},this.setSize=function(y,q,ne=!0){if(Ne.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=y,re=q,t.width=Math.floor(y*de),t.height=Math.floor(q*de),ne===!0&&(t.style.width=y+"px",t.style.height=q+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,q)},this.getDrawingBufferSize=function(y){return y.set(qe*de,re*de).floor()},this.setDrawingBufferSize=function(y,q,ne){qe=y,re=q,de=ne,t.width=Math.floor(y*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,y,q)},this.setEffects=function(y){if(E===fn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let q=0;q<y.length;q++)if(y[q].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(Pe)},this.setViewport=function(y,q,ne,Q){y.isVector4?Pe.set(y.x,y.y,y.z,y.w):Pe.set(y,q,ne,Q),M.viewport(ee.copy(Pe).multiplyScalar(de).round())},this.getScissor=function(y){return y.copy($e)},this.setScissor=function(y,q,ne,Q){y.isVector4?$e.set(y.x,y.y,y.z,y.w):$e.set(y,q,ne,Q),M.scissor(pe.copy($e).multiplyScalar(de).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(y){M.setScissorTest(At=y)},this.setOpaqueSort=function(y){De=y},this.setTransparentSort=function(y){He=y},this.getClearColor=function(y){return y.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(y=!0,q=!0,ne=!0){let Q=0;if(y){let j=!1;if(T!==null){const Ae=T.texture.format;j=_.has(Ae)}if(j){const Ae=T.texture.type,Ie=g.has(Ae),we=Ye.getClearColor(),Fe=Ye.getClearAlpha(),Be=we.r,Ke=we.g,et=we.b;Ie?(R[0]=Be,R[1]=Ke,R[2]=et,R[3]=Fe,Y.clearBufferuiv(Y.COLOR,0,R)):(k[0]=Be,k[1]=Ke,k[2]=et,k[3]=Fe,Y.clearBufferiv(Y.COLOR,0,k))}else Q|=Y.COLOR_BUFFER_BIT}q&&(Q|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),H=y},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),Ye.dispose(),Ee.dispose(),xe.dispose(),te.dispose(),me.dispose(),ce.dispose(),Re.dispose(),he.dispose(),Se.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",ir),Ne.removeEventListener("sessionend",Cr),Gn.stop()};function _t(y){y.preventDefault(),No("WebGLRenderer: Context Lost."),B=!0}function dt(){No("WebGLRenderer: Context Restored."),B=!1;const y=Z.autoReset,q=Ge.enabled,ne=Ge.autoUpdate,Q=Ge.needsUpdate,j=Ge.type;ke(),Z.autoReset=y,Ge.enabled=q,Ge.autoUpdate=ne,Ge.needsUpdate=Q,Ge.type=j}function an(y){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function nn(y){const q=y.target;q.removeEventListener("dispose",nn),Rs(q)}function Rs(y){Rr(y),te.remove(y)}function Rr(y){const q=te.get(y).programs;q!==void 0&&(q.forEach(function(ne){Se.releaseProgram(ne)}),y.isShaderMaterial&&Se.releaseShaderCache(y))}this.renderBufferDirect=function(y,q,ne,Q,j,Ae){q===null&&(q=yt);const Ie=j.isMesh&&j.matrixWorld.determinantAffine()<0,we=Ls(y,q,ne,Q,j);M.setMaterial(Q,Ie);let Fe=ne.index,Be=1;if(Q.wireframe===!0){if(Fe=oe.getWireframeAttribute(ne),Fe===void 0)return;Be=2}const Ke=ne.drawRange,et=ne.attributes.position;let Oe=Ke.start*Be,ut=(Ke.start+Ke.count)*Be;Ae!==null&&(Oe=Math.max(Oe,Ae.start*Be),ut=Math.min(ut,(Ae.start+Ae.count)*Be)),Fe!==null?(Oe=Math.max(Oe,0),ut=Math.min(ut,Fe.count)):et!=null&&(Oe=Math.max(Oe,0),ut=Math.min(ut,et.count));const Ct=ut-Oe;if(Ct<0||Ct===1/0)return;Re.setup(j,Q,we,ne,Fe);let vt,l=ve;if(Fe!==null&&(vt=_e.get(Fe),l=fe,l.setIndex(vt)),j.isMesh)Q.wireframe===!0?(M.setLineWidth(Q.wireframeLinewidth*Rt()),l.setMode(Y.LINES)):l.setMode(Y.TRIANGLES);else if(j.isLine){let v=Q.linewidth;v===void 0&&(v=1),M.setLineWidth(v*Rt()),j.isLineSegments?l.setMode(Y.LINES):j.isLineLoop?l.setMode(Y.LINE_LOOP):l.setMode(Y.LINE_STRIP)}else j.isPoints?l.setMode(Y.POINTS):j.isSprite&&l.setMode(Y.TRIANGLES);if(j.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))l.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const v=j._multiDrawStarts,u=j._multiDrawCounts,d=j._multiDrawCount,O=Fe?_e.get(Fe).bytesPerElement:1,G=te.get(Q).currentProgram.getUniforms();for(let se=0;se<d;se++)G.setValue(Y,"_gl_DrawID",se),l.render(v[se]/O,u[se])}else if(j.isInstancedMesh)l.renderInstances(Oe,Ct,j.count);else if(ne.isInstancedBufferGeometry){const v=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,u=Math.min(ne.instanceCount,v);l.renderInstances(Oe,Ct,u)}else l.render(Oe,Ct)};function Rn(y,q,ne,Q){H!==null&&y.isNodeMaterial&&H.setObject(Q,y),ot===!0&&Ue.setState(y,ne,!1),y.transparent===!0&&y.side===Yn&&y.forceSinglePass===!1?(y.side=rn,y.needsUpdate=!0,Ai(y,q,Q),y.side=Si,y.needsUpdate=!0,Ai(y,q,Q),y.side=Yn):Ai(y,q,Q)}this.compile=function(y,q,ne=null){ne===null&&(ne=y),H!==null&&H.renderStart(y,q,ne),C=xe.get(ne),C.init(q),b.push(C),ne.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),y!==ne&&y.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),C.setupLights(),H!==null&&H.updateLights(C.state.lightsArray),rt=this.localClippingEnabled,ot=Ue.init(this.clippingPlanes,rt),ot===!0&&Ue.setGlobalState(this.clippingPlanes,q),H!==null&&Ge.render(C.state.shadowsArray,ne,q);const Q=new Set;return y.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let Ie=0;Ie<Ae.length;Ie++){const we=Ae[Ie];Rn(we,ne,q,j),Q.add(we)}else Rn(Ae,ne,q,j),Q.add(Ae)}),C=b.pop(),H!==null&&H.renderEnd(),Q},this.compileAsync=function(y,q,ne=null){const Q=this.compile(y,q,ne);return new Promise(j=>{function Ae(){if(Q.forEach(function(Ie){const Fe=te.get(Ie).currentProgram;(Fe===void 0||Fe.isReady())&&Q.delete(Ie)}),Q.size===0){j(y);return}setTimeout(Ae,10)}ft.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let qt=null;function nr(y){qt&&qt(y)}function ir(){Gn.stop()}function Cr(){Gn.start()}const Gn=new pc;Gn.setAnimationLoop(nr),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(y){qt=y,Ne.setAnimationLoop(y),y===null?Gn.stop():Gn.start()},Ne.addEventListener("sessionstart",ir),Ne.addEventListener("sessionend",Cr),this.render=function(y,q){if(q!==void 0&&q.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(y,q);const ne=Ne.enabled===!0&&Ne.isPresenting===!0,Q=D!==null&&(T===null||ne)&&D.begin(P,T);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(q),q=Ne.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,q,T),C=xe.get(y,b.length),C.init(q),C.state.textureUnits=ae.getTextureUnits(),b.push(C),Qe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),We.setFromProjectionMatrix(Qe,Nn,q.reversedDepth),rt=this.localClippingEnabled,ot=Ue.init(this.clippingPlanes,rt),U=Ee.get(y,z.length),U.init(),z.push(U),Ne.enabled===!0&&Ne.isPresenting===!0){const Ie=P.xr.getDepthSensingMesh();Ie!==null&&Pt(Ie,q,-1/0,P.sortObjects)}Pt(y,q,0,P.sortObjects),U.finish(),H!==null&&H.updateLights(C.state.lightsArray),P.sortObjects===!0&&U.sort(De,He),Et=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Et&&Ye.addToRenderList(U,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ot===!0&&Ue.beginShadows();const j=C.state.shadowsArray;if(Ge.render(j,y,q),ot===!0&&Ue.endShadows(),(Q&&D.hasRenderPass())===!1){const Ie=U.opaque,we=U.transmissive;if(C.setupLights(),q.isArrayCamera){const Fe=q.cameras;if(we.length>0)for(let Be=0,Ke=Fe.length;Be<Ke;Be++){const et=Fe[Be];rr(Ie,we,y,et)}Et&&Ye.render(y);for(let Be=0,Ke=Fe.length;Be<Ke;Be++){const et=Fe[Be];ei(U,y,et,et.viewport)}}else we.length>0&&rr(Ie,we,y,q),Et&&Ye.render(y),ei(U,y,q)}T!==null&&W===0&&(ae.updateMultisampleRenderTarget(T),ae.updateRenderTargetMipmap(T)),Q&&D.end(P),y.isScene===!0&&y.onAfterRender(P,y,q),Re.resetDefaultState(),V=-1,I=null,b.pop(),b.length>0?(C=b[b.length-1],ae.setTextureUnits(C.state.textureUnits),ot===!0&&Ue.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,z.pop(),z.length>0?U=z[z.length-1]:U=null,H!==null&&H.renderEnd()};function Pt(y,q,ne,Q){if(y.visible===!1)return;if(y.layers.test(q.layers)){if(y.isGroup)ne=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(q);else if(y.isLightProbeGrid)C.pushLightProbeGrid(y);else if(y.isLight)C.pushLight(y),y.castShadow&&C.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(We)){Q&&gt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Qe);const Ie=ce.update(y),we=y.material;we.visible&&U.push(y,Ie,we,ne,gt.z,null,q)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(We))){const Ie=ce.update(y),we=y.material;if(Q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),gt.copy(y.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),gt.copy(Ie.boundingSphere.center)),gt.applyMatrix4(y.matrixWorld).applyMatrix4(Qe)),Array.isArray(we)){const Fe=Ie.groups;for(let Be=0,Ke=Fe.length;Be<Ke;Be++){const et=Fe[Be],Oe=we[et.materialIndex];Oe&&Oe.visible&&U.push(y,Ie,Oe,ne,gt.z,et,q)}}else we.visible&&U.push(y,Ie,we,ne,gt.z,null,q)}}const Ae=y.children;for(let Ie=0,we=Ae.length;Ie<we;Ie++)Pt(Ae[Ie],q,ne,Q)}function ei(y,q,ne,Q){const{opaque:j,transmissive:Ae,transparent:Ie}=y;C.setupLightsView(ne),ot===!0&&Ue.setGlobalState(P.clippingPlanes,ne),Q&&M.viewport(ee.copy(Q)),j.length>0&&wi(j,q,ne),Ae.length>0&&wi(Ae,q,ne),Ie.length>0&&wi(Ie,q,ne),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function rr(y,q,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Q.id]===void 0){const Oe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Q.id]=new wn(1,1,{generateMipmaps:!0,type:Oe?Bn:fn,minFilter:_i,samples:Math.max(4,N.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Ae=C.state.transmissionRenderTarget[Q.id],Ie=Q.viewport||ee;Ae.setSize(Ie.z*P.transmissionResolutionScale,Ie.w*P.transmissionResolutionScale);const we=P.getRenderTarget(),Fe=P.getActiveCubeFace(),Be=P.getActiveMipmapLevel();P.setRenderTarget(Ae),P.getClearColor(je),Je=P.getClearAlpha(),Je<1&&P.setClearColor(16777215,.5),P.clear(),Et&&Ye.render(ne);const Ke=P.toneMapping;P.toneMapping=Fn;const et=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),C.setupLightsView(Q),ot===!0&&Ue.setGlobalState(P.clippingPlanes,Q),wi(y,ne,Q),ae.updateMultisampleRenderTarget(Ae),ae.updateRenderTargetMipmap(Ae),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ut=0,Ct=q.length;ut<Ct;ut++){const vt=q[ut],{object:l,geometry:v,material:u,group:d}=vt;if(u.side===Yn&&l.layers.test(Q.layers)){const O=u.side;u.side=rn,u.needsUpdate=!0,Lr(l,ne,Q,v,u,d),u.side=O,u.needsUpdate=!0,Oe=!0}}Oe===!0&&(ae.updateMultisampleRenderTarget(Ae),ae.updateRenderTargetMipmap(Ae))}P.setRenderTarget(we,Fe,Be),P.setClearColor(je,Je),et!==void 0&&(Q.viewport=et),P.toneMapping=Ke}function wi(y,q,ne){const Q=q.isScene===!0?q.overrideMaterial:null;for(let j=0,Ae=y.length;j<Ae;j++){const Ie=y[j],{object:we,geometry:Fe,group:Be}=Ie;let Ke=Ie.material;Ke.allowOverride===!0&&Q!==null&&(Ke=Q),we.layers.test(ne.layers)&&Lr(we,q,ne,Fe,Ke,Be)}}function Lr(y,q,ne,Q,j,Ae){H!==null&&j.isNodeMaterial&&H.setObject(y,j),y.onBeforeRender(P,q,ne,Q,j,Ae),y.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),j.onBeforeRender(P,q,ne,Q,y,Ae),j.transparent===!0&&j.side===Yn&&j.forceSinglePass===!1?(j.side=rn,j.needsUpdate=!0,P.renderBufferDirect(ne,q,Q,j,y,Ae),j.side=Si,j.needsUpdate=!0,P.renderBufferDirect(ne,q,Q,j,y,Ae),j.side=Yn):P.renderBufferDirect(ne,q,Q,j,y,Ae),y.onAfterRender(P,q,ne,Q,j,Ae)}function Ai(y,q,ne){q.isScene!==!0&&(q=yt);const Q=te.get(y),j=C.state.lights,Ae=C.state.shadowsArray,Ie=j.state.version,we=Se.getParameters(y,j.state,Ae,q,ne,C.state.lightProbeGridArray),Fe=Se.getProgramCacheKey(we);let Be=Q.programs;Q.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;const Ke=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Q.envMap=me.get(y.envMap||Q.environment,Ke),Q.envMapRotation=Q.environment!==null&&y.envMap===null?q.environmentRotation:y.envMapRotation,Be===void 0&&(y.addEventListener("dispose",nn),Be=new Map,Q.programs=Be);let et=Be.get(Fe);if(et!==void 0){if(Q.currentProgram===et&&Q.lightsStateVersion===Ie)return Dr(y,we),et}else we.uniforms=Se.getUniforms(y),H!==null&&y.isNodeMaterial&&H.build(y,ne,we),y.onBeforeCompile(we,P),et=Se.acquireProgram(we,Fe),Be.set(Fe,et),Q.uniforms=we.uniforms;const Oe=Q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Oe.clippingPlanes=Ue.uniform),Dr(y,we),Q.needsLights=Ds(y),Q.lightsStateVersion=Ie,Q.needsLights&&(Oe.ambientLightColor.value=j.state.ambient,Oe.lightProbe.value=j.state.probe,Oe.sunLights.value=j.state.sun,Oe.sunLightShadows.value=j.state.sunShadow,Oe.directionalLights.value=j.state.directional,Oe.directionalLightShadows.value=j.state.directionalShadow,Oe.spotLights.value=j.state.spot,Oe.spotLightShadows.value=j.state.spotShadow,Oe.rectAreaLights.value=j.state.rectArea,Oe.ltc_1.value=j.state.rectAreaLTC1,Oe.ltc_2.value=j.state.rectAreaLTC2,Oe.pointLights.value=j.state.point,Oe.pointLightShadows.value=j.state.pointShadow,Oe.hemisphereLights.value=j.state.hemi,Oe.sunShadowMatrix.value=j.state.sunShadowMatrix,Oe.sunShadowCascade.value=j.state.sunShadowCascade,Oe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Oe.spotLightMatrix.value=j.state.spotLightMatrix,Oe.spotLightMap.value=j.state.spotLightMap,Oe.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.lightProbeGrid=C.state.lightProbeGridArray.length>0,Q.currentProgram=et,Q.uniformsList=null,et}function Pr(y){if(y.uniformsList===null){const q=y.currentProgram.getUniforms();y.uniformsList=hs.seqWithValue(q.seq,y.uniforms)}return y.uniformsList}function Dr(y,q){const ne=te.get(y);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function Cs(y,q){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;w.setFromMatrixPosition(q.matrixWorld);for(let ne=0,Q=y.length;ne<Q;ne++){const j=y[ne];if(j.texture!==null&&j.boundingBox.containsPoint(w))return j}return null}function Ls(y,q,ne,Q,j){q.isScene!==!0&&(q=yt),ae.resetTextureUnits();const Ae=q.fog,Ie=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,we=T===null?P.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ct.workingColorSpace,Fe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Be=me.get(Q.envMap||Ie,Fe),Ke=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,et=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Oe=!!ne.morphAttributes.position,ut=!!ne.morphAttributes.normal,Ct=!!ne.morphAttributes.color;let vt=Fn;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(vt=P.toneMapping);const l=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,v=l!==void 0?l.length:0,u=te.get(Q),d=C.state.lights;if(ot===!0&&(rt===!0||y!==I)){const ge=y===I&&Q.id===V;Ue.setState(Q,y,ge)}let O=!1;Q.version===u.__version?(u.needsLights&&u.lightsStateVersion!==d.state.version||u.outputColorSpace!==we||j.isBatchedMesh&&u.batching===!1||!j.isBatchedMesh&&u.batching===!0||j.isBatchedMesh&&u.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&u.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&u.instancing===!1||!j.isInstancedMesh&&u.instancing===!0||j.isSkinnedMesh&&u.skinning===!1||!j.isSkinnedMesh&&u.skinning===!0||j.isInstancedMesh&&u.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&u.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&u.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&u.instancingMorph===!1&&j.morphTexture!==null||u.envMap!==Be||Q.fog===!0&&u.fog!==Ae||u.numClippingPlanes!==void 0&&(u.numClippingPlanes!==Ue.numPlanes||u.numIntersection!==Ue.numIntersection)||u.vertexAlphas!==Ke||u.vertexTangents!==et||u.morphTargets!==Oe||u.morphNormals!==ut||u.morphColors!==Ct||u.toneMapping!==vt||u.morphTargetsCount!==v||!!u.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(O=!0):(O=!0,u.__version=Q.version);let G=u.currentProgram;O===!0&&(G=Ai(Q,q,j),H&&Q.isNodeMaterial&&H.onUpdateProgram(Q,G,u));let se=!1,ie=!1,ue=!1;const le=G.getUniforms(),ye=u.uniforms;if(M.useProgram(G.program)&&(se=!0,ie=!0,ue=!0),Q.id!==V&&(V=Q.id,ie=!0),u.needsLights){const ge=Cs(C.state.lightProbeGridArray,j);u.lightProbeGrid!==ge&&(u.lightProbeGrid=ge,ie=!0)}if(se||I!==y){M.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),le.setValue(Y,"projectionMatrix",y.projectionMatrix),le.setValue(Y,"viewMatrix",y.matrixWorldInverse);const Le=le.map.cameraPosition;Le!==void 0&&Le.setValue(Y,ht.setFromMatrixPosition(y.matrixWorld)),N.logarithmicDepthBuffer&&le.setValue(Y,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&le.setValue(Y,"isOrthographic",y.isOrthographicCamera===!0),I!==y&&(I=y,ie=!0,ue=!0)}if(u.needsLights&&(d.state.sunShadowMap.length>0&&le.setValue(Y,"sunShadowMap",d.state.sunShadowMap,ae),d.state.directionalShadowMap.length>0&&le.setValue(Y,"directionalShadowMap",d.state.directionalShadowMap,ae),d.state.spotShadowMap.length>0&&le.setValue(Y,"spotShadowMap",d.state.spotShadowMap,ae),d.state.pointShadowMap.length>0&&le.setValue(Y,"pointShadowMap",d.state.pointShadowMap,ae)),j.isSkinnedMesh){le.setOptional(Y,j,"bindMatrix"),le.setOptional(Y,j,"bindMatrixInverse");const ge=j.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),le.setValue(Y,"boneTexture",ge.boneTexture,ae))}j.isBatchedMesh&&(le.setOptional(Y,j,"batchingTexture"),le.setValue(Y,"batchingTexture",j._matricesTexture,ae),le.setOptional(Y,j,"batchingIdTexture"),le.setValue(Y,"batchingIdTexture",j._indirectTexture,ae),le.setOptional(Y,j,"batchingColorTexture"),j._colorsTexture!==null&&le.setValue(Y,"batchingColorTexture",j._colorsTexture,ae));const Me=ne.morphAttributes;if((Me.position!==void 0||Me.normal!==void 0||Me.color!==void 0)&&$.update(j,ne,G),(ie||u.receiveShadow!==j.receiveShadow)&&(u.receiveShadow=j.receiveShadow,le.setValue(Y,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(ye.envMapIntensity.value=q.environmentIntensity),ye.dfgLUT!==void 0&&(ye.dfgLUT.value=o0()),ie){if(le.setValue(Y,"toneMappingExposure",P.toneMappingExposure),u.needsLights&&Ps(ye,ue),Ae&&Q.fog===!0&&ze.refreshFogUniforms(ye,Ae),ze.refreshMaterialUniforms(ye,Q,de,re,C.state.transmissionRenderTarget[y.id]),u.needsLights&&u.lightProbeGrid){const ge=u.lightProbeGrid;ye.probesSH.value=ge.texture,ye.probesMin.value.copy(ge.boundingBox.min),ye.probesMax.value.copy(ge.boundingBox.max),ye.probesResolution.value.copy(ge.resolution)}hs.upload(Y,Pr(u),ye,ae)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(hs.upload(Y,Pr(u),ye,ae),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&le.setValue(Y,"center",j.center),le.setValue(Y,"modelViewMatrix",j.modelViewMatrix),le.setValue(Y,"normalMatrix",j.normalMatrix),le.setValue(Y,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){const ge=Q.uniformsGroups;for(let Le=0,st=ge.length;Le<st;Le++){const Lt=ge[Le];he.update(Lt,G),he.bind(Lt,G)}}return G}function Ps(y,q){y.ambientLightColor.needsUpdate=q,y.lightProbe.needsUpdate=q,y.sunLights.needsUpdate=q,y.sunLightShadows.needsUpdate=q,y.directionalLights.needsUpdate=q,y.directionalLightShadows.needsUpdate=q,y.pointLights.needsUpdate=q,y.pointLightShadows.needsUpdate=q,y.spotLights.needsUpdate=q,y.spotLightShadows.needsUpdate=q,y.rectAreaLights.needsUpdate=q,y.hemisphereLights.needsUpdate=q}function Ds(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(y,q,ne){const Q=te.get(y);Q.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),te.get(y.texture).__webglTexture=q,te.get(y.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,q){const ne=te.get(y);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(y,q=0,ne=0){T=y,X=q,W=ne;let Q=null,j=!1,Ae=!1;if(y){const we=te.get(y);if(we.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(Y.FRAMEBUFFER,we.__webglFramebuffer),ee.copy(y.viewport),pe.copy(y.scissor),Te=y.scissorTest,M.viewport(ee),M.scissor(pe),M.setScissorTest(Te),V=-1;return}else if(we.__webglFramebuffer===void 0)ae.setupRenderTarget(y);else if(we.__hasExternalTextures)ae.rebindTextures(y,te.get(y.texture).__webglTexture,te.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ke=y.depthTexture;if(we.__boundDepthTexture!==Ke){if(Ke!==null&&te.has(Ke)&&(y.width!==Ke.image.width||y.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(y)}}const Fe=y.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ae=!0);const Be=te.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[q])?Q=Be[q][ne]:Q=Be[q],j=!0):y.samples>0&&ae.useMultisampledRTT(y)===!1?Q=te.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?Q=Be[ne]:Q=Be,ee.copy(y.viewport),pe.copy(y.scissor),Te=y.scissorTest}else ee.copy(Pe).multiplyScalar(de).floor(),pe.copy($e).multiplyScalar(de).floor(),Te=At;if(ne!==0&&(Q=K),M.bindFramebuffer(Y.FRAMEBUFFER,Q)&&M.drawBuffers(y,Q),M.viewport(ee),M.scissor(pe),M.setScissorTest(Te),j){const we=te.get(y.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,we.__webglTexture,ne)}else if(Ae){const we=q;for(let Fe=0;Fe<y.textures.length;Fe++){const Be=te.get(y.textures[Fe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,ne,we)}}else if(y!==null&&ne!==0){const we=te.get(y.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,we.__webglTexture,ne)}V=-1};function Ir(y){const q=te.get(y);return(q.__readFormat!==y.format||q.__readType!==y.type)&&(q.__readFormat=y.format,q.__readType=y.type,q.__formatReadable=N.textureFormatReadable(y.format),q.__typeReadable=N.textureTypeReadable(y.type)),q}this.readRenderTargetPixels=function(y,q,ne,Q,j,Ae,Ie,we=0){if(!(y&&y.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){M.bindFramebuffer(Y.FRAMEBUFFER,Fe);try{const Be=y.textures[we],Ke=Be.format,et=Be.type;y.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+we);const Oe=Ir(Be);if(Oe.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=y.width-Q&&ne>=0&&ne<=y.height-j&&Y.readPixels(q,ne,Q,j,be.convert(Ke),be.convert(et),Ae)}finally{const Be=T!==null?te.get(T).__webglFramebuffer:null;M.bindFramebuffer(Y.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,q,ne,Q,j,Ae,Ie,we=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe)if(q>=0&&q<=y.width-Q&&ne>=0&&ne<=y.height-j){M.bindFramebuffer(Y.FRAMEBUFFER,Fe);const Be=y.textures[we],Ke=Be.format,et=Be.type;y.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+we);const Oe=Ir(Be);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ut),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ae.byteLength,Y.STREAM_READ),Y.readPixels(q,ne,Q,j,be.convert(Ke),be.convert(et),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const Ct=T!==null?te.get(T).__webglFramebuffer:null;M.bindFramebuffer(Y.FRAMEBUFFER,Ct);const vt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await lf(Y,vt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ut),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ae),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(ut),Y.deleteSync(vt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,q=null,ne=0){const Q=Math.pow(2,-ne),j=Math.floor(y.image.width*Q),Ae=Math.floor(y.image.height*Q),Ie=q!==null?q.x:0,we=q!==null?q.y:0;ae.setTexture2D(y,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ne,0,0,Ie,we,j,Ae),M.unbindTexture()},this.copyTextureToTexture=function(y,q,ne=null,Q=null,j=0,Ae=0){let Ie,we,Fe,Be,Ke,et,Oe,ut,Ct;const vt=y.isCompressedTexture?y.mipmaps[Ae]:y.image;if(ne!==null)Ie=ne.max.x-ne.min.x,we=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,Be=ne.min.x,Ke=ne.min.y,et=ne.isBox3?ne.min.z:0;else{const ye=Math.pow(2,-j);Ie=Math.floor(vt.width*ye),we=Math.floor(vt.height*ye),y.isDataArrayTexture?Fe=vt.depth:y.isData3DTexture?Fe=Math.floor(vt.depth*ye):Fe=1,Be=0,Ke=0,et=0}Q!==null?(Oe=Q.x,ut=Q.y,Ct=Q.z):(Oe=0,ut=0,Ct=0);const l=be.convert(q.format),v=be.convert(q.type);let u;q.isData3DTexture?(ae.setTexture3D(q,0),u=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ae.setTexture2DArray(q,0),u=Y.TEXTURE_2D_ARRAY):(ae.setTexture2D(q,0),u=Y.TEXTURE_2D),M.activeTexture(Y.TEXTURE0),M.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),M.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),M.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);const d=M.getParameter(Y.UNPACK_ROW_LENGTH),O=M.getParameter(Y.UNPACK_IMAGE_HEIGHT),G=M.getParameter(Y.UNPACK_SKIP_PIXELS),se=M.getParameter(Y.UNPACK_SKIP_ROWS),ie=M.getParameter(Y.UNPACK_SKIP_IMAGES);M.pixelStorei(Y.UNPACK_ROW_LENGTH,vt.width),M.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,vt.height),M.pixelStorei(Y.UNPACK_SKIP_PIXELS,Be),M.pixelStorei(Y.UNPACK_SKIP_ROWS,Ke),M.pixelStorei(Y.UNPACK_SKIP_IMAGES,et);const ue=y.isDataArrayTexture||y.isData3DTexture,le=q.isDataArrayTexture||q.isData3DTexture;if(y.isDepthTexture){const ye=te.get(y),Me=te.get(q),ge=te.get(ye.__renderTarget),Le=te.get(Me.__renderTarget);M.bindFramebuffer(Y.READ_FRAMEBUFFER,ge.__webglFramebuffer),M.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let st=0;st<Fe;st++)ue&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(y).__webglTexture,j,et+st),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(q).__webglTexture,Ae,Ct+st)),Y.blitFramebuffer(Be,Ke,Ie,we,Oe,ut,Ie,we,Y.DEPTH_BUFFER_BIT,Y.NEAREST);M.bindFramebuffer(Y.READ_FRAMEBUFFER,null),M.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(j!==0||y.isRenderTargetTexture||te.has(y)){const ye=te.get(y),Me=te.get(q);M.bindFramebuffer(Y.READ_FRAMEBUFFER,A),M.bindFramebuffer(Y.DRAW_FRAMEBUFFER,F);for(let ge=0;ge<Fe;ge++)ue?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ye.__webglTexture,j,et+ge):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ye.__webglTexture,j),le?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Me.__webglTexture,Ae,Ct+ge):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Me.__webglTexture,Ae),j!==0?Y.blitFramebuffer(Be,Ke,Ie,we,Oe,ut,Ie,we,Y.COLOR_BUFFER_BIT,Y.NEAREST):le?Y.copyTexSubImage3D(u,Ae,Oe,ut,Ct+ge,Be,Ke,Ie,we):Y.copyTexSubImage2D(u,Ae,Oe,ut,Be,Ke,Ie,we);M.bindFramebuffer(Y.READ_FRAMEBUFFER,null),M.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else le?y.isDataTexture||y.isData3DTexture?Y.texSubImage3D(u,Ae,Oe,ut,Ct,Ie,we,Fe,l,v,vt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(u,Ae,Oe,ut,Ct,Ie,we,Fe,l,vt.data):Y.texSubImage3D(u,Ae,Oe,ut,Ct,Ie,we,Fe,l,v,vt):y.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ae,Oe,ut,Ie,we,l,v,vt.data):y.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ae,Oe,ut,vt.width,vt.height,l,vt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ae,Oe,ut,Ie,we,l,v,vt);M.pixelStorei(Y.UNPACK_ROW_LENGTH,d),M.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,O),M.pixelStorei(Y.UNPACK_SKIP_PIXELS,G),M.pixelStorei(Y.UNPACK_SKIP_ROWS,se),M.pixelStorei(Y.UNPACK_SKIP_IMAGES,ie),Ae===0&&q.generateMipmaps&&Y.generateMipmap(u),M.unbindTexture()},this.initRenderTarget=function(y){te.get(y).__webglFramebuffer===void 0&&ae.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ae.setTextureCube(y,0):y.isData3DTexture?ae.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ae.setTexture2DArray(y,0):ae.setTexture2D(y,0),M.unbindTexture()},this.resetState=function(){X=0,W=0,T=null,M.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}class sn{constructor(){this.m=new Map}key(e,t,i){return(e+512)*1048576+(t+512)*1024+(i+512)}set(e,t,i,r){return r==null?this.m.delete(this.key(e,t,i)):this.m.set(this.key(e,t,i),r),this}get(e,t,i){return this.m.get(this.key(e,t,i))}has(e,t,i){return this.m.has(this.key(e,t,i))}box(e,t,i,r,s,a,o){for(let f=e;f<=r;f++)for(let c=t;c<=s;c++)for(let x=i;x<=a;x++)this.set(f,c,x,typeof o=="function"?o(f,c,x):o);return this}ball(e,t,i,r,s,a,o,f=0,c=1){const x=yn(c);for(let m=Math.floor(e-r);m<=Math.ceil(e+r);m++)for(let h=Math.floor(t-s);h<=Math.ceil(t+s);h++)for(let p=Math.floor(i-a);p<=Math.ceil(i+a);p++)((m-e)/r)**2+((h-t)/s)**2+((p-i)/a)**2<=1-f*x()&&this.set(m,h,p,typeof o=="function"?o(m,h,p):o);return this}each(e){for(const[t,i]of this.m){const r=Math.floor(t/1048576)-512,s=Math.floor(t%1048576/1024)-512,a=t%1024-512;e(r,s,a,i)}}}function yn(n=1){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function c0(n,e,t){let i=n*374761393+e*668265263+t*1442695041|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}const f0=[{d:[1,0,0],c:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],u:[0,1,0],v:[0,0,1],shade:.86},{d:[-1,0,0],c:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],u:[0,1,0],v:[0,0,-1],shade:.8},{d:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],u:[1,0,0],v:[0,0,-1],shade:1},{d:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],u:[1,0,0],v:[0,0,1],shade:.55},{d:[0,0,1],c:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]],u:[0,1,0],v:[-1,0,0],shade:.92},{d:[0,0,-1],c:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],u:[0,1,0],v:[1,0,0],shade:.75}],is=new Ve;function Mt(n,{size:e=.1,origin:t=[0,0,0],jitter:i=.05,ao:r=.22,bottom:s=!0}={}){const a=[],o=[],f=[],c=[],[x,m,h]=t,p=(E,_,g)=>n.has(E,_,g);n.each((E,_,g,R)=>{is.set(R);const k=1+(c0(E,_,g)-.5)*2*i;for(const w of f0){const[U,C,z]=w.d;if(p(E+U,_+C,g+z)||!s&&C===-1)continue;const b=a.length/3,D=[];for(const P of w.c){const B=P[0]?1:-1,H=P[1]?1:-1,K=P[2]?1:-1,A=E+U,F=_+C,X=g+z;let W,T,V;U?(W=p(A,_+H,g),T=p(A,_,g+K),V=p(A,_+H,g+K)):C?(W=p(E+B,F,g),T=p(E,F,g+K),V=p(E+B,F,g+K)):(W=p(E+B,_,X),T=p(E,_+H,X),V=p(E+B,_+H,X));const I=W&&T?3:(W?1:0)+(T?1:0)+(V?1:0);D.push(1-I*r/1*.5),a.push((E+P[0]-x)*e,(_+P[1]-m)*e,(g+P[2]-h)*e),o.push(U,C,z);const ee=w.shade*k*D[D.length-1];f.push(is.r*ee,is.g*ee,is.b*ee)}D[0]+D[2]<D[1]+D[3]?c.push(b,b+1,b+2,b,b+2,b+3):c.push(b+1,b+2,b+3,b+1,b+3,b)}});const S=new dn;return S.setAttribute("position",new Nt(a,3)),S.setAttribute("normal",new Nt(o,3)),S.setAttribute("color",new Nt(f,3)),S.setIndex(c),S.computeBoundingSphere(),S}const en=new us({vertexColors:!0,roughness:.82,metalness:0});function d0(n,e){const t=new Tt(Mt(n,e),(e==null?void 0:e.material)||en);return t.castShadow=(e==null?void 0:e.castShadow)??!0,t.receiveShadow=(e==null?void 0:e.receiveShadow)??!0,t}const L={grass3:8374615,grass4:5151290,stone1:9277336,stone2:7830149,stone3:10724781,stoneD:6119273,bark:7030320,barkD:5584420,wood:11039807,woodD:8804654,woodL:13144152,leaf1:4168250,leaf2:5419075,leaf3:3112755,leafA1:14715434,leafA2:15905850,leafA3:13127722,pine1:3042890,pine2:3834967,skin:15777944,skinD:14263164,robin:4164146,robinD:3107878,robinL:5678656,pants:5916210,boot:4074526,leather:9067058,blue:3102120,blueD:2244480,gold:15909952,steel:12830930,steelD:9080988,mail:10133674,red:13777712,white:15986662,black:2500140,teal:3112838,fur:9071178,furD:6178352,darkSteel:4869720,cloak:3811882,flowerY:16767050,flowerR:15223386,flowerW:16777215,flowerB:8031487,canvas:15260864,canvasR:13125690};function St(n,e,t=.1,i={}){const r=new sn;return n(r),d0(r,{size:t,origin:e,...i})}function fi(n){const e=new gn,t=new gn;e.add(t);const i={},r=a=>St(o=>{o.box(0,0,0,1,3,1,n.pants),o.box(0,0,0,1,0,1,n.boot),o.box(0,1,0,1,1,1,n.boot),o.set(0,0,2,n.boot),o.set(1,0,2,n.boot)},[1,4,1]);i.legL=r(),i.legL.position.set(-.1,.4,0),i.legR=r(),i.legR.position.set(.1,.4,0),i.body=St(a=>n.body(a),[3,0,2]),i.body.position.set(0,.4,0),i.head=St(a=>n.head(a),[3,0,3]),i.head.position.set(0,.5,0),i.body.add(i.head);const s=a=>St(o=>n.arm(o,a),[1,5,1]);return i.armL=s(-1),i.armL.position.set(-.4,.5,0),i.armR=s(1),i.armR.position.set(.4,.5,0),i.body.add(i.armL,i.armR),t.add(i.legL,i.legR,i.body),n.extra&&n.extra(i,t),e.userData.parts=i,e.userData.rig=t,e}function wr(n,e,{beard:t=null,eyes:i=L.black}={}){n.box(0,0,0,5,5,5,e),n.set(1,2,5,i),n.set(4,2,5,i),n.set(1,3,5,L.white),n.set(4,3,5,L.white),t&&(n.box(1,0,5,4,0,5,t),n.set(1,1,5,t),n.set(4,1,5,t))}function u0(){return fi({pants:L.pants,boot:L.boot,body:n=>{n.box(0,0,0,5,4,3,L.robin),n.box(0,0,0,5,0,3,L.robinD),n.box(0,1,0,5,1,3,L.leather),n.set(2,1,4,L.gold),n.set(3,1,4,L.gold),n.box(1,3,3,4,4,3,L.robinL),n.set(2,3,4,L.leather),n.set(3,2,4,L.leather),n.box(3,1,-1,4,5,-1,L.leather),n.set(3,6,-1,L.red),n.set(4,6,-1,L.white),n.set(4,7,-1,L.red)},head:n=>{wr(n,L.skin,{beard:9067050}),n.box(-1,3,-1,6,6,5,L.robin),n.box(0,3,5,5,5,5,null),n.box(1,4,5,4,4,5,null),n.box(0,5,6,5,5,6,L.robinD),n.box(-1,0,-1,6,2,-1,L.robin),n.box(-1,0,0,-1,2,4,L.robin),n.box(6,0,0,6,2,4,L.robin),n.box(1,7,0,4,7,3,L.robin),n.box(2,8,-1,3,8,1,L.robin),n.set(2,9,-2,L.robinD),n.set(6,6,2,L.red),n.set(7,7,1,L.red),n.set(7,8,0,L.red),n.set(8,9,0,15755856)},arm:(n,e)=>{n.box(0,0,0,1,4,1,L.robin),n.box(0,0,0,1,1,1,L.leather),n.box(0,-1,0,1,-1,1,L.skin)},extra:n=>{const e=St(t=>{for(let i=-7;i<=7;i++){const r=Math.round(2.2-i*i/18);t.set(0,i,r,Math.abs(i)<2?L.leather:L.woodD)}for(let i=-6;i<=6;i++)t.set(0,i,-1,15658734)},[0,0,0],.1,{castShadow:!0});e.position.set(0,-.5,.15),e.rotation.y=Math.PI/2,n.armL.add(e),n.bow=e}})}function yo({tabard:n=L.blue,tabardD:e=L.blueD,helm:t="kettle",armArmor:i=L.mail,beard:r=6965802}={}){return{pants:3817042,boot:3024416,body:s=>{s.box(0,0,0,5,4,3,L.mail),s.box(1,0,4,4,4,4,n),s.box(1,0,-1,4,4,-1,n),s.box(1,0,4,4,0,4,e),s.set(2,2,5,L.gold),s.set(3,2,5,L.gold),s.set(2,3,5,L.gold),s.set(3,3,5,L.gold),s.box(0,1,0,5,1,3,L.leather)},head:s=>{wr(s,L.skinD,{beard:r}),t==="kettle"?(s.box(0,4,0,5,6,5,L.steel),s.box(-1,4,-1,6,4,6,L.steelD),s.box(1,7,1,4,7,4,L.steel),s.box(1,3,5,4,3,5,L.skinD)):t==="hood"?(s.box(-1,3,-1,6,6,5,e),s.box(0,3,5,5,5,5,null),s.box(1,4,5,4,4,5,null),s.box(0,5,6,5,5,6,e),s.box(1,6,1,4,7,4,L.steelD)):t==="great"&&(s.box(-1,-1,-1,6,6,6,L.steel),s.box(0,3,6,5,3,6,L.black),s.box(2,0,6,3,2,6,L.steelD),s.box(2,7,0,3,8,5,L.red),s.box(2,9,1,3,9,4,L.red),s.set(2,8,-1,L.red))},arm:s=>{s.box(0,0,0,1,4,1,i),s.box(-1,3,-1,2,4,2,L.steelD),s.box(0,-1,0,1,-1,1,L.leather)}}}function h0(){const n=yo({});return n.extra=e=>{const t=St(i=>{i.box(0,-6,0,0,14,0,L.wood),i.box(0,15,0,0,18,0,L.steel),i.set(-1,15,0,L.steel),i.set(1,15,0,L.steel),i.set(0,12,1,L.red),i.set(0,11,1,L.red),i.set(0,11,2,L.gold)},[0,0,0]);t.position.set(.05,-.45,.12),e.armR.add(t),e.weapon=t},fi(n)}function p0(){const n=yo({tabard:L.teal,tabardD:2318182,helm:"hood",beard:null});return n.extra=e=>{const t=St(i=>{i.box(0,0,-3,0,0,4,L.woodD);for(let r=-4;r<=4;r++)i.set(r,0,4-Math.round(Math.abs(r)*.4),L.steelD);i.set(0,1,3,L.steel),i.set(0,-1,-1,L.woodD),i.set(0,-2,-1,L.woodD)},[0,0,0]);t.position.set(.05,-.5,.15),e.armR.add(t),e.weapon=t},fi(n)}function m0(){const n=yo({helm:"great",armArmor:L.steel,tabard:L.blue}),e=n.body;n.body=i=>{e(i),i.box(0,2,0,5,4,3,L.steel),i.box(1,2,4,4,4,4,L.blue)},n.extra=(i,r)=>{const s=St(o=>{for(let f=0;f<10;f++){const c=f<3?Math.ceil(f*1.5):4;for(let x=-c;x<=c;x++)o.set(x,f,0,Math.abs(x)===c||f===9?L.steelD:L.blue)}for(let f=3;f<8;f++)o.set(0,f,1,L.gold);for(let f=-2;f<=2;f++)o.set(f,6,1,L.gold)},[0,0,0]);s.position.set(-.05,-.55,.22),i.armL.add(s),i.shield=s;const a=St(o=>{o.box(0,0,0,0,2,0,L.leather),o.box(-1,3,0,1,3,0,L.gold),o.box(0,4,0,0,11,0,L.steel)},[0,0,0]);a.position.set(.05,-.45,.1),a.rotation.x=1.2,i.armR.add(a),i.weapon=a};const t=fi(n);return t.userData.rig.scale.setScalar(1.15),t}function g0(){const n={pants:L.darkSteel,boot:L.black,body:t=>{t.box(0,0,0,5,4,3,L.darkSteel),t.box(0,3,-1,5,4,4,5913124),t.box(-1,0,-1,6,4,-1,5913124),t.box(0,1,0,5,1,3,L.black),t.set(2,1,4,L.red),t.set(3,1,4,L.red)},head:t=>{t.box(-1,-1,-1,6,6,6,L.darkSteel),t.box(0,3,6,5,3,6,16733491),t.box(-1,5,-1,6,7,6,5913124),t.box(1,8,0,4,8,5,5913124),t.box(2,9,1,3,9,3,3810324),t.set(-1,7,5,3810324),t.set(6,7,5,3810324)},arm:t=>{t.box(0,0,0,1,4,1,L.darkSteel),t.box(-1,3,-1,2,5,2,L.black),t.box(0,-1,0,1,-1,1,L.black)},extra:(t,i)=>{const r=St(a=>{a.box(0,0,0,0,2,0,L.black),a.box(-2,3,0,2,3,0,L.red),a.box(0,4,0,0,15,0,14212584),a.box(0,16,0,0,16,0,16777215)},[0,0,0]);r.position.set(.05,-.45,.1),r.rotation.x=1.2,t.armR.add(r),t.weapon=r;const s=St(a=>{for(let o=0;o<9;o++)for(let f=-3;f<=3+(o>4?1:0);f++)a.set(f,-o,0,o%3===2&&f%2?3809312:L.cloak)},[0,0,0]);s.position.set(0,.45,-.24),t.body.add(s),t.cape=s}},e=fi(n);return e.userData.rig.scale.setScalar(1.7),e}function bc(){const n=new gn,e=new gn;n.add(e);const t={};t.body=St(r=>{r.box(-2,0,-4,2,3,3,L.fur),r.box(-2,3,-4,2,3,3,L.furD),r.box(-2,1,3,2,2,3,L.red)},[0,0,0]),t.body.position.set(0,.35,0),t.head=St(r=>{r.box(-2,0,0,2,3,3,L.fur),r.box(-1,0,4,1,1,6,L.fur),r.set(0,1,7,L.black),r.set(-1,2,4,L.black),r.set(1,2,4,L.black),r.set(-2,4,1,L.furD),r.set(2,4,1,L.furD),r.set(-2,3,0,L.furD),r.set(2,3,0,L.furD)},[0,0,0]),t.head.position.set(0,.2,.35),t.body.add(t.head),t.tail=St(r=>{r.box(0,0,0,0,0,-3,L.furD),r.set(0,1,-3,L.furD)},[0,0,0]),t.tail.position.set(0,.3,-.4),t.body.add(t.tail);const i=()=>St(r=>{r.box(0,0,0,0,3,0,L.furD)},[0,4,0]);return t.legL=i(),t.legL.position.set(-.15,.4,.25),t.legR=i(),t.legR.position.set(.15,.4,.25),t.legL2=i(),t.legL2.position.set(-.15,.4,-.3),t.legR2=i(),t.legR2.position.set(.15,.4,-.3),e.add(t.body,t.legL,t.legR,t.legL2,t.legR2),n.userData.parts=t,n.userData.rig=e,n}function Cl(){return fi({pants:6969928,boot:L.boot,body:n=>{n.box(0,0,0,5,4,3,13150328),n.box(0,1,0,5,1,3,L.leather)},head:n=>{wr(n,L.skin),n.box(0,5,0,5,6,5,9067050),n.box(0,2,0,0,5,3,9067050),n.box(5,2,0,5,5,3,9067050)},arm:n=>{n.box(0,0,0,1,4,1,13150328),n.box(0,-1,0,1,-1,1,L.skin)}})}function Ll(){const n=new sn;return n.box(0,0,0,0,0,7,L.woodL),n.set(0,0,8,L.steel),n.set(0,0,9,L.steel),n.set(0,1,0,L.white),n.set(0,-1,0,L.white),n.set(1,0,0,L.red),n.set(-1,0,0,L.red),Mt(n,{size:.08,origin:[.5,.5,5],ao:0})}function x0(){const n=new sn;return n.box(0,0,0,0,0,4,L.woodD),n.set(0,0,5,L.steelD),n.set(0,1,0,L.teal),n.set(1,0,0,L.teal),Mt(n,{size:.09,origin:[.5,.5,3],ao:0})}function _0(){const n=new sn;return n.box(-1,-2,0,1,2,0,L.gold),n.box(-2,-1,0,2,1,0,L.gold),n.set(0,0,1,16771216),Mt(n,{size:.07,origin:[.5,.5,.5],ao:0})}function v0(){const n=new sn;return[".XX.XX.","XXXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."].forEach((t,i)=>[...t].forEach((r,s)=>{r==="X"&&(n.set(s,5-i,0,L.red),n.set(s,5-i,1,L.red))})),n.set(1,4,2,16747146),Mt(n,{size:.06,origin:[3.5,2.5,1],ao:0})}function M0(n,e,t=null){const i=yn(e),r=new sn,s=.2,a=t==null?void 0:t.snow,o=(t==null?void 0:t.pine)||[L.pine1,L.pine2];if(n==="pine"){r.box(-1,0,-1,0,6,0,L.bark);let f=3;for(let c=0;c<5;c++){const x=5-c;for(let m=0;m<3;m++){const h=x-m*.9;for(let p=-Math.ceil(h);p<=h;p++)for(let S=-Math.ceil(h);S<=h;S++)p*p+S*S<=h*h+.5&&r.set(p,f+m,S,a&&m===2?16777215:(p+S+f+m)%3===0?o[1]:o[0])}f+=2}r.set(0,f+1,0,a?16777215:o[1]),r.set(-1,f,0,o[1])}else{const f=t?t.leaves[n==="autumn"?1:0]:n==="autumn"?[L.leafA1,L.leafA2,L.leafA3]:[L.leaf1,L.leaf2,L.leaf3],c=5+Math.floor(i()*3);if(r.box(-1,0,-1,0,c,0,L.bark),r.set(-2,0,0,L.barkD),r.set(1,0,-1,L.barkD),r.set(0,0,1,L.barkD),r.box(1,c-2,0,2,c-1,0,L.bark),a&&n==="autumn")for(let x=0;x<6;x++){const m=i()*6.28;let h=0,p=0,S=c;for(let E=0;E<5;E++)h+=Math.cos(m)*.9,p+=Math.sin(m)*.9,S+=.7,r.set(Math.round(h),Math.round(S),Math.round(p),L.barkD),r.set(Math.round(h),Math.round(S)+1,Math.round(p),16777215)}else{const x=4+Math.floor(i()*3);for(let m=0;m<x;m++){const h=(i()-.5)*5,p=(i()-.5)*5,S=c+2+i()*3,E=2.6+i()*1.8;r.ball(h,S,p,E,E*.85,E,(_,g,R)=>{const k=(Math.sin(_*1.7+R*2.3+g)+1)/2;return g>S+E*.3?f[1]:k>.7?f[2]:f[0]},.25,e+m)}}}return Mt(r,{size:s,origin:[0,0,0],jitter:.07})}function Pl(n,e=!0,t=null){const i=yn(n),r=new sn,s=t?t.leaves[0]:[L.leaf1,L.leaf2,L.leaf3],a=t!=null&&t.snow?16777215:s[1],o=t!=null&&t.snow?3829336:(t==null?void 0:t.id)==="autumn"?9071146:s[2];for(let f=0;f<4;f++)r.ball((i()-.5)*4,2+i(),(i()-.5)*4,2.6,2.2,2.6,(c,x)=>x>3?a:o,.2,n+f);if(e)for(let f=0;f<6;f++){const c=i()*6.28;r.set(Math.round(Math.cos(c)*3),2+Math.round(i()*2),Math.round(Math.sin(c)*3),L.red)}return Mt(r,{size:.16,origin:[0,0,0],jitter:.08})}function S0(n,e=!1,t=!1){const i=yn(n),r=new sn,s=e?4:2.5;return r.ball(0,s*.6,0,s*1.1,s*.8,s,(a,o)=>o>s?t?16777215:i()<.3?L.leaf3:L.stone3:i()<.5?L.stone1:L.stone2,.25,n),r.box(-20,-5,-20,20,-1,20,null),Mt(r,{size:.15,origin:[0,0,0],jitter:.06})}function b0(n){const e=new sn;for(let t=-8;t<=8;t++)for(let i=0;i<4;i++)for(let r=-2;r<=1;r++)(i===0||i===3)&&(r===-2||r===1)||e.set(t,i,r,Math.abs(t)===8?L.woodL:(t+i)%4===0?L.barkD:L.bark);return e.set(-3,4,0,L.leaf3),e.set(-2,4,0,L.leaf2),e.set(4,4,-1,L.leaf3),e.set(2,4,0,L.white),e.set(2,5,0,L.red),Mt(e,{size:.15,origin:[0,0,0]})}function y0(n,e){const t=yn(e),i=new sn;if(n==="flowers")for(let r=0;r<6;r++){const s=Math.round((t()-.5)*6),a=Math.round((t()-.5)*6),o=[L.flowerY,L.flowerR,L.flowerW,L.flowerB][Math.floor(t()*4)];i.set(s,0,a,L.leaf3),i.set(s,1,a,o)}else if(n==="tuft")for(let r=0;r<5;r++){const s=Math.round((t()-.5)*3),a=Math.round((t()-.5)*3),o=1+Math.floor(t()*3);i.box(s,0,a,s,o-1,a,t()<.5?L.grass4:L.grass3)}else if(n==="mushroom")i.box(0,0,0,0,1,0,L.white),i.box(-1,2,-1,1,2,1,L.red),i.set(0,3,0,L.red),i.set(-1,2,1,L.white);else if(n==="wheat")for(let r=0;r<9;r++){const s=Math.round((t()-.5)*5),a=Math.round((t()-.5)*5);i.box(s,0,a,s,2,a,13152330),i.set(s,3,a,15255642)}else if(n==="leafpile")for(let r=0;r<14;r++){const s=Math.round((t()-.5)*6),a=Math.round((t()-.5)*6);i.set(s,0,a,[L.leafA1,L.leafA2,L.leafA3][r%3]),r%4===0&&i.set(s,1,a,L.leafA2)}else if(n==="snowpile")i.ball(0,0,0,3,1.5,2.5,16777215,.3,e),i.box(-5,-3,-5,5,-1,5,null);else if(n==="icicle")for(let r=0;r<4;r++){const s=Math.round((t()-.5)*4),a=Math.round((t()-.5)*4),o=2+Math.floor(t()*3);i.box(s,0,a,s,o,a,r%2?12577023:14677247)}else if(n==="pebbles")for(let r=0;r<5;r++)i.set(Math.round((t()-.5)*6),0,Math.round((t()-.5)*6),t()<.5?L.stone2:L.stone3);return Mt(i,{size:.1,origin:[0,0,0],ao:.1,bottom:!1})}function Kt(n,e=1){const t=new sn;let i=.125;if(n==="crate"){t.box(0,0,0,5,5,5,L.wood);for(let r=0;r<=5;r++)t.set(r,r,0,L.woodD),t.set(r,r,5,L.woodD);return t.box(0,0,0,0,5,0,L.woodD),t.box(5,0,0,5,5,0,L.woodD),t.box(0,0,5,0,5,5,L.woodD),t.box(5,0,5,5,5,5,L.woodD),t.box(0,5,0,5,5,5,L.woodL),Mt(t,{size:.16,origin:[3,0,3]})}if(n==="barrel"){for(let r=0;r<8;r++){const s=2.6+(r>1&&r<6?.5:0);for(let a=-3;a<=3;a++)for(let o=-3;o<=3;o++)a*a+o*o<=s*s&&t.set(a,r,o,r===1||r===6?L.steelD:(a+o)%2?L.wood:L.woodD)}return t.box(-2,8,-2,2,8,2,null),Mt(t,{size:.12,origin:[0,0,0]})}if(n==="tent"){for(let r=0;r<12;r++){const s=11-r;for(let a=-s;a<=s;a++)for(let o=-8;o<=8;o++)(Math.abs(a)===s||r===0&&!1)&&t.set(a,r,o,(o+100)%4<2?L.canvas:L.canvasR)}for(let r=0;r<8;r++){const s=11-r;for(let a=-s+1;a<s;a++)t.set(a,r,8,a>-3&&a<3&&r<6?2760728:L.canvas)}return t.box(0,12,0,0,15,0,L.woodD),t.box(1,14,0,3,15,0,L.blue),Mt(t,{size:.12,origin:[0,0,0]})}if(n==="wagon"){t.box(-6,4,-12,6,4,12,L.wood),t.box(-6,5,-12,-6,8,12,L.woodD),t.box(6,5,-12,6,8,12,L.woodD),t.box(-6,5,-12,6,8,-12,L.woodD),t.box(-6,5,12,6,8,12,L.woodD);for(const[r,s]of[[-7,-8],[7,-8],[-7,8],[7,8]])for(let a=0;a<16;a++){const o=a/16*Math.PI*2;t.set(r,Math.round(4+Math.sin(o)*3.5),Math.round(s+Math.cos(o)*3.5),L.woodD)}return t.box(-4,5,-8,4,9,-2,L.wood),t.box(-4,9,-8,4,9,-2,L.gold),t.box(-1,7,-1,1,8,-1,L.gold),t.box(-2,5,2,2,8,9,14205080),t.box(-1,9,4,1,9,6,14205080),t.box(-1,4,13,1,4,18,L.woodD),Mt(t,{size:.12,origin:[0,0,0]})}if(n==="campfire"){for(let r=0;r<10;r++){const s=r/10*Math.PI*2;t.box(Math.round(Math.cos(s)*4),0,Math.round(Math.sin(s)*4),Math.round(Math.cos(s)*4),1,Math.round(Math.sin(s)*4),r%2?L.stone1:L.stone2)}return t.box(-3,0,0,3,0,0,L.barkD),t.box(0,1,-3,0,1,3,L.bark),Mt(t,{size:.12,origin:[0,0,0]})}if(n==="chest")return t.box(-4,0,-3,4,4,3,L.woodD),t.box(-4,5,-3,4,6,3,L.wood),t.box(-3,7,-3,3,7,3,L.wood),t.box(-4,0,-3,-4,7,3,L.gold),t.box(4,0,-3,4,7,3,L.gold),t.box(-1,3,4,1,5,4,L.gold),Mt(t,{size:.1,origin:[0,0,0]});if(n==="fence"){for(const r of[-7,0,7])t.box(r,0,0,r,7,0,L.woodD);return t.box(-7,3,0,7,3,0,L.wood),t.box(-7,6,0,7,6,0,L.wood),Mt(t,{size:.12,origin:[0,0,0]})}if(n==="stump")return t.ball(0,1.5,0,2.6,2,2.6,L.bark),t.box(-2,3,-2,2,3,2,L.woodL),t.set(0,3,0,L.woodD),t.box(-5,-3,-5,5,-1,5,null),Mt(t,{size:.15,origin:[0,0,0]});if(n==="torch")return t.box(0,0,0,0,10,0,L.woodD),t.box(-1,10,-1,1,10,1,L.steelD),Mt(t,{size:.12,origin:[0,0,0]});if(n==="pillory")return t.box(-1,0,0,-1,12,0,L.woodD),t.box(9,0,0,9,12,0,L.woodD),t.box(-2,10,0,10,11,1,L.wood),t.set(4,10,0,null),t.set(1,10,0,null),t.set(7,10,0,null),Mt(t,{size:.12,origin:[4,0,0]});if(n==="banner"){t.box(0,0,0,0,22,0,L.woodD),t.box(1,13,0,7,21,0,L.blue),t.box(3,16,1,5,18,1,L.gold);for(let r=1;r<=7;r+=2)t.set(r,12,0,L.blue);return Mt(t,{size:.12,origin:[0,0,0]})}if(n==="wall"){for(let r=0;r<16;r++)for(let s=0;s<20;s++)for(let a=0;a<6;a++)t.set(r,s,a,((r>>1)+(s>>1)*3+(s%4<2?1:0))%4===0?L.stone2:(r+s)%7===0?L.stoneD:L.stone1);for(let r=0;r<16;r+=4)t.box(r,20,0,r+1,22,5,L.stone3);return Mt(t,{size:.125,origin:[0,0,3]})}if(n==="tower"){for(let r=0;r<34;r++)for(let s=-7;s<=7;s++)for(let a=-7;a<=7;a++){const o=s*s+a*a;o<=49&&o>=25&&t.set(s,r,a,(r+s+a)%5===0?L.stone2:L.stone1)}for(let r=0;r<12;r++)if(r%2===0){const s=r/12*Math.PI*2;t.box(Math.round(Math.cos(s)*6.5),34,Math.round(Math.sin(s)*6.5),Math.round(Math.cos(s)*6.5),36,Math.round(Math.sin(s)*6.5),L.stone3)}return t.box(-1,34,-1,1,34,1,L.stone2),t.box(0,35,0,0,44,0,L.woodD),t.box(1,40,0,6,44,0,L.blue),Mt(t,{size:.13,origin:[0,0,0]})}return Mt(t,{size:i})}function E0(n=!1){const e=new sn;for(let t=0;t<18;t++)e.box(-9,t,-1,-7,t,1,L.stone1),e.box(7,t,-1,9,t,1,L.stone1);for(let t=-9;t<=9;t++){const i=18+Math.round(Math.sqrt(Math.max(0,81-t*t))*.4);e.box(t,17,-1,t,i,1,(t+100)%3?L.stone1:L.stone2)}return Mt(e,{size:.12,origin:[0,0,0]})}function fa(n){if(n==="hamster")return w0();if(n==="wolf"){const r=bc();return r.traverse(s=>{s.isMesh&&(s.material=en)}),r.userData.rig.scale.setScalar(1.15),r.userData.wolf=!0,T0(r,{[L.fur]:10133672,[L.furD]:6975608,[L.red]:3115578})}const t={alan:{cloth:8010378,hood:5909098,beard:null,scale:1,hat:5909098},much:{cloth:14207136,hood:12101760,beard:null,scale:.95},john:{cloth:9075258,hood:6973994,beard:5913114,scale:1.18},tuck:{cloth:6969930,hood:4865586,beard:null,scale:1.1,bald:!0},will:{cloth:12070446,hood:9051678,beard:null,scale:1},marian:{cloth:3108490,hood:2382450,beard:null,scale:1,hair:13132842}}[n],i=fi({pants:4864554,boot:L.boot,body:r=>{r.box(0,0,0,5,4,3,t.cloth),r.box(0,1,0,5,1,3,L.leather)},head:r=>{wr(r,L.skin,{beard:t.beard}),t.bald?(r.box(0,5,0,5,5,5,L.skin),r.box(-1,3,0,-1,4,4,9071178),r.box(6,3,0,6,4,4,9071178),r.box(0,3,-1,5,4,-1,9071178)):t.hair?(r.box(0,4,-1,5,6,5,t.hair),r.box(1,4,5,4,4,5,null),r.box(-1,-2,-1,0,5,2,t.hair),r.box(5,-2,-1,6,5,2,t.hair),r.box(0,-3,-1,5,3,-1,t.hair)):(r.box(-1,3,-1,6,6,5,t.hood),r.box(0,3,5,5,5,5,null),r.box(1,4,5,4,4,5,null),r.box(2,7,-1,3,7,1,t.hood))},arm:r=>{r.box(0,0,0,1,4,1,t.cloth),r.box(0,-1,0,1,-1,1,L.skin)},extra:r=>{if(n==="john"){const s=St(a=>a.box(0,-8,0,0,14,0,L.woodD),[0,0,0]);s.position.set(.05,-.5,.1),r.armR.add(s),r.weapon=s}if(n==="will"){const s=St(a=>{a.box(0,0,0,0,1,0,L.leather),a.box(0,2,0,0,5,0,L.steel)},[0,0,0]);s.position.set(.05,-.5,.1),s.rotation.x=1.4,r.armR.add(s)}if(n==="alan"){const s=St(a=>{a.ball(0,0,0,2,2.5,1,L.woodL),a.box(0,2,0,0,7,0,L.woodD),a.set(0,0,1,L.black)},[0,0,0]);s.position.set(.1,-.5,.2),s.rotation.z=.8,r.armR.add(s)}if(n==="much"){const s=St(a=>{a.ball(0,0,0,2.5,3,2,15261896),a.set(0,3,0,L.leather)},[0,0,0]);s.position.set(0,.35,-.3),r.body.add(s)}if(n==="tuck"){const s=St(a=>{a.box(0,0,0,2,3,2,L.woodL),a.box(0,3,0,2,3,2,L.white)},[1,2,1]);s.position.set(0,-.6,.1),r.armR.add(s)}}});return i.userData.rig.scale.setScalar(t.scale),i}function T0(n,e){return n.traverse(t=>{if(!t.isMesh||!t.geometry.attributes.color)return;t.geometry=t.geometry.clone();const r=t.geometry.attributes.color,s=new Ve,a=Object.keys(e).map(o=>[new Ve(+o),new Ve(e[o])]);for(let o=0;o<r.count;o++){s.setRGB(r.getX(o),r.getY(o),r.getZ(o));for(const[f,c]of a){const x=Math.max(s.r,s.g,s.b)/Math.max(f.r,f.g,f.b,.01);if(Math.abs(s.r/x-f.r)+Math.abs(s.g/x-f.g)+Math.abs(s.b/x-f.b)<.06){r.setXYZ(o,c.r*x,c.g*x,c.b*x);break}}}}),n}function w0(){const n=new gn,e=new gn;n.add(e);const t={};t.body=St(r=>{r.ball(0,3,0,3.5,3,4,(s,a,o)=>a<2&&o>0?16048836:14194762),r.set(-3,5,-1,6986298),r.set(3,5,-1,6986298),r.box(-4,5,-2,-4,6,0,5933618),r.box(4,5,-2,4,6,0,5933618);for(let s=-4;s>=-7;s--)r.set(0,2+(s===-7?1:0),s,5933618);r.set(0,4,-7,9095242)},[0,0,0]),t.head=St(r=>{r.ball(0,2,0,3,2.6,2.6,14194762),r.box(-1,1,2,1,2,3,16048836),r.set(0,2,3,15235722),r.set(-2,3,2,L.black),r.set(2,3,2,L.black),r.set(-2,5,-1,15786160),r.set(-2,6,-1,15786160),r.set(2,5,-1,15786160),r.set(2,6,-1,15786160),r.set(-3,4,0,15247482),r.set(3,4,0,15247482)},[0,0,0]),t.head.position.set(0,.45,.3),t.body.add(t.head);const i=()=>St(r=>r.box(0,0,0,0,1,0,13142090),[0,2,0]);return t.legL=i(),t.legL.position.set(-.15,.2,.15),t.legR=i(),t.legR.position.set(.15,.2,.15),e.add(t.body,t.legL,t.legR),e.scale.setScalar(.85),n.userData.parts=t,n.userData.rig=e,n.userData.small=!0,n}function A0(n){if(n==="gisborne")return g0();const t={warden:{body:4872746,mantle:6965802,hat:5913114,beard:9079434,weapon:"spear",scale:1.55},taxman:{body:6957690,mantle:15909952,hat:4856410,beard:null,weapon:"bag",scale:1.75,fat:!0},sheriff:{body:2763312,mantle:10099226,hat:1710622,beard:2759184,weapon:"sword",scale:1.65,crown:!0}}[n],i=fi({pants:2763306,boot:L.black,body:r=>{r.box(t.fat?-1:0,0,t.fat?-1:0,t.fat?6:5,4,t.fat?4:3,t.body),r.box(0,3,-1,5,4,4,t.mantle),r.box(-1,0,-1,6,4,-1,t.mantle),r.box(0,1,0,5,1,3,L.black),r.set(2,1,t.fat?5:4,L.gold),r.set(3,1,t.fat?5:4,L.gold)},head:r=>{wr(r,L.skinD,{beard:t.beard,eyes:n==="sheriff"?13113882:L.black}),n==="warden"&&(r.box(-1,5,-1,6,7,6,t.hat),r.set(-1,8,2,14209216),r.set(6,8,2,14209216),r.box(-1,6,6,6,6,6,9071178)),n==="taxman"&&(r.box(0,5,0,5,8,5,t.hat),r.box(-1,5,-1,6,5,6,t.hat),r.box(0,6,0,5,6,5,L.gold)),n==="sheriff"&&(r.box(-1,5,-1,6,6,6,t.hat),r.box(0,7,0,5,8,5,t.hat),r.box(-2,5,1,7,5,4,t.hat),r.set(6,8,3,L.red),r.set(7,9,2,L.red),r.set(2,9,2,L.gold),r.set(3,9,2,L.gold))},arm:r=>{r.box(0,0,0,1,4,1,t.body),r.box(-1,3,-1,2,4,2,t.mantle),r.box(0,-1,0,1,-1,1,L.leather)},extra:r=>{let s;t.weapon==="spear"?s=St(o=>{o.box(0,-6,0,0,14,0,L.wood),o.box(0,15,0,0,18,0,L.steel),o.set(-1,15,0,L.steel),o.set(1,15,0,L.steel)},[0,0,0]):t.weapon==="bag"?s=St(o=>{o.ball(0,-2,0,2.5,3,2.5,12096602),o.set(0,1,0,L.gold),o.set(1,-1,2,L.gold)},[0,0,0]):(s=St(o=>{o.box(0,0,0,0,2,0,L.black),o.box(-2,3,0,2,3,0,L.gold),o.box(0,4,0,0,14,0,14212584)},[0,0,0]),s.rotation.x=1.2),s.position.set(.05,-.45,.12),r.armR.add(s),r.weapon=s;const a=St(o=>{for(let f=0;f<9;f++)for(let c=-3;c<=3+(f>4?1:0);c++)o.set(c,-f,0,t.mantle)},[0,0,0]);a.position.set(0,.45,t.fat?-.34:-.24),r.body.add(a),r.cape=a}});return i.userData.rig.scale.setScalar(t.scale),i}const In=22,hn=28,Dl={fight:{icon:"⚔️",name:"Kampf",color:"#e8e0d0"},elite:{icon:"💀",name:"Elite",color:"#ff7a5a"},treasure:{icon:"🗝️",name:"Schatz",color:"#ffd04a"},camp:{icon:"🔥",name:"Rast",color:"#ffae5a"},merchant:{icon:"🪙",name:"Händler",color:"#7fe0a0"},rescue:{icon:"⛓️",name:"Befreiung",color:"#9fd0ff"},boss:{icon:"👑",name:"Gisborne",color:"#ff4a4a"}};function R0(n){return n>=7?"castle":n>=4?"road":"forest"}const Il={};function to(n,e){return Il[n]||(Il[n]=e())}function Ul(n,e){return Math.sin(n*.37+e*.13)*.5+Math.sin(n*.11-e*.29+1.3)*.5}function C0(n,e,t,i){const r=i.floor,s=i.path,a=new sn,o=.5,f=In/o+48,c=hn/o+56,x=(p,S)=>t.some(E=>{const _=E.x1-E.x0,g=E.z1-E.z0,R=_*_+g*g||1;let k=((p-E.x0)*_+(S-E.z0)*g)/R;return k=Math.max(0,Math.min(1,k)),Math.hypot(p-(E.x0+k*_),S-(E.z0+k*g))<E.w+Ul(p*3,S*3)*.35});for(let p=0;p<f;p++)for(let S=0;S<c;S++){const E=(p-f/2+.5)*o,_=(S-c/2+.5)*o,g=Ul(E,_)+(e()-.5)*.5;let R;if(n==="castle"){const k=Math.abs(E)<In/2-1&&Math.abs(_)<hn/2-1;R=k?(p+S)%2?L.stone1:L.stone3:r[3],k&&e()<.08&&(R=L.stone2),k&&e()<(i.snow?.3:.05)&&(R=i.snow?16054524:r[1]),x(E,_)&&(R=L.stone2)}else R=g>.45?r[2]:g<-.4?r[3]:g<0?r[1]:r[0],x(E,_)&&(R=s[Math.floor(e()*3)]);a.set(p,0,S,R),n!=="castle"&&g>.75&&e()<.25&&a.set(p,1,S,r[2])}const m=Mt(a,{size:o,origin:[f/2,1,c/2],jitter:.06,ao:.25,bottom:!1});m.translate(0,0,0);const h=new Tt(m,en);return h.receiveShadow=!0,h.position.y=-0,h}class L0{constructor(){this.items=new Map}add(e,t,i,r,s,a=0,o=1,f=!0){this.items.has(e)||this.items.set(e,{geo:to(e,t),list:[],shadow:f}),this.items.get(e).list.push([i,r,s,a,o])}build(e){const t=new bt,i=new ci,r=new An,s=new J,a=new J;for(const[o,f]of this.items){const c=new gi(f.geo,en,f.list.length);f.list.forEach(([x,m,h,p,S],E)=>{r.set(0,p,0),i.setFromEuler(r),s.set(x,m,h),a.set(S,S,S),t.compose(s,i,a),c.setMatrixAt(E,t)}),c.castShadow=f.shadow,c.receiveShadow=!0,c.name=o,e.add(c)}}}function Nl(n,e,t,i,r={}){const s=yn(t),a=i.id,o=R0(e),f=new gn,c=[],x=[],m=[],h=[],p=new L0,S=In,E=hn,_={x:0,z:E/2-2},g=n==="boss"?0:e>=9?1:2+(s()<.35?1:0),R=[];for(let A=0;A<g;A++)R.push({x:(A-(g-1)/2)*7,z:-E/2+.6});const k=R.map(A=>({x0:_.x,z0:E/2+3,x1:A.x,z1:A.z-2,w:o==="road"?1.6:.9}));o==="road"&&k.push({x0:-S/2-3,z0:(s()-.5)*6,x1:S/2+3,z1:(s()-.5)*6,w:1.8}),n==="boss"&&k.push({x0:0,z0:E/2+3,x1:0,z1:-E/2,w:2.5}),f.add(C0(o,s,k,i));const w=[{x:_.x,z:_.z,r:2.6},...R.map(A=>({x:A.x,z:A.z+1.2,r:2.4}))],U=(A,F,X)=>Math.abs(A)<S/2-X&&Math.abs(F)<E/2-X&&w.every(W=>Math.hypot(W.x-A,W.z-F)>W.r+X),C=(A,F,X)=>w.push({x:A,z:F,r:X}),z=(A,F=-E/2+2,X=E/2-2,W=60)=>{for(let T=0;T<W;T++){const V=(s()-.5)*(S-2*A-1),I=F+s()*(X-F);if(U(V,I,A))return{x:V,z:I}}return null},b=o==="forest"?["oak","autumn","pine"]:o==="road"?["autumn","oak","pine"]:["pine","oak"],D=A=>`tree_${A}_${Math.floor(s()*2)}_${a}`,P=A=>()=>{const[,F,X]=A.split("_");return M0(F,F.length*31+ +X*97|0,i)};if(o==="castle"){for(let A=-S/2-1;A<S/2+1;A+=2)R.some(X=>Math.abs(X.x-A-1)<1.6)||p.add("wall",()=>Kt("wall"),A,0,-E/2-.2,0,1);for(let A=-E/2;A<E/2;A+=2)p.add("wall",()=>Kt("wall"),-S/2-.4,0,A,-Math.PI/2,1),p.add("wall",()=>Kt("wall"),S/2+.4,0,A+2,Math.PI/2,1);for(const[A,F]of[[-S/2,-E/2],[S/2,-E/2],[-S/2,E/2-2],[S/2,E/2-2]])p.add("tower",()=>Kt("tower"),A,0,F,0,1);for(let A=0;A<14;A++){const F=D(b[A%2]);p.add(F,P(F),(s()-.5)*(S+8),0,E/2+1+s()*3,s()*6,1+s()*.3)}}else{const A=[];for(let F=-S/2-1;F<=S/2+1;F+=1.6)A.push([F,-E/2-.8-s()*1.5]),A.push([F,E/2+.8+s()*1.5]),A.push([F+.8,-E/2-3-s()*2]);for(let F=-E/2;F<=E/2;F+=1.6)A.push([-S/2-.8-s()*1.5,F]),A.push([S/2+.8+s()*1.5,F]),A.push([-S/2-3.2-s()*2,F+.8]),A.push([S/2+3.2+s()*2,F+.8]);for(let F=-S/2-10;F<=S/2+10;F+=2.3)for(let X=-E/2-9;X<=E/2+13;X+=2.3)Math.abs(F)<S/2+3.2&&X>-E/2-3.5&&X<E/2+3.2||A.push([F+(s()-.5)*1.4,X+(s()-.5)*1.4]);for(const[F,X]of A){if(R.some(T=>Math.abs(T.x-F)<2.2&&X<0)||Math.abs(F)<2.2&&X>0||o==="road"&&k[k.length-1]&&Math.abs(X-(k[k.length-1].z0+k[k.length-1].z1)/2)<1.8&&Math.abs(F)>S/2)continue;const W=D(b[Math.floor(s()*b.length)]);p.add(W,P(W),F,0,X,s()*6,.9+s()*.4)}}c.push({kind:"box",x0:-S/2-5,z0:-E/2-5,x1:-S/2,z1:E/2+5,arrows:!0}),c.push({kind:"box",x0:S/2,z0:-E/2-5,x1:S/2+5,z1:E/2+5,arrows:!0}),c.push({kind:"box",x0:-S/2-5,z0:E/2,x1:S/2+5,z1:E/2+5,arrows:!0}),c.push({kind:"box",x0:-S/2-5,z0:-E/2-5,x1:S/2+5,z1:-E/2,arrows:!0,gateWall:!0});for(const A of R){const F=new Tt(to("gate",()=>E0()),en);F.castShadow=!0,F.receiveShadow=!0,F.position.set(A.x,0,A.z-.4),f.add(F);const X=new sn;for(let T=-6;T<=6;T+=2)X.box(T,0,0,T,16,0,L.steelD);for(let T=4;T<16;T+=5)X.box(-6,T,0,6,T,0,L.steelD);const W=new Tt(to("bars",()=>Mt(X,{size:.12,origin:[0,0,0]})),en);W.position.set(A.x,0,A.z-.4),f.add(W),A.bars=W,A.mesh=F}const B=n==="boss"?6:9+Math.floor(s()*5);for(let A=0;A<B;A++){const F=s();if(o==="castle"&&F<.35){const X=z(.8);if(!X)continue;C(X.x,X.z,1.2);const W=s()<.5?"crate":"barrel";p.add(W,()=>Kt(W),X.x,0,X.z,s()*6,1),c.push({kind:"circle",x:X.x,z:X.z,r:.5,arrows:!0})}else if(F<.4){const X=z(.9);if(!X)continue;C(X.x,X.z,1.4);const W=D(b[Math.floor(s()*b.length)]);p.add(W,P(W),X.x,0,X.z,s()*6,.85+s()*.3),c.push({kind:"circle",x:X.x,z:X.z,r:.45,arrows:!0})}else if(F<.62){const X=s()<.4,W=z(X?1.1:.7);if(!W)continue;C(W.x,W.z,X?1.6:1.1);const T=Math.floor(s()*2),V=`rock_${X?1:0}_${T}_${a}`;p.add(V,()=>S0(X?11+T:7+T*5,X,!!i.snow),W.x,0,W.z,s()*6,1),c.push({kind:"circle",x:W.x,z:W.z,r:X?.85:.5,arrows:!0})}else if(F<.74){const X=z(1.4);if(!X)continue;C(X.x,X.z,1.6);const W=s()<.5?0:Math.PI/2;p.add("log",()=>b0(),X.x,0,X.z,W,1);const T=W?.35:1.25,V=W?1.25:.35;c.push({kind:"box",x0:X.x-T,z0:X.z-V,x1:X.x+T,z1:X.z+V,arrows:!1,low:!0})}else{const X=z(1);if(!X)continue;C(X.x,X.z,1.3),p.add(`bush_${A%2}_${a}`,()=>Pl(A%2?21:37,!0,i),X.x,0,X.z,s()*6,1),x.push({x:X.x,z:X.z,r:1})}}for(let A=0;A<3&&n!=="boss";A++){const F=z(1,-2,E/2-4);F&&(C(F.x,F.z,1.3),p.add(`bush_${A%2}_${a}`,()=>Pl(A%2?21:37,!0,i),F.x,0,F.z,s()*6,1),x.push({x:F.x,z:F.z,r:1}))}if(o==="road"){for(let F=0;F<2;F++){const X=z(1.6,-E/2+4,4);X&&(C(X.x,X.z,2.2),p.add("tent",()=>Kt("tent"),X.x,0,X.z,(s()-.5)*.6,1),c.push({kind:"box",x0:X.x-1.3,z0:X.z-1,x1:X.x+1.3,z1:X.z+1,arrows:!0}))}const A=z(1.8,-E/2+4,2);A&&(C(A.x,A.z,2.2),p.add("wagon",()=>Kt("wagon"),A.x,0,A.z,Math.PI/2,1),c.push({kind:"box",x0:A.x-1.5,z0:A.z-.85,x1:A.x+1.5,z1:A.z+.85,arrows:!0}))}const H=o==="castle"?i.snow?["snowpile","pebbles"]:["pebbles","tuft"]:i.decor;for(let A=0;A<34;A++){const F=H[Math.floor(s()*H.length)],X=`decor_${F}_${A%3}`;F==="tuft"&&i.snow||p.add(X,()=>y0(F,A%3+5),(s()-.5)*S,0,(s()-.5)*E,s()*6,1,!1)}if(o==="castle")for(let A=0;A<4;A++){const F=(A%2?1:-1)*(S/2-1.2),X=(A<2?-1:1)*E/4;p.add("banner",()=>Kt("banner"),F,0,X,0,1)}const K=[];if(n==="camp"){C(0,0,3),p.add("campfire",()=>Kt("campfire"),0,0,0,0,1),h.push({kind:"campfire",x:0,z:0});for(const[A,F]of[[-1.6,.8],[1.5,-.9]])p.add("stump",()=>Kt("stump"),A,0,F,0,1)}else if(n==="treasure")C(0,-2,2.5),h.push({kind:"chest",x:0,z:-2});else if(n==="merchant"){C(0,-3,4),p.add("tent",()=>Kt("tent"),0,0,-6,0,1),c.push({kind:"box",x0:-1.3,z0:-7,x1:1.3,z1:-5,arrows:!0});for(let A=0;A<3;A++)h.push({kind:"pedestal",x:(A-1)*2.6,z:-2.5,slot:A})}else if(n==="rescue"){const A={x:(s()-.5)*6,z:-E/2+6};C(A.x,A.z,2.5),p.add("pillory",()=>Kt("pillory"),A.x,0,A.z,0,1),h.push({kind:"prisoner",x:A.x,z:A.z+.5,companion:r.prisoner||null})}if(["fight","elite","rescue","treasure"].includes(n)){const A=e+i.diff*2.5;let F=(n==="treasure"?1.5:3)+A*1.1+(n==="elite"?4+A*.4:0);const W=[{k:"guard",c:1,min:1},{k:"crossbow",c:1.3,min:1},{k:"hound",c:.8,min:2},{k:"knight",c:2.6,min:4}].filter(I=>A>=I.min&&i.roster.includes(I.k)),T=o==="castle"?0:1+(s()<.4?1:0);for(let I=0;I<T;I++){const ee=z(2,-E/2+3,-1);if(!ee)continue;C(ee.x,ee.z,2.6),p.add("campfire",()=>Kt("campfire"),ee.x,0,ee.z,0,1),K.push(ee);const pe=2+Math.floor(s()*2);for(let Te=0;Te<pe&&F>0;Te++){const je=Te/pe*Math.PI*2+s(),Je=W[Math.floor(s()*Math.min(W.length,2))];m.push({kind:Je.k,x:ee.x+Math.cos(je)*1.4,z:ee.z+Math.sin(je)*1.4,mode:s()<.45?"sleep":"idle",face:Math.atan2(-Math.cos(je),-Math.sin(je))}),F-=Je.c}}n==="elite"&&(m.push({kind:"knight",x:0,z:-E/2+5,mode:"idle",face:0,elite:!0}),F-=3);let V=0;for(;F>0&&V++<30;){const I=W[Math.floor(s()*W.length)],ee=z(.6,-E/2+2.5,3);if(!ee)break;const pe=s()<.45,Te={kind:I.k,x:ee.x,z:ee.z,mode:pe?"patrol":"idle",face:(s()-.5)*2.4};if(pe){const je=z(.6,-E/2+2.5,4);Te.path=[{x:ee.x,z:ee.z},je||{x:-ee.x,z:ee.z}]}I.k==="hound"&&(Te.mode="patrol",Te.path=Te.path||[{x:ee.x,z:ee.z},{x:ee.x+3,z:ee.z}]),m.push(Te),F-=I.c}}return n==="boss"&&m.push({kind:"boss",boss:i.boss,x:0,z:-E/2+6,mode:"boss",face:0}),p.build(f),{type:n,depth:e,biome:o,group:f,colliders:c,bushes:x,spawns:m,special:h,gates:R,entry:_,camps:K}}const Sn=[{id:"spring",name:"Sherwood im Frühling",short:"Frühling",icon:"🌸",diff:0,boss:"warden",roster:["guard","crossbow","hound"],weather:"petals",sky:12576511,fog:14217471,sun:16774368,hemiSky:15267583,hemiGround:6986314,floor:[8376146,7126086,9624674,5941311],path:[12753512,11568212,13675128],leaves:[[5814344,8049242,4168250],[16169168,16767208,15241400]],pine:[3834967,4889188],decor:["flowers","flowers","tuft","tuft","mushroom"]},{id:"summer",name:"Königsstrasse im Sommer",short:"Sommer",icon:"☀️",diff:1,boss:"taxman",roster:["guard","crossbow","hound","knight"],weather:"pollen",sky:10475775,fog:15267032,sun:16773320,hemiSky:15792383,hemiGround:8034874,floor:[9095242,10277974,8042558,12109914],path:[13938810,12753512,14729354],leaves:[[4168250,5419075,3112755],[4890688,6470732,3050038]],pine:[3042890,3834967],decor:["tuft","wheat","wheat","flowers"]},{id:"autumn",name:"Herbstwald von Gisborne",short:"Herbst",icon:"🍂",diff:2,boss:"gisborne",roster:["guard","crossbow","hound","knight"],weather:"leaves",sky:15911056,fog:15782048,sun:16767136,hemiSky:16769208,hemiGround:8018474,floor:[10135626,9083454,12099658,13141578],path:[11568212,10253126,12751968],leaves:[[14715434,15905850,13127722],[14180394,15765552,11024930]],pine:[3042890,3832400],decor:["leafpile","leafpile","mushroom","tuft"]},{id:"winter",name:"Nottingham im Winter",short:"Winter",icon:"❄️",diff:3,boss:"sheriff",roster:["guard","crossbow","hound","knight"],weather:"snow",sky:13162732,fog:14674164,sun:15397631,hemiSky:15791871,hemiGround:9083048,floor:[15922938,15002868,16777215,14213870],path:[12109012,11056324,13161696],leaves:[[16054524,14543090,16777215],[15266040,16777215,13622506]],pine:[3038794,3829336],decor:["snowpile","pebbles","icicle"],snow:!0}],mt={common:0,rare:1,epic:2,legendary:3},P0=[{name:"Gewöhnlich",color:"#cfd8dc"},{name:"Selten",color:"#4fc3ff"},{name:"Episch",color:"#c58bff"},{name:"Legendär",color:"#ffb52e"}],Mi=[{id:"training",name:"Übungsbogen",r:mt.common,cost:0,wood:11039807,trail:16769184,desc:"Solide und ehrlich.",mod:()=>{}},{id:"short",name:"Kurzbogen",r:mt.common,cost:40,wood:13144152,trail:16773312,desc:"Schneller schiessen, etwas weniger Schaden.",mod:n=>{n.fireInterval*=.78,n.dmg*=.85}},{id:"long",name:"Langbogen",r:mt.common,cost:50,wood:8804654,trail:16769184,desc:"+40% Schaden und Reichweite, langsamer.",mod:n=>{n.dmg*=1.4,n.fireInterval*=1.25,n.range*=1.3}},{id:"yew",name:"Eibenbogen",r:mt.common,cost:50,wood:8010274,trail:16765088,desc:"+10% kritische Treffer.",mod:n=>{n.crit+=.1}},{id:"hunter",name:"Jagdbogen",r:mt.common,cost:60,wood:7030320,trail:16773328,desc:"Pfeile durchbohren 1 Gegner.",mod:n=>{n.pierce+=1}},{id:"willow",name:"Weidenbogen",r:mt.common,cost:60,wood:12099680,trail:14745552,desc:"Schneller laufen und rollen.",mod:n=>{n.moveSpeed*=1.1,n.rollCd*=.85}},{id:"gold",name:"Goldbogen",r:mt.common,cost:70,wood:15909952,trail:16769120,desc:"+60% Gold.",mod:n=>{n.goldMul+=.6}},{id:"twin",name:"Zwillingsbogen",r:mt.rare,cost:110,wood:10119738,trail:16771232,desc:"2 Pfeile pro Schuss, je 80% Schaden.",mod:n=>{n.multishot+=1,n.dmg*=.8}},{id:"fan",name:"Fächerbogen",r:mt.rare,cost:120,wood:11041354,trail:16774344,desc:"3 Pfeile im breiten Fächer, je 70% Schaden.",mod:n=>{n.multishot+=2,n.spread*=1.5,n.dmg*=.7}},{id:"flame",name:"Flammenbogen",r:mt.rare,cost:120,wood:12073506,trail:16747066,desc:"Treffer entzünden.",mod:n=>{n.fire+=1}},{id:"frost",name:"Frostbogen",r:mt.rare,cost:120,wood:9095408,trail:11069695,desc:"Treffer verlangsamen.",mod:n=>{n.frost+=1}},{id:"venom",name:"Giftbogen",r:mt.rare,cost:120,wood:5933626,trail:10157930,desc:"Treffer vergiften.",mod:n=>{n.poison+=1}},{id:"storm",name:"Sturmbogen",r:mt.rare,cost:140,wood:6978202,trail:13162751,desc:"Pfeile springen zu 1 weiteren Gegner.",mod:n=>{n.ricochet+=1}},{id:"thunder",name:"Donnerbogen",r:mt.rare,cost:140,wood:5921386,trail:16771178,desc:"Treffer explodieren klein.",mod:n=>{n.blast+=1}},{id:"fairy",name:"Feenbogen",r:mt.rare,cost:140,wood:15247584,trail:16759032,desc:"Pfeile suchen leicht ihr Ziel.",mod:n=>{n.homing+=1}},{id:"hummingbird",name:"Kolibribogen",r:mt.rare,cost:150,wood:3848346,trail:9109464,desc:"Doppelt so schnell, 60% Schaden.",mod:n=>{n.fireInterval*=.55,n.dmg*=.62}},{id:"turn",name:"Wendebogen",r:mt.rare,cost:130,wood:9071178,trail:16769200,desc:"Schiesst auch nach hinten.",mod:n=>{n.backShot+=1}},{id:"shadow",name:"Schattenbogen",r:mt.epic,cost:220,wood:3813448,trail:10514687,desc:"Hinterhalt x5, Schattenrolle.",mod:n=>{n.sneakMul+=2,n.shadowRoll+=1}},{id:"blood",name:"Blutbogen",r:mt.epic,cost:220,wood:9050666,trail:16730730,desc:"Alle 10 Kills ein Herz.",mod:n=>{n.killHeal+=1}},{id:"ballista",name:"Riesenbogen",r:mt.epic,cost:240,wood:5913122,trail:16767136,desc:"Riesige Pfeile: x2.2 Schaden, durchbohren 2, langsam.",mod:n=>{n.dmg*=2.2,n.fireInterval*=1.7,n.pierce+=2,n.arrowScale=1.8}},{id:"moon",name:"Mondbogen",r:mt.epic,cost:240,wood:13160688,trail:14739711,desc:"+15% Krit, Krits x3.",mod:n=>{n.crit+=.15,n.critMul+=1}},{id:"sun",name:"Sonnenbogen",r:mt.epic,cost:260,wood:16758842,trail:16764992,desc:"Brennende Explosionen.",mod:n=>{n.fire+=1,n.blast+=1}},{id:"crystal",name:"Eiskristallbogen",r:mt.epic,cost:260,wood:11067647,trail:14219519,desc:"Starker Frost, durchbohrt 1.",mod:n=>{n.frost+=2,n.pierce+=1}},{id:"thorn",name:"Dornenbogen",r:mt.epic,cost:240,wood:4876842,trail:12124026,desc:"2 Giftpfeile pro Schuss.",mod:n=>{n.poison+=1,n.multishot+=1}},{id:"lucky",name:"Glücksbogen",r:mt.epic,cost:220,wood:3844170,trail:9109386,desc:"Seltene Segen häufiger, +5% Krit.",mod:n=>{n.luck+=2,n.crit+=.05}},{id:"lake",name:"Bogen vom See",r:mt.legendary,cost:420,wood:3836616,trail:8050943,desc:"Pfeile springen 2x und suchen ihr Ziel.",mod:n=>{n.ricochet+=2,n.homing+=1}},{id:"dragon",name:"Drachenbogen",r:mt.legendary,cost:450,wood:11020826,trail:16738858,desc:"Feuer, Explosion, +20% Schaden.",mod:n=>{n.fire+=2,n.blast+=1,n.dmg*=1.2}},{id:"king",name:"Königsbogen",r:mt.legendary,cost:450,wood:15909952,trail:16773258,desc:"+30% Schaden, 2 Pfeile, +10% Krit.",mod:n=>{n.dmg*=1.3,n.multishot+=1,n.crit+=.1}},{id:"heart",name:"Herz von Sherwood",r:mt.legendary,cost:400,wood:3115578,trail:9109402,desc:"+2 Herzen, heilt nach jedem Raum.",mod:n=>{n.maxHp+=2,n.healOnClear+=1}},{id:"master",name:"Robins Meisterbogen",r:mt.legendary,cost:0,unlock:"winter",wood:3107878,trail:16773280,desc:"Nur für Helden: alles ein bisschen besser.",mod:n=>{n.dmg*=1.5,n.multishot+=1,n.pierce+=1,n.homing+=1}}],oi=[{id:"john",name:"Little John",icon:"🪵",desc:"Schlägt mit dem Stab zu und wirft Gegner zurück.",unlock:"start",cost:0},{id:"marian",name:"Prinzessin Marian",icon:"👑",desc:"Schiesst gezielt und markiert Gegner (+30% Schaden).",unlock:"rescue",cost:150},{id:"hamster",name:"Hugo der Hamster",icon:"🐹",desc:"War einmal ein Drache. Speit immer noch Feuer!",unlock:"rescue",cost:180},{id:"tuck",name:"Bruder Tuck",icon:"🍺",desc:"Heilt dich langsam und nach jedem Raum.",unlock:"rescue",cost:140},{id:"will",name:"Will Scarlet",icon:"🗡️",desc:"Wirft Messer auf die nächsten Gegner.",unlock:"rescue",cost:120},{id:"alan",name:"Alan-a-Dale",icon:"🪕",desc:"Spielt die Laute: du schiesst schneller, Gegner werden langsamer.",unlock:"rescue",cost:160},{id:"much",name:"Much der Müllerssohn",icon:"🌾",desc:"Sammelt Gold ein und findet mehr davon.",unlock:"rescue",cost:100},{id:"wolf",name:"Grauzahn",icon:"🐺",desc:"Treuer Wolf: schnell, beisst und lenkt ab.",unlock:"rescue",cost:160}],Fl={warden:{name:"Wildhüter Grimwald",hp:70,speed:2.8,attacks:["combo","spear","summonHounds","dash"],scale:1.5},taxman:{name:"Steuereintreiber Fettwanst",hp:95,speed:2.1,attacks:["coinbombs","combo","summonGuards","volley"],scale:1.7},gisborne:{name:"Sir Guy von Gisborne",hp:130,speed:2.9,attacks:["combo","dash","volley","summonGuards"],scale:1.7},sheriff:{name:"Der Sheriff von Nottingham",hp:170,speed:2.6,attacks:["volley","coinbombs","dash","summonKnights","combo"],scale:1.6}},no={common:{name:"Gewöhnlich",color:"#cfd8dc",weight:70},rare:{name:"Selten",color:"#4fc3ff",weight:25},legendary:{name:"Legendär",color:"#ffb52e",weight:5}},D0=()=>({dmg:1,fireInterval:.32,arrowSpeed:19,range:.62,multishot:0,spread:.16,pierce:0,ricochet:0,fire:0,frost:0,poison:0,blast:0,crit:.05,critMul:2,homing:0,backShot:0,arrowRain:0,arrowScale:1,shadowRoll:0,moveSpeed:5.2,rollCd:.9,maxHp:5,healOnClear:0,killHeal:0,goldMul:1,magnet:1.6,smokeCd:14,smokeDmg:0,sneakMul:3,thorns:0,luck:0,compLevel:1,heartDrop:.07,execute:0,firstShot:0,spark:0,rollNova:0,bushHeal:0,momentum:0,shield:0,detectMul:1,bounty:0,overdraw:0,revive:0,smokeRoll:0,frenzy:0}),it=(n,e,t,i,r,s,a)=>({id:n,name:e,icon:t,rarity:i,max:r,desc:s,apply:a}),As=[it("split","Splitterpfeil","🏹","common",4,n=>`+${n} Pfeil${n>1?"e":""} im Fächer`,(n,e)=>{n.multishot+=e}),it("sharp","Scharfe Spitzen","🗡️","common",5,n=>`+${25*n}% Schaden`,(n,e)=>{n.dmg*=1+.25*e}),it("quick","Schnellzug","⚡","common",5,n=>`${18*n}% schneller schiessen`,(n,e)=>{n.fireInterval*=Math.pow(.82,e)}),it("pierce","Durchschuss","➶","common",3,n=>`Pfeile durchbohren ${n} Gegner`,(n,e)=>{n.pierce+=e}),it("range","Weitschuss","🎯","common",3,n=>`+${20*n}% Reichweite und Pfeiltempo`,(n,e)=>{n.range*=1+.2*e,n.arrowSpeed*=1+.1*e}),it("luck","Glücksfeder","🍀","common",3,n=>`+${8*n}% kritische Treffer`,(n,e)=>{n.crit+=.08*e}),it("giant","Riesenpfeile","🪵","common",2,n=>`Grössere Pfeile, +${20*n}% Schaden`,(n,e)=>{n.arrowScale*=1+.35*e,n.dmg*=1+.2*e}),it("first","Erster Pfeil","1️⃣","common",2,n=>`Erster Schuss im Raum: x${2+n} Schaden`,(n,e)=>{n.firstShot+=e}),it("fire","Feuerpfeile","🔥","rare",3,n=>`Treffer entzünden (${n+1} Schaden/s)`,(n,e)=>{n.fire+=e}),it("frost","Eispfeile","❄️","rare",3,n=>`Treffer verlangsamen um ${25+15*n}%`,(n,e)=>{n.frost+=e}),it("poison","Giftpfeile","☠️","rare",3,n=>`Gift stapelt sich (${n} pro Treffer)`,(n,e)=>{n.poison+=e}),it("ricochet","Abpraller","↯","rare",3,n=>`Pfeile springen zu ${n} weiteren Gegner${n>1?"n":""}`,(n,e)=>{n.ricochet+=e}),it("blast","Sprengspitzen","💥","rare",3,n=>`Treffer explodieren (Radius ${(1+.4*n).toFixed(1)} m)`,(n,e)=>{n.blast+=e}),it("hawk","Falkenauge","🦅","rare",2,n=>n>1?"Pfeile suchen stark ihr Ziel":"Pfeile suchen leicht ihr Ziel",(n,e)=>{n.homing+=e}),it("back","Rückendeckung","🔙","rare",2,n=>`Schiesst auch ${n} Pfeil${n>1?"e":""} nach hinten`,(n,e)=>{n.backShot+=e}),it("overdraw","Volle Spannung","🎻","rare",2,n=>`Je weiter der Pfeil fliegt, desto härter (bis +${60*n}%)`,(n,e)=>{n.overdraw+=e}),it("execute","Gnadenstoss","⚰️","rare",2,n=>`Gegner unter ${12+8*n}% Leben sterben sofort`,(n,e)=>{n.execute=.12+.08*e}),it("momentum","Jagdfieber","🐗","rare",2,n=>`Jeder Kill: +${4*n}% Feuerrate im Raum (max 10x)`,(n,e)=>{n.momentum+=e}),it("rain","Pfeilregen","☔","legendary",3,n=>`Alle ${5-n}s regnet es Pfeile auf Gegner`,(n,e)=>{n.arrowRain+=e}),it("spark","Funkenpfeile","🌩️","legendary",2,n=>`${15*n}% Chance: Blitz springt auf 3 Gegner`,(n,e)=>{n.spark+=e}),it("feet","Flinke Füsse","👢","common",3,n=>`+${12*n}% Lauftempo`,(n,e)=>{n.moveSpeed*=1+.12*e}),it("roll","Ausweichmeister","🌀","common",3,n=>`Rolle ${25*n}% schneller bereit`,(n,e)=>{n.rollCd*=Math.pow(.75,e)}),it("hide","Dicke Haut","❤️","common",4,()=>"+1 Herz (und geheilt)",(n,e)=>{n.maxHp+=e}),it("herbs","Kräuterkunde","🌿","common",3,n=>`Gegner lassen ${n*6}% öfter Herzen fallen`,(n,e)=>{n.heartDrop+=.06*e}),it("thorns","Dornenrüstung","🌵","rare",2,n=>`Wer dich trifft, nimmt ${3*n} Schaden`,(n,e)=>{n.thorns+=3*e}),it("shield","Lederschild","🛡️","rare",2,n=>`Blockt ${n} Treffer pro Raum`,(n,e)=>{n.shield+=e}),it("rollnova","Rollschuss","✴️","rare",2,n=>`Nach der Rolle: ${4+n*2} Pfeile im Kreis`,(n,e)=>{n.rollNova+=e}),it("frenzy","Berserker","😤","rare",1,()=>"Mit 2 Herzen oder weniger: +50% Schaden und Tempo",n=>{n.frenzy=1}),it("vamp","Blutfeder","🩸","legendary",2,n=>`Alle ${14-n*4} Kills ein Herz zurück`,(n,e)=>{n.killHeal+=e}),it("phoenix","Phönixfeder","🪶","legendary",1,()=>"Einmal im Raubzug mit 3 Herzen wieder aufstehen",n=>{n.revive+=1}),it("quiet","Leise Sohlen","🤫","common",3,n=>`Wachen bemerken dich ${20*n}% langsamer`,(n,e)=>{n.detectMul*=Math.pow(.8,e)}),it("shadow","Schattenrolle","🌑","rare",2,n=>`Nach der Rolle ${n}s unsichtbar, nächster Schuss kritisch`,(n,e)=>{n.shadowRoll+=e}),it("smoke","Rauchmeister","💨","rare",2,n=>`Rauchbombe ${30*n}% schneller, Rauch vergiftet`,(n,e)=>{n.smokeCd*=Math.pow(.7,e),n.smokeDmg+=e}),it("smokeroll","Rauchrolle","🌫️","rare",1,()=>"Jede Rolle hinterlässt eine kleine Rauchwolke",n=>{n.smokeRoll=1}),it("bushheal","Waldgeist","🌳","rare",1,()=>"Im Busch versteckt heilst du langsam",n=>{n.bushHeal=1}),it("ambush","Meuchelmeister","🗝️","rare",2,n=>`Hinterhalt-Schaden +${n*2}x`,(n,e)=>{n.sneakMul+=2*e}),it("greed","Goldgier","💰","common",3,n=>`+${50*n}% Gold, grösserer Magnet`,(n,e)=>{n.goldMul+=.5*e,n.magnet+=1.2*e}),it("bounty","Kopfgeld","📜","common",3,n=>`+${2*n} Gold pro besiegter Wache`,(n,e)=>{n.bounty+=2*e}),it("buddy","Kameradschaft","🤝","common",4,n=>`Dein Begleiter wird stärker (Stufe ${n+1})`,(n,e)=>{n.compLevel+=e})];function I0(n,e,t){const i=D0();i.maxHp+=(e==null?void 0:e.hearts)||0,i.smokeCd*=Math.pow(.85,(e==null?void 0:e.smoke)||0),i.luck+=(e==null?void 0:e.luck)||0,i.dmg*=1+.1*((e==null?void 0:e.smith)||0),i.compLevel+=(e==null?void 0:e.comrade)||0,(Mi.find(s=>s.id===t)||Mi[0]).mod(i);for(const s of As){const a=n[s.id]||0;a&&s.apply(i,a)}return i}function rs(n,e,t,{minRarity:i="common",luck:r=0}={}){const s=["common","rare","legendary"],a=As.filter(f=>(n[f.id]||0)<f.max&&s.indexOf(f.rarity)>=s.indexOf(i)),o=[];for(;o.length<e&&a.length;){const f=a.map(m=>no[m.rarity].weight*(m.rarity==="common"?1:1+r*.45)*(n[m.id]?1.3:1));let c=t()*f.reduce((m,h)=>m+h,0),x=0;for(;x<a.length&&(c-=f[x],!(c<=0));x++);o.push(a.splice(Math.min(x,a.length-1),1)[0])}return o}const U0=[{id:"herb",name:"Kräuterhütte",icon:"🌿"},{id:"smith",name:"Schmiede",icon:"⚒️"},{id:"tavern",name:"Taverne",icon:"🍺"},{id:"market",name:"Marktplatz",icon:"🪙"},{id:"chapel",name:"Kapelle",icon:"🔔"}],yc=[{id:"hearts",b:"herb",name:"Heilkräuter",desc:"+1 Herz zu Beginn",max:4,cost:n=>[40,90,160,260][n]},{id:"phoenix",b:"herb",name:"Lebenselixier",desc:"Einmal pro Raubzug mit 3 Herzen wieder aufstehen",max:1,cost:()=>350},{id:"smithy",b:"smith",name:"Schmiede ausbauen",desc:"Schaltet seltenere Bögen zum Kauf frei (Selten, Episch, Legendär)",max:3,cost:n=>[60,180,400][n]},{id:"smith",b:"smith",name:"Bogenschmied",desc:"+10% Schaden mit jedem Bogen",max:5,cost:n=>[50,100,170,260,380][n]},{id:"smoke",b:"smith",name:"Rauchbomben-Werkstatt",desc:"Rauchbombe 15% schneller bereit",max:2,cost:n=>[50,110][n]},{id:"tavern",b:"tavern",name:"Taverne öffnen",desc:"Begleiter können angeheuert werden (ohne sie zu befreien)",max:1,cost:()=>120},{id:"comrade",b:"tavern",name:"Festmahl",desc:"Begleiter starten eine Stufe höher",max:3,cost:n=>[80,170,300][n]},{id:"gold",b:"market",name:"Kriegskasse",desc:"+30 Gold zu Beginn jedes Raubzugs",max:3,cost:n=>[30,70,120][n]},{id:"discount",b:"market",name:"Freund der Händler",desc:"Händler 15% günstiger",max:2,cost:n=>[60,140][n]},{id:"start",b:"chapel",name:"Segen des Paters",desc:"Beginne mit einem zufälligen Segen",max:3,cost:n=>[60,140,260][n]},{id:"luck",b:"chapel",name:"Glocke des Glücks",desc:"Seltene Segen häufiger",max:3,cost:n=>[70,160,300][n]},{id:"reroll",b:"chapel",name:"Zweite Wahl",desc:"Segen-Auswahl einmal mehr pro Raubzug neu würfeln",max:3,cost:n=>[80,170,290][n]}];function N0(n,e){const t={move:{x:0,y:0},aim:{x:0,y:0},aiming:!1,firing:!1,roll:!1,smoke:!1,touch:!1,sneak:!1,mouse:{x:0,y:0,down:!1,active:!1}},i=new Set,r={},s=document.getElementById("sticks"),a=56;function o(m,h,p){const S=document.createElement("div");return S.className="stick "+m,S.innerHTML='<div class="knob"></div>',S.style.left=h+"px",S.style.top=p+"px",s.appendChild(S),S}function f(m){var h,p;return(p=(h=m.target)==null?void 0:h.closest)==null?void 0:p.call(h,".btn, .ui-block, button, #screen")}window.addEventListener("touchstart",m=>{t.touch=!0,document.body.classList.add("touch");for(const h of m.changedTouches){if(f(h)||e.blocking())continue;const p=h.clientX<window.innerWidth*.5?"move":"aim";Object.values(r).some(S=>S.kind===p)||(r[h.identifier]={kind:p,ox:h.clientX,oy:h.clientY,x:0,y:0,el:o(p,h.clientX,h.clientY)})}e.blocking()||m.preventDefault()},{passive:!1}),window.addEventListener("touchmove",m=>{for(const h of m.changedTouches){const p=r[h.identifier];if(!p)continue;let S=h.clientX-p.ox,E=h.clientY-p.oy;const _=Math.hypot(S,E);_>a&&(p.ox+=S/_*(_-a),p.oy+=E/_*(_-a),p.el.style.left=p.ox+"px",p.el.style.top=p.oy+"px",S=h.clientX-p.ox,E=h.clientY-p.oy),p.x=S/a,p.y=E/a,p.el.firstChild.style.transform=`translate(${S}px, ${E}px)`}m.preventDefault()},{passive:!1});const c=m=>{for(const h of m.changedTouches){const p=r[h.identifier];p&&(p.el.remove(),delete r[h.identifier])}};window.addEventListener("touchend",c),window.addEventListener("touchcancel",c);const x=(m,h)=>{const p=document.getElementById(m);if(!p)return;const S=_=>{_.preventDefault(),_.stopPropagation(),t[h]=!0,p.classList.add("down")},E=()=>p.classList.remove("down");p.addEventListener("touchstart",S,{passive:!1}),p.addEventListener("mousedown",S),p.addEventListener("touchend",E),p.addEventListener("mouseup",E)};return x("btn-roll","roll"),x("btn-smoke","smoke"),window.addEventListener("keydown",m=>{i.add(m.code),(m.code==="Space"||m.code==="ShiftLeft")&&(t.roll=!0),(m.code==="KeyQ"||m.code==="KeyE")&&(t.smoke=!0)}),window.addEventListener("keyup",m=>i.delete(m.code)),n.addEventListener("mousemove",m=>{t.mouse.x=m.clientX,t.mouse.y=m.clientY,t.mouse.active=!0}),n.addEventListener("mousedown",m=>{m.button===0&&(t.mouse.down=!0),t.mouse.active=!0}),window.addEventListener("mouseup",()=>{t.mouse.down=!1}),window.addEventListener("blur",()=>{i.clear(),t.mouse.down=!1}),t.update=m=>{let h=0,p=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(h-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(h+=1),(i.has("KeyW")||i.has("ArrowUp"))&&(p-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(p+=1),t.aiming=!1,t.firing=!1,t.aim.x=0,t.aim.y=0;let S=!1;for(const _ of Object.values(r))if(_.kind==="move"&&(h=_.x,p=_.y,S=!0),_.kind==="aim"){const g=Math.hypot(_.x,_.y);g>.25&&(t.aim.x=_.x/g,t.aim.y=_.y/g,t.aiming=!0,t.firing=!0)}const E=Math.hypot(h,p);if(E>1&&(h/=E,p/=E),S&&E<.18&&(h=0,p=0),t.move.x=h,t.move.y=p,t.sneak=S?E>.18&&E<.62:i.has("KeyC")||i.has("ControlLeft"),!t.touch&&t.mouse.active&&m){const _=t.mouse.x-m.x,g=t.mouse.y-m.y,R=Math.hypot(_,g)||1;t.aim.x=_/R,t.aim.y=g/R,t.aiming=!0,t.firing=t.mouse.down}},t.consume=m=>{const h=t[m];return t[m]=!1,h},t.clearSticks=()=>{for(const[m,h]of Object.entries(r))h.el.remove(),delete r[m]},t}const Ut=n=>document.getElementById(n),It=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function F0(){const n=Ut("screen"),e=Ut("hud"),t=Ut("labels");let i=!1,r=0,s=0;function a(P,B=!0){n.innerHTML=P,n.classList.toggle("dim",B),i=!!P}function o(){n.innerHTML="",i=!1}const f=[];function c(P,B){const H=f.pop()||document.createElement("div");return H.className="lbl "+P,H.innerHTML=B,H.style.opacity="1",t.appendChild(H),H}function x(P){P.remove(),f.length<60&&f.push(P)}function m(P,B,H=0){const K=Ut("hearts");let A="";for(let F=0;F<B;F++)A+=`<div class="heart${F<P?"":" empty"}"></div>`;for(let F=0;F<H;F++)A+='<div class="heart" style="background:#9fc8ff"></div>';K.dataset.v!==A&&(K.innerHTML=A,K.dataset.v=A)}function h(P){const B=Ut("gold"),H=String(Math.floor(P));B.textContent!==H&&(B.textContent=H)}function p(P,B){Ut("room-name").textContent=P,Ut("room-sub").textContent=B}function S(P){const B=As.filter(K=>P[K.id]).map(K=>`<div class="boon" style="--c:${no[K.rarity].color}" title="${It(K.name)}">${K.icon}${P[K.id]>1?`<b>${P[K.id]}</b>`:""}</div>`).join(""),H=Ut("boons");H.dataset.v!==B&&(H.innerHTML=B,H.dataset.v=B)}function E(P,B){const H=document.querySelector(`#${P} .cd`);H&&(H.style.transform=`scaleY(${Math.max(0,Math.min(1,B))})`)}function _(P,B){const H=Ut("boss-bar");if(B==null){H.classList.add("hidden");return}H.classList.remove("hidden"),H.querySelector(".name").textContent=P,H.querySelector(".fill").style.width=Math.max(0,B*100)+"%"}function g(P,B=1.8){const H=Ut("toast");H.innerHTML=P,H.classList.add("show"),r=B}function R(P,B=3){const H=Ut("hint");H.textContent=P,H.classList.add("show"),s=B}function k(P){r>0&&(r-=P)<=0&&Ut("toast").classList.remove("show"),s>0&&(s-=P)<=0&&Ut("hint").classList.remove("show")}function w(P){e.classList.add("hidden"),a(`<div class="panel">
      <h1 class="logo">SHERWOOD<br/><span style="font-size:.52em;color:#9fe07a">SURVIVAL</span></h1>
      <div class="tag">Bestiehl die Reichen · bring das Gold ins Dorf · bau Sherwood wieder auf</div>
      <div class="btns"><button class="big" id="b-play">Spielen</button></div>
      <div class="howto">Linker Daumen: laufen · Rechter Daumen: zielen und schiessen<br/>🌀 Rolle · 💨 Rauchbombe · Busch = Versteck · Unbemerkt treffen = Hinterhalt<br/>Am PC: WASD, Maus, Leertaste, Q</div>
    </div>`,!1),Ut("b-play").onclick=P}function U(P,B,H){e.classList.add("hidden");const K=[["village","Dorf"],["map","Karte"],["bow","Bögen"],["comp","Begleiter"]];let A="";B==="map"?A=`<div class="meta-list">${Sn.map((T,V)=>{var pe;const I=P.maps.includes(T.id),ee=P.beaten[T.id];return`<div class="meta" style="${P.map===T.id?"border-color:var(--gold)":""}"><div class="n">${T.icon} ${It(T.name)} ${ee?"✅":""}</div><div class="d">${I?`Boss: ${It(T.boss==="warden"?"Wildhüter Grimwald":T.boss==="taxman"?"Steuereintreiber Fettwanst":T.boss==="gisborne"?"Sir Guy von Gisborne":"Der Sheriff von Nottingham")} · Stufe ${V+1}`:`Besiege den Boss von „${It((pe=Sn[V-1])==null?void 0:pe.short)}“`}</div>
          <button data-map="${T.id}" ${I?"":"disabled"}>${P.map===T.id?"Gewählt":I?"Wählen":"🔒"}</button></div>`}).join("")}</div>`:B==="bow"?A=`<div class="meta-list">${Mi.map(T=>{const V=P.bows.includes(T.id),I=P0[T.r].color,ee=(P.meta.smithy||0)>=T.r,pe=T.unlock==="winter"?"Sheriff besiegen":ee?`${T.cost} 🪙`:`Schmiede ${T.r}`;return`<div class="meta" style="border-color:${P.bow===T.id?"var(--gold)":I+"55"}"><div class="n"><span style="color:${I}">●</span> ${It(T.name)}</div><div class="d">${It(T.desc)}</div>
          <button data-bow="${T.id}" ${V||T.unlock!=="winter"&&ee&&P.ruhm>=T.cost?"":"disabled"}>${P.bow===T.id?"Gewählt":V?"Wählen":pe}</button></div>`}).join("")}</div>`:B==="comp"?A=`<div class="meta-list">${oi.map(T=>{const V=P.companions.includes(T.id);return`<div class="meta" style="${P.companion===T.id?"border-color:var(--gold)":""}"><div class="n">${T.icon} ${It(T.name)}</div><div class="d">${It(T.desc)}${V?"":" · Befreie sie in einem Befreiungs-Raum"+(P.meta.tavern?" oder heuere sie an.":" (oder öffne die Taverne).")}</div>
          <button data-comp="${T.id}" ${V||P.meta.tavern&&P.ruhm>=T.cost?"":"disabled"}>${P.companion===T.id?"Dabei":V?"Mitnehmen":P.meta.tavern?`${T.cost} 🪙`:"🔒"}</button></div>`}).join("")}</div>`:A=`<div class="tag" style="margin:4px 0 0">Dorfstufe ${Object.values(P.meta).reduce((V,I)=>V+I,0)} · Jede Spende baut Sherwood wieder auf</div>`+U0.map(V=>`<h3 class="title" style="text-align:left;margin:14px 0 4px;font-size:18px">${V.icon} ${It(V.name)}</h3><div class="meta-list" style="margin:0">${yc.filter(I=>I.b===V.id).map(I=>{const ee=P.meta[I.id]||0,pe=ee>=I.max,Te=pe?0:I.cost(ee);return`<div class="meta"><div class="n">${It(I.name)} <span class="pips">${"●".repeat(ee)}${"○".repeat(I.max-ee)}</span></div><div class="d">${It(I.desc)}</div>
          <button data-up="${I.id}" ${pe||P.ruhm<Te?"disabled":""}>${pe?"Fertig":`${Te} 🪙`}</button></div>`}).join("")}</div>`).join("");const F=Mi.find(T=>T.id===P.bow),X=oi.find(T=>T.id===P.companion),W=Sn.find(T=>T.id===P.map);a(`<div class="panel">
      <h2 class="title" style="font-size:34px;margin:0">Das Dorf im Sherwood</h2>
      <div class="stat-row"><div><span>${P.ruhm}</span>Gold im Dorf</div><div><span>${P.stats.runs}</span>Raubzüge</div><div><span>${P.stats.wins}</span>Siege</div></div>
      <div class="btns" style="margin-bottom:12px"><button class="big" id="b-go2">Raubzug starten</button></div>
      <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:6px">${K.map(([T,V])=>`<button class="big ghost" style="min-width:0;padding:8px 14px;${B===T?"background:rgba(255,208,74,.3)":""}" data-tab="${T}">${V}</button>`).join("")}</div>
      ${A}
      <div style="margin:4px 0 12px;font-weight:800;font-size:14px">${W.icon} ${It(W.short)} · 🏹 ${It(F.name)} · ${X.icon} ${It(X.name)}</div>
      <div class="btns sticky-go"><button class="big" id="b-go">Raubzug starten</button></div>
    </div>`),n.scrollTop=0,n.querySelectorAll("[data-tab]").forEach(T=>T.onclick=()=>H.tab(T.dataset.tab)),n.querySelectorAll("[data-map]").forEach(T=>T.onclick=()=>H.map(T.dataset.map)),n.querySelectorAll("[data-bow]").forEach(T=>T.onclick=()=>H.bow(T.dataset.bow)),n.querySelectorAll("[data-comp]").forEach(T=>T.onclick=()=>H.comp(T.dataset.comp)),n.querySelectorAll("[data-up]").forEach(T=>T.onclick=()=>H.up(T.dataset.up)),Ut("b-go").onclick=H.go,Ut("b-go2").onclick=H.go}function C(P,B,H,K,A){a(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${It(P)}</h2>
      <div class="cards">${B.map((F,X)=>{const W=(H[F.id]||0)+1,T=no[F.rarity];return`<div class="card" data-i="${X}" style="--c:${T.color}"><div class="ic">${F.icon}</div><div class="nm">${It(F.name)}</div><div class="rr">${T.name}</div><div class="ds">${It(F.desc(W))}</div><div class="lv">${W>1?`Stufe ${W}`:"Neu"}</div></div>`}).join("")}</div>
      ${A?`<button class="big ghost" id="b-reroll" style="margin-top:8px">🎲 Neu würfeln (${A.left})</button>`:""}</div>`),n.querySelectorAll(".card").forEach(F=>F.onclick=()=>K(B[+F.dataset.i])),A&&(Ut("b-reroll").onclick=A.fn)}function z(P,B,H){a(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${It(P)}</h2><div class="tag">${It(B)}</div>
      <div class="btns">${H.map((K,A)=>`<button class="big ${K.alt?"alt":""}" data-i="${A}" ${K.disabled?'disabled style="opacity:.5"':""}>${It(K.label)}</button>`).join("")}</div></div>`),n.querySelectorAll("[data-i]").forEach(K=>K.onclick=()=>H[+K.dataset.i].fn())}function b(P,B,H){e.classList.add("hidden"),a(`<div class="panel"><h1 class="logo" style="font-size:clamp(40px,11vw,72px)">${P?"SIEG!":"GEFANGEN"}</h1>
      <div class="tag">${It(B.msg)}</div>
      <div class="stat-row"><div><span>${B.rooms}</span>Räume</div><div><span>${B.kills}</span>Wachen</div><div><span>${B.sneak}</span>Hinterhalte</div><div><span>+${B.ruhm}</span>Gold fürs Dorf</div></div>
      ${B.unlocks.length?`<div class="tag" style="color:var(--gold)">${B.unlocks.map(It).join("<br/>")}</div>`:""}
      <div class="btns"><button class="big" id="b-done">Gold ans Dorf verteilen</button></div></div>`),Ut("b-done").onclick=H}function D(P){a(`<div class="panel"><h2 class="title" style="font-size:34px;margin:0 0 16px">Pause</h2><div class="btns">
      <button class="big" id="b-res">Weiter</button><button class="big ghost" id="b-mute">${P.muted()?"🔇 Ton aus":"🔊 Ton an"}</button>
      <button class="big ghost" id="b-quit">Raubzug aufgeben</button></div>
      <div class="howto">${P.info}</div></div>`),Ut("b-res").onclick=P.resume,Ut("b-mute").onclick=()=>{P.toggleMute(),D(P)},Ut("b-quit").onclick=P.quit}return{show:a,close:o,blocking:()=>i,label:c,freeLabel:x,setHearts:m,setGold:h,setRoom:p,setBoons:S,setCooldown:E,setBoss:_,toast:g,hint:R,tick:k,title:w,camp:U,cards:C,choice:z,results:b,pause:D,hud:e}}let wt=null,xi=null,ps=null,Zn=null,Ar=!1;try{Ar=localStorage.getItem("sherwood2.muted")==="1"}catch{}function ss(){if(wt){wt.state==="suspended"&&wt.resume();return}const n=window.AudioContext||window.webkitAudioContext;n&&(wt=new n,xi=wt.createGain(),xi.gain.value=Ar?0:.8,xi.connect(wt.destination),Zn=wt.createGain(),Zn.gain.value=.7,Zn.connect(xi),ps=wt.createGain(),ps.gain.value=.16,ps.connect(xi),B0())}function O0(n){Ar=n;try{localStorage.setItem("sherwood2.muted",n?"1":"0")}catch{}xi&&(xi.gain.value=n?0:.8)}function Ol(){return Ar}let as=null;function z0(){if(!as){as=wt.createBuffer(1,wt.sampleRate*.5,wt.sampleRate);const e=as.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}const n=wt.createBufferSource();return n.buffer=as,n}function Ec(n,e,t,i,r){n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(r,e+t),n.gain.exponentialRampToValueAtTime(1e-4,e+t+i)}function Bt(n,e,t,i,r,s=Zn,a=0){const o=wt.currentTime+a,f=wt.createOscillator(),c=wt.createGain();f.type=n,f.frequency.setValueAtTime(e,o),t&&f.frequency.exponentialRampToValueAtTime(t,o+i),Ec(c,o,.005,i,r),f.connect(c),c.connect(s),f.start(o),f.stop(o+i+.05)}function Pn(n,e,t=2e3,i=1,r=0){const s=wt.currentTime+r,a=z0(),o=wt.createBiquadFilter();o.type="bandpass",o.frequency.value=t,o.Q.value=i;const f=wt.createGain();Ec(f,s,.005,n,e),a.connect(o),o.connect(f),f.connect(Zn),a.start(s),a.stop(s+n+.05)}let zl=0;function lt(n){if(!(!wt||Ar))switch(n){case"shoot":{if(wt.currentTime-zl<.05)return;zl=wt.currentTime,Bt("triangle",420+Math.random()*60,180,.12,.25),Pn(.08,.12,3e3,2);break}case"hit":Bt("square",200,80,.08,.15),Pn(.06,.2,900,1);break;case"crit":Bt("square",600,1200,.1,.12),Bt("triangle",300,90,.15,.25);break;case"block":Bt("square",1400,900,.06,.12),Pn(.05,.15,5e3,3);break;case"death":Bt("sawtooth",240,60,.3,.15),Pn(.25,.15,600,.7);break;case"hurt":Bt("sawtooth",160,70,.25,.3),Pn(.2,.25,400,.6);break;case"roll":Pn(.22,.2,700,.5);break;case"coin":Bt("square",1320,0,.06,.08),Bt("square",1760,0,.1,.08,Zn,.05);break;case"heart":Bt("sine",660,990,.2,.2);break;case"alert":Bt("square",880,0,.08,.12),Bt("square",1175,0,.12,.12,Zn,.08);break;case"suspect":Bt("sine",500,700,.15,.1);break;case"bolt":Bt("square",300,150,.1,.12),Pn(.08,.15,1500,2);break;case"smoke":Pn(.6,.3,400,.4);break;case"boom":Bt("sawtooth",120,40,.35,.3),Pn(.4,.3,300,.5);break;case"gate":Bt("triangle",220,330,.4,.2),Bt("triangle",330,440,.4,.15,Zn,.15);break;case"pick":[523,659,784,1046].forEach((e,t)=>Bt("triangle",e,0,.18,.15,Zn,t*.07));break;case"swing":Pn(.15,.2,1200,.8);break;case"sneak":Bt("triangle",1046,523,.25,.18);break}}function Bl(n,e,t,i){const r=wt.createOscillator(),s=wt.createGain(),a=wt.createBiquadFilter();r.type="triangle",r.frequency.value=n,a.type="lowpass",a.frequency.setValueAtTime(3200,e),a.frequency.exponentialRampToValueAtTime(500,e+t),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(i,e+.01),s.gain.exponentialRampToValueAtTime(1e-4,e+t),r.connect(a),a.connect(s),s.connect(ps),r.start(e),r.stop(e+t+.05)}function B0(){const e=[0,2,3,5,7,9,10,12,14,15,17],t=f=>146.83*Math.pow(2,f/12),i=[[0,7,12],[-2,5,10],[3,10,15],[-5,2,7]],r=[7,9,10,12,10,9,7,5,3,5,7,5,3,2,0,2];let s=0;const a=.36;let o=wt.currentTime+.2;setInterval(()=>{for(;o<wt.currentTime+1.2;){const f=i[s%4];for(let c=0;c<8;c++){const x=o+c*a/2;if(Bl(t(f[c%3]-12),x,.5,c%4===0?.35:.18),c%2===0){const m=r[(s*4+c/2)%r.length];(s+c)%3!==2&&Bl(t(e[m%e.length]+12)*(m>10?2:1),x,.35,.12)}}o+=a*4,s++}},300)}const Tc="sherwood-survival.save.v1",da=()=>({ruhm:0,meta:{},bows:["training"],bow:"training",companions:["john"],companion:"john",maps:["spring"],map:"spring",beaten:{},stats:{runs:0,wins:0,kills:0,best:0,totalGold:0}});function k0(){try{const n=localStorage.getItem(Tc);if(n){const e=JSON.parse(n);return{...da(),...e,stats:{...da().stats,...e.stats||{}},meta:e.meta||{}}}}catch{}return da()}function Hi(n){try{localStorage.setItem(Tc,JSON.stringify(n))}catch{}}const pn=Math.PI*2,Dn=(n,e,t)=>Math.max(e,Math.min(t,n)),Vi=(n,e,t)=>n+(e-n)*t,$n=(n,e)=>{let t=(e-n)%pn;return t>Math.PI&&(t-=pn),t<-Math.PI&&(t+=pn),t},Vt=(n,e,t,i)=>Math.atan2(t-n,i-e),ua={guard:{hp:3,speed:2.7,r:.38,purse:3,make:h0,color:3102120},crossbow:{hp:2.2,speed:2.3,r:.38,purse:4,make:p0,color:3112838},hound:{hp:2,speed:5.3,r:.36,purse:1,make:bc,color:9071178},knight:{hp:7.5,speed:1.9,r:.48,purse:8,make:m0,color:12830930},boss:{hp:100,speed:2.6,r:.8,purse:60,color:4869720}};function G0(){const n=document.getElementById("c"),e=matchMedia("(pointer: coarse)").matches,t=new l0({canvas:n,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,e?1.75:2)),t.outputColorSpace=cn,t.toneMapping=so,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=kl;const i=new kf,r=new mn(36,1,.5,120),s=new sd(16777215,6982218,1.25);i.add(s);const a=new ld(16773336,2.5);a.castShadow=!0,a.shadow.mapSize.set(e?1536:2048,e?1536:2048),Object.assign(a.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:70}),a.shadow.bias=-5e-4,a.shadow.normalBias=.03,i.add(a,a.target),i.fog=new _o(14217471,30,62);const o=F0(),f=N0(n,o);let c=k0();const x=Ll(),m=x0(),h=new gi(x,en,320);h.castShadow=!0,h.count=0,h.frustumCulled=!1;const p=new gi(m,en,160);p.castShadow=!0,p.count=0,p.frustumCulled=!1;const S=new er(1,1,1),E=new el({color:16777215}),_=new gi(S,E,900);_.count=0,_.frustumCulled=!1,_.instanceColor=new _r(new Float32Array(900*3),3);const g=new Mn({color:16777215,transparent:!0,opacity:.9,blending:ha,depthWrite:!1}),R=new gi(S,g,400);R.count=0,R.frustumCulled=!1,R.instanceColor=new _r(new Float32Array(400*3),3);const k=new el({color:14673130,transparent:!0,opacity:.72,depthWrite:!1}),w=new gi(S,k,260);w.count=0,w.frustumCulled=!1;const U=new Mn({color:16777215}),C=new gi(S,U,180);C.frustumCulled=!1,C.instanceColor=new _r(new Float32Array(180*3),3),i.add(h,p,_,R,w,C);const z=_0(),b=v0(),D=new So(.85,1,32);D.rotateX(-Math.PI/2);const P=new Ss(1,32);P.rotateX(-Math.PI/2);const B=new bt,H=new ci,K=new An,A=new J,F=new J,X=new Ve;let W="menu",T=null,V=null,I=null,ee=null,pe=[],Te=[],je=[],Je=[],qe=[],re=[],de=[],De=[],He=[],Pe=[],$e=0,At=0,We=0;const ot=new J(0,15,10),rt=new J;function Qe(l,v,u){return A.set(l,v,u).project(r),{x:(A.x*.5+.5)*innerWidth,y:(-A.y*.5+.5)*innerHeight,ok:A.z<1}}function ht(l,v,u,d,O="dmg",G=.8){const se=o.label(O,d);He.push({el:se,x:l,y:v,z:u,t:0,life:G,vy:1.4})}function gt(l,v,u,d,O=8,G=3,se=.09,ie=.6,ue=9){for(let le=0;le<O&&Je.length<880;le++){const ye=Math.random()*pn,Me=Math.random();Je.push({x:l,y:v,z:u,vx:Math.cos(ye)*G*Me,vy:1.5+Math.random()*G,vz:Math.sin(ye)*G*Me,life:ie,t:0,s:se*(.6+Math.random()*.8),c:d,g:ue})}}function yt(l,v,u,d,O=6,G=1.5,se=.12,ie=.4){for(let ue=0;ue<O&&qe.length<390;ue++){const le=Math.random()*pn;qe.push({x:l,y:v,z:u,vx:Math.cos(le)*G*Math.random(),vy:Math.random()*G,vz:Math.sin(le)*G*Math.random(),life:ie,t:0,s:se,c:d})}}function Et(l,v,u,d,O=0){de.push({x:l,z:v,r:u,t:0,dur:d,poison:O,seeds:Array.from({length:Math.round(16+u*12)},()=>[Math.random()*pn,Math.sqrt(Math.random()),Math.random()])})}function Rt(l){const v=en.clone();return v.emissive=new Ve(0),l.traverse(u=>{u.isMesh&&(u.material=v,u.castShadow=!0)}),v}function Y(l,v,u){for(const d of V.colliders)if(d.kind==="circle"){const O=l-d.x,G=v-d.z,se=Math.hypot(O,G),ie=u+d.r;se<ie&&se>1e-5&&(l=d.x+O/se*ie,v=d.z+G/se*ie)}else{const O=Dn(l,d.x0,d.x1),G=Dn(v,d.z0,d.z1),se=l-O,ie=v-G,ue=Math.hypot(se,ie);if(ue<u)if(ue>1e-5)l=O+se/ue*u,v=G+ie/ue*u;else{const le=l-d.x0,ye=d.x1-l,Me=v-d.z0,ge=d.z1-v,Le=Math.min(le,ye,Me,ge);Le===le?l=d.x0-u:Le===ye?l=d.x1+u:Le===Me?v=d.z0-u:v=d.z1+u}}return[l,v]}function zt(l,v,u,d,O){if(O.kind==="circle"){const le=u-l,ye=d-v,Me=le*le+ye*ye||1,ge=Dn(((O.x-l)*le+(O.z-v)*ye)/Me,0,1);return Math.hypot(l+le*ge-O.x,v+ye*ge-O.z)<O.r}let G=0,se=1;const ie=u-l,ue=d-v;for(const[le,ye,Me,ge]of[[l,ie,O.x0,O.x1],[v,ue,O.z0,O.z1]]){if(Math.abs(ye)<1e-9){if(le<Me||le>ge)return!1;continue}let Le=(Me-le)/ye,st=(ge-le)/ye;if(Le>st&&([Le,st]=[st,Le]),G=Math.max(G,Le),se=Math.min(se,st),G>se)return!1}return!0}function ft(l,v,u,d){for(const O of V.colliders)if(O.arrows&&!O.low&&!O.border&&zt(l,v,u,d,O))return!1;return!0}function N(l,v){return V.bushes.some(u=>Math.hypot(u.x-l,u.z-v)<u.r*.95)}function M(l,v){return de.some(u=>u.t<u.dur&&Math.hypot(u.x-l,u.z-v)<u.r)}function Z(){const l=u0(),v=Rt(l),u=Mi.find(G=>G.id===T.bow),d=l.userData.parts.bow;d&&(d.material=new us({vertexColors:!0,roughness:.6,emissive:new Ve(u.wood).multiplyScalar(.25)})),i.add(l);const O=new Tt(D,new Mn({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));return O.scale.setScalar(.55),i.add(O),{x:0,z:0,vx:0,vz:0,face:Math.PI,hp:T.hp,model:l,mat:v,parts:l.userData.parts,inv:0,rollT:0,rollCd:0,rollDir:[0,1],smokeCd:0,fireT:0,invis:0,shadowCrit:!1,walk:0,aimFace:Math.PI,ring:O,hold:null,sneaking:!1,inBush:!1,shieldLeft:0,bushHealT:0,tuckT:0,trail:new Ve(u.trail)}}function te(l){if(!l)return null;const v=fa(l);return Rt(v),i.add(v),{id:l,x:I.x-1,z:I.z+1,face:0,model:v,parts:v.userData.parts,t:0,cd:1,target:null,walk:0,swing:0}}function ae(l,v={}){const u=ua[l.kind],d=T.map,O=1+(T.depth-1)*.1+d.diff*.45;let G;l.kind==="boss"?G=A0(l.boss):G=u.make();const se=Rt(G);G.position.set(l.x,0,l.z),i.add(G);const ie={kind:l.kind,x:l.x,z:l.z,face:l.face??0,baseFace:l.face??0,model:G,mat:se,parts:G.userData.parts,hp:u.hp*O*(l.elite?1.7:1),speed:u.speed*(l.elite?1.1:1)*(1+d.diff*.06),r:u.r*(l.elite?1.15:1),mode:l.mode,detect:l.mode==="alert"?1:0,alertDelay:0,act:"idle",actT:0,cd:.5+Math.random(),path:l.path,pi:0,wait:0,flash:0,burn:0,burnDps:0,poison:0,poisonT:0,slowT:0,slowF:0,kbx:0,kbz:0,walk:Math.random()*6,elite:!!l.elite,purse:Math.round(u.purse*(1+T.depth*.15)*(l.elite?2.5:1)),robbed:!1,robT:0,icon:null,iconKind:"",mark:0,lastX:0,lastZ:0,searchT:0,lookT:Math.random()*6,hitThisLunge:!1};if(ie.maxHp=ie.hp,l.elite&&G.userData.rig.scale.multiplyScalar(1.15),l.kind==="boss"){const ue=Fl[l.boss];ie.boss=ue,ie.bossId=l.boss,ie.hp=ie.maxHp=ue.hp*(1+d.diff*.15),ie.speed=ue.speed,ie.r=.8,ie.mode="alert",ie.detect=1,ie.phase=1,ie.atkQueue=[],ie.lastAtk="",ie.summons=0,G.userData.rig.scale.setScalar(ue.scale)}if(ie.mode!=="alert"){const ue=new Tt(new Ss(1,20,-.62+Math.PI/2,1.24),new Mn({color:16777215,transparent:!0,opacity:.16,depthWrite:!1}));ue.geometry.rotateX(-Math.PI/2),ue.position.y=.03,ue.renderOrder=2,i.add(ue),ie.cone=ue}return v.alert&&(ie.mode="alert",ie.detect=1),pe.push(ie),ie}function me(l){return l.kind==="hound"?5.2:l.kind==="crossbow"?7.5:6.4}function _e(l,v=!0){if(l.mode==="alert")return;const u=l.mode;if(l.mode="alert",l.detect=1,l.act="chase",l.cd=.4+Math.random()*.4,l.cone&&(i.remove(l.cone),l.cone.geometry.dispose(),l.cone=null),oe(l,"alert",1),v){lt("alert");for(const d of pe)d!==l&&d.mode!=="alert"&&Math.hypot(d.x-l.x,d.z-l.z)<(u==="sleep"?5:8.5)&&(d.alertDelay=d.alertDelay||.35+Math.random()*.4);T.alarmed||(T.alarmed=!0)}}function oe(l,v,u=0){if(l.iconKind===v&&l.icon){l.iconT=u;return}l.icon&&(o.freeLabel(l.icon),l.icon=null),l.iconKind=v,l.iconT=u,v&&(l.icon=o.label("icon-lbl "+(v==="alert"?"alert":v==="sus"?"sus":v==="zz"?"zz":""),v==="alert"?"!":v==="sus"?"?":v==="zz"?"Zz":v==="purse"?"💰":""))}function ce(l,v,u={}){if(l.dead)return;let d=u.crit,O=!1;if(l.mode!=="alert"&&!l.boss&&!u.dot&&(O=!0,v*=T.stats.sneakMul),l.mark>0&&(v*=1.3),T.stats.frenzy&&I.hp<=2&&(v*=1.5),l.kind==="knight"&&u.dir!=null&&!u.dot&&l.act!=="stun"&&!O){const G=Math.atan2(-Math.sin(u.dir),-Math.cos(u.dir));if(Math.abs($n(l.face,G))<1)return ht(l.x,1.6,l.z,"BLOCK","dmg block",.6),lt("block"),yt(l.x+Math.sin(l.face)*.4,1,l.z+Math.cos(l.face)*.4,16777215,5,2),l.mode!=="alert"&&_e(l),!1}if(l.hp-=v,l.flash=.1,!u.dot){const G=O?`HINTERHALT ${Math.round(v*10)/10}`:String(Math.round(v*10)/10);if(ht(l.x+(Math.random()-.5)*.4,1.7+(l.boss?1.2:0),l.z,G,O?"dmg sneak":d?"dmg crit":"dmg",.75),gt(l.x,1,l.z,ua[l.kind].color,d||O?10:5,3,.08,.45),!l.boss&&u.kb!==!1){const se=u.dir??Vt(I.x,I.z,l.x,l.z),ie=(u.kbForce??2.6)*(l.kind==="knight"?.4:1);l.kbx+=Math.sin(se)*ie,l.kbz+=Math.cos(se)*ie}lt(d||O?"crit":"hit"),(d||O)&&(At=Math.max(At,.045)),O&&lt("sneak")}return!l.boss&&T.stats.execute&&l.hp>0&&l.hp/l.maxHp<T.stats.execute&&(l.hp=0,ht(l.x,2.1,l.z,"GNADENSTOSS","dmg crit",.7)),l.hp<=0?(Se(l,O),!0):(!u.dot&&l.mode!=="alert"&&_e(l,!0),!0)}function Se(l,v){l.dead=!0,lt("death"),gt(l.x,.9,l.z,ua[l.kind].color,l.boss?60:18,4.5,l.boss?.16:.1,.9),gt(l.x,1.2,l.z,15777944,6,3,.08,.7),T.kills++,v&&T.sneak++;const u=(l.robbed?Math.ceil(l.purse*.3):l.purse)+T.stats.bounty;ze(l.x,l.z,u),Math.random()<T.stats.heartDrop*(l.elite?3:1)&&!l.boss&&re.push(Ee("heart",l.x,l.z)),T.stats.killHeal&&(T.killHealCount=(T.killHealCount||0)+1,T.killHealCount>=14-T.stats.killHeal*4&&(T.killHealCount=0,Ue(1))),T.stats.momentum&&(T.momentum=Math.min(10,(T.momentum||0)+1)),i.remove(l.model),l.model.traverse(d=>{var O,G;d.isMesh&&d.material!==en&&((G=(O=d.material).dispose)==null||G.call(O))}),l.cone&&(i.remove(l.cone),l.cone.geometry.dispose()),l.icon&&o.freeLabel(l.icon),l.boss&&an(l)}function ze(l,v,u){u=Math.round(u*T.stats.goldMul);let d=Math.min(12,Math.max(1,Math.ceil(u/3))),O=u;for(let G=0;G<d;G++){const se=G===d-1?O:Math.round(u/d);O-=se;const ie=Ee("coin",l,v);ie.value=se,re.push(ie)}}function Ee(l,v,u){const d=new Tt(l==="coin"?z:l==="heart"?b:P,l==="orb"?new Mn({color:16769162}):en);d.castShadow=!0,l==="orb"&&(d.geometry=new bs(.32,1),d.material=new us({color:16765002,emissive:16752672,emissiveIntensity:1.2,flatShading:!0})),i.add(d);const O=Math.random()*pn,G=l==="coin"?1+Math.random()*2:0;return{kind:l,x:v,z:u,y:.6,vx:Math.cos(O)*G,vz:Math.sin(O)*G,vy:l==="coin"?4+Math.random()*2:0,mesh:d,t:0,value:1}}function xe(l=1,v,u,d){if(!(I.inv>0||I.rollT>0||W!=="play")){if(I.shieldLeft>0){I.shieldLeft--,I.inv=.6,ht(I.x,1.8,I.z,"GEBLOCKT","dmg block"),lt("block");return}if(I.hp-=l,I.inv=1,We=.35,At=.07,lt("hurt"),gt(I.x,1,I.z,13777712,10,3,.08,.5),v!=null){const O=Vt(v,u,I.x,I.z);I.vx+=Math.sin(O)*7,I.vz+=Math.cos(O)*7}if(d&&T.stats.thorns&&ce(d,T.stats.thorns,{kb:!1}),I.hp<=0){if(T.revives>0){T.revives--,I.hp=3,I.inv=2.5,o.toast("Wieder auf den Beinen!<small>Glückspfeil / Phönixfeder</small>"),yt(I.x,1,I.z,16765002,40,4,.15,.9);for(const O of pe){const G=Math.hypot(O.x-I.x,O.z-I.z);G<4&&!O.boss&&(O.kbx+=(O.x-I.x)/G*8,O.kbz+=(O.z-I.z)/G*8)}return}nn(!1)}}}function Ue(l){const v=I.hp;I.hp=Math.min(T.stats.maxHp,I.hp+l),I.hp>v&&(ht(I.x,1.9,I.z,`+${I.hp-v} ❤`,"dmg heal"),lt("heart"))}function Ge(l,v,u,d={}){const O=T.stats,G=d.crit??(Math.random()<O.crit||I.shadowCrit);let se=O.dmg*(G?O.critMul:1)*(d.mul??1);Te.push({x:l,z:v,y:.95,dir:u,vx:Math.sin(u)*O.arrowSpeed,vz:Math.cos(u)*O.arrowSpeed,life:O.range,dmg:se,crit:G,pierce:d.pierce??O.pierce,ric:d.ric??O.ricochet,hits:new Set,dist:0,scale:O.arrowScale*(d.scale??1),knife:!!d.knife,comp:!!d.comp,trail:d.trail||I.trail})}function Ye(){const l=T.stats;let v=I.aimFace,u=null,d=.28;for(const le of pe){if(Math.hypot(le.x-I.x,le.z-I.z)>12)continue;const Me=Math.abs($n(v,Vt(I.x,I.z,le.x,le.z)));Me<d&&(d=Me,u=le)}u&&(v=Vt(I.x,I.z,u.x,u.z)),I.face=v;const O=1+l.multishot;let G=1;T.firstShot&&l.firstShot&&(G=2+l.firstShot,T.firstShot=!1);const se=Math.random()<l.crit||I.shadowCrit;I.shadowCrit=!1;const ie=I.x+Math.sin(v)*.45,ue=I.z+Math.cos(v)*.45;for(let le=0;le<O;le++)Ge(ie,ue,v+(O>1?(le-(O-1)/2)*l.spread*(1+.2/O):0),{crit:se,mul:G});for(let le=0;le<l.backShot;le++)Ge(I.x,I.z,v+Math.PI+(le-(l.backShot-1)/2)*.25,{crit:!1});lt("shoot");for(const le of pe)le.mode!=="alert"&&Math.hypot(le.x-I.x,le.z-I.z)<3.2&&(le.detect=Math.max(le.detect,.6),le.mode=le.mode==="sleep"?"idle":le.mode,le.face=Vt(le.x,le.z,I.x,I.z));I.invis=Math.min(I.invis,.2)}function $(){ss(),T={map:Sn.find(u=>u.id===c.map)||Sn[0],depth:1,levels:{},gold:30*(c.meta.gold||0),kills:0,sneak:0,rooms:0,bow:c.bow,companion:c.companion,seed:Math.random()*1e9|0,rerolls:c.meta.reroll||0,revives:c.meta.phoenix||0,killHealCount:0,momentum:0,rescued:[]};const v=yn(T.seed);for(let u=0;u<(c.meta.start||0);u++){const d=rs(T.levels,1,v)[0];d&&(T.levels[d.id]=(T.levels[d.id]||0)+1)}ve(),T.hp=T.stats.maxHp,c.stats.runs++,Hi(c),qt&&(qt.visible=!1),o.close(),o.hud.classList.remove("hidden"),Re("fight")}function ve(){var v;const l=(v=T.stats)==null?void 0:v.maxHp;T.stats=I0(T.levels,c.meta,T.bow),T.companion==="alan"&&(T.stats.fireInterval*=.85-.04*T.stats.compLevel),T.companion==="much"&&(T.stats.goldMul+=.2*T.stats.compLevel,T.stats.magnet+=4),T.companion==="tuck"&&(T.stats.healOnClear+=1),T.revives=Math.max(T.revives,0)+(T.stats.revive&&!T.phoenixUsed?T.phoenixUsed=1:0),I&&l&&T.stats.maxHp>l&&(I.hp+=T.stats.maxHp-l),o.setBoons(T.levels)}function fe(l,v){if(v>=10)return["boss"];const u=yn(T.seed+v*77),d={fight:46,elite:v>=3?13:0,treasure:10,camp:v>=3?9:0,merchant:v>=2?10:0,rescue:v>=2?12:0},O=[];for(let G=0;G<l;G++){const se=Object.entries(d).filter(([ue])=>!O.includes(ue)||ue==="fight");let ie=u()*se.reduce((ue,[,le])=>ue+le,0);for(const[ue,le]of se)if(ie-=le,ie<=0){O.push(ue);break}O.length<=G&&O.push("fight")}return v===5&&!O.includes("merchant")&&(O[O.length-1]="merchant"),v===8&&!O.includes("camp")&&(O[0]="camp"),O}function be(){for(const l of pe)i.remove(l.model),l.cone&&i.remove(l.cone),l.icon&&o.freeLabel(l.icon);for(const l of re)i.remove(l.mesh);for(const l of He)o.freeLabel(l.el);for(const l of(V==null?void 0:V.extra)||[])l.isObject3D?i.remove(l):o.freeLabel(l);V&&(i.remove(V.group),V.group.traverse(l=>{l.isInstancedMesh&&l.dispose()})),pe=[],Te=[],je=[],re=[],He=[],de=[],De=[]}function Re(l){var O;be();const v=T.map,u=l==="rescue"&&((O=oi.find(G=>!c.companions.includes(G.id)&&!T.rescued.includes(G.id)))==null?void 0:O.id)||null;V=Nl(l,T.depth,T.seed+T.depth*1013,v,{prisoner:u}),V.extra=[],V.cleared=!1,V.rewardTaken=!1,V.t=0;for(const G of V.colliders)G.kind==="box"&&(G.x0<-In/2-1||G.x1>In/2+1||G.z1>hn/2+1||G.z0<-hn/2-1)&&(G.border=!0);i.add(V.group),i.background=new Ve(v.sky),i.fog.color.set(v.fog),s.color.set(v.hemiSky),s.groundColor.set(v.hemiGround),a.color.set(v.sun),a.intensity=v.snow?2.1:2.5,a.position.set(7,16,9),a.target.position.set(0,0,0),V.gateTypes=fe(V.gates.length,T.depth+1),V.gates.forEach((G,se)=>{G.type=V.gateTypes[se];const ie=Dl[G.type];G.label=o.label("gate-lbl",`<span class="i">${ie.icon}</span>${ie.name}`),G.label.style.setProperty("--c",ie.color),V.extra.push(G.label)}),I||(I=Z()),I.x=V.entry.x,I.z=V.entry.z,I.vx=I.vz=0,I.face=Math.PI,I.aimFace=Math.PI,I.inv=1,I.shieldLeft=T.stats.shield,I.hold=null,!ee&&T.companion&&(ee=te(T.companion)),ee&&(ee.x=I.x-1,ee.z=I.z+.6),T.firstShot=!0,T.momentum=0;for(const G of V.spawns)ae(G);for(const G of V.special){if(G.kind==="chest"&&(G.mesh=new Tt(Kt("chest"),en),G.mesh.castShadow=!0,G.mesh.position.set(G.x,0,G.z),i.add(G.mesh),V.extra.push(G.mesh)),G.kind==="pedestal"){const se=he();G.item=se[G.slot],G.mesh=new Tt(G.item.kind==="heal"?b:G.item.kind==="boon"?new bs(.28,1):Ll(),G.item.kind==="boon"?new us({color:G.item.rare?5227519:13621468,emissive:G.item.rare?1731240:5592405,flatShading:!0}):en),G.mesh.position.set(G.x,1,G.z),i.add(G.mesh),V.extra.push(G.mesh);const ie=new Tt(Kt("crate"),en);ie.scale.set(.8,.7,.8),ie.position.set(G.x,0,G.z),i.add(ie),V.extra.push(ie),V.colliders.push({kind:"circle",x:G.x,z:G.z,r:.35,arrows:!1,low:!0}),G.label=o.label("price",`${G.item.name}<br/><span class="n">${G.item.cost} Gold</span>`),V.extra.push(G.label)}if(G.kind==="prisoner"){G.mesh=G.companion?fa(G.companion):Cl(),Rt(G.mesh),G.mesh.position.set(G.x,0,G.z),G.mesh.rotation.y=0,i.add(G.mesh),V.extra.push(G.mesh);const se=G.mesh.userData.parts;se!=null&&se.armL&&(se.armL.rotation.z=2.6,se.armR.rotation.z=-2.6)}}const d=Dl[l];o.setRoom(l==="boss"?"👑 Boss":`${d.icon} ${d.name}`,`${T.map.short} · Raum ${T.depth}/10`),o.setBoss(null),l==="boss"?o.toast(`${Fl[T.map.boss].name}<small>Verteidige das Gold von Sherwood!</small>`,2.6):T.depth===1?o.hint(e?"Linker Daumen laufen (halb gedrückt = schleichen) · rechter Daumen zielen":"WASD laufen · Maus zielen + klicken · C schleichen · Leertaste Rolle · Q Rauch",5):l==="rescue"?o.hint(u?`Befreie ${oi.find(G=>G.id===u).name}!`:"Befreie den Dorfbewohner!",3.5):pe.some(G=>G.mode!=="alert")&&o.hint("Schleich dich von hinten an Wachen heran, um ihren Geldbeutel zu klauen",3.5),Cr(),["camp","merchant"].includes(l)&&ke(!0),W="play",dt(!1)}function he(){const l=yn(T.seed+T.depth*31),v=1-.15*(c.meta.discount||0),u=G=>Math.round(G*v*(1+T.depth*.06)),d=rs(T.levels,1,l)[0],O=rs(T.levels,1,l,{minRarity:"rare"})[0];return[{kind:"heal",name:"❤ +2 Herzen",cost:u(18)},d?{kind:"boon",boon:d,name:`${d.icon} ${d.name}`,cost:u(40)}:{kind:"heal",name:"❤ +2 Herzen",cost:u(18)},O?{kind:"boon",boon:O,rare:!0,name:`${O.icon} ${O.name}`,cost:u(75)}:{kind:"heal",name:"❤ +2 Herzen",cost:u(18)}]}function ke(l){if(!V.cleared){V.cleared=!0;for(const v of V.gates)v.opening=!0;if(l||(lt("gate"),T.rooms++),!l&&T.stats.healOnClear&&I.hp<T.stats.maxHp&&Ue(T.stats.healOnClear),!l&&["fight","elite"].includes(V.type)){const v=Ee("orb",0,Math.min(I.z-1,3));v.x=Dn(I.x,-6,6),v.z=Dn(I.z-2,-8,8),v.y=1,v.elite=V.type==="elite",re.push(v),o.toast("Raum gesäubert!<small>Hol dir den Segen</small>",1.6)}!l&&V.type==="treasure"&&o.hint("Öffne die Truhe",2.5)}}function Ne(l,v){W="cards",f.clearSticks();const u=yn(Math.random()*1e9|0),d=()=>rs(T.levels,3,u,{minRarity:v,luck:T.stats.luck});let O=d();if(!O.length){W="play",ze(I.x,I.z-1,30);return}const G=()=>o.cards(l,O,T.levels,se=>{T.levels[se.id]=(T.levels[se.id]||0)+1,ve(),lt("pick"),o.close(),W="play",o.toast(`${se.icon} ${se.name}`,1.4)},T.rerolls>0?{left:T.rerolls,fn:()=>{T.rerolls--,O=d(),G()}}:null);G()}function _t(l){W="transition",dt(!0),lt("gate"),setTimeout(()=>{T.depth++,T.hp=I.hp,Re(l.type)},380)}function dt(l){document.getElementById("fade").classList.toggle("on",l)}function an(l){o.setBoss(null),ze(l.x,l.z,80+T.map.diff*40),yt(l.x,1.5,l.z,16765002,60,5,.18,1.2),o.toast("SIEG!<small>Sammle das Gold ein</small>",3);for(const v of pe)v.dead||(v.hp=0,Se(v,!1));setTimeout(()=>{W==="play"&&nn(!0)},5e3)}function nn(l){if(W==="results")return;W="results",f.clearSticks();const v=T.map,u=Math.round(l?T.gold*1.5:T.gold*.6),d=[];c.ruhm+=u,c.stats.totalGold=(c.stats.totalGold||0)+u,c.stats.kills+=T.kills,c.stats.best=Math.max(c.stats.best||0,T.depth);for(const G of T.rescued)c.companions.includes(G)||(c.companions.push(G),d.push(`${oi.find(se=>se.id===G).name} lebt jetzt im Dorf!`));if(l&&(c.stats.wins++,!c.beaten[v.id])){c.beaten[v.id]=!0;const G=Sn.indexOf(v);Sn[G+1]&&!c.maps.includes(Sn[G+1].id)&&(c.maps.push(Sn[G+1].id),d.push(`Neue Karte: ${Sn[G+1].name}`)),v.id==="winter"&&!c.bows.includes("master")&&(c.bows.push("master"),d.push("Robins Meisterbogen freigeschaltet!"))}Hi(c);const O=l?`Du bringst ${u} Gold zurück ins Dorf (inkl. Siegesbonus).`:`Der Sheriff hat dich erwischt. ${u} von ${Math.round(T.gold)} Gold konntest du retten.`;setTimeout(()=>{o.results(l,{msg:O,rooms:T.rooms,kills:T.kills,sneak:T.sneak,ruhm:u,unlocks:d},()=>{Rs(),Rn("village")})},l?300:900)}function Rs(){be(),I&&(i.remove(I.model,I.ring),I=null),ee&&(i.remove(ee.model),ee=null),V=null,T=null,W="menu";for(const l of Pe)l.x=9999}let Rr="village";function Rn(l=Rr){Rr=l,W="menu",o.camp(c,l,{tab:v=>Rn(v),map:v=>{c.map=v,Hi(c),Rn()},bow:v=>{const u=Mi.find(d=>d.id===v);if(!c.bows.includes(v)){if(c.ruhm<u.cost||(c.meta.smithy||0)<u.r)return;c.ruhm-=u.cost,c.bows.push(v),lt("pick")}c.bow=v,Hi(c),Rn()},comp:v=>{const u=oi.find(d=>d.id===v);if(!c.companions.includes(v)){if(c.ruhm<u.cost||!(c.meta.tavern>0))return;c.ruhm-=u.cost,c.companions.push(v),lt("pick")}c.companion=v,Hi(c),Rn()},up:v=>{const u=yc.find(G=>G.id===v),d=c.meta[v]||0;if(d>=u.max)return;const O=u.cost(d);c.ruhm<O||(c.ruhm-=O,c.meta[v]=d+1,lt("pick"),Hi(c),nr(),Rn())},go:()=>{ss(),$()}}),ir()}let qt=null;function nr(){qt&&i.remove(qt),qt=new gn;const l=Object.values(c.meta).reduce((se,ie)=>se+ie,0),v=Sn[0],u=Nl("camp",1,4242,v,{});qt.add(u.group);const d=(se,ie,ue,le=0,ye=1)=>{se.position.set(ie,0,ue),se.rotation.y=le,se.scale.setScalar(ye),se.traverse(Me=>{Me.isMesh&&(Me.castShadow=!0,Me.receiveShadow=!0)}),qt.add(se)},O=[["tent",-5,-5],["tent",5,-5],["wagon",-6,2],["tent",6,3],["banner",0,-7],["tent",-2,-9],["tent",3,-10],["tower",9,-11],["banner",-8,-2],["wagon",7,7]];O.slice(0,2+Math.min(O.length-2,Math.floor(l/2))).forEach(([se,ie,ue],le)=>d(new Tt(Kt(se),en),ie,ue,le*.4-.4));const G=2+Math.min(12,l);for(let se=0;se<G;se++){const ie=se<c.companions.length?fa(c.companions[se]):Cl(),ue=se/G*pn;d(ie,Math.cos(ue)*3.2,Math.sin(ue)*3.2,-ue-Math.PI/2),ie.userData.spin=ue}i.add(qt)}function ir(){qt||nr(),qt.visible=!0,i.background=new Ve(2764618),i.fog.color.set(2764618),s.color.set(10135784),s.groundColor.set(3811872),a.color.set(16756848),a.intensity=1.6,a.position.set(-8,10,6),a.target.position.set(0,0,0),o.hud.classList.add("hidden")}function Cr(){Pe=[];const l=T.map.weather,v={petals:[16763100,16777215,16296136],pollen:[16773280,16777215],leaves:[14715434,15905850,13127722],snow:[16777215,15397631]}[l];for(let u=0;u<160;u++)Pe.push({x:(Math.random()-.5)*30,y:Math.random()*10,z:(Math.random()-.5)*34,s:l==="snow"?.07+Math.random()*.05:l==="leaves"?.1:.06,c:v[u%v.length],ph:Math.random()*pn,kind:l})}function Gn(l){const v=T.stats,u=I;u.inv=Math.max(0,u.inv-l),u.rollCd=Math.max(0,u.rollCd-l),u.smokeCd=Math.max(0,u.smokeCd-l),u.invis=Math.max(0,u.invis-l),u.fireT=Math.max(0,u.fireT-l);let d=f.move.x,O=f.move.y;u.sneaking=f.sneak&&(d||O);let G=v.moveSpeed*(u.sneaking?.5:1)*(v.frenzy&&u.hp<=2?1.2:1);if(f.consume("roll")&&u.rollCd<=0&&u.rollT<=0){const Me=Math.hypot(d,O);u.rollDir=Me>.1?[d/Me,O/Me]:[Math.sin(u.face),Math.cos(u.face)],u.rollT=.32,u.rollCd=v.rollCd,lt("roll"),v.smokeRoll&&Et(u.x,u.z,1.7,2.5,v.smokeDmg),gt(u.x,.2,u.z,14207136,6,2,.08,.4)}if(f.consume("smoke")&&u.smokeCd<=0){u.smokeCd=v.smokeCd,Et(u.x,u.z,3.2,5.5,v.smokeDmg),lt("smoke");for(const Me of pe)Me.mode==="alert"&&!Me.boss&&Math.hypot(Me.x-u.x,Me.z-u.z)<3.4&&(Me.mode="search",Me.searchT=3.5,Me.lastX=u.x,Me.lastZ=u.z,Me.detect=.5)}if(u.rollT>0){if(u.rollT-=l,u.vx=u.rollDir[0]*11,u.vz=u.rollDir[1]*11,u.rollT<=0&&(v.shadowRoll&&(u.invis=v.shadowRoll,u.shadowCrit=!0),v.rollNova)){const Me=4+v.rollNova*2;for(let ge=0;ge<Me;ge++)Ge(u.x,u.z,ge/Me*pn,{mul:.8,crit:!1});lt("shoot")}}else{const Me=d*G,ge=O*G;u.vx=Vi(u.vx,Me,Math.min(1,l*14)),u.vz=Vi(u.vz,ge,Math.min(1,l*14))}if([u.x,u.z]=Y(u.x+u.vx*l,u.z+u.vz*l,.34),V.cleared&&!V.rewardPending()){for(const Me of V.gates)if(Me.open&&Math.abs(u.x-Me.x)<1.2&&u.z<Me.z+1){_t(Me);return}}u.z=Math.max(u.z,-hn/2+.6),f.aiming?u.aimFace=Math.atan2(f.aim.x,f.aim.y):Math.hypot(d,O)>.15&&(u.aimFace=Math.atan2(d,O));const se=Math.hypot(u.vx,u.vz)>.4;if(f.firing&&u.rollT<=0){u.face=u.aimFace;const Me=v.fireInterval*(1-(T.momentum||0)*.04*v.momentum);u.fireT<=0&&(Ye(),u.fireT=Me)}else se&&(u.face=u.aimFace);u.inBush=N(u.x,u.z),wi(),v.bushHeal&&u.inBush&&u.hp<v.maxHp&&(u.bushHealT+=l,u.bushHealT>6&&(u.bushHealT=0,Ue(1)));const ie=u.model.userData.rig,ue=u.parts;u.model.position.set(u.x,0,u.z),u.model.rotation.y=Pt(u.model.rotation.y,u.face,Math.min(1,l*18)),u.walk+=Math.hypot(u.vx,u.vz)*l*2.2;const le=se?Math.sin(u.walk)*.7:0;ue.legL.rotation.x=le,ue.legR.rotation.x=-le,ue.armR.rotation.x=f.firing?-1.4:-le*.6,ue.armL.rotation.x=f.firing?-1.5:le*.6,ie.position.y=se?Math.abs(Math.cos(u.walk))*.05:0,ie.rotation.x=u.rollT>0?(.32-u.rollT)/.32*pn:0,ie.scale.y=u.sneaking?.85:1,ie.position.y-=u.sneaking?.05:0;const ye=u.inv>0&&u.rollT<=0&&Math.floor($e*20)%2?.35:1;u.model.visible=ye>.5||u.inv<=0,u.mat.transparent=u.invis>0||u.inBush,u.mat.opacity=u.invis>0?.35:u.inBush?.65:1,u.ring.position.set(u.x,.04,u.z),u.ring.material.color.set(u.inBush?8060794:u.sneaking?10473727:16777215)}function Pt(l,v,u){return l+$n(l,v)*u}function ei(l,v,u,d,O,G,se,ie){var ye;const ue=I;return Math.hypot(ue.x-v,ue.z-u)<d&&G?((!ue.hold||ue.hold.key!==l)&&((ye=ue.hold)!=null&&ye.el&&o.freeLabel(ue.hold.el),ue.hold={key:l,t:0,el:o.label("ring",""),x:v,z:u}),ue.hold.t+=1/60*(60*rr),ue.hold.el.style.setProperty("--p",Math.min(100,ue.hold.t/O*100)),ie&&!ue.hold.shown&&(o.hint(ie,1.2),ue.hold.shown=!0),ue.hold.t>=O&&(o.freeLabel(ue.hold.el),ue.hold=null,se()),!0):(ue.hold&&ue.hold.key===l&&(o.freeLabel(ue.hold.el),ue.hold=null),!1)}let rr=.016;function wi(){let l=!1;for(const v of V.special)v.done||(v.kind==="chest"&&(l=ei("chest",v.x,v.z,1.5,.7,V.cleared,()=>{v.done=!0,v.mesh.rotation.x=-.4,ze(v.x,v.z+.8,25+T.depth*4),yt(v.x,1,v.z,16765002,30,3),Ne("Schatztruhe!","rare")},"Truhe öffnen…")||l),v.kind==="campfire"&&(l=ei("fire",v.x,v.z,1.8,.6,!0,()=>{v.done=!0,Pr()},"Am Feuer rasten…")||l),v.kind==="pedestal"&&(l=ei("ped"+v.slot,v.x,v.z+.2,1,.8,T.gold>=v.item.cost,()=>Lr(v),T.gold>=v.item.cost?"Kaufen…":"Zu wenig Gold")||l),v.kind==="prisoner"&&(l=ei("pris",v.x,v.z,1.6,1,V.cleared,()=>Ai(v),"Befreien…")||l));for(const v of pe)if(!(v.robbed||v.mode==="alert"||v.boss||v.kind==="hound"||Math.hypot(I.x-v.x,I.z-v.z)>1.25||!(Math.abs($n(v.face,Vt(v.x,v.z,I.x,I.z)))>1.7||v.mode==="sleep"))&&(l=ei("rob"+pe.indexOf(v),v.x,v.z,1.25,.65,!0,()=>{v.robbed=!0;const O=Math.round(v.purse*2*T.stats.goldMul);T.gold+=O,ht(v.x,2,v.z,`GEKLAUT +${O}`,"dmg crit",1),lt("coin"),lt("sneak"),yt(v.x,1.3,v.z,16765002,14,2),T.stolen=(T.stolen||0)+1},"Geldbeutel klauen…")||l,l))break;!l&&I.hold&&(o.freeLabel(I.hold.el),I.hold=null)}function Lr(l){T.gold<l.item.cost||(T.gold-=l.item.cost,lt("coin"),l.done=!0,i.remove(l.mesh),o.freeLabel(l.label),l.item.kind==="heal"?Ue(2):(T.levels[l.item.boon.id]=(T.levels[l.item.boon.id]||0)+1,ve(),lt("pick"),o.toast(`${l.item.boon.icon} ${l.item.boon.name}`,1.4)))}function Ai(l){l.done=!0,yt(l.x,1.2,l.z,16777215,30,3);const v=l.mesh.userData.parts;v!=null&&v.armL&&(v.armL.rotation.z=0,v.armR.rotation.z=0),l.companion?(T.rescued.push(l.companion),o.toast(`${oi.find(u=>u.id===l.companion).name} befreit!<small>Wartet ab jetzt im Dorf auf dich</small>`,2.6)):(o.toast("Dorfbewohner befreit!<small>+40 Gold zum Dank</small>",2),T.gold+=40),setTimeout(()=>Ne("Dank der Befreiten","common"),900)}function Pr(){W="cards",f.clearSticks(),o.choice("Rast am Feuer","Wähle eins",[{label:"❤ Heilen (+3 Herzen)",fn:()=>{o.close(),W="play",Ue(3)}},{label:"✨ Segen verbessern",alt:!0,disabled:!Object.keys(T.levels).length,fn:()=>{const l=As.filter(d=>T.levels[d.id]&&T.levels[d.id]<d.max).slice(0,12);if(!l.length){o.close(),W="play",Ue(3);return}const v=yn(Math.random()*1e9|0),u=l.sort(()=>v()-.5).slice(0,3);o.cards("Segen verbessern",u,T.levels,d=>{T.levels[d.id]++,ve(),lt("pick"),o.close(),W="play"})}}])}function Dr(l){const v=I,u=v.invis>0||M(v.x,v.z);for(const d of pe){if(d.dead||(d.flash=Math.max(0,d.flash-l),d.cd=Math.max(0,d.cd-l),d.mark=Math.max(0,d.mark-l),d.burn>0&&(d.burn-=l,d.burnTick=(d.burnTick||0)+l,d.burnTick>.5&&(d.burnTick=0,ce(d,d.burnDps*.5,{dot:!0}),yt(d.x,1.2,d.z,16742954,3,1.2,.1))),d.poisonT>0?(d.poisonT-=l,d.poTick=(d.poTick||0)+l,d.poTick>.6&&(d.poTick=0,ce(d,d.poison*.35,{dot:!0}),yt(d.x,1.2,d.z,9109338,2,1,.08))):d.poison=0,d.dead))continue;for(const Le of de)Le.poison&&Le.t<Le.dur&&Math.hypot(Le.x-d.x,Le.z-d.z)<Le.r&&(d.smokeTick=(d.smokeTick||0)+l,d.smokeTick>.7&&(d.smokeTick=0,ce(d,.5*Le.poison,{dot:!0})));if(d.dead)continue;d.slowT=Math.max(0,d.slowT-l);let O=d.slowT>0?1-d.slowF:1;(ee==null?void 0:ee.id)==="alan"&&Math.hypot(ee.x-d.x,ee.z-d.z)<4&&(O*=.75);const G=d.speed*O,se=Math.hypot(v.x-d.x,v.z-d.z),ie=Vt(d.x,d.z,v.x,v.z);let ue=0,le=0;if(d.alertDelay>0&&(d.alertDelay-=l,d.alertDelay<=0&&(d.alertDelay=0,_e(d,!1))),d.mode!=="alert"&&d.mode!=="boss"){let Le=!1;if(!u){const st=me(d)*(d.mode==="sleep"?.3:1)*(T.companion==="marian"?.9:1),Lt=Math.abs($n(d.face,ie))<.62||se<1.1,Ft=v.inBush&&se>1.4;if(se<st&&Lt&&!Ft&&ft(d.x,d.z,v.x,v.z)){Le=!0;const Jt=(1+3.2*(1-se/st))*(v.sneaking?.5:1)*T.stats.detectMul*(1+T.map.diff*.12)*(d.mode==="sleep"?.4:1);d.detect+=Jt*l}!v.sneaking&&se<2.4&&Math.hypot(v.vx,v.vz)>3&&(d.detect+=l*.9,d.mode==="sleep"&&(d.mode="idle"))}if(Le||(d.detect=Math.max(0,d.detect-l*.25)),d.detect>=1)_e(d);else if(d.detect>.3&&d.mode!=="sleep")d.iconKind!=="sus"&&(oe(d,"sus"),lt("suspect")),d.face=Pt(d.face,ie,l*3);else if(d.iconKind==="sus"&&oe(d,""),d.mode==="sleep")d.iconKind!=="zz"&&oe(d,"zz");else if(d.mode==="search"){if(d.searchT-=l,Math.hypot(d.lastX-d.x,d.lastZ-d.z)>.6){const Lt=Vt(d.x,d.z,d.lastX,d.lastZ);ue=Math.sin(Lt)*G*.6,le=Math.cos(Lt)*G*.6,d.face=Pt(d.face,Lt,l*6)}else d.face+=l*2.2;d.searchT<=0&&(d.mode="idle",d.baseFace=d.face)}else if(d.mode==="patrol"&&d.path){const st=d.path[d.pi],Lt=Math.hypot(st.x-d.x,st.z-d.z);if(d.wait>0)d.wait-=l,d.face+=Math.sin($e*1.3+d.walk)*l*.8;else if(Lt<.3)d.pi=(d.pi+1)%d.path.length,d.wait=1.4;else{const Ft=Vt(d.x,d.z,st.x,st.z);ue=Math.sin(Ft)*G*.42,le=Math.cos(Ft)*G*.42,d.face=Pt(d.face,Ft,l*5)}}else d.lookT+=l,d.face=d.baseFace+Math.sin(d.lookT*.6)*.9}else if(d.boss){const Le=Ps(d,l,se,ie,G);ue=Le[0],le=Le[1]}else if(d.mode==="alert"){u&&se>2?(d.lostT=(d.lostT||0)+l,d.lostT>1.5&&(d.mode="search",d.searchT=4,d.lastX=v.x,d.lastZ=v.z,d.lostT=0,d.detect=.6)):d.lostT=0;const Le=Ls(d,l,se,ie,G);ue=Le[0],le=Le[1]}for(const Le of pe)if(Le!==d&&!Le.dead){const st=d.x-Le.x,Lt=d.z-Le.z,Ft=Math.hypot(st,Lt),Jt=d.r+Le.r;Ft<Jt&&Ft>1e-4&&(ue+=st/Ft*(Jt-Ft)*6,le+=Lt/Ft*(Jt-Ft)*6)}d.kbx*=Math.pow(.002,l),d.kbz*=Math.pow(.002,l);const ye=d.x,Me=d.z;[d.x,d.z]=Y(d.x+(ue+d.kbx)*l,d.z+(le+d.kbz)*l,d.r);const ge=Math.hypot(d.x-ye,d.z-Me)/Math.max(l,1e-4);if(d.model.position.set(d.x,0,d.z),d.model.rotation.y=Pt(d.model.rotation.y,d.face,Math.min(1,l*12)),d.walk+=ge*l*2.6,Cs(d,ge>.3),d.mat.emissive.setRGB(d.flash>0?1:d.burn>0?.25:0,d.flash>0?1:d.poisonT>0?.18:d.burn>0?.08:0,d.flash>0?1:d.slowT>0?.3:0),d.cone){const Le=me(d)*(d.mode==="sleep"?.3:1);d.cone.position.set(d.x,.03,d.z),d.cone.rotation.y=d.face,d.cone.scale.setScalar(Le),d.cone.material.color.setRGB(1,1-d.detect*.8,1-d.detect),d.cone.material.opacity=.1+d.detect*.22,d.cone.visible=d.mode!=="sleep"}if(d.icon){const Le=Qe(d.x,d.boss?3.6:2.2,d.z);d.icon.style.transform=`translate(${Le.x}px, ${Le.y}px) translate(-50%,-100%)`,d.iconT>0&&(d.iconT-=l)<=0&&d.iconKind==="alert"&&oe(d,"")}}pe=pe.filter(d=>!d.dead),!V.cleared&&pe.length===0&&W==="play"&&V.type!=="boss"&&ke(!1)}function Cs(l,v,u){const d=l.parts;if(!d)return;const O=v?Math.sin(l.walk)*.7:0;if(d.legL2){d.legL.rotation.x=O,d.legR.rotation.x=-O,d.legL2.rotation.x=-O,d.legR2.rotation.x=O,d.tail&&(d.tail.rotation.y=Math.sin($e*12)*.5);return}d.legL.rotation.x=O,d.legR.rotation.x=-O;const G=l.act==="windup"||l.act==="aim"||l.act==="bwind";d.armR.rotation.x=G?-2.4:l.act==="lunge"||l.act==="swing"?-1.2:-O*.5,d.armL.rotation.x=l.kind==="knight"?-.9:G?-1.4:O*.5,l.mode==="sleep"?(l.model.userData.rig.rotation.z=1.35,l.model.userData.rig.position.y=.25):(l.model.userData.rig.rotation.z=0,l.model.userData.rig.position.y=v?Math.abs(Math.cos(l.walk))*.05:0)}function Ls(l,v,u,d,O){let G=0,se=0;const ie=I,ue=(le=1)=>{G=Math.sin(d)*O*le,se=Math.cos(d)*O*le,l.face=Pt(l.face,d,v*8)};if(l.actT-=v,l.kind==="guard"||l.kind==="hound"){const le=l.kind==="hound"?1.2:1.7;if(l.act==="windup")l.face=Pt(l.face,d,v*4),l.actT<=0&&(l.act="lunge",l.actT=l.kind==="hound"?.16:.22,l.hitThisLunge=!1,lt("swing"));else if(l.act==="lunge"){const ye=l.kind==="hound"?10:8;G=Math.sin(l.face)*ye,se=Math.cos(l.face)*ye,!l.hitThisLunge&&u<l.r+.55&&(l.hitThisLunge=!0,xe(1,l.x,l.z,l)),l.actT<=0&&(l.act="recover",l.actT=l.kind==="hound"?.5:.6)}else l.act==="recover"?(l.kind==="hound"&&(G=-Math.sin(d)*O*.5,se=-Math.cos(d)*O*.5),l.actT<=0&&(l.act="chase")):(ue(),u<le&&l.cd<=0&&(l.act="windup",l.actT=l.kind==="hound"?.25:.45,l.cd=1.1))}else if(l.kind==="crossbow")if(l.act==="aim")l.face=Pt(l.face,d,v*(l.actT>.25?8:.5)),l.aimLine||(l.aimLine=new Tt(new Zi(.06,1),new Mn({color:16726570,transparent:!0,opacity:.5,depthWrite:!1})),l.aimLine.geometry.rotateX(-Math.PI/2),l.aimLine.geometry.translate(0,0,.5),i.add(l.aimLine)),l.aimLine.position.set(l.x,.9,l.z),l.aimLine.rotation.y=l.face,l.aimLine.scale.z=14,l.aimLine.material.opacity=l.actT<.25?.9:.35,l.actT<=0&&(i.remove(l.aimLine),l.aimLine=null,je.push({x:l.x+Math.sin(l.face)*.5,z:l.z+Math.cos(l.face)*.5,vx:Math.sin(l.face)*12,vz:Math.cos(l.face)*12,life:1.6,src:l}),lt("bolt"),l.act="reload",l.actT=1.6);else{l.aimLine&&(i.remove(l.aimLine),l.aimLine=null);const le=u<4?-1:u>8?1:0,ye=Math.sin($e*.7+l.walk)>0?1:-1;G=Math.sin(d)*O*le+Math.cos(d)*O*.4*ye,se=Math.cos(d)*O*le-Math.sin(d)*O*.4*ye,l.face=Pt(l.face,d,v*6),l.act==="reload"&&l.actT>0||u<11&&ft(l.x,l.z,ie.x,ie.z)&&l.cd<=0&&(l.act="aim",l.actT=.85,l.cd=.3)}else l.kind==="knight"&&(l.act==="stun"?l.actT<=0&&(l.act="chase"):l.act==="windup"?(l.face=Pt(l.face,d,v*3),l.actT<=0&&(l.act="swing",l.actT=.2,lt("swing"),u<2.2&&Math.abs($n(l.face,d))<1.1&&xe(1,l.x,l.z,l))):l.act==="swing"?l.actT<=0&&(l.act="chase",l.cd=1.2):l.act==="cwind"?(l.face=Pt(l.face,d,v*5),l.actT<=0&&(l.act="charge",l.actT=.55,l.hitThisLunge=!1,lt("swing"))):l.act==="charge"?(G=Math.sin(l.face)*10,se=Math.cos(l.face)*10,!l.hitThisLunge&&u<l.r+.5&&(l.hitThisLunge=!0,xe(1,l.x,l.z,l)),l.actT<=0&&(l.act="stun",l.actT=1,ht(l.x,2.2,l.z,"BENOMMEN","dmg block",.8))):(ue(.9),u<2&&l.cd<=0?(l.act="windup",l.actT=.6):u>4&&u<9&&l.cd<=0&&Math.random()<v*.4&&(l.act="cwind",l.actT=.7,l.cd=4)));return[G,se]}function Ps(l,v,u,d,O){let G=0,se=0;const ie=l.boss;l.barShown||(l.barShown=!0),o.setBoss(ie.name,l.hp/l.maxHp),l.phase===1&&l.hp<l.maxHp*.5&&(l.phase=2,l.speed*=1.2,o.toast("Er wird wütend!",1.4),We=.5),l.actT-=v;const ue=()=>{const ye=ie.attacks.filter(ge=>ge!==l.lastAtk&&!(ge.startsWith("summon")&&(pe.length>3||l.summons>=(l.phase===2?3:1)))),Me=ye[Math.floor(Math.random()*ye.length)];return l.lastAtk=Me,Me};if(l.act==="idle"||l.act==="chase")return G=Math.sin(d)*O,se=Math.cos(d)*O,l.face=Pt(l.face,d,v*6),l.actT<=0&&(l.cur=ue(),l.act="bwind",l.step=0,l.actT=l.cur==="combo"?.1:.75,l.cur==="dash"&&(l.dashDir=d)),[G,se];const le=()=>{l.act="chase",l.actT=l.phase===2?1:1.6};if(l.cur==="combo")l.act==="bwind"?(G=Math.sin(d)*O*1.3,se=Math.cos(d)*O*1.3,l.face=Pt(l.face,d,v*8),(u<2.6||l.actT<-2)&&(l.act="swingw",l.actT=.42)):l.act==="swingw"&&(l.face=Pt(l.face,d,v*3),l.actT<=0&&(lt("swing"),gt(l.x+Math.sin(l.face)*1.6,.8,l.z+Math.cos(l.face)*1.6,16777215,8,3),u<3&&Math.abs($n(l.face,d))<1.2&&xe(1,l.x,l.z,l),l.step++,l.step<(l.phase===2?3:2)?(l.act="swingw",l.actT=.38):le()));else if(l.cur==="dash")l.tele||(l.tele=new Tt(new Zi(1.4,1),new Mn({color:16726570,transparent:!0,opacity:.35,depthWrite:!1})),l.tele.geometry.rotateX(-Math.PI/2),l.tele.geometry.translate(0,0,.5),i.add(l.tele)),l.act==="bwind"?(l.dashDir=Pt(l.dashDir,d,v*2),l.face=l.dashDir,l.tele.position.set(l.x,.05,l.z),l.tele.rotation.y=l.dashDir,l.tele.scale.z=9,l.actT<=0&&(l.act="dashing",l.actT=.5,l.hitThisLunge=!1,lt("swing"))):l.act==="dashing"?(G=Math.sin(l.dashDir)*16,se=Math.cos(l.dashDir)*16,!l.hitThisLunge&&u<1.4&&(l.hitThisLunge=!0,xe(1,l.x,l.z,l)),l.actT<=0&&(i.remove(l.tele),l.tele=null,l.act="stun",l.actT=.7)):l.act==="stun"&&l.actT<=0&&le();else if(l.cur==="volley"||l.cur==="spear"){if(l.face=Pt(l.face,d,v*5),l.actT<=0){const ye=l.cur==="spear"?3:l.phase===2?13:9,Me=l.cur==="spear"?.25:1.6;for(let ge=0;ge<ye;ge++){const Le=l.face+(ge-(ye-1)/2)*(Me/Math.max(1,ye-1));je.push({x:l.x+Math.sin(Le),z:l.z+Math.cos(Le),vx:Math.sin(Le)*(l.cur==="spear"?15:9),vz:Math.cos(Le)*(l.cur==="spear"?15:9),life:2,src:l,big:l.cur==="spear"})}lt("bolt"),l.step++,l.cur==="volley"&&l.step<(l.phase===2?2:1)?l.actT=.6:le()}}else if(l.cur==="coinbombs"){if(l.act==="bwind"&&l.actT<=0){const ye=l.phase===2?7:5;for(let Me=0;Me<ye;Me++){const ge=Math.random()*pn,Le=Me===0?0:1+Math.random()*3.5,st=Dn(I.x+Math.cos(ge)*Le,-In/2+1,In/2-1),Lt=Dn(I.z+Math.sin(ge)*Le,-hn/2+1,hn/2-1),Ft=new Tt(P,new Mn({color:16756768,transparent:!0,opacity:.35,depthWrite:!1}));Ft.position.set(st,.05,Lt),Ft.scale.setScalar(1.5),i.add(Ft),De.push({x:st,z:Lt,t:0,dur:1.2+Me*.08,r:1.5,mesh:Ft,sx:l.x,sz:l.z})}le()}}else if(l.cur.startsWith("summon")&&l.actT<=0){l.summons++;const ye=l.cur==="summonHounds"?"hound":l.cur==="summonKnights"?"knight":"guard",Me=ye==="knight"?1:2;for(let ge=0;ge<Me;ge++){const Le=(ge-.5)*6,st=-hn/2+2;ae({kind:ye,x:Le,z:st,mode:"alert",face:0},{alert:!0}),yt(Le,1,st,16777215,12,2)}o.hint(`${ie.name} ruft Verstärkung!`,1.5),le()}return[G,se]}function Ds(l){var u;const v=T.stats;for(const d of Te){if(v.homing&&!d.knife){let ie=null,ue=6;for(const le of pe){if(d.hits.has(le))continue;const ye=Math.hypot(le.x-d.x,le.z-d.z);ye<ue&&Math.abs($n(d.dir,Vt(d.x,d.z,le.x,le.z)))<1.2&&(ue=ye,ie=le)}if(ie){d.dir=Pt(d.dir,Vt(d.x,d.z,ie.x,ie.z),Math.min(1,l*3*v.homing));const le=Math.hypot(d.vx,d.vz);d.vx=Math.sin(d.dir)*le,d.vz=Math.cos(d.dir)*le}}const O=d.x+d.vx*l,G=d.z+d.vz*l;d.dist+=Math.hypot(d.vx,d.vz)*l,d.life-=l;let se=!1;for(const ie of V.colliders)if(ie.arrows&&!ie.low&&zt(d.x,d.z,O,G,ie)){se=!0;break}if(se){d.life=-1,gt(O,d.y,G,13144152,3,1.5,.05,.3);continue}for(const ie of pe){if(ie.dead||d.hits.has(ie))continue;const ue=ie.r+.12*d.scale,le=O-d.x,ye=G-d.z,Me=le*le+ye*ye||1,ge=Dn(((ie.x-d.x)*le+(ie.z-d.z)*ye)/Me,0,1);if(Math.hypot(d.x+le*ge-ie.x,d.z+ye*ge-ie.z)>ue)continue;d.hits.add(ie);let Le=d.dmg*(v.overdraw&&!d.comp?1+Math.min(1,d.dist/8)*.6*v.overdraw:1);const st=ce(ie,Le,{crit:d.crit,dir:d.dir});if(st!==!1&&!d.knife&&!d.comp&&Ir(ie,d),st===!1){d.life=-1;break}if(d.ric>0){let Lt=null,Ft=6;for(const Jt of pe){if(Jt===ie||Jt.dead||d.hits.has(Jt))continue;const Co=Math.hypot(Jt.x-ie.x,Jt.z-ie.z);Co<Ft&&(Ft=Co,Lt=Jt)}if(Lt){d.ric--,d.dir=Vt(ie.x,ie.z,Lt.x,Lt.z);const Jt=Math.hypot(d.vx,d.vz);d.vx=Math.sin(d.dir)*Jt,d.vz=Math.cos(d.dir)*Jt,d.life=Math.max(d.life,.5),d.x=ie.x,d.z=ie.z;break}}if(d.pierce>0){d.pierce--;continue}d.life=-1;break}d.life>0&&(d.x=O,d.z=G)}Te=Te.filter(d=>d.life>0);for(const d of je){d.x+=d.vx*l,d.z+=d.vz*l,d.life-=l;for(const O of V.colliders)if(O.arrows&&!O.low&&!O.border&&(O.kind==="circle"?Math.hypot(d.x-O.x,d.z-O.z)<O.r:d.x>O.x0&&d.x<O.x1&&d.z>O.z0&&d.z<O.z1)){d.life=-1,gt(d.x,.9,d.z,9080988,3,1.5,.05,.3);break}d.life>0&&Math.hypot(d.x-I.x,d.z-I.z)<(d.big?.6:.42)&&(d.life=-1,xe(1,d.x-d.vx*.05,d.z-d.vz*.05,(u=d.src)!=null&&u.dead?null:d.src)),(Math.abs(d.x)>In/2+1||Math.abs(d.z)>hn/2+1)&&(d.life=-1)}je=je.filter(d=>d.life>0);for(const d of De){d.t+=l;const O=d.t/d.dur;d.mesh.material.opacity=.25+O*.45,d.mesh.scale.setScalar(d.r*(.4+.6*Math.min(1,O*1.5))),d.t>=d.dur&&(d.done=!0,i.remove(d.mesh),lt("boom"),gt(d.x,.3,d.z,16765002,14,4,.1,.6),yt(d.x,.4,d.z,16752672,14,3,.2,.4),We=Math.max(We,.2),Math.hypot(I.x-d.x,I.z-d.z)<d.r&&xe(1,d.x,d.z))}De=De.filter(d=>!d.done)}function Ir(l,v){const u=T.stats;if(u.fire&&(l.burn=3,l.burnDps=u.fire+1),u.frost&&(l.slowT=2,l.slowF=.25+.15*u.frost),u.poison&&(l.poison=Math.min(12,l.poison+u.poison),l.poisonT=4),u.blast){const d=1+.4*u.blast;yt(l.x,.8,l.z,16752704,10,3,.16,.35),gt(l.x,.6,l.z,16765056,6,3,.08,.4);for(const O of pe)O!==l&&!O.dead&&Math.hypot(O.x-l.x,O.z-l.z)<d&&ce(O,v.dmg*.6,{dot:!0})}if(u.spark&&Math.random()<.15*u.spark){let d=l;const O=new Set([l]);for(let G=0;G<3;G++){let se=null,ie=4.5;for(const ue of pe){if(O.has(ue)||ue.dead)continue;const le=Math.hypot(ue.x-d.x,ue.z-d.z);le<ie&&(ie=le,se=ue)}if(!se)break;O.add(se);for(let ue=0;ue<=8;ue++)qe.push({x:Vi(d.x,se.x,ue/8),y:1.1+Math.random()*.2,z:Vi(d.z,se.z,ue/8),vx:0,vy:0,vz:0,life:.25,t:0,s:.1,c:11065599});ce(se,v.dmg*1.5,{dot:!0}),d=se}}}function y(l,v,u){let d=null,O=u;for(const G of pe){if(G.dead)continue;const se=Math.hypot(G.x-l,G.z-v);se<O&&(O=se,d=G)}return d}function q(l){const v=ee;if(!v)return;const u=T.stats.compLevel;v.cd-=l;const d=y(I.x,I.z,7),O=d&&(d.mode==="alert"||["john","wolf"].includes(v.id)&&d.mode==="alert");let G=I.x+Math.cos(I.face)*1.1,se=I.z-Math.sin(I.face)*1.1+.2;const ie=v.id==="john"||v.id==="wolf";ie&&O&&(G=d.x,se=d.z);const ue=Math.hypot(G-v.x,se-v.z),le=(ie?v.id==="wolf"?7:5:5.5)*(ue>4?1.6:1);let ye=!1;if(ue>(ie&&O?d.r+.6:.6)){const ge=Vt(v.x,v.z,G,se);[v.x,v.z]=Y(v.x+Math.sin(ge)*le*l,v.z+Math.cos(ge)*le*l,.3),v.face=Pt(v.face,ge,l*8),ye=!0}Math.hypot(I.x-v.x,I.z-v.z)>12&&(v.x=I.x,v.z=I.z+1);const Me=v.parts;if(v.id==="john"||v.id==="wolf")O&&Math.hypot(d.x-v.x,d.z-v.z)<d.r+.9&&v.cd<=0&&(v.cd=v.id==="wolf"?.7:1.1,v.swing=.25,ce(d,(v.id==="wolf"?1.5:2)+u,{dir:v.face,kbForce:v.id==="john"?6:2,dot:!1}),lt("swing"));else if(v.id==="marian"||v.id==="will"){const ge=y(v.x,v.z,v.id==="marian"?9:7);if(ge&&ge.mode==="alert"&&v.cd<=0&&ft(v.x,v.z,ge.x,ge.z)){v.cd=v.id==="marian"?Math.max(.7,1.7-.2*u):Math.max(.5,1.4-.2*u);const Le=Vt(v.x,v.z,ge.x,ge.z);v.face=Le,Te.push({x:v.x,z:v.z,y:.9,dir:Le,vx:Math.sin(Le)*16,vz:Math.cos(Le)*16,life:.8,dmg:v.id==="marian"?1.4+.5*u:1+.5*u,crit:!1,pierce:0,ric:0,hits:new Set,dist:0,scale:v.id==="will"?.6:.9,knife:v.id==="will",comp:!0,trail:new Ve(v.id==="marian"?10475775:16738922)}),v.id==="marian"&&(ge.mark=4),v.swing=.2}}else if(v.id==="hamster"){const ge=y(v.x,v.z,3.8);if(ge&&ge.mode==="alert"&&v.cd<=0&&(v.cd=Math.max(1.2,3.2-.4*u),v.breath=.6,v.face=Vt(v.x,v.z,ge.x,ge.z)),v.breath>0){v.breath-=l;for(let Le=0;Le<3;Le++){const st=v.face+(Math.random()-.5)*.6,Lt=4+Math.random()*3;qe.push({x:v.x+Math.sin(v.face)*.3,y:.45,z:v.z+Math.cos(v.face)*.3,vx:Math.sin(st)*Lt,vy:.5,vz:Math.cos(st)*Lt,life:.4,t:0,s:.14,c:Math.random()<.5?16742954:16765002})}if(v.fireTick=(v.fireTick||0)+l,v.fireTick>.15){v.fireTick=0;for(const Le of pe)Math.hypot(Le.x-v.x,Le.z-v.z)<3&&Math.abs($n(v.face,Vt(v.x,v.z,Le.x,Le.z)))<.5&&(ce(Le,.35+.25*u,{dot:!0}),Le.burn=2,Le.burnDps=1+u*.5)}}}else v.id==="tuck"?(v.t+=l,v.t>Math.max(14,34-5*u)&&I.hp<T.stats.maxHp&&(v.t=0,Ue(1),v.swing=.4)):v.id==="alan"&&Math.random()<l*3&&qe.push({x:v.x+(Math.random()-.5)*.6,y:1.4,z:v.z,vx:Math.random()-.5,vy:1.2,vz:0,life:.9,t:0,s:.09,c:15251711});if(v.swing=Math.max(0,v.swing-l),v.model.position.set(v.x,0,v.z),v.model.rotation.y=Pt(v.model.rotation.y,v.face,Math.min(1,l*10)),v.walk+=(ye?le:0)*l*2.4,Me){const ge=ye?Math.sin(v.walk)*.7:0;Me.legL2?(Me.legL.rotation.x=ge,Me.legR.rotation.x=-ge,Me.legL2.rotation.x=-ge,Me.legR2.rotation.x=ge):(Me.legL.rotation.x=ge,Me.legR.rotation.x=-ge,Me.armR&&(Me.armR.rotation.x=v.swing>0?-2:-ge*.5),Me.armL&&(Me.armL.rotation.x=ge*.5))}v.model.userData.small&&(v.model.userData.rig.position.y=ye?Math.abs(Math.sin(v.walk*1.5))*.12:0)}let ne=0;function Q(l){const v=T.stats.arrowRain;if(v&&(ne+=l,ne>5-v)){const u=pe.filter(ie=>ie.mode==="alert"&&!ie.dead);if(!u.length)return;ne=0;const d=u[Math.floor(Math.random()*u.length)],O=d.x,G=d.z,se=new Tt(P,new Mn({color:16777215,transparent:!0,opacity:.25,depthWrite:!1}));se.position.set(O,.05,G),se.scale.setScalar(1.4),i.add(se),setTimeout(()=>{if(i.remove(se),!!T){for(let ie=0;ie<10;ie++)qe.push({x:O+(Math.random()-.5)*2,y:3+Math.random(),z:G+(Math.random()-.5)*2,vx:0,vy:-14,vz:0,life:.22,t:0,s:.07,c:16773312});for(const ie of pe)Math.hypot(ie.x-O,ie.z-G)<1.5&&ce(ie,T.stats.dmg*2,{dot:!0});lt("hit")}},500)}}function j(l){const v=T.stats;for(const u of re){u.t+=l,u.kind!=="orb"?(u.vy-=18*l,u.y+=u.vy*l,u.y<.25&&(u.y=.25,u.vy=Math.abs(u.vy)*.35,u.vx*=.6,u.vz*=.6),u.x+=u.vx*l,u.z+=u.vz*l,u.vx*=.97,u.vz*=.97):u.y=1+Math.sin(u.t*3)*.15;const d=Math.hypot(I.x-u.x,I.z-u.z),O=u.kind==="coin"?v.magnet:u.kind==="heart"?1.2:0;if(u.t>.45&&d<O){const G=Vt(u.x,u.z,I.x,I.z),se=9;u.x+=Math.sin(G)*se*l,u.z+=Math.cos(G)*se*l}(ee==null?void 0:ee.id)==="much"&&u.kind==="coin"&&u.t>.6&&Math.hypot(ee.x-u.x,ee.z-u.z)<1.2&&(u.x=I.x,u.z=I.z),d<(u.kind==="orb"?.9:.55)&&u.t>.3&&(u.kind==="coin"?(T.gold+=u.value,lt("coin"),u.done=!0):u.kind==="heart"?I.hp<v.maxHp&&(Ue(1),u.done=!0):u.kind==="orb"&&(u.done=!0,Ne(u.elite?"Elite-Segen":"Wähle einen Segen",u.elite?"rare":"common"))),u.mesh.position.set(u.x,u.y,u.z),u.mesh.rotation.y=u.t*3,u.done&&i.remove(u.mesh)}re=re.filter(u=>!u.done)}function Ae(l){let v=0;for(const u of Te)K.set(0,u.dir,0),H.setFromEuler(K),F.setScalar(u.scale*(u.knife?.7:1)),A.set(u.x,u.y,u.z),B.compose(A,H,F),h.setMatrixAt(v++,B),Math.random()<.7&&qe.length<380&&qe.push({x:u.x-Math.sin(u.dir)*.4,y:u.y,z:u.z-Math.cos(u.dir)*.4,vx:0,vy:0,vz:0,life:.18,t:0,s:.07*u.scale,c:u.trail.getHex()});h.count=v,h.instanceMatrix.needsUpdate=!0,v=0;for(const u of je)K.set(0,Math.atan2(u.vx,u.vz),0),H.setFromEuler(K),F.setScalar(u.big?2.2:1),A.set(u.x,.9,u.z),B.compose(A,H,F),p.setMatrixAt(v++,B),Math.random()<.5&&qe.length<380&&qe.push({x:u.x,y:.9,z:u.z,vx:0,vy:0,vz:0,life:.15,t:0,s:.07,c:16738890});p.count=v,p.instanceMatrix.needsUpdate=!0,v=0;for(const u of Je){if(u.t+=l,u.t>u.life)continue;u.vy-=u.g*l,u.x+=u.vx*l,u.y+=u.vy*l,u.z+=u.vz*l,u.y<u.s/2&&(u.y=u.s/2,u.vy*=-.3,u.vx*=.7,u.vz*=.7);const d=1-Math.max(0,(u.t-u.life*.6)/(u.life*.4));K.set(u.t*5,u.t*3,0),H.setFromEuler(K),F.setScalar(u.s*d),A.set(u.x,u.y,u.z),B.compose(A,H,F),_.setMatrixAt(v,B),X.set(u.c),_.setColorAt(v,X),v++}Je=Je.filter(u=>u.t<=u.life),_.count=v,_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),v=0;for(const u of qe){if(u.t+=l,u.t>u.life)continue;u.x+=u.vx*l,u.y+=u.vy*l,u.z+=u.vz*l;const d=1-u.t/u.life;H.identity(),F.setScalar(u.s*(.4+d*.6)),A.set(u.x,u.y,u.z),B.compose(A,H,F),R.setMatrixAt(v,B),X.set(u.c).multiplyScalar(d),R.setColorAt(v,X),v++}qe=qe.filter(u=>u.t<=u.life),R.count=v,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),v=0;for(const u of de){u.t+=l;const d=u.t<.3?u.t/.3:u.t>u.dur-.8?Math.max(0,(u.dur-u.t)/.8):1;for(const[O,G,se]of u.seeds){if(v>=255)break;const ie=u.x+Math.cos(O+u.t*.3)*G*u.r*.85,ue=u.z+Math.sin(O+u.t*.3)*G*u.r*.85;K.set(u.t+O,O,0),H.setFromEuler(K),F.setScalar((.35+se*.4)*d*(u.r/3)*1.15+.01),A.set(ie,.4+se*1.2+Math.sin(u.t*2+O)*.1,ue),B.compose(A,H,F),w.setMatrixAt(v++,B)}k.color.set(u.poison?13166776:14673130)}de=de.filter(u=>u.t<u.dur),w.count=v,w.instanceMatrix.needsUpdate=!0,v=0;for(const u of Pe){if(u.x>999)continue;u.ph+=l;const d=u.kind==="snow"?1.2:u.kind==="pollen"?.25:.9;u.y-=d*l,u.x+=Math.sin(u.ph*1.3)*l*(u.kind==="pollen"?.3:.8)+l*.3,u.z+=Math.cos(u.ph)*l*.3,u.y<0&&(u.y=9+Math.random()*2,u.x=rt.x+(Math.random()-.5)*26,u.z=rt.z+(Math.random()-.5)*30),K.set(u.ph*2,u.ph,0),H.setFromEuler(K),F.set(u.s,u.kind==="leaves"||u.kind==="petals"?u.s*.3:u.s,u.s),A.set(u.x,u.y,u.z),B.compose(A,H,F),C.setMatrixAt(v,B),X.set(u.c),C.setColorAt(v,X),v++}C.count=v,C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0);for(const u of He){u.t+=l,u.y+=u.vy*l,u.vy*=.92;const d=Qe(u.x,u.y,u.z);u.el.style.transform=`translate(${d.x}px, ${d.y}px) translate(-50%,-100%)`,u.el.style.opacity=String(Math.min(1,(u.life-u.t)/.25)),u.t>=u.life&&o.freeLabel(u.el)}He=He.filter(u=>u.t<u.life)}function Ie(l){var v,u;for(const d of V.gates){d.opening&&!d.open&&(d.bars.position.y-=l*3,d.bars.position.y<-2.2&&(d.open=!0,d.bars.visible=!1));const O=Qe(d.x,3.1,d.z);d.label.style.transform=`translate(${O.x}px, ${O.y}px) translate(-50%,-100%)`,d.label.style.opacity=V.cleared?"1":"0.55"}for(const d of V.special){if(d.label&&!d.done){const O=Qe(d.x,1.9,d.z);d.label.style.transform=`translate(${O.x}px, ${O.y}px) translate(-50%,-100%)`}d.mesh&&d.kind==="pedestal"&&(d.mesh.rotation.y+=l*1.5),d.kind==="campfire"||(v=V.camps)!=null&&v.length}for(const d of[...V.camps,...V.special.filter(O=>O.kind==="campfire")])Math.random()<l*14&&qe.push({x:d.x+(Math.random()-.5)*.4,y:.25,z:d.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.4,vy:1.5+Math.random(),vz:(Math.random()-.5)*.4,life:.6,t:0,s:.14,c:Math.random()<.5?16742954:16765002});if((u=I.hold)!=null&&u.el){const d=Qe(I.hold.x,1.2,I.hold.z);I.hold.el.style.transform=`translate(${d.x}px, ${d.y}px)`}}let we=0;function Fe(l,v=!1){const u=innerWidth/innerHeight,d=u<1,O=d?12.5:Math.min(19,11+u*4.2),G=we||O/2/(Math.tan(wf.degToRad(r.fov/2))*u),se=G*.84,ie=G*.54;i.fog.near=G+6,i.fog.far=G+40;let ue=0,le=0;I&&(ue=Dn(I.x,-In/2+(d?4:7),In/2-(d?4:7)),le=Dn(I.z-.8,-hn/2+3,hn/2-4));const ye=v?1:Math.min(1,l*5);rt.x=Vi(rt.x,ue,ye),rt.z=Vi(rt.z,le,ye),ot.set(rt.x,se,rt.z+ie),r.position.copy(ot),We>0&&(r.position.x+=(Math.random()-.5)*We,r.position.y+=(Math.random()-.5)*We,We=Math.max(0,We-l*1.5)),r.lookAt(rt.x,0,rt.z)}function Be(l){o.setHearts(I.hp,T.stats.maxHp,I.shieldLeft),o.setGold(T.gold),o.setCooldown("btn-roll",I.rollCd/T.stats.rollCd),o.setCooldown("btn-smoke",I.smokeCd/T.stats.smokeCd),o.tick(l)}let Ke=performance.now(),et=0;function Oe(l){requestAnimationFrame(Oe);let v=Math.min(.05,(l-Ke)/1e3);if(Ke=l,rr=v,$e+=v,W==="play"&&T){At>0&&(At-=v,v*=.08);const u=Qe(I.x,1,I.z);f.update(u),V.rewardPending=()=>re.some(d=>d.kind==="orb"),Gn(v),W==="play"&&(Dr(v),q(v),Ds(v),Q(v),j(v),Ie(v)),Fe(v),I&&Be(v),Ae(v)}else if(W==="menu"){et+=v;const u=16,d=et*.08;r.position.set(Math.sin(d)*u,11,Math.cos(d)*u),r.lookAt(0,.5,0),qt&&qt.traverse(O=>{if(O.userData.spin!=null){O.userData.spin+=v*.15,O.position.x=Math.cos(O.userData.spin)*3.2,O.position.z=Math.sin(O.userData.spin)*3.2,O.rotation.y=-O.userData.spin;const G=O.userData.parts;G!=null&&G.legL&&(G.legL.rotation.x=Math.sin($e*6+O.userData.spin*9)*.5,G.legR.rotation.x=-G.legL.rotation.x)}}),o.tick(v)}else I&&(Fe(v),Ae(v)),o.tick(v);t.render(i,r)}function ut(){const l=innerWidth,v=innerHeight;t.setSize(l,v,!1),r.aspect=l/v,r.fov=40,r.far=200,r.updateProjectionMatrix()}addEventListener("resize",ut),ut(),document.getElementById("btn-pause").addEventListener("click",l=>{l.stopPropagation(),Ct()}),document.addEventListener("visibilitychange",()=>{document.hidden&&W==="play"&&Ct()}),addEventListener("keydown",l=>{(l.code==="Escape"||l.code==="KeyP")&&(W==="play"?Ct():W==="paused"&&vt())});function Ct(){W==="play"&&(W="paused",f.clearSticks(),o.pause({resume:vt,muted:Ol,toggleMute:()=>O0(!Ol()),quit:()=>{o.close(),W="play",nn(!1)},info:`${T.map.name} · Bogen: ${Mi.find(l=>l.id===T.bow).name}${T.companion?" · "+oi.find(l=>l.id===T.companion).name:""}<br/>Gold im Beutel: ${Math.round(T.gold)}`}))}function vt(){o.close(),W="play",Ke=performance.now()}nr(),ir(),o.title(()=>{ss(),Rn("village")}),requestAnimationFrame(Oe),window.__game={ready:!0,get state(){return W},get run(){return T},get enemies(){return pe},get player(){return I},get pickups(){return re},get room(){return V},startRun:()=>{ss(),$()},enterRoom:l=>{T.depth=l==="boss"?10:T.depth,Re(l)},save:()=>c,openCards:Ne,killAll:()=>{for(const l of[...pe])ce(l,9999,{dot:!0})},cam:l=>{we=l}}}G0();
